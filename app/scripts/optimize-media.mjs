import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SITE_ROOT = path.resolve(import.meta.dirname, "..", "..");
const OPT_ROOT = path.join(SITE_ROOT, "assets", "media", "opt");
const TEX_ROOT = path.join(SITE_ROOT, "assets", "textures", "jiangnan");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function toWebp(srcRel, dstRel, opts = {}) {
  const src = path.join(SITE_ROOT, srcRel);
  const dst = path.join(SITE_ROOT, dstRel);
  if (!fs.existsSync(src)) {
    console.warn("[skip missing]", srcRel);
    return 0;
  }
  ensureDir(path.dirname(dst));
  let pipe = sharp(src, { pages: 1 });
  if (opts.width || opts.height) {
    pipe = pipe.resize({
      width: opts.width,
      height: opts.height,
      fit: opts.fit || "inside",
      withoutEnlargement: true
    });
  }
  const info = await pipe
    .webp({ quality: opts.quality || 78, effort: 5 })
    .toFile(dst);
  console.log(`  [webp] ${dstRel} -> ${(info.size / 1024).toFixed(1)} KB (${info.width}x${info.height})`);
  return info.size;
}

// Seeded deterministic PRNG for museum-grade painterly Jiangnan textures
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise2D(seed) {
  const rand = mulberry32(seed);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = p[i]; p[i] = p[j]; p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const grad = (h, x, y) => {
    const g = h & 7;
    const u = g < 4 ? x : y;
    const v = g < 4 ? y : x;
    return ((g & 1) ? -u : u) + ((g & 2) ? -2 * v : 2 * v);
  };
  function tileNoise(x, y, px, py) {
    const ix = ((Math.floor(x) % px) + px) % px;
    const iy = ((Math.floor(y) % py) + py) % py;
    const ix1 = (ix + 1) % px;
    const iy1 = (iy + 1) % py;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf), v = fade(yf);
    const aa = perm[(perm[ix & 255] + (iy & 255)) & 255];
    const ba = perm[(perm[ix1 & 255] + (iy & 255)) & 255];
    const ab = perm[(perm[ix & 255] + (iy1 & 255)) & 255];
    const bb = perm[(perm[ix1 & 255] + (iy1 & 255)) & 255];
    return lerp(
      lerp(grad(aa, xf, yf), grad(ba, xf - 1, yf), u),
      lerp(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u),
      v
    ) * 0.5 + 0.5;
  }
  function tileFbm(u, v, baseFreq, octaves = 4) {
    let val = 0, amp = 0.5, freq = baseFreq;
    for (let o = 0; o < octaves; o++) {
      val += tileNoise(u * freq, v * freq, freq, freq) * amp;
      freq *= 2;
      amp *= 0.5;
    }
    return val;
  }
  return { tileFbm };
}

async function saveRawWebp(buf, w, h, dstPath, quality = 84) {
  ensureDir(path.dirname(dstPath));
  const info = await sharp(buf, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality, effort: 5 })
    .toFile(dstPath);
  console.log(`  [tex] ${path.relative(SITE_ROOT, dstPath)} -> ${(info.size / 1024).toFixed(1)} KB (${w}x${h})`);
}

async function generateJiangnanTextures() {
  console.log("Generating museum-grade seamless Jiangnan textures...");
  const S = 512;

  // 1. Weathered Suzhou Lime Plaster (斑驳老粉墙: warm-ivory lime, vertical rain streaks, mottled damp patches, peeling grey mortar)
  {
    const buf = Buffer.alloc(S * S * 4);
    const n1 = makeNoise2D(20261);
    const n2 = makeNoise2D(20262);
    for (let y = 0; y < S; y++) {
      const v = y / S;
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const macro = n1.tileFbm(u, v, 4, 4);
        const micro = n2.tileFbm(u, v, 16, 3);
        const streak = n1.tileFbm(u * 4.0, v * 0.5, 4, 3);
        // Subtle aged cream-grey lime plaster matching reference image (#D7D5CB ~ #B9B7AB)
        let r = 216 - (macro - 0.5) * 34 - (micro - 0.5) * 18;
        let g = 214 - (macro - 0.5) * 32 - (micro - 0.5) * 17;
        let b = 204 - (macro - 0.5) * 28 - (micro - 0.5) * 16;

        // Vertical rain-wash stain streaks (雨水垂晕)
        const stain = Math.max(0, (streak - 0.56) * 2.2) * (0.45 + 0.55 * macro);
        r -= stain * 48;
        g -= stain * 44;
        b -= stain * 40;

        // Exposed damp grey lime-brick under-patches (剥落灰斑)
        const peel = Math.max(0, (macro * 0.72 + micro * 0.28) - 0.68) * 3.8;
        if (peel > 0) {
          const p = Math.min(1, peel);
          r = r * (1 - p * 0.42) + 96 * (p * 0.42);
          g = g * (1 - p * 0.40) + 98 * (p * 0.40);
          b = b * (1 - p * 0.38) + 92 * (p * 0.38);
        }

        const idx = (y * S + x) * 4;
        buf[idx] = Math.max(20, Math.min(242, Math.round(r)));
        buf[idx + 1] = Math.max(20, Math.min(240, Math.round(g)));
        buf[idx + 2] = Math.max(20, Math.min(234, Math.round(b)));
        buf[idx + 3] = 255;
      }
    }
    await saveRawWebp(buf, S, S, path.join(TEX_ROOT, "plaster_albedo.webp"), 85);
  }

  // 2. Wet Xiaoqingwa Dark Clay Roof Tiles (湿润小青瓦: deep charcoal-slate barrel troughs + overlap step lines)
  {
    const buf = Buffer.alloc(S * S * 4);
    const n1 = makeNoise2D(30311);
    const cols = 16;
    const rows = 20;
    for (let y = 0; y < S; y++) {
      const v = y / S;
      const rowPos = (v * rows) % 1;
      const rowIdx = Math.floor(v * rows);
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const colPos = (u * cols) % 1;
        const colIdx = Math.floor(u * cols);
        // Barrel tile arch profile: darker recessed trough at 0/1, soft sheen crown at 0.5
        const barrel = Math.sin(colPos * Math.PI);
        const troughAO = Math.pow(barrel, 0.55);
        // Horizontal tile overlap lip shadow
        const lipShadow = rowPos < 0.14 ? 0.58 + (rowPos / 0.14) * 0.42 : 1.0;
        const lipHighlight = rowPos > 0.86 ? 1.0 + ((rowPos - 0.86) / 0.14) * 0.16 : 1.0;
        const tileVar = ((Math.sin(colIdx * 12.9898 + rowIdx * 78.233) * 43758.5453) % 1 + 1) % 1;
        const weather = n1.tileFbm(u, v, 4, 3);

        const base = (36 + tileVar * 14 + weather * 12) * troughAO * lipShadow * lipHighlight;
        // Subtle moss patina in deep troughs
        const moss = (1 - troughAO) * Math.max(0, weather - 0.52) * 24;
        const idx = (y * S + x) * 4;
        buf[idx] = Math.max(12, Math.min(115, Math.round(base * 0.94)));
        buf[idx + 1] = Math.max(14, Math.min(120, Math.round(base * 0.98 + moss * 0.65)));
        buf[idx + 2] = Math.max(15, Math.min(125, Math.round(base * 1.02)));
        buf[idx + 3] = 255;
      }
    }
    await saveRawWebp(buf, S, S, path.join(TEX_ROOT, "roof_tiles_albedo.webp"), 85);
  }

  // 3. Aged Dark Chestnut Timber (老栗壳木: deep warm walnut-charcoal planks & wood grain matching reference cottages)
  {
    const buf = Buffer.alloc(S * S * 4);
    const n1 = makeNoise2D(40421);
    const planks = 8;
    for (let y = 0; y < S; y++) {
      const v = y / S;
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const px = (u * planks) % 1;
        const pIdx = Math.floor(u * planks);
        const seam = (px < 0.04 || px > 0.96) ? 0.48 : 1.0;
        const grain = n1.tileFbm(u * 6.0, v * 0.75, 4, 4);
        const streak = Math.sin((u * 42 + grain * 5.0) * Math.PI) * 0.5 + 0.5;
        const plankTone = 0.88 + (((pIdx * 37) % 11) / 11) * 0.24;

        const lum = (48 + grain * 26 + streak * 10) * seam * plankTone;
        const idx = (y * S + x) * 4;
        buf[idx] = Math.max(14, Math.min(110, Math.round(lum * 1.12)));
        buf[idx + 1] = Math.max(12, Math.min(96, Math.round(lum * 0.92)));
        buf[idx + 2] = Math.max(10, Math.min(82, Math.round(lum * 0.74)));
        buf[idx + 3] = 255;
      }
    }
    await saveRawWebp(buf, S, S, path.join(TEX_ROOT, "timber_albedo.webp"), 85);
  }

  // 4. Wet Antique Blue-Stone Ashlar & Flagstone (古朴湿青石条块与石缝青苔)
  {
    const buf = Buffer.alloc(S * S * 4);
    const n1 = makeNoise2D(50531);
    const n2 = makeNoise2D(50532);
    const rows = 10;
    const cols = 5;
    for (let y = 0; y < S; y++) {
      const v = y / S;
      const rIdx = Math.floor(v * rows);
      const ry = (v * rows) % 1;
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const stagger = (rIdx % 2) * 0.5;
        const cu = (u * cols + stagger) % cols;
        const cIdx = Math.floor(cu);
        const cx = cu % 1;

        const isJoint = ry < 0.065 || ry > 0.935 || cx < 0.035 || cx > 0.965;
        const bevel = Math.min(1, Math.min(ry / 0.14, (1 - ry) / 0.14, cx / 0.08, (1 - cx) / 0.08));
        const stoneHash = ((Math.sin(cIdx * 23.1 + rIdx * 91.7) * 43758.5453) % 1 + 1) % 1;
        const tex = n1.tileFbm(u, v, 8, 4);
        const mossN = n2.tileFbm(u, v, 4, 3);

        let r, g, b;
        if (isJoint) {
          const moss = Math.max(0, mossN - 0.38) * 1.4;
          r = 34 + moss * 12;
          g = 39 + moss * 26;
          b = 36 + moss * 10;
        } else {
          const base = (86 + stoneHash * 28 + (tex - 0.5) * 32) * (0.76 + bevel * 0.24);
          const damp = Math.max(0, mossN - 0.54) * 0.45;
          r = base * (0.94 - damp * 0.26);
          g = base * (0.97 - damp * 0.14);
          b = base * (0.92 - damp * 0.24);
        }
        const idx = (y * S + x) * 4;
        buf[idx] = Math.max(16, Math.min(180, Math.round(r)));
        buf[idx + 1] = Math.max(18, Math.min(185, Math.round(g)));
        buf[idx + 2] = Math.max(16, Math.min(180, Math.round(b)));
        buf[idx + 3] = 255;
      }
    }
    await saveRawWebp(buf, S, S, path.join(TEX_ROOT, "bluestone_albedo.webp"), 85);
  }

  // 5. Suzhou Wood Lattice Window (苏式格扇花窗: crisp dark chestnut mullions + warm shadowy translucent interior)
  {
    const buf = Buffer.alloc(S * S * 4);
    const n1 = makeNoise2D(60641);
    for (let y = 0; y < S; y++) {
      const v = y / S;
      for (let x = 0; x < S; x++) {
        const u = x / S;
        const border = u < 0.07 || u > 0.93 || v < 0.07 || v > 0.93;
        const midRail = Math.abs(v - 0.62) < 0.032;
        const vertStile = ((u * 4) % 1) < 0.065 || ((u * 4) % 1) > 0.935;
        const fineV = v < 0.62 && (((u * 16) % 1) < 0.16 || ((u * 16) % 1) > 0.84);
        const fineH = v < 0.62 && (((v * 12) % 1) < 0.14 || ((v * 12) % 1) > 0.86);
        const lowerPanel = v >= 0.62;
        const grain = n1.tileFbm(u * 4, v * 4, 4, 3);

        let r, g, b;
        if (border || midRail || vertStile || fineV || fineH) {
          const lum = 44 + grain * 18;
          r = lum * 1.15; g = lum * 0.92; b = lum * 0.72;
        } else if (lowerPanel) {
          const lum = 36 + grain * 14;
          r = lum * 1.12; g = lum * 0.90; b = lum * 0.72;
        } else {
          // Deep shaded interior room behind paper/glass lattice (recessed dark amber-slate)
          const depth = 24 + (1 - v) * 16 + grain * 10;
          r = depth * 1.04; g = depth * 0.98; b = depth * 0.88;
        }
        const idx = (y * S + x) * 4;
        buf[idx] = Math.round(r);
        buf[idx + 1] = Math.round(g);
        buf[idx + 2] = Math.round(b);
        buf[idx + 3] = 255;
      }
    }
    await saveRawWebp(buf, S, S, path.join(TEX_ROOT, "lattice_window.webp"), 85);
  }
}

async function main() {
  ensureDir(OPT_ROOT);
  ensureDir(TEX_ROOT);

  console.log("1. Optimizing Resume Company Logos (Stage 1 First Paint < 40KB total)...");
  await toWebp("assets/media/logos/hualan.png", "assets/media/opt/logos/hualan.webp", { width: 220, quality: 84 });
  await toWebp("assets/media/logos/rx.png", "assets/media/opt/logos/rx.webp", { width: 220, quality: 84 });
  await toWebp("assets/media/logos/jinmao.png", "assets/media/opt/logos/jinmao.webp", { width: 220, quality: 84 });
  await toWebp("assets/media/logos/gcl.png", "assets/media/opt/logos/gcl.webp", { width: 220, quality: 84 });

  console.log("2. Generating Ultra-Light 3D Scene Exhibit Thumbnails (<= 512px WebP)...");
  let sceneThumbTotal = 0;
  // Eliminate 9.5 MB GIF from 3D scene! Extract crisp WebP poster frame
  sceneThumbTotal += await toWebp("assets/media/linkedin/post-1-cphi-milan.gif", "assets/media/opt/thumbs/li1.webp", { width: 512, quality: 78 });
  sceneThumbTotal += await toWebp("assets/media/linkedin/post-2-connect.jpg", "assets/media/opt/thumbs/li2.webp", { width: 512, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/linkedin/post-4-guangfeng.jpg", "assets/media/opt/thumbs/li4.webp", { width: 512, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/posters/cphi-europe.jpg", "assets/media/opt/thumbs/poster1.webp", { width: 512, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/posters/usa-invitation.jpg", "assets/media/opt/thumbs/poster2.webp", { width: 512, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/posters/russia-poster.jpg", "assets/media/opt/thumbs/poster3.webp", { width: 512, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/medgraph-poster.jpg", "assets/media/opt/thumbs/codeCov.webp", { width: 640, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/cphi-recap-poster.jpg", "assets/media/opt/thumbs/expoCov.webp", { width: 640, quality: 76 });
  sceneThumbTotal += await toWebp("assets/media/hualan-preview-desktop.jpg", "assets/media/opt/thumbs/webDesk.webp", { width: 720, quality: 80 });
  sceneThumbTotal += await toWebp("assets/media/hualan-preview-mobile.jpg", "assets/media/opt/thumbs/webMob.webp", { width: 420, quality: 80 });

  for (let i = 1; i <= 10; i++) {
    const num = String(i).padStart(2, "0");
    sceneThumbTotal += await toWebp(
      `assets/media/brochure/page-${num}.jpg`,
      `assets/media/opt/thumbs/bro${num}.webp`,
      { width: 420, quality: 76 }
    );
  }
  console.log(`  => Total ALL 20 3D scene exhibit thumbnails: ${(sceneThumbTotal / 1024).toFixed(1)} KB (was 13,500+ KB!)`);

  console.log("3. Generating HD Modal WebP Assets (lazy-loaded on click)...");
  await toWebp("assets/media/posters/cphi-europe.jpg", "assets/media/opt/hd/poster-cphi-europe.webp", { width: 1400, quality: 82 });
  await toWebp("assets/media/posters/usa-invitation.jpg", "assets/media/opt/hd/poster-usa-invitation.webp", { width: 1400, quality: 82 });
  await toWebp("assets/media/posters/russia-poster.jpg", "assets/media/opt/hd/poster-russia.webp", { width: 1400, quality: 82 });
  for (let i = 1; i <= 10; i++) {
    const num = String(i).padStart(2, "0");
    await toWebp(`assets/media/brochure/page-${num}.jpg`, `assets/media/opt/hd/brochure-${num}.webp`, { width: 1280, quality: 82 });
  }

  await generateJiangnanTextures();
  console.log("Media & Jiangnan texture optimization complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
