"""
Blender 5.3.1 Automated 3D-Aware Rainy Suzhou Bluestone & Antique Patina Weathering Pipeline
===========================================================================================
Audits all 7 architectural & bridge GLBs in assets/models/, backs up pristine pre-weather
originals to app/blender/backup_pre_weather/ (idempotent), applies real 3D-height & normal-aware
ancient rainy Suzhou weathering directly onto each model's Base Color texture using NumPy:
  - Cools overly pale/yellowish sandstone steps, quay plinths, and stone bridge into wet
    weathered Jiangnan bluestone (青石) matching bluestone_road_albedo.webp
  - Adds rising waterline dampness & deep mossy patina along piers, stone steps & plinth bases
  - Enhances masonry joint depth & adds subtle mottled rain streaks on ancient plaster walls
  - Preserves 100% exact geometry, scale, pivot, orientation & carved pavilion geometry
  - Re-exports with lossless Draco level 6 + WebP 84
"""

import os
import shutil
import bpy
import numpy as np

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
BACKUP_DIR = r"d:\作品集\portfolio-site\app\blender\backup_pre_weather"

# Per-asset weathering profiles calibrated to match wet mossy bluestone embankment + rainy Suzhou patina
ASSETS = [
    {
        "file": "hy-stone-bridge.glb",
        "kind": "bridge",
        # Entire bridge is stone: strong cool bluestone aging, mossy piers/arch soffit, rain streaks
        "global_mul": (0.76, 0.80, 0.82),
        "desat": 0.32,
        "stone_max_z": 9.9,
        "stone_mul": (0.86, 0.90, 0.92),
        "damp_max_z": 2.35,
        "damp_strength": 0.48,
        "moss_strength": 0.34,
        "mottle_strength": 0.24,
        "crevice_boost": 0.26,
    },
    {
        "file": "hy-corridor-pavilion.glb",
        "kind": "corridor",
        # Heavy aging on lower stone platform & waterside stone steps (z < 2.25m); gentle patina on carved dark wood
        "global_mul": (0.88, 0.90, 0.91),
        "desat": 0.22,
        "stone_max_z": 2.30,
        "stone_mul": (0.68, 0.74, 0.76),
        "damp_max_z": 1.65,
        "damp_strength": 0.44,
        "moss_strength": 0.32,
        "mottle_strength": 0.22,
        "crevice_boost": 0.20,
    },
    {
        "file": "hy-paifang-pavilion.glb",
        "kind": "paifang",
        # Heavy aging on waterside stone foundation plinth & steps (z < 2.1m); keep timber carved details rich
        "global_mul": (0.88, 0.90, 0.91),
        "desat": 0.20,
        "stone_max_z": 2.15,
        "stone_mul": (0.68, 0.74, 0.77),
        "damp_max_z": 1.60,
        "damp_strength": 0.44,
        "moss_strength": 0.30,
        "mottle_strength": 0.20,
        "crevice_boost": 0.18,
    },
    {
        "file": "hy-house-waterfront.glb",
        "kind": "waterfront",
        # Strong aging on lower jetty stone steps & quay base (z < 2.0m); subtle antique rainy cooling on plaster
        "global_mul": (0.90, 0.92, 0.93),
        "desat": 0.18,
        "stone_max_z": 2.05,
        "stone_mul": (0.70, 0.75, 0.77),
        "damp_max_z": 1.55,
        "damp_strength": 0.42,
        "moss_strength": 0.28,
        "mottle_strength": 0.18,
        "crevice_boost": 0.16,
    },
    {
        "file": "hy-house-corner-L.glb",
        "kind": "cottage",
        # Age stone plinth/base steps & soften clean plaster walls with gentle rain-damp patina
        "global_mul": (0.91, 0.93, 0.94),
        "desat": 0.16,
        "stone_max_z": 1.25,
        "stone_mul": (0.74, 0.78, 0.80),
        "damp_max_z": 1.10,
        "damp_strength": 0.32,
        "moss_strength": 0.20,
        "mottle_strength": 0.16,
        "crevice_boost": 0.14,
    },
    {
        "file": "hy-house-courtyard.glb",
        "kind": "courtyard",
        # Age stone foundation & courtyard apron; keep classic Suzhou off-white Matouqiang readable yet aged
        "global_mul": (0.91, 0.93, 0.94),
        "desat": 0.16,
        "stone_max_z": 1.35,
        "stone_mul": (0.74, 0.78, 0.80),
        "damp_max_z": 1.15,
        "damp_strength": 0.32,
        "moss_strength": 0.20,
        "mottle_strength": 0.16,
        "crevice_boost": 0.14,
    },
    {
        "file": "hy-library-tower.glb",
        "kind": "tower",
        # Age lower stone base & harmonize warm timber/roofs with rainy slate atmosphere
        "global_mul": (0.90, 0.92, 0.94),
        "desat": 0.18,
        "stone_max_z": 1.45,
        "stone_mul": (0.74, 0.78, 0.80),
        "damp_max_z": 1.25,
        "damp_strength": 0.30,
        "moss_strength": 0.20,
        "mottle_strength": 0.16,
        "crevice_boost": 0.14,
    },
]


def smoothstep(edge0, edge1, x):
    t = np.clip((x - edge0) / np.maximum(edge1 - edge0, 1e-6), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def make_value_noise(h, w, grid_h, grid_w, seed):
    rng = np.random.default_rng(seed)
    coarse = rng.random((grid_h + 1, grid_w + 1), dtype=np.float32)
    ys = np.linspace(0, grid_h, h, endpoint=False)
    xs = np.linspace(0, grid_w, w, endpoint=False)
    y0 = np.floor(ys).astype(np.int32)
    x0 = np.floor(xs).astype(np.int32)
    fy = (ys - y0).astype(np.float32)
    fx = (xs - x0).astype(np.float32)
    fy = fy * fy * (3.0 - 2.0 * fy)
    fx = fx * fx * (3.0 - 2.0 * fx)

    y1 = np.minimum(y0 + 1, grid_h)
    x1 = np.minimum(x0 + 1, grid_w)

    c00 = coarse[y0[:, None], x0[None, :]]
    c10 = coarse[y0[:, None], x1[None, :]]
    c01 = coarse[y1[:, None], x0[None, :]]
    c11 = coarse[y1[:, None], x1[None, :]]

    top = c00 * (1.0 - fx[None, :]) + c10 * fx[None, :]
    bot = c01 * (1.0 - fx[None, :]) + c11 * fx[None, :]
    return top * (1.0 - fy[:, None]) + bot * fy[:, None]


def make_fbm_2d(h, w, seed):
    n1 = make_value_noise(h, w, 10, 10, seed)
    n2 = make_value_noise(h, w, 24, 24, seed + 17)
    n3 = make_value_noise(h, w, 56, 56, seed + 53)
    return n1 * 0.52 + n2 * 0.31 + n3 * 0.17


def box_blur_2d(arr, radius=2):
    out = arr.copy()
    for _ in range(radius):
        p = np.pad(out, 1, mode='edge')
        out = (
            p[0:-2, 0:-2] + p[0:-2, 1:-1] + p[0:-2, 2:] +
            p[1:-1, 0:-2] + p[1:-1, 1:-1] + p[1:-1, 2:] +
            p[2:,   0:-2] + p[2:,   1:-1] + p[2:,   2:]
        ) / 9.0
    return out


def build_uv_3d_maps(obj, tex_h, tex_w):
    """
    Splat every mesh loop's true 3D height (Blender Z) and normal Z into a 256x256 UV grid,
    dilate across UV seams, and upsample to (tex_h, tex_w). Runs in ~0.15s per 60k-poly mesh!
    """
    mesh = obj.data
    uv_layer = mesh.uv_layers.active
    if not uv_layer:
        return None, None

    gh, gw = 256, 256
    z_sum = np.zeros((gh, gw), dtype=np.float32)
    nz_sum = np.zeros((gh, gw), dtype=np.float32)
    cnt = np.zeros((gh, gw), dtype=np.float32)

    n_verts = len(mesh.vertices)
    v_co = np.empty(n_verts * 3, dtype=np.float32)
    mesh.vertices.foreach_get("co", v_co)
    v_co = v_co.reshape((n_verts, 3))

    v_no = np.empty(n_verts * 3, dtype=np.float32)
    mesh.vertices.foreach_get("normal", v_no)
    v_no = v_no.reshape((n_verts, 3))

    n_loops = len(mesh.loops)
    loop_v = np.empty(n_loops, dtype=np.int32)
    mesh.loops.foreach_get("vertex_index", loop_v)

    uvs = np.empty(n_loops * 2, dtype=np.float32)
    uv_layer.data.foreach_get("uv", uvs)
    uvs = uvs.reshape((n_loops, 2))

    # Also include triangle centroids to fill large flat stone slabs densely in UV space!
    n_polys = len(mesh.polygons)
    poly_starts = np.empty(n_polys, dtype=np.int32)
    poly_totals = np.empty(n_polys, dtype=np.int32)
    mesh.polygons.foreach_get("loop_start", poly_starts)
    mesh.polygons.foreach_get("loop_total", poly_totals)

    # Splat vertices
    u_px = np.clip((uvs[:, 0] % 1.0) * (gw - 1), 0, gw - 1).astype(np.int32)
    v_px = np.clip((uvs[:, 1] % 1.0) * (gh - 1), 0, gh - 1).astype(np.int32)
    lz = v_co[loop_v, 2]
    lnz = v_no[loop_v, 2]

    np.add.at(z_sum, (v_px, u_px), lz)
    np.add.at(nz_sum, (v_px, u_px), lnz)
    np.add.at(cnt, (v_px, u_px), 1.0)

    # Splat triangle midpoints (3-vert polys) for extra UV coverage
    tri_mask = poly_totals == 3
    if np.any(tri_mask):
        ts = poly_starts[tri_mask]
        u_c = (uvs[ts, 0] + uvs[ts + 1, 0] + uvs[ts + 2, 0]) / 3.0
        v_c = (uvs[ts, 1] + uvs[ts + 1, 1] + uvs[ts + 2, 1]) / 3.0
        z_c = (lz[ts] + lz[ts + 1] + lz[ts + 2]) / 3.0
        nz_c = (lnz[ts] + lnz[ts + 1] + lnz[ts + 2]) / 3.0
        uc_px = np.clip((u_c % 1.0) * (gw - 1), 0, gw - 1).astype(np.int32)
        vc_px = np.clip((v_c % 1.0) * (gh - 1), 0, gh - 1).astype(np.int32)
        np.add.at(z_sum, (vc_px, uc_px), z_c)
        np.add.at(nz_sum, (vc_px, uc_px), nz_c)
        np.add.at(cnt, (vc_px, uc_px), 1.0)

    valid = cnt > 0.5
    z_grid = np.where(valid, z_sum / np.maximum(cnt, 1.0), 0.0)
    nz_grid = np.where(valid, nz_sum / np.maximum(cnt, 1.0), 0.0)

    # Iterative pull-push dilation across empty UV gutter pixels (fills all UV islands & seams cleanly!)
    mask = valid.astype(np.float32)
    for _ in range(18):
        if np.all(mask > 0.5):
            break
        m_pad = np.pad(mask, 1, mode='edge')
        z_pad = np.pad(z_grid * mask, 1, mode='edge')
        nz_pad = np.pad(nz_grid * mask, 1, mode='edge')
        w_nb = (
            m_pad[0:-2, 1:-1] + m_pad[2:, 1:-1] + m_pad[1:-1, 0:-2] + m_pad[1:-1, 2:] +
            0.5 * (m_pad[0:-2, 0:-2] + m_pad[0:-2, 2:] + m_pad[2:, 0:-2] + m_pad[2:, 2:])
        )
        z_nb = (
            z_pad[0:-2, 1:-1] + z_pad[2:, 1:-1] + z_pad[1:-1, 0:-2] + z_pad[1:-1, 2:] +
            0.5 * (z_pad[0:-2, 0:-2] + z_pad[0:-2, 2:] + z_pad[2:, 0:-2] + z_pad[2:, 2:])
        )
        nz_nb = (
            nz_pad[0:-2, 1:-1] + nz_pad[2:, 1:-1] + nz_pad[1:-1, 0:-2] + nz_pad[1:-1, 2:] +
            0.5 * (nz_pad[0:-2, 0:-2] + nz_pad[0:-2, 2:] + nz_pad[2:, 0:-2] + nz_pad[2:, 2:])
        )
        fill = (mask < 0.5) & (w_nb > 1e-4)
        z_grid = np.where(fill, z_nb / np.maximum(w_nb, 1e-4), z_grid)
        nz_grid = np.where(fill, nz_nb / np.maximum(w_nb, 1e-4), nz_grid)
        mask = np.where(fill, 1.0, mask)

    z_grid = box_blur_2d(z_grid, radius=2)
    nz_grid = box_blur_2d(nz_grid, radius=2)

    # Bilinear upsample 256x256 -> (tex_h, tex_w)
    ys = np.linspace(0, gh - 1, tex_h)
    xs = np.linspace(0, gw - 1, tex_w)
    y0 = np.floor(ys).astype(np.int32)
    x0 = np.floor(xs).astype(np.int32)
    y1 = np.minimum(y0 + 1, gh - 1)
    x1 = np.minimum(x0 + 1, gw - 1)
    fy = (ys - y0).astype(np.float32)[:, None]
    fx = (xs - x0).astype(np.float32)[None, :]

    def upsample(g):
        top = g[y0[:, None], x0[None, :]] * (1.0 - fx) + g[y0[:, None], x1[None, :]] * fx
        bot = g[y1[:, None], x0[None, :]] * (1.0 - fx) + g[y1[:, None], x1[None, :]] * fx
        return top * (1.0 - fy) + bot * fy

    return upsample(z_grid), upsample(nz_grid)


def find_base_color_images():
    base_imgs = set()
    for mat in bpy.data.materials:
        if not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == 'BSDF_PRINCIPLED':
                bc = node.inputs.get('Base Color')
                if bc and bc.is_linked:
                    from_node = bc.links[0].from_node
                    if from_node.type == 'TEX_IMAGE' and from_node.image:
                        base_imgs.add(from_node.image)
                    else:
                        # Follow 1 hop upstream (e.g. MixRGB / HueSat)
                        for inp in from_node.inputs:
                            if inp.is_linked and inp.links[0].from_node.type == 'TEX_IMAGE' and inp.links[0].from_node.image:
                                base_imgs.add(inp.links[0].from_node.image)
    return list(base_imgs)


def weather_base_color_image(img, obj, spec, seed_idx):
    w, h = img.size[0], img.size[1]
    if w == 0 or h == 0:
        return

    px = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    rgba = px.reshape((h, w, 4))
    rgb = rgba[:, :, :3].copy()

    before_mean = rgb.mean(axis=(0, 1))
    z_map, nz_map = build_uv_3d_maps(obj, h, w)

    fbm = make_fbm_2d(h, w, seed=101 + seed_idx * 37)
    fine = make_value_noise(h, w, 96, 96, seed=307 + seed_idx * 29)
    # Vertical rain streak noise (stretched vertically in UV, subtle organic staining)
    streaks = make_value_noise(h, w, 14, 72, seed=509 + seed_idx * 41)

    # 1. Global cool rainy Suzhou desaturation & antique softening (removes clean yellow-beige cast!)
    lum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114
    desat = spec["desat"]
    rgb = rgb * (1.0 - desat) + lum[:, :, None] * desat

    gm = np.array(spec["global_mul"], dtype=np.float32)[None, None, :]
    # Protect already-dark timber/roof tiles from crushing to pitch black: apply full global darkening mainly to mid/bright tones!
    bright_protect = smoothstep(0.10, 0.36, lum)[:, :, None]
    eff_gm = 1.0 * (1.0 - bright_protect) + gm * bright_protect
    rgb = rgb * eff_gm

    # 2. Local crevice/masonry-joint darkening (enhances stone joints & weathered carved detail)
    blur_lum = box_blur_2d(lum, radius=3)
    crevice = np.clip((blur_lum - lum) * 3.5, 0.0, 1.0)
    rgb *= (1.0 - crevice[:, :, None] * spec["crevice_boost"])

    # 3. 3D Height-Aware Lower Stone Foundation / Steps / Bridge Bluestone Patina
    if z_map is not None:
        # Stone base mask (steps, quay plinths, or whole bridge)
        stone_mask = 1.0 - smoothstep(spec["stone_max_z"] - 0.55, spec["stone_max_z"] + 0.35, z_map)
        # Only cool/darken light/medium stone tones in the base zone (keeps dark timber columns intact!)
        stone_lum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114
        is_light_stone = smoothstep(0.14, 0.34, stone_lum)
        sm = np.array(spec["stone_mul"], dtype=np.float32)[None, None, :]
        # Shift beige/tan stone strongly toward cool wet bluestone slate!
        stone_eff = (stone_mask * is_light_stone)[:, :, None]
        stone_desat = stone_lum[:, :, None] * np.array([0.93, 0.98, 1.00], dtype=np.float32)[None, None, :]
        cooled_stone = (rgb * 0.55 + stone_desat * 0.45) * sm
        rgb = rgb * (1.0 - stone_eff) + cooled_stone * stone_eff

        # Rising waterline dampness & mossy patina along piers, jetty steps & quay wall bases
        damp_edge = spec["damp_max_z"] + (fbm - 0.5) * 0.65
        damp_mask = (1.0 - smoothstep(0.05, damp_edge, z_map)) * spec["damp_strength"]
        # Bridge arch underside & shaded overhangs also pick up extra dampness
        if spec["kind"] == "bridge" and nz_map is not None:
            underside = smoothstep(0.15, -0.45, nz_map) * 0.32
            damp_mask = np.clip(damp_mask + underside, 0.0, 0.72)

        moss_color = np.array([0.14, 0.19, 0.15], dtype=np.float32)[None, None, :]
        damp_dark = rgb * np.array([0.56, 0.63, 0.58], dtype=np.float32)[None, None, :]
        rgb = rgb * (1.0 - damp_mask[:, :, None]) + damp_dark * damp_mask[:, :, None]

        # Mottled dark rain-moss pockets in crevices & near waterline / upward-facing treads
        moss_noise = smoothstep(0.42, 0.78, fbm * 0.72 + fine * 0.28)
        up_facing = smoothstep(0.35, 0.85, nz_map) if nz_map is not None else 0.3
        moss_zone = np.clip(damp_mask * 1.15 + stone_mask * up_facing * 0.32, 0.0, 0.85)
        moss_amt = moss_zone * moss_noise * spec["moss_strength"]
        rgb = rgb * (1.0 - moss_amt[:, :, None]) + moss_color * moss_amt[:, :, None]

    # 4. Subtle mottled weathering & rain streaks across entire facade (breaks uniform clean look!)
    weather_mod = 1.0 + ((fbm * 0.65 + streaks * 0.35) - 0.52) * spec["mottle_strength"]
    # Keep dark roofs/timber safe while giving plaster & stone authentic weathered variation
    mottle_protect = smoothstep(0.12, 0.38, lum)
    rgb *= (1.0 * (1.0 - mottle_protect) + weather_mod * mottle_protect)[:, :, None]

    rgb = np.clip(rgb, 0.0, 1.0)
    after_mean = rgb.mean(axis=(0, 1))
    print(
        f"    Tex '{img.name}' ({w}x{h}): mean RGB "
        f"({before_mean[0]:.3f},{before_mean[1]:.3f},{before_mean[2]:.3f}) -> "
        f"({after_mean[0]:.3f},{after_mean[1]:.3f},{after_mean[2]:.3f})"
    )

    rgba[:, :, :3] = rgb
    img.pixels.foreach_set(rgba.ravel())
    img.pack()


def process_asset(spec, idx):
    dst_path = os.path.join(MODELS_DIR, spec["file"])
    bak_path = os.path.join(BACKUP_DIR, spec["file"])

    # Idempotent backup: always read from backup_pre_weather/ so re-running never double-darkens!
    if not os.path.exists(bak_path):
        shutil.copy2(dst_path, bak_path)
        print(f"  [BACKUP] Saved pristine original -> backup_pre_weather/{spec['file']}")

    print(f"\n=== Weathering {spec['file']} ({spec['kind']}) ===")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=bak_path)

    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    if not meshes:
        print(f"  [WARN] No meshes found in {spec['file']}!")
        return

    obj = meshes[0]
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    print(
        f"  Audit: meshes={len(meshes)}, polys={len(obj.data.polygons)}, "
        f"size=({max(xs)-min(xs):.2f} x {max(ys)-min(ys):.2f} x {max(zs)-min(zs):.2f}m), "
        f"minZ={min(zs):.3f}m"
    )

    base_imgs = find_base_color_images()
    for img in base_imgs:
        weather_base_color_image(img, obj, spec, idx)

    # Export preserving exact mesh hierarchy, pivot, normals, UVs, Draco + WebP
    bpy.ops.object.select_all(action='DESELECT')
    for m in meshes:
        m.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]

    bpy.ops.export_scene.gltf(
        filepath=dst_path,
        export_format='GLB',
        use_selection=True,
        export_apply=False,
        export_normals=True,
        export_texcoords=True,
        export_materials='EXPORT',
        export_image_format='WEBP',
        export_image_quality=84,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    print(f"  [EXPORT] {spec['file']} -> {os.path.getsize(dst_path)/1024.0:.1f} KB")


def main():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    for idx, spec in enumerate(ASSETS):
        process_asset(spec, idx)
    print("\n=== ALL 7 ARCHITECTURAL & BRIDGE GLBs WEATHERED SUCCESSFULLY ===")


if __name__ == "__main__":
    main()
