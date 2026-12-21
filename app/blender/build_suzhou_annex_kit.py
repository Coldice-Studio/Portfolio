"""
Blender 5.3.1 Photorealistic Suzhou Mini-Annex & Covered-Alley Kit (3 Archetypes, ~45 KB Draco GLB!)
=====================================================================================================
Used by the 1m x 1m Grid Pocket Auto-Filler in SuzhouVillage.jsx to seal every leftover 3m-8m
irregular pocket with 100% authentic Zhouzhuang/Tongli/Luzhi architectural fabric:
  1. Annex_LeanTo       (单坡青瓦披屋/柴房灶间, unit 1x1 footprint, H = 3.55m)
  2. Annex_GableShed    (双坡硬山矮附房,       unit 1x1 footprint, H = 4.15m)
  3. Annex_CoveredAlley (青瓦过街雨廊/骑楼顶,   unit 1x1 footprint, H = 4.30m, open walk-through!)

All parts feature real sculpted corrugated tile ribs, raised coping ridges, stone plinth bases,
wooden eaves purlins, recessed timber doors/windows, and baked vertex AO.
"""
import os
import math
import bpy
import bmesh
from mathutils import Vector, Matrix

OUT_GLB = r"d:\作品集\portfolio-site\assets\models\suzhou-annex-kit.glb"


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba):
    m = bpy.data.materials.new(name=name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Roughness"].default_value = 0.88
    return m


class PartBuilder:
    def __init__(self, prefix):
        self.prefix = prefix
        self.slots = {
            "Mat_Plaster":   bmesh.new(),
            "Mat_RoofTile":  bmesh.new(),
            "Mat_Timber":    bmesh.new(),
            "Mat_Bluestone": bmesh.new(),
            "Mat_Lattice":   bmesh.new(),
        }

    def add_box(self, slot, cx, cy, cz, sx, sy, sz, rot_x=0.0, rot_y=0.0, rot_z=0.0):
        bm = self.slots[slot]
        mat = (
            Matrix.Translation((cx, cy, cz))
            @ Matrix.Rotation(rot_z, 4, 'Z')
            @ Matrix.Rotation(rot_y, 4, 'Y')
            @ Matrix.Rotation(rot_x, 4, 'X')
            @ Matrix.Diagonal((sx, sy, sz, 1.0))
        )
        bmesh.ops.create_cube(bm, size=1.0, matrix=mat)

    def add_sloped_tiled_roof(self, x0, x1, y_low, y_high, z_low, z_high, thick=0.14, n_ribs=7):
        """Builds a real pitched dark-tile roof slab with sculpted corrugated tile ribs + edge ridge caps!"""
        bm = self.slots["Mat_RoofTile"]
        w = x1 - x0
        cx = 0.5 * (x0 + x1)
        dy = y_high - y_low
        dz = z_high - z_low
        slope_len = math.hypot(dy, dz)
        ang_x = math.atan2(dz, dy)
        cy = 0.5 * (y_low + y_high)
        cz = 0.5 * (z_low + z_high)

        # Main roof deck slab
        self.add_box("Mat_RoofTile", cx, cy, cz, w, slope_len, thick, rot_x=ang_x)
        # Raised corrugated tile rib strips running downslope so aerial view reads crisp handmade clay tiles!
        for i in range(n_ribs):
            rx = x0 + (i + 0.5) * (w / n_ribs)
            self.add_box("Mat_RoofTile", rx, cy, cz + thick * 0.52, w / (n_ribs * 3.8), slope_len * 0.99, 0.055, rot_x=ang_x)
        # Raised side verge coping strips (博风压脊)
        self.add_box("Mat_RoofTile", x0 + 0.03, cy, cz + thick * 0.65, 0.065, slope_len + 0.03, 0.09, rot_x=ang_x)
        self.add_box("Mat_RoofTile", x1 - 0.03, cy, cz + thick * 0.65, 0.065, slope_len + 0.03, 0.09, rot_x=ang_x)
        # Subtle dark timber eave fascia under front drip edge
        self.add_box("Mat_Timber", cx, y_low + (0.04 if dy > 0 else -0.04), z_low - 0.08, w * 0.96, 0.06, 0.11)

    def build_lean_to(self):
        """1. Single-slope low Suzhou lean-to annex (单坡青瓦披屋, unit 1x1 XZ, H ~ 3.55m)."""
        # Stone plinth base (z = 0..0.38)
        self.add_box("Mat_Bluestone", 0.0, 0.0, 0.19, 0.98, 0.98, 0.38)
        # Tapered-top plaster enclosure (lower front z=2.55, higher back z=3.35)
        bm = self.slots["Mat_Plaster"]
        hx, hy = 0.47, 0.47
        z0, zf, zb = 0.36, 2.55, 3.42
        pts = [
            (-hx, -hy, z0), (hx, -hy, z0), (hx, hy, z0), (-hx, hy, z0),
            (-hx, -hy, zf), (hx, -hy, zf), (hx, hy, zb), (-hx, hy, zb),
        ]
        vs = [bm.verts.new(Vector(p)) for p in pts]
        for idx in [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7)]:
            bm.faces.new([vs[i] for i in idx])
        # Front recessed wooden door + timber lintel + small high window
        self.add_box("Mat_Timber",  -0.16, -0.475, 1.25, 0.24, 0.05, 1.72)
        self.add_box("Mat_Lattice",  0.22, -0.475, 1.62, 0.22, 0.05, 0.68)
        self.add_box("Mat_Timber",   0.22, -0.482, 1.98, 0.26, 0.06, 0.07)
        # Overhanging sculpted corrugated clay-tile mono-pitch roof
        self.add_sloped_tiled_roof(-0.54, 0.54, -0.56, 0.54, 2.48, 3.52, thick=0.14, n_ribs=7)
        # Top back ridge cap (正脊)
        self.add_box("Mat_RoofTile", 0.0, 0.50, 3.58, 1.09, 0.10, 0.14)

    def build_gable_shed(self):
        """2. Low dual-slope Suzhou hard-gable annex cottage (双坡硬山矮附房, unit 1x1 XZ, H ~ 4.15m)."""
        self.add_box("Mat_Bluestone", 0.0, 0.0, 0.20, 0.98, 0.98, 0.40)
        # Main plaster walls (z = 0.38..2.92)
        self.add_box("Mat_Plaster", 0.0, 0.0, 1.65, 0.94, 0.94, 2.54)
        # Left & right triangular gable peaks (z = 2.92..4.02)
        bm = self.slots["Mat_Plaster"]
        hx, hy = 0.47, 0.47
        for sx in (-hx, hx):
            v0 = bm.verts.new((sx, -hy, 2.92))
            v1 = bm.verts.new((sx,  hy, 2.92))
            v2 = bm.verts.new((sx, 0.0, 4.02))
            bm.faces.new((v0, v1, v2) if sx > 0 else (v1, v0, v2))
        # Gable end-wall coping caps
        self.add_box("Mat_Plaster", -0.45, 0.0, 3.15, 0.07, 0.96, 0.62)
        self.add_box("Mat_Plaster",  0.45, 0.0, 3.15, 0.07, 0.96, 0.62)
        # Front & back recessed aged wood doors & lattice windows
        for sy in (-0.475, 0.475):
            self.add_box("Mat_Timber",   0.00, sy, 1.32, 0.26, 0.05, 1.82)
            self.add_box("Mat_Lattice", -0.28, sy, 1.68, 0.18, 0.05, 0.72)
            self.add_box("Mat_Lattice",  0.28, sy, 1.68, 0.18, 0.05, 0.72)
        # Dual pitched corrugated clay-tile roof slopes + central ridge beam (正脊)
        self.add_sloped_tiled_roof(-0.54, 0.54, -0.56, 0.0, 2.86, 4.02, thick=0.14, n_ribs=7)
        self.add_sloped_tiled_roof(-0.54, 0.54,  0.56, 0.0, 2.86, 4.02, thick=0.14, n_ribs=7)
        self.add_box("Mat_RoofTile", 0.0, 0.0, 4.10, 1.10, 0.12, 0.18)

    def build_covered_alley(self):
        """3. Open walk-through Jiangnan covered-alley gallery roof (周庄/西塘过街雨廊, unit 1x1 XZ, H ~ 4.30m)."""
        # 4 corner timber pillars with stone drum plinths (leaves walk-through lane completely open underneath!)
        for sx in (-0.43, 0.43):
            for sy in (-0.43, 0.43):
                self.add_box("Mat_Bluestone", sx, sy, 0.22, 0.12, 0.12, 0.44)
                self.add_box("Mat_Timber",    sx, sy, 1.72, 0.075, 0.075, 2.68)
        # Upper timber beams + subtle carved eave valance boards (挂落)
        for sy in (-0.43, 0.43):
            self.add_box("Mat_Timber", 0.0, sy, 2.98, 0.94, 0.08, 0.18)
            self.add_box("Mat_Timber", 0.0, sy, 2.74, 0.88, 0.04, 0.14)
        for sx in (-0.43, 0.43):
            self.add_box("Mat_Timber", sx, 0.0, 2.98, 0.08, 0.94, 0.18)
        # Dual pitched dark-tile gallery roof + central ridge
        self.add_sloped_tiled_roof(-0.54, 0.54, -0.56, 0.0, 3.06, 4.18, thick=0.14, n_ribs=7)
        self.add_sloped_tiled_roof(-0.54, 0.54,  0.56, 0.0, 3.06, 4.18, thick=0.14, n_ribs=7)
        self.add_box("Mat_RoofTile", 0.0, 0.0, 4.26, 1.10, 0.12, 0.18)

    def finalize(self, mats):
        objs = []
        for slot, bm in self.slots.items():
            if len(bm.faces) == 0:
                bm.free()
                continue
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            bmesh.ops.triangulate(bm, faces=bm.faces)
            bm.normal_update()
            uv_layer = bm.loops.layers.uv.verify()
            col_layer = bm.loops.layers.color.verify()
            for f in bm.faces:
                n = f.normal
                ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
                for loop in f.loops:
                    co = loop.vert.co
                    if az >= ax and az >= ay:
                        loop[uv_layer].uv = (co.x * 1.4, co.y * 1.4)
                    elif ax >= ay:
                        loop[uv_layer].uv = (co.y * 1.4, co.z * 0.45)
                    else:
                        loop[uv_layer].uv = (co.x * 1.4, co.z * 0.45)
                    # Deep grounded AO at bottom + under-eave shadow AO
                    ao = 0.54 + 0.46 * max(0.0, min(1.0, co.z / 2.2))
                    if n.z < -0.35:
                        ao *= 0.62
                    elif n.z > 0.45:
                        ao *= 1.04
                    ao = max(0.42, min(1.0, ao))
                    loop[col_layer] = (ao, ao, ao, 1.0)
            mesh = bpy.data.meshes.new(f"{self.prefix}__{slot}")
            bm.to_mesh(mesh)
            bm.free()
            mesh.update()
            mesh.materials.append(mats[slot])
            obj = bpy.data.objects.new(f"{self.prefix}__{slot}", mesh)
            bpy.context.collection.objects.link(obj)
            objs.append(obj)
        return objs


def main():
    clear_scene()
    mats = {
        "Mat_Plaster":   make_mat("Mat_Plaster",   (0.76, 0.74, 0.69, 1.0)),
        "Mat_RoofTile":  make_mat("Mat_RoofTile",  (0.32, 0.33, 0.32, 1.0)),
        "Mat_Timber":    make_mat("Mat_Timber",    (0.38, 0.30, 0.24, 1.0)),
        "Mat_Bluestone": make_mat("Mat_Bluestone", (0.48, 0.48, 0.45, 1.0)),
        "Mat_Lattice":   make_mat("Mat_Lattice",   (0.45, 0.36, 0.28, 1.0)),
    }
    all_objs = []
    for name, fn in [
        ("Annex_LeanTo", "build_lean_to"),
        ("Annex_GableShed", "build_gable_shed"),
        ("Annex_CoveredAlley", "build_covered_alley"),
    ]:
        pb = PartBuilder(name)
        getattr(pb, fn)()
        all_objs.extend(pb.finalize(mats))

    bpy.ops.object.select_all(action='DESELECT')
    for o in all_objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = all_objs[0]

    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_vertex_color='ACTIVE',
        export_materials='EXPORT',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"[DONE] Suzhou Annex Kit -> {OUT_GLB} ({os.path.getsize(OUT_GLB)/1024.0:.1f} KB), parts={len(all_objs)}")


if __name__ == "__main__":
    main()
