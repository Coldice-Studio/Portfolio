"""
Builds a lightweight, sculpted Jiangnan Taihu / Yellow-Stone Garden Rock Kit
(3 distinct organic angular limestone rocks with karst stratification & baked vertex AO)
-> d:\作品集\portfolio-site\assets\models\suzhou-scenic-rocks.glb (~80-130 KB Draco GLB, ~1,300 tris total!)

Reuses existing high-res PBR bluestone/granite maps in Three.js -> ZERO extra texture bytes!
"""
import os
import math
import bpy
import bmesh
from mathutils import Vector, noise

OUT_GLB = r"d:\作品集\portfolio-site\assets\models\suzhou-scenic-rocks.glb"


def make_scenic_rock(name, radii, subdiv=3, seed_offset=(0.0, 0.0, 0.0), strata_freq=3.8, crag_amp=0.30):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0)
    rx, ry, rz = radii
    so = Vector(seed_offset)

    # First pass: angular terraced limestone sculpting (real Jiangnan 黄石/太湖石 craggy ledges!)
    for v in bm.verts:
        p = v.co.copy()
        # Directional stratification & craggy fracture planes
        n1 = noise.noise(p * 1.35 + so)
        n2 = noise.noise(p * 2.85 + so * 1.7 + Vector((4.1, -2.3, 1.9)))
        n3 = noise.noise(p * 5.60 + so * 2.3 + Vector((-1.7, 3.8, -2.9)))
        # Ridged karst sharpness (1 - |noise|) creates authentic chiseled rock ridges
        ridge = 1.0 - abs(noise.noise(p * 1.9 + so + Vector((2.2, 1.1, -0.8))))
        # Horizontal sedimentary rock ledges
        strata = math.sin(p.z * strata_freq + n1 * 1.6) * 0.075

        disp = 1.0 + n1 * crag_amp + n2 * (crag_amp * 0.48) + n3 * (crag_amp * 0.22) + (ridge - 0.5) * 0.22 + strata
        # Taper top slightly & broaden grounded base organically
        base_spread = 1.0 + max(0.0, -p.z) * 0.22
        v.co.x = p.x * rx * disp * base_spread
        v.co.y = p.y * ry * disp * base_spread
        v.co.z = p.z * rz * disp

    # Flatten bottom 15% cleanly so rock sits solidly on bluestone paving / grass without floating
    zs = [v.co.z for v in bm.verts]
    min_z, max_z = min(zs), max(zs)
    cut_z = min_z + (max_z - min_z) * 0.14
    for v in bm.verts:
        if v.co.z < cut_z:
            v.co.z = cut_z - (cut_z - v.co.z) * 0.15
    # Shift so min_z = 0
    new_min_z = min(v.co.z for v in bm.verts)
    for v in bm.verts:
        v.co.z -= new_min_z

    bm.normal_update()

    # Box-projected triplanar-like UVs so bluestone/granite PBR normal & roughness maps tile crisply without stretching!
    uv_layer = bm.loops.layers.uv.new("UVMap")
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v_uv = co.x * 0.85, co.y * 0.85
            elif ax >= ay:
                u, v_uv = co.y * 0.85, co.z * 0.85
            else:
                u, v_uv = co.x * 0.85, co.z * 0.85
            loop[uv_layer].uv = (u, v_uv)

    # Bake rich crevice & ground-contact AO + subtle mossy upward patina into COLOR_0!
    col_layer = bm.loops.layers.color.new("Color")
    final_h = max(0.2, max(v.co.z for v in bm.verts))
    for f in bm.faces:
        for loop in f.loops:
            v = loop.vert
            h_norm = max(0.0, min(1.0, v.co.z / final_h))
            # Ground-contact occlusion + cavity concavity from neighboring verts
            avg_nb = sum((e.other_vert(v).co for e in v.link_edges), Vector((0, 0, 0))) / max(1, len(v.link_edges))
            concavity = max(0.0, (avg_nb - v.co).dot(v.normal) * 2.8)
            ao = max(0.38, min(1.0, (0.58 + 0.42 * (h_norm ** 0.55)) - concavity * 0.42))
            # Slight warm-olive moss tint in crevices & bottom skirt, crisp warm limestone grey on upper ridges
            up = max(0.0, v.normal.z)
            moss_t = max(0.0, min(0.32, (1.0 - h_norm) * 0.25 + concavity * 0.22 + up * 0.08))
            r = ao * (1.00 - moss_t * 0.28)
            g = ao * (0.98 - moss_t * 0.08)
            b = ao * (0.93 - moss_t * 0.34)
            loop[col_layer] = (r, g, b, 1.0)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()

    # Smooth-ish rock shading with crisp faceted silhouette
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.update()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)

    # 3 Distinct sculpted Jiangnan garden rocks (Yellow-stone / Taihu-style):
    #   Rock A: Tall hero standing Taihu garden peak (for pavilion corner & bamboo backdrop!)
    #   Rock B: Wide low horizontal stepping/border yellow-stone boulder (for edge lining!)
    #   Rock C: Medium angular clustered garden stone (for tree roots & shrub bases!)
    rA = make_scenic_rock("ScenicRock_A", radii=(0.68, 0.56, 0.96), subdiv=3, seed_offset=(1.3, 2.7, 0.5), strata_freq=4.2, crag_amp=0.34)
    rB = make_scenic_rock("ScenicRock_B", radii=(0.95, 0.62, 0.46), subdiv=3, seed_offset=(7.1, -3.4, 2.2), strata_freq=5.0, crag_amp=0.28)
    rC = make_scenic_rock("ScenicRock_C", radii=(0.62, 0.52, 0.58), subdiv=3, seed_offset=(-4.5, 6.2, -1.8), strata_freq=3.5, crag_amp=0.31)

    mat = bpy.data.materials.new("Mat_ScenicRock")
    mat.use_nodes = True
    for o in (rA, rB, rC):
        o.data.materials.append(mat)
        o.select_set(True)

    bpy.context.view_layer.objects.active = rA
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_vertex_color='MATERIAL',
        export_materials='EXPORT',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    tris = sum(len(o.data.polygons) for o in (rA, rB, rC))
    kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"[SCENIC ROCKS] {OUT_GLB} -> {kb:.1f} KB, total tris={tris}")


if __name__ == "__main__":
    main()
