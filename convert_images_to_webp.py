#!/usr/bin/env python3
"""
Batch-convert all .png / .jpg / .jpeg images under assets/ to .webp (quality=82, method=6),
update references in data/*.js, app/src/**, and app/index.html, and remove the replaced originals.
"""
import os
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent
ASSETS_DIR = ROOT / "assets"
TEXT_GLOBS = [
    "data/**/*.js",
    "data/**/*.json",
    "app/src/**/*.js",
    "app/src/**/*.jsx",
    "app/src/**/*.css",
    "app/index.html",
    "assets/css/**/*.css",
]

SKIP_NAMES = {"favicon.png", "apple-touch-icon.png"}
EXTS = {".png", ".jpg", ".jpeg"}

def main():
    converted = {}  # old_rel_posix -> new_rel_posix
    old_bytes = 0
    new_bytes = 0

    for path in sorted(ASSETS_DIR.rglob("*")):
        if not path.is_file():
            continue
        if path.suffix.lower() not in EXTS:
            continue
        if path.name.lower() in SKIP_NAMES:
            continue

        rel_old = path.relative_to(ROOT).as_posix()
        webp_path = path.with_suffix(".webp")
        rel_new = webp_path.relative_to(ROOT).as_posix()

        try:
            orig_size = path.stat().st_size
            with Image.open(path) as im:
                if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
                    im = im.convert("RGBA")
                else:
                    im = im.convert("RGB")
                im.save(webp_path, "WEBP", quality=82, method=6)
            new_size = webp_path.stat().st_size
            old_bytes += orig_size
            new_bytes += new_size
            converted[rel_old] = rel_new
        except Exception as exc:
            print(f"[SKIP] {rel_old}: {exc}")

    if not converted:
        print("All images under assets/ are already .webp (nothing to convert).")
        return

    # Update references across config/source files
    # Sort longest-first to avoid partial replacement collisions
    pairs = sorted(converted.items(), key=lambda kv: len(kv[0]), reverse=True)
    updated_files = 0

    seen_files = set()
    for pattern in TEXT_GLOBS:
        for tf in ROOT.glob(pattern):
            if not tf.is_file() or tf in seen_files:
                continue
            seen_files.add(tf)
            try:
                content = tf.read_text(encoding="utf-8")
            except Exception:
                continue
            new_content = content
            for old_rel, new_rel in pairs:
                if old_rel in new_content:
                    new_content = new_content.replace(old_rel, new_rel)
                # Also handle filename-only or ./ prefixed references if present
                old_no_assets = old_rel[len("assets/"):] if old_rel.startswith("assets/") else old_rel
                new_no_assets = new_rel[len("assets/"):] if new_rel.startswith("assets/") else new_rel
                if old_no_assets in new_content:
                    new_content = new_content.replace(old_no_assets, new_no_assets)
            if new_content != content:
                tf.write_text(new_content, encoding="utf-8")
                updated_files += 1
                print(f"[UPDATED] {tf.relative_to(ROOT).as_posix()}")

    # Remove replaced originals only after .webp exists
    removed = 0
    for old_rel, new_rel in converted.items():
        old_p = ROOT / old_rel
        new_p = ROOT / new_rel
        if new_p.exists() and new_p.stat().st_size > 0 and old_p.exists():
            old_p.unlink()
            removed += 1

    saved_mb = (old_bytes - new_bytes) / (1024 * 1024)
    pct = (1 - new_bytes / max(1, old_bytes)) * 100
    print(f"\nDONE: converted {len(converted)} images to .webp, updated {updated_files} files, removed {removed} old files.")
    print(f"Size: {old_bytes/(1024*1024):.2f} MB -> {new_bytes/(1024*1024):.2f} MB (saved {saved_mb:.2f} MB / -{pct:.1f}%)")

if __name__ == "__main__":
    main()
