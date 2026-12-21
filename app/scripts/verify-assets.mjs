/**
 * Pre-build Asset Integrity & Exact-Case Path Validator
 * Scans app/src/** for all referenced assets/... (.glb, .webp, .wasm, .mp4, .png, .jpg)
 * and verifies every file exists on disk with exact case (preventing GitHub Pages 404s!).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(APP_ROOT, "..");
const SRC_DIR = path.join(APP_ROOT, "src");

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(js|jsx|ts|tsx|css)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

function existsExactCase(absPath) {
  if (!fs.existsSync(absPath)) return false;
  const rel = path.relative(SITE_ROOT, absPath);
  const parts = rel.split(path.sep);
  let cur = SITE_ROOT;
  for (const part of parts) {
    const entries = fs.readdirSync(cur);
    if (!entries.includes(part)) return false;
    cur = path.join(cur, part);
  }
  return true;
}

const referenced = new Set();
const assetRegex = /["'`](assets\/[A-Za-z0-9_\-./]+\.(?:glb|gltf|webp|png|jpg|jpeg|mp4|wasm|js))(?:\?[A-Za-z0-9_=.-]+)?["'`]/g;

for (const file of walkFiles(SRC_DIR)) {
  const txt = fs.readFileSync(file, "utf8");
  let m;
  while ((m = assetRegex.exec(txt)) !== null) {
    referenced.add(m[1]);
  }
}

// Always validate local Draco decoder files
referenced.add("assets/draco/draco_decoder.wasm");
referenced.add("assets/draco/draco_wasm_wrapper.js");

const missing = [];
for (const relPath of [...referenced].sort()) {
  const full = path.join(SITE_ROOT, relPath);
  if (!existsExactCase(full)) {
    missing.push(relPath);
  }
}

if (missing.length > 0) {
  console.error("[verify-assets] FAILED — missing or case-mismatched assets:");
  for (const p of missing) console.error("  - " + p);
  process.exit(1);
}

console.log(`[verify-assets] PASS — verified ${referenced.size} asset paths with exact case.`);
