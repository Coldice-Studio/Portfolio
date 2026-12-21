/**
 * Winding Suzhou Canal Geometry, Strict Flat-Town Spatial Zoning & Waypoints
 *   Zone 1 (d = 0..38m):  Flat TOWN_GROUND_Y = 0.92m, full 2.5m crisp bluestone paving, 3-4 rows of houses
 *   Zone 2 (d = 38..46m): Flat TOWN_GROUND_Y = 0.92m, 8m tree-free breathing buffer transitioning to soil
 *   Zone 3 (d > 46m):     Outer dark ink-green woodland belt (no roof clipping!)
 *   Zone 4 (R = 165..305m): 360° concentric ink-wash Taihu mountain rings
 */

export const TOWN_GROUND_Y = 0.92;

// Authentic asymmetric polygonal Suzhou stone quay polylines (折线驳岸 · 黎里/同里/乌镇实测尺度!)
// - Narrower intimate canal (10.1m–13.3m wide, W/H ≈ 1.3–1.6 instead of a 20m highway!)
// - Natural bridgehead pinches at White Stone Bridge (z=+15, 10.3m) & Corridor Bridge (z=-14.5, 10.1m)
// - Asymmetric river-bend jogs (NO smooth mirror-symmetrical sine wave!)
// - Crisp angled architectural water basin at Terminus (z=-29..-60, NO cartoonish oval bathtub!)
// Graceful natural S-bend main canal (蜿蜒主河道: 南口偏西 -> 白石桥东弯 -> 廊桥西弯 -> 湖心亭水湾 -> 远北向西入雾)
const LEFT_BANK_PTS = [
  [ 110, -13.3], [  62, -10.4], [  48,  -8.2], [  38,  -4.6],
  [  28,  -2.4], [  20,  -1.0], [  15,  -0.7], [   8,  -2.2],
  [  -2,  -4.3], [ -10,  -6.8], [ -14.5, -7.7], [ -22,  -9.4],
  [ -29, -10.8], [ -34, -13.7], [ -54, -14.1], [ -61,  -9.8],
  [ -74,  -8.2], [ -90, -11.6], [-108, -18.5], [-128, -22.2],
  [-152, -19.8], [-180, -25.4], [-210, -34.0]
];

const RIGHT_BANK_PTS = [
  [ 110,  -0.1], [  62,   3.0], [  46,   5.1], [  36,   7.1],
  [  26,   8.7], [  18,   9.5], [  15,   9.6], [   6,   9.6],
  [  -4,   8.0], [ -11,   3.8], [ -14.5,  2.4], [ -21,   2.4],
  [ -27,   7.0], [ -32,  16.5], [ -52,  16.1], [ -60,   6.2],
  [ -73,   2.4], [ -89,  -2.2], [-108,  -8.1], [-128, -13.4],
  [-152, -11.8], [-180, -18.2], [-210, -27.4]
];

function samplePolylineX(pts, z) {
  if (z >= pts[0][0]) return pts[0][1];
  const last = pts.length - 1;
  if (z <= pts[last][0]) return pts[last][1];
  for (let i = 0; i < last; i++) {
    const z0 = pts[i][0];
    const z1 = pts[i + 1][0];
    if (z <= z0 && z >= z1) {
      const t = (z0 - z) / (z0 - z1);
      const s = t < 0.14 ? 0.5 * (t / 0.14) * (t / 0.14) * 0.28 : t > 0.86 ? 1.0 - 0.5 * ((1 - t) / 0.14) * ((1 - t) / 0.14) * 0.28 : t;
      return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * s;
    }
  }
  return pts[last][1];
}

export function leftBankX(z) {
  return samplePolylineX(LEFT_BANK_PTS, z);
}

export function rightBankX(z) {
  return samplePolylineX(RIGHT_BANK_PTS, z);
}

export function riverCenterX(z) {
  return 0.5 * (leftBankX(z) + rightBankX(z));
}

export function riverHalfWidth(z) {
  return 0.5 * (rightBankX(z) - leftBankX(z));
}

/**
 * Signed tangent yaw deviation (~±0.12 rad) along the winding canal (-Z travel direction).
 */
export function riverTangentAngle(z) {
  const dz = 0.6;
  const dx = riverCenterX(z - dz) - riverCenterX(z + dz);
  return Math.atan2(dx, 2 * dz);
}

/**
 * Strictly Flat Town Ground Profile (彻底杜绝镇区坡地埋土!):
 *  - Canal bed (d <= 0): -1.65m
 *  - Zone 1 (0..38m) + Zone 2 Buffer (38..46m) + Zone 3 inner woodland (46..68m):
 *    CONSTANT TOWN_GROUND_Y = 0.92m (zero slope, zero height noise!)
 *  - Far outer margin (d > 68m): ultra-gentle low-relief mist floor fading seamlessly to 360° mountains
 */
/**
 * 3 Staggered T-Junction Side Canals / Inner Harbors (丁字支流 · 内河港汊)
 * Breaks the rigid single-trunk canal into organic Jiangnan water-town village clusters
 * while staying 100% clear of all 7 interactive exhibits and both main bridges!
 */
export const SIDE_CANALS = [
  // 4 staggered, slender, long & organically meandering Jiangnan water-alley creeks (又细又长 · 多频自然蜿蜒):
  //   0. South-East (+35.5): between Ch I 两仪亭 (+48) and Ch III 古戏台 (+26.5)
  //   1. Mid-West   (-24.5): behind 2nd Corridor Bridge (-14.5)
  //   2. North-East (-64.0): behind Museum Basin (-30..-58)
  //   3. North-West (-84.0): slices cleanly through the dense Northwest village block!
  { id: "east_south", side:  1, z:  35.5, halfW: 1.18, length: 112.0, drift:  0.07, outerSweep: -13.0, curveAmp: 5.4, curveFreq: 0.056, phase: 0.35, curveAmp2: 2.3, curveFreq2: 0.124, phase2: 1.80, widthWave: 0.13 },
  { id: "west_mid",   side: -1, z: -24.5, halfW: 1.20, length: 118.0, drift:  0.05, outerSweep: -15.0, curveAmp: 6.1, curveFreq: 0.051, phase: 1.55, curveAmp2: 2.6, curveFreq2: 0.116, phase2: 0.45, widthWave: 0.14 },
  { id: "east_north", side:  1, z: -64.0, halfW: 1.22, length: 116.0, drift: -0.08, outerSweep: -14.0, curveAmp: 5.8, curveFreq: 0.054, phase: 2.65, curveAmp2: 2.5, curveFreq2: 0.121, phase2: 3.10, widthWave: 0.14 },
  { id: "west_north", side: -1, z: -84.0, halfW: 1.16, length: 122.0, drift: -0.06, outerSweep: -11.5, curveAmp: 6.3, curveFreq: 0.053, phase: 0.95, curveAmp2: 2.7, curveFreq2: 0.128, phase2: 2.25, widthWave: 0.13 }
];

export function sideCanalCenterZ(sc, d) {
  const dc = Math.max(0.0, d);
  const ramp = Math.min(1.0, dc / 10.0);
  const smoothRamp = ramp * ramp * (3.0 - 2.0 * ramp);
  const s1 = Math.sin(dc * sc.curveFreq + sc.phase) - Math.sin(sc.phase);
  const s2 = Math.sin(dc * sc.curveFreq2 + sc.phase2) - Math.sin(sc.phase2);
  const outerT = Math.max(0.0, (dc - 18.0) / 88.0);
  const outerSweep = (sc.outerSweep || 0.0) * outerT * outerT;
  return sc.z + smoothRamp * (dc * sc.drift + sc.curveAmp * s1 + sc.curveAmp2 * s2 + outerSweep);
}

export function sideCanalHalfWidth(sc, d) {
  const dc = Math.max(0.0, d);
  if (dc >= sc.length) return 0.0;
  // Slender natural water-alley profile: gently narrows as it enters the outer paddies, then fades smoothly to 0.0m
  const gradualNarrow = 1.0 - 0.24 * Math.min(1.0, dc / (sc.length * 0.72));
  const ripple = Math.sin(dc * 0.11 + sc.phase * 1.3) * sc.widthWave;
  const baseW = Math.max(0.76, sc.halfW * gradualNarrow + ripple);
  const taperSpan = 34.0;
  if (dc > sc.length - taperSpan) {
    const t = Math.max(0.0, (sc.length - dc) / taperSpan);
    const s = t * t * (3.0 - 2.0 * t);
    return baseW * s;
  }
  return baseW;
}

/**
 * Slender, Long & Gracefully Curving Outward Sub-Branches (纤细修长、平滑切线岔开的自然丫杈水脉!)
 */
export const SUB_BRANCHES = [
  // East-South -> peels smoothly north-east and meanders out into the eastern paddies
  { parentIdx: 0, startD: 30.0, endD: 108.0, dirZ: -1, forkSlope: 0.36, outerSweep:  7.0, halfW: 0.88, bendAmp: 3.4, freq1: 0.072, phase: 0.55, bendAmp2: 1.5, freq2: 0.155, phase2: 1.9 },
  // West-Mid -> peels smoothly south-west and winds across the western fields
  { parentIdx: 1, startD: 22.0, endD: 112.0, dirZ:  1, forkSlope: 0.42, outerSweep: -8.5, halfW: 0.90, bendAmp: 3.8, freq1: 0.068, phase: 1.85, bendAmp2: 1.6, freq2: 0.148, phase2: 0.7 },
  // East-North -> peels smoothly south-east into the mid-eastern paddies
  { parentIdx: 2, startD: 32.0, endD: 110.0, dirZ:  1, forkSlope: 0.34, outerSweep: -6.0, halfW: 0.92, bendAmp: 3.5, freq1: 0.070, phase: 1.15, bendAmp2: 1.5, freq2: 0.152, phase2: 2.6 },
  // West-North -> peels smoothly south-west through the outer northwest fields (well north of west_mid!)
  { parentIdx: 3, startD: 28.0, endD: 114.0, dirZ:  1, forkSlope: 0.30, outerSweep:  5.5, halfW: 0.86, bendAmp: 3.6, freq1: 0.074, phase: 2.35, bendAmp2: 1.4, freq2: 0.160, phase2: 1.2 }
];

export function subBranchCenterZ(sb, d) {
  const sc = SIDE_CANALS[sb.parentIdx];
  const z0 = sideCanalCenterZ(sc, sb.startD);
  const u = Math.max(0.0, d - sb.startD);
  // Smooth tangent peel-off (no sharp V-kink!) + dual-harmonic organic meander + gentle outer sweep
  const peel = (u * u) / (u + 10.0);
  const b1 = Math.sin(u * sb.freq1 + sb.phase) - Math.sin(sb.phase);
  const b2 = Math.sin(u * sb.freq2 + sb.phase2) - Math.sin(sb.phase2);
  const outerT = u / 78.0;
  const sweep = (sb.outerSweep || 0.0) * outerT * outerT;
  return z0 + sb.dirZ * (peel * sb.forkSlope) + sb.bendAmp * b1 + sb.bendAmp2 * b2 + sweep;
}

export function subBranchHalfWidth(sb, d) {
  if (d >= sb.endD) return 0.0;
  const u = Math.max(0.0, d - sb.startD);
  const gradualNarrow = 1.0 - 0.22 * Math.min(1.0, u / ((sb.endD - sb.startD) * 0.72));
  const baseW = Math.max(0.62, sb.halfW * gradualNarrow + Math.sin(u * 0.14 + sb.phase) * 0.10);
  const taperSpan = 28.0;
  if (d > sb.endD - taperSpan) {
    const t = Math.max(0.0, (sb.endD - d) / taperSpan);
    const s = t * t * (3.0 - 2.0 * t);
    return baseW * s;
  }
  return baseW;
}

export function sideCanalMouthX(sc) {
  return riverCenterX(sc.z);
}

export function sideCanalMouthHalfW(sc) {
  return riverHalfWidth(sc.z);
}

export function sideCanalPoint(sc, d) {
  const rx0 = riverCenterX(sc.z);
  const hw0 = riverHalfWidth(sc.z);
  const x = rx0 + sc.side * (hw0 + d);
  const z = sideCanalCenterZ(sc, d);
  return { x, z, hw: sideCanalHalfWidth(sc, d), side: sc.side, d };
}

export function subBranchPoint(sb, d) {
  const sc = SIDE_CANALS[sb.parentIdx];
  const rx0 = riverCenterX(sc.z);
  const hw0 = riverHalfWidth(sc.z);
  const z = subBranchCenterZ(sb, d);
  const x = rx0 + sc.side * (hw0 + d);
  return { x, z, hw: subBranchHalfWidth(sb, d), side: sc.side, d };
}

export function isInsideSpecificSideCanal(i, x, z, pad = 0.0) {
  const sc = SIDE_CANALS[i];
  const rx0 = riverCenterX(sc.z);
  const hw0 = riverHalfWidth(sc.z);
  const d = (x - rx0) * sc.side - hw0;
  if (d >= -0.8 && d <= sc.length + pad) {
    const cz = sideCanalCenterZ(sc, Math.max(0.0, d));
    const cw = sideCanalHalfWidth(sc, Math.max(0.0, d));
    if (cw > 0.08 && Math.abs(z - cz) <= cw + pad) return true;
  }
  return false;
}

export function isInsideSpecificSubBranch(j, x, z, pad = 0.0) {
  const sb = SUB_BRANCHES[j];
  const sc = SIDE_CANALS[sb.parentIdx];
  const rx0 = riverCenterX(sc.z);
  const hw0 = riverHalfWidth(sc.z);
  const d = (x - rx0) * sc.side - hw0;
  if (d >= sb.startD - 1.0 && d <= sb.endD + pad) {
    const dClamped = Math.max(sb.startD, d);
    const cz = subBranchCenterZ(sb, dClamped);
    const cw = subBranchHalfWidth(sb, dClamped);
    if (cw > 0.08 && Math.abs(z - cz) <= cw + pad) return true;
  }
  return false;
}

export function isInsideSideCanal(x, z, pad = 0.0) {
  for (let i = 0; i < SIDE_CANALS.length; i++) {
    if (isInsideSpecificSideCanal(i, x, z, pad)) return true;
  }
  for (let j = 0; j < SUB_BRANCHES.length; j++) {
    if (isInsideSpecificSubBranch(j, x, z, pad)) return true;
  }
  return false;
}

export function getBankGroundHeight(x, z) {
  const lx = leftBankX(z);
  const rx = rightBankX(z);
  if (x >= lx && x <= rx) return -1.65;
  // Side canal cutout is handled cleanly by skipping quads + smooth curved stone quay collar (zero jagged sloped triangles!)
  const distFromEdge = x > rx ? x - rx : lx - x;
  if (distFromEdge <= 72.0) return TOWN_GROUND_Y;
  // Clean smooth transition into outer Jiangnan rice paddies & fish ponds (no jagged sine holes!)
  const t = Math.min(1, (distFromEdge - 72.0) / 18.0);
  const smoothT = t * t * (3.0 - 2.0 * t);
  const baseOuter = TOWN_GROUND_Y * (1.0 - smoothT) + 0.52 * smoothT;
  if (distFromEdge <= 190.0) return baseOuter;
  const riseT = Math.min(1, (distFromEdge - 190.0) / 85.0);
  return baseOuter + riseT * riseT * 2.8;
}

/**
 * Place a bank structure with local +Z facing directly toward the canal.
 */
export function bankPoint(z, side, extraOffset = 5.4) {
  const rx = riverCenterX(z);
  const hw = riverHalfWidth(z);
  const x = rx + side * (hw + extraOffset);
  const ang = riverTangentAngle(z);
  const rotY = (side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) - ang * 0.75;
  const y = getBankGroundHeight(x, z);
  return { x, y, z, rotY, side };
}

/**
 * Keep exhibit cameras cleanly over OPEN CANAL WATER with zero occlusion!
 */
function bankCameraPos(p, camY = 5.0, zShift = 5.2) {
  const rx = riverCenterX(p.z + zShift);
  const hw = riverHalfWidth(p.z + zShift);
  const camX = rx - p.side * Math.min(hw - 1.8, 3.6);
  return [camX, camY, p.z + zShift];
}

export function buildWaypoints() {
  // All 7 exhibits positioned cleanly:
  //   Ch I  两仪亭 (East front +43.5) | Ch II 浑天仪 (West very front +43.5!) | Ch III 古戏台 (East +26.5)
  //   Ch V  白石桥 (Center +15.0)     | Ch IV 高帆阵 (West +1.5)
  //   Ch VI 廊桥   (Center -14.5)     | Ch VII 湖心亭 (Center -43.0)
  // Ch I 两仪亭 sits squarely at the VERY FRONT of the East (right) bank as the unmistakable grand entrance!
  const pIntelBase = bankPoint(48.0, 1, 4.15);
  const pIntel = { ...pIntelBase, rotY: -0.22 };
  const pCode = bankPoint(43.5, -1, 2.55);
  const pExpo = bankPoint(26.5, 1, 2.45);
  const pPoster = bankPoint(1.5, -1, 2.15);

  const zBridge = 15.0;
  const pBrochure = { x: riverCenterX(zBridge), y: 0.0, z: zBridge, rotY: -riverTangentAngle(zBridge), side: 0 };

  const zCorridor = -14.5;
  const pLinkedin = { x: riverCenterX(zCorridor), y: 0.92, z: zCorridor, rotY: -riverTangentAngle(zCorridor), side: 0 };

  const zTerminus = -43.0;
  // Center Terminus Island Hall cleanly at x = 0 so it crowns the symmetrical canal axis!
  const pWeb = { x: riverCenterX(zTerminus), y: 1.05, z: zTerminus, rotY: 0, side: 0 };

  return {
    vista: {
      // Immersive Suzhou entrance vista framing Ch I 两仪亭 heroically on the front-right bank!
      pos: [riverCenterX(60.5) + 0.3, 5.8, 60.5],
      target: [riverCenterX(15.0) - 0.6, 3.8, -6.0],
      anchor: [riverCenterX(15.0), 2.0, 14]
    },
    overview: {
      // Sweeping full-town panoramic drone view showing the entire expanded ancient water town & woodlands!
      pos: [36.0, 96.0, 114.0],
      target: [0.0, 2.0, -24.0],
      anchor: [0, 2, -24]
    },
    intel: {
      pos: [pIntel.x - 1.35, 3.35, pIntel.z + 8.4],
      target: [pIntel.x + 0.45, 3.10, pIntel.z + 0.4],
      anchor: [pIntel.x, pIntel.y, pIntel.z],
      placement: pIntel
    },
    codeVideo: {
      pos: bankCameraPos(pCode, 4.2, 5.2),
      target: [pCode.x, 3.4, pCode.z],
      anchor: [pCode.x, pCode.y, pCode.z],
      placement: pCode
    },
    expoVideo: {
      pos: bankCameraPos(pExpo, 4.3, 6.2),
      target: [pExpo.x, 3.85, pExpo.z],
      anchor: [pExpo.x, pExpo.y, pExpo.z],
      placement: pExpo
    },
    poster: {
      pos: bankCameraPos(pPoster, 4.9, 8.2),
      target: [pPoster.x, 4.8, pPoster.z],
      anchor: [pPoster.x, pPoster.y, pPoster.z],
      placement: pPoster
    },
    brochure: {
      pos: [pBrochure.x + 0.3, 6.4, pBrochure.z + 13.8],
      target: [pBrochure.x, 5.6, pBrochure.z],
      anchor: [pBrochure.x, pBrochure.y, pBrochure.z],
      placement: pBrochure
    },
    linkedin: {
      pos: [pLinkedin.x + 0.3, 4.4, pLinkedin.z + 13.0],
      target: [pLinkedin.x, 3.7, pLinkedin.z],
      anchor: [pLinkedin.x, pLinkedin.y, pLinkedin.z],
      placement: pLinkedin
    },
    web: {
      // Iconic I.M. Pei postcard view: unobstructed Desktop + Mobile demos (left-center) + glass octagonal pavilion (right)!
      pos: [pWeb.x - 0.6, 5.1, pWeb.z + 22.4],
      target: [pWeb.x + 1.8, 4.0, pWeb.z - 2.5],
      anchor: [pWeb.x, pWeb.y, pWeb.z],
      placement: pWeb
    }
  };
}

export const WAYPOINTS = buildWaypoints();

/**
 * Shared live world-space coordinates & heading vectors for the 3 cruising Wupeng boats.
 * Updated every frame by CruisingWupengBoats and consumed by CanalWaterAndAtmosphere
 * to render zero-geometry Kelvin V-wakes & bow ripples in the water shader.
 */
export const CRUISING_BOAT_STATES = [
  { x: 0, z: 999, dirX: 0, dirZ: -1, active: false },
  { x: 0, z: 999, dirX: 0, dirZ: -1, active: false },
  { x: 0, z: 999, dirX: 0, dirZ: -1, active: false },
  { x: 0, z: 999, dirX: 0, dirZ: -1, active: false }
];
