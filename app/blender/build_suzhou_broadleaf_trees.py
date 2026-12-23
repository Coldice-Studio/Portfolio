"""
Build lush, full-crowned, 100% OPAQUE low-poly 3D Jiangnan Ancient Trees & Shrubs
(assets/models/suzhou-camphor-trees.glb) for Layer 3 of the 4-layer environment architecture:
  - Broadleaf_A: Billowing multi-lobe Jiangnan Camphor (香樟) with mossy gnarled trunk & 17-lobe bumpy volumetric crown
  - Broadleaf_B: Tall graceful Jiangnan Elm / Mist-Willow (古榆/烟柳) with asymmetric tiered 16-lobe volumetric crown
  - Shrub_A:     Lush 5-lobe bumpy courtyard/bank bush

Why opaque bumpy volumetric foliage clusters (ZERO alphaTest cards, ZERO COLOR_0 alpha=0 bug!):
  1. Guaranteed 100% lush & full from eye-level, oblique, AND top-down aerial drone views (NEVER turns into bare sticks or bald tops!)
  2. Zero GPU alpha-discard / transparent overdraw stall on mobile GPUs
  3. High-frequency bumpy irregular foliage lobes + dense painted rain-damp micro-leaf albedo + clean RGB radial crown AO
     deliver natural painterly photorealism (~55-80 KB Draco GLB total!).
"""
import math
import os
import random
import bpy
import bmesh
from mathutils import Vector

SITE_ROOT = r"d:\作品集\portfolio-site"
OUT_GLB = os.path.join(SITE_ROOT, "assets", "models", "suzhou-camphor-trees.glb")


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_bark_image(name="BroadleafBarkImg", size=256):
    img = bpy.data.images.new(name=name, width=size, height=size, alpha=False)
    px = [0.0] * (size * size * 4)
    rng = random.Random(20261224)
    g = 32
    grid = [[rng.random() for _ in range(g)] for _ in range(g)]

    def sample(u, v):
        x, y = (u % 1.0) * g, (v % 1.0) * g
        ix, iy = int(x), int(y)
        fx, fy = x - ix, y - iy
        fx = fx * fx * (3.0 - 2.0 * fx)
        fy = fy * fy * (3.0 - 2.0 * fy)
        a = grid[iy % g][ix % g]
        b = grid[iy % g][(ix + 1) % g]
        c = grid[(iy + 1) % g][ix % g]
        d = grid[(iy + 1) % g][(ix + 1) % g]
        return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy

    for y in range(size):
        v = y / float(size)
        for x in range(size):
            u = x / float(size)
            idx = (y * size + x) * 4
            n1 = sample(u * 4.0, v * 2.0)
            n2 = sample(u * 12.0 + 0.3, v * 5.0 + 0.1)
            n3 = sample(u * 24.0, v * 16.0)
            furrow = abs(math.sin((u * 16.0 + n1 * 1.8) * math.pi)) ** 0.6
            grain = furrow * 0.52 + n2 * 0.33 + n3 * 0.15
            moss = max(0.0, (0.45 - v) / 0.45) * (0.35 + 0.65 * n2)
            px[idx + 0] = max(0.0, min(1.0, 0.19 + grain * 0.14 - moss * 0.05))
            px[idx + 1] = max(0.0, min(1.0, 0.17 + grain * 0.12 + moss * 0.05))
            px[idx + 2] = max(0.0, min(1.0, 0.15 + grain * 0.10 - moss * 0.03))
            px[idx + 3] = 1.0
    img.pixels.foreach_set(px)
    img.pack()
    return img


def make_dense_canopy_leaf_image(name="BroadleafCanopyImg", size=256):
    """
    Seamless tileable opaque damp Jiangnan micro-leaf canopy texture:
    deep shadowed interior foliage cavity base overlaid with 1,500+ overlapping fine rain-damp
    camphor/elm leaves in deep mossy jade, olive-pine, and soft misty leaf-tip tones!
    """
    img = bpy.data.images.new(name=name, width=size, height=size, alpha=False)
    rng = random.Random(20261235)

    # Deep dark mossy foliage interior cavity (gives real depth between leaves!)
    buf_r = [0.068] * (size * size)
    buf_g = [0.105] * (size * size)
    buf_b = [0.072] * (size * size)

    def stamp_leaf_wrap(cx, cy, ang, length, width, c_base, c_tip):
        ca, sa = math.cos(ang), math.sin(ang)
        rad = int(math.ceil(max(length, width))) + 1
        icx, icy = int(cx), int(cy)
        for dy in range(-rad, rad + 1):
            py = (icy + dy) % size
            for dx in range(-rad, rad + 1):
                px_i = (icx + dx) % size
                lu = (dx * ca + dy * sa) / length
                lv = (-dx * sa + dy * ca) / width
                if abs(lu) > 1.0:
                    continue
                hw = math.sin(max(0.0, min(1.0, (lu + 1.0) * 0.5)) * math.pi) ** 0.72
                edge = hw - abs(lv)
                if edge > 0.0:
                    cov = min(1.0, edge * 4.0)
                    t = (lu + 1.0) * 0.5
                    r = c_base[0] * (1.0 - t) + c_tip[0] * t
                    g = c_base[1] * (1.0 - t) + c_tip[1] * t
                    b = c_base[2] * (1.0 - t) + c_tip[2] * t
                    idx = py * size + px_i
                    buf_r[idx] = buf_r[idx] * (1.0 - cov) + r * cov
                    buf_g[idx] = buf_g[idx] * (1.0 - cov) + g * cov
                    buf_b[idx] = buf_b[idx] * (1.0 - cov) + b * cov

    # 3 layered foliage strata: dark shadowed under-leaves -> rich mid-jade leaves -> misty sunlit crown tips
    strata = [
        (520, (5.5, 9.2), (0.078, 0.122, 0.082), (0.112, 0.165, 0.106)),
        (560, (4.8, 8.2), (0.116, 0.172, 0.112), (0.162, 0.222, 0.138)),
        (460, (4.2, 7.2), (0.155, 0.214, 0.136), (0.214, 0.275, 0.168)),
    ]
    for count, (lmin, lmax), cb0, ct0 in strata:
        for _ in range(count):
            cx = rng.random() * size
            cy = rng.random() * size
            ang = rng.random() * math.tau
            l_len = lmin + rng.random() * (lmax - lmin)
            l_wid = l_len * (0.44 + rng.random() * 0.20)
            jit = 0.84 + rng.random() * 0.30
            warm = (rng.random() - 0.5) * 0.025
            cb = (cb0[0] * jit + warm, cb0[1] * jit, cb0[2] * jit - warm * 0.5)
            ct = (ct0[0] * jit + warm, ct0[1] * jit, ct0[2] * jit - warm * 0.5)
            stamp_leaf_wrap(cx, cy, ang, l_len, l_wid, cb, ct)

    px = [0.0] * (size * size * 4)
    for i in range(size * size):
        px[i * 4 + 0] = max(0.0, min(1.0, buf_r[i]))
        px[i * 4 + 1] = max(0.0, min(1.0, buf_g[i]))
        px[i * 4 + 2] = max(0.0, min(1.0, buf_b[i]))
        px[i * 4 + 3] = 1.0
    img.pixels.foreach_set(px)
    img.pack()
    return img


def make_opaque_pbr_material(name, img, roughness=0.90):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    bsdf.inputs["Roughness"].default_value = roughness
    if "Metallic" in bsdf.inputs:
        bsdf.inputs["Metallic"].default_value = 0.0
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def add_tapered_tube(bm, uv_layer, points, radii, sides=6, cap_end=True):
    rings = []
    n_pts = len(points)
    v_acc = 0.0
    for i, p in enumerate(points):
        if i == 0:
            tang = (points[1] - points[0]).normalized()
        elif i == n_pts - 1:
            tang = (points[-1] - points[-2]).normalized()
        else:
            tang = (points[i + 1] - points[i - 1]).normalized()
        if i > 0:
            v_acc += (points[i] - points[i - 1]).length

        ref = Vector((1.0, 0.0, 0.0)) if abs(tang.dot(Vector((0.0, 0.0, 1.0)))) > 0.92 else Vector((0.0, 0.0, 1.0))
        side_x = tang.cross(ref).normalized()
        side_y = tang.cross(side_x).normalized()

        ring = []
        r = radii[i]
        for s in range(sides):
            ang = (s / float(sides)) * math.tau
            flare = 1.0 + (0.28 * abs(math.cos(ang * 2.5)) if i == 0 else 0.08 * math.sin(ang * 3.0 + i))
            off = (side_x * math.cos(ang) + side_y * math.sin(ang)) * (r * flare)
            ring.append(bm.verts.new(p + off))
        rings.append((ring, v_acc))

    for i in range(n_pts - 1):
        r0, v0 = rings[i]
        r1, v1 = rings[i + 1]
        for s in range(sides):
            sn = (s + 1) % sides
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
            u0 = s / float(sides)
            u1 = (s + 1) / float(sides)
            for loop, uv in zip(f.loops, [(u0, v0 * 0.4), (u1, v0 * 0.4), (u1, v1 * 0.4), (u0, v1 * 0.4)]):
                loop[uv_layer].uv = uv

    if cap_end and rings:
        tip_ring, v_end = rings[-1]
        tip_center = bm.verts.new(points[-1] + (points[-1] - points[-2]).normalized() * radii[-1] * 0.5)
        for s in range(sides):
            sn = (s + 1) % sides
            f = bm.faces.new((tip_ring[s], tip_ring[sn], tip_center))
            f.smooth = True
            for loop in f.loops:
                loop[uv_layer].uv = (0.5, v_end * 0.4)


def add_bumpy_foliage_lobe(bm, uv_layer, center, rx, ry, rz, seed=1, subdivs=2):
    """
    Create an organic ruffled, irregular low-poly 3D foliage cluster (icosphere subdivs=2 -> 80 tris or subdivs=1 -> 20 tris)
    with multi-harmonic bumpy leafy silhouette displacement (NEVER a smooth geometric ball!).
    """
    ret = bmesh.ops.create_icosphere(bm, subdivisions=subdivs, radius=1.0)
    verts = ret["verts"]
    rng = random.Random(seed)
    p1 = rng.random() * math.tau
    p2 = rng.random() * math.tau
    p3 = rng.random() * math.tau
    u_off = rng.random() * 2.0
    v_off = rng.random() * 2.0

    vert_set = set(verts)
    for v in verts:
        n = v.co.normalized()
        # Irregular organic foliage bumps + slightly flattened underside (classic umbrella-domed Jiangnan canopy!)
        bump = (
            1.0
            + 0.17 * math.sin(n.x * 4.3 + p1) * math.cos(n.y * 3.8 + p2)
            + 0.12 * math.sin(n.z * 5.2 + n.x * 3.1 + p3)
            + 0.08 * math.cos(n.y * 6.4 - n.z * 4.7 + p1)
        )
        z_squash = 0.72 if n.z < 0.0 else 1.06
        v.co = Vector((
            center.x + n.x * rx * bump,
            center.y + n.y * ry * bump,
            center.z + n.z * rz * bump * z_squash,
        ))

    # Triplanar-like spherical box UVs so the fine micro-leaf texture tiles crisply with zero pole pinching!
    for f in bm.faces:
        if all(v in vert_set for v in f.verts):
            f.smooth = True
            fn = f.normal
            ax, ay, az = abs(fn.x), abs(fn.y), abs(fn.z)
            for loop in f.loops:
                co = loop.vert.co
                if az >= ax and az >= ay:
                    u, v = co.x * 0.52 + u_off, co.y * 0.52 + v_off
                elif ax >= ay:
                    u, v = co.y * 0.52 + u_off, co.z * 0.52 + v_off
                else:
                    u, v = co.x * 0.52 + u_off, co.z * 0.52 + v_off
                loop[uv_layer].uv = (u, v)


def finalize_mesh(bm, name, mat, crown_center=None, crown_rad=3.0):
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.normal_update()
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm.to_mesh(mesh)
    bm.free()

    # Remove ANY stray default color attributes first, then write ONE clean verified color attribute (with alpha=1.0!)
    while len(mesh.color_attributes) > 0:
        mesh.color_attributes.remove(mesh.color_attributes[0])

    if crown_center is not None:
        # Soft blended canopy normals (70% geometric bumpy normal + 30% outward crown dome) -> fluffy yet rich!
        normals = []
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                v = mesh.vertices[mesh.loops[li].vertex_index]
                d = v.co - crown_center
                dome = d.normalized() if d.length > 1e-4 else Vector((0.0, 0.0, 1.0))
                dome = (dome * 0.65 + Vector((0.0, 0.0, 0.35))).normalized()
                blended = (v.normal * 0.55 + dome * 0.45).normalized()
                normals.append(blended)
        mesh.normals_split_custom_set(normals)

        # Clean single BYTE_COLOR attribute with guaranteed alpha = 1.0 (rich radial crown AO!)
        ca = mesh.color_attributes.new(name="Color", type="BYTE_COLOR", domain="CORNER")
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                vco = mesh.vertices[mesh.loops[li].vertex_index].co
                rel = vco - crown_center
                up_t = max(0.0, min(1.0, (rel.z + crown_rad * 0.72) / (crown_rad * 1.45)))
                rad_t = min(1.0, rel.length / max(0.5, crown_rad))
                # Deep shaded underside (0.44) -> lush bright crown top (1.02)
                ao = max(0.42, min(1.02, 0.44 + up_t * 0.46 + rad_t * 0.14))
                # Subtle organic warm/cool botanical shift toward crown top
                ca.data[li].color = (ao * 0.96, ao * 1.02, ao * 0.94, 1.0)

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    print(f"[tree-v2] {name}: {len(mesh.polygons)} tris, color_attrs={[c.name for c in mesh.color_attributes]}, Z=[{min(v.co.z for v in mesh.vertices):.2f}, {max(v.co.z for v in mesh.vertices):.2f}]")
    return obj


def build_camphor_tree(prefix, mat_bark, mat_leaf):
    """Broadleaf_A: Classic lush wide-crowned Jiangnan Camphor (香樟) — billowing dense umbrella foliage!"""
    bm_bark = bmesh.new()
    uv_bark = bm_bark.loops.layers.uv.new("UVMap")
    bm_leaf = bmesh.new()
    uv_leaf = bm_leaf.loops.layers.uv.new("UVMap")

    trunk = [
        Vector(( 0.00,  0.00, -0.50)),
        Vector(( 0.05, -0.04,  0.55)),
        Vector(( 0.13,  0.06,  1.60)),
        Vector(( 0.05,  0.10,  2.70)),
        Vector((-0.06,  0.05,  3.80)),
    ]
    add_tapered_tube(bm_bark, uv_bark, trunk, [0.38, 0.28, 0.23, 0.17, 0.10], sides=6)
    limbs = [
        ([Vector((0.08, 0.06, 1.85)), Vector((1.15, 0.55, 2.75)), Vector((2.10, 0.90, 3.35))], [0.14, 0.09, 0.045]),
        ([Vector((0.05, 0.08, 2.05)), Vector((-1.15, 0.65, 2.95)), Vector((-2.05, 1.10, 3.60))], [0.13, 0.085, 0.045]),
        ([Vector((0.08, 0.02, 1.95)), Vector((0.60, -1.15, 2.90)), Vector((1.05, -2.05, 3.45))], [0.13, 0.085, 0.045]),
        ([Vector((0.00, 0.06, 2.40)), Vector((-0.88, -1.00, 3.45)), Vector((-1.65, -1.75, 4.15))], [0.12, 0.08, 0.04]),
        ([Vector((-0.05, 0.06, 3.35)), Vector((0.25, 0.45, 4.65)), Vector((0.30, 0.65, 5.45))], [0.10, 0.06, 0.03]),
    ]
    for pts, rads in limbs:
        add_tapered_tube(bm_bark, uv_bark, pts, rads, sides=5)

    crown_center = Vector((0.0, 0.0, 4.75))
    # 16 interlocking bumpy volumetric lobes -> billowing lush camphor silhouette from EVERY angle!
    # subdivs=2 for main hero lobes (80 tris), subdivs=1 for inner/accent tufts (20 tris) -> ~680 tris total!
    lobes = [
        # Broad irregular lower-mid umbrella skirt (subdivs=1, 20 tris each)
        (Vector(( 2.05,  0.85, 3.85)), 1.75, 1.55, 1.25, 1),
        (Vector((-2.00,  1.05, 4.05)), 1.72, 1.58, 1.28, 1),
        (Vector(( 1.05, -2.00, 3.95)), 1.68, 1.62, 1.22, 1),
        (Vector((-1.65, -1.70, 4.25)), 1.65, 1.55, 1.26, 1),
        (Vector(( 2.15, -0.82, 4.20)), 1.58, 1.48, 1.18, 1),
        (Vector((-0.22,  2.10, 4.15)), 1.68, 1.52, 1.24, 1),
        (Vector((-2.15, -0.30, 4.30)), 1.55, 1.50, 1.20, 1),
        # Lush mid-upper shoulders (subdivs=2 for detailed bumpy contour!)
        (Vector(( 1.25,  1.15, 5.25)), 1.85, 1.70, 1.42, 2),
        (Vector((-1.32,  0.65, 5.40)), 1.82, 1.72, 1.45, 2),
        (Vector(( 0.95, -1.05, 5.30)), 1.78, 1.68, 1.40, 2),
        (Vector((-0.95, -0.95, 5.50)), 1.72, 1.62, 1.38, 1),
        # Full billowing crown dome (ZERO bald top from top-down aerial drone!)
        (Vector(( 0.35,  0.30, 6.45)), 1.92, 1.78, 1.48, 2),
        (Vector((-0.55, -0.25, 6.55)), 1.85, 1.72, 1.44, 2),
        (Vector(( 0.85, -0.20, 6.15)), 1.48, 1.42, 1.22, 1),
        (Vector((-0.15,  0.95, 6.20)), 1.48, 1.40, 1.22, 1),
        (Vector(( 0.02,  0.08, 7.10)), 1.52, 1.45, 1.25, 1),
    ]
    for idx, (c, rx, ry, rz, sd) in enumerate(lobes):
        add_bumpy_foliage_lobe(bm_leaf, uv_leaf, c, rx, ry, rz, seed=101 + idx * 17, subdivs=sd)

    obj_bark = finalize_mesh(bm_bark, f"{prefix}__Bark", mat_bark)
    obj_leaf = finalize_mesh(bm_leaf, f"{prefix}__Canopy", mat_leaf, crown_center=crown_center, crown_rad=3.3)
    return [obj_bark, obj_leaf]


def build_elm_willow_tree(prefix, mat_bark, mat_leaf):
    """Broadleaf_B: Graceful taller Jiangnan Elm / Mist-Willow (古榆/烟柳) with asymmetric tiered billowing crown."""
    bm_bark = bmesh.new()
    uv_bark = bm_bark.loops.layers.uv.new("UVMap")
    bm_leaf = bmesh.new()
    uv_leaf = bm_leaf.loops.layers.uv.new("UVMap")

    trunk = [
        Vector(( 0.00,  0.00, -0.50)),
        Vector((-0.08,  0.05,  0.75)),
        Vector((-0.16,  0.11,  1.95)),
        Vector((-0.04,  0.04,  3.25)),
        Vector(( 0.14, -0.06,  4.55)),
    ]
    add_tapered_tube(bm_bark, uv_bark, trunk, [0.35, 0.25, 0.20, 0.15, 0.09], sides=6)
    limbs = [
        ([Vector((-0.12, 0.08, 2.35)), Vector((-1.25, -0.45, 3.40)), Vector((-2.15, -0.78, 4.05))], [0.13, 0.085, 0.04]),
        ([Vector((-0.04, 0.04, 2.65)), Vector((1.10, -0.72, 3.65)), Vector((1.98, -1.25, 4.30))], [0.13, 0.08, 0.04]),
        ([Vector((0.02, 0.00, 3.10)), Vector((0.82, 1.20, 4.20)), Vector((1.50, 1.95, 4.95))], [0.12, 0.075, 0.038]),
        ([Vector((0.08, -0.02, 3.70)), Vector((-0.62, 1.10, 4.85)), Vector((-1.20, 1.80, 5.55))], [0.11, 0.07, 0.035]),
    ]
    for pts, rads in limbs:
        add_tapered_tube(bm_bark, uv_bark, pts, rads, sides=5)

    crown_center = Vector((0.0, 0.0, 5.45))
    lobes = [
        (Vector((-2.05, -0.75, 4.35)), 1.65, 1.52, 1.42, 1),
        (Vector(( 1.92, -1.20, 4.65)), 1.68, 1.55, 1.45, 1),
        (Vector(( 1.45,  1.88, 5.15)), 1.60, 1.50, 1.40, 1),
        (Vector((-1.28,  1.72, 5.65)), 1.58, 1.48, 1.38, 1),
        (Vector((-0.40, -1.92, 4.80)), 1.55, 1.48, 1.35, 1),
        (Vector(( 1.85,  0.42, 5.05)), 1.52, 1.45, 1.35, 1),
        (Vector((-1.78,  0.60, 4.95)), 1.52, 1.42, 1.32, 1),
        (Vector((-1.05, -0.22, 6.05)), 1.80, 1.68, 1.52, 2),
        (Vector(( 1.05, -0.42, 6.15)), 1.75, 1.65, 1.48, 2),
        (Vector(( 0.22,  1.15, 6.30)), 1.68, 1.62, 1.46, 2),
        (Vector((-0.55,  0.85, 6.50)), 1.62, 1.55, 1.42, 1),
        (Vector(( 0.28, -0.15, 7.25)), 1.82, 1.70, 1.52, 2),
        (Vector((-0.45,  0.22, 7.55)), 1.72, 1.64, 1.48, 2),
        (Vector(( 0.05,  0.04, 8.15)), 1.45, 1.38, 1.30, 1),
    ]
    for idx, (c, rx, ry, rz, sd) in enumerate(lobes):
        add_bumpy_foliage_lobe(bm_leaf, uv_leaf, c, rx, ry, rz, seed=313 + idx * 19, subdivs=sd)

    obj_bark = finalize_mesh(bm_bark, f"{prefix}__Bark", mat_bark)
    obj_leaf = finalize_mesh(bm_leaf, f"{prefix}__Canopy", mat_leaf, crown_center=crown_center, crown_rad=3.4)
    return [obj_bark, obj_leaf]


def build_courtyard_shrub(mat_leaf):
    bm_leaf = bmesh.new()
    uv_leaf = bm_leaf.loops.layers.uv.new("UVMap")
    crown_center = Vector((0.0, 0.0, 0.62))
    lobes = [
        (Vector(( 0.00,  0.00, 0.78)), 0.92, 0.86, 0.68, 2),
        (Vector(( 0.68,  0.24, 0.54)), 0.72, 0.68, 0.52, 1),
        (Vector((-0.64,  0.30, 0.56)), 0.72, 0.66, 0.54, 1),
        (Vector(( 0.24, -0.62, 0.52)), 0.68, 0.65, 0.50, 1),
        (Vector((-0.44, -0.48, 0.58)), 0.66, 0.64, 0.52, 1),
    ]
    for idx, (c, rx, ry, rz, sd) in enumerate(lobes):
        add_bumpy_foliage_lobe(bm_leaf, uv_leaf, c, rx, ry, rz, seed=733 + idx * 13, subdivs=sd)
    return finalize_mesh(bm_leaf, "Shrub_A__Canopy", mat_leaf, crown_center=crown_center, crown_rad=1.45)


def main():
    clear_scene()
    bark_img = make_bark_image("BroadleafBarkImg", 256)
    leaf_img = make_dense_canopy_leaf_image("BroadleafCanopyImg", 256)
    mat_bark = make_opaque_pbr_material("Mat_BroadleafBark", bark_img, roughness=0.92)
    mat_leaf = make_opaque_pbr_material("Mat_BroadleafCanopy", leaf_img, roughness=0.90)

    objs = []
    objs.extend(build_camphor_tree("Broadleaf_A", mat_bark, mat_leaf))
    objs.extend(build_elm_willow_tree("Broadleaf_B", mat_bark, mat_leaf))
    objs.append(build_courtyard_shrub(mat_leaf))

    bpy.ops.object.select_all(action="DESELECT")
    for obj in objs:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]

    os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_GLB,
        export_format="GLB",
        use_selection=True,
        export_materials="EXPORT",
        export_image_format="WEBP",
        export_image_quality=82,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"[tree-v2] Exported {OUT_GLB} ({os.path.getsize(OUT_GLB)/1024.0:.1f} KB)")


if __name__ == "__main__":
    main()
