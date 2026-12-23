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
  ".bin": "application/octet-stream",
  ".woff2": "font/woff2",
  ".woff": "font/woff"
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
      // Sync local subsetted WOFF2 fonts from app/public/fonts -> ../fonts so preloads & @font-face never 404!
      const srcFonts = path.join(__dirname, "public", "fonts");
      const dstFonts = path.join(SITE_ROOT, "fonts");
      if (fs.existsSync(srcFonts)) {
        fs.mkdirSync(dstFonts, { recursive: true });
        for (const f of fs.readdirSync(srcFonts)) {
          fs.copyFileSync(path.join(srcFonts, f), path.join(dstFonts, f));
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
          cleanUrl.startsWith("/fonts/") ||
          cleanUrl.endsWith(".html") ||
          cleanUrl.endsWith(".webp")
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
  resolve: {
    dedupe: ["react", "react-dom", "three", "@react-three/fiber", "@react-three/drei"]
  },
  plugins: [react(), cleanAppAssetsDirPlugin(), serveSiteRootAssets()],
  publicDir: false,
  build: {
    outDir: SITE_ROOT,
    emptyOutDir: false,
    assetsDir: "assets/app",
    target: "es2020",
    sourcemap: false,
    modulePreload: {
      // Keep first-screen 2D Handscroll truly 0-Three.js (do not eagerly preload 1MB vendor-three!)
      resolveDependencies: (_filename, deps) => deps.filter((d) => !d.includes("vendor-three"))
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("preload-helper") || id.includes("commonjsHelpers")) {
            return "vendor-react";
          }
          if (!id.includes("node_modules")) return undefined;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) {
            return "vendor-react";
          }
          if (
            /[\\/]node_modules[\\/](three|@react-three|three-stdlib|troika-|maath|suspend-react|react-reconciler|its-fine|zustand|camera-controls|hls\.js|ktx-parse|meshoptimizer)[\\/]/.test(
              id
            )
          ) {
            return "vendor-three";
          }
          return undefined;
        }
      }
    }
  },
  server: {
    host: "127.0.0.1",
    port: 5173
  }
});
