import{C as $,S as qe,V as Qt,M as fo,a as ge,B as os,D as _e,b as Te,d as Ye,F as _o,e as mo,u as Tt,f as Wt,r as A,E as ss,g as Ee,h as Po,N as Go,P as as,i as ns,k as ke,l as po,m as St,j as a,I as jt,n as Ke,O as mt,o as ot,p as Pe,q as Xe,s as Mt,t as ho,v as te,w as Qe,x as rs,L as is,y as go,A as vo,z as Bo,T as ls,G as cs,H as Lt,J as co,K as us,Q as Wo,U as Do,R as Ho,W as ds,X as fs,Y as ms,Z as ps,$ as jo,a0 as hs,a1 as gs,a2 as vs,a3 as xs,a4 as ys,a5 as ws,a6 as bs}from"./vendor-three-CEwW8b5F.js";import{A as Ct}from"./index-BZeeqvDa.js";const X=.92,zs=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],Ms=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Yo(e,o){if(o>=e[0][0])return e[0][1];const l=e.length-1;if(o<=e[l][0])return e[l][1];for(let n=0;n<l;n++){const u=e[n][0],d=e[n+1][0];if(o<=u&&o>=d){const c=(u-o)/(u-d),v=c<.14?.5*(c/.14)*(c/.14)*.28:c>.86?1-.5*((1-c)/.14)*((1-c)/.14)*.28:c;return e[n][1]+(e[n+1][1]-e[n][1])*v}}return e[l][1]}function Rt(e){return Yo(zs,e)}function Ft(e){return Yo(Ms,e)}function ue(e){return .5*(Rt(e)+Ft(e))}function Ce(e){return .5*(Ft(e)-Rt(e))}function Xt(e){const l=ue(e-.6)-ue(e+.6);return Math.atan2(l,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function Ze(e,o){const l=Math.max(0,o),n=Math.min(1,l/10),u=n*n*(3-2*n),d=Math.sin(l*e.curveFreq+e.phase)-Math.sin(e.phase),c=Math.sin(l*e.curveFreq2+e.phase2)-Math.sin(e.phase2),v=Math.max(0,(l-18)/88),y=(e.outerSweep||0)*v*v;return e.z+u*(l*e.drift+e.curveAmp*d+e.curveAmp2*c+y)}function ft(e,o){const l=Math.max(0,o);if(l>=e.length)return 0;const n=1-.24*Math.min(1,l/(e.length*.72)),u=Math.sin(l*.11+e.phase*1.3)*e.widthWave,d=Math.max(.76,e.halfW*n+u),c=34;if(l>e.length-c){const v=Math.max(0,(e.length-l)/c),y=v*v*(3-2*v);return d*y}return d}const Je=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function yt(e,o){const l=Re[e.parentIdx],n=Ze(l,e.startD),u=Math.max(0,o-e.startD),d=u*u/(u+10),c=Math.sin(u*e.freq1+e.phase)-Math.sin(e.phase),v=Math.sin(u*e.freq2+e.phase2)-Math.sin(e.phase2),y=u/78,j=(e.outerSweep||0)*y*y;return n+e.dirZ*(d*e.forkSlope)+e.bendAmp*c+e.bendAmp2*v+j}function wt(e,o){if(o>=e.endD)return 0;const l=Math.max(0,o-e.startD),n=1-.22*Math.min(1,l/((e.endD-e.startD)*.72)),u=Math.max(.62,e.halfW*n+Math.sin(l*.14+e.phase)*.1),d=28;if(o>e.endD-d){const c=Math.max(0,(e.endD-o)/d),v=c*c*(3-2*c);return u*v}return u}function eo(e,o){const l=Re[e.parentIdx],n=ue(l.z),u=Ce(l.z),d=yt(e,o);return{x:n+l.side*(u+o),z:d,hw:wt(e,o),side:l.side,d:o}}function rt(e,o,l,n=0){const u=Re[e],d=ue(u.z),c=Ce(u.z),v=(o-d)*u.side-c;if(v>=-.8&&v<=u.length+n){const y=Ze(u,Math.max(0,v)),j=ft(u,Math.max(0,v));if(j>.08&&Math.abs(l-y)<=j+n)return!0}return!1}function it(e,o,l,n=0){const u=Je[e],d=Re[u.parentIdx],c=ue(d.z),v=Ce(d.z),y=(o-c)*d.side-v;if(y>=u.startD-1&&y<=u.endD+n){const j=Math.max(u.startD,y),m=yt(u,j),S=wt(u,j);if(S>.08&&Math.abs(l-m)<=S+n)return!0}return!1}function dt(e,o,l=0){for(let n=0;n<Re.length;n++)if(rt(n,e,o,l))return!0;for(let n=0;n<Je.length;n++)if(it(n,e,o,l))return!0;return!1}function Ne(e,o){const l=Rt(o),n=Ft(o);if(e>=l&&e<=n)return-1.65;const u=e>n?e-n:l-e;if(u<=72)return X;const d=Math.min(1,(u-72)/18),c=d*d*(3-2*d),v=X*(1-c)+.52*c;if(u<=190)return v;const y=Math.min(1,(u-190)/85);return v+y*y*2.8}function ce(e,o,l=5.4){const n=ue(e),u=Ce(e),d=n+o*(u+l),c=Xt(e),v=(o>0?-Math.PI*.5:Math.PI*.5)-c*.75,y=Ne(d,e);return{x:d,y,z:e,rotY:v,side:o}}function to(e,o=5,l=5.2){const n=ue(e.z+l),u=Ce(e.z+l);return[n-e.side*Math.min(u-1.8,3.6),o,e.z+l]}function Ss(){const o={...ce(48,1,4.15),rotY:-.22},l=ce(43.5,-1,2.55),n=ce(26.5,1,2.45),u=ce(1.5,-1,2.15),d=15,c={x:ue(d),y:0,z:d,rotY:-Xt(d),side:0},v=-14.5,y={x:ue(v),y:.92,z:v,rotY:-Xt(v),side:0},j=-43,m={x:ue(j),y:1.05,z:j,rotY:0,side:0};return{vista:{pos:[ue(60.5)+.3,5.8,60.5],target:[ue(15)-.6,3.8,-6],anchor:[ue(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[o.x-1.35,3.35,o.z+8.4],target:[o.x+.45,3.1,o.z+.4],anchor:[o.x,o.y,o.z],placement:o},codeVideo:{pos:to(l,4.2,5.2),target:[l.x,3.4,l.z],anchor:[l.x,l.y,l.z],placement:l},expoVideo:{pos:to(n,4.3,6.2),target:[n.x,3.85,n.z],anchor:[n.x,n.y,n.z],placement:n},poster:{pos:to(u,4.9,8.2),target:[u.x,4.8,u.z],anchor:[u.x,u.y,u.z],placement:u},brochure:{pos:[c.x+.3,6.4,c.z+13.8],target:[c.x,5.6,c.z],anchor:[c.x,c.y,c.z],placement:c},linkedin:{pos:[y.x+.3,4.4,y.z+13],target:[y.x,3.7,y.z],anchor:[y.x,y.y,y.z],placement:y},web:{pos:[m.x-1.2,4.9,m.z+19.6],target:[m.x+.4,4.1,m.z-1.6],anchor:[m.x,m.y,m.z],placement:m}}}const Be=Ss(),vt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],xo=.0024,De={skyZenith:new $("#798f99"),skyMid:new $("#94a8b1"),skyHorizon:new $("#b3c3ca"),fogColor:new $("#9fb2ba"),mistColor:new $("#b4c4cb"),waterDeep:new $("#142523"),waterMid:new $("#223835"),waterSkyTint:new $("#b6cad3")},st=`
float computeJiangnanHeightFog(vec3 worldPos, vec3 camPos, float densityMul) {
  float dist = distance(camPos, worldPos);
  float camHigh = smoothstep(18.0, 62.0, camPos.y);
  // Crisp near-to-mid town (near darks stay deep!), cool cyan-grey aerial perspective only in far trees & hills
  float startDist = mix(54.0, 102.0, camHigh);
  float effDist = max(0.0, dist - startDist);
  float avgY = 0.5 * (camPos.y + max(0.0, worldPos.y));
  float heightThin = mix(1.0, 0.30, camHigh) * exp(-max(0.0, avgY - 14.0) * 0.012);
  float expFog = 1.0 - exp(-effDist * 0.0024 * densityMul * heightThin);
  float lowMist = exp(-max(0.0, worldPos.y - 0.8) * 0.15)
                * smoothstep(145.0, 310.0, dist)
                * 0.08 * (1.0 - camHigh * 0.76);
  return clamp(expFog + lowMist, 0.0, 0.80);
}
`;let oo=null;function yo(){if(oo)return oo;if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=64,e.height=64;const o=e.getContext("2d"),l=o.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(255, 224, 158, 0.95)"),l.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),l.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),l.addColorStop(1,"rgba(220, 96, 24, 0.0)"),o.fillStyle=l,o.fillRect(0,0,64,64);const n=new mo(e);return n.colorSpace=Te,n.needsUpdate=!0,oo=n,n}function Kt(e,{fogStart:o=20,fogEnd:l=305,waterDamp:n=.28,brightness:u=1.06,colorTint:d="#ffffff",plasterLift:c=1,bluestoneMap:v=null,floorBlendMaxY:y=-1,cacheKey:j="hy-ink-pbr-rain-v1"}={}){const m=e.clone();m.side=_e,m.fog=!1,m.metalnessMap=null,m.metalness=0,m.roughness=.88,m.envMapIntensity=1.65,m.map&&(m.map.colorSpace=Te,m.map.anisotropy=4,m.map.needsUpdate=!0),m.normalMap&&(m.normalScale=new Ye(.88,.88));const S=!!(v&&y>0);return m.customProgramCacheKey=()=>S?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",m.onBeforeCompile=h=>{h.uniforms.uHyFogColor={value:De.fogColor},h.uniforms.uHyFogStart={value:o},h.uniforms.uHyFogEnd={value:l},h.uniforms.uHyWaterDamp={value:n},h.uniforms.uHyBrightness={value:u},h.uniforms.uHyColorTint={value:new $(d)},h.uniforms.uHyPlasterLift={value:c},h.uniforms.uHyFloorStoneMap={value:v||m.map},h.uniforms.uHyFloorMaxY={value:S?y:-99},h.uniforms.uHyStoneTint={value:new $("#737a78")},h.vertexShader=h.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vHyWorldPos;
        varying vec3 vHyLocalPos;
        varying vec3 vHyLocalNorm;
        varying vec3 vHyWorldNorm;
        `).replace("#include <worldpos_vertex>",`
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
        `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`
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
        ${st}
        `).replace("#include <map_fragment>",`
        #include <map_fragment>
        diffuseColor.rgb = min(vec3(1.0), diffuseColor.rgb * uHyBrightness * uHyColorTint);

        float hyOrigLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        float hyUp = clamp(vHyWorldNorm.y, 0.0, 1.0);

        // Cool rainy Suzhou aged white plaster: strip warm yellow cast while preserving rain streaks & weathered mold
        float hyPlasterMask = 0.0;
        if (uHyPlasterLift > 0.01) {
          float pMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
          float pMin = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
          float pSat = (pMax - pMin) / max(pMax, 0.001);
          hyPlasterMask = smoothstep(0.38, 0.66, hyOrigLum) * (1.0 - smoothstep(0.11, 0.26, pSat)) * uHyPlasterLift;
          // Aged warm-ivory-grey Suzhou plaster (旧米灰白墙, capped <= 0.70 so WebGL never clips to harsh white!)
          vec3 agedPlaster = mix(diffuseColor.rgb, vec3(hyOrigLum) * vec3(0.955, 0.942, 0.910), 0.48);
          agedPlaster = min(vec3(0.70), agedPlaster * 0.94);
          diffuseColor.rgb = mix(diffuseColor.rgb, agedPlaster, clamp(hyPlasterMask, 0.0, 0.68));
        }

        // Cool rain-soaked dark grey-slate roof tiles (remove dusty brown warmth from sunny lighting!)
        float hyRoofTileMask = smoothstep(0.24, 0.70, hyUp) * (1.0 - smoothstep(0.14, 0.34, hyOrigLum));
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
        `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        // Automatic rain-wet roof tile sheen (0.30-0.44) vs matte damp white plaster (0.86-0.92)
        float hyRainVar = hyNoise(vHyWorldPos.xz * 0.65 + vec2(vHyWorldPos.y * 0.4));
        // High contrast: rain-slick dark slate roof tiles (0.22-0.36) vs matte aged plaster (0.88-0.94)
        float hyTileRough = mix(0.22, 0.36, hyRainVar);
        float hyPlasterRough = mix(0.88, 0.94, hyRainVar);
        float hyBaseRough = mix(roughnessFactor, hyPlasterRough, clamp(hyPlasterMask, 0.0, 1.0));
        roughnessFactor = mix(hyBaseRough, hyTileRough, clamp(hyRoofTileMask * 0.92, 0.0, 1.0));
        `).replace("#include <tonemapping_fragment>",`
        // 1. Strong grounded wall-foot contact AO + dark moss-cyan dampness (y = 0.88..2.25m) — locks buildings to ground!
        float hyDampWave = sin(vHyWorldPos.x * 0.55 + vHyWorldPos.z * 0.48) * 0.26;
        float hyWallFootBand = (1.0 - smoothstep(0.88, 2.25 + hyDampWave * 0.45, vHyWorldPos.y))
                             * smoothstep(0.58, 0.92, vHyWorldPos.y);
        float hyFootVert = 1.0 - smoothstep(0.55, 0.92, abs(vHyWorldNorm.y)) * 0.55;
        float hyContactAo = clamp(hyWallFootBand * hyFootVert * 0.54, 0.0, 0.56);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.76, 0.84, 0.82), hyWallFootBand * 0.45);
        gl_FragColor.rgb *= (1.0 - hyContactAo);

        // 1B. Deep under-eave & bridge-arch cavity AO (downward-facing undersides drop into rich overcast shadow!)
        float hyUnderEaveAo = smoothstep(0.05, 0.72, -vHyWorldNorm.y) * 0.56;
        gl_FragColor.rgb *= (1.0 - hyUnderEaveAo);

        // 2. Canal-edge rising waterline dampness along stone steps, quay bases & bridge piers (y = -0.15..1.38m)
        float hyDamp = (1.0 - smoothstep(-0.15, 1.38 + hyDampWave, vHyWorldPos.y)) * max(uHyWaterDamp, 0.34);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.50, 0.56, 0.55), clamp(hyDamp, 0.0, 0.70));

        // 3. Cool cyan-grey overcast skylight Fresnel sheen on rain-wet roof tiles
        vec3 hyV = normalize(cameraPosition - vHyWorldPos);
        float hyFresnel = pow(1.0 - max(0.0, dot(normalize(vHyWorldNorm), hyV)), 2.9);
        gl_FragColor.rgb += vec3(0.18, 0.21, 0.22) * hyRoofTileMask * hyFresnel * 0.62;

        // 4. Unified Height-Aware Exponential Fog + gentle distance desaturation
        float hyFogAmt = computeJiangnanHeightFog(vHyWorldPos, cameraPosition, 1.0);
        float hyLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(hyLum), hyFogAmt * 0.24);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHyFogColor, hyFogAmt);

        #include <tonemapping_fragment>
        `)},m.needsUpdate=!0,m}function ks(e=null){return new qe({side:os,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:e},uHasSkyMap:{value:e?1:0},uZenith:{value:De.skyZenith},uHorizon:{value:De.skyHorizon},uFogColor:{value:De.fogColor}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec3 worldPos = position + cameraPosition;
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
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
          // Equirectangular projection: dir = (0, 0, -1) maps to u = 0.5 (bright pearl break above canal axis!)
          float az = atan(dir.x, -dir.z);
          float u = fract(az / 6.2831853 + 0.5 + uTime * 0.0012);
          float v = clamp(0.5 + asin(clamp(dir.y, -1.0, 1.0)) / 3.14159265, 0.002, 0.998);
          // Decouple visible sky dome from PMREM reflection: press visible sky down to moody cool cyan-slate (~0.68x)
          col = texture2D(uSkyMap, vec2(u, v)).rgb * vec3(0.62, 0.70, 0.73);
        } else {
          float h = clamp(dir.y, 0.0, 1.0);
          col = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, h));
        }

        // Seamless horizon mist blend below/at the skyline so distant hills dissolve cleanly
        float horizonFade = 1.0 - smoothstep(-0.02, 0.075, dir.y);
        col = mix(col, uFogColor, horizonFade * 0.92);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function ut({map:e=null,baseColor:o="#ffffff",uvScale:l=1,wetnessStrength:n=.36,mossTint:u="#3d4c41",aoStrength:d=.85,aoFloor:c=.48,fogStart:v=20,fogEnd:y=305,isInstanced:j=!1,worldTriplanar:m=!1,side:S=_o}){const h={};return j&&(h.USE_INSTANCE_SEED=""),m&&(h.USE_WORLD_TRIPLANAR=""),new qe({side:S,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uBaseColor:{value:new $(o)},uUvScale:{value:l},uWetness:{value:n},uMossTint:{value:new $(u)},uAoStrength:{value:d},uAoFloor:{value:c},uFogColor:{value:De.fogColor},uFogStart:{value:v},uFogEnd:{value:y}},defines:h,vertexShader:`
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
      ${st}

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

        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.0);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.24);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function xt({map:e,tint:o="#5b6e56",swayAmp:l=.15,fogStart:n=20,fogEnd:u=280}){return new qe({side:_e,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:e},uTime:{value:0},uTint:{value:new $(o)},uSwayAmp:{value:l},uFogColor:{value:De.fogColor},uFogStart:{value:n},uFogEnd:{value:u}},vertexShader:`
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

      ${st}

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.24) discard;

        // Rain-damp desaturated cool Jiangnan foliage (no bright spring neon green!)
        float rawLum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        vec3 rainyTex = mix(tex.rgb, vec3(rawLum), 0.14);
        float tone = mix(0.82, 1.12, vSeed);
        vec3 col = rainyTex * uTint * tone;
        col *= mix(0.62, 1.12, clamp(vUv.y, 0.0, 1.0));

        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.05);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.28);
        col = mix(col, uFogColor, fogAmt);

        float alpha = smoothstep(0.24, 0.58, tex.a);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function so({vegColor:e="#33423d",rockColor:o="#485654",crestColor:l="#5c6a6a",rockStrength:n=.48,footMinY:u=1.5,footMaxY:d=10.5,waistMinY:c=7,waistMaxY:v=18.5,wispOpacity:y=.32,wispSpeed:j=.007,layerFade:m=.08,brushScale:S=.042}){return new qe({uniforms:{uTime:{value:0},uVegColor:{value:new $(e)},uRockColor:{value:new $(o)},uCrestColor:{value:new $(l)},uRockStrength:{value:n},uFogColor:{value:De.fogColor},uCloudColor:{value:De.mistColor},uFogDensity:{value:xo},uFootMinY:{value:u},uFootMaxY:{value:d},uWaistMinY:{value:c},uWaistMaxY:{value:v},uWispOpacity:{value:y},uWispSpeed:{value:j},uLayerFade:{value:m},uBrushScale:{value:S}},vertexShader:`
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
      float fbm2(vec2 p) {
        return vnoise(p) * 0.67 + vnoise(p * 2.04 + vec2(17.3, 9.1)) * 0.33;
      }
      ${st}

      void main() {
        vec3 n = normalize(vWorldNormal);
        float heightNorm = clamp(vTerrainData.r, 0.0, 1.0);
        float gullyFold = clamp(vTerrainData.g, 0.0, 1.0);
        float ridgeAo = clamp(vTerrainData.b, 0.52, 1.0);

        // 1. Multi-scale forested Taihu mountain texture (松竹密林肌理 + 纵深山沟暗影 + 苍岩山脊)
        float wrapCoord = vWorldPos.x * 0.72 + vWorldPos.z * 0.69;
        float wrapOrtho = vWorldPos.x * -0.69 + vWorldPos.z * 0.72;
        vec2 ravineUv = vec2(wrapCoord * 0.022 + vWorldPos.y * 0.012, vWorldPos.y * 0.028 + wrapOrtho * 0.018);
        float ravineMacro = fbm2(ravineUv);
        float ridgeSpur = 1.0 - abs(fbm2(ravineUv * 1.45 + vec2(4.2, 8.1)) * 2.0 - 1.0);
        float canopyGrove = fbm2(vWorldPos.xz * 0.055 + vec2(vWorldPos.y * 0.08 + 3.7));
        float canopyCrown = vnoise(vWorldPos.xz * 0.22 + vec2(vWorldPos.y * 0.28));
        float canopyDetail = vnoise(vWorldPos.xz * 0.48 + vec2(vWorldPos.y * 0.55 + 1.9));
        float forestGrain = canopyGrove * 0.45 + canopyCrown * 0.35 + canopyDetail * 0.20;

        float steepness = 1.0 - clamp(n.y, 0.0, 1.0);
        float exposedRock = smoothstep(0.26, 0.60, steepness * 1.35 + (ridgeSpur - 0.50) * 0.55)
                          * smoothstep(0.18, 0.72, heightNorm) * uRockStrength;

        // Deep dark-pine groves vs slightly lighter bamboo/broadleaf patches (real contrast, never flat grey!)
        vec3 darkPine = uVegColor * 0.58;
        vec3 lushSlope = uVegColor * 1.24;
        vec3 baseVeg = mix(darkPine, lushSlope, smoothstep(0.24, 0.78, forestGrain));
        vec3 rockTone = mix(uRockColor * 0.76, uCrestColor * 1.08, ridgeSpur);
        vec3 col = mix(baseVeg, rockTone, clamp(exposedRock, 0.0, 0.65));

        // 2. Sculpted overcast directional relief + deep dark-ink ravines & gully folds
        float sunDot = dot(n, normalize(vec3(-0.55, 0.68, 0.46)));
        float reliefShade = mix(0.62, 1.18, clamp(sunDot * 0.5 + 0.5, 0.0, 1.0));
        float ravineShade = mix(0.56, 1.12, smoothstep(0.22, 0.76, ravineMacro * 0.6 + ridgeSpur * 0.4));
        float gullyShadow = mix(0.68, 1.06, 1.0 - gullyFold * 0.75);
        col *= reliefShade * ravineShade * gullyShadow * mix(0.72, 1.06, ridgeAo);

        // 3. Authentic Jiangnan "云雾绕山腰 / 脚虚顶实": luminous valley mist hugs the mountain foot to separate layers cleanly
        vec2 wispUv = vec2(wrapCoord * 0.0055 - uTime * uWispSpeed, vWorldPos.y * 0.075 + wrapOrtho * 0.004);
        float wispField = fbm2(wispUv);
        float footMistBand = 1.0 - smoothstep(uFootMinY, uFootMaxY, vWorldPos.y + (wispField - 0.5) * 6.5);
        float valleyMist = footMistBand * (0.42 + 0.58 * smoothstep(0.24, 0.78, wispField)) * uWispOpacity;
        col = mix(col, uCloudColor, clamp(valleyMist, 0.0, 0.72));

        // 4. Layered aerial perspective: keep upper forested ridges readable (never washed into flat cardboard!)
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 0.72);
        float camHigh = smoothstep(18.0, 62.0, cameraPosition.y);
        float upperClarity = 1.0 - smoothstep(0.25, 0.92, heightNorm) * 0.24;
        float aerialAmt = clamp(max(hFog * upperClarity, uLayerFade * (1.0 - camHigh * 0.35)), 0.0, 0.80);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), aerialAmt * 0.22);
        col = mix(col, uFogColor, aerialAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function ct(e,{side:o=_o,softenAmount:l=.72,fogBoost:n=1.15,shade:u=.62,desat:d=.36,paperTint:c="#d8ceb8",opacity:v=1,circularMask:y=!1}={}){return new qe({side:o,transparent:v<.99||y,depthWrite:v>=.99&&!y,uniforms:{uMap:{value:e},uFogColor:{value:De.fogColor},uFogDensity:{value:xo},uSoftenAmount:{value:l},uFogBoost:{value:n},uShade:{value:u},uDesat:{value:d},uPaperTint:{value:new $(c)},uHover:{value:0},uOpacity:{value:v},uCircular:{value:y?1:0}},vertexShader:`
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
      ${st}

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

        float litGain = mix(uShade, 0.94, revealAmt);
        vec3 col = silkCol * litGain * edgeVig;
        col += vec3(0.11, 0.085, 0.048) * uHover * (1.0 - smoothstep(0.0, 1.2, r2) * 0.35);

        float farMask = smoothstep(28.0, 86.0, dist) * (1.0 - uHover * 0.65);
        float cLum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(cLum * 0.72 + 0.16), farMask * uSoftenAmount * 0.50);

        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, uFogBoost);
        float fogAmt = clamp(hFog + farMask * uSoftenAmount * 0.12, 0.0, 0.92);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function ao(e,{phase:o=0,swayAmp:l=.14,softenAmount:n=.5,fogBoost:u=1.05,shade:d=.72,desat:c=.24,paperTint:v="#ded6c3"}={}){return new qe({side:_e,uniforms:{uMap:{value:e},uTime:{value:0},uPhase:{value:o},uSwayAmp:{value:l},uFogColor:{value:De.fogColor},uFogDensity:{value:xo},uSoftenAmount:{value:n},uFogBoost:{value:u},uShade:{value:d},uDesat:{value:c},uPaperTint:{value:new $(v)},uHover:{value:0}},vertexShader:`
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

      ${st}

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

        float litGain = mix(uShade, 0.96, revealAmt) * vWaveShade;
        vec3 col = silkCol * litGain;
        col += vec3(0.10, 0.08, 0.045) * uHover;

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
    `})}function It(e=.46,o=.008,l=!0){return new qe({transparent:!0,depthWrite:!1,side:_e,uniforms:{uTime:{value:0},uColor:{value:De.mistColor},uOpacity:{value:e},uSpeed:{value:o},uPeriodic:{value:l?1:0}},vertexShader:`
      varying vec2 vUv;
      varying float vCamDist;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vCamDist = distance(cameraPosition, wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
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
        float cloud = smoothstep(0.26, 0.76, n1 * 0.68 + n2 * 0.32);

        float edgeX = uPeriodic > 0.5 ? 1.0 : (smoothstep(0.0, 0.25, uv.x) * smoothstep(1.0, 0.75, uv.x));
        float edgeY = smoothstep(0.0, 0.36, uv.y) * smoothstep(1.0, 0.30, uv.y);
        float nearFade = smoothstep(14.0, 36.0, vCamDist);
        // Gently soften mist opacity from high aerial altitude so town never looks obstructed
        float camThin = mix(1.0, 0.62, smoothstep(25.0, 75.0, cameraPosition.y));

        float alpha = cloud * edgeX * edgeY * nearFade * uOpacity * camThin;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(uColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Cs(e=null){return new qe({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new fo},uNormalMap:{value:e},uHasNormalMap:{value:e?1:0},uBoatPos:{value:[new Qt(0,999,0,-1),new Qt(0,999,0,-1),new Qt(0,999,0,-1)]},uDeepColor:{value:De.waterDeep},uMidColor:{value:De.waterMid},uSkyColor:{value:De.waterSkyTint},uFogColor:{value:De.fogColor}},vertexShader:`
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
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform vec4 uBoatPos[3];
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
            float phase = fract(t * 0.46 + h * 7.3);
            vec2 center = g + vec2(hash2(cell + g + 13.1), hash2(cell + g + 29.7)) - 0.5;
            float d = length(f - center);
            float ring = smoothstep(0.020, 0.0, abs(d - phase * 0.36)) * (1.0 - phase) * smoothstep(0.62, 0.95, h);
            r += ring;
          }
        }
        return clamp(r, 0.0, 1.0);
      }
      ${st}

      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float dist = distance(cameraPosition, vWorldPos);
        vec2 wp = vWorldPos.xz;

        // 1. Dual counter-scrolling fine ripple normal maps (breaks mirror reflections into horizontal ink streaks!)
        vec3 nPerturb = vec3(0.0, 1.0, 0.0);
        if (uHasNormalMap > 0.5) {
          vec2 uv1 = wp * vec2(0.14, 0.22) + vec2(uTime * 0.018, uTime * 0.032);
          vec2 uv2 = wp * vec2(0.24, 0.36) + vec2(-uTime * 0.015, -uTime * 0.024);
          vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
          vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
          nPerturb = normalize(vec3((n1.x + n2.x) * 0.85, 1.0, (n1.y + n2.y) * 1.15));
        } else {
          float w1 = sin(dot(wp, vec2(4.2, 7.6)) + uTime * 1.15);
          float w2 = cos(dot(wp, vec2(-7.8, 5.8)) - uTime * 0.92);
          nPerturb = normalize(vec3(w2 * 0.16, 1.0, w1 * 0.22));
        }

        // 2. Wupeng Boat Kelvin V-wake + subtle bow ripple (0 extra geometry!)
        float wakeFoam = 0.0;
        vec2 wakeNormalOff = vec2(0.0);
        for (int i = 0; i < 3; i++) {
          vec2 bPos = uBoatPos[i].xy;
          vec2 bDir = uBoatPos[i].zw;
          vec2 rel = wp - bPos;
          float d2 = dot(rel, rel);
          if (d2 < 240.0) {
            float along = dot(rel, bDir);
            float across = rel.x * (-bDir.y) + rel.y * bDir.x;
            float absAcross = abs(across);
            // Trailing V-wake behind bow (along from +2.4m back to -13.5m)
            if (along < 2.6 && along > -13.5) {
              float behind = max(0.0, 2.4 - along);
              float vArm = 0.58 + behind * 0.23;
              float armDist = abs(absAcross - vArm);
              float fadeBack = exp(-behind * 0.18) * smoothstep(0.0, 1.4, behind);
              float armWave = sin(behind * 3.8 - uTime * 4.2) * 0.5 + 0.5;
              float vLine = exp(-pow(armDist / (0.20 + behind * 0.045), 2.0)) * fadeBack;
              // Soft inner stern turbulence trail
              float sternTrail = exp(-pow(absAcross / (0.55 + behind * 0.08), 2.0))
                               * exp(-behind * 0.34) * smoothstep(1.2, 3.2, behind) * 0.35;
              wakeFoam += (vLine * (0.55 + 0.45 * armWave) + sternTrail) * 0.42;
              wakeNormalOff += sign(across) * vec2(-bDir.y, bDir.x) * vLine * 0.012;
            }
            // Delicate bow ripple right at boat nose
            float bowD = length(vec2(along - 2.65, across * 1.35));
            float bowRing = exp(-pow((bowD - 0.38) / 0.24, 2.0)) * 0.28;
            wakeFoam += bowRing;
          }
        }
        wakeFoam = clamp(wakeFoam, 0.0, 0.55);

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

          // Keep dark banks deep ink-celadon while letting warm lantern sparks & pearl sky shimmer through
          float reflLum = dot(reflSample, vec3(0.299, 0.587, 0.114));
          vec3 moodyRefl = mix(reflSample * vec3(0.76, 0.82, 0.80), uDeepColor, 0.34 + bankFactor * 0.22);
          // Preserve warm lantern sparkle reflections in dark water!
          float warmSpark = max(0.0, reflSample.r - reflSample.b) * smoothstep(0.22, 0.65, reflLum);
          moodyRefl += reflSample * warmSpark * 0.55;
          col = mix(waterBase, moodyRefl, clamp(0.46 + fresnel * 0.42, 0.42, 0.88));
        }

        // Subtle pearl-silver broken ripple glints down the open canal center
        float glint = smoothstep(0.14, 0.48, nPerturb.z * 0.65 + nPerturb.x * 0.35)
                    * rippleFade * (0.018 + fresnel * 0.065) * (0.35 + 0.65 * centerSkyMask);
        col += uSkyColor * glint;

        // Delicate foreground raindrop micro-ripples (only close to camera < 26m)
        if (dist < 26.0) {
          float rainFade = 1.0 - smoothstep(10.0, 26.0, dist);
          float rings = rainRings(wp * 0.82, uTime);
          col += uSkyColor * rings * rainFade * 0.042;
        }

        // Soft muted pearl-white V-wake foam behind cruising Wupeng boats
        col = mix(col, vec3(0.76, 0.81, 0.80), wakeFoam * 0.52);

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

        // Unified Height-Aware Exponential Fog + soft north/south canal horizon dissolve
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.02);
        float farHorizonMelt = 1.0 - smoothstep(-215.0, -128.0, vWorldPos.z);
        float rearHorizonMelt = smoothstep(135.0, 230.0, vWorldPos.z);
        float fogAmt = clamp(max(hFog, max(farHorizonMelt * 0.94, rearHorizonMelt * 0.92)), 0.0, 0.96);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Ps(){return new qe({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new ge},uColor:{value:new $("#e6ecee")}},vertexShader:`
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
    `})}function To(e){const u=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],d=u.length-1,c=[],v=[],y=[],j=[],m=[];for(let r=0;r<=268;r++){const P=230+-590*(r/268),i=ue(P),z=Ce(P);for(let g=0;g<=d;g++){const F=u[g],w=i+e*(z+F);let f;g===0?f=-1.65:g===1?f=-1.25:f=Ne(w,P),c.push(w,f,P);const M=g<=1?(f-X)/2.5:F/2.5,B=P/2.5;v.push(M,B),y.push(Math.max(0,F)),j.push(1)}}const S=d+1;for(let r=0;r<268;r++)for(let p=0;p<d;p++){const P=r*S+p,i=P+1,z=P+S,g=z+1;if(p>=2&&u[p]<=136){const F=.25*(c[P*3]+c[i*3]+c[z*3]+c[g*3]),w=.25*(c[P*3+2]+c[i*3+2]+c[z*3+2]+c[g*3+2]);if(dt(F,w,.65)||dt(c[P*3],c[P*3+2],.15)||dt(c[i*3],c[i*3+2],.15)||dt(c[z*3],c[z*3+2],.15)||dt(c[g*3],c[g*3+2],.15))continue}e>0?m.push(P,i,z,i,g,z):m.push(P,z,i,i,z,g)}const h=new ot;return h.setAttribute("position",new Pe(c,3)),h.setAttribute("uv",new Pe(v,2)),h.setAttribute("aBankDist",new Pe(y,1)),h.setAttribute("aCreekEdge",new Pe(j,1)),h.setIndex(m),h.computeVertexNormals(),h}function Ro(e){const u=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],d=u.length,c=[],v=[],y=[];for(let m=0;m<=96;m++){const h=51+-83*(m/96),r=ue(h),p=Ce(h);for(let P=0;P<d;P++){const[i,z]=u[P],g=r+e*(p+i);c.push(g,z,h),v.push(P/(d-1),h/2.2)}}for(let m=0;m<96;m++){const S=51+-83*((m+.5)/96);let h=!1;for(let r=0;r<Re.length;r++){const p=Re[r];if(p.side===e&&Math.abs(S-p.z)<p.halfW+.35){h=!0;break}}if(!h)for(let r=0;r<d-1;r++){const p=m*d+r,P=p+1,i=p+d,z=i+1;e>0?y.push(p,P,i,P,z,i):y.push(p,i,P,P,i,z)}}const j=new ot;return j.setAttribute("position",new Pe(c,3)),j.setAttribute("uv",new Pe(v,2)),j.setIndex(y),j.computeVertexNormals(),j}function Et(e,o,l){const n=Math.sin(e*127.1+o*311.7+l*74.7)*43758.5453;return n-Math.floor(n)}function Jt(e,o,l){const n=Math.floor(e),u=Math.floor(o),d=e-n,c=o-u,v=d*d*(3-2*d),y=c*c*(3-2*c),j=Et(n,u,l),m=Et(n+1,u,l),S=Et(n,u+1,l),h=Et(n+1,u+1,l);return j+(m-j)*v+(S-j)*y+(j-m-S+h)*v*y}function Fo(e,o,l,n=4){let u=0,d=.5,c=1;for(let v=0;v<n;v++)u+=d*Jt(e*c,o*c,l+v*19.3),c*=2.04,d*=.5;return u}function no(e,o,l,n=3){let u=0,d=.5,c=1;for(let v=0;v<n;v++){const y=Jt(e*c,o*c,l+v*23.7);u+=d*(1-Math.abs(y*2-1)),c*=2.06,d*=.5}return u}function Ws(){const e=[],o=[],l=[],n=[],u=[];let d=0;const c=(r,p,P=0)=>r>Rt(p)-P&&r<Ft(p)+P,v=(r,p,P,i,z=0,g=0,F=1,w=1)=>{const f=p[0]-r[0],M=p[2]-r[2],B=P[0]-r[0],G=P[2]-r[2],W=M*B-f*G,C=W>=0?[r,p,P,i]:[r,i,P,p],t=W>=0?[z,g,F,w]:[z,w,F,g];for(let b=0;b<4;b++){const U=C[b][0],O=C[b][1],J=C[b][2],Q=ue(J),ae=Ce(J),ee=Math.max(0,Math.abs(U-Q)-ae);e.push(U,O,J),o.push(ee/2.5,J/2.5),l.push(ee),n.push(t[b])}u.push(d,d+1,d+2,d,d+2,d+3),d+=4},y=(r,p,P)=>{const i=Math.max(0,Math.min(1,(P-r)/(p-r)));return i*i*(3-2*i)},j=4.15,m=78;for(let r=0;r<Re.length;r++){const p=Re[r],P=ue(p.z),i=Ce(p.z);for(const z of[-1,1])for(let g=0;g<m;g++){const F=g/m*(p.length+2.5),w=(g+1)/m*(p.length+2.5),f=P+p.side*(i+F),M=P+p.side*(i+w),B=ft(p,F),G=ft(p,w),W=Ze(p,F)+z*(B>.08?B+.04:-.06),C=Ze(p,w)+z*(G>.08?G+.04:-.06),t=W+z*j,b=C+z*j,U=.5*(f+M),O=.5*(W+C),J=.5*(O+.5*(t+b));let Q=c(U,O,.05);if(!Q){for(let le=0;le<Je.length;le++)if(it(le,f,W,.38)||it(le,M,C,.38)||it(le,U,O,.38)||it(le,U,J,.05)){Q=!0;break}}if(Q)continue;const ae=y(42,58,F)*(B>.08?y(.08,.45,B):0),ee=y(42,58,w)*(G>.08?y(.08,.45,G):0),oe=Ne(f,W)+.008,We=Ne(M,C)+.008,ie=oe*(1-ae)+.07*ae,be=We*(1-ee)+.07*ee,Me=Ne(M,b)+.008,ze=Ne(f,t)+.008;if(v([f,ie,W],[M,be,C],[M,Me,b],[f,ze,t],0,0,1,1),F>42&&B>.14&&G>.14){const le=W-z*Math.min(.45,B*.42),Fe=C-z*Math.min(.45,G*.42);v([f,-.22,le],[M,-.22,Fe],[M,be,C],[f,ie,W],0,0,0,0)}}}const S=58;for(let r=0;r<Je.length;r++){const p=Je[r],P=Re[p.parentIdx],i=ue(P.z),z=Ce(P.z);for(const g of[-1,1])for(let F=0;F<S;F++){const w=p.startD+F/S*(p.endD+2.5-p.startD),f=p.startD+(F+1)/S*(p.endD+2.5-p.startD),M=i+P.side*(z+w),B=i+P.side*(z+f),G=wt(p,w),W=wt(p,f),C=yt(p,w)+g*(G>.08?G+.04:-.06),t=yt(p,f)+g*(W>.08?W+.04:-.06),b=C+g*j,U=t+g*j,O=.5*(M+B),J=.5*(C+t),Q=.5*(J+.5*(b+U));let ae=c(O,J,.05);if(!ae){for(let Fe=0;Fe<Re.length;Fe++)if(rt(Fe,M,C,.38)||rt(Fe,B,t,.38)||rt(Fe,O,J,.38)||rt(Fe,O,Q,.05)){ae=!0;break}}if(ae)continue;const ee=y(42,58,w)*(G>.08?y(.08,.42,G):0),oe=y(42,58,f)*(W>.08?y(.08,.42,W):0),We=Ne(M,C)+.008,ie=Ne(B,t)+.008,be=We*(1-ee)+.07*ee,Me=ie*(1-oe)+.07*oe,ze=Ne(B,U)+.008,le=Ne(M,b)+.008;if(v([M,be,C],[B,Me,t],[B,ze,U],[M,le,b],0,0,1,1),w>42&&G>.14&&W>.14){const Fe=C-g*Math.min(.4,G*.42),D=t-g*Math.min(.4,W*.42);v([M,-.22,Fe],[B,-.22,D],[B,Me,t],[M,be,C],0,0,0,0)}}}const h=new ot;return h.setAttribute("position",new Pe(e,3)),h.setAttribute("uv",new Pe(o,2)),h.setAttribute("aBankDist",new Pe(l,1)),h.setAttribute("aCreekEdge",new Pe(n,1)),h.setIndex(u),h.computeVertexNormals(),h}function js(){const e=[],o=[],l=[];let n=0;const u=(P,i,z,g,F=0)=>{let w=[P,i,z,g];if(F!==0){const f=i[0]-P[0],M=i[1]-P[1],B=z[0]-P[0],G=z[1]-P[1];(f*G-M*B)*F<0&&(w=[P,g,z,i])}for(let f=0;f<4;f++)e.push(w[f][0],w[f][1],w[f][2]),o.push((w[f][0]+w[f][2])*.36,w[f][1]*.45);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},d=(P,i,z,g)=>{const F=i[0]-P[0],w=i[2]-P[2],f=z[0]-P[0],M=z[2]-P[2],G=w*f-F*M>=0?[P,i,z,g]:[P,g,z,i];for(let W=0;W<4;W++)e.push(G[W][0],G[W][1],G[W][2]),o.push(G[W][0]*.42,G[W][2]*.42);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},c=(P,i,z,g,F,w)=>{d([P,g,F],[P,g,w],[i,g,w],[i,g,F]),u([P,z,w],[i,z,w],[i,g,w],[P,g,w]),u([i,z,F],[P,z,F],[P,g,F],[i,g,F]),u([i,z,w],[i,z,F],[i,g,F],[i,g,w]),u([P,z,F],[P,z,w],[P,g,w],[P,g,F])},v=36,y=.28,j=44,m=-1.25,S=.945;for(let P=0;P<Re.length;P++){const i=Re[P],z=ue(i.z),g=Ce(i.z),F=Math.min(i.length,j);for(const b of[-1,1])for(let U=0;U<v;U++){const O=U/v*F,J=(U+1)/v*F,Q=z+i.side*(g+O),ae=z+i.side*(g+J),ee=Ze(i,O)+b*ft(i,O),oe=Ze(i,J)+b*ft(i,J),We=ee+b*y,ie=oe+b*y,be=.5*(Q+ae),Me=.5*(ee+oe);let ze=!1;for(let le=0;le<Je.length;le++)if(it(le,Q,ee,.32)||it(le,ae,oe,.32)||it(le,be,Me,.32)){ze=!0;break}ze||(u([Q,m,ee],[ae,m,oe],[ae,S,oe],[Q,S,ee],-b),d([Q,S,ee],[ae,S,oe],[ae,S,ie],[Q,S,We]))}const w=z+i.side*(g+.35),f=z+i.side*(g+2.85),M=Math.min(w,f),B=Math.max(w,f),G=ft(i,1.5)+1.25,W=Ze(i,1.5),C=12,t=.96;for(let b=0;b<C;b++){const U=b/C,O=(b+1)/C,J=W-G+U*G*2,Q=W-G+O*G*2,ae=.5*(U+O),ee=Math.sin(ae*Math.PI),oe=X+.04+ee*t,We=.28+(1-ee)*.22;c(M,B,oe-We,oe,J,Q),c(M,M+.22,oe,oe+.54,J,Q),c(B-.22,B,oe,oe+.54,J,Q)}}const h=24,r=.24;for(let P=0;P<Je.length;P++){const i=Je[P],z=Re[i.parentIdx],g=ue(z.z),F=Ce(z.z),w=Math.min(i.endD,j);if(!(w<=i.startD+1))for(const f of[-1,1])for(let M=0;M<h;M++){const B=i.startD+M/h*(w-i.startD),G=i.startD+(M+1)/h*(w-i.startD),W=g+z.side*(F+B),C=g+z.side*(F+G),t=yt(i,B)+f*wt(i,B),b=yt(i,G)+f*wt(i,G),U=t+f*r,O=b+f*r,J=.5*(W+C),Q=.5*(t+b);let ae=!1;for(let ee=0;ee<Re.length;ee++)if(rt(ee,W,t,.32)||rt(ee,C,b,.32)||rt(ee,J,Q,.32)){ae=!0;break}ae||(u([W,m,t],[C,m,b],[C,S-.015,b],[W,S-.015,t],-f),d([W,S-.015,t],[C,S-.015,b],[C,S-.015,O],[W,S-.015,U]))}}const p=new ot;return p.setAttribute("position",new Pe(e,3)),p.setAttribute("uv",new Pe(o,2)),p.setIndex(l),p.computeVertexNormals(),p}function Ts(){return new qe({uniforms:{uTime:{value:0},uFogColor:{value:new $(De.mist)}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uFogColor;
      varying vec3 vWorldPos;

      ${st}

      float pwHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float pwNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(pwHash(i), pwHash(i + vec2(1.0, 0.0)), f.x),
          mix(pwHash(i + vec2(0.0, 1.0)), pwHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float rip = pwNoise(p * 0.22 + vec2(uTime * 0.12, -uTime * 0.08)) * 0.55
                  + pwNoise(p * 0.65 - vec2(uTime * 0.16, uTime * 0.11)) * 0.45;
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(V.y, 0.04, 1.0);
        float fresnel = pow(1.0 - ndv, 3.2);

        vec3 deepWater = vec3(0.115, 0.165, 0.155);
        vec3 skySheen  = vec3(0.74, 0.78, 0.80);
        vec3 col = mix(deepWater, skySheen, clamp(0.16 + fresnel * 0.62 + (rip - 0.5) * 0.10, 0.0, 0.85));

        vec2 warped = p * 0.042 + vec2(pwNoise(p * 0.015), pwNoise(p * 0.015 + 9.2)) * 0.35;
        vec2 cell = abs(fract(warped) - 0.5);
        float dike = smoothstep(0.465, 0.495, max(cell.x, cell.y));
        vec3 dikeCol = vec3(0.095, 0.115, 0.085);
        col = mix(col, dikeCol, dike * 0.72);

        float rad = length(p - vec2(0.0, -30.0));
        float outerFade = smoothstep(140.0, 225.0, rad);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.02);
        float fogFinal = clamp(max(hFog, outerFade * 0.90), 0.0, 0.95);
        col = mix(col, uFogColor, fogFinal);

        gl_FragColor = vec4(col, 1.0);
      }
    `,depthWrite:!0,transparent:!1})}function ro({radius:e=210,radialDepth:o=46,segsTheta:l=104,segsR:n=8,baseY:u=-2.2,centerZ:d=-35,frontPeakH:c=36,sidePeakH:v=22,backPeakH:y=24,peaks:j=[],noiseAmp:m=5.2,ridgeAmp:S=3.8,seed:h=11}){const r=[],p=[],P=[],i=new Float32Array(l+1);for(let W=0;W<=l;W++){const C=W===l?0:W/l*Math.PI*2,t=Math.cos(C),b=Math.sin(C),U=Math.pow(Math.max(0,t),1.6),O=Math.pow(Math.max(0,-t),1.4),J=Math.pow(Math.abs(b),1.4);let Q=v*J+c*.44*U+y*.72*O+5.5;for(let ie=0;ie<j.length;ie++){const be=j[ie];let Me=C-be.ang;for(;Me>Math.PI;)Me-=Math.PI*2;for(;Me<-Math.PI;)Me+=Math.PI*2;const ze=Me<0?1:be.skew||.86,le=Me*ze/be.w;Q+=be.h*Math.exp(-le*le*.5)}const ae=Math.sin(C*3+h*1.1)*(m*.42)+Math.cos(C*5-h*.7)*(m*.3)+Math.sin(C*7+h*2.3)*(m*.18),ee=(Fo(t*3.2+h*.3,b*3.2-h*.2,h,4)-.5)*(m*1.45),oe=(no(t*6.2+1.2,b*6.2-.9,h+31,3)-.45)*(S*1.25),We=(no(t*14-.8,b*14+1.4,h+73,2)-.48)*(S*.42);i[W]=Math.max(3.5,Q+ae+ee+oe+We)}for(let W=0;W<=n;W++){const C=W/n,t=(C-.5)*o,b=Math.pow(Math.sin(C*Math.PI),.76);for(let U=0;U<=l;U++){const O=U===l?0:U/l*Math.PI*2,J=Math.cos(O),Q=Math.sin(O),ae=Math.sin(O*4+h)*(o*.22)+(Jt(J*3.2+h,Q*3.2,h)-.5)*(o*.18),ee=e+t+ae,oe=ee*Q,We=d-ee*J,ie=i[U],be=(Fo(J*5.2+C*1.4,Q*5.2-C*1.1,h+53,3)-.5)*2,Me=(no(J*7.5+C*1.8,Q*7.5,h+89,2)-.45)*(S*.85),ze=Math.max(0,ie*b+(be*1.9+Me)*b),le=u+ze;r.push(oe,le,We);const Fe=Math.max(0,Math.min(1,ze/Math.max(4,ie))),D=Math.max(0,Math.min(1,.5-be*.52)),Y=Math.max(.52,Math.min(1,.7+Fe*.26-Math.max(0,-be)*.16));p.push(Fe,D,Y)}}const z=l+1;for(let W=0;W<n;W++)for(let C=0;C<l;C++){const t=W*z+C,b=t+1,U=t+z,O=U+1;P.push(t,b,U,b,O,U)}const g=new ot;g.setAttribute("position",new Pe(r,3)),g.setAttribute("color",new Pe(p,3)),g.setIndex(P),g.computeVertexNormals();const F=[],w=[],f=[],M=Math.max(7.5,c*.28),B=Math.max(8,Math.round(2*Math.PI*e/96));for(let W=0;W<=l;W++){const C=W===l?0:W/l*Math.PI*2,t=Math.cos(C),b=Math.sin(C),U=Math.sin(C*4+h)*(o*.22)+(Jt(t*3.2+h,b*3.2,h)-.5)*(o*.18),O=e+U,J=O*b,Q=d-O*t,ae=u+i[W],ee=W/l*B;F.push(J,ae-M*.34,Q),w.push(ee,0),F.push(J,ae+M*.66,Q),w.push(ee,1)}for(let W=0;W<l;W++){const C=W*2,t=C+1,b=C+2,U=C+3;f.push(C,b,t,t,b,U)}const G=new ot;return G.setAttribute("position",new Pe(F,3)),G.setAttribute("uv",new Pe(w,2)),G.setIndex(f),G.computeVertexNormals(),{geo:g,canopyGeo:G}}function io(e,o,l,n=-30,u=72){const d=[],c=[],v=[];for(let j=0;j<=u;j++){const m=j/u,S=m*Math.PI*2,h=Math.sin(S)*e,r=n-Math.cos(S)*e;d.push(h,o,r),c.push(m,0),d.push(h,l,r),c.push(m,1)}for(let j=0;j<u;j++){const m=j*2,S=m+1,h=m+2,r=m+3;v.push(m,h,S,S,h,r)}const y=new ot;return y.setAttribute("position",new Pe(d,3)),y.setAttribute("uv",new Pe(c,2)),y.setIndex(v),y}function Rs({position:e=[-64,17.5,-235]}){const o=A.useMemo(()=>{const d=ut({baseColor:"#8c9394",wetnessStrength:.12,aoStrength:.35,aoFloor:.72}),c=ut({baseColor:"#3c4547",wetnessStrength:.12,aoStrength:.35,aoFloor:.68});return{body:d,eave:c}},[]);A.useEffect(()=>()=>{o.body.dispose(),o.eave.dispose()},[o]);const l=[{y:0,rWall:2.35,hWall:3.1,rEave:3.55,hEave:1.05},{y:3.6,rWall:2.02,hWall:2.7,rEave:3.12,hEave:.96},{y:6.7,rWall:1.72,hWall:2.4,rEave:2.7,hEave:.88},{y:9.5,rWall:1.44,hWall:2.1,rEave:2.32,hEave:.82},{y:12,rWall:1.18,hWall:1.8,rEave:1.98,hEave:.76}],n=d=>{if(!d.attributes.color){const c=new Float32Array(d.attributes.position.count*3).fill(1);d.setAttribute("color",new ho(c,3))}return d},u=A.useMemo(()=>{const d=[];for(const v of l){const y=n(new Xe(v.rWall*.94,v.rWall,v.hWall,8));y.translate(0,v.y+v.hWall*.5,0),d.push({geo:y,mat:o.body});const j=n(new Mt(v.rEave,v.hEave,8));j.translate(0,v.y+v.hWall+v.hEave*.36,0),d.push({geo:j,mat:o.eave})}const c=n(new Mt(.24,3.4,6));return c.translate(0,15.8,0),d.push({geo:c,mat:o.eave}),d},[o]);return A.useEffect(()=>()=>{u.forEach(d=>d.geo.dispose())},[u]),a.jsx("group",{position:e,name:"DistantSuzhouPagoda",children:u.map((d,c)=>a.jsx("mesh",{geometry:d.geo,material:d.mat,castShadow:!1,receiveShadow:!1},c))})}function Fs(){const e=[],o=[],l=[],n=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let u=0;for(let c=0;c<n.length;c++){const v=n[c],y=Math.cos(v.ang),j=Math.sin(v.ang),m=-j,S=y,h=v.w*.5,r=v.h*.52,p=v.lean*.38;e.push(v.ox-m*h,0,v.oz-S*h,v.ox+m*h,0,v.oz+S*h,v.ox+y*p-m*h*.65,r,v.oz+j*p-S*h*.65,v.ox+y*p+m*h*.65,r,v.oz+j*p+S*h*.65,v.ox+y*v.lean,v.h,v.oz+j*v.lean),o.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),l.push(u+0,u+1,u+2,u+1,u+3,u+2,u+2,u+3,u+4),u+=5}const d=new ot;return d.setAttribute("position",new Pe(e,3)),d.setAttribute("color",new Pe(o,3)),d.setIndex(l),d.computeVertexNormals(),d}function As(){return new qe({side:_e,uniforms:{uTime:{value:0},uRootColor:{value:new $("#1c261c")},uTipColor:{value:new $("#3c4d39")},uDryTipColor:{value:new $("#515c45")},uFogColor:{value:De.fogColor}},vertexShader:`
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

      ${st}
      void main() {
        vec3 tip = mix(uTipColor, uDryTipColor, smoothstep(0.55, 0.98, vSeed) * 0.65);
        vec3 col = mix(uRootColor, tip, pow(vH, 0.78));
        col *= mix(0.84, 1.12, fract(vSeed * 7.13));

        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.04);
        col = mix(col, uFogColor, fogAmt);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function _s(e,o){const l=e==="low",n=Fs(),u=[];let d=20261221;const c=()=>{d=d+1831565813|0;let r=Math.imul(d^d>>>15,1|d);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296},v=l?130:280;for(let r=0;r<v;r++){const p=r%2===0?-1:1,i=c()<.68?48+c()*16.5:64.5+c()*14,z=.75+Math.pow(c(),.85)*24.5;if(i<51.5&&z>2.2&&z<19.5&&c()<.62)continue;const g=ue(i),F=Ce(i),w=g+p*(F+z),f=.85+c()*.95;u.push({x:w,y:X-.02,z:i,rotY:c()*Math.PI*2,sx:f,sy:f*(.85+c()*.55),sz:f,seed:c()})}const y=l?65:150;for(let r=0;r<y;r++){const p=r%2===0?-1:1,P=54-c()*145,i=46+c()*12,z=ue(P),g=Ce(P),F=z+p*(g+i),w=1.05+c()*1.1;u.push({x:F,y:Ne(F,P)-.02,z:P,rotY:c()*Math.PI*2,sx:w,sy:w*(.9+c()*.55),sz:w,seed:c()})}const j=l?120:340;for(let r=0;r<j;r++){const p=r%2===0?-1:1,P=95-c()*255,i=60+Math.pow(c(),.82)*88,z=ue(P),g=Ce(P),F=z+p*(g+i),w=1.65+c()*1.85;u.push({x:F,y:Ne(F,P)-.04,z:P,rotY:c()*Math.PI*2,sx:w*1.25,sy:w*(.75+c()*.55),sz:w*1.25,seed:c()})}const m=new Float32Array(u.length);for(let r=0;r<u.length;r++)m[r]=u[r].seed;n.setAttribute("aSeed",new jt(m,1));const S=new Ke(n,o,u.length);S.frustumCulled=!1,S.castShadow=!1,S.receiveShadow=!1;const h=new mt;for(let r=0;r<u.length;r++){const p=u[r];h.position.set(p.x,p.y,p.z),h.rotation.set(0,p.rotY,0),h.scale.set(p.sx,p.sy,p.sz),h.updateMatrix(),S.setMatrixAt(r,h.matrix)}return S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),{mesh:S,geo:n}}function Gs({quality:e}){const{gl:o,scene:l}=Tt(),n=Wt({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});A.useMemo(()=>{n.skyMap.colorSpace=Te,n.skyMap.mapping=ss,n.skyMap.wrapS=Ee,n.skyMap.wrapT=Po,n.skyMap.needsUpdate=!0,n.canopyBand.colorSpace=Te,n.canopyBand.wrapS=Ee,n.canopyBand.wrapT=Po,n.canopyBand.needsUpdate=!0,[n.riceMap,n.pondMap].forEach(r=>{r.colorSpace=Te,r.wrapS=Ee,r.wrapT=Ee,r.anisotropy=4,r.needsUpdate=!0}),n.pondMask.colorSpace=Go,n.pondMask.wrapS=Ee,n.pondMask.wrapT=Ee,n.pondMask.anisotropy=4,n.pondMask.needsUpdate=!0},[n]),A.useEffect(()=>{if(!o||!l||!n.skyMap)return;const r=new as(o);r.compileEquirectangularShader();const p=r.fromEquirectangular(n.skyMap),P=l.environment;return l.environment=p.texture,l.environmentIntensity=1.18,r.dispose(),()=>{l.environment===p.texture&&(l.environment=P||null),p.dispose()}},[o,l,n.skyMap]);const u=A.useMemo(()=>ks(n.skyMap),[n.skyMap]);A.useEffect(()=>()=>u.dispose(),[u]);const d=A.useMemo(()=>As(),[]),c=A.useMemo(()=>_s(e,d),[e,d]),v=A.useMemo(()=>({west:To(-1),east:To(1),curbWest:Ro(-1),curbEast:Ro(1),sideGroundCollar:Ws(),sideQuaysAndBridges:js()}),[]),y=A.useMemo(()=>{[n.street,n.cobble,n.grass,n.map,n.normalMap,n.roughnessMap].forEach(p=>{p.wrapS=Ee,p.wrapT=Ee,p.anisotropy=4,p.needsUpdate=!0}),n.street.colorSpace=Te,n.cobble.colorSpace=Te,n.grass.colorSpace=Te,n.map.colorSpace=Te;const r=new ns({map:n.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:_e});return r.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",r.onBeforeCompile=p=>{p.uniforms.uRoadFogColor={value:De.fogColor},p.uniforms.uCobbleMap={value:n.cobble},p.uniforms.uGrassMap={value:n.grass},p.uniforms.uRiceMap={value:n.riceMap},p.uniforms.uPondMap={value:n.pondMap},p.uniforms.uPondMask={value:n.pondMask},p.vertexShader=p.vertexShader.replace("#include <common>",`
          #include <common>
          attribute float aBankDist;
          attribute float aCreekEdge;
          varying vec3 vRoadWorldPos;
          varying vec3 vRoadWorldNorm;
          varying float vBankDist;
          varying float vCreekEdge;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vec4 rwp = modelMatrix * vec4(transformed, 1.0);
          vRoadWorldPos = rwp.xyz;
          vRoadWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          vBankDist = aBankDist;
          vCreekEdge = aCreekEdge;
          `),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
          #include <common>
          uniform vec3 uRoadFogColor;
          uniform sampler2D uCobbleMap;
          uniform sampler2D uGrassMap;
          uniform sampler2D uRiceMap;
          uniform sampler2D uPondMap;
          uniform sampler2D uPondMask;
          varying vec3 vRoadWorldPos;
          varying vec3 vRoadWorldNorm;
          varying float vBankDist;
          varying float vCreekEdge;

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
          ${st}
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
          // Deeper rain-damp bluestone base (strip dry dusty grey, preserve calm slate-ink patina)
          // Mid-dark blue-grey wet bluestone (never <15% dead charcoal black!) so clearcoat & roughness gleam cleanly
          stoneTex = mix(vec3(0.11, 0.135, 0.145), stoneTex, 0.76) * 0.96;

          // 15m-25m world-coordinate macro FBM for organic wet patina & thin rainwater puddle basins
          float macroLum = rFbm(vRoadWorldPos.xz * 0.048);
          float macroWet = rFbm(vRoadWorldPos.xz * 0.066 + vec2(9.2, 4.1));
          float puddleField = rFbm(vRoadWorldPos.xz * 0.095 + vec2(3.4, 11.8));
          vec3 dryWetTint = mix(vec3(0.92, 0.96, 0.97), vec3(0.66, 0.74, 0.75), smoothstep(0.28, 0.72, macroWet));
          stoneTex *= mix(0.74, 1.02, macroLum) * dryWetTint;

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
          // Rain-damp Jiangnan wet moss-olive & paddy grey-green palette (eliminates bright SimCity green lawn!)
          vec3 gDeep = vec3(0.048, 0.068, 0.048);
          vec3 gLush = vec3(0.074, 0.098, 0.066);
          vec3 gSun  = vec3(0.098, 0.118, 0.080);
          vec3 gDry  = vec3(0.112, 0.116, 0.088);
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

          // Thin world-space rainwater puddles strictly on flat bluestone/cobble (never on vertical walls or grass!)
          float puddleMask = smoothstep(0.56, 0.72, puddleField) * (1.0 - finalGrassMask) * (1.0 - isWall);
          stoneOrCobble = mix(stoneOrCobble, stoneOrCobble * vec3(0.74, 0.78, 0.80), puddleMask * 0.75);

          vec3 townGround = mix(stoneOrCobble, grassTex, finalGrassMask);
          // Concentric Jiangnan rural zoning:
          //   Ring 1 (d = 52..68m):   Village-edge tree belt on damp mossy ground
          //   Ring 2 (d = 68..122m):  Mid-ring flooded rice paddies (江南稻田)
          //   Ring 3 (d = 122..210m): Outer-ring earthen fish ponds reflecting overcast sky (外围鱼塘)
          float zoneJitter = (rFbm(vRoadWorldPos.xz * 0.012 + vec2(2.7, 5.1)) - 0.5) * 16.0;
          float dZoned = vBankDist + zoneJitter;
          float outerRuralMask = smoothstep(56.0, 72.0, dZoned) * (1.0 - isWall * 0.92);
          float pondRingMask = smoothstep(110.0, 134.0, dZoned);

          // Sample seamless aerial rice paddies (rotated slight natural angle to avoid rigid screen alignment)
          vec2 rUv = vRoadWorldPos.xz / 48.0;
          vec3 riceCol = texture2D(uRiceMap, rUv).rgb;

          // Sample seamless aerial fish ponds with slight organic variation
          vec2 pUvA = vRoadWorldPos.xz / 58.0;
          vec2 pUvB = vec2(vRoadWorldPos.z, -vRoadWorldPos.x) / 72.0 + vec2(0.41, 0.19);
          float pBlend = smoothstep(0.32, 0.68, rFbm(vRoadWorldPos.xz * 0.009 + vec2(6.2, 1.4))) * 0.42;
          vec3 pondCol = mix(texture2D(uPondMap, pUvA).rgb, texture2D(uPondMap, pUvB).rgb, pBlend);
          float pondWater = mix(texture2D(uPondMask, pUvA).r, texture2D(uPondMask, pUvB).r, pBlend);

          // Soft cool overcast sky reflection strictly inside fish ponds
          pondCol = mix(pondCol * 0.92, pondCol * vec3(0.95, 1.02, 1.09) + vec3(0.04, 0.05, 0.055), pondWater * 0.58);

          vec3 ruralCol = mix(riceCol * 0.94, pondCol, pondRingMask);
          float paddyWaterMask = mix(0.18, pondWater, pondRingMask);
          float paddyZone = outerRuralMask;

          // Organic wet mossy earthen paddy-dike rim along outer side-canal banks (土坡田埂自然咬合水田贴图!)
          float dikeNoise = (rFbm(vRoadWorldPos.xz * 0.32 + vec2(4.1, 8.7)) - 0.5) * 0.30;
          float ruralCreekMask = smoothstep(42.0, 56.0, vBankDist) * (1.0 - smoothstep(0.05, 0.72, vCreekEdge + dikeNoise));
          float waterlineMud = smoothstep(42.0, 56.0, vBankDist) * (1.0 - smoothstep(0.0, 0.24, vCreekEdge + dikeNoise * 0.45));
          // Derive dike tone directly from surrounding rice/pond color so it harmonizes seamlessly with the paddy texture
          vec3 dikeBase = mix(ruralCol * vec3(0.76, 0.82, 0.72), vec3(0.13, 0.165, 0.135), 0.32);
          vec3 wetMudRim = mix(ruralCol * vec3(0.62, 0.68, 0.65), vec3(0.10, 0.13, 0.12), 0.42);
          vec3 ruralWithDike = mix(ruralCol, dikeBase, ruralCreekMask * 0.72);
          ruralWithDike = mix(ruralWithDike, wetMudRim, waterlineMud * 0.65);

          diffuseColor.rgb = mix(townGround, ruralWithDike, outerRuralMask);
          `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          // Damp matte stone patina (0.58-0.72) with glossy thin puddle basins (0.14-0.28) reflecting sky & warm lanterns; matte wet grass (0.90)
          float stoneRough = mix(0.24, 0.35, macroLum);
          float puddleRough = mix(0.15, 0.24, clamp(macroWet, 0.0, 1.0));
          float wetStoneRough = mix(stoneRough, puddleRough, puddleMask);
          float townRough = mix(wetStoneRough, 0.90, clamp(finalGrassMask + isWall * 0.5, 0.0, 1.0));
          float paddyRough = mix(0.88, 0.14, paddyWaterMask);
          paddyRough = mix(paddyRough, 0.82, ruralCreekMask * 0.65);
          paddyRough = mix(paddyRough, 0.24, waterlineMud * 0.78);
          roughnessFactor = mix(townRough, paddyRough, paddyZone);
          `).replace("#include <tonemapping_fragment>",`
          float rHeightFog = computeJiangnanHeightFog(vRoadWorldPos, cameraPosition, 1.02);
          float rOuter = smoothstep(145.0, 295.0, vBankDist);
          float rFarZ = 1.0 - smoothstep(-235.0, -135.0, vRoadWorldPos.z);
          float rNearZ = smoothstep(140.0, 240.0, vRoadWorldPos.z);
          float fogFinal = clamp(max(rHeightFog, max(rOuter * 0.62, max(rFarZ * 0.72, rNearZ * 0.70))), 0.0, 0.78);
          float rLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(rLum), fogFinal * 0.28);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uRoadFogColor, fogFinal);
          #include <tonemapping_fragment>
          `)},r.needsUpdate=!0,r},[n]),j=A.useMemo(()=>{const r=new ke({color:"#adb3ad",map:n.map,normalMap:n.normalMap,normalScale:new Ye(1,1),roughnessMap:n.roughnessMap,roughness:.74,metalness:0,fog:!0,side:_e});return r.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",r.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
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
          // True triplanar stone UVs so both N-S main canal & E-W side creek walls render crisp horizontal stone courses (no diagonal smear!)
          vec3 nAbs = abs(vCurbWorldNorm);
          vec2 uvTop = vCurbWorldPos.xz / 3.8;
          vec2 uvWallX = vec2(vCurbWorldPos.z / 3.8, vCurbWorldPos.y / 2.2);
          vec2 uvWallZ = vec2(vCurbWorldPos.x / 3.8, vCurbWorldPos.y / 2.2);
          vec2 wallUv = nAbs.x >= nAbs.z ? uvWallX : uvWallZ;
          float topMask = smoothstep(0.45, 0.78, nAbs.y);
          vec3 cTex = mix(texture2D(map, wallUv).rgb, texture2D(map, uvTop).rgb, topMask);
          float cLum = dot(cTex, vec3(0.299, 0.587, 0.114));
          vec3 cStone = mix(cTex, vec3(cLum), 0.30);
          // Lift weathered bluestone tone so side-canal quay walls match the soft grey main-canal masonry (never pitch black!)
          cStone = mix(vec3(0.24, 0.26, 0.25), cStone * 1.48, 0.76);
          float mottle = curbNoise(vCurbWorldPos.xz * 0.28) * 0.6 + curbNoise(vCurbWorldPos.xz * 0.85) * 0.4;
          float waterLineDamp = 1.0 - smoothstep(-0.08, 0.42, vCurbWorldPos.y);
          cStone *= mix(0.86, 1.04, mottle);
          cStone = mix(cStone, cStone * vec3(0.76, 0.82, 0.76), clamp(waterLineDamp * 0.26, 0.0, 0.28));
          diffuseColor.rgb *= cStone;
          `)},r.needsUpdate=!0,r},[n]),m=A.useMemo(()=>{const r=ro({radius:248,radialDepth:76,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),p=ro({radius:332,radialDepth:92,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),P=ro({radius:425,radialDepth:108,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),i=so({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),z=so({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),g=so({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:r.geo,canopyGeo:null,mat:i,canopyMat:null,pos:[0,0,0]},{geo:p.geo,canopyGeo:null,mat:z,canopyMat:null,pos:[0,0,0]},{geo:P.geo,canopyGeo:null,mat:g,canopyMat:null,pos:[0,0,0]}]},[n.canopyBand]),S=A.useMemo(()=>Ts(),[]);A.useEffect(()=>()=>{S.dispose(),v.sideGroundCollar.dispose(),v.sideQuaysAndBridges.dispose()},[S,v]);const h=A.useMemo(()=>{const r={geo:io(148,.5,18,-28,64),mat:It(.04,.005,!0)},p={geo:io(274,1.5,29,-30,72),mat:It(.22,.0055,!0)},P={geo:io(358,3,40,-30,72),mat:It(.26,-.0045,!0)},i={geo:new po(110,22),mat:It(.58,.009,!1),pos:[0,9.5,-142]};return[r,p,P,i]},[]);return A.useEffect(()=>()=>{h.forEach(r=>{r.geo.dispose(),r.mat.dispose()})},[h]),St(r=>{const p=r.clock.elapsedTime;u.uniforms.uTime.value=p,d.uniforms.uTime.value=p,S.uniforms.uTime.value=p;for(let P=0;P<m.length;P++)m[P].mat.uniforms.uTime.value=p;for(let P=0;P<h.length;P++)h[P].mat.uniforms.uTime.value=p}),a.jsxs("group",{name:"TaihuHillsAndSky",children:[a.jsx("mesh",{material:u,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:r=>r.layers.enable(1),children:a.jsx("sphereGeometry",{args:[90,32,20]})}),a.jsx("mesh",{geometry:v.west,material:y,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:v.east,material:y,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:v.curbWest,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:v.curbEast,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:v.sideGroundCollar,material:y,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:v.sideQuaysAndBridges,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("primitive",{object:c.mesh}),m.map((r,p)=>a.jsxs("group",{position:r.pos,children:[a.jsx("mesh",{geometry:r.geo,material:r.mat,castShadow:!1,receiveShadow:!1,onUpdate:P=>P.layers.enable(1)}),r.canopyGeo&&r.canopyMat&&a.jsx("mesh",{geometry:r.canopyGeo,material:r.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:P=>P.layers.enable(1)})]},p)),h.map((r,p)=>a.jsx("mesh",{geometry:r.geo,material:r.mat,position:r.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},p)),a.jsx(Rs,{position:[-64,17.5,-235]})]})}const de="assets/draco/";function uo(e){let o=null;return e.traverse(l=>{!o&&l.isMesh&&l.geometry&&(o={geometry:l.geometry,material:l.material})}),o}function Bs(e){let o=e>>>0;return function(){o|=0,o=o+1831565813|0;let l=Math.imul(o^o>>>15,1|o);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}function Ds(e=1,o=1,l=2,n=!1){const u=[],d=[],c=[];let j=0;for(let S=0;S<l;S++){const h=S/l*Math.PI+(S===1?.14:0),r=Math.cos(h),p=Math.sin(h);for(let i=0;i<=4;i++){const z=i/4,g=z*o;for(let F=0;F<=4;F++){const w=F/4,f=(w-.5)*e,M=Math.sin(w*Math.PI)*.12*e+Math.sin(z*Math.PI)*.06*o,B=f*r-M*p,G=f*p+M*r;u.push(B,g,G),d.push(w,z)}}const P=5;for(let i=0;i<4;i++)for(let z=0;z<4;z++){const g=j+i*P+z,F=g+1,w=g+P,f=w+1;c.push(g,F,w,F,f,w)}j+=5*5}if(n){const h=[{baseY:o*.48,domeH:o*.24,span:e*1.02,rot:0},{baseY:o*.66,domeH:o*.22,span:e*.86,rot:.78}];for(const r of h){const p=Math.cos(r.rot),P=Math.sin(r.rot);for(let z=0;z<=4;z++){const g=z/4;for(let F=0;F<=4;F++){const w=F/4,f=(w-.5)*r.span,M=(g-.5)*r.span,B=f*p-M*P,G=f*P+M*p,W=Math.min(1,Math.hypot(w-.5,g-.5)*1.45),C=r.baseY+Math.cos(W*Math.PI*.5)*r.domeH;u.push(B,C,G),d.push(.08+w*.84,.34+g*.6)}}const i=5;for(let z=0;z<4;z++)for(let g=0;g<4;g++){const F=j+z*i+g,w=F+1,f=F+i,M=f+1;c.push(F,f,w,w,f,M)}j+=5*5}}const m=new ot;return m.setAttribute("position",new Pe(u,3)),m.setAttribute("uv",new Pe(d,2)),m.setIndex(c),m}function je(e,o=.52,l=1){const n=e.attributes.position;e.computeBoundingBox();const u=e.boundingBox.min.y,d=Math.max(u+1e-4,e.boundingBox.max.y),c=new Float32Array(n.count*3);for(let v=0;v<n.count;v++){const y=(n.getY(v)-u)/(d-u),j=o+(l-o)*Math.pow(Math.max(0,Math.min(1,y)),.7);c[v*3]=j,c[v*3+1]=j,c[v*3+2]=j}return e.setAttribute("color",new ho(c,3)),e}const Ao=[new $("#e8e6de"),new $("#dbd8ce"),new $("#cfd2cc"),new $("#e2ddd1"),new $("#c8cbc5"),new $("#d6d1c6"),new $("#e4e2da"),new $("#d1d3cd"),new $("#cac7bd")];let Nt=null;function Hs(){if(Nt)return Nt;const e=document.createElement("canvas");e.width=128,e.height=128;const o=e.getContext("2d"),l=o.createRadialGradient(64,64,16,64,64,62);l.addColorStop(0,"rgba(28, 34, 32, 0.54)"),l.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),l.addColorStop(1,"rgba(28, 34, 32, 0.0)"),o.fillStyle=l,o.fillRect(0,0,128,128);const n=new mo(e);return n.colorSpace=Te,Nt=new Do({map:n,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Nt}function Ve({gltfScene:e,placements:o,cacheKey:l,waterDamp:n=.24,brightness:u=1.12,sinkOffset:d=.05,addFoundationPlinth:c=!1,addContactShadow:v=!1,plinthMat:y=null,bluestoneMap:j=null,floorBlendMaxY:m=-1,overrideMaterial:S=null}){const h=A.useMemo(()=>{const r=uo(e);if(!r||!o.length)return null;r.geometry.boundingBox||r.geometry.computeBoundingBox(),r.geometry.boundingSphere||r.geometry.computeBoundingSphere();const p=r.geometry.boundingBox,P=p?p.min.y:0,i=p?p.max.x-p.min.x:10,z=p?p.max.y-p.min.y:8,g=p?p.max.z-p.min.z:10,F=r.geometry.boundingSphere?r.geometry.boundingSphere.radius:Math.hypot(i,z,g)*.5,w=Kt(S||r.material,{fogStart:66,fogEnd:305,waterDamp:n,brightness:u,bluestoneMap:j,floorBlendMaxY:m,cacheKey:l}),f=Array.from({length:12},(t,b)=>({list:[],reflect:b<2}));for(let t=0;t<o.length;t++){const b=o[t],U=(b.side!==void 0?b.side>0:b.x>=0)?1:0,O=b.z>=10?0:b.z>=-50?2:4,J=b.tier!==void 0&&b.tier>=2?6:0;f[J+O+U].list.push({p:b,origIdx:t})}const M=[],B=[w],G=v?new po(1,1):null;G&&(G.rotateX(-Math.PI*.5),B.push(G));const W=c&&y?new Qe(1,1,1):null;W&&B.push(W);const C=new mt;for(let t=0;t<f.length;t++){const b=f[t];if(!b.list.length)continue;const U=new Ke(r.geometry,w,b.list.length);U.castShadow=!1,U.receiveShadow=!1,b.reflect&&U.layers.enable(1);const O=G?new Ke(G,Hs(),b.list.length):null;O&&(O.castShadow=!1,O.receiveShadow=!1,O.renderOrder=2);const J=W?new Ke(W,y,b.list.length):null;J&&(J.castShadow=!1,J.receiveShadow=!1,b.reflect&&J.layers.enable(1));let Q=1/0,ae=-1/0,ee=1/0,oe=-1/0,We=1/0,ie=-1/0,be=1;for(let D=0;D<b.list.length;D++){const{p:Y,origIdx:Ge}=b.list[D],ve=Y.y!==void 0?Y.y:X,me=ve-P*Y.sy-d;C.position.set(Y.x,me,Y.z),C.rotation.set(0,Y.rotY,0),C.scale.set(Y.sx,Y.sy,Y.sz),C.updateMatrix(),U.setMatrixAt(D,C.matrix),U.setColorAt(D,Ao[Ge%Ao.length]);const at=Math.max(Y.sx,Y.sy,Y.sz);if(at>be&&(be=at),Y.x<Q&&(Q=Y.x),Y.x>ae&&(ae=Y.x),me<ee&&(ee=me),me+z*Y.sy>oe&&(oe=me+z*Y.sy),Y.z<We&&(We=Y.z),Y.z>ie&&(ie=Y.z),O){const pe=Math.max(X,ve);C.position.set(Y.x,pe+.014,Y.z),C.rotation.set(0,Y.rotY,0),C.scale.set(i*Y.sx*1.16,1,g*Y.sz*1.16),C.updateMatrix(),O.setMatrixAt(D,C.matrix)}J&&(C.position.set(Y.x,ve-.725+.03,Y.z),C.rotation.set(0,Y.rotY,0),C.scale.set(i*Y.sx*1.05,1.45,g*Y.sz*1.05),C.updateMatrix(),J.setMatrixAt(D,C.matrix))}U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0);const Me=.5*(Q+ae),ze=.5*(ee+oe),le=.5*(We+ie),Fe=Math.hypot(ae-Me,oe-ze,ie-le)+F*be+2;U.boundingSphere=new rs(new ge(Me,ze,le),Fe),U.frustumCulled=!0,J&&(J.instanceMatrix.needsUpdate=!0,J.boundingSphere=U.boundingSphere.clone(),J.frustumCulled=!0,M.push(J),B.push(J)),O&&(O.instanceMatrix.needsUpdate=!0,O.boundingSphere=U.boundingSphere.clone(),O.frustumCulled=!0,M.push(O),B.push(O)),M.push(U),B.push(U)}return{meshes:M,disposables:B}},[e,o,l,n,u,d,c,v,y,j,m,S]);return A.useEffect(()=>()=>{h&&h.disposables.forEach(r=>r.dispose())},[h]),h?a.jsx(a.Fragment,{children:h.meshes.map((r,p)=>a.jsx("primitive",{object:r},p))}):null}function Ys({propsData:e,stoneMat:o,clayMat:l,wallMat:n,tileMat:u,timberMat:d,glowMat:c}){const v=A.useMemo(()=>{const y=[],j=[],m=new mt,S=(w,f,M,B={})=>{if(!M||!M.length)return w.dispose(),null;if(!B.skipSeed){const W=new Float32Array(M.length);for(let C=0;C<M.length;C++)W[C]=C*.381966%1;w.setAttribute("aInstanceSeed",new jt(W,1))}const G=new Ke(w,f,M.length);G.frustumCulled=!1,B.reflect&&G.layers.enable(1);for(let W=0;W<M.length;W++){const C=M[W];m.position.set(C.x,C.y,C.z),m.rotation.set(0,C.rotY||0,0);const t=C.scale||1;m.scale.set(C.sx||t,C.sy||t,C.sz||t),m.updateMatrix(),G.setMatrixAt(W,m.matrix),B.colors&&B.colors.length&&G.setColorAt(W,B.colors[W%B.colors.length])}return G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),y.push(w,G),j.push(G),G},h=je(new Xe(.11,.14,.74,8),.55,1);h.translate(0,.35,0),S(h,o,e.bollards);const r=je(new Qe(1.65,.13,.44),.75,1);r.translate(0,.44,0),S(r,o,e.benches);const p=je(new Qe(1.18,.38,.32),.45,.85);p.translate(0,.19,0),S(p,o,e.benches);const P=[new Ye(0,0),new Ye(.24,0),new Ye(.36,.24),new Ye(.38,.46),new Ye(.31,.62),new Ye(.34,.67),new Ye(.27,.67),new Ye(.25,.56)],i=je(new is(P,12),.48,.96);S(i,l,e.jars);const z=je(new Xe(.13,.21,1.12,6),.52,.95);z.translate(0,.56,0),S(z,o,e.lanterns);const g=je(new Mt(.36,.26,6),.65,1);g.translate(0,1.48,0),S(g,o,e.lanterns);const F=new Xe(.16,.14,.3,6);if(F.translate(0,1.24,0),S(F,c,e.lanterns,{reflect:!0}),e.lanterns&&e.lanterns.length){const w=new go({map:yo(),color:"#ffad50",transparent:!0,opacity:.62,blending:vo,depthWrite:!1,fog:!0});y.push(w);for(const f of e.lanterns){const M=f.scale||1,B=new Bo(w);B.position.set(f.x,f.y+1.24*M,f.z),B.scale.set(1.08*M,1.08*M,1),B.layers.enable(1),B.raycast=()=>null,j.push(B)}}if(e.wells&&e.wells.length){const w=je(new Qe(2.3,.14,2.3),.52,.92);w.translate(0,.07,0),S(w,o,e.wells);const f=je(new Xe(.68,.76,.74,8),.48,.96);f.translate(0,.46,0),S(f,o,e.wells);const M=je(new ls(.6,.1,6,8),.62,1);M.rotateX(Math.PI*.5),M.translate(0,.83,0),S(M,o,e.wells);const B=new cs(.52,8);B.rotateX(-Math.PI*.5),B.translate(0,.76,0);const G=new ke({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});y.push(G),S(B,G,e.wells)}if(e.rockeries&&e.rockeries.length){const w=je(new Lt(1.45,1),.45,.88);w.scale(1.25,.52,1.08),w.translate(0,.48,0),S(w,o,e.rockeries);const f=je(new Lt(.92,1),.56,1);f.scale(.86,1.55,.72),f.rotateY(.45),f.translate(-.18,1.65,.08),S(f,o,e.rockeries);const M=je(new Lt(.72,1),.52,.96);M.scale(.95,1.15,.82),M.rotateZ(-.22),M.translate(.68,1.15,-.24),S(M,o,e.rockeries)}if(e.wallPiers&&e.wallPiers.length&&n&&u){const w=je(new Qe(.56,2.48,.56),.54,1);w.translate(0,1.24,0),S(w,n,e.wallPiers,{reflect:!0});const f=je(new Mt(.52,.28,4),.62,1);f.rotateY(Math.PI*.25),f.translate(0,2.6,0),S(f,u,e.wallPiers,{reflect:!0})}if(e.flowerbeds&&e.flowerbeds.length){const w=new ke({color:"#303628",roughness:.96,metalness:0,fog:!0});y.push(w);const f=je(new Qe(2.35,.44,1.22),.52,.96);f.translate(0,.22,0),S(f,o,e.flowerbeds);const M=new Qe(2.05,.46,.92);M.translate(0,.23,0),S(M,w,e.flowerbeds,{skipSeed:!0})}if(e.teaSets&&e.teaSets.length){const w=je(new Xe(.58,.56,.11,12),.72,1);w.translate(0,.72,0),S(w,o,e.teaSets);const f=je(new Xe(.18,.26,.68,8),.45,.88);f.translate(0,.34,0),S(f,o,e.teaSets);const M=[];for(const G of e.teaSets){const W=.86*(G.scale||1);for(let C=0;C<4;C++){const t=(G.rotY||0)+C*Math.PI*.5+.35;M.push({x:G.x+Math.cos(t)*W,y:G.y,z:G.z+Math.sin(t)*W,scale:G.scale||1})}}const B=je(new Xe(.21,.19,.42,10),.55,.96);B.translate(0,.21,0),S(B,o,M)}if(e.canopies&&e.canopies.length&&d){const w=[];for(const W of e.canopies){const C=W.scale||1,t=Math.cos(W.rotY||0),b=Math.sin(W.rotY||0);for(const[U,O]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])w.push({x:W.x+(U*t+O*b)*C,y:W.y,z:W.z+(-U*b+O*t)*C,scale:C})}const f=je(new Xe(.048,.058,2.38,6),.48,.92);f.translate(0,1.19,0),S(f,d,w);const M=new ke({color:"#ffffff",roughness:.9,metalness:0,side:_e,fog:!0});y.push(M);const B=[new $("#d0c9b6"),new $("#526675"),new $("#c5beaa"),new $("#6b6254")],G=new Mt(2.15,.52,4);G.rotateY(Math.PI*.25),G.scale(1.12,1,.96),G.translate(0,2.52,0),S(G,M,e.canopies,{skipSeed:!0,colors:B,reflect:!0})}if(e.planters&&e.planters.length){const w=je(new Xe(.32,.22,.42,10),.48,.95);w.translate(0,.21,0),S(w,l,e.planters);const f=new ke({color:"#4e7037",roughness:.92,metalness:0,fog:!0});y.push(f);const M=new Lt(.34,1);M.scale(1.05,.85,1.05),M.translate(0,.58,0),S(M,f,e.planters,{skipSeed:!0,colors:[new $("#567a3d"),new $("#456531"),new $("#648646")]})}if(e.crates&&e.crates.length&&d){const w=je(new Qe(.76,.52,.56),.46,.92);w.translate(0,.26,0),S(w,d,e.crates)}return{meshes:j,disposables:y}},[e,o,l,n,u,d,c]);return A.useEffect(()=>()=>{v.disposables.forEach(y=>y.dispose())},[v]),a.jsx(a.Fragment,{children:v.meshes.map((y,j)=>a.jsx("primitive",{object:y},j))})}function Ut({placements:e,material:o,width:l,height:n,crossCount:u=2,reflect:d=!1,addCanopyCap:c=!1}){const v=A.useMemo(()=>{if(!e.length)return null;const y=Ds(l,n,u,c),j=new Float32Array(e.length);for(let h=0;h<e.length;h++)j[h]=e[h].seed??h*.6180339%1;y.setAttribute("aInstanceSeed",new jt(j,1));const m=new Ke(y,o,e.length);m.frustumCulled=!1,m.castShadow=!1,m.receiveShadow=!1,d&&m.layers.enable(1);const S=new mt;for(let h=0;h<e.length;h++){const r=e[h];S.position.set(r.x,r.y,r.z),S.rotation.set(r.tiltX||0,r.rotY,r.tiltZ||0),S.scale.set(r.sx,r.sy,r.sz),S.updateMatrix(),m.setMatrixAt(h,S.matrix)}return m.instanceMatrix.needsUpdate=!0,m.computeBoundingSphere(),{mesh:m,geo:y}},[e,o,l,n,u,c]);return A.useEffect(()=>()=>{v&&(v.mesh.dispose(),v.geo.dispose())},[v]),v?a.jsx("primitive",{object:v.mesh}):null}function Ls({gltfScene:e,placements:o,albedoMap:l,normalMap:n}){const u=A.useMemo(()=>{if(!o||!o.length||!e)return null;const d=[];if(e.traverse(h=>{h.isMesh&&h.geometry&&d.push(h.geometry)}),!d.length)return null;const c=new ke({color:"#a8a497",map:l,normalMap:n,normalScale:new Ye(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),v=d.map(()=>[]);for(let h=0;h<o.length;h++){const r=o[h];v[(r.variant||0)%d.length].push(r)}const y=[],j=[c],m=new mt,S=[new $("#b4b0a2"),new $("#9e9b8f"),new $("#aca696"),new $("#919288")];for(let h=0;h<v.length;h++){const r=v[h];if(!r.length)continue;const p=new Ke(d[h],c,r.length);p.castShadow=!1,p.receiveShadow=!1,p.frustumCulled=!1,p.layers.enable(1);for(let P=0;P<r.length;P++){const i=r[P];m.position.set(i.x,i.y,i.z),m.rotation.set(i.rx||0,i.rotY||0,i.rz||0),m.scale.set(i.sx,i.sy,i.sz),m.updateMatrix(),p.setMatrixAt(P,m.matrix),p.setColorAt(P,S[(P+h)%S.length])}p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),y.push(p),j.push(p)}return{meshes:y,disposables:j}},[e,o,l,n]);return A.useEffect(()=>()=>{u&&u.disposables.forEach(d=>d.dispose())},[u]),u?a.jsx(a.Fragment,{children:u.meshes.map((d,c)=>a.jsx("primitive",{object:d},c))}):null}function Is({placements:e}){const o=A.useMemo(()=>{if(!e||!e.length)return null;const l=new Xe(.028,.044,1,5);l.translate(0,.5,0);const n=new ke({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),u=new Ke(l,n,e.length);u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.layers.enable(1);const d=new mt,c=[new $("#698842"),new $("#567437"),new $("#79964e"),new $("#4f6c35")];for(let v=0;v<e.length;v++){const y=e[v];d.position.set(y.x,y.y,y.z),d.rotation.set(y.tiltX||0,y.rotY||0,y.tiltZ||0),d.scale.set(y.thick||1,y.h,y.thick||1),d.updateMatrix(),u.setMatrixAt(v,d.matrix),u.setColorAt(v,c[v%c.length])}return u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),{mesh:u,geo:l,mat:n}},[e]);return A.useEffect(()=>()=>{o&&(o.mesh.dispose(),o.geo.dispose(),o.mat.dispose())},[o]),o?a.jsx("primitive",{object:o.mesh}):null}function Es({posts:e,spans:o,stoneMat:l}){const n=A.useMemo(()=>{if((!e||!e.length)&&(!o||!o.length))return null;const u=[],d=[],c=new mt;if(e.length){const v=new Qe(.18,.78,.18);v.translate(0,.39,0);const y=new Ke(v,l,e.length);y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1,y.layers.enable(1);for(let j=0;j<e.length;j++){const m=e[j];c.position.set(m.x,m.y,m.z),c.rotation.set(0,m.rotY,0),c.scale.set(1,1,1),c.updateMatrix(),y.setMatrixAt(j,c.matrix)}y.instanceMatrix.needsUpdate=!0,u.push(y),d.push(v,y)}if(o.length){const v=new Qe(.14,.13,1),y=new Qe(.22,.16,1),j=new Ke(v,l,o.length),m=new Ke(y,l,o.length);j.castShadow=!1,j.receiveShadow=!1,j.frustumCulled=!1,j.layers.enable(1),m.castShadow=!1,m.receiveShadow=!1,m.frustumCulled=!1,m.layers.enable(1);for(let S=0;S<o.length;S++){const h=o[S];c.position.set(h.x,h.y+.64,h.z),c.rotation.set(0,h.rotY,0),c.scale.set(1,1,h.len),c.updateMatrix(),j.setMatrixAt(S,c.matrix),c.position.set(h.x,h.y+.08,h.z),c.rotation.set(0,h.rotY,0),c.scale.set(1,1,h.len),c.updateMatrix(),m.setMatrixAt(S,c.matrix)}j.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,u.push(j,m),d.push(v,y,j,m)}return{meshes:u,disposables:d}},[e,o,l]);return A.useEffect(()=>()=>{n&&n.disposables.forEach(u=>u.dispose())},[n]),n?a.jsx(a.Fragment,{children:n.meshes.map((u,d)=>a.jsx("primitive",{object:u},d))}):null}function Ns({boatMesh:e,count:o=3}){const l=A.useRef(null),n=e?e.minY:0,u=A.useMemo(()=>{const h=(i,z)=>{const g=ue(i),F=Math.exp(-Math.pow((i-15)/6.2,2)),w=Math.exp(-Math.pow((i+14.5)/6.2,2)),f=Math.max(F,w),M=z*1.95*(1-f);return new ge(g+M,0,i)},r=[];for(let i=66;i>=-24;i-=6)r.push(h(i,1));const p=ue(-30);r.push(new ge(p+2.6,0,-28.6)),r.push(new ge(p+2.1,0,-32.2)),r.push(new ge(p+0,0,-33.4)),r.push(new ge(p-2.1,0,-32.2)),r.push(new ge(p-2.6,0,-28.6));for(let i=-24;i<=66;i+=6)r.push(h(i,-1));const P=ue(71);return r.push(new ge(P-2.5,0,69.8)),r.push(new ge(P-2,0,73.4)),r.push(new ge(P+0,0,74.6)),r.push(new ge(P+2,0,73.4)),r.push(new ge(P+2.5,0,69.8)),new co(r,!0,"centripetal",.5)},[]),d=A.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,o),[o]),c=A.useRef(null);(!c.current||c.current.length!==d.length)&&(c.current=d.map(h=>h.phase%1));const v=A.useMemo(()=>{if(!e||!d.length)return null;const h=new Ke(e.geometry,e.material,d.length);return h.frustumCulled=!1,h.layers.enable(1),h},[e,d]),y=A.useMemo(()=>{if(!e||!d.length)return null;const h=new Xe(.085,.075,.19,6),r=new Mt(.11,.07,6),p=new ke({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),P=new ke({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),i=new go({map:yo(),color:"#ffae4e",transparent:!0,opacity:.74,blending:vo,depthWrite:!1,fog:!0});return{groups:d.map(()=>{const g=new us,F=new Wo(h,p);F.layers.enable(1),F.raycast=()=>null;const w=new Wo(r,P);w.position.y=.125,w.layers.enable(1),w.raycast=()=>null;const f=new Bo(i);return f.scale.set(1.12,1.12,1),f.layers.enable(1),f.raycast=()=>null,g.add(F,w,f),g}),disposables:[h,r,p,P,i]}},[e,d]);A.useEffect(()=>(l.current=v,()=>{v&&v.dispose()}),[v]),A.useEffect(()=>()=>{y&&y.disposables.forEach(h=>h.dispose())},[y]);const j=A.useMemo(()=>new mt,[]),m=A.useMemo(()=>[new ge,new ge,new ge],[]),S=A.useMemo(()=>[new ge,new ge,new ge],[]);return St((h,r)=>{if(!l.current||!d.length)return;const p=Math.min(r,.05),P=h.clock.elapsedTime,i=.0036,z=c.current,g=d.length;for(let w=0;w<g;w++)u.getPointAt(z[w],m[w]),u.getTangentAt(z[w],S[w]);const F=w=>w>8.5&&w<21.5?1:w>-21&&w<-8?2:0;for(let w=0;w<g;w++){const f=m[w].z,M=S[w].z;let B=1;if(F(f)===0){const W=f>=21.5&&f<25.5&&M<0||f<=8.5&&f>4.5&&M>0,C=f>=-8&&f<-4&&M<0||f<=-21&&f>-25&&M>0;for(let t=0;t<g;t++){if(w===t)continue;const b=F(m[t].z);if(W&&b===1||C&&b===2){B=.04;break}}}z[w]=(z[w]+p*i*B)%1,u.getPointAt(z[w],m[w]),u.getTangentAt(z[w],S[w])}for(let w=0;w<g;w++)for(let f=w+1;f<g;f++){const M=m[w].z-m[f].z,B=m[w].x-m[f].x;if(Math.abs(M)<6.4&&Math.abs(B)<2.65){const G=(2.65-Math.abs(B))*.52*(B>=0?1:-1);m[w].x+=G,m[f].x-=G}}for(let w=0;w<g;w++){const f=d[w],M=m[w],B=S[w],G=Math.hypot(B.x,B.z)||1,W=B.x/G,C=B.z/G,t=Math.atan2(-B.z,B.x),b=-n*f.scale+.02+Math.sin(P*1.25+f.swayPh)*.018;j.position.set(M.x,b,M.z),j.rotation.set(Math.sin(P*.95+f.swayPh)*.012,t,Math.cos(P*.85+f.swayPh)*.015),j.scale.set(f.scale,f.scale,f.scale),j.updateMatrix(),l.current.setMatrixAt(w,j.matrix),vt[w]&&(vt[w].x=M.x,vt[w].z=M.z,vt[w].dirX=W,vt[w].dirZ=C,vt[w].active=!0),y&&y.groups[w]&&y.groups[w].position.set(M.x+W*1.92*f.scale,b+1.18*f.scale,M.z+C*1.92*f.scale)}l.current.instanceMatrix.needsUpdate=!0}),v?a.jsxs(a.Fragment,{children:[a.jsx("primitive",{object:v}),y&&y.groups.map((h,r)=>a.jsx("primitive",{object:h},r))]}):null}function Lo(e=!1,o=!1){const l=Wt({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return A.useMemo(()=>(Object.values(l).forEach(n=>{n.wrapS=Ee,n.wrapT=Ee,n.anisotropy=4,n.colorSpace=Te,n.needsUpdate=!0}),{Mat_Plaster:ut({map:l.plaster,baseColor:o?"#d4cfc2":"#d8d4c8",uvScale:o?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:e,worldTriplanar:o,side:_e}),Mat_RoofTile:ut({map:l.roof,baseColor:"#d8d5cc",uvScale:o?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:e,worldTriplanar:o,side:_e}),Mat_Timber:ut({map:l.timber,baseColor:"#c8ae94",uvScale:o?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:e,worldTriplanar:o,side:_e}),Mat_Bluestone:ut({map:l.bluestone,baseColor:o?"#9e9d95":"#c4c2b8",uvScale:o?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:e,worldTriplanar:o,side:_e}),Mat_ClayJar:ut({map:l.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:e,side:_e}),Mat_Lattice:ut({map:l.lattice,baseColor:o?"#86705c":"#b8a088",uvScale:o?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:e,worldTriplanar:o,side:_e})}),[l,e,o])}function Us({quality:e}){const o=te("assets/models/hy-house-waterfront.glb",de),l=te("assets/models/hy-house-corner-L.glb",de),n=te("assets/models/hy-house-courtyard.glb",de),u=te("assets/models/hy-library-tower.glb",de),d=te("assets/models/hy-corridor-pavilion.glb",de),c=te("assets/models/hy-paifang-pavilion.glb",de),v=te("assets/models/hy-wupeng-boat.glb",de),y=te("assets/models/hy-zz-rowhouse.glb",de),j=te("assets/models/hy-zz-skywell.glb",de),m=te("assets/models/hy-zz-gable.glb",de),S=te("assets/models/hy-zz-shop.glb",de),h=te("assets/models/hy-old-cottage.glb",de),r=te("assets/models/hy-old-twojin.glb",de),p=te("assets/models/hy-annex-cottage.glb",de),P=te("assets/models/hy-annex-leanto.glb",de),i=te("assets/models/hy-old-wall.glb",de),z=te("assets/models/suzhou-scenic-rocks.glb",de),g=A.useMemo(()=>{const t=uo(h.scene);return t?t.material:null},[h.scene]),F=Lo(!0,!1),w=A.useMemo(()=>new ke({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),f=A.useMemo(()=>{const t=uo(v.scene);if(!t)return null;t.geometry.boundingBox||t.geometry.computeBoundingBox();const b=t.geometry.boundingBox?t.geometry.boundingBox.min.y:0;return{geometry:t.geometry,minY:b,material:Kt(t.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[v.scene]);A.useEffect(()=>()=>{f&&f.material.dispose()},[f]);const M=Wt({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),B=A.useMemo(()=>([M.plinthMap,M.plinthNorm].forEach(t=>{t.wrapS=Ee,t.wrapT=Ee,t.repeat.set(3,1),t.needsUpdate=!0}),M.plinthMap.colorSpace=Te,new ke({color:"#c2bcb0",map:M.plinthMap,normalMap:M.plinthNorm,normalScale:new Ye(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[M.plinthMap,M.plinthNorm]),G=A.useMemo(()=>([M.pine,M.bamboo,M.willow,M.woodland].forEach(t=>{t.colorSpace=Te,t.anisotropy=4,t.needsUpdate=!0}),{pine:xt({map:M.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:xt({map:M.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:xt({map:M.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:xt({map:M.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:xt({map:M.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[M]);St(t=>{const b=t.clock.elapsedTime;G.pine.uniforms.uTime.value=b,G.bamboo.uniforms.uTime.value=b,G.willow.uniforms.uTime.value=b,G.woodland.uniforms.uTime.value=b,G.shrub.uniforms.uTime.value=b});const W=e==="low",C=A.useMemo(()=>{const t=Bs(20261220),b={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},U={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},O={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},J={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},Q=(s,x)=>x>0&&(s>43.2||Math.abs(s-26.5)<4.4)||x<0&&(Math.abs(s-43.5)<4.4||Math.abs(s-1.5)<5)||Math.abs(s-15)<3.4||Math.abs(s+14.5)<3.6||s<-128,ae={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},ee=(s,x,T=0)=>{const k=ae[String(x)]||[];for(let R=0;R<k.length;R++)if(Math.abs(s-k[R])<.8+Math.min(.45,T*.06))return!0;return!1},oe=[],We=[],ie=(s,x,T,k,R)=>{const _=Math.cos(T),H=Math.sin(T);return{x:s,z:x,ux:_,uz:-H,vx:H,vz:_,hx:k,hz:R}},be=(s,x,T=.25)=>{const k=x.x-s.x,R=x.z-s.z,_=s.hx+T*.5,H=s.hz+T*.5,I=x.hx+T*.5,L=x.hz+T*.5,N=[[s.ux,s.uz],[s.vx,s.vz],[x.ux,x.uz],[x.vx,x.vz]];for(let Z=0;Z<4;Z++){const K=N[Z][0],V=N[Z][1],q=Math.abs(k*K+R*V),ne=_*Math.abs(s.ux*K+s.uz*V)+H*Math.abs(s.vx*K+s.vz*V),se=I*Math.abs(x.ux*K+x.uz*V)+L*Math.abs(x.vx*K+x.vz*V);if(q>ne+se)return!1}return!0},Me=(s,x,T=1.4,k=50)=>{for(const R of[-1,1])for(const _ of[-1,1]){const H=s.x+R*s.hx*s.ux+_*s.hz*s.vx,I=s.z+R*s.hx*s.uz+_*s.hz*s.vz,L=ue(I),N=Ce(I),Z=(H-L)*x-N;if(Z<T||Z>k||I<-126||I>64||dt(H,I,1.1))return!1}return!0},ze=(s,x=.25)=>{for(let T=0;T<oe.length;T++)if(be(s,oe[T],x))return!1;return!0},le=(s,x,T,k,R,_=0)=>{const H=ce(s,x,T);oe.push(ie(H.x,H.z,H.rotY+_,k,R))},Fe=ce(48,1,4.15);oe.push(ie(Fe.x,Fe.z,-.22,4.85,3.05));const D=ce(54.2,1,4.2);oe.push(ie(D.x,D.z,-.18,5.2,3.6)),le(43.5,-1,2.55,3.7,3.5),le(26.5,1,2.45,4.1,3.3),le(1.5,-1,2.15,4.9,2.5),le(15,-1,2,2.5,2.4),le(15,1,2,2.5,2.4),le(-14.5,-1,2.2,3,2.4),le(-14.5,1,2.2,3,2.4);for(const s of Re){const x=ue(s.z),T=Ce(s.z),k=18,R=s.length/k;for(let _=0;_<k;_++){const H=_*R,I=(_+1)*R,L=.5*(H+I),N=x+s.side*(T+L),Z=Ze(s,H),K=Ze(s,I),V=Ze(s,L),q=ft(s,L);if(q<.15)continue;const ne=s.side*R,se=K-Z,he=-Math.atan2(se,ne);oe.push(ie(N,V,he,Math.hypot(ne,se)*.55+.75,q+1.35))}}for(const s of Je){const T=(s.endD-s.startD)/14;for(let k=0;k<14;k++){const R=s.startD+k*T,_=s.startD+(k+1)*T,H=.5*(R+_),I=eo(s,R),L=eo(s,_),N=eo(s,H);if(N.hw<.15)continue;const Z=L.x-I.x,K=L.z-I.z,V=-Math.atan2(K,Z);oe.push(ie(N.x,N.z,V,Math.hypot(Z,K)*.56+.75,N.hw+1.4))}}le(-6.8,-1,4.4,4.4,4.4),le(-26.2,1,4.4,4.4,4.4),le(-52.5,-1,4.2,4,4.2);const Y=(s,x,T,k,R=1,_=0,H=!1,I=null,L=1,N=1,Z=1,K=1)=>{const V=ce(x,T,k),q=V.rotY+_,ne=R*Z,se=R*K,he={x:V.x,y:I!==null?I:X,z:V.z,rotY:q,sx:ne,sy:R*L,sz:se,side:T,tier:N,seed:t()};b[s].push(he);const Le=O[s]||{hx:4.8,hz:4.8};oe.push(ie(V.x,V.z,q,Le.hx*ne,Le.hz*se)),s==="zzSkywell"&&We.push({x:V.x,z:V.z,rotY:q,side:T,scale:R});const Ue=`${T}_${N}`;U[Ue]&&U[Ue].push({z:x,halfSpan:(J[s]||5)*ne,offsetOut:k,y:X,bucket:s})},Ge=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const s of Ge){if(Q(s.z,s.side))continue;const x=O[s.type];let T=!1;for(const k of[1,.92,.86]){const R=s.sc*k,_=s.type==="waterfront"?3.55*R:1.55+x.hz*R;for(const H of[0,-.8,.8,-1.6,1.6]){const I=s.z+H,L=ce(I,s.side,_),N=ie(L.x,L.z,L.rotY,x.hx*R,x.hz*R);if(ze(N,.06)){Y(s.type,I,s.side,_,R,(t()-.5)*.02,!1,s.type==="waterfront"?.02:X,s.type==="oldCottage"?.96+t()*.06:s.type==="zzShop"?.82+t()*.14:s.type==="waterfront"?.88+t()*.12:.92+t()*.14,1),T=!0;break}}if(T)break}}const ve=({z:s,side:x,offsetOut:T,bucket:k,scale:R,syMul:_,orientMode:H=0,tier:I=2,gap:L=.04,respectAlleys:N=!0,sxMul:Z=1,szMul:K=1,wavefrontMinD:V=null})=>{const q=O[k];if(!q)return!1;const ne=R*Z,se=R*K,he=H===1?Math.PI*.5:H===2?-Math.PI*.5:H===3?Math.PI:0,Le=(t()-.5)*.014,Ue=H===1||H===2?q.hz*se:q.hx*ne;if(N){const ye=ae[String(x)]||[];for(let Ie=0;Ie<ye.length;Ie++)if(Math.abs(s-ye[Ie])<Ue+.9)return!1}const Se=W?33:52,Ae=ye=>{const Ie=ce(s,x,ye),xe=Ie.rotY+he+Le,fe=ie(Ie.x,Ie.z,xe,q.hx*ne,q.hz*se);return!Me(fe,x,1.35,Se)||!ze(fe,L)?null:{d:ye,rotOff:xe-Ie.rotY}};let re=Ae(T);if(V!==null){const ye=H===1||H===2?q.hx*ne:q.hz*se,Ie=Math.max(1.5+ye,V+ye);if(re)for(let xe=T-.55;xe>=Ie;xe-=.55){const fe=Ae(xe);if(!fe)break;re=fe}else for(let xe=T+.65;xe<=T+5.5;xe+=.65){const fe=Ae(xe);if(fe){re=fe;break}}}return re?(Y(k,s,x,re.d,R,re.rotOff,!1,X,_,I,Z,K),!0):!1},me=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const s of me)W&&s.z<-35||ve({z:s.z,side:s.side,offsetOut:s.off,bucket:"library",scale:s.sc,syMul:s.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const at=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const s of at)ve({z:s.z,side:s.side,offsetOut:s.d,bucket:s.bucket,scale:s.sc,syMul:s.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:s.minD});const pe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],et=(s,x,T,k,R,_,H,I=!1,L=9.4)=>{let N=R,Z=H,K=0,V=2+Math.floor(t()*3);const q=ae[String(s)]||[];for(;N>_;){let ne=!1;for(let re=0;re<q.length;re++){const ye=q[re];if(N<=ye+.95&&N>=ye-.95){N=ye-1,K=0,ne=!0;break}}if(ne)continue;let se=_;for(let re=0;re<q.length;re++){const ye=q[re];ye+.92<N&&ye+.92>se&&(se=ye+.92)}const he=N-se;if(he<4.4){N=se-1.85,K=0;continue}const Le=K>=V,Ue=Le?.65+t()*.3:.04;let Se;if(I){Se=he>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:he>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const re=Z%Se.length;Se=[...Se.slice(re),...Se.slice(0,re)]}else{const re=pe[Z%pe.length];Se=he<7.2?["oldTwoJin","zzGable"]:he<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[re,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}Z++;let Ae=0;for(let re=0;re<Se.length&&Ae===0;re++){const ye=Se[re],Ie=(t()-.5)*.8;if(ye==="paired_cottage_row"||ye==="paired_shop_cottage"||ye==="paired_cottage_corner"){const xe=ye==="paired_shop_cottage"?"zzShop":"oldCottage",fe=ye==="paired_cottage_row"?"zzRowhouse":ye==="paired_cottage_corner"?"cornerL":"oldCottage",we=xe==="oldCottage"?.9+t()*.08:.86+t()*.08,Oe=fe==="zzRowhouse"?.86+t()*.08:.88+t()*.08,He=O[xe],$e=O[fe],nt=Math.max(He.hx*we,$e.hx*Oe)*2;if(nt>he+.15)continue;const ht=N-nt*.5,Yt=x+He.hz*we+Ie,$t=Yt+He.hz*we+.65+$e.hz*Oe;if($t+$e.hz*Oe>T+2)continue;const es=ve({z:ht,side:s,offsetOut:Yt,bucket:xe,scale:we,syMul:xe==="oldCottage"?.95+t()*.08:.8+t()*.12,orientMode:0,tier:k,gap:.06,respectAlleys:!1,wavefrontMinD:L}),ts=ve({z:ht+(t()-.5)*.7,side:s,offsetOut:$t,bucket:fe,scale:Oe,syMul:fe==="oldCottage"||fe==="cornerL"?.96+t()*.08:.98+t()*.14,orientMode:0,tier:k,gap:.06,respectAlleys:!1,wavefrontMinD:L});(es||ts)&&(Ae=nt+Ue)}else{const xe=ye==="oldCottage_single"?"oldCottage":ye==="zzShop_single"?"zzShop":ye==="cornerL_single"?"cornerL":ye,fe=O[xe],we=xe==="zzSkywell"||xe==="courtyard"?.88+t()*.08:xe==="oldTwoJin"||xe==="zzGable"?.9+t()*.1:.86+t()*.1;let Oe=1;const He=fe.hx*we*2;(xe==="zzRowhouse"||xe==="zzShop"||xe==="zzGable")&&he-He>.2&&he-He<He*.14&&(Oe=Math.min(1.13,he/He));const $e=He*Oe;if($e>he+.15)continue;const nt=N-$e*.5,ht=x+fe.hz*we+Ie;if(ht+fe.hz*we>T+2.2)continue;const Yt=xe==="oldCottage"||xe==="oldTwoJin"||xe==="cornerL"?.94+t()*.1:xe==="zzSkywell"||xe==="courtyard"?.9+t()*.12:.8+t()*.24;ve({z:nt,side:s,offsetOut:ht,bucket:xe,scale:we,syMul:Yt,orientMode:0,tier:k,gap:.06,respectAlleys:!1,sxMul:Oe,szMul:1,wavefrontMinD:L})&&(Ae=$e+Ue)}}Ae>0?(N-=Ae,Le?(K=0,V=2+Math.floor(t()*3)):K++):N-=2.2}},bt=W?-86:-122;for(const s of[-1,1])et(s,10.6,26.5,2,s>0?58:56,bt,s>0?0:4,!1,9.2),W||(et(s,26.8,42.5,3,61,bt,s>0?5:1,!1,12),et(s,42,51.5,3,61,bt,s>0?2:0,!0,24));if(!W){const s=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const x of[-1,1])for(let T=56;T>=bt;T-=2.5)for(let k=10.5;k<=47;k+=3.2){const _=(Math.floor((T+300)/7+k)%s.length+s.length)%s.length;let H=!1;for(let I=0;I<s.length&&!H;I++){const L=s[(_+I)%s.length],N=L==="oldCottage"||L==="oldTwoJin"?.86+t()*.08:.84+t()*.08,Z=L==="oldCottage"||L==="oldTwoJin"?.94+t()*.08:.82+t()*.16,K=L==="cornerL"||L==="oldCottage"?[0,3,1,2]:[0,3];for(let V=0;V<K.length&&!H;V++)H=ve({z:T,side:x,offsetOut:k,bucket:L,scale:N,syMul:Z,orientMode:K[V],tier:k<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:k<18?9.2:12})}}}(()=>{const x=W?31:49,T=W?-84:-119,k=56,R=x-4+1,_=k-T+1,H=(L,N,Z,K=.24)=>{const V=L-Z.x,q=N-Z.z,ne=Math.abs(V*Z.ux+q*Z.uz),se=Math.abs(V*Z.vx+q*Z.vz);return ne<=Z.hx+K&&se<=Z.hz+K};let I=0;for(const L of[-1,1]){const N=ae[String(L)]||[],Z=new Uint8Array(R*_);for(let K=0;K<_;K++){const V=T+K;let q=!1;for(let se=0;se<N.length;se++)if(Math.abs(V-N[se])<1.05){q=!0;break}const ne=Math.abs(V-15)<7||Math.abs(V+14.5)<7;for(let se=0;se<R;se++){const he=4+se,Le=K*R+se;if(q||ne&&he<9.5){Z[Le]=1;continue}if(L>0&&V>42&&he<11){Z[Le]=1;continue}if(L<0&&V>38&&V<49&&he<8){Z[Le]=1;continue}const Ue=ce(V,L,he);for(let Se=0;Se<oe.length;Se++)if(H(Ue.x,Ue.z,oe[Se],.28)){Z[Le]=1;break}}}for(let K=0;K<_;K++)for(let V=0;V<R;V++){if(Z[K*R+V])continue;let q=0;for(;q<8&&K+q<_&&!Z[(K+q)*R+V];)q++;if(q<3)continue;let ne=1;for(;ne<8&&V+ne<R;){let fe=!0;for(let we=0;we<q;we++)if(Z[(K+we)*R+(V+ne)]){fe=!1;break}if(!fe)break;ne++}let se=0;for(;se<8&&V+se<R&&!Z[K*R+(V+se)];)se++;let he=1;for(;he<8&&K+he<_;){let fe=!0;for(let we=0;we<se;we++)if(Z[(K+he)*R+(V+we)]){fe=!1;break}if(!fe)break;he++}if(he*se>q*ne&&he>=3&&se>=3&&(q=he,ne=se),q<3||ne<3)continue;for(let fe=0;fe<q;fe++)for(let we=0;we<ne;we++)Z[(K+fe)*R+(V+we)]=1;const Le=T+K+(q-1)*.5,Ue=4+V+(ne-1)*.5,Se=q,Ae=ne,re=ce(Le,L,Ue),ye=ie(re.x,re.z,re.rotY,Se*.48,Ae*.48);if(!ze(ye,.04))continue;oe.push(ye),I++;const Ie=Ue<8.8;if(Ie&&Se>=3.2&&Ae>=3.2||Se>=4&&Ae>=4&&I%10<4){const we=ce(Le,L,Ue-Ae*.42);b.walls.push({x:we.x,y:X,z:we.z,rotY:we.rotY,len:Se*.86,height:2.25});const Oe=ce(Le+Se*.42,L,Ue);b.walls.push({x:Oe.x,y:X,z:Oe.z,rotY:Oe.rotY+Math.PI*.5,len:Ae*.82,height:2.25});const He=Math.min(.84,Math.max(.52,Math.min(Se,Ae)*.135));b.woodland.push({x:re.x,y:X-.18,z:re.z,rotY:t()*Math.PI*2,sx:He,sy:He*1.06,sz:He,seed:t()}),I%2===0?b.props.wells.push({x:re.x+L*.65,y:X,z:re.z+.55,rotY:t()*Math.PI,scale:.84}):b.scenicRocks.push({x:re.x-L*.55,y:X-.04,z:re.z-.45,rotY:t()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:I%3})}else if(!Ie){const fe=Math.max(Se,Ae),we=Math.min(Se,Ae),Oe=Ae>Se*1.15;if(fe>=5.2&&we>=3.8){const He=Math.max(.74,Math.min(1.16,fe*.96/7.02)),$e=Math.max(.74,Math.min(1.18,we*.96/5.05)),nt=.88+t()*.14;b.annexCottage.push({x:re.x,y:X,z:re.z,rotY:re.rotY+(Oe?Math.PI*.5:t()>.5?0:Math.PI),sx:He,sy:nt,sz:$e,side:L,tier:3,seed:t()})}else{const He=Math.max(.84,Math.min(1.38,we*.95/2.7)),$e=Math.max(.82,Math.min(1.38,fe*.95/3.48)),nt=.92+t()*.14,ht=Oe?t()>.5?0:Math.PI:t()>.5?Math.PI*.5:-Math.PI*.5;b.annexLeanto.push({x:re.x,y:X,z:re.z,rotY:re.rotY+ht,sx:He,sy:nt,sz:$e,side:L,tier:3,seed:t()})}}}}})();for(let s=0;s<We.length;s++){const x=We[s];b.props.rockeries.push({x:x.x,y:X+4.35*x.scale,z:x.z,rotY:x.rotY+s*.9,scale:x.scale*(.95+t()*.16)})}const zt=[],At=(s,x,T,k=5.5)=>{const R=ie(s,x,0,T,T);if(!ze(R,.3))return!1;for(let _=0;_<zt.length;_++){const H=zt[_];if(Math.hypot(s-H.x,x-H.z)<T+H.r+k)return!1}return!0};let wo=0,_t=0,bo=0;const Io=W?10:18,zo=W?16:36,Eo=W?8:22;for(const s of[-1,1])for(let x=50;x>=-98;x-=3.2)if(!(Math.abs(x-15)<3||Math.abs(x+14.5)<3.2))for(let T=3.8;T<=(W?26:44);T+=2.8){if(s>0&&x>42.5&&T<10.5||s<0&&x>39&&x<48&&T<7.5)continue;const k=ce(x+(t()-.5)*.7,s,T+(t()-.5)*.7);if(wo<Io&&At(k.x,k.z,1.25,5.2)){if(b.props.wells.push({x:k.x,y:X,z:k.z,rotY:t()*Math.PI,scale:.9}),ze(ie(k.x+1.05,k.z+.5,0,.45,.45),.12)&&b.props.jars.push({x:k.x+1.05,y:X,z:k.z+.5,scale:.88}),_t<zo&&ze(ie(k.x-s*1.1,k.z-.75,0,.75,.75),.12)){const R=.72+t()*.22;b.bamboo.push({x:k.x-s*1.1,y:X-.04,z:k.z-.75,rotY:t()*Math.PI*2,sx:R,sy:R*1.08,sz:R,seed:t()}),_t++}zt.push({x:k.x,z:k.z,r:1.4}),wo++}else if(bo<Eo&&T>=5.2&&At(k.x,k.z,1.75,5.8)){const R=.46+t()*.2;b.woodland.push({x:k.x,y:X-.16,z:k.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1.02+t()*.12),sz:R,seed:t()}),zt.push({x:k.x,z:k.z,r:1.8}),bo++}else if(_t<zo&&At(k.x,k.z,1.05,4.2)){const R=.68+t()*.24;b.bamboo.push({x:k.x,y:X-.04,z:k.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1+t()*.16),sz:R,seed:t()}),t()>.5&&ze(ie(k.x+s*.95,k.z+.65,k.rotY,.85,.32),.12)&&b.props.benches.push({x:k.x+s*.95,y:X,z:k.z+.65,rotY:k.rotY,scale:.88}),zt.push({x:k.x,z:k.z,r:1.15}),_t++}}for(const s of[-1,1]){const x=ae[String(s)];for(let T=0;T<x.length;T++){const k=x[T];if(!Q(k,s)){const R=ce(k,s,2);b.props.lanterns.push({x:R.x,y:X,z:R.z,rotY:R.rotY,scale:.94});const _=ce(k+1.15,s,2.8);b.props.jars.push({x:_.x,y:X,z:_.z,scale:.95})}}}const kt=(s,x,T,k,R,_=!0,H=!1)=>{if(k<1.35)return!1;const I=ie(s,x,T,k*.46,.24);return H&&!ze(I,.08)?!1:(b.walls.push({x:s,y:X,z:x,rotY:T,len:k,height:R}),!0)};for(const s of[-1,1]){for(const x of[1]){const T=U[`${s}_${x}`];T.sort((k,R)=>R.z-k.z);for(let k=0;k<T.length-1;k++){const R=T[k],_=T[k+1],H=R.z-R.halfSpan,I=_.z+_.halfSpan,L=H-I;if(L>1.8&&L<18){const N=.5*(H+I);if(x===1&&Q(N,s))continue;const Z=x===1?Math.max(3.8,Math.min(4.8,.5*(R.offsetOut+_.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(R.offsetOut+_.offsetOut))),K=2.28+t()*.28;if(L>6.4&&!ee(N,s,.2)){const V=(L-2.35)*.5,q=ce(H-V*.5,s,Z),ne=ce(I+V*.5,s,Z);kt(q.x,q.z,q.rotY,V,K,!0,!0),kt(ne.x,ne.z,ne.rotY,V,K,!0,!0);const se=ce(N+1.35,s,Z-.58),he=ce(N-1.35,s,Z-.58);b.props.planters.push({x:se.x,y:X,z:se.z,scale:.95}),b.props.planters.push({x:he.x,y:X,z:he.z,scale:.95})}else if(!ee(N,s,.15)){const V=L>4.2?L-1.4:L-.15,q=ce(N,s,Z);kt(q.x,q.z,q.rotY,V,K,!0,!0)}}}}for(let x=44;x>=-54;x-=6.8)if(!(Q(x,s)||ee(x,s,.6)))for(const[T,k]of[[8.2,4.2],[14.8,4.4]]){const R=ce(x+(t()-.5)*1.4,s,T);kt(R.x,R.z,R.rotY+Math.PI*.5,k,2.25+t()*.22,!0,!0)&&t()>.35&&b.props.jars.push({x:R.x+(t()-.5)*.8,y:X,z:R.z+.58,scale:.92})}}const No=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const s of No){const x=ce(s.z,s.side,s.off);kt(x.x,x.z,x.rotY,s.len,s.height,!0,!1)}const Uo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const s of Uo){const x=ce(s.z,s.side,.34);b.props.bollards.push({x:x.x,y:1.02,z:x.z,rotY:t()*Math.PI,scale:.94})}for(const s of[-1,1]){for(let x=20;x>=-70;x-=16){if(Q(x,s)||s===-1&&Math.abs(x-6.8)<9)continue;const T=ce(x+(t()-.5)*2,s,2.85);dt(T.x,T.z,1.4)||b.props.benches.push({x:T.x,y:X,z:T.z,rotY:T.rotY,scale:.96})}for(let x=24;x>=-72;x-=14.5){if(Q(x,s))continue;const T=ce(x+1.2,s,2.75);t()>.35&&b.props.lanterns.push({x:T.x,y:X,z:T.z,rotY:T.rotY,scale:.92});const k=ce(x-2.6,s,3.25+t()*.4);t()>.35&&!dt(k.x,k.z,1.2)&&b.props.jars.push({x:k.x,y:X,z:k.z,scale:.88+t()*.22})}}for(const s of Re){const x=ue(s.z),T=Ce(s.z),k=9.2,R=Ze(s,k),_=Ze(s,k+1.5)-Ze(s,k-1.5),H=s.side*3;b.mooredBoats.push({x:x+s.side*(T+k),z:R,rotY:-Math.atan2(_,H),scale:.72});for(const I of[-1,1]){const L=s.z+I*(s.halfW+1.55);b.props.lanterns.push({x:x+s.side*(T+2.95),y:X,z:L,rotY:s.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Gt=0;const Mo=W?16:34;for(const s of[-1,1])for(let x=48;x>=-54&&Gt<Mo;x-=4.6)if(!ee(x,s,.5))for(let T=5.4;T<=19.6&&Gt<Mo;T+=3.8){const k=ce(x+(t()-.5)*.9,s,T+(t()-.5)*.8);if(!At(k.x,k.z,1.9,3.2))continue;const R=Gt%4,_=k.rotY+(t()>.5?0:Math.PI*.5);R===0&&T>=6.4?(b.props.canopies.push({x:k.x,y:X,z:k.z,rotY:_,scale:.96+t()*.14}),b.props.teaSets.push({x:k.x,y:X,z:k.z,rotY:_+.2,scale:.96}),b.props.planters.push({x:k.x+1.45,y:X,z:k.z+1.05,scale:.92}),b.props.lanterns.push({x:k.x-1.55,y:X,z:k.z-.95,rotY:_,scale:.86})):R===1?(b.props.flowerbeds.push({x:k.x,y:X,z:k.z,rotY:_,scale:.95+t()*.18}),b.shrub.push({x:k.x,y:X+.28,z:k.z,rotY:t()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:t()}),b.props.planters.push({x:k.x+1.45,y:X,z:k.z,scale:.88})):R===2?(b.props.teaSets.push({x:k.x,y:X,z:k.z,rotY:t()*Math.PI,scale:.94}),b.props.jars.push({x:k.x+1.35,y:X,z:k.z-.85,scale:.92}),b.props.jars.push({x:k.x+1.72,y:X,z:k.z-.42,scale:.78}),b.props.crates.push({x:k.x-1.35,y:X,z:k.z+.85,rotY:_,scale:.95})):(b.props.benches.push({x:k.x,y:X,z:k.z,rotY:_,scale:.96}),b.props.crates.push({x:k.x+1.25,y:X,z:k.z+.35,rotY:_+.12,scale:.94}),b.props.jars.push({x:k.x-1.25,y:X,z:k.z+.25,scale:.95}),b.props.planters.push({x:k.x-1.55,y:X,z:k.z-.45,scale:.92})),zt.push({x:k.x,z:k.z,r:2}),Gt++}const lt=(s,x,T=2.4)=>ze(ie(s,x,0,T,T),.18),Oo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const s of Oo){const x=ce(s.z,s.side,.42),T=x.x-s.side*.3;lt(T+s.side*.65,x.z,1.35)&&b.willow.push({x:T,y:.88,z:x.z,rotY:x.rotY+(t()-.5)*.35,tiltZ:s.side*s.lean,tiltX:(t()-.5)*.06,sx:s.sc*.86,sy:s.sc*1.04,sz:s.sc*.86,seed:t()})}const Bt=(s,x,T,k=4,R=1)=>{const _=ce(s,x,T);for(let H=0;H<k;H++){const I=H/k*Math.PI*2+t()*.9,L=H===0?0:.72+t()*.85,N=(H===0?.95:.48+t()*.42)*R;b.scenicRocks.push({x:_.x+Math.cos(I)*L,y:X-.05,z:_.z+Math.sin(I)*L,rotY:t()*Math.PI*2,rx:(t()-.5)*.14,rz:(t()-.5)*.14,sx:N*(.9+t()*.28),sy:N*(.85+t()*.32),sz:N*(.88+t()*.28),variant:H===0?0:H%2===1?1:2})}},qt=(s,x,T,k=12,R=2,_=5.4,H=!0)=>{const I=ce(s,x,T);if(!(H&&!lt(I.x,I.z,1.05))){for(let L=0;L<k;L++){const N=t()*Math.PI*2,Z=Math.sqrt(t())*1.15;b.bambooStalks.push({x:I.x+Math.cos(N)*Z,y:X-.06,z:I.z+Math.sin(N)*Z,h:_+(t()-.35)*1.9,thick:.85+t()*.45,rotY:t()*Math.PI*2,tiltX:(t()-.5)*.1,tiltZ:(t()-.5)*.1})}for(let L=0;L<R;L++){const N=.95+t()*.32;b.bamboo.push({x:I.x+(t()-.5)*1.1,y:X-.08,z:I.z+(t()-.5)*1.1,rotY:t()*Math.PI*2,sx:N*.95,sy:N*1.18,sz:N*.95,seed:t()})}}};qt(46.6,1,9.2,16,3,5.8,!1),qt(49.8,1,9.2,12,2,5.2,!1);{const s=ce(44.2,1,8.6);lt(s.x,s.z,1.15)&&b.willow.push({x:s.x,y:X-.1,z:s.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const x=ce(48.2,1,8.6);lt(x.x,x.z,1.05)&&b.willow.push({x:x.x,y:X-.1,z:x.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Bt(48.4,1,8.9,5,1.05),Bt(51,1,8.7,4,.92),Bt(45.8,1,8.6,3,.85);for(const s of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const x=ce(s.z,1,s.off);b.shrub.push({x:x.x,y:X-.14,z:x.z,rotY:t()*Math.PI*2,sx:s.sc,sy:s.sc*.88,sz:s.sc,seed:t()})}const Vo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const s of Vo)if(Bt(s.z,s.side,s.off,s.rocks,.78),s.bamboo&&qt(s.z+.5,s.side,s.off+.75,9,2,5.1),s.shrub){const x=ce(s.z-.4,s.side,s.off-.15),T=.54+t()*.18;b.shrub.push({x:x.x,y:X-.12,z:x.z,rotY:t()*Math.PI*2,sx:T,sy:T*.84,sz:T,seed:t()})}const Zo=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const s of Zo){const x=s.z1-s.z0;if(x<1.8)continue;const T=Math.max(1,Math.round(x/2.25)),k=[];for(let R=0;R<=T;R++){const _=s.z0+x*R/T,H=ue(_),I=Ce(_),L=H+s.side*(I+.26),N=Xt(_);k.push({x:L,y:X-.02,z:_,rotY:-N}),b.railingPosts.push({x:L,y:X-.02,z:_,rotY:-N})}for(let R=0;R<T;R++){const _=k[R],H=k[R+1],I=H.x-_.x,L=H.z-_.z,N=Math.hypot(I,L);b.railingSpans.push({x:.5*(_.x+H.x),y:X-.02,z:.5*(_.z+H.z),rotY:Math.atan2(I,L),len:N+.04})}}const Xo=[b.waterfront,b.cornerL,b.courtyard,b.library,b.corridor,b.paifang,b.zzRowhouse,b.zzSkywell,b.zzGable,b.zzShop,b.oldCottage,b.oldTwoJin,b.annexCottage,b.annexLeanto],Dt=[];for(const s of Xo)for(let x=0;x<s.length;x++)Dt.push(s[x]);const So=(s,x,T,k=9.5)=>{const R=k*k;for(let _=0;_<Dt.length;_++){const H=Dt[_].x-s,I=Dt[_].z-x;if(I*T>.4&&H*H+I*I<=R)return!0}return!1},ko=(s,x,T=.35)=>s>Rt(x)-T&&s<Ft(x)+T,Ht=s=>{if(!(s.length<2)){for(let x=0;x<s.length;x++){const T=s[x],k=s[Math.max(0,x-1)],R=s[Math.min(s.length-1,x+1)],_=Math.atan2(R.x-k.x,R.z-k.z);b.railingPosts.push({x:T.x,y:X-.02,z:T.z,rotY:_})}for(let x=0;x<s.length-1;x++){const T=s[x],k=s[x+1],R=k.x-T.x,_=k.z-T.z,H=Math.hypot(R,_);b.railingSpans.push({x:.5*(T.x+k.x),y:X-.02,z:.5*(T.z+k.z),rotY:Math.atan2(R,_),len:H+.04})}}},Co=2.25;for(let s=0;s<Re.length;s++){const x=Re[s],T=ue(x.z),k=Ce(x.z),R=3.2,_=Math.min(x.length-2,46),H=Math.max(2,Math.round((_-R)/Co));for(const I of[-1,1]){let L=[];for(let N=0;N<=H;N++){const Z=R+(_-R)*N/H,K=T+x.side*(k+Z),V=Ze(x,Z)+I*(ft(x,Z)+.22);let q=ko(K,V,.35)||!So(K,V,I,9.5);if(!q){for(let ne=0;ne<Je.length;ne++)if(it(ne,K,V,.55)){q=!0;break}}q?(Ht(L),L=[]):L.push({x:K,z:V})}Ht(L)}}for(let s=0;s<Je.length;s++){const x=Je[s],T=Re[x.parentIdx],k=ue(T.z),R=Ce(T.z),_=x.startD,H=Math.min(x.endD-2,46);if(H<=_+2)continue;const I=Math.max(2,Math.round((H-_)/Co));for(const L of[-1,1]){let N=[];for(let Z=0;Z<=I;Z++){const K=_+(H-_)*Z/I,V=k+T.side*(R+K),q=yt(x,K)+L*(wt(x,K)+.22);let ne=ko(V,q,.35)||!So(V,q,L,9.5);if(!ne){for(let se=0;se<Re.length;se++)if(rt(se,V,q,.55)){ne=!0;break}}ne?(Ht(N),N=[]):N.push({x:V,z:q})}Ht(N)}}const Jo=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const s of Jo){const x=ce(s.z,s.side,s.off);lt(x.x,x.z,3.2*s.sc)&&b.woodland.push({x:x.x,y:X-.25,z:x.z,rotY:t()*Math.PI*2,sx:s.sc*.88,sy:s.sc*.96,sz:s.sc*.88,seed:t()})}const pt=W?34:52,Ko=W?13:10.5,qo=W?-98:-140;for(let s=64;s>=qo;s-=Ko)for(const x of[-1,1]){const T=Math.sin(s*.068+x*1.35)*3.8+Math.cos(s*.031-x*.7)*2.4,k=Math.sin(s*.095-x*.8)>.72,R=W?[pt+3.2]:k?[pt+2.8]:[pt+2.8,pt+9.2+T*.45];for(const _ of R){if(t()<.16)continue;const H=ue(s),I=Ce(s),L=H+x*(I+Math.max(pt+2,_)+(t()-.5)*3.2),N=s+(t()-.5)*3,Z=.96+t()*.42;lt(L,N,3*Z*.72)&&b.woodland.push({x:L,y:Ne(L,N)-.35,z:N,rotY:t()*Math.PI*2,sx:Z*1.05,sy:Z*.94,sz:Z*1.05,seed:t()})}}const $o=W?[-94]:[-129,-138];for(const s of $o){const x=ue(s),T=Ce(s);for(const k of[-1,1])for(let R=3.8;R<=pt+20;R+=7.8){const _=x+k*(T+R+(t()-.5)*2.8),H=s+(t()-.5)*3.2,I=1.44+t()*.48;lt(_,H,3.4*I*.72)&&b.woodland.push({x:_,y:Ne(_,H)-.4,z:H,rotY:t()*Math.PI*2,sx:I*1.15,sy:I*1.06,sz:I*1.15,seed:t()})}}const Qo=W?[66,76]:[66,75,85];for(const s of Qo){const x=ue(s),T=Ce(s);for(const k of[-1,1])for(let R=9.5;R<=pt+20;R+=7.8){const _=x+k*(T+R+(t()-.5)*2.8),H=s+(t()-.5)*3.2;if(H<70&&Math.abs(_)<16)continue;const I=1.4+t()*.46;lt(_,H,3.4*I*.72)&&b.woodland.push({x:_,y:Ne(_,H)-.4,z:H,rotY:t()*Math.PI*2,sx:I*1.14,sy:I*1.05,sz:I*1.14,seed:t()})}}for(let s=0;s<b.walls.length;s++){const x=b.walls[s],T=Math.max(1,Math.round(x.len/4.2)),k=x.len/T,R=Math.cos(x.rotY),_=Math.sin(x.rotY),H=(x.height||2.25)/2.25;for(let I=0;I<T;I++){const L=(I-(T-1)*.5)*k;b.oldWalls.push({x:x.x+R*L,y:x.y!==void 0?x.y:X,z:x.z-_*L,rotY:x.rotY,sx:k/4,sy:H,sz:1,side:x.x>=0?1:-1,tier:1,seed:t()})}}return b},[W]);return a.jsxs("group",{name:"SuzhouInstancedVillage",children:[a.jsx(Ve,{gltfScene:o.scene,placements:C.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:M.plinthMap,floorBlendMaxY:1.15}),a.jsx(Ve,{gltfScene:l.scene,placements:C.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.46}),a.jsx(Ve,{gltfScene:n.scene,placements:C.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.56}),a.jsx(Ve,{gltfScene:u.scene,placements:C.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.52}),a.jsx(Ve,{gltfScene:d.scene,placements:C.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:M.plinthMap,floorBlendMaxY:1.32}),a.jsx(Ve,{gltfScene:c.scene,placements:C.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:1.26}),a.jsx(Ve,{gltfScene:y.scene,placements:C.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.34}),a.jsx(Ve,{gltfScene:j.scene,placements:C.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.32}),a.jsx(Ve,{gltfScene:m.scene,placements:C.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.32}),a.jsx(Ve,{gltfScene:S.scene,placements:C.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.34}),a.jsx(Ve,{gltfScene:h.scene,placements:C.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.24}),a.jsx(Ve,{gltfScene:r.scene,placements:C.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.28}),a.jsx(Ve,{gltfScene:p.scene,overrideMaterial:g,placements:C.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.24}),a.jsx(Ve,{gltfScene:P.scene,overrideMaterial:g,placements:C.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.24}),a.jsx(Ve,{gltfScene:i.scene,overrideMaterial:g,placements:C.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),a.jsx(Ys,{propsData:C.props,stoneMat:F.Mat_Bluestone,clayMat:F.Mat_ClayJar,wallMat:F.Mat_Plaster,tileMat:F.Mat_RoofTile,timberMat:F.Mat_Timber,glowMat:w}),a.jsx(Ls,{gltfScene:z.scene,placements:C.scenicRocks,albedoMap:M.plinthMap,normalMap:M.plinthNorm}),a.jsx(Is,{placements:C.bambooStalks}),a.jsx(Es,{posts:C.railingPosts,spans:C.railingSpans,stoneMat:B}),a.jsx(Ut,{placements:C.bamboo,material:G.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),a.jsx(Ut,{placements:C.willow,material:G.willow,width:3.7,height:5,crossCount:3,reflect:!0}),a.jsx(Ut,{placements:C.shrub,material:G.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),a.jsx(Ut,{placements:C.woodland,material:G.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),a.jsx(Ns,{boatMesh:f,count:3})]})}te.preload("assets/models/hy-house-waterfront.glb",de);te.preload("assets/models/hy-house-corner-L.glb",de);te.preload("assets/models/hy-house-courtyard.glb",de);te.preload("assets/models/hy-library-tower.glb",de);te.preload("assets/models/hy-corridor-pavilion.glb",de);te.preload("assets/models/hy-paifang-pavilion.glb",de);te.preload("assets/models/hy-wupeng-boat.glb",de);te.preload("assets/models/hy-zz-rowhouse.glb",de);te.preload("assets/models/hy-zz-skywell.glb",de);te.preload("assets/models/hy-zz-gable.glb",de);te.preload("assets/models/hy-zz-shop.glb",de);te.preload("assets/models/hy-old-cottage.glb",de);te.preload("assets/models/hy-old-twojin.glb",de);te.preload("assets/models/hy-annex-cottage.glb",de);te.preload("assets/models/hy-annex-leanto.glb",de);te.preload("assets/models/hy-old-wall.glb",de);te.preload("assets/models/suzhou-scenic-rocks.glb",de);const tt="assets/draco/",E=()=>null;function Ot(e,o,l=1.15,n=null,u=-1,d="#ffffff",c=.22,v=1){let y=null;return e.traverse(j=>{!y&&j.isMesh&&j.geometry&&(y={geometry:j.geometry,material:Kt(j.material,{fogStart:66,fogEnd:305,waterDamp:c,brightness:l,colorTint:d,plasterLift:v,bluestoneMap:n,floorBlendMaxY:u,cacheKey:o})})}),y}function Pt(e,o){const l=[];return e.traverse(n=>{if(n.isMesh&&n.name.startsWith(o+"__")){const u=n.name.slice((o+"__").length);if(!n.geometry.attributes.color){const d=new Float32Array(n.geometry.attributes.position.count*3).fill(1);n.geometry.setAttribute("color",new ho(d,3))}l.push({slot:u,geometry:n.geometry})}}),l}function Vt({parts:e,materials:o,position:l=[0,0,0],rotation:n=[0,0,0],scale:u=1}){return a.jsx("group",{position:l,rotation:n,scale:u,children:e.map((d,c)=>a.jsx("mesh",{geometry:d.geometry,material:o[d.slot]||o.Mat_Plaster,raycast:E},c))})}function Os(){const e=document.createElement("canvas");e.width=256,e.height=256;const o=e.getContext("2d");o.fillStyle="#363a35",o.fillRect(0,0,256,256),o.save(),o.beginPath(),o.arc(128,128,118,0,Math.PI*2),o.clip(),o.fillStyle="#343934",o.fillRect(0,0,128,256),o.fillStyle="#cfc7b2",o.fillRect(128,0,128,256),o.beginPath(),o.arc(128,69,59,0,Math.PI*2),o.fillStyle="#343934",o.fill(),o.beginPath(),o.arc(128,187,59,0,Math.PI*2),o.fillStyle="#cfc7b2",o.fill(),o.beginPath(),o.arc(128,69,16,0,Math.PI*2),o.fillStyle="#cfc7b2",o.fill(),o.beginPath(),o.arc(128,187,16,0,Math.PI*2),o.fillStyle="#343934",o.fill(),o.restore(),o.strokeStyle="#7a6b4f",o.lineWidth=8,o.beginPath(),o.arc(128,128,116,0,Math.PI*2),o.stroke();const l=new mo(e);return l.colorSpace=Te,l}function Vs(e=.88,o=2.58,l=.256,n=6){const u=[],d=[],c=[];for(let y=0;y<=n;y++){const j=y/n,m=-l+j*l*2,S=Math.sin(m),h=Math.cos(m);u.push(S*e,h*e,0),d.push(j,0),u.push(S*o,h*o,0),d.push(j,1)}for(let y=0;y<n;y++){const j=y*2,m=j+1,S=j+2,h=j+3;c.push(j,S,m,m,S,h)}const v=new ot;return v.setAttribute("position",new Pe(u,3)),v.setAttribute("uv",new Pe(d,2)),v.setIndex(c),v.computeVertexNormals(),v}function Zt({width:e,height:o,border:l=.068,matPad:n=.045,depth:u=.068,woodMat:d,silkMat:c}){const v=e+(n+l)*2,y=o+(n+l)*2,j=e*.5+n+l*.5,m=o*.5+n+l*.5;return a.jsxs("group",{children:[a.jsx("mesh",{position:[0,0,-.015],material:c,raycast:E,children:a.jsx("boxGeometry",{args:[e+n*2,o+n*2,u*.55]})}),a.jsx("mesh",{position:[0,m,0],material:d,raycast:E,children:a.jsx("boxGeometry",{args:[v,l,u]})}),a.jsx("mesh",{position:[0,-m,0],material:d,raycast:E,children:a.jsx("boxGeometry",{args:[v,l,u]})}),a.jsx("mesh",{position:[-j,0,0],material:d,raycast:E,children:a.jsx("boxGeometry",{args:[l,y-l*2,u]})}),a.jsx("mesh",{position:[j,0,0],material:d,raycast:E,children:a.jsx("boxGeometry",{args:[l,y-l*2,u]})})]})}function gt({size:e=[6,5,4],position:o=[0,2.5,0],handlers:l}){return a.jsxs("mesh",{position:o,...l,children:[a.jsx("boxGeometry",{args:e}),a.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function Zs({bridgeFanFlipped:e,onHoverArtifact:o,onClickArtifact:l}){const n=te("assets/models/suzhou-landmarks.glb",tt),u=te("assets/models/hy-stone-bridge.glb?v=warm3",tt),d=te("assets/models/hy-exhibit-pavilion.glb?v=warm3",tt),c=te("assets/models/hy-opera-stage.glb?v=warm3",tt),v=te("assets/models/hy-corridor-bridge.glb",tt),y=te("assets/models/suzhou-museum-hall.glb?v=v3",tt),j=Lo(!1),m=Wt({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),S=A.useMemo(()=>([m.map,m.normalMap,m.roughnessMap,m.stuccoMap,m.stuccoNorm,m.stuccoRough,m.graniteMap,m.graniteNorm,m.graniteRough].forEach(D=>{D.wrapS=Ee,D.wrapT=Ee,D.anisotropy=4,D.needsUpdate=!0}),m.map.repeat.set(2.4,2.4),m.normalMap.repeat.set(2.4,2.4),m.roughnessMap.repeat.set(2.4,2.4),m.map.colorSpace=Te,m.stuccoMap.colorSpace=Te,m.graniteMap.colorSpace=Te,m.bambooCard.colorSpace=Te,m.pineCard.colorSpace=Te,new ke({color:"#c8c3b6",map:m.map,normalMap:m.normalMap,normalScale:new Ye(1.15,1.15),roughnessMap:m.roughnessMap,roughness:.8,metalness:0,fog:!0})),[m]),h=A.useMemo(()=>Ot(u.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[u.scene]),r=A.useMemo(()=>Ot(d.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[d.scene]),p=A.useMemo(()=>Ot(c.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[c.scene]),P=A.useMemo(()=>Ot(v.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[v.scene]),i=A.useMemo(()=>{const D=(Y,Ge)=>{const ve=new ke({vertexColors:!0,...Y}),me=Kt(ve,Ge);return Y.roughness!==void 0&&(me.roughness=Y.roughness),Y.metalness!==void 0&&(me.metalness=Y.metalness),Y.normalScale&&(me.normalScale=Y.normalScale),ve.dispose(),me};return{Mat_MuseumWhite:D({color:"#eae8e1",map:m.stuccoMap,normalMap:m.stuccoNorm,normalScale:new Ye(1.35,1.35),roughnessMap:m.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:D({color:"#282e30",map:m.graniteMap,normalMap:m.graniteNorm,normalScale:new Ye(1.35,1.35),roughnessMap:m.graniteRough,roughness:.4,metalness:.12},{waterDamp:.38,brightness:1.02}),Mat_MuseumCedar:D({color:"#cc9150",map:j.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new $("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:D({color:"#c6cac7",map:m.graniteMap,normalMap:m.graniteNorm,normalScale:new Ye(1.55,1.55),roughnessMap:m.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:D({color:"#7f867f",map:m.map,normalMap:m.normalMap,normalScale:new Ye(2.15,2.15),roughnessMap:m.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new qe({uniforms:{...ds.fog,uTint:{value:new $("#b2c2ca")},uSkyZenith:{value:new $("#b8c1c7")},uSkyHorizon:{value:new $("#dfe5e7")},uWarmBounce:{value:new $("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:_e,depthWrite:!1,fog:!0}),Mat_WarmGlow:new ke({color:"#f6dfb6",emissive:"#ebb464",emissiveIntensity:.72,roughness:.32,side:_e,fog:!0}),gardenBamboo:xt({map:m.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:xt({map:m.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[j,m]),z=A.useMemo(()=>({pavilion:Pt(n.scene,"Landmark_Pavilion"),doublePavilion:Pt(n.scene,"Landmark_DoublePavilion"),stoneBridge:Pt(n.scene,"Landmark_StoneBridge"),corridorBridge:Pt(n.scene,"Landmark_CorridorBridge"),museumHall:Pt(y.scene,"MuseumHall")}),[n.scene,y.scene]),g=Wt({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});A.useMemo(()=>{Object.values(g).forEach(D=>{D.colorSpace=Te,D.needsUpdate=!0})},[g]);const F=A.useMemo(()=>Os(),[]),w=A.useMemo(()=>Vs(.88,2.58,.256,6),[]);A.useEffect(()=>()=>{F.dispose(),w.dispose()},[F,w]);const f=A.useMemo(()=>({bronze:new ke({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new ke({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new ke({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new ke({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new ke({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new ke({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new ke({color:"#7a322a",roughness:.76,fog:!0}),lantern:new ke({color:"#f2ab55",emissive:"#ff9a3c",emissiveIntensity:1.45,roughness:.48,fog:!0}),lanternGlow:new go({map:yo(),color:"#ffae52",transparent:!0,opacity:.72,blending:vo,depthWrite:!1,fog:!0}),museumGlass:new ke({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Do({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new ke({color:"#a4865b",roughness:.6,fog:!0})}),[]),M=A.useMemo(()=>({intel:ct(g.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:ct(g.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:ct(g.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[ao(g.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),ao(g.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),ao(g.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[g.b1_en,g.b2_en,g.b3_en,g.b4_en,g.b5_en].map(D=>ct(D,{side:_e,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[g.b1_zh,g.b2_zh,g.b3_zh,g.b4_zh,g.b5_zh].map(D=>ct(D,{side:_e,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[g.li1,g.li2,g.li4].map(D=>ct(D,{side:_e,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:ct(g.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:ct(g.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[g,F]),B=A.useRef(),G=A.useRef(),W=A.useRef(),C=A.useRef(),t=A.useRef(),b=A.useRef(0),U=A.useRef([]),O=A.useRef(null),J=A.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});A.useEffect(()=>{B.current&&B.current.traverse(D=>{(D.isMesh||D.isSprite)&&D.material&&D.material.colorWrite!==!1&&D.layers.enable(1)})},[h,r,p,z.museumHall]),St((D,Y)=>{const Ge=Math.min(Y,.05),ve=D.clock.elapsedTime;if(G.current&&(G.current.rotation.y+=Ge*.42),W.current&&(W.current.rotation.x+=Ge*.34),C.current&&(C.current.rotation.z-=Ge*.28),t.current){const pe=e?Math.PI:0;b.current+=(pe-b.current)*Math.min(1,Ge*6.5),t.current.rotation.y=b.current}for(let pe=0;pe<U.current.length;pe++){const et=U.current[pe];et&&(et.rotation.z=Math.sin(ve*1.8+pe*1.4)*.085)}const me=J.current,at=Math.min(1,Ge*7);for(const pe of Object.keys(me)){const et=O.current===pe?1:0;me[pe]+=(et-me[pe])*at}M.intel.uniforms.uHover.value=me.intel,M.code.uniforms.uHover.value=me.codeVideo,M.expo.uniforms.uHover.value=me.expoVideo;for(let pe=0;pe<M.banners.length;pe++)M.banners[pe].uniforms.uTime.value=ve,M.banners[pe].uniforms.uHover.value=me.poster;for(let pe=0;pe<M.fanEn.length;pe++)M.fanEn[pe].uniforms.uHover.value=me.brochure,M.fanZh[pe].uniforms.uHover.value=me.brochure;for(let pe=0;pe<M.linkedin.length;pe++)M.linkedin[pe].uniforms.uHover.value=me.linkedin;M.webDesk.uniforms.uHover.value=me.web,M.webMob.uniforms.uHover.value=me.web,i.gardenBamboo.uniforms.uTime.value=ve,i.gardenPine.uniforms.uTime.value=ve});const Q=D=>({onPointerOver:Y=>{Y.buttons===0&&(Y.stopPropagation(),O.current=D,document.body.style.cursor="pointer",o&&o({key:D,x:Y.clientX,y:Y.clientY}))},onPointerMove:Y=>{Y.buttons===0&&(Y.stopPropagation(),o&&o({key:D,x:Y.clientX,y:Y.clientY}))},onPointerOut:Y=>{Y.stopPropagation(),O.current===D&&(O.current=null),document.body.style.cursor="grab",o&&o(null)},onClick:Y=>{Y.stopPropagation(),!(Y.delta>8)&&l&&l(D)}}),ae=Be.intel.placement,ee=Be.codeVideo.placement,oe=Be.expoVideo.placement,We=Be.poster.placement,ie=Be.brochure.placement,be=Be.linkedin.placement,Me=Be.web.placement,ze=[-1.03,-.515,0,.515,1.03],le=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:M.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:M.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:M.banners[2],yaw:0}],Fe=[{x:-2.4,mat:M.linkedin[0]},{x:0,mat:M.linkedin[1]},{x:2.4,mat:M.linkedin[2]}];return a.jsxs("group",{ref:B,name:"SevenInteractiveExhibits",children:[a.jsxs("group",{position:[ae.x,.89,ae.z],rotation:[0,ae.rotY,0],children:[a.jsx(gt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:Q("intel")}),a.jsxs("group",{scale:.92,children:[r?a.jsx("mesh",{geometry:r.geometry,material:r.material,raycast:E}):a.jsx(Vt,{parts:z.pavilion,materials:j,scale:.78}),a.jsxs("group",{position:[1.19,2.78,1.72],children:[a.jsx(Zt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:f.rosewood,silkMat:f.darkTimber}),a.jsx("mesh",{position:[0,0,.028],material:M.intel,raycast:E,children:a.jsx("planeGeometry",{args:[2.96,1.79]})})]}),a.jsxs("group",{position:[-1.92,3.68,1.56],children:[a.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),a.jsx("mesh",{material:f.lantern,raycast:E,children:a.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),a.jsx("sprite",{scale:[1.15,1.15,1],material:f.lanternGlow,raycast:E})]}),[-2.72,2.72].map((D,Y)=>a.jsxs("group",{position:[D,4.02,1.72],children:[a.jsx("mesh",{position:[0,.25,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),a.jsx("mesh",{position:[0,.17,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),a.jsx("mesh",{material:f.lantern,raycast:E,children:a.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),a.jsx("mesh",{position:[0,-.17,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),a.jsx("mesh",{position:[0,-.29,0],material:f.crimson,raycast:E,children:a.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),a.jsx("sprite",{scale:[1.55,1.55,1],material:f.lanternGlow,raycast:E})]},Y)),a.jsx("pointLight",{position:[0,3.2,1.2],color:"#ff9b42",intensity:3.6,distance:9.5,decay:2})]})]}),a.jsxs("group",{position:[ee.x,.36,ee.z],rotation:[0,ee.rotY,0],children:[a.jsx(gt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:Q("codeVideo")}),a.jsx("mesh",{position:[0,.16,0],material:S,raycast:E,children:a.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),a.jsx("mesh",{position:[0,.88,0],material:S,raycast:E,children:a.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),a.jsx("mesh",{position:[0,1.06,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),a.jsx("mesh",{position:[0,1.92,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),a.jsxs("group",{position:[0,3.3,0],children:[a.jsx("mesh",{ref:G,material:f.bronze,raycast:E,children:a.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),a.jsx("mesh",{ref:W,material:f.bronze,rotation:[.6,.4,0],raycast:E,children:a.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),a.jsx("mesh",{ref:C,material:f.bronze,rotation:[1.2,.2,.8],raycast:E,children:a.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),a.jsx(Zt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:f.bronze,silkMat:f.darkTimber}),a.jsx("mesh",{position:[0,0,.038],material:M.code,raycast:E,children:a.jsx("planeGeometry",{args:[2.24,1.26]})}),a.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:M.code,raycast:E,children:a.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.35,2.35].map((D,Y)=>a.jsxs("group",{position:[D,1.15,1.35],children:[a.jsx("mesh",{material:S,raycast:E,children:a.jsx("cylinderGeometry",{args:[.14,.2,.78,6]})}),a.jsx("mesh",{position:[0,.52,0],material:f.lantern,raycast:E,children:a.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),a.jsx("mesh",{position:[0,.72,0],material:f.bronze,raycast:E,children:a.jsx("coneGeometry",{args:[.28,.18,6]})})]},Y))]}),a.jsxs("group",{position:[oe.x,.86,oe.z],rotation:[0,oe.rotY,0],children:[a.jsx(gt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:Q("expoVideo")}),a.jsx("mesh",{position:[0,-.82,0],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),a.jsxs("group",{scale:.92,children:[p&&a.jsx("mesh",{geometry:p.geometry,material:p.material,raycast:E}),a.jsxs("group",{position:[0,3.29,-1.88],children:[a.jsx(Zt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:f.rosewood,silkMat:f.silkMount}),a.jsx("mesh",{position:[0,0,.036],material:M.expo,raycast:E,children:a.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((D,Y)=>a.jsxs("group",{position:[D,4.18,1.78],children:[a.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),a.jsx("mesh",{material:f.lantern,raycast:E,children:a.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),a.jsx("sprite",{scale:[1.45,1.45,1],material:f.lanternGlow,raycast:E})]},Y)),a.jsx("pointLight",{position:[0,3.6,1.5],color:"#ff993e",intensity:3.2,distance:9,decay:2})]})]}),a.jsxs("group",{position:[We.x,0,We.z],rotation:[0,We.rotY,0],children:[a.jsx(gt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:Q("poster")}),a.jsx("mesh",{position:[0,.18,.15],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),a.jsx("mesh",{position:[0,1.18,.15],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),a.jsx("mesh",{position:[0,.72,2.28],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[3.4,.28,.56]})}),a.jsx("mesh",{position:[0,.36,2.68],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[3.4,.28,.56]})}),le.map((D,Y)=>{const ve=1.24+D.poleH,me=D.w+.58,at=D.armDir*(me*.52),pe=ve-.38-D.h*.5;return a.jsxs("group",{position:[D.x,0,D.z],rotation:[0,D.yaw,0],children:[a.jsx("mesh",{position:[0,1.24+.34,0],material:S,raycast:E,children:a.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((et,bt)=>a.jsx("mesh",{position:[et,1.24+.96,0],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[.1,1.28,.18]})},bt)),a.jsx("mesh",{position:[0,1.24+D.poleH*.5,0],material:f.rosewood,raycast:E,children:a.jsx("cylinderGeometry",{args:[.075,.125,D.poleH,10]})}),a.jsx("mesh",{position:[0,ve+.26,0],material:f.bronze,raycast:E,children:a.jsx("coneGeometry",{args:[.11,.52,8]})}),a.jsx("mesh",{position:[0,ve-.04,0],material:f.bronze,raycast:E,children:a.jsx("sphereGeometry",{args:[.12,8,8]})}),a.jsx("mesh",{position:[at,ve-.34,0],rotation:[0,0,Math.PI*.5],material:f.rosewood,raycast:E,children:a.jsx("cylinderGeometry",{args:[.045,.055,me,8]})}),a.jsx("mesh",{position:[D.armDir*(me+.06),ve-.34,0],material:f.bronze,raycast:E,children:a.jsx("sphereGeometry",{args:[.075,8,8]})}),a.jsx("mesh",{position:[D.armDir*.44,ve-.72,0],rotation:[0,0,D.armDir*-.75],material:f.darkTimber,raycast:E,children:a.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),a.jsx("mesh",{position:[at,pe,.03],material:D.mat,raycast:E,children:a.jsx("planeGeometry",{args:[D.w,D.h,10,18]})}),a.jsx("mesh",{position:[D.armDir*(me-.06),ve-.78,0],material:f.crimson,raycast:E,children:a.jsx("cylinderGeometry",{args:[.025,.045,.76,6]})})]},Y)}),a.jsxs("group",{position:[-4.25,1.56,1.35],children:[a.jsx("mesh",{material:S,raycast:E,children:a.jsx("cylinderGeometry",{args:[.14,.2,.72,6]})}),a.jsx("mesh",{position:[0,.5,0],material:f.lantern,raycast:E,children:a.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),a.jsx("mesh",{position:[0,.7,0],material:f.bronze,raycast:E,children:a.jsx("coneGeometry",{args:[.28,.18,6]})})]})]}),a.jsxs("group",{position:[ie.x,-.35,ie.z],rotation:[0,ie.rotY,0],children:[a.jsx(gt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:Q("brochure")}),h?a.jsx("mesh",{geometry:h.geometry,material:h.material,scale:[1.04,.72,.94],raycast:E}):a.jsx(Vt,{parts:z.stoneBridge,materials:j,scale:[1.06,.75,.94]}),a.jsxs("group",{position:[0,5.02,0],scale:.86,children:[a.jsx("mesh",{position:[0,.16,0],material:S,raycast:E,children:a.jsx("boxGeometry",{args:[2.25,.32,.68]})}),a.jsx("mesh",{position:[0,.38,0],material:f.rosewood,raycast:E,children:a.jsx("boxGeometry",{args:[1.55,.16,.38]})}),a.jsxs("group",{ref:t,position:[0,.62,0],children:[a.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((D,Y)=>a.jsx("mesh",{position:[Math.sin(D)*1.34,Math.cos(D)*1.34,0],rotation:[0,0,-D],material:f.rosewood,raycast:E,children:a.jsx("boxGeometry",{args:[.1,2.72,.06]})},Y)),ze.map((D,Y)=>{const Ge=Y%2===0?.015:-.015;return a.jsxs("group",{position:[0,0,Ge],rotation:[0,0,-D],children:[a.jsx("mesh",{position:[0,.72,-.012],material:f.bambooRib,raycast:E,children:a.jsx("boxGeometry",{args:[.045,1.44,.024]})}),a.jsx("mesh",{geometry:w,position:[0,0,.012],material:M.fanEn[Y],raycast:E}),a.jsx("mesh",{geometry:w,position:[0,0,-.012],rotation:[0,Math.PI,0],material:M.fanZh[Y],raycast:E})]},Y)})]})]})]}),a.jsxs("group",{position:[be.x,0,be.z],rotation:[0,be.rotY,0],children:[a.jsx(gt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:Q("linkedin")}),P?a.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:P.geometry,material:P.material,raycast:E}):a.jsx(Vt,{parts:z.corridorBridge,materials:j,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([D,Y,Ge],ve)=>a.jsxs("group",{ref:me=>{U.current[ve]=me},position:[D,Y,Ge],children:[a.jsx("mesh",{position:[0,-.22,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),a.jsx("mesh",{position:[0,-.52,0],material:f.bronze,raycast:E,children:a.jsx("coneGeometry",{args:[.15,.3,8]})}),a.jsx("mesh",{position:[0,-.8,0],material:f.crimson,raycast:E,children:a.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ve)),Fe.map((D,Y)=>a.jsxs("group",{position:[D.x,4.46,0],scale:.72,children:[[-.58,.58].map((Ge,ve)=>a.jsx("mesh",{position:[Ge,1.06,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ve)),a.jsx(Zt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:f.rosewood,silkMat:f.silkMount}),a.jsx("mesh",{position:[0,0,.06],material:D.mat,raycast:E,children:a.jsx("planeGeometry",{args:[1.42,1.42]})}),a.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:D.mat,raycast:E,children:a.jsx("planeGeometry",{args:[1.42,1.42]})}),a.jsx("mesh",{position:[0,-.94,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),a.jsx("mesh",{position:[0,-1.12,0],material:f.crimson,raycast:E,children:a.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},Y)),[-3.85,3.85].map((D,Y)=>a.jsxs("group",{position:[D,4.82,1.78],children:[a.jsx("mesh",{position:[0,.26,0],material:f.bronze,raycast:E,children:a.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),a.jsx("mesh",{material:f.lantern,raycast:E,children:a.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),a.jsx("sprite",{scale:[1.45,1.45,1],material:f.lanternGlow,raycast:E})]},Y)),a.jsx("pointLight",{position:[0,4.1,.8],color:"#ff9c44",intensity:2.8,distance:8.5,decay:2})]}),a.jsxs("group",{position:[Me.x,0,Me.z],rotation:[0,Me.rotY,0],children:[a.jsx(gt,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:Q("web")}),a.jsxs("group",{scale:1.06,children:[a.jsx(Vt,{parts:z.museumHall,materials:i}),a.jsx("mesh",{position:[-2.1,3.3,-3.32],material:M.webDesk,raycast:E,children:a.jsx("planeGeometry",{args:[4.3,2.5]})}),a.jsx("mesh",{position:[-2.1,3.3,-3.22],material:f.museumGlass,raycast:E,children:a.jsx("planeGeometry",{args:[4.34,2.54]})}),a.jsx("mesh",{position:[-7.65,3.26,-3.52],material:M.webMob,raycast:E,children:a.jsx("planeGeometry",{args:[1.48,2.42]})}),a.jsx("mesh",{position:[-7.65,3.26,-3.42],material:f.museumGlass,raycast:E,children:a.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:i.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:i.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:i.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:i.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:i.gardenBamboo}].map((D,Y)=>a.jsxs("group",{position:D.pos,rotation:[0,Y*.9,0],children:[a.jsx("mesh",{position:[0,D.h*.5,0],material:D.mat,raycast:E,children:a.jsx("planeGeometry",{args:[D.w,D.h]})}),a.jsx("mesh",{position:[0,D.h*.5,0],rotation:[0,Math.PI*.52,0],material:D.mat,raycast:E,children:a.jsx("planeGeometry",{args:[D.w,D.h]})})]},Y))]})]})]})}const Xs=Ho.memo(Zs);te.preload("assets/models/hy-stone-bridge.glb?v=warm3",tt);te.preload("assets/models/hy-exhibit-pavilion.glb?v=warm3",tt);te.preload("assets/models/hy-opera-stage.glb?v=warm3",tt);te.preload("assets/models/hy-corridor-bridge.glb",tt);const Js=new fo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Ks({quality:e}){const{gl:o,scene:l,camera:n}=Tt(),u=A.useRef(),d=A.useMemo(()=>Cs(null),[]),c=A.useMemo(()=>Ps(),[]);A.useEffect(()=>{let m=!1,S=null;return new fs().load("assets/textures/jiangnan/water_ripple_normal.webp",r=>{if(m){r.dispose();return}r.wrapS=Ee,r.wrapT=Ee,r.colorSpace=Go,r.anisotropy=4,r.needsUpdate=!0,S=r,d.uniforms.uNormalMap.value=r,d.uniforms.uHasNormalMap.value=1}),()=>{m=!0,S&&S.dispose()}},[d]),A.useEffect(()=>()=>{d.dispose(),c.dispose()},[d,c]);const v=A.useMemo(()=>{if(e==="low")return null;const m=e==="high"?384:256,S=new ms(m,m,{minFilter:jo,magFilter:jo,format:ps,depthBuffer:!0,stencilBuffer:!1}),h=new hs;h.layers.set(1);const r=new ge,p=new ge,P=new ge,i=new fo;return{rt:S,virtualCam:h,lookDir:r,target:p,up:P,reflMatrix:i}},[e]);A.useEffect(()=>(v?(d.uniforms.uReflectMap.value=v.rt.texture,d.uniforms.uUseReflect.value=1):(d.uniforms.uReflectMap.value=null,d.uniforms.uUseReflect.value=0),()=>{v&&v.rt.dispose()}),[v,d]);const y=e==="high"?520:e==="medium"?280:140,j=A.useMemo(()=>{const m=new po(.022,1.35),S=new gs;S.index=m.index,S.attributes.position=m.attributes.position;const h=new Float32Array(y*3),r=new Float32Array(y);for(let p=0;p<y;p++)h[p*3+0]=(Math.random()-.5)*68,h[p*3+1]=Math.random()*28,h[p*3+2]=(Math.random()-.5)*68,r[p]=15+Math.random()*8.5;return S.setAttribute("aOffset",new jt(h,3)),S.setAttribute("aSpeed",new jt(r,1)),S.instanceCount=y,m.dispose(),S},[y]);return A.useEffect(()=>()=>j.dispose(),[j]),St(m=>{const S=m.clock.elapsedTime;d.uniforms.uTime.value=S,c.uniforms.uTime.value=S,c.uniforms.uCamPos.value.copy(n.position);const h=d.uniforms.uBoatPos.value;for(let w=0;w<3;w++){const f=vt[w];f&&f.active?h[w].set(f.x,f.z,f.dirX,f.dirZ):h[w].set(0,999,0,-1)}if(!v||!u.current)return;const{rt:r,virtualCam:p,lookDir:P,target:i,up:z,reflMatrix:g}=v;p.fov=n.fov,p.aspect=n.aspect,p.near=n.near,p.far=Math.min(n.far,135),p.updateProjectionMatrix(),p.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(P),i.copy(n.position).add(P),i.y=-i.y,z.set(0,1,0).applyQuaternion(n.quaternion),z.y=-z.y,p.up.copy(z),p.lookAt(i),p.updateMatrixWorld(),p.updateMatrixWorld(!0),g.copy(Js),g.multiply(p.projectionMatrix),g.multiply(p.matrixWorldInverse),d.uniforms.uReflectMatrix.value.copy(g),u.current.visible=!1;const F=o.getRenderTarget();o.setRenderTarget(r),o.clear(),o.render(l,p),o.setRenderTarget(F),u.current.visible=!0}),a.jsx("group",{name:"CanalWaterAndRain",children:a.jsx("mesh",{ref:u,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:d,renderOrder:1,children:a.jsx("planeGeometry",{args:[360,640,1,1]})})})}function qs({ctrlRef:e,scrollEntered:o,onWaypointChange:l,onCruiseChange:n,onOverviewChange:u,onReady:d}){const{camera:c,gl:v}=Tt(),y=A.useRef({currentPos:new ge(...Be.vista.pos),currentTarget:new ge(...Be.vista.target),goalPos:new ge(...Be.vista.pos),goalTarget:new ge(...Be.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),j=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,m=()=>j()?360:280;A.useEffect(()=>{const i=()=>{if(typeof window>"u")return;const z=window.innerWidth/Math.max(1,window.innerHeight),g=z<1?Math.min(64,Math.max(44,Math.round(42/Math.pow(z,.5)))):42;Math.abs(c.fov-g)>.5&&(c.fov=g,c.updateProjectionMatrix())};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",i),()=>{window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i)}},[c]);const S=()=>{const i=y.current,z=i.goalPos.clone().sub(i.goalTarget);i.orbitRadius=Math.max(8,Math.min(m(),z.length())),i.orbitYaw=Math.atan2(z.x,z.z),i.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,z.y/i.orbitRadius)))},h=i=>{const z=Math.max(0,Math.min(1,(i.y-10)/60)),g=j()?1.35:1,F=-90-z*130*g,w=82+z*165*g;i.z=Math.max(F,Math.min(w,i.z));const f=ue(i.z),M=i.x-f,B=Math.abs(M),G=26+z*190*g;B>G&&(i.x=f+Math.sign(M)*G);const W=Math.max(0,(Math.abs(i.x-f)-16)/22),C=W>0?4.5+W*24:2.2,t=Math.max(C,Ne(i.x,i.z)+1.6);i.y<t&&(i.y=t),i.y>240&&(i.y=240)},r=i=>{const z=Be[i]||Be.vista,g=new ge(...z.pos),F=new ge(...z.target);if(j()){const w=i==="overview"?1.38:i==="vista"?1.24:1.16,f=g.clone().sub(F).multiplyScalar(w);g.copy(F).add(f),h(g)}return{pos:g,target:F}};A.useEffect(()=>{const{pos:i,target:z}=r("vista"),g=y.current;g.currentPos.copy(i),g.currentTarget.copy(z),g.goalPos.copy(i),g.goalTarget.copy(z),c.position.copy(i),c.lookAt(z),S()},[c]),A.useImperativeHandle(e,()=>({playEntrance:()=>{const i=y.current;i.isCruise=!1,i.isOverview=!1;const{pos:z,target:g}=r("vista");i.currentPos.set(z.x,z.y+5.5,z.z+15),i.currentTarget.set(g.x,g.y+2.5,g.z),i.goalPos.copy(z),i.goalTarget.copy(g),i.isFlying=!0,S()},flyTo:i=>{const{pos:z,target:g}=r(i),F=y.current;F.isCruise=!1,F.isOverview=i==="overview",F.goalPos.copy(z),F.goalTarget.copy(g),F.isFlying=!0,S()},setCruise:i=>{const z=y.current;z.isOverview=!1,z.isCruise=i,i&&(z.isFlying=!1,z.cruiseT=0)},setOverview:i=>{const z=y.current;z.isCruise=!1,z.isOverview=i;const{pos:g,target:F}=r(i?"overview":"vista");z.goalPos.copy(g),z.goalTarget.copy(F),z.isFlying=!0,S()}}),[]),A.useEffect(()=>{const i=v.domElement;i.style.cursor="grab";const z=C=>{if(!o||C.button!==0)return;const t=y.current;t.isDragging=!0,t.lastX=C.clientX,t.lastY=C.clientY,t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,u&&u(!1)),S(),i.style.cursor="grabbing"},g=C=>{const t=y.current;if(!t.isDragging)return;const b=C.clientX-t.lastX,U=C.clientY-t.lastY;t.lastX=C.clientX,t.lastY=C.clientY,t.orbitYaw-=b*.0052,t.orbitPitch=Math.max(.06,Math.min(1.18,t.orbitPitch+U*.0042));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),h(t.goalPos)},F=()=>{y.current.isDragging=!1,i.style.cursor="grab"},w=C=>{if(!o)return;C.preventDefault();const t=y.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),S();const b=C.deltaY<0,U=Math.min(5.5,Math.abs(C.deltaY)*.022);if(b&&t.orbitRadius<=16){const J=t.goalTarget.clone().sub(t.goalPos);J.y*=.25,J.lengthSq()>1e-4&&(J.normalize().multiplyScalar(U),t.goalPos.z+J.z>-34&&(t.goalPos.add(J),t.goalTarget.add(J),t.goalPos.y=Math.max(4.6,t.goalPos.y),h(t.goalPos),S()));return}if(!b&&t.goalTarget.z<-12&&t.orbitRadius>=22){const J=t.goalPos.clone().sub(t.goalTarget);J.y*=.25,J.lengthSq()>1e-4&&(J.normalize().multiplyScalar(U),t.goalPos.add(J),t.goalTarget.add(J),t.goalTarget.z>-8&&(t.goalTarget.z=-8),h(t.goalPos),S());return}t.orbitRadius=Math.max(12,Math.min(m(),t.orbitRadius*(1+C.deltaY*.00105)));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),h(t.goalPos)};let f=0;const M=(C,t)=>Math.hypot(C.clientX-t.clientX,C.clientY-t.clientY),B=C=>{if(!o)return;const t=y.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,u&&u(!1)),S(),C.touches.length===1?(t.isDragging=!0,t.lastX=C.touches[0].clientX,t.lastY=C.touches[0].clientY,f=0):C.touches.length>=2&&(t.isDragging=!1,f=M(C.touches[0],C.touches[1]))},G=C=>{if(!o)return;const t=y.current;if(C.touches.length>=2&&f>0){C.preventDefault();const b=M(C.touches[0],C.touches[1]),U=f/Math.max(10,b);f=b,t.orbitRadius=Math.max(9,Math.min(m(),t.orbitRadius*U));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),h(t.goalPos)}},W=C=>{C.touches.length<2&&(f=0),C.touches.length===0&&(y.current.isDragging=!1)};return i.addEventListener("pointerdown",z),window.addEventListener("pointermove",g),window.addEventListener("pointerup",F),i.addEventListener("wheel",w,{passive:!1}),i.addEventListener("touchstart",B,{passive:!0}),i.addEventListener("touchmove",G,{passive:!1}),i.addEventListener("touchend",W,{passive:!0}),()=>{i.removeEventListener("pointerdown",z),window.removeEventListener("pointermove",g),window.removeEventListener("pointerup",F),i.removeEventListener("wheel",w),i.removeEventListener("touchstart",B),i.removeEventListener("touchmove",G),i.removeEventListener("touchend",W)}},[v,o,n,u]);const p=A.useMemo(()=>{const i=[new ge(...Be.vista.pos),...Ct.map(g=>new ge(...Be[g].pos))],z=[new ge(...Be.vista.target),...Ct.map(g=>new ge(...Be[g].target))];return{pos:new co(i),look:new co(z)}},[]),P=A.useRef(-1);return St((i,z)=>{const g=y.current,F=Math.min(z,.05);if(g.isCruise){g.cruiseT=(g.cruiseT+F*.022)%1,p.pos.getPointAt(g.cruiseT,g.goalPos),p.look.getPointAt(g.cruiseT,g.goalTarget);const B=Math.min(Ct.length-1,Math.floor(g.cruiseT*Ct.length));B!==P.current&&(P.current=B,l&&l(Ct[B]))}const w=g.isDragging?11.5:g.isFlying?4.4:6,f=1-Math.exp(-w*F);g.currentPos.lerp(g.goalPos,f),g.currentTarget.lerp(g.goalTarget,f);const M=!g.isDragging&&!g.isCruise&&!g.isOverview?Math.sin(i.clock.elapsedTime*.45)*.08:0;c.position.set(g.currentPos.x,g.currentPos.y+M,g.currentPos.z),c.lookAt(g.currentTarget)}),null}function $s(){const{gl:e,scene:o,camera:l}=Tt(),n=A.useRef(!1);return A.useEffect(()=>{if(n.current)return;const u=setTimeout(()=>{if(!n.current){n.current=!0;try{e.compile(o,l)}catch{}}},180);return()=>clearTimeout(u)},[e,o,l]),null}function lo({onMounted:e}){const o=A.useRef(!1);return A.useEffect(()=>{o.current||(o.current=!0,e())},[e]),null}function Qs({allMounted:e,onLoadProgress:o,onReady:l}){const{active:n,progress:u,loaded:d,total:c}=bs(),{gl:v,scene:y,camera:j}=Tt(),m=A.useRef(!1),S=A.useRef(!1),h=A.useRef(0),r=A.useRef(null),p=A.useRef(null),P=A.useRef(null),i=A.useRef(l),z=A.useRef(o);return A.useEffect(()=>{i.current=l,z.current=o},[l,o]),A.useEffect(()=>{if(m.current)return;const g=c>0?Math.min(100,Math.max(0,Math.round(d/c*100))):Math.min(100,Math.max(0,Math.round(u))),F=e?Math.max(97,g):Math.min(96,g);F>h.current&&(h.current=F),z.current&&z.current({progress:h.current,loaded:d,total:c,active:n||!e}),e&&!n&&!S.current&&(S.current=!0,p.current=requestAnimationFrame(()=>{try{v.compile(y,j),v.render(y,j)}catch{}z.current&&(h.current=99,z.current({progress:99,loaded:d,total:c,active:!1})),P.current=requestAnimationFrame(()=>{try{v.render(y,j)}catch{}h.current=100,z.current&&z.current({progress:100,loaded:d,total:c,active:!1}),r.current=setTimeout(()=>{m.current||(m.current=!0,i.current&&i.current())},220)})}))},[n,u,d,c,e,v,y,j]),A.useEffect(()=>{const g=setTimeout(()=>{if(!m.current){try{v.compile(y,j),v.render(y,j)}catch{}m.current=!0,z.current&&z.current({progress:100,loaded:1,total:1,active:!1}),i.current&&i.current()}},15e3);return()=>{clearTimeout(g),p.current&&cancelAnimationFrame(p.current),P.current&&cancelAnimationFrame(P.current),r.current&&(clearTimeout(r.current),r.current=null)}},[v,y,j]),null}function ea(e,o=1){if(typeof window>"u")return 1;const l=e==="high"?21e5:e==="medium"?135e4:85e4,n=Math.max(1,window.innerWidth*window.innerHeight),u=Math.sqrt(l/n),d=e==="high"?1.65:e==="medium"?1.25:1,c=window.devicePixelRatio||1,v=Math.min(c,d,u)*o;return Math.max(.75,Math.min(1.65,Number(v.toFixed(2))))}const ta=A.forwardRef(function({quality:o,paused:l,scrollEntered:n,bridgeFanFlipped:u,onReady:d,onLoadProgress:c,onWaypointChange:v,onCruiseChange:y,onOverviewChange:j,onHoverArtifact:m,onClickArtifact:S,onAutoDowngrade:h},r){const p=A.useRef(null),P=A.useRef(!1),[i,z]=A.useState(1),[g,F]=A.useState({hills:!1,exhibits:!1,village:!1}),w=A.useMemo(()=>()=>F(W=>W.hills?W:{...W,hills:!0}),[]),f=A.useMemo(()=>()=>F(W=>W.exhibits?W:{...W,exhibits:!0}),[]),M=A.useMemo(()=>()=>F(W=>W.village?W:{...W,village:!0}),[]),B=g.hills&&g.exhibits&&g.village;A.useImperativeHandle(r,()=>({playEntrance:()=>p.current&&p.current.playEntrance(),flyTo:W=>p.current&&p.current.flyTo(W),setCruise:W=>p.current&&p.current.setCruise(W),setOverview:W=>p.current&&p.current.setOverview(W)}));const G=ea(o,i);return a.jsxs(vs,{dpr:G,frameloop:l?"never":"always",shadows:!1,gl:{antialias:o!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.4,far:980,position:Be.vista.pos},onCreated:({gl:W,scene:C})=>{W.toneMapping=ys,W.toneMappingExposure=.96,W.outputColorSpace=Te,C.background=null,C.fog=new ws("#9fb2ba",95e-5)},children:[a.jsx(xs,{bounds:()=>[32,54],onChange:({factor:W})=>{z(.8+W*.2)},onDecline:()=>{if(P.current||o==="low")return;P.current=!0,h&&h(o==="high"?"medium":"low")}}),a.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:W=>W.layers.enable(1)}),a.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:W=>W.layers.enable(1)}),a.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:W=>W.layers.enable(1)}),a.jsx(qs,{ctrlRef:p,scrollEntered:n,onWaypointChange:v,onCruiseChange:y,onOverviewChange:j,onReady:d}),a.jsx(Ks,{quality:o}),a.jsx($s,{}),a.jsxs(A.Suspense,{fallback:null,children:[a.jsx(Gs,{quality:o}),a.jsx(lo,{onMounted:w})]}),a.jsxs(A.Suspense,{fallback:null,children:[a.jsx(Xs,{bridgeFanFlipped:u,onHoverArtifact:m,onClickArtifact:S}),a.jsx(lo,{onMounted:f})]}),a.jsxs(A.Suspense,{fallback:null,children:[a.jsx(Us,{quality:o}),a.jsx(lo,{onMounted:M})]}),a.jsx(Qs,{allMounted:B,onLoadProgress:c,onReady:d})]})}),na=Ho.memo(ta);export{na as default};
