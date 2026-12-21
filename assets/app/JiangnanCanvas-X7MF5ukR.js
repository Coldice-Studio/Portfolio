import{F as rs,I as is,a as ls,C as Q,S as ot,V as Ut,M as bo,b as be,D as Re,B as cs,d as je,e as Ee,f as Bo,g as Wt,u as oo,h as At,r as G,E as us,i as _e,k as Wo,L as Qt,N as Do,P as ds,l as fs,m as Ce,n as so,o as Tt,j as o,p as _t,q as tt,O as vt,s as it,t as Me,v as He,T as Ho,w as ms,x as Mo,y as Te,z as rt,A as hs,G as ps,H as $t,J as gs,K as Ot,Q as yo,U as Yo,W as Lo,X as vs,Y as To,Z as xs,$ as Io,R as zo,a0 as ys,a1 as ws,a2 as bs,a3 as Ms,a4 as zs,a5 as Ss,a6 as ks,a7 as Cs,a8 as Ps,a9 as js,aa as Ws}from"./vendor-three-BlaTOkz6.js";import{A as Rt}from"./index-DYhWxy2C.js";let Fo=!1;function Ts({maxConcurrent:t=6,maxRetries:e=1/0}={}){if(Fo||typeof window>"u")return;Fo=!0;let c=0;const a=[],l=()=>{for(;c<t&&a.length>0;){const u=a.shift();c+=1,u(()=>{c=Math.max(0,c-1),l()})}},p=u=>{a.push(u),l()},m=u=>typeof u=="string"&&u.length>0&&!u.startsWith("data:")&&!u.startsWith("blob:"),g=(u,b)=>{if(b<=0)return u;const d=u.includes("?")?"&":"?";return`${u}${d}_r=${b}`},v=(u,b)=>{const d=Math.min(4500,800*b)+Math.round(Math.random()*350);if(typeof navigator<"u"&&navigator.onLine===!1){const h=()=>{window.removeEventListener("online",h),setTimeout(u,300)};window.addEventListener("online",h);return}setTimeout(u,d)},C=u=>{if(!u||!u.prototype||!u.prototype.load)return;const b=u.prototype.load;u.prototype.load=function(h,r,x,i){if(!m(h))return b.call(this,h,r,x,i);const S=this;let w=0;const j=()=>{p(y=>{let M=!1;const f=(_,F)=>{M||(M=!0,y(),typeof _=="function"&&_(F))},A=g(h,w);try{b.call(S,A,_=>f(r,_),x,_=>{M||(M=!0,y(),w<e?(w+=1,v(j,w)):typeof i=="function"&&i(_))})}catch(_){M||(M=!0,y(),w<e?(w+=1,v(j,w)):typeof i=="function"&&i(_))}})};j()}};C(rs),C(is),C(ls)}const K=.92,Fs=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-61,-9.8],[-74,-8.2],[-90,-11.6],[-108,-18.5],[-128,-22.2],[-152,-19.8],[-180,-25.4],[-210,-34]],Rs=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-60,6.2],[-73,2.4],[-89,-2.2],[-108,-8.1],[-128,-13.4],[-152,-11.8],[-180,-18.2],[-210,-27.4]];function Eo(t,e){if(e>=t[0][0])return t[0][1];const c=t.length-1;if(e<=t[c][0])return t[c][1];for(let a=0;a<c;a++){const l=t[a][0],p=t[a+1][0];if(e<=l&&e>=p){const m=(l-e)/(l-p),g=m<.14?.5*(m/.14)*(m/.14)*.28:m>.86?1-.5*((1-m)/.14)*((1-m)/.14)*.28:m;return t[a][1]+(t[a+1][1]-t[a][1])*g}}return t[c][1]}function Bt(t){return Eo(Fs,t)}function Dt(t){return Eo(Rs,t)}function de(t){return .5*(Bt(t)+Dt(t))}function Pe(t){return .5*(Dt(t)-Bt(t))}function eo(t){const c=de(t-.6)-de(t+.6);return Math.atan2(c,2*.6)}const Ge=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function qe(t,e){const c=Math.max(0,e),a=Math.min(1,c/10),l=a*a*(3-2*a),p=Math.sin(c*t.curveFreq+t.phase)-Math.sin(t.phase),m=Math.sin(c*t.curveFreq2+t.phase2)-Math.sin(t.phase2),g=Math.max(0,(c-18)/88),v=(t.outerSweep||0)*g*g;return t.z+l*(c*t.drift+t.curveAmp*p+t.curveAmp2*m+v)}function gt(t,e){const c=Math.max(0,e);if(c>=t.length)return 0;const a=1-.24*Math.min(1,c/(t.length*.72)),l=Math.sin(c*.11+t.phase*1.3)*t.widthWave,p=Math.max(.76,t.halfW*a+l),m=34;if(c>t.length-m){const g=Math.max(0,(t.length-c)/m),v=g*g*(3-2*g);return p*v}return p}const et=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function St(t,e){const c=Ge[t.parentIdx],a=qe(c,t.startD),l=Math.max(0,e-t.startD),p=l*l/(l+10),m=Math.sin(l*t.freq1+t.phase)-Math.sin(t.phase),g=Math.sin(l*t.freq2+t.phase2)-Math.sin(t.phase2),v=l/78,C=(t.outerSweep||0)*v*v;return a+t.dirZ*(p*t.forkSlope)+t.bendAmp*m+t.bendAmp2*g+C}function kt(t,e){if(e>=t.endD)return 0;const c=Math.max(0,e-t.startD),a=1-.22*Math.min(1,c/((t.endD-t.startD)*.72)),l=Math.max(.62,t.halfW*a+Math.sin(c*.14+t.phase)*.1),p=28;if(e>t.endD-p){const m=Math.max(0,(t.endD-e)/p),g=m*m*(3-2*m);return l*g}return l}function io(t,e){const c=Ge[t.parentIdx],a=de(c.z),l=Pe(c.z),p=St(t,e);return{x:a+c.side*(l+e),z:p,hw:kt(t,e),side:c.side,d:e}}function ut(t,e,c,a=0){const l=Ge[t],p=de(l.z),m=Pe(l.z),g=(e-p)*l.side-m;if(g>=-.8&&g<=l.length+a){const v=qe(l,Math.max(0,g)),C=gt(l,Math.max(0,g));if(C>.08&&Math.abs(c-v)<=C+a)return!0}return!1}function dt(t,e,c,a=0){const l=et[t],p=Ge[l.parentIdx],m=de(p.z),g=Pe(p.z),v=(e-m)*p.side-g;if(v>=l.startD-1&&v<=l.endD+a){const C=Math.max(l.startD,v),u=St(l,C),b=kt(l,C);if(b>.08&&Math.abs(c-u)<=b+a)return!0}return!1}function pt(t,e,c=0){for(let a=0;a<Ge.length;a++)if(ut(a,t,e,c))return!0;for(let a=0;a<et.length;a++)if(dt(a,t,e,c))return!0;return!1}function Ve(t,e){const c=Bt(e),a=Dt(e);if(t>=c&&t<=a)return-1.65;const l=t>a?t-a:c-t;if(l<=72)return K;const p=Math.min(1,(l-72)/18),m=p*p*(3-2*p),g=K*(1-m)+.52*m;if(l<=190)return g;const v=Math.min(1,(l-190)/85);return g+v*v*2.8}function ce(t,e,c=5.4){const a=de(t),l=Pe(t),p=a+e*(l+c),m=eo(t),g=(e>0?-Math.PI*.5:Math.PI*.5)-m*.75,v=Ve(p,t);return{x:p,y:v,z:t,rotY:g,side:e}}function lo(t,e=5,c=5.2){const a=de(t.z+c),l=Pe(t.z+c);return[a-t.side*Math.min(l-1.8,3.6),e,t.z+c]}function Gs(){const e={...ce(48,1,4.15),rotY:-.22},c=ce(43.5,-1,2.55),a=ce(26.5,1,2.45),l=ce(1.5,-1,2.15),p=15,m={x:de(p),y:0,z:p,rotY:-eo(p),side:0},g=-14.5,v={x:de(g),y:.92,z:g,rotY:-eo(g),side:0},C=-43,u={x:de(C),y:1.05,z:C,rotY:0,side:0};return{vista:{pos:[de(60.5)+.3,5.8,60.5],target:[de(15)-.6,3.8,-6],anchor:[de(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[e.x-1.35,3.35,e.z+8.4],target:[e.x+.45,3.1,e.z+.4],anchor:[e.x,e.y,e.z],placement:e},codeVideo:{pos:lo(c,4.2,5.2),target:[c.x,3.4,c.z],anchor:[c.x,c.y,c.z],placement:c},expoVideo:{pos:lo(a,4.3,6.2),target:[a.x,3.85,a.z],anchor:[a.x,a.y,a.z],placement:a},poster:{pos:lo(l,4.9,8.2),target:[l.x,4.8,l.z],anchor:[l.x,l.y,l.z],placement:l},brochure:{pos:[m.x+.3,6.4,m.z+13.8],target:[m.x,5.6,m.z],anchor:[m.x,m.y,m.z],placement:m},linkedin:{pos:[v.x+.3,4.4,v.z+13],target:[v.x,3.7,v.z],anchor:[v.x,v.y,v.z],placement:v},web:{pos:[u.x-.6,5.1,u.z+22.4],target:[u.x+1.8,4,u.z-2.5],anchor:[u.x,u.y,u.z],placement:u}}}const De=Gs(),Mt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],So=.0024,Ye={skyZenith:new Q("#798f99"),skyMid:new Q("#94a8b1"),skyHorizon:new Q("#b3c3ca"),fogColor:new Q("#9fb2ba"),mistColor:new Q("#b4c4cb"),waterDeep:new Q("#142523"),waterMid:new Q("#223835"),waterSkyTint:new Q("#b6cad3")},lt=`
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
`;let co=null;function No(){if(co)return co;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),c=e.createRadialGradient(32,32,2,32,32,31);c.addColorStop(0,"rgba(255, 224, 158, 0.95)"),c.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),c.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),c.addColorStop(1,"rgba(220, 96, 24, 0.0)"),e.fillStyle=c,e.fillRect(0,0,64,64);const a=new Wt(t);return a.colorSpace=je,a.needsUpdate=!0,co=a,a}function ao(t,{fogStart:e=20,fogEnd:c=305,waterDamp:a=.28,brightness:l=1.06,colorTint:p="#ffffff",plasterLift:m=1,bluestoneMap:g=null,floorBlendMaxY:v=-1,cacheKey:C="hy-ink-pbr-rain-v1"}={}){const u=t.clone();u.side=Re,u.fog=!1,u.metalnessMap=null,u.metalness=0,u.roughness=.88,u.envMapIntensity=1.65,u.map&&(u.map.colorSpace=je,u.map.anisotropy=4,u.map.needsUpdate=!0),u.normalMap&&(u.normalScale=new Ee(.88,.88));const b=!!(g&&v>0);return u.customProgramCacheKey=()=>b?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",u.onBeforeCompile=d=>{d.uniforms.uHyFogColor={value:Ye.fogColor},d.uniforms.uHyFogStart={value:e},d.uniforms.uHyFogEnd={value:c},d.uniforms.uHyWaterDamp={value:a},d.uniforms.uHyBrightness={value:l},d.uniforms.uHyColorTint={value:new Q(p)},d.uniforms.uHyPlasterLift={value:m},d.uniforms.uHyFloorStoneMap={value:g||u.map},d.uniforms.uHyFloorMaxY={value:b?v:-99},d.uniforms.uHyStoneTint={value:new Q("#737a78")},d.vertexShader=d.vertexShader.replace("#include <common>",`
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
        `),d.fragmentShader=d.fragmentShader.replace("#include <common>",`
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
        ${lt}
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
        `)},u.needsUpdate=!0,u}function As(t=null){return new ot({side:cs,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:t},uHasSkyMap:{value:t?1:0},uZenith:{value:Ye.skyZenith},uHorizon:{value:Ye.skyHorizon},uFogColor:{value:Ye.fogColor}},vertexShader:`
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

      float skyHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float skyNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(skyHash(i), skyHash(i + vec2(1.0, 0.0)), f.x),
          mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float skyFbm(vec2 p) {
        return skyNoise(p) * 0.65 + skyNoise(p * 2.15 + vec2(7.3, 11.4)) * 0.35;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        vec3 col;
        float az = atan(dir.x, -dir.z);
        float elev = clamp(dir.y, 0.0, 1.0);

        if (uHasSkyMap > 0.5) {
          float u = fract(az / 6.2831853 + 0.5 + uTime * 0.0012);
          float v = clamp(0.5 + asin(clamp(dir.y, -1.0, 1.0)) / 3.14159265, 0.002, 0.998);
          col = texture2D(uSkyMap, vec2(u, v)).rgb * vec3(0.66, 0.72, 0.74);
        } else {
          col = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, elev));
        }

        // v63: Soft Xuan-paper watercolor cloud washes & luminous sky break (eliminates flat lead-grey slab)
        vec2 cloudUv = vec2(az * 1.65 + uTime * 0.0055, elev * 4.4);
        float cloudWash = skyFbm(cloudUv);
        float cloudWisp = skyFbm(cloudUv * 2.1 - vec2(uTime * 0.008, 3.2));
        float cloudMask = smoothstep(0.04, 0.42, elev) * (1.0 - smoothstep(0.55, 0.95, elev));
        vec3 xuanCloud = vec3(0.84, 0.86, 0.84);
        vec3 indigoWash = vec3(0.52, 0.60, 0.64);
        col = mix(col, xuanCloud, smoothstep(0.46, 0.80, cloudWash) * cloudMask * 0.34);
        col = mix(col, indigoWash, smoothstep(0.50, 0.84, cloudWisp) * smoothstep(0.18, 0.68, elev) * 0.24);

        // Soft warm-ivory break right above the north canal horizon so mountains silhouette crisply
        float northBreak = exp(-pow(az * 1.15, 2.0)) * smoothstep(0.0, 0.14, elev) * (1.0 - smoothstep(0.16, 0.48, elev));
        col = mix(col, vec3(0.87, 0.88, 0.85), northBreak * 0.22);

        // Seamless horizon mist blend below/at the skyline so distant hills dissolve cleanly
        float horizonFade = 1.0 - smoothstep(-0.02, 0.085, dir.y);
        col = mix(col, uFogColor, horizonFade * 0.92);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Qe({map:t=null,baseColor:e="#ffffff",uvScale:c=1,wetnessStrength:a=.36,mossTint:l="#3d4c41",aoStrength:p=.85,aoFloor:m=.48,fogStart:g=20,fogEnd:v=305,fogDensityMul:C=1,fogMax:u=1,isInstanced:b=!1,worldTriplanar:d=!1,side:h=Bo}){const r={};return b&&(r.USE_INSTANCE_SEED=""),d&&(r.USE_WORLD_TRIPLANAR=""),new ot({side:h,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uBaseColor:{value:new Q(e)},uUvScale:{value:c},uWetness:{value:a},uMossTint:{value:new Q(l)},uAoStrength:{value:p},uAoFloor:{value:m},uFogColor:{value:Ye.fogColor},uFogStart:{value:g},uFogEnd:{value:v},uFogDensityMul:{value:C},uFogMax:{value:u}},defines:r,vertexShader:`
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
      ${lt}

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
    `})}function zt({map:t,tint:e="#5b6e56",swayAmp:c=.15,fogStart:a=20,fogEnd:l=280}){return new ot({side:Re,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:t},uTime:{value:0},uTint:{value:new Q(e)},uSwayAmp:{value:c},uFogColor:{value:Ye.fogColor},uFogStart:{value:a},uFogEnd:{value:l}},vertexShader:`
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

      ${lt}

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
    `})}function uo({vegColor:t="#33423d",rockColor:e="#485654",crestColor:c="#5c6a6a",rockStrength:a=.48,footMinY:l=1.5,footMaxY:p=10.5,waistMinY:m=7,waistMaxY:g=18.5,wispOpacity:v=.32,wispSpeed:C=.007,layerFade:u=.08,brushScale:b=.042}){return new ot({uniforms:{uTime:{value:0},uVegColor:{value:new Q(t)},uRockColor:{value:new Q(e)},uCrestColor:{value:new Q(c)},uRockStrength:{value:a},uFogColor:{value:Ye.fogColor},uCloudColor:{value:Ye.mistColor},uFogDensity:{value:So},uFootMinY:{value:l},uFootMaxY:{value:p},uWaistMinY:{value:m},uWaistMaxY:{value:g},uWispOpacity:{value:v},uWispSpeed:{value:C},uLayerFade:{value:u},uBrushScale:{value:b}},vertexShader:`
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
      ${lt}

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

        // 4. v63 Ink-wash ridge contour ("远山淡、中景透、前景实"):
        // Subtle darker ink-brush edge along upper ridge crest while lower slope melts softly into Xuan mist
        float ridgeInkStroke = smoothstep(0.62, 0.96, heightNorm) * (1.0 - uLayerFade * 1.15);
        col = mix(col, col * vec3(0.76, 0.81, 0.84), clamp(ridgeInkStroke * 0.42, 0.0, 0.38));

        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 0.74);
        float camHigh = smoothstep(18.0, 62.0, cameraPosition.y);
        float upperClarity = 1.0 - smoothstep(0.32, 0.95, heightNorm) * 0.30;
        float aerialAmt = clamp(max(hFog * upperClarity, uLayerFade * (1.0 - camHigh * 0.30)), 0.0, 0.84);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), aerialAmt * 0.28);
        col = mix(col, uFogColor, aerialAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function ht(t,{side:e=Bo,softenAmount:c=.72,fogBoost:a=1.15,shade:l=.62,desat:p=.36,paperTint:m="#d8ceb8",opacity:g=1,circularMask:v=!1}={}){return new ot({side:e,transparent:g<.99||v,depthWrite:g>=.99&&!v,uniforms:{uMap:{value:t},uFogColor:{value:Ye.fogColor},uFogDensity:{value:So},uSoftenAmount:{value:c},uFogBoost:{value:a},uShade:{value:l},uDesat:{value:p},uPaperTint:{value:new Q(m)},uHover:{value:0},uOpacity:{value:g},uCircular:{value:v?1:0}},vertexShader:`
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
      ${lt}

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
    `})}function fo(t,{phase:e=0,swayAmp:c=.14,softenAmount:a=.5,fogBoost:l=1.05,shade:p=.72,desat:m=.24,paperTint:g="#ded6c3"}={}){return new ot({side:Re,uniforms:{uMap:{value:t},uTime:{value:0},uPhase:{value:e},uSwayAmp:{value:c},uFogColor:{value:Ye.fogColor},uFogDensity:{value:So},uSoftenAmount:{value:a},uFogBoost:{value:l},uShade:{value:p},uDesat:{value:m},uPaperTint:{value:new Q(g)},uHover:{value:0}},vertexShader:`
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

      ${lt}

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
    `})}function Zt(t=.46,e=.008,c=!0){return new ot({transparent:!0,depthWrite:!1,side:Re,uniforms:{uTime:{value:0},uColor:{value:Ye.mistColor},uOpacity:{value:t},uSpeed:{value:e},uPeriodic:{value:c?1:0}},vertexShader:`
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
    `})}function _s(t=null){return new ot({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new bo},uNormalMap:{value:t},uHasNormalMap:{value:t?1:0},uBoatPos:{value:[new Ut(0,999,0,-1),new Ut(0,999,0,-1),new Ut(0,999,0,-1),new Ut(0,999,0,-1)]},uDeepColor:{value:Ye.waterDeep},uMidColor:{value:Ye.waterMid},uSkyColor:{value:Ye.waterSkyTint},uFogColor:{value:Ye.fogColor}},vertexShader:`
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
            float phase = fract(t * 0.46 + h * 7.3);
            vec2 center = g + vec2(hash2(cell + g + 13.1), hash2(cell + g + 29.7)) - 0.5;
            float d = length(f - center);
            float ring = smoothstep(0.020, 0.0, abs(d - phase * 0.36)) * (1.0 - phase) * smoothstep(0.62, 0.95, h);
            r += ring;
          }
        }
        return clamp(r, 0.0, 1.0);
      }
      ${lt}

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
        for (int i = 0; i < 4; i++) {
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

        // Delicate foreground raindrop micro-ripples (v63: readable concentric ink-water rings up to 38m)
        if (dist < 38.0) {
          float rainFade = 1.0 - smoothstep(14.0, 38.0, dist);
          float rings = rainRings(wp * 0.78, uTime * 0.85);
          col += uSkyColor * rings * rainFade * 0.078;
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
        float farHorizonMelt = 1.0 - smoothstep(-178.0, -118.0, vWorldPos.z);
        float rearHorizonMelt = smoothstep(135.0, 230.0, vWorldPos.z);
        float fogAmt = clamp(max(hFog, max(farHorizonMelt * 0.94, rearHorizonMelt * 0.92)), 0.0, 0.96);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Bs(){return new ot({transparent:!0,depthWrite:!1,side:Re,uniforms:{uTime:{value:0},uCamPos:{value:new be},uColor:{value:new Q("#f0f5f7")}},vertexShader:`
      uniform float uTime;
      uniform vec3 uCamPos;
      attribute vec3 aOffset;
      attribute float aSpeed;
      varying float vAlpha;
      varying float vTaper;

      void main() {
        vec3 box = vec3(44.0, 22.0, 44.0);
        vec3 p = aOffset;
        // Gentle, meditative slow Suzhou drizzle with soft breeze slant
        p.y -= uTime * aSpeed;
        p.x -= uTime * 0.88;

        vec3 rel = mod(p - uCamPos + box * 0.5, box) - box * 0.5;
        vec3 worldCenter = uCamPos + rel;

        // Billboard horizontally toward camera while keeping delicate diagonal rain slant
        vec3 toCam = normalize(vec3(uCamPos.x - worldCenter.x, 0.0, uCamPos.z - worldCenter.z) + vec3(0.0001));
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
        vec3 slantUp = normalize(vec3(0.14, 1.0, 0.0));
        vec3 wp = worldCenter + right * position.x + slantUp * position.y;

        float dist = length(rel.xz);
        float nearFade = smoothstep(2.0, 5.5, dist);
        float farFade = 1.0 - smoothstep(14.0, 23.0, dist);
        float groundFade = smoothstep(0.15, 1.8, worldCenter.y);
        vAlpha = nearFade * farFade * groundFade * 0.30;
        vTaper = 1.0 - abs(position.y) / 0.90;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vTaper;
      void main() {
        float a = vAlpha * smoothstep(0.0, 0.72, vTaper);
        if (a < 0.008) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `})}function Ro(t){const l=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],p=l.length-1,m=[],g=[],v=[],C=[],u=[];for(let h=0;h<=268;h++){const x=230+-590*(h/268),i=de(x),S=Pe(x);for(let w=0;w<=p;w++){const j=l[w],y=i+t*(S+j);let M;w===0?M=-1.65:w===1?M=-1.25:M=Ve(y,x),m.push(y,M,x);const f=w<=1?(M-K)/2.5:j/2.5,A=x/2.5;g.push(f,A),v.push(Math.max(0,j)),C.push(1)}}const b=p+1;for(let h=0;h<268;h++)for(let r=0;r<p;r++){const x=h*b+r,i=x+1,S=x+b,w=S+1;if(r>=2&&l[r]<=136){const j=.25*(m[x*3]+m[i*3]+m[S*3]+m[w*3]),y=.25*(m[x*3+2]+m[i*3+2]+m[S*3+2]+m[w*3+2]);if(pt(j,y,.65)||pt(m[x*3],m[x*3+2],.15)||pt(m[i*3],m[i*3+2],.15)||pt(m[S*3],m[S*3+2],.15)||pt(m[w*3],m[w*3+2],.15))continue}t>0?u.push(x,i,S,i,w,S):u.push(x,S,i,i,S,w)}const d=new it;return d.setAttribute("position",new Me(m,3)),d.setAttribute("uv",new Me(g,2)),d.setAttribute("aBankDist",new Me(v,1)),d.setAttribute("aCreekEdge",new Me(C,1)),d.setIndex(u),d.computeVertexNormals(),d}function Go(t){const l=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],p=l.length,m=[],g=[],v=[];for(let u=0;u<=96;u++){const d=51+-83*(u/96),h=de(d),r=Pe(d);for(let x=0;x<p;x++){const[i,S]=l[x],w=h+t*(r+i);m.push(w,S,d),g.push(x/(p-1),d/2.2)}}for(let u=0;u<96;u++){const b=51+-83*((u+.5)/96);let d=!1;for(let h=0;h<Ge.length;h++){const r=Ge[h];if(r.side===t&&Math.abs(b-r.z)<r.halfW+.35){d=!0;break}}if(!d)for(let h=0;h<p-1;h++){const r=u*p+h,x=r+1,i=r+p,S=i+1;t>0?v.push(r,x,i,x,S,i):v.push(r,i,x,x,i,S)}}const C=new it;return C.setAttribute("position",new Me(m,3)),C.setAttribute("uv",new Me(g,2)),C.setIndex(v),C.computeVertexNormals(),C}function Vt(t,e,c){const a=Math.sin(t*127.1+e*311.7+c*74.7)*43758.5453;return a-Math.floor(a)}function to(t,e,c){const a=Math.floor(t),l=Math.floor(e),p=t-a,m=e-l,g=p*p*(3-2*p),v=m*m*(3-2*m),C=Vt(a,l,c),u=Vt(a+1,l,c),b=Vt(a,l+1,c),d=Vt(a+1,l+1,c);return C+(u-C)*g+(b-C)*v+(C-u-b+d)*g*v}function Ao(t,e,c,a=4){let l=0,p=.5,m=1;for(let g=0;g<a;g++)l+=p*to(t*m,e*m,c+g*19.3),m*=2.04,p*=.5;return l}function mo(t,e,c,a=3){let l=0,p=.5,m=1;for(let g=0;g<a;g++){const v=to(t*m,e*m,c+g*23.7);l+=p*(1-Math.abs(v*2-1)),m*=2.06,p*=.5}return l}function Ds(){const t=[],e=[],c=[],a=[],l=[];let p=0;const m=(h,r,x=0)=>h>Bt(r)-x&&h<Dt(r)+x,g=(h,r,x,i,S=0,w=0,j=1,y=1)=>{const M=r[0]-h[0],f=r[2]-h[2],A=x[0]-h[0],_=x[2]-h[2],F=f*A-M*_,P=F>=0?[h,r,x,i]:[h,i,x,r],s=F>=0?[S,w,j,y]:[S,y,j,w];for(let k=0;k<4;k++){const N=P[k][0],O=P[k][1],V=P[k][2],Y=de(V),ee=Pe(V),te=Math.max(0,Math.abs(N-Y)-ee);t.push(N,O,V),e.push(te/2.5,V/2.5),c.push(te),a.push(s[k])}l.push(p,p+1,p+2,p,p+2,p+3),p+=4},v=(h,r,x)=>{const i=Math.max(0,Math.min(1,(x-h)/(r-h)));return i*i*(3-2*i)},C=4.15,u=78;for(let h=0;h<Ge.length;h++){const r=Ge[h],x=de(r.z),i=Pe(r.z);for(const S of[-1,1])for(let w=0;w<u;w++){const j=w/u*(r.length+2.5),y=(w+1)/u*(r.length+2.5),M=x+r.side*(i+j),f=x+r.side*(i+y),A=gt(r,j),_=gt(r,y),F=qe(r,j)+S*(A>.08?A+.04:-.06),P=qe(r,y)+S*(_>.08?_+.04:-.06),s=F+S*C,k=P+S*C,N=.5*(M+f),O=.5*(F+P),V=.5*(O+.5*(s+k));let Y=m(N,O,.05);if(!Y){for(let le=0;le<et.length;le++)if(dt(le,M,F,.38)||dt(le,f,P,.38)||dt(le,N,O,.38)||dt(le,N,V,.05)){Y=!0;break}}if(Y)continue;const ee=v(42,58,j)*(A>.08?v(.08,.45,A):0),te=v(42,58,y)*(_>.08?v(.08,.45,_):0),oe=Ve(M,F)+.008,We=Ve(f,P)+.008,ie=oe*(1-ee)+.07*ee,ze=We*(1-te)+.07*te,Se=Ve(f,k)+.008,ye=Ve(M,s)+.008;if(g([M,ie,F],[f,ze,P],[f,Se,k],[M,ye,s],0,0,1,1),j>42&&A>.14&&_>.14){const le=F-S*Math.min(.45,A*.42),Ae=P-S*Math.min(.45,_*.42);g([M,-.22,le],[f,-.22,Ae],[f,ze,P],[M,ie,F],0,0,0,0)}}}const b=58;for(let h=0;h<et.length;h++){const r=et[h],x=Ge[r.parentIdx],i=de(x.z),S=Pe(x.z);for(const w of[-1,1])for(let j=0;j<b;j++){const y=r.startD+j/b*(r.endD+2.5-r.startD),M=r.startD+(j+1)/b*(r.endD+2.5-r.startD),f=i+x.side*(S+y),A=i+x.side*(S+M),_=kt(r,y),F=kt(r,M),P=St(r,y)+w*(_>.08?_+.04:-.06),s=St(r,M)+w*(F>.08?F+.04:-.06),k=P+w*C,N=s+w*C,O=.5*(f+A),V=.5*(P+s),Y=.5*(V+.5*(k+N));let ee=m(O,V,.05);if(!ee){for(let Ae=0;Ae<Ge.length;Ae++)if(ut(Ae,f,P,.38)||ut(Ae,A,s,.38)||ut(Ae,O,V,.38)||ut(Ae,O,Y,.05)){ee=!0;break}}if(ee)continue;const te=v(42,58,y)*(_>.08?v(.08,.42,_):0),oe=v(42,58,M)*(F>.08?v(.08,.42,F):0),We=Ve(f,P)+.008,ie=Ve(A,s)+.008,ze=We*(1-te)+.07*te,Se=ie*(1-oe)+.07*oe,ye=Ve(A,N)+.008,le=Ve(f,k)+.008;if(g([f,ze,P],[A,Se,s],[A,ye,N],[f,le,k],0,0,1,1),y>42&&_>.14&&F>.14){const Ae=P-w*Math.min(.4,_*.42),Ne=s-w*Math.min(.4,F*.42);g([f,-.22,Ae],[A,-.22,Ne],[A,Se,s],[f,ze,P],0,0,0,0)}}}const d=new it;return d.setAttribute("position",new Me(t,3)),d.setAttribute("uv",new Me(e,2)),d.setAttribute("aBankDist",new Me(c,1)),d.setAttribute("aCreekEdge",new Me(a,1)),d.setIndex(l),d.computeVertexNormals(),d}function Hs(){const t=[],e=[],c=[];let a=0;const l=(x,i,S,w,j=0)=>{let y=[x,i,S,w];if(j!==0){const M=i[0]-x[0],f=i[1]-x[1],A=S[0]-x[0],_=S[1]-x[1];(M*_-f*A)*j<0&&(y=[x,w,S,i])}for(let M=0;M<4;M++)t.push(y[M][0],y[M][1],y[M][2]),e.push((y[M][0]+y[M][2])*.36,y[M][1]*.45);c.push(a,a+1,a+2,a,a+2,a+3),a+=4},p=(x,i,S,w)=>{const j=i[0]-x[0],y=i[2]-x[2],M=S[0]-x[0],f=S[2]-x[2],_=y*M-j*f>=0?[x,i,S,w]:[x,w,S,i];for(let F=0;F<4;F++)t.push(_[F][0],_[F][1],_[F][2]),e.push(_[F][0]*.42,_[F][2]*.42);c.push(a,a+1,a+2,a,a+2,a+3),a+=4},m=(x,i,S,w,j,y)=>{p([x,w,j],[x,w,y],[i,w,y],[i,w,j]),l([x,S,y],[i,S,y],[i,w,y],[x,w,y]),l([i,S,j],[x,S,j],[x,w,j],[i,w,j]),l([i,S,y],[i,S,j],[i,w,j],[i,w,y]),l([x,S,j],[x,S,y],[x,w,y],[x,w,j])},g=36,v=.28,C=44,u=-1.25,b=.945;for(let x=0;x<Ge.length;x++){const i=Ge[x],S=de(i.z),w=Pe(i.z),j=Math.min(i.length,C);for(const k of[-1,1])for(let N=0;N<g;N++){const O=N/g*j,V=(N+1)/g*j,Y=S+i.side*(w+O),ee=S+i.side*(w+V),te=qe(i,O)+k*gt(i,O),oe=qe(i,V)+k*gt(i,V),We=te+k*v,ie=oe+k*v,ze=.5*(Y+ee),Se=.5*(te+oe);let ye=!1;for(let le=0;le<et.length;le++)if(dt(le,Y,te,.32)||dt(le,ee,oe,.32)||dt(le,ze,Se,.32)){ye=!0;break}ye||(l([Y,u,te],[ee,u,oe],[ee,b,oe],[Y,b,te],-k),p([Y,b,te],[ee,b,oe],[ee,b,ie],[Y,b,We]))}const y=S+i.side*(w+.35),M=S+i.side*(w+2.85),f=Math.min(y,M),A=Math.max(y,M),_=gt(i,1.5)+1.25,F=qe(i,1.5),P=12,s=.96;for(let k=0;k<P;k++){const N=k/P,O=(k+1)/P,V=F-_+N*_*2,Y=F-_+O*_*2,ee=.5*(N+O),te=Math.sin(ee*Math.PI),oe=K+.04+te*s,We=.28+(1-te)*.22;m(f,A,oe-We,oe,V,Y),m(f,f+.22,oe,oe+.54,V,Y),m(A-.22,A,oe,oe+.54,V,Y)}}const d=24,h=.24;for(let x=0;x<et.length;x++){const i=et[x],S=Ge[i.parentIdx],w=de(S.z),j=Pe(S.z),y=Math.min(i.endD,C);if(!(y<=i.startD+1))for(const M of[-1,1])for(let f=0;f<d;f++){const A=i.startD+f/d*(y-i.startD),_=i.startD+(f+1)/d*(y-i.startD),F=w+S.side*(j+A),P=w+S.side*(j+_),s=St(i,A)+M*kt(i,A),k=St(i,_)+M*kt(i,_),N=s+M*h,O=k+M*h,V=.5*(F+P),Y=.5*(s+k);let ee=!1;for(let te=0;te<Ge.length;te++)if(ut(te,F,s,.32)||ut(te,P,k,.32)||ut(te,V,Y,.32)){ee=!0;break}ee||(l([F,u,s],[P,u,k],[P,b-.015,k],[F,b-.015,s],-M),p([F,b-.015,s],[P,b-.015,k],[P,b-.015,O],[F,b-.015,N]))}}const r=new it;return r.setAttribute("position",new Me(t,3)),r.setAttribute("uv",new Me(e,2)),r.setIndex(c),r.computeVertexNormals(),r}function Ys(){return new ot({uniforms:{uTime:{value:0},uFogColor:{value:new Q(Ye.mist)}},vertexShader:`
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

      ${lt}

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
        float outerFade = smoothstep(118.0, 182.0, rad);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.02);
        float fogFinal = clamp(max(hFog, outerFade * 0.90), 0.0, 0.95);
        col = mix(col, uFogColor, fogFinal);

        gl_FragColor = vec4(col, 1.0);
      }
    `,depthWrite:!0,transparent:!1})}function ho({radius:t=210,radialDepth:e=46,segsTheta:c=104,segsR:a=8,baseY:l=-2.2,centerZ:p=-35,frontPeakH:m=36,sidePeakH:g=22,backPeakH:v=24,peaks:C=[],noiseAmp:u=5.2,ridgeAmp:b=3.8,seed:d=11}){const h=[],r=[],x=[],i=new Float32Array(c+1);for(let F=0;F<=c;F++){const P=F===c?0:F/c*Math.PI*2,s=Math.cos(P),k=Math.sin(P),N=Math.pow(Math.max(0,s),1.6),O=Math.pow(Math.max(0,-s),1.4),V=Math.pow(Math.abs(k),1.4);let Y=g*V+m*.44*N+v*.72*O+5.5;for(let ie=0;ie<C.length;ie++){const ze=C[ie];let Se=P-ze.ang;for(;Se>Math.PI;)Se-=Math.PI*2;for(;Se<-Math.PI;)Se+=Math.PI*2;const ye=Se<0?1:ze.skew||.86,le=Se*ye/ze.w;Y+=ze.h*Math.exp(-le*le*.5)}const ee=Math.sin(P*3+d*1.1)*(u*.42)+Math.cos(P*5-d*.7)*(u*.3)+Math.sin(P*7+d*2.3)*(u*.18),te=(Ao(s*3.2+d*.3,k*3.2-d*.2,d,4)-.5)*(u*1.45),oe=(mo(s*6.2+1.2,k*6.2-.9,d+31,3)-.45)*(b*1.25),We=(mo(s*14-.8,k*14+1.4,d+73,2)-.48)*(b*.42);i[F]=Math.max(3.5,Y+ee+te+oe+We)}for(let F=0;F<=a;F++){const P=F/a,s=(P-.5)*e,k=Math.pow(Math.sin(P*Math.PI),.76);for(let N=0;N<=c;N++){const O=N===c?0:N/c*Math.PI*2,V=Math.cos(O),Y=Math.sin(O),ee=Math.sin(O*4+d)*(e*.22)+(to(V*3.2+d,Y*3.2,d)-.5)*(e*.18),te=t+s+ee,oe=te*Y,We=p-te*V,ie=i[N],ze=(Ao(V*5.2+P*1.4,Y*5.2-P*1.1,d+53,3)-.5)*2,Se=(mo(V*7.5+P*1.8,Y*7.5,d+89,2)-.45)*(b*.85),ye=Math.max(0,ie*k+(ze*1.9+Se)*k),le=l+ye;h.push(oe,le,We);const Ae=Math.max(0,Math.min(1,ye/Math.max(4,ie))),Ne=Math.max(0,Math.min(1,.5-ze*.52)),ne=Math.max(.52,Math.min(1,.7+Ae*.26-Math.max(0,-ze)*.16));r.push(Ae,Ne,ne)}}const S=c+1;for(let F=0;F<a;F++)for(let P=0;P<c;P++){const s=F*S+P,k=s+1,N=s+S,O=N+1;x.push(s,k,N,k,O,N)}const w=new it;w.setAttribute("position",new Me(h,3)),w.setAttribute("color",new Me(r,3)),w.setIndex(x),w.computeVertexNormals();const j=[],y=[],M=[],f=Math.max(7.5,m*.28),A=Math.max(8,Math.round(2*Math.PI*t/96));for(let F=0;F<=c;F++){const P=F===c?0:F/c*Math.PI*2,s=Math.cos(P),k=Math.sin(P),N=Math.sin(P*4+d)*(e*.22)+(to(s*3.2+d,k*3.2,d)-.5)*(e*.18),O=t+N,V=O*k,Y=p-O*s,ee=l+i[F],te=F/c*A;j.push(V,ee-f*.34,Y),y.push(te,0),j.push(V,ee+f*.66,Y),y.push(te,1)}for(let F=0;F<c;F++){const P=F*2,s=P+1,k=P+2,N=P+3;M.push(P,k,s,s,k,N)}const _=new it;return _.setAttribute("position",new Me(j,3)),_.setAttribute("uv",new Me(y,2)),_.setIndex(M),_.computeVertexNormals(),{geo:w,canopyGeo:_}}function po(t,e,c,a=-30,l=72){const p=[],m=[],g=[];for(let C=0;C<=l;C++){const u=C/l,b=u*Math.PI*2,d=Math.sin(b)*t,h=a-Math.cos(b)*t;p.push(d,e,h),m.push(u,0),p.push(d,c,h),m.push(u,1)}for(let C=0;C<l;C++){const u=C*2,b=u+1,d=u+2,h=u+3;g.push(u,d,b,b,d,h)}const v=new it;return v.setAttribute("position",new Me(p,3)),v.setAttribute("uv",new Me(m,2)),v.setIndex(g),v}function Ls(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#cfc8ba",e.fillRect(0,0,512,512);let c=137;const a=()=>(c=c*16807%2147483647,(c-1)/2147483646);for(let C=0;C<180;C++){const u=a()*512,b=a()*512,d=18+a()*48,h=10+a()*28,r=Math.round((a()-.5)*26);e.fillStyle=`rgba(${198+r}, ${190+r}, ${176+r}, 0.28)`,e.fillRect(u,b,d,h)}e.fillStyle="#5c4234",e.fillRect(0,0,512,46),e.fillRect(0,452,512,60),e.fillStyle="#765746",e.fillRect(0,46,512,18),e.fillRect(0,434,512,18);const l=4,p=512/l;for(let C=0;C<=l;C++){const u=C*p;e.fillStyle="#5a4032",e.fillRect(u-13,0,26,512),e.fillStyle="#785948",e.fillRect(u-5,0,8,512)}e.strokeStyle="rgba(88, 66, 52, 0.36)",e.lineWidth=3;for(let C=0;C<l;C++){const u=C*p+20,b=(C+1)*p-20;e.strokeRect(u,96,b-u,306)}const m=e.createLinearGradient(0,0,0,170);m.addColorStop(0,"rgba(28, 24, 20, 0.26)"),m.addColorStop(1,"rgba(28, 24, 20, 0)"),e.fillStyle=m,e.fillRect(0,0,512,170);const g=e.createLinearGradient(0,400,0,512);g.addColorStop(0,"rgba(32, 28, 24, 0)"),g.addColorStop(1,"rgba(32, 28, 24, 0.22)"),e.fillStyle=g,e.fillRect(0,400,512,112);const v=new Wt(t);return v.colorSpace=je,v.wrapS=_e,v.wrapT=_e,v.anisotropy=4,v.needsUpdate=!0,v}function Is(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#162022",e.fillRect(0,0,512,512);const c=28,a=512/c;for(let v=0;v<c;v++){const C=v*a,u=e.createLinearGradient(C,0,C+a,0);u.addColorStop(0,"#0f1517"),u.addColorStop(.32,"#1f2c2f"),u.addColorStop(.56,"#2c3c40"),u.addColorStop(.85,"#162022"),u.addColorStop(1,"#0c1113"),e.fillStyle=u,e.fillRect(C,0,a+.5,512)}const l=14,p=512/l;for(let v=0;v<l;v++){const C=v*p;e.fillStyle="rgba(8, 12, 13, 0.62)",e.fillRect(0,C,512,3.5),e.fillStyle="rgba(96, 122, 126, 0.16)",e.fillRect(0,C+3.5,512,2)}const m=e.createLinearGradient(0,420,0,512);m.addColorStop(0,"rgba(32, 46, 42, 0)"),m.addColorStop(1,"rgba(24, 36, 32, 0.42)"),e.fillStyle=m,e.fillRect(0,420,512,92);const g=new Wt(t);return g.colorSpace=je,g.wrapS=_e,g.wrapT=_e,g.anisotropy=4,g.needsUpdate=!0,g}function Es(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#241814",e.fillRect(0,0,256,256),e.fillStyle="#34231c",e.fillRect(14,14,228,242);const c=e.createLinearGradient(0,36,0,256);c.addColorStop(0,"#070505"),c.addColorStop(.55,"#110c09"),c.addColorStop(1,"#060404"),e.fillStyle=c,e.beginPath(),e.moveTo(32,256),e.lineTo(32,110),e.arc(128,110,96,Math.PI,0,!1),e.lineTo(224,256),e.closePath(),e.fill(),e.strokeStyle="rgba(74, 48, 35, 0.58)",e.lineWidth=3.5;for(let l=68;l<=188;l+=30)e.beginPath(),e.moveTo(l,68),e.lineTo(l,248),e.stroke();for(let l=98;l<=232;l+=34)e.beginPath(),e.moveTo(38,l),e.lineTo(218,l),e.stroke();const a=new Wt(t);return a.colorSpace=je,a.anisotropy=4,a.needsUpdate=!0,a}function Ns(t,e,c,a=.24){const g=[],v=[],C=[],u=[];for(let h=0;h<3;h++){const r=h/2,x=t+(e-t)*r,i=c*Math.pow(1-r,1.55);for(let S=0;S<8;S++){const w=S/8*Math.PI*2,j=(S+1)/8*Math.PI*2;for(let y=0;y<2;y++){const M=y/2,f=Math.cos(w),A=Math.sin(w),_=Math.cos(j),F=Math.sin(j),P=f+(_-f)*M,s=A+(F-A)*M,k=Math.pow(1-Math.sin(M*Math.PI),1.6),N=a*r*r*k,O=x*(1+.065*r*r*k);g.push(P*O,i+N,s*O),v.push((S+M)*1,r*1);const V=.78+.22*(1-r);C.push(V,V,V)}}}const b=8*2;for(let h=0;h<2;h++)for(let r=0;r<b;r++){const x=(r+1)%b,i=h*b+r,S=h*b+x,w=(h+1)*b+r,j=(h+1)*b+x;u.push(i,w,S,S,w,j)}const d=new it;return d.setAttribute("position",new Me(g,3)),d.setAttribute("uv",new Me(v,2)),d.setAttribute("color",new Me(C,3)),d.setIndex(u),d.computeVertexNormals(),d}function Us({position:t=[-62,10.6,-232]}){const e=G.useMemo(()=>{const l=Ls(),p=Is(),m=Es(),g=Qe({map:l,baseColor:"#9e9d97",uvScale:1,wetnessStrength:.12,aoStrength:.38,aoFloor:.62,fogStart:100,fogEnd:360,fogDensityMul:.68,fogMax:.56}),v=Qe({map:p,baseColor:"#4f6066",uvScale:1,wetnessStrength:.16,aoStrength:.46,aoFloor:.54,fogStart:100,fogEnd:360,fogDensityMul:.66,fogMax:.54,side:Re}),C=Qe({map:m,baseColor:"#4a3b33",uvScale:1,wetnessStrength:.1,aoStrength:.48,aoFloor:.46,fogStart:100,fogEnd:360,fogDensityMul:.6,fogMax:.48}),u=Qe({baseColor:"#634b3d",wetnessStrength:.1,aoStrength:.42,aoFloor:.56,fogStart:100,fogEnd:360,fogDensityMul:.66,fogMax:.54}),b=Qe({baseColor:"#a38f67",wetnessStrength:.08,aoStrength:.34,aoFloor:.66,fogStart:100,fogEnd:360,fogDensityMul:.62,fogMax:.5}),d=Qe({map:l,baseColor:"#8c8b85",uvScale:2,wetnessStrength:.14,aoStrength:.4,aoFloor:.62,fogStart:100,fogEnd:360,fogDensityMul:.72,fogMax:.6});return{body:g,eave:v,door:C,trim:u,spire:b,podium:d,textures:[l,p,m]}},[]);G.useEffect(()=>()=>{e.body.dispose(),e.eave.dispose(),e.door.dispose(),e.trim.dispose(),e.spire.dispose(),e.podium.dispose(),e.textures.forEach(l=>l.dispose())},[e]);const c=(l,p=1)=>{if(!l.attributes.color){const m=new Float32Array(l.attributes.position.count*3).fill(p);l.setAttribute("color",new Mo(m,3))}return l},a=G.useMemo(()=>{const l=[],p=c(new He(4,5.2,7.6,8),.9);p.translate(0,-3.6,0),l.push({geo:p,mat:e.podium});const m=c(new He(3.25,3.65,1.05,8),.96);m.translate(0,.52,0),l.push({geo:m,mat:e.podium});let g=1;const v=7;for(let d=0;d<v;d++){const h=d/(v-1),r=2.68*Math.pow(.875,d),x=2.85*Math.pow(.905,d),i=r*(1.72-.04*h),S=.96*Math.pow(.92,d),w=c(new He(r*.96,r,x,8),.96);if(w.translate(0,g+x*.5,0),l.push({geo:w,mat:e.body}),d>0){const M=c(new He(r*1.14,r*1.08,.24,8),.86);M.translate(0,g+.12,0),l.push({geo:M,mat:e.trim})}for(let M=0;M<8;M++){const f=M/8*Math.PI*2+Math.PI/8,A=r*.94,_=r*.4,F=x*.66,P=c(new so(_,F),.95);P.rotateY(-f+Math.PI/2),P.translate(Math.cos(f)*A,g+F*.48,Math.sin(f)*A),l.push({geo:P,mat:e.door})}const j=c(new He(r*1.18,r*1.02,.28,8),.74);j.translate(0,g+x-.12,0),l.push({geo:j,mat:e.trim});const y=Ns(r*.86,i,S,.36*Math.pow(.92,d));y.translate(0,g+x-.08,0),l.push({geo:y,mat:e.eave}),g+=x+S*.52}const C=c(new He(.48,.9,.58,8),.95);C.translate(0,g+.16,0),l.push({geo:C,mat:e.spire});const u=c(new He(.06,.19,4.6,8),.92);u.translate(0,g+2.55,0),l.push({geo:u,mat:e.spire}),[.95,1.45,1.95,2.45].forEach((d,h)=>{const r=c(new Ho(.32-h*.045,.048,6,12),.94);r.rotateX(Math.PI/2),r.translate(0,g+d,0),l.push({geo:r,mat:e.spire})});const b=c(new ms(.24,10,10),.96);return b.translate(0,g+4.75,0),l.push({geo:b,mat:e.spire}),l},[e]);return G.useEffect(()=>()=>{a.forEach(l=>l.geo.dispose())},[a]),o.jsx("group",{position:t,name:"DistantSuzhouPagoda",children:a.map((l,p)=>o.jsx("mesh",{geometry:l.geo,material:l.mat,castShadow:!1,receiveShadow:!1},p))})}function Os(){const t=[],e=[],c=[],a=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let l=0;for(let m=0;m<a.length;m++){const g=a[m],v=Math.cos(g.ang),C=Math.sin(g.ang),u=-C,b=v,d=g.w*.5,h=g.h*.52,r=g.lean*.38;t.push(g.ox-u*d,0,g.oz-b*d,g.ox+u*d,0,g.oz+b*d,g.ox+v*r-u*d*.65,h,g.oz+C*r-b*d*.65,g.ox+v*r+u*d*.65,h,g.oz+C*r+b*d*.65,g.ox+v*g.lean,g.h,g.oz+C*g.lean),e.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),c.push(l+0,l+1,l+2,l+1,l+3,l+2,l+2,l+3,l+4),l+=5}const p=new it;return p.setAttribute("position",new Me(t,3)),p.setAttribute("color",new Me(e,3)),p.setIndex(c),p.computeVertexNormals(),p}function Zs(){return new ot({side:Re,uniforms:{uTime:{value:0},uRootColor:{value:new Q("#1c261c")},uTipColor:{value:new Q("#3c4d39")},uDryTipColor:{value:new Q("#515c45")},uFogColor:{value:Ye.fogColor}},vertexShader:`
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

      ${lt}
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
    `})}function Vs(t,e){const c=t==="low",a=Os(),l=[];let p=20261221;const m=()=>{p=p+1831565813|0;let h=Math.imul(p^p>>>15,1|p);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},g=c?130:280;for(let h=0;h<g;h++){const r=h%2===0?-1:1,i=m()<.68?48+m()*16.5:64.5+m()*14,S=.75+Math.pow(m(),.85)*24.5;if(i<51.5&&S>2.2&&S<19.5&&m()<.62)continue;const w=de(i),j=Pe(i),y=w+r*(j+S),M=.85+m()*.95;l.push({x:y,y:K-.02,z:i,rotY:m()*Math.PI*2,sx:M,sy:M*(.85+m()*.55),sz:M,seed:m()})}const v=c?65:150;for(let h=0;h<v;h++){const r=h%2===0?-1:1,x=54-m()*145,i=46+m()*12,S=de(x),w=Pe(x),j=S+r*(w+i),y=1.05+m()*1.1;l.push({x:j,y:Ve(j,x)-.02,z:x,rotY:m()*Math.PI*2,sx:y,sy:y*(.9+m()*.55),sz:y,seed:m()})}const C=c?120:340;for(let h=0;h<C;h++){const r=h%2===0?-1:1,x=95-m()*255,i=60+Math.pow(m(),.82)*88,S=de(x),w=Pe(x),j=S+r*(w+i),y=1.65+m()*1.85;l.push({x:j,y:Ve(j,x)-.04,z:x,rotY:m()*Math.PI*2,sx:y*1.25,sy:y*(.75+m()*.55),sz:y*1.25,seed:m()})}const u=new Float32Array(l.length);for(let h=0;h<l.length;h++)u[h]=l[h].seed;a.setAttribute("aSeed",new _t(u,1));const b=new tt(a,e,l.length);b.frustumCulled=!1,b.castShadow=!1,b.receiveShadow=!1;const d=new vt;for(let h=0;h<l.length;h++){const r=l[h];d.position.set(r.x,r.y,r.z),d.rotation.set(0,r.rotY,0),d.scale.set(r.sx,r.sy,r.sz),d.updateMatrix(),b.setMatrixAt(h,d.matrix)}return b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),{mesh:b,geo:a}}function Xs({quality:t}){const{gl:e,scene:c}=oo(),a=At({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});G.useMemo(()=>{a.skyMap.colorSpace=je,a.skyMap.mapping=us,a.skyMap.wrapS=_e,a.skyMap.wrapT=Wo,a.skyMap.generateMipmaps=!1,a.skyMap.minFilter=Qt,a.skyMap.magFilter=Qt,a.skyMap.needsUpdate=!0,a.canopyBand.colorSpace=je,a.canopyBand.wrapS=_e,a.canopyBand.wrapT=Wo,a.canopyBand.needsUpdate=!0,[a.riceMap,a.pondMap].forEach(r=>{r.colorSpace=je,r.wrapS=_e,r.wrapT=_e,r.anisotropy=4,r.needsUpdate=!0}),a.pondMask.colorSpace=Do,a.pondMask.wrapS=_e,a.pondMask.wrapT=_e,a.pondMask.anisotropy=4,a.pondMask.needsUpdate=!0},[a]),G.useEffect(()=>{if(!e||!c||!a.skyMap)return;const r=new ds(e);r.compileEquirectangularShader();const x=r.fromEquirectangular(a.skyMap),i=c.environment;return c.environment=x.texture,c.environmentIntensity=1.18,r.dispose(),()=>{c.environment===x.texture&&(c.environment=i||null),x.dispose()}},[e,c,a.skyMap]);const l=G.useMemo(()=>As(a.skyMap),[a.skyMap]);G.useEffect(()=>()=>l.dispose(),[l]);const p=G.useMemo(()=>Zs(),[]),m=G.useMemo(()=>Vs(t,p),[t,p]),g=G.useMemo(()=>({west:Ro(-1),east:Ro(1),curbWest:Go(-1),curbEast:Go(1),sideGroundCollar:Ds(),sideQuaysAndBridges:Hs()}),[]),v=G.useMemo(()=>{[a.street,a.cobble,a.grass,a.map,a.normalMap,a.roughnessMap].forEach(x=>{x.wrapS=_e,x.wrapT=_e,x.anisotropy=4,x.needsUpdate=!0}),a.street.colorSpace=je,a.cobble.colorSpace=je,a.grass.colorSpace=je,a.map.colorSpace=je;const r=new fs({map:a.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:Re});return r.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",r.onBeforeCompile=x=>{x.uniforms.uRoadFogColor={value:Ye.fogColor},x.uniforms.uCobbleMap={value:a.cobble},x.uniforms.uGrassMap={value:a.grass},x.uniforms.uRiceMap={value:a.riceMap},x.uniforms.uPondMap={value:a.pondMap},x.uniforms.uPondMask={value:a.pondMask},x.vertexShader=x.vertexShader.replace("#include <common>",`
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
          `),x.fragmentShader=x.fragmentShader.replace("#include <common>",`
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
          ${lt}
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
          `)},r.needsUpdate=!0,r},[a]),C=G.useMemo(()=>{const r=new Ce({color:"#adb3ad",map:a.map,normalMap:a.normalMap,normalScale:new Ee(1,1),roughnessMap:a.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Re});return r.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",r.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),x.fragmentShader=x.fragmentShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[a]),u=G.useMemo(()=>{const r=ho({radius:192,radialDepth:66,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),x=ho({radius:266,radialDepth:84,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),i=ho({radius:348,radialDepth:98,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),S=uo({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),w=uo({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),j=uo({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:r.geo,canopyGeo:null,mat:S,canopyMat:null,pos:[0,0,0]},{geo:x.geo,canopyGeo:null,mat:w,canopyMat:null,pos:[0,0,0]},{geo:i.geo,canopyGeo:null,mat:j,canopyMat:null,pos:[0,0,0]}]},[a.canopyBand]),b=G.useMemo(()=>Ys(),[]);G.useEffect(()=>()=>{b.dispose(),g.sideGroundCollar.dispose(),g.sideQuaysAndBridges.dispose()},[b,g]);const d=G.useMemo(()=>{const r={geo:po(128,.5,18,-28,64),mat:Zt(.04,.005,!0)},x={geo:po(222,1.5,29,-30,72),mat:Zt(.22,.0055,!0)},i={geo:po(300,3,40,-30,72),mat:Zt(.26,-.0045,!0)},S={geo:new so(110,22),mat:Zt(.58,.009,!1),pos:[0,9.5,-134]};return[r,x,i,S]},[]);G.useEffect(()=>()=>{d.forEach(r=>{r.geo.dispose(),r.mat.dispose()})},[d]),Tt(r=>{const x=r.clock.elapsedTime;l.uniforms.uTime.value=x,p.uniforms.uTime.value=x,b.uniforms.uTime.value=x;for(let i=0;i<u.length;i++)u[i].mat.uniforms.uTime.value=x;for(let i=0;i<d.length;i++)d[i].mat.uniforms.uTime.value=x});const h=G.useMemo(()=>{const r=u[0]?.geo;if(!r)return[-86,32,-262];const x=r.attributes.position;let i=-1/0,S=[-86,32,-262];for(let w=0;w<x.count;w++){const j=x.getX(w),y=x.getY(w),M=x.getZ(w),f=Math.atan2(j,-(M+30));f>=-.4&&f<=-.26&&y>i&&(i=y,S=[j,y-.6,M])}return S},[u]);return o.jsxs("group",{name:"TaihuHillsAndSky",children:[o.jsx("mesh",{material:l,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:r=>r.layers.enable(1),children:o.jsx("sphereGeometry",{args:[90,32,20]})}),o.jsx("mesh",{geometry:g.west,material:v,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:g.east,material:v,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:g.curbWest,material:C,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:g.curbEast,material:C,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:g.sideGroundCollar,material:v,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("mesh",{geometry:g.sideQuaysAndBridges,material:C,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),o.jsx("primitive",{object:m.mesh}),u.map((r,x)=>o.jsxs("group",{position:r.pos,children:[o.jsx("mesh",{geometry:r.geo,material:r.mat,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),r.canopyGeo&&r.canopyMat&&o.jsx("mesh",{geometry:r.canopyGeo,material:r.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:i=>i.layers.enable(1)})]},x)),d.map((r,x)=>o.jsx("mesh",{geometry:r.geo,material:r.mat,position:r.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},x)),o.jsx(Us,{position:h})]})}const Ie="assets/draco/";function wo(t){let e=null;return t.traverse(c=>{!e&&c.isMesh&&c.geometry&&(e={geometry:c.geometry,material:c.material})}),e}function Js(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let c=Math.imul(e^e>>>15,1|e);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}function Ks(t=1,e=1,c=2,a=!1){const l=[],p=[],m=[];let C=0;for(let b=0;b<c;b++){const d=b/c*Math.PI+(b===1?.14:0),h=Math.cos(d),r=Math.sin(d);for(let i=0;i<=4;i++){const S=i/4,w=S*e;for(let j=0;j<=4;j++){const y=j/4,M=(y-.5)*t,f=Math.sin(y*Math.PI)*.12*t+Math.sin(S*Math.PI)*.06*e,A=M*h-f*r,_=M*r+f*h;l.push(A,w,_),p.push(y,S)}}const x=5;for(let i=0;i<4;i++)for(let S=0;S<4;S++){const w=C+i*x+S,j=w+1,y=w+x,M=y+1;m.push(w,j,y,j,M,y)}C+=5*5}if(a){const d=[{baseY:e*.48,domeH:e*.24,span:t*1.02,rot:0},{baseY:e*.66,domeH:e*.22,span:t*.86,rot:.78}];for(const h of d){const r=Math.cos(h.rot),x=Math.sin(h.rot);for(let S=0;S<=4;S++){const w=S/4;for(let j=0;j<=4;j++){const y=j/4,M=(y-.5)*h.span,f=(w-.5)*h.span,A=M*r-f*x,_=M*x+f*r,F=Math.min(1,Math.hypot(y-.5,w-.5)*1.45),P=h.baseY+Math.cos(F*Math.PI*.5)*h.domeH;l.push(A,P,_),p.push(.08+y*.84,.34+w*.6)}}const i=5;for(let S=0;S<4;S++)for(let w=0;w<4;w++){const j=C+S*i+w,y=j+1,M=j+i,f=M+1;m.push(j,M,y,y,M,f)}C+=5*5}}const u=new it;return u.setAttribute("position",new Me(l,3)),u.setAttribute("uv",new Me(p,2)),u.setIndex(m),u}function Fe(t,e=.52,c=1){const a=t.attributes.position;t.computeBoundingBox();const l=t.boundingBox.min.y,p=Math.max(l+1e-4,t.boundingBox.max.y),m=new Float32Array(a.count*3);for(let g=0;g<a.count;g++){const v=(a.getY(g)-l)/(p-l),C=e+(c-e)*Math.pow(Math.max(0,Math.min(1,v)),.7);m[g*3]=C,m[g*3+1]=C,m[g*3+2]=C}return t.setAttribute("color",new Mo(m,3)),t}const _o=[new Q("#e8e6de"),new Q("#dbd8ce"),new Q("#cfd2cc"),new Q("#e2ddd1"),new Q("#c8cbc5"),new Q("#d6d1c6"),new Q("#e4e2da"),new Q("#d1d3cd"),new Q("#cac7bd")];let Xt=null;function qs(){if(Xt)return Xt;const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),c=e.createRadialGradient(64,64,16,64,64,62);c.addColorStop(0,"rgba(28, 34, 32, 0.54)"),c.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),c.addColorStop(1,"rgba(28, 34, 32, 0.0)"),e.fillStyle=c,e.fillRect(0,0,128,128);const a=new Wt(t);return a.colorSpace=je,Xt=new Io({map:a,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Xt}function Ke({gltfScene:t,placements:e,cacheKey:c,waterDamp:a=.24,brightness:l=1.12,sinkOffset:p=.05,addFoundationPlinth:m=!1,addContactShadow:g=!1,plinthMat:v=null,bluestoneMap:C=null,floorBlendMaxY:u=-1,overrideMaterial:b=null}){const d=G.useMemo(()=>{const h=wo(t);if(!h||!e.length)return null;h.geometry.boundingBox||h.geometry.computeBoundingBox(),h.geometry.boundingSphere||h.geometry.computeBoundingSphere();const r=h.geometry.boundingBox,x=r?r.min.y:0,i=r?r.max.x-r.min.x:10,S=r?r.max.y-r.min.y:8,w=r?r.max.z-r.min.z:10,j=h.geometry.boundingSphere?h.geometry.boundingSphere.radius:Math.hypot(i,S,w)*.5,y=ao(b||h.material,{fogStart:66,fogEnd:305,waterDamp:a,brightness:l,bluestoneMap:C,floorBlendMaxY:u,cacheKey:c}),M=Array.from({length:12},(s,k)=>({list:[],reflect:k<2}));for(let s=0;s<e.length;s++){const k=e[s],N=(k.side!==void 0?k.side>0:k.x>=0)?1:0,O=k.z>=10?0:k.z>=-50?2:4,V=k.tier!==void 0&&k.tier>=2?6:0;M[V+O+N].list.push({p:k,origIdx:s})}const f=[],A=[y],_=g?new so(1,1):null;_&&(_.rotateX(-Math.PI*.5),A.push(_));const F=m&&v?new rt(1,1,1):null;F&&A.push(F);const P=new vt;for(let s=0;s<M.length;s++){const k=M[s];if(!k.list.length)continue;const N=new tt(h.geometry,y,k.list.length);N.castShadow=!1,N.receiveShadow=!1,k.reflect&&N.layers.enable(1);const O=_?new tt(_,qs(),k.list.length):null;O&&(O.castShadow=!1,O.receiveShadow=!1,O.renderOrder=2);const V=F?new tt(F,v,k.list.length):null;V&&(V.castShadow=!1,V.receiveShadow=!1,k.reflect&&V.layers.enable(1));let Y=1/0,ee=-1/0,te=1/0,oe=-1/0,We=1/0,ie=-1/0,ze=1;for(let Ne=0;Ne<k.list.length;Ne++){const{p:ne,origIdx:H}=k.list[Ne],Z=ne.y!==void 0?ne.y:K,pe=Z-x*ne.sy-p;P.position.set(ne.x,pe,ne.z),P.rotation.set(0,ne.rotY,0),P.scale.set(ne.sx,ne.sy,ne.sz),P.updateMatrix(),N.setMatrixAt(Ne,P.matrix),N.setColorAt(Ne,_o[H%_o.length]);const we=Math.max(ne.sx,ne.sy,ne.sz);if(we>ze&&(ze=we),ne.x<Y&&(Y=ne.x),ne.x>ee&&(ee=ne.x),pe<te&&(te=pe),pe+S*ne.sy>oe&&(oe=pe+S*ne.sy),ne.z<We&&(We=ne.z),ne.z>ie&&(ie=ne.z),O){const fe=Math.max(K,Z);P.position.set(ne.x,fe+.014,ne.z),P.rotation.set(0,ne.rotY,0),P.scale.set(i*ne.sx*1.16,1,w*ne.sz*1.16),P.updateMatrix(),O.setMatrixAt(Ne,P.matrix)}V&&(P.position.set(ne.x,Z-.725+.03,ne.z),P.rotation.set(0,ne.rotY,0),P.scale.set(i*ne.sx*1.05,1.45,w*ne.sz*1.05),P.updateMatrix(),V.setMatrixAt(Ne,P.matrix))}N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0);const Se=.5*(Y+ee),ye=.5*(te+oe),le=.5*(We+ie),Ae=Math.hypot(ee-Se,oe-ye,ie-le)+j*ze+2;N.boundingSphere=new hs(new be(Se,ye,le),Ae),N.frustumCulled=!0,V&&(V.instanceMatrix.needsUpdate=!0,V.boundingSphere=N.boundingSphere.clone(),V.frustumCulled=!0,f.push(V),A.push(V)),O&&(O.instanceMatrix.needsUpdate=!0,O.boundingSphere=N.boundingSphere.clone(),O.frustumCulled=!0,f.push(O),A.push(O)),f.push(N),A.push(N)}return{meshes:f,disposables:A}},[t,e,c,a,l,p,m,g,v,C,u,b]);return G.useEffect(()=>()=>{d&&d.disposables.forEach(h=>h.dispose())},[d]),d?o.jsx(o.Fragment,{children:d.meshes.map((h,r)=>o.jsx("primitive",{object:h},r))}):null}function $s({propsData:t,stoneMat:e,clayMat:c,wallMat:a,tileMat:l,timberMat:p,glowMat:m}){const g=G.useMemo(()=>{const v=[],C=[],u=new vt,b=(y,M,f,A={})=>{if(!f||!f.length)return y.dispose(),null;if(!A.skipSeed){const F=new Float32Array(f.length);for(let P=0;P<f.length;P++)F[P]=P*.381966%1;y.setAttribute("aInstanceSeed",new _t(F,1))}const _=new tt(y,M,f.length);_.frustumCulled=!1,A.reflect&&_.layers.enable(1);for(let F=0;F<f.length;F++){const P=f[F];u.position.set(P.x,P.y,P.z),u.rotation.set(0,P.rotY||0,0);const s=P.scale||1;u.scale.set(P.sx||s,P.sy||s,P.sz||s),u.updateMatrix(),_.setMatrixAt(F,u.matrix),A.colors&&A.colors.length&&_.setColorAt(F,A.colors[F%A.colors.length])}return _.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),v.push(y,_),C.push(_),_},d=Fe(new He(.11,.14,.74,8),.55,1);d.translate(0,.35,0),b(d,e,t.bollards);const h=Fe(new rt(1.65,.13,.44),.75,1);h.translate(0,.44,0),b(h,e,t.benches);const r=Fe(new rt(1.18,.38,.32),.45,.85);r.translate(0,.19,0),b(r,e,t.benches);const x=[new Ee(0,0),new Ee(.24,0),new Ee(.36,.24),new Ee(.38,.46),new Ee(.31,.62),new Ee(.34,.67),new Ee(.27,.67),new Ee(.25,.56)],i=Fe(new ps(x,12),.48,.96);b(i,c,t.jars);const S=Fe(new He(.13,.21,1.12,6),.52,.95);S.translate(0,.56,0),b(S,e,t.lanterns);const w=Fe(new $t(.36,.26,6),.65,1);w.translate(0,1.48,0),b(w,e,t.lanterns);const j=new He(.16,.14,.3,6);if(j.translate(0,1.24,0),b(j,m,t.lanterns,{reflect:!0}),t.wells&&t.wells.length){const y=Fe(new rt(2.3,.14,2.3),.52,.92);y.translate(0,.07,0),b(y,e,t.wells);const M=Fe(new He(.68,.76,.74,8),.48,.96);M.translate(0,.46,0),b(M,e,t.wells);const f=Fe(new Ho(.6,.1,6,8),.62,1);f.rotateX(Math.PI*.5),f.translate(0,.83,0),b(f,e,t.wells);const A=new gs(.52,8);A.rotateX(-Math.PI*.5),A.translate(0,.76,0);const _=new Ce({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});v.push(_),b(A,_,t.wells)}if(t.rockeries&&t.rockeries.length){const y=Fe(new Ot(1.45,1),.45,.88);y.scale(1.25,.52,1.08),y.translate(0,.48,0),b(y,e,t.rockeries);const M=Fe(new Ot(.92,1),.56,1);M.scale(.86,1.55,.72),M.rotateY(.45),M.translate(-.18,1.65,.08),b(M,e,t.rockeries);const f=Fe(new Ot(.72,1),.52,.96);f.scale(.95,1.15,.82),f.rotateZ(-.22),f.translate(.68,1.15,-.24),b(f,e,t.rockeries)}if(t.wallPiers&&t.wallPiers.length&&a&&l){const y=Fe(new rt(.56,2.48,.56),.54,1);y.translate(0,1.24,0),b(y,a,t.wallPiers,{reflect:!0});const M=Fe(new $t(.52,.28,4),.62,1);M.rotateY(Math.PI*.25),M.translate(0,2.6,0),b(M,l,t.wallPiers,{reflect:!0})}if(t.flowerbeds&&t.flowerbeds.length){const y=new Ce({color:"#303628",roughness:.96,metalness:0,fog:!0});v.push(y);const M=Fe(new rt(2.35,.44,1.22),.52,.96);M.translate(0,.22,0),b(M,e,t.flowerbeds);const f=new rt(2.05,.46,.92);f.translate(0,.23,0),b(f,y,t.flowerbeds,{skipSeed:!0})}if(t.teaSets&&t.teaSets.length){const y=Fe(new He(.58,.56,.11,12),.72,1);y.translate(0,.72,0),b(y,e,t.teaSets);const M=Fe(new He(.18,.26,.68,8),.45,.88);M.translate(0,.34,0),b(M,e,t.teaSets);const f=[];for(const _ of t.teaSets){const F=.86*(_.scale||1);for(let P=0;P<4;P++){const s=(_.rotY||0)+P*Math.PI*.5+.35;f.push({x:_.x+Math.cos(s)*F,y:_.y,z:_.z+Math.sin(s)*F,scale:_.scale||1})}}const A=Fe(new He(.21,.19,.42,10),.55,.96);A.translate(0,.21,0),b(A,e,f)}if(t.canopies&&t.canopies.length&&p){const y=[];for(const F of t.canopies){const P=F.scale||1,s=Math.cos(F.rotY||0),k=Math.sin(F.rotY||0);for(const[N,O]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])y.push({x:F.x+(N*s+O*k)*P,y:F.y,z:F.z+(-N*k+O*s)*P,scale:P})}const M=Fe(new He(.048,.058,2.38,6),.48,.92);M.translate(0,1.19,0),b(M,p,y);const f=new Ce({color:"#ffffff",roughness:.9,metalness:0,side:Re,fog:!0});v.push(f);const A=[new Q("#d0c9b6"),new Q("#526675"),new Q("#c5beaa"),new Q("#6b6254")],_=new $t(2.15,.52,4);_.rotateY(Math.PI*.25),_.scale(1.12,1,.96),_.translate(0,2.52,0),b(_,f,t.canopies,{skipSeed:!0,colors:A,reflect:!0})}if(t.planters&&t.planters.length){const y=Fe(new He(.32,.22,.42,10),.48,.95);y.translate(0,.21,0),b(y,c,t.planters);const M=new Ce({color:"#4e7037",roughness:.92,metalness:0,fog:!0});v.push(M);const f=new Ot(.34,1);f.scale(1.05,.85,1.05),f.translate(0,.58,0),b(f,M,t.planters,{skipSeed:!0,colors:[new Q("#567a3d"),new Q("#456531"),new Q("#648646")]})}if(t.crates&&t.crates.length&&p){const y=Fe(new rt(.76,.52,.56),.46,.92);y.translate(0,.26,0),b(y,p,t.crates)}return{meshes:C,disposables:v}},[t,e,c,a,l,p,m]);return G.useEffect(()=>()=>{g.disposables.forEach(v=>v.dispose())},[g]),o.jsx(o.Fragment,{children:g.meshes.map((v,C)=>o.jsx("primitive",{object:v},C))})}function Jt({placements:t,material:e,width:c,height:a,crossCount:l=2,reflect:p=!1,addCanopyCap:m=!1}){const g=G.useMemo(()=>{if(!t.length)return null;const v=Ks(c,a,l,m),C=new Float32Array(t.length);for(let d=0;d<t.length;d++)C[d]=t[d].seed??d*.6180339%1;v.setAttribute("aInstanceSeed",new _t(C,1));const u=new tt(v,e,t.length);u.frustumCulled=!1,u.castShadow=!1,u.receiveShadow=!1,p&&u.layers.enable(1);const b=new vt;for(let d=0;d<t.length;d++){const h=t[d];b.position.set(h.x,h.y,h.z),b.rotation.set(h.tiltX||0,h.rotY,h.tiltZ||0),b.scale.set(h.sx,h.sy,h.sz),b.updateMatrix(),u.setMatrixAt(d,b.matrix)}return u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),{mesh:u,geo:v}},[t,e,c,a,l,m]);return G.useEffect(()=>()=>{g&&(g.mesh.dispose(),g.geo.dispose())},[g]),g?o.jsx("primitive",{object:g.mesh}):null}function Qs({gltfScene:t,placements:e,albedoMap:c,normalMap:a}){const l=G.useMemo(()=>{if(!e||!e.length||!t)return null;const p=[];if(t.traverse(d=>{d.isMesh&&d.geometry&&p.push(d.geometry)}),!p.length)return null;const m=new Ce({color:"#a8a497",map:c,normalMap:a,normalScale:new Ee(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),g=p.map(()=>[]);for(let d=0;d<e.length;d++){const h=e[d];g[(h.variant||0)%p.length].push(h)}const v=[],C=[m],u=new vt,b=[new Q("#b4b0a2"),new Q("#9e9b8f"),new Q("#aca696"),new Q("#919288")];for(let d=0;d<g.length;d++){const h=g[d];if(!h.length)continue;const r=new tt(p[d],m,h.length);r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.layers.enable(1);for(let x=0;x<h.length;x++){const i=h[x];u.position.set(i.x,i.y,i.z),u.rotation.set(i.rx||0,i.rotY||0,i.rz||0),u.scale.set(i.sx,i.sy,i.sz),u.updateMatrix(),r.setMatrixAt(x,u.matrix),r.setColorAt(x,b[(x+d)%b.length])}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),v.push(r),C.push(r)}return{meshes:v,disposables:C}},[t,e,c,a]);return G.useEffect(()=>()=>{l&&l.disposables.forEach(p=>p.dispose())},[l]),l?o.jsx(o.Fragment,{children:l.meshes.map((p,m)=>o.jsx("primitive",{object:p},m))}):null}function ea({placements:t}){const e=G.useMemo(()=>{if(!t||!t.length)return null;const c=new He(.028,.044,1,5);c.translate(0,.5,0);const a=new Ce({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),l=new tt(c,a,t.length);l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=!1,l.layers.enable(1);const p=new vt,m=[new Q("#698842"),new Q("#567437"),new Q("#79964e"),new Q("#4f6c35")];for(let g=0;g<t.length;g++){const v=t[g];p.position.set(v.x,v.y,v.z),p.rotation.set(v.tiltX||0,v.rotY||0,v.tiltZ||0),p.scale.set(v.thick||1,v.h,v.thick||1),p.updateMatrix(),l.setMatrixAt(g,p.matrix),l.setColorAt(g,m[g%m.length])}return l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),{mesh:l,geo:c,mat:a}},[t]);return G.useEffect(()=>()=>{e&&(e.mesh.dispose(),e.geo.dispose(),e.mat.dispose())},[e]),e?o.jsx("primitive",{object:e.mesh}):null}function ta({posts:t,spans:e,stoneMat:c}){const a=G.useMemo(()=>{if((!t||!t.length)&&(!e||!e.length))return null;const l=[],p=[],m=new vt;if(t.length){const g=new rt(.18,.78,.18);g.translate(0,.39,0);const v=new tt(g,c,t.length);v.castShadow=!1,v.receiveShadow=!1,v.frustumCulled=!1,v.layers.enable(1);for(let C=0;C<t.length;C++){const u=t[C];m.position.set(u.x,u.y,u.z),m.rotation.set(0,u.rotY,0),m.scale.set(1,1,1),m.updateMatrix(),v.setMatrixAt(C,m.matrix)}v.instanceMatrix.needsUpdate=!0,l.push(v),p.push(g,v)}if(e.length){const g=new rt(.14,.13,1),v=new rt(.22,.16,1),C=new tt(g,c,e.length),u=new tt(v,c,e.length);C.castShadow=!1,C.receiveShadow=!1,C.frustumCulled=!1,C.layers.enable(1),u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.layers.enable(1);for(let b=0;b<e.length;b++){const d=e[b];m.position.set(d.x,d.y+.64,d.z),m.rotation.set(0,d.rotY,0),m.scale.set(1,1,d.len),m.updateMatrix(),C.setMatrixAt(b,m.matrix),m.position.set(d.x,d.y+.08,d.z),m.rotation.set(0,d.rotY,0),m.scale.set(1,1,d.len),m.updateMatrix(),u.setMatrixAt(b,m.matrix)}C.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,l.push(C,u),p.push(g,v,C,u)}return{meshes:l,disposables:p}},[t,e,c]);return G.useEffect(()=>()=>{a&&a.disposables.forEach(l=>l.dispose())},[a]),a?o.jsx(o.Fragment,{children:a.meshes.map((l,p)=>o.jsx("primitive",{object:l},p))}):null}function oa({boatMesh:t,count:e=4}){const c=G.useRef(null),a=t?t.minY:0,l=G.useMemo(()=>{const d=(i,S)=>{const w=de(i),j=Math.exp(-Math.pow((i-15)/6.2,2)),y=Math.exp(-Math.pow((i+14.5)/6.2,2)),M=Math.exp(-Math.pow((i+45)/13.5,4)),f=Math.max(j,y,M),A=i<-62?1.55:1.95,_=S*A*(1-f),F=w*(1-M)+-10.85*M;return new be(F+_,0,i)},h=[];for(let i=66;i>=-112;i-=6)h.push(d(i,1));const r=de(-118);h.push(new be(r+1.8,0,-116.5)),h.push(new be(r+1.4,0,-119.8)),h.push(new be(r+0,0,-121)),h.push(new be(r-1.4,0,-119.8)),h.push(new be(r-1.8,0,-116.5));for(let i=-112;i<=66;i+=6)h.push(d(i,-1));const x=de(71);return h.push(new be(x-2.5,0,69.8)),h.push(new be(x-2,0,73.4)),h.push(new be(x+0,0,74.6)),h.push(new be(x+2,0,73.4)),h.push(new be(x+2.5,0,69.8)),new yo(h,!0,"centripetal",.5)},[]),p=G.useMemo(()=>[{phase:.08,scale:.92,swayPh:0},{phase:.33,scale:.89,swayPh:1.6},{phase:.58,scale:.91,swayPh:3.2},{phase:.83,scale:.9,swayPh:4.8}].slice(0,e),[e]),m=G.useRef(null);(!m.current||m.current.length!==p.length)&&(m.current=p.map(d=>d.phase%1));const g=G.useMemo(()=>{if(!t||!p.length)return null;const d=new tt(t.geometry,t.material,p.length);return d.frustumCulled=!1,d.layers.enable(1),d},[t,p]),v=G.useMemo(()=>{if(!t||!p.length)return null;const d=new He(.085,.075,.19,6),h=new $t(.11,.07,6),r=new Ce({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),x=new Ce({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),i=new Yo({map:No(),color:"#ffae4e",transparent:!0,opacity:.74,blending:Lo,depthWrite:!1,fog:!0});return{groups:p.map(()=>{const w=new vs,j=new To(d,r);j.layers.enable(1),j.raycast=()=>null;const y=new To(h,x);y.position.y=.125,y.layers.enable(1),y.raycast=()=>null;const M=new xs(i);return M.scale.set(1.12,1.12,1),M.layers.enable(1),M.raycast=()=>null,w.add(j,y,M),w}),disposables:[d,h,r,x,i]}},[t,p]);G.useEffect(()=>(c.current=g,()=>{g&&g.dispose()}),[g]),G.useEffect(()=>()=>{v&&v.disposables.forEach(d=>d.dispose())},[v]);const C=G.useMemo(()=>new vt,[]),u=G.useMemo(()=>p.map(()=>new be),[p]),b=G.useMemo(()=>p.map(()=>new be),[p]);return Tt((d,h)=>{if(!c.current||!p.length)return;const r=Math.min(h,.05),x=d.clock.elapsedTime,i=.00215,S=m.current,w=p.length;for(let y=0;y<w;y++)l.getPointAt(S[y],u[y]),l.getTangentAt(S[y],b[y]);const j=y=>y>8.5&&y<21.5?1:y>-21&&y<-8?2:y>-57&&y<-33?3:0;for(let y=0;y<w;y++){const M=u[y].z,f=b[y].z;let A=1;if(j(M)===0){const F=M>=21.5&&M<25.5&&f<0||M<=8.5&&M>4.5&&f>0,P=M>=-8&&M<-4&&f<0||M<=-21&&M>-25&&f>0,s=M>=-33&&M<-28&&f<0||M<=-57&&M>-62&&f>0;for(let k=0;k<w;k++){if(y===k)continue;const N=j(u[k].z);if(F&&N===1||P&&N===2||s&&N===3){A=.04;break}}}S[y]=(S[y]+r*i*A)%1,l.getPointAt(S[y],u[y]),l.getTangentAt(S[y],b[y])}for(let y=0;y<w;y++)for(let M=y+1;M<w;M++){const f=u[y].z-u[M].z,A=u[y].x-u[M].x;if(Math.abs(f)<6.4&&Math.abs(A)<2.65){const _=(2.65-Math.abs(A))*.52*(A>=0?1:-1);u[y].x+=_,u[M].x-=_}}for(let y=0;y<w;y++){const M=p[y],f=u[y],A=b[y],_=Math.hypot(A.x,A.z)||1,F=A.x/_,P=A.z/_,s=Math.atan2(-A.z,A.x),k=-a*M.scale+.02+Math.sin(x*1.25+M.swayPh)*.018;C.position.set(f.x,k,f.z),C.rotation.set(Math.sin(x*.95+M.swayPh)*.012,s,Math.cos(x*.85+M.swayPh)*.015),C.scale.set(M.scale,M.scale,M.scale),C.updateMatrix(),c.current.setMatrixAt(y,C.matrix),Mt[y]&&(Mt[y].x=f.x,Mt[y].z=f.z,Mt[y].dirX=F,Mt[y].dirZ=P,Mt[y].active=!0),v&&v.groups[y]&&v.groups[y].position.set(f.x+F*1.92*M.scale,k+1.18*M.scale,f.z+P*1.92*M.scale)}c.current.instanceMatrix.needsUpdate=!0}),g?o.jsxs(o.Fragment,{children:[o.jsx("primitive",{object:g}),v&&v.groups.map((d,h)=>o.jsx("primitive",{object:d},h))]}):null}function Uo(t=!1,e=!1){const c=At({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return G.useMemo(()=>(Object.values(c).forEach(a=>{a.wrapS=_e,a.wrapT=_e,a.anisotropy=4,a.colorSpace=je,a.needsUpdate=!0}),{Mat_Plaster:Qe({map:c.plaster,baseColor:e?"#d4cfc2":"#d8d4c8",uvScale:e?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:t,worldTriplanar:e,side:Re}),Mat_RoofTile:Qe({map:c.roof,baseColor:"#d8d5cc",uvScale:e?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:t,worldTriplanar:e,side:Re}),Mat_Timber:Qe({map:c.timber,baseColor:"#c8ae94",uvScale:e?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:t,worldTriplanar:e,side:Re}),Mat_Bluestone:Qe({map:c.bluestone,baseColor:e?"#9e9d95":"#c4c2b8",uvScale:e?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:t,worldTriplanar:e,side:Re}),Mat_ClayJar:Qe({map:c.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:t,side:Re}),Mat_Lattice:Qe({map:c.lattice,baseColor:e?"#86705c":"#b8a088",uvScale:e?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:t,worldTriplanar:e,side:Re})}),[c,t,e])}function sa({quality:t}){const e=Te("assets/models/hy-house-waterfront.glb",Ie),c=Te("assets/models/hy-house-corner-L.glb",Ie),a=Te("assets/models/hy-house-courtyard.glb",Ie),l=Te("assets/models/hy-library-tower.glb",Ie),p=Te("assets/models/hy-corridor-pavilion.glb",Ie),m=Te("assets/models/hy-paifang-pavilion.glb",Ie),g=Te("assets/models/hy-wupeng-boat.glb",Ie),v=Te("assets/models/hy-zz-rowhouse.glb",Ie),C=Te("assets/models/hy-zz-skywell.glb",Ie),u=Te("assets/models/hy-zz-gable.glb",Ie),b=Te("assets/models/hy-zz-shop.glb",Ie),d=Te("assets/models/hy-old-cottage.glb",Ie),h=Te("assets/models/hy-old-twojin.glb",Ie),r=Te("assets/models/hy-annex-cottage.glb",Ie),x=Te("assets/models/hy-annex-leanto.glb",Ie),i=Te("assets/models/hy-old-wall.glb",Ie),S=Te("assets/models/suzhou-scenic-rocks.glb",Ie),w=G.useMemo(()=>{const s=wo(d.scene);return s?s.material:null},[d.scene]),j=Uo(!0,!1),y=G.useMemo(()=>new Ce({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),M=G.useMemo(()=>{const s=wo(g.scene);if(!s)return null;s.geometry.boundingBox||s.geometry.computeBoundingBox();const k=s.geometry.boundingBox?s.geometry.boundingBox.min.y:0;return{geometry:s.geometry,minY:k,material:ao(s.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[g.scene]);G.useEffect(()=>()=>{M&&M.material.dispose()},[M]);const f=At({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),A=G.useMemo(()=>([f.plinthMap,f.plinthNorm].forEach(s=>{s.wrapS=_e,s.wrapT=_e,s.repeat.set(3,1),s.needsUpdate=!0}),f.plinthMap.colorSpace=je,new Ce({color:"#c2bcb0",map:f.plinthMap,normalMap:f.plinthNorm,normalScale:new Ee(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[f.plinthMap,f.plinthNorm]),_=G.useMemo(()=>([f.pine,f.bamboo,f.willow,f.woodland].forEach(s=>{s.colorSpace=je,s.anisotropy=4,s.needsUpdate=!0}),{pine:zt({map:f.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:zt({map:f.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:zt({map:f.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:zt({map:f.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:zt({map:f.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[f]);Tt(s=>{const k=s.clock.elapsedTime;_.pine.uniforms.uTime.value=k,_.bamboo.uniforms.uTime.value=k,_.willow.uniforms.uTime.value=k,_.woodland.uniforms.uTime.value=k,_.shrub.uniforms.uTime.value=k});const F=t==="low",P=G.useMemo(()=>{const s=Js(20261220),k={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},N={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},O={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},V={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},Y=(n,z)=>z>0&&(n>43.2||Math.abs(n-26.5)<4.4)||z<0&&(Math.abs(n-43.5)<4.4||Math.abs(n-1.5)<5)||Math.abs(n-15)<3.4||Math.abs(n+14.5)<3.6||n<-128,ee={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},te=(n,z,T=0)=>{const W=ee[String(z)]||[];for(let R=0;R<W.length;R++)if(Math.abs(n-W[R])<.8+Math.min(.45,T*.06))return!0;return!1},oe=[],We=[],ie=(n,z,T,W,R)=>{const B=Math.cos(T),L=Math.sin(T);return{x:n,z,ux:B,uz:-L,vx:L,vz:B,hx:W,hz:R}},ze=(n,z,T=.25)=>{const W=z.x-n.x,R=z.z-n.z,B=n.hx+T*.5,L=n.hz+T*.5,E=z.hx+T*.5,I=z.hz+T*.5,U=[[n.ux,n.uz],[n.vx,n.vz],[z.ux,z.uz],[z.vx,z.vz]];for(let J=0;J<4;J++){const q=U[J][0],X=U[J][1],$=Math.abs(W*q+R*X),ae=B*Math.abs(n.ux*q+n.uz*X)+L*Math.abs(n.vx*q+n.vz*X),se=E*Math.abs(z.ux*q+z.uz*X)+I*Math.abs(z.vx*q+z.vz*X);if($>ae+se)return!1}return!0},Se=(n,z,T=1.4,W=50)=>{for(const R of[-1,1])for(const B of[-1,1]){const L=n.x+R*n.hx*n.ux+B*n.hz*n.vx,E=n.z+R*n.hx*n.uz+B*n.hz*n.vz,I=de(E),U=Pe(E),J=(L-I)*z-U;if(J<T||J>W||E<-126||E>64||pt(L,E,1.1))return!1}return!0},ye=(n,z=.25)=>{for(let T=0;T<oe.length;T++)if(ze(n,oe[T],z))return!1;return!0},le=(n,z,T,W,R,B=0)=>{const L=ce(n,z,T);oe.push(ie(L.x,L.z,L.rotY+B,W,R))},Ae=ce(48,1,4.15);oe.push(ie(Ae.x,Ae.z,-.22,4.85,3.05));const Ne=ce(54.2,1,4.2);oe.push(ie(Ne.x,Ne.z,-.18,5.2,3.6)),le(43.5,-1,2.55,3.7,3.5),le(26.5,1,2.45,4.1,3.3),le(1.5,-1,2.15,4.9,2.5),le(15,-1,2,2.5,2.4),le(15,1,2,2.5,2.4),le(-14.5,-1,2.2,3,2.4),le(-14.5,1,2.2,3,2.4);for(const n of Ge){const z=de(n.z),T=Pe(n.z),W=18,R=n.length/W;for(let B=0;B<W;B++){const L=B*R,E=(B+1)*R,I=.5*(L+E),U=z+n.side*(T+I),J=qe(n,L),q=qe(n,E),X=qe(n,I),$=gt(n,I);if($<.15)continue;const ae=n.side*R,se=q-J,he=-Math.atan2(se,ae);oe.push(ie(U,X,he,Math.hypot(ae,se)*.55+.75,$+1.35))}}for(const n of et){const T=(n.endD-n.startD)/14;for(let W=0;W<14;W++){const R=n.startD+W*T,B=n.startD+(W+1)*T,L=.5*(R+B),E=io(n,R),I=io(n,B),U=io(n,L);if(U.hw<.15)continue;const J=I.x-E.x,q=I.z-E.z,X=-Math.atan2(q,J);oe.push(ie(U.x,U.z,X,Math.hypot(J,q)*.56+.75,U.hw+1.4))}}le(-6.8,-1,4.4,4.4,4.4),le(-26.2,1,4.4,4.4,4.4),le(-52.5,-1,4.2,4,4.2);const ne=(n,z,T,W,R=1,B=0,L=!1,E=null,I=1,U=1,J=1,q=1)=>{const X=ce(z,T,W),$=X.rotY+B,ae=R*J,se=R*q,he={x:X.x,y:E!==null?E:K,z:X.z,rotY:$,sx:ae,sy:R*I,sz:se,side:T,tier:U,seed:s()};k[n].push(he);const Oe=O[n]||{hx:4.8,hz:4.8};oe.push(ie(X.x,X.z,$,Oe.hx*ae,Oe.hz*se)),n==="zzSkywell"&&We.push({x:X.x,z:X.z,rotY:$,side:T,scale:R});const Xe=`${T}_${U}`;N[Xe]&&N[Xe].push({z,halfSpan:(V[n]||5)*ae,offsetOut:W,y:K,bucket:n})},H=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const n of H){if(Y(n.z,n.side))continue;const z=O[n.type];let T=!1;for(const W of[1,.92,.86]){const R=n.sc*W,B=n.type==="waterfront"?3.55*R:1.55+z.hz*R;for(const L of[0,-.8,.8,-1.6,1.6]){const E=n.z+L,I=ce(E,n.side,B),U=ie(I.x,I.z,I.rotY,z.hx*R,z.hz*R);if(ye(U,.06)){ne(n.type,E,n.side,B,R,(s()-.5)*.02,!1,n.type==="waterfront"?.02:K,n.type==="oldCottage"?.96+s()*.06:n.type==="zzShop"?.82+s()*.14:n.type==="waterfront"?.88+s()*.12:.92+s()*.14,1),T=!0;break}}if(T)break}}const Z=({z:n,side:z,offsetOut:T,bucket:W,scale:R,syMul:B,orientMode:L=0,tier:E=2,gap:I=.04,respectAlleys:U=!0,sxMul:J=1,szMul:q=1,wavefrontMinD:X=null})=>{const $=O[W];if(!$)return!1;const ae=R*J,se=R*q,he=L===1?Math.PI*.5:L===2?-Math.PI*.5:L===3?Math.PI:0,Oe=(s()-.5)*.014,Xe=L===1||L===2?$.hz*se:$.hx*ae;if(U){const ve=ee[String(z)]||[];for(let Ze=0;Ze<ve.length;Ze++)if(Math.abs(n-ve[Ze])<Xe+.9)return!1}const ke=F?33:52,Be=ve=>{const Ze=ce(n,z,ve),ge=Ze.rotY+he+Oe,me=ie(Ze.x,Ze.z,ge,$.hx*ae,$.hz*se);return!Se(me,z,1.35,ke)||!ye(me,I)?null:{d:ve,rotOff:ge-Ze.rotY}};let re=Be(T);if(X!==null){const ve=L===1||L===2?$.hx*ae:$.hz*se,Ze=Math.max(1.5+ve,X+ve);if(re)for(let ge=T-.55;ge>=Ze;ge-=.55){const me=Be(ge);if(!me)break;re=me}else for(let ge=T+.65;ge<=T+5.5;ge+=.65){const me=Be(ge);if(me){re=me;break}}}return re?(ne(W,n,z,re.d,R,re.rotOff,!1,K,B,E,J,q),!0):!1},pe=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const n of pe)F&&n.z<-35||Z({z:n.z,side:n.side,offsetOut:n.off,bucket:"library",scale:n.sc,syMul:n.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const we=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const n of we)Z({z:n.z,side:n.side,offsetOut:n.d,bucket:n.bucket,scale:n.sc,syMul:n.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:n.minD});const fe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],st=(n,z,T,W,R,B,L,E=!1,I=9.4)=>{let U=R,J=L,q=0,X=2+Math.floor(s()*3);const $=ee[String(n)]||[];for(;U>B;){let ae=!1;for(let re=0;re<$.length;re++){const ve=$[re];if(U<=ve+.95&&U>=ve-.95){U=ve-1,q=0,ae=!0;break}}if(ae)continue;let se=B;for(let re=0;re<$.length;re++){const ve=$[re];ve+.92<U&&ve+.92>se&&(se=ve+.92)}const he=U-se;if(he<4.4){U=se-1.85,q=0;continue}const Oe=q>=X,Xe=Oe?.65+s()*.3:.04;let ke;if(E){ke=he>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:he>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const re=J%ke.length;ke=[...ke.slice(re),...ke.slice(0,re)]}else{const re=fe[J%fe.length];ke=he<7.2?["oldTwoJin","zzGable"]:he<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[re,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}J++;let Be=0;for(let re=0;re<ke.length&&Be===0;re++){const ve=ke[re],Ze=(s()-.5)*.8;if(ve==="paired_cottage_row"||ve==="paired_shop_cottage"||ve==="paired_cottage_corner"){const ge=ve==="paired_shop_cottage"?"zzShop":"oldCottage",me=ve==="paired_cottage_row"?"zzRowhouse":ve==="paired_cottage_corner"?"cornerL":"oldCottage",xe=ge==="oldCottage"?.9+s()*.08:.86+s()*.08,Je=me==="zzRowhouse"?.86+s()*.08:.88+s()*.08,Le=O[ge],nt=O[me],ct=Math.max(Le.hx*xe,nt.hx*Je)*2;if(ct>he+.15)continue;const wt=U-ct*.5,Nt=z+Le.hz*xe+Ze,ro=Nt+Le.hz*xe+.65+nt.hz*Je;if(ro+nt.hz*Je>T+2)continue;const as=Z({z:wt,side:n,offsetOut:Nt,bucket:ge,scale:xe,syMul:ge==="oldCottage"?.95+s()*.08:.8+s()*.12,orientMode:0,tier:W,gap:.06,respectAlleys:!1,wavefrontMinD:I}),ns=Z({z:wt+(s()-.5)*.7,side:n,offsetOut:ro,bucket:me,scale:Je,syMul:me==="oldCottage"||me==="cornerL"?.96+s()*.08:.98+s()*.14,orientMode:0,tier:W,gap:.06,respectAlleys:!1,wavefrontMinD:I});(as||ns)&&(Be=ct+Xe)}else{const ge=ve==="oldCottage_single"?"oldCottage":ve==="zzShop_single"?"zzShop":ve==="cornerL_single"?"cornerL":ve,me=O[ge],xe=ge==="zzSkywell"||ge==="courtyard"?.88+s()*.08:ge==="oldTwoJin"||ge==="zzGable"?.9+s()*.1:.86+s()*.1;let Je=1;const Le=me.hx*xe*2;(ge==="zzRowhouse"||ge==="zzShop"||ge==="zzGable")&&he-Le>.2&&he-Le<Le*.14&&(Je=Math.min(1.13,he/Le));const nt=Le*Je;if(nt>he+.15)continue;const ct=U-nt*.5,wt=z+me.hz*xe+Ze;if(wt+me.hz*xe>T+2.2)continue;const Nt=ge==="oldCottage"||ge==="oldTwoJin"||ge==="cornerL"?.94+s()*.1:ge==="zzSkywell"||ge==="courtyard"?.9+s()*.12:.8+s()*.24;Z({z:ct,side:n,offsetOut:wt,bucket:ge,scale:xe,syMul:Nt,orientMode:0,tier:W,gap:.06,respectAlleys:!1,sxMul:Je,szMul:1,wavefrontMinD:I})&&(Be=nt+Xe)}}Be>0?(U-=Be,Oe?(q=0,X=2+Math.floor(s()*3)):q++):U-=2.2}},ue=F?-86:-122;for(const n of[-1,1])st(n,10.6,26.5,2,n>0?58:56,ue,n>0?0:4,!1,9.2),F||(st(n,26.8,42.5,3,61,ue,n>0?5:1,!1,12),st(n,42,51.5,3,61,ue,n>0?2:0,!0,24));if(!F){const n=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const z of[-1,1])for(let T=56;T>=ue;T-=2.5)for(let W=10.5;W<=47;W+=3.2){const B=(Math.floor((T+300)/7+W)%n.length+n.length)%n.length;let L=!1;for(let E=0;E<n.length&&!L;E++){const I=n[(B+E)%n.length],U=I==="oldCottage"||I==="oldTwoJin"?.86+s()*.08:.84+s()*.08,J=I==="oldCottage"||I==="oldTwoJin"?.94+s()*.08:.82+s()*.16,q=I==="cornerL"||I==="oldCottage"?[0,3,1,2]:[0,3];for(let X=0;X<q.length&&!L;X++)L=Z({z:T,side:z,offsetOut:W,bucket:I,scale:U,syMul:J,orientMode:q[X],tier:W<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:W<18?9.2:12})}}}(()=>{const z=F?31:49,T=F?-84:-119,W=56,R=z-4+1,B=W-T+1,L=(I,U,J,q=.24)=>{const X=I-J.x,$=U-J.z,ae=Math.abs(X*J.ux+$*J.uz),se=Math.abs(X*J.vx+$*J.vz);return ae<=J.hx+q&&se<=J.hz+q};let E=0;for(const I of[-1,1]){const U=ee[String(I)]||[],J=new Uint8Array(R*B);for(let q=0;q<B;q++){const X=T+q;let $=!1;for(let se=0;se<U.length;se++)if(Math.abs(X-U[se])<1.05){$=!0;break}const ae=Math.abs(X-15)<7||Math.abs(X+14.5)<7;for(let se=0;se<R;se++){const he=4+se,Oe=q*R+se;if($||ae&&he<9.5){J[Oe]=1;continue}if(I>0&&X>42&&he<11){J[Oe]=1;continue}if(I<0&&X>38&&X<49&&he<8){J[Oe]=1;continue}const Xe=ce(X,I,he);for(let ke=0;ke<oe.length;ke++)if(L(Xe.x,Xe.z,oe[ke],.28)){J[Oe]=1;break}}}for(let q=0;q<B;q++)for(let X=0;X<R;X++){if(J[q*R+X])continue;let $=0;for(;$<8&&q+$<B&&!J[(q+$)*R+X];)$++;if($<3)continue;let ae=1;for(;ae<8&&X+ae<R;){let me=!0;for(let xe=0;xe<$;xe++)if(J[(q+xe)*R+(X+ae)]){me=!1;break}if(!me)break;ae++}let se=0;for(;se<8&&X+se<R&&!J[q*R+(X+se)];)se++;let he=1;for(;he<8&&q+he<B;){let me=!0;for(let xe=0;xe<se;xe++)if(J[(q+he)*R+(X+xe)]){me=!1;break}if(!me)break;he++}if(he*se>$*ae&&he>=3&&se>=3&&($=he,ae=se),$<3||ae<3)continue;for(let me=0;me<$;me++)for(let xe=0;xe<ae;xe++)J[(q+me)*R+(X+xe)]=1;const Oe=T+q+($-1)*.5,Xe=4+X+(ae-1)*.5,ke=$,Be=ae,re=ce(Oe,I,Xe),ve=ie(re.x,re.z,re.rotY,ke*.48,Be*.48);if(!ye(ve,.04))continue;oe.push(ve),E++;const Ze=Xe<8.8;if(Ze&&ke>=3.2&&Be>=3.2||ke>=4&&Be>=4&&E%10<4){const xe=ce(Oe,I,Xe-Be*.42);k.walls.push({x:xe.x,y:K,z:xe.z,rotY:xe.rotY,len:ke*.86,height:2.25});const Je=ce(Oe+ke*.42,I,Xe);k.walls.push({x:Je.x,y:K,z:Je.z,rotY:Je.rotY+Math.PI*.5,len:Be*.82,height:2.25});const Le=Math.min(.84,Math.max(.52,Math.min(ke,Be)*.135));k.woodland.push({x:re.x,y:K-.18,z:re.z,rotY:s()*Math.PI*2,sx:Le,sy:Le*1.06,sz:Le,seed:s()}),E%2===0?k.props.wells.push({x:re.x+I*.65,y:K,z:re.z+.55,rotY:s()*Math.PI,scale:.84}):k.scenicRocks.push({x:re.x-I*.55,y:K-.04,z:re.z-.45,rotY:s()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:E%3})}else if(!Ze){const me=Math.max(ke,Be),xe=Math.min(ke,Be),Je=Be>ke*1.15;if(me>=5.2&&xe>=3.8){const Le=Math.max(.74,Math.min(1.16,me*.96/7.02)),nt=Math.max(.74,Math.min(1.18,xe*.96/5.05)),ct=.88+s()*.14;k.annexCottage.push({x:re.x,y:K,z:re.z,rotY:re.rotY+(Je?Math.PI*.5:s()>.5?0:Math.PI),sx:Le,sy:ct,sz:nt,side:I,tier:3,seed:s()})}else{const Le=Math.max(.84,Math.min(1.38,xe*.95/2.7)),nt=Math.max(.82,Math.min(1.38,me*.95/3.48)),ct=.92+s()*.14,wt=Je?s()>.5?0:Math.PI:s()>.5?Math.PI*.5:-Math.PI*.5;k.annexLeanto.push({x:re.x,y:K,z:re.z,rotY:re.rotY+wt,sx:Le,sy:ct,sz:nt,side:I,tier:3,seed:s()})}}}}})();for(let n=0;n<We.length;n++){const z=We[n];k.props.rockeries.push({x:z.x,y:K+4.35*z.scale,z:z.z,rotY:z.rotY+n*.9,scale:z.scale*(.95+s()*.16)})}const at=[],ft=(n,z,T,W=5.5)=>{const R=ie(n,z,0,T,T);if(!ye(R,.3))return!1;for(let B=0;B<at.length;B++){const L=at[B];if(Math.hypot(n-L.x,z-L.z)<T+L.r+W)return!1}return!0};let Ht=0,Ue=0,Ct=0;const Pt=F?10:18,xt=F?16:36,Oo=F?8:22;for(const n of[-1,1])for(let z=50;z>=-98;z-=3.2)if(!(Math.abs(z-15)<3||Math.abs(z+14.5)<3.2))for(let T=3.8;T<=(F?26:44);T+=2.8){if(n>0&&z>42.5&&T<10.5||n<0&&z>39&&z<48&&T<7.5)continue;const W=ce(z+(s()-.5)*.7,n,T+(s()-.5)*.7);if(Ht<Pt&&ft(W.x,W.z,1.25,5.2)){if(k.props.wells.push({x:W.x,y:K,z:W.z,rotY:s()*Math.PI,scale:.9}),ye(ie(W.x+1.05,W.z+.5,0,.45,.45),.12)&&k.props.jars.push({x:W.x+1.05,y:K,z:W.z+.5,scale:.88}),Ue<xt&&ye(ie(W.x-n*1.1,W.z-.75,0,.75,.75),.12)){const R=.72+s()*.22;k.bamboo.push({x:W.x-n*1.1,y:K-.04,z:W.z-.75,rotY:s()*Math.PI*2,sx:R,sy:R*1.08,sz:R,seed:s()}),Ue++}at.push({x:W.x,z:W.z,r:1.4}),Ht++}else if(Ct<Oo&&T>=5.2&&ft(W.x,W.z,1.75,5.8)){const R=.46+s()*.2;k.woodland.push({x:W.x,y:K-.16,z:W.z,rotY:s()*Math.PI*2,sx:R,sy:R*(1.02+s()*.12),sz:R,seed:s()}),at.push({x:W.x,z:W.z,r:1.8}),Ct++}else if(Ue<xt&&ft(W.x,W.z,1.05,4.2)){const R=.68+s()*.24;k.bamboo.push({x:W.x,y:K-.04,z:W.z,rotY:s()*Math.PI*2,sx:R,sy:R*(1+s()*.16),sz:R,seed:s()}),s()>.5&&ye(ie(W.x+n*.95,W.z+.65,W.rotY,.85,.32),.12)&&k.props.benches.push({x:W.x+n*.95,y:K,z:W.z+.65,rotY:W.rotY,scale:.88}),at.push({x:W.x,z:W.z,r:1.15}),Ue++}}for(const n of[-1,1]){const z=ee[String(n)];for(let T=0;T<z.length;T++){const W=z[T];if(!Y(W,n)){const R=ce(W,n,2);k.props.lanterns.push({x:R.x,y:K,z:R.z,rotY:R.rotY,scale:.94});const B=ce(W+1.15,n,2.8);k.props.jars.push({x:B.x,y:K,z:B.z,scale:.95})}}}const Ft=(n,z,T,W,R,B=!0,L=!1)=>{if(W<1.35)return!1;const E=ie(n,z,T,W*.46,.24);return L&&!ye(E,.08)?!1:(k.walls.push({x:n,y:K,z,rotY:T,len:W,height:R}),!0)};for(const n of[-1,1]){for(const z of[1]){const T=N[`${n}_${z}`];T.sort((W,R)=>R.z-W.z);for(let W=0;W<T.length-1;W++){const R=T[W],B=T[W+1],L=R.z-R.halfSpan,E=B.z+B.halfSpan,I=L-E;if(I>1.8&&I<18){const U=.5*(L+E);if(z===1&&Y(U,n))continue;const J=z===1?Math.max(3.8,Math.min(4.8,.5*(R.offsetOut+B.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(R.offsetOut+B.offsetOut))),q=2.28+s()*.28;if(I>6.4&&!te(U,n,.2)){const X=(I-2.35)*.5,$=ce(L-X*.5,n,J),ae=ce(E+X*.5,n,J);Ft($.x,$.z,$.rotY,X,q,!0,!0),Ft(ae.x,ae.z,ae.rotY,X,q,!0,!0);const se=ce(U+1.35,n,J-.58),he=ce(U-1.35,n,J-.58);k.props.planters.push({x:se.x,y:K,z:se.z,scale:.95}),k.props.planters.push({x:he.x,y:K,z:he.z,scale:.95})}else if(!te(U,n,.15)){const X=I>4.2?I-1.4:I-.15,$=ce(U,n,J);Ft($.x,$.z,$.rotY,X,q,!0,!0)}}}}for(let z=44;z>=-54;z-=6.8)if(!(Y(z,n)||te(z,n,.6)))for(const[T,W]of[[8.2,4.2],[14.8,4.4]]){const R=ce(z+(s()-.5)*1.4,n,T);Ft(R.x,R.z,R.rotY+Math.PI*.5,W,2.25+s()*.22,!0,!0)&&s()>.35&&k.props.jars.push({x:R.x+(s()-.5)*.8,y:K,z:R.z+.58,scale:.92})}}const Zo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const n of Zo){const z=ce(n.z,n.side,n.off);Ft(z.x,z.z,z.rotY,n.len,n.height,!0,!1)}const Vo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const n of Vo){const z=ce(n.z,n.side,.34);k.props.bollards.push({x:z.x,y:1.02,z:z.z,rotY:s()*Math.PI,scale:.94})}for(const n of[-1,1]){for(let z=20;z>=-70;z-=16){if(Y(z,n)||n===-1&&Math.abs(z-6.8)<9)continue;const T=ce(z+(s()-.5)*2,n,2.85);pt(T.x,T.z,1.4)||k.props.benches.push({x:T.x,y:K,z:T.z,rotY:T.rotY,scale:.96})}for(let z=24;z>=-72;z-=14.5){if(Y(z,n))continue;const T=ce(z+1.2,n,2.75);s()>.35&&k.props.lanterns.push({x:T.x,y:K,z:T.z,rotY:T.rotY,scale:.92});const W=ce(z-2.6,n,3.25+s()*.4);s()>.35&&!pt(W.x,W.z,1.2)&&k.props.jars.push({x:W.x,y:K,z:W.z,scale:.88+s()*.22})}}for(const n of Ge){const z=de(n.z),T=Pe(n.z),W=9.2,R=qe(n,W),B=qe(n,W+1.5)-qe(n,W-1.5),L=n.side*3;k.mooredBoats.push({x:z+n.side*(T+W),z:R,rotY:-Math.atan2(B,L),scale:.72});for(const E of[-1,1]){const I=n.z+E*(n.halfW+1.55);k.props.lanterns.push({x:z+n.side*(T+2.95),y:K,z:I,rotY:n.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Yt=0;const ko=F?16:34;for(const n of[-1,1])for(let z=48;z>=-54&&Yt<ko;z-=4.6)if(!te(z,n,.5))for(let T=5.4;T<=19.6&&Yt<ko;T+=3.8){const W=ce(z+(s()-.5)*.9,n,T+(s()-.5)*.8);if(!ft(W.x,W.z,1.9,3.2))continue;const R=Yt%4,B=W.rotY+(s()>.5?0:Math.PI*.5);R===0&&T>=6.4?(k.props.canopies.push({x:W.x,y:K,z:W.z,rotY:B,scale:.96+s()*.14}),k.props.teaSets.push({x:W.x,y:K,z:W.z,rotY:B+.2,scale:.96}),k.props.planters.push({x:W.x+1.45,y:K,z:W.z+1.05,scale:.92}),k.props.lanterns.push({x:W.x-1.55,y:K,z:W.z-.95,rotY:B,scale:.86})):R===1?(k.props.flowerbeds.push({x:W.x,y:K,z:W.z,rotY:B,scale:.95+s()*.18}),k.shrub.push({x:W.x,y:K+.28,z:W.z,rotY:s()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:s()}),k.props.planters.push({x:W.x+1.45,y:K,z:W.z,scale:.88})):R===2?(k.props.teaSets.push({x:W.x,y:K,z:W.z,rotY:s()*Math.PI,scale:.94}),k.props.jars.push({x:W.x+1.35,y:K,z:W.z-.85,scale:.92}),k.props.jars.push({x:W.x+1.72,y:K,z:W.z-.42,scale:.78}),k.props.crates.push({x:W.x-1.35,y:K,z:W.z+.85,rotY:B,scale:.95})):(k.props.benches.push({x:W.x,y:K,z:W.z,rotY:B,scale:.96}),k.props.crates.push({x:W.x+1.25,y:K,z:W.z+.35,rotY:B+.12,scale:.94}),k.props.jars.push({x:W.x-1.25,y:K,z:W.z+.25,scale:.95}),k.props.planters.push({x:W.x-1.55,y:K,z:W.z-.45,scale:.92})),at.push({x:W.x,z:W.z,r:2}),Yt++}const mt=(n,z,T=2.4)=>ye(ie(n,z,0,T,T),.18),Xo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const n of Xo){const z=ce(n.z,n.side,.42),T=z.x-n.side*.3;mt(T+n.side*.65,z.z,1.35)&&k.willow.push({x:T,y:.88,z:z.z,rotY:z.rotY+(s()-.5)*.35,tiltZ:n.side*n.lean,tiltX:(s()-.5)*.06,sx:n.sc*.86,sy:n.sc*1.04,sz:n.sc*.86,seed:s()})}const Lt=(n,z,T,W=4,R=1)=>{const B=ce(n,z,T);for(let L=0;L<W;L++){const E=L/W*Math.PI*2+s()*.9,I=L===0?0:.72+s()*.85,U=(L===0?.95:.48+s()*.42)*R;k.scenicRocks.push({x:B.x+Math.cos(E)*I,y:K-.05,z:B.z+Math.sin(E)*I,rotY:s()*Math.PI*2,rx:(s()-.5)*.14,rz:(s()-.5)*.14,sx:U*(.9+s()*.28),sy:U*(.85+s()*.32),sz:U*(.88+s()*.28),variant:L===0?0:L%2===1?1:2})}},no=(n,z,T,W=12,R=2,B=5.4,L=!0)=>{const E=ce(n,z,T);if(!(L&&!mt(E.x,E.z,1.05))){for(let I=0;I<W;I++){const U=s()*Math.PI*2,J=Math.sqrt(s())*1.15;k.bambooStalks.push({x:E.x+Math.cos(U)*J,y:K-.06,z:E.z+Math.sin(U)*J,h:B+(s()-.35)*1.9,thick:.85+s()*.45,rotY:s()*Math.PI*2,tiltX:(s()-.5)*.1,tiltZ:(s()-.5)*.1})}for(let I=0;I<R;I++){const U=.95+s()*.32;k.bamboo.push({x:E.x+(s()-.5)*1.1,y:K-.08,z:E.z+(s()-.5)*1.1,rotY:s()*Math.PI*2,sx:U*.95,sy:U*1.18,sz:U*.95,seed:s()})}}};no(46.6,1,9.2,16,3,5.8,!1),no(49.8,1,9.2,12,2,5.2,!1);{const n=ce(44.2,1,8.6);mt(n.x,n.z,1.15)&&k.willow.push({x:n.x,y:K-.1,z:n.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const z=ce(48.2,1,8.6);mt(z.x,z.z,1.05)&&k.willow.push({x:z.x,y:K-.1,z:z.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Lt(48.4,1,8.9,5,1.05),Lt(51,1,8.7,4,.92),Lt(45.8,1,8.6,3,.85);for(const n of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const z=ce(n.z,1,n.off);k.shrub.push({x:z.x,y:K-.14,z:z.z,rotY:s()*Math.PI*2,sx:n.sc,sy:n.sc*.88,sz:n.sc,seed:s()})}const Jo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const n of Jo)if(Lt(n.z,n.side,n.off,n.rocks,.78),n.bamboo&&no(n.z+.5,n.side,n.off+.75,9,2,5.1),n.shrub){const z=ce(n.z-.4,n.side,n.off-.15),T=.54+s()*.18;k.shrub.push({x:z.x,y:K-.12,z:z.z,rotY:s()*Math.PI*2,sx:T,sy:T*.84,sz:T,seed:s()})}const Ko=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const n of Ko){const z=n.z1-n.z0;if(z<1.8)continue;const T=Math.max(1,Math.round(z/2.25)),W=[];for(let R=0;R<=T;R++){const B=n.z0+z*R/T,L=de(B),E=Pe(B),I=L+n.side*(E+.26),U=eo(B);W.push({x:I,y:K-.02,z:B,rotY:-U}),k.railingPosts.push({x:I,y:K-.02,z:B,rotY:-U})}for(let R=0;R<T;R++){const B=W[R],L=W[R+1],E=L.x-B.x,I=L.z-B.z,U=Math.hypot(E,I);k.railingSpans.push({x:.5*(B.x+L.x),y:K-.02,z:.5*(B.z+L.z),rotY:Math.atan2(E,I),len:U+.04})}}const qo=[k.waterfront,k.cornerL,k.courtyard,k.library,k.corridor,k.paifang,k.zzRowhouse,k.zzSkywell,k.zzGable,k.zzShop,k.oldCottage,k.oldTwoJin,k.annexCottage,k.annexLeanto],It=[];for(const n of qo)for(let z=0;z<n.length;z++)It.push(n[z]);const Co=(n,z,T,W=9.5)=>{const R=W*W;for(let B=0;B<It.length;B++){const L=It[B].x-n,E=It[B].z-z;if(E*T>.4&&L*L+E*E<=R)return!0}return!1},Po=(n,z,T=.35)=>n>Bt(z)-T&&n<Dt(z)+T,Et=n=>{if(!(n.length<2)){for(let z=0;z<n.length;z++){const T=n[z],W=n[Math.max(0,z-1)],R=n[Math.min(n.length-1,z+1)],B=Math.atan2(R.x-W.x,R.z-W.z);k.railingPosts.push({x:T.x,y:K-.02,z:T.z,rotY:B})}for(let z=0;z<n.length-1;z++){const T=n[z],W=n[z+1],R=W.x-T.x,B=W.z-T.z,L=Math.hypot(R,B);k.railingSpans.push({x:.5*(T.x+W.x),y:K-.02,z:.5*(T.z+W.z),rotY:Math.atan2(R,B),len:L+.04})}}},jo=2.25;for(let n=0;n<Ge.length;n++){const z=Ge[n],T=de(z.z),W=Pe(z.z),R=3.2,B=Math.min(z.length-2,46),L=Math.max(2,Math.round((B-R)/jo));for(const E of[-1,1]){let I=[];for(let U=0;U<=L;U++){const J=R+(B-R)*U/L,q=T+z.side*(W+J),X=qe(z,J)+E*(gt(z,J)+.22);let $=Po(q,X,.35)||!Co(q,X,E,9.5);if(!$){for(let ae=0;ae<et.length;ae++)if(dt(ae,q,X,.55)){$=!0;break}}$?(Et(I),I=[]):I.push({x:q,z:X})}Et(I)}}for(let n=0;n<et.length;n++){const z=et[n],T=Ge[z.parentIdx],W=de(T.z),R=Pe(T.z),B=z.startD,L=Math.min(z.endD-2,46);if(L<=B+2)continue;const E=Math.max(2,Math.round((L-B)/jo));for(const I of[-1,1]){let U=[];for(let J=0;J<=E;J++){const q=B+(L-B)*J/E,X=W+T.side*(R+q),$=St(z,q)+I*(kt(z,q)+.22);let ae=Po(X,$,.35)||!Co(X,$,I,9.5);if(!ae){for(let se=0;se<Ge.length;se++)if(ut(se,X,$,.55)){ae=!0;break}}ae?(Et(U),U=[]):U.push({x:X,z:$})}Et(U)}}const $o=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const n of $o){const z=ce(n.z,n.side,n.off);mt(z.x,z.z,3.2*n.sc)&&k.woodland.push({x:z.x,y:K-.25,z:z.z,rotY:s()*Math.PI*2,sx:n.sc*.88,sy:n.sc*.96,sz:n.sc*.88,seed:s()})}const yt=F?34:52,Qo=F?13:10.5,es=F?-98:-140;for(let n=64;n>=es;n-=Qo)for(const z of[-1,1]){const T=Math.sin(n*.068+z*1.35)*3.8+Math.cos(n*.031-z*.7)*2.4,W=Math.sin(n*.095-z*.8)>.72,R=F?[yt+3.2]:W?[yt+2.8]:[yt+2.8,yt+9.2+T*.45];for(const B of R){if(s()<.16)continue;const L=de(n),E=Pe(n),I=L+z*(E+Math.max(yt+2,B)+(s()-.5)*3.2),U=n+(s()-.5)*3,J=.96+s()*.42;mt(I,U,3*J*.72)&&k.woodland.push({x:I,y:Ve(I,U)-.35,z:U,rotY:s()*Math.PI*2,sx:J*1.05,sy:J*.94,sz:J*1.05,seed:s()})}}const ts=F?[-116,-130,-140]:[-114,-129,-139],os=F?9.2:7.8;for(const n of ts){const z=de(n),T=Pe(n);for(const W of[-1,1])for(let R=3.8;R<=yt+22;R+=os){const B=z+W*(T+R+(s()-.5)*2.8),L=n+(s()-.5)*3.2,E=1.44+s()*.48;mt(B,L,3.4*E*.72)&&k.woodland.push({x:B,y:Ve(B,L)-.4,z:L,rotY:s()*Math.PI*2,sx:E*1.15,sy:E*1.06,sz:E*1.15,seed:s()})}}const ss=F?[66,76]:[66,75,85];for(const n of ss){const z=de(n),T=Pe(n);for(const W of[-1,1])for(let R=9.5;R<=yt+20;R+=7.8){const B=z+W*(T+R+(s()-.5)*2.8),L=n+(s()-.5)*3.2;if(L<70&&Math.abs(B)<16)continue;const E=1.4+s()*.46;mt(B,L,3.4*E*.72)&&k.woodland.push({x:B,y:Ve(B,L)-.4,z:L,rotY:s()*Math.PI*2,sx:E*1.14,sy:E*1.05,sz:E*1.14,seed:s()})}}for(let n=0;n<k.walls.length;n++){const z=k.walls[n],T=Math.max(1,Math.round(z.len/4.2)),W=z.len/T,R=Math.cos(z.rotY),B=Math.sin(z.rotY),L=(z.height||2.25)/2.25;for(let E=0;E<T;E++){const I=(E-(T-1)*.5)*W;k.oldWalls.push({x:z.x+R*I,y:z.y!==void 0?z.y:K,z:z.z-B*I,rotY:z.rotY,sx:W/4,sy:L,sz:1,side:z.x>=0?1:-1,tier:1,seed:s()})}}return k},[F]);return o.jsxs("group",{name:"SuzhouInstancedVillage",children:[o.jsx(Ke,{gltfScene:e.scene,placements:P.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:f.plinthMap,floorBlendMaxY:1.15}),o.jsx(Ke,{gltfScene:c.scene,placements:P.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.46}),o.jsx(Ke,{gltfScene:a.scene,placements:P.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.56}),o.jsx(Ke,{gltfScene:l.scene,placements:P.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.52}),o.jsx(Ke,{gltfScene:p.scene,placements:P.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:f.plinthMap,floorBlendMaxY:1.32}),o.jsx(Ke,{gltfScene:m.scene,placements:P.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:1.26}),o.jsx(Ke,{gltfScene:v.scene,placements:P.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.34}),o.jsx(Ke,{gltfScene:C.scene,placements:P.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.32}),o.jsx(Ke,{gltfScene:u.scene,placements:P.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.32}),o.jsx(Ke,{gltfScene:b.scene,placements:P.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.34}),o.jsx(Ke,{gltfScene:d.scene,placements:P.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.24}),o.jsx(Ke,{gltfScene:h.scene,placements:P.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.28}),o.jsx(Ke,{gltfScene:r.scene,overrideMaterial:w,placements:P.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.24}),o.jsx(Ke,{gltfScene:x.scene,overrideMaterial:w,placements:P.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:f.plinthMap,floorBlendMaxY:.24}),o.jsx(Ke,{gltfScene:i.scene,overrideMaterial:w,placements:P.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),o.jsx($s,{propsData:P.props,stoneMat:j.Mat_Bluestone,clayMat:j.Mat_ClayJar,wallMat:j.Mat_Plaster,tileMat:j.Mat_RoofTile,timberMat:j.Mat_Timber,glowMat:y}),o.jsx(Qs,{gltfScene:S.scene,placements:P.scenicRocks,albedoMap:f.plinthMap,normalMap:f.plinthNorm}),o.jsx(ea,{placements:P.bambooStalks}),o.jsx(ta,{posts:P.railingPosts,spans:P.railingSpans,stoneMat:A}),o.jsx(Jt,{placements:P.bamboo,material:_.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),o.jsx(Jt,{placements:P.willow,material:_.willow,width:3.7,height:5,crossCount:3,reflect:!0}),o.jsx(Jt,{placements:P.shrub,material:_.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),o.jsx(Jt,{placements:P.woodland,material:_.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),o.jsx(oa,{boatMesh:M,count:4})]})}const jt="assets/draco/",D=()=>null;function Gt(t,e,c=1.15,a=null,l=-1,p="#ffffff",m=.22,g=1){let v=null;return t.traverse(C=>{!v&&C.isMesh&&C.geometry&&(v={geometry:C.geometry,material:ao(C.material,{fogStart:66,fogEnd:305,waterDamp:m,brightness:c,colorTint:p,plasterLift:g,bluestoneMap:a,floorBlendMaxY:l,cacheKey:e})})}),v}function Kt(t,e){const c=[];return t.traverse(a=>{if(a.isMesh&&a.name.startsWith(e+"__")){const l=a.name.slice((e+"__").length);if(!a.geometry.attributes.color){const p=new Float32Array(a.geometry.attributes.position.count*3).fill(1);a.geometry.setAttribute("color",new Mo(p,3))}c.push({slot:l,geometry:a.geometry})}}),c}function go({parts:t,materials:e,position:c=[0,0,0],rotation:a=[0,0,0],scale:l=1}){return o.jsx("group",{position:c,rotation:a,scale:l,children:t.map((p,m)=>o.jsx("mesh",{geometry:p.geometry,material:e[p.slot]||e.Mat_Plaster,raycast:D},m))})}function aa(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#363a35",e.fillRect(0,0,256,256),e.save(),e.beginPath(),e.arc(128,128,118,0,Math.PI*2),e.clip(),e.fillStyle="#343934",e.fillRect(0,0,128,256),e.fillStyle="#cfc7b2",e.fillRect(128,0,128,256),e.beginPath(),e.arc(128,69,59,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.beginPath(),e.arc(128,187,59,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,69,16,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,187,16,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.restore(),e.strokeStyle="#7a6b4f",e.lineWidth=8,e.beginPath(),e.arc(128,128,116,0,Math.PI*2),e.stroke();const c=new Wt(t);return c.colorSpace=je,c}function na(t=.88,e=2.58,c=.256,a=6){const l=[],p=[],m=[];for(let v=0;v<=a;v++){const C=v/a,u=-c+C*c*2,b=Math.sin(u),d=Math.cos(u);l.push(b*t,d*t,0),p.push(C,0),l.push(b*e,d*e,0),p.push(C,1)}for(let v=0;v<a;v++){const C=v*2,u=C+1,b=C+2,d=C+3;m.push(C,b,u,u,b,d)}const g=new it;return g.setAttribute("position",new Me(l,3)),g.setAttribute("uv",new Me(p,2)),g.setIndex(m),g.computeVertexNormals(),g}function qt({width:t,height:e,border:c=.068,matPad:a=.045,depth:l=.068,woodMat:p,silkMat:m}){const g=t+(a+c)*2,v=e+(a+c)*2,C=t*.5+a+c*.5,u=e*.5+a+c*.5;return o.jsxs("group",{children:[o.jsx("mesh",{position:[0,0,-.015],material:m,raycast:D,children:o.jsx("boxGeometry",{args:[t+a*2,e+a*2,l*.55]})}),o.jsx("mesh",{position:[0,u,0],material:p,raycast:D,children:o.jsx("boxGeometry",{args:[g,c,l]})}),o.jsx("mesh",{position:[0,-u,0],material:p,raycast:D,children:o.jsx("boxGeometry",{args:[g,c,l]})}),o.jsx("mesh",{position:[-C,0,0],material:p,raycast:D,children:o.jsx("boxGeometry",{args:[c,v-c*2,l]})}),o.jsx("mesh",{position:[C,0,0],material:p,raycast:D,children:o.jsx("boxGeometry",{args:[c,v-c*2,l]})})]})}function bt({size:t=[6,5,4],position:e=[0,2.5,0],handlers:c}){return o.jsxs("mesh",{position:e,...c,children:[o.jsx("boxGeometry",{args:t}),o.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function ra({bridgeFanFlipped:t,onHoverArtifact:e,onClickArtifact:c}){const a=Te("assets/models/suzhou-landmarks.glb",jt),l=Te("assets/models/hy-stone-bridge.glb?v=warm3",jt),p=Te("assets/models/hy-exhibit-pavilion.glb?v=warm3",jt),m=Te("assets/models/hy-opera-stage.glb?v=warm3",jt),g=Te("assets/models/hy-corridor-bridge.glb",jt),v=Te("assets/models/suzhou-museum-hall-v4.glb",jt),C=Uo(!1),u=At({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),b=G.useMemo(()=>([u.map,u.normalMap,u.roughnessMap,u.stuccoMap,u.stuccoNorm,u.stuccoRough,u.graniteMap,u.graniteNorm,u.graniteRough].forEach(H=>{H.wrapS=_e,H.wrapT=_e,H.anisotropy=4,H.needsUpdate=!0}),u.map.repeat.set(2.4,2.4),u.normalMap.repeat.set(2.4,2.4),u.roughnessMap.repeat.set(2.4,2.4),u.map.colorSpace=je,u.stuccoMap.colorSpace=je,u.graniteMap.colorSpace=je,u.bambooCard.colorSpace=je,u.pineCard.colorSpace=je,new Ce({color:"#c8c3b6",map:u.map,normalMap:u.normalMap,normalScale:new Ee(1.15,1.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:0,fog:!0})),[u]),d=G.useMemo(()=>Gt(l.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[l.scene]),h=G.useMemo(()=>Gt(p.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[p.scene]),r=G.useMemo(()=>Gt(m.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[m.scene]),x=G.useMemo(()=>Gt(g.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[g.scene]),i=G.useMemo(()=>Gt(v.scene,"hy-museum-hall-v4-rain",.76,null,-1,"#d7dcd6",.3,.72),[v.scene]),S=G.useMemo(()=>{const H=(Z,pe)=>{const we=new Ce({vertexColors:!0,...Z}),fe=ao(we,pe);return Z.roughness!==void 0&&(fe.roughness=Z.roughness),Z.metalness!==void 0&&(fe.metalness=Z.metalness),Z.normalScale&&(fe.normalScale=Z.normalScale),we.dispose(),fe};return{Mat_MuseumWhite:H({color:"#d4d1c7",map:u.stuccoMap,normalMap:u.stuccoNorm,normalScale:new Ee(1.55,1.55),roughnessMap:u.stuccoRough,roughness:.88,metalness:0},{waterDamp:.44,brightness:.94}),Mat_ChinaBlack:H({color:"#555c5d",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Ee(1.3,1.3),roughnessMap:u.graniteRough,roughness:.74,metalness:.02},{waterDamp:.52,brightness:.94}),Mat_MuseumCedar:H({color:"#cc9150",map:C.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new Q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:H({color:"#c6cac7",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Ee(1.55,1.55),roughnessMap:u.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:H({color:"#7f867f",map:u.map,normalMap:u.normalMap,normalScale:new Ee(2.15,2.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new ot({uniforms:{...ys.fog,uTint:{value:new Q("#b2c2ca")},uSkyZenith:{value:new Q("#b8c1c7")},uSkyHorizon:{value:new Q("#dfe5e7")},uWarmBounce:{value:new Q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:Re,depthWrite:!1,fog:!0}),Mat_WarmGlow:new Ce({color:"#ffecd0",emissive:"#ffba52",emissiveIntensity:2.35,roughness:.32,side:Re,fog:!0}),gardenBamboo:zt({map:u.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:zt({map:u.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[C,u]),w=G.useMemo(()=>({pavilion:Kt(a.scene,"Landmark_Pavilion"),doublePavilion:Kt(a.scene,"Landmark_DoublePavilion"),stoneBridge:Kt(a.scene,"Landmark_StoneBridge"),corridorBridge:Kt(a.scene,"Landmark_CorridorBridge")}),[a.scene]),j=At({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});G.useMemo(()=>{Object.values(j).forEach(H=>{H.colorSpace=je,H.needsUpdate=!0})},[j]);const y=G.useMemo(()=>aa(),[]),M=G.useMemo(()=>na(.88,2.58,.256,6),[]);G.useEffect(()=>()=>{y.dispose(),M.dispose()},[y,M]);const f=G.useMemo(()=>({bronze:new Ce({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new Ce({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new Ce({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new Ce({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new Ce({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new Ce({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new Ce({color:"#7a322a",roughness:.76,fog:!0}),lantern:new Ce({color:"#ffe09a",emissive:"#ffb845",emissiveIntensity:3.85,roughness:.3,fog:!0}),lanternGlow:new Yo({map:No(),color:"#ffd47a",transparent:!0,opacity:1,blending:Lo,depthWrite:!1,fog:!0}),museumGlass:new Ce({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Io({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new Ce({color:"#a4865b",roughness:.6,fog:!0})}),[]),A=G.useMemo(()=>({intel:ht(j.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:ht(j.code,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"}),expo:ht(j.expo,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"}),banners:[fo(j.p1,{phase:0,swayAmp:.11,shade:.8,desat:.18,paperTint:"#e2dac8",softenAmount:.32,fogBoost:1.02}),fo(j.p2,{phase:1.9,swayAmp:.12,shade:.8,desat:.18,paperTint:"#e2dac8",softenAmount:.32,fogBoost:1.02}),fo(j.p3,{phase:3.7,swayAmp:.11,shade:.8,desat:.18,paperTint:"#e2dac8",softenAmount:.32,fogBoost:1.02})],fanEn:[j.b1_en,j.b2_en,j.b3_en,j.b4_en,j.b5_en].map(H=>ht(H,{side:Re,softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})),fanZh:[j.b1_zh,j.b2_zh,j.b3_zh,j.b4_zh,j.b5_zh].map(H=>ht(H,{side:Re,softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})),linkedin:[j.li1,j.li2,j.li4].map(H=>ht(H,{side:Re,softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})),webDesk:ht(j.webDesk,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"}),webMob:ht(j.webMob,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})}),[j,y]),_=G.useRef(),F=G.useRef(),P=G.useRef(),s=G.useRef(),k=G.useRef(),N=G.useRef(0),O=G.useRef([]),V=G.useRef(null),Y=G.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});G.useEffect(()=>{_.current&&_.current.traverse(H=>{(H.isMesh||H.isSprite)&&H.material&&H.material.colorWrite!==!1&&H.layers.enable(1)})},[d,h,r,w.museumHall]),Tt((H,Z)=>{const pe=Math.min(Z,.05),we=H.clock.elapsedTime;if(F.current&&(F.current.rotation.y+=pe*.42),P.current&&(P.current.rotation.x+=pe*.34),s.current&&(s.current.rotation.z-=pe*.28),k.current){const ue=t?Math.PI:0;N.current+=(ue-N.current)*Math.min(1,pe*6.5),k.current.rotation.y=N.current}for(let ue=0;ue<O.current.length;ue++){const $e=O.current[ue];$e&&($e.rotation.z=Math.sin(we*1.8+ue*1.4)*.085)}const fe=Y.current,st=Math.min(1,pe*7);for(const ue of Object.keys(fe)){const $e=V.current===ue?1:0;fe[ue]+=($e-fe[ue])*st}A.intel.uniforms.uHover.value=fe.intel,A.code.uniforms.uHover.value=fe.codeVideo,A.expo.uniforms.uHover.value=fe.expoVideo;for(let ue=0;ue<A.banners.length;ue++)A.banners[ue].uniforms.uTime.value=we,A.banners[ue].uniforms.uHover.value=fe.poster;for(let ue=0;ue<A.fanEn.length;ue++)A.fanEn[ue].uniforms.uHover.value=fe.brochure,A.fanZh[ue].uniforms.uHover.value=fe.brochure;for(let ue=0;ue<A.linkedin.length;ue++)A.linkedin[ue].uniforms.uHover.value=fe.linkedin;A.webDesk.uniforms.uHover.value=fe.web,A.webMob.uniforms.uHover.value=fe.web,S.gardenBamboo.uniforms.uTime.value=we,S.gardenPine.uniforms.uTime.value=we});const ee=H=>({onPointerOver:Z=>{Z.buttons===0&&(Z.stopPropagation(),V.current=H,document.body.style.cursor="pointer",e&&e({key:H,x:Z.clientX,y:Z.clientY}))},onPointerMove:Z=>{Z.buttons===0&&(Z.stopPropagation(),e&&e({key:H,x:Z.clientX,y:Z.clientY}))},onPointerOut:Z=>{Z.stopPropagation(),V.current===H&&(V.current=null),document.body.style.cursor="grab",e&&e(null)},onClick:Z=>{Z.stopPropagation(),!(Z.delta>8)&&c&&c(H)}}),te=De.intel.placement,oe=De.codeVideo.placement,We=De.expoVideo.placement,ie=De.poster.placement,ze=De.brochure.placement,Se=De.linkedin.placement,ye=De.web.placement,le=[-1.03,-.515,0,.515,1.03],Ae=G.useMemo(()=>{const H=[{x:-3.05,y:4.55,z:1.72},{x:3.05,y:4.55,z:1.72}];if(!d||!d.geometry||!d.geometry.attributes.position)return H;const Z=d.geometry.attributes.position,pe=1.04,we=.72,fe=.94,st=ue=>{let $e=-1/0,at=0,ft=0;for(let Ue=0;Ue<Z.count;Ue++){const Ct=Z.getX(Ue)*pe,Pt=Z.getY(Ue)*we,xt=Z.getZ(Ue)*fe;Math.abs(Ct-ue)<.38&&xt>1&&Pt>$e&&($e=Pt)}if(!Number.isFinite($e))return{x:ue,y:4.55,z:1.72};for(let Ue=0;Ue<Z.count;Ue++){const Ct=Z.getX(Ue)*pe,Pt=Z.getY(Ue)*we,xt=Z.getZ(Ue)*fe;Math.abs(Ct-ue)<.38&&xt>1&&Pt>=$e-.14&&(at+=xt,ft+=1)}const Ht=ft>0?at/ft:1.72;return{x:ue,y:$e-.06,z:Ht}};return[st(-3.05),st(3.05)]},[d]),Ne=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:A.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:A.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:A.banners[2],yaw:0}],ne=[{x:-2.4,mat:A.linkedin[0]},{x:0,mat:A.linkedin[1]},{x:2.4,mat:A.linkedin[2]}];return o.jsxs("group",{ref:_,name:"SevenInteractiveExhibits",children:[o.jsxs("group",{position:[te.x,.89,te.z],rotation:[0,te.rotY,0],children:[o.jsx(bt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:ee("intel")}),o.jsxs("group",{scale:.92,children:[h?o.jsx("mesh",{geometry:h.geometry,material:h.material,raycast:D}):o.jsx(go,{parts:w.pavilion,materials:C,scale:.78}),o.jsxs("group",{position:[1.19,2.78,1.72],children:[o.jsx(qt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:f.rosewood,silkMat:f.darkTimber}),o.jsx("mesh",{position:[0,0,.028],material:A.intel,raycast:D,children:o.jsx("planeGeometry",{args:[2.96,1.79]})})]}),o.jsxs("group",{position:[-1.92,3.68,1.56],children:[o.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),o.jsx("sprite",{scale:[1.55,1.55,1],material:f.lanternGlow,raycast:D})]}),[-2.72,2.72].map((H,Z)=>o.jsxs("group",{position:[H,4.02,1.72],children:[o.jsx("mesh",{position:[0,.25,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),o.jsx("mesh",{position:[0,.17,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.17,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),o.jsx("mesh",{position:[0,-.29,0],material:f.crimson,raycast:D,children:o.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]},Z)),o.jsx("pointLight",{position:[0,3.2,1.2],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),o.jsxs("group",{position:[oe.x,.36,oe.z],rotation:[0,oe.rotY,0],children:[o.jsx(bt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:ee("codeVideo")}),o.jsx("mesh",{position:[0,.16,0],material:b,raycast:D,children:o.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),o.jsx("mesh",{position:[0,.88,0],material:b,raycast:D,children:o.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),o.jsx("mesh",{position:[0,1.06,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),o.jsx("mesh",{position:[0,1.92,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),o.jsxs("group",{position:[0,3.3,0],children:[o.jsx("mesh",{ref:F,material:f.bronze,raycast:D,children:o.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),o.jsx("mesh",{ref:P,material:f.bronze,rotation:[.6,.4,0],raycast:D,children:o.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),o.jsx("mesh",{ref:s,material:f.bronze,rotation:[1.2,.2,.8],raycast:D,children:o.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),o.jsx(qt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:f.bronze,silkMat:f.darkTimber}),o.jsx("mesh",{position:[0,0,.038],material:A.code,raycast:D,children:o.jsx("planeGeometry",{args:[2.24,1.26]})}),o.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:A.code,raycast:D,children:o.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.55,2.55].map((H,Z)=>{const pe=H<0?1:-1;return o.jsxs("group",{position:[H,.88,1.15],children:[o.jsx("mesh",{position:[0,1.65,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.045,.068,3.3,8]})}),o.jsx("mesh",{position:[pe*.34,3.24,0],rotation:[0,0,Math.PI*.5],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.028,.036,.72,6]})}),o.jsxs("group",{position:[pe*.62,2.74,0],children:[o.jsx("mesh",{position:[0,.34,0],material:f.darkTimber,raycast:D,children:o.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),o.jsx("mesh",{position:[0,.18,0],material:f.bronze,raycast:D,children:o.jsx("coneGeometry",{args:[.22,.12,6]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),o.jsx("mesh",{position:[0,-.2,0],material:f.crimson,raycast:D,children:o.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]})]},Z)}),o.jsx("pointLight",{position:[0,3.6,1.25],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),o.jsxs("group",{position:[We.x,.86,We.z],rotation:[0,We.rotY,0],children:[o.jsx(bt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:ee("expoVideo")}),o.jsx("mesh",{position:[0,-.82,0],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),o.jsxs("group",{scale:.92,children:[r&&o.jsx("mesh",{geometry:r.geometry,material:r.material,raycast:D}),o.jsxs("group",{position:[0,3.29,-1.88],children:[o.jsx(qt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:f.rosewood,silkMat:f.silkMount}),o.jsx("mesh",{position:[0,0,.036],material:A.expo,raycast:D,children:o.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((H,Z)=>o.jsxs("group",{position:[H,4.18,1.78],children:[o.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]},Z)),o.jsx("pointLight",{position:[0,3.6,1.5],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),o.jsxs("group",{position:[ie.x,0,ie.z],rotation:[0,ie.rotY,0],children:[o.jsx(bt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:ee("poster")}),o.jsx("mesh",{position:[0,.18,.15],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),o.jsx("mesh",{position:[0,1.18,.15],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),o.jsx("mesh",{position:[0,.72,2.28],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[3.4,.28,.56]})}),o.jsx("mesh",{position:[0,.36,2.68],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[3.4,.28,.56]})}),Ne.map((H,Z)=>{const we=1.24+H.poleH,fe=H.w+.58,st=H.armDir*(fe*.52),ue=we-.38-H.h*.5;return o.jsxs("group",{position:[H.x,0,H.z],rotation:[0,H.yaw,0],children:[o.jsx("mesh",{position:[0,1.24+.34,0],material:b,raycast:D,children:o.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map(($e,at)=>o.jsx("mesh",{position:[$e,1.24+.96,0],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[.1,1.28,.18]})},at)),o.jsx("mesh",{position:[0,1.24+H.poleH*.5,0],material:f.rosewood,raycast:D,children:o.jsx("cylinderGeometry",{args:[.075,.125,H.poleH,10]})}),o.jsx("mesh",{position:[0,we+.26,0],material:f.bronze,raycast:D,children:o.jsx("coneGeometry",{args:[.11,.52,8]})}),o.jsx("mesh",{position:[0,we-.04,0],material:f.bronze,raycast:D,children:o.jsx("sphereGeometry",{args:[.12,8,8]})}),o.jsx("mesh",{position:[st,we-.34,0],rotation:[0,0,Math.PI*.5],material:f.rosewood,raycast:D,children:o.jsx("cylinderGeometry",{args:[.045,.055,fe,8]})}),o.jsx("mesh",{position:[H.armDir*(fe+.06),we-.34,0],material:f.bronze,raycast:D,children:o.jsx("sphereGeometry",{args:[.075,8,8]})}),o.jsx("mesh",{position:[H.armDir*.44,we-.72,0],rotation:[0,0,H.armDir*-.75],material:f.darkTimber,raycast:D,children:o.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),o.jsx("mesh",{position:[st,ue,.03],material:H.mat,raycast:D,children:o.jsx("planeGeometry",{args:[H.w,H.h,10,18]})}),o.jsxs("group",{position:[H.armDir*(fe-.04),we-.86,0],children:[o.jsx("mesh",{position:[0,.34,0],material:f.darkTimber,raycast:D,children:o.jsx("cylinderGeometry",{args:[.015,.015,.38,6]})}),o.jsx("mesh",{position:[0,.18,0],material:f.bronze,raycast:D,children:o.jsx("coneGeometry",{args:[.23,.12,6]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.17,.14,.34,6]})}),o.jsx("mesh",{position:[0,-.24,0],material:f.crimson,raycast:D,children:o.jsx("cylinderGeometry",{args:[.02,.042,.24,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]})]},Z)}),o.jsx("pointLight",{position:[0,5.2,.9],color:"#ffa244",intensity:5.1,distance:14,decay:2})]}),o.jsxs("group",{position:[ze.x,-.35,ze.z],rotation:[0,ze.rotY,0],children:[o.jsx(bt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:ee("brochure")}),d?o.jsx("mesh",{geometry:d.geometry,material:d.material,scale:[1.04,.72,.94],raycast:D}):o.jsx(go,{parts:w.stoneBridge,materials:C,scale:[1.06,.75,.94]}),o.jsxs("group",{position:[0,5.02,0],scale:.86,children:[o.jsx("mesh",{position:[0,.16,0],material:b,raycast:D,children:o.jsx("boxGeometry",{args:[2.25,.32,.68]})}),o.jsx("mesh",{position:[0,.38,0],material:f.rosewood,raycast:D,children:o.jsx("boxGeometry",{args:[1.55,.16,.38]})}),o.jsxs("group",{ref:k,position:[0,.62,0],children:[o.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((H,Z)=>o.jsx("mesh",{position:[Math.sin(H)*1.34,Math.cos(H)*1.34,0],rotation:[0,0,-H],material:f.rosewood,raycast:D,children:o.jsx("boxGeometry",{args:[.1,2.72,.06]})},Z)),le.map((H,Z)=>{const pe=Z%2===0?.015:-.015;return o.jsxs("group",{position:[0,0,pe],rotation:[0,0,-H],children:[o.jsx("mesh",{position:[0,.72,-.012],material:f.bambooRib,raycast:D,children:o.jsx("boxGeometry",{args:[.045,1.44,.024]})}),o.jsx("mesh",{geometry:M,position:[0,0,.012],material:A.fanEn[Z],raycast:D}),o.jsx("mesh",{geometry:M,position:[0,0,-.012],rotation:[0,Math.PI,0],material:A.fanZh[Z],raycast:D})]},Z)})]})]}),Ae.map((H,Z)=>{const pe=H.x<0?1:-1;return o.jsxs("group",{position:[H.x,H.y,H.z],children:[o.jsx("mesh",{position:[0,-.02,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.105,.12,.22,8]})}),o.jsx("mesh",{position:[0,.62,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.032,.044,1.32,8]})}),o.jsx("mesh",{position:[pe*.28,1.24,0],rotation:[0,0,Math.PI*.5],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.022,.028,.58,6]})}),o.jsxs("group",{position:[pe*.5,.78,0],children:[o.jsx("mesh",{position:[0,.31,0],material:f.darkTimber,raycast:D,children:o.jsx("cylinderGeometry",{args:[.014,.014,.34,6]})}),o.jsx("mesh",{position:[0,.17,0],material:f.bronze,raycast:D,children:o.jsx("coneGeometry",{args:[.21,.11,6]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.155,.125,.3,6]})}),o.jsx("mesh",{position:[0,-.19,0],material:f.crimson,raycast:D,children:o.jsx("cylinderGeometry",{args:[.018,.038,.15,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]})]},Z)}),o.jsx("pointLight",{position:[0,6.7,1.55],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),o.jsxs("group",{position:[Se.x,0,Se.z],rotation:[0,Se.rotY,0],children:[o.jsx(bt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:ee("linkedin")}),x?o.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:x.geometry,material:x.material,raycast:D}):o.jsx(go,{parts:w.corridorBridge,materials:C,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([H,Z,pe],we)=>o.jsxs("group",{ref:fe=>{O.current[we]=fe},position:[H,Z,pe],children:[o.jsx("mesh",{position:[0,-.22,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),o.jsx("mesh",{position:[0,-.52,0],material:f.bronze,raycast:D,children:o.jsx("coneGeometry",{args:[.15,.3,8]})}),o.jsx("mesh",{position:[0,-.8,0],material:f.crimson,raycast:D,children:o.jsx("boxGeometry",{args:[.065,.32,.02]})})]},we)),ne.map((H,Z)=>o.jsxs("group",{position:[H.x,4.46,0],scale:.72,children:[[-.58,.58].map((pe,we)=>o.jsx("mesh",{position:[pe,1.06,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},we)),o.jsx(qt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:f.rosewood,silkMat:f.silkMount}),o.jsx("mesh",{position:[0,0,.06],material:H.mat,raycast:D,children:o.jsx("planeGeometry",{args:[1.42,1.42]})}),o.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:H.mat,raycast:D,children:o.jsx("planeGeometry",{args:[1.42,1.42]})}),o.jsx("mesh",{position:[0,-.94,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),o.jsx("mesh",{position:[0,-1.12,0],material:f.crimson,raycast:D,children:o.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},Z)),[-3.85,3.85].map((H,Z)=>o.jsxs("group",{position:[H,4.82,1.78],children:[o.jsx("mesh",{position:[0,.26,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]},Z)),o.jsx("pointLight",{position:[0,4.1,.8],color:"#ffa244",intensity:5.1,distance:12,decay:2})]}),o.jsx("group",{position:[ye.x,0,ye.z],rotation:[0,ye.rotY,0],children:o.jsxs("group",{position:[3.4,-.04,-2.5],children:[o.jsx(bt,{size:[22.5,10.6,16.5],position:[0,5.2,0],handlers:ee("web")}),i&&o.jsx("mesh",{geometry:i.geometry,material:i.material,scale:22,castShadow:!0,receiveShadow:!0,raycast:D,onUpdate:H=>H.layers.enable(1)}),o.jsxs("group",{position:[-3.7,2.68,4.26],children:[o.jsxs("mesh",{position:[0,0,-.05],castShadow:!0,receiveShadow:!0,raycast:D,children:[o.jsx("boxGeometry",{args:[4.44,2.68,.09]}),o.jsx("meshStandardMaterial",{color:"#181b1c",roughness:.44,metalness:.32})]}),o.jsxs("mesh",{position:[0,0,-.002],raycast:D,children:[o.jsx("planeGeometry",{args:[4.28,2.52]}),o.jsx("meshStandardMaterial",{color:"#0d0f10",roughness:.75,metalness:.1})]}),o.jsx("mesh",{position:[0,0,.005],material:A.webDesk,raycast:D,children:o.jsx("planeGeometry",{args:[4.2,2.44]})}),o.jsx("mesh",{position:[0,0,.016],material:f.museumGlass,raycast:D,children:o.jsx("planeGeometry",{args:[4.22,2.46]})})]}),o.jsxs("group",{position:[-6.97,2.66,4.26],children:[o.jsxs("mesh",{position:[0,0,-.05],castShadow:!0,receiveShadow:!0,raycast:D,children:[o.jsx("boxGeometry",{args:[1.64,2.56,.09]}),o.jsx("meshStandardMaterial",{color:"#181b1c",roughness:.44,metalness:.32})]}),o.jsxs("mesh",{position:[0,0,-.002],raycast:D,children:[o.jsx("planeGeometry",{args:[1.49,2.41]}),o.jsx("meshStandardMaterial",{color:"#0d0f10",roughness:.75,metalness:.1})]}),o.jsx("mesh",{position:[0,0,.005],material:A.webMob,raycast:D,children:o.jsx("planeGeometry",{args:[1.42,2.34]})}),o.jsx("mesh",{position:[0,0,.016],material:f.museumGlass,raycast:D,children:o.jsx("planeGeometry",{args:[1.44,2.36]})})]}),[-8.6,-.6].map((H,Z)=>o.jsxs("group",{position:[H,4.02,4.46],children:[o.jsx("mesh",{position:[0,.24,0],material:f.bronze,raycast:D,children:o.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),o.jsx("mesh",{material:f.lantern,raycast:D,children:o.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),o.jsx("sprite",{scale:[1.95,1.95,1],material:f.lanternGlow,raycast:D})]},Z)),o.jsx("pointLight",{position:[-4.65,3.6,4.9],color:"#ffa244",intensity:5.1,distance:13,decay:2}),o.jsx("pointLight",{position:[5.6,3.6,3.6],color:"#ffa244",intensity:5.1,distance:13,decay:2}),[{pos:[11.4,1.1,2.8],w:3.8,h:4.5,mat:S.gardenPine},{pos:[11,1.05,-2.6],w:3,h:4.4,mat:S.gardenBamboo}].map((H,Z)=>o.jsxs("group",{position:H.pos,rotation:[0,Z*.9,0],children:[o.jsx("mesh",{position:[0,H.h*.5,0],material:H.mat,raycast:D,children:o.jsx("planeGeometry",{args:[H.w,H.h]})}),o.jsx("mesh",{position:[0,H.h*.5,0],rotation:[0,Math.PI*.52,0],material:H.mat,raycast:D,children:o.jsx("planeGeometry",{args:[H.w,H.h]})})]},Z))]})})]})}const ia=zo.memo(ra),la=new bo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function ca({quality:t}){const{gl:e,scene:c,camera:a}=oo(),l=G.useRef(),p=G.useMemo(()=>_s(null),[]),m=G.useMemo(()=>Bs(),[]);G.useEffect(()=>{let u=!1,b=null;return new ws().load("assets/textures/jiangnan/water_ripple_normal.webp",h=>{if(u){h.dispose();return}h.wrapS=_e,h.wrapT=_e,h.colorSpace=Do,h.anisotropy=4,h.needsUpdate=!0,b=h,p.uniforms.uNormalMap.value=h,p.uniforms.uHasNormalMap.value=1}),()=>{u=!0,b&&b.dispose()}},[p]),G.useEffect(()=>()=>{p.dispose(),m.dispose()},[p,m]);const g=G.useMemo(()=>{if(t==="low")return null;const u=t==="high"?384:256,b=new bs(u,u,{minFilter:Qt,magFilter:Qt,format:Ms,depthBuffer:!0,stencilBuffer:!1}),d=new zs;d.layers.set(1);const h=new be,r=new be,x=new be,i=new bo;return{rt:b,virtualCam:d,lookDir:h,target:r,up:x,reflMatrix:i}},[t]);G.useEffect(()=>(g?(p.uniforms.uReflectMap.value=g.rt.texture,p.uniforms.uUseReflect.value=1):(p.uniforms.uReflectMap.value=null,p.uniforms.uUseReflect.value=0),()=>{g&&g.rt.dispose()}),[g,p]);const v=t==="high"?620:t==="medium"?420:240,C=G.useMemo(()=>{const u=new so(.042,1.75),b=new Ss;b.index=u.index,b.attributes.position=u.attributes.position;const d=new Float32Array(v*3),h=new Float32Array(v);for(let r=0;r<v;r++)d[r*3+0]=(Math.random()-.5)*44,d[r*3+1]=Math.random()*22,d[r*3+2]=(Math.random()-.5)*44,h[r]=5.2+Math.random()*3.4;return b.setAttribute("aOffset",new _t(d,3)),b.setAttribute("aSpeed",new _t(h,1)),b.instanceCount=v,u.dispose(),b},[v]);return G.useEffect(()=>()=>C.dispose(),[C]),Tt(u=>{const b=u.clock.elapsedTime;p.uniforms.uTime.value=b,m.uniforms.uTime.value=b,m.uniforms.uCamPos.value.copy(a.position);const d=p.uniforms.uBoatPos.value;for(let y=0;y<d.length;y++){const M=Mt[y];M&&M.active?d[y].set(M.x,M.z,M.dirX,M.dirZ):d[y].set(0,999,0,-1)}if(!g||!l.current)return;const{rt:h,virtualCam:r,lookDir:x,target:i,up:S,reflMatrix:w}=g;r.fov=a.fov,r.aspect=a.aspect,r.near=a.near,r.far=Math.min(a.far,135),r.updateProjectionMatrix(),r.position.set(a.position.x,-a.position.y,a.position.z),a.getWorldDirection(x),i.copy(a.position).add(x),i.y=-i.y,S.set(0,1,0).applyQuaternion(a.quaternion),S.y=-S.y,r.up.copy(S),r.lookAt(i),r.updateMatrixWorld(),r.updateMatrixWorld(!0),w.copy(la),w.multiply(r.projectionMatrix),w.multiply(r.matrixWorldInverse),p.uniforms.uReflectMatrix.value.copy(w),l.current.visible=!1;const j=e.getRenderTarget();e.setRenderTarget(h),e.clear(),e.render(c,r),e.setRenderTarget(j),l.current.visible=!0}),o.jsxs("group",{name:"CanalWaterAndRain",children:[o.jsx("mesh",{ref:l,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:p,renderOrder:1,children:o.jsx("planeGeometry",{args:[360,640,1,1]})}),o.jsx("mesh",{geometry:C,material:m,frustumCulled:!1,renderOrder:7})]})}Ts({maxConcurrent:6,maxRetries:1/0});function ua({ctrlRef:t,scrollEntered:e,onWaypointChange:c,onCruiseChange:a,onOverviewChange:l,onReady:p}){const{camera:m,gl:g}=oo(),v=G.useRef({currentPos:new be(...De.vista.pos),currentTarget:new be(...De.vista.target),goalPos:new be(...De.vista.pos),goalTarget:new be(...De.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),C=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,u=()=>C()?210:250;G.useEffect(()=>{const i=()=>{if(typeof window>"u")return;const S=window.innerWidth/Math.max(1,window.innerHeight),w=S<1?Math.min(50,Math.max(43,Math.round(42/Math.pow(S,.24)))):42;Math.abs(m.fov-w)>.5&&(m.fov=w,m.updateProjectionMatrix())};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",i),()=>{window.removeEventListener("resize",i),window.removeEventListener("orientationchange",i)}},[m]);const b=()=>{const i=v.current,S=i.goalPos.clone().sub(i.goalTarget);i.orbitRadius=Math.max(8,Math.min(u(),S.length())),i.orbitYaw=Math.atan2(S.x,S.z),i.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,S.y/i.orbitRadius)))},d=i=>{const S=Math.max(0,Math.min(1,(i.y-10)/60)),w=(C(),1),j=-84-S*95*w,y=76+S*100*w;i.z=Math.max(j,Math.min(y,i.z));const M=de(i.z),f=i.x-M,A=Math.abs(f),_=24+S*125*w;A>_&&(i.x=M+Math.sign(f)*_);const F=Math.max(0,(Math.abs(i.x-M)-16)/22),P=F>0?4.5+F*24:2.2,s=Math.max(P,Ve(i.x,i.z)+1.6);i.y<s&&(i.y=s),i.y>155&&(i.y=155)},h=i=>{const S=De[i]||De.vista,w=new be(...S.pos),j=new be(...S.target);if(C()){const y=i==="overview"?1.16:i==="vista"?1.04:1.1,M=w.clone().sub(j).multiplyScalar(y);w.copy(j).add(M),i==="vista"&&(w.y=Math.max(17.2,w.y-2.6),j.y+=1.6),d(w)}return{pos:w,target:j}};G.useEffect(()=>{const{pos:i,target:S}=h("vista"),w=v.current;w.currentPos.copy(i),w.currentTarget.copy(S),w.goalPos.copy(i),w.goalTarget.copy(S),m.position.copy(i),m.lookAt(S),b()},[m]),G.useImperativeHandle(t,()=>({playEntrance:()=>{const i=v.current;i.isCruise=!1,i.isOverview=!1;const{pos:S,target:w}=h("vista");i.currentPos.set(S.x,S.y+7.8,S.z+22),i.currentTarget.set(w.x,w.y+3.6,w.z-4),i.goalPos.copy(S),i.goalTarget.copy(w),i.isFlying=!0,b()},flyTo:i=>{const{pos:S,target:w}=h(i),j=v.current;j.isCruise=!1,j.isOverview=i==="overview",j.goalPos.copy(S),j.goalTarget.copy(w),j.isFlying=!0,b()},setCruise:i=>{const S=v.current;S.isOverview=!1,S.isCruise=i,i&&(S.isFlying=!1,S.cruiseT=0)},setOverview:i=>{const S=v.current;S.isCruise=!1,S.isOverview=i;const{pos:w,target:j}=h(i?"overview":"vista");S.goalPos.copy(w),S.goalTarget.copy(j),S.isFlying=!0,b()}}),[]),G.useEffect(()=>{const i=g.domElement;i.style.cursor="grab";const S=P=>{if(!e||P.button!==0)return;const s=v.current;s.isDragging=!0,s.lastX=P.clientX,s.lastY=P.clientY,s.isFlying=!1,s.isCruise&&(s.isCruise=!1,a&&a(!1)),s.isOverview&&(s.isOverview=!1,l&&l(!1)),b(),i.style.cursor="grabbing"},w=P=>{const s=v.current;if(!s.isDragging)return;const k=P.clientX-s.lastX,N=P.clientY-s.lastY;s.lastX=P.clientX,s.lastY=P.clientY,s.orbitYaw-=k*.0052,s.orbitPitch=Math.max(.06,Math.min(1.18,s.orbitPitch+N*.0042));const O=Math.cos(s.orbitPitch);s.goalPos.set(s.goalTarget.x+Math.sin(s.orbitYaw)*O*s.orbitRadius,s.goalTarget.y+Math.sin(s.orbitPitch)*s.orbitRadius,s.goalTarget.z+Math.cos(s.orbitYaw)*O*s.orbitRadius),d(s.goalPos)},j=()=>{v.current.isDragging=!1,i.style.cursor="grab"},y=P=>{if(!e)return;P.preventDefault();const s=v.current;s.isFlying=!1,s.isCruise&&(s.isCruise=!1,a&&a(!1)),b();const k=P.deltaY<0,N=Math.min(5.5,Math.abs(P.deltaY)*.022);if(k&&s.orbitRadius<=16){const V=s.goalTarget.clone().sub(s.goalPos);V.y*=.25,V.lengthSq()>1e-4&&(V.normalize().multiplyScalar(N),s.goalPos.z+V.z>-34&&(s.goalPos.add(V),s.goalTarget.add(V),s.goalPos.y=Math.max(4.6,s.goalPos.y),d(s.goalPos),b()));return}if(!k&&s.goalTarget.z<-12&&s.orbitRadius>=22){const V=s.goalPos.clone().sub(s.goalTarget);V.y*=.25,V.lengthSq()>1e-4&&(V.normalize().multiplyScalar(N),s.goalPos.add(V),s.goalTarget.add(V),s.goalTarget.z>-8&&(s.goalTarget.z=-8),d(s.goalPos),b());return}s.orbitRadius=Math.max(12,Math.min(u(),s.orbitRadius*(1+P.deltaY*.00105)));const O=Math.cos(s.orbitPitch);s.goalPos.set(s.goalTarget.x+Math.sin(s.orbitYaw)*O*s.orbitRadius,s.goalTarget.y+Math.sin(s.orbitPitch)*s.orbitRadius,s.goalTarget.z+Math.cos(s.orbitYaw)*O*s.orbitRadius),d(s.goalPos)};let M=0;const f=(P,s)=>Math.hypot(P.clientX-s.clientX,P.clientY-s.clientY),A=P=>{if(!e)return;const s=v.current;s.isFlying=!1,s.isCruise&&(s.isCruise=!1,a&&a(!1)),s.isOverview&&(s.isOverview=!1,l&&l(!1)),b(),P.touches.length===1?(s.isDragging=!0,s.lastX=P.touches[0].clientX,s.lastY=P.touches[0].clientY,M=0):P.touches.length>=2&&(s.isDragging=!1,M=f(P.touches[0],P.touches[1]))},_=P=>{if(!e)return;const s=v.current;if(P.touches.length>=2&&M>0){P.preventDefault();const k=f(P.touches[0],P.touches[1]),N=M/Math.max(10,k);M=k,s.orbitRadius=Math.max(9,Math.min(u(),s.orbitRadius*N));const O=Math.cos(s.orbitPitch);s.goalPos.set(s.goalTarget.x+Math.sin(s.orbitYaw)*O*s.orbitRadius,s.goalTarget.y+Math.sin(s.orbitPitch)*s.orbitRadius,s.goalTarget.z+Math.cos(s.orbitYaw)*O*s.orbitRadius),d(s.goalPos)}},F=P=>{P.touches.length<2&&(M=0),P.touches.length===0&&(v.current.isDragging=!1)};return i.addEventListener("pointerdown",S),window.addEventListener("pointermove",w),window.addEventListener("pointerup",j),i.addEventListener("wheel",y,{passive:!1}),i.addEventListener("touchstart",A,{passive:!0}),i.addEventListener("touchmove",_,{passive:!1}),i.addEventListener("touchend",F,{passive:!0}),()=>{i.removeEventListener("pointerdown",S),window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",j),i.removeEventListener("wheel",y),i.removeEventListener("touchstart",A),i.removeEventListener("touchmove",_),i.removeEventListener("touchend",F)}},[g,e,a,l]);const r=G.useMemo(()=>{const i=[new be(...De.vista.pos),...Rt.map(w=>new be(...De[w].pos))],S=[new be(...De.vista.target),...Rt.map(w=>new be(...De[w].target))];return{pos:new yo(i),look:new yo(S)}},[]),x=G.useRef(-1);return Tt((i,S)=>{const w=v.current,j=Math.min(S,.05);if(w.isCruise){w.cruiseT=(w.cruiseT+j*.022)%1,r.pos.getPointAt(w.cruiseT,w.goalPos),r.look.getPointAt(w.cruiseT,w.goalTarget);const f=Math.min(Rt.length-1,Math.floor(w.cruiseT*Rt.length));f!==x.current&&(x.current=f,c&&c(Rt[f]))}const y=w.isDragging?11.5:w.isFlying?4.4:6,M=1-Math.exp(-y*j);w.currentPos.lerp(w.goalPos,M),w.currentTarget.lerp(w.goalTarget,M),m.position.set(w.currentPos.x,w.currentPos.y,w.currentPos.z),m.lookAt(w.currentTarget)}),null}function da(){const{gl:t,scene:e,camera:c}=oo(),a=G.useRef(!1);return G.useEffect(()=>{if(a.current)return;const l=setTimeout(()=>{if(!a.current){a.current=!0;try{t.compile(e,c)}catch{}}},180);return()=>clearTimeout(l)},[t,e,c]),null}class vo extends zo.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,e),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function xo({onMounted:t}){const e=G.useRef(!1);return G.useEffect(()=>{e.current||(e.current=!0,t())},[t]),null}function fa({partStatus:t,allMounted:e,coreFailed:c,onLoadProgress:a,onReady:l,onLoadIssue:p}){const m=G.useRef(!1),g=G.useRef(4),v=G.useRef(12),C=G.useRef(0),u=G.useRef(l),b=G.useRef(a),d=G.useRef(p);return G.useEffect(()=>{u.current=l,b.current=a,d.current=p},[l,a,p]),G.useEffect(()=>{const h=Ws,r=h.onProgress,x=h.onLoad,i=h.onError;return h.onProgress=(S,w,j)=>{try{typeof r=="function"&&r(S,w,j)}catch{}C.current+=1;const y=Math.max(38,j||38),M=Math.min(1,C.current/y),f=Math.min(84,10+M*74);f>v.current&&(v.current=f)},h.onLoad=()=>{try{typeof x=="function"&&x()}catch{}v.current<88&&(v.current=88)},h.onError=S=>{try{typeof i=="function"&&i(S)}catch{}},()=>{h.onProgress=r,h.onLoad=x,h.onError=i}},[]),G.useEffect(()=>{if(!t)return;let h=12;t.hills==="mounted"&&(h+=20),t.exhibits==="mounted"&&(h+=26),t.village!=="loading"&&(h+=34);const r=e?100:Math.min(92,h);r>v.current&&(v.current=r)},[t,e]),G.useEffect(()=>{const h=setInterval(()=>{if(m.current)return;const r=e?100:v.current,x=g.current,i=r-x;let S=0;e?S=Math.max(3.2,Math.min(8.5,i*.35)):i>.2?S=Math.min(i,Math.max(.8,Math.min(2.6,i*.14))):x<86&&(S=.22);const w=Math.min(e?100:94,x+S);g.current=w;const j=Math.round(w);b.current&&b.current({progress:j,loaded:C.current,total:38,active:j<100}),e&&j>=100&&!m.current&&(m.current=!0,clearInterval(h),setTimeout(()=>{u.current&&u.current()},140))},60);return()=>clearInterval(h)},[e]),G.useEffect(()=>{c&&!m.current&&d.current&&d.current("failed")},[c]),G.useEffect(()=>{const h=setTimeout(()=>{!m.current&&!c&&d.current&&d.current("slow")},32e3);return()=>clearTimeout(h)},[c]),null}function ma(t,e=1){if(typeof window>"u")return 1;const c=t==="high"?32e5:t==="medium"?24e5:145e4,a=Math.max(1,window.innerWidth*window.innerHeight),l=Math.sqrt(c/a),p=t==="high"?1.5:t==="medium"?1.35:1.25,m=window.devicePixelRatio||1,g=Math.min(m,p,l)*e;return Math.max(.95,Math.min(1.5,Number(g.toFixed(2))))}const ha=G.forwardRef(function({quality:e,paused:c,scrollEntered:a,bridgeFanFlipped:l,onReady:p,onLoadProgress:m,onLoadIssue:g,onWaypointChange:v,onCruiseChange:C,onOverviewChange:u,onHoverArtifact:b,onClickArtifact:d,onAutoDowngrade:h},r){const x=G.useRef(null),i=G.useRef(!1),[S,w]=G.useState(1),[j,y]=G.useState({hills:"loading",exhibits:"loading",village:"loading"}),[M,f]=G.useState(!1),A=G.useMemo(()=>()=>y(Y=>Y.hills==="mounted"?Y:{...Y,hills:"mounted"}),[]),_=G.useMemo(()=>()=>y(Y=>Y.exhibits==="mounted"?Y:{...Y,exhibits:"mounted"}),[]),F=G.useMemo(()=>()=>y(Y=>Y.village==="mounted"?Y:{...Y,village:"mounted"}),[]),P=G.useMemo(()=>()=>y(Y=>Y.hills==="failed"?Y:{...Y,hills:"failed"}),[]),s=G.useMemo(()=>()=>y(Y=>Y.exhibits==="failed"?Y:{...Y,exhibits:"failed"}),[]),k=G.useMemo(()=>()=>y(Y=>Y.village==="failed"?Y:{...Y,village:"failed"}),[]);G.useEffect(()=>{if(M)return;if(j.hills!=="loading"||j.exhibits!=="loading"){f(!0);return}const Y=setTimeout(()=>f(!0),2200);return()=>clearTimeout(Y)},[M,j.hills,j.exhibits]);const N=j.hills==="failed"||j.exhibits==="failed",O=j.hills==="mounted"&&j.exhibits==="mounted"&&j.village!=="loading";G.useImperativeHandle(r,()=>({playEntrance:()=>x.current&&x.current.playEntrance(),flyTo:Y=>x.current&&x.current.flyTo(Y),setCruise:Y=>x.current&&x.current.setCruise(Y),setOverview:Y=>x.current&&x.current.setOverview(Y)}));const V=ma(e,S);return o.jsxs(ks,{dpr:V,frameloop:c?"never":"always",shadows:!1,gl:{antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.9,far:980,position:De.vista.pos},onCreated:({gl:Y,scene:ee})=>{Y.toneMapping=Ps,Y.toneMappingExposure=.96,Y.outputColorSpace=je,ee.background=new Q("#c8d4d8"),ee.fog=new js("#9fb2ba",95e-5)},children:[o.jsx(Cs,{bounds:()=>[32,54],onChange:({factor:Y})=>{w(.82+Y*.18)},onDecline:()=>{if(i.current||e==="low")return;i.current=!0,h&&h(e==="high"?"medium":"low")}}),o.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:Y=>Y.layers.enable(1)}),o.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:Y=>Y.layers.enable(1)}),o.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:Y=>Y.layers.enable(1)}),o.jsx(ua,{ctrlRef:x,scrollEntered:a,onWaypointChange:v,onCruiseChange:C,onOverviewChange:u,onReady:p}),o.jsx(ca,{quality:e}),o.jsx(da,{}),o.jsx(vo,{name:"TaihuHills",onFail:P,children:o.jsxs(G.Suspense,{fallback:null,children:[o.jsx(Xs,{quality:e}),o.jsx(xo,{onMounted:A})]})}),o.jsx(vo,{name:"SevenExhibits",onFail:s,children:o.jsxs(G.Suspense,{fallback:null,children:[o.jsx(ia,{bridgeFanFlipped:l,onHoverArtifact:b,onClickArtifact:d}),o.jsx(xo,{onMounted:_})]})}),M&&o.jsx(vo,{name:"SuzhouVillage",onFail:k,children:o.jsxs(G.Suspense,{fallback:null,children:[o.jsx(sa,{quality:e}),o.jsx(xo,{onMounted:F})]})}),o.jsx(fa,{partStatus:j,allMounted:O,coreFailed:N,onLoadProgress:m,onReady:p,onLoadIssue:g})]})}),va=zo.memo(ha);export{va as default};
