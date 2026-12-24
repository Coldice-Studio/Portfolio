import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import {
  JIANGNAN_HEIGHT_FOG_GLSL,
  JIANGNAN_PALETTE,
  createCloudAtlasWispMaterial,
  createJiangnanBakedMaterial,
  createTaihuBasinTerrainMaterial,
  createXuanSkyMaterial
} from "./shaders";
import basinMeta from "./basinMeta.json";
import { SIDE_CANALS, SUB_BRANCHES, TOWN_GROUND_Y, getBankGroundHeight, isInsideSideCanal, isInsideSpecificSideCanal, isInsideSpecificSubBranch, leftBankX, rightBankX, riverCenterX, riverHalfWidth, sideCanalCenterZ, sideCanalHalfWidth, subBranchCenterZ, subBranchHalfWidth } from "./riverMath";

/**
 * Strictly Flat Town + Buffer Riverbank Mesh (Upward +Y normals!):
 *  - Vertical weathered stone quay wall (-1.65m -> +0.92m)
 *  - Zone 1 (0..38m):   Flat TOWN_GROUND_Y = 0.92m, full 2.5m crisp bluestone paving (ZERO green mud!)
 *  - Zone 2 (38..46m):  Flat TOWN_GROUND_Y = 0.92m, 8m tree-free breathing buffer -> soil after 42m
 *  - Zone 3 (>46m):     Flat/low dark olive-grey woodland floor dissolving into mist toward 360° rings
 */
function buildSolidBluestoneBankGeometry(side) {
  const segsZ = 268;
  const zMin = -360;
  const zMax = 230;
  // Fine 2.5m spacing across town (0..73m) so narrow 3–4m meandering creeks & outward Y-forks carve cleanly to expose real water!
  const distProfile = [
    -0.45, 0.0, 0.06, 0.72,
    3.0, 5.5, 8.0, 10.5, 13.0, 15.5, 18.0, 20.5, 23.0, 25.5, 28.0, 30.5,
    33.0, 35.5, 38.0, 40.5, 43.0, 45.5, 48.0, 50.5, 53.0, 55.5, 58.0, 60.5,
    63.0, 65.5, 68.0, 70.5, 73.0,
    76.5, 80.0, 83.5, 87.0, 90.5, 94.0, 97.5, 101.0, 104.5, 108.0,
    111.5, 115.0, 118.5, 122.0, 125.5, 129.0, 132.5, 136.0,
    152.0, 198.0, 255.0, 320.0, 390.0
  ];
  const segsX = distProfile.length - 1;

  const positions = [];
  const uvs = [];
  const bankDists = [];
  const creekEdges = [];
  const indices = [];

  for (let iz = 0; iz <= segsZ; iz++) {
    const tz = iz / segsZ;
    const z = zMax + (zMin - zMax) * tz;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);

    for (let ix = 0; ix <= segsX; ix++) {
      const dist = distProfile[ix];
      const x = rx + side * (hw + dist);
      let y;
      if (ix === 0) y = -1.65;
      else if (ix === 1) y = -1.25;
      else y = getBankGroundHeight(x, z); // Flat TOWN_GROUND_Y on land, carved -1.65m inside side canals, undulating wetland outside!

      positions.push(x, y, z);
      const uVal = ix <= 1 ? (y - TOWN_GROUND_Y) / 2.5 : dist / 2.5;
      const vVal = z / 2.5;
      uvs.push(uVal, vVal);
      bankDists.push(Math.max(0, dist));
      creekEdges.push(1.0);
    }
  }

  const rowLen = segsX + 1;
  for (let iz = 0; iz < segsZ; iz++) {
    for (let ix = 0; ix < segsX; ix++) {
      const a = iz * rowLen + ix;
      const b = a + 1;
      const c = a + rowLen;
      const d = c + 1;
      // Cut out terrain quads whose center lies inside a side creek or outward Y-fork so real reflective water shines cleanly!
      if (ix >= 2 && distProfile[ix] <= 136.0) {
        const cx = 0.25 * (positions[a * 3] + positions[b * 3] + positions[c * 3] + positions[d * 3]);
        const cz = 0.25 * (positions[a * 3 + 2] + positions[b * 3 + 2] + positions[c * 3 + 2] + positions[d * 3 + 2]);
        if (
          isInsideSideCanal(cx, cz, 0.65) ||
          isInsideSideCanal(positions[a * 3], positions[a * 3 + 2], 0.15) ||
          isInsideSideCanal(positions[b * 3], positions[b * 3 + 2], 0.15) ||
          isInsideSideCanal(positions[c * 3], positions[c * 3 + 2], 0.15) ||
          isInsideSideCanal(positions[d * 3], positions[d * 3 + 2], 0.15)
        ) {
          continue;
        }
      }
      if (side > 0) {
        indices.push(a, b, c, b, d, c);
      } else {
        indices.push(a, c, b, b, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute("aBankDist", new THREE.Float32BufferAttribute(bankDists, 1));
  geo.setAttribute("aCreekEdge", new THREE.Float32BufferAttribute(creekEdges, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 3D Beveled Carved Stone Quay Coping Curb (沿河风化青灰压顶条石)
 * Raised cleanly above y = 0.92 road surface (y = 0.96..1.05, zero coplanar Z-fighting!)
 * and shaded with full Xuan-paper aerial fog so it NEVER turns into black strips in distance!
 */
function buildQuayCopingCurbGeometry(side) {
  const segsZ = 96;
  // Terminate cleanly before the widened Lake Bay (-32) and crisp front village edge (+51)
  const zMin = -32;
  const zMax = 51;
  const prof = [
    [-0.10, 0.84],
    [-0.08, 1.04],
    [0.58,  1.04],
    [0.64,  0.95]
  ];
  const nP = prof.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iz = 0; iz <= segsZ; iz++) {
    const tz = iz / segsZ;
    const z = zMax + (zMin - zMax) * tz;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    for (let ip = 0; ip < nP; ip++) {
      const [d, y] = prof[ip];
      const x = rx + side * (hw + d);
      positions.push(x, y, z);
      uvs.push(ip / (nP - 1), z / 2.2);
    }
  }

  for (let iz = 0; iz < segsZ; iz++) {
    const zMid = zMax + (zMin - zMax) * ((iz + 0.5) / segsZ);
    let inSideMouth = false;
    for (let s = 0; s < SIDE_CANALS.length; s++) {
      const sc = SIDE_CANALS[s];
      if (sc.side === side && Math.abs(zMid - sc.z) < sc.halfW + 0.35) {
        inSideMouth = true;
        break;
      }
    }
    if (inSideMouth) continue;
    for (let ip = 0; ip < nP - 1; ip++) {
      const a = iz * nP + ip;
      const b = a + 1;
      const c = a + nP;
      const d = c + 1;
      if (side > 0) {
        indices.push(a, b, c, b, d, c);
      } else {
        indices.push(a, c, b, b, c, d);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Deterministic 2D smooth value noise + FBM for sculptural, low-relief rolling Taihu hills.
 */
function hillHash(ix, iz, seed) {
  const s = Math.sin(ix * 127.1 + iz * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function hillNoise(x, z, seed) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hillHash(ix, iz, seed);
  const b = hillHash(ix + 1, iz, seed);
  const c = hillHash(ix, iz + 1, seed);
  const d = hillHash(ix + 1, iz + 1, seed);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
function hillFbm(x, z, seed, octaves = 4) {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    v += amp * hillNoise(x * freq, z * freq, seed + i * 19.3);
    freq *= 2.04;
    amp *= 0.5;
  }
  return v;
}

function hillRidgedFbm(x, z, seed, octaves = 3) {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    const n = hillNoise(x * freq, z * freq, seed + i * 23.7);
    v += amp * (1.0 - Math.abs(n * 2.0 - 1.0));
    freq *= 2.06;
    amp *= 0.5;
  }
  return v;
}

/**
 * Seamless 360° Concentric Taihu Mountain Ring Geometry (360° 无缝闭合环形水墨叠嶂)
 * - Uses purely periodic harmonics & unit-circle FBM (cos θ, sin θ) so θ=0 and θ=2π join seamlessly!
 * - Main summits concentrate down-canal (θ ≈ 0 -> -Z), while East/West sides & rear stay gracefully rolling.
 * - Ultra-low triangle budget: 3 rings total = 1,664 + 1,664 + 1,536 = 4,864 triangles (<= 5,000!).
 */
/**
 * Crisp Carved Stone Quay Walls & Single-Arch Suzhou Footbridges for the 3 Side Canals (支流驳岸 + 跨支流单孔小石桥)
 * 1 merged BufferGeometry (1 Draw Call, Layer 1 reflected!) linking the waterfront promenade smoothly over every T-junction.
 */
/**
 * Seamless Ground Collar Around All Side Creeks & Outward Y-Forks (无缝融入镇区青石与外围稻田的河岸护边)
 * Rendered with the exact same bankMat (matching world UV & aBankDist) with guaranteed +Y normals and
 * strict water-exclusion clipping so ZERO dark "railroad tracks" or X-junction crossings ever appear!
 */
function buildSideCanalGroundCollarGeometry() {
  const positions = [];
  const uvs = [];
  const bankDists = [];
  const creekEdges = [];
  const indices = [];
  let vBase = 0;

  const isInMainCanal = (x, z, pad = 0.0) => x > leftBankX(z) - pad && x < rightBankX(z) + pad;

  const pushUpwardQuad = (p0, p1, p2, p3, e0 = 0.0, e1 = 0.0, e2 = 1.0, e3 = 1.0) => {
    const ax = p1[0] - p0[0], az = p1[2] - p0[2];
    const bx = p2[0] - p0[0], bz = p2[2] - p0[2];
    const ny = az * bx - ax * bz;
    const pts = ny >= 0 ? [p0, p1, p2, p3] : [p0, p3, p2, p1];
    const eds = ny >= 0 ? [e0, e1, e2, e3] : [e0, e3, e2, e1];
    for (let k = 0; k < 4; k++) {
      const x = pts[k][0], y = pts[k][1], z = pts[k][2];
      const rx = riverCenterX(z);
      const hw = riverHalfWidth(z);
      const dist = Math.max(0.0, Math.abs(x - rx) - hw);
      positions.push(x, y, z);
      uvs.push(dist / 2.5, z / 2.5);
      bankDists.push(dist);
      creekEdges.push(eds[k]);
    }
    indices.push(vBase, vBase + 1, vBase + 2, vBase, vBase + 2, vBase + 3);
    vBase += 4;
  };

  const smooth01 = (a, b, v) => {
    const t = Math.max(0.0, Math.min(1.0, (v - a) / (b - a)));
    return t * t * (3.0 - 2.0 * t);
  };

  const collarW = 4.15;
  const segs = 78;

  // 1. Primary meandering side creeks (flat bluestone inside town -> gentle sloped earthen paddy-dike outside!)
  for (let i = 0; i < SIDE_CANALS.length; i++) {
    const sc = SIDE_CANALS[i];
    const rx0 = riverCenterX(sc.z);
    const hw0 = riverHalfWidth(sc.z);
    for (const zSign of [-1, 1]) {
      for (let s = 0; s < segs; s++) {
        const d0 = (s / segs) * (sc.length + 2.5);
        const d1 = ((s + 1) / segs) * (sc.length + 2.5);
        const x0 = rx0 + sc.side * (hw0 + d0);
        const x1 = rx0 + sc.side * (hw0 + d1);
        const hwA = sideCanalHalfWidth(sc, d0);
        const hwB = sideCanalHalfWidth(sc, d1);
        const zIn0 = sideCanalCenterZ(sc, d0) + zSign * (hwA > 0.08 ? hwA + 0.04 : -0.06);
        const zIn1 = sideCanalCenterZ(sc, d1) + zSign * (hwB > 0.08 ? hwB + 0.04 : -0.06);
        const zOut0 = zIn0 + zSign * collarW;
        const zOut1 = zIn1 + zSign * collarW;

        const xm = 0.5 * (x0 + x1);
        const zmIn = 0.5 * (zIn0 + zIn1);
        const zmMid = 0.5 * (zmIn + 0.5 * (zOut0 + zOut1));

        let blocked = isInMainCanal(xm, zmIn, 0.05);
        if (!blocked) {
          for (let j = 0; j < SUB_BRANCHES.length; j++) {
            if (
              isInsideSpecificSubBranch(j, x0, zIn0, 0.38) ||
              isInsideSpecificSubBranch(j, x1, zIn1, 0.38) ||
              isInsideSpecificSubBranch(j, xm, zmIn, 0.38) ||
              isInsideSpecificSubBranch(j, xm, zmMid, 0.05)
            ) {
              blocked = true;
              break;
            }
          }
        }
        if (blocked) continue;

        const rural0 = smooth01(42.0, 58.0, d0) * (hwA > 0.08 ? smooth01(0.08, 0.45, hwA) : 0.0);
        const rural1 = smooth01(42.0, 58.0, d1) * (hwB > 0.08 ? smooth01(0.08, 0.45, hwB) : 0.0);
        const yLand0 = getBankGroundHeight(x0, zIn0) + 0.008;
        const yLand1 = getBankGroundHeight(x1, zIn1) + 0.008;
        const yIn0 = yLand0 * (1.0 - rural0) + 0.07 * rural0;
        const yIn1 = yLand1 * (1.0 - rural1) + 0.07 * rural1;
        const y2 = getBankGroundHeight(x1, zOut1) + 0.008;
        const y3 = getBankGroundHeight(x0, zOut0) + 0.008;

        // Sloped earthen paddy-dike bank collar (0.0 at waterline -> 1.0 merging flush into rice paddies)
        pushUpwardQuad([x0, yIn0, zIn0], [x1, yIn1, zIn1], [x1, y2, zOut1], [x0, y3, zOut0], 0.0, 0.0, 1.0, 1.0);

        // Submerged soft mud/reed skirt outside the village so the paddy bank dips cleanly into water (zero sharp cliff!)
        if (d0 > 42.0 && hwA > 0.14 && hwB > 0.14) {
          const zLip0 = zIn0 - zSign * Math.min(0.45, hwA * 0.42);
          const zLip1 = zIn1 - zSign * Math.min(0.45, hwB * 0.42);
          pushUpwardQuad([x0, -0.22, zLip0], [x1, -0.22, zLip1], [x1, yIn1, zIn1], [x0, yIn0, zIn0], 0.0, 0.0, 0.0, 0.0);
        }
      }
    }
  }

  // 2. Outward curving secondary sub-branches
  const subSegs = 58;
  for (let j = 0; j < SUB_BRANCHES.length; j++) {
    const sb = SUB_BRANCHES[j];
    const sc = SIDE_CANALS[sb.parentIdx];
    const rx0 = riverCenterX(sc.z);
    const hw0 = riverHalfWidth(sc.z);
    for (const zSign of [-1, 1]) {
      for (let s = 0; s < subSegs; s++) {
        const d0 = sb.startD + (s / subSegs) * (sb.endD + 2.5 - sb.startD);
        const d1 = sb.startD + ((s + 1) / subSegs) * (sb.endD + 2.5 - sb.startD);
        const x0 = rx0 + sc.side * (hw0 + d0);
        const x1 = rx0 + sc.side * (hw0 + d1);
        const hwA = subBranchHalfWidth(sb, d0);
        const hwB = subBranchHalfWidth(sb, d1);
        const zIn0 = subBranchCenterZ(sb, d0) + zSign * (hwA > 0.08 ? hwA + 0.04 : -0.06);
        const zIn1 = subBranchCenterZ(sb, d1) + zSign * (hwB > 0.08 ? hwB + 0.04 : -0.06);
        const zOut0 = zIn0 + zSign * collarW;
        const zOut1 = zIn1 + zSign * collarW;

        const xm = 0.5 * (x0 + x1);
        const zmIn = 0.5 * (zIn0 + zIn1);
        const zmMid = 0.5 * (zmIn + 0.5 * (zOut0 + zOut1));

        let blocked = isInMainCanal(xm, zmIn, 0.05);
        if (!blocked) {
          for (let i = 0; i < SIDE_CANALS.length; i++) {
            if (
              isInsideSpecificSideCanal(i, x0, zIn0, 0.38) ||
              isInsideSpecificSideCanal(i, x1, zIn1, 0.38) ||
              isInsideSpecificSideCanal(i, xm, zmIn, 0.38) ||
              isInsideSpecificSideCanal(i, xm, zmMid, 0.05)
            ) {
              blocked = true;
              break;
            }
          }
        }
        if (blocked) continue;

        const rural0 = smooth01(42.0, 58.0, d0) * (hwA > 0.08 ? smooth01(0.08, 0.42, hwA) : 0.0);
        const rural1 = smooth01(42.0, 58.0, d1) * (hwB > 0.08 ? smooth01(0.08, 0.42, hwB) : 0.0);
        const yLand0 = getBankGroundHeight(x0, zIn0) + 0.008;
        const yLand1 = getBankGroundHeight(x1, zIn1) + 0.008;
        const yIn0 = yLand0 * (1.0 - rural0) + 0.07 * rural0;
        const yIn1 = yLand1 * (1.0 - rural1) + 0.07 * rural1;
        const y2 = getBankGroundHeight(x1, zOut1) + 0.008;
        const y3 = getBankGroundHeight(x0, zOut0) + 0.008;

        pushUpwardQuad([x0, yIn0, zIn0], [x1, yIn1, zIn1], [x1, y2, zOut1], [x0, y3, zOut0], 0.0, 0.0, 1.0, 1.0);

        if (d0 > 42.0 && hwA > 0.14 && hwB > 0.14) {
          const zLip0 = zIn0 - zSign * Math.min(0.40, hwA * 0.42);
          const zLip1 = zIn1 - zSign * Math.min(0.40, hwB * 0.42);
          pushUpwardQuad([x0, -0.22, zLip0], [x1, -0.22, zLip1], [x1, yIn1, zIn1], [x0, yIn0, zIn0], 0.0, 0.0, 0.0, 0.0);
        }
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute("aBankDist", new THREE.Float32BufferAttribute(bankDists, 1));
  geo.setAttribute("aCreekEdge", new THREE.Float32BufferAttribute(creekEdges, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildSideCanalQuaysAndBridges() {
  const positions = [];
  const uvs = [];
  const indices = [];
  let vBase = 0;

  const pushWallQuad = (a, b, c, d, expectedNz = 0) => {
    let pts = [a, b, c, d];
    if (expectedNz !== 0) {
      const ux = b[0] - a[0], uy = b[1] - a[1];
      const vx = c[0] - a[0], vy = c[1] - a[1];
      const nz = ux * vy - uy * vx;
      if (nz * expectedNz < 0) {
        pts = [a, d, c, b];
      }
    }
    for (let k = 0; k < 4; k++) {
      positions.push(pts[k][0], pts[k][1], pts[k][2]);
      uvs.push((pts[k][0] + pts[k][2]) * 0.36, pts[k][1] * 0.45);
    }
    indices.push(vBase, vBase + 1, vBase + 2, vBase, vBase + 2, vBase + 3);
    vBase += 4;
  };

  const pushTopQuad = (p0, p1, p2, p3) => {
    // Guarantee upward (+Y) normal AND proper 2D horizontal (x, z) UVs (no smeared 1-pixel grout line!)
    const ax = p1[0] - p0[0], az = p1[2] - p0[2];
    const bx = p2[0] - p0[0], bz = p2[2] - p0[2];
    const ny = az * bx - ax * bz;
    const pts = ny >= 0 ? [p0, p1, p2, p3] : [p0, p3, p2, p1];
    for (let k = 0; k < 4; k++) {
      positions.push(pts[k][0], pts[k][1], pts[k][2]);
      uvs.push(pts[k][0] * 0.42, pts[k][2] * 0.42);
    }
    indices.push(vBase, vBase + 1, vBase + 2, vBase, vBase + 2, vBase + 3);
    vBase += 4;
  };

  const pushBox = (x0, x1, y0, y1, z0, z1) => {
    pushTopQuad([x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]);
    pushWallQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    pushWallQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    pushWallQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
    pushWallQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
  };

  const segs = 36;
  const curbW = 0.28; // Delicate authentic Suzhou stone coping lip (NOT a 2.6m dark railroad rail!)
  const townQuayMaxD = 44.0;
  const yBot = -1.25;
  const yTop = 0.945;

  for (let i = 0; i < SIDE_CANALS.length; i++) {
    const sc = SIDE_CANALS[i];
    const rx0 = riverCenterX(sc.z);
    const hw0 = riverHalfWidth(sc.z);
    const maxD = Math.min(sc.length, townQuayMaxD);

    // 1. Slender stone waterline coping inside the village (cleanly clipped at every Y-fork!)
    for (const zSign of [-1, 1]) {
      for (let s = 0; s < segs; s++) {
        const d0 = (s / segs) * maxD;
        const d1 = ((s + 1) / segs) * maxD;
        const x0 = rx0 + sc.side * (hw0 + d0);
        const x1 = rx0 + sc.side * (hw0 + d1);
        const zIn0 = sideCanalCenterZ(sc, d0) + zSign * sideCanalHalfWidth(sc, d0);
        const zIn1 = sideCanalCenterZ(sc, d1) + zSign * sideCanalHalfWidth(sc, d1);
        const zOut0 = zIn0 + zSign * curbW;
        const zOut1 = zIn1 + zSign * curbW;

        const xm = 0.5 * (x0 + x1);
        const zm = 0.5 * (zIn0 + zIn1);
        let inFork = false;
        for (let j = 0; j < SUB_BRANCHES.length; j++) {
          if (
            isInsideSpecificSubBranch(j, x0, zIn0, 0.32) ||
            isInsideSpecificSubBranch(j, x1, zIn1, 0.32) ||
            isInsideSpecificSubBranch(j, xm, zm, 0.32)
          ) {
            inFork = true;
            break;
          }
        }
        if (inFork) continue;

        pushWallQuad([x0, yBot, zIn0], [x1, yBot, zIn1], [x1, yTop, zIn1], [x0, yTop, zIn0], -zSign);
        pushTopQuad([x0, yTop, zIn0], [x1, yTop, zIn1], [x1, yTop, zOut1], [x0, yTop, zOut0]);
      }
    }

    // 2. Graceful Single-Arch Suzhou Pedestrian Stone Bridge spanning the side-canal mouth
    const bxA = rx0 + sc.side * (hw0 + 0.35);
    const bxB = rx0 + sc.side * (hw0 + 2.85);
    const bx0 = Math.min(bxA, bxB);
    const bx1 = Math.max(bxA, bxB);
    const spanHalf = sideCanalHalfWidth(sc, 1.5) + 1.25;
    const zMouth = sideCanalCenterZ(sc, 1.5);
    const steps = 12;
    const archPeak = 0.96;

    for (let s = 0; s < steps; s++) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const z0 = zMouth - spanHalf + t0 * spanHalf * 2.0;
      const z1 = zMouth - spanHalf + t1 * spanHalf * 2.0;
      const tm = 0.5 * (t0 + t1);
      const arch = Math.sin(tm * Math.PI);
      const yDeck = TOWN_GROUND_Y + 0.04 + arch * archPeak;
      const deckThick = 0.28 + (1.0 - arch) * 0.22;
      pushBox(bx0, bx1, yDeck - deckThick, yDeck, z0, z1);
      pushBox(bx0, bx0 + 0.22, yDeck, yDeck + 0.54, z0, z1);
      pushBox(bx1 - 0.22, bx1, yDeck, yDeck + 0.54, z0, z1);
    }
  }

  // 3. Slender stone waterline coping on outward Y-forks ONLY inside the village (d <= 44m), strictly clipped against parent creek!
  const subSegs = 24;
  const subCurbW = 0.24;
  for (let j = 0; j < SUB_BRANCHES.length; j++) {
    const sb = SUB_BRANCHES[j];
    const sc = SIDE_CANALS[sb.parentIdx];
    const rx0 = riverCenterX(sc.z);
    const hw0 = riverHalfWidth(sc.z);
    const maxD = Math.min(sb.endD, townQuayMaxD);
    if (maxD <= sb.startD + 1.0) continue;

    for (const zSign of [-1, 1]) {
      for (let s = 0; s < subSegs; s++) {
        const d0 = sb.startD + (s / subSegs) * (maxD - sb.startD);
        const d1 = sb.startD + ((s + 1) / subSegs) * (maxD - sb.startD);
        const x0 = rx0 + sc.side * (hw0 + d0);
        const x1 = rx0 + sc.side * (hw0 + d1);
        const zIn0 = subBranchCenterZ(sb, d0) + zSign * subBranchHalfWidth(sb, d0);
        const zIn1 = subBranchCenterZ(sb, d1) + zSign * subBranchHalfWidth(sb, d1);
        const zOut0 = zIn0 + zSign * subCurbW;
        const zOut1 = zIn1 + zSign * subCurbW;

        const xm = 0.5 * (x0 + x1);
        const zm = 0.5 * (zIn0 + zIn1);
        let inParent = false;
        for (let i = 0; i < SIDE_CANALS.length; i++) {
          if (
            isInsideSpecificSideCanal(i, x0, zIn0, 0.32) ||
            isInsideSpecificSideCanal(i, x1, zIn1, 0.32) ||
            isInsideSpecificSideCanal(i, xm, zm, 0.32)
          ) {
            inParent = true;
            break;
          }
        }
        if (inParent) continue;

        pushWallQuad([x0, yBot, zIn0], [x1, yBot, zIn1], [x1, yTop - 0.015, zIn1], [x0, yTop - 0.015, zIn0], -zSign);
        pushTopQuad([x0, yTop - 0.015, zIn0], [x1, yTop - 0.015, zIn1], [x1, yTop - 0.015, zOut1], [x0, yTop - 0.015, zOut0]);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Lightweight Outer Jiangnan Water-Paddy & Wetland Reflection Sheet (外围水网/水田反光带)
 */
function createOuterWaterPaddyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFogColor: { value: new THREE.Color(JIANGNAN_PALETTE.mist) }
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uFogColor;
      varying vec3 vWorldPos;

      ${JIANGNAN_HEIGHT_FOG_GLSL}

      float pwHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float pwNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(pwHash(i), pwHash(i + vec2(1.0, 0.0)), f.x),
          mix(pwHash(i + vec2(0.0, 1.0)), pwHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float rip = pwNoise(p * 0.22 + vec2(uTime * 0.12, -uTime * 0.08)) * 0.55
                  + pwNoise(p * 0.65 - vec2(uTime * 0.16, uTime * 0.11)) * 0.45;
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(V.y, 0.04, 1.0);
        float fresnel = pow(1.0 - ndv, 3.2);

        vec3 deepWater = vec3(0.062, 0.094, 0.088);
        vec3 skySheen  = vec3(0.42, 0.46, 0.48);
        vec3 col = mix(deepWater, skySheen, clamp(0.10 + fresnel * 0.46 + (rip - 0.5) * 0.08, 0.0, 0.62));

        vec2 warped = p * 0.042 + vec2(pwNoise(p * 0.015), pwNoise(p * 0.015 + 9.2)) * 0.35;
        vec2 cell = abs(fract(warped) - 0.5);
        float dike = smoothstep(0.465, 0.495, max(cell.x, cell.y));
        vec3 dikeCol = vec3(0.095, 0.115, 0.085);
        col = mix(col, dikeCol, dike * 0.72);

        float rad = length(p - vec2(0.0, -30.0));
        float outerFade = smoothstep(118.0, 182.0, rad);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.02);
        float fogFinal = clamp(max(hFog, outerFade * 0.90), 0.0, 0.95);
        col = mix(col, uFogColor, fogFinal);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    depthWrite: true,
    transparent: false
  });
}

/**
 * Layer 2: Non-uniform center-dense horizontal grid displaced on GPU by Blender-baked taihu_basin_height.webp.
 * - Concentrates vertex density (~2.8m spacing) right across the foothill spurs & pagoda hill!
 * - Exact UV mapping (u = (x - centerX)/size + 0.5, v = 0.5 - (z - centerZ)/size) matches build_taihu_basin_terrain.py 1:1.
 */
function buildTaihuBasinGeometry(meta, isLow) {
  const segs = isLow ? 128 : 176;
  const halfSize = meta.size * 0.5;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iz = 0; iz <= segs; iz++) {
    const tz = (iz / segs) * 2.0 - 1.0; // -1 (South) -> +1 (North)
    const wz = 0.62 * tz + 0.38 * tz * tz * tz;
    const z = meta.centerZ - wz * halfSize; // +450 (South, v=0) -> -510 (North, v=1)
    const v = 0.5 - (z - meta.centerZ) / meta.size;

    for (let ix = 0; ix <= segs; ix++) {
      const tx = (ix / segs) * 2.0 - 1.0; // -1 (West) -> +1 (East)
      const wx = 0.62 * tx + 0.38 * tx * tx * tx;
      const x = meta.centerX + wx * halfSize;
      const u = (x - meta.centerX) / meta.size + 0.5;

      positions.push(x, 0.0, z);
      uvs.push(u, v);
    }
  }

  const row = segs + 1;
  for (let iz = 0; iz < segs; iz++) {
    for (let ix = 0; ix < segs; ix++) {
      const a = iz * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      // (+X) x (-Z) = +Y upward front-facing winding
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Layer 4: 1-Draw-Call Photorealistic Mountain Sea of Clouds (cloud_wisps_atlas.webp, 2x2 RGBA sprites)
 * Weaves 26-36 large soft-edged photographic cloud cards behind the town tree belt (half-veiling the pagoda hillside),
 * through the northern canal valley pass, and between the near/mid/far eroded Taihu mountain saddles!
 */
function buildAtlasCloudSeaMesh(atlasMap, pagodaPos, isLow) {
  const spots = [];
  let s = 20261231 >>> 0;
  const rng = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const [px, py, pz] = pagodaPos || [-83.6, 24.3, -215.0];

  // A. Reference-Matched Curated Fluffy Mountain Clouds (17 desktop / 10 mobile-low cards -> silky 120 FPS!)
  //    1) Pagoda Cradle Cloud (wraps Pagoda lower hill slope cleanly without blocking tower tiers!)
  //    2) Town-Rear Silhouette Mist Belt (fluffy white mist behind rear dark tiled roofs separating town <-> foothills!)
  //    3) Diagonal Valley Sea of Clouds (drapes low under Pagoda, climbs diagonally up center-right mountain saddles!)
  //    4) Far Ridge Crown Veil (gossamer cloud veil softening the farthest mountain skyline!)
  const heroClouds = [
    // (1) Pagoda foot cradle cloud: sits strictly BELOW pagoda base (top <= 24m) so all 7 tiers stand crisp & unwashed!
    { x: px + 20, y: py - 15.0, z: pz + 28, w: 118, h: 30, tile: 1, op: 0.58 },
    { x: px - 36, y: py - 13.5, z: pz + 20, w: 104, h: 28, tile: 0, op: 0.52 },
    // (2) Town-rear roofline silhouette mist (soft fluffy clouds popping the dark roofs out!)
    { x: -34,     y: 12.0,      z: -156,    w: 122, h: 46, tile: 2, op: 0.72 },
    { x:  26,     y: 13.5,      z: -162,    w: 128, h: 48, tile: 1, op: 0.76 },
    { x:  92,     y: 16.5,      z: -160,    w: 126, h: 50, tile: 0, op: 0.74 },
    { x: -136,    y: 15.5,      z: -168,    w: 118, h: 46, tile: 2, op: 0.64 }
  ];
  for (let i = 0; i < heroClouds.length; i++) {
    if (isLow && (i === 5 || i === 1)) continue;
    spots.push({ ...heroClouds[i], seed: rng() });
  }

  // (3) Main Billowing Valley Sea of Clouds in Near-to-Mid Mountain Saddles (left-low -> center-right diagonal climb!)
  const midSaddles = [
    { ang: -1.02, r: 264, y: 18.5, w: 160, h: 66, tile: 0, op: 0.68 },
    { ang: -0.58, r: 254, y: 21.0, w: 168, h: 70, tile: 3, op: 0.78 }, // Drifting low behind Pagoda hill waist
    { ang: -0.14, r: 268, y: 26.5, w: 174, h: 72, tile: 1, op: 0.82 }, // Center valley lush fluffy cloud mass
    { ang:  0.28, r: 262, y: 31.5, w: 178, h: 74, tile: 3, op: 0.84 }, // Center-right billowing diagonal climb
    { ang:  0.68, r: 274, y: 36.5, w: 170, h: 72, tile: 0, op: 0.78 }, // Eastern ridge climbing cloud ribbon
    { ang:  1.10, r: 272, y: 29.0, w: 162, h: 68, tile: 1, op: 0.66 }, // Far-east slope mist
    { ang: -0.34, r: 298, y: 31.0, w: 182, h: 74, tile: 3, op: 0.72 }, // Mid-back saddle behind Pagoda gap
    { ang:  0.46, r: 304, y: 39.5, w: 184, h: 76, tile: 2, op: 0.70 }  // Mid-back eastern high cloud crest
  ];
  for (let i = 0; i < midSaddles.length; i++) {
    if (isLow && (i === 0 || i === 5 || i === 6 || i === 7)) continue;
    const ms = midSaddles[i];
    const x = Math.sin(ms.ang) * ms.r;
    const z = -30.0 - Math.cos(ms.ang) * ms.r;
    spots.push({ x, y: ms.y, z, w: ms.w, h: ms.h, tile: ms.tile, op: ms.op, seed: rng() });
  }

  // (4) Far Horizon Ridge Crown Veil (3 tall gossamer sweeping bands softening far mountain peaks into sky!)
  const farCount = isLow ? 2 : 3;
  for (let i = 0; i < farCount; i++) {
    const t = (i + 0.5) / farCount;
    const ang = -0.92 + t * 1.84;
    const r = 354 + (rng() - 0.5) * 18;
    const x = Math.sin(ang) * r;
    const z = -30.0 - Math.cos(ang) * r;
    const y = 38.0 + t * 14.0;
    const tile = i % 2 === 0 ? 3 : 0;
    spots.push({ x, y, z, w: 208, h: 82, tile, op: 0.60, seed: rng() });
  }

  const geo = new THREE.PlaneGeometry(1, 1);
  const tileIdxs = new Float32Array(spots.length);
  const seeds = new Float32Array(spots.length);
  const opacities = new Float32Array(spots.length);
  const sizes = new Float32Array(spots.length * 2);
  for (let i = 0; i < spots.length; i++) {
    tileIdxs[i] = spots[i].tile;
    seeds[i] = spots[i].seed;
    opacities[i] = spots[i].op;
    sizes[i * 2 + 0] = spots[i].w;
    sizes[i * 2 + 1] = spots[i].h;
  }
  geo.setAttribute("aTileIdx", new THREE.InstancedBufferAttribute(tileIdxs, 1));
  geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));
  geo.setAttribute("aOpacity", new THREE.InstancedBufferAttribute(opacities, 1));
  geo.setAttribute("aSize", new THREE.InstancedBufferAttribute(sizes, 2));

  const mat = createCloudAtlasWispMaterial(atlasMap);
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;

  const dummy = new THREE.Object3D();
  for (let i = 0; i < spots.length; i++) {
    dummy.position.set(spots[i].x, spots[i].y, spots[i].z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  return { mesh, geo, mat };
}

/**
 * Procedural high-detail Suzhou pagoda textures (CanvasTexture, zero extra downloads):
 * - Brick wall: aged ash-grey brick courses, vertical rain streaks & mossy damp base
 * - Slate roof: radial dark barrel tile ribs (小青瓦楞纹) with overlapping rows
 * - Arched niche: dark carved wood arch (券门) + Suzhou lattice window mullions
 */
function createPagodaBrickTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  // Authentic 400-year-old mottled & weathered Suzhou pagoda brick-and-limewash patina!
  ctx.fillStyle = "#b8afa0";
  ctx.fillRect(0, 0, 512, 512);

  let seed = 137;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Faint ancient horizontal brick courses showing beneath worn limewash
  for (let row = 0; row < 28; row++) {
    const y = (row / 28) * 512;
    ctx.fillStyle = row % 2 === 0 ? "rgba(74, 64, 54, 0.18)" : "rgba(92, 82, 70, 0.14)";
    ctx.fillRect(0, y, 512, 2.5);
    const offset = (row % 2) * 24;
    for (let x = offset; x < 512; x += 48) {
      if (rand() < 0.42) {
        const shade = Math.round(92 + rand() * 55);
        ctx.fillStyle = `rgba(${shade}, ${shade - 8}, ${shade - 15}, 0.28)`;
        ctx.fillRect(x + 2, y + 3, 42, 13);
      }
    }
  }

  // Irregular peeling plaster patches & exposed weathered dark umber/grey Ming brick blotches
  for (let i = 0; i < 240; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 14 + rand() * 56;
    const h = 10 + rand() * 34;
    const pick = rand();
    if (pick < 0.42) {
      // Exposed dark aged brick / damp stain patch
      const d = Math.round(62 + rand() * 44);
      ctx.fillStyle = `rgba(${d + 10}, ${d + 2}, ${d - 6}, ${0.26 + rand() * 0.24})`;
    } else if (pick < 0.68) {
      // Damp moss-grey lichen weathering
      ctx.fillStyle = `rgba(${68 + Math.round(rand() * 24)}, ${78 + Math.round(rand() * 24)}, ${64 + Math.round(rand() * 18)}, ${0.22 + rand() * 0.22})`;
    } else {
      // Aged chalky pale limewash remnant
      const d = Math.round(182 + rand() * 34);
      ctx.fillStyle = `rgba(${d}, ${d - 6}, ${d - 16}, 0.30)`;
    }
    ctx.fillRect(x, y, w, h);
  }

  // Vertical rainwater drip streaks cascading down from under every octagonal eave!
  for (let i = 0; i < 68; i++) {
    const sx = rand() * 512;
    const sw = 3 + rand() * 11;
    const sh = 95 + rand() * 290;
    const g = ctx.createLinearGradient(0, 42, 0, 42 + sh);
    g.addColorStop(0.0, `rgba(26, 24, 21, ${0.32 + rand() * 0.26})`);
    g.addColorStop(0.65, `rgba(38, 35, 30, ${0.14 + rand() * 0.14})`);
    g.addColorStop(1.0, "rgba(38, 35, 30, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(sx, 42, sw, sh);
  }

  // Weathered antique muted-ochre / grey-dark-yellow timber horizontal beams & balustrade (老旧灰暗黄木额枋与平座栏)
  ctx.fillStyle = "#594a33";
  ctx.fillRect(0, 0, 512, 50);
  ctx.fillRect(0, 446, 512, 66);
  ctx.fillStyle = "#7c6947";
  ctx.fillRect(0, 50, 512, 20);
  ctx.fillRect(0, 426, 512, 20);
  // Subtle aged wood balustrade rail band along lower gallery of each tier
  ctx.fillStyle = "rgba(116, 98, 66, 0.58)";
  ctx.fillRect(0, 366, 512, 16);
  ctx.fillStyle = "rgba(74, 62, 42, 0.52)";
  ctx.fillRect(0, 382, 512, 44);

  // Weathered vertical antique ochre-grey timber corner pillars (老木立柱)
  const bays = 4;
  const bw = 512 / bays;
  for (let b = 0; b <= bays; b++) {
    const px = b * bw;
    ctx.fillStyle = "#5d4e36";
    ctx.fillRect(px - 15, 0, 30, 512);
    ctx.fillStyle = "#85714c";
    ctx.fillRect(px - 6, 0, 10, 512);
  }

  // Soft recessed wood lattice & bay framing lines in dusty ochre-umber
  ctx.strokeStyle = "rgba(112, 95, 64, 0.58)";
  ctx.lineWidth = 4;
  for (let b = 0; b < bays; b++) {
    const x0 = b * bw + 20;
    const x1 = (b + 1) * bw - 20;
    ctx.strokeRect(x0, 92, x1 - x0, 274);
  }

  // Deep under-eave damp shadow & mossy base rising patina
  const eaveShade = ctx.createLinearGradient(0, 0, 0, 210);
  eaveShade.addColorStop(0, "rgba(22, 20, 17, 0.44)");
  eaveShade.addColorStop(1, "rgba(22, 20, 17, 0)");
  ctx.fillStyle = eaveShade;
  ctx.fillRect(0, 0, 512, 210);

  const baseShade = ctx.createLinearGradient(0, 350, 0, 512);
  baseShade.addColorStop(0, "rgba(38, 44, 34, 0)");
  baseShade.addColorStop(1, "rgba(32, 38, 30, 0.42)");
  ctx.fillStyle = baseShade;
  ctx.fillRect(0, 350, 512, 162);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createPagodaTileTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  // Deep ink-teal dark slate tiles (黛青深灰小青瓦，在雾中轮廓沉稳)
  ctx.fillStyle = "#162022";
  ctx.fillRect(0, 0, 512, 512);

  const ribs = 28;
  const rw = 512 / ribs;
  for (let i = 0; i < ribs; i++) {
    const x = i * rw;
    const grad = ctx.createLinearGradient(x, 0, x + rw, 0);
    grad.addColorStop(0.0, "#0f1517");
    grad.addColorStop(0.32, "#1f2c2f");
    grad.addColorStop(0.56, "#2c3c40");
    grad.addColorStop(0.85, "#162022");
    grad.addColorStop(1.0, "#0c1113");
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, rw + 0.5, 512);
  }

  // Overlapping horizontal tile courses
  const courses = 14;
  const ch = 512 / courses;
  for (let r = 0; r < courses; r++) {
    const y = r * ch;
    ctx.fillStyle = "rgba(8, 12, 13, 0.62)";
    ctx.fillRect(0, y, 512, 3.5);
    ctx.fillStyle = "rgba(96, 122, 126, 0.16)";
    ctx.fillRect(0, y + 3.5, 512, 2);
  }

  // Mottled weathered pale-ash & moss patches across pagoda roof tiles
  let tSeed = 919;
  const tRand = () => {
    tSeed = (tSeed * 16807) % 2147483647;
    return (tSeed - 1) / 2147483646;
  };
  for (let i = 0; i < 110; i++) {
    const px = tRand() * 512;
    const py = tRand() * 512;
    const pw = 10 + tRand() * 36;
    const ph = 8 + tRand() * 26;
    ctx.fillStyle = tRand() < 0.55
      ? `rgba(116, 122, 118, ${0.14 + tRand() * 0.16})`
      : `rgba(48, 60, 46, ${0.16 + tRand() * 0.18})`;
    ctx.fillRect(px, py, pw, ph);
  }

  // Subtle warm-bronze eave drip rim & damp moss patina
  const edge = ctx.createLinearGradient(0, 400, 0, 512);
  edge.addColorStop(0, "rgba(36, 48, 38, 0)");
  edge.addColorStop(1, "rgba(26, 36, 28, 0.54)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 400, 512, 112);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createPagodaDoorTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  // Deep smoked chestnut-umber surround (深暗木门框)
  ctx.fillStyle = "#241814";
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = "#34231c";
  ctx.fillRect(14, 14, 228, 242);

  // Much deeper dark recessed arched doorway (深邃券门洞口)
  const innerGrad = ctx.createLinearGradient(0, 36, 0, 256);
  innerGrad.addColorStop(0, "#070505");
  innerGrad.addColorStop(0.55, "#110c09");
  innerGrad.addColorStop(1, "#060404");
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.moveTo(32, 256);
  ctx.lineTo(32, 110);
  ctx.arc(128, 110, 96, Math.PI, 0, false);
  ctx.lineTo(224, 256);
  ctx.closePath();
  ctx.fill();

  // Subtle dark timber lattice mullions (暗木花窗格栅，保持门洞深邃感)
  ctx.strokeStyle = "rgba(74, 48, 35, 0.58)";
  ctx.lineWidth = 3.5;
  for (let x = 68; x <= 188; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 68);
    ctx.lineTo(x, 248);
    ctx.stroke();
  }
  for (let y = 98; y <= 232; y += 34) {
    ctx.beginPath();
    ctx.moveTo(38, y);
    ctx.lineTo(218, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Authentic 7-Tier Suzhou Octagonal Distant Pagoda (姑苏七层八角古塔 · 黛瓦栗木微暖形制)
 * Flared upturned flying eaves (飞檐翘角), weathered warm timber & ochre bays, dark teal-slate tiles,
 * redwood railings/brackets, stone podium (须弥座), antique bronze spire (古铜塔刹).
 */
function buildUpturnedOctagonRoof(rInner, rOuter, hRoof, curlLift = 0.24) {
  const segs = 8;
  const sub = 2;
  const rings = 3;
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];

  for (let ri = 0; ri < rings; ri++) {
    const t = ri / (rings - 1);
    const rBase = rInner + (rOuter - rInner) * t;
    const yDroop = hRoof * Math.pow(1 - t, 1.55);

    for (let si = 0; si < segs; si++) {
      const a0 = (si / segs) * Math.PI * 2;
      const a1 = ((si + 1) / segs) * Math.PI * 2;
      for (let k = 0; k < sub; k++) {
        const f = k / sub;
        const x0 = Math.cos(a0), z0 = Math.sin(a0);
        const x1 = Math.cos(a1), z1 = Math.sin(a1);
        const px = x0 + (x1 - x0) * f;
        const pz = z0 + (z1 - z0) * f;
        const cornerWeight = Math.pow(1 - Math.sin(f * Math.PI), 1.6);
        const yLift = curlLift * t * t * cornerWeight;
        const rFlare = rBase * (1 + 0.065 * t * t * cornerWeight);
        positions.push(px * rFlare, yDroop + yLift, pz * rFlare);
        uvs.push((si + f) * 1.0, t * 1.0);
        const ao = 0.78 + 0.22 * (1 - t);
        colors.push(ao, ao, ao);
      }
    }
  }

  const ringCount = segs * sub;
  for (let ri = 0; ri < rings - 1; ri++) {
    for (let i = 0; i < ringCount; i++) {
      const ni = (i + 1) % ringCount;
      const a = ri * ringCount + i;
      const b = ri * ringCount + ni;
      const c = (ri + 1) * ringCount + i;
      const d = (ri + 1) * ringCount + ni;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function DistantSuzhouPagoda({ position = [-72, 23.3, -207], scale = 1.24 }) {
  const mats = useMemo(() => {
    const brickTex = createPagodaBrickTexture();
    const tileTex = createPagodaTileTexture();
    const doorTex = createPagodaDoorTexture();

    // Deep antique weathered Suzhou timber-and-brick pagoda (muted grey-dark-ochre wood framing + wet ink eaves!)
    const body = createJiangnanBakedMaterial({
      map: brickTex,
      baseColor: "#6a5f4a",
      uvScale: 1.0,
      wetnessStrength: 0.32,
      aoStrength: 0.64,
      aoFloor: 0.44,
      fogStart: 150.0,
      fogEnd: 460.0,
      fogDensityMul: 0.24,
      fogMax: 0.26
    });
    const eave = createJiangnanBakedMaterial({
      map: tileTex,
      baseColor: "#1b1f20",
      uvScale: 1.0,
      wetnessStrength: 0.22,
      aoStrength: 0.56,
      aoFloor: 0.42,
      fogStart: 150.0,
      fogEnd: 460.0,
      fogDensityMul: 0.22,
      fogMax: 0.24,
      side: THREE.DoubleSide
    });
    const door = createJiangnanBakedMaterial({
      map: doorTex,
      baseColor: "#171311",
      uvScale: 1.0,
      wetnessStrength: 0.14,
      aoStrength: 0.56,
      aoFloor: 0.38,
      fogStart: 150.0,
      fogEnd: 460.0,
      fogDensityMul: 0.20,
      fogMax: 0.22
    });
    const trim = createJiangnanBakedMaterial({
      baseColor: "#524631",
      wetnessStrength: 0.14,
      aoStrength: 0.50,
      aoFloor: 0.46,
      fogStart: 150.0,
      fogEnd: 460.0,
      fogDensityMul: 0.22,
      fogMax: 0.24
    });
    const spire = createJiangnanBakedMaterial({
      baseColor: "#534b3b",
      wetnessStrength: 0.12,
      aoStrength: 0.44,
      aoFloor: 0.52,
      fogStart: 150.0,
      fogEnd: 460.0,
      fogDensityMul: 0.20,
      fogMax: 0.22
    });
    const podium = createJiangnanBakedMaterial({
      map: brickTex,
      baseColor: "#3b3c37",
      uvScale: 2.0,
      wetnessStrength: 0.28,
      aoStrength: 0.52,
      aoFloor: 0.46,
      fogStart: 150.0,
      fogEnd: 460.0,
      fogDensityMul: 0.26,
      fogMax: 0.28
    });
    return { body, eave, door, trim, spire, podium, textures: [brickTex, tileTex, doorTex] };
  }, []);

  useEffect(() => {
    return () => {
      mats.body.dispose();
      mats.eave.dispose();
      mats.door.dispose();
      mats.trim.dispose();
      mats.spire.dispose();
      mats.podium.dispose();
      mats.textures.forEach((t) => t.dispose());
    };
  }, [mats]);

  const ensureColor = (geo, shade = 1.0) => {
    if (!geo.attributes.color) {
      const arr = new Float32Array(geo.attributes.position.count * 3).fill(shade);
      geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
    }
    return geo;
  };

  const parts = useMemo(() => {
    const out = [];

    const baseLower = ensureColor(new THREE.CylinderGeometry(4.0, 5.2, 7.6, 8), 0.90);
    baseLower.translate(0, -3.6, 0);
    out.push({ geo: baseLower, mat: mats.podium });

    const baseUpper = ensureColor(new THREE.CylinderGeometry(3.25, 3.65, 1.05, 8), 0.96);
    baseUpper.translate(0, 0.52, 0);
    out.push({ geo: baseUpper, mat: mats.podium });

    let curY = 1.0;
    const tierCount = 7;
    for (let i = 0; i < tierCount; i++) {
      const t = i / (tierCount - 1);
      const rWall = 2.68 * Math.pow(0.875, i);
      const hWall = 2.85 * Math.pow(0.905, i);
      const rEave = rWall * (1.72 - 0.04 * t);
      const hEave = 0.96 * Math.pow(0.92, i);

      const wGeo = ensureColor(new THREE.CylinderGeometry(rWall * 0.96, rWall, hWall, 8), 0.96);
      wGeo.translate(0, curY + hWall * 0.5, 0);
      out.push({ geo: wGeo, mat: mats.body });

      if (i > 0) {
        const balGeo = ensureColor(new THREE.CylinderGeometry(rWall * 1.14, rWall * 1.08, 0.24, 8), 0.86);
        balGeo.translate(0, curY + 0.12, 0);
        out.push({ geo: balGeo, mat: mats.trim });
      }

      for (let f = 0; f < 8; f++) {
        const ang = (f / 8) * Math.PI * 2 + Math.PI / 8;
        const nDist = rWall * 0.94;
        const nW = rWall * 0.40;
        const nH = hWall * 0.66;
        const niche = ensureColor(new THREE.PlaneGeometry(nW, nH), 0.95);
        niche.rotateY(-ang + Math.PI / 2);
        niche.translate(Math.cos(ang) * nDist, curY + nH * 0.48, Math.sin(ang) * nDist);
        out.push({ geo: niche, mat: mats.door });
      }

      const fascia = ensureColor(new THREE.CylinderGeometry(rWall * 1.18, rWall * 1.02, 0.28, 8), 0.74);
      fascia.translate(0, curY + hWall - 0.12, 0);
      out.push({ geo: fascia, mat: mats.trim });

      const roof = buildUpturnedOctagonRoof(rWall * 0.86, rEave, hEave, 0.36 * Math.pow(0.92, i));
      roof.translate(0, curY + hWall - 0.08, 0);
      out.push({ geo: roof, mat: mats.eave });

      curY += hWall + hEave * 0.52;
    }

    const lotus = ensureColor(new THREE.CylinderGeometry(0.48, 0.90, 0.58, 8), 0.95);
    lotus.translate(0, curY + 0.16, 0);
    out.push({ geo: lotus, mat: mats.spire });

    const spireShaft = ensureColor(new THREE.CylinderGeometry(0.06, 0.19, 4.6, 8), 0.92);
    spireShaft.translate(0, curY + 2.55, 0);
    out.push({ geo: spireShaft, mat: mats.spire });

    [0.95, 1.45, 1.95, 2.45].forEach((dy, idx) => {
      const ring = ensureColor(new THREE.TorusGeometry(0.32 - idx * 0.045, 0.048, 6, 12), 0.94);
      ring.rotateX(Math.PI / 2);
      ring.translate(0, curY + dy, 0);
      out.push({ geo: ring, mat: mats.spire });
    });

    const finialTip = ensureColor(new THREE.SphereGeometry(0.24, 10, 10), 0.96);
    finialTip.translate(0, curY + 4.75, 0);
    out.push({ geo: finialTip, mat: mats.spire });

    return out;
  }, [mats]);

  useEffect(() => {
    return () => {
      parts.forEach((p) => p.geo.dispose());
    };
  }, [parts]);

  return (
    <group position={position} scale={scale} name="DistantSuzhouPagoda">
      {parts.map((p, i) => (
        <mesh key={i} geometry={p.geo} material={p.mat} castShadow={false} receiveShadow={false} />
      ))}
    </group>
  );
}

/**
 * 1-Draw-Call 3D Curved Tapered Grass Tuft Geometry (10 tris per clump — 5 fanning curved blades!)
 * Vertex color encodes height gradient (0 = dark wet soil/moss root, 1 = soft rainy olive-green tip)
 * so the custom sway shader renders crisp physical 3D grass silhouettes along the stone-to-grass border!
 */
function buildGrassTuftGeometry() {
  const positions = [];
  const colors = [];
  const indices = [];
  const blades = [
    { ang: 0.0,  lean: 0.13, h: 0.23, w: 0.036, ox:  0.00, oz:  0.00 },
    { ang: 0.90, lean: 0.16, h: 0.19, w: 0.032, ox:  0.08, oz:  0.04 },
    { ang: 1.82, lean: 0.15, h: 0.27, w: 0.038, ox: -0.04, oz:  0.08 },
    { ang: 2.74, lean: 0.17, h: 0.21, w: 0.034, ox: -0.08, oz:  0.02 },
    { ang: 3.66, lean: 0.18, h: 0.17, w: 0.030, ox: -0.05, oz: -0.07 },
    { ang: 4.58, lean: 0.15, h: 0.25, w: 0.035, ox:  0.04, oz: -0.08 },
    { ang: 5.48, lean: 0.16, h: 0.20, w: 0.032, ox:  0.07, oz: -0.04 }
  ];

  let vOff = 0;
  for (let b = 0; b < blades.length; b++) {
    const bl = blades[b];
    const ca = Math.cos(bl.ang);
    const sa = Math.sin(bl.ang);
    // Perpendicular width axis
    const px = -sa;
    const pz = ca;
    const hw = bl.w * 0.5;
    const midY = bl.h * 0.52;
    const midLean = bl.lean * 0.38;

    // 5 verts per tapered curved blade (2 base, 2 mid, 1 tip) = 3 tris
    positions.push(
      bl.ox - px * hw, 0.0, bl.oz - pz * hw,
      bl.ox + px * hw, 0.0, bl.oz + pz * hw,
      bl.ox + ca * midLean - px * hw * 0.65, midY, bl.oz + sa * midLean - pz * hw * 0.65,
      bl.ox + ca * midLean + px * hw * 0.65, midY, bl.oz + sa * midLean + pz * hw * 0.65,
      bl.ox + ca * bl.lean, bl.h, bl.oz + sa * bl.lean
    );
    colors.push(
      0.0, 0.0, 0.0,
      0.0, 0.0, 0.0,
      0.55, 0.55, 0.55,
      0.55, 0.55, 0.55,
      1.0, 1.0, 1.0
    );
    indices.push(
      vOff + 0, vOff + 1, vOff + 2,
      vOff + 1, vOff + 3, vOff + 2,
      vOff + 2, vOff + 3, vOff + 4
    );
    vOff += 5;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createGrassTuftMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uRootColor: { value: new THREE.Color("#101812") },
      uTipColor: { value: new THREE.Color("#233222") },
      uDryTipColor: { value: new THREE.Color("#313c2b") },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor }
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      attribute float aSeed;
      uniform float uTime;
      varying float vH;
      varying float vSeed;
      varying vec3 vWorldPos;

      void main() {
        vH = color.r;
        vSeed = aSeed;
        vec3 pos = position;
        vec4 wp0 = modelMatrix * instanceMatrix * vec4(pos, 1.0);
        float sway = sin(uTime * 1.45 + wp0.x * 0.45 + wp0.z * 0.35 + aSeed * 6.283) * 0.065 * vH * vH;
        wp0.x += sway;
        wp0.z += sway * 0.55;
        vWorldPos = wp0.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp0;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uRootColor;
      uniform vec3 uTipColor;
      uniform vec3 uDryTipColor;
      uniform vec3 uFogColor;
      varying float vH;
      varying float vSeed;
      varying vec3 vWorldPos;

      ${JIANGNAN_HEIGHT_FOG_GLSL}
      void main() {
        vec3 tip = mix(uTipColor, uDryTipColor, smoothstep(0.55, 0.98, vSeed) * 0.65);
        vec3 col = mix(uRootColor, tip, pow(vH, 0.78));
        col *= mix(0.84, 1.12, fract(vSeed * 7.13));

        float fgClear = smoothstep(50.0, 102.0, distance(cameraPosition, vWorldPos));
        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.04) * fgClear;
        col = mix(col, uFogColor, fogAmt);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

function buildGrassBorderInstancedMesh(quality, mat) {
  const isLow = quality === "low";
  const geo = buildGrassTuftGeometry();
  const spots = [];
  let s = 20261221 >>> 0;
  const rng = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // Helper to spawn an organic cluster (1 primary tuft + satellite tufts) for lush natural meadow density
  const pushCluster = (cx, cy, cz, baseScale, subCount, spread, xzBoost = 1.0) => {
    spots.push({
      x: cx,
      y: cy,
      z: cz,
      rotY: rng() * Math.PI * 2,
      sx: baseScale * xzBoost,
      sy: baseScale * (0.85 + rng() * 0.50),
      sz: baseScale * xzBoost,
      seed: rng()
    });
    for (let k = 0; k < subCount; k++) {
      const ang = rng() * Math.PI * 2;
      const rad = (0.28 + rng() * 0.72) * spread;
      const sx = cx + Math.cos(ang) * rad;
      const sz = cz + Math.sin(ang) * rad;
      const sc = baseScale * (0.62 + rng() * 0.42);
      spots.push({
        x: sx,
        y: cy,
        z: sz,
        rotY: rng() * Math.PI * 2,
        sx: sc * xzBoost,
        sy: sc * (0.78 + rng() * 0.48),
        sz: sc * xzBoost,
        seed: rng()
      });
    }
  };

  // 1. Front meadow & stone-to-grass transition edge (pulled back to z = 54..79m so 两仪亭 stone plaza stays crisp!)
  const frontClusters = isLow ? 115 : 255;
  for (let i = 0; i < frontClusters; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const u = rng();
    const z = u < 0.50 ? 54.5 + rng() * 11.5 : 66.0 + rng() * 19.0;
    const d = 0.85 + Math.pow(rng(), 0.85) * 26.0;
    if (z < 58.0 && d < 12.0 && rng() < 0.65) continue;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 0.78 + rng() * 0.72;
    const subs = z > 62.0 ? (isLow ? 2 : 3) : (isLow ? 1 : 2);
    pushCluster(x, TOWN_GROUND_Y - 0.02, z, sc, subs, 0.85);
  }

  // 1B. Southern canal-mouth levee bank dark wet reed/grass clusters (z = 56..86m hugging straight embankments!)
  const leveeClusters = isLow ? 34 : 76;
  for (let i = 0; i < leveeClusters; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 56.5 + rng() * 30.0;
    const d = 0.65 + Math.pow(rng(), 1.35) * 6.8;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 1.05 + rng() * 0.95;
    pushCluster(x, getBankGroundHeight(x, z) - 0.03, z, sc, isLow ? 2 : 3, 1.15, 1.18);
  }

  // 2. Outer lateral town edge grass fringe (d = 44..60m along both banks where paving meets meadow)
  const edgeClusters = isLow ? 75 : 180;
  for (let i = 0; i < edgeClusters; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 56.0 - rng() * 150.0;
    const d = 44.0 + rng() * 16.0;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 1.05 + rng() * 1.05;
    pushCluster(x, getBankGroundHeight(x, z) - 0.02, z, sc, isLow ? 1 : 2, 1.15);
  }

  // 3. Lush 3D meadow grass clumps across both outer flanks (d = 56..145m, still 0 extra draw calls!)
  const meadowClusters = isLow ? 150 : 420;
  for (let i = 0; i < meadowClusters; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 95.0 - rng() * 255.0;
    const d = 56.0 + Math.pow(rng(), 0.82) * 90.0;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 1.60 + rng() * 1.80;
    pushCluster(x, getBankGroundHeight(x, z) - 0.04, z, sc, isLow ? 1 : 3, 1.85, 1.25);
  }

  const seeds = new Float32Array(spots.length);
  for (let i = 0; i < spots.length; i++) seeds[i] = spots[i].seed;
  geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 1));

  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;

  const dummy = new THREE.Object3D();
  for (let i = 0; i < spots.length; i++) {
    const p = spots[i];
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.rotY, 0);
    dummy.scale.set(p.sx, p.sy, p.sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  return { mesh, geo };
}

export default function TaihuHills({ quality }) {
  const { gl, scene } = useThree();

  const roadTex = useTexture({
    street: "assets/textures/jiangnan/bluestone_street_albedo.webp",
    cobble: "assets/textures/jiangnan/jiangnan_cobble_albedo.webp",
    grass: "assets/textures/jiangnan/jiangnan_grass_albedo.webp",
    map: "assets/textures/jiangnan/bluestone_road_albedo.webp",
    normalMap: "assets/textures/jiangnan/bluestone_road_normal.webp",
    roughnessMap: "assets/textures/jiangnan/bluestone_road_rough.webp",
    skyMap: "assets/textures/jiangnan/rainy_sky_panorama.webp",
    basinHeight: "assets/textures/jiangnan/taihu_basin_height.webp",
    basinNormal: "assets/textures/jiangnan/taihu_basin_normal.webp",
    basinCanopy: "assets/textures/jiangnan/taihu_basin_canopy.webp",
    cloudAtlas: "assets/textures/jiangnan/cloud_wisps_atlas.webp",
    forestSlope: "assets/textures/jiangnan/mountain_forest_slope.webp",
    riceMap: "assets/textures/jiangnan/jiangnan_rice_only.webp",
    pondMap: "assets/textures/jiangnan/jiangnan_pond_only.webp",
    pondMask: "assets/textures/jiangnan/jiangnan_pond_mask.webp"
  });

  // Configure Layer 1 sky, Layer 2 basin maps, Layer 4 cloud atlas & bake lightweight PMREM scene.environment!
  useMemo(() => {
    roadTex.skyMap.colorSpace = THREE.SRGBColorSpace;
    roadTex.skyMap.mapping = THREE.EquirectangularReflectionMapping;
    roadTex.skyMap.wrapS = THREE.RepeatWrapping;
    roadTex.skyMap.wrapT = THREE.ClampToEdgeWrapping;
    roadTex.skyMap.generateMipmaps = false;
    roadTex.skyMap.minFilter = THREE.LinearFilter;
    roadTex.skyMap.magFilter = THREE.LinearFilter;
    roadTex.skyMap.needsUpdate = true;

    roadTex.basinHeight.colorSpace = THREE.NoColorSpace;
    roadTex.basinHeight.wrapS = THREE.ClampToEdgeWrapping;
    roadTex.basinHeight.wrapT = THREE.ClampToEdgeWrapping;
    roadTex.basinHeight.generateMipmaps = false;
    roadTex.basinHeight.minFilter = THREE.LinearFilter;
    roadTex.basinHeight.magFilter = THREE.LinearFilter;
    roadTex.basinHeight.needsUpdate = true;

    roadTex.basinNormal.colorSpace = THREE.NoColorSpace;
    roadTex.basinNormal.wrapS = THREE.ClampToEdgeWrapping;
    roadTex.basinNormal.wrapT = THREE.ClampToEdgeWrapping;
    roadTex.basinNormal.anisotropy = 4;
    roadTex.basinNormal.needsUpdate = true;

    roadTex.basinCanopy.colorSpace = THREE.SRGBColorSpace;
    roadTex.basinCanopy.wrapS = THREE.ClampToEdgeWrapping;
    roadTex.basinCanopy.wrapT = THREE.ClampToEdgeWrapping;
    roadTex.basinCanopy.anisotropy = 4;
    roadTex.basinCanopy.needsUpdate = true;

    roadTex.cloudAtlas.colorSpace = THREE.SRGBColorSpace;
    roadTex.cloudAtlas.wrapS = THREE.ClampToEdgeWrapping;
    roadTex.cloudAtlas.wrapT = THREE.ClampToEdgeWrapping;
    roadTex.cloudAtlas.needsUpdate = true;

    roadTex.forestSlope.colorSpace = THREE.SRGBColorSpace;
    roadTex.forestSlope.wrapS = THREE.RepeatWrapping;
    roadTex.forestSlope.wrapT = THREE.RepeatWrapping;
    roadTex.forestSlope.anisotropy = 4;
    roadTex.forestSlope.needsUpdate = true;

    [roadTex.riceMap, roadTex.pondMap].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.needsUpdate = true;
    });
    roadTex.pondMask.colorSpace = THREE.NoColorSpace;
    roadTex.pondMask.wrapS = THREE.RepeatWrapping;
    roadTex.pondMask.wrapT = THREE.RepeatWrapping;
    roadTex.pondMask.anisotropy = 4;
    roadTex.pondMask.needsUpdate = true;
  }, [roadTex]);

  useEffect(() => {
    if (!gl || !scene || !roadTex.skyMap) return undefined;
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(roadTex.skyMap);
    const prevEnv = scene.environment;
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.92;
    pmrem.dispose();
    return () => {
      if (scene.environment === envRT.texture) {
        scene.environment = prevEnv || null;
      }
      envRT.dispose();
    };
  }, [gl, scene, roadTex.skyMap]);

  const skyMat = useMemo(() => createXuanSkyMaterial(roadTex.skyMap), [roadTex.skyMap]);
  useEffect(() => () => skyMat.dispose(), [skyMat]);

  const grassTuftMat = useMemo(() => createGrassTuftMaterial(), []);
  const grassBorder = useMemo(() => buildGrassBorderInstancedMesh(quality, grassTuftMat), [quality, grassTuftMat]);

  const bankGeos = useMemo(() => ({
    west: buildSolidBluestoneBankGeometry(-1),
    east: buildSolidBluestoneBankGeometry(1),
    curbWest: buildQuayCopingCurbGeometry(-1),
    curbEast: buildQuayCopingCurbGeometry(1),
    sideGroundCollar: buildSideCanalGroundCollarGeometry(),
    sideQuaysAndBridges: buildSideCanalQuaysAndBridges()
  }), []);

  /**
   * Enlarged-Scale Stochastic-Tiled Wet Bluestone Material (0.55x density = 5.8m/tile):
   *  - Fixed roughness: 0.82 (micro-damp matte, ZERO white glare)
   *  - 4-cell Stochastic Tiling (random UV offset + 180° flip blending) breaks ALL tiling repetition
   *  - 15m-25m world-coordinate macro FBM drives organic brightness & dry/wet color shift
   *  - Softened dark-seam contrast & visual recession so ground quietly supports white walls & dark roofs
   */
  const bankMat = useMemo(() => {
    [roadTex.street, roadTex.cobble, roadTex.grass, roadTex.map, roadTex.normalMap, roadTex.roughnessMap].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.needsUpdate = true;
    });
    roadTex.street.colorSpace = THREE.SRGBColorSpace;
    roadTex.cobble.colorSpace = THREE.SRGBColorSpace;
    roadTex.grass.colorSpace = THREE.SRGBColorSpace;
    roadTex.map.colorSpace = THREE.SRGBColorSpace;

    const mat = new THREE.MeshPhysicalMaterial({
      map: roadTex.street,
      roughness: 0.68,
      metalness: 0.0,
      clearcoat: 0.03,
      clearcoatRoughness: 0.58,
      envMapIntensity: 0.34,
      fog: false,
      transparent: false,
      depthWrite: true,
      side: THREE.DoubleSide
    });

    mat.customProgramCacheKey = () => "suzhou-3layer-rice-pond-zoned-v25";
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uRoadFogColor = { value: JIANGNAN_PALETTE.fogColor };
      shader.uniforms.uCobbleMap = { value: roadTex.cobble };
      shader.uniforms.uGrassMap = { value: roadTex.grass };
      shader.uniforms.uRiceMap = { value: roadTex.riceMap };
      shader.uniforms.uPondMap = { value: roadTex.pondMap };
      shader.uniforms.uPondMask = { value: roadTex.pondMask };

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          /* glsl */ `
          #include <common>
          attribute float aBankDist;
          attribute float aCreekEdge;
          varying vec3 vRoadWorldPos;
          varying vec3 vRoadWorldNorm;
          varying float vBankDist;
          varying float vCreekEdge;
          `
        )
        .replace(
          "#include <worldpos_vertex>",
          /* glsl */ `
          #include <worldpos_vertex>
          vec4 rwp = modelMatrix * vec4(transformed, 1.0);
          vRoadWorldPos = rwp.xyz;
          vRoadWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          vBankDist = aBankDist;
          vCreekEdge = aCreekEdge;
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          /* glsl */ `
          #include <common>
          uniform vec3 uRoadFogColor;
          uniform sampler2D uCobbleMap;
          uniform sampler2D uGrassMap;
          uniform sampler2D uRiceMap;
          uniform sampler2D uPondMap;
          uniform sampler2D uPondMask;
          varying vec3 vRoadWorldPos;
          varying vec3 vRoadWorldNorm;
          varying float vBankDist;
          varying float vCreekEdge;

          float rHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          vec2 rHash2(vec2 p) {
            return vec2(
              fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453),
              fract(sin(dot(p, vec2(269.5, 183.3))) * 43758.5453)
            );
          }
          float rNoise(vec2 p) {
            vec2 i = floor(p); vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(rHash(i), rHash(i + vec2(1.0, 0.0)), f.x),
              mix(rHash(i + vec2(0.0, 1.0)), rHash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          // Fast 2-octave macro FBM (33% fewer fragment noise ops per ground pixel!)
          float rFbm(vec2 p) {
            return rNoise(p) * 0.66 + rNoise(p * 2.04 + vec2(13.1, 7.7)) * 0.34;
          }

          // Stochastic Tiling: 4-cell random UV offset + 180° flip smooth blending (eliminates ALL repeat cycles!)
          vec3 sampleStochastic(sampler2D tex, vec2 uv) {
            vec2 i = floor(uv);
            vec2 f = fract(uv);
            vec2 w = f * f * (3.0 - 2.0 * f);

            vec2 o00 = rHash2(i + vec2(0.0, 0.0));
            vec2 o10 = rHash2(i + vec2(1.0, 0.0));
            vec2 o01 = rHash2(i + vec2(0.0, 1.0));
            vec2 o11 = rHash2(i + vec2(1.0, 1.0));

            // Random 0° or 180° flip per cell so stone courses stay naturally parallel to canal street!
            vec2 s00 = step(0.5, o00) * 2.0 - 1.0;
            vec2 s10 = step(0.5, o10) * 2.0 - 1.0;
            vec2 s01 = step(0.5, o01) * 2.0 - 1.0;
            vec2 s11 = step(0.5, o11) * 2.0 - 1.0;

            vec2 ddx = dFdx(uv);
            vec2 ddy = dFdy(uv);

            vec3 c00 = textureGrad(tex, uv * s00 + o00, ddx * s00, ddy * s00).rgb;
            vec3 c10 = textureGrad(tex, uv * s10 + o10, ddx * s10, ddy * s10).rgb;
            vec3 c01 = textureGrad(tex, uv * s01 + o01, ddx * s01, ddy * s01).rgb;
            vec3 c11 = textureGrad(tex, uv * s11 + o11, ddx * s11, ddy * s11).rgb;

            return mix(mix(c00, c10, w.x), mix(c01, c11, w.x), w.y);
          }
          ${JIANGNAN_HEIGHT_FOG_GLSL}
          `
        )
        .replace(
          "#include <map_fragment>",
          /* glsl */ `
          float isWall = 1.0 - smoothstep(0.45, 0.78, abs(vRoadWorldNorm.y));
          // Enlarged 5.8m x 5.8m scale (~0.55x previous density) so each carved stone matches real human/building scale!
          vec2 uvFlat = vec2(vRoadWorldPos.x / 5.8, vRoadWorldPos.z / 5.8);
          vec2 uvWall = vec2(vRoadWorldPos.z / 4.2, vRoadWorldPos.y / 2.6);
          vec3 flatStoch = sampleStochastic(map, uvFlat);
          vec3 wallSample = texture2D(map, uvWall).rgb;
          vec3 stoneTex = mix(flatStoch, wallSample, isWall);

          // Lower contrast & create visual recession (soften harsh dark joints so ground supports white walls!)
          float rawStoneLum = dot(flatStoch, vec3(0.299, 0.587, 0.114));
          // Height proxy from bluestone albedo: dark recessed mortar cracks = 0.0, raised stone slab tops = 1.0!
          float stoneHeight = smoothstep(0.032, 0.22, rawStoneLum);

          float stoneLum = dot(stoneTex, vec3(0.299, 0.587, 0.114));
          stoneTex = mix(stoneTex, vec3(stoneLum), 0.18);
          // Deeper rain-damp bluestone base (strip dry dusty grey, preserve calm slate-ink patina)
          // Mid-dark blue-grey wet bluestone (never <15% dead charcoal black!) so clearcoat & roughness gleam cleanly
          stoneTex = mix(vec3(0.11, 0.135, 0.145), stoneTex, 0.76) * 0.96;

          // 15m-25m world-coordinate macro FBM for organic wet patina & thin rainwater puddle basins
          float macroLum = rFbm(vRoadWorldPos.xz * 0.048);
          float macroWet = rFbm(vRoadWorldPos.xz * 0.066 + vec2(9.2, 4.1));
          float puddleField = rFbm(vRoadWorldPos.xz * 0.095 + vec2(3.4, 11.8));
          vec3 dryWetTint = mix(vec3(0.92, 0.96, 0.97), vec3(0.66, 0.74, 0.75), smoothstep(0.28, 0.72, macroWet));
          stoneTex *= mix(0.74, 1.02, macroLum) * dryWetTint;

          // Natural waterside 0..1.35m edge & quay wall darkening
          float shoreDamp = (1.0 - smoothstep(0.0, 1.35 + (macroWet - 0.5) * 0.4, vBankDist)) * 0.38;
          float wallDamp = (1.0 - smoothstep(-0.15, 0.88, vRoadWorldPos.y)) * 0.50 * isWall;
          stoneTex *= (1.0 - clamp(max(shoreDamp, wallDamp), 0.0, 0.58));

          // Organic 3-layer ground zones:
          //   Layer 1: Neat town bluestone paving (street)
          //   Layer 2: Broken weathered river cobbles/gravel & moss near houses & riverbanks (cobble)
          //   Layer 3: Pure rain-wet wild Jiangnan grass meadow (grass)
          float edgeNoise = (rFbm(vRoadWorldPos.xz * 0.14) - 0.5) * 4.6;
          float clumpNoise = rFbm(vRoadWorldPos.xz * 0.42 + vec2(5.4, 2.9));

          // 3-stage ground hierarchy: Building Bluestone -> Big-Tree Grass Belt -> Rice Paddies & Fish Ponds
          float cobbleNear  = smoothstep(52.0, 62.0, vRoadWorldPos.z + edgeNoise * 1.15);
          float cobbleLat   = smoothstep(38.0, 46.0, vBankDist + edgeNoise);
          float cobbleFar   = 1.0 - smoothstep(-76.0, -66.0, vRoadWorldPos.z + edgeNoise);
          float cobbleRiver = (1.0 - smoothstep(0.15, 1.35, vBankDist + (clumpNoise - 0.5) * 0.7)) * 0.62;
          float cobbleZone  = clamp(max(max(cobbleNear, cobbleLat), max(cobbleFar, cobbleRiver)), 0.0, 1.0);

          float grassLat  = smoothstep(43.0, 53.0, vBankDist + edgeNoise);
          float grassFar  = 1.0 - smoothstep(-84.0, -72.0, vRoadWorldPos.z + edgeNoise);
          float grassNear = smoothstep(60.0, 72.0, vRoadWorldPos.z + edgeNoise * 1.25);
          float grassZone = clamp(max(grassLat, max(grassFar, grassNear)), 0.0, 1.0);

          // Subtle moss tucked inside damp bluestone joints so front plaza reads organically aged
          float stoneSeamMoss = (1.0 - smoothstep(0.06, 0.28, stoneHeight)) * smoothstep(0.42, 0.78, clumpNoise) * (1.0 - isWall);
          stoneTex = mix(stoneTex, vec3(0.065, 0.095, 0.062), stoneSeamMoss * 0.42);

          // Sample Layer 2 (broken river cobbles & moss) and Layer 3 (pure wild grass) with Stochastic Tiling
          vec3 cobbleRaw = sampleStochastic(uCobbleMap, vRoadWorldPos.xz / 4.6);
          float cobbleLum = dot(cobbleRaw, vec3(0.299, 0.587, 0.114));
          float cobbleHeight = smoothstep(0.035, 0.24, cobbleLum);
          vec3 cobbleTex = cobbleRaw * mix(0.76, 1.08, macroLum) * dryWetTint;
          cobbleTex *= (1.0 - clamp(shoreDamp * 0.85, 0.0, 0.45));

          // Multi-scale lush sunlit Jiangnan spring meadow (crisp at eye-level AND rich grassy grain from high aerial view!)
          float gDist = distance(cameraPosition, vRoadWorldPos);
          vec3 gTexFine = sampleStochastic(uGrassMap, vRoadWorldPos.xz / 5.4);
          vec3 gTexMid = texture2D(uGrassMap, vRoadWorldPos.xz / 21.0 + vec2(3.1, 7.4)).rgb;
          vec3 gTexFar = texture2D(uGrassMap, vRoadWorldPos.xz / 58.0 + vec2(11.2, 2.8)).rgb;
          float gAerial = smoothstep(32.0, 140.0, gDist);
          vec3 grassSample = mix(gTexFine, gTexMid * 0.62 + gTexFar * 0.38, gAerial * 0.72);
          float gGrain = dot(grassSample, vec3(0.299, 0.587, 0.114));
          float meadowSwale = rFbm(vRoadWorldPos.xz * 0.022 + vec2(4.3, 1.7));
          float meadowPatch = rFbm(vRoadWorldPos.xz * 0.085 + vec2(12.6, 8.9));
          float meadowTuft = rNoise(vRoadWorldPos.xz * 0.34 + vec2(2.1, 6.4));
          // Rain-soaked heavy Jiangnan meadow (deepened ~38-40% so overcast ground is clearly darker & richer than sky/roofs!)
          float meadowClump = rFbm(vRoadWorldPos.xz * 0.20 + vec2(7.3, 3.8));
          float beltT = clamp((vBankDist - 42.0) / 34.0, 0.0, 1.0); // 0 near stone edge -> 1 near outer rice paddies
          vec3 gDeep  = vec3(0.026, 0.048, 0.028); // deep rain-soaked moss under eaves & trees
          vec3 gLush  = vec3(0.050, 0.082, 0.046); // rich wet dark Jiangnan grass
          vec3 gSun   = vec3(0.078, 0.108, 0.062); // muted damp olive-moss variation (NO bright lime wash!)
          vec3 gEarth = vec3(0.080, 0.074, 0.052); // wet dark loam / damp sedge pockets
          vec3 gReed  = vec3(0.058, 0.080, 0.064); // dark humid reed-slate transitioning into outer paddies

          vec3 meadowCol = mix(gDeep, gLush, smoothstep(0.18, 0.70, meadowSwale * 0.65 + meadowClump * 0.35));
          // Organic sunlit spring-green patches visible both up-close and from aerial overview
          float sunPatch = smoothstep(0.36, 0.80, meadowPatch * 0.62 + macroLum * 0.38);
          meadowCol = mix(meadowCol, gSun, sunPatch * 0.72);
          // Warm damp earth / dry thatch pockets near stone edges & drier mounds
          float earthMask = smoothstep(0.60, 0.88, meadowClump * 0.58 + (1.0 - macroWet) * 0.42);
          meadowCol = mix(meadowCol, gEarth, earthMask * mix(0.42, 0.24, beltT));
          // Natural radial gradient toward outer paddies (warmer mossy inner edge -> mistier reed outer rim)
          meadowCol = mix(meadowCol, gReed, smoothstep(0.55, 1.0, beltT) * 0.48);

          // Crisp multi-scale blade & clump contrast (stays textured even in high aerial view!)
          float grainMod = clamp(0.68 + (gGrain - 0.16) * 2.4 + (meadowClump - 0.5) * 0.42 + (meadowTuft - 0.5) * 0.30, 0.56, 1.46);
          vec3 grassTex = meadowCol * grainMod;

          // Dappled tree-canopy shade (organic patches instead of a flat dark grey-green band!)
          float canopyDapple = smoothstep(0.32, 0.76, rFbm(vRoadWorldPos.xz * 0.13 + vec2(1.9, 6.2)));
          float beltShade = smoothstep(46.0, 56.0, vBankDist) * (1.0 - smoothstep(68.0, 84.0, vBankDist)) * (0.08 + 0.18 * canopyDapple);
          grassTex *= (1.0 - beltShade) * (1.0 - shoreDamp * 0.38);

          // STEP A: Height-Lerp Layer 1 (Bluestone) -> Layer 2 (Broken River Cobble / Gravel + Moss)
          float cobbleAdv = cobbleZone * 1.18 + (clumpNoise - 0.5) * 0.36;
          float cobbleMask = smoothstep(stoneHeight - 0.16, stoneHeight + 0.14, cobbleAdv) * (1.0 - isWall * 0.82);
          vec3 stoneOrCobble = mix(stoneTex, cobbleTex, cobbleMask);
          float combinedStoneH = mix(stoneHeight, cobbleHeight, cobbleMask);

          // STEP B: Height-Lerp Crack-First Layer 2 (Cobble) -> Layer 3 (Pure Wild Grass Meadow!)
          float crackCreep = smoothstep(0.02, 0.45, grassZone) * (1.0 - smoothstep(0.05, 0.42, combinedStoneH));
          float grassAdvance = grassZone * 1.24 + (clumpNoise - 0.5) * 0.42;
          float heightMask = smoothstep(combinedStoneH - 0.15, combinedStoneH + 0.11, grassAdvance);
          float finalGrassMask = clamp(max(heightMask, crackCreep * 0.90), 0.0, 1.0) * (1.0 - isWall * 0.90);

          // Subtle damp-earth contact shadow rim where grass hugs raised cobble/flagstone edges
          float edgeRim = heightMask * (1.0 - heightMask) * 4.0;
          stoneOrCobble *= (1.0 - edgeRim * 0.24);

          // Thin world-space rainwater puddles strictly on flat bluestone/cobble (never on vertical walls or grass!)
          float puddleMask = smoothstep(0.56, 0.72, puddleField) * (1.0 - finalGrassMask) * (1.0 - isWall);
          stoneOrCobble = mix(stoneOrCobble, stoneOrCobble * vec3(0.74, 0.78, 0.80), puddleMask * 0.75);

          vec3 townGround = mix(stoneOrCobble, grassTex, finalGrassMask);
          // Concentric Jiangnan rural zoning:
          //   Ring 1 (d = 52..68m):   Village-edge tree belt on damp mossy ground
          //   Ring 2 (d = 68..122m):  Mid-ring flooded rice paddies (江南稻田)
          //   Ring 3 (d = 122..210m): Outer-ring earthen fish ponds reflecting overcast sky (外围鱼塘)
          float zoneJitter = (rFbm(vRoadWorldPos.xz * 0.012 + vec2(2.7, 5.1)) - 0.5) * 12.0;
          float dZoned = vBankDist + zoneJitter;
          // Preserve a 20m+ Big-Tree Grass Belt (43..68m) before transitioning organically into Rice Paddies -> Fish Ponds!
          float lateralPaddy = smoothstep(66.0, 82.0, dZoned);
          float northSouthPaddy = max(smoothstep(74.0, 90.0, vRoadWorldPos.z + zoneJitter * 0.5), smoothstep(-96.0, -112.0, vRoadWorldPos.z + zoneJitter * 0.5));
          float outerRuralMask = max(lateralPaddy, northSouthPaddy) * (1.0 - isWall * 0.92);
          float pondRingMask = smoothstep(118.0, 146.0, dZoned);

          // Sample seamless aerial rice paddies -> darkened 38-42% into wet deep moss-green & dark damp mud-slate!
          vec2 rUv = vRoadWorldPos.xz / 48.0;
          vec3 riceRaw = texture2D(uRiceMap, rUv).rgb;
          float riceLum = dot(riceRaw, vec3(0.299, 0.587, 0.114));
          vec3 riceCol = mix(riceRaw, vec3(riceLum), 0.18) * vec3(0.54, 0.61, 0.54);

          // Sample seamless aerial fish ponds -> darkened 38-42% with ZERO chalky white diffuse wash!
          vec2 pUvA = vRoadWorldPos.xz / 58.0;
          vec2 pUvB = vec2(vRoadWorldPos.z, -vRoadWorldPos.x) / 72.0 + vec2(0.41, 0.19);
          float pBlend = smoothstep(0.32, 0.68, rFbm(vRoadWorldPos.xz * 0.009 + vec2(6.2, 1.4))) * 0.42;
          vec3 pondRaw = mix(texture2D(uPondMap, pUvA).rgb, texture2D(uPondMap, pUvB).rgb, pBlend);
          float pondLum = dot(pondRaw, vec3(0.299, 0.587, 0.114));
          vec3 pondCol = mix(pondRaw, vec3(pondLum), 0.20) * vec3(0.52, 0.58, 0.58);
          float pondWater = mix(texture2D(uPondMask, pUvA).r, texture2D(uPondMask, pUvB).r, pBlend);

          // Restrained dark wet-slate pond shimmer (keeps overcast water darker than sky & roofs!)
          pondCol = mix(pondCol * 0.90, pondCol * vec3(0.88, 0.96, 1.00), pondWater * 0.46);

          vec3 ruralCol = mix(riceCol, pondCol, pondRingMask);
          float paddyWaterMask = mix(0.14, pondWater, pondRingMask);
          float paddyZone = outerRuralMask;

          // Organic wet mossy earthen paddy-dike rim along outer side-canal banks (土坡田埂自然咬合深色水田!)
          float dikeNoise = (rFbm(vRoadWorldPos.xz * 0.32 + vec2(4.1, 8.7)) - 0.5) * 0.30;
          float ruralCreekMask = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.05, 0.72, vCreekEdge + dikeNoise));
          float waterlineMud = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.0, 0.24, vCreekEdge + dikeNoise * 0.45));
          vec3 dikeBase = mix(ruralCol * vec3(0.76, 0.82, 0.74), vec3(0.072, 0.095, 0.076), 0.38);
          vec3 wetMudRim = mix(ruralCol * vec3(0.62, 0.68, 0.65), vec3(0.055, 0.074, 0.068), 0.46);
          vec3 ruralWithDike = mix(ruralCol, dikeBase, ruralCreekMask * 0.72);
          ruralWithDike = mix(ruralWithDike, wetMudRim, waterlineMud * 0.65);

          diffuseColor.rgb = mix(townGround, ruralWithDike, outerRuralMask);
          `
        )
        .replace(
          "#include <roughnessmap_fragment>",
          /* glsl */ `
          #include <roughnessmap_fragment>
          // Damp matte stone patina (0.56-0.70) with soft thin puddle basins (0.20-0.32); matte wet grass (0.90)
          float stoneRough = mix(0.54, 0.70, macroLum);
          float puddleRough = mix(0.20, 0.32, clamp(macroWet, 0.0, 1.0));
          float wetStoneRough = mix(stoneRough, puddleRough, puddleMask);
          float townRough = mix(wetStoneRough, 0.90, clamp(finalGrassMask + isWall * 0.5, 0.0, 1.0));
          float paddyRough = mix(0.88, 0.14, paddyWaterMask);
          paddyRough = mix(paddyRough, 0.82, ruralCreekMask * 0.65);
          paddyRough = mix(paddyRough, 0.24, waterlineMud * 0.78);
          roughnessFactor = mix(townRough, paddyRough, paddyZone);
          `
        )
        .replace(
          "#include <tonemapping_fragment>",
          /* glsl */ `
          float camDistRoad = distance(cameraPosition, vRoadWorldPos);
          // Strict foreground 50m anti-washout protection: NEVER let fog wash out near-camera paddies or grass!
          float fgClearRoad = smoothstep(50.0, 105.0, camDistRoad);
          float southFgCut = 1.0 - smoothstep(28.0, 68.0, vRoadWorldPos.z);

          float rHeightFog = computeJiangnanHeightFog(vRoadWorldPos, cameraPosition, 1.02);
          float camHighRoad = smoothstep(20.0, 56.0, cameraPosition.y);
          // Organic domain-warped paddy-to-foothill transition + retained ~42% low seam mist behind & beside town!
          float radRaw = length(vRoadWorldPos.xz - vec2(0.0, -30.0));
          float seamWarp = (rFbm(vRoadWorldPos.xz * 0.014 + vec2(3.1, 7.4)) - 0.5) * 44.0;
          float radWarped = radRaw + seamWarp;
          float foothillSkirt = smoothstep(116.0, 178.0, radWarped);
          vec3 foothillMatch = vec3(0.095, 0.122, 0.108);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, foothillMatch, foothillSkirt * 0.62);

          // Soft broken ink-wash mist over distant foothill junction ring ONLY (attenuated in southern foreground!)
          float junctionMist = smoothstep(118.0, 158.0, radWarped) * (1.0 - smoothstep(176.0, 238.0, radWarped))
                             * (0.55 + 0.45 * rFbm(vRoadWorldPos.xz * 0.024 + vec2(1.4, 8.2)))
                             * mix(0.46, 0.38, camHighRoad) * (0.15 + 0.85 * southFgCut);

          float rOuter = smoothstep(165.0, 315.0, vBankDist) * mix(0.58, 0.38, camHighRoad);
          float rFarZ = (1.0 - smoothstep(-245.0, -142.0, vRoadWorldPos.z)) * mix(0.66, 0.42, camHighRoad);
          float rNearZ = smoothstep(188.0, 315.0, vRoadWorldPos.z) * mix(0.44, 0.26, camHighRoad);
          float fogFinal = clamp(max(max(rHeightFog, junctionMist), max(rOuter, max(rFarZ, rNearZ))), 0.0, 0.74) * fgClearRoad;
          float rLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(rLum), fogFinal * 0.24);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uRoadFogColor, fogFinal);
          #include <tonemapping_fragment>
          `
        );
    };

    mat.needsUpdate = true;
    return mat;
  }, [roadTex]);

  // Weathered wet mossy carved bluestone quay coping curb (exact match to wet bluestone bank, ZERO black strip!)
  const curbMat = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: "#adb3ad",
      map: roadTex.map,
      normalMap: roadTex.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: roadTex.roughnessMap,
      roughness: 0.74,
      metalness: 0.0,
      fog: true,
      side: THREE.DoubleSide
    });
    mat.customProgramCacheKey = () => "suzhou-weathered-curb-v4";
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          /* glsl */ `
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `
        )
        .replace(
          "#include <worldpos_vertex>",
          /* glsl */ `
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          /* glsl */ `
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          float curbHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float curbNoise(vec2 p) {
            vec2 i = floor(p); vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(curbHash(i), curbHash(i + vec2(1.0, 0.0)), f.x),
              mix(curbHash(i + vec2(0.0, 1.0)), curbHash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          `
        )
        .replace(
          "#include <map_fragment>",
          /* glsl */ `
          // True triplanar stone UVs so both N-S main canal & E-W side creek walls render crisp horizontal stone courses (no diagonal smear!)
          vec3 nAbs = abs(vCurbWorldNorm);
          vec2 uvTop = vCurbWorldPos.xz / 3.8;
          vec2 uvWallX = vec2(vCurbWorldPos.z / 3.8, vCurbWorldPos.y / 2.2);
          vec2 uvWallZ = vec2(vCurbWorldPos.x / 3.8, vCurbWorldPos.y / 2.2);
          vec2 wallUv = nAbs.x >= nAbs.z ? uvWallX : uvWallZ;
          float topMask = smoothstep(0.45, 0.78, nAbs.y);
          vec3 cTex = mix(texture2D(map, wallUv).rgb, texture2D(map, uvTop).rgb, topMask);
          float cLum = dot(cTex, vec3(0.299, 0.587, 0.114));
          vec3 cStone = mix(cTex, vec3(cLum), 0.30);
          // Lift weathered bluestone tone so side-canal quay walls match the soft grey main-canal masonry (never pitch black!)
          cStone = mix(vec3(0.24, 0.26, 0.25), cStone * 1.48, 0.76);
          float mottle = curbNoise(vCurbWorldPos.xz * 0.28) * 0.6 + curbNoise(vCurbWorldPos.xz * 0.85) * 0.4;
          float waterLineDamp = 1.0 - smoothstep(-0.08, 0.42, vCurbWorldPos.y);
          cStone *= mix(0.86, 1.04, mottle);
          cStone = mix(cStone, cStone * vec3(0.76, 0.82, 0.76), clamp(waterLineDamp * 0.26, 0.0, 0.28));
          diffuseColor.rgb *= cStone;
          `
        );
    };
    mat.needsUpdate = true;
    return mat;
  }, [roadTex]);

  // Layer 2: Unified Blender-Baked Eroded Taihu Basin Terrain (heightmap + erosion normal + aerial canopy, 1 draw call!)
  const basinTerrain = useMemo(() => {
    const geo = buildTaihuBasinGeometry(basinMeta, quality === "low");
    const mat = createTaihuBasinTerrainMaterial({
      heightMap: roadTex.basinHeight,
      normalMap: roadTex.basinNormal,
      canopyMap: roadTex.basinCanopy,
      forestDetailMap: roadTex.forestSlope,
      centerX: basinMeta.centerX,
      centerZ: basinMeta.centerZ,
      terrainSize: basinMeta.size,
      hMin: basinMeta.hMin,
      hMax: basinMeta.hMax,
      heightPow: basinMeta.heightPow
    });
    return { geo, mat };
  }, [quality, roadTex.basinHeight, roadTex.basinNormal, roadTex.basinCanopy, roadTex.forestSlope]);

  useEffect(() => {
    return () => {
      basinTerrain.geo.dispose();
      basinTerrain.mat.dispose();
    };
  }, [basinTerrain]);

  const outerPaddyMat = useMemo(() => createOuterWaterPaddyMaterial(), []);
  useEffect(() => () => {
    outerPaddyMat.dispose();
    bankGeos.sideGroundCollar.dispose();
    bankGeos.sideQuaysAndBridges.dispose();
  }, [outerPaddyMat, bankGeos]);

  // Clear left-center hilltop summit (verified terrain h = 23.73m at [-72, -207], clears foreground tower cleanly!)
  const pagodaPos = useMemo(() => [-72.0, 23.3, -207.0], []);

  // Layer 4: 1-draw-call photorealistic 4-in-1 mountain sea of clouds (ZERO flat fog rings, ZERO far-ridge tree zipper!)
  const atlasCloudSea = useMemo(
    () => buildAtlasCloudSeaMesh(roadTex.cloudAtlas, pagodaPos, quality === "low"),
    [roadTex.cloudAtlas, pagodaPos, quality]
  );

  // Oversized soft warm-white atmospheric light-scatter glow planes above the valley cloud-break (AdditiveBlending, 0.12-0.15!)
  const valleyGlowCards = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0.0, "rgba(255, 232, 192, 1.0)");
    g.addColorStop(0.32, "rgba(252, 224, 178, 0.56)");
    g.addColorStop(0.66, "rgba(245, 214, 166, 0.16)");
    g.addColorStop(1.0, "rgba(240, 208, 160, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;

    const matMain = new THREE.MeshBasicMaterial({
      map: tex,
      color: "#f8e2bc",
      transparent: true,
      opacity: 0.10,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide
    });
    const matSub = new THREE.MeshBasicMaterial({
      map: tex,
      color: "#f4dab0",
      transparent: true,
      opacity: 0.075,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide
    });
    return { tex, matMain, matSub };
  }, []);

  useEffect(() => {
    return () => {
      atlasCloudSea.geo.dispose();
      atlasCloudSea.mat.dispose();
      atlasCloudSea.mesh.dispose();
      valleyGlowCards.tex.dispose();
      valleyGlowCards.matMain.dispose();
      valleyGlowCards.matSub.dispose();
    };
  }, [atlasCloudSea, valleyGlowCards]);

  // Animate subtle drifting sky panorama, 4-in-1 cloud sea wisps & 3D grass border breeze
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    skyMat.uniforms.uTime.value = t;
    grassTuftMat.uniforms.uTime.value = t;
    outerPaddyMat.uniforms.uTime.value = t;
    basinTerrain.mat.uniforms.uTime.value = t;
    atlasCloudSea.mat.uniforms.uTime.value = t;
    const camHighFade = 1.0 - THREE.MathUtils.smoothstep(state.camera.position.y, 24.0, 56.0);
    valleyGlowCards.matMain.opacity = 0.10 * camHighFade;
    valleyGlowCards.matSub.opacity = 0.075 * camHighFade;
  });

  return (
    <group name="TaihuHillsAndSky">
      <mesh
        material={skyMat}
        frustumCulled={false}
        castShadow={false}
        receiveShadow={false}
        renderOrder={-100}
        onUpdate={(self) => self.layers.enable(1)}
      >
        <sphereGeometry args={[90, 32, 20]} />
      </mesh>

      {/* 3-Zone Solid Riverbank Ground with Height-Lerp Crack-First Bluestone-to-Grass Transition */}
      <mesh geometry={bankGeos.west} material={bankMat} castShadow={false} receiveShadow={false} onUpdate={(self) => self.layers.enable(1)} />
      <mesh geometry={bankGeos.east} material={bankMat} castShadow={false} receiveShadow={false} onUpdate={(self) => self.layers.enable(1)} />
      <mesh geometry={bankGeos.curbWest} material={curbMat} castShadow={false} receiveShadow={false} onUpdate={(self) => self.layers.enable(1)} />
      <mesh geometry={bankGeos.curbEast} material={curbMat} castShadow={false} receiveShadow={false} onUpdate={(self) => self.layers.enable(1)} />
      <mesh geometry={bankGeos.sideGroundCollar} material={bankMat} castShadow={false} receiveShadow={false} onUpdate={(self) => self.layers.enable(1)} />
      <mesh geometry={bankGeos.sideQuaysAndBridges} material={curbMat} castShadow={false} receiveShadow={false} onUpdate={(self) => self.layers.enable(1)} />

      {/* 1-Draw-Call 3D Curved Grass Tufts Along the Stone-to-Grass Transition Fringe (Layer 0 only) */}
      <primitive object={grassBorder.mesh} />

      {/* Layer 2: Unified Blender-Baked Eroded Taihu Basin Terrain (1 draw call, GPU heightmap + baked normal + canopy!) */}
      <mesh
        geometry={basinTerrain.geo}
        material={basinTerrain.mat}
        frustumCulled={false}
        castShadow={false}
        receiveShadow={false}
        onUpdate={(self) => self.layers.enable(1)}
      />

      {/* Layer 4: 1-Draw-Call Photorealistic Mountain Sea of Clouds (cloud_wisps_atlas.webp) */}
      <primitive object={atlasCloudSea.mesh} />

      {/* 2 Oversized Soft Warm-Gold Air-Scattering Glow Cards directly ABOVE the 7-tier Pagoda (AdditiveBlending, 0.12-0.15) */}
      <mesh position={[-68, 56, -238]} rotation={[0.05, 0.14, -0.10]} material={valleyGlowCards.matMain} renderOrder={4} frustumCulled={false}>
        <planeGeometry args={[225, 114]} />
      </mesh>
      <mesh position={[-30, 50, -226]} rotation={[0.04, 0.04, -0.15]} material={valleyGlowCards.matSub} renderOrder={4} frustumCulled={false}>
        <planeGeometry args={[170, 86]} />
      </mesh>

      {/* Rebuilt 7-tier authentic Suzhou octagonal pagoda seated on exact Blender basin hilltop summit */}
      <DistantSuzhouPagoda position={pagodaPos} />
    </group>
  );
}
