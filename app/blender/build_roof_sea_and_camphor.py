"""
Builds two ultra-lightweight, photorealistic Blender 5.3.1 Draco GLB kits for authentic
aerial/bird's-eye Jiangnan water-town density (inspired by 黎里 / 同里 / 乌镇 / 姑苏平江路):

  1. suzhou-roof-sea-kit.glb (~40 KB, 5 distinct modular Suzhou building archetypes, ~200 tris each):
     - RoofBlock_LongRow:   Classic long parallel-ridge double-slope Suzhou rowhouse (12.0 x 6.4m)
     - RoofBlock_TwinHall:  2-Jin multi-courtyard house (前厅+暗天井+后楼, 10.6 x 11.4m)
     - RoofBlock_Skywell:   Square '口'-shaped 4-wing hollow skywell quad (12.2 x 12.2m, dark recessed pit!)
     - RoofBlock_GableHall: Stepped 3-tier Matouqiang firewall gable hall (8.2 x 7.4m)
     - RoofBlock_SideWing:  Low compact 1-story pitched-roof alley annex / shop (7.2 x 5.2m)
     * Uses material slots `Mat_Plaster`, `Mat_RoofTile`, `Mat_Timber`, `Mat_Bluestone` so Three.js
       maps our real PBR textures + baked vertex AO (`COLOR_0`) with ZERO extra texture downloads!

  2. suzhou-camphor-tree.glb (~30 KB, 3 distinct volumetric 3D multi-lobe Jiangnan camphor tree crowns):
     - Camphor_A / Camphor_B / Camphor_C: Organic puffed multi-sphere displaced crown clusters with
       deep interior-occlusion vertex colors + tapered dark bark trunk (`Mat_Bark`, `Mat_Canopy`).
       Looks like lush real rounded green aerial crowns from EVERY angle (top-down & eye-level!),
       eliminating flat X-cross asterisk planes!
"""
import os
import math
import bpy
import bmesh
from mathutils import Vector, noise

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
ROOF_OUT = os.path.join(MODELS_DIR, "suzhou-roof-sea-kit.glb")
TREE_OUT = os.path.join(MODELS_DIR, "suzhou-camphor-tree.glb")


def ensure_mats(names):
    mats = []
    for nm in names:
        m = bpy.data.materials.new(nm)
        m.use_nodes = True
        mats.append(m)
    return mats


def add_box(bm, uv_layer, col_layer, cx, cy, z0, z1, sx, sy, mat_idx, col_bot=(0.68, 0.68, 0.68, 1.0), col_top=(1.0, 1.0, 1.0, 1.0), uv_scale=0.35):
    hx, hy = sx * 0.5, sy * 0.5
    pts = [
        Vector((cx - hx, cy - hy, z0)), Vector((cx + hx, cy - hy, z0)),
        Vector((cx + hx, cy + hy, z0)), Vector((cx - hx, cy + hy, z0)),
        Vector((cx - hx, cy - hy, z1)), Vector((cx + hx, cy - hy, z1)),
        Vector((cx + hx, cy + hy, z1)), Vector((cx - hx, cy + hy, z1)),
    ]
    vs = [bm.verts.new(p) for p in pts]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]
    for fi, fidx in enumerate(faces):
        f = bm.faces.new([vs[i] for i in fidx])
        f.material_index = mat_idx
        for loop in f.loops:
            co = loop.vert.co
            if fi in (0, 1):
                loop[uv_layer].uv = (co.x * uv_scale, co.y * uv_scale)
            elif fi in (2, 3):
                loop[uv_layer].uv = (co.x * uv_scale, co.z * uv_scale)
            else:
                loop[uv_layer].uv = (co.y * uv_scale, co.z * uv_scale)
            t = 1.0 if co.z > (z0 + z1) * 0.5 else 0.0
            loop[col_layer] = (
                col_bot[0] * (1 - t) + col_top[0] * t,
                col_bot[1] * (1 - t) + col_top[1] * t,
                col_bot[2] * (1 - t) + col_top[2] * t,
                1.0,
            )


def add_pitched_roof_wing(bm, uv_layer, col_layer, cx, cy, z_base, w, d, h_wall, h_ridge, ridge_along='X', overhang=0.45, matouqiang=False):
    """
    Build a complete Suzhou wing: white plaster body + subtle dark timber frieze +
    curved-feel pitched dark slate roof slopes + crisp grey ridge beam + optional stepped Matouqiang gables!
    Material indices: 0=Mat_Plaster, 1=Mat_RoofTile, 2=Mat_Timber, 3=Mat_Bluestone
    """
    # Plaster wall body (darker AO right at ground & tucked right under overhanging eaves!)
    add_box(bm, uv_layer, col_layer, cx, cy, z_base, z_base + h_wall, w, d, 0,
            col_bot=(0.62, 0.62, 0.60, 1.0), col_top=(0.94, 0.94, 0.93, 1.0), uv_scale=0.32)
    # Dark under-eave shadow fascia band (gives crisp photographic eave depth from aerial view!)
    add_box(bm, uv_layer, col_layer, cx, cy, z_base + h_wall - 0.32, z_base + h_wall + 0.04, w + 0.14, d + 0.14, 2,
            col_bot=(0.45, 0.43, 0.40, 1.0), col_top=(0.60, 0.58, 0.55, 1.0), uv_scale=0.5)

    # Pitched roof (ridge along X or Y)
    z_eave = z_base + h_wall - 0.12
    z_top = z_base + h_wall + h_ridge
    if ridge_along == 'X':
        lx = w * 0.5 + overhang * 0.72
        ly = d * 0.5 + overhang
        # Two sloped roof faces + gable triangles + thick ridge beam
        def slope_quad(p0, p1, p2, p3, shade_eave=0.72, shade_top=1.0):
            vs = [bm.verts.new(p) for p in (p0, p1, p2, p3)]
            f = bm.faces.new(vs)
            f.material_index = 1
            for li, loop in enumerate(f.loops):
                co = loop.vert.co
                loop[uv_layer].uv = (co.x * 0.55, (co.y - cy) * 0.65)
                s = shade_top if li in (2, 3) else shade_eave
                loop[col_layer] = (s, s, s, 1.0)
        # Front (-Y) & Back (+Y) slopes (double-sided visual thickness via thick slab)
        slope_quad(Vector((cx - lx, cy - ly, z_eave)), Vector((cx + lx, cy - ly, z_eave)),
                   Vector((cx + lx, cy, z_top)), Vector((cx - lx, cy, z_top)), 0.70, 0.98)
        slope_quad(Vector((cx + lx, cy + ly, z_eave)), Vector((cx - lx, cy + ly, z_eave)),
                   Vector((cx - lx, cy, z_top)), Vector((cx + lx, cy, z_top)), 0.74, 1.00)
        # Slight upward soffit closure
        slope_quad(Vector((cx + lx, cy - ly, z_eave - 0.12)), Vector((cx - lx, cy - ly, z_eave - 0.12)),
                   Vector((cx - lx, cy, z_top - 0.12)), Vector((cx + lx, cy, z_top - 0.12)), 0.38, 0.48)
        slope_quad(Vector((cx - lx, cy + ly, z_eave - 0.12)), Vector((cx + lx, cy + ly, z_eave - 0.12)),
                   Vector((cx + lx, cy, z_top - 0.12)), Vector((cx - lx, cy, z_top - 0.12)), 0.38, 0.48)
        # Crisp plaster gable triangles closing left & right ends
        for sx in (-1, 1):
            gx = cx + sx * (w * 0.5)
            tri = [
                Vector((gx, cy - d * 0.5, z_base + h_wall)),
                Vector((gx, cy + d * 0.5, z_base + h_wall)),
                Vector((gx, cy, z_top - 0.04)),
            ]
            if sx < 0:
                tri.reverse()
            f = bm.faces.new([bm.verts.new(p) for p in tri])
            f.material_index = 0
            for loop in f.loops:
                loop[uv_layer].uv = (loop.vert.co.y * 0.32, loop.vert.co.z * 0.32)
                loop[col_layer] = (0.92, 0.92, 0.91, 1.0)
        # Prominent Suzhou white-trimmed dark ridge spine (正脊 — crisp rhythm from aerial view!)
        add_box(bm, uv_layer, col_layer, cx, cy, z_top - 0.06, z_top + 0.24, lx * 2.04, 0.30, 3,
                col_bot=(0.76, 0.76, 0.75, 1.0), col_top=(1.02, 1.02, 1.00, 1.0), uv_scale=0.5)
        # Optional stepped 3-tier white Matouqiang firewall gables on both ends!
        if matouqiang:
            for sx in (-1, 1):
                gx = cx + sx * (w * 0.5 + 0.14)
                steps = [
                    (d + 0.42, z_base + h_wall + h_ridge * 0.36),
                    (d * 0.62, z_base + h_wall + h_ridge * 0.78),
                    (d * 0.30, z_top + 0.52),
                ]
                for sw, sh in steps:
                    add_box(bm, uv_layer, col_layer, gx, cy, z_base, sh, 0.34, sw, 0,
                            col_bot=(0.68, 0.68, 0.66, 1.0), col_top=(0.98, 0.98, 0.97, 1.0), uv_scale=0.32)
                    add_box(bm, uv_layer, col_layer, gx, cy, sh, sh + 0.16, 0.50, sw + 0.18, 1,
                            col_bot=(0.55, 0.55, 0.55, 1.0), col_top=(0.75, 0.75, 0.75, 1.0), uv_scale=0.6)
    else:
        lx = w * 0.5 + overhang
        ly = d * 0.5 + overhang * 0.72
        def slope_quad(p0, p1, p2, p3, shade_eave=0.72, shade_top=1.0):
            vs = [bm.verts.new(p) for p in (p0, p1, p2, p3)]
            f = bm.faces.new(vs)
            f.material_index = 1
            for li, loop in enumerate(f.loops):
                co = loop.vert.co
                loop[uv_layer].uv = (co.y * 0.55, (co.x - cx) * 0.65)
                s = shade_top if li in (2, 3) else shade_eave
                loop[col_layer] = (s, s, s, 1.0)
        slope_quad(Vector((cx - lx, cy + ly, z_eave)), Vector((cx - lx, cy - ly, z_eave)),
                   Vector((cx, cy - ly, z_top)), Vector((cx, cy + ly, z_top)), 0.70, 0.98)
        slope_quad(Vector((cx + lx, cy - ly, z_eave)), Vector((cx + lx, cy + ly, z_eave)),
                   Vector((cx, cy + ly, z_top)), Vector((cx, cy - ly, z_top)), 0.74, 1.00)
        slope_quad(Vector((cx - lx, cy - ly, z_eave - 0.12)), Vector((cx - lx, cy + ly, z_eave - 0.12)),
                   Vector((cx, cy + ly, z_top - 0.12)), Vector((cx, cy - ly, z_top - 0.12)), 0.38, 0.48)
        slope_quad(Vector((cx + lx, cy + ly, z_eave - 0.12)), Vector((cx + lx, cy - ly, z_eave - 0.12)),
                   Vector((cx, cy - ly, z_top - 0.12)), Vector((cx, cy + ly, z_top - 0.12)), 0.38, 0.48)
        for sy in (-1, 1):
            gy = cy + sy * (d * 0.5)
            tri = [
                Vector((cx - w * 0.5, gy, z_base + h_wall)),
                Vector((cx + w * 0.5, gy, z_base + h_wall)),
                Vector((cx, gy, z_top - 0.04)),
            ]
            if sy > 0:
                tri.reverse()
            f = bm.faces.new([bm.verts.new(p) for p in tri])
            f.material_index = 0
            for loop in f.loops:
                loop[uv_layer].uv = (loop.vert.co.x * 0.32, loop.vert.co.z * 0.32)
                loop[col_layer] = (0.92, 0.92, 0.91, 1.0)
        add_box(bm, uv_layer, col_layer, cx, cy, z_top - 0.06, z_top + 0.24, 0.30, ly * 2.04, 3,
                col_bot=(0.76, 0.76, 0.75, 1.0), col_top=(1.02, 1.02, 1.00, 1.0), uv_scale=0.5)
        if matouqiang:
            for sy in (-1, 1):
                gy = cy + sy * (d * 0.5 + 0.14)
                steps = [
                    (w + 0.42, z_base + h_wall + h_ridge * 0.36),
                    (w * 0.62, z_base + h_wall + h_ridge * 0.78),
                    (w * 0.30, z_top + 0.52),
                ]
                for sw, sh in steps:
                    add_box(bm, uv_layer, col_layer, cx, gy, z_base, sh, sw, 0.34, 0,
                            col_bot=(0.68, 0.68, 0.66, 1.0), col_top=(0.98, 0.98, 0.97, 1.0), uv_scale=0.32)
                    add_box(bm, uv_layer, col_layer, cx, gy, sh, sh + 0.16, sw + 0.18, 0.50, 1,
                            col_bot=(0.55, 0.55, 0.55, 1.0), col_top=(0.75, 0.75, 0.75, 1.0), uv_scale=0.6)


def make_roof_obj(name, build_fn, mats):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    col_layer = bm.loops.layers.color.new("Color")
    build_fn(bm, uv_layer, col_layer)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.normal_update()
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    for m in mats:
        obj.data.materials.append(m)
    bpy.context.collection.objects.link(obj)
    return obj


def export_split_by_mat(objs, out_path):
    """Export keeping exact object__material names by separating loose material slots."""
    exported = []
    for obj in objs:
        bpy.ops.object.select_all(action='DESELECT')
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        base_name = obj.name
        bpy.ops.mesh.separate(type='MATERIAL')
        for part in bpy.context.selected_objects:
            mname = part.active_material.name if part.active_material else "Mat_Plaster"
            part.name = f"{base_name}__{mname}"
            exported.append(part)
    bpy.ops.object.select_all(action='DESELECT')
    for o in exported:
        o.select_set(True)
    bpy.context.view_layer.objects.active = exported[0]
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_vertex_color='ACTIVE',
        export_materials='EXPORT',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    tris = sum(len(o.data.polygons) for o in exported)
    print(f"[EXPORT] {out_path} -> {os.path.getsize(out_path)/1024.0:.1f} KB, parts={len(exported)}, tris={tris}")


def build_roof_sea_kit():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = ensure_mats(["Mat_Plaster", "Mat_RoofTile", "Mat_Timber", "Mat_Bluestone"])

    # Note: In Blender (X,Y,Z), ridge_along='Y' aligns along Three.js Z (parallel to canal)!
    objs = []
    # 1. LongRow: classic 2-story parallel-ridge Suzhou rowhouse with Matouqiang ends (6.0 x 11.6m)
    objs.append(make_roof_obj("RoofBlock_LongRow", lambda bm, uv, c: (
        add_pitched_roof_wing(bm, uv, c, 0, 0, 0, 5.8, 11.4, 4.9, 2.35, 'Y', 0.42, matouqiang=True)
    ), mats))

    # 2. TwinHall: classic 2-Jin stacked compound (front 1.5-story + dark courtyard pit + taller 2-story rear hall, 10.4 x 9.6m)
    objs.append(make_roof_obj("RoofBlock_TwinHall", lambda bm, uv, c: (
        add_pitched_roof_wing(bm, uv, c, -2.85, 0, 0, 4.4, 9.4, 4.2, 1.95, 'Y', 0.36, matouqiang=True),
        add_pitched_roof_wing(bm, uv, c,  2.85, 0, 0, 4.6, 9.4, 5.4, 2.35, 'Y', 0.38, matouqiang=True),
        add_box(bm, uv, c, 0, -4.45, 0, 3.3, 2.2, 0.36, 0, (0.6,0.6,0.6,1), (0.95,0.95,0.95,1)),
        add_box(bm, uv, c, 0,  4.45, 0, 3.3, 2.2, 0.36, 0, (0.6,0.6,0.6,1), (0.95,0.95,0.95,1)),
        add_box(bm, uv, c, 0, 0, 0, 0.14, 2.4, 8.8, 3, (0.32,0.34,0.31,1), (0.38,0.40,0.37,1)),
    ), mats))

    # 3. Skywell: iconic hollow '口'-shaped 4-wing Jiangnan courtyard mansion (10.8 x 11.2m)
    objs.append(make_roof_obj("RoofBlock_Skywell", lambda bm, uv, c: (
        add_pitched_roof_wing(bm, uv, c, -3.5, 0, 0, 3.6, 11.0, 4.4, 1.85, 'Y', 0.34, matouqiang=True),
        add_pitched_roof_wing(bm, uv, c,  3.5, 0, 0, 3.8, 11.0, 5.3, 2.15, 'Y', 0.36, matouqiang=True),
        add_pitched_roof_wing(bm, uv, c, 0, -3.9, 0, 4.2, 3.2, 3.8, 1.45, 'X', 0.28, matouqiang=False),
        add_pitched_roof_wing(bm, uv, c, 0,  3.9, 0, 4.2, 3.2, 3.8, 1.45, 'X', 0.28, matouqiang=False),
        add_box(bm, uv, c, 0, 0, 0, 0.14, 4.0, 5.2, 3, (0.30,0.34,0.29,1), (0.36,0.40,0.35,1)),
    ), mats))

    # 4. GableHall: crisp 3-tier Matouqiang wide ridge block (7.6 x 6.4m)
    objs.append(make_roof_obj("RoofBlock_GableHall", lambda bm, uv, c: (
        add_pitched_roof_wing(bm, uv, c, 0, 0, 0, 7.2, 6.2, 5.2, 2.45, 'X', 0.40, matouqiang=True)
    ), mats))

    # 5. SideWing: compact low 1-story annex bridging tight corners (4.8 x 7.4m)
    objs.append(make_roof_obj("RoofBlock_SideWing", lambda bm, uv, c: (
        add_pitched_roof_wing(bm, uv, c, 0, 0, 0, 4.6, 7.2, 3.15, 1.55, 'Y', 0.34, matouqiang=False)
    ), mats))

    export_split_by_mat(objs, ROOF_OUT)


def make_camphor_tree(name, seed, lobes, trunk_h, mats):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    col_layer = bm.loops.layers.color.new("Color")

    # 1. Grounded slightly gnarled dark bark trunk (mat 0 = Mat_Bark)
    r_bot, r_top = 0.28, 0.14
    segs = 6
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=True, segments=segs, radius1=r_bot, radius2=r_top, depth=trunk_h)
    for v in bm.verts:
        v.co.z += trunk_h * 0.5
        t = v.co.z / trunk_h
        v.co.x += math.sin(t * 2.4 + seed) * 0.12
        v.co.y += math.cos(t * 2.1 + seed * 1.3) * 0.12
    for f in bm.faces:
        f.material_index = 0
        for loop in f.loops:
            loop[uv_layer].uv = (loop.vert.co.x * 2.0, loop.vert.co.z * 0.8)
            h_t = max(0.0, min(1.0, loop.vert.co.z / trunk_h))
            s = 0.42 + 0.22 * (1.0 - h_t)
            loop[col_layer] = (s, s * 0.94, s * 0.86, 1.0)

    # 2. Multi-lobe lush organic volumetric camphor crown (mat 1 = Mat_Canopy)
    crown_center = Vector((0.0, 0.0, trunk_h + 1.35))
    so = Vector((seed * 3.1, seed * -1.7, seed * 2.3))
    for lx, ly, lz, rx, ry, rz in lobes:
        ret = bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1.0)
        lverts = set(ret["verts"])
        for v in lverts:
            p = v.co.copy()
            n1 = noise.noise(p * 1.85 + so + Vector((lx, ly, lz)))
            n2 = noise.noise(p * 3.90 + so * 1.4)
            # Soft leafy bumpy billow silhouette (looks like real aerial camphor foliage puffs!)
            disp = 1.0 + n1 * 0.26 + n2 * 0.13
            v.co = Vector((lx + p.x * rx * disp, ly + p.y * ry * disp, lz + p.z * rz * disp))
        for f in bm.faces:
            if f.verts[0] in lverts:
                f.material_index = 1
                f.smooth = True

    bm.normal_update()
    # Bake lush aerial canopy self-shadowing (deep dark mossy underside -> fresh sunlit olive-emerald crown top!)
    for f in bm.faces:
        if f.material_index == 1:
            for loop in f.loops:
                v = loop.vert
                rel = v.co - crown_center
                h_n = max(0.0, min(1.0, (v.co.z - (trunk_h - 0.2)) / 3.8))
                rad_n = max(0.0, min(1.0, rel.length / 2.9))
                up = max(0.0, v.normal.z)
                n_var = noise.noise(v.co * 1.4 + so) * 0.14
                lit = max(0.28, min(1.12, 0.36 + h_n * 0.34 + rad_n * 0.22 + up * 0.20 + n_var))
                # Shift shadow slightly cooler deep emerald, sunlit tips slightly warmer fresh yellow-green (just like real camphor photos!)
                r = lit * (0.76 + 0.18 * h_n)
                g = lit * (0.98 + 0.06 * h_n)
                b = lit * (0.58 - 0.06 * h_n)
                loop[col_layer] = (r, g, b, 1.0)
                loop[uv_layer].uv = (v.co.x * 0.65, v.co.y * 0.65)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    for m in mats:
        obj.data.materials.append(m)
    bpy.context.collection.objects.link(obj)
    return obj


def build_camphor_trees():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = ensure_mats(["Mat_Bark", "Mat_Canopy"])
    tA = make_camphor_tree("Camphor_A", 1.2, [
        ( 0.0,  0.0, 4.1, 2.2, 2.1, 1.7),
        (-1.5,  0.6, 3.4, 1.5, 1.4, 1.25),
        ( 1.5, -0.5, 3.5, 1.6, 1.5, 1.3),
        ( 0.3,  1.4, 3.6, 1.45, 1.4, 1.2),
        (-0.4, -1.3, 3.3, 1.4, 1.35, 1.15),
        ( 0.2,  0.2, 5.1, 1.35, 1.3, 1.05),
    ], 2.7, mats)
    tB = make_camphor_tree("Camphor_B", 4.7, [
        ( 0.0,  0.0, 3.8, 2.0, 1.85, 1.55),
        ( 1.3,  0.9, 3.2, 1.45, 1.35, 1.2),
        (-1.4, -0.6, 3.3, 1.55, 1.4, 1.2),
        (-0.2,  1.3, 4.4, 1.3, 1.25, 1.05),
        ( 0.7, -1.2, 3.4, 1.35, 1.3, 1.1),
    ], 2.5, mats)
    tC = make_camphor_tree("Camphor_C", 8.3, [
        ( 0.0,  0.0, 3.1, 1.6, 1.55, 1.3),
        (-1.0,  0.5, 2.7, 1.15, 1.1, 0.95),
        ( 1.0, -0.4, 2.8, 1.2, 1.15, 1.0),
        ( 0.1,  0.8, 3.8, 1.05, 1.0, 0.85),
    ], 2.1, mats)
    export_split_by_mat([tA, tB, tC], TREE_OUT)


if __name__ == "__main__":
    build_roof_sea_kit()
    build_camphor_trees()
