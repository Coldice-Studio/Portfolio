"""
Blender 5.3.1 Photorealistic Suzhou Museum Water Courtyard + Sculpted Lake Rockeries
====================================================================================
Eliminates the "plastic Lego block" look completely by combining:
  1. REAL 1024x1024 PBR Texture Sets (Albedo + Normal + Roughness WebP):
       - museum_stucco_{albedo,normal,rough}.webp : Subtle real trowel-plaster normal relief,
         organic architectural patina & micro-grain (ZERO flat plastic white!)
       - museum_granite_{albedo,normal,rough}.webp: True honed/flamed ashlar granite blocks with
         crisp recessed mortar-joint Normal maps & wet/dry Roughness variation!
  2. SCULPTED ORGANIC LAKE ROCKERIES ("湖上太湖石假山群"):
       - Multi-subdivided 3D-ridged-FBM displaced jagged limestone & sliced-mountain islets
         emerging directly from the lake water on left, right, and foreground flanks!
       - Baked vertex AO + vertical waterline moss gradient for deep sculptural realism!
  3. REFINED SUZHOU MUSEUM WATER PAVILION & GALLERY (absorbing I.M. Pei's soul organically):
       - Individual chamfered granite coping blocks around the octagonal water island
       - Slender double-tiered octagonal steel-and-glass water pavilion with warm cedar soffit
         and delicate bronze spire needle
       - Clean snow-white gallery wings with razor-thin charcoal granite trim, glowing hexagonal
         & diamond windows, and recessed architectural glass portals for Desktop & Mobile HUALAN web!
"""

import os
import math
import bpy
import bmesh
import numpy as np
from mathutils import Vector, Matrix

OUT_GLB = r"d:\作品集\portfolio-site\assets\models\suzhou-museum-hall.glb"
TEX_DIR = r"d:\作品集\portfolio-site\assets\textures\jiangnan"


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def generate_pbr_textures():
    """
    Generate real 1024x1024 tileable PBR Albedo + Normal + Roughness maps for:
      1) Fine architectural Suzhou Museum white stucco (trowel grain + subtle rain patina)
      2) Cut ashlar Suzhou granite / China Black stone slabs (recessed joints + flamed stone relief)
    """
    os.makedirs(TEX_DIR, exist_ok=True)
    rng = np.random.default_rng(20261217)
    size = 1024

    def save_webp(rgb, out_path, quality=82):
        h, w, _ = rgb.shape
        img = bpy.data.images.new("tmp_pbr", width=w, height=h, alpha=False)
        rgba = np.ones((h, w, 4), dtype=np.float32)
        rgba[:, :, :3] = np.clip(rgb, 0.0, 1.0)
        img.pixels.foreach_set(rgba.ravel())
        img.filepath_raw = out_path
        img.file_format = 'WEBP'
        bpy.context.scene.render.image_settings.file_format = 'WEBP'
        bpy.context.scene.render.image_settings.quality = quality
        img.save_render(out_path)
        bpy.data.images.remove(img)
        print(f"  [PBR-TEX] {os.path.basename(out_path):30s} -> {os.path.getsize(out_path)/1024.0:5.1f} KB")

    def periodic_noise(n, freq, seed_off=0):
        r = np.random.default_rng(901 + seed_off)
        g = r.random((freq, freq), dtype=np.float32)
        ys = np.linspace(0, freq, n, endpoint=False)
        xs = np.linspace(0, freq, n, endpoint=False)
        y0 = np.floor(ys).astype(np.int32)
        x0 = np.floor(xs).astype(np.int32)
        fy = (ys - y0).astype(np.float32)
        fx = (xs - x0).astype(np.float32)
        fy = fy * fy * (3.0 - 2.0 * fy)
        fx = fx * fx * (3.0 - 2.0 * fx)
        y1 = (y0 + 1) % freq
        x1 = (x0 + 1) % freq
        top = g[y0[:, None], x0[None, :]] * (1.0 - fx[None, :]) + g[y0[:, None], x1[None, :]] * fx[None, :]
        bot = g[y1[:, None], x0[None, :]] * (1.0 - fx[None, :]) + g[y1[:, None], x1[None, :]] * fx[None, :]
        return top * (1.0 - fy[:, None]) + bot * fy[:, None]

    def height_to_normal(h_map, strength=3.2):
        # Periodic finite differences -> crisp tangent-space normal map
        dx = (np.roll(h_map, -1, axis=1) - np.roll(h_map, 1, axis=1)) * 0.5 * strength
        dy = (np.roll(h_map, -1, axis=0) - np.roll(h_map, 1, axis=0)) * 0.5 * strength
        nx = -dx
        ny = -dy
        nz = np.ones_like(h_map)
        inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz + 1e-8)
        return np.stack([nx * inv_len * 0.5 + 0.5, ny * inv_len * 0.5 + 0.5, nz * inv_len * 0.5 + 0.5], axis=-1)

    # =========================================================================
    # SET A: Real Suzhou Museum Architectural White Stucco (Albedo + Normal + Rough)
    # =========================================================================
    n1 = periodic_noise(size, 6, 1)
    n2 = periodic_noise(size, 18, 2)
    n3 = periodic_noise(size, 56, 3)
    n4 = periodic_noise(size, 140, 4)
    # Subtle vertical rainy-climate mineral streaks (very gentle, museum-clean!)
    streaks = periodic_noise(size, 24, 5) * 0.5 + periodic_noise(size, 8, 6) * 0.5
    fine_grain = rng.normal(0.0, 0.016, size=(size, size)).astype(np.float32)

    stucco_h = n2 * 0.34 + n3 * 0.36 + n4 * 0.22 + fine_grain * 1.4
    stucco_norm = height_to_normal(stucco_h, strength=2.6)

    # Luminous off-white architectural gallery stucco with organic subtle mineral depth (NO flat plastic!)
    base_lum = 0.875 + (n1 - 0.5) * 0.055 + (n2 - 0.5) * 0.036 + (n3 - 0.5) * 0.025 - np.clip((streaks - 0.62) * 0.08, 0.0, 0.04) + fine_grain * 0.5
    stucco_albedo = np.stack([
        base_lum * 1.008,
        base_lum * 1.000,
        base_lum * 0.982
    ], axis=-1)
    stucco_rough = np.clip(0.84 + (n2 - 0.5) * 0.14 + (n3 - 0.5) * 0.10, 0.68, 0.96)
    stucco_rough_rgb = np.stack([stucco_rough, stucco_rough, stucco_rough], axis=-1)

    save_webp(stucco_albedo, os.path.join(TEX_DIR, "museum_stucco_albedo.webp"), 82)
    save_webp(stucco_norm,   os.path.join(TEX_DIR, "museum_stucco_normal.webp"), 80)
    save_webp(stucco_rough_rgb, os.path.join(TEX_DIR, "museum_stucco_rough.webp"), 78)

    # =========================================================================
    # SET B: Real Flamed Ashlar Suzhou Granite & China-Black Slabs (Albedo + Normal + Rough)
    # =========================================================================
    rows, cols = 10, 4
    yy = np.arange(size)[:, None]
    xx = np.arange(size)[None, :]
    rh = size / float(rows)
    cw = size / float(cols)

    rid = np.floor(yy / rh).astype(np.int32)
    xs = (xx + (rid % 2) * (cw * 0.5)) % size
    cid = np.floor(xs / cw).astype(np.int32)
    fy = (yy % rh) / rh
    fx = (xs % cw) / cw

    # Beveled ashlar stone groove profile (smooth recessed chamfer so normal map catches crisp real light!)
    edge_y = np.minimum(fy, 1.0 - fy)
    edge_x = np.minimum(fx, 1.0 - fx)
    groove_y = np.clip(edge_y / 0.038, 0.0, 1.0)
    groove_x = np.clip(edge_x / 0.016, 0.0, 1.0)
    slab_mask = np.minimum(groove_y, groove_x)

    slab_tone = rng.uniform(0.86, 1.14, size=(rows + 1, cols + 1)).astype(np.float32)[rid, cid]
    g1 = periodic_noise(size, 14, 21)
    g2 = periodic_noise(size, 44, 22)
    g3 = periodic_noise(size, 128, 23)
    speckle = rng.normal(0.0, 0.032, size=(size, size)).astype(np.float32)

    granite_h = slab_mask * (0.68 + g2 * 0.18 + g3 * 0.14 + speckle * 0.8)
    granite_norm = height_to_normal(granite_h, strength=5.2)

    # Neutral-grey high-detail granite albedo (tinted per-material into China Black vs Light Suzhou Granite!)
    g_val = (0.56 + (g1 - 0.5) * 0.09 + (g2 - 0.5) * 0.07 + speckle * 0.7) * slab_tone
    g_val = g_val * (0.46 + 0.54 * slab_mask)
    granite_albedo = np.stack([g_val * 0.98, g_val * 0.995, g_val * 1.015], axis=-1)

    # Rain-damp granite: smooth honed slab tops (roughness ~0.46-0.68), rough dark mortar joints (~0.92)
    g_rough = np.clip(0.92 - slab_mask * (0.34 - (g1 - 0.5) * 0.18 - (g2 - 0.5) * 0.10), 0.36, 0.96)
    granite_rough_rgb = np.stack([g_rough, g_rough, g_rough], axis=-1)

    save_webp(granite_albedo, os.path.join(TEX_DIR, "museum_granite_albedo.webp"), 82)
    save_webp(granite_norm,   os.path.join(TEX_DIR, "museum_granite_normal.webp"), 80)
    save_webp(granite_rough_rgb, os.path.join(TEX_DIR, "museum_granite_rough.webp"), 78)


def make_slot_material(name, base_rgba, rough=0.85, metal=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = base_rgba
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metal
    return mat


def hash3(x, y, z):
    v = math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
    return v - math.floor(v)


def smooth_noise3(x, y, z):
    ix, iy, iz = math.floor(x), math.floor(y), math.floor(z)
    fx, fy, fz = x - ix, y - iy, z - iz
    ux = fx * fx * (3.0 - 2.0 * fx)
    uy = fy * fy * (3.0 - 2.0 * fy)
    uz = fz * fz * (3.0 - 2.0 * fz)
    c000 = hash3(ix,     iy,     iz)
    c100 = hash3(ix + 1, iy,     iz)
    c010 = hash3(ix,     iy + 1, iz)
    c110 = hash3(ix + 1, iy + 1, iz)
    c001 = hash3(ix,     iy,     iz + 1)
    c101 = hash3(ix + 1, iy,     iz + 1)
    c011 = hash3(ix,     iy + 1, iz + 1)
    c111 = hash3(ix + 1, iy + 1, iz + 1)
    x00 = c000 + (c100 - c000) * ux
    x10 = c010 + (c110 - c010) * ux
    x01 = c001 + (c101 - c001) * ux
    x11 = c011 + (c111 - c011) * ux
    y0 = x00 + (x10 - x00) * uy
    y1 = x01 + (x11 - x01) * uy
    return y0 + (y1 - y0) * uz


def fbm_rock(x, y, z):
    v = 0.0
    a = 0.55
    f = 1.0
    for _ in range(3):
        n = smooth_noise3(x * f, y * f, z * f)
        # Ridged rock crag fold (creates authentic Taihu limestone crevices & layered shelves!)
        v += a * (1.0 - abs(n * 2.0 - 1.0))
        f *= 2.05
        a *= 0.48
    return v


class SuzhouMuseumLakeBuilder:
    def __init__(self):
        self.slots = {
            "Mat_MuseumWhite": bmesh.new(),  # Real PBR textured Suzhou Museum white stucco
            "Mat_ChinaBlack":  bmesh.new(),  # Real PBR dark China-Black granite trim & gunmetal steel
            "Mat_MuseumCedar": bmesh.new(),  # Warm honey-cedar slatted soffit & louvers
            "Mat_Bluestone":   bmesh.new(),  # Real PBR light-grey cut granite octagonal island & zigzag bridge
            "Mat_LakeRock":    bmesh.new(),  # Sculpted organic 3D-displaced Taihu lake rockeries ("湖上假山")
            "Mat_GlassRoof":   bmesh.new(),  # Genuine translucent frosted-glass double octagonal roof
            "Mat_WarmGlow":    bmesh.new(),  # Soft warm dusk interior glow inside hexagonal & diamond windows
        }

    def add_box(self, slot, cx, cy, cz, sx, sy, sz, rot_x=0.0, rot_y=0.0, rot_z=0.0, bevel=0.0):
        bm = self.slots[slot]
        mat = (
            Matrix.Translation((cx, cy, cz))
            @ Matrix.Rotation(rot_z, 4, 'Z')
            @ Matrix.Rotation(rot_y, 4, 'Y')
            @ Matrix.Rotation(rot_x, 4, 'X')
            @ Matrix.Diagonal((sx, sy, sz, 1.0))
        )
        res = bmesh.ops.create_cube(bm, size=1.0, matrix=mat)
        if bevel > 0.0:
            verts = res["verts"]
            edges = list({e for v in verts for e in v.link_edges})
            bmesh.ops.bevel(
                bm, geom=edges, offset=bevel, offset_type='OFFSET',
                segments=1, profile=0.5, affect='EDGES', clamp_overlap=True
            )

    def add_cyl(self, slot, cx, cy, cz, r1, r2, h, segs=12, rot_x=0.0, rot_y=0.0, rot_z=0.0):
        bm = self.slots[slot]
        mat = (
            Matrix.Translation((cx, cy, cz))
            @ Matrix.Rotation(rot_z, 4, 'Z')
            @ Matrix.Rotation(rot_y, 4, 'Y')
            @ Matrix.Rotation(rot_x, 4, 'X')
        )
        bmesh.ops.create_cone(
            bm, cap_ends=True, cap_tris=False, segments=segs,
            radius1=r1, radius2=r2, depth=h, matrix=mat
        )

    def add_strut(self, slot, p0, p1, radius=0.045, segs=6):
        v0 = Vector(p0)
        v1 = Vector(p1)
        diff = v1 - v0
        length = diff.length
        if length < 1e-4:
            return
        mid = (v0 + v1) * 0.5
        quat = Vector((0, 0, 1)).rotation_difference(diff.normalized())
        mat = Matrix.Translation(mid) @ quat.to_matrix().to_4x4()
        bmesh.ops.create_cone(
            self.slots[slot], cap_ends=True, cap_tris=False, segments=segs,
            radius1=radius, radius2=radius, depth=length, matrix=mat
        )

    def add_sculpted_taihu_rock(self, cx, cy, cz, rx, ry, rz, yaw=0.0, seed=1.0, subdivs=2, lean_x=0.0):
        """
        Sculpts an authentic jagged, stratified Taihu Lake Limestone rock peak ("太湖石/片石假山")
        rising organically out of the lake water (ZERO boxy Lego feel!).
        """
        bm = self.slots["Mat_LakeRock"]
        res = bmesh.ops.create_icosphere(bm, subdivisions=subdivs, radius=1.0)
        rot_m = Matrix.Rotation(yaw, 4, 'Z')
        for v in res["verts"]:
            p = v.co.copy()
            # Slightly flatten underside so rocks anchor solidly below water surface
            if p.z < -0.35:
                p.z = -0.35 + (p.z + 0.35) * 0.45
            # Classic scholar-rock tapering & dramatic overhanging crag shoulders
            taper = 1.0 - max(0.0, p.z) * 0.28 + math.sin(p.z * 3.2 + seed) * 0.16
            n_val = fbm_rock(p.x * 1.45 + seed * 3.1, p.y * 1.45 - seed * 2.3, p.z * 2.1 + seed)
            # Horizontal limestone sedimentary strata notches
            strata = math.sin(p.z * 7.5 + n_val * 3.4) * 0.08
            disp = 0.72 + n_val * 0.54 + strata

            lx = (p.x * taper * disp + max(0.0, p.z) * lean_x) * rx
            ly = (p.y * taper * disp) * ry
            lz = (p.z * (0.85 + n_val * 0.34)) * rz
            wp = rot_m @ Vector((lx, ly, lz)) + Vector((cx, cy, cz))
            v.co = wp

    def add_octagonal_glass_tier(self, cx, cy, z_eave, r_outer, z_top, r_top, add_cedar_soffit=False):
        bm_g = self.slots["Mat_GlassRoof"]
        bm_c = self.slots["Mat_MuseumCedar"]
        n = 8
        rot_off = math.pi / 8.0

        outer_pts = []
        top_pts = []
        for i in range(n):
            a = rot_off + (i / float(n)) * math.pi * 2.0
            outer_pts.append(Vector((cx + math.cos(a) * r_outer, cy + math.sin(a) * r_outer, z_eave)))
            top_pts.append(Vector((cx + math.cos(a) * r_top, cy + math.sin(a) * r_top, z_top)))

        for i in range(n):
            ni = (i + 1) % n
            p0, p1 = outer_pts[i], outer_pts[ni]
            q0, q1 = top_pts[i], top_pts[ni]

            if r_top > 0.05:
                v0 = bm_g.verts.new(p0)
                v1 = bm_g.verts.new(p1)
                v2 = bm_g.verts.new(q1)
                v3 = bm_g.verts.new(q0)
                bm_g.faces.new((v0, v1, v2, v3))
            else:
                v0 = bm_g.verts.new(p0)
                v1 = bm_g.verts.new(p1)
                va = bm_g.verts.new(Vector((cx, cy, z_top)))
                bm_g.faces.new((v0, v1, va))

            if add_cedar_soffit:
                # Iconic I.M. Pei warm honey-cedar slatted louver ribs underneath the octagonal glass roof!
                n_slats = 4 if r_top > 0.05 else 3
                for si in range(n_slats):
                    t_s = (si + 0.5) / float(n_slats)
                    inset = Vector((0, 0, -0.09))
                    a0 = p0.lerp(q0, max(0.08, t_s - 0.07)) + inset
                    a1 = p1.lerp(q1, max(0.08, t_s - 0.07)) + inset
                    b0 = p0.lerp(q0, min(0.94, t_s + 0.07)) + inset
                    b1 = p1.lerp(q1, min(0.94, t_s + 0.07)) + inset
                    self.add_strut("Mat_MuseumCedar", (a0 + b0) * 0.5, (a1 + b1) * 0.5, radius=0.042, segs=6)

            self.add_strut("Mat_ChinaBlack", p0, p1, radius=0.055, segs=6)
            self.add_strut("Mat_ChinaBlack", p0, q0, radius=0.048, segs=6)
            pm = (p0 + p1) * 0.5
            qm = (q0 + q1) * 0.5
            self.add_strut("Mat_ChinaBlack", pm, qm, radius=0.026, segs=6)
            self.add_strut("Mat_ChinaBlack", p0.lerp(q0, 0.45), p1.lerp(q1, 0.45), radius=0.022, segs=6)
            if r_top > 0.05:
                self.add_strut("Mat_ChinaBlack", q0, q1, radius=0.045, segs=6)

    def add_hex_window(self, cx, front_y, cz, r=0.58):
        bm_w = self.slots["Mat_WarmGlow"]
        pts = []
        for i in range(6):
            a = (i / 6.0) * math.pi * 2.0 + math.pi / 6.0
            pts.append(Vector((cx + math.cos(a) * r, front_y, cz + math.sin(a) * r)))
        gv = [bm_w.verts.new(Vector((p.x, front_y - 0.03, p.z))) for p in pts]
        bm_w.faces.new(gv)
        for i in range(6):
            ni = (i + 1) % 6
            self.add_strut("Mat_ChinaBlack", pts[i] + Vector((0, -0.05, 0)), pts[ni] + Vector((0, -0.05, 0)), radius=0.042, segs=6)

    def add_diamond_window(self, cx, front_y, cz, r=0.38):
        bm_w = self.slots["Mat_WarmGlow"]
        pts = [
            Vector((cx, front_y, cz + r)),
            Vector((cx + r, front_y, cz)),
            Vector((cx, front_y, cz - r)),
            Vector((cx - r, front_y, cz)),
        ]
        gv = [bm_w.verts.new(Vector((p.x, front_y - 0.03, p.z))) for p in pts]
        bm_w.faces.new(gv)
        for i in range(4):
            ni = (i + 1) % 4
            self.add_strut("Mat_ChinaBlack", pts[i] + Vector((0, -0.05, 0)), pts[ni] + Vector((0, -0.05, 0)), radius=0.036, segs=6)

    def add_white_wall_with_thin_lines(self, cx, cy, cz, sx, sy, sz, left_line=True, right_line=True):
        self.add_box("Mat_MuseumWhite", cx, cy, cz, sx, sy, sz, bevel=0.02)
        self.add_box("Mat_ChinaBlack", cx, cy, cz + sz * 0.5 + 0.06, sx + 0.14, sy + 0.12, 0.12, bevel=0.01)
        self.add_box("Mat_ChinaBlack", cx, cy, cz - sz * 0.5 + 0.16, sx + 0.06, sy + 0.06, 0.32)
        if left_line:
            self.add_box("Mat_ChinaBlack", cx - sx * 0.5, cy, cz, 0.11, sy + 0.06, sz + 0.06)
        if right_line:
            self.add_box("Mat_ChinaBlack", cx + sx * 0.5, cy, cz, 0.11, sy + 0.06, sz + 0.06)

    def add_pitched_gable_wall(self, cx, cy, z_base, w, depth, wall_h, ridge_h):
        bm_w = self.slots["Mat_MuseumWhite"]
        hw = w * 0.5
        hd = depth * 0.5
        self.add_white_wall_with_thin_lines(cx, cy, z_base + wall_h * 0.5, w, depth, wall_h)
        f0 = bm_w.verts.new((cx - hw, cy - hd, z_base + wall_h))
        f1 = bm_w.verts.new((cx + hw, cy - hd, z_base + wall_h))
        f2 = bm_w.verts.new((cx,      cy - hd, z_base + wall_h + ridge_h))
        b0 = bm_w.verts.new((cx - hw, cy + hd, z_base + wall_h))
        b1 = bm_w.verts.new((cx + hw, cy + hd, z_base + wall_h))
        b2 = bm_w.verts.new((cx,      cy + hd, z_base + wall_h + ridge_h))
        bm_w.faces.new((f0, f1, f2))
        bm_w.faces.new((b1, b0, b2))
        bm_w.faces.new((f0, f2, b2, b0))
        bm_w.faces.new((f1, b1, b2, f2))

        slope_len = math.hypot(hw + 0.24, ridge_h)
        ang = math.atan2(ridge_h, hw)
        self.add_box("Mat_ChinaBlack", cx - hw * 0.5 - 0.05, cy, z_base + wall_h + ridge_h * 0.5 + 0.05, slope_len, depth + 0.38, 0.14, rot_y=-ang, bevel=0.015)
        self.add_box("Mat_ChinaBlack", cx + hw * 0.5 + 0.05, cy, z_base + wall_h + ridge_h * 0.5 + 0.05, slope_len, depth + 0.38, 0.14, rot_y= ang, bevel=0.015)

    def build_all(self):
        # =====================================================================
        # 1. OCTAGONAL WATER PAVILION ON THE RIGHT (authentic I.M. Pei asymmetric layout!)
        #    Placed at pav_x = +7.15, pav_y = -2.25 over open shimmering lake water —
        #    ZERO occlusion of the Desktop (X=-2.10) & Mobile (X=-7.45) demo portals!
        # =====================================================================
        pav_x, pav_y = 7.15, -2.25
        rot_off = math.pi / 8.0

        # Stepped chamfered cut-granite octagonal island plinth (waterline Z=0 .. deck top Z=1.36m)
        self.add_cyl("Mat_Bluestone",  pav_x, pav_y, 0.42, 4.18, 4.18, 1.80, segs=8, rot_z=rot_off)
        self.add_cyl("Mat_Bluestone",  pav_x, pav_y, 1.38, 4.38, 4.32, 0.18, segs=8, rot_z=rot_off)
        self.add_cyl("Mat_ChinaBlack", pav_x, pav_y, 0.04, 4.26, 4.26, 0.36, segs=8, rot_z=rot_off)
        self.add_cyl("Mat_ChinaBlack", pav_x, pav_y, 1.26, 4.28, 4.28, 0.09, segs=8, rot_z=rot_off)

        # Poetic I.M. Pei zigzag honed-granite stepping bridge connecting center terrace -> right pavilion!
        self.add_box("Mat_Bluestone",  1.65,  1.55, 1.28, 3.80, 1.75, 0.22, bevel=0.025)
        self.add_box("Mat_ChinaBlack", 1.65,  1.55, 1.15, 3.86, 1.80, 0.08)
        self.add_box("Mat_Bluestone",  3.35, -0.45, 1.26, 1.95, 3.60, 0.22, bevel=0.025)
        self.add_box("Mat_ChinaBlack", 3.35, -0.45, 1.13, 2.00, 3.66, 0.08)
        self.add_box("Mat_Bluestone",  4.85, -2.10, 1.28, 2.35, 1.65, 0.22, bevel=0.025)
        self.add_box("Mat_ChinaBlack", 4.85, -2.10, 1.15, 2.40, 1.70, 0.08)
        # Rear granite bridge linking right wing to right glass pavilion
        self.add_box("Mat_Bluestone",  7.15,  1.95, 1.28, 2.20, 2.40, 0.22, bevel=0.025)
        self.add_box("Mat_ChinaBlack", 7.15,  1.95, 1.15, 2.26, 2.46, 0.08)
        # Low reflection-pool waterside viewing apron across front of main gallery
        self.add_box("Mat_Bluestone", -2.20,  2.10, 1.26, 11.4, 1.65, 0.24, bevel=0.025)
        self.add_box("Mat_ChinaBlack",-2.20,  2.10, 1.12, 11.5, 1.72, 0.08)

        # Low dark-wood & granite octagonal perimeter bench railing (open at west & north bridge entries)
        r_bench = 3.42
        for i in range(8):
            if i in (1, 2, 3, 4):
                continue
            a0 = rot_off + (i / 8.0) * math.pi * 2.0
            a1 = rot_off + ((i + 1) / 8.0) * math.pi * 2.0
            p0 = Vector((pav_x + math.cos(a0) * r_bench, pav_y + math.sin(a0) * r_bench, 1.84))
            p1 = Vector((pav_x + math.cos(a1) * r_bench, pav_y + math.sin(a1) * r_bench, 1.84))
            self.add_strut("Mat_MuseumCedar", p0, p1, radius=0.075, segs=6)
            self.add_strut("Mat_ChinaBlack", p0 + Vector((0, 0, 0.40)), p1 + Vector((0, 0, 0.40)), radius=0.05, segs=6)
            self.add_strut("Mat_ChinaBlack", p0 - Vector((0, 0, 0.38)), p0 + Vector((0, 0, 0.40)), radius=0.045, segs=6)

        # 8 Slender Gunmetal Columns + granite drum plinths + delicate warm cedar ring beam
        r_col = 3.60
        z_eave1 = 4.18
        col_top_pts = []
        for i in range(8):
            a = rot_off + (i / 8.0) * math.pi * 2.0
            cx = pav_x + math.cos(a) * r_col
            cy = pav_y + math.sin(a) * r_col
            self.add_cyl("Mat_ChinaBlack", cx, cy, (1.44 + z_eave1) * 0.5, 0.08, 0.08, z_eave1 - 1.44, segs=10)
            self.add_cyl("Mat_Bluestone",  cx, cy, 1.54, 0.16, 0.14, 0.22, segs=8)
            self.add_cyl("Mat_ChinaBlack", cx, cy, z_eave1 - 0.08, 0.13, 0.13, 0.12, segs=8)
            col_top_pts.append(Vector((cx, cy, z_eave1 - 0.06)))
        for i in range(8):
            ni = (i + 1) % 8
            self.add_strut("Mat_ChinaBlack", col_top_pts[i], col_top_pts[ni], radius=0.065, segs=6)
            self.add_strut("Mat_MuseumCedar", col_top_pts[i] + Vector((0, 0, -0.10)), col_top_pts[ni] + Vector((0, 0, -0.10)), radius=0.038, segs=6)

        # Double-tiered translucent low-iron glass octagonal roof + warm honey-cedar louvered soffits + clerestory glass + spire
        self.add_octagonal_glass_tier(pav_x, pav_y, z_eave=4.18, r_outer=4.95, z_top=6.35, r_top=1.92, add_cedar_soffit=True)
        # Octagonal glowing clerestory glass lantern drum between tier 1 & tier 2
        bm_g = self.slots["Mat_GlassRoof"]
        for i in range(8):
            ni = (i + 1) % 8
            a0 = rot_off + (i / 8.0) * math.pi * 2.0
            a1 = rot_off + (ni / 8.0) * math.pi * 2.0
            p_lo0 = Vector((pav_x + math.cos(a0) * 1.88, pav_y + math.sin(a0) * 1.88, 6.30))
            p_lo1 = Vector((pav_x + math.cos(a1) * 1.88, pav_y + math.sin(a1) * 1.88, 6.30))
            p_hi0 = Vector((pav_x + math.cos(a0) * 1.98, pav_y + math.sin(a0) * 1.98, 7.05))
            p_hi1 = Vector((pav_x + math.cos(a1) * 1.98, pav_y + math.sin(a1) * 1.98, 7.05))
            self.add_strut("Mat_ChinaBlack", p_lo0, p_hi0, radius=0.042, segs=6)
            bm_g.faces.new((bm_g.verts.new(p_lo0), bm_g.verts.new(p_lo1), bm_g.verts.new(p_hi1), bm_g.verts.new(p_hi0)))
        self.add_octagonal_glass_tier(pav_x, pav_y, z_eave=6.98, r_outer=3.08, z_top=8.95, r_top=0.0, add_cedar_soffit=True)
        self.add_cyl("Mat_ChinaBlack", pav_x, pav_y, 9.12, 0.14, 0.14, 0.22, segs=10)
        self.add_cyl("Mat_ChinaBlack", pav_x, pav_y, 10.10, 0.028, 0.008, 1.95, segs=8)

        # =====================================================================
        # 2. REAR SUZHOU MUSEUM WHITE GALLERY WINGS (PBR Stucco + Rain-Slick China-Black Trim!)
        #    - Center-Left Main Hall (X = -2.10): Desktop Website glass portal (100% OPEN across pond!)
        #    - Left Wing (X = -7.65): Mobile Website tall glass portal (side-by-side with Desktop!)
        #    - Right Wing (X = +6.50): Serene stepped white gallery backdrop behind Right Glass Pavilion!
        # =====================================================================
        self.add_box("Mat_Bluestone",  0.0, 5.65, 0.72, 23.2, 6.2, 1.56, bevel=0.025)
        self.add_box("Mat_ChinaBlack", 0.0, 5.65, 0.05, 22.8, 5.8, 0.35)

        # Center-Left Main Hall framing Desktop Website glass portal (X=[-4.25..+0.05], center -2.10, Z=[2.05..4.55], Y=3.34)
        cx_m = -2.10
        self.add_white_wall_with_thin_lines(cx_m - 3.05, 3.45, 3.85, 1.48, 0.48, 4.70)
        self.add_white_wall_with_thin_lines(cx_m + 3.05, 3.45, 3.85, 1.48, 0.48, 4.70)
        self.add_white_wall_with_thin_lines(cx_m,        3.45, 5.45, 4.66, 0.48, 1.50, left_line=False, right_line=False)
        self.add_white_wall_with_thin_lines(cx_m,        7.65, 3.85, 7.65, 0.42, 4.70)
        self.add_white_wall_with_thin_lines(cx_m - 3.75, 5.55, 3.85, 0.38, 4.20, 4.70)
        self.add_white_wall_with_thin_lines(cx_m + 3.75, 5.55, 3.85, 0.38, 4.20, 4.70)
        # Sleek overhanging China-Black canopy with warm recessed cedar soffit above Desktop portal!
        self.add_box("Mat_ChinaBlack",  cx_m,        3.12, 4.72, 4.92, 0.92, 0.14, bevel=0.015)
        self.add_box("Mat_MuseumCedar", cx_m,        3.14, 4.63, 4.72, 0.78, 0.05)
        self.add_box("Mat_ChinaBlack",  cx_m,        3.42, 1.62, 4.60, 0.56, 0.24)
        self.add_box("Mat_ChinaBlack",  cx_m - 2.22, 3.34, 3.30, 0.10, 0.34, 2.72)
        self.add_box("Mat_ChinaBlack",  cx_m + 2.22, 3.34, 3.30, 0.10, 0.34, 2.72)

        self.add_pitched_gable_wall(cx_m, 5.55, 1.50, w=7.65, depth=4.40, wall_h=4.70, ridge_h=2.45)
        self.add_white_wall_with_thin_lines(cx_m, 6.25, 8.75, 4.10, 3.20, 3.45)
        self.add_diamond_window(cx_m, 4.64, 9.25, r=0.42)

        # Left Wing framing Mobile Website tall portal (X = -7.65, Z = [2.05..4.47]) + Far-Left Hexagonal Window
        cx_l = -7.65
        self.add_white_wall_with_thin_lines(-6.35, 3.65, 3.65, 1.15, 0.44, 4.30)
        self.add_white_wall_with_thin_lines(-9.85, 3.65, 3.65, 2.90, 0.44, 4.30)
        self.add_white_wall_with_thin_lines(cx_l,  3.65, 5.18, 1.72, 0.44, 1.24, left_line=False, right_line=False)
        self.add_white_wall_with_thin_lines(-8.55, 7.45, 3.65, 5.60, 0.40, 4.30)
        self.add_white_wall_with_thin_lines(-11.30,5.55, 3.65, 0.36, 3.90, 4.30)
        self.add_pitched_gable_wall(-8.55, 5.55, 1.50, w=5.60, depth=4.00, wall_h=4.30, ridge_h=1.75)
        self.add_box("Mat_ChinaBlack",  cx_l,        3.32, 4.62, 1.98, 0.78, 0.12, bevel=0.015)
        self.add_box("Mat_MuseumCedar", cx_l,        3.34, 4.54, 1.82, 0.64, 0.04)
        self.add_box("Mat_ChinaBlack",  cx_l,        3.62, 1.66, 1.72, 0.52, 0.22)
        self.add_box("Mat_ChinaBlack",  cx_l - 0.80, 3.55, 3.26, 0.09, 0.30, 2.62)
        self.add_box("Mat_ChinaBlack",  cx_l + 0.80, 3.55, 3.26, 0.09, 0.30, 2.62)
        self.add_hex_window(-9.95, 3.42, 3.30, r=0.60)

        # Right Wing: Serene stepped white-stucco gallery canvas ("以壁为纸") framing the Right Glass Pavilion!
        self.add_pitched_gable_wall(4.65, 5.35, 1.50, w=5.90, depth=4.20, wall_h=4.20, ridge_h=1.85)
        self.add_hex_window(4.10, 3.24, 3.95, r=0.56)
        self.add_white_wall_with_thin_lines(9.40, 5.45, 3.65, 3.90, 4.00, 4.30)
        self.add_hex_window(9.45, 3.44, 3.65, r=0.62)

        # =====================================================================
        # 3. SCULPTED ORGANIC TAIHU LAKE ROCKERIES ("片石假山" — framed strictly on outer flanks!)
        # =====================================================================
        # (A) Far-Left Sculptural Taihu Rockery Islet (clear of Mobile portal at X=-7.65!)
        self.add_sculpted_taihu_rock(-11.4, -1.6, 0.65, rx=2.20, ry=1.75, rz=1.55, yaw= 0.35, seed=1.1, subdivs=2)
        self.add_sculpted_taihu_rock(-10.8, -0.6, 1.35, rx=1.25, ry=1.05, rz=2.25, yaw=-0.22, seed=2.4, subdivs=2, lean_x=0.14)
        self.add_sculpted_taihu_rock(-12.4, -2.9, 0.28, rx=1.45, ry=1.15, rz=0.88, yaw=-0.45, seed=5.5, subdivs=2)

        # (B) Low Foreground Water-Emerging Scholar Stones flanking the calm mirror pond (never block demos!)
        self.add_sculpted_taihu_rock(-8.8, -5.8, 0.16, rx=1.35, ry=1.05, rz=0.78, yaw= 0.50, seed=9.4, subdivs=2)
        self.add_sculpted_taihu_rock(-6.2, -7.2, 0.12, rx=1.25, ry=0.95, rz=0.68, yaw=-0.30, seed=10.1, subdivs=2)
        self.add_sculpted_taihu_rock( 1.4, -6.8, 0.16, rx=1.40, ry=1.05, rz=0.76, yaw=-0.25, seed=11.3, subdivs=2)

        # (C) Far-Right Rockery Cluster tucked gracefully beside the Right Glass Pavilion!
        self.add_sculpted_taihu_rock(11.8, -1.2, 0.45, rx=1.65, ry=1.35, rz=1.25, yaw=-0.30, seed=6.3, subdivs=2)
        self.add_sculpted_taihu_rock(11.4, -4.8, 0.25, rx=1.45, ry=1.15, rz=0.92, yaw= 0.25, seed=8.9, subdivs=2)

    def apply_uvs_and_ao(self, slot, bm):
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        bm.normal_update()

        uv_layer = bm.loops.layers.uv.verify()
        col_layer = bm.loops.layers.color.verify()
        uv_scale = 0.24 if slot in ("Mat_Bluestone", "Mat_LakeRock") else 0.36 if slot == "Mat_ChinaBlack" else 0.28

        for f in bm.faces:
            n = f.normal
            ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
            for loop in f.loops:
                co = loop.vert.co
                if az >= ax and az >= ay:
                    u, v = co.x * uv_scale, co.y * uv_scale
                elif ax >= ay:
                    u, v = co.y * uv_scale, co.z * uv_scale
                else:
                    u, v = co.x * uv_scale, co.z * uv_scale
                loop[uv_layer].uv = (u, v)

                if slot == "Mat_LakeRock":
                    # Realistic wet-moss dark waterline -> sculpted silver-charcoal crag -> deeper crevice AO!
                    wet = 0.56 + 0.44 * max(0.0, min(1.0, (co.z + 0.15) / 1.45))
                    top_shade = 0.88 + max(0.0, n.z) * 0.14 - max(0.0, -n.z) * 0.28
                    ao = max(0.38, min(1.0, wet * top_shade))
                    loop[col_layer] = (ao, ao, ao, 1.0)
                    continue

                ao = 0.96
                if co.z < 2.05:
                    ao *= 0.74 + 0.26 * max(0.0, min(1.0, (co.z - 0.3) / 1.75))
                if n.z < -0.30:
                    ao *= 0.66
                elif n.z > 0.45:
                    ao *= 1.03
                ao = max(0.50, min(1.0, ao))
                loop[col_layer] = (ao, ao, ao, 1.0)

    def export(self):
        mat_defs = {
            "Mat_MuseumWhite": (0.90, 0.89, 0.86, 1.0, 0.88, 0.0),
            "Mat_ChinaBlack":  (0.22, 0.24, 0.26, 1.0, 0.52, 0.18),
            "Mat_MuseumCedar": (0.72, 0.54, 0.34, 1.0, 0.65, 0.02),
            "Mat_Bluestone":   (0.62, 0.64, 0.62, 1.0, 0.74, 0.0),
            "Mat_LakeRock":    (0.50, 0.53, 0.51, 1.0, 0.84, 0.0),
            "Mat_GlassRoof":   (0.86, 0.88, 0.88, 0.38, 0.12, 0.15),
            "Mat_WarmGlow":    (0.92, 0.80, 0.58, 1.0, 0.40, 0.0),
        }
        objs = []
        total_tris = 0
        for slot, bm in self.slots.items():
            if len(bm.faces) == 0:
                bm.free()
                continue
            self.apply_uvs_and_ao(slot, bm)
            mesh = bpy.data.meshes.new(f"MuseumHall__{slot}")
            bm.to_mesh(mesh)
            bm.free()
            mesh.update()

            r, g, b, a, rough, metal = mat_defs[slot]
            mat = make_slot_material(slot, (r, g, b, a), rough=rough, metal=metal)
            mesh.materials.append(mat)

            obj = bpy.data.objects.new(f"MuseumHall__{slot}", mesh)
            bpy.context.collection.objects.link(obj)
            objs.append(obj)
            total_tris += len(mesh.polygons)
            print(f"  [PART] MuseumHall__{slot:16s} | tris = {len(mesh.polygons):5d}")

        bpy.ops.object.select_all(action='DESELECT')
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]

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
            export_draco_position_quantization=14,
            export_draco_normal_quantization=10,
            export_draco_texcoord_quantization=12,
        )
        kb = os.path.getsize(OUT_GLB) / 1024.0
        print(f"\n[DONE] Photorealistic Suzhou Museum + Lake Rockeries -> {OUT_GLB} | TOTAL tris = {total_tris} | size = {kb:.1f} KB")


def main():
    clear_scene()
    if not os.path.exists(os.path.join(TEX_DIR, "museum_stucco_albedo.webp")):
        generate_pbr_textures()
    clear_scene()
    builder = SuzhouMuseumLakeBuilder()
    builder.build_all()
    builder.export()


if __name__ == "__main__":
    main()
