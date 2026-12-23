import * as THREE from "three";

/**
 * Unified cool overcast rainy Jiangnan palette (铅灰阴雨天穹 · 珍珠白烟岚 · 碎波黛青河水)
 * - Sky: soft lead-grey (#b8c1c7 / #c4cbd0) <-> pearl-white (#e4e9eb), zero blue cartoon tint
 * - Fog: luminous cool rainy pearl-grey (#d6dde0) driven by unified Height-Aware Exponential Fog
 * - Water: deep ink-jade / celadon (#1b2b28 -> #2b3f3b) with broken pearl-silver sky sheen
 */
export const JIANGNAN_FOG_DENSITY = 0.0024;

export const JIANGNAN_PALETTE = {
  // Moody rainy-Jiangnan overcast sky (heavy lead-slate rain cloud canopy + soft warm-ivory break)
  skyZenith: new THREE.Color("#848f93"),
  skyMid: new THREE.Color("#b4bab8"),
  skyHorizon: new THREE.Color("#d6d8d0"),
  fogColor: new THREE.Color("#c4c8c2"),
  mistColor: new THREE.Color("#dfe2db"),
  waterDeep: new THREE.Color("#152422"),
  waterMid: new THREE.Color("#243734"),
  waterSkyTint: new THREE.Color("#d0d3cc")
};

/**
 * Shared GLSL Height-Aware Exponential Fog (高度感知指数雾):
 *  - Eye-level / roaming (camY < 20m): smooth start after 20m so foreground (12-28m) stays crisp;
 *    White Stone Bridge (46m) ~11-12%, Corridor Bridge (75m) ~24-26%, Lake Pavilion (104m) ~35-36%,
 *    Rear Woodland (196m) ~66-68%, Distant Taihu Hills (326m) ~78-92%.
 *  - Aerial overview (camY > 40m): sightline traverses thin upper air, thinning fog cleanly so
 *    the ancient town remains crisp and never washes into solid white.
 */
export const JIANGNAN_HEIGHT_FOG_GLSL = /* glsl */ `
float computeJiangnanHeightFog(vec3 worldPos, vec3 camPos, float densityMul) {
  float dist = distance(camPos, worldPos);
  float camHigh = smoothstep(18.0, 62.0, camPos.y);
  // Slightly lighter global uniform distance fog so localized wispy cloud bands carry the depth layering!
  float startDist = mix(60.0, 112.0, camHigh);
  float effDist = max(0.0, dist - startDist);
  float avgY = 0.5 * (camPos.y + max(0.0, worldPos.y));
  float heightThin = mix(1.0, 0.28, camHigh) * exp(-max(0.0, avgY - 14.0) * 0.012);
  float expFog = 1.0 - exp(-effDist * 0.00195 * densityMul * heightThin);
  float lowMist = exp(-max(0.0, worldPos.y - 0.8) * 0.15)
                * smoothstep(155.0, 320.0, dist)
                * 0.06 * (1.0 - camHigh * 0.82);
  return clamp(expFog + lowMist, 0.0, 0.78);
}
`;

let _sharedWarmGlowTex = null;

/**
 * Shared 64x64 soft radial warm-amber lantern halo texture for Sprites (0 KB network cost).
 */
export function getWarmLanternGlowTexture() {
  if (_sharedWarmGlowTex) return _sharedWarmGlowTex;
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  grad.addColorStop(0.0, "rgba(255, 210, 134, 0.86)");
  grad.addColorStop(0.26, "rgba(255, 170, 78, 0.58)");
  grad.addColorStop(0.56, "rgba(238, 130, 44, 0.24)");
  grad.addColorStop(0.82, "rgba(224, 102, 28, 0.07)");
  grad.addColorStop(1.0, "rgba(220, 96, 24, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  _sharedWarmGlowTex = tex;
  return tex;
}

/**
 * Enhance a Hunyuan3D PBR MeshStandardMaterial with:
 *  - DoubleSide rendering (protects mirrored InstancedMesh buildings & thin eaves)
 *  - Automatic rain-wet dark roof tile sheen (roughness 0.30-0.44 + PMREM pearl sky reflection)
 *    vs. cool rainy matte aged white plaster walls (roughness 0.86-0.92, yellow cast removed)
 *  - Grounded wall-foot contact AO (y = 0.92..2.10m) & canal waterline dampness (y = -0.15..1.30m)
 *  - Unified Height-Aware Exponential Fog + gentle distance desaturation
 */
export function enhanceHunyuanPbrMaterial(
  srcMat,
  {
    fogStart = 20.0,
    fogEnd = 305.0,
    waterDamp = 0.28,
    brightness = 1.06,
    colorTint = "#ffffff",
    plasterLift = 1.0,
    roofSheen = 1.0,
    alphaTest = 0.0,
    vertexColors = false,
    bluestoneMap = null,
    floorBlendMaxY = -1.0,
    cacheKey = "hy-ink-pbr-rain-v1"
  } = {}
) {
  const mat = srcMat.clone();
  mat.side = THREE.DoubleSide;
  mat.fog = false;
  mat.metalnessMap = null;
  mat.metalness = 0.0;
  mat.roughness = 0.88;
  // Let PMREM overcast sky reflections kiss wet dark tiles while matte plaster & foliage stay soft
  mat.envMapIntensity = roofSheen > 0.5 ? 1.38 : 0.72;
  if (alphaTest > 0.0) {
    mat.alphaTest = alphaTest;
    mat.transparent = false;
  }
  if (vertexColors) {
    mat.vertexColors = true;
  }

  if (mat.map) {
    mat.map.colorSpace = THREE.SRGBColorSpace;
    mat.map.anisotropy = 4;
    mat.map.needsUpdate = true;
  }
  if (mat.normalMap) {
    mat.normalScale = new THREE.Vector2(0.88, 0.88);
  }

  const useFloorStone = !!(bluestoneMap && floorBlendMaxY > 0.0);
  mat.customProgramCacheKey = () =>
    `${useFloorStone ? "hy-ink-pbr-rain-floor-v12" : "hy-ink-pbr-rain-std-v12"}${alphaTest > 0.0 ? "-cut" : ""}${vertexColors ? "-vc" : ""}`;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uHyFogColor = { value: JIANGNAN_PALETTE.fogColor };
    shader.uniforms.uHyFogStart = { value: fogStart };
    shader.uniforms.uHyFogEnd = { value: fogEnd };
    shader.uniforms.uHyWaterDamp = { value: waterDamp };
    shader.uniforms.uHyBrightness = { value: brightness };
    shader.uniforms.uHyColorTint = { value: new THREE.Color(colorTint) };
    shader.uniforms.uHyPlasterLift = { value: plasterLift };
    shader.uniforms.uHyRoofSheen = { value: roofSheen };
    shader.uniforms.uHyFloorStoneMap = { value: bluestoneMap || mat.map };
    shader.uniforms.uHyFloorMaxY = { value: useFloorStone ? floorBlendMaxY : -99.0 };
    shader.uniforms.uHyStoneTint = { value: new THREE.Color("#737a78") };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        varying vec3 vHyWorldPos;
        varying vec3 vHyLocalPos;
        varying vec3 vHyLocalNorm;
        varying vec3 vHyWorldNorm;
        `
      )
      .replace(
        "#include <worldpos_vertex>",
        /* glsl */ `
        #include <worldpos_vertex>
        vHyLocalPos = transformed;
        vHyLocalNorm = normalize(objectNormal);
        vec4 hyWp = vec4(transformed, 1.0);
        mat3 hyNMat = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          hyWp = instanceMatrix * hyWp;
          hyNMat = hyNMat * mat3(instanceMatrix);
        #endif
        hyWp = modelMatrix * hyWp;
        vHyWorldPos = hyWp.xyz;
        vHyWorldNorm = normalize(hyNMat * objectNormal);
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform vec3 uHyFogColor;
        uniform float uHyFogStart;
        uniform float uHyFogEnd;
        uniform float uHyWaterDamp;
        uniform float uHyBrightness;
        uniform vec3 uHyColorTint;
        uniform float uHyPlasterLift;
        uniform float uHyRoofSheen;
        uniform sampler2D uHyFloorStoneMap;
        uniform float uHyFloorMaxY;
        uniform vec3 uHyStoneTint;
        varying vec3 vHyWorldPos;
        varying vec3 vHyLocalPos;
        varying vec3 vHyLocalNorm;
        varying vec3 vHyWorldNorm;

        float hyHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float hyNoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hyHash(i), hyHash(i + vec2(1.0, 0.0)), f.x),
            mix(hyHash(i + vec2(0.0, 1.0)), hyHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        ${JIANGNAN_HEIGHT_FOG_GLSL}
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        diffuseColor.rgb = min(vec3(1.0), diffuseColor.rgb * uHyBrightness * uHyColorTint);

        float hyOrigLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        float hyUp = clamp(vHyWorldNorm.y, 0.0, 1.0);

        // Aged warm-ivory-grey Suzhou plaster + subtle upper-eave梅雨 rain streaks (capped <= 0.70 linear)
        float hyPlasterMask = 0.0;
        if (uHyPlasterLift > 0.01) {
          float pMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
          float pMin = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
          float pSat = (pMax - pMin) / max(pMax, 0.001);
          hyPlasterMask = smoothstep(0.38, 0.66, hyOrigLum) * (1.0 - smoothstep(0.11, 0.26, pSat)) * uHyPlasterLift;
          vec3 agedPlaster = mix(diffuseColor.rgb, vec3(hyOrigLum) * vec3(0.955, 0.942, 0.910), 0.48);
          agedPlaster = min(vec3(0.70), agedPlaster * 0.94);
          if (uHyRoofSheen > 0.5) {
            float wallVert = 1.0 - smoothstep(0.45, 0.85, abs(vHyWorldNorm.y));
            float streakPat = hyNoise(vec2((vHyWorldPos.x + vHyWorldPos.z) * 2.4, vHyWorldPos.y * 0.36));
            float streakBand = smoothstep(2.4, 5.2, vHyWorldPos.y) * wallVert * smoothstep(0.50, 0.88, streakPat);
            agedPlaster *= (1.0 - streakBand * 0.11);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, agedPlaster, clamp(hyPlasterMask, 0.0, 0.68));
        }

        // Cool rain-soaked dark grey-slate roof tiles (strictly disabled on foliage when uHyRoofSheen = 0!)
        float hyRoofTileMask = smoothstep(0.24, 0.70, hyUp) * (1.0 - smoothstep(0.14, 0.34, hyOrigLum)) * uHyRoofSheen;
        vec3 wetTileCol = mix(diffuseColor.rgb, vec3(hyOrigLum) * vec3(0.84, 0.89, 0.94), 0.45) * 0.90;
        diffuseColor.rgb = mix(diffuseColor.rgb, wetTileCol, hyRoofTileMask * 0.72);

        // Seamlessly map wet dark bluestone paving onto each building's built-in horizontal floor apron
        if (uHyFloorMaxY > 0.0) {
          float isFloorUp = smoothstep(0.82, 0.94, vHyLocalNorm.y);
          float inFloorBand = 1.0 - smoothstep(uHyFloorMaxY - 0.14, uHyFloorMaxY + 0.08, vHyLocalPos.y);
          float floorMask = isFloorUp * inFloorBand;
          if (floorMask > 0.01) {
            vec3 bTex = texture2D(uHyFloorStoneMap, vHyWorldPos.xz / 2.50).rgb;
            float bLum = dot(bTex, vec3(0.299, 0.587, 0.114));
            vec3 matchedStone = mix(bTex, vec3(bLum), 0.26) * uHyStoneTint * 0.96;
            float origAo = clamp(hyOrigLum * 1.38, 0.40, 0.96);
            diffuseColor.rgb = mix(diffuseColor.rgb, matchedStone * origAo, floorMask * 0.90);
          }
        }
        `
      )
      .replace(
        "#include <roughnessmap_fragment>",
        /* glsl */ `
        #include <roughnessmap_fragment>
        // Automatic rain-wet roof tile sheen (0.30-0.44) vs matte damp white plaster (0.86-0.92)
        float hyRainVar = hyNoise(vHyWorldPos.xz * 0.65 + vec2(vHyWorldPos.y * 0.4));
        // High contrast: rain-slick dark slate roof tiles (0.22-0.36) vs matte aged plaster (0.88-0.94)
        float hyTileRough = mix(0.22, 0.36, hyRainVar);
        float hyPlasterRough = mix(0.88, 0.94, hyRainVar);
        float hyBaseRough = mix(roughnessFactor, hyPlasterRough, clamp(hyPlasterMask, 0.0, 1.0));
        roughnessFactor = mix(hyBaseRough, hyTileRough, clamp(hyRoofTileMask * 0.92, 0.0, 1.0));
        `
      )
      .replace(
        "#include <tonemapping_fragment>",
        /* glsl */ `
        // 1. Grounded wall-foot contact AO + dark moss-cyan dampness (skipped on 3D foliage via uHyRoofSheen!)
        float hyDampWave = sin(vHyWorldPos.x * 0.55 + vHyWorldPos.z * 0.48) * 0.26;
        float hyWallFootBand = (1.0 - smoothstep(0.88, 2.25 + hyDampWave * 0.45, vHyWorldPos.y))
                             * smoothstep(0.58, 0.92, vHyWorldPos.y) * uHyRoofSheen;
        float hyFootVert = 1.0 - smoothstep(0.55, 0.92, abs(vHyWorldNorm.y)) * 0.55;
        float hyContactAo = clamp(hyWallFootBand * hyFootVert * 0.54, 0.0, 0.56);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.76, 0.84, 0.82), hyWallFootBand * 0.45);
        gl_FragColor.rgb *= (1.0 - hyContactAo);

        // 1B. Deep under-eave & bridge-arch cavity AO (skipped on 3D foliage via uHyRoofSheen!)
        float hyUnderEaveAo = smoothstep(0.05, 0.72, -vHyWorldNorm.y) * 0.56 * uHyRoofSheen;
        gl_FragColor.rgb *= (1.0 - hyUnderEaveAo);

        // 2. Canal-edge rising waterline dampness along stone steps, quay bases & bridge piers (y = -0.15..1.38m)
        float hyDamp = (1.0 - smoothstep(-0.15, 1.38 + hyDampWave, vHyWorldPos.y)) * max(uHyWaterDamp, 0.34 * uHyRoofSheen);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.50, 0.56, 0.55), clamp(hyDamp, 0.0, 0.70));

        // 3. Cool overcast skylight Fresnel sheen strictly on rain-wet roof tiles
        vec3 hyV = normalize(cameraPosition - vHyWorldPos);
        float hyFresnel = pow(1.0 - max(0.0, dot(normalize(vHyWorldNorm), hyV)), 2.9);
        gl_FragColor.rgb += vec3(0.16, 0.19, 0.20) * hyRoofTileMask * hyFresnel * 0.54;

        // 4. Unified Height-Aware Exponential Fog + gentle distance desaturation
        float hyFogAmt = computeJiangnanHeightFog(vHyWorldPos, cameraPosition, 1.0);
        float hyLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(hyLum), hyFogAmt * 0.24);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHyFogColor, hyFogAmt);

        #include <tonemapping_fragment>
        `
      );
    if (alphaTest > 0.0) {
      // Preserve Blender's outward spherical canopy normals on DoubleSide alpha-cutout sprig cards (fixes black backfaces!)
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <normal_fragment_begin>",
        `#include <normal_fragment_begin>\nnormal = normalize( vNormal );`
      );
    }
  };

  mat.needsUpdate = true;
  return mat;
}

/**
 * Dedicated Material for 湖心水镜轩 (`suzhou-museum-hall-v4.glb`):
 *  - Replaces bright plastic grey eaves with deep honed China-Black granite fascia + corrugated Suzhou roof tiles
 *  - Matte aged Suzhou lime-stucco walls + rich rain-damp timber lattice + unified Height-Aware Exponential Fog
 */
export function createSuzhouMuseumHallMaterial(
  srcMat,
  { graniteMap = null, stuccoMap = null, roofTileMap = null } = {}
) {
  const mat = srcMat.clone();
  mat.side = THREE.DoubleSide;
  mat.fog = false;
  mat.metalnessMap = null;
  mat.metalness = 0.0;
  mat.roughness = 0.86;
  mat.envMapIntensity = 0.52;

  if (mat.map) {
    mat.map.colorSpace = THREE.SRGBColorSpace;
    mat.map.anisotropy = 4;
    mat.map.needsUpdate = true;
  }

  mat.customProgramCacheKey = () => "suzhou-museum-hall-tiled-eaves-v3";
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMusFogColor = { value: JIANGNAN_PALETTE.fogColor };
    shader.uniforms.uMusGraniteMap = { value: graniteMap || mat.map };
    shader.uniforms.uMusStuccoMap = { value: stuccoMap || mat.map };
    shader.uniforms.uMusTileMap = { value: roofTileMap || graniteMap || mat.map };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        varying vec3 vMusWorldPos;
        varying vec3 vMusWorldNorm;
        `
      )
      .replace(
        "#include <worldpos_vertex>",
        /* glsl */ `
        #include <worldpos_vertex>
        vMusWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vMusWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform vec3 uMusFogColor;
        uniform sampler2D uMusGraniteMap;
        uniform sampler2D uMusStuccoMap;
        uniform sampler2D uMusTileMap;
        varying vec3 vMusWorldPos;
        varying vec3 vMusWorldNorm;

        float musHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float musNoise(vec2 p) {
          vec2 i = floor(p); vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(musHash(i), musHash(i + vec2(1.0, 0.0)), f.x),
            mix(musHash(i + vec2(0.0, 1.0)), musHash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        ${JIANGNAN_HEIGHT_FOG_GLSL}
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        vec3 musN = normalize(vMusWorldNorm);
        vec3 musAn = abs(musN);
        float musUp = clamp(musN.y, 0.0, 1.0);

        float musLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        float musMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
        float musMin = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
        float musSat = (musMax - musMin) / max(musMax, 0.001);

        // Identify the 3 architectural surfaces from source PBR albedo:
        // 1) Grey granite eaves/roofs (low-sat dark-to-mid surfaces; keep floor at 0 so dark roof albedo isn't dropped!)
        float musGreyMask = (1.0 - smoothstep(0.32, 0.44, musLum)) * (1.0 - smoothstep(0.10, 0.19, musSat));
        // 2) Aged Suzhou white stucco walls (low-sat, bright)
        float musWhiteMask = smoothstep(0.38, 0.54, musLum) * (1.0 - smoothstep(0.11, 0.22, musSat));
        // 3) Warm cedar/walnut timber lattice & framing
        float musWoodMask = smoothstep(0.14, 0.26, musSat);

        // World-space triplanar sampling for natural architectural stone & stucco grain
        vec2 musTriUv = musAn.y > 0.50 ? vMusWorldPos.xz : (musAn.x > musAn.z ? vMusWorldPos.zy : vMusWorldPos.xy);
        vec3 granTex = texture2D(uMusGraniteMap, musTriUv * 0.28).rgb;
        vec3 stucTex = texture2D(uMusStuccoMap, musTriUv * 0.22).rgb;
        float granGrain = dot(granTex, vec3(0.299, 0.587, 0.114));
        float stucGrain = dot(stucTex, vec3(0.299, 0.587, 0.114));
        float macroWear = musNoise(vMusWorldPos.xz * 0.32 + vec2(vMusWorldPos.y * 0.25));

        // 1A. Weathered Suzhou grey eave fascia & ridge coping trim (matches Corridor Bridge stone-grey trim, zero blue!)
        vec3 chinaBlack = vec3(0.132, 0.135, 0.130) * mix(0.78, 1.18, granGrain) * mix(0.84, 1.12, macroWear);

        // 1B. Authentic Corridor-Bridge-style corrugated Suzhou grey clay barrel tiles (小青瓦竖向瓦垄 + 水平叠瓦!)
        // Subtract pavilion center (0.7, -41.0) + snap slope tangent to flat face normal so ribs stay razor-straight!
        float musRoofSlope = smoothstep(0.14, 0.42, musUp);
        vec2 musRelXZ = vMusWorldPos.xz - vec2(0.7, -41.0);
        vec2 flatSlope = vec2(musN.x, musN.z);
        float slopeLen = length(flatSlope);
        // On flat eaves (slopeLen < 0.08) default to running forward (+Z); on pitched roofs run straight ridge-to-eave
        vec2 horizSlope = slopeLen > 0.08 ? (flatSlope / slopeLen) : vec2(0.0, 1.0);
        // Quantize direction softly per plane orientation (dominant X vs Z vs 45deg) to prevent vertex-normal wobble
        float angle8 = floor(atan(horizSlope.y, horizSlope.x) / 0.78539816 + 0.5) * 0.78539816;
        horizSlope = vec2(cos(angle8), sin(angle8));
        vec2 alongEave = vec2(-horizSlope.y, horizSlope.x);
        float tileAcross = dot(musRelXZ, alongEave);
        float tileDown = dot(musRelXZ, horizSlope) * 1.12 - (vMusWorldPos.y - 3.5) * 0.78;
        vec3 tileSample = texture2D(uMusTileMap, vec2(tileAcross * 0.42, tileDown * 0.42)).rgb;
        float tileSampleLum = dot(tileSample, vec3(0.299, 0.587, 0.114));

        // Bold, unmistakable Corridor-Bridge barrel-tile cadence (~0.32m pitch): rounded pale-ash crests + crisp dark grooves
        float ribWave = sin(tileAcross * 19.6) * 0.5 + 0.5;
        float ribCrest = pow(ribWave, 1.15);
        float ribValley = 1.0 - smoothstep(0.0, 0.34, ribWave);
        // Stepped overlapping horizontal clay tile courses (~0.34m per row) with crisp lower-lip shadow
        float courseFrac = fract(tileDown * 2.95);
        float courseLip = smoothstep(0.0, 0.16, courseFrac);
        float courseEdge = smoothstep(0.76, 0.96, courseFrac);
        // Per-tile random firing variation (makes individual clay tiles subtly lighter/darker like real weathered roofs!)
        float tileId = floor(tileAcross * 3.12);
        float rowId = floor(tileDown * 2.95);
        float perTileVar = mix(0.84, 1.18, musHash(vec2(tileId, rowId)));
        float weatherPatch = musNoise(musRelXZ * 0.55 + vec2(vMusWorldPos.y * 0.4));

        // Medium weathered Suzhou clay-grey matching Corridor Bridge & neighboring village roofs
        float tileShade = mix(0.42, 1.38, ribCrest * 0.74 + courseLip * 0.26)
                        * mix(0.84, 1.16, clamp(tileSampleLum * 2.4, 0.0, 1.0))
                        * perTileVar;
        vec3 tiledRoof = vec3(0.168, 0.171, 0.164) * tileShade * mix(0.82, 1.14, macroWear * 0.55 + weatherPatch * 0.45);
        // Bright weathered pale-grey highlights on barrel-tile crowns + subtle pale lip edge
        tiledRoof += vec3(0.105, 0.107, 0.101) * smoothstep(0.52, 0.96, ribCrest) * courseLip;
        tiledRoof += vec3(0.032, 0.033, 0.030) * courseEdge * ribCrest;
        // Crisp dark charcoal grooves between vertical barrel tiles & under each overlapping tile row
        tiledRoof *= (1.0 - ribValley * 0.64);
        tiledRoof *= mix(0.72, 1.0, courseLip);
        // Subtle damp grey-olive moss patina in sheltered grooves
        float tileMoss = smoothstep(0.64, 0.90, weatherPatch) * (1.0 - ribCrest * 0.7) * 0.26;
        tiledRoof = mix(tiledRoof, vec3(0.088, 0.104, 0.082), tileMoss);

        vec3 roofAndTrim = mix(chinaBlack, tiledRoof, musRoofSlope);

        // 2. Matte Suzhou aged white plaster walls (warm damp ivory-grey, capped <= 0.64 linear)
        vec3 agedWall = diffuseColor.rgb * mix(0.84, 1.04, stucGrain) * vec3(0.91, 0.90, 0.87);
        float rainStreak = musNoise(vec2((vMusWorldPos.x + vMusWorldPos.z) * 2.2, vMusWorldPos.y * 0.35));
        agedWall *= (1.0 - smoothstep(0.54, 0.90, rainStreak) * (1.0 - musUp) * 0.10);
        agedWall = min(vec3(0.64), agedWall * 0.84);

        // 3. Damp antique walnut/cedar wood lattice
        vec3 richWood = diffuseColor.rgb * vec3(0.78, 0.72, 0.65);

        diffuseColor.rgb = mix(diffuseColor.rgb * 0.78, roofAndTrim, musGreyMask);
        diffuseColor.rgb = mix(diffuseColor.rgb, agedWall, musWhiteMask);
        diffuseColor.rgb = mix(diffuseColor.rgb, richWood, musWoodMask * 0.82);
        `
      )
      .replace(
        "#include <roughnessmap_fragment>",
        /* glsl */ `
        #include <roughnessmap_fragment>
        float musRough = 0.84;
        float trimRough = mix(0.72, 0.84, macroWear);
        float tileRough = mix(0.62, 0.78, ribCrest);
        musRough = mix(musRough, mix(trimRough, tileRough, musRoofSlope), musGreyMask);
        musRough = mix(musRough, mix(0.90, 0.96, stucGrain), musWhiteMask);
        musRough = mix(musRough, 0.74, musWoodMask);
        roughnessFactor = musRough;
        `
      )
      .replace(
        "#include <tonemapping_fragment>",
        /* glsl */ `
        // Grounded canal waterline dampness & under-eave cavity AO
        float musWaterDamp = (1.0 - smoothstep(-0.1, 1.45, vMusWorldPos.y)) * 0.42;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.55, 0.60, 0.59), clamp(musWaterDamp, 0.0, 0.55));
        float musUnderEave = smoothstep(0.10, 0.75, -vMusWorldNorm.y) * 0.46;
        gl_FragColor.rgb *= (1.0 - musUnderEave);

        // Whisper-soft rain sheen ONLY on corrugated tile crests (no bright white plastic glare!)
        vec3 musV = normalize(cameraPosition - vMusWorldPos);
        float musFres = pow(1.0 - max(0.0, dot(normalize(vMusWorldNorm), musV)), 3.6);
        gl_FragColor.rgb += vec3(0.06, 0.07, 0.075) * musGreyMask * musRoofSlope * musFres * 0.55;

        float musFogAmt = computeJiangnanHeightFog(vMusWorldPos, cameraPosition, 1.0);
        float musOutLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(musOutLum), musFogAmt * 0.24);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uMusFogColor, musFogAmt);
        #include <tonemapping_fragment>
        `
      );
  };

  mat.needsUpdate = true;
  return mat;
}

/**
 * 1. Photorealistic Overcast Jiangnan Rainy Sky Dome Shader (Layer 1 · 单次 360° 全景图采样 · 0 程序噪点)
 * - Single texture lookup of seamless 2048x1024 WebP overcast Jiangnan panorama (luminous ivory break + lead-grey clouds)
 * - Subtle slow horizontal cloud drift + seamless horizon dissolve into unified rainy mist
 */
export function createXuanSkyMaterial(skyMap = null) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTime: { value: 0 },
      uSkyMap: { value: skyMap },
      uHasSkyMap: { value: skyMap ? 1.0 : 0.0 },
      uZenith: { value: JIANGNAN_PALETTE.skyZenith },
      uHorizon: { value: JIANGNAN_PALETTE.skyHorizon },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor }
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec3 worldPos = position + cameraPosition;
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uSkyMap;
      uniform float uHasSkyMap;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uFogColor;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        vec3 col;

        if (uHasSkyMap > 0.5) {
          float az = atan(dir.x, -dir.z);
          float elev = clamp(dir.y, 0.0, 1.0);
          // Faithfully render photorealistic 2K 360° overcast sky panorama (0 procedural noise!)
          // Ultra-slow gentle Left -> Right horizontal drift synced with valley mist
          float u = fract(az / 6.2831853 + 0.5 - uTime * 0.0018);
          float v = clamp(0.5 + asin(clamp(dir.y, -1.0, 1.0)) / 3.14159265, 0.002, 0.998);
          // Cool-neutral rainy Jiangnan grading: strip golden sunset warmth from sky panorama so clouds match rainy Suzhou roofs!
          vec3 rawSky = texture2D(uSkyMap, vec2(u, v)).rgb;
          float rawSkyLum = dot(rawSky, vec3(0.299, 0.587, 0.114));
          col = mix(rawSky, vec3(rawSkyLum), 0.38) * vec3(1.03, 1.06, 1.07);

          // Whisper-soft cool-pearl misty cloud break above the 7-tier Pagoda (NO warm sunset glare!)
          float azBreak = az + 0.26;
          float breakGlow = exp(-pow(azBreak * 2.05, 2.0)) * smoothstep(0.05, 0.20, elev) * (1.0 - smoothstep(0.32, 0.54, elev));
          col = mix(col, max(col * vec3(1.05, 1.06, 1.05), vec3(0.92, 0.94, 0.93)), breakGlow * 0.24);

          float cornerPress = smoothstep(0.30, 0.85, abs(az - 0.06)) * smoothstep(0.06, 0.34, elev);
          col *= mix(1.0, 0.88, cornerPress);
        } else {
          float elev = clamp(dir.y, 0.0, 1.0);
          col = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, elev));
        }

        // Smooth bottom horizon dissolve into unified rainy fog color
        float horizonFade = 1.0 - smoothstep(-0.02, 0.065, dir.y);
        col = mix(col, uFogColor, horizonFade * 0.86);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 2. Baked-AO Painterly Suzhou Architecture Material (for props, railings & exhibit frames)
 */
export function createJiangnanBakedMaterial({
  map = null,
  baseColor = "#ffffff",
  uvScale = 1.0,
  wetnessStrength = 0.36,
  mossTint = "#3d4c41",
  aoStrength = 0.85,
  aoFloor = 0.48,
  fogStart = 20.0,
  fogEnd = 305.0,
  fogDensityMul = 1.0,
  fogMax = 1.0,
  isInstanced = false,
  worldTriplanar = false,
  side = THREE.FrontSide
}) {
  const defines = {};
  if (isInstanced) defines.USE_INSTANCE_SEED = "";
  if (worldTriplanar) defines.USE_WORLD_TRIPLANAR = "";
  return new THREE.ShaderMaterial({
    side,
    uniforms: {
      uMap: { value: map },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uBaseColor: { value: new THREE.Color(baseColor) },
      uUvScale: { value: uvScale },
      uWetness: { value: wetnessStrength },
      uMossTint: { value: new THREE.Color(mossTint) },
      uAoStrength: { value: aoStrength },
      uAoFloor: { value: aoFloor },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uFogStart: { value: fogStart },
      uFogEnd: { value: fogEnd },
      uFogDensityMul: { value: fogDensityMul },
      uFogMax: { value: fogMax }
    },
    defines,
    vertexShader: /* glsl */ `
      #ifdef USE_INSTANCE_SEED
        attribute float aInstanceSeed;
      #endif
      attribute vec3 color;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vVertColor;
      varying float vSeed;

      void main() {
        vUv = uv;
        vVertColor = color;
        #ifdef USE_INSTANCE_SEED
          vSeed = aInstanceSeed;
        #else
          vSeed = 0.5;
        #endif

        vec4 localPos = vec4(position, 1.0);
        vec3 localNormal = normal;

        #ifdef USE_INSTANCING
          vec4 wp = modelMatrix * instanceMatrix * localPos;
          mat3 nMat = mat3(modelMatrix) * mat3(instanceMatrix);
          vWorldNormal = normalize(nMat * localNormal);
        #else
          vec4 wp = modelMatrix * localPos;
          vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
        #endif

        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uBaseColor;
      uniform float uUvScale;
      uniform float uWetness;
      uniform vec3 uMossTint;
      uniform float uAoStrength;
      uniform float uAoFloor;
      uniform vec3 uFogColor;
      uniform float uFogStart;
      uniform float uFogEnd;
      uniform float uFogDensityMul;
      uniform float uFogMax;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vVertColor;
      varying float vSeed;

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        vec3 n = normalize(vWorldNormal);
        #ifdef USE_WORLD_TRIPLANAR
          vec3 an = abs(n);
          vec2 rawUv = an.y > 0.48 ? vWorldPos.xz : (an.x > an.z ? vWorldPos.zy : vWorldPos.xy);
          vec2 suv = rawUv * uUvScale + vec2(vSeed * 0.43, vSeed * 0.27);
        #else
          vec2 suv = vUv * uUvScale + vec2(vSeed * 0.43, vSeed * 0.27);
        #endif
        vec3 tex = uHasMap > 0.5 ? texture2D(uMap, suv).rgb : vec3(1.0);

        float macroW = vnoise(vWorldPos.xz * 0.13 + vec2(vWorldPos.y * 0.12));
        float midW = vnoise(vWorldPos.xz * 0.41 + vec2(vWorldPos.y * 0.35 + 4.7));
        float organicTone = mix(0.82, 1.12, macroW * 0.62 + midW * 0.38);

        float toneShift = mix(0.90, 1.08, vSeed) * organicTone;
        vec3 albedo = uBaseColor * tex * toneShift;

        // Cool overcast rainy skylight (zero warm yellow cast!)
        float skyFactor = n.y * 0.5 + 0.5;
        // Overcast rainy lighting: cool cyan-grey sky hemisphere + soft weak directional key + deep underside drop
        vec3 hemiLight = mix(vec3(0.42, 0.48, 0.49), vec3(0.92, 0.98, 1.01), skyFactor);
        float keyDir = max(0.0, dot(n, normalize(vec3(-0.48, 0.76, 0.44))));
        float rimWet = pow(1.0 - max(0.0, dot(n, normalize(cameraPosition - vWorldPos))), 2.6) * 0.14 * max(0.0, n.y);
        vec3 lighting = hemiLight * 0.78 + vec3(0.90, 0.95, 0.97) * keyDir * 0.32 + vec3(rimWet);

        float rawAo = clamp(vVertColor.r, 0.0, 1.0);
        float bakedAo = mix(1.0, mix(uAoFloor, 1.02, rawAo), uAoStrength);

        float patchNoise = vnoise(vWorldPos.xz * 0.38 + vec2(vWorldPos.y * 0.85));
        float dampBand = (1.0 - smoothstep(-0.1, 1.45 + patchNoise * 0.45, vWorldPos.y)) * uWetness;
        albedo = mix(albedo, albedo * 0.64 + uMossTint * 0.07, dampBand);

        vec3 col = albedo * lighting * bakedAo;

        float fogAmt = min(computeJiangnanHeightFog(vWorldPos, cameraPosition, uFogDensityMul), uFogMax);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.24);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 3. Chinese Ink-Wash Transparent Foliage Alpha Card Material (水墨松枝/竹丛/垂柳/远林卡片)
 */
export function createInkFoliageCardMaterial({
  map,
  tint = "#5b6e56",
  swayAmp = 0.15,
  fogStart = 20.0,
  fogEnd = 280.0
}) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: true,
    uniforms: {
      uMap: { value: map },
      uTime: { value: 0 },
      uTint: { value: new THREE.Color(tint) },
      uSwayAmp: { value: swayAmp },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uFogStart: { value: fogStart },
      uFogEnd: { value: fogEnd }
    },
    vertexShader: /* glsl */ `
      attribute float aInstanceSeed;
      uniform float uTime;
      uniform float uSwayAmp;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSeed;

      void main() {
        vUv = uv;
        vSeed = aInstanceSeed;

        vec3 localPos = position;
        float flex = pow(clamp(uv.y, 0.0, 1.0), 1.45);

        #ifdef USE_INSTANCING
          vec4 wpBase = modelMatrix * instanceMatrix * vec4(localPos, 1.0);
        #else
          vec4 wpBase = modelMatrix * vec4(localPos, 1.0);
        #endif

        float phase = uTime * 0.82 + wpBase.x * 0.19 + wpBase.z * 0.17 + vSeed * 6.2831;
        float gust = sin(phase) * 0.68 + sin(phase * 1.73 + 1.4) * 0.32;
        wpBase.x += gust * uSwayAmp * flex;
        wpBase.z += cos(phase * 0.82) * uSwayAmp * 0.55 * flex;

        vWorldPos = wpBase.xyz;
        gl_Position = projectionMatrix * viewMatrix * wpBase;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform vec3 uFogColor;
      uniform float uFogStart;
      uniform float uFogEnd;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSeed;

      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.24) discard;

        // Rain-fresh cool-jade Jiangnan foliage (slightly fresher than dark olive trees, zero neon glare!)
        float rawLum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        vec3 rainyTex = mix(tex.rgb, vec3(rawLum), 0.10);
        float tone = mix(0.86, 1.14, vSeed);
        vec3 col = rainyTex * uTint * tone * 1.06;
        col *= mix(0.70, 1.16, clamp(vUv.y, 0.0, 1.0));

        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.05);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.28);
        col = mix(col, uFogColor, fogAmt);

        float alpha = smoothstep(0.24, 0.58, tex.a);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 3B. Lush 100% Opaque Volumetric Tree Canopy Material (Layer 3 · 饱满实心江南古树/古松材质 · 零枯枝零透明开销)
 * - Strictly opaque (transparent: false, alphaTest: 0, FrontSide) -> guaranteed NEVER turns into bare sticks!
 * - Smooth local-Y radial crown AO (deep mossy underside -> soft overcast sunlit upper canopy)
 * - Gentle rain-breeze vertex sway + per-instance botanical color variation + unified Height-Aware Exponential Fog
 */
export function createLushTreeCanopyMaterial(
  srcMat,
  { crownMinY = 2.6, crownMaxY = 8.8, isPine = false, swayAmp = 0.085 } = {}
) {
  const mat = srcMat.clone();
  mat.side = THREE.FrontSide;
  mat.transparent = false;
  mat.alphaTest = 0.0;
  mat.vertexColors = false;
  mat.fog = false;
  mat.metalnessMap = null;
  mat.metalness = 0.0;
  mat.roughness = 0.92;
  mat.envMapIntensity = 0.36;

  if (mat.map) {
    mat.map.colorSpace = THREE.SRGBColorSpace;
    mat.map.wrapS = THREE.RepeatWrapping;
    mat.map.wrapT = THREE.RepeatWrapping;
    mat.map.anisotropy = 4;
    mat.map.needsUpdate = true;
  }

  const uTimeRef = { value: 0 };
  mat.userData.uTime = uTimeRef;
  mat.customProgramCacheKey = () => (isPine ? "lush-opaque-pine-v1" : "lush-opaque-broadleaf-v1");
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTreeTime = uTimeRef;
    shader.uniforms.uTreeFogColor = { value: JIANGNAN_PALETTE.fogColor };
    shader.uniforms.uCrownMinY = { value: crownMinY };
    shader.uniforms.uCrownMaxY = { value: crownMaxY };
    shader.uniforms.uSwayAmp = { value: swayAmp };
    shader.uniforms.uIsPine = { value: isPine ? 1.0 : 0.0 };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform float uTreeTime;
        uniform float uCrownMinY;
        uniform float uCrownMaxY;
        uniform float uSwayAmp;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        `
      )
      .replace(
        "#include <begin_vertex>",
        /* glsl */ `
        #include <begin_vertex>
        vCrownH = clamp((position.y - uCrownMinY) / max(0.5, uCrownMaxY - uCrownMinY), 0.0, 1.0);
        vec4 trWp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          trWp0 = instanceMatrix * trWp0;
        #endif
        trWp0 = modelMatrix * trWp0;
        float trPhase = uTreeTime * 0.92 + trWp0.x * 0.13 + trWp0.z * 0.11;
        float trSway = (sin(trPhase) * 0.65 + sin(trPhase * 1.7 + 1.2) * 0.35) * uSwayAmp * vCrownH;
        transformed.x += trSway;
        transformed.z += cos(trPhase * 0.8) * uSwayAmp * 0.55 * vCrownH;
        `
      )
      .replace(
        "#include <worldpos_vertex>",
        /* glsl */ `
        #include <worldpos_vertex>
        vec4 trWp = vec4(transformed, 1.0);
        mat3 trNMat = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          trWp = instanceMatrix * trWp;
          trNMat = trNMat * mat3(instanceMatrix);
        #endif
        trWp = modelMatrix * trWp;
        vTreeWorldPos = trWp.xyz;
        vTreeWorldNorm = normalize(trNMat * objectNormal);
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform vec3 uTreeFogColor;
        uniform float uIsPine;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        ${JIANGNAN_HEIGHT_FOG_GLSL}
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        // Lush radial crown AO + overcast top-light gradient (rich mossy underside -> soft sunlit damp leaves!)
        float trUp = clamp(vTreeWorldNorm.y * 0.5 + 0.5, 0.0, 1.0);
        float trCrownAo = mix(0.58, 1.16, vCrownH * 0.60 + trUp * 0.40);
        // Natural rainy Jiangnan botanical tones (crisp leaf texture, never flat dark charcoal!)
        float trLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        vec3 trMuted = mix(diffuseColor.rgb, vec3(trLum), 0.12);
        vec3 trTint = uIsPine > 0.5 ? vec3(0.90, 1.02, 0.90) : vec3(0.96, 1.06, 0.90);
        diffuseColor.rgb = trMuted * trTint * trCrownAo * 1.62;
        `
      )
      .replace(
        "#include <tonemapping_fragment>",
        /* glsl */ `
        // Unified height-aware aerial perspective (welds hillside & pagoda trees smoothly into Taihu mountain mist!)
        float trDistFromTown = length(vTreeWorldPos.xz - vec2(0.0, -30.0));
        float trHillBlend = smoothstep(135.0, 240.0, trDistFromTown);
        float trFogAmt = computeJiangnanHeightFog(vTreeWorldPos, cameraPosition, mix(1.0, 0.86, trHillBlend));
        float trOutLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(trOutLum), trFogAmt * 0.28);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uTreeFogColor, trFogAmt);
        #include <tonemapping_fragment>
        `
      );
  };

  mat.needsUpdate = true;
  return mat;
}

/**
 * 3C. Real 3D Hunyuan Tree Material (江南香樟 / 江南垂柳 · 自动底座裁剪 + 顶亮底暗 0.78->1.12 + 统一高度雾)
 * - NO dark color tint multiplying black (keeps albedo near #ffffff!)
 * - Plan B Shader Base-Clip: discards stray wide/tilted floor skirts below uBaseCutY outside uTrunkRadius
 * - Soft top-bright / bottom-dark vertical gradient (0.78 -> 1.12) + gentle breeze sway + unified computeJiangnanHeightFog
 */
export function createHunyuanTreeMaterial(
  srcMat,
  {
    boxMinY = 0.0,
    boxHeight = 9.0,
    trunkCenterXZ = [0.0, 0.0],
    baseCutFrac = 0.068,
    trunkRadius = 0.85,
    swayAmp = 0.09,
    cacheKey = "hy-real-tree-v1"
  } = {}
) {
  const mat = srcMat.clone();
  mat.side = THREE.DoubleSide;
  mat.transparent = false;
  mat.alphaTest = 0.0;
  mat.vertexColors = false;
  mat.fog = false;
  mat.metalnessMap = null;
  mat.metalness = 0.0;
  mat.roughness = 0.88;
  mat.envMapIntensity = 0.48;
  if (mat.color) mat.color.set("#ffffff");

  if (mat.map) {
    mat.map.colorSpace = THREE.SRGBColorSpace;
    mat.map.anisotropy = 4;
    mat.map.needsUpdate = true;
  }

  const uTimeRef = { value: 0 };
  mat.userData.uTime = uTimeRef;
  mat.customProgramCacheKey = () => cacheKey;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTreeTime = uTimeRef;
    shader.uniforms.uTreeFogColor = { value: JIANGNAN_PALETTE.fogColor };
    shader.uniforms.uBoxMinY = { value: boxMinY };
    shader.uniforms.uBoxHeight = { value: Math.max(0.5, boxHeight) };
    shader.uniforms.uBaseCutY = { value: boxMinY + boxHeight * baseCutFrac };
    shader.uniforms.uTrunkCenterXZ = { value: new THREE.Vector2(trunkCenterXZ[0], trunkCenterXZ[1]) };
    shader.uniforms.uTrunkRadius = { value: trunkRadius };
    shader.uniforms.uSwayAmp = { value: swayAmp };

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform float uTreeTime;
        uniform float uBoxMinY;
        uniform float uBoxHeight;
        uniform float uSwayAmp;
        varying vec3 vTreeLocalPos;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        `
      )
      .replace(
        "#include <begin_vertex>",
        /* glsl */ `
        #include <begin_vertex>
        vTreeLocalPos = position;
        vCrownH = clamp((position.y - uBoxMinY) / uBoxHeight, 0.0, 1.0);
        vec4 trWp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          trWp0 = instanceMatrix * trWp0;
        #endif
        trWp0 = modelMatrix * trWp0;
        float trFlex = smoothstep(0.18, 1.0, vCrownH);
        float trPhase = uTreeTime * 0.95 + trWp0.x * 0.14 + trWp0.z * 0.12;
        float trSway = (sin(trPhase) * 0.65 + sin(trPhase * 1.65 + 1.3) * 0.35) * uSwayAmp * trFlex;
        transformed.x += trSway;
        transformed.z += cos(trPhase * 0.82) * uSwayAmp * 0.55 * trFlex;
        `
      )
      .replace(
        "#include <worldpos_vertex>",
        /* glsl */ `
        #include <worldpos_vertex>
        vec4 trWp = vec4(transformed, 1.0);
        mat3 trNMat = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          trWp = instanceMatrix * trWp;
          trNMat = trNMat * mat3(instanceMatrix);
        #endif
        trWp = modelMatrix * trWp;
        vTreeWorldPos = trWp.xyz;
        vTreeWorldNorm = normalize(trNMat * objectNormal);
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform vec3 uTreeFogColor;
        uniform float uBaseCutY;
        uniform vec2 uTrunkCenterXZ;
        uniform float uTrunkRadius;
        varying vec3 vTreeLocalPos;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        ${JIANGNAN_HEIGHT_FOG_GLSL}
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        // Plan B: Cleanly clip any wide/flared pedestal skirt below uBaseCutY outside the main trunk cylinder!
        if (vTreeLocalPos.y < uBaseCutY && length(vTreeLocalPos.xz - uTrunkCenterXZ) > uTrunkRadius) {
          discard;
        }
        #include <map_fragment>
        // Wet dark-olive Jiangnan foliage (-20% brightness, -20% saturation -> harmonizes with rain-soaked roof tiles!)
        float trVertGrad = mix(0.76, 1.12, smoothstep(0.05, 0.92, vCrownH));
        float trUpLit = mix(0.90, 1.06, clamp(vTreeWorldNorm.y * 0.5 + 0.5, 0.0, 1.0));
        float trSrcLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        vec3 trRainyBase = mix(diffuseColor.rgb, vec3(trSrcLum), 0.38) * vec3(0.58, 0.66, 0.60);
        diffuseColor.rgb = min(vec3(1.0), trRainyBase * trVertGrad * trUpLit);
        `
      )
      .replace(
        "#include <tonemapping_fragment>",
        /* glsl */ `
        float trFogAmt = computeJiangnanHeightFog(vTreeWorldPos, cameraPosition, 0.88);
        float trOutLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(trOutLum), trFogAmt * 0.22);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uTreeFogColor, trFogAmt);
        #include <tonemapping_fragment>
        `
      );
  };

  mat.needsUpdate = true;
  return mat;
}

/**
 * 4. Blender-Baked Eroded Taihu Basin Terrain Shader (Layer 2 · 高度图 + 烘焙水蚀法线图 + 深墨绿三层水墨阶梯)
 * - GPU vertex displacement from 512x512 non-linear precision heightmap (0ms CPU stall, exact match to basinMeta.json!)
 * - Crisp 1024x1024 baked erosion + canopy normal map eliminates ALL "Play-Doh waves" & bowl-wall seams!
 * - Deepened 3-tier Jiangnan ink-wash mountain staircase (ZERO plaster / snowy-mountain wash!):
 *     Near hills -> wet deep ink-green / dark pine | Mid hills -> cool cyan-slate grey | Far peaks -> pale Xuan grey-blue!
 */
export function createTaihuBasinTerrainMaterial({
  heightMap,
  normalMap,
  canopyMap,
  forestDetailMap = null,
  centerX = 0.0,
  centerZ = -30.0,
  terrainSize = 960.0,
  hMin = -2.0,
  hMax = 104.0,
  heightPow = 0.72
}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uHeightMap: { value: heightMap },
      uNormalMap: { value: normalMap },
      uCanopyMap: { value: canopyMap },
      uForestDetailMap: { value: forestDetailMap },
      uHasDetailMap: { value: forestDetailMap ? 1.0 : 0.0 },
      uCenterXZ: { value: new THREE.Vector2(centerX, centerZ) },
      uTerrainSize: { value: terrainSize },
      uHMin: { value: hMin },
      uHMax: { value: hMax },
      uHeightPow: { value: heightPow },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uCloudColor: { value: JIANGNAN_PALETTE.mistColor }
    },
    vertexShader: /* glsl */ `
      uniform sampler2D uHeightMap;
      uniform float uHMin;
      uniform float uHMax;
      uniform float uHeightPow;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vHeight;
      varying float vFlow;
      varying float vAo;

      void main() {
        vUv = uv;
        vec4 hData = texture2D(uHeightMap, uv);
        float h = uHMin + pow(clamp(hData.r, 0.0, 1.0), 1.0 / uHeightPow) * (uHMax - uHMin);
        vHeight = h;
        vFlow = hData.g;
        vAo = hData.b;

        vec3 displaced = vec3(position.x, h, position.z);
        vec4 wp = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uNormalMap;
      uniform sampler2D uCanopyMap;
      uniform sampler2D uForestDetailMap;
      uniform float uHasDetailMap;
      uniform vec2 uCenterXZ;
      uniform vec3 uFogColor;
      uniform vec3 uCloudColor;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vHeight;
      varying float vFlow;
      varying float vAo;

      ${JIANGNAN_HEIGHT_FOG_GLSL}

      float tbHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float tbNoise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(tbHash(i), tbHash(i + vec2(1.0, 0.0)), f.x),
          mix(tbHash(i + vec2(0.0, 1.0)), tbHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        // Discard flat depressed interior slab safely beneath the town & paddies (saves mobile fill-rate!)
        if (vHeight < -0.45) discard;

        // 1. Baked 1024x1024 erosion + canopy world-space normal (crisp gullies, ridge creases, ZERO rubber look!)
        vec3 n = normalize(texture2D(uNormalMap, vUv).rgb * 2.0 - 1.0);

        // 2. Baked 1024x1024 forested mountain canopy -> muted damp ink-pine & cool cyan-slate matching rainy overcast sky!
        vec3 rawCanopy = texture2D(uCanopyMap, vUv).rgb;
        float rawLum = dot(rawCanopy, vec3(0.299, 0.587, 0.114));
        vec3 desatCanopy = mix(rawCanopy, vec3(rawLum), 0.56);
        float radFromTown = length(vWorldPos.xz - uCenterXZ);

        // Three distance bands for authentic Guo-hua 3-tier rainy mountain staircase:
        //   Near (r < 245m): deep muted wet ink-moss pine (沉稳湿墨青松，去翠绿感)
        //   Mid  (245..345m): cool humid cyan-slate grey
        //   Far  (345..475m): smoky misty slate-grey dissolving seamlessly into rainy sky
        float tMid = smoothstep(215.0, 325.0, radFromTown);
        float tFar = smoothstep(325.0, 455.0, radFromTown);

        vec3 deepNearTint = vec3(0.31, 0.355, 0.35);
        vec3 deepMidTint  = vec3(0.34, 0.39, 0.42);
        vec3 farTint      = vec3(0.50, 0.54, 0.57);
        vec3 tierTint = mix(mix(deepNearTint, deepMidTint, tMid), farTint, tFar);
        vec3 albedo = desatCanopy * tierTint;

        // 3. High-frequency dense forest canopy stipple (3x detail frequency + muted crown tips vs dark tree-base cavities -> ZERO smooth velvet!)
        float detailW = 1.0 - smoothstep(225.0, 415.0, radFromTown);
        if (uHasDetailMap > 0.5) {
          vec3 dTexA = texture2D(uForestDetailMap, vWorldPos.xz * 0.072).rgb;
          vec3 dTexB = texture2D(uForestDetailMap, vWorldPos.xz * 0.0255 + vec2(0.37, 0.71)).rgb;
          float dLumA = dot(dTexA, vec3(0.299, 0.587, 0.114));
          float dLumB = dot(dTexB, vec3(0.299, 0.587, 0.114));
          float clumpMod = mix(0.54, 1.30, smoothstep(0.08, 0.62, dLumA * 0.64 + dLumB * 0.36));
          albedo *= mix(1.0, clumpMod, detailW * 0.88);
        }
        // Fine tree-crown dotty micro-granularity (restrained damp pine-grey tips vs deep shadowed inter-canopy crevices!)
        float crownMed = tbNoise(vWorldPos.xz * 0.26 + vec2(3.1, 7.4));
        float crownFine = tbNoise(vWorldPos.xz * 0.64 + vec2(11.7, 2.3));
        float canopyDot = crownMed * 0.56 + crownFine * 0.44;
        float crownTip = smoothstep(0.58, 0.88, canopyDot);
        float crownCavity = 1.0 - smoothstep(0.14, 0.46, canopyDot);
        float microShade = (1.0 + crownTip * 0.22 - crownCavity * 0.38);
        albedo *= mix(1.0, microShade, detailW * 0.86);
        albedo += vec3(0.011, 0.014, 0.012) * crownTip * detailW * (1.0 - tFar);

        // 4. Damp overcast directional relief (restrained matte highlights, deep shadowed erosion ravines!)
        vec3 lightDir = normalize(vec3(-0.44, 0.68, 0.56));
        float ndl = dot(n, lightDir) * 0.5 + 0.5;
        vec3 hemi = mix(vec3(0.34, 0.39, 0.40), vec3(0.75, 0.78, 0.77), clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
        float relief = mix(0.58, 1.08, smoothstep(0.16, 0.90, ndl));
        float gullyShade = mix(1.0, 0.62, clamp(vFlow * 0.92, 0.0, 1.0));
        float aoShade = mix(0.56, 1.04, clamp(vAo, 0.0, 1.0));

        vec3 col = albedo * hemi * relief * gullyShade * aoShade;

        // Smoothly melt low foothill elevations (y < 4.8m) into the exact deepened wet moss-slate paddy tone (ZERO circular hard edge!)
        float seamWave = (tbNoise(vWorldPos.xz * 0.022) - 0.5) * 2.4 + (tbNoise(vWorldPos.xz * 0.068) - 0.5) * 0.9;
        float skirtBlend = 1.0 - smoothstep(0.35, 5.2, vHeight + seamWave);
        vec3 paddyGreyGreen = vec3(0.095, 0.112, 0.105);
        col = mix(col, paddyGreyGreen, skirtBlend * 0.88);

        // 5. Crisp 3-Tier Aerial Perspective + Static Low-Cost Foothill Seam Mist (zero per-frame terrain noise stall!)
        float camHigh = smoothstep(22.0, 56.0, cameraPosition.y);
        float mistNoise = tbNoise(vWorldPos.xz * 0.016 + vec2(2.3, 5.1));
        // Soft ink-wash seam mist specifically softening the foothill-to-paddy boundary (retains ~45% in aerial!)
        float seamBand = exp(-pow((vHeight - 3.2) / 5.4, 2.0)) * smoothstep(105.0, 185.0, radFromTown)
                       * (0.55 + 0.45 * mistNoise) * mix(0.46, 0.34, camHigh);
        // Deep mountain valley mist pockets (also keeps ~45% visibility in aerial view so mountains stay mist-wrapped!)
        float valleyPocket = (1.0 - smoothstep(3.0, 24.0, vHeight)) * smoothstep(155.0, 285.0, radFromTown)
                           * (0.40 + 0.60 * vFlow) * mix(0.42, 0.24, camHigh);
        col = mix(col, uCloudColor * 0.94, clamp(max(seamBand, valleyPocket), 0.0, 0.46));

        // Tiered atmospheric mix: near hills stay cool deep ink-green; mid steps to cyan-slate;
        // farthest outer peaks eat gently into rainy sky mist so the far ridge silhouette NEVER looks pasted on!
        float tierFog = tMid * mix(0.36, 0.24, camHigh) + tFar * mix(0.52, 0.32, camHigh);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 0.44);
        float ridgeClarity = 1.0 - smoothstep(16.0, 68.0, vHeight) * 0.12 * (1.0 - tFar);
        float farPeakSoften = smoothstep(0.22, 0.92, tFar) * smoothstep(16.0, 64.0, vHeight) * mix(0.26, 0.12, camHigh);
        float aerialAmt = clamp(max(hFog, tierFog) * ridgeClarity + farPeakSoften, 0.0, 0.91);

        vec3 midSlateCol = vec3(0.30, 0.37, 0.39);
        vec3 farXuanCol  = mix(vec3(0.46, 0.52, 0.53), uFogColor * 0.86, 0.55);
        vec3 atmTarget = mix(midSlateCol, farXuanCol, smoothstep(0.16, 0.74, tFar));

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), aerialAmt * 0.24);
        col = mix(col, atmTarget, aerialAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 5C. Photorealistic 4-in-1 Mountain Cloud Atlas Wisp Material (Layer 4 · 真实絮状云团图集 · 1 Draw Call)
 * - Samples 2x2 RGBA cloud_wisps_atlas.webp (0: waist ribbon, 1: puffy cluster, 2: gossamer veil, 3: valley sea of clouds)
 * - Upright cylindrical billboarding + slow organic horizontal drift + smooth auto-fade on high aerial overview!
 */
export function createCloudAtlasWispMaterial(atlasMap) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uAtlasMap: { value: atlasMap },
      uTint: { value: new THREE.Color("#f7f7f2") },
      uShadowTint: { value: new THREE.Color("#bcc6c4") }
    },
    vertexShader: /* glsl */ `
      attribute float aTileIdx;
      attribute float aSeed;
      attribute float aOpacity;
      attribute vec2 aSize;

      uniform float uTime;

      varying vec2 vLocalUv;
      varying float vTileIdx;
      varying float vSeed;
      varying float vOpacity;
      varying float vLoopFade;
      varying float vCamDist;

      void main() {
        vLocalUv = uv;
        vTileIdx = aTileIdx;
        vSeed = aSeed;
        vOpacity = aOpacity;

        // Unified Left -> Right gentle breeze (0.36..0.48 m/s) with smooth fade-in / fade-out wrap cycle (zero jump!)
        vec3 center = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float driftSpan = 54.0;
        float driftSpeed = mix(0.36, 0.48, fract(aSeed * 3.17));
        float cycle = fract(aSeed + (uTime * driftSpeed) / driftSpan);
        center.x += (cycle - 0.5) * driftSpan;
        // Subtle diagonal valley thermal lift as clouds glide left -> right
        center.y += (cycle - 0.5) * 4.4;
        vLoopFade = smoothstep(0.0, 0.22, cycle) * smoothstep(1.0, 0.78, cycle);

        // Upright cylindrical billboard facing camera smoothly in XZ (never slices flat when orbiting!)
        vec2 toCamXZ = cameraPosition.xz - center.xz;
        float lenXZ = max(0.001, length(toCamXZ));
        vec3 fwd = vec3(toCamXZ.x / lenXZ, 0.0, toCamXZ.y / lenXZ);
        vec3 right = vec3(fwd.z, 0.0, -fwd.x);
        vec3 up = vec3(0.0, 1.0, 0.0);

        vec3 wp = center + right * (position.x * aSize.x) + up * (position.y * aSize.y);
        vCamDist = distance(cameraPosition, wp);

        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uAtlasMap;
      uniform vec3 uTint;
      uniform vec3 uShadowTint;

      varying vec2 vLocalUv;
      varying float vTileIdx;
      varying float vSeed;
      varying float vOpacity;
      varying float vLoopFade;
      varying float vCamDist;

      vec4 sampleCloudQuad(float idx, vec2 luv) {
        float q = floor(mod(idx + 0.5, 4.0));
        float colIdx = mod(q, 2.0);
        float rowIdx = floor(q * 0.5);
        float pad = 0.012;
        vec2 cUv = clamp(luv, vec2(0.0), vec2(1.0));
        float u0 = colIdx * 0.5 + pad;
        float v0 = (1.0 - rowIdx) * 0.5 + pad;
        return texture2D(uAtlasMap, vec2(u0 + cUv.x * (0.5 - pad * 2.0), v0 + cUv.y * (0.5 - pad * 2.0)));
      }

      void main() {
        // Gentle, wide vertical & horizontal card feathering: preserves lush fluffy cloud volume in center while melting top/bottom softly!
        float vFeather = smoothstep(0.0, 0.25, vLocalUv.y) * smoothstep(1.0, 0.68, vLocalUv.y);
        float hFeather = smoothstep(0.0, 0.16, vLocalUv.x) * smoothstep(1.0, 0.84, vLocalUv.x);
        // Keep loop fade gentle so hero clouds stay richly visible across 84% of their glide cycle
        float loopW = smoothstep(0.0, 0.12, vLoopFade);
        float cardMask = vFeather * hFeather * mix(0.25, 1.0, loopW);
        if (cardMask < 0.015) discard;

        // Dual-phase seamless Left -> Right cross-dissolve (wA + wB stays in 1.0..1.414 -> NEVER dims clouds!)
        //   Main body drifts left -> right at 0.018; fine rising wisp layer at 0.032 with gentle upward lift 0.006!
        float uA = fract(vLocalUv.x - uTime * 0.018 + vSeed);
        float uB = fract(uA + 0.5);
        float wA = sin(uA * 3.14159265);
        float wB = sin(uB * 3.14159265);
        vec4 texA = sampleCloudQuad(vTileIdx, vec2(uA, vLocalUv.y));
        vec4 texB = sampleCloudQuad(vTileIdx + 1.0, vec2(uB, clamp(vLocalUv.y - 0.04, 0.0, 1.0)));

        // Normalize dual-phase alpha so billowing density stays full, plush & sculptural (zero over-multiplication loss!)
        float wSum = max(wA + wB, 0.001);
        float rawAlpha = (texA.a * wA + texB.a * wB) / wSum;
        vec3 baseTexRgb = (texA.rgb * wA + texB.rgb * wB) / wSum;

        // Translucent silky Jiangnan water-vapor wisps (reduced opacity -28% so dark green hills always peek softly through!)
        float puff = pow(smoothstep(0.02, 0.86, rawAlpha), 1.18);
        if (puff < 0.022) discard;

        // Keep 32% soft localized valley mist in high aerial overview without blocking town!
        float aerialFade = mix(1.0, 0.32, smoothstep(26.0, 62.0, cameraPosition.y));
        float nearFade = smoothstep(26.0, 66.0, vCamDist);
        float alpha = clamp(puff * cardMask * vOpacity * 0.70 * aerialFade * nearFade, 0.0, 0.48);
        if (alpha < 0.015) discard;

        // Crisp luminous milky-white cloud crests vs cool humid mist-grey underside shadow (true 3D fluffy volume!)
        float verticalShade = smoothstep(0.14, 0.82, vLocalUv.y) * 0.68 + puff * 0.32;
        vec3 cloudCol = mix(uShadowTint, uTint, clamp(verticalShade, 0.0, 1.0)) * mix(0.88, 1.08, dot(baseTexRgb, vec3(0.299, 0.587, 0.114)));
        gl_FragColor = vec4(cloudCol, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 4. Legacy Ring Mountain Shader (retained for backwards compatibility)
 */
export function createTaihuHillMaterial({
  vegColor = "#33423d",
  rockColor = "#485654",
  crestColor = "#5c6a6a",
  rockStrength = 0.48,
  footMinY = 1.5,
  footMaxY = 10.5,
  waistMinY = 7.0,
  waistMaxY = 18.5,
  wispOpacity = 0.32,
  wispSpeed = 0.007,
  layerFade = 0.08,
  brushScale = 0.042,
  forestMap = null
}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uVegColor: { value: new THREE.Color(vegColor) },
      uRockColor: { value: new THREE.Color(rockColor) },
      uCrestColor: { value: new THREE.Color(crestColor) },
      uRockStrength: { value: rockStrength },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uCloudColor: { value: JIANGNAN_PALETTE.mistColor },
      uFogDensity: { value: JIANGNAN_FOG_DENSITY },
      uFootMinY: { value: footMinY },
      uFootMaxY: { value: footMaxY },
      uWaistMinY: { value: waistMinY },
      uWaistMaxY: { value: waistMaxY },
      uWispOpacity: { value: wispOpacity },
      uWispSpeed: { value: wispSpeed },
      uLayerFade: { value: layerFade },
      uBrushScale: { value: brushScale },
      uForestMap: { value: forestMap },
      uHasForestMap: { value: forestMap ? 1.0 : 0.0 }
    },
    vertexShader: /* glsl */ `
      attribute vec3 color;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTerrainData;

      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vTerrainData = color;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uVegColor;
      uniform vec3 uRockColor;
      uniform vec3 uCrestColor;
      uniform float uRockStrength;
      uniform vec3 uFogColor;
      uniform vec3 uCloudColor;
      uniform float uFogDensity;
      uniform float uFootMinY;
      uniform float uFootMaxY;
      uniform float uWaistMinY;
      uniform float uWaistMaxY;
      uniform float uWispOpacity;
      uniform float uWispSpeed;
      uniform float uLayerFade;
      uniform float uBrushScale;
      uniform sampler2D uForestMap;
      uniform float uHasForestMap;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vTerrainData;

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm2(vec2 p) {
        return vnoise(p) * 0.67 + vnoise(p * 2.04 + vec2(17.3, 9.1)) * 0.33;
      }
      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        vec3 n = normalize(vWorldNormal);
        float heightNorm = clamp(vTerrainData.r, 0.0, 1.0);
        float gullyFold = clamp(vTerrainData.g, 0.0, 1.0);
        float ridgeAo = clamp(vTerrainData.b, 0.52, 1.0);

        // 1. Pure isotropic domain-warped forested mountain texture (ZERO diagonal parallel stripes!)
        vec2 wXZ = vWorldPos.xz;
        vec2 warp = vec2(
          fbm2(wXZ * 0.014 + vec2(1.7, 9.2)),
          fbm2(wXZ * 0.014 + vec2(8.3, 2.8))
        ) - 0.5;
        vec2 qXZ = wXZ + warp * 28.0;
        float ravineMacro = fbm2(qXZ * 0.024 + vec2(3.1, 6.4));
        float ridgeSpur = 1.0 - abs(fbm2(qXZ * 0.036 + vec2(11.4, 4.9)) * 2.0 - 1.0);
        float canopyGrove = fbm2(qXZ * 0.068 + vec2(3.7, vWorldPos.y * 0.024));
        float canopyCrown = vnoise(wXZ * 0.19 + warp * 4.5);
        float canopyDetail = vnoise(qXZ * 0.38 + vec2(1.9, 5.3));
        float forestGrain = canopyGrove * 0.44 + canopyCrown * 0.34 + canopyDetail * 0.22;
        float clumpContrast = smoothstep(0.18, 0.84, forestGrain);

        float steepness = 1.0 - clamp(n.y, 0.0, 1.0);
        float exposedRock = smoothstep(0.28, 0.62, steepness * 1.35 + (ridgeSpur - 0.50) * 0.42)
                          * smoothstep(0.20, 0.72, heightNorm) * uRockStrength;

        // Continuous mossy pine-olive groves (soft natural tonal shifts, no dark floating smudge islands)
        vec3 darkPine = uVegColor * vec3(0.70, 0.78, 0.70);
        vec3 lushSlope = uVegColor * vec3(1.14, 1.24, 1.04);
        vec3 warmBamboo = uVegColor * vec3(1.26, 1.28, 1.00);
        vec3 baseVeg = mix(darkPine, lushSlope, clumpContrast);
        baseVeg = mix(baseVeg, warmBamboo, smoothstep(0.55, 0.90, canopyGrove) * 0.28);
        vec3 rockTone = mix(uRockColor * 0.82, uCrestColor * 1.08, ridgeSpur);
        vec3 col = mix(baseVeg, rockTone, clamp(exposedRock, 0.0, 0.58));

        // 2. Soft overcast directional relief + gentle continuous ravine modulation
        float sunDot = dot(n, normalize(vec3(-0.55, 0.68, 0.46)));
        float reliefShade = mix(0.68, 1.16, clamp(sunDot * 0.5 + 0.5, 0.0, 1.0));
        float ravineShade = mix(0.74, 1.10, smoothstep(0.18, 0.82, ravineMacro * 0.62 + ridgeSpur * 0.38));
        float gullyShadow = mix(0.76, 1.05, 1.0 - gullyFold * 0.62);
        float canopyShadow = mix(0.88, 1.10, canopyDetail * 0.55 + canopyCrown * 0.45);
        // Isotropic domain-warped misty forest slope detail texture (rich velvety tree-crown grain, 0 diagonal streaks!)
        if (uHasForestMap > 0.5) {
          vec3 slopeTex = texture2D(uForestMap, qXZ * 0.0185 + vec2(0.0, vWorldPos.y * 0.008)).rgb;
          float slopeLum = dot(slopeTex, vec3(0.299, 0.587, 0.114));
          col *= mix(0.84, 1.16, smoothstep(0.10, 0.70, slopeLum));
        }
        col *= reliefShade * ravineShade * gullyShadow * canopyShadow * mix(0.76, 1.06, ridgeAo);

        // 3. Organic undulated valley mist pockets (no flat white horizontal curtain, zero aerial donut ring)
        float camHigh = smoothstep(22.0, 56.0, cameraPosition.y);
        vec2 mistXZ = wXZ * 0.0082 + vec2(-uTime * uWispSpeed * 1.4, uTime * uWispSpeed * 0.45);
        float mistMacro = fbm2(mistXZ + warp * 0.85);
        float mistPuff = smoothstep(0.32, 0.84, fbm2(mistXZ * 2.0 + vec2(4.3, 7.1)));
        float yOffset = (mistMacro - 0.5) * 18.0; // tall organic swells breaking the straight horizontal line
        float footMistBand = 1.0 - smoothstep(uFootMinY - 1.5, uFootMaxY + 7.0, vWorldPos.y + yOffset);
        float pocketMask = smoothstep(0.30, 0.82, mistMacro * 0.6 + mistPuff * 0.4);
        float valleyMist = footMistBand * pocketMask * uWispOpacity * 0.96 * (1.0 - camHigh * 0.84);
        col = mix(col, uCloudColor, clamp(valleyMist, 0.0, 0.50));

        // 4. Ink-wash depth layering ("远山淡、中景透、前景实")
        float ridgeInkStroke = smoothstep(0.60, 0.96, heightNorm) * (1.0 - uLayerFade * 1.15);
        col = mix(col, col * vec3(0.76, 0.80, 0.78), clamp(ridgeInkStroke * 0.36, 0.0, 0.34));

        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 0.76);
        float upperClarity = 1.0 - smoothstep(0.30, 0.95, heightNorm) * 0.28;
        float aerialAmt = clamp(max(hFog * upperClarity, uLayerFade * (1.0 - camHigh * 0.38)), 0.0, 0.85);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), aerialAmt * 0.22);
        col = mix(col, uFogColor, aerialAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 4A. Feathered Forest Ridge Canopy Silhouette Band Material (毛边林木山脊剪影环带)
 * Hugs the exact 3D mountain ridge crest to eliminate smooth bald low-poly curves!
 */
export function createRidgeCanopyMaterial({
  map,
  tint = "#3b4c45",
  layerFade = 0.12
}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uMap: { value: map },
      uTint: { value: new THREE.Color(tint) },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uLayerFade: { value: layerFade }
    },
    vertexShader: /* glsl */ `
      #ifdef USE_INSTANCING
        attribute float aLayerFade;
        attribute float aSeed;
      #endif
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLayerFade;
      varying float vSeed;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vLayerFade = aLayerFade;
          vSeed = aSeed;
        #else
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vLayerFade = 0.12;
          vSeed = 0.5;
        #endif
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform vec3 uFogColor;
      uniform float uLayerFade;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLayerFade;
      varying float vSeed;

      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.12) discard;
        // Soft bottom merge into mountain ridge silhouette (no dark floating islands!)
        float botFade = smoothstep(0.0, 0.30, vUv.y);
        float camHigh = smoothstep(22.0, 56.0, cameraPosition.y);
        float alpha = smoothstep(0.12, 0.62, tex.a) * botFade * 0.72 * (1.0 - camHigh * 0.45);
        if (alpha < 0.02) discard;

        float lumTex = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        vec3 baseCol = mix(tex.rgb, vec3(lumTex), 0.36) * uTint * mix(1.16, 1.44, vSeed);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 0.78);
        float effFade = max(uLayerFade, vLayerFade);
        float aerialAmt = clamp(max(hFog, effFade * (1.0 - camHigh * 0.38)), 0.0, 0.88);
        vec3 col = mix(baseCol, uFogColor, aerialAmt);

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 4B. Museum-Grade Antique Silk & Xuan-Paper Exhibit Shader (古绢宣纸化 · 远隐近显 · 悬停微亮)
 */
export function createExhibitScreenMaterial(
  map,
  {
    side = THREE.FrontSide,
    softenAmount = 0.72,
    fogBoost = 1.15,
    shade = 0.62,
    desat = 0.36,
    paperTint = "#d8ceb8",
    opacity = 1.0,
    circularMask = false
  } = {}
) {
  return new THREE.ShaderMaterial({
    side,
    transparent: opacity < 0.99 || circularMask,
    depthWrite: opacity >= 0.99 && !circularMask,
    uniforms: {
      uMap: { value: map },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uFogDensity: { value: JIANGNAN_FOG_DENSITY },
      uSoftenAmount: { value: softenAmount },
      uFogBoost: { value: fogBoost },
      uShade: { value: shade },
      uDesat: { value: desat },
      uPaperTint: { value: new THREE.Color(paperTint) },
      uHover: { value: 0.0 },
      uOpacity: { value: opacity },
      uCircular: { value: circularMask ? 1.0 : 0.0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uSoftenAmount;
      uniform float uFogBoost;
      uniform float uShade;
      uniform float uDesat;
      uniform vec3 uPaperTint;
      uniform float uHover;
      uniform float uOpacity;
      uniform float uCircular;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float exHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float exNoise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(exHash(i), exHash(i + vec2(1.0, 0.0)), f.x),
          mix(exHash(i + vec2(0.0, 1.0)), exHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        float dist = distance(cameraPosition, vWorldPos);
        vec3 raw = texture2D(uMap, vUv).rgb;

        float weave = (sin(vUv.x * 210.0) * sin(vUv.y * 210.0)) * 0.022 + (exNoise(vUv * 18.0) - 0.5) * 0.075;
        vec2 centered = vUv * 2.0 - 1.0;
        float r2 = dot(centered, centered);
        float edgeVig = 1.0 - smoothstep(0.55, 1.38, r2) * 0.24;

        float alpha = uOpacity;
        if (uCircular > 0.5) {
          float cr = length(centered);
          if (cr > 0.99) discard;
          alpha *= (1.0 - smoothstep(0.86, 0.99, cr));
        }

        float closeReveal = 1.0 - smoothstep(14.0, 42.0, dist);
        float revealAmt = clamp(max(closeReveal, uHover), 0.0, 1.0);

        float lum = dot(raw, vec3(0.299, 0.587, 0.114));
        float effDesat = mix(uDesat + 0.18, uDesat * 0.42, revealAmt);
        vec3 silkCol = mix(raw, vec3(lum), clamp(effDesat, 0.0, 0.85));
        silkCol *= mix(uPaperTint, vec3(0.96, 0.94, 0.89), revealAmt * 0.65);
        silkCol = clamp(silkCol + vec3(weave), 0.0, 1.0);

        float litGain = mix(uShade, uShade + 0.08, closeReveal) * (1.0 + uHover * 0.26);
        float centerFalloff = 1.0 - smoothstep(0.0, 1.25, r2) * 0.28;
        vec3 col = silkCol * litGain * edgeVig;
        // Uniform always-on museum lightbox self-illumination across all distances + warm hover boost
        col += (silkCol * 0.11 + vec3(0.034, 0.027, 0.016)) * centerFalloff;
        col += (silkCol * 0.22 + vec3(0.15, 0.115, 0.064)) * uHover * centerFalloff;

        float farMask = smoothstep(42.0, 108.0, dist) * (1.0 - uHover * 0.65);
        float cLum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(cLum * 0.78 + 0.14), farMask * uSoftenAmount * 0.22);

        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, uFogBoost);
        float fogAmt = clamp(hFog + farMask * uSoftenAmount * 0.12, 0.0, 0.92);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 4C. Wind-Billowing Riverside Silk Banner Material (水畔高杆垂幡)
 */
export function createExhibitBannerMaterial(
  map,
  {
    phase = 0.0,
    swayAmp = 0.14,
    softenAmount = 0.50,
    fogBoost = 1.05,
    shade = 0.72,
    desat = 0.24,
    paperTint = "#ded6c3"
  } = {}
) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uMap: { value: map },
      uTime: { value: 0.0 },
      uPhase: { value: phase },
      uSwayAmp: { value: swayAmp },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor },
      uFogDensity: { value: JIANGNAN_FOG_DENSITY },
      uSoftenAmount: { value: softenAmount },
      uFogBoost: { value: fogBoost },
      uShade: { value: shade },
      uDesat: { value: desat },
      uPaperTint: { value: new THREE.Color(paperTint) },
      uHover: { value: 0.0 }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uPhase;
      uniform float uSwayAmp;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWaveShade;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float hang = clamp(1.0 - uv.y, 0.0, 1.0);
        float flex = pow(hang, 1.32);

        float w1 = sin(uTime * 1.45 + hang * 3.8 + uv.x * 1.6 + uPhase);
        float w2 = cos(uTime * 0.92 + hang * 2.1 - uv.x * 2.2 + uPhase * 1.7) * 0.45;
        float ripple = (w1 + w2) * uSwayAmp * flex;
        pos.z += ripple;
        pos.x += sin(uTime * 0.85 + uPhase) * uSwayAmp * 0.28 * flex;

        vWaveShade = 1.0 + w1 * 0.075 * flex;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uSoftenAmount;
      uniform float uFogBoost;
      uniform float uShade;
      uniform float uDesat;
      uniform vec3 uPaperTint;
      uniform float uHover;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWaveShade;

      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        float dist = distance(cameraPosition, vWorldPos);
        vec3 raw = texture2D(uMap, vUv).rgb;

        float weave = (sin(vUv.x * 190.0) * sin(vUv.y * 280.0)) * 0.018;
        float borderX = smoothstep(0.0, 0.032, vUv.x) * smoothstep(0.0, 0.032, 1.0 - vUv.x);
        float borderY = smoothstep(0.0, 0.024, vUv.y) * smoothstep(0.0, 0.024, 1.0 - vUv.y);
        float innerMask = borderX * borderY;

        float closeReveal = 1.0 - smoothstep(16.0, 48.0, dist);
        float revealAmt = clamp(max(closeReveal, uHover), 0.0, 1.0);

        float lum = dot(raw, vec3(0.299, 0.587, 0.114));
        float effDesat = mix(uDesat + 0.12, uDesat * 0.32, revealAmt);
        vec3 silkCol = mix(raw, vec3(lum), clamp(effDesat, 0.0, 0.82));
        silkCol *= mix(uPaperTint, vec3(0.97, 0.95, 0.91), revealAmt * 0.72);
        silkCol = clamp(silkCol + vec3(weave), 0.0, 1.0);

        vec3 trimCol = vec3(0.73, 0.68, 0.58);
        silkCol = mix(trimCol, silkCol, innerMask);

        float litGain = mix(max(uShade, 0.84), 1.06, revealAmt) * (1.0 + uHover * 0.20) * vWaveShade;
        vec3 col = silkCol * litGain;
        // Subtle always-on backlit silk glow + warm hover highlight
        col += silkCol * 0.09 + vec3(0.030, 0.024, 0.015);
        col += (silkCol * 0.18 + vec3(0.13, 0.10, 0.056)) * uHover;

        float farMask = smoothstep(34.0, 94.0, dist) * (1.0 - uHover * 0.65);
        float cLum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(cLum * 0.76 + 0.14), farMask * uSoftenAmount * 0.42);

        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, uFogBoost);
        float fogAmt = clamp(hFog + farMask * uSoftenAmount * 0.10, 0.0, 0.92);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 5. Soft Drifting Valley Mist Ribbon Material (山坳谷间流动薄雾带 · 360° 无缝环形)
 */
export function createValleyMistMaterial(opacity = 0.46, speed = 0.008, isPeriodicRing = true) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: JIANGNAN_PALETTE.mistColor },
      uOpacity: { value: opacity },
      uSpeed: { value: speed },
      uPeriodic: { value: isPeriodicRing ? 1.0 : 0.0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying float vCamDist;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vCamDist = distance(cameraPosition, wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uSpeed;
      uniform float uPeriodic;
      varying vec2 vUv;
      varying float vCamDist;

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm2(vec2 p) {
        return vnoise(p) * 0.67 + vnoise(p * 2.04 + vec2(11.7, 5.3)) * 0.33;
      }

      void main() {
        vec2 uv = vUv;
        // Seamless angular drift for closed 360° valley rings
        float ang = uv.x * 6.2831853;
        vec2 p1 = uPeriodic > 0.5
          ? vec2(cos(ang - uTime * uSpeed) * 2.4 + 3.1, sin(ang - uTime * uSpeed) * 2.4 + uv.y * 2.2)
          : vec2(uv.x * 3.2 - uTime * uSpeed * 3.0, uv.y * 2.1);
        vec2 p2 = uPeriodic > 0.5
          ? vec2(cos(ang * 2.0 + uTime * uSpeed * 0.7) * 3.2, sin(ang * 2.0 + uTime * uSpeed * 0.7) * 3.2 + uv.y * 3.5)
          : vec2(uv.x * 6.0 + uTime * uSpeed * 2.0, uv.y * 3.6 + 4.1);

        float n1 = fbm2(p1);
        float n2 = vnoise(p2);
        // Break dead-straight horizontal mist cutlines with tall organic FBM height undulation!
        float yWave = (fbm2(p1 * 0.85 + vec2(4.2, 1.9)) - 0.5) * 0.56;
        float uvy = clamp(uv.y + yWave, 0.0, 1.0);
        float cloud = smoothstep(0.28, 0.78, n1 * 0.66 + n2 * 0.34);

        float edgeX = uPeriodic > 0.5 ? 1.0 : (smoothstep(0.0, 0.25, uv.x) * smoothstep(1.0, 0.75, uv.x));
        float edgeY = smoothstep(0.0, 0.38, uvy) * smoothstep(1.0, 0.28, uvy);
        float nearFade = smoothstep(14.0, 36.0, vCamDist);
        // Gently soften mist opacity from high aerial altitude so town never looks obstructed
        float camThin = mix(1.12, 0.14, smoothstep(24.0, 56.0, cameraPosition.y));

        float alpha = clamp(cloud * edgeX * edgeY * nearFade * uOpacity * camThin, 0.0, 0.50);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(uColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 5B. Staggered 3D Billowing Valley Cloud Wisp Puffs (缠绕山谷高低的有机流岚云团 · 最大不透明度 <= 0.48)
 */
export function createCloudWispPuffMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: JIANGNAN_PALETTE.mistColor }
    },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      attribute float aOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying float vSeed;
      varying float vOpacity;
      varying float vCamDist;
      void main() {
        vUv = uv;
        vSeed = aSeed;
        vOpacity = aOpacity;
        vec3 pos = position;
        vec4 wp = modelMatrix * instanceMatrix * vec4(pos, 1.0);
        wp.x += sin(uTime * 0.08 + aSeed * 12.0) * 3.8;
        wp.y += cos(uTime * 0.06 + aSeed * 9.0) * 1.1;
        vCamDist = distance(cameraPosition, wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying float vSeed;
      varying float vOpacity;
      varying float vCamDist;

      float cwHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float cwNoise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(cwHash(i), cwHash(i + vec2(1.0, 0.0)), f.x),
          mix(cwHash(i + vec2(0.0, 1.0)), cwHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float cwFbm(vec2 p) {
        return cwNoise(p) * 0.65 + cwNoise(p * 2.05 + vec2(7.3, 4.1)) * 0.35;
      }

      void main() {
        vec2 c = vUv * 2.0 - 1.0;
        vec2 nUv = vUv * vec2(2.6, 1.8) + vec2(vSeed * 7.3 - uTime * 0.012, vSeed * 3.7);
        float n = cwFbm(nUv);
        float wisp = cwFbm(nUv * 1.9 + vec2(3.1, 6.4));
        // Soft organic asymmetric cloud lobe (zero hard rectangular edges!)
        vec2 warpedC = c + vec2((n - 0.5) * 0.45, (wisp - 0.5) * 0.52);
        float ellip = 1.0 - smoothstep(0.18, 0.96, length(warpedC * vec2(0.95, 1.18)));
        float billow = smoothstep(0.28, 0.80, n * 0.62 + wisp * 0.38);
        float aerialFade = 1.0 - smoothstep(22.0, 48.0, cameraPosition.y);
        float nearFade = smoothstep(22.0, 55.0, vCamDist);
        float alpha = clamp(ellip * billow * vOpacity * aerialFade * nearFade, 0.0, 0.48);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(uColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 6. Broken-Ripple Ink-Celadon Canal Water Material (碎波黛青河水 + 双层反向滚动法线 + 乌篷船 V 形尾波)
 */
export function createCanalWaterMaterial(normalMap = null) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uReflectMap: { value: null },
      uUseReflect: { value: 0.0 },
      uReflectMatrix: { value: new THREE.Matrix4() },
      uNormalMap: { value: normalMap },
      uHasNormalMap: { value: normalMap ? 1.0 : 0.0 },
      uBoatPos: {
        value: [
          new THREE.Vector4(0, 999, 0, -1),
          new THREE.Vector4(0, 999, 0, -1),
          new THREE.Vector4(0, 999, 0, -1),
          new THREE.Vector4(0, 999, 0, -1)
        ]
      },
      uDeepColor: { value: JIANGNAN_PALETTE.waterDeep },
      uMidColor: { value: JIANGNAN_PALETTE.waterMid },
      uSkyColor: { value: JIANGNAN_PALETTE.waterSkyTint },
      uFogColor: { value: JIANGNAN_PALETTE.fogColor }
    },
    vertexShader: /* glsl */ `
      uniform mat4 uReflectMatrix;
      varying vec3 vWorldPos;
      varying vec4 vReflectUv;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vReflectUv = uReflectMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uReflectMap;
      uniform float uUseReflect;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform vec4 uBoatPos[4];
      uniform vec3 uDeepColor;
      uniform vec3 uMidColor;
      uniform vec3 uSkyColor;
      uniform vec3 uFogColor;

      varying vec3 vWorldPos;
      varying vec4 vReflectUv;

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float rainRings(vec2 p, float t) {
        vec2 cell = floor(p);
        vec2 f = fract(p) - 0.5;
        float r = 0.0;
        for (int x = -1; x <= 1; x++) {
          for (int y = -1; y <= 1; y++) {
            vec2 g = vec2(float(x), float(y));
            float h = hash2(cell + g);
            float phase = fract(t * 0.54 + h * 7.3);
            vec2 center = g + vec2(hash2(cell + g + 13.1), hash2(cell + g + 29.7)) - 0.5;
            float d = length(f - center);
            float outerRing = smoothstep(0.036, 0.0, abs(d - phase * 0.42));
            float innerRing = smoothstep(0.028, 0.0, abs(d - max(0.0, phase - 0.16) * 0.34)) * 0.55;
            float ring = (outerRing + innerRing) * (1.0 - phase) * smoothstep(0.40, 0.88, h);
            r += ring;
          }
        }
        return clamp(r, 0.0, 1.0);
      }
      ${JIANGNAN_HEIGHT_FOG_GLSL}

      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float dist = distance(cameraPosition, vWorldPos);
        vec2 wp = vWorldPos.xz;

        // 1. Dual counter-scrolling rotated ripple normal maps (non-harmonic scales + 34° rotation prevent horizontal striping!)
        vec3 nPerturb = vec3(0.0, 1.0, 0.0);
        if (uHasNormalMap > 0.5) {
          vec2 wpRot = vec2(wp.x * 0.83 - wp.y * 0.56, wp.x * 0.56 + wp.y * 0.83);
          vec2 uv1 = wp * vec2(0.13, 0.21) + vec2(uTime * 0.016, uTime * 0.028);
          vec2 uv2 = wpRot * vec2(0.21, 0.31) + vec2(-uTime * 0.014, -uTime * 0.021);
          vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
          vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
          nPerturb = normalize(vec3((n1.x + n2.x) * 0.82, 1.0, (n1.y + n2.y) * 1.06));
        } else {
          float w1 = sin(dot(wp, vec2(4.2, 7.6)) + uTime * 1.15);
          float w2 = cos(dot(wp, vec2(-7.8, 5.8)) - uTime * 0.92);
          nPerturb = normalize(vec3(w2 * 0.16, 1.0, w1 * 0.22));
        }

        // 2. Physical Wupeng Boat Kelvin V-wake wavelets + subtle bow parting ripple (optical crest/trough, NOT white speedboat foam!)
        float wakeCrest = 0.0;
        float wakeTrough = 0.0;
        float bowFoam = 0.0;
        vec2 wakeNormalOff = vec2(0.0);
        for (int i = 0; i < 4; i++) {
          vec2 bPos = uBoatPos[i].xy;
          vec2 bDir = uBoatPos[i].zw;
          vec2 rel = wp - bPos;
          float d2 = dot(rel, rel);
          if (d2 < 145.0) {
            float along = dot(rel, bDir);
            float across = rel.x * (-bDir.y) + rel.y * bDir.x;
            float absAcross = abs(across);
            vec2 sideVec = vec2(-bDir.y, bDir.x);
            // Gentle slow-rowing Kelvin V-wavelets behind bow (+2.4m back to -9.2m)
            if (along < 2.5 && along > -9.2) {
              float behind = max(0.0, 2.35 - along);
              float vArm = 0.56 + behind * 0.245;
              float armDelta = absAcross - vArm;
              float fadeBack = exp(-behind * 0.26) * smoothstep(0.0, 0.95, behind);
              // Dual nested Kelvin wave crests + troughs along each V-arm
              float env = exp(-pow(armDelta / (0.26 + behind * 0.048), 2.0)) * fadeBack;
              float ripplePhase = sin(armDelta * 7.5 - behind * 2.2 + uTime * 2.8);
              float crest = max(0.0, ripplePhase) * env;
              float trough = max(0.0, -ripplePhase) * env;
              // Soft inner stern parting ripples
              float innerWave = exp(-pow(absAcross / (0.62 + behind * 0.10), 2.0))
                              * exp(-behind * 0.38) * smoothstep(1.0, 2.6, behind)
                              * (0.5 + 0.5 * sin(behind * 4.6 - uTime * 2.6));
              wakeCrest += (crest * 0.85 + innerWave * 0.28);
              wakeTrough += trough * 0.65;
              wakeNormalOff += sign(across) * sideVec * ripplePhase * env * 0.022;
            }
            // Delicate hairline bow water-parting ring right at boat prow
            float bowD = length(vec2(along - 2.55, across * 1.45));
            float bowRing = exp(-pow((bowD - 0.34) / 0.18, 2.0));
            wakeCrest += bowRing * 0.36;
            bowFoam += bowRing * 0.14;
          }
        }
        wakeCrest = clamp(wakeCrest, 0.0, 0.65);
        wakeTrough = clamp(wakeTrough, 0.0, 0.45);
        bowFoam = clamp(bowFoam, 0.0, 0.16);
        nPerturb = normalize(nPerturb + vec3(wakeNormalOff.x * 16.0, 0.0, wakeNormalOff.y * 16.0));

        // Strong horizontal-streak reflection breakup (goodbye flat glass mirror!)
        float rippleFade = 1.0 - smoothstep(18.0, 145.0, dist) * 0.62;
        vec2 rippleOff = vec2(nPerturb.x * 0.0145, nPerturb.z * 0.0082) * rippleFade + wakeNormalOff;

        // Canal shore profile matching riverMath.js
        float inBasin = smoothstep(-27.0, -34.0, vWorldPos.z) * (1.0 - smoothstep(-53.0, -60.0, vWorldPos.z));
        float pinch1 = exp(-pow((vWorldPos.z - 15.0) / 8.0, 2.0)) * 0.85;
        float pinch2 = exp(-pow((vWorldPos.z + 14.5) / 8.0, 2.0)) * 0.85;
        float centerX = mix(0.28 + sin(vWorldPos.z * 0.08) * 0.35, 0.70, inBasin);
        float halfW = mix(5.95 - pinch1 - pinch2, 15.1, inBasin);
        float distFromCenter = abs(vWorldPos.x - centerX);
        float distToShore = max(0.0, halfW - distFromCenter);
        // Confine deep building-edge shoreShadow strictly to main canal banks so outer side creeks NEVER turn pitch black!
        float mainBankMask = 1.0 - smoothstep(halfW + 1.4, halfW + 9.5, distFromCenter);
        float shoreShadow = (1.0 - smoothstep(0.0, 1.85, distToShore)) * mainBankMask;
        float bankFactor = clamp(distFromCenter / max(halfW, 1.0), 0.0, 1.0) * mainBankMask
                         + (1.0 - mainBankMask) * 0.36;
        // Progressive transition as side canals flow out past the tree belt into the bright flooded rice paddies & fish ponds!
        float ruralCreekT = smoothstep(42.0, 74.0, distFromCenter);
        float deepPaddyT  = smoothstep(66.0, 118.0, distFromCenter);

        // Deep ink-celadon water base: dark as ink under bank buildings, pearl-silver sky sheen down center & open paddy ditches
        vec3 N = normalize(vec3(nPerturb.x * 0.42, 1.0, nPerturb.z * 0.42));
        float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
        vec3 waterBase = mix(uMidColor, uDeepColor, clamp(bankFactor * 0.82 + 0.12, 0.0, 1.0));

        // Center-channel overcast pearl skylight sheen
        float centerSkyMask = (1.0 - smoothstep(0.15, 0.92, bankFactor));
        vec3 fallbackRefl = mix(
          waterBase,
          uSkyColor * 0.74,
          clamp(0.08 + fresnel * 0.50 * (0.45 + 0.55 * centerSkyMask), 0.04, 0.68)
        );

        vec3 col = fallbackRefl;
        if (uUseReflect > 0.5 && vReflectUv.w > 0.001) {
          vec2 ruv = vReflectUv.xy / vReflectUv.w + rippleOff;
          ruv = clamp(ruv, 0.003, 0.997);
          // Horizontal broken-ripple multi-tap sampling
          vec3 reflC = texture2D(uReflectMap, ruv).rgb;
          vec3 reflL = texture2D(uReflectMap, clamp(ruv + vec2(0.0042, 0.0014), 0.003, 0.997)).rgb;
          vec3 reflR = texture2D(uReflectMap, clamp(ruv - vec2(0.0042, 0.0014), 0.003, 0.997)).rgb;
          vec3 reflSample = reflC * 0.54 + reflL * 0.23 + reflR * 0.23;

          // Keep dark banks & bridge arch deep ink-celadon while letting luminous center sky reflection + warm lanterns pop cleanly!
          float reflLum = dot(reflSample, vec3(0.299, 0.587, 0.114));
          vec3 moodyRefl = mix(reflSample * vec3(0.84, 0.89, 0.87), uDeepColor, 0.24 + bankFactor * 0.30);
          // Crisp open-channel pearl sky sheen down center of canal (creates classic dark bridge arch vs luminous sky water contrast!)
          float skyHit = smoothstep(0.34, 0.78, reflLum) * centerSkyMask;
          moodyRefl = mix(moodyRefl, reflSample * vec3(1.04, 1.06, 1.02), skyHit * 0.46);
          // Preserve warm lantern sparkle reflections in dark water!
          float warmSpark = max(0.0, reflSample.r - reflSample.b) * smoothstep(0.20, 0.62, reflLum);
          moodyRefl += reflSample * warmSpark * 0.64;
          col = mix(waterBase, moodyRefl, clamp(0.50 + fresnel * 0.42, 0.44, 0.90));
        }

        // Subtle pearl-silver broken ripple glints down the open canal center
        float glint = smoothstep(0.14, 0.48, nPerturb.z * 0.65 + nPerturb.x * 0.35)
                    * rippleFade * (0.018 + fresnel * 0.065) * (0.35 + 0.65 * centerSkyMask);
        col += uSkyColor * glint;

        // Living foreground-to-midground raindrop concentric ripples plinking across the dark ink canal!
        if (dist < 54.0) {
          float rainFade = 1.0 - smoothstep(18.0, 54.0, dist);
          float rings = rainRings(wp * 0.86, uTime * 0.95);
          col += mix(uSkyColor, vec3(0.92, 0.94, 0.93), 0.35) * rings * rainFade * 0.24;
        }

        // Optical Kelvin V-wake wavelets (catches cool overcast sky on wave crests, deepens ink water in troughs!)
        col *= (1.0 - wakeTrough * 0.26);
        col = mix(col, mix(uSkyColor * 0.72, vec3(0.76, 0.79, 0.77), 0.35), wakeCrest * 0.34);
        col = mix(col, vec3(0.84, 0.86, 0.83), bowFoam);

        // Deep ink-dark architectural shadow hugging main canal shorelines (fades off cleanly into side canals)
        col = mix(col, col * vec3(0.36, 0.42, 0.39), shoreShadow * 0.84);

        // Physically grounded linear-space paddy-ditch water + true Schlick Fresnel (NO chalky silver tape!)
        // Overhead view stays deep calm ink-celadon matching the main river; grazing eye-level view catches soft overcast sky!
        float schlick = 0.02 + 0.98 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.5);
        float paddyMottle = sin(wp.x * 0.19 + sin(wp.y * 0.15) * 1.5) * 0.5 + 0.5;
        vec3 paddyDitchBase = mix(uDeepColor * 1.15, vec3(0.048, 0.072, 0.064), 0.42 + paddyMottle * 0.38);
        vec3 paddySkySheen = mix(paddyDitchBase, uSkyColor * 0.42, clamp(schlick * 0.75 + 0.04, 0.03, 0.58));
        col = mix(col, paddySkySheen, ruralCreekT * 0.55);
        // Outer tips soften subtly toward damp mossy-slate paddy water (linear 0.06..0.09, matching flooded field luminance)
        vec3 shallowPaddyMerge = mix(vec3(0.062, 0.088, 0.078), uSkyColor * 0.38, clamp(schlick * 0.55 + 0.06, 0.05, 0.48));
        col = mix(col, shallowPaddyMerge, deepPaddyT * 0.42);

        // Unified Height-Aware Exponential Fog + smooth radial horizon melt (never exposes hard water cutoff!)
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.02);
        float camHighW = smoothstep(20.0, 52.0, cameraPosition.y);
        float radW = length(vWorldPos.xz - vec2(0.0, -30.0));
        float radialMelt = smoothstep(145.0, 235.0, radW) * (1.0 - camHighW * 0.48);
        float farHorizonMelt = (1.0 - smoothstep(-185.0, -122.0, vWorldPos.z)) * (1.0 - camHighW * 0.42);
        float rearHorizonMelt = smoothstep(138.0, 235.0, vWorldPos.z) * (1.0 - camHighW * 0.45);
        float fogAmt = clamp(max(hFog, max(radialMelt * 0.88, max(farHorizonMelt * 0.90, rearHorizonMelt * 0.88))), 0.0, 0.95);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

/**
 * 7. 100% GPU Instanced Diagonal Suzhou Drizzle Shader (江南斜风细雨)
 */
export function createGpuDrizzleMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
      uColor: { value: new THREE.Color("#f0f5f7") }
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uCamPos;
      attribute vec3 aOffset;
      attribute float aSpeed;
      varying float vAlpha;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 box = vec3(30.0, 18.0, 30.0);
        vec3 p = aOffset;
        // Unified Left -> Right gentle breeze Suzhou drizzle matching cloud & sky flow!
        p.y -= uTime * aSpeed;
        p.x += uTime * 1.85;

        vec3 rel = mod(p - uCamPos + box * 0.5, box) - box * 0.5;
        vec3 worldCenter = uCamPos + rel;

        // Billboard horizontally toward camera while keeping delicate Left -> Right diagonal rain slant
        vec3 toCam = normalize(vec3(uCamPos.x - worldCenter.x, 0.0, uCamPos.z - worldCenter.z) + vec3(0.0001));
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
        vec3 slantUp = normalize(vec3(-0.17, 1.0, 0.0));
        vec3 wp = worldCenter + right * position.x + slantUp * position.y;

        float dist = length(rel.xz);
        float nearFade = smoothstep(2.6, 5.4, dist);
        float farFade = 1.0 - smoothstep(10.5, 16.5, dist);
        float groundFade = smoothstep(0.10, 1.4, worldCenter.y);
        float aerialFade = 1.0 - smoothstep(24.0, 52.0, uCamPos.y);
        vAlpha = nearFade * farFade * groundFade * aerialFade * 0.26;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying float vAlpha;
      varying vec2 vUv;
      void main() {
        // Per-fragment smooth comet taper (brighter lower head, feathering thin upper tail) + soft horizontal anti-aliasing!
        float dropTaper = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.26, 1.0, vUv.y));
        float widthSoft = sin(vUv.x * 3.14159265);
        float a = vAlpha * dropTaper * widthSoft;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `
  });
}
