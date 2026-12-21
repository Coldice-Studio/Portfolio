import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import {
  JIANGNAN_HEIGHT_FOG_GLSL,
  JIANGNAN_PALETTE,
  createJiangnanBakedMaterial,
  createRidgeCanopyMaterial,
  createTaihuHillMaterial,
  createValleyMistMaterial,
  createXuanSkyMaterial
} from "./shaders";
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

        vec3 deepWater = vec3(0.115, 0.165, 0.155);
        vec3 skySheen  = vec3(0.74, 0.78, 0.80);
        vec3 col = mix(deepWater, skySheen, clamp(0.16 + fresnel * 0.62 + (rip - 0.5) * 0.10, 0.0, 0.85));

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

function buildRingTaihuRangeGeometry({
  radius = 210,
  radialDepth = 46,
  segsTheta = 104,
  segsR = 8,
  baseY = -2.2,
  centerZ = -35,
  frontPeakH = 36.0,
  sidePeakH = 22.0,
  backPeakH = 24.0,
  peaks = [],
  noiseAmp = 5.2,
  ridgeAmp = 3.8,
  seed = 11
}) {
  const positions = [];
  const colors = [];
  const indices = [];

  const crestHeights = new Float32Array(segsTheta + 1);
  for (let it = 0; it <= segsTheta; it++) {
    // Wrap exact final vertex to theta = 0 for mathematically identical position & normal!
    const theta = it === segsTheta ? 0 : (it / segsTheta) * Math.PI * 2.0;
    const cs = Math.cos(theta);
    const sn = Math.sin(theta);

    // Smooth directional envelope: taller main Taihu ranges ahead (θ=0 -> -Z), gentler rolling hills on sides/back
    const frontWeight = Math.pow(Math.max(0, cs), 1.6);
    const backWeight = Math.pow(Math.max(0, -cs), 1.4);
    const sideWeight = Math.pow(Math.abs(sn), 1.4);
    let h = sidePeakH * sideWeight + frontPeakH * 0.44 * frontWeight + backPeakH * 0.72 * backWeight + 5.5;

    // Asymmetric named summits using circular angular distance (100% periodic!)
    for (let k = 0; k < peaks.length; k++) {
      const pk = peaks[k];
      let dAng = theta - pk.ang;
      while (dAng > Math.PI) dAng -= Math.PI * 2;
      while (dAng < -Math.PI) dAng += Math.PI * 2;
      const skew = dAng < 0 ? 1.0 : pk.skew || 0.86;
      const u = (dAng * skew) / pk.w;
      h += pk.h * Math.exp(-u * u * 0.5);
    }

    // Purely periodic multi-octave harmonics + unit-circle FBM (guaranteed zero seam at θ=0/2π!)
    const harmonicWave =
      Math.sin(theta * 3.0 + seed * 1.1) * (noiseAmp * 0.42) +
      Math.cos(theta * 5.0 - seed * 0.7) * (noiseAmp * 0.30) +
      Math.sin(theta * 7.0 + seed * 2.3) * (noiseAmp * 0.18);
    const fbmCrest = (hillFbm(cs * 3.2 + seed * 0.3, sn * 3.2 - seed * 0.2, seed, 4) - 0.5) * (noiseAmp * 1.45);
    const ridgeCrest = (hillRidgedFbm(cs * 6.2 + 1.2, sn * 6.2 - 0.9, seed + 31, 3) - 0.45) * (ridgeAmp * 1.25);
    const microCrest = (hillRidgedFbm(cs * 14.0 - 0.8, sn * 14.0 + 1.4, seed + 73, 2) - 0.48) * (ridgeAmp * 0.42);

    crestHeights[it] = Math.max(3.5, h + harmonicWave + fbmCrest + ridgeCrest + microCrest);
  }

  for (let ir = 0; ir <= segsR; ir++) {
    const tr = ir / segsR;
    const rOffset = (tr - 0.5) * radialDepth;
    const rProfile = Math.pow(Math.sin(tr * Math.PI), 0.76);

    for (let it = 0; it <= segsTheta; it++) {
      const theta = it === segsTheta ? 0 : (it / segsTheta) * Math.PI * 2.0;
      const cs = Math.cos(theta);
      const sn = Math.sin(theta);

      // Gentle radial meander so the ring feels like sculpted mountain chains, never a cylinder
      const radialMeander =
        Math.sin(theta * 4.0 + seed) * (radialDepth * 0.22) +
        (hillNoise(cs * 3.2 + seed, sn * 3.2, seed) - 0.5) * (radialDepth * 0.18);
      const r = radius + rOffset + radialMeander;

      // θ = 0 points straight down -Z (canal horizon); θ = +π/2 is +X (East); θ = -π/2 is -X (West)
      const x = r * sn;
      const z = centerZ - r * cs;

      const maxH = crestHeights[it];
      const gully = (hillFbm(cs * 5.2 + tr * 1.4, sn * 5.2 - tr * 1.1, seed + 53, 3) - 0.5) * 2.0;
      const spur = (hillRidgedFbm(cs * 7.5 + tr * 1.8, sn * 7.5, seed + 89, 2) - 0.45) * (ridgeAmp * 0.85);
      const localH = Math.max(0, maxH * rProfile + (gully * 1.9 + spur) * rProfile);
      const y = baseY + localH;

      positions.push(x, y, z);

      const hNorm = Math.max(0, Math.min(1, localH / Math.max(4.0, maxH)));
      const fold = Math.max(0, Math.min(1, 0.5 - gully * 0.52));
      const ao = Math.max(0.52, Math.min(1.0, 0.70 + hNorm * 0.26 - Math.max(0, -gully) * 0.16));
      colors.push(hNorm, fold, ao);
    }
  }

  const row = segsTheta + 1;
  for (let ir = 0; ir < segsR; ir++) {
    for (let it = 0; it < segsTheta; it++) {
      const a = ir * row + it;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      // Front-facing inward toward the town center + upward normals
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  // Also build a feathered 360° forest canopy silhouette ribbon hugging the exact mountain ridge crest!
  const canopyPos = [];
  const canopyUvs = [];
  const canopyIdx = [];
  const bandH = Math.max(7.5, frontPeakH * 0.28);
  const tilesAround = Math.max(8, Math.round((2 * Math.PI * radius) / 96));
  for (let it = 0; it <= segsTheta; it++) {
    const theta = it === segsTheta ? 0 : (it / segsTheta) * Math.PI * 2.0;
    const cs = Math.cos(theta);
    const sn = Math.sin(theta);
    const radialMeander =
      Math.sin(theta * 4.0 + seed) * (radialDepth * 0.22) +
      (hillNoise(cs * 3.2 + seed, sn * 3.2, seed) - 0.5) * (radialDepth * 0.18);
    const r = radius + radialMeander;
    const x = r * sn;
    const z = centerZ - r * cs;
    const crestY = baseY + crestHeights[it];
    const u = (it / segsTheta) * tilesAround;
    canopyPos.push(x, crestY - bandH * 0.34, z);
    canopyUvs.push(u, 0.0);
    canopyPos.push(x, crestY + bandH * 0.66, z);
    canopyUvs.push(u, 1.0);
  }
  for (let it = 0; it < segsTheta; it++) {
    const a = it * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    canopyIdx.push(a, c, b, b, c, d);
  }
  const canopyGeo = new THREE.BufferGeometry();
  canopyGeo.setAttribute("position", new THREE.Float32BufferAttribute(canopyPos, 3));
  canopyGeo.setAttribute("uv", new THREE.Float32BufferAttribute(canopyUvs, 2));
  canopyGeo.setIndex(canopyIdx);
  canopyGeo.computeVertexNormals();

  return { geo, canopyGeo };
}

/**
 * 360° Seamless Cylindrical Valley Mist Ribbon Geometry (placed between mountain layers & outer town perimeter)
 */
function buildMistCylinderGeometry(radius, bottomY, topY, centerZ = -30, segs = 72) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const theta = t * Math.PI * 2.0;
    const x = Math.sin(theta) * radius;
    const z = centerZ - Math.cos(theta) * radius;
    positions.push(x, bottomY, z);
    uvs.push(t, 0.0);
    positions.push(x, topY, z);
    uvs.push(t, 1.0);
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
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

  // Weathered dark warm-slate & damp umber masonry/timber (色调贴近黛青瓦片，保留微暖古朴底韵)
  ctx.fillStyle = "#3b3835";
  ctx.fillRect(0, 0, 512, 512);

  let seed = 137;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Subtle dark slate-umber stone/plaster weathering patches
  for (let i = 0; i < 180; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 16 + rand() * 44;
    const h = 10 + rand() * 28;
    const d = Math.round((rand() - 0.5) * 18);
    ctx.fillStyle = `rgba(${62 + d}, ${56 + d}, ${51 + d}, 0.26)`;
    ctx.fillRect(x, y, w, h);
  }

  // Horizontal smoked chestnut-umber beams (深栗暗木额枋/腰檐)
  ctx.fillStyle = "#261c18";
  ctx.fillRect(0, 0, 512, 52);
  ctx.fillRect(0, 446, 512, 66);
  ctx.fillStyle = "#342620";
  ctx.fillRect(0, 52, 512, 22);
  ctx.fillRect(0, 424, 512, 22);

  // Vertical dark weathered timber pillars
  const bays = 4;
  const bw = 512 / bays;
  for (let b = 0; b <= bays; b++) {
    const px = b * bw;
    ctx.fillStyle = "#251b18";
    ctx.fillRect(px - 15, 0, 30, 512);
    ctx.fillStyle = "#3a2a23";
    ctx.fillRect(px - 7, 0, 10, 512);
  }

  // Deep dark timber window mullions inside each bay
  ctx.strokeStyle = "rgba(32, 24, 20, 0.84)";
  ctx.lineWidth = 4;
  for (let b = 0; b < bays; b++) {
    const x0 = b * bw + 20;
    const x1 = (b + 1) * bw - 20;
    ctx.strokeRect(x0, 96, x1 - x0, 306);
    for (let k = 1; k < 3; k++) {
      const mx = x0 + ((x1 - x0) * k) / 3;
      ctx.beginPath();
      ctx.moveTo(mx, 96);
      ctx.lineTo(mx, 402);
      ctx.stroke();
    }
    for (let r = 1; r < 4; r++) {
      const my = 96 + (306 * r) / 4;
      ctx.beginPath();
      ctx.moveTo(x0, my);
      ctx.lineTo(x1, my);
      ctx.stroke();
    }
  }

  // Rain-weathering shadow gradient from upper eaves downward
  const eaveShade = ctx.createLinearGradient(0, 0, 0, 195);
  eaveShade.addColorStop(0, "rgba(14, 13, 12, 0.64)");
  eaveShade.addColorStop(1, "rgba(14, 13, 12, 0)");
  ctx.fillStyle = eaveShade;
  ctx.fillRect(0, 0, 512, 195);

  const baseShade = ctx.createLinearGradient(0, 385, 0, 512);
  baseShade.addColorStop(0, "rgba(18, 17, 16, 0)");
  baseShade.addColorStop(1, "rgba(16, 15, 14, 0.54)");
  ctx.fillStyle = baseShade;
  ctx.fillRect(0, 385, 512, 127);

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

  // Subtle warm-bronze eave drip rim & damp moss patina
  const edge = ctx.createLinearGradient(0, 420, 0, 512);
  edge.addColorStop(0, "rgba(32, 46, 42, 0)");
  edge.addColorStop(1, "rgba(24, 36, 32, 0.42)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 420, 512, 92);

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

function DistantSuzhouPagoda({ position = [-62, 10.6, -232] }) {
  const mats = useMemo(() => {
    const brickTex = createPagodaBrickTexture();
    const tileTex = createPagodaTileTexture();
    const doorTex = createPagodaDoorTexture();

    const body = createJiangnanBakedMaterial({
      map: brickTex,
      baseColor: "#7c7873",
      uvScale: 1.0,
      wetnessStrength: 0.18,
      aoStrength: 0.60,
      aoFloor: 0.42,
      fogStart: 120.0,
      fogEnd: 460.0,
      fogDensityMul: 0.32,
      fogMax: 0.28
    });
    const eave = createJiangnanBakedMaterial({
      map: tileTex,
      baseColor: "#5c7074",
      uvScale: 1.0,
      wetnessStrength: 0.24,
      aoStrength: 0.62,
      aoFloor: 0.38,
      fogStart: 120.0,
      fogEnd: 460.0,
      fogDensityMul: 0.28,
      fogMax: 0.24,
      side: THREE.DoubleSide
    });
    const door = createJiangnanBakedMaterial({
      map: doorTex,
      baseColor: "#85766c",
      uvScale: 1.0,
      wetnessStrength: 0.12,
      aoStrength: 0.62,
      aoFloor: 0.34,
      fogStart: 120.0,
      fogEnd: 460.0,
      fogDensityMul: 0.24,
      fogMax: 0.20
    });
    const trim = createJiangnanBakedMaterial({
      baseColor: "#382620",
      wetnessStrength: 0.16,
      aoStrength: 0.56,
      aoFloor: 0.42,
      fogStart: 120.0,
      fogEnd: 460.0,
      fogDensityMul: 0.28,
      fogMax: 0.24
    });
    const spire = createJiangnanBakedMaterial({
      baseColor: "#a8874a",
      wetnessStrength: 0.10,
      aoStrength: 0.42,
      aoFloor: 0.56,
      fogStart: 120.0,
      fogEnd: 460.0,
      fogDensityMul: 0.26,
      fogMax: 0.22
    });
    const podium = createJiangnanBakedMaterial({
      map: brickTex,
      baseColor: "#6e655a",
      uvScale: 2.0,
      wetnessStrength: 0.24,
      aoStrength: 0.58,
      aoFloor: 0.46,
      fogStart: 120.0,
      fogEnd: 460.0,
      fogDensityMul: 0.42,
      fogMax: 0.38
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
    <group position={position} name="DistantSuzhouPagoda">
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
    { ang: 0.0,  lean: 0.18, h: 0.34, w: 0.055, ox:  0.00, oz:  0.00 },
    { ang: 1.25, lean: 0.24, h: 0.28, w: 0.050, ox:  0.09, oz:  0.05 },
    { ang: 2.52, lean: 0.22, h: 0.38, w: 0.058, ox: -0.08, oz:  0.06 },
    { ang: 3.78, lean: 0.26, h: 0.25, w: 0.048, ox: -0.06, oz: -0.08 },
    { ang: 5.02, lean: 0.20, h: 0.31, w: 0.052, ox:  0.07, oz: -0.07 }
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
      uRootColor: { value: new THREE.Color("#1c261c") },
      uTipColor: { value: new THREE.Color("#3c4d39") },
      uDryTipColor: { value: new THREE.Color("#515c45") },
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

        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.04);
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

  // 1. Front meadow & stone-to-grass transition edge (z = 48..76m, both banks!) — matches reference foreground!
  const frontCount = isLow ? 130 : 280;
  for (let i = 0; i < frontCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    // Concentrate tufts along the crack-transition strip (z = 48..64) and scatter across front meadow (64..78)
    const u = rng();
    const z = u < 0.68 ? 48.0 + rng() * 16.5 : 64.5 + rng() * 14.0;
    const d = 0.75 + Math.pow(rng(), 0.85) * 24.5;
    // Skip right on stone paving near houses (z < 52) unless near organic edge cracks
    if (z < 51.5 && d > 2.2 && d < 19.5 && rng() < 0.62) continue;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 0.85 + rng() * 0.95;
    spots.push({ x, y: TOWN_GROUND_Y - 0.02, z, rotY: rng() * Math.PI * 2, sx: sc, sy: sc * (0.85 + rng() * 0.55), sz: sc, seed: rng() });
  }

  // 2. Outer lateral town edge grass fringe (d = 46..58m along both banks where paving meets meadow)
  const edgeCount = isLow ? 65 : 150;
  for (let i = 0; i < edgeCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 54.0 - rng() * 145.0;
    const d = 46.0 + rng() * 12.0;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 1.05 + rng() * 1.1;
    spots.push({ x, y: getBankGroundHeight(x, z) - 0.02, z, rotY: rng() * Math.PI * 2, sx: sc, sy: sc * (0.9 + rng() * 0.55), sz: sc, seed: rng() });
  }

  // 3. Scattered 3D meadow grass clumps across both outer flanks (d = 60..145m, 0 extra draw calls!)
  const meadowCount = isLow ? 120 : 340;
  for (let i = 0; i < meadowCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 95.0 - rng() * 255.0;
    const d = 60.0 + Math.pow(rng(), 0.82) * 88.0;
    const rx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const x = rx + side * (hw + d);
    const sc = 1.65 + rng() * 1.85;
    spots.push({ x, y: getBankGroundHeight(x, z) - 0.04, z, rotY: rng() * Math.PI * 2, sx: sc * 1.25, sy: sc * (0.75 + rng() * 0.55), sz: sc * 1.25, seed: rng() });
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
    canopyBand: "assets/textures/jiangnan/mountain_canopy_band.webp",
    riceMap: "assets/textures/jiangnan/jiangnan_rice_only.webp",
    pondMap: "assets/textures/jiangnan/jiangnan_pond_only.webp",
    pondMask: "assets/textures/jiangnan/jiangnan_pond_mask.webp"
  });

  // Configure sky & ridge canopy textures and bake lightweight PMREM scene.environment!
  useMemo(() => {
    roadTex.skyMap.colorSpace = THREE.SRGBColorSpace;
    roadTex.skyMap.mapping = THREE.EquirectangularReflectionMapping;
    roadTex.skyMap.wrapS = THREE.RepeatWrapping;
    roadTex.skyMap.wrapT = THREE.ClampToEdgeWrapping;
    // Disable mipmaps on equirectangular skyMap to eliminate the 1px vertical atan() UV-wrap seam!
    roadTex.skyMap.generateMipmaps = false;
    roadTex.skyMap.minFilter = THREE.LinearFilter;
    roadTex.skyMap.magFilter = THREE.LinearFilter;
    roadTex.skyMap.needsUpdate = true;

    roadTex.canopyBand.colorSpace = THREE.SRGBColorSpace;
    roadTex.canopyBand.wrapS = THREE.RepeatWrapping;
    roadTex.canopyBand.wrapT = THREE.ClampToEdgeWrapping;
    roadTex.canopyBand.needsUpdate = true;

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
    scene.environmentIntensity = 1.18;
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
      roughness: 0.32,
      metalness: 0.0,
      clearcoat: 0.18,
      clearcoatRoughness: 0.32,
      envMapIntensity: 1.32,
      fog: false,
      transparent: false,
      depthWrite: true,
      side: THREE.DoubleSide
    });

    mat.customProgramCacheKey = () => "suzhou-3layer-rice-pond-zoned-v21";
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
          float cobbleNear  = smoothstep(48.0, 56.0, vRoadWorldPos.z + edgeNoise * 1.15);
          float cobbleLat   = smoothstep(38.0, 46.0, vBankDist + edgeNoise);
          float cobbleFar   = 1.0 - smoothstep(-76.0, -66.0, vRoadWorldPos.z + edgeNoise);
          float cobbleRiver = (1.0 - smoothstep(0.15, 1.35, vBankDist + (clumpNoise - 0.5) * 0.7)) * 0.62;
          float cobbleZone  = clamp(max(max(cobbleNear, cobbleLat), max(cobbleFar, cobbleRiver)), 0.0, 1.0);

          float grassLat  = smoothstep(43.0, 53.0, vBankDist + edgeNoise);
          float grassFar  = 1.0 - smoothstep(-84.0, -72.0, vRoadWorldPos.z + edgeNoise);
          float grassNear = smoothstep(54.0, 64.0, vRoadWorldPos.z + edgeNoise * 1.25);
          float grassZone = clamp(max(grassLat, max(grassFar, grassNear)), 0.0, 1.0);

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
          // Rain-damp Jiangnan wet moss-olive & paddy grey-green palette (eliminates bright SimCity green lawn!)
          vec3 gDeep = vec3(0.060, 0.088, 0.058);
          vec3 gLush = vec3(0.092, 0.126, 0.082);
          vec3 gSun  = vec3(0.118, 0.148, 0.096);
          vec3 gDry  = vec3(0.128, 0.136, 0.100);
          vec3 meadowCol = mix(gDeep, gLush, smoothstep(0.22, 0.72, meadowSwale));
          meadowCol = mix(meadowCol, gSun, smoothstep(0.42, 0.86, meadowPatch * 0.65 + macroLum * 0.35) * 0.78);
          meadowCol = mix(meadowCol, gDry, smoothstep(0.68, 0.92, meadowPatch * 0.6 + (1.0 - macroWet) * 0.4) * 0.22);
          // Inject real high-frequency blade/tuft texture contrast & gentle wind-swept mowing/contour variation
          float grainMod = clamp(0.72 + (gGrain - 0.16) * 2.1 + (meadowTuft - 0.5) * 0.28, 0.58, 1.38);
          vec3 grassTex = meadowCol * grainMod;
          // Soft organic dappled canopy shade right under the outer woodland belt (d = 50..78m)
          float beltShade = smoothstep(46.0, 58.0, vBankDist) * (1.0 - smoothstep(68.0, 86.0, vBankDist)) * (0.28 + 0.16 * meadowPatch);
          grassTex *= (1.0 - beltShade) * (1.0 - shoreDamp * 0.42);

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

          // Sample seamless aerial rice paddies (rotated slight natural angle to avoid rigid screen alignment)
          vec2 rUv = vRoadWorldPos.xz / 48.0;
          vec3 riceCol = texture2D(uRiceMap, rUv).rgb;

          // Sample seamless aerial fish ponds with slight organic variation
          vec2 pUvA = vRoadWorldPos.xz / 58.0;
          vec2 pUvB = vec2(vRoadWorldPos.z, -vRoadWorldPos.x) / 72.0 + vec2(0.41, 0.19);
          float pBlend = smoothstep(0.32, 0.68, rFbm(vRoadWorldPos.xz * 0.009 + vec2(6.2, 1.4))) * 0.42;
          vec3 pondCol = mix(texture2D(uPondMap, pUvA).rgb, texture2D(uPondMap, pUvB).rgb, pBlend);
          float pondWater = mix(texture2D(uPondMask, pUvA).r, texture2D(uPondMask, pUvB).r, pBlend);

          // Soft cool overcast sky reflection strictly inside fish ponds
          pondCol = mix(pondCol * 0.92, pondCol * vec3(0.95, 1.02, 1.09) + vec3(0.04, 0.05, 0.055), pondWater * 0.58);

          vec3 ruralCol = mix(riceCol * 0.94, pondCol, pondRingMask);
          float paddyWaterMask = mix(0.18, pondWater, pondRingMask);
          float paddyZone = outerRuralMask;

          // Organic wet mossy earthen paddy-dike rim along outer side-canal banks (土坡田埂自然咬合水田贴图!)
          float dikeNoise = (rFbm(vRoadWorldPos.xz * 0.32 + vec2(4.1, 8.7)) - 0.5) * 0.30;
          float ruralCreekMask = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.05, 0.72, vCreekEdge + dikeNoise));
          float waterlineMud = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.0, 0.24, vCreekEdge + dikeNoise * 0.45));
          // Derive dike tone directly from surrounding rice/pond color so it harmonizes seamlessly with the paddy texture
          vec3 dikeBase = mix(ruralCol * vec3(0.76, 0.82, 0.72), vec3(0.13, 0.165, 0.135), 0.32);
          vec3 wetMudRim = mix(ruralCol * vec3(0.62, 0.68, 0.65), vec3(0.10, 0.13, 0.12), 0.42);
          vec3 ruralWithDike = mix(ruralCol, dikeBase, ruralCreekMask * 0.72);
          ruralWithDike = mix(ruralWithDike, wetMudRim, waterlineMud * 0.65);

          diffuseColor.rgb = mix(townGround, ruralWithDike, outerRuralMask);
          `
        )
        .replace(
          "#include <roughnessmap_fragment>",
          /* glsl */ `
          #include <roughnessmap_fragment>
          // Damp matte stone patina (0.58-0.72) with glossy thin puddle basins (0.14-0.28) reflecting sky & warm lanterns; matte wet grass (0.90)
          float stoneRough = mix(0.24, 0.35, macroLum);
          float puddleRough = mix(0.15, 0.24, clamp(macroWet, 0.0, 1.0));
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
          float rHeightFog = computeJiangnanHeightFog(vRoadWorldPos, cameraPosition, 1.02);
          float rOuter = smoothstep(145.0, 295.0, vBankDist);
          float rFarZ = 1.0 - smoothstep(-235.0, -135.0, vRoadWorldPos.z);
          float rNearZ = smoothstep(140.0, 240.0, vRoadWorldPos.z);
          float fogFinal = clamp(max(rHeightFog, max(rOuter * 0.62, max(rFarZ * 0.72, rNearZ * 0.70))), 0.0, 0.78);
          float rLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(rLum), fogFinal * 0.28);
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

  // Zone 4: Expansive 3-Layer 360° Seamless Concentric Taihu Mountain Rings centered on true town center (z=-30)!
  // Wide panoramic radii (R = 235 / 315 / 405m) eliminate the close "grey donut ring" look in high aerial overview!
  const mountainRanges = useMemo(() => {
    const geoNear = buildRingTaihuRangeGeometry({
      radius: 192,
      radialDepth: 66,
      segsTheta: 200,
      segsR: 12,
      baseY: -2.8,
      centerZ: -30,
      frontPeakH: 18.0,
      sidePeakH: 19.0,
      backPeakH: 18.0,
      noiseAmp: 6.8,
      ridgeAmp: 6.2,
      seed: 13,
      peaks: [
        // Asymmetric twin flanks with a poetic open valley saddle down the canal axis (ang ≈ 0)!
        { ang: -0.52, h: 25.0, w: 0.21, skew: 0.76 },
        { ang:  0.48, h: 22.0, w: 0.23, skew: 0.82 },
        { ang: -1.45, h: 17.0, w: 0.30, skew: 0.88 },
        { ang:  1.52, h: 17.5, w: 0.28, skew: 0.86 },
        { ang:  2.75, h: 15.0, w: 0.34, skew: 0.90 },
        { ang: -2.60, h: 15.0, w: 0.36, skew: 0.88 }
      ]
    });

    const geoMid = buildRingTaihuRangeGeometry({
      radius: 266,
      radialDepth: 84,
      segsTheta: 200,
      segsR: 12,
      baseY: -3.0,
      centerZ: -30,
      frontPeakH: 34.0,
      sidePeakH: 27.0,
      backPeakH: 26.0,
      noiseAmp: 8.4,
      ridgeAmp: 7.4,
      seed: 29,
      peaks: [
        { ang: -0.18, h: 35.0, w: 0.19, skew: 0.74 },
        { ang:  0.38, h: 29.0, w: 0.22, skew: 0.80 },
        { ang: -0.95, h: 24.0, w: 0.25, skew: 0.85 },
        { ang:  1.15, h: 24.5, w: 0.26, skew: 0.84 },
        { ang: -2.05, h: 21.0, w: 0.32, skew: 0.90 },
        { ang:  2.25, h: 21.5, w: 0.30, skew: 0.88 }
      ]
    });

    const geoFar = buildRingTaihuRangeGeometry({
      radius: 348,
      radialDepth: 98,
      segsTheta: 168,
      segsR: 10,
      baseY: -3.2,
      centerZ: -30,
      frontPeakH: 52.0,
      sidePeakH: 38.0,
      backPeakH: 34.0,
      noiseAmp: 9.8,
      ridgeAmp: 8.2,
      seed: 47,
      peaks: [
        { ang:  0.12, h: 42.0, w: 0.20, skew: 0.76 },
        { ang: -0.58, h: 35.0, w: 0.23, skew: 0.82 },
        { ang:  0.88, h: 30.0, w: 0.26, skew: 0.86 },
        { ang: -1.65, h: 26.0, w: 0.32, skew: 0.88 },
        { ang:  1.78, h: 26.5, w: 0.32, skew: 0.90 },
        { ang:  3.02, h: 25.0, w: 0.36, skew: 0.88 }
      ]
    });

    // Authentic 3-tier rainy Taihu forested mountain palette (deep ink-pine near -> cool blue-slate mid -> misty celadon far)
    const matNear = createTaihuHillMaterial({
      vegColor: "#23332d",
      rockColor: "#3a4845",
      crestColor: "#4c5c59",
      rockStrength: 0.42,
      footMinY: -1.0,
      footMaxY: 13.0,
      waistMinY: 12.0,
      waistMaxY: 24.0,
      wispOpacity: 0.58,
      wispSpeed: 0.004,
      layerFade: 0.14,
      brushScale: 0.036
    });

    const matMid = createTaihuHillMaterial({
      vegColor: "#374a4d",
      rockColor: "#4f6266",
      crestColor: "#63767b",
      rockStrength: 0.32,
      footMinY: 0.0,
      footMaxY: 18.0,
      waistMinY: 16.0,
      waistMaxY: 32.0,
      wispOpacity: 0.64,
      wispSpeed: 0.0035,
      layerFade: 0.38,
      brushScale: 0.030
    });

    const matFar = createTaihuHillMaterial({
      vegColor: "#53676e",
      rockColor: "#677b82",
      crestColor: "#7c8f96",
      rockStrength: 0.20,
      footMinY: 2.0,
      footMaxY: 24.0,
      waistMinY: 22.0,
      waistMaxY: 42.0,
      wispOpacity: 0.72,
      wispSpeed: 0.003,
      layerFade: 0.62,
      brushScale: 0.024
    });

    // Drop the artificial spiky 2D zipper canopy ribbon so natural high-res forested 3D ridges carry the silhouette cleanly!
    return [
      { geo: geoNear.geo, canopyGeo: null, mat: matNear, canopyMat: null, pos: [0, 0, 0] },
      { geo: geoMid.geo,  canopyGeo: null, mat: matMid,  canopyMat: null, pos: [0, 0, 0] },
      { geo: geoFar.geo,  canopyGeo: null, mat: matFar,  canopyMat: null, pos: [0, 0, 0] }
    ];
  }, [roadTex.canopyBand]);

  const outerPaddyMat = useMemo(() => createOuterWaterPaddyMaterial(), []);
  useEffect(() => () => {
    outerPaddyMat.dispose();
    bankGeos.sideGroundCollar.dispose();
    bankGeos.sideQuaysAndBridges.dispose();
  }, [outerPaddyMat, bankGeos]);

  // Inter-range flowing valley mist rings + outer-perimeter low ground mist + north canal terminus mist curtain
  const valleyMists = useMemo(() => {
    const outerSkirt = {
      geo: buildMistCylinderGeometry(128, 0.5, 18.0, -28, 64),
      mat: createValleyMistMaterial(0.04, 0.005, true)
    };
    const midValley = {
      geo: buildMistCylinderGeometry(222, 1.5, 29.0, -30, 72),
      mat: createValleyMistMaterial(0.22, 0.0055, true)
    };
    const farValley = {
      geo: buildMistCylinderGeometry(300, 3.0, 40.0, -30, 72),
      mat: createValleyMistMaterial(0.26, -0.0045, true)
    };
    const northSeal = {
      geo: new THREE.PlaneGeometry(110, 22),
      mat: createValleyMistMaterial(0.58, 0.009, false),
      pos: [0, 9.5, -134]
    };
    return [outerSkirt, midValley, farValley, northSeal];
  }, []);

  useEffect(() => {
    return () => {
      valleyMists.forEach((m) => {
        m.geo.dispose();
        m.mat.dispose();
      });
    };
  }, [valleyMists]);

  // Animate subtle drifting rain clouds, valley mist ribbons & 3D grass border breeze
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    skyMat.uniforms.uTime.value = t;
    grassTuftMat.uniforms.uTime.value = t;
    outerPaddyMat.uniforms.uTime.value = t;
    for (let i = 0; i < mountainRanges.length; i++) {
      mountainRanges[i].mat.uniforms.uTime.value = t;
    }
    for (let i = 0; i < valleyMists.length; i++) {
      valleyMists[i].mat.uniforms.uTime.value = t;
    }
  });

  // Dynamically seat the 7-tier Suzhou pagoda right on the true near-mountain ridge crest (zero sinking/clipping!)
  const pagodaPos = useMemo(() => {
    const geoNear = mountainRanges[0]?.geo;
    if (!geoNear) return [-86, 32.0, -262];
    const pos = geoNear.attributes.position;
    let bestY = -Infinity;
    let best = [-86, 32.0, -262];
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const ang = Math.atan2(vx, -(vz + 30.0));
      if (ang >= -0.40 && ang <= -0.26 && vy > bestY) {
        bestY = vy;
        best = [vx, vy - 0.6, vz];
      }
    }
    return best;
  }, [mountainRanges]);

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

      {/* Layer 3 & 4: 3-Layer Forested Taihu Mountains + Feathered Ridge Canopy Bands */}
      {mountainRanges.map((layer, idx) => (
        <group key={idx} position={layer.pos}>
          <mesh
            geometry={layer.geo}
            material={layer.mat}
            castShadow={false}
            receiveShadow={false}
            onUpdate={(self) => self.layers.enable(1)}
          />
          {layer.canopyGeo && layer.canopyMat && (
            <mesh
              geometry={layer.canopyGeo}
              material={layer.canopyMat}
              castShadow={false}
              receiveShadow={false}
              renderOrder={2}
              onUpdate={(self) => self.layers.enable(1)}
            />
          )}
        </group>
      ))}

      {/* Inter-range flowing valley mist rings + outer-perimeter ground mist + north canal mist seal */}
      {valleyMists.map((m, idx) => (
        <mesh
          key={idx}
          geometry={m.geo}
          material={m.mat}
          position={m.pos || [0, 0, 0]}
          castShadow={false}
          receiveShadow={false}
          renderOrder={3}
        />
      ))}

      {/* Rebuilt 7-tier authentic Suzhou octagonal pagoda seated on exact mountain ridge crest */}
      <DistantSuzhouPagoda position={pagodaPos} />
    </group>
  );
}
