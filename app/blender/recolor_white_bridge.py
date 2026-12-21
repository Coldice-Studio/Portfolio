"""
Re-weathers hy-stone-bridge.glb directly from untouched backup_pre_weather/hy-stone-bridge.glb
into authentic warm-grey weathered Suzhou white granite (苏州金山石/老白石桥) —
completely eliminating the cold blue-cyan cast while keeping waterline pier dampness & joint depth!
Zero mesh decimation, 1024/512/256px WebP Q80 + Draco L6.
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

BAK_SRC = r"d:\作品集\portfolio-site\app\blender\backup_pre_weather\hy-stone-bridge.glb"
OUT_GLB = r"d:\作品集\portfolio-site\assets\models\hy-stone-bridge.glb"
SCRATCH_DIR = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"


def weather_warm_suzhou_white_stone(img, obj):
    w, h = img.size[0], img.size[1]
    if w == 0 or h == 0:
        return
    px = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    rgba = px.reshape((h, w, 4))
    rgb = rgba[:, :, :3].copy()

    before = rgb.mean(axis=(0, 1))
    z_map, nz_map = wm.build_uv_3d_maps(obj, h, w)
    fbm = wm.make_fbm_2d(h, w, seed=409)
    fine = wm.make_value_noise(h, w, 96, 96, seed=733)
    streaks = wm.make_value_noise(h, w, 16, 72, seed=521)

    # 1. Neutralize any cold-blue cast in source scan & shift gently toward warm weathered Suzhou white granite (R > G > B)
    lum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114
    # Pull 45% toward warm neutral granite base [1.03, 1.00, 0.93] so ZERO blue-cyan survives!
    warm_neutral = lum[:, :, None] * np.array([1.04, 1.00, 0.92], dtype=np.float32)[None, None, :]
    rgb = rgb * 0.45 + warm_neutral * 0.55
    # Global balance: weathered pale Suzhou white-stone (NOT dark blue-grey!)
    rgb *= np.array([0.96, 0.93, 0.87], dtype=np.float32)[None, None, :]

    # 2. Masonry joint / carved stone relief crevice depth
    blur_lum = wm.box_blur_2d(lum, radius=3)
    crevice = np.clip((blur_lum - lum) * 3.4, 0.0, 1.0)
    rgb *= (1.0 - crevice[:, :, None] * 0.24)

    # 3. Subtle warm-olive dampness & moss ONLY right at the low waterline piers & arch underside (z < 1.55m)
    if z_map is not None:
        damp_edge = 1.45 + (fbm - 0.5) * 0.45
        damp_mask = (1.0 - wm.smoothstep(0.05, damp_edge, z_map)) * 0.36
        if nz_map is not None:
            underside = wm.smoothstep(0.15, -0.50, nz_map) * 0.22
            damp_mask = np.clip(damp_mask + underside, 0.0, 0.52)

        # Warm damp stone darkening (NEVER bluish!)
        damp_dark = rgb * np.array([0.66, 0.68, 0.62], dtype=np.float32)[None, None, :]
        rgb = rgb * (1.0 - damp_mask[:, :, None]) + damp_dark * damp_mask[:, :, None]

        # Subtle warm olive-moss in low pier joints only
        moss_noise = wm.smoothstep(0.46, 0.82, fbm * 0.72 + fine * 0.28)
        moss_amt = np.clip(damp_mask * 0.95, 0.0, 0.65) * moss_noise * 0.26
        moss_col = np.array([0.21, 0.24, 0.18], dtype=np.float32)[None, None, :]
        rgb = rgb * (1.0 - moss_amt[:, :, None]) + moss_col * moss_amt[:, :, None]

    # 4. Natural rain-weathered granite variation across bridge sides & treads
    weather_mod = 1.0 + ((fbm * 0.65 + streaks * 0.35) - 0.52) * 0.20
    rgb *= weather_mod[:, :, None]

    rgb = np.clip(rgb, 0.0, 1.0)
    after = rgb.mean(axis=(0, 1))
    flum = rgb[:, :, 0] * 0.299 + rgb[:, :, 1] * 0.587 + rgb[:, :, 2] * 0.114
    print(
        f"  Bridge '{img.name}' ({w}x{h}): "
        f"before=({before[0]:.3f},{before[1]:.3f},{before[2]:.3f}) -> "
        f"after=({after[0]:.3f},{after[1]:.3f},{after[2]:.3f}) "
        f"R/B={after[0]/max(after[2],1e-4):.2f} p50={np.median(flum):.3f} p90={np.percentile(flum,90):.3f}"
    )

    rgba[:, :, :3] = rgb
    img.pixels.foreach_set(rgba.ravel())
    img.pack()


def smart_resize_textures(albedo_dim=1024, normal_dim=512, orm_dim=256):
    role_map = {}
    for mat in bpy.data.materials:
        if not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == 'TEX_IMAGE' and node.image:
                iname = node.image.name
                for out_sock in node.outputs:
                    for link in out_sock.links:
                        to_n = link.to_node
                        to_s = link.to_socket.name.lower()
                        if 'rough' in to_s or 'metal' in to_s or to_n.type == 'SEPARATE_COLOR':
                            role_map[iname] = 'orm'
                        elif to_n.type == 'NORMAL_MAP' or 'normal' in to_s:
                            role_map[iname] = 'normal'
                        elif 'base color' in to_s and iname not in role_map:
                            role_map[iname] = 'albedo'
    for img in bpy.data.images:
        if img.size[0] == 0:
            continue
        role = role_map.get(img.name, 'albedo')
        tdim = orm_dim if role == 'orm' else normal_dim if role == 'normal' else albedo_dim
        if img.size[0] > tdim or img.size[1] > tdim:
            img.scale(tdim, tdim)
            img.pack()


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=BAK_SRC)
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.data]
    obj = meshes[0]

    for img in wm.find_base_color_images():
        weather_warm_suzhou_white_stone(img, obj)

    smart_resize_textures(1024, 512, 256)

    bpy.ops.object.select_all(action='DESELECT')
    for m in meshes:
        m.select_set(True)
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
        export_image_quality=80,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    print(f"[WARM WHITE STONE BRIDGE] {OUT_GLB} -> {os.path.getsize(OUT_GLB)/1024.0:.1f} KB")

    # Quick Workbench verification render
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
    scene.render.resolution_y = 540
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 88
    world = bpy.data.worlds.new("W")
    scene.world = world
    world.color = (0.16, 0.18, 0.18)
    cam_data = bpy.data.cameras.new("C")
    cam_data.lens = 42.0
    cam = bpy.data.objects.new("C", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.location = center + Vector((0.0, -rad * 2.15, rad * 0.25))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = os.path.join(SCRATCH_DIR, "bridge_fixed_front.jpg")
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()
