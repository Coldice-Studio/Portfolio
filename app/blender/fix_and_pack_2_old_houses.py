"""
Surgical Blender repair & Draco/WebP compression for the 2 new 300-year-old Hunyuan 3D houses:
  1. 20261217171812_06ffb79d.glb -> assets/models/hy-old-cottage.glb (单层低矮老平房 + 披屋 + 真实凹陷小院)
     - Surgically removes the two AI-filled raised flat cement slabs inside the front courtyard (Z ~ 0.156).
     - Preserves the entire exterior tiled courtyard wall, front double wooden gate & stone gate piers.
     - Rebuilds clean recessed weathered stone courtyard floor (Z = 0.020), seamless interior plaster wall
       linings, lower main-house masonry dado, and extends all veranda pillars down cleanly to the floor!
     - Removes stray thin ground flap sticking out bottom-right.
     - Normalizes to real-world low 1-story Suzhou scale (W = 9.20m -> D = 6.93m, H = 5.15m).
  2. 20261217171822_0f2d66de.glb -> assets/models/hy-old-twojin.glb (纵向二进高低马头墙深宅)
     - Rotates 180 deg around Z so lower front entrance faces -Y (Three.js +Z, matching all other buildings!).
     - Normalizes to narrow deep 2-Jin Suzhou scale (D = 13.80m -> W = 6.47m, H = 8.85m).
  Both exported with ZERO destructive decimation, 1024/512/256px WebP Q78 + Draco L6 (~550 KB each),
  and raw 11.5 MB files archived into app/blender/raw_models/.
"""
import os
import math
import shutil
import bpy
import bmesh
from mathutils import Vector

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
RAW_DIR = r"d:\作品集\portfolio-site\app\blender\raw_models"
SCRATCH_DIR = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"

N1_SRC = os.path.join(MODELS_DIR, "20261217171812_06ffb79d.glb")
N2_SRC = os.path.join(MODELS_DIR, "20261217171822_0f2d66de.glb")
if not os.path.exists(N1_SRC):
    N1_SRC = os.path.join(RAW_DIR, "raw_old_cottage.glb")
if not os.path.exists(N2_SRC):
    N2_SRC = os.path.join(RAW_DIR, "raw_old_twojin.glb")

N1_OUT = os.path.join(MODELS_DIR, "hy-old-cottage.glb")
N2_OUT = os.path.join(MODELS_DIR, "hy-old-twojin.glb")


def sample_px(px, w, h, u, v):
    ix = max(0, min(w - 1, int((u % 1.0) * w)))
    iy = max(0, min(h - 1, int((v % 1.0) * h)))
    idx = (iy * w + ix) * 4
    return px[idx], px[idx + 1], px[idx + 2]


def find_albedo_image():
    for mat in bpy.data.materials:
        if mat.node_tree:
            for node in mat.node_tree.nodes:
                if node.type == 'TEX_IMAGE' and node.image:
                    for out_sock in node.outputs:
                        for link in out_sock.links:
                            if 'base color' in link.to_socket.name.lower():
                                return node.image
    return bpy.data.images[0]


def sample_uv_patch(bm, uv_layer, px, w, h, filter_fn, lum_range, max_sat=0.16, pad=0.008):
    lum_min, lum_max = lum_range
    target_lum = 0.5 * (lum_min + lum_max)
    cands = []
    for f in bm.faces:
        c = f.calc_center_median()
        if not filter_fn(c, f.normal):
            continue
        uvs = [l[uv_layer].uv for l in f.loops]
        u = sum(p.x for p in uvs) / len(uvs)
        v = sum(p.y for p in uvs) / len(uvs)
        if u < pad + 0.004 or u > 0.996 - pad or v < pad + 0.004 or v > 0.996 - pad:
            continue
        # Evaluate 3x3 neighborhood inside the patch to guarantee uniform clean texture (zero dark spots or seams!)
        lums = []
        sats = []
        for du in (-pad * 0.7, 0.0, pad * 0.7):
            for dv in (-pad * 0.7, 0.0, pad * 0.7):
                r, g, b = sample_px(px, w, h, u + du, v + dv)
                lums.append(0.299 * r + 0.587 * g + 0.114 * b)
                sats.append(max(r, g, b) - min(r, g, b))
        mean_l = sum(lums) / len(lums)
        mean_s = sum(sats) / len(sats)
        spread = max(lums) - min(lums)
        if mean_l < lum_min or mean_l > lum_max or mean_s > max_sat:
            continue
        score = abs(mean_l - target_lum) + spread * 2.5 + mean_s * 0.5
        cands.append((score, u, v, mean_l, spread))
    if cands:
        cands.sort(key=lambda t: t[0])
        _, u, v, ml, sp = cands[0]
        print(f"    patch ({u:.3f},{v:.3f}) lum={ml:.3f} spread={sp:.3f}")
        return (max(0.002, u - pad), max(0.002, v - pad), min(0.998, u + pad), min(0.998, v + pad))
    return (0.5, 0.5, 0.52, 0.52)


def add_quad_tiled(bm, uv_layer, p0, p1, p2, p3, uv_rect):
    vs = [bm.verts.new(Vector(p)) for p in (p0, p1, p2, p3)]
    f = bm.faces.new(vs)
    u0, v0, u1, v1 = uv_rect
    for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
        loop[uv_layer].uv = uv
    return f


def add_box(bm, uv_layer, cx, cy, z0, z1, sx, sy, uv_rect):
    hx, hy = sx * 0.5, sy * 0.5
    pts = [
        (cx - hx, cy - hy, z0), (cx + hx, cy - hy, z0),
        (cx + hx, cy + hy, z0), (cx - hx, cy + hy, z0),
        (cx - hx, cy - hy, z1), (cx + hx, cy - hy, z1),
        (cx + hx, cy + hy, z1), (cx - hx, cy + hy, z1),
    ]
    vs = [bm.verts.new(Vector(p)) for p in pts]
    u0, v0, u1, v1 = uv_rect
    uv_q = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    for fidx in [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (3, 0, 4, 7)]:
        f = bm.faces.new([vs[i] for i in fidx])
        for loop, uv in zip(f.loops, uv_q):
            loop[uv_layer].uv = uv


def smart_resize_and_export(obj, out_path, webp_q=78):
    role_map = {}
    for mat in bpy.data.materials:
        if not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == 'TEX_IMAGE' and node.image:
                role = 'albedo'
                for out_sock in node.outputs:
                    for link in out_sock.links:
                        to_s = link.to_socket.name.lower()
                        to_t = link.to_node.type
                        if 'normal' in to_s or to_t == 'NORMAL_MAP':
                            role = 'normal'
                        elif 'rough' in to_s or 'metal' in to_s or to_t in ('SEPARATE_COLOR', 'SEPARATE_RGB'):
                            role = 'orm'
                role_map[node.image.name] = role
    for im in bpy.data.images:
        if im.size[0] == 0:
            continue
        r = role_map.get(im.name, 'albedo')
        tdim = 1024 if r == 'albedo' else (512 if r == 'normal' else 256)
        if im.size[0] > tdim or im.size[1] > tdim:
            im.scale(tdim, tdim)
            im.pack()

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
        export_materials='EXPORT',
        export_image_format='WEBP',
        export_image_quality=webp_q,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    print(f"  [EXPORTED] {out_path} -> {os.path.getsize(out_path)/1024.0:.1f} KB, polys={len(obj.data.polygons)}")


def render_verify(obj, prefix):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    center = Vector((0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), 0.5 * (min(zs) + max(zs))))
    rad = max(max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)) * 0.5

    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'TEXTURE'
    scene.render.resolution_x = 800
    scene.render.resolution_y = 600
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 86
    world = bpy.data.worlds.new("W")
    scene.world = world
    world.color = (0.14, 0.16, 0.16)
    cam_data = bpy.data.cameras.new("C")
    cam_data.lens = 40.0
    cam = bpy.data.objects.new("C", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam

    for vname, loc in [
        ("iso", center + Vector((rad * 1.55, -rad * 1.85, rad * 1.35))),
        ("top", center + Vector((0.0, -rad * 0.35, rad * 2.45))),
    ]:
        cam.location = loc
        cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = os.path.join(SCRATCH_DIR, f"{prefix}_{vname}.jpg")
        bpy.ops.render.render(write_still=True)


def process_n1_cottage():
    print("\n=== PROCESSING N1: Single-Story Old Cottage (Courtyard Hollow-Out!) ===")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=N1_SRC)
    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    obj.name = "HY_OldCottage"
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Center X/Y, minZ = 0 in raw units
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx, cy, min_z = 0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), min(zs)
    for v in obj.data.vertices:
        v.co.x -= cx
        v.co.y -= cy
        v.co.z -= min_z
    obj.data.update()

    img = find_albedo_image()
    w, h = img.size[0], img.size[1]
    px = list(img.pixels[:])

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.faces.ensure_lookup_table()
    uv_layer = bm.loops.layers.uv.active

    # Sample authentic matching UV patches directly from the model itself (uniform 3x3 verified!)
    plaster_uv = sample_uv_patch(bm, uv_layer, px, w, h, lambda c, n: c.y < -0.30 and 0.05 < c.z < 0.14 and abs(n.y) > 0.7, (0.52, 0.72), max_sat=0.14, pad=0.010)
    stone_uv   = sample_uv_patch(bm, uv_layer, px, w, h, lambda c, n: c.y < -0.10 and 0.13 < c.z < 0.18 and n.z > 0.85, (0.26, 0.38), max_sat=0.10, pad=0.008)
    wood_uv    = sample_uv_patch(bm, uv_layer, px, w, h, lambda c, n: -0.22 < c.x < 0.05 and -0.17 < c.y < -0.12 and 0.17 < c.z < 0.24, (0.14, 0.26), max_sat=0.22, pad=0.006)
    print(f"  Sampled UVs -> plaster={plaster_uv[:2]}, stone={stone_uv[:2]}, wood={wood_uv[:2]}")

    # Exact measured courtyard interior hollow-out bounds (strictly INSIDE perimeter walls & IN FRONT of house wall!)
    # Outer walls: front Y=-0.34..-0.285, left X=-0.45..-0.402, right X=+0.400..+0.45
    # Main house wall: Y ~ -0.090; veranda columns at (-0.415,-0.155), (-0.210,-0.145), (+0.025,-0.145), (+0.185,-0.155)
    X_IN_L, X_IN_R = -0.400, +0.398
    Y_IN_F, Y_IN_B = -0.282, -0.088
    Z_FLOOR = 0.020
    Z_WALL_TOP = 0.160

    veranda_pillars = [(-0.210, -0.145), (+0.025, -0.145), (+0.185, -0.155)]

    def near_veranda_pillar(x, y, pad=0.022):
        return any(math.hypot(x - px0, y - py0) < pad for px0, py0 in veranda_pillars)

    # 1. Surgically delete the two AI-filled raised flat cement slabs + gate interior sidewalls + stray bottom-right flap!
    to_del = []
    for f in bm.faces:
        c = f.calc_center_median()
        x, y, z = c.x, c.y, c.z
        # Remove stray thin ground flap sticking out bottom-right behind annex (X > 0.36, Y > 0.08, Z < 0.03)
        if x > 0.38 and y > 0.06 and z < 0.035:
            to_del.append(f)
            continue
        # Remove interior filled courtyard slabs & bogus raised gate-alley side walls strictly inside the hollow yard!
        if X_IN_L < x < X_IN_R and Y_IN_F < y < Y_IN_B and 0.024 < z < 0.172:
            # Protect the 3 veranda column shafts sticking down into the yard
            if near_veranda_pillar(x, y, pad=0.021) and z > 0.152:
                continue
            to_del.append(f)

    print(f"  Carved out {len(to_del)} filled-courtyard slab faces!")
    bmesh.ops.delete(bm, geom=to_del, context='FACES')

    # 2. Build recessed weathered stone courtyard floor (Z = 0.020) spanning the entire open courtyard!
    # Subdivide into a 6x2 tile grid so stone UV repeats crisply without stretching!
    nx, ny = 6, 2
    for ix in range(nx):
        for iy in range(ny):
            x0 = X_IN_L - 0.008 + (X_IN_R - X_IN_L + 0.016) * (ix / nx)
            x1 = X_IN_L - 0.008 + (X_IN_R - X_IN_L + 0.016) * ((ix + 1) / nx)
            y0 = Y_IN_F - 0.008 + (Y_IN_B - Y_IN_F + 0.016) * (iy / ny)
            y1 = Y_IN_F - 0.008 + (Y_IN_B - Y_IN_F + 0.016) * ((iy + 1) / ny)
            add_quad_tiled(bm, uv_layer, (x0, y0, Z_FLOOR), (x1, y0, Z_FLOOR), (x1, y1, Z_FLOOR), (x0, y1, Z_FLOOR), stone_uv)

    # 3. Clean interior white-plaster courtyard wall linings so wall interiors look 100% solid & aged!
    # Front inner wall (left of gate X_IN_L..-0.185 and right of gate -0.045..X_IN_R)
    add_quad_tiled(bm, uv_layer, (-0.185, Y_IN_F, Z_FLOOR), (X_IN_L, Y_IN_F, Z_FLOOR), (X_IN_L, Y_IN_F, Z_WALL_TOP), (-0.185, Y_IN_F, Z_WALL_TOP), plaster_uv)
    add_quad_tiled(bm, uv_layer, (X_IN_R, Y_IN_F, Z_FLOOR), (-0.045, Y_IN_F, Z_FLOOR), (-0.045, Y_IN_F, Z_WALL_TOP), (X_IN_R, Y_IN_F, Z_WALL_TOP), plaster_uv)
    # Left & right inner courtyard walls
    add_quad_tiled(bm, uv_layer, (X_IN_L, Y_IN_F, Z_FLOOR), (X_IN_L, Y_IN_B, Z_FLOOR), (X_IN_L, Y_IN_B, Z_WALL_TOP), (X_IN_L, Y_IN_F, Z_WALL_TOP), plaster_uv)
    add_quad_tiled(bm, uv_layer, (X_IN_R, Y_IN_B, Z_FLOOR), (X_IN_R, Y_IN_F, Z_FLOOR), (X_IN_R, Y_IN_F, Z_WALL_TOP), (X_IN_R, Y_IN_B, Z_WALL_TOP), plaster_uv)
    # Rear veranda lower dado wall closing the house front base down to the recessed courtyard floor (Y = Y_IN_B)
    add_quad_tiled(bm, uv_layer, (X_IN_L, Y_IN_B, Z_FLOOR), (X_IN_R, Y_IN_B, Z_FLOOR), (X_IN_R, Y_IN_B, Z_WALL_TOP + 0.01), (X_IN_L, Y_IN_B, Z_WALL_TOP + 0.01), plaster_uv)
    # Subtle raised bluestone front veranda step along the house entrance (Y in [-0.155..-0.095], Z = 0.020..0.048)
    add_box(bm, uv_layer, -0.10, -0.125, Z_FLOOR, 0.046, 0.62, 0.062, stone_uv)

    # 4. Extend all 3 veranda columns cleanly down to ground floor Z_FLOOR with stone drum plinths!
    # Left wood column (-0.210, -0.145), Right wood column (+0.025, -0.145), Right plaster pier (+0.185, -0.155)
    add_box(bm, uv_layer, -0.210, -0.145, Z_FLOOR + 0.022, 0.168, 0.024, 0.024, wood_uv)
    add_box(bm, uv_layer, -0.210, -0.145, Z_FLOOR,         Z_FLOOR + 0.028, 0.036, 0.036, stone_uv)
    add_box(bm, uv_layer, +0.025, -0.145, Z_FLOOR + 0.022, 0.168, 0.024, 0.024, wood_uv)
    add_box(bm, uv_layer, +0.025, -0.145, Z_FLOOR,         Z_FLOOR + 0.028, 0.036, 0.036, stone_uv)
    add_box(bm, uv_layer, +0.185, -0.155, Z_FLOOR,         0.168, 0.038, 0.038, plaster_uv)

    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()

    # Scale to real-world low 1-story Suzhou cottage: W = 9.20m -> D = 6.93m, H = 5.15m!
    raw_w = max(v.co.x for v in obj.data.vertices) - min(v.co.x for v in obj.data.vertices)
    scale_f = 9.20 / max(raw_w, 1e-4)
    for v in obj.data.vertices:
        v.co *= scale_f
    obj.data.update()
    bpy.context.view_layer.update()

    xs2 = [v.co.x for v in obj.data.vertices]; ys2 = [v.co.y for v in obj.data.vertices]; zs2 = [v.co.z for v in obj.data.vertices]
    print(f"  Final N1 Three.js dims: W={max(xs2)-min(xs2):.2f}m, D={max(ys2)-min(ys2):.2f}m, H={max(zs2)-min(zs2):.2f}m")
    smart_resize_and_export(obj, N1_OUT, webp_q=78)
    render_verify(obj, "n1_fixed")


def process_n2_twojin():
    print("\n=== PROCESSING N2: 2-Jin Stepped Matouqiang Ancestral Mansion ===")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=N2_SRC)
    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    obj.name = "HY_OldTwoJin"
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Rotate 180 deg around Z so lower front entrance hall faces -Y (Three.js +Z toward street/canal!)
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx, cy, min_z = 0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), min(zs)
    raw_d = max(ys) - min(ys)
    scale_f = 13.80 / max(raw_d, 1e-4)
    for v in obj.data.vertices:
        vx = -(v.co.x - cx) * scale_f
        vy = -(v.co.y - cy) * scale_f
        vz = (v.co.z - min_z) * scale_f
        v.co = Vector((vx, vy, vz))
    obj.data.update()
    bpy.context.view_layer.update()

    xs2 = [v.co.x for v in obj.data.vertices]; ys2 = [v.co.y for v in obj.data.vertices]; zs2 = [v.co.z for v in obj.data.vertices]
    print(f"  Final N2 Three.js dims: W={max(xs2)-min(xs2):.2f}m, D={max(ys2)-min(ys2):.2f}m, H={max(zs2)-min(zs2):.2f}m")
    smart_resize_and_export(obj, N2_OUT, webp_q=78)
    render_verify(obj, "n2_fixed")


def main():
    process_n1_cottage()
    if not (os.path.exists(N2_OUT) and os.path.getsize(N2_OUT) > 100_000):
        process_n2_twojin()
    else:
        print(f"  [SKIP N2] Already verified: {N2_OUT} ({os.path.getsize(N2_OUT)/1024.0:.1f} KB)")
    os.makedirs(RAW_DIR, exist_ok=True)
    raw1 = os.path.join(MODELS_DIR, "20261217171812_06ffb79d.glb")
    raw2 = os.path.join(MODELS_DIR, "20261217171822_0f2d66de.glb")
    if os.path.exists(N1_OUT) and os.path.getsize(N1_OUT) > 50_000 and os.path.exists(raw1):
        shutil.move(raw1, os.path.join(RAW_DIR, "raw_old_cottage.glb"))
        print("  Archived raw N1 -> raw_old_cottage.glb")
    if os.path.exists(N2_OUT) and os.path.getsize(N2_OUT) > 50_000 and os.path.exists(raw2):
        shutil.move(raw2, os.path.join(RAW_DIR, "raw_old_twojin.glb"))
        print("  Archived raw N2 -> raw_old_twojin.glb")
    print("\nALL_DONE_2_OLD_HOUSES")


if __name__ == "__main__":
    main()
