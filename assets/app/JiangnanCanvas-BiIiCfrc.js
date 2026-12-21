import{F as rs,I as is,a as ls,C as Q,S as ot,V as ro,M as wo,b as he,B as cs,D as Ge,d as Pe,e as Ee,f as Bo,g as jt,u as to,h as Gt,r as G,E as us,i as Ae,k as To,L as $t,N as Do,P as ds,l as fs,m as ke,n as oo,o as Tt,j as s,p as _t,q as tt,O as gt,s as nt,t as we,v as De,T as Ho,w as ms,x as bo,y as Te,z as at,A as ps,G as hs,H as qt,J as gs,K as Nt,Q as xo,U as Yo,W as Lo,X as vs,Y as Wo,Z as xs,$ as Io,R as Mo,a0 as ys,a1 as ws,a2 as bs,a3 as Ms,a4 as zs,a5 as Ss,a6 as ks,a7 as Cs,a8 as Ps,a9 as js,aa as Ts}from"./vendor-three-BlaTOkz6.js";import{A as Ft}from"./index-BqT3aF13.js";let Ro=!1;function Ws({maxConcurrent:t=6,maxRetries:e=1/0}={}){if(Ro||typeof window>"u")return;Ro=!0;let c=0;const a=[],l=()=>{for(;c<t&&a.length>0;){const u=a.shift();c+=1,u(()=>{c=Math.max(0,c-1),l()})}},g=u=>{a.push(u),l()},p=u=>typeof u=="string"&&u.length>0&&!u.startsWith("data:")&&!u.startsWith("blob:"),v=(u,b)=>{if(b<=0)return u;const f=u.includes("?")?"&":"?";return`${u}${f}_r=${b}`},x=(u,b)=>{const f=Math.min(4500,800*b)+Math.round(Math.random()*350);if(typeof navigator<"u"&&navigator.onLine===!1){const m=()=>{window.removeEventListener("online",m),setTimeout(u,300)};window.addEventListener("online",m);return}setTimeout(u,f)},C=u=>{if(!u||!u.prototype||!u.prototype.load)return;const b=u.prototype.load;u.prototype.load=function(m,i,y,r){if(!p(m))return b.call(this,m,i,y,r);const z=this;let h=0;const T=()=>{g(w=>{let d=!1;const S=(_,R)=>{d||(d=!0,w(),typeof _=="function"&&_(R))},H=v(m,h);try{b.call(z,H,_=>S(i,_),y,_=>{d||(d=!0,w(),h<e?(h+=1,x(T,h)):typeof r=="function"&&r(_))})}catch(_){d||(d=!0,w(),h<e?(h+=1,x(T,h)):typeof r=="function"&&r(_))}})};T()}};C(rs),C(is),C(ls)}const J=.92,Rs=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],Fs=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Eo(t,e){if(e>=t[0][0])return t[0][1];const c=t.length-1;if(e<=t[c][0])return t[c][1];for(let a=0;a<c;a++){const l=t[a][0],g=t[a+1][0];if(e<=l&&e>=g){const p=(l-e)/(l-g),v=p<.14?.5*(p/.14)*(p/.14)*.28:p>.86?1-.5*((1-p)/.14)*((1-p)/.14)*.28:p;return t[a][1]+(t[a+1][1]-t[a][1])*v}}return t[c][1]}function Bt(t){return Eo(Rs,t)}function Dt(t){return Eo(Fs,t)}function ce(t){return .5*(Bt(t)+Dt(t))}function Ce(t){return .5*(Dt(t)-Bt(t))}function Qt(t){const c=ce(t-.6)-ce(t+.6);return Math.atan2(c,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function qe(t,e){const c=Math.max(0,e),a=Math.min(1,c/10),l=a*a*(3-2*a),g=Math.sin(c*t.curveFreq+t.phase)-Math.sin(t.phase),p=Math.sin(c*t.curveFreq2+t.phase2)-Math.sin(t.phase2),v=Math.max(0,(c-18)/88),x=(t.outerSweep||0)*v*v;return t.z+l*(c*t.drift+t.curveAmp*g+t.curveAmp2*p+x)}function ht(t,e){const c=Math.max(0,e);if(c>=t.length)return 0;const a=1-.24*Math.min(1,c/(t.length*.72)),l=Math.sin(c*.11+t.phase*1.3)*t.widthWave,g=Math.max(.76,t.halfW*a+l),p=34;if(c>t.length-p){const v=Math.max(0,(t.length-c)/p),x=v*v*(3-2*v);return g*x}return g}const et=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function zt(t,e){const c=Re[t.parentIdx],a=qe(c,t.startD),l=Math.max(0,e-t.startD),g=l*l/(l+10),p=Math.sin(l*t.freq1+t.phase)-Math.sin(t.phase),v=Math.sin(l*t.freq2+t.phase2)-Math.sin(t.phase2),x=l/78,C=(t.outerSweep||0)*x*x;return a+t.dirZ*(g*t.forkSlope)+t.bendAmp*p+t.bendAmp2*v+C}function St(t,e){if(e>=t.endD)return 0;const c=Math.max(0,e-t.startD),a=1-.22*Math.min(1,c/((t.endD-t.startD)*.72)),l=Math.max(.62,t.halfW*a+Math.sin(c*.14+t.phase)*.1),g=28;if(e>t.endD-g){const p=Math.max(0,(t.endD-e)/g),v=p*p*(3-2*p);return l*v}return l}function io(t,e){const c=Re[t.parentIdx],a=ce(c.z),l=Ce(c.z),g=zt(t,e);return{x:a+c.side*(l+e),z:g,hw:St(t,e),side:c.side,d:e}}function ct(t,e,c,a=0){const l=Re[t],g=ce(l.z),p=Ce(l.z),v=(e-g)*l.side-p;if(v>=-.8&&v<=l.length+a){const x=qe(l,Math.max(0,v)),C=ht(l,Math.max(0,v));if(C>.08&&Math.abs(c-x)<=C+a)return!0}return!1}function ut(t,e,c,a=0){const l=et[t],g=Re[l.parentIdx],p=ce(g.z),v=Ce(g.z),x=(e-p)*g.side-v;if(x>=l.startD-1&&x<=l.endD+a){const C=Math.max(l.startD,x),u=zt(l,C),b=St(l,C);if(b>.08&&Math.abs(c-u)<=b+a)return!0}return!1}function pt(t,e,c=0){for(let a=0;a<Re.length;a++)if(ct(a,t,e,c))return!0;for(let a=0;a<et.length;a++)if(ut(a,t,e,c))return!0;return!1}function Ze(t,e){const c=Bt(e),a=Dt(e);if(t>=c&&t<=a)return-1.65;const l=t>a?t-a:c-t;if(l<=72)return J;const g=Math.min(1,(l-72)/18),p=g*g*(3-2*g),v=J*(1-p)+.52*p;if(l<=190)return v;const x=Math.min(1,(l-190)/85);return v+x*x*2.8}function le(t,e,c=5.4){const a=ce(t),l=Ce(t),g=a+e*(l+c),p=Qt(t),v=(e>0?-Math.PI*.5:Math.PI*.5)-p*.75,x=Ze(g,t);return{x:g,y:x,z:t,rotY:v,side:e}}function lo(t,e=5,c=5.2){const a=ce(t.z+c),l=Ce(t.z+c);return[a-t.side*Math.min(l-1.8,3.6),e,t.z+c]}function As(){const e={...le(48,1,4.15),rotY:-.22},c=le(43.5,-1,2.55),a=le(26.5,1,2.45),l=le(1.5,-1,2.15),g=15,p={x:ce(g),y:0,z:g,rotY:-Qt(g),side:0},v=-14.5,x={x:ce(v),y:.92,z:v,rotY:-Qt(v),side:0},C=-43,u={x:ce(C),y:1.05,z:C,rotY:0,side:0};return{vista:{pos:[ce(60.5)+.3,5.8,60.5],target:[ce(15)-.6,3.8,-6],anchor:[ce(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[e.x-1.35,3.35,e.z+8.4],target:[e.x+.45,3.1,e.z+.4],anchor:[e.x,e.y,e.z],placement:e},codeVideo:{pos:lo(c,4.2,5.2),target:[c.x,3.4,c.z],anchor:[c.x,c.y,c.z],placement:c},expoVideo:{pos:lo(a,4.3,6.2),target:[a.x,3.85,a.z],anchor:[a.x,a.y,a.z],placement:a},poster:{pos:lo(l,4.9,8.2),target:[l.x,4.8,l.z],anchor:[l.x,l.y,l.z],placement:l},brochure:{pos:[p.x+.3,6.4,p.z+13.8],target:[p.x,5.6,p.z],anchor:[p.x,p.y,p.z],placement:p},linkedin:{pos:[x.x+.3,4.4,x.z+13],target:[x.x,3.7,x.z],anchor:[x.x,x.y,x.z],placement:x},web:{pos:[u.x-1.2,4.9,u.z+19.6],target:[u.x+.4,4.1,u.z-1.6],anchor:[u.x,u.y,u.z],placement:u}}}const Be=As(),bt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],zo=.0024,He={skyZenith:new Q("#798f99"),skyMid:new Q("#94a8b1"),skyHorizon:new Q("#b3c3ca"),fogColor:new Q("#9fb2ba"),mistColor:new Q("#b4c4cb"),waterDeep:new Q("#142523"),waterMid:new Q("#223835"),waterSkyTint:new Q("#b6cad3")},it=`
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
`;let co=null;function No(){if(co)return co;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),c=e.createRadialGradient(32,32,2,32,32,31);c.addColorStop(0,"rgba(255, 224, 158, 0.95)"),c.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),c.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),c.addColorStop(1,"rgba(220, 96, 24, 0.0)"),e.fillStyle=c,e.fillRect(0,0,64,64);const a=new jt(t);return a.colorSpace=Pe,a.needsUpdate=!0,co=a,a}function so(t,{fogStart:e=20,fogEnd:c=305,waterDamp:a=.28,brightness:l=1.06,colorTint:g="#ffffff",plasterLift:p=1,bluestoneMap:v=null,floorBlendMaxY:x=-1,cacheKey:C="hy-ink-pbr-rain-v1"}={}){const u=t.clone();u.side=Ge,u.fog=!1,u.metalnessMap=null,u.metalness=0,u.roughness=.88,u.envMapIntensity=1.65,u.map&&(u.map.colorSpace=Pe,u.map.anisotropy=4,u.map.needsUpdate=!0),u.normalMap&&(u.normalScale=new Ee(.88,.88));const b=!!(v&&x>0);return u.customProgramCacheKey=()=>b?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",u.onBeforeCompile=f=>{f.uniforms.uHyFogColor={value:He.fogColor},f.uniforms.uHyFogStart={value:e},f.uniforms.uHyFogEnd={value:c},f.uniforms.uHyWaterDamp={value:a},f.uniforms.uHyBrightness={value:l},f.uniforms.uHyColorTint={value:new Q(g)},f.uniforms.uHyPlasterLift={value:p},f.uniforms.uHyFloorStoneMap={value:v||u.map},f.uniforms.uHyFloorMaxY={value:b?x:-99},f.uniforms.uHyStoneTint={value:new Q("#737a78")},f.vertexShader=f.vertexShader.replace("#include <common>",`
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
        `),f.fragmentShader=f.fragmentShader.replace("#include <common>",`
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
        ${it}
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
        `)},u.needsUpdate=!0,u}function Gs(t=null){return new ot({side:cs,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:t},uHasSkyMap:{value:t?1:0},uZenith:{value:He.skyZenith},uHorizon:{value:He.skyHorizon},uFogColor:{value:He.fogColor}},vertexShader:`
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
    `})}function Qe({map:t=null,baseColor:e="#ffffff",uvScale:c=1,wetnessStrength:a=.36,mossTint:l="#3d4c41",aoStrength:g=.85,aoFloor:p=.48,fogStart:v=20,fogEnd:x=305,fogDensityMul:C=1,fogMax:u=1,isInstanced:b=!1,worldTriplanar:f=!1,side:m=Bo}){const i={};return b&&(i.USE_INSTANCE_SEED=""),f&&(i.USE_WORLD_TRIPLANAR=""),new ot({side:m,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uBaseColor:{value:new Q(e)},uUvScale:{value:c},uWetness:{value:a},uMossTint:{value:new Q(l)},uAoStrength:{value:g},uAoFloor:{value:p},uFogColor:{value:He.fogColor},uFogStart:{value:v},uFogEnd:{value:x},uFogDensityMul:{value:C},uFogMax:{value:u}},defines:i,vertexShader:`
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
      ${it}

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
    `})}function Mt({map:t,tint:e="#5b6e56",swayAmp:c=.15,fogStart:a=20,fogEnd:l=280}){return new ot({side:Ge,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:t},uTime:{value:0},uTint:{value:new Q(e)},uSwayAmp:{value:c},uFogColor:{value:He.fogColor},uFogStart:{value:a},uFogEnd:{value:l}},vertexShader:`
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

      ${it}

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
    `})}function uo({vegColor:t="#33423d",rockColor:e="#485654",crestColor:c="#5c6a6a",rockStrength:a=.48,footMinY:l=1.5,footMaxY:g=10.5,waistMinY:p=7,waistMaxY:v=18.5,wispOpacity:x=.32,wispSpeed:C=.007,layerFade:u=.08,brushScale:b=.042}){return new ot({uniforms:{uTime:{value:0},uVegColor:{value:new Q(t)},uRockColor:{value:new Q(e)},uCrestColor:{value:new Q(c)},uRockStrength:{value:a},uFogColor:{value:He.fogColor},uCloudColor:{value:He.mistColor},uFogDensity:{value:zo},uFootMinY:{value:l},uFootMaxY:{value:g},uWaistMinY:{value:p},uWaistMaxY:{value:v},uWispOpacity:{value:x},uWispSpeed:{value:C},uLayerFade:{value:u},uBrushScale:{value:b}},vertexShader:`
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
      ${it}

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
    `})}function mt(t,{side:e=Bo,softenAmount:c=.72,fogBoost:a=1.15,shade:l=.62,desat:g=.36,paperTint:p="#d8ceb8",opacity:v=1,circularMask:x=!1}={}){return new ot({side:e,transparent:v<.99||x,depthWrite:v>=.99&&!x,uniforms:{uMap:{value:t},uFogColor:{value:He.fogColor},uFogDensity:{value:zo},uSoftenAmount:{value:c},uFogBoost:{value:a},uShade:{value:l},uDesat:{value:g},uPaperTint:{value:new Q(p)},uHover:{value:0},uOpacity:{value:v},uCircular:{value:x?1:0}},vertexShader:`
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
      ${it}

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
    `})}function fo(t,{phase:e=0,swayAmp:c=.14,softenAmount:a=.5,fogBoost:l=1.05,shade:g=.72,desat:p=.24,paperTint:v="#ded6c3"}={}){return new ot({side:Ge,uniforms:{uMap:{value:t},uTime:{value:0},uPhase:{value:e},uSwayAmp:{value:c},uFogColor:{value:He.fogColor},uFogDensity:{value:zo},uSoftenAmount:{value:a},uFogBoost:{value:l},uShade:{value:g},uDesat:{value:p},uPaperTint:{value:new Q(v)},uHover:{value:0}},vertexShader:`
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

      ${it}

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
    `})}function Ut(t=.46,e=.008,c=!0){return new ot({transparent:!0,depthWrite:!1,side:Ge,uniforms:{uTime:{value:0},uColor:{value:He.mistColor},uOpacity:{value:t},uSpeed:{value:e},uPeriodic:{value:c?1:0}},vertexShader:`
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
    `})}function _s(t=null){return new ot({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new wo},uNormalMap:{value:t},uHasNormalMap:{value:t?1:0},uBoatPos:{value:[new ro(0,999,0,-1),new ro(0,999,0,-1),new ro(0,999,0,-1)]},uDeepColor:{value:He.waterDeep},uMidColor:{value:He.waterMid},uSkyColor:{value:He.waterSkyTint},uFogColor:{value:He.fogColor}},vertexShader:`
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
      ${it}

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
    `})}function Bs(){return new ot({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCamPos:{value:new he},uColor:{value:new Q("#e6ecee")}},vertexShader:`
      uniform float uTime;
      uniform vec3 uCamPos;
      attribute vec3 aOffset;
      attribute float aSpeed;
      varying float vAlpha;
      varying float vTaper;

      void main() {
        vec3 box = vec3(64.0, 26.0, 64.0);
        vec3 p = aOffset;
        // Gentle, meditative slow Suzhou drizzle with soft breeze slant
        p.y -= uTime * aSpeed;
        p.x -= uTime * 0.72;

        vec3 rel = mod(p - uCamPos + box * 0.5, box) - box * 0.5;
        vec3 worldCenter = uCamPos + rel;

        // Billboard horizontally toward camera while keeping delicate diagonal rain slant
        vec3 toCam = normalize(vec3(uCamPos.x - worldCenter.x, 0.0, uCamPos.z - worldCenter.z) + vec3(0.0001));
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
        vec3 slantUp = normalize(vec3(0.14, 1.0, 0.0));
        vec3 wp = worldCenter + right * position.x + slantUp * position.y;

        float dist = length(rel.xz);
        float nearFade = smoothstep(3.0, 7.5, dist);
        float farFade = 1.0 - smoothstep(18.0, 31.0, dist);
        float groundFade = smoothstep(0.4, 2.6, worldCenter.y);
        vAlpha = nearFade * farFade * groundFade * 0.14;
        vTaper = 1.0 - abs(position.y) / 0.72;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vTaper;
      void main() {
        float a = vAlpha * smoothstep(0.0, 0.85, vTaper);
        if (a < 0.006) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `})}function Fo(t){const l=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],g=l.length-1,p=[],v=[],x=[],C=[],u=[];for(let m=0;m<=268;m++){const y=230+-590*(m/268),r=ce(y),z=Ce(y);for(let h=0;h<=g;h++){const T=l[h],w=r+t*(z+T);let d;h===0?d=-1.65:h===1?d=-1.25:d=Ze(w,y),p.push(w,d,y);const S=h<=1?(d-J)/2.5:T/2.5,H=y/2.5;v.push(S,H),x.push(Math.max(0,T)),C.push(1)}}const b=g+1;for(let m=0;m<268;m++)for(let i=0;i<g;i++){const y=m*b+i,r=y+1,z=y+b,h=z+1;if(i>=2&&l[i]<=136){const T=.25*(p[y*3]+p[r*3]+p[z*3]+p[h*3]),w=.25*(p[y*3+2]+p[r*3+2]+p[z*3+2]+p[h*3+2]);if(pt(T,w,.65)||pt(p[y*3],p[y*3+2],.15)||pt(p[r*3],p[r*3+2],.15)||pt(p[z*3],p[z*3+2],.15)||pt(p[h*3],p[h*3+2],.15))continue}t>0?u.push(y,r,z,r,h,z):u.push(y,z,r,r,z,h)}const f=new nt;return f.setAttribute("position",new we(p,3)),f.setAttribute("uv",new we(v,2)),f.setAttribute("aBankDist",new we(x,1)),f.setAttribute("aCreekEdge",new we(C,1)),f.setIndex(u),f.computeVertexNormals(),f}function Ao(t){const l=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],g=l.length,p=[],v=[],x=[];for(let u=0;u<=96;u++){const f=51+-83*(u/96),m=ce(f),i=Ce(f);for(let y=0;y<g;y++){const[r,z]=l[y],h=m+t*(i+r);p.push(h,z,f),v.push(y/(g-1),f/2.2)}}for(let u=0;u<96;u++){const b=51+-83*((u+.5)/96);let f=!1;for(let m=0;m<Re.length;m++){const i=Re[m];if(i.side===t&&Math.abs(b-i.z)<i.halfW+.35){f=!0;break}}if(!f)for(let m=0;m<g-1;m++){const i=u*g+m,y=i+1,r=i+g,z=r+1;t>0?x.push(i,y,r,y,z,r):x.push(i,r,y,y,r,z)}}const C=new nt;return C.setAttribute("position",new we(p,3)),C.setAttribute("uv",new we(v,2)),C.setIndex(x),C.computeVertexNormals(),C}function Ot(t,e,c){const a=Math.sin(t*127.1+e*311.7+c*74.7)*43758.5453;return a-Math.floor(a)}function eo(t,e,c){const a=Math.floor(t),l=Math.floor(e),g=t-a,p=e-l,v=g*g*(3-2*g),x=p*p*(3-2*p),C=Ot(a,l,c),u=Ot(a+1,l,c),b=Ot(a,l+1,c),f=Ot(a+1,l+1,c);return C+(u-C)*v+(b-C)*x+(C-u-b+f)*v*x}function Go(t,e,c,a=4){let l=0,g=.5,p=1;for(let v=0;v<a;v++)l+=g*eo(t*p,e*p,c+v*19.3),p*=2.04,g*=.5;return l}function mo(t,e,c,a=3){let l=0,g=.5,p=1;for(let v=0;v<a;v++){const x=eo(t*p,e*p,c+v*23.7);l+=g*(1-Math.abs(x*2-1)),p*=2.06,g*=.5}return l}function Ds(){const t=[],e=[],c=[],a=[],l=[];let g=0;const p=(m,i,y=0)=>m>Bt(i)-y&&m<Dt(i)+y,v=(m,i,y,r,z=0,h=0,T=1,w=1)=>{const d=i[0]-m[0],S=i[2]-m[2],H=y[0]-m[0],_=y[2]-m[2],R=S*H-d*_,P=R>=0?[m,i,y,r]:[m,r,y,i],o=R>=0?[z,h,T,w]:[z,w,T,h];for(let k=0;k<4;k++){const N=P[k][0],U=P[k][1],Z=P[k][2],D=ce(Z),ee=Ce(Z),te=Math.max(0,Math.abs(N-D)-ee);t.push(N,U,Z),e.push(te/2.5,Z/2.5),c.push(te),a.push(o[k])}l.push(g,g+1,g+2,g,g+2,g+3),g+=4},x=(m,i,y)=>{const r=Math.max(0,Math.min(1,(y-m)/(i-m)));return r*r*(3-2*r)},C=4.15,u=78;for(let m=0;m<Re.length;m++){const i=Re[m],y=ce(i.z),r=Ce(i.z);for(const z of[-1,1])for(let h=0;h<u;h++){const T=h/u*(i.length+2.5),w=(h+1)/u*(i.length+2.5),d=y+i.side*(r+T),S=y+i.side*(r+w),H=ht(i,T),_=ht(i,w),R=qe(i,T)+z*(H>.08?H+.04:-.06),P=qe(i,w)+z*(_>.08?_+.04:-.06),o=R+z*C,k=P+z*C,N=.5*(d+S),U=.5*(R+P),Z=.5*(U+.5*(o+k));let D=p(N,U,.05);if(!D){for(let ie=0;ie<et.length;ie++)if(ut(ie,d,R,.38)||ut(ie,S,P,.38)||ut(ie,N,U,.38)||ut(ie,N,Z,.05)){D=!0;break}}if(D)continue;const ee=x(42,58,T)*(H>.08?x(.08,.45,H):0),te=x(42,58,w)*(_>.08?x(.08,.45,_):0),oe=Ze(d,R)+.008,je=Ze(S,P)+.008,re=oe*(1-ee)+.07*ee,be=je*(1-te)+.07*te,ze=Ze(S,k)+.008,Me=Ze(d,o)+.008;if(v([d,re,R],[S,be,P],[S,ze,k],[d,Me,o],0,0,1,1),T>42&&H>.14&&_>.14){const ie=R-z*Math.min(.45,H*.42),Fe=P-z*Math.min(.45,_*.42);v([d,-.22,ie],[S,-.22,Fe],[S,be,P],[d,re,R],0,0,0,0)}}}const b=58;for(let m=0;m<et.length;m++){const i=et[m],y=Re[i.parentIdx],r=ce(y.z),z=Ce(y.z);for(const h of[-1,1])for(let T=0;T<b;T++){const w=i.startD+T/b*(i.endD+2.5-i.startD),d=i.startD+(T+1)/b*(i.endD+2.5-i.startD),S=r+y.side*(z+w),H=r+y.side*(z+d),_=St(i,w),R=St(i,d),P=zt(i,w)+h*(_>.08?_+.04:-.06),o=zt(i,d)+h*(R>.08?R+.04:-.06),k=P+h*C,N=o+h*C,U=.5*(S+H),Z=.5*(P+o),D=.5*(Z+.5*(k+N));let ee=p(U,Z,.05);if(!ee){for(let Fe=0;Fe<Re.length;Fe++)if(ct(Fe,S,P,.38)||ct(Fe,H,o,.38)||ct(Fe,U,Z,.38)||ct(Fe,U,D,.05)){ee=!0;break}}if(ee)continue;const te=x(42,58,w)*(_>.08?x(.08,.42,_):0),oe=x(42,58,d)*(R>.08?x(.08,.42,R):0),je=Ze(S,P)+.008,re=Ze(H,o)+.008,be=je*(1-te)+.07*te,ze=re*(1-oe)+.07*oe,Me=Ze(H,N)+.008,ie=Ze(S,k)+.008;if(v([S,be,P],[H,ze,o],[H,Me,N],[S,ie,k],0,0,1,1),w>42&&_>.14&&R>.14){const Fe=P-h*Math.min(.4,_*.42),Ne=o-h*Math.min(.4,R*.42);v([S,-.22,Fe],[H,-.22,Ne],[H,ze,o],[S,be,P],0,0,0,0)}}}const f=new nt;return f.setAttribute("position",new we(t,3)),f.setAttribute("uv",new we(e,2)),f.setAttribute("aBankDist",new we(c,1)),f.setAttribute("aCreekEdge",new we(a,1)),f.setIndex(l),f.computeVertexNormals(),f}function Hs(){const t=[],e=[],c=[];let a=0;const l=(y,r,z,h,T=0)=>{let w=[y,r,z,h];if(T!==0){const d=r[0]-y[0],S=r[1]-y[1],H=z[0]-y[0],_=z[1]-y[1];(d*_-S*H)*T<0&&(w=[y,h,z,r])}for(let d=0;d<4;d++)t.push(w[d][0],w[d][1],w[d][2]),e.push((w[d][0]+w[d][2])*.36,w[d][1]*.45);c.push(a,a+1,a+2,a,a+2,a+3),a+=4},g=(y,r,z,h)=>{const T=r[0]-y[0],w=r[2]-y[2],d=z[0]-y[0],S=z[2]-y[2],_=w*d-T*S>=0?[y,r,z,h]:[y,h,z,r];for(let R=0;R<4;R++)t.push(_[R][0],_[R][1],_[R][2]),e.push(_[R][0]*.42,_[R][2]*.42);c.push(a,a+1,a+2,a,a+2,a+3),a+=4},p=(y,r,z,h,T,w)=>{g([y,h,T],[y,h,w],[r,h,w],[r,h,T]),l([y,z,w],[r,z,w],[r,h,w],[y,h,w]),l([r,z,T],[y,z,T],[y,h,T],[r,h,T]),l([r,z,w],[r,z,T],[r,h,T],[r,h,w]),l([y,z,T],[y,z,w],[y,h,w],[y,h,T])},v=36,x=.28,C=44,u=-1.25,b=.945;for(let y=0;y<Re.length;y++){const r=Re[y],z=ce(r.z),h=Ce(r.z),T=Math.min(r.length,C);for(const k of[-1,1])for(let N=0;N<v;N++){const U=N/v*T,Z=(N+1)/v*T,D=z+r.side*(h+U),ee=z+r.side*(h+Z),te=qe(r,U)+k*ht(r,U),oe=qe(r,Z)+k*ht(r,Z),je=te+k*x,re=oe+k*x,be=.5*(D+ee),ze=.5*(te+oe);let Me=!1;for(let ie=0;ie<et.length;ie++)if(ut(ie,D,te,.32)||ut(ie,ee,oe,.32)||ut(ie,be,ze,.32)){Me=!0;break}Me||(l([D,u,te],[ee,u,oe],[ee,b,oe],[D,b,te],-k),g([D,b,te],[ee,b,oe],[ee,b,re],[D,b,je]))}const w=z+r.side*(h+.35),d=z+r.side*(h+2.85),S=Math.min(w,d),H=Math.max(w,d),_=ht(r,1.5)+1.25,R=qe(r,1.5),P=12,o=.96;for(let k=0;k<P;k++){const N=k/P,U=(k+1)/P,Z=R-_+N*_*2,D=R-_+U*_*2,ee=.5*(N+U),te=Math.sin(ee*Math.PI),oe=J+.04+te*o,je=.28+(1-te)*.22;p(S,H,oe-je,oe,Z,D),p(S,S+.22,oe,oe+.54,Z,D),p(H-.22,H,oe,oe+.54,Z,D)}}const f=24,m=.24;for(let y=0;y<et.length;y++){const r=et[y],z=Re[r.parentIdx],h=ce(z.z),T=Ce(z.z),w=Math.min(r.endD,C);if(!(w<=r.startD+1))for(const d of[-1,1])for(let S=0;S<f;S++){const H=r.startD+S/f*(w-r.startD),_=r.startD+(S+1)/f*(w-r.startD),R=h+z.side*(T+H),P=h+z.side*(T+_),o=zt(r,H)+d*St(r,H),k=zt(r,_)+d*St(r,_),N=o+d*m,U=k+d*m,Z=.5*(R+P),D=.5*(o+k);let ee=!1;for(let te=0;te<Re.length;te++)if(ct(te,R,o,.32)||ct(te,P,k,.32)||ct(te,Z,D,.32)){ee=!0;break}ee||(l([R,u,o],[P,u,k],[P,b-.015,k],[R,b-.015,o],-d),g([R,b-.015,o],[P,b-.015,k],[P,b-.015,U],[R,b-.015,N]))}}const i=new nt;return i.setAttribute("position",new we(t,3)),i.setAttribute("uv",new we(e,2)),i.setIndex(c),i.computeVertexNormals(),i}function Ys(){return new ot({uniforms:{uTime:{value:0},uFogColor:{value:new Q(He.mist)}},vertexShader:`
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

      ${it}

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
    `,depthWrite:!0,transparent:!1})}function po({radius:t=210,radialDepth:e=46,segsTheta:c=104,segsR:a=8,baseY:l=-2.2,centerZ:g=-35,frontPeakH:p=36,sidePeakH:v=22,backPeakH:x=24,peaks:C=[],noiseAmp:u=5.2,ridgeAmp:b=3.8,seed:f=11}){const m=[],i=[],y=[],r=new Float32Array(c+1);for(let R=0;R<=c;R++){const P=R===c?0:R/c*Math.PI*2,o=Math.cos(P),k=Math.sin(P),N=Math.pow(Math.max(0,o),1.6),U=Math.pow(Math.max(0,-o),1.4),Z=Math.pow(Math.abs(k),1.4);let D=v*Z+p*.44*N+x*.72*U+5.5;for(let re=0;re<C.length;re++){const be=C[re];let ze=P-be.ang;for(;ze>Math.PI;)ze-=Math.PI*2;for(;ze<-Math.PI;)ze+=Math.PI*2;const Me=ze<0?1:be.skew||.86,ie=ze*Me/be.w;D+=be.h*Math.exp(-ie*ie*.5)}const ee=Math.sin(P*3+f*1.1)*(u*.42)+Math.cos(P*5-f*.7)*(u*.3)+Math.sin(P*7+f*2.3)*(u*.18),te=(Go(o*3.2+f*.3,k*3.2-f*.2,f,4)-.5)*(u*1.45),oe=(mo(o*6.2+1.2,k*6.2-.9,f+31,3)-.45)*(b*1.25),je=(mo(o*14-.8,k*14+1.4,f+73,2)-.48)*(b*.42);r[R]=Math.max(3.5,D+ee+te+oe+je)}for(let R=0;R<=a;R++){const P=R/a,o=(P-.5)*e,k=Math.pow(Math.sin(P*Math.PI),.76);for(let N=0;N<=c;N++){const U=N===c?0:N/c*Math.PI*2,Z=Math.cos(U),D=Math.sin(U),ee=Math.sin(U*4+f)*(e*.22)+(eo(Z*3.2+f,D*3.2,f)-.5)*(e*.18),te=t+o+ee,oe=te*D,je=g-te*Z,re=r[N],be=(Go(Z*5.2+P*1.4,D*5.2-P*1.1,f+53,3)-.5)*2,ze=(mo(Z*7.5+P*1.8,D*7.5,f+89,2)-.45)*(b*.85),Me=Math.max(0,re*k+(be*1.9+ze)*k),ie=l+Me;m.push(oe,ie,je);const Fe=Math.max(0,Math.min(1,Me/Math.max(4,re))),Ne=Math.max(0,Math.min(1,.5-be*.52)),A=Math.max(.52,Math.min(1,.7+Fe*.26-Math.max(0,-be)*.16));i.push(Fe,Ne,A)}}const z=c+1;for(let R=0;R<a;R++)for(let P=0;P<c;P++){const o=R*z+P,k=o+1,N=o+z,U=N+1;y.push(o,k,N,k,U,N)}const h=new nt;h.setAttribute("position",new we(m,3)),h.setAttribute("color",new we(i,3)),h.setIndex(y),h.computeVertexNormals();const T=[],w=[],d=[],S=Math.max(7.5,p*.28),H=Math.max(8,Math.round(2*Math.PI*t/96));for(let R=0;R<=c;R++){const P=R===c?0:R/c*Math.PI*2,o=Math.cos(P),k=Math.sin(P),N=Math.sin(P*4+f)*(e*.22)+(eo(o*3.2+f,k*3.2,f)-.5)*(e*.18),U=t+N,Z=U*k,D=g-U*o,ee=l+r[R],te=R/c*H;T.push(Z,ee-S*.34,D),w.push(te,0),T.push(Z,ee+S*.66,D),w.push(te,1)}for(let R=0;R<c;R++){const P=R*2,o=P+1,k=P+2,N=P+3;d.push(P,k,o,o,k,N)}const _=new nt;return _.setAttribute("position",new we(T,3)),_.setAttribute("uv",new we(w,2)),_.setIndex(d),_.computeVertexNormals(),{geo:h,canopyGeo:_}}function ho(t,e,c,a=-30,l=72){const g=[],p=[],v=[];for(let C=0;C<=l;C++){const u=C/l,b=u*Math.PI*2,f=Math.sin(b)*t,m=a-Math.cos(b)*t;g.push(f,e,m),p.push(u,0),g.push(f,c,m),p.push(u,1)}for(let C=0;C<l;C++){const u=C*2,b=u+1,f=u+2,m=u+3;v.push(u,f,b,b,f,m)}const x=new nt;return x.setAttribute("position",new we(g,3)),x.setAttribute("uv",new we(p,2)),x.setIndex(v),x}function Ls(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#3b3835",e.fillRect(0,0,512,512);let c=137;const a=()=>(c=c*16807%2147483647,(c-1)/2147483646);for(let C=0;C<180;C++){const u=a()*512,b=a()*512,f=16+a()*44,m=10+a()*28,i=Math.round((a()-.5)*18);e.fillStyle=`rgba(${62+i}, ${56+i}, ${51+i}, 0.26)`,e.fillRect(u,b,f,m)}e.fillStyle="#261c18",e.fillRect(0,0,512,52),e.fillRect(0,446,512,66),e.fillStyle="#342620",e.fillRect(0,52,512,22),e.fillRect(0,424,512,22);const l=4,g=512/l;for(let C=0;C<=l;C++){const u=C*g;e.fillStyle="#251b18",e.fillRect(u-15,0,30,512),e.fillStyle="#3a2a23",e.fillRect(u-7,0,10,512)}e.strokeStyle="rgba(32, 24, 20, 0.84)",e.lineWidth=4;for(let C=0;C<l;C++){const u=C*g+20,b=(C+1)*g-20;e.strokeRect(u,96,b-u,306);for(let f=1;f<3;f++){const m=u+(b-u)*f/3;e.beginPath(),e.moveTo(m,96),e.lineTo(m,402),e.stroke()}for(let f=1;f<4;f++){const m=96+306*f/4;e.beginPath(),e.moveTo(u,m),e.lineTo(b,m),e.stroke()}}const p=e.createLinearGradient(0,0,0,195);p.addColorStop(0,"rgba(14, 13, 12, 0.64)"),p.addColorStop(1,"rgba(14, 13, 12, 0)"),e.fillStyle=p,e.fillRect(0,0,512,195);const v=e.createLinearGradient(0,385,0,512);v.addColorStop(0,"rgba(18, 17, 16, 0)"),v.addColorStop(1,"rgba(16, 15, 14, 0.54)"),e.fillStyle=v,e.fillRect(0,385,512,127);const x=new jt(t);return x.colorSpace=Pe,x.wrapS=Ae,x.wrapT=Ae,x.anisotropy=4,x.needsUpdate=!0,x}function Is(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#162022",e.fillRect(0,0,512,512);const c=28,a=512/c;for(let x=0;x<c;x++){const C=x*a,u=e.createLinearGradient(C,0,C+a,0);u.addColorStop(0,"#0f1517"),u.addColorStop(.32,"#1f2c2f"),u.addColorStop(.56,"#2c3c40"),u.addColorStop(.85,"#162022"),u.addColorStop(1,"#0c1113"),e.fillStyle=u,e.fillRect(C,0,a+.5,512)}const l=14,g=512/l;for(let x=0;x<l;x++){const C=x*g;e.fillStyle="rgba(8, 12, 13, 0.62)",e.fillRect(0,C,512,3.5),e.fillStyle="rgba(96, 122, 126, 0.16)",e.fillRect(0,C+3.5,512,2)}const p=e.createLinearGradient(0,420,0,512);p.addColorStop(0,"rgba(32, 46, 42, 0)"),p.addColorStop(1,"rgba(24, 36, 32, 0.42)"),e.fillStyle=p,e.fillRect(0,420,512,92);const v=new jt(t);return v.colorSpace=Pe,v.wrapS=Ae,v.wrapT=Ae,v.anisotropy=4,v.needsUpdate=!0,v}function Es(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#241814",e.fillRect(0,0,256,256),e.fillStyle="#34231c",e.fillRect(14,14,228,242);const c=e.createLinearGradient(0,36,0,256);c.addColorStop(0,"#070505"),c.addColorStop(.55,"#110c09"),c.addColorStop(1,"#060404"),e.fillStyle=c,e.beginPath(),e.moveTo(32,256),e.lineTo(32,110),e.arc(128,110,96,Math.PI,0,!1),e.lineTo(224,256),e.closePath(),e.fill(),e.strokeStyle="rgba(74, 48, 35, 0.58)",e.lineWidth=3.5;for(let l=68;l<=188;l+=30)e.beginPath(),e.moveTo(l,68),e.lineTo(l,248),e.stroke();for(let l=98;l<=232;l+=34)e.beginPath(),e.moveTo(38,l),e.lineTo(218,l),e.stroke();const a=new jt(t);return a.colorSpace=Pe,a.anisotropy=4,a.needsUpdate=!0,a}function Ns(t,e,c,a=.24){const v=[],x=[],C=[],u=[];for(let m=0;m<3;m++){const i=m/2,y=t+(e-t)*i,r=c*Math.pow(1-i,1.55);for(let z=0;z<8;z++){const h=z/8*Math.PI*2,T=(z+1)/8*Math.PI*2;for(let w=0;w<2;w++){const d=w/2,S=Math.cos(h),H=Math.sin(h),_=Math.cos(T),R=Math.sin(T),P=S+(_-S)*d,o=H+(R-H)*d,k=Math.pow(1-Math.sin(d*Math.PI),1.6),N=a*i*i*k,U=y*(1+.065*i*i*k);v.push(P*U,r+N,o*U),x.push((z+d)*1,i*1);const Z=.78+.22*(1-i);C.push(Z,Z,Z)}}}const b=8*2;for(let m=0;m<2;m++)for(let i=0;i<b;i++){const y=(i+1)%b,r=m*b+i,z=m*b+y,h=(m+1)*b+i,T=(m+1)*b+y;u.push(r,h,z,z,h,T)}const f=new nt;return f.setAttribute("position",new we(v,3)),f.setAttribute("uv",new we(x,2)),f.setAttribute("color",new we(C,3)),f.setIndex(u),f.computeVertexNormals(),f}function Us({position:t=[-62,10.6,-232]}){const e=G.useMemo(()=>{const l=Ls(),g=Is(),p=Es(),v=Qe({map:l,baseColor:"#7c7873",uvScale:1,wetnessStrength:.18,aoStrength:.6,aoFloor:.42,fogStart:120,fogEnd:460,fogDensityMul:.32,fogMax:.28}),x=Qe({map:g,baseColor:"#5c7074",uvScale:1,wetnessStrength:.24,aoStrength:.62,aoFloor:.38,fogStart:120,fogEnd:460,fogDensityMul:.28,fogMax:.24,side:Ge}),C=Qe({map:p,baseColor:"#85766c",uvScale:1,wetnessStrength:.12,aoStrength:.62,aoFloor:.34,fogStart:120,fogEnd:460,fogDensityMul:.24,fogMax:.2}),u=Qe({baseColor:"#382620",wetnessStrength:.16,aoStrength:.56,aoFloor:.42,fogStart:120,fogEnd:460,fogDensityMul:.28,fogMax:.24}),b=Qe({baseColor:"#a8874a",wetnessStrength:.1,aoStrength:.42,aoFloor:.56,fogStart:120,fogEnd:460,fogDensityMul:.26,fogMax:.22}),f=Qe({map:l,baseColor:"#6e655a",uvScale:2,wetnessStrength:.24,aoStrength:.58,aoFloor:.46,fogStart:120,fogEnd:460,fogDensityMul:.42,fogMax:.38});return{body:v,eave:x,door:C,trim:u,spire:b,podium:f,textures:[l,g,p]}},[]);G.useEffect(()=>()=>{e.body.dispose(),e.eave.dispose(),e.door.dispose(),e.trim.dispose(),e.spire.dispose(),e.podium.dispose(),e.textures.forEach(l=>l.dispose())},[e]);const c=(l,g=1)=>{if(!l.attributes.color){const p=new Float32Array(l.attributes.position.count*3).fill(g);l.setAttribute("color",new bo(p,3))}return l},a=G.useMemo(()=>{const l=[],g=c(new De(4,5.2,7.6,8),.9);g.translate(0,-3.6,0),l.push({geo:g,mat:e.podium});const p=c(new De(3.25,3.65,1.05,8),.96);p.translate(0,.52,0),l.push({geo:p,mat:e.podium});let v=1;const x=7;for(let f=0;f<x;f++){const m=f/(x-1),i=2.68*Math.pow(.875,f),y=2.85*Math.pow(.905,f),r=i*(1.72-.04*m),z=.96*Math.pow(.92,f),h=c(new De(i*.96,i,y,8),.96);if(h.translate(0,v+y*.5,0),l.push({geo:h,mat:e.body}),f>0){const d=c(new De(i*1.14,i*1.08,.24,8),.86);d.translate(0,v+.12,0),l.push({geo:d,mat:e.trim})}for(let d=0;d<8;d++){const S=d/8*Math.PI*2+Math.PI/8,H=i*.94,_=i*.4,R=y*.66,P=c(new oo(_,R),.95);P.rotateY(-S+Math.PI/2),P.translate(Math.cos(S)*H,v+R*.48,Math.sin(S)*H),l.push({geo:P,mat:e.door})}const T=c(new De(i*1.18,i*1.02,.28,8),.74);T.translate(0,v+y-.12,0),l.push({geo:T,mat:e.trim});const w=Ns(i*.86,r,z,.36*Math.pow(.92,f));w.translate(0,v+y-.08,0),l.push({geo:w,mat:e.eave}),v+=y+z*.52}const C=c(new De(.48,.9,.58,8),.95);C.translate(0,v+.16,0),l.push({geo:C,mat:e.spire});const u=c(new De(.06,.19,4.6,8),.92);u.translate(0,v+2.55,0),l.push({geo:u,mat:e.spire}),[.95,1.45,1.95,2.45].forEach((f,m)=>{const i=c(new Ho(.32-m*.045,.048,6,12),.94);i.rotateX(Math.PI/2),i.translate(0,v+f,0),l.push({geo:i,mat:e.spire})});const b=c(new ms(.24,10,10),.96);return b.translate(0,v+4.75,0),l.push({geo:b,mat:e.spire}),l},[e]);return G.useEffect(()=>()=>{a.forEach(l=>l.geo.dispose())},[a]),s.jsx("group",{position:t,name:"DistantSuzhouPagoda",children:a.map((l,g)=>s.jsx("mesh",{geometry:l.geo,material:l.mat,castShadow:!1,receiveShadow:!1},g))})}function Os(){const t=[],e=[],c=[],a=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let l=0;for(let p=0;p<a.length;p++){const v=a[p],x=Math.cos(v.ang),C=Math.sin(v.ang),u=-C,b=x,f=v.w*.5,m=v.h*.52,i=v.lean*.38;t.push(v.ox-u*f,0,v.oz-b*f,v.ox+u*f,0,v.oz+b*f,v.ox+x*i-u*f*.65,m,v.oz+C*i-b*f*.65,v.ox+x*i+u*f*.65,m,v.oz+C*i+b*f*.65,v.ox+x*v.lean,v.h,v.oz+C*v.lean),e.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),c.push(l+0,l+1,l+2,l+1,l+3,l+2,l+2,l+3,l+4),l+=5}const g=new nt;return g.setAttribute("position",new we(t,3)),g.setAttribute("color",new we(e,3)),g.setIndex(c),g.computeVertexNormals(),g}function Zs(){return new ot({side:Ge,uniforms:{uTime:{value:0},uRootColor:{value:new Q("#1c261c")},uTipColor:{value:new Q("#3c4d39")},uDryTipColor:{value:new Q("#515c45")},uFogColor:{value:He.fogColor}},vertexShader:`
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

      ${it}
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
    `})}function Vs(t,e){const c=t==="low",a=Os(),l=[];let g=20261221;const p=()=>{g=g+1831565813|0;let m=Math.imul(g^g>>>15,1|g);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},v=c?130:280;for(let m=0;m<v;m++){const i=m%2===0?-1:1,r=p()<.68?48+p()*16.5:64.5+p()*14,z=.75+Math.pow(p(),.85)*24.5;if(r<51.5&&z>2.2&&z<19.5&&p()<.62)continue;const h=ce(r),T=Ce(r),w=h+i*(T+z),d=.85+p()*.95;l.push({x:w,y:J-.02,z:r,rotY:p()*Math.PI*2,sx:d,sy:d*(.85+p()*.55),sz:d,seed:p()})}const x=c?65:150;for(let m=0;m<x;m++){const i=m%2===0?-1:1,y=54-p()*145,r=46+p()*12,z=ce(y),h=Ce(y),T=z+i*(h+r),w=1.05+p()*1.1;l.push({x:T,y:Ze(T,y)-.02,z:y,rotY:p()*Math.PI*2,sx:w,sy:w*(.9+p()*.55),sz:w,seed:p()})}const C=c?120:340;for(let m=0;m<C;m++){const i=m%2===0?-1:1,y=95-p()*255,r=60+Math.pow(p(),.82)*88,z=ce(y),h=Ce(y),T=z+i*(h+r),w=1.65+p()*1.85;l.push({x:T,y:Ze(T,y)-.04,z:y,rotY:p()*Math.PI*2,sx:w*1.25,sy:w*(.75+p()*.55),sz:w*1.25,seed:p()})}const u=new Float32Array(l.length);for(let m=0;m<l.length;m++)u[m]=l[m].seed;a.setAttribute("aSeed",new _t(u,1));const b=new tt(a,e,l.length);b.frustumCulled=!1,b.castShadow=!1,b.receiveShadow=!1;const f=new gt;for(let m=0;m<l.length;m++){const i=l[m];f.position.set(i.x,i.y,i.z),f.rotation.set(0,i.rotY,0),f.scale.set(i.sx,i.sy,i.sz),f.updateMatrix(),b.setMatrixAt(m,f.matrix)}return b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere(),{mesh:b,geo:a}}function Xs({quality:t}){const{gl:e,scene:c}=to(),a=Gt({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});G.useMemo(()=>{a.skyMap.colorSpace=Pe,a.skyMap.mapping=us,a.skyMap.wrapS=Ae,a.skyMap.wrapT=To,a.skyMap.generateMipmaps=!1,a.skyMap.minFilter=$t,a.skyMap.magFilter=$t,a.skyMap.needsUpdate=!0,a.canopyBand.colorSpace=Pe,a.canopyBand.wrapS=Ae,a.canopyBand.wrapT=To,a.canopyBand.needsUpdate=!0,[a.riceMap,a.pondMap].forEach(i=>{i.colorSpace=Pe,i.wrapS=Ae,i.wrapT=Ae,i.anisotropy=4,i.needsUpdate=!0}),a.pondMask.colorSpace=Do,a.pondMask.wrapS=Ae,a.pondMask.wrapT=Ae,a.pondMask.anisotropy=4,a.pondMask.needsUpdate=!0},[a]),G.useEffect(()=>{if(!e||!c||!a.skyMap)return;const i=new ds(e);i.compileEquirectangularShader();const y=i.fromEquirectangular(a.skyMap),r=c.environment;return c.environment=y.texture,c.environmentIntensity=1.18,i.dispose(),()=>{c.environment===y.texture&&(c.environment=r||null),y.dispose()}},[e,c,a.skyMap]);const l=G.useMemo(()=>Gs(a.skyMap),[a.skyMap]);G.useEffect(()=>()=>l.dispose(),[l]);const g=G.useMemo(()=>Zs(),[]),p=G.useMemo(()=>Vs(t,g),[t,g]),v=G.useMemo(()=>({west:Fo(-1),east:Fo(1),curbWest:Ao(-1),curbEast:Ao(1),sideGroundCollar:Ds(),sideQuaysAndBridges:Hs()}),[]),x=G.useMemo(()=>{[a.street,a.cobble,a.grass,a.map,a.normalMap,a.roughnessMap].forEach(y=>{y.wrapS=Ae,y.wrapT=Ae,y.anisotropy=4,y.needsUpdate=!0}),a.street.colorSpace=Pe,a.cobble.colorSpace=Pe,a.grass.colorSpace=Pe,a.map.colorSpace=Pe;const i=new fs({map:a.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:Ge});return i.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",i.onBeforeCompile=y=>{y.uniforms.uRoadFogColor={value:He.fogColor},y.uniforms.uCobbleMap={value:a.cobble},y.uniforms.uGrassMap={value:a.grass},y.uniforms.uRiceMap={value:a.riceMap},y.uniforms.uPondMap={value:a.pondMap},y.uniforms.uPondMask={value:a.pondMask},y.vertexShader=y.vertexShader.replace("#include <common>",`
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
          `),y.fragmentShader=y.fragmentShader.replace("#include <common>",`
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
          ${it}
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
          `)},i.needsUpdate=!0,i},[a]),C=G.useMemo(()=>{const i=new ke({color:"#adb3ad",map:a.map,normalMap:a.normalMap,normalScale:new Ee(1,1),roughnessMap:a.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Ge});return i.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",i.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),y.fragmentShader=y.fragmentShader.replace("#include <common>",`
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
          `)},i.needsUpdate=!0,i},[a]),u=G.useMemo(()=>{const i=po({radius:192,radialDepth:66,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),y=po({radius:266,radialDepth:84,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),r=po({radius:348,radialDepth:98,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),z=uo({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),h=uo({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),T=uo({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:i.geo,canopyGeo:null,mat:z,canopyMat:null,pos:[0,0,0]},{geo:y.geo,canopyGeo:null,mat:h,canopyMat:null,pos:[0,0,0]},{geo:r.geo,canopyGeo:null,mat:T,canopyMat:null,pos:[0,0,0]}]},[a.canopyBand]),b=G.useMemo(()=>Ys(),[]);G.useEffect(()=>()=>{b.dispose(),v.sideGroundCollar.dispose(),v.sideQuaysAndBridges.dispose()},[b,v]);const f=G.useMemo(()=>{const i={geo:ho(128,.5,18,-28,64),mat:Ut(.04,.005,!0)},y={geo:ho(222,1.5,29,-30,72),mat:Ut(.22,.0055,!0)},r={geo:ho(300,3,40,-30,72),mat:Ut(.26,-.0045,!0)},z={geo:new oo(110,22),mat:Ut(.58,.009,!1),pos:[0,9.5,-134]};return[i,y,r,z]},[]);G.useEffect(()=>()=>{f.forEach(i=>{i.geo.dispose(),i.mat.dispose()})},[f]),Tt(i=>{const y=i.clock.elapsedTime;l.uniforms.uTime.value=y,g.uniforms.uTime.value=y,b.uniforms.uTime.value=y;for(let r=0;r<u.length;r++)u[r].mat.uniforms.uTime.value=y;for(let r=0;r<f.length;r++)f[r].mat.uniforms.uTime.value=y});const m=G.useMemo(()=>{const i=u[0]?.geo;if(!i)return[-86,32,-262];const y=i.attributes.position;let r=-1/0,z=[-86,32,-262];for(let h=0;h<y.count;h++){const T=y.getX(h),w=y.getY(h),d=y.getZ(h),S=Math.atan2(T,-(d+30));S>=-.4&&S<=-.26&&w>r&&(r=w,z=[T,w-.6,d])}return z},[u]);return s.jsxs("group",{name:"TaihuHillsAndSky",children:[s.jsx("mesh",{material:l,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:i=>i.layers.enable(1),children:s.jsx("sphereGeometry",{args:[90,32,20]})}),s.jsx("mesh",{geometry:v.west,material:x,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:v.east,material:x,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:v.curbWest,material:C,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:v.curbEast,material:C,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:v.sideGroundCollar,material:x,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:v.sideQuaysAndBridges,material:C,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("primitive",{object:p.mesh}),u.map((i,y)=>s.jsxs("group",{position:i.pos,children:[s.jsx("mesh",{geometry:i.geo,material:i.mat,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),i.canopyGeo&&i.canopyMat&&s.jsx("mesh",{geometry:i.canopyGeo,material:i.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:r=>r.layers.enable(1)})]},y)),f.map((i,y)=>s.jsx("mesh",{geometry:i.geo,material:i.mat,position:i.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},y)),s.jsx(Us,{position:m})]})}const Ie="assets/draco/";function yo(t){let e=null;return t.traverse(c=>{!e&&c.isMesh&&c.geometry&&(e={geometry:c.geometry,material:c.material})}),e}function Js(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let c=Math.imul(e^e>>>15,1|e);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}function Ks(t=1,e=1,c=2,a=!1){const l=[],g=[],p=[];let C=0;for(let b=0;b<c;b++){const f=b/c*Math.PI+(b===1?.14:0),m=Math.cos(f),i=Math.sin(f);for(let r=0;r<=4;r++){const z=r/4,h=z*e;for(let T=0;T<=4;T++){const w=T/4,d=(w-.5)*t,S=Math.sin(w*Math.PI)*.12*t+Math.sin(z*Math.PI)*.06*e,H=d*m-S*i,_=d*i+S*m;l.push(H,h,_),g.push(w,z)}}const y=5;for(let r=0;r<4;r++)for(let z=0;z<4;z++){const h=C+r*y+z,T=h+1,w=h+y,d=w+1;p.push(h,T,w,T,d,w)}C+=5*5}if(a){const f=[{baseY:e*.48,domeH:e*.24,span:t*1.02,rot:0},{baseY:e*.66,domeH:e*.22,span:t*.86,rot:.78}];for(const m of f){const i=Math.cos(m.rot),y=Math.sin(m.rot);for(let z=0;z<=4;z++){const h=z/4;for(let T=0;T<=4;T++){const w=T/4,d=(w-.5)*m.span,S=(h-.5)*m.span,H=d*i-S*y,_=d*y+S*i,R=Math.min(1,Math.hypot(w-.5,h-.5)*1.45),P=m.baseY+Math.cos(R*Math.PI*.5)*m.domeH;l.push(H,P,_),g.push(.08+w*.84,.34+h*.6)}}const r=5;for(let z=0;z<4;z++)for(let h=0;h<4;h++){const T=C+z*r+h,w=T+1,d=T+r,S=d+1;p.push(T,d,w,w,d,S)}C+=5*5}}const u=new nt;return u.setAttribute("position",new we(l,3)),u.setAttribute("uv",new we(g,2)),u.setIndex(p),u}function We(t,e=.52,c=1){const a=t.attributes.position;t.computeBoundingBox();const l=t.boundingBox.min.y,g=Math.max(l+1e-4,t.boundingBox.max.y),p=new Float32Array(a.count*3);for(let v=0;v<a.count;v++){const x=(a.getY(v)-l)/(g-l),C=e+(c-e)*Math.pow(Math.max(0,Math.min(1,x)),.7);p[v*3]=C,p[v*3+1]=C,p[v*3+2]=C}return t.setAttribute("color",new bo(p,3)),t}const _o=[new Q("#e8e6de"),new Q("#dbd8ce"),new Q("#cfd2cc"),new Q("#e2ddd1"),new Q("#c8cbc5"),new Q("#d6d1c6"),new Q("#e4e2da"),new Q("#d1d3cd"),new Q("#cac7bd")];let Zt=null;function qs(){if(Zt)return Zt;const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),c=e.createRadialGradient(64,64,16,64,64,62);c.addColorStop(0,"rgba(28, 34, 32, 0.54)"),c.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),c.addColorStop(1,"rgba(28, 34, 32, 0.0)"),e.fillStyle=c,e.fillRect(0,0,128,128);const a=new jt(t);return a.colorSpace=Pe,Zt=new Io({map:a,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Zt}function Je({gltfScene:t,placements:e,cacheKey:c,waterDamp:a=.24,brightness:l=1.12,sinkOffset:g=.05,addFoundationPlinth:p=!1,addContactShadow:v=!1,plinthMat:x=null,bluestoneMap:C=null,floorBlendMaxY:u=-1,overrideMaterial:b=null}){const f=G.useMemo(()=>{const m=yo(t);if(!m||!e.length)return null;m.geometry.boundingBox||m.geometry.computeBoundingBox(),m.geometry.boundingSphere||m.geometry.computeBoundingSphere();const i=m.geometry.boundingBox,y=i?i.min.y:0,r=i?i.max.x-i.min.x:10,z=i?i.max.y-i.min.y:8,h=i?i.max.z-i.min.z:10,T=m.geometry.boundingSphere?m.geometry.boundingSphere.radius:Math.hypot(r,z,h)*.5,w=so(b||m.material,{fogStart:66,fogEnd:305,waterDamp:a,brightness:l,bluestoneMap:C,floorBlendMaxY:u,cacheKey:c}),d=Array.from({length:12},(o,k)=>({list:[],reflect:k<2}));for(let o=0;o<e.length;o++){const k=e[o],N=(k.side!==void 0?k.side>0:k.x>=0)?1:0,U=k.z>=10?0:k.z>=-50?2:4,Z=k.tier!==void 0&&k.tier>=2?6:0;d[Z+U+N].list.push({p:k,origIdx:o})}const S=[],H=[w],_=v?new oo(1,1):null;_&&(_.rotateX(-Math.PI*.5),H.push(_));const R=p&&x?new at(1,1,1):null;R&&H.push(R);const P=new gt;for(let o=0;o<d.length;o++){const k=d[o];if(!k.list.length)continue;const N=new tt(m.geometry,w,k.list.length);N.castShadow=!1,N.receiveShadow=!1,k.reflect&&N.layers.enable(1);const U=_?new tt(_,qs(),k.list.length):null;U&&(U.castShadow=!1,U.receiveShadow=!1,U.renderOrder=2);const Z=R?new tt(R,x,k.list.length):null;Z&&(Z.castShadow=!1,Z.receiveShadow=!1,k.reflect&&Z.layers.enable(1));let D=1/0,ee=-1/0,te=1/0,oe=-1/0,je=1/0,re=-1/0,be=1;for(let Ne=0;Ne<k.list.length;Ne++){const{p:A,origIdx:K}=k.list[Ne],de=A.y!==void 0?A.y:J,ge=de-y*A.sy-g;P.position.set(A.x,ge,A.z),P.rotation.set(0,A.rotY,0),P.scale.set(A.sx,A.sy,A.sz),P.updateMatrix(),N.setMatrixAt(Ne,P.matrix),N.setColorAt(Ne,_o[K%_o.length]);const me=Math.max(A.sx,A.sy,A.sz);if(me>be&&(be=me),A.x<D&&(D=A.x),A.x>ee&&(ee=A.x),ge<te&&(te=ge),ge+z*A.sy>oe&&(oe=ge+z*A.sy),A.z<je&&(je=A.z),A.z>re&&(re=A.z),U){const $e=Math.max(J,de);P.position.set(A.x,$e+.014,A.z),P.rotation.set(0,A.rotY,0),P.scale.set(r*A.sx*1.16,1,h*A.sz*1.16),P.updateMatrix(),U.setMatrixAt(Ne,P.matrix)}Z&&(P.position.set(A.x,de-.725+.03,A.z),P.rotation.set(0,A.rotY,0),P.scale.set(r*A.sx*1.05,1.45,h*A.sz*1.05),P.updateMatrix(),Z.setMatrixAt(Ne,P.matrix))}N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0);const ze=.5*(D+ee),Me=.5*(te+oe),ie=.5*(je+re),Fe=Math.hypot(ee-ze,oe-Me,re-ie)+T*be+2;N.boundingSphere=new ps(new he(ze,Me,ie),Fe),N.frustumCulled=!0,Z&&(Z.instanceMatrix.needsUpdate=!0,Z.boundingSphere=N.boundingSphere.clone(),Z.frustumCulled=!0,S.push(Z),H.push(Z)),U&&(U.instanceMatrix.needsUpdate=!0,U.boundingSphere=N.boundingSphere.clone(),U.frustumCulled=!0,S.push(U),H.push(U)),S.push(N),H.push(N)}return{meshes:S,disposables:H}},[t,e,c,a,l,g,p,v,x,C,u,b]);return G.useEffect(()=>()=>{f&&f.disposables.forEach(m=>m.dispose())},[f]),f?s.jsx(s.Fragment,{children:f.meshes.map((m,i)=>s.jsx("primitive",{object:m},i))}):null}function $s({propsData:t,stoneMat:e,clayMat:c,wallMat:a,tileMat:l,timberMat:g,glowMat:p}){const v=G.useMemo(()=>{const x=[],C=[],u=new gt,b=(w,d,S,H={})=>{if(!S||!S.length)return w.dispose(),null;if(!H.skipSeed){const R=new Float32Array(S.length);for(let P=0;P<S.length;P++)R[P]=P*.381966%1;w.setAttribute("aInstanceSeed",new _t(R,1))}const _=new tt(w,d,S.length);_.frustumCulled=!1,H.reflect&&_.layers.enable(1);for(let R=0;R<S.length;R++){const P=S[R];u.position.set(P.x,P.y,P.z),u.rotation.set(0,P.rotY||0,0);const o=P.scale||1;u.scale.set(P.sx||o,P.sy||o,P.sz||o),u.updateMatrix(),_.setMatrixAt(R,u.matrix),H.colors&&H.colors.length&&_.setColorAt(R,H.colors[R%H.colors.length])}return _.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),x.push(w,_),C.push(_),_},f=We(new De(.11,.14,.74,8),.55,1);f.translate(0,.35,0),b(f,e,t.bollards);const m=We(new at(1.65,.13,.44),.75,1);m.translate(0,.44,0),b(m,e,t.benches);const i=We(new at(1.18,.38,.32),.45,.85);i.translate(0,.19,0),b(i,e,t.benches);const y=[new Ee(0,0),new Ee(.24,0),new Ee(.36,.24),new Ee(.38,.46),new Ee(.31,.62),new Ee(.34,.67),new Ee(.27,.67),new Ee(.25,.56)],r=We(new hs(y,12),.48,.96);b(r,c,t.jars);const z=We(new De(.13,.21,1.12,6),.52,.95);z.translate(0,.56,0),b(z,e,t.lanterns);const h=We(new qt(.36,.26,6),.65,1);h.translate(0,1.48,0),b(h,e,t.lanterns);const T=new De(.16,.14,.3,6);if(T.translate(0,1.24,0),b(T,p,t.lanterns,{reflect:!0}),t.wells&&t.wells.length){const w=We(new at(2.3,.14,2.3),.52,.92);w.translate(0,.07,0),b(w,e,t.wells);const d=We(new De(.68,.76,.74,8),.48,.96);d.translate(0,.46,0),b(d,e,t.wells);const S=We(new Ho(.6,.1,6,8),.62,1);S.rotateX(Math.PI*.5),S.translate(0,.83,0),b(S,e,t.wells);const H=new gs(.52,8);H.rotateX(-Math.PI*.5),H.translate(0,.76,0);const _=new ke({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});x.push(_),b(H,_,t.wells)}if(t.rockeries&&t.rockeries.length){const w=We(new Nt(1.45,1),.45,.88);w.scale(1.25,.52,1.08),w.translate(0,.48,0),b(w,e,t.rockeries);const d=We(new Nt(.92,1),.56,1);d.scale(.86,1.55,.72),d.rotateY(.45),d.translate(-.18,1.65,.08),b(d,e,t.rockeries);const S=We(new Nt(.72,1),.52,.96);S.scale(.95,1.15,.82),S.rotateZ(-.22),S.translate(.68,1.15,-.24),b(S,e,t.rockeries)}if(t.wallPiers&&t.wallPiers.length&&a&&l){const w=We(new at(.56,2.48,.56),.54,1);w.translate(0,1.24,0),b(w,a,t.wallPiers,{reflect:!0});const d=We(new qt(.52,.28,4),.62,1);d.rotateY(Math.PI*.25),d.translate(0,2.6,0),b(d,l,t.wallPiers,{reflect:!0})}if(t.flowerbeds&&t.flowerbeds.length){const w=new ke({color:"#303628",roughness:.96,metalness:0,fog:!0});x.push(w);const d=We(new at(2.35,.44,1.22),.52,.96);d.translate(0,.22,0),b(d,e,t.flowerbeds);const S=new at(2.05,.46,.92);S.translate(0,.23,0),b(S,w,t.flowerbeds,{skipSeed:!0})}if(t.teaSets&&t.teaSets.length){const w=We(new De(.58,.56,.11,12),.72,1);w.translate(0,.72,0),b(w,e,t.teaSets);const d=We(new De(.18,.26,.68,8),.45,.88);d.translate(0,.34,0),b(d,e,t.teaSets);const S=[];for(const _ of t.teaSets){const R=.86*(_.scale||1);for(let P=0;P<4;P++){const o=(_.rotY||0)+P*Math.PI*.5+.35;S.push({x:_.x+Math.cos(o)*R,y:_.y,z:_.z+Math.sin(o)*R,scale:_.scale||1})}}const H=We(new De(.21,.19,.42,10),.55,.96);H.translate(0,.21,0),b(H,e,S)}if(t.canopies&&t.canopies.length&&g){const w=[];for(const R of t.canopies){const P=R.scale||1,o=Math.cos(R.rotY||0),k=Math.sin(R.rotY||0);for(const[N,U]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])w.push({x:R.x+(N*o+U*k)*P,y:R.y,z:R.z+(-N*k+U*o)*P,scale:P})}const d=We(new De(.048,.058,2.38,6),.48,.92);d.translate(0,1.19,0),b(d,g,w);const S=new ke({color:"#ffffff",roughness:.9,metalness:0,side:Ge,fog:!0});x.push(S);const H=[new Q("#d0c9b6"),new Q("#526675"),new Q("#c5beaa"),new Q("#6b6254")],_=new qt(2.15,.52,4);_.rotateY(Math.PI*.25),_.scale(1.12,1,.96),_.translate(0,2.52,0),b(_,S,t.canopies,{skipSeed:!0,colors:H,reflect:!0})}if(t.planters&&t.planters.length){const w=We(new De(.32,.22,.42,10),.48,.95);w.translate(0,.21,0),b(w,c,t.planters);const d=new ke({color:"#4e7037",roughness:.92,metalness:0,fog:!0});x.push(d);const S=new Nt(.34,1);S.scale(1.05,.85,1.05),S.translate(0,.58,0),b(S,d,t.planters,{skipSeed:!0,colors:[new Q("#567a3d"),new Q("#456531"),new Q("#648646")]})}if(t.crates&&t.crates.length&&g){const w=We(new at(.76,.52,.56),.46,.92);w.translate(0,.26,0),b(w,g,t.crates)}return{meshes:C,disposables:x}},[t,e,c,a,l,g,p]);return G.useEffect(()=>()=>{v.disposables.forEach(x=>x.dispose())},[v]),s.jsx(s.Fragment,{children:v.meshes.map((x,C)=>s.jsx("primitive",{object:x},C))})}function Vt({placements:t,material:e,width:c,height:a,crossCount:l=2,reflect:g=!1,addCanopyCap:p=!1}){const v=G.useMemo(()=>{if(!t.length)return null;const x=Ks(c,a,l,p),C=new Float32Array(t.length);for(let f=0;f<t.length;f++)C[f]=t[f].seed??f*.6180339%1;x.setAttribute("aInstanceSeed",new _t(C,1));const u=new tt(x,e,t.length);u.frustumCulled=!1,u.castShadow=!1,u.receiveShadow=!1,g&&u.layers.enable(1);const b=new gt;for(let f=0;f<t.length;f++){const m=t[f];b.position.set(m.x,m.y,m.z),b.rotation.set(m.tiltX||0,m.rotY,m.tiltZ||0),b.scale.set(m.sx,m.sy,m.sz),b.updateMatrix(),u.setMatrixAt(f,b.matrix)}return u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),{mesh:u,geo:x}},[t,e,c,a,l,p]);return G.useEffect(()=>()=>{v&&(v.mesh.dispose(),v.geo.dispose())},[v]),v?s.jsx("primitive",{object:v.mesh}):null}function Qs({gltfScene:t,placements:e,albedoMap:c,normalMap:a}){const l=G.useMemo(()=>{if(!e||!e.length||!t)return null;const g=[];if(t.traverse(f=>{f.isMesh&&f.geometry&&g.push(f.geometry)}),!g.length)return null;const p=new ke({color:"#a8a497",map:c,normalMap:a,normalScale:new Ee(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),v=g.map(()=>[]);for(let f=0;f<e.length;f++){const m=e[f];v[(m.variant||0)%g.length].push(m)}const x=[],C=[p],u=new gt,b=[new Q("#b4b0a2"),new Q("#9e9b8f"),new Q("#aca696"),new Q("#919288")];for(let f=0;f<v.length;f++){const m=v[f];if(!m.length)continue;const i=new tt(g[f],p,m.length);i.castShadow=!1,i.receiveShadow=!1,i.frustumCulled=!1,i.layers.enable(1);for(let y=0;y<m.length;y++){const r=m[y];u.position.set(r.x,r.y,r.z),u.rotation.set(r.rx||0,r.rotY||0,r.rz||0),u.scale.set(r.sx,r.sy,r.sz),u.updateMatrix(),i.setMatrixAt(y,u.matrix),i.setColorAt(y,b[(y+f)%b.length])}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),x.push(i),C.push(i)}return{meshes:x,disposables:C}},[t,e,c,a]);return G.useEffect(()=>()=>{l&&l.disposables.forEach(g=>g.dispose())},[l]),l?s.jsx(s.Fragment,{children:l.meshes.map((g,p)=>s.jsx("primitive",{object:g},p))}):null}function ea({placements:t}){const e=G.useMemo(()=>{if(!t||!t.length)return null;const c=new De(.028,.044,1,5);c.translate(0,.5,0);const a=new ke({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),l=new tt(c,a,t.length);l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=!1,l.layers.enable(1);const g=new gt,p=[new Q("#698842"),new Q("#567437"),new Q("#79964e"),new Q("#4f6c35")];for(let v=0;v<t.length;v++){const x=t[v];g.position.set(x.x,x.y,x.z),g.rotation.set(x.tiltX||0,x.rotY||0,x.tiltZ||0),g.scale.set(x.thick||1,x.h,x.thick||1),g.updateMatrix(),l.setMatrixAt(v,g.matrix),l.setColorAt(v,p[v%p.length])}return l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),{mesh:l,geo:c,mat:a}},[t]);return G.useEffect(()=>()=>{e&&(e.mesh.dispose(),e.geo.dispose(),e.mat.dispose())},[e]),e?s.jsx("primitive",{object:e.mesh}):null}function ta({posts:t,spans:e,stoneMat:c}){const a=G.useMemo(()=>{if((!t||!t.length)&&(!e||!e.length))return null;const l=[],g=[],p=new gt;if(t.length){const v=new at(.18,.78,.18);v.translate(0,.39,0);const x=new tt(v,c,t.length);x.castShadow=!1,x.receiveShadow=!1,x.frustumCulled=!1,x.layers.enable(1);for(let C=0;C<t.length;C++){const u=t[C];p.position.set(u.x,u.y,u.z),p.rotation.set(0,u.rotY,0),p.scale.set(1,1,1),p.updateMatrix(),x.setMatrixAt(C,p.matrix)}x.instanceMatrix.needsUpdate=!0,l.push(x),g.push(v,x)}if(e.length){const v=new at(.14,.13,1),x=new at(.22,.16,1),C=new tt(v,c,e.length),u=new tt(x,c,e.length);C.castShadow=!1,C.receiveShadow=!1,C.frustumCulled=!1,C.layers.enable(1),u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.layers.enable(1);for(let b=0;b<e.length;b++){const f=e[b];p.position.set(f.x,f.y+.64,f.z),p.rotation.set(0,f.rotY,0),p.scale.set(1,1,f.len),p.updateMatrix(),C.setMatrixAt(b,p.matrix),p.position.set(f.x,f.y+.08,f.z),p.rotation.set(0,f.rotY,0),p.scale.set(1,1,f.len),p.updateMatrix(),u.setMatrixAt(b,p.matrix)}C.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,l.push(C,u),g.push(v,x,C,u)}return{meshes:l,disposables:g}},[t,e,c]);return G.useEffect(()=>()=>{a&&a.disposables.forEach(l=>l.dispose())},[a]),a?s.jsx(s.Fragment,{children:a.meshes.map((l,g)=>s.jsx("primitive",{object:l},g))}):null}function oa({boatMesh:t,count:e=3}){const c=G.useRef(null),a=t?t.minY:0,l=G.useMemo(()=>{const f=(r,z)=>{const h=ce(r),T=Math.exp(-Math.pow((r-15)/6.2,2)),w=Math.exp(-Math.pow((r+14.5)/6.2,2)),d=Math.max(T,w),S=z*1.95*(1-d);return new he(h+S,0,r)},m=[];for(let r=66;r>=-24;r-=6)m.push(f(r,1));const i=ce(-30);m.push(new he(i+2.6,0,-28.6)),m.push(new he(i+2.1,0,-32.2)),m.push(new he(i+0,0,-33.4)),m.push(new he(i-2.1,0,-32.2)),m.push(new he(i-2.6,0,-28.6));for(let r=-24;r<=66;r+=6)m.push(f(r,-1));const y=ce(71);return m.push(new he(y-2.5,0,69.8)),m.push(new he(y-2,0,73.4)),m.push(new he(y+0,0,74.6)),m.push(new he(y+2,0,73.4)),m.push(new he(y+2.5,0,69.8)),new xo(m,!0,"centripetal",.5)},[]),g=G.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,e),[e]),p=G.useRef(null);(!p.current||p.current.length!==g.length)&&(p.current=g.map(f=>f.phase%1));const v=G.useMemo(()=>{if(!t||!g.length)return null;const f=new tt(t.geometry,t.material,g.length);return f.frustumCulled=!1,f.layers.enable(1),f},[t,g]),x=G.useMemo(()=>{if(!t||!g.length)return null;const f=new De(.085,.075,.19,6),m=new qt(.11,.07,6),i=new ke({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),y=new ke({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),r=new Yo({map:No(),color:"#ffae4e",transparent:!0,opacity:.74,blending:Lo,depthWrite:!1,fog:!0});return{groups:g.map(()=>{const h=new vs,T=new Wo(f,i);T.layers.enable(1),T.raycast=()=>null;const w=new Wo(m,y);w.position.y=.125,w.layers.enable(1),w.raycast=()=>null;const d=new xs(r);return d.scale.set(1.12,1.12,1),d.layers.enable(1),d.raycast=()=>null,h.add(T,w,d),h}),disposables:[f,m,i,y,r]}},[t,g]);G.useEffect(()=>(c.current=v,()=>{v&&v.dispose()}),[v]),G.useEffect(()=>()=>{x&&x.disposables.forEach(f=>f.dispose())},[x]);const C=G.useMemo(()=>new gt,[]),u=G.useMemo(()=>[new he,new he,new he],[]),b=G.useMemo(()=>[new he,new he,new he],[]);return Tt((f,m)=>{if(!c.current||!g.length)return;const i=Math.min(m,.05),y=f.clock.elapsedTime,r=.0036,z=p.current,h=g.length;for(let w=0;w<h;w++)l.getPointAt(z[w],u[w]),l.getTangentAt(z[w],b[w]);const T=w=>w>8.5&&w<21.5?1:w>-21&&w<-8?2:0;for(let w=0;w<h;w++){const d=u[w].z,S=b[w].z;let H=1;if(T(d)===0){const R=d>=21.5&&d<25.5&&S<0||d<=8.5&&d>4.5&&S>0,P=d>=-8&&d<-4&&S<0||d<=-21&&d>-25&&S>0;for(let o=0;o<h;o++){if(w===o)continue;const k=T(u[o].z);if(R&&k===1||P&&k===2){H=.04;break}}}z[w]=(z[w]+i*r*H)%1,l.getPointAt(z[w],u[w]),l.getTangentAt(z[w],b[w])}for(let w=0;w<h;w++)for(let d=w+1;d<h;d++){const S=u[w].z-u[d].z,H=u[w].x-u[d].x;if(Math.abs(S)<6.4&&Math.abs(H)<2.65){const _=(2.65-Math.abs(H))*.52*(H>=0?1:-1);u[w].x+=_,u[d].x-=_}}for(let w=0;w<h;w++){const d=g[w],S=u[w],H=b[w],_=Math.hypot(H.x,H.z)||1,R=H.x/_,P=H.z/_,o=Math.atan2(-H.z,H.x),k=-a*d.scale+.02+Math.sin(y*1.25+d.swayPh)*.018;C.position.set(S.x,k,S.z),C.rotation.set(Math.sin(y*.95+d.swayPh)*.012,o,Math.cos(y*.85+d.swayPh)*.015),C.scale.set(d.scale,d.scale,d.scale),C.updateMatrix(),c.current.setMatrixAt(w,C.matrix),bt[w]&&(bt[w].x=S.x,bt[w].z=S.z,bt[w].dirX=R,bt[w].dirZ=P,bt[w].active=!0),x&&x.groups[w]&&x.groups[w].position.set(S.x+R*1.92*d.scale,k+1.18*d.scale,S.z+P*1.92*d.scale)}c.current.instanceMatrix.needsUpdate=!0}),v?s.jsxs(s.Fragment,{children:[s.jsx("primitive",{object:v}),x&&x.groups.map((f,m)=>s.jsx("primitive",{object:f},m))]}):null}function Uo(t=!1,e=!1){const c=Gt({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return G.useMemo(()=>(Object.values(c).forEach(a=>{a.wrapS=Ae,a.wrapT=Ae,a.anisotropy=4,a.colorSpace=Pe,a.needsUpdate=!0}),{Mat_Plaster:Qe({map:c.plaster,baseColor:e?"#d4cfc2":"#d8d4c8",uvScale:e?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_RoofTile:Qe({map:c.roof,baseColor:"#d8d5cc",uvScale:e?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_Timber:Qe({map:c.timber,baseColor:"#c8ae94",uvScale:e?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_Bluestone:Qe({map:c.bluestone,baseColor:e?"#9e9d95":"#c4c2b8",uvScale:e?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_ClayJar:Qe({map:c.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:t,side:Ge}),Mat_Lattice:Qe({map:c.lattice,baseColor:e?"#86705c":"#b8a088",uvScale:e?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:t,worldTriplanar:e,side:Ge})}),[c,t,e])}function sa({quality:t}){const e=Te("assets/models/hy-house-waterfront.glb",Ie),c=Te("assets/models/hy-house-corner-L.glb",Ie),a=Te("assets/models/hy-house-courtyard.glb",Ie),l=Te("assets/models/hy-library-tower.glb",Ie),g=Te("assets/models/hy-corridor-pavilion.glb",Ie),p=Te("assets/models/hy-paifang-pavilion.glb",Ie),v=Te("assets/models/hy-wupeng-boat.glb",Ie),x=Te("assets/models/hy-zz-rowhouse.glb",Ie),C=Te("assets/models/hy-zz-skywell.glb",Ie),u=Te("assets/models/hy-zz-gable.glb",Ie),b=Te("assets/models/hy-zz-shop.glb",Ie),f=Te("assets/models/hy-old-cottage.glb",Ie),m=Te("assets/models/hy-old-twojin.glb",Ie),i=Te("assets/models/hy-annex-cottage.glb",Ie),y=Te("assets/models/hy-annex-leanto.glb",Ie),r=Te("assets/models/hy-old-wall.glb",Ie),z=Te("assets/models/suzhou-scenic-rocks.glb",Ie),h=G.useMemo(()=>{const o=yo(f.scene);return o?o.material:null},[f.scene]),T=Uo(!0,!1),w=G.useMemo(()=>new ke({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),d=G.useMemo(()=>{const o=yo(v.scene);if(!o)return null;o.geometry.boundingBox||o.geometry.computeBoundingBox();const k=o.geometry.boundingBox?o.geometry.boundingBox.min.y:0;return{geometry:o.geometry,minY:k,material:so(o.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[v.scene]);G.useEffect(()=>()=>{d&&d.material.dispose()},[d]);const S=Gt({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),H=G.useMemo(()=>([S.plinthMap,S.plinthNorm].forEach(o=>{o.wrapS=Ae,o.wrapT=Ae,o.repeat.set(3,1),o.needsUpdate=!0}),S.plinthMap.colorSpace=Pe,new ke({color:"#c2bcb0",map:S.plinthMap,normalMap:S.plinthNorm,normalScale:new Ee(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[S.plinthMap,S.plinthNorm]),_=G.useMemo(()=>([S.pine,S.bamboo,S.willow,S.woodland].forEach(o=>{o.colorSpace=Pe,o.anisotropy=4,o.needsUpdate=!0}),{pine:Mt({map:S.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:Mt({map:S.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:Mt({map:S.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:Mt({map:S.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:Mt({map:S.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[S]);Tt(o=>{const k=o.clock.elapsedTime;_.pine.uniforms.uTime.value=k,_.bamboo.uniforms.uTime.value=k,_.willow.uniforms.uTime.value=k,_.woodland.uniforms.uTime.value=k,_.shrub.uniforms.uTime.value=k});const R=t==="low",P=G.useMemo(()=>{const o=Js(20261220),k={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},N={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},U={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},Z={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},D=(n,M)=>M>0&&(n>43.2||Math.abs(n-26.5)<4.4)||M<0&&(Math.abs(n-43.5)<4.4||Math.abs(n-1.5)<5)||Math.abs(n-15)<3.4||Math.abs(n+14.5)<3.6||n<-128,ee={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},te=(n,M,W=0)=>{const j=ee[String(M)]||[];for(let F=0;F<j.length;F++)if(Math.abs(n-j[F])<.8+Math.min(.45,W*.06))return!0;return!1},oe=[],je=[],re=(n,M,W,j,F)=>{const B=Math.cos(W),L=Math.sin(W);return{x:n,z:M,ux:B,uz:-L,vx:L,vz:B,hx:j,hz:F}},be=(n,M,W=.25)=>{const j=M.x-n.x,F=M.z-n.z,B=n.hx+W*.5,L=n.hz+W*.5,E=M.hx+W*.5,I=M.hz+W*.5,O=[[n.ux,n.uz],[n.vx,n.vz],[M.ux,M.uz],[M.vx,M.vz]];for(let X=0;X<4;X++){const q=O[X][0],V=O[X][1],$=Math.abs(j*q+F*V),ae=B*Math.abs(n.ux*q+n.uz*V)+L*Math.abs(n.vx*q+n.vz*V),se=E*Math.abs(M.ux*q+M.uz*V)+I*Math.abs(M.vx*q+M.vz*V);if($>ae+se)return!1}return!0},ze=(n,M,W=1.4,j=50)=>{for(const F of[-1,1])for(const B of[-1,1]){const L=n.x+F*n.hx*n.ux+B*n.hz*n.vx,E=n.z+F*n.hx*n.uz+B*n.hz*n.vz,I=ce(E),O=Ce(E),X=(L-I)*M-O;if(X<W||X>j||E<-126||E>64||pt(L,E,1.1))return!1}return!0},Me=(n,M=.25)=>{for(let W=0;W<oe.length;W++)if(be(n,oe[W],M))return!1;return!0},ie=(n,M,W,j,F,B=0)=>{const L=le(n,M,W);oe.push(re(L.x,L.z,L.rotY+B,j,F))},Fe=le(48,1,4.15);oe.push(re(Fe.x,Fe.z,-.22,4.85,3.05));const Ne=le(54.2,1,4.2);oe.push(re(Ne.x,Ne.z,-.18,5.2,3.6)),ie(43.5,-1,2.55,3.7,3.5),ie(26.5,1,2.45,4.1,3.3),ie(1.5,-1,2.15,4.9,2.5),ie(15,-1,2,2.5,2.4),ie(15,1,2,2.5,2.4),ie(-14.5,-1,2.2,3,2.4),ie(-14.5,1,2.2,3,2.4);for(const n of Re){const M=ce(n.z),W=Ce(n.z),j=18,F=n.length/j;for(let B=0;B<j;B++){const L=B*F,E=(B+1)*F,I=.5*(L+E),O=M+n.side*(W+I),X=qe(n,L),q=qe(n,E),V=qe(n,I),$=ht(n,I);if($<.15)continue;const ae=n.side*F,se=q-X,pe=-Math.atan2(se,ae);oe.push(re(O,V,pe,Math.hypot(ae,se)*.55+.75,$+1.35))}}for(const n of et){const W=(n.endD-n.startD)/14;for(let j=0;j<14;j++){const F=n.startD+j*W,B=n.startD+(j+1)*W,L=.5*(F+B),E=io(n,F),I=io(n,B),O=io(n,L);if(O.hw<.15)continue;const X=I.x-E.x,q=I.z-E.z,V=-Math.atan2(q,X);oe.push(re(O.x,O.z,V,Math.hypot(X,q)*.56+.75,O.hw+1.4))}}ie(-6.8,-1,4.4,4.4,4.4),ie(-26.2,1,4.4,4.4,4.4),ie(-52.5,-1,4.2,4,4.2);const A=(n,M,W,j,F=1,B=0,L=!1,E=null,I=1,O=1,X=1,q=1)=>{const V=le(M,W,j),$=V.rotY+B,ae=F*X,se=F*q,pe={x:V.x,y:E!==null?E:J,z:V.z,rotY:$,sx:ae,sy:F*I,sz:se,side:W,tier:O,seed:o()};k[n].push(pe);const Ue=U[n]||{hx:4.8,hz:4.8};oe.push(re(V.x,V.z,$,Ue.hx*ae,Ue.hz*se)),n==="zzSkywell"&&je.push({x:V.x,z:V.z,rotY:$,side:W,scale:F});const Ve=`${W}_${O}`;N[Ve]&&N[Ve].push({z:M,halfSpan:(Z[n]||5)*ae,offsetOut:j,y:J,bucket:n})},K=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const n of K){if(D(n.z,n.side))continue;const M=U[n.type];let W=!1;for(const j of[1,.92,.86]){const F=n.sc*j,B=n.type==="waterfront"?3.55*F:1.55+M.hz*F;for(const L of[0,-.8,.8,-1.6,1.6]){const E=n.z+L,I=le(E,n.side,B),O=re(I.x,I.z,I.rotY,M.hx*F,M.hz*F);if(Me(O,.06)){A(n.type,E,n.side,B,F,(o()-.5)*.02,!1,n.type==="waterfront"?.02:J,n.type==="oldCottage"?.96+o()*.06:n.type==="zzShop"?.82+o()*.14:n.type==="waterfront"?.88+o()*.12:.92+o()*.14,1),W=!0;break}}if(W)break}}const de=({z:n,side:M,offsetOut:W,bucket:j,scale:F,syMul:B,orientMode:L=0,tier:E=2,gap:I=.04,respectAlleys:O=!0,sxMul:X=1,szMul:q=1,wavefrontMinD:V=null})=>{const $=U[j];if(!$)return!1;const ae=F*X,se=F*q,pe=L===1?Math.PI*.5:L===2?-Math.PI*.5:L===3?Math.PI:0,Ue=(o()-.5)*.014,Ve=L===1||L===2?$.hz*se:$.hx*ae;if(O){const xe=ee[String(M)]||[];for(let Oe=0;Oe<xe.length;Oe++)if(Math.abs(n-xe[Oe])<Ve+.9)return!1}const Se=R?33:52,_e=xe=>{const Oe=le(n,M,xe),ve=Oe.rotY+pe+Ue,fe=re(Oe.x,Oe.z,ve,$.hx*ae,$.hz*se);return!ze(fe,M,1.35,Se)||!Me(fe,I)?null:{d:xe,rotOff:ve-Oe.rotY}};let ne=_e(W);if(V!==null){const xe=L===1||L===2?$.hx*ae:$.hz*se,Oe=Math.max(1.5+xe,V+xe);if(ne)for(let ve=W-.55;ve>=Oe;ve-=.55){const fe=_e(ve);if(!fe)break;ne=fe}else for(let ve=W+.65;ve<=W+5.5;ve+=.65){const fe=_e(ve);if(fe){ne=fe;break}}}return ne?(A(j,n,M,ne.d,F,ne.rotOff,!1,J,B,E,X,q),!0):!1},ge=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const n of ge)R&&n.z<-35||de({z:n.z,side:n.side,offsetOut:n.off,bucket:"library",scale:n.sc,syMul:n.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const me=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const n of me)de({z:n.z,side:n.side,offsetOut:n.d,bucket:n.bucket,scale:n.sc,syMul:n.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:n.minD});const $e=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],ue=(n,M,W,j,F,B,L,E=!1,I=9.4)=>{let O=F,X=L,q=0,V=2+Math.floor(o()*3);const $=ee[String(n)]||[];for(;O>B;){let ae=!1;for(let ne=0;ne<$.length;ne++){const xe=$[ne];if(O<=xe+.95&&O>=xe-.95){O=xe-1,q=0,ae=!0;break}}if(ae)continue;let se=B;for(let ne=0;ne<$.length;ne++){const xe=$[ne];xe+.92<O&&xe+.92>se&&(se=xe+.92)}const pe=O-se;if(pe<4.4){O=se-1.85,q=0;continue}const Ue=q>=V,Ve=Ue?.65+o()*.3:.04;let Se;if(E){Se=pe>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:pe>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const ne=X%Se.length;Se=[...Se.slice(ne),...Se.slice(0,ne)]}else{const ne=$e[X%$e.length];Se=pe<7.2?["oldTwoJin","zzGable"]:pe<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[ne,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}X++;let _e=0;for(let ne=0;ne<Se.length&&_e===0;ne++){const xe=Se[ne],Oe=(o()-.5)*.8;if(xe==="paired_cottage_row"||xe==="paired_shop_cottage"||xe==="paired_cottage_corner"){const ve=xe==="paired_shop_cottage"?"zzShop":"oldCottage",fe=xe==="paired_cottage_row"?"zzRowhouse":xe==="paired_cottage_corner"?"cornerL":"oldCottage",ye=ve==="oldCottage"?.9+o()*.08:.86+o()*.08,Xe=fe==="zzRowhouse"?.86+o()*.08:.88+o()*.08,Le=U[ve],st=U[fe],lt=Math.max(Le.hx*ye,st.hx*Xe)*2;if(lt>pe+.15)continue;const yt=O-lt*.5,Et=M+Le.hz*ye+Oe,no=Et+Le.hz*ye+.65+st.hz*Xe;if(no+st.hz*Xe>W+2)continue;const as=de({z:yt,side:n,offsetOut:Et,bucket:ve,scale:ye,syMul:ve==="oldCottage"?.95+o()*.08:.8+o()*.12,orientMode:0,tier:j,gap:.06,respectAlleys:!1,wavefrontMinD:I}),ns=de({z:yt+(o()-.5)*.7,side:n,offsetOut:no,bucket:fe,scale:Xe,syMul:fe==="oldCottage"||fe==="cornerL"?.96+o()*.08:.98+o()*.14,orientMode:0,tier:j,gap:.06,respectAlleys:!1,wavefrontMinD:I});(as||ns)&&(_e=lt+Ve)}else{const ve=xe==="oldCottage_single"?"oldCottage":xe==="zzShop_single"?"zzShop":xe==="cornerL_single"?"cornerL":xe,fe=U[ve],ye=ve==="zzSkywell"||ve==="courtyard"?.88+o()*.08:ve==="oldTwoJin"||ve==="zzGable"?.9+o()*.1:.86+o()*.1;let Xe=1;const Le=fe.hx*ye*2;(ve==="zzRowhouse"||ve==="zzShop"||ve==="zzGable")&&pe-Le>.2&&pe-Le<Le*.14&&(Xe=Math.min(1.13,pe/Le));const st=Le*Xe;if(st>pe+.15)continue;const lt=O-st*.5,yt=M+fe.hz*ye+Oe;if(yt+fe.hz*ye>W+2.2)continue;const Et=ve==="oldCottage"||ve==="oldTwoJin"||ve==="cornerL"?.94+o()*.1:ve==="zzSkywell"||ve==="courtyard"?.9+o()*.12:.8+o()*.24;de({z:lt,side:n,offsetOut:yt,bucket:ve,scale:ye,syMul:Et,orientMode:0,tier:j,gap:.06,respectAlleys:!1,sxMul:Xe,szMul:1,wavefrontMinD:I})&&(_e=st+Ve)}}_e>0?(O-=_e,Ue?(q=0,V=2+Math.floor(o()*3)):q++):O-=2.2}},Ye=R?-86:-122;for(const n of[-1,1])ue(n,10.6,26.5,2,n>0?58:56,Ye,n>0?0:4,!1,9.2),R||(ue(n,26.8,42.5,3,61,Ye,n>0?5:1,!1,12),ue(n,42,51.5,3,61,Ye,n>0?2:0,!0,24));if(!R){const n=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const M of[-1,1])for(let W=56;W>=Ye;W-=2.5)for(let j=10.5;j<=47;j+=3.2){const B=(Math.floor((W+300)/7+j)%n.length+n.length)%n.length;let L=!1;for(let E=0;E<n.length&&!L;E++){const I=n[(B+E)%n.length],O=I==="oldCottage"||I==="oldTwoJin"?.86+o()*.08:.84+o()*.08,X=I==="oldCottage"||I==="oldTwoJin"?.94+o()*.08:.82+o()*.16,q=I==="cornerL"||I==="oldCottage"?[0,3,1,2]:[0,3];for(let V=0;V<q.length&&!L;V++)L=de({z:W,side:M,offsetOut:j,bucket:I,scale:O,syMul:X,orientMode:q[V],tier:j<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:j<18?9.2:12})}}}(()=>{const M=R?31:49,W=R?-84:-119,j=56,F=M-4+1,B=j-W+1,L=(I,O,X,q=.24)=>{const V=I-X.x,$=O-X.z,ae=Math.abs(V*X.ux+$*X.uz),se=Math.abs(V*X.vx+$*X.vz);return ae<=X.hx+q&&se<=X.hz+q};let E=0;for(const I of[-1,1]){const O=ee[String(I)]||[],X=new Uint8Array(F*B);for(let q=0;q<B;q++){const V=W+q;let $=!1;for(let se=0;se<O.length;se++)if(Math.abs(V-O[se])<1.05){$=!0;break}const ae=Math.abs(V-15)<7||Math.abs(V+14.5)<7;for(let se=0;se<F;se++){const pe=4+se,Ue=q*F+se;if($||ae&&pe<9.5){X[Ue]=1;continue}if(I>0&&V>42&&pe<11){X[Ue]=1;continue}if(I<0&&V>38&&V<49&&pe<8){X[Ue]=1;continue}const Ve=le(V,I,pe);for(let Se=0;Se<oe.length;Se++)if(L(Ve.x,Ve.z,oe[Se],.28)){X[Ue]=1;break}}}for(let q=0;q<B;q++)for(let V=0;V<F;V++){if(X[q*F+V])continue;let $=0;for(;$<8&&q+$<B&&!X[(q+$)*F+V];)$++;if($<3)continue;let ae=1;for(;ae<8&&V+ae<F;){let fe=!0;for(let ye=0;ye<$;ye++)if(X[(q+ye)*F+(V+ae)]){fe=!1;break}if(!fe)break;ae++}let se=0;for(;se<8&&V+se<F&&!X[q*F+(V+se)];)se++;let pe=1;for(;pe<8&&q+pe<B;){let fe=!0;for(let ye=0;ye<se;ye++)if(X[(q+pe)*F+(V+ye)]){fe=!1;break}if(!fe)break;pe++}if(pe*se>$*ae&&pe>=3&&se>=3&&($=pe,ae=se),$<3||ae<3)continue;for(let fe=0;fe<$;fe++)for(let ye=0;ye<ae;ye++)X[(q+fe)*F+(V+ye)]=1;const Ue=W+q+($-1)*.5,Ve=4+V+(ae-1)*.5,Se=$,_e=ae,ne=le(Ue,I,Ve),xe=re(ne.x,ne.z,ne.rotY,Se*.48,_e*.48);if(!Me(xe,.04))continue;oe.push(xe),E++;const Oe=Ve<8.8;if(Oe&&Se>=3.2&&_e>=3.2||Se>=4&&_e>=4&&E%10<4){const ye=le(Ue,I,Ve-_e*.42);k.walls.push({x:ye.x,y:J,z:ye.z,rotY:ye.rotY,len:Se*.86,height:2.25});const Xe=le(Ue+Se*.42,I,Ve);k.walls.push({x:Xe.x,y:J,z:Xe.z,rotY:Xe.rotY+Math.PI*.5,len:_e*.82,height:2.25});const Le=Math.min(.84,Math.max(.52,Math.min(Se,_e)*.135));k.woodland.push({x:ne.x,y:J-.18,z:ne.z,rotY:o()*Math.PI*2,sx:Le,sy:Le*1.06,sz:Le,seed:o()}),E%2===0?k.props.wells.push({x:ne.x+I*.65,y:J,z:ne.z+.55,rotY:o()*Math.PI,scale:.84}):k.scenicRocks.push({x:ne.x-I*.55,y:J-.04,z:ne.z-.45,rotY:o()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:E%3})}else if(!Oe){const fe=Math.max(Se,_e),ye=Math.min(Se,_e),Xe=_e>Se*1.15;if(fe>=5.2&&ye>=3.8){const Le=Math.max(.74,Math.min(1.16,fe*.96/7.02)),st=Math.max(.74,Math.min(1.18,ye*.96/5.05)),lt=.88+o()*.14;k.annexCottage.push({x:ne.x,y:J,z:ne.z,rotY:ne.rotY+(Xe?Math.PI*.5:o()>.5?0:Math.PI),sx:Le,sy:lt,sz:st,side:I,tier:3,seed:o()})}else{const Le=Math.max(.84,Math.min(1.38,ye*.95/2.7)),st=Math.max(.82,Math.min(1.38,fe*.95/3.48)),lt=.92+o()*.14,yt=Xe?o()>.5?0:Math.PI:o()>.5?Math.PI*.5:-Math.PI*.5;k.annexLeanto.push({x:ne.x,y:J,z:ne.z,rotY:ne.rotY+yt,sx:Le,sy:lt,sz:st,side:I,tier:3,seed:o()})}}}}})();for(let n=0;n<je.length;n++){const M=je[n];k.props.rockeries.push({x:M.x,y:J+4.35*M.scale,z:M.z,rotY:M.rotY+n*.9,scale:M.scale*(.95+o()*.16)})}const rt=[],kt=(n,M,W,j=5.5)=>{const F=re(n,M,0,W,W);if(!Me(F,.3))return!1;for(let B=0;B<rt.length;B++){const L=rt[B];if(Math.hypot(n-L.x,M-L.z)<W+L.r+j)return!1}return!0};let Ke=0,dt=0,vt=0;const Ct=R?10:18,So=R?16:36,Oo=R?8:22;for(const n of[-1,1])for(let M=50;M>=-98;M-=3.2)if(!(Math.abs(M-15)<3||Math.abs(M+14.5)<3.2))for(let W=3.8;W<=(R?26:44);W+=2.8){if(n>0&&M>42.5&&W<10.5||n<0&&M>39&&M<48&&W<7.5)continue;const j=le(M+(o()-.5)*.7,n,W+(o()-.5)*.7);if(Ke<Ct&&kt(j.x,j.z,1.25,5.2)){if(k.props.wells.push({x:j.x,y:J,z:j.z,rotY:o()*Math.PI,scale:.9}),Me(re(j.x+1.05,j.z+.5,0,.45,.45),.12)&&k.props.jars.push({x:j.x+1.05,y:J,z:j.z+.5,scale:.88}),dt<So&&Me(re(j.x-n*1.1,j.z-.75,0,.75,.75),.12)){const F=.72+o()*.22;k.bamboo.push({x:j.x-n*1.1,y:J-.04,z:j.z-.75,rotY:o()*Math.PI*2,sx:F,sy:F*1.08,sz:F,seed:o()}),dt++}rt.push({x:j.x,z:j.z,r:1.4}),Ke++}else if(vt<Oo&&W>=5.2&&kt(j.x,j.z,1.75,5.8)){const F=.46+o()*.2;k.woodland.push({x:j.x,y:J-.16,z:j.z,rotY:o()*Math.PI*2,sx:F,sy:F*(1.02+o()*.12),sz:F,seed:o()}),rt.push({x:j.x,z:j.z,r:1.8}),vt++}else if(dt<So&&kt(j.x,j.z,1.05,4.2)){const F=.68+o()*.24;k.bamboo.push({x:j.x,y:J-.04,z:j.z,rotY:o()*Math.PI*2,sx:F,sy:F*(1+o()*.16),sz:F,seed:o()}),o()>.5&&Me(re(j.x+n*.95,j.z+.65,j.rotY,.85,.32),.12)&&k.props.benches.push({x:j.x+n*.95,y:J,z:j.z+.65,rotY:j.rotY,scale:.88}),rt.push({x:j.x,z:j.z,r:1.15}),dt++}}for(const n of[-1,1]){const M=ee[String(n)];for(let W=0;W<M.length;W++){const j=M[W];if(!D(j,n)){const F=le(j,n,2);k.props.lanterns.push({x:F.x,y:J,z:F.z,rotY:F.rotY,scale:.94});const B=le(j+1.15,n,2.8);k.props.jars.push({x:B.x,y:J,z:B.z,scale:.95})}}}const Rt=(n,M,W,j,F,B=!0,L=!1)=>{if(j<1.35)return!1;const E=re(n,M,W,j*.46,.24);return L&&!Me(E,.08)?!1:(k.walls.push({x:n,y:J,z:M,rotY:W,len:j,height:F}),!0)};for(const n of[-1,1]){for(const M of[1]){const W=N[`${n}_${M}`];W.sort((j,F)=>F.z-j.z);for(let j=0;j<W.length-1;j++){const F=W[j],B=W[j+1],L=F.z-F.halfSpan,E=B.z+B.halfSpan,I=L-E;if(I>1.8&&I<18){const O=.5*(L+E);if(M===1&&D(O,n))continue;const X=M===1?Math.max(3.8,Math.min(4.8,.5*(F.offsetOut+B.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(F.offsetOut+B.offsetOut))),q=2.28+o()*.28;if(I>6.4&&!te(O,n,.2)){const V=(I-2.35)*.5,$=le(L-V*.5,n,X),ae=le(E+V*.5,n,X);Rt($.x,$.z,$.rotY,V,q,!0,!0),Rt(ae.x,ae.z,ae.rotY,V,q,!0,!0);const se=le(O+1.35,n,X-.58),pe=le(O-1.35,n,X-.58);k.props.planters.push({x:se.x,y:J,z:se.z,scale:.95}),k.props.planters.push({x:pe.x,y:J,z:pe.z,scale:.95})}else if(!te(O,n,.15)){const V=I>4.2?I-1.4:I-.15,$=le(O,n,X);Rt($.x,$.z,$.rotY,V,q,!0,!0)}}}}for(let M=44;M>=-54;M-=6.8)if(!(D(M,n)||te(M,n,.6)))for(const[W,j]of[[8.2,4.2],[14.8,4.4]]){const F=le(M+(o()-.5)*1.4,n,W);Rt(F.x,F.z,F.rotY+Math.PI*.5,j,2.25+o()*.22,!0,!0)&&o()>.35&&k.props.jars.push({x:F.x+(o()-.5)*.8,y:J,z:F.z+.58,scale:.92})}}const Zo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const n of Zo){const M=le(n.z,n.side,n.off);Rt(M.x,M.z,M.rotY,n.len,n.height,!0,!1)}const Vo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const n of Vo){const M=le(n.z,n.side,.34);k.props.bollards.push({x:M.x,y:1.02,z:M.z,rotY:o()*Math.PI,scale:.94})}for(const n of[-1,1]){for(let M=20;M>=-70;M-=16){if(D(M,n)||n===-1&&Math.abs(M-6.8)<9)continue;const W=le(M+(o()-.5)*2,n,2.85);pt(W.x,W.z,1.4)||k.props.benches.push({x:W.x,y:J,z:W.z,rotY:W.rotY,scale:.96})}for(let M=24;M>=-72;M-=14.5){if(D(M,n))continue;const W=le(M+1.2,n,2.75);o()>.35&&k.props.lanterns.push({x:W.x,y:J,z:W.z,rotY:W.rotY,scale:.92});const j=le(M-2.6,n,3.25+o()*.4);o()>.35&&!pt(j.x,j.z,1.2)&&k.props.jars.push({x:j.x,y:J,z:j.z,scale:.88+o()*.22})}}for(const n of Re){const M=ce(n.z),W=Ce(n.z),j=9.2,F=qe(n,j),B=qe(n,j+1.5)-qe(n,j-1.5),L=n.side*3;k.mooredBoats.push({x:M+n.side*(W+j),z:F,rotY:-Math.atan2(B,L),scale:.72});for(const E of[-1,1]){const I=n.z+E*(n.halfW+1.55);k.props.lanterns.push({x:M+n.side*(W+2.95),y:J,z:I,rotY:n.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Ht=0;const ko=R?16:34;for(const n of[-1,1])for(let M=48;M>=-54&&Ht<ko;M-=4.6)if(!te(M,n,.5))for(let W=5.4;W<=19.6&&Ht<ko;W+=3.8){const j=le(M+(o()-.5)*.9,n,W+(o()-.5)*.8);if(!kt(j.x,j.z,1.9,3.2))continue;const F=Ht%4,B=j.rotY+(o()>.5?0:Math.PI*.5);F===0&&W>=6.4?(k.props.canopies.push({x:j.x,y:J,z:j.z,rotY:B,scale:.96+o()*.14}),k.props.teaSets.push({x:j.x,y:J,z:j.z,rotY:B+.2,scale:.96}),k.props.planters.push({x:j.x+1.45,y:J,z:j.z+1.05,scale:.92}),k.props.lanterns.push({x:j.x-1.55,y:J,z:j.z-.95,rotY:B,scale:.86})):F===1?(k.props.flowerbeds.push({x:j.x,y:J,z:j.z,rotY:B,scale:.95+o()*.18}),k.shrub.push({x:j.x,y:J+.28,z:j.z,rotY:o()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:o()}),k.props.planters.push({x:j.x+1.45,y:J,z:j.z,scale:.88})):F===2?(k.props.teaSets.push({x:j.x,y:J,z:j.z,rotY:o()*Math.PI,scale:.94}),k.props.jars.push({x:j.x+1.35,y:J,z:j.z-.85,scale:.92}),k.props.jars.push({x:j.x+1.72,y:J,z:j.z-.42,scale:.78}),k.props.crates.push({x:j.x-1.35,y:J,z:j.z+.85,rotY:B,scale:.95})):(k.props.benches.push({x:j.x,y:J,z:j.z,rotY:B,scale:.96}),k.props.crates.push({x:j.x+1.25,y:J,z:j.z+.35,rotY:B+.12,scale:.94}),k.props.jars.push({x:j.x-1.25,y:J,z:j.z+.25,scale:.95}),k.props.planters.push({x:j.x-1.55,y:J,z:j.z-.45,scale:.92})),rt.push({x:j.x,z:j.z,r:2}),Ht++}const ft=(n,M,W=2.4)=>Me(re(n,M,0,W,W),.18),Xo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const n of Xo){const M=le(n.z,n.side,.42),W=M.x-n.side*.3;ft(W+n.side*.65,M.z,1.35)&&k.willow.push({x:W,y:.88,z:M.z,rotY:M.rotY+(o()-.5)*.35,tiltZ:n.side*n.lean,tiltX:(o()-.5)*.06,sx:n.sc*.86,sy:n.sc*1.04,sz:n.sc*.86,seed:o()})}const Yt=(n,M,W,j=4,F=1)=>{const B=le(n,M,W);for(let L=0;L<j;L++){const E=L/j*Math.PI*2+o()*.9,I=L===0?0:.72+o()*.85,O=(L===0?.95:.48+o()*.42)*F;k.scenicRocks.push({x:B.x+Math.cos(E)*I,y:J-.05,z:B.z+Math.sin(E)*I,rotY:o()*Math.PI*2,rx:(o()-.5)*.14,rz:(o()-.5)*.14,sx:O*(.9+o()*.28),sy:O*(.85+o()*.32),sz:O*(.88+o()*.28),variant:L===0?0:L%2===1?1:2})}},ao=(n,M,W,j=12,F=2,B=5.4,L=!0)=>{const E=le(n,M,W);if(!(L&&!ft(E.x,E.z,1.05))){for(let I=0;I<j;I++){const O=o()*Math.PI*2,X=Math.sqrt(o())*1.15;k.bambooStalks.push({x:E.x+Math.cos(O)*X,y:J-.06,z:E.z+Math.sin(O)*X,h:B+(o()-.35)*1.9,thick:.85+o()*.45,rotY:o()*Math.PI*2,tiltX:(o()-.5)*.1,tiltZ:(o()-.5)*.1})}for(let I=0;I<F;I++){const O=.95+o()*.32;k.bamboo.push({x:E.x+(o()-.5)*1.1,y:J-.08,z:E.z+(o()-.5)*1.1,rotY:o()*Math.PI*2,sx:O*.95,sy:O*1.18,sz:O*.95,seed:o()})}}};ao(46.6,1,9.2,16,3,5.8,!1),ao(49.8,1,9.2,12,2,5.2,!1);{const n=le(44.2,1,8.6);ft(n.x,n.z,1.15)&&k.willow.push({x:n.x,y:J-.1,z:n.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const M=le(48.2,1,8.6);ft(M.x,M.z,1.05)&&k.willow.push({x:M.x,y:J-.1,z:M.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Yt(48.4,1,8.9,5,1.05),Yt(51,1,8.7,4,.92),Yt(45.8,1,8.6,3,.85);for(const n of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const M=le(n.z,1,n.off);k.shrub.push({x:M.x,y:J-.14,z:M.z,rotY:o()*Math.PI*2,sx:n.sc,sy:n.sc*.88,sz:n.sc,seed:o()})}const Jo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const n of Jo)if(Yt(n.z,n.side,n.off,n.rocks,.78),n.bamboo&&ao(n.z+.5,n.side,n.off+.75,9,2,5.1),n.shrub){const M=le(n.z-.4,n.side,n.off-.15),W=.54+o()*.18;k.shrub.push({x:M.x,y:J-.12,z:M.z,rotY:o()*Math.PI*2,sx:W,sy:W*.84,sz:W,seed:o()})}const Ko=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const n of Ko){const M=n.z1-n.z0;if(M<1.8)continue;const W=Math.max(1,Math.round(M/2.25)),j=[];for(let F=0;F<=W;F++){const B=n.z0+M*F/W,L=ce(B),E=Ce(B),I=L+n.side*(E+.26),O=Qt(B);j.push({x:I,y:J-.02,z:B,rotY:-O}),k.railingPosts.push({x:I,y:J-.02,z:B,rotY:-O})}for(let F=0;F<W;F++){const B=j[F],L=j[F+1],E=L.x-B.x,I=L.z-B.z,O=Math.hypot(E,I);k.railingSpans.push({x:.5*(B.x+L.x),y:J-.02,z:.5*(B.z+L.z),rotY:Math.atan2(E,I),len:O+.04})}}const qo=[k.waterfront,k.cornerL,k.courtyard,k.library,k.corridor,k.paifang,k.zzRowhouse,k.zzSkywell,k.zzGable,k.zzShop,k.oldCottage,k.oldTwoJin,k.annexCottage,k.annexLeanto],Lt=[];for(const n of qo)for(let M=0;M<n.length;M++)Lt.push(n[M]);const Co=(n,M,W,j=9.5)=>{const F=j*j;for(let B=0;B<Lt.length;B++){const L=Lt[B].x-n,E=Lt[B].z-M;if(E*W>.4&&L*L+E*E<=F)return!0}return!1},Po=(n,M,W=.35)=>n>Bt(M)-W&&n<Dt(M)+W,It=n=>{if(!(n.length<2)){for(let M=0;M<n.length;M++){const W=n[M],j=n[Math.max(0,M-1)],F=n[Math.min(n.length-1,M+1)],B=Math.atan2(F.x-j.x,F.z-j.z);k.railingPosts.push({x:W.x,y:J-.02,z:W.z,rotY:B})}for(let M=0;M<n.length-1;M++){const W=n[M],j=n[M+1],F=j.x-W.x,B=j.z-W.z,L=Math.hypot(F,B);k.railingSpans.push({x:.5*(W.x+j.x),y:J-.02,z:.5*(W.z+j.z),rotY:Math.atan2(F,B),len:L+.04})}}},jo=2.25;for(let n=0;n<Re.length;n++){const M=Re[n],W=ce(M.z),j=Ce(M.z),F=3.2,B=Math.min(M.length-2,46),L=Math.max(2,Math.round((B-F)/jo));for(const E of[-1,1]){let I=[];for(let O=0;O<=L;O++){const X=F+(B-F)*O/L,q=W+M.side*(j+X),V=qe(M,X)+E*(ht(M,X)+.22);let $=Po(q,V,.35)||!Co(q,V,E,9.5);if(!$){for(let ae=0;ae<et.length;ae++)if(ut(ae,q,V,.55)){$=!0;break}}$?(It(I),I=[]):I.push({x:q,z:V})}It(I)}}for(let n=0;n<et.length;n++){const M=et[n],W=Re[M.parentIdx],j=ce(W.z),F=Ce(W.z),B=M.startD,L=Math.min(M.endD-2,46);if(L<=B+2)continue;const E=Math.max(2,Math.round((L-B)/jo));for(const I of[-1,1]){let O=[];for(let X=0;X<=E;X++){const q=B+(L-B)*X/E,V=j+W.side*(F+q),$=zt(M,q)+I*(St(M,q)+.22);let ae=Po(V,$,.35)||!Co(V,$,I,9.5);if(!ae){for(let se=0;se<Re.length;se++)if(ct(se,V,$,.55)){ae=!0;break}}ae?(It(O),O=[]):O.push({x:V,z:$})}It(O)}}const $o=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const n of $o){const M=le(n.z,n.side,n.off);ft(M.x,M.z,3.2*n.sc)&&k.woodland.push({x:M.x,y:J-.25,z:M.z,rotY:o()*Math.PI*2,sx:n.sc*.88,sy:n.sc*.96,sz:n.sc*.88,seed:o()})}const xt=R?34:52,Qo=R?13:10.5,es=R?-98:-140;for(let n=64;n>=es;n-=Qo)for(const M of[-1,1]){const W=Math.sin(n*.068+M*1.35)*3.8+Math.cos(n*.031-M*.7)*2.4,j=Math.sin(n*.095-M*.8)>.72,F=R?[xt+3.2]:j?[xt+2.8]:[xt+2.8,xt+9.2+W*.45];for(const B of F){if(o()<.16)continue;const L=ce(n),E=Ce(n),I=L+M*(E+Math.max(xt+2,B)+(o()-.5)*3.2),O=n+(o()-.5)*3,X=.96+o()*.42;ft(I,O,3*X*.72)&&k.woodland.push({x:I,y:Ze(I,O)-.35,z:O,rotY:o()*Math.PI*2,sx:X*1.05,sy:X*.94,sz:X*1.05,seed:o()})}}const ts=R?[-116,-130,-140]:[-114,-129,-139],os=R?9.2:7.8;for(const n of ts){const M=ce(n),W=Ce(n);for(const j of[-1,1])for(let F=3.8;F<=xt+22;F+=os){const B=M+j*(W+F+(o()-.5)*2.8),L=n+(o()-.5)*3.2,E=1.44+o()*.48;ft(B,L,3.4*E*.72)&&k.woodland.push({x:B,y:Ze(B,L)-.4,z:L,rotY:o()*Math.PI*2,sx:E*1.15,sy:E*1.06,sz:E*1.15,seed:o()})}}const ss=R?[66,76]:[66,75,85];for(const n of ss){const M=ce(n),W=Ce(n);for(const j of[-1,1])for(let F=9.5;F<=xt+20;F+=7.8){const B=M+j*(W+F+(o()-.5)*2.8),L=n+(o()-.5)*3.2;if(L<70&&Math.abs(B)<16)continue;const E=1.4+o()*.46;ft(B,L,3.4*E*.72)&&k.woodland.push({x:B,y:Ze(B,L)-.4,z:L,rotY:o()*Math.PI*2,sx:E*1.14,sy:E*1.05,sz:E*1.14,seed:o()})}}for(let n=0;n<k.walls.length;n++){const M=k.walls[n],W=Math.max(1,Math.round(M.len/4.2)),j=M.len/W,F=Math.cos(M.rotY),B=Math.sin(M.rotY),L=(M.height||2.25)/2.25;for(let E=0;E<W;E++){const I=(E-(W-1)*.5)*j;k.oldWalls.push({x:M.x+F*I,y:M.y!==void 0?M.y:J,z:M.z-B*I,rotY:M.rotY,sx:j/4,sy:L,sz:1,side:M.x>=0?1:-1,tier:1,seed:o()})}}return k},[R]);return s.jsxs("group",{name:"SuzhouInstancedVillage",children:[s.jsx(Je,{gltfScene:e.scene,placements:P.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:S.plinthMap,floorBlendMaxY:1.15}),s.jsx(Je,{gltfScene:c.scene,placements:P.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.46}),s.jsx(Je,{gltfScene:a.scene,placements:P.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.56}),s.jsx(Je,{gltfScene:l.scene,placements:P.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.52}),s.jsx(Je,{gltfScene:g.scene,placements:P.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:S.plinthMap,floorBlendMaxY:1.32}),s.jsx(Je,{gltfScene:p.scene,placements:P.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:1.26}),s.jsx(Je,{gltfScene:x.scene,placements:P.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.34}),s.jsx(Je,{gltfScene:C.scene,placements:P.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.32}),s.jsx(Je,{gltfScene:u.scene,placements:P.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.32}),s.jsx(Je,{gltfScene:b.scene,placements:P.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.34}),s.jsx(Je,{gltfScene:f.scene,placements:P.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.24}),s.jsx(Je,{gltfScene:m.scene,placements:P.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.28}),s.jsx(Je,{gltfScene:i.scene,overrideMaterial:h,placements:P.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.24}),s.jsx(Je,{gltfScene:y.scene,overrideMaterial:h,placements:P.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.24}),s.jsx(Je,{gltfScene:r.scene,overrideMaterial:h,placements:P.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),s.jsx($s,{propsData:P.props,stoneMat:T.Mat_Bluestone,clayMat:T.Mat_ClayJar,wallMat:T.Mat_Plaster,tileMat:T.Mat_RoofTile,timberMat:T.Mat_Timber,glowMat:w}),s.jsx(Qs,{gltfScene:z.scene,placements:P.scenicRocks,albedoMap:S.plinthMap,normalMap:S.plinthNorm}),s.jsx(ea,{placements:P.bambooStalks}),s.jsx(ta,{posts:P.railingPosts,spans:P.railingSpans,stoneMat:H}),s.jsx(Vt,{placements:P.bamboo,material:_.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),s.jsx(Vt,{placements:P.willow,material:_.willow,width:3.7,height:5,crossCount:3,reflect:!0}),s.jsx(Vt,{placements:P.shrub,material:_.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),s.jsx(Vt,{placements:P.woodland,material:_.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),s.jsx(oa,{boatMesh:d,count:3})]})}const Pt="assets/draco/",Y=()=>null;function Xt(t,e,c=1.15,a=null,l=-1,g="#ffffff",p=.22,v=1){let x=null;return t.traverse(C=>{!x&&C.isMesh&&C.geometry&&(x={geometry:C.geometry,material:so(C.material,{fogStart:66,fogEnd:305,waterDamp:p,brightness:c,colorTint:g,plasterLift:v,bluestoneMap:a,floorBlendMaxY:l,cacheKey:e})})}),x}function At(t,e){const c=[];return t.traverse(a=>{if(a.isMesh&&a.name.startsWith(e+"__")){const l=a.name.slice((e+"__").length);if(!a.geometry.attributes.color){const g=new Float32Array(a.geometry.attributes.position.count*3).fill(1);a.geometry.setAttribute("color",new bo(g,3))}c.push({slot:l,geometry:a.geometry})}}),c}function Jt({parts:t,materials:e,position:c=[0,0,0],rotation:a=[0,0,0],scale:l=1}){return s.jsx("group",{position:c,rotation:a,scale:l,children:t.map((g,p)=>s.jsx("mesh",{geometry:g.geometry,material:e[g.slot]||e.Mat_Plaster,raycast:Y},p))})}function aa(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#363a35",e.fillRect(0,0,256,256),e.save(),e.beginPath(),e.arc(128,128,118,0,Math.PI*2),e.clip(),e.fillStyle="#343934",e.fillRect(0,0,128,256),e.fillStyle="#cfc7b2",e.fillRect(128,0,128,256),e.beginPath(),e.arc(128,69,59,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.beginPath(),e.arc(128,187,59,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,69,16,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,187,16,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.restore(),e.strokeStyle="#7a6b4f",e.lineWidth=8,e.beginPath(),e.arc(128,128,116,0,Math.PI*2),e.stroke();const c=new jt(t);return c.colorSpace=Pe,c}function na(t=.88,e=2.58,c=.256,a=6){const l=[],g=[],p=[];for(let x=0;x<=a;x++){const C=x/a,u=-c+C*c*2,b=Math.sin(u),f=Math.cos(u);l.push(b*t,f*t,0),g.push(C,0),l.push(b*e,f*e,0),g.push(C,1)}for(let x=0;x<a;x++){const C=x*2,u=C+1,b=C+2,f=C+3;p.push(C,b,u,u,b,f)}const v=new nt;return v.setAttribute("position",new we(l,3)),v.setAttribute("uv",new we(g,2)),v.setIndex(p),v.computeVertexNormals(),v}function Kt({width:t,height:e,border:c=.068,matPad:a=.045,depth:l=.068,woodMat:g,silkMat:p}){const v=t+(a+c)*2,x=e+(a+c)*2,C=t*.5+a+c*.5,u=e*.5+a+c*.5;return s.jsxs("group",{children:[s.jsx("mesh",{position:[0,0,-.015],material:p,raycast:Y,children:s.jsx("boxGeometry",{args:[t+a*2,e+a*2,l*.55]})}),s.jsx("mesh",{position:[0,u,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[v,c,l]})}),s.jsx("mesh",{position:[0,-u,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[v,c,l]})}),s.jsx("mesh",{position:[-C,0,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[c,x-c*2,l]})}),s.jsx("mesh",{position:[C,0,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[c,x-c*2,l]})})]})}function wt({size:t=[6,5,4],position:e=[0,2.5,0],handlers:c}){return s.jsxs("mesh",{position:e,...c,children:[s.jsx("boxGeometry",{args:t}),s.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function ra({bridgeFanFlipped:t,onHoverArtifact:e,onClickArtifact:c}){const a=Te("assets/models/suzhou-landmarks.glb",Pt),l=Te("assets/models/hy-stone-bridge.glb?v=warm3",Pt),g=Te("assets/models/hy-exhibit-pavilion.glb?v=warm3",Pt),p=Te("assets/models/hy-opera-stage.glb?v=warm3",Pt),v=Te("assets/models/hy-corridor-bridge.glb",Pt),x=Te("assets/models/suzhou-museum-hall.glb?v=v3",Pt),C=Uo(!1),u=Gt({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),b=G.useMemo(()=>([u.map,u.normalMap,u.roughnessMap,u.stuccoMap,u.stuccoNorm,u.stuccoRough,u.graniteMap,u.graniteNorm,u.graniteRough].forEach(A=>{A.wrapS=Ae,A.wrapT=Ae,A.anisotropy=4,A.needsUpdate=!0}),u.map.repeat.set(2.4,2.4),u.normalMap.repeat.set(2.4,2.4),u.roughnessMap.repeat.set(2.4,2.4),u.map.colorSpace=Pe,u.stuccoMap.colorSpace=Pe,u.graniteMap.colorSpace=Pe,u.bambooCard.colorSpace=Pe,u.pineCard.colorSpace=Pe,new ke({color:"#c8c3b6",map:u.map,normalMap:u.normalMap,normalScale:new Ee(1.15,1.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:0,fog:!0})),[u]),f=G.useMemo(()=>Xt(l.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[l.scene]),m=G.useMemo(()=>Xt(g.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[g.scene]),i=G.useMemo(()=>Xt(p.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[p.scene]),y=G.useMemo(()=>Xt(v.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[v.scene]),r=G.useMemo(()=>{const A=(K,de)=>{const ge=new ke({vertexColors:!0,...K}),me=so(ge,de);return K.roughness!==void 0&&(me.roughness=K.roughness),K.metalness!==void 0&&(me.metalness=K.metalness),K.normalScale&&(me.normalScale=K.normalScale),ge.dispose(),me};return{Mat_MuseumWhite:A({color:"#d4d1c7",map:u.stuccoMap,normalMap:u.stuccoNorm,normalScale:new Ee(1.55,1.55),roughnessMap:u.stuccoRough,roughness:.88,metalness:0},{waterDamp:.44,brightness:.94}),Mat_ChinaBlack:A({color:"#555c5d",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Ee(1.3,1.3),roughnessMap:u.graniteRough,roughness:.74,metalness:.02},{waterDamp:.52,brightness:.94}),Mat_MuseumCedar:A({color:"#cc9150",map:C.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new Q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:A({color:"#c6cac7",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Ee(1.55,1.55),roughnessMap:u.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:A({color:"#7f867f",map:u.map,normalMap:u.normalMap,normalScale:new Ee(2.15,2.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new ot({uniforms:{...ys.fog,uTint:{value:new Q("#b2c2ca")},uSkyZenith:{value:new Q("#b8c1c7")},uSkyHorizon:{value:new Q("#dfe5e7")},uWarmBounce:{value:new Q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:Ge,depthWrite:!1,fog:!0}),Mat_WarmGlow:new ke({color:"#ffecd0",emissive:"#ffba52",emissiveIntensity:2.35,roughness:.32,side:Ge,fog:!0}),gardenBamboo:Mt({map:u.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:Mt({map:u.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[C,u]),z=G.useMemo(()=>({pavilion:At(a.scene,"Landmark_Pavilion"),doublePavilion:At(a.scene,"Landmark_DoublePavilion"),stoneBridge:At(a.scene,"Landmark_StoneBridge"),corridorBridge:At(a.scene,"Landmark_CorridorBridge"),museumHall:At(x.scene,"MuseumHall")}),[a.scene,x.scene]),h=Gt({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});G.useMemo(()=>{Object.values(h).forEach(A=>{A.colorSpace=Pe,A.needsUpdate=!0})},[h]);const T=G.useMemo(()=>aa(),[]),w=G.useMemo(()=>na(.88,2.58,.256,6),[]);G.useEffect(()=>()=>{T.dispose(),w.dispose()},[T,w]);const d=G.useMemo(()=>({bronze:new ke({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new ke({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new ke({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new ke({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new ke({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new ke({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new ke({color:"#7a322a",roughness:.76,fog:!0}),lantern:new ke({color:"#ffe09a",emissive:"#ffb845",emissiveIntensity:3.85,roughness:.3,fog:!0}),lanternGlow:new Yo({map:No(),color:"#ffd47a",transparent:!0,opacity:1,blending:Lo,depthWrite:!1,fog:!0}),museumGlass:new ke({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Io({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new ke({color:"#a4865b",roughness:.6,fog:!0})}),[]),S=G.useMemo(()=>({intel:mt(h.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:mt(h.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:mt(h.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[fo(h.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),fo(h.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),fo(h.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[h.b1_en,h.b2_en,h.b3_en,h.b4_en,h.b5_en].map(A=>mt(A,{side:Ge,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[h.b1_zh,h.b2_zh,h.b3_zh,h.b4_zh,h.b5_zh].map(A=>mt(A,{side:Ge,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[h.li1,h.li2,h.li4].map(A=>mt(A,{side:Ge,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:mt(h.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:mt(h.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[h,T]),H=G.useRef(),_=G.useRef(),R=G.useRef(),P=G.useRef(),o=G.useRef(),k=G.useRef(0),N=G.useRef([]),U=G.useRef(null),Z=G.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});G.useEffect(()=>{H.current&&H.current.traverse(A=>{(A.isMesh||A.isSprite)&&A.material&&A.material.colorWrite!==!1&&A.layers.enable(1)})},[f,m,i,z.museumHall]),Tt((A,K)=>{const de=Math.min(K,.05),ge=A.clock.elapsedTime;if(_.current&&(_.current.rotation.y+=de*.42),R.current&&(R.current.rotation.x+=de*.34),P.current&&(P.current.rotation.z-=de*.28),o.current){const ue=t?Math.PI:0;k.current+=(ue-k.current)*Math.min(1,de*6.5),o.current.rotation.y=k.current}for(let ue=0;ue<N.current.length;ue++){const Ye=N.current[ue];Ye&&(Ye.rotation.z=Math.sin(ge*1.8+ue*1.4)*.085)}const me=Z.current,$e=Math.min(1,de*7);for(const ue of Object.keys(me)){const Ye=U.current===ue?1:0;me[ue]+=(Ye-me[ue])*$e}S.intel.uniforms.uHover.value=me.intel,S.code.uniforms.uHover.value=me.codeVideo,S.expo.uniforms.uHover.value=me.expoVideo;for(let ue=0;ue<S.banners.length;ue++)S.banners[ue].uniforms.uTime.value=ge,S.banners[ue].uniforms.uHover.value=me.poster;for(let ue=0;ue<S.fanEn.length;ue++)S.fanEn[ue].uniforms.uHover.value=me.brochure,S.fanZh[ue].uniforms.uHover.value=me.brochure;for(let ue=0;ue<S.linkedin.length;ue++)S.linkedin[ue].uniforms.uHover.value=me.linkedin;S.webDesk.uniforms.uHover.value=me.web,S.webMob.uniforms.uHover.value=me.web,r.gardenBamboo.uniforms.uTime.value=ge,r.gardenPine.uniforms.uTime.value=ge});const D=A=>({onPointerOver:K=>{K.buttons===0&&(K.stopPropagation(),U.current=A,document.body.style.cursor="pointer",e&&e({key:A,x:K.clientX,y:K.clientY}))},onPointerMove:K=>{K.buttons===0&&(K.stopPropagation(),e&&e({key:A,x:K.clientX,y:K.clientY}))},onPointerOut:K=>{K.stopPropagation(),U.current===A&&(U.current=null),document.body.style.cursor="grab",e&&e(null)},onClick:K=>{K.stopPropagation(),!(K.delta>8)&&c&&c(A)}}),ee=Be.intel.placement,te=Be.codeVideo.placement,oe=Be.expoVideo.placement,je=Be.poster.placement,re=Be.brochure.placement,be=Be.linkedin.placement,ze=Be.web.placement,Me=[-1.03,-.515,0,.515,1.03],ie=G.useMemo(()=>{const A=[{x:-3.05,y:4.55,z:1.72},{x:3.05,y:4.55,z:1.72}];if(!f||!f.geometry||!f.geometry.attributes.position)return A;const K=f.geometry.attributes.position,de=1.04,ge=.72,me=.94,$e=ue=>{let Ye=-1/0,Wt=0,rt=0;for(let Ke=0;Ke<K.count;Ke++){const dt=K.getX(Ke)*de,vt=K.getY(Ke)*ge,Ct=K.getZ(Ke)*me;Math.abs(dt-ue)<.38&&Ct>1&&vt>Ye&&(Ye=vt)}if(!Number.isFinite(Ye))return{x:ue,y:4.55,z:1.72};for(let Ke=0;Ke<K.count;Ke++){const dt=K.getX(Ke)*de,vt=K.getY(Ke)*ge,Ct=K.getZ(Ke)*me;Math.abs(dt-ue)<.38&&Ct>1&&vt>=Ye-.14&&(Wt+=Ct,rt+=1)}const kt=rt>0?Wt/rt:1.72;return{x:ue,y:Ye-.06,z:kt}};return[$e(-3.05),$e(3.05)]},[f]),Fe=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:S.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:S.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:S.banners[2],yaw:0}],Ne=[{x:-2.4,mat:S.linkedin[0]},{x:0,mat:S.linkedin[1]},{x:2.4,mat:S.linkedin[2]}];return s.jsxs("group",{ref:H,name:"SevenInteractiveExhibits",children:[s.jsxs("group",{position:[ee.x,.89,ee.z],rotation:[0,ee.rotY,0],children:[s.jsx(wt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:D("intel")}),s.jsxs("group",{scale:.92,children:[m?s.jsx("mesh",{geometry:m.geometry,material:m.material,raycast:Y}):s.jsx(Jt,{parts:z.pavilion,materials:C,scale:.78}),s.jsxs("group",{position:[1.19,2.78,1.72],children:[s.jsx(Kt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:d.rosewood,silkMat:d.darkTimber}),s.jsx("mesh",{position:[0,0,.028],material:S.intel,raycast:Y,children:s.jsx("planeGeometry",{args:[2.96,1.79]})})]}),s.jsxs("group",{position:[-1.92,3.68,1.56],children:[s.jsx("mesh",{position:[0,.24,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),s.jsx("sprite",{scale:[1.55,1.55,1],material:d.lanternGlow,raycast:Y})]}),[-2.72,2.72].map((A,K)=>s.jsxs("group",{position:[A,4.02,1.72],children:[s.jsx("mesh",{position:[0,.25,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),s.jsx("mesh",{position:[0,.17,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),s.jsx("mesh",{position:[0,-.17,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),s.jsx("mesh",{position:[0,-.29,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]},K)),s.jsx("pointLight",{position:[0,3.2,1.2],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),s.jsxs("group",{position:[te.x,.36,te.z],rotation:[0,te.rotY,0],children:[s.jsx(wt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:D("codeVideo")}),s.jsx("mesh",{position:[0,.16,0],material:b,raycast:Y,children:s.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),s.jsx("mesh",{position:[0,.88,0],material:b,raycast:Y,children:s.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),s.jsx("mesh",{position:[0,1.06,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),s.jsx("mesh",{position:[0,1.92,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),s.jsxs("group",{position:[0,3.3,0],children:[s.jsx("mesh",{ref:_,material:d.bronze,raycast:Y,children:s.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),s.jsx("mesh",{ref:R,material:d.bronze,rotation:[.6,.4,0],raycast:Y,children:s.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),s.jsx("mesh",{ref:P,material:d.bronze,rotation:[1.2,.2,.8],raycast:Y,children:s.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),s.jsx(Kt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:d.bronze,silkMat:d.darkTimber}),s.jsx("mesh",{position:[0,0,.038],material:S.code,raycast:Y,children:s.jsx("planeGeometry",{args:[2.24,1.26]})}),s.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:S.code,raycast:Y,children:s.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.55,2.55].map((A,K)=>{const de=A<0?1:-1;return s.jsxs("group",{position:[A,.88,1.15],children:[s.jsx("mesh",{position:[0,1.65,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.045,.068,3.3,8]})}),s.jsx("mesh",{position:[de*.34,3.24,0],rotation:[0,0,Math.PI*.5],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.028,.036,.72,6]})}),s.jsxs("group",{position:[de*.62,2.74,0],children:[s.jsx("mesh",{position:[0,.34,0],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),s.jsx("mesh",{position:[0,.18,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.22,.12,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),s.jsx("mesh",{position:[0,-.2,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]})]},K)}),s.jsx("pointLight",{position:[0,3.6,1.25],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),s.jsxs("group",{position:[oe.x,.86,oe.z],rotation:[0,oe.rotY,0],children:[s.jsx(wt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:D("expoVideo")}),s.jsx("mesh",{position:[0,-.82,0],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),s.jsxs("group",{scale:.92,children:[i&&s.jsx("mesh",{geometry:i.geometry,material:i.material,raycast:Y}),s.jsxs("group",{position:[0,3.29,-1.88],children:[s.jsx(Kt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:d.rosewood,silkMat:d.silkMount}),s.jsx("mesh",{position:[0,0,.036],material:S.expo,raycast:Y,children:s.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((A,K)=>s.jsxs("group",{position:[A,4.18,1.78],children:[s.jsx("mesh",{position:[0,.24,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]},K)),s.jsx("pointLight",{position:[0,3.6,1.5],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),s.jsxs("group",{position:[je.x,0,je.z],rotation:[0,je.rotY,0],children:[s.jsx(wt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:D("poster")}),s.jsx("mesh",{position:[0,.18,.15],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),s.jsx("mesh",{position:[0,1.18,.15],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),s.jsx("mesh",{position:[0,.72,2.28],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[3.4,.28,.56]})}),s.jsx("mesh",{position:[0,.36,2.68],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[3.4,.28,.56]})}),Fe.map((A,K)=>{const ge=1.24+A.poleH,me=A.w+.58,$e=A.armDir*(me*.52),ue=ge-.38-A.h*.5;return s.jsxs("group",{position:[A.x,0,A.z],rotation:[0,A.yaw,0],children:[s.jsx("mesh",{position:[0,1.24+.34,0],material:b,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((Ye,Wt)=>s.jsx("mesh",{position:[Ye,1.24+.96,0],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[.1,1.28,.18]})},Wt)),s.jsx("mesh",{position:[0,1.24+A.poleH*.5,0],material:d.rosewood,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.075,.125,A.poleH,10]})}),s.jsx("mesh",{position:[0,ge+.26,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.11,.52,8]})}),s.jsx("mesh",{position:[0,ge-.04,0],material:d.bronze,raycast:Y,children:s.jsx("sphereGeometry",{args:[.12,8,8]})}),s.jsx("mesh",{position:[$e,ge-.34,0],rotation:[0,0,Math.PI*.5],material:d.rosewood,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.045,.055,me,8]})}),s.jsx("mesh",{position:[A.armDir*(me+.06),ge-.34,0],material:d.bronze,raycast:Y,children:s.jsx("sphereGeometry",{args:[.075,8,8]})}),s.jsx("mesh",{position:[A.armDir*.44,ge-.72,0],rotation:[0,0,A.armDir*-.75],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),s.jsx("mesh",{position:[$e,ue,.03],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[A.w,A.h,10,18]})}),s.jsxs("group",{position:[A.armDir*(me-.04),ge-.86,0],children:[s.jsx("mesh",{position:[0,.34,0],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.38,6]})}),s.jsx("mesh",{position:[0,.18,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.23,.12,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.17,.14,.34,6]})}),s.jsx("mesh",{position:[0,-.24,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.042,.24,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]})]},K)}),s.jsx("pointLight",{position:[0,5.2,.9],color:"#ffa244",intensity:5.1,distance:14,decay:2})]}),s.jsxs("group",{position:[re.x,-.35,re.z],rotation:[0,re.rotY,0],children:[s.jsx(wt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:D("brochure")}),f?s.jsx("mesh",{geometry:f.geometry,material:f.material,scale:[1.04,.72,.94],raycast:Y}):s.jsx(Jt,{parts:z.stoneBridge,materials:C,scale:[1.06,.75,.94]}),s.jsxs("group",{position:[0,5.02,0],scale:.86,children:[s.jsx("mesh",{position:[0,.16,0],material:b,raycast:Y,children:s.jsx("boxGeometry",{args:[2.25,.32,.68]})}),s.jsx("mesh",{position:[0,.38,0],material:d.rosewood,raycast:Y,children:s.jsx("boxGeometry",{args:[1.55,.16,.38]})}),s.jsxs("group",{ref:o,position:[0,.62,0],children:[s.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((A,K)=>s.jsx("mesh",{position:[Math.sin(A)*1.34,Math.cos(A)*1.34,0],rotation:[0,0,-A],material:d.rosewood,raycast:Y,children:s.jsx("boxGeometry",{args:[.1,2.72,.06]})},K)),Me.map((A,K)=>{const de=K%2===0?.015:-.015;return s.jsxs("group",{position:[0,0,de],rotation:[0,0,-A],children:[s.jsx("mesh",{position:[0,.72,-.012],material:d.bambooRib,raycast:Y,children:s.jsx("boxGeometry",{args:[.045,1.44,.024]})}),s.jsx("mesh",{geometry:w,position:[0,0,.012],material:S.fanEn[K],raycast:Y}),s.jsx("mesh",{geometry:w,position:[0,0,-.012],rotation:[0,Math.PI,0],material:S.fanZh[K],raycast:Y})]},K)})]})]}),ie.map((A,K)=>{const de=A.x<0?1:-1;return s.jsxs("group",{position:[A.x,A.y,A.z],children:[s.jsx("mesh",{position:[0,-.02,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.105,.12,.22,8]})}),s.jsx("mesh",{position:[0,.62,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.032,.044,1.32,8]})}),s.jsx("mesh",{position:[de*.28,1.24,0],rotation:[0,0,Math.PI*.5],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.022,.028,.58,6]})}),s.jsxs("group",{position:[de*.5,.78,0],children:[s.jsx("mesh",{position:[0,.31,0],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.014,.014,.34,6]})}),s.jsx("mesh",{position:[0,.17,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.21,.11,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.155,.125,.3,6]})}),s.jsx("mesh",{position:[0,-.19,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.018,.038,.15,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]})]},K)}),s.jsx("pointLight",{position:[0,6.7,1.55],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),s.jsxs("group",{position:[be.x,0,be.z],rotation:[0,be.rotY,0],children:[s.jsx(wt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:D("linkedin")}),y?s.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:y.geometry,material:y.material,raycast:Y}):s.jsx(Jt,{parts:z.corridorBridge,materials:C,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([A,K,de],ge)=>s.jsxs("group",{ref:me=>{N.current[ge]=me},position:[A,K,de],children:[s.jsx("mesh",{position:[0,-.22,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),s.jsx("mesh",{position:[0,-.52,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.15,.3,8]})}),s.jsx("mesh",{position:[0,-.8,0],material:d.crimson,raycast:Y,children:s.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ge)),Ne.map((A,K)=>s.jsxs("group",{position:[A.x,4.46,0],scale:.72,children:[[-.58,.58].map((de,ge)=>s.jsx("mesh",{position:[de,1.06,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ge)),s.jsx(Kt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:d.rosewood,silkMat:d.silkMount}),s.jsx("mesh",{position:[0,0,.06],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[1.42,1.42]})}),s.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[1.42,1.42]})}),s.jsx("mesh",{position:[0,-.94,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),s.jsx("mesh",{position:[0,-1.12,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},K)),[-3.85,3.85].map((A,K)=>s.jsxs("group",{position:[A,4.82,1.78],children:[s.jsx("mesh",{position:[0,.26,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]},K)),s.jsx("pointLight",{position:[0,4.1,.8],color:"#ffa244",intensity:5.1,distance:12,decay:2})]}),s.jsxs("group",{position:[ze.x,0,ze.z],rotation:[0,ze.rotY,0],children:[s.jsx(wt,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:D("web")}),s.jsxs("group",{scale:1.06,children:[s.jsx(Jt,{parts:z.museumHall,materials:r}),s.jsx("mesh",{position:[-2.1,3.3,-3.32],material:S.webDesk,raycast:Y,children:s.jsx("planeGeometry",{args:[4.3,2.5]})}),s.jsx("mesh",{position:[-2.1,3.3,-3.22],material:d.museumGlass,raycast:Y,children:s.jsx("planeGeometry",{args:[4.34,2.54]})}),s.jsx("mesh",{position:[-7.65,3.26,-3.52],material:S.webMob,raycast:Y,children:s.jsx("planeGeometry",{args:[1.48,2.42]})}),s.jsx("mesh",{position:[-7.65,3.26,-3.42],material:d.museumGlass,raycast:Y,children:s.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:r.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:r.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:r.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:r.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:r.gardenBamboo}].map((A,K)=>s.jsxs("group",{position:A.pos,rotation:[0,K*.9,0],children:[s.jsx("mesh",{position:[0,A.h*.5,0],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[A.w,A.h]})}),s.jsx("mesh",{position:[0,A.h*.5,0],rotation:[0,Math.PI*.52,0],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[A.w,A.h]})})]},K))]})]})]})}const ia=Mo.memo(ra),la=new wo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function ca({quality:t}){const{gl:e,scene:c,camera:a}=to(),l=G.useRef(),g=G.useMemo(()=>_s(null),[]),p=G.useMemo(()=>Bs(),[]);G.useEffect(()=>{let u=!1,b=null;return new ws().load("assets/textures/jiangnan/water_ripple_normal.webp",m=>{if(u){m.dispose();return}m.wrapS=Ae,m.wrapT=Ae,m.colorSpace=Do,m.anisotropy=4,m.needsUpdate=!0,b=m,g.uniforms.uNormalMap.value=m,g.uniforms.uHasNormalMap.value=1}),()=>{u=!0,b&&b.dispose()}},[g]),G.useEffect(()=>()=>{g.dispose(),p.dispose()},[g,p]);const v=G.useMemo(()=>{if(t==="low")return null;const u=t==="high"?384:256,b=new bs(u,u,{minFilter:$t,magFilter:$t,format:Ms,depthBuffer:!0,stencilBuffer:!1}),f=new zs;f.layers.set(1);const m=new he,i=new he,y=new he,r=new wo;return{rt:b,virtualCam:f,lookDir:m,target:i,up:y,reflMatrix:r}},[t]);G.useEffect(()=>(v?(g.uniforms.uReflectMap.value=v.rt.texture,g.uniforms.uUseReflect.value=1):(g.uniforms.uReflectMap.value=null,g.uniforms.uUseReflect.value=0),()=>{v&&v.rt.dispose()}),[v,g]);const x=t==="high"?320:t==="medium"?210:120,C=G.useMemo(()=>{const u=new oo(.018,1.32),b=new Ss;b.index=u.index,b.attributes.position=u.attributes.position;const f=new Float32Array(x*3),m=new Float32Array(x);for(let i=0;i<x;i++)f[i*3+0]=(Math.random()-.5)*64,f[i*3+1]=Math.random()*26,f[i*3+2]=(Math.random()-.5)*64,m[i]=4.6+Math.random()*2.8;return b.setAttribute("aOffset",new _t(f,3)),b.setAttribute("aSpeed",new _t(m,1)),b.instanceCount=x,u.dispose(),b},[x]);return G.useEffect(()=>()=>C.dispose(),[C]),Tt(u=>{const b=u.clock.elapsedTime;g.uniforms.uTime.value=b,p.uniforms.uTime.value=b,p.uniforms.uCamPos.value.copy(a.position);const f=g.uniforms.uBoatPos.value;for(let w=0;w<3;w++){const d=bt[w];d&&d.active?f[w].set(d.x,d.z,d.dirX,d.dirZ):f[w].set(0,999,0,-1)}if(!v||!l.current)return;const{rt:m,virtualCam:i,lookDir:y,target:r,up:z,reflMatrix:h}=v;i.fov=a.fov,i.aspect=a.aspect,i.near=a.near,i.far=Math.min(a.far,135),i.updateProjectionMatrix(),i.position.set(a.position.x,-a.position.y,a.position.z),a.getWorldDirection(y),r.copy(a.position).add(y),r.y=-r.y,z.set(0,1,0).applyQuaternion(a.quaternion),z.y=-z.y,i.up.copy(z),i.lookAt(r),i.updateMatrixWorld(),i.updateMatrixWorld(!0),h.copy(la),h.multiply(i.projectionMatrix),h.multiply(i.matrixWorldInverse),g.uniforms.uReflectMatrix.value.copy(h),l.current.visible=!1;const T=e.getRenderTarget();e.setRenderTarget(m),e.clear(),e.render(c,i),e.setRenderTarget(T),l.current.visible=!0}),s.jsxs("group",{name:"CanalWaterAndRain",children:[s.jsx("mesh",{ref:l,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:g,renderOrder:1,children:s.jsx("planeGeometry",{args:[360,640,1,1]})}),s.jsx("mesh",{geometry:C,material:p,frustumCulled:!1,renderOrder:7})]})}Ws({maxConcurrent:6,maxRetries:1/0});function ua({ctrlRef:t,scrollEntered:e,onWaypointChange:c,onCruiseChange:a,onOverviewChange:l,onReady:g}){const{camera:p,gl:v}=to(),x=G.useRef({currentPos:new he(...Be.vista.pos),currentTarget:new he(...Be.vista.target),goalPos:new he(...Be.vista.pos),goalTarget:new he(...Be.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),C=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,u=()=>C()?210:250;G.useEffect(()=>{const r=()=>{if(typeof window>"u")return;const z=window.innerWidth/Math.max(1,window.innerHeight),h=z<1?Math.min(50,Math.max(43,Math.round(42/Math.pow(z,.24)))):42;Math.abs(p.fov-h)>.5&&(p.fov=h,p.updateProjectionMatrix())};return r(),window.addEventListener("resize",r),window.addEventListener("orientationchange",r),()=>{window.removeEventListener("resize",r),window.removeEventListener("orientationchange",r)}},[p]);const b=()=>{const r=x.current,z=r.goalPos.clone().sub(r.goalTarget);r.orbitRadius=Math.max(8,Math.min(u(),z.length())),r.orbitYaw=Math.atan2(z.x,z.z),r.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,z.y/r.orbitRadius)))},f=r=>{const z=Math.max(0,Math.min(1,(r.y-10)/60)),h=(C(),1),T=-84-z*95*h,w=76+z*100*h;r.z=Math.max(T,Math.min(w,r.z));const d=ce(r.z),S=r.x-d,H=Math.abs(S),_=24+z*125*h;H>_&&(r.x=d+Math.sign(S)*_);const R=Math.max(0,(Math.abs(r.x-d)-16)/22),P=R>0?4.5+R*24:2.2,o=Math.max(P,Ze(r.x,r.z)+1.6);r.y<o&&(r.y=o),r.y>155&&(r.y=155)},m=r=>{const z=Be[r]||Be.vista,h=new he(...z.pos),T=new he(...z.target);if(C()){const w=r==="overview"?1.16:r==="vista"?1.04:1.1,d=h.clone().sub(T).multiplyScalar(w);h.copy(T).add(d),r==="vista"&&(h.y=Math.max(17.2,h.y-2.6),T.y+=1.6),f(h)}return{pos:h,target:T}};G.useEffect(()=>{const{pos:r,target:z}=m("vista"),h=x.current;h.currentPos.copy(r),h.currentTarget.copy(z),h.goalPos.copy(r),h.goalTarget.copy(z),p.position.copy(r),p.lookAt(z),b()},[p]),G.useImperativeHandle(t,()=>({playEntrance:()=>{const r=x.current;r.isCruise=!1,r.isOverview=!1;const{pos:z,target:h}=m("vista");r.currentPos.set(z.x,z.y+7.8,z.z+22),r.currentTarget.set(h.x,h.y+3.6,h.z-4),r.goalPos.copy(z),r.goalTarget.copy(h),r.isFlying=!0,b()},flyTo:r=>{const{pos:z,target:h}=m(r),T=x.current;T.isCruise=!1,T.isOverview=r==="overview",T.goalPos.copy(z),T.goalTarget.copy(h),T.isFlying=!0,b()},setCruise:r=>{const z=x.current;z.isOverview=!1,z.isCruise=r,r&&(z.isFlying=!1,z.cruiseT=0)},setOverview:r=>{const z=x.current;z.isCruise=!1,z.isOverview=r;const{pos:h,target:T}=m(r?"overview":"vista");z.goalPos.copy(h),z.goalTarget.copy(T),z.isFlying=!0,b()}}),[]),G.useEffect(()=>{const r=v.domElement;r.style.cursor="grab";const z=P=>{if(!e||P.button!==0)return;const o=x.current;o.isDragging=!0,o.lastX=P.clientX,o.lastY=P.clientY,o.isFlying=!1,o.isCruise&&(o.isCruise=!1,a&&a(!1)),o.isOverview&&(o.isOverview=!1,l&&l(!1)),b(),r.style.cursor="grabbing"},h=P=>{const o=x.current;if(!o.isDragging)return;const k=P.clientX-o.lastX,N=P.clientY-o.lastY;o.lastX=P.clientX,o.lastY=P.clientY,o.orbitYaw-=k*.0052,o.orbitPitch=Math.max(.06,Math.min(1.18,o.orbitPitch+N*.0042));const U=Math.cos(o.orbitPitch);o.goalPos.set(o.goalTarget.x+Math.sin(o.orbitYaw)*U*o.orbitRadius,o.goalTarget.y+Math.sin(o.orbitPitch)*o.orbitRadius,o.goalTarget.z+Math.cos(o.orbitYaw)*U*o.orbitRadius),f(o.goalPos)},T=()=>{x.current.isDragging=!1,r.style.cursor="grab"},w=P=>{if(!e)return;P.preventDefault();const o=x.current;o.isFlying=!1,o.isCruise&&(o.isCruise=!1,a&&a(!1)),b();const k=P.deltaY<0,N=Math.min(5.5,Math.abs(P.deltaY)*.022);if(k&&o.orbitRadius<=16){const Z=o.goalTarget.clone().sub(o.goalPos);Z.y*=.25,Z.lengthSq()>1e-4&&(Z.normalize().multiplyScalar(N),o.goalPos.z+Z.z>-34&&(o.goalPos.add(Z),o.goalTarget.add(Z),o.goalPos.y=Math.max(4.6,o.goalPos.y),f(o.goalPos),b()));return}if(!k&&o.goalTarget.z<-12&&o.orbitRadius>=22){const Z=o.goalPos.clone().sub(o.goalTarget);Z.y*=.25,Z.lengthSq()>1e-4&&(Z.normalize().multiplyScalar(N),o.goalPos.add(Z),o.goalTarget.add(Z),o.goalTarget.z>-8&&(o.goalTarget.z=-8),f(o.goalPos),b());return}o.orbitRadius=Math.max(12,Math.min(u(),o.orbitRadius*(1+P.deltaY*.00105)));const U=Math.cos(o.orbitPitch);o.goalPos.set(o.goalTarget.x+Math.sin(o.orbitYaw)*U*o.orbitRadius,o.goalTarget.y+Math.sin(o.orbitPitch)*o.orbitRadius,o.goalTarget.z+Math.cos(o.orbitYaw)*U*o.orbitRadius),f(o.goalPos)};let d=0;const S=(P,o)=>Math.hypot(P.clientX-o.clientX,P.clientY-o.clientY),H=P=>{if(!e)return;const o=x.current;o.isFlying=!1,o.isCruise&&(o.isCruise=!1,a&&a(!1)),o.isOverview&&(o.isOverview=!1,l&&l(!1)),b(),P.touches.length===1?(o.isDragging=!0,o.lastX=P.touches[0].clientX,o.lastY=P.touches[0].clientY,d=0):P.touches.length>=2&&(o.isDragging=!1,d=S(P.touches[0],P.touches[1]))},_=P=>{if(!e)return;const o=x.current;if(P.touches.length>=2&&d>0){P.preventDefault();const k=S(P.touches[0],P.touches[1]),N=d/Math.max(10,k);d=k,o.orbitRadius=Math.max(9,Math.min(u(),o.orbitRadius*N));const U=Math.cos(o.orbitPitch);o.goalPos.set(o.goalTarget.x+Math.sin(o.orbitYaw)*U*o.orbitRadius,o.goalTarget.y+Math.sin(o.orbitPitch)*o.orbitRadius,o.goalTarget.z+Math.cos(o.orbitYaw)*U*o.orbitRadius),f(o.goalPos)}},R=P=>{P.touches.length<2&&(d=0),P.touches.length===0&&(x.current.isDragging=!1)};return r.addEventListener("pointerdown",z),window.addEventListener("pointermove",h),window.addEventListener("pointerup",T),r.addEventListener("wheel",w,{passive:!1}),r.addEventListener("touchstart",H,{passive:!0}),r.addEventListener("touchmove",_,{passive:!1}),r.addEventListener("touchend",R,{passive:!0}),()=>{r.removeEventListener("pointerdown",z),window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",T),r.removeEventListener("wheel",w),r.removeEventListener("touchstart",H),r.removeEventListener("touchmove",_),r.removeEventListener("touchend",R)}},[v,e,a,l]);const i=G.useMemo(()=>{const r=[new he(...Be.vista.pos),...Ft.map(h=>new he(...Be[h].pos))],z=[new he(...Be.vista.target),...Ft.map(h=>new he(...Be[h].target))];return{pos:new xo(r),look:new xo(z)}},[]),y=G.useRef(-1);return Tt((r,z)=>{const h=x.current,T=Math.min(z,.05);if(h.isCruise){h.cruiseT=(h.cruiseT+T*.022)%1,i.pos.getPointAt(h.cruiseT,h.goalPos),i.look.getPointAt(h.cruiseT,h.goalTarget);const S=Math.min(Ft.length-1,Math.floor(h.cruiseT*Ft.length));S!==y.current&&(y.current=S,c&&c(Ft[S]))}const w=h.isDragging?11.5:h.isFlying?4.4:6,d=1-Math.exp(-w*T);h.currentPos.lerp(h.goalPos,d),h.currentTarget.lerp(h.goalTarget,d),p.position.set(h.currentPos.x,h.currentPos.y,h.currentPos.z),p.lookAt(h.currentTarget)}),null}function da(){const{gl:t,scene:e,camera:c}=to(),a=G.useRef(!1);return G.useEffect(()=>{if(a.current)return;const l=setTimeout(()=>{if(!a.current){a.current=!0;try{t.compile(e,c)}catch{}}},180);return()=>clearTimeout(l)},[t,e,c]),null}class go extends Mo.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,e),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function vo({onMounted:t}){const e=G.useRef(!1);return G.useEffect(()=>{e.current||(e.current=!0,t())},[t]),null}function fa({partStatus:t,allMounted:e,coreFailed:c,onLoadProgress:a,onReady:l,onLoadIssue:g}){const p=G.useRef(!1),v=G.useRef(4),x=G.useRef(12),C=G.useRef(0),u=G.useRef(l),b=G.useRef(a),f=G.useRef(g);return G.useEffect(()=>{u.current=l,b.current=a,f.current=g},[l,a,g]),G.useEffect(()=>{const m=Ts,i=m.onProgress,y=m.onLoad,r=m.onError;return m.onProgress=(z,h,T)=>{try{typeof i=="function"&&i(z,h,T)}catch{}C.current+=1;const w=Math.max(38,T||38),d=Math.min(1,C.current/w),S=Math.min(84,10+d*74);S>x.current&&(x.current=S)},m.onLoad=()=>{try{typeof y=="function"&&y()}catch{}x.current<88&&(x.current=88)},m.onError=z=>{try{typeof r=="function"&&r(z)}catch{}},()=>{m.onProgress=i,m.onLoad=y,m.onError=r}},[]),G.useEffect(()=>{if(!t)return;let m=12;t.hills==="mounted"&&(m+=20),t.exhibits==="mounted"&&(m+=26),t.village!=="loading"&&(m+=34);const i=e?100:Math.min(92,m);i>x.current&&(x.current=i)},[t,e]),G.useEffect(()=>{const m=setInterval(()=>{if(p.current)return;const i=e?100:x.current,y=v.current,r=i-y;let z=0;e?z=Math.max(3.2,Math.min(8.5,r*.35)):r>.2?z=Math.min(r,Math.max(.8,Math.min(2.6,r*.14))):y<86&&(z=.22);const h=Math.min(e?100:94,y+z);v.current=h;const T=Math.round(h);b.current&&b.current({progress:T,loaded:C.current,total:38,active:T<100}),e&&T>=100&&!p.current&&(p.current=!0,clearInterval(m),setTimeout(()=>{u.current&&u.current()},140))},60);return()=>clearInterval(m)},[e]),G.useEffect(()=>{c&&!p.current&&f.current&&f.current("failed")},[c]),G.useEffect(()=>{const m=setTimeout(()=>{!p.current&&!c&&f.current&&f.current("slow")},32e3);return()=>clearTimeout(m)},[c]),null}function ma(t,e=1){if(typeof window>"u")return 1;const c=t==="high"?32e5:t==="medium"?24e5:145e4,a=Math.max(1,window.innerWidth*window.innerHeight),l=Math.sqrt(c/a),g=t==="high"?1.5:t==="medium"?1.35:1.25,p=window.devicePixelRatio||1,v=Math.min(p,g,l)*e;return Math.max(.95,Math.min(1.5,Number(v.toFixed(2))))}const pa=G.forwardRef(function({quality:e,paused:c,scrollEntered:a,bridgeFanFlipped:l,onReady:g,onLoadProgress:p,onLoadIssue:v,onWaypointChange:x,onCruiseChange:C,onOverviewChange:u,onHoverArtifact:b,onClickArtifact:f,onAutoDowngrade:m},i){const y=G.useRef(null),r=G.useRef(!1),[z,h]=G.useState(1),[T,w]=G.useState({hills:"loading",exhibits:"loading",village:"loading"}),[d,S]=G.useState(!1),H=G.useMemo(()=>()=>w(D=>D.hills==="mounted"?D:{...D,hills:"mounted"}),[]),_=G.useMemo(()=>()=>w(D=>D.exhibits==="mounted"?D:{...D,exhibits:"mounted"}),[]),R=G.useMemo(()=>()=>w(D=>D.village==="mounted"?D:{...D,village:"mounted"}),[]),P=G.useMemo(()=>()=>w(D=>D.hills==="failed"?D:{...D,hills:"failed"}),[]),o=G.useMemo(()=>()=>w(D=>D.exhibits==="failed"?D:{...D,exhibits:"failed"}),[]),k=G.useMemo(()=>()=>w(D=>D.village==="failed"?D:{...D,village:"failed"}),[]);G.useEffect(()=>{if(d)return;if(T.hills!=="loading"||T.exhibits!=="loading"){S(!0);return}const D=setTimeout(()=>S(!0),2200);return()=>clearTimeout(D)},[d,T.hills,T.exhibits]);const N=T.hills==="failed"||T.exhibits==="failed",U=T.hills==="mounted"&&T.exhibits==="mounted"&&T.village!=="loading";G.useImperativeHandle(i,()=>({playEntrance:()=>y.current&&y.current.playEntrance(),flyTo:D=>y.current&&y.current.flyTo(D),setCruise:D=>y.current&&y.current.setCruise(D),setOverview:D=>y.current&&y.current.setOverview(D)}));const Z=ma(e,z);return s.jsxs(ks,{dpr:Z,frameloop:c?"never":"always",shadows:!1,gl:{antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.9,far:980,position:Be.vista.pos},onCreated:({gl:D,scene:ee})=>{D.toneMapping=Ps,D.toneMappingExposure=.96,D.outputColorSpace=Pe,ee.background=new Q("#c8d4d8"),ee.fog=new js("#9fb2ba",95e-5)},children:[s.jsx(Cs,{bounds:()=>[32,54],onChange:({factor:D})=>{h(.82+D*.18)},onDecline:()=>{if(r.current||e==="low")return;r.current=!0,m&&m(e==="high"?"medium":"low")}}),s.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:D=>D.layers.enable(1)}),s.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:D=>D.layers.enable(1)}),s.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:D=>D.layers.enable(1)}),s.jsx(ua,{ctrlRef:y,scrollEntered:a,onWaypointChange:x,onCruiseChange:C,onOverviewChange:u,onReady:g}),s.jsx(ca,{quality:e}),s.jsx(da,{}),s.jsx(go,{name:"TaihuHills",onFail:P,children:s.jsxs(G.Suspense,{fallback:null,children:[s.jsx(Xs,{quality:e}),s.jsx(vo,{onMounted:H})]})}),s.jsx(go,{name:"SevenExhibits",onFail:o,children:s.jsxs(G.Suspense,{fallback:null,children:[s.jsx(ia,{bridgeFanFlipped:l,onHoverArtifact:b,onClickArtifact:f}),s.jsx(vo,{onMounted:_})]})}),d&&s.jsx(go,{name:"SuzhouVillage",onFail:k,children:s.jsxs(G.Suspense,{fallback:null,children:[s.jsx(sa,{quality:e}),s.jsx(vo,{onMounted:R})]})}),s.jsx(fa,{partStatus:T,allMounted:U,coreFailed:N,onLoadProgress:p,onReady:g,onLoadIssue:v})]})}),va=Mo.memo(pa);export{va as default};
