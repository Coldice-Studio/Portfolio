/**
 * Pure Monochrome Rain-Washed Song-Ink 3D World (v17)
 * 尚淡爱润 · 山脚伏低聚落 · 以空为实山腰雾 · 全域落雨与雨碎倒影
 * =========================================================================
 * Grounded directly in the core principles of authentic Chinese aesthetics:
 * 1. PURE MONOCHROME BLACK, WHITE, FIVE-TONE SUMI GRAY & WET INK-SLATE
 *    ("剥离浮华后的淡与润" — ZERO red lanterns, ZERO red umbrellas, ZERO bright
 *     colored flowers/trees, ZERO artificial Tyndall god-ray spotlights!)
 * 2. HUMBLE STEPPED-UP HUIZHOU ARCHITECTURE NESTLED AT THE MOUNTAIN FOOT
 *    ("屋舍沿着山势与河湾伏低身段，屋瓦连片铺开，如从山根自然长出来一样"):
 *    44 organically grouped, non-repetitive buildings across 3–4 rising foothill
 *    tiers (6 distinct architectural archetypes including real 3D Moon-Gate
 *    courtyard walls, tiered Matouqiang houses, L-shaped halls, Suzhou flower
 *    windows, corner pavilions, and stone-stepped waterside cottages).
 * 3. FLOATING MOUNTAIN-WAIST CLOUD BELT ("以空为实 · 故意遮住山脚，让山峰浮在半空"):
 *    Pure white/pale-ink drifting mist bands hugging the mountain waists & outer
 *    flanks (ZERO empty bare map sides, ZERO artificial spotlight beams!).
 * 4. RAIN EVERYWHERE ("雨水不是只打在河里的"):
 *    - 420 fine monochrome rain threads falling across the entire 3D world;
 *    - Animated raindrop mist-splashes sparkling organically on dark tiled roofs,
 *      stone arch bridges, stone quays & flagstone walkways;
 *    - Delicate eave water-droplets (檐角滴水) slipping off dark overhanging roofs;
 *    - Wet rain-glistening specular sheen on tiles, wet stone & dark aged timber;
 *    - Live 3D planar mirror water reflections shattered softly by concentric
 *      raindrop rings ("实桥和虚影拼成一个摇晃的圆，一滴雨落下，倒影就碎成一片淡墨").
 * 5. Full 360° Free Orbit Drag + Mouse-Wheel Zoom + "漫游长卷" + "俯瞰云雾"!
 * 6. 100% offline-safe on `file:///` (uses window.SCENE_THUMBS + procedural assets).
 */
(function () {
  "use strict";

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeNoise2D(seed) {
    const rand = mulberry32(seed);
    const perm = new Uint8Array(512);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = p[i]; p[i] = p[j]; p[j] = tmp;
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const lerp = (a, b, t) => a + (b - a) * t;
    const grad = (h, x, y) => {
      const g = h & 7;
      const u = g < 4 ? x : y, v = g < 4 ? y : x;
      return ((g & 1) ? -u : u) + ((g & 2) ? -2 * v : 2 * v);
    };
    function n2(x, y) {
      const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
      const xf = x - Math.floor(x), yf = y - Math.floor(y);
      const u = fade(xf), v = fade(yf);
      const aa = perm[perm[X] + Y], ab = perm[perm[X] + Y + 1];
      const ba = perm[perm[X + 1] + Y], bb = perm[perm[X + 1] + Y + 1];
      return lerp(lerp(grad(aa, xf, yf), grad(ba, xf - 1, yf), u), lerp(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u), v) * 0.5 + 0.5;
    }
    function fbm(x, y, oct) {
      let val = 0, amp = 0.5, freq = 1;
      for (let i = 0; i < (oct || 4); i++) { val += n2(x * freq, y * freq) * amp; freq *= 2.02; amp *= 0.5; }
      return val;
    }
    function ridged(x, y, oct) {
      let val = 0, amp = 0.55, freq = 1, weight = 1;
      for (let i = 0; i < (oct || 4); i++) {
        let s = 1.0 - Math.abs(n2(x * freq, y * freq) * 2.0 - 1.0);
        s = s * s * weight;
        weight = Math.max(0.25, Math.min(1, s * 1.8));
        val += s * amp; freq *= 2.06; amp *= 0.5;
      }
      return val;
    }
    return { fbm, ridged };
  }

  /* ----------------------------------------------------------------------- */
  /* WINDING FOOTHILL RIVER CURVE & STEPPED HILLSIDE TERRAIN (JS == GLSL!)   */
  /* ----------------------------------------------------------------------- */
  function riverCenterX(z) {
    if (z >= 18) return 0;
    const d = 18 - z;
    const ramp = Math.min(1, d / 28);
    const ease = ramp * ramp * (3 - 2 * ramp);
    return ease * (Math.sin(d * 0.030) * 10.2 + Math.sin(d * 0.014) * 3.8);
  }

  function riverHalfWidth(z) {
    const b1  = Math.exp(-Math.pow((z + 96) / 14, 2)) * 2.4;
    const b2  = Math.exp(-Math.pow((z + 116) / 14, 2)) * 2.4;
    const bay = Math.exp(-Math.pow((z + 142) / 24, 2)) * 15.2;
    return 11.6 - b1 - b2 + bay;
  }

  function riverTangentAngle(z) {
    const dx = riverCenterX(z - 4) - riverCenterX(z + 4);
    return Math.atan2(dx, -8);
  }

  const TERRAIN_NOISE = makeNoise2D(1307);

  // Flat Two-Tier Stepped Suzhou Town Bench + Surrounding Foothill Slopes ONLY Outside Town ("屋舍坐稳两级青石台地，绝不半陷土里；外山坡缓起松竹入雾!")
  function getTerrainHeight(x, z) {
    const cx = riverCenterX(z);
    const hw = riverHalfWidth(z);
    const dx = x - cx;
    const distFromBank = Math.abs(dx) - hw;

    // Grounded Central Stone Island in the back terminus lake bay (z = -142, Chapter VII · 湖心榫卯阁)
    const islX = riverCenterX(-142);
    const islD = Math.hypot(x - islX, z + 142);
    let islandY = -3.0;
    if (islD < 15.2) {
      const t = Math.max(0, Math.min(1, (14.6 - islD) / 3.2));
      islandY = -2.2 + t * t * (3 - 2 * t) * 3.28; // Flat top ~1.08 cleanly beneath 1.42 island flagstone deck
    }

    if (distFromBank < -0.5) return Math.max(-2.2, islandY);

    // Crisp riverside embankment rise up to flat Lower Town bench (y = 1.10, cleanly beneath 1.24 blue-stone plaza!)
    const bankT = Math.max(0, Math.min(1, (distFromBank + 0.5) / 0.85));
    let h = -2.2 + bankT * bankT * (3 - 2 * bankT) * 3.30;

    // Step neatly up to Upper Town bench (y = 1.88, cleanly beneath 2.00 upper blue-stone plaza!) at distFromBank = 23.2..24.4
    if (distFromBank > 23.2) {
      const stepT = Math.max(0, Math.min(1, (distFromBank - 23.2) / 1.2));
      h = 1.10 + stepT * stepT * (3 - 2 * stepT) * 0.78;
    }

    // Surrounding Foothill Mountain Slopes ONLY start rising OUTSIDE the 40.5m town stone boundary (ZERO houses sinking into hills!)
    if (distFromBank > 40.5) {
      const landD = distFromBank - 40.5;
      const slopeT = Math.min(1, landD / 34.0);
      const slopeEase = slopeT * slopeT * (3 - 2 * slopeT);
      const roll = TERRAIN_NOISE.fbm(x * 0.028 + 1.5, z * 0.026 - 0.8, 3);
      h += slopeEase * (11.5 + roll * 5.2);

      if (landD > 30.0) {
        const mr = Math.min(1, (landD - 30.0) / 52.0);
        const me = mr * mr * (3 - 2 * mr);
        const r = TERRAIN_NOISE.ridged(x * 0.015 + 2.2, z * 0.014 - 1.1, 4);
        const f = TERRAIN_NOISE.fbm(x * 0.028, z * 0.026, 3);
        h += me * (r * 24.0 + f * 11.0);
      }
    }

    // Gentle natural rolling lakeside hills behind terminus lake (z < -180 — smooth slope, ZERO sheer grey wall!)
    if (z < -180) {
      const bz = Math.min(1, (-180 - z) / 86.0);
      const bEase = bz * bz * (3 - 2 * bz);
      const rollB = TERRAIN_NOISE.fbm(x * 0.022 + 2.1, z * 0.022, 3);
      h = Math.max(h, -0.4 + bEase * (12.5 + rollB * 6.0));
    }

    // Natural front harbor shoreline taper: crisp quay edge inside town (<=40.5m), organic curved mossy headland sloping gently into water outside town (ZERO sharp cut/cliff wedge!)
    if (distFromBank <= 40.5) {
      if (z > 15.2) {
        const frontT = Math.min(1, (z - 15.2) / 2.6);
        const fe = frontT * frontT * (3 - 2 * frontT);
        h = h * (1 - fe) + (-2.2) * fe;
      }
    } else {
      const shoreCurve = 2.0 + TERRAIN_NOISE.fbm(x * 0.032 + 4.1, z * 0.025, 2) * 8.5 - Math.min(14.0, (distFromBank - 40.5) * 0.16);
      if (z > shoreCurve) {
        const ft = Math.min(1, (z - shoreCurve) / 28.0);
        const fe = ft * ft * (3 - 2 * ft);
        h = h * (1 - fe) + (-2.4) * fe;
      }
    }

    return Math.max(h, islandY);
  }

  /* ----------------------------------------------------------------------- */
  /* PHYSICALLY-BASED RAINY JIANGNAN PBR TEXTURE & IBL GENERATORS (v23)      */
  /* Metalness = 0.0 everywhere! Wet sheen via Roughness + Clearcoat + IBL   */
  /* ----------------------------------------------------------------------- */

  // Helper: Convert grayscale height array (w x h, 0..1) into tangent-space NormalMap CanvasTexture
  // Optional puddleMask flattens normals smoothly to (0.5, 0.5, 1.0) inside water puddles!
  function buildNormalTextureFromHeight(heightArr, w, h, strength, puddleMask) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const str = strength || 2.0;
    for (let y = 0; y < h; y++) {
      const ym = (y - 1 + h) % h, yp = (y + 1) % h;
      for (let x = 0; x < w; x++) {
        const xm = (x - 1 + w) % w, xp = (x + 1) % w;
        const idx = y * w + x;
        const dx = (heightArr[y * w + xp] - heightArr[y * w + xm]) * str;
        const dy = (heightArr[yp * w + x] - heightArr[ym * w + x]) * str;
        let nx = -dx, ny = -dy, nz = 1.0;
        const invL = 1.0 / Math.hypot(nx, ny, nz);
        nx *= invL; ny *= invL; nz *= invL;
        if (puddleMask) {
          // Puddle Flattening ("水洼同步压平法线"): smoothly flatten puddle zones to pure upward (0,0,1)!
          const pm = puddleMask[idx];
          nx *= (1.0 - pm);
          ny *= (1.0 - pm);
          nz = nz + (1.0 - nz) * pm;
        }
        const o = idx * 4;
        d[o]     = Math.max(0, Math.min(255, Math.round((nx * 0.5 + 0.5) * 255)));
        d[o + 1] = Math.max(0, Math.min(255, Math.round((ny * 0.5 + 0.5) * 255)));
        d[o + 2] = Math.max(0, Math.min(255, Math.round((nz * 0.5 + 0.5) * 255)));
        d[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
    return tex;
  }

  // Procedural Overcast Rainy-Sky IBL Environment (PMREMGenerator — 70% of authentic rainy realism!)
  function createOvercastEnvironment(renderer) {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 256;
    const ctx = c.getContext("2d");
    const rand = mulberry32(9091);

    // Low-saturation overcast rainy sky dome -> brooding dark wet slate ground reflection
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0.00, "#adb8be"); // Quiet cool-grey cloud zenith
    g.addColorStop(0.28, "#cdd6da"); // Luminous silver overcast mid-sky (reflects softly in wet tiles & puddles!)
    g.addColorStop(0.50, "#c6ced1"); // Exact horizon fog color (#C6CED1)
    g.addColorStop(0.56, "#4d5454"); // Distant misty tree-line / roofs
    g.addColorStop(1.00, "#232828"); // Deep wet slate ground bounce
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle soft bright overcast cloud-breaks in upper sky so wet puddles & wet curved tiles catch liquid sheen!
    for (let i = 0; i < 24; i++) {
      const px = rand() * 512, py = 16 + rand() * 88, rx = 38 + rand() * 82, ry = 10 + rand() * 24;
      const cg = ctx.createRadialGradient(px, py, 2, px, py, rx);
      cg.addColorStop(0, "rgba(234,240,242,0.44)");
      cg.addColorStop(1, "rgba(234,240,242,0)");
      ctx.save(); ctx.translate(px, py); ctx.scale(1, ry / rx);
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    const envTex = new THREE.CanvasTexture(c);
    envTex.encoding = THREE.sRGBEncoding;
    const envScene = new THREE.Scene();
    envScene.add(new THREE.Mesh(
      new THREE.SphereGeometry(40, 24, 16),
      new THREE.MeshBasicMaterial({ map: envTex, side: THREE.BackSide })
    ));
    const pmrem = new THREE.PMREMGenerator(renderer);
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    envTex.dispose();
    return rt.texture;
  }

  // World-Y Rising Dampness & Moss + Optional Animated Puddle Raindrop Normal Ripples (onBeforeCompile!)
  function applyWorldDampShader(mat, uTimeUniform, opts) {
    const cfg = opts || {};
    const dampHeight = cfg.dampHeight !== undefined ? cfg.dampHeight : 1.75;
    const dampStrength = cfg.dampStrength !== undefined ? cfg.dampStrength : 0.42;
    const hasPuddleRipples = !!cfg.puddleRipples;

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uTimeUniform;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vDampWorldPos;")
        .replace(
          "#include <project_vertex>",
          "#include <project_vertex>\nvDampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;"
        );

      const fragHeader = `
        uniform float uTime;
        varying vec3 vDampWorldPos;
        float wdHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wdNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(wdHash(i), wdHash(i + vec2(1.0, 0.0)), f.x), mix(wdHash(i + vec2(0.0, 1.0)), wdHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        vec2 wdPuddleRippleGrad(vec2 p, float t) {
          vec2 cell = floor(p * 1.15);
          vec2 f = fract(p * 1.15) - 0.5;
          float cyc = fract(t * 0.65 + wdHash(cell) * 6.283);
          vec2 cPos = vec2(wdHash(cell + 19.3) - 0.5, wdHash(cell + 41.7) - 0.5) * 0.52;
          vec2 dv = f - cPos;
          float d = length(dv) + 0.0001;
          float ring = sin((d - cyc * 0.46) * 42.0) * exp(-abs(d - cyc * 0.46) * 18.0) * (1.0 - cyc);
          return (dv / d) * ring;
        }
      `;
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n" + fragHeader);

      if (dampHeight > 0.01) {
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          float wdN = wdNoise(vDampWorldPos.xz * 0.65) * 0.55 + wdNoise(vDampWorldPos.xz * 1.8) * 0.25;
          float wdMask = clamp(1.0 - (vDampWorldPos.y - 0.85) / (${dampHeight.toFixed(2)} + wdN * 0.85), 0.0, 1.0);
          wdMask = wdMask * wdMask;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.46, 0.52, 0.47), wdMask * ${dampStrength.toFixed(2)});`
        );
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <roughnessmap_fragment>",
          `#include <roughnessmap_fragment>
          float wdRN = wdNoise(vDampWorldPos.xz * 0.65) * 0.55;
          float wdRMask = clamp(1.0 - (vDampWorldPos.y - 0.85) / (${dampHeight.toFixed(2)} + wdRN * 0.85), 0.0, 1.0);
          roughnessFactor = clamp(roughnessFactor - wdRMask * wdRMask * 0.26, 0.05, 0.98);`
        );
      }

      if (hasPuddleRipples) {
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
          float pudMask = smoothstep(0.24, 0.06, roughnessFactor);
          if (pudMask > 0.01) {
            vec2 rg = wdPuddleRippleGrad(vDampWorldPos.xz, uTime) + wdPuddleRippleGrad(vDampWorldPos.xz * 1.48 + vec2(4.7, 8.2), uTime * 1.15) * 0.7;
            normal = normalize(normal + vec3(rg.x, 0.0, rg.y) * 0.14 * pudMask);
          }`
        );
      }
    };
    return mat;
  }

  // 1. Rain-Soaked Deep Ink-Slate Stone Masonry (PBR Albedo + Roughness + Normal)
  function createWetInkStoneTexture() {
    const w = 512, h = 512;
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    const rand = mulberry32(4109);
    ctx.fillStyle = "#484d50";
    ctx.fillRect(0, 0, w, h);
    const rows = 10, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = (r % 2) * -36;
      while (x < w + 60) {
        const bw = 58 + rand() * 56;
        const s = Math.floor(86 + rand() * 34);
        ctx.fillStyle = `rgb(${s},${s + 3},${s + 5})`;
        ctx.fillRect(x + 2, r * rh + 2, bw - 4, rh - 4);
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = `rgba(18,22,25,${0.08 + rand() * 0.12})`;
          ctx.fillRect(x + 4 + rand() * (bw - 14), r * rh + 4 + rand() * (rh - 8), 8 + rand() * 20, 1.5 + rand() * 2.4);
        }
        ctx.strokeStyle = `rgba(14,18,20,${0.58 + rand() * 0.24})`;
        ctx.lineWidth = 2.0;
        ctx.strokeRect(x + 1.5, r * rh + 1.5, bw - 3, rh - 3);
        x += bw;
      }
    }
    const damp = ctx.createLinearGradient(0, h * 0.45, 0, h);
    damp.addColorStop(0, "rgba(18,24,22,0)");
    damp.addColorStop(0.55, "rgba(20,27,25,0.42)");
    damp.addColorStop(1, "rgba(12,18,16,0.74)");
    ctx.fillStyle = damp; ctx.fillRect(0, h * 0.45, w, h * 0.55);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
    return tex;
  }

  // 2. Wet Xiaoqingwa Dark Clay Roof Tiles PBR ("湿润黛瓦": #1B1E21~#282C30, Crown R 0.34, Trough R 0.85, Curved Barrel Normal!)
  function createChineseTileRoofPBR() {
    const w = 512, h = 512;
    const ac = document.createElement("canvas"); ac.width = w; ac.height = h;
    const actx = ac.getContext("2d");
    const rc = document.createElement("canvas"); rc.width = w; rc.height = h;
    const rctx = rc.getContext("2d");
    const heights = new Float32Array(w * h);
    const rand = mulberry32(7731);

    const cols = 22, cw = w / cols;
    const rows = 16, rh = h / rows;

    // Albedo + Roughness + True Curved Barrel-Tile Heightfield!
    actx.fillStyle = "#1b1e21"; actx.fillRect(0, 0, w, h);
    rctx.fillStyle = "rgb(218,218,218)"; rctx.fillRect(0, 0, w, h); // Troughs matte ~0.85

    for (let i = 0; i < cols; i++) {
      const gx = i * cw;
      const ag = actx.createLinearGradient(gx, 0, gx + cw, 0);
      ag.addColorStop(0.0, "#121518");
      ag.addColorStop(0.30, "#24282c");
      ag.addColorStop(0.50, "#2d3237"); // Wet tile crown #282C30 range
      ag.addColorStop(0.74, "#1e2226");
      ag.addColorStop(1.0, "#101215");
      actx.fillStyle = ag; actx.fillRect(gx, 0, cw, h);

      // Roughness: wet curved crown ~0.35 (rgb 90), deep mossy trough ~0.86 (rgb 220)!
      const rg = rctx.createLinearGradient(gx, 0, gx + cw, 0);
      rg.addColorStop(0.0, "rgb(225,225,225)");
      rg.addColorStop(0.28, "rgb(112,112,112)");
      rg.addColorStop(0.50, "rgb(88,88,88)");
      rg.addColorStop(0.74, "rgb(118,118,118)");
      rg.addColorStop(1.0, "rgb(225,225,225)");
      rctx.fillStyle = rg; rctx.fillRect(gx, 0, cw, h);
    }

    for (let r = 0; r < rows; r++) {
      const ry = r * rh;
      // Baked deep tile-overlap AO shadow strip!
      actx.fillStyle = "rgba(8, 10, 12, 0.72)"; actx.fillRect(0, ry, w, 4.0);
      rctx.fillStyle = "rgb(232,232,232)"; rctx.fillRect(0, ry, w, 4.0);
      for (let i = 0; i < cols; i++) {
        if (rand() > 0.55) {
          actx.fillStyle = rand() > 0.65 ? "rgba(32, 42, 34, 0.22)" : `rgba(88, 96, 102, ${0.06 + rand() * 0.08})`;
          actx.fillRect(i * cw + 2, ry + 5, cw - 4, rh - 7);
        }
      }
    }
    // Round eave drip-tile medallions (瓦当) along bottom edge
    for (let i = 0; i < cols; i++) {
      actx.fillStyle = "rgba(155, 162, 168, 0.34)";
      actx.beginPath(); actx.arc(i * cw + cw * 0.5, h - 8, cw * 0.33, 0, Math.PI * 2); actx.fill();
    }

    // Populate pixel-accurate curved barrel-tile heightfield for crisp NormalMap!
    for (let y = 0; y < h; y++) {
      const rowFrac = (y % rh) / rh;
      const overlapRamp = rowFrac * 0.34;
      for (let x = 0; x < w; x++) {
        const colFrac = (x % cw) / cw;
        const arch = Math.sin(colFrac * Math.PI);
        heights[y * w + x] = arch * 0.72 + overlapRamp;
      }
    }

    const map = new THREE.CanvasTexture(ac);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
    const roughnessMap = new THREE.CanvasTexture(rc);
    roughnessMap.wrapS = THREE.RepeatWrapping; roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.anisotropy = 4;
    const normalMap = buildNormalTextureFromHeight(heights, w, h, 3.2, null);
    return { map, roughnessMap, normalMap };
  }

  // 3. Weathered Peeling Suzhou White Lime Plaster PBR ("斑驳粉墙": #C6C7C2~#D4D3CE — NEVER #FFFFFF! Peeling patches + rain streaks!)
  function createHuizhouPlasterPBR() {
    const w = 512, h = 512;
    const ac = document.createElement("canvas"); ac.width = w; ac.height = h;
    const actx = ac.getContext("2d");
    const rc = document.createElement("canvas"); rc.width = w; rc.height = h;
    const rctx = rc.getContext("2d");
    const heights = new Float32Array(w * h);
    const rand = mulberry32(8813);

    // Restrained overcast lime base #CECFCA (strictly within #C6C7C2 ~ #D4D3CE!)
    actx.fillStyle = "#cecfca"; actx.fillRect(0, 0, w, h);
    rctx.fillStyle = "rgb(232,232,232)"; rctx.fillRect(0, 0, w, h); // Dry lime R ~0.91
    heights.fill(0.75);

    // Subtle organic mottled lime aging & mineral plaster texture
    for (let i = 0; i < 130; i++) {
      const px = rand() * w, py = rand() * h, pr = 14 + rand() * 72;
      const g = actx.createRadialGradient(px, py, 2, px, py, pr);
      const d = rand() > 0.42 ? 168 : 214;
      g.addColorStop(0, `rgba(${d},${d},${d - 3},${0.10 + rand() * 0.14})`);
      g.addColorStop(1, `rgba(${d},${d},${d - 3},0)`);
      actx.fillStyle = g; actx.beginPath(); actx.arc(px, py, pr, 0, Math.PI * 2); actx.fill();
    }

    // Authentic natural peeling plaster patches revealing weathered grey under-brick ("自然剥落斑驳", Image 3!)
    for (let p = 0; p < 14; p++) {
      const px = 28 + rand() * (w - 56), py = 80 + rand() * (h - 140);
      const rx = 14 + rand() * 34, ry = 10 + rand() * 26;
      actx.save();
      actx.beginPath();
      for (let a = 0; a < 9; a++) {
        const ang = (a / 9) * Math.PI * 2;
        const rr = 0.65 + rand() * 0.45;
        const vx = px + Math.cos(ang) * rx * rr, vy = py + Math.sin(ang) * ry * rr;
        if (a === 0) actx.moveTo(vx, vy); else actx.lineTo(vx, vy);
      }
      actx.closePath();
      actx.fillStyle = rand() > 0.45 ? "rgba(104, 108, 105, 0.56)" : "rgba(130, 132, 126, 0.48)";
      actx.fill();
      actx.strokeStyle = "rgba(74, 78, 76, 0.35)"; actx.lineWidth = 1.5; actx.stroke();
      actx.restore();
      // Slightly recessed height for peeled patches
      const x0 = Math.max(0, Math.floor(px - rx)), x1 = Math.min(w - 1, Math.ceil(px + rx));
      const y0 = Math.max(0, Math.floor(py - ry)), y1 = Math.min(h - 1, Math.ceil(py + ry));
      for (let yy = y0; yy <= y1; yy++) {
        for (let xx = x0; xx <= x1; xx++) {
          if (Math.hypot((xx - px) / rx, (yy - py) / ry) < 0.72) heights[yy * w + xx] = 0.42;
        }
      }
    }

    // Rainwater vertical dark-ink streaks dripping from eaves & lowering roughness in damp paths
    const topWash = actx.createLinearGradient(0, 0, 0, 165);
    topWash.addColorStop(0, "rgba(26,30,32,0.58)");
    topWash.addColorStop(0.45, "rgba(42,46,48,0.22)");
    topWash.addColorStop(1, "rgba(42,46,48,0)");
    actx.fillStyle = topWash; actx.fillRect(0, 0, w, 165);

    for (let s = 0; s < 48; s++) {
      const sx = rand() * w, slen = 58 + rand() * 215, sw = 4 + rand() * 14;
      const sg = actx.createLinearGradient(sx, 0, sx, slen);
      sg.addColorStop(0, `rgba(34,38,40,${0.18 + rand() * 0.24})`);
      sg.addColorStop(1, "rgba(34,38,40,0)");
      actx.fillStyle = sg; actx.fillRect(sx, 0, sw, slen);

      const rg = rctx.createLinearGradient(sx, 0, sx, slen);
      rg.addColorStop(0, "rgba(165,165,165,0.65)");
      rg.addColorStop(1, "rgba(165,165,165,0)");
      rctx.fillStyle = rg; rctx.fillRect(sx, 0, sw, slen);
    }

    // Damp mossy wall-base darkening & lower roughness (R ~0.64)
    const botWash = actx.createLinearGradient(0, h - 150, 0, h);
    botWash.addColorStop(0, "rgba(32,38,34,0)");
    botWash.addColorStop(0.55, "rgba(30,38,32,0.34)");
    botWash.addColorStop(1, "rgba(24,32,26,0.66)");
    actx.fillStyle = botWash; actx.fillRect(0, h - 150, w, 150);

    const botR = rctx.createLinearGradient(0, h - 150, 0, h);
    botR.addColorStop(0, "rgba(164,164,164,0)");
    botR.addColorStop(1, "rgba(164,164,164,0.85)");
    rctx.fillStyle = botR; rctx.fillRect(0, h - 150, w, 150);

    // Fine lime mineral micro-grain on heightfield
    for (let i = 0; i < heights.length; i++) heights[i] += (rand() - 0.5) * 0.08;

    const map = new THREE.CanvasTexture(ac);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.ClampToEdgeWrapping; map.anisotropy = 4;
    const roughnessMap = new THREE.CanvasTexture(rc);
    roughnessMap.wrapS = THREE.RepeatWrapping; roughnessMap.wrapT = THREE.ClampToEdgeWrapping; roughnessMap.anisotropy = 4;
    const normalMap = buildNormalTextureFromHeight(heights, w, h, 1.35, null);
    return { map, roughnessMap, normalMap };
  }

  // 4. Pure Monochrome Carved Lattice Window
  function createMonochromeLatticeWindowTexture() {
    const w = 256, h = 256;
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 12, w * 0.5, h * 0.5, 165);
    bg.addColorStop(0, "#4c5256"); bg.addColorStop(0.62, "#262b2e"); bg.addColorStop(1, "#121416");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#1b1410"; ctx.lineWidth = 18; ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.strokeStyle = "#2b2019"; ctx.lineWidth = 7; ctx.strokeRect(32, 32, w - 64, h - 64);
    ctx.beginPath(); ctx.moveTo(w / 2, 18); ctx.lineTo(w / 2, h - 18); ctx.moveTo(18, h / 2); ctx.lineTo(w - 18, h / 2); ctx.stroke();
    ctx.lineWidth = 4;
    for (let gx = 64; gx < w; gx += 64) { ctx.beginPath(); ctx.moveTo(gx, 32); ctx.lineTo(gx, h - 32); ctx.stroke(); }
    for (let gy = 64; gy < h; gy += 64) { ctx.beginPath(); ctx.moveTo(32, gy); ctx.lineTo(w - 32, gy); ctx.stroke(); }
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(w / 2, 48); ctx.lineTo(w - 48, h / 2); ctx.lineTo(w / 2, h - 48); ctx.lineTo(48, h / 2); ctx.closePath(); ctx.stroke();
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4; return tex;
  }

  function createOctagonalWindowTexture() {
    const s = 256;
    const c = document.createElement("canvas"); c.width = s; c.height = s;
    const ctx = c.getContext("2d");
    const cx = s / 2, cy = s / 2, r = 108;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, r);
    bg.addColorStop(0, "#5c6266"); bg.addColorStop(0.65, "#2b3033"); bg.addColorStop(1, "#141719");
    ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = "#16191c"; ctx.lineWidth = 14; ctx.stroke();
    ctx.strokeStyle = "#14171a"; ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92); ctx.lineTo(cx - Math.cos(a) * r * 0.92, cy - Math.sin(a) * r * 0.92); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 44, 0, Math.PI * 2); ctx.stroke();
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; return tex;
  }

  // 5. Aged Suzhou Chestnut Timber PBR ("老栗壳木": Dry #3A2C22 -> Wet Bottom #1A1410, Vertical Grain Normal + Roughness!)
  function createWetOldTimberPBR() {
    const w = 256, h = 256;
    const ac = document.createElement("canvas"); ac.width = w; ac.height = h;
    const actx = ac.getContext("2d");
    const rc = document.createElement("canvas"); rc.width = w; rc.height = h;
    const rctx = rc.getContext("2d");
    const heights = new Float32Array(w * h);
    const rand = mulberry32(3197);

    actx.fillStyle = "#3a2c22"; actx.fillRect(0, 0, w, h);
    rctx.fillStyle = "rgb(192,192,192)"; rctx.fillRect(0, 0, w, h); // Upper wood R ~0.75

    for (let x = 0; x < w; x += 24) {
      const v = Math.floor(46 + rand() * 16);
      actx.fillStyle = `rgb(${v + 12},${v - 2},${v - 12})`; // Warm-dark aged #3A2C22 chestnut!
      actx.fillRect(x + 1, 0, 22, h);
      actx.fillStyle = "rgba(12,9,7,0.75)"; actx.fillRect(x, 0, 2, h);
      for (let g = 0; g < 8; g++) {
        const gx = x + 3 + rand() * 18;
        actx.fillStyle = "rgba(22,16,12,0.22)"; actx.fillRect(gx, 0, 1.2, h);
      }
    }
    // Lower rain-splashed dark glossy base (#1A1410, R ~0.35!)
    const wg = actx.createLinearGradient(0, h * 0.62, 0, h);
    wg.addColorStop(0, "rgba(26,20,16,0)"); wg.addColorStop(1, "rgba(20,15,12,0.72)");
    actx.fillStyle = wg; actx.fillRect(0, h * 0.62, w, h * 0.38);

    const wrg = rctx.createLinearGradient(0, h * 0.62, 0, h);
    wrg.addColorStop(0, "rgba(92,92,92,0)"); wrg.addColorStop(1, "rgba(92,92,92,0.92)");
    rctx.fillStyle = wrg; rctx.fillRect(0, h * 0.62, w, h * 0.38);

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const seam = (x % 24) < 2 ? 0.15 : 0.72;
        const grain = Math.sin(x * 1.4 + Math.sin(y * 0.08) * 1.2) * 0.12;
        heights[y * w + x] = seam + grain;
      }
    }
    const map = new THREE.CanvasTexture(ac);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
    const roughnessMap = new THREE.CanvasTexture(rc);
    roughnessMap.wrapS = THREE.RepeatWrapping; roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.anisotropy = 4;
    const normalMap = buildNormalTextureFromHeight(heights, w, h, 2.2, null);
    return { map, roughnessMap, normalMap };
  }

  // 6. IMAGE-5 EXACT WET BLUE-STONE FLAGSTONE ALLEY PBR ("湿青石板" — Center Transverse Long Slabs + Flanking Broken Cobblestones + Puddle Flattening!)
  function createWetBlueFlagstonePBR() {
    const w = 512, h = 512;
    const ac = document.createElement("canvas"); ac.width = w; ac.height = h;
    const actx = ac.getContext("2d");
    const rc = document.createElement("canvas"); rc.width = w; rc.height = h;
    const rctx = rc.getContext("2d");
    const heights = new Float32Array(w * h);
    const puddleMask = new Float32Array(w * h);
    const rand = mulberry32(6143);
    const pNoise = makeNoise2D(4419);

    // Deep damp dark mossy mortar & aged crevice base (#151817)
    actx.fillStyle = "#151817"; actx.fillRect(0, 0, w, h);
    rctx.fillStyle = "rgb(184,184,184)"; rctx.fillRect(0, 0, w, h);
    heights.fill(0.16);

    // Helper: Paint an antique, century-worn stone slab/cobble with patina, hairline age cracks & mossy edges!
    const drawStone = (x, y, sw, sh, baseRgb, roughVal, heightVal) => {
      const [r0, g0, b0] = baseRgb;
      const sg = actx.createLinearGradient(x, y, x + sw, y + sh);
      sg.addColorStop(0, `rgb(${r0 + 7},${g0 + 7},${b0 + 5})`);
      sg.addColorStop(0.55, `rgb(${r0},${g0},${b0})`);
      sg.addColorStop(1, `rgb(${Math.max(16, r0 - 11)},${Math.max(18, g0 - 10)},${Math.max(18, b0 - 10)})`);
      actx.fillStyle = sg;
      actx.fillRect(x + 2, y + 2, sw - 4, sh - 4);

      // Aged stone mineral mottling & subtle weathered lichen/moss patina near seams ("古朴沧桑感")
      for (let m = 0; m < 6; m++) {
        const pick = rand();
        actx.fillStyle = pick > 0.65 ? "rgba(165,162,148,0.09)" : pick > 0.32 ? "rgba(28,38,30,0.16)" : "rgba(14,17,18,0.14)";
        actx.fillRect(x + 3 + rand() * Math.max(2, sw - 9), y + 3 + rand() * Math.max(2, sh - 9), 7 + rand() * 18, 3 + rand() * 9);
      }
      // Subtle mossy dark border clinging to stone edges
      if (rand() > 0.42) {
        actx.strokeStyle = "rgba(26,38,28,0.34)";
        actx.lineWidth = 2.0;
        actx.strokeRect(x + 3, y + 3, Math.max(1, sw - 6), Math.max(1, sh - 6));
      }
      // Occasional organic weathered hairline crack across century-old slabs
      if (sw > 60 && rand() > 0.64) {
        actx.strokeStyle = "rgba(16,19,20,0.42)";
        actx.lineWidth = 1.1;
        const cx0 = x + 12 + rand() * (sw - 24), cy0 = y + 3;
        actx.beginPath();
        actx.moveTo(cx0, cy0);
        actx.lineTo(cx0 + (rand() - 0.5) * 14, y + sh * 0.48);
        actx.lineTo(cx0 + (rand() - 0.5) * 18, y + sh - 3);
        actx.stroke();
      }

      const rv = Math.round(roughVal * 255);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(x + 2, y + 2, sw - 4, sh - 4);

      const x0 = Math.max(0, Math.floor(x + 2)), x1 = Math.min(w - 1, Math.ceil(x + sw - 2));
      const y0 = Math.max(0, Math.floor(y + 2)), y1 = Math.min(h - 1, Math.ceil(y + sh - 2));
      for (let yy = y0; yy <= y1; yy++) {
        const edgeY = Math.min(yy - y0, y1 - yy);
        for (let xx = x0; xx <= x1; xx++) {
          const edgeX = Math.min(xx - x0, x1 - xx);
          const bevel = Math.min(1, Math.min(edgeX, edgeY) / 3.4);
          heights[yy * w + xx] = 0.18 + bevel * heightVal + (rand() - 0.5) * 0.06;
        }
      }
    };

    // (A) CENTER MAIN PATH (x = 128..384): Antique Weathered Transverse Long Blue-Stone Slabs ("古朴横向大块长条石板", Image 5!)
    const mainX = 128, mainW = 256;
    let cy = 0;
    while (cy < h) {
      const sh = Math.min(h - cy, Math.round(42 + rand() * 24));
      if (sh < 20) break;
      const base = Math.floor(58 + rand() * 28);
      const warmPatina = Math.floor((rand() - 0.35) * 9); // Subtle century-worn warm stone/ochre patina!
      // Smoothly foot-worn glossy center slabs (roughness 0.22 ~ 0.34!)
      drawStone(mainX, cy, mainW, sh, [base + warmPatina, base + 4 + Math.floor(warmPatina * 0.6), base + 5], 0.22 + rand() * 0.12, 0.72);
      cy += sh;
    }

    // (B) FLANKING SHOULDERS (x = 0..124 & 388..512): Antique Irregular Broken Cobblestone Paving ("两侧衔接碎拼老石块", Image 5!)
    [[0, 124], [388, 124]].forEach(([sx0, swTotal]) => {
      const curbX = sx0 === 0 ? 102 : 388;
      for (let y = 0; y < h; y += 64) {
        const b = Math.floor(54 + rand() * 24);
        const wp = Math.floor((rand() - 0.4) * 8);
        drawStone(curbX, y, 22, 64, [b + wp, b + 4, b + 4], 0.32 + rand() * 0.14, 0.74);
      }
      const cobX0 = sx0 === 0 ? 0 : 412, cobW = 100;
      const cRows = 20, crh = h / cRows;
      for (let r = 0; r < cRows; r++) {
        let cx = cobX0;
        while (cx < cobX0 + cobW - 8) {
          const cw = Math.min(cobX0 + cobW - cx, Math.round(18 + rand() * 22));
          const b = Math.floor(46 + rand() * 26);
          const wp = Math.floor((rand() - 0.4) * 9);
          const mossTint = rand() > 0.50 ? 12 : 0; // Authentic aged moss between outer broken cobblestones!
          drawStone(cx, r * crh, cw, crh, [b + wp, b + 5 + mossTint, b + 4], 0.46 + rand() * 0.18, 0.62);
          cx += cw;
        }
      }
    });

    // (C) Subtle organic rain-damp stone darkening variation ONLY (NO bright glossy mirror puddles — pure matte antique stone!)
    const aImg = actx.getImageData(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const n = pNoise.fbm(x * 0.016, y * 0.014, 3);
        const dampPatch = Math.max(0, Math.min(1, (n - 0.44) / 0.36));
        const o = idx * 4;
        const darkScale = 1.0 - dampPatch * 0.22; // Quiet rain-darkened stone moisture (no shiny puddle reflection!)
        aImg.data[o]     = Math.round(aImg.data[o] * darkScale);
        aImg.data[o + 1] = Math.round(aImg.data[o + 1] * darkScale);
        aImg.data[o + 2] = Math.round(aImg.data[o + 2] * darkScale * 1.02);
      }
    }
    actx.putImageData(aImg, 0, 0);

    const map = new THREE.CanvasTexture(ac);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
    const normalMap = buildNormalTextureFromHeight(heights, w, h, 2.2, null);
    return { map, normalMap };
  }

  // 6. Suzhou Full-Height Lattice Doors ("满堂长窗 / 格扇门" — 步步锦 & 冰裂细木拼花!)
  function createSuzhouLongLatticeTexture() {
    const w = 512, h = 256;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    // Dark recessed interior shadow behind delicate chestnut-ink latticework
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1d2023"); bg.addColorStop(0.55, "#464b50"); bg.addColorStop(0.72, "#2a2624"); bg.addColorStop(1, "#1e1a18");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    const panels = 6, pw = w / panels;
    for (let p = 0; p < panels; p++) {
      const px = p * pw;
      // Lower solid wooden skirt board (裙板)
      ctx.fillStyle = "#2b2421";
      ctx.fillRect(px + 4, h * 0.68, pw - 8, h * 0.30);
      ctx.strokeStyle = "#161312"; ctx.lineWidth = 3;
      ctx.strokeRect(px + 9, h * 0.72, pw - 18, h * 0.22);

      // Outer chestnut frame of each tall lattice leaf
      ctx.strokeStyle = "#231d1b"; ctx.lineWidth = 5;
      ctx.strokeRect(px + 2.5, 4, pw - 5, h - 8);

      // Upper delicate Bubujin (步步锦) geometric muntin grid
      const topH = h * 0.64;
      ctx.strokeStyle = "#2a2422"; ctx.lineWidth = 2.6;
      ctx.strokeRect(px + 10, 12, pw - 20, topH - 16);
      ctx.beginPath();
      ctx.moveTo(px + pw * 0.5, 12); ctx.lineTo(px + pw * 0.5, topH - 4);
      for (let ry = 36; ry < topH - 6; ry += 28) {
        ctx.moveTo(px + 10, ry); ctx.lineTo(px + pw - 10, ry);
      }
      ctx.stroke();

      // Central geometric diamond/fret inset
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(px + pw * 0.5, 28);
      ctx.lineTo(px + pw - 16, topH * 0.5);
      ctx.lineTo(px + pw * 0.5, topH - 22);
      ctx.lineTo(px + 16, topH * 0.5);
      ctx.closePath();
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  // 7. Suzhou Water-Polished Grey Brick Carving Lintel ("水磨青砖 · 砖雕门楼")
  function createBrickCarvingTexture() {
    const w = 512, h = 256;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#8a9094";
    ctx.fillRect(0, 0, w, h);

    // Subtle water-polished grey brick joints
    ctx.strokeStyle = "rgba(32,36,40,0.38)"; ctx.lineWidth = 1.6;
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    // Outer carved frame molding
    ctx.strokeStyle = "#2c3135"; ctx.lineWidth = 10; ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = "#c4cacd"; ctx.lineWidth = 3; ctx.strokeRect(20, 20, w - 40, h - 40);

    // Central recessed plaque (字匾) + flanking carved geometric relief panels
    ctx.fillStyle = "#9da3a7"; ctx.fillRect(156, 46, 200, 114);
    ctx.strokeStyle = "#2b3034"; ctx.lineWidth = 5; ctx.strokeRect(156, 46, 200, 114);
    ctx.strokeStyle = "#d6dcdf"; ctx.lineWidth = 2; ctx.strokeRect(166, 56, 180, 94);

    // Flanking carved lattice relief medallions
    [82, 430].forEach((cx) => {
      ctx.strokeStyle = "#2e3338"; ctx.lineWidth = 4;
      ctx.strokeRect(cx - 46, 46, 92, 114);
      ctx.beginPath(); ctx.arc(cx, 103, 30, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 32, 103); ctx.lineTo(cx, 71); ctx.lineTo(cx + 32, 103); ctx.lineTo(cx, 135); ctx.closePath();
      ctx.stroke();
    });

    // Bottom Huiwen (回纹) fretwork band
    ctx.strokeStyle = "#262b2f"; ctx.lineWidth = 3.2;
    ctx.strokeRect(28, 178, w - 56, 48);
    for (let x = 40; x < w - 56; x += 40) {
      ctx.strokeRect(x, 186, 28, 32);
      ctx.strokeRect(x + 7, 193, 14, 18);
    }
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  // Pure Monochrome Sumi-Ink Garden Foliage & Bamboo & Weeping Willow (纯水墨枝叶 · 极微墨青!)
  function createInkTreeCanopyTexture() {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const ctx = c.getContext("2d");
    const rand = mulberry32(9917);
    [[128, 126, 66], [76, 144, 52], [180, 142, 52], [96, 92, 48], [160, 94, 48], [128, 162, 46]].forEach(([cx, cy, rad]) => {
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
      g.addColorStop(0, "rgba(22,25,27,0.86)");
      g.addColorStop(0.58, "rgba(44,48,52,0.44)");
      g.addColorStop(1, "rgba(44,48,52,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 44; i++) {
        const ang = (i / 44) * Math.PI * 2 + (rand() - 0.5) * 0.25, r = rad * (0.30 + rand() * 0.60);
        const s = Math.floor(18 + rand() * 32);
        ctx.fillStyle = `rgba(${s},${s + 3},${s + 4},${0.34 + rand() * 0.40})`;
        ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.72, 4 + rand() * 7, 0, Math.PI * 2); ctx.fill();
      }
    });
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createInkBambooLeafTexture() {
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const ctx = c.getContext("2d");
    const rand = mulberry32(5521);
    [[128, 118, 0.96], [76, 134, 0.80], [180, 130, 0.80], [104, 88, 0.72], [154, 90, 0.72]].forEach(([gx, gy, sc]) => {
      for (let i = 0; i < 5; i++) {
        const ang = (i / 4 - 0.5) * 1.95 + (rand() - 0.5) * 0.26 + Math.PI * 0.5;
        const len = (42 + rand() * 30) * sc, wid = (4.8 + rand() * 2.5) * sc;
        const s = Math.floor(20 + rand() * 42);
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(ang);
        ctx.fillStyle = `rgba(${s},${s + 5},${s + 4},${0.62 + rand() * 0.34})`;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.35, -wid, len, 0); ctx.quadraticCurveTo(len * 0.35, wid, 0, 0); ctx.fill();
        ctx.restore();
      }
    });
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createInkWillowTexture() {
    const w = 256, h = 384;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    const rand = mulberry32(6409);

    // Soft layered rainy ink-willow canopy crown so branches never look like bare winter sticks!
    [[w * 0.34, 68, 66], [w * 0.54, 56, 72], [w * 0.72, 78, 56], [w * 0.48, 108, 62]].forEach(([cx, cy, r]) => {
      const topG = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
      topG.addColorStop(0, "rgba(26,34,30,0.66)"); topG.addColorStop(0.55, "rgba(38,46,42,0.34)"); topG.addColorStop(1, "rgba(44,50,48,0)");
      ctx.fillStyle = topG; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });

    for (let s = 0; s < 28; s++) {
      const startX = 28 + (s / 27) * (w - 56) + (rand() - 0.5) * 10;
      const startY = 26 + Math.abs(startX - w * 0.5) * 0.32 + rand() * 18;
      const len = 175 + rand() * 150 - Math.abs(startX - w * 0.5) * 0.55;
      const windSweep = 16 + rand() * 32, tone = Math.floor(24 + rand() * 36);
      ctx.strokeStyle = `rgba(${tone},${tone + 7},${tone + 4},${0.46 + rand() * 0.28})`;
      ctx.lineWidth = 1.1 + rand() * 0.9;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(startX + windSweep * 0.25, startY + len * 0.35, startX + windSweep * 0.72, startY + len * 0.72, startX + windSweep, startY + len);
      ctx.stroke();

      const steps = Math.floor(len / 13);
      for (let k = 1; k < steps; k++) {
        const t = k / steps, bx = startX + windSweep * (t * t * 0.75 + t * 0.25), by = startY + len * t;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(0.20 + (k % 2 === 0 ? 0.32 : -0.22));
        ctx.fillStyle = `rgba(${tone},${tone + 8},${tone + 4},${(1 - t * 0.52) * (0.58 + rand() * 0.28)})`;
        ctx.beginPath(); ctx.ellipse(0, 6, 2.5, 9.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Soft circular splash droplet texture for roof/bridge/stone rain impacts!
  function createRainSplashTexture() {
    const s = 64;
    const c = document.createElement("canvas");
    c.width = s; c.height = s;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, "rgba(255,255,255,0.92)");
    g.addColorStop(0.45, "rgba(235,240,242,0.45)");
    g.addColorStop(1, "rgba(235,240,242,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    return new THREE.CanvasTexture(c);
  }

  function createTaijiMirrorTexture() {
    const size = 768;
    const c = document.createElement("canvas"); c.width = size; c.height = size;
    const ctx = c.getContext("2d"), cx = size / 2, cy = size / 2;
    // Harmonized muted ink-slate & soft misty steel-blue (matches monochrome interior panel & rainy world!)
    const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, size * 0.5);
    bg.addColorStop(0, "#1c2227"); bg.addColorStop(0.65, "#13171b"); bg.addColorStop(1, "#0b0e11");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, size, size);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, 344, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = "rgba(148, 174, 188, 0.22)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy - 172, 172, -Math.PI * 0.5, Math.PI * 0.5); ctx.arc(cx, cy + 172, 172, -Math.PI * 0.5, Math.PI * 0.5, true); ctx.stroke();
    [130, 210, 290, 336].forEach((r, idx) => { ctx.strokeStyle = idx === 3 ? "rgba(182,174,152,0.58)" : "rgba(148,174,188,0.16)"; ctx.lineWidth = idx === 3 ? 3 : 1.2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
    ctx.textAlign = "center";
    ctx.fillStyle = "#8aa5b4"; ctx.font = "600 17px ui-monospace, Consolas, monospace"; ctx.fillText("PEER MEDIA MONITOR · PYTHON + LLM", cx, 134);
    ctx.fillStyle = "#e6eaec"; ctx.font = "700 48px 'Noto Serif SC', 'Songti SC', 'Microsoft YaHei UI', serif"; ctx.fillText("同行媒体看板", cx, 194);
    const data = window.INTEL_DATA || { updateDate: "2026-12-07", totalCount: 7, activeCompanyCount: 3, companies: [] };
    ctx.fillStyle = "#b8c6ce"; ctx.font = "500 18px ui-monospace, Consolas, monospace"; ctx.fillText(`SYNC ${data.updateDate}  ·  ${data.totalCount} 条动态  ·  ${data.activeCompanyCount} 家同行`, cx, 232);
    const rows = [];
    (data.companies || []).forEach((co) => { (co.items || []).slice(0, 2).forEach((it) => rows.push({ co: co.name, title: it.title, date: it.date })); });
    ctx.textAlign = "left"; let y = 290;
    rows.slice(0, 4).forEach((r) => {
      ctx.fillStyle = "rgba(148,174,188,0.09)"; ctx.fillRect(114, y - 30, 540, 56);
      ctx.strokeStyle = "rgba(148,174,188,0.22)"; ctx.lineWidth = 1.2; ctx.strokeRect(114, y - 30, 540, 56);
      ctx.fillStyle = "#b2c8d4"; ctx.font = "700 15.5px 'Microsoft YaHei UI', sans-serif"; ctx.fillText(r.co.length > 14 ? r.co.slice(0, 13) + "…" : r.co, 130, y + 6);
      ctx.fillStyle = "#dce2e6"; ctx.font = "400 15.5px 'Microsoft YaHei UI', sans-serif"; ctx.fillText(r.title.length > 20 ? r.title.slice(0, 19) + "…" : r.title, 294, y + 6);
      ctx.fillStyle = "#7e8a92"; ctx.font = "500 14px ui-monospace, monospace"; ctx.fillText((r.date || "").slice(5), 592, y + 6);
      y += 72;
    });
    ctx.textAlign = "center"; ctx.fillStyle = "#c9bca0"; ctx.font = "600 18px 'Noto Serif SC', 'Microsoft YaHei UI', serif"; ctx.fillText("左阴 · 行业速递   ☯   右阳 · 月度复盘", cx, 624);
    ctx.restore();
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  // EXACT LIVE-MATCHED HUALAN WEBSITE DEMO PREVIEW (matches real hualan-demo.html hero, logo, banner1.webp & dark-navy scale band!)
  function createHualanWebPreviewTexture(isMobile) {
    const c = document.createElement("canvas");
    c.width = isMobile ? 420 : 960;
    c.height = isMobile ? 680 : 560;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;

    let logoImg = null, bannerImg = null;

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    };

    const draw = () => {
      const W = c.width, H = c.height;
      // Architectural editorial hero gradient (#ffffff -> #f4f8ff -> #e8f1fd)
      const bg = ctx.createLinearGradient(0, 0, W, H * 0.78);
      bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.54, "#f4f8ff"); bg.addColorStop(1, "#e8f1fd");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Subtle architectural grid lines
      ctx.strokeStyle = "rgba(0, 65, 145, 0.05)"; ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 36) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H * 0.72); ctx.stroke(); }
      for (let gy = 0; gy < H * 0.72; gy += 36) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

      // Frosted white glass header bar
      const navH = isMobile ? 54 : 62;
      ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fillRect(0, 0, W, navH);
      ctx.fillStyle = "rgba(11,22,40,0.09)"; ctx.fillRect(0, navH - 1, W, 1);

      if (logoImg) {
        const lh = isMobile ? 22 : 26;
        const lw = lh * (logoImg.width / Math.max(1, logoImg.height));
        ctx.drawImage(logoImg, 22, (navH - lh) * 0.5, lw, lh);
      } else {
        ctx.fillStyle = "#004191"; ctx.font = "800 21px 'Manrope', sans-serif";
        ctx.fillText("HUALAN", 22, navH * 0.64);
      }

      if (!isMobile) {
        // SZSE ticker pill + nav pill bar + Contact Sales navy pill CTA
        roundRect(142, 20, 92, 22, 11); ctx.fillStyle = "rgba(0,65,145,0.08)"; ctx.fill();
        ctx.fillStyle = "#004191"; ctx.font = "700 10px 'Inter', sans-serif"; ctx.fillText("SZSE: 301093", 154, 34);

        roundRect(305, 15, 360, 32, 16); ctx.fillStyle = "rgba(11,22,40,0.045)"; ctx.fill();
        roundRect(311, 19, 72, 24, 12); ctx.fillStyle = "#ffffff"; ctx.fill();
        ctx.fillStyle = "#004191"; ctx.font = "600 12px 'Inter', sans-serif"; ctx.fillText("Products", 322, 35);
        ctx.fillStyle = "#506077"; ctx.fillText("Capabilities     About Us     News     Contact", 398, 35);

        roundRect(W - 148, 15, 124, 32, 16);
        const ctaG = ctx.createLinearGradient(W - 148, 15, W - 24, 47);
        ctaG.addColorStop(0, "#041126"); ctaG.addColorStop(1, "#004191");
        ctx.fillStyle = ctaG; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "600 12px 'Inter', sans-serif"; ctx.fillText("Contact Sales →", W - 132, 35);

        // Left Hero Column
        roundRect(28, 92, 244, 24, 12); ctx.fillStyle = "rgba(0,65,145,0.07)"; ctx.fill();
        ctx.fillStyle = "#004191"; ctx.beginPath(); ctx.arc(42, 104, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = "700 10.5px 'Inter', sans-serif"; ctx.fillText("EST. 1992 · ISO 15378 · SZSE 301093", 52, 108);

        ctx.fillStyle = "#0b1628"; ctx.font = "800 42px 'Manrope', sans-serif";
        ctx.fillText("Reliable Partner in", 28, 164);
        const tG = ctx.createLinearGradient(28, 175, 390, 218);
        tG.addColorStop(0, "#004191"); tG.addColorStop(1, "#22b8cf");
        ctx.fillStyle = tG; ctx.fillText("Global Healthcare.", 28, 212);

        ctx.fillStyle = "#506077"; ctx.font = "400 13.5px 'Inter', sans-serif";
        ctx.fillText("China's first enterprise for laminated rubber stoppers —", 28, 244);
        ctx.fillText("cleanroom R&D & global primary packaging for injectables.", 28, 264);

        // Two Hero Pill Buttons
        roundRect(28, 286, 156, 36, 18); ctx.fillStyle = ctaG; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "600 13px 'Inter', sans-serif"; ctx.fillText("Explore Products →", 46, 309);
        roundRect(196, 286, 118, 36, 18); ctx.fillStyle = "#ffffff"; ctx.fill();
        ctx.strokeStyle = "rgba(11,22,40,0.16)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "#0b1628"; ctx.fillText("Our Heritage", 218, 309);

        // Right Hero Visual Showcase Card (real banner1.webp!)
        const vx = 472, vy = 86, vw = 460, vh = 266;
        ctx.save();
        roundRect(vx, vy, vw, vh, 18); ctx.clip();
        if (bannerImg) {
          const sc = Math.max(vw / bannerImg.width, vh / bannerImg.height);
          const dw = bannerImg.width * sc, dh = bannerImg.height * sc;
          ctx.drawImage(bannerImg, vx + (vw - dw) * 0.5, vy + (vh - dh) * 0.5, dw, dh);
        } else {
          const fg = ctx.createLinearGradient(vx, vy, vx + vw, vy + vh);
          fg.addColorStop(0, "#0a2248"); fg.addColorStop(0.6, "#004191"); fg.addColorStop(1, "#22b8cf");
          ctx.fillStyle = fg; ctx.fillRect(vx, vy, vw, vh);
        }
        // Subtle bottom scrim + slide pills
        const scrim = ctx.createLinearGradient(vx, vy + vh * 0.55, vx, vy + vh);
        scrim.addColorStop(0, "rgba(4,17,38,0)"); scrim.addColorStop(1, "rgba(4,17,38,0.68)");
        ctx.fillStyle = scrim; ctx.fillRect(vx, vy + vh * 0.55, vw, vh * 0.45);
        roundRect(vx + 16, vy + vh - 38, 120, 24, 12); ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill();
        ctx.fillStyle = "#041126"; ctx.font = "700 10.5px 'Inter', sans-serif"; ctx.fillText("HUALAN Mission", vx + 30, vy + vh - 22);
        roundRect(vx + 144, vy + vh - 38, 114, 24, 12); ctx.fillStyle = "rgba(4,17,38,0.48)"; ctx.fill();
        ctx.fillStyle = "#e2ecf8"; ctx.fillText("HUALAN Vision", vx + 160, vy + vh - 22);
        ctx.restore();
        roundRect(vx, vy, vw, vh, 18); ctx.strokeStyle = "rgba(0,65,145,0.16)"; ctx.lineWidth = 1.5; ctx.stroke();

        // Floating Dark-Navy 12B+ HUD badge
        roundRect(vx - 20, vy + 22, 116, 62, 12); ctx.fillStyle = "rgba(4,17,38,0.92)"; ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.font = "800 22px 'Manrope', sans-serif"; ctx.fillText("12B+", vx - 6, vy + 48);
        ctx.fillStyle = "#cbd5e1"; ctx.font = "500 9.5px 'Inter', sans-serif"; ctx.fillText("Annual Units · 40+ Countries", vx - 8, vy + 68);

        // Marquee Compliance Bar
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 374, W, 30);
        ctx.fillStyle = "rgba(11,22,40,0.08)"; ctx.fillRect(0, 374, W, 1); ctx.fillRect(0, 404, W, 1);
        ctx.fillStyle = "#506077"; ctx.font = "600 11px 'Inter', sans-serif";
        ctx.fillText("● ISO 15378 Primary Packaging GMP      ● ChP / EP / USP / JP Compliance      ● 12 Billion+ Annual Capacity      ● 40+ Countries Supplied", 28, 393);

        // Signature Dark Navy Capabilities Band Preview (#041126 — real hualan-demo.html!)
        const darkG = ctx.createLinearGradient(0, 405, W, H);
        darkG.addColorStop(0, "#041126"); darkG.addColorStop(1, "#0a2248");
        ctx.fillStyle = darkG; ctx.fillRect(0, 405, W, H - 405);
        ctx.fillStyle = "#38bdf8"; ctx.font = "700 10.5px 'Inter', sans-serif"; ctx.fillText("ESTABLISHED IN 1992", 28, 434);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 22px 'Manrope', sans-serif"; ctx.fillText("Over 30 Years of Industry Expertise", 28, 462);

        const stats = [["12B+", "Annual Cleanroom Capacity"], ["40+", "Global Countries Served"], ["ISO 15378", "Primary Packaging GMP"], ["301093", "Shenzhen Stock Exchange"]];
        stats.forEach(([num, lab], idx) => {
          const sx = 28 + idx * 230, sy = 480;
          roundRect(sx, sy, 214, 62, 10); ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
          ctx.strokeStyle = "rgba(56,189,248,0.22)"; ctx.lineWidth = 1; ctx.stroke();
          ctx.fillStyle = "#ffffff"; ctx.font = "800 22px 'Manrope', sans-serif"; ctx.fillText(num, sx + 16, sy + 30);
          ctx.fillStyle = "#94a3b8"; ctx.font = "500 11px 'Inter', sans-serif"; ctx.fillText(lab, sx + 16, sy + 49);
        });
      } else {
        // Mobile Responsive Layout matching real hualan-demo.html mobile viewport!
        roundRect(W - 52, 12, 32, 30, 8); ctx.strokeStyle = "rgba(11,22,40,0.18)"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.strokeStyle = "#0b1628"; ctx.lineWidth = 2;
        [20, 27, 34].forEach((ly) => { ctx.beginPath(); ctx.moveTo(W - 44, ly); ctx.lineTo(W - 28, ly); ctx.stroke(); });

        roundRect(20, 74, 248, 22, 11); ctx.fillStyle = "rgba(0,65,145,0.08)"; ctx.fill();
        ctx.fillStyle = "#004191"; ctx.font = "700 10px 'Inter', sans-serif"; ctx.fillText("● EST. 1992 · ISO 15378 · SZSE 301093", 30, 88);

        ctx.fillStyle = "#0b1628"; ctx.font = "800 32px 'Manrope', sans-serif";
        ctx.fillText("Reliable Partner in", 20, 134);
        const tG = ctx.createLinearGradient(20, 144, 340, 178);
        tG.addColorStop(0, "#004191"); tG.addColorStop(1, "#22b8cf");
        ctx.fillStyle = tG; ctx.fillText("Global Healthcare.", 20, 172);

        ctx.fillStyle = "#506077"; ctx.font = "400 12.5px 'Inter', sans-serif";
        ctx.fillText("China's first laminated rubber stopper enterprise", 20, 200);
        ctx.fillText("for global injectable packaging.", 20, 218);

        const ctaG = ctx.createLinearGradient(20, 234, 180, 268);
        ctaG.addColorStop(0, "#041126"); ctaG.addColorStop(1, "#004191");
        roundRect(20, 234, 152, 34, 17); ctx.fillStyle = ctaG; ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.font = "600 12.5px 'Inter', sans-serif"; ctx.fillText("Explore Products →", 36, 255);
        roundRect(182, 234, 110, 34, 17); ctx.fillStyle = "#ffffff"; ctx.fill();
        ctx.strokeStyle = "rgba(11,22,40,0.16)"; ctx.stroke();
        ctx.fillStyle = "#0b1628"; ctx.fillText("Our Heritage", 200, 255);

        // Mobile Hero Banner Card (real banner1.webp!)
        const vx = 20, vy = 286, vw = W - 40, vh = 205;
        ctx.save();
        roundRect(vx, vy, vw, vh, 16); ctx.clip();
        if (bannerImg) {
          const sc = Math.max(vw / bannerImg.width, vh / bannerImg.height);
          const dw = bannerImg.width * sc, dh = bannerImg.height * sc;
          ctx.drawImage(bannerImg, vx + (vw - dw) * 0.5, vy + (vh - dh) * 0.5, dw, dh);
        } else {
          const fg = ctx.createLinearGradient(vx, vy, vx + vw, vy + vh);
          fg.addColorStop(0, "#0a2248"); fg.addColorStop(1, "#196ae0");
          ctx.fillStyle = fg; ctx.fillRect(vx, vy, vw, vh);
        }
        ctx.restore();
        roundRect(vx + 12, vy + 12, 108, 52, 10); ctx.fillStyle = "rgba(4,17,38,0.92)"; ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.font = "800 19px 'Manrope', sans-serif"; ctx.fillText("12B+", vx + 24, vy + 35);
        ctx.fillStyle = "#cbd5e1"; ctx.font = "500 9.5px 'Inter', sans-serif"; ctx.fillText("40+ Countries", vx + 24, vy + 52);

        // Mobile Dark Navy Band
        const darkG = ctx.createLinearGradient(0, 512, W, H);
        darkG.addColorStop(0, "#041126"); darkG.addColorStop(1, "#0a2248");
        ctx.fillStyle = darkG; ctx.fillRect(0, 512, W, H - 512);
        ctx.fillStyle = "#38bdf8"; ctx.font = "700 10px 'Inter', sans-serif"; ctx.fillText("ESTABLISHED IN 1992", 20, 540);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 19px 'Manrope', sans-serif"; ctx.fillText("30+ Years Industry Expertise", 20, 566);
        [["12B+", "Annual Capacity"], ["40+", "Countries"]].forEach(([n, l], i) => {
          const sx = 20 + i * 194, sy = 584;
          roundRect(sx, sy, 182, 72, 10); ctx.fillStyle = "rgba(255,255,255,0.07)"; ctx.fill();
          ctx.fillStyle = "#ffffff"; ctx.font = "800 22px 'Manrope', sans-serif"; ctx.fillText(n, sx + 16, sy + 34);
          ctx.fillStyle = "#94a3b8"; ctx.font = "500 11px 'Inter', sans-serif"; ctx.fillText(l, sx + 16, sy + 54);
        });
      }
      tex.needsUpdate = true;
    };

    draw();

    const loadImg = (src, cb) => {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => { cb(im); draw(); };
      im.src = src;
    };
    loadImg("assets/media/hualan-demo/logo.png", (im) => { logoImg = im; });
    loadImg("assets/media/hualan-demo/banner1.webp", (im) => { bannerImg = im; });
    return tex;
  }

  function createLinkedinCalligraphyTex() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 680;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f4f5f5"; ctx.fillRect(0, 0, 512, 680);
    ctx.strokeStyle = "rgba(17, 20, 22, 0.30)"; ctx.lineWidth = 4; ctx.strokeRect(20, 20, 472, 640);
    ctx.fillStyle = "#b82924"; ctx.fillRect(390, 52, 58, 58);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 32px 'Noto Serif SC', 'Songti SC', serif"; ctx.textAlign = "center"; ctx.fillText("驿", 419, 93);
    ctx.fillStyle = "#111416"; ctx.font = "700 50px 'Noto Serif SC', 'Songti SC', serif";
    ["飞", "鸿", "传", "书"].forEach((ch, i) => ctx.fillText(ch, 290, 180 + i * 74));
    ctx.fillStyle = "#52585c"; ctx.font = "500 28px 'Noto Serif SC', 'Songti SC', serif";
    ["海", "外", "领", "英", "矩", "阵"].forEach((ch, i) => ctx.fillText(ch, 190, 200 + i * 54));
    ctx.fillStyle = "#181b1e"; ctx.font = "700 21px 'Plus Jakarta Sans', sans-serif"; ctx.fillText("HUALAN · LINKEDIN", 256, 590);
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  function createPlaqueTexture(zhTitle, enSub) {
    const c = document.createElement("canvas"); c.width = 540; c.height = 132;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(248, 249, 249, 0.94)"; ctx.fillRect(0, 0, 540, 132);
    ctx.strokeStyle = "rgba(18, 22, 24, 0.38)"; ctx.lineWidth = 3; ctx.strokeRect(7, 7, 526, 118);
    ctx.fillStyle = "#b82924"; ctx.fillRect(24, 34, 44, 64);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 28px 'Noto Serif SC', 'Songti SC', serif"; ctx.textAlign = "center"; ctx.fillText("观", 46, 76);
    ctx.textAlign = "left";
    ctx.fillStyle = "#111416"; ctx.font = "700 32px 'Noto Serif SC', 'Microsoft YaHei UI', serif"; ctx.fillText(zhTitle, 86, 62);
    ctx.fillStyle = "#52585c"; ctx.font = "600 17px 'Plus Jakarta Sans', sans-serif"; ctx.fillText(enSub, 86, 98);
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
  }

  /* ----------------------------------------------------------------------- */
  /* PURE MONOCHROME SONG-INK SHADERS (尚淡爱润 · 山腰流云 · 雨碎倒影!)       */
  /* ----------------------------------------------------------------------- */
  const FOG_DENSITY = 0.0068;
  const PAPER_HEX = 0xc6ced1; // Exact overcast Jiangnan horizon mist (#C6CED1) matched identically to sky & fog!

  const SKY_VERT = `
    varying vec3 vDir;
    void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `;
  const SKY_FRAG = `
    uniform float uTime;
    varying vec3 vDir;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 3; i++) { v += a * vnoise(p); p *= 2.02; a *= 0.5; }
      return v;
    }
    void main() {
      float h = clamp(vDir.y, 0.0, 1.0);
      // Horizon matches FogExp2 (#C6CED1) identically -> brooding cool rainy zenith!
      vec3 horizonCol = vec3(0.776, 0.808, 0.820);
      vec3 zenithCol  = vec3(0.585, 0.630, 0.652);
      vec3 col = mix(horizonCol, zenithCol, pow(h, 0.60));
      vec2 cloudUV = vDir.xz / (h + 0.28) * 1.35 + vec2(uTime * 0.010, 0.0);
      float c = fbm(cloudUV);
      col = mix(col, vec3(0.73, 0.77, 0.79), smoothstep(0.42, 0.80, c) * h * 0.45);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // Floating Song-Dynasty Ink Peaks ("山腰云雾遮住山脚，让山峰仿佛浮在半空!")
  const MOUNTAIN_VERT = `
    varying vec3 vWorldPos;
    varying vec3 vNormalDir;
    varying float vHeightRatio;
    uniform float uMaxHeight;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vNormalDir = normalize(mat3(modelMatrix) * normal);
      vHeightRatio = clamp(position.y / max(uMaxHeight, 1.0), 0.0, 1.0);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;
  const MOUNTAIN_FRAG = `
    uniform vec3 uPaperColor;
    uniform float uDarkness;
    varying vec3 vWorldPos;
    varying vec3 vNormalDir;
    varying float vHeightRatio;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.05; a *= 0.5; }
      return v;
    }
    void main() {
      vec3 n = normalize(vNormalDir);
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndotv = clamp(abs(dot(n, viewDir)), 0.0, 1.0);
      float stroke = fbm(vec2((vWorldPos.x + vWorldPos.z * 0.7) * 0.15, vWorldPos.y * 0.05) * vec2(2.6, 0.9));
      float diffuse = clamp(dot(n, normalize(vec3(-0.4, 0.8, 0.4))) * 0.5 + 0.5, 0.0, 1.0);
      float rim = pow(1.0 - ndotv, 2.2);

      // Five-tone pure monochrome sumi ink with whisper of damp ink-slate!
      float ink = (1.0 - stroke) * 0.40 + (1.0 - diffuse) * 0.34 + rim * 0.28 + smoothstep(0.35, 0.96, vHeightRatio) * 0.28;
      ink = clamp(ink * uDarkness, 0.06, 0.88);

      // Deliberately conceal mountain foot in thick white mist so the peak floats ethereally!
      float baseMist = 1.0 - smoothstep(0.0, 0.44, vHeightRatio);
      float waistBelt = exp(-pow((vHeightRatio - 0.34) / 0.14, 2.0)) * (0.55 + 0.45 * fbm(vWorldPos.xz * 0.022));

      vec3 inkPeak = mix(vec3(0.46, 0.49, 0.51), vec3(0.10, 0.12, 0.14), ink);
      vec3 col = mix(inkPeak, uPaperColor, clamp(baseMist * 0.96 + waistBelt * 0.72, 0.0, 0.97));

      float dist = length(cameraPosition - vWorldPos);
      float fog = 1.0 - exp(-pow(dist * 0.0024, 2.0));
      col = mix(col, uPaperColor, clamp(fog * 0.74, 0.0, 0.86));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // PURE MONOCHROME RAIN-SHATTERED MIRROR RIVER ("实桥和虚影拼成一个摇晃的圆，一滴雨落下，倒影就碎成一片淡墨")
  const WATER_VERT = `
    uniform mat4 uReflectMatrix;
    varying vec3 vWorldPos;
    varying vec4 vReflectCoord;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vReflectCoord = uReflectMatrix * wp;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;
  const WATER_FRAG = `
    uniform float uTime;
    uniform vec3 uPaperColor;
    uniform sampler2D uReflectionTex;
    varying vec3 vWorldPos;
    varying vec4 vReflectCoord;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float rainRipples(vec2 p, float t) {
      vec2 cell = floor(p * 0.72);
      vec2 f = fract(p * 0.72) - 0.5;
      float cycle = fract(t * 0.58 + hash(cell) * 6.283);
      vec2 dropPos = vec2(hash(cell + 13.7) - 0.5, hash(cell + 29.1) - 0.5) * 0.58;
      float d = length(f - dropPos);
      float ring = smoothstep(0.032, 0.0, abs(d - cycle * 0.42)) * (1.0 - cycle);
      float splashDot = smoothstep(0.045, 0.0, d) * smoothstep(0.18, 0.0, cycle) * 0.9;
      return ring * 0.75 + splashDot;
    }

    float riverCenterX(float z) {
      float d = max(0.0, 18.0 - z);
      float ramp = clamp(d / 28.0, 0.0, 1.0);
      float ease = ramp * ramp * (3.0 - 2.0 * ramp);
      return ease * (sin(d * 0.030) * 10.2 + sin(d * 0.014) * 3.8);
    }
    float riverHalfWidth(float z) {
      float b1  = exp(-pow((z + 96.0) / 14.0, 2.0)) * 2.4;
      float b2  = exp(-pow((z + 116.0) / 14.0, 2.0)) * 2.4;
      float bay = exp(-pow((z + 142.0) / 24.0, 2.0)) * 15.2;
      return 11.6 - b1 - b2 + bay;
    }

    void main() {
      float cx = riverCenterX(vWorldPos.z);
      float hw = riverHalfWidth(vWorldPos.z);
      float flowU = vWorldPos.x - cx;
      float flowV = vWorldPos.z;
      float bankDist = hw - abs(flowU);
      float centerVel = 0.55 + 0.45 * clamp(bankDist / max(hw, 1.0), 0.0, 1.0);

      // Gentle horizontal ink-wash water shimmer (NO harsh sawtooth zigzags!)
      float ripA = noise(vec2(flowU * 0.28, flowV * 0.46 + uTime * 1.25 * centerVel));
      float ripB = noise(vec2(flowU * 0.62 - 2.1, flowV * 1.10 + uTime * 2.1 * centerVel));
      float horizWave = sin(flowV * 1.85 + uTime * 2.1 * centerVel + ripA * 2.2) * 0.5 + 0.5;
      float rainR = rainRipples(vWorldPos.xz, uTime) + rainRipples(vWorldPos.xz * 1.52 + vec2(7.1, 3.3), uTime * 1.15) * 0.65;

      float invW = 1.0 / max(vReflectCoord.w, 0.001);
      vec2 baseUv = vReflectCoord.xy * invW;
      // Soft rain-shattered ink reflection ("一滴雨落下，倒影就碎成一片淡墨") via gentle 3-tap horizontal blur
      vec2 distUv = baseUv + vec2((ripA * 0.55 + ripB * 0.45 - 0.5) * 0.0046 + rainR * 0.0024, (horizWave - 0.5) * 0.0026 + rainR * 0.0020);
      float inBounds =
        smoothstep(0.0, 0.032, distUv.x) * smoothstep(1.0, 0.968, distUv.x) *
        smoothstep(0.0, 0.032, distUv.y) * smoothstep(1.0, 0.968, distUv.y);
      vec2 uvC = clamp(distUv, vec2(0.004), vec2(0.996));
      float spread = 0.0024 + rainR * 0.0022;
      vec3 reflTexCol = (
        texture2D(uReflectionTex, uvC).rgb * 0.52 +
        texture2D(uReflectionTex, clamp(uvC + vec2(spread, 0.0), vec2(0.004), vec2(0.996))).rgb * 0.24 +
        texture2D(uReflectionTex, clamp(uvC - vec2(spread, 0.0), vec2(0.004), vec2(0.996))).rgb * 0.24
      );

      // Pure monochrome wet ink-slate reflection ("实桥和虚影拼成一个摇晃的圆")
      float reflLuma = dot(reflTexCol, vec3(0.299, 0.587, 0.114));
      vec3 monoRefl = vec3(reflLuma * 0.94, reflLuma * 0.97, reflLuma * 0.99);

      // Deep low-saturation dark emerald-ink canal water ("#18221F ~ #222B28") + crisp rain-shattered planar mirror!
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 2.1);
      vec3 deepCanalWater = vec3(0.095, 0.135, 0.122); // #18221F deep Jiangnan ink-teal!
      vec3 midCanalWater  = vec3(0.132, 0.168, 0.156); // #222B28
      vec3 waterBase = mix(deepCanalWater, midCanalWater, clamp(centerVel * 0.7 + ripA * 0.3, 0.0, 1.0));
      vec3 tintedRefl = mix(monoRefl, reflTexCol, 0.26) * vec3(0.88, 0.94, 0.92);
      vec3 mirrorCol = mix(waterBase, tintedRefl, clamp(0.42 + fresnel * 0.44, 0.0, 0.86));
      vec3 col = mix(waterBase * 1.12, mirrorCol, inBounds);

      float fineCrease = smoothstep(0.74, 0.96, ripB * 0.5 + horizWave * 0.5);
      col = mix(col, vec3(0.78, 0.83, 0.84), clamp(fineCrease * 0.14 + rainR * 0.22, 0.0, 0.40));

      float bankShadow = exp(-max(0.0, bankDist) * 0.72);
      col = mix(col, vec3(0.06, 0.09, 0.085), bankShadow * 0.58);

      float dist = length(cameraPosition - vWorldPos);
      float fog = 1.0 - exp(-pow(dist * 0.0068, 2.0));
      col = mix(col, uPaperColor, clamp(fog, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // PURE MONOCHROME MOUNTAIN-WAIST & CLOUD-SEA MIST SHADER ("山腰散不开的云雾" — Soft grazing-angle fade prevents edge-on horizontal lines!)
  const CLOUD_SEA_VERT = `
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vWorldNormal = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;
  const CLOUD_SEA_FRAG = `
    uniform float uTime;
    uniform float uSeed;
    uniform float uOpacity;
    uniform float uInkDepth;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.52;
      for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.04; a *= 0.5; }
      return v;
    }
    void main() {
      vec2 c = (vUv - 0.5) * 2.0;
      float mask = smoothstep(0.0, 0.86, 1.0 - dot(c, c));
      if (mask <= 0.002) discard;

      // Grazing-angle fade: prevents edge-on horizontal cloud-sea planes from collapsing into a sharp white line!
      vec3 vDir = normalize(cameraPosition - vWorldPos);
      float viewFade = smoothstep(0.08, 0.34, abs(dot(normalize(vWorldNormal), vDir)));
      if (viewFade <= 0.002) discard;

      vec2 uv = vUv * vec2(3.2, 2.4) + vec2(uSeed * 2.3, uSeed * 1.7);
      float drift = uTime * 0.032;
      vec2 warp = vec2(fbm(uv + vec2(drift, 0.0)), fbm(uv + vec2(-drift * 0.52, 2.4)));
      float n = fbm(uv + warp * 1.48 + vec2(drift * 0.62, 0.0));
      float billow = smoothstep(0.18, 0.78, n);

      vec3 brightMist = vec3(0.84, 0.865, 0.875);
      vec3 paleInk    = vec3(0.50, 0.535, 0.56);
      float shade = smoothstep(0.28, 0.76, warp.y * 0.68 + (1.0 - n) * 0.45);
      vec3 col = mix(brightMist, paleInk, clamp(shade * uInkDepth, 0.0, 0.62));

      float dist = length(cameraPosition - vWorldPos);
      float nearFade = smoothstep(10.0, 26.0, dist);
      float alpha = mask * billow * uOpacity * nearFade * viewFade;
      if (alpha <= 0.004) discard;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  const ARTWORK_VERT = `
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vWorldPos = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }
  `;
  const ARTWORK_FRAG = `
    uniform sampler2D uMap;
    uniform float uHover;
    uniform vec3 uPaperColor;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      vec4 tex = texture2D(uMap, vUv);
      float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
      float dist = length(cameraPosition - vWorldPos);
      // Restrained muted color & calmed contrast so artworks blend naturally into overcast rainy ink (NOT full B&W, NOT neon bright!)
      float sat = mix(0.54, 0.82, uHover);
      vec3 col = mix(vec3(luma), tex.rgb, sat);
      col = mix(vec3(0.46), col, 0.88 + uHover * 0.08) * (0.90 + uHover * 0.08);
      float fog = 1.0 - exp(-pow(dist * 0.0052, 2.0));
      col = mix(col, uPaperColor, clamp(fog * 0.78, 0.0, 0.78));
      gl_FragColor = vec4(col, tex.a);
    }
  `;

  const WATERFALL_VERT = `
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vWorldPos = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }
  `;
  const WATERFALL_FRAG = `
    uniform float uTime;
    uniform float uAlpha;
    uniform vec3 uPaperColor;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(41.2, 289.1))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    void main() {
      if (uAlpha <= 0.005) discard;
      float sA = noise(vec2(vUv.x * 18.0, vUv.y * 5.0 + uTime * 3.8));
      float sB = noise(vec2(vUv.x * 36.0 + 3.1, vUv.y * 11.0 + uTime * 6.4));
      float streams = smoothstep(0.20, 0.78, sA * 0.56 + sB * 0.48);
      float edgeX = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
      float edgeY = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.80, vUv.y);
      float foam = smoothstep(0.30, 0.0, vUv.y) * 0.78;
      vec3 col = mix(vec3(0.38, 0.42, 0.45), vec3(0.96, 0.98, 0.98), clamp(streams + foam, 0.0, 1.0));
      float dist = length(cameraPosition - vWorldPos);
      float fog = 1.0 - exp(-pow(dist * 0.0036, 2.0));
      col = mix(col, uPaperColor, clamp(fog * 0.72, 0.0, 0.72));
      float alpha = clamp((streams * 0.80 + foam * 0.65 + 0.12) * edgeX * edgeY * uAlpha, 0.0, 0.92);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  // High-contrast "飞流直下三千尺，疑是银河落九天" Mountain-Cliff Silver Waterfall Shader!
  const GALAXY_WATERFALL_FRAG = `
    uniform float uTime;
    uniform vec3 uPaperColor;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(41.2, 289.1))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    void main() {
      // Narrower crest at top widening organically as water plunges down 3000 feet!
      float widthAtY = mix(0.42, 0.22, vUv.y);
      float dx = abs(vUv.x - 0.5);
      float coreMask = smoothstep(widthAtY, widthAtY * 0.25, dx);
      float sA = noise(vec2(vUv.x * 22.0, vUv.y * 7.0 + uTime * 3.2));
      float sB = noise(vec2(vUv.x * 46.0 + 4.3, vUv.y * 15.0 + uTime * 5.8));
      float streak = smoothstep(0.18, 0.78, sA * 0.55 + sB * 0.55);
      float topFade = smoothstep(1.0, 0.86, vUv.y);
      float botPlume = smoothstep(0.0, 0.14, vUv.y);
      float spray = smoothstep(0.26, 0.0, vUv.y) * smoothstep(0.48, 0.12, dx) * 0.88;
      // Luminous silver-white torrent standing out crisply against the dark ink mountain cliff behind it!
      vec3 silver = mix(vec3(0.76, 0.81, 0.84), vec3(0.99, 1.0, 1.0), clamp(streak * 0.85 + 0.25, 0.0, 1.0));
      float alpha = clamp((coreMask * (0.48 + streak * 0.52) + spray) * topFade * botPlume, 0.0, 0.96);
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(silver, alpha);
    }
  `;

  /* ----------------------------------------------------------------------- */
  /* 6 PURE-MONOCHROME WET-RAIN CHINESE ARCHITECTURAL BUILDERS (ZERO PROPS!) */
  /* ----------------------------------------------------------------------- */
  const INK_OUTLINE_MAT = new THREE.LineBasicMaterial({ color: 0x14171a, transparent: true, opacity: 0.22 });

  function groundMesh(mesh, cast, recv, edgeAngle) {
    mesh.castShadow = cast !== false;
    mesh.receiveShadow = recv !== false;
    if (edgeAngle) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, edgeAngle), INK_OUTLINE_MAT));
    return mesh;
  }

  // Wet Rain-Glistening Two-Slope Pitched Xiaoqingwa Gable Roof with Exposed Eave Rafters & Ridge Finials ("硬山双坡湿黛瓦 + 檐下椽子")
  function createPitchedGableRoof(lengthX, depthZ, ridgeHeight, mats) {
    const group = new THREE.Group();
    const halfD = depthZ * 0.5, slopeLen = Math.hypot(halfD, ridgeHeight), slopeAng = Math.atan2(ridgeHeight, halfD);
    const makeSlope = (signZ) => {
      const geom = new THREE.PlaneGeometry(lengthX, slopeLen, 10, 6);
      const pos = geom.attributes.position, uv = geom.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const normT = (pos.getY(i) / slopeLen) + 0.5;
        pos.setZ(i, -Math.sin(normT * Math.PI) * 0.16);
        uv.setXY(i, (pos.getX(i) + lengthX * 0.5) * 0.34, normT * slopeLen * 0.34);
      }
      geom.computeVertexNormals();
      const mesh = groundMesh(new THREE.Mesh(geom, mats.wetTileMat), true, true);
      mesh.rotation.x = signZ > 0 ? -(Math.PI * 0.5 - slopeAng) : -(Math.PI * 0.5 + slopeAng);
      mesh.position.set(0, ridgeHeight * 0.5, signZ * halfD * 0.5);
      return mesh;
    };
    group.add(makeSlope(1), makeSlope(-1));
    // Chestnut-wood eave fascia beams + exposed eave rafter tails ("檐下椽子") on front & back!
    [-1, 1].forEach((sz) => {
      const eave = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(lengthX, 0.14, 0.18), mats.timberMat), true, true);
      eave.position.set(0, 0.02, sz * (halfD - 0.18)); group.add(eave);
    });
    const rafterCount = Math.max(4, Math.min(10, Math.floor(lengthX / 0.95)));
    for (let i = 0; i < rafterCount; i++) {
      const rx = -lengthX * 0.44 + (i / Math.max(1, rafterCount - 1)) * (lengthX * 0.88);
      const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.42), mats.timberMat);
      rafter.position.set(rx, -0.04, halfD - 0.12); group.add(rafter);
    }
    const ridge = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(lengthX + 0.14, 0.24, 0.26), mats.ridgeMat), true, true);
    ridge.position.y = ridgeHeight + 0.08; group.add(ridge);
    // Subtle upturned Suzhou roof-ridge end ornaments (脊尾翘角)
    [-lengthX * 0.5, lengthX * 0.5].forEach((rx) => {
      const fn = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.22), mats.ridgeMat), true, false);
      fn.position.set(rx, ridgeHeight + 0.26, 0); group.add(fn);
    });
    return group;
  }

  // Quiet Rain-Darkened Potted Courtyard Plants ("墙角深绿盆栽" — Image 3 authentic street-corner life!)
  function createCornerPottedPlants(seed) {
    const rand = mulberry32(seed || 711);
    const group = new THREE.Group();
    const potMat = new THREE.MeshStandardMaterial({ color: 0x4b3f36, roughness: 0.82, metalness: 0.0 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x1c2f22, roughness: 0.62, metalness: 0.0, flatShading: true });
    [
      { x: 0, z: 0, pr: 0.28, ph: 0.42, lr: 0.46 },
      { x: 0.58, z: 0.22, pr: 0.22, ph: 0.32, lr: 0.34 }
    ].forEach((p, idx) => {
      const pot = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(p.pr, p.pr * 0.72, p.ph, 8), potMat), true, true);
      pot.position.set(p.x, p.ph * 0.5, p.z); group.add(pot);
      for (let k = 0; k < 3; k++) {
        const bush = groundMesh(new THREE.Mesh(new THREE.DodecahedronGeometry(p.lr * (0.75 + rand() * 0.35), 0), leafMat), true, false);
        bush.position.set(p.x + (k - 1) * 0.18, p.ph + p.lr * 0.62 + (idx % 2) * 0.06, p.z + (rand() - 0.5) * 0.16);
        group.add(bush);
      }
    });
    return group;
  }

  // Suzhou Slender Upturned Flying-Eave Roof ("嫩戗发戗" — bird-wing slender upturned eaves!)
  function createCurvedChineseRoof(width, depth, height, cornerLift, mats) {
    const group = new THREE.Group();
    const geom = new THREE.PlaneGeometry(width, depth, 20, 20);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position, uv = geom.attributes.uv;
    const hw = width * 0.5, hd = depth * 0.5, ridgeHalfW = Math.max(0, (width - depth * 0.66) * 0.5);
    const lift = (cornerLift || 0.78) * 1.32;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const dx = Math.max(0, Math.abs(x) - ridgeHalfW);
      const nx = hw > ridgeHalfW ? dx / (hw - ridgeHalfW) : 0, nz = Math.abs(z) / hd;
      const dist = Math.max(nx, nz);
      const cornerFactor = Math.pow(Math.min(1, (Math.abs(x) / hw) * (Math.abs(z) / hd)), 2.5);
      // Graceful concave Suzhou roof slope + crisp lifted wing-tips (嫩戗发戗)!
      pos.setY(i, height * Math.pow(Math.max(0, 1.0 - dist), 1.72) + cornerFactor * lift + Math.sin(x * 8.4) * 0.036 * dist);
      uv.setXY(i, (x + hw) * 0.30, (z + hd) * 0.30);
    }
    geom.computeVertexNormals();
    group.add(groundMesh(new THREE.Mesh(geom, mats.wetTileMat), true, true));
    const f = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(width - 0.65, 0.14, depth - 0.65), mats.timberMat), true, true);
    f.position.y = 0.05; group.add(f);
    const ridgeLen = Math.max(0.8, ridgeHalfW * 2.0 + 0.45);
    const ridge = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.24, 0.22), mats.ridgeMat), true, true);
    ridge.position.y = height + 0.12; group.add(ridge);
    [-ridgeLen * 0.5, ridgeLen * 0.5].forEach((rx) => {
      const fn = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.18), mats.ridgeMat), true, false);
      fn.position.set(rx, height + 0.36, 0); group.add(fn);
    });
    // Slender upturned Suzhou corner wing tips (嫩戗翘角)
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const wing = groundMesh(new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.92, 5), mats.ridgeMat), true, false);
      wing.position.set(sx * (hw + 0.06), lift * 0.96 + 0.14, sz * (hd + 0.06));
      wing.rotation.z = -sx * 0.62;
      wing.rotation.x = sz * 0.58;
      group.add(wing);
    });
    return group;
  }

  // Suzhou Carved Wooden Balustrade & Wu-Wang Leaning Bench ("雕栏 / 美人靠")
  function createCarvedBalustrade(length, isMeirenkao, mats, isStone) {
    const group = new THREE.Group();
    const mat = isStone ? mats.stoneMat : mats.timberMat;
    const h = isStone ? 0.96 : 1.04;

    // Bottom rail + top contoured handrail (outward-tilted back for 美人靠!)
    const bot = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length, 0.10, 0.12), mat), true, true);
    bot.position.y = 0.12; group.add(bot);

    const topZ = isMeirenkao ? 0.22 : 0;
    const top = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length + 0.08, 0.11, isStone ? 0.18 : 0.14), mat), true, true);
    top.position.set(0, h, topZ); group.add(top);

    const mid = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length, 0.07, 0.09), mat), true, true);
    mid.position.set(0, h * 0.54, topZ * 0.48); group.add(mid);

    if (isMeirenkao && !isStone) {
      // Built-in wooden bench seat (美人靠坐板)
      const seat = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length, 0.09, 0.44), mat), true, true);
      seat.position.set(0, 0.44, -0.16); group.add(seat);
    }

    const postCount = Math.max(3, Math.round(length / 0.85));
    for (let i = 0; i <= postCount; i++) {
      const px = -length * 0.5 + (i / postCount) * length;
      const isMain = i === 0 || i === postCount || i % 3 === 0;
      const post = groundMesh(new THREE.Mesh(
        new THREE.BoxGeometry(isMain ? 0.12 : 0.055, h, isMain ? 0.12 : 0.06),
        mat
      ), true, true);
      post.position.set(px, h * 0.52, topZ * 0.45);
      if (isMeirenkao && !isStone) post.rotation.x = 0.22;
      group.add(post);

      if (isStone && isMain) {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.10, 7, 7), mat);
        cap.scale.set(1, 1.35, 1); cap.position.set(px, h + 0.14, 0); group.add(cap);
      }
    }
    return group;
  }

  // Suzhou Openwork Carved Hanging Valence ("挂落" — frames pavilion & corridor column bays!)
  function createGualuoFrieze(length, mats) {
    const group = new THREE.Group();
    const mat = mats.timberMat;
    const drop = 0.56;
    const topBar = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length, 0.09, 0.10), mat), true, false);
    group.add(topBar);
    const botBar = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length - 0.18, 0.065, 0.08), mat), true, false);
    botBar.position.y = -drop; group.add(botBar);
    const midBar = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(length - 0.18, 0.055, 0.07), mat), true, false);
    midBar.position.y = -drop * 0.48; group.add(midBar);

    const bays = Math.max(4, Math.round(length / 0.65));
    for (let i = 0; i <= bays; i++) {
      const px = -(length - 0.24) * 0.5 + (i / bays) * (length - 0.24);
      const isEdge = i === 0 || i === bays;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(isEdge ? 0.10 : 0.05, isEdge ? drop + 0.32 : drop, 0.07), mat);
      strut.position.set(px, isEdge ? -(drop + 0.32) * 0.5 : -drop * 0.5, 0);
      group.add(strut);
    }
    return group;
  }

  // Sculpted Porous Taihu Scholar Rock ("太湖石" — 瘦、皱、漏、透!)
  function createTaihuRock(stoneMat, scale, seed) {
    const rand = mulberry32(seed);
    const group = new THREE.Group();
    const rockMat = new THREE.MeshPhongMaterial({
      color: 0x7b8286,
      specular: 0x9aa4aa,
      shininess: 30,
      flatShading: true
    });

    const deform = (geom, amp, sOff) => {
      const n2 = makeNoise2D(seed + sOff);
      const pos = geom.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
        const n = n2.fbm(vx * 1.4 + vy * 0.9, vz * 1.4 - vy * 0.7, 3);
        const s = 1.0 + (n - 0.48) * amp;
        pos.setXYZ(i, vx * s, vy * (0.94 + n * 0.18), vz * s);
      }
      geom.computeVertexNormals();
      return geom;
    };

    // Low carved stone scholar plinth
    const plinth = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 1.35), stoneMat), true, true);
    plinth.position.y = 0.22; group.add(plinth);

    // Main slender top-heavy craggy pillar with real porous hollow loop (漏/透)!
    const mainLoop = deform(new THREE.TorusGeometry(0.68, 0.30, 8, 14), 0.72, 11);
    const m1 = groundMesh(new THREE.Mesh(mainLoop, rockMat), true, true);
    m1.scale.set(0.76, 1.48, 0.70);
    m1.position.set(0, 1.65, 0);
    m1.rotation.y = (rand() - 0.5) * 0.7;
    group.add(m1);

    // Secondary interlocking porous arch crag
    const subLoop = deform(new THREE.TorusGeometry(0.46, 0.22, 7, 12), 0.78, 29);
    const m2 = groundMesh(new THREE.Mesh(subLoop, rockMat), true, true);
    m2.scale.set(0.88, 1.15, 0.75);
    m2.position.set(0.42, 2.38, 0.12);
    m2.rotation.set(0.25, 0.85, -0.35);
    group.add(m2);

    // Crown overhang crag ("瘦皱峰顶")
    const crown = deform(new THREE.DodecahedronGeometry(0.58, 1), 0.68, 53);
    const m3 = groundMesh(new THREE.Mesh(crown, rockMat), true, true);
    m3.scale.set(1.25, 0.76, 0.82);
    m3.position.set(-0.18, 2.86, -0.05);
    group.add(m3);

    // Companion low garden rocks at foot
    [[-0.78, 0.58, 0.32, 0.42], [0.76, 0.52, -0.22, 0.36]].forEach(([rx, ry, rz, rr], idx) => {
      const sub = deform(new THREE.DodecahedronGeometry(rr, 1), 0.62, 81 + idx * 17);
      const rm = groundMesh(new THREE.Mesh(sub, rockMat), true, true);
      rm.position.set(rx, ry, rz); group.add(rm);
    });

    group.scale.setScalar(scale || 1.0);
    return group;
  }

  // Suzhou Water-Polished Brick-Carved Gatehouse ("砖雕门楼" — Image 6!)
  function createBrickCarvedGatehouse(mats, bambooTex, seed, swayingList) {
    const group = new THREE.Group();
    const { stoneMat, plasterMat, wetTileMat, timberMat, brickCarveMat } = mats;
    const greyBrickMat = new THREE.MeshPhongMaterial({ color: 0x7c8388, specular: 0x9aa4aa, shininess: 26 });

    // Refined Suzhou low carved stone threshold plinth ("苏式贴地勒脚", flush on blue-stone street — NO giant water pedestal!)
    const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.74, 9.0), stoneMat), true, true);
    base.position.set(0, 0.68, 0); group.add(base);
    const courtFloor = createFlagstoneDeckRect(11.4, 8.8, mats.flagstoneMat, 0.21);
    courtFloor.position.set(0, 1.06, 0); group.add(courtFloor);

    // Flanking clean whitewashed Suzhou walls capped with dark wet tiles
    [-3.65, 3.65].forEach((wx) => {
      const wall = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.1, 3.45, 0.44), plasterMat), true, true);
      wall.position.set(wx, 2.75, 2.9); group.add(wall);
      const cap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.22, 0.78), wetTileMat), true, true);
      cap.position.set(wx, 4.55, 2.9); group.add(cap);
    });

    // Central Grey-Brick Gate Jambs + Recessed Chestnut Open Doors
    [-1.48, 1.48].forEach((px) => {
      const jamb = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.56, 3.65, 0.68), greyBrickMat), true, true);
      jamb.position.set(px, 2.86, 2.95); group.add(jamb);
    });
    // Slightly ajar chestnut timber doors
    [-1.12, 1.12].forEach((dx) => {
      const door = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.95, 0.10), timberMat), true, true);
      door.position.set(dx * 0.92, 2.52, 2.52);
      door.rotation.y = dx < 0 ? 1.15 : -1.15;
      group.add(door);
    });

    // Ornate Water-Polished Brick Carving Lintel (砖雕枋额字匾)
    const lintel = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(3.85, 1.55, 0.72), greyBrickMat), true, true);
    lintel.position.set(0, 4.82, 2.98); group.add(lintel);
    const carveFace = new THREE.Mesh(new THREE.PlaneGeometry(3.62, 1.38), brickCarveMat);
    carveFace.position.set(0, 4.82, 3.36); group.add(carveFace);

    // Slender upturned Suzhou flying-eave gatehouse crown roof (嫩戗发戗门楼顶!)
    const gateRoof = createCurvedChineseRoof(4.95, 2.25, 1.08, 0.68, mats);
    gateRoof.position.set(0, 5.56, 2.98); group.add(gateRoof);

    // Interior courtyard glimpsed through open doorway: compact sky-well bamboo & Taihu Rock (ZERO roof piercing!)
    const rock = createTaihuRock(stoneMat, 0.82, seed + 19);
    rock.position.set(-0.85, 1.05, 0.88); group.add(rock);
    const innerBamboo = createSparseBambooAccent(bambooTex, 3, 0.55, seed + 37, swayingList);
    innerBamboo.scale.setScalar(0.45);
    innerBamboo.position.set(1.10, 1.05, 0.95); group.add(innerBamboo);

    const backHall = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(9.0, 3.5, 3.6), plasterMat), true, true);
    backHall.position.set(0, 2.8, -2.5); group.add(backHall);
    const backWin = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 2.55), mats.longWinMat);
    backWin.position.set(0, 2.48, -0.68); group.add(backWin);
    const backRoof = createPitchedGableRoof(9.6, 5.0, 1.65, mats);
    backRoof.position.set(0, 4.5, -2.5); group.add(backRoof);
    return group;
  }

  // Traditional Chinese Palace Lantern ("朱红丝绸宫灯" — ONLY for the 7 portfolio showcase buildings!)
  function createChineseLantern(scale, swayingList, seed) {
    const group = new THREE.Group();
    const woodMat = new THREE.MeshLambertMaterial({ color: 0x201a18 });
    const silkMat = new THREE.MeshPhongMaterial({ color: 0xc42922, emissive: 0x62110d, specular: 0xffa088, shininess: 22 });
    const goldMat = new THREE.MeshLambertMaterial({ color: 0xc9a354 });

    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 6), woodMat);
    cord.position.y = -0.32; group.add(cord);

    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.14, 8), woodMat);
    topCap.position.y = -0.68; group.add(topCap);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.30, 0.84, 8), silkMat);
    body.scale.set(1.06, 1.0, 1.06);
    body.position.y = -1.16; group.add(body);

    // Subtle dark-wood ribs framing the lantern silk
    for (let r = 0; r < 4; r++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.018, 5, 16), woodMat);
      rib.position.y = -1.16; rib.rotation.y = (r / 4) * Math.PI; group.add(rib);
    }

    const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.14, 8), woodMat);
    botCap.position.y = -1.62; group.add(botCap);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 7), goldMat);
    knot.position.y = -1.78; group.add(knot);
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.52, 6), silkMat);
    tassel.position.y = -2.08; group.add(tassel);

    group.scale.setScalar(scale || 1.0);
    if (swayingList) swayingList.push({ mesh: group, phase: seed || 0, amp: 0.045 });
    return group;
  }

  // Traditional Carved Dark-Lacquer Calligraphy Signboard ("题字匾额" — for the 7 portfolio landmarks!)
  function createChineseSignboard(zhTitle, width) {
    const c = document.createElement("canvas");
    c.width = 480; c.height = 148;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#1a1716"; ctx.fillRect(0, 0, 480, 148);
    ctx.strokeStyle = "#c8a45c"; ctx.lineWidth = 6; ctx.strokeRect(10, 10, 460, 128);
    ctx.strokeStyle = "rgba(200,164,92,0.52)"; ctx.lineWidth = 2; ctx.strokeRect(20, 20, 440, 108);
    ctx.fillStyle = "#b82924"; ctx.fillRect(42, 46, 36, 56);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 22px 'Noto Serif SC', 'Songti SC', serif"; ctx.textAlign = "center"; ctx.fillText("雅", 60, 82);
    ctx.fillStyle = "#f4e6c2"; ctx.font = "700 52px 'Noto Serif SC', 'Songti SC', serif"; ctx.fillText(zhTitle, 258, 92);
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;

    const w = width || 3.8, h = w * 0.31;
    const grp = new THREE.Group();
    const board = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h + 0.14, 0.16), new THREE.MeshLambertMaterial({ color: 0x201c1a })), true, false);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    face.position.z = 0.09;
    grp.add(board, face);
    return grp;
  }

  // Sculpted Chinese Bronze Tripod Incense Urn ("青铜三足鼎炉" — classic courtyard accent!)
  function createBronzeIncenseUrn(bronzeMat, stoneMat, scale) {
    const group = new THREE.Group();
    const plinth = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.42, 8), stoneMat), true, true);
    plinth.position.y = 0.21; group.add(plinth);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.56, 6), bronzeMat), true, true);
      leg.position.set(Math.cos(a) * 0.36, 0.66, Math.sin(a) * 0.36); group.add(leg);
    }
    const bowl = groundMesh(new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), bronzeMat), true, true);
    bowl.scale.set(1.0, 0.78, 1.0); bowl.position.y = 1.15; group.add(bowl);
    const rim = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 8, 18), bronzeMat), true, true);
    rim.rotation.x = Math.PI * 0.5; rim.position.y = 1.50; group.add(rim);
    [-0.48, 0.48].forEach((ex) => {
      const ear = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 6, 12), bronzeMat), true, false);
      ear.position.set(ex, 1.66, 0); group.add(ear);
    });
    group.scale.setScalar(scale || 1.0);
    return group;
  }

  // 2. Tang/Song Carved Grey-Stone Garden Lantern ("唐宋青石石灯笼" — unique motif for Chapter II 临崖浑天仪!)
  function createStoneGardenLantern(stoneMat, scale) {
    const group = new THREE.Group();
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xf6e6c4 });
    const base = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.58, 0.40, 6), stoneMat), true, true);
    base.position.y = 0.20; group.add(base);
    const shaft = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.26, 1.65, 6), stoneMat), true, true);
    shaft.position.y = 1.22; group.add(shaft);
    const tray = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.28, 0.24, 6), stoneMat), true, true);
    tray.position.y = 2.16; group.add(tray);
    const fireCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.50, 6), glowMat);
    fireCore.position.y = 2.52; group.add(fireCore);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const strut = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.56, 0.07), stoneMat), true, false);
      strut.position.set(Math.cos(a) * 0.32, 2.54, Math.sin(a) * 0.32); group.add(strut);
    }
    const roof = groundMesh(new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.44, 6), stoneMat), true, true);
    roof.position.y = 3.02; group.add(roof);
    const jewel = groundMesh(new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), stoneMat), true, false);
    jewel.scale.set(1, 1.45, 1); jewel.position.y = 3.32; group.add(jewel);
    group.scale.setScalar(scale || 1.0);
    return group;
  }

  // 3. Traditional Chinese Opera Stage Silk Pennant & Barrel Drum ("戏台锦幡 + 梨园堂鼓" — unique motif for Chapter IV 临水古戏台!)
  function createOperaBanner(swayingList, seed) {
    const group = new THREE.Group();
    const rodMat = new THREE.MeshLambertMaterial({ color: 0x241e1c });
    const silkMat = new THREE.MeshLambertMaterial({ color: 0x9e2520, side: THREE.DoubleSide });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xd4b272, side: THREE.DoubleSide });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 6), rodMat);
    bar.rotation.z = Math.PI * 0.5; group.add(bar);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 2.55), silkMat);
    cloth.position.y = -1.30; group.add(cloth);
    const border = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.16), trimMat);
    border.position.set(0, -0.10, 0.01); group.add(border);
    const botTrim = border.clone(); botTrim.position.y = -2.50; group.add(botTrim);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.45, 3), silkMat);
    tip.rotation.x = Math.PI; tip.position.y = -2.80; group.add(tip);
    if (swayingList) swayingList.push({ mesh: group, phase: seed || 0, amp: 0.055 });
    return group;
  }

  function createOperaDrum(timberMat, stoneMat) {
    const group = new THREE.Group();
    const skinMat = new THREE.MeshLambertMaterial({ color: 0xe6decb });
    const bodyMat = new THREE.MeshPhongMaterial({ color: 0x7c1f1a, specular: 0xc89a78, shininess: 32 });
    const stand = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.95), timberMat), true, true);
    stand.position.y = 0.11; group.add(stand);
    [-0.45, 0.45].forEach((lx) => {
      const leg = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.95, 0.16), timberMat), true, true);
      leg.position.set(lx, 0.62, 0); group.add(leg);
    });
    const barrel = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.82, 16), bodyMat), true, true);
    barrel.rotation.x = Math.PI * 0.5; barrel.position.y = 1.02; group.add(barrel);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.43, 18), skinMat);
    face.position.set(0, 1.02, 0.42); group.add(face);
    return group;
  }

  // 4. Suzhou Blue-and-White Porcelain Pine Bonsai ("青花瓷盆景" — unique scholar gallery motif for Chapter V 水榭画廊!)
  function createPorcelainBonsai(canopyTex, stoneMat, seed) {
    const group = new THREE.Group();
    const stand = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.85, 1.15), stoneMat), true, true);
    stand.position.y = 0.42; group.add(stand);

    const c = document.createElement("canvas"); c.width = 128; c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f2f5f8"; ctx.fillRect(0, 0, 128, 64);
    ctx.strokeStyle = "#1d4e89"; ctx.lineWidth = 4; ctx.strokeRect(0, 6, 128, 52);
    for (let x = 14; x < 120; x += 24) {
      ctx.beginPath(); ctx.arc(x, 32, 9, 0, Math.PI * 2); ctx.stroke();
    }
    const potMat = new THREE.MeshPhongMaterial({ map: new THREE.CanvasTexture(c), specular: 0xffffff, shininess: 68 });
    const pot = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.42, 0.56, 14), potMat), true, true);
    pot.position.y = 1.12; group.add(pot);

    const tree = createInkTree(canopyTex, 0.34, seed || 881);
    tree.position.y = 1.38; group.add(tree);
    return group;
  }

  // 5. Traditional Jiangnan Oiled-Paper Umbrella leaning gently by the Stone Bridge ("油纸伞" — unique motif for Chapter VI 白石桥!)
  function createRestingUmbrella() {
    const group = new THREE.Group();
    const handleMat = new THREE.MeshLambertMaterial({ color: 0x3b2b1e });
    const canopyMat = new THREE.MeshPhongMaterial({ color: 0xa62a24, specular: 0xdca098, shininess: 24, side: THREE.DoubleSide });
    const ribMat = new THREE.MeshLambertMaterial({ color: 0xb89660 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.65, 6), handleMat);
    shaft.position.y = 0.82; group.add(shaft);
    const cone = groundMesh(new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.36, 16, 1, true), canopyMat), true, true);
    cone.position.y = 1.48; group.add(cone);
    const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.14, 8), ribMat);
    finial.position.y = 1.70; group.add(finial);
    group.rotation.set(0.55, 0.32, -0.46);
    return group;
  }

  // 6. Swaying Ancient Bronze Eave Wind-Chime with Crimson Silk Tag ("檐下古铜风铎" — unique motif for Chapter VII 廊桥飞鸿屏!)
  function createBronzeWindChime(bronzeMat, swayingList, seed) {
    const group = new THREE.Group();
    const silkMat = new THREE.MeshLambertMaterial({ color: 0xb82924, side: THREE.DoubleSide });
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.52, 5), bronzeMat);
    cord.position.y = -0.26; group.add(cord);
    const bell = groundMesh(new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 8, 1, true), bronzeMat), true, false);
    bell.position.y = -0.70; group.add(bell);
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.68), silkMat);
    tag.position.y = -1.28; group.add(tag);
    if (swayingList) swayingList.push({ mesh: group, phase: seed || 0, amp: 0.068 });
    return group;
  }

  // Helpers: Seamless World-Scale Antique Wet Blue-Stone Flagstone Tops for ALL 7 Portfolio Landmarks & Courtyards!
  function createFlagstoneDeckDisc(radius, segments, flagstoneMat, tileScale) {
    const geom = new THREE.CircleGeometry(radius, segments || 24);
    geom.rotateX(-Math.PI * 0.5);
    const pos = geom.attributes.position, uv = geom.attributes.uv;
    const sc = tileScale || 0.21;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) * sc + 0.5, pos.getZ(i) * sc + 0.5);
    const mesh = new THREE.Mesh(geom, flagstoneMat);
    mesh.receiveShadow = true;
    return mesh;
  }

  function createFlagstoneDeckRect(w, d, flagstoneMat, tileScale) {
    const geom = new THREE.PlaneGeometry(w, d);
    geom.rotateX(-Math.PI * 0.5);
    const pos = geom.attributes.position, uv = geom.attributes.uv;
    const sc = tileScale || 0.21;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) * sc + 0.5, pos.getZ(i) * sc + 0.5);
    const mesh = new THREE.Mesh(geom, flagstoneMat);
    mesh.receiveShadow = true;
    return mesh;
  }

  // FULL TOWN-SURROUNDING ANTIQUE WET BLUE-STONE PAVING ("有房子的地方就被古朴青石板包围" — 2 Flat Terraced Plazas + Retaining Steps + Front Harbor Quay!)
  function createBlueFlagstonePromenades(flagstoneMat, stoneMat) {
    const group = new THREE.Group();
    const zStart = 16.5, zEnd = -174, segs = 96;
    const promY = 1.24;
    const upperY = 2.00;

    // Helper: Build a crisp upward-facing (+Y) curved riverside blue-stone strip
    const addFlatStrip = (side, offStart, offEnd, yLevel, uWidth, vRepeat) => {
      const pos = [], uv = [], idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const z = zStart + (zEnd - zStart) * t;
        const cx = riverCenterX(z), hw = riverHalfWidth(z);
        const x0 = cx + side * (hw + offStart);
        const x1 = cx + side * (hw + offEnd);
        pos.push(x0, yLevel, z, x1, yLevel, z);
        uv.push(0.0, t * vRepeat, uWidth, t * vRepeat);
        if (i < segs) {
          const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
          if (side > 0) idx.push(a, b, c, b, d, c);
          else idx.push(a, c, b, b, c, d);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, flagstoneMat);
      mesh.receiveShadow = true;
      group.add(mesh);
    };

    // Helper: Build a vertical wet stone retaining wall facing TOWARD the canal
    const addVerticalWall = (side, offPos, yTop, yBot, vRep) => {
      const pos = [], uvs = [], idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const z = zStart + (zEnd - zStart) * t;
        const xEdge = riverCenterX(z) + side * (riverHalfWidth(z) + offPos);
        pos.push(xEdge, yTop, z, xEdge, yBot, z);
        uvs.push(t * vRep, 0, t * vRep, 1);
        if (i < segs) {
          const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
          if (side > 0) idx.push(a, c, b, b, c, d);
          else idx.push(a, b, c, b, d, c);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, stoneMat);
      mesh.receiveShadow = true;
      group.add(mesh);
    };

    [-1, 1].forEach((side) => {
      // (A) Primary Riverside Blue-Stone Alley (0.06..4.92m -> U: 0..1 aligns Image-5 transverse slabs + flanking cobbles!)
      addFlatStrip(side, 0.06, 4.92, promY, 1.0, 40.0);

      // (B) Lower Town Courtyard & House-Surrounding Blue-Stone Plaza (4.90..23.6m, surrounds ALL Tier-1 & Tier-2 houses!)
      addFlatStrip(side, 4.90, 23.6, promY - 0.005, 3.8, 40.0);

      // (C) Low Stepped Stone Terrace Wall separating Lower Plaza (1.24) & Upper Plaza (2.00) + Connecting Steps!
      addVerticalWall(side, 23.58, upperY + 0.03, promY - 0.15, 48);
      for (let z = 6; z >= -150; z -= 26) {
        const cx = riverCenterX(z), hw = riverHalfWidth(z), tanA = riverTangentAngle(z);
        const stairG = new THREE.Group();
        for (let st = 0; st < 3; st++) {
          const step = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 2.8), stoneMat), true, true);
          step.position.set(-side * (0.24 + st * 0.42), upperY - 0.13 - st * 0.25, 0);
          stairG.add(step);
        }
        stairG.position.set(cx + side * (hw + 23.55), 0, z);
        stairG.rotation.y = tanA;
        group.add(stairG);
      }

      // (D) Upper Town Courtyard Blue-Stone Plaza (23.58..40.4m, COMPLETELY surrounds ALL Tier-3 & outer wing houses!)
      addFlatStrip(side, 23.58, 40.4, upperY, 3.4, 40.0);

      // Low rustic garden boundary stone curb wall right where town blue-stone meets the bamboo & pine foothill slopes!
      addVerticalWall(side, 40.35, upperY + 0.55, upperY - 0.25, 44);

      // (E) Wet Vertical Blue-Stone Canal Embankment Wall ("石驳岸") + Image-8 Authentic Front Harbor Stone Wharf ("河口码头" + 临水木栏 + 下水石阶!)
      addVerticalWall(side, 0.08, promY + 0.04, -1.6, 48);
      const cxF = riverCenterX(zStart), hwF = riverHalfWidth(zStart);
      const frontQuayLow = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(23.6, promY + 1.64, 0.55), stoneMat), false, true);
      frontQuayLow.position.set(cxF + side * (hwF + 11.86), (promY - 1.6) * 0.5, zStart);
      group.add(frontQuayLow);
      const frontQuayUp = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(16.9, upperY + 1.64, 0.55), stoneMat), false, true);
      frontQuayUp.position.set(cxF + side * (hwF + 32.0), (upperY - 1.6) * 0.5, zStart);
      group.add(frontQuayUp);

      // Stone wharf coping courses, double-sided recessed boat-landing stairs & outer terraced stairs (exact Image 3!)
      const wharfCap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(23.5, 0.24, 0.92), stoneMat), false, true);
      wharfCap.position.set(cxF + side * (hwF + 11.82), promY + 0.06, zStart + 0.06);
      group.add(wharfCap);
      // Lower stepped ashlar stone apron ledge running along the front waterline ("石驳岸退台")
      const lowerLedge = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(23.6, 0.42, 0.78), stoneMat), false, true);
      lowerLedge.position.set(cxF + side * (hwF + 11.86), 0.28, zStart + 0.48);
      group.add(lowerLedge);
      // Staggered carved ashlar block joints & stone mooring bollards ("拴船石桩") along front quay
      [2.2, 5.4, 9.8, 14.6, 19.2].forEach((bx) => {
        const block = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.34, 0.26), stoneMat), false, true);
        block.position.set(cxF + side * (hwF + bx), promY - 0.32, zStart + 0.36);
        group.add(block);
      });
      [1.35, 11.4, 17.8].forEach((mx) => {
        const bollard = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.32), stoneMat), true, true);
        bollard.position.set(cxF + side * (hwF + mx), promY + 0.28, zStart - 0.08);
        group.add(bollard);
      });

      // Double-sided recessed stone boat-landing pier ("双侧下水河埠头" — flat central stone platform + 4 stone steps descending BOTH left & right into the water!)
      const landingX = cxF + side * (hwF + 6.4);
      const landingPlatform = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.38, 1.48), stoneMat), false, true);
      landingPlatform.position.set(landingX, promY - 0.62, zStart + 0.88);
      group.add(landingPlatform);
      const landingCap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.22, 1.62), stoneMat), false, true);
      landingCap.position.set(landingX, promY + 0.06, zStart + 0.90);
      group.add(landingCap);
      [-1, 1].forEach((dir) => {
        for (let st = 0; st < 4; st++) {
          const sW = 0.56, sH = 0.28;
          const sideStep = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(sW, sH + (3 - st) * 0.24, 1.36), stoneMat), false, true);
          sideStep.position.set(landingX + dir * (1.55 + st * 0.48), promY - 0.14 - st * 0.27 - (3 - st) * 0.12, zStart + 0.88);
          group.add(sideStep);
        }
      });

      // Broad 4-step terraced stone stairs ascending from Lower Quay to Upper Courtyard + Outer Quay Stone Steps (Image 3 right red box!)
      const upperStairX = cxF + side * (hwF + 23.6);
      for (let st = 0; st < 4; st++) {
        const uStep = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.20, 4.6), stoneMat), true, true);
        uStep.position.set(upperStairX - side * (0.28 + st * 0.50), upperY - 0.08 - st * 0.19, zStart - 2.6);
        group.add(uStep);
      }
      const upQuayCap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(17.1, 0.24, 0.92), stoneMat), false, true);
      upQuayCap.position.set(cxF + side * (hwF + 32.0), upperY + 0.06, zStart + 0.06);
      group.add(upQuayCap);
      const upQuayLedge = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(17.1, 0.44, 0.74), stoneMat), false, true);
      upQuayLedge.position.set(cxF + side * (hwF + 32.0), 0.36, zStart + 0.46);
      group.add(upQuayLedge);
      for (let st = 0; st < 4; st++) {
        const fUpStep = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.22, 0.48), stoneMat), false, true);
        fUpStep.position.set(cxF + side * (hwF + 26.8), upperY - 0.12 - st * 0.22, zStart + 0.46 + st * 0.36);
        group.add(fUpStep);
      }

      // Corner carved stone harbor wharf railings wrapping neatly into the canal
      const fRail = createCarvedBalustrade(4.2, false, { stoneMat, timberMat: stoneMat }, true);
      fRail.position.set(cxF + side * (hwF + 2.3), promY, zStart - 0.12);
      group.add(fRail);
      const cRail = createCarvedBalustrade(5.4, false, { stoneMat, timberMat: stoneMat }, true);
      cRail.position.set(cxF + side * (hwF + 0.36), promY, zStart - 2.9);
      cRail.rotation.y = Math.PI * 0.5;
      group.add(cRail);

      // (F) Authentic Waterside Stone Step Piers ("河埠头石阶") stepping right down into the emerald canal (Image 4!)
      [-8, -28, -48, -68, -86, -106].forEach((sz, sIdx) => {
        if ((sIdx % 2 === 0 && side > 0) || (sIdx % 2 === 1 && side < 0)) {
          const cx = riverCenterX(sz), hw = riverHalfWidth(sz), tanA = riverTangentAngle(sz);
          const pier = new THREE.Group();
          for (let st = 0; st < 4; st++) {
            const step = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.30, 3.2), stoneMat), true, true);
            step.position.set(-side * (0.28 + st * 0.42), promY - 0.14 - st * 0.28, 0);
            pier.add(step);
          }
          pier.position.set(cx + side * (hw + 0.06), 0, sz);
          pier.rotation.y = tanA;
          group.add(pier);
        }
      });

      // (G) Low carved stone waterside bollard-posts & rails along the blue-stone promenade
      for (let z = 6; z >= -154; z -= 14) {
        if (Math.abs(z + 18) < 10 || Math.abs(z + 36) < 10 || Math.abs(z + 56) < 10 || Math.abs(z + 76) < 10 || Math.abs(z + 96) < 10 || Math.abs(z + 116) < 10 || Math.abs(z + 142) < 16) continue;
        const cx = riverCenterX(z), hw = riverHalfWidth(z), tanA = riverTangentAngle(z);
        const rail = createCarvedBalustrade(4.8, false, { stoneMat, timberMat: stoneMat }, true);
        rail.position.set(cx + side * (hw + 0.36), promY, z);
        rail.rotation.y = Math.PI * 0.5 + tanA;
        group.add(rail);
      }
    });
    return group;
  }

  // ARCH 0: Quiet Monochrome Circular Moon-Gate Garden Wall (素雅月亮门庭院 · 门内古树与墨竹 — ZERO red lanterns!)
  function createMoonGateCourtyard(mats, canopyTex, bambooTex, seed, swayingList) {
    const group = new THREE.Group();
    const { stoneMat, plasterMat, wetTileMat, timberMat, octWinMat } = mats;

    const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.74, 9.2), stoneMat), true, true);
    base.position.set(0, 0.68, 0); group.add(base);
    const courtFloor = createFlagstoneDeckRect(11.4, 9.0, mats.flagstoneMat, 0.21);
    courtFloor.position.set(0, 1.06, 0); group.add(courtFloor);

    const wallShape = new THREE.Shape();
    wallShape.moveTo(-5.4, 0); wallShape.lineTo(5.4, 0); wallShape.lineTo(5.4, 3.6);
    wallShape.lineTo(2.4, 3.6); wallShape.quadraticCurveTo(0, 5.2, -2.4, 3.6); wallShape.lineTo(-5.4, 3.6); wallShape.closePath();
    const hole = new THREE.Path(); hole.absarc(0, 1.65, 1.58, 0, Math.PI * 2, true); wallShape.holes.push(hole);

    const wallGeom = new THREE.ExtrudeGeometry(wallShape, { depth: 0.42, bevelEnabled: false, curveSegments: 32 });
    wallGeom.translate(0, 1.05, 2.8);
    group.add(groundMesh(new THREE.Mesh(wallGeom, plasterMat), true, true));

    const capLeft = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 0.72), wetTileMat), true, true);
    capLeft.position.set(-3.9, 4.72, 3.01); group.add(capLeft);
    const capRight = capLeft.clone(); capRight.position.x = 3.9; group.add(capRight);
    const capArch = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.16, 8, 24, Math.PI * 0.72), wetTileMat), true, true);
    capArch.position.set(0, 2.95, 3.01); capArch.rotation.z = Math.PI * 0.14; group.add(capArch);

    const gateTrim = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(1.60, 0.10, 8, 36), timberMat), true, true);
    gateTrim.position.set(0, 2.70, 3.01); group.add(gateTrim);

    [-3.7, 3.7].forEach((wx) => {
      const ow = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.55), octWinMat);
      ow.position.set(wx, 2.85, 3.25); group.add(ow);
    });

    // Compact sky-well scholar tree & bamboo cleanly centered inside open courtyard (ZERO roof piercing!)
    const innerTree = createInkTree(canopyTex, 0.54, seed + 17);
    innerTree.position.set(0.85, 1.05, 0.92); group.add(innerTree);
    const innerRock = createTaihuRock(stoneMat, 0.80, seed + 71);
    innerRock.position.set(-1.15, 1.05, 0.95); group.add(innerRock);
    const innerBamboo = createSparseBambooAccent(bambooTex, 3, 0.48, seed + 31, swayingList);
    innerBamboo.scale.setScalar(0.46);
    innerBamboo.position.set(-2.35, 1.05, 1.05); group.add(innerBamboo);

    const backHall = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(9.2, 3.4, 3.6), plasterMat), true, true);
    backHall.position.set(0, 2.75, -2.5); group.add(backHall);
    const backRoof = createPitchedGableRoof(9.8, 5.0, 1.6, mats);
    backRoof.position.set(0, 4.4, -2.5); group.add(backRoof);
    return group;
  }

  // ARCHETYPES 1–5: Pure Suzhou Monochrome Architecture (粉墙黛瓦栗壳木 · 硬山/观音兜 · 满堂长窗 · 美人靠雕栏 · 河埠头!)
  function createDistinctInkBuilding(mats, archId, scale, seed, bambooTex, swayingList) {
    const rand = mulberry32(seed);
    const group = new THREE.Group();
    const { stoneMat, plasterMat, wetTileMat, timberMat, winMat, longWinMat, octWinMat } = mats;

    // Helper: Add crisp recessed dark-wood Suzhou carved windows with stone sills on secondary white walls (Images 1 & 2!)
    const addRecessedSuzhouWindows = (x, y, z, normalAxis, count, winW, winH, spacing) => {
      const isX = normalAxis === "+x" || normalAxis === "-x";
      const sgn = normalAxis === "+x" || normalAxis === "+z" ? 1 : -1;
      const rotY = normalAxis === "+z" ? 0 : normalAxis === "-z" ? Math.PI : normalAxis === "+x" ? Math.PI * 0.5 : -Math.PI * 0.5;
      for (let i = 0; i < count; i++) {
        const off = (i - (count - 1) * 0.5) * (spacing || 1.9);
        const wg = new THREE.Group();
        const frame = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.18, winH + 0.18, 0.10), timberMat);
        wg.add(frame);
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), longWinMat);
        pane.position.z = 0.056; wg.add(pane);
        const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.30, 0.10, 0.18), stoneMat);
        sill.position.set(0, -winH * 0.5 - 0.11, 0.04); wg.add(sill);
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.26, 0.09, 0.15), timberMat);
        lintel.position.set(0, winH * 0.5 + 0.10, 0.03); wg.add(lintel);

        wg.rotation.y = rotY;
        if (isX) wg.position.set(x + sgn * 0.04, y, z + off);
        else wg.position.set(x + off, y, z + sgn * 0.04);
        group.add(wg);
      }
    };

    // Helper: Add authentic Suzhou Chestnut Timber Framing & Carved Lattice Windows on BOTH Gable End Walls (facing main incoming canal view!)
    const addGableTimberDetails = (gx, h, d, yBase, isLeft) => {
      const faceX = isLeft ? gx - 0.04 : gx + 0.28;
      const rotY = isLeft ? -Math.PI * 0.5 : Math.PI * 0.5;
      // Chestnut horizontal tie-beams & vertical corner/center framing posts ("穿斗木构")
      [yBase + h * 0.50, yBase + h - 0.14].forEach((by) => {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, d * 0.96), timberMat);
        beam.position.set(faceX, by, 0); group.add(beam);
      });
      [-d * 0.44, 0, d * 0.44].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, h * 0.96, 0.15), timberMat);
        post.position.set(faceX, yBase + h * 0.48, pz); group.add(post);
      });
      // Upper carved chestnut wooden lattice window band + lower dark wooden window/door
      if (h > 4.2) {
        const upWin = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.72, 1.55), longWinMat);
        upWin.position.set(faceX + (isLeft ? -0.05 : 0.05), yBase + h * 0.72, 0);
        upWin.rotation.y = rotY; group.add(upWin);
      }
      const loWin = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.62, 1.85), longWinMat);
      loWin.position.set(faceX + (isLeft ? -0.05 : 0.05), yBase + 1.25, 0);
      loWin.rotation.y = rotY; group.add(loWin);
    };

    // Helper: Authentic Suzhou Triangular Herringbone Gable Wall ("人字形硬山墙" + 穿斗木构与花窗!)
    const addHerringboneGables = (w, h, d, ridgeH, yBase, xOff) => {
      const ox = xOff || 0;
      const gShape = new THREE.Shape();
      gShape.moveTo(-d * 0.52, 0);
      gShape.lineTo(d * 0.52, 0);
      gShape.lineTo(d * 0.52, h);
      gShape.lineTo(0, h + ridgeH + 0.28);
      gShape.lineTo(-d * 0.52, h);
      gShape.closePath();
      const gGeom = new THREE.ExtrudeGeometry(gShape, { depth: 0.24, bevelEnabled: false });
      gGeom.rotateY(Math.PI * 0.5);

      [ox - w * 0.5 - 0.14, ox + w * 0.5 - 0.10].forEach((gx, idx) => {
        const gw = groundMesh(new THREE.Mesh(gGeom, plasterMat), true, true);
        gw.position.set(gx, yBase, 0); group.add(gw);
        addGableTimberDetails(gx, h, d, yBase, idx === 0);
        // Sloped dark clay tile coping capping both herringbone roof shoulders!
        const sLen = Math.hypot(d * 0.54, ridgeH + 0.30), sAng = Math.atan2(ridgeH + 0.30, d * 0.54);
        [-1, 1].forEach((sz) => {
          const cap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, sLen), wetTileMat), false, true);
          cap.position.set(gx + 0.12, yBase + h + (ridgeH + 0.30) * 0.5 + 0.08, sz * d * 0.27);
          cap.rotation.x = sz * sAng;
          group.add(cap);
        });
      });
    };

    // Helper: Authentic Suzhou Curved Guanyindou Gable Wall ("观音兜山墙" + 穿斗木构与花窗!)
    const addGuanyindouGables = (w, h, d, ridgeH, yBase, xOff) => {
      const ox = xOff || 0;
      const gShape = new THREE.Shape();
      gShape.moveTo(-d * 0.52, 0);
      gShape.lineTo(d * 0.52, 0);
      gShape.lineTo(d * 0.52, h + 0.35);
      gShape.quadraticCurveTo(d * 0.26, h + ridgeH + 0.55, 0, h + ridgeH + 0.42);
      gShape.quadraticCurveTo(-d * 0.26, h + ridgeH + 0.55, -d * 0.52, h + 0.35);
      gShape.closePath();
      const gGeom = new THREE.ExtrudeGeometry(gShape, { depth: 0.24, bevelEnabled: false, curveSegments: 16 });
      gGeom.rotateY(Math.PI * 0.5);

      [ox - w * 0.5 - 0.14, ox + w * 0.5 - 0.10].forEach((gx, idx) => {
        const gw = groundMesh(new THREE.Mesh(gGeom, plasterMat), true, true);
        gw.position.set(gx, yBase, 0); group.add(gw);
        addGableTimberDetails(gx, h, d, yBase, idx === 0);
        // Gently arched dark-tile coping hugging the Guanyindou shoulder curves!
        const sLen = Math.hypot(d * 0.52, ridgeH + 0.18), sAng = Math.atan2(ridgeH + 0.18, d * 0.52);
        [-1, 1].forEach((sz) => {
          const cap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.15, sLen), wetTileMat), false, true);
          cap.position.set(gx + 0.12, yBase + h + 0.38 + (ridgeH + 0.18) * 0.5, sz * d * 0.26);
          cap.rotation.x = sz * sAng * 0.86;
          group.add(cap);
        });
      });
    };

    // Refined Suzhou low stone threshold plinth ("低矮青石勒脚", resting flush on the flat terraced blue-stone plaza — NO giant water pedestals!)
    if (archId === 1) {
      // ARCH 1: Authentic Suzhou 2-Story Waterside Residence (人字硬山墙 + 满堂格扇长窗 + 美人靠雕栏 + 双进合院!)
      const w = 8.4, h = 5.4, d = 5.6;
      const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.72, d + 2.0), stoneMat), true, true);
      base.position.set(0, 0.69, 0.45); group.add(base);
      const body = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat), true, true);
      body.position.y = h * 0.5 + 1.0; group.add(body);

      // Upper 2nd-story full-width Suzhou Chestnut Lattice Window Band (满堂长窗!)
      const upperBand = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.8, 1.92), longWinMat);
      upperBand.position.set(0, 5.10, d * 0.5 + 0.05); group.add(upperBand);

      // Ground-floor Waterside Porch with Slender Columns, Carved 挂落 & Outward-Leaning 美人靠 Balustrade!
      const porchD = 1.45;
      [-w * 0.44, 0, w * 0.44].forEach((cx) => {
        const col = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 2.75, 8), timberMat), true, true);
        col.position.set(cx, 2.38, d * 0.5 + porchD); group.add(col);
      });
      const lowerWin = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.2, 2.35), longWinMat);
      lowerWin.position.set(0, 2.28, d * 0.5 + 0.05); group.add(lowerWin);

      const gualuo = createGualuoFrieze(w - 0.6, mats);
      gualuo.position.set(0, 3.62, d * 0.5 + porchD); group.add(gualuo);

      const meirenkao = createCarvedBalustrade(w * 0.44, true, mats, false);
      meirenkao.position.set(-w * 0.22, 1.05, d * 0.5 + porchD); group.add(meirenkao);

      // Lower porch rain-shed tile roof (披水檐)
      const porchRoof = createPitchedGableRoof(w + 0.4, porchD + 1.4, 0.72, mats);
      porchRoof.position.set(0, 3.68, d * 0.5 + porchD * 0.52); group.add(porchRoof);

      // Crisp 2-step carved stone doorway threshold step resting flush on blue-stone street + street-corner potted plants!
      const step1 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.52), stoneMat), true, true);
      step1.position.set(w * 0.22, 1.00, d * 0.5 + porchD + 0.28); group.add(step1);
      const plants1 = createCornerPottedPlants(seed + 13);
      plants1.position.set(-w * 0.44, 1.06, d * 0.5 + porchD + 0.52); group.add(plants1);

      const roof = createPitchedGableRoof(w + 0.8, d + 2.0, 2.15, mats);
      roof.position.y = h + 0.94; group.add(roof);
      addHerringboneGables(w, h, d, 2.15, 1.0);

      // Rear interlocking courtyard wing + matching back & side Suzhou lattice windows!
      const rearWing = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w - 0.8, h * 0.82, 3.8), plasterMat), true, true);
      rearWing.position.set(0, h * 0.41 + 1.0, -d * 0.5 - 3.0); group.add(rearWing);
      const rearWin = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.8, 2.15), longWinMat);
      rearWin.position.set(0, 2.85, -d * 0.5 - 4.94); rearWin.rotation.y = Math.PI; group.add(rearWin);
      addRecessedSuzhouWindows(-(w - 0.8) * 0.5, 3.10, -d * 0.5 - 3.0, "-x", 1, 1.15, 1.32, 0);
      addRecessedSuzhouWindows( (w - 0.8) * 0.5, 3.10, -d * 0.5 - 3.0, "+x", 1, 1.15, 1.32, 0);
      const rearRoof = createPitchedGableRoof(w - 0.2, 5.2, 1.75, mats);
      rearRoof.position.set(0, h * 0.82 + 0.96, -d * 0.5 - 3.0); group.add(rearRoof);
    } else if (archId === 2) {
      // ARCH 2: Suzhou Guanyindou Arched-Gable Gallery ("观音兜山墙 + 临水雕栏河厅", Image 5 & 6!)
      const w = 8.8, h = 5.3, d = 5.4;
      const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w + 3.0, 0.72, d + 2.6), stoneMat), true, true);
      base.position.set(0.9, 0.69, 0.55); group.add(base);
      const main = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat), true, true);
      main.position.set(-0.5, h * 0.5 + 1.0, 0); group.add(main);

      // 2nd-story cantilevered chestnut-wood gallery + carved wooden railing (二楼木雕廊栏!)
      const balcFloor = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.22, 1.45), timberMat), true, true);
      balcFloor.position.set(-0.5, 3.72, d * 0.5 + 0.62); group.add(balcFloor);
      const balcWin = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.0, 2.15), longWinMat);
      balcWin.position.set(-0.5, 4.90, d * 0.5 + 0.06); group.add(balcWin);
      const balcRail = createCarvedBalustrade(w - 0.6, false, mats, false);
      balcRail.position.set(-0.5, 3.78, d * 0.5 + 1.24); group.add(balcRail);
      const balcGualuo = createGualuoFrieze(w - 0.6, mats);
      balcGualuo.position.set(-0.5, 6.08, d * 0.5 + 1.22); group.add(balcGualuo);
      [-w * 0.44 - 0.5, -0.5, w * 0.44 - 0.5].forEach((cx) => {
        const post = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 5.2, 8), timberMat), true, true);
        post.position.set(cx, 3.62, d * 0.5 + 1.22); group.add(post);
      });

      const groundWin = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.4, 2.30), longWinMat);
      groundWin.position.set(-0.5, 2.30, d * 0.5 + 0.05); group.add(groundWin);
      // Matching rear 2-story Suzhou lattice windows so back side is equally rich!
      const backWinUp = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.2, 1.95), longWinMat);
      backWinUp.position.set(-0.5, 4.90, -d * 0.5 - 0.05); backWinUp.rotation.y = Math.PI; group.add(backWinUp);
      const backWinLo = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.6, 2.20), longWinMat);
      backWinLo.position.set(-0.5, 2.30, -d * 0.5 - 0.05); backWinLo.rotation.y = Math.PI; group.add(backWinLo);

      const mainRoof = createPitchedGableRoof(w + 0.8, d + 2.8, 2.10, mats);
      mainRoof.position.set(-0.5, h + 0.94, 0.48); group.add(mainRoof);
      addGuanyindouGables(w, h, d, 2.10, 1.0, -0.5);

      // Attached low perpendicular wing with herringbone gable + recessed dark-wood Suzhou windows on ALL blank walls (Images 1 & 2!)
      const wing = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.0, 3.4, 6.0), plasterMat), true, true);
      wing.position.set(4.5, 2.7, 1.1); group.add(wing);
      addRecessedSuzhouWindows(6.50, 2.72, 1.1, "+x", 2, 1.08, 1.40, 2.15);
      addRecessedSuzhouWindows(2.50, 2.72, 1.1, "-x", 2, 1.08, 1.40, 2.15);
      addRecessedSuzhouWindows(4.50, 2.72, -1.90, "-z", 1, 1.24, 1.36, 0);
      const wingDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.2), mats.timberMat);
      wingDoor.position.set(4.5, 2.15, 4.14); group.add(wingDoor);
      const wingCanopy = createPitchedGableRoof(2.6, 1.35, 0.45, mats);
      wingCanopy.position.set(4.5, 3.35, 4.55); group.add(wingCanopy);
      const plants2 = createCornerPottedPlants(seed + 29);
      plants2.position.set(3.2, 1.06, 4.45); group.add(plants2);
      const wingRoof = createPitchedGableRoof(6.6, 4.8, 1.45, mats);
      wingRoof.rotation.y = Math.PI * 0.5; wingRoof.position.set(4.5, 4.38, 1.1); group.add(wingRoof);
    } else if (archId === 3) {
      // ARCH 3: Suzhou White-Wall Garden Hall with Octagonal Leak-Windows, Carved Rail & Bamboo (漏窗花厅!)
      const w = 9.4, h = 3.9, d = 5.0;
      const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w + 1.0, 0.72, d + 1.6), stoneMat), true, true);
      base.position.set(0, 0.69, 0.3); group.add(base);
      const body = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat), true, true);
      body.position.y = h * 0.5 + 1.0; group.add(body);
      [-3.0, 3.0].forEach((wx) => {
        const ow = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.78), octWinMat);
        ow.position.set(wx, 3.1, d * 0.5 + 0.05); group.add(ow);
      });
      const door = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.55), longWinMat);
      door.position.set(0, 2.40, d * 0.5 + 0.05); group.add(door);

      const railL = createCarvedBalustrade(2.7, true, mats, false);
      railL.position.set(-2.9, 1.05, d * 0.5 + 0.92); group.add(railL);
      const doorAwning = createPitchedGableRoof(3.9, 1.65, 0.52, mats);
      doorAwning.position.set(0, 3.68, d * 0.5 + 0.68); group.add(doorAwning);
      const plants3 = createCornerPottedPlants(seed + 41);
      plants3.position.set(1.9, 1.06, d * 0.5 + 0.85); group.add(plants3);
      // Recessed Suzhou windows on blank rear & gable walls (ZERO eave-piercing bamboo!)
      addRecessedSuzhouWindows(0, 2.95, -d * 0.5, "-z", 2, 1.28, 1.42, 3.6);
      addRecessedSuzhouWindows(-w * 0.5, 2.95, 0, "-x", 1, 1.28, 1.42, 0);
      addRecessedSuzhouWindows( w * 0.5, 2.95, 0, "+x", 1, 1.28, 1.42, 0);

      const roof = createCurvedChineseRoof(w + 1.8, d + 2.4, 2.0, 0.82, mats);
      roof.position.y = h + 0.96; group.add(roof);
    } else if (archId === 4) {
      // ARCH 4: Slender Suzhou Two-Tier Waterside Corner Pavilion ("重檐嫩戗水阁" + 环绕美人靠雕栏!)
      const w = 5.6, h1 = 3.5, h2 = 2.5;
      const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w + 1.4, 0.72, w + 1.4), stoneMat), true, true);
      base.position.y = 0.69; group.add(base);
      const b1 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h1, w), plasterMat), true, true);
      b1.position.y = h1 * 0.5 + 1.0; group.add(b1);
      const w1 = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.2, 2.4), longWinMat);
      w1.position.set(0, 2.4, w * 0.5 + 0.05); group.add(w1);
      addRecessedSuzhouWindows(0, 2.75, -w * 0.5, "-z", 1, 1.45, 1.45, 0);
      addRecessedSuzhouWindows(-w * 0.5, 2.75, 0, "-x", 1, 1.45, 1.45, 0);
      addRecessedSuzhouWindows( w * 0.5, 2.75, 0, "+x", 1, 1.45, 1.45, 0);

      const rFront = createCarvedBalustrade(w + 0.4, true, mats, false);
      rFront.position.set(0, 1.05, w * 0.5 + 0.58); group.add(rFront);

      const r1 = createCurvedChineseRoof(w + 2.4, w + 2.4, 1.4, 0.78, mats);
      r1.position.y = h1 + 0.95; group.add(r1);
      const b2 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h2, w * 0.72), timberMat), true, true);
      b2.position.y = h1 + 1.45 + h2 * 0.5; group.add(b2);
      [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5].forEach((ry) => {
        const wp = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.68), longWinMat);
        wp.position.set(Math.sin(ry) * (w * 0.37), h1 + 2.70, Math.cos(ry) * (w * 0.37));
        wp.rotation.y = ry; group.add(wp);
      });
      const r2 = createCurvedChineseRoof(w * 0.72 + 2.2, w * 0.72 + 2.2, 1.85, 0.84, mats);
      r2.position.y = h1 + 1.4 + h2; group.add(r2);
    } else {
      // ARCH 5: Split-Level Suzhou Canal Cottage with Herringbone Gables, Carved Rail & Threshold Step
      const w = 6.6, h = 3.4, d = 4.8;
      const base = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w + 3.2, 0.72, d + 1.4), stoneMat), true, true);
      base.position.set(0.8, 0.69, 0.25); group.add(base);
      const step5 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.52), stoneMat), true, true);
      step5.position.set(-1.4, 1.00, d * 0.5 + 0.58); group.add(step5);
      const b1 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat), true, true);
      b1.position.set(-0.6, h * 0.5 + 1.0, 0); group.add(b1);
      const w1 = new THREE.Mesh(new THREE.PlaneGeometry(w - 1.4, 2.2), longWinMat);
      w1.position.set(-0.6, 2.35, d * 0.5 + 0.05); group.add(w1);
      addRecessedSuzhouWindows(-0.6, 2.68, -d * 0.5, "-z", 2, 1.06, 1.36, 2.25);
      const r1 = createPitchedGableRoof(w + 0.8, d + 1.8, 1.60, mats);
      r1.position.set(-0.6, h + 0.96, 0); group.add(r1);
      addHerringboneGables(w, h, d, 1.60, 1.0, -0.6);

      const b2 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.0, 4.7, 4.4), plasterMat), true, true);
      b2.position.set(3.5, 3.35, -0.4); group.add(b2);
      const w2 = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.65), longWinMat);
      w2.position.set(3.5, 4.5, 1.84); group.add(w2);
      addRecessedSuzhouWindows(3.5, 2.38,  1.80, "+z", 1, 1.22, 1.32, 0);
      addRecessedSuzhouWindows(5.5, 2.45, -0.40, "+x", 1, 1.18, 1.32, 0);
      addRecessedSuzhouWindows(5.5, 4.45, -0.40, "+x", 1, 1.18, 1.26, 0);
      addRecessedSuzhouWindows(3.5, 2.45, -2.60, "-z", 1, 1.18, 1.32, 0);
      addRecessedSuzhouWindows(3.5, 4.45, -2.60, "-z", 1, 1.18, 1.26, 0);
      const rail2 = createCarvedBalustrade(2.8, false, mats, false);
      rail2.position.set(3.5, 3.62, 2.02); group.add(rail2);
      const plants5 = createCornerPottedPlants(seed + 67);
      plants5.position.set(1.8, 1.06, 2.35); group.add(plants5);
      const r2 = createPitchedGableRoof(4.6, 5.4, 1.65, mats);
      r2.rotation.y = Math.PI * 0.5; r2.position.set(3.5, 5.64, -0.4); group.add(r2);
    }

    if (rand() > 0.5) group.scale.x = -1;
    group.scale.multiplyScalar(scale || 1.0);
    return group;
  }

  // Classic Chinese Ink Pine Tree ("水墨苍松" — gnarled trunk + tiered flat cloud-pad crowns for nearby mountain slopes!)
  function createInkPineTree(canopyTex, scale, seed) {
    const rand = mulberry32(seed);
    const group = new THREE.Group();
    const barkMat = new THREE.MeshLambertMaterial({ color: 0x1b1e1f });
    const needleMat = new THREE.MeshBasicMaterial({ map: canopyTex, color: 0xd0d8d4, transparent: true, alphaTest: 0.06, depthWrite: false, side: THREE.DoubleSide });
    const h = 6.2 + rand() * 3.4;
    const leanX = (rand() - 0.5) * 2.2, leanZ = (rand() - 0.5) * 1.8;
    const trunk = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -3.4, 0),
      new THREE.Vector3(leanX * 0.35, h * 0.34, leanZ * 0.35),
      new THREE.Vector3(leanX * 0.72, h * 0.68, leanZ * 0.68),
      new THREE.Vector3(leanX, h, leanZ)
    ]);
    group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(trunk, 10, 0.19, 6, false), barkMat), false, false));

    const addPinePad = (pos, w, dH) => {
      for (let k = 0; k < 2; k++) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, dH), needleMat);
        pl.position.copy(pos);
        pl.rotation.y = rand() * 0.7 + k * (Math.PI * 0.5);
        group.add(pl);
      }
      const cap = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.92, w * 0.85), needleMat);
      cap.rotation.x = -Math.PI * 0.5;
      cap.position.set(pos.x, pos.y + dH * 0.14, pos.z);
      group.add(cap);
    };

    const top = trunk.getPoint(1.0);
    addPinePad(top.clone().add(new THREE.Vector3(0, 0.65, 0)), 5.8, 2.7);
    [0.58, 0.78].forEach((bt, idx) => {
      const p0 = trunk.getPoint(bt);
      const dir = idx === 0 ? 1 : -1;
      const bEnd = p0.clone().add(new THREE.Vector3(dir * (2.2 + rand() * 1.4), 0.55, (rand() - 0.5) * 1.8));
      group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, bEnd]), 5, 0.09, 5, false), barkMat), false, false));
      addPinePad(bEnd.clone().add(new THREE.Vector3(0, 0.35, 0)), 4.4 + rand() * 1.2, 2.1);
    });

    group.scale.setScalar(scale || 1.0);
    return group;
  }

  function createInkTree(canopyTex, scale, seed) {
    const rand = mulberry32(seed);
    const group = new THREE.Group();
    const barkMat = new THREE.MeshLambertMaterial({ color: 0x1d2022 });
    const leafMat = new THREE.MeshBasicMaterial({ map: canopyTex, transparent: true, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide });
    const trunk = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.2, 0), new THREE.Vector3((rand() - 0.5) * 0.6, 1.4, (rand() - 0.5) * 0.4),
      new THREE.Vector3((rand() - 0.3) * 1.4, 3.4, (rand() - 0.5) * 0.5), new THREE.Vector3((rand() - 0.2) * 1.8, 5.0, (rand() - 0.4) * 0.5)
    ]);
    group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(trunk, 10, 0.13, 7, false), barkMat), true, false));
    const midPt = trunk.getPoint(0.58);
    const fork = new THREE.CatmullRomCurve3([midPt, midPt.clone().add(new THREE.Vector3(-1.0, 1.1, 0.35))]);
    group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(fork, 6, 0.075, 6, false), barkMat), true, false));
    const addCloud = (pos, w, h) => {
      for (let k = 0; k < 2; k++) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), leafMat);
        pl.position.copy(pos); pl.rotation.y = rand() * 0.8 + k * Math.PI * 0.5; group.add(pl);
      }
    };
    const top = trunk.getPoint(1.0);
    addCloud(top.clone().add(new THREE.Vector3(0, 0.9, 0)), 4.8, 3.8);
    addCloud(top.clone().add(new THREE.Vector3(1.6, -0.3, 0.4)), 3.6, 2.8);
    addCloud(top.clone().add(new THREE.Vector3(-1.5, -0.4, -0.3)), 3.4, 2.6);
    group.scale.setScalar(scale || 1.0);
    return group;
  }

  function createSparseBambooAccent(leafClusterTex, stalkCount, radius, seed, swayingList) {
    const rand = mulberry32(seed);
    const grove = new THREE.Group();
    const culmMat = new THREE.MeshLambertMaterial({ color: 0x32373a });
    const nodeMat = new THREE.MeshLambertMaterial({ color: 0x16191c });
    const leafMat = new THREE.MeshBasicMaterial({ map: leafClusterTex, transparent: true, alphaTest: 0.06, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < stalkCount; i++) {
      const ang = (i / stalkCount) * Math.PI * 2 + rand() * 0.7, r = (0.35 + rand() * 0.65) * radius;
      const totalH = 7.4 + rand() * 4.5, rad = 0.07 + rand() * 0.038;
      const leanX = (rand() - 0.5) * 1.6, leanZ = (rand() - 0.5) * 1.6;
      const sg = new THREE.Group(); sg.position.set(Math.cos(ang) * r, -0.5, Math.sin(ang) * r);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0), new THREE.Vector3(leanX * 0.25, totalH * 0.38, leanZ * 0.25),
        new THREE.Vector3(leanX * 0.68, totalH * 0.72, leanZ * 0.68), new THREE.Vector3(leanX, totalH, leanZ)
      ]);
      sg.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, rad, 6, false), culmMat), true, false));
      const nodes = Math.floor(totalH / 2.1);
      for (let n = 1; n < nodes; n++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(rad * 1.18, 0.018, 4, 8), nodeMat);
        ring.rotation.x = Math.PI / 2; ring.position.copy(curve.getPoint(n / nodes)); sg.add(ring);
      }
      [0.70, 0.88, 0.98].forEach((t) => {
        const sz = 2.1 + rand() * 1.4;
        const lf = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), leafMat);
        lf.position.copy(curve.getPoint(t)); lf.rotation.y = rand() * Math.PI; sg.add(lf);
      });
      grove.add(sg);
      if (swayingList) swayingList.push({ mesh: sg, phase: rand() * Math.PI * 2, amp: 0.015 + rand() * 0.014 });
    }
    return grove;
  }

  function createInkWeepingWillow(willowTex, scale, seed, swayingList) {
    const rand = mulberry32(seed);
    const group = new THREE.Group();
    const barkMat = new THREE.MeshLambertMaterial({ color: 0x202326 });
    const leafMat = new THREE.MeshBasicMaterial({ map: willowTex, transparent: true, alphaTest: 0.05, depthWrite: false, side: THREE.DoubleSide });
    const trunk = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.2, 0), new THREE.Vector3(0.45, 1.5, 0.2),
      new THREE.Vector3(1.25, 3.8, 0.4), new THREE.Vector3(2.15, 5.4, 0.35)
    ]);
    group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(trunk, 12, 0.145, 7, false), barkMat), true, false));
    [
      { t: 0.65, end: new THREE.Vector3(3.8, 5.6, 1.2), dropW: 4.4, dropH: 5.4 },
      { t: 0.78, end: new THREE.Vector3(0.2, 6.2, -1.5), dropW: 4.0, dropH: 5.0 },
      { t: 0.95, end: new THREE.Vector3(3.2, 6.6, -0.6), dropW: 4.8, dropH: 5.8 }
    ].forEach((b, idx) => {
      const p0 = trunk.getPoint(b.t), mid = p0.clone().lerp(b.end, 0.55).add(new THREE.Vector3(0, 0.7, 0));
      group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, mid, b.end]), 7, 0.085, 6, false), barkMat), true, false));
      const cp = new THREE.Group(); cp.position.copy(b.end);
      for (let k = 0; k < 3; k++) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(b.dropW, b.dropH), leafMat);
        pl.position.y = -b.dropH * 0.42; pl.rotation.y = rand() * 0.5 + k * (Math.PI / 3); cp.add(pl);
      }
      group.add(cp);
      swayingList.push({ mesh: cp, phase: seed + idx * 1.4, amp: 0.030 });
    });
    group.scale.setScalar(scale || 1.0);
    return group;
  }

  function createSculptedPavilion(mats) {
    const group = new THREE.Group();
    const { stoneMat, flagstoneMat, timberMat } = mats;
    const midMat = new THREE.MeshPhongMaterial({ color: 0x393d42, specular: 0x7a8288, shininess: 28, side: THREE.DoubleSide });

    const quay = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(15.6, 3.0, 10.2), stoneMat), true, true);
    quay.position.y = 0.10; group.add(quay);
    const terrace = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.34, 9.2), stoneMat), true, true);
    terrace.position.y = 1.75; group.add(terrace);
    const terraceFlag = createFlagstoneDeckRect(14.5, 9.1, flagstoneMat, 0.21);
    terraceFlag.position.y = 1.935; group.add(terraceFlag);
    for (let s = 0; s < 3; s++) {
      const step = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.24, 0.60), stoneMat), true, true);
      step.position.set(0, 1.56 - s * 0.20, 4.95 + s * 0.44); group.add(step);
    }

    [[-5.6, -3.2], [0, -3.2], [5.6, -3.2], [-5.6, 3.2], [5.6, 3.2]].forEach(([cx, cz]) => {
      const plinth = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.38, 12), stoneMat), true, true);
      plinth.position.set(cx, 2.12, cz); group.add(plinth);
      const col = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 6.2, 10), timberMat), true, true);
      col.position.set(cx, 5.18, cz); group.add(col);
      const cap = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.86), midMat), true, true);
      cap.position.set(cx, 8.15, cz); group.add(cap);
    });
    const frontBeam = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.30, 0.28), timberMat), true, true);
    frontBeam.position.set(0, 8.15, 3.2); group.add(frontBeam);
    const backBeam = frontBeam.clone(); backBeam.position.z = -3.2; group.add(backBeam);

    // Suzhou Openwork Carved Hanging Valence ("挂落") across front & side eaves + side "美人靠" carved railings!
    const frontGualuo = createGualuoFrieze(11.0, mats);
    frontGualuo.position.set(0, 7.98, 3.2); group.add(frontGualuo);
    [-5.6, 5.6].forEach((sx) => {
      const sideGualuo = createGualuoFrieze(6.2, mats);
      sideGualuo.rotation.y = Math.PI * 0.5; sideGualuo.position.set(sx, 7.98, 0); group.add(sideGualuo);
      const sideRail = createCarvedBalustrade(6.0, true, mats, false);
      sideRail.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      sideRail.position.set(sx, 1.94, 0); group.add(sideRail);
    });
    // Flanking front corner carved balustrades (leaving wide center bay open for the 3 scrolls!)
    [-4.3, 4.3].forEach((fx) => {
      const fr = createCarvedBalustrade(2.4, true, mats, false);
      fr.position.set(fx, 1.94, 3.2); group.add(fr);
    });
    // Twin sculpted Taihu Scholar Rocks flanking the stone pavilion steps!
    [-6.6, 6.6].forEach((rx, idx) => {
      const rock = createTaihuRock(stoneMat, 0.92, 4201 + idx * 31);
      rock.position.set(rx, 1.56, 3.85); group.add(rock);
    });

    const lowerRoof = createCurvedChineseRoof(16.8, 10.8, 2.35, 1.15, mats);
    lowerRoof.position.y = 8.22; group.add(lowerRoof);
    const upperNeck = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(9.0, 1.0, 5.2), midMat), true, true);
    upperNeck.position.y = 10.25; group.add(upperNeck);
    const upperRoof = createCurvedChineseRoof(11.8, 7.6, 2.15, 1.02, mats);
    upperRoof.position.y = 10.65; group.add(upperRoof);
    return group;
  }

  // AUTHENTIC SCULPTED JIANGNAN SINGLE-ARCH STONE BRIDGE ("江南单孔白石拱桥" — elliptical arch vault strictly below deck, fitted voussoirs, solid carved stone parapets!)
  function createSculptedStoneArchBridge(mats) {
    const group = new THREE.Group();
    const { stoneMat, flagstoneMat } = mats;
    const graniteLight = new THREE.MeshStandardMaterial({ color: 0x9aa1a4, metalness: 0.0, roughness: 0.88, envMapIntensity: 0.22 });
    const graniteDark  = new THREE.MeshStandardMaterial({ color: 0x3b4044, metalness: 0.0, roughness: 0.86, envMapIntensity: 0.22 });

    const spanHalf = 15.8;
    const archRx = 6.2, archRy = 3.12, archBaseY = -0.08;
    const yDeckAt = (t) => (1 - t) * (1 - t) * 1.24 + 2 * (1 - t) * t * 7.26 + t * t * 1.24; // Crown = 4.25m, solid 1.21m spandrel above arch!

    // 1. Solid Stone Bridge Body with True Semi-Elliptical Arch Opening (ZERO punching through top deck!)
    const shape = new THREE.Shape();
    shape.moveTo(-spanHalf, -2.2);
    shape.lineTo(-spanHalf, 1.24);
    shape.quadraticCurveTo(0, 7.26, spanHalf, 1.24);
    shape.lineTo(spanHalf, -2.2);
    shape.lineTo(archRx, -2.2);
    shape.lineTo(archRx, archBaseY);
    for (let i = 0; i <= 28; i++) {
      const a = (i / 28) * Math.PI;
      shape.lineTo(Math.cos(a) * archRx, archBaseY + Math.sin(a) * archRy);
    }
    shape.lineTo(-archRx, -2.2);
    shape.lineTo(-spanHalf, -2.2);

    const extrudeGeom = new THREE.ExtrudeGeometry(shape, { depth: 4.8, bevelEnabled: false, curveSegments: 32 });
    extrudeGeom.translate(0, 0, -2.4);
    const uvAttr = extrudeGeom.attributes.uv, posAttr = extrudeGeom.attributes.position;
    for (let i = 0; i < uvAttr.count; i++) uvAttr.setXY(i, (posAttr.getX(i) + spanHalf) * 0.16, posAttr.getY(i) * 0.28);
    group.add(groundMesh(new THREE.Mesh(extrudeGeom, stoneMat), true, true));

    // 2. Fitted Elliptical Granite Arch Ring Voussoirs ("拱券石 + 拱心石", tightly hugging the arch soffit — NEVER floating!)
    const vCount = 21;
    for (let i = 0; i < vCount; i++) {
      const a = ((i + 0.5) / vCount) * Math.PI;
      const vx = Math.cos(a) * (archRx + 0.18);
      const vy = archBaseY + Math.sin(a) * (archRy + 0.18);
      const tx = -Math.sin(a) * (archRx + 0.18);
      const ty =  Math.cos(a) * (archRy + 0.18);
      const rotZ = Math.atan2(ty, tx);
      const isKeystone = i === Math.floor(vCount / 2);
      const vBlock = groundMesh(new THREE.Mesh(
        new THREE.BoxGeometry(isKeystone ? 0.72 : 0.64, isKeystone ? 0.56 : 0.42, 4.98),
        isKeystone ? graniteDark : graniteLight
      ), false, true);
      vBlock.position.set(vx, vy, 0);
      vBlock.rotation.z = rotZ;
      group.add(vBlock);
    }

    // 3. Continuous Matte Antique Blue-Stone Curved Bridge Roadbed + Carved Steps ("青石桥面与步级")
    const deckSegs = 32, dPos = [], dUv = [], dIdx = [];
    for (let i = 0; i <= deckSegs; i++) {
      const t = i / deckSegs;
      const x = (t - 0.5) * (spanHalf * 2.0);
      const y = yDeckAt(t) + 0.06;
      dPos.push(x, y, -2.14, x, y, 2.14);
      dUv.push(0.0, t * 7.6, 1.0, t * 7.6);
      if (i < deckSegs) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        dIdx.push(a, b, c, b, d, c);
      }
    }
    const dGeom = new THREE.BufferGeometry();
    dGeom.setAttribute("position", new THREE.Float32BufferAttribute(dPos, 3));
    dGeom.setAttribute("uv", new THREE.Float32BufferAttribute(dUv, 2));
    dGeom.setIndex(dIdx);
    dGeom.computeVertexNormals();
    const bridgeDeck = new THREE.Mesh(dGeom, flagstoneMat);
    bridgeDeck.receiveShadow = true;
    group.add(bridgeDeck);

    // Subtle transverse granite step treads along both bridge ramps
    for (let s = 2; s <= 12; s++) {
      [-1, 1].forEach((side) => {
        const t = side < 0 ? s / 32 : 1 - s / 32;
        const x = (t - 0.5) * (spanHalf * 2.0);
        const y = yDeckAt(t) + 0.08;
        const stepBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 4.18), graniteDark);
        stepBar.position.set(x, y, 0);
        group.add(stepBar);
      });
    }

    // 4. Solid Carved Suzhou Stone Parapet Walls + Coping Handrail + Lotus Newel Posts ("实心石栏板 · 望柱莲头")
    const parapetShape = new THREE.Shape();
    parapetShape.moveTo(-spanHalf + 0.2, 1.24);
    parapetShape.quadraticCurveTo(0, 7.26, spanHalf - 0.2, 1.24);
    parapetShape.lineTo(spanHalf - 0.2, 2.00);
    parapetShape.quadraticCurveTo(0, 8.02, -spanHalf + 0.2, 2.00);
    parapetShape.closePath();
    const parapetGeom = new THREE.ExtrudeGeometry(parapetShape, { depth: 0.24, bevelEnabled: false, curveSegments: 30 });
    parapetGeom.translate(0, 0, -0.12);

    [-2.26, 2.26].forEach((rz) => {
      const pWall = groundMesh(new THREE.Mesh(parapetGeom, graniteLight), true, true);
      pWall.position.z = rz;
      group.add(pWall);

      const railPts = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const x = (t - 0.5) * (spanHalf * 2.0 - 0.5);
        const y = yDeckAt(t);
        railPts.push(new THREE.Vector3(x, y + 0.84, rz));
        if (i % 2 === 0) {
          const post = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.06, 0.34), graniteDark), false, true);
          post.position.set(x, y + 0.53, rz); group.add(post);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.12, 0.40), graniteLight);
          cap.position.set(x, y + 1.08, rz); group.add(cap);
          const bud = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), graniteLight);
          bud.scale.set(1, 1.32, 1); bud.position.set(x, y + 1.22, rz); group.add(bud);
        }
      }
      group.add(groundMesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 28, 0.11, 6, false), graniteDark), false, false));
    });

    // Twin sculpted Taihu Scholar Rocks framing the foreground bridgeheads cleanly on the bank
    [-14.6, 14.6].forEach((bx, idx) => {
      const rock = createTaihuRock(stoneMat, 0.88, 4401 + idx * 43);
      rock.position.set(bx, 1.24, 3.25); group.add(rock);
    });
    return group;
  }

  function createSculptedCorridorBridge(mats) {
    const group = new THREE.Group();
    const { stoneMat, timberMat } = mats;

    [-15.4, 15.4].forEach((ax) => {
      const abut = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.2, 5.6), stoneMat), true, true);
      abut.position.set(ax, 0.55, 0); group.add(abut);
      const sign = ax < 0 ? -1 : 1;
      for (let s = 0; s < 4; s++) {
        const stair = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.2 - s * 0.42, 4.6), stoneMat), true, true);
        stair.position.set(ax + sign * (3.4 + s * 0.90), 1.85 - s * 0.24, 0); group.add(stair);
      }
    });
    [-9.2, -3.2, 3.2, 9.2].forEach((px) => {
      const pier = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(1.70, 5.4, 5.0), stoneMat), true, true);
      pier.position.set(px, 0.45, 0); group.add(pier);
      const prow = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.98, 5.4, 3), stoneMat), true, true);
      prow.position.set(px, 0.45, 2.60); group.add(prow);
    });
    const deck = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(34.6, 0.52, 5.2), timberMat), true, true);
    deck.position.set(0, 3.18, 0); group.add(deck);
    const corridorFlag = createFlagstoneDeckRect(34.2, 4.9, mats.flagstoneMat, 0.21);
    corridorFlag.position.set(0, 3.455, 0); group.add(corridorFlag);
    [-2.35, 2.35].forEach((rz) => {
      const rBeam = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(29.0, 0.14, 0.14), timberMat), true, false);
      rBeam.position.set(0, 4.25, rz); group.add(rBeam);
    });
    [-12.2, -8.2, -4.1, 0, 4.1, 8.2, 12.2].forEach((cx) => {
      [-2.15, 2.15].forEach((cz) => {
        const col = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 4.75, 8), timberMat), true, true);
        col.position.set(cx, 5.65, cz); group.add(col);
      });
    });
    // Suzhou Carved 挂落 Openwork Frieze under corridor eaves + side 美人靠 balustrades!
    [-10.2, -6.15, -2.05, 2.05, 6.15, 10.2].forEach((bx) => {
      const gl = createGualuoFrieze(3.9, mats);
      gl.position.set(bx, 7.82, 2.18); group.add(gl);
    });
    [-10.2, 10.2].forEach((bx) => {
      const mrk = createCarvedBalustrade(3.8, true, mats, false);
      mrk.position.set(bx, 3.44, 2.25); group.add(mrk);
    });

    const longRoof = createCurvedChineseRoof(35.4, 6.8, 1.45, 0.64, mats);
    longRoof.position.set(0, 7.95, 0); group.add(longRoof);
    const centerRoof = createCurvedChineseRoof(12.0, 7.6, 2.10, 0.96, mats);
    centerRoof.position.set(0, 9.2, 0); group.add(centerRoof);
    return group;
  }

  // AUTHENTIC SCULPTED JIANGNAN WOODEN WUPENG BOAT ("正宗江南木质乌篷船", Image 8! Curved pointed hull + triple-segmented woven bamboo canopy + stern oar!)
  function createSculptedBoat() {
    const group = new THREE.Group();
    const woodDark   = new THREE.MeshStandardMaterial({ color: 0x2a2018, metalness: 0.0, roughness: 0.88, envMapIntensity: 0.16, side: THREE.DoubleSide });
    const woodDeck   = new THREE.MeshStandardMaterial({ color: 0x3b2d22, metalness: 0.0, roughness: 0.90, envMapIntensity: 0.16 });
    const canopyMat  = new THREE.MeshStandardMaterial({ color: 0x1c1e20, metalness: 0.0, roughness: 0.92, envMapIntensity: 0.14, side: THREE.DoubleSide });
    const hoopMat    = new THREE.MeshStandardMaterial({ color: 0x4a3b2c, metalness: 0.0, roughness: 0.88, envMapIntensity: 0.16 });

    // 1. Curved Tapered Wooden Boat Hull (11 longitudinal cross-sections lofted cleanly with upturned pointed bow & stern!)
    const segs = 12, halfL = 3.15;
    const hPos = [], hIdx = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs; // 0 = stern (-X), 1 = bow (+X)
      const s = (u - 0.5) * 2.0; // -1..+1
      const x = s * halfL;
      const beam = Math.pow(Math.max(0.02, 1.0 - s * s), 0.58) * 0.78;
      const botBeam = beam * 0.56;
      const sheerY = 0.36 + s * s * 0.36; // Graceful curved upturned bow & stern!
      const keelY = -0.08 + s * s * 0.24;
      // 4 profile vertices per cross-section: [left-top, left-bot, right-bot, right-top]
      hPos.push(x, sheerY, -beam,  x, keelY, -botBeam,  x, keelY, botBeam,  x, sheerY, beam);
      if (i < segs) {
        const r0 = i * 4, r1 = (i + 1) * 4;
        // Left side plank, flat bottom, right side plank
        hIdx.push(r0, r1, r0 + 1,  r0 + 1, r1, r1 + 1);
        hIdx.push(r0 + 1, r1 + 1, r0 + 2,  r0 + 2, r1 + 1, r1 + 2);
        hIdx.push(r0 + 2, r1 + 2, r0 + 3,  r0 + 3, r1 + 2, r1 + 3);
      }
    }
    const hullGeom = new THREE.BufferGeometry();
    hullGeom.setAttribute("position", new THREE.Float32BufferAttribute(hPos, 3));
    hullGeom.setIndex(hIdx);
    hullGeom.computeVertexNormals();
    group.add(groundMesh(new THREE.Mesh(hullGeom, woodDark), true, true));

    // Interior wooden floorboards + raised bow/stern foredecks + transverse oak benches (船舱坐板)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.06, 0.92), woodDeck);
    floor.position.set(0, 0.08, 0); group.add(floor);
    [-2.25, 2.25].forEach((dx) => {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.07, 0.72), woodDeck);
      deck.position.set(dx, 0.44, 0); deck.rotation.z = dx > 0 ? 0.16 : -0.16; group.add(deck);
    });
    [-1.15, 1.15].forEach((tx) => {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 1.24), woodDeck);
      bench.position.set(tx, 0.34, 0); group.add(bench);
    });

    // 2. Triple-Segmented Overlapping Matte Black-Lacquered Arched Wupeng Canopy ("三节叠瓦乌篷" + 竹篾篷骨!)
    [
      { x: -0.78, len: 0.84, rad: 0.70, y: 0.36 },
      { x:  0.00, len: 0.90, rad: 0.76, y: 0.38 },
      { x:  0.78, len: 0.84, rad: 0.70, y: 0.36 }
    ].forEach((seg) => {
      const arch = new THREE.Mesh(new THREE.CylinderGeometry(seg.rad, seg.rad, seg.len, 14, 1, true, 0, Math.PI), canopyMat);
      arch.rotation.z = Math.PI * 0.5;
      arch.rotation.x = Math.PI * 0.5;
      arch.scale.set(1.0, 1.0, 1.08);
      arch.position.set(seg.x, seg.y, 0);
      group.add(arch);
      // Bamboo hoop rib framing the edge of each overlapping canopy shell
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(seg.rad + 0.015, 0.022, 6, 18, Math.PI), hoopMat);
      hoop.rotation.y = Math.PI * 0.5;
      hoop.position.set(seg.x + seg.len * 0.48, seg.y, 0);
      group.add(hoop);
    });

    // 3. Stern Sculling Oar ("乌篷橹") + Slender Bow Mooring Post
    const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 3.1, 6), woodDeck);
    oar.rotation.z = 1.32; oar.rotation.y = 0.24;
    oar.position.set(-2.35, 0.38, 0.54); group.add(oar);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.03, 0.14), woodDeck);
    blade.position.set(-3.65, -0.02, 0.84); blade.rotation.z = 0.25; blade.rotation.y = 0.24; group.add(blade);
    const bowPost = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.38, 6), woodDark);
    bowPost.position.set(2.55, 0.64, 0); group.add(bowPost);

    return group;
  }

  function createHorizonMountainRange(width, depth, maxHeight, seed, mat) {
    const { fbm, ridged } = makeNoise2D(seed);
    const geom = new THREE.PlaneGeometry(width, depth, 92, 48);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const nx = (x / width) + 0.5, nz = (z / depth) + 0.5;
      const edgeX = Math.min(1, nx / 0.14) * Math.min(1, (1.0 - nx) / 0.14);
      const edgeZ = Math.min(1, nz / 0.24) * Math.min(1, (1.0 - nz) / 0.24);
      const r1 = ridged(x * 0.011 + seed * 0.1, z * 0.016 + seed * 0.07, 4);
      const r2 = fbm(x * 0.022 + 3.1, z * 0.022 + 1.7, 3);
      const wave = 0.58 + 0.42 * Math.sin(x * 0.018 + seed);
      pos.setY(i, Math.max(0, (r1 * 0.74 + r2 * 0.40) * maxHeight * edgeX * edgeZ * wave - 0.8));
    }
    geom.computeVertexNormals();
    return new THREE.Mesh(geom, mat);
  }

  // Compact Ink-Wash Foothills with Organic Gently-Sloping Front Headlands (z = +55..-255 — ZERO mid-air front cut or flat grey wedge!)
  function createFoothillValleyMesh() {
    const width = 310, depth = 310;
    const geom = new THREE.PlaneGeometry(width, depth, 144, 144);
    geom.rotateX(-Math.PI / 2);
    geom.translate(0, 0, -100);

    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const col = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = getTerrainHeight(x, z);
      pos.setY(i, h);

      const brush = TERRAIN_NOISE.fbm(x * 0.048, z * 0.048, 3);
      // Continuous smoothstep vertex shading (ZERO harsh brightness cliff at h=3.4 — seamless damp shoreline into soft ink mist!)
      const wetT = Math.max(0, Math.min(1, (h + 0.4) / 3.2));
      const wetE = wetT * wetT * (3 - 2 * wetT);
      const hillT = Math.max(0, Math.min(1, (h - 2.4) / 10.5));
      const hillE = hillT * hillT * (3 - 2 * hillT);

      const baseLow = 0.16 + wetE * (0.10 + brush * 0.06);
      const inkDepth = Math.min(0.32, Math.max(0, h - 3.0) * 0.018) * (0.55 + brush * 0.50);
      const hillCol = Math.max(0.34, 0.66 - inkDepth);
      const v = baseLow * (1 - hillE) + hillCol * hillE;
      col.setRGB(v, v + 0.012, v + 0.014);
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
    }

    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();

    // Soft matte ink-wash mountain surface (NO flagstone grid!)
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.receiveShadow = true; mesh.castShadow = false;
    return mesh;
  }

  /* ----------------------------------------------------------------------- */
  /* COMPACT UNOBSTRUCTED 7-CHAPTER CANAL LAYOUT (Island Hall at BACK!)      */
  /* 1. 临水两仪亭 (-18) -> 2. 临崖浑天仪 (-36) -> 3. 临水古戏台 (-56)        */
  /* 4. 水榭画廊   (-76) -> 5. 白石桥折扇 (-96) -> 6. 廊桥飞鸿屏 (-116)      */
  /* 7. 湖心榫卯阁 (-142, Terminus Lake Island — ZERO blocking!)             */
  /* ----------------------------------------------------------------------- */
  function computeChapterWaypoints() {
    // Seated solidly on the riverside blue-stone promenade (hw + 3.2, ZERO isolated mid-water pedestals!)
    const iZ = -18,  iX = riverCenterX(iZ) + riverHalfWidth(iZ) + 3.2; // 1. East Bank Foreground
    const cZ = -36,  cX = riverCenterX(cZ) - riverHalfWidth(cZ) - 3.2; // 2. West Bank Fore-Mid
    const eZ = -56,  eX = riverCenterX(eZ) + riverHalfWidth(eZ) + 3.2; // 3. East Bank Mid
    const pZ = -76,  pX = riverCenterX(pZ) - riverHalfWidth(pZ) - 3.2; // 4. West Bank Mid-Back
    const bZ = -96,  bX = riverCenterX(bZ);                            // 5. White Stone Arch Bridge
    const lZ = -116, lX = riverCenterX(lZ);                            // 6. Suzhou Corridor Bridge
    const wZ = -142, wX = riverCenterX(wZ);                            // 7. Terminus Lake Island (BACK!)

    return {
      coords: { iX, iZ, cX, cZ, eX, eZ, pX, pZ, bX, bZ, lX, lZ, wX, wZ },
      waypoints: {
        // Opening Vista: Full Front-Harbor Stone Wharfs + Both Sailing Boats + All 7 Landmarks + Flanking Hills + Galaxy Waterfall Peak!
        vista:     { id: "vista",     target: new THREE.Vector3(0, 4.4, -44.0), yaw:  0.01, pitch: 0.27, dist: 120.0 },
        intel:     { id: "intel",     target: new THREE.Vector3(iX, 6.4, iZ), yaw: -0.34, pitch: 0.10, dist: 19.0 },
        codeVideo: { id: "codeVideo", target: new THREE.Vector3(cX, 6.8, cZ), yaw:  0.34, pitch: 0.11, dist: 19.0 },
        expoVideo: { id: "expoVideo", target: new THREE.Vector3(eX, 5.6, eZ), yaw: -0.32, pitch: 0.10, dist: 18.8 },
        poster:    { id: "poster",    target: new THREE.Vector3(pX, 5.4, pZ), yaw:  0.32, pitch: 0.10, dist: 18.8 },
        brochure:  { id: "brochure",  target: new THREE.Vector3(bX, 7.6, bZ), yaw: -0.05, pitch: 0.10, dist: 17.4 },
        linkedin:  { id: "linkedin",  target: new THREE.Vector3(lX, 5.7, lZ), yaw:  0.00, pitch: 0.09, dist: 15.2 },
        web:       { id: "web",       target: new THREE.Vector3(wX, 5.8, wZ), yaw:  0.00, pitch: 0.07, dist: 17.4 }
      }
    };
  }

  /* ----------------------------------------------------------------------- */
  /* MAIN PURE MONOCHROME RAIN-WASHED FOOTHILL ENGINE (v17)                  */
  /* ----------------------------------------------------------------------- */
  class InkWorld {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.callbacks = callbacks || {};

      const layout = computeChapterWaypoints();
      this.coords = layout.coords;
      this.waypoints = layout.waypoints;

      this.worldReady = false;
      this.currentWaypoint = "vista";
      this.overviewActive = false;
      this.cruiseActive = false;
      this.cruiseZ = 14.0;

      const v0 = this.waypoints.vista;
      this.orbitTarget = v0.target.clone();
      this.targetOrbitTarget = v0.target.clone();
      this.yaw = v0.yaw; this.targetYaw = v0.yaw;
      this.pitch = v0.pitch; this.targetPitch = v0.pitch;
      this.dist = v0.dist; this.targetDist = v0.dist;

      this.entranceFlight = null;
      this.dreamIntro = null;

      this.isDragging = false; this.isPanning = false; this.dragMoved = false;
      this.dragStartX = 0; this.dragStartY = 0;
      this.mouseNDC = new THREE.Vector2(-9, -9);
      this._pointerDirty = false;
      this._frameCount = 0;
      this.raycaster = new THREE.Raycaster();
      this.clock = new THREE.Clock();

      this.cloudSeaMeshes = [];
      this.boats = [];
      this.swayingFoliage = [];
      this.swayingScrolls = [];
      this.eaveDrips = [];
      this.eaveRainDrops = [];
      this.eaveRainLines = null;
      this.surfaceSplashAnchors = [];
      this.heroFanGroup = null;
      this.fanFlipped = false;
      this.fanFlipAngle = 0;
      this.taijiRings = [];
      this.armillaryRings = [];

      this.artworkHoverUniforms = {};
      this.pickableMeshes = [];
      this.occluderBuildings = [];
      this._tmpHitPt = new THREE.Vector3();
      this._ignoreClickUntil = 0;
      this.hoverVideos = {};
      this.hoveredWorkKey = null;

      this.audioEnabled = false;
      this.audioCtx = null;
      this.texLoader = new THREE.TextureLoader();

      this.biasMatrix = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
      this.reflectMatrix = new THREE.Matrix4();
      this.reflectClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.06);

      this.initScene();
      this.buildMonochromeRainValley();
      this.buildSevenGroundedArtifacts();
      this.bindEvents();
      // Pre-compile all GPU shaders & bake shadow map BEFORE the user clicks so entering has ZERO stutter!
      this.positionCameraAtVista(1.0);
      try {
        this.renderer.compile(this.scene, this.camera);
        this.renderPlanarWaterReflection(this.orbitTarget);
        this.renderer.render(this.scene, this.camera);
      } catch (e) {}
      this.animate();
    }

    positionCameraAtVista(distScale) {
      const v0 = this.waypoints.vista;
      const d = v0.dist * (distScale || 1.0);
      const cosP = Math.cos(v0.pitch);
      this.camera.position.set(
        v0.target.x + Math.sin(v0.yaw) * cosP * d,
        v0.target.y + Math.sin(v0.pitch) * d,
        v0.target.z + Math.cos(v0.yaw) * cosP * d
      );
      this.camera.lookAt(v0.target);
    }

    initScene() {
      const w = window.innerWidth, h = window.innerHeight;
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      this.renderer.setSize(w, h);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      // Bake static shadows ONCE on startup -> eliminates an entire 2000+ draw-call shadow pass every frame!
      this.renderer.shadowMap.autoUpdate = false;
      this.renderer.shadowMap.needsUpdate = true;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 0.86; // Deliberately restrained overcast rainy exposure (0.80 ~ 0.95)!

      this.scene = new THREE.Scene();
      this.paperColor = new THREE.Color(PAPER_HEX);
      this.scene.background = this.paperColor;
      this.scene.fog = new THREE.FogExp2(PAPER_HEX, FOG_DENSITY);

      // Procedural Overcast Rainy-Sky PMREM IBL Environment
      this.scene.environment = createOvercastEnvironment(this.renderer);

      // EXACT OVERCAST RAINY LIGHTING (HemisphereLight + Soft Off-Axis DirectionalLight <= 0.65!)
      const hemi = new THREE.HemisphereLight(0xcbd3d7, 0x333836, 0.58);
      this.scene.add(hemi);

      this.sunLight = new THREE.DirectionalLight(0xdce4e8, 0.56);
      this.sunLight.position.set(-48, 86, -24);
      this.sunLight.target.position.set(0, 0, -76);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.set(1024, 1024);
      this.sunLight.shadow.radius = 4;
      this.sunLight.shadow.camera.near = 15;
      this.sunLight.shadow.camera.far = 260;
      this.sunLight.shadow.camera.left = -102;
      this.sunLight.shadow.camera.right = 102;
      this.sunLight.shadow.camera.top = 108;
      this.sunLight.shadow.camera.bottom = -108;
      this.sunLight.shadow.bias = -0.0005;
      this.sunLight.shadow.normalBias = 0.02;
      this.scene.add(this.sunLight);
      this.scene.add(this.sunLight.target);

      const rim = new THREE.DirectionalLight(0xc4cfd4, 0.24);
      rim.position.set(-48, 32, -85);
      this.scene.add(rim);

      this.camera = new THREE.PerspectiveCamera(45, w / h, 0.5, 580);
      this.camera.position.set(0, 9.2, 24);
      this.camera.lookAt(0, 6.2, -32);

      // Half-res reflection target (384x384, throttled every 2nd frame -> massive FPS boost on rippling canal!)
      this.reflectionRT = new THREE.WebGLRenderTarget(384, 384, {
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat
      });
      this.mirrorCamera = new THREE.PerspectiveCamera(45, w / h, 0.5, 580);

      this.uniformsShared = { uTime: { value: 0 }, uPaperColor: { value: this.paperColor.clone() } };
    }

    loadSafeThumb(thumbKey, fallbackUrl) {
      const thumbs = window.SCENE_THUMBS || {};
      const src = (window.location.protocol === "file:" && thumbs[thumbKey]) ? thumbs[thumbKey] : (fallbackUrl || thumbs[thumbKey]);
      const tex = this.texLoader.load(src);
      tex.anisotropy = 4; tex.minFilter = THREE.LinearMipmapLinearFilter; return tex;
    }

    makeArtworkMat(tex, workKey) {
      if (!this.artworkHoverUniforms[workKey]) this.artworkHoverUniforms[workKey] = { value: 0 };
      return new THREE.ShaderMaterial({
        uniforms: { uMap: { value: tex }, uHover: this.artworkHoverUniforms[workKey], uPaperColor: this.uniformsShared.uPaperColor },
        vertexShader: ARTWORK_VERT, fragmentShader: ARTWORK_FRAG, side: THREE.FrontSide
      });
    }

    // Hover-to-Play / Leave-to-Reset-Poster Video Material ("悬停自动播放，离开回到最初展示图" — also eliminates entry stutter!)
    makeLiveVideoMat(videoSrc, thumbKey, fallbackPoster, workKey) {
      const posterTex = this.loadSafeThumb(thumbKey, fallbackPoster);
      const mat = this.makeArtworkMat(posterTex, workKey);
      if (window.location.protocol !== "file:") {
        const vid = document.createElement("video");
        vid.src = videoSrc; vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = "none"; vid.crossOrigin = "anonymous";
        this.hoverVideos[workKey] = { vid, posterTex, videoTex: null, mat, playing: false };
      }
      return mat;
    }

    updateHoverVideos(activeKey) {
      Object.keys(this.hoverVideos).forEach((k) => {
        const hv = this.hoverVideos[k];
        if (k === activeKey) {
          if (!hv.playing) {
            hv.playing = true;
            if (!hv.videoTex) {
              const attach = () => {
                if (!hv.playing || hv.vid.readyState < 2) return;
                try {
                  if (!hv.videoTex) {
                    hv.videoTex = new THREE.VideoTexture(hv.vid);
                    hv.videoTex.minFilter = THREE.LinearFilter;
                    hv.videoTex.magFilter = THREE.LinearFilter;
                  }
                  hv.mat.uniforms.uMap.value = hv.videoTex;
                } catch (e) {}
              };
              hv.vid.addEventListener("loadeddata", attach, { once: true });
              hv.vid.addEventListener("playing", attach, { once: true });
            } else if (hv.vid.readyState >= 2) {
              hv.mat.uniforms.uMap.value = hv.videoTex;
            }
            hv.vid.play().catch(() => {});
          }
        } else if (hv.playing) {
          hv.playing = false;
          hv.vid.pause();
          try { hv.vid.currentTime = 0; } catch (e) {}
          hv.mat.uniforms.uMap.value = hv.posterTex;
        }
      });
    }

    registerOccluder(root) {
      if (!root) return;
      root.updateMatrixWorld(true);
      root.userData.occluderBox = new THREE.Box3().setFromObject(root);
      this.occluderBuildings.push(root);
    }

    registerPickable(mesh, workKey) {
      if (!mesh || mesh.userData.noPick || mesh.userData.workKey === workKey) return;
      mesh.userData.workKey = workKey;
      this.pickableMeshes.push(mesh);
    }

    registerPickableGroup(root, workKey, filterFn) {
      if (!root) return;
      root.updateMatrixWorld(true);
      root.traverse((obj) => {
        if (!obj.isMesh || obj.userData.workKey || obj.userData.noPick) return;
        // Skip transparent alpha-card foliage/ornament quads & explicitly excluded subtrees
        let p = obj;
        while (p) {
          if (p.userData && p.userData.noPick) return;
          p = p.parent;
        }
        if (obj.material && obj.material.transparent && obj.material.alphaTest > 0) return;
        if (filterFn && !filterFn(obj)) return;
        obj.userData.workKey = workKey;
        this.pickableMeshes.push(obj);
      });
    }

    pickLandmarkFromRay() {
      const hits = this.raycaster.intersectObjects(this.pickableMeshes, false);
      if (!hits.length || hits[0].distance >= 360) return null;
      const best = hits[0];
      const maxD = best.distance - 0.18;
      const ray = this.raycaster.ray;
      // True 3D occlusion check against ordinary Suzhou houses -> ZERO X-ray picking through roofs/walls!
      for (let i = 0; i < this.occluderBuildings.length; i++) {
        const b = this.occluderBuildings[i];
        const box = b.userData.occluderBox;
        if (!box) continue;
        const pt = ray.intersectBox(box, this._tmpHitPt);
        if (!pt) continue;
        if (pt.distanceTo(ray.origin) >= maxD) continue;
        const occ = this.raycaster.intersectObject(b, true);
        if (occ.length > 0 && occ[0].distance < maxD) return null;
      }
      return best.object.userData.workKey || null;
    }

    createCloudSeaSheet(w, h, seed, opacity, inkDepth) {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: this.uniformsShared.uTime, uSeed: { value: seed },
          uOpacity: { value: opacity }, uInkDepth: { value: inkDepth }
        },
        vertexShader: CLOUD_SEA_VERT, fragmentShader: CLOUD_SEA_FRAG,
        transparent: true, depthWrite: false, side: THREE.DoubleSide
      });
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    }

    /* --------------------------------------------------------------------- */
    /* PURE MONOCHROME FOOTHILL VILLAGE + MOUNTAIN-WAIST MIST + FULL RAIN!   */
    /* --------------------------------------------------------------------- */
    buildMonochromeRainValley() {
      const stoneTex = createWetInkStoneTexture();
      const flagPBR = createWetBlueFlagstonePBR();
      const tilePBR = createChineseTileRoofPBR();
      const plasterPBR = createHuizhouPlasterPBR();
      const timberPBR = createWetOldTimberPBR();
      const winTex = createMonochromeLatticeWindowTexture();
      const longWinTex = createSuzhouLongLatticeTexture();
      longWinTex.encoding = THREE.sRGBEncoding;
      const octWinTex = createOctagonalWindowTexture();
      const brickCarveTex = createBrickCarvingTexture();
      brickCarveTex.encoding = THREE.sRGBEncoding;

      // ALL 5 CORE RAINY-JIANGNAN PBR MATERIALS (metalness = 0.0 ALWAYS! Clearcoat + RoughnessMap + NormalMap + World-Y Damp!)
      const stoneMat = applyWorldDampShader(new THREE.MeshStandardMaterial({
        map: stoneTex, color: 0xffffff, metalness: 0.0, roughness: 0.56, envMapIntensity: 0.78
      }), this.uniformsShared.uTime, { dampHeight: 1.55, dampStrength: 0.44 });

      // PURE MATTE ANTIQUE BLUE-STONE ("雨天不应该反光，就只能是古朴青石板的颜色" — ZERO glare + faster GPU!)
      const flagstoneMat = new THREE.MeshStandardMaterial({
        map: flagPBR.map,
        normalMap: flagPBR.normalMap,
        normalScale: new THREE.Vector2(0.76, 0.76),
        metalness: 0.0,
        roughness: 0.94,
        envMapIntensity: 0.12
      });

      // PURE MATTE ANTIQUE DARK CLAY TILES & TIMBER ("屋顶别反光，古朴质感" — Image 8 velvety charcoal roofs!)
      const wetTileMat = new THREE.MeshStandardMaterial({
        map: tilePBR.map,
        normalMap: tilePBR.normalMap,
        normalScale: new THREE.Vector2(0.95, 0.95),
        metalness: 0.0,
        roughness: 0.92,
        envMapIntensity: 0.14,
        side: THREE.DoubleSide
      });

      const plasterMat = applyWorldDampShader(new THREE.MeshStandardMaterial({
        map: plasterPBR.map,
        roughnessMap: plasterPBR.roughnessMap,
        normalMap: plasterPBR.normalMap,
        normalScale: new THREE.Vector2(0.28, 0.28),
        metalness: 0.0,
        roughness: 1.0,
        envMapIntensity: 0.28
      }), this.uniformsShared.uTime, { dampHeight: 1.85, dampStrength: 0.48 });

      const timberMat = applyWorldDampShader(new THREE.MeshStandardMaterial({
        map: timberPBR.map,
        normalMap: timberPBR.normalMap,
        normalScale: new THREE.Vector2(0.75, 0.75),
        metalness: 0.0,
        roughness: 0.90,
        envMapIntensity: 0.16
      }), this.uniformsShared.uTime, { dampHeight: 1.45, dampStrength: 0.52 });

      const ridgeMat = new THREE.MeshStandardMaterial({
        color: 0x262a2e, metalness: 0.0, roughness: 0.90, envMapIntensity: 0.14
      });

      this.archMats = {
        stoneTex, tileTex: tilePBR.map,
        stoneMat, flagstoneMat, wetTileMat, plasterMat, timberMat, ridgeMat,
        winMat:        new THREE.MeshStandardMaterial({ map: winTex, metalness: 0.0, roughness: 0.68, envMapIntensity: 0.65 }),
        longWinMat:    new THREE.MeshStandardMaterial({ map: longWinTex, metalness: 0.0, roughness: 0.64, envMapIntensity: 0.68 }),
        octWinMat:     new THREE.MeshBasicMaterial({ map: octWinTex, transparent: true }),
        brickCarveMat: new THREE.MeshStandardMaterial({ map: brickCarveTex, metalness: 0.0, roughness: 0.72, envMapIntensity: 0.65 })
      };

      const inkCanopyTex = createInkTreeCanopyTexture();
      this.inkCanopyTex = inkCanopyTex;
      const bambooLeafTex = createInkBambooLeafTexture();
      const willowTex = createInkWillowTexture();
      const splashTex = createRainSplashTexture();
      const rand = mulberry32(2026);
      const C = this.coords;

      // 1. Quiet Monochrome Rain-Sky Dome
      this.skyDome = new THREE.Mesh(
        new THREE.SphereGeometry(480, 28, 18),
        new THREE.ShaderMaterial({
          uniforms: { uTime: this.uniformsShared.uTime },
          vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
          side: THREE.BackSide, depthWrite: false, fog: false
        })
      );
      this.scene.add(this.skyDome);

      // 2. Real-Time Monochrome Mirror River + Raindrop Shattered Reflections!
      this.waterMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(460, 520, 1, 1),
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: this.uniformsShared.uTime,
            uPaperColor: this.uniformsShared.uPaperColor,
            uReflectionTex: { value: this.reflectionRT.texture },
            uReflectMatrix: { value: this.reflectMatrix }
          },
          vertexShader: WATER_VERT, fragmentShader: WATER_FRAG
        })
      );
      this.waterMesh.rotation.x = -Math.PI / 2; this.waterMesh.position.set(0, 0, -110);
      this.scene.add(this.waterMesh);

      // 3. Soft Ethereal Ink Foothills (NO grid on mountains!) + Dedicated Wet Blue-Stone Flagstone Village Streets!
      this.scene.add(createFoothillValleyMesh());
      this.scene.add(createBlueFlagstonePromenades(this.archMats.flagstoneMat, this.archMats.stoneMat));

      // 4. POETIC SONG-INK MOUNTAINS EMBRACING BOTH VALLEY SIDES + TOWERING CENTRAL WATERFALL CLIFF PEAK!
      const makePeakMat = (darkness, maxH) =>
        new THREE.ShaderMaterial({
          uniforms: { uPaperColor: this.uniformsShared.uPaperColor, uDarkness: { value: darkness }, uMaxHeight: { value: maxH } },
          vertexShader: MOUNTAIN_VERT, fragmentShader: MOUNTAIN_FRAG, side: THREE.DoubleSide
        });

      [
        // Dramatic Back Horizon Peaks framing the distant sky
        { x: -130, z: -292, w: 300, d: 118, h: 78, dark: 0.90, seed: 301 },
        { x:  138, z: -302, w: 300, d: 118, h: 82, dark: 0.88, seed: 302 },
        { x:    0, z: -368, w: 560, d: 155, h: 98, dark: 0.80, seed: 305 },
        // CLEARLY VISIBLE WEST & EAST VALLEY MOUNTAINS embracing both flanks right behind the bamboo/pine slopes!
        { x: -118, z:  -38, w: 132, d: 164, h: 58, dark: 0.92, seed: 311 },
        { x: -126, z: -158, w: 148, d: 196, h: 70, dark: 0.92, seed: 313 },
        { x:  118, z:  -38, w: 132, d: 164, h: 60, dark: 0.92, seed: 312 },
        { x:  126, z: -158, w: 148, d: 196, h: 72, dark: 0.92, seed: 314 }
      ].forEach((r) => {
        const mesh = createHorizonMountainRange(r.w, r.d, r.h, r.seed, makePeakMat(r.dark, r.h));
        mesh.position.set(r.x, -0.5, r.z); this.scene.add(mesh);
      });

      // Sculpted Towering Dark-Ink Waterfall Cliff Massif directly behind rear terminus lake ("银河瀑崖主峰" — GUARANTEED steep dark cliff behind waterfall!)
      const cliffGeom = new THREE.PlaneGeometry(150, 96, 56, 40);
      cliffGeom.rotateX(-Math.PI / 2);
      const cp = cliffGeom.attributes.position, cn = makeNoise2D(771);
      for (let i = 0; i < cp.count; i++) {
        const cx = cp.getX(i), cz = cp.getZ(i);
        const nx = cx / 75, nz = cz / 48;
        const radial = Math.max(0, 1.0 - (nx * nx * 0.82 + nz * nz * 1.15));
        const twinRidge = Math.exp(-Math.pow((cx - 10) / 38, 2)) * 1.0 + Math.exp(-Math.pow((cx + 32) / 30, 2)) * 0.72;
        const crag = cn.ridged(cx * 0.025 + 1.3, cz * 0.028, 4) * 0.34 + 0.66;
        // Steep front cliff wall facing +Z so the silver waterfall cascades dramatically down sheer dark rock!
        const frontFace = cz > 8 ? Math.max(0, 1.0 - (cz - 8) / 28) : 1.0;
        const h = Math.pow(radial, 0.55) * twinRidge * frontFace * crag * 73.0;
        cp.setY(i, Math.max(-1.0, h - 1.0));
      }
      cliffGeom.computeVertexNormals();
      const waterfallCliff = new THREE.Mesh(cliffGeom, makePeakMat(0.98, 73));
      waterfallCliff.position.set(4, -0.5, -242);
      this.scene.add(waterfallCliff);

      // 5. Permanent Iconic Galaxy Waterfall cascading directly down the front cliff face of waterfallCliff (x = 14, z = -216)!
      const galaxyWfMat = new THREE.ShaderMaterial({
        uniforms: { uTime: this.uniformsShared.uTime, uPaperColor: this.uniformsShared.uPaperColor },
        vertexShader: WATERFALL_VERT, fragmentShader: GALAXY_WATERFALL_FRAG,
        transparent: true, depthWrite: false, side: THREE.DoubleSide
      });
      const mainGalaxyWf = new THREE.Mesh(new THREE.PlaneGeometry(14, 58), galaxyWfMat);
      mainGalaxyWf.position.set(14, 33, -216);
      mainGalaxyWf.rotation.x = -0.10; // Hugs the steep dark cliff wall!
      this.scene.add(mainGalaxyWf);
      const sideGalaxyWf = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 42), galaxyWfMat);
      sideGalaxyWf.position.set(25, 25, -220);
      sideGalaxyWf.rotation.x = -0.10;
      this.scene.add(sideGalaxyWf);
      // Billowing white spray mist pooling at the foot of the Galaxy Waterfall!
      const wfMistPlume = this.createCloudSeaSheet(52, 24, 61.4, 0.84, 0.14);
      wfMistPlume.position.set(16, 11, -208);
      this.scene.add(wfMistPlume);
      this.cloudSeaMeshes.push({ mesh: wfMistPlume, baseX: 16, speed: 0.045, amp: 5.5, phase: 1.7 });

      // 6. FRONT HARBOR WHARF TIMBER COTTAGES (Image 8 exact canal-mouth welcoming gables!) + 76 SUZHOU TOWN BUILDINGS!
      [-1, 1].forEach((side) => {
        const cxH = riverCenterX(13.2), hwH = riverHalfWidth(13.2);
        [
          { off: 4.8, z: 13.4, arch: 5, sc: 0.72 },
          { off: 11.4, z: 13.0, arch: 1, sc: 0.78 }
        ].forEach((hc, hi) => {
          const hMesh = createDistinctInkBuilding(this.archMats, hc.arch, hc.sc, 3300 + hi * 41 + (side > 0 ? 100 : 0), bambooLeafTex, this.swayingFoliage);
          hMesh.position.set(cxH + side * (hwH + hc.off), 0.20, hc.z);
          hMesh.rotation.y = 0; // Ornate timber & lattice facade facing straight toward the incoming harbor view (Image 8!)
          this.scene.add(hMesh);
          this.registerOccluder(hMesh);
        });
      });

      const bg1 = createBrickCarvedGatehouse(this.archMats, bambooLeafTex, 1911, this.swayingFoliage);
      bg1.position.set(riverCenterX(-14) - riverHalfWidth(-14) - 6.8, 0.20, -14);
      bg1.rotation.y = Math.PI * 0.44; this.scene.add(bg1); this.registerOccluder(bg1);

      const mg1 = createMoonGateCourtyard(this.archMats, inkCanopyTex, bambooLeafTex, 1901, this.swayingFoliage);
      mg1.position.set(riverCenterX(-54) - riverHalfWidth(-54) - 6.8, 0.20, -54);
      mg1.rotation.y = Math.PI * 0.44; this.scene.add(mg1); this.registerOccluder(mg1);

      const bg2 = createBrickCarvedGatehouse(this.archMats, bambooLeafTex, 1912, this.swayingFoliage);
      bg2.position.set(riverCenterX(-36) + riverHalfWidth(-36) + 6.8, 0.20, -36);
      bg2.rotation.y = -Math.PI * 0.46; this.scene.add(bg2); this.registerOccluder(bg2);

      const mg2 = createMoonGateCourtyard(this.archMats, inkCanopyTex, bambooLeafTex, 1902, this.swayingFoliage);
      mg2.position.set(riverCenterX(-76) + riverHalfWidth(-76) + 6.8, 0.20, -76);
      mg2.rotation.y = -Math.PI * 0.46; this.scene.add(mg2); this.registerOccluder(mg2);

      // Sculpted Porous Taihu Scholar Rocks ("太湖石") along the wet blue-stone promenade
      [
        { x: riverCenterX(-6) - riverHalfWidth(-6) - 2.3, z: -6, sc: 1.02, seed: 5101 },
        { x: riverCenterX(-26) + riverHalfWidth(-26) + 2.3, z: -26, sc: 0.96, seed: 5102 },
        { x: riverCenterX(-46) - riverHalfWidth(-46) - 2.3, z: -46, sc: 1.04, seed: 5103 },
        { x: riverCenterX(-66) + riverHalfWidth(-66) + 2.3, z: -66, sc: 0.98, seed: 5104 },
        { x: riverCenterX(-86) - riverHalfWidth(-86) - 2.3, z: -86, sc: 1.02, seed: 5105 },
        { x: riverCenterX(-106) + riverHalfWidth(-106) + 2.3, z: -106, sc: 1.00, seed: 5106 }
      ].forEach((tr) => {
        const rock = createTaihuRock(this.archMats.stoneMat, tr.sc, tr.seed);
        rock.position.set(tr.x, 1.24, tr.z);
        rock.rotation.y = tr.seed * 0.7;
        this.scene.add(rock);
      });

      // 76 Tightly-Packed Suzhou Buildings seated flush on Lower (y=1.24) & Upper (y=2.00) antique blue-stone plazas!
      const steppedVillage = [
        // --- WEST BANK TIER 1 (Behind 4.9m riverside blue-stone promenade; clear in front of codeVideo & poster!) ---
        { z:  12, side: -1, off:  6.8, arch: 1, sc: 0.96, dRot:  0.04 },
        { z:   1, side: -1, off:  6.8, arch: 2, sc: 0.98, dRot:  0.06 },
        { z: -24, side: -1, off: 12.6, arch: 3, sc: 0.95, dRot:  0.06 },
        { z: -45, side: -1, off:  6.8, arch: 5, sc: 0.96, dRot:  0.05 },
        { z: -64, side: -1, off: 12.6, arch: 1, sc: 0.96, dRot:  0.04 },
        { z: -86, side: -1, off:  6.8, arch: 2, sc: 0.96, dRot:  0.06 },
        { z: -106, side: -1, off: 6.8, arch: 4, sc: 0.96, dRot: -0.06 },
        { z: -126, side: -1, off: 6.8, arch: 1, sc: 0.96, dRot:  0.08 },
        { z: -146, side: -1, off: 7.0, arch: 5, sc: 0.96, dRot:  0.10 },
        { z: -162, side: -1, off: 7.2, arch: 3, sc: 0.95, dRot:  0.12 },
        // --- WEST BANK TIER 2 (Lower Plaza off = 15.2..17.2) ---
        { z:  10, side: -1, off: 15.2, arch: 2, sc: 1.00, dRot: -0.08 },
        { z:  -2, side: -1, off: 15.4, arch: 1, sc: 1.02, dRot:  0.08 },
        { z: -14, side: -1, off: 15.6, arch: 5, sc: 1.00, dRot: -0.06 },
        { z: -28, side: -1, off: 17.2, arch: 1, sc: 1.02, dRot:  0.06 },
        { z: -40, side: -1, off: 16.0, arch: 4, sc: 0.98, dRot: -0.10 },
        { z: -52, side: -1, off: 15.6, arch: 2, sc: 1.02, dRot:  0.08 },
        { z: -66, side: -1, off: 17.2, arch: 1, sc: 1.00, dRot: -0.06 },
        { z: -78, side: -1, off: 16.4, arch: 3, sc: 0.98, dRot:  0.10 },
        { z: -90, side: -1, off: 15.6, arch: 5, sc: 1.00, dRot: -0.08 },
        { z: -104, side: -1, off: 15.8, arch: 1, sc: 1.02, dRot: 0.08 },
        { z: -118, side: -1, off: 15.8, arch: 2, sc: 1.00, dRot: -0.08 },
        { z: -134, side: -1, off: 16.0, arch: 1, sc: 1.00, dRot: 0.10 },
        { z: -152, side: -1, off: 16.2, arch: 3, sc: 0.98, dRot: -0.10 },
        // --- WEST BANK TIER 3 (Upper Blue-Stone Plaza off = 26.8..34.2, completely surrounded by flagstones!) ---
        { z:   4, side: -1, off: 26.8, arch: 1, sc: 1.02, dRot:  0.10 },
        { z: -12, side: -1, off: 27.0, arch: 3, sc: 1.02, dRot: -0.08 },
        { z: -28, side: -1, off: 27.2, arch: 5, sc: 1.04, dRot:  0.08 },
        { z: -46, side: -1, off: 27.4, arch: 1, sc: 1.04, dRot: -0.10 },
        { z: -64, side: -1, off: 27.4, arch: 2, sc: 1.02, dRot:  0.08 },
        { z: -84, side: -1, off: 27.2, arch: 1, sc: 1.02, dRot: -0.08 },
        { z: -104, side: -1, off: 27.2, arch: 5, sc: 1.02, dRot: 0.10 },
        { z: -126, side: -1, off: 27.4, arch: 3, sc: 1.00, dRot: -0.10 },

        // --- EAST BANK TIER 1 (Behind 4.9m riverside blue-stone promenade; clear in front of intel & expoVideo!) ---
        { z:  10, side:  1, off:  6.8, arch: 2, sc: 0.96, dRot: -0.06 },
        { z:  -4, side:  1, off: 12.6, arch: 4, sc: 0.96, dRot: -0.08 },
        { z: -26, side:  1, off:  6.8, arch: 5, sc: 0.96, dRot: -0.06 },
        { z: -44, side:  1, off: 12.6, arch: 1, sc: 0.96, dRot:  0.06 },
        { z: -66, side:  1, off:  6.8, arch: 2, sc: 0.96, dRot: -0.06 },
        { z: -86, side:  1, off:  6.8, arch: 5, sc: 0.96, dRot:  0.06 },
        { z: -106, side: 1, off:  6.8, arch: 1, sc: 0.98, dRot: -0.08 },
        { z: -126, side: 1, off:  6.8, arch: 3, sc: 0.96, dRot:  0.08 },
        { z: -146, side: 1, off:  7.0, arch: 2, sc: 0.96, dRot: -0.10 },
        { z: -162, side: 1, off:  7.2, arch: 1, sc: 0.96, dRot:  0.10 },
        // --- EAST BANK TIER 2 ---
        { z:   8, side:  1, off: 15.2, arch: 1, sc: 1.02, dRot:  0.08 },
        { z:  -6, side:  1, off: 16.4, arch: 5, sc: 1.00, dRot: -0.06 },
        { z: -18, side:  1, off: 17.2, arch: 2, sc: 1.00, dRot:  0.08 },
        { z: -30, side:  1, off: 15.6, arch: 1, sc: 1.02, dRot: -0.08 },
        { z: -44, side:  1, off: 17.2, arch: 3, sc: 0.98, dRot:  0.10 },
        { z: -58, side:  1, off: 17.2, arch: 2, sc: 1.00, dRot: -0.08 },
        { z: -72, side:  1, off: 15.6, arch: 4, sc: 0.98, dRot:  0.08 },
        { z: -86, side:  1, off: 15.6, arch: 1, sc: 1.02, dRot: -0.08 },
        { z: -102, side: 1, off: 15.8, arch: 5, sc: 1.00, dRot:  0.08 },
        { z: -118, side: 1, off: 15.8, arch: 2, sc: 1.00, dRot: -0.08 },
        { z: -136, side: 1, off: 16.0, arch: 1, sc: 1.02, dRot:  0.10 },
        { z: -154, side: 1, off: 16.2, arch: 3, sc: 1.00, dRot: -0.10 },
        // --- EAST BANK TIER 3 (Upper Blue-Stone Plaza off = 26.8..34.2) ---
        { z:   2, side:  1, off: 26.8, arch: 2, sc: 1.02, dRot: -0.10 },
        { z: -16, side:  1, off: 27.0, arch: 3, sc: 1.00, dRot:  0.08 },
        { z: -34, side:  1, off: 27.2, arch: 1, sc: 1.04, dRot: -0.08 },
        { z: -52, side:  1, off: 27.4, arch: 5, sc: 1.02, dRot:  0.10 },
        { z: -72, side:  1, off: 27.4, arch: 1, sc: 1.02, dRot: -0.08 },
        { z: -92, side:  1, off: 27.2, arch: 2, sc: 1.02, dRot:  0.08 },
        { z: -114, side: 1, off: 27.4, arch: 5, sc: 1.02, dRot: -0.10 },
        { z: -138, side: 1, off: 27.4, arch: 1, sc: 1.02, dRot:  0.10 },
        // --- EXTRA DENSE OUTER COURTYARD WINGS (All cleanly inside the 40.4m antique blue-stone perimeter!) ---
        { z: -24, side:  1, off: 20.6, arch: 5, sc: 0.98, dRot: -0.06 },
        { z: -42, side:  1, off: 20.8, arch: 2, sc: 1.00, dRot:  0.08 },
        { z: -62, side:  1, off: 20.8, arch: 3, sc: 0.98, dRot: -0.08 },
        { z: -82, side:  1, off: 20.8, arch: 1, sc: 1.00, dRot:  0.06 },
        { z: -102, side: 1, off: 20.8, arch: 4, sc: 0.98, dRot: -0.08 },
        { z: -124, side: 1, off: 20.8, arch: 2, sc: 1.00, dRot:  0.08 },
        { z: -148, side: 1, off: 20.8, arch: 5, sc: 0.98, dRot: -0.08 },
        { z: -32, side:  1, off: 34.0, arch: 2, sc: 1.02, dRot:  0.10 },
        { z: -56, side:  1, off: 34.2, arch: 1, sc: 1.02, dRot: -0.08 },
        { z: -80, side:  1, off: 34.2, arch: 5, sc: 1.00, dRot:  0.08 },
        { z: -106, side: 1, off: 34.2, arch: 3, sc: 1.00, dRot: -0.10 },
        { z: -22, side: -1, off: 33.8, arch: 1, sc: 1.02, dRot: -0.08 },
        { z: -52, side: -1, off: 34.0, arch: 2, sc: 1.02, dRot:  0.10 },
        { z: -86, side: -1, off: 34.2, arch: 5, sc: 1.00, dRot: -0.08 }
      ];

      steppedVillage.forEach((b, idx) => {
        const cx = riverCenterX(b.z), hw = riverHalfWidth(b.z), tanA = riverTangentAngle(b.z);
        const x = cx + b.side * (hw + b.off);
        // Seat every house strictly level on its exact blue-stone terrace (Lower=1.24, Upper=2.00) -> ZERO sinking into dirt!
        const plazaY = b.off >= 23.6 ? 2.00 : 1.24;
        const groundY = plazaY - 1.04;
        const mesh = createDistinctInkBuilding(this.archMats, b.arch, b.sc, 2100 + idx * 31, bambooLeafTex, this.swayingFoliage);
        mesh.position.set(x, groundY, b.z);
        mesh.rotation.y = (b.side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5) + tanA + b.dRot;
        this.scene.add(mesh);
        this.registerOccluder(mesh);
      });

      // 7. NEARBY FOOTHILL BAMBOO GROVES ("近山坡竹林") & SCULPTED INK PINE TREES ("水墨苍松") kept strictly clear of all town roofs!
      this.outerFoliageGroup = new THREE.Group();
      [-1, 1].forEach((side) => {
        for (let bz = 10; bz >= -164; bz -= 16) {
          const cx = riverCenterX(bz), hw = riverHalfWidth(bz);
          const bx = cx + side * (hw + 44.0 + rand() * 9.0);
          const by = getTerrainHeight(bx, bz);
          const grove = createSparseBambooAccent(bambooLeafTex, 6 + Math.floor(rand() * 3), 3.4 + rand() * 1.4, Math.floor(8100 + Math.abs(bz) * 7 + (side > 0 ? 500 : 0)), this.swayingFoliage);
          grove.position.set(bx, by, bz);
          this.outerFoliageGroup.add(grove);
        }
      });

      [-1, 1].forEach((side) => {
        for (let pz = 14; pz >= -168; pz -= 14) {
          const cx = riverCenterX(pz), hw = riverHalfWidth(pz);
          const px1 = cx + side * (hw + 47.8 + rand() * 12.0);
          const pine1 = createInkPineTree(inkCanopyTex, 1.18 + rand() * 0.62, Math.floor(9100 + Math.abs(pz) * 11 + (side > 0 ? 700 : 0)));
          pine1.position.set(px1, getTerrainHeight(px1, pz) - 0.9, pz);
          pine1.rotation.y = rand() * Math.PI * 2;
          this.outerFoliageGroup.add(pine1);

          if (Math.abs(pz) % 28 < 14) {
            const px2 = cx + side * (hw + 62.0 + rand() * 14.0);
            const pine2 = createInkPineTree(inkCanopyTex, 1.38 + rand() * 0.68, Math.floor(9500 + Math.abs(pz) * 13 + (side > 0 ? 900 : 0)));
            pine2.position.set(px2, getTerrainHeight(px2, pz - 4) - 0.9, pz - 4);
            pine2.rotation.y = rand() * Math.PI * 2;
            this.outerFoliageGroup.add(pine2);
          }
        }
      });
      // Rear lakeside foothill pines seated firmly inside natural slopes (ZERO floating trunks!)
      for (let rx = -52; rx <= 52; rx += 16) {
        if (Math.abs(rx) < 16) continue; // Keep central view to Galaxy Waterfall cliff clean!
        const rz = -188 - rand() * 14;
        const pRear = createInkPineTree(inkCanopyTex, 1.24 + rand() * 0.46, Math.floor(9800 + Math.abs(rx) * 17));
        pRear.position.set(rx, Math.max(0.2, getTerrainHeight(rx, rz) - 0.9), rz);
        this.outerFoliageGroup.add(pRear);
      }
      this.scene.add(this.outerFoliageGroup);

      // (c) Unobstructed Open-Edge Ink Trees & River-Bend Weeping Willows (ZERO trees or bamboo inside building roofs!)
      [
        { x: C.wX - 13.6, z: C.wZ - 7.4, sc: 0.86, seed: 706 },
        { x: C.wX + 13.8, z: C.wZ - 7.6, sc: 0.84, seed: 707 }
      ].forEach((t) => {
        const tree = createInkTree(inkCanopyTex, t.sc, t.seed);
        tree.position.set(t.x, 1.24, t.z); this.scene.add(tree);
      });

      // 3 Poetic weeping willows perched cleanly on open waterside embankment edges leaning OVER the canal (ZERO roof/landmark overlap!)
      [
        { x: riverCenterX(-50) - riverHalfWidth(-50) - 0.95, z: -50, sc: 0.82, ry:  0.65, seed: 611 },
        { x: riverCenterX(-84) + riverHalfWidth(-84) + 0.95, z: -84, sc: 0.82, ry: -2.45, seed: 612 },
        { x: riverCenterX(-108) - riverHalfWidth(-108) - 0.95, z: -108, sc: 0.80, ry: 0.58, seed: 614 }
      ].forEach((w) => {
        const willow = createInkWeepingWillow(willowTex, w.sc, w.seed, this.swayingFoliage);
        willow.position.set(w.x, 1.24, w.z); willow.rotation.y = w.ry; this.scene.add(willow);
      });

      // 8. ONLY 2 Handcrafted Wooden Wupeng Boats — BOTH immediately visible on entry & BOTH sailing bow-first UP the canal (bottom -> top)!
      [
        { mode: "canal", z: -22, offset: -2.1, dir: -1, speed: 2.05, phase: 0.0 },
        { mode: "canal", z: -64, offset:  2.2, dir: -1, speed: 1.85, phase: 2.8 }
      ].forEach((b) => {
        const boat = createSculptedBoat();
        const vx = riverCenterX(b.z + b.dir * 2.0) - riverCenterX(b.z - b.dir * 2.0);
        const vz = b.dir * 4.0;
        boat.position.set(riverCenterX(b.z) + b.offset, 0.02, b.z);
        boat.rotation.y = Math.atan2(-vz, vx);
        this.scene.add(boat);
        this.boats.push(Object.assign({ mesh: boat }, b));
      });

      // 9. Signature Grounded Waterside Pavilion (West Bank, Ch.V) + Arch Bridge (Ch.VI) + Corridor Bridge (Ch.VII)
      this.pavilion = createSculptedPavilion(this.archMats);
      this.pavilion.position.set(C.pX, 0, C.pZ);
      this.pavilion.rotation.y = 0.26; // West bank facing boldly front-on across the river!
      this.scene.add(this.pavilion);

      this.bridge = createSculptedStoneArchBridge(this.archMats);
      this.bridge.position.set(C.bX, 0, C.bZ);
      this.scene.add(this.bridge);

      this.corridorBridge = createSculptedCorridorBridge(this.archMats);
      this.corridorBridge.position.set(C.lX, 0, C.lZ);
      this.scene.add(this.corridorBridge);

      // 10. MOUNTAIN-WAIST CLOUD BELT (thinned on sides so flanking dark mountains rise clearly out of the mist!)
      const cloudSeaBlankets = [
        { x: -78,  y:  8.0, z:  -10, w: 96,  h: 92,  op: 0.50, ink: 0.28 },
        { x: -82,  y:  9.2, z:  -76, w: 108, h: 104, op: 0.54, ink: 0.30 },
        { x: -84,  y:  9.5, z: -148, w: 118, h: 114, op: 0.56, ink: 0.32 },
        { x:  78,  y:  8.2, z:  -14, w: 96,  h: 92,  op: 0.50, ink: 0.28 },
        { x:  82,  y:  9.2, z:  -80, w: 108, h: 104, op: 0.54, ink: 0.30 },
        { x:  84,  y:  9.5, z: -152, w: 118, h: 114, op: 0.56, ink: 0.32 },
        { x:   0,  y: 10.5, z: -206, w: 290, h: 108, op: 0.72, ink: 0.30 },
        { x:   0,  y: 14.5, z: -268, w: 350, h: 120, op: 0.68, ink: 0.32 }
      ];
      cloudSeaBlankets.forEach((cb, idx) => {
        const sheet = this.createCloudSeaSheet(cb.w, cb.h, 3.1 + idx * 2.7, cb.op, cb.ink);
        sheet.rotation.x = -Math.PI / 2; sheet.position.set(cb.x, cb.y, cb.z);
        this.scene.add(sheet);
        this.cloudSeaMeshes.push({ mesh: sheet, baseX: cb.x, speed: 0.028 + (idx % 3) * 0.010, amp: 8.5, phase: idx * 0.9 });
      });

      // Soft vertical mountain-waist drifting mist ribbons + village-weaving poetic mist veils ("被雾遮住的那一半")!
      [
        { x: -34, y: 7.5, z: -34,  w: 58,  h: 16, op: 0.44, ink: 0.24, ry:  0.28 },
        { x:  36, y: 7.8, z: -48,  w: 62,  h: 16, op: 0.44, ink: 0.24, ry: -0.26 },
        { x: -38, y: 8.8, z: -98,  w: 68,  h: 18, op: 0.48, ink: 0.26, ry:  0.22 },
        { x:  40, y: 8.8, z: -112, w: 68,  h: 18, op: 0.48, ink: 0.26, ry: -0.22 },
        { x: -66, y: 15,  z: -65,  w: 118, h: 34, op: 0.62, ink: 0.40, ry:  0.20 },
        { x:  68, y: 16,  z: -72,  w: 118, h: 34, op: 0.62, ink: 0.40, ry: -0.20 },
        { x: -72, y: 17,  z: -155, w: 132, h: 38, op: 0.66, ink: 0.40, ry:  0.16 },
        { x:  72, y: 17,  z: -162, w: 132, h: 38, op: 0.66, ink: 0.40, ry: -0.16 },
        { x: -76, y: 22,  z: -258, w: 185, h: 50, op: 0.72, ink: 0.36, ry:  0.08 },
        { x:  76, y: 22,  z: -262, w: 185, h: 50, op: 0.72, ink: 0.36, ry: -0.08 },
        { x:   0, y: 26,  z: -284, w: 255, h: 56, op: 0.70, ink: 0.34, ry:  0.00 }
      ].forEach((vc, idx) => {
        const billow = this.createCloudSeaSheet(vc.w, vc.h, 31.7 + idx * 3.1, vc.op, vc.ink);
        billow.position.set(vc.x, vc.y, vc.z); billow.rotation.y = vc.ry;
        this.scene.add(billow);
        this.cloudSeaMeshes.push({ mesh: billow, baseX: vc.x, speed: 0.036 + (idx % 3) * 0.012, amp: 11.0, phase: idx * 1.2 });
      });

      // 11. UNIFIED FULL-WORLD JIANGNAN DRIZZLE (100% consistent across ALL ordinary houses & ALL 7 showcase pavilions — ZERO fake showcase-only eave bars or bouncing white dots!)
      const rainCount = 760;
      const rainVerts = new Float32Array(rainCount * 6);
      this.rainDrops = [];
      for (let i = 0; i < rainCount; i++) {
        const rx = (rand() - 0.5) * 96, ry = rand() * 38, rz = (rand() - 0.5) * 108, len = 0.88 + rand() * 1.05;
        this.rainDrops.push({ x: rx, y: ry, z: rz, vy: 13.8 + rand() * 5.6, len });
        const o = i * 6;
        rainVerts[o] = rx; rainVerts[o + 1] = ry; rainVerts[o + 2] = rz;
        rainVerts[o + 3] = rx - 0.22 * len; rainVerts[o + 4] = ry - len; rainVerts[o + 5] = rz;
      }
      const rainGeom = new THREE.BufferGeometry();
      rainGeom.setAttribute("position", new THREE.BufferAttribute(rainVerts, 3));
      this.rainLines = new THREE.LineSegments(rainGeom, new THREE.LineBasicMaterial({
        color: 0xeef3f5, transparent: true, opacity: 0.28, depthWrite: false
      }));
      this.scene.add(this.rainLines);
      this.surfaceSplashPoints = null;
      this.eaveRainLines = null;
      this.eaveDrips = [];
    }

    /* --------------------------------------------------------------------- */
    /* ALL 7 GROUNDED EASTERN ARTIFACTS (PURE MONOCHROME HARMONY!)           */
    /* --------------------------------------------------------------------- */
    buildSevenGroundedArtifacts() {
      const C = this.coords;
      const { stoneMat, timberMat, plasterMat } = this.archMats;
      const rollerMat = new THREE.MeshLambertMaterial({ color: 0x1a1b1f });
      const silkMountMat = new THREE.MeshLambertMaterial({ color: 0xf4f0e8, side: THREE.DoubleSide });
      const bambooRibMat = new THREE.MeshPhongMaterial({ color: 0xb89660, specular: 0xdec89c, shininess: 26 });
      const walnutMat = new THREE.MeshPhongMaterial({ color: 0x3b2b1e, specular: 0x6b5645, shininess: 28 });
      const bronzeMat = new THREE.MeshPhongMaterial({ color: 0x3a3d3f, specular: 0x9aa2a8, shininess: 42 });
      const silverMat = new THREE.MeshPhongMaterial({ color: 0x9ea4aa, specular: 0xd0d8de, shininess: 46 });

      // Ground touristy information plaques deliberately omitted (authentic architecture + overhead 匾额 + hover cursor only!)

      /* 1. 水榭飞檐亭 · 丝绸卷轴画 (poster) */
      const posterGroup = new THREE.Group();
      [
        ["poster1", "assets/media/posters/cphi-europe.jpg"],
        ["poster2", "assets/media/posters/usa-invitation.jpg"],
        ["poster3", "assets/media/posters/russia-poster.jpg"]
      ].forEach(([tk, url], idx) => {
        const scroll = new THREE.Group();
        const w = 2.85, h = 4.25;
        const mount = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.34, h + 0.56), silkMountMat);
        mount.position.z = -0.025; this.registerPickable(mount, "poster"); scroll.add(mount);
        const art = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.makeArtworkMat(this.loadSafeThumb(tk, url), "poster"));
        this.registerPickable(art, "poster"); scroll.add(art);
        const topRod = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, w + 0.65, 8), rollerMat);
        topRod.rotation.z = Math.PI / 2; topRod.position.y = h * 0.5 + 0.28; scroll.add(topRod);
        const botRod = topRod.clone(); botRod.position.y = -h * 0.5 - 0.28; scroll.add(botRod);
        scroll.position.set((idx - 1) * 3.45, 5.25, 0.2);
        posterGroup.add(scroll);
        this.swayingScrolls.push({ mesh: scroll, phase: idx * 1.15 });
      });
      // Unique Motif #5 (水榭画廊): Blue-and-White Porcelain Pine Bonsai Pair ("青花瓷古松盆景") + Scholar Signboard (NO ground plaque!)
      const pSign = createChineseSignboard("水榭画廊", 3.5);
      pSign.position.set(0, 7.62, 3.48); posterGroup.add(pSign);
      [-4.2, 4.2].forEach((bx, idx) => {
        const bonsai = createPorcelainBonsai(this.inkCanopyTex, stoneMat, 840 + idx * 31);
        bonsai.userData.noPick = true;
        bonsai.position.set(bx, 1.94, 4.25); posterGroup.add(bonsai);
      });
      this.pavilion.add(posterGroup);
      this.registerPickableGroup(this.pavilion, "poster");

      /* 2. 白石拱桥 · 五叶木骨折扇 (brochure — EXACT match to inside wide-spread 5-leaf wooden folding fan!) */
      const fanMonument = new THREE.Group();
      fanMonument.position.set(C.bX, 4.15, C.bZ);

      const guardRibMat = new THREE.MeshStandardMaterial({ color: 0x765632, metalness: 0.0, roughness: 0.72, envMapIntensity: 0.20 });
      const innerRibMat = new THREE.MeshStandardMaterial({ color: 0xc2a172, metalness: 0.0, roughness: 0.76, envMapIntensity: 0.18 });
      const cardBackMat = new THREE.MeshStandardMaterial({ color: 0xf6f6f3, metalness: 0.0, roughness: 0.88, envMapIntensity: 0.12 });
      const brassPinMat = new THREE.MeshStandardMaterial({ color: 0xcfa95c, metalness: 0.35, roughness: 0.42 });

      // Sleek low carved stone plinth + refined dark-walnut stand matching .fan-wooden-stand inside!
      const bridgePlinth = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.96, 1.95), stoneMat), true, true);
      bridgePlinth.position.y = 0.24; fanMonument.add(bridgePlinth);
      const standBase = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.34, 1.05), walnutMat), true, true);
      standBase.position.y = 0.88; fanMonument.add(standBase);
      [-1.42, 1.42].forEach((sx) => {
        const peg = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.02, 0.32), walnutMat), true, true);
        peg.position.set(sx, 1.48, 0); fanMonument.add(peg);
      });

      const heroFan = new THREE.Group();
      heroFan.position.set(0, 1.88, 0);
      // 15 slender bamboo ribs spanning -61°..+61° with guard sticks hugging Leaf 1 & Leaf 5 cleanly (ZERO protruding horns!)
      const maxGuardRad = 61 * Math.PI / 180;
      for (let r = 0; r < 15; r++) {
        const ang = (0.5 - r / 14) * (maxGuardRad * 2);
        const isGuard = r === 0 || r === 14;
        const len = isGuard ? 6.18 : 3.55;
        const ribW = isGuard ? 0.24 : 0.13;
        const ribD = isGuard ? 0.11 : 0.045;
        const rib = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(ribW, len, ribD), isGuard ? guardRibMat : innerRibMat), true, false);
        rib.position.set(-Math.sin(ang) * (len * 0.5), Math.cos(ang) * (len * 0.5), isGuard ? 0.01 : -0.045);
        rib.rotation.z = ang; heroFan.add(rib);
      }
      // Circular gilt brass pivot pin with dark bronze collar visible on BOTH sides!
      const pivotRing = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.18, 18), walnutMat);
      pivotRing.rotation.x = Math.PI / 2; heroFan.add(pivotRing);
      const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 18), brassPinMat);
      pivot.rotation.x = Math.PI / 2; heroFan.add(pivot);

      // 5 Shoulder-to-Shoulder Fanned Brochure Leaves at EXACT inside angles [-46°, -23°, 0°, +23°, +46°] & z-order [4, 6, 8, 6, 4]!
      const leafAnglesDeg = [-46, -23, 0, 23, 46];
      const leafZLayers = [0.00, 0.042, 0.084, 0.042, 0.00];
      [
        ["bro01", "bro02", "assets/media/brochure/page-01.jpg", "assets/media/brochure/page-02.jpg"],
        ["bro03", "bro04", "assets/media/brochure/page-03.jpg", "assets/media/brochure/page-04.jpg"],
        ["bro05", "bro06", "assets/media/brochure/page-05.jpg", "assets/media/brochure/page-06.jpg"],
        ["bro07", "bro08", "assets/media/brochure/page-07.jpg", "assets/media/brochure/page-08.jpg"],
        ["bro09", "bro10", "assets/media/brochure/page-09.jpg", "assets/media/brochure/page-10.jpg"]
      ].forEach(([fk, bk, fUrl, bUrl], idx) => {
        const ang = -leafAnglesDeg[idx] * Math.PI / 180;
        const radius = 4.46;
        const leafHolder = new THREE.Group();
        leafHolder.position.set(-Math.sin(ang) * radius, Math.cos(ang) * radius, leafZLayers[idx]);
        leafHolder.rotation.z = ang;
        const lw = 2.48, lh = 3.48;
        // Crisp matte paper card substrate so both front & back have authentic solid thickness & border!
        const backing = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(lw + 0.10, lh + 0.10, 0.036), cardBackMat), true, false);
        this.registerPickable(backing, "brochure");
        const fMesh = new THREE.Mesh(new THREE.PlaneGeometry(lw, lh), this.makeArtworkMat(this.loadSafeThumb(fk, fUrl), "brochure"));
        fMesh.position.z = 0.022; this.registerPickable(fMesh, "brochure");
        const bMesh = new THREE.Mesh(new THREE.PlaneGeometry(lw, lh), this.makeArtworkMat(this.loadSafeThumb(bk, bUrl), "brochure"));
        bMesh.rotation.y = Math.PI; bMesh.position.z = -0.022; this.registerPickable(bMesh, "brochure");
        leafHolder.add(backing, fMesh, bMesh); heroFan.add(leafHolder);
      });

      this.heroFanGroup = heroFan;
      fanMonument.add(heroFan);
      this.scene.add(fanMonument);

      const bridgePlaque = new THREE.Group();
      bridgePlaque.position.set(C.bX, 5.20, C.bZ + 2.75);
      bridgePlaque.userData.noPick = true;
      // Clean monochrome carved stone bridgehead lion finials (leftover red umbrella removed!)
      [-13.4, 13.4].forEach((lx) => {
        const pillar = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.55, 0.46), stoneMat), false, true);
        pillar.position.set(lx, -3.15, -0.45); bridgePlaque.add(pillar);
        const lion = groundMesh(new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), stoneMat), false, true);
        lion.scale.set(0.9, 1.25, 1.1); lion.position.set(lx, -2.18, -0.45); bridgePlaque.add(lion);
      });
      this.scene.add(bridgePlaque);
      // Tighten bridge pickable region to central arch & fan monument ONLY (excludes far bank ends!)
      this.registerPickableGroup(this.bridge, "brochure", (m) => Math.abs(m.position.x) <= 11.8);
      this.registerPickableGroup(fanMonument, "brochure");

      /* 1. 临水两仪亭 · 两仪镜 (intel — Unique Motif #1: Bronze Tripod Incense Urns "青铜三足鼎炉" + Signboard + Taihu Rocks, NO lanterns!) */
      const mirrorGroup = new THREE.Group();
      mirrorGroup.position.set(C.iX, 0, C.iZ);
      mirrorGroup.rotation.y = -0.28; // East Bank facing boldly front-on across the opening canal!

      const mQuay = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 2.2, 28), stoneMat), true, true);
      mQuay.position.y = 0.36; mirrorGroup.add(mQuay);
      const mFlagDeck = createFlagstoneDeckDisc(7.16, 28, this.archMats.flagstoneMat, 0.21);
      mFlagDeck.position.y = 1.475; mirrorGroup.add(mFlagDeck);
      // Suzhou Open-Front Timber Framing Canopy behind & above the Taiji Mirror (generous vertical clearance!)
      [[-5.5, -2.4], [5.5, -2.4], [-5.5, 2.2], [5.5, 2.2]].forEach(([px, pz]) => {
        const col = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 10.4, 10), timberMat), true, true);
        col.position.set(px, 6.7, pz); mirrorGroup.add(col);
      });
      const mGualuo = createGualuoFrieze(10.8, this.archMats);
      mGualuo.position.set(0, 11.75, 2.2); mirrorGroup.add(mGualuo);
      const mSign = createChineseSignboard("临水两仪亭", 3.8);
      mSign.position.set(0, 11.45, 2.58); mirrorGroup.add(mSign);
      [-5.5, 5.5].forEach((sx) => {
        const sRail = createCarvedBalustrade(4.4, true, this.archMats, false);
        sRail.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        sRail.position.set(sx, 1.50, -0.1); mirrorGroup.add(sRail);
      });
      const mCanopy = createCurvedChineseRoof(14.4, 7.8, 2.15, 1.08, this.archMats);
      mCanopy.position.set(0, 11.95, -0.1); mirrorGroup.add(mCanopy);
      [-5.6, 5.6].forEach((rx, idx) => {
        const rock = createTaihuRock(stoneMat, 0.88, 4601 + idx * 29);
        rock.userData.noPick = true;
        rock.position.set(rx, 1.48, 3.85); mirrorGroup.add(rock);
      });
      [-3.8, 3.8].forEach((ux) => {
        const mUrn = createBronzeIncenseUrn(bronzeMat, stoneMat, 0.98);
        mUrn.position.set(ux, 1.48, 4.65); mirrorGroup.add(mUrn);
      });

      const mPed1 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.72, 3.4), stoneMat), true, true);
      mPed1.position.y = 1.76; mirrorGroup.add(mPed1);
      const mPed2 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.65, 2.4), bronzeMat), true, true);
      mPed2.position.y = 2.40; mirrorGroup.add(mPed2);

      [-4.65, 4.65].forEach((sx) => {
        const foot = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.6, 1.35), bronzeMat), true, true);
        foot.position.set(sx, 2.25, 0); mirrorGroup.add(foot);
        const pillar = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 4.45, 10), bronzeMat), true, true);
        pillar.position.set(sx, 4.55, 0); mirrorGroup.add(pillar);
        const trunnion = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.1, 10), silverMat), true, false);
        trunnion.rotation.z = Math.PI / 2; trunnion.position.set(sx > 0 ? sx - 0.32 : sx + 0.32, 6.55, 0); mirrorGroup.add(trunnion);
      });
      const cSup = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.2, 0.85), bronzeMat), true, true);
      cSup.position.set(0, 2.85, 0); mirrorGroup.add(cSup);

      const mirrorCore = new THREE.Group();
      mirrorCore.position.set(0, 6.55, 0);
      const mirrorFace = new THREE.Mesh(new THREE.CircleGeometry(3.85, 64), this.makeArtworkMat(createTaijiMirrorTexture(), "intel"));
      mirrorFace.position.z = 0.14; this.registerPickable(mirrorFace, "intel"); mirrorCore.add(mirrorFace);
      const mirrorBack = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(3.92, 3.92, 0.24, 48), bronzeMat), true, true);
      mirrorBack.rotation.x = Math.PI / 2; mirrorCore.add(mirrorBack);
      const mirrorBezel = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(3.98, 0.25, 14, 64), bronzeMat), true, true);
      this.registerPickable(mirrorBezel, "intel"); mirrorCore.add(mirrorBezel);

      const outerRingGroup = new THREE.Group();
      outerRingGroup.add(new THREE.Mesh(new THREE.TorusGeometry(4.48, 0.10, 10, 64), timberMat));
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const tri = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.20, 0.16), bronzeMat);
        tri.position.set(Math.cos(ang) * 4.48, Math.sin(ang) * 4.48, 0); tri.rotation.z = ang + Math.PI / 2; outerRingGroup.add(tri);
      }
      mirrorCore.add(outerRingGroup);
      this.taijiRings.push({ mesh: outerRingGroup, speedZ: 0.16 });
      mirrorGroup.add(mirrorCore);
      this.registerPickableGroup(mirrorGroup, "intel");
      this.scene.add(mirrorGroup);

      /* 4. 风雨廊桥 · 飞鸿漆木折屏 (linkedin) */
      const liGroup = new THREE.Group();
      liGroup.position.set(C.lX, 3.44, C.lZ + 0.1);
      [
        { tex: createLinkedinCalligraphyTex(), x: -5.1, z: 0.42, ry: 0.28 },
        { tex: this.loadSafeThumb("li1", "assets/media/linkedin/post-1-cphi-milan.gif"), x: -1.72, z: -0.04, ry: -0.13 },
        { tex: this.loadSafeThumb("li2", "assets/media/linkedin/post-2-connect.jpg"), x: 1.72, z: -0.04, ry: 0.13 },
        { tex: this.loadSafeThumb("li4", "assets/media/linkedin/post-4-guangfeng.jpg"), x: 5.1, z: 0.42, ry: -0.28 }
      ].forEach((sp) => {
        const panel = new THREE.Group();
        const frame = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(3.38, 4.45, 0.16), timberMat), true, true);
        const art = new THREE.Mesh(new THREE.PlaneGeometry(3.08, 4.02), this.makeArtworkMat(sp.tex, "linkedin"));
        art.position.z = 0.10; this.registerPickable(frame, "linkedin"); this.registerPickable(art, "linkedin");
        const foot = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(3.46, 0.24, 0.46), timberMat), true, true);
        foot.position.y = -2.22;
        panel.add(frame, art, foot); panel.position.set(sp.x, 2.34, sp.z); panel.rotation.y = sp.ry;
        liGroup.add(panel);
      });
      // Unique Motif #7 (廊桥飞鸿屏): Swaying Ancient Bronze Eave Wind-Chimes with Red Silk Tags ("檐下古铜风铎") + Signboard (NO ground plaque!)
      [-10.2, -6.15, -2.05, 2.05, 6.15, 10.2].forEach((lx, idx) => {
        const chime = createBronzeWindChime(bronzeMat, this.swayingFoliage, 3.1 + idx * 0.9);
        chime.position.set(lx, 4.42, 2.38); liGroup.add(chime);
      });
      const lSign = createChineseSignboard("飞鸿廊桥", 3.8);
      lSign.position.set(0, 5.55, 2.45); liGroup.add(lSign);
      // Tighten Corridor Bridge hitbox to the over-canal gallery span ONLY (excludes far bank stairs behind houses!)
      this.registerPickableGroup(this.corridorBridge, "linkedin", (m) => Math.abs(m.position.x) <= 12.6);
      this.registerPickableGroup(liGroup, "linkedin");
      this.scene.add(liGroup);

      /* 5. 东岸临水古戏台 · 皮影水幕 (expoVideo — FRONT-ON + SUZHOU 挂落, 雕栏 & 双层嫩戗飞檐!) */
      const stageGroup = new THREE.Group();
      stageGroup.position.set(C.eX, 0, C.eZ);
      stageGroup.rotation.y = -0.26; // Boldly front-facing down the river!

      const stageBase = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(13.8, 2.4, 6.2), stoneMat), true, true);
      stageBase.position.y = 0.40; stageGroup.add(stageBase);
      const stageFlagDeck = createFlagstoneDeckRect(13.7, 6.1, this.archMats.flagstoneMat, 0.21);
      stageFlagDeck.position.y = 1.615; stageGroup.add(stageFlagDeck);
      for (let s = 0; s < 3; s++) {
        const st = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.22, 0.52), stoneMat), true, true);
        st.position.set(0, 1.48 - s * 0.16, 3.25 + s * 0.42); stageGroup.add(st);
      }
      [[-5.4, 1.4], [5.4, 1.4], [-5.4, -1.6], [5.4, -1.6]].forEach(([px, pz]) => {
        const col = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 6.8, 8), timberMat), true, true);
        col.position.set(px, 5.1, pz); stageGroup.add(col);
      });
      const stageGualuo = createGualuoFrieze(10.6, this.archMats);
      stageGualuo.position.set(0, 8.25, 1.4); stageGroup.add(stageGualuo);
      // Unique Motif #4 (临水古戏台): Flowing Silk Opera Stage Pennants ("戏台垂幡") + Traditional Barrel Stage Drum ("梨园堂鼓", NO lanterns!)
      [-5.1, 5.1].forEach((lx, idx) => {
        const banner = createOperaBanner(this.swayingFoliage, 4.2 + idx * 1.4);
        banner.position.set(lx, 8.05, 1.88); stageGroup.add(banner);
      });
      const stSign = createChineseSignboard("烟波古戏台", 3.6);
      stSign.position.set(0, 7.92, 1.98); stageGroup.add(stSign);
      const drum = createOperaDrum(timberMat, stoneMat);
      drum.position.set(-4.35, 1.60, 2.55); stageGroup.add(drum);
      [-5.4, 5.4].forEach((sx) => {
        const sr = createCarvedBalustrade(3.0, true, this.archMats, false);
        sr.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        sr.position.set(sx, 1.62, -0.1); stageGroup.add(sr);
      });
      [-6.0, 6.0].forEach((rx, idx) => {
        const rock = createTaihuRock(stoneMat, 0.86, 4701 + idx * 37);
        rock.userData.noPick = true;
        rock.position.set(rx, 1.60, 2.35); stageGroup.add(rock);
      });
      const stageRoof = createCurvedChineseRoof(14.8, 7.2, 2.2, 1.04, this.archMats);
      stageRoof.position.set(0, 8.42, 0); stageGroup.add(stageRoof);
      const stageFrame = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(9.8, 5.7, 0.30), timberMat), true, true);
      stageFrame.position.set(0, 5.0, 0); stageGroup.add(stageFrame);
      const stageApron = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.95, 0.46), timberMat), true, true);
      stageApron.position.set(0, 2.02, 0); stageGroup.add(stageApron);
      const expoScreen = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 5.18), this.makeLiveVideoMat("assets/media/cphi-recap.mp4", "expoCov", "assets/media/cphi-recap-poster.jpg", "expoVideo"));
      expoScreen.position.set(0, 5.0, 0.18); this.registerPickable(expoScreen, "expoVideo"); this.registerPickable(stageFrame, "expoVideo");
      stageGroup.add(expoScreen);
      this.registerPickableGroup(stageGroup, "expoVideo");
      this.scene.add(stageGroup);

      /* 2. 临崖观星台 · 璇玑浑天仪 (codeVideo — Unique Motif #2: Tang/Song Carved Stone Garden Lanterns "青石石灯笼", NO red lanterns!) */
      const armGroup = new THREE.Group();
      armGroup.position.set(C.cX, 0, C.cZ);
      armGroup.rotation.y = 0.28; // West bank facing boldly front-on across the river!

      const armBase = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.8, 2.6, 8), stoneMat), true, true);
      armBase.position.y = 0.45; armGroup.add(armBase);
      // Synchronized antique wet blue-stone flagstone terrace top ("作品建筑下面的青石板也要同步", fixes user red box!)
      const armFlagDeck = createFlagstoneDeckDisc(6.16, 8, this.archMats.flagstoneMat, 0.21);
      armFlagDeck.position.y = 1.765; armFlagDeck.rotation.y = Math.PI / 8; armGroup.add(armFlagDeck);
      for (let s = 0; s < 2; s++) {
        const aStep = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 0.56), stoneMat), true, true);
        aStep.position.set(0, 1.54 - s * 0.22, 6.10 + s * 0.48); armGroup.add(aStep);
      }
      // Octagonal carved blue-stone balustrade ringing the stargazing terrace (leaving front bay open!)
      for (let i = 0; i < 8; i++) {
        if (i === 0) continue; // Keep front view open!
        const ang = (i / 8) * Math.PI * 2;
        const rail = createCarvedBalustrade(4.2, false, this.archMats, true);
        rail.position.set(Math.sin(ang) * 5.6, 1.76, Math.cos(ang) * 5.6);
        rail.rotation.y = ang; armGroup.add(rail);
      }
      [-5.2, 5.2].forEach((rx, idx) => {
        const rock = createTaihuRock(stoneMat, 0.90, 4801 + idx * 23);
        rock.userData.noPick = true;
        rock.position.set(rx, 1.74, 3.9); armGroup.add(rock);
        // Sculpted Tang/Song Carved Grey-Stone Garden Lantern flanking the Armillary Sphere!
        const sLantern = createStoneGardenLantern(stoneMat, 1.05);
        sLantern.position.set(rx * 0.72, 1.74, 4.35); armGroup.add(sLantern);
      });
      const centralCol = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 4.7, 12), bronzeMat), true, true);
      centralCol.position.y = 3.9; armGroup.add(centralCol);
      const horizonRing = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(4.85, 0.18, 12, 48), bronzeMat), true, true);
      horizonRing.rotation.x = Math.PI / 2; horizonRing.position.y = 4.65; armGroup.add(horizonRing);
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const strut = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 3.2, 8), bronzeMat), true, true);
        strut.position.set(Math.cos(ang) * 4.55, 3.15, Math.sin(ang) * 4.55); armGroup.add(strut);
      }

      const sphereCenter = new THREE.Group();
      sphereCenter.position.set(0, 6.65, 0);
      [
        { r: 4.75, tube: 0.13, mat: timberMat, rx: 0.35, ry: 0.0, sx: 0.07, sy: 0.20, sz: 0.05 },
        { r: 4.35, tube: 0.09, mat: silverMat, rx: 1.15, ry: 0.4, sx: -0.12, sy: 0.11, sz: 0.14 },
        { r: 3.95, tube: 0.10, mat: bronzeMat, rx: 0.72, ry: 1.2, sx: 0.15, sy: -0.14, sz: 0.08 }
      ].forEach((rc) => {
        const rg = new THREE.Group();
        const torus = groundMesh(new THREE.Mesh(new THREE.TorusGeometry(rc.r, rc.tube, 10, 56), rc.mat), true, false);
        this.registerPickable(torus, "codeVideo"); rg.add(torus);
        rg.rotation.set(rc.rx, rc.ry, 0); sphereCenter.add(rg);
        this.armillaryRings.push({ mesh: rg, sx: rc.sx, sy: rc.sy, sz: rc.sz });
      });

      const coreFrame = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.95, 0.26), timberMat), true, true);
      const cScreen = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.60), this.makeLiveVideoMat("assets/media/MedGraphFilm.mp4", "codeCov", "assets/media/medgraph-poster.jpg", "codeVideo"));
      cScreen.position.z = 0.15; this.registerPickable(coreFrame, "codeVideo"); this.registerPickable(cScreen, "codeVideo");
      sphereCenter.add(coreFrame, cScreen);
      armGroup.add(sphereCenter);
      this.registerPickableGroup(armGroup, "codeVideo");
      this.scene.add(armGroup);

      /* 7. 云海南湖 · 榫卯玉阁 (web) */
      const jadeGroup = new THREE.Group();
      jadeGroup.position.set(C.wX, 0, C.wZ);

      const jPlinth1 = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(10.4, 11.4, 3.5, 32), stoneMat), true, true);
      jPlinth1.position.y = -0.35; jadeGroup.add(jPlinth1);
      const jFlagDeck1 = createFlagstoneDeckDisc(10.34, 32, this.archMats.flagstoneMat, 0.21);
      jFlagDeck1.position.y = 1.415; jadeGroup.add(jFlagDeck1);
      const jPlinth2 = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.72, 8.6), stoneMat), true, true);
      jPlinth2.position.y = 1.72; jadeGroup.add(jPlinth2);
      const jFlagDeck2 = createFlagstoneDeckRect(15.3, 8.5, this.archMats.flagstoneMat, 0.21);
      jFlagDeck2.position.y = 2.095; jadeGroup.add(jFlagDeck2);
      for (let s = 0; s < 3; s++) {
        const st = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.28, 0.82), stoneMat), true, true);
        st.position.set(0, 1.5 - s * 0.26, 4.55 + s * 0.74); jadeGroup.add(st);
      }

      [[-6.7, -3.3], [-2.2, -3.3], [2.2, -3.3], [6.7, -3.3], [-6.7, 3.3], [6.7, 3.3]].forEach(([cx, cz]) => {
        const base = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.38, 10), stoneMat), true, true);
        base.position.set(cx, 2.22, cz); jadeGroup.add(base);
        const col = groundMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 6.4, 10), timberMat), true, true);
        col.position.set(cx, 5.45, cz); jadeGroup.add(col);
      });
      // Unique Motif #3 (湖心榫卯阁): THE ONLY Crimson Silk Palace Lantern Pair in the scene + Carved Signboard + 美人靠 + Twin Taihu Rocks!
      const jGualuo = createGualuoFrieze(13.2, this.archMats);
      jGualuo.position.set(0, 8.42, 3.3); jadeGroup.add(jGualuo);
      [-6.2, 6.2].forEach((lx, idx) => {
        const lan = createChineseLantern(1.04, this.swayingFoliage, 6.2 + idx * 1.5);
        lan.position.set(lx, 8.40, 3.65); jadeGroup.add(lan);
      });
      const jSign = createChineseSignboard("湖心榫卯阁", 3.9);
      jSign.position.set(0, 8.15, 4.35); jadeGroup.add(jSign);
      [-6.7, 6.7].forEach((sx) => {
        const jr = createCarvedBalustrade(6.4, true, this.archMats, false);
        jr.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        jr.position.set(sx, 2.12, 0); jadeGroup.add(jr);
      });
      [-7.4, 7.4].forEach((rx, idx) => {
        const rock = createTaihuRock(stoneMat, 1.02, 4901 + idx * 41);
        rock.userData.noPick = true;
        rock.position.set(rx, 1.45, 5.2); jadeGroup.add(rock);
      });

      const backWall = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(14.0, 6.3, 0.55), plasterMat), true, true);
      backWall.position.set(0, 5.2, -2.5); this.registerPickable(backWall, "web"); jadeGroup.add(backWall);

      const deskStand = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(8.5, 5.5, 0.42), timberMat), true, true);
      deskStand.position.set(-1.6, 5.05, -0.3); this.registerPickable(deskStand, "web"); jadeGroup.add(deskStand);
      const wDeskArt = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 4.65), this.makeArtworkMat(this.loadSafeThumb("webDesk", "assets/media/hualan-preview-desktop.jpg"), "web"));
      wDeskArt.position.set(-1.6, 5.1, -0.06); this.registerPickable(wDeskArt, "web"); jadeGroup.add(wDeskArt);

      const mobStand = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.75, 0.42), timberMat), true, true);
      mobStand.position.set(4.5, 4.68, 0.35); this.registerPickable(mobStand, "web"); jadeGroup.add(mobStand);
      const wMobArt = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 4.16), this.makeArtworkMat(this.loadSafeThumb("webMob", "assets/media/hualan-preview-mobile.jpg"), "web"));
      wMobArt.position.set(4.5, 4.72, 0.59); this.registerPickable(wMobArt, "web"); jadeGroup.add(wMobArt);

      const jRoof1 = createCurvedChineseRoof(17.6, 10.4, 2.35, 1.05, this.archMats);
      jRoof1.position.set(0, 8.6, 0); jadeGroup.add(jRoof1);
      const jNeck = groundMesh(new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.1, 5.2), timberMat), true, true);
      jNeck.position.set(0, 10.7, 0); jadeGroup.add(jNeck);
      const jRoof2 = createCurvedChineseRoof(13.0, 7.4, 2.15, 0.92, this.archMats);
      jRoof2.position.set(0, 11.15, 0); jadeGroup.add(jRoof2);

      this.registerPickableGroup(jadeGroup, "web");
      this.scene.add(jadeGroup);
      // Trigger one clean baked shadow map update once ALL buildings & landmarks are mounted!
      this.renderer.shadowMap.needsUpdate = true;
    }

    /* --------------------------------------------------------------------- */
    /* FREE 360° ORBIT + ZOOM + CLOUD-SEA AERIAL PANORAMA                    */
    /* --------------------------------------------------------------------- */
    getMinPitch(dist) {
      // Allow crisp low-angle close-ups near exhibits (0.07), while locking wide/vista view neatly at Image-5 horizon (0.148)!
      const d = dist !== undefined ? dist : this.targetDist;
      if (d <= 26) return 0.07;
      const t = Math.min(1, (d - 26) / 38);
      return 0.07 + t * 0.078;
    }

    finishDreamIntro() {
      if (!this.dreamIntro) return;
      this.dreamIntro = null;
      if (this.scene && this.scene.fog) this.scene.fog.density = FOG_DENSITY;
      if (this.renderer) this.renderer.toneMappingExposure = 0.86;
      if (this.camera && Math.abs(this.camera.fov - 45) > 0.05) {
        this.camera.fov = 45;
        this.camera.updateProjectionMatrix();
      }
    }

    playPeachBlossomEntrance() {
      this.worldReady = true;
      this.currentWaypoint = "vista";
      this.cruiseActive = false;
      this.entranceFlight = null;
      this._ignoreClickUntil = performance.now() + 420;
      this.clock.getDelta();
      const v0 = this.waypoints.vista;
      // Brisk ~1.1s dreamy "豁然开朗" cloud-parting swoop directly onto Opening Vista!
      this.orbitTarget.set(v0.target.x, v0.target.y + 3.0, v0.target.z + 5.5);
      this.targetOrbitTarget.copy(v0.target);
      this.yaw = v0.yaw - 0.055; this.targetYaw = v0.yaw;
      this.pitch = v0.pitch + 0.08; this.targetPitch = v0.pitch;
      this.dist = v0.dist + 15.0; this.targetDist = v0.dist;
      this.dreamIntro = { startTime: this.clock.elapsedTime, duration: 1.08 };
      if (this.scene && this.scene.fog) this.scene.fog.density = FOG_DENSITY * 2.4;
      if (this.renderer) this.renderer.toneMappingExposure = 1.04;
      if (this.camera) { this.camera.fov = 50; this.camera.updateProjectionMatrix(); }
      this.playChime(293.66, 1.0);
      setTimeout(() => this.playChime(440.0, 0.9), 150);
      setTimeout(() => this.playChime(659.25, 1.1), 320);
    }

    setWorldReady(flag) {
      this.worldReady = !!flag;
      if (!this.worldReady) {
        this.finishDreamIntro();
        this._prewarmed = false;
        this.updateHoverVideos(null);
        this.positionCameraAtVista(1.0);
      }
    }

    flyTo(waypointId) {
      const wp = this.waypoints[waypointId];
      if (!wp) return;
      this.finishDreamIntro();
      this.entranceFlight = null; this.overviewActive = false; this.cruiseActive = false;
      this.currentWaypoint = waypointId;
      this.targetOrbitTarget.copy(wp.target);
      this.targetYaw = wp.yaw; this.targetPitch = wp.pitch; this.targetDist = wp.dist;
      this.playChime(392.0, 0.6);
      if (this.callbacks.onWaypointChange) this.callbacks.onWaypointChange(waypointId);
    }

    toggleCruise() {
      this.finishDreamIntro();
      this.entranceFlight = null; this.overviewActive = false;
      this.cruiseActive = !this.cruiseActive;
      if (this.cruiseActive) {
        this.cruiseZ = Math.min(16, Math.max(-132, this.orbitTarget.z + 24));
        if (this.cruiseZ <= -126) this.cruiseZ = 14;
      }
      this.playChime(this.cruiseActive ? 329.63 : 293.66, 0.55);
      return this.cruiseActive;
    }

    toggleOverview() {
      this.finishDreamIntro();
      this.entranceFlight = null; this.cruiseActive = false;
      this.overviewActive = !this.overviewActive;
      if (this.overviewActive) {
        // Grand Complete Town + Front Harbor Wharfs + Flanking Mountains + Galaxy Waterfall Bird's-Eye Panorama!
        this.targetOrbitTarget.set(0, 2.0, -64);
        this.targetYaw = 0.02;
        this.targetPitch = 0.50;
        this.targetDist = 136;
      } else {
        const wp = this.waypoints[this.currentWaypoint] || this.waypoints.vista;
        this.targetOrbitTarget.copy(wp.target);
        this.targetYaw = wp.yaw; this.targetPitch = wp.pitch; this.targetDist = wp.dist;
      }
      this.playChime(this.overviewActive ? 392.0 : 293.66, 0.55);
      return this.overviewActive;
    }

    flipBridgeFan() { this.fanFlipped = !this.fanFlipped; this.playChime(this.fanFlipped ? 440 : 329.63, 0.55); return this.fanFlipped; }

    toggleAudio() {
      this.audioEnabled = !this.audioEnabled;
      if (this.audioEnabled && !this.audioCtx) { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) this.audioCtx = new Ctx(); }
      if (this.audioEnabled && this.audioCtx && this.audioCtx.state === "suspended") this.audioCtx.resume().catch(() => {});
      if (this.audioEnabled) this.playChime(293.66, 0.9);
      return this.audioEnabled;
    }

    playPaperRipAndSplash() {
      if (!this.audioEnabled || !this.audioCtx) return;
      try {
        const ctx = this.audioCtx, now = ctx.currentTime;
        const buf = ctx.createBuffer(1, ctx.sampleRate * 1.1, ctx.sampleRate), ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.42));
        const src = ctx.createBufferSource(); src.buffer = buf;
        const flt = ctx.createBiquadFilter(); flt.type = "bandpass"; flt.frequency.setValueAtTime(1400, now); flt.frequency.exponentialRampToValueAtTime(380, now + 0.9);
        const g = ctx.createGain(); g.gain.setValueAtTime(0.08, now); g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start(now);
      } catch (e) {}
      this.playChime(293.66, 1.3);
    }

    playChime(freq, duration) {
      if (!this.audioEnabled || !this.audioCtx) return;
      try {
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator(), gain = this.audioCtx.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(freq || 329.63, now);
        osc.frequency.exponentialRampToValueAtTime((freq || 329.63) * 0.994, now + (duration || 0.8));
        gain.gain.setValueAtTime(0.0001, now); gain.gain.linearRampToValueAtTime(0.05, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.8));
        osc.connect(gain); gain.connect(this.audioCtx.destination);
        osc.start(now); osc.stop(now + (duration || 0.8) + 0.05);
      } catch (e) {}
    }

    bindEvents() {
      window.addEventListener("resize", () => {
        const w = window.innerWidth, h = window.innerHeight;
        this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.renderer.setSize(w, h);
        this._prewarmed = false;
      });

      this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());

      this.canvas.addEventListener("pointerdown", (e) => {
        if (!this.worldReady) return;
        this.isDragging = true;
        this.isPanning = e.button === 2 || e.button === 1 || e.shiftKey;
        this.dragMoved = false;
        this.dragStartX = e.clientX; this.dragStartY = e.clientY;
        this.canvas.style.cursor = "grabbing";
      });

      window.addEventListener("pointermove", (e) => {
        this.mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
        this._pointerDirty = true;
        if (this.isDragging && this.worldReady) {
          const dx = e.clientX - this.dragStartX, dy = e.clientY - this.dragStartY;
          if (Math.hypot(dx, dy) > 5) {
            this.dragMoved = true; this.entranceFlight = null; this.finishDreamIntro();
            if (this.cruiseActive) { this.cruiseActive = false; if (this.callbacks.onCruiseChange) this.callbacks.onCruiseChange(false); }
          }
          if (this.isPanning) {
            // Right-drag / Shift+drag pans smoothly along the canal so every rear landmark is effortlessly reachable!
            const panSpeed = Math.max(0.05, this.targetDist * 0.0024);
            const sinY = Math.sin(this.targetYaw), cosY = Math.cos(this.targetYaw);
            this.targetOrbitTarget.x = Math.max(-52, Math.min(52, this.targetOrbitTarget.x - (cosY * dx + sinY * dy) * panSpeed));
            this.targetOrbitTarget.z = Math.max(-150, Math.min(12, this.targetOrbitTarget.z - (-sinY * dx + cosY * dy) * panSpeed));
          } else {
            this.targetYaw -= dx * 0.0062;
            const minP = this.getMinPitch(this.targetDist);
            this.targetPitch = Math.max(minP, Math.min(0.68, this.targetPitch + dy * 0.0046));
          }
          this.dragStartX = e.clientX; this.dragStartY = e.clientY;
        }
        if (this.callbacks.onPointerMove) this.callbacks.onPointerMove(e.clientX, e.clientY, this.hoveredWorkKey, this.currentWaypoint);
      }, { passive: true });

      window.addEventListener("pointerup", () => {
        this.isDragging = false; this.isPanning = false;
        if (this.worldReady) this.canvas.style.cursor = this.hoveredWorkKey ? "pointer" : "grab";
      });

      // Full-Range Smart Canal Zoom (12m close-up up to 225m full harbor + valley panorama!)
      this.canvas.addEventListener("wheel", (e) => {
        if (!this.worldReady) return;
        e.preventDefault();
        this.entranceFlight = null;
        this.finishDreamIntro();
        const delta = e.deltaY * 0.085;
        if (delta < 0 && this.targetDist <= 22) {
          const step = Math.min(10, -delta * 0.95);
          this.targetOrbitTarget.x = Math.max(-44, Math.min(44, this.targetOrbitTarget.x - Math.sin(this.targetYaw) * step));
          this.targetOrbitTarget.z = Math.max(-148, Math.min(-24, this.targetOrbitTarget.z - Math.cos(this.targetYaw) * step));
        } else if (delta > 0 && this.targetDist > 34) {
          // Smoothly recenter orbit target toward town heart (-46) when zooming out from ANY chapter so front harbor wharfs always come into full view!
          const pull = Math.min(0.28, delta * 0.024);
          this.targetOrbitTarget.x += (0 - this.targetOrbitTarget.x) * pull;
          this.targetOrbitTarget.y += (4.4 - this.targetOrbitTarget.y) * pull;
          this.targetOrbitTarget.z += (-46.0 - this.targetOrbitTarget.z) * pull;
        }
        this.targetDist = Math.max(12, Math.min(225, this.targetDist + delta));
        this.targetPitch = Math.max(this.getMinPitch(this.targetDist), this.targetPitch);
        this._pointerDirty = true;
      }, { passive: false });

      // Fresh occlusion-aware raycast directly on click so ONLY genuinely visible exhibits respond!
      this.canvas.addEventListener("click", (e) => {
        if (this.dragMoved || !this.worldReady || performance.now() < this._ignoreClickUntil) return;
        this.mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
        this.raycaster.setFromCamera(this.mouseNDC, this.camera);
        const key = this.pickLandmarkFromRay();
        if (!key) return;
        this.hoveredWorkKey = key;
        if (this.callbacks.onArtifactClick) this.callbacks.onArtifactClick(key, this.currentWaypoint === key);
      });
    }

    renderPlanarWaterReflection(lookTarget) {
      if (!this.reflectionRT || !this.mirrorCamera || !this.waterMesh) return;
      this.mirrorCamera.fov = this.camera.fov; this.mirrorCamera.aspect = this.camera.aspect; this.mirrorCamera.updateProjectionMatrix();
      this.mirrorCamera.position.set(this.camera.position.x, -this.camera.position.y, this.camera.position.z);
      this.mirrorCamera.up.set(0, 1, 0);
      this.mirrorCamera.lookAt(lookTarget.x, -lookTarget.y, lookTarget.z);
      this.mirrorCamera.updateMatrixWorld();

      this.reflectMatrix.copy(this.biasMatrix);
      this.reflectMatrix.multiply(this.mirrorCamera.projectionMatrix);
      this.reflectMatrix.multiply(this.mirrorCamera.matrixWorldInverse);

      this.waterMesh.visible = false;
      if (this.outerFoliageGroup) this.outerFoliageGroup.visible = false;
      if (this.rainLines) this.rainLines.visible = false;
      if (this.eaveRainLines) this.eaveRainLines.visible = false;
      if (this.surfaceSplashPoints) this.surfaceSplashPoints.visible = false;
      this.renderer.clippingPlanes = [this.reflectClipPlane];
      this.renderer.setRenderTarget(this.reflectionRT);
      this.renderer.render(this.scene, this.mirrorCamera);
      this.renderer.setRenderTarget(null);
      this.renderer.clippingPlanes = [];
      this.waterMesh.visible = true;
      if (this.outerFoliageGroup) this.outerFoliageGroup.visible = true;
      if (this.rainLines) this.rainLines.visible = true;
      if (this.eaveRainLines) this.eaveRainLines.visible = true;
      if (this.surfaceSplashPoints) this.surfaceSplashPoints.visible = true;
    }

    animate() {
      requestAnimationFrame(() => this.animate());

      if (document.hidden) return;
      if (!this.worldReady && this._prewarmed) return;
      this._prewarmed = true;

      const dt = Math.min(this.clock.getDelta(), 0.05);
      const elapsed = this.clock.elapsedTime;
      this.uniformsShared.uTime.value = elapsed;

      let waterfallSplash = 0;
      let activeLookTarget = this.orbitTarget;

      if (this.entranceFlight) {
        const ef = this.entranceFlight;
        const dtStart = elapsed - ef.startTime;
        const rawT = Math.max(0, Math.min(1, (dtStart - ef.holdDur) / ef.duration));
        const ease = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
        const curve = new THREE.QuadraticBezierCurve3(ef.fromPos, ef.midPos, ef.toPos);
        const p = curve.getPoint(ease);
        this.camera.position.copy(p);
        activeLookTarget = ef.lookFrom.clone().lerp(ef.lookTo, Math.min(1, ease * 1.25));
        this.camera.lookAt(activeLookTarget);

        waterfallSplash = Math.max(0, 1.0 - Math.abs(p.z - 16.0) / 8.0);
        // Smoothly fade away the town-mouth waterfall veil right after gliding through it!
        if (this.entranceWfMat && rawT > 0.45) {
          this.entranceWfMat.uniforms.uAlpha.value = Math.max(0, 1.0 - (rawT - 0.45) / 0.35);
        }
        this.camera.fov = 45 + Math.sin(rawT * Math.PI) * 18;
        this.camera.updateProjectionMatrix();
        if (rawT >= 1) {
          this.entranceFlight = null;
          if (this.entranceWaterfallGroup) this.entranceWaterfallGroup.visible = false;
          this.camera.fov = 45; this.camera.updateProjectionMatrix();
        }
      } else if (this.cruiseActive) {
        this.cruiseZ -= dt * 9.5;
        if (this.cruiseZ < -132) {
          this.cruiseActive = false;
          if (this.callbacks.onCruiseChange) this.callbacks.onCruiseChange(false);
          this.flyTo("web");
        } else {
          const lookZ = this.cruiseZ - 46;
          this.targetOrbitTarget.set(riverCenterX(lookZ), 5.8, lookZ);
          this.targetYaw = riverTangentAngle(this.cruiseZ) * 0.45;
          this.targetPitch = 0.14; this.targetDist = 46;
        }
      }

      if (this.dreamIntro) {
        const dp = Math.max(0, Math.min(1, (elapsed - this.dreamIntro.startTime) / this.dreamIntro.duration));
        const ease = 1 - Math.pow(1 - dp, 4);
        if (this.scene && this.scene.fog) {
          this.scene.fog.density = FOG_DENSITY * (2.4 - 1.4 * ease);
        }
        if (this.renderer) {
          const bloom = Math.sin(Math.min(1, dp * 1.15) * Math.PI) * 0.22 * (1 - dp * 0.35);
          this.renderer.toneMappingExposure = 0.86 + bloom;
        }
        if (this.camera) {
          this.camera.fov = 50 - 5 * ease;
          this.camera.updateProjectionMatrix();
        }
        if (dp >= 1) this.finishDreamIntro();
      }

      if (!this.entranceFlight) {
        const k = Math.min(1, dt * (this.dreamIntro ? 5.4 : 6.0));
        this.orbitTarget.lerp(this.targetOrbitTarget, k);
        this.yaw += (this.targetYaw - this.yaw) * k;
        this.targetPitch = Math.max(this.getMinPitch(this.targetDist), this.targetPitch);
        this.pitch += (this.targetPitch - this.pitch) * k;
        this.dist += (this.targetDist - this.dist) * k;

        const cosP = Math.cos(this.pitch);
        const rawCamZ = this.orbitTarget.z + Math.cos(this.yaw) * cosP * this.dist;
        // Allow pulling comfortably back past the z=+16.5 front harbor wharfs (up to +84 at low pitch) while keeping true radial angle!
        const maxFrontZ = 84.0 + Math.max(0, this.pitch - 0.18) * 95.0;
        const dScale = (rawCamZ > maxFrontZ && Math.cos(this.yaw) * cosP > 0.05)
          ? Math.max(0.2, (maxFrontZ - this.orbitTarget.z) / (Math.cos(this.yaw) * cosP * this.dist))
          : 1.0;
        const effDist = this.dist * dScale;
        const camX = this.orbitTarget.x + Math.sin(this.yaw) * cosP * effDist;
        const camZ = Math.min(maxFrontZ, Math.max(-176, this.orbitTarget.z + Math.cos(this.yaw) * cosP * effDist));
        // Physics-grade terrain floor clamp -> camera can NEVER clip inside any mountain or hillside!
        const floorY = Math.max(0, getTerrainHeight(camX, camZ)) + 3.4;
        const camY = Math.max(2.6, floorY, this.orbitTarget.y + Math.sin(this.pitch) * effDist);

        this.camera.position.set(camX, camY + Math.sin(elapsed * 0.6) * 0.05, camZ);
        this.camera.lookAt(this.orbitTarget);
        activeLookTarget = this.orbitTarget;
      }

      if (this.skyDome) this.skyDome.position.copy(this.camera.position);

      // 1. Animate Unified Full-World Rain Threads (consistent delicate diagonal drizzle across ALL roofs!)
      if (this.rainLines && this.rainDrops) {
        const pos = this.rainLines.geometry.attributes.position;
        const cx = this.camera.position.x, cz = this.camera.position.z - 18;
        for (let i = 0; i < this.rainDrops.length; i++) {
          const d = this.rainDrops[i];
          d.y -= d.vy * dt; if (d.y < 0) d.y = 38.0;
          const o = i * 6;
          pos.array[o] = cx + d.x; pos.array[o + 1] = d.y; pos.array[o + 2] = cz + d.z;
          pos.array[o + 3] = cx + d.x - 0.22 * d.len; pos.array[o + 4] = d.y - d.len; pos.array[o + 5] = cz + d.z;
        }
        pos.needsUpdate = true;
      }

      // 2. Animate Raindrop Mist-Splashes dancing on dark roofs, bridges & wet flagstones!
      if (this.surfaceSplashPoints && this.surfaceSplashes && this.surfaceSplashAnchors.length) {
        const pos = this.surfaceSplashPoints.geometry.attributes.position;
        for (let i = 0; i < this.surfaceSplashes.length; i++) {
          const sp = this.surfaceSplashes[i];
          const a = this.surfaceSplashAnchors[sp.anchorIdx];
          const hop = Math.abs(Math.sin(elapsed * sp.speed + sp.phase));
          pos.array[i * 3]     = a.x + Math.sin(elapsed * 2.1 + sp.phase) * 0.45;
          pos.array[i * 3 + 1] = a.y + hop * 0.34;
          pos.array[i * 3 + 2] = a.z + Math.cos(elapsed * 1.9 + sp.phase) * 0.45;
        }
        pos.needsUpdate = true;
      }

      // 3. Animate Dense Rain-Hitting-Eaves Curtain ("雨打屋檐 · 檐下垂雨丝")!
      if (this.eaveRainLines && this.eaveRainDrops.length) {
        const pos = this.eaveRainLines.geometry.attributes.position;
        for (let i = 0; i < this.eaveRainDrops.length; i++) {
          const d = this.eaveRainDrops[i];
          d.y -= d.vy * dt;
          if (d.y < d.botY) d.y = d.topY;
          const o = i * 6;
          pos.array[o + 1] = d.y;
          pos.array[o + 4] = Math.max(d.botY, d.y - d.len);
        }
        pos.needsUpdate = true;
      }

      // 4. Animate Delicate Eave Water-Droplets ("檐角滑落的一颗水珠")!
      for (let i = 0; i < this.eaveDrips.length; i++) {
        const ed = this.eaveDrips[i];
        ed.y -= ed.vy * dt;
        if (ed.y < 0.1) ed.y = ed.topY;
        ed.mesh.position.y = ed.y;
      }

      for (let i = 0; i < this.swayingFoliage.length; i++) {
        this.swayingFoliage[i].mesh.rotation.z = Math.sin(elapsed * 0.85 + this.swayingFoliage[i].phase) * this.swayingFoliage[i].amp;
      }
      for (let i = 0; i < this.swayingScrolls.length; i++) {
        this.swayingScrolls[i].mesh.rotation.x = Math.sin(elapsed * 1.1 + this.swayingScrolls[i].phase) * 0.028;
      }
      if (this.heroFanGroup) {
        const targetAngle = this.fanFlipped ? Math.PI : 0;
        this.fanFlipAngle += (targetAngle - this.fanFlipAngle) * Math.min(1, dt * 8.5);
        this.heroFanGroup.rotation.y = this.fanFlipAngle + Math.sin(elapsed * 0.6) * 0.06;
      }
      for (let i = 0; i < this.taijiRings.length; i++) this.taijiRings[i].mesh.rotation.z = elapsed * this.taijiRings[i].speedZ;
      for (let i = 0; i < this.armillaryRings.length; i++) {
        const ar = this.armillaryRings[i];
        ar.mesh.rotation.x += dt * ar.sx; ar.mesh.rotation.y += dt * ar.sy; ar.mesh.rotation.z += dt * ar.sz;
      }
      for (let i = 0; i < this.cloudSeaMeshes.length; i++) {
        const m = this.cloudSeaMeshes[i];
        m.mesh.position.x = m.baseX + Math.sin(elapsed * m.speed + m.phase) * m.amp;
      }
      // Smoothly sail BOTH Wupeng boats bow-first UP the winding canal (from bottom +Z toward top -Z)!
      for (let i = 0; i < this.boats.length; i++) {
        const b = this.boats[i];
        if (b.mode === "canal") {
          b.z += b.dir * b.speed * dt;
          if (b.dir < 0 && b.z < -128) b.z = 14;
          if (b.dir > 0 && b.z > 14) b.z = -128;
          const vx = riverCenterX(b.z + b.dir * 2.0) - riverCenterX(b.z - b.dir * 2.0);
          const vz = b.dir * 4.0;
          b.mesh.position.x = riverCenterX(b.z) + b.offset + Math.sin(elapsed * 0.45 + b.phase) * 0.22;
          b.mesh.position.z = b.z;
          b.mesh.rotation.y = Math.atan2(-vz, vx);
        } else {
          b.angle += b.speed * dt;
          b.mesh.position.x = this.coords.wX + Math.cos(b.angle) * b.radius;
          b.mesh.position.z = this.coords.wZ + Math.sin(b.angle) * b.radius;
          b.mesh.rotation.y = -b.angle - Math.PI * 0.5;
        }
        b.mesh.position.y = 0.04 + Math.sin(elapsed * 1.35 + b.phase) * 0.07;
        b.mesh.rotation.x = Math.sin(elapsed * 1.15 + b.phase) * 0.032;
        b.mesh.rotation.z = Math.sin(elapsed * 0.95 + b.phase) * 0.022;
      }

      this._frameCount++;
      // Throttle occlusion-aware hover raycast (only when pointer moved or every 4th frame) for silky 60fps!
      if (this.worldReady && !this.isDragging && (this._pointerDirty || this._frameCount % 4 === 0)) {
        this._pointerDirty = false;
        this.raycaster.setFromCamera(this.mouseNDC, this.camera);
        const hitKey = this.pickLandmarkFromRay();
        if (hitKey !== this.hoveredWorkKey) {
          this.hoveredWorkKey = hitKey;
          this.updateHoverVideos(hitKey);
          this.canvas.style.cursor = hitKey ? "pointer" : "grab";
          if (this.callbacks.onHoverChange) this.callbacks.onHoverChange(hitKey, this.currentWaypoint);
        }
      } else if (!this.worldReady && this.hoveredWorkKey) {
        this.hoveredWorkKey = null;
        this.updateHoverVideos(null);
        if (this.callbacks.onHoverChange) this.callbacks.onHoverChange(null, this.currentWaypoint);
      }

      Object.keys(this.artworkHoverUniforms).forEach((k) => {
        const active = k === this.hoveredWorkKey || k === this.currentWaypoint;
        const u = this.artworkHoverUniforms[k];
        u.value += ((active ? 1 : 0) - u.value) * Math.min(1, dt * 7.0);
      });

      // Throttle water mirror reflection to every 2nd frame -> halves per-frame scene draw calls!
      if (this._frameCount % 2 === 1 || this.entranceFlight) {
        this.renderPlanarWaterReflection(activeLookTarget);
      }
      this.renderer.render(this.scene, this.camera);

      if (this.callbacks.onFrame) {
        this.callbacks.onFrame({
          inEntrance: !!this.entranceFlight,
          waterfallSplash,
          waypoint: this.currentWaypoint
        });
      }
    }
  }

  window.InkWorld = InkWorld;
})();
