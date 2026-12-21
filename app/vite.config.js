import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs";

const SITE_ROOT = path.resolve(__dirname, "..");
const APP_ASSETS_DIR = path.join(SITE_ROOT, "assets", "app");

const MIME_MAP = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".wasm": "application/wasm",
  ".bin": "application/octet-stream"
};

/**
 * Safely cleans ONLY `../assets/app/` before every production build
 * so stale hashed JS/CSS chunks never pile up, while keeping root files
 * (`classic.html`, `hualan-demo.html`, `data/`, `assets/media/`) untouched.
 */
function cleanAppAssetsDirPlugin() {
  return {
    name: "clean-app-assets-dir",
    apply: "build",
    buildStart() {
      if (fs.existsSync(APP_ASSETS_DIR)) {
        for (const entry of fs.readdirSync(APP_ASSETS_DIR)) {
          fs.rmSync(path.join(APP_ASSETS_DIR, entry), { recursive: true, force: true });
        }
      }
    }
  };
}

function serveSiteRootAssets() {
  return {
    name: "serve-site-root-assets",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || req.url === "/" || req.url.startsWith("/src/") || req.url.startsWith("/@") || req.url.startsWith("/node_modules/")) {
          return next();
        }
        const cleanUrl = decodeURIComponent(req.url.split("?")[0]);
        if (
          cleanUrl.startsWith("/assets/") ||
          cleanUrl.startsWith("/data/") ||
          cleanUrl.endsWith(".html")
        ) {
          const fullPath = path.join(SITE_ROOT, cleanUrl.replace(/^\/+/, ""));
          if (fullPath.startsWith(SITE_ROOT) && fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
            const ext = path.extname(fullPath).toLowerCase();
            res.setHeader("Content-Type", MIME_MAP[ext] || "application/octet-stream");
            fs.createReadStream(fullPath).pipe(res);
            return;
          }
        }
        return next();
      });
    }
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), cleanAppAssetsDirPlugin(), serveSiteRootAssets()],
  publicDir: false,
  build: {
    outDir: SITE_ROOT,
    emptyOutDir: false,
    assetsDir: "assets/app",
    target: "es2020",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-three": ["three", "@react-three/fiber", "@react-three/drei"]
        }
      }
    }
  },
  server: {
    host: "127.0.0.1",
    port: 5173
  }
});
