import os
import math
import numpy as np
from PIL import Image

OUT_DIR = "/working_dir/c_bbdc81249ad01778/work/assets/textures/jiangnan"
os.makedirs(OUT_DIR, exist_ok=True)


def tileable_fft_fbm(h, w, beta=2.4, seed=42, scale_x=1.0, scale_y=1.0, min_freq=1.0, max_freq=None):
    """
    Generate 100% seamless periodic 2D fBm noise via 2D FFT spectral synthesis.
    Note: larger scale_x -> finer variation along X; larger scale_y -> finer variation along Y (horizontally stretched features!).
    """
    rng = np.random.default_rng(seed)
    white = rng.standard_normal((h, w))
    spec = np.fft.rfft2(white)
    fy = np.fft.fftfreq(h) * h / max(scale_y, 1e-4)
    fx = np.fft.rfftfreq(w) * w / max(scale_x, 1e-4)
    FX, FY = np.meshgrid(fx, fy)
    freq = np.sqrt(FX * FX + FY * FY)
    if max_freq is None:
        max_freq = min(h, w) * 0.45
    mask = (freq >= min_freq) & (freq <= max_freq)
    weight = np.zeros_like(freq)
    weight[mask] = np.power(freq[mask], -beta * 0.5)
    roll = np.exp(-np.power(freq / (max_freq * 0.72), 4.0))
    field = np.fft.irfft2(spec * weight * roll, s=(h, w))
    field = (field - field.mean()) / (field.std() + 1e-8)
    return field


def build_rainy_sky_panorama():
    """
    2048x1024 seamless equirectangular overcast Jiangnan rainy sky panorama.
    - Soft billowing horizontal stratus/nimbostratus layers: lead-grey (#b8c1c7 / #c4cbd0) <-> pearl-white (#e4e9eb)
    - ZERO hard edges, ZERO blue sky, ZERO harsh horizon stripe
    - Subtle luminous pearl-white opening above central canal axis (-Z, u = 0.5)
    """
    W, H = 2048, 1024
    u = np.linspace(0.0, 1.0, W, endpoint=False)
    v = np.linspace(0.0, 1.0, H, endpoint=True)
    U, V = np.meshgrid(u, v)

    elev = (0.5 - V) * math.pi  # [-pi/2, +pi/2]
    sin_e = np.sin(elev)
    h_pos = np.clip(sin_e, 0.0, 1.0)

    # Horizontally stretched atmospheric rain-cloud strata (scale_y < scale_x => wide horizontal sweeps)
    c_macro = tileable_fft_fbm(H, W, beta=2.95, seed=111, scale_x=0.65, scale_y=1.75, min_freq=1.2, max_freq=55)
    c_mid = tileable_fft_fbm(H, W, beta=2.55, seed=222, scale_x=0.90, scale_y=2.30, min_freq=2.5, max_freq=120)
    c_fine = tileable_fft_fbm(H, W, beta=2.25, seed=333, scale_x=1.25, scale_y=2.60, min_freq=6.0, max_freq=220)

    # Soft domain-warped billowing without any sharp threshold
    cloud_raw = c_macro * 0.58 + c_mid * 0.28 + c_fine * 0.14
    cloud = 0.5 + 0.5 * np.tanh(cloud_raw * 0.68)

    # Pinch-free smooth convergence at zenith pole
    zenith_damp = np.clip((math.pi * 0.5 - np.abs(elev)) / 0.42, 0.0, 1.0)
    zenith_damp = zenith_damp * zenith_damp * (3.0 - 2.0 * zenith_damp)
    cloud = 0.44 * (1.0 - zenith_damp) + cloud * zenith_damp

    # Overcast rainy Jiangnan sRGB palette
    col_lead = np.array([0.720, 0.752, 0.774], dtype=np.float32)   # #b8c0c5
    col_mid = np.array([0.776, 0.804, 0.822], dtype=np.float32)    # #c6cdd2
    col_pearl = np.array([0.896, 0.916, 0.924], dtype=np.float32)  # #e4e9eb
    col_horiz = np.array([0.839, 0.867, 0.878], dtype=np.float32)  # #d6dde0

    t1 = np.clip(cloud * 1.40, 0.0, 1.0)[..., None]
    t2 = np.clip((cloud - 0.34) / 0.66, 0.0, 1.0)[..., None]
    sky = col_lead * (1.0 - t1) + col_mid * t1
    sky = sky * (1.0 - t2) + col_pearl * t2

    # Gentle natural overcast dome darkening toward zenith
    sky *= (1.0 - 0.065 * np.power(h_pos, 0.8))[..., None]

    # Subtle luminous pearl-mist opening above the central canal axis (-Z -> u = 0.5)
    du = np.minimum(np.abs(U - 0.5), 1.0 - np.abs(U - 0.5))
    canal_az = np.exp(-np.power(du / 0.16, 2.0))
    canal_el = np.exp(-np.power((h_pos - 0.18) / 0.18, 2.0))
    canal_glow = canal_az * canal_el * (0.60 + 0.40 * cloud)
    sky = sky + (col_pearl - sky) * (canal_glow * 0.44)[..., None]

    # Seamless horizon mist dissolve (no bright line)
    horizon_mist = np.power(1.0 - np.clip(h_pos / 0.24, 0.0, 1.0), 1.8)
    sky = sky * (1.0 - (horizon_mist * 0.78)[..., None]) + col_horiz * (horizon_mist * 0.78)[..., None]

    # Lower hemisphere bounce for PMREM (cool damp slate-green ground/water bounce)
    below = np.clip(-sin_e / 0.55, 0.0, 1.0)
    below = below * below * (3.0 - 2.0 * below)
    col_ground = np.array([0.27, 0.31, 0.30], dtype=np.float32)
    sky = sky * (1.0 - below[..., None]) + col_ground * below[..., None]

    img = Image.fromarray(np.clip(sky * 255.0, 0, 255).astype(np.uint8), mode="RGB")
    out_path = os.path.join(OUT_DIR, "rainy_sky_panorama.webp")
    img.save(out_path, "WEBP", quality=86, method=6)
    print(f"Saved {out_path}: {os.path.getsize(out_path) / 1024:.1f} KB")


def build_water_ripple_normal():
    """
    256x256 seamless tileable fine canal water ripple normal map.
    Horizontally elongated capillary ripples (higher frequency in Y than X) so reflections break into fine horizontal streaks!
    """
    S = 256
    h1 = tileable_fft_fbm(S, S, beta=2.05, seed=411, scale_x=0.55, scale_y=1.65, min_freq=3.0, max_freq=45)
    h2 = tileable_fft_fbm(S, S, beta=1.75, seed=412, scale_x=0.75, scale_y=2.15, min_freq=8.0, max_freq=92)
    height = h1 * 0.60 + h2 * 0.40

    dx = (np.roll(height, -1, axis=1) - np.roll(height, 1, axis=1)) * 0.5
    dy = (np.roll(height, -1, axis=0) - np.roll(height, 1, axis=0)) * 0.5

    strength = 1.75
    nx = -dx * strength
    ny = -dy * strength
    nz = np.ones_like(height)
    inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz + 1e-8)
    nx *= inv_len
    ny *= inv_len
    nz *= inv_len

    rgb = np.stack([nx * 0.5 + 0.5, ny * 0.5 + 0.5, nz * 0.5 + 0.5], axis=-1)
    img = Image.fromarray(np.clip(rgb * 255.0, 0, 255).astype(np.uint8), mode="RGB")
    out_path = os.path.join(OUT_DIR, "water_ripple_normal.webp")
    img.save(out_path, "WEBP", quality=88, method=6)
    print(f"Saved {out_path}: {os.path.getsize(out_path) / 1024:.1f} KB")


def build_mountain_canopy_band():
    """
    2048x256 seamless horizontal RGBA feathered forest ridge silhouette strip.
    Uses layered organic foliage clusters + 2D fBm leaf edge erosion (zero sine-wave hatching!).
    """
    W, H = 2048, 256
    rng = np.random.default_rng(888)

    alpha = np.zeros((H, W), dtype=np.float32)
    shade = np.full((H, W), 0.48, dtype=np.float32)
    leaf_noise = tileable_fft_fbm(H, W, beta=1.65, seed=889, scale_x=1.0, scale_y=1.0, min_freq=10.0, max_freq=110)
    leaf_noise_01 = 0.5 + 0.5 * np.tanh(leaf_noise * 0.85)

    # Layer 520 overlapping organic pine & broadleaf crowns wrapping seamlessly in X
    for i in range(520):
        cx = rng.uniform(0, W)
        tree_h = rng.uniform(46, 158)
        tree_w = rng.uniform(10, 28)
        is_pine = rng.random() < 0.38
        base_y = H - rng.uniform(6, 44)
        top_y = max(18.0, base_y - tree_h)
        tree_shade = rng.uniform(0.28, 0.78)

        # Build each tree out of 5-9 organic circular foliage puffs (no geometric cones or hatching!)
        n_puffs = 6 if is_pine else 5
        for p in range(n_puffs):
            tp = p / max(1, n_puffs - 1)
            py = top_y + tp * (base_y - top_y) * 0.78
            if is_pine:
                pr = tree_w * (0.28 + 0.78 * tp) * rng.uniform(0.75, 1.15)
                px = cx + rng.uniform(-0.22, 0.22) * pr
            else:
                envelope = math.sin(max(0.15, tp * 0.88 + 0.12) * math.pi)
                pr = tree_w * (0.48 + 0.65 * envelope) * rng.uniform(0.78, 1.18)
                px = cx + rng.uniform(-0.55, 0.55) * tree_w * 0.65

            ir = int(math.ceil(pr * 1.35)) + 2
            y0 = max(0, int(py - ir))
            y1 = min(H, int(py + ir + 1))
            if y1 <= y0:
                continue
            yy = (np.arange(y0, y1)[:, None].astype(np.float32) - py)
            dx_arr = np.arange(-ir, ir + 1, dtype=np.float32)
            cols = (int(round(px)) + dx_arr.astype(np.int32)) % W

            dist_n = np.sqrt((dx_arr[None, :] / (pr * 1.05)) ** 2 + (yy / (pr * 0.88)) ** 2)
            local_n = leaf_noise[y0:y1, cols] * 0.24
            puff_a = np.clip((1.0 - (dist_n + local_n)) * 3.6, 0.0, 1.0)

            blend = np.clip(puff_a * 0.78, 0.0, 1.0)
            local_sh = tree_shade * (0.72 + 0.36 * (1.0 - tp))
            shade[y0:y1, cols] = shade[y0:y1, cols] * (1.0 - blend) + local_sh * blend
            alpha[y0:y1, cols] = np.maximum(alpha[y0:y1, cols], puff_a)

    # Solid opaque base along bottom 26% to fuse seamlessly with the 3D mountain ridge
    y_norm = np.linspace(0.0, 1.0, H)[:, None]
    base_fill = np.clip((y_norm - 0.66) / 0.16, 0.0, 1.0)
    alpha = np.maximum(alpha, base_fill)

    # Cool rainy grey-green pine/camphor forest canopy RGB
    s_val = np.clip(shade * (0.80 + 0.36 * leaf_noise_01), 0.16, 0.92)
    r = (0.17 + 0.22 * s_val) * 255.0
    g = (0.23 + 0.25 * s_val) * 255.0
    b = (0.21 + 0.23 * s_val) * 255.0
    a = np.clip(alpha * 255.0, 0, 255)

    rgba = np.stack([r, g, b, a], axis=-1).astype(np.uint8)
    img = Image.fromarray(rgba, mode="RGBA")
    out_path = os.path.join(OUT_DIR, "mountain_canopy_band.webp")
    img.save(out_path, "WEBP", quality=84, method=6)
    print(f"Saved {out_path}: {os.path.getsize(out_path) / 1024:.1f} KB")


if __name__ == "__main__":
    build_rainy_sky_panorama()
    build_water_ripple_normal()
    build_mountain_canopy_band()
