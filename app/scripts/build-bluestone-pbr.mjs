/**
 * Build seamless wet mossy Suzhou bluestone road PBR textures (Albedo + Normal + Roughness)
 * directly from the user's reference photo (media_1797326075619_fad3bc02.jpg).
 */
import sharp from "sharp";
import path from "path";

const SRC = "C:/Users/Administrator/.gemini/antigravity/brain/17a62b16-c6bb-4012-b9a0-cd2c723838b2/.user_uploaded/media_1797326075619_fad3bc02.jpg";
const OUT_DIR = "d:/作品集/portfolio-site/assets/textures/jiangnan";
const SIZE = 1024;

async function main() {
  const { data, info } = await sharp(SRC)
    .resize(SIZE, SIZE, { fit: "cover" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;

  // Build height field from luminance + moss-joint detection
  const height = new Float32Array(w * h);
  const roughBuf = Buffer.alloc(w * h * 3);
  const normBuf = Buffer.alloc(w * h * 3);

  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4] / 255;
    const g = data[i * 4 + 1] / 255;
    const b = data[i * 4 + 2] / 255;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const moss = Math.max(0, (g - r) * 3.0 + (g - b) * 2.5);
    // Dark mortar/moss joints are recessed; stone slabs are raised!
    const hVal = Math.max(0, Math.min(1, lum * 1.18 - moss * 0.45));
    height[i] = hVal;

    // Wet rain-slick stone tops have lower roughness (0.36..0.58); joints & moss stay matte (0.94)
    const isJoint = lum < 0.24 || moss > 0.14;
    const rough = isJoint
      ? 0.94
      : Math.max(0.32, Math.min(0.76, 0.68 - (lum - 0.28) * 0.72));
    const rb = Math.round(rough * 255);
    roughBuf[i * 3] = rb;
    roughBuf[i * 3 + 1] = rb;
    roughBuf[i * 3 + 2] = rb;
  }

  // Compute Sobel tangent-space Normal Map (wrapped edges for seamless tiling!)
  const strength = 3.2;
  const H = (x, y) => height[((y + h) % h) * w + ((x + w) % w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = H(x - 1, y - 1);
      const t = H(x, y - 1);
      const tr = H(x + 1, y - 1);
      const l = H(x - 1, y);
      const r = H(x + 1, y);
      const bl = H(x - 1, y + 1);
      const b = H(x, y + 1);
      const br = H(x + 1, y + 1);

      const dX = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dY = (bl + 2 * b + br) - (tl + 2 * t + tr);
      let nx = -dX * strength;
      let ny = -dY * strength;
      let nz = 1.0;
      const inv = 1.0 / Math.hypot(nx, ny, nz);
      nx *= inv;
      ny *= inv;
      nz *= inv;

      const idx = (y * w + x) * 3;
      normBuf[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      normBuf[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normBuf[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
    }
  }

  // Export Albedo (gently lifted slightly so overcast rain doesn't crush it to black)
  await sharp(SRC)
    .resize(SIZE, SIZE, { fit: "cover" })
    .modulate({ brightness: 1.08, saturation: 0.92 })
    .webp({ quality: 84 })
    .toFile(path.join(OUT_DIR, "bluestone_road_albedo.webp"));

  await sharp(normBuf, { raw: { width: w, height: h, channels: 3 } })
    .webp({ quality: 82 })
    .toFile(path.join(OUT_DIR, "bluestone_road_normal.webp"));

  await sharp(roughBuf, { raw: { width: w, height: h, channels: 3 } })
    .webp({ quality: 78 })
    .toFile(path.join(OUT_DIR, "bluestone_road_rough.webp"));

  console.log("Bluestone road PBR textures generated successfully!");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
