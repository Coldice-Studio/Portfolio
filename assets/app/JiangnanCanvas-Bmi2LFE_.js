import{C as $,S as qe,V as Qt,M as mo,a as ge,B as ss,D as Ae,b as Te,d as Ye,F as Bo,e as po,u as Jt,f as Wt,r as _,E as as,g as Ie,h as jo,N as Do,P as ns,i as rs,k as ke,l as ho,m as St,j as a,I as jt,n as Ke,O as mt,o as ot,p as Pe,q as Xe,s as Mt,t as go,v as te,w as Qe,x as is,L as ls,y as vo,A as xo,z as Ho,T as cs,G as us,H as Yt,J as uo,K as ds,Q as To,U as Yo,R as yo,W as fs,X as ms,Y as ps,Z as hs,$ as Ro,a0 as gs,a1 as vs,a2 as xs,a3 as ys,a4 as ws,a5 as bs,a6 as zs}from"./vendor-three-x6q4xSFw.js";import{A as Ct}from"./index-DVdulClQ.js";const X=.92,Ms=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],Ss=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Lo(e,o){if(o>=e[0][0])return e[0][1];const l=e.length-1;if(o<=e[l][0])return e[l][1];for(let n=0;n<l;n++){const c=e[n][0],m=e[n+1][0];if(o<=c&&o>=m){const u=(c-o)/(c-m),h=u<.14?.5*(u/.14)*(u/.14)*.28:u>.86?1-.5*((1-u)/.14)*((1-u)/.14)*.28:u;return e[n][1]+(e[n+1][1]-e[n][1])*h}}return e[l][1]}function Tt(e){return Lo(Ms,e)}function Rt(e){return Lo(Ss,e)}function ue(e){return .5*(Tt(e)+Rt(e))}function Ce(e){return .5*(Rt(e)-Tt(e))}function Zt(e){const l=ue(e-.6)-ue(e+.6);return Math.atan2(l,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function Ze(e,o){const l=Math.max(0,o),n=Math.min(1,l/10),c=n*n*(3-2*n),m=Math.sin(l*e.curveFreq+e.phase)-Math.sin(e.phase),u=Math.sin(l*e.curveFreq2+e.phase2)-Math.sin(e.phase2),h=Math.max(0,(l-18)/88),x=(e.outerSweep||0)*h*h;return e.z+c*(l*e.drift+e.curveAmp*m+e.curveAmp2*u+x)}function ft(e,o){const l=Math.max(0,o);if(l>=e.length)return 0;const n=1-.24*Math.min(1,l/(e.length*.72)),c=Math.sin(l*.11+e.phase*1.3)*e.widthWave,m=Math.max(.76,e.halfW*n+c),u=34;if(l>e.length-u){const h=Math.max(0,(e.length-l)/u),x=h*h*(3-2*h);return m*x}return m}const Je=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function yt(e,o){const l=Re[e.parentIdx],n=Ze(l,e.startD),c=Math.max(0,o-e.startD),m=c*c/(c+10),u=Math.sin(c*e.freq1+e.phase)-Math.sin(e.phase),h=Math.sin(c*e.freq2+e.phase2)-Math.sin(e.phase2),x=c/78,j=(e.outerSweep||0)*x*x;return n+e.dirZ*(m*e.forkSlope)+e.bendAmp*u+e.bendAmp2*h+j}function wt(e,o){if(o>=e.endD)return 0;const l=Math.max(0,o-e.startD),n=1-.22*Math.min(1,l/((e.endD-e.startD)*.72)),c=Math.max(.62,e.halfW*n+Math.sin(l*.14+e.phase)*.1),m=28;if(o>e.endD-m){const u=Math.max(0,(e.endD-o)/m),h=u*u*(3-2*u);return c*h}return c}function eo(e,o){const l=Re[e.parentIdx],n=ue(l.z),c=Ce(l.z),m=yt(e,o);return{x:n+l.side*(c+o),z:m,hw:wt(e,o),side:l.side,d:o}}function rt(e,o,l,n=0){const c=Re[e],m=ue(c.z),u=Ce(c.z),h=(o-m)*c.side-u;if(h>=-.8&&h<=c.length+n){const x=Ze(c,Math.max(0,h)),j=ft(c,Math.max(0,h));if(j>.08&&Math.abs(l-x)<=j+n)return!0}return!1}function it(e,o,l,n=0){const c=Je[e],m=Re[c.parentIdx],u=ue(m.z),h=Ce(m.z),x=(o-u)*m.side-h;if(x>=c.startD-1&&x<=c.endD+n){const j=Math.max(c.startD,x),p=yt(c,j),M=wt(c,j);if(M>.08&&Math.abs(l-p)<=M+n)return!0}return!1}function dt(e,o,l=0){for(let n=0;n<Re.length;n++)if(rt(n,e,o,l))return!0;for(let n=0;n<Je.length;n++)if(it(n,e,o,l))return!0;return!1}function Ne(e,o){const l=Tt(o),n=Rt(o);if(e>=l&&e<=n)return-1.65;const c=e>n?e-n:l-e;if(c<=72)return X;const m=Math.min(1,(c-72)/18),u=m*m*(3-2*m),h=X*(1-u)+.52*u;if(c<=190)return h;const x=Math.min(1,(c-190)/85);return h+x*x*2.8}function ce(e,o,l=5.4){const n=ue(e),c=Ce(e),m=n+o*(c+l),u=Zt(e),h=(o>0?-Math.PI*.5:Math.PI*.5)-u*.75,x=Ne(m,e);return{x:m,y:x,z:e,rotY:h,side:o}}function to(e,o=5,l=5.2){const n=ue(e.z+l),c=Ce(e.z+l);return[n-e.side*Math.min(c-1.8,3.6),o,e.z+l]}function ks(){const o={...ce(48,1,4.15),rotY:-.22},l=ce(43.5,-1,2.55),n=ce(26.5,1,2.45),c=ce(1.5,-1,2.15),m=15,u={x:ue(m),y:0,z:m,rotY:-Zt(m),side:0},h=-14.5,x={x:ue(h),y:.92,z:h,rotY:-Zt(h),side:0},j=-43,p={x:ue(j),y:1.05,z:j,rotY:0,side:0};return{vista:{pos:[ue(60.5)+.3,5.8,60.5],target:[ue(15)-.6,3.8,-6],anchor:[ue(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[o.x-1.35,3.35,o.z+8.4],target:[o.x+.45,3.1,o.z+.4],anchor:[o.x,o.y,o.z],placement:o},codeVideo:{pos:to(l,4.2,5.2),target:[l.x,3.4,l.z],anchor:[l.x,l.y,l.z],placement:l},expoVideo:{pos:to(n,4.3,6.2),target:[n.x,3.85,n.z],anchor:[n.x,n.y,n.z],placement:n},poster:{pos:to(c,4.9,8.2),target:[c.x,4.8,c.z],anchor:[c.x,c.y,c.z],placement:c},brochure:{pos:[u.x+.3,6.4,u.z+13.8],target:[u.x,5.6,u.z],anchor:[u.x,u.y,u.z],placement:u},linkedin:{pos:[x.x+.3,4.4,x.z+13],target:[x.x,3.7,x.z],anchor:[x.x,x.y,x.z],placement:x},web:{pos:[p.x-1.2,4.9,p.z+19.6],target:[p.x+.4,4.1,p.z-1.6],anchor:[p.x,p.y,p.z],placement:p}}}const Be=ks(),vt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],wo=.0024,De={skyZenith:new $("#798f99"),skyMid:new $("#94a8b1"),skyHorizon:new $("#b3c3ca"),fogColor:new $("#9fb2ba"),mistColor:new $("#b4c4cb"),waterDeep:new $("#142523"),waterMid:new $("#223835"),waterSkyTint:new $("#b6cad3")},st=`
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
`;let oo=null;function bo(){if(oo)return oo;if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=64,e.height=64;const o=e.getContext("2d"),l=o.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(255, 224, 158, 0.95)"),l.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),l.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),l.addColorStop(1,"rgba(220, 96, 24, 0.0)"),o.fillStyle=l,o.fillRect(0,0,64,64);const n=new po(e);return n.colorSpace=Te,n.needsUpdate=!0,oo=n,n}function Kt(e,{fogStart:o=20,fogEnd:l=305,waterDamp:n=.28,brightness:c=1.06,colorTint:m="#ffffff",plasterLift:u=1,bluestoneMap:h=null,floorBlendMaxY:x=-1,cacheKey:j="hy-ink-pbr-rain-v1"}={}){const p=e.clone();p.side=Ae,p.fog=!1,p.metalnessMap=null,p.metalness=0,p.roughness=.88,p.envMapIntensity=1.65,p.map&&(p.map.colorSpace=Te,p.map.anisotropy=4,p.map.needsUpdate=!0),p.normalMap&&(p.normalScale=new Ye(.88,.88));const M=!!(h&&x>0);return p.customProgramCacheKey=()=>M?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",p.onBeforeCompile=v=>{v.uniforms.uHyFogColor={value:De.fogColor},v.uniforms.uHyFogStart={value:o},v.uniforms.uHyFogEnd={value:l},v.uniforms.uHyWaterDamp={value:n},v.uniforms.uHyBrightness={value:c},v.uniforms.uHyColorTint={value:new $(m)},v.uniforms.uHyPlasterLift={value:u},v.uniforms.uHyFloorStoneMap={value:h||p.map},v.uniforms.uHyFloorMaxY={value:M?x:-99},v.uniforms.uHyStoneTint={value:new $("#737a78")},v.vertexShader=v.vertexShader.replace("#include <common>",`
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
        `),v.fragmentShader=v.fragmentShader.replace("#include <common>",`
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
        `)},p.needsUpdate=!0,p}function Cs(e=null){return new qe({side:ss,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:e},uHasSkyMap:{value:e?1:0},uZenith:{value:De.skyZenith},uHorizon:{value:De.skyHorizon},uFogColor:{value:De.fogColor}},vertexShader:`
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
    `})}function ut({map:e=null,baseColor:o="#ffffff",uvScale:l=1,wetnessStrength:n=.36,mossTint:c="#3d4c41",aoStrength:m=.85,aoFloor:u=.48,fogStart:h=20,fogEnd:x=305,isInstanced:j=!1,worldTriplanar:p=!1,side:M=Bo}){const v={};return j&&(v.USE_INSTANCE_SEED=""),p&&(v.USE_WORLD_TRIPLANAR=""),new qe({side:M,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uBaseColor:{value:new $(o)},uUvScale:{value:l},uWetness:{value:n},uMossTint:{value:new $(c)},uAoStrength:{value:m},uAoFloor:{value:u},uFogColor:{value:De.fogColor},uFogStart:{value:h},uFogEnd:{value:x}},defines:v,vertexShader:`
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
    `})}function xt({map:e,tint:o="#5b6e56",swayAmp:l=.15,fogStart:n=20,fogEnd:c=280}){return new qe({side:Ae,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:e},uTime:{value:0},uTint:{value:new $(o)},uSwayAmp:{value:l},uFogColor:{value:De.fogColor},uFogStart:{value:n},uFogEnd:{value:c}},vertexShader:`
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
    `})}function so({vegColor:e="#33423d",rockColor:o="#485654",crestColor:l="#5c6a6a",rockStrength:n=.48,footMinY:c=1.5,footMaxY:m=10.5,waistMinY:u=7,waistMaxY:h=18.5,wispOpacity:x=.32,wispSpeed:j=.007,layerFade:p=.08,brushScale:M=.042}){return new qe({uniforms:{uTime:{value:0},uVegColor:{value:new $(e)},uRockColor:{value:new $(o)},uCrestColor:{value:new $(l)},uRockStrength:{value:n},uFogColor:{value:De.fogColor},uCloudColor:{value:De.mistColor},uFogDensity:{value:wo},uFootMinY:{value:c},uFootMaxY:{value:m},uWaistMinY:{value:u},uWaistMaxY:{value:h},uWispOpacity:{value:x},uWispSpeed:{value:j},uLayerFade:{value:p},uBrushScale:{value:M}},vertexShader:`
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
    `})}function ct(e,{side:o=Bo,softenAmount:l=.72,fogBoost:n=1.15,shade:c=.62,desat:m=.36,paperTint:u="#d8ceb8",opacity:h=1,circularMask:x=!1}={}){return new qe({side:o,transparent:h<.99||x,depthWrite:h>=.99&&!x,uniforms:{uMap:{value:e},uFogColor:{value:De.fogColor},uFogDensity:{value:wo},uSoftenAmount:{value:l},uFogBoost:{value:n},uShade:{value:c},uDesat:{value:m},uPaperTint:{value:new $(u)},uHover:{value:0},uOpacity:{value:h},uCircular:{value:x?1:0}},vertexShader:`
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
    `})}function ao(e,{phase:o=0,swayAmp:l=.14,softenAmount:n=.5,fogBoost:c=1.05,shade:m=.72,desat:u=.24,paperTint:h="#ded6c3"}={}){return new qe({side:Ae,uniforms:{uMap:{value:e},uTime:{value:0},uPhase:{value:o},uSwayAmp:{value:l},uFogColor:{value:De.fogColor},uFogDensity:{value:wo},uSoftenAmount:{value:n},uFogBoost:{value:c},uShade:{value:m},uDesat:{value:u},uPaperTint:{value:new $(h)},uHover:{value:0}},vertexShader:`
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
    `})}function Lt(e=.46,o=.008,l=!0){return new qe({transparent:!0,depthWrite:!1,side:Ae,uniforms:{uTime:{value:0},uColor:{value:De.mistColor},uOpacity:{value:e},uSpeed:{value:o},uPeriodic:{value:l?1:0}},vertexShader:`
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
    `})}function Ps(e=null){return new qe({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new mo},uNormalMap:{value:e},uHasNormalMap:{value:e?1:0},uBoatPos:{value:[new Qt(0,999,0,-1),new Qt(0,999,0,-1),new Qt(0,999,0,-1)]},uDeepColor:{value:De.waterDeep},uMidColor:{value:De.waterMid},uSkyColor:{value:De.waterSkyTint},uFogColor:{value:De.fogColor}},vertexShader:`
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
    `})}function Ws(){return new qe({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new ge},uColor:{value:new $("#e6ecee")}},vertexShader:`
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
    `})}function Fo(e){const c=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],m=c.length-1,u=[],h=[],x=[],j=[],p=[];for(let r=0;r<=268;r++){const P=230+-590*(r/268),i=ue(P),k=Ce(P);for(let g=0;g<=m;g++){const F=c[g],w=i+e*(k+F);let d;g===0?d=-1.65:g===1?d=-1.25:d=Ne(w,P),u.push(w,d,P);const z=g<=1?(d-X)/2.5:F/2.5,B=P/2.5;h.push(z,B),x.push(Math.max(0,F)),j.push(1)}}const M=m+1;for(let r=0;r<268;r++)for(let f=0;f<m;f++){const P=r*M+f,i=P+1,k=P+M,g=k+1;if(f>=2&&c[f]<=136){const F=.25*(u[P*3]+u[i*3]+u[k*3]+u[g*3]),w=.25*(u[P*3+2]+u[i*3+2]+u[k*3+2]+u[g*3+2]);if(dt(F,w,.65)||dt(u[P*3],u[P*3+2],.15)||dt(u[i*3],u[i*3+2],.15)||dt(u[k*3],u[k*3+2],.15)||dt(u[g*3],u[g*3+2],.15))continue}e>0?p.push(P,i,k,i,g,k):p.push(P,k,i,i,k,g)}const v=new ot;return v.setAttribute("position",new Pe(u,3)),v.setAttribute("uv",new Pe(h,2)),v.setAttribute("aBankDist",new Pe(x,1)),v.setAttribute("aCreekEdge",new Pe(j,1)),v.setIndex(p),v.computeVertexNormals(),v}function _o(e){const c=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],m=c.length,u=[],h=[],x=[];for(let p=0;p<=96;p++){const v=51+-83*(p/96),r=ue(v),f=Ce(v);for(let P=0;P<m;P++){const[i,k]=c[P],g=r+e*(f+i);u.push(g,k,v),h.push(P/(m-1),v/2.2)}}for(let p=0;p<96;p++){const M=51+-83*((p+.5)/96);let v=!1;for(let r=0;r<Re.length;r++){const f=Re[r];if(f.side===e&&Math.abs(M-f.z)<f.halfW+.35){v=!0;break}}if(!v)for(let r=0;r<m-1;r++){const f=p*m+r,P=f+1,i=f+m,k=i+1;e>0?x.push(f,P,i,P,k,i):x.push(f,i,P,P,i,k)}}const j=new ot;return j.setAttribute("position",new Pe(u,3)),j.setAttribute("uv",new Pe(h,2)),j.setIndex(x),j.computeVertexNormals(),j}function Et(e,o,l){const n=Math.sin(e*127.1+o*311.7+l*74.7)*43758.5453;return n-Math.floor(n)}function Xt(e,o,l){const n=Math.floor(e),c=Math.floor(o),m=e-n,u=o-c,h=m*m*(3-2*m),x=u*u*(3-2*u),j=Et(n,c,l),p=Et(n+1,c,l),M=Et(n,c+1,l),v=Et(n+1,c+1,l);return j+(p-j)*h+(M-j)*x+(j-p-M+v)*h*x}function Ao(e,o,l,n=4){let c=0,m=.5,u=1;for(let h=0;h<n;h++)c+=m*Xt(e*u,o*u,l+h*19.3),u*=2.04,m*=.5;return c}function no(e,o,l,n=3){let c=0,m=.5,u=1;for(let h=0;h<n;h++){const x=Xt(e*u,o*u,l+h*23.7);c+=m*(1-Math.abs(x*2-1)),u*=2.06,m*=.5}return c}function js(){const e=[],o=[],l=[],n=[],c=[];let m=0;const u=(r,f,P=0)=>r>Tt(f)-P&&r<Rt(f)+P,h=(r,f,P,i,k=0,g=0,F=1,w=1)=>{const d=f[0]-r[0],z=f[2]-r[2],B=P[0]-r[0],G=P[2]-r[2],W=z*B-d*G,C=W>=0?[r,f,P,i]:[r,i,P,f],t=W>=0?[k,g,F,w]:[k,w,F,g];for(let b=0;b<4;b++){const U=C[b][0],O=C[b][1],J=C[b][2],Q=ue(J),ae=Ce(J),ee=Math.max(0,Math.abs(U-Q)-ae);e.push(U,O,J),o.push(ee/2.5,J/2.5),l.push(ee),n.push(t[b])}c.push(m,m+1,m+2,m,m+2,m+3),m+=4},x=(r,f,P)=>{const i=Math.max(0,Math.min(1,(P-r)/(f-r)));return i*i*(3-2*i)},j=4.15,p=78;for(let r=0;r<Re.length;r++){const f=Re[r],P=ue(f.z),i=Ce(f.z);for(const k of[-1,1])for(let g=0;g<p;g++){const F=g/p*(f.length+2.5),w=(g+1)/p*(f.length+2.5),d=P+f.side*(i+F),z=P+f.side*(i+w),B=ft(f,F),G=ft(f,w),W=Ze(f,F)+k*(B>.08?B+.04:-.06),C=Ze(f,w)+k*(G>.08?G+.04:-.06),t=W+k*j,b=C+k*j,U=.5*(d+z),O=.5*(W+C),J=.5*(O+.5*(t+b));let Q=u(U,O,.05);if(!Q){for(let le=0;le<Je.length;le++)if(it(le,d,W,.38)||it(le,z,C,.38)||it(le,U,O,.38)||it(le,U,J,.05)){Q=!0;break}}if(Q)continue;const ae=x(42,58,F)*(B>.08?x(.08,.45,B):0),ee=x(42,58,w)*(G>.08?x(.08,.45,G):0),oe=Ne(d,W)+.008,We=Ne(z,C)+.008,ie=oe*(1-ae)+.07*ae,be=We*(1-ee)+.07*ee,Me=Ne(z,b)+.008,ze=Ne(d,t)+.008;if(h([d,ie,W],[z,be,C],[z,Me,b],[d,ze,t],0,0,1,1),F>42&&B>.14&&G>.14){const le=W-k*Math.min(.45,B*.42),Fe=C-k*Math.min(.45,G*.42);h([d,-.22,le],[z,-.22,Fe],[z,be,C],[d,ie,W],0,0,0,0)}}}const M=58;for(let r=0;r<Je.length;r++){const f=Je[r],P=Re[f.parentIdx],i=ue(P.z),k=Ce(P.z);for(const g of[-1,1])for(let F=0;F<M;F++){const w=f.startD+F/M*(f.endD+2.5-f.startD),d=f.startD+(F+1)/M*(f.endD+2.5-f.startD),z=i+P.side*(k+w),B=i+P.side*(k+d),G=wt(f,w),W=wt(f,d),C=yt(f,w)+g*(G>.08?G+.04:-.06),t=yt(f,d)+g*(W>.08?W+.04:-.06),b=C+g*j,U=t+g*j,O=.5*(z+B),J=.5*(C+t),Q=.5*(J+.5*(b+U));let ae=u(O,J,.05);if(!ae){for(let Fe=0;Fe<Re.length;Fe++)if(rt(Fe,z,C,.38)||rt(Fe,B,t,.38)||rt(Fe,O,J,.38)||rt(Fe,O,Q,.05)){ae=!0;break}}if(ae)continue;const ee=x(42,58,w)*(G>.08?x(.08,.42,G):0),oe=x(42,58,d)*(W>.08?x(.08,.42,W):0),We=Ne(z,C)+.008,ie=Ne(B,t)+.008,be=We*(1-ee)+.07*ee,Me=ie*(1-oe)+.07*oe,ze=Ne(B,U)+.008,le=Ne(z,b)+.008;if(h([z,be,C],[B,Me,t],[B,ze,U],[z,le,b],0,0,1,1),w>42&&G>.14&&W>.14){const Fe=C-g*Math.min(.4,G*.42),D=t-g*Math.min(.4,W*.42);h([z,-.22,Fe],[B,-.22,D],[B,Me,t],[z,be,C],0,0,0,0)}}}const v=new ot;return v.setAttribute("position",new Pe(e,3)),v.setAttribute("uv",new Pe(o,2)),v.setAttribute("aBankDist",new Pe(l,1)),v.setAttribute("aCreekEdge",new Pe(n,1)),v.setIndex(c),v.computeVertexNormals(),v}function Ts(){const e=[],o=[],l=[];let n=0;const c=(P,i,k,g,F=0)=>{let w=[P,i,k,g];if(F!==0){const d=i[0]-P[0],z=i[1]-P[1],B=k[0]-P[0],G=k[1]-P[1];(d*G-z*B)*F<0&&(w=[P,g,k,i])}for(let d=0;d<4;d++)e.push(w[d][0],w[d][1],w[d][2]),o.push((w[d][0]+w[d][2])*.36,w[d][1]*.45);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},m=(P,i,k,g)=>{const F=i[0]-P[0],w=i[2]-P[2],d=k[0]-P[0],z=k[2]-P[2],G=w*d-F*z>=0?[P,i,k,g]:[P,g,k,i];for(let W=0;W<4;W++)e.push(G[W][0],G[W][1],G[W][2]),o.push(G[W][0]*.42,G[W][2]*.42);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},u=(P,i,k,g,F,w)=>{m([P,g,F],[P,g,w],[i,g,w],[i,g,F]),c([P,k,w],[i,k,w],[i,g,w],[P,g,w]),c([i,k,F],[P,k,F],[P,g,F],[i,g,F]),c([i,k,w],[i,k,F],[i,g,F],[i,g,w]),c([P,k,F],[P,k,w],[P,g,w],[P,g,F])},h=36,x=.28,j=44,p=-1.25,M=.945;for(let P=0;P<Re.length;P++){const i=Re[P],k=ue(i.z),g=Ce(i.z),F=Math.min(i.length,j);for(const b of[-1,1])for(let U=0;U<h;U++){const O=U/h*F,J=(U+1)/h*F,Q=k+i.side*(g+O),ae=k+i.side*(g+J),ee=Ze(i,O)+b*ft(i,O),oe=Ze(i,J)+b*ft(i,J),We=ee+b*x,ie=oe+b*x,be=.5*(Q+ae),Me=.5*(ee+oe);let ze=!1;for(let le=0;le<Je.length;le++)if(it(le,Q,ee,.32)||it(le,ae,oe,.32)||it(le,be,Me,.32)){ze=!0;break}ze||(c([Q,p,ee],[ae,p,oe],[ae,M,oe],[Q,M,ee],-b),m([Q,M,ee],[ae,M,oe],[ae,M,ie],[Q,M,We]))}const w=k+i.side*(g+.35),d=k+i.side*(g+2.85),z=Math.min(w,d),B=Math.max(w,d),G=ft(i,1.5)+1.25,W=Ze(i,1.5),C=12,t=.96;for(let b=0;b<C;b++){const U=b/C,O=(b+1)/C,J=W-G+U*G*2,Q=W-G+O*G*2,ae=.5*(U+O),ee=Math.sin(ae*Math.PI),oe=X+.04+ee*t,We=.28+(1-ee)*.22;u(z,B,oe-We,oe,J,Q),u(z,z+.22,oe,oe+.54,J,Q),u(B-.22,B,oe,oe+.54,J,Q)}}const v=24,r=.24;for(let P=0;P<Je.length;P++){const i=Je[P],k=Re[i.parentIdx],g=ue(k.z),F=Ce(k.z),w=Math.min(i.endD,j);if(!(w<=i.startD+1))for(const d of[-1,1])for(let z=0;z<v;z++){const B=i.startD+z/v*(w-i.startD),G=i.startD+(z+1)/v*(w-i.startD),W=g+k.side*(F+B),C=g+k.side*(F+G),t=yt(i,B)+d*wt(i,B),b=yt(i,G)+d*wt(i,G),U=t+d*r,O=b+d*r,J=.5*(W+C),Q=.5*(t+b);let ae=!1;for(let ee=0;ee<Re.length;ee++)if(rt(ee,W,t,.32)||rt(ee,C,b,.32)||rt(ee,J,Q,.32)){ae=!0;break}ae||(c([W,p,t],[C,p,b],[C,M-.015,b],[W,M-.015,t],-d),m([W,M-.015,t],[C,M-.015,b],[C,M-.015,O],[W,M-.015,U]))}}const f=new ot;return f.setAttribute("position",new Pe(e,3)),f.setAttribute("uv",new Pe(o,2)),f.setIndex(l),f.computeVertexNormals(),f}function Rs(){return new qe({uniforms:{uTime:{value:0},uFogColor:{value:new $(De.mist)}},vertexShader:`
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
    `,depthWrite:!0,transparent:!1})}function ro({radius:e=210,radialDepth:o=46,segsTheta:l=104,segsR:n=8,baseY:c=-2.2,centerZ:m=-35,frontPeakH:u=36,sidePeakH:h=22,backPeakH:x=24,peaks:j=[],noiseAmp:p=5.2,ridgeAmp:M=3.8,seed:v=11}){const r=[],f=[],P=[],i=new Float32Array(l+1);for(let W=0;W<=l;W++){const C=W===l?0:W/l*Math.PI*2,t=Math.cos(C),b=Math.sin(C),U=Math.pow(Math.max(0,t),1.6),O=Math.pow(Math.max(0,-t),1.4),J=Math.pow(Math.abs(b),1.4);let Q=h*J+u*.44*U+x*.72*O+5.5;for(let ie=0;ie<j.length;ie++){const be=j[ie];let Me=C-be.ang;for(;Me>Math.PI;)Me-=Math.PI*2;for(;Me<-Math.PI;)Me+=Math.PI*2;const ze=Me<0?1:be.skew||.86,le=Me*ze/be.w;Q+=be.h*Math.exp(-le*le*.5)}const ae=Math.sin(C*3+v*1.1)*(p*.42)+Math.cos(C*5-v*.7)*(p*.3)+Math.sin(C*7+v*2.3)*(p*.18),ee=(Ao(t*3.2+v*.3,b*3.2-v*.2,v,4)-.5)*(p*1.45),oe=(no(t*6.2+1.2,b*6.2-.9,v+31,3)-.45)*(M*1.25),We=(no(t*14-.8,b*14+1.4,v+73,2)-.48)*(M*.42);i[W]=Math.max(3.5,Q+ae+ee+oe+We)}for(let W=0;W<=n;W++){const C=W/n,t=(C-.5)*o,b=Math.pow(Math.sin(C*Math.PI),.76);for(let U=0;U<=l;U++){const O=U===l?0:U/l*Math.PI*2,J=Math.cos(O),Q=Math.sin(O),ae=Math.sin(O*4+v)*(o*.22)+(Xt(J*3.2+v,Q*3.2,v)-.5)*(o*.18),ee=e+t+ae,oe=ee*Q,We=m-ee*J,ie=i[U],be=(Ao(J*5.2+C*1.4,Q*5.2-C*1.1,v+53,3)-.5)*2,Me=(no(J*7.5+C*1.8,Q*7.5,v+89,2)-.45)*(M*.85),ze=Math.max(0,ie*b+(be*1.9+Me)*b),le=c+ze;r.push(oe,le,We);const Fe=Math.max(0,Math.min(1,ze/Math.max(4,ie))),D=Math.max(0,Math.min(1,.5-be*.52)),Y=Math.max(.52,Math.min(1,.7+Fe*.26-Math.max(0,-be)*.16));f.push(Fe,D,Y)}}const k=l+1;for(let W=0;W<n;W++)for(let C=0;C<l;C++){const t=W*k+C,b=t+1,U=t+k,O=U+1;P.push(t,b,U,b,O,U)}const g=new ot;g.setAttribute("position",new Pe(r,3)),g.setAttribute("color",new Pe(f,3)),g.setIndex(P),g.computeVertexNormals();const F=[],w=[],d=[],z=Math.max(7.5,u*.28),B=Math.max(8,Math.round(2*Math.PI*e/96));for(let W=0;W<=l;W++){const C=W===l?0:W/l*Math.PI*2,t=Math.cos(C),b=Math.sin(C),U=Math.sin(C*4+v)*(o*.22)+(Xt(t*3.2+v,b*3.2,v)-.5)*(o*.18),O=e+U,J=O*b,Q=m-O*t,ae=c+i[W],ee=W/l*B;F.push(J,ae-z*.34,Q),w.push(ee,0),F.push(J,ae+z*.66,Q),w.push(ee,1)}for(let W=0;W<l;W++){const C=W*2,t=C+1,b=C+2,U=C+3;d.push(C,b,t,t,b,U)}const G=new ot;return G.setAttribute("position",new Pe(F,3)),G.setAttribute("uv",new Pe(w,2)),G.setIndex(d),G.computeVertexNormals(),{geo:g,canopyGeo:G}}function io(e,o,l,n=-30,c=72){const m=[],u=[],h=[];for(let j=0;j<=c;j++){const p=j/c,M=p*Math.PI*2,v=Math.sin(M)*e,r=n-Math.cos(M)*e;m.push(v,o,r),u.push(p,0),m.push(v,l,r),u.push(p,1)}for(let j=0;j<c;j++){const p=j*2,M=p+1,v=p+2,r=p+3;h.push(p,v,M,M,v,r)}const x=new ot;return x.setAttribute("position",new Pe(m,3)),x.setAttribute("uv",new Pe(u,2)),x.setIndex(h),x}function Fs({position:e=[-64,17.5,-235]}){const o=_.useMemo(()=>{const m=ut({baseColor:"#8c9394",wetnessStrength:.12,aoStrength:.35,aoFloor:.72}),u=ut({baseColor:"#3c4547",wetnessStrength:.12,aoStrength:.35,aoFloor:.68});return{body:m,eave:u}},[]);_.useEffect(()=>()=>{o.body.dispose(),o.eave.dispose()},[o]);const l=[{y:0,rWall:2.35,hWall:3.1,rEave:3.55,hEave:1.05},{y:3.6,rWall:2.02,hWall:2.7,rEave:3.12,hEave:.96},{y:6.7,rWall:1.72,hWall:2.4,rEave:2.7,hEave:.88},{y:9.5,rWall:1.44,hWall:2.1,rEave:2.32,hEave:.82},{y:12,rWall:1.18,hWall:1.8,rEave:1.98,hEave:.76}],n=m=>{if(!m.attributes.color){const u=new Float32Array(m.attributes.position.count*3).fill(1);m.setAttribute("color",new go(u,3))}return m},c=_.useMemo(()=>{const m=[];for(const h of l){const x=n(new Xe(h.rWall*.94,h.rWall,h.hWall,8));x.translate(0,h.y+h.hWall*.5,0),m.push({geo:x,mat:o.body});const j=n(new Mt(h.rEave,h.hEave,8));j.translate(0,h.y+h.hWall+h.hEave*.36,0),m.push({geo:j,mat:o.eave})}const u=n(new Mt(.24,3.4,6));return u.translate(0,15.8,0),m.push({geo:u,mat:o.eave}),m},[o]);return _.useEffect(()=>()=>{c.forEach(m=>m.geo.dispose())},[c]),a.jsx("group",{position:e,name:"DistantSuzhouPagoda",children:c.map((m,u)=>a.jsx("mesh",{geometry:m.geo,material:m.mat,castShadow:!1,receiveShadow:!1},u))})}function _s(){const e=[],o=[],l=[],n=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let c=0;for(let u=0;u<n.length;u++){const h=n[u],x=Math.cos(h.ang),j=Math.sin(h.ang),p=-j,M=x,v=h.w*.5,r=h.h*.52,f=h.lean*.38;e.push(h.ox-p*v,0,h.oz-M*v,h.ox+p*v,0,h.oz+M*v,h.ox+x*f-p*v*.65,r,h.oz+j*f-M*v*.65,h.ox+x*f+p*v*.65,r,h.oz+j*f+M*v*.65,h.ox+x*h.lean,h.h,h.oz+j*h.lean),o.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),l.push(c+0,c+1,c+2,c+1,c+3,c+2,c+2,c+3,c+4),c+=5}const m=new ot;return m.setAttribute("position",new Pe(e,3)),m.setAttribute("color",new Pe(o,3)),m.setIndex(l),m.computeVertexNormals(),m}function As(){return new qe({side:Ae,uniforms:{uTime:{value:0},uRootColor:{value:new $("#1c261c")},uTipColor:{value:new $("#3c4d39")},uDryTipColor:{value:new $("#515c45")},uFogColor:{value:De.fogColor}},vertexShader:`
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
    `})}function Gs(e,o){const l=e==="low",n=_s(),c=[];let m=20261221;const u=()=>{m=m+1831565813|0;let r=Math.imul(m^m>>>15,1|m);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296},h=l?130:280;for(let r=0;r<h;r++){const f=r%2===0?-1:1,i=u()<.68?48+u()*16.5:64.5+u()*14,k=.75+Math.pow(u(),.85)*24.5;if(i<51.5&&k>2.2&&k<19.5&&u()<.62)continue;const g=ue(i),F=Ce(i),w=g+f*(F+k),d=.85+u()*.95;c.push({x:w,y:X-.02,z:i,rotY:u()*Math.PI*2,sx:d,sy:d*(.85+u()*.55),sz:d,seed:u()})}const x=l?65:150;for(let r=0;r<x;r++){const f=r%2===0?-1:1,P=54-u()*145,i=46+u()*12,k=ue(P),g=Ce(P),F=k+f*(g+i),w=1.05+u()*1.1;c.push({x:F,y:Ne(F,P)-.02,z:P,rotY:u()*Math.PI*2,sx:w,sy:w*(.9+u()*.55),sz:w,seed:u()})}const j=l?120:340;for(let r=0;r<j;r++){const f=r%2===0?-1:1,P=95-u()*255,i=60+Math.pow(u(),.82)*88,k=ue(P),g=Ce(P),F=k+f*(g+i),w=1.65+u()*1.85;c.push({x:F,y:Ne(F,P)-.04,z:P,rotY:u()*Math.PI*2,sx:w*1.25,sy:w*(.75+u()*.55),sz:w*1.25,seed:u()})}const p=new Float32Array(c.length);for(let r=0;r<c.length;r++)p[r]=c[r].seed;n.setAttribute("aSeed",new jt(p,1));const M=new Ke(n,o,c.length);M.frustumCulled=!1,M.castShadow=!1,M.receiveShadow=!1;const v=new mt;for(let r=0;r<c.length;r++){const f=c[r];v.position.set(f.x,f.y,f.z),v.rotation.set(0,f.rotY,0),v.scale.set(f.sx,f.sy,f.sz),v.updateMatrix(),M.setMatrixAt(r,v.matrix)}return M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere(),{mesh:M,geo:n}}function Bs({quality:e}){const{gl:o,scene:l}=Jt(),n=Wt({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});_.useMemo(()=>{n.skyMap.colorSpace=Te,n.skyMap.mapping=as,n.skyMap.wrapS=Ie,n.skyMap.wrapT=jo,n.skyMap.needsUpdate=!0,n.canopyBand.colorSpace=Te,n.canopyBand.wrapS=Ie,n.canopyBand.wrapT=jo,n.canopyBand.needsUpdate=!0,[n.riceMap,n.pondMap].forEach(r=>{r.colorSpace=Te,r.wrapS=Ie,r.wrapT=Ie,r.anisotropy=4,r.needsUpdate=!0}),n.pondMask.colorSpace=Do,n.pondMask.wrapS=Ie,n.pondMask.wrapT=Ie,n.pondMask.anisotropy=4,n.pondMask.needsUpdate=!0},[n]),_.useEffect(()=>{if(!o||!l||!n.skyMap)return;const r=new ns(o);r.compileEquirectangularShader();const f=r.fromEquirectangular(n.skyMap),P=l.environment;return l.environment=f.texture,l.environmentIntensity=1.18,r.dispose(),()=>{l.environment===f.texture&&(l.environment=P||null),f.dispose()}},[o,l,n.skyMap]);const c=_.useMemo(()=>Cs(n.skyMap),[n.skyMap]);_.useEffect(()=>()=>c.dispose(),[c]);const m=_.useMemo(()=>As(),[]),u=_.useMemo(()=>Gs(e,m),[e,m]),h=_.useMemo(()=>({west:Fo(-1),east:Fo(1),curbWest:_o(-1),curbEast:_o(1),sideGroundCollar:js(),sideQuaysAndBridges:Ts()}),[]),x=_.useMemo(()=>{[n.street,n.cobble,n.grass,n.map,n.normalMap,n.roughnessMap].forEach(f=>{f.wrapS=Ie,f.wrapT=Ie,f.anisotropy=4,f.needsUpdate=!0}),n.street.colorSpace=Te,n.cobble.colorSpace=Te,n.grass.colorSpace=Te,n.map.colorSpace=Te;const r=new rs({map:n.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:Ae});return r.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",r.onBeforeCompile=f=>{f.uniforms.uRoadFogColor={value:De.fogColor},f.uniforms.uCobbleMap={value:n.cobble},f.uniforms.uGrassMap={value:n.grass},f.uniforms.uRiceMap={value:n.riceMap},f.uniforms.uPondMap={value:n.pondMap},f.uniforms.uPondMask={value:n.pondMask},f.vertexShader=f.vertexShader.replace("#include <common>",`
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
          `),f.fragmentShader=f.fragmentShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[n]),j=_.useMemo(()=>{const r=new ke({color:"#adb3ad",map:n.map,normalMap:n.normalMap,normalScale:new Ye(1,1),roughnessMap:n.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Ae});return r.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",r.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),f.fragmentShader=f.fragmentShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[n]),p=_.useMemo(()=>{const r=ro({radius:248,radialDepth:76,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),f=ro({radius:332,radialDepth:92,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),P=ro({radius:425,radialDepth:108,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),i=so({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),k=so({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),g=so({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:r.geo,canopyGeo:null,mat:i,canopyMat:null,pos:[0,0,0]},{geo:f.geo,canopyGeo:null,mat:k,canopyMat:null,pos:[0,0,0]},{geo:P.geo,canopyGeo:null,mat:g,canopyMat:null,pos:[0,0,0]}]},[n.canopyBand]),M=_.useMemo(()=>Rs(),[]);_.useEffect(()=>()=>{M.dispose(),h.sideGroundCollar.dispose(),h.sideQuaysAndBridges.dispose()},[M,h]);const v=_.useMemo(()=>{const r={geo:io(148,.5,18,-28,64),mat:Lt(.04,.005,!0)},f={geo:io(274,1.5,29,-30,72),mat:Lt(.22,.0055,!0)},P={geo:io(358,3,40,-30,72),mat:Lt(.26,-.0045,!0)},i={geo:new ho(110,22),mat:Lt(.58,.009,!1),pos:[0,9.5,-142]};return[r,f,P,i]},[]);return _.useEffect(()=>()=>{v.forEach(r=>{r.geo.dispose(),r.mat.dispose()})},[v]),St(r=>{const f=r.clock.elapsedTime;c.uniforms.uTime.value=f,m.uniforms.uTime.value=f,M.uniforms.uTime.value=f;for(let P=0;P<p.length;P++)p[P].mat.uniforms.uTime.value=f;for(let P=0;P<v.length;P++)v[P].mat.uniforms.uTime.value=f}),a.jsxs("group",{name:"TaihuHillsAndSky",children:[a.jsx("mesh",{material:c,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:r=>r.layers.enable(1),children:a.jsx("sphereGeometry",{args:[90,32,20]})}),a.jsx("mesh",{geometry:h.west,material:x,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:h.east,material:x,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:h.curbWest,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:h.curbEast,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:h.sideGroundCollar,material:x,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("mesh",{geometry:h.sideQuaysAndBridges,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),a.jsx("primitive",{object:u.mesh}),p.map((r,f)=>a.jsxs("group",{position:r.pos,children:[a.jsx("mesh",{geometry:r.geo,material:r.mat,castShadow:!1,receiveShadow:!1,onUpdate:P=>P.layers.enable(1)}),r.canopyGeo&&r.canopyMat&&a.jsx("mesh",{geometry:r.canopyGeo,material:r.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:P=>P.layers.enable(1)})]},f)),v.map((r,f)=>a.jsx("mesh",{geometry:r.geo,material:r.mat,position:r.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},f)),a.jsx(Fs,{position:[-64,17.5,-235]})]})}const de="assets/draco/";function fo(e){let o=null;return e.traverse(l=>{!o&&l.isMesh&&l.geometry&&(o={geometry:l.geometry,material:l.material})}),o}function Ds(e){let o=e>>>0;return function(){o|=0,o=o+1831565813|0;let l=Math.imul(o^o>>>15,1|o);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}function Hs(e=1,o=1,l=2,n=!1){const c=[],m=[],u=[];let j=0;for(let M=0;M<l;M++){const v=M/l*Math.PI+(M===1?.14:0),r=Math.cos(v),f=Math.sin(v);for(let i=0;i<=4;i++){const k=i/4,g=k*o;for(let F=0;F<=4;F++){const w=F/4,d=(w-.5)*e,z=Math.sin(w*Math.PI)*.12*e+Math.sin(k*Math.PI)*.06*o,B=d*r-z*f,G=d*f+z*r;c.push(B,g,G),m.push(w,k)}}const P=5;for(let i=0;i<4;i++)for(let k=0;k<4;k++){const g=j+i*P+k,F=g+1,w=g+P,d=w+1;u.push(g,F,w,F,d,w)}j+=5*5}if(n){const v=[{baseY:o*.48,domeH:o*.24,span:e*1.02,rot:0},{baseY:o*.66,domeH:o*.22,span:e*.86,rot:.78}];for(const r of v){const f=Math.cos(r.rot),P=Math.sin(r.rot);for(let k=0;k<=4;k++){const g=k/4;for(let F=0;F<=4;F++){const w=F/4,d=(w-.5)*r.span,z=(g-.5)*r.span,B=d*f-z*P,G=d*P+z*f,W=Math.min(1,Math.hypot(w-.5,g-.5)*1.45),C=r.baseY+Math.cos(W*Math.PI*.5)*r.domeH;c.push(B,C,G),m.push(.08+w*.84,.34+g*.6)}}const i=5;for(let k=0;k<4;k++)for(let g=0;g<4;g++){const F=j+k*i+g,w=F+1,d=F+i,z=d+1;u.push(F,d,w,w,d,z)}j+=5*5}}const p=new ot;return p.setAttribute("position",new Pe(c,3)),p.setAttribute("uv",new Pe(m,2)),p.setIndex(u),p}function je(e,o=.52,l=1){const n=e.attributes.position;e.computeBoundingBox();const c=e.boundingBox.min.y,m=Math.max(c+1e-4,e.boundingBox.max.y),u=new Float32Array(n.count*3);for(let h=0;h<n.count;h++){const x=(n.getY(h)-c)/(m-c),j=o+(l-o)*Math.pow(Math.max(0,Math.min(1,x)),.7);u[h*3]=j,u[h*3+1]=j,u[h*3+2]=j}return e.setAttribute("color",new go(u,3)),e}const Go=[new $("#e8e6de"),new $("#dbd8ce"),new $("#cfd2cc"),new $("#e2ddd1"),new $("#c8cbc5"),new $("#d6d1c6"),new $("#e4e2da"),new $("#d1d3cd"),new $("#cac7bd")];let It=null;function Ys(){if(It)return It;const e=document.createElement("canvas");e.width=128,e.height=128;const o=e.getContext("2d"),l=o.createRadialGradient(64,64,16,64,64,62);l.addColorStop(0,"rgba(28, 34, 32, 0.54)"),l.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),l.addColorStop(1,"rgba(28, 34, 32, 0.0)"),o.fillStyle=l,o.fillRect(0,0,128,128);const n=new po(e);return n.colorSpace=Te,It=new Yo({map:n,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),It}function Ve({gltfScene:e,placements:o,cacheKey:l,waterDamp:n=.24,brightness:c=1.12,sinkOffset:m=.05,addFoundationPlinth:u=!1,addContactShadow:h=!1,plinthMat:x=null,bluestoneMap:j=null,floorBlendMaxY:p=-1,overrideMaterial:M=null}){const v=_.useMemo(()=>{const r=fo(e);if(!r||!o.length)return null;r.geometry.boundingBox||r.geometry.computeBoundingBox(),r.geometry.boundingSphere||r.geometry.computeBoundingSphere();const f=r.geometry.boundingBox,P=f?f.min.y:0,i=f?f.max.x-f.min.x:10,k=f?f.max.y-f.min.y:8,g=f?f.max.z-f.min.z:10,F=r.geometry.boundingSphere?r.geometry.boundingSphere.radius:Math.hypot(i,k,g)*.5,w=Kt(M||r.material,{fogStart:66,fogEnd:305,waterDamp:n,brightness:c,bluestoneMap:j,floorBlendMaxY:p,cacheKey:l}),d=Array.from({length:12},(t,b)=>({list:[],reflect:b<2}));for(let t=0;t<o.length;t++){const b=o[t],U=(b.side!==void 0?b.side>0:b.x>=0)?1:0,O=b.z>=10?0:b.z>=-50?2:4,J=b.tier!==void 0&&b.tier>=2?6:0;d[J+O+U].list.push({p:b,origIdx:t})}const z=[],B=[w],G=h?new ho(1,1):null;G&&(G.rotateX(-Math.PI*.5),B.push(G));const W=u&&x?new Qe(1,1,1):null;W&&B.push(W);const C=new mt;for(let t=0;t<d.length;t++){const b=d[t];if(!b.list.length)continue;const U=new Ke(r.geometry,w,b.list.length);U.castShadow=!1,U.receiveShadow=!1,b.reflect&&U.layers.enable(1);const O=G?new Ke(G,Ys(),b.list.length):null;O&&(O.castShadow=!1,O.receiveShadow=!1,O.renderOrder=2);const J=W?new Ke(W,x,b.list.length):null;J&&(J.castShadow=!1,J.receiveShadow=!1,b.reflect&&J.layers.enable(1));let Q=1/0,ae=-1/0,ee=1/0,oe=-1/0,We=1/0,ie=-1/0,be=1;for(let D=0;D<b.list.length;D++){const{p:Y,origIdx:Ge}=b.list[D],ve=Y.y!==void 0?Y.y:X,me=ve-P*Y.sy-m;C.position.set(Y.x,me,Y.z),C.rotation.set(0,Y.rotY,0),C.scale.set(Y.sx,Y.sy,Y.sz),C.updateMatrix(),U.setMatrixAt(D,C.matrix),U.setColorAt(D,Go[Ge%Go.length]);const at=Math.max(Y.sx,Y.sy,Y.sz);if(at>be&&(be=at),Y.x<Q&&(Q=Y.x),Y.x>ae&&(ae=Y.x),me<ee&&(ee=me),me+k*Y.sy>oe&&(oe=me+k*Y.sy),Y.z<We&&(We=Y.z),Y.z>ie&&(ie=Y.z),O){const pe=Math.max(X,ve);C.position.set(Y.x,pe+.014,Y.z),C.rotation.set(0,Y.rotY,0),C.scale.set(i*Y.sx*1.16,1,g*Y.sz*1.16),C.updateMatrix(),O.setMatrixAt(D,C.matrix)}J&&(C.position.set(Y.x,ve-.725+.03,Y.z),C.rotation.set(0,Y.rotY,0),C.scale.set(i*Y.sx*1.05,1.45,g*Y.sz*1.05),C.updateMatrix(),J.setMatrixAt(D,C.matrix))}U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0);const Me=.5*(Q+ae),ze=.5*(ee+oe),le=.5*(We+ie),Fe=Math.hypot(ae-Me,oe-ze,ie-le)+F*be+2;U.boundingSphere=new is(new ge(Me,ze,le),Fe),U.frustumCulled=!0,J&&(J.instanceMatrix.needsUpdate=!0,J.boundingSphere=U.boundingSphere.clone(),J.frustumCulled=!0,z.push(J),B.push(J)),O&&(O.instanceMatrix.needsUpdate=!0,O.boundingSphere=U.boundingSphere.clone(),O.frustumCulled=!0,z.push(O),B.push(O)),z.push(U),B.push(U)}return{meshes:z,disposables:B}},[e,o,l,n,c,m,u,h,x,j,p,M]);return _.useEffect(()=>()=>{v&&v.disposables.forEach(r=>r.dispose())},[v]),v?a.jsx(a.Fragment,{children:v.meshes.map((r,f)=>a.jsx("primitive",{object:r},f))}):null}function Ls({propsData:e,stoneMat:o,clayMat:l,wallMat:n,tileMat:c,timberMat:m,glowMat:u}){const h=_.useMemo(()=>{const x=[],j=[],p=new mt,M=(w,d,z,B={})=>{if(!z||!z.length)return w.dispose(),null;if(!B.skipSeed){const W=new Float32Array(z.length);for(let C=0;C<z.length;C++)W[C]=C*.381966%1;w.setAttribute("aInstanceSeed",new jt(W,1))}const G=new Ke(w,d,z.length);G.frustumCulled=!1,B.reflect&&G.layers.enable(1);for(let W=0;W<z.length;W++){const C=z[W];p.position.set(C.x,C.y,C.z),p.rotation.set(0,C.rotY||0,0);const t=C.scale||1;p.scale.set(C.sx||t,C.sy||t,C.sz||t),p.updateMatrix(),G.setMatrixAt(W,p.matrix),B.colors&&B.colors.length&&G.setColorAt(W,B.colors[W%B.colors.length])}return G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),x.push(w,G),j.push(G),G},v=je(new Xe(.11,.14,.74,8),.55,1);v.translate(0,.35,0),M(v,o,e.bollards);const r=je(new Qe(1.65,.13,.44),.75,1);r.translate(0,.44,0),M(r,o,e.benches);const f=je(new Qe(1.18,.38,.32),.45,.85);f.translate(0,.19,0),M(f,o,e.benches);const P=[new Ye(0,0),new Ye(.24,0),new Ye(.36,.24),new Ye(.38,.46),new Ye(.31,.62),new Ye(.34,.67),new Ye(.27,.67),new Ye(.25,.56)],i=je(new ls(P,12),.48,.96);M(i,l,e.jars);const k=je(new Xe(.13,.21,1.12,6),.52,.95);k.translate(0,.56,0),M(k,o,e.lanterns);const g=je(new Mt(.36,.26,6),.65,1);g.translate(0,1.48,0),M(g,o,e.lanterns);const F=new Xe(.16,.14,.3,6);if(F.translate(0,1.24,0),M(F,u,e.lanterns,{reflect:!0}),e.lanterns&&e.lanterns.length){const w=new vo({map:bo(),color:"#ffad50",transparent:!0,opacity:.62,blending:xo,depthWrite:!1,fog:!0});x.push(w);for(const d of e.lanterns){const z=d.scale||1,B=new Ho(w);B.position.set(d.x,d.y+1.24*z,d.z),B.scale.set(1.08*z,1.08*z,1),B.layers.enable(1),B.raycast=()=>null,j.push(B)}}if(e.wells&&e.wells.length){const w=je(new Qe(2.3,.14,2.3),.52,.92);w.translate(0,.07,0),M(w,o,e.wells);const d=je(new Xe(.68,.76,.74,8),.48,.96);d.translate(0,.46,0),M(d,o,e.wells);const z=je(new cs(.6,.1,6,8),.62,1);z.rotateX(Math.PI*.5),z.translate(0,.83,0),M(z,o,e.wells);const B=new us(.52,8);B.rotateX(-Math.PI*.5),B.translate(0,.76,0);const G=new ke({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});x.push(G),M(B,G,e.wells)}if(e.rockeries&&e.rockeries.length){const w=je(new Yt(1.45,1),.45,.88);w.scale(1.25,.52,1.08),w.translate(0,.48,0),M(w,o,e.rockeries);const d=je(new Yt(.92,1),.56,1);d.scale(.86,1.55,.72),d.rotateY(.45),d.translate(-.18,1.65,.08),M(d,o,e.rockeries);const z=je(new Yt(.72,1),.52,.96);z.scale(.95,1.15,.82),z.rotateZ(-.22),z.translate(.68,1.15,-.24),M(z,o,e.rockeries)}if(e.wallPiers&&e.wallPiers.length&&n&&c){const w=je(new Qe(.56,2.48,.56),.54,1);w.translate(0,1.24,0),M(w,n,e.wallPiers,{reflect:!0});const d=je(new Mt(.52,.28,4),.62,1);d.rotateY(Math.PI*.25),d.translate(0,2.6,0),M(d,c,e.wallPiers,{reflect:!0})}if(e.flowerbeds&&e.flowerbeds.length){const w=new ke({color:"#303628",roughness:.96,metalness:0,fog:!0});x.push(w);const d=je(new Qe(2.35,.44,1.22),.52,.96);d.translate(0,.22,0),M(d,o,e.flowerbeds);const z=new Qe(2.05,.46,.92);z.translate(0,.23,0),M(z,w,e.flowerbeds,{skipSeed:!0})}if(e.teaSets&&e.teaSets.length){const w=je(new Xe(.58,.56,.11,12),.72,1);w.translate(0,.72,0),M(w,o,e.teaSets);const d=je(new Xe(.18,.26,.68,8),.45,.88);d.translate(0,.34,0),M(d,o,e.teaSets);const z=[];for(const G of e.teaSets){const W=.86*(G.scale||1);for(let C=0;C<4;C++){const t=(G.rotY||0)+C*Math.PI*.5+.35;z.push({x:G.x+Math.cos(t)*W,y:G.y,z:G.z+Math.sin(t)*W,scale:G.scale||1})}}const B=je(new Xe(.21,.19,.42,10),.55,.96);B.translate(0,.21,0),M(B,o,z)}if(e.canopies&&e.canopies.length&&m){const w=[];for(const W of e.canopies){const C=W.scale||1,t=Math.cos(W.rotY||0),b=Math.sin(W.rotY||0);for(const[U,O]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])w.push({x:W.x+(U*t+O*b)*C,y:W.y,z:W.z+(-U*b+O*t)*C,scale:C})}const d=je(new Xe(.048,.058,2.38,6),.48,.92);d.translate(0,1.19,0),M(d,m,w);const z=new ke({color:"#ffffff",roughness:.9,metalness:0,side:Ae,fog:!0});x.push(z);const B=[new $("#d0c9b6"),new $("#526675"),new $("#c5beaa"),new $("#6b6254")],G=new Mt(2.15,.52,4);G.rotateY(Math.PI*.25),G.scale(1.12,1,.96),G.translate(0,2.52,0),M(G,z,e.canopies,{skipSeed:!0,colors:B,reflect:!0})}if(e.planters&&e.planters.length){const w=je(new Xe(.32,.22,.42,10),.48,.95);w.translate(0,.21,0),M(w,l,e.planters);const d=new ke({color:"#4e7037",roughness:.92,metalness:0,fog:!0});x.push(d);const z=new Yt(.34,1);z.scale(1.05,.85,1.05),z.translate(0,.58,0),M(z,d,e.planters,{skipSeed:!0,colors:[new $("#567a3d"),new $("#456531"),new $("#648646")]})}if(e.crates&&e.crates.length&&m){const w=je(new Qe(.76,.52,.56),.46,.92);w.translate(0,.26,0),M(w,m,e.crates)}return{meshes:j,disposables:x}},[e,o,l,n,c,m,u]);return _.useEffect(()=>()=>{h.disposables.forEach(x=>x.dispose())},[h]),a.jsx(a.Fragment,{children:h.meshes.map((x,j)=>a.jsx("primitive",{object:x},j))})}function Nt({placements:e,material:o,width:l,height:n,crossCount:c=2,reflect:m=!1,addCanopyCap:u=!1}){const h=_.useMemo(()=>{if(!e.length)return null;const x=Hs(l,n,c,u),j=new Float32Array(e.length);for(let v=0;v<e.length;v++)j[v]=e[v].seed??v*.6180339%1;x.setAttribute("aInstanceSeed",new jt(j,1));const p=new Ke(x,o,e.length);p.frustumCulled=!1,p.castShadow=!1,p.receiveShadow=!1,m&&p.layers.enable(1);const M=new mt;for(let v=0;v<e.length;v++){const r=e[v];M.position.set(r.x,r.y,r.z),M.rotation.set(r.tiltX||0,r.rotY,r.tiltZ||0),M.scale.set(r.sx,r.sy,r.sz),M.updateMatrix(),p.setMatrixAt(v,M.matrix)}return p.instanceMatrix.needsUpdate=!0,p.computeBoundingSphere(),{mesh:p,geo:x}},[e,o,l,n,c,u]);return _.useEffect(()=>()=>{h&&(h.mesh.dispose(),h.geo.dispose())},[h]),h?a.jsx("primitive",{object:h.mesh}):null}function Es({gltfScene:e,placements:o,albedoMap:l,normalMap:n}){const c=_.useMemo(()=>{if(!o||!o.length||!e)return null;const m=[];if(e.traverse(v=>{v.isMesh&&v.geometry&&m.push(v.geometry)}),!m.length)return null;const u=new ke({color:"#a8a497",map:l,normalMap:n,normalScale:new Ye(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),h=m.map(()=>[]);for(let v=0;v<o.length;v++){const r=o[v];h[(r.variant||0)%m.length].push(r)}const x=[],j=[u],p=new mt,M=[new $("#b4b0a2"),new $("#9e9b8f"),new $("#aca696"),new $("#919288")];for(let v=0;v<h.length;v++){const r=h[v];if(!r.length)continue;const f=new Ke(m[v],u,r.length);f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,f.layers.enable(1);for(let P=0;P<r.length;P++){const i=r[P];p.position.set(i.x,i.y,i.z),p.rotation.set(i.rx||0,i.rotY||0,i.rz||0),p.scale.set(i.sx,i.sy,i.sz),p.updateMatrix(),f.setMatrixAt(P,p.matrix),f.setColorAt(P,M[(P+v)%M.length])}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),x.push(f),j.push(f)}return{meshes:x,disposables:j}},[e,o,l,n]);return _.useEffect(()=>()=>{c&&c.disposables.forEach(m=>m.dispose())},[c]),c?a.jsx(a.Fragment,{children:c.meshes.map((m,u)=>a.jsx("primitive",{object:m},u))}):null}function Is({placements:e}){const o=_.useMemo(()=>{if(!e||!e.length)return null;const l=new Xe(.028,.044,1,5);l.translate(0,.5,0);const n=new ke({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),c=new Ke(l,n,e.length);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.layers.enable(1);const m=new mt,u=[new $("#698842"),new $("#567437"),new $("#79964e"),new $("#4f6c35")];for(let h=0;h<e.length;h++){const x=e[h];m.position.set(x.x,x.y,x.z),m.rotation.set(x.tiltX||0,x.rotY||0,x.tiltZ||0),m.scale.set(x.thick||1,x.h,x.thick||1),m.updateMatrix(),c.setMatrixAt(h,m.matrix),c.setColorAt(h,u[h%u.length])}return c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),{mesh:c,geo:l,mat:n}},[e]);return _.useEffect(()=>()=>{o&&(o.mesh.dispose(),o.geo.dispose(),o.mat.dispose())},[o]),o?a.jsx("primitive",{object:o.mesh}):null}function Ns({posts:e,spans:o,stoneMat:l}){const n=_.useMemo(()=>{if((!e||!e.length)&&(!o||!o.length))return null;const c=[],m=[],u=new mt;if(e.length){const h=new Qe(.18,.78,.18);h.translate(0,.39,0);const x=new Ke(h,l,e.length);x.castShadow=!1,x.receiveShadow=!1,x.frustumCulled=!1,x.layers.enable(1);for(let j=0;j<e.length;j++){const p=e[j];u.position.set(p.x,p.y,p.z),u.rotation.set(0,p.rotY,0),u.scale.set(1,1,1),u.updateMatrix(),x.setMatrixAt(j,u.matrix)}x.instanceMatrix.needsUpdate=!0,c.push(x),m.push(h,x)}if(o.length){const h=new Qe(.14,.13,1),x=new Qe(.22,.16,1),j=new Ke(h,l,o.length),p=new Ke(x,l,o.length);j.castShadow=!1,j.receiveShadow=!1,j.frustumCulled=!1,j.layers.enable(1),p.castShadow=!1,p.receiveShadow=!1,p.frustumCulled=!1,p.layers.enable(1);for(let M=0;M<o.length;M++){const v=o[M];u.position.set(v.x,v.y+.64,v.z),u.rotation.set(0,v.rotY,0),u.scale.set(1,1,v.len),u.updateMatrix(),j.setMatrixAt(M,u.matrix),u.position.set(v.x,v.y+.08,v.z),u.rotation.set(0,v.rotY,0),u.scale.set(1,1,v.len),u.updateMatrix(),p.setMatrixAt(M,u.matrix)}j.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,c.push(j,p),m.push(h,x,j,p)}return{meshes:c,disposables:m}},[e,o,l]);return _.useEffect(()=>()=>{n&&n.disposables.forEach(c=>c.dispose())},[n]),n?a.jsx(a.Fragment,{children:n.meshes.map((c,m)=>a.jsx("primitive",{object:c},m))}):null}function Us({boatMesh:e,count:o=3}){const l=_.useRef(null),n=e?e.minY:0,c=_.useMemo(()=>{const v=(i,k)=>{const g=ue(i),F=Math.exp(-Math.pow((i-15)/6.2,2)),w=Math.exp(-Math.pow((i+14.5)/6.2,2)),d=Math.max(F,w),z=k*1.95*(1-d);return new ge(g+z,0,i)},r=[];for(let i=66;i>=-24;i-=6)r.push(v(i,1));const f=ue(-30);r.push(new ge(f+2.6,0,-28.6)),r.push(new ge(f+2.1,0,-32.2)),r.push(new ge(f+0,0,-33.4)),r.push(new ge(f-2.1,0,-32.2)),r.push(new ge(f-2.6,0,-28.6));for(let i=-24;i<=66;i+=6)r.push(v(i,-1));const P=ue(71);return r.push(new ge(P-2.5,0,69.8)),r.push(new ge(P-2,0,73.4)),r.push(new ge(P+0,0,74.6)),r.push(new ge(P+2,0,73.4)),r.push(new ge(P+2.5,0,69.8)),new uo(r,!0,"centripetal",.5)},[]),m=_.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,o),[o]),u=_.useRef(null);(!u.current||u.current.length!==m.length)&&(u.current=m.map(v=>v.phase%1));const h=_.useMemo(()=>{if(!e||!m.length)return null;const v=new Ke(e.geometry,e.material,m.length);return v.frustumCulled=!1,v.layers.enable(1),v},[e,m]),x=_.useMemo(()=>{if(!e||!m.length)return null;const v=new Xe(.085,.075,.19,6),r=new Mt(.11,.07,6),f=new ke({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),P=new ke({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),i=new vo({map:bo(),color:"#ffae4e",transparent:!0,opacity:.74,blending:xo,depthWrite:!1,fog:!0});return{groups:m.map(()=>{const g=new ds,F=new To(v,f);F.layers.enable(1),F.raycast=()=>null;const w=new To(r,P);w.position.y=.125,w.layers.enable(1),w.raycast=()=>null;const d=new Ho(i);return d.scale.set(1.12,1.12,1),d.layers.enable(1),d.raycast=()=>null,g.add(F,w,d),g}),disposables:[v,r,f,P,i]}},[e,m]);_.useEffect(()=>(l.current=h,()=>{h&&h.dispose()}),[h]),_.useEffect(()=>()=>{x&&x.disposables.forEach(v=>v.dispose())},[x]);const j=_.useMemo(()=>new mt,[]),p=_.useMemo(()=>[new ge,new ge,new ge],[]),M=_.useMemo(()=>[new ge,new ge,new ge],[]);return St((v,r)=>{if(!l.current||!m.length)return;const f=Math.min(r,.05),P=v.clock.elapsedTime,i=.0036,k=u.current,g=m.length;for(let w=0;w<g;w++)c.getPointAt(k[w],p[w]),c.getTangentAt(k[w],M[w]);const F=w=>w>8.5&&w<21.5?1:w>-21&&w<-8?2:0;for(let w=0;w<g;w++){const d=p[w].z,z=M[w].z;let B=1;if(F(d)===0){const W=d>=21.5&&d<25.5&&z<0||d<=8.5&&d>4.5&&z>0,C=d>=-8&&d<-4&&z<0||d<=-21&&d>-25&&z>0;for(let t=0;t<g;t++){if(w===t)continue;const b=F(p[t].z);if(W&&b===1||C&&b===2){B=.04;break}}}k[w]=(k[w]+f*i*B)%1,c.getPointAt(k[w],p[w]),c.getTangentAt(k[w],M[w])}for(let w=0;w<g;w++)for(let d=w+1;d<g;d++){const z=p[w].z-p[d].z,B=p[w].x-p[d].x;if(Math.abs(z)<6.4&&Math.abs(B)<2.65){const G=(2.65-Math.abs(B))*.52*(B>=0?1:-1);p[w].x+=G,p[d].x-=G}}for(let w=0;w<g;w++){const d=m[w],z=p[w],B=M[w],G=Math.hypot(B.x,B.z)||1,W=B.x/G,C=B.z/G,t=Math.atan2(-B.z,B.x),b=-n*d.scale+.02+Math.sin(P*1.25+d.swayPh)*.018;j.position.set(z.x,b,z.z),j.rotation.set(Math.sin(P*.95+d.swayPh)*.012,t,Math.cos(P*.85+d.swayPh)*.015),j.scale.set(d.scale,d.scale,d.scale),j.updateMatrix(),l.current.setMatrixAt(w,j.matrix),vt[w]&&(vt[w].x=z.x,vt[w].z=z.z,vt[w].dirX=W,vt[w].dirZ=C,vt[w].active=!0),x&&x.groups[w]&&x.groups[w].position.set(z.x+W*1.92*d.scale,b+1.18*d.scale,z.z+C*1.92*d.scale)}l.current.instanceMatrix.needsUpdate=!0}),h?a.jsxs(a.Fragment,{children:[a.jsx("primitive",{object:h}),x&&x.groups.map((v,r)=>a.jsx("primitive",{object:v},r))]}):null}function Eo(e=!1,o=!1){const l=Wt({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return _.useMemo(()=>(Object.values(l).forEach(n=>{n.wrapS=Ie,n.wrapT=Ie,n.anisotropy=4,n.colorSpace=Te,n.needsUpdate=!0}),{Mat_Plaster:ut({map:l.plaster,baseColor:o?"#d4cfc2":"#d8d4c8",uvScale:o?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:e,worldTriplanar:o,side:Ae}),Mat_RoofTile:ut({map:l.roof,baseColor:"#d8d5cc",uvScale:o?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:e,worldTriplanar:o,side:Ae}),Mat_Timber:ut({map:l.timber,baseColor:"#c8ae94",uvScale:o?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:e,worldTriplanar:o,side:Ae}),Mat_Bluestone:ut({map:l.bluestone,baseColor:o?"#9e9d95":"#c4c2b8",uvScale:o?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:e,worldTriplanar:o,side:Ae}),Mat_ClayJar:ut({map:l.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:e,side:Ae}),Mat_Lattice:ut({map:l.lattice,baseColor:o?"#86705c":"#b8a088",uvScale:o?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:e,worldTriplanar:o,side:Ae})}),[l,e,o])}function Os({quality:e}){const o=te("assets/models/hy-house-waterfront.glb",de),l=te("assets/models/hy-house-corner-L.glb",de),n=te("assets/models/hy-house-courtyard.glb",de),c=te("assets/models/hy-library-tower.glb",de),m=te("assets/models/hy-corridor-pavilion.glb",de),u=te("assets/models/hy-paifang-pavilion.glb",de),h=te("assets/models/hy-wupeng-boat.glb",de),x=te("assets/models/hy-zz-rowhouse.glb",de),j=te("assets/models/hy-zz-skywell.glb",de),p=te("assets/models/hy-zz-gable.glb",de),M=te("assets/models/hy-zz-shop.glb",de),v=te("assets/models/hy-old-cottage.glb",de),r=te("assets/models/hy-old-twojin.glb",de),f=te("assets/models/hy-annex-cottage.glb",de),P=te("assets/models/hy-annex-leanto.glb",de),i=te("assets/models/hy-old-wall.glb",de),k=te("assets/models/suzhou-scenic-rocks.glb",de),g=_.useMemo(()=>{const t=fo(v.scene);return t?t.material:null},[v.scene]),F=Eo(!0,!1),w=_.useMemo(()=>new ke({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),d=_.useMemo(()=>{const t=fo(h.scene);if(!t)return null;t.geometry.boundingBox||t.geometry.computeBoundingBox();const b=t.geometry.boundingBox?t.geometry.boundingBox.min.y:0;return{geometry:t.geometry,minY:b,material:Kt(t.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[h.scene]);_.useEffect(()=>()=>{d&&d.material.dispose()},[d]);const z=Wt({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),B=_.useMemo(()=>([z.plinthMap,z.plinthNorm].forEach(t=>{t.wrapS=Ie,t.wrapT=Ie,t.repeat.set(3,1),t.needsUpdate=!0}),z.plinthMap.colorSpace=Te,new ke({color:"#c2bcb0",map:z.plinthMap,normalMap:z.plinthNorm,normalScale:new Ye(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[z.plinthMap,z.plinthNorm]),G=_.useMemo(()=>([z.pine,z.bamboo,z.willow,z.woodland].forEach(t=>{t.colorSpace=Te,t.anisotropy=4,t.needsUpdate=!0}),{pine:xt({map:z.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:xt({map:z.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:xt({map:z.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:xt({map:z.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:xt({map:z.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[z]);St(t=>{const b=t.clock.elapsedTime;G.pine.uniforms.uTime.value=b,G.bamboo.uniforms.uTime.value=b,G.willow.uniforms.uTime.value=b,G.woodland.uniforms.uTime.value=b,G.shrub.uniforms.uTime.value=b});const W=e==="low",C=_.useMemo(()=>{const t=Ds(20261220),b={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},U={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},O={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},J={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},Q=(s,y)=>y>0&&(s>43.2||Math.abs(s-26.5)<4.4)||y<0&&(Math.abs(s-43.5)<4.4||Math.abs(s-1.5)<5)||Math.abs(s-15)<3.4||Math.abs(s+14.5)<3.6||s<-128,ae={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},ee=(s,y,T=0)=>{const S=ae[String(y)]||[];for(let R=0;R<S.length;R++)if(Math.abs(s-S[R])<.8+Math.min(.45,T*.06))return!0;return!1},oe=[],We=[],ie=(s,y,T,S,R)=>{const A=Math.cos(T),H=Math.sin(T);return{x:s,z:y,ux:A,uz:-H,vx:H,vz:A,hx:S,hz:R}},be=(s,y,T=.25)=>{const S=y.x-s.x,R=y.z-s.z,A=s.hx+T*.5,H=s.hz+T*.5,E=y.hx+T*.5,L=y.hz+T*.5,N=[[s.ux,s.uz],[s.vx,s.vz],[y.ux,y.uz],[y.vx,y.vz]];for(let Z=0;Z<4;Z++){const K=N[Z][0],V=N[Z][1],q=Math.abs(S*K+R*V),ne=A*Math.abs(s.ux*K+s.uz*V)+H*Math.abs(s.vx*K+s.vz*V),se=E*Math.abs(y.ux*K+y.uz*V)+L*Math.abs(y.vx*K+y.vz*V);if(q>ne+se)return!1}return!0},Me=(s,y,T=1.4,S=50)=>{for(const R of[-1,1])for(const A of[-1,1]){const H=s.x+R*s.hx*s.ux+A*s.hz*s.vx,E=s.z+R*s.hx*s.uz+A*s.hz*s.vz,L=ue(E),N=Ce(E),Z=(H-L)*y-N;if(Z<T||Z>S||E<-126||E>64||dt(H,E,1.1))return!1}return!0},ze=(s,y=.25)=>{for(let T=0;T<oe.length;T++)if(be(s,oe[T],y))return!1;return!0},le=(s,y,T,S,R,A=0)=>{const H=ce(s,y,T);oe.push(ie(H.x,H.z,H.rotY+A,S,R))},Fe=ce(48,1,4.15);oe.push(ie(Fe.x,Fe.z,-.22,4.85,3.05));const D=ce(54.2,1,4.2);oe.push(ie(D.x,D.z,-.18,5.2,3.6)),le(43.5,-1,2.55,3.7,3.5),le(26.5,1,2.45,4.1,3.3),le(1.5,-1,2.15,4.9,2.5),le(15,-1,2,2.5,2.4),le(15,1,2,2.5,2.4),le(-14.5,-1,2.2,3,2.4),le(-14.5,1,2.2,3,2.4);for(const s of Re){const y=ue(s.z),T=Ce(s.z),S=18,R=s.length/S;for(let A=0;A<S;A++){const H=A*R,E=(A+1)*R,L=.5*(H+E),N=y+s.side*(T+L),Z=Ze(s,H),K=Ze(s,E),V=Ze(s,L),q=ft(s,L);if(q<.15)continue;const ne=s.side*R,se=K-Z,he=-Math.atan2(se,ne);oe.push(ie(N,V,he,Math.hypot(ne,se)*.55+.75,q+1.35))}}for(const s of Je){const T=(s.endD-s.startD)/14;for(let S=0;S<14;S++){const R=s.startD+S*T,A=s.startD+(S+1)*T,H=.5*(R+A),E=eo(s,R),L=eo(s,A),N=eo(s,H);if(N.hw<.15)continue;const Z=L.x-E.x,K=L.z-E.z,V=-Math.atan2(K,Z);oe.push(ie(N.x,N.z,V,Math.hypot(Z,K)*.56+.75,N.hw+1.4))}}le(-6.8,-1,4.4,4.4,4.4),le(-26.2,1,4.4,4.4,4.4),le(-52.5,-1,4.2,4,4.2);const Y=(s,y,T,S,R=1,A=0,H=!1,E=null,L=1,N=1,Z=1,K=1)=>{const V=ce(y,T,S),q=V.rotY+A,ne=R*Z,se=R*K,he={x:V.x,y:E!==null?E:X,z:V.z,rotY:q,sx:ne,sy:R*L,sz:se,side:T,tier:N,seed:t()};b[s].push(he);const Le=O[s]||{hx:4.8,hz:4.8};oe.push(ie(V.x,V.z,q,Le.hx*ne,Le.hz*se)),s==="zzSkywell"&&We.push({x:V.x,z:V.z,rotY:q,side:T,scale:R});const Ue=`${T}_${N}`;U[Ue]&&U[Ue].push({z:y,halfSpan:(J[s]||5)*ne,offsetOut:S,y:X,bucket:s})},Ge=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const s of Ge){if(Q(s.z,s.side))continue;const y=O[s.type];let T=!1;for(const S of[1,.92,.86]){const R=s.sc*S,A=s.type==="waterfront"?3.55*R:1.55+y.hz*R;for(const H of[0,-.8,.8,-1.6,1.6]){const E=s.z+H,L=ce(E,s.side,A),N=ie(L.x,L.z,L.rotY,y.hx*R,y.hz*R);if(ze(N,.06)){Y(s.type,E,s.side,A,R,(t()-.5)*.02,!1,s.type==="waterfront"?.02:X,s.type==="oldCottage"?.96+t()*.06:s.type==="zzShop"?.82+t()*.14:s.type==="waterfront"?.88+t()*.12:.92+t()*.14,1),T=!0;break}}if(T)break}}const ve=({z:s,side:y,offsetOut:T,bucket:S,scale:R,syMul:A,orientMode:H=0,tier:E=2,gap:L=.04,respectAlleys:N=!0,sxMul:Z=1,szMul:K=1,wavefrontMinD:V=null})=>{const q=O[S];if(!q)return!1;const ne=R*Z,se=R*K,he=H===1?Math.PI*.5:H===2?-Math.PI*.5:H===3?Math.PI:0,Le=(t()-.5)*.014,Ue=H===1||H===2?q.hz*se:q.hx*ne;if(N){const ye=ae[String(y)]||[];for(let Ee=0;Ee<ye.length;Ee++)if(Math.abs(s-ye[Ee])<Ue+.9)return!1}const Se=W?33:52,_e=ye=>{const Ee=ce(s,y,ye),xe=Ee.rotY+he+Le,fe=ie(Ee.x,Ee.z,xe,q.hx*ne,q.hz*se);return!Me(fe,y,1.35,Se)||!ze(fe,L)?null:{d:ye,rotOff:xe-Ee.rotY}};let re=_e(T);if(V!==null){const ye=H===1||H===2?q.hx*ne:q.hz*se,Ee=Math.max(1.5+ye,V+ye);if(re)for(let xe=T-.55;xe>=Ee;xe-=.55){const fe=_e(xe);if(!fe)break;re=fe}else for(let xe=T+.65;xe<=T+5.5;xe+=.65){const fe=_e(xe);if(fe){re=fe;break}}}return re?(Y(S,s,y,re.d,R,re.rotOff,!1,X,A,E,Z,K),!0):!1},me=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const s of me)W&&s.z<-35||ve({z:s.z,side:s.side,offsetOut:s.off,bucket:"library",scale:s.sc,syMul:s.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const at=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const s of at)ve({z:s.z,side:s.side,offsetOut:s.d,bucket:s.bucket,scale:s.sc,syMul:s.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:s.minD});const pe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],et=(s,y,T,S,R,A,H,E=!1,L=9.4)=>{let N=R,Z=H,K=0,V=2+Math.floor(t()*3);const q=ae[String(s)]||[];for(;N>A;){let ne=!1;for(let re=0;re<q.length;re++){const ye=q[re];if(N<=ye+.95&&N>=ye-.95){N=ye-1,K=0,ne=!0;break}}if(ne)continue;let se=A;for(let re=0;re<q.length;re++){const ye=q[re];ye+.92<N&&ye+.92>se&&(se=ye+.92)}const he=N-se;if(he<4.4){N=se-1.85,K=0;continue}const Le=K>=V,Ue=Le?.65+t()*.3:.04;let Se;if(E){Se=he>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:he>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const re=Z%Se.length;Se=[...Se.slice(re),...Se.slice(0,re)]}else{const re=pe[Z%pe.length];Se=he<7.2?["oldTwoJin","zzGable"]:he<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[re,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}Z++;let _e=0;for(let re=0;re<Se.length&&_e===0;re++){const ye=Se[re],Ee=(t()-.5)*.8;if(ye==="paired_cottage_row"||ye==="paired_shop_cottage"||ye==="paired_cottage_corner"){const xe=ye==="paired_shop_cottage"?"zzShop":"oldCottage",fe=ye==="paired_cottage_row"?"zzRowhouse":ye==="paired_cottage_corner"?"cornerL":"oldCottage",we=xe==="oldCottage"?.9+t()*.08:.86+t()*.08,Oe=fe==="zzRowhouse"?.86+t()*.08:.88+t()*.08,He=O[xe],$e=O[fe],nt=Math.max(He.hx*we,$e.hx*Oe)*2;if(nt>he+.15)continue;const ht=N-nt*.5,Ht=y+He.hz*we+Ee,$t=Ht+He.hz*we+.65+$e.hz*Oe;if($t+$e.hz*Oe>T+2)continue;const ts=ve({z:ht,side:s,offsetOut:Ht,bucket:xe,scale:we,syMul:xe==="oldCottage"?.95+t()*.08:.8+t()*.12,orientMode:0,tier:S,gap:.06,respectAlleys:!1,wavefrontMinD:L}),os=ve({z:ht+(t()-.5)*.7,side:s,offsetOut:$t,bucket:fe,scale:Oe,syMul:fe==="oldCottage"||fe==="cornerL"?.96+t()*.08:.98+t()*.14,orientMode:0,tier:S,gap:.06,respectAlleys:!1,wavefrontMinD:L});(ts||os)&&(_e=nt+Ue)}else{const xe=ye==="oldCottage_single"?"oldCottage":ye==="zzShop_single"?"zzShop":ye==="cornerL_single"?"cornerL":ye,fe=O[xe],we=xe==="zzSkywell"||xe==="courtyard"?.88+t()*.08:xe==="oldTwoJin"||xe==="zzGable"?.9+t()*.1:.86+t()*.1;let Oe=1;const He=fe.hx*we*2;(xe==="zzRowhouse"||xe==="zzShop"||xe==="zzGable")&&he-He>.2&&he-He<He*.14&&(Oe=Math.min(1.13,he/He));const $e=He*Oe;if($e>he+.15)continue;const nt=N-$e*.5,ht=y+fe.hz*we+Ee;if(ht+fe.hz*we>T+2.2)continue;const Ht=xe==="oldCottage"||xe==="oldTwoJin"||xe==="cornerL"?.94+t()*.1:xe==="zzSkywell"||xe==="courtyard"?.9+t()*.12:.8+t()*.24;ve({z:nt,side:s,offsetOut:ht,bucket:xe,scale:we,syMul:Ht,orientMode:0,tier:S,gap:.06,respectAlleys:!1,sxMul:Oe,szMul:1,wavefrontMinD:L})&&(_e=$e+Ue)}}_e>0?(N-=_e,Le?(K=0,V=2+Math.floor(t()*3)):K++):N-=2.2}},bt=W?-86:-122;for(const s of[-1,1])et(s,10.6,26.5,2,s>0?58:56,bt,s>0?0:4,!1,9.2),W||(et(s,26.8,42.5,3,61,bt,s>0?5:1,!1,12),et(s,42,51.5,3,61,bt,s>0?2:0,!0,24));if(!W){const s=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const y of[-1,1])for(let T=56;T>=bt;T-=2.5)for(let S=10.5;S<=47;S+=3.2){const A=(Math.floor((T+300)/7+S)%s.length+s.length)%s.length;let H=!1;for(let E=0;E<s.length&&!H;E++){const L=s[(A+E)%s.length],N=L==="oldCottage"||L==="oldTwoJin"?.86+t()*.08:.84+t()*.08,Z=L==="oldCottage"||L==="oldTwoJin"?.94+t()*.08:.82+t()*.16,K=L==="cornerL"||L==="oldCottage"?[0,3,1,2]:[0,3];for(let V=0;V<K.length&&!H;V++)H=ve({z:T,side:y,offsetOut:S,bucket:L,scale:N,syMul:Z,orientMode:K[V],tier:S<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:S<18?9.2:12})}}}(()=>{const y=W?31:49,T=W?-84:-119,S=56,R=y-4+1,A=S-T+1,H=(L,N,Z,K=.24)=>{const V=L-Z.x,q=N-Z.z,ne=Math.abs(V*Z.ux+q*Z.uz),se=Math.abs(V*Z.vx+q*Z.vz);return ne<=Z.hx+K&&se<=Z.hz+K};let E=0;for(const L of[-1,1]){const N=ae[String(L)]||[],Z=new Uint8Array(R*A);for(let K=0;K<A;K++){const V=T+K;let q=!1;for(let se=0;se<N.length;se++)if(Math.abs(V-N[se])<1.05){q=!0;break}const ne=Math.abs(V-15)<7||Math.abs(V+14.5)<7;for(let se=0;se<R;se++){const he=4+se,Le=K*R+se;if(q||ne&&he<9.5){Z[Le]=1;continue}if(L>0&&V>42&&he<11){Z[Le]=1;continue}if(L<0&&V>38&&V<49&&he<8){Z[Le]=1;continue}const Ue=ce(V,L,he);for(let Se=0;Se<oe.length;Se++)if(H(Ue.x,Ue.z,oe[Se],.28)){Z[Le]=1;break}}}for(let K=0;K<A;K++)for(let V=0;V<R;V++){if(Z[K*R+V])continue;let q=0;for(;q<8&&K+q<A&&!Z[(K+q)*R+V];)q++;if(q<3)continue;let ne=1;for(;ne<8&&V+ne<R;){let fe=!0;for(let we=0;we<q;we++)if(Z[(K+we)*R+(V+ne)]){fe=!1;break}if(!fe)break;ne++}let se=0;for(;se<8&&V+se<R&&!Z[K*R+(V+se)];)se++;let he=1;for(;he<8&&K+he<A;){let fe=!0;for(let we=0;we<se;we++)if(Z[(K+he)*R+(V+we)]){fe=!1;break}if(!fe)break;he++}if(he*se>q*ne&&he>=3&&se>=3&&(q=he,ne=se),q<3||ne<3)continue;for(let fe=0;fe<q;fe++)for(let we=0;we<ne;we++)Z[(K+fe)*R+(V+we)]=1;const Le=T+K+(q-1)*.5,Ue=4+V+(ne-1)*.5,Se=q,_e=ne,re=ce(Le,L,Ue),ye=ie(re.x,re.z,re.rotY,Se*.48,_e*.48);if(!ze(ye,.04))continue;oe.push(ye),E++;const Ee=Ue<8.8;if(Ee&&Se>=3.2&&_e>=3.2||Se>=4&&_e>=4&&E%10<4){const we=ce(Le,L,Ue-_e*.42);b.walls.push({x:we.x,y:X,z:we.z,rotY:we.rotY,len:Se*.86,height:2.25});const Oe=ce(Le+Se*.42,L,Ue);b.walls.push({x:Oe.x,y:X,z:Oe.z,rotY:Oe.rotY+Math.PI*.5,len:_e*.82,height:2.25});const He=Math.min(.84,Math.max(.52,Math.min(Se,_e)*.135));b.woodland.push({x:re.x,y:X-.18,z:re.z,rotY:t()*Math.PI*2,sx:He,sy:He*1.06,sz:He,seed:t()}),E%2===0?b.props.wells.push({x:re.x+L*.65,y:X,z:re.z+.55,rotY:t()*Math.PI,scale:.84}):b.scenicRocks.push({x:re.x-L*.55,y:X-.04,z:re.z-.45,rotY:t()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:E%3})}else if(!Ee){const fe=Math.max(Se,_e),we=Math.min(Se,_e),Oe=_e>Se*1.15;if(fe>=5.2&&we>=3.8){const He=Math.max(.74,Math.min(1.16,fe*.96/7.02)),$e=Math.max(.74,Math.min(1.18,we*.96/5.05)),nt=.88+t()*.14;b.annexCottage.push({x:re.x,y:X,z:re.z,rotY:re.rotY+(Oe?Math.PI*.5:t()>.5?0:Math.PI),sx:He,sy:nt,sz:$e,side:L,tier:3,seed:t()})}else{const He=Math.max(.84,Math.min(1.38,we*.95/2.7)),$e=Math.max(.82,Math.min(1.38,fe*.95/3.48)),nt=.92+t()*.14,ht=Oe?t()>.5?0:Math.PI:t()>.5?Math.PI*.5:-Math.PI*.5;b.annexLeanto.push({x:re.x,y:X,z:re.z,rotY:re.rotY+ht,sx:He,sy:nt,sz:$e,side:L,tier:3,seed:t()})}}}}})();for(let s=0;s<We.length;s++){const y=We[s];b.props.rockeries.push({x:y.x,y:X+4.35*y.scale,z:y.z,rotY:y.rotY+s*.9,scale:y.scale*(.95+t()*.16)})}const zt=[],Ft=(s,y,T,S=5.5)=>{const R=ie(s,y,0,T,T);if(!ze(R,.3))return!1;for(let A=0;A<zt.length;A++){const H=zt[A];if(Math.hypot(s-H.x,y-H.z)<T+H.r+S)return!1}return!0};let zo=0,_t=0,Mo=0;const Io=W?10:18,So=W?16:36,No=W?8:22;for(const s of[-1,1])for(let y=50;y>=-98;y-=3.2)if(!(Math.abs(y-15)<3||Math.abs(y+14.5)<3.2))for(let T=3.8;T<=(W?26:44);T+=2.8){if(s>0&&y>42.5&&T<10.5||s<0&&y>39&&y<48&&T<7.5)continue;const S=ce(y+(t()-.5)*.7,s,T+(t()-.5)*.7);if(zo<Io&&Ft(S.x,S.z,1.25,5.2)){if(b.props.wells.push({x:S.x,y:X,z:S.z,rotY:t()*Math.PI,scale:.9}),ze(ie(S.x+1.05,S.z+.5,0,.45,.45),.12)&&b.props.jars.push({x:S.x+1.05,y:X,z:S.z+.5,scale:.88}),_t<So&&ze(ie(S.x-s*1.1,S.z-.75,0,.75,.75),.12)){const R=.72+t()*.22;b.bamboo.push({x:S.x-s*1.1,y:X-.04,z:S.z-.75,rotY:t()*Math.PI*2,sx:R,sy:R*1.08,sz:R,seed:t()}),_t++}zt.push({x:S.x,z:S.z,r:1.4}),zo++}else if(Mo<No&&T>=5.2&&Ft(S.x,S.z,1.75,5.8)){const R=.46+t()*.2;b.woodland.push({x:S.x,y:X-.16,z:S.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1.02+t()*.12),sz:R,seed:t()}),zt.push({x:S.x,z:S.z,r:1.8}),Mo++}else if(_t<So&&Ft(S.x,S.z,1.05,4.2)){const R=.68+t()*.24;b.bamboo.push({x:S.x,y:X-.04,z:S.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1+t()*.16),sz:R,seed:t()}),t()>.5&&ze(ie(S.x+s*.95,S.z+.65,S.rotY,.85,.32),.12)&&b.props.benches.push({x:S.x+s*.95,y:X,z:S.z+.65,rotY:S.rotY,scale:.88}),zt.push({x:S.x,z:S.z,r:1.15}),_t++}}for(const s of[-1,1]){const y=ae[String(s)];for(let T=0;T<y.length;T++){const S=y[T];if(!Q(S,s)){const R=ce(S,s,2);b.props.lanterns.push({x:R.x,y:X,z:R.z,rotY:R.rotY,scale:.94});const A=ce(S+1.15,s,2.8);b.props.jars.push({x:A.x,y:X,z:A.z,scale:.95})}}}const kt=(s,y,T,S,R,A=!0,H=!1)=>{if(S<1.35)return!1;const E=ie(s,y,T,S*.46,.24);return H&&!ze(E,.08)?!1:(b.walls.push({x:s,y:X,z:y,rotY:T,len:S,height:R}),!0)};for(const s of[-1,1]){for(const y of[1]){const T=U[`${s}_${y}`];T.sort((S,R)=>R.z-S.z);for(let S=0;S<T.length-1;S++){const R=T[S],A=T[S+1],H=R.z-R.halfSpan,E=A.z+A.halfSpan,L=H-E;if(L>1.8&&L<18){const N=.5*(H+E);if(y===1&&Q(N,s))continue;const Z=y===1?Math.max(3.8,Math.min(4.8,.5*(R.offsetOut+A.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(R.offsetOut+A.offsetOut))),K=2.28+t()*.28;if(L>6.4&&!ee(N,s,.2)){const V=(L-2.35)*.5,q=ce(H-V*.5,s,Z),ne=ce(E+V*.5,s,Z);kt(q.x,q.z,q.rotY,V,K,!0,!0),kt(ne.x,ne.z,ne.rotY,V,K,!0,!0);const se=ce(N+1.35,s,Z-.58),he=ce(N-1.35,s,Z-.58);b.props.planters.push({x:se.x,y:X,z:se.z,scale:.95}),b.props.planters.push({x:he.x,y:X,z:he.z,scale:.95})}else if(!ee(N,s,.15)){const V=L>4.2?L-1.4:L-.15,q=ce(N,s,Z);kt(q.x,q.z,q.rotY,V,K,!0,!0)}}}}for(let y=44;y>=-54;y-=6.8)if(!(Q(y,s)||ee(y,s,.6)))for(const[T,S]of[[8.2,4.2],[14.8,4.4]]){const R=ce(y+(t()-.5)*1.4,s,T);kt(R.x,R.z,R.rotY+Math.PI*.5,S,2.25+t()*.22,!0,!0)&&t()>.35&&b.props.jars.push({x:R.x+(t()-.5)*.8,y:X,z:R.z+.58,scale:.92})}}const Uo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const s of Uo){const y=ce(s.z,s.side,s.off);kt(y.x,y.z,y.rotY,s.len,s.height,!0,!1)}const Oo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const s of Oo){const y=ce(s.z,s.side,.34);b.props.bollards.push({x:y.x,y:1.02,z:y.z,rotY:t()*Math.PI,scale:.94})}for(const s of[-1,1]){for(let y=20;y>=-70;y-=16){if(Q(y,s)||s===-1&&Math.abs(y-6.8)<9)continue;const T=ce(y+(t()-.5)*2,s,2.85);dt(T.x,T.z,1.4)||b.props.benches.push({x:T.x,y:X,z:T.z,rotY:T.rotY,scale:.96})}for(let y=24;y>=-72;y-=14.5){if(Q(y,s))continue;const T=ce(y+1.2,s,2.75);t()>.35&&b.props.lanterns.push({x:T.x,y:X,z:T.z,rotY:T.rotY,scale:.92});const S=ce(y-2.6,s,3.25+t()*.4);t()>.35&&!dt(S.x,S.z,1.2)&&b.props.jars.push({x:S.x,y:X,z:S.z,scale:.88+t()*.22})}}for(const s of Re){const y=ue(s.z),T=Ce(s.z),S=9.2,R=Ze(s,S),A=Ze(s,S+1.5)-Ze(s,S-1.5),H=s.side*3;b.mooredBoats.push({x:y+s.side*(T+S),z:R,rotY:-Math.atan2(A,H),scale:.72});for(const E of[-1,1]){const L=s.z+E*(s.halfW+1.55);b.props.lanterns.push({x:y+s.side*(T+2.95),y:X,z:L,rotY:s.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let At=0;const ko=W?16:34;for(const s of[-1,1])for(let y=48;y>=-54&&At<ko;y-=4.6)if(!ee(y,s,.5))for(let T=5.4;T<=19.6&&At<ko;T+=3.8){const S=ce(y+(t()-.5)*.9,s,T+(t()-.5)*.8);if(!Ft(S.x,S.z,1.9,3.2))continue;const R=At%4,A=S.rotY+(t()>.5?0:Math.PI*.5);R===0&&T>=6.4?(b.props.canopies.push({x:S.x,y:X,z:S.z,rotY:A,scale:.96+t()*.14}),b.props.teaSets.push({x:S.x,y:X,z:S.z,rotY:A+.2,scale:.96}),b.props.planters.push({x:S.x+1.45,y:X,z:S.z+1.05,scale:.92}),b.props.lanterns.push({x:S.x-1.55,y:X,z:S.z-.95,rotY:A,scale:.86})):R===1?(b.props.flowerbeds.push({x:S.x,y:X,z:S.z,rotY:A,scale:.95+t()*.18}),b.shrub.push({x:S.x,y:X+.28,z:S.z,rotY:t()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:t()}),b.props.planters.push({x:S.x+1.45,y:X,z:S.z,scale:.88})):R===2?(b.props.teaSets.push({x:S.x,y:X,z:S.z,rotY:t()*Math.PI,scale:.94}),b.props.jars.push({x:S.x+1.35,y:X,z:S.z-.85,scale:.92}),b.props.jars.push({x:S.x+1.72,y:X,z:S.z-.42,scale:.78}),b.props.crates.push({x:S.x-1.35,y:X,z:S.z+.85,rotY:A,scale:.95})):(b.props.benches.push({x:S.x,y:X,z:S.z,rotY:A,scale:.96}),b.props.crates.push({x:S.x+1.25,y:X,z:S.z+.35,rotY:A+.12,scale:.94}),b.props.jars.push({x:S.x-1.25,y:X,z:S.z+.25,scale:.95}),b.props.planters.push({x:S.x-1.55,y:X,z:S.z-.45,scale:.92})),zt.push({x:S.x,z:S.z,r:2}),At++}const lt=(s,y,T=2.4)=>ze(ie(s,y,0,T,T),.18),Vo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const s of Vo){const y=ce(s.z,s.side,.42),T=y.x-s.side*.3;lt(T+s.side*.65,y.z,1.35)&&b.willow.push({x:T,y:.88,z:y.z,rotY:y.rotY+(t()-.5)*.35,tiltZ:s.side*s.lean,tiltX:(t()-.5)*.06,sx:s.sc*.86,sy:s.sc*1.04,sz:s.sc*.86,seed:t()})}const Gt=(s,y,T,S=4,R=1)=>{const A=ce(s,y,T);for(let H=0;H<S;H++){const E=H/S*Math.PI*2+t()*.9,L=H===0?0:.72+t()*.85,N=(H===0?.95:.48+t()*.42)*R;b.scenicRocks.push({x:A.x+Math.cos(E)*L,y:X-.05,z:A.z+Math.sin(E)*L,rotY:t()*Math.PI*2,rx:(t()-.5)*.14,rz:(t()-.5)*.14,sx:N*(.9+t()*.28),sy:N*(.85+t()*.32),sz:N*(.88+t()*.28),variant:H===0?0:H%2===1?1:2})}},qt=(s,y,T,S=12,R=2,A=5.4,H=!0)=>{const E=ce(s,y,T);if(!(H&&!lt(E.x,E.z,1.05))){for(let L=0;L<S;L++){const N=t()*Math.PI*2,Z=Math.sqrt(t())*1.15;b.bambooStalks.push({x:E.x+Math.cos(N)*Z,y:X-.06,z:E.z+Math.sin(N)*Z,h:A+(t()-.35)*1.9,thick:.85+t()*.45,rotY:t()*Math.PI*2,tiltX:(t()-.5)*.1,tiltZ:(t()-.5)*.1})}for(let L=0;L<R;L++){const N=.95+t()*.32;b.bamboo.push({x:E.x+(t()-.5)*1.1,y:X-.08,z:E.z+(t()-.5)*1.1,rotY:t()*Math.PI*2,sx:N*.95,sy:N*1.18,sz:N*.95,seed:t()})}}};qt(46.6,1,9.2,16,3,5.8,!1),qt(49.8,1,9.2,12,2,5.2,!1);{const s=ce(44.2,1,8.6);lt(s.x,s.z,1.15)&&b.willow.push({x:s.x,y:X-.1,z:s.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const y=ce(48.2,1,8.6);lt(y.x,y.z,1.05)&&b.willow.push({x:y.x,y:X-.1,z:y.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Gt(48.4,1,8.9,5,1.05),Gt(51,1,8.7,4,.92),Gt(45.8,1,8.6,3,.85);for(const s of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const y=ce(s.z,1,s.off);b.shrub.push({x:y.x,y:X-.14,z:y.z,rotY:t()*Math.PI*2,sx:s.sc,sy:s.sc*.88,sz:s.sc,seed:t()})}const Zo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const s of Zo)if(Gt(s.z,s.side,s.off,s.rocks,.78),s.bamboo&&qt(s.z+.5,s.side,s.off+.75,9,2,5.1),s.shrub){const y=ce(s.z-.4,s.side,s.off-.15),T=.54+t()*.18;b.shrub.push({x:y.x,y:X-.12,z:y.z,rotY:t()*Math.PI*2,sx:T,sy:T*.84,sz:T,seed:t()})}const Xo=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const s of Xo){const y=s.z1-s.z0;if(y<1.8)continue;const T=Math.max(1,Math.round(y/2.25)),S=[];for(let R=0;R<=T;R++){const A=s.z0+y*R/T,H=ue(A),E=Ce(A),L=H+s.side*(E+.26),N=Zt(A);S.push({x:L,y:X-.02,z:A,rotY:-N}),b.railingPosts.push({x:L,y:X-.02,z:A,rotY:-N})}for(let R=0;R<T;R++){const A=S[R],H=S[R+1],E=H.x-A.x,L=H.z-A.z,N=Math.hypot(E,L);b.railingSpans.push({x:.5*(A.x+H.x),y:X-.02,z:.5*(A.z+H.z),rotY:Math.atan2(E,L),len:N+.04})}}const Jo=[b.waterfront,b.cornerL,b.courtyard,b.library,b.corridor,b.paifang,b.zzRowhouse,b.zzSkywell,b.zzGable,b.zzShop,b.oldCottage,b.oldTwoJin,b.annexCottage,b.annexLeanto],Bt=[];for(const s of Jo)for(let y=0;y<s.length;y++)Bt.push(s[y]);const Co=(s,y,T,S=9.5)=>{const R=S*S;for(let A=0;A<Bt.length;A++){const H=Bt[A].x-s,E=Bt[A].z-y;if(E*T>.4&&H*H+E*E<=R)return!0}return!1},Po=(s,y,T=.35)=>s>Tt(y)-T&&s<Rt(y)+T,Dt=s=>{if(!(s.length<2)){for(let y=0;y<s.length;y++){const T=s[y],S=s[Math.max(0,y-1)],R=s[Math.min(s.length-1,y+1)],A=Math.atan2(R.x-S.x,R.z-S.z);b.railingPosts.push({x:T.x,y:X-.02,z:T.z,rotY:A})}for(let y=0;y<s.length-1;y++){const T=s[y],S=s[y+1],R=S.x-T.x,A=S.z-T.z,H=Math.hypot(R,A);b.railingSpans.push({x:.5*(T.x+S.x),y:X-.02,z:.5*(T.z+S.z),rotY:Math.atan2(R,A),len:H+.04})}}},Wo=2.25;for(let s=0;s<Re.length;s++){const y=Re[s],T=ue(y.z),S=Ce(y.z),R=3.2,A=Math.min(y.length-2,46),H=Math.max(2,Math.round((A-R)/Wo));for(const E of[-1,1]){let L=[];for(let N=0;N<=H;N++){const Z=R+(A-R)*N/H,K=T+y.side*(S+Z),V=Ze(y,Z)+E*(ft(y,Z)+.22);let q=Po(K,V,.35)||!Co(K,V,E,9.5);if(!q){for(let ne=0;ne<Je.length;ne++)if(it(ne,K,V,.55)){q=!0;break}}q?(Dt(L),L=[]):L.push({x:K,z:V})}Dt(L)}}for(let s=0;s<Je.length;s++){const y=Je[s],T=Re[y.parentIdx],S=ue(T.z),R=Ce(T.z),A=y.startD,H=Math.min(y.endD-2,46);if(H<=A+2)continue;const E=Math.max(2,Math.round((H-A)/Wo));for(const L of[-1,1]){let N=[];for(let Z=0;Z<=E;Z++){const K=A+(H-A)*Z/E,V=S+T.side*(R+K),q=yt(y,K)+L*(wt(y,K)+.22);let ne=Po(V,q,.35)||!Co(V,q,L,9.5);if(!ne){for(let se=0;se<Re.length;se++)if(rt(se,V,q,.55)){ne=!0;break}}ne?(Dt(N),N=[]):N.push({x:V,z:q})}Dt(N)}}const Ko=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const s of Ko){const y=ce(s.z,s.side,s.off);lt(y.x,y.z,3.2*s.sc)&&b.woodland.push({x:y.x,y:X-.25,z:y.z,rotY:t()*Math.PI*2,sx:s.sc*.88,sy:s.sc*.96,sz:s.sc*.88,seed:t()})}const pt=W?34:52,qo=W?13:10.5,$o=W?-98:-140;for(let s=64;s>=$o;s-=qo)for(const y of[-1,1]){const T=Math.sin(s*.068+y*1.35)*3.8+Math.cos(s*.031-y*.7)*2.4,S=Math.sin(s*.095-y*.8)>.72,R=W?[pt+3.2]:S?[pt+2.8]:[pt+2.8,pt+9.2+T*.45];for(const A of R){if(t()<.16)continue;const H=ue(s),E=Ce(s),L=H+y*(E+Math.max(pt+2,A)+(t()-.5)*3.2),N=s+(t()-.5)*3,Z=.96+t()*.42;lt(L,N,3*Z*.72)&&b.woodland.push({x:L,y:Ne(L,N)-.35,z:N,rotY:t()*Math.PI*2,sx:Z*1.05,sy:Z*.94,sz:Z*1.05,seed:t()})}}const Qo=W?[-94]:[-129,-138];for(const s of Qo){const y=ue(s),T=Ce(s);for(const S of[-1,1])for(let R=3.8;R<=pt+20;R+=7.8){const A=y+S*(T+R+(t()-.5)*2.8),H=s+(t()-.5)*3.2,E=1.44+t()*.48;lt(A,H,3.4*E*.72)&&b.woodland.push({x:A,y:Ne(A,H)-.4,z:H,rotY:t()*Math.PI*2,sx:E*1.15,sy:E*1.06,sz:E*1.15,seed:t()})}}const es=W?[66,76]:[66,75,85];for(const s of es){const y=ue(s),T=Ce(s);for(const S of[-1,1])for(let R=9.5;R<=pt+20;R+=7.8){const A=y+S*(T+R+(t()-.5)*2.8),H=s+(t()-.5)*3.2;if(H<70&&Math.abs(A)<16)continue;const E=1.4+t()*.46;lt(A,H,3.4*E*.72)&&b.woodland.push({x:A,y:Ne(A,H)-.4,z:H,rotY:t()*Math.PI*2,sx:E*1.14,sy:E*1.05,sz:E*1.14,seed:t()})}}for(let s=0;s<b.walls.length;s++){const y=b.walls[s],T=Math.max(1,Math.round(y.len/4.2)),S=y.len/T,R=Math.cos(y.rotY),A=Math.sin(y.rotY),H=(y.height||2.25)/2.25;for(let E=0;E<T;E++){const L=(E-(T-1)*.5)*S;b.oldWalls.push({x:y.x+R*L,y:y.y!==void 0?y.y:X,z:y.z-A*L,rotY:y.rotY,sx:S/4,sy:H,sz:1,side:y.x>=0?1:-1,tier:1,seed:t()})}}return b},[W]);return a.jsxs("group",{name:"SuzhouInstancedVillage",children:[a.jsx(Ve,{gltfScene:o.scene,placements:C.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:z.plinthMap,floorBlendMaxY:1.15}),a.jsx(Ve,{gltfScene:l.scene,placements:C.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.46}),a.jsx(Ve,{gltfScene:n.scene,placements:C.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.56}),a.jsx(Ve,{gltfScene:c.scene,placements:C.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.52}),a.jsx(Ve,{gltfScene:m.scene,placements:C.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:z.plinthMap,floorBlendMaxY:1.32}),a.jsx(Ve,{gltfScene:u.scene,placements:C.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:1.26}),a.jsx(Ve,{gltfScene:x.scene,placements:C.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.34}),a.jsx(Ve,{gltfScene:j.scene,placements:C.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.32}),a.jsx(Ve,{gltfScene:p.scene,placements:C.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.32}),a.jsx(Ve,{gltfScene:M.scene,placements:C.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.34}),a.jsx(Ve,{gltfScene:v.scene,placements:C.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.24}),a.jsx(Ve,{gltfScene:r.scene,placements:C.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.28}),a.jsx(Ve,{gltfScene:f.scene,overrideMaterial:g,placements:C.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.24}),a.jsx(Ve,{gltfScene:P.scene,overrideMaterial:g,placements:C.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.24}),a.jsx(Ve,{gltfScene:i.scene,overrideMaterial:g,placements:C.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),a.jsx(Ls,{propsData:C.props,stoneMat:F.Mat_Bluestone,clayMat:F.Mat_ClayJar,wallMat:F.Mat_Plaster,tileMat:F.Mat_RoofTile,timberMat:F.Mat_Timber,glowMat:w}),a.jsx(Es,{gltfScene:k.scene,placements:C.scenicRocks,albedoMap:z.plinthMap,normalMap:z.plinthNorm}),a.jsx(Is,{placements:C.bambooStalks}),a.jsx(Ns,{posts:C.railingPosts,spans:C.railingSpans,stoneMat:B}),a.jsx(Nt,{placements:C.bamboo,material:G.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),a.jsx(Nt,{placements:C.willow,material:G.willow,width:3.7,height:5,crossCount:3,reflect:!0}),a.jsx(Nt,{placements:C.shrub,material:G.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),a.jsx(Nt,{placements:C.woodland,material:G.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),a.jsx(Us,{boatMesh:d,count:3})]})}te.preload("assets/models/hy-house-waterfront.glb",de);te.preload("assets/models/hy-house-corner-L.glb",de);te.preload("assets/models/hy-house-courtyard.glb",de);te.preload("assets/models/hy-library-tower.glb",de);te.preload("assets/models/hy-corridor-pavilion.glb",de);te.preload("assets/models/hy-paifang-pavilion.glb",de);te.preload("assets/models/hy-wupeng-boat.glb",de);te.preload("assets/models/hy-zz-rowhouse.glb",de);te.preload("assets/models/hy-zz-skywell.glb",de);te.preload("assets/models/hy-zz-gable.glb",de);te.preload("assets/models/hy-zz-shop.glb",de);te.preload("assets/models/hy-old-cottage.glb",de);te.preload("assets/models/hy-old-twojin.glb",de);te.preload("assets/models/hy-annex-cottage.glb",de);te.preload("assets/models/hy-annex-leanto.glb",de);te.preload("assets/models/hy-old-wall.glb",de);te.preload("assets/models/suzhou-scenic-rocks.glb",de);const tt="assets/draco/",I=()=>null;function Ut(e,o,l=1.15,n=null,c=-1,m="#ffffff",u=.22,h=1){let x=null;return e.traverse(j=>{!x&&j.isMesh&&j.geometry&&(x={geometry:j.geometry,material:Kt(j.material,{fogStart:66,fogEnd:305,waterDamp:u,brightness:l,colorTint:m,plasterLift:h,bluestoneMap:n,floorBlendMaxY:c,cacheKey:o})})}),x}function Pt(e,o){const l=[];return e.traverse(n=>{if(n.isMesh&&n.name.startsWith(o+"__")){const c=n.name.slice((o+"__").length);if(!n.geometry.attributes.color){const m=new Float32Array(n.geometry.attributes.position.count*3).fill(1);n.geometry.setAttribute("color",new go(m,3))}l.push({slot:c,geometry:n.geometry})}}),l}function Ot({parts:e,materials:o,position:l=[0,0,0],rotation:n=[0,0,0],scale:c=1}){return a.jsx("group",{position:l,rotation:n,scale:c,children:e.map((m,u)=>a.jsx("mesh",{geometry:m.geometry,material:o[m.slot]||o.Mat_Plaster,raycast:I},u))})}function Vs(){const e=document.createElement("canvas");e.width=256,e.height=256;const o=e.getContext("2d");o.fillStyle="#363a35",o.fillRect(0,0,256,256),o.save(),o.beginPath(),o.arc(128,128,118,0,Math.PI*2),o.clip(),o.fillStyle="#343934",o.fillRect(0,0,128,256),o.fillStyle="#cfc7b2",o.fillRect(128,0,128,256),o.beginPath(),o.arc(128,69,59,0,Math.PI*2),o.fillStyle="#343934",o.fill(),o.beginPath(),o.arc(128,187,59,0,Math.PI*2),o.fillStyle="#cfc7b2",o.fill(),o.beginPath(),o.arc(128,69,16,0,Math.PI*2),o.fillStyle="#cfc7b2",o.fill(),o.beginPath(),o.arc(128,187,16,0,Math.PI*2),o.fillStyle="#343934",o.fill(),o.restore(),o.strokeStyle="#7a6b4f",o.lineWidth=8,o.beginPath(),o.arc(128,128,116,0,Math.PI*2),o.stroke();const l=new po(e);return l.colorSpace=Te,l}function Zs(e=.88,o=2.58,l=.256,n=6){const c=[],m=[],u=[];for(let x=0;x<=n;x++){const j=x/n,p=-l+j*l*2,M=Math.sin(p),v=Math.cos(p);c.push(M*e,v*e,0),m.push(j,0),c.push(M*o,v*o,0),m.push(j,1)}for(let x=0;x<n;x++){const j=x*2,p=j+1,M=j+2,v=j+3;u.push(j,M,p,p,M,v)}const h=new ot;return h.setAttribute("position",new Pe(c,3)),h.setAttribute("uv",new Pe(m,2)),h.setIndex(u),h.computeVertexNormals(),h}function Vt({width:e,height:o,border:l=.068,matPad:n=.045,depth:c=.068,woodMat:m,silkMat:u}){const h=e+(n+l)*2,x=o+(n+l)*2,j=e*.5+n+l*.5,p=o*.5+n+l*.5;return a.jsxs("group",{children:[a.jsx("mesh",{position:[0,0,-.015],material:u,raycast:I,children:a.jsx("boxGeometry",{args:[e+n*2,o+n*2,c*.55]})}),a.jsx("mesh",{position:[0,p,0],material:m,raycast:I,children:a.jsx("boxGeometry",{args:[h,l,c]})}),a.jsx("mesh",{position:[0,-p,0],material:m,raycast:I,children:a.jsx("boxGeometry",{args:[h,l,c]})}),a.jsx("mesh",{position:[-j,0,0],material:m,raycast:I,children:a.jsx("boxGeometry",{args:[l,x-l*2,c]})}),a.jsx("mesh",{position:[j,0,0],material:m,raycast:I,children:a.jsx("boxGeometry",{args:[l,x-l*2,c]})})]})}function gt({size:e=[6,5,4],position:o=[0,2.5,0],handlers:l}){return a.jsxs("mesh",{position:o,...l,children:[a.jsx("boxGeometry",{args:e}),a.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function Xs({bridgeFanFlipped:e,onHoverArtifact:o,onClickArtifact:l}){const n=te("assets/models/suzhou-landmarks.glb",tt),c=te("assets/models/hy-stone-bridge.glb?v=warm3",tt),m=te("assets/models/hy-exhibit-pavilion.glb?v=warm3",tt),u=te("assets/models/hy-opera-stage.glb?v=warm3",tt),h=te("assets/models/hy-corridor-bridge.glb",tt),x=te("assets/models/suzhou-museum-hall.glb?v=v3",tt),j=Eo(!1),p=Wt({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),M=_.useMemo(()=>([p.map,p.normalMap,p.roughnessMap,p.stuccoMap,p.stuccoNorm,p.stuccoRough,p.graniteMap,p.graniteNorm,p.graniteRough].forEach(D=>{D.wrapS=Ie,D.wrapT=Ie,D.anisotropy=4,D.needsUpdate=!0}),p.map.repeat.set(2.4,2.4),p.normalMap.repeat.set(2.4,2.4),p.roughnessMap.repeat.set(2.4,2.4),p.map.colorSpace=Te,p.stuccoMap.colorSpace=Te,p.graniteMap.colorSpace=Te,p.bambooCard.colorSpace=Te,p.pineCard.colorSpace=Te,new ke({color:"#c8c3b6",map:p.map,normalMap:p.normalMap,normalScale:new Ye(1.15,1.15),roughnessMap:p.roughnessMap,roughness:.8,metalness:0,fog:!0})),[p]),v=_.useMemo(()=>Ut(c.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[c.scene]),r=_.useMemo(()=>Ut(m.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[m.scene]),f=_.useMemo(()=>Ut(u.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[u.scene]),P=_.useMemo(()=>Ut(h.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[h.scene]),i=_.useMemo(()=>{const D=(Y,Ge)=>{const ve=new ke({vertexColors:!0,...Y}),me=Kt(ve,Ge);return Y.roughness!==void 0&&(me.roughness=Y.roughness),Y.metalness!==void 0&&(me.metalness=Y.metalness),Y.normalScale&&(me.normalScale=Y.normalScale),ve.dispose(),me};return{Mat_MuseumWhite:D({color:"#eae8e1",map:p.stuccoMap,normalMap:p.stuccoNorm,normalScale:new Ye(1.35,1.35),roughnessMap:p.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:D({color:"#282e30",map:p.graniteMap,normalMap:p.graniteNorm,normalScale:new Ye(1.35,1.35),roughnessMap:p.graniteRough,roughness:.4,metalness:.12},{waterDamp:.38,brightness:1.02}),Mat_MuseumCedar:D({color:"#cc9150",map:j.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new $("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:D({color:"#c6cac7",map:p.graniteMap,normalMap:p.graniteNorm,normalScale:new Ye(1.55,1.55),roughnessMap:p.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:D({color:"#7f867f",map:p.map,normalMap:p.normalMap,normalScale:new Ye(2.15,2.15),roughnessMap:p.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new qe({uniforms:{...fs.fog,uTint:{value:new $("#b2c2ca")},uSkyZenith:{value:new $("#b8c1c7")},uSkyHorizon:{value:new $("#dfe5e7")},uWarmBounce:{value:new $("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:Ae,depthWrite:!1,fog:!0}),Mat_WarmGlow:new ke({color:"#f6dfb6",emissive:"#ebb464",emissiveIntensity:.72,roughness:.32,side:Ae,fog:!0}),gardenBamboo:xt({map:p.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:xt({map:p.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[j,p]),k=_.useMemo(()=>({pavilion:Pt(n.scene,"Landmark_Pavilion"),doublePavilion:Pt(n.scene,"Landmark_DoublePavilion"),stoneBridge:Pt(n.scene,"Landmark_StoneBridge"),corridorBridge:Pt(n.scene,"Landmark_CorridorBridge"),museumHall:Pt(x.scene,"MuseumHall")}),[n.scene,x.scene]),g=Wt({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});_.useMemo(()=>{Object.values(g).forEach(D=>{D.colorSpace=Te,D.needsUpdate=!0})},[g]);const F=_.useMemo(()=>Vs(),[]),w=_.useMemo(()=>Zs(.88,2.58,.256,6),[]);_.useEffect(()=>()=>{F.dispose(),w.dispose()},[F,w]);const d=_.useMemo(()=>({bronze:new ke({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new ke({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new ke({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new ke({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new ke({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new ke({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new ke({color:"#7a322a",roughness:.76,fog:!0}),lantern:new ke({color:"#f2ab55",emissive:"#ff9a3c",emissiveIntensity:1.45,roughness:.48,fog:!0}),lanternGlow:new vo({map:bo(),color:"#ffae52",transparent:!0,opacity:.72,blending:xo,depthWrite:!1,fog:!0}),museumGlass:new ke({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Yo({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new ke({color:"#a4865b",roughness:.6,fog:!0})}),[]),z=_.useMemo(()=>({intel:ct(g.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:ct(g.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:ct(g.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[ao(g.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),ao(g.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),ao(g.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[g.b1_en,g.b2_en,g.b3_en,g.b4_en,g.b5_en].map(D=>ct(D,{side:Ae,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[g.b1_zh,g.b2_zh,g.b3_zh,g.b4_zh,g.b5_zh].map(D=>ct(D,{side:Ae,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[g.li1,g.li2,g.li4].map(D=>ct(D,{side:Ae,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:ct(g.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:ct(g.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[g,F]),B=_.useRef(),G=_.useRef(),W=_.useRef(),C=_.useRef(),t=_.useRef(),b=_.useRef(0),U=_.useRef([]),O=_.useRef(null),J=_.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});_.useEffect(()=>{B.current&&B.current.traverse(D=>{(D.isMesh||D.isSprite)&&D.material&&D.material.colorWrite!==!1&&D.layers.enable(1)})},[v,r,f,k.museumHall]),St((D,Y)=>{const Ge=Math.min(Y,.05),ve=D.clock.elapsedTime;if(G.current&&(G.current.rotation.y+=Ge*.42),W.current&&(W.current.rotation.x+=Ge*.34),C.current&&(C.current.rotation.z-=Ge*.28),t.current){const pe=e?Math.PI:0;b.current+=(pe-b.current)*Math.min(1,Ge*6.5),t.current.rotation.y=b.current}for(let pe=0;pe<U.current.length;pe++){const et=U.current[pe];et&&(et.rotation.z=Math.sin(ve*1.8+pe*1.4)*.085)}const me=J.current,at=Math.min(1,Ge*7);for(const pe of Object.keys(me)){const et=O.current===pe?1:0;me[pe]+=(et-me[pe])*at}z.intel.uniforms.uHover.value=me.intel,z.code.uniforms.uHover.value=me.codeVideo,z.expo.uniforms.uHover.value=me.expoVideo;for(let pe=0;pe<z.banners.length;pe++)z.banners[pe].uniforms.uTime.value=ve,z.banners[pe].uniforms.uHover.value=me.poster;for(let pe=0;pe<z.fanEn.length;pe++)z.fanEn[pe].uniforms.uHover.value=me.brochure,z.fanZh[pe].uniforms.uHover.value=me.brochure;for(let pe=0;pe<z.linkedin.length;pe++)z.linkedin[pe].uniforms.uHover.value=me.linkedin;z.webDesk.uniforms.uHover.value=me.web,z.webMob.uniforms.uHover.value=me.web,i.gardenBamboo.uniforms.uTime.value=ve,i.gardenPine.uniforms.uTime.value=ve});const Q=D=>({onPointerOver:Y=>{Y.buttons===0&&(Y.stopPropagation(),O.current=D,document.body.style.cursor="pointer",o&&o({key:D,x:Y.clientX,y:Y.clientY}))},onPointerMove:Y=>{Y.buttons===0&&(Y.stopPropagation(),o&&o({key:D,x:Y.clientX,y:Y.clientY}))},onPointerOut:Y=>{Y.stopPropagation(),O.current===D&&(O.current=null),document.body.style.cursor="grab",o&&o(null)},onClick:Y=>{Y.stopPropagation(),!(Y.delta>8)&&l&&l(D)}}),ae=Be.intel.placement,ee=Be.codeVideo.placement,oe=Be.expoVideo.placement,We=Be.poster.placement,ie=Be.brochure.placement,be=Be.linkedin.placement,Me=Be.web.placement,ze=[-1.03,-.515,0,.515,1.03],le=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:z.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:z.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:z.banners[2],yaw:0}],Fe=[{x:-2.4,mat:z.linkedin[0]},{x:0,mat:z.linkedin[1]},{x:2.4,mat:z.linkedin[2]}];return a.jsxs("group",{ref:B,name:"SevenInteractiveExhibits",children:[a.jsxs("group",{position:[ae.x,.89,ae.z],rotation:[0,ae.rotY,0],children:[a.jsx(gt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:Q("intel")}),a.jsxs("group",{scale:.92,children:[r?a.jsx("mesh",{geometry:r.geometry,material:r.material,raycast:I}):a.jsx(Ot,{parts:k.pavilion,materials:j,scale:.78}),a.jsxs("group",{position:[1.19,2.78,1.72],children:[a.jsx(Vt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:d.rosewood,silkMat:d.darkTimber}),a.jsx("mesh",{position:[0,0,.028],material:z.intel,raycast:I,children:a.jsx("planeGeometry",{args:[2.96,1.79]})})]}),a.jsxs("group",{position:[-1.92,3.68,1.56],children:[a.jsx("mesh",{position:[0,.24,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),a.jsx("mesh",{material:d.lantern,raycast:I,children:a.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),a.jsx("sprite",{scale:[1.15,1.15,1],material:d.lanternGlow,raycast:I})]}),[-2.72,2.72].map((D,Y)=>a.jsxs("group",{position:[D,4.02,1.72],children:[a.jsx("mesh",{position:[0,.25,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),a.jsx("mesh",{position:[0,.17,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),a.jsx("mesh",{material:d.lantern,raycast:I,children:a.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),a.jsx("mesh",{position:[0,-.17,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),a.jsx("mesh",{position:[0,-.29,0],material:d.crimson,raycast:I,children:a.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),a.jsx("sprite",{scale:[1.55,1.55,1],material:d.lanternGlow,raycast:I})]},Y)),a.jsx("pointLight",{position:[0,3.2,1.2],color:"#ff9b42",intensity:3.6,distance:9.5,decay:2})]})]}),a.jsxs("group",{position:[ee.x,.36,ee.z],rotation:[0,ee.rotY,0],children:[a.jsx(gt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:Q("codeVideo")}),a.jsx("mesh",{position:[0,.16,0],material:M,raycast:I,children:a.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),a.jsx("mesh",{position:[0,.88,0],material:M,raycast:I,children:a.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),a.jsx("mesh",{position:[0,1.06,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),a.jsx("mesh",{position:[0,1.92,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),a.jsxs("group",{position:[0,3.3,0],children:[a.jsx("mesh",{ref:G,material:d.bronze,raycast:I,children:a.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),a.jsx("mesh",{ref:W,material:d.bronze,rotation:[.6,.4,0],raycast:I,children:a.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),a.jsx("mesh",{ref:C,material:d.bronze,rotation:[1.2,.2,.8],raycast:I,children:a.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),a.jsx(Vt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:d.bronze,silkMat:d.darkTimber}),a.jsx("mesh",{position:[0,0,.038],material:z.code,raycast:I,children:a.jsx("planeGeometry",{args:[2.24,1.26]})}),a.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:z.code,raycast:I,children:a.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.35,2.35].map((D,Y)=>a.jsxs("group",{position:[D,1.15,1.35],children:[a.jsx("mesh",{material:M,raycast:I,children:a.jsx("cylinderGeometry",{args:[.14,.2,.78,6]})}),a.jsx("mesh",{position:[0,.52,0],material:d.lantern,raycast:I,children:a.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),a.jsx("mesh",{position:[0,.72,0],material:d.bronze,raycast:I,children:a.jsx("coneGeometry",{args:[.28,.18,6]})})]},Y))]}),a.jsxs("group",{position:[oe.x,.86,oe.z],rotation:[0,oe.rotY,0],children:[a.jsx(gt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:Q("expoVideo")}),a.jsx("mesh",{position:[0,-.82,0],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),a.jsxs("group",{scale:.92,children:[f&&a.jsx("mesh",{geometry:f.geometry,material:f.material,raycast:I}),a.jsxs("group",{position:[0,3.29,-1.88],children:[a.jsx(Vt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:d.rosewood,silkMat:d.silkMount}),a.jsx("mesh",{position:[0,0,.036],material:z.expo,raycast:I,children:a.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((D,Y)=>a.jsxs("group",{position:[D,4.18,1.78],children:[a.jsx("mesh",{position:[0,.24,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),a.jsx("mesh",{material:d.lantern,raycast:I,children:a.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),a.jsx("sprite",{scale:[1.45,1.45,1],material:d.lanternGlow,raycast:I})]},Y)),a.jsx("pointLight",{position:[0,3.6,1.5],color:"#ff993e",intensity:3.2,distance:9,decay:2})]})]}),a.jsxs("group",{position:[We.x,0,We.z],rotation:[0,We.rotY,0],children:[a.jsx(gt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:Q("poster")}),a.jsx("mesh",{position:[0,.18,.15],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),a.jsx("mesh",{position:[0,1.18,.15],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),a.jsx("mesh",{position:[0,.72,2.28],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[3.4,.28,.56]})}),a.jsx("mesh",{position:[0,.36,2.68],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[3.4,.28,.56]})}),le.map((D,Y)=>{const ve=1.24+D.poleH,me=D.w+.58,at=D.armDir*(me*.52),pe=ve-.38-D.h*.5;return a.jsxs("group",{position:[D.x,0,D.z],rotation:[0,D.yaw,0],children:[a.jsx("mesh",{position:[0,1.24+.34,0],material:M,raycast:I,children:a.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((et,bt)=>a.jsx("mesh",{position:[et,1.24+.96,0],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[.1,1.28,.18]})},bt)),a.jsx("mesh",{position:[0,1.24+D.poleH*.5,0],material:d.rosewood,raycast:I,children:a.jsx("cylinderGeometry",{args:[.075,.125,D.poleH,10]})}),a.jsx("mesh",{position:[0,ve+.26,0],material:d.bronze,raycast:I,children:a.jsx("coneGeometry",{args:[.11,.52,8]})}),a.jsx("mesh",{position:[0,ve-.04,0],material:d.bronze,raycast:I,children:a.jsx("sphereGeometry",{args:[.12,8,8]})}),a.jsx("mesh",{position:[at,ve-.34,0],rotation:[0,0,Math.PI*.5],material:d.rosewood,raycast:I,children:a.jsx("cylinderGeometry",{args:[.045,.055,me,8]})}),a.jsx("mesh",{position:[D.armDir*(me+.06),ve-.34,0],material:d.bronze,raycast:I,children:a.jsx("sphereGeometry",{args:[.075,8,8]})}),a.jsx("mesh",{position:[D.armDir*.44,ve-.72,0],rotation:[0,0,D.armDir*-.75],material:d.darkTimber,raycast:I,children:a.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),a.jsx("mesh",{position:[at,pe,.03],material:D.mat,raycast:I,children:a.jsx("planeGeometry",{args:[D.w,D.h,10,18]})}),a.jsx("mesh",{position:[D.armDir*(me-.06),ve-.78,0],material:d.crimson,raycast:I,children:a.jsx("cylinderGeometry",{args:[.025,.045,.76,6]})})]},Y)}),a.jsxs("group",{position:[-4.25,1.56,1.35],children:[a.jsx("mesh",{material:M,raycast:I,children:a.jsx("cylinderGeometry",{args:[.14,.2,.72,6]})}),a.jsx("mesh",{position:[0,.5,0],material:d.lantern,raycast:I,children:a.jsx("cylinderGeometry",{args:[.16,.14,.28,6]})}),a.jsx("mesh",{position:[0,.7,0],material:d.bronze,raycast:I,children:a.jsx("coneGeometry",{args:[.28,.18,6]})})]})]}),a.jsxs("group",{position:[ie.x,-.35,ie.z],rotation:[0,ie.rotY,0],children:[a.jsx(gt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:Q("brochure")}),v?a.jsx("mesh",{geometry:v.geometry,material:v.material,scale:[1.04,.72,.94],raycast:I}):a.jsx(Ot,{parts:k.stoneBridge,materials:j,scale:[1.06,.75,.94]}),a.jsxs("group",{position:[0,5.02,0],scale:.86,children:[a.jsx("mesh",{position:[0,.16,0],material:M,raycast:I,children:a.jsx("boxGeometry",{args:[2.25,.32,.68]})}),a.jsx("mesh",{position:[0,.38,0],material:d.rosewood,raycast:I,children:a.jsx("boxGeometry",{args:[1.55,.16,.38]})}),a.jsxs("group",{ref:t,position:[0,.62,0],children:[a.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((D,Y)=>a.jsx("mesh",{position:[Math.sin(D)*1.34,Math.cos(D)*1.34,0],rotation:[0,0,-D],material:d.rosewood,raycast:I,children:a.jsx("boxGeometry",{args:[.1,2.72,.06]})},Y)),ze.map((D,Y)=>{const Ge=Y%2===0?.015:-.015;return a.jsxs("group",{position:[0,0,Ge],rotation:[0,0,-D],children:[a.jsx("mesh",{position:[0,.72,-.012],material:d.bambooRib,raycast:I,children:a.jsx("boxGeometry",{args:[.045,1.44,.024]})}),a.jsx("mesh",{geometry:w,position:[0,0,.012],material:z.fanEn[Y],raycast:I}),a.jsx("mesh",{geometry:w,position:[0,0,-.012],rotation:[0,Math.PI,0],material:z.fanZh[Y],raycast:I})]},Y)})]})]})]}),a.jsxs("group",{position:[be.x,0,be.z],rotation:[0,be.rotY,0],children:[a.jsx(gt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:Q("linkedin")}),P?a.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:P.geometry,material:P.material,raycast:I}):a.jsx(Ot,{parts:k.corridorBridge,materials:j,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([D,Y,Ge],ve)=>a.jsxs("group",{ref:me=>{U.current[ve]=me},position:[D,Y,Ge],children:[a.jsx("mesh",{position:[0,-.22,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),a.jsx("mesh",{position:[0,-.52,0],material:d.bronze,raycast:I,children:a.jsx("coneGeometry",{args:[.15,.3,8]})}),a.jsx("mesh",{position:[0,-.8,0],material:d.crimson,raycast:I,children:a.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ve)),Fe.map((D,Y)=>a.jsxs("group",{position:[D.x,4.46,0],scale:.72,children:[[-.58,.58].map((Ge,ve)=>a.jsx("mesh",{position:[Ge,1.06,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ve)),a.jsx(Vt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:d.rosewood,silkMat:d.silkMount}),a.jsx("mesh",{position:[0,0,.06],material:D.mat,raycast:I,children:a.jsx("planeGeometry",{args:[1.42,1.42]})}),a.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:D.mat,raycast:I,children:a.jsx("planeGeometry",{args:[1.42,1.42]})}),a.jsx("mesh",{position:[0,-.94,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),a.jsx("mesh",{position:[0,-1.12,0],material:d.crimson,raycast:I,children:a.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},Y)),[-3.85,3.85].map((D,Y)=>a.jsxs("group",{position:[D,4.82,1.78],children:[a.jsx("mesh",{position:[0,.26,0],material:d.bronze,raycast:I,children:a.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),a.jsx("mesh",{material:d.lantern,raycast:I,children:a.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),a.jsx("sprite",{scale:[1.45,1.45,1],material:d.lanternGlow,raycast:I})]},Y)),a.jsx("pointLight",{position:[0,4.1,.8],color:"#ff9c44",intensity:2.8,distance:8.5,decay:2})]}),a.jsxs("group",{position:[Me.x,0,Me.z],rotation:[0,Me.rotY,0],children:[a.jsx(gt,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:Q("web")}),a.jsxs("group",{scale:1.06,children:[a.jsx(Ot,{parts:k.museumHall,materials:i}),a.jsx("mesh",{position:[-2.1,3.3,-3.32],material:z.webDesk,raycast:I,children:a.jsx("planeGeometry",{args:[4.3,2.5]})}),a.jsx("mesh",{position:[-2.1,3.3,-3.22],material:d.museumGlass,raycast:I,children:a.jsx("planeGeometry",{args:[4.34,2.54]})}),a.jsx("mesh",{position:[-7.65,3.26,-3.52],material:z.webMob,raycast:I,children:a.jsx("planeGeometry",{args:[1.48,2.42]})}),a.jsx("mesh",{position:[-7.65,3.26,-3.42],material:d.museumGlass,raycast:I,children:a.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:i.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:i.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:i.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:i.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:i.gardenBamboo}].map((D,Y)=>a.jsxs("group",{position:D.pos,rotation:[0,Y*.9,0],children:[a.jsx("mesh",{position:[0,D.h*.5,0],material:D.mat,raycast:I,children:a.jsx("planeGeometry",{args:[D.w,D.h]})}),a.jsx("mesh",{position:[0,D.h*.5,0],rotation:[0,Math.PI*.52,0],material:D.mat,raycast:I,children:a.jsx("planeGeometry",{args:[D.w,D.h]})})]},Y))]})]})]})}const Js=yo.memo(Xs);te.preload("assets/models/hy-stone-bridge.glb?v=warm3",tt);te.preload("assets/models/hy-exhibit-pavilion.glb?v=warm3",tt);te.preload("assets/models/hy-opera-stage.glb?v=warm3",tt);te.preload("assets/models/hy-corridor-bridge.glb",tt);const Ks=new mo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function qs({quality:e}){const{gl:o,scene:l,camera:n}=Jt(),c=_.useRef(),m=_.useMemo(()=>Ps(null),[]),u=_.useMemo(()=>Ws(),[]);_.useEffect(()=>{let p=!1,M=null;return new ms().load("assets/textures/jiangnan/water_ripple_normal.webp",r=>{if(p){r.dispose();return}r.wrapS=Ie,r.wrapT=Ie,r.colorSpace=Do,r.anisotropy=4,r.needsUpdate=!0,M=r,m.uniforms.uNormalMap.value=r,m.uniforms.uHasNormalMap.value=1}),()=>{p=!0,M&&M.dispose()}},[m]),_.useEffect(()=>()=>{m.dispose(),u.dispose()},[m,u]);const h=_.useMemo(()=>{if(e==="low")return null;const p=e==="high"?384:256,M=new ps(p,p,{minFilter:Ro,magFilter:Ro,format:hs,depthBuffer:!0,stencilBuffer:!1}),v=new gs;v.layers.set(1);const r=new ge,f=new ge,P=new ge,i=new mo;return{rt:M,virtualCam:v,lookDir:r,target:f,up:P,reflMatrix:i}},[e]);_.useEffect(()=>(h?(m.uniforms.uReflectMap.value=h.rt.texture,m.uniforms.uUseReflect.value=1):(m.uniforms.uReflectMap.value=null,m.uniforms.uUseReflect.value=0),()=>{h&&h.rt.dispose()}),[h,m]);const x=e==="high"?520:e==="medium"?280:140,j=_.useMemo(()=>{const p=new ho(.022,1.35),M=new vs;M.index=p.index,M.attributes.position=p.attributes.position;const v=new Float32Array(x*3),r=new Float32Array(x);for(let f=0;f<x;f++)v[f*3+0]=(Math.random()-.5)*68,v[f*3+1]=Math.random()*28,v[f*3+2]=(Math.random()-.5)*68,r[f]=15+Math.random()*8.5;return M.setAttribute("aOffset",new jt(v,3)),M.setAttribute("aSpeed",new jt(r,1)),M.instanceCount=x,p.dispose(),M},[x]);return _.useEffect(()=>()=>j.dispose(),[j]),St(p=>{const M=p.clock.elapsedTime;m.uniforms.uTime.value=M,u.uniforms.uTime.value=M,u.uniforms.uCamPos.value.copy(n.position);const v=m.uniforms.uBoatPos.value;for(let w=0;w<3;w++){const d=vt[w];d&&d.active?v[w].set(d.x,d.z,d.dirX,d.dirZ):v[w].set(0,999,0,-1)}if(!h||!c.current)return;const{rt:r,virtualCam:f,lookDir:P,target:i,up:k,reflMatrix:g}=h;f.fov=n.fov,f.aspect=n.aspect,f.near=n.near,f.far=Math.min(n.far,135),f.updateProjectionMatrix(),f.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(P),i.copy(n.position).add(P),i.y=-i.y,k.set(0,1,0).applyQuaternion(n.quaternion),k.y=-k.y,f.up.copy(k),f.lookAt(i),f.updateMatrixWorld(),f.updateMatrixWorld(!0),g.copy(Ks),g.multiply(f.projectionMatrix),g.multiply(f.matrixWorldInverse),m.uniforms.uReflectMatrix.value.copy(g),c.current.visible=!1;const F=o.getRenderTarget();o.setRenderTarget(r),o.clear(),o.render(l,f),o.setRenderTarget(F),c.current.visible=!0}),a.jsx("group",{name:"CanalWaterAndRain",children:a.jsx("mesh",{ref:c,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:m,renderOrder:1,children:a.jsx("planeGeometry",{args:[360,640,1,1]})})})}function $s({ctrlRef:e,scrollEntered:o,onWaypointChange:l,onCruiseChange:n,onOverviewChange:c,onReady:m}){const{camera:u,gl:h}=Jt(),x=_.useRef({currentPos:new ge(...Be.vista.pos),currentTarget:new ge(...Be.vista.target),goalPos:new ge(...Be.vista.pos),goalTarget:new ge(...Be.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),j=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,p=()=>j()?360:280;_.useEffect(()=>{const i=()=>{if(typeof window>"u")return;const k=window.innerWidth/Math.max(1,window.innerHeight),g=k<1?Math.min(64,Math.max(44,Math.round(42/Math.pow(k,.5)))):42;Math.abs(u.fov-g)>.5&&(u.fov=g,u.updateProjectionMatrix())};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",i),()=>{window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i)}},[u]);const M=()=>{const i=x.current,k=i.goalPos.clone().sub(i.goalTarget);i.orbitRadius=Math.max(8,Math.min(p(),k.length())),i.orbitYaw=Math.atan2(k.x,k.z),i.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,k.y/i.orbitRadius)))},v=i=>{const k=Math.max(0,Math.min(1,(i.y-10)/60)),g=j()?1.35:1,F=-90-k*130*g,w=82+k*165*g;i.z=Math.max(F,Math.min(w,i.z));const d=ue(i.z),z=i.x-d,B=Math.abs(z),G=26+k*190*g;B>G&&(i.x=d+Math.sign(z)*G);const W=Math.max(0,(Math.abs(i.x-d)-16)/22),C=W>0?4.5+W*24:2.2,t=Math.max(C,Ne(i.x,i.z)+1.6);i.y<t&&(i.y=t),i.y>240&&(i.y=240)},r=i=>{const k=Be[i]||Be.vista,g=new ge(...k.pos),F=new ge(...k.target);if(j()){const w=i==="overview"?1.38:i==="vista"?1.24:1.16,d=g.clone().sub(F).multiplyScalar(w);g.copy(F).add(d),v(g)}return{pos:g,target:F}};_.useEffect(()=>{const{pos:i,target:k}=r("vista"),g=x.current;g.currentPos.copy(i),g.currentTarget.copy(k),g.goalPos.copy(i),g.goalTarget.copy(k),u.position.copy(i),u.lookAt(k),M()},[u]),_.useImperativeHandle(e,()=>({playEntrance:()=>{const i=x.current;i.isCruise=!1,i.isOverview=!1;const{pos:k,target:g}=r("vista");i.currentPos.set(k.x,k.y+5.5,k.z+15),i.currentTarget.set(g.x,g.y+2.5,g.z),i.goalPos.copy(k),i.goalTarget.copy(g),i.isFlying=!0,M()},flyTo:i=>{const{pos:k,target:g}=r(i),F=x.current;F.isCruise=!1,F.isOverview=i==="overview",F.goalPos.copy(k),F.goalTarget.copy(g),F.isFlying=!0,M()},setCruise:i=>{const k=x.current;k.isOverview=!1,k.isCruise=i,i&&(k.isFlying=!1,k.cruiseT=0)},setOverview:i=>{const k=x.current;k.isCruise=!1,k.isOverview=i;const{pos:g,target:F}=r(i?"overview":"vista");k.goalPos.copy(g),k.goalTarget.copy(F),k.isFlying=!0,M()}}),[]),_.useEffect(()=>{const i=h.domElement;i.style.cursor="grab";const k=C=>{if(!o||C.button!==0)return;const t=x.current;t.isDragging=!0,t.lastX=C.clientX,t.lastY=C.clientY,t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,c&&c(!1)),M(),i.style.cursor="grabbing"},g=C=>{const t=x.current;if(!t.isDragging)return;const b=C.clientX-t.lastX,U=C.clientY-t.lastY;t.lastX=C.clientX,t.lastY=C.clientY,t.orbitYaw-=b*.0052,t.orbitPitch=Math.max(.06,Math.min(1.18,t.orbitPitch+U*.0042));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),v(t.goalPos)},F=()=>{x.current.isDragging=!1,i.style.cursor="grab"},w=C=>{if(!o)return;C.preventDefault();const t=x.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),M();const b=C.deltaY<0,U=Math.min(5.5,Math.abs(C.deltaY)*.022);if(b&&t.orbitRadius<=16){const J=t.goalTarget.clone().sub(t.goalPos);J.y*=.25,J.lengthSq()>1e-4&&(J.normalize().multiplyScalar(U),t.goalPos.z+J.z>-34&&(t.goalPos.add(J),t.goalTarget.add(J),t.goalPos.y=Math.max(4.6,t.goalPos.y),v(t.goalPos),M()));return}if(!b&&t.goalTarget.z<-12&&t.orbitRadius>=22){const J=t.goalPos.clone().sub(t.goalTarget);J.y*=.25,J.lengthSq()>1e-4&&(J.normalize().multiplyScalar(U),t.goalPos.add(J),t.goalTarget.add(J),t.goalTarget.z>-8&&(t.goalTarget.z=-8),v(t.goalPos),M());return}t.orbitRadius=Math.max(12,Math.min(p(),t.orbitRadius*(1+C.deltaY*.00105)));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),v(t.goalPos)};let d=0;const z=(C,t)=>Math.hypot(C.clientX-t.clientX,C.clientY-t.clientY),B=C=>{if(!o)return;const t=x.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,c&&c(!1)),M(),C.touches.length===1?(t.isDragging=!0,t.lastX=C.touches[0].clientX,t.lastY=C.touches[0].clientY,d=0):C.touches.length>=2&&(t.isDragging=!1,d=z(C.touches[0],C.touches[1]))},G=C=>{if(!o)return;const t=x.current;if(C.touches.length>=2&&d>0){C.preventDefault();const b=z(C.touches[0],C.touches[1]),U=d/Math.max(10,b);d=b,t.orbitRadius=Math.max(9,Math.min(p(),t.orbitRadius*U));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),v(t.goalPos)}},W=C=>{C.touches.length<2&&(d=0),C.touches.length===0&&(x.current.isDragging=!1)};return i.addEventListener("pointerdown",k),window.addEventListener("pointermove",g),window.addEventListener("pointerup",F),i.addEventListener("wheel",w,{passive:!1}),i.addEventListener("touchstart",B,{passive:!0}),i.addEventListener("touchmove",G,{passive:!1}),i.addEventListener("touchend",W,{passive:!0}),()=>{i.removeEventListener("pointerdown",k),window.removeEventListener("pointermove",g),window.removeEventListener("pointerup",F),i.removeEventListener("wheel",w),i.removeEventListener("touchstart",B),i.removeEventListener("touchmove",G),i.removeEventListener("touchend",W)}},[h,o,n,c]);const f=_.useMemo(()=>{const i=[new ge(...Be.vista.pos),...Ct.map(g=>new ge(...Be[g].pos))],k=[new ge(...Be.vista.target),...Ct.map(g=>new ge(...Be[g].target))];return{pos:new uo(i),look:new uo(k)}},[]),P=_.useRef(-1);return St((i,k)=>{const g=x.current,F=Math.min(k,.05);if(g.isCruise){g.cruiseT=(g.cruiseT+F*.022)%1,f.pos.getPointAt(g.cruiseT,g.goalPos),f.look.getPointAt(g.cruiseT,g.goalTarget);const B=Math.min(Ct.length-1,Math.floor(g.cruiseT*Ct.length));B!==P.current&&(P.current=B,l&&l(Ct[B]))}const w=g.isDragging?11.5:g.isFlying?4.4:6,d=1-Math.exp(-w*F);g.currentPos.lerp(g.goalPos,d),g.currentTarget.lerp(g.goalTarget,d);const z=!g.isDragging&&!g.isCruise&&!g.isOverview?Math.sin(i.clock.elapsedTime*.45)*.08:0;u.position.set(g.currentPos.x,g.currentPos.y+z,g.currentPos.z),u.lookAt(g.currentTarget)}),null}function Qs(){const{gl:e,scene:o,camera:l}=Jt(),n=_.useRef(!1);return _.useEffect(()=>{if(n.current)return;const c=setTimeout(()=>{if(!n.current){n.current=!0;try{e.compile(o,l)}catch{}}},180);return()=>clearTimeout(c)},[e,o,l]),null}class lo extends yo.Component{constructor(o){super(o),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(o){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,o),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function co({onMounted:e}){const o=_.useRef(!1);return _.useEffect(()=>{o.current||(o.current=!0,e())},[e]),null}function ea({allMounted:e,onLoadProgress:o,onReady:l}){const n=_.useRef(!1),c=_.useRef(0),m=_.useRef(0),u=_.useRef(l),h=_.useRef(o);return _.useEffect(()=>{u.current=l,h.current=o},[l,o]),_.useEffect(()=>{const x=zs,j=x.onProgress,p=x.onLoad,M=x.onError,v=(r,f,P,i=!1)=>{if(n.current&&!i)return;const k=performance.now();if(!i&&k-m.current<120)return;m.current=k;const g=Math.min(99,Math.max(0,Math.round(r)));g>c.current&&(c.current=g),h.current&&h.current({progress:i?100:c.current,loaded:f,total:P,active:!i})};return x.onProgress=(r,f,P)=>{try{typeof j=="function"&&j(r,f,P)}catch{}const i=P>0?f/P*95:0;v(i,f,P,!1)},x.onLoad=()=>{try{typeof p=="function"&&p()}catch{}v(98,1,1,!1)},x.onError=r=>{try{typeof M=="function"&&M(r)}catch{}},()=>{x.onProgress=j,x.onLoad=p,x.onError=M}},[]),_.useEffect(()=>{if(!e||n.current)return;const x=setTimeout(()=>{n.current||(n.current=!0,c.current=100,h.current&&h.current({progress:100,loaded:1,total:1,active:!1}),u.current&&u.current())},280);return()=>clearTimeout(x)},[e]),_.useEffect(()=>{const x=setTimeout(()=>{n.current||(n.current=!0,h.current&&h.current({progress:100,loaded:1,total:1,active:!1}),u.current&&u.current())},35e3);return()=>clearTimeout(x)},[]),null}function ta(e,o=1){if(typeof window>"u")return 1;const l=e==="high"?21e5:e==="medium"?135e4:85e4,n=Math.max(1,window.innerWidth*window.innerHeight),c=Math.sqrt(l/n),m=e==="high"?1.65:e==="medium"?1.25:1,u=window.devicePixelRatio||1,h=Math.min(u,m,c)*o;return Math.max(.75,Math.min(1.65,Number(h.toFixed(2))))}const oa=_.forwardRef(function({quality:o,paused:l,scrollEntered:n,bridgeFanFlipped:c,onReady:m,onLoadProgress:u,onWaypointChange:h,onCruiseChange:x,onOverviewChange:j,onHoverArtifact:p,onClickArtifact:M,onAutoDowngrade:v},r){const f=_.useRef(null),P=_.useRef(!1),[i,k]=_.useState(1),[g,F]=_.useState({hills:!1,exhibits:!1,village:!1}),w=_.useMemo(()=>()=>F(W=>W.hills?W:{...W,hills:!0}),[]),d=_.useMemo(()=>()=>F(W=>W.exhibits?W:{...W,exhibits:!0}),[]),z=_.useMemo(()=>()=>F(W=>W.village?W:{...W,village:!0}),[]),B=g.hills&&g.exhibits&&g.village;_.useImperativeHandle(r,()=>({playEntrance:()=>f.current&&f.current.playEntrance(),flyTo:W=>f.current&&f.current.flyTo(W),setCruise:W=>f.current&&f.current.setCruise(W),setOverview:W=>f.current&&f.current.setOverview(W)}));const G=ta(o,i);return a.jsxs(xs,{dpr:G,frameloop:l?"never":"always",shadows:!1,gl:{antialias:o!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.4,far:980,position:Be.vista.pos},onCreated:({gl:W,scene:C})=>{W.toneMapping=ws,W.toneMappingExposure=.96,W.outputColorSpace=Te,C.background=new $("#c8d4d8"),C.fog=new bs("#9fb2ba",95e-5)},children:[a.jsx(ys,{bounds:()=>[32,54],onChange:({factor:W})=>{k(.8+W*.2)},onDecline:()=>{if(P.current||o==="low")return;P.current=!0,v&&v(o==="high"?"medium":"low")}}),a.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:W=>W.layers.enable(1)}),a.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:W=>W.layers.enable(1)}),a.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:W=>W.layers.enable(1)}),a.jsx($s,{ctrlRef:f,scrollEntered:n,onWaypointChange:h,onCruiseChange:x,onOverviewChange:j,onReady:m}),a.jsx(qs,{quality:o}),a.jsx(Qs,{}),a.jsx(lo,{name:"TaihuHills",onFail:w,children:a.jsxs(_.Suspense,{fallback:null,children:[a.jsx(Bs,{quality:o}),a.jsx(co,{onMounted:w})]})}),a.jsx(lo,{name:"SevenExhibits",onFail:d,children:a.jsxs(_.Suspense,{fallback:null,children:[a.jsx(Js,{bridgeFanFlipped:c,onHoverArtifact:p,onClickArtifact:M}),a.jsx(co,{onMounted:d})]})}),a.jsx(lo,{name:"SuzhouVillage",onFail:z,children:a.jsxs(_.Suspense,{fallback:null,children:[a.jsx(Os,{quality:o}),a.jsx(co,{onMounted:z})]})}),a.jsx(ea,{allMounted:B,onLoadProgress:u,onReady:m})]})}),ra=yo.memo(oa);export{ra as default};
