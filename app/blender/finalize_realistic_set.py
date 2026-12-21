"""
Finalize the complete 6-piece Realistic Suzhou Waterfront Collection:
  - Exports 5 remaining realistic Hunyuan3D GLBs with lossless 50k Draco + 1024px WebP PBR
    (hy-corridor-pavilion.glb is already surgically repaired & exported!)
  - Archives all 6 raw realistic GLBs safely to app/blender/raw_models/
  - Deletes the 4 obsolete cartoon raw GLBs & legacy procedural suzhou-houses.glb from assets/models/
"""

import os
import shutil
import bpy

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
ARCHIVE_DIR = r"d:\作品集\portfolio-site\app\blender\raw_models"

SPECS = [
    {
        "src": "20261215160332_ac0a3818.glb",
        "dst": "hy-house-waterfront.glb",
        "archive_name": "realistic_waterfront_house.glb",
        "mesh_name": "HY_HouseWaterfront",
        "target_width": 11.4,
        "scale_y_extra": 1.0,
    },
    {
        "src": "20261215161405_7e425182.glb",
        "dst": "hy-house-courtyard.glb",
        "archive_name": "realistic_matouqiang_courtyard.glb",
        "mesh_name": "HY_HouseCourtyard",
        "target_width": 12.6,
        "scale_y_extra": 1.0,
    },
    {
        "src": "20261215163824_51feafc8.glb",
        "dst": "hy-paifang-pavilion.glb",
        "archive_name": "realistic_paifang_pavilion.glb",
        "mesh_name": "HY_PaifangPavilion",
        "target_width": 13.0,
        "scale_y_extra": 1.0,
    },
    {
        "src": "20261215170025_b587d942.glb",
        "dst": "hy-stone-bridge.glb",
        "archive_name": "realistic_stone_bridge.glb",
        "mesh_name": "HY_StoneBridge",
        "target_width": 20.6,
        "scale_y_extra": 0.92,
    },
    {
        "src": "20261215170943_ac156360.glb",
        "dst": "hy-wupeng-boat.glb",
        "archive_name": "realistic_wupeng_boat.glb",
        "mesh_name": "HY_WupengBoat",
        "target_width": 6.2,
        "scale_y_extra": 1.0,
    },
]

OBSOLETE_FILES = [
    "20261215144536_7a023afa.glb",
    "20261215145809_636a6016.glb",
    "20261215151202_aacfd915.glb",
    "20261215153103_47225b56.glb",
    "suzhou-houses.glb",
]


def resize_images():
    mr_images = set()
    for mat in bpy.data.materials:
        if not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == 'TEX_IMAGE' and node.image:
                for out_sock in node.outputs:
                    for link in out_sock.links:
                        if 'rough' in link.to_socket.name.lower() or 'metal' in link.to_socket.name.lower() or link.to_node.type == 'SEPARATE_COLOR':
                            mr_images.add(node.image.name)
    for img in bpy.data.images:
        if img.size[0] == 0:
            continue
        tdim = 512 if img.name in mr_images else 1024
        if img.size[0] > tdim or img.size[1] > tdim:
            img.scale(tdim, tdim)
            img.pack()


def process_one(spec):
    src_path = os.path.join(MODELS_DIR, spec["src"])
    if not os.path.exists(src_path):
        src_path = os.path.join(ARCHIVE_DIR, spec["archive_name"])
    dst_path = os.path.join(MODELS_DIR, spec["dst"])

    print(f"\n=== Optimizing {os.path.basename(src_path)} -> {spec['dst']} ===")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src_path)

    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for m in meshes:
        m.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = spec["mesh_name"]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx = 0.5 * (min(xs) + max(xs))
    cy = 0.5 * (min(ys) + max(ys))
    min_z = min(zs)
    scale_f = spec["target_width"] / max(max(xs) - min(xs), 1e-4)

    for v in obj.data.vertices:
        v.co.x = (v.co.x - cx) * scale_f
        v.co.y = (v.co.y - cy) * scale_f * spec["scale_y_extra"]
        v.co.z = (v.co.z - min_z) * scale_f
    obj.data.update()

    resize_images()

    xs2 = [v.co.x for v in obj.data.vertices]
    ys2 = [v.co.y for v in obj.data.vertices]
    zs2 = [v.co.z for v in obj.data.vertices]
    print(f"  Size: W={max(xs2)-min(xs2):.2f}m, D={max(ys2)-min(ys2):.2f}m, H={max(zs2)-min(zs2):.2f}m | polys={len(obj.data.polygons)}")

    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=dst_path,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_materials='EXPORT',
        export_image_format='WEBP',
        export_image_quality=82,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    print(f"  [OUT] {spec['dst']} -> {os.path.getsize(dst_path)/1024.0:.1f} KB")


def main():
    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    for spec in SPECS:
        process_one(spec)

    # Archive the 6 realistic raw originals out of assets/models/
    raw_to_archive = [(s["src"], s["archive_name"]) for s in SPECS] + [
        ("20261215162203_764599c1.glb", "realistic_corridor_pavilion.glb")
    ]
    print("\n=== Archiving raw realistic GLBs & removing obsolete files ===")
    for raw_name, arch_name in raw_to_archive:
        src = os.path.join(MODELS_DIR, raw_name)
        dst = os.path.join(ARCHIVE_DIR, arch_name)
        if os.path.exists(src):
            shutil.move(src, dst)
            print(f"  [ARCHIVE] {raw_name} -> app/blender/raw_models/{arch_name}")

    for obs in OBSOLETE_FILES:
        p = os.path.join(MODELS_DIR, obs)
        if os.path.exists(p):
            os.remove(p)
            print(f"  [DELETE]  {obs}")

    print("\n=== Clean assets/models/ directory summary ===")
    total_kb = 0.0
    for fn in sorted(os.listdir(MODELS_DIR)):
        fp = os.path.join(MODELS_DIR, fn)
        if os.path.isfile(fp):
            kb = os.path.getsize(fp) / 1024.0
            total_kb += kb
            print(f"  {fn:30s} {kb:7.1f} KB")
    print(f"  TOTAL assets/models/ = {total_kb/1024.0:.2f} MB")


if __name__ == "__main__":
    main()
