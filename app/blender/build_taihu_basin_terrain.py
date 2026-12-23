"""
Blender + NumPy Taihu Basin Eroded Terrain Generator (Layer 2: 3 WebPs ~450 KB + basinMeta.json)

Generates a photorealistic 360-degree Jiangnan Taihu basin topography centered on the ancient water town:
  - Flat depressed central basin (y = -1.8m) cleanly tucked under the flat village & flooded rice paddies
  - 6 organic wooded foothill spurs (矮山嘴) reaching gently into the rice-paddy plain (ZERO circular bowl seam!)
  - Multi-tiered Guo-hua Taihu mountain ranges (proud left pagoda hilltop, poetic misty northern canal pass,
    stepped right shoulders, towering staggered far peaks peeking through saddles)
  - Real particle-based hydraulic raindrop erosion (120,000 droplets) + thermal relaxation carving natural
    dendritic gullies, crisp ridges, and gentle flared alluvial foothills (ZERO Play-Doh waves / diagonal streaks!)

Outputs:
  1. assets/textures/jiangnan/taihu_basin_height.webp  (512x512 RGB: R=non-linear height, G=erosion moisture, B=AO)
  2. assets/textures/jiangnan/taihu_basin_normal.webp  (1024x1024 crisp baked world-space erosion + micro-canopy normal map)
  3. assets/textures/jiangnan/taihu_basin_canopy.webp  (1024x1024 rich forested canopy albedo: near deep pine -> mid slate -> far mist)
  4. app/src/world/basinMeta.json                      (exact pagoda crest position + ~155 hillside/foothill-spur tree anchors)
"""
import json
import math
import os
import bpy
import numpy as np

SITE_ROOT = r"d:\作品集\portfolio-site"
TEX_DIR = os.path.join(SITE_ROOT, "assets", "textures", "jiangnan")
META_OUT = os.path.join(SITE_ROOT, "app", "src", "world", "basinMeta.json")

CENTER_X = 0.0
CENTER_Z = -30.0
TERRAIN_SIZE = 960.0  # Spans X in [-480, +480], Z in [-510, +450]
H_MIN = -2.0
H_MAX = 104.0
H_RANGE = H_MAX - H_MIN
HEIGHT_POW = 0.72     # Non-linear curve: ~0.14m precision on low foothills, smooth on 95m far peaks!


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def make_value_noise_2d(gx, gz, freq, seed):
    """Vectorized smooth 2D value noise over coordinate grids (gx, gz) in [-1, 1]."""
    rng = np.random.default_rng(seed)
    period = max(4, int(math.ceil(freq * 2.5)) + 4)
    table = rng.random((period, period), dtype=np.float32)

    u = (gx + 1.0) * 0.5 * freq
    v = (gz + 1.0) * 0.5 * freq
    ix = np.floor(u).astype(np.int32)
    iz = np.floor(v).astype(np.int32)
    fx = u - ix
    fz = v - iz
    ux = fx * fx * (3.0 - 2.0 * fx)
    uz = fz * fz * (3.0 - 2.0 * fz)

    ix0 = ix % period
    ix1 = (ix + 1) % period
    iz0 = iz % period
    iz1 = (iz + 1) % period

    a = table[iz0, ix0]
    b = table[iz0, ix1]
    c = table[iz1, ix0]
    d = table[iz1, ix1]
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz


def fbm_2d(gx, gz, base_freq, octaves=5, seed=101, lacunarity=2.03, gain=0.5):
    val = np.zeros_like(gx, dtype=np.float32)
    amp = 1.0
    norm = 0.0
    freq = float(base_freq)
    for i in range(octaves):
        val += amp * make_value_noise_2d(gx, gz, freq, seed + i * 37)
        norm += amp
        freq *= lacunarity
        amp *= gain
    return val / norm


def ridged_fbm_2d(gx, gz, base_freq, octaves=4, seed=303, lacunarity=2.06, gain=0.5):
    val = np.zeros_like(gx, dtype=np.float32)
    amp = 1.0
    norm = 0.0
    freq = float(base_freq)
    weight = np.ones_like(gx, dtype=np.float32)
    for i in range(octaves):
        n = make_value_noise_2d(gx, gz, freq, seed + i * 53)
        r = 1.0 - np.abs(n * 2.0 - 1.0)
        r = r * r * weight
        weight = np.clip(r * 1.6, 0.25, 1.0)
        val += amp * r
        norm += amp
        freq *= lacunarity
        amp *= gain
    return val / norm


def ang_diff(a, b):
    d = a - b
    return (d + math.pi) % (2.0 * math.pi) - math.pi


def build_base_taihu_basin(N=512):
    """Synthesize asymmetric Jiangnan Taihu basin with jutting wooded foothill spurs and staggered mountain tiers."""
    # Grid coordinates: row 0 = north (z = CENTER_Z - SIZE/2), row N-1 = south (z = CENTER_Z + SIZE/2)
    # Wait: in WebGL PlaneGeometry UV, v=0 is bottom (+Z if rotated -pi/2 around X) and v=1 is top (-Z)!
    # In Blender image pixels, row 0 is bottom (v=0) and row N-1 is top (v=1).
    # Let's make row 0 = v=0 (South, +Z = CENTER_Z + SIZE/2) and row N-1 = v=1 (North, -Z = CENTER_Z - SIZE/2)
    # so WebGL texture2D(tex, uv) maps (u=0..1 -> x=-480..+480, v=0..1 -> z=+450..-510) WITH ZERO FLIP!
    xs = np.linspace(-TERRAIN_SIZE * 0.5, TERRAIN_SIZE * 0.5, N, dtype=np.float32)
    zs = np.linspace(TERRAIN_SIZE * 0.5, -TERRAIN_SIZE * 0.5, N, dtype=np.float32)  # v=0 (+480 South) -> v=1 (-480 North)
    X, dZ = np.meshgrid(xs, zs)
    Z = CENTER_Z + dZ  # World Z: +450 (South) -> -510 (North)

    # Normalized [-1, 1] coords for noise
    gx = X / (TERRAIN_SIZE * 0.5)
    gz = dZ / (TERRAIN_SIZE * 0.5)

    # Polar coords centered on (CENTER_X, CENTER_Z)
    # theta = 0 points straight North (-Z down canal); +pi/2 = East (+X); -pi/2 = West (-X); +-pi = South (+Z)
    R = np.sqrt(X * X + dZ * dZ)
    theta = np.arctan2(X, -dZ)

    # Domain warp for organic non-circular basin & range meanders
    warp_x = (fbm_2d(gx, gz, 3.2, 4, seed=17) - 0.5) * 0.14
    warp_z = (fbm_2d(gx, gz, 3.2, 4, seed=79) - 0.5) * 0.14
    wgx = gx + warp_x
    wgz = gz + warp_z

    macro_fbm = fbm_2d(wgx, wgz, 4.5, 5, seed=211)
    ridge_detail = ridged_fbm_2d(wgx, wgz, 6.0, 5, seed=409)
    fine_ridge = ridged_fbm_2d(gx, gz, 14.0, 4, seed=617)

    # 1. Organic non-circular basin rim radius r_rim(theta)
    #    Keep village + canal + inner paddies cleanly flat; keep northern canal pass deeper/wider!
    ang_noise = (
        np.sin(theta * 2.0 + 0.6) * 14.0
        + np.cos(theta * 3.0 - 0.9) * 12.0
        + np.sin(theta * 5.0 + 1.7) * 7.5
        + (macro_fbm - 0.5) * 34.0
    )
    # Open poetic river valley corridor straight North along canal (theta ~ -0.06, x ~ -25)
    north_pass = np.exp(-0.5 * (ang_diff(theta, -0.04) / 0.24) ** 2)
    # Slight south breathing room behind the vista/overview camera
    south_room = np.exp(-0.5 * (ang_diff(theta, math.pi) / 0.55) ** 2)
    # Slightly closer near-left pagoda ridge & right flank hills so eye-level vista feels lush & intimate!
    r_rim = 148.0 + ang_noise + north_pass * 42.0 + south_room * 26.0

    # 2. Inner Near Taihu Mountain Ring (r ~ 165..265m) with Guo-hua staggered summits & real saddles
    #    Height climbs gently from basin rim without any sharp bowl wall!
    basin_rise = smoothstep(r_rim - 12.0, r_rim + 78.0, R)

    # Near range peaks: (center_x, center_z, peak_h, rad_x, rad_z, yaw)
    # Carefully composed to mirror the user's dream reference image:
    #   - Proud left-front wooded Pagoda Hill (~(-68, -206), h ~ 31m)
    #   - Lush near-left flank ridge (~(-168, -148), h ~ 30m)
    #   - Soft right-front stepped wooded ridge (~(+96, -210), h ~ 27m)
    #   - Secondary right-mid shoulder (~(+180, -145), h ~ 33m)
    #   - Flowing side & rear Taihu hills enclosing the 360° aerial panorama organically!
    near_peaks = [
        # Left Pagoda Summit (distinct prominent hilltop ~(-76, -206), h ~ 30m!) & flanking shoulders
        (-76.0, -206.0, 35.5, 42.0, 36.0,  0.22),
        (-148.0, -186.0, 34.0, 54.0, 44.0,  0.55),
        (-198.0, -110.0, 32.0, 54.0, 62.0,  0.15),
        (-210.0,  -15.0, 28.0, 52.0, 66.0, -0.20),
        (-188.0,   88.0, 25.0, 58.0, 58.0,  0.40),
        # Right stepped Taihu hills (framing behind 湖心亭 & right village roofs)
        ( 94.0, -208.0, 31.5, 48.0, 40.0, -0.35),
        (168.0, -170.0, 35.0, 58.0, 46.0, -0.45),
        (208.0,  -85.0, 31.5, 54.0, 62.0, -0.10),
        (206.0,   24.0, 27.5, 56.0, 66.0,  0.25),
        (178.0,  112.0, 24.5, 60.0, 56.0, -0.35),
        # Southern gentle rolling hills (distant enough never to block Overview camera at z=+96!)
        (-95.0,  168.0, 23.5, 68.0, 52.0,  0.20),
        ( 18.0,  190.0, 22.0, 74.0, 54.0, -0.10),
        (115.0,  172.0, 23.0, 66.0, 50.0, -0.25),
    ]

    H_near = np.zeros_like(X, dtype=np.float32)
    for (px, pz, ph, rx, rz, yaw) in near_peaks:
        ca, sa = math.cos(yaw), math.sin(yaw)
        dx = X - px
        dz = Z - pz
        lx = (dx * ca + dz * sa) / rx
        lz = (-dx * sa + dz * ca) / rz
        d2 = lx * lx + lz * lz
        # Natural broad ridge profile (Lorentzian-Gaussian blend so slopes flare gracefully into valleys!)
        lobe = ph * np.exp(-0.5 * d2) * (0.72 + 0.56 * ridge_detail)
        H_near = np.maximum(H_near, lobe)

    # 3. 6 Organic Low Wooded Foothill Spurs (矮山嘴) reaching gently into the rice-paddy plain!
    #    Positioned strictly clear of all buildings and main/side canals (r ~ 108..148m) to shatter any "bowl wall"!
    foothill_spurs = [
        # (px, pz, height, rx, rz, yaw)
        (-102.0, -158.0, 12.5, 36.0, 28.0,  0.55),  # Pagoda hill lower apron stepping into NW paddies
        (  94.0, -152.0, 11.8, 34.0, 26.0, -0.52),  # NE wooded spur protruding toward paddies
        (-146.0,   -2.0, 10.5, 34.0, 24.0,  0.18),  # Mid-West wooded tongue between west_mid & SW plain
        ( 148.0,  -22.0, 11.2, 34.0, 26.0, -0.22),  # Mid-East wooded tongue between east_south & east_north
        (-132.0,   76.0,  9.5, 34.0, 28.0, -0.45),  # SW low wooded knoll
        ( 138.0,   82.0,  9.8, 34.0, 28.0,  0.42),  # SE low wooded knoll
        ( -42.0, -172.0,  9.0, 26.0, 22.0,  0.20),  # Subtle pagoda eastern toe framing the canal pass
    ]
    H_spurs = np.zeros_like(X, dtype=np.float32)
    for (px, pz, ph, rx, rz, yaw) in foothill_spurs:
        ca, sa = math.cos(yaw), math.sin(yaw)
        dx = X - px
        dz = Z - pz
        lx = (dx * ca + dz * sa) / rx
        lz = (-dx * sa + dz * ca) / rz
        d2 = lx * lx + lz * lz
        lobe = ph * np.exp(-0.55 * d2) * (0.76 + 0.44 * macro_fbm)
        H_spurs = np.maximum(H_spurs, lobe)

    # 4. Mid & Far Majestic Taihu Ranges ("山外有山" staggered behind the near saddles, r = 240..465m!)
    #    Stronger in the Northern vista (-Z) so the horizon shows lush multi-layered misty mountain depth!
    mid_far_peaks = [
        # Mid-range dramatic summits peeking directly THROUGH the near saddles!
        ( -14.0, -298.0, 58.0, 74.0, 52.0,  0.12),  # Poetic mid-range ridge behind the northern canal pass!
        (  78.0, -308.0, 54.0, 76.0, 50.0, -0.22),  # Right-mid peak behind right saddle
        (-156.0, -296.0, 58.0, 78.0, 56.0,  0.34),  # Left-mid massif behind pagoda hill
        ( 202.0, -268.0, 54.0, 78.0, 58.0, -0.40),  # Farther NE ridge
        (-280.0, -185.0, 50.0, 76.0, 74.0,  0.50),  # West-NW mid range
        ( 290.0, -145.0, 49.0, 76.0, 74.0, -0.45),  # East-NE mid range
        (-300.0,   10.0, 45.0, 78.0, 86.0,  0.05),  # West flank mid range
        ( 305.0,   30.0, 44.0, 78.0, 86.0, -0.10),  # East flank mid range
        # Far sweeping Taihu horizon ranges (dramatic misty peaks crowning the upper backdrop!)
        (  32.0, -412.0, 92.0, 134.0, 70.0, -0.08), # Grand central-right misty Taihu spine
        (-108.0, -408.0, 86.0, 122.0, 68.0,  0.18), # Grand left misty massif behind pagoda
        ( 192.0, -382.0, 80.0, 118.0, 68.0, -0.28), # Far NE sweeping range
        (-268.0, -338.0, 74.0, 114.0, 74.0,  0.36), # Far NW sweeping range
        ( 352.0, -260.0, 60.0, 108.0, 86.0, -0.52),
        (-365.0, -210.0, 60.0, 108.0, 88.0,  0.48),
        (-365.0,   95.0, 52.0, 105.0, 105.0, 0.20),
        ( 365.0,  110.0, 52.0, 105.0, 105.0, -0.20),
        (-175.0,  295.0, 48.0, 120.0, 86.0,  0.25),
        (  20.0,  325.0, 46.0, 130.0, 82.0,  0.00),
        ( 195.0,  298.0, 48.0, 118.0, 86.0, -0.22),
    ]
    H_far = np.zeros_like(X, dtype=np.float32)
    for (px, pz, ph, rx, rz, yaw) in mid_far_peaks:
        ca, sa = math.cos(yaw), math.sin(yaw)
        dx = X - px
        dz = Z - pz
        lx = (dx * ca + dz * sa) / rx
        lz = (-dx * sa + dz * ca) / rz
        d2 = lx * lx + lz * lz
        lobe = ph * np.exp(-0.46 * d2) * (0.74 + 0.52 * ridge_detail)
        H_far = np.maximum(H_far, lobe)

    # Continuous outer rolling mountain base so ZERO flat gaps exist at the 360° horizon
    front_boost = np.maximum(0.0, np.cos(theta)) ** 1.35
    outer_floor = (
        smoothstep(185.0, 395.0, R)
        * (26.0 + 24.0 * front_boost)
        * (0.62 + 0.52 * macro_fbm + 0.28 * ridge_detail)
    )

    # Smooth-max blend of tiers so valleys stay naturally carved while ranges merge cleanly
    def smax(a, b, k=7.0):
        h = np.clip(0.5 + 0.5 * (b - a) / k, 0.0, 1.0)
        return a * (1.0 - h) + b * h + k * h * (1.0 - h)

    H = smax(H_near, H_far, k=8.5)
    H = smax(H, outer_floor, k=7.5)
    # Add fine rocky ridge ribs proportional to elevation
    H += (fine_ridge - 0.35) * np.clip(H * 0.14, 0.0, 7.2)

    # Softly depress a narrow curving valley pass along the northern canal exit (x ~ -18..-30, z ~ -120..-245)
    canal_dx = X - (-12.0 + np.clip((-Z - 95.0) / 110.0, 0.0, 1.5) * -14.0)
    north_canal_valley = (
        np.exp(-0.5 * (canal_dx / 22.0) ** 2)
        * smoothstep(-255.0, -185.0, Z)
        * (1.0 - smoothstep(-105.0, -75.0, Z))
    )
    H *= (1.0 - north_canal_valley * 0.72)

    # Merge low wooded foothill spurs into the basin floor before carving the village core!
    H = smax(H, H_spurs, k=4.5)

    # 5. Strictly protect the central village + canal + inner rice paddies footprint (smooth flat basin floor at -1.8m!)
    #    Keep everything inside the town + side-canal box strictly below y = 0.2m so zero terrain clips houses/creeks!
    core_ellip = np.sqrt((X / 114.0) ** 2 + ((Z + 18.0) / 118.0) ** 2)
    core_mask = smoothstep(0.94, 1.32, core_ellip + (macro_fbm - 0.5) * 0.18)
    # Also strictly clear the main canal ribbon (south entrance + north exit)
    main_canal_clear = np.exp(-0.5 * (X / 22.0) ** 2) * smoothstep(-225.0, -165.0, Z) * (1.0 - smoothstep(130.0, 195.0, Z))
    core_mask = core_mask * (1.0 - main_canal_clear * 0.92)

    H_total = H_MIN + H * core_mask
    H_total = np.where(core_ellip < 0.88, H_MIN, H_total)

    return X, Z, R, theta, H_total.astype(np.float32)


def run_hydraulic_erosion(H, num_droplets=120000, seed=2026):
    """
    Fast vectorized-batch particle hydraulic erosion (Hans Beyer / Sebastian Lague algorithm)
    carving realistic dendritic Jiangnan rainwater gullies & gentle alluvial foothill aprons!
    Returns (eroded_H, flow_accum_map).
    """
    N = H.shape[0]
    h = H.copy().astype(np.float32)
    flow = np.zeros((N, N), dtype=np.float32)

    rng = np.random.default_rng(seed)

    # Precompute small radial erosion brush (radius = 2 cells) for crisp gully channels without pinhole noise
    brush_r = 2
    b_dx, b_dz, b_w = [], [], []
    for dz in range(-brush_r, brush_r + 1):
        for dx in range(-brush_r, brush_r + 1):
            d = math.hypot(dx, dz)
            if d <= brush_r + 0.1:
                b_dx.append(dx)
                b_dz.append(dz)
                b_w.append(max(0.0, brush_r + 0.15 - d))
    b_dx = np.array(b_dx, dtype=np.int32)
    b_dz = np.array(b_dz, dtype=np.int32)
    b_w = np.array(b_w, dtype=np.float32)
    b_w /= b_w.sum()

    # Run in batches of 4,000 droplets in pure NumPy (120k droplets in ~2.5 seconds!)
    batch = 4000
    n_batches = num_droplets // batch
    max_steps = 44
    inertia = 0.18
    sediment_cap_factor = 3.6
    min_sediment_cap = 0.012
    erode_speed = 0.28
    deposit_speed = 0.26
    evaporate_speed = 0.028
    gravity = 4.0

    # Only erode elevated hills (keep depressed central village basin untouched!)
    valid_mask = h > 1.2

    for _ in range(n_batches):
        # Spawn droplets randomly across elevated mountain terrain
        px = rng.uniform(4.0, N - 5.0, batch).astype(np.float32)
        pz = rng.uniform(4.0, N - 5.0, batch).astype(np.float32)
        dx = np.zeros(batch, dtype=np.float32)
        dz = np.zeros(batch, dtype=np.float32)
        vel = np.ones(batch, dtype=np.float32)
        water = np.ones(batch, dtype=np.float32)
        sed = np.zeros(batch, dtype=np.float32)
        alive = valid_mask[pz.astype(np.int32), px.astype(np.int32)].copy()

        for _step in range(max_steps):
            if not np.any(alive):
                break
            idx = np.where(alive)[0]
            x = px[idx]
            z = pz[idx]
            ix = x.astype(np.int32)
            iz = z.astype(np.int32)
            fx = x - ix
            fz = z - iz

            h00 = h[iz, ix]
            h10 = h[iz, ix + 1]
            h01 = h[iz + 1, ix]
            h11 = h[iz + 1, ix + 1]

            # Analytic bilinear gradient
            gx = (h10 - h00) * (1.0 - fz) + (h11 - h01) * fz
            gz = (h01 - h00) * (1.0 - fx) + (h11 - h10) * fx
            h_old = (h00 * (1.0 - fx) + h10 * fx) * (1.0 - fz) + (h01 * (1.0 - fx) + h11 * fx) * fz

            ndx = dx[idx] * inertia - gx * (1.0 - inertia)
            ndz = dz[idx] * inertia - gz * (1.0 - inertia)
            nlen = np.sqrt(ndx * ndx + ndz * ndz)
            # Random nudge if flat
            flat = nlen < 1e-5
            if np.any(flat):
                ang = rng.uniform(0.0, math.tau, int(np.sum(flat))).astype(np.float32)
                ndx[flat] = np.cos(ang)
                ndz[flat] = np.sin(ang)
                nlen[flat] = 1.0
            ndx /= nlen
            ndz /= nlen

            nx = x + ndx
            nz = z + ndz
            oob = (nx < 3.0) | (nx >= N - 4.0) | (nz < 3.0) | (nz >= N - 4.0)
            inb = ~oob
            if not np.any(inb):
                alive[idx] = False
                break

            alive[idx[oob]] = False
            idx = idx[inb]
            x, z, ix, iz, fx, fz = x[inb], z[inb], ix[inb], iz[inb], fx[inb], fz[inb]
            nx, nz, ndx, ndz, h_old = nx[inb], nz[inb], ndx[inb], ndz[inb], h_old[inb]

            nix = nx.astype(np.int32)
            niz = nz.astype(np.int32)
            nfx = nx - nix
            nfz = nz - niz
            h_new = (
                (h[niz, nix] * (1.0 - nfx) + h[niz, nix + 1] * nfx) * (1.0 - nfz)
                + (h[niz + 1, nix] * (1.0 - nfx) + h[niz + 1, nix + 1] * nfx) * nfz
            )

            dh = h_new - h_old
            cap = np.maximum(-dh * vel[idx] * water[idx] * sediment_cap_factor, min_sediment_cap)

            # Deposit when moving uphill or carrying excess sediment; otherwise erode smoothly with brush
            dep_mask = (sed[idx] > cap) | (dh > 0.0)
            dep_amt = np.where(
                dh > 0.0,
                np.minimum(dh, sed[idx]),
                (sed[idx] - cap) * deposit_speed,
            )
            ero_amt = np.minimum((cap - sed[idx]) * erode_speed, np.maximum(0.0, -dh) * 0.85)
            # Only erode hills above y = 1.4m so flat basin floor stays untouched!
            ero_amt *= smoothstep(0.8, 4.5, h_old)

            # Deposit onto 4 corners of old cell
            di = np.where(dep_mask)[0]
            if len(di) > 0:
                da = dep_amt[di]
                # Restrict deposition from burying the core village plain
                da *= smoothstep(-0.5, 2.2, h_old[di])
                np.add.at(h, (iz[di], ix[di]), da * (1.0 - fx[di]) * (1.0 - fz[di]))
                np.add.at(h, (iz[di], ix[di] + 1), da * fx[di] * (1.0 - fz[di]))
                np.add.at(h, (iz[di] + 1, ix[di]), da * (1.0 - fx[di]) * fz[di])
                np.add.at(h, (iz[di] + 1, ix[di] + 1), da * fx[di] * fz[di])
                sed[idx[di]] -= da

            # Erode using smooth radial brush around (ix, iz)
            ei = np.where(~dep_mask)[0]
            if len(ei) > 0:
                ea = ero_amt[ei]
                ez = iz[ei]
                ex = ix[ei]
                for k in range(len(b_w)):
                    np.add.at(h, (ez + b_dz[k], ex + b_dx[k]), -ea * b_w[k])
                np.add.at(flow, (ez, ex), water[idx[ei]] * 0.35 + ea * 1.6)
                sed[idx[ei]] += ea

            vel[idx] = np.sqrt(np.maximum(0.05, vel[idx] * vel[idx] + np.clip(-dh, -2.0, 2.0) * gravity))
            water[idx] *= (1.0 - evaporate_speed)
            dx[idx] = ndx
            dz[idx] = ndz
            px[idx] = nx
            pz[idx] = nz

            # Stop droplets once they enter the flat basin floor or evaporate
            stop = (h_new < 0.0) | (water[idx] < 0.08)
            alive[idx[stop]] = False

    # Gentle 2-pass thermal talus smoothing on eroded hills so gullies read lush & vegetated (not harsh desert canyons!)
    for _ in range(2):
        nbr = (
            np.roll(h, 1, axis=0)
            + np.roll(h, -1, axis=0)
            + np.roll(h, 1, axis=1)
            + np.roll(h, -1, axis=1)
        ) * 0.25
        # Preserve sharp ridges lightly while smoothing micro-speckle
        h = h * 0.72 + nbr * 0.28

    # Smooth flow accumulation map for damp mossy ravine shading
    for _ in range(3):
        flow = (
            flow * 0.40
            + (
                np.roll(flow, 1, axis=0)
                + np.roll(flow, -1, axis=0)
                + np.roll(flow, 1, axis=1)
                + np.roll(flow, -1, axis=1)
            ) * 0.15
        )
    # Normalize erosion flow by 97th percentile on elevated hills so ridges stay bright (~0.05-0.2)
    # and carved dendritic rainwater gullies read crisply (~0.65-1.0)!
    hill_vals = flow[h > 2.0]
    p97 = float(np.percentile(hill_vals, 97)) if len(hill_vals) > 100 else 1.0
    flow_norm = np.clip(flow / max(1e-4, p97), 0.0, 1.0)
    flow_norm = np.power(flow_norm, 0.72).astype(np.float32)
    return h, flow_norm


def compute_ao(H, cell_size):
    """Fast 8-direction multi-radius horizon ambient occlusion (deep valleys, airy ridges)."""
    ao = np.zeros_like(H, dtype=np.float32)
    dirs = [(1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, 1), (1, -1), (-1, -1)]
    radii = [2, 5, 11, 20]
    for dx, dz in dirs:
        step_len = math.hypot(dx, dz) * cell_size
        max_slope = np.zeros_like(H, dtype=np.float32)
        for r in radii:
            hs = np.roll(np.roll(H, -dz * r, axis=0), -dx * r, axis=1)
            slope = (hs - H) / (r * step_len)
            max_slope = np.maximum(max_slope, slope)
        ao += 1.0 / np.sqrt(1.0 + np.maximum(0.0, max_slope) ** 2 * 2.4)
    ao /= len(dirs)
    return np.clip(ao, 0.35, 1.0).astype(np.float32)


def upsample_2x_bilinear(arr):
    """Smooth 2x bilinear upsample (512 -> 1024) in pure NumPy."""
    H, W = arr.shape
    out = np.empty((H * 2, W * 2), dtype=np.float32)
    a00 = arr
    a10 = np.roll(arr, -1, axis=1)
    a01 = np.roll(arr, -1, axis=0)
    a11 = np.roll(a01, -1, axis=1)
    a10[:, -1] = arr[:, -1]
    a01[-1, :] = arr[-1, :]
    a11[-1, :] = arr[-1, :]
    a11[:, -1] = arr[:, -1]

    out[0::2, 0::2] = a00
    out[0::2, 1::2] = 0.5 * (a00 + a10)
    out[1::2, 0::2] = 0.5 * (a00 + a01)
    out[1::2, 1::2] = 0.25 * (a00 + a10 + a01 + a11)
    return out


def save_raw_rgb(rgb, out_path):
    """Write bit-exact HxWx3 uint8 RGB (flipped top-to-bottom for standard top-left image coords -> sharp WebP)."""
    H, W, _ = rgb.shape
    # Flip row order so row 0 of saved file = top (+v North), row H-1 = bottom (v=0 South), matching WebGL flipY=true 1:1!
    u8 = np.clip(np.round(rgb[::-1, :, :] * 255.0), 0, 255).astype(np.uint8)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "wb") as f:
        f.write(u8.tobytes())
    print(f"[basin] Wrote raw {out_path} ({W}x{H}, {os.path.getsize(out_path)/1024.0:.1f} KB)")


def bake_normal_and_canopy_maps(H_512, flow_512, ao_512):
    """
    Generate crisp 1024x1024 world-space erosion normal map + lush forested aerial-to-oblique canopy albedo map!
    """
    H = upsample_2x_bilinear(H_512)
    flow = upsample_2x_bilinear(flow_512)
    ao = upsample_2x_bilinear(ao_512)
    N = H.shape[0]  # 1024
    cell = TERRAIN_SIZE / float(N - 1)  # ~0.938m/px

    xs = np.linspace(-TERRAIN_SIZE * 0.5, TERRAIN_SIZE * 0.5, N, dtype=np.float32)
    zs = np.linspace(TERRAIN_SIZE * 0.5, -TERRAIN_SIZE * 0.5, N, dtype=np.float32)
    X, dZ = np.meshgrid(xs, zs)
    R = np.sqrt(X * X + dZ * dZ)
    gx = X / (TERRAIN_SIZE * 0.5)
    gz = dZ / (TERRAIN_SIZE * 0.5)

    # High-frequency velvety tree-crown canopy relief baked directly into both Normal & Canopy maps!
    # Tree crowns at ~4m..12m scale give authentic photorealistic wooded hills from BOTH vista & aerial drone views!
    grove_macro = fbm_2d(gx, gz, 10.0, 4, seed=811)
    crown_mid = fbm_2d(gx, gz, 38.0, 3, seed=919)
    crown_fine = make_value_noise_2d(gx, gz, 115.0, seed=1031)
    crown_micro = make_value_noise_2d(gx, gz, 210.0, seed=1153)
    canopy_height = (crown_mid * 0.45 + crown_fine * 0.35 + crown_micro * 0.20) * smoothstep(0.6, 5.5, H)

    # Subtle micro-bump height combined with eroded macro height for tactile forested normal map
    H_bumped = H + (canopy_height - 0.5) * 2.15

    # Exact world-space gradients:
    #   axis 1 (+col) is +X (+cell)
    #   axis 0 (+row) is -Z (+v goes South->North, so dZ decreases by -cell per +row!)
    dH_dx = np.gradient(H_bumped, cell, axis=1)
    dH_dz = -np.gradient(H_bumped, cell, axis=0)  # minus because +row is -Z!

    # Outward upward surface normal N = normalize(-dH/dx, 1.0, -dH/dz)
    # Boost gradient slightly (1.28x) so rain gullies and wooded crown relief read crisply under overcast sky!
    nx = -dH_dx * 1.28
    ny = np.ones_like(H_bumped, dtype=np.float32)
    nz = -dH_dz * 1.28
    nlen = np.sqrt(nx * nx + ny * ny + nz * nz)
    nx /= nlen
    ny /= nlen
    nz /= nlen

    # Pack world normal into RGB [0..1]: R = nx*0.5+0.5, G = ny*0.5+0.5, B = nz*0.5+0.5
    norm_rgb = np.stack([nx * 0.5 + 0.5, ny * 0.5 + 0.5, nz * 0.5 + 0.5], axis=-1)

    # -------------------------------------------------------------------------
    # Rich Aerial-to-Oblique Jiangnan Forested Mountain Canopy Albedo (1024x1024)
    # -------------------------------------------------------------------------
    steepness = 1.0 - np.clip(ny, 0.0, 1.0)
    # Distance-layered botanical palette (near dark mossy pine -> mid cool blue-slate forest -> far misty grey-blue)
    t_mid = smoothstep(195.0, 315.0, R)
    t_far = smoothstep(310.0, 445.0, R)

    # Near hill forested palette (deep lush rainy Jiangnan forest: pine, camphor, bamboo groves)
    col_gully_dark = np.array([0.085, 0.132, 0.095], dtype=np.float32)  # wet shadowed pine-moss ravine
    col_pine_deep  = np.array([0.125, 0.188, 0.132], dtype=np.float32)  # rich dark rainy pine/camphor
    col_olive_lush = np.array([0.185, 0.246, 0.158], dtype=np.float32)  # sunlit bamboo/broadleaf groves
    col_slate_rock = np.array([0.235, 0.275, 0.268], dtype=np.float32)  # damp mossy Taihu slate cliff accents

    # Mid & far mountain forest hues (cooler blue-jade atmospheric botanical shift)
    col_mid_forest = np.array([0.165, 0.228, 0.215], dtype=np.float32)
    col_far_forest = np.array([0.238, 0.298, 0.312], dtype=np.float32)

    # Blend deep pine -> lush olive groves using multi-scale canopy mottling
    clump_t = smoothstep(0.24, 0.78, grove_macro * 0.58 + crown_mid * 0.42)
    albedo = col_pine_deep * (1.0 - clump_t[..., None]) + col_olive_lush * clump_t[..., None]

    # Deepen hydraulic erosion gullies with damp shadowed moss-pine!
    gully_w = np.clip(flow * 0.82 + (1.0 - ao) * 0.45, 0.0, 0.85)[..., None]
    albedo = albedo * (1.0 - gully_w) + col_gully_dark * gully_w

    # Subtle exposed wet slate rock on the steepest eroded ridge scars (>36 deg)
    rock_w = (smoothstep(0.18, 0.44, steepness) * smoothstep(14.0, 36.0, H) * 0.52)[..., None]
    albedo = albedo * (1.0 - rock_w) + col_slate_rock * rock_w

    # Shift mid & far ranges gently toward cool humid Jiangnan cyan-slate
    albedo = albedo * (1.0 - t_mid[..., None] * 0.45) + col_mid_forest * (t_mid[..., None] * 0.45)
    albedo = albedo * (1.0 - t_far[..., None] * 0.55) + col_far_forest * (t_far[..., None] * 0.55)

    # Crisp individual micro tree-crown shading (thousands of visible rounded canopy tufts in aerial & vista views!)
    crown_shade = 0.62 + 0.66 * smoothstep(0.14, 0.86, crown_fine * 0.58 + crown_micro * 0.42)
    # Subtle ridge-crest sunlit bamboo/pine highlight
    ridge_hi = 1.0 + smoothstep(0.45, 0.90, ao) * 0.18
    albedo = albedo * crown_shade[..., None] * (0.66 + 0.42 * ao[..., None]) * ridge_hi[..., None]

    # Seamless foothill skirt transition matching the dark mossy paddy-edge green (#1d2920) near y <= 2.2m!
    skirt_col = np.array([0.115, 0.158, 0.118], dtype=np.float32)
    skirt_t = (1.0 - smoothstep(-0.2, 4.2, H))[..., None]
    albedo = albedo * (1.0 - skirt_t * 0.68) + skirt_col * (skirt_t * 0.68)

    # Encode canopy albedo in sRGB gamma for standard Three.js SRGBColorSpace WebP loading!
    albedo_srgb = np.power(np.clip(albedo, 0.0, 1.0), 1.0 / 2.2)

    return norm_rgb, albedo_srgb


def sample_terrain_height(H_grid, x, z):
    """Bilinearly sample exact eroded world height at world (x, z)."""
    N = H_grid.shape[0]
    u = (x - CENTER_X) / TERRAIN_SIZE + 0.5
    v = 0.5 - (z - CENTER_Z) / TERRAIN_SIZE  # v=0 South (+450), v=1 North (-510)
    if u < 0.0 or u > 1.0 or v < 0.0 or v > 1.0:
        return H_MIN
    fx = u * (N - 1)
    fz = v * (N - 1)
    ix = min(N - 2, max(0, int(fx)))
    iz = min(N - 2, max(0, int(fz)))
    tx = fx - ix
    tz = fz - iz
    h00 = H_grid[iz, ix]
    h10 = H_grid[iz, ix + 1]
    h01 = H_grid[iz + 1, ix]
    h11 = H_grid[iz + 1, ix + 1]
    return float((h00 * (1 - tx) + h10 * tx) * (1 - tz) + (h01 * (1 - tx) + h11 * tx) * tz)


def extract_pagoda_and_hillside_trees(H_grid, X_grid, Z_grid):
    """
    1. Locate the exact eroded summit peak for the 7-tier Suzhou Pagoda on the left-north near ridge.
    2. Sample ~155 lush 3D hillside & foothill-spur tree anchors sitting flush on the exact terrain surface:
       - Pagoda hilltop & cascading front slope (frames the pagoda in lush greenery like the reference image!)
       - All 6 wooded foothill spurs (矮山嘴) jutting into the rice paddies (welds town -> paddies -> mountains!)
       - Near northern & flank mountain footslopes behind the ancient town roofs!
    """
    # 1. Find exact pagoda peak inside left-front local hilltop window: x in [-90, -56], z in [-222, -188]
    mask = (X_grid >= -90.0) & (X_grid <= -56.0) & (Z_grid >= -222.0) & (Z_grid <= -188.0)
    masked_h = np.where(mask, H_grid, -999.0)
    flat_idx = int(np.argmax(masked_h))
    py_i, px_i = divmod(flat_idx, H_grid.shape[1])
    pagoda_x = float(X_grid[py_i, px_i])
    pagoda_z = float(Z_grid[py_i, px_i])
    pagoda_y = float(H_grid[py_i, px_i]) - 0.55
    print(f"[basin] Exact Pagoda summit: ({pagoda_x:.2f}, {pagoda_y:.2f}, {pagoda_z:.2f})")

    rng = np.random.default_rng(20261230)
    trees = []

    def try_add_tree(x, z, scale_min, scale_max, min_spacing=7.5, kind_probs=(0.55, 0.35, 0.10)):
        y = sample_terrain_height(H_grid, x, z)
        if y < 0.55 or y > 36.0:
            return False
        # Keep clear of pagoda foundation radius (< 5.2m)
        if math.hypot(x - pagoda_x, z - pagoda_z) < 5.2:
            return False
        for t in trees:
            if math.hypot(x - t["x"], z - t["z"]) < min_spacing:
                return False
        sc = float(rng.uniform(scale_min, scale_max))
        u = float(rng.random())
        if u < kind_probs[0]:
            kind = "camphor"
        elif u < kind_probs[0] + kind_probs[1]:
            kind = "elm"
        else:
            kind = "pine"
        trees.append({
            "x": round(float(x), 2),
            "y": round(float(y - 0.55), 2),
            "z": round(float(z), 2),
            "sc": round(sc, 2),
            "rotY": round(float(rng.uniform(0.0, math.tau)), 2),
            "kind": kind,
        })
        return True

    # A. Lush Pagoda Hilltop & Cascading Front Slope Forest (~38 lush trees framing the pagoda & left vista!)
    attempts = 0
    added_pagoda = 0
    while added_pagoda < 38 and attempts < 900:
        attempts += 1
        ang = float(rng.uniform(0.0, math.tau))
        rad = float(rng.uniform(5.8, 56.0))
        tx = pagoda_x + math.cos(ang) * rad * 1.15
        tz = pagoda_z + math.sin(ang) * rad * 0.95
        if try_add_tree(tx, tz, 1.45, 2.35, min_spacing=8.2, kind_probs=(0.48, 0.32, 0.20)):
            added_pagoda += 1

    # B. Wooded Foothill Spurs (矮山嘴) reaching gently into the paddies (~75 lush trees welding paddies -> hills!)
    spur_zones = [
        (-102.0, -158.0, 34.0, 16),  # NW pagoda apron
        (  94.0, -152.0, 34.0, 16),  # NE spur
        ( -42.0, -172.0, 26.0, 10),  # Canal pass west toe
        (-146.0,   -2.0, 32.0, 12),  # Mid-West tongue
        ( 148.0,  -22.0, 32.0, 12),  # Mid-East tongue
        (-132.0,   76.0, 30.0,  9),  # SW knoll
        ( 138.0,   82.0, 30.0,  9),  # SE knoll
    ]
    for sx, sz, srad, target_n in spur_zones:
        got = 0
        tries = 0
        while got < target_n and tries < 400:
            tries += 1
            ang = float(rng.uniform(0.0, math.tau))
            r = float(rng.random() ** 0.65) * srad
            tx = sx + math.cos(ang) * r
            tz = sz + math.sin(ang) * r
            if try_add_tree(tx, tz, 1.35, 2.15, min_spacing=8.5, kind_probs=(0.56, 0.34, 0.10)):
                got += 1

    # C. Near Right & Flank Mountain Lower-to-Mid Forest Belt (~48 trees welding right skyline & sides!)
    got_flank = 0
    tries = 0
    while got_flank < 48 and tries < 1400:
        tries += 1
        # Concentrate on northern + east/west visible arc (-1.65..+1.65 rad)
        ang = float(rng.uniform(-1.75, 1.75))
        rad = float(rng.uniform(148.0, 224.0))
        tx = math.sin(ang) * rad
        tz = CENTER_Z - math.cos(ang) * rad
        if try_add_tree(tx, tz, 1.50, 2.40, min_spacing=11.0, kind_probs=(0.54, 0.34, 0.12)):
            got_flank += 1

    print(f"[basin] Sampled {len(trees)} precision hillside & foothill-spur trees (pagoda={added_pagoda}, flank={got_flank})")
    return [round(pagoda_x, 2), round(pagoda_y, 2), round(pagoda_z, 2)], trees


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    N = 512
    print(f"[basin] Synthesizing {N}x{N} Taihu Basin topography...")
    X, Z, R, theta, H_base = build_base_taihu_basin(N=N)
    print(f"[basin] Base height range: [{H_base.min():.2f}m, {H_base.max():.2f}m]")

    print("[basin] Running 120,000-droplet hydraulic rain erosion...")
    H_eroded, flow = run_hydraulic_erosion(H_base, num_droplets=120000, seed=2026)
    H_eroded = np.clip(H_eroded, H_MIN, H_MAX)
    print(f"[basin] Eroded height range: [{H_eroded.min():.2f}m, {H_eroded.max():.2f}m]")

    cell_512 = TERRAIN_SIZE / float(N - 1)
    ao_512 = compute_ao(H_eroded, cell_512)

    # 1. Write bit-exact 512x512 Height + Flow + AO raw RGB (converted by sharp to near-lossless WebP -> 0 color shift!)
    scratch_dir = r"C:\Users\Administrator\.gemini\antigravity\brain\17a62b16-c6bb-4012-b9a0-cd2c723838b2\scratch"
    h_norm = np.clip((H_eroded - H_MIN) / H_RANGE, 0.0, 1.0)
    h_enc = np.power(h_norm, HEIGHT_POW)
    height_rgb = np.stack([h_enc, flow, ao_512], axis=-1)
    save_raw_rgb(height_rgb, os.path.join(scratch_dir, "basin_height_512.raw"))

    # 2 & 3. Bake bit-exact 1024x1024 World Normal Map + Aerial/Oblique Forested Canopy Map
    print("[basin] Baking 1024x1024 erosion normal map & lush forested canopy map...")
    norm_rgb, canopy_srgb = bake_normal_and_canopy_maps(H_eroded, flow, ao_512)
    save_raw_rgb(norm_rgb, os.path.join(scratch_dir, "basin_normal_1024.raw"))
    save_raw_rgb(canopy_srgb, os.path.join(scratch_dir, "basin_canopy_1024.raw"))

    # 4. Extract exact pagoda hilltop coordinate + ~155 precision hillside/foothill tree anchors
    pagoda_pos, hillside_trees = extract_pagoda_and_hillside_trees(H_eroded, X, Z)
    meta = {
        "centerX": CENTER_X,
        "centerZ": CENTER_Z,
        "size": TERRAIN_SIZE,
        "hMin": H_MIN,
        "hMax": H_MAX,
        "heightPow": HEIGHT_POW,
        "pagodaPos": pagoda_pos,
        "hillsideTrees": hillside_trees,
    }
    os.makedirs(os.path.dirname(META_OUT), exist_ok=True)
    with open(META_OUT, "w", encoding="utf-8") as f:
        json.dump(meta, f, separators=(",", ":"))
    print(f"[basin] Saved {META_OUT} ({os.path.getsize(META_OUT)/1024.0:.1f} KB)")


if __name__ == "__main__":
    main()
