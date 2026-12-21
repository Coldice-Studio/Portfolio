"""
Calibrated Suzhou Patina Weathering for Chapter III Waterside Opera Stage
=========================================================================
Calibrated directly against neighboring Zhouzhuang GLBs:
  - hy-zz-shop.glb:         mean RGB=(0.373, 0.329, 0.282), p50=0.289, p90=0.584, ORM_G=0.761, brightness=1.12
  - hy-exhibit-pavilion.glb: mean RGB=(0.336, 0.274, 0.233), p50=0.261, p90=0.443, ORM_G=0.745, brightness=1.12
Goal for hy-opera-stage.glb:
  - Match exact brightness & warm antique Suzhou wood/plaster tone: mean RGB ~ (0.345, 0.305, 0.265), p90 ~ 0.53
  - Authentic weathered plaster mottle & eave-drip streaks (old, NOT dark grey cement!)
  - Rich aged dark-warm timber patina (NOT cold grey!)
  - Damp weathered bluestone plinth & steps with subtle moss at z < 1.85m
  - ORM roughness calibrated to ~0.76 (exact match to neighboring buildings!)
"""

import os
import sys
import bpy
import numpy as np
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import weather_buildings_bluestone as wm

RAW_SRC = r"d:\作品集\portfolio-site\app\blender\raw_models\raw_opera_stage.glb"
OUT_GLB = r"d:\作品集\portfolio-site\assets\models\hy-opera-stage.glb"
SCRATCH_DIR = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"

# Warm-antique Zhouzhuang calibrated profile (NO cold-grey over-desaturation!)
OPERA_SPEC = {
    "file": "hy-opera-stage.glb",
    "kind": "opera_stage",
    "global_mul": (0.94, 0.91, 0.87),   # Matches Zhouzhuang warm-aged timber/plaster ratio (R>G>B)!
    "desat": 0.08,                       # Gentle aging without killing warm aged wood tone
    "stone_max_z": 1.85,
    "stone_mul": (0.78, 0.80, 0.78),    # Aged bluestone plinth matching street without going black
    "damp_max_z": 1.45,
    "damp_strength": 0.30,
    "moss_strength": 0.22,
    "mottle_strength": 0.24,
    "crevice_boost": 0.20,
}


def apply_calibrated_opera_patina(img, obj):
    """Adds subtle eave-drip plaster aging, warm-deepened antique wood, and roof lichen while preserving exact brightness."""
    w, h = img.size[0], img.size[1]
    if w == 0 or h == 0:
        return

    px = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    rgba = px.reshape((h, w, 4))
    rgb = rgba[:, :, :3].copy()

    z_map, nz_map = wm.build_uv_3d_maps(obj, h, w)
    if z_map is None:
        return

    fbm = wm.make_fbm_2d(h, w, seed=777)
    fine = wm.make_value_noise(h, w, 88, 88, seed=911)
    drip = wm.make_value_noise(h, w, 12, 96, seed=643)

    lum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114
    sat = (rgb.max(axis=2) - rgb.min(axis=2)) / np.maximum(rgb.max(axis=2), 1e-4)

    # 1. Subtle mottled antique plaster rain-streaks on back wall (keeps Suzhou warm-ivory readable like zz-shop!)
    is_plaster = wm.smoothstep(0.38, 0.56, lum) * (1.0 - wm.smoothstep(0.14, 0.26, sat))
    mid_wall = wm.smoothstep(1.65, 2.05, z_map) * (1.0 - wm.smoothstep(4.25, 4.65, z_map))
    top_drip = wm.smoothstep(3.25, 4.25, z_map) * wm.smoothstep(0.42, 0.80, drip)
    bot_splash = (1.0 - wm.smoothstep(1.75, 2.45, z_map)) * wm.smoothstep(0.35, 0.78, fbm)
    wall_stain = is_plaster * mid_wall * np.clip(top_drip * 0.28 + bot_splash * 0.26 + (fbm - 0.35) * 0.14, 0.0, 0.36)
    # Warm aged-earth rain stain (matches Suzhou lime plaster weathering!)
    stain_col = np.array([0.46, 0.44, 0.39], dtype=np.float32)[None, None, :]
    rgb = rgb * (1.0 - wall_stain[:, :, None]) + (rgb * 0.55 + stain_col * 0.45) * wall_stain[:, :, None]

    # 2. Enrich timber columns & deck into warm aged Zhouzhuang wood patina (NOT cold dark grey!)
    is_wood = wm.smoothstep(0.08, 0.20, sat) * (1.0 - wm.smoothstep(0.44, 0.58, lum)) * wm.smoothstep(1.45, 1.85, z_map)
    wood_mod = is_wood * (0.14 + 0.12 * (fbm - 0.5))
    wood_target = rgb * np.array([0.92, 0.86, 0.78], dtype=np.float32)[None, None, :]
    rgb = rgb * (1.0 - wood_mod[:, :, None]) + wood_target * wood_mod[:, :, None]

    # 3. Very gentle moss flecks in roof tile crevices (z > 4.8m) without darkening the whole roof
    roof_zone = wm.smoothstep(4.75, 5.45, z_map)
    up_face = wm.smoothstep(0.30, 0.82, nz_map) if nz_map is not None else 0.5
    roof_moss = roof_zone * up_face * wm.smoothstep(0.55, 0.86, fbm * 0.7 + fine * 0.3) * 0.24
    moss_col = np.array([0.22, 0.26, 0.21], dtype=np.float32)[None, None, :]
    rgb = rgb * (1.0 - roof_moss[:, :, None]) + moss_col * roof_moss[:, :, None]

    rgb = np.clip(rgb, 0.0, 1.0)
    rgba[:, :, :3] = rgb
    img.pixels.foreach_set(rgba.ravel())
    img.pack()
    flum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114
    print(
        f"    Calibrated opera patina -> mean RGB=({rgb[:,:,0].mean():.3f},{rgb[:,:,1].mean():.3f},{rgb[:,:,2].mean():.3f}) "
        f"p50={np.median(flum):.3f} p90={np.percentile(flum,90):.3f}"
    )


def smart_resize_textures(albedo_dim=1024, normal_dim=512, orm_dim=256):
    img_role = {}
    for mat in bpy.data.materials:
        if not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == 'TEX_IMAGE' and node.image:
                role = 'albedo'
                for out_sock in node.outputs:
                    for link in out_sock.links:
                        to_name = link.to_socket.name.lower()
                        to_type = link.to_node.type
                        if 'normal' in to_name or to_type == 'NORMAL_MAP':
                            role = 'normal'
                        elif 'rough' in to_name or 'metal' in to_name or to_type in ('SEPARATE_COLOR', 'SEPARATE_RGB'):
                            role = 'orm'
                img_role[node.image.name] = role

    for im in bpy.data.images:
        if im.size[0] == 0:
            continue
        role = img_role.get(im.name, 'albedo')
        tdim = albedo_dim if role == 'albedo' else (normal_dim if role == 'normal' else orm_dim)
        if im.size[0] > tdim or im.size[1] > tdim:
            im.scale(tdim, tdim)
            im.pack()
        # Match ORM roughness green channel directly to neighboring zz-shop (mean ~0.76)!
        if role == 'orm':
            w, h = im.size[0], im.size[1]
            px = np.empty(w * h * 4, dtype=np.float32)
            im.pixels.foreach_get(px)
            arr = px.reshape((h, w, 4))
            arr[:, :, 1] = np.clip(arr[:, :, 1] * 0.50 + 0.38, 0.65, 0.88)
            arr[:, :, 2] = np.clip(arr[:, :, 2] * 0.20, 0.0, 0.08)
            im.pixels.foreach_set(arr.ravel())
            im.pack()
            print(f"    ORM calibrated on '{im.name}' ({w}x{h}): mean G={arr[:,:,1].mean():.3f}")


def render_verify(obj):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    center = Vector((0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), 0.5 * (min(zs) + max(zs))))
    rad = max(max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)) * 0.5

    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'TEXTURE'
    scene.render.resolution_x = 960
    scene.render.resolution_y = 640
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 88

    world = bpy.data.worlds.new("W")
    scene.world = world
    world.color = (0.14, 0.16, 0.16)

    cam_data = bpy.data.cameras.new("C")
    cam_data.lens = 42.0
    cam = bpy.data.objects.new("C", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam

    cam.location = center + Vector((0.0, -rad * 2.45, rad * 0.14))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = os.path.join(SCRATCH_DIR, "m1_weathered_front.jpg")
    bpy.ops.render.render(write_still=True)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=RAW_SRC)
    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    obj.name = "HY_OperaStage"

    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx = 0.5 * (min(xs) + max(xs))
    cy = 0.5 * (min(ys) + max(ys))
    min_z = min(zs)
    scale_f = 8.40 / max(max(xs) - min(xs), 1e-4)
    for v in obj.data.vertices:
        v.co.x = (v.co.x - cx) * scale_f
        v.co.y = (v.co.y - cy) * scale_f
        v.co.z = (v.co.z - min_z) * scale_f
    obj.data.update()
    bpy.context.view_layer.update()

    base_imgs = wm.find_base_color_images()
    for img in base_imgs:
        wm.weather_base_color_image(img, obj, OPERA_SPEC, seed_idx=9)
        apply_calibrated_opera_patina(img, obj)

    smart_resize_textures(1024, 512, 256)

    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_materials='EXPORT',
        export_image_format='WEBP',
        export_image_quality=78,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    print(f"[CALIBRATED OPERA STAGE] {OUT_GLB} -> {os.path.getsize(OUT_GLB)/1024.0:.1f} KB")
    render_verify(obj)


if __name__ == "__main__":
    main()
