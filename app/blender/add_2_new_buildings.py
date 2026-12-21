"""
Lossless Draco + 1024px WebP export for the 2 new realistic Suzhou models:
  1. 20261215174005_b600ace3.glb -> assets/models/hy-house-corner-L.glb (W = 9.2m single-story L-corner)
  2. 20261215175250_ec81e48b.glb -> assets/models/hy-library-tower.glb  (W = 9.6m, H = 15.5m 3-story tower)
Archives the 2 raw files cleanly into app/blender/raw_models/.
"""

import os
import shutil
import bpy

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
ARCHIVE_DIR = r"d:\作品集\portfolio-site\app\blender\raw_models"

SPECS = [
    {
        "src": "20261215174005_b600ace3.glb",
        "dst": "hy-house-corner-L.glb",
        "archive_name": "realistic_corner_L_house.glb",
        "mesh_name": "HY_HouseCornerL",
        "target_width": 9.2,   # Compact low single-story L-shaped street-corner cottage!
    },
    {
        "src": "20261215175250_ec81e48b.glb",
        "dst": "hy-library-tower.glb",
        "archive_name": "realistic_library_tower.glb",
        "mesh_name": "HY_LibraryTower",
        "target_width": 9.6,   # Tall 3-story double-eave Library Pavilion (H ~ 15.5m!)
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
        scale_f = spec["target_width"] / max(max(xs) - min(xs), 1e-4)

        for v in obj.data.vertices:
            v.co.x = (v.co.x - cx) * scale_f
            v.co.y = (v.co.y - cy) * scale_f
            v.co.z = (v.co.z - min_z) * scale_f
        obj.data.update()

        resize_images()

        xs2 = [v.co.x for v in obj.data.vertices]
        ys2 = [v.co.y for v in obj.data.vertices]
        zs2 = [v.co.z for v in obj.data.vertices]
        print(f"[OUT] {spec['dst']}: W={max(xs2)-min(xs2):.2f}m, D={max(ys2)-min(ys2):.2f}m, H={max(zs2)-min(zs2):.2f}m, polys={len(obj.data.polygons)}")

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
        print(f"      size -> {os.path.getsize(dst_path)/1024.0:.1f} KB")

        # Archive raw file out of assets/models/
        raw_p = os.path.join(MODELS_DIR, spec["src"])
        if os.path.exists(raw_p):
            shutil.move(raw_p, os.path.join(ARCHIVE_DIR, spec["archive_name"]))
            print(f"      archived raw -> app/blender/raw_models/{spec['archive_name']}")


if __name__ == "__main__":
    main()
