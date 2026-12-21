import{C as q,S as qe,V as et,M as dt,a as be,B as os,D as Ge,b as Fe,d as Ye,F as At,e as mt,u as Ko,f as jo,r as B,E as ts,g as Ne,h as Ct,N as _t,P as ss,i as as,k as Ce,l as ft,m as ko,j as a,I as To,n as Ke,O as po,o as to,p as We,q as Xe,s as So,t as pt,v as oe,w as Qe,x as ns,L as rs,y as ht,A as gt,z as Gt,T as is,G as ls,H as Lo,J as ct,K as cs,Q as Pt,U as Bt,R as Dt,W as us,X as ds,Y as ms,Z as fs,$ as Wt,a0 as ps,a1 as hs,a2 as gs,a3 as vs,a4 as xs,a5 as ys}from"./vendor-three-D1tLNV6q.js";import{A as Po}from"./index-BrAM1mDh.js";const V=.92,bs=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],ws=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Ht(e,s){if(s>=e[0][0])return e[0][1];const r=e.length-1;if(s<=e[r][0])return e[r][1];for(let n=0;n<r;n++){const c=e[n][0],u=e[n+1][0];if(s<=c&&s>=u){const d=(c-s)/(c-u),p=d<.14?.5*(d/.14)*(d/.14)*.28:d>.86?1-.5*((1-d)/.14)*((1-d)/.14)*.28:d;return e[n][1]+(e[n+1][1]-e[n][1])*p}}return e[r][1]}function Fo(e){return Ht(bs,e)}function Ro(e){return Ht(ws,e)}function ue(e){return .5*(Fo(e)+Ro(e))}function Pe(e){return .5*(Ro(e)-Fo(e))}function Xo(e){const r=ue(e-.6)-ue(e+.6);return Math.atan2(r,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function Ve(e,s){const r=Math.max(0,s),n=Math.min(1,r/10),c=n*n*(3-2*n),u=Math.sin(r*e.curveFreq+e.phase)-Math.sin(e.phase),d=Math.sin(r*e.curveFreq2+e.phase2)-Math.sin(e.phase2),p=Math.max(0,(r-18)/88),b=(e.outerSweep||0)*p*p;return e.z+c*(r*e.drift+e.curveAmp*u+e.curveAmp2*d+b)}function fo(e,s){const r=Math.max(0,s);if(r>=e.length)return 0;const n=1-.24*Math.min(1,r/(e.length*.72)),c=Math.sin(r*.11+e.phase*1.3)*e.widthWave,u=Math.max(.76,e.halfW*n+c),d=34;if(r>e.length-d){const p=Math.max(0,(e.length-r)/d),b=p*p*(3-2*p);return u*b}return u}const Je=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function bo(e,s){const r=Re[e.parentIdx],n=Ve(r,e.startD),c=Math.max(0,s-e.startD),u=c*c/(c+10),d=Math.sin(c*e.freq1+e.phase)-Math.sin(e.phase),p=Math.sin(c*e.freq2+e.phase2)-Math.sin(e.phase2),b=c/78,P=(e.outerSweep||0)*b*b;return n+e.dirZ*(u*e.forkSlope)+e.bendAmp*d+e.bendAmp2*p+P}function wo(e,s){if(s>=e.endD)return 0;const r=Math.max(0,s-e.startD),n=1-.22*Math.min(1,r/((e.endD-e.startD)*.72)),c=Math.max(.62,e.halfW*n+Math.sin(r*.14+e.phase)*.1),u=28;if(s>e.endD-u){const d=Math.max(0,(e.endD-s)/u),p=d*d*(3-2*d);return c*p}return c}function ot(e,s){const r=Re[e.parentIdx],n=ue(r.z),c=Pe(r.z),u=bo(e,s);return{x:n+r.side*(c+s),z:u,hw:wo(e,s),side:r.side,d:s}}function ro(e,s,r,n=0){const c=Re[e],u=ue(c.z),d=Pe(c.z),p=(s-u)*c.side-d;if(p>=-.8&&p<=c.length+n){const b=Ve(c,Math.max(0,p)),P=fo(c,Math.max(0,p));if(P>.08&&Math.abs(r-b)<=P+n)return!0}return!1}function io(e,s,r,n=0){const c=Je[e],u=Re[c.parentIdx],d=ue(u.z),p=Pe(u.z),b=(s-d)*u.side-p;if(b>=c.startD-1&&b<=c.endD+n){const P=Math.max(c.startD,b),m=bo(c,P),C=wo(c,P);if(C>.08&&Math.abs(r-m)<=C+n)return!0}return!1}function mo(e,s,r=0){for(let n=0;n<Re.length;n++)if(ro(n,e,s,r))return!0;for(let n=0;n<Je.length;n++)if(io(n,e,s,r))return!0;return!1}function Ee(e,s){const r=Fo(s),n=Ro(s);if(e>=r&&e<=n)return-1.65;const c=e>n?e-n:r-e;if(c<=72)return V;const u=Math.min(1,(c-72)/18),d=u*u*(3-2*u),p=V*(1-d)+.52*d;if(c<=190)return p;const b=Math.min(1,(c-190)/85);return p+b*b*2.8}function ce(e,s,r=5.4){const n=ue(e),c=Pe(e),u=n+s*(c+r),d=Xo(e),p=(s>0?-Math.PI*.5:Math.PI*.5)-d*.75,b=Ee(u,e);return{x:u,y:b,z:e,rotY:p,side:s}}function tt(e,s=5,r=5.2){const n=ue(e.z+r),c=Pe(e.z+r);return[n-e.side*Math.min(c-1.8,3.6),s,e.z+r]}function zs(){const s={...ce(48,1,4.15),rotY:-.22},r=ce(43.5,-1,2.55),n=ce(26.5,1,2.45),c=ce(1.5,-1,2.15),u=15,d={x:ue(u),y:0,z:u,rotY:-Xo(u),side:0},p=-14.5,b={x:ue(p),y:.92,z:p,rotY:-Xo(p),side:0},P=-43,m={x:ue(P),y:1.05,z:P,rotY:0,side:0};return{vista:{pos:[ue(60.5)+.3,5.8,60.5],target:[ue(15)-.6,3.8,-6],anchor:[ue(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[s.x-1.35,3.35,s.z+8.4],target:[s.x+.45,3.1,s.z+.4],anchor:[s.x,s.y,s.z],placement:s},codeVideo:{pos:tt(r,4.2,5.2),target:[r.x,3.4,r.z],anchor:[r.x,r.y,r.z],placement:r},expoVideo:{pos:tt(n,4.3,6.2),target:[n.x,3.85,n.z],anchor:[n.x,n.y,n.z],placement:n},poster:{pos:tt(c,4.9,8.2),target:[c.x,4.8,c.z],anchor:[c.x,c.y,c.z],placement:c},brochure:{pos:[d.x+.3,6.4,d.z+13.8],target:[d.x,5.6,d.z],anchor:[d.x,d.y,d.z],placement:d},linkedin:{pos:[b.x+.3,4.4,b.z+13],target:[b.x,3.7,b.z],anchor:[b.x,b.y,b.z],placement:b},web:{pos:[m.x-1.2,4.9,m.z+19.6],target:[m.x+.4,4.1,m.z-1.6],anchor:[m.x,m.y,m.z],placement:m}}}const ye=zs(),xo=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],vt=.0024,De={skyZenith:new q("#798f99"),skyMid:new q("#94a8b1"),skyHorizon:new q("#b3c3ca"),fogColor:new q("#9fb2ba"),mistColor:new q("#b4c4cb"),waterDeep:new q("#142523"),waterMid:new q("#223835"),waterSkyTint:new q("#b6cad3")},so=`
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
`;let st=null;function xt(){if(st)return st;if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=64,e.height=64;const s=e.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(255, 224, 158, 0.95)"),r.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),r.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),r.addColorStop(1,"rgba(220, 96, 24, 0.0)"),s.fillStyle=r,s.fillRect(0,0,64,64);const n=new mt(e);return n.colorSpace=Fe,n.needsUpdate=!0,st=n,n}function qo(e,{fogStart:s=20,fogEnd:r=305,waterDamp:n=.28,brightness:c=1.06,colorTint:u="#ffffff",plasterLift:d=1,bluestoneMap:p=null,floorBlendMaxY:b=-1,cacheKey:P="hy-ink-pbr-rain-v1"}={}){const m=e.clone();m.side=Ge,m.fog=!1,m.metalnessMap=null,m.metalness=0,m.roughness=.88,m.envMapIntensity=1.65,m.map&&(m.map.colorSpace=Fe,m.map.anisotropy=4,m.map.needsUpdate=!0),m.normalMap&&(m.normalScale=new Ye(.88,.88));const C=!!(p&&b>0);return m.customProgramCacheKey=()=>C?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",m.onBeforeCompile=g=>{g.uniforms.uHyFogColor={value:De.fogColor},g.uniforms.uHyFogStart={value:s},g.uniforms.uHyFogEnd={value:r},g.uniforms.uHyWaterDamp={value:n},g.uniforms.uHyBrightness={value:c},g.uniforms.uHyColorTint={value:new q(u)},g.uniforms.uHyPlasterLift={value:d},g.uniforms.uHyFloorStoneMap={value:p||m.map},g.uniforms.uHyFloorMaxY={value:C?b:-99},g.uniforms.uHyStoneTint={value:new q("#737a78")},g.vertexShader=g.vertexShader.replace("#include <common>",`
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
        `),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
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
        ${so}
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
        `)},m.needsUpdate=!0,m}function Ms(e=null){return new qe({side:os,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:e},uHasSkyMap:{value:e?1:0},uZenith:{value:De.skyZenith},uHorizon:{value:De.skyHorizon},uFogColor:{value:De.fogColor}},vertexShader:`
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
    `})}function uo({map:e=null,baseColor:s="#ffffff",uvScale:r=1,wetnessStrength:n=.36,mossTint:c="#3d4c41",aoStrength:u=.85,aoFloor:d=.48,fogStart:p=20,fogEnd:b=305,isInstanced:P=!1,worldTriplanar:m=!1,side:C=At}){const g={};return P&&(g.USE_INSTANCE_SEED=""),m&&(g.USE_WORLD_TRIPLANAR=""),new qe({side:C,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uBaseColor:{value:new q(s)},uUvScale:{value:r},uWetness:{value:n},uMossTint:{value:new q(c)},uAoStrength:{value:u},uAoFloor:{value:d},uFogColor:{value:De.fogColor},uFogStart:{value:p},uFogEnd:{value:b}},defines:g,vertexShader:`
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
      ${so}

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
    `})}function yo({map:e,tint:s="#5b6e56",swayAmp:r=.15,fogStart:n=20,fogEnd:c=280}){return new qe({side:Ge,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:e},uTime:{value:0},uTint:{value:new q(s)},uSwayAmp:{value:r},uFogColor:{value:De.fogColor},uFogStart:{value:n},uFogEnd:{value:c}},vertexShader:`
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

      ${so}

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
    `})}function at({vegColor:e="#33423d",rockColor:s="#485654",crestColor:r="#5c6a6a",rockStrength:n=.48,footMinY:c=1.5,footMaxY:u=10.5,waistMinY:d=7,waistMaxY:p=18.5,wispOpacity:b=.32,wispSpeed:P=.007,layerFade:m=.08,brushScale:C=.042}){return new qe({uniforms:{uTime:{value:0},uVegColor:{value:new q(e)},uRockColor:{value:new q(s)},uCrestColor:{value:new q(r)},uRockStrength:{value:n},uFogColor:{value:De.fogColor},uCloudColor:{value:De.mistColor},uFogDensity:{value:vt},uFootMinY:{value:c},uFootMaxY:{value:u},uWaistMinY:{value:d},uWaistMaxY:{value:p},uWispOpacity:{value:b},uWispSpeed:{value:P},uLayerFade:{value:m},uBrushScale:{value:C}},vertexShader:`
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
      ${so}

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
    `})}function co(e,{side:s=At,softenAmount:r=.72,fogBoost:n=1.15,shade:c=.62,desat:u=.36,paperTint:d="#d8ceb8",opacity:p=1,circularMask:b=!1}={}){return new qe({side:s,transparent:p<.99||b,depthWrite:p>=.99&&!b,uniforms:{uMap:{value:e},uFogColor:{value:De.fogColor},uFogDensity:{value:vt},uSoftenAmount:{value:r},uFogBoost:{value:n},uShade:{value:c},uDesat:{value:u},uPaperTint:{value:new q(d)},uHover:{value:0},uOpacity:{value:p},uCircular:{value:b?1:0}},vertexShader:`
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
      ${so}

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
    `})}function nt(e,{phase:s=0,swayAmp:r=.14,softenAmount:n=.5,fogBoost:c=1.05,shade:u=.72,desat:d=.24,paperTint:p="#ded6c3"}={}){return new qe({side:Ge,uniforms:{uMap:{value:e},uTime:{value:0},uPhase:{value:s},uSwayAmp:{value:r},uFogColor:{value:De.fogColor},uFogDensity:{value:vt},uSoftenAmount:{value:n},uFogBoost:{value:c},uShade:{value:u},uDesat:{value:d},uPaperTint:{value:new q(p)},uHover:{value:0}},vertexShader:`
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

      ${so}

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
    `})}function Io(e=.46,s=.008,r=!0){return new qe({transparent:!0,depthWrite:!1,side:Ge,uniforms:{uTime:{value:0},uColor:{value:De.mistColor},uOpacity:{value:e},uSpeed:{value:s},uPeriodic:{value:r?1:0}},vertexShader:`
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
    `})}function Ss(e=null){return new qe({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new dt},uNormalMap:{value:e},uHasNormalMap:{value:e?1:0},uBoatPos:{value:[new et(0,999,0,-1),new et(0,999,0,-1),new et(0,999,0,-1)]},uDeepColor:{value:De.waterDeep},uMidColor:{value:De.waterMid},uSkyColor:{value:De.waterSkyTint},uFogColor:{value:De.fogColor}},vertexShader:`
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
      ${so}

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
    `})}function ks(){return new qe({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new be},uColor:{value:new q("#e6ecee")}},vertexShader:`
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
    `})}function jt(e){const c=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],u=c.length-1,d=[],p=[],b=[],P=[],m=[];for(let o=0;o<=268;o++){const v=230+-590*(o/268),S=ue(v),T=Pe(v);for(let z=0;z<=u;z++){const G=c[z],y=S+e*(T+G);let f;z===0?f=-1.65:z===1?f=-1.25:f=Ee(y,v),d.push(y,f,v);const k=z<=1?(f-V)/2.5:G/2.5,A=v/2.5;p.push(k,A),b.push(Math.max(0,G)),P.push(1)}}const C=u+1;for(let o=0;o<268;o++)for(let l=0;l<u;l++){const v=o*C+l,S=v+1,T=v+C,z=T+1;if(l>=2&&c[l]<=136){const G=.25*(d[v*3]+d[S*3]+d[T*3]+d[z*3]),y=.25*(d[v*3+2]+d[S*3+2]+d[T*3+2]+d[z*3+2]);if(mo(G,y,.65)||mo(d[v*3],d[v*3+2],.15)||mo(d[S*3],d[S*3+2],.15)||mo(d[T*3],d[T*3+2],.15)||mo(d[z*3],d[z*3+2],.15))continue}e>0?m.push(v,S,T,S,z,T):m.push(v,T,S,S,T,z)}const g=new to;return g.setAttribute("position",new We(d,3)),g.setAttribute("uv",new We(p,2)),g.setAttribute("aBankDist",new We(b,1)),g.setAttribute("aCreekEdge",new We(P,1)),g.setIndex(m),g.computeVertexNormals(),g}function Tt(e){const c=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],u=c.length,d=[],p=[],b=[];for(let m=0;m<=96;m++){const g=51+-83*(m/96),o=ue(g),l=Pe(g);for(let v=0;v<u;v++){const[S,T]=c[v],z=o+e*(l+S);d.push(z,T,g),p.push(v/(u-1),g/2.2)}}for(let m=0;m<96;m++){const C=51+-83*((m+.5)/96);let g=!1;for(let o=0;o<Re.length;o++){const l=Re[o];if(l.side===e&&Math.abs(C-l.z)<l.halfW+.35){g=!0;break}}if(!g)for(let o=0;o<u-1;o++){const l=m*u+o,v=l+1,S=l+u,T=S+1;e>0?b.push(l,v,S,v,T,S):b.push(l,S,v,v,S,T)}}const P=new to;return P.setAttribute("position",new We(d,3)),P.setAttribute("uv",new We(p,2)),P.setIndex(b),P.computeVertexNormals(),P}function No(e,s,r){const n=Math.sin(e*127.1+s*311.7+r*74.7)*43758.5453;return n-Math.floor(n)}function Jo(e,s,r){const n=Math.floor(e),c=Math.floor(s),u=e-n,d=s-c,p=u*u*(3-2*u),b=d*d*(3-2*d),P=No(n,c,r),m=No(n+1,c,r),C=No(n,c+1,r),g=No(n+1,c+1,r);return P+(m-P)*p+(C-P)*b+(P-m-C+g)*p*b}function Ft(e,s,r,n=4){let c=0,u=.5,d=1;for(let p=0;p<n;p++)c+=u*Jo(e*d,s*d,r+p*19.3),d*=2.04,u*=.5;return c}function rt(e,s,r,n=3){let c=0,u=.5,d=1;for(let p=0;p<n;p++){const b=Jo(e*d,s*d,r+p*23.7);c+=u*(1-Math.abs(b*2-1)),d*=2.06,u*=.5}return c}function Cs(){const e=[],s=[],r=[],n=[],c=[];let u=0;const d=(o,l,v=0)=>o>Fo(l)-v&&o<Ro(l)+v,p=(o,l,v,S,T=0,z=0,G=1,y=1)=>{const f=l[0]-o[0],k=l[2]-o[2],A=v[0]-o[0],x=v[2]-o[2],R=k*A-f*x,W=R>=0?[o,l,v,S]:[o,S,v,l],i=R>=0?[T,z,G,y]:[T,y,G,z];for(let w=0;w<4;w++){const O=W[w][0],X=W[w][1],Q=W[w][2],$=ue(Q),ae=Pe(Q),ee=Math.max(0,Math.abs(O-$)-ae);e.push(O,X,Q),s.push(ee/2.5,Q/2.5),r.push(ee),n.push(i[w])}c.push(u,u+1,u+2,u,u+2,u+3),u+=4},b=(o,l,v)=>{const S=Math.max(0,Math.min(1,(v-o)/(l-o)));return S*S*(3-2*S)},P=4.15,m=78;for(let o=0;o<Re.length;o++){const l=Re[o],v=ue(l.z),S=Pe(l.z);for(const T of[-1,1])for(let z=0;z<m;z++){const G=z/m*(l.length+2.5),y=(z+1)/m*(l.length+2.5),f=v+l.side*(S+G),k=v+l.side*(S+y),A=fo(l,G),x=fo(l,y),R=Ve(l,G)+T*(A>.08?A+.04:-.06),W=Ve(l,y)+T*(x>.08?x+.04:-.06),i=R+T*P,w=W+T*P,O=.5*(f+k),X=.5*(R+W),Q=.5*(X+.5*(i+w));let $=d(O,X,.05);if(!$){for(let le=0;le<Je.length;le++)if(io(le,f,R,.38)||io(le,k,W,.38)||io(le,O,X,.38)||io(le,O,Q,.05)){$=!0;break}}if($)continue;const ae=b(42,58,G)*(A>.08?b(.08,.45,A):0),ee=b(42,58,y)*(x>.08?b(.08,.45,x):0),te=Ee(f,R)+.008,je=Ee(k,W)+.008,ie=te*(1-ae)+.07*ae,ze=je*(1-ee)+.07*ee,Se=Ee(k,w)+.008,Me=Ee(f,i)+.008;if(p([f,ie,R],[k,ze,W],[k,Se,w],[f,Me,i],0,0,1,1),G>42&&A>.14&&x>.14){const le=R-T*Math.min(.45,A*.42),Ae=W-T*Math.min(.45,x*.42);p([f,-.22,le],[k,-.22,Ae],[k,ze,W],[f,ie,R],0,0,0,0)}}}const C=58;for(let o=0;o<Je.length;o++){const l=Je[o],v=Re[l.parentIdx],S=ue(v.z),T=Pe(v.z);for(const z of[-1,1])for(let G=0;G<C;G++){const y=l.startD+G/C*(l.endD+2.5-l.startD),f=l.startD+(G+1)/C*(l.endD+2.5-l.startD),k=S+v.side*(T+y),A=S+v.side*(T+f),x=wo(l,y),R=wo(l,f),W=bo(l,y)+z*(x>.08?x+.04:-.06),i=bo(l,f)+z*(R>.08?R+.04:-.06),w=W+z*P,O=i+z*P,X=.5*(k+A),Q=.5*(W+i),$=.5*(Q+.5*(w+O));let ae=d(X,Q,.05);if(!ae){for(let Ae=0;Ae<Re.length;Ae++)if(ro(Ae,k,W,.38)||ro(Ae,A,i,.38)||ro(Ae,X,Q,.38)||ro(Ae,X,$,.05)){ae=!0;break}}if(ae)continue;const ee=b(42,58,y)*(x>.08?b(.08,.42,x):0),te=b(42,58,f)*(R>.08?b(.08,.42,R):0),je=Ee(k,W)+.008,ie=Ee(A,i)+.008,ze=je*(1-ee)+.07*ee,Se=ie*(1-te)+.07*te,Me=Ee(A,O)+.008,le=Ee(k,w)+.008;if(p([k,ze,W],[A,Se,i],[A,Me,O],[k,le,w],0,0,1,1),y>42&&x>.14&&R>.14){const Ae=W-z*Math.min(.4,x*.42),D=i-z*Math.min(.4,R*.42);p([k,-.22,Ae],[A,-.22,D],[A,Se,i],[k,ze,W],0,0,0,0)}}}const g=new to;return g.setAttribute("position",new We(e,3)),g.setAttribute("uv",new We(s,2)),g.setAttribute("aBankDist",new We(r,1)),g.setAttribute("aCreekEdge",new We(n,1)),g.setIndex(c),g.computeVertexNormals(),g}function Ps(){const e=[],s=[],r=[];let n=0;const c=(v,S,T,z,G=0)=>{let y=[v,S,T,z];if(G!==0){const f=S[0]-v[0],k=S[1]-v[1],A=T[0]-v[0],x=T[1]-v[1];(f*x-k*A)*G<0&&(y=[v,z,T,S])}for(let f=0;f<4;f++)e.push(y[f][0],y[f][1],y[f][2]),s.push((y[f][0]+y[f][2])*.36,y[f][1]*.45);r.push(n,n+1,n+2,n,n+2,n+3),n+=4},u=(v,S,T,z)=>{const G=S[0]-v[0],y=S[2]-v[2],f=T[0]-v[0],k=T[2]-v[2],x=y*f-G*k>=0?[v,S,T,z]:[v,z,T,S];for(let R=0;R<4;R++)e.push(x[R][0],x[R][1],x[R][2]),s.push(x[R][0]*.42,x[R][2]*.42);r.push(n,n+1,n+2,n,n+2,n+3),n+=4},d=(v,S,T,z,G,y)=>{u([v,z,G],[v,z,y],[S,z,y],[S,z,G]),c([v,T,y],[S,T,y],[S,z,y],[v,z,y]),c([S,T,G],[v,T,G],[v,z,G],[S,z,G]),c([S,T,y],[S,T,G],[S,z,G],[S,z,y]),c([v,T,G],[v,T,y],[v,z,y],[v,z,G])},p=36,b=.28,P=44,m=-1.25,C=.945;for(let v=0;v<Re.length;v++){const S=Re[v],T=ue(S.z),z=Pe(S.z),G=Math.min(S.length,P);for(const w of[-1,1])for(let O=0;O<p;O++){const X=O/p*G,Q=(O+1)/p*G,$=T+S.side*(z+X),ae=T+S.side*(z+Q),ee=Ve(S,X)+w*fo(S,X),te=Ve(S,Q)+w*fo(S,Q),je=ee+w*b,ie=te+w*b,ze=.5*($+ae),Se=.5*(ee+te);let Me=!1;for(let le=0;le<Je.length;le++)if(io(le,$,ee,.32)||io(le,ae,te,.32)||io(le,ze,Se,.32)){Me=!0;break}Me||(c([$,m,ee],[ae,m,te],[ae,C,te],[$,C,ee],-w),u([$,C,ee],[ae,C,te],[ae,C,ie],[$,C,je]))}const y=T+S.side*(z+.35),f=T+S.side*(z+2.85),k=Math.min(y,f),A=Math.max(y,f),x=fo(S,1.5)+1.25,R=Ve(S,1.5),W=12,i=.96;for(let w=0;w<W;w++){const O=w/W,X=(w+1)/W,Q=R-x+O*x*2,$=R-x+X*x*2,ae=.5*(O+X),ee=Math.sin(ae*Math.PI),te=V+.04+ee*i,je=.28+(1-ee)*.22;d(k,A,te-je,te,Q,$),d(k,k+.22,te,te+.54,Q,$),d(A-.22,A,te,te+.54,Q,$)}}const g=24,o=.24;for(let v=0;v<Je.length;v++){const S=Je[v],T=Re[S.parentIdx],z=ue(T.z),G=Pe(T.z),y=Math.min(S.endD,P);if(!(y<=S.startD+1))for(const f of[-1,1])for(let k=0;k<g;k++){const A=S.startD+k/g*(y-S.startD),x=S.startD+(k+1)/g*(y-S.startD),R=z+T.side*(G+A),W=z+T.side*(G+x),i=bo(S,A)+f*wo(S,A),w=bo(S,x)+f*wo(S,x),O=i+f*o,X=w+f*o,Q=.5*(R+W),$=.5*(i+w);let ae=!1;for(let ee=0;ee<Re.length;ee++)if(ro(ee,R,i,.32)||ro(ee,W,w,.32)||ro(ee,Q,$,.32)){ae=!0;break}ae||(c([R,m,i],[W,m,w],[W,C-.015,w],[R,C-.015,i],-f),u([R,C-.015,i],[W,C-.015,w],[W,C-.015,X],[R,C-.015,O]))}}const l=new to;return l.setAttribute("position",new We(e,3)),l.setAttribute("uv",new We(s,2)),l.setIndex(r),l.computeVertexNormals(),l}function Ws(){return new qe({uniforms:{uTime:{value:0},uFogColor:{value:new q(De.mist)}},vertexShader:`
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

      ${so}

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
    `,depthWrite:!0,transparent:!1})}function it({radius:e=210,radialDepth:s=46,segsTheta:r=104,segsR:n=8,baseY:c=-2.2,centerZ:u=-35,frontPeakH:d=36,sidePeakH:p=22,backPeakH:b=24,peaks:P=[],noiseAmp:m=5.2,ridgeAmp:C=3.8,seed:g=11}){const o=[],l=[],v=[],S=new Float32Array(r+1);for(let R=0;R<=r;R++){const W=R===r?0:R/r*Math.PI*2,i=Math.cos(W),w=Math.sin(W),O=Math.pow(Math.max(0,i),1.6),X=Math.pow(Math.max(0,-i),1.4),Q=Math.pow(Math.abs(w),1.4);let $=p*Q+d*.44*O+b*.72*X+5.5;for(let ie=0;ie<P.length;ie++){const ze=P[ie];let Se=W-ze.ang;for(;Se>Math.PI;)Se-=Math.PI*2;for(;Se<-Math.PI;)Se+=Math.PI*2;const Me=Se<0?1:ze.skew||.86,le=Se*Me/ze.w;$+=ze.h*Math.exp(-le*le*.5)}const ae=Math.sin(W*3+g*1.1)*(m*.42)+Math.cos(W*5-g*.7)*(m*.3)+Math.sin(W*7+g*2.3)*(m*.18),ee=(Ft(i*3.2+g*.3,w*3.2-g*.2,g,4)-.5)*(m*1.45),te=(rt(i*6.2+1.2,w*6.2-.9,g+31,3)-.45)*(C*1.25),je=(rt(i*14-.8,w*14+1.4,g+73,2)-.48)*(C*.42);S[R]=Math.max(3.5,$+ae+ee+te+je)}for(let R=0;R<=n;R++){const W=R/n,i=(W-.5)*s,w=Math.pow(Math.sin(W*Math.PI),.76);for(let O=0;O<=r;O++){const X=O===r?0:O/r*Math.PI*2,Q=Math.cos(X),$=Math.sin(X),ae=Math.sin(X*4+g)*(s*.22)+(Jo(Q*3.2+g,$*3.2,g)-.5)*(s*.18),ee=e+i+ae,te=ee*$,je=u-ee*Q,ie=S[O],ze=(Ft(Q*5.2+W*1.4,$*5.2-W*1.1,g+53,3)-.5)*2,Se=(rt(Q*7.5+W*1.8,$*7.5,g+89,2)-.45)*(C*.85),Me=Math.max(0,ie*w+(ze*1.9+Se)*w),le=c+Me;o.push(te,le,je);const Ae=Math.max(0,Math.min(1,Me/Math.max(4,ie))),D=Math.max(0,Math.min(1,.5-ze*.52)),Y=Math.max(.52,Math.min(1,.7+Ae*.26-Math.max(0,-ze)*.16));l.push(Ae,D,Y)}}const T=r+1;for(let R=0;R<n;R++)for(let W=0;W<r;W++){const i=R*T+W,w=i+1,O=i+T,X=O+1;v.push(i,w,O,w,X,O)}const z=new to;z.setAttribute("position",new We(o,3)),z.setAttribute("color",new We(l,3)),z.setIndex(v),z.computeVertexNormals();const G=[],y=[],f=[],k=Math.max(7.5,d*.28),A=Math.max(8,Math.round(2*Math.PI*e/96));for(let R=0;R<=r;R++){const W=R===r?0:R/r*Math.PI*2,i=Math.cos(W),w=Math.sin(W),O=Math.sin(W*4+g)*(s*.22)+(Jo(i*3.2+g,w*3.2,g)-.5)*(s*.18),X=e+O,Q=X*w,$=u-X*i,ae=c+S[R],ee=R/r*A;G.push(Q,ae-k*.34,$),y.push(ee,0),G.push(Q,ae+k*.66,$),y.push(ee,1)}for(let R=0;R<r;R++){const W=R*2,i=W+1,w=W+2,O=W+3;f.push(W,w,i,i,w,O)}const x=new to;return x.setAttribute("position",new We(G,3)),x.setAttribute("uv",new We(y,2)),x.setIndex(f),x.computeVertexNormals(),{geo:z,canopyGeo:x}}function lt(e,s,r,n=-30,c=72){const u=[],d=[],p=[];for(let P=0;P<=c;P++){const m=P/c,C=m*Math.PI*2,g=Math.sin(C)*e,o=n-Math.cos(C)*e;u.push(g,s,o),d.push(m,0),u.push(g,r,o),d.push(m,1)}for(let P=0;P<c;P++){const m=P*2,C=m+1,g=m+2,o=m+3;p.push(m,g,C,C,g,o)}const b=new to;return b.setAttribute("position",new We(u,3)),b.setAttribute("uv",new We(d,2)),b.setIndex(p),b}function js({position:e=[-64,17.5,-235]}){const s=B.useMemo(()=>{const u=uo({baseColor:"#8c9394",wetnessStrength:.12,aoStrength:.35,aoFloor:.72}),d=uo({baseColor:"#3c4547",wetnessStrength:.12,aoStrength:.35,aoFloor:.68});return{body:u,eave:d}},[]);B.useEffect(()=>()=>{s.body.dispose(),s.eave.dispose()},[s]);const r=[{y:0,rWall:2.35,hWall:3.1,rEave:3.55,hEave:1.05},{y:3.6,rWall:2.02,hWall:2.7,rEave:3.12,hEave:.96},{y:6.7,rWall:1.72,hWall:2.4,rEave:2.7,hEave:.88},{y:9.5,rWall:1.44,hWall:2.1,rEave:2.32,hEave:.82},{y:12,rWall:1.18,hWall:1.8,rEave:1.98,hEave:.76}],n=u=>{if(!u.attributes.color){const d=new Float32Array(u.attributes.position.count*3).fill(1);u.setAttribute("color",new pt(d,3))}return u},c=B.useMemo(()=>{const u=[];for(const p of r){const b=n(new Xe(p.rWall*.94,p.rWall,p.hWall,8));b.translate(0,p.y+p.hWall*.5,0),u.push({geo:b,mat:s.body});const P=n(new So(p.rEave,p.hEave,8));P.translate(0,p.y+p.hWall+p.hEave*.36,0),u.push({geo:P,mat:s.eave})}const d=n(new So(.24,3.4,6));return d.translate(0,15.8,0),u.push({geo:d,mat:s.eave}),u},[s]);return B.useEffect(()=>()=>{c.forEach(u=>u.geo.dispose())},[c]),a.jsx("group",{position:e,name:"DistantSuzhouPagoda",children:c.map((u,d)=>a.jsx("mesh",{geometry:u.geo,material:u.mat,castShadow:!1,receiveShadow:!1},d))})}function Ts(){const e=[],s=[],r=[],n=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let c=0;for(let d=0;d<n.length;d++){const p=n[d],b=Math.cos(p.ang),P=Math.sin(p.ang),m=-P,C=b,g=p.w*.5,o=p.h*.52,l=p.lean*.38;e.push(p.ox-m*g,0,p.oz-C*g,p.ox+m*g,0,p.oz+C*g,p.ox+b*l-m*g*.65,o,p.oz+P*l-C*g*.65,p.ox+b*l+m*g*.65,o,p.oz+P*l+C*g*.65,p.ox+b*p.lean,p.h,p.oz+P*p.lean),s.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),r.push(c+0,c+1,c+2,c+1,c+3,c+2,c+2,c+3,c+4),c+=5}const u=new to;return u.setAttribute("position",new We(e,3)),u.setAttribute("color",new We(s,3)),u.setIndex(r),u.computeVertexNormals(),u}function Fs(){return new qe({side:Ge,uniforms:{uTime:{value:0},uRootColor:{value:new q("#1c261c")},uTipColor:{value:new q("#3c4d39")},uDryTipColor:{value:new q("#515c45")},uFogColor:{value:De.fogColor}},vertexShader:`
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

      ${so}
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
    `})}function Rs(e,s){const r=e==="low",n=Ts(),c=[];let u=20261221;const d=()=>{u=u+1831565813|0;let o=Math.imul(u^u>>>15,1|u);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},p=r?130:280;for(let o=0;o<p;o++){const l=o%2===0?-1:1,S=d()<.68?48+d()*16.5:64.5+d()*14,T=.75+Math.pow(d(),.85)*24.5;if(S<51.5&&T>2.2&&T<19.5&&d()<.62)continue;const z=ue(S),G=Pe(S),y=z+l*(G+T),f=.85+d()*.95;c.push({x:y,y:V-.02,z:S,rotY:d()*Math.PI*2,sx:f,sy:f*(.85+d()*.55),sz:f,seed:d()})}const b=r?65:150;for(let o=0;o<b;o++){const l=o%2===0?-1:1,v=54-d()*145,S=46+d()*12,T=ue(v),z=Pe(v),G=T+l*(z+S),y=1.05+d()*1.1;c.push({x:G,y:Ee(G,v)-.02,z:v,rotY:d()*Math.PI*2,sx:y,sy:y*(.9+d()*.55),sz:y,seed:d()})}const P=r?120:340;for(let o=0;o<P;o++){const l=o%2===0?-1:1,v=95-d()*255,S=60+Math.pow(d(),.82)*88,T=ue(v),z=Pe(v),G=T+l*(z+S),y=1.65+d()*1.85;c.push({x:G,y:Ee(G,v)-.04,z:v,rotY:d()*Math.PI*2,sx:y*1.25,sy:y*(.75+d()*.55),sz:y*1.25,seed:d()})}const m=new Float32Array(c.length);for(let o=0;o<c.length;o++)m[o]=c[o].seed;n.setAttribute("aSeed",new To(m,1));const C=new Ke(n,s,c.length);C.frustumCulled=!1,C.castShadow=!1,C.receiveShadow=!1;const g=new po;for(let o=0;o<c.length;o++){const l=c[o];g.position.set(l.x,l.y,l.z),g.rotation.set(0,l.rotY,0),g.scale.set(l.sx,l.sy,l.sz),g.updateMatrix(),C.setMatrixAt(o,g.matrix)}return C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere(),{mesh:C,geo:n}}function As({quality:e}){const{gl:s,scene:r}=Ko(),n=jo({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});B.useMemo(()=>{n.skyMap.colorSpace=Fe,n.skyMap.mapping=ts,n.skyMap.wrapS=Ne,n.skyMap.wrapT=Ct,n.skyMap.needsUpdate=!0,n.canopyBand.colorSpace=Fe,n.canopyBand.wrapS=Ne,n.canopyBand.wrapT=Ct,n.canopyBand.needsUpdate=!0,[n.riceMap,n.pondMap].forEach(o=>{o.colorSpace=Fe,o.wrapS=Ne,o.wrapT=Ne,o.anisotropy=4,o.needsUpdate=!0}),n.pondMask.colorSpace=_t,n.pondMask.wrapS=Ne,n.pondMask.wrapT=Ne,n.pondMask.anisotropy=4,n.pondMask.needsUpdate=!0},[n]),B.useEffect(()=>{if(!s||!r||!n.skyMap)return;const o=new ss(s);o.compileEquirectangularShader();const l=o.fromEquirectangular(n.skyMap),v=r.environment;return r.environment=l.texture,r.environmentIntensity=1.18,o.dispose(),()=>{r.environment===l.texture&&(r.environment=v||null),l.dispose()}},[s,r,n.skyMap]);const c=B.useMemo(()=>Ms(n.skyMap),[n.skyMap]);B.useEffect(()=>()=>c.dispose(),[c]);const u=B.useMemo(()=>Fs(),[]),d=B.useMemo(()=>Rs(e,u),[e,u]),p=B.useMemo(()=>({west:jt(-1),east:jt(1),curbWest:Tt(-1),curbEast:Tt(1),sideGroundCollar:Cs(),sideQuaysAndBridges:Ps()}),[]),b=B.useMemo(()=>{[n.street,n.cobble,n.grass,n.map,n.normalMap,n.roughnessMap].forEach(l=>{l.wrapS=Ne,l.wrapT=Ne,l.anisotropy=4,l.needsUpdate=!0}),n.street.colorSpace=Fe,n.cobble.colorSpace=Fe,n.grass.colorSpace=Fe,n.map.colorSpace=Fe;const o=new as({map:n.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:Ge});return o.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",o.onBeforeCompile=l=>{l.uniforms.uRoadFogColor={value:De.fogColor},l.uniforms.uCobbleMap={value:n.cobble},l.uniforms.uGrassMap={value:n.grass},l.uniforms.uRiceMap={value:n.riceMap},l.uniforms.uPondMap={value:n.pondMap},l.uniforms.uPondMask={value:n.pondMask},l.vertexShader=l.vertexShader.replace("#include <common>",`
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
          `),l.fragmentShader=l.fragmentShader.replace("#include <common>",`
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
          ${so}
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
          `)},o.needsUpdate=!0,o},[n]),P=B.useMemo(()=>{const o=new Ce({color:"#adb3ad",map:n.map,normalMap:n.normalMap,normalScale:new Ye(1,1),roughnessMap:n.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Ge});return o.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),l.fragmentShader=l.fragmentShader.replace("#include <common>",`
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
          `)},o.needsUpdate=!0,o},[n]),m=B.useMemo(()=>{const o=it({radius:248,radialDepth:76,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),l=it({radius:332,radialDepth:92,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),v=it({radius:425,radialDepth:108,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),S=at({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),T=at({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),z=at({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:o.geo,canopyGeo:null,mat:S,canopyMat:null,pos:[0,0,0]},{geo:l.geo,canopyGeo:null,mat:T,canopyMat:null,pos:[0,0,0]},{geo:v.geo,canopyGeo:null,mat:z,canopyMat:null,pos:[0,0,0]}]},[n.canopyBand]),C=B.useMemo(()=>Ws(),[]);B.useEffect(()=>()=>{C.dispose(),p.sideGroundCollar.dispose(),p.sideQuaysAndBridges.dispose()},[C,p]);const g=B.useMemo(()=>{const o={geo:lt(148,.5,18,-28,64),mat:Io(.04,.005,!0)},l={geo:lt(274,1.5,29,-30,72),mat:Io(.22,.0055,!0)},v={geo:lt(358,3,40,-30,72),mat:Io(.26,-.0045,!0)},S={geo:new ft(110,22),mat:Io(.58,.009,!1),pos:[0,9.5,-142]};return[o,l,v,S]},[]);return B.useEffect(()=>()=>{g.forEach(o=>{o.geo.dispose(),o.mat.dispose()})},[g]),ko(o=>{const l=o.clock.elapsedTime;c.uniforms.uTime.value=l,u.uniforms.uTime.value=l,C.uniforms.uTime.value=l;for(let v=0;v<m.length;v++)m[v].mat.uniforms.uTime.value=l;for(let v=0;v<g.length;v++)g[v].mat.uniforms.uTime.value=l}),a.jsxs("group",{name:"TaihuHillsAndSky",children:[a.jsx("mesh",{material:c,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:o=>o.layers.enable(1),children:a.jsx("sphereGeometry",{args:[90,32,20]})}),a.jsx("mesh",{geometry:p.west,material:b,castShadow:!1,receiveShadow:!1,onUpdate:o=>o.layers.enable(1)}),a.jsx("mesh",{geometry:p.east,material:b,castShadow:!1,receiveShadow:!1,onUpdate:o=>o.layers.enable(1)}),a.jsx("mesh",{geometry:p.curbWest,material:P,castShadow:!1,receiveShadow:!1,onUpdate:o=>o.layers.enable(1)}),a.jsx("mesh",{geometry:p.curbEast,material:P,castShadow:!1,receiveShadow:!1,onUpdate:o=>o.layers.enable(1)}),a.jsx("mesh",{geometry:p.sideGroundCollar,material:b,castShadow:!1,receiveShadow:!1,onUpdate:o=>o.layers.enable(1)}),a.jsx("mesh",{geometry:p.sideQuaysAndBridges,material:P,castShadow:!1,receiveShadow:!1,onUpdate:o=>o.layers.enable(1)}),a.jsx("primitive",{object:d.mesh}),m.map((o,l)=>a.jsxs("group",{position:o.pos,children:[a.jsx("mesh",{geometry:o.geo,material:o.mat,castShadow:!1,receiveShadow:!1,onUpdate:v=>v.layers.enable(1)}),o.canopyGeo&&o.canopyMat&&a.jsx("mesh",{geometry:o.canopyGeo,material:o.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:v=>v.layers.enable(1)})]},l)),g.map((o,l)=>a.jsx("mesh",{geometry:o.geo,material:o.mat,position:o.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},l)),a.jsx(js,{position:[-64,17.5,-235]})]})}const de="assets/draco/";function ut(e){let s=null;return e.traverse(r=>{!s&&r.isMesh&&r.geometry&&(s={geometry:r.geometry,material:r.material})}),s}function _s(e){let s=e>>>0;return function(){s|=0,s=s+1831565813|0;let r=Math.imul(s^s>>>15,1|s);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function Gs(e=1,s=1,r=2,n=!1){const c=[],u=[],d=[];let P=0;for(let C=0;C<r;C++){const g=C/r*Math.PI+(C===1?.14:0),o=Math.cos(g),l=Math.sin(g);for(let S=0;S<=4;S++){const T=S/4,z=T*s;for(let G=0;G<=4;G++){const y=G/4,f=(y-.5)*e,k=Math.sin(y*Math.PI)*.12*e+Math.sin(T*Math.PI)*.06*s,A=f*o-k*l,x=f*l+k*o;c.push(A,z,x),u.push(y,T)}}const v=5;for(let S=0;S<4;S++)for(let T=0;T<4;T++){const z=P+S*v+T,G=z+1,y=z+v,f=y+1;d.push(z,G,y,G,f,y)}P+=5*5}if(n){const g=[{baseY:s*.48,domeH:s*.24,span:e*1.02,rot:0},{baseY:s*.66,domeH:s*.22,span:e*.86,rot:.78}];for(const o of g){const l=Math.cos(o.rot),v=Math.sin(o.rot);for(let T=0;T<=4;T++){const z=T/4;for(let G=0;G<=4;G++){const y=G/4,f=(y-.5)*o.span,k=(z-.5)*o.span,A=f*l-k*v,x=f*v+k*l,R=Math.min(1,Math.hypot(y-.5,z-.5)*1.45),W=o.baseY+Math.cos(R*Math.PI*.5)*o.domeH;c.push(A,W,x),u.push(.08+y*.84,.34+z*.6)}}const S=5;for(let T=0;T<4;T++)for(let z=0;z<4;z++){const G=P+T*S+z,y=G+1,f=G+S,k=f+1;d.push(G,f,y,y,f,k)}P+=5*5}}const m=new to;return m.setAttribute("position",new We(c,3)),m.setAttribute("uv",new We(u,2)),m.setIndex(d),m}function Te(e,s=.52,r=1){const n=e.attributes.position;e.computeBoundingBox();const c=e.boundingBox.min.y,u=Math.max(c+1e-4,e.boundingBox.max.y),d=new Float32Array(n.count*3);for(let p=0;p<n.count;p++){const b=(n.getY(p)-c)/(u-c),P=s+(r-s)*Math.pow(Math.max(0,Math.min(1,b)),.7);d[p*3]=P,d[p*3+1]=P,d[p*3+2]=P}return e.setAttribute("color",new pt(d,3)),e}const Rt=[new q("#e8e6de"),new q("#dbd8ce"),new q("#cfd2cc"),new q("#e2ddd1"),new q("#c8cbc5"),new q("#d6d1c6"),new q("#e4e2da"),new q("#d1d3cd"),new q("#cac7bd")];let Eo=null;function Bs(){if(Eo)return Eo;const e=document.createElement("canvas");e.width=128,e.height=128;const s=e.getContext("2d"),r=s.createRadialGradient(64,64,16,64,64,62);r.addColorStop(0,"rgba(28, 34, 32, 0.54)"),r.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),r.addColorStop(1,"rgba(28, 34, 32, 0.0)"),s.fillStyle=r,s.fillRect(0,0,128,128);const n=new mt(e);return n.colorSpace=Fe,Eo=new Bt({map:n,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Eo}function Ze({gltfScene:e,placements:s,cacheKey:r,waterDamp:n=.24,brightness:c=1.12,sinkOffset:u=.05,addFoundationPlinth:d=!1,addContactShadow:p=!1,plinthMat:b=null,bluestoneMap:P=null,floorBlendMaxY:m=-1,overrideMaterial:C=null}){const g=B.useMemo(()=>{const o=ut(e);if(!o||!s.length)return null;o.geometry.boundingBox||o.geometry.computeBoundingBox(),o.geometry.boundingSphere||o.geometry.computeBoundingSphere();const l=o.geometry.boundingBox,v=l?l.min.y:0,S=l?l.max.x-l.min.x:10,T=l?l.max.y-l.min.y:8,z=l?l.max.z-l.min.z:10,G=o.geometry.boundingSphere?o.geometry.boundingSphere.radius:Math.hypot(S,T,z)*.5,y=qo(C||o.material,{fogStart:66,fogEnd:305,waterDamp:n,brightness:c,bluestoneMap:P,floorBlendMaxY:m,cacheKey:r}),f=Array.from({length:12},(i,w)=>({list:[],reflect:w<2}));for(let i=0;i<s.length;i++){const w=s[i],O=(w.side!==void 0?w.side>0:w.x>=0)?1:0,X=w.z>=10?0:w.z>=-50?2:4,Q=w.tier!==void 0&&w.tier>=2?6:0;f[Q+X+O].list.push({p:w,origIdx:i})}const k=[],A=[y],x=p?new ft(1,1):null;x&&(x.rotateX(-Math.PI*.5),A.push(x));const R=d&&b?new Qe(1,1,1):null;R&&A.push(R);const W=new po;for(let i=0;i<f.length;i++){const w=f[i];if(!w.list.length)continue;const O=new Ke(o.geometry,y,w.list.length);O.castShadow=!1,O.receiveShadow=!1,w.reflect&&O.layers.enable(1);const X=x?new Ke(x,Bs(),w.list.length):null;X&&(X.castShadow=!1,X.receiveShadow=!1,X.renderOrder=2);const Q=R?new Ke(R,b,w.list.length):null;Q&&(Q.castShadow=!1,Q.receiveShadow=!1,w.reflect&&Q.layers.enable(1));let $=1/0,ae=-1/0,ee=1/0,te=-1/0,je=1/0,ie=-1/0,ze=1;for(let D=0;D<w.list.length;D++){const{p:Y,origIdx:Be}=w.list[D],ge=Y.y!==void 0?Y.y:V,fe=ge-v*Y.sy-u;W.position.set(Y.x,fe,Y.z),W.rotation.set(0,Y.rotY,0),W.scale.set(Y.sx,Y.sy,Y.sz),W.updateMatrix(),O.setMatrixAt(D,W.matrix),O.setColorAt(D,Rt[Be%Rt.length]);const ao=Math.max(Y.sx,Y.sy,Y.sz);if(ao>ze&&(ze=ao),Y.x<$&&($=Y.x),Y.x>ae&&(ae=Y.x),fe<ee&&(ee=fe),fe+T*Y.sy>te&&(te=fe+T*Y.sy),Y.z<je&&(je=Y.z),Y.z>ie&&(ie=Y.z),X){const pe=Math.max(V,ge);W.position.set(Y.x,pe+.014,Y.z),W.rotation.set(0,Y.rotY,0),W.scale.set(S*Y.sx*1.16,1,z*Y.sz*1.16),W.updateMatrix(),X.setMatrixAt(D,W.matrix)}Q&&(W.position.set(Y.x,ge-.725+.03,Y.z),W.rotation.set(0,Y.rotY,0),W.scale.set(S*Y.sx*1.05,1.45,z*Y.sz*1.05),W.updateMatrix(),Q.setMatrixAt(D,W.matrix))}O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0);const Se=.5*($+ae),Me=.5*(ee+te),le=.5*(je+ie),Ae=Math.hypot(ae-Se,te-Me,ie-le)+G*ze+2;O.boundingSphere=new ns(new be(Se,Me,le),Ae),O.frustumCulled=!0,Q&&(Q.instanceMatrix.needsUpdate=!0,Q.boundingSphere=O.boundingSphere.clone(),Q.frustumCulled=!0,k.push(Q),A.push(Q)),X&&(X.instanceMatrix.needsUpdate=!0,X.boundingSphere=O.boundingSphere.clone(),X.frustumCulled=!0,k.push(X),A.push(X)),k.push(O),A.push(O)}return{meshes:k,disposables:A}},[e,s,r,n,c,u,d,p,b,P,m,C]);return B.useEffect(()=>()=>{g&&g.disposables.forEach(o=>o.dispose())},[g]),g?a.jsx(a.Fragment,{children:g.meshes.map((o,l)=>a.jsx("primitive",{object:o},l))}):null}function Ds({propsData:e,stoneMat:s,clayMat:r,wallMat:n,tileMat:c,timberMat:u,glowMat:d}){const p=B.useMemo(()=>{const b=[],P=[],m=new po,C=(y,f,k,A={})=>{if(!k||!k.length)return y.dispose(),null;if(!A.skipSeed){const R=new Float32Array(k.length);for(let W=0;W<k.length;W++)R[W]=W*.381966%1;y.setAttribute("aInstanceSeed",new To(R,1))}const x=new Ke(y,f,k.length);x.frustumCulled=!1,A.reflect&&x.layers.enable(1);for(let R=0;R<k.length;R++){const W=k[R];m.position.set(W.x,W.y,W.z),m.rotation.set(0,W.rotY||0,0);const i=W.scale||1;m.scale.set(W.sx||i,W.sy||i,W.sz||i),m.updateMatrix(),x.setMatrixAt(R,m.matrix),A.colors&&A.colors.length&&x.setColorAt(R,A.colors[R%A.colors.length])}return x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),b.push(y,x),P.push(x),x},g=Te(new Xe(.11,.14,.74,8),.55,1);g.translate(0,.35,0),C(g,s,e.bollards);const o=Te(new Qe(1.65,.13,.44),.75,1);o.translate(0,.44,0),C(o,s,e.benches);const l=Te(new Qe(1.18,.38,.32),.45,.85);l.translate(0,.19,0),C(l,s,e.benches);const v=[new Ye(0,0),new Ye(.24,0),new Ye(.36,.24),new Ye(.38,.46),new Ye(.31,.62),new Ye(.34,.67),new Ye(.27,.67),new Ye(.25,.56)],S=Te(new rs(v,12),.48,.96);C(S,r,e.jars);const T=Te(new Xe(.13,.21,1.12,6),.52,.95);T.translate(0,.56,0),C(T,s,e.lanterns);const z=Te(new So(.36,.26,6),.65,1);z.translate(0,1.48,0),C(z,s,e.lanterns);const G=new Xe(.16,.14,.3,6);if(G.translate(0,1.24,0),C(G,d,e.lanterns,{reflect:!0}),e.lanterns&&e.lanterns.length){const y=new ht({map:xt(),color:"#ffad50",transparent:!0,opacity:.62,blending:gt,depthWrite:!1,fog:!0});b.push(y);for(const f of e.lanterns){const k=f.scale||1,A=new Gt(y);A.position.set(f.x,f.y+1.24*k,f.z),A.scale.set(1.08*k,1.08*k,1),A.layers.enable(1),A.raycast=()=>null,P.push(A)}}if(e.wells&&e.wells.length){const y=Te(new Qe(2.3,.14,2.3),.52,.92);y.translate(0,.07,0),C(y,s,e.wells);const f=Te(new Xe(.68,.76,.74,8),.48,.96);f.translate(0,.46,0),C(f,s,e.wells);const k=Te(new is(.6,.1,6,8),.62,1);k.rotateX(Math.PI*.5),k.translate(0,.83,0),C(k,s,e.wells);const A=new ls(.52,8);A.rotateX(-Math.PI*.5),A.translate(0,.76,0);const x=new Ce({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});b.push(x),C(A,x,e.wells)}if(e.rockeries&&e.rockeries.length){const y=Te(new Lo(1.45,1),.45,.88);y.scale(1.25,.52,1.08),y.translate(0,.48,0),C(y,s,e.rockeries);const f=Te(new Lo(.92,1),.56,1);f.scale(.86,1.55,.72),f.rotateY(.45),f.translate(-.18,1.65,.08),C(f,s,e.rockeries);const k=Te(new Lo(.72,1),.52,.96);k.scale(.95,1.15,.82),k.rotateZ(-.22),k.translate(.68,1.15,-.24),C(k,s,e.rockeries)}if(e.wallPiers&&e.wallPiers.length&&n&&c){const y=Te(new Qe(.56,2.48,.56),.54,1);y.translate(0,1.24,0),C(y,n,e.wallPiers,{reflect:!0});const f=Te(new So(.52,.28,4),.62,1);f.rotateY(Math.PI*.25),f.translate(0,2.6,0),C(f,c,e.wallPiers,{reflect:!0})}if(e.flowerbeds&&e.flowerbeds.length){const y=new Ce({color:"#303628",roughness:.96,metalness:0,fog:!0});b.push(y);const f=Te(new Qe(2.35,.44,1.22),.52,.96);f.translate(0,.22,0),C(f,s,e.flowerbeds);const k=new Qe(2.05,.46,.92);k.translate(0,.23,0),C(k,y,e.flowerbeds,{skipSeed:!0})}if(e.teaSets&&e.teaSets.length){const y=Te(new Xe(.58,.56,.11,12),.72,1);y.translate(0,.72,0),C(y,s,e.teaSets);const f=Te(new Xe(.18,.26,.68,8),.45,.88);f.translate(0,.34,0),C(f,s,e.teaSets);const k=[];for(const x of e.teaSets){const R=.86*(x.scale||1);for(let W=0;W<4;W++){const i=(x.rotY||0)+W*Math.PI*.5+.35;k.push({x:x.x+Math.cos(i)*R,y:x.y,z:x.z+Math.sin(i)*R,scale:x.scale||1})}}const A=Te(new Xe(.21,.19,.42,10),.55,.96);A.translate(0,.21,0),C(A,s,k)}if(e.canopies&&e.canopies.length&&u){const y=[];for(const R of e.canopies){const W=R.scale||1,i=Math.cos(R.rotY||0),w=Math.sin(R.rotY||0);for(const[O,X]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])y.push({x:R.x+(O*i+X*w)*W,y:R.y,z:R.z+(-O*w+X*i)*W,scale:W})}const f=Te(new Xe(.048,.058,2.38,6),.48,.92);f.translate(0,1.19,0),C(f,u,y);const k=new Ce({color:"#ffffff",roughness:.9,metalness:0,side:Ge,fog:!0});b.push(k);const A=[new q("#d0c9b6"),new q("#526675"),new q("#c5beaa"),new q("#6b6254")],x=new So(2.15,.52,4);x.rotateY(Math.PI*.25),x.scale(1.12,1,.96),x.translate(0,2.52,0),C(x,k,e.canopies,{skipSeed:!0,colors:A,reflect:!0})}if(e.planters&&e.planters.length){const y=Te(new Xe(.32,.22,.42,10),.48,.95);y.translate(0,.21,0),C(y,r,e.planters);const f=new Ce({color:"#4e7037",roughness:.92,metalness:0,fog:!0});b.push(f);const k=new Lo(.34,1);k.scale(1.05,.85,1.05),k.translate(0,.58,0),C(k,f,e.planters,{skipSeed:!0,colors:[new q("#567a3d"),new q("#456531"),new q("#648646")]})}if(e.crates&&e.crates.length&&u){const y=Te(new Qe(.76,.52,.56),.46,.92);y.translate(0,.26,0),C(y,u,e.crates)}return{meshes:P,disposables:b}},[e,s,r,n,c,u,d]);return B.useEffect(()=>()=>{p.disposables.forEach(b=>b.dispose())},[p]),a.jsx(a.Fragment,{children:p.meshes.map((b,P)=>a.jsx("primitive",{object:b},P))})}function Uo({placements:e,material:s,width:r,height:n,crossCount:c=2,reflect:u=!1,addCanopyCap:d=!1}){const p=B.useMemo(()=>{if(!e.length)return null;const b=Gs(r,n,c,d),P=new Float32Array(e.length);for(let g=0;g<e.length;g++)P[g]=e[g].seed??g*.6180339%1;b.setAttribute("aInstanceSeed",new To(P,1));const m=new Ke(b,s,e.length);m.frustumCulled=!1,m.castShadow=!1,m.receiveShadow=!1,u&&m.layers.enable(1);const C=new po;for(let g=0;g<e.length;g++){const o=e[g];C.position.set(o.x,o.y,o.z),C.rotation.set(o.tiltX||0,o.rotY,o.tiltZ||0),C.scale.set(o.sx,o.sy,o.sz),C.updateMatrix(),m.setMatrixAt(g,C.matrix)}return m.instanceMatrix.needsUpdate=!0,m.computeBoundingSphere(),{mesh:m,geo:b}},[e,s,r,n,c,d]);return B.useEffect(()=>()=>{p&&(p.mesh.dispose(),p.geo.dispose())},[p]),p?a.jsx("primitive",{object:p.mesh}):null}function Hs({gltfScene:e,placements:s,albedoMap:r,normalMap:n}){const c=B.useMemo(()=>{if(!s||!s.length||!e)return null;const u=[];if(e.traverse(g=>{g.isMesh&&g.geometry&&u.push(g.geometry)}),!u.length)return null;const d=new Ce({color:"#a8a497",map:r,normalMap:n,normalScale:new Ye(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),p=u.map(()=>[]);for(let g=0;g<s.length;g++){const o=s[g];p[(o.variant||0)%u.length].push(o)}const b=[],P=[d],m=new po,C=[new q("#b4b0a2"),new q("#9e9b8f"),new q("#aca696"),new q("#919288")];for(let g=0;g<p.length;g++){const o=p[g];if(!o.length)continue;const l=new Ke(u[g],d,o.length);l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=!1,l.layers.enable(1);for(let v=0;v<o.length;v++){const S=o[v];m.position.set(S.x,S.y,S.z),m.rotation.set(S.rx||0,S.rotY||0,S.rz||0),m.scale.set(S.sx,S.sy,S.sz),m.updateMatrix(),l.setMatrixAt(v,m.matrix),l.setColorAt(v,C[(v+g)%C.length])}l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),b.push(l),P.push(l)}return{meshes:b,disposables:P}},[e,s,r,n]);return B.useEffect(()=>()=>{c&&c.disposables.forEach(u=>u.dispose())},[c]),c?a.jsx(a.Fragment,{children:c.meshes.map((u,d)=>a.jsx("primitive",{object:u},d))}):null}function Ys({placements:e}){const s=B.useMemo(()=>{if(!e||!e.length)return null;const r=new Xe(.028,.044,1,5);r.translate(0,.5,0);const n=new Ce({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),c=new Ke(r,n,e.length);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.layers.enable(1);const u=new po,d=[new q("#698842"),new q("#567437"),new q("#79964e"),new q("#4f6c35")];for(let p=0;p<e.length;p++){const b=e[p];u.position.set(b.x,b.y,b.z),u.rotation.set(b.tiltX||0,b.rotY||0,b.tiltZ||0),u.scale.set(b.thick||1,b.h,b.thick||1),u.updateMatrix(),c.setMatrixAt(p,u.matrix),c.setColorAt(p,d[p%d.length])}return c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),{mesh:c,geo:r,mat:n}},[e]);return B.useEffect(()=>()=>{s&&(s.mesh.dispose(),s.geo.dispose(),s.mat.dispose())},[s]),s?a.jsx("primitive",{object:s.mesh}):null}function Ls({posts:e,spans:s,stoneMat:r}){const n=B.useMemo(()=>{if((!e||!e.length)&&(!s||!s.length))return null;const c=[],u=[],d=new po;if(e.length){const p=new Qe(.18,.78,.18);p.translate(0,.39,0);const b=new Ke(p,r,e.length);b.castShadow=!1,b.receiveShadow=!1,b.frustumCulled=!1,b.layers.enable(1);for(let P=0;P<e.length;P++){const m=e[P];d.position.set(m.x,m.y,m.z),d.rotation.set(0,m.rotY,0),d.scale.set(1,1,1),d.updateMatrix(),b.setMatrixAt(P,d.matrix)}b.instanceMatrix.needsUpdate=!0,c.push(b),u.push(p,b)}if(s.length){const p=new Qe(.14,.13,1),b=new Qe(.22,.16,1),P=new Ke(p,r,s.length),m=new Ke(b,r,s.length);P.castShadow=!1,P.receiveShadow=!1,P.frustumCulled=!1,P.layers.enable(1),m.castShadow=!1,m.receiveShadow=!1,m.frustumCulled=!1,m.layers.enable(1);for(let C=0;C<s.length;C++){const g=s[C];d.position.set(g.x,g.y+.64,g.z),d.rotation.set(0,g.rotY,0),d.scale.set(1,1,g.len),d.updateMatrix(),P.setMatrixAt(C,d.matrix),d.position.set(g.x,g.y+.08,g.z),d.rotation.set(0,g.rotY,0),d.scale.set(1,1,g.len),d.updateMatrix(),m.setMatrixAt(C,d.matrix)}P.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,c.push(P,m),u.push(p,b,P,m)}return{meshes:c,disposables:u}},[e,s,r]);return B.useEffect(()=>()=>{n&&n.disposables.forEach(c=>c.dispose())},[n]),n?a.jsx(a.Fragment,{children:n.meshes.map((c,u)=>a.jsx("primitive",{object:c},u))}):null}function Is({boatMesh:e,count:s=3}){const r=B.useRef(null),n=e?e.minY:0,c=B.useMemo(()=>{const g=(S,T)=>{const z=ue(S),G=Math.exp(-Math.pow((S-15)/6.2,2)),y=Math.exp(-Math.pow((S+14.5)/6.2,2)),f=Math.max(G,y),k=T*1.95*(1-f);return new be(z+k,0,S)},o=[];for(let S=66;S>=-24;S-=6)o.push(g(S,1));const l=ue(-30);o.push(new be(l+2.6,0,-28.6)),o.push(new be(l+2.1,0,-32.2)),o.push(new be(l+0,0,-33.4)),o.push(new be(l-2.1,0,-32.2)),o.push(new be(l-2.6,0,-28.6));for(let S=-24;S<=66;S+=6)o.push(g(S,-1));const v=ue(71);return o.push(new be(v-2.5,0,69.8)),o.push(new be(v-2,0,73.4)),o.push(new be(v+0,0,74.6)),o.push(new be(v+2,0,73.4)),o.push(new be(v+2.5,0,69.8)),new ct(o,!0,"centripetal",.5)},[]),u=B.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,s),[s]),d=B.useRef(null);(!d.current||d.current.length!==u.length)&&(d.current=u.map(g=>g.phase%1));const p=B.useMemo(()=>{if(!e||!u.length)return null;const g=new Ke(e.geometry,e.material,u.length);return g.frustumCulled=!1,g.layers.enable(1),g},[e,u]),b=B.useMemo(()=>{if(!e||!u.length)return null;const g=new Xe(.085,.075,.19,6),o=new So(.11,.07,6),l=new Ce({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),v=new Ce({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),S=new ht({map:xt(),color:"#ffae4e",transparent:!0,opacity:.74,blending:gt,depthWrite:!1,fog:!0});return{groups:u.map(()=>{const z=new cs,G=new Pt(g,l);G.layers.enable(1),G.raycast=()=>null;const y=new Pt(o,v);y.position.y=.125,y.layers.enable(1),y.raycast=()=>null;const f=new Gt(S);return f.scale.set(1.12,1.12,1),f.layers.enable(1),f.raycast=()=>null,z.add(G,y,f),z}),disposables:[g,o,l,v,S]}},[e,u]);B.useEffect(()=>(r.current=p,()=>{p&&p.dispose()}),[p]),B.useEffect(()=>()=>{b&&b.disposables.forEach(g=>g.dispose())},[b]);const P=B.useMemo(()=>new po,[]),m=B.useMemo(()=>[new be,new be,new be],[]),C=B.useMemo(()=>[new be,new be,new be],[]);return ko((g,o)=>{if(!r.current||!u.length)return;const l=Math.min(o,.05),v=g.clock.elapsedTime,S=.0036,T=d.current,z=u.length;for(let y=0;y<z;y++)c.getPointAt(T[y],m[y]),c.getTangentAt(T[y],C[y]);const G=y=>y>8.5&&y<21.5?1:y>-21&&y<-8?2:0;for(let y=0;y<z;y++){const f=m[y].z,k=C[y].z;let A=1;if(G(f)===0){const R=f>=21.5&&f<25.5&&k<0||f<=8.5&&f>4.5&&k>0,W=f>=-8&&f<-4&&k<0||f<=-21&&f>-25&&k>0;for(let i=0;i<z;i++){if(y===i)continue;const w=G(m[i].z);if(R&&w===1||W&&w===2){A=.04;break}}}T[y]=(T[y]+l*S*A)%1,c.getPointAt(T[y],m[y]),c.getTangentAt(T[y],C[y])}for(let y=0;y<z;y++)for(let f=y+1;f<z;f++){const k=m[y].z-m[f].z,A=m[y].x-m[f].x;if(Math.abs(k)<6.4&&Math.abs(A)<2.65){const x=(2.65-Math.abs(A))*.52*(A>=0?1:-1);m[y].x+=x,m[f].x-=x}}for(let y=0;y<z;y++){const f=u[y],k=m[y],A=C[y],x=Math.hypot(A.x,A.z)||1,R=A.x/x,W=A.z/x,i=Math.atan2(-A.z,A.x),w=-n*f.scale+.02+Math.sin(v*1.25+f.swayPh)*.018;P.position.set(k.x,w,k.z),P.rotation.set(Math.sin(v*.95+f.swayPh)*.012,i,Math.cos(v*.85+f.swayPh)*.015),P.scale.set(f.scale,f.scale,f.scale),P.updateMatrix(),r.current.setMatrixAt(y,P.matrix),xo[y]&&(xo[y].x=k.x,xo[y].z=k.z,xo[y].dirX=R,xo[y].dirZ=W,xo[y].active=!0),b&&b.groups[y]&&b.groups[y].position.set(k.x+R*1.92*f.scale,w+1.18*f.scale,k.z+W*1.92*f.scale)}r.current.instanceMatrix.needsUpdate=!0}),p?a.jsxs(a.Fragment,{children:[a.jsx("primitive",{object:p}),b&&b.groups.map((g,o)=>a.jsx("primitive",{object:g},o))]}):null}function Yt(e=!1,s=!1){const r=jo({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return B.useMemo(()=>(Object.values(r).forEach(n=>{n.wrapS=Ne,n.wrapT=Ne,n.anisotropy=4,n.colorSpace=Fe,n.needsUpdate=!0}),{Mat_Plaster:uo({map:r.plaster,baseColor:s?"#d4cfc2":"#d8d4c8",uvScale:s?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:e,worldTriplanar:s,side:Ge}),Mat_RoofTile:uo({map:r.roof,baseColor:"#d8d5cc",uvScale:s?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:e,worldTriplanar:s,side:Ge}),Mat_Timber:uo({map:r.timber,baseColor:"#c8ae94",uvScale:s?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:e,worldTriplanar:s,side:Ge}),Mat_Bluestone:uo({map:r.bluestone,baseColor:s?"#9e9d95":"#c4c2b8",uvScale:s?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:e,worldTriplanar:s,side:Ge}),Mat_ClayJar:uo({map:r.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:e,side:Ge}),Mat_Lattice:uo({map:r.lattice,baseColor:s?"#86705c":"#b8a088",uvScale:s?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:e,worldTriplanar:s,side:Ge})}),[r,e,s])}function Ns({quality:e}){const s=oe("assets/models/hy-house-waterfront.glb",de),r=oe("assets/models/hy-house-corner-L.glb",de),n=oe("assets/models/hy-house-courtyard.glb",de),c=oe("assets/models/hy-library-tower.glb",de),u=oe("assets/models/hy-corridor-pavilion.glb",de),d=oe("assets/models/hy-paifang-pavilion.glb",de),p=oe("assets/models/hy-wupeng-boat.glb",de),b=oe("assets/models/hy-zz-rowhouse.glb",de),P=oe("assets/models/hy-zz-skywell.glb",de),m=oe("assets/models/hy-zz-gable.glb",de),C=oe("assets/models/hy-zz-shop.glb",de),g=oe("assets/models/hy-old-cottage.glb",de),o=oe("assets/models/hy-old-twojin.glb",de),l=oe("assets/models/hy-annex-cottage.glb",de),v=oe("assets/models/hy-annex-leanto.glb",de),S=oe("assets/models/hy-old-wall.glb",de),T=oe("assets/models/suzhou-scenic-rocks.glb",de),z=B.useMemo(()=>{const i=ut(g.scene);return i?i.material:null},[g.scene]),G=Yt(!0,!1),y=B.useMemo(()=>new Ce({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),f=B.useMemo(()=>{const i=ut(p.scene);if(!i)return null;i.geometry.boundingBox||i.geometry.computeBoundingBox();const w=i.geometry.boundingBox?i.geometry.boundingBox.min.y:0;return{geometry:i.geometry,minY:w,material:qo(i.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[p.scene]);B.useEffect(()=>()=>{f&&f.material.dispose()},[f]);const k=jo({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),A=B.useMemo(()=>([k.plinthMap,k.plinthNorm].forEach(i=>{i.wrapS=Ne,i.wrapT=Ne,i.repeat.set(3,1),i.needsUpdate=!0}),k.plinthMap.colorSpace=Fe,new Ce({color:"#c2bcb0",map:k.plinthMap,normalMap:k.plinthNorm,normalScale:new Ye(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[k.plinthMap,k.plinthNorm]),x=B.useMemo(()=>([k.pine,k.bamboo,k.willow,k.woodland].forEach(i=>{i.colorSpace=Fe,i.anisotropy=4,i.needsUpdate=!0}),{pine:yo({map:k.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:yo({map:k.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:yo({map:k.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:yo({map:k.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:yo({map:k.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[k]);ko(i=>{const w=i.clock.elapsedTime;x.pine.uniforms.uTime.value=w,x.bamboo.uniforms.uTime.value=w,x.willow.uniforms.uTime.value=w,x.woodland.uniforms.uTime.value=w,x.shrub.uniforms.uTime.value=w});const R=e==="low",W=B.useMemo(()=>{const i=_s(20261220),w={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},O={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},X={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},Q={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},$=(t,h)=>h>0&&(t>43.2||Math.abs(t-26.5)<4.4)||h<0&&(Math.abs(t-43.5)<4.4||Math.abs(t-1.5)<5)||Math.abs(t-15)<3.4||Math.abs(t+14.5)<3.6||t<-128,ae={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},ee=(t,h,j=0)=>{const M=ae[String(h)]||[];for(let F=0;F<M.length;F++)if(Math.abs(t-M[F])<.8+Math.min(.45,j*.06))return!0;return!1},te=[],je=[],ie=(t,h,j,M,F)=>{const _=Math.cos(j),H=Math.sin(j);return{x:t,z:h,ux:_,uz:-H,vx:H,vz:_,hx:M,hz:F}},ze=(t,h,j=.25)=>{const M=h.x-t.x,F=h.z-t.z,_=t.hx+j*.5,H=t.hz+j*.5,I=h.hx+j*.5,L=h.hz+j*.5,E=[[t.ux,t.uz],[t.vx,t.vz],[h.ux,h.uz],[h.vx,h.vz]];for(let Z=0;Z<4;Z++){const J=E[Z][0],U=E[Z][1],K=Math.abs(M*J+F*U),ne=_*Math.abs(t.ux*J+t.uz*U)+H*Math.abs(t.vx*J+t.vz*U),se=I*Math.abs(h.ux*J+h.uz*U)+L*Math.abs(h.vx*J+h.vz*U);if(K>ne+se)return!1}return!0},Se=(t,h,j=1.4,M=50)=>{for(const F of[-1,1])for(const _ of[-1,1]){const H=t.x+F*t.hx*t.ux+_*t.hz*t.vx,I=t.z+F*t.hx*t.uz+_*t.hz*t.vz,L=ue(I),E=Pe(I),Z=(H-L)*h-E;if(Z<j||Z>M||I<-126||I>64||mo(H,I,1.1))return!1}return!0},Me=(t,h=.25)=>{for(let j=0;j<te.length;j++)if(ze(t,te[j],h))return!1;return!0},le=(t,h,j,M,F,_=0)=>{const H=ce(t,h,j);te.push(ie(H.x,H.z,H.rotY+_,M,F))},Ae=ce(48,1,4.15);te.push(ie(Ae.x,Ae.z,-.22,4.85,3.05));const D=ce(54.2,1,4.2);te.push(ie(D.x,D.z,-.18,5.2,3.6)),le(43.5,-1,2.55,3.7,3.5),le(26.5,1,2.45,4.1,3.3),le(1.5,-1,2.15,4.9,2.5),le(15,-1,2,2.5,2.4),le(15,1,2,2.5,2.4),le(-14.5,-1,2.2,3,2.4),le(-14.5,1,2.2,3,2.4);for(const t of Re){const h=ue(t.z),j=Pe(t.z),M=18,F=t.length/M;for(let _=0;_<M;_++){const H=_*F,I=(_+1)*F,L=.5*(H+I),E=h+t.side*(j+L),Z=Ve(t,H),J=Ve(t,I),U=Ve(t,L),K=fo(t,L);if(K<.15)continue;const ne=t.side*F,se=J-Z,he=-Math.atan2(se,ne);te.push(ie(E,U,he,Math.hypot(ne,se)*.55+.75,K+1.35))}}for(const t of Je){const j=(t.endD-t.startD)/14;for(let M=0;M<14;M++){const F=t.startD+M*j,_=t.startD+(M+1)*j,H=.5*(F+_),I=ot(t,F),L=ot(t,_),E=ot(t,H);if(E.hw<.15)continue;const Z=L.x-I.x,J=L.z-I.z,U=-Math.atan2(J,Z);te.push(ie(E.x,E.z,U,Math.hypot(Z,J)*.56+.75,E.hw+1.4))}}le(-6.8,-1,4.4,4.4,4.4),le(-26.2,1,4.4,4.4,4.4),le(-52.5,-1,4.2,4,4.2);const Y=(t,h,j,M,F=1,_=0,H=!1,I=null,L=1,E=1,Z=1,J=1)=>{const U=ce(h,j,M),K=U.rotY+_,ne=F*Z,se=F*J,he={x:U.x,y:I!==null?I:V,z:U.z,rotY:K,sx:ne,sy:F*L,sz:se,side:j,tier:E,seed:i()};w[t].push(he);const Le=X[t]||{hx:4.8,hz:4.8};te.push(ie(U.x,U.z,K,Le.hx*ne,Le.hz*se)),t==="zzSkywell"&&je.push({x:U.x,z:U.z,rotY:K,side:j,scale:F});const Ue=`${j}_${E}`;O[Ue]&&O[Ue].push({z:h,halfSpan:(Q[t]||5)*ne,offsetOut:M,y:V,bucket:t})},Be=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const t of Be){if($(t.z,t.side))continue;const h=X[t.type];let j=!1;for(const M of[1,.92,.86]){const F=t.sc*M,_=t.type==="waterfront"?3.55*F:1.55+h.hz*F;for(const H of[0,-.8,.8,-1.6,1.6]){const I=t.z+H,L=ce(I,t.side,_),E=ie(L.x,L.z,L.rotY,h.hx*F,h.hz*F);if(Me(E,.06)){Y(t.type,I,t.side,_,F,(i()-.5)*.02,!1,t.type==="waterfront"?.02:V,t.type==="oldCottage"?.96+i()*.06:t.type==="zzShop"?.82+i()*.14:t.type==="waterfront"?.88+i()*.12:.92+i()*.14,1),j=!0;break}}if(j)break}}const ge=({z:t,side:h,offsetOut:j,bucket:M,scale:F,syMul:_,orientMode:H=0,tier:I=2,gap:L=.04,respectAlleys:E=!0,sxMul:Z=1,szMul:J=1,wavefrontMinD:U=null})=>{const K=X[M];if(!K)return!1;const ne=F*Z,se=F*J,he=H===1?Math.PI*.5:H===2?-Math.PI*.5:H===3?Math.PI:0,Le=(i()-.5)*.014,Ue=H===1||H===2?K.hz*se:K.hx*ne;if(E){const xe=ae[String(h)]||[];for(let Ie=0;Ie<xe.length;Ie++)if(Math.abs(t-xe[Ie])<Ue+.9)return!1}const ke=R?33:52,_e=xe=>{const Ie=ce(t,h,xe),ve=Ie.rotY+he+Le,me=ie(Ie.x,Ie.z,ve,K.hx*ne,K.hz*se);return!Se(me,h,1.35,ke)||!Me(me,L)?null:{d:xe,rotOff:ve-Ie.rotY}};let re=_e(j);if(U!==null){const xe=H===1||H===2?K.hx*ne:K.hz*se,Ie=Math.max(1.5+xe,U+xe);if(re)for(let ve=j-.55;ve>=Ie;ve-=.55){const me=_e(ve);if(!me)break;re=me}else for(let ve=j+.65;ve<=j+5.5;ve+=.65){const me=_e(ve);if(me){re=me;break}}}return re?(Y(M,t,h,re.d,F,re.rotOff,!1,V,_,I,Z,J),!0):!1},fe=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const t of fe)R&&t.z<-35||ge({z:t.z,side:t.side,offsetOut:t.off,bucket:"library",scale:t.sc,syMul:t.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const ao=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const t of ao)ge({z:t.z,side:t.side,offsetOut:t.d,bucket:t.bucket,scale:t.sc,syMul:t.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:t.minD});const pe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],eo=(t,h,j,M,F,_,H,I=!1,L=9.4)=>{let E=F,Z=H,J=0,U=2+Math.floor(i()*3);const K=ae[String(t)]||[];for(;E>_;){let ne=!1;for(let re=0;re<K.length;re++){const xe=K[re];if(E<=xe+.95&&E>=xe-.95){E=xe-1,J=0,ne=!0;break}}if(ne)continue;let se=_;for(let re=0;re<K.length;re++){const xe=K[re];xe+.92<E&&xe+.92>se&&(se=xe+.92)}const he=E-se;if(he<4.4){E=se-1.85,J=0;continue}const Le=J>=U,Ue=Le?.65+i()*.3:.04;let ke;if(I){ke=he>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:he>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const re=Z%ke.length;ke=[...ke.slice(re),...ke.slice(0,re)]}else{const re=pe[Z%pe.length];ke=he<7.2?["oldTwoJin","zzGable"]:he<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[re,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}Z++;let _e=0;for(let re=0;re<ke.length&&_e===0;re++){const xe=ke[re],Ie=(i()-.5)*.8;if(xe==="paired_cottage_row"||xe==="paired_shop_cottage"||xe==="paired_cottage_corner"){const ve=xe==="paired_shop_cottage"?"zzShop":"oldCottage",me=xe==="paired_cottage_row"?"zzRowhouse":xe==="paired_cottage_corner"?"cornerL":"oldCottage",we=ve==="oldCottage"?.9+i()*.08:.86+i()*.08,Oe=me==="zzRowhouse"?.86+i()*.08:.88+i()*.08,He=X[ve],$e=X[me],no=Math.max(He.hx*we,$e.hx*Oe)*2;if(no>he+.15)continue;const go=E-no*.5,Yo=h+He.hz*we+Ie,Qo=Yo+He.hz*we+.65+$e.hz*Oe;if(Qo+$e.hz*Oe>j+2)continue;const Qt=ge({z:go,side:t,offsetOut:Yo,bucket:ve,scale:we,syMul:ve==="oldCottage"?.95+i()*.08:.8+i()*.12,orientMode:0,tier:M,gap:.06,respectAlleys:!1,wavefrontMinD:L}),es=ge({z:go+(i()-.5)*.7,side:t,offsetOut:Qo,bucket:me,scale:Oe,syMul:me==="oldCottage"||me==="cornerL"?.96+i()*.08:.98+i()*.14,orientMode:0,tier:M,gap:.06,respectAlleys:!1,wavefrontMinD:L});(Qt||es)&&(_e=no+Ue)}else{const ve=xe==="oldCottage_single"?"oldCottage":xe==="zzShop_single"?"zzShop":xe==="cornerL_single"?"cornerL":xe,me=X[ve],we=ve==="zzSkywell"||ve==="courtyard"?.88+i()*.08:ve==="oldTwoJin"||ve==="zzGable"?.9+i()*.1:.86+i()*.1;let Oe=1;const He=me.hx*we*2;(ve==="zzRowhouse"||ve==="zzShop"||ve==="zzGable")&&he-He>.2&&he-He<He*.14&&(Oe=Math.min(1.13,he/He));const $e=He*Oe;if($e>he+.15)continue;const no=E-$e*.5,go=h+me.hz*we+Ie;if(go+me.hz*we>j+2.2)continue;const Yo=ve==="oldCottage"||ve==="oldTwoJin"||ve==="cornerL"?.94+i()*.1:ve==="zzSkywell"||ve==="courtyard"?.9+i()*.12:.8+i()*.24;ge({z:no,side:t,offsetOut:go,bucket:ve,scale:we,syMul:Yo,orientMode:0,tier:M,gap:.06,respectAlleys:!1,sxMul:Oe,szMul:1,wavefrontMinD:L})&&(_e=$e+Ue)}}_e>0?(E-=_e,Le?(J=0,U=2+Math.floor(i()*3)):J++):E-=2.2}},zo=R?-86:-122;for(const t of[-1,1])eo(t,10.6,26.5,2,t>0?58:56,zo,t>0?0:4,!1,9.2),R||(eo(t,26.8,42.5,3,61,zo,t>0?5:1,!1,12),eo(t,42,51.5,3,61,zo,t>0?2:0,!0,24));if(!R){const t=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const h of[-1,1])for(let j=56;j>=zo;j-=2.5)for(let M=10.5;M<=47;M+=3.2){const _=(Math.floor((j+300)/7+M)%t.length+t.length)%t.length;let H=!1;for(let I=0;I<t.length&&!H;I++){const L=t[(_+I)%t.length],E=L==="oldCottage"||L==="oldTwoJin"?.86+i()*.08:.84+i()*.08,Z=L==="oldCottage"||L==="oldTwoJin"?.94+i()*.08:.82+i()*.16,J=L==="cornerL"||L==="oldCottage"?[0,3,1,2]:[0,3];for(let U=0;U<J.length&&!H;U++)H=ge({z:j,side:h,offsetOut:M,bucket:L,scale:E,syMul:Z,orientMode:J[U],tier:M<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:M<18?9.2:12})}}}(()=>{const h=R?31:49,j=R?-84:-119,M=56,F=h-4+1,_=M-j+1,H=(L,E,Z,J=.24)=>{const U=L-Z.x,K=E-Z.z,ne=Math.abs(U*Z.ux+K*Z.uz),se=Math.abs(U*Z.vx+K*Z.vz);return ne<=Z.hx+J&&se<=Z.hz+J};let I=0;for(const L of[-1,1]){const E=ae[String(L)]||[],Z=new Uint8Array(F*_);for(let J=0;J<_;J++){const U=j+J;let K=!1;for(let se=0;se<E.length;se++)if(Math.abs(U-E[se])<1.05){K=!0;break}const ne=Math.abs(U-15)<7||Math.abs(U+14.5)<7;for(let se=0;se<F;se++){const he=4+se,Le=J*F+se;if(K||ne&&he<9.5){Z[Le]=1;continue}if(L>0&&U>42&&he<11){Z[Le]=1;continue}if(L<0&&U>38&&U<49&&he<8){Z[Le]=1;continue}const Ue=ce(U,L,he);for(let ke=0;ke<te.length;ke++)if(H(Ue.x,Ue.z,te[ke],.28)){Z[Le]=1;break}}}for(let J=0;J<_;J++)for(let U=0;U<F;U++){if(Z[J*F+U])continue;let K=0;for(;K<8&&J+K<_&&!Z[(J+K)*F+U];)K++;if(K<3)continue;let ne=1;for(;ne<8&&U+ne<F;){let me=!0;for(let we=0;we<K;we++)if(Z[(J+we)*F+(U+ne)]){me=!1;break}if(!me)break;ne++}let se=0;for(;se<8&&U+se<F&&!Z[J*F+(U+se)];)se++;let he=1;for(;he<8&&J+he<_;){let me=!0;for(let we=0;we<se;we++)if(Z[(J+he)*F+(U+we)]){me=!1;break}if(!me)break;he++}if(he*se>K*ne&&he>=3&&se>=3&&(K=he,ne=se),K<3||ne<3)continue;for(let me=0;me<K;me++)for(let we=0;we<ne;we++)Z[(J+me)*F+(U+we)]=1;const Le=j+J+(K-1)*.5,Ue=4+U+(ne-1)*.5,ke=K,_e=ne,re=ce(Le,L,Ue),xe=ie(re.x,re.z,re.rotY,ke*.48,_e*.48);if(!Me(xe,.04))continue;te.push(xe),I++;const Ie=Ue<8.8;if(Ie&&ke>=3.2&&_e>=3.2||ke>=4&&_e>=4&&I%10<4){const we=ce(Le,L,Ue-_e*.42);w.walls.push({x:we.x,y:V,z:we.z,rotY:we.rotY,len:ke*.86,height:2.25});const Oe=ce(Le+ke*.42,L,Ue);w.walls.push({x:Oe.x,y:V,z:Oe.z,rotY:Oe.rotY+Math.PI*.5,len:_e*.82,height:2.25});const He=Math.min(.84,Math.max(.52,Math.min(ke,_e)*.135));w.woodland.push({x:re.x,y:V-.18,z:re.z,rotY:i()*Math.PI*2,sx:He,sy:He*1.06,sz:He,seed:i()}),I%2===0?w.props.wells.push({x:re.x+L*.65,y:V,z:re.z+.55,rotY:i()*Math.PI,scale:.84}):w.scenicRocks.push({x:re.x-L*.55,y:V-.04,z:re.z-.45,rotY:i()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:I%3})}else if(!Ie){const me=Math.max(ke,_e),we=Math.min(ke,_e),Oe=_e>ke*1.15;if(me>=5.2&&we>=3.8){const He=Math.max(.74,Math.min(1.16,me*.96/7.02)),$e=Math.max(.74,Math.min(1.18,we*.96/5.05)),no=.88+i()*.14;w.annexCottage.push({x:re.x,y:V,z:re.z,rotY:re.rotY+(Oe?Math.PI*.5:i()>.5?0:Math.PI),sx:He,sy:no,sz:$e,side:L,tier:3,seed:i()})}else{const He=Math.max(.84,Math.min(1.38,we*.95/2.7)),$e=Math.max(.82,Math.min(1.38,me*.95/3.48)),no=.92+i()*.14,go=Oe?i()>.5?0:Math.PI:i()>.5?Math.PI*.5:-Math.PI*.5;w.annexLeanto.push({x:re.x,y:V,z:re.z,rotY:re.rotY+go,sx:He,sy:no,sz:$e,side:L,tier:3,seed:i()})}}}}})();for(let t=0;t<je.length;t++){const h=je[t];w.props.rockeries.push({x:h.x,y:V+4.35*h.scale,z:h.z,rotY:h.rotY+t*.9,scale:h.scale*(.95+i()*.16)})}const Mo=[],Ao=(t,h,j,M=5.5)=>{const F=ie(t,h,0,j,j);if(!Me(F,.3))return!1;for(let _=0;_<Mo.length;_++){const H=Mo[_];if(Math.hypot(t-H.x,h-H.z)<j+H.r+M)return!1}return!0};let yt=0,_o=0,bt=0;const Lt=R?10:18,wt=R?16:36,It=R?8:22;for(const t of[-1,1])for(let h=50;h>=-98;h-=3.2)if(!(Math.abs(h-15)<3||Math.abs(h+14.5)<3.2))for(let j=3.8;j<=(R?26:44);j+=2.8){if(t>0&&h>42.5&&j<10.5||t<0&&h>39&&h<48&&j<7.5)continue;const M=ce(h+(i()-.5)*.7,t,j+(i()-.5)*.7);if(yt<Lt&&Ao(M.x,M.z,1.25,5.2)){if(w.props.wells.push({x:M.x,y:V,z:M.z,rotY:i()*Math.PI,scale:.9}),Me(ie(M.x+1.05,M.z+.5,0,.45,.45),.12)&&w.props.jars.push({x:M.x+1.05,y:V,z:M.z+.5,scale:.88}),_o<wt&&Me(ie(M.x-t*1.1,M.z-.75,0,.75,.75),.12)){const F=.72+i()*.22;w.bamboo.push({x:M.x-t*1.1,y:V-.04,z:M.z-.75,rotY:i()*Math.PI*2,sx:F,sy:F*1.08,sz:F,seed:i()}),_o++}Mo.push({x:M.x,z:M.z,r:1.4}),yt++}else if(bt<It&&j>=5.2&&Ao(M.x,M.z,1.75,5.8)){const F=.46+i()*.2;w.woodland.push({x:M.x,y:V-.16,z:M.z,rotY:i()*Math.PI*2,sx:F,sy:F*(1.02+i()*.12),sz:F,seed:i()}),Mo.push({x:M.x,z:M.z,r:1.8}),bt++}else if(_o<wt&&Ao(M.x,M.z,1.05,4.2)){const F=.68+i()*.24;w.bamboo.push({x:M.x,y:V-.04,z:M.z,rotY:i()*Math.PI*2,sx:F,sy:F*(1+i()*.16),sz:F,seed:i()}),i()>.5&&Me(ie(M.x+t*.95,M.z+.65,M.rotY,.85,.32),.12)&&w.props.benches.push({x:M.x+t*.95,y:V,z:M.z+.65,rotY:M.rotY,scale:.88}),Mo.push({x:M.x,z:M.z,r:1.15}),_o++}}for(const t of[-1,1]){const h=ae[String(t)];for(let j=0;j<h.length;j++){const M=h[j];if(!$(M,t)){const F=ce(M,t,2);w.props.lanterns.push({x:F.x,y:V,z:F.z,rotY:F.rotY,scale:.94});const _=ce(M+1.15,t,2.8);w.props.jars.push({x:_.x,y:V,z:_.z,scale:.95})}}}const Co=(t,h,j,M,F,_=!0,H=!1)=>{if(M<1.35)return!1;const I=ie(t,h,j,M*.46,.24);return H&&!Me(I,.08)?!1:(w.walls.push({x:t,y:V,z:h,rotY:j,len:M,height:F}),!0)};for(const t of[-1,1]){for(const h of[1]){const j=O[`${t}_${h}`];j.sort((M,F)=>F.z-M.z);for(let M=0;M<j.length-1;M++){const F=j[M],_=j[M+1],H=F.z-F.halfSpan,I=_.z+_.halfSpan,L=H-I;if(L>1.8&&L<18){const E=.5*(H+I);if(h===1&&$(E,t))continue;const Z=h===1?Math.max(3.8,Math.min(4.8,.5*(F.offsetOut+_.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(F.offsetOut+_.offsetOut))),J=2.28+i()*.28;if(L>6.4&&!ee(E,t,.2)){const U=(L-2.35)*.5,K=ce(H-U*.5,t,Z),ne=ce(I+U*.5,t,Z);Co(K.x,K.z,K.rotY,U,J,!0,!0),Co(ne.x,ne.z,ne.rotY,U,J,!0,!0);const se=ce(E+1.35,t,Z-.58),he=ce(E-1.35,t,Z-.58);w.props.planters.push({x:se.x,y:V,z:se.z,scale:.95}),w.props.planters.push({x:he.x,y:V,z:he.z,scale:.95})}else if(!ee(E,t,.15)){const U=L>4.2?L-1.4:L-.15,K=ce(E,t,Z);Co(K.x,K.z,K.rotY,U,J,!0,!0)}}}}for(let h=44;h>=-54;h-=6.8)if(!($(h,t)||ee(h,t,.6)))for(const[j,M]of[[8.2,4.2],[14.8,4.4]]){const F=ce(h+(i()-.5)*1.4,t,j);Co(F.x,F.z,F.rotY+Math.PI*.5,M,2.25+i()*.22,!0,!0)&&i()>.35&&w.props.jars.push({x:F.x+(i()-.5)*.8,y:V,z:F.z+.58,scale:.92})}}const Nt=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const t of Nt){const h=ce(t.z,t.side,t.off);Co(h.x,h.z,h.rotY,t.len,t.height,!0,!1)}const Et=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const t of Et){const h=ce(t.z,t.side,.34);w.props.bollards.push({x:h.x,y:1.02,z:h.z,rotY:i()*Math.PI,scale:.94})}for(const t of[-1,1]){for(let h=20;h>=-70;h-=16){if($(h,t)||t===-1&&Math.abs(h-6.8)<9)continue;const j=ce(h+(i()-.5)*2,t,2.85);mo(j.x,j.z,1.4)||w.props.benches.push({x:j.x,y:V,z:j.z,rotY:j.rotY,scale:.96})}for(let h=24;h>=-72;h-=14.5){if($(h,t))continue;const j=ce(h+1.2,t,2.75);i()>.35&&w.props.lanterns.push({x:j.x,y:V,z:j.z,rotY:j.rotY,scale:.92});const M=ce(h-2.6,t,3.25+i()*.4);i()>.35&&!mo(M.x,M.z,1.2)&&w.props.jars.push({x:M.x,y:V,z:M.z,scale:.88+i()*.22})}}for(const t of Re){const h=ue(t.z),j=Pe(t.z),M=9.2,F=Ve(t,M),_=Ve(t,M+1.5)-Ve(t,M-1.5),H=t.side*3;w.mooredBoats.push({x:h+t.side*(j+M),z:F,rotY:-Math.atan2(_,H),scale:.72});for(const I of[-1,1]){const L=t.z+I*(t.halfW+1.55);w.props.lanterns.push({x:h+t.side*(j+2.95),y:V,z:L,rotY:t.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Go=0;const zt=R?16:34;for(const t of[-1,1])for(let h=48;h>=-54&&Go<zt;h-=4.6)if(!ee(h,t,.5))for(let j=5.4;j<=19.6&&Go<zt;j+=3.8){const M=ce(h+(i()-.5)*.9,t,j+(i()-.5)*.8);if(!Ao(M.x,M.z,1.9,3.2))continue;const F=Go%4,_=M.rotY+(i()>.5?0:Math.PI*.5);F===0&&j>=6.4?(w.props.canopies.push({x:M.x,y:V,z:M.z,rotY:_,scale:.96+i()*.14}),w.props.teaSets.push({x:M.x,y:V,z:M.z,rotY:_+.2,scale:.96}),w.props.planters.push({x:M.x+1.45,y:V,z:M.z+1.05,scale:.92}),w.props.lanterns.push({x:M.x-1.55,y:V,z:M.z-.95,rotY:_,scale:.86})):F===1?(w.props.flowerbeds.push({x:M.x,y:V,z:M.z,rotY:_,scale:.95+i()*.18}),w.shrub.push({x:M.x,y:V+.28,z:M.z,rotY:i()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:i()}),w.props.planters.push({x:M.x+1.45,y:V,z:M.z,scale:.88})):F===2?(w.props.teaSets.push({x:M.x,y:V,z:M.z,rotY:i()*Math.PI,scale:.94}),w.props.jars.push({x:M.x+1.35,y:V,z:M.z-.85,scale:.92}),w.props.jars.push({x:M.x+1.72,y:V,z:M.z-.42,scale:.78}),w.props.crates.push({x:M.x-1.35,y:V,z:M.z+.85,rotY:_,scale:.95})):(w.props.benches.push({x:M.x,y:V,z:M.z,rotY:_,scale:.96}),w.props.crates.push({x:M.x+1.25,y:V,z:M.z+.35,rotY:_+.12,scale:.94}),w.props.jars.push({x:M.x-1.25,y:V,z:M.z+.25,scale:.95}),w.props.planters.push({x:M.x-1.55,y:V,z:M.z-.45,scale:.92})),Mo.push({x:M.x,z:M.z,r:2}),Go++}const lo=(t,h,j=2.4)=>Me(ie(t,h,0,j,j),.18),Ut=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const t of Ut){const h=ce(t.z,t.side,.42),j=h.x-t.side*.3;lo(j+t.side*.65,h.z,1.35)&&w.willow.push({x:j,y:.88,z:h.z,rotY:h.rotY+(i()-.5)*.35,tiltZ:t.side*t.lean,tiltX:(i()-.5)*.06,sx:t.sc*.86,sy:t.sc*1.04,sz:t.sc*.86,seed:i()})}const Bo=(t,h,j,M=4,F=1)=>{const _=ce(t,h,j);for(let H=0;H<M;H++){const I=H/M*Math.PI*2+i()*.9,L=H===0?0:.72+i()*.85,E=(H===0?.95:.48+i()*.42)*F;w.scenicRocks.push({x:_.x+Math.cos(I)*L,y:V-.05,z:_.z+Math.sin(I)*L,rotY:i()*Math.PI*2,rx:(i()-.5)*.14,rz:(i()-.5)*.14,sx:E*(.9+i()*.28),sy:E*(.85+i()*.32),sz:E*(.88+i()*.28),variant:H===0?0:H%2===1?1:2})}},$o=(t,h,j,M=12,F=2,_=5.4,H=!0)=>{const I=ce(t,h,j);if(!(H&&!lo(I.x,I.z,1.05))){for(let L=0;L<M;L++){const E=i()*Math.PI*2,Z=Math.sqrt(i())*1.15;w.bambooStalks.push({x:I.x+Math.cos(E)*Z,y:V-.06,z:I.z+Math.sin(E)*Z,h:_+(i()-.35)*1.9,thick:.85+i()*.45,rotY:i()*Math.PI*2,tiltX:(i()-.5)*.1,tiltZ:(i()-.5)*.1})}for(let L=0;L<F;L++){const E=.95+i()*.32;w.bamboo.push({x:I.x+(i()-.5)*1.1,y:V-.08,z:I.z+(i()-.5)*1.1,rotY:i()*Math.PI*2,sx:E*.95,sy:E*1.18,sz:E*.95,seed:i()})}}};$o(46.6,1,9.2,16,3,5.8,!1),$o(49.8,1,9.2,12,2,5.2,!1);{const t=ce(44.2,1,8.6);lo(t.x,t.z,1.15)&&w.willow.push({x:t.x,y:V-.1,z:t.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const h=ce(48.2,1,8.6);lo(h.x,h.z,1.05)&&w.willow.push({x:h.x,y:V-.1,z:h.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Bo(48.4,1,8.9,5,1.05),Bo(51,1,8.7,4,.92),Bo(45.8,1,8.6,3,.85);for(const t of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const h=ce(t.z,1,t.off);w.shrub.push({x:h.x,y:V-.14,z:h.z,rotY:i()*Math.PI*2,sx:t.sc,sy:t.sc*.88,sz:t.sc,seed:i()})}const Ot=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const t of Ot)if(Bo(t.z,t.side,t.off,t.rocks,.78),t.bamboo&&$o(t.z+.5,t.side,t.off+.75,9,2,5.1),t.shrub){const h=ce(t.z-.4,t.side,t.off-.15),j=.54+i()*.18;w.shrub.push({x:h.x,y:V-.12,z:h.z,rotY:i()*Math.PI*2,sx:j,sy:j*.84,sz:j,seed:i()})}const Zt=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const t of Zt){const h=t.z1-t.z0;if(h<1.8)continue;const j=Math.max(1,Math.round(h/2.25)),M=[];for(let F=0;F<=j;F++){const _=t.z0+h*F/j,H=ue(_),I=Pe(_),L=H+t.side*(I+.26),E=Xo(_);M.push({x:L,y:V-.02,z:_,rotY:-E}),w.railingPosts.push({x:L,y:V-.02,z:_,rotY:-E})}for(let F=0;F<j;F++){const _=M[F],H=M[F+1],I=H.x-_.x,L=H.z-_.z,E=Math.hypot(I,L);w.railingSpans.push({x:.5*(_.x+H.x),y:V-.02,z:.5*(_.z+H.z),rotY:Math.atan2(I,L),len:E+.04})}}const Vt=[w.waterfront,w.cornerL,w.courtyard,w.library,w.corridor,w.paifang,w.zzRowhouse,w.zzSkywell,w.zzGable,w.zzShop,w.oldCottage,w.oldTwoJin,w.annexCottage,w.annexLeanto],Do=[];for(const t of Vt)for(let h=0;h<t.length;h++)Do.push(t[h]);const Mt=(t,h,j,M=9.5)=>{const F=M*M;for(let _=0;_<Do.length;_++){const H=Do[_].x-t,I=Do[_].z-h;if(I*j>.4&&H*H+I*I<=F)return!0}return!1},St=(t,h,j=.35)=>t>Fo(h)-j&&t<Ro(h)+j,Ho=t=>{if(!(t.length<2)){for(let h=0;h<t.length;h++){const j=t[h],M=t[Math.max(0,h-1)],F=t[Math.min(t.length-1,h+1)],_=Math.atan2(F.x-M.x,F.z-M.z);w.railingPosts.push({x:j.x,y:V-.02,z:j.z,rotY:_})}for(let h=0;h<t.length-1;h++){const j=t[h],M=t[h+1],F=M.x-j.x,_=M.z-j.z,H=Math.hypot(F,_);w.railingSpans.push({x:.5*(j.x+M.x),y:V-.02,z:.5*(j.z+M.z),rotY:Math.atan2(F,_),len:H+.04})}}},kt=2.25;for(let t=0;t<Re.length;t++){const h=Re[t],j=ue(h.z),M=Pe(h.z),F=3.2,_=Math.min(h.length-2,46),H=Math.max(2,Math.round((_-F)/kt));for(const I of[-1,1]){let L=[];for(let E=0;E<=H;E++){const Z=F+(_-F)*E/H,J=j+h.side*(M+Z),U=Ve(h,Z)+I*(fo(h,Z)+.22);let K=St(J,U,.35)||!Mt(J,U,I,9.5);if(!K){for(let ne=0;ne<Je.length;ne++)if(io(ne,J,U,.55)){K=!0;break}}K?(Ho(L),L=[]):L.push({x:J,z:U})}Ho(L)}}for(let t=0;t<Je.length;t++){const h=Je[t],j=Re[h.parentIdx],M=ue(j.z),F=Pe(j.z),_=h.startD,H=Math.min(h.endD-2,46);if(H<=_+2)continue;const I=Math.max(2,Math.round((H-_)/kt));for(const L of[-1,1]){let E=[];for(let Z=0;Z<=I;Z++){const J=_+(H-_)*Z/I,U=M+j.side*(F+J),K=bo(h,J)+L*(wo(h,J)+.22);let ne=St(U,K,.35)||!Mt(U,K,L,9.5);if(!ne){for(let se=0;se<Re.length;se++)if(ro(se,U,K,.55)){ne=!0;break}}ne?(Ho(E),E=[]):E.push({x:U,z:K})}Ho(E)}}const Xt=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const t of Xt){const h=ce(t.z,t.side,t.off);lo(h.x,h.z,3.2*t.sc)&&w.woodland.push({x:h.x,y:V-.25,z:h.z,rotY:i()*Math.PI*2,sx:t.sc*.88,sy:t.sc*.96,sz:t.sc*.88,seed:i()})}const ho=R?34:52,Jt=R?13:10.5,Kt=R?-98:-140;for(let t=64;t>=Kt;t-=Jt)for(const h of[-1,1]){const j=Math.sin(t*.068+h*1.35)*3.8+Math.cos(t*.031-h*.7)*2.4,M=Math.sin(t*.095-h*.8)>.72,F=R?[ho+3.2]:M?[ho+2.8]:[ho+2.8,ho+9.2+j*.45];for(const _ of F){if(i()<.16)continue;const H=ue(t),I=Pe(t),L=H+h*(I+Math.max(ho+2,_)+(i()-.5)*3.2),E=t+(i()-.5)*3,Z=.96+i()*.42;lo(L,E,3*Z*.72)&&w.woodland.push({x:L,y:Ee(L,E)-.35,z:E,rotY:i()*Math.PI*2,sx:Z*1.05,sy:Z*.94,sz:Z*1.05,seed:i()})}}const qt=R?[-94]:[-129,-138];for(const t of qt){const h=ue(t),j=Pe(t);for(const M of[-1,1])for(let F=3.8;F<=ho+20;F+=7.8){const _=h+M*(j+F+(i()-.5)*2.8),H=t+(i()-.5)*3.2,I=1.44+i()*.48;lo(_,H,3.4*I*.72)&&w.woodland.push({x:_,y:Ee(_,H)-.4,z:H,rotY:i()*Math.PI*2,sx:I*1.15,sy:I*1.06,sz:I*1.15,seed:i()})}}const $t=R?[66,76]:[66,75,85];for(const t of $t){const h=ue(t),j=Pe(t);for(const M of[-1,1])for(let F=9.5;F<=ho+20;F+=7.8){const _=h+M*(j+F+(i()-.5)*2.8),H=t+(i()-.5)*3.2;if(H<70&&Math.abs(_)<16)continue;const I=1.4+i()*.46;lo(_,H,3.4*I*.72)&&w.woodland.push({x:_,y:Ee(_,H)-.4,z:H,rotY:i()*Math.PI*2,sx:I*1.14,sy:I*1.05,sz:I*1.14,seed:i()})}}for(let t=0;t<w.walls.length;t++){const h=w.walls[t],j=Math.max(1,Math.round(h.len/4.2)),M=h.len/j,F=Math.cos(h.rotY),_=Math.sin(h.rotY),H=(h.height||2.25)/2.25;for(let I=0;I<j;I++){const L=(I-(j-1)*.5)*M;w.oldWalls.push({x:h.x+F*L,y:h.y!==void 0?h.y:V,z:h.z-_*L,rotY:h.rotY,sx:M/4,sy:H,sz:1,side:h.x>=0?1:-1,tier:1,seed:i()})}}return w},[R]);return a.jsxs("group",{name:"SuzhouInstancedVillage",children:[a.jsx(Ze,{gltfScene:s.scene,placements:W.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:k.plinthMap,floorBlendMaxY:1.15}),a.jsx(Ze,{gltfScene:r.scene,placements:W.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.46}),a.jsx(Ze,{gltfScene:n.scene,placements:W.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.56}),a.jsx(Ze,{gltfScene:c.scene,placements:W.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.52}),a.jsx(Ze,{gltfScene:u.scene,placements:W.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:k.plinthMap,floorBlendMaxY:1.32}),a.jsx(Ze,{gltfScene:d.scene,placements:W.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:1.26}),a.jsx(Ze,{gltfScene:b.scene,placements:W.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.34}),a.jsx(Ze,{gltfScene:P.scene,placements:W.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.32}),a.jsx(Ze,{gltfScene:m.scene,placements:W.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.32}),a.jsx(Ze,{gltfScene:C.scene,placements:W.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.34}),a.jsx(Ze,{gltfScene:g.scene,placements:W.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.24}),a.jsx(Ze,{gltfScene:o.scene,placements:W.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.28}),a.jsx(Ze,{gltfScene:l.scene,overrideMaterial:z,placements:W.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.24}),a.jsx(Ze,{gltfScene:v.scene,overrideMaterial:z,placements:W.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:k.plinthMap,floorBlendMaxY:.24}),a.jsx(Ze,{gltfScene:S.scene,overrideMaterial:z,placements:W.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),a.jsx(Ds,{propsData:W.props,stoneMat:G.Mat_Bluestone,clayMat:G.Mat_ClayJar,wallMat:G.Mat_Plaster,tileMat:G.Mat_RoofTile,timberMat:G.Mat_Timber,glowMat:y}),a.jsx(Hs,{gltfScene:T.scene,placements:W.scenicRocks,albedoMap:k.plinthMap,normalMap:k.plinthNorm}),a.jsx(Ys,{placements:W.bambooStalks}),a.jsx(Ls,{posts:W.railingPosts,spans:W.railingSpans,stoneMat:A}),a.jsx(Uo,{placements:W.bamboo,material:x.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),a.jsx(Uo,{placements:W.willow,material:x.willow,width:3.7,height:5,crossCount:3,reflect:!0}),a.jsx(Uo,{placements:W.shrub,material:x.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),a.jsx(Uo,{placements:W.woodland,material:x.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),a.jsx(Is,{boatMesh:f,count:3})]})}oe.preload("assets/models/hy-house-waterfront.glb",de);oe.preload("assets/models/hy-house-corner-L.glb",de);oe.preload("assets/models/hy-house-courtyard.glb",de);oe.preload("assets/models/hy-library-tower.glb",de);oe.preload("assets/models/hy-corridor-pavilion.glb",de);oe.preload("assets/models/hy-paifang-pavilion.glb",de);oe.preload("assets/models/hy-wupeng-boat.glb",de);oe.preload("assets/models/hy-zz-rowhouse.glb",de);oe.preload("assets/models/hy-zz-skywell.glb",de);oe.preload("assets/models/hy-zz-gable.glb",de);oe.preload("assets/models/hy-zz-shop.glb",de);oe.preload("assets/models/hy-old-cottage.glb",de);oe.preload("assets/models/hy-old-twojin.glb",de);oe.preload("assets/models/hy-annex-cottage.glb",de);oe.preload("assets/models/hy-annex-leanto.glb",de);oe.preload("assets/models/hy-old-wall.glb",de);oe.preload("assets/models/suzhou-scenic-rocks.glb",de);const oo="assets/draco/",N=()=>null;function Oo(e,s,r=1.15,n=null,c=-1,u="#ffffff",d=.22,p=1){let b=null;return e.traverse(P=>{!b&&P.isMesh&&P.geometry&&(b={geometry:P.geometry,material:qo(P.material,{fogStart:66,fogEnd:305,waterDamp:d,brightness:r,colorTint:u,plasterLift:p,bluestoneMap:n,floorBlendMaxY:c,cacheKey:s})})}),b}function Wo(e,s){const r=[];return e.traverse(n=>{if(n.isMesh&&n.name.startsWith(s+"__")){const c=n.name.slice((s+"__").length);if(!n.geometry.attributes.color){const u=new Float32Array(n.geometry.attributes.position.count*3).fill(1);n.geometry.setAttribute("color",new pt(u,3))}r.push({slot:c,geometry:n.geometry})}}),r}function Zo({parts:e,materials:s,position:r=[0,0,0],rotation:n=[0,0,0],scale:c=1}){return a.jsx("group",{position:r,rotation:n,scale:c,children:e.map((u,d)=>a.jsx("mesh",{geometry:u.geometry,material:s[u.slot]||s.Mat_Plaster,raycast:N},d))})}function Es(){const e=document.createElement("canvas");e.width=256,e.height=256;const s=e.getContext("2d");s.fillStyle="#363a35",s.fillRect(0,0,256,256),s.save(),s.beginPath(),s.arc(128,128,118,0,Math.PI*2),s.clip(),s.fillStyle="#343934",s.fillRect(0,0,128,256),s.fillStyle="#cfc7b2",s.fillRect(128,0,128,256),s.beginPath(),s.arc(128,69,59,0,Math.PI*2),s.fillStyle="#343934",s.fill(),s.beginPath(),s.arc(128,187,59,0,Math.PI*2),s.fillStyle="#cfc7b2",s.fill(),s.beginPath(),s.arc(128,69,16,0,Math.PI*2),s.fillStyle="#cfc7b2",s.fill(),s.beginPath(),s.arc(128,187,16,0,Math.PI*2),s.fillStyle="#343934",s.fill(),s.restore(),s.strokeStyle="#7a6b4f",s.lineWidth=8,s.beginPath(),s.arc(128,128,116,0,Math.PI*2),s.stroke();const r=new mt(e);return r.colorSpace=Fe,r}function Us(e=.88,s=2.58,r=.256,n=6){const c=[],u=[],d=[];for(let b=0;b<=n;b++){const P=b/n,m=-r+P*r*2,C=Math.sin(m),g=Math.cos(m);c.push(C*e,g*e,0),u.push(P,0),c.push(C*s,g*s,0),u.push(P,1)}for(let b=0;b<n;b++){const P=b*2,m=P+1,C=P+2,g=P+3;d.push(P,C,m,m,C,g)}const p=new to;return p.setAttribute("position",new We(c,3)),p.setAttribute("uv",new We(u,2)),p.setIndex(d),p.computeVertexNormals(),p}function Vo({width:e,height:s,border:r=.068,matPad:n=.045,depth:c=.068,woodMat:u,silkMat:d}){const p=e+(n+r)*2,b=s+(n+r)*2,P=e*.5+n+r*.5,m=s*.5+n+r*.5;return a.jsxs("group",{children:[a.jsx("mesh",{position:[0,0,-.015],material:d,raycast:N,children:a.jsx("boxGeometry",{args:[e+n*2,s+n*2,c*.55]})}),a.jsx("mesh",{position:[0,m,0],material:u,raycast:N,children:a.jsx("boxGeometry",{args:[p,r,c]})}),a.jsx("mesh",{position:[0,-m,0],material:u,raycast:N,children:a.jsx("boxGeometry",{args:[p,r,c]})}),a.jsx("mesh",{position:[-P,0,0],material:u,raycast:N,children:a.jsx("boxGeometry",{args:[r,b-r*2,c]})}),a.jsx("mesh",{position:[P,0,0],material:u,raycast:N,children:a.jsx("boxGeometry",{args:[r,b-r*2,c]})})]})}function vo({size:e=[6,5,4],position:s=[0,2.5,0],handlers:r}){return a.jsxs("mesh",{position:s,...r,children:[a.jsx("boxGeometry",{args:e}),a.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function Os({bridgeFanFlipped:e,onHoverArtifact:s,onClickArtifact:r}){const n=oe("assets/models/suzhou-landmarks.glb",oo),c=oe("assets/models/hy-stone-bridge.glb?v=warm3",oo),u=oe("assets/models/hy-exhibit-pavilion.glb?v=warm3",oo),d=oe("assets/models/hy-opera-stage.glb?v=warm3",oo),p=oe("assets/models/hy-corridor-bridge.glb",oo),b=oe("assets/models/suzhou-museum-hall.glb?v=v3",oo),P=Yt(!1),m=jo({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),C=B.useMemo(()=>([m.map,m.normalMap,m.roughnessMap,m.stuccoMap,m.stuccoNorm,m.stuccoRough,m.graniteMap,m.graniteNorm,m.graniteRough].forEach(D=>{D.wrapS=Ne,D.wrapT=Ne,D.anisotropy=4,D.needsUpdate=!0}),m.map.repeat.set(2.4,2.4),m.normalMap.repeat.set(2.4,2.4),m.roughnessMap.repeat.set(2.4,2.4),m.map.colorSpace=Fe,m.stuccoMap.colorSpace=Fe,m.graniteMap.colorSpace=Fe,m.bambooCard.colorSpace=Fe,m.pineCard.colorSpace=Fe,new Ce({color:"#c8c3b6",map:m.map,normalMap:m.normalMap,normalScale:new Ye(1.15,1.15),roughnessMap:m.roughnessMap,roughness:.8,metalness:0,fog:!0})),[m]),g=B.useMemo(()=>Oo(c.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[c.scene]),o=B.useMemo(()=>Oo(u.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[u.scene]),l=B.useMemo(()=>Oo(d.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[d.scene]),v=B.useMemo(()=>Oo(p.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[p.scene]),S=B.useMemo(()=>{const D=(Y,Be)=>{const ge=new Ce({vertexColors:!0,...Y}),fe=qo(ge,Be);return Y.roughness!==void 0&&(fe.roughness=Y.roughness),Y.metalness!==void 0&&(fe.metalness=Y.metalness),Y.normalScale&&(fe.normalScale=Y.normalScale),ge.dispose(),fe};return{Mat_MuseumWhite:D({color:"#eae8e1",map:m.stuccoMap,normalMap:m.stuccoNorm,normalScale:new Ye(1.35,1.35),roughnessMap:m.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:D({color:"#282e30",map:m.graniteMap,normalMap:m.graniteNorm,normalScale:new Ye(1.35,1.35),roughnessMap:m.graniteRough,roughness:.4,metalness:.12},{waterDamp:.38,brightness:1.02}),Mat_MuseumCedar:D({color:"#cc9150",map:P.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:D({color:"#c6cac7",map:m.graniteMap,normalMap:m.graniteNorm,normalScale:new Ye(1.55,1.55),roughnessMap:m.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:D({color:"#7f867f",map:m.map,normalMap:m.normalMap,normalScale:new Ye(2.15,2.15),roughnessMap:m.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new qe({uniforms:{...us.fog,uTint:{value:new q("#b2c2ca")},uSkyZenith:{value:new q("#b8c1c7")},uSkyHorizon:{value:new q("#dfe5e7")},uWarmBounce:{value:new q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:Ge,depthWrite:!1,fog:!0}),Mat_WarmGlow:new Ce({color:"#f6dfb6",emissive:"#ebb464",emissiveIntensity:.72,roughness:.32,side:Ge,fog:!0}),gardenBamboo:yo({map:m.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:yo({map:m.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[P,m]),T=B.useMemo(()=>({pavilion:Wo(n.scene,"Landmark_Pavilion"),doublePavilion:Wo(n.scene,"Landmark_DoublePavilion"),stoneBridge:Wo(n.scene,"Landmark_StoneBridge"),corridorBridge:Wo(n.scene,"Landmark_CorridorBridge"),museumHall:Wo(b.scene,"MuseumHall")}),[n.scene,b.scene]),z=jo({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});B.useMemo(()=>{Object.values(z).forEach(D=>{D.colorSpace=Fe,D.needsUpdate=!0})},[z]);const G=B.useMemo(()=>Es(),[]),y=B.useMemo(()=>Us(.88,2.58,.256,6),[]);B.useEffect(()=>()=>{G.dispose(),y.dispose()},[G,y]);const f=B.useMemo(()=>({bronze:new Ce({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new Ce({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new Ce({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new Ce({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new Ce({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new Ce({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new Ce({color:"#7a322a",roughness:.76,fog:!0}),lantern:new Ce({color:"#f2ab55",emissive:"#ff9a3c",emissiveIntensity:1.45,roughness:.48,fog:!0}),lanternGlow:new ht({map:xt(),color:"#ffae52",transparent:!0,opacity:.72,blending:gt,depthWrite:!1,fog:!0}),museumGlass:new Ce({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Bt({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new Ce({color:"#a4865b",roughness:.6,fog:!0})}),[]),k=B.useMemo(()=>({intel:co(z.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:co(z.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:co(z.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[nt(z.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),nt(z.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),nt(z.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[z.b1_en,z.b2_en,z.b3_en,z.b4_en,z.b5_en].map(D=>co(D,{side:Ge,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[z.b1_zh,z.b2_zh,z.b3_zh,z.b4_zh,z.b5_zh].map(D=>co(D,{side:Ge,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[z.li1,z.li2,z.li4].map(D=>co(D,{side:Ge,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:co(z.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:co(z.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[z,G]),A=B.useRef(),x=B.useRef(),R=B.useRef(),W=B.useRef(),i=B.useRef(),w=B.useRef(0),O=B.useRef([]),X=B.useRef(null),Q=B.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});B.useEffect(()=>{A.current&&A.current.traverse(D=>{(D.isMesh||D.isSprite)&&D.material&&D.material.colorWrite!==!1&&D.layers.enable(1)})},[g,o,l,T.museumHall]),ko((D,Y)=>{const Be=Math.min(Y,.05),ge=D.clock.elapsedTime;if(x.current&&(x.current.rotation.y+=Be*.42),R.current&&(R.current.rotation.x+=Be*.34),W.current&&(W.current.rotation.z-=Be*.28),i.current){const pe=e?Math.PI:0;w.current+=(pe-w.current)*Math.min(1,Be*6.5),i.current.rotation.y=w.current}for(let pe=0;pe<O.current.length;pe++){const eo=O.current[pe];eo&&(eo.rotation.z=Math.sin(ge*1.8+pe*1.4)*.085)}const fe=Q.current,ao=Math.min(1,Be*7);for(const pe of Object.keys(fe)){const eo=X.current===pe?1:0;fe[pe]+=(eo-fe[pe])*ao}k.intel.uniforms.uHover.value=fe.intel,k.code.uniforms.uHover.value=fe.codeVideo,k.expo.uniforms.uHover.value=fe.expoVideo;for(let pe=0;pe<k.banners.length;pe++)k.banners[pe].uniforms.uTime.value=ge,k.banners[pe].uniforms.uHover.value=fe.poster;for(let pe=0;pe<k.fanEn.length;pe++)k.fanEn[pe].uniforms.uHover.value=fe.brochure,k.fanZh[pe].uniforms.uHover.value=fe.brochure;for(let pe=0;pe<k.linkedin.length;pe++)k.linkedin[pe].uniforms.uHover.value=fe.linkedin;k.webDesk.uniforms.uHover.value=fe.web,k.webMob.uniforms.uHover.value=fe.web,S.gardenBamboo.uniforms.uTime.value=ge,S.gardenPine.uniforms.uTime.value=ge});const $=D=>({onPointerOver:Y=>{Y.buttons===0&&(Y.stopPropagation(),X.current=D,document.body.style.cursor="pointer",s&&s({key:D,x:Y.clientX,y:Y.clientY}))},onPointerMove:Y=>{Y.buttons===0&&(Y.stopPropagation(),s&&s({key:D,x:Y.clientX,y:Y.clientY}))},onPointerOut:Y=>{Y.stopPropagation(),X.current===D&&(X.current=null),document.body.style.cursor="grab",s&&s(null)},onClick:Y=>{Y.stopPropagation(),!(Y.delta>8)&&r&&r(D)}}),ae=ye.intel.placement,ee=ye.codeVideo.placement,te=ye.expoVideo.placement,je=ye.poster.placement,ie=ye.brochure.placement,ze=ye.linkedin.placement,Se=ye.web.placement,Me=[-1.03,-.515,0,.515,1.03],le=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:k.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:k.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:k.banners[2],yaw:0}],Ae=[{x:-2.4,mat:k.linkedin[0]},{x:0,mat:k.linkedin[1]},{x:2.4,mat:k.linkedin[2]}];return a.jsxs("group",{ref:A,name:"SevenInteractiveExhibits",children:[a.jsxs("group",{position:[ae.x,.89,ae.z],rotation:[0,ae.rotY,0],children:[a.jsx(vo,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:$("intel")}),a.jsxs("group",{scale:.92,children:[o?a.jsx("mesh",{geometry:o.geometry,material:o.material,raycast:N}):a.jsx(Zo,{parts:T.pavilion,materials:P,scale:.78}),a.jsxs("group",{position:[1.19,2.78,1.72],children:[a.jsx(Vo,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:f.rosewood,silkMat:f.darkTimber}),a.jsx("mesh",{position:[0,0,.028],material:k.intel,raycast:N,children:a.jsx("planeGeometry",{args:[2.96,1.79]})})]}),a.jsxs("group",{position:[-1.92,3.68,1.56],children:[a.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),a.jsx("mesh",{material:f.lantern,raycast:N,children:a.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),a.jsx("sprite",{scale:[1.15,1.15,1],material:f.lanternGlow,raycast:N})]}),[-2.72,2.72].map((D,Y)=>a.jsxs("group",{position:[D,4.02,1.72],children:[a.jsx("mesh",{position:[0,.25,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),a.jsx("mesh",{position:[0,.17,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),a.jsx("mesh",{material:f.lantern,raycast:N,children:a.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),a.jsx("mesh",{position:[0,-.17,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),a.jsx("mesh",{position:[0,-.29,0],material:f.crimson,raycast:N,children:a.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),a.jsx("sprite",{scale:[1.55,1.55,1],material:f.lanternGlow,raycast:N})]},Y)),a.jsx("pointLight",{position:[0,3.2,1.2],color:"#ff9b42",intensity:3.6,distance:9.5,decay:2})]})]}),a.jsxs("group",{position:[ee.x,.36,ee.z],rotation:[0,ee.rotY,0],children:[a.jsx(vo,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:$("codeVideo")}),a.jsx("mesh",{position:[0,.16,0],material:C,raycast:N,children:a.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),a.jsx("mesh",{position:[0,.88,0],material:C,raycast:N,children:a.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),a.jsx("mesh",{position:[0,1.06,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),a.jsx("mesh",{position:[0,1.92,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),a.jsxs("group",{position:[0,3.3,0],children:[a.jsx("mesh",{ref:x,material:f.bronze,raycast:N,children:a.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),a.jsx("mesh",{ref:R,material:f.bronze,rotation:[.6,.4,0],raycast:N,children:a.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),a.jsx("mesh",{ref:W,material:f.bronze,rotation:[1.2,.2,.8],raycast:N,children:a.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),a.jsx(Vo,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:f.bronze,silkMat:f.darkTimber}),a.jsx("mesh",{position:[0,0,.038],material:k.code,raycast:N,children:a.jsx("planeGeometry",{args:[2.24,1.26]})}),a.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:k.code,raycast:N,children:a.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.35,2.35].map((D,Y)=>a.jsxs("group",{position:[D,1.15,1.35],children:[a.jsx("mesh",{material:C,raycast:N,children:a.jsx("cylinderGeometry",{args:[.14,.2,.78,6]})}),a.jsx("mesh",{position:[0,.52,0],material:f.lantern,raycast:N,children:a.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),a.jsx("mesh",{position:[0,.72,0],material:f.bronze,raycast:N,children:a.jsx("coneGeometry",{args:[.28,.18,6]})})]},Y))]}),a.jsxs("group",{position:[te.x,.86,te.z],rotation:[0,te.rotY,0],children:[a.jsx(vo,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:$("expoVideo")}),a.jsx("mesh",{position:[0,-.82,0],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),a.jsxs("group",{scale:.92,children:[l&&a.jsx("mesh",{geometry:l.geometry,material:l.material,raycast:N}),a.jsxs("group",{position:[0,3.29,-1.88],children:[a.jsx(Vo,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:f.rosewood,silkMat:f.silkMount}),a.jsx("mesh",{position:[0,0,.036],material:k.expo,raycast:N,children:a.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((D,Y)=>a.jsxs("group",{position:[D,4.18,1.78],children:[a.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),a.jsx("mesh",{material:f.lantern,raycast:N,children:a.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),a.jsx("sprite",{scale:[1.45,1.45,1],material:f.lanternGlow,raycast:N})]},Y)),a.jsx("pointLight",{position:[0,3.6,1.5],color:"#ff993e",intensity:3.2,distance:9,decay:2})]})]}),a.jsxs("group",{position:[je.x,0,je.z],rotation:[0,je.rotY,0],children:[a.jsx(vo,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:$("poster")}),a.jsx("mesh",{position:[0,.18,.15],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),a.jsx("mesh",{position:[0,1.18,.15],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),a.jsx("mesh",{position:[0,.72,2.28],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[3.4,.28,.56]})}),a.jsx("mesh",{position:[0,.36,2.68],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[3.4,.28,.56]})}),le.map((D,Y)=>{const ge=1.24+D.poleH,fe=D.w+.58,ao=D.armDir*(fe*.52),pe=ge-.38-D.h*.5;return a.jsxs("group",{position:[D.x,0,D.z],rotation:[0,D.yaw,0],children:[a.jsx("mesh",{position:[0,1.24+.34,0],material:C,raycast:N,children:a.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((eo,zo)=>a.jsx("mesh",{position:[eo,1.24+.96,0],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[.1,1.28,.18]})},zo)),a.jsx("mesh",{position:[0,1.24+D.poleH*.5,0],material:f.rosewood,raycast:N,children:a.jsx("cylinderGeometry",{args:[.075,.125,D.poleH,10]})}),a.jsx("mesh",{position:[0,ge+.26,0],material:f.bronze,raycast:N,children:a.jsx("coneGeometry",{args:[.11,.52,8]})}),a.jsx("mesh",{position:[0,ge-.04,0],material:f.bronze,raycast:N,children:a.jsx("sphereGeometry",{args:[.12,8,8]})}),a.jsx("mesh",{position:[ao,ge-.34,0],rotation:[0,0,Math.PI*.5],material:f.rosewood,raycast:N,children:a.jsx("cylinderGeometry",{args:[.045,.055,fe,8]})}),a.jsx("mesh",{position:[D.armDir*(fe+.06),ge-.34,0],material:f.bronze,raycast:N,children:a.jsx("sphereGeometry",{args:[.075,8,8]})}),a.jsx("mesh",{position:[D.armDir*.44,ge-.72,0],rotation:[0,0,D.armDir*-.75],material:f.darkTimber,raycast:N,children:a.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),a.jsx("mesh",{position:[ao,pe,.03],material:D.mat,raycast:N,children:a.jsx("planeGeometry",{args:[D.w,D.h,10,18]})}),a.jsx("mesh",{position:[D.armDir*(fe-.06),ge-.78,0],material:f.crimson,raycast:N,children:a.jsx("cylinderGeometry",{args:[.025,.045,.76,6]})})]},Y)}),a.jsxs("group",{position:[-4.25,1.56,1.35],children:[a.jsx("mesh",{material:C,raycast:N,children:a.jsx("cylinderGeometry",{args:[.14,.2,.72,6]})}),a.jsx("mesh",{position:[0,.5,0],material:f.lantern,raycast:N,children:a.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),a.jsx("mesh",{position:[0,.7,0],material:f.bronze,raycast:N,children:a.jsx("coneGeometry",{args:[.28,.18,6]})})]})]}),a.jsxs("group",{position:[ie.x,-.35,ie.z],rotation:[0,ie.rotY,0],children:[a.jsx(vo,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:$("brochure")}),g?a.jsx("mesh",{geometry:g.geometry,material:g.material,scale:[1.04,.72,.94],raycast:N}):a.jsx(Zo,{parts:T.stoneBridge,materials:P,scale:[1.06,.75,.94]}),a.jsxs("group",{position:[0,5.02,0],scale:.86,children:[a.jsx("mesh",{position:[0,.16,0],material:C,raycast:N,children:a.jsx("boxGeometry",{args:[2.25,.32,.68]})}),a.jsx("mesh",{position:[0,.38,0],material:f.rosewood,raycast:N,children:a.jsx("boxGeometry",{args:[1.55,.16,.38]})}),a.jsxs("group",{ref:i,position:[0,.62,0],children:[a.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((D,Y)=>a.jsx("mesh",{position:[Math.sin(D)*1.34,Math.cos(D)*1.34,0],rotation:[0,0,-D],material:f.rosewood,raycast:N,children:a.jsx("boxGeometry",{args:[.1,2.72,.06]})},Y)),Me.map((D,Y)=>{const Be=Y%2===0?.015:-.015;return a.jsxs("group",{position:[0,0,Be],rotation:[0,0,-D],children:[a.jsx("mesh",{position:[0,.72,-.012],material:f.bambooRib,raycast:N,children:a.jsx("boxGeometry",{args:[.045,1.44,.024]})}),a.jsx("mesh",{geometry:y,position:[0,0,.012],material:k.fanEn[Y],raycast:N}),a.jsx("mesh",{geometry:y,position:[0,0,-.012],rotation:[0,Math.PI,0],material:k.fanZh[Y],raycast:N})]},Y)})]})]})]}),a.jsxs("group",{position:[ze.x,0,ze.z],rotation:[0,ze.rotY,0],children:[a.jsx(vo,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:$("linkedin")}),v?a.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:v.geometry,material:v.material,raycast:N}):a.jsx(Zo,{parts:T.corridorBridge,materials:P,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([D,Y,Be],ge)=>a.jsxs("group",{ref:fe=>{O.current[ge]=fe},position:[D,Y,Be],children:[a.jsx("mesh",{position:[0,-.22,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),a.jsx("mesh",{position:[0,-.52,0],material:f.bronze,raycast:N,children:a.jsx("coneGeometry",{args:[.15,.3,8]})}),a.jsx("mesh",{position:[0,-.8,0],material:f.crimson,raycast:N,children:a.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ge)),Ae.map((D,Y)=>a.jsxs("group",{position:[D.x,4.46,0],scale:.72,children:[[-.58,.58].map((Be,ge)=>a.jsx("mesh",{position:[Be,1.06,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ge)),a.jsx(Vo,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:f.rosewood,silkMat:f.silkMount}),a.jsx("mesh",{position:[0,0,.06],material:D.mat,raycast:N,children:a.jsx("planeGeometry",{args:[1.42,1.42]})}),a.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:D.mat,raycast:N,children:a.jsx("planeGeometry",{args:[1.42,1.42]})}),a.jsx("mesh",{position:[0,-.94,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),a.jsx("mesh",{position:[0,-1.12,0],material:f.crimson,raycast:N,children:a.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},Y)),[-3.85,3.85].map((D,Y)=>a.jsxs("group",{position:[D,4.82,1.78],children:[a.jsx("mesh",{position:[0,.26,0],material:f.bronze,raycast:N,children:a.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),a.jsx("mesh",{material:f.lantern,raycast:N,children:a.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),a.jsx("sprite",{scale:[1.45,1.45,1],material:f.lanternGlow,raycast:N})]},Y)),a.jsx("pointLight",{position:[0,4.1,.8],color:"#ff9c44",intensity:2.8,distance:8.5,decay:2})]}),a.jsxs("group",{position:[Se.x,0,Se.z],rotation:[0,Se.rotY,0],children:[a.jsx(vo,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:$("web")}),a.jsxs("group",{scale:1.06,children:[a.jsx(Zo,{parts:T.museumHall,materials:S}),a.jsx("mesh",{position:[-2.1,3.3,-3.32],material:k.webDesk,raycast:N,children:a.jsx("planeGeometry",{args:[4.3,2.5]})}),a.jsx("mesh",{position:[-2.1,3.3,-3.22],material:f.museumGlass,raycast:N,children:a.jsx("planeGeometry",{args:[4.34,2.54]})}),a.jsx("mesh",{position:[-7.65,3.26,-3.52],material:k.webMob,raycast:N,children:a.jsx("planeGeometry",{args:[1.48,2.42]})}),a.jsx("mesh",{position:[-7.65,3.26,-3.42],material:f.museumGlass,raycast:N,children:a.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:S.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:S.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:S.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:S.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:S.gardenBamboo}].map((D,Y)=>a.jsxs("group",{position:D.pos,rotation:[0,Y*.9,0],children:[a.jsx("mesh",{position:[0,D.h*.5,0],material:D.mat,raycast:N,children:a.jsx("planeGeometry",{args:[D.w,D.h]})}),a.jsx("mesh",{position:[0,D.h*.5,0],rotation:[0,Math.PI*.52,0],material:D.mat,raycast:N,children:a.jsx("planeGeometry",{args:[D.w,D.h]})})]},Y))]})]})]})}const Zs=Dt.memo(Os);oe.preload("assets/models/hy-stone-bridge.glb?v=warm3",oo);oe.preload("assets/models/hy-exhibit-pavilion.glb?v=warm3",oo);oe.preload("assets/models/hy-opera-stage.glb?v=warm3",oo);oe.preload("assets/models/hy-corridor-bridge.glb",oo);const Vs=new dt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Xs({quality:e}){const{gl:s,scene:r,camera:n}=Ko(),c=B.useRef(),u=B.useMemo(()=>Ss(null),[]),d=B.useMemo(()=>ks(),[]);B.useEffect(()=>{let m=!1,C=null;return new ds().load("assets/textures/jiangnan/water_ripple_normal.webp",o=>{if(m){o.dispose();return}o.wrapS=Ne,o.wrapT=Ne,o.colorSpace=_t,o.anisotropy=4,o.needsUpdate=!0,C=o,u.uniforms.uNormalMap.value=o,u.uniforms.uHasNormalMap.value=1}),()=>{m=!0,C&&C.dispose()}},[u]),B.useEffect(()=>()=>{u.dispose(),d.dispose()},[u,d]);const p=B.useMemo(()=>{if(e==="low")return null;const m=e==="high"?384:256,C=new ms(m,m,{minFilter:Wt,magFilter:Wt,format:fs,depthBuffer:!0,stencilBuffer:!1}),g=new ps;g.layers.set(1);const o=new be,l=new be,v=new be,S=new dt;return{rt:C,virtualCam:g,lookDir:o,target:l,up:v,reflMatrix:S}},[e]);B.useEffect(()=>(p?(u.uniforms.uReflectMap.value=p.rt.texture,u.uniforms.uUseReflect.value=1):(u.uniforms.uReflectMap.value=null,u.uniforms.uUseReflect.value=0),()=>{p&&p.rt.dispose()}),[p,u]);const b=e==="high"?520:e==="medium"?280:140,P=B.useMemo(()=>{const m=new ft(.022,1.35),C=new hs;C.index=m.index,C.attributes.position=m.attributes.position;const g=new Float32Array(b*3),o=new Float32Array(b);for(let l=0;l<b;l++)g[l*3+0]=(Math.random()-.5)*68,g[l*3+1]=Math.random()*28,g[l*3+2]=(Math.random()-.5)*68,o[l]=15+Math.random()*8.5;return C.setAttribute("aOffset",new To(g,3)),C.setAttribute("aSpeed",new To(o,1)),C.instanceCount=b,m.dispose(),C},[b]);return B.useEffect(()=>()=>P.dispose(),[P]),ko(m=>{const C=m.clock.elapsedTime;u.uniforms.uTime.value=C,d.uniforms.uTime.value=C,d.uniforms.uCamPos.value.copy(n.position);const g=u.uniforms.uBoatPos.value;for(let y=0;y<3;y++){const f=xo[y];f&&f.active?g[y].set(f.x,f.z,f.dirX,f.dirZ):g[y].set(0,999,0,-1)}if(!p||!c.current)return;const{rt:o,virtualCam:l,lookDir:v,target:S,up:T,reflMatrix:z}=p;l.fov=n.fov,l.aspect=n.aspect,l.near=n.near,l.far=Math.min(n.far,135),l.updateProjectionMatrix(),l.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(v),S.copy(n.position).add(v),S.y=-S.y,T.set(0,1,0).applyQuaternion(n.quaternion),T.y=-T.y,l.up.copy(T),l.lookAt(S),l.updateMatrixWorld(),l.updateMatrixWorld(!0),z.copy(Vs),z.multiply(l.projectionMatrix),z.multiply(l.matrixWorldInverse),u.uniforms.uReflectMatrix.value.copy(z),c.current.visible=!1;const G=s.getRenderTarget();s.setRenderTarget(o),s.clear(),s.render(r,l),s.setRenderTarget(G),c.current.visible=!0}),a.jsx("group",{name:"CanalWaterAndRain",children:a.jsx("mesh",{ref:c,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:u,renderOrder:1,children:a.jsx("planeGeometry",{args:[360,640,1,1]})})})}function Js({ctrlRef:e,scrollEntered:s,onWaypointChange:r,onCruiseChange:n,onOverviewChange:c,onReady:u}){const{camera:d,gl:p}=Ko(),b=B.useRef({currentPos:new be(...ye.vista.pos),currentTarget:new be(...ye.vista.target),goalPos:new be(...ye.vista.pos),goalTarget:new be(...ye.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),P=()=>{const o=b.current,l=o.goalPos.clone().sub(o.goalTarget);o.orbitRadius=Math.max(8,Math.min(245,l.length())),o.orbitYaw=Math.atan2(l.x,l.z),o.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,l.y/o.orbitRadius)))},m=o=>{const l=Math.max(0,Math.min(1,(o.y-12)/55)),v=-86-l*100,S=74+l*105;o.z=Math.max(v,Math.min(S,o.z));const T=ue(o.z),z=o.x-T,G=Math.abs(z),y=24+l*145;G>y&&(o.x=T+Math.sign(z)*y);const f=Math.max(0,(Math.abs(o.x-T)-16)/22),k=f>0?4.5+f*24:2.2,A=Math.max(k,Ee(o.x,o.z)+1.6);o.y<A&&(o.y=A),o.y>175&&(o.y=175)};B.useEffect(()=>{d.position.set(...ye.vista.pos),d.lookAt(...ye.vista.target),P(),u&&u()},[d,u]),B.useImperativeHandle(e,()=>({playEntrance:()=>{const o=b.current;o.isCruise=!1,o.isOverview=!1,o.currentPos.set(ye.vista.pos[0],ye.vista.pos[1]+5.5,ye.vista.pos[2]+15),o.currentTarget.set(ye.vista.target[0],ye.vista.target[1]+2.5,ye.vista.target[2]),o.goalPos.set(...ye.vista.pos),o.goalTarget.set(...ye.vista.target),o.isFlying=!0,P()},flyTo:o=>{const l=ye[o]||ye.vista,v=b.current;v.isCruise=!1,v.isOverview=o==="overview",v.goalPos.set(...l.pos),v.goalTarget.set(...l.target),v.isFlying=!0,P()},setCruise:o=>{const l=b.current;l.isOverview=!1,l.isCruise=o,o&&(l.isFlying=!1,l.cruiseT=0)},setOverview:o=>{const l=b.current;l.isCruise=!1,l.isOverview=o;const v=o?ye.overview:ye.vista;l.goalPos.set(...v.pos),l.goalTarget.set(...v.target),l.isFlying=!0,P()}}),[]),B.useEffect(()=>{const o=p.domElement;o.style.cursor="grab";const l=A=>{if(!s||A.button!==0)return;const x=b.current;x.isDragging=!0,x.lastX=A.clientX,x.lastY=A.clientY,x.isFlying=!1,x.isCruise&&(x.isCruise=!1,n&&n(!1)),x.isOverview&&(x.isOverview=!1,c&&c(!1)),P(),o.style.cursor="grabbing"},v=A=>{const x=b.current;if(!x.isDragging)return;const R=A.clientX-x.lastX,W=A.clientY-x.lastY;x.lastX=A.clientX,x.lastY=A.clientY,x.orbitYaw-=R*.0052,x.orbitPitch=Math.max(.06,Math.min(1.18,x.orbitPitch+W*.0042));const i=Math.cos(x.orbitPitch);x.goalPos.set(x.goalTarget.x+Math.sin(x.orbitYaw)*i*x.orbitRadius,x.goalTarget.y+Math.sin(x.orbitPitch)*x.orbitRadius,x.goalTarget.z+Math.cos(x.orbitYaw)*i*x.orbitRadius),m(x.goalPos)},S=()=>{b.current.isDragging=!1,o.style.cursor="grab"},T=A=>{if(!s)return;A.preventDefault();const x=b.current;x.isFlying=!1,x.isCruise&&(x.isCruise=!1,n&&n(!1)),P();const R=A.deltaY<0,W=Math.min(5.5,Math.abs(A.deltaY)*.022);if(R&&x.orbitRadius<=16){const w=x.goalTarget.clone().sub(x.goalPos);w.y*=.25,w.lengthSq()>1e-4&&(w.normalize().multiplyScalar(W),x.goalPos.z+w.z>-34&&(x.goalPos.add(w),x.goalTarget.add(w),x.goalPos.y=Math.max(4.6,x.goalPos.y),m(x.goalPos),P()));return}if(!R&&x.goalTarget.z<-12&&x.orbitRadius>=22){const w=x.goalPos.clone().sub(x.goalTarget);w.y*=.25,w.lengthSq()>1e-4&&(w.normalize().multiplyScalar(W),x.goalPos.add(w),x.goalTarget.add(w),x.goalTarget.z>-8&&(x.goalTarget.z=-8),m(x.goalPos),P());return}x.orbitRadius=Math.max(12,Math.min(245,x.orbitRadius*(1+A.deltaY*.00105)));const i=Math.cos(x.orbitPitch);x.goalPos.set(x.goalTarget.x+Math.sin(x.orbitYaw)*i*x.orbitRadius,x.goalTarget.y+Math.sin(x.orbitPitch)*x.orbitRadius,x.goalTarget.z+Math.cos(x.orbitYaw)*i*x.orbitRadius),m(x.goalPos)};let z=0;const G=(A,x)=>Math.hypot(A.clientX-x.clientX,A.clientY-x.clientY),y=A=>{if(!s)return;const x=b.current;x.isFlying=!1,x.isCruise&&(x.isCruise=!1,n&&n(!1)),x.isOverview&&(x.isOverview=!1,c&&c(!1)),P(),A.touches.length===1?(x.isDragging=!0,x.lastX=A.touches[0].clientX,x.lastY=A.touches[0].clientY,z=0):A.touches.length>=2&&(x.isDragging=!1,z=G(A.touches[0],A.touches[1]))},f=A=>{if(!s)return;const x=b.current;if(A.touches.length>=2&&z>0){A.preventDefault();const R=G(A.touches[0],A.touches[1]),W=z/Math.max(10,R);z=R,x.orbitRadius=Math.max(9,Math.min(245,x.orbitRadius*W));const i=Math.cos(x.orbitPitch);x.goalPos.set(x.goalTarget.x+Math.sin(x.orbitYaw)*i*x.orbitRadius,x.goalTarget.y+Math.sin(x.orbitPitch)*x.orbitRadius,x.goalTarget.z+Math.cos(x.orbitYaw)*i*x.orbitRadius),m(x.goalPos)}},k=A=>{A.touches.length<2&&(z=0),A.touches.length===0&&(b.current.isDragging=!1)};return o.addEventListener("pointerdown",l),window.addEventListener("pointermove",v),window.addEventListener("pointerup",S),o.addEventListener("wheel",T,{passive:!1}),o.addEventListener("touchstart",y,{passive:!0}),o.addEventListener("touchmove",f,{passive:!1}),o.addEventListener("touchend",k,{passive:!0}),()=>{o.removeEventListener("pointerdown",l),window.removeEventListener("pointermove",v),window.removeEventListener("pointerup",S),o.removeEventListener("wheel",T),o.removeEventListener("touchstart",y),o.removeEventListener("touchmove",f),o.removeEventListener("touchend",k)}},[p,s,n,c]);const C=B.useMemo(()=>{const o=[new be(...ye.vista.pos),...Po.map(v=>new be(...ye[v].pos))],l=[new be(...ye.vista.target),...Po.map(v=>new be(...ye[v].target))];return{pos:new ct(o),look:new ct(l)}},[]),g=B.useRef(-1);return ko((o,l)=>{const v=b.current,S=Math.min(l,.05);if(v.isCruise){v.cruiseT=(v.cruiseT+S*.022)%1,C.pos.getPointAt(v.cruiseT,v.goalPos),C.look.getPointAt(v.cruiseT,v.goalTarget);const y=Math.min(Po.length-1,Math.floor(v.cruiseT*Po.length));y!==g.current&&(g.current=y,r&&r(Po[y]))}const T=v.isDragging?11.5:v.isFlying?4.4:6,z=1-Math.exp(-T*S);v.currentPos.lerp(v.goalPos,z),v.currentTarget.lerp(v.goalTarget,z);const G=!v.isDragging&&!v.isCruise&&!v.isOverview?Math.sin(o.clock.elapsedTime*.45)*.08:0;d.position.set(v.currentPos.x,v.currentPos.y+G,v.currentPos.z),d.lookAt(v.currentTarget)}),null}function Ks(){const{gl:e,scene:s,camera:r}=Ko(),n=B.useRef(!1);return B.useEffect(()=>{if(n.current)return;const c=setTimeout(()=>{if(!n.current){n.current=!0;try{e.compile(s,r)}catch{}}},180);return()=>clearTimeout(c)},[e,s,r]),null}function qs(e,s=1){if(typeof window>"u")return 1;const r=e==="high"?21e5:e==="medium"?135e4:85e4,n=Math.max(1,window.innerWidth*window.innerHeight),c=Math.sqrt(r/n),u=e==="high"?1.65:e==="medium"?1.25:1,d=window.devicePixelRatio||1,p=Math.min(d,u,c)*s;return Math.max(.75,Math.min(1.65,Number(p.toFixed(2))))}const $s=B.forwardRef(function({quality:s,paused:r,scrollEntered:n,bridgeFanFlipped:c,onReady:u,onWaypointChange:d,onCruiseChange:p,onOverviewChange:b,onHoverArtifact:P,onClickArtifact:m,onAutoDowngrade:C},g){const o=B.useRef(null),l=B.useRef(!1),[v,S]=B.useState(1);B.useImperativeHandle(g,()=>({playEntrance:()=>o.current&&o.current.playEntrance(),flyTo:z=>o.current&&o.current.flyTo(z),setCruise:z=>o.current&&o.current.setCruise(z),setOverview:z=>o.current&&o.current.setOverview(z)}));const T=qs(s,v);return a.jsxs(gs,{dpr:T,frameloop:r?"never":"always",shadows:!1,gl:{antialias:s!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.4,far:980,position:ye.vista.pos},onCreated:({gl:z,scene:G})=>{z.toneMapping=xs,z.toneMappingExposure=.96,z.outputColorSpace=Fe,G.background=null,G.fog=new ys("#9fb2ba",95e-5)},children:[a.jsx(vs,{bounds:()=>[32,54],onChange:({factor:z})=>{S(.8+z*.2)},onDecline:()=>{if(l.current||s==="low")return;l.current=!0,C&&C(s==="high"?"medium":"low")}}),a.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:z=>z.layers.enable(1)}),a.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:z=>z.layers.enable(1)}),a.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:z=>z.layers.enable(1)}),a.jsx(Js,{ctrlRef:o,scrollEntered:n,onWaypointChange:d,onCruiseChange:p,onOverviewChange:b,onReady:u}),a.jsx(Xs,{quality:s}),a.jsx(Ks,{}),a.jsx(B.Suspense,{fallback:null,children:a.jsx(As,{quality:s})}),a.jsx(B.Suspense,{fallback:null,children:a.jsx(Zs,{bridgeFanFlipped:c,onHoverArtifact:P,onClickArtifact:m})}),a.jsx(B.Suspense,{fallback:null,children:a.jsx(Ns,{quality:s})})]})}),ta=Dt.memo($s);export{ta as default};
