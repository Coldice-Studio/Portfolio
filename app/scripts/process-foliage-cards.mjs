/**
 * Converts the 4 pure-white-background Chinese ink-wash foliage illustrations
 * into crisp 512px transparent WebP Alpha Cards in assets/textures/foliage/.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "d:\\作品集\\portfolio-site\\assets\\textures\\foliage";
fs.mkdirSync(OUT_DIR, { recursive: true });

const INPUTS = [
  {
    name: "ink_pine.webp",
    src: "C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\17a62b16-c6bb-4012-b9a0-cd2c723838b2\\ink_pine_png_1797312993585.jpg"
  },
  {
    name: "ink_bamboo.webp",
    src: "C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\17a62b16-c6bb-4012-b9a0-cd2c723838b2\\ink_bamboo_1797312999031.jpg"
  },
  {
    name: "ink_willow.webp",
    src: "C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\17a62b16-c6bb-4012-b9a0-cd2c723838b2\\ink_willow_1797313004236.jpg"
  },
  {
    name: "ink_woodland.webp",
    src: "C:\\Users\\Administrator\\.gemini\\antigravity\\brain\\17a62b16-c6bb-4012-b9a0-cd2c723838b2\\ink_woodland_png_1797313011260.jpg"
  }
];

async function convertToAlphaCard({ name, src }) {
  const { data, info } = await sharp(src)
    .resize(512, 512, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.from(data);
  const w = info.width;
  const h = info.height;

  for (let i = 0; i < w * h; i++) {
    const idx = i * 4;
    const r = out[idx];
    const g = out[idx + 1];
    const b = out[idx + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    // Smooth white-paper-to-transparent keying with subtle ink-edge feathering
    // Pixels brighter than 242 -> transparent; darker ink strokes -> opaque!
    let alpha = 0;
    if (lum < 242) {
      alpha = Math.min(255, Math.round(((242 - lum) / 72) * 255));
      // De-fringe pale white halos by gently deepening semi-transparent edge RGB toward muted ink
      if (alpha < 240 && alpha > 0) {
        const k = alpha / 255;
        out[idx]     = Math.max(0, Math.min(255, Math.round((r - 250 * (1 - k)) / Math.max(0.28, k))));
        out[idx + 1] = Math.max(0, Math.min(255, Math.round((g - 250 * (1 - k)) / Math.max(0.28, k))));
        out[idx + 2] = Math.max(0, Math.min(255, Math.round((b - 246 * (1 - k)) / Math.max(0.28, k))));
      }
    }
    // Soft fade on very outer 6px margin to guarantee zero card border artifacts
    const px = i % w;
    const py = Math.floor(i / w);
    const edgeDist = Math.min(px, py, w - 1 - px, h - 1 - py);
    if (edgeDist < 6) {
      alpha = Math.round(alpha * (edgeDist / 6));
    }
    out[idx + 3] = alpha;
  }

  const outPath = path.join(OUT_DIR, name);
  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(outPath);

  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`  [FOLIAGE] assets/textures/foliage/${name} -> ${kb} KB`);
}

for (const item of INPUTS) {
  await convertToAlphaCard(item);
}
console.log("All 4 Chinese ink-wash foliage Alpha Cards ready!");
