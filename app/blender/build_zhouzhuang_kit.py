"""
Blender 5.3.1 Procedural Kitbash Generator: Zhouzhuang Dense Water-Town Modules
Generates 3 authentic, ultra-lightweight Suzhou/Zhouzhuang architectural blocks packed into a single Draco GLB:
  1. ZZ_RowHouse  (14.6m x 6.4m x 6.9m) - 3-bay staggered riverside/street continuous pitched-roof row house
  2. ZZ_Skywell   (16.4m x 15.2m x 6.6m) - Authentic Zhouzhuang '口'-shaped 4-wing courtyard with open 5.8x5.2m skywell (天井)
  3. ZZ_GableRow  (10.2m x 7.6m x 7.4m) - 2-story stepped Matouqiang gable-end Suzhou dwelling for T/L interlocking

Material slot naming matches SevenExhibits / SuzhouVillage useJiangnanMaterials() (0 KB extra textures!):
  Mat_Plaster, Mat_RoofTile, Mat_Timber, Mat_Bluestone, Mat_Lattice
Includes baked per-vertex AO + bottom-dampness in COLOR_0 and clean box-projected UVs!
Note on axes: Blender is Z-up (+Y forward); glTF exporter converts Blender (X, Y, Z) -> Three.js (X, Z, -Y),
so Blender X -> Three.js X, Blender Z -> Three.js Y (up), Blender -Y -> Three.js +Z (front).
"""
import bpy
import bmesh
import math
import os
from mathutils import Vector, Matrix

OUT_GLB = r"d:\作品集\portfolio-site\assets\models\zhouzhuang-blocks.glb"

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def ensure_materials():
    specs = {
        "Mat_Plaster":   (0.73, 0.73, 0.70, 1.0),
        "Mat_RoofTile":  (0.24, 0.26, 0.27, 1.0),
        "Mat_Timber":    (0.25, 0.21, 0.17, 1.0),
        "Mat_Bluestone": (0.42, 0.44, 0.43, 1.0),
        "Mat_Lattice":   (0.28, 0.24, 0.20, 1.0),
    }
    mats = {}
    for name, rgba in specs.items():
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        bsdf = m.node_tree.nodes.get("Principled BSDF")
        if bsdf:
            bsdf.inputs["Base Color"].default_value = rgba
            bsdf.inputs["Roughness"].default_value = 0.85
        mats[name] = m
    return mats

class PartBuilder:
    """Collects geometry per material slot for one logical building asset, with auto box-UV & height/eave AO."""
    def __init__(self, prefix):
        self.prefix = prefix
        self.bms = {k: bmesh.new() for k in ["Mat_Plaster", "Mat_RoofTile", "Mat_Timber", "Mat_Bluestone", "Mat_Lattice"]}
        self.ao_overrides = {k: [] for k in self.bms}  # list of (bbox_min, bbox_max, ao_scale)

    def add_box(self, slot, cx, cy, cz, sx, sy, sz, rot_z=0.0):
        bm = self.bms[slot]
        m = Matrix.Translation((cx, cy, cz)) @ Matrix.Rotation(rot_z, 4, 'Z') @ Matrix.Diagonal((sx, sy, sz, 1.0))
        bmesh.ops.create_cube(bm, size=1.0, matrix=m)

    def add_gable_prism(self, slot, cx, cy, z_base, length_x, depth_y, ridge_h, rot_z=0.0):
        """Triangular gable fill wall (prism extruded along X or Y)."""
        bm = self.bms[slot]
        hx = length_x * 0.5
        hy = depth_y * 0.5
        # Local coords: X = length, Y = depth, Z = height above z_base
        local_pts = [
            Vector((-hx, -hy, 0)), Vector((-hx,  hy, 0)), Vector((-hx, 0, ridge_h)),
            Vector(( hx, -hy, 0)), Vector(( hx,  hy, 0)), Vector(( hx, 0, ridge_h)),
        ]
        mat = Matrix.Translation((cx, cy, z_base)) @ Matrix.Rotation(rot_z, 4, 'Z')
        verts = [bm.verts.new(mat @ p) for p in local_pts]
        # Ends + slopes + bottom
        bm.faces.new((verts[0], verts[2], verts[1]))
        bm.faces.new((verts[3], verts[4], verts[5]))
        bm.faces.new((verts[0], verts[3], verts[5], verts[2]))
        bm.faces.new((verts[1], verts[2], verts[5], verts[4]))
        bm.faces.new((verts[0], verts[1], verts[4], verts[3]))

    def add_pitched_roof(self, cx, cy, z_eave, length_x, span_y, ridge_h, overhang_x=0.45, overhang_y=0.58,
                         curve_sag=0.14, thick=0.16, rot_z=0.0, add_ribs=True):
        """
        Authentic Suzhou concave-curved dark-tile double-pitched roof (反宇曲面黛瓦双坡顶)
        with ridge beam (正脊), upturned gable verges, fascia beams, and subtle tile corrugation ribs!
        """
        mat = Matrix.Translation((cx, cy, z_eave)) @ Matrix.Rotation(rot_z, 4, 'Z')
        hx = length_x * 0.5 + overhang_x
        hy = span_y * 0.5 + overhang_y
        segs = 4  # 4 segments per slope for graceful concave curve

        bm_roof = self.bms["Mat_RoofTile"]

        def slope_z(t):
            # t in [0 (ridge), 1 (eave)] -> gentle Suzhou concave swoop
            return ridge_h * (1.0 - t) - math.sin(t * math.pi) * curve_sag

        # Build two solid roof slabs (front -Y and back +Y)
        for sign in (-1.0, 1.0):
            top_L, top_R, bot_L, bot_R = [], [], [], []
            for i in range(segs + 1):
                t = i / segs
                y = sign * t * hy
                z_top = slope_z(t)
                z_bot = z_top - thick
                top_L.append(bm_roof.verts.new(mat @ Vector((-hx, y, z_top))))
                top_R.append(bm_roof.verts.new(mat @ Vector(( hx, y, z_top))))
                bot_L.append(bm_roof.verts.new(mat @ Vector((-hx, y, z_bot))))
                bot_R.append(bm_roof.verts.new(mat @ Vector(( hx, y, z_bot))))

            for i in range(segs):
                if sign > 0:
                    bm_roof.faces.new((top_L[i], top_R[i], top_R[i+1], top_L[i+1]))
                    bm_roof.faces.new((bot_L[i], bot_L[i+1], bot_R[i+1], bot_R[i]))
                    bm_roof.faces.new((top_L[i], top_L[i+1], bot_L[i+1], bot_L[i]))
                    bm_roof.faces.new((top_R[i], bot_R[i], bot_R[i+1], top_R[i+1]))
                else:
                    bm_roof.faces.new((top_L[i], top_L[i+1], top_R[i+1], top_R[i]))
                    bm_roof.faces.new((bot_L[i], bot_R[i], bot_R[i+1], bot_L[i+1]))
                    bm_roof.faces.new((top_L[i], bot_L[i], bot_L[i+1], top_L[i+1]))
                    bm_roof.faces.new((top_R[i], top_R[i+1], bot_R[i+1], bot_R[i]))
            # Eave outer fascia face
            if sign > 0:
                bm_roof.faces.new((top_L[-1], top_R[-1], bot_R[-1], bot_L[-1]))
            else:
                bm_roof.faces.new((top_L[-1], bot_L[-1], bot_R[-1], top_R[-1]))

            # Subtle raised tile ribs along slope (catches light beautifully in Aerial View!)
            if add_ribs:
                n_ribs = max(4, int((hx * 2.0) / 1.35))
                for r in range(1, n_ribs):
                    rx = -hx + (r / n_ribs) * (hx * 2.0)
                    # Simple 3-point slim ridge rib sitting slightly proud of roof slope
                    p0 = mat @ Vector((rx, sign * 0.12, slope_z(0.12 / hy) + 0.03))
                    p1 = mat @ Vector((rx, sign * (hy * 0.96), slope_z(0.96) + 0.03))
                    mid = (p0 + p1) * 0.5
                    diff = p1 - p0
                    rib_len = diff.length
                    pitch = math.atan2(diff.z, math.hypot(diff.x, diff.y))
                    # Create oriented thin rib cube
                    yaw = math.atan2(diff.y, diff.x)
                    rm = Matrix.Translation(mid) @ Matrix.Rotation(yaw, 4, 'Z') @ Matrix.Rotation(-pitch, 4, 'Y') @ Matrix.Diagonal((rib_len, 0.075, 0.065, 1.0))
                    bmesh.ops.create_cube(bm_roof, size=1.0, matrix=rm)

        # Raised Suzhou Main Ridge Spine (正脊 — plastered pale-grey base + dark tile cap, iconic in Zhouzhuang aerials!)
        ridge_plaster = Matrix.Translation(mat @ Vector((0, 0, ridge_h + 0.14))) @ Matrix.Rotation(rot_z, 4, 'Z') @ Matrix.Diagonal((hx * 2.0 + 0.06, 0.24, 0.24, 1.0))
        bmesh.ops.create_cube(self.bms["Mat_Plaster"], size=1.0, matrix=ridge_plaster)
        ridge_cap = Matrix.Translation(mat @ Vector((0, 0, ridge_h + 0.29))) @ Matrix.Rotation(rot_z, 4, 'Z') @ Matrix.Diagonal((hx * 2.0 + 0.16, 0.34, 0.10, 1.0))
        bmesh.ops.create_cube(bm_roof, size=1.0, matrix=ridge_cap)

        # Subtle timber eave purlins/beams tucked under front & back eaves
        for sign in (-1.0, 1.0):
            eb = Matrix.Translation(mat @ Vector((0, sign * (hy - 0.28), -0.14))) @ Matrix.Rotation(rot_z, 4, 'Z') @ Matrix.Diagonal((hx * 1.96, 0.18, 0.18, 1.0))
            bmesh.ops.create_cube(self.bms["Mat_Timber"], size=1.0, matrix=eb)

    def add_matouqiang_wall(self, cx, cy, z_base, depth_y, wall_thick, eave_h, ridge_h, steps=3, rot_z=0.0):
        """
        Authentic stepped Suzhou Matouqiang fire gable wall (阶梯马头墙) with overhanging dark-tile coping!
        Runs along local Y (depth_y), thickness along local X (wall_thick).
        """
        mat = Matrix.Translation((cx, cy, z_base)) @ Matrix.Rotation(rot_z, 4, 'Z')
        hy = depth_y * 0.5
        # Central highest pier + symmetric stepped lower piers
        step_w = depth_y / (steps * 2 - 1)
        for s in range(steps):
            frac = s / max(1, steps - 1)  # 0 = center top, 1 = outer lowest
            h = (eave_h + ridge_h + 0.72) - frac * (ridge_h * 0.72)
            if s == 0:
                ys = [0.0]
                wy = step_w * 1.15
            else:
                offset = s * step_w
                ys = [-offset, offset]
                wy = step_w * 1.06
            for py in ys:
                # Clamp within depth_y
                if abs(py) + wy * 0.5 > hy + 0.15:
                    wy_eff = max(0.4, (hy + 0.15) - abs(py)) * 2.0
                else:
                    wy_eff = wy
                wm = mat @ Matrix.Translation((0, py, h * 0.5)) @ Matrix.Diagonal((wall_thick, wy_eff, h, 1.0))
                bmesh.ops.create_cube(self.bms["Mat_Plaster"], size=1.0, matrix=wm)
                # Dark-tile stepped coping cap overhanging both sides!
                cm = mat @ Matrix.Translation((0, py, h + 0.09)) @ Matrix.Diagonal((wall_thick + 0.26, wy_eff + 0.18, 0.16, 1.0))
                bmesh.ops.create_cube(self.bms["Mat_RoofTile"], size=1.0, matrix=cm)

    def add_window_row(self, cx, cy, cz, span_x, count, win_w=0.95, win_h=1.18, depth=0.14, rot_z=0.0, add_timber_band=False):
        """Row of carved Suzhou wooden-framed lattice windows along local X."""
        mat = Matrix.Translation((cx, cy, cz)) @ Matrix.Rotation(rot_z, 4, 'Z')
        if add_timber_band:
            bm = mat @ Matrix.Diagonal((span_x, depth * 0.85, win_h + 0.36, 1.0))
            bmesh.ops.create_cube(self.bms["Mat_Timber"], size=1.0, matrix=bm)
        for i in range(count):
            t = (i + 0.5) / count - 0.5
            lx = t * span_x
            # Timber outer frame
            fm = mat @ Matrix.Translation((lx, 0, 0)) @ Matrix.Diagonal((win_w + 0.14, depth + 0.04, win_h + 0.14, 1.0))
            bmesh.ops.create_cube(self.bms["Mat_Timber"], size=1.0, matrix=fm)
            # Lattice glass/wood screen slightly proud of frame
            lm = mat @ Matrix.Translation((lx, 0, 0)) @ Matrix.Diagonal((win_w, depth + 0.08, win_h, 1.0))
            bmesh.ops.create_cube(self.bms["Mat_Lattice"], size=1.0, matrix=lm)

    def finalize_objects(self, mats, eave_z_hint=4.9, roof_max_z=7.2):
        """
        Convert each non-empty material slot into a clean Blender Mesh Object named `{prefix}__{slot}`,
        with box-projected world-scale UVs and baked per-vertex AO + bottom-dampness in `COLOR_0`.
        """
        created = []
        for slot, bm in self.bms.items():
            if len(bm.verts) == 0:
                bm.free()
                continue
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            bm.normal_update()

            # Ensure UV layer and Color layer
            uv_layer = bm.loops.layers.uv.verify()
            col_layer = bm.loops.layers.color.verify()

            uv_scale = 0.28 if slot == "Mat_Plaster" else 0.42 if slot == "Mat_RoofTile" else 0.55 if slot == "Mat_Bluestone" else 0.70

            for f in bm.faces:
                n = f.normal
                ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
                for loop in f.loops:
                    co = loop.vert.co
                    # Clean box-projected UVs (zero stretching on any face!)
                    if az >= ax and az >= ay:
                        u, v = co.x * uv_scale, co.y * uv_scale
                    elif ax >= ay:
                        u, v = co.y * uv_scale, co.z * uv_scale
                    else:
                        u, v = co.x * uv_scale, co.z * uv_scale
                    loop[uv_layer].uv = (u, v)

                    # Architectural Vertex AO baking (gives centuries-old depth & eliminates plastic look!):
                    # 1. Ground contact & rain splash darkening near z = 0..1.1m
                    ground_ao = 0.52 + 0.48 * min(1.0, max(0.0, co.z / 1.35)) ** 0.72
                    # 2. Under-eave shadow band on walls right below eave_z_hint
                    eave_ao = 1.0
                    if slot in ("Mat_Plaster", "Mat_Timber", "Mat_Lattice"):
                        dist_under_eave = eave_z_hint - co.z
                        if -0.15 < dist_under_eave < 1.05:
                            eave_ao = 0.58 + 0.42 * min(1.0, max(0.0, (dist_under_eave + 0.15) / 1.20))
                        # Subtle darker tone on downward-facing faces (soffits)
                        if n.z < -0.3:
                            eave_ao *= 0.62
                    elif slot == "Mat_RoofTile":
                        # Roofs: darker near eave gutter, lighter weathered silver-charcoal near ridge!
                        ht = min(1.0, max(0.0, (co.z - (eave_z_hint - 0.4)) / max(0.6, roof_max_z - eave_z_hint + 0.4)))
                        ground_ao = 0.68 + 0.32 * ht
                        if n.z < -0.2:
                            ground_ao *= 0.55

                    # Gentle directional sky shading (top faces slightly brighter)
                    sky_ao = 0.84 + 0.16 * max(0.0, n.z)
                    ao = max(0.38, min(1.0, ground_ao * eave_ao * sky_ao))
                    loop[col_layer] = (ao, ao, ao, 1.0)

            mesh = bpy.data.meshes.new(f"{self.prefix}__{slot}")
            bm.to_mesh(mesh)
            bm.free()
            mesh.materials.append(mats[slot])
            obj = bpy.data.objects.new(f"{self.prefix}__{slot}", mesh)
            bpy.context.collection.objects.link(obj)
            created.append(obj)
        return created


def build_zz_rowhouse(mats):
    """
    1. ZZ_RowHouse (14.6m X x 6.4m Y x 6.9m Z):
    3 organically staggered continuous Zhouzhuang bays (each ~4.8m wide) forming a classic
    long dark-tile waterside/street row house with timber upper gallery & stepped Matouqiang party walls!
    """
    pb = PartBuilder("ZZ_RowHouse")

    bays = [
        # (cx, width_x, depth_y, y_shift, eave_h, ridge_h, timber_upper)
        (-4.85, 4.90, 6.20,  0.10, 4.85, 1.75, True),
        ( 0.00, 4.85, 6.40, -0.08, 5.15, 1.88, False),
        ( 4.85, 4.90, 6.15,  0.08, 4.72, 1.70, True),
    ]

    for cx, wx, dy, ys, eave_h, ridge_h, timber_upper in bays:
        # Bluestone foundation plinth (0..0.48m)
        pb.add_box("Mat_Bluestone", cx, ys, 0.24, wx + 0.08, dy + 0.14, 0.48)
        # Main white plaster 2-story volume
        pb.add_box("Mat_Plaster", cx, ys, 0.48 + (eave_h - 0.48) * 0.5, wx, dy, eave_h - 0.48)
        # Gable triangular fill
        pb.add_gable_prism("Mat_Plaster", cx, ys, eave_h, wx - 0.04, dy - 0.04, ridge_h)
        # Concave pitched Suzhou tile roof
        pb.add_pitched_roof(cx, ys, eave_h, wx, dy, ridge_h, overhang_x=0.16, overhang_y=0.58, curve_sag=0.14)

        # Ground floor dark timber shopfront / doorways (both front -Y and back +Y so any rotation looks finished!)
        for face_sign in (-1.0, 1.0):
            fy = ys + face_sign * (dy * 0.5)
            # Ground-floor dark timber door/shutter arcade
            pb.add_box("Mat_Timber", cx, fy, 1.55, wx * 0.72, 0.16, 2.10)
            pb.add_window_row(cx, fy, 1.75, wx * 0.66, 2, win_w=1.05, win_h=1.35, depth=0.14)
            # Subtle mid-story timber drip cornice (腰檐)
            pb.add_box("Mat_Timber", cx, fy + face_sign * 0.12, 2.86, wx + 0.04, 0.34, 0.12)
            # Upper floor Suzhou lattice window row (with dark timber plank band on alternating bays!)
            pb.add_window_row(
                cx, fy, 3.82, wx * 0.80, 3,
                win_w=0.88, win_h=1.18, depth=0.14,
                add_timber_band=timber_upper
            )

    # Stepped Matouqiang fire walls at both outer ends + one internal staggered party wall!
    pb.add_matouqiang_wall(-7.32,  0.10, 0.0, 6.50, 0.34, 4.85, 1.75, steps=3)
    pb.add_matouqiang_wall(-2.42,  0.00, 0.0, 6.65, 0.30, 5.15, 1.88, steps=3)
    pb.add_matouqiang_wall( 7.32,  0.08, 0.0, 6.45, 0.34, 4.72, 1.70, steps=3)

    return pb.finalize_objects(mats, eave_z_hint=4.9, roof_max_z=7.1)


def build_zz_skywell(mats):
    """
    2. ZZ_Skywell (16.4m X x 15.2m Y x 6.7m Z):
    Authentic Zhouzhuang '口'-shaped 4-wing enclosed courtyard compound (回字天井院)!
    - Encloses a TRUE open 5.8m x 5.2m bluestone skywell (天井) right in the center (x=0, y=0)
      so a dark-green ancient tree or octagonal bluestone well sits cleanly inside!
    - Covers ~249 m2 in ONE instanced model -> destroys empty bluestone plazas!
    """
    pb = PartBuilder("ZZ_Skywell")

    # Outer courtyard footprint: X in [-8.2, +8.2] (16.4m), Y in [-7.6, +7.6] (15.2m)
    # Inner open skywell:       X in [-3.1, +3.1] (6.2m),  Y in [-2.6, +2.6] (5.2m)

    # Low bluestone inner skywell courtyard paving apron (sits flush at z = 0..0.08m)
    pb.add_box("Mat_Bluestone", 0.0, 0.0, 0.04, 6.6, 5.6, 0.08)

    # ---- (A) NORTH MAIN HALL (+Y wing, 2-story, taller dominant roof!) ----
    # Center y = +5.1, depth = 5.0m (y: +2.6..+7.6), length = 16.2m
    pb.add_box("Mat_Bluestone", 0.0, 5.1, 0.24, 16.3, 5.1, 0.48)
    pb.add_box("Mat_Plaster",   0.0, 5.1, 2.74, 16.0, 4.9, 4.52)
    pb.add_gable_prism("Mat_Plaster", 0.0, 5.1, 5.00, 15.96, 4.86, 1.85)
    pb.add_pitched_roof(0.0, 5.1, 5.00, 16.0, 4.9, 1.85, overhang_x=0.30, overhang_y=0.62, curve_sag=0.15)
    # Inner courtyard-facing timber facade + upper windows
    pb.add_window_row(0.0, 2.65, 1.65, 10.5, 4, win_w=1.25, win_h=1.65, depth=0.16, add_timber_band=True)
    pb.add_window_row(0.0, 2.65, 3.85, 12.0, 5, win_w=0.95, win_h=1.18, depth=0.14, add_timber_band=True)
    # Rear street-facing high small windows
    pb.add_window_row(0.0, 7.55, 3.80, 11.0, 4, win_w=0.82, win_h=0.95, depth=0.12)

    # ---- (B) SOUTH GATEHOUSE WING (-Y wing, 1.5-story with central timber gate!) ----
    # Center y = -5.1, depth = 4.8m (y: -7.5..-2.7), length = 16.2m
    pb.add_box("Mat_Bluestone", 0.0, -5.1, 0.24, 16.3, 4.9, 0.48)
    pb.add_box("Mat_Plaster",   0.0, -5.1, 2.24, 16.0, 4.7, 3.52)
    pb.add_gable_prism("Mat_Plaster", 0.0, -5.1, 4.00, 15.96, 4.66, 1.60)
    pb.add_pitched_roof(0.0, -5.1, 4.00, 16.0, 4.7, 1.60, overhang_x=0.30, overhang_y=0.58, curve_sag=0.13)
    # Street-facing front gatehouse timber doorway + flanking windows
    pb.add_box("Mat_Timber", 0.0, -7.46, 1.55, 2.8, 0.22, 2.25)
    pb.add_box("Mat_RoofTile", 0.0, -7.72, 2.82, 3.3, 0.68, 0.16)  # Gate hood roof (门罩)
    pb.add_window_row(-4.8, -7.45, 2.45, 4.2, 2, win_w=0.92, win_h=1.08, depth=0.12)
    pb.add_window_row( 4.8, -7.45, 2.45, 4.2, 2, win_w=0.92, win_h=1.08, depth=0.12)
    # Inner courtyard facing windows
    pb.add_window_row(0.0, -2.75, 2.05, 9.6, 4, win_w=1.05, win_h=1.35, depth=0.14, add_timber_band=True)

    # ---- (C) EAST & WEST SIDE WINGS (connecting North & South halls around the open skywell!) ----
    # Each wing runs along Y: y in [-3.1, +3.1] (length 6.2m), x centered at ±5.65 (depth 4.7m -> x in ±[3.3, 8.0])
    for sx in (-1.0, 1.0):
        wx_c = sx * 5.65
        pb.add_box("Mat_Bluestone", wx_c, 0.0, 0.24, 4.8, 6.2, 0.48)
        pb.add_box("Mat_Plaster",   wx_c, 0.0, 2.38, 4.6, 6.1, 3.80)
        # Roof ridge runs along Y (rot_z = pi/2) so side wings interlock orthogonally into North/South roofs!
        pb.add_gable_prism("Mat_Plaster", wx_c, 0.0, 4.28, 6.1, 4.56, 1.55, rot_z=math.pi * 0.5)
        pb.add_pitched_roof(wx_c, 0.0, 4.28, 6.5, 4.6, 1.55, overhang_x=0.35, overhang_y=0.55, curve_sag=0.12, rot_z=math.pi * 0.5)
        # Inner skywell-facing wooden corridor columns & lattice screens
        inner_x = sx * 3.35
        pb.add_window_row(inner_x, 0.0, 2.15, 4.6, 2, win_w=1.15, win_h=1.45, depth=0.14, rot_z=math.pi * 0.5, add_timber_band=True)
        for col_y in (-2.2, 0.0, 2.2):
            pb.add_box("Mat_Timber", sx * 3.05, col_y, 2.10, 0.20, 0.20, 3.90)

    # Iconic stepped Matouqiang end walls flanking North & South gables!
    for sx in (-1.0, 1.0):
        pb.add_matouqiang_wall(sx * 8.12,  5.1, 0.0, 5.2, 0.34, 5.00, 1.85, steps=3)
        pb.add_matouqiang_wall(sx * 8.12, -5.1, 0.0, 5.0, 0.34, 4.00, 1.60, steps=2)

    return pb.finalize_objects(mats, eave_z_hint=4.6, roof_max_z=6.9)


def build_zz_gablerow(mats):
    """
    3. ZZ_GableRow (10.2m X x 7.6m Y x 7.4m Z):
    Tall, stately 2-story Suzhou Matouqiang townhouse with bold 3-tier white gable walls,
    timber veranda entrance porch, and deep concave dark-tile roof for T/L interlocking!
    """
    pb = PartBuilder("ZZ_GableRow")

    # Main 2-story hall: 9.6m x 7.0m, eave 5.25m, ridge +2.05m -> 7.3m total
    pb.add_box("Mat_Bluestone", 0.0, 0.0, 0.26, 9.85, 7.20, 0.52)
    pb.add_box("Mat_Plaster",   0.0, 0.0, 2.88, 9.60, 6.95, 4.74)
    pb.add_gable_prism("Mat_Plaster", 0.0, 0.0, 5.25, 9.56, 6.90, 2.02)
    pb.add_pitched_roof(0.0, 0.0, 5.25, 9.60, 6.95, 2.02, overhang_x=0.22, overhang_y=0.62, curve_sag=0.16)

    # Front (-Y) & rear (+Y) facades
    for face_sign in (-1.0, 1.0):
        fy = face_sign * 3.48
        pb.add_box("Mat_Timber", 0.0, fy, 1.62, 6.8, 0.16, 2.15)
        pb.add_window_row(0.0, fy, 1.78, 6.2, 3, win_w=1.00, win_h=1.36, depth=0.14)
        # Decorative mid-level eave canopy on front face
        if face_sign < 0:
            pb.add_box("Mat_RoofTile", 0.0, fy - 0.38, 2.95, 7.6, 0.82, 0.14)
        pb.add_window_row(0.0, fy, 4.05, 7.4, 4, win_w=0.92, win_h=1.22, depth=0.14, add_timber_band=True)

    # Prominent 3-tier stepped Matouqiang gable walls on both X ends!
    pb.add_matouqiang_wall(-4.92, 0.0, 0.0, 7.35, 0.38, 5.25, 2.02, steps=3)
    pb.add_matouqiang_wall( 4.92, 0.0, 0.0, 7.35, 0.38, 5.25, 2.02, steps=3)

    return pb.finalize_objects(mats, eave_z_hint=5.25, roof_max_z=7.4)


def main():
    clear_scene()
    mats = ensure_materials()

    objs = []
    objs += build_zz_rowhouse(mats)
    objs += build_zz_skywell(mats)
    objs += build_zz_gablerow(mats)

    total_tris = sum(sum(max(0, len(p.vertices) - 2) for p in o.data.polygons) for o in objs)
    print(f"[build_zhouzhuang_kit] Built {len(objs)} meshes, total {total_tris} tris:")
    for pref in ("ZZ_RowHouse", "ZZ_Skywell", "ZZ_GableRow"):
        grp = [o for o in objs if o.name.startswith(pref + "__")]
        tris = sum(sum(max(0, len(p.vertices) - 2) for p in o.data.polygons) for o in grp)
        xs, ys, zs = [], [], []
        for o in grp:
            for b in o.bound_box:
                v = o.matrix_world @ Vector(b)
                xs.append(v.x); ys.append(v.y); zs.append(v.z)
        print(f"  {pref:14s}: {tris:5d} tris | Three.js X={max(xs)-min(xs):.2f}m x Z={max(ys)-min(ys):.2f}m x Y={max(zs)-min(zs):.2f}m | minY={min(zs):.3f}")

    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format='GLB',
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_vertex_color='MATERIAL',
        export_all_vertex_colors=True,
        export_materials='EXPORT',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    size_kb = os.path.getsize(OUT_GLB) / 1024.0
    print(f"[build_zhouzhuang_kit] Exported {OUT_GLB} ({size_kb:.1f} KB)")

if __name__ == "__main__":
    main()
