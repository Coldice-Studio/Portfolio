import{F as ns,I as rs,a as is,C as Q,S as tt,V as ro,M as wo,b as he,B as ls,D as Ge,d as Pe,e as Ee,f as Bo,g as jt,u as to,h as Gt,r as G,E as cs,i as Ae,k as Wo,L as qt,N as Do,P as us,l as ds,m as ke,n as oo,o as Wt,j as s,p as _t,q as et,O as gt,s as nt,t as we,v as De,T as Ho,w as fs,x as bo,y as We,z as st,A as ms,G as ps,H as $t,J as hs,K as Nt,Q as xo,U as Yo,W as Lo,X as gs,Y as To,Z as vs,$ as Io,R as Mo,a0 as xs,a1 as ys,a2 as ws,a3 as bs,a4 as Ms,a5 as zs,a6 as Ss,a7 as ks,a8 as Cs,a9 as Ps,aa as js}from"./vendor-three-BlaTOkz6.js";import{A as Ft}from"./index-CNxB0Tuw.js";let Ro=!1;function Ws({maxConcurrent:t=6,maxRetries:e=1/0}={}){if(Ro||typeof window>"u")return;Ro=!0;let i=0;const a=[],c=()=>{for(;i<t&&a.length>0;){const l=a.shift();i+=1,l(()=>{i=Math.max(0,i-1),c()})}},g=l=>{a.push(l),c()},p=l=>typeof l=="string"&&l.length>0&&!l.startsWith("data:")&&!l.startsWith("blob:"),v=(l,w)=>{if(w<=0)return l;const m=l.includes("?")?"&":"?";return`${l}${m}_r=${w}`},x=(l,w)=>{const m=Math.min(4500,800*w)+Math.round(Math.random()*350);if(typeof navigator<"u"&&navigator.onLine===!1){const r=()=>{window.removeEventListener("online",r),setTimeout(l,300)};window.addEventListener("online",r);return}setTimeout(l,m)},j=l=>{if(!l||!l.prototype||!l.prototype.load)return;const w=l.prototype.load;l.prototype.load=function(r,f,z,u){if(!p(r))return w.call(this,r,f,z,u);const M=this;let h=0;const W=()=>{g(y=>{let d=!1;const S=(_,R)=>{d||(d=!0,y(),typeof _=="function"&&_(R))},H=v(r,h);try{w.call(M,H,_=>S(f,_),z,_=>{d||(d=!0,y(),h<e?(h+=1,x(W,h)):typeof u=="function"&&u(_))})}catch(_){d||(d=!0,y(),h<e?(h+=1,x(W,h)):typeof u=="function"&&u(_))}})};W()}};j(ns),j(rs),j(is)}const J=.92,Ts=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-60,-9],[-72,-10],[-105,-17.3],[-155,-32],[-210,-50]],Rs=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-59,7.8],[-70,2.2],[-105,-5.7],[-155,-20],[-210,-38]];function Eo(t,e){if(e>=t[0][0])return t[0][1];const i=t.length-1;if(e<=t[i][0])return t[i][1];for(let a=0;a<i;a++){const c=t[a][0],g=t[a+1][0];if(e<=c&&e>=g){const p=(c-e)/(c-g),v=p<.14?.5*(p/.14)*(p/.14)*.28:p>.86?1-.5*((1-p)/.14)*((1-p)/.14)*.28:p;return t[a][1]+(t[a+1][1]-t[a][1])*v}}return t[i][1]}function Bt(t){return Eo(Ts,t)}function Dt(t){return Eo(Rs,t)}function ce(t){return .5*(Bt(t)+Dt(t))}function Ce(t){return .5*(Dt(t)-Bt(t))}function Qt(t){const i=ce(t-.6)-ce(t+.6);return Math.atan2(i,2*.6)}const Re=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function $e(t,e){const i=Math.max(0,e),a=Math.min(1,i/10),c=a*a*(3-2*a),g=Math.sin(i*t.curveFreq+t.phase)-Math.sin(t.phase),p=Math.sin(i*t.curveFreq2+t.phase2)-Math.sin(t.phase2),v=Math.max(0,(i-18)/88),x=(t.outerSweep||0)*v*v;return t.z+c*(i*t.drift+t.curveAmp*g+t.curveAmp2*p+x)}function ht(t,e){const i=Math.max(0,e);if(i>=t.length)return 0;const a=1-.24*Math.min(1,i/(t.length*.72)),c=Math.sin(i*.11+t.phase*1.3)*t.widthWave,g=Math.max(.76,t.halfW*a+c),p=34;if(i>t.length-p){const v=Math.max(0,(t.length-i)/p),x=v*v*(3-2*v);return g*x}return g}const Qe=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function zt(t,e){const i=Re[t.parentIdx],a=$e(i,t.startD),c=Math.max(0,e-t.startD),g=c*c/(c+10),p=Math.sin(c*t.freq1+t.phase)-Math.sin(t.phase),v=Math.sin(c*t.freq2+t.phase2)-Math.sin(t.phase2),x=c/78,j=(t.outerSweep||0)*x*x;return a+t.dirZ*(g*t.forkSlope)+t.bendAmp*p+t.bendAmp2*v+j}function St(t,e){if(e>=t.endD)return 0;const i=Math.max(0,e-t.startD),a=1-.22*Math.min(1,i/((t.endD-t.startD)*.72)),c=Math.max(.62,t.halfW*a+Math.sin(i*.14+t.phase)*.1),g=28;if(e>t.endD-g){const p=Math.max(0,(t.endD-e)/g),v=p*p*(3-2*p);return c*v}return c}function io(t,e){const i=Re[t.parentIdx],a=ce(i.z),c=Ce(i.z),g=zt(t,e);return{x:a+i.side*(c+e),z:g,hw:St(t,e),side:i.side,d:e}}function ct(t,e,i,a=0){const c=Re[t],g=ce(c.z),p=Ce(c.z),v=(e-g)*c.side-p;if(v>=-.8&&v<=c.length+a){const x=$e(c,Math.max(0,v)),j=ht(c,Math.max(0,v));if(j>.08&&Math.abs(i-x)<=j+a)return!0}return!1}function ut(t,e,i,a=0){const c=Qe[t],g=Re[c.parentIdx],p=ce(g.z),v=Ce(g.z),x=(e-p)*g.side-v;if(x>=c.startD-1&&x<=c.endD+a){const j=Math.max(c.startD,x),l=zt(c,j),w=St(c,j);if(w>.08&&Math.abs(i-l)<=w+a)return!0}return!1}function pt(t,e,i=0){for(let a=0;a<Re.length;a++)if(ct(a,t,e,i))return!0;for(let a=0;a<Qe.length;a++)if(ut(a,t,e,i))return!0;return!1}function Ve(t,e){const i=Bt(e),a=Dt(e);if(t>=i&&t<=a)return-1.65;const c=t>a?t-a:i-t;if(c<=72)return J;const g=Math.min(1,(c-72)/18),p=g*g*(3-2*g),v=J*(1-p)+.52*p;if(c<=190)return v;const x=Math.min(1,(c-190)/85);return v+x*x*2.8}function le(t,e,i=5.4){const a=ce(t),c=Ce(t),g=a+e*(c+i),p=Qt(t),v=(e>0?-Math.PI*.5:Math.PI*.5)-p*.75,x=Ve(g,t);return{x:g,y:x,z:t,rotY:v,side:e}}function lo(t,e=5,i=5.2){const a=ce(t.z+i),c=Ce(t.z+i);return[a-t.side*Math.min(c-1.8,3.6),e,t.z+i]}function Fs(){const e={...le(48,1,4.15),rotY:-.22},i=le(43.5,-1,2.55),a=le(26.5,1,2.45),c=le(1.5,-1,2.15),g=15,p={x:ce(g),y:0,z:g,rotY:-Qt(g),side:0},v=-14.5,x={x:ce(v),y:.92,z:v,rotY:-Qt(v),side:0},j=-43,l={x:ce(j),y:1.05,z:j,rotY:0,side:0};return{vista:{pos:[ce(60.5)+.3,5.8,60.5],target:[ce(15)-.6,3.8,-6],anchor:[ce(15),2,14]},overview:{pos:[36,96,114],target:[0,2,-24],anchor:[0,2,-24]},intel:{pos:[e.x-1.35,3.35,e.z+8.4],target:[e.x+.45,3.1,e.z+.4],anchor:[e.x,e.y,e.z],placement:e},codeVideo:{pos:lo(i,4.2,5.2),target:[i.x,3.4,i.z],anchor:[i.x,i.y,i.z],placement:i},expoVideo:{pos:lo(a,4.3,6.2),target:[a.x,3.85,a.z],anchor:[a.x,a.y,a.z],placement:a},poster:{pos:lo(c,4.9,8.2),target:[c.x,4.8,c.z],anchor:[c.x,c.y,c.z],placement:c},brochure:{pos:[p.x+.3,6.4,p.z+13.8],target:[p.x,5.6,p.z],anchor:[p.x,p.y,p.z],placement:p},linkedin:{pos:[x.x+.3,4.4,x.z+13],target:[x.x,3.7,x.z],anchor:[x.x,x.y,x.z],placement:x},web:{pos:[l.x-1.2,4.9,l.z+19.6],target:[l.x+.4,4.1,l.z-1.6],anchor:[l.x,l.y,l.z],placement:l}}}const Be=Fs(),bt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],zo=.0024,He={skyZenith:new Q("#798f99"),skyMid:new Q("#94a8b1"),skyHorizon:new Q("#b3c3ca"),fogColor:new Q("#9fb2ba"),mistColor:new Q("#b4c4cb"),waterDeep:new Q("#142523"),waterMid:new Q("#223835"),waterSkyTint:new Q("#b6cad3")},it=`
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
`;let co=null;function No(){if(co)return co;if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(255, 224, 158, 0.95)"),i.addColorStop(.24,"rgba(255, 174, 82, 0.62)"),i.addColorStop(.58,"rgba(236, 126, 44, 0.20)"),i.addColorStop(1,"rgba(220, 96, 24, 0.0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const a=new jt(t);return a.colorSpace=Pe,a.needsUpdate=!0,co=a,a}function so(t,{fogStart:e=20,fogEnd:i=305,waterDamp:a=.28,brightness:c=1.06,colorTint:g="#ffffff",plasterLift:p=1,bluestoneMap:v=null,floorBlendMaxY:x=-1,cacheKey:j="hy-ink-pbr-rain-v1"}={}){const l=t.clone();l.side=Ge,l.fog=!1,l.metalnessMap=null,l.metalness=0,l.roughness=.88,l.envMapIntensity=1.65,l.map&&(l.map.colorSpace=Pe,l.map.anisotropy=4,l.map.needsUpdate=!0),l.normalMap&&(l.normalScale=new Ee(.88,.88));const w=!!(v&&x>0);return l.customProgramCacheKey=()=>w?"hy-ink-pbr-rain-floor-v10":"hy-ink-pbr-rain-std-v10",l.onBeforeCompile=m=>{m.uniforms.uHyFogColor={value:He.fogColor},m.uniforms.uHyFogStart={value:e},m.uniforms.uHyFogEnd={value:i},m.uniforms.uHyWaterDamp={value:a},m.uniforms.uHyBrightness={value:c},m.uniforms.uHyColorTint={value:new Q(g)},m.uniforms.uHyPlasterLift={value:p},m.uniforms.uHyFloorStoneMap={value:v||l.map},m.uniforms.uHyFloorMaxY={value:w?x:-99},m.uniforms.uHyStoneTint={value:new Q("#737a78")},m.vertexShader=m.vertexShader.replace("#include <common>",`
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
        `),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
        `)},l.needsUpdate=!0,l}function As(t=null){return new tt({side:ls,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:t},uHasSkyMap:{value:t?1:0},uZenith:{value:He.skyZenith},uHorizon:{value:He.skyHorizon},uFogColor:{value:He.fogColor}},vertexShader:`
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
    `})}function at({map:t=null,baseColor:e="#ffffff",uvScale:i=1,wetnessStrength:a=.36,mossTint:c="#3d4c41",aoStrength:g=.85,aoFloor:p=.48,fogStart:v=20,fogEnd:x=305,isInstanced:j=!1,worldTriplanar:l=!1,side:w=Bo}){const m={};return j&&(m.USE_INSTANCE_SEED=""),l&&(m.USE_WORLD_TRIPLANAR=""),new tt({side:w,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uBaseColor:{value:new Q(e)},uUvScale:{value:i},uWetness:{value:a},uMossTint:{value:new Q(c)},uAoStrength:{value:g},uAoFloor:{value:p},uFogColor:{value:He.fogColor},uFogStart:{value:v},uFogEnd:{value:x}},defines:m,vertexShader:`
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

        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.0);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), fogAmt * 0.24);
        col = mix(col, uFogColor, fogAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Mt({map:t,tint:e="#5b6e56",swayAmp:i=.15,fogStart:a=20,fogEnd:c=280}){return new tt({side:Ge,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:t},uTime:{value:0},uTint:{value:new Q(e)},uSwayAmp:{value:i},uFogColor:{value:He.fogColor},uFogStart:{value:a},uFogEnd:{value:c}},vertexShader:`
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
    `})}function uo({vegColor:t="#33423d",rockColor:e="#485654",crestColor:i="#5c6a6a",rockStrength:a=.48,footMinY:c=1.5,footMaxY:g=10.5,waistMinY:p=7,waistMaxY:v=18.5,wispOpacity:x=.32,wispSpeed:j=.007,layerFade:l=.08,brushScale:w=.042}){return new tt({uniforms:{uTime:{value:0},uVegColor:{value:new Q(t)},uRockColor:{value:new Q(e)},uCrestColor:{value:new Q(i)},uRockStrength:{value:a},uFogColor:{value:He.fogColor},uCloudColor:{value:He.mistColor},uFogDensity:{value:zo},uFootMinY:{value:c},uFootMaxY:{value:g},uWaistMinY:{value:p},uWaistMaxY:{value:v},uWispOpacity:{value:x},uWispSpeed:{value:j},uLayerFade:{value:l},uBrushScale:{value:w}},vertexShader:`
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
    `})}function mt(t,{side:e=Bo,softenAmount:i=.72,fogBoost:a=1.15,shade:c=.62,desat:g=.36,paperTint:p="#d8ceb8",opacity:v=1,circularMask:x=!1}={}){return new tt({side:e,transparent:v<.99||x,depthWrite:v>=.99&&!x,uniforms:{uMap:{value:t},uFogColor:{value:He.fogColor},uFogDensity:{value:zo},uSoftenAmount:{value:i},uFogBoost:{value:a},uShade:{value:c},uDesat:{value:g},uPaperTint:{value:new Q(p)},uHover:{value:0},uOpacity:{value:v},uCircular:{value:x?1:0}},vertexShader:`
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
    `})}function fo(t,{phase:e=0,swayAmp:i=.14,softenAmount:a=.5,fogBoost:c=1.05,shade:g=.72,desat:p=.24,paperTint:v="#ded6c3"}={}){return new tt({side:Ge,uniforms:{uMap:{value:t},uTime:{value:0},uPhase:{value:e},uSwayAmp:{value:i},uFogColor:{value:He.fogColor},uFogDensity:{value:zo},uSoftenAmount:{value:a},uFogBoost:{value:c},uShade:{value:g},uDesat:{value:p},uPaperTint:{value:new Q(v)},uHover:{value:0}},vertexShader:`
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
    `})}function Ut(t=.46,e=.008,i=!0){return new tt({transparent:!0,depthWrite:!1,side:Ge,uniforms:{uTime:{value:0},uColor:{value:He.mistColor},uOpacity:{value:t},uSpeed:{value:e},uPeriodic:{value:i?1:0}},vertexShader:`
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
    `})}function Gs(t=null){return new tt({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new wo},uNormalMap:{value:t},uHasNormalMap:{value:t?1:0},uBoatPos:{value:[new ro(0,999,0,-1),new ro(0,999,0,-1),new ro(0,999,0,-1)]},uDeepColor:{value:He.waterDeep},uMidColor:{value:He.waterMid},uSkyColor:{value:He.waterSkyTint},uFogColor:{value:He.fogColor}},vertexShader:`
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
    `})}function Fo(t){const c=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],g=c.length-1,p=[],v=[],x=[],j=[],l=[];for(let r=0;r<=268;r++){const z=230+-590*(r/268),u=ce(z),M=Ce(z);for(let h=0;h<=g;h++){const W=c[h],y=u+t*(M+W);let d;h===0?d=-1.65:h===1?d=-1.25:d=Ve(y,z),p.push(y,d,z);const S=h<=1?(d-J)/2.5:W/2.5,H=z/2.5;v.push(S,H),x.push(Math.max(0,W)),j.push(1)}}const w=g+1;for(let r=0;r<268;r++)for(let f=0;f<g;f++){const z=r*w+f,u=z+1,M=z+w,h=M+1;if(f>=2&&c[f]<=136){const W=.25*(p[z*3]+p[u*3]+p[M*3]+p[h*3]),y=.25*(p[z*3+2]+p[u*3+2]+p[M*3+2]+p[h*3+2]);if(pt(W,y,.65)||pt(p[z*3],p[z*3+2],.15)||pt(p[u*3],p[u*3+2],.15)||pt(p[M*3],p[M*3+2],.15)||pt(p[h*3],p[h*3+2],.15))continue}t>0?l.push(z,u,M,u,h,M):l.push(z,M,u,u,M,h)}const m=new nt;return m.setAttribute("position",new we(p,3)),m.setAttribute("uv",new we(v,2)),m.setAttribute("aBankDist",new we(x,1)),m.setAttribute("aCreekEdge",new we(j,1)),m.setIndex(l),m.computeVertexNormals(),m}function Ao(t){const c=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],g=c.length,p=[],v=[],x=[];for(let l=0;l<=96;l++){const m=51+-83*(l/96),r=ce(m),f=Ce(m);for(let z=0;z<g;z++){const[u,M]=c[z],h=r+t*(f+u);p.push(h,M,m),v.push(z/(g-1),m/2.2)}}for(let l=0;l<96;l++){const w=51+-83*((l+.5)/96);let m=!1;for(let r=0;r<Re.length;r++){const f=Re[r];if(f.side===t&&Math.abs(w-f.z)<f.halfW+.35){m=!0;break}}if(!m)for(let r=0;r<g-1;r++){const f=l*g+r,z=f+1,u=f+g,M=u+1;t>0?x.push(f,z,u,z,M,u):x.push(f,u,z,z,u,M)}}const j=new nt;return j.setAttribute("position",new we(p,3)),j.setAttribute("uv",new we(v,2)),j.setIndex(x),j.computeVertexNormals(),j}function Ot(t,e,i){const a=Math.sin(t*127.1+e*311.7+i*74.7)*43758.5453;return a-Math.floor(a)}function eo(t,e,i){const a=Math.floor(t),c=Math.floor(e),g=t-a,p=e-c,v=g*g*(3-2*g),x=p*p*(3-2*p),j=Ot(a,c,i),l=Ot(a+1,c,i),w=Ot(a,c+1,i),m=Ot(a+1,c+1,i);return j+(l-j)*v+(w-j)*x+(j-l-w+m)*v*x}function Go(t,e,i,a=4){let c=0,g=.5,p=1;for(let v=0;v<a;v++)c+=g*eo(t*p,e*p,i+v*19.3),p*=2.04,g*=.5;return c}function mo(t,e,i,a=3){let c=0,g=.5,p=1;for(let v=0;v<a;v++){const x=eo(t*p,e*p,i+v*23.7);c+=g*(1-Math.abs(x*2-1)),p*=2.06,g*=.5}return c}function Bs(){const t=[],e=[],i=[],a=[],c=[];let g=0;const p=(r,f,z=0)=>r>Bt(f)-z&&r<Dt(f)+z,v=(r,f,z,u,M=0,h=0,W=1,y=1)=>{const d=f[0]-r[0],S=f[2]-r[2],H=z[0]-r[0],_=z[2]-r[2],R=S*H-d*_,C=R>=0?[r,f,z,u]:[r,u,z,f],o=R>=0?[M,h,W,y]:[M,y,W,h];for(let k=0;k<4;k++){const N=C[k][0],U=C[k][1],V=C[k][2],D=ce(V),ee=Ce(V),te=Math.max(0,Math.abs(N-D)-ee);t.push(N,U,V),e.push(te/2.5,V/2.5),i.push(te),a.push(o[k])}c.push(g,g+1,g+2,g,g+2,g+3),g+=4},x=(r,f,z)=>{const u=Math.max(0,Math.min(1,(z-r)/(f-r)));return u*u*(3-2*u)},j=4.15,l=78;for(let r=0;r<Re.length;r++){const f=Re[r],z=ce(f.z),u=Ce(f.z);for(const M of[-1,1])for(let h=0;h<l;h++){const W=h/l*(f.length+2.5),y=(h+1)/l*(f.length+2.5),d=z+f.side*(u+W),S=z+f.side*(u+y),H=ht(f,W),_=ht(f,y),R=$e(f,W)+M*(H>.08?H+.04:-.06),C=$e(f,y)+M*(_>.08?_+.04:-.06),o=R+M*j,k=C+M*j,N=.5*(d+S),U=.5*(R+C),V=.5*(U+.5*(o+k));let D=p(N,U,.05);if(!D){for(let ie=0;ie<Qe.length;ie++)if(ut(ie,d,R,.38)||ut(ie,S,C,.38)||ut(ie,N,U,.38)||ut(ie,N,V,.05)){D=!0;break}}if(D)continue;const ee=x(42,58,W)*(H>.08?x(.08,.45,H):0),te=x(42,58,y)*(_>.08?x(.08,.45,_):0),oe=Ve(d,R)+.008,je=Ve(S,C)+.008,re=oe*(1-ee)+.07*ee,be=je*(1-te)+.07*te,ze=Ve(S,k)+.008,Me=Ve(d,o)+.008;if(v([d,re,R],[S,be,C],[S,ze,k],[d,Me,o],0,0,1,1),W>42&&H>.14&&_>.14){const ie=R-M*Math.min(.45,H*.42),Fe=C-M*Math.min(.45,_*.42);v([d,-.22,ie],[S,-.22,Fe],[S,be,C],[d,re,R],0,0,0,0)}}}const w=58;for(let r=0;r<Qe.length;r++){const f=Qe[r],z=Re[f.parentIdx],u=ce(z.z),M=Ce(z.z);for(const h of[-1,1])for(let W=0;W<w;W++){const y=f.startD+W/w*(f.endD+2.5-f.startD),d=f.startD+(W+1)/w*(f.endD+2.5-f.startD),S=u+z.side*(M+y),H=u+z.side*(M+d),_=St(f,y),R=St(f,d),C=zt(f,y)+h*(_>.08?_+.04:-.06),o=zt(f,d)+h*(R>.08?R+.04:-.06),k=C+h*j,N=o+h*j,U=.5*(S+H),V=.5*(C+o),D=.5*(V+.5*(k+N));let ee=p(U,V,.05);if(!ee){for(let Fe=0;Fe<Re.length;Fe++)if(ct(Fe,S,C,.38)||ct(Fe,H,o,.38)||ct(Fe,U,V,.38)||ct(Fe,U,D,.05)){ee=!0;break}}if(ee)continue;const te=x(42,58,y)*(_>.08?x(.08,.42,_):0),oe=x(42,58,d)*(R>.08?x(.08,.42,R):0),je=Ve(S,C)+.008,re=Ve(H,o)+.008,be=je*(1-te)+.07*te,ze=re*(1-oe)+.07*oe,Me=Ve(H,N)+.008,ie=Ve(S,k)+.008;if(v([S,be,C],[H,ze,o],[H,Me,N],[S,ie,k],0,0,1,1),y>42&&_>.14&&R>.14){const Fe=C-h*Math.min(.4,_*.42),Ne=o-h*Math.min(.4,R*.42);v([S,-.22,Fe],[H,-.22,Ne],[H,ze,o],[S,be,C],0,0,0,0)}}}const m=new nt;return m.setAttribute("position",new we(t,3)),m.setAttribute("uv",new we(e,2)),m.setAttribute("aBankDist",new we(i,1)),m.setAttribute("aCreekEdge",new we(a,1)),m.setIndex(c),m.computeVertexNormals(),m}function Ds(){const t=[],e=[],i=[];let a=0;const c=(z,u,M,h,W=0)=>{let y=[z,u,M,h];if(W!==0){const d=u[0]-z[0],S=u[1]-z[1],H=M[0]-z[0],_=M[1]-z[1];(d*_-S*H)*W<0&&(y=[z,h,M,u])}for(let d=0;d<4;d++)t.push(y[d][0],y[d][1],y[d][2]),e.push((y[d][0]+y[d][2])*.36,y[d][1]*.45);i.push(a,a+1,a+2,a,a+2,a+3),a+=4},g=(z,u,M,h)=>{const W=u[0]-z[0],y=u[2]-z[2],d=M[0]-z[0],S=M[2]-z[2],_=y*d-W*S>=0?[z,u,M,h]:[z,h,M,u];for(let R=0;R<4;R++)t.push(_[R][0],_[R][1],_[R][2]),e.push(_[R][0]*.42,_[R][2]*.42);i.push(a,a+1,a+2,a,a+2,a+3),a+=4},p=(z,u,M,h,W,y)=>{g([z,h,W],[z,h,y],[u,h,y],[u,h,W]),c([z,M,y],[u,M,y],[u,h,y],[z,h,y]),c([u,M,W],[z,M,W],[z,h,W],[u,h,W]),c([u,M,y],[u,M,W],[u,h,W],[u,h,y]),c([z,M,W],[z,M,y],[z,h,y],[z,h,W])},v=36,x=.28,j=44,l=-1.25,w=.945;for(let z=0;z<Re.length;z++){const u=Re[z],M=ce(u.z),h=Ce(u.z),W=Math.min(u.length,j);for(const k of[-1,1])for(let N=0;N<v;N++){const U=N/v*W,V=(N+1)/v*W,D=M+u.side*(h+U),ee=M+u.side*(h+V),te=$e(u,U)+k*ht(u,U),oe=$e(u,V)+k*ht(u,V),je=te+k*x,re=oe+k*x,be=.5*(D+ee),ze=.5*(te+oe);let Me=!1;for(let ie=0;ie<Qe.length;ie++)if(ut(ie,D,te,.32)||ut(ie,ee,oe,.32)||ut(ie,be,ze,.32)){Me=!0;break}Me||(c([D,l,te],[ee,l,oe],[ee,w,oe],[D,w,te],-k),g([D,w,te],[ee,w,oe],[ee,w,re],[D,w,je]))}const y=M+u.side*(h+.35),d=M+u.side*(h+2.85),S=Math.min(y,d),H=Math.max(y,d),_=ht(u,1.5)+1.25,R=$e(u,1.5),C=12,o=.96;for(let k=0;k<C;k++){const N=k/C,U=(k+1)/C,V=R-_+N*_*2,D=R-_+U*_*2,ee=.5*(N+U),te=Math.sin(ee*Math.PI),oe=J+.04+te*o,je=.28+(1-te)*.22;p(S,H,oe-je,oe,V,D),p(S,S+.22,oe,oe+.54,V,D),p(H-.22,H,oe,oe+.54,V,D)}}const m=24,r=.24;for(let z=0;z<Qe.length;z++){const u=Qe[z],M=Re[u.parentIdx],h=ce(M.z),W=Ce(M.z),y=Math.min(u.endD,j);if(!(y<=u.startD+1))for(const d of[-1,1])for(let S=0;S<m;S++){const H=u.startD+S/m*(y-u.startD),_=u.startD+(S+1)/m*(y-u.startD),R=h+M.side*(W+H),C=h+M.side*(W+_),o=zt(u,H)+d*St(u,H),k=zt(u,_)+d*St(u,_),N=o+d*r,U=k+d*r,V=.5*(R+C),D=.5*(o+k);let ee=!1;for(let te=0;te<Re.length;te++)if(ct(te,R,o,.32)||ct(te,C,k,.32)||ct(te,V,D,.32)){ee=!0;break}ee||(c([R,l,o],[C,l,k],[C,w-.015,k],[R,w-.015,o],-d),g([R,w-.015,o],[C,w-.015,k],[C,w-.015,U],[R,w-.015,N]))}}const f=new nt;return f.setAttribute("position",new we(t,3)),f.setAttribute("uv",new we(e,2)),f.setIndex(i),f.computeVertexNormals(),f}function Hs(){return new tt({uniforms:{uTime:{value:0},uFogColor:{value:new Q(He.mist)}},vertexShader:`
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
        float outerFade = smoothstep(140.0, 225.0, rad);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.02);
        float fogFinal = clamp(max(hFog, outerFade * 0.90), 0.0, 0.95);
        col = mix(col, uFogColor, fogFinal);

        gl_FragColor = vec4(col, 1.0);
      }
    `,depthWrite:!0,transparent:!1})}function po({radius:t=210,radialDepth:e=46,segsTheta:i=104,segsR:a=8,baseY:c=-2.2,centerZ:g=-35,frontPeakH:p=36,sidePeakH:v=22,backPeakH:x=24,peaks:j=[],noiseAmp:l=5.2,ridgeAmp:w=3.8,seed:m=11}){const r=[],f=[],z=[],u=new Float32Array(i+1);for(let R=0;R<=i;R++){const C=R===i?0:R/i*Math.PI*2,o=Math.cos(C),k=Math.sin(C),N=Math.pow(Math.max(0,o),1.6),U=Math.pow(Math.max(0,-o),1.4),V=Math.pow(Math.abs(k),1.4);let D=v*V+p*.44*N+x*.72*U+5.5;for(let re=0;re<j.length;re++){const be=j[re];let ze=C-be.ang;for(;ze>Math.PI;)ze-=Math.PI*2;for(;ze<-Math.PI;)ze+=Math.PI*2;const Me=ze<0?1:be.skew||.86,ie=ze*Me/be.w;D+=be.h*Math.exp(-ie*ie*.5)}const ee=Math.sin(C*3+m*1.1)*(l*.42)+Math.cos(C*5-m*.7)*(l*.3)+Math.sin(C*7+m*2.3)*(l*.18),te=(Go(o*3.2+m*.3,k*3.2-m*.2,m,4)-.5)*(l*1.45),oe=(mo(o*6.2+1.2,k*6.2-.9,m+31,3)-.45)*(w*1.25),je=(mo(o*14-.8,k*14+1.4,m+73,2)-.48)*(w*.42);u[R]=Math.max(3.5,D+ee+te+oe+je)}for(let R=0;R<=a;R++){const C=R/a,o=(C-.5)*e,k=Math.pow(Math.sin(C*Math.PI),.76);for(let N=0;N<=i;N++){const U=N===i?0:N/i*Math.PI*2,V=Math.cos(U),D=Math.sin(U),ee=Math.sin(U*4+m)*(e*.22)+(eo(V*3.2+m,D*3.2,m)-.5)*(e*.18),te=t+o+ee,oe=te*D,je=g-te*V,re=u[N],be=(Go(V*5.2+C*1.4,D*5.2-C*1.1,m+53,3)-.5)*2,ze=(mo(V*7.5+C*1.8,D*7.5,m+89,2)-.45)*(w*.85),Me=Math.max(0,re*k+(be*1.9+ze)*k),ie=c+Me;r.push(oe,ie,je);const Fe=Math.max(0,Math.min(1,Me/Math.max(4,re))),Ne=Math.max(0,Math.min(1,.5-be*.52)),A=Math.max(.52,Math.min(1,.7+Fe*.26-Math.max(0,-be)*.16));f.push(Fe,Ne,A)}}const M=i+1;for(let R=0;R<a;R++)for(let C=0;C<i;C++){const o=R*M+C,k=o+1,N=o+M,U=N+1;z.push(o,k,N,k,U,N)}const h=new nt;h.setAttribute("position",new we(r,3)),h.setAttribute("color",new we(f,3)),h.setIndex(z),h.computeVertexNormals();const W=[],y=[],d=[],S=Math.max(7.5,p*.28),H=Math.max(8,Math.round(2*Math.PI*t/96));for(let R=0;R<=i;R++){const C=R===i?0:R/i*Math.PI*2,o=Math.cos(C),k=Math.sin(C),N=Math.sin(C*4+m)*(e*.22)+(eo(o*3.2+m,k*3.2,m)-.5)*(e*.18),U=t+N,V=U*k,D=g-U*o,ee=c+u[R],te=R/i*H;W.push(V,ee-S*.34,D),y.push(te,0),W.push(V,ee+S*.66,D),y.push(te,1)}for(let R=0;R<i;R++){const C=R*2,o=C+1,k=C+2,N=C+3;d.push(C,k,o,o,k,N)}const _=new nt;return _.setAttribute("position",new we(W,3)),_.setAttribute("uv",new we(y,2)),_.setIndex(d),_.computeVertexNormals(),{geo:h,canopyGeo:_}}function ho(t,e,i,a=-30,c=72){const g=[],p=[],v=[];for(let j=0;j<=c;j++){const l=j/c,w=l*Math.PI*2,m=Math.sin(w)*t,r=a-Math.cos(w)*t;g.push(m,e,r),p.push(l,0),g.push(m,i,r),p.push(l,1)}for(let j=0;j<c;j++){const l=j*2,w=l+1,m=l+2,r=l+3;v.push(l,m,w,w,m,r)}const x=new nt;return x.setAttribute("position",new we(g,3)),x.setAttribute("uv",new we(p,2)),x.setIndex(v),x}function Ys(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#525b5a",e.fillRect(0,0,512,512);const i=32,a=12,c=512/i,g=512/a;let p=137;const v=()=>(p=p*16807%2147483647,(p-1)/2147483646);for(let l=0;l<i;l++){const w=l%2*(g*.5);for(let m=-1;m<=a;m++){const r=m*g+w,f=l*c,z=Math.round((v()-.5)*26),u=82+z,M=91+z,h=90+z;e.fillStyle=`rgb(${u},${M},${h})`,e.fillRect(r+1,f+1,g-2,c-2)}}e.strokeStyle="rgba(42, 48, 47, 0.55)",e.lineWidth=1.2;for(let l=0;l<=i;l++)e.beginPath(),e.moveTo(0,l*c),e.lineTo(512,l*c),e.stroke();for(let l=0;l<48;l++){const w=v()*512,m=3+v()*14,r=110+v()*340,f=e.createLinearGradient(0,0,0,r);f.addColorStop(0,`rgba(28, 34, 34, ${.14+v()*.16})`),f.addColorStop(1,"rgba(28, 34, 34, 0)"),e.fillStyle=f,e.fillRect(w,0,m,r)}const x=e.createLinearGradient(0,360,0,512);x.addColorStop(0,"rgba(52, 66, 52, 0)"),x.addColorStop(1,"rgba(42, 56, 44, 0.42)"),e.fillStyle=x,e.fillRect(0,360,512,152);const j=new jt(t);return j.colorSpace=Pe,j.wrapS=Ae,j.wrapT=Ae,j.anisotropy=4,j.needsUpdate=!0,j}function Ls(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#22292b",e.fillRect(0,0,512,512);const i=28,a=512/i;for(let x=0;x<i;x++){const j=x*a,l=e.createLinearGradient(j,0,j+a,0);l.addColorStop(0,"#171c1e"),l.addColorStop(.32,"#2f383a"),l.addColorStop(.55,"#3d474a"),l.addColorStop(.85,"#1f2628"),l.addColorStop(1,"#141819"),e.fillStyle=l,e.fillRect(j,0,a+.5,512)}const c=14,g=512/c;for(let x=0;x<c;x++){const j=x*g;e.fillStyle="rgba(12, 16, 17, 0.52)",e.fillRect(0,j,512,3),e.fillStyle="rgba(105, 118, 122, 0.14)",e.fillRect(0,j+3,512,2)}const p=e.createLinearGradient(0,410,0,512);p.addColorStop(0,"rgba(44, 58, 48, 0)"),p.addColorStop(1,"rgba(38, 52, 42, 0.34)"),e.fillStyle=p,e.fillRect(0,410,512,102);const v=new jt(t);return v.colorSpace=Pe,v.wrapS=Ae,v.wrapT=Ae,v.anisotropy=4,v.needsUpdate=!0,v}function Is(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#1c2020",e.fillRect(0,0,256,256),e.fillStyle="#3a403f",e.fillRect(18,18,220,238),e.fillStyle="#121515",e.beginPath(),e.moveTo(42,256),e.lineTo(42,118),e.arc(128,118,86,Math.PI,0,!1),e.lineTo(214,256),e.closePath(),e.fill(),e.strokeStyle="rgba(86, 78, 66, 0.72)",e.lineWidth=4;for(let a=70;a<=186;a+=29)e.beginPath(),e.moveTo(a,78),e.lineTo(a,248),e.stroke();for(let a=104;a<=232;a+=32)e.beginPath(),e.moveTo(48,a),e.lineTo(208,a),e.stroke();const i=new jt(t);return i.colorSpace=Pe,i.anisotropy=4,i.needsUpdate=!0,i}function Es(t,e,i,a=.24){const v=[],x=[],j=[],l=[];for(let r=0;r<3;r++){const f=r/2,z=t+(e-t)*f,u=i*Math.pow(1-f,1.55);for(let M=0;M<8;M++){const h=M/8*Math.PI*2,W=(M+1)/8*Math.PI*2;for(let y=0;y<2;y++){const d=y/2,S=Math.cos(h),H=Math.sin(h),_=Math.cos(W),R=Math.sin(W),C=S+(_-S)*d,o=H+(R-H)*d,k=Math.pow(1-Math.sin(d*Math.PI),1.6),N=a*f*f*k,U=z*(1+.065*f*f*k);v.push(C*U,u+N,o*U),x.push((M+d)*1,f*1);const V=.78+.22*(1-f);j.push(V,V,V)}}}const w=8*2;for(let r=0;r<2;r++)for(let f=0;f<w;f++){const z=(f+1)%w,u=r*w+f,M=r*w+z,h=(r+1)*w+f,W=(r+1)*w+z;l.push(u,h,M,M,h,W)}const m=new nt;return m.setAttribute("position",new we(v,3)),m.setAttribute("uv",new we(x,2)),m.setAttribute("color",new we(j,3)),m.setIndex(l),m.computeVertexNormals(),m}function Ns({position:t=[-62,10.6,-232]}){const e=G.useMemo(()=>{const c=Ys(),g=Ls(),p=Is(),v=at({map:c,baseColor:"#c8cfcd",uvScale:2,wetnessStrength:.18,aoStrength:.48,aoFloor:.56,fogStart:85,fogEnd:295}),x=at({map:g,baseColor:"#cfd8da",uvScale:1,wetnessStrength:.22,aoStrength:.52,aoFloor:.5,fogStart:85,fogEnd:295,side:Ge}),j=at({map:p,baseColor:"#d8dcd8",uvScale:1,wetnessStrength:.1,aoStrength:.4,aoFloor:.55,fogStart:85,fogEnd:295}),l=at({baseColor:"#202728",wetnessStrength:.16,aoStrength:.45,aoFloor:.52,fogStart:85,fogEnd:295}),w=at({map:c,baseColor:"#9aa2a0",uvScale:3,wetnessStrength:.2,aoStrength:.5,aoFloor:.54,fogStart:85,fogEnd:295});return{body:v,eave:x,door:j,trim:l,podium:w,textures:[c,g,p]}},[]);G.useEffect(()=>()=>{e.body.dispose(),e.eave.dispose(),e.door.dispose(),e.trim.dispose(),e.podium.dispose(),e.textures.forEach(c=>c.dispose())},[e]);const i=(c,g=1)=>{if(!c.attributes.color){const p=new Float32Array(c.attributes.position.count*3).fill(g);c.setAttribute("color",new bo(p,3))}return c},a=G.useMemo(()=>{const c=[],g=i(new De(3.85,4.35,3.6,8),.9);g.translate(0,-1.6,0),c.push({geo:g,mat:e.podium});const p=i(new De(3.25,3.65,1.05,8),.96);p.translate(0,.52,0),c.push({geo:p,mat:e.podium});let v=1;const x=7;for(let m=0;m<x;m++){const r=m/(x-1),f=2.68*Math.pow(.875,m),z=2.85*Math.pow(.905,m),u=f*(1.56-.05*r),M=.88*Math.pow(.92,m),h=i(new De(f*.96,f,z,8),.96);if(h.translate(0,v+z*.5,0),c.push({geo:h,mat:e.body}),m>0){const d=i(new De(f*1.14,f*1.08,.24,8),.86);d.translate(0,v+.12,0),c.push({geo:d,mat:e.trim})}for(let d=0;d<8;d++){const S=d/8*Math.PI*2+Math.PI/8,H=f*.94,_=f*.34,R=z*.58,C=i(new oo(_,R),.95);C.rotateY(-S+Math.PI/2),C.translate(Math.cos(S)*H,v+R*.48,Math.sin(S)*H),c.push({geo:C,mat:e.door})}const W=i(new De(f*1.18,f*1.02,.28,8),.74);W.translate(0,v+z-.12,0),c.push({geo:W,mat:e.trim});const y=Es(f*.86,u,M,.28*Math.pow(.92,m));y.translate(0,v+z-.08,0),c.push({geo:y,mat:e.eave}),v+=z+M*.52}const j=i(new De(.46,.86,.56,8),.92);j.translate(0,v+.16,0),c.push({geo:j,mat:e.trim});const l=i(new De(.055,.18,4.4,8),.85);l.translate(0,v+2.45,0),c.push({geo:l,mat:e.trim}),[.95,1.55,2.15].forEach((m,r)=>{const f=i(new Ho(.28-r*.05,.045,6,12),.88);f.rotateX(Math.PI/2),f.translate(0,v+m,0),c.push({geo:f,mat:e.trim})});const w=i(new fs(.14,8,8),.92);return w.translate(0,v+4.72,0),c.push({geo:w,mat:e.trim}),c},[e]);return G.useEffect(()=>()=>{a.forEach(c=>c.geo.dispose())},[a]),s.jsx("group",{position:t,name:"DistantSuzhouPagoda",children:a.map((c,g)=>s.jsx("mesh",{geometry:c.geo,material:c.mat,castShadow:!1,receiveShadow:!1},g))})}function Us(){const t=[],e=[],i=[],a=[{ang:0,lean:.18,h:.34,w:.055,ox:0,oz:0},{ang:1.25,lean:.24,h:.28,w:.05,ox:.09,oz:.05},{ang:2.52,lean:.22,h:.38,w:.058,ox:-.08,oz:.06},{ang:3.78,lean:.26,h:.25,w:.048,ox:-.06,oz:-.08},{ang:5.02,lean:.2,h:.31,w:.052,ox:.07,oz:-.07}];let c=0;for(let p=0;p<a.length;p++){const v=a[p],x=Math.cos(v.ang),j=Math.sin(v.ang),l=-j,w=x,m=v.w*.5,r=v.h*.52,f=v.lean*.38;t.push(v.ox-l*m,0,v.oz-w*m,v.ox+l*m,0,v.oz+w*m,v.ox+x*f-l*m*.65,r,v.oz+j*f-w*m*.65,v.ox+x*f+l*m*.65,r,v.oz+j*f+w*m*.65,v.ox+x*v.lean,v.h,v.oz+j*v.lean),e.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),i.push(c+0,c+1,c+2,c+1,c+3,c+2,c+2,c+3,c+4),c+=5}const g=new nt;return g.setAttribute("position",new we(t,3)),g.setAttribute("color",new we(e,3)),g.setIndex(i),g.computeVertexNormals(),g}function Os(){return new tt({side:Ge,uniforms:{uTime:{value:0},uRootColor:{value:new Q("#1c261c")},uTipColor:{value:new Q("#3c4d39")},uDryTipColor:{value:new Q("#515c45")},uFogColor:{value:He.fogColor}},vertexShader:`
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
    `})}function Vs(t,e){const i=t==="low",a=Us(),c=[];let g=20261221;const p=()=>{g=g+1831565813|0;let r=Math.imul(g^g>>>15,1|g);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296},v=i?130:280;for(let r=0;r<v;r++){const f=r%2===0?-1:1,u=p()<.68?48+p()*16.5:64.5+p()*14,M=.75+Math.pow(p(),.85)*24.5;if(u<51.5&&M>2.2&&M<19.5&&p()<.62)continue;const h=ce(u),W=Ce(u),y=h+f*(W+M),d=.85+p()*.95;c.push({x:y,y:J-.02,z:u,rotY:p()*Math.PI*2,sx:d,sy:d*(.85+p()*.55),sz:d,seed:p()})}const x=i?65:150;for(let r=0;r<x;r++){const f=r%2===0?-1:1,z=54-p()*145,u=46+p()*12,M=ce(z),h=Ce(z),W=M+f*(h+u),y=1.05+p()*1.1;c.push({x:W,y:Ve(W,z)-.02,z,rotY:p()*Math.PI*2,sx:y,sy:y*(.9+p()*.55),sz:y,seed:p()})}const j=i?120:340;for(let r=0;r<j;r++){const f=r%2===0?-1:1,z=95-p()*255,u=60+Math.pow(p(),.82)*88,M=ce(z),h=Ce(z),W=M+f*(h+u),y=1.65+p()*1.85;c.push({x:W,y:Ve(W,z)-.04,z,rotY:p()*Math.PI*2,sx:y*1.25,sy:y*(.75+p()*.55),sz:y*1.25,seed:p()})}const l=new Float32Array(c.length);for(let r=0;r<c.length;r++)l[r]=c[r].seed;a.setAttribute("aSeed",new _t(l,1));const w=new et(a,e,c.length);w.frustumCulled=!1,w.castShadow=!1,w.receiveShadow=!1;const m=new gt;for(let r=0;r<c.length;r++){const f=c[r];m.position.set(f.x,f.y,f.z),m.rotation.set(0,f.rotY,0),m.scale.set(f.sx,f.sy,f.sz),m.updateMatrix(),w.setMatrixAt(r,m.matrix)}return w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere(),{mesh:w,geo:a}}function Zs({quality:t}){const{gl:e,scene:i}=to(),a=Gt({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",canopyBand:"assets/textures/jiangnan/mountain_canopy_band.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});G.useMemo(()=>{a.skyMap.colorSpace=Pe,a.skyMap.mapping=cs,a.skyMap.wrapS=Ae,a.skyMap.wrapT=Wo,a.skyMap.generateMipmaps=!1,a.skyMap.minFilter=qt,a.skyMap.magFilter=qt,a.skyMap.needsUpdate=!0,a.canopyBand.colorSpace=Pe,a.canopyBand.wrapS=Ae,a.canopyBand.wrapT=Wo,a.canopyBand.needsUpdate=!0,[a.riceMap,a.pondMap].forEach(r=>{r.colorSpace=Pe,r.wrapS=Ae,r.wrapT=Ae,r.anisotropy=4,r.needsUpdate=!0}),a.pondMask.colorSpace=Do,a.pondMask.wrapS=Ae,a.pondMask.wrapT=Ae,a.pondMask.anisotropy=4,a.pondMask.needsUpdate=!0},[a]),G.useEffect(()=>{if(!e||!i||!a.skyMap)return;const r=new us(e);r.compileEquirectangularShader();const f=r.fromEquirectangular(a.skyMap),z=i.environment;return i.environment=f.texture,i.environmentIntensity=1.18,r.dispose(),()=>{i.environment===f.texture&&(i.environment=z||null),f.dispose()}},[e,i,a.skyMap]);const c=G.useMemo(()=>As(a.skyMap),[a.skyMap]);G.useEffect(()=>()=>c.dispose(),[c]);const g=G.useMemo(()=>Os(),[]),p=G.useMemo(()=>Vs(t,g),[t,g]),v=G.useMemo(()=>({west:Fo(-1),east:Fo(1),curbWest:Ao(-1),curbEast:Ao(1),sideGroundCollar:Bs(),sideQuaysAndBridges:Ds()}),[]),x=G.useMemo(()=>{[a.street,a.cobble,a.grass,a.map,a.normalMap,a.roughnessMap].forEach(f=>{f.wrapS=Ae,f.wrapT=Ae,f.anisotropy=4,f.needsUpdate=!0}),a.street.colorSpace=Pe,a.cobble.colorSpace=Pe,a.grass.colorSpace=Pe,a.map.colorSpace=Pe;const r=new ds({map:a.street,roughness:.32,metalness:0,clearcoat:.18,clearcoatRoughness:.32,envMapIntensity:1.32,fog:!1,transparent:!1,depthWrite:!0,side:Ge});return r.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v21",r.onBeforeCompile=f=>{f.uniforms.uRoadFogColor={value:He.fogColor},f.uniforms.uCobbleMap={value:a.cobble},f.uniforms.uGrassMap={value:a.grass},f.uniforms.uRiceMap={value:a.riceMap},f.uniforms.uPondMap={value:a.pondMap},f.uniforms.uPondMask={value:a.pondMask},f.vertexShader=f.vertexShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[a]),j=G.useMemo(()=>{const r=new ke({color:"#adb3ad",map:a.map,normalMap:a.normalMap,normalScale:new Ee(1,1),roughnessMap:a.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Ge});return r.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",r.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`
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
          `)},r.needsUpdate=!0,r},[a]),l=G.useMemo(()=>{const r=po({radius:248,radialDepth:76,segsTheta:200,segsR:12,baseY:-2.8,centerZ:-30,frontPeakH:18,sidePeakH:19,backPeakH:18,noiseAmp:6.8,ridgeAmp:6.2,seed:13,peaks:[{ang:-.52,h:25,w:.21,skew:.76},{ang:.48,h:22,w:.23,skew:.82},{ang:-1.45,h:17,w:.3,skew:.88},{ang:1.52,h:17.5,w:.28,skew:.86},{ang:2.75,h:15,w:.34,skew:.9},{ang:-2.6,h:15,w:.36,skew:.88}]}),f=po({radius:332,radialDepth:92,segsTheta:200,segsR:12,baseY:-3,centerZ:-30,frontPeakH:34,sidePeakH:27,backPeakH:26,noiseAmp:8.4,ridgeAmp:7.4,seed:29,peaks:[{ang:-.18,h:35,w:.19,skew:.74},{ang:.38,h:29,w:.22,skew:.8},{ang:-.95,h:24,w:.25,skew:.85},{ang:1.15,h:24.5,w:.26,skew:.84},{ang:-2.05,h:21,w:.32,skew:.9},{ang:2.25,h:21.5,w:.3,skew:.88}]}),z=po({radius:425,radialDepth:108,segsTheta:168,segsR:10,baseY:-3.2,centerZ:-30,frontPeakH:52,sidePeakH:38,backPeakH:34,noiseAmp:9.8,ridgeAmp:8.2,seed:47,peaks:[{ang:.12,h:42,w:.2,skew:.76},{ang:-.58,h:35,w:.23,skew:.82},{ang:.88,h:30,w:.26,skew:.86},{ang:-1.65,h:26,w:.32,skew:.88},{ang:1.78,h:26.5,w:.32,skew:.9},{ang:3.02,h:25,w:.36,skew:.88}]}),u=uo({vegColor:"#23332d",rockColor:"#3a4845",crestColor:"#4c5c59",rockStrength:.42,footMinY:-1,footMaxY:13,waistMinY:12,waistMaxY:24,wispOpacity:.58,wispSpeed:.004,layerFade:.14,brushScale:.036}),M=uo({vegColor:"#374a4d",rockColor:"#4f6266",crestColor:"#63767b",rockStrength:.32,footMinY:0,footMaxY:18,waistMinY:16,waistMaxY:32,wispOpacity:.64,wispSpeed:.0035,layerFade:.38,brushScale:.03}),h=uo({vegColor:"#53676e",rockColor:"#677b82",crestColor:"#7c8f96",rockStrength:.2,footMinY:2,footMaxY:24,waistMinY:22,waistMaxY:42,wispOpacity:.72,wispSpeed:.003,layerFade:.62,brushScale:.024});return[{geo:r.geo,canopyGeo:null,mat:u,canopyMat:null,pos:[0,0,0]},{geo:f.geo,canopyGeo:null,mat:M,canopyMat:null,pos:[0,0,0]},{geo:z.geo,canopyGeo:null,mat:h,canopyMat:null,pos:[0,0,0]}]},[a.canopyBand]),w=G.useMemo(()=>Hs(),[]);G.useEffect(()=>()=>{w.dispose(),v.sideGroundCollar.dispose(),v.sideQuaysAndBridges.dispose()},[w,v]);const m=G.useMemo(()=>{const r={geo:ho(148,.5,18,-28,64),mat:Ut(.04,.005,!0)},f={geo:ho(274,1.5,29,-30,72),mat:Ut(.22,.0055,!0)},z={geo:ho(358,3,40,-30,72),mat:Ut(.26,-.0045,!0)},u={geo:new oo(110,22),mat:Ut(.58,.009,!1),pos:[0,9.5,-142]};return[r,f,z,u]},[]);return G.useEffect(()=>()=>{m.forEach(r=>{r.geo.dispose(),r.mat.dispose()})},[m]),Wt(r=>{const f=r.clock.elapsedTime;c.uniforms.uTime.value=f,g.uniforms.uTime.value=f,w.uniforms.uTime.value=f;for(let z=0;z<l.length;z++)l[z].mat.uniforms.uTime.value=f;for(let z=0;z<m.length;z++)m[z].mat.uniforms.uTime.value=f}),s.jsxs("group",{name:"TaihuHillsAndSky",children:[s.jsx("mesh",{material:c,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:r=>r.layers.enable(1),children:s.jsx("sphereGeometry",{args:[90,32,20]})}),s.jsx("mesh",{geometry:v.west,material:x,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),s.jsx("mesh",{geometry:v.east,material:x,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),s.jsx("mesh",{geometry:v.curbWest,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),s.jsx("mesh",{geometry:v.curbEast,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),s.jsx("mesh",{geometry:v.sideGroundCollar,material:x,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),s.jsx("mesh",{geometry:v.sideQuaysAndBridges,material:j,castShadow:!1,receiveShadow:!1,onUpdate:r=>r.layers.enable(1)}),s.jsx("primitive",{object:p.mesh}),l.map((r,f)=>s.jsxs("group",{position:r.pos,children:[s.jsx("mesh",{geometry:r.geo,material:r.mat,castShadow:!1,receiveShadow:!1,onUpdate:z=>z.layers.enable(1)}),r.canopyGeo&&r.canopyMat&&s.jsx("mesh",{geometry:r.canopyGeo,material:r.canopyMat,castShadow:!1,receiveShadow:!1,renderOrder:2,onUpdate:z=>z.layers.enable(1)})]},f)),m.map((r,f)=>s.jsx("mesh",{geometry:r.geo,material:r.mat,position:r.pos||[0,0,0],castShadow:!1,receiveShadow:!1,renderOrder:3},f)),s.jsx(Ns,{position:[-62,10.6,-232]})]})}const Ie="assets/draco/";function yo(t){let e=null;return t.traverse(i=>{!e&&i.isMesh&&i.geometry&&(e={geometry:i.geometry,material:i.material})}),e}function Xs(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Js(t=1,e=1,i=2,a=!1){const c=[],g=[],p=[];let j=0;for(let w=0;w<i;w++){const m=w/i*Math.PI+(w===1?.14:0),r=Math.cos(m),f=Math.sin(m);for(let u=0;u<=4;u++){const M=u/4,h=M*e;for(let W=0;W<=4;W++){const y=W/4,d=(y-.5)*t,S=Math.sin(y*Math.PI)*.12*t+Math.sin(M*Math.PI)*.06*e,H=d*r-S*f,_=d*f+S*r;c.push(H,h,_),g.push(y,M)}}const z=5;for(let u=0;u<4;u++)for(let M=0;M<4;M++){const h=j+u*z+M,W=h+1,y=h+z,d=y+1;p.push(h,W,y,W,d,y)}j+=5*5}if(a){const m=[{baseY:e*.48,domeH:e*.24,span:t*1.02,rot:0},{baseY:e*.66,domeH:e*.22,span:t*.86,rot:.78}];for(const r of m){const f=Math.cos(r.rot),z=Math.sin(r.rot);for(let M=0;M<=4;M++){const h=M/4;for(let W=0;W<=4;W++){const y=W/4,d=(y-.5)*r.span,S=(h-.5)*r.span,H=d*f-S*z,_=d*z+S*f,R=Math.min(1,Math.hypot(y-.5,h-.5)*1.45),C=r.baseY+Math.cos(R*Math.PI*.5)*r.domeH;c.push(H,C,_),g.push(.08+y*.84,.34+h*.6)}}const u=5;for(let M=0;M<4;M++)for(let h=0;h<4;h++){const W=j+M*u+h,y=W+1,d=W+u,S=d+1;p.push(W,d,y,y,d,S)}j+=5*5}}const l=new nt;return l.setAttribute("position",new we(c,3)),l.setAttribute("uv",new we(g,2)),l.setIndex(p),l}function Te(t,e=.52,i=1){const a=t.attributes.position;t.computeBoundingBox();const c=t.boundingBox.min.y,g=Math.max(c+1e-4,t.boundingBox.max.y),p=new Float32Array(a.count*3);for(let v=0;v<a.count;v++){const x=(a.getY(v)-c)/(g-c),j=e+(i-e)*Math.pow(Math.max(0,Math.min(1,x)),.7);p[v*3]=j,p[v*3+1]=j,p[v*3+2]=j}return t.setAttribute("color",new bo(p,3)),t}const _o=[new Q("#e8e6de"),new Q("#dbd8ce"),new Q("#cfd2cc"),new Q("#e2ddd1"),new Q("#c8cbc5"),new Q("#d6d1c6"),new Q("#e4e2da"),new Q("#d1d3cd"),new Q("#cac7bd")];let Vt=null;function Ks(){if(Vt)return Vt;const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,16,64,64,62);i.addColorStop(0,"rgba(28, 34, 32, 0.54)"),i.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),i.addColorStop(1,"rgba(28, 34, 32, 0.0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const a=new jt(t);return a.colorSpace=Pe,Vt=new Io({map:a,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Vt}function Je({gltfScene:t,placements:e,cacheKey:i,waterDamp:a=.24,brightness:c=1.12,sinkOffset:g=.05,addFoundationPlinth:p=!1,addContactShadow:v=!1,plinthMat:x=null,bluestoneMap:j=null,floorBlendMaxY:l=-1,overrideMaterial:w=null}){const m=G.useMemo(()=>{const r=yo(t);if(!r||!e.length)return null;r.geometry.boundingBox||r.geometry.computeBoundingBox(),r.geometry.boundingSphere||r.geometry.computeBoundingSphere();const f=r.geometry.boundingBox,z=f?f.min.y:0,u=f?f.max.x-f.min.x:10,M=f?f.max.y-f.min.y:8,h=f?f.max.z-f.min.z:10,W=r.geometry.boundingSphere?r.geometry.boundingSphere.radius:Math.hypot(u,M,h)*.5,y=so(w||r.material,{fogStart:66,fogEnd:305,waterDamp:a,brightness:c,bluestoneMap:j,floorBlendMaxY:l,cacheKey:i}),d=Array.from({length:12},(o,k)=>({list:[],reflect:k<2}));for(let o=0;o<e.length;o++){const k=e[o],N=(k.side!==void 0?k.side>0:k.x>=0)?1:0,U=k.z>=10?0:k.z>=-50?2:4,V=k.tier!==void 0&&k.tier>=2?6:0;d[V+U+N].list.push({p:k,origIdx:o})}const S=[],H=[y],_=v?new oo(1,1):null;_&&(_.rotateX(-Math.PI*.5),H.push(_));const R=p&&x?new st(1,1,1):null;R&&H.push(R);const C=new gt;for(let o=0;o<d.length;o++){const k=d[o];if(!k.list.length)continue;const N=new et(r.geometry,y,k.list.length);N.castShadow=!1,N.receiveShadow=!1,k.reflect&&N.layers.enable(1);const U=_?new et(_,Ks(),k.list.length):null;U&&(U.castShadow=!1,U.receiveShadow=!1,U.renderOrder=2);const V=R?new et(R,x,k.list.length):null;V&&(V.castShadow=!1,V.receiveShadow=!1,k.reflect&&V.layers.enable(1));let D=1/0,ee=-1/0,te=1/0,oe=-1/0,je=1/0,re=-1/0,be=1;for(let Ne=0;Ne<k.list.length;Ne++){const{p:A,origIdx:K}=k.list[Ne],de=A.y!==void 0?A.y:J,ge=de-z*A.sy-g;C.position.set(A.x,ge,A.z),C.rotation.set(0,A.rotY,0),C.scale.set(A.sx,A.sy,A.sz),C.updateMatrix(),N.setMatrixAt(Ne,C.matrix),N.setColorAt(Ne,_o[K%_o.length]);const me=Math.max(A.sx,A.sy,A.sz);if(me>be&&(be=me),A.x<D&&(D=A.x),A.x>ee&&(ee=A.x),ge<te&&(te=ge),ge+M*A.sy>oe&&(oe=ge+M*A.sy),A.z<je&&(je=A.z),A.z>re&&(re=A.z),U){const qe=Math.max(J,de);C.position.set(A.x,qe+.014,A.z),C.rotation.set(0,A.rotY,0),C.scale.set(u*A.sx*1.16,1,h*A.sz*1.16),C.updateMatrix(),U.setMatrixAt(Ne,C.matrix)}V&&(C.position.set(A.x,de-.725+.03,A.z),C.rotation.set(0,A.rotY,0),C.scale.set(u*A.sx*1.05,1.45,h*A.sz*1.05),C.updateMatrix(),V.setMatrixAt(Ne,C.matrix))}N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0);const ze=.5*(D+ee),Me=.5*(te+oe),ie=.5*(je+re),Fe=Math.hypot(ee-ze,oe-Me,re-ie)+W*be+2;N.boundingSphere=new ms(new he(ze,Me,ie),Fe),N.frustumCulled=!0,V&&(V.instanceMatrix.needsUpdate=!0,V.boundingSphere=N.boundingSphere.clone(),V.frustumCulled=!0,S.push(V),H.push(V)),U&&(U.instanceMatrix.needsUpdate=!0,U.boundingSphere=N.boundingSphere.clone(),U.frustumCulled=!0,S.push(U),H.push(U)),S.push(N),H.push(N)}return{meshes:S,disposables:H}},[t,e,i,a,c,g,p,v,x,j,l,w]);return G.useEffect(()=>()=>{m&&m.disposables.forEach(r=>r.dispose())},[m]),m?s.jsx(s.Fragment,{children:m.meshes.map((r,f)=>s.jsx("primitive",{object:r},f))}):null}function $s({propsData:t,stoneMat:e,clayMat:i,wallMat:a,tileMat:c,timberMat:g,glowMat:p}){const v=G.useMemo(()=>{const x=[],j=[],l=new gt,w=(y,d,S,H={})=>{if(!S||!S.length)return y.dispose(),null;if(!H.skipSeed){const R=new Float32Array(S.length);for(let C=0;C<S.length;C++)R[C]=C*.381966%1;y.setAttribute("aInstanceSeed",new _t(R,1))}const _=new et(y,d,S.length);_.frustumCulled=!1,H.reflect&&_.layers.enable(1);for(let R=0;R<S.length;R++){const C=S[R];l.position.set(C.x,C.y,C.z),l.rotation.set(0,C.rotY||0,0);const o=C.scale||1;l.scale.set(C.sx||o,C.sy||o,C.sz||o),l.updateMatrix(),_.setMatrixAt(R,l.matrix),H.colors&&H.colors.length&&_.setColorAt(R,H.colors[R%H.colors.length])}return _.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),x.push(y,_),j.push(_),_},m=Te(new De(.11,.14,.74,8),.55,1);m.translate(0,.35,0),w(m,e,t.bollards);const r=Te(new st(1.65,.13,.44),.75,1);r.translate(0,.44,0),w(r,e,t.benches);const f=Te(new st(1.18,.38,.32),.45,.85);f.translate(0,.19,0),w(f,e,t.benches);const z=[new Ee(0,0),new Ee(.24,0),new Ee(.36,.24),new Ee(.38,.46),new Ee(.31,.62),new Ee(.34,.67),new Ee(.27,.67),new Ee(.25,.56)],u=Te(new ps(z,12),.48,.96);w(u,i,t.jars);const M=Te(new De(.13,.21,1.12,6),.52,.95);M.translate(0,.56,0),w(M,e,t.lanterns);const h=Te(new $t(.36,.26,6),.65,1);h.translate(0,1.48,0),w(h,e,t.lanterns);const W=new De(.16,.14,.3,6);if(W.translate(0,1.24,0),w(W,p,t.lanterns,{reflect:!0}),t.wells&&t.wells.length){const y=Te(new st(2.3,.14,2.3),.52,.92);y.translate(0,.07,0),w(y,e,t.wells);const d=Te(new De(.68,.76,.74,8),.48,.96);d.translate(0,.46,0),w(d,e,t.wells);const S=Te(new Ho(.6,.1,6,8),.62,1);S.rotateX(Math.PI*.5),S.translate(0,.83,0),w(S,e,t.wells);const H=new hs(.52,8);H.rotateX(-Math.PI*.5),H.translate(0,.76,0);const _=new ke({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});x.push(_),w(H,_,t.wells)}if(t.rockeries&&t.rockeries.length){const y=Te(new Nt(1.45,1),.45,.88);y.scale(1.25,.52,1.08),y.translate(0,.48,0),w(y,e,t.rockeries);const d=Te(new Nt(.92,1),.56,1);d.scale(.86,1.55,.72),d.rotateY(.45),d.translate(-.18,1.65,.08),w(d,e,t.rockeries);const S=Te(new Nt(.72,1),.52,.96);S.scale(.95,1.15,.82),S.rotateZ(-.22),S.translate(.68,1.15,-.24),w(S,e,t.rockeries)}if(t.wallPiers&&t.wallPiers.length&&a&&c){const y=Te(new st(.56,2.48,.56),.54,1);y.translate(0,1.24,0),w(y,a,t.wallPiers,{reflect:!0});const d=Te(new $t(.52,.28,4),.62,1);d.rotateY(Math.PI*.25),d.translate(0,2.6,0),w(d,c,t.wallPiers,{reflect:!0})}if(t.flowerbeds&&t.flowerbeds.length){const y=new ke({color:"#303628",roughness:.96,metalness:0,fog:!0});x.push(y);const d=Te(new st(2.35,.44,1.22),.52,.96);d.translate(0,.22,0),w(d,e,t.flowerbeds);const S=new st(2.05,.46,.92);S.translate(0,.23,0),w(S,y,t.flowerbeds,{skipSeed:!0})}if(t.teaSets&&t.teaSets.length){const y=Te(new De(.58,.56,.11,12),.72,1);y.translate(0,.72,0),w(y,e,t.teaSets);const d=Te(new De(.18,.26,.68,8),.45,.88);d.translate(0,.34,0),w(d,e,t.teaSets);const S=[];for(const _ of t.teaSets){const R=.86*(_.scale||1);for(let C=0;C<4;C++){const o=(_.rotY||0)+C*Math.PI*.5+.35;S.push({x:_.x+Math.cos(o)*R,y:_.y,z:_.z+Math.sin(o)*R,scale:_.scale||1})}}const H=Te(new De(.21,.19,.42,10),.55,.96);H.translate(0,.21,0),w(H,e,S)}if(t.canopies&&t.canopies.length&&g){const y=[];for(const R of t.canopies){const C=R.scale||1,o=Math.cos(R.rotY||0),k=Math.sin(R.rotY||0);for(const[N,U]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])y.push({x:R.x+(N*o+U*k)*C,y:R.y,z:R.z+(-N*k+U*o)*C,scale:C})}const d=Te(new De(.048,.058,2.38,6),.48,.92);d.translate(0,1.19,0),w(d,g,y);const S=new ke({color:"#ffffff",roughness:.9,metalness:0,side:Ge,fog:!0});x.push(S);const H=[new Q("#d0c9b6"),new Q("#526675"),new Q("#c5beaa"),new Q("#6b6254")],_=new $t(2.15,.52,4);_.rotateY(Math.PI*.25),_.scale(1.12,1,.96),_.translate(0,2.52,0),w(_,S,t.canopies,{skipSeed:!0,colors:H,reflect:!0})}if(t.planters&&t.planters.length){const y=Te(new De(.32,.22,.42,10),.48,.95);y.translate(0,.21,0),w(y,i,t.planters);const d=new ke({color:"#4e7037",roughness:.92,metalness:0,fog:!0});x.push(d);const S=new Nt(.34,1);S.scale(1.05,.85,1.05),S.translate(0,.58,0),w(S,d,t.planters,{skipSeed:!0,colors:[new Q("#567a3d"),new Q("#456531"),new Q("#648646")]})}if(t.crates&&t.crates.length&&g){const y=Te(new st(.76,.52,.56),.46,.92);y.translate(0,.26,0),w(y,g,t.crates)}return{meshes:j,disposables:x}},[t,e,i,a,c,g,p]);return G.useEffect(()=>()=>{v.disposables.forEach(x=>x.dispose())},[v]),s.jsx(s.Fragment,{children:v.meshes.map((x,j)=>s.jsx("primitive",{object:x},j))})}function Zt({placements:t,material:e,width:i,height:a,crossCount:c=2,reflect:g=!1,addCanopyCap:p=!1}){const v=G.useMemo(()=>{if(!t.length)return null;const x=Js(i,a,c,p),j=new Float32Array(t.length);for(let m=0;m<t.length;m++)j[m]=t[m].seed??m*.6180339%1;x.setAttribute("aInstanceSeed",new _t(j,1));const l=new et(x,e,t.length);l.frustumCulled=!1,l.castShadow=!1,l.receiveShadow=!1,g&&l.layers.enable(1);const w=new gt;for(let m=0;m<t.length;m++){const r=t[m];w.position.set(r.x,r.y,r.z),w.rotation.set(r.tiltX||0,r.rotY,r.tiltZ||0),w.scale.set(r.sx,r.sy,r.sz),w.updateMatrix(),l.setMatrixAt(m,w.matrix)}return l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),{mesh:l,geo:x}},[t,e,i,a,c,p]);return G.useEffect(()=>()=>{v&&(v.mesh.dispose(),v.geo.dispose())},[v]),v?s.jsx("primitive",{object:v.mesh}):null}function qs({gltfScene:t,placements:e,albedoMap:i,normalMap:a}){const c=G.useMemo(()=>{if(!e||!e.length||!t)return null;const g=[];if(t.traverse(m=>{m.isMesh&&m.geometry&&g.push(m.geometry)}),!g.length)return null;const p=new ke({color:"#a8a497",map:i,normalMap:a,normalScale:new Ee(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),v=g.map(()=>[]);for(let m=0;m<e.length;m++){const r=e[m];v[(r.variant||0)%g.length].push(r)}const x=[],j=[p],l=new gt,w=[new Q("#b4b0a2"),new Q("#9e9b8f"),new Q("#aca696"),new Q("#919288")];for(let m=0;m<v.length;m++){const r=v[m];if(!r.length)continue;const f=new et(g[m],p,r.length);f.castShadow=!1,f.receiveShadow=!1,f.frustumCulled=!1,f.layers.enable(1);for(let z=0;z<r.length;z++){const u=r[z];l.position.set(u.x,u.y,u.z),l.rotation.set(u.rx||0,u.rotY||0,u.rz||0),l.scale.set(u.sx,u.sy,u.sz),l.updateMatrix(),f.setMatrixAt(z,l.matrix),f.setColorAt(z,w[(z+m)%w.length])}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),x.push(f),j.push(f)}return{meshes:x,disposables:j}},[t,e,i,a]);return G.useEffect(()=>()=>{c&&c.disposables.forEach(g=>g.dispose())},[c]),c?s.jsx(s.Fragment,{children:c.meshes.map((g,p)=>s.jsx("primitive",{object:g},p))}):null}function Qs({placements:t}){const e=G.useMemo(()=>{if(!t||!t.length)return null;const i=new De(.028,.044,1,5);i.translate(0,.5,0);const a=new ke({color:"#6a8844",roughness:.66,metalness:0,fog:!0}),c=new et(i,a,t.length);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.layers.enable(1);const g=new gt,p=[new Q("#698842"),new Q("#567437"),new Q("#79964e"),new Q("#4f6c35")];for(let v=0;v<t.length;v++){const x=t[v];g.position.set(x.x,x.y,x.z),g.rotation.set(x.tiltX||0,x.rotY||0,x.tiltZ||0),g.scale.set(x.thick||1,x.h,x.thick||1),g.updateMatrix(),c.setMatrixAt(v,g.matrix),c.setColorAt(v,p[v%p.length])}return c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),{mesh:c,geo:i,mat:a}},[t]);return G.useEffect(()=>()=>{e&&(e.mesh.dispose(),e.geo.dispose(),e.mat.dispose())},[e]),e?s.jsx("primitive",{object:e.mesh}):null}function ea({posts:t,spans:e,stoneMat:i}){const a=G.useMemo(()=>{if((!t||!t.length)&&(!e||!e.length))return null;const c=[],g=[],p=new gt;if(t.length){const v=new st(.18,.78,.18);v.translate(0,.39,0);const x=new et(v,i,t.length);x.castShadow=!1,x.receiveShadow=!1,x.frustumCulled=!1,x.layers.enable(1);for(let j=0;j<t.length;j++){const l=t[j];p.position.set(l.x,l.y,l.z),p.rotation.set(0,l.rotY,0),p.scale.set(1,1,1),p.updateMatrix(),x.setMatrixAt(j,p.matrix)}x.instanceMatrix.needsUpdate=!0,c.push(x),g.push(v,x)}if(e.length){const v=new st(.14,.13,1),x=new st(.22,.16,1),j=new et(v,i,e.length),l=new et(x,i,e.length);j.castShadow=!1,j.receiveShadow=!1,j.frustumCulled=!1,j.layers.enable(1),l.castShadow=!1,l.receiveShadow=!1,l.frustumCulled=!1,l.layers.enable(1);for(let w=0;w<e.length;w++){const m=e[w];p.position.set(m.x,m.y+.64,m.z),p.rotation.set(0,m.rotY,0),p.scale.set(1,1,m.len),p.updateMatrix(),j.setMatrixAt(w,p.matrix),p.position.set(m.x,m.y+.08,m.z),p.rotation.set(0,m.rotY,0),p.scale.set(1,1,m.len),p.updateMatrix(),l.setMatrixAt(w,p.matrix)}j.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,c.push(j,l),g.push(v,x,j,l)}return{meshes:c,disposables:g}},[t,e,i]);return G.useEffect(()=>()=>{a&&a.disposables.forEach(c=>c.dispose())},[a]),a?s.jsx(s.Fragment,{children:a.meshes.map((c,g)=>s.jsx("primitive",{object:c},g))}):null}function ta({boatMesh:t,count:e=3}){const i=G.useRef(null),a=t?t.minY:0,c=G.useMemo(()=>{const m=(u,M)=>{const h=ce(u),W=Math.exp(-Math.pow((u-15)/6.2,2)),y=Math.exp(-Math.pow((u+14.5)/6.2,2)),d=Math.max(W,y),S=M*1.95*(1-d);return new he(h+S,0,u)},r=[];for(let u=66;u>=-24;u-=6)r.push(m(u,1));const f=ce(-30);r.push(new he(f+2.6,0,-28.6)),r.push(new he(f+2.1,0,-32.2)),r.push(new he(f+0,0,-33.4)),r.push(new he(f-2.1,0,-32.2)),r.push(new he(f-2.6,0,-28.6));for(let u=-24;u<=66;u+=6)r.push(m(u,-1));const z=ce(71);return r.push(new he(z-2.5,0,69.8)),r.push(new he(z-2,0,73.4)),r.push(new he(z+0,0,74.6)),r.push(new he(z+2,0,73.4)),r.push(new he(z+2.5,0,69.8)),new xo(r,!0,"centripetal",.5)},[]),g=G.useMemo(()=>[{phase:.12,scale:.92,swayPh:0},{phase:.12+1/3,scale:.89,swayPh:2.1},{phase:.12+2/3,scale:.91,swayPh:4.3}].slice(0,e),[e]),p=G.useRef(null);(!p.current||p.current.length!==g.length)&&(p.current=g.map(m=>m.phase%1));const v=G.useMemo(()=>{if(!t||!g.length)return null;const m=new et(t.geometry,t.material,g.length);return m.frustumCulled=!1,m.layers.enable(1),m},[t,g]),x=G.useMemo(()=>{if(!t||!g.length)return null;const m=new De(.085,.075,.19,6),r=new $t(.11,.07,6),f=new ke({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),z=new ke({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),u=new Yo({map:No(),color:"#ffae4e",transparent:!0,opacity:.74,blending:Lo,depthWrite:!1,fog:!0});return{groups:g.map(()=>{const h=new gs,W=new To(m,f);W.layers.enable(1),W.raycast=()=>null;const y=new To(r,z);y.position.y=.125,y.layers.enable(1),y.raycast=()=>null;const d=new vs(u);return d.scale.set(1.12,1.12,1),d.layers.enable(1),d.raycast=()=>null,h.add(W,y,d),h}),disposables:[m,r,f,z,u]}},[t,g]);G.useEffect(()=>(i.current=v,()=>{v&&v.dispose()}),[v]),G.useEffect(()=>()=>{x&&x.disposables.forEach(m=>m.dispose())},[x]);const j=G.useMemo(()=>new gt,[]),l=G.useMemo(()=>[new he,new he,new he],[]),w=G.useMemo(()=>[new he,new he,new he],[]);return Wt((m,r)=>{if(!i.current||!g.length)return;const f=Math.min(r,.05),z=m.clock.elapsedTime,u=.0036,M=p.current,h=g.length;for(let y=0;y<h;y++)c.getPointAt(M[y],l[y]),c.getTangentAt(M[y],w[y]);const W=y=>y>8.5&&y<21.5?1:y>-21&&y<-8?2:0;for(let y=0;y<h;y++){const d=l[y].z,S=w[y].z;let H=1;if(W(d)===0){const R=d>=21.5&&d<25.5&&S<0||d<=8.5&&d>4.5&&S>0,C=d>=-8&&d<-4&&S<0||d<=-21&&d>-25&&S>0;for(let o=0;o<h;o++){if(y===o)continue;const k=W(l[o].z);if(R&&k===1||C&&k===2){H=.04;break}}}M[y]=(M[y]+f*u*H)%1,c.getPointAt(M[y],l[y]),c.getTangentAt(M[y],w[y])}for(let y=0;y<h;y++)for(let d=y+1;d<h;d++){const S=l[y].z-l[d].z,H=l[y].x-l[d].x;if(Math.abs(S)<6.4&&Math.abs(H)<2.65){const _=(2.65-Math.abs(H))*.52*(H>=0?1:-1);l[y].x+=_,l[d].x-=_}}for(let y=0;y<h;y++){const d=g[y],S=l[y],H=w[y],_=Math.hypot(H.x,H.z)||1,R=H.x/_,C=H.z/_,o=Math.atan2(-H.z,H.x),k=-a*d.scale+.02+Math.sin(z*1.25+d.swayPh)*.018;j.position.set(S.x,k,S.z),j.rotation.set(Math.sin(z*.95+d.swayPh)*.012,o,Math.cos(z*.85+d.swayPh)*.015),j.scale.set(d.scale,d.scale,d.scale),j.updateMatrix(),i.current.setMatrixAt(y,j.matrix),bt[y]&&(bt[y].x=S.x,bt[y].z=S.z,bt[y].dirX=R,bt[y].dirZ=C,bt[y].active=!0),x&&x.groups[y]&&x.groups[y].position.set(S.x+R*1.92*d.scale,k+1.18*d.scale,S.z+C*1.92*d.scale)}i.current.instanceMatrix.needsUpdate=!0}),v?s.jsxs(s.Fragment,{children:[s.jsx("primitive",{object:v}),x&&x.groups.map((m,r)=>s.jsx("primitive",{object:m},r))]}):null}function Uo(t=!1,e=!1){const i=Gt({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return G.useMemo(()=>(Object.values(i).forEach(a=>{a.wrapS=Ae,a.wrapT=Ae,a.anisotropy=4,a.colorSpace=Pe,a.needsUpdate=!0}),{Mat_Plaster:at({map:i.plaster,baseColor:e?"#d4cfc2":"#d8d4c8",uvScale:e?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_RoofTile:at({map:i.roof,baseColor:"#d8d5cc",uvScale:e?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_Timber:at({map:i.timber,baseColor:"#c8ae94",uvScale:e?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_Bluestone:at({map:i.bluestone,baseColor:e?"#9e9d95":"#c4c2b8",uvScale:e?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:t,worldTriplanar:e,side:Ge}),Mat_ClayJar:at({map:i.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:t,side:Ge}),Mat_Lattice:at({map:i.lattice,baseColor:e?"#86705c":"#b8a088",uvScale:e?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:t,worldTriplanar:e,side:Ge})}),[i,t,e])}function oa({quality:t}){const e=We("assets/models/hy-house-waterfront.glb",Ie),i=We("assets/models/hy-house-corner-L.glb",Ie),a=We("assets/models/hy-house-courtyard.glb",Ie),c=We("assets/models/hy-library-tower.glb",Ie),g=We("assets/models/hy-corridor-pavilion.glb",Ie),p=We("assets/models/hy-paifang-pavilion.glb",Ie),v=We("assets/models/hy-wupeng-boat.glb",Ie),x=We("assets/models/hy-zz-rowhouse.glb",Ie),j=We("assets/models/hy-zz-skywell.glb",Ie),l=We("assets/models/hy-zz-gable.glb",Ie),w=We("assets/models/hy-zz-shop.glb",Ie),m=We("assets/models/hy-old-cottage.glb",Ie),r=We("assets/models/hy-old-twojin.glb",Ie),f=We("assets/models/hy-annex-cottage.glb",Ie),z=We("assets/models/hy-annex-leanto.glb",Ie),u=We("assets/models/hy-old-wall.glb",Ie),M=We("assets/models/suzhou-scenic-rocks.glb",Ie),h=G.useMemo(()=>{const o=yo(m.scene);return o?o.material:null},[m.scene]),W=Uo(!0,!1),y=G.useMemo(()=>new ke({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),d=G.useMemo(()=>{const o=yo(v.scene);if(!o)return null;o.geometry.boundingBox||o.geometry.computeBoundingBox();const k=o.geometry.boundingBox?o.geometry.boundingBox.min.y:0;return{geometry:o.geometry,minY:k,material:so(o.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[v.scene]);G.useEffect(()=>()=>{d&&d.material.dispose()},[d]);const S=Gt({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),H=G.useMemo(()=>([S.plinthMap,S.plinthNorm].forEach(o=>{o.wrapS=Ae,o.wrapT=Ae,o.repeat.set(3,1),o.needsUpdate=!0}),S.plinthMap.colorSpace=Pe,new ke({color:"#c2bcb0",map:S.plinthMap,normalMap:S.plinthNorm,normalScale:new Ee(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[S.plinthMap,S.plinthNorm]),_=G.useMemo(()=>([S.pine,S.bamboo,S.willow,S.woodland].forEach(o=>{o.colorSpace=Pe,o.anisotropy=4,o.needsUpdate=!0}),{pine:Mt({map:S.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:Mt({map:S.bamboo,tint:"#4e6346",swayAmp:.16,fogStart:58,fogEnd:280}),willow:Mt({map:S.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:Mt({map:S.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:Mt({map:S.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[S]);Wt(o=>{const k=o.clock.elapsedTime;_.pine.uniforms.uTime.value=k,_.bamboo.uniforms.uTime.value=k,_.willow.uniforms.uTime.value=k,_.woodland.uniforms.uTime.value=k,_.shrub.uniforms.uTime.value=k});const R=t==="low",C=G.useMemo(()=>{const o=Xs(20261220),k={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},N={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},U={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},V={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},D=(n,b)=>b>0&&(n>43.2||Math.abs(n-26.5)<4.4)||b<0&&(Math.abs(n-43.5)<4.4||Math.abs(n-1.5)<5)||Math.abs(n-15)<3.4||Math.abs(n+14.5)<3.6||n<-128,ee={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},te=(n,b,T=0)=>{const P=ee[String(b)]||[];for(let F=0;F<P.length;F++)if(Math.abs(n-P[F])<.8+Math.min(.45,T*.06))return!0;return!1},oe=[],je=[],re=(n,b,T,P,F)=>{const B=Math.cos(T),L=Math.sin(T);return{x:n,z:b,ux:B,uz:-L,vx:L,vz:B,hx:P,hz:F}},be=(n,b,T=.25)=>{const P=b.x-n.x,F=b.z-n.z,B=n.hx+T*.5,L=n.hz+T*.5,E=b.hx+T*.5,I=b.hz+T*.5,O=[[n.ux,n.uz],[n.vx,n.vz],[b.ux,b.uz],[b.vx,b.vz]];for(let X=0;X<4;X++){const $=O[X][0],Z=O[X][1],q=Math.abs(P*$+F*Z),ae=B*Math.abs(n.ux*$+n.uz*Z)+L*Math.abs(n.vx*$+n.vz*Z),se=E*Math.abs(b.ux*$+b.uz*Z)+I*Math.abs(b.vx*$+b.vz*Z);if(q>ae+se)return!1}return!0},ze=(n,b,T=1.4,P=50)=>{for(const F of[-1,1])for(const B of[-1,1]){const L=n.x+F*n.hx*n.ux+B*n.hz*n.vx,E=n.z+F*n.hx*n.uz+B*n.hz*n.vz,I=ce(E),O=Ce(E),X=(L-I)*b-O;if(X<T||X>P||E<-126||E>64||pt(L,E,1.1))return!1}return!0},Me=(n,b=.25)=>{for(let T=0;T<oe.length;T++)if(be(n,oe[T],b))return!1;return!0},ie=(n,b,T,P,F,B=0)=>{const L=le(n,b,T);oe.push(re(L.x,L.z,L.rotY+B,P,F))},Fe=le(48,1,4.15);oe.push(re(Fe.x,Fe.z,-.22,4.85,3.05));const Ne=le(54.2,1,4.2);oe.push(re(Ne.x,Ne.z,-.18,5.2,3.6)),ie(43.5,-1,2.55,3.7,3.5),ie(26.5,1,2.45,4.1,3.3),ie(1.5,-1,2.15,4.9,2.5),ie(15,-1,2,2.5,2.4),ie(15,1,2,2.5,2.4),ie(-14.5,-1,2.2,3,2.4),ie(-14.5,1,2.2,3,2.4);for(const n of Re){const b=ce(n.z),T=Ce(n.z),P=18,F=n.length/P;for(let B=0;B<P;B++){const L=B*F,E=(B+1)*F,I=.5*(L+E),O=b+n.side*(T+I),X=$e(n,L),$=$e(n,E),Z=$e(n,I),q=ht(n,I);if(q<.15)continue;const ae=n.side*F,se=$-X,pe=-Math.atan2(se,ae);oe.push(re(O,Z,pe,Math.hypot(ae,se)*.55+.75,q+1.35))}}for(const n of Qe){const T=(n.endD-n.startD)/14;for(let P=0;P<14;P++){const F=n.startD+P*T,B=n.startD+(P+1)*T,L=.5*(F+B),E=io(n,F),I=io(n,B),O=io(n,L);if(O.hw<.15)continue;const X=I.x-E.x,$=I.z-E.z,Z=-Math.atan2($,X);oe.push(re(O.x,O.z,Z,Math.hypot(X,$)*.56+.75,O.hw+1.4))}}ie(-6.8,-1,4.4,4.4,4.4),ie(-26.2,1,4.4,4.4,4.4),ie(-52.5,-1,4.2,4,4.2);const A=(n,b,T,P,F=1,B=0,L=!1,E=null,I=1,O=1,X=1,$=1)=>{const Z=le(b,T,P),q=Z.rotY+B,ae=F*X,se=F*$,pe={x:Z.x,y:E!==null?E:J,z:Z.z,rotY:q,sx:ae,sy:F*I,sz:se,side:T,tier:O,seed:o()};k[n].push(pe);const Ue=U[n]||{hx:4.8,hz:4.8};oe.push(re(Z.x,Z.z,q,Ue.hx*ae,Ue.hz*se)),n==="zzSkywell"&&je.push({x:Z.x,z:Z.z,rotY:q,side:T,scale:F});const Ze=`${T}_${O}`;N[Ze]&&N[Ze].push({z:b,halfSpan:(V[n]||5)*ae,offsetOut:P,y:J,bucket:n})},K=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const n of K){if(D(n.z,n.side))continue;const b=U[n.type];let T=!1;for(const P of[1,.92,.86]){const F=n.sc*P,B=n.type==="waterfront"?3.55*F:1.55+b.hz*F;for(const L of[0,-.8,.8,-1.6,1.6]){const E=n.z+L,I=le(E,n.side,B),O=re(I.x,I.z,I.rotY,b.hx*F,b.hz*F);if(Me(O,.06)){A(n.type,E,n.side,B,F,(o()-.5)*.02,!1,n.type==="waterfront"?.02:J,n.type==="oldCottage"?.96+o()*.06:n.type==="zzShop"?.82+o()*.14:n.type==="waterfront"?.88+o()*.12:.92+o()*.14,1),T=!0;break}}if(T)break}}const de=({z:n,side:b,offsetOut:T,bucket:P,scale:F,syMul:B,orientMode:L=0,tier:E=2,gap:I=.04,respectAlleys:O=!0,sxMul:X=1,szMul:$=1,wavefrontMinD:Z=null})=>{const q=U[P];if(!q)return!1;const ae=F*X,se=F*$,pe=L===1?Math.PI*.5:L===2?-Math.PI*.5:L===3?Math.PI:0,Ue=(o()-.5)*.014,Ze=L===1||L===2?q.hz*se:q.hx*ae;if(O){const xe=ee[String(b)]||[];for(let Oe=0;Oe<xe.length;Oe++)if(Math.abs(n-xe[Oe])<Ze+.9)return!1}const Se=R?33:52,_e=xe=>{const Oe=le(n,b,xe),ve=Oe.rotY+pe+Ue,fe=re(Oe.x,Oe.z,ve,q.hx*ae,q.hz*se);return!ze(fe,b,1.35,Se)||!Me(fe,I)?null:{d:xe,rotOff:ve-Oe.rotY}};let ne=_e(T);if(Z!==null){const xe=L===1||L===2?q.hx*ae:q.hz*se,Oe=Math.max(1.5+xe,Z+xe);if(ne)for(let ve=T-.55;ve>=Oe;ve-=.55){const fe=_e(ve);if(!fe)break;ne=fe}else for(let ve=T+.65;ve<=T+5.5;ve+=.65){const fe=_e(ve);if(fe){ne=fe;break}}}return ne?(A(P,n,b,ne.d,F,ne.rotOff,!1,J,B,E,X,$),!0):!1},ge=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const n of ge)R&&n.z<-35||de({z:n.z,side:n.side,offsetOut:n.off,bucket:"library",scale:n.sc,syMul:n.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const me=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const n of me)de({z:n.z,side:n.side,offsetOut:n.d,bucket:n.bucket,scale:n.sc,syMul:n.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:n.minD});const qe=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],ue=(n,b,T,P,F,B,L,E=!1,I=9.4)=>{let O=F,X=L,$=0,Z=2+Math.floor(o()*3);const q=ee[String(n)]||[];for(;O>B;){let ae=!1;for(let ne=0;ne<q.length;ne++){const xe=q[ne];if(O<=xe+.95&&O>=xe-.95){O=xe-1,$=0,ae=!0;break}}if(ae)continue;let se=B;for(let ne=0;ne<q.length;ne++){const xe=q[ne];xe+.92<O&&xe+.92>se&&(se=xe+.92)}const pe=O-se;if(pe<4.4){O=se-1.85,$=0;continue}const Ue=$>=Z,Ze=Ue?.65+o()*.3:.04;let Se;if(E){Se=pe>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:pe>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const ne=X%Se.length;Se=[...Se.slice(ne),...Se.slice(0,ne)]}else{const ne=qe[X%qe.length];Se=pe<7.2?["oldTwoJin","zzGable"]:pe<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[ne,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}X++;let _e=0;for(let ne=0;ne<Se.length&&_e===0;ne++){const xe=Se[ne],Oe=(o()-.5)*.8;if(xe==="paired_cottage_row"||xe==="paired_shop_cottage"||xe==="paired_cottage_corner"){const ve=xe==="paired_shop_cottage"?"zzShop":"oldCottage",fe=xe==="paired_cottage_row"?"zzRowhouse":xe==="paired_cottage_corner"?"cornerL":"oldCottage",ye=ve==="oldCottage"?.9+o()*.08:.86+o()*.08,Xe=fe==="zzRowhouse"?.86+o()*.08:.88+o()*.08,Le=U[ve],ot=U[fe],lt=Math.max(Le.hx*ye,ot.hx*Xe)*2;if(lt>pe+.15)continue;const yt=O-lt*.5,Et=b+Le.hz*ye+Oe,no=Et+Le.hz*ye+.65+ot.hz*Xe;if(no+ot.hz*Xe>T+2)continue;const ss=de({z:yt,side:n,offsetOut:Et,bucket:ve,scale:ye,syMul:ve==="oldCottage"?.95+o()*.08:.8+o()*.12,orientMode:0,tier:P,gap:.06,respectAlleys:!1,wavefrontMinD:I}),as=de({z:yt+(o()-.5)*.7,side:n,offsetOut:no,bucket:fe,scale:Xe,syMul:fe==="oldCottage"||fe==="cornerL"?.96+o()*.08:.98+o()*.14,orientMode:0,tier:P,gap:.06,respectAlleys:!1,wavefrontMinD:I});(ss||as)&&(_e=lt+Ze)}else{const ve=xe==="oldCottage_single"?"oldCottage":xe==="zzShop_single"?"zzShop":xe==="cornerL_single"?"cornerL":xe,fe=U[ve],ye=ve==="zzSkywell"||ve==="courtyard"?.88+o()*.08:ve==="oldTwoJin"||ve==="zzGable"?.9+o()*.1:.86+o()*.1;let Xe=1;const Le=fe.hx*ye*2;(ve==="zzRowhouse"||ve==="zzShop"||ve==="zzGable")&&pe-Le>.2&&pe-Le<Le*.14&&(Xe=Math.min(1.13,pe/Le));const ot=Le*Xe;if(ot>pe+.15)continue;const lt=O-ot*.5,yt=b+fe.hz*ye+Oe;if(yt+fe.hz*ye>T+2.2)continue;const Et=ve==="oldCottage"||ve==="oldTwoJin"||ve==="cornerL"?.94+o()*.1:ve==="zzSkywell"||ve==="courtyard"?.9+o()*.12:.8+o()*.24;de({z:lt,side:n,offsetOut:yt,bucket:ve,scale:ye,syMul:Et,orientMode:0,tier:P,gap:.06,respectAlleys:!1,sxMul:Xe,szMul:1,wavefrontMinD:I})&&(_e=ot+Ze)}}_e>0?(O-=_e,Ue?($=0,Z=2+Math.floor(o()*3)):$++):O-=2.2}},Ye=R?-86:-122;for(const n of[-1,1])ue(n,10.6,26.5,2,n>0?58:56,Ye,n>0?0:4,!1,9.2),R||(ue(n,26.8,42.5,3,61,Ye,n>0?5:1,!1,12),ue(n,42,51.5,3,61,Ye,n>0?2:0,!0,24));if(!R){const n=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const b of[-1,1])for(let T=56;T>=Ye;T-=2.5)for(let P=10.5;P<=47;P+=3.2){const B=(Math.floor((T+300)/7+P)%n.length+n.length)%n.length;let L=!1;for(let E=0;E<n.length&&!L;E++){const I=n[(B+E)%n.length],O=I==="oldCottage"||I==="oldTwoJin"?.86+o()*.08:.84+o()*.08,X=I==="oldCottage"||I==="oldTwoJin"?.94+o()*.08:.82+o()*.16,$=I==="cornerL"||I==="oldCottage"?[0,3,1,2]:[0,3];for(let Z=0;Z<$.length&&!L;Z++)L=de({z:T,side:b,offsetOut:P,bucket:I,scale:O,syMul:X,orientMode:$[Z],tier:P<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:P<18?9.2:12})}}}(()=>{const b=R?31:49,T=R?-84:-119,P=56,F=b-4+1,B=P-T+1,L=(I,O,X,$=.24)=>{const Z=I-X.x,q=O-X.z,ae=Math.abs(Z*X.ux+q*X.uz),se=Math.abs(Z*X.vx+q*X.vz);return ae<=X.hx+$&&se<=X.hz+$};let E=0;for(const I of[-1,1]){const O=ee[String(I)]||[],X=new Uint8Array(F*B);for(let $=0;$<B;$++){const Z=T+$;let q=!1;for(let se=0;se<O.length;se++)if(Math.abs(Z-O[se])<1.05){q=!0;break}const ae=Math.abs(Z-15)<7||Math.abs(Z+14.5)<7;for(let se=0;se<F;se++){const pe=4+se,Ue=$*F+se;if(q||ae&&pe<9.5){X[Ue]=1;continue}if(I>0&&Z>42&&pe<11){X[Ue]=1;continue}if(I<0&&Z>38&&Z<49&&pe<8){X[Ue]=1;continue}const Ze=le(Z,I,pe);for(let Se=0;Se<oe.length;Se++)if(L(Ze.x,Ze.z,oe[Se],.28)){X[Ue]=1;break}}}for(let $=0;$<B;$++)for(let Z=0;Z<F;Z++){if(X[$*F+Z])continue;let q=0;for(;q<8&&$+q<B&&!X[($+q)*F+Z];)q++;if(q<3)continue;let ae=1;for(;ae<8&&Z+ae<F;){let fe=!0;for(let ye=0;ye<q;ye++)if(X[($+ye)*F+(Z+ae)]){fe=!1;break}if(!fe)break;ae++}let se=0;for(;se<8&&Z+se<F&&!X[$*F+(Z+se)];)se++;let pe=1;for(;pe<8&&$+pe<B;){let fe=!0;for(let ye=0;ye<se;ye++)if(X[($+pe)*F+(Z+ye)]){fe=!1;break}if(!fe)break;pe++}if(pe*se>q*ae&&pe>=3&&se>=3&&(q=pe,ae=se),q<3||ae<3)continue;for(let fe=0;fe<q;fe++)for(let ye=0;ye<ae;ye++)X[($+fe)*F+(Z+ye)]=1;const Ue=T+$+(q-1)*.5,Ze=4+Z+(ae-1)*.5,Se=q,_e=ae,ne=le(Ue,I,Ze),xe=re(ne.x,ne.z,ne.rotY,Se*.48,_e*.48);if(!Me(xe,.04))continue;oe.push(xe),E++;const Oe=Ze<8.8;if(Oe&&Se>=3.2&&_e>=3.2||Se>=4&&_e>=4&&E%10<4){const ye=le(Ue,I,Ze-_e*.42);k.walls.push({x:ye.x,y:J,z:ye.z,rotY:ye.rotY,len:Se*.86,height:2.25});const Xe=le(Ue+Se*.42,I,Ze);k.walls.push({x:Xe.x,y:J,z:Xe.z,rotY:Xe.rotY+Math.PI*.5,len:_e*.82,height:2.25});const Le=Math.min(.84,Math.max(.52,Math.min(Se,_e)*.135));k.woodland.push({x:ne.x,y:J-.18,z:ne.z,rotY:o()*Math.PI*2,sx:Le,sy:Le*1.06,sz:Le,seed:o()}),E%2===0?k.props.wells.push({x:ne.x+I*.65,y:J,z:ne.z+.55,rotY:o()*Math.PI,scale:.84}):k.scenicRocks.push({x:ne.x-I*.55,y:J-.04,z:ne.z-.45,rotY:o()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:E%3})}else if(!Oe){const fe=Math.max(Se,_e),ye=Math.min(Se,_e),Xe=_e>Se*1.15;if(fe>=5.2&&ye>=3.8){const Le=Math.max(.74,Math.min(1.16,fe*.96/7.02)),ot=Math.max(.74,Math.min(1.18,ye*.96/5.05)),lt=.88+o()*.14;k.annexCottage.push({x:ne.x,y:J,z:ne.z,rotY:ne.rotY+(Xe?Math.PI*.5:o()>.5?0:Math.PI),sx:Le,sy:lt,sz:ot,side:I,tier:3,seed:o()})}else{const Le=Math.max(.84,Math.min(1.38,ye*.95/2.7)),ot=Math.max(.82,Math.min(1.38,fe*.95/3.48)),lt=.92+o()*.14,yt=Xe?o()>.5?0:Math.PI:o()>.5?Math.PI*.5:-Math.PI*.5;k.annexLeanto.push({x:ne.x,y:J,z:ne.z,rotY:ne.rotY+yt,sx:Le,sy:lt,sz:ot,side:I,tier:3,seed:o()})}}}}})();for(let n=0;n<je.length;n++){const b=je[n];k.props.rockeries.push({x:b.x,y:J+4.35*b.scale,z:b.z,rotY:b.rotY+n*.9,scale:b.scale*(.95+o()*.16)})}const rt=[],kt=(n,b,T,P=5.5)=>{const F=re(n,b,0,T,T);if(!Me(F,.3))return!1;for(let B=0;B<rt.length;B++){const L=rt[B];if(Math.hypot(n-L.x,b-L.z)<T+L.r+P)return!1}return!0};let Ke=0,dt=0,vt=0;const Ct=R?10:18,So=R?16:36,Oo=R?8:22;for(const n of[-1,1])for(let b=50;b>=-98;b-=3.2)if(!(Math.abs(b-15)<3||Math.abs(b+14.5)<3.2))for(let T=3.8;T<=(R?26:44);T+=2.8){if(n>0&&b>42.5&&T<10.5||n<0&&b>39&&b<48&&T<7.5)continue;const P=le(b+(o()-.5)*.7,n,T+(o()-.5)*.7);if(Ke<Ct&&kt(P.x,P.z,1.25,5.2)){if(k.props.wells.push({x:P.x,y:J,z:P.z,rotY:o()*Math.PI,scale:.9}),Me(re(P.x+1.05,P.z+.5,0,.45,.45),.12)&&k.props.jars.push({x:P.x+1.05,y:J,z:P.z+.5,scale:.88}),dt<So&&Me(re(P.x-n*1.1,P.z-.75,0,.75,.75),.12)){const F=.72+o()*.22;k.bamboo.push({x:P.x-n*1.1,y:J-.04,z:P.z-.75,rotY:o()*Math.PI*2,sx:F,sy:F*1.08,sz:F,seed:o()}),dt++}rt.push({x:P.x,z:P.z,r:1.4}),Ke++}else if(vt<Oo&&T>=5.2&&kt(P.x,P.z,1.75,5.8)){const F=.46+o()*.2;k.woodland.push({x:P.x,y:J-.16,z:P.z,rotY:o()*Math.PI*2,sx:F,sy:F*(1.02+o()*.12),sz:F,seed:o()}),rt.push({x:P.x,z:P.z,r:1.8}),vt++}else if(dt<So&&kt(P.x,P.z,1.05,4.2)){const F=.68+o()*.24;k.bamboo.push({x:P.x,y:J-.04,z:P.z,rotY:o()*Math.PI*2,sx:F,sy:F*(1+o()*.16),sz:F,seed:o()}),o()>.5&&Me(re(P.x+n*.95,P.z+.65,P.rotY,.85,.32),.12)&&k.props.benches.push({x:P.x+n*.95,y:J,z:P.z+.65,rotY:P.rotY,scale:.88}),rt.push({x:P.x,z:P.z,r:1.15}),dt++}}for(const n of[-1,1]){const b=ee[String(n)];for(let T=0;T<b.length;T++){const P=b[T];if(!D(P,n)){const F=le(P,n,2);k.props.lanterns.push({x:F.x,y:J,z:F.z,rotY:F.rotY,scale:.94});const B=le(P+1.15,n,2.8);k.props.jars.push({x:B.x,y:J,z:B.z,scale:.95})}}}const Rt=(n,b,T,P,F,B=!0,L=!1)=>{if(P<1.35)return!1;const E=re(n,b,T,P*.46,.24);return L&&!Me(E,.08)?!1:(k.walls.push({x:n,y:J,z:b,rotY:T,len:P,height:F}),!0)};for(const n of[-1,1]){for(const b of[1]){const T=N[`${n}_${b}`];T.sort((P,F)=>F.z-P.z);for(let P=0;P<T.length-1;P++){const F=T[P],B=T[P+1],L=F.z-F.halfSpan,E=B.z+B.halfSpan,I=L-E;if(I>1.8&&I<18){const O=.5*(L+E);if(b===1&&D(O,n))continue;const X=b===1?Math.max(3.8,Math.min(4.8,.5*(F.offsetOut+B.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(F.offsetOut+B.offsetOut))),$=2.28+o()*.28;if(I>6.4&&!te(O,n,.2)){const Z=(I-2.35)*.5,q=le(L-Z*.5,n,X),ae=le(E+Z*.5,n,X);Rt(q.x,q.z,q.rotY,Z,$,!0,!0),Rt(ae.x,ae.z,ae.rotY,Z,$,!0,!0);const se=le(O+1.35,n,X-.58),pe=le(O-1.35,n,X-.58);k.props.planters.push({x:se.x,y:J,z:se.z,scale:.95}),k.props.planters.push({x:pe.x,y:J,z:pe.z,scale:.95})}else if(!te(O,n,.15)){const Z=I>4.2?I-1.4:I-.15,q=le(O,n,X);Rt(q.x,q.z,q.rotY,Z,$,!0,!0)}}}}for(let b=44;b>=-54;b-=6.8)if(!(D(b,n)||te(b,n,.6)))for(const[T,P]of[[8.2,4.2],[14.8,4.4]]){const F=le(b+(o()-.5)*1.4,n,T);Rt(F.x,F.z,F.rotY+Math.PI*.5,P,2.25+o()*.22,!0,!0)&&o()>.35&&k.props.jars.push({x:F.x+(o()-.5)*.8,y:J,z:F.z+.58,scale:.92})}}const Vo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const n of Vo){const b=le(n.z,n.side,n.off);Rt(b.x,b.z,b.rotY,n.len,n.height,!0,!1)}const Zo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const n of Zo){const b=le(n.z,n.side,.34);k.props.bollards.push({x:b.x,y:1.02,z:b.z,rotY:o()*Math.PI,scale:.94})}for(const n of[-1,1]){for(let b=20;b>=-70;b-=16){if(D(b,n)||n===-1&&Math.abs(b-6.8)<9)continue;const T=le(b+(o()-.5)*2,n,2.85);pt(T.x,T.z,1.4)||k.props.benches.push({x:T.x,y:J,z:T.z,rotY:T.rotY,scale:.96})}for(let b=24;b>=-72;b-=14.5){if(D(b,n))continue;const T=le(b+1.2,n,2.75);o()>.35&&k.props.lanterns.push({x:T.x,y:J,z:T.z,rotY:T.rotY,scale:.92});const P=le(b-2.6,n,3.25+o()*.4);o()>.35&&!pt(P.x,P.z,1.2)&&k.props.jars.push({x:P.x,y:J,z:P.z,scale:.88+o()*.22})}}for(const n of Re){const b=ce(n.z),T=Ce(n.z),P=9.2,F=$e(n,P),B=$e(n,P+1.5)-$e(n,P-1.5),L=n.side*3;k.mooredBoats.push({x:b+n.side*(T+P),z:F,rotY:-Math.atan2(B,L),scale:.72});for(const E of[-1,1]){const I=n.z+E*(n.halfW+1.55);k.props.lanterns.push({x:b+n.side*(T+2.95),y:J,z:I,rotY:n.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Ht=0;const ko=R?16:34;for(const n of[-1,1])for(let b=48;b>=-54&&Ht<ko;b-=4.6)if(!te(b,n,.5))for(let T=5.4;T<=19.6&&Ht<ko;T+=3.8){const P=le(b+(o()-.5)*.9,n,T+(o()-.5)*.8);if(!kt(P.x,P.z,1.9,3.2))continue;const F=Ht%4,B=P.rotY+(o()>.5?0:Math.PI*.5);F===0&&T>=6.4?(k.props.canopies.push({x:P.x,y:J,z:P.z,rotY:B,scale:.96+o()*.14}),k.props.teaSets.push({x:P.x,y:J,z:P.z,rotY:B+.2,scale:.96}),k.props.planters.push({x:P.x+1.45,y:J,z:P.z+1.05,scale:.92}),k.props.lanterns.push({x:P.x-1.55,y:J,z:P.z-.95,rotY:B,scale:.86})):F===1?(k.props.flowerbeds.push({x:P.x,y:J,z:P.z,rotY:B,scale:.95+o()*.18}),k.shrub.push({x:P.x,y:J+.28,z:P.z,rotY:o()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:o()}),k.props.planters.push({x:P.x+1.45,y:J,z:P.z,scale:.88})):F===2?(k.props.teaSets.push({x:P.x,y:J,z:P.z,rotY:o()*Math.PI,scale:.94}),k.props.jars.push({x:P.x+1.35,y:J,z:P.z-.85,scale:.92}),k.props.jars.push({x:P.x+1.72,y:J,z:P.z-.42,scale:.78}),k.props.crates.push({x:P.x-1.35,y:J,z:P.z+.85,rotY:B,scale:.95})):(k.props.benches.push({x:P.x,y:J,z:P.z,rotY:B,scale:.96}),k.props.crates.push({x:P.x+1.25,y:J,z:P.z+.35,rotY:B+.12,scale:.94}),k.props.jars.push({x:P.x-1.25,y:J,z:P.z+.25,scale:.95}),k.props.planters.push({x:P.x-1.55,y:J,z:P.z-.45,scale:.92})),rt.push({x:P.x,z:P.z,r:2}),Ht++}const ft=(n,b,T=2.4)=>Me(re(n,b,0,T,T),.18),Xo=[{z:48.2,side:-1,lean:.28,sc:.78},{z:20.2,side:-1,lean:.26,sc:.78},{z:20.6,side:1,lean:.26,sc:.76},{z:-20,side:-1,lean:.26,sc:.78},{z:-31.5,side:1,lean:.26,sc:.78}];for(const n of Xo){const b=le(n.z,n.side,.42),T=b.x-n.side*.3;ft(T+n.side*.65,b.z,1.35)&&k.willow.push({x:T,y:.88,z:b.z,rotY:b.rotY+(o()-.5)*.35,tiltZ:n.side*n.lean,tiltX:(o()-.5)*.06,sx:n.sc*.86,sy:n.sc*1.04,sz:n.sc*.86,seed:o()})}const Yt=(n,b,T,P=4,F=1)=>{const B=le(n,b,T);for(let L=0;L<P;L++){const E=L/P*Math.PI*2+o()*.9,I=L===0?0:.72+o()*.85,O=(L===0?.95:.48+o()*.42)*F;k.scenicRocks.push({x:B.x+Math.cos(E)*I,y:J-.05,z:B.z+Math.sin(E)*I,rotY:o()*Math.PI*2,rx:(o()-.5)*.14,rz:(o()-.5)*.14,sx:O*(.9+o()*.28),sy:O*(.85+o()*.32),sz:O*(.88+o()*.28),variant:L===0?0:L%2===1?1:2})}},ao=(n,b,T,P=12,F=2,B=5.4,L=!0)=>{const E=le(n,b,T);if(!(L&&!ft(E.x,E.z,1.05))){for(let I=0;I<P;I++){const O=o()*Math.PI*2,X=Math.sqrt(o())*1.15;k.bambooStalks.push({x:E.x+Math.cos(O)*X,y:J-.06,z:E.z+Math.sin(O)*X,h:B+(o()-.35)*1.9,thick:.85+o()*.45,rotY:o()*Math.PI*2,tiltX:(o()-.5)*.1,tiltZ:(o()-.5)*.1})}for(let I=0;I<F;I++){const O=.95+o()*.32;k.bamboo.push({x:E.x+(o()-.5)*1.1,y:J-.08,z:E.z+(o()-.5)*1.1,rotY:o()*Math.PI*2,sx:O*.95,sy:O*1.18,sz:O*.95,seed:o()})}}};ao(46.6,1,9.2,16,3,5.8,!1),ao(49.8,1,9.2,12,2,5.2,!1);{const n=le(44.2,1,8.6);ft(n.x,n.z,1.15)&&k.willow.push({x:n.x,y:J-.1,z:n.z,rotY:.4,tiltZ:-.06,tiltX:.04,sx:.96,sy:1.24,sz:.96,seed:.37});const b=le(48.2,1,8.6);ft(b.x,b.z,1.05)&&k.willow.push({x:b.x,y:J-.1,z:b.z,rotY:1.15,tiltZ:-.09,tiltX:.03,sx:1.08,sy:1.58,sz:1.08,seed:.61})}Yt(48.4,1,8.9,5,1.05),Yt(51,1,8.7,4,.92),Yt(45.8,1,8.6,3,.85);for(const n of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const b=le(n.z,1,n.off);k.shrub.push({x:b.x,y:J-.14,z:b.z,rotY:o()*Math.PI*2,sx:n.sc,sy:n.sc*.88,sz:n.sc,seed:o()})}const Jo=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const n of Jo)if(Yt(n.z,n.side,n.off,n.rocks,.78),n.bamboo&&ao(n.z+.5,n.side,n.off+.75,9,2,5.1),n.shrub){const b=le(n.z-.4,n.side,n.off-.15),T=.54+o()*.18;k.shrub.push({x:b.x,y:J-.12,z:b.z,rotY:o()*Math.PI*2,sx:T,sy:T*.84,sz:T,seed:o()})}const Ko=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const n of Ko){const b=n.z1-n.z0;if(b<1.8)continue;const T=Math.max(1,Math.round(b/2.25)),P=[];for(let F=0;F<=T;F++){const B=n.z0+b*F/T,L=ce(B),E=Ce(B),I=L+n.side*(E+.26),O=Qt(B);P.push({x:I,y:J-.02,z:B,rotY:-O}),k.railingPosts.push({x:I,y:J-.02,z:B,rotY:-O})}for(let F=0;F<T;F++){const B=P[F],L=P[F+1],E=L.x-B.x,I=L.z-B.z,O=Math.hypot(E,I);k.railingSpans.push({x:.5*(B.x+L.x),y:J-.02,z:.5*(B.z+L.z),rotY:Math.atan2(E,I),len:O+.04})}}const $o=[k.waterfront,k.cornerL,k.courtyard,k.library,k.corridor,k.paifang,k.zzRowhouse,k.zzSkywell,k.zzGable,k.zzShop,k.oldCottage,k.oldTwoJin,k.annexCottage,k.annexLeanto],Lt=[];for(const n of $o)for(let b=0;b<n.length;b++)Lt.push(n[b]);const Co=(n,b,T,P=9.5)=>{const F=P*P;for(let B=0;B<Lt.length;B++){const L=Lt[B].x-n,E=Lt[B].z-b;if(E*T>.4&&L*L+E*E<=F)return!0}return!1},Po=(n,b,T=.35)=>n>Bt(b)-T&&n<Dt(b)+T,It=n=>{if(!(n.length<2)){for(let b=0;b<n.length;b++){const T=n[b],P=n[Math.max(0,b-1)],F=n[Math.min(n.length-1,b+1)],B=Math.atan2(F.x-P.x,F.z-P.z);k.railingPosts.push({x:T.x,y:J-.02,z:T.z,rotY:B})}for(let b=0;b<n.length-1;b++){const T=n[b],P=n[b+1],F=P.x-T.x,B=P.z-T.z,L=Math.hypot(F,B);k.railingSpans.push({x:.5*(T.x+P.x),y:J-.02,z:.5*(T.z+P.z),rotY:Math.atan2(F,B),len:L+.04})}}},jo=2.25;for(let n=0;n<Re.length;n++){const b=Re[n],T=ce(b.z),P=Ce(b.z),F=3.2,B=Math.min(b.length-2,46),L=Math.max(2,Math.round((B-F)/jo));for(const E of[-1,1]){let I=[];for(let O=0;O<=L;O++){const X=F+(B-F)*O/L,$=T+b.side*(P+X),Z=$e(b,X)+E*(ht(b,X)+.22);let q=Po($,Z,.35)||!Co($,Z,E,9.5);if(!q){for(let ae=0;ae<Qe.length;ae++)if(ut(ae,$,Z,.55)){q=!0;break}}q?(It(I),I=[]):I.push({x:$,z:Z})}It(I)}}for(let n=0;n<Qe.length;n++){const b=Qe[n],T=Re[b.parentIdx],P=ce(T.z),F=Ce(T.z),B=b.startD,L=Math.min(b.endD-2,46);if(L<=B+2)continue;const E=Math.max(2,Math.round((L-B)/jo));for(const I of[-1,1]){let O=[];for(let X=0;X<=E;X++){const $=B+(L-B)*X/E,Z=P+T.side*(F+$),q=zt(b,$)+I*(St(b,$)+.22);let ae=Po(Z,q,.35)||!Co(Z,q,I,9.5);if(!ae){for(let se=0;se<Re.length;se++)if(ct(se,Z,q,.55)){ae=!0;break}}ae?(It(O),O=[]):O.push({x:Z,z:q})}It(O)}}const qo=[{z:-31.2,side:-1,off:3.4,sc:.68},{z:-31.2,side:1,off:3.4,sc:.68},{z:-56.2,side:-1,off:3.6,sc:.72},{z:-56.2,side:1,off:3.6,sc:.72},{z:20.2,side:-1,off:3,sc:.62},{z:20.2,side:1,off:3,sc:.62},{z:-19.8,side:-1,off:3.2,sc:.64},{z:-19.8,side:1,off:3.2,sc:.64}];for(const n of qo){const b=le(n.z,n.side,n.off);ft(b.x,b.z,3.2*n.sc)&&k.woodland.push({x:b.x,y:J-.25,z:b.z,rotY:o()*Math.PI*2,sx:n.sc*.88,sy:n.sc*.96,sz:n.sc*.88,seed:o()})}const xt=R?34:52,Qo=R?13:10.5,es=R?-98:-140;for(let n=64;n>=es;n-=Qo)for(const b of[-1,1]){const T=Math.sin(n*.068+b*1.35)*3.8+Math.cos(n*.031-b*.7)*2.4,P=Math.sin(n*.095-b*.8)>.72,F=R?[xt+3.2]:P?[xt+2.8]:[xt+2.8,xt+9.2+T*.45];for(const B of F){if(o()<.16)continue;const L=ce(n),E=Ce(n),I=L+b*(E+Math.max(xt+2,B)+(o()-.5)*3.2),O=n+(o()-.5)*3,X=.96+o()*.42;ft(I,O,3*X*.72)&&k.woodland.push({x:I,y:Ve(I,O)-.35,z:O,rotY:o()*Math.PI*2,sx:X*1.05,sy:X*.94,sz:X*1.05,seed:o()})}}const ts=R?[-94]:[-129,-138];for(const n of ts){const b=ce(n),T=Ce(n);for(const P of[-1,1])for(let F=3.8;F<=xt+20;F+=7.8){const B=b+P*(T+F+(o()-.5)*2.8),L=n+(o()-.5)*3.2,E=1.44+o()*.48;ft(B,L,3.4*E*.72)&&k.woodland.push({x:B,y:Ve(B,L)-.4,z:L,rotY:o()*Math.PI*2,sx:E*1.15,sy:E*1.06,sz:E*1.15,seed:o()})}}const os=R?[66,76]:[66,75,85];for(const n of os){const b=ce(n),T=Ce(n);for(const P of[-1,1])for(let F=9.5;F<=xt+20;F+=7.8){const B=b+P*(T+F+(o()-.5)*2.8),L=n+(o()-.5)*3.2;if(L<70&&Math.abs(B)<16)continue;const E=1.4+o()*.46;ft(B,L,3.4*E*.72)&&k.woodland.push({x:B,y:Ve(B,L)-.4,z:L,rotY:o()*Math.PI*2,sx:E*1.14,sy:E*1.05,sz:E*1.14,seed:o()})}}for(let n=0;n<k.walls.length;n++){const b=k.walls[n],T=Math.max(1,Math.round(b.len/4.2)),P=b.len/T,F=Math.cos(b.rotY),B=Math.sin(b.rotY),L=(b.height||2.25)/2.25;for(let E=0;E<T;E++){const I=(E-(T-1)*.5)*P;k.oldWalls.push({x:b.x+F*I,y:b.y!==void 0?b.y:J,z:b.z-B*I,rotY:b.rotY,sx:P/4,sy:L,sz:1,side:b.x>=0?1:-1,tier:1,seed:o()})}}return k},[R]);return s.jsxs("group",{name:"SuzhouInstancedVillage",children:[s.jsx(Je,{gltfScene:e.scene,placements:C.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:S.plinthMap,floorBlendMaxY:1.15}),s.jsx(Je,{gltfScene:i.scene,placements:C.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.46}),s.jsx(Je,{gltfScene:a.scene,placements:C.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.56}),s.jsx(Je,{gltfScene:c.scene,placements:C.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.52}),s.jsx(Je,{gltfScene:g.scene,placements:C.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:S.plinthMap,floorBlendMaxY:1.32}),s.jsx(Je,{gltfScene:p.scene,placements:C.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:1.26}),s.jsx(Je,{gltfScene:x.scene,placements:C.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.34}),s.jsx(Je,{gltfScene:j.scene,placements:C.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.32}),s.jsx(Je,{gltfScene:l.scene,placements:C.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.32}),s.jsx(Je,{gltfScene:w.scene,placements:C.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.34}),s.jsx(Je,{gltfScene:m.scene,placements:C.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.24}),s.jsx(Je,{gltfScene:r.scene,placements:C.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.28}),s.jsx(Je,{gltfScene:f.scene,overrideMaterial:h,placements:C.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.24}),s.jsx(Je,{gltfScene:z.scene,overrideMaterial:h,placements:C.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:S.plinthMap,floorBlendMaxY:.24}),s.jsx(Je,{gltfScene:u.scene,overrideMaterial:h,placements:C.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),s.jsx($s,{propsData:C.props,stoneMat:W.Mat_Bluestone,clayMat:W.Mat_ClayJar,wallMat:W.Mat_Plaster,tileMat:W.Mat_RoofTile,timberMat:W.Mat_Timber,glowMat:y}),s.jsx(qs,{gltfScene:M.scene,placements:C.scenicRocks,albedoMap:S.plinthMap,normalMap:S.plinthNorm}),s.jsx(Qs,{placements:C.bambooStalks}),s.jsx(ea,{posts:C.railingPosts,spans:C.railingSpans,stoneMat:H}),s.jsx(Zt,{placements:C.bamboo,material:_.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),s.jsx(Zt,{placements:C.willow,material:_.willow,width:3.7,height:5,crossCount:3,reflect:!0}),s.jsx(Zt,{placements:C.shrub,material:_.shrub,width:2.8,height:1.9,crossCount:3,addCanopyCap:!0}),s.jsx(Zt,{placements:C.woodland,material:_.woodland,width:8,height:7.6,crossCount:3,addCanopyCap:!0}),s.jsx(ta,{boatMesh:d,count:3})]})}const Pt="assets/draco/",Y=()=>null;function Xt(t,e,i=1.15,a=null,c=-1,g="#ffffff",p=.22,v=1){let x=null;return t.traverse(j=>{!x&&j.isMesh&&j.geometry&&(x={geometry:j.geometry,material:so(j.material,{fogStart:66,fogEnd:305,waterDamp:p,brightness:i,colorTint:g,plasterLift:v,bluestoneMap:a,floorBlendMaxY:c,cacheKey:e})})}),x}function At(t,e){const i=[];return t.traverse(a=>{if(a.isMesh&&a.name.startsWith(e+"__")){const c=a.name.slice((e+"__").length);if(!a.geometry.attributes.color){const g=new Float32Array(a.geometry.attributes.position.count*3).fill(1);a.geometry.setAttribute("color",new bo(g,3))}i.push({slot:c,geometry:a.geometry})}}),i}function Jt({parts:t,materials:e,position:i=[0,0,0],rotation:a=[0,0,0],scale:c=1}){return s.jsx("group",{position:i,rotation:a,scale:c,children:t.map((g,p)=>s.jsx("mesh",{geometry:g.geometry,material:e[g.slot]||e.Mat_Plaster,raycast:Y},p))})}function sa(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#363a35",e.fillRect(0,0,256,256),e.save(),e.beginPath(),e.arc(128,128,118,0,Math.PI*2),e.clip(),e.fillStyle="#343934",e.fillRect(0,0,128,256),e.fillStyle="#cfc7b2",e.fillRect(128,0,128,256),e.beginPath(),e.arc(128,69,59,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.beginPath(),e.arc(128,187,59,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,69,16,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,187,16,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.restore(),e.strokeStyle="#7a6b4f",e.lineWidth=8,e.beginPath(),e.arc(128,128,116,0,Math.PI*2),e.stroke();const i=new jt(t);return i.colorSpace=Pe,i}function aa(t=.88,e=2.58,i=.256,a=6){const c=[],g=[],p=[];for(let x=0;x<=a;x++){const j=x/a,l=-i+j*i*2,w=Math.sin(l),m=Math.cos(l);c.push(w*t,m*t,0),g.push(j,0),c.push(w*e,m*e,0),g.push(j,1)}for(let x=0;x<a;x++){const j=x*2,l=j+1,w=j+2,m=j+3;p.push(j,w,l,l,w,m)}const v=new nt;return v.setAttribute("position",new we(c,3)),v.setAttribute("uv",new we(g,2)),v.setIndex(p),v.computeVertexNormals(),v}function Kt({width:t,height:e,border:i=.068,matPad:a=.045,depth:c=.068,woodMat:g,silkMat:p}){const v=t+(a+i)*2,x=e+(a+i)*2,j=t*.5+a+i*.5,l=e*.5+a+i*.5;return s.jsxs("group",{children:[s.jsx("mesh",{position:[0,0,-.015],material:p,raycast:Y,children:s.jsx("boxGeometry",{args:[t+a*2,e+a*2,c*.55]})}),s.jsx("mesh",{position:[0,l,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[v,i,c]})}),s.jsx("mesh",{position:[0,-l,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[v,i,c]})}),s.jsx("mesh",{position:[-j,0,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[i,x-i*2,c]})}),s.jsx("mesh",{position:[j,0,0],material:g,raycast:Y,children:s.jsx("boxGeometry",{args:[i,x-i*2,c]})})]})}function wt({size:t=[6,5,4],position:e=[0,2.5,0],handlers:i}){return s.jsxs("mesh",{position:e,...i,children:[s.jsx("boxGeometry",{args:t}),s.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function na({bridgeFanFlipped:t,onHoverArtifact:e,onClickArtifact:i}){const a=We("assets/models/suzhou-landmarks.glb",Pt),c=We("assets/models/hy-stone-bridge.glb?v=warm3",Pt),g=We("assets/models/hy-exhibit-pavilion.glb?v=warm3",Pt),p=We("assets/models/hy-opera-stage.glb?v=warm3",Pt),v=We("assets/models/hy-corridor-bridge.glb",Pt),x=We("assets/models/suzhou-museum-hall.glb?v=v3",Pt),j=Uo(!1),l=Gt({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),w=G.useMemo(()=>([l.map,l.normalMap,l.roughnessMap,l.stuccoMap,l.stuccoNorm,l.stuccoRough,l.graniteMap,l.graniteNorm,l.graniteRough].forEach(A=>{A.wrapS=Ae,A.wrapT=Ae,A.anisotropy=4,A.needsUpdate=!0}),l.map.repeat.set(2.4,2.4),l.normalMap.repeat.set(2.4,2.4),l.roughnessMap.repeat.set(2.4,2.4),l.map.colorSpace=Pe,l.stuccoMap.colorSpace=Pe,l.graniteMap.colorSpace=Pe,l.bambooCard.colorSpace=Pe,l.pineCard.colorSpace=Pe,new ke({color:"#c8c3b6",map:l.map,normalMap:l.normalMap,normalScale:new Ee(1.15,1.15),roughnessMap:l.roughnessMap,roughness:.8,metalness:0,fog:!0})),[l]),m=G.useMemo(()=>Xt(c.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[c.scene]),r=G.useMemo(()=>Xt(g.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[g.scene]),f=G.useMemo(()=>Xt(p.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[p.scene]),z=G.useMemo(()=>Xt(v.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[v.scene]),u=G.useMemo(()=>{const A=(K,de)=>{const ge=new ke({vertexColors:!0,...K}),me=so(ge,de);return K.roughness!==void 0&&(me.roughness=K.roughness),K.metalness!==void 0&&(me.metalness=K.metalness),K.normalScale&&(me.normalScale=K.normalScale),ge.dispose(),me};return{Mat_MuseumWhite:A({color:"#eae8e1",map:l.stuccoMap,normalMap:l.stuccoNorm,normalScale:new Ee(1.35,1.35),roughnessMap:l.stuccoRough,roughness:.78,metalness:0},{waterDamp:.22,brightness:1.04}),Mat_ChinaBlack:A({color:"#282e30",map:l.graniteMap,normalMap:l.graniteNorm,normalScale:new Ee(1.35,1.35),roughnessMap:l.graniteRough,roughness:.4,metalness:.12},{waterDamp:.38,brightness:1.02}),Mat_MuseumCedar:A({color:"#cc9150",map:j.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new Q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:A({color:"#c6cac7",map:l.graniteMap,normalMap:l.graniteNorm,normalScale:new Ee(1.55,1.55),roughnessMap:l.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:A({color:"#7f867f",map:l.map,normalMap:l.normalMap,normalScale:new Ee(2.15,2.15),roughnessMap:l.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new tt({uniforms:{...xs.fog,uTint:{value:new Q("#b2c2ca")},uSkyZenith:{value:new Q("#b8c1c7")},uSkyHorizon:{value:new Q("#dfe5e7")},uWarmBounce:{value:new Q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:Ge,depthWrite:!1,fog:!0}),Mat_WarmGlow:new ke({color:"#ffecd0",emissive:"#ffba52",emissiveIntensity:2.35,roughness:.32,side:Ge,fog:!0}),gardenBamboo:Mt({map:l.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:Mt({map:l.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[j,l]),M=G.useMemo(()=>({pavilion:At(a.scene,"Landmark_Pavilion"),doublePavilion:At(a.scene,"Landmark_DoublePavilion"),stoneBridge:At(a.scene,"Landmark_StoneBridge"),corridorBridge:At(a.scene,"Landmark_CorridorBridge"),museumHall:At(x.scene,"MuseumHall")}),[a.scene,x.scene]),h=Gt({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});G.useMemo(()=>{Object.values(h).forEach(A=>{A.colorSpace=Pe,A.needsUpdate=!0})},[h]);const W=G.useMemo(()=>sa(),[]),y=G.useMemo(()=>aa(.88,2.58,.256,6),[]);G.useEffect(()=>()=>{W.dispose(),y.dispose()},[W,y]);const d=G.useMemo(()=>({bronze:new ke({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new ke({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new ke({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new ke({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new ke({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new ke({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new ke({color:"#7a322a",roughness:.76,fog:!0}),lantern:new ke({color:"#ffe09a",emissive:"#ffb845",emissiveIntensity:3.85,roughness:.3,fog:!0}),lanternGlow:new Yo({map:No(),color:"#ffd47a",transparent:!0,opacity:1,blending:Lo,depthWrite:!1,fog:!0}),museumGlass:new ke({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new Io({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new ke({color:"#a4865b",roughness:.6,fog:!0})}),[]),S=G.useMemo(()=>({intel:mt(h.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:mt(h.code,{softenAmount:.62,fogBoost:1.2,shade:.66,desat:.32,paperTint:"#d5ccb5"}),expo:mt(h.expo,{softenAmount:.62,fogBoost:1.2,shade:.68,desat:.3,paperTint:"#d8cfb9"}),banners:[fo(h.p1,{phase:0,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"}),fo(h.p2,{phase:1.9,swayAmp:.12,shade:.62,desat:.34,paperTint:"#d5cebc"}),fo(h.p3,{phase:3.7,swayAmp:.11,shade:.62,desat:.34,paperTint:"#d5cebc"})],fanEn:[h.b1_en,h.b2_en,h.b3_en,h.b4_en,h.b5_en].map(A=>mt(A,{side:Ge,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),fanZh:[h.b1_zh,h.b2_zh,h.b3_zh,h.b4_zh,h.b5_zh].map(A=>mt(A,{side:Ge,softenAmount:.26,fogBoost:1.05,shade:.78,desat:.2,paperTint:"#e2dac6"})),linkedin:[h.li1,h.li2,h.li4].map(A=>mt(A,{side:Ge,softenAmount:.7,fogBoost:1.38,shade:.68,desat:.28,paperTint:"#dcd3bd"})),webDesk:mt(h.webDesk,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"}),webMob:mt(h.webMob,{softenAmount:.68,fogBoost:1.32,shade:.64,desat:.34,paperTint:"#d6cdb6"})}),[h,W]),H=G.useRef(),_=G.useRef(),R=G.useRef(),C=G.useRef(),o=G.useRef(),k=G.useRef(0),N=G.useRef([]),U=G.useRef(null),V=G.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});G.useEffect(()=>{H.current&&H.current.traverse(A=>{(A.isMesh||A.isSprite)&&A.material&&A.material.colorWrite!==!1&&A.layers.enable(1)})},[m,r,f,M.museumHall]),Wt((A,K)=>{const de=Math.min(K,.05),ge=A.clock.elapsedTime;if(_.current&&(_.current.rotation.y+=de*.42),R.current&&(R.current.rotation.x+=de*.34),C.current&&(C.current.rotation.z-=de*.28),o.current){const ue=t?Math.PI:0;k.current+=(ue-k.current)*Math.min(1,de*6.5),o.current.rotation.y=k.current}for(let ue=0;ue<N.current.length;ue++){const Ye=N.current[ue];Ye&&(Ye.rotation.z=Math.sin(ge*1.8+ue*1.4)*.085)}const me=V.current,qe=Math.min(1,de*7);for(const ue of Object.keys(me)){const Ye=U.current===ue?1:0;me[ue]+=(Ye-me[ue])*qe}S.intel.uniforms.uHover.value=me.intel,S.code.uniforms.uHover.value=me.codeVideo,S.expo.uniforms.uHover.value=me.expoVideo;for(let ue=0;ue<S.banners.length;ue++)S.banners[ue].uniforms.uTime.value=ge,S.banners[ue].uniforms.uHover.value=me.poster;for(let ue=0;ue<S.fanEn.length;ue++)S.fanEn[ue].uniforms.uHover.value=me.brochure,S.fanZh[ue].uniforms.uHover.value=me.brochure;for(let ue=0;ue<S.linkedin.length;ue++)S.linkedin[ue].uniforms.uHover.value=me.linkedin;S.webDesk.uniforms.uHover.value=me.web,S.webMob.uniforms.uHover.value=me.web,u.gardenBamboo.uniforms.uTime.value=ge,u.gardenPine.uniforms.uTime.value=ge});const D=A=>({onPointerOver:K=>{K.buttons===0&&(K.stopPropagation(),U.current=A,document.body.style.cursor="pointer",e&&e({key:A,x:K.clientX,y:K.clientY}))},onPointerMove:K=>{K.buttons===0&&(K.stopPropagation(),e&&e({key:A,x:K.clientX,y:K.clientY}))},onPointerOut:K=>{K.stopPropagation(),U.current===A&&(U.current=null),document.body.style.cursor="grab",e&&e(null)},onClick:K=>{K.stopPropagation(),!(K.delta>8)&&i&&i(A)}}),ee=Be.intel.placement,te=Be.codeVideo.placement,oe=Be.expoVideo.placement,je=Be.poster.placement,re=Be.brochure.placement,be=Be.linkedin.placement,ze=Be.web.placement,Me=[-1.03,-.515,0,.515,1.03],ie=G.useMemo(()=>{const A=[{x:-3.05,y:4.55,z:1.72},{x:3.05,y:4.55,z:1.72}];if(!m||!m.geometry||!m.geometry.attributes.position)return A;const K=m.geometry.attributes.position,de=1.04,ge=.72,me=.94,qe=ue=>{let Ye=-1/0,Tt=0,rt=0;for(let Ke=0;Ke<K.count;Ke++){const dt=K.getX(Ke)*de,vt=K.getY(Ke)*ge,Ct=K.getZ(Ke)*me;Math.abs(dt-ue)<.38&&Ct>1&&vt>Ye&&(Ye=vt)}if(!Number.isFinite(Ye))return{x:ue,y:4.55,z:1.72};for(let Ke=0;Ke<K.count;Ke++){const dt=K.getX(Ke)*de,vt=K.getY(Ke)*ge,Ct=K.getZ(Ke)*me;Math.abs(dt-ue)<.38&&Ct>1&&vt>=Ye-.14&&(Tt+=Ct,rt+=1)}const kt=rt>0?Tt/rt:1.72;return{x:ue,y:Ye-.06,z:kt}};return[qe(-3.05),qe(3.05)]},[m]),Fe=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:S.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:S.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:S.banners[2],yaw:0}],Ne=[{x:-2.4,mat:S.linkedin[0]},{x:0,mat:S.linkedin[1]},{x:2.4,mat:S.linkedin[2]}];return s.jsxs("group",{ref:H,name:"SevenInteractiveExhibits",children:[s.jsxs("group",{position:[ee.x,.89,ee.z],rotation:[0,ee.rotY,0],children:[s.jsx(wt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:D("intel")}),s.jsxs("group",{scale:.92,children:[r?s.jsx("mesh",{geometry:r.geometry,material:r.material,raycast:Y}):s.jsx(Jt,{parts:M.pavilion,materials:j,scale:.78}),s.jsxs("group",{position:[1.19,2.78,1.72],children:[s.jsx(Kt,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:d.rosewood,silkMat:d.darkTimber}),s.jsx("mesh",{position:[0,0,.028],material:S.intel,raycast:Y,children:s.jsx("planeGeometry",{args:[2.96,1.79]})})]}),s.jsxs("group",{position:[-1.92,3.68,1.56],children:[s.jsx("mesh",{position:[0,.24,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),s.jsx("sprite",{scale:[1.55,1.55,1],material:d.lanternGlow,raycast:Y})]}),[-2.72,2.72].map((A,K)=>s.jsxs("group",{position:[A,4.02,1.72],children:[s.jsx("mesh",{position:[0,.25,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),s.jsx("mesh",{position:[0,.17,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),s.jsx("mesh",{position:[0,-.17,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),s.jsx("mesh",{position:[0,-.29,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]},K)),s.jsx("pointLight",{position:[0,3.2,1.2],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),s.jsxs("group",{position:[te.x,.36,te.z],rotation:[0,te.rotY,0],children:[s.jsx(wt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:D("codeVideo")}),s.jsx("mesh",{position:[0,.16,0],material:w,raycast:Y,children:s.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),s.jsx("mesh",{position:[0,.88,0],material:w,raycast:Y,children:s.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),s.jsx("mesh",{position:[0,1.06,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),s.jsx("mesh",{position:[0,1.92,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),s.jsxs("group",{position:[0,3.3,0],children:[s.jsx("mesh",{ref:_,material:d.bronze,raycast:Y,children:s.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),s.jsx("mesh",{ref:R,material:d.bronze,rotation:[.6,.4,0],raycast:Y,children:s.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),s.jsx("mesh",{ref:C,material:d.bronze,rotation:[1.2,.2,.8],raycast:Y,children:s.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),s.jsx(Kt,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:d.bronze,silkMat:d.darkTimber}),s.jsx("mesh",{position:[0,0,.038],material:S.code,raycast:Y,children:s.jsx("planeGeometry",{args:[2.24,1.26]})}),s.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:S.code,raycast:Y,children:s.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.55,2.55].map((A,K)=>{const de=A<0?1:-1;return s.jsxs("group",{position:[A,.88,1.15],children:[s.jsx("mesh",{position:[0,1.65,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.045,.068,3.3,8]})}),s.jsx("mesh",{position:[de*.34,3.24,0],rotation:[0,0,Math.PI*.5],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.028,.036,.72,6]})}),s.jsxs("group",{position:[de*.62,2.74,0],children:[s.jsx("mesh",{position:[0,.34,0],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),s.jsx("mesh",{position:[0,.18,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.22,.12,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),s.jsx("mesh",{position:[0,-.2,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]})]},K)}),s.jsx("pointLight",{position:[0,3.6,1.25],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),s.jsxs("group",{position:[oe.x,.86,oe.z],rotation:[0,oe.rotY,0],children:[s.jsx(wt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:D("expoVideo")}),s.jsx("mesh",{position:[0,-.82,0],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),s.jsxs("group",{scale:.92,children:[f&&s.jsx("mesh",{geometry:f.geometry,material:f.material,raycast:Y}),s.jsxs("group",{position:[0,3.29,-1.88],children:[s.jsx(Kt,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:d.rosewood,silkMat:d.silkMount}),s.jsx("mesh",{position:[0,0,.036],material:S.expo,raycast:Y,children:s.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((A,K)=>s.jsxs("group",{position:[A,4.18,1.78],children:[s.jsx("mesh",{position:[0,.24,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]},K)),s.jsx("pointLight",{position:[0,3.6,1.5],color:"#ffa244",intensity:5.1,distance:12,decay:2})]})]}),s.jsxs("group",{position:[je.x,0,je.z],rotation:[0,je.rotY,0],children:[s.jsx(wt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:D("poster")}),s.jsx("mesh",{position:[0,.18,.15],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[9.4,1.95,3.8]})}),s.jsx("mesh",{position:[0,1.18,.15],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[9.65,.12,4.05]})}),s.jsx("mesh",{position:[0,.72,2.28],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[3.4,.28,.56]})}),s.jsx("mesh",{position:[0,.36,2.68],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[3.4,.28,.56]})}),Fe.map((A,K)=>{const ge=1.24+A.poleH,me=A.w+.58,qe=A.armDir*(me*.52),ue=ge-.38-A.h*.5;return s.jsxs("group",{position:[A.x,0,A.z],rotation:[0,A.yaw,0],children:[s.jsx("mesh",{position:[0,1.24+.34,0],material:w,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((Ye,Tt)=>s.jsx("mesh",{position:[Ye,1.24+.96,0],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[.1,1.28,.18]})},Tt)),s.jsx("mesh",{position:[0,1.24+A.poleH*.5,0],material:d.rosewood,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.075,.125,A.poleH,10]})}),s.jsx("mesh",{position:[0,ge+.26,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.11,.52,8]})}),s.jsx("mesh",{position:[0,ge-.04,0],material:d.bronze,raycast:Y,children:s.jsx("sphereGeometry",{args:[.12,8,8]})}),s.jsx("mesh",{position:[qe,ge-.34,0],rotation:[0,0,Math.PI*.5],material:d.rosewood,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.045,.055,me,8]})}),s.jsx("mesh",{position:[A.armDir*(me+.06),ge-.34,0],material:d.bronze,raycast:Y,children:s.jsx("sphereGeometry",{args:[.075,8,8]})}),s.jsx("mesh",{position:[A.armDir*.44,ge-.72,0],rotation:[0,0,A.armDir*-.75],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),s.jsx("mesh",{position:[qe,ue,.03],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[A.w,A.h,10,18]})}),s.jsxs("group",{position:[A.armDir*(me-.04),ge-.86,0],children:[s.jsx("mesh",{position:[0,.34,0],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.38,6]})}),s.jsx("mesh",{position:[0,.18,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.23,.12,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.17,.14,.34,6]})}),s.jsx("mesh",{position:[0,-.24,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.042,.24,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]})]},K)}),s.jsx("pointLight",{position:[0,5.2,.9],color:"#ffa244",intensity:5.1,distance:14,decay:2})]}),s.jsxs("group",{position:[re.x,-.35,re.z],rotation:[0,re.rotY,0],children:[s.jsx(wt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:D("brochure")}),m?s.jsx("mesh",{geometry:m.geometry,material:m.material,scale:[1.04,.72,.94],raycast:Y}):s.jsx(Jt,{parts:M.stoneBridge,materials:j,scale:[1.06,.75,.94]}),s.jsxs("group",{position:[0,5.02,0],scale:.86,children:[s.jsx("mesh",{position:[0,.16,0],material:w,raycast:Y,children:s.jsx("boxGeometry",{args:[2.25,.32,.68]})}),s.jsx("mesh",{position:[0,.38,0],material:d.rosewood,raycast:Y,children:s.jsx("boxGeometry",{args:[1.55,.16,.38]})}),s.jsxs("group",{ref:o,position:[0,.62,0],children:[s.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((A,K)=>s.jsx("mesh",{position:[Math.sin(A)*1.34,Math.cos(A)*1.34,0],rotation:[0,0,-A],material:d.rosewood,raycast:Y,children:s.jsx("boxGeometry",{args:[.1,2.72,.06]})},K)),Me.map((A,K)=>{const de=K%2===0?.015:-.015;return s.jsxs("group",{position:[0,0,de],rotation:[0,0,-A],children:[s.jsx("mesh",{position:[0,.72,-.012],material:d.bambooRib,raycast:Y,children:s.jsx("boxGeometry",{args:[.045,1.44,.024]})}),s.jsx("mesh",{geometry:y,position:[0,0,.012],material:S.fanEn[K],raycast:Y}),s.jsx("mesh",{geometry:y,position:[0,0,-.012],rotation:[0,Math.PI,0],material:S.fanZh[K],raycast:Y})]},K)})]})]}),ie.map((A,K)=>{const de=A.x<0?1:-1;return s.jsxs("group",{position:[A.x,A.y,A.z],children:[s.jsx("mesh",{position:[0,-.02,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.105,.12,.22,8]})}),s.jsx("mesh",{position:[0,.62,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.032,.044,1.32,8]})}),s.jsx("mesh",{position:[de*.28,1.24,0],rotation:[0,0,Math.PI*.5],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.022,.028,.58,6]})}),s.jsxs("group",{position:[de*.5,.78,0],children:[s.jsx("mesh",{position:[0,.31,0],material:d.darkTimber,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.014,.014,.34,6]})}),s.jsx("mesh",{position:[0,.17,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.21,.11,6]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.155,.125,.3,6]})}),s.jsx("mesh",{position:[0,-.19,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.018,.038,.15,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]})]},K)}),s.jsx("pointLight",{position:[0,6.7,1.55],color:"#ffa244",intensity:5.1,distance:13,decay:2})]}),s.jsxs("group",{position:[be.x,0,be.z],rotation:[0,be.rotY,0],children:[s.jsx(wt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:D("linkedin")}),z?s.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:z.geometry,material:z.material,raycast:Y}):s.jsx(Jt,{parts:M.corridorBridge,materials:j,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([A,K,de],ge)=>s.jsxs("group",{ref:me=>{N.current[ge]=me},position:[A,K,de],children:[s.jsx("mesh",{position:[0,-.22,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),s.jsx("mesh",{position:[0,-.52,0],material:d.bronze,raycast:Y,children:s.jsx("coneGeometry",{args:[.15,.3,8]})}),s.jsx("mesh",{position:[0,-.8,0],material:d.crimson,raycast:Y,children:s.jsx("boxGeometry",{args:[.065,.32,.02]})})]},ge)),Ne.map((A,K)=>s.jsxs("group",{position:[A.x,4.46,0],scale:.72,children:[[-.58,.58].map((de,ge)=>s.jsx("mesh",{position:[de,1.06,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},ge)),s.jsx(Kt,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:d.rosewood,silkMat:d.silkMount}),s.jsx("mesh",{position:[0,0,.06],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[1.42,1.42]})}),s.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[1.42,1.42]})}),s.jsx("mesh",{position:[0,-.94,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),s.jsx("mesh",{position:[0,-1.12,0],material:d.crimson,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},K)),[-3.85,3.85].map((A,K)=>s.jsxs("group",{position:[A,4.82,1.78],children:[s.jsx("mesh",{position:[0,.26,0],material:d.bronze,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),s.jsx("mesh",{material:d.lantern,raycast:Y,children:s.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),s.jsx("sprite",{scale:[1.95,1.95,1],material:d.lanternGlow,raycast:Y})]},K)),s.jsx("pointLight",{position:[0,4.1,.8],color:"#ffa244",intensity:5.1,distance:12,decay:2})]}),s.jsxs("group",{position:[ze.x,0,ze.z],rotation:[0,ze.rotY,0],children:[s.jsx(wt,{size:[19.5,12.2,13.5],position:[0,6.2,0],handlers:D("web")}),s.jsxs("group",{scale:1.06,children:[s.jsx(Jt,{parts:M.museumHall,materials:u}),s.jsx("mesh",{position:[-2.1,3.3,-3.32],material:S.webDesk,raycast:Y,children:s.jsx("planeGeometry",{args:[4.3,2.5]})}),s.jsx("mesh",{position:[-2.1,3.3,-3.22],material:d.museumGlass,raycast:Y,children:s.jsx("planeGeometry",{args:[4.34,2.54]})}),s.jsx("mesh",{position:[-7.65,3.26,-3.52],material:S.webMob,raycast:Y,children:s.jsx("planeGeometry",{args:[1.48,2.42]})}),s.jsx("mesh",{position:[-7.65,3.26,-3.42],material:d.museumGlass,raycast:Y,children:s.jsx("planeGeometry",{args:[1.52,2.46]})}),[{pos:[-11.8,1.35,1.2],w:4.4,h:5,mat:u.gardenPine},{pos:[-10.8,1.25,-2],w:3.2,h:4.6,mat:u.gardenBamboo},{pos:[1.6,1.3,-2.2],w:3,h:4.4,mat:u.gardenBamboo},{pos:[11.9,1.35,1.4],w:4,h:4.8,mat:u.gardenPine},{pos:[11.2,1.25,-2.4],w:3.2,h:4.7,mat:u.gardenBamboo}].map((A,K)=>s.jsxs("group",{position:A.pos,rotation:[0,K*.9,0],children:[s.jsx("mesh",{position:[0,A.h*.5,0],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[A.w,A.h]})}),s.jsx("mesh",{position:[0,A.h*.5,0],rotation:[0,Math.PI*.52,0],material:A.mat,raycast:Y,children:s.jsx("planeGeometry",{args:[A.w,A.h]})})]},K))]})]})]})}const ra=Mo.memo(na),ia=new wo().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function la({quality:t}){const{gl:e,scene:i,camera:a}=to(),c=G.useRef(),g=G.useMemo(()=>Gs(null),[]),p=G.useMemo(()=>_s(),[]);G.useEffect(()=>{let l=!1,w=null;return new ys().load("assets/textures/jiangnan/water_ripple_normal.webp",r=>{if(l){r.dispose();return}r.wrapS=Ae,r.wrapT=Ae,r.colorSpace=Do,r.anisotropy=4,r.needsUpdate=!0,w=r,g.uniforms.uNormalMap.value=r,g.uniforms.uHasNormalMap.value=1}),()=>{l=!0,w&&w.dispose()}},[g]),G.useEffect(()=>()=>{g.dispose(),p.dispose()},[g,p]);const v=G.useMemo(()=>{if(t==="low")return null;const l=t==="high"?384:256,w=new ws(l,l,{minFilter:qt,magFilter:qt,format:bs,depthBuffer:!0,stencilBuffer:!1}),m=new Ms;m.layers.set(1);const r=new he,f=new he,z=new he,u=new wo;return{rt:w,virtualCam:m,lookDir:r,target:f,up:z,reflMatrix:u}},[t]);G.useEffect(()=>(v?(g.uniforms.uReflectMap.value=v.rt.texture,g.uniforms.uUseReflect.value=1):(g.uniforms.uReflectMap.value=null,g.uniforms.uUseReflect.value=0),()=>{v&&v.rt.dispose()}),[v,g]);const x=t==="high"?520:t==="medium"?280:140,j=G.useMemo(()=>{const l=new oo(.022,1.35),w=new zs;w.index=l.index,w.attributes.position=l.attributes.position;const m=new Float32Array(x*3),r=new Float32Array(x);for(let f=0;f<x;f++)m[f*3+0]=(Math.random()-.5)*68,m[f*3+1]=Math.random()*28,m[f*3+2]=(Math.random()-.5)*68,r[f]=15+Math.random()*8.5;return w.setAttribute("aOffset",new _t(m,3)),w.setAttribute("aSpeed",new _t(r,1)),w.instanceCount=x,l.dispose(),w},[x]);return G.useEffect(()=>()=>j.dispose(),[j]),Wt(l=>{const w=l.clock.elapsedTime;g.uniforms.uTime.value=w,p.uniforms.uTime.value=w,p.uniforms.uCamPos.value.copy(a.position);const m=g.uniforms.uBoatPos.value;for(let y=0;y<3;y++){const d=bt[y];d&&d.active?m[y].set(d.x,d.z,d.dirX,d.dirZ):m[y].set(0,999,0,-1)}if(!v||!c.current)return;const{rt:r,virtualCam:f,lookDir:z,target:u,up:M,reflMatrix:h}=v;f.fov=a.fov,f.aspect=a.aspect,f.near=a.near,f.far=Math.min(a.far,135),f.updateProjectionMatrix(),f.position.set(a.position.x,-a.position.y,a.position.z),a.getWorldDirection(z),u.copy(a.position).add(z),u.y=-u.y,M.set(0,1,0).applyQuaternion(a.quaternion),M.y=-M.y,f.up.copy(M),f.lookAt(u),f.updateMatrixWorld(),f.updateMatrixWorld(!0),h.copy(ia),h.multiply(f.projectionMatrix),h.multiply(f.matrixWorldInverse),g.uniforms.uReflectMatrix.value.copy(h),c.current.visible=!1;const W=e.getRenderTarget();e.setRenderTarget(r),e.clear(),e.render(i,f),e.setRenderTarget(W),c.current.visible=!0}),s.jsx("group",{name:"CanalWaterAndRain",children:s.jsx("mesh",{ref:c,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:g,renderOrder:1,children:s.jsx("planeGeometry",{args:[360,640,1,1]})})})}Ws({maxConcurrent:6,maxRetries:1/0});function ca({ctrlRef:t,scrollEntered:e,onWaypointChange:i,onCruiseChange:a,onOverviewChange:c,onReady:g}){const{camera:p,gl:v}=to(),x=G.useRef({currentPos:new he(...Be.vista.pos),currentTarget:new he(...Be.vista.target),goalPos:new he(...Be.vista.pos),goalTarget:new he(...Be.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),j=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,l=()=>j()?210:250;G.useEffect(()=>{const u=()=>{if(typeof window>"u")return;const M=window.innerWidth/Math.max(1,window.innerHeight),h=M<1?Math.min(50,Math.max(43,Math.round(42/Math.pow(M,.24)))):42;Math.abs(p.fov-h)>.5&&(p.fov=h,p.updateProjectionMatrix())};return u(),window.addEventListener("resize",u),window.addEventListener("orientationchange",u),()=>{window.removeEventListener("resize",u),window.removeEventListener("orientationchange",u)}},[p]);const w=()=>{const u=x.current,M=u.goalPos.clone().sub(u.goalTarget);u.orbitRadius=Math.max(8,Math.min(l(),M.length())),u.orbitYaw=Math.atan2(M.x,M.z),u.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,M.y/u.orbitRadius)))},m=u=>{const M=Math.max(0,Math.min(1,(u.y-10)/60)),h=(j(),1),W=-84-M*95*h,y=76+M*100*h;u.z=Math.max(W,Math.min(y,u.z));const d=ce(u.z),S=u.x-d,H=Math.abs(S),_=24+M*125*h;H>_&&(u.x=d+Math.sign(S)*_);const R=Math.max(0,(Math.abs(u.x-d)-16)/22),C=R>0?4.5+R*24:2.2,o=Math.max(C,Ve(u.x,u.z)+1.6);u.y<o&&(u.y=o),u.y>155&&(u.y=155)},r=u=>{const M=Be[u]||Be.vista,h=new he(...M.pos),W=new he(...M.target);if(j()){const y=u==="overview"?1.16:u==="vista"?1.08:1.1,d=h.clone().sub(W).multiplyScalar(y);h.copy(W).add(d),m(h)}return{pos:h,target:W}};G.useEffect(()=>{const{pos:u,target:M}=r("vista"),h=x.current;h.currentPos.copy(u),h.currentTarget.copy(M),h.goalPos.copy(u),h.goalTarget.copy(M),p.position.copy(u),p.lookAt(M),w()},[p]),G.useImperativeHandle(t,()=>({playEntrance:()=>{const u=x.current;u.isCruise=!1,u.isOverview=!1;const{pos:M,target:h}=r("vista");u.currentPos.set(M.x,M.y+5.5,M.z+15),u.currentTarget.set(h.x,h.y+2.5,h.z),u.goalPos.copy(M),u.goalTarget.copy(h),u.isFlying=!0,w()},flyTo:u=>{const{pos:M,target:h}=r(u),W=x.current;W.isCruise=!1,W.isOverview=u==="overview",W.goalPos.copy(M),W.goalTarget.copy(h),W.isFlying=!0,w()},setCruise:u=>{const M=x.current;M.isOverview=!1,M.isCruise=u,u&&(M.isFlying=!1,M.cruiseT=0)},setOverview:u=>{const M=x.current;M.isCruise=!1,M.isOverview=u;const{pos:h,target:W}=r(u?"overview":"vista");M.goalPos.copy(h),M.goalTarget.copy(W),M.isFlying=!0,w()}}),[]),G.useEffect(()=>{const u=v.domElement;u.style.cursor="grab";const M=C=>{if(!e||C.button!==0)return;const o=x.current;o.isDragging=!0,o.lastX=C.clientX,o.lastY=C.clientY,o.isFlying=!1,o.isCruise&&(o.isCruise=!1,a&&a(!1)),o.isOverview&&(o.isOverview=!1,c&&c(!1)),w(),u.style.cursor="grabbing"},h=C=>{const o=x.current;if(!o.isDragging)return;const k=C.clientX-o.lastX,N=C.clientY-o.lastY;o.lastX=C.clientX,o.lastY=C.clientY,o.orbitYaw-=k*.0052,o.orbitPitch=Math.max(.06,Math.min(1.18,o.orbitPitch+N*.0042));const U=Math.cos(o.orbitPitch);o.goalPos.set(o.goalTarget.x+Math.sin(o.orbitYaw)*U*o.orbitRadius,o.goalTarget.y+Math.sin(o.orbitPitch)*o.orbitRadius,o.goalTarget.z+Math.cos(o.orbitYaw)*U*o.orbitRadius),m(o.goalPos)},W=()=>{x.current.isDragging=!1,u.style.cursor="grab"},y=C=>{if(!e)return;C.preventDefault();const o=x.current;o.isFlying=!1,o.isCruise&&(o.isCruise=!1,a&&a(!1)),w();const k=C.deltaY<0,N=Math.min(5.5,Math.abs(C.deltaY)*.022);if(k&&o.orbitRadius<=16){const V=o.goalTarget.clone().sub(o.goalPos);V.y*=.25,V.lengthSq()>1e-4&&(V.normalize().multiplyScalar(N),o.goalPos.z+V.z>-34&&(o.goalPos.add(V),o.goalTarget.add(V),o.goalPos.y=Math.max(4.6,o.goalPos.y),m(o.goalPos),w()));return}if(!k&&o.goalTarget.z<-12&&o.orbitRadius>=22){const V=o.goalPos.clone().sub(o.goalTarget);V.y*=.25,V.lengthSq()>1e-4&&(V.normalize().multiplyScalar(N),o.goalPos.add(V),o.goalTarget.add(V),o.goalTarget.z>-8&&(o.goalTarget.z=-8),m(o.goalPos),w());return}o.orbitRadius=Math.max(12,Math.min(l(),o.orbitRadius*(1+C.deltaY*.00105)));const U=Math.cos(o.orbitPitch);o.goalPos.set(o.goalTarget.x+Math.sin(o.orbitYaw)*U*o.orbitRadius,o.goalTarget.y+Math.sin(o.orbitPitch)*o.orbitRadius,o.goalTarget.z+Math.cos(o.orbitYaw)*U*o.orbitRadius),m(o.goalPos)};let d=0;const S=(C,o)=>Math.hypot(C.clientX-o.clientX,C.clientY-o.clientY),H=C=>{if(!e)return;const o=x.current;o.isFlying=!1,o.isCruise&&(o.isCruise=!1,a&&a(!1)),o.isOverview&&(o.isOverview=!1,c&&c(!1)),w(),C.touches.length===1?(o.isDragging=!0,o.lastX=C.touches[0].clientX,o.lastY=C.touches[0].clientY,d=0):C.touches.length>=2&&(o.isDragging=!1,d=S(C.touches[0],C.touches[1]))},_=C=>{if(!e)return;const o=x.current;if(C.touches.length>=2&&d>0){C.preventDefault();const k=S(C.touches[0],C.touches[1]),N=d/Math.max(10,k);d=k,o.orbitRadius=Math.max(9,Math.min(l(),o.orbitRadius*N));const U=Math.cos(o.orbitPitch);o.goalPos.set(o.goalTarget.x+Math.sin(o.orbitYaw)*U*o.orbitRadius,o.goalTarget.y+Math.sin(o.orbitPitch)*o.orbitRadius,o.goalTarget.z+Math.cos(o.orbitYaw)*U*o.orbitRadius),m(o.goalPos)}},R=C=>{C.touches.length<2&&(d=0),C.touches.length===0&&(x.current.isDragging=!1)};return u.addEventListener("pointerdown",M),window.addEventListener("pointermove",h),window.addEventListener("pointerup",W),u.addEventListener("wheel",y,{passive:!1}),u.addEventListener("touchstart",H,{passive:!0}),u.addEventListener("touchmove",_,{passive:!1}),u.addEventListener("touchend",R,{passive:!0}),()=>{u.removeEventListener("pointerdown",M),window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",W),u.removeEventListener("wheel",y),u.removeEventListener("touchstart",H),u.removeEventListener("touchmove",_),u.removeEventListener("touchend",R)}},[v,e,a,c]);const f=G.useMemo(()=>{const u=[new he(...Be.vista.pos),...Ft.map(h=>new he(...Be[h].pos))],M=[new he(...Be.vista.target),...Ft.map(h=>new he(...Be[h].target))];return{pos:new xo(u),look:new xo(M)}},[]),z=G.useRef(-1);return Wt((u,M)=>{const h=x.current,W=Math.min(M,.05);if(h.isCruise){h.cruiseT=(h.cruiseT+W*.022)%1,f.pos.getPointAt(h.cruiseT,h.goalPos),f.look.getPointAt(h.cruiseT,h.goalTarget);const S=Math.min(Ft.length-1,Math.floor(h.cruiseT*Ft.length));S!==z.current&&(z.current=S,i&&i(Ft[S]))}const y=h.isDragging?11.5:h.isFlying?4.4:6,d=1-Math.exp(-y*W);h.currentPos.lerp(h.goalPos,d),h.currentTarget.lerp(h.goalTarget,d),p.position.set(h.currentPos.x,h.currentPos.y,h.currentPos.z),p.lookAt(h.currentTarget)}),null}function ua(){const{gl:t,scene:e,camera:i}=to(),a=G.useRef(!1);return G.useEffect(()=>{if(a.current)return;const c=setTimeout(()=>{if(!a.current){a.current=!0;try{t.compile(e,i)}catch{}}},180);return()=>clearTimeout(c)},[t,e,i]),null}class go extends Mo.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,e),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function vo({onMounted:t}){const e=G.useRef(!1);return G.useEffect(()=>{e.current||(e.current=!0,t())},[t]),null}function da({allMounted:t,coreFailed:e,onLoadProgress:i,onReady:a,onLoadIssue:c}){const g=G.useRef(!1),p=G.useRef(0),v=G.useRef(0),x=G.useRef(a),j=G.useRef(i),l=G.useRef(c);return G.useEffect(()=>{x.current=a,j.current=i,l.current=c},[a,i,c]),G.useEffect(()=>{const w=js,m=w.onProgress,r=w.onLoad,f=w.onError,z=(u,M,h,W=!1)=>{if(g.current&&!W)return;const y=performance.now();if(!W&&y-v.current<120)return;v.current=y;const d=Math.min(99,Math.max(0,Math.round(u)));d>p.current&&(p.current=d),j.current&&j.current({progress:W?100:p.current,loaded:M,total:h,active:!W})};return w.onProgress=(u,M,h)=>{try{typeof m=="function"&&m(u,M,h)}catch{}const W=h>0?M/h*95:0;z(W,M,h,!1)},w.onLoad=()=>{try{typeof r=="function"&&r()}catch{}z(98,1,1,!1)},w.onError=u=>{try{typeof f=="function"&&f(u)}catch{}},()=>{w.onProgress=m,w.onLoad=r,w.onError=f}},[]),G.useEffect(()=>{if(!t||g.current)return;const w=setTimeout(()=>{g.current||(g.current=!0,p.current=100,j.current&&j.current({progress:100,loaded:1,total:1,active:!1}),x.current&&x.current())},280);return()=>clearTimeout(w)},[t]),G.useEffect(()=>{e&&!g.current&&l.current&&l.current("failed")},[e]),G.useEffect(()=>{const w=setTimeout(()=>{!g.current&&!e&&l.current&&l.current("slow")},32e3);return()=>clearTimeout(w)},[e]),null}function fa(t,e=1){if(typeof window>"u")return 1;const i=t==="high"?21e5:t==="medium"?135e4:85e4,a=Math.max(1,window.innerWidth*window.innerHeight),c=Math.sqrt(i/a),g=t==="high"?1.65:t==="medium"?1.25:1,p=window.devicePixelRatio||1,v=Math.min(p,g,c)*e;return Math.max(.75,Math.min(1.65,Number(v.toFixed(2))))}const ma=G.forwardRef(function({quality:e,paused:i,scrollEntered:a,bridgeFanFlipped:c,onReady:g,onLoadProgress:p,onLoadIssue:v,onWaypointChange:x,onCruiseChange:j,onOverviewChange:l,onHoverArtifact:w,onClickArtifact:m,onAutoDowngrade:r},f){const z=G.useRef(null),u=G.useRef(!1),[M,h]=G.useState(1),[W,y]=G.useState({hills:"loading",exhibits:"loading",village:"loading"}),[d,S]=G.useState(!1),H=G.useMemo(()=>()=>y(D=>D.hills==="mounted"?D:{...D,hills:"mounted"}),[]),_=G.useMemo(()=>()=>y(D=>D.exhibits==="mounted"?D:{...D,exhibits:"mounted"}),[]),R=G.useMemo(()=>()=>y(D=>D.village==="mounted"?D:{...D,village:"mounted"}),[]),C=G.useMemo(()=>()=>y(D=>D.hills==="failed"?D:{...D,hills:"failed"}),[]),o=G.useMemo(()=>()=>y(D=>D.exhibits==="failed"?D:{...D,exhibits:"failed"}),[]),k=G.useMemo(()=>()=>y(D=>D.village==="failed"?D:{...D,village:"failed"}),[]);G.useEffect(()=>{if(d)return;if(W.hills!=="loading"||W.exhibits!=="loading"){S(!0);return}const D=setTimeout(()=>S(!0),2200);return()=>clearTimeout(D)},[d,W.hills,W.exhibits]);const N=W.hills==="failed"||W.exhibits==="failed",U=W.hills==="mounted"&&W.exhibits==="mounted"&&W.village!=="loading";G.useImperativeHandle(f,()=>({playEntrance:()=>z.current&&z.current.playEntrance(),flyTo:D=>z.current&&z.current.flyTo(D),setCruise:D=>z.current&&z.current.setCruise(D),setOverview:D=>z.current&&z.current.setOverview(D)}));const V=fa(e,M);return s.jsxs(Ss,{dpr:V,frameloop:i?"never":"always",shadows:!1,gl:{antialias:e!=="low",powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.9,far:980,position:Be.vista.pos},onCreated:({gl:D,scene:ee})=>{D.toneMapping=Cs,D.toneMappingExposure=.96,D.outputColorSpace=Pe,ee.background=new Q("#c8d4d8"),ee.fog=new Ps("#9fb2ba",95e-5)},children:[s.jsx(ks,{bounds:()=>[32,54],onChange:({factor:D})=>{e!=="low"&&h(.85+D*.15)},onDecline:()=>{if(u.current||e==="low")return;u.current=!0,r&&r(e==="high"?"medium":"low")}}),s.jsx("hemisphereLight",{args:["#a8c0cc","#57524b",.82],onUpdate:D=>D.layers.enable(1)}),s.jsx("directionalLight",{position:[-48,66,44],intensity:1.08,color:"#d4e0e6",onUpdate:D=>D.layers.enable(1)}),s.jsx("directionalLight",{position:[44,42,-30],intensity:.32,color:"#aec0ca",onUpdate:D=>D.layers.enable(1)}),s.jsx(ca,{ctrlRef:z,scrollEntered:a,onWaypointChange:x,onCruiseChange:j,onOverviewChange:l,onReady:g}),s.jsx(la,{quality:e}),s.jsx(ua,{}),s.jsx(go,{name:"TaihuHills",onFail:C,children:s.jsxs(G.Suspense,{fallback:null,children:[s.jsx(Zs,{quality:e}),s.jsx(vo,{onMounted:H})]})}),s.jsx(go,{name:"SevenExhibits",onFail:o,children:s.jsxs(G.Suspense,{fallback:null,children:[s.jsx(ra,{bridgeFanFlipped:c,onHoverArtifact:w,onClickArtifact:m}),s.jsx(vo,{onMounted:_})]})}),d&&s.jsx(go,{name:"SuzhouVillage",onFail:k,children:s.jsxs(G.Suspense,{fallback:null,children:[s.jsx(oa,{quality:e}),s.jsx(vo,{onMounted:R})]})}),s.jsx(da,{allMounted:U,coreFailed:N,onLoadProgress:p,onReady:g,onLoadIssue:v})]})}),ga=Mo.memo(ma);export{ga as default};
