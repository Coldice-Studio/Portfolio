import{F as as,I as ns,a as rs,C as Q,S as tt,V as ao,M as xo,b as he,B as is,D as _e,d as Te,e as Le,f as Bo,g as yo,u as eo,h as _t,r as _,E as ls,i as Ue,k as jo,L as qt,N as Do,P as cs,l as us,m as Se,n as wo,o as jt,j as o,p as Gt,q as et,O as gt,s as nt,t as Pe,v as $e,w as Wt,x as bo,y as We,z as st,A as ds,G as fs,T as ms,H as ps,J as Nt,K as go,Q as Ho,U as Yo,W as hs,X as To,Y as gs,Z as Lo,R as zo,$ as vs,a0 as xs,a1 as ys,a2 as ws,a3 as bs,a4 as zs,a5 as Ms,a6 as Ss,a7 as ks,a8 as Ps,a9 as Cs}from"./vendor-three-DnZUuzvn.js";import{A as Ft}from"./index-CceM-648.js";let Ro=!1;function Ws({maxConcurrent:e=6,maxRetries:s=1/0}={}){if(Ro||typeof window>"u")return;Ro=!0;let l=0;const n=[],d=()=>{for(;l<e&&n.length>0;){const u=n.shift();l+=1,u(()=>{l=Math.max(0,l-1),d()})}},m=u=>{n.push(u),d()},f=u=>typeof u=="string"&&u.length>0&&!u.startsWith("data:")&&!u.startsWith("blob:"),v=(u,b)=>{if(b<=0)return u;const p=u.includes("?")?"&":"?";return`${u}${p}_r=${b}`},w=(u,b)=>{const p=Math.min(4500,800*b)+Math.round(Math.random()*350);if(typeof navigator<"u"&&navigator.onLine===!1){const r=()=>{window.removeEventListener("online",r),setTimeout(u,300)};window.addEventListener("online",r);return}setTimeout(u,p)},W=u=>{if(!u||!u.prototype||!u.prototype.load)return;const b=u.prototype.load;u.prototype.load=function(r,g,P,i){if(!f(r))return b.call(this,r,g,P,i);const S=this;let h=0;const T=()=>{m(x=>{let c=!1;const M=(G,F)=>{c||(c=!0,x(),typeof G=="function"&&G(F))},L=v(r,h);try{b.call(S,L,G=>M(g,G),P,G=>{c||(c=!0,x(),h<s?(h+=1,w(T,h)):typeof i=="function"&&i(G))})}catch(G){c||(c=!0,x(),h<s?(h+=1,w(T,h)):typeof i=="function"&&i(G))}})};T()}};W(as),W(ns),W(rs)}const J=.92,js=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],Ts=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Io(e,s){if(s>=e[0][0])return e[0][1];const l=e.length-1;if(s<=e[l][0])return e[l][1];for(let n=0;n<l;n++){const d=e[n][0],m=e[n+1][0];if(s<=d&&s>=m){const f=(d-s)/(d-m),v=f<.14?.5*(f/.14)*(f/.14)*.28:f>.86?1-.5*((1-f)/.14)*((1-f)/.14)*.28:f;return e[n][1]+(e[n+1][1]-e[n][1])*v}}return e[l][1]}function Bt(e){return Io(js,e)}function Dt(e){return Io(Ts,e)}function ce(e){return .5*(Bt(e)+Dt(e))}function ke(e){return .5*(Dt(e)-Bt(e))}function $t(e){const l=ce(e-.6)-ce(e+.6);return Math.atan2(l,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function Ke(e,s){const l=Math.max(0,s),n=Math.min(1,l/10),d=n*n*(3-2*n),m=Math.sin(l*e.curveFreq+e.phase)-Math.sin(e.phase),f=Math.sin(l*e.curveFreq2+e.phase2)-Math.sin(e.phase2),v=Math.max(0,(l-18)/88),w=(e.outerSweep||0)*v*v;return e.z+d*(l*e.drift+e.curveAmp*m+e.curveAmp2*f+w)}function ht(e,s){const l=Math.max(0,s);if(l>=e.length)return 0;const n=1-.24*Math.min(1,l/(e.length*.72)),d=Math.sin(l*.11+e.phase*1.3)*e.widthWave,m=Math.max(.76,e.halfW*n+d),f=34;if(l>e.length-f){const v=Math.max(0,(e.length-l)/f),w=v*v*(3-2*v);return m*w}return m}const Qe=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function Mt(e,s){const l=Re[e.parentIdx],n=Ke(l,e.startD),d=Math.max(0,s-e.startD),m=d*d/(d+10),f=Math.sin(d*e.freq1+e.phase)-Math.sin(e.phase),v=Math.sin(d*e.freq2+e.phase2)-Math.sin(e.phase2),w=d/78,W=(e.outerSweep||0)*w*w;return n+e.dirZ*(m*e.forkSlope)+e.bendAmp*f+e.bendAmp2*v+W}function St(e,s){if(s>=e.endD)return 0;const l=Math.max(0,s-e.startD),n=1-.22*Math.min(1,l/((e.endD-e.startD)*.72)),d=Math.max(.62,e.halfW*n+Math.sin(l*.14+e.phase)*.1),m=28;if(s>e.endD-m){const f=Math.max(0,(e.endD-s)/m),v=f*f*(3-2*f);return d*v}return d}function no(e,s){const l=Re[e.parentIdx],n=ce(l.z),d=ke(l.z),m=Mt(e,s);return{x:n+l.side*(d+s),z:m,hw:St(e,s),side:l.side,d:s}}function lt(e,s,l,n=0){const d=Re[e],m=ce(d.z),f=ke(d.z),v=(s-m)*d.side-f;if(v>=-.8&&v<=d.length+n){const w=Ke(d,Math.max(0,v)),W=ht(d,Math.max(0,v));if(W>.08&&Math.abs(l-w)<=W+n)return!0}return!1}function ct(e,s,l,n=0){const d=Qe[e],m=Re[d.parentIdx],f=ce(m.z),v=ke(m.z),w=(s-f)*m.side-v;if(w>=d.startD-1&&w<=d.endD+n){const W=Math.max(d.startD,w),u=Mt(d,W),b=St(d,W);if(b>.08&&Math.abs(l-u)<=b+n)return!0}return!1}function pt(e,s,l=0){for(let n=0;n<Re.length;n++)if(lt(n,e,s,l))return!0;for(let n=0;n<Qe.length;n++)if(ct(n,e,s,l))return!0;return!1}function Oe(e,s){const l=Bt(s),n=Dt(s);if(e>=l&&e<=n)return-1.65;const d=e>n?e-n:l-e;if(d<=72)return J;const m=Math.min(1,(d-72)/18),f=m*m*(3-2*m),v=J*(1-f)+.52*f;if(d<=190)return v;const w=Math.min(1,(d-190)/85);return v+w*w*2.8}function le(e,s,l=5.4){const n=ce(e),d=ke(e),m=n+s*(d+l),f=$t(e),v=(s>0?-Math.PI*.5:Math.PI*.5)-f*.75,w=Oe(m,e);return{x:m,y:w,z:e,rotY:v,side:s}}function ro(e,s=5,l=5.2){const n=ce(e.z+l),d=ke(e.z+l);return[n-e.side*Math.min(d-1.8,3.6),s,e.z+l]}function Rs(){const s={...le(48,1,4.15),rotY:-.22},l=le(43.5,-1,2.55),n=le(26.5,1,2.45),d=le(1.5,-1,2.15),m=15,f={x:ce(m),y:0,z:m,rotY:-$t(m),side:0},v=-14.5,w={x:ce(v),y:.92,z:v,rotY:-$t(v),side:0},W=-43,u={x:ce(W),y:1.05,z:W,rotY:0,side:0};return{vista:{pos:[ce(60.5)+.3,5.8,60.5],target:[ce(15)-.6,3.8,-6],anchor:[ce(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[s.x-1.35,3.35,s.z+8.4],target:[s.x+.45,3.1,s.z+.4],anchor:[s.x,s.y,s.z],placement:s},codeVideo:{pos:ro(l,4.2,5.2),target:[l.x,3.4,l.z],anchor:[l.x,l.y,l.z],placement:l},expoVideo:{pos:ro(n,4.3,6.2),target:[n.x,3.85,n.z],anchor:[n.x,n.y,n.z],placement:n},poster:{pos:ro(d,4.9,8.2),target:[d.x,4.8,d.z],anchor:[d.x,d.y,d.z],placement:d},brochure:{pos:[f.x+.3,6.4,f.z+13.8],target:[f.x,5.6,f.z],anchor:[f.x,f.y,f.z],placement:f},linkedin:{pos:[w.x+.3,4.4,w.z+13],target:[w.x,3.7,w.z],anchor:[w.x,w.y,w.z],placement:w},web:{pos:[u.x-1.2,4.9,u.z+19.6],target:[u.x+.4,4.1,u.z-1.6],anchor:[u.x,u.y,u.z],placement:u}}}const Ge=Rs(),bt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],Mo=.0024,Be={skyZenith:new Q("#798f99"),skyMid:new Q("#94a8b1"),skyHorizon:new Q("#b3c3ca"),fogColor:new Q("#9fb2ba"),mistColor:new Q("#b4c4cb"),waterDeep:new Q("#142523"),waterMid:new Q("#223835"),waterSkyTint:new Q("#b6cad3")},rt=`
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
`;let io=null;function Eo(){if(io)return io;if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=64,e.height=64;const s=e.getContext("2d"),l=s.createRadialGradient(32,32,2,32,32,31);l.addColorStop(0,"rgba(255, 224, 158, 0.95)"),l.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),l.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),l.addColorStop(1,"rgba(220, 96, 24, 0.0)"),s.fillStyle=l,s.fillRect(0,0,64,64);const n=new yo(e);return n.colorSpace=Te,n.needsUpdate=!0,io=n,n}function to(e,{fogStart:s=20,fogEnd:l=305,waterDamp:n=.28,brightness:d=1.06,colorTint:m="#ffffff",plasterLift:f=1,bluestoneMap:v=null,floorBlendMaxY:w=-1,cacheKey:W="hy-ink-pbr-rain-v1"}={}){const u=e.clone();u.side=_e,u.fog=!1,u.metalnessMap=null,u.metalness=0,u.roughness=.88,u.envMapIntensity=1.65,u.map&&(u.map.colorSpace=Te,u.map.anisotropy=4,u.map.needsUpdate=!0),u.normalMap&&(u.normalScale=new Le(.88,.88));const b=!!(v&&w>0);return u.customProgramCacheKey=()=>b?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",u.onBeforeCompile=p=>{p.uniforms.uHyFogColor={value:Be.fogColor},p.uniforms.uHyFogStart={value:s},p.uniforms.uHyFogEnd={value:l},p.uniforms.uHyWaterDamp={value:n},p.uniforms.uHyBrightness={value:d},p.uniforms.uHyColorTint={value:new Q(m)},p.uniforms.uHyPlasterLift={value:f},p.uniforms.uHyFloorStoneMap={value:v||u.map},p.uniforms.uHyFloorMaxY={value:b?w:-99},p.uniforms.uHyStoneTint={value:new Q("#737a78")},p.vertexShader=p.vertexShader.replace("#include <common>",`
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
        `),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
        ${rt}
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
        `)},u.needsUpdate=!0,u}function Fs(e=null){return new tt({side:is,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:e},uHasSkyMap:{value:e?1:0},uZenith:{value:Be.skyZenith},uHorizon:{value:Be.skyHorizon},uFogColor:{value:Be.fogColor}},vertexShader:`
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
    `})}function mt({map:e=null,baseColor:s="#ffffff",uvScale:l=1,wetnessStrength:n=.36,mossTint:d="#3d4c41",aoStrength:m=.85,aoFloor:f=.48,fogStart:v=20,fogEnd:w=305,isInstanced:W=!1,worldTriplanar:u=!1,side:b=Bo}){const p={};return W&&(p.USE_INSTANCE_SEED=""),u&&(p.USE_WORLD_TRIPLANAR=""),new tt({side:b,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uBaseColor:{value:new Q(s)},uUvScale:{value:l},uWetness:{value:n},uMossTint:{value:new Q(d)},uAoStrength:{value:m},uAoFloor:{value:f},uFogColor:{value:Be.fogColor},uFogStart:{value:v},uFogEnd:{value:w}},defines:p,vertexShader:`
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
      ${rt}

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
    `})}function zt({map:e,tint:s="#5b6e56",swayAmp:l=.15,fogStart:n=20,fogEnd:d=280}){return new tt({side:_e,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:e},uTime:{value:0},uTint:{value:new Q(s)},uSwayAmp:{value:l},uFogColor:{value:Be.fogColor},uFogStart:{value:n},uFogEnd:{value:d}},vertexShader:`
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

      ${rt}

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
    `})}function lo({vegColor:e="#33423d",rockColor:s="#485654",crestColor:l="#5c6a6a",rockStrength:n=.48,footMinY:d=1.5,footMaxY:m=10.5,waistMinY:f=7,waistMaxY:v=18.5,wispOpacity:w=.32,wispSpeed:W=.007,layerFade:u=.08,brushScale:b=.042}){return new tt({uniforms:{uTime:{value:0},uVegColor:{value:new Q(e)},uRockColor:{value:new Q(s)},uCrestColor:{value:new Q(l)},uRockStrength:{value:n},uFogColor:{value:Be.fogColor},uCloudColor:{value:Be.mistColor},uFogDensity:{value:Mo},uFootMinY:{value:d},uFootMaxY:{value:m},uWaistMinY:{value:f},uWaistMaxY:{value:v},uWispOpacity:{value:w},uWispSpeed:{value:W},uLayerFade:{value:u},uBrushScale:{value:b}},vertexShader:`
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
      ${rt}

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
    `})}function ft(e,{side:s=Bo,softenAmount:l=.72,fogBoost:n=1.15,shade:d=.62,desat:m=.36,paperTint:f="#d8ceb8",opacity:v=1,circularMask:w=!1}={}){return new tt({side:s,transparent:v<.99||w,depthWrite:v>=.99&&!w,uniforms:{uMap:{value:e},uFogColor:{value:Be.fogColor},uFogDensity:{value:Mo},uSoftenAmount:{value:l},uFogBoost:{value:n},uShade:{value:d},uDesat:{value:m},uPaperTint:{value:new Q(f)},uHover:{value:0},uOpacity:{value:v},uCircular:{value:w?1:0}},vertexShader:`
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
      ${rt}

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
    `})}function co(e,{phase:s=0,swayAmp:l=.14,softenAmount:n=.5,fogBoost:d=1.05,shade:m=.72,desat:f=.24,paperTint:v="#ded6c3"}={}){return new tt({side:_e,uniforms:{uMap:{value:e},uTime:{value:0},uPhase:{value:s},uSwayAmp:{value:l},uFogColor:{value:Be.fogColor},uFogDensity:{value:Mo},uSoftenAmount:{value:n},uFogBoost:{value:d},uShade:{value:m},uDesat:{value:f},uPaperTint:{value:new Q(v)},uHover:{value:0}},vertexShader:`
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

      ${rt}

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
    `})}function Ut(e=.46,s=.008,l=!0){return new tt({transparent:!0,depthWrite:!1,side:_e,uniforms:{uTime:{value:0},uColor:{value:Be.mistColor},uOpacity:{value:e},uSpeed:{value:s},uPeriodic:{value:l?1:0}},vertexShader:`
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
    `})}function As(e=null){return new tt({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new xo},uNormalMap:{value:e},uHasNormalMap:{value:e?1:0},uBoatPos:{value:[new ao(0,999,0,-1),new ao(0,999,0,-1),new ao(0,999,0,-1)]},uDeepColor:{value:Be.waterDeep},uMidColor:{value:Be.waterMid},uSkyColor:{value:Be.waterSkyTint},uFogColor:{value:Be.fogColor}},vertexShader:`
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
      ${rt}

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
    `})}function _s(){return new tt({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new he},uColor:{value:new Q("#e6ecee")}},vertexShader:`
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
    `})}function Fo(e){const d=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],m=d.length-1,f=[],v=[],w=[],W=[],u=[];for(let r=0;r<=268;r++){const P=230+-590*(r/268),i=ce(P),S=ke(P);for(let h=0;h<=m;h++){const T=d[h],x=i+e*(S+T);let c;h===0?c=-1.65:h===1?c=-1.25:c=Oe(x,P),f.push(x,c,P);const M=h<=1?(c-J)/2.5:T/2.5,L=P/2.5;v.push(M,L),w.push(Math.max(0,T)),W.push(1)}}const b=m+1;for(let r=0;r<268;r++)for(let g=0;g<m;g++){const P=r*b+g,i=P+1,S=P+b,h=S+1;if(g>=2&&d[g]<=136){const T=.25*(f[P*3]+f[i*3]+f[S*3]+f[h*3]),x=.25*(f[P*3+2]+f[i*3+2]+f[S*3+2]+f[h*3+2]);if(pt(T,x,.65)||pt(f[P*3],f[P*3+2],.15)||pt(f[i*3],f[i*3+2],.15)||pt(f[S*3],f[S*3+2],.15)||pt(f[h*3],f[h*3+2],.15))continue}e>0?u.push(P,i,S,i,h,S):u.push(P,S,i,i,S,h)}const p=new nt;return p.setAttribute("position",new Pe(f,3)),p.setAttribute("uv",new Pe(v,2)),p.setAttribute("aBankDist",new Pe(w,1)),p.setAttribute("aCreekEdge",new Pe(W,1)),p.setIndex(u),p.computeVertexNormals(),p}function Ao(e){const d=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],m=d.length,f=[],v=[],w=[];for(let u=0;u<=96;u++){const p=51+-83*(u/96),r=ce(p),g=ke(p);for(let P=0;P<m;P++){const[i,S]=d[P],h=r+e*(g+i);f.push(h,S,p),v.push(P/(m-1),p/2.2)}}for(let u=0;u<96;u++){const b=51+-83*((u+.5)/96);let p=!1;for(let r=0;r<Re.length;r++){const g=Re[r];if(g.side===e&&Math.abs(b-g.z)<g.halfW+.35){p=!0;break}}if(!p)for(let r=0;r<m-1;r++){const g=u*m+r,P=g+1,i=g+m,S=i+1;e>0?w.push(g,P,i,P,S,i):w.push(g,i,P,P,i,S)}}const W=new nt;return W.setAttribute("position",new Pe(f,3)),W.setAttribute("uv",new Pe(v,2)),W.setIndex(w),W.computeVertexNormals(),W}function Ot(e,s,l){const n=Math.sin(e*127.1+s*311.7+l*74.7)*43758.5453;return n-Math.floor(n)}function Qt(e,s,l){const n=Math.floor(e),d=Math.floor(s),m=e-n,f=s-d,v=m*m*(3-2*m),w=f*f*(3-2*f),W=Ot(n,d,l),u=Ot(n+1,d,l),b=Ot(n,d+1,l),p=Ot(n+1,d+1,l);return W+(u-W)*v+(b-W)*w+(W-u-b+p)*v*w}function _o(e,s,l,n=4){let d=0,m=.5,f=1;for(let v=0;v<n;v++)d+=m*Qt(e*f,s*f,l+v*19.3),f*=2.04,m*=.5;return d}function uo(e,s,l,n=3){let d=0,m=.5,f=1;for(let v=0;v<n;v++){const w=Qt(e*f,s*f,l+v*23.7);d+=m*(1-Math.abs(w*2-1)),f*=2.06,m*=.5}return d}function Gs(){const e=[],s=[],l=[],n=[],d=[];let m=0;const f=(r,g,P=0)=>r>Bt(g)-P&&r<Dt(g)+P,v=(r,g,P,i,S=0,h=0,T=1,x=1)=>{const c=g[0]-r[0],M=g[2]-r[2],L=P[0]-r[0],G=P[2]-r[2],F=M*L-c*G,C=F>=0?[r,g,P,i]:[r,i,P,g],t=F>=0?[S,h,T,x]:[S,x,T,h];for(let z=0;z<4;z++){const N=C[z][0],O=C[z][1],X=C[z][2],D=ce(X),ee=ke(X),te=Math.max(0,Math.abs(N-D)-ee);e.push(N,O,X),s.push(te/2.5,X/2.5),l.push(te),n.push(t[z])}d.push(m,m+1,m+2,m,m+2,m+3),m+=4},w=(r,g,P)=>{const i=Math.max(0,Math.min(1,(P-r)/(g-r)));return i*i*(3-2*i)},W=4.15,u=78;for(let r=0;r<Re.length;r++){const g=Re[r],P=ce(g.z),i=ke(g.z);for(const S of[-1,1])for(let h=0;h<u;h++){const T=h/u*(g.length+2.5),x=(h+1)/u*(g.length+2.5),c=P+g.side*(i+T),M=P+g.side*(i+x),L=ht(g,T),G=ht(g,x),F=Ke(g,T)+S*(L>.08?L+.04:-.06),C=Ke(g,x)+S*(G>.08?G+.04:-.06),t=F+S*W,z=C+S*W,N=.5*(c+M),O=.5*(F+C),X=.5*(O+.5*(t+z));let D=f(N,O,.05);if(!D){for(let ie=0;ie<Qe.length;ie++)if(ct(ie,c,F,.38)||ct(ie,M,C,.38)||ct(ie,N,O,.38)||ct(ie,N,X,.05)){D=!0;break}}if(D)continue;const ee=w(42,58,T)*(L>.08?w(.08,.45,L):0),te=w(42,58,x)*(G>.08?w(.08,.45,G):0),oe=Oe(c,F)+.008,Ce=Oe(M,C)+.008,re=oe*(1-ee)+.07*ee,we=Ce*(1-te)+.07*te,ze=Oe(M,z)+.008,be=Oe(c,t)+.008;if(v([c,re,F],[M,we,C],[M,ze,z],[c,be,t],0,0,1,1),T>42&&L>.14&&G>.14){const ie=F-S*Math.min(.45,L*.42),Fe=C-S*Math.min(.45,G*.42);v([c,-.22,ie],[M,-.22,Fe],[M,we,C],[c,re,F],0,0,0,0)}}}const b=58;for(let r=0;r<Qe.length;r++){const g=Qe[r],P=Re[g.parentIdx],i=ce(P.z),S=ke(P.z);for(const h of[-1,1])for(let T=0;T<b;T++){const x=g.startD+T/b*(g.endD+2.5-g.startD),c=g.startD+(T+1)/b*(g.endD+2.5-g.startD),M=i+P.side*(S+x),L=i+P.side*(S+c),G=St(g,x),F=St(g,c),C=Mt(g,x)+h*(G>.08?G+.04:-.06),t=Mt(g,c)+h*(F>.08?F+.04:-.06),z=C+h*W,N=t+h*W,O=.5*(M+L),X=.5*(C+t),D=.5*(X+.5*(z+N));let ee=f(O,X,.05);if(!ee){for(let Fe=0;Fe<Re.length;Fe++)if(lt(Fe,M,C,.38)||lt(Fe,L,t,.38)||lt(Fe,O,X,.38)||lt(Fe,O,D,.05)){ee=!0;break}}if(ee)continue;const te=w(42,58,x)*(G>.08?w(.08,.42,G):0),oe=w(42,58,c)*(F>.08?w(.08,.42,F):0),Ce=Oe(M,C)+.008,re=Oe(L,t)+.008,we=Ce*(1-te)+.07*te,ze=re*(1-oe)+.07*oe,be=Oe(L,N)+.008,ie=Oe(M,z)+.008;if(v([M,we,C],[L,ze,t],[L,be,N],[M,ie,z],0,0,1,1),x>42&&G>.14&&F>.14){const Fe=C-h*Math.min(.4,G*.42),Ie=t-h*Math.min(.4,F*.42);v([M,-.22,Fe],[L,-.22,Ie],[L,ze,t],[M,we,C],0,0,0,0)}}}const p=new nt;return p.setAttribute("position",new Pe(e,3)),p.setAttribute("uv",new Pe(s,2)),p.setAttribute("aBankDist",new Pe(l,1)),p.setAttribute("aCreekEdge",new Pe(n,1)),p.setIndex(d),p.computeVertexNormals(),p}function Bs(){const e=[],s=[],l=[];let n=0;const d=(P,i,S,h,T=0)=>{let x=[P,i,S,h];if(T!==0){const c=i[0]-P[0],M=i[1]-P[1],L=S[0]-P[0],G=S[1]-P[1];(c*G-M*L)*T<0&&(x=[P,h,S,i])}for(let c=0;c<4;c++)e.push(x[c][0],x[c][1],x[c][2]),s.push((x[c][0]+x[c][2])*.36,x[c][1]*.45);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},m=(P,i,S,h)=>{const T=i[0]-P[0],x=i[2]-P[2],c=S[0]-P[0],M=S[2]-P[2],G=x*c-T*M>=0?[P,i,S,h]:[P,h,S,i];for(let F=0;F<4;F++)e.push(G[F][0],G[F][1],G[F][2]),s.push(G[F][0]*.42,G[F][2]*.42);l.push(n,n+1,n+2,n,n+2,n+3),n+=4},f=(P,i,S,h,T,x)=>{m([P,h,T],[P,h,x],[i,h,x],[i,h,T]),d([P,S,x],[i,S,x],[i,h,x],[P,h,x]),d([i,S,T],[P,S,T],[P,h,T],[i,h,T]),d([i,S,x],[i,S,T],[i,h,T],[i,h,x]),d([P,S,T],[P,S,x],[P,h,x],[P,h,T])},v=36,w=.28,W=44,u=-1.25,b=.945;for(let P=0;P<Re.length;P++){const i=Re[P],S=ce(i.z),h=ke(i.z),T=Math.min(i.length,W);for(const z of[-1,1])for(let N=0;N<v;N++){const O=N/v*T,X=(N+1)/v*T,D=S+i.side*(h+O),ee=S+i.side*(h+X),te=Ke(i,O)+z*ht(i,O),oe=Ke(i,X)+z*ht(i,X),Ce=te+z*w,re=oe+z*w,we=.5*(D+ee),ze=.5*(te+oe);let be=!1;for(let ie=0;ie<Qe.length;ie++)if(ct(ie,D,te,.32)||ct(ie,ee,oe,.32)||ct(ie,we,ze,.32)){be=!0;break}be||(d([D,u,te],[ee,u,oe],[ee,b,oe],[D,b,te],-z),m([D,b,te],[ee,b,oe],[ee,b,re],[D,b,Ce]))}const x=S+i.side*(h+.35),c=S+i.side*(h+2.85),M=Math.min(x,c),L=Math.max(x,c),G=ht(i,1.5)+1.25,F=Ke(i,1.5),C=12,t=.96;for(let z=0;z<C;z++){const N=z/C,O=(z+1)/C,X=F-G+N*G*2,D=F-G+O*G*2,ee=.5*(N+O),te=Math.sin(ee*Math.PI),oe=J+.04+te*t,Ce=.28+(1-te)*.22;f(M,L,oe-Ce,oe,X,D),f(M,M+.22,oe,oe+.54,X,D),f(L-.22,L,oe,oe+.54,X,D)}}const p=24,r=.24;for(let P=0;P<Qe.length;P++){const i=Qe[P],S=Re[i.parentIdx],h=ce(S.z),T=ke(S.z),x=Math.min(i.endD,W);if(!(x<=i.startD+1))for(const c of[-1,1])for(let M=0;M<p;M++){const L=i.startD+M/p*(x-i.startD),G=i.startD+(M+1)/p*(x-i.startD),F=h+S.side*(T+L),C=h+S.side*(T+G),t=Mt(i,L)+c*St(i,L),z=Mt(i,G)+c*St(i,G),N=t+c*r,O=z+c*r,X=.5*(F+C),D=.5*(t+z);let ee=!1;for(let te=0;te<Re.length;te++)if(lt(te,F,t,.32)||lt(te,C,z,.32)||lt(te,X,D,.32)){ee=!0;break}ee||(d([F,u,t],[C,u,z],[C,b-.015,z],[F,b-.015,t],-c),m([F,b-.015,t],[C,b-.015,z],[C,b-.015,O],[F,b-.015,N]))}}const g=new nt;return g.setAttribute("position",new Pe(e,3)),g.setAttribute("uv",new Pe(s,2)),g.setIndex(l),g.computeVertexNormals(),g}function Ds(){return new tt({uniforms:{uTime:{value:0},uFogColor:{value:new Q(Be.mist)}},vertexShader:`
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

      ${rt}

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
    `,depthWrite:!0,transparent:!1})}function fo({radius:e=210,radialDepth:s=46,segsTheta:l=104,segsR:n=8,baseY:d=-2.2,centerZ:m=-35,frontPeakH:f=36,sidePeakH:v=22,backPeakH:w=24,peaks:W=[],noiseAmp:u=5.2,ridgeAmp:b=3.8,seed:p=11}){const r=[],g=[],P=[],i=new Float32Array(l+1);for(let F=0;F<=l;F++){const C=F===l?0:F/l*Math.PI*2,t=Math.cos(C),z=Math.sin(C),N=Math.pow(Math.max(0,t),1.6),O=Math.pow(Math.max(0,-t),1.4),X=Math.pow(Math.abs(z),1.4);let D=v*X+f*.44*N+w*.72*O+5.5;for(let re=0;re<W.length;re++){const we=W[re];let ze=C-we.ang;for(;ze>Math.PI;)ze-=Math.PI*2;for(;ze<-Math.PI;)ze+=Math.PI*2;const be=ze<0?1:we.skew||.86,ie=ze*be/we.w;D+=we.h*Math.exp(-ie*ie*.5)}const ee=Math.sin(C*3+p*1.1)*(u*.42)+Math.cos(C*5-p*.7)*(u*.3)+Math.sin(C*7+p*2.3)*(u*.18),te=(_o(t*3.2+p*.3,z*3.2-p*.2,p,4)-.5)*(u*1.45),oe=(uo(t*6.2+1.2,z*6.2-.9,p+31,3)-.45)*(b*1.25),Ce=(uo(t*14-.8,z*14+1.4,p+73,2)-.48)*(b*.42);i[F]=Math.max(3.5,D+ee+te+oe+Ce)}for(let F=0;F<=n;F++){const C=F/n,t=(C-.5)*s,z=Math.pow(Math.sin(C*Math.PI),.76);for(let N=0;N<=l;N++){const O=N===l?0:N/l*Math.PI*2,X=Math.cos(O),D=Math.sin(O),ee=Math.sin(O*4+p)*(s*.22)+(Qt(X*3.2+p,D*3.2,p)-.5)*(s*.18),te=e+t+ee,oe=te*D,Ce=m-te*X,re=i[N],we=(_o(X*5.2+C*1.4,D*5.2-C*1.1,p+53,3)-.5)*2,ze=(uo(X*7.5+C*1.8,D*7.5,p+89,2)-.45)*(b*.85),be=Math.max(0,re*z+(we*1.9+ze)*z),ie=d+be;r.push(oe,ie,Ce);const Fe=Math.max(0,Math.min(1,be/Math.max(4,re))),Ie=Math.max(0,Math.min(1,.5-we*.52)),A=Math.max(.52,Math.min(1,.7+Fe*.26-Math.max(0,-we)*.16));g.push(Fe,Ie,A)}}const S=l+1;for(let F=0;F<n;F++)for(let C=0;C<l;C++){const t=F*S+C,z=t+1,N=t+S,O=N+1;P.push(t,z,N,z,O,N)}const h=new nt;h.setAttribute("position",new Pe(r,3)),h.setAttribute("color",new Pe(g,3)),h.setIndex(P),h.computeVertexNormals();const T=[],x=[],c=[],M=Math.max(7.5,f*.28),L=Math.max(8,Math.round(2*Math.PI*e/96));for(let F=0;F<=l;F++){const C=F===l?0:F/l*Math.PI*2,t=Math.cos(C),z=Math.sin(C),N=Math.sin(C*4+p)*(s*.22)+(Qt(t*3.2+p,z*3.2,p)-.5)*(s*.18),O=e+N,X=O*z,D=m-O*t,ee=d+i[F],te=F/l*L;T.push(X,ee-M*.34,D),x.push(te,0),T.push(X,ee+M*.66,D),x.push(te,1)}for(let F=0;F<l;F++){const C=F*2,t=C+1,z=C+2,N=C+3;c.push(C,z,t,t,z,N)}const G=new nt;return G.setAttribute("position",new Pe(T,3)),G.setAttribute("uv",new Pe(x,2)),G.setIndex(c),G.computeVertexNormals(),{geo:h,canopyGeo:G}}function mo(e,s,l,n=-30,d=72){const m=[],f=[],v=[];for(let W=0;W<=d;W++){const u=W/d,b=u*Math.PI*2,p=Math.sin(b)*e,r=n-Math.cos(b)*e;m.push(p,s,r),f.push(u,0),m.push(p,l,r),f.push(u,1)}for(let W=0;W<d;W++){const u=W*2,b=u+1,p=u+2,r=u+3;v.push(u,p,b,b,p,r)}const w=new nt;return w.setAttribute("position",new Pe(m,3)),w.setAttribute("uv",new Pe(f,2)),w.setIndex(v),w}function Hs({position:e=[-64,17.5,-235]}){const s=_.useMemo(()=>{const m=mt({baseColor:"#8c9394",wetnessStrength:.12,aoStrength:.35,aoFloor:.72}),f=mt({baseColor:"#3c4547",wetnessStrength:.12,aoStrength:.35,aoFloor:.68});return{body:m,eave:f}},[]);_.useEffect(()=>()=>{s.body.dispose(),s.eave.dispose()},[s]);const l=[{y:0,rWall:2.35,hWall:3.1,rEave:3.55,hEave:1.05},{y:3.6,rWall:2.02,hWall:2.7,rEave:3.12,hEave:.96},{y:6.7,rWall:1.72,hWall:2.4,rEave:2.7,hEave:.88},{y:9.5,rWall:1.44,hWall:2.1,rEave:2.32,hEave:.82},{y:12,rWall:1.18,hWall:1.8,rEave:1.98,hEave:.76}],n=m=>{if(!m.attributes.color){const f=new Float32Array(m.attributes.position.count*3).fill(1);m.setAttribute("color",new bo(f,3))}return m},d=_.useMemo(()=>{const m=[];for(const v of l){const w=n(new $e(v.rWall*.94,v.rWall,v.hWall,8));w.translate(0,v.y+v.hWall*.5,0),m.push({geo:w,mat:s.body});const W=n(new Wt(v.rEave,v.hEave,8));W.translate(0,v.y+v.hWall+v.hEave*.36,0),m.push({geo:W,mat:s.eave})}const f=n(new Wt(.24,3.4,6));return f.translate(0,15.8,0),m.push({geo:f,mat:s.eave}),m},[s]);return _.useEffect(()=>()=>{d.forEach(m=>m.geo.dispose())},[d]),o.jsx("group",{position:e,name:"DistantSuzhouPagoda",children:d.map((m,f)=>o.jsx("mesh",{geometry:m.geo,material:m.mat,castShadow:!1,receiveShadow:!1},f))})}function Ys(){const e=[],s=[],l=[],n=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let d=0;for(let f=0;f<n.length;f++){const v=n[f],w=Math.cos(v.ang),W=Math.sin(v.ang),u=-W,b=w,p=v.w*.5,r=v.h*.52,g=v.lean*.38;e.push(v.ox-u*p,0,v.oz-b*p,v.ox+u*p,0,v.oz+b*p,v.ox+w*g-u*p*.65,r,v.oz+W*g-b*p*.65,v.ox+w*g+u*p*.65,r,v.oz+W*g+b*p*.65,v.ox+w*v.lean,v.h,v.oz+W*v.lean),s.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),l.push(d+0,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4),d+=5}const m=new nt;return m.setAttribute("position",new Pe(e,3)),m.setAttribute("color",new Pe(s,3)),m.setIndex(l),m.computeVertexNormals(),m}function Ls(){return new tt({side:_e,uniforms:{uTime:{value:0},uRootColor:{value:new Q("#1c261c")},uTipColor:{value:new Q("#3c4d39")},uDryTipColor:{value:new Q("#515c45")},uFogColor:{value:Be.fogColor}},vertexShader:`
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

      ${rt}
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
    `})}function Is(e,s){const l=e==="low",n=Ys(),d=[];let m=20261221;const f=()=>{m=m+1831565813|0;let r=Math.imul(m^m>>>15,1|m);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296},v=l?130:280;for(let r=0;r<v;r++){const g=r%2===0?-1:1,i=f()<.68?48+f()*16.5:64.5+f()*14,S=.75+Math.pow(f(),.85)*24.5;if(i<51.5&&S>2.2&&S<19.5&&f()<.62)continue;const h=ce(i),T=ke(i),x=h+g*(T+S),c=.85+f()*.95;d.push({x,y:J-.02,z:i,rotY:f()*Math.PI*2,sx:c,sy:c*(.85+f()*.55),sz:c,seed:f()})}const w=l?65:150;for(let r=0;r<w;r++){const g=r%2===0?-1:1,P=54-f()*145,i=46+f()*12,S=ce(P),h=ke(P),T=S+g*(h+i),x=1.05+f()*1.1;d.push({x:T,y:Oe(T,P)-.02,z:P,rotY:f()*Math.PI*2,sx:x,sy:x*(.9+f()*.55),sz:x,seed:f()})}const W=l?120:340;for(let r=0;r<W;r++){const g=r%2===0?-1:1,P=95-f()*255,i=60+Math.pow(f(),.82)*88,S=ce(P),h=ke(P),T=S+g*(h+i),x=1.65+f()*1.85;d.push({x:T,y:Oe(T,P)-.04,z:P,rotY:f()*Math.PI*2,sx:x*1.25,sy:x*(.75+f()*.55),sz:x*1.25,seed:f()})}const u=new Float32Array(d.length);for(let r=0;r<d.length;r++)u[r]=d[r].seed;n.setAttribute("aSeed",new Gt(u,1));const b=new et(n,s,d.length);b.frustumCulled=!1,b.castShadow=!1,b.receiveShadow=!1;const p=new gt;for(let r=0;r<d.length;r++){const g=d[r];p.position.set(g.x,g.y,g.z),p.rotation.set(0,g.rotY,0),p.scale.set(g.sx,g.sy,g.sz),p.updateMatrix(),b.setMatrixAt(r,p.matrix)}return b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),{mesh:b,geo:n}}function Es({quality:e}){const{gl:s,scene:l}=eo(),n=_t({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});_.useMemo(()=>{n.skyMap.colorSpace=Te,n.skyMap.mapping=ls,n.skyMap.wrapS=Ue,n.skyMap.wrapT=jo,n.skyMap.generateMipmaps=!1,n.skyMap.minFilter=qt,n.skyMap.magFilter=qt,n.skyMap.needsUpdate=!0,n.canopyBand.colorSpace=Te,n.canopyBand.wrapS=Ue,n.canopyBand.wrapT=jo,n.canopyBand.needsUpdate=!0,[n.riceMap,n.pondMap].forEach(r=>{r.colorSpace=Te,r.wrapS=Ue,r.wrapT=Ue,r.anisotropy=4,r.needsUpdate=!0}),n.pondMask.colorSpace=Do,n.pondMask.wrapS=Ue,n.pondMask.wrapT=Ue,n.pondMask.anisotropy=4,n.pondMask.needsUpdate=!0},[n]),_.useEffect(()=>{if(!s||!l||!n.skyMap)return;const r=new cs(s);r.compileEquirectangularShader();const g=r.fromEquirectangular(n.skyMap),P=l.environment;return l.environment=g.texture,l.environmentIntensity=1.18,r.dispose(),()=>{l.environment===g.texture&&(l.environment=P||null),g.dispose()}},[s,l,n.skyMap]);const d=_.useMemo(()=>Fs(n.skyMap),[n.skyMap]);_.useEffect(()=>()=>d.dispose(),[d]);const m=_.useMemo(()=>Ls(),[]),f=_.useMemo(()=>Is(e,m),[e,m]),v=_.useMemo(()=>({west:Fo(-1),east:Fo(1),curbWest:Ao(-1),curbEast:Ao(1),sideGroundCollar:Gs(),sideQuaysAndBridges:Bs()}),[]),w=_.useMemo(()=>{[n.street,n.cobble,n.grass,n.map,n.normalMap,n.roughnessMap].forEach(g=>{g.wrapS=Ue,g.wrapT=Ue,g.anisotropy=4,g.needsUpdate=!0}),n.street.colorSpace=Te,n.cobble.colorSpace=Te,n.grass.colorSpace=Te,n.map.colorSpace=Te;const r=new us({map:n.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:_e});return r.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",r.onBeforeCompile=g=>{g.uniforms.uRoadFogColor={value:Be.fogColor},g.uniforms.uCobbleMap={value:n.cobble},g.uniforms.uGrassMap={value:n.grass},g.uniforms.uRiceMap={value:n.riceMap},g.uniforms.uPondMap={value:n.pondMap},g.uniforms.uPondMask={value:n.pondMask},g.vertexShader=g.vertexShader.replace("#include <common>",`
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
          `),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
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
          ${rt}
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
          `)},r.needsUpdate=!0,r},[n]),W=_.useMemo(()=>{const r=new Se({color:"#adb3ad",map:n.map,normalMap:n.normalMap,normalScale:new Le(1,1),roughnessMap:n.roughnessMap,roughness:.74,metalness:0,fog:!0,side:_e});return r.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",r.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[n]),u=_.useMemo(()=>{const r=fo({radius:248,radialDepth:76,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),g=fo({radius:332,radialDepth:92,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),P=fo({radius:425,radialDepth:108,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),i=lo({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),S=lo({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),h=lo({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:r.geo,canopyGeo:null,mat:i,canopyMat:null,pos:[0,0,0]},{geo:g.geo,canopyGeo:null,mat:S,canopyMat:null,pos:[0,0,0]},{geo:P.geo,canopyGeo:null,mat:h,canopyMat:null,pos:[0,0,0]}]},[n.canopyBand]),b=_.useMemo(()=>Ds(),[]);_.useEffect(()=>()=>{b.dispose(),v.sideGroundCollar.dispose(),v.sideQuaysAndBridges.dispose()},[b,v]);const p=_.useMemo(()=>{const r={geo:mo(148,.5,18,-28,64),mat:Ut(.04,.005,!0)},g={geo:mo(274,1.5,29,-30,72),mat:Ut(.22,.0055,!0)},P={geo:mo(358,3,40,-30,72),mat:Ut(.26,-.0045,!0)},i={geo:new wo(110,22),mat:Ut(.58,.009,!1),pos:[0,9.5,-142]};return[r,g,P,i]},[]);return _.useEffect(()=>()=>{p.forEach(r=>{r.geo.dispose(),r.mat.dispose()})},[p]),jt(r=>{const g=r.clock.elapsedTime;d.uniforms.uTime.value=g,m.uniforms.uTime.value=g,b.uniforms.uTime.value=g;for(let P=0;P<u.length;P++)u[P].mat.uniforms.uTime.value=g;for(let P=0;P<p.length;P++)p[P].mat.uniforms.uTime.value=g}),o.jsxs("group",{name:"TaihuHillsAndSky",children:[o.jsx("mesh",{material:d,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:r=>r.layers.enable(1),children:o.jsx("sphereGeometry",{args:[90,32,20]})}),o.jsx("mesh",{geometry:v.west,material:w,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.east,material:w,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.curbWest,material:W,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.curbEast,material:W,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.sideGroundCollar,material:w,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:v.sideQuaysAndBridges,material:W,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("primitive",{object:f.mesh}),u.map((r,g)=>o.jsxs("group",{position:r.pos,children:[o.jsx("mesh",{geometry:r.geo,material:r.mat,castShadow:!1,receiveShadow:!1,onUpdate:P=>P.layers.enable(1)}),r.canopyGeo&&r.canopyMat&&o.jsx("mesh",{geometry:r.canopyGeo,material:r.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:P=>P.layers.enable(1)})]},g)),p.map((r,g)=>o.jsx("mesh",{geometry:r.geo,material:r.mat,position:r.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},g)),o.jsx(Hs,{position:[-64,17.5,-235]})]})}const Ye="assets/draco/";function vo(e){let s=null;return e.traverse(l=>{!s&&l.isMesh&&l.geometry&&(s={geometry:l.geometry,material:l.material})}),s}function Ns(e){let s=e>>>0;return function(){s|=0,s=s+1831565813|0;let l=Math.imul(s^s>>>15,1|s);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}function Us(e=1,s=1,l=2,n=!1){const d=[],m=[],f=[];let W=0;for(let b=0;b<l;b++){const p=b/l*Math.PI+(b===1?.14:0),r=Math.cos(p),g=Math.sin(p);for(let i=0;i<=4;i++){const S=i/4,h=S*s;for(let T=0;T<=4;T++){const x=T/4,c=(x-.5)*e,M=Math.sin(x*Math.PI)*.12*e+Math.sin(S*Math.PI)*.06*s,L=c*r-M*g,G=c*g+M*r;d.push(L,h,G),m.push(x,S)}}const P=5;for(let i=0;i<4;i++)for(let S=0;S<4;S++){const h=W+i*P+S,T=h+1,x=h+P,c=x+1;f.push(h,T,x,T,c,x)}W+=5*5}if(n){const p=[{baseY:s*.48,domeH:s*.24,span:e*1.02,rot:0},{baseY:s*.66,domeH:s*.22,span:e*.86,rot:.78}];for(const r of p){const g=Math.cos(r.rot),P=Math.sin(r.rot);for(let S=0;S<=4;S++){const h=S/4;for(let T=0;T<=4;T++){const x=T/4,c=(x-.5)*r.span,M=(h-.5)*r.span,L=c*g-M*P,G=c*P+M*g,F=Math.min(1,Math.hypot(x-.5,h-.5)*1.45),C=r.baseY+Math.cos(F*Math.PI*.5)*r.domeH;d.push(L,C,G),m.push(.08+x*.84,.34+h*.6)}}const i=5;for(let S=0;S<4;S++)for(let h=0;h<4;h++){const T=W+S*i+h,x=T+1,c=T+i,M=c+1;f.push(T,c,x,x,c,M)}W+=5*5}}const u=new nt;return u.setAttribute("position",new Pe(d,3)),u.setAttribute("uv",new Pe(m,2)),u.setIndex(f),u}function je(e,s=.52,l=1){const n=e.attributes.position;e.computeBoundingBox();const d=e.boundingBox.min.y,m=Math.max(d+1e-4,e.boundingBox.max.y),f=new Float32Array(n.count*3);for(let v=0;v<n.count;v++){const w=(n.getY(v)-d)/(m-d),W=s+(l-s)*Math.pow(Math.max(0,Math.min(1,w)),.7);f[v*3]=W,f[v*3+1]=W,f[v*3+2]=W}return e.setAttribute("color",new bo(f,3)),e}const Go=[new Q("#e8e6de"),new Q("#dbd8ce"),new Q("#cfd2cc"),new Q("#e2ddd1"),new Q("#c8cbc5"),new Q("#d6d1c6"),new Q("#e4e2da"),new Q("#d1d3cd"),new Q("#cac7bd")];let Zt=null;function Os(){if(Zt)return Zt;const e=document.createElement("canvas");e.width=128,e.height=128;const s=e.getContext("2d"),l=s.createRadialGradient(64,64,16,64,64,62);l.addColorStop(0,"rgba(28, 34, 32, 0.54)"),l.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),l.addColorStop(1,"rgba(28, 34, 32, 0.0)"),s.fillStyle=l,s.fillRect(0,0,128,128);const n=new yo(e);return n.colorSpace=Te,Zt=new Lo({map:n,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Zt}function Xe({gltfScene:e,placements:s,cacheKey:l,waterDamp:n=.24,brightness:d=1.12,sinkOffset:m=.05,addFoundationPlinth:f=!1,addContactShadow:v=!1,plinthMat:w=null,bluestoneMap:W=null,floorBlendMaxY:u=-1,overrideMaterial:b=null}){const p=_.useMemo(()=>{const r=vo(e);if(!r||!s.length)return null;r.geometry.boundingBox||r.geometry.computeBoundingBox(),r.geometry.boundingSphere||r.geometry.computeBoundingSphere();const g=r.geometry.boundingBox,P=g?g.min.y:0,i=g?g.max.x-g.min.x:10,S=g?g.max.y-g.min.y:8,h=g?g.max.z-g.min.z:10,T=r.geometry.boundingSphere?r.geometry.boundingSphere.radius:Math.hypot(i,S,h)*.5,x=to(b||r.material,{fogStart:66,fogEnd:305,waterDamp:n,brightness:d,bluestoneMap:W,floorBlendMaxY:u,cacheKey:l}),c=Array.from({length:12},(t,z)=>({list:[],reflect:z<2}));for(let t=0;t<s.length;t++){const z=s[t],N=(z.side!==void 0?z.side>0:z.x>=0)?1:0,O=z.z>=10?0:z.z>=-50?2:4,X=z.tier!==void 0&&z.tier>=2?6:0;c[X+O+N].list.push({p:z,origIdx:t})}const M=[],L=[x],G=v?new wo(1,1):null;G&&(G.rotateX(-Math.PI*.5),L.push(G));const F=f&&w?new st(1,1,1):null;F&&L.push(F);const C=new gt;for(let t=0;t<c.length;t++){const z=c[t];if(!z.list.length)continue;const N=new et(r.geometry,x,z.list.length);N.castShadow=!1,N.receiveShadow=!1,z.reflect&&N.layers.enable(1);const O=G?new et(G,Os(),z.list.length):null;O&&(O.castShadow=!1,O.receiveShadow=!1,O.renderOrder=2);const X=F?new et(F,w,z.list.length):null;X&&(X.castShadow=!1,X.receiveShadow=!1,z.reflect&&X.layers.enable(1));let D=1/0,ee=-1/0,te=1/0,oe=-1/0,Ce=1/0,re=-1/0,we=1;for(let Ie=0;Ie<z.list.length;Ie++){const{p:A,origIdx:K}=z.list[Ie],de=A.y!==void 0?A.y:J,ge=de-P*A.sy-m;C.position.set(A.x,ge,A.z),C.rotation.set(0,A.rotY,0),C.scale.set(A.sx,A.sy,A.sz),C.updateMatrix(),N.setMatrixAt(Ie,C.matrix),N.setColorAt(Ie,Go[K%Go.length]);const me=Math.max(A.sx,A.sy,A.sz);if(me>we&&(we=me),A.x<D&&(D=A.x),A.x>ee&&(ee=A.x),ge<te&&(te=ge),ge+S*A.sy>oe&&(oe=ge+S*A.sy),A.z<Ce&&(Ce=A.z),A.z>re&&(re=A.z),O){const qe=Math.max(J,de);C.position.set(A.x,qe+.014,A.z),C.rotation.set(0,A.rotY,0),C.scale.set(i*A.sx*1.16,1,h*A.sz*1.16),C.updateMatrix(),O.setMatrixAt(Ie,C.matrix)}X&&(C.position.set(A.x,de-.725+.03,A.z),C.rotation.set(0,A.rotY,0),C.scale.set(i*A.sx*1.05,1.45,h*A.sz*1.05),C.updateMatrix(),X.setMatrixAt(Ie,C.matrix))}N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0);const ze=.5*(D+ee),be=.5*(te+oe),ie=.5*(Ce+re),Fe=Math.hypot(ee-ze,oe-be,re-ie)+T*we+2;N.boundingSphere=new ds(new he(ze,be,ie),Fe),N.frustumCulled=!0,X&&(X.instanceMatrix.needsUpdate=!0,X.boundingSphere=N.boundingSphere.clone(),X.frustumCulled=!0,M.push(X),L.push(X)),O&&(O.instanceMatrix.needsUpdate=!0,O.boundingSphere=N.boundingSphere.clone(),O.frustumCulled=!0,M.push(O),L.push(O)),M.push(N),L.push(N)}return{meshes:M,disposables:L}},[e,s,l,n,d,m,f,v,w,W,u,b]);return _.useEffect(()=>()=>{p&&p.disposables.forEach(r=>r.dispose())},[p]),p?o.jsx(o.Fragment,{children:p.meshes.map((r,g)=>o.jsx("primitive",{object:r},g))}):null}function Zs({propsData:e,stoneMat:s,clayMat:l,wallMat:n,tileMat:d,timberMat:m,glowMat:f}){const v=_.useMemo(()=>{const w=[],W=[],u=new gt,b=(x,c,M,L={})=>{if(!M||!M.length)return x.dispose(),null;if(!L.skipSeed){const F=new Float32Array(M.length);for(let C=0;C<M.length;C++)F[C]=C*.381966%1;x.setAttribute("aInstanceSeed",new Gt(F,1))}const G=new et(x,c,M.length);G.frustumCulled=!1,L.reflect&&G.layers.enable(1);for(let F=0;F<M.length;F++){const C=M[F];u.position.set(C.x,C.y,C.z),u.rotation.set(0,C.rotY||0,0);const t=C.scale||1;u.scale.set(C.sx||t,C.sy||t,C.sz||t),u.updateMatrix(),G.setMatrixAt(F,u.matrix),L.colors&&L.colors.length&&G.setColorAt(F,L.colors[F%L.colors.length])}return G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),w.push(x,G),W.push(G),G},p=je(new $e(.11,.14,.74,8),.55,1);p.translate(0,.35,0),b(p,s,e.bollards);const r=je(new st(1.65,.13,.44),.75,1);r.translate(0,.44,0),b(r,s,e.benches);const g=je(new st(1.18,.38,.32),.45,.85);g.translate(0,.19,0),b(g,s,e.benches);const P=[new Le(0,0),new Le(.24,0),new Le(.36,.24),new Le(.38,.46),new Le(.31,.62),new Le(.34,.67),new Le(.27,.67),new Le(.25,.56)],i=je(new fs(P,12),.48,.96);b(i,l,e.jars);const S=je(new $e(.13,.21,1.12,6),.52,.95);S.translate(0,.56,0),b(S,s,e.lanterns);const h=je(new Wt(.36,.26,6),.65,1);h.translate(0,1.48,0),b(h,s,e.lanterns);const T=new $e(.16,.14,.3,6);if(T.translate(0,1.24,0),b(T,f,e.lanterns,{reflect:!0}),e.wells&&e.wells.length){const x=je(new st(2.3,.14,2.3),.52,.92);x.translate(0,.07,0),b(x,s,e.wells);const c=je(new $e(.68,.76,.74,8),.48,.96);c.translate(0,.46,0),b(c,s,e.wells);const M=je(new ms(.6,.1,6,8),.62,1);M.rotateX(Math.PI*.5),M.translate(0,.83,0),b(M,s,e.wells);const L=new ps(.52,8);L.rotateX(-Math.PI*.5),L.translate(0,.76,0);const G=new Se({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});w.push(G),b(L,G,e.wells)}if(e.rockeries&&e.rockeries.length){const x=je(new Nt(1.45,1),.45,.88);x.scale(1.25,.52,1.08),x.translate(0,.48,0),b(x,s,e.rockeries);const c=je(new Nt(.92,1),.56,1);c.scale(.86,1.55,.72),c.rotateY(.45),c.translate(-.18,1.65,.08),b(c,s,e.rockeries);const M=je(new Nt(.72,1),.52,.96);M.scale(.95,1.15,.82),M.rotateZ(-.22),M.translate(.68,1.15,-.24),b(M,s,e.rockeries)}if(e.wallPiers&&e.wallPiers.length&&n&&d){const x=je(new st(.56,2.48,.56),.54,1);x.translate(0,1.24,0),b(x,n,e.wallPiers,{reflect:!0});const c=je(new Wt(.52,.28,4),.62,1);c.rotateY(Math.PI*.25),c.translate(0,2.6,0),b(c,d,e.wallPiers,{reflect:!0})}if(e.flowerbeds&&e.flowerbeds.length){const x=new Se({color:"#303628",roughness:.96,metalness:0,fog:!0});w.push(x);const c=je(new st(2.35,.44,1.22),.52,.96);c.translate(0,.22,0),b(c,s,e.flowerbeds);const M=new st(2.05,.46,.92);M.translate(0,.23,0),b(M,x,e.flowerbeds,{skipSeed:!0})}if(e.teaSets&&e.teaSets.length){const x=je(new $e(.58,.56,.11,12),.72,1);x.translate(0,.72,0),b(x,s,e.teaSets);const c=je(new $e(.18,.26,.68,8),.45,.88);c.translate(0,.34,0),b(c,s,e.teaSets);const M=[];for(const G of e.teaSets){const F=.86*(G.scale||1);for(let C=0;C<4;C++){const t=(G.rotY||0)+C*Math.PI*.5+.35;M.push({x:G.x+Math.cos(t)*F,y:G.y,z:G.z+Math.sin(t)*F,scale:G.scale||1})}}const L=je(new $e(.21,.19,.42,10),.55,.96);L.translate(0,.21,0),b(L,s,M)}if(e.canopies&&e.canopies.length&&m){const x=[];for(const F of e.canopies){const C=F.scale||1,t=Math.cos(F.rotY||0),z=Math.sin(F.rotY||0);for(const[N,O]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])x.push({x:F.x+(N*t+O*z)*C,y:F.y,z:F.z+(-N*z+O*t)*C,scale:C})}const c=je(new $e(.048,.058,2.38,6),.48,.92);c.translate(0,1.19,0),b(c,m,x);const M=new Se({color:"#ffffff",roughness:.9,metalness:0,side:_e,fog:!0});w.push(M);const L=[new Q("#d0c9b6"),new Q("#526675"),new Q("#c5beaa"),new Q("#6b6254")],G=new Wt(2.15,.52,4);G.rotateY(Math.PI*.25),G.scale(1.12,1,.96),G.translate(0,2.52,0),b(G,M,e.canopies,{skipSeed:!0,colors:L,reflect:!0})}if(e.planters&&e.planters.length){const x=je(new $e(.32,.22,.42,10),.48,.95);x.translate(0,.21,0),b(x,l,e.planters);const c=new Se({color:"#4e7037",roughness:.92,metalness:0,fog:!0});w.push(c);const M=new Nt(.34,1);M.scale(1.05,.85,1.05),M.translate(0,.58,0),b(M,c,e.planters,{skipSeed:!0,colors:[new Q("#567a3d"),new Q("#456531"),new Q("#648646")]})}if(e.crates&&e.crates.length&&m){const x=je(new st(.76,.52,.56),.46,.92);x.translate(0,.26,0),b(x,m,e.crates)}return{meshes:W,disposables:w}},[e,s,l,n,d,m,f]);return _.useEffect(()=>()=>{v.disposables.forEach(w=>w.dispose())},[v]),o.jsx(o.Fragment,{children:v.meshes.map((w,W)=>o.jsx("primitive",{object:w},W))})}function Vt({placements:e,material:s,width:l,height:n,crossCount:d=2,reflect:m=!1,addCanopyCap:f=!1}){const v=_.useMemo(()=>{if(!e.length)return null;const w=Us(l,n,d,f),W=new Float32Array(e.length);for(let p=0;p<e.length;p++)W[p]=e[p].seed??p*.6180339%1;w.setAttribute("aInstanceSeed",new Gt(W,1));const u=new et(w,s,e.length);u.frustumCulled=!1,u.castShadow=!1,u.receiveShadow=!1,m&&u.layers.enable(1);const b=new gt;for(let p=0;p<e.length;p++){const r=e[p];b.position.set(r.x,r.y,r.z),b.rotation.set(r.tiltX||0,r.rotY,r.tiltZ||0),b.scale.set(r.sx,r.sy,r.sz),b.updateMatrix(),u.setMatrixAt(p,b.matrix)}return u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),{mesh:u,geo:w}},[e,s,l,n,d,f]);return _.useEffect(()=>()=>{v&&(v.mesh.dispose(),v.geo.dispose())},[v]),v?o.jsx("primitive",{object:v.mesh}):null}function Vs({gltfScene:e,placements:s,albedoMap:l,normalMap:n}){const d=_.useMemo(()=>{if(!s||!s.length||!e)return null;const m=[];if(e.traverse(p=>{p.isMesh&&p.geometry&&m.push(p.geometry)}),!m.length)return null;const f=new Se({color:"#a8a497",map:l,normalMap:n,normalScale:new Le(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),v=m.map(()=>[]);for(let p=0;p<s.length;p++){const r=s[p];v[(r.variant||0)%m.length].push(r)}const w=[],W=[f],u=new gt,b=[new Q("#b4b0a2"),new Q("#9e9b8f"),new Q("#aca696"),new Q("#919288")];for(let p=0;p<v.length;p++){const r=v[p];if(!r.length)continue;const g=new et(m[p],f,r.length);g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,g.layers.enable(1);for(let P=0;P<r.length;P++){const i=r[P];u.position.set(i.x,i.y,i.z),u.rotation.set(i.rx||0,i.rotY||0,i.rz||0),u.scale.set(i.sx,i.sy,i.sz),u.updateMatrix(),g.setMatrixAt(P,u.matrix),g.setColorAt(P,b[(P+p)%b.length])}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),w.push(g),W.push(g)}return{meshes:w,disposables:W}},[e,s,l,n]);return _.useEffect(()=>()=>{d&&d.disposables.forEach(m=>m.dispose())},[d]),d?o.jsx(o.Fragment,{children:d.meshes.map((m,f)=>o.jsx("primitive",{object:m},f))}):null}function Xs({placements:e}){const s=_.useMemo(()=>{if(!e||!e.length)return null;const l=new $e(.028,.044,1,5);l.translate(0,.5,0);const n=new Se({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),d=new et(l,n,e.length);d.castShadow=!1,d.receiveShadow=!1,d.frustumCulled=!1,d.layers.enable(1);const m=new gt,f=[new Q("#698842"),new Q("#567437"),new Q("#79964e"),new Q("#4f6c35")];for(let v=0;v<e.length;v++){const w=e[v];m.position.set(w.x,w.y,w.z),m.rotation.set(w.tiltX||0,w.rotY||0,w.tiltZ||0),m.scale.set(w.thick||1,w.h,w.thick||1),m.updateMatrix(),d.setMatrixAt(v,m.matrix),d.setColorAt(v,f[v%f.length])}return d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),{mesh:d,geo:l,mat:n}},[e]);return _.useEffect(()=>()=>{s&&(s.mesh.dispose(),s.geo.dispose(),s.mat.dispose())},[s]),s?o.jsx("primitive",{object:s.mesh}):null}function Js({posts:e,spans:s,stoneMat:l}){const n=_.useMemo(()=>{if((!e||!e.length)&&(!s||!s.length))return null;const d=[],m=[],f=new gt;if(e.length){const v=new st(.18,.78,.18);v.translate(0,.39,0);const w=new et(v,l,e.length);w.castShadow=!1,w.receiveShadow=!1,w.frustumCulled=!1,w.layers.enable(1);for(let W=0;W<e.length;W++){const u=e[W];f.position.set(u.x,u.y,u.z),f.rotation.set(0,u.rotY,0),f.scale.set(1,1,1),f.updateMatrix(),w.setMatrixAt(W,f.matrix)}w.instanceMatrix.needsUpdate=!0,d.push(w),m.push(v,w)}if(s.length){const v=new st(.14,.13,1),w=new st(.22,.16,1),W=new et(v,l,s.length),u=new et(w,l,s.length);W.castShadow=!1,W.receiveShadow=!1,W.frustumCulled=!1,W.layers.enable(1),u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.layers.enable(1);for(let b=0;b<s.length;b++){const p=s[b];f.position.set(p.x,p.y+.64,p.z),f.rotation.set(0,p.rotY,0),f.scale.set(1,1,p.len),f.updateMatrix(),W.setMatrixAt(b,f.matrix),f.position.set(p.x,p.y+.08,p.z),f.rotation.set(0,p.rotY,0),f.scale.set(1,1,p.len),f.updateMatrix(),u.setMatrixAt(b,f.matrix)}W.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,d.push(W,u),m.push(v,w,W,u)}return{meshes:d,disposables:m}},[e,s,l]);return _.useEffect(()=>()=>{n&&n.disposables.forEach(d=>d.dispose())},[n]),n?o.jsx(o.Fragment,{children:n.meshes.map((d,m)=>o.jsx("primitive",{object:d},m))}):null}function Ks({boatMesh:e,count:s=3}){const l=_.useRef(null),n=e?e.minY:0,d=_.useMemo(()=>{const p=(i,S)=>{const h=ce(i),T=Math.exp(-Math.pow((i-15)/6.2,2)),x=Math.exp(-Math.pow((i+14.5)/6.2,2)),c=Math.max(T,x),M=S*1.95*(1-c);return new he(h+M,0,i)},r=[];for(let i=66;i>=-24;i-=6)r.push(p(i,1));const g=ce(-30);r.push(new he(g+2.6,0,-28.6)),r.push(new he(g+2.1,0,-32.2)),r.push(new he(g+0,0,-33.4)),r.push(new he(g-2.1,0,-32.2)),r.push(new he(g-2.6,0,-28.6));for(let i=-24;i<=66;i+=6)r.push(p(i,-1));const P=ce(71);return r.push(new he(P-2.5,0,69.8)),r.push(new he(P-2,0,73.4)),r.push(new he(P+0,0,74.6)),r.push(new he(P+2,0,73.4)),r.push(new he(P+2.5,0,69.8)),new go(r,!0,"centripetal",.5)},[]),m=_.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,s),[s]),f=_.useRef(null);(!f.current||f.current.length!==m.length)&&(f.current=m.map(p=>p.phase%1));const v=_.useMemo(()=>{if(!e||!m.length)return null;const p=new et(e.geometry,e.material,m.length);return p.frustumCulled=!1,p.layers.enable(1),p},[e,m]),w=_.useMemo(()=>{if(!e||!m.length)return null;const p=new $e(.085,.075,.19,6),r=new Wt(.11,.07,6),g=new Se({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),P=new Se({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),i=new Ho({map:Eo(),color:"#ffae4e",transparent:!0,opacity:.74,blending:Yo,depthWrite:!1,fog:!0});return{groups:m.map(()=>{const h=new hs,T=new To(p,g);T.layers.enable(1),T.raycast=()=>null;const x=new To(r,P);x.position.y=.125,x.layers.enable(1),x.raycast=()=>null;const c=new gs(i);return c.scale.set(1.12,1.12,1),c.layers.enable(1),c.raycast=()=>null,h.add(T,x,c),h}),disposables:[p,r,g,P,i]}},[e,m]);_.useEffect(()=>(l.current=v,()=>{v&&v.dispose()}),[v]),_.useEffect(()=>()=>{w&&w.disposables.forEach(p=>p.dispose())},[w]);const W=_.useMemo(()=>new gt,[]),u=_.useMemo(()=>[new he,new he,new he],[]),b=_.useMemo(()=>[new he,new he,new he],[]);return jt((p,r)=>{if(!l.current||!m.length)return;const g=Math.min(r,.05),P=p.clock.elapsedTime,i=.0036,S=f.current,h=m.length;for(let x=0;x<h;x++)d.getPointAt(S[x],u[x]),d.getTangentAt(S[x],b[x]);const T=x=>x>8.5&&x<21.5?1:x>-21&&x<-8?2:0;for(let x=0;x<h;x++){const c=u[x].z,M=b[x].z;let L=1;if(T(c)===0){const F=c>=21.5&&c<25.5&&M<0||c<=8.5&&c>4.5&&M>0,C=c>=-8&&c<-4&&M<0||c<=-21&&c>-25&&M>0;for(let t=0;t<h;t++){if(x===t)continue;const z=T(u[t].z);if(F&&z===1||C&&z===2){L=.04;break}}}S[x]=(S[x]+g*i*L)%1,d.getPointAt(S[x],u[x]),d.getTangentAt(S[x],b[x])}for(let x=0;x<h;x++)for(let c=x+1;c<h;c++){const M=u[x].z-u[c].z,L=u[x].x-u[c].x;if(Math.abs(M)<6.4&&Math.abs(L)<2.65){const G=(2.65-Math.abs(L))*.52*(L>=0?1:-1);u[x].x+=G,u[c].x-=G}}for(let x=0;x<h;x++){const c=m[x],M=u[x],L=b[x],G=Math.hypot(L.x,L.z)||1,F=L.x/G,C=L.z/G,t=Math.atan2(-L.z,L.x),z=-n*c.scale+.02+Math.sin(P*1.25+c.swayPh)*.018;W.position.set(M.x,z,M.z),W.rotation.set(Math.sin(P*.95+c.swayPh)*.012,t,Math.cos(P*.85+c.swayPh)*.015),W.scale.set(c.scale,c.scale,c.scale),W.updateMatrix(),l.current.setMatrixAt(x,W.matrix),bt[x]&&(bt[x].x=M.x,bt[x].z=M.z,bt[x].dirX=F,bt[x].dirZ=C,bt[x].active=!0),w&&w.groups[x]&&w.groups[x].position.set(M.x+F*1.92*c.scale,z+1.18*c.scale,M.z+C*1.92*c.scale)}l.current.instanceMatrix.needsUpdate=!0}),v?o.jsxs(o.Fragment,{children:[o.jsx("primitive",{object:v}),w&&w.groups.map((p,r)=>o.jsx("primitive",{object:p},r))]}):null}function No(e=!1,s=!1){const l=_t({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return _.useMemo(()=>(Object.values(l).forEach(n=>{n.wrapS=Ue,n.wrapT=Ue,n.anisotropy=4,n.colorSpace=Te,n.needsUpdate=!0}),{Mat_Plaster:mt({map:l.plaster,baseColor:s?"#d4cfc2":"#d8d4c8",uvScale:s?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:e,worldTriplanar:s,side:_e}),Mat_RoofTile:mt({map:l.roof,baseColor:"#d8d5cc",uvScale:s?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:e,worldTriplanar:s,side:_e}),Mat_Timber:mt({map:l.timber,baseColor:"#c8ae94",uvScale:s?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:e,worldTriplanar:s,side:_e}),Mat_Bluestone:mt({map:l.bluestone,baseColor:s?"#9e9d95":"#c4c2b8",uvScale:s?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:e,worldTriplanar:s,side:_e}),Mat_ClayJar:mt({map:l.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:e,side:_e}),Mat_Lattice:mt({map:l.lattice,baseColor:s?"#86705c":"#b8a088",uvScale:s?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:e,worldTriplanar:s,side:_e})}),[l,e,s])}function qs({quality:e}){const s=We("assets/models/hy-house-waterfront.glb",Ye),l=We("assets/models/hy-house-corner-L.glb",Ye),n=We("assets/models/hy-house-courtyard.glb",Ye),d=We("assets/models/hy-library-tower.glb",Ye),m=We("assets/models/hy-corridor-pavilion.glb",Ye),f=We("assets/models/hy-paifang-pavilion.glb",Ye),v=We("assets/models/hy-wupeng-boat.glb",Ye),w=We("assets/models/hy-zz-rowhouse.glb",Ye),W=We("assets/models/hy-zz-skywell.glb",Ye),u=We("assets/models/hy-zz-gable.glb",Ye),b=We("assets/models/hy-zz-shop.glb",Ye),p=We("assets/models/hy-old-cottage.glb",Ye),r=We("assets/models/hy-old-twojin.glb",Ye),g=We("assets/models/hy-annex-cottage.glb",Ye),P=We("assets/models/hy-annex-leanto.glb",Ye),i=We("assets/models/hy-old-wall.glb",Ye),S=We("assets/models/suzhou-scenic-rocks.glb",Ye),h=_.useMemo(()=>{const t=vo(p.scene);return t?t.material:null},[p.scene]),T=No(!0,!1),x=_.useMemo(()=>new Se({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),c=_.useMemo(()=>{const t=vo(v.scene);if(!t)return null;t.geometry.boundingBox||t.geometry.computeBoundingBox();const z=t.geometry.boundingBox?t.geometry.boundingBox.min.y:0;return{geometry:t.geometry,minY:z,material:to(t.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[v.scene]);_.useEffect(()=>()=>{c&&c.material.dispose()},[c]);const M=_t({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),L=_.useMemo(()=>([M.plinthMap,M.plinthNorm].forEach(t=>{t.wrapS=Ue,t.wrapT=Ue,t.repeat.set(3,1),t.needsUpdate=!0}),M.plinthMap.colorSpace=Te,new Se({color:"#c2bcb0",map:M.plinthMap,normalMap:M.plinthNorm,normalScale:new Le(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[M.plinthMap,M.plinthNorm]),G=_.useMemo(()=>([M.pine,M.bamboo,M.willow,M.woodland].forEach(t=>{t.colorSpace=Te,t.anisotropy=4,t.needsUpdate=!0}),{pine:zt({map:M.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:zt({map:M.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:zt({map:M.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:zt({map:M.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:zt({map:M.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[M]);jt(t=>{const z=t.clock.elapsedTime;G.pine.uniforms.uTime.value=z,G.bamboo.uniforms.uTime.value=z,G.willow.uniforms.uTime.value=z,G.woodland.uniforms.uTime.value=z,G.shrub.uniforms.uTime.value=z});const F=e==="low",C=_.useMemo(()=>{const t=Ns(20261220),z={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},N={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},O={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},X={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},D=(a,y)=>y>0&&(a>43.2||Math.abs(a-26.5)<4.4)||y<0&&(Math.abs(a-43.5)<4.4||Math.abs(a-1.5)<5)||Math.abs(a-15)<3.4||Math.abs(a+14.5)<3.6||a<-128,ee={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},te=(a,y,j=0)=>{const k=ee[String(y)]||[];for(let R=0;R<k.length;R++)if(Math.abs(a-k[R])<.8+Math.min(.45,j*.06))return!0;return!1},oe=[],Ce=[],re=(a,y,j,k,R)=>{const B=Math.cos(j),Y=Math.sin(j);return{x:a,z:y,ux:B,uz:-Y,vx:Y,vz:B,hx:k,hz:R}},we=(a,y,j=.25)=>{const k=y.x-a.x,R=y.z-a.z,B=a.hx+j*.5,Y=a.hz+j*.5,E=y.hx+j*.5,I=y.hz+j*.5,U=[[a.ux,a.uz],[a.vx,a.vz],[y.ux,y.uz],[y.vx,y.vz]];for(let V=0;V<4;V++){const q=U[V][0],Z=U[V][1],$=Math.abs(k*q+R*Z),ae=B*Math.abs(a.ux*q+a.uz*Z)+Y*Math.abs(a.vx*q+a.vz*Z),se=E*Math.abs(y.ux*q+y.uz*Z)+I*Math.abs(y.vx*q+y.vz*Z);if($>ae+se)return!1}return!0},ze=(a,y,j=1.4,k=50)=>{for(const R of[-1,1])for(const B of[-1,1]){const Y=a.x+R*a.hx*a.ux+B*a.hz*a.vx,E=a.z+R*a.hx*a.uz+B*a.hz*a.vz,I=ce(E),U=ke(E),V=(Y-I)*y-U;if(V<j||V>k||E<-126||E>64||pt(Y,E,1.1))return!1}return!0},be=(a,y=.25)=>{for(let j=0;j<oe.length;j++)if(we(a,oe[j],y))return!1;return!0},ie=(a,y,j,k,R,B=0)=>{const Y=le(a,y,j);oe.push(re(Y.x,Y.z,Y.rotY+B,k,R))},Fe=le(48,1,4.15);oe.push(re(Fe.x,Fe.z,-.22,4.85,3.05));const Ie=le(54.2,1,4.2);oe.push(re(Ie.x,Ie.z,-.18,5.2,3.6)),ie(43.5,-1,2.55,3.7,3.5),ie(26.5,1,2.45,4.1,3.3),ie(1.5,-1,2.15,4.9,2.5),ie(15,-1,2,2.5,2.4),ie(15,1,2,2.5,2.4),ie(-14.5,-1,2.2,3,2.4),ie(-14.5,1,2.2,3,2.4);for(const a of Re){const y=ce(a.z),j=ke(a.z),k=18,R=a.length/k;for(let B=0;B<k;B++){const Y=B*R,E=(B+1)*R,I=.5*(Y+E),U=y+a.side*(j+I),V=Ke(a,Y),q=Ke(a,E),Z=Ke(a,I),$=ht(a,I);if($<.15)continue;const ae=a.side*R,se=q-V,pe=-Math.atan2(se,ae);oe.push(re(U,Z,pe,Math.hypot(ae,se)*.55+.75,$+1.35))}}for(const a of Qe){const j=(a.endD-a.startD)/14;for(let k=0;k<14;k++){const R=a.startD+k*j,B=a.startD+(k+1)*j,Y=.5*(R+B),E=no(a,R),I=no(a,B),U=no(a,Y);if(U.hw<.15)continue;const V=I.x-E.x,q=I.z-E.z,Z=-Math.atan2(q,V);oe.push(re(U.x,U.z,Z,Math.hypot(V,q)*.56+.75,U.hw+1.4))}}ie(-6.8,-1,4.4,4.4,4.4),ie(-26.2,1,4.4,4.4,4.4),ie(-52.5,-1,4.2,4,4.2);const A=(a,y,j,k,R=1,B=0,Y=!1,E=null,I=1,U=1,V=1,q=1)=>{const Z=le(y,j,k),$=Z.rotY+B,ae=R*V,se=R*q,pe={x:Z.x,y:E!==null?E:J,z:Z.z,rotY:$,sx:ae,sy:R*I,sz:se,side:j,tier:U,seed:t()};z[a].push(pe);const Ee=O[a]||{hx:4.8,hz:4.8};oe.push(re(Z.x,Z.z,$,Ee.hx*ae,Ee.hz*se)),a==="zzSkywell"&&Ce.push({x:Z.x,z:Z.z,rotY:$,side:j,scale:R});const Ze=`${j}_${U}`;N[Ze]&&N[Ze].push({z:y,halfSpan:(X[a]||5)*ae,offsetOut:k,y:J,bucket:a})},K=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const a of K){if(D(a.z,a.side))continue;const y=O[a.type];let j=!1;for(const k of[1,.92,.86]){const R=a.sc*k,B=a.type==="waterfront"?3.55*R:1.55+y.hz*R;for(const Y of[0,-.8,.8,-1.6,1.6]){const E=a.z+Y,I=le(E,a.side,B),U=re(I.x,I.z,I.rotY,y.hx*R,y.hz*R);if(be(U,.06)){A(a.type,E,a.side,B,R,(t()-.5)*.02,!1,a.type==="waterfront"?.02:J,a.type==="oldCottage"?.96+t()*.06:a.type==="zzShop"?.82+t()*.14:a.type==="waterfront"?.88+t()*.12:.92+t()*.14,1),j=!0;break}}if(j)break}}const de=({z:a,side:y,offsetOut:j,bucket:k,scale:R,syMul:B,orientMode:Y=0,tier:E=2,gap:I=.04,respectAlleys:U=!0,sxMul:V=1,szMul:q=1,wavefrontMinD:Z=null})=>{const $=O[k];if(!$)return!1;const ae=R*V,se=R*q,pe=Y===1?Math.PI*.5:Y===2?-Math.PI*.5:Y===3?Math.PI:0,Ee=(t()-.5)*.014,Ze=Y===1||Y===2?$.hz*se:$.hx*ae;if(U){const xe=ee[String(y)]||[];for(let Ne=0;Ne<xe.length;Ne++)if(Math.abs(a-xe[Ne])<Ze+.9)return!1}const Me=F?33:52,Ae=xe=>{const Ne=le(a,y,xe),ve=Ne.rotY+pe+Ee,fe=re(Ne.x,Ne.z,ve,$.hx*ae,$.hz*se);return!ze(fe,y,1.35,Me)||!be(fe,I)?null:{d:xe,rotOff:ve-Ne.rotY}};let ne=Ae(j);if(Z!==null){const xe=Y===1||Y===2?$.hx*ae:$.hz*se,Ne=Math.max(1.5+xe,Z+xe);if(ne)for(let ve=j-.55;ve>=Ne;ve-=.55){const fe=Ae(ve);if(!fe)break;ne=fe}else for(let ve=j+.65;ve<=j+5.5;ve+=.65){const fe=Ae(ve);if(fe){ne=fe;break}}}return ne?(A(k,a,y,ne.d,R,ne.rotOff,!1,J,B,E,V,q),!0):!1},ge=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const a of ge)F&&a.z<-35||de({z:a.z,side:a.side,offsetOut:a.off,bucket:"library",scale:a.sc,syMul:a.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const me=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const a of me)de({z:a.z,side:a.side,offsetOut:a.d,bucket:a.bucket,scale:a.sc,syMul:a.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:a.minD});const qe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],ue=(a,y,j,k,R,B,Y,E=!1,I=9.4)=>{let U=R,V=Y,q=0,Z=2+Math.floor(t()*3);const $=ee[String(a)]||[];for(;U>B;){let ae=!1;for(let ne=0;ne<$.length;ne++){const xe=$[ne];if(U<=xe+.95&&U>=xe-.95){U=xe-1,q=0,ae=!0;break}}if(ae)continue;let se=B;for(let ne=0;ne<$.length;ne++){const xe=$[ne];xe+.92<U&&xe+.92>se&&(se=xe+.92)}const pe=U-se;if(pe<4.4){U=se-1.85,q=0;continue}const Ee=q>=Z,Ze=Ee?.65+t()*.3:.04;let Me;if(E){Me=pe>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:pe>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const ne=V%Me.length;Me=[...Me.slice(ne),...Me.slice(0,ne)]}else{const ne=qe[V%qe.length];Me=pe<7.2?["oldTwoJin","zzGable"]:pe<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[ne,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}V++;let Ae=0;for(let ne=0;ne<Me.length&&Ae===0;ne++){const xe=Me[ne],Ne=(t()-.5)*.8;if(xe==="paired_cottage_row"||xe==="paired_shop_cottage"||xe==="paired_cottage_corner"){const ve=xe==="paired_shop_cottage"?"zzShop":"oldCottage",fe=xe==="paired_cottage_row"?"zzRowhouse":xe==="paired_cottage_corner"?"cornerL":"oldCottage",ye=ve==="oldCottage"?.9+t()*.08:.86+t()*.08,Ve=fe==="zzRowhouse"?.86+t()*.08:.88+t()*.08,He=O[ve],ot=O[fe],it=Math.max(He.hx*ye,ot.hx*Ve)*2;if(it>pe+.15)continue;const yt=U-it*.5,Et=y+He.hz*ye+Ne,so=Et+He.hz*ye+.65+ot.hz*Ve;if(so+ot.hz*Ve>j+2)continue;const os=de({z:yt,side:a,offsetOut:Et,bucket:ve,scale:ye,syMul:ve==="oldCottage"?.95+t()*.08:.8+t()*.12,orientMode:0,tier:k,gap:.06,respectAlleys:!1,wavefrontMinD:I}),ss=de({z:yt+(t()-.5)*.7,side:a,offsetOut:so,bucket:fe,scale:Ve,syMul:fe==="oldCottage"||fe==="cornerL"?.96+t()*.08:.98+t()*.14,orientMode:0,tier:k,gap:.06,respectAlleys:!1,wavefrontMinD:I});(os||ss)&&(Ae=it+Ze)}else{const ve=xe==="oldCottage_single"?"oldCottage":xe==="zzShop_single"?"zzShop":xe==="cornerL_single"?"cornerL":xe,fe=O[ve],ye=ve==="zzSkywell"||ve==="courtyard"?.88+t()*.08:ve==="oldTwoJin"||ve==="zzGable"?.9+t()*.1:.86+t()*.1;let Ve=1;const He=fe.hx*ye*2;(ve==="zzRowhouse"||ve==="zzShop"||ve==="zzGable")&&pe-He>.2&&pe-He<He*.14&&(Ve=Math.min(1.13,pe/He));const ot=He*Ve;if(ot>pe+.15)continue;const it=U-ot*.5,yt=y+fe.hz*ye+Ne;if(yt+fe.hz*ye>j+2.2)continue;const Et=ve==="oldCottage"||ve==="oldTwoJin"||ve==="cornerL"?.94+t()*.1:ve==="zzSkywell"||ve==="courtyard"?.9+t()*.12:.8+t()*.24;de({z:it,side:a,offsetOut:yt,bucket:ve,scale:ye,syMul:Et,orientMode:0,tier:k,gap:.06,respectAlleys:!1,sxMul:Ve,szMul:1,wavefrontMinD:I})&&(Ae=ot+Ze)}}Ae>0?(U-=Ae,Ee?(q=0,Z=2+Math.floor(t()*3)):q++):U-=2.2}},De=F?-86:-122;for(const a of[-1,1])ue(a,10.6,26.5,2,a>0?58:56,De,a>0?0:4,!1,9.2),F||(ue(a,26.8,42.5,3,61,De,a>0?5:1,!1,12),ue(a,42,51.5,3,61,De,a>0?2:0,!0,24));if(!F){const a=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const y of[-1,1])for(let j=56;j>=De;j-=2.5)for(let k=10.5;k<=47;k+=3.2){const B=(Math.floor((j+300)/7+k)%a.length+a.length)%a.length;let Y=!1;for(let E=0;E<a.length&&!Y;E++){const I=a[(B+E)%a.length],U=I==="oldCottage"||I==="oldTwoJin"?.86+t()*.08:.84+t()*.08,V=I==="oldCottage"||I==="oldTwoJin"?.94+t()*.08:.82+t()*.16,q=I==="cornerL"||I==="oldCottage"?[0,3,1,2]:[0,3];for(let Z=0;Z<q.length&&!Y;Z++)Y=de({z:j,side:y,offsetOut:k,bucket:I,scale:U,syMul:V,orientMode:q[Z],tier:k<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:k<18?9.2:12})}}}(()=>{const y=F?31:49,j=F?-84:-119,k=56,R=y-4+1,B=k-j+1,Y=(I,U,V,q=.24)=>{const Z=I-V.x,$=U-V.z,ae=Math.abs(Z*V.ux+$*V.uz),se=Math.abs(Z*V.vx+$*V.vz);return ae<=V.hx+q&&se<=V.hz+q};let E=0;for(const I of[-1,1]){const U=ee[String(I)]||[],V=new Uint8Array(R*B);for(let q=0;q<B;q++){const Z=j+q;let $=!1;for(let se=0;se<U.length;se++)if(Math.abs(Z-U[se])<1.05){$=!0;break}const ae=Math.abs(Z-15)<7||Math.abs(Z+14.5)<7;for(let se=0;se<R;se++){const pe=4+se,Ee=q*R+se;if($||ae&&pe<9.5){V[Ee]=1;continue}if(I>0&&Z>42&&pe<11){V[Ee]=1;continue}if(I<0&&Z>38&&Z<49&&pe<8){V[Ee]=1;continue}const Ze=le(Z,I,pe);for(let Me=0;Me<oe.length;Me++)if(Y(Ze.x,Ze.z,oe[Me],.28)){V[Ee]=1;break}}}for(let q=0;q<B;q++)for(let Z=0;Z<R;Z++){if(V[q*R+Z])continue;let $=0;for(;$<8&&q+$<B&&!V[(q+$)*R+Z];)$++;if($<3)continue;let ae=1;for(;ae<8&&Z+ae<R;){let fe=!0;for(let ye=0;ye<$;ye++)if(V[(q+ye)*R+(Z+ae)]){fe=!1;break}if(!fe)break;ae++}let se=0;for(;se<8&&Z+se<R&&!V[q*R+(Z+se)];)se++;let pe=1;for(;pe<8&&q+pe<B;){let fe=!0;for(let ye=0;ye<se;ye++)if(V[(q+pe)*R+(Z+ye)]){fe=!1;break}if(!fe)break;pe++}if(pe*se>$*ae&&pe>=3&&se>=3&&($=pe,ae=se),$<3||ae<3)continue;for(let fe=0;fe<$;fe++)for(let ye=0;ye<ae;ye++)V[(q+fe)*R+(Z+ye)]=1;const Ee=j+q+($-1)*.5,Ze=4+Z+(ae-1)*.5,Me=$,Ae=ae,ne=le(Ee,I,Ze),xe=re(ne.x,ne.z,ne.rotY,Me*.48,Ae*.48);if(!be(xe,.04))continue;oe.push(xe),E++;const Ne=Ze<8.8;if(Ne&&Me>=3.2&&Ae>=3.2||Me>=4&&Ae>=4&&E%10<4){const ye=le(Ee,I,Ze-Ae*.42);z.walls.push({x:ye.x,y:J,z:ye.z,rotY:ye.rotY,len:Me*.86,height:2.25});const Ve=le(Ee+Me*.42,I,Ze);z.walls.push({x:Ve.x,y:J,z:Ve.z,rotY:Ve.rotY+Math.PI*.5,len:Ae*.82,height:2.25});const He=Math.min(.84,Math.max(.52,Math.min(Me,Ae)*.135));z.woodland.push({x:ne.x,y:J-.18,z:ne.z,rotY:t()*Math.PI*2,sx:He,sy:He*1.06,sz:He,seed:t()}),E%2===0?z.props.wells.push({x:ne.x+I*.65,y:J,z:ne.z+.55,rotY:t()*Math.PI,scale:.84}):z.scenicRocks.push({x:ne.x-I*.55,y:J-.04,z:ne.z-.45,rotY:t()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:E%3})}else if(!Ne){const fe=Math.max(Me,Ae),ye=Math.min(Me,Ae),Ve=Ae>Me*1.15;if(fe>=5.2&&ye>=3.8){const He=Math.max(.74,Math.min(1.16,fe*.96/7.02)),ot=Math.max(.74,Math.min(1.18,ye*.96/5.05)),it=.88+t()*.14;z.annexCottage.push({x:ne.x,y:J,z:ne.z,rotY:ne.rotY+(Ve?Math.PI*.5:t()>.5?0:Math.PI),sx:He,sy:it,sz:ot,side:I,tier:3,seed:t()})}else{const He=Math.max(.84,Math.min(1.38,ye*.95/2.7)),ot=Math.max(.82,Math.min(1.38,fe*.95/3.48)),it=.92+t()*.14,yt=Ve?t()>.5?0:Math.PI:t()>.5?Math.PI*.5:-Math.PI*.5;z.annexLeanto.push({x:ne.x,y:J,z:ne.z,rotY:ne.rotY+yt,sx:He,sy:it,sz:ot,side:I,tier:3,seed:t()})}}}}})();for(let a=0;a<Ce.length;a++){const y=Ce[a];z.props.rockeries.push({x:y.x,y:J+4.35*y.scale,z:y.z,rotY:y.rotY+a*.9,scale:y.scale*(.95+t()*.16)})}const at=[],kt=(a,y,j,k=5.5)=>{const R=re(a,y,0,j,j);if(!be(R,.3))return!1;for(let B=0;B<at.length;B++){const Y=at[B];if(Math.hypot(a-Y.x,y-Y.z)<j+Y.r+k)return!1}return!0};let Je=0,ut=0,vt=0;const Pt=F?10:18,So=F?16:36,Uo=F?8:22;for(const a of[-1,1])for(let y=50;y>=-98;y-=3.2)if(!(Math.abs(y-15)<3||Math.abs(y+14.5)<3.2))for(let j=3.8;j<=(F?26:44);j+=2.8){if(a>0&&y>42.5&&j<10.5||a<0&&y>39&&y<48&&j<7.5)continue;const k=le(y+(t()-.5)*.7,a,j+(t()-.5)*.7);if(Je<Pt&&kt(k.x,k.z,1.25,5.2)){if(z.props.wells.push({x:k.x,y:J,z:k.z,rotY:t()*Math.PI,scale:.9}),be(re(k.x+1.05,k.z+.5,0,.45,.45),.12)&&z.props.jars.push({x:k.x+1.05,y:J,z:k.z+.5,scale:.88}),ut<So&&be(re(k.x-a*1.1,k.z-.75,0,.75,.75),.12)){const R=.72+t()*.22;z.bamboo.push({x:k.x-a*1.1,y:J-.04,z:k.z-.75,rotY:t()*Math.PI*2,sx:R,sy:R*1.08,sz:R,seed:t()}),ut++}at.push({x:k.x,z:k.z,r:1.4}),Je++}else if(vt<Uo&&j>=5.2&&kt(k.x,k.z,1.75,5.8)){const R=.46+t()*.2;z.woodland.push({x:k.x,y:J-.16,z:k.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1.02+t()*.12),sz:R,seed:t()}),at.push({x:k.x,z:k.z,r:1.8}),vt++}else if(ut<So&&kt(k.x,k.z,1.05,4.2)){const R=.68+t()*.24;z.bamboo.push({x:k.x,y:J-.04,z:k.z,rotY:t()*Math.PI*2,sx:R,sy:R*(1+t()*.16),sz:R,seed:t()}),t()>.5&&be(re(k.x+a*.95,k.z+.65,k.rotY,.85,.32),.12)&&z.props.benches.push({x:k.x+a*.95,y:J,z:k.z+.65,rotY:k.rotY,scale:.88}),at.push({x:k.x,z:k.z,r:1.15}),ut++}}for(const a of[-1,1]){const y=ee[String(a)];for(let j=0;j<y.length;j++){const k=y[j];if(!D(k,a)){const R=le(k,a,2);z.props.lanterns.push({x:R.x,y:J,z:R.z,rotY:R.rotY,scale:.94});const B=le(k+1.15,a,2.8);z.props.jars.push({x:B.x,y:J,z:B.z,scale:.95})}}}const Rt=(a,y,j,k,R,B=!0,Y=!1)=>{if(k<1.35)return!1;const E=re(a,y,j,k*.46,.24);return Y&&!be(E,.08)?!1:(z.walls.push({x:a,y:J,z:y,rotY:j,len:k,height:R}),!0)};for(const a of[-1,1]){for(const y of[1]){const j=N[`${a}_${y}`];j.sort((k,R)=>R.z-k.z);for(let k=0;k<j.length-1;k++){const R=j[k],B=j[k+1],Y=R.z-R.halfSpan,E=B.z+B.halfSpan,I=Y-E;if(I>1.8&&I<18){const U=.5*(Y+E);if(y===1&&D(U,a))continue;const V=y===1?Math.max(3.8,Math.min(4.8,.5*(R.offsetOut+B.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(R.offsetOut+B.offsetOut))),q=2.28+t()*.28;if(I>6.4&&!te(U,a,.2)){const Z=(I-2.35)*.5,$=le(Y-Z*.5,a,V),ae=le(E+Z*.5,a,V);Rt($.x,$.z,$.rotY,Z,q,!0,!0),Rt(ae.x,ae.z,ae.rotY,Z,q,!0,!0);const se=le(U+1.35,a,V-.58),pe=le(U-1.35,a,V-.58);z.props.planters.push({x:se.x,y:J,z:se.z,scale:.95}),z.props.planters.push({x:pe.x,y:J,z:pe.z,scale:.95})}else if(!te(U,a,.15)){const Z=I>4.2?I-1.4:I-.15,$=le(U,a,V);Rt($.x,$.z,$.rotY,Z,q,!0,!0)}}}}for(let y=44;y>=-54;y-=6.8)if(!(D(y,a)||te(y,a,.6)))for(const[j,k]of[[8.2,4.2],[14.8,4.4]]){const R=le(y+(t()-.5)*1.4,a,j);Rt(R.x,R.z,R.rotY+Math.PI*.5,k,2.25+t()*.22,!0,!0)&&t()>.35&&z.props.jars.push({x:R.x+(t()-.5)*.8,y:J,z:R.z+.58,scale:.92})}}const Oo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const a of Oo){const y=le(a.z,a.side,a.off);Rt(y.x,y.z,y.rotY,a.len,a.height,!0,!1)}const Zo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const a of Zo){const y=le(a.z,a.side,.34);z.props.bollards.push({x:y.x,y:1.02,z:y.z,rotY:t()*Math.PI,scale:.94})}for(const a of[-1,1]){for(let y=20;y>=-70;y-=16){if(D(y,a)||a===-1&&Math.abs(y-6.8)<9)continue;const j=le(y+(t()-.5)*2,a,2.85);pt(j.x,j.z,1.4)||z.props.benches.push({x:j.x,y:J,z:j.z,rotY:j.rotY,scale:.96})}for(let y=24;y>=-72;y-=14.5){if(D(y,a))continue;const j=le(y+1.2,a,2.75);t()>.35&&z.props.lanterns.push({x:j.x,y:J,z:j.z,rotY:j.rotY,scale:.92});const k=le(y-2.6,a,3.25+t()*.4);t()>.35&&!pt(k.x,k.z,1.2)&&z.props.jars.push({x:k.x,y:J,z:k.z,scale:.88+t()*.22})}}for(const a of Re){const y=ce(a.z),j=ke(a.z),k=9.2,R=Ke(a,k),B=Ke(a,k+1.5)-Ke(a,k-1.5),Y=a.side*3;z.mooredBoats.push({x:y+a.side*(j+k),z:R,rotY:-Math.atan2(B,Y),scale:.72});for(const E of[-1,1]){const I=a.z+E*(a.halfW+1.55);z.props.lanterns.push({x:y+a.side*(j+2.95),y:J,z:I,rotY:a.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Ht=0;const ko=F?16:34;for(const a of[-1,1])for(let y=48;y>=-54&&Ht<ko;y-=4.6)if(!te(y,a,.5))for(let j=5.4;j<=19.6&&Ht<ko;j+=3.8){const k=le(y+(t()-.5)*.9,a,j+(t()-.5)*.8);if(!kt(k.x,k.z,1.9,3.2))continue;const R=Ht%4,B=k.rotY+(t()>.5?0:Math.PI*.5);R===0&&j>=6.4?(z.props.canopies.push({x:k.x,y:J,z:k.z,rotY:B,scale:.96+t()*.14}),z.props.teaSets.push({x:k.x,y:J,z:k.z,rotY:B+.2,scale:.96}),z.props.planters.push({x:k.x+1.45,y:J,z:k.z+1.05,scale:.92}),z.props.lanterns.push({x:k.x-1.55,y:J,z:k.z-.95,rotY:B,scale:.86})):R===1?(z.props.flowerbeds.push({x:k.x,y:J,z:k.z,rotY:B,scale:.95+t()*.18}),z.shrub.push({x:k.x,y:J+.28,z:k.z,rotY:t()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:t()}),z.props.planters.push({x:k.x+1.45,y:J,z:k.z,scale:.88})):R===2?(z.props.teaSets.push({x:k.x,y:J,z:k.z,rotY:t()*Math.PI,scale:.94}),z.props.jars.push({x:k.x+1.35,y:J,z:k.z-.85,scale:.92}),z.props.jars.push({x:k.x+1.72,y:J,z:k.z-.42,scale:.78}),z.props.crates.push({x:k.x-1.35,y:J,z:k.z+.85,rotY:B,scale:.95})):(z.props.benches.push({x:k.x,y:J,z:k.z,rotY:B,scale:.96}),z.props.crates.push({x:k.x+1.25,y:J,z:k.z+.35,rotY:B+.12,scale:.94}),z.props.jars.push({x:k.x-1.25,y:J,z:k.z+.25,scale:.95}),z.props.planters.push({x:k.x-1.55,y:J,z:k.z-.45,scale:.92})),at.push({x:k.x,z:k.z,r:2}),Ht++}const dt=(a,y,j=2.4)=>be(re(a,y,0,j,j),.18),Vo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const a of Vo){const y=le(a.z,a.side,.42),j=y.x-a.side*.3;dt(j+a.side*.65,y.z,1.35)&&z.willow.push({x:j,y:.88,z:y.z,rotY:y.rotY+(t()-.5)*.35,tiltZ:a.side*a.lean,tiltX:(t()-.5)*.06,sx:a.sc*.86,sy:a.sc*1.04,sz:a.sc*.86,seed:t()})}const Yt=(a,y,j,k=4,R=1)=>{const B=le(a,y,j);for(let Y=0;Y<k;Y++){const E=Y/k*Math.PI*2+t()*.9,I=Y===0?0:.72+t()*.85,U=(Y===0?.95:.48+t()*.42)*R;z.scenicRocks.push({x:B.x+Math.cos(E)*I,y:J-.05,z:B.z+Math.sin(E)*I,rotY:t()*Math.PI*2,rx:(t()-.5)*.14,rz:(t()-.5)*.14,sx:U*(.9+t()*.28),sy:U*(.85+t()*.32),sz:U*(.88+t()*.28),variant:Y===0?0:Y%2===1?1:2})}},oo=(a,y,j,k=12,R=2,B=5.4,Y=!0)=>{const E=le(a,y,j);if(!(Y&&!dt(E.x,E.z,1.05))){for(let I=0;I<k;I++){const U=t()*Math.PI*2,V=Math.sqrt(t())*1.15;z.bambooStalks.push({x:E.x+Math.cos(U)*V,y:J-.06,z:E.z+Math.sin(U)*V,h:B+(t()-.35)*1.9,thick:.85+t()*.45,rotY:t()*Math.PI*2,tiltX:(t()-.5)*.1,tiltZ:(t()-.5)*.1})}for(let I=0;I<R;I++){const U=.95+t()*.32;z.bamboo.push({x:E.x+(t()-.5)*1.1,y:J-.08,z:E.z+(t()-.5)*1.1,rotY:t()*Math.PI*2,sx:U*.95,sy:U*1.18,sz:U*.95,seed:t()})}}};oo(46.6,1,9.2,16,3,5.8,!1),oo(49.8,1,9.2,12,2,5.2,!1);{const a=le(44.2,1,8.6);dt(a.x,a.z,1.15)&&z.willow.push({x:a.x,y:J-.1,z:a.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const y=le(48.2,1,8.6);dt(y.x,y.z,1.05)&&z.willow.push({x:y.x,y:J-.1,z:y.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Yt(48.4,1,8.9,5,1.05),Yt(51,1,8.7,4,.92),Yt(45.8,1,8.6,3,.85);for(const a of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const y=le(a.z,1,a.off);z.shrub.push({x:y.x,y:J-.14,z:y.z,rotY:t()*Math.PI*2,sx:a.sc,sy:a.sc*.88,sz:a.sc,seed:t()})}const Xo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const a of Xo)if(Yt(a.z,a.side,a.off,a.rocks,.78),a.bamboo&&oo(a.z+.5,a.side,a.off+.75,9,2,5.1),a.shrub){const y=le(a.z-.4,a.side,a.off-.15),j=.54+t()*.18;z.shrub.push({x:y.x,y:J-.12,z:y.z,rotY:t()*Math.PI*2,sx:j,sy:j*.84,sz:j,seed:t()})}const Jo=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const a of Jo){const y=a.z1-a.z0;if(y<1.8)continue;const j=Math.max(1,Math.round(y/2.25)),k=[];for(let R=0;R<=j;R++){const B=a.z0+y*R/j,Y=ce(B),E=ke(B),I=Y+a.side*(E+.26),U=$t(B);k.push({x:I,y:J-.02,z:B,rotY:-U}),z.railingPosts.push({x:I,y:J-.02,z:B,rotY:-U})}for(let R=0;R<j;R++){const B=k[R],Y=k[R+1],E=Y.x-B.x,I=Y.z-B.z,U=Math.hypot(E,I);z.railingSpans.push({x:.5*(B.x+Y.x),y:J-.02,z:.5*(B.z+Y.z),rotY:Math.atan2(E,I),len:U+.04})}}const Ko=[z.waterfront,z.cornerL,z.courtyard,z.library,z.corridor,z.paifang,z.zzRowhouse,z.zzSkywell,z.zzGable,z.zzShop,z.oldCottage,z.oldTwoJin,z.annexCottage,z.annexLeanto],Lt=[];for(const a of Ko)for(let y=0;y<a.length;y++)Lt.push(a[y]);const Po=(a,y,j,k=9.5)=>{const R=k*k;for(let B=0;B<Lt.length;B++){const Y=Lt[B].x-a,E=Lt[B].z-y;if(E*j>.4&&Y*Y+E*E<=R)return!0}return!1},Co=(a,y,j=.35)=>a>Bt(y)-j&&a<Dt(y)+j,It=a=>{if(!(a.length<2)){for(let y=0;y<a.length;y++){const j=a[y],k=a[Math.max(0,y-1)],R=a[Math.min(a.length-1,y+1)],B=Math.atan2(R.x-k.x,R.z-k.z);z.railingPosts.push({x:j.x,y:J-.02,z:j.z,rotY:B})}for(let y=0;y<a.length-1;y++){const j=a[y],k=a[y+1],R=k.x-j.x,B=k.z-j.z,Y=Math.hypot(R,B);z.railingSpans.push({x:.5*(j.x+k.x),y:J-.02,z:.5*(j.z+k.z),rotY:Math.atan2(R,B),len:Y+.04})}}},Wo=2.25;for(let a=0;a<Re.length;a++){const y=Re[a],j=ce(y.z),k=ke(y.z),R=3.2,B=Math.min(y.length-2,46),Y=Math.max(2,Math.round((B-R)/Wo));for(const E of[-1,1]){let I=[];for(let U=0;U<=Y;U++){const V=R+(B-R)*U/Y,q=j+y.side*(k+V),Z=Ke(y,V)+E*(ht(y,V)+.22);let $=Co(q,Z,.35)||!Po(q,Z,E,9.5);if(!$){for(let ae=0;ae<Qe.length;ae++)if(ct(ae,q,Z,.55)){$=!0;break}}$?(It(I),I=[]):I.push({x:q,z:Z})}It(I)}}for(let a=0;a<Qe.length;a++){const y=Qe[a],j=Re[y.parentIdx],k=ce(j.z),R=ke(j.z),B=y.startD,Y=Math.min(y.endD-2,46);if(Y<=B+2)continue;const E=Math.max(2,Math.round((Y-B)/Wo));for(const I of[-1,1]){let U=[];for(let V=0;V<=E;V++){const q=B+(Y-B)*V/E,Z=k+j.side*(R+q),$=Mt(y,q)+I*(St(y,q)+.22);let ae=Co(Z,$,.35)||!Po(Z,$,I,9.5);if(!ae){for(let se=0;se<Re.length;se++)if(lt(se,Z,$,.55)){ae=!0;break}}ae?(It(U),U=[]):U.push({x:Z,z:$})}It(U)}}const qo=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const a of qo){const y=le(a.z,a.side,a.off);dt(y.x,y.z,3.2*a.sc)&&z.woodland.push({x:y.x,y:J-.25,z:y.z,rotY:t()*Math.PI*2,sx:a.sc*.88,sy:a.sc*.96,sz:a.sc*.88,seed:t()})}const xt=F?34:52,$o=F?13:10.5,Qo=F?-98:-140;for(let a=64;a>=Qo;a-=$o)for(const y of[-1,1]){const j=Math.sin(a*.068+y*1.35)*3.8+Math.cos(a*.031-y*.7)*2.4,k=Math.sin(a*.095-y*.8)>.72,R=F?[xt+3.2]:k?[xt+2.8]:[xt+2.8,xt+9.2+j*.45];for(const B of R){if(t()<.16)continue;const Y=ce(a),E=ke(a),I=Y+y*(E+Math.max(xt+2,B)+(t()-.5)*3.2),U=a+(t()-.5)*3,V=.96+t()*.42;dt(I,U,3*V*.72)&&z.woodland.push({x:I,y:Oe(I,U)-.35,z:U,rotY:t()*Math.PI*2,sx:V*1.05,sy:V*.94,sz:V*1.05,seed:t()})}}const es=F?[-94]:[-129,-138];for(const a of es){const y=ce(a),j=ke(a);for(const k of[-1,1])for(let R=3.8;R<=xt+20;R+=7.8){const B=y+k*(j+R+(t()-.5)*2.8),Y=a+(t()-.5)*3.2,E=1.44+t()*.48;dt(B,Y,3.4*E*.72)&&z.woodland.push({x:B,y:Oe(B,Y)-.4,z:Y,rotY:t()*Math.PI*2,sx:E*1.15,sy:E*1.06,sz:E*1.15,seed:t()})}}const ts=F?[66,76]:[66,75,85];for(const a of ts){const y=ce(a),j=ke(a);for(const k of[-1,1])for(let R=9.5;R<=xt+20;R+=7.8){const B=y+k*(j+R+(t()-.5)*2.8),Y=a+(t()-.5)*3.2;if(Y<70&&Math.abs(B)<16)continue;const E=1.4+t()*.46;dt(B,Y,3.4*E*.72)&&z.woodland.push({x:B,y:Oe(B,Y)-.4,z:Y,rotY:t()*Math.PI*2,sx:E*1.14,sy:E*1.05,sz:E*1.14,seed:t()})}}for(let a=0;a<z.walls.length;a++){const y=z.walls[a],j=Math.max(1,Math.round(y.len/4.2)),k=y.len/j,R=Math.cos(y.rotY),B=Math.sin(y.rotY),Y=(y.height||2.25)/2.25;for(let E=0;E<j;E++){const I=(E-(j-1)*.5)*k;z.oldWalls.push({x:y.x+R*I,y:y.y!==void 0?y.y:J,z:y.z-B*I,rotY:y.rotY,sx:k/4,sy:Y,sz:1,side:y.x>=0?1:-1,tier:1,seed:t()})}}return z},[F]);return o.jsxs("group",{name:"SuzhouInstancedVillage",children:[o.jsx(Xe,{gltfScene:s.scene,placements:C.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:M.plinthMap,floorBlendMaxY:1.15}),o.jsx(Xe,{gltfScene:l.scene,placements:C.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.46}),o.jsx(Xe,{gltfScene:n.scene,placements:C.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.56}),o.jsx(Xe,{gltfScene:d.scene,placements:C.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.52}),o.jsx(Xe,{gltfScene:m.scene,placements:C.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:M.plinthMap,floorBlendMaxY:1.32}),o.jsx(Xe,{gltfScene:f.scene,placements:C.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:1.26}),o.jsx(Xe,{gltfScene:w.scene,placements:C.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.34}),o.jsx(Xe,{gltfScene:W.scene,placements:C.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.32}),o.jsx(Xe,{gltfScene:u.scene,placements:C.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.32}),o.jsx(Xe,{gltfScene:b.scene,placements:C.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.34}),o.jsx(Xe,{gltfScene:p.scene,placements:C.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.24}),o.jsx(Xe,{gltfScene:r.scene,placements:C.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.28}),o.jsx(Xe,{gltfScene:g.scene,overrideMaterial:h,placements:C.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.24}),o.jsx(Xe,{gltfScene:P.scene,overrideMaterial:h,placements:C.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:M.plinthMap,floorBlendMaxY:.24}),o.jsx(Xe,{gltfScene:i.scene,overrideMaterial:h,placements:C.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),o.jsx(Zs,{propsData:C.props,stoneMat:T.Mat_Bluestone,clayMat:T.Mat_ClayJar,wallMat:T.Mat_Plaster,tileMat:T.Mat_RoofTile,timberMat:T.Mat_Timber,glowMat:x}),o.jsx(Vs,{gltfScene:S.scene,placements:C.scenicRocks,albedoMap:M.plinthMap,normalMap:M.plinthNorm}),o.jsx(Xs,{placements:C.bambooStalks}),o.jsx(Js,{posts:C.railingPosts,spans:C.railingSpans,stoneMat:L}),o.jsx(Vt,{placements:C.bamboo,material:G.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),o.jsx(Vt,{placements:C.willow,material:G.willow,width:3.7,height:5,crossCount:3,reflect:!0}),o.jsx(Vt,{placements:C.shrub,material:G.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),o.jsx(Vt,{placements:C.woodland,material:G.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),o.jsx(Ks,{boatMesh:c,count:3})]})}const Ct="assets/draco/",H=()=>null;function Xt(e,s,l=1.15,n=null,d=-1,m="#ffffff",f=.22,v=1){let w=null;return e.traverse(W=>{!w&&W.isMesh&&W.geometry&&(w={geometry:W.geometry,material:to(W.material,{fogStart:66,fogEnd:305,waterDamp:f,brightness:l,colorTint:m,plasterLift:v,bluestoneMap:n,floorBlendMaxY:d,cacheKey:s})})}),w}function At(e,s){const l=[];return e.traverse(n=>{if(n.isMesh&&n.name.startsWith(s+"__")){const d=n.name.slice((s+"__").length);if(!n.geometry.attributes.color){const m=new Float32Array(n.geometry.attributes.position.count*3).fill(1);n.geometry.setAttribute("color",new bo(m,3))}l.push({slot:d,geometry:n.geometry})}}),l}function Jt({parts:e,materials:s,position:l=[0,0,0],rotation:n=[0,0,0],scale:d=1}){return o.jsx("group",{position:l,rotation:n,scale:d,children:e.map((m,f)=>o.jsx("mesh",{geometry:m.geometry,material:s[m.slot]||s.Mat_Plaster,raycast:H},f))})}function $s(){const e=document.createElement("canvas");e.width=256,e.height=256;const s=e.getContext("2d");s.fillStyle="#363a35",s.fillRect(0,0,256,256),s.save(),s.beginPath(),s.arc(128,128,118,0,Math.PI*2),s.clip(),s.fillStyle="#343934",s.fillRect(0,0,128,256),s.fillStyle="#cfc7b2",s.fillRect(128,0,128,256),s.beginPath(),s.arc(128,69,59,0,Math.PI*2),s.fillStyle="#343934",s.fill(),s.beginPath(),s.arc(128,187,59,0,Math.PI*2),s.fillStyle="#cfc7b2",s.fill(),s.beginPath(),s.arc(128,69,16,0,Math.PI*2),s.fillStyle="#cfc7b2",s.fill(),s.beginPath(),s.arc(128,187,16,0,Math.PI*2),s.fillStyle="#343934",s.fill(),s.restore(),s.strokeStyle="#7a6b4f",s.lineWidth=8,s.beginPath(),s.arc(128,128,116,0,Math.PI*2),s.stroke();const l=new yo(e);return l.colorSpace=Te,l}function Qs(e=.88,s=2.58,l=.256,n=6){const d=[],m=[],f=[];for(let w=0;w<=n;w++){const W=w/n,u=-l+W*l*2,b=Math.sin(u),p=Math.cos(u);d.push(b*e,p*e,0),m.push(W,0),d.push(b*s,p*s,0),m.push(W,1)}for(let w=0;w<n;w++){const W=w*2,u=W+1,b=W+2,p=W+3;f.push(W,b,u,u,b,p)}const v=new nt;return v.setAttribute("position",new Pe(d,3)),v.setAttribute("uv",new Pe(m,2)),v.setIndex(f),v.computeVertexNormals(),v}function Kt({width:e,height:s,border:l=.068,matPad:n=.045,depth:d=.068,woodMat:m,silkMat:f}){const v=e+(n+l)*2,w=s+(n+l)*2,W=e*.5+n+l*.5,u=s*.5+n+l*.5;return o.jsxs("group",{children:[o.jsx("mesh",{position:[0,0,-.015],material:f,raycast:H,children:o.jsx("boxGeometry",{args:[e+n*2,s+n*2,d*.55]})}),o.jsx("mesh",{position:[0,u,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[v,l,d]})}),o.jsx("mesh",{position:[0,-u,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[v,l,d]})}),o.jsx("mesh",{position:[-W,0,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[l,w-l*2,d]})}),o.jsx("mesh",{position:[W,0,0],material:m,raycast:H,children:o.jsx("boxGeometry",{args:[l,w-l*2,d]})})]})}function wt({size:e=[6,5,4],position:s=[0,2.5,0],handlers:l}){return o.jsxs("mesh",{position:s,...l,children:[o.jsx("boxGeometry",{args:e}),o.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function ea({bridgeFanFlipped:e,onHoverArtifact:s,onClickArtifact:l}){const n=We("assets/models/suzhou-landmarks.glb",Ct),d=We("assets/models/hy-stone-bridge.glb?v=warm3",Ct),m=We("assets/models/hy-exhibit-pavilion.glb?v=warm3",Ct),f=We("assets/models/hy-opera-stage.glb?v=warm3",Ct),v=We("assets/models/hy-corridor-bridge.glb",Ct),w=We("assets/models/suzhou-museum-hall.glb?v=v3",Ct),W=No(!1),u=_t({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),b=_.useMemo(()=>([u.map,u.normalMap,u.roughnessMap,u.stuccoMap,u.stuccoNorm,u.stuccoRough,u.graniteMap,u.graniteNorm,u.graniteRough].forEach(A=>{A.wrapS=Ue,A.wrapT=Ue,A.anisotropy=4,A.needsUpdate=!0}),u.map.repeat.set(2.4,2.4),u.normalMap.repeat.set(2.4,2.4),u.roughnessMap.repeat.set(2.4,2.4),u.map.colorSpace=Te,u.stuccoMap.colorSpace=Te,u.graniteMap.colorSpace=Te,u.bambooCard.colorSpace=Te,u.pineCard.colorSpace=Te,new Se({color:"#c8c3b6",map:u.map,normalMap:u.normalMap,normalScale:new Le(1.15,1.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:0,fog:!0})),[u]),p=_.useMemo(()=>Xt(d.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[d.scene]),r=_.useMemo(()=>Xt(m.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[m.scene]),g=_.useMemo(()=>Xt(f.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[f.scene]),P=_.useMemo(()=>Xt(v.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[v.scene]),i=_.useMemo(()=>{const A=(K,de)=>{const ge=new Se({vertexColors:!0,...K}),me=to(ge,de);return K.roughness!==void 0&&(me.roughness=K.roughness),K.metalness!==void 0&&(me.metalness=K.metalness),K.normalScale&&(me.normalScale=K.normalScale),ge.dispose(),me};return{Mat_MuseumWhite:A({color:"#eae8e1",map:u.stuccoMap,normalMap:u.stuccoNorm,normalScale:new Le(1.35,1.35),roughnessMap:u.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:A({color:"#282e30",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Le(1.35,1.35),roughnessMap:u.graniteRough,roughness:.4,metalness:.12},{waterDamp:.38,brightness:1.02}),Mat_MuseumCedar:A({color:"#cc9150",map:W.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new Q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:A({color:"#c6cac7",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Le(1.55,1.55),roughnessMap:u.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:A({color:"#7f867f",map:u.map,normalMap:u.normalMap,normalScale:new Le(2.15,2.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new tt({uniforms:{...vs.fog,uTint:{value:new Q("#b2c2ca")},uSkyZenith:{value:new Q("#b8c1c7")},uSkyHorizon:{value:new Q("#dfe5e7")},uWarmBounce:{value:new Q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:_e,depthWrite:!1,fog:!0}),Mat_WarmGlow:new Se({color:"#ffecd0",emissive:"#ffba52",emissiveIntensity:2.35,roughness:.32,side:_e,fog:!0}),gardenBamboo:zt({map:u.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:zt({map:u.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[W,u]),S=_.useMemo(()=>({pavilion:At(n.scene,"Landmark_Pavilion"),doublePavilion:At(n.scene,"Landmark_DoublePavilion"),stoneBridge:At(n.scene,"Landmark_StoneBridge"),corridorBridge:At(n.scene,"Landmark_CorridorBridge"),museumHall:At(w.scene,"MuseumHall")}),[n.scene,w.scene]),h=_t({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});_.useMemo(()=>{Object.values(h).forEach(A=>{A.colorSpace=Te,A.needsUpdate=!0})},[h]);const T=_.useMemo(()=>$s(),[]),x=_.useMemo(()=>Qs(.88,2.58,.256,6),[]);_.useEffect(()=>()=>{T.dispose(),x.dispose()},[T,x]);const c=_.useMemo(()=>({bronze:new Se({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new Se({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new Se({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new Se({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new Se({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new Se({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new Se({color:"#7a322a",roughness:.76,fog:!0}),lantern:new Se({color:"#ffe09a",emissive:"#ffb845",emissiveIntensity:3.85,roughness:.3,fog:!0}),lanternGlow:new Ho({map:Eo(),color:"#ffd47a",transparent:!0,opacity:1,blending:Yo,depthWrite:!1,fog:!0}),museumGlass:new Se({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Lo({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new Se({color:"#a4865b",roughness:.6,fog:!0})}),[]),M=_.useMemo(()=>({intel:ft(h.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:ft(h.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:ft(h.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[co(h.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),co(h.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),co(h.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[h.b1_en,h.b2_en,h.b3_en,h.b4_en,h.b5_en].map(A=>ft(A,{side:_e,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[h.b1_zh,h.b2_zh,h.b3_zh,h.b4_zh,h.b5_zh].map(A=>ft(A,{side:_e,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[h.li1,h.li2,h.li4].map(A=>ft(A,{side:_e,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:ft(h.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:ft(h.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[h,T]),L=_.useRef(),G=_.useRef(),F=_.useRef(),C=_.useRef(),t=_.useRef(),z=_.useRef(0),N=_.useRef([]),O=_.useRef(null),X=_.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});_.useEffect(()=>{L.current&&L.current.traverse(A=>{(A.isMesh||A.isSprite)&&A.material&&A.material.colorWrite!==!1&&A.layers.enable(1)})},[p,r,g,S.museumHall]),jt((A,K)=>{const de=Math.min(K,.05),ge=A.clock.elapsedTime;if(G.current&&(G.current.rotation.y+=de*.42),F.current&&(F.current.rotation.x+=de*.34),C.current&&(C.current.rotation.z-=de*.28),t.current){const ue=e?Math.PI:0;z.current+=(ue-z.current)*Math.min(1,de*6.5),t.current.rotation.y=z.current}for(let ue=0;ue<N.current.length;ue++){const De=N.current[ue];De&&(De.rotation.z=Math.sin(ge*1.8+ue*1.4)*.085)}const me=X.current,qe=Math.min(1,de*7);for(const ue of Object.keys(me)){const De=O.current===ue?1:0;me[ue]+=(De-me[ue])*qe}M.intel.uniforms.uHover.value=me.intel,M.code.uniforms.uHover.value=me.codeVideo,M.expo.uniforms.uHover.value=me.expoVideo;for(let ue=0;ue<M.banners.length;ue++)M.banners[ue].uniforms.uTime.value=ge,M.banners[ue].uniforms.uHover.value=me.poster;for(let ue=0;ue<M.fanEn.length;ue++)M.fanEn[ue].uniforms.uHover.value=me.brochure,M.fanZh[ue].uniforms.uHover.value=me.brochure;for(let ue=0;ue<M.linkedin.length;ue++)M.linkedin[ue].uniforms.uHover.value=me.linkedin;M.webDesk.uniforms.uHover.value=me.web,M.webMob.uniforms.uHover.value=me.web,i.gardenBamboo.uniforms.uTime.value=ge,i.gardenPine.uniforms.uTime.value=ge});const D=A=>({onPointerOver:K=>{K.buttons===0&&(K.stopPropagation(),O.current=A,document.body.style.cursor="pointer",s&&s({key:A,x:K.clientX,y:K.clientY}))},onPointerMove:K=>{K.buttons===0&&(K.stopPropagation(),s&&s({key:A,x:K.clientX,y:K.clientY}))},onPointerOut:K=>{K.stopPropagation(),O.current===A&&(O.current=null),document.body.style.cursor="grab",s&&s(null)},onClick:K=>{K.stopPropagation(),!(K.delta>8)&&l&&l(A)}}),ee=Ge.intel.placement,te=Ge.codeVideo.placement,oe=Ge.expoVideo.placement,Ce=Ge.poster.placement,re=Ge.brochure.placement,we=Ge.linkedin.placement,ze=Ge.web.placement,be=[-1.03,-.515,0,.515,1.03],ie=_.useMemo(()=>{const A=[{x:-3.05,y:4.55,z:1.72},{x:3.05,y:4.55,z:1.72}];if(!p||!p.geometry||!p.geometry.attributes.position)return A;const K=p.geometry.attributes.position,de=1.04,ge=.72,me=.94,qe=ue=>{let De=-1/0,Tt=0,at=0;for(let Je=0;Je<K.count;Je++){const ut=K.getX(Je)*de,vt=K.getY(Je)*ge,Pt=K.getZ(Je)*me;Math.abs(ut-ue)<.38&&Pt>1&&vt>De&&(De=vt)}if(!Number.isFinite(De))return{x:ue,y:4.55,z:1.72};for(let Je=0;Je<K.count;Je++){const ut=K.getX(Je)*de,vt=K.getY(Je)*ge,Pt=K.getZ(Je)*me;Math.abs(ut-ue)<.38&&Pt>1&&vt>=De-.14&&(Tt+=Pt,at+=1)}const kt=at>0?Tt/at:1.72;return{x:ue,y:De-.06,z:kt}};return[qe(-3.05),qe(3.05)]},[p]),Fe=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:M.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:M.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:M.banners[2],yaw:0}],Ie=[{x:-2.4,mat:M.linkedin[0]},{x:0,mat:M.linkedin[1]},{x:2.4,mat:M.linkedin[2]}];return o.jsxs("group",{ref:L,name:"SevenInteractiveExhibits",children:[o.jsxs("group",{position:[ee.x,.89,ee.z],rotation:[0,ee.rotY,0],children:[o.jsx(wt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:D("intel")}),o.jsxs("group",{scale:.92,children:[r?o.jsx("mesh",{geometry:r.geometry,material:r.material,raycast:H}):o.jsx(Jt,{parts:S.pavilion,materials:W,scale:.78}),o.jsxs("group",{position:[1.19,2.78,1.72],children:[o.jsx(Kt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:c.rosewood,silkMat:c.darkTimber}),o.jsx("mesh",{position:[0,0,.028],material:M.intel,raycast:H,children:o.jsx("planeGeometry",{args:[2.96,1.79]})})]}),o.jsxs("group",{position:[-1.92,3.68,1.56],children:[o.jsx("mesh",{position:[0,.24,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),o.jsx("sprite",{scale:[1.55,1.55,1],material:c.lanternGlow,raycast:H})]}),[-2.72,2.72].map((A,K)=>o.jsxs("group",{position:[A,4.02,1.72],children:[o.jsx("mesh",{position:[0,.25,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),o.jsx("mesh",{position:[0,.17,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.17,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),o.jsx("mesh",{position:[0,-.29,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]},K)),o.jsx("pointLight",{position:[0,3.2,1.2],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),o.jsxs("group",{position:[te.x,.36,te.z],rotation:[0,te.rotY,0],children:[o.jsx(wt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:D("codeVideo")}),o.jsx("mesh",{position:[0,.16,0],material:b,raycast:H,children:o.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),o.jsx("mesh",{position:[0,.88,0],material:b,raycast:H,children:o.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),o.jsx("mesh",{position:[0,1.06,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),o.jsx("mesh",{position:[0,1.92,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),o.jsxs("group",{position:[0,3.3,0],children:[o.jsx("mesh",{ref:G,material:c.bronze,raycast:H,children:o.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),o.jsx("mesh",{ref:F,material:c.bronze,rotation:[.6,.4,0],raycast:H,children:o.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),o.jsx("mesh",{ref:C,material:c.bronze,rotation:[1.2,.2,.8],raycast:H,children:o.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),o.jsx(Kt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:c.bronze,silkMat:c.darkTimber}),o.jsx("mesh",{position:[0,0,.038],material:M.code,raycast:H,children:o.jsx("planeGeometry",{args:[2.24,1.26]})}),o.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:M.code,raycast:H,children:o.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.55,2.55].map((A,K)=>{const de=A<0?1:-1;return o.jsxs("group",{position:[A,.88,1.15],children:[o.jsx("mesh",{position:[0,1.65,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.045,.068,3.3,8]})}),o.jsx("mesh",{position:[de*.34,3.24,0],rotation:[0,0,Math.PI*.5],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.028,.036,.72,6]})}),o.jsxs("group",{position:[de*.62,2.74,0],children:[o.jsx("mesh",{position:[0,.34,0],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),o.jsx("mesh",{position:[0,.18,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.22,.12,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.2,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]})]},K)}),o.jsx("pointLight",{position:[0,3.6,1.25],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),o.jsxs("group",{position:[oe.x,.86,oe.z],rotation:[0,oe.rotY,0],children:[o.jsx(wt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:D("expoVideo")}),o.jsx("mesh",{position:[0,-.82,0],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),o.jsxs("group",{scale:.92,children:[g&&o.jsx("mesh",{geometry:g.geometry,material:g.material,raycast:H}),o.jsxs("group",{position:[0,3.29,-1.88],children:[o.jsx(Kt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:c.rosewood,silkMat:c.silkMount}),o.jsx("mesh",{position:[0,0,.036],material:M.expo,raycast:H,children:o.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((A,K)=>o.jsxs("group",{position:[A,4.18,1.78],children:[o.jsx("mesh",{position:[0,.24,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]},K)),o.jsx("pointLight",{position:[0,3.6,1.5],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),o.jsxs("group",{position:[Ce.x,0,Ce.z],rotation:[0,Ce.rotY,0],children:[o.jsx(wt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:D("poster")}),o.jsx("mesh",{position:[0,.18,.15],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),o.jsx("mesh",{position:[0,1.18,.15],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),o.jsx("mesh",{position:[0,.72,2.28],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[3.4,.28,.56]})}),o.jsx("mesh",{position:[0,.36,2.68],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[3.4,.28,.56]})}),Fe.map((A,K)=>{const ge=1.24+A.poleH,me=A.w+.58,qe=A.armDir*(me*.52),ue=ge-.38-A.h*.5;return o.jsxs("group",{position:[A.x,0,A.z],rotation:[0,A.yaw,0],children:[o.jsx("mesh",{position:[0,1.24+.34,0],material:b,raycast:H,children:o.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((De,Tt)=>o.jsx("mesh",{position:[De,1.24+.96,0],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[.1,1.28,.18]})},Tt)),o.jsx("mesh",{position:[0,1.24+A.poleH*.5,0],material:c.rosewood,raycast:H,children:o.jsx("cylinderGeometry",{args:[.075,.125,A.poleH,10]})}),o.jsx("mesh",{position:[0,ge+.26,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.11,.52,8]})}),o.jsx("mesh",{position:[0,ge-.04,0],material:c.bronze,raycast:H,children:o.jsx("sphereGeometry",{args:[.12,8,8]})}),o.jsx("mesh",{position:[qe,ge-.34,0],rotation:[0,0,Math.PI*.5],material:c.rosewood,raycast:H,children:o.jsx("cylinderGeometry",{args:[.045,.055,me,8]})}),o.jsx("mesh",{position:[A.armDir*(me+.06),ge-.34,0],material:c.bronze,raycast:H,children:o.jsx("sphereGeometry",{args:[.075,8,8]})}),o.jsx("mesh",{position:[A.armDir*.44,ge-.72,0],rotation:[0,0,A.armDir*-.75],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),o.jsx("mesh",{position:[qe,ue,.03],material:A.mat,raycast:H,children:o.jsx("planeGeometry",{args:[A.w,A.h,10,18]})}),o.jsxs("group",{position:[A.armDir*(me-.04),ge-.86,0],children:[o.jsx("mesh",{position:[0,.34,0],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.38,6]})}),o.jsx("mesh",{position:[0,.18,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.23,.12,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.17,.14,.34,6]})}),o.jsx("mesh",{position:[0,-.24,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.042,.24,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]})]},K)}),o.jsx("pointLight",{position:[0,5.2,.9],color:"#ffa244",intensity:5.1,distance:14,decay:2})]}),o.jsxs("group",{position:[re.x,-.35,re.z],rotation:[0,re.rotY,0],children:[o.jsx(wt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:D("brochure")}),p?o.jsx("mesh",{geometry:p.geometry,material:p.material,scale:[1.04,.72,.94],raycast:H}):o.jsx(Jt,{parts:S.stoneBridge,materials:W,scale:[1.06,.75,.94]}),o.jsxs("group",{position:[0,5.02,0],scale:.86,children:[o.jsx("mesh",{position:[0,.16,0],material:b,raycast:H,children:o.jsx("boxGeometry",{args:[2.25,.32,.68]})}),o.jsx("mesh",{position:[0,.38,0],material:c.rosewood,raycast:H,children:o.jsx("boxGeometry",{args:[1.55,.16,.38]})}),o.jsxs("group",{ref:t,position:[0,.62,0],children:[o.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((A,K)=>o.jsx("mesh",{position:[Math.sin(A)*1.34,Math.cos(A)*1.34,0],rotation:[0,0,-A],material:c.rosewood,raycast:H,children:o.jsx("boxGeometry",{args:[.1,2.72,.06]})},K)),be.map((A,K)=>{const de=K%2===0?.015:-.015;return o.jsxs("group",{position:[0,0,de],rotation:[0,0,-A],children:[o.jsx("mesh",{position:[0,.72,-.012],material:c.bambooRib,raycast:H,children:o.jsx("boxGeometry",{args:[.045,1.44,.024]})}),o.jsx("mesh",{geometry:x,position:[0,0,.012],material:M.fanEn[K],raycast:H}),o.jsx("mesh",{geometry:x,position:[0,0,-.012],rotation:[0,Math.PI,0],material:M.fanZh[K],raycast:H})]},K)})]})]}),ie.map((A,K)=>{const de=A.x<0?1:-1;return o.jsxs("group",{position:[A.x,A.y,A.z],children:[o.jsx("mesh",{position:[0,-.02,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.105,.12,.22,8]})}),o.jsx("mesh",{position:[0,.62,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.032,.044,1.32,8]})}),o.jsx("mesh",{position:[de*.28,1.24,0],rotation:[0,0,Math.PI*.5],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.022,.028,.58,6]})}),o.jsxs("group",{position:[de*.5,.78,0],children:[o.jsx("mesh",{position:[0,.31,0],material:c.darkTimber,raycast:H,children:o.jsx("cylinderGeometry",{args:[.014,.014,.34,6]})}),o.jsx("mesh",{position:[0,.17,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.21,.11,6]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.155,.125,.3,6]})}),o.jsx("mesh",{position:[0,-.19,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.018,.038,.15,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]})]},K)}),o.jsx("pointLight",{position:[0,6.7,1.55],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),o.jsxs("group",{position:[we.x,0,we.z],rotation:[0,we.rotY,0],children:[o.jsx(wt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:D("linkedin")}),P?o.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:P.geometry,material:P.material,raycast:H}):o.jsx(Jt,{parts:S.corridorBridge,materials:W,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([A,K,de],ge)=>o.jsxs("group",{ref:me=>{N.current[ge]=me},position:[A,K,de],children:[o.jsx("mesh",{position:[0,-.22,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),o.jsx("mesh",{position:[0,-.52,0],material:c.bronze,raycast:H,children:o.jsx("coneGeometry",{args:[.15,.3,8]})}),o.jsx("mesh",{position:[0,-.8,0],material:c.crimson,raycast:H,children:o.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ge)),Ie.map((A,K)=>o.jsxs("group",{position:[A.x,4.46,0],scale:.72,children:[[-.58,.58].map((de,ge)=>o.jsx("mesh",{position:[de,1.06,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ge)),o.jsx(Kt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:c.rosewood,silkMat:c.silkMount}),o.jsx("mesh",{position:[0,0,.06],material:A.mat,raycast:H,children:o.jsx("planeGeometry",{args:[1.42,1.42]})}),o.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:A.mat,raycast:H,children:o.jsx("planeGeometry",{args:[1.42,1.42]})}),o.jsx("mesh",{position:[0,-.94,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),o.jsx("mesh",{position:[0,-1.12,0],material:c.crimson,raycast:H,children:o.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},K)),[-3.85,3.85].map((A,K)=>o.jsxs("group",{position:[A,4.82,1.78],children:[o.jsx("mesh",{position:[0,.26,0],material:c.bronze,raycast:H,children:o.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),o.jsx("mesh",{material:c.lantern,raycast:H,children:o.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:c.lanternGlow,raycast:H})]},K)),o.jsx("pointLight",{position:[0,4.1,.8],color:"#ffa244",intensity:5.1,distance:12,decay:2})]}),o.jsxs("group",{position:[ze.x,0,ze.z],rotation:[0,ze.rotY,0],children:[o.jsx(wt,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:D("web")}),o.jsxs("group",{scale:1.06,children:[o.jsx(Jt,{parts:S.museumHall,materials:i}),o.jsx("mesh",{position:[-2.1,3.3,-3.32],material:M.webDesk,raycast:H,children:o.jsx("planeGeometry",{args:[4.3,2.5]})}),o.jsx("mesh",{position:[-2.1,3.3,-3.22],material:c.museumGlass,raycast:H,children:o.jsx("planeGeometry",{args:[4.34,2.54]})}),o.jsx("mesh",{position:[-7.65,3.26,-3.52],material:M.webMob,raycast:H,children:o.jsx("planeGeometry",{args:[1.48,2.42]})}),o.jsx("mesh",{position:[-7.65,3.26,-3.42],material:c.museumGlass,raycast:H,children:o.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:i.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:i.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:i.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:i.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:i.gardenBamboo}].map((A,K)=>o.jsxs("group",{position:A.pos,rotation:[0,K*.9,0],children:[o.jsx("mesh",{position:[0,A.h*.5,0],material:A.mat,raycast:H,children:o.jsx("planeGeometry",{args:[A.w,A.h]})}),o.jsx("mesh",{position:[0,A.h*.5,0],rotation:[0,Math.PI*.52,0],material:A.mat,raycast:H,children:o.jsx("planeGeometry",{args:[A.w,A.h]})})]},K))]})]})]})}const ta=zo.memo(ea),oa=new xo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function sa({quality:e}){const{gl:s,scene:l,camera:n}=eo(),d=_.useRef(),m=_.useMemo(()=>As(null),[]),f=_.useMemo(()=>_s(),[]);_.useEffect(()=>{let u=!1,b=null;return new xs().load("assets/textures/jiangnan/water_ripple_normal.webp",r=>{if(u){r.dispose();return}r.wrapS=Ue,r.wrapT=Ue,r.colorSpace=Do,r.anisotropy=4,r.needsUpdate=!0,b=r,m.uniforms.uNormalMap.value=r,m.uniforms.uHasNormalMap.value=1}),()=>{u=!0,b&&b.dispose()}},[m]),_.useEffect(()=>()=>{m.dispose(),f.dispose()},[m,f]);const v=_.useMemo(()=>{if(e==="low")return null;const u=e==="high"?384:256,b=new ys(u,u,{minFilter:qt,magFilter:qt,format:ws,depthBuffer:!0,stencilBuffer:!1}),p=new bs;p.layers.set(1);const r=new he,g=new he,P=new he,i=new xo;return{rt:b,virtualCam:p,lookDir:r,target:g,up:P,reflMatrix:i}},[e]);_.useEffect(()=>(v?(m.uniforms.uReflectMap.value=v.rt.texture,m.uniforms.uUseReflect.value=1):(m.uniforms.uReflectMap.value=null,m.uniforms.uUseReflect.value=0),()=>{v&&v.rt.dispose()}),[v,m]);const w=e==="high"?520:e==="medium"?280:140,W=_.useMemo(()=>{const u=new wo(.022,1.35),b=new zs;b.index=u.index,b.attributes.position=u.attributes.position;const p=new Float32Array(w*3),r=new Float32Array(w);for(let g=0;g<w;g++)p[g*3+0]=(Math.random()-.5)*68,p[g*3+1]=Math.random()*28,p[g*3+2]=(Math.random()-.5)*68,r[g]=15+Math.random()*8.5;return b.setAttribute("aOffset",new Gt(p,3)),b.setAttribute("aSpeed",new Gt(r,1)),b.instanceCount=w,u.dispose(),b},[w]);return _.useEffect(()=>()=>W.dispose(),[W]),jt(u=>{const b=u.clock.elapsedTime;m.uniforms.uTime.value=b,f.uniforms.uTime.value=b,f.uniforms.uCamPos.value.copy(n.position);const p=m.uniforms.uBoatPos.value;for(let x=0;x<3;x++){const c=bt[x];c&&c.active?p[x].set(c.x,c.z,c.dirX,c.dirZ):p[x].set(0,999,0,-1)}if(!v||!d.current)return;const{rt:r,virtualCam:g,lookDir:P,target:i,up:S,reflMatrix:h}=v;g.fov=n.fov,g.aspect=n.aspect,g.near=n.near,g.far=Math.min(n.far,135),g.updateProjectionMatrix(),g.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(P),i.copy(n.position).add(P),i.y=-i.y,S.set(0,1,0).applyQuaternion(n.quaternion),S.y=-S.y,g.up.copy(S),g.lookAt(i),g.updateMatrixWorld(),g.updateMatrixWorld(!0),h.copy(oa),h.multiply(g.projectionMatrix),h.multiply(g.matrixWorldInverse),m.uniforms.uReflectMatrix.value.copy(h),d.current.visible=!1;const T=s.getRenderTarget();s.setRenderTarget(r),s.clear(),s.render(l,g),s.setRenderTarget(T),d.current.visible=!0}),o.jsx("group",{name:"CanalWaterAndRain",children:o.jsx("mesh",{ref:d,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:m,renderOrder:1,children:o.jsx("planeGeometry",{args:[360,640,1,1]})})})}Ws({maxConcurrent:6,maxRetries:1/0});function aa({ctrlRef:e,scrollEntered:s,onWaypointChange:l,onCruiseChange:n,onOverviewChange:d,onReady:m}){const{camera:f,gl:v}=eo(),w=_.useRef({currentPos:new he(...Ge.vista.pos),currentTarget:new he(...Ge.vista.target),goalPos:new he(...Ge.vista.pos),goalTarget:new he(...Ge.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),W=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,u=()=>W()?210:250;_.useEffect(()=>{const i=()=>{if(typeof window>"u")return;const S=window.innerWidth/Math.max(1,window.innerHeight),h=S<1?Math.min(50,Math.max(43,Math.round(42/Math.pow(S,.24)))):42;Math.abs(f.fov-h)>.5&&(f.fov=h,f.updateProjectionMatrix())};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",i),()=>{window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i)}},[f]);const b=()=>{const i=w.current,S=i.goalPos.clone().sub(i.goalTarget);i.orbitRadius=Math.max(8,Math.min(u(),S.length())),i.orbitYaw=Math.atan2(S.x,S.z),i.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,S.y/i.orbitRadius)))},p=i=>{const S=Math.max(0,Math.min(1,(i.y-10)/60)),h=(W(),1),T=-84-S*95*h,x=76+S*100*h;i.z=Math.max(T,Math.min(x,i.z));const c=ce(i.z),M=i.x-c,L=Math.abs(M),G=24+S*125*h;L>G&&(i.x=c+Math.sign(M)*G);const F=Math.max(0,(Math.abs(i.x-c)-16)/22),C=F>0?4.5+F*24:2.2,t=Math.max(C,Oe(i.x,i.z)+1.6);i.y<t&&(i.y=t),i.y>155&&(i.y=155)},r=i=>{const S=Ge[i]||Ge.vista,h=new he(...S.pos),T=new he(...S.target);if(W()){const x=i==="overview"?1.16:i==="vista"?1.08:1.1,c=h.clone().sub(T).multiplyScalar(x);h.copy(T).add(c),p(h)}return{pos:h,target:T}};_.useEffect(()=>{const{pos:i,target:S}=r("vista"),h=w.current;h.currentPos.copy(i),h.currentTarget.copy(S),h.goalPos.copy(i),h.goalTarget.copy(S),f.position.copy(i),f.lookAt(S),b()},[f]),_.useImperativeHandle(e,()=>({playEntrance:()=>{const i=w.current;i.isCruise=!1,i.isOverview=!1;const{pos:S,target:h}=r("vista");i.currentPos.set(S.x,S.y+5.5,S.z+15),i.currentTarget.set(h.x,h.y+2.5,h.z),i.goalPos.copy(S),i.goalTarget.copy(h),i.isFlying=!0,b()},flyTo:i=>{const{pos:S,target:h}=r(i),T=w.current;T.isCruise=!1,T.isOverview=i==="overview",T.goalPos.copy(S),T.goalTarget.copy(h),T.isFlying=!0,b()},setCruise:i=>{const S=w.current;S.isOverview=!1,S.isCruise=i,i&&(S.isFlying=!1,S.cruiseT=0)},setOverview:i=>{const S=w.current;S.isCruise=!1,S.isOverview=i;const{pos:h,target:T}=r(i?"overview":"vista");S.goalPos.copy(h),S.goalTarget.copy(T),S.isFlying=!0,b()}}),[]),_.useEffect(()=>{const i=v.domElement;i.style.cursor="grab";const S=C=>{if(!s||C.button!==0)return;const t=w.current;t.isDragging=!0,t.lastX=C.clientX,t.lastY=C.clientY,t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,d&&d(!1)),b(),i.style.cursor="grabbing"},h=C=>{const t=w.current;if(!t.isDragging)return;const z=C.clientX-t.lastX,N=C.clientY-t.lastY;t.lastX=C.clientX,t.lastY=C.clientY,t.orbitYaw-=z*.0052,t.orbitPitch=Math.max(.06,Math.min(1.18,t.orbitPitch+N*.0042));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),p(t.goalPos)},T=()=>{w.current.isDragging=!1,i.style.cursor="grab"},x=C=>{if(!s)return;C.preventDefault();const t=w.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),b();const z=C.deltaY<0,N=Math.min(5.5,Math.abs(C.deltaY)*.022);if(z&&t.orbitRadius<=16){const X=t.goalTarget.clone().sub(t.goalPos);X.y*=.25,X.lengthSq()>1e-4&&(X.normalize().multiplyScalar(N),t.goalPos.z+X.z>-34&&(t.goalPos.add(X),t.goalTarget.add(X),t.goalPos.y=Math.max(4.6,t.goalPos.y),p(t.goalPos),b()));return}if(!z&&t.goalTarget.z<-12&&t.orbitRadius>=22){const X=t.goalPos.clone().sub(t.goalTarget);X.y*=.25,X.lengthSq()>1e-4&&(X.normalize().multiplyScalar(N),t.goalPos.add(X),t.goalTarget.add(X),t.goalTarget.z>-8&&(t.goalTarget.z=-8),p(t.goalPos),b());return}t.orbitRadius=Math.max(12,Math.min(u(),t.orbitRadius*(1+C.deltaY*.00105)));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),p(t.goalPos)};let c=0;const M=(C,t)=>Math.hypot(C.clientX-t.clientX,C.clientY-t.clientY),L=C=>{if(!s)return;const t=w.current;t.isFlying=!1,t.isCruise&&(t.isCruise=!1,n&&n(!1)),t.isOverview&&(t.isOverview=!1,d&&d(!1)),b(),C.touches.length===1?(t.isDragging=!0,t.lastX=C.touches[0].clientX,t.lastY=C.touches[0].clientY,c=0):C.touches.length>=2&&(t.isDragging=!1,c=M(C.touches[0],C.touches[1]))},G=C=>{if(!s)return;const t=w.current;if(C.touches.length>=2&&c>0){C.preventDefault();const z=M(C.touches[0],C.touches[1]),N=c/Math.max(10,z);c=z,t.orbitRadius=Math.max(9,Math.min(u(),t.orbitRadius*N));const O=Math.cos(t.orbitPitch);t.goalPos.set(t.goalTarget.x+Math.sin(t.orbitYaw)*O*t.orbitRadius,t.goalTarget.y+Math.sin(t.orbitPitch)*t.orbitRadius,t.goalTarget.z+Math.cos(t.orbitYaw)*O*t.orbitRadius),p(t.goalPos)}},F=C=>{C.touches.length<2&&(c=0),C.touches.length===0&&(w.current.isDragging=!1)};return i.addEventListener("pointerdown",S),window.addEventListener("pointermove",h),window.addEventListener("pointerup",T),i.addEventListener("wheel",x,{passive:!1}),i.addEventListener("touchstart",L,{passive:!0}),i.addEventListener("touchmove",G,{passive:!1}),i.addEventListener("touchend",F,{passive:!0}),()=>{i.removeEventListener("pointerdown",S),window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",T),i.removeEventListener("wheel",x),i.removeEventListener("touchstart",L),i.removeEventListener("touchmove",G),i.removeEventListener("touchend",F)}},[v,s,n,d]);const g=_.useMemo(()=>{const i=[new he(...Ge.vista.pos),...Ft.map(h=>new he(...Ge[h].pos))],S=[new he(...Ge.vista.target),...Ft.map(h=>new he(...Ge[h].target))];return{pos:new go(i),look:new go(S)}},[]),P=_.useRef(-1);return jt((i,S)=>{const h=w.current,T=Math.min(S,.05);if(h.isCruise){h.cruiseT=(h.cruiseT+T*.022)%1,g.pos.getPointAt(h.cruiseT,h.goalPos),g.look.getPointAt(h.cruiseT,h.goalTarget);const M=Math.min(Ft.length-1,Math.floor(h.cruiseT*Ft.length));M!==P.current&&(P.current=M,l&&l(Ft[M]))}const x=h.isDragging?11.5:h.isFlying?4.4:6,c=1-Math.exp(-x*T);h.currentPos.lerp(h.goalPos,c),h.currentTarget.lerp(h.goalTarget,c),f.position.set(h.currentPos.x,h.currentPos.y,h.currentPos.z),f.lookAt(h.currentTarget)}),null}function na(){const{gl:e,scene:s,camera:l}=eo(),n=_.useRef(!1);return _.useEffect(()=>{if(n.current)return;const d=setTimeout(()=>{if(!n.current){n.current=!0;try{e.compile(s,l)}catch{}}},180);return()=>clearTimeout(d)},[e,s,l]),null}class po extends zo.Component{constructor(s){super(s),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(s){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,s),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function ho({onMounted:e}){const s=_.useRef(!1);return _.useEffect(()=>{s.current||(s.current=!0,e())},[e]),null}function ra({allMounted:e,coreFailed:s,onLoadProgress:l,onReady:n,onLoadIssue:d}){const m=_.useRef(!1),f=_.useRef(0),v=_.useRef(0),w=_.useRef(n),W=_.useRef(l),u=_.useRef(d);return _.useEffect(()=>{w.current=n,W.current=l,u.current=d},[n,l,d]),_.useEffect(()=>{const b=Cs,p=b.onProgress,r=b.onLoad,g=b.onError,P=(i,S,h,T=!1)=>{if(m.current&&!T)return;const x=performance.now();if(!T&&x-v.current<120)return;v.current=x;const c=Math.min(99,Math.max(0,Math.round(i)));c>f.current&&(f.current=c),W.current&&W.current({progress:T?100:f.current,loaded:S,total:h,active:!T})};return b.onProgress=(i,S,h)=>{try{typeof p=="function"&&p(i,S,h)}catch{}const T=h>0?S/h*95:0;P(T,S,h,!1)},b.onLoad=()=>{try{typeof r=="function"&&r()}catch{}P(98,1,1,!1)},b.onError=i=>{try{typeof g=="function"&&g(i)}catch{}},()=>{b.onProgress=p,b.onLoad=r,b.onError=g}},[]),_.useEffect(()=>{if(!e||m.current)return;const b=setTimeout(()=>{m.current||(m.current=!0,f.current=100,W.current&&W.current({progress:100,loaded:1,total:1,active:!1}),w.current&&w.current())},280);return()=>clearTimeout(b)},[e]),_.useEffect(()=>{s&&!m.current&&u.current&&u.current("failed")},[s]),_.useEffect(()=>{const b=setTimeout(()=>{!m.current&&!s&&u.current&&u.current("slow")},32e3);return()=>clearTimeout(b)},[s]),null}function ia(e,s=1){if(typeof window>"u")return 1;const l=e==="high"?21e5:e==="medium"?135e4:85e4,n=Math.max(1,window.innerWidth*window.innerHeight),d=Math.sqrt(l/n),m=e==="high"?1.65:e==="medium"?1.25:1,f=window.devicePixelRatio||1,v=Math.min(f,m,d)*s;return Math.max(.75,Math.min(1.65,Number(v.toFixed(2))))}const la=_.forwardRef(function({quality:s,paused:l,scrollEntered:n,bridgeFanFlipped:d,onReady:m,onLoadProgress:f,onLoadIssue:v,onWaypointChange:w,onCruiseChange:W,onOverviewChange:u,onHoverArtifact:b,onClickArtifact:p,onAutoDowngrade:r},g){const P=_.useRef(null),i=_.useRef(!1),[S,h]=_.useState(1),[T,x]=_.useState({hills:"loading",exhibits:"loading",village:"loading"}),[c,M]=_.useState(!1),L=_.useMemo(()=>()=>x(D=>D.hills==="mounted"?D:{...D,hills:"mounted"}),[]),G=_.useMemo(()=>()=>x(D=>D.exhibits==="mounted"?D:{...D,exhibits:"mounted"}),[]),F=_.useMemo(()=>()=>x(D=>D.village==="mounted"?D:{...D,village:"mounted"}),[]),C=_.useMemo(()=>()=>x(D=>D.hills==="failed"?D:{...D,hills:"failed"}),[]),t=_.useMemo(()=>()=>x(D=>D.exhibits==="failed"?D:{...D,exhibits:"failed"}),[]),z=_.useMemo(()=>()=>x(D=>D.village==="failed"?D:{...D,village:"failed"}),[]);_.useEffect(()=>{if(c)return;if(T.hills!=="loading"||T.exhibits!=="loading"){M(!0);return}const D=setTimeout(()=>M(!0),2200);return()=>clearTimeout(D)},[c,T.hills,T.exhibits]);const N=T.hills==="failed"||T.exhibits==="failed",O=T.hills==="mounted"&&T.exhibits==="mounted"&&T.village!=="loading";_.useImperativeHandle(g,()=>({playEntrance:()=>P.current&&P.current.playEntrance(),flyTo:D=>P.current&&P.current.flyTo(D),setCruise:D=>P.current&&P.current.setCruise(D),setOverview:D=>P.current&&P.current.setOverview(D)}));const X=ia(s,S);return o.jsxs(Ms,{dpr:X,frameloop:l?"never":"always",shadows:!1,gl:{antialias:s!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.9,far:980,position:Ge.vista.pos},onCreated:({gl:D,scene:ee})=>{D.toneMapping=ks,D.toneMappingExposure=.96,D.outputColorSpace=Te,ee.background=new Q("#c8d4d8"),ee.fog=new Ps("#9fb2ba",95e-5)},children:[o.jsx(Ss,{bounds:()=>[32,54],onChange:({factor:D})=>{s!=="low"&&h(.85+D*.15)},onDecline:()=>{if(i.current||s==="low")return;i.current=!0,r&&r(s==="high"?"medium":"low")}}),o.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:D=>D.layers.enable(1)}),o.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:D=>D.layers.enable(1)}),o.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:D=>D.layers.enable(1)}),o.jsx(aa,{ctrlRef:P,scrollEntered:n,onWaypointChange:w,onCruiseChange:W,onOverviewChange:u,onReady:m}),o.jsx(sa,{quality:s}),o.jsx(na,{}),o.jsx(po,{name:"TaihuHills",onFail:C,children:o.jsxs(_.Suspense,{fallback:null,children:[o.jsx(Es,{quality:s}),o.jsx(ho,{onMounted:L})]})}),o.jsx(po,{name:"SevenExhibits",onFail:t,children:o.jsxs(_.Suspense,{fallback:null,children:[o.jsx(ta,{bridgeFanFlipped:d,onHoverArtifact:b,onClickArtifact:p}),o.jsx(ho,{onMounted:G})]})}),c&&o.jsx(po,{name:"SuzhouVillage",onFail:z,children:o.jsxs(_.Suspense,{fallback:null,children:[o.jsx(qs,{quality:s}),o.jsx(ho,{onMounted:F})]})}),o.jsx(ra,{allMounted:O,coreFailed:N,onLoadProgress:f,onReady:m,onLoadIssue:v})]})}),da=zo.memo(la);export{da as default};
