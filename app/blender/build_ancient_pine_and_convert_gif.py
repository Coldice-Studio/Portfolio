"""
Rebuild sculptural, lush, 100% OPAQUE Chinese Classical Garden Ancient Pine (suzhou-ancient-pine.glb)
with gnarled S-curved bark trunk, cantilevered horizontal boughs, and RUFFLED MULTI-CLUMP VOLUMETRIC
PINE-NEEDLE CLOUD CLUSTERS (opaque bumpy micro-needle clusters — NEVER bare sticks AND NEVER smooth green pancakes!).
"""
import math
import os
import random
import bpy
import bmesh
from mathutils import Vector

SITE_ROOT = r"d:\作品集\portfolio-site"
OUT_PINE_GLB = os.path.join(SITE_ROOT, "assets", "models", "suzhou-ancient-pine.glb")


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pine_bark_image(name="PineBarkImg", size=256):
    img = bpy.data.images.new(name=name, width=size, height=size, alpha=False)
    px = [0.0] * (size * size * 4)
    rng = random.Random(20261222)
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
            n1 = sample(u * 4.0, v * 1.5)
            n2 = sample(u * 10.0 + 0.3, v * 4.5 + 0.1)
            n3 = sample(u * 22.0, v * 14.0)
            crack = abs(math.sin((u * 14.0 + n1 * 2.2) * math.pi))
            plate = (crack ** 0.55) * 0.55 + n2 * 0.30 + n3 * 0.15
            moss = max(0.0, (0.38 - v) / 0.38) * (0.4 + 0.6 * n2)
            px[idx + 0] = max(0.0, min(1.0, 0.20 + plate * 0.16 - moss * 0.06))
            px[idx + 1] = max(0.0, min(1.0, 0.17 + plate * 0.13 + moss * 0.05))
            px[idx + 2] = max(0.0, min(1.0, 0.14 + plate * 0.10 - moss * 0.03))
            px[idx + 3] = 1.0
    img.pixels.foreach_set(px)
    img.pack()
    return img


def make_opaque_pine_needle_image(name="PineNeedlesOpaqueImg", size=256):
    """
    Seamless tileable opaque Chinese Black Pine needle-mat texture:
    deep ink-pine core packed with 220+ radiating needle rosettes (thousands of crisp fine pine needles)
    so every sculpted volumetric pine tuft looks richly bristled & textured — ZERO smooth green plastic!
    """
    img = bpy.data.images.new(name=name, width=size, height=size, alpha=False)
    rng = random.Random(20261239)

    buf_r = [0.056] * (size * size)
    buf_g = [0.092] * (size * size)
    buf_b = [0.068] * (size * size)

    def draw_needle_wrap(x0, y0, x1, y1, thickness, c0, c1):
        dx, dy = x1 - x0, y1 - y0
        steps = max(2, int(math.hypot(dx, dy) * 1.6))
        for s in range(steps + 1):
            t = s / float(steps)
            cx = x0 + dx * t
            cy = y0 + dy * t
            r = c0[0] * (1.0 - t) + c1[0] * t
            g = c0[1] * (1.0 - t) + c1[1] * t
            b = c0[2] * (1.0 - t) + c1[2] * t
            rad = int(math.ceil(thickness))
            icx, icy = int(cx), int(cy)
            for oy in range(-rad, rad + 1):
                py = (icy + oy) % size
                for ox in range(-rad, rad + 1):
                    px_i = (icx + ox) % size
                    d = math.hypot(ox, oy)
                    if d <= thickness + 0.5:
                        cov = max(0.0, min(1.0, (thickness + 0.5 - d) * 0.9))
                        idx = py * size + px_i
                        buf_r[idx] = buf_r[idx] * (1.0 - cov) + r * cov
                        buf_g[idx] = buf_g[idx] * (1.0 - cov) + g * cov
                        buf_b[idx] = buf_b[idx] * (1.0 - cov) + b * cov

    # 3 dense strata of radiating pine-needle fans
    strata = [
        (75, 14, (7.5, 13.0), (0.065, 0.106, 0.076), (0.105, 0.156, 0.108)),
        (85, 14, (6.5, 11.5), (0.096, 0.148, 0.102), (0.148, 0.208, 0.136)),
        (65, 12, (5.5, 9.8),  (0.132, 0.190, 0.128), (0.188, 0.246, 0.162)),
    ]
    for n_fans, n_needles, (lmin, lmax), c0, c1 in strata:
        for _ in range(n_fans):
            fx = rng.random() * size
            fy = rng.random() * size
            jit = 0.84 + rng.random() * 0.30
            cc0 = (c0[0] * jit, c0[1] * jit, c0[2] * jit)
            cc1 = (c1[0] * jit, c1[1] * jit, c1[2] * jit)
            base_a = rng.random() * math.tau
            for ni in range(n_needles):
                na = base_a + (ni / float(n_needles)) * math.tau + (rng.random() - 0.5) * 0.35
                nl = lmin + rng.random() * (lmax - lmin)
                draw_needle_wrap(fx, fy, fx + math.cos(na) * nl, fy + math.sin(na) * nl, 0.85, cc0, cc1)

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


def add_tapered_tube(bm, uv_layer, points, radii, sides=7, cap_end=True):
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
            gnarl = 1.0 + 0.14 * math.sin(ang * 3.0 + i * 1.1) + (0.28 * abs(math.cos(ang * 2.5)) if i == 0 else 0.0)
            off = (side_x * math.cos(ang) + side_y * math.sin(ang)) * (r * gnarl)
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
            for loop, uv in zip(f.loops, [(u0, v0 * 0.45), (u1, v0 * 0.45), (u1, v1 * 0.45), (u0, v1 * 0.45)]):
                loop[uv_layer].uv = uv

    if cap_end and rings:
        tip_ring, v_end = rings[-1]
        tip_center = bm.verts.new(points[-1] + (points[-1] - points[-2]).normalized() * radii[-1] * 0.6)
        for s in range(sides):
            sn = (s + 1) % sides
            f = bm.faces.new((tip_ring[s], tip_ring[sn], tip_center))
            f.smooth = True
            for loop in f.loops:
                loop[uv_layer].uv = (0.5, v_end * 0.45)


def add_pine_cloud_pad(bm, uv_layer, center, span_x, span_y, height_z, seed=1):
    """
    Build a ruffled Chinese Black Pine needle-bough cloud out of 4 overlapping irregular bumpy mini-tufts
    (flat-bottomed, spiky-scalloped upper needle tufts — NEVER a smooth green pancake!).
    """
    rng = random.Random(seed)
    sub_offsets = [
        (0.0,   0.0,   0.10, 0.56, 0.54, 0.46),
        (0.36,  0.18, -0.02, 0.42, 0.38, 0.36),
        (-0.34, 0.22,  0.02, 0.40, 0.38, 0.35),
        (0.08, -0.34, -0.04, 0.42, 0.36, 0.34),
    ]
    for si, (ox, oy, oz, rxm, rym, rzm) in enumerate(sub_offsets):
        ret = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1.0)
        verts = ret["verts"]
        vset = set(verts)
        p1 = rng.random() * math.tau
        p2 = rng.random() * math.tau
        u_off = rng.random() * 2.0
        v_off = rng.random() * 2.0

        c = Vector((
            center.x + ox * span_x + (rng.random() - 0.5) * span_x * 0.12,
            center.y + oy * span_y + (rng.random() - 0.5) * span_y * 0.12,
            center.z + oz * height_z,
        ))
        rx = span_x * rxm
        ry = span_y * rym
        rz = height_z * rzm

        for v in verts:
            n = v.co.normalized()
            # Bristled asymmetric pine-tuft bumpiness + flat-pruned horizontal underside
            bristle = 1.0 + 0.24 * math.sin(n.x * 5.4 + p1) * math.cos(n.y * 4.8 + p2) + 0.15 * math.sin(n.z * 6.2 + p2)
            z_prof = 0.42 if n.z < 0.0 else 1.18
            v.co = Vector((
                c.x + n.x * rx * bristle,
                c.y + n.y * ry * bristle,
                c.z + n.z * rz * bristle * z_prof,
            ))

        for f in bm.faces:
            if all(v in vset for v in f.verts):
                f.smooth = True
                fn = f.normal
                ax, ay, az = abs(fn.x), abs(fn.y), abs(fn.z)
                for loop in f.loops:
                    co = loop.vert.co
                    if az >= ax and az >= ay:
                        u, v = co.x * 0.68 + u_off, co.y * 0.68 + v_off
                    elif ax >= ay:
                        u, v = co.y * 0.68 + u_off, co.z * 0.68 + v_off
                    else:
                        u, v = co.x * 0.68 + u_off, co.z * 0.68 + v_off
                    loop[uv_layer].uv = (u, v)


def finalize_mesh(bm, name, mat, crown_center=None, crown_rad=3.2):
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.normal_update()
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm.to_mesh(mesh)
    bm.free()

    while len(mesh.color_attributes) > 0:
        mesh.color_attributes.remove(mesh.color_attributes[0])

    if crown_center is not None:
        normals = []
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                v = mesh.vertices[mesh.loops[li].vertex_index]
                d = v.co - crown_center
                dome = d.normalized() if d.length > 1e-4 else Vector((0.0, 0.0, 1.0))
                dome = (dome * 0.55 + Vector((0.0, 0.0, 0.45))).normalized()
                normals.append((v.normal * 0.60 + dome * 0.40).normalized())
        mesh.normals_split_custom_set(normals)

        ca = mesh.color_attributes.new(name="Color", type="BYTE_COLOR", domain="CORNER")
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                vco = mesh.vertices[mesh.loops[li].vertex_index].co
                rel = vco - crown_center
                up_t = max(0.0, min(1.0, (rel.z + 2.2) / 4.4))
                ao = max(0.42, min(1.02, 0.46 + up_t * 0.48))
                ca.data[li].color = (ao * 0.94, ao * 1.02, ao * 0.96, 1.0)

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    print(f"[pine-v2] {name}: {len(mesh.polygons)} tris, color_attrs={[c.name for c in mesh.color_attributes]}")
    return obj


def build_ancient_pine():
    clear_scene()
    bark_img = make_pine_bark_image("PineBarkImg", 256)
    needle_img = make_opaque_pine_needle_image("PineNeedlesOpaqueImg", 256)
    mat_bark = make_opaque_pbr_material("Mat_AncientPineBark", bark_img, roughness=0.92)
    mat_needle = make_opaque_pbr_material("Mat_AncientPineNeedles", needle_img, roughness=0.90)

    bm_bark = bmesh.new()
    uv_bark = bm_bark.loops.layers.uv.new("UVMap")
    bm_need = bmesh.new()
    uv_need = bm_need.loops.layers.uv.new("UVMap")

    trunk_pts = [
        Vector(( 0.00,  0.00, -0.35)),
        Vector(( 0.06, -0.04,  0.45)),
        Vector(( 0.34, -0.14,  1.25)),
        Vector(( 0.72, -0.12,  2.10)),
        Vector(( 0.92,  0.06,  2.95)),
        Vector(( 0.68,  0.22,  3.80)),
        Vector(( 0.35,  0.24,  4.65)),
        Vector(( 0.58,  0.10,  5.35)),
        Vector(( 0.95, -0.02,  5.85)),
    ]
    add_tapered_tube(bm_bark, uv_bark, trunk_pts, [0.34, 0.24, 0.20, 0.17, 0.145, 0.12, 0.098, 0.07, 0.038], sides=7)

    for rpts in (
        [Vector((0.02, 0.0, 0.28)), Vector((-0.38, 0.22, 0.06)), Vector((-0.68, 0.36, -0.25))],
        [Vector((0.06, -0.04, 0.26)), Vector((0.46, -0.26, 0.04)), Vector((0.76, -0.40, -0.25))],
        [Vector((-0.02, -0.06, 0.24)), Vector((-0.18, -0.44, 0.05)), Vector((-0.28, -0.72, -0.25))],
    ):
        add_tapered_tube(bm_bark, uv_bark, rpts, [0.13, 0.085, 0.04], sides=5)

    crown_center = Vector((0.62, 0.0, 4.45))
    boughs = [
        (
            [Vector((0.72, -0.12, 2.15)), Vector((1.55, -0.35, 2.38)), Vector((2.42, -0.42, 2.30)), Vector((3.10, -0.32, 2.48))],
            [0.12, 0.088, 0.060, 0.030],
            [(Vector((2.10, -0.46, 2.65)), 2.25, 1.80, 0.95), (Vector((3.12, -0.26, 2.78)), 2.35, 1.90, 1.02)],
        ),
        (
            [Vector((0.88, 0.05, 2.95)), Vector((0.12, 0.56, 3.16)), Vector((-0.78, 0.84, 3.24)), Vector((-1.45, 0.92, 3.42))],
            [0.105, 0.078, 0.054, 0.026],
            [(Vector((-0.55, 0.78, 3.55)), 2.15, 1.75, 0.92), (Vector((-1.48, 0.92, 3.68)), 2.28, 1.84, 0.98)],
        ),
        (
            [Vector((0.70, 0.20, 3.72)), Vector((1.22, 0.82, 3.92)), Vector((1.88, 1.18, 3.98)), Vector((2.28, 1.32, 4.14))],
            [0.092, 0.068, 0.046, 0.024],
            [(Vector((1.45, 0.95, 4.25)), 2.05, 1.68, 0.90), (Vector((2.30, 1.32, 4.38)), 2.18, 1.78, 0.96)],
        ),
        (
            [Vector((0.46, 0.24, 4.35)), Vector((0.10, -0.58, 4.55)), Vector((-0.42, -1.25, 4.68)), Vector((-0.90, -1.60, 4.82))],
            [0.085, 0.062, 0.042, 0.022],
            [(Vector((-0.25, -1.02, 4.94)), 1.98, 1.65, 0.88), (Vector((-0.95, -1.60, 5.06)), 2.12, 1.72, 0.94)],
        ),
        (
            [Vector((0.52, 0.14, 5.20)), Vector((1.26, -0.18, 5.38)), Vector((1.88, -0.40, 5.48))],
            [0.068, 0.046, 0.022],
            [(Vector((1.82, -0.36, 5.72)), 2.22, 1.78, 0.98)],
        ),
        (
            [Vector((0.46, 0.20, 4.95)), Vector((-0.28, 0.44, 5.22)), Vector((-0.92, 0.46, 5.38))],
            [0.065, 0.044, 0.022],
            [(Vector((-0.90, 0.44, 5.65)), 2.12, 1.72, 0.95)],
        ),
    ]

    seed = 211
    for bpts, brads, tufts in boughs:
        add_tapered_tube(bm_bark, uv_bark, bpts, brads, sides=5)
        for center, sx, sy, hz in tufts:
            add_pine_cloud_pad(bm_need, uv_need, center, sx, sy, hz, seed=seed)
            seed += 19

    # Lush full umbrella-crown apex pine clusters (ZERO bald top!)
    for center, sx, sy, hz in (
        (Vector((0.88, -0.04, 6.12)), 2.65, 2.20, 1.15),
        (Vector((0.18,  0.22, 6.26)), 2.50, 2.08, 1.10),
        (Vector((0.64,  0.54, 6.00)), 2.18, 1.85, 0.98),
        (Vector((0.52, -0.48, 5.95)), 2.15, 1.80, 0.96),
        (Vector((0.54,  0.08, 6.56)), 2.45, 2.05, 1.05),
    ):
        add_pine_cloud_pad(bm_need, uv_need, center, sx, sy, hz, seed=seed)
        seed += 23

    obj_bark = finalize_mesh(bm_bark, "AncientPine__Bark", mat_bark)
    obj_need = finalize_mesh(bm_need, "AncientPine__Needles", mat_needle, crown_center=crown_center, crown_rad=3.2)

    bpy.ops.object.select_all(action="DESELECT")
    obj_bark.select_set(True)
    obj_need.select_set(True)
    bpy.context.view_layer.objects.active = obj_bark

    os.makedirs(os.path.dirname(OUT_PINE_GLB), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_PINE_GLB,
        export_format="GLB",
        use_selection=True,
        export_materials="EXPORT",
        export_image_format="WEBP",
        export_image_quality=82,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"[pine-v2] Exported {OUT_PINE_GLB} ({os.path.getsize(OUT_PINE_GLB)/1024.0:.1f} KB)")


if __name__ == "__main__":
    build_ancient_pine()
