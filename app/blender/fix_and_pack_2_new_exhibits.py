"""
Surgical Blender repair, normalization, and Draco+WebP compression for the 2 new user-provided
Hunyuan 3D exhibit models:
  1. 20261217145142_4f166f23.glb -> assets/models/hy-exhibit-pavilion.glb (Ch I · 临水两仪亭)
     - Surgically deletes torn/jagged AI upper fretwork (挂落) under all 6 perimeter bays
       (strictly preserving all 6 pillars, upper lintel beams, and the right-bay wooden display board).
     - Rebuilds razor-sharp 3D interlocking Chinese 回字纹挂落 + 雀替 brackets mapped seamlessly
       onto the model's own aged-timber UV patch (1 single mesh, 1 single material).
     - Cleans stray white AI webbing in lower balustrade gaps.
     - Normalizes to W = 9.60m centered X/Y, minZ = 0, ZERO destructive decimation.
     - Packs textures (1024px Albedo / 512px Normal / 256px ORM WebP Q78) + Draco L6.
  2. 20261217130748_731f3038.glb -> assets/models/hy-opera-stage.glb (Ch III · 临水古戏台)
     - Cleans any stray bright white AI webbing tucked inside front/side under-eave brackets
       while keeping the entire flat weathered white back wall 100% pristine.
     - Normalizes to W = 8.40m centered X/Y, minZ = 0, ZERO destructive decimation.
     - Packs textures (1024px Albedo / 512px Normal / 256px ORM WebP Q78) + Draco L6.
"""

import os
import math
import shutil
import bpy
import bmesh
from mathutils import Vector

MODELS_DIR = r"d:\作品集\portfolio-site\assets\models"
RAW_ARCHIVE_DIR = r"d:\作品集\portfolio-site\app\blender\raw_models"
SCRATCH_DIR = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"

M1_SRC = os.path.join(RAW_ARCHIVE_DIR, "raw_opera_stage.glb")
M2_SRC = os.path.join(RAW_ARCHIVE_DIR, "raw_exhibit_pavilion.glb")

M1_OUT = os.path.join(MODELS_DIR, "hy-opera-stage.glb")
M2_OUT = os.path.join(MODELS_DIR, "hy-exhibit-pavilion.glb")


def add_oriented_box(bm, uv_layer, p0, p1, z0, z1, thickness, uv_rect):
    dx = p1[0] - p0[0]
    dy = p1[1] - p0[1]
    length = math.hypot(dx, dy)
    if length < 1e-5 or abs(z1 - z0) < 1e-5:
        return
    nx = -dy / length * (thickness * 0.5)
    ny = dx / length * (thickness * 0.5)

    corners = [
        Vector((p0[0] - nx, p0[1] - ny, z0)),
        Vector((p1[0] - nx, p1[1] - ny, z0)),
        Vector((p1[0] + nx, p1[1] + ny, z0)),
        Vector((p0[0] + nx, p0[1] + ny, z0)),
        Vector((p0[0] - nx, p0[1] - ny, z1)),
        Vector((p1[0] - nx, p1[1] - ny, z1)),
        Vector((p1[0] + nx, p1[1] + ny, z1)),
        Vector((p0[0] + nx, p0[1] + ny, z1)),
    ]
    vs = [bm.verts.new(c) for c in corners]
    faces_idx = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (1, 2, 6, 5), (3, 0, 4, 7),
    ]
    u0, v0, u1, v1 = uv_rect
    uv_quad = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    for fidx in faces_idx:
        f = bm.faces.new([vs[i] for i in fidx])
        for loop, uv_pt in zip(f.loops, uv_quad):
            loop[uv_layer].uv = uv_pt


def build_key_fret_strip(bm, uv_layer, a_xy, b_xy, z_bot, z_top, thickness, uv_rect, add_brackets=True, bracket_scale=0.52):
    ax, ay = a_xy
    bx, by = b_xy
    span = math.hypot(bx - ax, by - ay)
    if span < 0.03:
        return
    ux = (bx - ax) / span
    uy = (by - ay) / span

    inset = 0.008
    t_start = inset
    t_end = span - inset
    usable = t_end - t_start
    if usable < 0.02:
        return

    def pt(s):
        return (ax + ux * s, ay + uy * s)

    h = z_top - z_bot
    bar = min(thickness * 0.95, h * 0.165)

    # Top and bottom continuous rails (top embeds cleanly into timber lintel beam)
    add_oriented_box(bm, uv_layer, pt(t_start), pt(t_end), z_top - bar, z_top, thickness * 1.08, uv_rect)
    add_oriented_box(bm, uv_layer, pt(t_start), pt(t_end), z_bot, z_bot + bar, thickness * 1.08, uv_rect)

    # Interlocking Chinese 回字纹 cells
    z_in0 = z_bot + bar * 0.85
    z_in1 = z_top - bar * 0.85
    z_mid = 0.5 * (z_in0 + z_in1)
    cell_w = max(0.024, h * 1.25)
    n_cells = max(3, int(round(usable / cell_w)))
    step = usable / n_cells

    for i in range(n_cells):
        s0 = t_start + i * step
        s1 = s0 + step
        s_q1 = s0 + step * 0.26
        s_q3 = s0 + step * 0.74
        z_q1 = z_in0 + (z_in1 - z_in0) * 0.34
        z_q3 = z_in0 + (z_in1 - z_in0) * 0.66

        add_oriented_box(bm, uv_layer, pt(s0), pt(s0 + bar), z_in0, z_in1, thickness * 0.90, uv_rect)
        if i % 2 == 0:
            add_oriented_box(bm, uv_layer, pt(s0), pt(s_q3), z_q3 - bar * 0.5, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q3 - bar), pt(s_q3), z_q1, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s1), z_q1 - bar * 0.5, z_q1 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s_q1 + bar), z_q1 - bar * 0.5, z_mid + bar * 0.5, thickness * 0.88, uv_rect)
        else:
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s1), z_q3 - bar * 0.5, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s_q1 + bar), z_q1, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s0), pt(s_q3), z_q1 - bar * 0.5, z_q1 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q3 - bar), pt(s_q3), z_q1 - bar * 0.5, z_mid + bar * 0.5, thickness * 0.88, uv_rect)

    add_oriented_box(bm, uv_layer, pt(t_end - bar), pt(t_end), z_in0, z_in1, thickness * 0.90, uv_rect)

    if add_brackets:
        brk_w = min(0.036, usable * 0.16)
        brk_h = h * bracket_scale
        for end_side in (0, 1):
            if end_side == 0:
                b0, b1 = t_start, t_start + brk_w
                b0_low, b1_low = t_start, t_start + brk_w * 0.56
            else:
                b0, b1 = t_end - brk_w, t_end
                b0_low, b1_low = t_end - brk_w * 0.56, t_end
            add_oriented_box(bm, uv_layer, pt(b0), pt(b1), z_bot - brk_h * 0.48, z_bot + bar * 0.25, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(b0_low), pt(b1_low), z_bot - brk_h, z_bot - brk_h * 0.40, thickness * 0.88, uv_rect)


def sample_image_pixel(px, w, h, u, v):
    ix = max(0, min(w - 1, int((u % 1.0) * w)))
    iy = max(0, min(h - 1, int((v % 1.0) * h)))
    idx = (iy * w + ix) * 4
    return px[idx], px[idx + 1], px[idx + 2]


def is_white_webbing_rgb(r, g, b):
    mx = max(r, g, b)
    mn = min(r, g, b)
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    sat = (mx - mn) / max(mx, 1e-4)
    return (lum > 0.52 and sat < 0.15) or (lum > 0.65 and sat < 0.20)


def find_albedo_image():
    for mat in bpy.data.materials:
        if mat.use_nodes:
            for node in mat.node_tree.nodes:
                if node.type == 'TEX_IMAGE' and node.image:
                    for out_sock in node.outputs:
                        for link in out_sock.links:
                            if 'base color' in link.to_socket.name.lower() or 'color' == link.to_socket.name.lower():
                                return node.image
    return bpy.data.images[0]


def find_timber_uv_rect_from_pillars(bm, uv_layer, px, w, h, pillar_xy_list, z_lo=0.24, z_hi=0.35):
    candidates = []
    for f in bm.faces:
        c = f.calc_center_median()
        if not (z_lo <= c.z <= z_hi):
            continue
        if any(math.hypot(c.x - pxy[0], c.y - pxy[1]) < 0.022 for pxy in pillar_xy_list):
            uvs = [l[uv_layer].uv for l in f.loops]
            u_avg = sum(uv.x for uv in uvs) / len(uvs)
            v_avg = sum(uv.y for uv in uvs) / len(uvs)
            r, g, b = sample_image_pixel(px, w, h, u_avg, v_avg)
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            if 0.10 < lum < 0.30 and r >= g >= b:
                score = abs(lum - 0.18) + abs((r - b) - 0.05)
                candidates.append((score, u_avg, v_avg, lum))
    if candidates:
        candidates.sort(key=lambda t: t[0])
        _, u, v, lum = candidates[0]
        pad = 0.007
        print(f"  Sampled rich aged-timber UV patch at ({u:.4f}, {v:.4f}), lum={lum:.3f}")
        return (max(0.002, u - pad), max(0.002, v - pad), min(0.998, u + pad), min(0.998, v + pad))
    return (0.5, 0.5, 0.51, 0.51)


def smart_resize_textures(albedo_dim=1024, normal_dim=512, orm_dim=256):
    img_role = {}
    for mat in bpy.data.materials:
        if not mat.use_nodes:
            continue
        for node in mat.node_tree.nodes:
            if node.type == 'TEX_IMAGE' and node.image:
                role = 'albedo'
                for out_sock in node.outputs:
                    for link in out_sock.links:
                        to_name = link.to_socket.name.lower()
                        to_type = link.to_node.type
                        if 'normal' in to_name or to_type == 'NORMAL_MAP':
                            role = 'normal'
                        elif 'rough' in to_name or 'metal' in to_name or to_type in ('SEPARATE_COLOR', 'SEPARATE_RGB'):
                            role = 'orm'
                img_role[node.image.name] = role

    for im in bpy.data.images:
        if im.size[0] == 0:
            continue
        role = img_role.get(im.name, 'albedo')
        tdim = albedo_dim if role == 'albedo' else (normal_dim if role == 'normal' else orm_dim)
        old_s = (im.size[0], im.size[1])
        if im.size[0] > tdim or im.size[1] > tdim:
            im.scale(tdim, tdim)
            im.pack()
        print(f"  Texture '{im.name}' ({role}): {old_s[0]}x{old_s[1]} -> {im.size[0]}x{im.size[1]}")


def export_draco_webp(obj, out_path, webp_q=78):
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
    kb = os.path.getsize(out_path) / 1024.0
    print(f"  [EXPORTED] {out_path} -> {kb:.1f} KB ({kb/1024.0:.2f} MB), polys={len(obj.data.polygons)}")


def render_verify_views(obj, prefix):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    center = Vector((0.5 * (min(xs) + max(xs)), 0.5 * (min(ys) + max(ys)), 0.5 * (min(zs) + max(zs))))
    rad = max(max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)) * 0.5

    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.display.shading.light = 'STUDIO'
    scene.display.shading.color_type = 'TEXTURE'
    scene.render.resolution_x = 960
    scene.render.resolution_y = 640
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 88

    world = bpy.data.worlds.new("VerifyWorld")
    scene.world = world
    world.color = (0.06, 0.07, 0.08)

    cam_data = bpy.data.cameras.new("VerifyCam")
    cam_data.lens = 42.0
    cam = bpy.data.objects.new("VerifyCam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam

    # Front elevation
    cam.location = center + Vector((0.0, -rad * 2.45, rad * 0.14))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = os.path.join(SCRATCH_DIR, f"{prefix}_front.jpg")
    bpy.ops.render.render(write_still=True)

    # 3/4 isometric
    cam.location = center + Vector((rad * 1.45, -rad * 2.05, rad * 0.65))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = os.path.join(SCRATCH_DIR, f"{prefix}_iso.jpg")
    bpy.ops.render.render(write_still=True)


def center_and_apply_raw(obj):
    """Apply transforms and center X/Y with minZ=0 in raw scale so all probe coords match 1:1."""
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx = 0.5 * (min(xs) + max(xs))
    cy = 0.5 * (min(ys) + max(ys))
    min_z = min(zs)
    for v in obj.data.vertices:
        v.co.x -= cx
        v.co.y -= cy
        v.co.z -= min_z
    obj.data.update()
    bpy.context.view_layer.update()
    return max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)


def process_m2_pavilion():
    print("\n============================================================")
    print("PROCESSING M2: Exhibit Pavilion -> hy-exhibit-pavilion.glb")
    print("============================================================")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=M2_SRC)
    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    obj.name = "HY_ExhibitPavilion"
    raw_w, raw_d, raw_h = center_and_apply_raw(obj)
    print(f"  Raw centered dims: W={raw_w:.4f}, D={raw_d:.4f}, H={raw_h:.4f}, polys={len(obj.data.polygons)}")

    img = find_albedo_image()
    w, h = img.size[0], img.size[1]
    px = list(img.pixels[:])

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.faces.ensure_lookup_table()
    uv_layer = bm.loops.layers.uv.active

    # Exact measured 6 timber columns (centered raw coords):
    X_L, X_M, X_R = -0.310, -0.091, +0.310
    Y_F, Y_B = -0.158, +0.158
    pillars = [
        (X_L, Y_F), (X_M, Y_F), (X_R, Y_F),
        (X_L, Y_B), (X_M, Y_B), (X_R, Y_B),
    ]

    def near_pillar(x, y, pad=0.021):
        return any(math.hypot(x - px0, y - py0) < pad for px0, py0 in pillars)

    timber_uv = find_timber_uv_rect_from_pillars(bm, uv_layer, px, w, h, pillars)

    # Surgical deletion:
    # (1) Upper torn AI 挂落 between the 6 columns: Z in [0.384 .. 0.443]
    #     (strictly above the wooden display board top frame at Z=0.379, strictly below lintel beam at Z>=0.445!)
    # (2) Any stray bright white AI webbing in the lower balustrade spindles (Z in [0.145 .. 0.198])
    to_delete = []
    del_upper = 0
    del_bal = 0

    for f in bm.faces:
        c = f.calc_center_median()
        x, y, z = c.x, c.y, c.z
        if near_pillar(x, y, pad=0.021):
            continue

        on_front_or_back = (abs(y - Y_F) < 0.026 or abs(y - Y_B) < 0.026) and (X_L - 0.015 <= x <= X_R + 0.015)
        on_left_or_right = (abs(x - X_L) < 0.026 or abs(x - X_R) < 0.026) and (Y_F - 0.015 <= y <= Y_B + 0.015)

        if (on_front_or_back or on_left_or_right) and 0.376 <= z <= 0.443:
            # Protect the front-right wooden display board top molding (below z=0.375),
            # while cleanly removing the two stray vertical spikes protruding between z=0.376..0.388!
            to_delete.append(f)
            del_upper += 1
            continue

        # Stray bright white webbing caught in balustrade spindles (keep white plaster dado below z=0.140!)
        on_bal_perim = (
            (abs(y - Y_F) < 0.032 and X_M + 0.015 <= x <= X_R - 0.015)
            or (abs(y - Y_B) < 0.032 and X_M + 0.015 <= x <= X_R - 0.015)
            or (abs(x - X_L) < 0.036 and Y_F + 0.015 <= y <= Y_B - 0.015)
            or (abs(x - X_R) < 0.036 and Y_F + 0.015 <= y <= Y_B - 0.015)
        )
        if on_bal_perim and 0.146 <= z <= 0.198:
            uvs = [l[uv_layer].uv for l in f.loops]
            u_avg = sum(uv.x for uv in uvs) / len(uvs)
            v_avg = sum(uv.y for uv in uvs) / len(uvs)
            r, g, b = sample_image_pixel(px, w, h, u_avg, v_avg)
            if is_white_webbing_rgb(r, g, b):
                to_delete.append(f)
                del_bal += 1
                continue

    print(f"  Surgical delete: upper_fretwork={del_upper}, balustrade_web={del_bal} (total={len(to_delete)})")
    bmesh.ops.delete(bm, geom=to_delete, context='FACES')

    # Rebuild crisp 3D interlocking Chinese 回字纹挂落 + 雀替 along all 6 bays!
    # Z span [0.402 .. 0.445] embeds top rail cleanly into underside of lintel beam while leaving clean air above display board (Z=0.379)
    z_bot, z_top, thick = 0.402, 0.445, 0.0068
    # Front Left bay (open walk-through) -> with traditional stepped 雀替 corner brackets
    build_key_fret_strip(bm, uv_layer, (X_L, Y_F), (X_M, Y_F), z_bot, z_top, thick, timber_uv, add_brackets=True, bracket_scale=0.58)
    # Front Right bay (above wooden display board!) -> crisp 回字纹 strip, subtle short brackets clearing board top (Z=0.379)
    build_key_fret_strip(bm, uv_layer, (X_M, Y_F), (X_R, Y_F), z_bot, z_top, thick, timber_uv, add_brackets=True, bracket_scale=0.32)
    # Back Left & Back Right bays
    build_key_fret_strip(bm, uv_layer, (X_L, Y_B), (X_M, Y_B), z_bot, z_top, thick, timber_uv, add_brackets=True, bracket_scale=0.58)
    build_key_fret_strip(bm, uv_layer, (X_M, Y_B), (X_R, Y_B), z_bot, z_top, thick, timber_uv, add_brackets=True, bracket_scale=0.52)
    # Left & Right Side bays
    build_key_fret_strip(bm, uv_layer, (X_L, Y_F), (X_L, Y_B), z_bot, z_top, thick, timber_uv, add_brackets=True, bracket_scale=0.58)
    build_key_fret_strip(bm, uv_layer, (X_R, Y_F), (X_R, Y_B), z_bot, z_top, thick, timber_uv, add_brackets=True, bracket_scale=0.58)

    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()

    # Scale to real-world Suzhou meters: W = 9.60m
    target_w = 9.60
    scale_f = target_w / raw_w
    for v in obj.data.vertices:
        v.co *= scale_f
    obj.data.update()
    bpy.context.view_layer.update()

    # Measure final world-meter dimensions & built-in wooden display board surface (in Three.js coords: X, Y=BlenderZ, Z=-BlenderY)
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    print(f"  Final M2 Three.js dims: W={max(xs)-min(xs):.3f}m, H={max(zs)-min(zs):.3f}m, D={max(ys)-min(ys):.3f}m")
    # Probe right wooden display board front face (Blender X in [-0.04..+0.27]*scale_f, Z in [0.18..0.36]*scale_f, Y < -0.10*scale_f)
    board_pts = [
        v.co for v in obj.data.vertices
        if (-0.04 * scale_f <= v.co.x <= 0.27 * scale_f)
        and (0.20 * scale_f <= v.co.z <= 0.35 * scale_f)
        and (v.co.y < -0.10 * scale_f)
    ]
    if board_pts:
        bx0 = min(p.x for p in board_pts); bx1 = max(p.x for p in board_pts)
        bz0 = min(p.z for p in board_pts); bz1 = max(p.z for p in board_pts)
        by_front = min(p.y for p in board_pts)
        by_avg = sum(p.y for p in board_pts) / len(board_pts)
        print(f"  M2 Board (Three.js coords): X=[{bx0:+.3f}..{bx1:+.3f}] (cx={0.5*(bx0+bx1):+.3f}), Y=[{bz0:.3f}..{bz1:.3f}] (cy={0.5*(bz0+bz1):.3f}), Z_front={-by_front:+.3f} (Z_avg={-by_avg:+.3f})")

    smart_resize_textures(albedo_dim=1024, normal_dim=512, orm_dim=256)
    export_draco_webp(obj, M2_OUT, webp_q=78)
    render_verify_views(obj, "m2_fixed")


def process_m1_opera():
    print("\n============================================================")
    print("PROCESSING M1: Opera Stage -> hy-opera-stage.glb")
    print("============================================================")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=M1_SRC)
    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    obj.name = "HY_OperaStage"
    raw_w, raw_d, raw_h = center_and_apply_raw(obj)
    print(f"  Raw centered dims: W={raw_w:.4f}, D={raw_d:.4f}, H={raw_h:.4f}, polys={len(obj.data.polygons)}")

    img = find_albedo_image()
    w, h = img.size[0], img.size[1]
    px = list(img.pixels[:])

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.faces.ensure_lookup_table()
    uv_layer = bm.loops.layers.uv.active

    # Clean only bright white AI webbing stuck in front/side under-eave brackets (y < 0.08, z in [0.41..0.48])
    # Strictly preserves the entire flat white-plaster back wall at y >= 0.12!
    to_delete = []
    for f in bm.faces:
        c = f.calc_center_median()
        if c.y < 0.08 and 0.415 <= c.z <= 0.480 and abs(c.x) <= 0.255:
            uvs = [l[uv_layer].uv for l in f.loops]
            u_avg = sum(uv.x for uv in uvs) / len(uvs)
            v_avg = sum(uv.y for uv in uvs) / len(uvs)
            r, g, b = sample_image_pixel(px, w, h, u_avg, v_avg)
            if is_white_webbing_rgb(r, g, b):
                to_delete.append(f)
    print(f"  M1 under-eave white webbing deleted: {len(to_delete)} faces")
    if to_delete:
        bmesh.ops.delete(bm, geom=to_delete, context='FACES')
        bm.normal_update()
        bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()

    # Scale to real-world Suzhou meters: W = 8.40m
    target_w = 8.40
    scale_f = target_w / raw_w
    for v in obj.data.vertices:
        v.co *= scale_f
    obj.data.update()
    bpy.context.view_layer.update()

    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    print(f"  Final M1 Three.js dims: W={max(xs)-min(xs):.3f}m, H={max(zs)-min(zs):.3f}m, D={max(ys)-min(ys):.3f}m")

    # Measure flat white back wall in Three.js coords (X, Y=BlenderZ, Z=-BlenderY)
    wall_pts = [
        v.co for v in obj.data.vertices
        if (-0.21 * scale_f <= v.co.x <= 0.21 * scale_f)
        and (0.20 * scale_f <= v.co.z <= 0.40 * scale_f)
        and (v.co.y > 0.12 * scale_f)
    ]
    if wall_pts:
        wx0 = min(p.x for p in wall_pts); wx1 = max(p.x for p in wall_pts)
        wz0 = min(p.z for p in wall_pts); wz1 = max(p.z for p in wall_pts)
        wy_front = min(p.y for p in wall_pts)
        print(f"  M1 BackWall (Three.js coords): X=[{wx0:+.3f}..{wx1:+.3f}], Y=[{wz0:.3f}..{wz1:.3f}] (cy={0.5*(wz0+wz1):.3f}), Z_front={-wy_front:+.3f}")

    # Measure stage floor deck height (center area X in [-0.15..0.15]*scale_f, Y in [-0.10..0.10]*scale_f, Z in [0.14..0.22]*scale_f)
    deck_pts = [
        v.co.z for v in obj.data.vertices
        if abs(v.co.x) <= 0.15 * scale_f and abs(v.co.y) <= 0.10 * scale_f and 0.14 * scale_f <= v.co.z <= 0.22 * scale_f
    ]
    if deck_pts:
        print(f"  M1 Stage Deck Y: avg={sum(deck_pts)/len(deck_pts):.3f}m, max={max(deck_pts):.3f}m")

    smart_resize_textures(albedo_dim=1024, normal_dim=512, orm_dim=256)
    export_draco_webp(obj, M1_OUT, webp_q=78)
    render_verify_views(obj, "m1_fixed")


def main():
    process_m2_pavilion()
    process_m1_opera()

    # Archive the 2 raw 11 MB originals cleanly out of assets/models/ into app/blender/raw_models/
    os.makedirs(RAW_ARCHIVE_DIR, exist_ok=True)
    if os.path.exists(M1_OUT) and os.path.getsize(M1_OUT) > 50_000 and os.path.exists(M1_SRC):
        dst1 = os.path.join(RAW_ARCHIVE_DIR, "raw_opera_stage.glb")
        shutil.move(M1_SRC, dst1)
        print(f"  Archived raw M1 -> {dst1}")
    if os.path.exists(M2_OUT) and os.path.getsize(M2_OUT) > 50_000 and os.path.exists(M2_SRC):
        dst2 = os.path.join(RAW_ARCHIVE_DIR, "raw_exhibit_pavilion.glb")
        shutil.move(M2_SRC, dst2)
        print(f"  Archived raw M2 -> {dst2}")
    print("\nALL_DONE_2_NEW_EXHIBITS")


if __name__ == "__main__":
    main()
