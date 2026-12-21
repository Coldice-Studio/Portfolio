import{C as Z,S as Je,M as Eo,V as me,B as Pt,D as Pe,a as Te,b as je,F as at,r as G,u as vo,d as to,e as xe,f as fo,j as e,I as xo,g as Ie,O as so,h as mo,i as He,k as J,P as rt,l as Ue,m as kt,n as Ze,L as jt,o as Ao,T as Tt,p as Wt,q as So,s as Lo,t as nt,v as it,w as lt,R as ct,U as Ft,x as No,W as Rt,y as _t,z as $o,A as Gt,E as At,G as Yt,H as Bt,J as Dt,K as Ht}from"./vendor-three-CbgGqsQW.js";import{A as ho}from"./index-DTpn4J7W.js";const U=.92,Lt=[[110,-6.8],[62,-6.6],[48,-6.2],[38,-5.4],[28,-5.6],[20,-5.2],[15,-5.1],[8,-5.8],[-2,-5.5],[-10,-5],[-14.5,-4.9],[-22,-5.6],[-29,-8.4],[-34,-14.2],[-54,-14.6],[-60,-7.8],[-72,-5.8],[-110,-6.4],[-210,-7]],It=[[110,6.4],[62,6.8],[46,7.1],[36,6.3],[26,5.5],[18,5.3],[15,5.2],[6,6],[-4,6.8],[-11,5.6],[-14.5,5.2],[-21,6.2],[-27,9.4],[-32,16],[-52,15.6],[-59,9],[-70,6.4],[-110,6],[-210,6.5]];function ut(t,o){if(o>=t[0][0])return t[0][1];const i=t.length-1;if(o<=t[i][0])return t[i][1];for(let l=0;l<i;l++){const f=t[l][0],h=t[l+1][0];if(o<=f&&o>=h){const d=(f-o)/(f-h),x=d<.14?.5*(d/.14)*(d/.14)*.28:d>.86?1-.5*((1-d)/.14)*((1-d)/.14)*.28:d;return t[l][1]+(t[l+1][1]-t[l][1])*x}}return t[i][1]}function Uo(t){return ut(Lt,t)}function Oo(t){return ut(It,t)}function we(t){return .5*(Uo(t)+Oo(t))}function De(t){return .5*(Oo(t)-Uo(t))}function Fo(t){const i=we(t-.6)-we(t+.6);return Math.atan2(i,2*.6)}function Xe(t,o){const i=Uo(o),l=Oo(o);if(t>=i&&t<=l)return-1.65;const f=t>l?t-l:i-t;if(f<=72)return U;const h=Math.min(1,(f-72)/85);return U+h*h*3.2}function Q(t,o,i=5.4){const l=we(t),f=De(t),h=l+o*(f+i),d=Fo(t),x=(o>0?-Math.PI*.5:Math.PI*.5)-d*.75,w=Xe(h,t);return{x:h,y:w,z:t,rotY:x,side:o}}function Yo(t,o=5,i=5.2){const l=we(t.z+i),f=De(t.z+i);return[l-t.side*Math.min(f-1.8,3.6),o,t.z+i]}function Et(){const o={...Q(48,1,4.15),rotY:-.22},i=Q(43.5,-1,2.55),l=Q(26.5,1,2.45),f=Q(1.5,-1,2.15),h=15,d={x:we(h),y:0,z:h,rotY:-Fo(h),side:0},x=-14.5,w={x:we(x),y:.92,z:x,rotY:-Fo(x),side:0},r={x:0,y:1.05,z:-43,rotY:0,side:0};return{vista:{pos:[.2,5.8,60.5],target:[.8,3.8,-6],anchor:[0,2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[o.x-1.35,3.35,o.z+8.4],target:[o.x+.45,3.1,o.z+.4],anchor:[o.x,o.y,o.z],placement:o},codeVideo:{pos:Yo(i,4.2,5.2),target:[i.x,3.4,i.z],anchor:[i.x,i.y,i.z],placement:i},expoVideo:{pos:Yo(l,4.3,6.2),target:[l.x,3.85,l.z],anchor:[l.x,l.y,l.z],placement:l},poster:{pos:Yo(f,4.9,8.2),target:[f.x,4.8,f.z],anchor:[f.x,f.y,f.z],placement:f},brochure:{pos:[d.x+.3,6.4,d.z+13.8],target:[d.x,5.6,d.z],anchor:[d.x,d.y,d.z],placement:d},linkedin:{pos:[w.x+.3,4.4,w.z+13],target:[w.x,3.7,w.z],anchor:[w.x,w.y,w.z],placement:w},web:{pos:[r.x-1.2,4.9,r.z+19.6],target:[r.x+.4,4.1,r.z-1.6],anchor:[r.x,r.y,r.z],placement:r}}}const fe=Et(),Zo=.00108,Re={skyZenith:new Z("#2b6bb0"),skyMid:new Z("#63a3d8"),skyHorizon:new Z("#cfe0ec"),fogColor:new Z("#d0e0eb"),mistColor:new Z("#eef4f8"),waterDeep:new Z("#2b524d"),waterMid:new Z("#3f6f67"),waterSkyTint:new Z("#a8cde6")};function Ro(t,{fogStart:o=66,fogEnd:i=305,waterDamp:l=.28,brightness:f=1.12,colorTint:h="#ffffff",plasterLift:d=1,bluestoneMap:x=null,floorBlendMaxY:w=-1,cacheKey:g="hy-ink-pbr-v4"}={}){const r=t.clone();r.side=Pe,r.fog=!1,r.metalnessMap=null,r.metalness=0,r.roughness=.88,r.envMapIntensity=.55,r.map&&(r.map.colorSpace=Te,r.map.anisotropy=4,r.map.needsUpdate=!0),r.normalMap&&(r.normalScale=new je(.85,.85));const v=!!(x&&w>0);return r.customProgramCacheKey=()=>v?"hy-ink-pbr-floor-v7":"hy-ink-pbr-std-v7",r.onBeforeCompile=c=>{c.uniforms.uHyFogColor={value:Re.fogColor},c.uniforms.uHyFogStart={value:o},c.uniforms.uHyFogEnd={value:i},c.uniforms.uHyWaterDamp={value:l},c.uniforms.uHyBrightness={value:f},c.uniforms.uHyColorTint={value:new Z(h)},c.uniforms.uHyPlasterLift={value:d},c.uniforms.uHyFloorStoneMap={value:x||r.map},c.uniforms.uHyFloorMaxY={value:v?w:-99},c.uniforms.uHyStoneTint={value:new Z("#8a8b84")},c.vertexShader=c.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vHyWorldPos;
        varying vec3 vHyLocalPos;
        varying vec3 vHyLocalNorm;
        `).replace("#include <worldpos_vertex>",`
        #include <worldpos_vertex>
        vHyLocalPos = transformed;
        vHyLocalNorm = normalize(objectNormal);
        vec4 hyWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hyWp = instanceMatrix * hyWp;
        #endif
        hyWp = modelMatrix * hyWp;
        vHyWorldPos = hyWp.xyz;
        `),c.fragmentShader=c.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uHyFogColor;
        uniform float uHyFogStart;
        uniform float uHyFogEnd;
        uniform float uHyWaterDamp;
        uniform float uHyBrightness;
        uniform vec3 uHyColorTint;
        uniform float uHyPlasterLift;
        uniform sampler2D uHyFloorStoneMap;
        uniform float uHyFloorMaxY;
        uniform vec3 uHyStoneTint;
        varying vec3 vHyWorldPos;
        varying vec3 vHyLocalPos;
        varying vec3 vHyLocalNorm;
        `).replace("#include <map_fragment>",`
        #include <map_fragment>
        diffuseColor.rgb = min(vec3(1.0), diffuseColor.rgb * uHyBrightness * uHyColorTint);

        // Gentle Rainy Suzhou Aged-Plaster Clarity (温润旧石灰白，绝不惨白过曝！):
        // Softly lifts neutral plaster walls while keeping weathered rain stains & warm lime tone intact.
        if (uHyPlasterLift > 0.01) {
          float pMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
          float pMin = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
          float pLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          float pSat = (pMax - pMin) / max(pMax, 0.001);
          float plasterMask = smoothstep(0.42, 0.68, pLum) * (1.0 - smoothstep(0.12, 0.24, pSat)) * uHyPlasterLift;
          vec3 cleanPlaster = mix(diffuseColor.rgb, vec3(pLum) * vec3(1.00, 0.99, 0.96), 0.28);
          cleanPlaster = min(vec3(0.76), cleanPlaster * 1.03 + vec3(0.006));
          diffuseColor.rgb = mix(diffuseColor.rgb, cleanPlaster, clamp(plasterMask, 0.0, 0.52));
        }

        // Seamlessly map the exact wet mossy world-scale bluestone paving onto each building's built-in horizontal floor apron!
        if (uHyFloorMaxY > 0.0) {
          float isFloorUp = smoothstep(0.82, 0.94, vHyLocalNorm.y);
          float inFloorBand = 1.0 - smoothstep(uHyFloorMaxY - 0.14, uHyFloorMaxY + 0.08, vHyLocalPos.y);
          float floorMask = isFloorUp * inFloorBand;
          if (floorMask > 0.01) {
            vec3 bTex = texture2D(uHyFloorStoneMap, vHyWorldPos.xz / 2.50).rgb;
            float bLum = dot(bTex, vec3(0.299, 0.587, 0.114));
            vec3 matchedStone = mix(bTex, vec3(bLum), 0.24) * uHyStoneTint * 1.06;
            // Preserve subtle baked doorway/wall-base AO & dampness from the aged model!
            float origAo = clamp(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)) * 1.40, 0.44, 0.98);
            diffuseColor.rgb = mix(diffuseColor.rgb, matchedStone * origAo, floorMask * 0.90);
          }
        }
        `).replace("#include <tonemapping_fragment>",`
        // Authentic canal-edge rising dampness along stone steps, quay bases & bridge piers (neutral warm-wet stone, no cyan-green cast!)
        float hyDampWave = sin(vHyWorldPos.x * 0.55 + vHyWorldPos.z * 0.48) * 0.22;
        float hyDamp = (1.0 - smoothstep(-0.15, 1.28 + hyDampWave, vHyWorldPos.y)) * uHyWaterDamp;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.66, 0.65, 0.60), clamp(hyDamp, 0.0, 0.65));

        // Unified FogExp2 aerial perspective (matched to clear-morning scene.fog density 0.00108):
        float hyDist = distance(cameraPosition, vHyWorldPos);
        float hyExpFog = 1.0 - exp(-pow(hyDist * 0.00108, 2.0));
        float hyLowMist = exp(-max(0.0, vHyWorldPos.y - 0.5) * 0.16) * smoothstep(155.0, 320.0, hyDist) * 0.025;
        float hyFogAmt = clamp(hyExpFog + hyLowMist, 0.0, 0.82);

        float hyLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(hyLum), hyFogAmt * 0.14);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHyFogColor, hyFogAmt);

        #include <tonemapping_fragment>
        `)},r.needsUpdate=!0,r}function Nt(){return new Je({side:Pt,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uZenith:{value:Re.skyZenith},uMidSky:{value:Re.skyMid},uHorizon:{value:Re.skyHorizon}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        // Keep dome centered around camera so horizon & elevation angle stay exact from any viewpoint
        vec3 worldPos = position + cameraPosition;
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMidSky;
      uniform vec3 uHorizon;
      varying vec3 vWorldDir;

      float sHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float sNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(sHash(i), sHash(i + vec2(1.0, 0.0)), f.x),
          mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float sFbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * sNoise(p);
          p = p * 2.02 + vec2(9.3, 4.7);
          a *= 0.5;
        }
        return v;
      }

      float sFbm4(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * sNoise(p);
          p = rot * p * 2.06 + vec2(11.7, 6.3);
          a *= 0.49;
        }
        return v;
      }

      float cloudDensity(vec2 uv, float t) {
        vec2 drift = vec2(-t * 0.0042, t * 0.0012);
        vec2 warp = vec2(
          sNoise(uv * 0.48 + drift + vec2(2.1, 4.7)),
          sNoise(uv * 0.48 - drift * 0.7 + vec2(8.3, 1.9))
        ) * 0.78;
        float base = sFbm4(uv * 0.64 + warp + drift);
        float billow = 1.0 - abs(sNoise(uv * 2.25 - warp * 0.55 + drift * 1.45) * 2.0 - 1.0);
        float wisp = sNoise(uv * 4.85 + drift * 2.2);
        float raw = base * 0.68 + billow * 0.22 + wisp * 0.10;
        // Remap into [0,1] preserving crisp cauliflower-like cumulus peaks and airy sky gaps
        return clamp((raw - 0.36) / 0.32, 0.0, 1.0);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);

        // Fresh clear Jiangnan spring-morning Rayleigh sky calibrated for eye-level 42 deg FOV (visible sky h = 0.10..0.33):
        float horizonCurve = pow(1.0 - clamp(h / 0.38, 0.0, 1.0), 2.4);
        vec3 upperSky = mix(uMidSky, uZenith, smoothstep(0.08, 0.48, h));
        vec3 col = mix(upperSky, uHorizon, horizonCurve);

        // Subtle warm morning Mie sun glow high-left behind distant Taihu peaks (linear RGB, never washes out azure sky)
        vec3 sunDir = normalize(vec3(-0.52, 0.24, -0.82));
        float sunDot = max(dot(dir, sunDir), 0.0);
        vec3 mieGlow = vec3(1.0, 0.90, 0.72) * (pow(sunDot, 5.0) * 0.065 + pow(sunDot, 26.0) * 0.095 + pow(sunDot, 140.0) * 0.16);
        col += mieGlow * (1.0 - smoothstep(0.42, 0.85, h));

        // Curved-atmosphere perspective cloud deck (TRUE LINEAR RGB so ACES Filmic preserves bright crowns & cool blue bellies!)
        if (dir.y > 0.02) {
          vec2 skyUv = dir.xz / (dir.y + 0.12);
          float c = cloudDensity(skyUv, uTime);
          float cSun = cloudDensity(skyUv + sunDir.xz * 0.19, uTime);
          float puff = sNoise(skyUv * 3.1 - vec2(uTime * 0.006, 0.0));
          float lit = smoothstep(0.06, 0.88, clamp((c - cSun) * 3.6 + 0.52 + (puff - 0.5) * 0.22, 0.0, 1.0));
          // Crisp cumulus silhouette with delicate wispy edge erosion (not blurry soft blobs!)
          float edgeErode = (1.0 - puff) * 0.075;
          float cover = smoothstep(0.49, 0.63, c - edgeErode);

          // Distinct feathery high-altitude cirrus streaks weaving across the open blue sky
          float cTwist = (sNoise(skyUv * 0.36 + vec2(4.2, 1.7)) - 0.5) * 0.85;
          vec2 cirrusUv = (skyUv + vec2(cTwist, -cTwist * 0.35)) * vec2(0.32, 1.38) + vec2(-uTime * 0.0022, 3.4);
          float cirrusRaw = sFbm4(cirrusUv) * 0.78 + sNoise(cirrusUv * 2.8) * 0.22;
          float cirrus = smoothstep(0.49, 0.64, cirrusRaw);
          float cirrusFade = smoothstep(0.05, 0.15, dir.y) * (1.0 - smoothstep(0.78, 0.99, dir.y));
          col = mix(col, vec3(0.86, 0.92, 0.98), cirrus * 0.42 * cirrusFade);

          // True linear cool slate-blue cloud belly vs crisp sunlit warm cream-white cloud crown
          vec3 cloudShadow = mix(vec3(0.16, 0.24, 0.36), uHorizon * 0.72, horizonCurve * 0.68);
          vec3 cloudBright = mix(vec3(0.96, 0.98, 1.02), vec3(1.18, 1.08, 0.94), pow(sunDot, 2.2));
          float silverLining = pow(sunDot, 8.0) * (1.0 - cover) * smoothstep(0.36, 0.52, c) * 0.42;
          vec3 cloudCol = mix(cloudShadow, cloudBright, lit) + vec3(1.0, 0.93, 0.80) * silverLining;
          float cloudDistFade = smoothstep(0.04, 0.13, dir.y) * (1.0 - smoothstep(0.86, 0.995, dir.y));
          col = mix(col, cloudCol, cover * 0.94 * cloudDistFade);
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function uo({map:t=null,baseColor:o="#ffffff",uvScale:i=1,wetnessStrength:l=.36,mossTint:f="#4a5f46",aoStrength:h=.85,aoFloor:d=.48,fogStart:x=66,fogEnd:w=305,isInstanced:g=!1,worldTriplanar:r=!1,side:v=at}){const c={};return g&&(c.USE_INSTANCE_SEED=""),r&&(c.USE_WORLD_TRIPLANAR=""),new Je({side:v,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uBaseColor:{value:new Z(o)},uUvScale:{value:i},uWetness:{value:l},uMossTint:{value:new Z(f)},uAoStrength:{value:h},uAoFloor:{value:d},uFogColor:{value:Re.fogColor},uFogStart:{value:x},uFogEnd:{value:w}},defines:c,vertexShader:`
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
    `,fragmentShader:`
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
        float organicTone = mix(0.82, 1.14, macroW * 0.62 + midW * 0.38);

        float toneShift = mix(0.90, 1.08, vSeed) * organicTone;
        vec3 albedo = uBaseColor * tex * toneShift;

        float skyFactor = n.y * 0.5 + 0.5;
        vec3 hemiLight = mix(vec3(0.76, 0.74, 0.69), vec3(1.18, 1.15, 1.08), skyFactor);
        float keyDir = max(0.0, dot(n, normalize(vec3(-0.48, 0.80, 0.42))));
        float rimWet = pow(1.0 - max(0.0, dot(n, normalize(cameraPosition - vWorldPos))), 2.6) * 0.10 * max(0.0, n.y);
        vec3 lighting = hemiLight * (0.86 + keyDir * 0.32) + vec3(rimWet);

        float rawAo = clamp(vVertColor.r, 0.0, 1.0);
        float bakedAo = mix(1.0, mix(uAoFloor, 1.04, rawAo), uAoStrength);

        float patchNoise = vnoise(vWorldPos.xz * 0.38 + vec2(vWorldPos.y * 0.85));
        float dampBand = (1.0 - smoothstep(-0.1, 1.35 + patchNoise * 0.45, vWorldPos.y)) * uWetness;
        albedo = mix(albedo, albedo * 0.70 + uMossTint * 0.08, dampBand);

        vec3 col = albedo * lighting * bakedAo;

        // Unified FogExp2 (0.00108) matching clear spring morning air!
        float dist = distance(cameraPosition, vWorldPos);
        float expFog = 1.0 - exp(-pow(dist * 0.00108, 2.0));
        float heightMist = exp(-max(0.0, vWorldPos.y - 0.5) * 0.16) * smoothstep(155.0, 320.0, dist) * 0.025;
        float fogAmt = clamp(expFog + heightMist, 0.0, 0.82);

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.16);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function no({map:t,tint:o="#edf2e8",swayAmp:i=.15,fogStart:l=58,fogEnd:f=280}){return new Je({side:Pe,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:t},uTime:{value:0},uTint:{value:new Z(o)},uSwayAmp:{value:i},uFogColor:{value:Re.fogColor},uFogStart:{value:l},uFogEnd:{value:f}},vertexShader:`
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
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform vec3 uFogColor;
      uniform float uFogStart;
      uniform float uFogEnd;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSeed;

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.24) discard;

        // Preserve rain-fresh natural Suzhou chlorophyll greens (bamboo, weeping willows & shrubs!)
        float rawLum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        vec3 freshTex = mix(tex.rgb, vec3(rawLum), 0.16);
        float tone = mix(0.84, 1.14, vSeed);
        vec3 col = freshTex * uTint * tone;
        // Natural overcast canopy depth: mossy dark underside -> luminous rain-washed leaf tips
        col *= mix(0.68, 1.20, clamp(vUv.y, 0.0, 1.0));

        float dist = distance(cameraPosition, vWorldPos);
        float fogAmt = clamp(1.0 - exp(-pow(dist * 0.00108, 2.0)), 0.0, 0.82);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.16);
        col = mix(col, uFogColor, fogAmt);

        float alpha = smoothstep(0.24, 0.58, tex.a);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Bo({vegColor:t="#5a6c64",rockColor:o="#81908e",crestColor:i="#97a5a4",rockStrength:l=.62,footMinY:f=1.5,footMaxY:h=10.5,waistMinY:d=7,waistMaxY:x=18.5,wispOpacity:w=.78,wispSpeed:g=.011,layerFade:r=.06,brushScale:v=.042}){return new Je({uniforms:{uTime:{value:0},uVegColor:{value:new Z(t)},uRockColor:{value:new Z(o)},uCrestColor:{value:new Z(i)},uRockStrength:{value:l},uFogColor:{value:Re.fogColor},uCloudColor:{value:Re.mistColor},uFogDensity:{value:Zo},uFootMinY:{value:f},uFootMaxY:{value:h},uWaistMinY:{value:d},uWaistMaxY:{value:x},uWispOpacity:{value:w},uWispSpeed:{value:g},uLayerFade:{value:r},uBrushScale:{value:v}},vertexShader:`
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
    `,fragmentShader:`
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
      // Lightweight 2-octave FBM (cuts fragment noise cost from 17 samples/px down to 5!)
      float fbm2(vec2 p) {
        return vnoise(p) * 0.67 + vnoise(p * 2.04 + vec2(17.3, 9.1)) * 0.33;
      }

      void main() {
        vec3 n = normalize(vWorldNormal);
        float heightNorm = clamp(vTerrainData.r, 0.0, 1.0);
        float gullyFold = clamp(vTerrainData.g, 0.0, 1.0);
        float ridgeAo = clamp(vTerrainData.b, 0.52, 1.0);

        // 1. 360° Seamless branch-cut-free oblique rock strata veins + wooded slope patches (5 noise samples total!)
        float wrapCoord = vWorldPos.x * 0.72 + vWorldPos.z * 0.69;
        float wrapOrtho = vWorldPos.x * -0.69 + vWorldPos.z * 0.72;
        vec2 strataUv = vec2(
          wrapCoord * uBrushScale + vWorldPos.y * uBrushScale * 1.75,
          vWorldPos.y * uBrushScale * 2.95 + wrapOrtho * uBrushScale * 0.35
        );
        float veinFbm = fbm2(strataUv);
        float cragVein = 1.0 - abs(veinFbm * 2.0 - 1.0);
        float rockBand = pow(sin(wrapCoord * 0.046 + vWorldPos.y * 0.24 + veinFbm * 4.8) * 0.5 + 0.5, 1.25);
        float vegPatch = vnoise(vWorldPos.xz * 0.042 + vec2(vWorldPos.y * 0.05));

        float steepness = 1.0 - clamp(n.y, 0.0, 1.0);
        float exposedRock = smoothstep(0.16, 0.56, steepness * 1.45 + rockBand * 0.36 + cragVein * 0.24 + (veinFbm - 0.5) * 0.36)
                          * smoothstep(0.10, 0.65, heightNorm) * uRockStrength;

        vec3 baseVeg = uVegColor * mix(0.78, 1.14, vegPatch);
        vec3 rockTone = mix(uRockColor * 0.84, uCrestColor * 1.04, rockBand * 0.58 + cragVein * 0.42);
        vec3 col = mix(baseVeg, rockTone, clamp(exposedRock, 0.0, 0.92));
        col = mix(col, uCrestColor, smoothstep(0.64, 0.98, heightNorm) * 0.32);

        // 2. Sculpted ridge folds
        float sunDot = dot(n, normalize(vec3(-0.68, 0.58, 0.44)));
        float reliefShade = mix(0.76, 1.16, clamp(sunDot * 0.5 + 0.5, 0.0, 1.0));
        float gullyShadow = mix(0.84, 1.08, 1.0 - gullyFold * 0.60);
        col *= reliefShade * gullyShadow * mix(0.84, 1.05, ridgeAo) * mix(0.90, 1.10, veinFbm);

        // 3. Integrated 360° Seamless Flowing Horizontal White Waist Cloud Wisps (2-octave lightweight!)
        vec2 wispUv1 = vec2(wrapCoord * 0.0072 - uTime * uWispSpeed, vWorldPos.y * 0.115 + wrapOrtho * 0.005);
        float wispField = fbm2(wispUv1);

        // Soft horizontal wispy filaments floating between treetops and mountain waist (clearly legible white wisps!)
        float bandEnter = smoothstep(uWaistMinY - 4.0, uWaistMinY + 3.0, vWorldPos.y);
        float bandExit = 1.0 - smoothstep(uWaistMaxY - 3.0, uWaistMaxY + 6.0, vWorldPos.y + (wispField - 0.5) * 7.5);
        float waistBand = bandEnter * bandExit;
        float cloudWisp = smoothstep(0.30, 0.70, wispField + gullyFold * 0.16) * waistBand * uWispOpacity;

        // Organic meadow-green foothill grounding (NO opaque white paint stripe around mountain bases in aerial view!)
        float footGrass = 1.0 - smoothstep(-1.0, 7.5 + (wispField - 0.5) * 3.5, vWorldPos.y);
        vec3 foothillGreen = vec3(0.095, 0.175, 0.072) * mix(0.82, 1.15, vegPatch);
        col = mix(col, foothillGreen, footGrass * 0.72 * (1.0 - uLayerFade * 1.4));

        // Delicate discontinuous morning valley mist wisps only (never a solid grey band)
        float footMist = (1.0 - smoothstep(uFootMinY, uFootMaxY, vWorldPos.y + (wispField - 0.5) * 5.0)) * smoothstep(0.32, 0.78, wispField) * 0.42;
        float mistBlend = clamp(max(footMist, cloudWisp), 0.0, 0.58);
        vec3 mistTint = mix(uFogColor, uCloudColor, clamp(cloudWisp * 1.5, 0.0, 1.0));
        col = mix(col, mistTint, mistBlend);

        // 4. Crisp 3-tier global FogExp2 aerial perspective (azure-jade spring mountain depth!)
        float dist = distance(cameraPosition, vWorldPos);
        float expFog = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        float aerialAmt = clamp(expFog * 0.58 + uLayerFade, 0.0, 0.80);
        col = mix(col, uFogColor, aerialAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function oo(t,{side:o=at,softenAmount:i=.72,fogBoost:l=1.28,shade:f=.62,desat:h=.36,paperTint:d="#d8ceb8",opacity:x=1,circularMask:w=!1}={}){return new Je({side:o,transparent:x<.99||w,depthWrite:x>=.99&&!w,uniforms:{uMap:{value:t},uFogColor:{value:Re.fogColor},uFogDensity:{value:Zo},uSoftenAmount:{value:i},uFogBoost:{value:l},uShade:{value:f},uDesat:{value:h},uPaperTint:{value:new Z(d)},uHover:{value:0},uOpacity:{value:x},uCircular:{value:w?1:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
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

      void main() {
        float dist = distance(cameraPosition, vWorldPos);
        vec3 raw = texture2D(uMap, vUv).rgb;

        // Subtle woven silk / Xuan-paper fiber & gentle aged paper mottle
        float weave = (sin(vUv.x * 210.0) * sin(vUv.y * 210.0)) * 0.022 + (exNoise(vUv * 18.0) - 0.5) * 0.075;
        vec2 centered = vUv * 2.0 - 1.0;
        float r2 = dot(centered, centered);
        float edgeVig = 1.0 - smoothstep(0.55, 1.38, r2) * 0.24;

        // Circular bronze-mirror soft mask for Chapter II Armillary centerpiece
        float alpha = uOpacity;
        if (uCircular > 0.5) {
          float cr = length(centered);
          if (cr > 0.99) discard;
          alpha *= (1.0 - smoothstep(0.86, 0.99, cr));
        }

        // Reveal factor: softly hidden in architectural shadow from afar; warms & clarifies up close or on hover!
        // NOTE: Never name a GLSL variable active (reserved keyword in GLSL ES).
        float closeReveal = 1.0 - smoothstep(14.0, 42.0, dist);
        float revealAmt = clamp(max(closeReveal, uHover), 0.0, 1.0);

        // Desaturate digital colors & tint with warm antique Xuan-silk paper so pure-white screens NEVER glare
        float lum = dot(raw, vec3(0.299, 0.587, 0.114));
        float effDesat = mix(uDesat + 0.18, uDesat * 0.42, revealAmt);
        vec3 silkCol = mix(raw, vec3(lum), clamp(effDesat, 0.0, 0.85));
        silkCol *= mix(uPaperTint, vec3(0.96, 0.94, 0.89), revealAmt * 0.65);
        silkCol = clamp(silkCol + vec3(weave), 0.0, 1.0);

        // Overcast under-eave ambient shading at distance -> warm museum lamp illumination on hover/close-up
        float litGain = mix(uShade, 0.94, revealAmt);
        vec3 col = silkCol * litGain * edgeVig;
        col += vec3(0.11, 0.085, 0.048) * uHover * (1.0 - smoothstep(0.0, 1.2, r2) * 0.35);

        // Distant atmospheric softening & unified FogExp2
        float farMask = smoothstep(28.0, 86.0, dist) * (1.0 - uHover * 0.65);
        float cLum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(cLum * 0.72 + 0.16), farMask * uSoftenAmount * 0.55);

        float expFog = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        float fogAmt = clamp(expFog * uFogBoost + farMask * uSoftenAmount * 0.24, 0.0, 0.93);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Do(t,{phase:o=0,swayAmp:i=.14,softenAmount:l=.5,fogBoost:f=1.15,shade:h=.72,desat:d=.24,paperTint:x="#ded6c3"}={}){return new Je({side:Pe,uniforms:{uMap:{value:t},uTime:{value:0},uPhase:{value:o},uSwayAmp:{value:i},uFogColor:{value:Re.fogColor},uFogDensity:{value:Zo},uSoftenAmount:{value:l},uFogBoost:{value:f},uShade:{value:h},uDesat:{value:d},uPaperTint:{value:new Z(x)},uHover:{value:0}},vertexShader:`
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
    `,fragmentShader:`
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

      void main() {
        float dist = distance(cameraPosition, vWorldPos);
        vec3 raw = texture2D(uMap, vUv).rgb;

        // Subtle silk brocade edge border + woven fiber texture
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

        // Antique brocade trim along outer 3% banner border
        vec3 trimCol = vec3(0.73, 0.68, 0.58);
        silkCol = mix(trimCol, silkCol, innerMask);

        float litGain = mix(uShade, 0.96, revealAmt) * vWaveShade;
        vec3 col = silkCol * litGain;
        col += vec3(0.10, 0.08, 0.045) * uHover;

        float farMask = smoothstep(34.0, 94.0, dist) * (1.0 - uHover * 0.65);
        float cLum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(cLum * 0.76 + 0.14), farMask * uSoftenAmount * 0.45);

        float expFog = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        float fogAmt = clamp(expFog * uFogBoost + farMask * uSoftenAmount * 0.18, 0.0, 0.93);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Ut(){return new Je({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new Eo},uDeepColor:{value:Re.waterDeep},uMidColor:{value:Re.waterMid},uSkyColor:{value:Re.skyHorizon},uFogColor:{value:Re.fogColor}},vertexShader:`
      uniform mat4 uReflectMatrix;
      varying vec3 vWorldPos;
      varying vec4 vReflectUv;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vReflectUv = uReflectMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uReflectMap;
      uniform float uUseReflect;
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
            float phase = fract(t * 0.42 + h * 7.3);
            vec2 center = g + vec2(hash2(cell + g + 13.1), hash2(cell + g + 29.7)) - 0.5;
            float d = length(f - center);
            float ring = smoothstep(0.022, 0.0, abs(d - phase * 0.40)) * (1.0 - phase);
            r += ring;
          }
        }
        return clamp(r, 0.0, 1.0);
      }

      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float dist = distance(cameraPosition, vWorldPos);

        // Crisp fine multi-scale Suzhou canal capillary ripples (ZERO chunky 3m pale blobs!)
        vec2 wp = vWorldPos.xz;
        float warp1 = sin(wp.x * 1.15 + wp.y * 0.85 + uTime * 0.36);
        float warp2 = cos(wp.x * 0.90 - wp.y * 1.25 - uTime * 0.30);
        vec2 q = wp + vec2(warp1, warp2) * 0.28;
        float wave1 = sin(dot(q, vec2(4.20, 6.80)) + uTime * 1.15);
        float wave2 = cos(dot(q, vec2(-7.60, 5.40)) - uTime * 0.92) * 0.58;
        float wave3 = sin(dot(q, vec2(3.10, -13.50)) + uTime * 1.55) * 0.34;
        float rippleFade = 1.0 - smoothstep(14.0, 115.0, dist) * 0.72;
        vec2 rippleOff = vec2(wave2 * 0.0014 + wave3 * 0.0009, wave1 * 0.0018 - wave3 * 0.0011) * rippleFade;

        // Asymmetric narrow polygonal canal shore distance matching riverMath.js
        float inBasin = smoothstep(-27.0, -34.0, vWorldPos.z) * (1.0 - smoothstep(-53.0, -60.0, vWorldPos.z));
        float pinch1 = exp(-pow((vWorldPos.z - 15.0) / 8.0, 2.0)) * 0.85;
        float pinch2 = exp(-pow((vWorldPos.z + 14.5) / 8.0, 2.0)) * 0.85;
        float centerX = mix(0.28 + sin(vWorldPos.z * 0.08) * 0.35, 0.70, inBasin);
        float halfW = mix(5.95 - pinch1 - pinch2, 15.1, inBasin);
        float distFromCenter = abs(vWorldPos.x - centerX);
        float distToShore = max(0.0, halfW - distFromCenter);
        float shoreShadow = 1.0 - smoothstep(0.0, 1.55, distToShore);
        float bankFactor = clamp(distFromCenter / max(halfW, 1.0), 0.0, 1.0);

        // Deep calm moss-jade canal water base (#2f3b31 - #455343) with realistic grazing Fresnel
        float fresnel = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.4);
        vec3 waterBase = mix(uMidColor, uDeepColor, bankFactor * 0.65);
        vec3 fallbackRefl = mix(
          waterBase,
          uSkyColor * 0.72,
          clamp(0.12 + fresnel * 0.44 - bankFactor * 0.22, 0.05, 0.66)
        );
        fallbackRefl *= (1.0 - bankFactor * 0.08);

        vec3 col = fallbackRefl;
        if (uUseReflect > 0.5 && vReflectUv.w > 0.001) {
          vec2 ruv = vReflectUv.xy / vReflectUv.w + rippleOff;
          ruv = clamp(ruv, 0.003, 0.997);
          vec3 reflC = texture2D(uReflectMap, ruv).rgb;
          vec3 reflU = texture2D(uReflectMap, clamp(ruv + vec2(0.0, 0.0022), 0.003, 0.997)).rgb;
          vec3 reflD = texture2D(uReflectMap, clamp(ruv - vec2(0.0, 0.0022), 0.003, 0.997)).rgb;
          vec3 reflSample = reflC * 0.64 + reflU * 0.18 + reflD * 0.18;

          // Calm glassy olive-jade mirror reflection modulated naturally by viewing angle
          vec3 tintedRefl = mix(reflSample * vec3(0.84, 0.88, 0.81), uDeepColor, 0.24 + bankFactor * 0.14);
          col = mix(waterBase, tintedRefl, clamp(0.56 + fresnel * 0.34, 0.48, 0.90));
        }

        // Subtle fine directional sunlit surface shimmer (clear morning: no raindrop rings!)
        float microGlint = smoothstep(0.75, 1.35, (wave1 * 0.5 + wave3 * 0.85)) * rippleFade * (0.015 + fresnel * 0.048);
        col += uSkyColor * microGlint;
        // Soft dark architectural & stone quay wet waterline reflection shadow along 0..1.35m of both shorelines
        col = mix(col, col * vec3(0.46, 0.50, 0.43), shoreShadow * 0.80);

        // Unified FogExp2 (0.00108) + seamless far (-Z) and rear (+Z) canal horizon melt into mountain foothills!
        float expFog = 1.0 - exp(-pow(dist * 0.00108, 2.0));
        float farHorizonMelt = 1.0 - smoothstep(-365.0, -240.0, vWorldPos.z);
        float rearHorizonMelt = smoothstep(155.0, 265.0, vWorldPos.z);
        float fogAmt = clamp(max(expFog, max(farHorizonMelt * 0.92, rearHorizonMelt * 0.92)), 0.0, 0.96);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Ot(){return new Je({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new me},uColor:{value:new Z("#eceee6")}},vertexShader:`
      uniform float uTime;
      uniform vec3 uCamPos;
      attribute vec3 aOffset;
      attribute float aSpeed;
      varying float vAlpha;

      void main() {
        vec3 box = vec3(68.0, 28.0, 68.0);
        vec3 p = aOffset;
        p.y -= uTime * aSpeed;
        p.x -= uTime * 1.15;

        vec3 rel = mod(p - uCamPos + box * 0.5, box) - box * 0.5;
        vec3 worldCenter = uCamPos + rel;

        vec3 streak = position;
        streak.x += streak.y * 0.085;
        vec3 wp = worldCenter + streak;

        float dist = length(rel.xz);
        vAlpha = 0.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        if (vAlpha < 0.01) discard;
        gl_FragColor = vec4(uColor, vAlpha);
      }
    `})}function Qo(t){const f=[-.45,0,.06,.72,6,14,24,36,48,60,72,90,118,152,198,255,320,390],h=f.length-1,d=[],x=[],w=[],g=[];for(let c=0;c<=168;c++){const y=230+-590*(c/168),S=we(y),R=De(y);for(let B=0;B<=h;B++){const j=f[B],T=S+t*(R+j);let z;B===0?z=-1.65:B===1?z=-1.25:B<=10?z=U:z=Xe(T,y),d.push(T,z,y);const M=B<=1?(z-U)/2.5:j/2.5,b=y/2.5;x.push(M,b),w.push(Math.max(0,j))}}const r=h+1;for(let c=0;c<168;c++)for(let n=0;n<h;n++){const y=c*r+n,S=y+1,R=y+r,B=R+1;t>0?g.push(y,S,R,S,B,R):g.push(y,R,S,S,R,B)}const v=new mo;return v.setAttribute("position",new He(d,3)),v.setAttribute("uv",new He(x,2)),v.setAttribute("aBankDist",new He(w,1)),v.setIndex(g),v.computeVertexNormals(),v}function et(t){const f=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],h=f.length,d=[],x=[],w=[];for(let r=0;r<=96;r++){const c=51+-83*(r/96),n=we(c),y=De(c);for(let S=0;S<h;S++){const[R,B]=f[S],j=n+t*(y+R);d.push(j,B,c),x.push(S/(h-1),c/2.2)}}for(let r=0;r<96;r++)for(let v=0;v<h-1;v++){const c=r*h+v,n=c+1,y=c+h,S=y+1;t>0?w.push(c,n,y,n,S,y):w.push(c,y,n,n,y,S)}const g=new mo;return g.setAttribute("position",new He(d,3)),g.setAttribute("uv",new He(x,2)),g.setIndex(w),g.computeVertexNormals(),g}function Co(t,o,i){const l=Math.sin(t*127.1+o*311.7+i*74.7)*43758.5453;return l-Math.floor(l)}function Vo(t,o,i){const l=Math.floor(t),f=Math.floor(o),h=t-l,d=o-f,x=h*h*(3-2*h),w=d*d*(3-2*d),g=Co(l,f,i),r=Co(l+1,f,i),v=Co(l,f+1,i),c=Co(l+1,f+1,i);return g+(r-g)*x+(v-g)*w+(g-r-v+c)*x*w}function ot(t,o,i,l=4){let f=0,h=.5,d=1;for(let x=0;x<l;x++)f+=h*Vo(t*d,o*d,i+x*19.3),d*=2.04,h*=.5;return f}function tt(t,o,i,l=3){let f=0,h=.5,d=1;for(let x=0;x<l;x++){const w=Vo(t*d,o*d,i+x*23.7);f+=h*(1-Math.abs(w*2-1)),d*=2.06,h*=.5}return f}function Ho({radius:t=210,radialDepth:o=46,segsTheta:i=104,segsR:l=8,baseY:f=-2.2,centerZ:h=-35,frontPeakH:d=36,sidePeakH:x=22,backPeakH:w=24,peaks:g=[],noiseAmp:r=5.2,ridgeAmp:v=3.8,seed:c=11}){const n=[],y=[],S=[],R=new Float32Array(i+1);for(let T=0;T<=i;T++){const z=T===i?0:T/i*Math.PI*2,M=Math.cos(z),b=Math.sin(z),_=Math.pow(Math.max(0,M),1.6),m=Math.pow(Math.max(0,-M),1.4),I=Math.pow(Math.abs(b),1.4);let W=x*I+d*.44*_+w*.72*m+5.5;for(let ee=0;ee<g.length;ee++){const he=g[ee];let de=z-he.ang;for(;de>Math.PI;)de-=Math.PI*2;for(;de<-Math.PI;)de+=Math.PI*2;const Me=de<0?1:he.skew||.86,Se=de*Me/he.w;W+=he.h*Math.exp(-Se*Se*.5)}const a=Math.sin(z*3+c*1.1)*(r*.42)+Math.cos(z*5-c*.7)*(r*.3)+Math.sin(z*7+c*2.3)*(r*.18),k=(ot(M*2.8+c*.3,b*2.8-c*.2,c,4)-.5)*(r*1.35),se=(tt(M*4.8+1.2,b*4.8-.9,c+31,3)-.45)*v;R[T]=Math.max(4.5,W+a+k+se)}for(let T=0;T<=l;T++){const z=T/l,M=(z-.5)*o,b=Math.pow(Math.sin(z*Math.PI),.76);for(let _=0;_<=i;_++){const m=_===i?0:_/i*Math.PI*2,I=Math.cos(m),W=Math.sin(m),a=Math.sin(m*4+c)*(o*.22)+(Vo(I*3.2+c,W*3.2,c)-.5)*(o*.18),k=t+M+a,se=k*W,ee=h-k*I,he=R[_],de=(ot(I*5.2+z*1.4,W*5.2-z*1.1,c+53,3)-.5)*2,Me=(tt(I*7.5+z*1.8,W*7.5,c+89,2)-.45)*(v*.85),Se=Math.max(0,he*b+(de*1.9+Me)*b),be=f+Se;n.push(se,be,ee);const Ye=Math.max(0,Math.min(1,Se/Math.max(4,he))),ge=Math.max(0,Math.min(1,.5-de*.52)),Ee=Math.max(.52,Math.min(1,.7+Ye*.26-Math.max(0,-de)*.16));y.push(Ye,ge,Ee)}}const B=i+1;for(let T=0;T<l;T++)for(let z=0;z<i;z++){const M=T*B+z,b=M+1,_=M+B,m=_+1;S.push(M,b,_,b,m,_)}const j=new mo;return j.setAttribute("position",new He(n,3)),j.setAttribute("color",new He(y,3)),j.setIndex(S),j.computeVertexNormals(),j}function Zt(){const t=[],o=[],i=[],l=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let f=0;for(let d=0;d<l.length;d++){const x=l[d],w=Math.cos(x.ang),g=Math.sin(x.ang),r=-g,v=w,c=x.w*.5,n=x.h*.52,y=x.lean*.38;t.push(x.ox-r*c,0,x.oz-v*c,x.ox+r*c,0,x.oz+v*c,x.ox+w*y-r*c*.65,n,x.oz+g*y-v*c*.65,x.ox+w*y+r*c*.65,n,x.oz+g*y+v*c*.65,x.ox+w*x.lean,x.h,x.oz+g*x.lean),o.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),i.push(f+0,f+1,f+2,f+1,f+3,f+2,f+2,f+3,f+4),f+=5}const h=new mo;return h.setAttribute("position",new He(t,3)),h.setAttribute("color",new He(o,3)),h.setIndex(i),h.computeVertexNormals(),h}function Vt(){return new Je({side:Pe,uniforms:{uTime:{value:0},uRootColor:{value:new Z("#21391c")},uTipColor:{value:new Z("#5f8a3e")},uDryTipColor:{value:new Z("#828f4e")},uFogColor:{value:Re.fogColor}},vertexShader:`
      attribute vec3 color;
      attribute float aSeed;
      uniform float uTime;
      varying float vH;
      varying float vSeed;
      varying vec3 vWorldPos;

      void main() {
        vH = color.r;
        vSeed = aSeed;
        vec3 pos = position;
        vec4 wp0 = modelMatrix * instanceMatrix * vec4(pos, 1.0);
        float sway = sin(uTime * 1.45 + wp0.x * 0.45 + wp0.z * 0.35 + aSeed * 6.283) * 0.065 * vH * vH;
        wp0.x += sway;
        wp0.z += sway * 0.55;
        vWorldPos = wp0.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp0;
      }
    `,fragmentShader:`
      uniform vec3 uRootColor;
      uniform vec3 uTipColor;
      uniform vec3 uDryTipColor;
      uniform vec3 uFogColor;
      varying float vH;
      varying float vSeed;
      varying vec3 vWorldPos;

      void main() {
        vec3 tip = mix(uTipColor, uDryTipColor, smoothstep(0.55, 0.98, vSeed) * 0.65);
        vec3 col = mix(uRootColor, tip, pow(vH, 0.78));
        col *= mix(0.84, 1.14, fract(vSeed * 7.13));

        float dist = distance(cameraPosition, vWorldPos);
        float expFog = 1.0 - exp(-pow(dist * 0.00108, 2.0));
        col = mix(col, uFogColor, clamp(expFog, 0.0, 0.96));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Xt(t,o){const i=t==="low",l=Zt(),f=[];let h=20261221;const d=()=>{h=h+1831565813|0;let n=Math.imul(h^h>>>15,1|h);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},x=i?130:280;for(let n=0;n<x;n++){const y=n%2===0?-1:1,R=d()<.68?48+d()*16.5:64.5+d()*14,B=.75+Math.pow(d(),.85)*24.5;if(R<51.5&&B>2.2&&B<19.5&&d()<.62)continue;const j=we(R),T=De(R),z=j+y*(T+B),M=.85+d()*.95;f.push({x:z,y:U-.02,z:R,rotY:d()*Math.PI*2,sx:M,sy:M*(.85+d()*.55),sz:M,seed:d()})}const w=i?65:150;for(let n=0;n<w;n++){const y=n%2===0?-1:1,S=54-d()*145,R=46+d()*12,B=we(S),j=De(S),T=B+y*(j+R),z=1.05+d()*1.1;f.push({x:T,y:Xe(T,S)-.02,z:S,rotY:d()*Math.PI*2,sx:z,sy:z*(.9+d()*.55),sz:z,seed:d()})}const g=i?120:340;for(let n=0;n<g;n++){const y=n%2===0?-1:1,S=95-d()*255,R=60+Math.pow(d(),.82)*88,B=we(S),j=De(S),T=B+y*(j+R),z=1.65+d()*1.85;f.push({x:T,y:Xe(T,S)-.04,z:S,rotY:d()*Math.PI*2,sx:z*1.25,sy:z*(.75+d()*.55),sz:z*1.25,seed:d()})}const r=new Float32Array(f.length);for(let n=0;n<f.length;n++)r[n]=f[n].seed;l.setAttribute("aSeed",new xo(r,1));const v=new Ie(l,o,f.length);v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!1;const c=new so;for(let n=0;n<f.length;n++){const y=f[n];c.position.set(y.x,y.y,y.z),c.rotation.set(0,y.rotY,0),c.scale.set(y.sx,y.sy,y.sz),c.updateMatrix(),v.setMatrixAt(n,c.matrix)}return v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),{mesh:v,geo:l}}function Jt({quality:t}){const o=G.useMemo(()=>Nt(),[]),i=vo({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp"}),l=G.useMemo(()=>Vt(),[]),f=G.useMemo(()=>Xt(t,l),[t,l]),h=G.useMemo(()=>({west:Qo(-1),east:Qo(1),curbWest:et(-1),curbEast:et(1)}),[]),d=G.useMemo(()=>{Object.values(i).forEach(r=>{r.wrapS=to,r.wrapT=to,r.anisotropy=4,r.needsUpdate=!0}),i.street.colorSpace=Te,i.cobble.colorSpace=Te,i.grass.colorSpace=Te,i.map.colorSpace=Te;const g=new xe({map:i.street,roughness:.82,metalness:0,fog:!1,transparent:!1,depthWrite:!0,side:Pe});return g.customProgramCacheKey=()=>"suzhou-3layer-stone-cobble-grass-v14",g.onBeforeCompile=r=>{r.uniforms.uRoadFogColor={value:Re.fogColor},r.uniforms.uCobbleMap={value:i.cobble},r.uniforms.uGrassMap={value:i.grass},r.vertexShader=r.vertexShader.replace("#include <common>",`
          #include <common>
          attribute float aBankDist;
          varying vec3 vRoadWorldPos;
          varying vec3 vRoadWorldNorm;
          varying float vBankDist;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vec4 rwp = modelMatrix * vec4(transformed, 1.0);
          vRoadWorldPos = rwp.xyz;
          vRoadWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          vBankDist = aBankDist;
          `),r.fragmentShader=r.fragmentShader.replace("#include <common>",`
          #include <common>
          uniform vec3 uRoadFogColor;
          uniform sampler2D uCobbleMap;
          uniform sampler2D uGrassMap;
          varying vec3 vRoadWorldPos;
          varying vec3 vRoadWorldNorm;
          varying float vBankDist;

          float rHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          vec2 rHash2(vec2 p) {
            return vec2(
              fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453),
              fract(sin(dot(p, vec2(269.5, 183.3))) * 43758.5453)
            );
          }
          float rNoise(vec2 p) {
            vec2 i = floor(p); vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(rHash(i), rHash(i + vec2(1.0, 0.0)), f.x),
              mix(rHash(i + vec2(0.0, 1.0)), rHash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          // Fast 2-octave macro FBM (33% fewer fragment noise ops per ground pixel!)
          float rFbm(vec2 p) {
            return rNoise(p) * 0.66 + rNoise(p * 2.04 + vec2(13.1, 7.7)) * 0.34;
          }

          // Stochastic Tiling: 4-cell random UV offset + 180° flip smooth blending (eliminates ALL repeat cycles!)
          vec3 sampleStochastic(sampler2D tex, vec2 uv) {
            vec2 i = floor(uv);
            vec2 f = fract(uv);
            vec2 w = f * f * (3.0 - 2.0 * f);

            vec2 o00 = rHash2(i + vec2(0.0, 0.0));
            vec2 o10 = rHash2(i + vec2(1.0, 0.0));
            vec2 o01 = rHash2(i + vec2(0.0, 1.0));
            vec2 o11 = rHash2(i + vec2(1.0, 1.0));

            // Random 0° or 180° flip per cell so stone courses stay naturally parallel to canal street!
            vec2 s00 = step(0.5, o00) * 2.0 - 1.0;
            vec2 s10 = step(0.5, o10) * 2.0 - 1.0;
            vec2 s01 = step(0.5, o01) * 2.0 - 1.0;
            vec2 s11 = step(0.5, o11) * 2.0 - 1.0;

            vec2 ddx = dFdx(uv);
            vec2 ddy = dFdy(uv);

            vec3 c00 = textureGrad(tex, uv * s00 + o00, ddx * s00, ddy * s00).rgb;
            vec3 c10 = textureGrad(tex, uv * s10 + o10, ddx * s10, ddy * s10).rgb;
            vec3 c01 = textureGrad(tex, uv * s01 + o01, ddx * s01, ddy * s01).rgb;
            vec3 c11 = textureGrad(tex, uv * s11 + o11, ddx * s11, ddy * s11).rgb;

            return mix(mix(c00, c10, w.x), mix(c01, c11, w.x), w.y);
          }
          `).replace("#include <map_fragment>",`
          float isWall = 1.0 - smoothstep(0.45, 0.78, abs(vRoadWorldNorm.y));
          // Enlarged 5.8m x 5.8m scale (~0.55x previous density) so each carved stone matches real human/building scale!
          vec2 uvFlat = vec2(vRoadWorldPos.x / 5.8, vRoadWorldPos.z / 5.8);
          vec2 uvWall = vec2(vRoadWorldPos.z / 4.2, vRoadWorldPos.y / 2.6);
          vec3 flatStoch = sampleStochastic(map, uvFlat);
          vec3 wallSample = texture2D(map, uvWall).rgb;
          vec3 stoneTex = mix(flatStoch, wallSample, isWall);

          // Lower contrast & create visual recession (soften harsh dark joints so ground supports white walls!)
          float rawStoneLum = dot(flatStoch, vec3(0.299, 0.587, 0.114));
          // Height proxy from bluestone albedo: dark recessed mortar cracks = 0.0, raised stone slab tops = 1.0!
          float stoneHeight = smoothstep(0.032, 0.22, rawStoneLum);

          float stoneLum = dot(stoneTex, vec3(0.299, 0.587, 0.114));
          stoneTex = mix(stoneTex, vec3(stoneLum), 0.18);
          // Lift dead-black crevice contrast softly toward calm slate midtone while calming overall value
          stoneTex = mix(vec3(0.052, 0.058, 0.056), stoneTex, 0.76) * 0.88;

          // 15m-25m world-coordinate macro FBM for organic brightness & dry/wet color-temperature shift
          float macroLum = rFbm(vRoadWorldPos.xz * 0.048);
          float macroWet = rFbm(vRoadWorldPos.xz * 0.066 + vec2(9.2, 4.1));
          vec3 dryWetTint = mix(vec3(1.04, 1.02, 0.98), vec3(0.74, 0.83, 0.80), smoothstep(0.32, 0.74, macroWet));
          stoneTex *= mix(0.76, 1.06, macroLum) * dryWetTint;

          // Natural waterside 0..1.35m edge & quay wall darkening
          float shoreDamp = (1.0 - smoothstep(0.0, 1.35 + (macroWet - 0.5) * 0.4, vBankDist)) * 0.38;
          float wallDamp = (1.0 - smoothstep(-0.15, 0.88, vRoadWorldPos.y)) * 0.50 * isWall;
          stoneTex *= (1.0 - clamp(max(shoreDamp, wallDamp), 0.0, 0.58));

          // Organic 3-layer ground zones:
          //   Layer 1: Neat town bluestone paving (street)
          //   Layer 2: Broken weathered river cobbles/gravel & moss near houses & riverbanks (cobble)
          //   Layer 3: Pure rain-wet wild Jiangnan grass meadow (grass)
          float edgeNoise = (rFbm(vRoadWorldPos.xz * 0.14) - 0.5) * 4.6;
          float clumpNoise = rFbm(vRoadWorldPos.xz * 0.42 + vec2(5.4, 2.9));

          // Align cobble/grass meadow cleanly just outside the 50m dense REAL Hunyuan 3D ancient town!
          float cobbleNear  = smoothstep(52.0, 62.0, vRoadWorldPos.z + edgeNoise * 1.15);
          float cobbleLat   = smoothstep(45.0, 53.0, vBankDist + edgeNoise);
          float cobbleFar   = 1.0 - smoothstep(-80.0, -68.0, vRoadWorldPos.z + edgeNoise);
          float cobbleRiver = (1.0 - smoothstep(0.15, 1.35, vBankDist + (clumpNoise - 0.5) * 0.7)) * 0.62;
          float cobbleZone  = clamp(max(max(cobbleNear, cobbleLat), max(cobbleFar, cobbleRiver)), 0.0, 1.0);

          float grassLat  = smoothstep(51.0, 61.0, vBankDist + edgeNoise);
          float grassFar  = 1.0 - smoothstep(-86.0, -74.0, vRoadWorldPos.z + edgeNoise);
          float grassNear = smoothstep(58.0, 70.0, vRoadWorldPos.z + edgeNoise * 1.25);
          float grassZone = clamp(max(grassLat, max(grassFar, grassNear)), 0.0, 1.0);

          // Sample Layer 2 (broken river cobbles & moss) and Layer 3 (pure wild grass) with Stochastic Tiling
          vec3 cobbleRaw = sampleStochastic(uCobbleMap, vRoadWorldPos.xz / 4.6);
          float cobbleLum = dot(cobbleRaw, vec3(0.299, 0.587, 0.114));
          float cobbleHeight = smoothstep(0.035, 0.24, cobbleLum);
          vec3 cobbleTex = cobbleRaw * mix(0.76, 1.08, macroLum) * dryWetTint;
          cobbleTex *= (1.0 - clamp(shoreDamp * 0.85, 0.0, 0.45));

          // Multi-scale lush sunlit Jiangnan spring meadow (crisp at eye-level AND rich grassy grain from high aerial view!)
          float gDist = distance(cameraPosition, vRoadWorldPos);
          vec3 gTexFine = sampleStochastic(uGrassMap, vRoadWorldPos.xz / 5.4);
          vec3 gTexMid = texture2D(uGrassMap, vRoadWorldPos.xz / 21.0 + vec2(3.1, 7.4)).rgb;
          vec3 gTexFar = texture2D(uGrassMap, vRoadWorldPos.xz / 58.0 + vec2(11.2, 2.8)).rgb;
          float gAerial = smoothstep(32.0, 140.0, gDist);
          vec3 grassSample = mix(gTexFine, gTexMid * 0.62 + gTexFar * 0.38, gAerial * 0.72);
          float gGrain = dot(grassSample, vec3(0.299, 0.587, 0.114));
          float meadowSwale = rFbm(vRoadWorldPos.xz * 0.022 + vec2(4.3, 1.7));
          float meadowPatch = rFbm(vRoadWorldPos.xz * 0.085 + vec2(12.6, 8.9));
          float meadowTuft = rNoise(vRoadWorldPos.xz * 0.34 + vec2(2.1, 6.4));
          // Natural spring-grass linear palette (deep shaded clover -> rich meadow green -> warm sunlit grass -> sparse dry sedge)
          vec3 gDeep = vec3(0.072, 0.148, 0.048);
          vec3 gLush = vec3(0.132, 0.242, 0.068);
          vec3 gSun  = vec3(0.215, 0.325, 0.095);
          vec3 gDry  = vec3(0.245, 0.268, 0.118);
          vec3 meadowCol = mix(gDeep, gLush, smoothstep(0.22, 0.72, meadowSwale));
          meadowCol = mix(meadowCol, gSun, smoothstep(0.42, 0.86, meadowPatch * 0.65 + macroLum * 0.35) * 0.78);
          meadowCol = mix(meadowCol, gDry, smoothstep(0.68, 0.92, meadowPatch * 0.6 + (1.0 - macroWet) * 0.4) * 0.22);
          // Inject real high-frequency blade/tuft texture contrast & gentle wind-swept mowing/contour variation
          float grainMod = clamp(0.72 + (gGrain - 0.16) * 2.1 + (meadowTuft - 0.5) * 0.28, 0.58, 1.38);
          vec3 grassTex = meadowCol * grainMod;
          // Soft organic dappled canopy shade right under the outer woodland belt (d = 50..78m)
          float beltShade = smoothstep(46.0, 58.0, vBankDist) * (1.0 - smoothstep(68.0, 86.0, vBankDist)) * (0.28 + 0.16 * meadowPatch);
          grassTex *= (1.0 - beltShade) * (1.0 - shoreDamp * 0.42);

          // STEP A: Height-Lerp Layer 1 (Bluestone) -> Layer 2 (Broken River Cobble / Gravel + Moss)
          float cobbleAdv = cobbleZone * 1.18 + (clumpNoise - 0.5) * 0.36;
          float cobbleMask = smoothstep(stoneHeight - 0.16, stoneHeight + 0.14, cobbleAdv) * (1.0 - isWall * 0.82);
          vec3 stoneOrCobble = mix(stoneTex, cobbleTex, cobbleMask);
          float combinedStoneH = mix(stoneHeight, cobbleHeight, cobbleMask);

          // STEP B: Height-Lerp Crack-First Layer 2 (Cobble) -> Layer 3 (Pure Wild Grass Meadow!)
          float crackCreep = smoothstep(0.02, 0.45, grassZone) * (1.0 - smoothstep(0.05, 0.42, combinedStoneH));
          float grassAdvance = grassZone * 1.24 + (clumpNoise - 0.5) * 0.42;
          float heightMask = smoothstep(combinedStoneH - 0.15, combinedStoneH + 0.11, grassAdvance);
          float finalGrassMask = clamp(max(heightMask, crackCreep * 0.90), 0.0, 1.0) * (1.0 - isWall * 0.90);

          // Subtle damp-earth contact shadow rim where grass hugs raised cobble/flagstone edges
          float edgeRim = heightMask * (1.0 - heightMask) * 4.0;
          stoneOrCobble *= (1.0 - edgeRim * 0.24);
          diffuseColor.rgb = mix(stoneOrCobble, grassTex, finalGrassMask);
          `).replace("#include <tonemapping_fragment>",`
          float rDist = distance(cameraPosition, vRoadWorldPos);
          float rExpFog = 1.0 - exp(-pow(rDist * 0.00108, 2.0));
          float rOuter = smoothstep(235.0, 365.0, vBankDist);
          float rFarZ = 1.0 - smoothstep(-355.0, -245.0, vRoadWorldPos.z);
          float rNearZ = smoothstep(160.0, 270.0, vRoadWorldPos.z);
          float fogFinal = clamp(max(rExpFog, max(rOuter * 0.88, max(rFarZ * 0.90, rNearZ * 0.90))), 0.0, 0.94);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uRoadFogColor, fogFinal);
          #include <tonemapping_fragment>
          `)},g.needsUpdate=!0,g},[i]),x=G.useMemo(()=>{const g=new xe({color:"#adb3ad",map:i.map,normalMap:i.normalMap,normalScale:new je(1,1),roughnessMap:i.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Pe});return g.customProgramCacheKey=()=>"suzhou-weathered-curb-v3",g.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          `),r.fragmentShader=r.fragmentShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          float curbHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float curbNoise(vec2 p) {
            vec2 i = floor(p); vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(curbHash(i), curbHash(i + vec2(1.0, 0.0)), f.x),
              mix(curbHash(i + vec2(0.0, 1.0)), curbHash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          `).replace("#include <map_fragment>",`
          vec3 cTex = texture2D(map, vec2(vCurbWorldPos.z / 2.25, (vCurbWorldPos.x + vCurbWorldPos.y) / 2.25)).rgb;
          float cLum = dot(cTex, vec3(0.299, 0.587, 0.114));
          vec3 cStone = mix(cTex, vec3(cLum), 0.25);
          float mottle = curbNoise(vCurbWorldPos.xz * 0.32) * 0.6 + curbNoise(vCurbWorldPos.xz * 0.95) * 0.4;
          float damp = 1.0 - smoothstep(0.84, 1.05, vCurbWorldPos.y);
          cStone *= mix(0.78, 1.02, mottle);
          cStone = mix(cStone, cStone * vec3(0.66, 0.74, 0.66), clamp(0.22 + damp * 0.36, 0.0, 0.58));
          diffuseColor.rgb *= cStone;
          `)},g.needsUpdate=!0,g},[i]),w=G.useMemo(()=>{const g=Ho({radius:235,radialDepth:68,segsTheta:108,segsR:7,baseY:-2.5,centerZ:-30,frontPeakH:26,sidePeakH:20,backPeakH:20,noiseAmp:5.8,ridgeAmp:4.4,seed:13,peaks:[{ang:-.48,h:20,w:.24,skew:.84},{ang:.46,h:19,w:.26,skew:.86},{ang:-1.45,h:15,w:.34,skew:.9},{ang:1.52,h:15.5,w:.32,skew:.88},{ang:2.75,h:14,w:.36,skew:.92},{ang:-2.6,h:14,w:.38,skew:.9}]}),r=Ho({radius:315,radialDepth:82,segsTheta:108,segsR:7,baseY:-2.8,centerZ:-30,frontPeakH:39,sidePeakH:29,backPeakH:28,noiseAmp:7.2,ridgeAmp:5.6,seed:29,peaks:[{ang:-.22,h:30,w:.22,skew:.8},{ang:.42,h:26,w:.24,skew:.84},{ang:-.95,h:21,w:.28,skew:.88},{ang:1.15,h:21.5,w:.3,skew:.86},{ang:-2.05,h:19,w:.34,skew:.92},{ang:2.25,h:19.5,w:.32,skew:.9}]}),v=Ho({radius:405,radialDepth:96,segsTheta:96,segsR:7,baseY:-3,centerZ:-30,frontPeakH:54,sidePeakH:40,backPeakH:36,noiseAmp:8.6,ridgeAmp:6.4,seed:47,peaks:[{ang:.14,h:36,w:.24,skew:.82},{ang:-.58,h:30,w:.26,skew:.86},{ang:.88,h:26,w:.28,skew:.88},{ang:-1.65,h:24,w:.35,skew:.9},{ang:1.78,h:24.5,w:.34,skew:.92},{ang:3.02,h:23,w:.38,skew:.9}]}),c=Bo({vegColor:"#3f5f49",rockColor:"#587670",crestColor:"#6e8e8d",rockStrength:.6,footMinY:-1,footMaxY:8.5,waistMinY:10,waistMaxY:22,wispOpacity:.16,wispSpeed:.006,layerFade:.06,brushScale:.036}),n=Bo({vegColor:"#5e8291",rockColor:"#7698a8",crestColor:"#8fb0c0",rockStrength:.44,footMinY:0,footMaxY:12,waistMinY:15,waistMaxY:30,wispOpacity:.14,wispSpeed:-.005,layerFade:.18,brushScale:.026}),y=Bo({vegColor:"#8baec4",rockColor:"#a0bfd2",crestColor:"#b4cfe0",rockStrength:.26,footMinY:1,footMaxY:16,waistMinY:22,waistMaxY:40,wispOpacity:.12,wispSpeed:.004,layerFade:.34,brushScale:.018});return[{geo:g,mat:c,pos:[0,0,0]},{geo:r,mat:n,pos:[0,0,0]},{geo:v,mat:y,pos:[0,0,0]}]},[]);return fo(g=>{const r=g.clock.elapsedTime;o.uniforms.uTime.value=r,l.uniforms.uTime.value=r;for(let v=0;v<w.length;v++)w[v].mat.uniforms.uTime.value=r}),e.jsxs("group",{name:"TaihuHillsAndSky",children:[e.jsx("mesh",{material:o,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:g=>g.layers.enable(1),children:e.jsx("sphereGeometry",{args:[90,32,20]})}),e.jsx("mesh",{geometry:h.west,material:d,castShadow:!1,receiveShadow:!1,onUpdate:g=>g.layers.enable(1)}),e.jsx("mesh",{geometry:h.east,material:d,castShadow:!1,receiveShadow:!1,onUpdate:g=>g.layers.enable(1)}),e.jsx("mesh",{geometry:h.curbWest,material:x,castShadow:!1,receiveShadow:!1,onUpdate:g=>g.layers.enable(1)}),e.jsx("mesh",{geometry:h.curbEast,material:x,castShadow:!1,receiveShadow:!1,onUpdate:g=>g.layers.enable(1)}),e.jsx("primitive",{object:f.mesh}),w.map((g,r)=>e.jsx("mesh",{geometry:g.geo,material:g.mat,position:g.pos,castShadow:!1,receiveShadow:!1,onUpdate:v=>v.layers.enable(1)},r))]})}const oe="assets/draco/";function Io(t){let o=null;return t.traverse(i=>{!o&&i.isMesh&&i.geometry&&(o={geometry:i.geometry,material:i.material})}),o}function Kt(t){let o=t>>>0;return function(){o|=0,o=o+1831565813|0;let i=Math.imul(o^o>>>15,1|o);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function qt(t=1,o=1,i=2,l=!1){const f=[],h=[],d=[];let g=0;for(let v=0;v<i;v++){const c=v/i*Math.PI+(v===1?.14:0),n=Math.cos(c),y=Math.sin(c);for(let R=0;R<=4;R++){const B=R/4,j=B*o;for(let T=0;T<=4;T++){const z=T/4,M=(z-.5)*t,b=Math.sin(z*Math.PI)*.12*t+Math.sin(B*Math.PI)*.06*o,_=M*n-b*y,m=M*y+b*n;f.push(_,j,m),h.push(z,B)}}const S=5;for(let R=0;R<4;R++)for(let B=0;B<4;B++){const j=g+R*S+B,T=j+1,z=j+S,M=z+1;d.push(j,T,z,T,M,z)}g+=5*5}if(l){const c=[{baseY:o*.48,domeH:o*.24,span:t*1.02,rot:0},{baseY:o*.66,domeH:o*.22,span:t*.86,rot:.78}];for(const n of c){const y=Math.cos(n.rot),S=Math.sin(n.rot);for(let B=0;B<=4;B++){const j=B/4;for(let T=0;T<=4;T++){const z=T/4,M=(z-.5)*n.span,b=(j-.5)*n.span,_=M*y-b*S,m=M*S+b*y,I=Math.min(1,Math.hypot(z-.5,j-.5)*1.45),W=n.baseY+Math.cos(I*Math.PI*.5)*n.domeH;f.push(_,W,m),h.push(.08+z*.84,.34+j*.6)}}const R=5;for(let B=0;B<4;B++)for(let j=0;j<4;j++){const T=g+B*R+j,z=T+1,M=T+R,b=M+1;d.push(T,M,z,z,M,b)}g+=5*5}}const r=new mo;return r.setAttribute("position",new He(f,3)),r.setAttribute("uv",new He(h,2)),r.setIndex(d),r}function ye(t,o=.52,i=1){const l=t.attributes.position;t.computeBoundingBox();const f=t.boundingBox.min.y,h=Math.max(f+1e-4,t.boundingBox.max.y),d=new Float32Array(l.count*3);for(let x=0;x<l.count;x++){const w=(l.getY(x)-f)/(h-f),g=o+(i-o)*Math.pow(Math.max(0,Math.min(1,w)),.7);d[x*3]=g,d[x*3+1]=g,d[x*3+2]=g}return t.setAttribute("color",new lt(d,3)),t}const st=[new Z("#e8e6de"),new Z("#dbd8ce"),new Z("#cfd2cc"),new Z("#e2ddd1"),new Z("#c8cbc5"),new Z("#d6d1c6"),new Z("#e4e2da"),new Z("#d1d3cd"),new Z("#cac7bd")];let Po=null;function $t(){if(Po)return Po;const t=document.createElement("canvas");t.width=128,t.height=128;const o=t.getContext("2d"),i=o.createRadialGradient(64,64,16,64,64,62);i.addColorStop(0,"rgba(28, 34, 32, 0.54)"),i.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),i.addColorStop(1,"rgba(28, 34, 32, 0.0)"),o.fillStyle=i,o.fillRect(0,0,128,128);const l=new nt(t);return l.colorSpace=Te,Po=new it({map:l,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Po}function Ae({gltfScene:t,placements:o,cacheKey:i,waterDamp:l=.24,brightness:f=1.12,sinkOffset:h=.05,addFoundationPlinth:d=!1,addContactShadow:x=!1,plinthMat:w=null,bluestoneMap:g=null,floorBlendMaxY:r=-1,overrideMaterial:v=null}){const c=G.useMemo(()=>{const n=Io(t);if(!n||!o.length)return null;n.geometry.boundingBox||n.geometry.computeBoundingBox(),n.geometry.boundingSphere||n.geometry.computeBoundingSphere();const y=n.geometry.boundingBox,S=y?y.min.y:0,R=y?y.max.x-y.min.x:10,B=y?y.max.y-y.min.y:8,j=y?y.max.z-y.min.z:10,T=n.geometry.boundingSphere?n.geometry.boundingSphere.radius:Math.hypot(R,B,j)*.5,z=Ro(v||n.material,{fogStart:66,fogEnd:305,waterDamp:l,brightness:f,bluestoneMap:g,floorBlendMaxY:r,cacheKey:i}),M=Array.from({length:12},(a,k)=>({list:[],reflect:k<2}));for(let a=0;a<o.length;a++){const k=o[a],se=(k.side!==void 0?k.side>0:k.x>=0)?1:0,ee=k.z>=10?0:k.z>=-50?2:4,he=k.tier!==void 0&&k.tier>=2?6:0;M[he+ee+se].list.push({p:k,origIdx:a})}const b=[],_=[z],m=x?new rt(1,1):null;m&&(m.rotateX(-Math.PI*.5),_.push(m));const I=d&&w?new Ue(1,1,1):null;I&&_.push(I);const W=new so;for(let a=0;a<M.length;a++){const k=M[a];if(!k.list.length)continue;const se=new Ie(n.geometry,z,k.list.length);se.castShadow=!1,se.receiveShadow=!1,k.reflect&&se.layers.enable(1);const ee=m?new Ie(m,$t(),k.list.length):null;ee&&(ee.castShadow=!1,ee.receiveShadow=!1,ee.renderOrder=2);const he=I?new Ie(I,w,k.list.length):null;he&&(he.castShadow=!1,he.receiveShadow=!1,k.reflect&&he.layers.enable(1));let de=1/0,Me=-1/0,Se=1/0,be=-1/0,Ye=1/0,ge=-1/0,Ee=1;for(let F=0;F<k.list.length;F++){const{p:Y,origIdx:Ce}=k.list[F],ne=Y.y!==void 0?Y.y:U,ae=ne-S*Y.sy-h;W.position.set(Y.x,ae,Y.z),W.rotation.set(0,Y.rotY,0),W.scale.set(Y.sx,Y.sy,Y.sz),W.updateMatrix(),se.setMatrixAt(F,W.matrix),se.setColorAt(F,st[Ce%st.length]);const Ke=Math.max(Y.sx,Y.sy,Y.sz);if(Ke>Ee&&(Ee=Ke),Y.x<de&&(de=Y.x),Y.x>Me&&(Me=Y.x),ae<Se&&(Se=ae),ae+B*Y.sy>be&&(be=ae+B*Y.sy),Y.z<Ye&&(Ye=Y.z),Y.z>ge&&(ge=Y.z),ee){const re=Math.max(U,ne);W.position.set(Y.x,re+.014,Y.z),W.rotation.set(0,Y.rotY,0),W.scale.set(R*Y.sx*1.16,1,j*Y.sz*1.16),W.updateMatrix(),ee.setMatrixAt(F,W.matrix)}he&&(W.position.set(Y.x,ne-.725+.03,Y.z),W.rotation.set(0,Y.rotY,0),W.scale.set(R*Y.sx*1.05,1.45,j*Y.sz*1.05),W.updateMatrix(),he.setMatrixAt(F,W.matrix))}se.instanceMatrix.needsUpdate=!0,se.instanceColor&&(se.instanceColor.needsUpdate=!0);const eo=.5*(de+Me),Be=.5*(Se+be),Le=.5*(Ye+ge),io=Math.hypot(Me-eo,be-Be,ge-Le)+T*Ee+2;se.boundingSphere=new kt(new me(eo,Be,Le),io),se.frustumCulled=!0,he&&(he.instanceMatrix.needsUpdate=!0,he.boundingSphere=se.boundingSphere.clone(),he.frustumCulled=!0,b.push(he),_.push(he)),ee&&(ee.instanceMatrix.needsUpdate=!0,ee.boundingSphere=se.boundingSphere.clone(),ee.frustumCulled=!0,b.push(ee),_.push(ee)),b.push(se),_.push(se)}return{meshes:b,disposables:_}},[t,o,i,l,f,h,d,x,w,g,r,v]);return G.useEffect(()=>()=>{c&&c.disposables.forEach(n=>n.dispose())},[c]),c?e.jsx(e.Fragment,{children:c.meshes.map((n,y)=>e.jsx("primitive",{object:n},y))}):null}function Qt({propsData:t,stoneMat:o,clayMat:i,wallMat:l,tileMat:f,timberMat:h,glowMat:d}){const x=G.useMemo(()=>{const w=[],g=[],r=new so,v=(z,M,b,_={})=>{if(!b||!b.length)return z.dispose(),null;if(!_.skipSeed){const I=new Float32Array(b.length);for(let W=0;W<b.length;W++)I[W]=W*.381966%1;z.setAttribute("aInstanceSeed",new xo(I,1))}const m=new Ie(z,M,b.length);m.frustumCulled=!1,_.reflect&&m.layers.enable(1);for(let I=0;I<b.length;I++){const W=b[I];r.position.set(W.x,W.y,W.z),r.rotation.set(0,W.rotY||0,0);const a=W.scale||1;r.scale.set(W.sx||a,W.sy||a,W.sz||a),r.updateMatrix(),m.setMatrixAt(I,r.matrix),_.colors&&_.colors.length&&m.setColorAt(I,_.colors[I%_.colors.length])}return m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),w.push(z,m),g.push(m),m},c=ye(new Ze(.11,.14,.74,8),.55,1);c.translate(0,.35,0),v(c,o,t.bollards);const n=ye(new Ue(1.65,.13,.44),.75,1);n.translate(0,.44,0),v(n,o,t.benches);const y=ye(new Ue(1.18,.38,.32),.45,.85);y.translate(0,.19,0),v(y,o,t.benches);const S=[new je(0,0),new je(.24,0),new je(.36,.24),new je(.38,.46),new je(.31,.62),new je(.34,.67),new je(.27,.67),new je(.25,.56)],R=ye(new jt(S,12),.48,.96);v(R,i,t.jars);const B=ye(new Ze(.13,.21,1.12,6),.52,.95);B.translate(0,.56,0),v(B,o,t.lanterns);const j=ye(new Ao(.36,.26,6),.65,1);j.translate(0,1.48,0),v(j,o,t.lanterns);const T=new Ze(.16,.14,.3,6);if(T.translate(0,1.24,0),v(T,d,t.lanterns),t.wells&&t.wells.length){const z=ye(new Ue(2.3,.14,2.3),.52,.92);z.translate(0,.07,0),v(z,o,t.wells);const M=ye(new Ze(.68,.76,.74,8),.48,.96);M.translate(0,.46,0),v(M,o,t.wells);const b=ye(new Tt(.6,.1,6,8),.62,1);b.rotateX(Math.PI*.5),b.translate(0,.83,0),v(b,o,t.wells);const _=new Wt(.52,8);_.rotateX(-Math.PI*.5),_.translate(0,.76,0);const m=new xe({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});w.push(m),v(_,m,t.wells)}if(t.rockeries&&t.rockeries.length){const z=ye(new So(1.45,1),.45,.88);z.scale(1.25,.52,1.08),z.translate(0,.48,0),v(z,o,t.rockeries);const M=ye(new So(.92,1),.56,1);M.scale(.86,1.55,.72),M.rotateY(.45),M.translate(-.18,1.65,.08),v(M,o,t.rockeries);const b=ye(new So(.72,1),.52,.96);b.scale(.95,1.15,.82),b.rotateZ(-.22),b.translate(.68,1.15,-.24),v(b,o,t.rockeries)}if(t.wallPiers&&t.wallPiers.length&&l&&f){const z=ye(new Ue(.56,2.48,.56),.54,1);z.translate(0,1.24,0),v(z,l,t.wallPiers,{reflect:!0});const M=ye(new Ao(.52,.28,4),.62,1);M.rotateY(Math.PI*.25),M.translate(0,2.6,0),v(M,f,t.wallPiers,{reflect:!0})}if(t.flowerbeds&&t.flowerbeds.length){const z=new xe({color:"#303628",roughness:.96,metalness:0,fog:!0});w.push(z);const M=ye(new Ue(2.35,.44,1.22),.52,.96);M.translate(0,.22,0),v(M,o,t.flowerbeds);const b=new Ue(2.05,.46,.92);b.translate(0,.23,0),v(b,z,t.flowerbeds,{skipSeed:!0})}if(t.teaSets&&t.teaSets.length){const z=ye(new Ze(.58,.56,.11,12),.72,1);z.translate(0,.72,0),v(z,o,t.teaSets);const M=ye(new Ze(.18,.26,.68,8),.45,.88);M.translate(0,.34,0),v(M,o,t.teaSets);const b=[];for(const m of t.teaSets){const I=.86*(m.scale||1);for(let W=0;W<4;W++){const a=(m.rotY||0)+W*Math.PI*.5+.35;b.push({x:m.x+Math.cos(a)*I,y:m.y,z:m.z+Math.sin(a)*I,scale:m.scale||1})}}const _=ye(new Ze(.21,.19,.42,10),.55,.96);_.translate(0,.21,0),v(_,o,b)}if(t.canopies&&t.canopies.length&&h){const z=[];for(const I of t.canopies){const W=I.scale||1,a=Math.cos(I.rotY||0),k=Math.sin(I.rotY||0);for(const[se,ee]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])z.push({x:I.x+(se*a+ee*k)*W,y:I.y,z:I.z+(-se*k+ee*a)*W,scale:W})}const M=ye(new Ze(.048,.058,2.38,6),.48,.92);M.translate(0,1.19,0),v(M,h,z);const b=new xe({color:"#ffffff",roughness:.9,metalness:0,side:Pe,fog:!0});w.push(b);const _=[new Z("#d0c9b6"),new Z("#526675"),new Z("#c5beaa"),new Z("#6b6254")],m=new Ao(2.15,.52,4);m.rotateY(Math.PI*.25),m.scale(1.12,1,.96),m.translate(0,2.52,0),v(m,b,t.canopies,{skipSeed:!0,colors:_,reflect:!0})}if(t.planters&&t.planters.length){const z=ye(new Ze(.32,.22,.42,10),.48,.95);z.translate(0,.21,0),v(z,i,t.planters);const M=new xe({color:"#4e7037",roughness:.92,metalness:0,fog:!0});w.push(M);const b=new So(.34,1);b.scale(1.05,.85,1.05),b.translate(0,.58,0),v(b,M,t.planters,{skipSeed:!0,colors:[new Z("#567a3d"),new Z("#456531"),new Z("#648646")]})}if(t.crates&&t.crates.length&&h){const z=ye(new Ue(.76,.52,.56),.46,.92);z.translate(0,.26,0),v(z,h,t.crates)}return{meshes:g,disposables:w}},[t,o,i,l,f,h,d]);return G.useEffect(()=>()=>{x.disposables.forEach(w=>w.dispose())},[x]),e.jsx(e.Fragment,{children:x.meshes.map((w,g)=>e.jsx("primitive",{object:w},g))})}function ko({placements:t,material:o,width:i,height:l,crossCount:f=2,reflect:h=!1,addCanopyCap:d=!1}){const x=G.useMemo(()=>{if(!t.length)return null;const w=qt(i,l,f,d),g=new Float32Array(t.length);for(let c=0;c<t.length;c++)g[c]=t[c].seed??c*.6180339%1;w.setAttribute("aInstanceSeed",new xo(g,1));const r=new Ie(w,o,t.length);r.frustumCulled=!1,r.castShadow=!1,r.receiveShadow=!1,h&&r.layers.enable(1);const v=new so;for(let c=0;c<t.length;c++){const n=t[c];v.position.set(n.x,n.y,n.z),v.rotation.set(n.tiltX||0,n.rotY,n.tiltZ||0),v.scale.set(n.sx,n.sy,n.sz),v.updateMatrix(),r.setMatrixAt(c,v.matrix)}return r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere(),{mesh:r,geo:w}},[t,o,i,l,f,d]);return G.useEffect(()=>()=>{x&&(x.mesh.dispose(),x.geo.dispose())},[x]),x?e.jsx("primitive",{object:x.mesh}):null}function es({gltfScene:t,placements:o,albedoMap:i,normalMap:l}){const f=G.useMemo(()=>{if(!o||!o.length||!t)return null;const h=[];if(t.traverse(c=>{c.isMesh&&c.geometry&&h.push(c.geometry)}),!h.length)return null;const d=new xe({color:"#a8a497",map:i,normalMap:l,normalScale:new je(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),x=h.map(()=>[]);for(let c=0;c<o.length;c++){const n=o[c];x[(n.variant||0)%h.length].push(n)}const w=[],g=[d],r=new so,v=[new Z("#b4b0a2"),new Z("#9e9b8f"),new Z("#aca696"),new Z("#919288")];for(let c=0;c<x.length;c++){const n=x[c];if(!n.length)continue;const y=new Ie(h[c],d,n.length);y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1,y.layers.enable(1);for(let S=0;S<n.length;S++){const R=n[S];r.position.set(R.x,R.y,R.z),r.rotation.set(R.rx||0,R.rotY||0,R.rz||0),r.scale.set(R.sx,R.sy,R.sz),r.updateMatrix(),y.setMatrixAt(S,r.matrix),y.setColorAt(S,v[(S+c)%v.length])}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),w.push(y),g.push(y)}return{meshes:w,disposables:g}},[t,o,i,l]);return G.useEffect(()=>()=>{f&&f.disposables.forEach(h=>h.dispose())},[f]),f?e.jsx(e.Fragment,{children:f.meshes.map((h,d)=>e.jsx("primitive",{object:h},d))}):null}function os({placements:t}){const o=G.useMemo(()=>{if(!t||!t.length)return null;const i=new Ze(.028,.044,1,5);i.translate(0,.5,0);const l=new xe({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),f=new Ie(i,l,t.length);f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,f.layers.enable(1);const h=new so,d=[new Z("#698842"),new Z("#567437"),new Z("#79964e"),new Z("#4f6c35")];for(let x=0;x<t.length;x++){const w=t[x];h.position.set(w.x,w.y,w.z),h.rotation.set(w.tiltX||0,w.rotY||0,w.tiltZ||0),h.scale.set(w.thick||1,w.h,w.thick||1),h.updateMatrix(),f.setMatrixAt(x,h.matrix),f.setColorAt(x,d[x%d.length])}return f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),{mesh:f,geo:i,mat:l}},[t]);return G.useEffect(()=>()=>{o&&(o.mesh.dispose(),o.geo.dispose(),o.mat.dispose())},[o]),o?e.jsx("primitive",{object:o.mesh}):null}function ts({posts:t,spans:o,stoneMat:i}){const l=G.useMemo(()=>{if((!t||!t.length)&&(!o||!o.length))return null;const f=[],h=[],d=new so;if(t.length){const x=new Ue(.18,.78,.18);x.translate(0,.39,0);const w=new Ie(x,i,t.length);w.castShadow=!1,w.receiveShadow=!1,w.frustumCulled=!1,w.layers.enable(1);for(let g=0;g<t.length;g++){const r=t[g];d.position.set(r.x,r.y,r.z),d.rotation.set(0,r.rotY,0),d.scale.set(1,1,1),d.updateMatrix(),w.setMatrixAt(g,d.matrix)}w.instanceMatrix.needsUpdate=!0,f.push(w),h.push(x,w)}if(o.length){const x=new Ue(.14,.13,1),w=new Ue(.22,.16,1),g=new Ie(x,i,o.length),r=new Ie(w,i,o.length);g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,g.layers.enable(1),r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.layers.enable(1);for(let v=0;v<o.length;v++){const c=o[v];d.position.set(c.x,c.y+.64,c.z),d.rotation.set(0,c.rotY,0),d.scale.set(1,1,c.len),d.updateMatrix(),g.setMatrixAt(v,d.matrix),d.position.set(c.x,c.y+.08,c.z),d.rotation.set(0,c.rotY,0),d.scale.set(1,1,c.len),d.updateMatrix(),r.setMatrixAt(v,d.matrix)}g.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,f.push(g,r),h.push(x,w,g,r)}return{meshes:f,disposables:h}},[t,o,i]);return G.useEffect(()=>()=>{l&&l.disposables.forEach(f=>f.dispose())},[l]),l?e.jsx(e.Fragment,{children:l.meshes.map((f,h)=>e.jsx("primitive",{object:f},h))}):null}function ss({boatMesh:t,count:o=3}){const i=G.useRef(null),l=t?t.minY:0,f=G.useMemo(()=>{const v=(S,R)=>{const B=we(S),j=Math.exp(-Math.pow((S-15)/6.2,2)),T=Math.exp(-Math.pow((S+14.5)/6.2,2)),z=Math.max(j,T),M=R*1.95*(1-z);return new me(B+M,0,S)},c=[];for(let S=66;S>=-24;S-=6)c.push(v(S,1));const n=we(-30);c.push(new me(n+2.6,0,-28.6)),c.push(new me(n+2.1,0,-32.2)),c.push(new me(n+0,0,-33.4)),c.push(new me(n-2.1,0,-32.2)),c.push(new me(n-2.6,0,-28.6));for(let S=-24;S<=66;S+=6)c.push(v(S,-1));const y=we(71);return c.push(new me(y-2.5,0,69.8)),c.push(new me(y-2,0,73.4)),c.push(new me(y+0,0,74.6)),c.push(new me(y+2,0,73.4)),c.push(new me(y+2.5,0,69.8)),new Lo(c,!0,"centripetal",.5)},[]),h=G.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,o),[o]),d=G.useRef(null);(!d.current||d.current.length!==h.length)&&(d.current=h.map(v=>v.phase%1));const x=G.useMemo(()=>{if(!t||!h.length)return null;const v=new Ie(t.geometry,t.material,h.length);return v.frustumCulled=!1,v.layers.enable(1),v},[t,h]);G.useEffect(()=>(i.current=x,()=>{x&&x.dispose()}),[x]);const w=G.useMemo(()=>new so,[]),g=G.useMemo(()=>[new me,new me,new me],[]),r=G.useMemo(()=>[new me,new me,new me],[]);return fo((v,c)=>{if(!i.current||!h.length)return;const n=Math.min(c,.05),y=v.clock.elapsedTime,S=.0036,R=d.current,B=h.length;for(let T=0;T<B;T++)f.getPointAt(R[T],g[T]),f.getTangentAt(R[T],r[T]);const j=T=>T>8.5&&T<21.5?1:T>-21&&T<-8?2:0;for(let T=0;T<B;T++){const z=g[T].z,M=r[T].z;let b=1;if(j(z)===0){const m=z>=21.5&&z<25.5&&M<0||z<=8.5&&z>4.5&&M>0,I=z>=-8&&z<-4&&M<0||z<=-21&&z>-25&&M>0;for(let W=0;W<B;W++){if(T===W)continue;const a=j(g[W].z);if(m&&a===1||I&&a===2){b=.04;break}}}R[T]=(R[T]+n*S*b)%1,f.getPointAt(R[T],g[T]),f.getTangentAt(R[T],r[T])}for(let T=0;T<B;T++)for(let z=T+1;z<B;z++){const M=g[T].z-g[z].z,b=g[T].x-g[z].x;if(Math.abs(M)<6.4&&Math.abs(b)<2.65){const _=(2.65-Math.abs(b))*.52*(b>=0?1:-1);g[T].x+=_,g[z].x-=_}}for(let T=0;T<B;T++){const z=h[T],M=g[T],b=r[T],_=Math.atan2(-b.z,b.x),m=-l*z.scale+.02+Math.sin(y*1.25+z.swayPh)*.018;w.position.set(M.x,m,M.z),w.rotation.set(Math.sin(y*.95+z.swayPh)*.012,_,Math.cos(y*.85+z.swayPh)*.015),w.scale.set(z.scale,z.scale,z.scale),w.updateMatrix(),i.current.setMatrixAt(T,w.matrix)}i.current.instanceMatrix.needsUpdate=!0}),x?e.jsx("primitive",{object:x}):null}function ft(t=!1,o=!1){const i=vo({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return G.useMemo(()=>(Object.values(i).forEach(l=>{l.wrapS=to,l.wrapT=to,l.anisotropy=4,l.colorSpace=Te,l.needsUpdate=!0}),{Mat_Plaster:uo({map:i.plaster,baseColor:o?"#d4cfc2":"#d8d4c8",uvScale:o?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:t,worldTriplanar:o,side:Pe}),Mat_RoofTile:uo({map:i.roof,baseColor:"#d8d5cc",uvScale:o?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:t,worldTriplanar:o,side:Pe}),Mat_Timber:uo({map:i.timber,baseColor:"#c8ae94",uvScale:o?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:t,worldTriplanar:o,side:Pe}),Mat_Bluestone:uo({map:i.bluestone,baseColor:o?"#9e9d95":"#c4c2b8",uvScale:o?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:t,worldTriplanar:o,side:Pe}),Mat_ClayJar:uo({map:i.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:t,side:Pe}),Mat_Lattice:uo({map:i.lattice,baseColor:o?"#86705c":"#b8a088",uvScale:o?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:t,worldTriplanar:o,side:Pe})}),[i,t,o])}function as({quality:t}){const o=J("assets/models/hy-house-waterfront.glb",oe),i=J("assets/models/hy-house-corner-L.glb",oe),l=J("assets/models/hy-house-courtyard.glb",oe),f=J("assets/models/hy-library-tower.glb",oe),h=J("assets/models/hy-corridor-pavilion.glb",oe),d=J("assets/models/hy-paifang-pavilion.glb",oe),x=J("assets/models/hy-wupeng-boat.glb",oe),w=J("assets/models/hy-zz-rowhouse.glb",oe),g=J("assets/models/hy-zz-skywell.glb",oe),r=J("assets/models/hy-zz-gable.glb",oe),v=J("assets/models/hy-zz-shop.glb",oe),c=J("assets/models/hy-old-cottage.glb",oe),n=J("assets/models/hy-old-twojin.glb",oe),y=J("assets/models/hy-annex-cottage.glb",oe),S=J("assets/models/hy-annex-leanto.glb",oe),R=J("assets/models/hy-old-wall.glb",oe),B=J("assets/models/suzhou-scenic-rocks.glb",oe),j=G.useMemo(()=>{const a=Io(c.scene);return a?a.material:null},[c.scene]),T=ft(!0,!1),z=G.useMemo(()=>new xe({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),M=G.useMemo(()=>{const a=Io(x.scene);if(!a)return null;a.geometry.boundingBox||a.geometry.computeBoundingBox();const k=a.geometry.boundingBox?a.geometry.boundingBox.min.y:0;return{geometry:a.geometry,minY:k,material:Ro(a.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[x.scene]);G.useEffect(()=>()=>{M&&M.material.dispose()},[M]);const b=vo({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),_=G.useMemo(()=>([b.plinthMap,b.plinthNorm].forEach(a=>{a.wrapS=to,a.wrapT=to,a.repeat.set(3,1),a.needsUpdate=!0}),b.plinthMap.colorSpace=Te,new xe({color:"#c2bcb0",map:b.plinthMap,normalMap:b.plinthNorm,normalScale:new je(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[b.plinthMap,b.plinthNorm]),m=G.useMemo(()=>([b.pine,b.bamboo,b.willow,b.woodland].forEach(a=>{a.colorSpace=Te,a.anisotropy=4,a.needsUpdate=!0}),{pine:no({map:b.pine,tint:"#648248",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:no({map:b.bamboo,tint:"#70954b",swayAmp:.16,fogStart:58,fogEnd:280}),willow:no({map:b.willow,tint:"#799852",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:no({map:b.woodland,tint:"#658450",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:no({map:b.woodland,tint:"#669046",swayAmp:.06,fogStart:54,fogEnd:270})}),[b]);fo(a=>{const k=a.clock.elapsedTime;m.pine.uniforms.uTime.value=k,m.bamboo.uniforms.uTime.value=k,m.willow.uniforms.uTime.value=k,m.woodland.uniforms.uTime.value=k,m.shrub.uniforms.uTime.value=k});const I=t==="low",W=G.useMemo(()=>{const a=Kt(20261220),k={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},se={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},ee={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},he={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},de=(s,u)=>u>0&&(s>43.2||Math.abs(s-26.5)<4.4)||u<0&&(Math.abs(s-43.5)<4.4||Math.abs(s-1.5)<5)||Math.abs(s-15)<3.4||Math.abs(s+14.5)<3.6||s<-128,Me={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},Se=(s,u,C=0)=>{const p=Me[String(u)]||[];for(let P=0;P<p.length;P++)if(Math.abs(s-p[P])<.8+Math.min(.45,C*.06))return!0;return!1},be=[],Ye=[],ge=(s,u,C,p,P)=>{const A=Math.cos(C),H=Math.sin(C);return{x:s,z:u,ux:A,uz:-H,vx:H,vz:A,hx:p,hz:P}},Ee=(s,u,C=.25)=>{const p=u.x-s.x,P=u.z-s.z,A=s.hx+C*.5,H=s.hz+C*.5,L=u.hx+C*.5,D=u.hz+C*.5,N=[[s.ux,s.uz],[s.vx,s.vz],[u.ux,u.uz],[u.vx,u.vz]];for(let V=0;V<4;V++){const K=N[V][0],O=N[V][1],X=Math.abs(p*K+P*O),ie=A*Math.abs(s.ux*K+s.uz*O)+H*Math.abs(s.vx*K+s.vz*O),$=L*Math.abs(u.ux*K+u.uz*O)+D*Math.abs(u.vx*K+u.vz*O);if(X>ie+$)return!1}return!0},eo=(s,u,C=1.4,p=50)=>{for(const P of[-1,1])for(const A of[-1,1]){const H=s.x+P*s.hx*s.ux+A*s.hz*s.vx,L=s.z+P*s.hx*s.uz+A*s.hz*s.vz,D=we(L),N=De(L),V=(H-D)*u-N;if(V<C||V>p||L<-126||L>64)return!1}return!0},Be=(s,u=.25)=>{for(let C=0;C<be.length;C++)if(Ee(s,be[C],u))return!1;return!0},Le=(s,u,C,p,P,A=0)=>{const H=Q(s,u,C);be.push(ge(H.x,H.z,H.rotY+A,p,P))},io=Q(48,1,4.15);be.push(ge(io.x,io.z,-.22,4.85,3.05));const F=Q(54.2,1,4.2);be.push(ge(F.x,F.z,-.18,5.2,3.6)),Le(43.5,-1,2.55,3.7,3.5),Le(26.5,1,2.45,4.1,3.3),Le(1.5,-1,2.15,4.9,2.5),Le(15,-1,2,2.5,2.4),Le(15,1,2,2.5,2.4),Le(-14.5,-1,2.2,3,2.4),Le(-14.5,1,2.2,3,2.4);const Y=(s,u,C,p,P=1,A=0,H=!1,L=null,D=1,N=1,V=1,K=1)=>{const O=Q(u,C,p),X=O.rotY+A,ie=P*V,$=P*K,ce={x:O.x,y:L!==null?L:U,z:O.z,rotY:X,sx:ie,sy:P*D,sz:$,side:C,tier:N,seed:a()};k[s].push(ce);const We=ee[s]||{hx:4.8,hz:4.8};be.push(ge(O.x,O.z,X,We.hx*ie,We.hz*$)),s==="zzSkywell"&&Ye.push({x:O.x,z:O.z,rotY:X,side:C,scale:P});const _e=`${C}_${N}`;se[_e]&&se[_e].push({z:u,halfSpan:(he[s]||5)*ie,offsetOut:p,y:U,bucket:s})},Ce=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const s of Ce){if(de(s.z,s.side))continue;const u=ee[s.type];let C=!1;for(const p of[1,.92,.86]){const P=s.sc*p,A=s.type==="waterfront"?3.55*P:1.55+u.hz*P;for(const H of[0,-.8,.8,-1.6,1.6]){const L=s.z+H,D=Q(L,s.side,A),N=ge(D.x,D.z,D.rotY,u.hx*P,u.hz*P);if(Be(N,.06)){Y(s.type,L,s.side,A,P,(a()-.5)*.02,!1,s.type==="waterfront"?.02:U,s.type==="oldCottage"?.96+a()*.06:s.type==="zzShop"?.82+a()*.14:s.type==="waterfront"?.88+a()*.12:.92+a()*.14,1),C=!0;break}}if(C)break}}const ne=({z:s,side:u,offsetOut:C,bucket:p,scale:P,syMul:A,orientMode:H=0,tier:L=2,gap:D=.04,respectAlleys:N=!0,sxMul:V=1,szMul:K=1,wavefrontMinD:O=null})=>{const X=ee[p];if(!X)return!1;const ie=P*V,$=P*K,ce=H===1?Math.PI*.5:H===2?-Math.PI*.5:H===3?Math.PI:0,We=(a()-.5)*.014,_e=H===1||H===2?X.hz*$:X.hx*ie;if(N){const ue=Me[String(u)]||[];for(let Fe=0;Fe<ue.length;Fe++)if(Math.abs(s-ue[Fe])<_e+.9)return!1}const ve=I?33:52,ze=ue=>{const Fe=Q(s,u,ue),le=Fe.rotY+ce+We,te=ge(Fe.x,Fe.z,le,X.hx*ie,X.hz*$);return!eo(te,u,1.35,ve)||!Be(te,D)?null:{d:ue,rotOff:le-Fe.rotY}};let q=ze(C);if(O!==null){const ue=H===1||H===2?X.hx*ie:X.hz*$,Fe=Math.max(1.5+ue,O+ue);if(q)for(let le=C-.55;le>=Fe;le-=.55){const te=ze(le);if(!te)break;q=te}else for(let le=C+.65;le<=C+5.5;le+=.65){const te=ze(le);if(te){q=te;break}}}return q?(Y(p,s,u,q.d,P,q.rotOff,!1,U,A,L,V,K),!0):!1},ae=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const s of ae)I&&s.z<-35||ne({z:s.z,side:s.side,offsetOut:s.off,bucket:"library",scale:s.sc,syMul:s.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const Ke=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const s of Ke)ne({z:s.z,side:s.side,offsetOut:s.d,bucket:s.bucket,scale:s.sc,syMul:s.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:s.minD});const re=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],Oe=(s,u,C,p,P,A,H,L=!1,D=9.4)=>{let N=P,V=H,K=0,O=2+Math.floor(a()*3);const X=Me[String(s)]||[];for(;N>A;){let ie=!1;for(let q=0;q<X.length;q++){const ue=X[q];if(N<=ue+.95&&N>=ue-.95){N=ue-1,K=0,ie=!0;break}}if(ie)continue;let $=A;for(let q=0;q<X.length;q++){const ue=X[q];ue+.92<N&&ue+.92>$&&($=ue+.92)}const ce=N-$;if(ce<4.4){N=$-1.85,K=0;continue}const We=K>=O,_e=We?.65+a()*.3:.04;let ve;if(L){ve=ce>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:ce>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const q=V%ve.length;ve=[...ve.slice(q),...ve.slice(0,q)]}else{const q=re[V%re.length];ve=ce<7.2?["oldTwoJin","zzGable"]:ce<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[q,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}V++;let ze=0;for(let q=0;q<ve.length&&ze===0;q++){const ue=ve[q],Fe=(a()-.5)*.8;if(ue==="paired_cottage_row"||ue==="paired_shop_cottage"||ue==="paired_cottage_corner"){const le=ue==="paired_shop_cottage"?"zzShop":"oldCottage",te=ue==="paired_cottage_row"?"zzRowhouse":ue==="paired_cottage_corner"?"cornerL":"oldCottage",pe=le==="oldCottage"?.9+a()*.08:.86+a()*.08,Ge=te==="zzRowhouse"?.86+a()*.08:.88+a()*.08,ke=ee[le],Ne=ee[te],Qe=Math.max(ke.hx*pe,Ne.hx*Ge)*2;if(Qe>ce+.15)continue;const ao=N-Qe*.5,Mo=u+ke.hz*pe+Fe,Go=Mo+ke.hz*pe+.65+Ne.hz*Ge;if(Go+Ne.hz*Ge>C+2)continue;const St=ne({z:ao,side:s,offsetOut:Mo,bucket:le,scale:pe,syMul:le==="oldCottage"?.95+a()*.08:.8+a()*.12,orientMode:0,tier:p,gap:.06,respectAlleys:!1,wavefrontMinD:D}),Ct=ne({z:ao+(a()-.5)*.7,side:s,offsetOut:Go,bucket:te,scale:Ge,syMul:te==="oldCottage"||te==="cornerL"?.96+a()*.08:.98+a()*.14,orientMode:0,tier:p,gap:.06,respectAlleys:!1,wavefrontMinD:D});(St||Ct)&&(ze=Qe+_e)}else{const le=ue==="oldCottage_single"?"oldCottage":ue==="zzShop_single"?"zzShop":ue==="cornerL_single"?"cornerL":ue,te=ee[le],pe=le==="zzSkywell"||le==="courtyard"?.88+a()*.08:le==="oldTwoJin"||le==="zzGable"?.9+a()*.1:.86+a()*.1;let Ge=1;const ke=te.hx*pe*2;(le==="zzRowhouse"||le==="zzShop"||le==="zzGable")&&ce-ke>.2&&ce-ke<ke*.14&&(Ge=Math.min(1.13,ce/ke));const Ne=ke*Ge;if(Ne>ce+.15)continue;const Qe=N-Ne*.5,ao=u+te.hz*pe+Fe;if(ao+te.hz*pe>C+2.2)continue;const Mo=le==="oldCottage"||le==="oldTwoJin"||le==="cornerL"?.94+a()*.1:le==="zzSkywell"||le==="courtyard"?.9+a()*.12:.8+a()*.24;ne({z:Qe,side:s,offsetOut:ao,bucket:le,scale:pe,syMul:Mo,orientMode:0,tier:p,gap:.06,respectAlleys:!1,sxMul:Ge,szMul:1,wavefrontMinD:D})&&(ze=Ne+_e)}}ze>0?(N-=ze,We?(K=0,O=2+Math.floor(a()*3)):K++):N-=2.2}},lo=I?-86:-122;for(const s of[-1,1])Oe(s,10.6,26.5,2,s>0?58:56,lo,s>0?0:4,!1,9.2),I||(Oe(s,26.8,42.5,3,61,lo,s>0?5:1,!1,12),Oe(s,42,51.5,3,61,lo,s>0?2:0,!0,24));if(!I){const s=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const u of[-1,1])for(let C=56;C>=lo;C-=2.5)for(let p=10.5;p<=47;p+=3.2){const A=(Math.floor((C+300)/7+p)%s.length+s.length)%s.length;let H=!1;for(let L=0;L<s.length&&!H;L++){const D=s[(A+L)%s.length],N=D==="oldCottage"||D==="oldTwoJin"?.86+a()*.08:.84+a()*.08,V=D==="oldCottage"||D==="oldTwoJin"?.94+a()*.08:.82+a()*.16,K=D==="cornerL"||D==="oldCottage"?[0,3,1,2]:[0,3];for(let O=0;O<K.length&&!H;O++)H=ne({z:C,side:u,offsetOut:p,bucket:D,scale:N,syMul:V,orientMode:K[O],tier:p<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:p<18?9.2:12})}}}(()=>{const u=I?31:49,C=I?-84:-119,p=56,P=u-4+1,A=p-C+1,H=(D,N,V,K=.24)=>{const O=D-V.x,X=N-V.z,ie=Math.abs(O*V.ux+X*V.uz),$=Math.abs(O*V.vx+X*V.vz);return ie<=V.hx+K&&$<=V.hz+K};let L=0;for(const D of[-1,1]){const N=Me[String(D)]||[],V=new Uint8Array(P*A);for(let K=0;K<A;K++){const O=C+K;let X=!1;for(let $=0;$<N.length;$++)if(Math.abs(O-N[$])<1.05){X=!0;break}const ie=Math.abs(O-15)<7||Math.abs(O+14.5)<7;for(let $=0;$<P;$++){const ce=4+$,We=K*P+$;if(X||ie&&ce<9.5){V[We]=1;continue}if(D>0&&O>42&&ce<11){V[We]=1;continue}if(D<0&&O>38&&O<49&&ce<8){V[We]=1;continue}const _e=Q(O,D,ce);for(let ve=0;ve<be.length;ve++)if(H(_e.x,_e.z,be[ve],.28)){V[We]=1;break}}}for(let K=0;K<A;K++)for(let O=0;O<P;O++){if(V[K*P+O])continue;let X=0;for(;X<8&&K+X<A&&!V[(K+X)*P+O];)X++;if(X<3)continue;let ie=1;for(;ie<8&&O+ie<P;){let te=!0;for(let pe=0;pe<X;pe++)if(V[(K+pe)*P+(O+ie)]){te=!1;break}if(!te)break;ie++}let $=0;for(;$<8&&O+$<P&&!V[K*P+(O+$)];)$++;let ce=1;for(;ce<8&&K+ce<A;){let te=!0;for(let pe=0;pe<$;pe++)if(V[(K+ce)*P+(O+pe)]){te=!1;break}if(!te)break;ce++}if(ce*$>X*ie&&ce>=3&&$>=3&&(X=ce,ie=$),X<3||ie<3)continue;for(let te=0;te<X;te++)for(let pe=0;pe<ie;pe++)V[(K+te)*P+(O+pe)]=1;const We=C+K+(X-1)*.5,_e=4+O+(ie-1)*.5,ve=X,ze=ie,q=Q(We,D,_e),ue=ge(q.x,q.z,q.rotY,ve*.48,ze*.48);if(!Be(ue,.04))continue;be.push(ue),L++;const Fe=_e<8.8;if(Fe&&ve>=3.2&&ze>=3.2||ve>=4&&ze>=4&&L%10<4){const pe=Q(We,D,_e-ze*.42);k.walls.push({x:pe.x,y:U,z:pe.z,rotY:pe.rotY,len:ve*.86,height:2.25});const Ge=Q(We+ve*.42,D,_e);k.walls.push({x:Ge.x,y:U,z:Ge.z,rotY:Ge.rotY+Math.PI*.5,len:ze*.82,height:2.25});const ke=Math.min(.84,Math.max(.52,Math.min(ve,ze)*.135));k.woodland.push({x:q.x,y:U-.18,z:q.z,rotY:a()*Math.PI*2,sx:ke,sy:ke*1.06,sz:ke,seed:a()}),L%2===0?k.props.wells.push({x:q.x+D*.65,y:U,z:q.z+.55,rotY:a()*Math.PI,scale:.84}):k.scenicRocks.push({x:q.x-D*.55,y:U-.04,z:q.z-.45,rotY:a()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:L%3})}else if(!Fe){const te=Math.max(ve,ze),pe=Math.min(ve,ze),Ge=ze>ve*1.15;if(te>=5.2&&pe>=3.8){const ke=Math.max(.74,Math.min(1.16,te*.96/7.02)),Ne=Math.max(.74,Math.min(1.18,pe*.96/5.05)),Qe=.88+a()*.14;k.annexCottage.push({x:q.x,y:U,z:q.z,rotY:q.rotY+(Ge?Math.PI*.5:a()>.5?0:Math.PI),sx:ke,sy:Qe,sz:Ne,side:D,tier:3,seed:a()})}else{const ke=Math.max(.84,Math.min(1.38,pe*.95/2.7)),Ne=Math.max(.82,Math.min(1.38,te*.95/3.48)),Qe=.92+a()*.14,ao=Ge?a()>.5?0:Math.PI:a()>.5?Math.PI*.5:-Math.PI*.5;k.annexLeanto.push({x:q.x,y:U,z:q.z,rotY:q.rotY+ao,sx:ke,sy:Qe,sz:Ne,side:D,tier:3,seed:a()})}}}}})();for(let s=0;s<Ye.length;s++){const u=Ye[s];k.props.rockeries.push({x:u.x,y:U+4.35*u.scale,z:u.z,rotY:u.rotY+s*.9,scale:u.scale*(.95+a()*.16)})}const co=[],wo=(s,u,C,p=5.5)=>{const P=ge(s,u,0,C,C);if(!Be(P,.3))return!1;for(let A=0;A<co.length;A++){const H=co[A];if(Math.hypot(s-H.x,u-H.z)<C+H.r+p)return!1}return!0};let Xo=0,yo=0,Jo=0;const mt=I?10:18,Ko=I?16:36,dt=I?8:22;for(const s of[-1,1])for(let u=50;u>=-98;u-=3.2)if(!(Math.abs(u-15)<3||Math.abs(u+14.5)<3.2))for(let C=3.8;C<=(I?26:44);C+=2.8){if(s>0&&u>42.5&&C<10.5||s<0&&u>39&&u<48&&C<7.5)continue;const p=Q(u+(a()-.5)*.7,s,C+(a()-.5)*.7);if(Xo<mt&&wo(p.x,p.z,1.25,5.2)){if(k.props.wells.push({x:p.x,y:U,z:p.z,rotY:a()*Math.PI,scale:.9}),Be(ge(p.x+1.05,p.z+.5,0,.45,.45),.12)&&k.props.jars.push({x:p.x+1.05,y:U,z:p.z+.5,scale:.88}),yo<Ko&&Be(ge(p.x-s*1.1,p.z-.75,0,.75,.75),.12)){const P=.72+a()*.22;k.bamboo.push({x:p.x-s*1.1,y:U-.04,z:p.z-.75,rotY:a()*Math.PI*2,sx:P,sy:P*1.08,sz:P,seed:a()}),yo++}co.push({x:p.x,z:p.z,r:1.4}),Xo++}else if(Jo<dt&&C>=5.2&&wo(p.x,p.z,1.75,5.8)){const P=.46+a()*.2;k.woodland.push({x:p.x,y:U-.16,z:p.z,rotY:a()*Math.PI*2,sx:P,sy:P*(1.02+a()*.12),sz:P,seed:a()}),co.push({x:p.x,z:p.z,r:1.8}),Jo++}else if(yo<Ko&&wo(p.x,p.z,1.05,4.2)){const P=.68+a()*.24;k.bamboo.push({x:p.x,y:U-.04,z:p.z,rotY:a()*Math.PI*2,sx:P,sy:P*(1+a()*.16),sz:P,seed:a()}),a()>.5&&Be(ge(p.x+s*.95,p.z+.65,p.rotY,.85,.32),.12)&&k.props.benches.push({x:p.x+s*.95,y:U,z:p.z+.65,rotY:p.rotY,scale:.88}),co.push({x:p.x,z:p.z,r:1.15}),yo++}}for(const s of[-1,1]){const u=Me[String(s)];for(let C=0;C<u.length;C++){const p=u[C];if(!de(p,s)){const P=Q(p,s,2);k.props.lanterns.push({x:P.x,y:U,z:P.z,rotY:P.rotY,scale:.94});const A=Q(p+1.15,s,2.8);k.props.jars.push({x:A.x,y:U,z:A.z,scale:.95})}}}const po=(s,u,C,p,P,A=!0,H=!1)=>{if(p<1.35)return!1;const L=ge(s,u,C,p*.46,.24);return H&&!Be(L,.08)?!1:(k.walls.push({x:s,y:U,z:u,rotY:C,len:p,height:P}),!0)};for(const s of[-1,1]){for(const u of[1]){const C=se[`${s}_${u}`];C.sort((p,P)=>P.z-p.z);for(let p=0;p<C.length-1;p++){const P=C[p],A=C[p+1],H=P.z-P.halfSpan,L=A.z+A.halfSpan,D=H-L;if(D>1.8&&D<18){const N=.5*(H+L);if(u===1&&de(N,s))continue;const V=u===1?Math.max(3.8,Math.min(4.8,.5*(P.offsetOut+A.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(P.offsetOut+A.offsetOut))),K=2.28+a()*.28;if(D>6.4&&!Se(N,s,.2)){const O=(D-2.35)*.5,X=Q(H-O*.5,s,V),ie=Q(L+O*.5,s,V);po(X.x,X.z,X.rotY,O,K,!0,!0),po(ie.x,ie.z,ie.rotY,O,K,!0,!0);const $=Q(N+1.35,s,V-.58),ce=Q(N-1.35,s,V-.58);k.props.planters.push({x:$.x,y:U,z:$.z,scale:.95}),k.props.planters.push({x:ce.x,y:U,z:ce.z,scale:.95})}else if(!Se(N,s,.15)){const O=D>4.2?D-1.4:D-.15,X=Q(N,s,V);po(X.x,X.z,X.rotY,O,K,!0,!0)}}}}for(let u=44;u>=-54;u-=6.8)if(!(de(u,s)||Se(u,s,.6)))for(const[C,p]of[[8.2,4.2],[14.8,4.4]]){const P=Q(u+(a()-.5)*1.4,s,C);po(P.x,P.z,P.rotY+Math.PI*.5,p,2.25+a()*.22,!0,!0)&&a()>.35&&k.props.jars.push({x:P.x+(a()-.5)*.8,y:U,z:P.z+.58,scale:.92})}}const pt=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const s of pt){const u=Q(s.z,s.side,s.off);po(u.x,u.z,u.rotY,s.len,s.height,!0,!1)}const ht=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const s of ht){const u=Q(s.z,s.side,.34);k.props.bollards.push({x:u.x,y:1.02,z:u.z,rotY:a()*Math.PI,scale:.94})}for(const s of[-1,1]){for(let u=20;u>=-70;u-=16){if(de(u,s)||s===-1&&Math.abs(u-6.8)<9)continue;const C=Q(u+(a()-.5)*2,s,2.85);k.props.benches.push({x:C.x,y:U,z:C.z,rotY:C.rotY,scale:.96})}for(let u=24;u>=-72;u-=14.5){if(de(u,s))continue;const C=Q(u+1.2,s,2.75);a()>.35&&k.props.lanterns.push({x:C.x,y:U,z:C.z,rotY:C.rotY,scale:.92});const p=Q(u-2.6,s,3.25+a()*.4);a()>.35&&k.props.jars.push({x:p.x,y:U,z:p.z,scale:.88+a()*.22})}}let bo=0;const qo=I?16:34;for(const s of[-1,1])for(let u=48;u>=-54&&bo<qo;u-=4.6)if(!Se(u,s,.5))for(let C=5.4;C<=19.6&&bo<qo;C+=3.8){const p=Q(u+(a()-.5)*.9,s,C+(a()-.5)*.8);if(!wo(p.x,p.z,1.9,3.2))continue;const P=bo%4,A=p.rotY+(a()>.5?0:Math.PI*.5);P===0&&C>=6.4?(k.props.canopies.push({x:p.x,y:U,z:p.z,rotY:A,scale:.96+a()*.14}),k.props.teaSets.push({x:p.x,y:U,z:p.z,rotY:A+.2,scale:.96}),k.props.planters.push({x:p.x+1.45,y:U,z:p.z+1.05,scale:.92}),k.props.lanterns.push({x:p.x-1.55,y:U,z:p.z-.95,rotY:A,scale:.86})):P===1?(k.props.flowerbeds.push({x:p.x,y:U,z:p.z,rotY:A,scale:.95+a()*.18}),k.shrub.push({x:p.x,y:U+.28,z:p.z,rotY:a()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:a()}),k.props.planters.push({x:p.x+1.45,y:U,z:p.z,scale:.88})):P===2?(k.props.teaSets.push({x:p.x,y:U,z:p.z,rotY:a()*Math.PI,scale:.94}),k.props.jars.push({x:p.x+1.35,y:U,z:p.z-.85,scale:.92}),k.props.jars.push({x:p.x+1.72,y:U,z:p.z-.42,scale:.78}),k.props.crates.push({x:p.x-1.35,y:U,z:p.z+.85,rotY:A,scale:.95})):(k.props.benches.push({x:p.x,y:U,z:p.z,rotY:A,scale:.96}),k.props.crates.push({x:p.x+1.25,y:U,z:p.z+.35,rotY:A+.12,scale:.94}),k.props.jars.push({x:p.x-1.25,y:U,z:p.z+.25,scale:.95}),k.props.planters.push({x:p.x-1.55,y:U,z:p.z-.45,scale:.92})),co.push({x:p.x,z:p.z,r:2}),bo++}const qe=(s,u,C=2.4)=>Be(ge(s,u,0,C,C),.18),gt=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const s of gt){const u=Q(s.z,s.side,.42),C=u.x-s.side*.3;qe(C+s.side*.65,u.z,1.35)&&k.willow.push({x:C,y:.88,z:u.z,rotY:u.rotY+(a()-.5)*.35,tiltZ:s.side*s.lean,tiltX:(a()-.5)*.06,sx:s.sc*.86,sy:s.sc*1.04,sz:s.sc*.86,seed:a()})}const zo=(s,u,C,p=4,P=1)=>{const A=Q(s,u,C);for(let H=0;H<p;H++){const L=H/p*Math.PI*2+a()*.9,D=H===0?0:.72+a()*.85,N=(H===0?.95:.48+a()*.42)*P;k.scenicRocks.push({x:A.x+Math.cos(L)*D,y:U-.05,z:A.z+Math.sin(L)*D,rotY:a()*Math.PI*2,rx:(a()-.5)*.14,rz:(a()-.5)*.14,sx:N*(.9+a()*.28),sy:N*(.85+a()*.32),sz:N*(.88+a()*.28),variant:H===0?0:H%2===1?1:2})}},_o=(s,u,C,p=12,P=2,A=5.4,H=!0)=>{const L=Q(s,u,C);if(!(H&&!qe(L.x,L.z,1.05))){for(let D=0;D<p;D++){const N=a()*Math.PI*2,V=Math.sqrt(a())*1.15;k.bambooStalks.push({x:L.x+Math.cos(N)*V,y:U-.06,z:L.z+Math.sin(N)*V,h:A+(a()-.35)*1.9,thick:.85+a()*.45,rotY:a()*Math.PI*2,tiltX:(a()-.5)*.1,tiltZ:(a()-.5)*.1})}for(let D=0;D<P;D++){const N=.95+a()*.32;k.bamboo.push({x:L.x+(a()-.5)*1.1,y:U-.08,z:L.z+(a()-.5)*1.1,rotY:a()*Math.PI*2,sx:N*.95,sy:N*1.18,sz:N*.95,seed:a()})}}};_o(46.6,1,9.2,16,3,5.8,!1),_o(49.8,1,9.2,12,2,5.2,!1);{const s=Q(44.2,1,8.6);qe(s.x,s.z,1.15)&&k.willow.push({x:s.x,y:U-.1,z:s.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37})}zo(48.4,1,8.9,5,1.05),zo(51,1,8.7,4,.92),zo(45.8,1,8.6,3,.85);for(const s of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const u=Q(s.z,1,s.off);k.shrub.push({x:u.x,y:U-.14,z:u.z,rotY:a()*Math.PI*2,sx:s.sc,sy:s.sc*.88,sz:s.sc,seed:a()})}const vt=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const s of vt)if(zo(s.z,s.side,s.off,s.rocks,.78),s.bamboo&&_o(s.z+.5,s.side,s.off+.75,9,2,5.1),s.shrub){const u=Q(s.z-.4,s.side,s.off-.15),C=.54+a()*.18;k.shrub.push({x:u.x,y:U-.12,z:u.z,rotY:a()*Math.PI*2,sx:C,sy:C*.84,sz:C,seed:a()})}const xt=[{side:1,z0:30.8,z1:58},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.4},{side:1,z0:-122,z1:-19.6},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:27.8},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-122,z1:-19.6}];for(const s of xt){const u=s.z1-s.z0;if(u<1.8)continue;const C=Math.max(1,Math.round(u/2.25)),p=[];for(let P=0;P<=C;P++){const A=s.z0+u*P/C,H=we(A),L=De(A),D=H+s.side*(L+.26),N=Fo(A);p.push({x:D,y:U-.02,z:A,rotY:-N}),k.railingPosts.push({x:D,y:U-.02,z:A,rotY:-N})}for(let P=0;P<C;P++){const A=p[P],H=p[P+1],L=H.x-A.x,D=H.z-A.z,N=Math.hypot(L,D);k.railingSpans.push({x:.5*(A.x+H.x),y:U-.02,z:.5*(A.z+H.z),rotY:Math.atan2(L,D),len:N+.04})}}const wt=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const s of wt){const u=Q(s.z,s.side,s.off);qe(u.x,u.z,3.2*s.sc)&&k.woodland.push({x:u.x,y:U-.25,z:u.z,rotY:a()*Math.PI*2,sx:s.sc*.88,sy:s.sc*.96,sz:s.sc*.88,seed:a()})}const $e=I?34:52,yt=I?12:8.2,bt=I?-98:-140;for(let s=64;s>=bt;s-=yt)for(const u of[-1,1]){const C=Math.sin(s*.062+u*1.35)*5.2+Math.cos(s*.029-u*.7)*3.6,p=I?[$e+4.2]:[$e+2.8,$e+10.6+C*.35,$e+18.8+C];for(const P of p){const A=we(s),H=De(s),L=A+u*(H+Math.max($e+2,P)+(a()-.5)*3.2),D=s+(a()-.5)*3.2,N=1.2+a()*.48;qe(L,D,3.4*N*.72)&&k.woodland.push({x:L,y:Xe(L,D)-.35,z:D,rotY:a()*Math.PI*2,sx:N*1.08,sy:N*1.02,sz:N*1.08,seed:a()})}}if(!I){const s=[];for(let u=0;u<22;u++){const C=u%2===0?-1:1,p=88-a()*240,P=$e+28+Math.pow(a(),.78)*76;s.push({side:C,cz:p,cd:P})}for(const u of s){const C=2+Math.floor(a()*4);for(let p=0;p<C;p++){const P=u.cz+(a()-.5)*16,A=u.cd+(a()-.5)*15,H=we(P),L=De(P),D=H+u.side*(L+A),N=.88+a()*.58;qe(D,P,2.8*N)&&k.woodland.push({x:D,y:Xe(D,P)-.35,z:P,rotY:a()*Math.PI*2,sx:N*1.06,sy:N*.96,sz:N*1.06,seed:a()})}}for(let u=0;u<85;u++){const C=u%2===0?-1:1,p=96-a()*255,P=$e+16+Math.pow(a(),.75)*98,A=we(p),H=De(p),L=A+C*(H+P),D=.95+a()*1.15;qe(L,p,1.5*D)&&k.shrub.push({x:L,y:Xe(L,p)-.14,z:p,rotY:a()*Math.PI*2,sx:D*1.25,sy:D*.82,sz:D*1.25,seed:a()})}}const zt=I?[-94,-104]:[-129,-138,-147];for(const s of zt){const u=we(s),C=De(s);for(const p of[-1,1])for(let P=3.8;P<=$e+20;P+=7.8){const A=u+p*(C+P+(a()-.5)*2.8),H=s+(a()-.5)*3.2,L=1.44+a()*.48;qe(A,H,3.4*L*.72)&&k.woodland.push({x:A,y:Xe(A,H)-.4,z:H,rotY:a()*Math.PI*2,sx:L*1.15,sy:L*1.06,sz:L*1.15,seed:a()})}}const Mt=I?[66,76]:[66,75,85];for(const s of Mt){const u=we(s),C=De(s);for(const p of[-1,1])for(let P=9.5;P<=$e+20;P+=7.8){const A=u+p*(C+P+(a()-.5)*2.8),H=s+(a()-.5)*3.2;if(H<70&&Math.abs(A)<16)continue;const L=1.4+a()*.46;qe(A,H,3.4*L*.72)&&k.woodland.push({x:A,y:Xe(A,H)-.4,z:H,rotY:a()*Math.PI*2,sx:L*1.14,sy:L*1.05,sz:L*1.14,seed:a()})}}for(let s=0;s<k.walls.length;s++){const u=k.walls[s],C=Math.max(1,Math.round(u.len/4.2)),p=u.len/C,P=Math.cos(u.rotY),A=Math.sin(u.rotY),H=(u.height||2.25)/2.25;for(let L=0;L<C;L++){const D=(L-(C-1)*.5)*p;k.oldWalls.push({x:u.x+P*D,y:u.y!==void 0?u.y:U,z:u.z-A*D,rotY:u.rotY,sx:p/4,sy:H,sz:1,side:u.x>=0?1:-1,tier:1,seed:a()})}}return k},[I]);return e.jsxs("group",{name:"SuzhouInstancedVillage",children:[e.jsx(Ae,{gltfScene:o.scene,placements:W.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:b.plinthMap,floorBlendMaxY:1.15}),e.jsx(Ae,{gltfScene:i.scene,placements:W.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.46}),e.jsx(Ae,{gltfScene:l.scene,placements:W.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.56}),e.jsx(Ae,{gltfScene:f.scene,placements:W.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.52}),e.jsx(Ae,{gltfScene:h.scene,placements:W.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:b.plinthMap,floorBlendMaxY:1.32}),e.jsx(Ae,{gltfScene:d.scene,placements:W.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:1.26}),e.jsx(Ae,{gltfScene:w.scene,placements:W.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.34}),e.jsx(Ae,{gltfScene:g.scene,placements:W.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.32}),e.jsx(Ae,{gltfScene:r.scene,placements:W.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.32}),e.jsx(Ae,{gltfScene:v.scene,placements:W.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.34}),e.jsx(Ae,{gltfScene:c.scene,placements:W.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.24}),e.jsx(Ae,{gltfScene:n.scene,placements:W.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.28}),e.jsx(Ae,{gltfScene:y.scene,overrideMaterial:j,placements:W.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.24}),e.jsx(Ae,{gltfScene:S.scene,overrideMaterial:j,placements:W.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:b.plinthMap,floorBlendMaxY:.24}),e.jsx(Ae,{gltfScene:R.scene,overrideMaterial:j,placements:W.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),e.jsx(Qt,{propsData:W.props,stoneMat:T.Mat_Bluestone,clayMat:T.Mat_ClayJar,wallMat:T.Mat_Plaster,tileMat:T.Mat_RoofTile,timberMat:T.Mat_Timber,glowMat:z}),e.jsx(es,{gltfScene:B.scene,placements:W.scenicRocks,albedoMap:b.plinthMap,normalMap:b.plinthNorm}),e.jsx(os,{placements:W.bambooStalks}),e.jsx(ts,{posts:W.railingPosts,spans:W.railingSpans,stoneMat:_}),e.jsx(ko,{placements:W.bamboo,material:m.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),e.jsx(ko,{placements:W.willow,material:m.willow,width:3.7,height:5,crossCount:3,reflect:!0}),e.jsx(ko,{placements:W.shrub,material:m.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),e.jsx(ko,{placements:W.woodland,material:m.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),e.jsx(ss,{boatMesh:M,count:3})]})}J.preload("assets/models/hy-house-waterfront.glb",oe);J.preload("assets/models/hy-house-corner-L.glb",oe);J.preload("assets/models/hy-house-courtyard.glb",oe);J.preload("assets/models/hy-library-tower.glb",oe);J.preload("assets/models/hy-corridor-pavilion.glb",oe);J.preload("assets/models/hy-paifang-pavilion.glb",oe);J.preload("assets/models/hy-wupeng-boat.glb",oe);J.preload("assets/models/hy-zz-rowhouse.glb",oe);J.preload("assets/models/hy-zz-skywell.glb",oe);J.preload("assets/models/hy-zz-gable.glb",oe);J.preload("assets/models/hy-zz-shop.glb",oe);J.preload("assets/models/hy-old-cottage.glb",oe);J.preload("assets/models/hy-old-twojin.glb",oe);J.preload("assets/models/hy-annex-cottage.glb",oe);J.preload("assets/models/hy-annex-leanto.glb",oe);J.preload("assets/models/hy-old-wall.glb",oe);J.preload("assets/models/suzhou-scenic-rocks.glb",oe);const Ve="assets/draco/",E=()=>null;function jo(t,o,i=1.15,l=null,f=-1,h="#ffffff",d=.22,x=1){let w=null;return t.traverse(g=>{!w&&g.isMesh&&g.geometry&&(w={geometry:g.geometry,material:Ro(g.material,{fogStart:66,fogEnd:305,waterDamp:d,brightness:i,colorTint:h,plasterLift:x,bluestoneMap:l,floorBlendMaxY:f,cacheKey:o})})}),w}function go(t,o){const i=[];return t.traverse(l=>{if(l.isMesh&&l.name.startsWith(o+"__")){const f=l.name.slice((o+"__").length);if(!l.geometry.attributes.color){const h=new Float32Array(l.geometry.attributes.position.count*3).fill(1);l.geometry.setAttribute("color",new lt(h,3))}i.push({slot:f,geometry:l.geometry})}}),i}function To({parts:t,materials:o,position:i=[0,0,0],rotation:l=[0,0,0],scale:f=1}){return e.jsx("group",{position:i,rotation:l,scale:f,children:t.map((h,d)=>e.jsx("mesh",{geometry:h.geometry,material:o[h.slot]||o.Mat_Plaster,raycast:E},d))})}function rs(){const t=document.createElement("canvas");t.width=256,t.height=256;const o=t.getContext("2d");o.fillStyle="#363a35",o.fillRect(0,0,256,256),o.save(),o.beginPath(),o.arc(128,128,118,0,Math.PI*2),o.clip(),o.fillStyle="#343934",o.fillRect(0,0,128,256),o.fillStyle="#cfc7b2",o.fillRect(128,0,128,256),o.beginPath(),o.arc(128,69,59,0,Math.PI*2),o.fillStyle="#343934",o.fill(),o.beginPath(),o.arc(128,187,59,0,Math.PI*2),o.fillStyle="#cfc7b2",o.fill(),o.beginPath(),o.arc(128,69,16,0,Math.PI*2),o.fillStyle="#cfc7b2",o.fill(),o.beginPath(),o.arc(128,187,16,0,Math.PI*2),o.fillStyle="#343934",o.fill(),o.restore(),o.strokeStyle="#7a6b4f",o.lineWidth=8,o.beginPath(),o.arc(128,128,116,0,Math.PI*2),o.stroke();const i=new nt(t);return i.colorSpace=Te,i}function ns(t=.88,o=2.58,i=.256,l=6){const f=[],h=[],d=[];for(let w=0;w<=l;w++){const g=w/l,r=-i+g*i*2,v=Math.sin(r),c=Math.cos(r);f.push(v*t,c*t,0),h.push(g,0),f.push(v*o,c*o,0),h.push(g,1)}for(let w=0;w<l;w++){const g=w*2,r=g+1,v=g+2,c=g+3;d.push(g,v,r,r,v,c)}const x=new mo;return x.setAttribute("position",new He(f,3)),x.setAttribute("uv",new He(h,2)),x.setIndex(d),x.computeVertexNormals(),x}function Wo({width:t,height:o,border:i=.068,matPad:l=.045,depth:f=.068,woodMat:h,silkMat:d}){const x=t+(l+i)*2,w=o+(l+i)*2,g=t*.5+l+i*.5,r=o*.5+l+i*.5;return e.jsxs("group",{children:[e.jsx("mesh",{position:[0,0,-.015],material:d,raycast:E,children:e.jsx("boxGeometry",{args:[t+l*2,o+l*2,f*.55]})}),e.jsx("mesh",{position:[0,r,0],material:h,raycast:E,children:e.jsx("boxGeometry",{args:[x,i,f]})}),e.jsx("mesh",{position:[0,-r,0],material:h,raycast:E,children:e.jsx("boxGeometry",{args:[x,i,f]})}),e.jsx("mesh",{position:[-g,0,0],material:h,raycast:E,children:e.jsx("boxGeometry",{args:[i,w-i*2,f]})}),e.jsx("mesh",{position:[g,0,0],material:h,raycast:E,children:e.jsx("boxGeometry",{args:[i,w-i*2,f]})})]})}function ro({size:t=[6,5,4],position:o=[0,2.5,0],handlers:i}){return e.jsxs("mesh",{position:o,...i,children:[e.jsx("boxGeometry",{args:t}),e.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function is({bridgeFanFlipped:t,onHoverArtifact:o,onClickArtifact:i}){const l=J("assets/models/suzhou-landmarks.glb",Ve),f=J("assets/models/hy-stone-bridge.glb?v=warm3",Ve),h=J("assets/models/hy-exhibit-pavilion.glb?v=warm3",Ve),d=J("assets/models/hy-opera-stage.glb?v=warm3",Ve),x=J("assets/models/hy-corridor-bridge.glb",Ve),w=J("assets/models/suzhou-museum-hall.glb?v=v3",Ve),g=ft(!1),r=vo({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),v=G.useMemo(()=>([r.map,r.normalMap,r.roughnessMap,r.stuccoMap,r.stuccoNorm,r.stuccoRough,r.graniteMap,r.graniteNorm,r.graniteRough].forEach(F=>{F.wrapS=to,F.wrapT=to,F.anisotropy=4,F.needsUpdate=!0}),r.map.repeat.set(2.4,2.4),r.normalMap.repeat.set(2.4,2.4),r.roughnessMap.repeat.set(2.4,2.4),r.map.colorSpace=Te,r.stuccoMap.colorSpace=Te,r.graniteMap.colorSpace=Te,r.bambooCard.colorSpace=Te,r.pineCard.colorSpace=Te,new xe({color:"#c8c3b6",map:r.map,normalMap:r.normalMap,normalScale:new je(1.15,1.15),roughnessMap:r.roughnessMap,roughness:.8,metalness:0,fog:!0})),[r]),c=G.useMemo(()=>jo(f.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[f.scene]),n=G.useMemo(()=>jo(h.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[h.scene]),y=G.useMemo(()=>jo(d.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[d.scene]),S=G.useMemo(()=>jo(x.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[x.scene]),R=G.useMemo(()=>{const F=(Y,Ce)=>{const ne=new xe({vertexColors:!0,...Y}),ae=Ro(ne,Ce);return Y.roughness!==void 0&&(ae.roughness=Y.roughness),Y.metalness!==void 0&&(ae.metalness=Y.metalness),Y.normalScale&&(ae.normalScale=Y.normalScale),ne.dispose(),ae};return{Mat_MuseumWhite:F({color:"#eae8e1",map:r.stuccoMap,normalMap:r.stuccoNorm,normalScale:new je(1.35,1.35),roughnessMap:r.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:F({color:"#2c3338",map:r.graniteMap,normalMap:r.graniteNorm,normalScale:new je(1.45,1.45),roughnessMap:r.graniteRough,roughness:.36,metalness:.24},{waterDamp:.34,brightness:1}),Mat_MuseumCedar:F({color:"#cc9150",map:g.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new Z("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:F({color:"#c6cac7",map:r.graniteMap,normalMap:r.graniteNorm,normalScale:new je(1.55,1.55),roughnessMap:r.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:F({color:"#7f867f",map:r.map,normalMap:r.normalMap,normalScale:new je(2.15,2.15),roughnessMap:r.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new Je({uniforms:{...Ft.fog,uTint:{value:new Z("#b8d6e2")},uSkyZenith:{value:new Z("#5a9ad0")},uSkyHorizon:{value:new Z("#d4e4ef")},uWarmBounce:{value:new Z("#e8b878")}},vertexShader:`
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          #include <fog_pars_vertex>
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            vec4 mvPosition = viewMatrix * wp;
            gl_Position = projectionMatrix * mvPosition;
            #include <fog_vertex>
          }
        `,fragmentShader:`
          uniform vec3 uTint;
          uniform vec3 uSkyZenith;
          uniform vec3 uSkyHorizon;
          uniform vec3 uWarmBounce;
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          #include <fog_pars_fragment>
          void main() {
            vec3 N = normalize(gl_FrontFacing ? vWorldNormal : -vWorldNormal);
            vec3 V = normalize(cameraPosition - vWorldPos);
            float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
            float fresnel = pow(1.0 - ndotv, 2.6);
            vec3 R = reflect(-V, N);
            float skyT = smoothstep(-0.1, 0.75, R.y);
            vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, skyT);
            // Soft overcast solar glint along glass facets
            vec3 L = normalize(vec3(0.45, 0.82, 0.35));
            float spec = pow(max(dot(R, L), 0.0), 42.0) * 0.45;
            // Subtle warm amber bounce from cedar louvers beneath
            float warmMask = smoothstep(0.35, -0.45, N.y) * 0.28 + (1.0 - ndotv) * 0.08;
            vec3 col = mix(uTint * 0.92, skyRefl, 0.34 + fresnel * 0.58) + uWarmBounce * warmMask + vec3(spec);
            float alpha = clamp(0.28 + fresnel * 0.46 + spec * 0.25, 0.26, 0.82);
            gl_FragColor = vec4(col, alpha);
            #include <fog_fragment>
          }
        `,transparent:!0,side:Pe,depthWrite:!1,fog:!0}),Mat_WarmGlow:new xe({color:"#f6dfb6",emissive:"#ebb464",emissiveIntensity:.72,roughness:.32,side:Pe,fog:!0}),gardenBamboo:no({map:r.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:no({map:r.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[g,r]),B=G.useMemo(()=>({pavilion:go(l.scene,"Landmark_Pavilion"),doublePavilion:go(l.scene,"Landmark_DoublePavilion"),stoneBridge:go(l.scene,"Landmark_StoneBridge"),corridorBridge:go(l.scene,"Landmark_CorridorBridge"),museumHall:go(w.scene,"MuseumHall")}),[l.scene,w.scene]),j=vo({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});G.useMemo(()=>{Object.values(j).forEach(F=>{F.colorSpace=Te,F.needsUpdate=!0})},[j]);const T=G.useMemo(()=>rs(),[]),z=G.useMemo(()=>ns(.88,2.58,.256,6),[]);G.useEffect(()=>()=>{T.dispose(),z.dispose()},[T,z]);const M=G.useMemo(()=>({bronze:new xe({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new xe({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new xe({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new xe({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new xe({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new xe({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new xe({color:"#7a322a",roughness:.76,fog:!0}),lantern:new xe({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.55,roughness:.7,fog:!0}),museumGlass:new xe({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new it({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new xe({color:"#a4865b",roughness:.6,fog:!0})}),[]),b=G.useMemo(()=>({intel:oo(j.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:oo(j.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:oo(j.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[Do(j.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),Do(j.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),Do(j.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[j.b1_en,j.b2_en,j.b3_en,j.b4_en,j.b5_en].map(F=>oo(F,{side:Pe,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[j.b1_zh,j.b2_zh,j.b3_zh,j.b4_zh,j.b5_zh].map(F=>oo(F,{side:Pe,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[j.li1,j.li2,j.li4].map(F=>oo(F,{side:Pe,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:oo(j.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:oo(j.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[j,T]),_=G.useRef(),m=G.useRef(),I=G.useRef(),W=G.useRef(),a=G.useRef(),k=G.useRef(0),se=G.useRef([]),ee=G.useRef(null),he=G.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});G.useEffect(()=>{_.current&&_.current.traverse(F=>{F.isMesh&&F.material&&F.material.colorWrite!==!1&&F.layers.enable(1)})},[c,n,y,B.museumHall]),fo((F,Y)=>{const Ce=Math.min(Y,.05),ne=F.clock.elapsedTime;if(m.current&&(m.current.rotation.y+=Ce*.42),I.current&&(I.current.rotation.x+=Ce*.34),W.current&&(W.current.rotation.z-=Ce*.28),a.current){const re=t?Math.PI:0;k.current+=(re-k.current)*Math.min(1,Ce*6.5),a.current.rotation.y=k.current}for(let re=0;re<se.current.length;re++){const Oe=se.current[re];Oe&&(Oe.rotation.z=Math.sin(ne*1.8+re*1.4)*.085)}const ae=he.current,Ke=Math.min(1,Ce*7);for(const re of Object.keys(ae)){const Oe=ee.current===re?1:0;ae[re]+=(Oe-ae[re])*Ke}b.intel.uniforms.uHover.value=ae.intel,b.code.uniforms.uHover.value=ae.codeVideo,b.expo.uniforms.uHover.value=ae.expoVideo;for(let re=0;re<b.banners.length;re++)b.banners[re].uniforms.uTime.value=ne,b.banners[re].uniforms.uHover.value=ae.poster;for(let re=0;re<b.fanEn.length;re++)b.fanEn[re].uniforms.uHover.value=ae.brochure,b.fanZh[re].uniforms.uHover.value=ae.brochure;for(let re=0;re<b.linkedin.length;re++)b.linkedin[re].uniforms.uHover.value=ae.linkedin;b.webDesk.uniforms.uHover.value=ae.web,b.webMob.uniforms.uHover.value=ae.web,R.gardenBamboo.uniforms.uTime.value=ne,R.gardenPine.uniforms.uTime.value=ne});const de=F=>({onPointerOver:Y=>{Y.buttons===0&&(Y.stopPropagation(),ee.current=F,document.body.style.cursor="pointer",o&&o({key:F,x:Y.clientX,y:Y.clientY}))},onPointerMove:Y=>{Y.buttons===0&&(Y.stopPropagation(),o&&o({key:F,x:Y.clientX,y:Y.clientY}))},onPointerOut:Y=>{Y.stopPropagation(),ee.current===F&&(ee.current=null),document.body.style.cursor="grab",o&&o(null)},onClick:Y=>{Y.stopPropagation(),!(Y.delta>8)&&i&&i(F)}}),Me=fe.intel.placement,Se=fe.codeVideo.placement,be=fe.expoVideo.placement,Ye=fe.poster.placement,ge=fe.brochure.placement,Ee=fe.linkedin.placement,eo=fe.web.placement,Be=[-1.03,-.515,0,.515,1.03],Le=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:b.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:b.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:b.banners[2],yaw:0}],io=[{x:-2.4,mat:b.linkedin[0]},{x:0,mat:b.linkedin[1]},{x:2.4,mat:b.linkedin[2]}];return e.jsxs("group",{ref:_,name:"SevenInteractiveExhibits",children:[e.jsxs("group",{position:[Me.x,.89,Me.z],rotation:[0,Me.rotY,0],children:[e.jsx(ro,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:de("intel")}),e.jsxs("group",{scale:.92,children:[n?e.jsx("mesh",{geometry:n.geometry,material:n.material,raycast:E}):e.jsx(To,{parts:B.pavilion,materials:g,scale:.78}),e.jsxs("group",{position:[1.19,2.78,1.72],children:[e.jsx(Wo,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:M.rosewood,silkMat:M.darkTimber}),e.jsx("mesh",{position:[0,0,.028],material:b.intel,raycast:E,children:e.jsx("planeGeometry",{args:[2.96,1.79]})})]}),e.jsxs("group",{position:[-1.92,3.68,1.56],children:[e.jsx("mesh",{position:[0,.24,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),e.jsx("mesh",{material:M.lantern,raycast:E,children:e.jsx("cylinderGeometry",{args:[.14,.12,.3,8]})})]})]})]}),e.jsxs("group",{position:[Se.x,.36,Se.z],rotation:[0,Se.rotY,0],children:[e.jsx(ro,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:de("codeVideo")}),e.jsx("mesh",{position:[0,.16,0],material:v,raycast:E,children:e.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),e.jsx("mesh",{position:[0,.88,0],material:v,raycast:E,children:e.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),e.jsx("mesh",{position:[0,1.06,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),e.jsx("mesh",{position:[0,1.92,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),e.jsxs("group",{position:[0,3.3,0],children:[e.jsx("mesh",{ref:m,material:M.bronze,raycast:E,children:e.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),e.jsx("mesh",{ref:I,material:M.bronze,rotation:[.6,.4,0],raycast:E,children:e.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),e.jsx("mesh",{ref:W,material:M.bronze,rotation:[1.2,.2,.8],raycast:E,children:e.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),e.jsx(Wo,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:M.bronze,silkMat:M.darkTimber}),e.jsx("mesh",{position:[0,0,.038],material:b.code,raycast:E,children:e.jsx("planeGeometry",{args:[2.24,1.26]})}),e.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:b.code,raycast:E,children:e.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.35,2.35].map((F,Y)=>e.jsxs("group",{position:[F,1.15,1.35],children:[e.jsx("mesh",{material:v,raycast:E,children:e.jsx("cylinderGeometry",{args:[.14,.2,.78,6]})}),e.jsx("mesh",{position:[0,.52,0],material:M.lantern,raycast:E,children:e.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),e.jsx("mesh",{position:[0,.72,0],material:M.bronze,raycast:E,children:e.jsx("coneGeometry",{args:[.28,.18,6]})})]},Y))]}),e.jsxs("group",{position:[be.x,.86,be.z],rotation:[0,be.rotY,0],children:[e.jsx(ro,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:de("expoVideo")}),e.jsx("mesh",{position:[0,-.82,0],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),e.jsxs("group",{scale:.92,children:[y&&e.jsx("mesh",{geometry:y.geometry,material:y.material,raycast:E}),e.jsxs("group",{position:[0,3.29,-1.88],children:[e.jsx(Wo,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:M.rosewood,silkMat:M.silkMount}),e.jsx("mesh",{position:[0,0,.036],material:b.expo,raycast:E,children:e.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((F,Y)=>e.jsxs("group",{position:[F,4.18,1.78],children:[e.jsx("mesh",{position:[0,.24,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),e.jsx("mesh",{material:M.lantern,raycast:E,children:e.jsx("cylinderGeometry",{args:[.15,.13,.32,8]})})]},Y))]})]}),e.jsxs("group",{position:[Ye.x,0,Ye.z],rotation:[0,Ye.rotY,0],children:[e.jsx(ro,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:de("poster")}),e.jsx("mesh",{position:[0,.18,.15],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),e.jsx("mesh",{position:[0,1.18,.15],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),e.jsx("mesh",{position:[0,.72,2.28],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[3.4,.28,.56]})}),e.jsx("mesh",{position:[0,.36,2.68],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[3.4,.28,.56]})}),Le.map((F,Y)=>{const ne=1.24+F.poleH,ae=F.w+.58,Ke=F.armDir*(ae*.52),re=ne-.38-F.h*.5;return e.jsxs("group",{position:[F.x,0,F.z],rotation:[0,F.yaw,0],children:[e.jsx("mesh",{position:[0,1.24+.34,0],material:v,raycast:E,children:e.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((Oe,lo)=>e.jsx("mesh",{position:[Oe,1.24+.96,0],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[.1,1.28,.18]})},lo)),e.jsx("mesh",{position:[0,1.24+F.poleH*.5,0],material:M.rosewood,raycast:E,children:e.jsx("cylinderGeometry",{args:[.075,.125,F.poleH,10]})}),e.jsx("mesh",{position:[0,ne+.26,0],material:M.bronze,raycast:E,children:e.jsx("coneGeometry",{args:[.11,.52,8]})}),e.jsx("mesh",{position:[0,ne-.04,0],material:M.bronze,raycast:E,children:e.jsx("sphereGeometry",{args:[.12,8,8]})}),e.jsx("mesh",{position:[Ke,ne-.34,0],rotation:[0,0,Math.PI*.5],material:M.rosewood,raycast:E,children:e.jsx("cylinderGeometry",{args:[.045,.055,ae,8]})}),e.jsx("mesh",{position:[F.armDir*(ae+.06),ne-.34,0],material:M.bronze,raycast:E,children:e.jsx("sphereGeometry",{args:[.075,8,8]})}),e.jsx("mesh",{position:[F.armDir*.44,ne-.72,0],rotation:[0,0,F.armDir*-.75],material:M.darkTimber,raycast:E,children:e.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),e.jsx("mesh",{position:[Ke,re,.03],material:F.mat,raycast:E,children:e.jsx("planeGeometry",{args:[F.w,F.h,10,18]})}),e.jsx("mesh",{position:[F.armDir*(ae-.06),ne-.78,0],material:M.crimson,raycast:E,children:e.jsx("cylinderGeometry",{args:[.025,.045,.76,6]})})]},Y)}),e.jsxs("group",{position:[-4.25,1.56,1.35],children:[e.jsx("mesh",{material:v,raycast:E,children:e.jsx("cylinderGeometry",{args:[.14,.2,.72,6]})}),e.jsx("mesh",{position:[0,.5,0],material:M.lantern,raycast:E,children:e.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),e.jsx("mesh",{position:[0,.7,0],material:M.bronze,raycast:E,children:e.jsx("coneGeometry",{args:[.28,.18,6]})})]})]}),e.jsxs("group",{position:[ge.x,-.35,ge.z],rotation:[0,ge.rotY,0],children:[e.jsx(ro,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:de("brochure")}),c?e.jsx("mesh",{geometry:c.geometry,material:c.material,scale:[1.04,.72,.94],raycast:E}):e.jsx(To,{parts:B.stoneBridge,materials:g,scale:[1.06,.75,.94]}),e.jsxs("group",{position:[0,5.02,0],scale:.86,children:[e.jsx("mesh",{position:[0,.16,0],material:v,raycast:E,children:e.jsx("boxGeometry",{args:[2.25,.32,.68]})}),e.jsx("mesh",{position:[0,.38,0],material:M.rosewood,raycast:E,children:e.jsx("boxGeometry",{args:[1.55,.16,.38]})}),e.jsxs("group",{ref:a,position:[0,.62,0],children:[e.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((F,Y)=>e.jsx("mesh",{position:[Math.sin(F)*1.34,Math.cos(F)*1.34,0],rotation:[0,0,-F],material:M.rosewood,raycast:E,children:e.jsx("boxGeometry",{args:[.1,2.72,.06]})},Y)),Be.map((F,Y)=>{const Ce=Y%2===0?.015:-.015;return e.jsxs("group",{position:[0,0,Ce],rotation:[0,0,-F],children:[e.jsx("mesh",{position:[0,.72,-.012],material:M.bambooRib,raycast:E,children:e.jsx("boxGeometry",{args:[.045,1.44,.024]})}),e.jsx("mesh",{geometry:z,position:[0,0,.012],material:b.fanEn[Y],raycast:E}),e.jsx("mesh",{geometry:z,position:[0,0,-.012],rotation:[0,Math.PI,0],material:b.fanZh[Y],raycast:E})]},Y)})]})]})]}),e.jsxs("group",{position:[Ee.x,0,Ee.z],rotation:[0,Ee.rotY,0],children:[e.jsx(ro,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:de("linkedin")}),S?e.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:S.geometry,material:S.material,raycast:E}):e.jsx(To,{parts:B.corridorBridge,materials:g,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([F,Y,Ce],ne)=>e.jsxs("group",{ref:ae=>{se.current[ne]=ae},position:[F,Y,Ce],children:[e.jsx("mesh",{position:[0,-.22,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),e.jsx("mesh",{position:[0,-.52,0],material:M.bronze,raycast:E,children:e.jsx("coneGeometry",{args:[.15,.3,8]})}),e.jsx("mesh",{position:[0,-.8,0],material:M.crimson,raycast:E,children:e.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ne)),io.map((F,Y)=>e.jsxs("group",{position:[F.x,4.46,0],scale:.72,children:[[-.58,.58].map((Ce,ne)=>e.jsx("mesh",{position:[Ce,1.06,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ne)),e.jsx(Wo,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:M.rosewood,silkMat:M.silkMount}),e.jsx("mesh",{position:[0,0,.06],material:F.mat,raycast:E,children:e.jsx("planeGeometry",{args:[1.42,1.42]})}),e.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:F.mat,raycast:E,children:e.jsx("planeGeometry",{args:[1.42,1.42]})}),e.jsx("mesh",{position:[0,-.94,0],material:M.bronze,raycast:E,children:e.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),e.jsx("mesh",{position:[0,-1.12,0],material:M.crimson,raycast:E,children:e.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},Y))]}),e.jsxs("group",{position:[eo.x,0,eo.z],rotation:[0,eo.rotY,0],children:[e.jsx(ro,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:de("web")}),e.jsxs("group",{scale:1.06,children:[e.jsx(To,{parts:B.museumHall,materials:R}),e.jsx("mesh",{position:[-2.1,3.3,-3.32],material:b.webDesk,raycast:E,children:e.jsx("planeGeometry",{args:[4.3,2.5]})}),e.jsx("mesh",{position:[-2.1,3.3,-3.22],material:M.museumGlass,raycast:E,children:e.jsx("planeGeometry",{args:[4.34,2.54]})}),e.jsx("mesh",{position:[-7.65,3.26,-3.52],material:b.webMob,raycast:E,children:e.jsx("planeGeometry",{args:[1.48,2.42]})}),e.jsx("mesh",{position:[-7.65,3.26,-3.42],material:M.museumGlass,raycast:E,children:e.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:R.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:R.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:R.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:R.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:R.gardenBamboo}].map((F,Y)=>e.jsxs("group",{position:F.pos,rotation:[0,Y*.9,0],children:[e.jsx("mesh",{position:[0,F.h*.5,0],material:F.mat,raycast:E,children:e.jsx("planeGeometry",{args:[F.w,F.h]})}),e.jsx("mesh",{position:[0,F.h*.5,0],rotation:[0,Math.PI*.52,0],material:F.mat,raycast:E,children:e.jsx("planeGeometry",{args:[F.w,F.h]})})]},Y))]})]})]})}const ls=ct.memo(is);J.preload("assets/models/hy-stone-bridge.glb?v=warm3",Ve);J.preload("assets/models/hy-exhibit-pavilion.glb?v=warm3",Ve);J.preload("assets/models/hy-opera-stage.glb?v=warm3",Ve);J.preload("assets/models/hy-corridor-bridge.glb",Ve);const cs=new Eo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function us({quality:t}){const{gl:o,scene:i,camera:l}=No(),f=G.useRef();G.useRef(0);const h=G.useMemo(()=>Ut(),[]),d=G.useMemo(()=>Ot(),[]),x=G.useMemo(()=>{if(t==="low")return null;const r=t==="high"?384:256,v=new Rt(r,r,{minFilter:$o,magFilter:$o,format:_t,depthBuffer:!0,stencilBuffer:!1}),c=new Gt;c.layers.set(1);const n=new me,y=new me,S=new me,R=new Eo;return{rt:v,virtualCam:c,lookDir:n,target:y,up:S,reflMatrix:R}},[t]);G.useEffect(()=>(x?(h.uniforms.uReflectMap.value=x.rt.texture,h.uniforms.uUseReflect.value=1):(h.uniforms.uReflectMap.value=null,h.uniforms.uUseReflect.value=0),()=>{x&&x.rt.dispose()}),[x,h]);const w=t==="high"?520:t==="medium"?280:140,g=G.useMemo(()=>{const r=new rt(.022,1.35),v=new At;v.index=r.index,v.attributes.position=r.attributes.position;const c=new Float32Array(w*3),n=new Float32Array(w);for(let y=0;y<w;y++)c[y*3+0]=(Math.random()-.5)*68,c[y*3+1]=Math.random()*28,c[y*3+2]=(Math.random()-.5)*68,n[y]=15+Math.random()*8.5;return v.setAttribute("aOffset",new xo(c,3)),v.setAttribute("aSpeed",new xo(n,1)),v.instanceCount=w,r.dispose(),v},[w]);return G.useEffect(()=>()=>g.dispose(),[g]),fo(r=>{const v=r.clock.elapsedTime;if(h.uniforms.uTime.value=v,d.uniforms.uTime.value=v,d.uniforms.uCamPos.value.copy(l.position),!x||!f.current)return;const{rt:c,virtualCam:n,lookDir:y,target:S,up:R,reflMatrix:B}=x;n.fov=l.fov,n.aspect=l.aspect,n.near=l.near,n.far=Math.min(l.far,135),n.updateProjectionMatrix(),n.position.set(l.position.x,-l.position.y,l.position.z),l.getWorldDirection(y),S.copy(l.position).add(y),S.y=-S.y,R.set(0,1,0).applyQuaternion(l.quaternion),R.y=-R.y,n.up.copy(R),n.lookAt(S),n.updateMatrixWorld(),n.updateMatrixWorld(!0),B.copy(cs),B.multiply(n.projectionMatrix),B.multiply(n.matrixWorldInverse),h.uniforms.uReflectMatrix.value.copy(B),f.current.visible=!1;const j=o.getRenderTarget();o.setRenderTarget(c),o.clear(),o.render(i,n),o.setRenderTarget(j),f.current.visible=!0}),e.jsx("group",{name:"CanalWaterAndRain",children:e.jsx("mesh",{ref:f,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:h,renderOrder:1,children:e.jsx("planeGeometry",{args:[90,640,1,1]})})})}function fs({ctrlRef:t,scrollEntered:o,onWaypointChange:i,onCruiseChange:l,onOverviewChange:f,onReady:h}){const{camera:d,gl:x}=No(),w=G.useRef({currentPos:new me(...fe.vista.pos),currentTarget:new me(...fe.vista.target),goalPos:new me(...fe.vista.pos),goalTarget:new me(...fe.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),g=()=>{const n=w.current,y=n.goalPos.clone().sub(n.goalTarget);n.orbitRadius=Math.max(8,Math.min(245,y.length())),n.orbitYaw=Math.atan2(y.x,y.z),n.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,y.y/n.orbitRadius)))},r=n=>{const y=Math.max(0,Math.min(1,(n.y-12)/55)),S=-86-y*100,R=74+y*105;n.z=Math.max(S,Math.min(R,n.z));const B=we(n.z),j=n.x-B,T=Math.abs(j),z=24+y*145;T>z&&(n.x=B+Math.sign(j)*z);const M=Math.max(0,(Math.abs(n.x-B)-16)/22),b=M>0?4.5+M*24:2.2,_=Math.max(b,Xe(n.x,n.z)+1.6);n.y<_&&(n.y=_),n.y>175&&(n.y=175)};G.useEffect(()=>{d.position.set(...fe.vista.pos),d.lookAt(...fe.vista.target),g(),h&&h()},[d,h]),G.useImperativeHandle(t,()=>({playEntrance:()=>{const n=w.current;n.isCruise=!1,n.isOverview=!1,n.currentPos.set(fe.vista.pos[0],fe.vista.pos[1]+5.5,fe.vista.pos[2]+15),n.currentTarget.set(fe.vista.target[0],fe.vista.target[1]+2.5,fe.vista.target[2]),n.goalPos.set(...fe.vista.pos),n.goalTarget.set(...fe.vista.target),n.isFlying=!0,g()},flyTo:n=>{const y=fe[n]||fe.vista,S=w.current;S.isCruise=!1,S.isOverview=n==="overview",S.goalPos.set(...y.pos),S.goalTarget.set(...y.target),S.isFlying=!0,g()},setCruise:n=>{const y=w.current;y.isOverview=!1,y.isCruise=n,n&&(y.isFlying=!1,y.cruiseT=0)},setOverview:n=>{const y=w.current;y.isCruise=!1,y.isOverview=n;const S=n?fe.overview:fe.vista;y.goalPos.set(...S.pos),y.goalTarget.set(...S.target),y.isFlying=!0,g()}}),[]),G.useEffect(()=>{const n=x.domElement;n.style.cursor="grab";const y=_=>{if(!o||_.button!==0)return;const m=w.current;m.isDragging=!0,m.lastX=_.clientX,m.lastY=_.clientY,m.isFlying=!1,m.isCruise&&(m.isCruise=!1,l&&l(!1)),m.isOverview&&(m.isOverview=!1,f&&f(!1)),g(),n.style.cursor="grabbing"},S=_=>{const m=w.current;if(!m.isDragging)return;const I=_.clientX-m.lastX,W=_.clientY-m.lastY;m.lastX=_.clientX,m.lastY=_.clientY,m.orbitYaw-=I*.0052,m.orbitPitch=Math.max(.06,Math.min(1.18,m.orbitPitch+W*.0042));const a=Math.cos(m.orbitPitch);m.goalPos.set(m.goalTarget.x+Math.sin(m.orbitYaw)*a*m.orbitRadius,m.goalTarget.y+Math.sin(m.orbitPitch)*m.orbitRadius,m.goalTarget.z+Math.cos(m.orbitYaw)*a*m.orbitRadius),r(m.goalPos)},R=()=>{w.current.isDragging=!1,n.style.cursor="grab"},B=_=>{if(!o)return;_.preventDefault();const m=w.current;m.isFlying=!1,m.isCruise&&(m.isCruise=!1,l&&l(!1)),g();const I=_.deltaY<0,W=Math.min(5.5,Math.abs(_.deltaY)*.022);if(I&&m.orbitRadius<=16){const k=m.goalTarget.clone().sub(m.goalPos);k.y*=.25,k.lengthSq()>1e-4&&(k.normalize().multiplyScalar(W),m.goalPos.z+k.z>-34&&(m.goalPos.add(k),m.goalTarget.add(k),m.goalPos.y=Math.max(4.6,m.goalPos.y),r(m.goalPos),g()));return}if(!I&&m.goalTarget.z<-12&&m.orbitRadius>=22){const k=m.goalPos.clone().sub(m.goalTarget);k.y*=.25,k.lengthSq()>1e-4&&(k.normalize().multiplyScalar(W),m.goalPos.add(k),m.goalTarget.add(k),m.goalTarget.z>-8&&(m.goalTarget.z=-8),r(m.goalPos),g());return}m.orbitRadius=Math.max(12,Math.min(245,m.orbitRadius*(1+_.deltaY*.00105)));const a=Math.cos(m.orbitPitch);m.goalPos.set(m.goalTarget.x+Math.sin(m.orbitYaw)*a*m.orbitRadius,m.goalTarget.y+Math.sin(m.orbitPitch)*m.orbitRadius,m.goalTarget.z+Math.cos(m.orbitYaw)*a*m.orbitRadius),r(m.goalPos)};let j=0;const T=(_,m)=>Math.hypot(_.clientX-m.clientX,_.clientY-m.clientY),z=_=>{if(!o)return;const m=w.current;m.isFlying=!1,m.isCruise&&(m.isCruise=!1,l&&l(!1)),m.isOverview&&(m.isOverview=!1,f&&f(!1)),g(),_.touches.length===1?(m.isDragging=!0,m.lastX=_.touches[0].clientX,m.lastY=_.touches[0].clientY,j=0):_.touches.length>=2&&(m.isDragging=!1,j=T(_.touches[0],_.touches[1]))},M=_=>{if(!o)return;const m=w.current;if(_.touches.length>=2&&j>0){_.preventDefault();const I=T(_.touches[0],_.touches[1]),W=j/Math.max(10,I);j=I,m.orbitRadius=Math.max(9,Math.min(245,m.orbitRadius*W));const a=Math.cos(m.orbitPitch);m.goalPos.set(m.goalTarget.x+Math.sin(m.orbitYaw)*a*m.orbitRadius,m.goalTarget.y+Math.sin(m.orbitPitch)*m.orbitRadius,m.goalTarget.z+Math.cos(m.orbitYaw)*a*m.orbitRadius),r(m.goalPos)}},b=_=>{_.touches.length<2&&(j=0),_.touches.length===0&&(w.current.isDragging=!1)};return n.addEventListener("pointerdown",y),window.addEventListener("pointermove",S),window.addEventListener("pointerup",R),n.addEventListener("wheel",B,{passive:!1}),n.addEventListener("touchstart",z,{passive:!0}),n.addEventListener("touchmove",M,{passive:!1}),n.addEventListener("touchend",b,{passive:!0}),()=>{n.removeEventListener("pointerdown",y),window.removeEventListener("pointermove",S),window.removeEventListener("pointerup",R),n.removeEventListener("wheel",B),n.removeEventListener("touchstart",z),n.removeEventListener("touchmove",M),n.removeEventListener("touchend",b)}},[x,o,l,f]);const v=G.useMemo(()=>{const n=[new me(...fe.vista.pos),...ho.map(S=>new me(...fe[S].pos))],y=[new me(...fe.vista.target),...ho.map(S=>new me(...fe[S].target))];return{pos:new Lo(n),look:new Lo(y)}},[]),c=G.useRef(-1);return fo((n,y)=>{const S=w.current,R=Math.min(y,.05);if(S.isCruise){S.cruiseT=(S.cruiseT+R*.022)%1,v.pos.getPointAt(S.cruiseT,S.goalPos),v.look.getPointAt(S.cruiseT,S.goalTarget);const z=Math.min(ho.length-1,Math.floor(S.cruiseT*ho.length));z!==c.current&&(c.current=z,i&&i(ho[z]))}const B=S.isDragging?11.5:S.isFlying?4.4:6,j=1-Math.exp(-B*R);S.currentPos.lerp(S.goalPos,j),S.currentTarget.lerp(S.goalTarget,j);const T=!S.isDragging&&!S.isCruise&&!S.isOverview?Math.sin(n.clock.elapsedTime*.45)*.08:0;d.position.set(S.currentPos.x,S.currentPos.y+T,S.currentPos.z),d.lookAt(S.currentTarget)}),null}function ms(){const{gl:t,scene:o,camera:i}=No(),l=G.useRef(!1);return G.useEffect(()=>{if(l.current)return;const f=setTimeout(()=>{if(!l.current){l.current=!0;try{t.compile(o,i)}catch{}}},180);return()=>clearTimeout(f)},[t,o,i]),null}function ds(t,o=1){if(typeof window>"u")return 1;const i=t==="high"?21e5:t==="medium"?135e4:85e4,l=Math.max(1,window.innerWidth*window.innerHeight),f=Math.sqrt(i/l),h=t==="high"?1.65:t==="medium"?1.25:1,d=window.devicePixelRatio||1,x=Math.min(d,h,f)*o;return Math.max(.75,Math.min(1.65,Number(x.toFixed(2))))}const ps=G.forwardRef(function({quality:o,paused:i,scrollEntered:l,bridgeFanFlipped:f,onReady:h,onWaypointChange:d,onCruiseChange:x,onOverviewChange:w,onHoverArtifact:g,onClickArtifact:r,onAutoDowngrade:v},c){const n=G.useRef(null),y=G.useRef(!1),[S,R]=G.useState(1);G.useImperativeHandle(c,()=>({playEntrance:()=>n.current&&n.current.playEntrance(),flyTo:j=>n.current&&n.current.flyTo(j),setCruise:j=>n.current&&n.current.setCruise(j),setOverview:j=>n.current&&n.current.setOverview(j)}));const B=ds(o,S);return e.jsxs(Yt,{dpr:B,frameloop:i?"never":"always",shadows:!1,gl:{antialias:o!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.4,far:980,position:fe.vista.pos},onCreated:({gl:j,scene:T})=>{j.toneMapping=Dt,j.toneMappingExposure=1.08,j.outputColorSpace=Te,T.background=null,T.fog=new Ht("#d0e0eb",.00108)},children:[e.jsx(Bt,{bounds:()=>[32,54],onChange:({factor:j})=>{R(.8+j*.2)},onDecline:()=>{if(y.current||o==="low")return;y.current=!0,v&&v(o==="high"?"medium":"low")}}),e.jsx("hemisphereLight",{args:["#d8ecff","#7a6f5e",1.78],onUpdate:j=>j.layers.enable(1)}),e.jsx("directionalLight",{position:[-42,68,48],intensity:2.15,color:"#fff1d6",onUpdate:j=>j.layers.enable(1)}),e.jsx("directionalLight",{position:[44,52,28],intensity:.55,color:"#b8d8f5",onUpdate:j=>j.layers.enable(1)}),e.jsx(fs,{ctrlRef:n,scrollEntered:l,onWaypointChange:d,onCruiseChange:x,onOverviewChange:w,onReady:h}),e.jsx(us,{quality:o}),e.jsx(ms,{}),e.jsx(G.Suspense,{fallback:null,children:e.jsx(Jt,{quality:o})}),e.jsx(G.Suspense,{fallback:null,children:e.jsx(ls,{bridgeFanFlipped:f,onHoverArtifact:g,onClickArtifact:r})}),e.jsx(G.Suspense,{fallback:null,children:e.jsx(as,{quality:o})})]})}),xs=ct.memo(ps);export{xs as default};
