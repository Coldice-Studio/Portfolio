"""
Lossless Draco + 1024px WebP normalization & export for the 4 new realistic Zhouzhuang Hunyuan 3D models:
  1. 20261216135912_9718cfca.glb -> assets/models/hy-zz-rowhouse.glb  (W = 16.4m, 6-bay long rowhouse)
  2. 20261216143801_40c4759d.glb -> assets/models/hy-zz-skywell.glb   (W = 13.8m, '口' hollow skywell courtyard)
  3. 20261216144757_061b5e78.glb -> assets/models/hy-zz-gable.glb     (D = 14.8m, narrow deep 2-courtyard Matouqiang house)
  4. 20261216145349_5b60a45e.glb -> assets/models/hy-zz-shop.glb      (W = 11.4m, 1.5-story overhanging porch teahouse/shop)
Archives the 4 raw 13MB files cleanly into app/blender/raw_models/ and removes old unused zhouzhuang-blocks.glb.
"""
import os
import shutil
import bpy

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
ARCHIVE_DIR = r"d:\作品集\portfolio-site\app\blender\raw_models"

SPECS = [
    {
        "src": "20261216135912_9718cfca.glb",
        "dst": "hy-zz-rowhouse.glb",
        "archive_name": "raw_zz_rowhouse.glb",
        "mesh_name": "HY_ZZ_Rowhouse",
        "axis": "X",
        "target_size": 16.4,
    },
    {
        "src": "20261216143801_40c4759d.glb",
        "dst": "hy-zz-skywell.glb",
        "archive_name": "raw_zz_skywell.glb",
        "mesh_name": "HY_ZZ_Skywell",
        "axis": "X",
        "target_size": 13.8,
    },
    {
        "src": "20261216144757_061b5e78.glb",
        "dst": "hy-zz-gable.glb",
        "archive_name": "raw_zz_gable.glb",
        "mesh_name": "HY_ZZ_Gable",
        "axis": "Y",
        "target_size": 14.8,
    },
    {
        "src": "20261216145349_5b60a45e.glb",
        "dst": "hy-zz-shop.glb",
        "archive_name": "raw_zz_shop.glb",
        "mesh_name": "HY_ZZ_Shop",
        "axis": "X",
        "target_size": 11.4,
    },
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


def main():
    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    for spec in SPECS:
        src_path = os.path.join(MODELS_DIR, spec["src"])
        if not os.path.exists(src_path):
            src_path = os.path.join(ARCHIVE_DIR, spec["archive_name"])
        dst_path = os.path.join(MODELS_DIR, spec["dst"])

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
        raw_span = (max(xs) - min(xs)) if spec["axis"] == "X" else (max(ys) - min(ys))
        scale_f = spec["target_size"] / max(raw_span, 1e-4)

        for v in obj.data.vertices:
            v.co.x = (v.co.x - cx) * scale_f
            v.co.y = (v.co.y - cy) * scale_f
            v.co.z = (v.co.z - min_z) * scale_f
        obj.data.update()

        resize_images()

        xs2 = [v.co.x for v in obj.data.vertices]
        ys2 = [v.co.y for v in obj.data.vertices]
        zs2 = [v.co.z for v in obj.data.vertices]
        w, d, h = max(xs2) - min(xs2), max(ys2) - min(ys2), max(zs2) - min(zs2)

        # For skywell, also measure exact inner courtyard floor Z inside (-2.2..2.2, -2.2..2.2)
        extra = ""
        if spec["dst"] == "hy-zz-skywell.glb":
            core_zs = [v.co.z for v in obj.data.vertices if abs(v.co.x) < 1.8 and abs(v.co.y) < 1.8]
            if core_zs:
                extra = f" | skywell_core_Z=[{min(core_zs):.2f}..{max(core_zs):.2f}] (median={sorted(core_zs)[len(core_zs)//2]:.2f}m)"
        print(f"[OUT] {spec['dst']}: Three.js W(X)={w:.2f}m x D(Z)={d:.2f}m x H(Y)={h:.2f}m | polys={len(obj.data.polygons)}{extra}")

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
            export_image_quality=80,
            export_draco_mesh_compression_enable=True,
            export_draco_mesh_compression_level=6,
            export_draco_position_quantization=14,
            export_draco_normal_quantization=10,
            export_draco_texcoord_quantization=12,
        )
        print(f"      size -> {os.path.getsize(dst_path)/1024.0:.1f} KB")

        raw_p = os.path.join(MODELS_DIR, spec["src"])
        if os.path.exists(raw_p):
            shutil.move(raw_p, os.path.join(ARCHIVE_DIR, spec["archive_name"]))
            print(f"      archived raw -> app/blender/raw_models/{spec['archive_name']}")

    # Remove old unused procedural zhouzhuang-blocks.glb
    old_proc = os.path.join(MODELS_DIR, "zhouzhuang-blocks.glb")
    if os.path.exists(old_proc):
        os.remove(old_proc)
        print("[CLEAN] Removed unused zhouzhuang-blocks.glb")


if __name__ == "__main__":
    main()
