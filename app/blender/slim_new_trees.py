"""
Slim & optimize the two real Hunyuan 3D Jiangnan tree GLBs for high-FPS WebGL InstancedMesh:
  1. 20261223115524_109de87d.glb (185k tris, 22.3 MB) -> assets/models/hy-camphor-tree.glb (~3,400 tris, ~140-200 KB)
  2. 20261223113900_4ac4b229.glb (92k tris, 16.3 MB)  -> assets/models/hy-willow-tree.glb  (~3,100 tris, ~130-190 KB)

Features:
  - Normalizes pivot to trunk horizontal center at ground Z = 0 and scales to realistic Jiangnan world height
    (Camphor = 9.6m tall so 0.75x-1.25x crowns 2-story roofs by 0.5-1 story; Willow = 6.2m graceful waterside height)
  - Cleanly decimates to ~3.1k-3.4k tris while preserving full foliage silhouette & UV continuity
  - Strips redundant heavy roughness/metallic/normal maps or downscales albedo to crisp 512x512 WebP + Draco level 6
  - Removes any stray COLOR_0 attributes so Three.js never hits alpha=0 vertex color bugs
"""
import math
import os
import bpy
from mathutils import Vector

SITE_ROOT = r"d:\作品集\portfolio-site"
JOBS = [
    {
        "src": r"C:\Users\Administrator\Downloads\20261223115524_109de87d.glb",
        "dst": os.path.join(SITE_ROOT, "assets", "models", "hy-camphor-tree.glb"),
        "name": "HyCamphorTree",
        "target_h": 9.6,
        "target_tris": 3400,
        "tex_size": 512,
    },
    {
        "src": r"C:\Users\Administrator\Downloads\20261223113900_4ac4b229.glb",
        "dst": os.path.join(SITE_ROOT, "assets", "models", "hy-willow-tree.glb"),
        "name": "HyWillowTree",
        "target_h": 6.2,
        "target_tris": 3100,
        "tex_size": 512,
    },
]


def process_tree(job):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=job["src"])

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not meshes:
        raise RuntimeError(f"No meshes in {job['src']}")

    # Select & join if multiple meshes, apply all transforms cleanly
    bpy.ops.object.select_all(action="DESELECT")
    for o in meshes:
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Remove non-mesh empties/lights/cameras
    for o in list(bpy.context.scene.objects):
        if o != obj:
            bpy.data.objects.remove(o, do_unlink=True)

    obj.name = job["name"]
    me = obj.data

    # Compute exact bounds & trunk horizontal center (using vertices in 12%..28% height band!)
    zs = [v.co.z for v in me.vertices]
    z_min, z_max = min(zs), max(zs)
    raw_h = max(1e-4, z_max - z_min)
    trunk_xs = [v.co.x for v in me.vertices if 0.12 <= (v.co.z - z_min) / raw_h <= 0.30]
    trunk_ys = [v.co.y for v in me.vertices if 0.12 <= (v.co.z - z_min) / raw_h <= 0.30]
    if trunk_xs:
        cx = sum(trunk_xs) / len(trunk_xs)
        cy = sum(trunk_ys) / len(trunk_ys)
    else:
        xs = [v.co.x for v in me.vertices]
        ys = [v.co.y for v in me.vertices]
        cx = 0.5 * (min(xs) + max(xs))
        cy = 0.5 * (min(ys) + max(ys))

    scale = job["target_h"] / raw_h
    for v in me.vertices:
        v.co.x = (v.co.x - cx) * scale
        v.co.y = (v.co.y - cy) * scale
        v.co.z = (v.co.z - z_min) * scale
    me.update()

    # Decimate smoothly to target triangle budget
    me.calc_loop_triangles()
    orig_tris = len(me.loop_triangles)
    ratio = min(1.0, max(0.012, job["target_tris"] / float(max(1, orig_tris))))
    mod = obj.modifiers.new(name="DecimateTree", type="DECIMATE")
    mod.decimate_type = "COLLAPSE"
    mod.ratio = ratio
    mod.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=mod.name)

    # Smooth shading + strip any stray vertex color attributes
    me = obj.data
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    while len(me.color_attributes) > 0:
        me.color_attributes.remove(me.color_attributes[0])

    # Simplify materials: keep ONLY Base Color image downscaled to 512x512 WebP (zero 2048 roughness/normal bloat!)
    ts = job["tex_size"]
    for mat in me.materials:
        if not mat or not mat.use_nodes:
            continue
        nt = mat.node_tree
        base_img = None
        for node in nt.nodes:
            if node.type == "BSDF_PRINCIPLED":
                bc = node.inputs["Base Color"]
                if bc.is_linked:
                    src_node = bc.links[0].from_node
                    if src_node.type == "TEX_IMAGE" and src_node.image:
                        base_img = src_node.image
                break
        if base_img is None:
            for node in nt.nodes:
                if node.type == "TEX_IMAGE" and node.image:
                    base_img = node.image
                    break

        if base_img is not None:
            if base_img.size[0] > ts or base_img.size[1] > ts:
                base_img.scale(ts, ts)
            base_img.pack()

        nt.nodes.clear()
        out_n = nt.nodes.new("ShaderNodeOutputMaterial")
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bsdf.inputs["Roughness"].default_value = 0.88
        if "Metallic" in bsdf.inputs:
            bsdf.inputs["Metallic"].default_value = 0.0
        if base_img is not None:
            tex_n = nt.nodes.new("ShaderNodeTexImage")
            tex_n.image = base_img
            nt.links.new(tex_n.outputs["Color"], bsdf.inputs["Base Color"])
        nt.links.new(bsdf.outputs["BSDF"], out_n.inputs["Surface"])

    # Clean unused images so they don't bloat the GLB
    for im in list(bpy.data.images):
        if im.users == 0:
            bpy.data.images.remove(im)

    me.calc_loop_triangles()
    final_tris = len(me.loop_triangles)
    xs = [v.co.x for v in me.vertices]
    ys = [v.co.y for v in me.vertices]
    zs = [v.co.z for v in me.vertices]

    os.makedirs(os.path.dirname(job["dst"]), exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.export_scene.gltf(
        filepath=job["dst"],
        export_format="GLB",
        use_selection=True,
        export_materials="EXPORT",
        export_image_format="WEBP",
        export_image_quality=82,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    kb = os.path.getsize(job["dst"]) / 1024.0
    print(f"[slim-tree] {job['name']}: {orig_tris} -> {final_tris} tris | size=({max(xs)-min(xs):.2f}, {max(ys)-min(ys):.2f}, {max(zs)-min(zs):.2f})m | {kb:.1f} KB -> {job['dst']}")


for j in JOBS:
    process_tree(j)
