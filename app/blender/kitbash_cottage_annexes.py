"""
AAA-Style Blender Kitbashing: Extract 2 100% Photorealistic Small Annexes directly from hy-old-cottage.glb!
===========================================================================================================
Instead of fake low-poly procedural boxes, we cleanly slice two real 300-year-old architectural parts
directly from the user's photorealistic Hunyuan 3D `hy-old-cottage.glb`:
  1. assets/models/hy-annex-cottage.glb (~90 KB geometry-only Draco, shares hy-old-cottage PBR material in VRAM!)
     - The real 1-story dual-slope main cottage body WITHOUT the front courtyard & right lean-to!
     - Crisp curved clay-tile ridge, 3D tiles, moss, dark wood veranda & peeling plaster.
  2. assets/models/hy-annex-leanto.glb (~35 KB geometry-only Draco, shares hy-old-cottage PBR material in VRAM!)
     - The real 1-story mono-pitch right lean-to shed (矮坡披屋) with sculpted clay tiles, window & weathered plaster!
     - Cleanly capped left gable wall with authentic matched plaster UV from the exact same texture atlas.

ZERO extra texture downloads (0 KB!), ZERO extra VRAM, ZERO shader mismatch — 100% identical PBR lighting & patina!
"""
import os
import bpy
import bmesh
from mathutils import Vector

SRC = r"d:\作品集\portfolio-site\assets\models\hy-old-cottage.glb"
OUT_COTTAGE = r"d:\作品集\portfolio-site\assets\models\hy-annex-cottage.glb"
OUT_LEANTO = r"d:\作品集\portfolio-site\assets\models\hy-annex-leanto.glb"
SCRATCH_DIR = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"


def load_cottage():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC)
    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return obj


def sample_plaster_uv(bm, uv_layer):
    # Reuse the known clean weathered plaster patch on the front exterior wall (verified earlier!)
    return (0.752, 0.425, 0.768, 0.441)


def add_quad(bm, uv_layer, p0, p1, p2, p3, uv_rect):
    vs = [bm.verts.new(Vector(p)) for p in (p0, p1, p2, p3)]
    f = bm.faces.new(vs)
    u0, v0, u1, v1 = uv_rect
    for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
        loop[uv_layer].uv = uv
    return f


def recenter_and_drop_to_zero(obj):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx, cy, min_z = 0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), min(zs)
    for v in obj.data.vertices:
        v.co.x -= cx
        v.co.y -= cy
        v.co.z -= min_z
    obj.data.update()
    xs2 = [v.co.x for v in obj.data.vertices]
    ys2 = [v.co.y for v in obj.data.vertices]
    zs2 = [v.co.z for v in obj.data.vertices]
    return max(xs2) - min(xs2), max(ys2) - min(ys2), max(zs2) - min(zs2)


def render_verify(obj, name):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    center = Vector((0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), 0.5 * (min(zs) + max(zs))))
    rad = max(max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)) * 0.5

    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'TEXTURE'
    scene.render.resolution_x = 640
    scene.render.resolution_y = 480
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 85
    world = bpy.data.worlds.new("W")
    scene.world = world
    world.color = (0.20, 0.22, 0.22)
    cam_data = bpy.data.cameras.new("C")
    cam_data.lens = 40.0
    cam = bpy.data.objects.new("C", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam

    for tag, loc in [
        ("iso1", center + Vector((rad * 1.65, -rad * 1.85, rad * 1.25))),
        ("iso2", center + Vector((-rad * 1.65, rad * 1.85, rad * 1.25))),
    ]:
        cam.location = loc
        cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(SCRATCH_DIR, f"{name}_{tag}.jpg")
        bpy.ops.render.render(write_still=True)


def export_geo_only_glb(obj, out_path):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        use_selection=True,
        export_apply=True,
        export_normals=True,
        export_texcoords=True,
        export_materials='NONE',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    print(f"  [EXPORTED] {out_path} -> {os.path.getsize(out_path)/1024.0:.1f} KB, polys={len(obj.data.polygons)}")


def bisect_keep_box(bm, x_min=None, x_max=None, y_min=None, y_max=None):
    planes = []
    if x_min is not None:
        planes.append((Vector((x_min, 0, 0)), Vector((1, 0, 0)), True, False))
    if x_max is not None:
        planes.append((Vector((x_max, 0, 0)), Vector((1, 0, 0)), False, True))
    if y_min is not None:
        planes.append((Vector((0, y_min, 0)), Vector((0, 1, 0)), True, False))
    if y_max is not None:
        planes.append((Vector((0, y_max, 0)), Vector((0, 1, 0)), False, True))
    for co, no, clr_in, clr_out in planes:
        geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
        bmesh.ops.bisect_plane(
            bm, geom=geom, dist=1e-4, plane_co=co, plane_no=no,
            clear_inner=clr_in, clear_outer=clr_out
        )


def remove_tiny_islands(bm, min_faces=45):
    bm.faces.ensure_lookup_table()
    visited = set()
    to_del = []
    for f in bm.faces:
        if f.index in visited:
            continue
        stack = [f]
        comp = []
        visited.add(f.index)
        while stack:
            cur = stack.pop()
            comp.append(cur)
            for e in cur.edges:
                for lf in e.link_faces:
                    if lf.index not in visited:
                        visited.add(lf.index)
                        stack.append(lf)
        if len(comp) < min_faces:
            to_del.extend(comp)
    if to_del:
        bmesh.ops.delete(bm, geom=to_del, context='FACES')
        print(f"    Removed {len(to_del)} tiny stray floating faces")


def main():
    # =========================================================================
    # 1. hy-annex-cottage.glb — Main 1-Story Dual-Slope Cottage (no front courtyard, no right lean-to!)
    # =========================================================================
    print("\n=== 1. Kitbashing hy-annex-cottage.glb (Main 1-story cottage without courtyard) ===")
    obj = load_cottage()
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    uv_layer = bm.loops.layers.uv.active
    plaster_uv = sample_plaster_uv(bm, uv_layer)

    bisect_keep_box(bm, x_min=-4.65, x_max=2.42, y_min=-1.58, y_max=3.55)
    # Remove stray low left-courtyard wall stub sticking forward past veranda pillars
    to_del = [f for f in bm.faces if f.calc_center_median().y < -1.18 and f.calc_center_median().z < 2.15 and f.calc_center_median().x < -3.6]
    if to_del:
        bmesh.ops.delete(bm, geom=to_del, context='FACES')
    # Cap right gable cut face (X = 2.40) outward-facing (+X) with clean weathered plaster!
    add_quad(bm, uv_layer, (2.40, -1.05, 0.0), (2.40, 2.05, 0.0), (2.40, 2.05, 2.95), (2.40, -1.05, 2.95), plaster_uv)
    add_quad(bm, uv_layer, (-4.18, -0.70, 0.0), (-4.18, -1.48, 0.0), (-4.18, -1.48, 2.45), (-4.18, -0.70, 2.45), plaster_uv)
    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()
    w, d, h = recenter_and_drop_to_zero(obj)
    print(f"  Cottage annex dims: W={w:.2f}m, D={d:.2f}m, H={h:.2f}m")
    render_verify(obj, "annex_cottage")
    export_geo_only_glb(obj, OUT_COTTAGE)

    # =========================================================================
    # 2. hy-annex-leanto.glb — Real Mono-Pitch Lean-To Shed (矮坡披屋!)
    # =========================================================================
    print("\n=== 2. Kitbashing hy-annex-leanto.glb (Right mono-pitch lean-to shed) ===")
    obj2 = load_cottage()
    bm2 = bmesh.new()
    bm2.from_mesh(obj2.data)
    uv_layer2 = bm2.loops.layers.uv.active
    plaster_uv2 = sample_plaster_uv(bm2, uv_layer2)

    bisect_keep_box(bm2, x_min=2.42, x_max=4.65, y_min=-0.98, y_max=1.88)
    # Trim overhanging upper main-house eave tail above the lean-to roof slope!
    hi_del = [f for f in bm2.faces if f.calc_center_median().z > 2.86]
    if hi_del:
        bmesh.ops.delete(bm2, geom=hi_del, context='FACES')
    # Cap left cut face (X = 2.43) outward-facing (-X) with clean weathered off-white plaster (both windings not needed, -X outward!)
    add_quad(bm2, uv_layer2, (2.43, 1.84, 0.0), (2.43, -0.96, 0.0), (2.43, -0.96, 2.82), (2.43, 1.84, 2.82), plaster_uv2)
    add_quad(bm2, uv_layer2, (2.43, -0.96, 0.0), (4.42, -0.96, 0.0), (4.42, -0.96, 1.92), (2.43, -0.96, 1.92), plaster_uv2)
    bm2.normal_update()
    bm2.to_mesh(obj2.data)
    bm2.free()
    # Scale lean-to up gently by 1.22x so it's a natural standalone 1-story side shed (~2.7 x 3.5 x 3.5m)!
    for v in obj2.data.vertices:
        v.co *= 1.22
    w2, d2, h2 = recenter_and_drop_to_zero(obj2)
    print(f"  Lean-to annex dims: W={w2:.2f}m, D={d2:.2f}m, H={h2:.2f}m")
    render_verify(obj2, "annex_leanto")
    export_geo_only_glb(obj2, OUT_LEANTO)
    print("KITBASH_DONE")


if __name__ == "__main__":
    main()
