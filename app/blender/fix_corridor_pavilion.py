"""
Surgical Blender repair for Hunyuan3D Waterside Corridor + Pavilion (20261215162203_764599c1.glb):
1. Removes torn white-webbed upper fretwork (挂落) shreds between every corridor & pavilion pillar.
2. Removes bright white/grey AI background webbing stuck between bench slats & pavilion lower balustrade.
3. Builds crisp 3D Chinese interlocking key-fret (回字纹挂落) + corner brackets (雀替) under every
   corridor & pavilion eave bay, plus crisp 3D 回字纹 lower balustrade panels on the water pavilion.
4. Maps all newly carved fretwork directly onto a clean aged-timber UV patch of the original PBR texture
   (1 single mesh, 1 single material, 100% seamless wood patina match!).
5. Normalizes to real-world Suzhou meters (W = 14.8m), resizes textures (1024px WebP), and exports
   Draco-compressed GLB -> assets/models/hy-corridor-pavilion.glb.
"""

import os
import math
import bpy
import bmesh
from mathutils import Vector

SRC_GLB = r"D:\作品集\portfolio-site\assets\models\20261215162203_764599c1.glb"
OUT_GLB = r"D:\作品集\portfolio-site\assets\models\hy-corridor-pavilion.glb"
SCRATCH = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"

# Exact measured pillar coordinates (in raw imported world coords)
COR_FRONT_Y = -0.0796
COR_BACK_Y = +0.0965
COR_XS = [-0.5685, -0.4075, -0.2469, -0.1080, +0.0354]

PAV_X0 = +0.0793
PAV_X1 = +0.3396
PAV_Y0 = -0.1530
PAV_Y1 = +0.1699

ALL_PILLARS = (
    [(x, COR_FRONT_Y) for x in COR_XS]
    + [(x, COR_BACK_Y) for x in COR_XS]
    + [
        (PAV_X0, PAV_Y0), (PAV_X0, PAV_Y1),
        (PAV_X1, PAV_Y0), (PAV_X1, -0.0741),
        (PAV_X1, +0.0961), (PAV_X1, PAV_Y1),
    ]
)


def near_any_pillar(x, y, pad=0.0175):
    for px, py in ALL_PILLARS:
        if math.hypot(x - px, y - py) < pad:
            return True
    return False


def add_oriented_box(bm, uv_layer, p0, p1, z0, z1, thickness, uv_rect):
    """Add a 3D timber bar spanning horizontally from p0=(x0,y0) to p1=(x1,y1), Z in [z0, z1]."""
    dx = p1[0] - p0[0]
    dy = p1[1] - p0[1]
    length = math.hypot(dx, dy)
    if length < 1e-5 or abs(z1 - z0) < 1e-5:
        return
    # Unit normal perpendicular to span in XY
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


def build_key_fret_strip(bm, uv_layer, a_xy, b_xy, z_bot, z_top, thickness, uv_rect, add_brackets=True):
    """
    Build crisp 3D interlocking Chinese 回字纹 (key-fret) openwork strip between pillars a_xy and b_xy.
    Optionally adds traditional stepped 雀替 corner brackets at both ends!
    """
    ax, ay = a_xy
    bx, by = b_xy
    span = math.hypot(bx - ax, by - ay)
    if span < 0.03:
        return
    ux = (bx - ax) / span
    uy = (by - ay) / span

    # Trim slightly inside pillar edges so bars embed cleanly into the timber columns
    inset = 0.006
    t_start = inset
    t_end = span - inset
    usable = t_end - t_start
    if usable < 0.015:
        return

    def pt(s):
        return (ax + ux * s, ay + uy * s)

    h = z_top - z_bot
    bar = min(thickness, h * 0.16)

    # Top and bottom continuous frame rails
    add_oriented_box(bm, uv_layer, pt(t_start), pt(t_end), z_top - bar, z_top, thickness * 1.05, uv_rect)
    add_oriented_box(bm, uv_layer, pt(t_start), pt(t_end), z_bot, z_bot + bar, thickness * 1.05, uv_rect)

    # Repeating interlocking Chinese key-fret (回字纹) cells
    z_in0 = z_bot + bar * 0.85
    z_in1 = z_top - bar * 0.85
    z_mid = 0.5 * (z_in0 + z_in1)
    cell_w = max(0.016, h * 1.18)
    n_cells = max(2, int(round(usable / cell_w)))
    step = usable / n_cells

    for i in range(n_cells):
        s0 = t_start + i * step
        s1 = s0 + step
        sm = 0.5 * (s0 + s1)
        s_q1 = s0 + step * 0.26
        s_q3 = s0 + step * 0.74
        z_q1 = z_in0 + (z_in1 - z_in0) * 0.34
        z_q3 = z_in0 + (z_in1 - z_in0) * 0.66

        # Left vertical divider + alternating T/meander hooks (authentic 回/万 fret rhythm!)
        add_oriented_box(bm, uv_layer, pt(s0), pt(s0 + bar), z_in0, z_in1, thickness * 0.90, uv_rect)
        if i % 2 == 0:
            # Upper-left inward hook + lower-right inward hook + center bridge
            add_oriented_box(bm, uv_layer, pt(s0), pt(s_q3), z_q3 - bar * 0.5, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q3 - bar), pt(s_q3), z_q1, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s1), z_q1 - bar * 0.5, z_q1 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s_q1 + bar), z_q1 - bar * 0.5, z_mid + bar * 0.5, thickness * 0.88, uv_rect)
        else:
            # Mirrored meander cell for rich classical symmetry
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s1), z_q3 - bar * 0.5, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q1), pt(s_q1 + bar), z_q1, z_q3 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s0), pt(s_q3), z_q1 - bar * 0.5, z_q1 + bar * 0.5, thickness * 0.88, uv_rect)
            add_oriented_box(bm, uv_layer, pt(s_q3 - bar), pt(s_q3), z_q1 - bar * 0.5, z_mid + bar * 0.5, thickness * 0.88, uv_rect)
    # Right end cap stile
    add_oriented_box(bm, uv_layer, pt(t_end - bar), pt(t_end), z_in0, z_in1, thickness * 0.90, uv_rect)

    # Traditional stepped carved corner brackets (雀替) hugging both pillars beneath the fretwork
    if add_brackets:
        brk_w = min(0.024, usable * 0.16)
        brk_h = h * 0.52
        for end_side in (0, 1):
            if end_side == 0:
                b0, b1 = t_start, t_start + brk_w
                b0_low, b1_low = t_start, t_start + brk_w * 0.55
            else:
                b0, b1 = t_end - brk_w, t_end
                b0_low, b1_low = t_end - brk_w * 0.55, t_end
            # Outer stepped bracket frame
            add_oriented_box(bm, uv_layer, pt(b0), pt(b1), z_bot - brk_h * 0.48, z_bot + bar * 0.2, thickness * 0.85, uv_rect)
            add_oriented_box(bm, uv_layer, pt(b0_low), pt(b1_low), z_bot - brk_h, z_bot - brk_h * 0.42, thickness * 0.85, uv_rect)


def sample_image_pixel(px, w, h, u, v):
    ix = max(0, min(w - 1, int((u % 1.0) * w)))
    iy = max(0, min(h - 1, int((v % 1.0) * h)))
    idx = (iy * w + ix) * 4
    return px[idx], px[idx + 1], px[idx + 2]


def is_white_webbing_rgb(r, g, b):
    """Detect AI white/light-grey background webbing (distinct from dark weathered brown timber)."""
    mx = max(r, g, b)
    mn = min(r, g, b)
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    sat = (mx - mn) / max(mx, 1e-4)
    # Aged timber has lum ~0.18..0.44 with warm hue (r > b); background shreds are pale neutral grey/white!
    return (lum > 0.50 and sat < 0.16) or (lum > 0.62 and sat < 0.22)


def find_best_timber_uv_rect(bm, uv_layer, px, w, h, mw):
    """Locate a clean, rich aged-wood UV patch directly on one of the existing columns."""
    candidates = []
    for f in bm.faces:
        c = mw @ f.calc_center_median()
        if 0.185 <= c.z <= 0.225 and -0.57 <= c.x <= 0.04:
            uvs = [l[uv_layer].uv for l in f.loops]
            u_avg = sum(uv.x for uv in uvs) / len(uvs)
            v_avg = sum(uv.y for uv in uvs) / len(uvs)
            r, g, b = sample_image_pixel(px, w, h, u_avg, v_avg)
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            # Target authentic mid-dark weathered warm timber (matches pillars & beams!)
            if 0.14 < lum < 0.34 and r >= g >= b:
                score = abs(lum - 0.23) + abs((r - b) - 0.06)
                candidates.append((score, u_avg, v_avg))
    if candidates:
        candidates.sort(key=lambda t: t[0])
        _, u, v = candidates[0]
        pad = 0.008
        print(f"  Sampled clean aged-timber UV patch at ({u:.4f}, {v:.4f})")
        return (max(0.002, u - pad), max(0.002, v - pad), min(0.998, u + pad), min(0.998, v + pad))
    return (0.5, 0.5, 0.51, 0.51)


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC_GLB)

    obj = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
    obj.name = "HY_CorridorPavilion"
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    img = bpy.data.images.get("Image_0") or bpy.data.images[0]
    w, h = img.size[0], img.size[1]
    px = list(img.pixels[:])

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.faces.ensure_lookup_table()
    uv_layer = bm.loops.layers.uv.active
    mw = obj.matrix_world

    # 1. Sample clean aged-timber UV patch BEFORE editing
    timber_uv = find_best_timber_uv_rect(bm, uv_layer, px, w, h, mw)

    # 2. Surgical deletion of torn upper 挂落 shreds, pavilion lower white-patched fretwork,
    #    and white AI webbing trapped between bench slats!
    to_delete = []
    del_counts = {"cor_upper": 0, "pav_upper": 0, "pav_lower": 0, "slat_web": 0}

    for f in bm.faces:
        c = mw @ f.calc_center_median()
        x, y, z = c.x, c.y, c.z
        if near_any_pillar(x, y, pad=0.0175):
            continue

        # (A) Corridor upper 挂落 zone (between pillars, right below eave beam z=0.264)
        in_cor_x = -0.575 <= x <= 0.040
        on_cor_line = (abs(y - COR_FRONT_Y) < 0.024) or (abs(y - COR_BACK_Y) < 0.024) or (abs(x - COR_XS[0]) < 0.024 and COR_FRONT_Y <= y <= COR_BACK_Y)
        if in_cor_x and on_cor_line and 0.220 <= z <= 0.262:
            to_delete.append(f)
            del_counts["cor_upper"] += 1
            continue

        # (B) Pavilion upper 挂落 zone (all 4 sides under pavilion eave beam z=0.342)
        in_pav_x = (PAV_X0 - 0.020) <= x <= (PAV_X1 + 0.020)
        in_pav_y = (PAV_Y0 - 0.020) <= y <= (PAV_Y1 + 0.020)
        on_pav_perim = (
            (abs(y - PAV_Y0) < 0.026 and in_pav_x)
            or (abs(y - PAV_Y1) < 0.026 and in_pav_x)
            or (abs(x - PAV_X1) < 0.026 and in_pav_y)
            or (abs(x - PAV_X0) < 0.026 and in_pav_y)
        )
        if on_pav_perim and 0.285 <= z <= 0.341:
            to_delete.append(f)
            del_counts["pav_upper"] += 1
            continue

        # (C) Pavilion lower balustrade fretwork panel (Front, Right, Back — between deck z=0.124 & lower rail z=0.160)
        on_pav_low_rail = (
            (abs(y - PAV_Y0) < 0.032 and (PAV_X0 + 0.014) <= x <= (PAV_X1 - 0.014))
            or (abs(y - PAV_Y1) < 0.032 and (PAV_X0 + 0.014) <= x <= (PAV_X1 - 0.014))
            or (abs(x - PAV_X1) < 0.032 and (PAV_Y0 + 0.014) <= y <= (PAV_Y1 - 0.014))
        )
        if on_pav_low_rail and 0.126 <= z <= 0.158:
            to_delete.append(f)
            del_counts["pav_lower"] += 1
            continue

        # (D) Corridor bench backrest slats (back row all 4 bays + front bays 0 & 3) -> clean out AI webbing!
        on_cor_back_bench = abs(y - COR_BACK_Y) < 0.048 and -0.562 <= x <= 0.028
        on_cor_front_bench = abs(y - COR_FRONT_Y) < 0.048 and ((-0.562 <= x <= -0.414) or (-0.102 <= x <= 0.028))
        if (on_cor_back_bench or on_cor_front_bench) and 0.126 <= z <= 0.156:
            to_delete.append(f)
            del_counts["slat_web"] += 1
            continue

        # (E) Pavilion slanted backrest webbing cleanup by texture brightness
        if 0.164 <= z <= 0.205 and on_pav_perim:
            uvs = [l[uv_layer].uv for l in f.loops]
            u_avg = sum(uv.x for uv in uvs) / len(uvs)
            v_avg = sum(uv.y for uv in uvs) / len(uvs)
            r, g, b = sample_image_pixel(px, w, h, u_avg, v_avg)
            if is_white_webbing_rgb(r, g, b):
                to_delete.append(f)
                del_counts["slat_web"] += 1
                continue

    print(f"  Surgical cleanup deleted faces: {del_counts} (total={len(to_delete)})")
    bmesh.ops.delete(bm, geom=to_delete, context='FACES')

    # 3. Rebuild razor-sharp 3D Chinese 回字纹挂落 + 雀替 in every corridor & pavilion bay!
    # Corridor front & back bays (4 bays each, z = 0.236..0.262)
    for i in range(len(COR_XS) - 1):
        x0, x1 = COR_XS[i], COR_XS[i + 1]
        build_key_fret_strip(bm, uv_layer, (x0, COR_FRONT_Y), (x1, COR_FRONT_Y), 0.237, 0.262, 0.0046, timber_uv, add_brackets=True)
        build_key_fret_strip(bm, uv_layer, (x0, COR_BACK_Y), (x1, COR_BACK_Y), 0.237, 0.262, 0.0046, timber_uv, add_brackets=True)
    # Corridor left end bay
    build_key_fret_strip(bm, uv_layer, (COR_XS[0], COR_FRONT_Y), (COR_XS[0], COR_BACK_Y), 0.237, 0.262, 0.0046, timber_uv, add_brackets=True)

    # Pavilion upper 挂落 (Front, Back, Right 3 sub-bays, Left side above corridor roof!)
    build_key_fret_strip(bm, uv_layer, (PAV_X0, PAV_Y0), (PAV_X1, PAV_Y0), 0.312, 0.342, 0.0054, timber_uv, add_brackets=True)
    build_key_fret_strip(bm, uv_layer, (PAV_X0, PAV_Y1), (PAV_X1, PAV_Y1), 0.312, 0.342, 0.0054, timber_uv, add_brackets=True)
    # Right side of pavilion has 3 bays (PAV_Y0 -> -0.074 -> +0.096 -> PAV_Y1)
    pav_ry = [PAV_Y0, -0.0741, +0.0961, PAV_Y1]
    for i in range(len(pav_ry) - 1):
        build_key_fret_strip(bm, uv_layer, (PAV_X1, pav_ry[i]), (PAV_X1, pav_ry[i + 1]), 0.312, 0.342, 0.0054, timber_uv, add_brackets=True)
    # Left side of pavilion (above corridor ridge, spans PAV_Y0 -> PAV_Y1)
    build_key_fret_strip(bm, uv_layer, (PAV_X0, PAV_Y0), (PAV_X0, PAV_Y1), 0.312, 0.342, 0.0054, timber_uv, add_brackets=True)

    # Pavilion lower 回字纹 openwork balustrade panels (Front, Back, Right — z = 0.126..0.158)
    build_key_fret_strip(bm, uv_layer, (PAV_X0, PAV_Y0), (PAV_X1, PAV_Y0), 0.126, 0.158, 0.0058, timber_uv, add_brackets=False)
    build_key_fret_strip(bm, uv_layer, (PAV_X0, PAV_Y1), (PAV_X1, PAV_Y1), 0.126, 0.158, 0.0058, timber_uv, add_brackets=False)
    for i in range(len(pav_ry) - 1):
        build_key_fret_strip(bm, uv_layer, (PAV_X1, pav_ry[i]), (PAV_X1, pav_ry[i + 1]), 0.126, 0.158, 0.0058, timber_uv, add_brackets=False)

    # Corridor crisp vertical wooden spindles (美人靠靠背竖棂) replacing ragged AI webbing!
    def build_bench_spindles(x0, x1, y_line, outward_sign):
        usable_x0 = x0 + 0.011
        usable_x1 = x1 - 0.011
        # Crisp mid-bottom & top slim rails
        add_oriented_box(bm, uv_layer, (usable_x0, y_line + outward_sign * 0.006), (usable_x1, y_line + outward_sign * 0.006), 0.125, 0.130, 0.005, timber_uv)
        add_oriented_box(bm, uv_layer, (usable_x0, y_line + outward_sign * 0.015), (usable_x1, y_line + outward_sign * 0.015), 0.153, 0.159, 0.006, timber_uv)
        n_sp = max(6, int(round((usable_x1 - usable_x0) / 0.0135)))
        for k in range(n_sp + 1):
            sx = usable_x0 + (usable_x1 - usable_x0) * (k / n_sp)
            # Subtle graceful outward lean like authentic Suzhou 美人靠!
            y_mid = y_line + outward_sign * 0.0105
            add_oriented_box(bm, uv_layer, (sx - 0.0020, y_mid), (sx + 0.0020, y_mid), 0.127, 0.156, 0.0044, timber_uv)

    for i in range(len(COR_XS) - 1):
        build_bench_spindles(COR_XS[i], COR_XS[i + 1], COR_BACK_Y, +1.0)
    build_bench_spindles(COR_XS[0], COR_XS[1], COR_FRONT_Y, -1.0)
    build_bench_spindles(COR_XS[3], COR_XS[4], COR_FRONT_Y, -1.0)

    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()
    obj.data.update()

    # 4. Render BEFORE scaling? Better: normalize to real-world Suzhou meters (W = 14.8m) first!
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx = 0.5 * (min(xs) + max(xs))
    cy = 0.5 * (min(ys) + max(ys))
    min_z = min(zs)
    scale_f = 14.8 / max(max(xs) - min(xs), 1e-4)

    for v in obj.data.vertices:
        v.co.x = (v.co.x - cx) * scale_f
        v.co.y = (v.co.y - cy) * scale_f
        v.co.z = (v.co.z - min_z) * scale_f
    obj.data.update()
    bpy.context.view_layer.update()

    # 5. Downscale embedded textures cleanly (1024px baseColor/normal, 512px MR) for fast web load
    mr_images = set()
    for mat in bpy.data.materials:
        if mat.use_nodes:
            for node in mat.node_tree.nodes:
                if node.type == 'TEX_IMAGE' and node.image:
                    for out_sock in node.outputs:
                        for link in out_sock.links:
                            if 'rough' in link.to_socket.name.lower() or 'metal' in link.to_socket.name.lower() or link.to_node.type == 'SEPARATE_COLOR':
                                mr_images.add(node.image.name)
    for im in bpy.data.images:
        if im.size[0] == 0:
            continue
        tdim = 512 if im.name in mr_images else 1024
        if im.size[0] > tdim or im.size[1] > tdim:
            im.scale(tdim, tdim)
            im.pack()

    # 6. Export Draco-compressed WebP GLB
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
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
    print(f"  [OUT] {OUT_GLB} -> {os.path.getsize(OUT_GLB)/1024.0:.1f} KB (polys={len(obj.data.polygons)})")

    # 7. Render 2 crisp verification angles (exact match to user's screenshot + right 3/4)
    xs2 = [v.co.x for v in obj.data.vertices]
    ys2 = [v.co.y for v in obj.data.vertices]
    zs2 = [v.co.z for v in obj.data.vertices]
    center = Vector((0.5*(min(xs2)+max(xs2)), 0.5*(min(ys2)+max(ys2)), 0.5*(min(zs2)+max(zs2))))
    rad = max(max(xs2)-min(xs2), max(ys2)-min(ys2), max(zs2)-min(zs2)) * 0.5

    scene = bpy.context.scene
    scene.render.engine = 'BLENDER_EEVEE'
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 740
    scene.render.image_settings.file_format = 'PNG'
    world = bpy.data.worlds.new("W")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.14, 0.14, 0.14, 1.0)  # Dark studio bg like user's screenshot so any white flaw stands out!
        bg.inputs[1].default_value = 0.85

    sun_data = bpy.data.lights.new("Sun", type='SUN')
    sun_data.energy = 2.6
    sun = bpy.data.objects.new("Sun", sun_data)
    scene.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(40), 0, math.radians(-28))

    fill_data = bpy.data.lights.new("Fill", type='SUN')
    fill_data.energy = 1.1
    fill = bpy.data.objects.new("Fill", fill_data)
    scene.collection.objects.link(fill)
    fill.rotation_euler = (math.radians(55), 0, math.radians(150))

    cam_data = bpy.data.cameras.new("Cam")
    cam = bpy.data.objects.new("Cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam

    # Angle 1: Straight front elevation matching user's red-box screenshot!
    cam.location = center + Vector((0.0, -rad * 2.45, rad * 0.25))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = os.path.join(SCRATCH, "fixed_corridor_front.png")
    bpy.ops.render.render(write_still=True)

    # Angle 2: Matching user's bright 3/4 reference image angle!
    if bg:
        bg.inputs[0].default_value = (0.94, 0.94, 0.92, 1.0)
        bg.inputs[1].default_value = 1.2
    cam.location = center + Vector((-rad * 1.15, -rad * 1.95, rad * 0.55))
    cam.rotation_euler = (center - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = os.path.join(SCRATCH, "fixed_corridor_34.png")
    bpy.ops.render.render(write_still=True)
    print("CORRIDOR_FIX_COMPLETE")


if __name__ == "__main__":
    main()
