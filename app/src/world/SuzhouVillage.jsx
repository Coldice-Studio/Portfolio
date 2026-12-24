import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import {
  createHunyuanTreeMaterial,
  createInkFoliageCardMaterial,
  createJiangnanBakedMaterial,
  createLushTreeCanopyMaterial,
  enhanceHunyuanPbrMaterial,
  getWarmLanternGlowTexture
} from "./shaders";
import basinMeta from "./basinMeta.json";
import {
  CRUISING_BOAT_STATES,
  SIDE_CANALS,
  TOWN_GROUND_Y,
  bankPoint,
  getBankGroundHeight,
  isInsideSideCanal,
  isInsideSpecificSideCanal,
  isInsideSpecificSubBranch,
  leftBankX,
  rightBankX,
  sideCanalCenterZ,
  SUB_BRANCHES,
  sideCanalHalfWidth,
  subBranchCenterZ,
  subBranchHalfWidth,
  subBranchPoint,
  riverCenterX,
  riverHalfWidth,
  riverTangentAngle
} from "./riverMath";

const DRACO_PATH = "assets/draco/";

function extractFirstHunyuanMesh(gltfScene) {
  let found = null;
  gltfScene.traverse((obj) => {
    if (!found && obj.isMesh && obj.geometry) {
      found = { geometry: obj.geometry, material: obj.material };
    }
  });
  return found;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildCrossedInkCardGeometry(width = 1.0, height = 1.0, crossCount = 2, addCanopyCap = false) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const segX = 4;
  const segY = 4;
  let vOffset = 0;

  for (let c = 0; c < crossCount; c++) {
    const yaw = (c / crossCount) * Math.PI + (c === 1 ? 0.14 : 0.0);
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    for (let iy = 0; iy <= segY; iy++) {
      const ty = iy / segY;
      const py = ty * height;
      for (let ix = 0; ix <= segX; ix++) {
        const tx = ix / segX;
        const lx = (tx - 0.5) * width;
        const curveZ = Math.sin(tx * Math.PI) * 0.12 * width + Math.sin(ty * Math.PI) * 0.06 * height;
        const wx = lx * cosY - curveZ * sinY;
        const wz = lx * sinY + curveZ * cosY;
        positions.push(wx, py, wz);
        uvs.push(tx, ty);
      }
    }

    const row = segX + 1;
    for (let iy = 0; iy < segY; iy++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = vOffset + iy * row + ix;
        const b = a + 1;
        const d = a + row;
        const e = d + 1;
        indices.push(a, b, d, b, e, d);
      }
    }
    vOffset += (segX + 1) * (segY + 1);
  }

  // Dual offset domed horizontal overhead canopy caps (0° & 45°) eliminate BOTH thin "+" cross-stickers
  // in aerial overview AND plastic sphere look — 100% real textured leafy crowns from every angle!
  if (addCanopyCap) {
    const capSeg = 4;
    const capLayers = [
      { baseY: height * 0.48, domeH: height * 0.24, span: width * 1.02, rot: 0.0 },
      { baseY: height * 0.66, domeH: height * 0.22, span: width * 0.86, rot: 0.78 }
    ];
    for (const cl of capLayers) {
      const cr = Math.cos(cl.rot);
      const sr = Math.sin(cl.rot);
      for (let iy = 0; iy <= capSeg; iy++) {
        const ty = iy / capSeg;
        for (let ix = 0; ix <= capSeg; ix++) {
          const tx = ix / capSeg;
          const rx0 = (tx - 0.5) * cl.span;
          const rz0 = (ty - 0.5) * cl.span;
          const lx = rx0 * cr - rz0 * sr;
          const lz = rx0 * sr + rz0 * cr;
          const rNorm = Math.min(1.0, Math.hypot(tx - 0.5, ty - 0.5) * 1.45);
          const py = cl.baseY + Math.cos(rNorm * Math.PI * 0.5) * cl.domeH;
          positions.push(lx, py, lz);
          uvs.push(0.08 + tx * 0.84, 0.34 + ty * 0.60);
        }
      }
      const row = capSeg + 1;
      for (let iy = 0; iy < capSeg; iy++) {
        for (let ix = 0; ix < capSeg; ix++) {
          const a = vOffset + iy * row + ix;
          const b = a + 1;
          const d = a + row;
          const e = d + 1;
          indices.push(a, d, b, b, d, e);
        }
      }
      vOffset += (capSeg + 1) * (capSeg + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Helper to ensure a BufferGeometry has a default white vertex color attribute
 * so createJiangnanBakedMaterial works seamlessly on procedural walls & street props!
 */
function ensureVertexColors(geo, aoBottom = 0.52, aoTop = 1.0) {
  const pos = geo.attributes.position;
  geo.computeBoundingBox();
  const minY = geo.boundingBox.min.y;
  const maxY = Math.max(minY + 1e-4, geo.boundingBox.max.y);
  const cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const ty = (pos.getY(i) - minY) / (maxY - minY);
    const v = aoBottom + (aoTop - aoBottom) * Math.pow(Math.max(0, Math.min(1, ty)), 0.7);
    cols[i * 3] = v;
    cols[i * 3 + 1] = v;
    cols[i * 3 + 2] = v;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  return geo;
}

// 9 organic antique Suzhou weathering & age variations (soft aged lime-ivory & weathered grey, NO blinding stark white!)
const TINT_PALETTE = [
  new THREE.Color("#e8e6de"),
  new THREE.Color("#dbd8ce"),
  new THREE.Color("#cfd2cc"),
  new THREE.Color("#e2ddd1"),
  new THREE.Color("#c8cbc5"),
  new THREE.Color("#d6d1c6"),
  new THREE.Color("#e4e2da"),
  new THREE.Color("#d1d3cd"),
  new THREE.Color("#cac7bd")
];

let _sharedShadowMat = null;
function getContactShadowMaterial() {
  if (_sharedShadowMat) return _sharedShadowMat;
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 16, 64, 64, 62);
  g.addColorStop(0.0, "rgba(28, 34, 32, 0.54)");
  g.addColorStop(0.68, "rgba(28, 34, 32, 0.30)");
  g.addColorStop(1.0, "rgba(28, 34, 32, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _sharedShadowMat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  return _sharedShadowMat;
}

function InstancedHunyuanModel({
  gltfScene,
  placements,
  cacheKey,
  waterDamp = 0.24,
  brightness = 1.12,
  sinkOffset = 0.05,
  addFoundationPlinth = false,
  addContactShadow = false,
  plinthMat = null,
  bluestoneMap = null,
  floorBlendMaxY = -1.0,
  overrideMaterial = null
}) {
  const bundle = useMemo(() => {
    const src = extractFirstHunyuanMesh(gltfScene);
    if (!src || !placements.length) return null;

    if (!src.geometry.boundingBox) src.geometry.computeBoundingBox();
    if (!src.geometry.boundingSphere) src.geometry.computeBoundingSphere();
    const bbox = src.geometry.boundingBox;
    const minY = bbox ? bbox.min.y : 0;
    const bw = bbox ? bbox.max.x - bbox.min.x : 10;
    const bh = bbox ? bbox.max.y - bbox.min.y : 8;
    const bd = bbox ? bbox.max.z - bbox.min.z : 10;
    const localRad = src.geometry.boundingSphere ? src.geometry.boundingSphere.radius : Math.hypot(bw, bh, bd) * 0.5;

    const mat = enhanceHunyuanPbrMaterial(overrideMaterial || src.material, {
      fogStart: 66.0,
      fogEnd: 305.0,
      waterDamp,
      brightness,
      bluestoneMap,
      floorBlendMaxY,
      cacheKey
    });

    // Partition placements into 12 tight spatial quadrants (West/East x Row-1/Rear x Front(z>=10)/Mid(-50..10)/North(z<-50)):
    //  1) Enables true hardware frustum culling when roaming foreground vs looking north!
    //  2) Only Row-1 waterfront meshes within z >= 10 enable Layer 1 reflection -> silky 60fps!
    const partitions = Array.from({ length: 12 }, (_, idx) => ({
      list: [],
      reflect: idx < 2
    }));
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      const isEast = (p.side !== undefined ? p.side > 0 : p.x >= 0) ? 1 : 0;
      const zBand = p.z >= 10.0 ? 0 : p.z >= -50.0 ? 2 : 4;
      const isRear = (p.tier !== undefined && p.tier >= 2) ? 6 : 0;
      partitions[isRear + zBand + isEast].list.push({ p, origIdx: i });
    }

    const meshes = [];
    const disposables = [mat];
    const shadowGeo = addContactShadow ? new THREE.PlaneGeometry(1, 1) : null;
    if (shadowGeo) {
      shadowGeo.rotateX(-Math.PI * 0.5);
      disposables.push(shadowGeo);
    }
    const plinthGeo = addFoundationPlinth && plinthMat ? new THREE.BoxGeometry(1, 1, 1) : null;
    if (plinthGeo) disposables.push(plinthGeo);

    const dummy = new THREE.Object3D();

    for (let pi = 0; pi < partitions.length; pi++) {
      const part = partitions[pi];
      if (!part.list.length) continue;

      const mesh = new THREE.InstancedMesh(src.geometry, mat, part.list.length);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      if (part.reflect) mesh.layers.enable(1);

      const shadowMesh = shadowGeo
        ? new THREE.InstancedMesh(shadowGeo, getContactShadowMaterial(), part.list.length)
        : null;
      if (shadowMesh) {
        shadowMesh.castShadow = false;
        shadowMesh.receiveShadow = false;
        shadowMesh.renderOrder = 2;
      }

      const plinthMesh = plinthGeo
        ? new THREE.InstancedMesh(plinthGeo, plinthMat, part.list.length)
        : null;
      if (plinthMesh) {
        plinthMesh.castShadow = false;
        plinthMesh.receiveShadow = false;
        if (part.reflect) plinthMesh.layers.enable(1);
      }

      let minX = Infinity;
      let maxX = -Infinity;
      let minWy = Infinity;
      let maxWy = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;
      let maxScale = 1.0;

      // O(1) instant grounding via precomputed geometry.boundingBox.min.y (ZERO vertex loop on main thread!)
      // Positive scale only (no negative mirror) so FrontSide back-face culling works with 100% solid faces!
      for (let i = 0; i < part.list.length; i++) {
        const { p, origIdx } = part.list[i];
        const targetGroundY = p.y !== undefined ? p.y : TOWN_GROUND_Y;
        const groundedY = targetGroundY - minY * p.sy - sinkOffset;

        dummy.position.set(p.x, groundedY, p.z);
        dummy.rotation.set(0, p.rotY, 0);
        dummy.scale.set(p.sx, p.sy, p.sz);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, TINT_PALETTE[origIdx % TINT_PALETTE.length]);

        const scMax = Math.max(p.sx, p.sy, p.sz);
        if (scMax > maxScale) maxScale = scMax;
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (groundedY < minWy) minWy = groundedY;
        if (groundedY + bh * p.sy > maxWy) maxWy = groundedY + bh * p.sy;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;

        if (shadowMesh) {
          const groundSurfaceY = Math.max(TOWN_GROUND_Y, targetGroundY);
          dummy.position.set(p.x, groundSurfaceY + 0.014, p.z);
          dummy.rotation.set(0, p.rotY, 0);
          dummy.scale.set(bw * p.sx * 1.16, 1, bd * p.sz * 1.16);
          dummy.updateMatrix();
          shadowMesh.setMatrixAt(i, dummy.matrix);
        }

        if (plinthMesh) {
          const plinthH = 1.45;
          dummy.position.set(p.x, targetGroundY - plinthH * 0.5 + 0.03, p.z);
          dummy.rotation.set(0, p.rotY, 0);
          dummy.scale.set(bw * p.sx * 1.05, plinthH, bd * p.sz * 1.05);
          dummy.updateMatrix();
          plinthMesh.setMatrixAt(i, dummy.matrix);
        }
      }

      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

      // Exact tight world bounding sphere -> enables safe frustum culling (frustumCulled = true)!
      const cx = 0.5 * (minX + maxX);
      const cy = 0.5 * (minWy + maxWy);
      const cz = 0.5 * (minZ + maxZ);
      const rad = Math.hypot(maxX - cx, maxWy - cy, maxZ - cz) + localRad * maxScale + 2.0;
      mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, cy, cz), rad);
      mesh.frustumCulled = true;

      if (plinthMesh) {
        plinthMesh.instanceMatrix.needsUpdate = true;
        plinthMesh.boundingSphere = mesh.boundingSphere.clone();
        plinthMesh.frustumCulled = true;
        meshes.push(plinthMesh);
        disposables.push(plinthMesh);
      }
      if (shadowMesh) {
        shadowMesh.instanceMatrix.needsUpdate = true;
        shadowMesh.boundingSphere = mesh.boundingSphere.clone();
        shadowMesh.frustumCulled = true;
        meshes.push(shadowMesh);
        disposables.push(shadowMesh);
      }
      meshes.push(mesh);
      disposables.push(mesh);
    }

    return { meshes, disposables };
  }, [gltfScene, placements, cacheKey, waterDamp, brightness, sinkOffset, addFoundationPlinth, addContactShadow, plinthMat, bluestoneMap, floorBlendMaxY, overrideMaterial]);

  useEffect(() => {
    return () => {
      if (bundle) bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  if (!bundle) return null;
  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

/**
 * 1. Instanced Suzhou White-Plaster Courtyard Walls with Dark-Slate Tile Coping (粉墙黛瓦矮院墙)
 * Only 2 Draw Calls total (1 wall body mesh + 1 sloped tile coping cap mesh)!
 * Automatically bridges gaps > 2.5m between same-tier neighbors & frames cozy 2.5-3.5m alleys!
 */
function InstancedCourtyardWalls({ walls, wallMat, tileMat }) {
  const bundle = useMemo(() => {
    if (!walls.length) return null;
    // Unit-length (1m along X) plaster wall body: h = 2.25m, thickness = 0.36m, base at y = 0
    const bodyGeo = ensureVertexColors(new THREE.BoxGeometry(1.0, 2.25, 0.36), 0.50, 1.0);
    bodyGeo.translate(0, 1.125, 0);

    // Narrow pitched slate-tile coping cap (width 0.56m overhangs wall slightly on both sides!)
    const capShape = new THREE.Shape();
    capShape.moveTo(-0.30, 0.0);
    capShape.lineTo(0.0, 0.24);
    capShape.lineTo(0.30, 0.0);
    capShape.lineTo(0.24, -0.05);
    capShape.lineTo(0.0, 0.14);
    capShape.lineTo(-0.24, -0.05);
    capShape.closePath();
    const capGeo = new THREE.ExtrudeGeometry(capShape, { depth: 1.04, bevelEnabled: false });
    // Extrude runs along +Z -> rotate +90° around Y so length runs along +X, center at X=0!
    capGeo.rotateY(Math.PI * 0.5);
    capGeo.translate(-0.52, 2.22, 0);
    ensureVertexColors(capGeo, 0.65, 1.0);

    const seeds = new Float32Array(walls.length);
    for (let i = 0; i < walls.length; i++) seeds[i] = (i * 0.6180339) % 1;
    bodyGeo.setAttribute("aInstanceSeed", new THREE.InstancedBufferAttribute(seeds, 1));
    capGeo.setAttribute("aInstanceSeed", new THREE.InstancedBufferAttribute(seeds, 1));

    const bodyMesh = new THREE.InstancedMesh(bodyGeo, wallMat, walls.length);
    const capMesh = new THREE.InstancedMesh(capGeo, tileMat, walls.length);
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadowMesh = new THREE.InstancedMesh(shadowGeo, getContactShadowMaterial(), walls.length);
    bodyMesh.frustumCulled = false;
    bodyMesh.castShadow = false;
    bodyMesh.receiveShadow = false;
    bodyMesh.layers.enable(1);
    capMesh.frustumCulled = false;
    capMesh.castShadow = false;
    capMesh.receiveShadow = false;
    capMesh.layers.enable(1);
    shadowMesh.frustumCulled = false;
    shadowMesh.castShadow = false;
    shadowMesh.receiveShadow = false;
    shadowMesh.renderOrder = 2;

    const dummy = new THREE.Object3D();
    for (let i = 0; i < walls.length; i++) {
      const w = walls[i];
      const hScale = (w.height || 2.25) / 2.25;
      // Sit strictly ON TOP of TOWN_GROUND_Y (zero sinking into bluestone paving!)
      const wy = w.y !== undefined ? w.y : TOWN_GROUND_Y;
      dummy.position.set(w.x, wy, w.z);
      dummy.rotation.set(0, w.rotY, 0);
      dummy.scale.set(w.len, hScale, 1.0);
      dummy.updateMatrix();
      bodyMesh.setMatrixAt(i, dummy.matrix);
      capMesh.setMatrixAt(i, dummy.matrix);

      dummy.position.set(w.x, wy + 0.014, w.z);
      dummy.rotation.set(0, w.rotY, 0);
      dummy.scale.set(w.len * 1.04, 1, 1.35);
      dummy.updateMatrix();
      shadowMesh.setMatrixAt(i, dummy.matrix);
    }
    bodyMesh.instanceMatrix.needsUpdate = true;
    capMesh.instanceMatrix.needsUpdate = true;
    shadowMesh.instanceMatrix.needsUpdate = true;
    return { bodyMesh, capMesh, shadowMesh, bodyGeo, capGeo, shadowGeo };
  }, [walls, wallMat, tileMat]);

  useEffect(() => {
    return () => {
      if (bundle) {
        bundle.bodyMesh.dispose();
        bundle.capMesh.dispose();
        bundle.shadowMesh.dispose();
        bundle.bodyGeo.dispose();
        bundle.capGeo.dispose();
        bundle.shadowGeo.dispose();
      }
    };
  }, [bundle]);

  if (!bundle) return null;
  return (
    <>
      <primitive object={bundle.shadowMesh} />
      <primitive object={bundle.bodyMesh} />
      <primitive object={bundle.capMesh} />
    </>
  );
}

function enableInstancedFrustumCulling(mesh, pad = 2.0) {
  if (!mesh || !mesh.count) return;
  mesh.computeBoundingSphere();
  if (mesh.boundingSphere && Number.isFinite(mesh.boundingSphere.radius) && mesh.boundingSphere.radius > 0) {
    mesh.boundingSphere.radius += pad;
    mesh.frustumCulled = true;
  }
}

/**
 * 2. Instanced Lightweight Suzhou Street Props (古镇生活小品 · 5 Draw Calls Total!):
 *  - Bluestone mooring bollards (拴船青石桩)
 *  - Waterside stone benches (临水石条凳)
 *  - Weathered dark clay water jars (墙角深色陶土水缸)
 *  - Waterside weathered stone lanterns (临水石灯笼)
 */
function InstancedStreetProps({ propsData, stoneMat, clayMat, wallMat, tileMat, timberMat, glowMat }) {
  const bundle = useMemo(() => {
    const disposables = [];
    const meshes = [];
    const dummy = new THREE.Object3D();

    const makeInst = (geo, mat, list, opts = {}) => {
      if (!list || !list.length) {
        geo.dispose();
        return null;
      }
      if (!opts.skipSeed) {
        const seeds = new Float32Array(list.length);
        for (let i = 0; i < list.length; i++) seeds[i] = (i * 0.381966) % 1;
        geo.setAttribute("aInstanceSeed", new THREE.InstancedBufferAttribute(seeds, 1));
      }
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      m.frustumCulled = false;
      if (opts.reflect) m.layers.enable(1);
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, p.rotY || 0, 0);
        const s = p.scale || 1.0;
        dummy.scale.set(p.sx || s, p.sy || s, p.sz || s);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
        if (opts.colors && opts.colors.length) {
          m.setColorAt(i, opts.colors[i % opts.colors.length]);
        }
      }
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      enableInstancedFrustumCulling(m, 2.5);
      disposables.push(geo, m);
      meshes.push(m);
      return m;
    };

    // (a) Bluestone mooring bollards (拴船青石桩: octagonal stone post h = 0.72m)
    const bollardGeo = ensureVertexColors(new THREE.CylinderGeometry(0.11, 0.14, 0.74, 8), 0.55, 1.0);
    bollardGeo.translate(0, 0.35, 0);
    makeInst(bollardGeo, stoneMat, propsData.bollards);

    // (b) Waterside stone benches (临水石条凳: slab + legs fused simply into 2 instanced parts)
    const benchTopGeo = ensureVertexColors(new THREE.BoxGeometry(1.65, 0.13, 0.44), 0.75, 1.0);
    benchTopGeo.translate(0, 0.44, 0);
    makeInst(benchTopGeo, stoneMat, propsData.benches);
    const benchLegGeo = ensureVertexColors(new THREE.BoxGeometry(1.18, 0.38, 0.32), 0.45, 0.85);
    benchLegGeo.translate(0, 0.19, 0);
    makeInst(benchLegGeo, stoneMat, propsData.benches);

    // (c) Dark clay water jars (墙角深色陶土水缸: classic curved LatheGeometry vat)
    const jarPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.36, 0.24),
      new THREE.Vector2(0.38, 0.46),
      new THREE.Vector2(0.31, 0.62),
      new THREE.Vector2(0.34, 0.67),
      new THREE.Vector2(0.27, 0.67),
      new THREE.Vector2(0.25, 0.56)
    ];
    const jarGeo = ensureVertexColors(new THREE.LatheGeometry(jarPts, 12), 0.48, 0.96);
    makeInst(jarGeo, clayMat, propsData.jars);

    // (d) Stone garden lanterns (临水石灯笼: stone pillar + pagoda cap + warm paper lantern core)
    const lanternPostGeo = ensureVertexColors(new THREE.CylinderGeometry(0.13, 0.21, 1.12, 6), 0.52, 0.95);
    lanternPostGeo.translate(0, 0.56, 0);
    makeInst(lanternPostGeo, stoneMat, propsData.lanterns);
    const lanternCapGeo = ensureVertexColors(new THREE.ConeGeometry(0.36, 0.26, 6), 0.65, 1.0);
    lanternCapGeo.translate(0, 1.48, 0);
    makeInst(lanternCapGeo, stoneMat, propsData.lanterns);
    const lanternCoreGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.30, 6);
    lanternCoreGeo.translate(0, 1.24, 0);
    makeInst(lanternCoreGeo, glowMat, propsData.lanterns, { reflect: true });
    if (false && propsData.lanterns && propsData.lanterns.length) {
      const stoneHaloMat = new THREE.SpriteMaterial({
        map: getWarmLanternGlowTexture(),
        color: "#ffad50",
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: true
      });
      disposables.push(stoneHaloMat);
      for (const l of propsData.lanterns) {
        const sc = l.scale || 1.0;
        const sp = new THREE.Sprite(stoneHaloMat);
        sp.position.set(l.x, l.y + 1.24 * sc, l.z);
        sp.scale.set(1.08 * sc, 1.08 * sc, 1.0);
        sp.layers.enable(1);
        sp.raycast = () => null;
        meshes.push(sp);
      }
    }

    // (e) Ancient Suzhou Bluestone Courtyard Wells (青石古井: octagonal stone collar + apron slab + dark well water)
    if (propsData.wells && propsData.wells.length) {
      const wellApronGeo = ensureVertexColors(new THREE.BoxGeometry(2.3, 0.14, 2.3), 0.52, 0.92);
      wellApronGeo.translate(0, 0.07, 0);
      makeInst(wellApronGeo, stoneMat, propsData.wells);

      const wellCollarGeo = ensureVertexColors(new THREE.CylinderGeometry(0.68, 0.76, 0.74, 8), 0.48, 0.96);
      wellCollarGeo.translate(0, 0.46, 0);
      makeInst(wellCollarGeo, stoneMat, propsData.wells);

      const wellLipGeo = ensureVertexColors(new THREE.TorusGeometry(0.60, 0.10, 6, 8), 0.62, 1.0);
      wellLipGeo.rotateX(Math.PI * 0.5);
      wellLipGeo.translate(0, 0.83, 0);
      makeInst(wellLipGeo, stoneMat, propsData.wells);

      const wellWaterGeo = new THREE.CircleGeometry(0.52, 8);
      wellWaterGeo.rotateX(-Math.PI * 0.5);
      wellWaterGeo.translate(0, 0.76, 0);
      const wellWaterMat = new THREE.MeshStandardMaterial({
        color: "#1e2a28",
        roughness: 0.22,
        metalness: 0.05,
        fog: true
      });
      disposables.push(wellWaterMat);
      makeInst(wellWaterGeo, wellWaterMat, propsData.wells);
    }

    // (f) Sculpted Taihu Limestone Courtyard Rockeries (四合院天井太湖石假山: stacked organic peak stones + mossy base!)
    if (propsData.rockeries && propsData.rockeries.length) {
      const rockBaseGeo = ensureVertexColors(new THREE.DodecahedronGeometry(1.45, 1), 0.45, 0.88);
      rockBaseGeo.scale(1.25, 0.52, 1.08);
      rockBaseGeo.translate(0, 0.48, 0);
      makeInst(rockBaseGeo, stoneMat, propsData.rockeries);

      const rockMainGeo = ensureVertexColors(new THREE.DodecahedronGeometry(0.92, 1), 0.56, 1.0);
      rockMainGeo.scale(0.86, 1.55, 0.72);
      rockMainGeo.rotateY(0.45);
      rockMainGeo.translate(-0.18, 1.65, 0.08);
      makeInst(rockMainGeo, stoneMat, propsData.rockeries);

      const rockSideGeo = ensureVertexColors(new THREE.DodecahedronGeometry(0.72, 1), 0.52, 0.96);
      rockSideGeo.scale(0.95, 1.15, 0.82);
      rockSideGeo.rotateZ(-0.22);
      rockSideGeo.translate(0.68, 1.15, -0.24);
      makeInst(rockSideGeo, stoneMat, propsData.rockeries);
    }

    // (g) Suzhou White-Plaster Gate Piers / Wall End Pillars (粉墙门垛 + 黛瓦顶帽)
    if (propsData.wallPiers && propsData.wallPiers.length && wallMat && tileMat) {
      const pierGeo = ensureVertexColors(new THREE.BoxGeometry(0.56, 2.48, 0.56), 0.54, 1.0);
      pierGeo.translate(0, 1.24, 0);
      makeInst(pierGeo, wallMat, propsData.wallPiers, { reflect: true });
      const capGeo = ensureVertexColors(new THREE.ConeGeometry(0.52, 0.28, 4), 0.62, 1.0);
      capGeo.rotateY(Math.PI * 0.25);
      capGeo.translate(0, 2.60, 0);
      makeInst(capGeo, tileMat, propsData.wallPiers, { reflect: true });
    }

    // (h) Raised Bluestone Courtyard Flowerbeds (青石围砌花坛 + 湿润暗土)
    if (propsData.flowerbeds && propsData.flowerbeds.length) {
      const soilMat = new THREE.MeshStandardMaterial({ color: "#303628", roughness: 0.96, metalness: 0.0, fog: true });
      disposables.push(soilMat);
      const curbGeo = ensureVertexColors(new THREE.BoxGeometry(2.35, 0.44, 1.22), 0.52, 0.96);
      curbGeo.translate(0, 0.22, 0);
      makeInst(curbGeo, stoneMat, propsData.flowerbeds);
      const soilGeo = new THREE.BoxGeometry(2.05, 0.46, 0.92);
      soilGeo.translate(0, 0.23, 0);
      makeInst(soilGeo, soilMat, propsData.flowerbeds, { skipSeed: true });
    }

    // (i) Courtyard Round Stone Tea Table + 4 Round Stools (庭院青石圆桌四凳)
    if (propsData.teaSets && propsData.teaSets.length) {
      const tblTopGeo = ensureVertexColors(new THREE.CylinderGeometry(0.58, 0.56, 0.11, 12), 0.72, 1.0);
      tblTopGeo.translate(0, 0.72, 0);
      makeInst(tblTopGeo, stoneMat, propsData.teaSets);
      const tblLegGeo = ensureVertexColors(new THREE.CylinderGeometry(0.18, 0.26, 0.68, 8), 0.45, 0.88);
      tblLegGeo.translate(0, 0.34, 0);
      makeInst(tblLegGeo, stoneMat, propsData.teaSets);
      const stoolList = [];
      for (const ts of propsData.teaSets) {
        const r = 0.86 * (ts.scale || 1.0);
        for (let k = 0; k < 4; k++) {
          const a = (ts.rotY || 0) + k * Math.PI * 0.5 + 0.35;
          stoolList.push({ x: ts.x + Math.cos(a) * r, y: ts.y, z: ts.z + Math.sin(a) * r, scale: ts.scale || 1.0 });
        }
      }
      const stoolGeo = ensureVertexColors(new THREE.CylinderGeometry(0.21, 0.19, 0.42, 10), 0.55, 0.96);
      stoolGeo.translate(0, 0.21, 0);
      makeInst(stoolGeo, stoneMat, stoolList);
    }

    // (j) Traditional Bamboo-Frame Suzhou Canvas Tea Canopies (油布/蓝印遮阳凉棚)
    if (propsData.canopies && propsData.canopies.length && timberMat) {
      const postList = [];
      for (const cp of propsData.canopies) {
        const s = cp.scale || 1.0;
        const c = Math.cos(cp.rotY || 0);
        const sn = Math.sin(cp.rotY || 0);
        for (const [lx, lz] of [[-1.35, -1.15], [1.35, -1.15], [-1.35, 1.15], [1.35, 1.15]]) {
          postList.push({
            x: cp.x + (lx * c + lz * sn) * s,
            y: cp.y,
            z: cp.z + (-lx * sn + lz * c) * s,
            scale: s
          });
        }
      }
      const postGeo = ensureVertexColors(new THREE.CylinderGeometry(0.048, 0.058, 2.38, 6), 0.48, 0.92);
      postGeo.translate(0, 1.19, 0);
      makeInst(postGeo, timberMat, postList);

      const clothMat = new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.90,
        metalness: 0.0,
        side: THREE.DoubleSide,
        fog: true
      });
      disposables.push(clothMat);
      const clothColors = [
        new THREE.Color("#d0c9b6"), // Warm raw Suzhou linen
        new THREE.Color("#526675"), // Muted antique indigo cloth (蓝印花布)
        new THREE.Color("#c5beaa"), // Aged canvas
        new THREE.Color("#6b6254")  // Weathered tea-cloth taupe
      ];
      const roofGeo = new THREE.ConeGeometry(2.15, 0.52, 4);
      roofGeo.rotateY(Math.PI * 0.25);
      roofGeo.scale(1.12, 1.0, 0.96);
      roofGeo.translate(0, 2.52, 0);
      makeInst(roofGeo, clothMat, propsData.canopies, { skipSeed: true, colors: clothColors, reflect: true });
    }

    // (k) Terracotta Potted Planters with Lush Shrub Mound (陶土盆栽)
    if (propsData.planters && propsData.planters.length) {
      const potGeo = ensureVertexColors(new THREE.CylinderGeometry(0.32, 0.22, 0.42, 10), 0.48, 0.95);
      potGeo.translate(0, 0.21, 0);
      makeInst(potGeo, clayMat, propsData.planters);
      const bushMat = new THREE.MeshStandardMaterial({ color: "#4e7037", roughness: 0.92, metalness: 0.0, fog: true });
      disposables.push(bushMat);
      const bushGeo = new THREE.DodecahedronGeometry(0.34, 1);
      bushGeo.scale(1.05, 0.85, 1.05);
      bushGeo.translate(0, 0.58, 0);
      makeInst(bushGeo, bushMat, propsData.planters, {
        skipSeed: true,
        colors: [new THREE.Color("#567a3d"), new THREE.Color("#456531"), new THREE.Color("#648646")]
      });
    }

    // (l) Weathered Wooden Crates / Courtyard Storage Boxes (老木箱/杂物箱)
    if (propsData.crates && propsData.crates.length && timberMat) {
      const crateGeo = ensureVertexColors(new THREE.BoxGeometry(0.76, 0.52, 0.56), 0.46, 0.92);
      crateGeo.translate(0, 0.26, 0);
      makeInst(crateGeo, timberMat, propsData.crates);
    }

    return { meshes, disposables };
  }, [propsData, stoneMat, clayMat, wallMat, tileMat, timberMat, glowMat]);

  useEffect(() => {
    return () => {
      bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

/**
 * 3. Instanced Moored Wupeng Boats (靠岸停泊乌篷船 · 1 Draw Call, gentle water sway!)
 */
function InstancedMooredBoats({ boatMesh, placements }) {
  const meshRef = useRef(null);
  const minY = boatMesh ? boatMesh.minY : 0;
  const item = useMemo(() => {
    if (!boatMesh || !placements.length) return null;
    const mesh = new THREE.InstancedMesh(boatMesh.geometry, boatMesh.material, placements.length);
    mesh.frustumCulled = false;
    mesh.layers.enable(1);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      const floatY = -minY * p.scale + 0.02;
      dummy.position.set(p.x, floatY, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return mesh;
  }, [boatMesh, placements, minY]);

  useEffect(() => {
    meshRef.current = item;
    return () => {
      if (item) item.dispose();
    };
  }, [item]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((state) => {
    if (!meshRef.current || !placements.length) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      const ph = p.phase || i * 1.7;
      const floatY = -minY * p.scale + 0.02;
      dummy.position.set(p.x, floatY + Math.sin(t * 1.2 + ph) * 0.018, p.z);
      dummy.rotation.set(Math.sin(t * 0.95 + ph) * 0.012, p.rotY, Math.cos(t * 0.85 + ph) * 0.014);
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!item) return null;
  return <primitive object={item} />;
}

/**
 * 4. Restrained Warm Amber Eave Lanterns & Window Glow Accents (极克制暖琥珀微光点缀 · Zero PointLights!)
 */
function InstancedWarmGlowAccents({ eaveLanterns, windowGlows }) {
  const bundle = useMemo(() => {
    const disposables = [];
    const meshes = [];
    const dummy = new THREE.Object3D();

    const amberMat = new THREE.MeshStandardMaterial({
      color: "#d89a52",
      emissive: "#d89a52",
      emissiveIntensity: 0.56,
      roughness: 0.65,
      metalness: 0.0,
      fog: true
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: "#323738",
      roughness: 0.78,
      metalness: 0.0,
      fog: true
    });
    const winMat = new THREE.MeshBasicMaterial({
      color: "#d89a52",
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      fog: true,
      side: THREE.DoubleSide
    });
    disposables.push(amberMat, capMat, winMat);

    // Lanterns reserved exclusively for the 7 portfolio exhibit landmarks (SevenExhibits.jsx)
    if (false && eaveLanterns.length) {
      const bodyGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.30, 8);
      const capGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.05, 8);
      capGeo.translate(0, 0.16, 0);
      const bodyM = new THREE.InstancedMesh(bodyGeo, amberMat, eaveLanterns.length);
      const capM = new THREE.InstancedMesh(capGeo, capMat, eaveLanterns.length);
      bodyM.frustumCulled = false;
      capM.frustumCulled = false;
      for (let i = 0; i < eaveLanterns.length; i++) {
        const l = eaveLanterns[i];
        dummy.position.set(l.x, l.y, l.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        bodyM.setMatrixAt(i, dummy.matrix);
        capM.setMatrixAt(i, dummy.matrix);
      }
      bodyM.instanceMatrix.needsUpdate = true;
      capM.instanceMatrix.needsUpdate = true;
      disposables.push(bodyGeo, capGeo, bodyM, capM);
      meshes.push(bodyM, capM);
    }

    if (windowGlows.length) {
      const winGeo = new THREE.PlaneGeometry(1.15, 0.85);
      const winM = new THREE.InstancedMesh(winGeo, winMat, windowGlows.length);
      winM.frustumCulled = false;
      for (let i = 0; i < windowGlows.length; i++) {
        const w = windowGlows[i];
        dummy.position.set(w.x, w.y, w.z);
        dummy.rotation.set(0, w.rotY, 0);
        dummy.scale.set(w.sx || 1.0, w.sy || 1.0, 1.0);
        dummy.updateMatrix();
        winM.setMatrixAt(i, dummy.matrix);
      }
      winM.instanceMatrix.needsUpdate = true;
      disposables.push(winGeo, winM);
      meshes.push(winM);
    }

    return { meshes, disposables };
  }, [eaveLanterns, windowGlows]);

  useEffect(() => {
    return () => {
      bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

function InstancedInkFoliage({ placements, material, width, height, crossCount = 2, reflect = false, addCanopyCap = false }) {
  const item = useMemo(() => {
    if (!placements.length) return null;
    const geo = buildCrossedInkCardGeometry(width, height, crossCount, addCanopyCap);
    const seeds = new Float32Array(placements.length);
    for (let i = 0; i < placements.length; i++) {
      seeds[i] = placements[i].seed ?? ((i * 0.6180339) % 1);
    }
    geo.setAttribute("aInstanceSeed", new THREE.InstancedBufferAttribute(seeds, 1));

    const mesh = new THREE.InstancedMesh(geo, material, placements.length);
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (reflect) mesh.layers.enable(1);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.tiltX || 0, p.rotY, p.tiltZ || 0);
      dummy.scale.set(p.sx, p.sy, p.sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return { mesh, geo };
  }, [placements, material, width, height, crossCount, addCanopyCap]);

  useEffect(() => {
    return () => {
      if (item) {
        item.mesh.dispose();
        item.geo.dispose();
      }
    };
  }, [item]);

  if (!item) return null;
  return <primitive object={item.mesh} />;
}

/**
 * Sculpted Jiangnan Taihu / Yellow-Stone Garden Rockery Clusters (Blender 18 KB Draco GLB -> 3 InstancedMeshes!)
 * Reuses existing bluestone PBR albedo/normal maps + baked crevice AO for zero extra texture weight.
 */
function InstancedScenicRocks({ gltfScene, placements, albedoMap, normalMap }) {
  const bundle = useMemo(() => {
    if (!placements || !placements.length || !gltfScene) return null;
    const geos = [];
    gltfScene.traverse((obj) => {
      if (obj.isMesh && obj.geometry) {
        geos.push(obj.geometry);
      }
    });
    if (!geos.length) return null;

    const rockMat = new THREE.MeshStandardMaterial({
      color: "#a8a497",
      map: albedoMap,
      normalMap: normalMap,
      normalScale: new THREE.Vector2(1.35, 1.35),
      vertexColors: true,
      roughness: 0.90,
      metalness: 0.0,
      fog: true
    });

    const buckets = geos.map(() => []);
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      buckets[(p.variant || 0) % geos.length].push(p);
    }

    const meshes = [];
    const disposables = [rockMat];
    const dummy = new THREE.Object3D();
    const rockColors = [
      new THREE.Color("#b4b0a2"),
      new THREE.Color("#9e9b8f"),
      new THREE.Color("#aca696"),
      new THREE.Color("#919288")
    ];

    for (let bi = 0; bi < buckets.length; bi++) {
      const list = buckets[bi];
      if (!list.length) continue;
      const im = new THREE.InstancedMesh(geos[bi], rockMat, list.length);
      im.castShadow = false;
      im.receiveShadow = false;
      im.frustumCulled = false;
      im.layers.enable(1);
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx || 0, p.rotY || 0, p.rz || 0);
        dummy.scale.set(p.sx, p.sy, p.sz);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
        im.setColorAt(i, rockColors[(i + bi) % rockColors.length]);
      }
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      enableInstancedFrustumCulling(im, 3.0);
      meshes.push(im);
      disposables.push(im);
    }

    return { meshes, disposables };
  }, [gltfScene, placements, albedoMap, normalMap]);

  useEffect(() => {
    return () => {
      if (bundle) bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  if (!bundle) return null;
  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

/**
 * Slender 3D Fresh Emerald Bamboo Culms (1 single Draw Call!) paired with bamboo leaf cards
 * so up-close pavilion & garden bamboo groves show real vertical green stalks like the Suzhou photo!
 */
function InstancedBambooStalks({ placements }) {
  const bundle = useMemo(() => {
    if (!placements || !placements.length) return null;
    const geo = new THREE.CylinderGeometry(0.028, 0.044, 1.0, 5);
    geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.56,
      metalness: 0.0,
      fog: true
    });
    const mesh = new THREE.InstancedMesh(geo, mat, placements.length);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    mesh.layers.enable(1);

    const dummy = new THREE.Object3D();
    const tones = [
      new THREE.Color("#5c8646"),
      new THREE.Color("#4d753c"),
      new THREE.Color("#699450"),
      new THREE.Color("#466c38")
    ];
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.tiltX || 0, p.rotY || 0, p.tiltZ || 0);
      dummy.scale.set(p.thick || 1.0, p.h, p.thick || 1.0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, tones[i % tones.length]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    enableInstancedFrustumCulling(mesh, 3.0);
    return { mesh, geo, mat };
  }, [placements]);

  useEffect(() => {
    return () => {
      if (bundle) {
        bundle.mesh.dispose();
        bundle.geo.dispose();
        bundle.mat.dispose();
      }
    };
  }, [bundle]);

  if (!bundle) return null;
  return <primitive object={bundle.mesh} />;
}

/**
 * Low Carved Suzhou Bluestone Waterside Balustrade (临水低矮青石护栏 · Follows exact canal curve!)
 * Only 3 InstancedMeshes total (posts + top stone rail + low curb plinth), 0 KB asset weight!
 */
function InstancedWatersideRailings({ posts, spans, stoneMat }) {
  const bundle = useMemo(() => {
    if ((!posts || !posts.length) && (!spans || !spans.length)) return null;
    const meshes = [];
    const disposables = [];
    const dummy = new THREE.Object3D();

    if (posts.length) {
      const postGeo = new THREE.BoxGeometry(0.18, 0.78, 0.18);
      postGeo.translate(0, 0.39, 0);
      const postMesh = new THREE.InstancedMesh(postGeo, stoneMat, posts.length);
      postMesh.castShadow = false;
      postMesh.receiveShadow = false;
      postMesh.frustumCulled = false;
      postMesh.layers.enable(1);
      for (let i = 0; i < posts.length; i++) {
        const p = posts[i];
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, p.rotY, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        postMesh.setMatrixAt(i, dummy.matrix);
      }
      postMesh.instanceMatrix.needsUpdate = true;
      enableInstancedFrustumCulling(postMesh, 2.5);
      meshes.push(postMesh);
      disposables.push(postGeo, postMesh);
    }

    if (spans.length) {
      const topGeo = new THREE.BoxGeometry(0.14, 0.13, 1.0);
      const baseGeo = new THREE.BoxGeometry(0.22, 0.16, 1.0);
      const topMesh = new THREE.InstancedMesh(topGeo, stoneMat, spans.length);
      const baseMesh = new THREE.InstancedMesh(baseGeo, stoneMat, spans.length);
      topMesh.castShadow = false;
      topMesh.receiveShadow = false;
      topMesh.frustumCulled = false;
      topMesh.layers.enable(1);
      baseMesh.castShadow = false;
      baseMesh.receiveShadow = false;
      baseMesh.frustumCulled = false;
      baseMesh.layers.enable(1);

      for (let i = 0; i < spans.length; i++) {
        const s = spans[i];
        dummy.position.set(s.x, s.y + 0.64, s.z);
        dummy.rotation.set(0, s.rotY, 0);
        dummy.scale.set(1, 1, s.len);
        dummy.updateMatrix();
        topMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(s.x, s.y + 0.08, s.z);
        dummy.rotation.set(0, s.rotY, 0);
        dummy.scale.set(1, 1, s.len);
        dummy.updateMatrix();
        baseMesh.setMatrixAt(i, dummy.matrix);
      }
      topMesh.instanceMatrix.needsUpdate = true;
      baseMesh.instanceMatrix.needsUpdate = true;
      enableInstancedFrustumCulling(topMesh, 2.5);
      enableInstancedFrustumCulling(baseMesh, 2.5);
      meshes.push(topMesh, baseMesh);
      disposables.push(topGeo, baseGeo, topMesh, baseMesh);
    }

    return { meshes, disposables };
  }, [posts, spans, stoneMat]);

  useEffect(() => {
    return () => {
      if (bundle) bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  if (!bundle) return null;
  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

function CruisingWupengBoats({ boatMesh, count = 4 }) {
  const meshRef = useRef(null);
  const minY = boatMesh ? boatMesh.minY : 0;

  // Collision-proof closed-loop two-lane canal cruise curve (hy-wupeng-boat native 6.20m L x 1.70m W):
  //  - Open canal: wide +-1.95m lanes (3.90m center-to-center -> ~2.34m clear water gap between passing 1.56m hulls!)
  //  - Bridges: tapers smoothly to dead-center (0.0m) through White Stone Bridge (+15) arch apex & Corridor Bridge (-14.5)
  //    central pier bay (4.04m clear between inner piers -> ~1.24m margin on BOTH sides!)
  //  - Symmetric north (-26..-33.4) & south (+68..+74.6) U-turns + exact 1/3 phase spacing lock all opposing passes
  //    strictly to open canal water (z ~ +38m & z ~ +2.5m), NEVER inside either bridge!
  const curve = useMemo(() => {
    const lanePt = (z, laneSign) => {
      const rx = riverCenterX(z);
      const nearB1 = Math.exp(-Math.pow((z - 15.0) / 6.2, 2));
      const nearB2 = Math.exp(-Math.pow((z + 14.5) / 6.2, 2));
      // Smoothly steer into the 6.8m-wide West (-X) navigable channel beside the 7th Water Mirror Hall (z = -34..-56)
      const nearHall = Math.exp(-Math.pow((z + 45.0) / 13.5, 4));
      const bridgePinch = Math.max(nearB1, nearB2, nearHall);
      const laneW = z < -62 ? 1.55 : 1.95;
      const off = laneSign * laneW * (1.0 - bridgePinch);
      const center = rx * (1.0 - nearHall) + (-10.85) * nearHall;
      return new THREE.Vector3(center + off, 0, z);
    };
    const pts = [];
    // Northbound leg (+66 -> -112): passes under both bridges AND through West navigable channel beside 7th museum!
    for (let z = 66; z >= -112; z -= 6) pts.push(lanePt(z, 1));
    // Smooth northern turnaround at rear canal tree-line (z = -115..-121)
    const rxN = riverCenterX(-118);
    pts.push(new THREE.Vector3(rxN + 1.8, 0, -116.5));
    pts.push(new THREE.Vector3(rxN + 1.4, 0, -119.8));
    pts.push(new THREE.Vector3(rxN + 0.0, 0, -121.0));
    pts.push(new THREE.Vector3(rxN - 1.4, 0, -119.8));
    pts.push(new THREE.Vector3(rxN - 1.8, 0, -116.5));
    // Southbound leg (-112 -> +66)
    for (let z = -112; z <= 66; z += 6) pts.push(lanePt(z, -1));
    // Symmetric southern turnaround behind opening vista (z = +69..+74.6)
    const rxS = riverCenterX(71);
    pts.push(new THREE.Vector3(rxS - 2.5, 0, 69.8));
    pts.push(new THREE.Vector3(rxS - 2.0, 0, 73.4));
    pts.push(new THREE.Vector3(rxS + 0.0, 0, 74.6));
    pts.push(new THREE.Vector3(rxS + 2.0, 0, 73.4));
    pts.push(new THREE.Vector3(rxS + 2.5, 0, 69.8));
    return new THREE.CatmullRomCurve3(pts, true, "centripetal", 0.5);
  }, []);

  // Exact 1/3 phase spacing guarantees all 3 boats only ever pass each other in wide open canal (z ~ +38m & +2.5m)
  const boatConfigs = useMemo(
    () => [
      { phase: 0.08, scale: 0.92, swayPh: 0.0 },
      { phase: 0.33, scale: 0.89, swayPh: 1.6 },
      { phase: 0.58, scale: 0.91, swayPh: 3.2 },
      { phase: 0.83, scale: 0.90, swayPh: 4.8 }
    ].slice(0, count),
    [count]
  );

  const uRef = useRef(null);
  if (!uRef.current || uRef.current.length !== boatConfigs.length) {
    uRef.current = boatConfigs.map((bc) => bc.phase % 1.0);
  }

  const item = useMemo(() => {
    if (!boatMesh || !boatConfigs.length) return null;
    const mesh = new THREE.InstancedMesh(boatMesh.geometry, boatMesh.material, boatConfigs.length);
    mesh.frustumCulled = false;
    mesh.layers.enable(1);
    return mesh;
  }, [boatMesh, boatConfigs]);

  // 1 small warm amber bow/canopy lantern + glow Sprite per cruising Wupeng boat (Layer 1 for water reflection!)
  const boatLanterns = useMemo(() => {
    if (!boatMesh || !boatConfigs.length) return null;
    const bodyGeo = new THREE.CylinderGeometry(0.085, 0.075, 0.19, 6);
    const capGeo = new THREE.ConeGeometry(0.11, 0.07, 6);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: "#f5b058",
      emissive: "#ff9b3d",
      emissiveIntensity: 1.55,
      roughness: 0.45,
      fog: true
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: "#43382c",
      roughness: 0.65,
      metalness: 0.22,
      fog: true
    });
    const haloMat = new THREE.SpriteMaterial({
      map: getWarmLanternGlowTexture(),
      color: "#ffa948",
      transparent: true,
      opacity: 0.64,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: true
    });
    const groups = boatConfigs.map(() => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.layers.enable(1);
      body.raycast = () => null;
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 0.125;
      cap.layers.enable(1);
      cap.raycast = () => null;
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(1.32, 1.32, 1.0);
      halo.layers.enable(1);
      halo.raycast = () => null;
      g.add(body, cap, halo);
      return g;
    });
    return { groups, disposables: [bodyGeo, capGeo, bodyMat, capMat, haloMat] };
  }, [boatMesh, boatConfigs]);

  useEffect(() => {
    meshRef.current = item;
    return () => {
      if (item) item.dispose();
    };
  }, [item]);

  useEffect(() => {
    return () => {
      if (boatLanterns) boatLanterns.disposables.forEach((d) => d.dispose());
    };
  }, [boatLanterns]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const posList = useMemo(() => boatConfigs.map(() => new THREE.Vector3()), [boatConfigs]);
  const tangList = useMemo(() => boatConfigs.map(() => new THREE.Vector3()), [boatConfigs]);

  useFrame((state, delta) => {
    if (!meshRef.current || !boatConfigs.length) return;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const baseSpeed = 0.00215; // ~0.85 m/s peaceful gliding drift along full ~395m south-to-north canal loop
    const us = uRef.current;
    const n = boatConfigs.length;

    for (let i = 0; i < n; i++) {
      curve.getPointAt(us[i], posList[i]);
      curve.getTangentAt(us[i], tangList[i]);
    }

    const inBridgeZone = (z) =>
      (z > 8.5 && z < 21.5) ? 1 :
      (z > -21.0 && z < -8.0) ? 2 :
      (z > -57.0 && z < -33.0) ? 3 : 0;

    // Runtime defense-in-depth yield: never allow two boats inside the same bridge arch or museum channel simultaneously
    for (let i = 0; i < n; i++) {
      const zi = posList[i].z;
      const tzi = tangList[i].z;
      let speedMul = 1.0;
      const myZone = inBridgeZone(zi);
      if (myZone === 0) {
        const approB1 = (zi >= 21.5 && zi < 25.5 && tzi < 0) || (zi <= 8.5 && zi > 4.5 && tzi > 0);
        const approB2 = (zi >= -8.0 && zi < -4.0 && tzi < 0) || (zi <= -21.0 && zi > -25.0 && tzi > 0);
        const approH  = (zi >= -33.0 && zi < -28.0 && tzi < 0) || (zi <= -57.0 && zi > -62.0 && tzi > 0);
        for (let j = 0; j < n; j++) {
          if (i === j) continue;
          const oz = inBridgeZone(posList[j].z);
          if ((approB1 && oz === 1) || (approB2 && oz === 2) || (approH && oz === 3)) {
            speedMul = 0.04;
            break;
          }
        }
      }
      us[i] = (us[i] + dt * baseSpeed * speedMul) % 1.0;
      curve.getPointAt(us[i], posList[i]);
      curve.getTangentAt(us[i], tangList[i]);
    }

    // Gentle lateral safety nudge if two boats ever come within hull length and < 2.65m sideways
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const dz = posList[i].z - posList[j].z;
        const dx = posList[i].x - posList[j].x;
        if (Math.abs(dz) < 6.4 && Math.abs(dx) < 2.65) {
          const push = (2.65 - Math.abs(dx)) * 0.52 * (dx >= 0 ? 1 : -1);
          posList[i].x += push;
          posList[j].x -= push;
        }
      }
    }

    for (let i = 0; i < n; i++) {
      const bc = boatConfigs[i];
      const p = posList[i];
      const tg = tangList[i];
      const tLen = Math.hypot(tg.x, tg.z) || 1.0;
      const fx = tg.x / tLen;
      const fz = tg.z / tLen;
      // Local +X points along bow -> rotY = atan2(-tz, tx) aligns bow smoothly with flow tangent!
      const yaw = Math.atan2(-tg.z, tg.x);
      const floatY = -minY * bc.scale + 0.02 + Math.sin(elapsed * 1.25 + bc.swayPh) * 0.018;
      dummy.position.set(p.x, floatY, p.z);
      dummy.rotation.set(
        Math.sin(elapsed * 0.95 + bc.swayPh) * 0.012,
        yaw,
        Math.cos(elapsed * 0.85 + bc.swayPh) * 0.015
      );
      dummy.scale.set(bc.scale, bc.scale, bc.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);

      // Publish live boat world position & heading for Kelvin V-wake water shader (0 extra geometry!)
      if (CRUISING_BOAT_STATES[i]) {
        CRUISING_BOAT_STATES[i].x = p.x;
        CRUISING_BOAT_STATES[i].z = p.z;
        CRUISING_BOAT_STATES[i].dirX = fx;
        CRUISING_BOAT_STATES[i].dirZ = fz;
        CRUISING_BOAT_STATES[i].active = true;
      }

      // Anchor warm bow/canopy lantern smoothly above each moving boat
      if (boatLanterns && boatLanterns.groups[i]) {
        boatLanterns.groups[i].position.set(
          p.x + fx * 1.92 * bc.scale,
          floatY + 1.18 * bc.scale,
          p.z + fz * 1.92 * bc.scale
        );
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!item) return null;
  return (
    <>
      <primitive object={item} />
      {boatLanterns &&
        boatLanterns.groups.map((g, idx) => <primitive key={idx} object={g} />)}
    </>
  );
}

/**
 * Dense Lightweight Jiangnan Roof-Sea Kit (44.6 KB GLB, 5 modular archetypes split by material slot!)
 * Renders 250+ tightly interlocked multi-Jin parallel-ridge Suzhou houses with real PBR tiles,
 * crisp white plaster walls, stepped Matouqiang gables & recessed dark skywells in minimal Draw Calls!
 */
function InstancedRoofSeaKit({ gltfScene, placements, materials }) {
  const bundle = useMemo(() => {
    if (!gltfScene || !placements || !placements.length || !materials) return null;
    // Group mesh parts by archetype key (e.g. "RoofBlock_LongRow") and slot ("Mat_RoofTile")
    const partMap = {};
    gltfScene.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry || !obj.name.includes("__")) return;
      const [archKey, slot] = obj.name.split("__");
      if (!partMap[archKey]) partMap[archKey] = [];
      partMap[archKey].push({ slot, geometry: obj.geometry });
    });

    const grouped = {};
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      if (!grouped[p.key]) grouped[p.key] = [];
      grouped[p.key].push(p);
    }

    const meshes = [];
    const disposables = [];
    const dummy = new THREE.Object3D();

    for (const [archKey, list] of Object.entries(grouped)) {
      const parts = partMap[archKey];
      if (!parts || !parts.length || !list.length) continue;
      const seeds = new Float32Array(list.length);
      for (let i = 0; i < list.length; i++) seeds[i] = list[i].seed ?? ((i * 0.6180339) % 1);

      for (const part of parts) {
        const geo = part.geometry.clone();
        if (!geo.attributes.color) {
          const arr = new Float32Array(geo.attributes.position.count * 3).fill(1.0);
          geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
        }
        geo.setAttribute("aInstanceSeed", new THREE.InstancedBufferAttribute(seeds, 1));
        const mat = materials[part.slot] || materials.Mat_Plaster;
        const im = new THREE.InstancedMesh(geo, mat, list.length);
        im.castShadow = false;
        im.receiveShadow = false;
        im.frustumCulled = false;

        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          dummy.position.set(p.x, p.y, p.z);
          dummy.rotation.set(0, p.rotY, 0);
          dummy.scale.set(p.sx, p.sy, p.sz);
          dummy.updateMatrix();
          im.setMatrixAt(i, dummy.matrix);
        }
        im.instanceMatrix.needsUpdate = true;
        enableInstancedFrustumCulling(im, 4.0);
        meshes.push(im);
        disposables.push(geo, im);
      }
    }
    return { meshes, disposables };
  }, [gltfScene, placements, materials]);

  useEffect(() => {
    return () => {
      if (bundle) bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  if (!bundle) return null;
  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

/**
 * Real 3D Hunyuan Tree InstancedMesh (`hy-camphor-tree.glb` 92 KB / `hy-willow-tree.glb` 109 KB)
 * - Plan A (Auto-Sink): computes geometry.boundingBox and sinks y = groundY - boxHeight * 0.08 * sy to bury root flares cleanly
 * - Plan B (Shader Local Base-Clip): discards wide/tilted pedestal fringes below 6.8% height outside trunk radius
 * - Unified Lighting: zero dark tint multiplying black (near #ffffff), top-bright/bottom-dark 0.78->1.12, unified height fog!
 */
function InstancedHunyuanTree({
  gltfScene,
  placements,
  sinkFrac = 0.08,
  baseCutFrac = 0.068,
  trunkRadiusFrac = 0.095,
  swayAmp = 0.09,
  cacheKey = "hy-real-tree-v1",
  reflect = false
}) {
  const bundle = useMemo(() => {
    if (!gltfScene || !placements || !placements.length) return null;
    const found = extractFirstHunyuanMesh(gltfScene);
    if (!found) return null;

    const geo = found.geometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const boxMinY = bb ? bb.min.y : 0.0;
    const boxHeight = bb ? Math.max(0.5, bb.max.y - bb.min.y) : 9.0;
    const cx = bb ? 0.5 * (bb.min.x + bb.max.x) : 0.0;
    const cz = bb ? 0.5 * (bb.min.z + bb.max.z) : 0.0;

    const mat = createHunyuanTreeMaterial(found.material, {
      boxMinY,
      boxHeight,
      trunkCenterXZ: [cx, cz],
      baseCutFrac,
      trunkRadius: boxHeight * trunkRadiusFrac,
      swayAmp,
      cacheKey
    });

    // Subtle natural luminance variation near #ffffff (NEVER dark multiplying black!)
    const subtleTints = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#f4f7f1"),
      new THREE.Color("#eef3eb"),
      new THREE.Color("#fafcf7"),
      new THREE.Color("#f1f5ed")
    ];

    const im = new THREE.InstancedMesh(geo, mat, placements.length);
    im.castShadow = false;
    im.receiveShadow = false;
    im.frustumCulled = false;
    if (reflect) im.layers.enable(1);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      const sx = p.sx || p.scale || 1.0;
      const sy = p.sy || p.scale || 1.0;
      const sz = p.sz || p.scale || 1.0;
      // Plan A: Auto-sink by boxHeight * sinkFrac so tree root flares seat firmly underground!
      const groundY = p.y !== undefined ? p.y : TOWN_GROUND_Y;
      const ySeated = groundY - boxMinY * sy - boxHeight * sinkFrac * sy;
      dummy.position.set(p.x, ySeated, p.z);
      dummy.rotation.set(p.tiltX || 0, p.rotY || 0, p.tiltZ || 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      im.setColorAt(i, subtleTints[i % subtleTints.length]);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    enableInstancedFrustumCulling(im, 5.0);

    return { im, mat };
  }, [gltfScene, placements, sinkFrac, baseCutFrac, trunkRadiusFrac, swayAmp, cacheKey, reflect]);

  useFrame((state) => {
    if (bundle && bundle.mat.userData.uTime) {
      bundle.mat.userData.uTime.value = state.clock.elapsedTime;
    }
  });

  useEffect(() => {
    return () => {
      if (bundle) {
        bundle.mat.dispose();
        bundle.im.dispose();
      }
    };
  }, [bundle]);

  if (!bundle) return null;
  return <primitive object={bundle.im} />;
}

/**
 * Low Courtyard Shrubs (`Shrub_A` from `suzhou-camphor-trees.glb`)
 */
function InstancedCourtyardShrubs({ gltfScene, shrubPlacements }) {
  const bundle = useMemo(() => {
    if (!gltfScene || !shrubPlacements || !shrubPlacements.length) return null;
    let shrubPart = null;
    gltfScene.traverse((obj) => {
      if (obj.isMesh && obj.geometry && obj.name.startsWith("Shrub_A__")) {
        shrubPart = { geometry: obj.geometry, material: obj.material };
      }
    });
    if (!shrubPart) return null;

    const mat = createLushTreeCanopyMaterial(shrubPart.material, {
      crownMinY: 0.15,
      crownMaxY: 1.50,
      isPine: false,
      swayAmp: 0.03
    });
    const tints = [
      new THREE.Color("#dde8d6"),
      new THREE.Color("#d2e0cb"),
      new THREE.Color("#e4ecd9")
    ];
    const im = new THREE.InstancedMesh(shrubPart.geometry, mat, shrubPlacements.length);
    im.castShadow = false;
    im.receiveShadow = false;
    im.frustumCulled = false;

    const dummy = new THREE.Object3D();
    for (let i = 0; i < shrubPlacements.length; i++) {
      const p = shrubPlacements[i];
      const sc = p.scale || 1.0;
      dummy.position.set(p.x, (p.y ?? TOWN_GROUND_Y) - 0.05, p.z);
      dummy.rotation.set(0, p.rotY || 0, 0);
      dummy.scale.set((p.sx || sc) * 0.92, (p.sy || sc) * 0.85, (p.sz || sc) * 0.92);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      im.setColorAt(i, tints[i % tints.length]);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    enableInstancedFrustumCulling(im, 2.5);
    return { im, mat };
  }, [gltfScene, shrubPlacements]);

  useFrame((state) => {
    if (bundle && bundle.mat.userData.uTime) {
      bundle.mat.userData.uTime.value = state.clock.elapsedTime;
    }
  });

  useEffect(() => {
    return () => {
      if (bundle) {
        bundle.mat.dispose();
        bundle.im.dispose();
      }
    };
  }, [bundle]);

  if (!bundle) return null;
  return <primitive object={bundle.im} />;
}

/**
 * Layer 3B: Sculptural 100% Opaque Suzhou Ancient Pine (`suzhou-ancient-pine.glb`, 45.0 KB Draco)
 * Ruffled multi-clump volumetric pine-needle clouds + gnarly bark trunk (waterside corners + pagoda hill!)
 */
function InstancedAncientPines({ gltfScene, placements }) {
  const bundle = useMemo(() => {
    if (!gltfScene || !placements || !placements.length) return null;
    const parts = [];
    gltfScene.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry) return;
      parts.push({ name: obj.name, geometry: obj.geometry, material: obj.material });
    });
    if (!parts.length) return null;

    const pineTints = [
      new THREE.Color("#a6ba9f"),
      new THREE.Color("#98ae95"),
      new THREE.Color("#b2c4a8")
    ];

    const meshes = [];
    const swayMats = [];
    const disposables = [];
    const dummy = new THREE.Object3D();

    for (const part of parts) {
      const isNeedles = /Needle|Canopy|Leaf/i.test(part.name);
      let mat;
      if (isNeedles) {
        mat = createLushTreeCanopyMaterial(part.material, {
          crownMinY: 2.2,
          crownMaxY: 7.2,
          isPine: true,
          swayAmp: 0.055
        });
        swayMats.push(mat);
      } else {
        mat = enhanceHunyuanPbrMaterial(part.material, {
          fogStart: 54.0,
          fogEnd: 295.0,
          waterDamp: 0.08,
          brightness: 1.04,
          plasterLift: 0.0,
          roofSheen: 0.0,
          alphaTest: 0.0,
          vertexColors: false,
          cacheKey: "hy-ancient-pine-bark-v4"
        });
      }
      disposables.push(mat);

      const im = new THREE.InstancedMesh(part.geometry, mat, placements.length);
      im.castShadow = false;
      im.receiveShadow = false;
      im.frustumCulled = false;
      im.layers.enable(1);

      for (let i = 0; i < placements.length; i++) {
        const p = placements[i];
        const baseSc = p.sc || p.scale || 1.0;
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, p.rotY || 0, 0);
        dummy.scale.set(p.sx || baseSc, p.sy || baseSc * (p.syMul || 1.0), p.sz || baseSc);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
        if (isNeedles) im.setColorAt(i, pineTints[i % pineTints.length]);
      }
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      enableInstancedFrustumCulling(im, 5.0);
      meshes.push(im);
      disposables.push(im);
    }
    return { meshes, swayMats, disposables };
  }, [gltfScene, placements]);

  useFrame((state) => {
    if (!bundle) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < bundle.swayMats.length; i++) {
      bundle.swayMats[i].userData.uTime.value = t;
    }
  });

  useEffect(() => {
    return () => {
      if (bundle) bundle.disposables.forEach((d) => d.dispose());
    };
  }, [bundle]);

  if (!bundle) return null;
  return (
    <>
      {bundle.meshes.map((m, idx) => (
        <primitive key={idx} object={m} />
      ))}
    </>
  );
}

export function useJiangnanMaterials(isInstanced = false, worldTriplanar = false) {
  const textures = useTexture({
    plaster: "assets/textures/jiangnan/plaster_albedo.webp",
    roof: "assets/textures/jiangnan/roof_tiles_albedo.webp",
    timber: "assets/textures/jiangnan/timber_albedo.webp",
    bluestone: "assets/textures/jiangnan/bluestone_albedo.webp",
    lattice: "assets/textures/jiangnan/lattice_window.webp"
  });

  return useMemo(() => {
    Object.values(textures).forEach((tex) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = 4;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
    });

    return {
      Mat_Plaster: createJiangnanBakedMaterial({
        map: textures.plaster,
        baseColor: worldTriplanar ? "#d4cfc2" : "#d8d4c8",
        uvScale: worldTriplanar ? 0.34 : 1.5,
        wetnessStrength: 0.40,
        mossTint: "#4a5c44",
        aoStrength: 0.78,
        aoFloor: 0.56,
        isInstanced,
        worldTriplanar,
        side: THREE.DoubleSide
      }),
      Mat_RoofTile: createJiangnanBakedMaterial({
        map: textures.roof,
        // roof_tiles_albedo.webp is already dark (mean sRGB 0.13) -> keep baseColor near white so it doesn't double-darken to pure black!
        baseColor: "#d8d5cc",
        uvScale: worldTriplanar ? 0.64 : 1.9,
        wetnessStrength: 0.24,
        mossTint: "#4a5646",
        aoStrength: 0.72,
        aoFloor: 0.62,
        isInstanced,
        worldTriplanar,
        side: THREE.DoubleSide
      }),
      Mat_Timber: createJiangnanBakedMaterial({
        map: textures.timber,
        baseColor: "#c8ae94",
        uvScale: worldTriplanar ? 0.35 : 1.6,
        wetnessStrength: 0.30,
        mossTint: "#465543",
        aoStrength: 0.72,
        aoFloor: 0.58,
        isInstanced,
        worldTriplanar,
        side: THREE.DoubleSide
      }),
      Mat_Bluestone: createJiangnanBakedMaterial({
        map: textures.bluestone,
        baseColor: worldTriplanar ? "#9e9d95" : "#c4c2b8",
        uvScale: worldTriplanar ? 0.32 : 1.8,
        wetnessStrength: 0.40,
        mossTint: "#485c45",
        aoStrength: 0.76,
        aoFloor: 0.56,
        isInstanced,
        worldTriplanar,
        side: THREE.DoubleSide
      }),
      Mat_ClayJar: createJiangnanBakedMaterial({
        map: textures.timber,
        // Prevent sRGB double-darkening so terracotta jars read warm antique brown instead of pitch-black dots!
        baseColor: "#d8b490",
        uvScale: 1.2,
        wetnessStrength: 0.24,
        mossTint: "#4b5a44",
        aoStrength: 0.58,
        aoFloor: 0.72,
        isInstanced,
        side: THREE.DoubleSide
      }),
      Mat_Lattice: createJiangnanBakedMaterial({
        map: textures.lattice,
        baseColor: worldTriplanar ? "#86705c" : "#b8a088",
        uvScale: worldTriplanar ? 0.55 : 1.0,
        wetnessStrength: 0.14,
        aoStrength: 0.82,
        aoFloor: 0.46,
        isInstanced,
        worldTriplanar,
        side: THREE.DoubleSide
      })
    };
  }, [textures, isInstanced, worldTriplanar]);
}

export default function SuzhouVillage({ quality }) {
  const waterfrontGltf = useGLTF("assets/models/hy-house-waterfront.glb", DRACO_PATH);
  const cornerLGltf = useGLTF("assets/models/hy-house-corner-L.glb", DRACO_PATH);
  const courtyardGltf = useGLTF("assets/models/hy-house-courtyard.glb", DRACO_PATH);
  const libraryGltf = useGLTF("assets/models/hy-library-tower.glb", DRACO_PATH);
  const corridorGltf = useGLTF("assets/models/hy-corridor-pavilion.glb", DRACO_PATH);
  const paifangGltf = useGLTF("assets/models/hy-paifang-pavilion.glb", DRACO_PATH);
  const wupengGltf = useGLTF("assets/models/hy-wupeng-boat.glb", DRACO_PATH);
  // 4 brand-new photorealistic Zhouzhuang Hunyuan 3D archetypes (Draco + 1024px WebP, ~700KB each!)
  const zzRowhouseGltf = useGLTF("assets/models/hy-zz-rowhouse.glb", DRACO_PATH);
  const zzSkywellGltf = useGLTF("assets/models/hy-zz-skywell.glb", DRACO_PATH);
  const zzGableGltf = useGLTF("assets/models/hy-zz-gable.glb", DRACO_PATH);
  const zzShopGltf = useGLTF("assets/models/hy-zz-shop.glb", DRACO_PATH);
  // 2 brand-new 300-year-old ancient Suzhou archetypes (native 1-story walled cottage + stepped 2-Jin Matouqiang mansion!)
  const oldCottageGltf = useGLTF("assets/models/hy-old-cottage.glb", DRACO_PATH);
  const oldTwoJinGltf = useGLTF("assets/models/hy-old-twojin.glb", DRACO_PATH);
  // Real PBR kitbashed small annexes & tiled courtyard wall sliced directly from hy-old-cottage.glb (0 KB extra textures!)
  const annexCottageGltf = useGLTF("assets/models/hy-annex-cottage.glb", DRACO_PATH);
  const annexLeantoGltf = useGLTF("assets/models/hy-annex-leanto.glb", DRACO_PATH);
  const oldWallGltf = useGLTF("assets/models/hy-old-wall.glb", DRACO_PATH);
  const scenicRocksGltf = useGLTF("assets/models/suzhou-scenic-rocks.glb", DRACO_PATH);
  const camphorTreesGltf = useGLTF("assets/models/suzhou-camphor-trees.glb", DRACO_PATH);
  const hyCamphorGltf = useGLTF("assets/models/hy-camphor-tree.glb", DRACO_PATH);
  const hyWillowGltf = useGLTF("assets/models/hy-willow-tree.glb", DRACO_PATH);
  const ancientPineGltf = useGLTF("assets/models/suzhou-ancient-pine.glb", DRACO_PATH);

  const sharedCottageMat = useMemo(() => {
    const src = extractFirstHunyuanMesh(oldCottageGltf.scene);
    return src ? src.material : null;
  }, [oldCottageGltf.scene]);

  const instMats = useJiangnanMaterials(true, false);

  const lanternGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d89a52",
        emissive: "#d89a52",
        emissiveIntensity: 0.52,
        roughness: 0.65,
        fog: true
      }),
    []
  );

  const boatMesh = useMemo(() => {
    const src = extractFirstHunyuanMesh(wupengGltf.scene);
    if (!src) return null;
    if (!src.geometry.boundingBox) src.geometry.computeBoundingBox();
    const minY = src.geometry.boundingBox ? src.geometry.boundingBox.min.y : 0;
    return {
      geometry: src.geometry,
      minY,
      material: enhanceHunyuanPbrMaterial(src.material, {
        fogStart: 66.0,
        fogEnd: 295.0,
        waterDamp: 0.24,
        brightness: 1.18,
        cacheKey: "hy-wupeng-boat-v4"
      })
    };
  }, [wupengGltf.scene]);

  useEffect(() => {
    return () => {
      if (boatMesh) boatMesh.material.dispose();
    };
  }, [boatMesh]);

  const foliageTex = useTexture({
    pine: "assets/textures/foliage/ink_pine.webp",
    bamboo: "assets/textures/foliage/ink_bamboo.webp",
    willow: "assets/textures/foliage/ink_willow.webp",
    woodland: "assets/textures/foliage/ink_woodland.webp",
    plinthMap: "assets/textures/jiangnan/bluestone_road_albedo.webp",
    plinthNorm: "assets/textures/jiangnan/bluestone_road_normal.webp"
  });

  const plinthMat = useMemo(() => {
    [foliageTex.plinthMap, foliageTex.plinthNorm].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(3, 1);
      t.needsUpdate = true;
    });
    foliageTex.plinthMap.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({
      color: "#c2bcb0",
      map: foliageTex.plinthMap,
      normalMap: foliageTex.plinthNorm,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughness: 0.84,
      metalness: 0.0,
      fog: true
    });
  }, [foliageTex.plinthMap, foliageTex.plinthNorm]);

  const foliageMats = useMemo(() => {
    [foliageTex.pine, foliageTex.bamboo, foliageTex.willow, foliageTex.woodland].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      t.needsUpdate = true;
    });
    // Rain-fresh emerald & jade Suzhou garden greens (bamboo, weeping willows & mossy shrubs!)
    // Matches the crisp overcast Suzhou reference photo — alive & lush without neon glare!
    return {
      pine: createInkFoliageCardMaterial({ map: foliageTex.pine, tint: "#455942", swayAmp: 0.11, fogStart: 62, fogEnd: 290 }),
      bamboo: createInkFoliageCardMaterial({ map: foliageTex.bamboo, tint: "#7aa264", swayAmp: 0.16, fogStart: 58, fogEnd: 280 }),
      willow: createInkFoliageCardMaterial({ map: foliageTex.willow, tint: "#4a5e44", swayAmp: 0.20, fogStart: 58, fogEnd: 280 }),
      woodland: createInkFoliageCardMaterial({ map: foliageTex.woodland, tint: "#3d4f40", swayAmp: 0.08, fogStart: 54, fogEnd: 280 }),
      shrub: createInkFoliageCardMaterial({ map: foliageTex.woodland, tint: "#44583f", swayAmp: 0.06, fogStart: 54, fogEnd: 270 })
    };
  }, [foliageTex]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    foliageMats.pine.uniforms.uTime.value = t;
    foliageMats.bamboo.uniforms.uTime.value = t;
    foliageMats.willow.uniforms.uTime.value = t;
    foliageMats.woodland.uniforms.uTime.value = t;
    foliageMats.shrub.uniforms.uTime.value = t;
  });

  const isLow = quality === "low";

  const layout = useMemo(() => {
    const rng = mulberry32(20261220);
    const out = {
      waterfront: [],
      cornerL: [],
      courtyard: [],
      library: [],
      corridor: [],
      paifang: [],
      zzRowhouse: [],
      zzSkywell: [],
      zzGable: [],
      zzShop: [],
      oldCottage: [],
      oldTwoJin: [],
      annexCottage: [],
      annexLeanto: [],
      oldWalls: [],
      walls: [],
      pine: [],
      bamboo: [],
      willow: [],
      shrub: [],
      woodland: [],
      ancientPines: [],
      mooredBoats: [],
      eaveLanterns: [],
      windowGlows: [],
      scenicRocks: [],
      bambooStalks: [],
      railingPosts: [],
      railingSpans: [],
      props: {
        bollards: [],
        benches: [],
        jars: [],
        lanterns: [],
        wells: [],
        rockeries: [],
        wallPiers: [],
        flowerbeds: [],
        teaSets: [],
        canopies: [],
        planters: [],
        crates: []
      }
    };

    // Track per-bank Row 1 occupied Z spans for compact connecting courtyard walls
    const tierRecords = {
      "-1_1": [],
      "1_1": [],
      "-1_2": [],
      "1_2": []
    };

    // Exact 1.00x Blender-measured BRICK WALL footprints (measured strictly at Z = 0.5..3.0m, excluding outer eave overhangs!):
    //  - Brick walls NEVER overlap (wallGap >= 0.02m in party-wall clusters, >= 0.75m at fire alleys, >= 1.8m at lanes!)
    //  - Overhanging roof eaves (0.25..0.85m) at staggered heights naturally kiss & layer ("层层叠叠") just like Zhouzhuang/Tongli/Luzhi!
    const WALL_BOX = {
      waterfront: { hx: 5.47, hz: 4.44 }, // Wall 10.94 x  8.87m (Full 11.40 x  9.02m, H= 8.44m)
      cornerL:    { hx: 4.08, hz: 4.36 }, // Wall  8.16 x  8.72m (Full  9.20 x  9.94m, H= 5.63m)
      courtyard:  { hx: 6.29, hz: 6.80 }, // Wall 12.58 x 13.59m (Full 12.60 x 15.25m, H=10.32m)
      library:    { hx: 4.12, hz: 3.66 }, // Wall  8.23 x  7.32m (Full  9.60 x  9.17m, H=15.51m)
      corridor:   { hx: 7.40, hz: 3.53 }, // Wall 14.80 x  7.06m
      paifang:    { hx: 6.50, hz: 2.83 }, // Wall 13.00 x  5.65m
      zzRowhouse: { hx: 7.94, hz: 3.27 }, // Wall 15.88 x  6.53m (Full 16.40 x  7.20m, H= 7.18m)
      zzSkywell:  { hx: 6.64, hz: 7.75 }, // Wall 13.28 x 15.50m (Full 13.80 x 16.82m, H= 9.30m)
      zzGable:    { hx: 2.62, hz: 6.89 }, // Wall  5.24 x 13.78m (Full  5.26 x 14.80m, H= 7.86m)
      zzShop:     { hx: 5.43, hz: 2.84 }, // Wall 10.86 x  5.67m (Full 11.40 x  7.09m, H= 8.52m)
      oldCottage: { hx: 4.60, hz: 3.47 }, // Wall  9.19 x  6.93m (Full  9.20 x  6.93m, H= 5.15m)
      oldTwoJin:  { hx: 3.04, hz: 6.42 }  // Wall  6.07 x 12.84m (Full  6.47 x 13.80m, H= 8.85m)
    };
    const HALF_BOX = WALL_BOX;

    const HALF_SPAN = {
      waterfront: 5.5,
      cornerL: 4.6,
      courtyard: 6.0,
      library: 4.8,
      corridor: 7.3,
      paifang: 5.6,
      zzRowhouse: 8.0,
      zzSkywell: 6.8,
      zzGable: 2.6,
      zzShop: 5.6,
      oldCottage: 4.55,
      oldTwoJin: 3.25
    };

    // Tight realistic exhibit & bridgehead keepout spans (houses hug bridgeheads closely like Zhouzhuang/Tongli!)
    const isReserved = (z, side) => {
      if (side > 0 && (z > 43.2 || Math.abs(z - 26.5) < 4.4)) return true;
      if (side < 0 && (Math.abs(z - 43.5) < 4.4 || Math.abs(z - 1.5) < 5.0)) return true;
      if (Math.abs(z - 15.0) < 3.4 || Math.abs(z + 14.5) < 3.6 || z < -128) return true;
      return false;
    };

    // Authentic Zhouzhuang/Tongli/Luzhi narrow transverse alleys (横弄, ~1.8m clear wall-to-wall, ~1.0m eave-to-eave!)
    const CROSS_ALLEYS = {
      "-1": [15.0, -14.5, -52.0, -90.0],
      "1":  [15.0, -14.5, -52.0, -90.0]
    };
    const isInCrossAlley = (z, side, halfZ = 0) => {
      const list = CROSS_ALLEYS[String(side)] || [];
      for (let i = 0; i < list.length; i++) {
        // Keep ~1.6m crisp narrow pedestrian lane (no bloated 5m+ dead zones!)
        if (Math.abs(z - list[i]) < 0.80 + Math.min(0.45, halfZ * 0.06)) return true;
      }
      return false;
    };

    // Exact 2D Oriented Bounding Box (SAT) collision checker — guarantees ZERO clipping even wall-to-wall!
    const placedOBBs = [];
    const skywellCenters = [];
    const makeOBB = (x, z, rotY, hx, hz) => {
      const c = Math.cos(rotY);
      const s = Math.sin(rotY);
      return { x, z, ux: c, uz: -s, vx: s, vz: c, hx, hz };
    };

    const obbOverlaps = (a, b, gap = 0.25) => {
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const ahx = a.hx + gap * 0.5;
      const ahz = a.hz + gap * 0.5;
      const bhx = b.hx + gap * 0.5;
      const bhz = b.hz + gap * 0.5;
      const axes = [
        [a.ux, a.uz],
        [a.vx, a.vz],
        [b.ux, b.uz],
        [b.vx, b.vz]
      ];
      for (let i = 0; i < 4; i++) {
        const ax = axes[i][0];
        const az = axes[i][1];
        const dist = Math.abs(dx * ax + dz * az);
        const rA = ahx * Math.abs(a.ux * ax + a.uz * az) + ahz * Math.abs(a.vx * ax + a.vz * az);
        const rB = bhx * Math.abs(b.ux * ax + b.uz * az) + bhz * Math.abs(b.vx * ax + b.vz * az);
        if (dist > rA + rB) return false;
      }
      return true;
    };

    const obbInsideTownLand = (obb, side, minBankD = 1.4, maxBankD = 50.0) => {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const cx = obb.x + sx * obb.hx * obb.ux + sz * obb.hz * obb.vx;
          const cz = obb.z + sx * obb.hx * obb.uz + sz * obb.hz * obb.vz;
          const rx = riverCenterX(cz);
          const hw = riverHalfWidth(cz);
          const d = (cx - rx) * side - hw;
          if (d < minBankD || d > maxBankD) return false;
          if (cz < -126.0 || cz > 64.0) return false;
          if (isInsideSideCanal(cx, cz, 1.1)) return false;
        }
      }
      return true;
    };

    const canPlaceOBB = (obb, gap = 0.25) => {
      for (let i = 0; i < placedOBBs.length; i++) {
        if (obbOverlaps(obb, placedOBBs[i], gap)) return false;
      }
      return true;
    };

    // Register exact OBBs of all 7 shifted-forward exhibits (z = +43.5 .. -43.0!)
    const registerKeepoutOBB = (z, side, off, hx, hz, rotExtra = 0) => {
      const bp = bankPoint(z, side, off);
      placedOBBs.push(makeOBB(bp.x, bp.z, bp.rotY + rotExtra, hx, hz));
    };
    // Ch I 两仪亭 sits at the VERY FRONT of East bank (z = +48.0, d = 4.15, rotY = -0.22) + clear entrance forecourt in front!
    const pIntelBp = bankPoint(48.0, 1, 4.15);
    placedOBBs.push(makeOBB(pIntelBp.x, pIntelBp.z, -0.22, 4.85, 3.05));
    const pIntelFore = bankPoint(54.2, 1, 4.2);
    placedOBBs.push(makeOBB(pIntelFore.x, pIntelFore.z, -0.18, 5.2, 3.6));
    registerKeepoutOBB( 43.5, -1, 2.55, 3.7,         3.5);         // Ch II 浑天仪 (Front-most West waterfront!)
    registerKeepoutOBB( 26.5,  1, 2.45, 4.1,         3.3);         // Ch III 古戏台 (Hunyuan Opera Stage)
    registerKeepoutOBB(  1.5, -1, 2.15, 4.9,         2.5);         // Ch IV 水畔高幡阵 (West behind White Stone Bridge!)
    // White Stone Arch Bridge abutments at z = +15.0 (tight to bridge approach so houses hug the bridgeheads!)
    registerKeepoutOBB( 15.0, -1, 2.0, 2.5, 2.4);
    registerKeepoutOBB( 15.0,  1, 2.0, 2.5, 2.4);
    // Corridor Bridge stone abutments at z = -14.5
    registerKeepoutOBB(-14.5, -1, 2.2, 3.0, 2.4);
    registerKeepoutOBB(-14.5,  1, 2.2, 3.0, 2.4);

    // 4 Slender Meandering Side Canals: tight tangent-aligned OBBs so houses hug the narrow Suzhou water alleys!
    for (const sc of SIDE_CANALS) {
      const rx0 = riverCenterX(sc.z);
      const hw0 = riverHalfWidth(sc.z);
      const segCount = 18;
      const segLen = sc.length / segCount;
      for (let k = 0; k < segCount; k++) {
        const d0 = k * segLen;
        const d1 = (k + 1) * segLen;
        const dMid = 0.5 * (d0 + d1);
        const xMid = rx0 + sc.side * (hw0 + dMid);
        const cz0 = sideCanalCenterZ(sc, d0);
        const cz1 = sideCanalCenterZ(sc, d1);
        const cz = sideCanalCenterZ(sc, dMid);
        const cw = sideCanalHalfWidth(sc, dMid);
        if (cw < 0.15) continue;
        const dx = sc.side * segLen;
        const dz = cz1 - cz0;
        const rotY = -Math.atan2(dz, dx);
        placedOBBs.push(makeOBB(xMid, cz, rotY, Math.hypot(dx, dz) * 0.55 + 0.75, cw + 1.35));
      }
    }
    // Slender Curving Outward Sub-Branches: fine tangent-aligned OBBs so ZERO houses ever clip a branch!
    for (const sb of SUB_BRANCHES) {
      const subSegs = 14;
      const dSpan = (sb.endD - sb.startD) / subSegs;
      for (let k = 0; k < subSegs; k++) {
        const d0 = sb.startD + k * dSpan;
        const d1 = sb.startD + (k + 1) * dSpan;
        const dMid = 0.5 * (d0 + d1);
        const p0 = subBranchPoint(sb, d0);
        const p1 = subBranchPoint(sb, d1);
        const pt = subBranchPoint(sb, dMid);
        if (pt.hw < 0.15) continue;
        const dx = p1.x - p0.x;
        const dz = p1.z - p0.z;
        const rotY = -Math.atan2(dz, dx);
        placedOBBs.push(makeOBB(pt.x, pt.z, rotY, Math.hypot(dx, dz) * 0.56 + 0.75, pt.hw + 1.40));
      }
    }

    // 3 Curated Waterfront Setback Courtyards / Stone Dock Pockets (河岸局部抽疏 · 退让小院与埠头!)
    registerKeepoutOBB( -6.8, -1, 4.4, 4.4, 4.4);
    registerKeepoutOBB(-26.2,  1, 4.4, 4.4, 4.4);
    registerKeepoutOBB(-52.5, -1, 4.2, 4.0, 4.2);

    const add = (
      bucket,
      z,
      side,
      offsetOut,
      scale = 1.0,
      rotJitter = 0,
      mirror = false,
      yOverride = null,
      syMul = 1.0,
      tier = 1,
      sxMul = 1.0,
      szMul = 1.0
    ) => {
      const bp = bankPoint(z, side, offsetOut);
      const rotY = bp.rotY + rotJitter;
      const sx = scale * sxMul;
      const sz = scale * szMul;
      const item = {
        x: bp.x,
        y: yOverride !== null ? yOverride : TOWN_GROUND_Y,
        z: bp.z,
        rotY,
        sx,
        sy: scale * syMul,
        sz,
        side,
        tier,
        seed: rng()
      };
      out[bucket].push(item);

      const hb = WALL_BOX[bucket] || { hx: 4.8, hz: 4.8 };
      // STRICT 1.00x true measured brick-wall footprint OBB — guarantees ZERO brick-wall clipping!
      placedOBBs.push(makeOBB(bp.x, bp.z, rotY, hb.hx * sx, hb.hz * sz));

      if (bucket === "zzSkywell") {
        skywellCenters.push({ x: bp.x, z: bp.z, rotY, side, scale });
      }

      const tKey = `${side}_${tier}`;
      if (tierRecords[tKey]) {
        tierRecords[tKey].push({
          z,
          halfSpan: (HALF_SPAN[bucket] || 5.0) * sx,
          offsetOut,
          y: TOWN_GROUND_Y,
          bucket
        });
      }
    };

    // =========================================================================
    // 1. STRIP 1 — WATERSIDE FRONTAGE (临河街面带 · d = 1.4..8.4m · hugs bridgeheads tightly!)
    // =========================================================================
    const row1Specs = [
      // West bank (-1): exact bridge-cleared Z spans (White Stone Bridge +15±2.6, Corridor Bridge -14.5±3.1)
      { side: -1, z:   53.4, type: "oldCottage", sc: 0.94 },
      { side: -1, z:   33.4, type: "waterfront", sc: 0.88 },
      { side: -1, z:   23.0, type: "zzShop",     sc: 0.84 },
      { side: -1, z:    8.4, type: "waterfront", sc: 0.82 },
      { side: -1, z:   -6.8, type: "oldCottage", sc: 0.90 },
      { side: -1, z:  -26.2, type: "zzRowhouse", sc: 0.88 },
      { side: -1, z:  -39.8, type: "zzShop",     sc: 0.90 },
      { side: -1, z:  -52.5, type: "zzRowhouse", sc: 0.88 },
      { side: -1, z:  -64.8, type: "waterfront", sc: 0.86 },
      { side: -1, z:  -77.8, type: "zzRowhouse", sc: 0.90 },
      { side: -1, z:  -90.5, type: "oldCottage", sc: 0.94 },
      { side: -1, z: -102.8, type: "zzRowhouse", sc: 0.90 },
      { side: -1, z: -115.8, type: "zzShop",     sc: 0.90 },
      // East bank (+1): fills the full central canal stretch between White Stone Bridge (+15) & Corridor Bridge (-14.5)!
      { side:  1, z:   36.8, type: "zzShop",     sc: 0.90 },
      { side:  1, z:    6.0, type: "zzShop",     sc: 0.88 },
      { side:  1, z:   -5.4, type: "waterfront", sc: 0.86 },
      { side:  1, z:  -26.2, type: "zzRowhouse", sc: 0.88 },
      { side:  1, z:  -39.8, type: "oldCottage", sc: 0.94 },
      { side:  1, z:  -52.5, type: "zzRowhouse", sc: 0.88 },
      { side:  1, z:  -64.8, type: "waterfront", sc: 0.86 },
      { side:  1, z:  -77.8, type: "zzShop",     sc: 0.90 },
      { side:  1, z:  -90.5, type: "zzRowhouse", sc: 0.90 },
      { side:  1, z: -103.0, type: "oldCottage", sc: 0.94 },
      { side:  1, z: -115.8, type: "zzRowhouse", sc: 0.90 }
    ];
    for (const r1 of row1Specs) {
      if (isReserved(r1.z, r1.side)) continue;
      const hb = WALL_BOX[r1.type];
      let placed = false;
      // Auto Z-nudge & gentle scale fallback so NO curated waterfront hero house is silently dropped by a 10cm bridge graze!
      for (const scMul of [1.0, 0.92, 0.86]) {
        const scTry = r1.sc * scMul;
        const off = r1.type === "waterfront" ? 3.55 * scTry : 1.55 + hb.hz * scTry;
        for (const dz of [0, -0.8, 0.8, -1.6, 1.6]) {
          const zTry = r1.z + dz;
          const bp = bankPoint(zTry, r1.side, off);
          const obb = makeOBB(bp.x, bp.z, bp.rotY, hb.hx * scTry, hb.hz * scTry);
          if (canPlaceOBB(obb, 0.06)) {
            add(
              r1.type,
              zTry,
              r1.side,
              off,
              scTry,
              (rng() - 0.5) * 0.02,
              false,
              r1.type === "waterfront" ? 0.02 : TOWN_GROUND_Y,
              r1.type === "oldCottage"
                ? 0.96 + rng() * 0.06
                : r1.type === "zzShop"
                  ? 0.82 + rng() * 0.14
                  : r1.type === "waterfront"
                    ? 0.88 + rng() * 0.12
                    : 0.92 + rng() * 0.14,
              1
            );
            placed = true;
            break;
          }
        }
        if (placed) break;
      }
    }

    // =========================================================================
    // 2. AUTHENTIC ZHOUZHUANG / TONGLI / LUZHI PARTY-WALL & INTERLOCKING ROOF SEA
    //    Based on real aerial urban morphology + Blender wall-vs-eave audit:
    //      - Brick walls (`WALL_BOX`) NEVER collide (`wallGap >= 0.02m` in party-wall groups!)
    //      - Roof eaves (`0.25..0.85m` overhang) at staggered heights naturally kiss & overlap ("错落有致、层层叠叠")
    //      - 2–4 adjacent houses share party walls (`共山墙`), then ONE crisp `0.65–0.95m` Suzhou fire alley (`火巷`)
    //      - Strip 1 (d = 1.6..8.2m) -> ONE narrow `1.8m` "一线天" Inner Flagstone Street (d = 8.2..10.0m) ->
    //        Interlocking Multi-Jin Roof Sea (Strip 2 `d = 10.0..25m` + Strip 3 `d = 24.5..39.5m` + Strip 4 `d = 39.5..51m`)
    //        with ZERO artificial 4m middle highway and ZERO empty bridgehead squares!
    // =========================================================================
    const tryPlaceBlock = ({
      z,
      side,
      offsetOut,
      bucket,
      scale,
      syMul,
      orientMode = 0,
      tier = 2,
      gap = 0.04,
      respectAlleys = true,
      sxMul = 1.0,
      szMul = 1.0,
      wavefrontMinD = null
    }) => {
      const hb = WALL_BOX[bucket];
      if (!hb) return false;
      const sx = scale * sxMul;
      const sz = scale * szMul;
      const cardinalTurn =
        orientMode === 1 ? Math.PI * 0.5 : orientMode === 2 ? -Math.PI * 0.5 : orientMode === 3 ? Math.PI : 0;
      const jitter = (rng() - 0.5) * 0.014;
      const effHalfZ = orientMode === 1 || orientMode === 2 ? hb.hz * sz : hb.hx * sx;
      if (respectAlleys) {
        const alleys = CROSS_ALLEYS[String(side)] || [];
        for (let i = 0; i < alleys.length; i++) {
          if (Math.abs(z - alleys[i]) < effHalfZ + 0.90) return false;
        }
      }

      const maxDLimit = isLow ? 33.0 : 52.0;
      const checkAt = (dTest) => {
        const bp = bankPoint(z, side, dTest);
        const rotY = bp.rotY + cardinalTurn + jitter;
        const obb = makeOBB(bp.x, bp.z, rotY, hb.hx * sx, hb.hz * sz);
        if (!obbInsideTownLand(obb, side, 1.35, maxDLimit)) return null;
        if (!canPlaceOBB(obb, gap)) return null;
        return { d: dTest, rotOff: rotY - bp.rotY };
      };

      // 2D Wavefront Inward-Pushing: start at offsetOut and push smoothly INWARD toward canal
      // until the front wall sits flush against the actual back wall of the house in front (ZERO vertical grey strips!)
      let best = checkAt(offsetOut);
      if (wavefrontMinD !== null) {
        const halfDepth = orientMode === 1 || orientMode === 2 ? hb.hx * sx : hb.hz * sz;
        const minCenterD = Math.max(1.5 + halfDepth, wavefrontMinD + halfDepth);
        if (best) {
          for (let dTry = offsetOut - 0.55; dTry >= minCenterD; dTry -= 0.55) {
            const next = checkAt(dTry);
            if (!next) break;
            best = next;
          }
        } else {
          // If starting offset slightly clips a deep neighbor in front, step gently outward up to +5m to find flush contact
          for (let dTry = offsetOut + 0.65; dTry <= offsetOut + 5.5; dTry += 0.65) {
            const next = checkAt(dTry);
            if (next) {
              best = next;
              break;
            }
          }
        }
      }
      if (!best) return false;

      add(bucket, z, side, best.d, scale, best.rotOff, false, TOWN_GROUND_Y, syMul, tier, sxMul, szMul);
      return true;
    };

    // Pass 2A: Strictly 3 Iconic Asymmetric 3-Story Library Towers anchored cleanly inside Strip 2
    const towerAnchors = [
      { z:  25.5, side: -1, off: 16.5, sc: 0.88, sy: 0.96 },
      { z:  -6.5, side:  1, off: 16.5, sc: 0.88, sy: 0.98 },
      { z: -68.0, side: -1, off: 16.8, sc: 0.86, sy: 0.94 }
    ];
    for (const ta of towerAnchors) {
      if (isLow && ta.z < -35) continue;
      tryPlaceBlock({
        z: ta.z,
        side: ta.side,
        offsetOut: ta.off,
        bucket: "library",
        scale: ta.sc,
        syMul: ta.sy,
        orientMode: 0,
        tier: 2,
        gap: 0.55,
        respectAlleys: false
      });
    }

    // Pass 2B: Curated Bridgehead & Core Waterfront Backing (hand-calibrated around bridges & exhibits!)
    const bridgeheadBacking = [
      { side:  1, z:  48.2, d: 14.5, bucket: "zzRowhouse", sc: 0.88, minD: 10.6 },
      { side: -1, z:  43.5, d: 11.2, bucket: "oldCottage", sc: 0.94, minD:  7.4 },
      { side:  1, z:  26.5, d: 11.4, bucket: "zzShop",     sc: 0.90, minD:  7.2 },
      { side: -1, z:   1.5, d: 11.2, bucket: "zzRowhouse", sc: 0.90, minD:  6.4 },
      // Tightly framing White Stone Bridge (+15) & Corridor Bridge (-14.5) landings on BOTH banks!
      { side:  1, z:  15.0, d: 11.5, bucket: "oldCottage", sc: 0.94, minD:  6.8 },
      { side: -1, z:  15.0, d: 11.5, bucket: "zzShop",     sc: 0.90, minD:  6.8 },
      { side:  1, z: -14.5, d: 11.8, bucket: "oldCottage", sc: 0.94, minD:  7.2 },
      { side: -1, z: -14.5, d: 11.8, bucket: "zzShop",     sc: 0.90, minD:  7.2 }
    ];
    for (const bh of bridgeheadBacking) {
      tryPlaceBlock({
        z: bh.z,
        side: bh.side,
        offsetOut: bh.d,
        bucket: bh.bucket,
        scale: bh.sc,
        syMul: bh.bucket === "oldCottage" ? 0.96 : 0.86,
        orientMode: 0,
        tier: 2,
        gap: 0.08,
        respectAlleys: false,
        wavefrontMinD: bh.minD
      });
    }

    // Pass 2C: Authentic Party-Wall Cluster Marching (2–4 houses share gable walls -> ONE 0.75m fire alley!)
    // Never skips narrow 5–12m remainders before cross-alleys — matches exact-width real-scale parcels!
    const parcelSequence = [
      "oldTwoJin",
      "zzGable",
      "zzSkywell",
      "paired_cottage_row",
      "oldTwoJin",
      "zzGable",
      "courtyard",
      "paired_shop_cottage",
      "oldTwoJin",
      "zzGable",
      "paired_cottage_corner",
      "zzSkywell"
    ];

    const marchPartyWallStrip = (side, dFront, dMax, tierNum, zStart, zEnd, seqOffset, shallowStrip = false, wfMinD = 9.4) => {
      let zCur = zStart;
      let stepIdx = seqOffset;
      let clusterCount = 0;
      let clusterTarget = 2 + Math.floor(rng() * 3); // 2 to 4 houses share party walls before a fire alley!
      const alleys = CROSS_ALLEYS[String(side)] || [];

      while (zCur > zEnd) {
        let steppedAlley = false;
        for (let ai = 0; ai < alleys.length; ai++) {
          const az = alleys[ai];
          if (zCur <= az + 0.95 && zCur >= az - 0.95) {
            zCur = az - 1.0;
            clusterCount = 0;
            steppedAlley = true;
            break;
          }
        }
        if (steppedAlley) continue;

        let nextStop = zEnd;
        for (let ai = 0; ai < alleys.length; ai++) {
          const az = alleys[ai];
          if (az + 0.92 < zCur && az + 0.92 > nextStop) nextStop = az + 0.92;
        }
        const availW = zCur - nextStop;
        if (availW < 4.4) {
          zCur = nextStop - 1.85;
          clusterCount = 0;
          continue;
        }

        const isClusterBreak = clusterCount >= clusterTarget;
        const postGap = isClusterBreak ? 0.65 + rng() * 0.30 : 0.04;

        let candidates;
        if (shallowStrip) {
          candidates =
            availW >= 14.5
              ? ["zzRowhouse", "zzShop", "oldCottage", "cornerL"]
              : availW >= 9.6
                ? ["zzShop", "oldCottage", "cornerL"]
                : ["oldCottage", "cornerL", "zzGable", "oldTwoJin"];
          const rot = stepIdx % candidates.length;
          candidates = [...candidates.slice(rot), ...candidates.slice(0, rot)];
        } else {
          const baseTpl = parcelSequence[stepIdx % parcelSequence.length];
          candidates =
            availW < 7.2
              ? ["oldTwoJin", "zzGable"]
              : availW < 10.6
                ? ["oldCottage_single", "paired_cottage_corner", "oldTwoJin", "zzGable", "cornerL_single"]
                : [baseTpl, "oldTwoJin", "zzGable", "paired_cottage_corner", "zzShop_single", "oldCottage_single"];
        }
        stepIdx++;

        let placedW = 0;
        for (let fi = 0; fi < candidates.length && placedW === 0; fi++) {
          const tpl = candidates[fi];
          const frontJitter = (rng() - 0.5) * 0.8;

          if (tpl === "paired_cottage_row" || tpl === "paired_shop_cottage" || tpl === "paired_cottage_corner") {
            const frontType = tpl === "paired_shop_cottage" ? "zzShop" : "oldCottage";
            const rearType =
              tpl === "paired_cottage_row"
                ? "zzRowhouse"
                : tpl === "paired_cottage_corner"
                  ? "cornerL"
                  : "oldCottage";
            const scF = frontType === "oldCottage" ? 0.90 + rng() * 0.08 : 0.86 + rng() * 0.08;
            const scR = rearType === "zzRowhouse" ? 0.86 + rng() * 0.08 : 0.88 + rng() * 0.08;
            const hbF = WALL_BOX[frontType];
            const hbR = WALL_BOX[rearType];
            const spanW = Math.max(hbF.hx * scF, hbR.hx * scR) * 2.0;
            if (spanW > availW + 0.15) continue;
            const zMid = zCur - spanW * 0.5;
            const dF = dFront + hbF.hz * scF + frontJitter;
            const dR = dF + hbF.hz * scF + 0.65 + hbR.hz * scR;
            if (dR + hbR.hz * scR > dMax + 2.0) continue;

            const okF = tryPlaceBlock({
              z: zMid,
              side,
              offsetOut: dF,
              bucket: frontType,
              scale: scF,
              syMul: frontType === "oldCottage" ? 0.95 + rng() * 0.08 : 0.80 + rng() * 0.12,
              orientMode: 0,
              tier: tierNum,
              gap: 0.06,
              respectAlleys: false,
              wavefrontMinD: wfMinD
            });
            const okR = tryPlaceBlock({
              z: zMid + (rng() - 0.5) * 0.7,
              side,
              offsetOut: dR,
              bucket: rearType,
              scale: scR,
              syMul: rearType === "oldCottage" || rearType === "cornerL" ? 0.96 + rng() * 0.08 : 0.98 + rng() * 0.14,
              orientMode: 0,
              tier: tierNum,
              gap: 0.06,
              respectAlleys: false,
              wavefrontMinD: wfMinD
            });
            if (okF || okR) placedW = spanW + postGap;
          } else {
            const bucket =
              tpl === "oldCottage_single"
                ? "oldCottage"
                : tpl === "zzShop_single"
                  ? "zzShop"
                  : tpl === "cornerL_single"
                    ? "cornerL"
                    : tpl;
            const hb = WALL_BOX[bucket];
            const sc =
              bucket === "zzSkywell" || bucket === "courtyard"
                ? 0.88 + rng() * 0.08
                : bucket === "oldTwoJin" || bucket === "zzGable"
                  ? 0.90 + rng() * 0.10
                  : 0.86 + rng() * 0.10;
            // Mild +-12% independent width stretch on symmetrical rowhouses/shops/gables to snap flush to alley edges!
            let sxMul = 1.0;
            const baseSpanW = hb.hx * sc * 2.0;
            if (
              (bucket === "zzRowhouse" || bucket === "zzShop" || bucket === "zzGable") &&
              availW - baseSpanW > 0.2 &&
              availW - baseSpanW < baseSpanW * 0.14
            ) {
              sxMul = Math.min(1.13, availW / baseSpanW);
            }
            const spanW = baseSpanW * sxMul;
            if (spanW > availW + 0.15) continue;
            const zMid = zCur - spanW * 0.5;
            const dCenter = dFront + hb.hz * sc + frontJitter;
            if (dCenter + hb.hz * sc > dMax + 2.2) continue;
            const syMul =
              bucket === "oldCottage" || bucket === "oldTwoJin" || bucket === "cornerL"
                ? 0.94 + rng() * 0.10
                : bucket === "zzSkywell" || bucket === "courtyard"
                  ? 0.90 + rng() * 0.12
                  : 0.80 + rng() * 0.24;
            const ok = tryPlaceBlock({
              z: zMid,
              side,
              offsetOut: dCenter,
              bucket,
              scale: sc,
              syMul,
              orientMode: 0,
              tier: tierNum,
              gap: 0.06,
              respectAlleys: false,
              sxMul,
              szMul: 1.0,
              wavefrontMinD: wfMinD
            });
            if (ok) placedW = spanW + postGap;
          }
        }

        if (placedW > 0) {
          zCur -= placedW;
          if (isClusterBreak) {
            clusterCount = 0;
            clusterTarget = 2 + Math.floor(rng() * 3);
          } else {
            clusterCount++;
          }
        } else {
          zCur -= 2.2;
        }
      }
    };

    const zNorthEnd = isLow ? -86.0 : -122.0;
    for (const side of [-1, 1]) {
      // Strip 2: pushes inward to dMin = 9.2m (leaves ONE crisp ~1.8m continuous narrow inner flagstone street behind Row 1!)
      marchPartyWallStrip(side, 10.6, 26.5, 2, side > 0 ? 58.0 : 56.0, zNorthEnd, side > 0 ? 0 : 4, false, 9.2);
      if (!isLow) {
        // Strip 3: Wavefront-pushes ALL THE WAY INWARD (wfMinD = 12.0m!) right against actual Strip 2 back walls (ZERO vertical strips!)
        marchPartyWallStrip(side, 26.8, 42.5, 3, 61.0, zNorthEnd, side > 0 ? 5 : 1, false, 12.0);
        // Strip 4: Wavefront-pushes directly against Strip 3 back walls out to the woodland edge!
        marchPartyWallStrip(side, 42.0, 51.5, 3, 61.0, zNorthEnd, side > 0 ? 2 : 0, true, 24.0);
      }
    }

    // Pass 2D: Wavefront Real-Scale Pocket Sweep (pushes real-scale houses inward into any remaining >= 5.5m pocket!)
    if (!isLow) {
      const pocketTypes = ["zzGable", "oldTwoJin", "oldCottage", "cornerL", "zzShop"];
      for (const side of [-1, 1]) {
        for (let z = 56.0; z >= zNorthEnd; z -= 2.5) {
          for (let d = 10.5; d <= 47.0; d += 3.2) {
            const rawP = Math.floor((z + 300) / 7 + d);
            const startP = ((rawP % pocketTypes.length) + pocketTypes.length) % pocketTypes.length;
            let placed = false;
            for (let pt = 0; pt < pocketTypes.length && !placed; pt++) {
              const bucket = pocketTypes[(startP + pt) % pocketTypes.length];
              const sc = bucket === "oldCottage" || bucket === "oldTwoJin" ? 0.86 + rng() * 0.08 : 0.84 + rng() * 0.08;
              const syMul = bucket === "oldCottage" || bucket === "oldTwoJin" ? 0.94 + rng() * 0.08 : 0.82 + rng() * 0.16;
              const orients = bucket === "cornerL" || bucket === "oldCottage" ? [0, 3, 1, 2] : [0, 3];
              for (let k = 0; k < orients.length && !placed; k++) {
                placed = tryPlaceBlock({
                  z,
                  side,
                  offsetOut: d,
                  bucket,
                  scale: sc,
                  syMul,
                  orientMode: orients[k],
                  tier: d < 22 ? 2 : 3,
                  gap: 0.08,
                  respectAlleys: true,
                  wavefrontMinD: d < 18 ? 9.2 : 12.0
                });
              }
            }
          }
        }
      }
    }

    // =========================================================================
    // 2E. 1.0m x 1.0m FULL-TOWN OCCUPANCY GRID AUTO-SCANNER (Plan A: Real Kitbashed Hunyuan Annexes + Walled Tree Courtyards!)
    //     Uses 100% REAL photorealistic 300-year-old slices (`hy-annex-cottage` & `hy-annex-leanto`) sharing
    //     hy-old-cottage's exact PBR maps — ZERO fake procedural black-roof boxes, ZERO sheds crowding bridges!
    // =========================================================================
    const fillGridPockets = () => {
      const dMinG = 4;
      const dMaxG = isLow ? 31 : 49;
      const zMinG = isLow ? -84 : -119;
      const zMaxG = 56;
      const nD = dMaxG - dMinG + 1;
      const nZ = zMaxG - zMinG + 1;
      const pointInsideOBB = (px, pz, obb, pad = 0.24) => {
        const dx = px - obb.x;
        const dz = pz - obb.z;
        const lx = Math.abs(dx * obb.ux + dz * obb.uz);
        const lz = Math.abs(dx * obb.vx + dz * obb.vz);
        return lx <= obb.hx + pad && lz <= obb.hz + pad;
      };

      let pocketIdx = 0;
      for (const side of [-1, 1]) {
        const alleys = CROSS_ALLEYS[String(side)] || [];
        const occ = new Uint8Array(nD * nZ);

        for (let iz = 0; iz < nZ; iz++) {
          const z = zMinG + iz;
          let inAlley = false;
          for (let a = 0; a < alleys.length; a++) {
            if (Math.abs(z - alleys[a]) < 1.05) {
              inAlley = true;
              break;
            }
          }
          const nearBridge = Math.abs(z - 15.0) < 7.0 || Math.abs(z + 14.5) < 7.0;
          for (let id = 0; id < nD; id++) {
            const d = dMinG + id;
            const idx = iz * nD + id;
            // Keep open bridgehead approaches, Ch I front-right entrance plaza, Ch II plaza, and 1.8m cross-alleys
            if (inAlley || (nearBridge && d < 9.5)) {
              occ[idx] = 1;
              continue;
            }
            if (side > 0 && z > 42 && d < 11) {
              occ[idx] = 1;
              continue;
            }
            if (side < 0 && z > 38 && z < 49 && d < 8) {
              occ[idx] = 1;
              continue;
            }
            const bp = bankPoint(z, side, d);
            for (let k = 0; k < placedOBBs.length; k++) {
              if (pointInsideOBB(bp.x, bp.z, placedOBBs[k], 0.28)) {
                occ[idx] = 1;
                break;
              }
            }
          }
        }

        for (let iz = 0; iz < nZ; iz++) {
          for (let id = 0; id < nD; id++) {
            if (occ[iz * nD + id]) continue;

            let maxW = 0;
            while (maxW < 8 && iz + maxW < nZ && !occ[(iz + maxW) * nD + id]) maxW++;
            if (maxW < 3) continue;

            let maxD = 1;
            while (maxD < 8 && id + maxD < nD) {
              let rowClear = true;
              for (let tz = 0; tz < maxW; tz++) {
                if (occ[(iz + tz) * nD + (id + maxD)]) {
                  rowClear = false;
                  break;
                }
              }
              if (!rowClear) break;
              maxD++;
            }

            let altD = 0;
            while (altD < 8 && id + altD < nD && !occ[iz * nD + (id + altD)]) altD++;
            let altW = 1;
            while (altW < 8 && iz + altW < nZ) {
              let colClear = true;
              for (let td = 0; td < altD; td++) {
                if (occ[(iz + altW) * nD + (id + td)]) {
                  colClear = false;
                  break;
                }
              }
              if (!colClear) break;
              altW++;
            }
            if (altW * altD > maxW * maxD && altW >= 3 && altD >= 3) {
              maxW = altW;
              maxD = altD;
            }

            if (maxW < 3 || maxD < 3) continue;

            for (let tz = 0; tz < maxW; tz++) {
              for (let td = 0; td < maxD; td++) {
                occ[(iz + tz) * nD + (id + td)] = 1;
              }
            }

            const zCenter = zMinG + iz + (maxW - 1) * 0.5;
            const dCenter = dMinG + id + (maxD - 1) * 0.5;
            const wZ = maxW;
            const wD = maxD;
            const bp = bankPoint(zCenter, side, dCenter);
            const pocketOBB = makeOBB(bp.x, bp.z, bp.rotY, wZ * 0.48, wD * 0.48);
            if (!canPlaceOBB(pocketOBB, 0.04)) continue;
            placedOBBs.push(pocketOBB);
            pocketIdx++;

            // Front-row waterfront-edge gaps (d < 8.8m) ALWAYS become poetic walled heritage-tree garden courts (never tiny sheds!)
            const isFrontRow = dCenter < 8.8;
            const makeTreeCourt = (isFrontRow && wZ >= 3.2 && wD >= 3.2) || (wZ >= 4 && wD >= 4 && pocketIdx % 10 < 4);
            if (makeTreeCourt) {
              const hWall = 2.25;
              const frontBp = bankPoint(zCenter, side, dCenter - wD * 0.42);
              out.walls.push({ x: frontBp.x, y: TOWN_GROUND_Y, z: frontBp.z, rotY: frontBp.rotY, len: wZ * 0.86, height: hWall });
              const sideBp = bankPoint(zCenter + wZ * 0.42, side, dCenter);
              out.walls.push({ x: sideBp.x, y: TOWN_GROUND_Y, z: sideBp.z, rotY: sideBp.rotY + Math.PI * 0.5, len: wD * 0.82, height: hWall });

              const treeSc = Math.min(0.84, Math.max(0.52, Math.min(wZ, wD) * 0.135));
              out.woodland.push({
                x: bp.x,
                y: TOWN_GROUND_Y - 0.18,
                z: bp.z,
                rotY: rng() * Math.PI * 2,
                sx: treeSc,
                sy: treeSc * 1.06,
                sz: treeSc,
                seed: rng()
              });
              if (pocketIdx % 2 === 0) {
                out.props.wells.push({ x: bp.x + side * 0.65, y: TOWN_GROUND_Y, z: bp.z + 0.55, rotY: rng() * Math.PI, scale: 0.84 });
              } else {
                out.scenicRocks.push({
                  x: bp.x - side * 0.55,
                  y: TOWN_GROUND_Y - 0.04,
                  z: bp.z - 0.45,
                  rotY: rng() * Math.PI * 2,
                  rx: 0,
                  rz: 0,
                  sx: 0.76,
                  sy: 0.80,
                  sz: 0.76,
                  variant: pocketIdx % 3
                });
              }
            } else if (!isFrontRow) {
              // 100% REAL photorealistic kitbashed Hunyuan 3D annexes (gentle aspect clamp so curved tiles stay pristine!)
              const longSide = Math.max(wZ, wD);
              const shortSide = Math.min(wZ, wD);
              const rotate90 = wD > wZ * 1.15;
              if (longSide >= 5.2 && shortSide >= 3.8) {
                // Main 1-story dual-slope cottage without courtyard (native W=7.02m, D=5.0m)
                const sx = Math.max(0.74, Math.min(1.16, (longSide * 0.96) / 7.02));
                const sz = Math.max(0.74, Math.min(1.18, (shortSide * 0.96) / 5.05));
                const sy = 0.88 + rng() * 0.14;
                out.annexCottage.push({
                  x: bp.x,
                  y: TOWN_GROUND_Y,
                  z: bp.z,
                  rotY: bp.rotY + (rotate90 ? Math.PI * 0.5 : (rng() > 0.5 ? 0 : Math.PI)),
                  sx,
                  sy,
                  sz,
                  side,
                  tier: 3,
                  seed: rng()
                });
              } else {
                // Mono-pitch 300-year-old lean-to shed (native W=2.70m, D=3.48m — long axis is local Z!)
                const sx = Math.max(0.84, Math.min(1.38, (shortSide * 0.95) / 2.70));
                const sz = Math.max(0.82, Math.min(1.38, (longSide * 0.95) / 3.48));
                const sy = 0.92 + rng() * 0.14;
                // Rotate so native long axis (Z) matches the pocket's long axis (wZ if !rotate90, wD if rotate90)
                const rotExtra = rotate90 ? (rng() > 0.5 ? 0 : Math.PI) : (rng() > 0.5 ? Math.PI * 0.5 : -Math.PI * 0.5);
                out.annexLeanto.push({
                  x: bp.x,
                  y: TOWN_GROUND_Y,
                  z: bp.z,
                  rotY: bp.rotY + rotExtra,
                  sx,
                  sy,
                  sz,
                  side,
                  tier: 3,
                  seed: rng()
                });
              }
            }
          }
        }
      }
    };
    fillGridPockets();

    // =========================================================================
    // 3. SKYWELL COURTYARD TAIHU ROCKERIES (四合院天井去掉大树，改放太湖石假山!)
    // =========================================================================
    for (let i = 0; i < skywellCenters.length; i++) {
      const sc = skywellCenters[i];
      out.props.rockeries.push({
        x: sc.x,
        y: TOWN_GROUND_Y + 4.35 * sc.scale,
        z: sc.z,
        rotY: sc.rotY + i * 0.9,
        scale: sc.scale * (0.95 + rng() * 0.16)
      });
    }

    // =========================================================================
    // 4. CLEAN STREET & ALLEY BAMBOO + ANCIENT WELLS ONLY (删光街内杂树和贴地假灌木!)
    //    Strictly: riverbank weeping willows + select alley bamboo clumps & ancient bluestone wells!
    // =========================================================================
    const placedVignettes = [];
    const canPlaceVignette = (x, z, r, minSep = 5.5) => {
      const vObb = makeOBB(x, z, 0, r, r);
      if (!canPlaceOBB(vObb, 0.30)) return false;
      for (let i = 0; i < placedVignettes.length; i++) {
        const pv = placedVignettes[i];
        if (Math.hypot(x - pv.x, z - pv.z) < r + pv.r + minSep) return false;
      }
      return true;
    };

    // 4A. Place ancient bluestone wells, graceful ink bamboo clumps & compact heritage trees in cozy small pockets & alley corners
    let wellCount = 0;
    let bambooCount = 0;
    let pocketTreeCount = 0;
    const maxWells = isLow ? 10 : 18;
    const maxAlleyBamboo = isLow ? 16 : 36;
    const maxPocketTrees = isLow ? 8 : 22;
    for (const side of [-1, 1]) {
      for (let z = 50.0; z >= -98.0; z -= 3.2) {
        if (Math.abs(z - 15.0) < 3.0 || Math.abs(z + 14.5) < 3.2) continue;
        for (let d = 3.8; d <= (isLow ? 26.0 : 44.0); d += 2.8) {
          if (side > 0 && z > 42.5 && d < 10.5) continue;
          if (side < 0 && z > 39.0 && z < 48.0 && d < 7.5) continue;
          const bp = bankPoint(z + (rng() - 0.5) * 0.7, side, d + (rng() - 0.5) * 0.7);
          if (wellCount < maxWells && canPlaceVignette(bp.x, bp.z, 1.25, 5.2)) {
            out.props.wells.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: rng() * Math.PI, scale: 0.90 });
            if (canPlaceOBB(makeOBB(bp.x + 1.05, bp.z + 0.5, 0, 0.45, 0.45), 0.12)) {
              out.props.jars.push({ x: bp.x + 1.05, y: TOWN_GROUND_Y, z: bp.z + 0.5, scale: 0.88 });
            }
            if (bambooCount < maxAlleyBamboo && canPlaceOBB(makeOBB(bp.x - side * 1.1, bp.z - 0.75, 0, 0.75, 0.75), 0.12)) {
              const bSc = 0.72 + rng() * 0.22;
              out.bamboo.push({
                x: bp.x - side * 1.1,
                y: TOWN_GROUND_Y - 0.04,
                z: bp.z - 0.75,
                rotY: rng() * Math.PI * 2,
                sx: bSc,
                sy: bSc * 1.08,
                sz: bSc,
                seed: rng()
              });
              bambooCount++;
            }
            placedVignettes.push({ x: bp.x, z: bp.z, r: 1.4 });
            wellCount++;
          } else if (pocketTreeCount < maxPocketTrees && d >= 5.2 && canPlaceVignette(bp.x, bp.z, 1.75, 5.8)) {
            const tSc = 0.46 + rng() * 0.20;
            out.woodland.push({
              x: bp.x,
              y: TOWN_GROUND_Y - 0.16,
              z: bp.z,
              rotY: rng() * Math.PI * 2,
              sx: tSc,
              sy: tSc * (1.02 + rng() * 0.12),
              sz: tSc,
              seed: rng()
            });
            placedVignettes.push({ x: bp.x, z: bp.z, r: 1.8 });
            pocketTreeCount++;
          } else if (bambooCount < maxAlleyBamboo && canPlaceVignette(bp.x, bp.z, 1.05, 4.2)) {
            const bSc = 0.68 + rng() * 0.24;
            out.bamboo.push({
              x: bp.x,
              y: TOWN_GROUND_Y - 0.04,
              z: bp.z,
              rotY: rng() * Math.PI * 2,
              sx: bSc,
              sy: bSc * (1.00 + rng() * 0.16),
              sz: bSc,
              seed: rng()
            });
            if (rng() > 0.50 && canPlaceOBB(makeOBB(bp.x + side * 0.95, bp.z + 0.65, bp.rotY, 0.85, 0.32), 0.12)) {
              out.props.benches.push({
                x: bp.x + side * 0.95,
                y: TOWN_GROUND_Y,
                z: bp.z + 0.65,
                rotY: bp.rotY,
                scale: 0.88
              });
            }
            placedVignettes.push({ x: bp.x, z: bp.z, r: 1.15 });
            bambooCount++;
          }
        }
      }
    }

    // 4B. Alley-mouth stone lanterns & clay jars along the 5 cross-alleys
    for (const side of [-1, 1]) {
      const alleyZs = CROSS_ALLEYS[String(side)];
      for (let ai = 0; ai < alleyZs.length; ai++) {
        const az = alleyZs[ai];
        if (!isReserved(az, side)) {
          const mouthBp = bankPoint(az, side, 2.0);
          out.props.lanterns.push({ x: mouthBp.x, y: TOWN_GROUND_Y, z: mouthBp.z, rotY: mouthBp.rotY, scale: 0.94 });
          const jarBp = bankPoint(az + 1.15, side, 2.8);
          out.props.jars.push({ x: jarBp.x, y: TOWN_GROUND_Y, z: jarBp.z, scale: 0.95 });
        }
      }
    }

    // 4C. Rich Crisscross Suzhou White-Plaster Courtyard Wall Network (横纵交错粉墙黛瓦围墙 + 门垛!)
    //     Connects Row 1 <-> Row 1, Row 2 <-> Row 2, AND perpendicular Row 1 <-> Row 2 dividers
    //     so every bare grey square turns into an authentic enclosed Zhouzhuang courtyard & narrow alley!
    const addWallWithPiers = (x, z, rotY, len, height, addPiers = true, checkCollision = false) => {
      if (len < 1.35) return false;
      const wObb = makeOBB(x, z, rotY, len * 0.46, 0.24);
      if (checkCollision && !canPlaceOBB(wObb, 0.08)) return false;
      out.walls.push({ x, y: TOWN_GROUND_Y, z, rotY, len, height });
      return true;
    };

    // (1) Longitudinal garden walls along Row 1 streetline ONLY (eliminates scattered mid-plaza wall dashes!)
    for (const side of [-1, 1]) {
      for (const tierNum of [1]) {
        const list = tierRecords[`${side}_${tierNum}`];
        list.sort((a, b) => b.z - a.z);
        for (let i = 0; i < list.length - 1; i++) {
          const a = list[i];
          const b = list[i + 1];
          const zStart = a.z - a.halfSpan;
          const zEnd = b.z + b.halfSpan;
          const gap = zStart - zEnd;
          if (gap > 1.8 && gap < 18.0) {
            const zMid = 0.5 * (zStart + zEnd);
            if (tierNum === 1 && isReserved(zMid, side)) continue;
            // On wider spans (>6.0m), split into two walls with a crisp 2.2m Suzhou courtyard gate opening in the middle!
            const wallOff =
              tierNum === 1
                ? Math.max(3.8, Math.min(4.8, 0.5 * (a.offsetOut + b.offsetOut)))
                : Math.max(9.8, Math.min(18.5, 0.5 * (a.offsetOut + b.offsetOut)));
            const h = 2.28 + rng() * 0.28;
            if (gap > 6.4 && !isInCrossAlley(zMid, side, 0.2)) {
              const segLen = (gap - 2.35) * 0.5;
              const bpA = bankPoint(zStart - segLen * 0.5, side, wallOff);
              const bpB = bankPoint(zEnd + segLen * 0.5, side, wallOff);
              addWallWithPiers(bpA.x, bpA.z, bpA.rotY, segLen, h, true, true);
              addWallWithPiers(bpB.x, bpB.z, bpB.rotY, segLen, h, true, true);
              // Flanking terracotta planters beside the newly formed courtyard gateway!
              const p1 = bankPoint(zMid + 1.35, side, wallOff - 0.58);
              const p2 = bankPoint(zMid - 1.35, side, wallOff - 0.58);
              out.props.planters.push({ x: p1.x, y: TOWN_GROUND_Y, z: p1.z, scale: 0.95 });
              out.props.planters.push({ x: p2.x, y: TOWN_GROUND_Y, z: p2.z, scale: 0.95 });
            } else if (!isInCrossAlley(zMid, side, 0.15)) {
              const wallLen = gap > 4.2 ? gap - 1.4 : gap - 0.15;
              const bp = bankPoint(zMid, side, wallOff);
              addWallWithPiers(bp.x, bp.z, bp.rotY, wallLen, h, true, true);
            }
          }
        }
      }

      // (2) Perpendicular transverse courtyard partition walls (横向隔断院墙 linking Row 1 <-> Row 2!)
      for (let z = 44.0; z >= -54.0; z -= 6.8) {
        if (isReserved(z, side) || isInCrossAlley(z, side, 0.6)) continue;
        // Try spanning between d = 6.2..11.2m (between Row 1 & Row 2) and d = 12.6..17.6m (rear courts)
        for (const [dMid, wLen] of [[8.2, 4.2], [14.8, 4.4]]) {
          const bp = bankPoint(z + (rng() - 0.5) * 1.4, side, dMid);
          const placed = addWallWithPiers(bp.x, bp.z, bp.rotY + Math.PI * 0.5, wLen, 2.25 + rng() * 0.22, true, true);
          if (placed && rng() > 0.35) {
            // Pair a weathered clay jar or planter right against the transverse partition wall corner!
            out.props.jars.push({ x: bp.x + (rng() - 0.5) * 0.8, y: TOWN_GROUND_Y, z: bp.z + 0.58, scale: 0.92 });
          }
        }
      }
    }

    // (3) Dedicated white-plaster Suzhou garden walls framing foreground plazas & Chapter I entrance backdrop
    const gardenWalls = [
      { z: 48.8, side:  1, off: 10.6, len: 8.8, height: 2.55 }, // White garden wall behind Ch I front-right entrance pavilion!
      { z: 20.3, side:  1, off:  4.4, len: 3.4, height: 2.25 }, // East bridgehead wall between White Stone Bridge & Opera Stage
      { z: 19.8, side: -1, off:  4.4, len: 3.2, height: 2.25 }, // West bridgehead wall south of White Stone Bridge
      { z: 10.6, side: -1, off:  8.6, len: 4.8, height: 2.30 }, // Mid-West courtyard enclosing wall behind waterfront
      { z: -0.8, side:  1, off:  8.4, len: 5.2, height: 2.30 }, // Mid-East courtyard enclosing wall
      { z: -20.8, side: 1, off:  8.6, len: 5.0, height: 2.30 }, // North-East corridor-bridgehead yard wall
      { z: -20.8, side:-1, off:  8.6, len: 5.0, height: 2.30 }  // North-West corridor-bridgehead yard wall
    ];
    for (const gw of gardenWalls) {
      const bp = bankPoint(gw.z, gw.side, gw.off);
      addWallWithPiers(bp.x, bp.z, bp.rotY, gw.len, gw.height, true, false);
    }

    // 4D. Waterside Promenade Props (拴船石桩仅放码头缺口，临水石凳/灯笼/水缸靠墙与步道边退让!)
    const pierBollardSpots = [
      { z:  35.8, side: -1 }, { z:  33.2, side: -1 },
      { z:   8.8, side: -1 }, { z:   4.2, side: -1 },
      { z:  28.8, side:  1 }, { z:  24.2, side:  1 },
      { z:  -4.2, side:  1 }, { z:  -7.6, side:  1 }
    ];
    for (const pb of pierBollardSpots) {
      const bp = bankPoint(pb.z, pb.side, 0.34);
      out.props.bollards.push({ x: bp.x, y: 1.02, z: bp.z, rotY: rng() * Math.PI, scale: 0.94 });
    }

    for (const side of [-1, 1]) {
      for (let z = 20; z >= -70; z -= 16.0) {
        if (isReserved(z, side) || (side === -1 && Math.abs(z - 6.8) < 9.0)) continue;
        const bp = bankPoint(z + (rng() - 0.5) * 2.0, side, 2.85);
        if (!isInsideSideCanal(bp.x, bp.z, 1.4)) {
          out.props.benches.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: bp.rotY, scale: 0.96 });
        }
      }

      for (let z = 24; z >= -72; z -= 14.5) {
        if (isReserved(z, side)) continue;
        const lBp = bankPoint(z + 1.2, side, 2.75);
        if (rng() > 0.35) {
          out.props.lanterns.push({ x: lBp.x, y: TOWN_GROUND_Y, z: lBp.z, rotY: lBp.rotY, scale: 0.92 });
        }
        const jBp = bankPoint(z - 2.6, side, 3.25 + rng() * 0.4);
        if (rng() > 0.35 && !isInsideSideCanal(jBp.x, jBp.z, 1.2)) {
          out.props.jars.push({ x: jBp.x, y: TOWN_GROUND_Y, z: jBp.z, scale: 0.88 + rng() * 0.22 });
        }
      }
    }

    // Side-canal T-junction focal anchors: 1 moored Wupeng boat tucked inside each side canal + twin bridgehead stone lanterns!
    for (const sc of SIDE_CANALS) {
      const rx0 = riverCenterX(sc.z);
      const hw0 = riverHalfWidth(sc.z);
      const dBoat = 9.2;
      const zBoat = sideCanalCenterZ(sc, dBoat);
      const dzBoat = sideCanalCenterZ(sc, dBoat + 1.5) - sideCanalCenterZ(sc, dBoat - 1.5);
      const dxBoat = sc.side * 3.0;
      out.mooredBoats.push({
        x: rx0 + sc.side * (hw0 + dBoat),
        z: zBoat,
        rotY: -Math.atan2(dzBoat, dxBoat),
        scale: 0.72
      });
      for (const zSign of [-1, 1]) {
        const lanZ = sc.z + zSign * (sc.halfW + 1.55);
        out.props.lanterns.push({ x: rx0 + sc.side * (hw0 + 2.95), y: TOWN_GROUND_Y, z: lanZ, rotY: sc.side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, scale: 0.96 });
      }
    }

    // 4E. Curated Lived-In Suzhou Courtyard Vignettes (烟火气：茶棚石桌凳、青石花坛、盆栽、木箱酒坛!)
    //     Fills every open walled courtyard & rear street pocket with authentic human-scale storytelling!
    let vignetteIdx = 0;
    const maxVignettes = isLow ? 16 : 34;
    for (const side of [-1, 1]) {
      for (let z = 48.0; z >= -54.0 && vignetteIdx < maxVignettes; z -= 4.6) {
        if (isInCrossAlley(z, side, 0.5)) continue;
        for (let d = 5.4; d <= 19.6 && vignetteIdx < maxVignettes; d += 3.8) {
          const bp = bankPoint(z + (rng() - 0.5) * 0.9, side, d + (rng() - 0.5) * 0.8);
          if (!canPlaceVignette(bp.x, bp.z, 1.9, 3.2)) continue;
          const kind = vignetteIdx % 4;
          const rot = bp.rotY + (rng() > 0.5 ? 0 : Math.PI * 0.5);
          if (kind === 0 && d >= 6.4) {
            // (a) Walled Tea Court: bamboo-frame canvas canopy + round stone table & 4 stools + potted shrubs
            out.props.canopies.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: rot, scale: 0.96 + rng() * 0.14 });
            out.props.teaSets.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: rot + 0.2, scale: 0.96 });
            out.props.planters.push({ x: bp.x + 1.45, y: TOWN_GROUND_Y, z: bp.z + 1.05, scale: 0.92 });
            out.props.lanterns.push({ x: bp.x - 1.55, y: TOWN_GROUND_Y, z: bp.z - 0.95, rotY: rot, scale: 0.86 });
          } else if (kind === 1) {
            // (b) Raised Bluestone Garden Flowerbed + lush emerald shrub + potted planter
            out.props.flowerbeds.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: rot, scale: 0.95 + rng() * 0.18 });
            out.shrub.push({
              x: bp.x,
              y: TOWN_GROUND_Y + 0.28,
              z: bp.z,
              rotY: rng() * Math.PI * 2,
              sx: 0.58,
              sy: 0.52,
              sz: 0.58,
              seed: rng()
            });
            out.props.planters.push({ x: bp.x + 1.45, y: TOWN_GROUND_Y, z: bp.z, scale: 0.88 });
          } else if (kind === 2) {
            // (c) Courtyard Stone Tea Table + 4 Stools + terracotta jars + wooden storage crate
            out.props.teaSets.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: rng() * Math.PI, scale: 0.94 });
            out.props.jars.push({ x: bp.x + 1.35, y: TOWN_GROUND_Y, z: bp.z - 0.85, scale: 0.92 });
            out.props.jars.push({ x: bp.x + 1.72, y: TOWN_GROUND_Y, z: bp.z - 0.42, scale: 0.78 });
            out.props.crates.push({ x: bp.x - 1.35, y: TOWN_GROUND_Y, z: bp.z + 0.85, rotY: rot, scale: 0.95 });
          } else {
            // (d) Shop-side / Alley-corner supply nook: bench + wooden crates + twin clay jars + planter
            out.props.benches.push({ x: bp.x, y: TOWN_GROUND_Y, z: bp.z, rotY: rot, scale: 0.96 });
            out.props.crates.push({ x: bp.x + 1.25, y: TOWN_GROUND_Y, z: bp.z + 0.35, rotY: rot + 0.12, scale: 0.94 });
            out.props.jars.push({ x: bp.x - 1.25, y: TOWN_GROUND_Y, z: bp.z + 0.25, scale: 0.95 });
            out.props.planters.push({ x: bp.x - 1.55, y: TOWN_GROUND_Y, z: bp.z - 0.45, scale: 0.92 });
          }
          placedVignettes.push({ x: bp.x, z: bp.z, r: 2.0 });
          vignetteIdx++;
        }
      }
    }

    // =========================================================================
    // 5. ALL 3 WUPENG BOATS NOW GLIDE SLOWLY ALONG THE CLOSED CANAL LOOP (CruisingWupengBoats below!)
    // =========================================================================

    // Strict OBB clearance checker for ALL trees, willows & bamboo so ZERO foliage ever clips into a house roof or wall!
    const isTreeClear = (x, z, r = 2.4) => canPlaceOBB(makeOBB(x, z, 0, r, r), 0.18);

    // Role 2 (20%): Real 3D Waterside Weeping Willows (`hy-willow-tree.glb`, 6.4m native height)
    // Placed strictly along main canal banks, 4 side-canal mouths, bridge flanks & 水镜轩 edges (NEVER on slopes!)
    const overhangWillows = [
      { z:  48.2, side: -1, lean: 0.14, sc: 0.86 },
      { z:  34.2, side:  1, lean: 0.12, sc: 0.82 }, // East-South side-canal mouth
      { z:  20.2, side: -1, lean: 0.13, sc: 0.88 }, // White Stone Bridge West flank
      { z:  20.6, side:  1, lean: 0.13, sc: 0.84 }, // White Stone Bridge East flank
      { z:  -8.5, side:  1, lean: 0.12, sc: 0.82 }, // Corridor Bridge south-east
      { z: -20.0, side: -1, lean: 0.14, sc: 0.90 }, // Corridor Bridge north-west
      { z: -26.2, side: -1, lean: 0.12, sc: 0.84 }, // West-Mid side-canal mouth
      { z: -31.5, side:  1, lean: 0.14, sc: 0.92 }, // 水镜轩 south-east corner
      { z: -43.5, side: -1, lean: 0.12, sc: 0.88 }, // 水镜轩 west bay edge
      { z: -55.5, side:  1, lean: 0.13, sc: 0.92 }, // 水镜轩 north-east bay
      { z: -65.5, side:  1, lean: 0.11, sc: 0.84 }, // East-North side-canal mouth
      { z: -82.5, side: -1, lean: 0.12, sc: 0.86 }, // West-North side-canal mouth
      // Southern canal-mouth deep-ink weeping willow framing clusters (softens & closes straight southern levees when zooming out!)
      { z:  63.2, side: -1, lean: 0.13, sc: 0.96, off: 2.2 },
      { z:  67.5, side: -1, lean: 0.15, sc: 0.82, off: 3.4 },
      { z:  75.2, side: -1, lean: 0.14, sc: 1.02, off: 1.9 },
      { z:  64.4, side:  1, lean: 0.13, sc: 0.94, off: 2.4 },
      { z:  70.2, side:  1, lean: 0.15, sc: 0.84, off: 3.6 },
      { z:  77.6, side:  1, lean: 0.13, sc: 1.04, off: 2.0 }
    ];
    for (const ow of overhangWillows) {
      const bp = bankPoint(ow.z, ow.side, ow.off !== undefined ? ow.off : 0.72);
      const wx = bp.x - ow.side * 0.12;
      if (!isTreeClear(wx + ow.side * 0.55, bp.z, 1.15)) continue;
      out.willow.push({
        x: wx,
        y: getBankGroundHeight(wx, bp.z),
        z: bp.z,
        rotY: rng() * Math.PI * 2,
        tiltZ: ow.side * ow.lean,
        tiltX: (rng() - 0.5) * 0.05,
        sx: ow.sc * (0.94 + rng() * 0.14),
        sy: ow.sc * (0.90 + rng() * 0.16),
        sz: ow.sc * (0.94 + rng() * 0.14),
        seed: rng()
      });
    }

    // =========================================================================
    // 5B. HERO SUZHOU PAVILION BAMBOO GROVE, WILLOW, LOW SHRUBS & TAIHU SCENIC ROCKS
    //     (Direct visual tribute to the user's rainy Suzhou pavilion reference photo!)
    // =========================================================================
    const addRockCluster = (z, side, off, count = 4, heroScale = 1.0) => {
      const bp = bankPoint(z, side, off);
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + rng() * 0.9;
        const rad = i === 0 ? 0.0 : 0.72 + rng() * 0.85;
        const sc = (i === 0 ? 0.95 : 0.48 + rng() * 0.42) * heroScale;
        out.scenicRocks.push({
          x: bp.x + Math.cos(ang) * rad,
          y: TOWN_GROUND_Y - 0.05,
          z: bp.z + Math.sin(ang) * rad,
          rotY: rng() * Math.PI * 2,
          rx: (rng() - 0.5) * 0.14,
          rz: (rng() - 0.5) * 0.14,
          sx: sc * (0.90 + rng() * 0.28),
          sy: sc * (0.85 + rng() * 0.32),
          sz: sc * (0.88 + rng() * 0.28),
          variant: i === 0 ? 0 : (i % 2 === 1 ? 1 : 2)
        });
      }
    };

    const addBambooGrove = (z, side, off, stalks = 12, leafCards = 2, heightBase = 5.4, checkClear = true) => {
      const bp = bankPoint(z, side, off);
      if (checkClear && !isTreeClear(bp.x, bp.z, 1.05)) return;
      for (let i = 0; i < stalks; i++) {
        const ang = rng() * Math.PI * 2;
        const rad = Math.sqrt(rng()) * 1.15;
        out.bambooStalks.push({
          x: bp.x + Math.cos(ang) * rad,
          y: TOWN_GROUND_Y - 0.06,
          z: bp.z + Math.sin(ang) * rad,
          h: heightBase + (rng() - 0.35) * 1.9,
          thick: 0.85 + rng() * 0.45,
          rotY: rng() * Math.PI * 2,
          tiltX: (rng() - 0.5) * 0.10,
          tiltZ: (rng() - 0.5) * 0.10
        });
      }
      for (let c = 0; c < leafCards; c++) {
        const sc = 0.95 + rng() * 0.32;
        out.bamboo.push({
          x: bp.x + (rng() - 0.5) * 1.1,
          y: TOWN_GROUND_Y - 0.08,
          z: bp.z + (rng() - 0.5) * 1.1,
          rotY: rng() * Math.PI * 2,
          sx: sc * 0.95,
          sy: sc * 1.18,
          sz: sc * 0.95,
          seed: rng()
        });
      }
    };

    // (1) Right & rear-right of Chapter I Grand Entrance Pavilion (z = 45.5..51.0, front East plaza) ->
    //     Tall emerald bamboo grove + graceful willow rising behind upturned eave + Taihu rocks + lush low shrubs!
    addBambooGrove(46.6, 1, 9.2, 16, 3, 5.8, false);
    addBambooGrove(49.8, 1, 9.2, 12, 2, 5.2, false);
    {
      const pWillow = bankPoint(44.2, 1, 8.6);
      if (isTreeClear(pWillow.x, pWillow.z, 1.15)) {
        out.willow.push({
          x: pWillow.x,
          y: TOWN_GROUND_Y,
          z: pWillow.z,
          rotY: 0.4,
          tiltZ: -0.05,
          tiltX: 0.03,
          sx: 0.90,
          sy: 0.95,
          sz: 0.90,
          seed: 0.37
        });
      }
      // Graceful waterside weeping willow framing the right foreground edge behind 两仪亭 bamboo
      const pHeroWillow = bankPoint(48.2, 1, 8.6);
      if (isTreeClear(pHeroWillow.x, pHeroWillow.z, 1.05)) {
        out.willow.push({
          x: pHeroWillow.x,
          y: TOWN_GROUND_Y,
          z: pHeroWillow.z,
          rotY: 1.15,
          tiltZ: -0.07,
          tiltX: 0.02,
          sx: 0.98,
          sy: 1.04,
          sz: 0.98,
          seed: 0.61
        });
      }
    }
    addRockCluster(48.4, 1, 8.9, 5, 1.05);
    addRockCluster(51.0, 1, 8.7, 4, 0.92);
    addRockCluster(45.8, 1, 8.6, 3, 0.85);
    for (const sh of [
      { z: 50.8, off: 9.1, sc: 0.72 },
      { z: 49.0, off: 9.2, sc: 0.64 },
      { z: 46.8, off: 8.8, sc: 0.62 },
      { z: 45.5, off: 9.2, sc: 0.68 }
    ]) {
      const bp = bankPoint(sh.z, 1, sh.off);
      out.shrub.push({
        x: bp.x,
        y: TOWN_GROUND_Y - 0.14,
        z: bp.z,
        rotY: rng() * Math.PI * 2,
        sx: sh.sc,
        sy: sh.sc * 0.88,
        sz: sh.sc,
        seed: rng()
      });
    }

    // (2) Wall-side & corner scenic rock + emerald shrub + slender bamboo vignettes
    //     Strictly tucked against garden walls & building corners (off >= 3.3m), keeping the 0.3..3.1m riverside walkway 100% clear!
    const shoreAccents = [
      { z:  47.6, side: -1, off: 4.8, bamboo: true,  rocks: 3, shrub: true },
      { z:  -6.8, side: -1, off: 4.6, bamboo: true,  rocks: 4, shrub: true },
      { z: -26.2, side:  1, off: 4.6, bamboo: true,  rocks: 4, shrub: true },
      { z: -52.5, side: -1, off: 4.4, bamboo: true,  rocks: 3, shrub: true },
      { z:  20.4, side:  1, off: 3.7, bamboo: true,  rocks: 3, shrub: true },
      { z:  19.8, side: -1, off: 3.7, bamboo: true,  rocks: 3, shrub: true },
      { z: -20.2, side: -1, off: 3.8, bamboo: true,  rocks: 4, shrub: true },
      { z: -20.2, side:  1, off: 3.8, bamboo: true,  rocks: 3, shrub: true },
      { z: -32.0, side: -1, off: 4.0, bamboo: true,  rocks: 3, shrub: true },
      { z: -32.0, side:  1, off: 4.0, bamboo: false, rocks: 3, shrub: true }
    ];
    for (const sa of shoreAccents) {
      addRockCluster(sa.z, sa.side, sa.off, sa.rocks, 0.78);
      if (sa.bamboo) addBambooGrove(sa.z + 0.5, sa.side, sa.off + 0.75, 9, 2, 5.1);
      if (sa.shrub) {
        const bp = bankPoint(sa.z - 0.4, sa.side, sa.off - 0.15);
        const sc = 0.54 + rng() * 0.18;
        out.shrub.push({
          x: bp.x,
          y: TOWN_GROUND_Y - 0.12,
          z: bp.z,
          rotY: rng() * Math.PI * 2,
          sx: sc,
          sy: sc * 0.84,
          sz: sc,
          seed: rng()
        });
      }
    }

    // =========================================================================
    // 5C. CONTINUOUS LOW CARVED BLUESTONE WATERSIDE BALUSTRADES ALONG BOTH BANKS
    //     Runs uninterrupted from z = +55m down to -58m on BOTH banks,
    //     opening cleanly ONLY at bridges (White Stone Bridge / Corridor Bridge)
    //     and genuine waterside step piers / Opera Stage / Banner Jetty!
    // =========================================================================
    const railingSegments = [
      // EAST BANK (+1): opens cleanly at East-South Side Canal (z=+36.0±3.6) & East-North Side Canal (z=-64.0±3.8)
      { side:  1, z0:  39.8, z1:  58.0 },
      { side:  1, z0:  30.8, z1:  32.4 },
      { side:  1, z0:  19.4, z1:  22.2 },
      { side:  1, z0:  -1.6, z1:  10.8 },
      { side:  1, z0: -60.0, z1: -19.6 },
      { side:  1, z0: -122.0, z1: -68.0 },
      // WEST BANK (-1): opens cleanly at West-Mid (-24.5) & new West-North (-84.0) Side Canals!
      { side: -1, z0:  37.4, z1:  58.0 },
      { side: -1, z0:  19.4, z1:  31.2 },
      { side: -1, z0:  -9.5, z1:  -3.4 },
      { side: -1, z0: -21.2, z1: -19.6 },
      { side: -1, z0: -80.6, z1: -27.8 },
      { side: -1, z0: -122.0, z1: -87.4 }
    ];
    for (const seg of railingSegments) {
      const length = seg.z1 - seg.z0;
      if (length < 1.8) continue;
      const nSpans = Math.max(1, Math.round(length / 2.25));
      const pts = [];
      for (let i = 0; i <= nSpans; i++) {
        const z = seg.z0 + (length * i) / nSpans;
        const rx = riverCenterX(z);
        const hw = riverHalfWidth(z);
        const x = rx + seg.side * (hw + 0.26);
        const ang = riverTangentAngle(z);
        pts.push({ x, y: TOWN_GROUND_Y - 0.02, z, rotY: -ang });
        out.railingPosts.push({ x, y: TOWN_GROUND_Y - 0.02, z, rotY: -ang });
      }
      for (let i = 0; i < nSpans; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const spanLen = Math.hypot(dx, dz);
        out.railingSpans.push({
          x: 0.5 * (a.x + b.x),
          y: TOWN_GROUND_Y - 0.02,
          z: 0.5 * (a.z + b.z),
          rotY: Math.atan2(dx, dz),
          len: spanLen + 0.04
        });
      }
    }

    // 5D. HOUSE-ADJACENT WATERSIDE BALUSTRADES ALONG ALL SIDE CANALS & OUTWARD Y-FORKS
    //     Automatically lines both banks of every side creek & Y-fork with matching Suzhou stone/wood balustrades
    //     wherever village houses stand nearby, stopping naturally at Y-fork mouths and open outer rice paddies!
    const buildingBuckets = [
      out.waterfront, out.cornerL, out.courtyard, out.library, out.corridor,
      out.paifang, out.zzRowhouse, out.zzSkywell, out.zzGable, out.zzShop,
      out.oldCottage, out.oldTwoJin, out.annexCottage, out.annexLeanto
    ];
    const houseCoords = [];
    for (const bucket of buildingBuckets) {
      for (let k = 0; k < bucket.length; k++) {
        houseCoords.push(bucket[k]);
      }
    }
    // Require a real house within 9.5m strictly on the SAME side of the creek (prevents stray railings on empty peninsulas!)
    const hasNearbyHouse = (x, z, zSign, maxDist = 9.5) => {
      const maxD2 = maxDist * maxDist;
      for (let k = 0; k < houseCoords.length; k++) {
        const dx = houseCoords[k].x - x;
        const dz = houseCoords[k].z - z;
        if (dz * zSign > 0.4 && dx * dx + dz * dz <= maxD2) return true;
      }
      return false;
    };
    const isInMainCanalWater = (x, z, pad = 0.35) => x > leftBankX(z) - pad && x < rightBankX(z) + pad;

    const emitRailingRun = (runPts) => {
      if (runPts.length < 2) return;
      for (let k = 0; k < runPts.length; k++) {
        const cur = runPts[k];
        const prev = runPts[Math.max(0, k - 1)];
        const next = runPts[Math.min(runPts.length - 1, k + 1)];
        const ang = Math.atan2(next.x - prev.x, next.z - prev.z);
        out.railingPosts.push({ x: cur.x, y: TOWN_GROUND_Y - 0.02, z: cur.z, rotY: ang });
      }
      for (let k = 0; k < runPts.length - 1; k++) {
        const a = runPts[k];
        const b = runPts[k + 1];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const spanLen = Math.hypot(dx, dz);
        out.railingSpans.push({
          x: 0.5 * (a.x + b.x),
          y: TOWN_GROUND_Y - 0.02,
          z: 0.5 * (a.z + b.z),
          rotY: Math.atan2(dx, dz),
          len: spanLen + 0.04
        });
      }
    };

    const railStep = 2.25;
    // (a) Side Canals (both banks, starting past the mouth stone footbridge at d = 3.2m up to village edge d = 46m)
    for (let i = 0; i < SIDE_CANALS.length; i++) {
      const sc = SIDE_CANALS[i];
      const rx0 = riverCenterX(sc.z);
      const hw0 = riverHalfWidth(sc.z);
      const dMin = 3.2;
      const dMax = Math.min(sc.length - 2.0, 46.0);
      const steps = Math.max(2, Math.round((dMax - dMin) / railStep));
      for (const zSign of [-1, 1]) {
        let run = [];
        for (let s = 0; s <= steps; s++) {
          const d = dMin + ((dMax - dMin) * s) / steps;
          const x = rx0 + sc.side * (hw0 + d);
          const z = sideCanalCenterZ(sc, d) + zSign * (sideCanalHalfWidth(sc, d) + 0.22);
          let blocked = isInMainCanalWater(x, z, 0.35) || !hasNearbyHouse(x, z, zSign, 9.5);
          if (!blocked) {
            for (let j = 0; j < SUB_BRANCHES.length; j++) {
              if (isInsideSpecificSubBranch(j, x, z, 0.55)) {
                blocked = true;
                break;
              }
            }
          }
          if (blocked) {
            emitRailingRun(run);
            run = [];
          } else {
            run.push({ x, z });
          }
        }
        emitRailingRun(run);
      }
    }

    // (b) Outward Y-Fork Sub-Branches (both banks inside village wherever houses are nearby)
    for (let j = 0; j < SUB_BRANCHES.length; j++) {
      const sb = SUB_BRANCHES[j];
      const sc = SIDE_CANALS[sb.parentIdx];
      const rx0 = riverCenterX(sc.z);
      const hw0 = riverHalfWidth(sc.z);
      const dMin = sb.startD;
      const dMax = Math.min(sb.endD - 2.0, 46.0);
      if (dMax <= dMin + 2.0) continue;
      const steps = Math.max(2, Math.round((dMax - dMin) / railStep));
      for (const zSign of [-1, 1]) {
        let run = [];
        for (let s = 0; s <= steps; s++) {
          const d = dMin + ((dMax - dMin) * s) / steps;
          const x = rx0 + sc.side * (hw0 + d);
          const z = subBranchCenterZ(sb, d) + zSign * (subBranchHalfWidth(sb, d) + 0.22);
          let blocked = isInMainCanalWater(x, z, 0.35) || !hasNearbyHouse(x, z, zSign, 9.5);
          if (!blocked) {
            for (let i = 0; i < SIDE_CANALS.length; i++) {
              if (isInsideSpecificSideCanal(i, x, z, 0.55)) {
                blocked = true;
                break;
              }
            }
          }
          if (blocked) {
            emitRailingRun(run);
            run = [];
          } else {
            run.push({ x, z });
          }
        }
        emitRailingRun(run);
      }
    }

    // =========================================================================
    // 6. FLOATING LANTERNS REMOVED (Zero mid-air unattached lanterns!)
    //    Only physically grounded stone lanterns & rod-hung pavilion lanterns remain.
    // =========================================================================

    // =========================================================================
    // 7. THREE-ROLE REAL 3D JIANGNAN FOREST SYSTEM (70% 香樟 · 20% 垂柳 · 10% 迎客古松)
    //    - Tight organic 3-5 tree clusters (0.65x..1.35x dramatic height spread -> ZERO orchard grid!)
    //    - ZERO stray lonely trees on distant mountain slopes or at the far northern canal exit!
    // =========================================================================
    const pushCamphorClump = (cx, cz, count, spread = 4.6, leadMin = 1.06, leadMax = 1.35) => {
      for (let k = 0; k < count; k++) {
        const isLead = k === 0;
        const ang = (k / Math.max(1, count - 1)) * Math.PI * 2 + rng() * 0.9;
        const rad = isLead ? 0.0 : 2.3 + rng() * spread;
        const x = cx + Math.cos(ang) * rad;
        const z = cz + Math.sin(ang) * rad;
        // Keep northern canal exit open (no lonely isolated tree standing in the canal mouth!)
        const rx = riverCenterX(z);
        const hw = riverHalfWidth(z);
        if (Math.abs(x - rx) < hw + 5.8) continue;
        // Dramatic organic height/scale contrast (0.65x..1.35x: tall canopy mother + lower flanking saplings!)
        const sc = isLead
          ? leadMin + rng() * (leadMax - leadMin)
          : 0.65 + rng() * 0.42;
        if (!isTreeClear(x, z, 2.3 * sc)) continue;
        out.woodland.push({
          x,
          y: getBankGroundHeight(x, z),
          z,
          rotY: rng() * Math.PI * 2,
          sx: sc * (0.94 + rng() * 0.14),
          sy: sc * (0.88 + rng() * 0.18),
          sz: sc * (0.94 + rng() * 0.14),
          seed: rng()
        });
      }
    };

    // Role 1 (70%): Tight 3-5 Tree Camphor Clumps hugging outer village eaves & northern rooftop fringe!
    const maxTownD = isLow ? 35.0 : 52.0;
    const lateralClumps = isLow
      ? [
          { z:  54, side: -1, off: 4, n: 3 }, { z:  16, side: -1, off: 3, n: 3 },
          { z: -26, side: -1, off: 4, n: 4 }, { z: -72, side: -1, off: 3, n: 4 },
          { z:  50, side:  1, off: 4, n: 3 }, { z:   8, side:  1, off: 4, n: 3 },
          { z: -38, side:  1, off: 3, n: 4 }, { z: -82, side:  1, off: 4, n: 4 }
        ]
      : [
          { z:  56, side: -1, off: 3.5, n: 4 }, { z:  30, side: -1, off: 6.5, n: 4 },
          { z:   4, side: -1, off: 2.8, n: 5 }, { z: -24, side: -1, off: 5.5, n: 4 },
          { z: -54, side: -1, off: 3.2, n: 5 }, { z: -86, side: -1, off: 4.5, n: 5 },
          { z:  52, side:  1, off: 4.0, n: 4 }, { z:  24, side:  1, off: 3.0, n: 5 },
          { z:  -4, side:  1, off: 6.0, n: 4 }, { z: -34, side:  1, off: 3.2, n: 5 },
          { z: -66, side:  1, off: 5.0, n: 4 }, { z: -92, side:  1, off: 3.5, n: 5 }
        ];
    for (const cl of lateralClumps) {
      const rx = riverCenterX(cl.z);
      const hw = riverHalfWidth(cl.z);
      const cx = rx + cl.side * (hw + maxTownD + cl.off);
      pushCamphorClump(cx, cl.z, cl.n, 4.8, 1.05, 1.34);
    }

    // (b) Lush Clustered Northern Roofline & Foothill Forest Belt (welds rear rooftops seamlessly into dark green hills!)
    const northGroves = isLow
      ? [
          { x: -74, z: -116, n: 4 }, { x: -42, z: -116, n: 4 }, { x: -20, z: -114, n: 3 },
          { x:  18, z: -116, n: 4 }, { x:  48, z: -118, n: 4 }, { x:  74, z:  -92, n: 4 },
          { x:  84, z: -114, n: 4 }, { x: -82, z: -130, n: 4 }, { x:  38, z: -132, n: 4 }
        ]
      : [
          { x: -86, z: -114, n: 5 }, { x: -66, z: -116, n: 5 }, { x: -46, z: -118, n: 5 }, { x: -26, z: -112, n: 4 },
          { x:  16, z: -114, n: 5 }, { x:  38, z: -118, n: 5 }, { x:  62, z: -115, n: 5 }, { x:  84, z: -116, n: 5 },
          // Second deeper undulating forest fringe welding rear town edge into the lower mountain base!
          { x: -94, z: -130, n: 5 }, { x: -64, z: -132, n: 5 }, { x: -36, z: -130, n: 4 },
          { x:  24, z: -130, n: 5 }, { x:  54, z: -130, n: 5 }, { x:  86, z: -132, n: 5 },
          // Right-rear town-to-foothill gap closure (staggered camphors hiding the bare eastern slope!)
          { x:  73, z:  -82, n: 5 }, { x:  83, z: -101, n: 5 }
        ];
    for (const ng of northGroves) {
      pushCamphorClump(ng.x, ng.z, ng.n, 5.2, 1.08, 1.35);
    }

    // (b2) Compact 3.5-6.5m 3D Camphor Clusters tucked ONLY into near-hill feet, valley saddles & rear town edge!
    // Uses exact Blender basin foothill anchors (y = 1.2..10.5m, z = -135..-178m) in tight 3-5 tree organic pockets (0 extra draw calls!)
    const foothillAnchors = (basinMeta.hillsideTrees || []).filter(
      (ht) => ht.z <= -135 && ht.z >= -178 && ht.y >= 1.0 && ht.y <= 10.5 && Math.abs(ht.x) <= 108 && Math.abs(ht.x) >= 16
    );
    const maxFoothillClusters = isLow ? 8 : 16;
    const pickedAnchors = [];
    for (let i = 0; i < foothillAnchors.length && pickedAnchors.length < maxFoothillClusters; i++) {
      const cand = foothillAnchors[i];
      // Keep minimum 14m spacing between clusters so they form organic irregular 3-5 tree pockets, NEVER a uniform carpet!
      if (pickedAnchors.some((p) => Math.hypot(p.x - cand.x, p.z - cand.z) < 14.0)) continue;
      pickedAnchors.push(cand);
      const count = isLow ? 3 : (3 + Math.floor(rng() * 3)); // 3-5 compact trees per cluster
      for (let k = 0; k < count; k++) {
        const ang = (k / count) * Math.PI * 2 + rng() * 1.1;
        const rad = k === 0 ? 0.0 : 1.8 + rng() * 3.2;
        const tx = cand.x + Math.cos(ang) * rad;
        const tz = cand.z + Math.sin(ang) * rad;
        // Scale 0.39..0.70 on native ~9.2m camphor -> exact 3.5..6.5m height!
        const sc = 0.39 + rng() * 0.31;
        out.woodland.push({
          x: tx,
          y: Math.max(TOWN_GROUND_Y, cand.y - 0.25),
          z: tz,
          rotY: rng() * Math.PI * 2,
          sx: sc * (0.94 + rng() * 0.14),
          sy: sc * (0.90 + rng() * 0.16),
          sz: sc * (0.94 + rng() * 0.14),
          seed: rng()
        });
      }
    }

    // (c) Southern Outer Flank Clumps + Southern Canal-Mouth Wet Dark Shrub & Mossy Rock Clusters (breaks rigid levees!)
    const southGroves = isLow
      ? [{ x: -44, z: 76, n: 3 }, { x: 46, z: 78, n: 3 }]
      : [
          { x: -56, z: 76, n: 4 }, { x: -36, z: 82, n: 3 },
          { x:  38, z: 80, n: 4 }, { x:  60, z: 75, n: 4 }
        ];
    for (const sg of southGroves) {
      pushCamphorClump(sg.x, sg.z, sg.n, 4.4, 0.96, 1.24);
    }

    const southLeveeClusters = [
      { z: 61.8, side: -1, off: 2.1, sc: 0.78 },
      { z: 65.5, side: -1, off: 2.8, sc: 0.92 },
      { z: 69.4, side: -1, off: 1.9, sc: 0.84 },
      { z: 74.0, side: -1, off: 2.5, sc: 0.96 },
      { z: 79.2, side: -1, off: 2.0, sc: 0.86 },
      { z: 62.6, side:  1, off: 2.3, sc: 0.80 },
      { z: 66.8, side:  1, off: 3.0, sc: 0.94 },
      { z: 71.5, side:  1, off: 2.0, sc: 0.86 },
      { z: 76.2, side:  1, off: 2.6, sc: 0.98 },
      { z: 81.0, side:  1, off: 2.2, sc: 0.88 }
    ];
    for (const sl of southLeveeClusters) {
      const bp = bankPoint(sl.z, sl.side, sl.off);
      const gy = getBankGroundHeight(bp.x, bp.z);
      out.shrub.push({
        x: bp.x,
        y: gy - 0.14,
        z: bp.z,
        rotY: rng() * Math.PI * 2,
        sx: sl.sc * 1.12,
        sy: sl.sc * 0.82,
        sz: sl.sc * 1.12,
        seed: rng()
      });
      if (rng() > 0.35) {
        out.shrub.push({
          x: bp.x + sl.side * (1.1 + rng() * 1.0),
          y: gy - 0.16,
          z: bp.z + (rng() - 0.5) * 1.6,
          rotY: rng() * Math.PI * 2,
          sx: sl.sc * 0.82,
          sy: sl.sc * 0.68,
          sz: sl.sc * 0.82,
          seed: rng()
        });
      }
      addRockCluster(sl.z + 0.6, sl.side, sl.off - 0.45, 3, 0.72);
    }

    // Role 3 (10%): 6 Hand-Picked Sculptural Hero Ancient Pines (`suzhou-ancient-pine.glb`)
    // Strictly focal points ONLY: 4 waterside bridge/rock corners + 2 behind/flanking the Pagoda rear slope (NEVER blocking the tower!)
    const pineSpots = [
      { z: -29.2, side: -1, off: 2.8, rotY: 0.55, sc: 0.94 },
      { z: -55.8, side:  1, off: 3.2, rotY: -2.1, sc: 0.90 },
      { z:  20.6, side: -1, off: 2.6, rotY: 1.15, sc: 0.82 },
      { z: -20.2, side:  1, off: 2.8, rotY: -1.35, sc: 0.86 }
    ];
    for (const ps of pineSpots) {
      const bp = bankPoint(ps.z, ps.side, ps.off);
      if (!isTreeClear(bp.x, bp.z, 2.0)) continue;
      out.ancientPines.push({
        x: bp.x,
        y: TOWN_GROUND_Y - 0.08,
        z: bp.z,
        rotY: ps.rotY,
        sx: ps.sc,
        sy: ps.sc,
        sz: ps.sc
      });
    }
    // Clean Pagoda silhouette: pale hillside mini-pines removed so the 7-tier pagoda stands crisply against dark green slopes!

    // Convert every courtyard wall in `out.walls` into 100% REAL kitbashed tiled PBR segments (`hy-old-wall.glb`, native 4.0 x 2.25m)!
    // Splits segments > 5.8m into contiguous ~4m panels so 3D coping tiles stay crisp & unstretched!
    for (let i = 0; i < out.walls.length; i++) {
      const w = out.walls[i];
      const nSeg = Math.max(1, Math.round(w.len / 4.2));
      const segLen = w.len / nSeg;
      const c = Math.cos(w.rotY);
      const s = Math.sin(w.rotY);
      const sy = (w.height || 2.25) / 2.25;
      for (let si = 0; si < nSeg; si++) {
        const offAlong = (si - (nSeg - 1) * 0.5) * segLen;
        out.oldWalls.push({
          x: w.x + c * offAlong,
          y: w.y !== undefined ? w.y : TOWN_GROUND_Y,
          z: w.z - s * offAlong,
          rotY: w.rotY,
          sx: segLen / 4.0,
          sy,
          sz: 1.0,
          side: w.x >= 0 ? 1 : -1,
          tier: 1,
          seed: rng()
        });
      }
    }

    // Global foliage de-overlap: whenever any tree (pine / willow / camphor) overlaps a bamboo grove (< 4.5m), KEEP BAMBOO ONLY!
    const clearOfBamboo = (item, minR = 4.5) => {
      for (let i = 0; i < out.bamboo.length; i++) {
        const b = out.bamboo[i];
        if (Math.hypot(item.x - b.x, item.z - b.z) < minR) return false;
      }
      return true;
    };
    out.ancientPines = out.ancientPines.filter((p) => clearOfBamboo(p, 4.8));
    out.willow = out.willow.filter((w) => clearOfBamboo(w, 4.2));
    out.woodland = out.woodland.filter((t) => clearOfBamboo(t, 4.2));

    return out;
  }, [isLow]);

  return (
    <group name="SuzhouInstancedVillage">
      {/* 6 Instanced Weathered Hunyuan Architectural Archetypes */}
      <InstancedHunyuanModel gltfScene={waterfrontGltf.scene} placements={layout.waterfront} cacheKey="hy-wf-v8" waterDamp={0.38} brightness={1.04} sinkOffset={0.0} bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={1.15} />
      <InstancedHunyuanModel gltfScene={cornerLGltf.scene} placements={layout.cornerL} cacheKey="hy-cl-v8" waterDamp={0.24} brightness={1.04} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.46} />
      <InstancedHunyuanModel gltfScene={courtyardGltf.scene} placements={layout.courtyard} cacheKey="hy-cy-v8" waterDamp={0.20} brightness={1.04} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.56} />
      <InstancedHunyuanModel gltfScene={libraryGltf.scene} placements={layout.library} cacheKey="hy-lib-v8" waterDamp={0.20} brightness={1.10} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.52} />
      <InstancedHunyuanModel gltfScene={corridorGltf.scene} placements={layout.corridor} cacheKey="hy-cor-v8" waterDamp={0.42} brightness={1.08} sinkOffset={0.0} bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={1.32} />
      <InstancedHunyuanModel gltfScene={paifangGltf.scene} placements={layout.paifang} cacheKey="hy-pf-v8" waterDamp={0.42} brightness={1.06} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={1.26} />

      {/* 4 Brand-New Photorealistic Zhouzhuang Hunyuan 3D Archetypes (calibrated warm-aged brightness, NO stark white!) */}
      <InstancedHunyuanModel gltfScene={zzRowhouseGltf.scene} placements={layout.zzRowhouse} cacheKey="hy-zz-rh-v2" waterDamp={0.28} brightness={1.00} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.34} />
      <InstancedHunyuanModel gltfScene={zzSkywellGltf.scene} placements={layout.zzSkywell} cacheKey="hy-zz-sw-v2" waterDamp={0.22} brightness={0.98} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.32} />
      <InstancedHunyuanModel gltfScene={zzGableGltf.scene} placements={layout.zzGable} cacheKey="hy-zz-gb-v2" waterDamp={0.24} brightness={1.00} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.32} />
      <InstancedHunyuanModel gltfScene={zzShopGltf.scene} placements={layout.zzShop} cacheKey="hy-zz-sh-v2" waterDamp={0.28} brightness={1.00} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.34} />

      {/* 2 Brand-New 300-Year-Old Ancient Suzhou Archetypes (Hollow-Courtyard 1-Story Cottage + Stepped 2-Jin Matouqiang Mansion!) */}
      <InstancedHunyuanModel gltfScene={oldCottageGltf.scene} placements={layout.oldCottage} cacheKey="hy-old-cot-v1" waterDamp={0.24} brightness={1.06} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.24} />
      <InstancedHunyuanModel gltfScene={oldTwoJinGltf.scene} placements={layout.oldTwoJin} cacheKey="hy-old-2j-v1" waterDamp={0.22} brightness={1.05} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.28} />

      {/* Plan-A Real Kitbashed Hunyuan PBR Annexes & Tiled Courtyard Walls (0 KB extra textures, 100% shared material with hy-old-cottage!) */}
      <InstancedHunyuanModel gltfScene={annexCottageGltf.scene} overrideMaterial={sharedCottageMat} placements={layout.annexCottage} cacheKey="hy-anx-cot-v1" waterDamp={0.24} brightness={1.06} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.24} />
      <InstancedHunyuanModel gltfScene={annexLeantoGltf.scene} overrideMaterial={sharedCottageMat} placements={layout.annexLeanto} cacheKey="hy-anx-lt-v1" waterDamp={0.24} brightness={1.06} sinkOffset={0.0} addContactShadow bluestoneMap={foliageTex.plinthMap} floorBlendMaxY={0.24} />
      <InstancedHunyuanModel gltfScene={oldWallGltf.scene} overrideMaterial={sharedCottageMat} placements={layout.oldWalls} cacheKey="hy-old-wall-v1" waterDamp={0.26} brightness={1.06} sinkOffset={0.0} addContactShadow />

      {/* Instanced Lightweight Suzhou Street & Courtyard Props (门垛、花坛、茶棚、石桌凳、盆栽、木箱、陶缸、石灯笼、古井) */}
      <InstancedStreetProps
        propsData={layout.props}
        stoneMat={instMats.Mat_Bluestone}
        clayMat={instMats.Mat_ClayJar}
        wallMat={instMats.Mat_Plaster}
        tileMat={instMats.Mat_RoofTile}
        timberMat={instMats.Mat_Timber}
        glowMat={lanternGlowMat}
      />

      {/* Sculpted Jiangnan Taihu/Yellow-Stone Scenic Rocks + 3D Emerald Bamboo Culms + Waterside Stone Balustrade */}
      <InstancedScenicRocks
        gltfScene={scenicRocksGltf.scene}
        placements={layout.scenicRocks}
        albedoMap={foliageTex.plinthMap}
        normalMap={foliageTex.plinthNorm}
      />
      <InstancedBambooStalks placements={layout.bambooStalks} />
      <InstancedWatersideRailings
        posts={layout.railingPosts}
        spans={layout.railingSpans}
        stoneMat={plinthMat}
      />

      {/* Waterside Bamboo + 3-Role Real 3D Trees (70% Hunyuan Camphor · 20% Hunyuan Willow · 10% Hero Ancient Pines) */}
      <InstancedInkFoliage placements={layout.bamboo} material={foliageMats.bamboo} width={4.0} height={5.4} crossCount={3} reflect />
      <InstancedHunyuanTree
        gltfScene={hyCamphorGltf.scene}
        placements={layout.woodland}
        sinkFrac={0.085}
        baseCutFrac={0.075}
        trunkRadiusFrac={0.09}
        swayAmp={0.085}
        cacheKey="hy-real-camphor-v1"
      />
      <InstancedHunyuanTree
        gltfScene={hyWillowGltf.scene}
        placements={layout.willow}
        sinkFrac={0.08}
        baseCutFrac={0.072}
        trunkRadiusFrac={0.09}
        swayAmp={0.11}
        cacheKey="hy-real-willow-v1"
        reflect
      />
      <InstancedCourtyardShrubs gltfScene={camphorTreesGltf.scene} shrubPlacements={layout.shrub} />
      <InstancedAncientPines gltfScene={ancientPineGltf.scene} placements={layout.ancientPines} />

      {/* 3 Gently Drifting / Cruising Wupeng Boats (continuous slow closed-loop flow passing under both bridges!) */}
      <CruisingWupengBoats boatMesh={boatMesh} count={4} />
    </group>
  );
}

