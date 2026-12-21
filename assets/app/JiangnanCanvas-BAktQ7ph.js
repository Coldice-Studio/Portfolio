import{F as ss,I as as,a as ns,C as Q,S as qe,V as eo,M as po,b as pe,B as rs,D as _e,d as Te,e as Ye,f as _o,g as ho,u as Kt,h as Wt,r as A,E as is,i as Ee,k as Co,L as Zt,N as Go,P as ls,l as cs,m as Se,n as go,o as St,j as o,p as jt,q as Ke,O as ft,s as tt,t as Pe,v as Xe,w as zt,x as vo,y as We,z as Qe,A as us,G as ds,T as fs,H as ms,J as Yt,K as fo,Q as Bo,U as Do,W as ps,X as Wo,Y as hs,Z as Ho,R as xo,$ as gs,a0 as vs,a1 as xs,a2 as ys,a3 as ws,a4 as bs,a5 as Ms,a6 as zs,a7 as Ss,a8 as ks,a9 as Ps}from"./vendor-three-DnZUuzvn.js";import{A as Pt}from"./index-DjFeJecs.js";let jo=!1;function Cs({maxConcurrent:e=6,maxRetries:s=1/0}={}){if(jo||typeof window>"u")return;jo=!0;let l=0;const n=[],d=()=>{for(;l<e&&n.length>0;){const u=n.shift();l+=1,u(()=>{l=Math.max(0,l-1),d()})}},m=u=>{n.push(u),d()},f=u=>typeof u=="string"&&u.length>0&&!u.startsWith("data:")&&!u.startsWith("blob:"),v=(u,b)=>{if(b<=0)return u;const g=u.includes("?")?"&":"?";return`${u}${g}_r=${b}`},w=(u,b)=>{const g=Math.min(4500,800*b)+Math.round(Math.random()*350);if(typeof navigator<"u"&&navigator.onLine===!1){const r=()=>{window.removeEventListener("online",r),setTimeout(u,300)};window.addEventListener("online",r);return}setTimeout(u,g)},W=u=>{if(!u||!u.prototype||!u.prototype.load)return;const b=u.prototype.load;u.prototype.load=function(r,h,P,i){if(!f(r))return b.call(this,r,h,P,i);const S=this;let p=0;const T=()=>{m(x=>{let c=!1;const z=(_,F)=>{c||(c=!0,x(),typeof _=="function"&&_(F))},L=v(r,p);try{b.call(S,L,_=>z(h,_),P,_=>{c||(c=!0,x(),p<s?(p+=1,w(T,p)):typeof i=="function"&&i(_))})}catch(_){c||(c=!0,x(),p<s?(p+=1,w(T,p)):typeof i=="function"&&i(_))}})};T()}};W(ss),W(as),W(ns)}const K=.92,Ws=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],js=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Yo(e,s){if(s>=e[0][0])return e[0][1];const l=e.length-1;if(s<=e[l][0])return e[l][1];for(let n=0;n<l;n++){const d=e[n][0],m=e[n+1][0];if(s<=d&&s>=m){const f=(d-s)/(d-m),v=f<.14?.5*(f/.14)*(f/.14)*.28:f>.86?1-.5*((1-f)/.14)*((1-f)/.14)*.28:f;return e[n][1]+(e[n+1][1]-e[n][1])*v}}return e[l][1]}function Tt(e){return Yo(Ws,e)}function Rt(e){return Yo(js,e)}function ce(e){return .5*(Tt(e)+Rt(e))}function ke(e){return .5*(Rt(e)-Tt(e))}function Xt(e){const l=ce(e-.6)-ce(e+.6);return Math.atan2(l,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function Ze(e,s){const l=Math.max(0,s),n=Math.min(1,l/10),d=n*n*(3-2*n),m=Math.sin(l*e.curveFreq+e.phase)-Math.sin(e.phase),f=Math.sin(l*e.curveFreq2+e.phase2)-Math.sin(e.phase2),v=Math.max(0,(l-18)/88),w=(e.outerSweep||0)*v*v;return e.z+d*(l*e.drift+e.curveAmp*m+e.curveAmp2*f+w)}function dt(e,s){const l=Math.max(0,s);if(l>=e.length)return 0;const n=1-.24*Math.min(1,l/(e.length*.72)),d=Math.sin(l*.11+e.phase*1.3)*e.widthWave,m=Math.max(.76,e.halfW*n+d),f=34;if(l>e.length-f){const v=Math.max(0,(e.length-l)/f),w=v*v*(3-2*v);return m*w}return m}const Je=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function xt(e,s){const l=Re[e.parentIdx],n=Ze(l,e.startD),d=Math.max(0,s-e.startD),m=d*d/(d+10),f=Math.sin(d*e.freq1+e.phase)-Math.sin(e.phase),v=Math.sin(d*e.freq2+e.phase2)-Math.sin(e.phase2),w=d/78,W=(e.outerSweep||0)*w*w;return n+e.dirZ*(m*e.forkSlope)+e.bendAmp*f+e.bendAmp2*v+W}function yt(e,s){if(s>=e.endD)return 0;const l=Math.max(0,s-e.startD),n=1-.22*Math.min(1,l/((e.endD-e.startD)*.72)),d=Math.max(.62,e.halfW*n+Math.sin(l*.14+e.phase)*.1),m=28;if(s>e.endD-m){const f=Math.max(0,(e.endD-s)/m),v=f*f*(3-2*f);return d*v}return d}function to(e,s){const l=Re[e.parentIdx],n=ce(l.z),d=ke(l.z),m=xt(e,s);return{x:n+l.side*(d+s),z:m,hw:yt(e,s),side:l.side,d:s}}function nt(e,s,l,n=0){const d=Re[e],m=ce(d.z),f=ke(d.z),v=(s-m)*d.side-f;if(v>=-.8&&v<=d.length+n){const w=Ze(d,Math.max(0,v)),W=dt(d,Math.max(0,v));if(W>.08&&Math.abs(l-w)<=W+n)return!0}return!1}function rt(e,s,l,n=0){const d=Je[e],m=Re[d.parentIdx],f=ce(m.z),v=ke(m.z),w=(s-f)*m.side-v;if(w>=d.startD-1&&w<=d.endD+n){const W=Math.max(d.startD,w),u=xt(d,W),b=yt(d,W);if(b>.08&&Math.abs(l-u)<=b+n)return!0}return!1}function ut(e,s,l=0){for(let n=0;n<Re.length;n++)if(nt(n,e,s,l))return!0;for(let n=0;n<Je.length;n++)if(rt(n,e,s,l))return!0;return!1}function Ne(e,s){const l=Tt(s),n=Rt(s);if(e>=l&&e<=n)return-1.65;const d=e>n?e-n:l-e;if(d<=72)return K;const m=Math.min(1,(d-72)/18),f=m*m*(3-2*m),v=K*(1-f)+.52*f;if(d<=190)return v;const w=Math.min(1,(d-190)/85);return v+w*w*2.8}function le(e,s,l=5.4){const n=ce(e),d=ke(e),m=n+s*(d+l),f=Xt(e),v=(s>0?-Math.PI*.5:Math.PI*.5)-f*.75,w=Ne(m,e);return{x:m,y:w,z:e,rotY:v,side:s}}function oo(e,s=5,l=5.2){const n=ce(e.z+l),d=ke(e.z+l);return[n-e.side*Math.min(d-1.8,3.6),s,e.z+l]}function Ts(){const s={...le(48,1,4.15),rotY:-.22},l=le(43.5,-1,2.55),n=le(26.5,1,2.45),d=le(1.5,-1,2.15),m=15,f={x:ce(m),y:0,z:m,rotY:-Xt(m),side:0},v=-14.5,w={x:ce(v),y:.92,z:v,rotY:-Xt(v),side:0},W=-43,u={x:ce(W),y:1.05,z:W,rotY:0,side:0};return{vista:{pos:[ce(60.5)+.3,5.8,60.5],target:[ce(15)-.6,3.8,-6],anchor:[ce(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[s.x-1.35,3.35,s.z+8.4],target:[s.x+.45,3.1,s.z+.4],anchor:[s.x,s.y,s.z],placement:s},codeVideo:{pos:oo(l,4.2,5.2),target:[l.x,3.4,l.z],anchor:[l.x,l.y,l.z],placement:l},expoVideo:{pos:oo(n,4.3,6.2),target:[n.x,3.85,n.z],anchor:[n.x,n.y,n.z],placement:n},poster:{pos:oo(d,4.9,8.2),target:[d.x,4.8,d.z],anchor:[d.x,d.y,d.z],placement:d},brochure:{pos:[f.x+.3,6.4,f.z+13.8],target:[f.x,5.6,f.z],anchor:[f.x,f.y,f.z],placement:f},linkedin:{pos:[w.x+.3,4.4,w.z+13],target:[w.x,3.7,w.z],anchor:[w.x,w.y,w.z],placement:w},web:{pos:[u.x-1.2,4.9,u.z+19.6],target:[u.x+.4,4.1,u.z-1.6],anchor:[u.x,u.y,u.z],placement:u}}}const Ge=Ts(),gt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],yo=.0024,Be={skyZenith:new Q("#798f99"),skyMid:new Q("#94a8b1"),skyHorizon:new Q("#b3c3ca"),fogColor:new Q("#9fb2ba"),mistColor:new Q("#b4c4cb"),waterDeep:new Q("#142523"),waterMid:new Q("#223835"),waterSkyTint:new Q("#b6cad3")},ot=`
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
`;let so=null;function Lo(){if(so)return so;if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=64,e.height=64;const s=e.getContext("2d"),l=s.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(255, 224, 158, 0.95)"),l.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),l.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),l.addColorStop(1,"rgba(220, 96, 24, 0.0)"),s.fillStyle=l,s.fillRect(0,0,64,64);const n=new ho(e);return n.colorSpace=Te,n.needsUpdate=!0,so=n,n}function qt(e,{fogStart:s=20,fogEnd:l=305,waterDamp:n=.28,brightness:d=1.06,colorTint:m="#ffffff",plasterLift:f=1,bluestoneMap:v=null,floorBlendMaxY:w=-1,cacheKey:W="hy-ink-pbr-rain-v1"}={}){const u=e.clone();u.side=_e,u.fog=!1,u.metalnessMap=null,u.metalness=0,u.roughness=.88,u.envMapIntensity=1.65,u.map&&(u.map.colorSpace=Te,u.map.anisotropy=4,u.map.needsUpdate=!0),u.normalMap&&(u.normalScale=new Ye(.88,.88));const b=!!(v&&w>0);return u.customProgramCacheKey=()=>b?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",u.onBeforeCompile=g=>{g.uniforms.uHyFogColor={value:Be.fogColor},g.uniforms.uHyFogStart={value:s},g.uniforms.uHyFogEnd={value:l},g.uniforms.uHyWaterDamp={value:n},g.uniforms.uHyBrightness={value:d},g.uniforms.uHyColorTint={value:new Q(m)},g.uniforms.uHyPlasterLift={value:f},g.uniforms.uHyFloorStoneMap={value:v||u.map},g.uniforms.uHyFloorMaxY={value:b?w:-99},g.uniforms.uHyStoneTint={value:new Q("#737a78")},g.vertexShader=g.vertexShader.replace("#include <common>",`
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
        ${ot}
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
        `)},u.needsUpdate=!0,u}function Rs(e=null){return new qe({side:rs,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:e},uHasSkyMap:{value:e?1:0},uZenith:{value:Be.skyZenith},uHorizon:{value:Be.skyHorizon},uFogColor:{value:Be.fogColor}},vertexShader:`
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
    `})}function ct({map:e=null,baseColor:s="#ffffff",uvScale:l=1,wetnessStrength:n=.36,mossTint:d="#3d4c41",aoStrength:m=.85,aoFloor:f=.48,fogStart:v=20,fogEnd:w=305,isInstanced:W=!1,worldTriplanar:u=!1,side:b=_o}){const g={};return W&&(g.USE_INSTANCE_SEED=""),u&&(g.USE_WORLD_TRIPLANAR=""),new qe({side:b,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uBaseColor:{value:new Q(s)},uUvScale:{value:l},uWetness:{value:n},uMossTint:{value:new Q(d)},uAoStrength:{value:m},uAoFloor:{value:f},uFogColor:{value:Be.fogColor},uFogStart:{value:v},uFogEnd:{value:w}},defines:g,vertexShader:`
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
      ${ot}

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
    `})}function vt({map:e,tint:s="#5b6e56",swayAmp:l=.15,fogStart:n=20,fogEnd:d=280}){return new qe({side:_e,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:e},uTime:{value:0},uTint:{value:new Q(s)},uSwayAmp:{value:l},uFogColor:{value:Be.fogColor},uFogStart:{value:n},uFogEnd:{value:d}},vertexShader:`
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

      ${ot}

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
    `})}function ao({vegColor:e="#33423d",rockColor:s="#485654",crestColor:l="#5c6a6a",rockStrength:n=.48,footMinY:d=1.5,footMaxY:m=10.5,waistMinY:f=7,waistMaxY:v=18.5,wispOpacity:w=.32,wispSpeed:W=.007,layerFade:u=.08,brushScale:b=.042}){return new qe({uniforms:{uTime:{value:0},uVegColor:{value:new Q(e)},uRockColor:{value:new Q(s)},uCrestColor:{value:new Q(l)},uRockStrength:{value:n},uFogColor:{value:Be.fogColor},uCloudColor:{value:Be.mistColor},uFogDensity:{value:yo},uFootMinY:{value:d},uFootMaxY:{value:m},uWaistMinY:{value:f},uWaistMaxY:{value:v},uWispOpacity:{value:w},uWispSpeed:{value:W},uLayerFade:{value:u},uBrushScale:{value:b}},vertexShader:`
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
      ${ot}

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
    `})}function lt(e,{side:s=_o,softenAmount:l=.72,fogBoost:n=1.15,shade:d=.62,desat:m=.36,paperTint:f="#d8ceb8",opacity:v=1,circularMask:w=!1}={}){return new qe({side:s,transparent:v<.99||w,depthWrite:v>=.99&&!w,uniforms:{uMap:{value:e},uFogColor:{value:Be.fogColor},uFogDensity:{value:yo},uSoftenAmount:{value:l},uFogBoost:{value:n},uShade:{value:d},uDesat:{value:m},uPaperTint:{value:new Q(f)},uHover:{value:0},uOpacity:{value:v},uCircular:{value:w?1:0}},vertexShader:`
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
      ${ot}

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
    `})}function no(e,{phase:s=0,swayAmp:l=.14,softenAmount:n=.5,fogBoost:d=1.05,shade:m=.72,desat:f=.24,paperTint:v="#ded6c3"}={}){return new qe({side:_e,uniforms:{uMap:{value:e},uTime:{value:0},uPhase:{value:s},uSwayAmp:{value:l},uFogColor:{value:Be.fogColor},uFogDensity:{value:yo},uSoftenAmount:{value:n},uFogBoost:{value:d},uShade:{value:m},uDesat:{value:f},uPaperTint:{value:new Q(v)},uHover:{value:0}},vertexShader:`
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

      ${ot}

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
    `})}function Lt(e=.46,s=.008,l=!0){return new qe({transparent:!0,depthWrite:!1,side:_e,uniforms:{uTime:{value:0},uColor:{value:Be.mistColor},uOpacity:{value:e},uSpeed:{value:s},uPeriodic:{value:l?1:0}},vertexShader:`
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
    `})}function Fs(e=null){return new qe({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new po},uNormalMap:{value:e},uHasNormalMap:{value:e?1:0},uBoatPos:{value:[new eo(0,999,0,-1),new eo(0,999,0,-1),new eo(0,999,0,-1)]},uDeepColor:{value:Be.waterDeep},uMidColor:{value:Be.waterMid},uSkyColor:{value:Be.waterSkyTint},uFogColor:{value:Be.fogColor}},vertexShader:`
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
      ${ot}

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
    `})}function As(){return new qe({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new pe},uColor:{value:new Q("#e6ecee")}},vertexShader:`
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
    `})}function To(e){const d=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],m=d.length-1,f=[],v=[],w=[],W=[],u=[];for(let r=0;r<=268;r++){const P=230+-590*(r/268),i=ce(P),S=ke(P);for(let p=0;p<=m;p++){const T=d[p],x=i+e*(S+T);let c;p===0?c=-1.65:p===1?c=-1.25:c=Ne(x,P),f.push(x,c,P);const z=p<=1?(c-K)/2.5:T/2.5,L=P/2.5;v.push(z,L),w.push(Math.max(0,T)),W.push(1)}}const b=m+1;for(let r=0;r<268;r++)for(let h=0;h<m;h++){const P=r*b+h,i=P+1,S=P+b,p=S+1;if(h>=2&&d[h]<=136){const T=.25*(f[P*3]+f[i*3]+f[S*3]+f[p*3]),x=.25*(f[P*3+2]+f[i*3+2]+f[S*3+2]+f[p*3+2]);if(ut(T,x,.65)||ut(f[P*3],f[P*3+2],.15)||ut(f[i*3],f[i*3+2],.15)||ut(f[S*3],f[S*3+2],.15)||ut(f[p*3],f[p*3+2],.15))continue}e>0?u.push(P,i,S,i,p,S):u.push(P,S,i,i,S,p)}const g=new tt;return g.setAttribute("position",new Pe(f,3)),g.setAttribute("uv",new Pe(v,2)),g.setAttribute("aBankDist",new Pe(w,1)),g.setAttribute("aCreekEdge",new Pe(W,1)),g.setIndex(u),g.computeVertexNormals(),g}function Ro(e){const d=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],m=d.length,f=[],v=[],w=[];for(let u=0;u<=96;u++){const g=51+-83*(u/96),r=ce(g),h=ke(g);for(let P=0;P<m;P++){const[i,S]=d[P],p=r+e*(h+i);f.push(p,S,g),v.push(P/(m-1),g/2.2)}}for(let u=0;u<96;u++){const b=51+-83*((u+.5)/96);let g=!1;for(let r=0;r<Re.length;r++){const h=Re[r];if(h.side===e&&Math.abs(b-h.z)<h.halfW+.35){g=!0;break}}if(!g)for(let r=0;r<m-1;r++){const h=u*m+r,P=h+1,i=h+m,S=i+1;e>0?w.push(h,P,i,P,S,i):w.push(h,i,P,P,i,S)}}const W=new tt;return W.setAttribute("position",new Pe(f,3)),W.setAttribute("uv",new Pe(v,2)),W.setIndex(w),W.computeVertexNormals(),W}function It(e,s,l){const n=Math.sin(e*127.1+s*311.7+l*74.7)*43758.5453;return n-Math.floor(n)}function Jt(e,s,l){const n=Math.floor(e),d=Math.floor(s),m=e-n,f=s-d,v=m*m*(3-2*m),w=f*f*(3-2*f),W=It(n,d,l),u=It(n+1,d,l),b=It(n,d+1,l),g=It(n+1,d+1,l);return W+(u-W)*v+(b-W)*w+(W-u-b+g)*v*w}function Fo(e,s,l,n=4){let d=0,m=.5,f=1;for(let v=0;v<n;v++)d+=m*Jt(e*f,s*f,l+v*19.3),f*=2.04,m*=.5;return d}function ro(e,s,l,n=3){let d=0,m=.5,f=1;for(let v=0;v<n;v++){const w=Jt(e*f,s*f,l+v*23.7);d+=m*(1-Math.abs(w*2-1)),f*=2.06,m*=.5}return d}function _s(){const e=[],s=[],l=[],n=[],d=[];let m=0;const f=(r,h,P=0)=>r>Tt(h)-P&&r<Rt(h)+P,v=(r,h,P,i,S=0,p=0,T=1,x=1)=>{const c=h[0]-r[0],z=h[2]-r[2],L=P[0]-r[0],_=P[2]-r[2],F=z*L-c*_,C=F>=0?[r,h,P,i]:[r,i,P,h],t=F>=0?[S,p,T,x]:[S,x,T,p];for(let M=0;M<4;M++){const U=C[M][0],V=C[M][1],J=C[M][2],D=ce(J),ee=ke(J),te=Math.max(0,Math.abs(U-D)-ee);e.push(U,V,J),s.push(te/2.5,J/2.5),l.push(te),n.push(t[M])}d.push(m,m+1,m+2,m,m+2,m+3),m+=4},w=(r,h,P)=>{const i=Math.max(0,Math.min(1,(P-r)/(h-r)));return i*i*(3-2*i)},W=4.15,u=78;for(let r=0;r<Re.length;r++){const h=Re[r],P=ce(h.z),i=ke(h.z);for(const S of[-1,1])for(let p=0;p<u;p++){const T=p/u*(h.length+2.5),x=(p+1)/u*(h.length+2.5),c=P+h.side*(i+T),z=P+h.side*(i+x),L=dt(h,T),_=dt(h,x),F=Ze(h,T)+S*(L>.08?L+.04:-.06),C=Ze(h,x)+S*(_>.08?_+.04:-.06),t=F+S*W,M=C+S*W,U=.5*(c+z),V=.5*(F+C),J=.5*(V+.5*(t+M));let D=f(U,V,.05);if(!D){for(let ie=0;ie<Je.length;ie++)if(rt(ie,c,F,.38)||rt(ie,z,C,.38)||rt(ie,U,V,.38)||rt(ie,U,J,.05)){D=!0;break}}if(D)continue;const ee=w(42,58,T)*(L>.08?w(.08,.45,L):0),te=w(42,58,x)*(_>.08?w(.08,.45,_):0),oe=Ne(c,F)+.008,Ce=Ne(z,C)+.008,re=oe*(1-ee)+.07*ee,ye=Ce*(1-te)+.07*te,be=Ne(z,M)+.008,we=Ne(c,t)+.008;if(v([c,re,F],[z,ye,C],[z,be,M],[c,we,t],0,0,1,1),T>42&&L>.14&&_>.14){const ie=F-S*Math.min(.45,L*.42),Fe=C-S*Math.min(.45,_*.42);v([c,-.22,ie],[z,-.22,Fe],[z,ye,C],[c,re,F],0,0,0,0)}}}const b=58;for(let r=0;r<Je.length;r++){const h=Je[r],P=Re[h.parentIdx],i=ce(P.z),S=ke(P.z);for(const p of[-1,1])for(let T=0;T<b;T++){const x=h.startD+T/b*(h.endD+2.5-h.startD),c=h.startD+(T+1)/b*(h.endD+2.5-h.startD),z=i+P.side*(S+x),L=i+P.side*(S+c),_=yt(h,x),F=yt(h,c),C=xt(h,x)+p*(_>.08?_+.04:-.06),t=xt(h,c)+p*(F>.08?F+.04:-.06),M=C+p*W,U=t+p*W,V=.5*(z+L),J=.5*(C+t),D=.5*(J+.5*(M+U));let ee=f(V,J,.05);if(!ee){for(let Fe=0;Fe<Re.length;Fe++)if(nt(Fe,z,C,.38)||nt(Fe,L,t,.38)||nt(Fe,V,J,.38)||nt(Fe,V,D,.05)){ee=!0;break}}if(ee)continue;const te=w(42,58,x)*(_>.08?w(.08,.42,_):0),oe=w(42,58,c)*(F>.08?w(.08,.42,F):0),Ce=Ne(z,C)+.008,re=Ne(L,t)+.008,ye=Ce*(1-te)+.07*te,be=re*(1-oe)+.07*oe,we=Ne(L,U)+.008,ie=Ne(z,M)+.008;if(v([z,ye,C],[L,be,t],[L,we,U],[z,ie,M],0,0,1,1),x>42&&_>.14&&F>.14){const Fe=C-p*Math.min(.4,_*.42),B=t-p*Math.min(.4,F*.42);v([z,-.22,Fe],[L,-.22,B],[L,be,t],[z,ye,C],0,0,0,0)}}}const g=new tt;return g.setAttribute("position",new Pe(e,3)),g.setAttribute("uv",new Pe(s,2)),g.setAttribute("aBankDist",new Pe(l,1)),g.setAttribute("aCreekEdge",new Pe(n,1)),g.setIndex(d),g.computeVertexNormals(),g}function Gs(){const e=[],s=[],l=[];let n=0;const d=(P,i,S,p,T=0)=>{let x=[P,i,S,p];if(T!==0){const c=i[0]-P[0],z=i[1]-P[1],L=S[0]-P[0],_=S[1]-P[1];(c*_-z*L)*T<0&&(x=[P,p,S,i])}for(let c=0;c<4;c++)e.push(x[c][0],x[c][1],x[c][2]),s.push((x[c][0]+x[c][2])*.36,x[c][1]*.45);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},m=(P,i,S,p)=>{const T=i[0]-P[0],x=i[2]-P[2],c=S[0]-P[0],z=S[2]-P[2],_=x*c-T*z>=0?[P,i,S,p]:[P,p,S,i];for(let F=0;F<4;F++)e.push(_[F][0],_[F][1],_[F][2]),s.push(_[F][0]*.42,_[F][2]*.42);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},f=(P,i,S,p,T,x)=>{m([P,p,T],[P,p,x],[i,p,x],[i,p,T]),d([P,S,x],[i,S,x],[i,p,x],[P,p,x]),d([i,S,T],[P,S,T],[P,p,T],[i,p,T]),d([i,S,x],[i,S,T],[i,p,T],[i,p,x]),d([P,S,T],[P,S,x],[P,p,x],[P,p,T])},v=36,w=.28,W=44,u=-1.25,b=.945;for(let P=0;P<Re.length;P++){const i=Re[P],S=ce(i.z),p=ke(i.z),T=Math.min(i.length,W);for(const M of[-1,1])for(let U=0;U<v;U++){const V=U/v*T,J=(U+1)/v*T,D=S+i.side*(p+V),ee=S+i.side*(p+J),te=Ze(i,V)+M*dt(i,V),oe=Ze(i,J)+M*dt(i,J),Ce=te+M*w,re=oe+M*w,ye=.5*(D+ee),be=.5*(te+oe);let we=!1;for(let ie=0;ie<Je.length;ie++)if(rt(ie,D,te,.32)||rt(ie,ee,oe,.32)||rt(ie,ye,be,.32)){we=!0;break}we||(d([D,u,te],[ee,u,oe],[ee,b,oe],[D,b,te],-M),m([D,b,te],[ee,b,oe],[ee,b,re],[D,b,Ce]))}const x=S+i.side*(p+.35),c=S+i.side*(p+2.85),z=Math.min(x,c),L=Math.max(x,c),_=dt(i,1.5)+1.25,F=Ze(i,1.5),C=12,t=.96;for(let M=0;M<C;M++){const U=M/C,V=(M+1)/C,J=F-_+U*_*2,D=F-_+V*_*2,ee=.5*(U+V),te=Math.sin(ee*Math.PI),oe=K+.04+te*t,Ce=.28+(1-te)*.22;f(z,L,oe-Ce,oe,J,D),f(z,z+.22,oe,oe+.54,J,D),f(L-.22,L,oe,oe+.54,J,D)}}const g=24,r=.24;for(let P=0;P<Je.length;P++){const i=Je[P],S=Re[i.parentIdx],p=ce(S.z),T=ke(S.z),x=Math.min(i.endD,W);if(!(x<=i.startD+1))for(const c of[-1,1])for(let z=0;z<g;z++){const L=i.startD+z/g*(x-i.startD),_=i.startD+(z+1)/g*(x-i.startD),F=p+S.side*(T+L),C=p+S.side*(T+_),t=xt(i,L)+c*yt(i,L),M=xt(i,_)+c*yt(i,_),U=t+c*r,V=M+c*r,J=.5*(F+C),D=.5*(t+M);let ee=!1;for(let te=0;te<Re.length;te++)if(nt(te,F,t,.32)||nt(te,C,M,.32)||nt(te,J,D,.32)){ee=!0;break}ee||(d([F,u,t],[C,u,M],[C,b-.015,M],[F,b-.015,t],-c),m([F,b-.015,t],[C,b-.015,M],[C,b-.015,V],[F,b-.015,U]))}}const h=new tt;return h.setAttribute("position",new Pe(e,3)),h.setAttribute("uv",new Pe(s,2)),h.setIndex(l),h.computeVertexNormals(),h}function Bs(){return new qe({uniforms:{uTime:{value:0},uFogColor:{value:new Q(Be.mist)}},vertexShader:`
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

      ${ot}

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
    `,depthWrite:!0,transparent:!1})}function io({radius:e=210,radialDepth:s=46,segsTheta:l=104,segsR:n=8,baseY:d=-2.2,centerZ:m=-35,frontPeakH:f=36,sidePeakH:v=22,backPeakH:w=24,peaks:W=[],noiseAmp:u=5.2,ridgeAmp:b=3.8,seed:g=11}){const r=[],h=[],P=[],i=new Float32Array(l+1);for(let F=0;F<=l;F++){const C=F===l?0:F/l*Math.PI*2,t=Math.cos(C),M=Math.sin(C),U=Math.pow(Math.max(0,t),1.6),V=Math.pow(Math.max(0,-t),1.4),J=Math.pow(Math.abs(M),1.4);let D=v*J+f*.44*U+w*.72*V+5.5;for(let re=0;re<W.length;re++){const ye=W[re];let be=C-ye.ang;for(;be>Math.PI;)be-=Math.PI*2;for(;be<-Math.PI;)be+=Math.PI*2;const we=be<0?1:ye.skew||.86,ie=be*we/ye.w;D+=ye.h*Math.exp(-ie*ie*.5)}const ee=Math.sin(C*3+g*1.1)*(u*.42)+Math.cos(C*5-g*.7)*(u*.3)+Math.sin(C*7+g*2.3)*(u*.18),te=(Fo(t*3.2+g*.3,M*3.2-g*.2,g,4)-.5)*(u*1.45),oe=(ro(t*6.2+1.2,M*6.2-.9,g+31,3)-.45)*(b*1.25),Ce=(ro(t*14-.8,M*14+1.4,g+73,2)-.48)*(b*.42);i[F]=Math.max(3.5,D+ee+te+oe+Ce)}for(let F=0;F<=n;F++){const C=F/n,t=(C-.5)*s,M=Math.pow(Math.sin(C*Math.PI),.76);for(let U=0;U<=l;U++){const V=U===l?0:U/l*Math.PI*2,J=Math.cos(V),D=Math.sin(V),ee=Math.sin(V*4+g)*(s*.22)+(Jt(J*3.2+g,D*3.2,g)-.5)*(s*.18),te=e+t+ee,oe=te*D,Ce=m-te*J,re=i[U],ye=(Fo(J*5.2+C*1.4,D*5.2-C*1.1,g+53,3)-.5)*2,be=(ro(J*7.5+C*1.8,D*7.5,g+89,2)-.45)*(b*.85),we=Math.max(0,re*M+(ye*1.9+be)*M),ie=d+we;r.push(oe,ie,Ce);const Fe=Math.max(0,Math.min(1,we/Math.max(4,re))),B=Math.max(0,Math.min(1,.5-ye*.52)),I=Math.max(.52,Math.min(1,.7+Fe*.26-Math.max(0,-ye)*.16));h.push(Fe,B,I)}}const S=l+1;for(let F=0;F<n;F++)for(let C=0;C<l;C++){const t=F*S+C,M=t+1,U=t+S,V=U+1;P.push(t,M,U,M,V,U)}const p=new tt;p.setAttribute("position",new Pe(r,3)),p.setAttribute("color",new Pe(h,3)),p.setIndex(P),p.computeVertexNormals();const T=[],x=[],c=[],z=Math.max(7.5,f*.28),L=Math.max(8,Math.round(2*Math.PI*e/96));for(let F=0;F<=l;F++){const C=F===l?0:F/l*Math.PI*2,t=Math.cos(C),M=Math.sin(C),U=Math.sin(C*4+g)*(s*.22)+(Jt(t*3.2+g,M*3.2,g)-.5)*(s*.18),V=e+U,J=V*M,D=m-V*t,ee=d+i[F],te=F/l*L;T.push(J,ee-z*.34,D),x.push(te,0),T.push(J,ee+z*.66,D),x.push(te,1)}for(let F=0;F<l;F++){const C=F*2,t=C+1,M=C+2,U=C+3;c.push(C,M,t,t,M,U)}const _=new tt;return _.setAttribute("position",new Pe(T,3)),_.setAttribute("uv",new Pe(x,2)),_.setIndex(c),_.computeVertexNormals(),{geo:p,canopyGeo:_}}function lo(e,s,l,n=-30,d=72){const m=[],f=[],v=[];for(let W=0;W<=d;W++){const u=W/d,b=u*Math.PI*2,g=Math.sin(b)*e,r=n-Math.cos(b)*e;m.push(g,s,r),f.push(u,0),m.push(g,l,r),f.push(u,1)}for(let W=0;W<d;W++){const u=W*2,b=u+1,g=u+2,r=u+3;v.push(u,g,b,b,g,r)}const w=new tt;return w.setAttribute("position",new Pe(m,3)),w.setAttribute("uv",new Pe(f,2)),w.setIndex(v),w}function Ds({position:e=[-64,17.5,-235]}){const s=A.useMemo(()=>{const m=ct({baseColor:"#8c9394",wetnessStrength:.12,aoStrength:.35,aoFloor:.72}),f=ct({baseColor:"#3c4547",wetnessStrength:.12,aoStrength:.35,aoFloor:.68});return{body:m,eave:f}},[]);A.useEffect(()=>()=>{s.body.dispose(),s.eave.dispose()},[s]);const l=[{y:0,rWall:2.35,hWall:3.1,rEave:3.55,hEave:1.05},{y:3.6,rWall:2.02,hWall:2.7,rEave:3.12,hEave:.96},{y:6.7,rWall:1.72,hWall:2.4,rEave:2.7,hEave:.88},{y:9.5,rWall:1.44,hWall:2.1,rEave:2.32,hEave:.82},{y:12,rWall:1.18,hWall:1.8,rEave:1.98,hEave:.76}],n=m=>{if(!m.attributes.color){const f=new Float32Array(m.attributes.position.count*3).fill(1);m.setAttribute("color",new vo(f,3))}return m},d=A.useMemo(()=>{const m=[];for(const v of l){const w=n(new Xe(v.rWall*.94,v.rWall,v.hWall,8));w.translate(0,v.y+v.hWall*.5,0),m.push({geo:w,mat:s.body});const W=n(new zt(v.rEave,v.hEave,8));W.translate(0,v.y+v.hWall+v.hEave*.36,0),m.push({geo:W,mat:s.eave})}const f=n(new zt(.24,3.4,6));return f.translate(0,15.8,0),m.push({geo:f,mat:s.eave}),m},[s]);return A.useEffect(()=>()=>{d.forEach(m=>m.geo.dispose())},[d]),o.jsx("group",{position:e,name:"DistantSuzhouPagoda",children:d.map((m,f)=>o.jsx("mesh",{geometry:m.geo,material:m.mat,castShadow:!1,receiveShadow:!1},f))})}function Hs(){const e=[],s=[],l=[],n=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let d=0;for(let f=0;f<n.length;f++){const v=n[f],w=Math.cos(v.ang),W=Math.sin(v.ang),u=-W,b=w,g=v.w*.5,r=v.h*.52,h=v.lean*.38;e.push(v.ox-u*g,0,v.oz-b*g,v.ox+u*g,0,v.oz+b*g,v.ox+w*h-u*g*.65,r,v.oz+W*h-b*g*.65,v.ox+w*h+u*g*.65,r,v.oz+W*h+b*g*.65,v.ox+w*v.lean,v.h,v.oz+W*v.lean),s.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),l.push(d+0,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4),d+=5}const m=new tt;return m.setAttribute("position",new Pe(e,3)),m.setAttribute("color",new Pe(s,3)),m.setIndex(l),m.computeVertexNormals(),m}function Ys(){return new qe({side:_e,uniforms:{uTime:{value:0},uRootColor:{value:new Q("#1c261c")},uTipColor:{value:new Q("#3c4d39")},uDryTipColor:{value:new Q("#515c45")},uFogColor:{value:Be.fogColor}},vertexShader:`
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

      ${ot}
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
    `})}function Ls(e,s){const l=e==="low",n=Hs(),d=[];let m=20261221;const f=()=>{m=m+1831565813|0;let r=Math.imul(m^m>>>15,1|m);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296},v=l?130:280;for(let r=0;r<v;r++){const h=r%2===0?-1:1,i=f()<.68?48+f()*16.5:64.5+f()*14,S=.75+Math.pow(f(),.85)*24.5;if(i<51.5&&S>2.2&&S<19.5&&f()<.62)continue;const p=ce(i),T=ke(i),x=p+h*(T+S),c=.85+f()*.95;d.push({x,y:K-.02,z:i,rotY:f()*Math.PI*2,sx:c,sy:c*(.85+f()*.55),sz:c,seed:f()})}const w=l?65:150;for(let r=0;r<w;r++){const h=r%2===0?-1:1,P=54-f()*145,i=46+f()*12,S=ce(P),p=ke(P),T=S+h*(p+i),x=1.05+f()*1.1;d.push({x:T,y:Ne(T,P)-.02,z:P,rotY:f()*Math.PI*2,sx:x,sy:x*(.9+f()*.55),sz:x,seed:f()})}const W=l?120:340;for(let r=0;r<W;r++){const h=r%2===0?-1:1,P=95-f()*255,i=60+Math.pow(f(),.82)*88,S=ce(P),p=ke(P),T=S+h*(p+i),x=1.65+f()*1.85;d.push({x:T,y:Ne(T,P)-.04,z:P,rotY:f()*Math.PI*2,sx:x*1.25,sy:x*(.75+f()*.55),sz:x*1.25,seed:f()})}const u=new Float32Array(d.length);for(let r=0;r<d.length;r++)u[r]=d[r].seed;n.setAttribute("aSeed",new jt(u,1));const b=new Ke(n,s,d.length);b.frustumCulled=!1,b.castShadow=!1,b.receiveShadow=!1;const g=new ft;for(let r=0;r<d.length;r++){const h=d[r];g.position.set(h.x,h.y,h.z),g.rotation.set(0,h.rotY,0),g.scale.set(h.sx,h.sy,h.sz),g.updateMatrix(),b.setMatrixAt(r,g.matrix)}return b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),{mesh:b,geo:n}}function Is({quality:e}){const{gl:s,scene:l}=Kt(),n=Wt({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});A.useMemo(()=>{n.skyMap.colorSpace=Te,n.skyMap.mapping=is,n.skyMap.wrapS=Ee,n.skyMap.wrapT=Co,n.skyMap.generateMipmaps=!1,n.skyMap.minFilter=Zt,n.skyMap.magFilter=Zt,n.skyMap.needsUpdate=!0,n.canopyBand.colorSpace=Te,n.canopyBand.wrapS=Ee,n.canopyBand.wrapT=Co,n.canopyBand.needsUpdate=!0,[n.riceMap,n.pondMap].forEach(r=>{r.colorSpace=Te,r.wrapS=Ee,r.wrapT=Ee,r.anisotropy=4,r.needsUpdate=!0}),n.pondMask.colorSpace=Go,n.pondMask.wrapS=Ee,n.pondMask.wrapT=Ee,n.pondMask.anisotropy=4,n.pondMask.needsUpdate=!0},[n]),A.useEffect(()=>{if(!s||!l||!n.skyMap)return;const r=new ls(s);r.compileEquirectangularShader();const h=r.fromEquirectangular(n.skyMap),P=l.environment;return l.environment=h.texture,l.environmentIntensity=1.18,r.dispose(),()=>{l.environment===h.texture&&(l.environment=P||null),h.dispose()}},[s,l,n.skyMap]);const d=A.useMemo(()=>Rs(n.skyMap),[n.skyMap]);A.useEffect(()=>()=>d.dispose(),[d]);const m=A.useMemo(()=>Ys(),[]),f=A.useMemo(()=>Ls(e,m),[e,m]),v=A.useMemo(()=>({west:To(-1),east:To(1),curbWest:Ro(-1),curbEast:Ro(1),sideGroundCollar:_s(),sideQuaysAndBridges:Gs()}),[]),w=A.useMemo(()=>{[n.street,n.cobble,n.grass,n.map,n.normalMap,n.roughnessMap].forEach(h=>{h.wrapS=Ee,h.wrapT=Ee,h.anisotropy=4,h.needsUpdate=!0}),n.street.colorSpace=Te,n.cobble.colorSpace=Te,n.grass.colorSpace=Te,n.map.colorSpace=Te;const r=new cs({map:n.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:_e});return r.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",r.onBeforeCompile=h=>{h.uniforms.uRoadFogColor={value:Be.fogColor},h.uniforms.uCobbleMap={value:n.cobble},h.uniforms.uGrassMap={value:n.grass},h.uniforms.uRiceMap={value:n.riceMap},h.uniforms.uPondMap={value:n.pondMap},h.uniforms.uPondMask={value:n.pondMask},h.vertexShader=h.vertexShader.replace("#include <common>",`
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
          `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`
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
          ${ot}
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

          // 3-stage ground hierarchy: Building Bluestone -> Big-Tree Grass Belt -> Rice Paddies & Fish Ponds
          float cobbleNear  = smoothstep(48.0, 56.0, vRoadWorldPos.z + edgeNoise * 1.15);
          float cobbleLat   = smoothstep(38.0, 46.0, vBankDist + edgeNoise);
          float cobbleFar   = 1.0 - smoothstep(-76.0, -66.0, vRoadWorldPos.z + edgeNoise);
          float cobbleRiver = (1.0 - smoothstep(0.15, 1.35, vBankDist + (clumpNoise - 0.5) * 0.7)) * 0.62;
          float cobbleZone  = clamp(max(max(cobbleNear, cobbleLat), max(cobbleFar, cobbleRiver)), 0.0, 1.0);

          float grassLat  = smoothstep(43.0, 53.0, vBankDist + edgeNoise);
          float grassFar  = 1.0 - smoothstep(-84.0, -72.0, vRoadWorldPos.z + edgeNoise);
          float grassNear = smoothstep(54.0, 64.0, vRoadWorldPos.z + edgeNoise * 1.25);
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
          vec3 gDeep = vec3(0.060, 0.088, 0.058);
          vec3 gLush = vec3(0.092, 0.126, 0.082);
          vec3 gSun  = vec3(0.118, 0.148, 0.096);
          vec3 gDry  = vec3(0.128, 0.136, 0.100);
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
          float zoneJitter = (rFbm(vRoadWorldPos.xz * 0.012 + vec2(2.7, 5.1)) - 0.5) * 12.0;
          float dZoned = vBankDist + zoneJitter;
          // Preserve a 20m+ Big-Tree Grass Belt (43..68m) before transitioning organically into Rice Paddies -> Fish Ponds!
          float lateralPaddy = smoothstep(66.0, 82.0, dZoned);
          float northSouthPaddy = max(smoothstep(74.0, 90.0, vRoadWorldPos.z + zoneJitter * 0.5), smoothstep(-96.0, -112.0, vRoadWorldPos.z + zoneJitter * 0.5));
          float outerRuralMask = max(lateralPaddy, northSouthPaddy) * (1.0 - isWall * 0.92);
          float pondRingMask = smoothstep(118.0, 146.0, dZoned);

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
          float ruralCreekMask = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.05, 0.72, vCreekEdge + dikeNoise));
          float waterlineMud = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.0, 0.24, vCreekEdge + dikeNoise * 0.45));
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
          `)},r.needsUpdate=!0,r},[n]),W=A.useMemo(()=>{const r=new Se({color:"#adb3ad",map:n.map,normalMap:n.normalMap,normalScale:new Ye(1,1),roughnessMap:n.roughnessMap,roughness:.74,metalness:0,fog:!0,side:_e});return r.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",r.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[n]),u=A.useMemo(()=>{const r=io({radius:248,radialDepth:76,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),h=io({radius:332,radialDepth:92,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),P=io({radius:425,radialDepth:108,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),i=ao({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),S=ao({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),p=ao({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:r.geo,canopyGeo:null,mat:i,canopyMat:null,pos:[0,0,0]},{geo:h.geo,canopyGeo:null,mat:S,canopyMat:null,pos:[0,0,0]},{geo:P.geo,canopyGeo:null,mat:p,canopyMat:null,pos:[0,0,0]}]},[n.canopyBand]),b=A.useMemo(()=>Bs(),[]);A.useEffect(()=>()=>{b.dispose(),v.sideGroundCollar.dispose(),v.sideQuaysAndBridges.dispose()},[b,v]);const g=A.useMemo(()=>{const r={geo:lo(148,.5,18,-28,64),mat:Lt(.04,.005,!0)},h={geo:lo(274,1.5,29,-30,72),mat:Lt(.22,.0055,!0)},P={geo:lo(358,3,40,-30,72),mat:Lt(.26,-.0045,!0)},i={geo:new go(110,22),mat:Lt(.58,.009,!1),pos:[0,9.5,-142]};return[r,h,P,i]},[]);return A.useEffect(()=>()=>{g.forEach(r=>{r.geo.dispose(),r.mat.dispose()})},[g]),St(r=>{const h=r.clock.elapsedTime;d.uniforms.uTime.value=h,m.uniforms.uTime.value=h,b.uniforms.uTime.value=h;for(let P=0;P<u.length;P++)u[P].mat.uniforms.uTime.value=h;for(let P=0;P<g.length;P++)g[P].mat.uniforms.uTime.value=h}),o.jsxs("group",{name:"TaihuHillsAndSky",children:[o.jsx("mesh",{material:d,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:r=>r.layers.enable(1),children:o.jsx("sphereGeometry",{args:[90,32,20]})}),o.jsx("mesh",{geometry:v.west,material:w,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.east,material:w,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.curbWest,material:W,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.curbEast,material:W,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.sideGroundCollar,material:w,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.sideQuaysAndBridges,material:W,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("primitive",{object:f.mesh}),u.map((r,h)=>o.jsxs("group",{position:r.pos,children:[o.jsx("mesh",{geometry:r.geo,material:r.mat,castShadow:!1,receiveShadow:!1,onUpdate:P=>P.layers.enable(1)}),r.canopyGeo&&r.canopyMat&&o.jsx("mesh",{geometry:r.canopyGeo,material:r.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:P=>P.layers.enable(1)})]},h)),g.map((r,h)=>o.jsx("mesh",{geometry:r.geo,material:r.mat,position:r.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},h)),o.jsx(Ds,{position:[-64,17.5,-235]})]})}const He="assets/draco/";function mo(e){let s=null;return e.traverse(l=>{!s&&l.isMesh&&l.geometry&&(s={geometry:l.geometry,material:l.material})}),s}function Es(e){let s=e>>>0;return function(){s|=0,s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}function Ns(e=1,s=1,l=2,n=!1){const d=[],m=[],f=[];let W=0;for(let b=0;b<l;b++){const g=b/l*Math.PI+(b===1?.14:0),r=Math.cos(g),h=Math.sin(g);for(let i=0;i<=4;i++){const S=i/4,p=S*s;for(let T=0;T<=4;T++){const x=T/4,c=(x-.5)*e,z=Math.sin(x*Math.PI)*.12*e+Math.sin(S*Math.PI)*.06*s,L=c*r-z*h,_=c*h+z*r;d.push(L,p,_),m.push(x,S)}}const P=5;for(let i=0;i<4;i++)for(let S=0;S<4;S++){const p=W+i*P+S,T=p+1,x=p+P,c=x+1;f.push(p,T,x,T,c,x)}W+=5*5}if(n){const g=[{baseY:s*.48,domeH:s*.24,span:e*1.02,rot:0},{baseY:s*.66,domeH:s*.22,span:e*.86,rot:.78}];for(const r of g){const h=Math.cos(r.rot),P=Math.sin(r.rot);for(let S=0;S<=4;S++){const p=S/4;for(let T=0;T<=4;T++){const x=T/4,c=(x-.5)*r.span,z=(p-.5)*r.span,L=c*h-z*P,_=c*P+z*h,F=Math.min(1,Math.hypot(x-.5,p-.5)*1.45),C=r.baseY+Math.cos(F*Math.PI*.5)*r.domeH;d.push(L,C,_),m.push(.08+x*.84,.34+p*.6)}}const i=5;for(let S=0;S<4;S++)for(let p=0;p<4;p++){const T=W+S*i+p,x=T+1,c=T+i,z=c+1;f.push(T,c,x,x,c,z)}W+=5*5}}const u=new tt;return u.setAttribute("position",new Pe(d,3)),u.setAttribute("uv",new Pe(m,2)),u.setIndex(f),u}function je(e,s=.52,l=1){const n=e.attributes.position;e.computeBoundingBox();const d=e.boundingBox.min.y,m=Math.max(d+1e-4,e.boundingBox.max.y),f=new Float32Array(n.count*3);for(let v=0;v<n.count;v++){const w=(n.getY(v)-d)/(m-d),W=s+(l-s)*Math.pow(Math.max(0,Math.min(1,w)),.7);f[v*3]=W,f[v*3+1]=W,f[v*3+2]=W}return e.setAttribute("color",new vo(f,3)),e}const Ao=[new Q("#e8e6de"),new Q("#dbd8ce"),new Q("#cfd2cc"),new Q("#e2ddd1"),new Q("#c8cbc5"),new Q("#d6d1c6"),new Q("#e4e2da"),new Q("#d1d3cd"),new Q("#cac7bd")];let Et=null;function Us(){if(Et)return Et;const e=document.createElement("canvas");e.width=128,e.height=128;const s=e.getContext("2d"),l=s.createRadialGradient(64,64,16,64,64,62);l.addColorStop(0,"rgba(28, 34, 32, 0.54)"),l.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),l.addColorStop(1,"rgba(28, 34, 32, 0.0)"),s.fillStyle=l,s.fillRect(0,0,128,128);const n=new ho(e);return n.colorSpace=Te,Et=new Ho({map:n,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Et}function Ve({gltfScene:e,placements:s,cacheKey:l,waterDamp:n=.24,brightness:d=1.12,sinkOffset:m=.05,addFoundationPlinth:f=!1,addContactShadow:v=!1,plinthMat:w=null,bluestoneMap:W=null,floorBlendMaxY:u=-1,overrideMaterial:b=null}){const g=A.useMemo(()=>{const r=mo(e);if(!r||!s.length)return null;r.geometry.boundingBox||r.geometry.computeBoundingBox(),r.geometry.boundingSphere||r.geometry.computeBoundingSphere();const h=r.geometry.boundingBox,P=h?h.min.y:0,i=h?h.max.x-h.min.x:10,S=h?h.max.y-h.min.y:8,p=h?h.max.z-h.min.z:10,T=r.geometry.boundingSphere?r.geometry.boundingSphere.radius:Math.hypot(i,S,p)*.5,x=qt(b||r.material,{fogStart:66,fogEnd:305,waterDamp:n,brightness:d,bluestoneMap:W,floorBlendMaxY:u,cacheKey:l}),c=Array.from({length:12},(t,M)=>({list:[],reflect:M<2}));for(let t=0;t<s.length;t++){const M=s[t],U=(M.side!==void 0?M.side>0:M.x>=0)?1:0,V=M.z>=10?0:M.z>=-50?2:4,J=M.tier!==void 0&&M.tier>=2?6:0;c[J+V+U].list.push({p:M,origIdx:t})}const z=[],L=[x],_=v?new go(1,1):null;_&&(_.rotateX(-Math.PI*.5),L.push(_));const F=f&&w?new Qe(1,1,1):null;F&&L.push(F);const C=new ft;for(let t=0;t<c.length;t++){const M=c[t];if(!M.list.length)continue;const U=new Ke(r.geometry,x,M.list.length);U.castShadow=!1,U.receiveShadow=!1,M.reflect&&U.layers.enable(1);const V=_?new Ke(_,Us(),M.list.length):null;V&&(V.castShadow=!1,V.receiveShadow=!1,V.renderOrder=2);const J=F?new Ke(F,w,M.list.length):null;J&&(J.castShadow=!1,J.receiveShadow=!1,M.reflect&&J.layers.enable(1));let D=1/0,ee=-1/0,te=1/0,oe=-1/0,Ce=1/0,re=-1/0,ye=1;for(let B=0;B<M.list.length;B++){const{p:I,origIdx:Me}=M.list[B],he=I.y!==void 0?I.y:K,de=he-P*I.sy-m;C.position.set(I.x,de,I.z),C.rotation.set(0,I.rotY,0),C.scale.set(I.sx,I.sy,I.sz),C.updateMatrix(),U.setMatrixAt(B,C.matrix),U.setColorAt(B,Ao[Me%Ao.length]);const st=Math.max(I.sx,I.sy,I.sz);if(st>ye&&(ye=st),I.x<D&&(D=I.x),I.x>ee&&(ee=I.x),de<te&&(te=de),de+S*I.sy>oe&&(oe=de+S*I.sy),I.z<Ce&&(Ce=I.z),I.z>re&&(re=I.z),V){const fe=Math.max(K,he);C.position.set(I.x,fe+.014,I.z),C.rotation.set(0,I.rotY,0),C.scale.set(i*I.sx*1.16,1,p*I.sz*1.16),C.updateMatrix(),V.setMatrixAt(B,C.matrix)}J&&(C.position.set(I.x,he-.725+.03,I.z),C.rotation.set(0,I.rotY,0),C.scale.set(i*I.sx*1.05,1.45,p*I.sz*1.05),C.updateMatrix(),J.setMatrixAt(B,C.matrix))}U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0);const be=.5*(D+ee),we=.5*(te+oe),ie=.5*(Ce+re),Fe=Math.hypot(ee-be,oe-we,re-ie)+T*ye+2;U.boundingSphere=new us(new pe(be,we,ie),Fe),U.frustumCulled=!0,J&&(J.instanceMatrix.needsUpdate=!0,J.boundingSphere=U.boundingSphere.clone(),J.frustumCulled=!0,z.push(J),L.push(J)),V&&(V.instanceMatrix.needsUpdate=!0,V.boundingSphere=U.boundingSphere.clone(),V.frustumCulled=!0,z.push(V),L.push(V)),z.push(U),L.push(U)}return{meshes:z,disposables:L}},[e,s,l,n,d,m,f,v,w,W,u,b]);return A.useEffect(()=>()=>{g&&g.disposables.forEach(r=>r.dispose())},[g]),g?o.jsx(o.Fragment,{children:g.meshes.map((r,h)=>o.jsx("primitive",{object:r},h))}):null}function Os({propsData:e,stoneMat:s,clayMat:l,wallMat:n,tileMat:d,timberMat:m,glowMat:f}){const v=A.useMemo(()=>{const w=[],W=[],u=new ft,b=(x,c,z,L={})=>{if(!z||!z.length)return x.dispose(),null;if(!L.skipSeed){const F=new Float32Array(z.length);for(let C=0;C<z.length;C++)F[C]=C*.381966%1;x.setAttribute("aInstanceSeed",new jt(F,1))}const _=new Ke(x,c,z.length);_.frustumCulled=!1,L.reflect&&_.layers.enable(1);for(let F=0;F<z.length;F++){const C=z[F];u.position.set(C.x,C.y,C.z),u.rotation.set(0,C.rotY||0,0);const t=C.scale||1;u.scale.set(C.sx||t,C.sy||t,C.sz||t),u.updateMatrix(),_.setMatrixAt(F,u.matrix),L.colors&&L.colors.length&&_.setColorAt(F,L.colors[F%L.colors.length])}return _.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),w.push(x,_),W.push(_),_},g=je(new Xe(.11,.14,.74,8),.55,1);g.translate(0,.35,0),b(g,s,e.bollards);const r=je(new Qe(1.65,.13,.44),.75,1);r.translate(0,.44,0),b(r,s,e.benches);const h=je(new Qe(1.18,.38,.32),.45,.85);h.translate(0,.19,0),b(h,s,e.benches);const P=[new Ye(0,0),new Ye(.24,0),new Ye(.36,.24),new Ye(.38,.46),new Ye(.31,.62),new Ye(.34,.67),new Ye(.27,.67),new Ye(.25,.56)],i=je(new ds(P,12),.48,.96);b(i,l,e.jars);const S=je(new Xe(.13,.21,1.12,6),.52,.95);S.translate(0,.56,0),b(S,s,e.lanterns);const p=je(new zt(.36,.26,6),.65,1);p.translate(0,1.48,0),b(p,s,e.lanterns);const T=new Xe(.16,.14,.3,6);if(T.translate(0,1.24,0),b(T,f,e.lanterns,{reflect:!0}),e.wells&&e.wells.length){const x=je(new Qe(2.3,.14,2.3),.52,.92);x.translate(0,.07,0),b(x,s,e.wells);const c=je(new Xe(.68,.76,.74,8),.48,.96);c.translate(0,.46,0),b(c,s,e.wells);const z=je(new fs(.6,.1,6,8),.62,1);z.rotateX(Math.PI*.5),z.translate(0,.83,0),b(z,s,e.wells);const L=new ms(.52,8);L.rotateX(-Math.PI*.5),L.translate(0,.76,0);const _=new Se({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});w.push(_),b(L,_,e.wells)}if(e.rockeries&&e.rockeries.length){const x=je(new Yt(1.45,1),.45,.88);x.scale(1.25,.52,1.08),x.translate(0,.48,0),b(x,s,e.rockeries);const c=je(new Yt(.92,1),.56,1);c.scale(.86,1.55,.72),c.rotateY(.45),c.translate(-.18,1.65,.08),b(c,s,e.rockeries);const z=je(new Yt(.72,1),.52,.96);z.scale(.95,1.15,.82),z.rotateZ(-.22),z.translate(.68,1.15,-.24),b(z,s,e.rockeries)}if(e.wallPiers&&e.wallPiers.length&&n&&d){const x=je(new Qe(.56,2.48,.56),.54,1);x.translate(0,1.24,0),b(x,n,e.wallPiers,{reflect:!0});const c=je(new zt(.52,.28,4),.62,1);c.rotateY(Math.PI*.25),c.translate(0,2.6,0),b(c,d,e.wallPiers,{reflect:!0})}if(e.flowerbeds&&e.flowerbeds.length){const x=new Se({color:"#303628",roughness:.96,metalness:0,fog:!0});w.push(x);const c=je(new Qe(2.35,.44,1.22),.52,.96);c.translate(0,.22,0),b(c,s,e.flowerbeds);const z=new Qe(2.05,.46,.92);z.translate(0,.23,0),b(z,x,e.flowerbeds,{skipSeed:!0})}if(e.teaSets&&e.teaSets.length){const x=je(new Xe(.58,.56,.11,12),.72,1);x.translate(0,.72,0),b(x,s,e.teaSets);const c=je(new Xe(.18,.26,.68,8),.45,.88);c.translate(0,.34,0),b(c,s,e.teaSets);const z=[];for(const _ of e.teaSets){const F=.86*(_.scale||1);for(let C=0;C<4;C++){const t=(_.rotY||0)+C*Math.PI*.5+.35;z.push({x:_.x+Math.cos(t)*F,y:_.y,z:_.z+Math.sin(t)*F,scale:_.scale||1})}}const L=je(new Xe(.21,.19,.42,10),.55,.96);L.translate(0,.21,0),b(L,s,z)}if(e.canopies&&e.canopies.length&&m){const x=[];for(const F of e.canopies){const C=F.scale||1,t=Math.cos(F.rotY||0),M=Math.sin(F.rotY||0);for(const[U,V]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])x.push({x:F.x+(U*t+V*M)*C,y:F.y,z:F.z+(-U*M+V*t)*C,scale:C})}const c=je(new Xe(.048,.058,2.38,6),.48,.92);c.translate(0,1.19,0),b(c,m,x);const z=new Se({color:"#ffffff",roughness:.9,metalness:0,side:_e,fog:!0});w.push(z);const L=[new Q("#d0c9b6"),new Q("#526675"),new Q("#c5beaa"),new Q("#6b6254")],_=new zt(2.15,.52,4);_.rotateY(Math.PI*.25),_.scale(1.12,1,.96),_.translate(0,2.52,0),b(_,z,e.canopies,{skipSeed:!0,colors:L,reflect:!0})}if(e.planters&&e.planters.length){const x=je(new Xe(.32,.22,.42,10),.48,.95);x.translate(0,.21,0),b(x,l,e.planters);const c=new Se({color:"#4e7037",roughness:.92,metalness:0,fog:!0});w.push(c);const z=new Yt(.34,1);z.scale(1.05,.85,1.05),z.translate(0,.58,0),b(z,c,e.planters,{skipSeed:!0,colors:[new Q("#567a3d"),new Q("#456531"),new Q("#648646")]})}if(e.crates&&e.crates.length&&m){const x=je(new Qe(.76,.52,.56),.46,.92);x.translate(0,.26,0),b(x,m,e.crates)}return{meshes:W,disposables:w}},[e,s,l,n,d,m,f]);return A.useEffect(()=>()=>{v.disposables.forEach(w=>w.dispose())},[v]),o.jsx(o.Fragment,{children:v.meshes.map((w,W)=>o.jsx("primitive",{object:w},W))})}function Nt({placements:e,material:s,width:l,height:n,crossCount:d=2,reflect:m=!1,addCanopyCap:f=!1}){const v=A.useMemo(()=>{if(!e.length)return null;const w=Ns(l,n,d,f),W=new Float32Array(e.length);for(let g=0;g<e.length;g++)W[g]=e[g].seed??g*.6180339%1;w.setAttribute("aInstanceSeed",new jt(W,1));const u=new Ke(w,s,e.length);u.frustumCulled=!1,u.castShadow=!1,u.receiveShadow=!1,m&&u.layers.enable(1);const b=new ft;for(let g=0;g<e.length;g++){const r=e[g];b.position.set(r.x,r.y,r.z),b.rotation.set(r.tiltX||0,r.rotY,r.tiltZ||0),b.scale.set(r.sx,r.sy,r.sz),b.updateMatrix(),u.setMatrixAt(g,b.matrix)}return u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),{mesh:u,geo:w}},[e,s,l,n,d,f]);return A.useEffect(()=>()=>{v&&(v.mesh.dispose(),v.geo.dispose())},[v]),v?o.jsx("primitive",{object:v.mesh}):null}function Vs({gltfScene:e,placements:s,albedoMap:l,normalMap:n}){const d=A.useMemo(()=>{if(!s||!s.length||!e)return null;const m=[];if(e.traverse(g=>{g.isMesh&&g.geometry&&m.push(g.geometry)}),!m.length)return null;const f=new Se({color:"#a8a497",map:l,normalMap:n,normalScale:new Ye(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),v=m.map(()=>[]);for(let g=0;g<s.length;g++){const r=s[g];v[(r.variant||0)%m.length].push(r)}const w=[],W=[f],u=new ft,b=[new Q("#b4b0a2"),new Q("#9e9b8f"),new Q("#aca696"),new Q("#919288")];for(let g=0;g<v.length;g++){const r=v[g];if(!r.length)continue;const h=new Ke(m[g],f,r.length);h.castShadow=!1,h.receiveShadow=!1,h.frustumCulled=!1,h.layers.enable(1);for(let P=0;P<r.length;P++){const i=r[P];u.position.set(i.x,i.y,i.z),u.rotation.set(i.rx||0,i.rotY||0,i.rz||0),u.scale.set(i.sx,i.sy,i.sz),u.updateMatrix(),h.setMatrixAt(P,u.matrix),h.setColorAt(P,b[(P+g)%b.length])}h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),w.push(h),W.push(h)}return{meshes:w,disposables:W}},[e,s,l,n]);return A.useEffect(()=>()=>{d&&d.disposables.forEach(m=>m.dispose())},[d]),d?o.jsx(o.Fragment,{children:d.meshes.map((m,f)=>o.jsx("primitive",{object:m},f))}):null}function Zs({placements:e}){const s=A.useMemo(()=>{if(!e||!e.length)return null;const l=new Xe(.028,.044,1,5);l.translate(0,.5,0);const n=new Se({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),d=new Ke(l,n,e.length);d.castShadow=!1,d.receiveShadow=!1,d.frustumCulled=!1,d.layers.enable(1);const m=new ft,f=[new Q("#698842"),new Q("#567437"),new Q("#79964e"),new Q("#4f6c35")];for(let v=0;v<e.length;v++){const w=e[v];m.position.set(w.x,w.y,w.z),m.rotation.set(w.tiltX||0,w.rotY||0,w.tiltZ||0),m.scale.set(w.thick||1,w.h,w.thick||1),m.updateMatrix(),d.setMatrixAt(v,m.matrix),d.setColorAt(v,f[v%f.length])}return d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),{mesh:d,geo:l,mat:n}},[e]);return A.useEffect(()=>()=>{s&&(s.mesh.dispose(),s.geo.dispose(),s.mat.dispose())},[s]),s?o.jsx("primitive",{object:s.mesh}):null}function Xs({posts:e,spans:s,stoneMat:l}){const n=A.useMemo(()=>{if((!e||!e.length)&&(!s||!s.length))return null;const d=[],m=[],f=new ft;if(e.length){const v=new Qe(.18,.78,.18);v.translate(0,.39,0);const w=new Ke(v,l,e.length);w.castShadow=!1,w.receiveShadow=!1,w.frustumCulled=!1,w.layers.enable(1);for(let W=0;W<e.length;W++){const u=e[W];f.position.set(u.x,u.y,u.z),f.rotation.set(0,u.rotY,0),f.scale.set(1,1,1),f.updateMatrix(),w.setMatrixAt(W,f.matrix)}w.instanceMatrix.needsUpdate=!0,d.push(w),m.push(v,w)}if(s.length){const v=new Qe(.14,.13,1),w=new Qe(.22,.16,1),W=new Ke(v,l,s.length),u=new Ke(w,l,s.length);W.castShadow=!1,W.receiveShadow=!1,W.frustumCulled=!1,W.layers.enable(1),u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.layers.enable(1);for(let b=0;b<s.length;b++){const g=s[b];f.position.set(g.x,g.y+.64,g.z),f.rotation.set(0,g.rotY,0),f.scale.set(1,1,g.len),f.updateMatrix(),W.setMatrixAt(b,f.matrix),f.position.set(g.x,g.y+.08,g.z),f.rotation.set(0,g.rotY,0),f.scale.set(1,1,g.len),f.updateMatrix(),u.setMatrixAt(b,f.matrix)}W.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,d.push(W,u),m.push(v,w,W,u)}return{meshes:d,disposables:m}},[e,s,l]);return A.useEffect(()=>()=>{n&&n.disposables.forEach(d=>d.dispose())},[n]),n?o.jsx(o.Fragment,{children:n.meshes.map((d,m)=>o.jsx("primitive",{object:d},m))}):null}function Js({boatMesh:e,count:s=3}){const l=A.useRef(null),n=e?e.minY:0,d=A.useMemo(()=>{const g=(i,S)=>{const p=ce(i),T=Math.exp(-Math.pow((i-15)/6.2,2)),x=Math.exp(-Math.pow((i+14.5)/6.2,2)),c=Math.max(T,x),z=S*1.95*(1-c);return new pe(p+z,0,i)},r=[];for(let i=66;i>=-24;i-=6)r.push(g(i,1));const h=ce(-30);r.push(new pe(h+2.6,0,-28.6)),r.push(new pe(h+2.1,0,-32.2)),r.push(new pe(h+0,0,-33.4)),r.push(new pe(h-2.1,0,-32.2)),r.push(new pe(h-2.6,0,-28.6));for(let i=-24;i<=66;i+=6)r.push(g(i,-1));const P=ce(71);return r.push(new pe(P-2.5,0,69.8)),r.push(new pe(P-2,0,73.4)),r.push(new pe(P+0,0,74.6)),r.push(new pe(P+2,0,73.4)),r.push(new pe(P+2.5,0,69.8)),new fo(r,!0,"centripetal",.5)},[]),m=A.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,s),[s]),f=A.useRef(null);(!f.current||f.current.length!==m.length)&&(f.current=m.map(g=>g.phase%1));const v=A.useMemo(()=>{if(!e||!m.length)return null;const g=new Ke(e.geometry,e.material,m.length);return g.frustumCulled=!1,g.layers.enable(1),g},[e,m]),w=A.useMemo(()=>{if(!e||!m.length)return null;const g=new Xe(.085,.075,.19,6),r=new zt(.11,.07,6),h=new Se({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),P=new Se({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),i=new Bo({map:Lo(),color:"#ffae4e",transparent:!0,opacity:.74,blending:Do,depthWrite:!1,fog:!0});return{groups:m.map(()=>{const p=new ps,T=new Wo(g,h);T.layers.enable(1),T.raycast=()=>null;const x=new Wo(r,P);x.position.y=.125,x.layers.enable(1),x.raycast=()=>null;const c=new hs(i);return c.scale.set(1.12,1.12,1),c.layers.enable(1),c.raycast=()=>null,p.add(T,x,c),p}),disposables:[g,r,h,P,i]}},[e,m]);A.useEffect(()=>(l.current=v,()=>{v&&v.dispose()}),[v]),A.useEffect(()=>()=>{w&&w.disposables.forEach(g=>g.dispose())},[w]);const W=A.useMemo(()=>new ft,[]),u=A.useMemo(()=>[new pe,new pe,new pe],[]),b=A.useMemo(()=>[new pe,new pe,new pe],[]);return St((g,r)=>{if(!l.current||!m.length)return;const h=Math.min(r,.05),P=g.clock.elapsedTime,i=.0036,S=f.current,p=m.length;for(let x=0;x<p;x++)d.getPointAt(S[x],u[x]),d.getTangentAt(S[x],b[x]);const T=x=>x>8.5&&x<21.5?1:x>-21&&x<-8?2:0;for(let x=0;x<p;x++){const c=u[x].z,z=b[x].z;let L=1;if(T(c)===0){const F=c>=21.5&&c<25.5&&z<0||c<=8.5&&c>4.5&&z>0,C=c>=-8&&c<-4&&z<0||c<=-21&&c>-25&&z>0;for(let t=0;t<p;t++){if(x===t)continue;const M=T(u[t].z);if(F&&M===1||C&&M===2){L=.04;break}}}S[x]=(S[x]+h*i*L)%1,d.getPointAt(S[x],u[x]),d.getTangentAt(S[x],b[x])}for(let x=0;x<p;x++)for(let c=x+1;c<p;c++){const z=u[x].z-u[c].z,L=u[x].x-u[c].x;if(Math.abs(z)<6.4&&Math.abs(L)<2.65){const _=(2.65-Math.abs(L))*.52*(L>=0?1:-1);u[x].x+=_,u[c].x-=_}}for(let x=0;x<p;x++){const c=m[x],z=u[x],L=b[x],_=Math.hypot(L.x,L.z)||1,F=L.x/_,C=L.z/_,t=Math.atan2(-L.z,L.x),M=-n*c.scale+.02+Math.sin(P*1.25+c.swayPh)*.018;W.position.set(z.x,M,z.z),W.rotation.set(Math.sin(P*.95+c.swayPh)*.012,t,Math.cos(P*.85+c.swayPh)*.015),W.scale.set(c.scale,c.scale,c.scale),W.updateMatrix(),l.current.setMatrixAt(x,W.matrix),gt[x]&&(gt[x].x=z.x,gt[x].z=z.z,gt[x].dirX=F,gt[x].dirZ=C,gt[x].active=!0),w&&w.groups[x]&&w.groups[x].position.set(z.x+F*1.92*c.scale,M+1.18*c.scale,z.z+C*1.92*c.scale)}l.current.instanceMatrix.needsUpdate=!0}),v?o.jsxs(o.Fragment,{children:[o.jsx("primitive",{object:v}),w&&w.groups.map((g,r)=>o.jsx("primitive",{object:g},r))]}):null}function Io(e=!1,s=!1){const l=Wt({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return A.useMemo(()=>(Object.values(l).forEach(n=>{n.wrapS=Ee,n.wrapT=Ee,n.anisotropy=4,n.colorSpace=Te,n.needsUpdate=!0}),{Mat_Plaster:ct({map:l.plaster,baseColor:s?"#d4cfc2":"#d8d4c8",uvScale:s?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:e,worldTriplanar:s,side:_e}),Mat_RoofTile:ct({map:l.roof,baseColor:"#d8d5cc",uvScale:s?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:e,worldTriplanar:s,side:_e}),Mat_Timber:ct({map:l.timber,baseColor:"#c8ae94",uvScale:s?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:e,worldTriplanar:s,side:_e}),Mat_Bluestone:ct({map:l.bluestone,baseColor:s?"#9e9d95":"#c4c2b8",uvScale:s?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:e,worldTriplanar:s,side:_e}),Mat_ClayJar:ct({map:l.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:e,side:_e}),Mat_Lattice:ct({map:l.lattice,baseColor:s?"#86705c":"#b8a088",uvScale:s?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:e,worldTriplanar:s,side:_e})}),[l,e,s])}function Ks({quality:e}){const s=We("assets/models/hy-house-waterfront.glb",He),l=We("assets/models/hy-house-corner-L.glb",He),n=We("assets/models/hy-house-courtyard.glb",He),d=We("assets/models/hy-library-tower.glb",He),m=We("assets/models/hy-corridor-pavilion.glb",He),f=We("assets/models/hy-paifang-pavilion.glb",He),v=We("assets/models/hy-wupeng-boat.glb",He),w=We("assets/models/hy-zz-rowhouse.glb",He),W=We("assets/models/hy-zz-skywell.glb",He),u=We("assets/models/hy-zz-gable.glb",He),b=We("assets/models/hy-zz-shop.glb",He),g=We("assets/models/hy-old-cottage.glb",He),r=We("assets/models/hy-old-twojin.glb",He),h=We("assets/models/hy-annex-cottage.glb",He),P=We("assets/models/hy-annex-leanto.glb",He),i=We("assets/models/hy-old-wall.glb",He),S=We("assets/models/suzhou-scenic-rocks.glb",He),p=A.useMemo(()=>{const t=mo(g.scene);return t?t.material:null},[g.scene]),T=Io(!0,!1),x=A.useMemo(()=>new Se({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),c=A.useMemo(()=>{const t=mo(v.scene);if(!t)return null;t.geometry.boundingBox||t.geometry.computeBoundingBox();const M=t.geometry.boundingBox?t.geometry.boundingBox.min.y:0;return{geometry:t.geometry,minY:M,material:qt(t.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[v.scene]);A.useEffect(()=>()=>{c&&c.material.dispose()},[c]);const z=Wt({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),L=A.useMemo(()=>([z.plinthMap,z.plinthNorm].forEach(t=>{t.wrapS=Ee,t.wrapT=Ee,t.repeat.set(3,1),t.needsUpdate=!0}),z.plinthMap.colorSpace=Te,new Se({color:"#c2bcb0",map:z.plinthMap,normalMap:z.plinthNorm,normalScale:new Ye(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[z.plinthMap,z.plinthNorm]),_=A.useMemo(()=>([z.pine,z.bamboo,z.willow,z.woodland].forEach(t=>{t.colorSpace=Te,t.anisotropy=4,t.needsUpdate=!0}),{pine:vt({map:z.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:vt({map:z.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:vt({map:z.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:vt({map:z.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:vt({map:z.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[z]);St(t=>{const M=t.clock.elapsedTime;_.pine.uniforms.uTime.value=M,_.bamboo.uniforms.uTime.value=M,_.willow.uniforms.uTime.value=M,_.woodland.uniforms.uTime.value=M,_.shrub.uniforms.uTime.value=M});const F=e==="low",C=A.useMemo(()=>{const t=Es(20261220),M={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},U={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},V={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},J={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},D=(a,y)=>y>0&&(a>43.2||Math.abs(a-26.5)<4.4)||y<0&&(Math.abs(a-43.5)<4.4||Math.abs(a-1.5)<5)||Math.abs(a-15)<3.4||Math.abs(a+14.5)<3.6||a<-128,ee={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},te=(a,y,j=0)=>{const k=ee[String(y)]||[];for(let R=0;R<k.length;R++)if(Math.abs(a-k[R])<.8+Math.min(.45,j*.06))return!0;return!1},oe=[],Ce=[],re=(a,y,j,k,R)=>{const G=Math.cos(j),Y=Math.sin(j);return{x:a,z:y,ux:G,uz:-Y,vx:Y,vz:G,hx:k,hz:R}},ye=(a,y,j=.25)=>{const k=y.x-a.x,R=y.z-a.z,G=a.hx+j*.5,Y=a.hz+j*.5,N=y.hx+j*.5,E=y.hz+j*.5,O=[[a.ux,a.uz],[a.vx,a.vz],[y.ux,y.uz],[y.vx,y.vz]];for(let X=0;X<4;X++){const q=O[X][0],Z=O[X][1],$=Math.abs(k*q+R*Z),ae=G*Math.abs(a.ux*q+a.uz*Z)+Y*Math.abs(a.vx*q+a.vz*Z),se=N*Math.abs(y.ux*q+y.uz*Z)+E*Math.abs(y.vx*q+y.vz*Z);if($>ae+se)return!1}return!0},be=(a,y,j=1.4,k=50)=>{for(const R of[-1,1])for(const G of[-1,1]){const Y=a.x+R*a.hx*a.ux+G*a.hz*a.vx,N=a.z+R*a.hx*a.uz+G*a.hz*a.vz,E=ce(N),O=ke(N),X=(Y-E)*y-O;if(X<j||X>k||N<-126||N>64||ut(Y,N,1.1))return!1}return!0},we=(a,y=.25)=>{for(let j=0;j<oe.length;j++)if(ye(a,oe[j],y))return!1;return!0},ie=(a,y,j,k,R,G=0)=>{const Y=le(a,y,j);oe.push(re(Y.x,Y.z,Y.rotY+G,k,R))},Fe=le(48,1,4.15);oe.push(re(Fe.x,Fe.z,-.22,4.85,3.05));const B=le(54.2,1,4.2);oe.push(re(B.x,B.z,-.18,5.2,3.6)),ie(43.5,-1,2.55,3.7,3.5),ie(26.5,1,2.45,4.1,3.3),ie(1.5,-1,2.15,4.9,2.5),ie(15,-1,2,2.5,2.4),ie(15,1,2,2.5,2.4),ie(-14.5,-1,2.2,3,2.4),ie(-14.5,1,2.2,3,2.4);for(const a of Re){const y=ce(a.z),j=ke(a.z),k=18,R=a.length/k;for(let G=0;G<k;G++){const Y=G*R,N=(G+1)*R,E=.5*(Y+N),O=y+a.side*(j+E),X=Ze(a,Y),q=Ze(a,N),Z=Ze(a,E),$=dt(a,E);if($<.15)continue;const ae=a.side*R,se=q-X,me=-Math.atan2(se,ae);oe.push(re(O,Z,me,Math.hypot(ae,se)*.55+.75,$+1.35))}}for(const a of Je){const j=(a.endD-a.startD)/14;for(let k=0;k<14;k++){const R=a.startD+k*j,G=a.startD+(k+1)*j,Y=.5*(R+G),N=to(a,R),E=to(a,G),O=to(a,Y);if(O.hw<.15)continue;const X=E.x-N.x,q=E.z-N.z,Z=-Math.atan2(q,X);oe.push(re(O.x,O.z,Z,Math.hypot(X,q)*.56+.75,O.hw+1.4))}}ie(-6.8,-1,4.4,4.4,4.4),ie(-26.2,1,4.4,4.4,4.4),ie(-52.5,-1,4.2,4,4.2);const I=(a,y,j,k,R=1,G=0,Y=!1,N=null,E=1,O=1,X=1,q=1)=>{const Z=le(y,j,k),$=Z.rotY+G,ae=R*X,se=R*q,me={x:Z.x,y:N!==null?N:K,z:Z.z,rotY:$,sx:ae,sy:R*E,sz:se,side:j,tier:O,seed:t()};M[a].push(me);const Le=V[a]||{hx:4.8,hz:4.8};oe.push(re(Z.x,Z.z,$,Le.hx*ae,Le.hz*se)),a==="zzSkywell"&&Ce.push({x:Z.x,z:Z.z,rotY:$,side:j,scale:R});const Ue=`${j}_${O}`;U[Ue]&&U[Ue].push({z:y,halfSpan:(J[a]||5)*ae,offsetOut:k,y:K,bucket:a})},Me=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const a of Me){if(D(a.z,a.side))continue;const y=V[a.type];let j=!1;for(const k of[1,.92,.86]){const R=a.sc*k,G=a.type==="waterfront"?3.55*R:1.55+y.hz*R;for(const Y of[0,-.8,.8,-1.6,1.6]){const N=a.z+Y,E=le(N,a.side,G),O=re(E.x,E.z,E.rotY,y.hx*R,y.hz*R);if(we(O,.06)){I(a.type,N,a.side,G,R,(t()-.5)*.02,!1,a.type==="waterfront"?.02:K,a.type==="oldCottage"?.96+t()*.06:a.type==="zzShop"?.82+t()*.14:a.type==="waterfront"?.88+t()*.12:.92+t()*.14,1),j=!0;break}}if(j)break}}const he=({z:a,side:y,offsetOut:j,bucket:k,scale:R,syMul:G,orientMode:Y=0,tier:N=2,gap:E=.04,respectAlleys:O=!0,sxMul:X=1,szMul:q=1,wavefrontMinD:Z=null})=>{const $=V[k];if(!$)return!1;const ae=R*X,se=R*q,me=Y===1?Math.PI*.5:Y===2?-Math.PI*.5:Y===3?Math.PI:0,Le=(t()-.5)*.014,Ue=Y===1||Y===2?$.hz*se:$.hx*ae;if(O){const ve=ee[String(y)]||[];for(let Ie=0;Ie<ve.length;Ie++)if(Math.abs(a-ve[Ie])<Ue+.9)return!1}const ze=F?33:52,Ae=ve=>{const Ie=le(a,y,ve),ge=Ie.rotY+me+Le,ue=re(Ie.x,Ie.z,ge,$.hx*ae,$.hz*se);return!be(ue,y,1.35,ze)||!we(ue,E)?null:{d:ve,rotOff:ge-Ie.rotY}};let ne=Ae(j);if(Z!==null){const ve=Y===1||Y===2?$.hx*ae:$.hz*se,Ie=Math.max(1.5+ve,Z+ve);if(ne)for(let ge=j-.55;ge>=Ie;ge-=.55){const ue=Ae(ge);if(!ue)break;ne=ue}else for(let ge=j+.65;ge<=j+5.5;ge+=.65){const ue=Ae(ge);if(ue){ne=ue;break}}}return ne?(I(k,a,y,ne.d,R,ne.rotOff,!1,K,G,N,X,q),!0):!1},de=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const a of de)F&&a.z<-35||he({z:a.z,side:a.side,offsetOut:a.off,bucket:"library",scale:a.sc,syMul:a.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const st=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const a of st)he({z:a.z,side:a.side,offsetOut:a.d,bucket:a.bucket,scale:a.sc,syMul:a.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:a.minD});const fe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],et=(a,y,j,k,R,G,Y,N=!1,E=9.4)=>{let O=R,X=Y,q=0,Z=2+Math.floor(t()*3);const $=ee[String(a)]||[];for(;O>G;){let ae=!1;for(let ne=0;ne<$.length;ne++){const ve=$[ne];if(O<=ve+.95&&O>=ve-.95){O=ve-1,q=0,ae=!0;break}}if(ae)continue;let se=G;for(let ne=0;ne<$.length;ne++){const ve=$[ne];ve+.92<O&&ve+.92>se&&(se=ve+.92)}const me=O-se;if(me<4.4){O=se-1.85,q=0;continue}const Le=q>=Z,Ue=Le?.65+t()*.3:.04;let ze;if(N){ze=me>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:me>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const ne=X%ze.length;ze=[...ze.slice(ne),...ze.slice(0,ne)]}else{const ne=fe[X%fe.length];ze=me<7.2?["oldTwoJin","zzGable"]:me<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[ne,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}X++;let Ae=0;for(let ne=0;ne<ze.length&&Ae===0;ne++){const ve=ze[ne],Ie=(t()-.5)*.8;if(ve==="paired_cottage_row"||ve==="paired_shop_cottage"||ve==="paired_cottage_corner"){const ge=ve==="paired_shop_cottage"?"zzShop":"oldCottage",ue=ve==="paired_cottage_row"?"zzRowhouse":ve==="paired_cottage_corner"?"cornerL":"oldCottage",xe=ge==="oldCottage"?.9+t()*.08:.86+t()*.08,Oe=ue==="zzRowhouse"?.86+t()*.08:.88+t()*.08,De=V[ge],$e=V[ue],at=Math.max(De.hx*xe,$e.hx*Oe)*2;if(at>me+.15)continue;const pt=O-at*.5,Ht=y+De.hz*xe+Ie,Qt=Ht+De.hz*xe+.65+$e.hz*Oe;if(Qt+$e.hz*Oe>j+2)continue;const ts=he({z:pt,side:a,offsetOut:Ht,bucket:ge,scale:xe,syMul:ge==="oldCottage"?.95+t()*.08:.8+t()*.12,orientMode:0,tier:k,gap:.06,respectAlleys:!1,wavefrontMinD:E}),os=he({z:pt+(t()-.5)*.7,side:a,offsetOut:Qt,bucket:ue,scale:Oe,syMul:ue==="oldCottage"||ue==="cornerL"?.96+t()*.08:.98+t()*.14,orientMode:0,tier:k,gap:.06,respectAlleys:!1,wavefrontMinD:E});(ts||os)&&(Ae=at+Ue)}else{const ge=ve==="oldCottage_single"?"oldCottage":ve==="zzShop_single"?"zzShop":ve==="cornerL_single"?"cornerL":ve,ue=V[ge],xe=ge==="zzSkywell"||ge==="courtyard"?.88+t()*.08:ge==="oldTwoJin"||ge==="zzGable"?.9+t()*.1:.86+t()*.1;let Oe=1;const De=ue.hx*xe*2;(ge==="zzRowhouse"||ge==="zzShop"||ge==="zzGable")&&me-De>.2&&me-De<De*.14&&(Oe=Math.min(1.13,me/De));const $e=De*Oe;if($e>me+.15)continue;const at=O-$e*.5,pt=y+ue.hz*xe+Ie;if(pt+ue.hz*xe>j+2.2)continue;const Ht=ge==="oldCottage"||ge==="oldTwoJin"||ge==="cornerL"?.94+t()*.1:ge==="zzSkywell"||ge==="courtyard"?.9+t()*.12:.8+t()*.24;he({z:at,side:a,offsetOut:pt,bucket:ge,scale:xe,syMul:Ht,orientMode:0,tier:k,gap:.06,respectAlleys:!1,sxMul:Oe,szMul:1,wavefrontMinD:E})&&(Ae=$e+Ue)}}Ae>0?(O-=Ae,Le?(q=0,Z=2+Math.floor(t()*3)):q++):O-=2.2}},wt=F?-86:-122;for(const a of[-1,1])et(a,10.6,26.5,2,a>0?58:56,wt,a>0?0:4,!1,9.2),F||(et(a,26.8,42.5,3,61,wt,a>0?5:1,!1,12),et(a,42,51.5,3,61,wt,a>0?2:0,!0,24));if(!F){const a=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const y of[-1,1])for(let j=56;j>=wt;j-=2.5)for(let k=10.5;k<=47;k+=3.2){const G=(Math.floor((j+300)/7+k)%a.length+a.length)%a.length;let Y=!1;for(let N=0;N<a.length&&!Y;N++){const E=a[(G+N)%a.length],O=E==="oldCottage"||E==="oldTwoJin"?.86+t()*.08:.84+t()*.08,X=E==="oldCottage"||E==="oldTwoJin"?.94+t()*.08:.82+t()*.16,q=E==="cornerL"||E==="oldCottage"?[0,3,1,2]:[0,3];for(let Z=0;Z<q.length&&!Y;Z++)Y=he({z:j,side:y,offsetOut:k,bucket:E,scale:O,syMul:X,orientMode:q[Z],tier:k<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:k<18?9.2:12})}}}(()=>{const y=F?31:49,j=F?-84:-119,k=56,R=y-4+1,G=k-j+1,Y=(E,O,X,q=.24)=>{const Z=E-X.x,$=O-X.z,ae=Math.abs(Z*X.ux+$*X.uz),se=Math.abs(Z*X.vx+$*X.vz);return ae<=X.hx+q&&se<=X.hz+q};let N=0;for(const E of[-1,1]){const O=ee[String(E)]||[],X=new Uint8Array(R*G);for(let q=0;q<G;q++){const Z=j+q;let $=!1;for(let se=0;se<O.length;se++)if(Math.abs(Z-O[se])<1.05){$=!0;break}const ae=Math.abs(Z-15)<7||Math.abs(Z+14.5)<7;for(let se=0;se<R;se++){const me=4+se,Le=q*R+se;if($||ae&&me<9.5){X[Le]=1;continue}if(E>0&&Z>42&&me<11){X[Le]=1;continue}if(E<0&&Z>38&&Z<49&&me<8){X[Le]=1;continue}const Ue=le(Z,E,me);for(let ze=0;ze<oe.length;ze++)if(Y(Ue.x,Ue.z,oe[ze],.28)){X[Le]=1;break}}}for(let q=0;q<G;q++)for(let Z=0;Z<R;Z++){if(X[q*R+Z])continue;let $=0;for(;$<8&&q+$<G&&!X[(q+$)*R+Z];)$++;if($<3)continue;let ae=1;for(;ae<8&&Z+ae<R;){let ue=!0;for(let xe=0;xe<$;xe++)if(X[(q+xe)*R+(Z+ae)]){ue=!1;break}if(!ue)break;ae++}let se=0;for(;se<8&&Z+se<R&&!X[q*R+(Z+se)];)se++;let me=1;for(;me<8&&q+me<G;){let ue=!0;for(let xe=0;xe<se;xe++)if(X[(q+me)*R+(Z+xe)]){ue=!1;break}if(!ue)break;me++}if(me*se>$*ae&&me>=3&&se>=3&&($=me,ae=se),$<3||ae<3)continue;for(let ue=0;ue<$;ue++)for(let xe=0;xe<ae;xe++)X[(q+ue)*R+(Z+xe)]=1;const Le=j+q+($-1)*.5,Ue=4+Z+(ae-1)*.5,ze=$,Ae=ae,ne=le(Le,E,Ue),ve=re(ne.x,ne.z,ne.rotY,ze*.48,Ae*.48);if(!we(ve,.04))continue;oe.push(ve),N++;const Ie=Ue<8.8;if(Ie&&ze>=3.2&&Ae>=3.2||ze>=4&&Ae>=4&&N%10<4){const xe=le(Le,E,Ue-Ae*.42);M.walls.push({x:xe.x,y:K,z:xe.z,rotY:xe.rotY,len:ze*.86,height:2.25});const Oe=le(Le+ze*.42,E,Ue);M.walls.push({x:Oe.x,y:K,z:Oe.z,rotY:Oe.rotY+Math.PI*.5,len:Ae*.82,height:2.25});const De=Math.min(.84,Math.max(.52,Math.min(ze,Ae)*.135));M.woodland.push({x:ne.x,y:K-.18,z:ne.z,rotY:t()*Math.PI*2,sx:De,sy:De*1.06,sz:De,seed:t()}),N%2===0?M.props.wells.push({x:ne.x+E*.65,y:K,z:ne.z+.55,rotY:t()*Math.PI,scale:.84}):M.scenicRocks.push({x:ne.x-E*.55,y:K-.04,z:ne.z-.45,rotY:t()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:N%3})}else if(!Ie){const ue=Math.max(ze,Ae),xe=Math.min(ze,Ae),Oe=Ae>ze*1.15;if(ue>=5.2&&xe>=3.8){const De=Math.max(.74,Math.min(1.16,ue*.96/7.02)),$e=Math.max(.74,Math.min(1.18,xe*.96/5.05)),at=.88+t()*.14;M.annexCottage.push({x:ne.x,y:K,z:ne.z,rotY:ne.rotY+(Oe?Math.PI*.5:t()>.5?0:Math.PI),sx:De,sy:at,sz:$e,side:E,tier:3,seed:t()})}else{const De=Math.max(.84,Math.min(1.38,xe*.95/2.7)),$e=Math.max(.82,Math.min(1.38,ue*.95/3.48)),at=.92+t()*.14,pt=Oe?t()>.5?0:Math.PI:t()>.5?Math.PI*.5:-Math.PI*.5;M.annexLeanto.push({x:ne.x,y:K,z:ne.z,rotY:ne.rotY+pt,sx:De,sy:at,sz:$e,side:E,tier:3,seed:t()})}}}}})();for(let a=0;a<Ce.length;a++){const y=Ce[a];M.props.rockeries.push({x:y.x,y:K+4.35*y.scale,z:y.z,rotY:y.rotY+a*.9,scale:y.scale*(.95+t()*.16)})}const bt=[],Ft=(a,y,j,k=5.5)=>{const R=re(a,y,0,j,j);if(!we(R,.3))return!1;for(let G=0;G<bt.length;G++){const Y=bt[G];if(Math.hypot(a-Y.x,y-Y.z)<j+Y.r+k)return!1}return!0};let wo=0,At=0,bo=0;const Eo=F?10:18,Mo=F?16:36,No=F?8:22;for(const a of[-1,1])for(let y=50;y>=-98;y-=3.2)if(!(Math.abs(y-15)<3||Math.abs(y+14.5)<3.2))for(let j=3.8;j<=(F?26:44);j+=2.8){if(a>0&&y>42.5&&j<10.5||a<0&&y>39&&y<48&&j<7.5)continue;const k=le(y+(t()-.5)*.7,a,j+(t()-.5)*.7);if(wo<Eo&&Ft(k.x,k.z,1.25,5.2)){if(M.props.wells.push({x:k.x,y:K,z:k.z,rotY:t()*Math.PI,scale:.9}),we(re(k.x+1.05,k.z+.5,0,.45,.45),.12)&&M.props.jars.push({x:k.x+1.05,y:K,z:k.z+.5,scale:.88}),At<Mo&&we(re(k.x-a*1.1,k.z-.75,0,.75,.75),.12)){const R=.72+t()*.22;M.bamboo.push({x:k.x-a*1.1,y:K-.04,z:k.z-.75,rotY:t()*Math.PI*2,sx:R,sy:R*1.08,sz:R,seed:t()}),At++}bt.push({x:k.x,z:k.z,r:1.4}),wo++}else if(bo<No&&j>=5.2&&Ft(k.x,k.z,1.75,5.8)){const R=.46+t()*.2;M.woodland.push({x:k.x,y:K-.16,z:k.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1.02+t()*.12),sz:R,seed:t()}),bt.push({x:k.x,z:k.z,r:1.8}),bo++}else if(At<Mo&&Ft(k.x,k.z,1.05,4.2)){const R=.68+t()*.24;M.bamboo.push({x:k.x,y:K-.04,z:k.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1+t()*.16),sz:R,seed:t()}),t()>.5&&we(re(k.x+a*.95,k.z+.65,k.rotY,.85,.32),.12)&&M.props.benches.push({x:k.x+a*.95,y:K,z:k.z+.65,rotY:k.rotY,scale:.88}),bt.push({x:k.x,z:k.z,r:1.15}),At++}}for(const a of[-1,1]){const y=ee[String(a)];for(let j=0;j<y.length;j++){const k=y[j];if(!D(k,a)){const R=le(k,a,2);M.props.lanterns.push({x:R.x,y:K,z:R.z,rotY:R.rotY,scale:.94});const G=le(k+1.15,a,2.8);M.props.jars.push({x:G.x,y:K,z:G.z,scale:.95})}}}const kt=(a,y,j,k,R,G=!0,Y=!1)=>{if(k<1.35)return!1;const N=re(a,y,j,k*.46,.24);return Y&&!we(N,.08)?!1:(M.walls.push({x:a,y:K,z:y,rotY:j,len:k,height:R}),!0)};for(const a of[-1,1]){for(const y of[1]){const j=U[`${a}_${y}`];j.sort((k,R)=>R.z-k.z);for(let k=0;k<j.length-1;k++){const R=j[k],G=j[k+1],Y=R.z-R.halfSpan,N=G.z+G.halfSpan,E=Y-N;if(E>1.8&&E<18){const O=.5*(Y+N);if(y===1&&D(O,a))continue;const X=y===1?Math.max(3.8,Math.min(4.8,.5*(R.offsetOut+G.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(R.offsetOut+G.offsetOut))),q=2.28+t()*.28;if(E>6.4&&!te(O,a,.2)){const Z=(E-2.35)*.5,$=le(Y-Z*.5,a,X),ae=le(N+Z*.5,a,X);kt($.x,$.z,$.rotY,Z,q,!0,!0),kt(ae.x,ae.z,ae.rotY,Z,q,!0,!0);const se=le(O+1.35,a,X-.58),me=le(O-1.35,a,X-.58);M.props.planters.push({x:se.x,y:K,z:se.z,scale:.95}),M.props.planters.push({x:me.x,y:K,z:me.z,scale:.95})}else if(!te(O,a,.15)){const Z=E>4.2?E-1.4:E-.15,$=le(O,a,X);kt($.x,$.z,$.rotY,Z,q,!0,!0)}}}}for(let y=44;y>=-54;y-=6.8)if(!(D(y,a)||te(y,a,.6)))for(const[j,k]of[[8.2,4.2],[14.8,4.4]]){const R=le(y+(t()-.5)*1.4,a,j);kt(R.x,R.z,R.rotY+Math.PI*.5,k,2.25+t()*.22,!0,!0)&&t()>.35&&M.props.jars.push({x:R.x+(t()-.5)*.8,y:K,z:R.z+.58,scale:.92})}}const Uo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const a of Uo){const y=le(a.z,a.side,a.off);kt(y.x,y.z,y.rotY,a.len,a.height,!0,!1)}const Oo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const a of Oo){const y=le(a.z,a.side,.34);M.props.bollards.push({x:y.x,y:1.02,z:y.z,rotY:t()*Math.PI,scale:.94})}for(const a of[-1,1]){for(let y=20;y>=-70;y-=16){if(D(y,a)||a===-1&&Math.abs(y-6.8)<9)continue;const j=le(y+(t()-.5)*2,a,2.85);ut(j.x,j.z,1.4)||M.props.benches.push({x:j.x,y:K,z:j.z,rotY:j.rotY,scale:.96})}for(let y=24;y>=-72;y-=14.5){if(D(y,a))continue;const j=le(y+1.2,a,2.75);t()>.35&&M.props.lanterns.push({x:j.x,y:K,z:j.z,rotY:j.rotY,scale:.92});const k=le(y-2.6,a,3.25+t()*.4);t()>.35&&!ut(k.x,k.z,1.2)&&M.props.jars.push({x:k.x,y:K,z:k.z,scale:.88+t()*.22})}}for(const a of Re){const y=ce(a.z),j=ke(a.z),k=9.2,R=Ze(a,k),G=Ze(a,k+1.5)-Ze(a,k-1.5),Y=a.side*3;M.mooredBoats.push({x:y+a.side*(j+k),z:R,rotY:-Math.atan2(G,Y),scale:.72});for(const N of[-1,1]){const E=a.z+N*(a.halfW+1.55);M.props.lanterns.push({x:y+a.side*(j+2.95),y:K,z:E,rotY:a.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let _t=0;const zo=F?16:34;for(const a of[-1,1])for(let y=48;y>=-54&&_t<zo;y-=4.6)if(!te(y,a,.5))for(let j=5.4;j<=19.6&&_t<zo;j+=3.8){const k=le(y+(t()-.5)*.9,a,j+(t()-.5)*.8);if(!Ft(k.x,k.z,1.9,3.2))continue;const R=_t%4,G=k.rotY+(t()>.5?0:Math.PI*.5);R===0&&j>=6.4?(M.props.canopies.push({x:k.x,y:K,z:k.z,rotY:G,scale:.96+t()*.14}),M.props.teaSets.push({x:k.x,y:K,z:k.z,rotY:G+.2,scale:.96}),M.props.planters.push({x:k.x+1.45,y:K,z:k.z+1.05,scale:.92}),M.props.lanterns.push({x:k.x-1.55,y:K,z:k.z-.95,rotY:G,scale:.86})):R===1?(M.props.flowerbeds.push({x:k.x,y:K,z:k.z,rotY:G,scale:.95+t()*.18}),M.shrub.push({x:k.x,y:K+.28,z:k.z,rotY:t()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:t()}),M.props.planters.push({x:k.x+1.45,y:K,z:k.z,scale:.88})):R===2?(M.props.teaSets.push({x:k.x,y:K,z:k.z,rotY:t()*Math.PI,scale:.94}),M.props.jars.push({x:k.x+1.35,y:K,z:k.z-.85,scale:.92}),M.props.jars.push({x:k.x+1.72,y:K,z:k.z-.42,scale:.78}),M.props.crates.push({x:k.x-1.35,y:K,z:k.z+.85,rotY:G,scale:.95})):(M.props.benches.push({x:k.x,y:K,z:k.z,rotY:G,scale:.96}),M.props.crates.push({x:k.x+1.25,y:K,z:k.z+.35,rotY:G+.12,scale:.94}),M.props.jars.push({x:k.x-1.25,y:K,z:k.z+.25,scale:.95}),M.props.planters.push({x:k.x-1.55,y:K,z:k.z-.45,scale:.92})),bt.push({x:k.x,z:k.z,r:2}),_t++}const it=(a,y,j=2.4)=>we(re(a,y,0,j,j),.18),Vo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const a of Vo){const y=le(a.z,a.side,.42),j=y.x-a.side*.3;it(j+a.side*.65,y.z,1.35)&&M.willow.push({x:j,y:.88,z:y.z,rotY:y.rotY+(t()-.5)*.35,tiltZ:a.side*a.lean,tiltX:(t()-.5)*.06,sx:a.sc*.86,sy:a.sc*1.04,sz:a.sc*.86,seed:t()})}const Gt=(a,y,j,k=4,R=1)=>{const G=le(a,y,j);for(let Y=0;Y<k;Y++){const N=Y/k*Math.PI*2+t()*.9,E=Y===0?0:.72+t()*.85,O=(Y===0?.95:.48+t()*.42)*R;M.scenicRocks.push({x:G.x+Math.cos(N)*E,y:K-.05,z:G.z+Math.sin(N)*E,rotY:t()*Math.PI*2,rx:(t()-.5)*.14,rz:(t()-.5)*.14,sx:O*(.9+t()*.28),sy:O*(.85+t()*.32),sz:O*(.88+t()*.28),variant:Y===0?0:Y%2===1?1:2})}},$t=(a,y,j,k=12,R=2,G=5.4,Y=!0)=>{const N=le(a,y,j);if(!(Y&&!it(N.x,N.z,1.05))){for(let E=0;E<k;E++){const O=t()*Math.PI*2,X=Math.sqrt(t())*1.15;M.bambooStalks.push({x:N.x+Math.cos(O)*X,y:K-.06,z:N.z+Math.sin(O)*X,h:G+(t()-.35)*1.9,thick:.85+t()*.45,rotY:t()*Math.PI*2,tiltX:(t()-.5)*.1,tiltZ:(t()-.5)*.1})}for(let E=0;E<R;E++){const O=.95+t()*.32;M.bamboo.push({x:N.x+(t()-.5)*1.1,y:K-.08,z:N.z+(t()-.5)*1.1,rotY:t()*Math.PI*2,sx:O*.95,sy:O*1.18,sz:O*.95,seed:t()})}}};$t(46.6,1,9.2,16,3,5.8,!1),$t(49.8,1,9.2,12,2,5.2,!1);{const a=le(44.2,1,8.6);it(a.x,a.z,1.15)&&M.willow.push({x:a.x,y:K-.1,z:a.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const y=le(48.2,1,8.6);it(y.x,y.z,1.05)&&M.willow.push({x:y.x,y:K-.1,z:y.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Gt(48.4,1,8.9,5,1.05),Gt(51,1,8.7,4,.92),Gt(45.8,1,8.6,3,.85);for(const a of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const y=le(a.z,1,a.off);M.shrub.push({x:y.x,y:K-.14,z:y.z,rotY:t()*Math.PI*2,sx:a.sc,sy:a.sc*.88,sz:a.sc,seed:t()})}const Zo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const a of Zo)if(Gt(a.z,a.side,a.off,a.rocks,.78),a.bamboo&&$t(a.z+.5,a.side,a.off+.75,9,2,5.1),a.shrub){const y=le(a.z-.4,a.side,a.off-.15),j=.54+t()*.18;M.shrub.push({x:y.x,y:K-.12,z:y.z,rotY:t()*Math.PI*2,sx:j,sy:j*.84,sz:j,seed:t()})}const Xo=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const a of Xo){const y=a.z1-a.z0;if(y<1.8)continue;const j=Math.max(1,Math.round(y/2.25)),k=[];for(let R=0;R<=j;R++){const G=a.z0+y*R/j,Y=ce(G),N=ke(G),E=Y+a.side*(N+.26),O=Xt(G);k.push({x:E,y:K-.02,z:G,rotY:-O}),M.railingPosts.push({x:E,y:K-.02,z:G,rotY:-O})}for(let R=0;R<j;R++){const G=k[R],Y=k[R+1],N=Y.x-G.x,E=Y.z-G.z,O=Math.hypot(N,E);M.railingSpans.push({x:.5*(G.x+Y.x),y:K-.02,z:.5*(G.z+Y.z),rotY:Math.atan2(N,E),len:O+.04})}}const Jo=[M.waterfront,M.cornerL,M.courtyard,M.library,M.corridor,M.paifang,M.zzRowhouse,M.zzSkywell,M.zzGable,M.zzShop,M.oldCottage,M.oldTwoJin,M.annexCottage,M.annexLeanto],Bt=[];for(const a of Jo)for(let y=0;y<a.length;y++)Bt.push(a[y]);const So=(a,y,j,k=9.5)=>{const R=k*k;for(let G=0;G<Bt.length;G++){const Y=Bt[G].x-a,N=Bt[G].z-y;if(N*j>.4&&Y*Y+N*N<=R)return!0}return!1},ko=(a,y,j=.35)=>a>Tt(y)-j&&a<Rt(y)+j,Dt=a=>{if(!(a.length<2)){for(let y=0;y<a.length;y++){const j=a[y],k=a[Math.max(0,y-1)],R=a[Math.min(a.length-1,y+1)],G=Math.atan2(R.x-k.x,R.z-k.z);M.railingPosts.push({x:j.x,y:K-.02,z:j.z,rotY:G})}for(let y=0;y<a.length-1;y++){const j=a[y],k=a[y+1],R=k.x-j.x,G=k.z-j.z,Y=Math.hypot(R,G);M.railingSpans.push({x:.5*(j.x+k.x),y:K-.02,z:.5*(j.z+k.z),rotY:Math.atan2(R,G),len:Y+.04})}}},Po=2.25;for(let a=0;a<Re.length;a++){const y=Re[a],j=ce(y.z),k=ke(y.z),R=3.2,G=Math.min(y.length-2,46),Y=Math.max(2,Math.round((G-R)/Po));for(const N of[-1,1]){let E=[];for(let O=0;O<=Y;O++){const X=R+(G-R)*O/Y,q=j+y.side*(k+X),Z=Ze(y,X)+N*(dt(y,X)+.22);let $=ko(q,Z,.35)||!So(q,Z,N,9.5);if(!$){for(let ae=0;ae<Je.length;ae++)if(rt(ae,q,Z,.55)){$=!0;break}}$?(Dt(E),E=[]):E.push({x:q,z:Z})}Dt(E)}}for(let a=0;a<Je.length;a++){const y=Je[a],j=Re[y.parentIdx],k=ce(j.z),R=ke(j.z),G=y.startD,Y=Math.min(y.endD-2,46);if(Y<=G+2)continue;const N=Math.max(2,Math.round((Y-G)/Po));for(const E of[-1,1]){let O=[];for(let X=0;X<=N;X++){const q=G+(Y-G)*X/N,Z=k+j.side*(R+q),$=xt(y,q)+E*(yt(y,q)+.22);let ae=ko(Z,$,.35)||!So(Z,$,E,9.5);if(!ae){for(let se=0;se<Re.length;se++)if(nt(se,Z,$,.55)){ae=!0;break}}ae?(Dt(O),O=[]):O.push({x:Z,z:$})}Dt(O)}}const Ko=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const a of Ko){const y=le(a.z,a.side,a.off);it(y.x,y.z,3.2*a.sc)&&M.woodland.push({x:y.x,y:K-.25,z:y.z,rotY:t()*Math.PI*2,sx:a.sc*.88,sy:a.sc*.96,sz:a.sc*.88,seed:t()})}const mt=F?34:52,qo=F?13:10.5,$o=F?-98:-140;for(let a=64;a>=$o;a-=qo)for(const y of[-1,1]){const j=Math.sin(a*.068+y*1.35)*3.8+Math.cos(a*.031-y*.7)*2.4,k=Math.sin(a*.095-y*.8)>.72,R=F?[mt+3.2]:k?[mt+2.8]:[mt+2.8,mt+9.2+j*.45];for(const G of R){if(t()<.16)continue;const Y=ce(a),N=ke(a),E=Y+y*(N+Math.max(mt+2,G)+(t()-.5)*3.2),O=a+(t()-.5)*3,X=.96+t()*.42;it(E,O,3*X*.72)&&M.woodland.push({x:E,y:Ne(E,O)-.35,z:O,rotY:t()*Math.PI*2,sx:X*1.05,sy:X*.94,sz:X*1.05,seed:t()})}}const Qo=F?[-94]:[-129,-138];for(const a of Qo){const y=ce(a),j=ke(a);for(const k of[-1,1])for(let R=3.8;R<=mt+20;R+=7.8){const G=y+k*(j+R+(t()-.5)*2.8),Y=a+(t()-.5)*3.2,N=1.44+t()*.48;it(G,Y,3.4*N*.72)&&M.woodland.push({x:G,y:Ne(G,Y)-.4,z:Y,rotY:t()*Math.PI*2,sx:N*1.15,sy:N*1.06,sz:N*1.15,seed:t()})}}const es=F?[66,76]:[66,75,85];for(const a of es){const y=ce(a),j=ke(a);for(const k of[-1,1])for(let R=9.5;R<=mt+20;R+=7.8){const G=y+k*(j+R+(t()-.5)*2.8),Y=a+(t()-.5)*3.2;if(Y<70&&Math.abs(G)<16)continue;const N=1.4+t()*.46;it(G,Y,3.4*N*.72)&&M.woodland.push({x:G,y:Ne(G,Y)-.4,z:Y,rotY:t()*Math.PI*2,sx:N*1.14,sy:N*1.05,sz:N*1.14,seed:t()})}}for(let a=0;a<M.walls.length;a++){const y=M.walls[a],j=Math.max(1,Math.round(y.len/4.2)),k=y.len/j,R=Math.cos(y.rotY),G=Math.sin(y.rotY),Y=(y.height||2.25)/2.25;for(let N=0;N<j;N++){const E=(N-(j-1)*.5)*k;M.oldWalls.push({x:y.x+R*E,y:y.y!==void 0?y.y:K,z:y.z-G*E,rotY:y.rotY,sx:k/4,sy:Y,sz:1,side:y.x>=0?1:-1,tier:1,seed:t()})}}return M},[F]);return o.jsxs("group",{name:"SuzhouInstancedVillage",children:[o.jsx(Ve,{gltfScene:s.scene,placements:C.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:z.plinthMap,floorBlendMaxY:1.15}),o.jsx(Ve,{gltfScene:l.scene,placements:C.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.46}),o.jsx(Ve,{gltfScene:n.scene,placements:C.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.56}),o.jsx(Ve,{gltfScene:d.scene,placements:C.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.52}),o.jsx(Ve,{gltfScene:m.scene,placements:C.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:z.plinthMap,floorBlendMaxY:1.32}),o.jsx(Ve,{gltfScene:f.scene,placements:C.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:1.26}),o.jsx(Ve,{gltfScene:w.scene,placements:C.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.34}),o.jsx(Ve,{gltfScene:W.scene,placements:C.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.32}),o.jsx(Ve,{gltfScene:u.scene,placements:C.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.32}),o.jsx(Ve,{gltfScene:b.scene,placements:C.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.34}),o.jsx(Ve,{gltfScene:g.scene,placements:C.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.24}),o.jsx(Ve,{gltfScene:r.scene,placements:C.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.28}),o.jsx(Ve,{gltfScene:h.scene,overrideMaterial:p,placements:C.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.24}),o.jsx(Ve,{gltfScene:P.scene,overrideMaterial:p,placements:C.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:z.plinthMap,floorBlendMaxY:.24}),o.jsx(Ve,{gltfScene:i.scene,overrideMaterial:p,placements:C.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),o.jsx(Os,{propsData:C.props,stoneMat:T.Mat_Bluestone,clayMat:T.Mat_ClayJar,wallMat:T.Mat_Plaster,tileMat:T.Mat_RoofTile,timberMat:T.Mat_Timber,glowMat:x}),o.jsx(Vs,{gltfScene:S.scene,placements:C.scenicRocks,albedoMap:z.plinthMap,normalMap:z.plinthNorm}),o.jsx(Zs,{placements:C.bambooStalks}),o.jsx(Xs,{posts:C.railingPosts,spans:C.railingSpans,stoneMat:L}),o.jsx(Nt,{placements:C.bamboo,material:_.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),o.jsx(Nt,{placements:C.willow,material:_.willow,width:3.7,height:5,crossCount:3,reflect:!0}),o.jsx(Nt,{placements:C.shrub,material:_.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),o.jsx(Nt,{placements:C.woodland,material:_.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),o.jsx(Js,{boatMesh:c,count:3})]})}const Mt="assets/draco/",H=()=>null;function Ut(e,s,l=1.15,n=null,d=-1,m="#ffffff",f=.22,v=1){let w=null;return e.traverse(W=>{!w&&W.isMesh&&W.geometry&&(w={geometry:W.geometry,material:qt(W.material,{fogStart:66,fogEnd:305,waterDamp:f,brightness:l,colorTint:m,plasterLift:v,bluestoneMap:n,floorBlendMaxY:d,cacheKey:s})})}),w}function Ct(e,s){const l=[];return e.traverse(n=>{if(n.isMesh&&n.name.startsWith(s+"__")){const d=n.name.slice((s+"__").length);if(!n.geometry.attributes.color){const m=new Float32Array(n.geometry.attributes.position.count*3).fill(1);n.geometry.setAttribute("color",new vo(m,3))}l.push({slot:d,geometry:n.geometry})}}),l}function Ot({parts:e,materials:s,position:l=[0,0,0],rotation:n=[0,0,0],scale:d=1}){return o.jsx("group",{position:l,rotation:n,scale:d,children:e.map((m,f)=>o.jsx("mesh",{geometry:m.geometry,material:s[m.slot]||s.Mat_Plaster,raycast:H},f))})}function qs(){const e=document.createElement("canvas");e.width=256,e.height=256;const s=e.getContext("2d");s.fillStyle="#363a35",s.fillRect(0,0,256,256),s.save(),s.beginPath(),s.arc(128,128,118,0,Math.PI*2),s.clip(),s.fillStyle="#343934",s.fillRect(0,0,128,256),s.fillStyle="#cfc7b2",s.fillRect(128,0,128,256),s.beginPath(),s.arc(128,69,59,0,Math.PI*2),s.fillStyle="#343934",s.fill(),s.beginPath(),s.arc(128,187,59,0,Math.PI*2),s.fillStyle="#cfc7b2",s.fill(),s.beginPath(),s.arc(128,69,16,0,Math.PI*2),s.fillStyle="#cfc7b2",s.fill(),s.beginPath(),s.arc(128,187,16,0,Math.PI*2),s.fillStyle="#343934",s.fill(),s.restore(),s.strokeStyle="#7a6b4f",s.lineWidth=8,s.beginPath(),s.arc(128,128,116,0,Math.PI*2),s.stroke();const l=new ho(e);return l.colorSpace=Te,l}function $s(e=.88,s=2.58,l=.256,n=6){const d=[],m=[],f=[];for(let w=0;w<=n;w++){const W=w/n,u=-l+W*l*2,b=Math.sin(u),g=Math.cos(u);d.push(b*e,g*e,0),m.push(W,0),d.push(b*s,g*s,0),m.push(W,1)}for(let w=0;w<n;w++){const W=w*2,u=W+1,b=W+2,g=W+3;f.push(W,b,u,u,b,g)}const v=new tt;return v.setAttribute("position",new Pe(d,3)),v.setAttribute("uv",new Pe(m,2)),v.setIndex(f),v.computeVertexNormals(),v}function Vt({width:e,height:s,border:l=.068,matPad:n=.045,depth:d=.068,woodMat:m,silkMat:f}){const v=e+(n+l)*2,w=s+(n+l)*2,W=e*.5+n+l*.5,u=s*.5+n+l*.5;return o.jsxs("group",{children:[o.jsx("mesh",{position:[0,0,-.015],material:f,raycast:H,children:o.jsx("boxGeometry",{args:[e+n*2,s+n*2,d*.55]})}),o.jsx("mesh",{position:[0,u,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[v,l,d]})}),o.jsx("mesh",{position:[0,-u,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[v,l,d]})}),o.jsx("mesh",{position:[-W,0,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[l,w-l*2,d]})}),o.jsx("mesh",{position:[W,0,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[l,w-l*2,d]})})]})}function ht({size:e=[6,5,4],position:s=[0,2.5,0],handlers:l}){return o.jsxs("mesh",{position:s,...l,children:[o.jsx("boxGeometry",{args:e}),o.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function Qs({bridgeFanFlipped:e,onHoverArtifact:s,onClickArtifact:l}){const n=We("assets/models/suzhou-landmarks.glb",Mt),d=We("assets/models/hy-stone-bridge.glb?v=warm3",Mt),m=We("assets/models/hy-exhibit-pavilion.glb?v=warm3",Mt),f=We("assets/models/hy-opera-stage.glb?v=warm3",Mt),v=We("assets/models/hy-corridor-bridge.glb",Mt),w=We("assets/models/suzhou-museum-hall.glb?v=v3",Mt),W=Io(!1),u=Wt({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),b=A.useMemo(()=>([u.map,u.normalMap,u.roughnessMap,u.stuccoMap,u.stuccoNorm,u.stuccoRough,u.graniteMap,u.graniteNorm,u.graniteRough].forEach(B=>{B.wrapS=Ee,B.wrapT=Ee,B.anisotropy=4,B.needsUpdate=!0}),u.map.repeat.set(2.4,2.4),u.normalMap.repeat.set(2.4,2.4),u.roughnessMap.repeat.set(2.4,2.4),u.map.colorSpace=Te,u.stuccoMap.colorSpace=Te,u.graniteMap.colorSpace=Te,u.bambooCard.colorSpace=Te,u.pineCard.colorSpace=Te,new Se({color:"#c8c3b6",map:u.map,normalMap:u.normalMap,normalScale:new Ye(1.15,1.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:0,fog:!0})),[u]),g=A.useMemo(()=>Ut(d.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[d.scene]),r=A.useMemo(()=>Ut(m.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[m.scene]),h=A.useMemo(()=>Ut(f.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[f.scene]),P=A.useMemo(()=>Ut(v.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[v.scene]),i=A.useMemo(()=>{const B=(I,Me)=>{const he=new Se({vertexColors:!0,...I}),de=qt(he,Me);return I.roughness!==void 0&&(de.roughness=I.roughness),I.metalness!==void 0&&(de.metalness=I.metalness),I.normalScale&&(de.normalScale=I.normalScale),he.dispose(),de};return{Mat_MuseumWhite:B({color:"#eae8e1",map:u.stuccoMap,normalMap:u.stuccoNorm,normalScale:new Ye(1.35,1.35),roughnessMap:u.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:B({color:"#282e30",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Ye(1.35,1.35),roughnessMap:u.graniteRough,roughness:.4,metalness:.12},{waterDamp:.38,brightness:1.02}),Mat_MuseumCedar:B({color:"#cc9150",map:W.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new Q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:B({color:"#c6cac7",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Ye(1.55,1.55),roughnessMap:u.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:B({color:"#7f867f",map:u.map,normalMap:u.normalMap,normalScale:new Ye(2.15,2.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new qe({uniforms:{...gs.fog,uTint:{value:new Q("#b2c2ca")},uSkyZenith:{value:new Q("#b8c1c7")},uSkyHorizon:{value:new Q("#dfe5e7")},uWarmBounce:{value:new Q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:_e,depthWrite:!1,fog:!0}),Mat_WarmGlow:new Se({color:"#ffecd0",emissive:"#ffba52",emissiveIntensity:2.35,roughness:.32,side:_e,fog:!0}),gardenBamboo:vt({map:u.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:vt({map:u.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[W,u]),S=A.useMemo(()=>({pavilion:Ct(n.scene,"Landmark_Pavilion"),doublePavilion:Ct(n.scene,"Landmark_DoublePavilion"),stoneBridge:Ct(n.scene,"Landmark_StoneBridge"),corridorBridge:Ct(n.scene,"Landmark_CorridorBridge"),museumHall:Ct(w.scene,"MuseumHall")}),[n.scene,w.scene]),p=Wt({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});A.useMemo(()=>{Object.values(p).forEach(B=>{B.colorSpace=Te,B.needsUpdate=!0})},[p]);const T=A.useMemo(()=>qs(),[]),x=A.useMemo(()=>$s(.88,2.58,.256,6),[]);A.useEffect(()=>()=>{T.dispose(),x.dispose()},[T,x]);const c=A.useMemo(()=>({bronze:new Se({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new Se({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new Se({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new Se({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new Se({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new Se({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new Se({color:"#7a322a",roughness:.76,fog:!0}),lantern:new Se({color:"#ffe09a",emissive:"#ffb845",emissiveIntensity:3.85,roughness:.3,fog:!0}),lanternGlow:new Bo({map:Lo(),color:"#ffd47a",transparent:!0,opacity:1,blending:Do,depthWrite:!1,fog:!0}),museumGlass:new Se({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Ho({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new Se({color:"#a4865b",roughness:.6,fog:!0})}),[]),z=A.useMemo(()=>({intel:lt(p.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:lt(p.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:lt(p.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[no(p.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),no(p.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),no(p.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[p.b1_en,p.b2_en,p.b3_en,p.b4_en,p.b5_en].map(B=>lt(B,{side:_e,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[p.b1_zh,p.b2_zh,p.b3_zh,p.b4_zh,p.b5_zh].map(B=>lt(B,{side:_e,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[p.li1,p.li2,p.li4].map(B=>lt(B,{side:_e,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:lt(p.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:lt(p.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[p,T]),L=A.useRef(),_=A.useRef(),F=A.useRef(),C=A.useRef(),t=A.useRef(),M=A.useRef(0),U=A.useRef([]),V=A.useRef(null),J=A.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});A.useEffect(()=>{L.current&&L.current.traverse(B=>{(B.isMesh||B.isSprite)&&B.material&&B.material.colorWrite!==!1&&B.layers.enable(1)})},[g,r,h,S.museumHall]),St((B,I)=>{const Me=Math.min(I,.05),he=B.clock.elapsedTime;if(_.current&&(_.current.rotation.y+=Me*.42),F.current&&(F.current.rotation.x+=Me*.34),C.current&&(C.current.rotation.z-=Me*.28),t.current){const fe=e?Math.PI:0;M.current+=(fe-M.current)*Math.min(1,Me*6.5),t.current.rotation.y=M.current}for(let fe=0;fe<U.current.length;fe++){const et=U.current[fe];et&&(et.rotation.z=Math.sin(he*1.8+fe*1.4)*.085)}const de=J.current,st=Math.min(1,Me*7);for(const fe of Object.keys(de)){const et=V.current===fe?1:0;de[fe]+=(et-de[fe])*st}z.intel.uniforms.uHover.value=de.intel,z.code.uniforms.uHover.value=de.codeVideo,z.expo.uniforms.uHover.value=de.expoVideo;for(let fe=0;fe<z.banners.length;fe++)z.banners[fe].uniforms.uTime.value=he,z.banners[fe].uniforms.uHover.value=de.poster;for(let fe=0;fe<z.fanEn.length;fe++)z.fanEn[fe].uniforms.uHover.value=de.brochure,z.fanZh[fe].uniforms.uHover.value=de.brochure;for(let fe=0;fe<z.linkedin.length;fe++)z.linkedin[fe].uniforms.uHover.value=de.linkedin;z.webDesk.uniforms.uHover.value=de.web,z.webMob.uniforms.uHover.value=de.web,i.gardenBamboo.uniforms.uTime.value=he,i.gardenPine.uniforms.uTime.value=he});const D=B=>({onPointerOver:I=>{I.buttons===0&&(I.stopPropagation(),V.current=B,document.body.style.cursor="pointer",s&&s({key:B,x:I.clientX,y:I.clientY}))},onPointerMove:I=>{I.buttons===0&&(I.stopPropagation(),s&&s({key:B,x:I.clientX,y:I.clientY}))},onPointerOut:I=>{I.stopPropagation(),V.current===B&&(V.current=null),document.body.style.cursor="grab",s&&s(null)},onClick:I=>{I.stopPropagation(),!(I.delta>8)&&l&&l(B)}}),ee=Ge.intel.placement,te=Ge.codeVideo.placement,oe=Ge.expoVideo.placement,Ce=Ge.poster.placement,re=Ge.brochure.placement,ye=Ge.linkedin.placement,be=Ge.web.placement,we=[-1.03,-.515,0,.515,1.03],ie=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:z.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:z.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:z.banners[2],yaw:0}],Fe=[{x:-2.4,mat:z.linkedin[0]},{x:0,mat:z.linkedin[1]},{x:2.4,mat:z.linkedin[2]}];return o.jsxs("group",{ref:L,name:"SevenInteractiveExhibits",children:[o.jsxs("group",{position:[ee.x,.89,ee.z],rotation:[0,ee.rotY,0],children:[o.jsx(ht,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:D("intel")}),o.jsxs("group",{scale:.92,children:[r?o.jsx("mesh",{geometry:r.geometry,material:r.material,raycast:H}):o.jsx(Ot,{parts:S.pavilion,materials:W,scale:.78}),o.jsxs("group",{position:[1.19,2.78,1.72],children:[o.jsx(Vt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:c.rosewood,silkMat:c.darkTimber}),o.jsx("mesh",{position:[0,0,.028],material:z.intel,raycast:H,children:o.jsx("planeGeometry",{args:[2.96,1.79]})})]}),o.jsxs("group",{position:[-1.92,3.68,1.56],children:[o.jsx("mesh",{position:[0,.24,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),o.jsx("sprite",{scale:[1.55,1.55,1],material:c.lanternGlow,raycast:H})]}),[-2.72,2.72].map((B,I)=>o.jsxs("group",{position:[B,4.02,1.72],children:[o.jsx("mesh",{position:[0,.25,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),o.jsx("mesh",{position:[0,.17,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.17,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),o.jsx("mesh",{position:[0,-.29,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]},I)),o.jsx("pointLight",{position:[0,3.2,1.2],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),o.jsxs("group",{position:[te.x,.36,te.z],rotation:[0,te.rotY,0],children:[o.jsx(ht,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:D("codeVideo")}),o.jsx("mesh",{position:[0,.16,0],material:b,raycast:H,children:o.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),o.jsx("mesh",{position:[0,.88,0],material:b,raycast:H,children:o.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),o.jsx("mesh",{position:[0,1.06,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),o.jsx("mesh",{position:[0,1.92,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),o.jsxs("group",{position:[0,3.3,0],children:[o.jsx("mesh",{ref:_,material:c.bronze,raycast:H,children:o.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),o.jsx("mesh",{ref:F,material:c.bronze,rotation:[.6,.4,0],raycast:H,children:o.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),o.jsx("mesh",{ref:C,material:c.bronze,rotation:[1.2,.2,.8],raycast:H,children:o.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),o.jsx(Vt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:c.bronze,silkMat:c.darkTimber}),o.jsx("mesh",{position:[0,0,.038],material:z.code,raycast:H,children:o.jsx("planeGeometry",{args:[2.24,1.26]})}),o.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:z.code,raycast:H,children:o.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.55,2.55].map((B,I)=>{const Me=B<0?1:-1;return o.jsxs("group",{position:[B,.88,1.15],children:[o.jsx("mesh",{position:[0,1.65,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.045,.068,3.3,8]})}),o.jsx("mesh",{position:[Me*.34,3.24,0],rotation:[0,0,Math.PI*.5],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.028,.036,.72,6]})}),o.jsxs("group",{position:[Me*.62,2.74,0],children:[o.jsx("mesh",{position:[0,.34,0],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),o.jsx("mesh",{position:[0,.18,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.22,.12,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.2,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]})]},I)}),o.jsx("pointLight",{position:[0,3.6,1.25],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),o.jsxs("group",{position:[oe.x,.86,oe.z],rotation:[0,oe.rotY,0],children:[o.jsx(ht,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:D("expoVideo")}),o.jsx("mesh",{position:[0,-.82,0],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),o.jsxs("group",{scale:.92,children:[h&&o.jsx("mesh",{geometry:h.geometry,material:h.material,raycast:H}),o.jsxs("group",{position:[0,3.29,-1.88],children:[o.jsx(Vt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:c.rosewood,silkMat:c.silkMount}),o.jsx("mesh",{position:[0,0,.036],material:z.expo,raycast:H,children:o.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((B,I)=>o.jsxs("group",{position:[B,4.18,1.78],children:[o.jsx("mesh",{position:[0,.24,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]},I)),o.jsx("pointLight",{position:[0,3.6,1.5],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),o.jsxs("group",{position:[Ce.x,0,Ce.z],rotation:[0,Ce.rotY,0],children:[o.jsx(ht,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:D("poster")}),o.jsx("mesh",{position:[0,.18,.15],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),o.jsx("mesh",{position:[0,1.18,.15],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),o.jsx("mesh",{position:[0,.72,2.28],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[3.4,.28,.56]})}),o.jsx("mesh",{position:[0,.36,2.68],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[3.4,.28,.56]})}),ie.map((B,I)=>{const he=1.24+B.poleH,de=B.w+.58,st=B.armDir*(de*.52),fe=he-.38-B.h*.5;return o.jsxs("group",{position:[B.x,0,B.z],rotation:[0,B.yaw,0],children:[o.jsx("mesh",{position:[0,1.24+.34,0],material:b,raycast:H,children:o.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((et,wt)=>o.jsx("mesh",{position:[et,1.24+.96,0],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[.1,1.28,.18]})},wt)),o.jsx("mesh",{position:[0,1.24+B.poleH*.5,0],material:c.rosewood,raycast:H,children:o.jsx("cylinderGeometry",{args:[.075,.125,B.poleH,10]})}),o.jsx("mesh",{position:[0,he+.26,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.11,.52,8]})}),o.jsx("mesh",{position:[0,he-.04,0],material:c.bronze,raycast:H,children:o.jsx("sphereGeometry",{args:[.12,8,8]})}),o.jsx("mesh",{position:[st,he-.34,0],rotation:[0,0,Math.PI*.5],material:c.rosewood,raycast:H,children:o.jsx("cylinderGeometry",{args:[.045,.055,de,8]})}),o.jsx("mesh",{position:[B.armDir*(de+.06),he-.34,0],material:c.bronze,raycast:H,children:o.jsx("sphereGeometry",{args:[.075,8,8]})}),o.jsx("mesh",{position:[B.armDir*.44,he-.72,0],rotation:[0,0,B.armDir*-.75],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),o.jsx("mesh",{position:[st,fe,.03],material:B.mat,raycast:H,children:o.jsx("planeGeometry",{args:[B.w,B.h,10,18]})}),o.jsxs("group",{position:[B.armDir*(de-.04),he-.86,0],children:[o.jsx("mesh",{position:[0,.34,0],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.38,6]})}),o.jsx("mesh",{position:[0,.18,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.23,.12,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.17,.14,.34,6]})}),o.jsx("mesh",{position:[0,-.24,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.042,.24,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]})]},I)}),o.jsx("pointLight",{position:[0,5.2,.9],color:"#ffa244",intensity:5.1,distance:14,decay:2})]}),o.jsxs("group",{position:[re.x,-.35,re.z],rotation:[0,re.rotY,0],children:[o.jsx(ht,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:D("brochure")}),g?o.jsx("mesh",{geometry:g.geometry,material:g.material,scale:[1.04,.72,.94],raycast:H}):o.jsx(Ot,{parts:S.stoneBridge,materials:W,scale:[1.06,.75,.94]}),o.jsxs("group",{position:[0,5.02,0],scale:.86,children:[o.jsx("mesh",{position:[0,.16,0],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[2.25,.32,.68]})}),o.jsx("mesh",{position:[0,.38,0],material:c.rosewood,raycast:H,children:o.jsx("boxGeometry",{args:[1.55,.16,.38]})}),o.jsxs("group",{ref:t,position:[0,.62,0],children:[o.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((B,I)=>o.jsx("mesh",{position:[Math.sin(B)*1.34,Math.cos(B)*1.34,0],rotation:[0,0,-B],material:c.rosewood,raycast:H,children:o.jsx("boxGeometry",{args:[.1,2.72,.06]})},I)),we.map((B,I)=>{const Me=I%2===0?.015:-.015;return o.jsxs("group",{position:[0,0,Me],rotation:[0,0,-B],children:[o.jsx("mesh",{position:[0,.72,-.012],material:c.bambooRib,raycast:H,children:o.jsx("boxGeometry",{args:[.045,1.44,.024]})}),o.jsx("mesh",{geometry:x,position:[0,0,.012],material:z.fanEn[I],raycast:H}),o.jsx("mesh",{geometry:x,position:[0,0,-.012],rotation:[0,Math.PI,0],material:z.fanZh[I],raycast:H})]},I)})]})]}),[-3.15,3.15].map((B,I)=>{const Me=B<0?1:-1;return o.jsxs("group",{position:[B,4.55,1.38],children:[o.jsx("mesh",{position:[0,1.28,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.042,.062,2.56,8]})}),o.jsx("mesh",{position:[Me*.34,2.5,0],rotation:[0,0,Math.PI*.5],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.026,.034,.7,6]})}),o.jsxs("group",{position:[Me*.6,2,0],children:[o.jsx("mesh",{position:[0,.34,0],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),o.jsx("mesh",{position:[0,.18,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.22,.12,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.2,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]})]},I)}),o.jsx("pointLight",{position:[0,6.7,1.55],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),o.jsxs("group",{position:[ye.x,0,ye.z],rotation:[0,ye.rotY,0],children:[o.jsx(ht,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:D("linkedin")}),P?o.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:P.geometry,material:P.material,raycast:H}):o.jsx(Ot,{parts:S.corridorBridge,materials:W,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([B,I,Me],he)=>o.jsxs("group",{ref:de=>{U.current[he]=de},position:[B,I,Me],children:[o.jsx("mesh",{position:[0,-.22,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),o.jsx("mesh",{position:[0,-.52,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.15,.3,8]})}),o.jsx("mesh",{position:[0,-.8,0],material:c.crimson,raycast:H,children:o.jsx("boxGeometry",{args:[.065,.32,.02]})})]},he)),Fe.map((B,I)=>o.jsxs("group",{position:[B.x,4.46,0],scale:.72,children:[[-.58,.58].map((Me,he)=>o.jsx("mesh",{position:[Me,1.06,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},he)),o.jsx(Vt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:c.rosewood,silkMat:c.silkMount}),o.jsx("mesh",{position:[0,0,.06],material:B.mat,raycast:H,children:o.jsx("planeGeometry",{args:[1.42,1.42]})}),o.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:B.mat,raycast:H,children:o.jsx("planeGeometry",{args:[1.42,1.42]})}),o.jsx("mesh",{position:[0,-.94,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),o.jsx("mesh",{position:[0,-1.12,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},I)),[-3.85,3.85].map((B,I)=>o.jsxs("group",{position:[B,4.82,1.78],children:[o.jsx("mesh",{position:[0,.26,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]},I)),o.jsx("pointLight",{position:[0,4.1,.8],color:"#ffa244",intensity:5.1,distance:12,decay:2})]}),o.jsxs("group",{position:[be.x,0,be.z],rotation:[0,be.rotY,0],children:[o.jsx(ht,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:D("web")}),o.jsxs("group",{scale:1.06,children:[o.jsx(Ot,{parts:S.museumHall,materials:i}),o.jsx("mesh",{position:[-2.1,3.3,-3.32],material:z.webDesk,raycast:H,children:o.jsx("planeGeometry",{args:[4.3,2.5]})}),o.jsx("mesh",{position:[-2.1,3.3,-3.22],material:c.museumGlass,raycast:H,children:o.jsx("planeGeometry",{args:[4.34,2.54]})}),o.jsx("mesh",{position:[-7.65,3.26,-3.52],material:z.webMob,raycast:H,children:o.jsx("planeGeometry",{args:[1.48,2.42]})}),o.jsx("mesh",{position:[-7.65,3.26,-3.42],material:c.museumGlass,raycast:H,children:o.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:i.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:i.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:i.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:i.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:i.gardenBamboo}].map((B,I)=>o.jsxs("group",{position:B.pos,rotation:[0,I*.9,0],children:[o.jsx("mesh",{position:[0,B.h*.5,0],material:B.mat,raycast:H,children:o.jsx("planeGeometry",{args:[B.w,B.h]})}),o.jsx("mesh",{position:[0,B.h*.5,0],rotation:[0,Math.PI*.52,0],material:B.mat,raycast:H,children:o.jsx("planeGeometry",{args:[B.w,B.h]})})]},I))]})]})]})}const ea=xo.memo(Qs),ta=new po().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function oa({quality:e}){const{gl:s,scene:l,camera:n}=Kt(),d=A.useRef(),m=A.useMemo(()=>Fs(null),[]),f=A.useMemo(()=>As(),[]);A.useEffect(()=>{let u=!1,b=null;return new vs().load("assets/textures/jiangnan/water_ripple_normal.webp",r=>{if(u){r.dispose();return}r.wrapS=Ee,r.wrapT=Ee,r.colorSpace=Go,r.anisotropy=4,r.needsUpdate=!0,b=r,m.uniforms.uNormalMap.value=r,m.uniforms.uHasNormalMap.value=1}),()=>{u=!0,b&&b.dispose()}},[m]),A.useEffect(()=>()=>{m.dispose(),f.dispose()},[m,f]);const v=A.useMemo(()=>{if(e==="low")return null;const u=e==="high"?384:256,b=new xs(u,u,{minFilter:Zt,magFilter:Zt,format:ys,depthBuffer:!0,stencilBuffer:!1}),g=new ws;g.layers.set(1);const r=new pe,h=new pe,P=new pe,i=new po;return{rt:b,virtualCam:g,lookDir:r,target:h,up:P,reflMatrix:i}},[e]);A.useEffect(()=>(v?(m.uniforms.uReflectMap.value=v.rt.texture,m.uniforms.uUseReflect.value=1):(m.uniforms.uReflectMap.value=null,m.uniforms.uUseReflect.value=0),()=>{v&&v.rt.dispose()}),[v,m]);const w=e==="high"?520:e==="medium"?280:140,W=A.useMemo(()=>{const u=new go(.022,1.35),b=new bs;b.index=u.index,b.attributes.position=u.attributes.position;const g=new Float32Array(w*3),r=new Float32Array(w);for(let h=0;h<w;h++)g[h*3+0]=(Math.random()-.5)*68,g[h*3+1]=Math.random()*28,g[h*3+2]=(Math.random()-.5)*68,r[h]=15+Math.random()*8.5;return b.setAttribute("aOffset",new jt(g,3)),b.setAttribute("aSpeed",new jt(r,1)),b.instanceCount=w,u.dispose(),b},[w]);return A.useEffect(()=>()=>W.dispose(),[W]),St(u=>{const b=u.clock.elapsedTime;m.uniforms.uTime.value=b,f.uniforms.uTime.value=b,f.uniforms.uCamPos.value.copy(n.position);const g=m.uniforms.uBoatPos.value;for(let x=0;x<3;x++){const c=gt[x];c&&c.active?g[x].set(c.x,c.z,c.dirX,c.dirZ):g[x].set(0,999,0,-1)}if(!v||!d.current)return;const{rt:r,virtualCam:h,lookDir:P,target:i,up:S,reflMatrix:p}=v;h.fov=n.fov,h.aspect=n.aspect,h.near=n.near,h.far=Math.min(n.far,135),h.updateProjectionMatrix(),h.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(P),i.copy(n.position).add(P),i.y=-i.y,S.set(0,1,0).applyQuaternion(n.quaternion),S.y=-S.y,h.up.copy(S),h.lookAt(i),h.updateMatrixWorld(),h.updateMatrixWorld(!0),p.copy(ta),p.multiply(h.projectionMatrix),p.multiply(h.matrixWorldInverse),m.uniforms.uReflectMatrix.value.copy(p),d.current.visible=!1;const T=s.getRenderTarget();s.setRenderTarget(r),s.clear(),s.render(l,h),s.setRenderTarget(T),d.current.visible=!0}),o.jsx("group",{name:"CanalWaterAndRain",children:o.jsx("mesh",{ref:d,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:m,renderOrder:1,children:o.jsx("planeGeometry",{args:[360,640,1,1]})})})}Cs({maxConcurrent:6,maxRetries:1/0});function sa({ctrlRef:e,scrollEntered:s,onWaypointChange:l,onCruiseChange:n,onOverviewChange:d,onReady:m}){const{camera:f,gl:v}=Kt(),w=A.useRef({currentPos:new pe(...Ge.vista.pos),currentTarget:new pe(...Ge.vista.target),goalPos:new pe(...Ge.vista.pos),goalTarget:new pe(...Ge.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),W=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,u=()=>W()?210:250;A.useEffect(()=>{const i=()=>{if(typeof window>"u")return;const S=window.innerWidth/Math.max(1,window.innerHeight),p=S<1?Math.min(50,Math.max(43,Math.round(42/Math.pow(S,.24)))):42;Math.abs(f.fov-p)>.5&&(f.fov=p,f.updateProjectionMatrix())};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",i),()=>{window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i)}},[f]);const b=()=>{const i=w.current,S=i.goalPos.clone().sub(i.goalTarget);i.orbitRadius=Math.max(8,Math.min(u(),S.length())),i.orbitYaw=Math.atan2(S.x,S.z),i.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,S.y/i.orbitRadius)))},g=i=>{const S=Math.max(0,Math.min(1,(i.y-10)/60)),p=(W(),1),T=-84-S*95*p,x=76+S*100*p;i.z=Math.max(T,Math.min(x,i.z));const c=ce(i.z),z=i.x-c,L=Math.abs(z),_=24+S*125*p;L>_&&(i.x=c+Math.sign(z)*_);const F=Math.max(0,(Math.abs(i.x-c)-16)/22),C=F>0?4.5+F*24:2.2,t=Math.max(C,Ne(i.x,i.z)+1.6);i.y<t&&(i.y=t),i.y>155&&(i.y=155)},r=i=>{const S=Ge[i]||Ge.vista,p=new pe(...S.pos),T=new pe(...S.target);if(W()){const x=i==="overview"?1.16:i==="vista"?1.08:1.1,c=p.clone().sub(T).multiplyScalar(x);p.copy(T).add(c),g(p)}return{pos:p,target:T}};A.useEffect(()=>{const{pos:i,target:S}=r("vista"),p=w.current;p.currentPos.copy(i),p.currentTarget.copy(S),p.goalPos.copy(i),p.goalTarget.copy(S),f.position.copy(i),f.lookAt(S),b()},[f]),A.useImperativeHandle(e,()=>({playEntrance:()=>{const i=w.current;i.isCruise=!1,i.isOverview=!1;const{pos:S,target:p}=r("vista");i.currentPos.set(S.x,S.y+5.5,S.z+15),i.currentTarget.set(p.x,p.y+2.5,p.z),i.goalPos.copy(S),i.goalTarget.copy(p),i.isFlying=!0,b()},flyTo:i=>{const{pos:S,target:p}=r(i),T=w.current;T.isCruise=!1,T.isOverview=i==="overview",T.goalPos.copy(S),T.goalTarget.copy(p),T.isFlying=!0,b()},setCruise:i=>{const S=w.current;S.isOverview=!1,S.isCruise=i,i&&(S.isFlying=!1,S.cruiseT=0)},setOverview:i=>{const S=w.current;S.isCruise=!1,S.isOverview=i;const{pos:p,target:T}=r(i?"overview":"vista");S.goalPos.copy(p),S.goalTarget.copy(T),S.isFlying=!0,b()}}),[]),A.useEffect(()=>{const i=v.domElement;i.style.cursor="grab";const S=C=>{if(!s||C.button!==0)return;const t=w.current;t.isDragging=!0,t.lastX=C.clientX,t.lastY=C.clientY,t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,d&&d(!1)),b(),i.style.cursor="grabbing"},p=C=>{const t=w.current;if(!t.isDragging)return;const M=C.clientX-t.lastX,U=C.clientY-t.lastY;t.lastX=C.clientX,t.lastY=C.clientY,t.orbitYaw-=M*.0052,t.orbitPitch=Math.max(.06,Math.min(1.18,t.orbitPitch+U*.0042));const V=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*V*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*V*t.orbitRadius),g(t.goalPos)},T=()=>{w.current.isDragging=!1,i.style.cursor="grab"},x=C=>{if(!s)return;C.preventDefault();const t=w.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),b();const M=C.deltaY<0,U=Math.min(5.5,Math.abs(C.deltaY)*.022);if(M&&t.orbitRadius<=16){const J=t.goalTarget.clone().sub(t.goalPos);J.y*=.25,J.lengthSq()>1e-4&&(J.normalize().multiplyScalar(U),t.goalPos.z+J.z>-34&&(t.goalPos.add(J),t.goalTarget.add(J),t.goalPos.y=Math.max(4.6,t.goalPos.y),g(t.goalPos),b()));return}if(!M&&t.goalTarget.z<-12&&t.orbitRadius>=22){const J=t.goalPos.clone().sub(t.goalTarget);J.y*=.25,J.lengthSq()>1e-4&&(J.normalize().multiplyScalar(U),t.goalPos.add(J),t.goalTarget.add(J),t.goalTarget.z>-8&&(t.goalTarget.z=-8),g(t.goalPos),b());return}t.orbitRadius=Math.max(12,Math.min(u(),t.orbitRadius*(1+C.deltaY*.00105)));const V=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*V*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*V*t.orbitRadius),g(t.goalPos)};let c=0;const z=(C,t)=>Math.hypot(C.clientX-t.clientX,C.clientY-t.clientY),L=C=>{if(!s)return;const t=w.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,d&&d(!1)),b(),C.touches.length===1?(t.isDragging=!0,t.lastX=C.touches[0].clientX,t.lastY=C.touches[0].clientY,c=0):C.touches.length>=2&&(t.isDragging=!1,c=z(C.touches[0],C.touches[1]))},_=C=>{if(!s)return;const t=w.current;if(C.touches.length>=2&&c>0){C.preventDefault();const M=z(C.touches[0],C.touches[1]),U=c/Math.max(10,M);c=M,t.orbitRadius=Math.max(9,Math.min(u(),t.orbitRadius*U));const V=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*V*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*V*t.orbitRadius),g(t.goalPos)}},F=C=>{C.touches.length<2&&(c=0),C.touches.length===0&&(w.current.isDragging=!1)};return i.addEventListener("pointerdown",S),window.addEventListener("pointermove",p),window.addEventListener("pointerup",T),i.addEventListener("wheel",x,{passive:!1}),i.addEventListener("touchstart",L,{passive:!0}),i.addEventListener("touchmove",_,{passive:!1}),i.addEventListener("touchend",F,{passive:!0}),()=>{i.removeEventListener("pointerdown",S),window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",T),i.removeEventListener("wheel",x),i.removeEventListener("touchstart",L),i.removeEventListener("touchmove",_),i.removeEventListener("touchend",F)}},[v,s,n,d]);const h=A.useMemo(()=>{const i=[new pe(...Ge.vista.pos),...Pt.map(p=>new pe(...Ge[p].pos))],S=[new pe(...Ge.vista.target),...Pt.map(p=>new pe(...Ge[p].target))];return{pos:new fo(i),look:new fo(S)}},[]),P=A.useRef(-1);return St((i,S)=>{const p=w.current,T=Math.min(S,.05);if(p.isCruise){p.cruiseT=(p.cruiseT+T*.022)%1,h.pos.getPointAt(p.cruiseT,p.goalPos),h.look.getPointAt(p.cruiseT,p.goalTarget);const z=Math.min(Pt.length-1,Math.floor(p.cruiseT*Pt.length));z!==P.current&&(P.current=z,l&&l(Pt[z]))}const x=p.isDragging?11.5:p.isFlying?4.4:6,c=1-Math.exp(-x*T);p.currentPos.lerp(p.goalPos,c),p.currentTarget.lerp(p.goalTarget,c),f.position.set(p.currentPos.x,p.currentPos.y,p.currentPos.z),f.lookAt(p.currentTarget)}),null}function aa(){const{gl:e,scene:s,camera:l}=Kt(),n=A.useRef(!1);return A.useEffect(()=>{if(n.current)return;const d=setTimeout(()=>{if(!n.current){n.current=!0;try{e.compile(s,l)}catch{}}},180);return()=>clearTimeout(d)},[e,s,l]),null}class co extends xo.Component{constructor(s){super(s),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(s){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,s),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function uo({onMounted:e}){const s=A.useRef(!1);return A.useEffect(()=>{s.current||(s.current=!0,e())},[e]),null}function na({allMounted:e,coreFailed:s,onLoadProgress:l,onReady:n,onLoadIssue:d}){const m=A.useRef(!1),f=A.useRef(0),v=A.useRef(0),w=A.useRef(n),W=A.useRef(l),u=A.useRef(d);return A.useEffect(()=>{w.current=n,W.current=l,u.current=d},[n,l,d]),A.useEffect(()=>{const b=Ps,g=b.onProgress,r=b.onLoad,h=b.onError,P=(i,S,p,T=!1)=>{if(m.current&&!T)return;const x=performance.now();if(!T&&x-v.current<120)return;v.current=x;const c=Math.min(99,Math.max(0,Math.round(i)));c>f.current&&(f.current=c),W.current&&W.current({progress:T?100:f.current,loaded:S,total:p,active:!T})};return b.onProgress=(i,S,p)=>{try{typeof g=="function"&&g(i,S,p)}catch{}const T=p>0?S/p*95:0;P(T,S,p,!1)},b.onLoad=()=>{try{typeof r=="function"&&r()}catch{}P(98,1,1,!1)},b.onError=i=>{try{typeof h=="function"&&h(i)}catch{}},()=>{b.onProgress=g,b.onLoad=r,b.onError=h}},[]),A.useEffect(()=>{if(!e||m.current)return;const b=setTimeout(()=>{m.current||(m.current=!0,f.current=100,W.current&&W.current({progress:100,loaded:1,total:1,active:!1}),w.current&&w.current())},280);return()=>clearTimeout(b)},[e]),A.useEffect(()=>{s&&!m.current&&u.current&&u.current("failed")},[s]),A.useEffect(()=>{const b=setTimeout(()=>{!m.current&&!s&&u.current&&u.current("slow")},32e3);return()=>clearTimeout(b)},[s]),null}function ra(e,s=1){if(typeof window>"u")return 1;const l=e==="high"?21e5:e==="medium"?135e4:85e4,n=Math.max(1,window.innerWidth*window.innerHeight),d=Math.sqrt(l/n),m=e==="high"?1.65:e==="medium"?1.25:1,f=window.devicePixelRatio||1,v=Math.min(f,m,d)*s;return Math.max(.75,Math.min(1.65,Number(v.toFixed(2))))}const ia=A.forwardRef(function({quality:s,paused:l,scrollEntered:n,bridgeFanFlipped:d,onReady:m,onLoadProgress:f,onLoadIssue:v,onWaypointChange:w,onCruiseChange:W,onOverviewChange:u,onHoverArtifact:b,onClickArtifact:g,onAutoDowngrade:r},h){const P=A.useRef(null),i=A.useRef(!1),[S,p]=A.useState(1),[T,x]=A.useState({hills:"loading",exhibits:"loading",village:"loading"}),[c,z]=A.useState(!1),L=A.useMemo(()=>()=>x(D=>D.hills==="mounted"?D:{...D,hills:"mounted"}),[]),_=A.useMemo(()=>()=>x(D=>D.exhibits==="mounted"?D:{...D,exhibits:"mounted"}),[]),F=A.useMemo(()=>()=>x(D=>D.village==="mounted"?D:{...D,village:"mounted"}),[]),C=A.useMemo(()=>()=>x(D=>D.hills==="failed"?D:{...D,hills:"failed"}),[]),t=A.useMemo(()=>()=>x(D=>D.exhibits==="failed"?D:{...D,exhibits:"failed"}),[]),M=A.useMemo(()=>()=>x(D=>D.village==="failed"?D:{...D,village:"failed"}),[]);A.useEffect(()=>{if(c)return;if(T.hills!=="loading"||T.exhibits!=="loading"){z(!0);return}const D=setTimeout(()=>z(!0),2200);return()=>clearTimeout(D)},[c,T.hills,T.exhibits]);const U=T.hills==="failed"||T.exhibits==="failed",V=T.hills==="mounted"&&T.exhibits==="mounted"&&T.village!=="loading";A.useImperativeHandle(h,()=>({playEntrance:()=>P.current&&P.current.playEntrance(),flyTo:D=>P.current&&P.current.flyTo(D),setCruise:D=>P.current&&P.current.setCruise(D),setOverview:D=>P.current&&P.current.setOverview(D)}));const J=ra(s,S);return o.jsxs(Ms,{dpr:J,frameloop:l?"never":"always",shadows:!1,gl:{antialias:s!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.9,far:980,position:Ge.vista.pos},onCreated:({gl:D,scene:ee})=>{D.toneMapping=Ss,D.toneMappingExposure=.96,D.outputColorSpace=Te,ee.background=new Q("#c8d4d8"),ee.fog=new ks("#9fb2ba",95e-5)},children:[o.jsx(zs,{bounds:()=>[32,54],onChange:({factor:D})=>{s!=="low"&&p(.85+D*.15)},onDecline:()=>{if(i.current||s==="low")return;i.current=!0,r&&r(s==="high"?"medium":"low")}}),o.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:D=>D.layers.enable(1)}),o.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:D=>D.layers.enable(1)}),o.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:D=>D.layers.enable(1)}),o.jsx(sa,{ctrlRef:P,scrollEntered:n,onWaypointChange:w,onCruiseChange:W,onOverviewChange:u,onReady:m}),o.jsx(oa,{quality:s}),o.jsx(aa,{}),o.jsx(co,{name:"TaihuHills",onFail:C,children:o.jsxs(A.Suspense,{fallback:null,children:[o.jsx(Is,{quality:s}),o.jsx(uo,{onMounted:L})]})}),o.jsx(co,{name:"SevenExhibits",onFail:t,children:o.jsxs(A.Suspense,{fallback:null,children:[o.jsx(ea,{bridgeFanFlipped:d,onHoverArtifact:b,onClickArtifact:g}),o.jsx(uo,{onMounted:_})]})}),c&&o.jsx(co,{name:"SuzhouVillage",onFail:M,children:o.jsxs(A.Suspense,{fallback:null,children:[o.jsx(Ks,{quality:s}),o.jsx(uo,{onMounted:F})]})}),o.jsx(na,{allMounted:V,coreFailed:U,onLoadProgress:f,onReady:m,onLoadIssue:v})]})}),da=xo.memo(ia);export{da as default};
