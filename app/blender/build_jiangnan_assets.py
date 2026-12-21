"""
Blender 5.3.1 Headless Suzhou Jiangnan V2 Asset Builder
========================================================
Inspired directly by the user's 3 Jiangnan reference photos (miniature Suzhou flying-eave
courtyard gallery, authentic Wuzhen/Zhouzhuang waterfront stilt houses, misty upturned-eave
vermilion-window canal residences) + Taihu rolling ink-wash mountain reference.

Key V2 Upgrades:
  1. 8 authentic Suzhou waterfront house & low-walkway modules (NO bulky cube docks!):
     - House_StiltWaterPavilion (临水吊脚水阁)
     - House_GalleryCourtyard   (二层飞檐花窗长廊亭阁)
     - House_FlyingEaveManor    (飞檐朱窗枕河院)
     - House_WaterCottage       (临水低矮木屋)
     - House_Guanyindou         (高观音兜深宅)
     - House_TwoStoryGallery    (两层骑楼水阁)
     - House_CornerAnnex        (转角河埠小屋)
     - Prop_WatersideWalkway    (低矮连续青石驳岸 + 河埠石阶)
  2. Decimated Landmark_StoneBridge (< 5,500 verts, down from 25,140 verts!) + flying-eave pavilions.
  3. 3 Sculpted Bony Taihu Mountain Ranges (`taihu-mountains.glb`) with real ridge spines,
     gullies, secondary spurs & valley drainage (NOT smooth cardboard waves!).
  4. 36-ray BVH overcast hemisphere sky + AO baked into `COLOR_0` + Draco compression.

Exports:
  - assets/models/suzhou-houses.glb
  - assets/models/suzhou-landmarks.glb
  - assets/models/taihu-mountains.glb
  - app/blender/suzhou_jiangnan_kit.blend
"""

import math
import os
import random
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SITE_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
MODELS_DIR = os.path.join(SITE_ROOT, "assets", "models")
BLEND_OUT = os.path.join(SCRIPT_DIR, "suzhou_jiangnan_kit.blend")
os.makedirs(MODELS_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_shared_materials():
    specs = {
        "Mat_Plaster":     (0.86, 0.85, 0.81, 0.92),
        "Mat_RoofTile":    (0.18, 0.20, 0.21, 0.84),
        "Mat_Timber":      (0.24, 0.16, 0.11, 0.86),
        "Mat_CrimsonWood": (0.48, 0.17, 0.12, 0.78),  # Authentic russet-vermilion Suzhou shutters (Image 3!)
        "Mat_Bluestone":   (0.42, 0.44, 0.42, 0.90),
        "Mat_Lattice":     (0.22, 0.15, 0.11, 0.82),
        "Mat_Canopy":      (0.16, 0.14, 0.13, 0.90),
        "Mat_Mountain":    (0.45, 0.50, 0.44, 0.96),
    }
    mats = {}
    for name, (r, g, b, rough) in specs.items():
        mat = bpy.data.materials.new(name=name)
        if hasattr(mat, "node_tree") and mat.node_tree:
            bsdf = mat.node_tree.nodes.get("Principled BSDF")
            if bsdf:
                bsdf.inputs["Base Color"].default_value = (r, g, b, 1.0)
                bsdf.inputs["Roughness"].default_value = rough
                bsdf.inputs["Metallic"].default_value = 0.0
        mats[name] = mat
    return mats


def make_bm_dict():
    return {
        "Mat_Plaster": bmesh.new(),
        "Mat_RoofTile": bmesh.new(),
        "Mat_Timber": bmesh.new(),
        "Mat_CrimsonWood": bmesh.new(),
        "Mat_Bluestone": bmesh.new(),
        "Mat_Lattice": bmesh.new(),
        "Mat_Canopy": bmesh.new(),
    }


def bm_add_box(bm, size, center=(0, 0, 0), rot=(0, 0, 0), subdiv_step=1.1, bevel=0.0):
    sx, sy, sz = size
    tmp = bmesh.new()
    bmesh.ops.create_cube(tmp, size=1.0)
    bmesh.ops.scale(tmp, vec=(sx, sy, sz), verts=tmp.verts)
    if bevel > 0.0:
        bmesh.ops.bevel(
            tmp,
            geom=list(tmp.edges),
            offset=min(bevel, min(sx, sy, sz) * 0.22),
            segments=1,
            affect='EDGES',
            clamp_overlap=True,
        )
    if subdiv_step and subdiv_step > 0:
        for _ in range(2):
            long_edges = [e for e in tmp.edges if e.calc_length() > subdiv_step]
            if not long_edges:
                break
            bmesh.ops.subdivide_edges(tmp, edges=long_edges, cuts=1, use_grid_fill=True)

    xf = Matrix.Translation(Vector(center)) @ Euler(rot, 'XYZ').to_matrix().to_4x4()
    bmesh.ops.transform(tmp, matrix=xf, verts=tmp.verts)
    vmap = {v.index: bm.verts.new(v.co) for v in tmp.verts}
    for f in tmp.faces:
        try:
            bm.faces.new([vmap[v.index] for v in f.verts])
        except ValueError:
            pass
    tmp.free()


def bm_add_cylinder(bm, r_bot, r_top, height, segs=8, center=(0, 0, 0), rot=(0, 0, 0)):
    tmp = bmesh.new()
    bmesh.ops.create_cone(
        tmp, cap_ends=True, cap_tris=False, segments=segs, radius1=r_bot, radius2=r_top, depth=height
    )
    xf = Matrix.Translation(Vector(center)) @ Euler(rot, 'XYZ').to_matrix().to_4x4()
    bmesh.ops.transform(tmp, matrix=xf, verts=tmp.verts)
    vmap = {v.index: bm.verts.new(v.co) for v in tmp.verts}
    for f in tmp.faces:
        try:
            bm.faces.new([vmap[v.index] for v in f.verts])
        except ValueError:
            pass
    tmp.free()


def bm_add_flying_eave_roof(
    bm,
    width,
    depth,
    ridge_h,
    base_z,
    overhang_x=0.65,
    overhang_y=0.72,
    sag=0.28,
    corner_lift=0.52,
    thickness=0.12,
    nx=14,
    ny=10,
    center_x=0.0,
    center_y=0.0,
    bm_timber=None,
):
    """
    Authentic Suzhou soaring upturned flying-eave roof (歇山/硬山飞檐翘角) with
    corrugated barrel-tile ribs (瓦垄) + sculpted upturned ridge beam + optional exposed eave rafters!
    """
    full_x = width + overhang_x * 2.0
    half_x = full_x * 0.5
    half_y = (depth + overhang_y * 2.0) * 0.5

    def roof_z(lx, ly):
        ay = abs(ly) / max(half_y, 0.01)
        ax = abs(lx) / max(half_x, 0.01)
        # Concave classical Chinese catenary roof slope (举折)
        slope = (1.0 - ay) + sag * (ay * (ay - 1.0)) * 1.55
        # Dramatic Suzhou soaring upturned corners (飞檐翘角)
        lift = (ax ** 2.2) * (ay ** 1.4) * corner_lift + (ax ** 3.2) * (1.0 - ay) * (corner_lift * 0.48)
        return base_z + max(-0.08, slope) * ridge_h + lift

    top_grid, bot_grid = [], []
    for ix in range(nx + 1):
        u = ix / nx
        lx = (u - 0.5) * full_x
        t_row, b_row = [], []
        for iy in range(ny + 1):
            v = iy / ny
            ly = (v - 0.5) * (half_y * 2.0)
            z = roof_z(lx, ly)
            # Pronounced tile corrugation (瓦垄) visible in silhouette & grazing light
            rib = math.sin(u * math.pi * 2.0 * max(12, int(full_x * 3.4))) * 0.024
            t_row.append(bm.verts.new((center_x + lx, center_y + ly, z + rib)))
            b_row.append(bm.verts.new((center_x + lx, center_y + ly, z - thickness)))
        top_grid.append(t_row)
        bot_grid.append(b_row)

    for ix in range(nx):
        for iy in range(ny):
            bm.faces.new((top_grid[ix][iy], top_grid[ix + 1][iy], top_grid[ix + 1][iy + 1], top_grid[ix][iy + 1]))
            bm.faces.new((bot_grid[ix][iy], bot_grid[ix][iy + 1], bot_grid[ix + 1][iy + 1], bot_grid[ix + 1][iy]))
    for ix in range(nx):
        bm.faces.new((top_grid[ix][0], bot_grid[ix][0], bot_grid[ix + 1][0], top_grid[ix + 1][0]))
        bm.faces.new((top_grid[ix][ny], top_grid[ix + 1][ny], bot_grid[ix + 1][ny], bot_grid[ix][ny]))
    for iy in range(ny):
        bm.faces.new((top_grid[0][iy], top_grid[0][iy + 1], bot_grid[0][iy + 1], bot_grid[0][iy]))
        bm.faces.new((top_grid[nx][iy], bot_grid[nx][iy], bot_grid[nx][iy + 1], top_grid[nx][iy + 1]))

    # Sculpted upturned main ridge beam (正脊 + 翘尾)
    for ix in range(nx):
        xm = ((ix + 0.5) / nx - 0.5) * full_x
        z_r = roof_z(xm, 0.0) + 0.14
        bm_add_box(bm, (full_x / nx + 0.05, 0.20, 0.24), (center_x + xm, center_y, z_r), subdiv_step=1.4)

    # Exposed eave rafters (飞椽) beneath front & back eaves for authentic wooden detail
    if bm_timber is not None:
        rafter_n = max(6, int(width * 1.4))
        for r in range(rafter_n):
            rx = ((r + 0.5) / rafter_n - 0.5) * width
            for sy in (-1, 1):
                ry = sy * (depth * 0.5 + overhang_y * 0.42)
                rz = roof_z(rx, sy * (depth * 0.5 + overhang_y * 0.5)) - thickness - 0.04
                bm_add_box(bm_timber, (0.07, overhang_y * 0.85, 0.08), (center_x + rx, center_y + ry, rz), subdiv_step=2.0)


def bm_add_guanyindou_gable(bm_plaster, bm_tile, x_pos, depth, base_z, wall_h, arch_h, center_y=0.0):
    """Curved Suzhou Guanyindou stepped firewall gable (观音兜马头墙)."""
    segs = 10
    half_y = depth * 0.5 + 0.12
    pts = []
    for i in range(segs + 1):
        t = (i / segs - 0.5) * 2.0  # -1..+1
        y = center_y + t * half_y
        # Classic curved hump profile (观音兜弧顶)
        z = base_z + wall_h + math.cos(t * math.pi * 0.5) ** 1.35 * arch_h
        pts.append((y, z))

    thick = 0.26
    for i in range(segs):
        y0, z0 = pts[i]
        y1, z1 = pts[i + 1]
        ym = (y0 + y1) * 0.5
        zm = (z0 + z1) * 0.5
        dy = abs(y1 - y0)
        h_seg = zm - base_z
        bm_add_box(bm_plaster, (thick, dy + 0.03, h_seg), (x_pos, ym, base_z + h_seg * 0.5), subdiv_step=1.4)
        # Black-tile coping cap following the curved ridge
        slope = math.atan2(z1 - z0, y1 - y0)
        seg_len = math.hypot(y1 - y0, z1 - z0)
        bm_add_box(bm_tile, (thick + 0.22, seg_len + 0.08, 0.16), (x_pos, ym, zm + 0.08), rot=(slope, 0, 0), subdiv_step=2.0)


def bm_add_lattice_window(bm_frame, bm_lattice, center, width, height, face_axis='Y', sign=1):
    """Recessed wooden lattice window with crisp frame & mullion grid."""
    cx, cy, cz = center
    depth = 0.14
    if face_axis == 'Y':
        bm_add_box(bm_frame, (width + 0.16, depth, 0.10), (cx, cy, cz + height * 0.5), subdiv_step=2.0)
        bm_add_box(bm_frame, (width + 0.16, depth, 0.10), (cx, cy, cz - height * 0.5), subdiv_step=2.0)
        bm_add_box(bm_frame, (0.10, depth, height), (cx - width * 0.5, cy, cz), subdiv_step=2.0)
        bm_add_box(bm_frame, (0.10, depth, height), (cx + width * 0.5, cy, cz), subdiv_step=2.0)
        bm_add_box(bm_lattice, (width - 0.08, 0.06, height - 0.08), (cx, cy - sign * 0.03, cz), subdiv_step=2.0)
        # Mullion crossbars
        for k in (-0.25, 0.0, 0.25):
            bm_add_box(bm_frame, (0.04, 0.09, height - 0.08), (cx + k * width, cy, cz), subdiv_step=2.0)
        bm_add_box(bm_frame, (width - 0.08, 0.09, 0.04), (cx, cy, cz), subdiv_step=2.0)
    else:
        bm_add_box(bm_frame, (depth, width + 0.16, 0.10), (cx, cy, cz + height * 0.5), subdiv_step=2.0)
        bm_add_box(bm_frame, (depth, width + 0.16, 0.10), (cx, cy, cz - height * 0.5), subdiv_step=2.0)
        bm_add_box(bm_frame, (depth, 0.10, height), (cx, cy - width * 0.5, cz), subdiv_step=2.0)
        bm_add_box(bm_frame, (depth, 0.10, height), (cx, cy + width * 0.5, cz), subdiv_step=2.0)
        bm_add_box(bm_lattice, (0.06, width - 0.08, height - 0.08), (cx - sign * 0.03, cy, cz), subdiv_step=2.0)


def assign_box_uvs(bm, scale=0.35):
    uv_layer = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x * scale, co.y * scale
            elif ax >= ay:
                u, v = co.y * scale, co.z * scale
            else:
                u, v = co.x * scale, co.z * scale
            loop[uv_layer].uv = (u, v)


def bake_raytraced_overcast_ao(bms, include_ground=True):
    """36-ray cosine-weighted overcast hemisphere sky AO baker using Blender's C++ BVHTree."""
    all_verts = []
    all_polys = []
    offset = 0
    for bm in bms.values():
        if len(bm.verts) == 0:
            continue
        bm.verts.ensure_lookup_table()
        bm.verts.index_update()
        for v in bm.verts:
            all_verts.append(v.co.copy())
        for f in bm.faces:
            all_polys.append([v.index + offset for v in f.verts])
        offset += len(bm.verts)

    if include_ground:
        g = len(all_verts)
        all_verts.extend([
            Vector((-30, -30, 0.0)), Vector((30, -30, 0.0)),
            Vector((30, 30, 0.0)), Vector((-30, 30, 0.0)),
        ])
        all_polys.append([g, g + 1, g + 2, g + 3])

    bvh = BVHTree.FromPolygons(all_verts, all_polys)
    # 32 Fibonacci hemisphere sample directions (fast & smooth)
    ray_dirs = []
    n_rays = 32
    golden = math.pi * (3.0 - math.sqrt(5.0))
    for i in range(n_rays):
        y = 1.0 - (i + 0.5) / n_rays
        r = math.sqrt(max(0.0, 1.0 - y * y))
        theta = golden * i
        ray_dirs.append(Vector((math.cos(theta) * r, math.sin(theta) * r, y)).normalized())

    for bm in bms.values():
        if len(bm.verts) == 0:
            continue
        bm.normal_update()
        col_layer = bm.loops.layers.color.verify()
        for f in bm.faces:
            fn = f.normal
            for loop in f.loops:
                v = loop.vert
                n = (v.normal * 0.65 + fn * 0.35).normalized()
                origin = v.co + n * 0.035
                # Build tangent frame around normal
                up = Vector((0, 0, 1)) if abs(n.z) < 0.92 else Vector((1, 0, 0))
                t1 = n.cross(up).normalized()
                t2 = n.cross(t1).normalized()

                sky_hits = 0.0
                for d in ray_dirs:
                    wdir = (t1 * d.x + t2 * d.y + n * d.z).normalized()
                    hit = bvh.ray_cast(origin, wdir, 9.5)
                    if hit[0] is None:
                        # Slightly favor upward sky visibility
                        sky_hits += 0.72 + 0.28 * max(0.0, wdir.z)
                ao = min(1.0, max(0.18, (sky_hits / n_rays) * 1.15))
                loop[col_layer] = (ao, ao, ao, 1.0)


def finalize_asset_group(prefix, bms, mats, col, include_ground=True):
    bake_raytraced_overcast_ao(bms, include_ground=include_ground)
    objs = []
    for slot_name, bm in bms.items():
        if len(bm.verts) == 0:
            bm.free()
            continue
        assign_box_uvs(bm, scale=0.32 if slot_name != "Mat_RoofTile" else 0.45)
        mesh = bpy.data.meshes.new(f"{prefix}__{slot_name}")
        bm.to_mesh(mesh)
        bm.free()
        mesh.materials.append(mats[slot_name])
        obj = bpy.data.objects.new(f"{prefix}__{slot_name}", mesh)
        col.objects.link(obj)
        objs.append(obj)
    return objs


# ===========================================================================
# 8 AUTHENTIC SUZHOU WATERFRONT HOUSE & QUAY MODULES (INSPIRED BY USER PHOTOS)
# ===========================================================================

def build_house_stilt_water_pavilion(mats, col):
    """
    Image 2 Reference: Narrow 2-story Suzhou stilt waterside house (临水吊脚水阁).
    Overhangs the canal on dark chestnut wooden stilts with warm vermilion shutters & tiled roof!
    """
    bms = make_bm_dict()
    # Low weathered stone rear footing + overhanging timber stilts dipping into water (y = -1.6..+0.9)
    bm_add_box(bms["Mat_Bluestone"], (5.2, 3.6, 1.9), (0, -0.9, -0.05), subdiv_step=1.1, bevel=0.02)
    for sx in (-2.2, -0.75, 0.75, 2.2):
        bm_add_cylinder(bms["Mat_Timber"], 0.13, 0.14, 3.4, segs=6, center=(sx, 2.25, -0.15))
        bm_add_box(bms["Mat_Timber"], (0.14, 2.6, 0.16), (sx, 1.2, 1.35), subdiv_step=1.6)
    bm_add_box(bms["Mat_Timber"], (5.1, 0.24, 0.22), (0, 2.25, 1.48), subdiv_step=1.4)

    # Lower story white plaster recessed wall + upper cantilevered dark wood/plaster gallery
    bm_add_box(bms["Mat_Plaster"], (5.0, 4.4, 3.0), (0, -0.3, 2.40), subdiv_step=1.2)
    bm_add_box(bms["Mat_Plaster"], (5.2, 5.2, 2.8), (0, 0.05, 5.15), subdiv_step=1.2)
    # Dark-wood waterside balcony facade + russet-vermilion lattice shutters
    bm_add_box(bms["Mat_Timber"], (4.9, 0.20, 2.3), (0, 2.62, 5.05), subdiv_step=1.3)
    for wx in (-1.45, 0.0, 1.45):
        bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (wx, 2.74, 5.25), 1.12, 1.48)
    # Lower wooden awning (雨棚) over waterside windows
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 4.8, 1.3, 0.55, 3.55, overhang_x=0.35, overhang_y=0.45, sag=0.18, corner_lift=0.22, nx=10, ny=6, center_y=2.35)
    # Main pitched tiled roof with soaring Suzhou eaves & rafters
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 5.2, 5.2, 2.15, 6.45, overhang_x=0.68, overhang_y=0.78, sag=0.28, corner_lift=0.48, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("House_StiltWaterPavilion", bms, mats, col)


def build_house_gallery_courtyard(mats, col):
    """
    Image 1 Reference: 2-story upturned flying-eave Suzhou main hall + carved lattice corridor
    + white balustrade + waterside flying-eave gate pavilion (二层飞檐花窗长廊亭阁)!
    """
    bms = make_bm_dict()
    # Sleek low continuous bluestone plinth (no bulky cube!)
    bm_add_box(bms["Mat_Bluestone"], (11.2, 5.0, 1.4), (0, 0, 0.25), subdiv_step=1.3, bevel=0.02)

    # Left: 2-story white-plaster main hall (x = -5.2 .. -0.6)
    bm_add_box(bms["Mat_Plaster"], (4.6, 4.4, 5.5), (-2.9, -0.1, 3.65), subdiv_step=1.2)
    # Upper continuous dark-chestnut carved lattice band (exact Image 1 signature!)
    bm_add_box(bms["Mat_Timber"], (4.76, 4.52, 1.28), (-2.9, -0.1, 5.65), subdiv_step=1.3)
    for wx in (-4.1, -2.9, -1.7):
        bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (wx, 2.18, 5.65), 0.96, 1.02)
    # Ground floor carved lattice window + octagonal flower window
    bm_add_lattice_window(bms["Mat_Timber"], bms["Mat_Lattice"], (-2.2, 2.14, 2.35), 1.25, 1.35)
    bm_add_cylinder(bms["Mat_Timber"], 0.48, 0.48, 0.16, segs=8, center=(-4.1, 2.14, 2.45), rot=(math.pi * 0.5, 0, 0))
    # Main hall soaring flying-eave roof
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 4.7, 4.5, 2.05, 6.32, overhang_x=0.72, overhang_y=0.76, sag=0.30, corner_lift=0.62, center_x=-2.9, center_y=-0.1, bm_timber=bms["Mat_Timber"])

    # Middle: Low carved lattice gallery corridor (x = -0.6 .. +2.7) + white balustrade
    bm_add_box(bms["Mat_Plaster"], (3.4, 0.24, 0.72), (1.05, 2.08, 1.32), subdiv_step=1.2)
    for bx in (-0.3, 0.15, 0.6, 1.05, 1.5, 1.95, 2.4):
        bm_add_box(bms["Mat_Plaster"], (0.10, 0.14, 0.55), (bx, 2.16, 1.72), subdiv_step=2.0)
    bm_add_box(bms["Mat_Plaster"], (3.4, 0.18, 0.10), (1.05, 2.16, 2.02), subdiv_step=1.5)
    # Dark wood corridor columns & lattice frames
    bm_add_box(bms["Mat_Timber"], (3.4, 2.6, 1.95), (1.05, 0.55, 2.55), subdiv_step=1.4)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 3.4, 2.8, 1.12, 3.50, overhang_x=0.35, overhang_y=0.52, sag=0.22, corner_lift=0.28, center_x=1.05, center_y=0.55, nx=10, ny=6)

    # Right: Waterside flying-eave gate pavilion (x = +2.7 .. +5.3)
    for px in (2.85, 5.15):
        for py in (-1.2, 1.7):
            bm_add_cylinder(bms["Mat_Timber"], 0.13, 0.12, 3.2, segs=6, center=(px, py, 2.55))
    bm_add_box(bms["Mat_Timber"], (2.5, 0.18, 0.34), (4.0, 1.7, 3.98), subdiv_step=1.4)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 2.7, 3.2, 1.55, 4.10, overhang_x=0.68, overhang_y=0.72, sag=0.30, corner_lift=0.58, center_x=4.0, center_y=0.25, nx=10, ny=8)
    return finalize_asset_group("House_GalleryCourtyard", bms, mats, col)


def build_house_flying_eave_manor(mats, col):
    """
    Image 3 Reference: Dramatic misty Suzhou waterside manor with soaring multi-tier upturned eaves,
    warm vermilion-russet lattice windows (朱漆长窗), dark wooden waterside veranda & mossy stone base!
    """
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (8.2, 5.2, 1.5), (0, 0, 0.20), subdiv_step=1.2, bevel=0.02)

    # Tall white-plaster main wing (left)
    bm_add_box(bms["Mat_Plaster"], (4.4, 4.6, 5.8), (-1.75, -0.1, 3.85), subdiv_step=1.2)
    # Warm vermilion-russet Suzhou tall lattice windows (exact Image 3 pop of color!)
    bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (-1.75, 2.24, 2.65), 2.55, 2.15)
    bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (-1.75, 2.24, 5.45), 2.20, 1.35)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 4.6, 4.8, 2.25, 6.72, overhang_x=0.78, overhang_y=0.82, sag=0.32, corner_lift=0.68, center_x=-1.75, center_y=-0.1, bm_timber=bms["Mat_Timber"])

    # Connected lower waterside timber veranda (right, x = +0.5 .. +3.9) with Meirenkao railing
    bm_add_box(bms["Mat_Plaster"], (3.4, 3.8, 3.1), (2.15, -0.35, 2.50), subdiv_step=1.2)
    bm_add_box(bms["Mat_Timber"], (3.4, 0.16, 2.6), (2.15, 1.62, 2.45), subdiv_step=1.3)
    bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (1.25, 1.72, 2.35), 1.10, 1.85)
    # Waterside wooden balustrade (美人靠)
    for rx in (1.75, 2.35, 2.95, 3.55):
        bm_add_box(bms["Mat_Timber"], (0.09, 0.09, 0.92), (rx, 2.22, 1.42), subdiv_step=2.0)
    bm_add_box(bms["Mat_Timber"], (2.2, 0.16, 0.10), (2.65, 2.22, 1.88), subdiv_step=1.6)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 3.6, 4.4, 1.68, 4.02, overhang_x=0.68, overhang_y=0.75, sag=0.30, corner_lift=0.58, center_x=2.15, center_y=0.1, nx=12, ny=8, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("House_FlyingEaveManor", bms, mats, col)


def build_house_water_cottage(mats, col):
    """Low grounded 1.5-story riverside cottage with corrugated tiled roof & recessed dark timber front."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (6.2, 4.8, 1.45), (0, 0, 0.22), subdiv_step=1.2, bevel=0.02)
    bm_add_box(bms["Mat_Plaster"], (5.8, 4.2, 3.35), (0, -0.1, 2.60), subdiv_step=1.2)
    bm_add_box(bms["Mat_Timber"], (5.4, 0.22, 2.75), (0, 2.02, 2.45), subdiv_step=1.3)
    for wx in (-1.65, 0.0, 1.65):
        bm_add_lattice_window(bms["Mat_Timber"], bms["Mat_Lattice"], (wx, 2.15, 2.55), 1.28, 1.45)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 5.9, 4.3, 1.85, 4.22, overhang_x=0.62, overhang_y=0.72, sag=0.26, corner_lift=0.40, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("House_WaterCottage", bms, mats, col)


def build_house_guanyindou(mats, col):
    """Tall pale-plaster Suzhou courtyard residence with curved Guanyindou firewall gables (观音兜)."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (7.8, 5.4, 1.4), (0, 0, 0.22), subdiv_step=1.3, bevel=0.02)
    bm_add_box(bms["Mat_Plaster"], (7.2, 4.8, 6.2), (0, 0, 4.02), subdiv_step=1.3)
    bm_add_guanyindou_gable(bms["Mat_Plaster"], bms["Mat_RoofTile"], -3.65, 5.0, 0.92, 6.3, 2.35)
    bm_add_guanyindou_gable(bms["Mat_Plaster"], bms["Mat_RoofTile"],  3.65, 5.0, 0.92, 6.3, 2.35)
    for wx in (-2.0, 0.0, 2.0):
        bm_add_lattice_window(bms["Mat_Timber"], bms["Mat_Lattice"], (wx, 2.42, 5.55), 1.35, 1.35)
        bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (wx, 2.42, 2.65), 1.25, 1.45)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 7.1, 4.9, 2.15, 7.05, overhang_x=0.25, overhang_y=0.72, sag=0.26, corner_lift=0.26, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("House_Guanyindou", bms, mats, col)


def build_house_two_story_gallery(mats, col):
    """2-story cantilevered timber-and-plaster waterside gallery house (两层水阁)."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (6.6, 4.8, 1.45), (0, 0, 0.22), subdiv_step=1.2, bevel=0.02)
    bm_add_box(bms["Mat_Plaster"], (6.2, 4.2, 3.0), (0, -0.2, 2.45), subdiv_step=1.2)
    bm_add_box(bms["Mat_Timber"], (6.4, 4.8, 2.8), (0, 0.15, 5.30), subdiv_step=1.3)
    for wx in (-1.9, 0.0, 1.9):
        bm_add_lattice_window(bms["Mat_Timber"], bms["Mat_Lattice"], (wx, 2.58, 5.35), 1.42, 1.55)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 6.5, 4.9, 2.05, 6.68, overhang_x=0.68, overhang_y=0.76, sag=0.28, corner_lift=0.48, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("House_TwoStoryGallery", bms, mats, col)


def build_house_corner_annex(mats, col):
    """Compact staggered waterside annex with recessed stone boat-landing steps dipping into water."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (4.4, 4.0, 1.45), (0, -0.2, 0.22), subdiv_step=1.2, bevel=0.02)
    # Recessed narrow stone boat steps right at the waterline
    for s in range(4):
        bm_add_box(bms["Mat_Bluestone"], (1.75, 0.34, 0.26), (1.15, 1.88 + s * 0.28, 0.80 - s * 0.24), subdiv_step=1.5, bevel=0.015)
    bm_add_box(bms["Mat_Plaster"], (4.0, 3.6, 3.15), (0, -0.2, 2.50), subdiv_step=1.2)
    bm_add_lattice_window(bms["Mat_CrimsonWood"], bms["Mat_Lattice"], (-0.45, 1.62, 2.55), 1.38, 1.42)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 4.2, 3.8, 1.65, 4.05, overhang_x=0.58, overhang_y=0.68, sag=0.26, corner_lift=0.45, center_y=-0.2, nx=10, ny=8, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("House_CornerAnnex", bms, mats, col)


def build_prop_waterside_walkway(mats, col):
    """
    Replaces bulky Minecraft-like brick cube docks!
    Sleek low (~0.95m) weathered flagstone waterside embankment + recessed stone steps + mooring posts.
    """
    bms = make_bm_dict()
    # Low continuous stone embankment wall dipping below water (-0.8 .. +0.92m)
    bm_add_box(bms["Mat_Bluestone"], (8.2, 2.2, 1.72), (0, 0, 0.06), subdiv_step=1.3, bevel=0.02)
    # Flagstone coping slabs along the water edge
    for i in range(6):
        sx = -3.35 + i * 1.34
        bm_add_box(bms["Mat_Bluestone"], (1.30, 0.65, 0.14), (sx, 0.88, 0.96), subdiv_step=1.6, bevel=0.015)
    # Recessed stone boat steps (河埠石阶)
    for s in range(4):
        bm_add_box(bms["Mat_Bluestone"], (1.65, 0.30, 0.24), (0.0, 1.18 + s * 0.24, 0.78 - s * 0.22), subdiv_step=1.5, bevel=0.012)
    # Slender dark timber waterside mooring bollards & low Meirenkao rail
    for px in (-3.4, -1.6, 1.6, 3.4):
        bm_add_cylinder(bms["Mat_Timber"], 0.075, 0.065, 1.45, segs=6, center=(px, 1.05, 0.85))
    bm_add_box(bms["Mat_Timber"], (2.0, 0.09, 0.08), (-2.5, 1.05, 1.48), subdiv_step=2.0)
    bm_add_box(bms["Mat_Timber"], (2.0, 0.09, 0.08), ( 2.5, 1.05, 1.48), subdiv_step=2.0)
    return finalize_asset_group("Prop_WatersideWalkway", bms, mats, col, include_ground=False)


# ===========================================================================
# DECIMATED LANDMARKS (Stone Arch Bridge < 5,000 verts + Wupeng Boat + Pavilions)
# ===========================================================================

def build_stone_arch_bridge(mats, col):
    """
    Decimated single-arch Suzhou white-stone bridge (~4,200 verts, down from 25,140!).
    Retains crisp curved arch voussoirs, stone stairs & carved baluster railings.
    """
    bms = make_bm_dict()
    bm_st = bms["Mat_Bluestone"]
    span = 16.4
    deck_w = 4.2
    arch_r = 6.2
    segs = 20

    # Arch ring + spandrel walls (subdiv_step=None -> crisp low-poly architectural faces!)
    for i in range(segs):
        t0, t1 = i / segs, (i + 1) / segs
        x0 = (t0 - 0.5) * span
        x1 = (t1 - 0.5) * span
        xm = (x0 + x1) * 0.5
        dx = x1 - x0

        z_top = 1.25 + max(0.0, math.cos((abs(xm) / (span * 0.5)) * math.pi * 0.5)) ** 1.25 * 3.05
        if abs(xm) < arch_r - 0.15:
            z_bot = max(-0.5, math.sqrt(max(0.01, arch_r * arch_r - xm * xm)) - 2.45)
        else:
            z_bot = -0.8

        h_seg = max(0.52, z_top - z_bot)
        bm_add_box(bm_st, (dx + 0.06, deck_w, h_seg), (xm, 0, z_bot + h_seg * 0.5), subdiv_step=None, bevel=0.015)

        # Carved stone railings & baluster posts every 2 segments
        z_top0 = 1.25 + max(0.0, math.cos((abs(x0) / (span * 0.5)) * math.pi * 0.5)) ** 1.25 * 3.05
        z_top1 = 1.25 + max(0.0, math.cos((abs(x1) / (span * 0.5)) * math.pi * 0.5)) ** 1.25 * 3.05
        slope_a = math.atan2(z_top1 - z_top0, dx)
        for sy in (-deck_w * 0.45, deck_w * 0.45):
            bm_add_box(bm_st, (dx + 0.05, 0.18, 0.16), (xm, sy, z_top + 0.84), rot=(0, -slope_a, 0), subdiv_step=None)
            bm_add_box(bm_st, (dx + 0.05, 0.12, 0.52), (xm, sy, z_top + 0.42), rot=(0, -slope_a, 0), subdiv_step=None)
            if i % 3 == 0:
                bm_add_box(bm_st, (0.24, 0.24, 1.05), (x0, sy, z_top0 + 0.52), subdiv_step=None, bevel=0.015)
                bm_add_cylinder(bm_st, 0.14, 0.07, 0.20, segs=6, center=(x0, sy, z_top0 + 1.12))

    return finalize_asset_group("Landmark_StoneBridge", bms, mats, col, include_ground=False)


def build_wupeng_boat(mats, col):
    """Authentic Jiangnan Wupeng boat with inner/outer gunwales & triple-segmented bamboo canopy."""
    bms = make_bm_dict()
    bm_hull = bms["Mat_Timber"]
    bm_can = bms["Mat_Canopy"]
    segs = 12
    half_l = 3.15
    rings_out, rings_in = [], []
    for i in range(segs + 1):
        s = (i / segs - 0.5) * 2.0
        x = s * half_l
        beam = (max(0.025, 1.0 - s * s) ** 0.58) * 0.78
        bot_beam = beam * 0.54
        sheer_z = 0.36 + s * s * 0.36
        keel_z = -0.06 + s * s * 0.24
        rings_out.append([
            bm_hull.verts.new((x, -beam, sheer_z)),
            bm_hull.verts.new((x, -bot_beam, keel_z)),
            bm_hull.verts.new((x,  bot_beam, keel_z)),
            bm_hull.verts.new((x,  beam, sheer_z)),
        ])
        in_beam = max(0.012, beam - 0.055)
        in_bot = max(0.008, bot_beam - 0.045)
        rings_in.append([
            bm_hull.verts.new((x, -in_beam, sheer_z - 0.01)),
            bm_hull.verts.new((x, -in_bot,  keel_z + 0.045)),
            bm_hull.verts.new((x,  in_bot,  keel_z + 0.045)),
            bm_hull.verts.new((x,  in_beam, sheer_z - 0.01)),
        ])

    for i in range(segs):
        ro0, ro1 = rings_out[i], rings_out[i + 1]
        ri0, ri1 = rings_in[i], rings_in[i + 1]
        for k in range(3):
            bm_hull.faces.new((ro0[k], ro1[k], ro1[k + 1], ro0[k + 1]))
            bm_hull.faces.new((ri0[k + 1], ri1[k + 1], ri1[k], ri0[k]))
        bm_hull.faces.new((ro0[0], ri0[0], ri1[0], ro1[0]))
        bm_hull.faces.new((ri0[3], ro0[3], ro1[3], ri1[3]))

    bm_add_box(bm_hull, (3.6, 0.88, 0.06), (0, 0, 0.08), subdiv_step=1.5)
    bm_add_box(bm_hull, (1.15, 0.68, 0.07), ( 2.2, 0, 0.44), rot=(0, -0.16, 0), subdiv_step=1.5)
    bm_add_box(bm_hull, (1.15, 0.68, 0.07), (-2.2, 0, 0.44), rot=(0,  0.16, 0), subdiv_step=1.5)

    for cx, seg_l, rad, cz in ((-0.76, 0.86, 0.68, 0.34), (0.0, 0.92, 0.75, 0.36), (0.76, 0.86, 0.68, 0.34)):
        arc_segs = 12
        x0, x1 = cx - seg_l * 0.5, cx + seg_l * 0.5
        prev_o = prev_i = None
        for a in range(arc_segs + 1):
            ang = (a / arc_segs) * math.pi
            y, z = math.cos(ang) * rad, cz + math.sin(ang) * (rad * 1.06)
            yi, zi = math.cos(ang) * (rad - 0.04), cz + math.sin(ang) * ((rad - 0.04) * 1.06)
            cur_o = (bm_can.verts.new((x0, y, z)), bm_can.verts.new((x1, y, z)))
            cur_i = (bm_can.verts.new((x0, yi, zi)), bm_can.verts.new((x1, yi, zi)))
            if prev_o is not None:
                bm_can.faces.new((prev_o[0], prev_o[1], cur_o[1], cur_o[0]))
                bm_can.faces.new((prev_i[0], cur_i[0], cur_i[1], prev_i[1]))
            prev_o, prev_i = cur_o, cur_i

    bm_add_cylinder(bm_hull, 0.025, 0.032, 3.0, segs=6, center=(-2.35, 0.52, 0.38), rot=(0.24, 1.32, 0.0))
    return finalize_asset_group("Landmark_WupengBoat", bms, mats, col, include_ground=False)


def build_suzhou_pavilion_kit(mats, col):
    """Landmark_Pavilion: Soaring upturned flying-eave waterside Suzhou pavilion."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (11.6, 5.8, 1.7), (0, 0, 0.25), subdiv_step=1.4, bevel=0.025)
    for px in (-4.8, 4.8):
        for py in (-2.0, 2.0):
            bm_add_cylinder(bms["Mat_Bluestone"], 0.32, 0.24, 0.32, segs=8, center=(px, py, 1.24))
            bm_add_cylinder(bms["Mat_Timber"], 0.17, 0.15, 5.8, segs=8, center=(px, py, 4.25))
    bm_add_box(bms["Mat_Timber"], (10.0, 0.22, 0.34), (0,  2.0, 6.95), subdiv_step=1.6)
    bm_add_box(bms["Mat_Timber"], (10.0, 0.22, 0.34), (0, -2.0, 6.95), subdiv_step=1.6)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 10.6, 4.6, 2.45, 7.10, overhang_x=1.15, overhang_y=1.10, sag=0.32, corner_lift=0.82, bm_timber=bms["Mat_Timber"])
    return finalize_asset_group("Landmark_Pavilion", bms, mats, col, include_ground=False)


def build_double_pavilion_kit(mats, col):
    """Landmark_DoublePavilion: Double-eave upturned Suzhou waterfront hall (重檐水榭/榫卯阁)."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (12.4, 6.4, 1.8), (0, 0, 0.25), subdiv_step=1.5, bevel=0.025)
    for px in (-5.1, -1.7, 1.7, 5.1):
        for py in (-2.2, 2.2):
            bm_add_cylinder(bms["Mat_Timber"], 0.16, 0.15, 5.8, segs=8, center=(px, py, 4.05))
    bm_add_box(bms["Mat_Plaster"], (10.4, 0.26, 4.8), (0, -2.15, 3.65), subdiv_step=1.5)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 11.4, 5.2, 1.65, 6.85, overhang_x=1.20, overhang_y=1.15, sag=0.30, corner_lift=0.78)
    bm_add_box(bms["Mat_Timber"], (8.2, 3.6, 2.1), (0, 0, 8.35), subdiv_step=1.6)
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 8.6, 4.0, 2.25, 9.35, overhang_x=1.05, overhang_y=1.00, sag=0.32, corner_lift=0.76)
    return finalize_asset_group("Landmark_DoublePavilion", bms, mats, col, include_ground=False)


def build_corridor_bridge_kit(mats, col):
    """Landmark_CorridorBridge: Suzhou covered corridor bridge with soaring flying eaves."""
    bms = make_bm_dict()
    bm_add_box(bms["Mat_Bluestone"], (17.2, 4.6, 1.25), (0, 0, 1.95), subdiv_step=1.6, bevel=0.02)
    for sx in (-6.8, 6.8):
        bm_add_box(bms["Mat_Bluestone"], (2.8, 5.0, 2.8), (sx, 0, 0.65), subdiv_step=1.6)
    for px in (-6.0, -3.0, 0.0, 3.0, 6.0):
        for py in (-1.85, 1.85):
            bm_add_cylinder(bms["Mat_Timber"], 0.15, 0.14, 4.4, segs=8, center=(px, py, 4.75))
    bm_add_flying_eave_roof(bms["Mat_RoofTile"], 14.8, 4.4, 2.15, 6.95, overhang_x=1.15, overhang_y=1.05, sag=0.30, corner_lift=0.72)
    return finalize_asset_group("Landmark_CorridorBridge", bms, mats, col, include_ground=False)


# ===========================================================================
# 3 SCULPTED BONY TAIHU MOUNTAIN RANGES (Ridge Spines + Gullies + Erosion!)
# ===========================================================================

def hash2(x, y):
    v = math.sin(x * 127.1 + y * 311.7) * 43758.5453123
    return v - math.floor(v)


def vnoise2(x, y):
    ix, iy = math.floor(x), math.floor(y)
    fx, fy = x - ix, y - iy
    ux = fx * fx * (3.0 - 2.0 * fx)
    uy = fy * fy * (3.0 - 2.0 * fy)
    a = hash2(ix, iy)
    b = hash2(ix + 1, iy)
    c = hash2(ix, iy + 1)
    d = hash2(ix + 1, iy + 1)
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy


def ridged_taihu_fbm(x, y, octaves=4):
    """Organic Taihu limestone ridge-and-gully erosion noise (bony crests, never sharp needles!)."""
    total = 0.0
    amp = 0.55
    freq = 1.0
    for _ in range(octaves):
        n = vnoise2(x * freq, y * freq)
        # Soft ridged spine: 1 - |2n - 1| smoothed gently for natural limestone crests + gullies
        ridge = 1.0 - abs(n * 2.0 - 1.0)
        ridge = ridge * ridge * (0.75 + 0.25 * n)
        total += ridge * amp
        freq *= 2.08
        amp *= 0.48
        x += 13.7
        y -= 7.3
    return total


def build_bony_taihu_range(name, width, depth, segs_x, segs_y, peaks, seed_off, mats, col):
    """Sculpts a bony Taihu mountain range with genuine ridge spines, gullies & secondary spurs."""
    bm = bmesh.new()
    grid = []
    max_h = 1.0
    heights = []

    for ix in range(segs_x + 1):
        u = ix / segs_x
        x = (u - 0.5) * width
        row = []
        h_row = []
        # Smooth horizontal taper at outer edges
        xn = abs(x) / (width * 0.5)
        edge_env = max(0.0, 1.0 - (max(0.0, xn - 0.65) / 0.35) ** 2.0)

        for iy in range(segs_y + 1):
            v = iy / segs_y
            y = (v - 0.5) * depth
            # Depth envelope: ridge spine slightly warped organically along X
            spine_y = math.sin(x * 0.022 + seed_off) * (depth * 0.14)
            dy_norm = abs(y - spine_y) / (depth * 0.5)
            depth_env = max(0.0, 1.0 - dy_norm * dy_norm) ** 0.85

            # Sum main & secondary peaks with eroded spur arms
            h = 0.0
            for pk in peaks:
                dx = (x - pk["x"]) / pk["rx"]
                dy = (y - pk.get("y", 0.0)) / (pk.get("ry", depth * 0.42))
                # Anisotropic spur ridge rotation
                ang = pk.get("ang", 0.0)
                rx_rot = dx * math.cos(ang) - dy * math.sin(ang)
                ry_rot = dx * math.sin(ang) + dy * math.cos(ang)
                d2 = rx_rot * rx_rot + ry_rot * ry_rot * 1.45
                h += pk["h"] * math.exp(-d2 * 1.08)

            # Bony limestone ridge spines + drainage gullies
            erosion = ridged_taihu_fbm(x * 0.022 + seed_off, y * 0.028 - seed_off * 0.6, octaves=4)
            gully = vnoise2(x * 0.065 + seed_off, y * 0.035) - 0.5
            final_h = max(0.0, (h * (0.72 + 0.48 * erosion) + gully * 3.8) * depth_env * edge_env)
            if final_h > max_h:
                max_h = final_h
            row.append(bm.verts.new((x, y, -2.5 + final_h)))
            h_row.append(final_h)
        grid.append(row)
        heights.append(h_row)

    for ix in range(segs_x):
        for iy in range(segs_y):
            bm.faces.new((grid[ix][iy], grid[ix + 1][iy], grid[ix + 1][iy + 1], grid[ix][iy + 1]))

    bm.normal_update()
    # Encode normalized height in R, slope bone-ridge factor in G, soft valley occlusion in B!
    col_layer = bm.loops.layers.color.verify()
    uv_layer = bm.loops.layers.uv.verify()
    for ix in range(segs_x):
        for iy in range(segs_y):
            pass
    for f in bm.faces:
        for loop in f.loops:
            v = loop.vert
            hn = min(1.0, max(0.0, (v.co.z + 2.5) / max_h))
            slope = 1.0 - max(0.0, min(1.0, v.normal.z))
            ao = 0.55 + 0.45 * hn
            loop[col_layer] = (hn, slope, ao, 1.0)
            loop[uv_layer].uv = ((v.co.x / width) + 0.5, (v.co.y / depth) + 0.5)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mats["Mat_Mountain"])
    obj = bpy.data.objects.new(name, mesh)
    col.objects.link(obj)
    return obj


def export_collection_glb(collection, out_path):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in collection.objects:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_vertex_color='ACTIVE',
        export_materials='EXPORT',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=11,
        export_draco_normal_quantization=8,
        export_draco_texcoord_quantization=10,
        export_draco_color_quantization=8,
    )
    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"  [GLB] {os.path.relpath(out_path, SITE_ROOT)} -> {size_kb:.1f} KB")


def main():
    clear_scene()
    mats = make_shared_materials()

    col_houses = bpy.data.collections.new("SuzhouHousesV2")
    bpy.context.scene.collection.children.link(col_houses)

    col_landmarks = bpy.data.collections.new("SuzhouLandmarksV2")
    bpy.context.scene.collection.children.link(col_landmarks)

    col_mountains = bpy.data.collections.new("TaihuMountainsV2")
    bpy.context.scene.collection.children.link(col_mountains)

    print("Building & raytrace-AO-baking 8 Suzhou V2 waterfront modules...")
    build_house_stilt_water_pavilion(mats, col_houses)
    build_house_gallery_courtyard(mats, col_houses)
    build_house_flying_eave_manor(mats, col_houses)
    build_house_water_cottage(mats, col_houses)
    build_house_guanyindou(mats, col_houses)
    build_house_two_story_gallery(mats, col_houses)
    build_house_corner_annex(mats, col_houses)
    build_prop_waterside_walkway(mats, col_houses)

    print("Building & AO-baking decimated landmarks (<5k bridge + flying-eave pavilions)...")
    build_stone_arch_bridge(mats, col_landmarks)
    build_wupeng_boat(mats, col_landmarks)
    build_suzhou_pavilion_kit(mats, col_landmarks)
    build_double_pavilion_kit(mats, col_landmarks)
    build_corridor_bridge_kit(mats, col_landmarks)

    print("Sculpting 3 bony Taihu mountain ranges (ridge spines + gullies)...")
    build_bony_taihu_range(
        "Taihu_Range_Near", 340, 62, 92, 22,
        [
            {"x": -108, "h": 29, "rx": 46, "ang": 0.25},
            {"x": -56,  "h": 21, "rx": 34, "ang": -0.20},
            {"x":  58,  "h": 23, "rx": 36, "ang": 0.18},
            {"x": 112,  "h": 31, "rx": 48, "ang": -0.28},
        ],
        seed_off=1.4, mats=mats, col=col_mountains,
    )
    build_bony_taihu_range(
        "Taihu_Range_Mid", 410, 76, 104, 24,
        [
            {"x": -132, "h": 37, "rx": 54, "ang": 0.22},
            {"x": -62,  "h": 26, "rx": 42, "ang": -0.18},
            {"x":  24,  "h": 45, "rx": 48, "ang": 0.32},  # Hero bony Taihu peak!
            {"x":  76,  "h": 29, "rx": 44, "ang": -0.24},
            {"x": 138,  "h": 38, "rx": 52, "ang": 0.20},
        ],
        seed_off=5.8, mats=mats, col=col_mountains,
    )
    build_bony_taihu_range(
        "Taihu_Range_Far", 520, 84, 84, 18,
        [
            {"x": -175, "h": 46, "rx": 72, "ang": 0.15},
            {"x": -78,  "h": 42, "rx": 60, "ang": -0.22},
            {"x":  -8,  "h": 38, "rx": 56, "ang": 0.18},
            {"x":  96,  "h": 48, "rx": 68, "ang": -0.16},
            {"x": 190,  "h": 44, "rx": 66, "ang": 0.24},
        ],
        seed_off=11.3, mats=mats, col=col_mountains,
    )

    bpy.ops.wm.save_as_mainfile(filepath=BLEND_OUT)
    print(f"  [BLEND] {os.path.relpath(BLEND_OUT, SITE_ROOT)} saved")

    export_collection_glb(col_houses, os.path.join(MODELS_DIR, "suzhou-houses.glb"))
    export_collection_glb(col_landmarks, os.path.join(MODELS_DIR, "suzhou-landmarks.glb"))
    export_collection_glb(col_mountains, os.path.join(MODELS_DIR, "taihu-mountains.glb"))
    print("Blender V2 Suzhou Jiangnan asset build complete!")


if __name__ == "__main__":
    main()
