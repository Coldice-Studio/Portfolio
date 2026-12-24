import{r as j,j as s,R as Mo}from"./vendor-react-CKVIvOu6.js";import{F as cs,I as us,a as ds,C as q,S as at,V as Jt,M as So,b as ye,D as Se,B as ms,c as Be,d as fe,e as ko,f as kt,R as Pe,u as io,g as Lt,E as fs,h as mt,L as Ht,N as to,P as ps,i as hs,j as Me,k as so,A as ao,l as vt,m as ft,n as Xe,O as rt,o as xt,p as Te,q as lo,r as Le,T as Go,s as gs,t as Co,v as vs,w as be,x as it,y as xs,z as ys,G as oo,H as ws,J as $t,K as zo,Q as Lo,U as bs,W as Yo,X as zs,Y as Ms,Z as Ss,_ as ks,$ as Cs,a0 as Ps,a1 as Ts,a2 as Ws,a3 as Rs,a4 as Fs,a5 as js,a6 as Ys,a7 as As}from"./vendor-three-DMtkgagw.js";import{A as Gt}from"./index-2kJYSEnY.js";let Ao=!1;function _s({maxConcurrent:o=6,maxRetries:e=1/0}={}){if(Ao||typeof window>"u")return;Ao=!0;let r=0;const t=[],c=()=>{for(;r<o&&t.length>0;){const u=t.shift();r+=1,u(()=>{r=Math.max(0,r-1),c()})}},l=u=>{t.push(u),c()},p=u=>typeof u=="string"&&u.length>0&&!u.startsWith("data:")&&!u.startsWith("blob:"),g=(u,S)=>{if(S<=0)return u;const h=u.includes("?")?"&":"?";return`${u}${h}_r=${S}`},d=(u,S)=>{const h=Math.min(4500,800*S)+Math.round(Math.random()*350);if(typeof navigator<"u"&&navigator.onLine===!1){const f=()=>{window.removeEventListener("online",f),setTimeout(u,300)};window.addEventListener("online",f);return}setTimeout(u,h)},M=u=>{if(!u||!u.prototype||!u.prototype.load)return;const S=u.prototype.load;u.prototype.load=function(f,v,i,n){if(!p(f))return S.call(this,f,v,i,n);const x=this;let y=0;const P=()=>{l(m=>{let w=!1;const b=(_,G)=>{w||(w=!0,m(),typeof _=="function"&&_(G))},F=g(f,y);try{S.call(x,F,_=>b(v,_),i,_=>{w||(w=!0,m(),y<e?(y+=1,d(P,y)):typeof n=="function"&&n(_))})}catch(_){w||(w=!0,m(),y<e?(y+=1,d(P,y)):typeof n=="function"&&n(_))}})};P()}};M(cs),M(us),M(ds)}const $=.92,Hs=[[110,-13.3],[62,-10.4],[48,-8.2],[38,-4.6],[28,-2.4],[20,-1],[15,-.7],[8,-2.2],[-2,-4.3],[-10,-6.8],[-14.5,-7.7],[-22,-9.4],[-29,-10.8],[-34,-13.7],[-54,-14.1],[-61,-9.8],[-74,-8.2],[-90,-11.6],[-108,-18.5],[-128,-22.2],[-152,-19.8],[-180,-25.4],[-210,-34]],Bs=[[110,-.1],[62,3],[46,5.1],[36,7.1],[26,8.7],[18,9.5],[15,9.6],[6,9.6],[-4,8],[-11,3.8],[-14.5,2.4],[-21,2.4],[-27,7],[-32,16.5],[-52,16.1],[-60,6.2],[-73,2.4],[-89,-2.2],[-108,-8.1],[-128,-13.4],[-152,-11.8],[-180,-18.2],[-210,-27.4]];function No(o,e){if(e>=o[0][0])return o[0][1];const r=o.length-1;if(e<=o[r][0])return o[r][1];for(let t=0;t<r;t++){const c=o[t][0],l=o[t+1][0];if(e<=c&&e>=l){const p=(c-e)/(c-l),g=p<.14?.5*(p/.14)*(p/.14)*.28:p>.86?1-.5*((1-p)/.14)*((1-p)/.14)*.28:p;return o[t][1]+(o[t+1][1]-o[t][1])*g}}return o[r][1]}function Nt(o){return No(Hs,o)}function It(o){return No(Bs,o)}function le(o){return .5*(Nt(o)+It(o))}function Ce(o){return .5*(It(o)-Nt(o))}function ro(o){const r=le(o-.6)-le(o+.6);return Math.atan2(r,2*.6)}const Ye=[{id:"east_south",side:1,z:35.5,halfW:1.18,length:112,drift:.07,outerSweep:-13,curveAmp:5.4,curveFreq:.056,phase:.35,curveAmp2:2.3,curveFreq2:.124,phase2:1.8,widthWave:.13},{id:"west_mid",side:-1,z:-24.5,halfW:1.2,length:118,drift:.05,outerSweep:-15,curveAmp:6.1,curveFreq:.051,phase:1.55,curveAmp2:2.6,curveFreq2:.116,phase2:.45,widthWave:.14},{id:"east_north",side:1,z:-64,halfW:1.22,length:116,drift:-.08,outerSweep:-14,curveAmp:5.8,curveFreq:.054,phase:2.65,curveAmp2:2.5,curveFreq2:.121,phase2:3.1,widthWave:.14},{id:"west_north",side:-1,z:-84,halfW:1.16,length:122,drift:-.06,outerSweep:-11.5,curveAmp:6.3,curveFreq:.053,phase:.95,curveAmp2:2.7,curveFreq2:.128,phase2:2.25,widthWave:.13}];function Qe(o,e){const r=Math.max(0,e),t=Math.min(1,r/10),c=t*t*(3-2*t),l=Math.sin(r*o.curveFreq+o.phase)-Math.sin(o.phase),p=Math.sin(r*o.curveFreq2+o.phase2)-Math.sin(o.phase2),g=Math.max(0,(r-18)/88),d=(o.outerSweep||0)*g*g;return o.z+c*(r*o.drift+o.curveAmp*l+o.curveAmp2*p+d)}function St(o,e){const r=Math.max(0,e);if(r>=o.length)return 0;const t=1-.24*Math.min(1,r/(o.length*.72)),c=Math.sin(r*.11+o.phase*1.3)*o.widthWave,l=Math.max(.76,o.halfW*t+c),p=34;if(r>o.length-p){const g=Math.max(0,(o.length-r)/p),d=g*g*(3-2*g);return l*d}return l}const st=[{parentIdx:0,startD:30,endD:108,dirZ:-1,forkSlope:.36,outerSweep:7,halfW:.88,bendAmp:3.4,freq1:.072,phase:.55,bendAmp2:1.5,freq2:.155,phase2:1.9},{parentIdx:1,startD:22,endD:112,dirZ:1,forkSlope:.42,outerSweep:-8.5,halfW:.9,bendAmp:3.8,freq1:.068,phase:1.85,bendAmp2:1.6,freq2:.148,phase2:.7},{parentIdx:2,startD:32,endD:110,dirZ:1,forkSlope:.34,outerSweep:-6,halfW:.92,bendAmp:3.5,freq1:.07,phase:1.15,bendAmp2:1.5,freq2:.152,phase2:2.6},{parentIdx:3,startD:28,endD:114,dirZ:1,forkSlope:.3,outerSweep:5.5,halfW:.86,bendAmp:3.6,freq1:.074,phase:2.35,bendAmp2:1.4,freq2:.16,phase2:1.2}];function Ft(o,e){const r=Ye[o.parentIdx],t=Qe(r,o.startD),c=Math.max(0,e-o.startD),l=c*c/(c+10),p=Math.sin(c*o.freq1+o.phase)-Math.sin(o.phase),g=Math.sin(c*o.freq2+o.phase2)-Math.sin(o.phase2),d=c/78,M=(o.outerSweep||0)*d*d;return t+o.dirZ*(l*o.forkSlope)+o.bendAmp*p+o.bendAmp2*g+M}function jt(o,e){if(e>=o.endD)return 0;const r=Math.max(0,e-o.startD),t=1-.22*Math.min(1,r/((o.endD-o.startD)*.72)),c=Math.max(.62,o.halfW*t+Math.sin(r*.14+o.phase)*.1),l=28;if(e>o.endD-l){const p=Math.max(0,(o.endD-e)/l),g=p*p*(3-2*p);return c*g}return c}function ho(o,e){const r=Ye[o.parentIdx],t=le(r.z),c=Ce(r.z),l=Ft(o,e);return{x:t+r.side*(c+e),z:l,hw:jt(o,e),side:r.side,d:e}}function pt(o,e,r,t=0){const c=Ye[o],l=le(c.z),p=Ce(c.z),g=(e-l)*c.side-p;if(g>=-.8&&g<=c.length+t){const d=Qe(c,Math.max(0,g)),M=St(c,Math.max(0,g));if(M>.08&&Math.abs(r-d)<=M+t)return!0}return!1}function ht(o,e,r,t=0){const c=st[o],l=Ye[c.parentIdx],p=le(l.z),g=Ce(l.z),d=(e-p)*l.side-g;if(d>=c.startD-1&&d<=c.endD+t){const M=Math.max(c.startD,d),u=Ft(c,M),S=jt(c,M);if(S>.08&&Math.abs(r-u)<=S+t)return!0}return!1}function Mt(o,e,r=0){for(let t=0;t<Ye.length;t++)if(pt(t,o,e,r))return!0;for(let t=0;t<st.length;t++)if(ht(t,o,e,r))return!0;return!1}function Ee(o,e){const r=Nt(e),t=It(e);if(o>=r&&o<=t)return-1.65;const c=o>t?o-t:r-o;if(c<=72)return $;const l=Math.min(1,(c-72)/18),p=l*l*(3-2*l);return $*(1-p)+.52*p}function ie(o,e,r=5.4){const t=le(o),c=Ce(o),l=t+e*(c+r),p=ro(o),g=(e>0?-Math.PI*.5:Math.PI*.5)-p*.75,d=Ee(l,o);return{x:l,y:d,z:o,rotY:g,side:e}}function go(o,e=5,r=5.2){const t=le(o.z+r),c=Ce(o.z+r);return[t-o.side*Math.min(c-1.8,3.6),e,o.z+r]}function Ds(){const e={...ie(48,1,4.15),rotY:-.22},r=ie(43.5,-1,2.55),t=ie(26.5,1,2.45),c=ie(1.5,-1,2.15),l=15,p={x:le(l),y:0,z:l,rotY:-ro(l),side:0},g=-14.5,d={x:le(g),y:.92,z:g,rotY:-ro(g),side:0},M=-43,u={x:le(M),y:1.05,z:M,rotY:0,side:0};return{vista:{pos:[le(59.8)+.25,5.65,59.8],target:[le(15)-.5,3.75,-5],anchor:[le(15),2,14]},overview:{pos:[28,56,96],target:[0,2.5,-24],anchor:[0,2,-24]},intel:{pos:[e.x-1.35,3.35,e.z+8.4],target:[e.x+.45,3.1,e.z+.4],anchor:[e.x,e.y,e.z],placement:e},codeVideo:{pos:go(r,4.2,5.2),target:[r.x,3.4,r.z],anchor:[r.x,r.y,r.z],placement:r},expoVideo:{pos:go(t,4.3,6.2),target:[t.x,3.85,t.z],anchor:[t.x,t.y,t.z],placement:t},poster:{pos:go(c,4.9,8.2),target:[c.x,4.8,c.z],anchor:[c.x,c.y,c.z],placement:c},brochure:{pos:[p.x+.3,6.4,p.z+13.8],target:[p.x,5.6,p.z],anchor:[p.x,p.y,p.z],placement:p},linkedin:{pos:[d.x+.3,4.4,d.z+13],target:[d.x,3.7,d.z],anchor:[d.x,d.y,d.z],placement:d},web:{pos:[u.x-.6,5.1,u.z+22.4],target:[u.x+1.8,4,u.z-2.5],anchor:[u.x,u.y,u.z],placement:u}}}const Ge=Ds(),Wt=[{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1},{x:0,z:999,dirX:0,dirZ:-1,active:!1}],Io=.0024,_e={skyZenith:new q("#848f93"),skyMid:new q("#b4bab8"),skyHorizon:new q("#d6d8d0"),fogColor:new q("#c4c8c2"),mistColor:new q("#dfe2db"),waterDeep:new q("#152422"),waterMid:new q("#243734"),waterSkyTint:new q("#d0d3cc")},tt=`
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
`;let vo=null;function Eo(){if(vo)return vo;if(typeof document>"u")return null;const o=document.createElement("canvas");o.width=64,o.height=64;const e=o.getContext("2d"),r=e.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(255, 210, 134, 0.86)"),r.addColorStop(.26,"rgba(255, 170, 78, 0.58)"),r.addColorStop(.56,"rgba(238, 130, 44, 0.24)"),r.addColorStop(.82,"rgba(224, 102, 28, 0.07)"),r.addColorStop(1,"rgba(220, 96, 24, 0.0)"),e.fillStyle=r,e.fillRect(0,0,64,64);const t=new kt(o);return t.colorSpace=fe,t.needsUpdate=!0,vo=t,t}function Et(o,{fogStart:e=20,fogEnd:r=305,waterDamp:t=.28,brightness:c=1.06,colorTint:l="#ffffff",plasterLift:p=1,roofSheen:g=1,alphaTest:d=0,vertexColors:M=!1,bluestoneMap:u=null,floorBlendMaxY:S=-1,cacheKey:h="hy-ink-pbr-rain-v1"}={}){const f=o.clone();f.side=Se,f.fog=!1,f.metalnessMap=null,f.metalness=0,f.roughness=.88,f.envMapIntensity=g>.5?1.38:.72,d>0&&(f.alphaTest=d,f.transparent=!1),M&&(f.vertexColors=!0),f.map&&(f.map.colorSpace=fe,f.map.anisotropy=4,f.map.needsUpdate=!0),f.normalMap&&(f.normalScale=new Be(.88,.88));const v=!!(u&&S>0);return f.customProgramCacheKey=()=>`${v?"hy-ink-pbr-rain-floor-v12":"hy-ink-pbr-rain-std-v12"}${d>0?"-cut":""}${M?"-vc":""}`,f.onBeforeCompile=i=>{i.uniforms.uHyFogColor={value:_e.fogColor},i.uniforms.uHyFogStart={value:e},i.uniforms.uHyFogEnd={value:r},i.uniforms.uHyWaterDamp={value:t},i.uniforms.uHyBrightness={value:c},i.uniforms.uHyColorTint={value:new q(l)},i.uniforms.uHyPlasterLift={value:p},i.uniforms.uHyRoofSheen={value:g},i.uniforms.uHyFloorStoneMap={value:u||f.map},i.uniforms.uHyFloorMaxY={value:v?S:-99},i.uniforms.uHyStoneTint={value:new q("#737a78")},i.vertexShader=i.vertexShader.replace("#include <common>",`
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
        `),i.fragmentShader=i.fragmentShader.replace("#include <common>",`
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
        ${tt}
        `).replace("#include <map_fragment>",`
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
        `),d>0&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize( vNormal );`))},f.needsUpdate=!0,f}function Gs(o,{graniteMap:e=null,stuccoMap:r=null,roofTileMap:t=null}={}){const c=o.clone();return c.side=Se,c.fog=!1,c.metalnessMap=null,c.metalness=0,c.roughness=.86,c.envMapIntensity=.52,c.map&&(c.map.colorSpace=fe,c.map.anisotropy=4,c.map.needsUpdate=!0),c.customProgramCacheKey=()=>"suzhou-museum-hall-tiled-eaves-v3",c.onBeforeCompile=l=>{l.uniforms.uMusFogColor={value:_e.fogColor},l.uniforms.uMusGraniteMap={value:e||c.map},l.uniforms.uMusStuccoMap={value:r||c.map},l.uniforms.uMusTileMap={value:t||e||c.map},l.vertexShader=l.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vMusWorldPos;
        varying vec3 vMusWorldNorm;
        `).replace("#include <worldpos_vertex>",`
        #include <worldpos_vertex>
        vMusWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vMusWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
        `),l.fragmentShader=l.fragmentShader.replace("#include <common>",`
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
        ${tt}
        `).replace("#include <map_fragment>",`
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
        `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float musRough = 0.84;
        float trimRough = mix(0.72, 0.84, macroWear);
        float tileRough = mix(0.62, 0.78, ribCrest);
        musRough = mix(musRough, mix(trimRough, tileRough, musRoofSlope), musGreyMask);
        musRough = mix(musRough, mix(0.90, 0.96, stucGrain), musWhiteMask);
        musRough = mix(musRough, 0.74, musWoodMask);
        roughnessFactor = musRough;
        `).replace("#include <tonemapping_fragment>",`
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
        `)},c.needsUpdate=!0,c}function Ls(o=null){return new at({side:ms,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyMap:{value:o},uHasSkyMap:{value:o?1:0},uZenith:{value:_e.skyZenith},uHorizon:{value:_e.skyHorizon},uFogColor:{value:_e.fogColor}},vertexShader:`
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
          float az = atan(dir.x, -dir.z);
          float elev = clamp(dir.y, 0.0, 1.0);
          // Faithfully render photorealistic 2K 360° overcast sky panorama (0 procedural noise!)
          // Ultra-slow gentle Left -> Right horizontal drift synced with valley mist
          float u = fract(az / 6.2831853 + 0.5 - uTime * 0.0018);
          float v = clamp(0.5 + asin(clamp(dir.y, -1.0, 1.0)) / 3.14159265, 0.002, 0.998);
          // Compensate ACES Filmic compression gently so real overcast sky breaks shine lighter than distant peaks!
          col = texture2D(uSkyMap, vec2(u, v)).rgb * vec3(1.18, 1.17, 1.13);

          // Warm cream-gold cloud-break skylight positioned directly ABOVE the 7-tier Pagoda (az ≈ -0.26 rad), micro-trimmed -2% brightness!
          float azBreak = az + 0.26;
          float breakGlow = exp(-pow(azBreak * 2.05, 2.0)) * smoothstep(0.05, 0.20, elev) * (1.0 - smoothstep(0.32, 0.54, elev));
          col = mix(col, max(col * vec3(1.05, 0.985, 0.85), vec3(1.02, 0.96, 0.81)), breakGlow * 0.36);

          float cornerPress = smoothstep(0.30, 0.85, abs(az - 0.06)) * smoothstep(0.06, 0.34, elev);
          col *= mix(1.0, 0.86, cornerPress);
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
    `})}function ot({map:o=null,baseColor:e="#ffffff",uvScale:r=1,wetnessStrength:t=.36,mossTint:c="#3d4c41",aoStrength:l=.85,aoFloor:p=.48,fogStart:g=20,fogEnd:d=305,fogDensityMul:M=1,fogMax:u=1,isInstanced:S=!1,worldTriplanar:h=!1,side:f=ko}){const v={};return S&&(v.USE_INSTANCE_SEED=""),h&&(v.USE_WORLD_TRIPLANAR=""),new at({side:f,uniforms:{uMap:{value:o},uHasMap:{value:o?1:0},uBaseColor:{value:new q(e)},uUvScale:{value:r},uWetness:{value:t},uMossTint:{value:new q(c)},uAoStrength:{value:l},uAoFloor:{value:p},uFogColor:{value:_e.fogColor},uFogStart:{value:g},uFogEnd:{value:d},uFogDensityMul:{value:M},uFogMax:{value:u}},defines:v,vertexShader:`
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
      ${tt}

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
    `})}function Rt({map:o,tint:e="#5b6e56",swayAmp:r=.15,fogStart:t=20,fogEnd:c=280}){return new at({side:Se,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:o},uTime:{value:0},uTint:{value:new q(e)},uSwayAmp:{value:r},uFogColor:{value:_e.fogColor},uFogStart:{value:t},uFogEnd:{value:c}},vertexShader:`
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

      ${tt}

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
    `})}function Uo(o,{crownMinY:e=2.6,crownMaxY:r=8.8,isPine:t=!1,swayAmp:c=.085}={}){const l=o.clone();l.side=ko,l.transparent=!1,l.alphaTest=0,l.vertexColors=!1,l.fog=!1,l.metalnessMap=null,l.metalness=0,l.roughness=.92,l.envMapIntensity=.36,l.map&&(l.map.colorSpace=fe,l.map.wrapS=Pe,l.map.wrapT=Pe,l.map.anisotropy=4,l.map.needsUpdate=!0);const p={value:0};return l.userData.uTime=p,l.customProgramCacheKey=()=>t?"lush-opaque-pine-v1":"lush-opaque-broadleaf-v1",l.onBeforeCompile=g=>{g.uniforms.uTreeTime=p,g.uniforms.uTreeFogColor={value:_e.fogColor},g.uniforms.uCrownMinY={value:e},g.uniforms.uCrownMaxY={value:r},g.uniforms.uSwayAmp={value:c},g.uniforms.uIsPine={value:t?1:0},g.vertexShader=g.vertexShader.replace("#include <common>",`
        #include <common>
        uniform float uTreeTime;
        uniform float uCrownMinY;
        uniform float uCrownMaxY;
        uniform float uSwayAmp;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        `).replace("#include <begin_vertex>",`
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
        `).replace("#include <worldpos_vertex>",`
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
        `),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uTreeFogColor;
        uniform float uIsPine;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        ${tt}
        `).replace("#include <map_fragment>",`
        #include <map_fragment>
        // Lush radial crown AO + overcast top-light gradient (rich mossy underside -> soft sunlit damp leaves!)
        float trUp = clamp(vTreeWorldNorm.y * 0.5 + 0.5, 0.0, 1.0);
        float trCrownAo = mix(0.58, 1.16, vCrownH * 0.60 + trUp * 0.40);
        // Natural rainy Jiangnan botanical tones (crisp leaf texture, never flat dark charcoal!)
        float trLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        vec3 trMuted = mix(diffuseColor.rgb, vec3(trLum), 0.12);
        vec3 trTint = uIsPine > 0.5 ? vec3(0.90, 1.02, 0.90) : vec3(0.96, 1.06, 0.90);
        diffuseColor.rgb = trMuted * trTint * trCrownAo * 1.62;
        `).replace("#include <tonemapping_fragment>",`
        // Unified height-aware aerial perspective (welds hillside & pagoda trees smoothly into Taihu mountain mist!)
        float trDistFromTown = length(vTreeWorldPos.xz - vec2(0.0, -30.0));
        float trHillBlend = smoothstep(135.0, 240.0, trDistFromTown);
        float trFogAmt = computeJiangnanHeightFog(vTreeWorldPos, cameraPosition, mix(1.0, 0.86, trHillBlend));
        float trOutLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(trOutLum), trFogAmt * 0.28);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uTreeFogColor, trFogAmt);
        #include <tonemapping_fragment>
        `)},l.needsUpdate=!0,l}function Ns(o,{boxMinY:e=0,boxHeight:r=9,trunkCenterXZ:t=[0,0],baseCutFrac:c=.068,trunkRadius:l=.85,swayAmp:p=.09,cacheKey:g="hy-real-tree-v1"}={}){const d=o.clone();d.side=Se,d.transparent=!1,d.alphaTest=0,d.vertexColors=!1,d.fog=!1,d.metalnessMap=null,d.metalness=0,d.roughness=.88,d.envMapIntensity=.48,d.color&&d.color.set("#ffffff"),d.map&&(d.map.colorSpace=fe,d.map.anisotropy=4,d.map.needsUpdate=!0);const M={value:0};return d.userData.uTime=M,d.customProgramCacheKey=()=>"hy-real-tree-unified-v1",d.onBeforeCompile=u=>{u.uniforms.uTreeTime=M,u.uniforms.uTreeFogColor={value:_e.fogColor},u.uniforms.uBoxMinY={value:e},u.uniforms.uBoxHeight={value:Math.max(.5,r)},u.uniforms.uBaseCutY={value:e+r*c},u.uniforms.uTrunkCenterXZ={value:new Be(t[0],t[1])},u.uniforms.uTrunkRadius={value:l},u.uniforms.uSwayAmp={value:p},u.vertexShader=u.vertexShader.replace("#include <common>",`
        #include <common>
        uniform float uTreeTime;
        uniform float uBoxMinY;
        uniform float uBoxHeight;
        uniform float uSwayAmp;
        varying vec3 vTreeLocalPos;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        `).replace("#include <begin_vertex>",`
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
        `).replace("#include <worldpos_vertex>",`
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
        `),u.fragmentShader=u.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uTreeFogColor;
        uniform float uBaseCutY;
        uniform vec2 uTrunkCenterXZ;
        uniform float uTrunkRadius;
        varying vec3 vTreeLocalPos;
        varying vec3 vTreeWorldPos;
        varying vec3 vTreeWorldNorm;
        varying float vCrownH;
        ${tt}
        `).replace("#include <map_fragment>",`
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
        `).replace("#include <tonemapping_fragment>",`
        float trFogAmt = computeJiangnanHeightFog(vTreeWorldPos, cameraPosition, 0.88);
        float trOutLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(trOutLum), trFogAmt * 0.22);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uTreeFogColor, trFogAmt);
        #include <tonemapping_fragment>
        `)},d.needsUpdate=!0,d}function Is({heightMap:o,normalMap:e,canopyMap:r,forestDetailMap:t=null,centerX:c=0,centerZ:l=-30,terrainSize:p=960,hMin:g=-2,hMax:d=104,heightPow:M=.72}){return new at({uniforms:{uTime:{value:0},uHeightMap:{value:o},uNormalMap:{value:e},uCanopyMap:{value:r},uForestDetailMap:{value:t},uHasDetailMap:{value:t?1:0},uCenterXZ:{value:new Be(c,l)},uTerrainSize:{value:p},uHMin:{value:g},uHMax:{value:d},uHeightPow:{value:M},uFogColor:{value:_e.fogColor},uCloudColor:{value:_e.mistColor}},vertexShader:`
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
    `,fragmentShader:`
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

      ${tt}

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

        // 2. Baked 1024x1024 forested mountain canopy -> authentic rainy Jiangnan wet ink-olive & smoky charcoal (ZERO emerald/cyan glare!)
        vec3 rawCanopy = texture2D(uCanopyMap, vUv).rgb;
        float rawLum = dot(rawCanopy, vec3(0.299, 0.587, 0.114));
        vec3 desatCanopy = mix(rawCanopy, vec3(rawLum), 0.76);
        float radFromTown = length(vWorldPos.xz - uCenterXZ);

        // Three distance bands for authentic Guo-hua 3-tier rainy ink mountain staircase (strictly darker than overcast sky!):
        //   Near (r < 245m): deep earthy wet moss-ink (湿墨暗苔，B < R 彻底去青翠感)
        //   Mid  (245..345m): humid charcoal-slate ink
        //   Far  (345..475m): smoky misty ink-grey receding naturally under rain clouds
        float tMid = smoothstep(215.0, 325.0, radFromTown);
        float tFar = smoothstep(325.0, 455.0, radFromTown);

        vec3 deepNearTint = vec3(0.185, 0.210, 0.175);
        vec3 deepMidTint  = vec3(0.215, 0.230, 0.215);
        vec3 farTint      = vec3(0.265, 0.278, 0.272);
        vec3 tierTint = mix(mix(deepNearTint, deepMidTint, tMid), farTint, tFar);
        vec3 albedo = desatCanopy * tierTint;

        // 3. High-frequency dense forest canopy stipple (3x detail frequency + muted crown tips vs dark tree-base cavities -> ZERO smooth velvet!)
        float detailW = 1.0 - smoothstep(225.0, 415.0, radFromTown);
        if (uHasDetailMap > 0.5) {
          vec3 dTexA = texture2D(uForestDetailMap, vWorldPos.xz * 0.072).rgb;
          vec3 dTexB = texture2D(uForestDetailMap, vWorldPos.xz * 0.0255 + vec2(0.37, 0.71)).rgb;
          float dLumA = dot(dTexA, vec3(0.299, 0.587, 0.114));
          float dLumB = dot(dTexB, vec3(0.299, 0.587, 0.114));
          float clumpMod = mix(0.56, 1.28, smoothstep(0.08, 0.62, dLumA * 0.64 + dLumB * 0.36));
          albedo *= mix(1.0, clumpMod, detailW * 0.88);
        }
        // Fine tree-crown dotty micro-granularity (damp dark olive-moss tips vs deep shadowed inter-canopy crevices!)
        float crownMed = tbNoise(vWorldPos.xz * 0.26 + vec2(3.1, 7.4));
        float crownFine = tbNoise(vWorldPos.xz * 0.64 + vec2(11.7, 2.3));
        float canopyDot = crownMed * 0.56 + crownFine * 0.44;
        float crownTip = smoothstep(0.58, 0.88, canopyDot);
        float crownCavity = 1.0 - smoothstep(0.14, 0.46, canopyDot);
        float microShade = (1.0 + crownTip * 0.20 - crownCavity * 0.38);
        albedo *= mix(1.0, microShade, detailW * 0.86);
        albedo += vec3(0.008, 0.010, 0.007) * crownTip * detailW * (1.0 - tFar);

        // 4. Damp overcast directional relief (warm-neutral rainy sky bounce, deep shadowed erosion ravines!)
        vec3 lightDir = normalize(vec3(-0.44, 0.68, 0.56));
        float ndl = dot(n, lightDir) * 0.5 + 0.5;
        vec3 hemi = mix(vec3(0.30, 0.32, 0.30), vec3(0.66, 0.67, 0.64), clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
        float relief = mix(0.56, 1.06, smoothstep(0.16, 0.90, ndl));
        float gullyShade = mix(1.0, 0.62, clamp(vFlow * 0.92, 0.0, 1.0));
        float aoShade = mix(0.54, 1.04, clamp(vAo, 0.0, 1.0));

        vec3 col = albedo * hemi * relief * gullyShade * aoShade;

        // Smoothly melt low foothill elevations (y < 4.8m) into the exact deepened wet moss-slate paddy tone (ZERO circular hard edge!)
        float seamWave = (tbNoise(vWorldPos.xz * 0.022) - 0.5) * 2.4 + (tbNoise(vWorldPos.xz * 0.068) - 0.5) * 0.9;
        float skirtBlend = 1.0 - smoothstep(0.35, 5.2, vHeight + seamWave);
        vec3 paddyGreyGreen = vec3(0.088, 0.102, 0.090);
        col = mix(col, paddyGreyGreen, skirtBlend * 0.88);

        // 5. Restraint 3-Tier Ink Atmospheric Perspective (NEVER brighter or bluer than the rain clouds behind it!)
        float camHigh = smoothstep(22.0, 56.0, cameraPosition.y);
        float mistNoise = tbNoise(vWorldPos.xz * 0.016 + vec2(2.3, 5.1));
        float seamBand = exp(-pow((vHeight - 3.2) / 5.4, 2.0)) * smoothstep(105.0, 185.0, radFromTown)
                       * (0.55 + 0.45 * mistNoise) * mix(0.36, 0.28, camHigh);
        float valleyPocket = (1.0 - smoothstep(3.0, 24.0, vHeight)) * smoothstep(155.0, 285.0, radFromTown)
                           * (0.40 + 0.60 * vFlow) * mix(0.34, 0.20, camHigh);
        col = mix(col, vec3(0.32, 0.34, 0.33), clamp(max(seamBand, valleyPocket), 0.0, 0.36));

        float tierFog = tMid * mix(0.30, 0.20, camHigh) + tFar * mix(0.42, 0.26, camHigh);
        float hFog = computeJiangnanHeightFog(vWorldPos, cameraPosition, 0.36);
        float farPeakSoften = smoothstep(0.28, 0.94, tFar) * smoothstep(24.0, 72.0, vHeight) * mix(0.08, 0.04, camHigh);
        float aerialAmt = clamp(max(hFog, tierFog) + farPeakSoften, 0.0, 0.72);

        vec3 midSlateCol = vec3(0.19, 0.205, 0.195);
        vec3 farXuanCol  = vec3(0.295, 0.31, 0.302);
        vec3 atmTarget = mix(midSlateCol, farXuanCol, smoothstep(0.16, 0.74, tFar));

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), aerialAmt * 0.32);
        col = mix(col, atmTarget, aerialAmt);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Es(o){return new at({transparent:!0,depthWrite:!1,side:Se,uniforms:{uTime:{value:0},uAtlasMap:{value:o},uTint:{value:new q("#f7f7f2")},uShadowTint:{value:new q("#bcc6c4")}},vertexShader:`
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
    `,fragmentShader:`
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
    `})}function bt(o,{side:e=ko,softenAmount:r=.72,fogBoost:t=1.15,shade:c=.62,desat:l=.36,paperTint:p="#d8ceb8",opacity:g=1,circularMask:d=!1}={}){return new at({side:e,transparent:g<.99||d,depthWrite:g>=.99&&!d,uniforms:{uMap:{value:o},uFogColor:{value:_e.fogColor},uFogDensity:{value:Io},uSoftenAmount:{value:r},uFogBoost:{value:t},uShade:{value:c},uDesat:{value:l},uPaperTint:{value:new q(p)},uHover:{value:0},uOpacity:{value:g},uCircular:{value:d?1:0}},vertexShader:`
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
      ${tt}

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
    `})}function xo(o,{phase:e=0,swayAmp:r=.14,softenAmount:t=.5,fogBoost:c=1.05,shade:l=.72,desat:p=.24,paperTint:g="#ded6c3"}={}){return new at({side:Se,uniforms:{uMap:{value:o},uTime:{value:0},uPhase:{value:e},uSwayAmp:{value:r},uFogColor:{value:_e.fogColor},uFogDensity:{value:Io},uSoftenAmount:{value:t},uFogBoost:{value:c},uShade:{value:l},uDesat:{value:p},uPaperTint:{value:new q(g)},uHover:{value:0}},vertexShader:`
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

      ${tt}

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
    `})}function Us(o=null){return new at({uniforms:{uTime:{value:0},uReflectMap:{value:null},uUseReflect:{value:0},uReflectMatrix:{value:new So},uNormalMap:{value:o},uHasNormalMap:{value:o?1:0},uBoatPos:{value:[new Jt(0,999,0,-1),new Jt(0,999,0,-1),new Jt(0,999,0,-1),new Jt(0,999,0,-1)]},uDeepColor:{value:_e.waterDeep},uMidColor:{value:_e.waterMid},uSkyColor:{value:_e.waterSkyTint},uFogColor:{value:_e.fogColor}},vertexShader:`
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
      ${tt}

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
    `})}function Os(){return new at({transparent:!0,depthWrite:!1,side:Se,uniforms:{uTime:{value:0},uCamPos:{value:new ye},uColor:{value:new q("#f0f5f7")}},vertexShader:`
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
    `,fragmentShader:`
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
    `})}const Zs=0,Vs=-30,Xs=960,Js=-2,$s=104,Ks=.72,qs=[{x:-36.68,y:29.63,z:-243.44,sc:1.69,rotY:3.99,kind:"pine"},{x:-75.3,y:23.11,z:-206.42,sc:2.03,rotY:5.58,kind:"elm"},{x:-75.41,y:21,z:-216.71,sc:1.76,rotY:3.32,kind:"elm"},{x:-95.93,y:22.38,z:-217.51,sc:1.95,rotY:5.66,kind:"elm"},{x:-35.15,y:15.67,z:-229.63,sc:1.45,rotY:4.98,kind:"camphor"},{x:-82.8,y:11.62,z:-169.31,sc:1.77,rotY:1.09,kind:"camphor"},{x:-104.73,y:19.32,z:-207.31,sc:2.05,rotY:2.4,kind:"camphor"},{x:-109.05,y:27.29,z:-237.9,sc:1.94,rotY:5.49,kind:"elm"},{x:-77.89,y:20.94,z:-191.4,sc:1.9,rotY:2.5,kind:"camphor"},{x:-92.15,y:27.8,z:-248.54,sc:1.49,rotY:.67,kind:"camphor"},{x:-87.28,y:23.3,z:-199.38,sc:2.3,rotY:.94,kind:"elm"},{x:-122.06,y:23.08,z:-224.13,sc:1.89,rotY:3.68,kind:"elm"},{x:-75.44,y:30.36,z:-263.77,sc:2.01,rotY:1.58,kind:"camphor"},{x:-143.24,y:22.83,z:-216.51,sc:2.14,rotY:4.89,kind:"camphor"},{x:-99.29,y:24.36,z:-227.24,sc:2.05,rotY:2.79,kind:"camphor"},{x:-105.1,y:15.15,z:-184.65,sc:1.58,rotY:2.52,kind:"pine"},{x:-63.4,y:14.17,z:-194.51,sc:2.26,rotY:5.86,kind:"pine"},{x:-65.27,y:19.46,z:-231.87,sc:2.33,rotY:5.54,kind:"elm"},{x:-42.7,y:6.48,z:-187.39,sc:2.04,rotY:.27,kind:"elm"},{x:-48.6,y:16.47,z:-228.14,sc:1.71,rotY:2.67,kind:"camphor"},{x:-53.95,y:31.87,z:-259.24,sc:2.25,rotY:3.77,kind:"camphor"},{x:-40.89,y:9.59,z:-211.38,sc:1.86,rotY:.87,kind:"camphor"},{x:-138.3,y:20.43,z:-203.18,sc:2.01,rotY:1.67,kind:"camphor"},{x:-81.32,y:22.67,z:-235.66,sc:1.76,rotY:5.18,kind:"camphor"},{x:-26.52,y:14.3,z:-226.38,sc:1.75,rotY:6.16,kind:"camphor"},{x:-28.19,y:3.36,z:-190.44,sc:2.27,rotY:2.92,kind:"camphor"},{x:-60.71,y:24.55,z:-247.8,sc:1.48,rotY:4.55,kind:"elm"},{x:-104.66,y:17.88,z:-198.99,sc:1.72,rotY:.91,kind:"pine"},{x:-45.11,y:8.29,z:-200.56,sc:1.86,rotY:5.98,kind:"pine"},{x:-89.33,y:24.77,z:-239.62,sc:2.28,rotY:4.06,kind:"pine"},{x:-57.89,y:14.81,z:-218.95,sc:1.76,rotY:4.01,kind:"camphor"},{x:-145.45,y:25.18,z:-226.26,sc:1.7,rotY:.68,kind:"pine"},{x:-114.2,y:16.38,z:-189.57,sc:1.93,rotY:1.12,kind:"camphor"},{x:-45,y:12.46,z:-220.42,sc:2.31,rotY:6.25,kind:"pine"},{x:-21.51,y:7.04,z:-210.34,sc:1.7,rotY:1.27,kind:"camphor"},{x:-79.81,y:20.67,z:-225.26,sc:1.73,rotY:5.43,kind:"camphor"},{x:-61.19,y:14,z:-183.74,sc:2.25,rotY:.21,kind:"elm"},{x:-34.27,y:11.74,z:-220.25,sc:2.14,rotY:1.09,kind:"elm"},{x:-115.62,y:15,z:-174.66,sc:1.51,rotY:1.57,kind:"camphor"},{x:-94.44,y:9.56,z:-160.53,sc:1.83,rotY:3.43,kind:"elm"},{x:-127.77,y:11.42,z:-137.06,sc:1.67,rotY:4.22,kind:"elm"},{x:-103.02,y:11.54,z:-167.43,sc:2.14,rotY:1.13,kind:"elm"},{x:-116.36,y:18.11,z:-163.92,sc:1.56,rotY:4.12,kind:"camphor"},{x:-75.95,y:3.44,z:-145.14,sc:1.78,rotY:4.94,kind:"elm"},{x:-75.34,y:15.22,z:-176.88,sc:1.89,rotY:5.21,kind:"camphor"},{x:-113.38,y:11.62,z:-148.42,sc:1.48,rotY:.8,kind:"camphor"},{x:-96.37,y:3.31,z:-126.18,sc:1.58,rotY:3.74,kind:"camphor"},{x:-88.12,y:3.27,z:-133.81,sc:1.99,rotY:4.56,kind:"pine"},{x:-129.69,y:21.78,z:-176.78,sc:1.81,rotY:2.68,kind:"elm"},{x:-92.05,y:6.18,z:-146.1,sc:1.97,rotY:.05,kind:"pine"},{x:-112.4,y:10.52,z:-136.91,sc:1.88,rotY:4.12,kind:"camphor"},{x:-95.04,y:17.79,z:-187.56,sc:1.61,rotY:5.72,kind:"elm"},{x:-129.71,y:18.9,z:-162.22,sc:1.95,rotY:1.03,kind:"camphor"},{x:-83.18,y:7.64,z:-156.3,sc:1.72,rotY:1.6,kind:"camphor"},{x:120.46,y:22.71,z:-172.94,sc:1.6,rotY:5.04,kind:"pine"},{x:95.42,y:10.62,z:-154.18,sc:1.45,rotY:4.84,kind:"camphor"},{x:115.08,y:17.03,z:-145.41,sc:1.92,rotY:1.3,kind:"elm"},{x:89.97,y:21.41,z:-177.26,sc:2.15,rotY:2.96,kind:"elm"},{x:71.95,y:8.47,z:-155.38,sc:1.64,rotY:2.03,kind:"elm"},{x:78.61,y:15.74,z:-170.86,sc:1.99,rotY:1.89,kind:"camphor"},{x:66.18,y:2.68,z:-137.94,sc:1.72,rotY:3.91,kind:"elm"},{x:100.34,y:13.87,z:-165.18,sc:1.75,rotY:4.32,kind:"camphor"},{x:79.57,y:4.37,z:-136.25,sc:1.98,rotY:.53,kind:"camphor"},{x:82.65,y:7.03,z:-146.56,sc:2.03,rotY:2.76,kind:"camphor"},{x:109.5,y:16.33,z:-163.07,sc:2.06,rotY:5.02,kind:"elm"},{x:82.33,y:22.03,z:-182.37,sc:1.75,rotY:3.94,kind:"elm"},{x:109.14,y:14.05,z:-131.11,sc:1.74,rotY:3.04,kind:"camphor"},{x:69.34,y:13.27,z:-171.12,sc:1.41,rotY:3.26,kind:"camphor"},{x:72.28,y:4.4,z:-144.22,sc:1.45,rotY:5.88,kind:"elm"},{x:103.83,y:21.13,z:-183.18,sc:1.9,rotY:6.16,kind:"camphor"},{x:-47.99,y:3.99,z:-161.13,sc:1.57,rotY:2.19,kind:"elm"},{x:-30.93,y:3.75,z:-182.29,sc:1.71,rotY:2.52,kind:"camphor"},{x:-36.91,y:2.36,z:-163.6,sc:1.82,rotY:4.11,kind:"pine"},{x:-24.01,y:.1,z:-163.22,sc:1.67,rotY:5.26,kind:"camphor"},{x:-63.42,y:6.5,z:-164.87,sc:1.63,rotY:3.93,kind:"camphor"},{x:-50.96,y:1.67,z:-151.77,sc:1.72,rotY:1.97,kind:"camphor"},{x:-42.24,y:.88,z:-151.77,sc:1.88,rotY:3.32,kind:"camphor"},{x:-52.2,y:6.77,z:-170.24,sc:1.84,rotY:5.31,kind:"camphor"},{x:-19.95,y:.99,z:-184.28,sc:1.43,rotY:5.51,kind:"camphor"},{x:-23.51,y:1.05,z:-175.79,sc:2.11,rotY:2.54,kind:"camphor"},{x:-135.16,y:4.71,z:17.53,sc:1.49,rotY:1.99,kind:"camphor"},{x:-140.01,y:4.05,z:-31.34,sc:1.51,rotY:4.54,kind:"elm"},{x:-137.85,y:4.63,z:-14.95,sc:1.88,rotY:5.41,kind:"pine"},{x:-161.75,y:11.56,z:14.83,sc:1.39,rotY:.75,kind:"pine"},{x:-174.16,y:18.99,z:-4.54,sc:1.79,rotY:4.21,kind:"elm"},{x:-143.85,y:6.55,z:-7.32,sc:1.55,rotY:5.49,kind:"camphor"},{x:-152.5,y:9.85,z:-15.47,sc:1.6,rotY:.83,kind:"camphor"},{x:-147.38,y:12.1,z:3.3,sc:2.09,rotY:4.74,kind:"camphor"},{x:-162.74,y:16.95,z:-19.74,sc:1.75,rotY:.53,kind:"camphor"},{x:-139.13,y:5.52,z:27.77,sc:1.81,rotY:1.31,kind:"elm"},{x:-153.77,y:9.07,z:-25.6,sc:1.91,rotY:6.24,kind:"camphor"},{x:-124.07,y:.21,z:-12.9,sc:2.08,rotY:1.74,kind:"camphor"},{x:177.39,y:14.42,z:-13.19,sc:1.84,rotY:1.77,kind:"camphor"},{x:123.22,y:.27,z:-31.19,sc:1.55,rotY:3.69,kind:"elm"},{x:141.14,y:4.26,z:-38.42,sc:2.13,rotY:2.86,kind:"camphor"},{x:130.94,y:2.04,z:-13.01,sc:1.89,rotY:5.78,kind:"camphor"},{x:130.63,y:2.4,z:-46.46,sc:1.44,rotY:4.49,kind:"elm"},{x:159.8,y:8.87,z:-42.56,sc:2.04,rotY:2.9,kind:"elm"},{x:154.98,y:6.85,z:-22.78,sc:2.02,rotY:1.66,kind:"pine"},{x:150.95,y:5.99,z:-34.44,sc:1.57,rotY:3.08,kind:"camphor"},{x:151.31,y:7.69,z:-12.94,sc:2,rotY:6.15,kind:"camphor"},{x:162.98,y:11.94,z:-.55,sc:1.78,rotY:5.76,kind:"camphor"},{x:166.6,y:9.97,z:-26.5,sc:1.36,rotY:3.33,kind:"camphor"},{x:135.71,y:2.76,z:-28.33,sc:1.97,rotY:2.68,kind:"elm"},{x:-118.82,y:3.43,z:53.89,sc:1.38,rotY:.33,kind:"elm"},{x:-142.83,y:12.44,z:70.79,sc:1.43,rotY:6.25,kind:"camphor"},{x:-115.4,y:4.18,z:71.61,sc:1.38,rotY:4.95,kind:"camphor"},{x:-130,y:4.43,z:47.55,sc:1.61,rotY:4.5,kind:"elm"},{x:-118.22,y:5.42,z:97.77,sc:1.41,rotY:5.7,kind:"pine"},{x:-136.38,y:10.05,z:80.14,sc:1.94,rotY:1.59,kind:"camphor"},{x:-129.03,y:9.01,z:75.71,sc:1.62,rotY:6.15,kind:"elm"},{x:-106.03,y:3.42,z:86.73,sc:1.89,rotY:3.15,kind:"camphor"},{x:-151.08,y:13.29,z:88.32,sc:1.99,rotY:4.65,kind:"pine"},{x:119.04,y:4.6,z:71.64,sc:1.57,rotY:3.52,kind:"elm"},{x:134.54,y:9.63,z:80.55,sc:2.11,rotY:1.18,kind:"camphor"},{x:147.03,y:12.09,z:93.31,sc:1.9,rotY:1.68,kind:"camphor"},{x:143.52,y:11.06,z:81.75,sc:1.76,rotY:3.91,kind:"camphor"},{x:113.17,y:2.06,z:65.22,sc:1.79,rotY:4.91,kind:"elm"},{x:112.85,y:4.89,z:83.56,sc:1.45,rotY:5.55,kind:"elm"},{x:144.72,y:7.42,z:61.6,sc:1.7,rotY:1.16,kind:"camphor"},{x:162.13,y:11.21,z:73.37,sc:1.55,rotY:3.16,kind:"elm"},{x:126.32,y:10.19,z:99.31,sc:1.76,rotY:2.51,kind:"camphor"},{x:132.1,y:7.72,z:-103.97,sc:1.69,rotY:2,kind:"pine"},{x:-198.89,y:21.16,z:-124.27,sc:2.16,rotY:.84,kind:"elm"},{x:-165.16,y:18.95,z:-166.98,sc:2.35,rotY:5.99,kind:"elm"},{x:154.27,y:10.1,z:-64.19,sc:2.23,rotY:2.9,kind:"camphor"},{x:127.6,y:10.43,z:-114.48,sc:1.74,rotY:1.77,kind:"camphor"},{x:143.67,y:7.34,z:-69.9,sc:1.54,rotY:.02,kind:"camphor"},{x:-27.27,y:29.18,z:-249.73,sc:1.67,rotY:1.2,kind:"camphor"},{x:135.78,y:28.35,z:-159.51,sc:1.81,rotY:3.75,kind:"camphor"},{x:121.41,y:24.7,z:-209.96,sc:1.68,rotY:3.67,kind:"camphor"},{x:61.43,y:16.63,z:-219.57,sc:2.21,rotY:5.34,kind:"elm"},{x:-125.81,y:6,z:-114.27,sc:1.56,rotY:2.1,kind:"pine"},{x:214.43,y:19.85,z:-55.78,sc:1.63,rotY:1.23,kind:"elm"},{x:-210.5,y:20.79,z:-78.53,sc:1.93,rotY:1.64,kind:"camphor"},{x:185.48,y:16.21,z:-44.51,sc:1.86,rotY:3.77,kind:"camphor"},{x:-177.88,y:17.3,z:-63.47,sc:1.99,rotY:1.09,kind:"elm"},{x:196,y:16.73,z:-35.07,sc:2.17,rotY:3.85,kind:"elm"},{x:-198.06,y:25,z:-11.02,sc:1.75,rotY:4.51,kind:"elm"},{x:213.45,y:16.32,z:-24.55,sc:1.93,rotY:4.18,kind:"elm"},{x:-212.05,y:22.11,z:-46.94,sc:1.88,rotY:5.44,kind:"camphor"},{x:30.93,y:21.62,z:-242.65,sc:1.58,rotY:4.51,kind:"camphor"},{x:196.15,y:19.51,z:-54.77,sc:1.53,rotY:1.96,kind:"camphor"},{x:-150.67,y:23.9,z:-177.25,sc:1.99,rotY:.11,kind:"elm"},{x:-144.26,y:11.61,z:-65.28,sc:2.3,rotY:5.54,kind:"elm"},{x:137.3,y:15.38,z:-128.72,sc:1.69,rotY:3.43,kind:"pine"},{x:195.39,y:19.89,z:.45,sc:2.31,rotY:6.1,kind:"elm"},{x:171.89,y:11.87,z:-40.16,sc:1.81,rotY:3.99,kind:"camphor"},{x:47.61,y:10.83,z:-204.42,sc:1.55,rotY:1.82,kind:"camphor"},{x:-12.32,y:15.2,z:-231.37,sc:1.63,rotY:2.63,kind:"camphor"},{x:9.93,y:4.57,z:-202.82,sc:2.32,rotY:4.84,kind:"elm"},{x:-165.71,y:14.53,z:-132.62,sc:2.03,rotY:.42,kind:"elm"},{x:-166.08,y:18.78,z:-113.44,sc:2.27,rotY:2.12,kind:"camphor"},{x:167.54,y:26.99,z:-148.89,sc:2.2,rotY:1.44,kind:"elm"},{x:-139.23,y:11.31,z:-135.52,sc:1.76,rotY:.36,kind:"elm"},{x:-17.54,y:2.8,z:-195.61,sc:1.72,rotY:2.43,kind:"camphor"},{x:205.77,y:23.2,z:-91.15,sc:1.84,rotY:4,kind:"camphor"},{x:28.07,y:12.13,z:-220.49,sc:1.71,rotY:1.21,kind:"pine"},{x:-182.55,y:21.22,z:-122.68,sc:2.17,rotY:1.63,kind:"camphor"},{x:169.72,y:14.97,z:-106.49,sc:2.15,rotY:5.1,kind:"camphor"},{x:46.9,y:23.14,z:-247.54,sc:1.67,rotY:6.21,kind:"camphor"},{x:161.81,y:35.27,z:-161.95,sc:1.7,rotY:1.01,kind:"camphor"},{x:175.6,y:32,z:-161.59,sc:1.55,rotY:6.05,kind:"camphor"},{x:-171.24,y:20.3,z:-79.93,sc:1.83,rotY:2.33,kind:"pine"},{x:177.25,y:16.6,z:-68.79,sc:1.69,rotY:2.63,kind:"camphor"},{x:-220.64,y:25.73,z:-.44,sc:2.19,rotY:1.31,kind:"camphor"},{x:65.53,y:19.22,z:-204.33,sc:1.52,rotY:1.13,kind:"camphor"},{x:179.23,y:24.71,z:-150.7,sc:2.07,rotY:1.69,kind:"camphor"},{x:220.01,y:21.14,z:-4.34,sc:2.05,rotY:5.4,kind:"pine"},{x:89.31,y:33.06,z:-211.02,sc:2.15,rotY:4.63,kind:"elm"}],zt={centerX:Zs,centerZ:Vs,size:Xs,hMin:Js,hMax:$s,heightPow:Ks,hillsideTrees:qs};function _o(o){const c=[-.45,0,.06,.72,3,5.5,8,10.5,13,15.5,18,20.5,23,25.5,28,30.5,33,35.5,38,40.5,43,45.5,48,50.5,53,55.5,58,60.5,63,65.5,68,70.5,73,76.5,80,83.5,87,90.5,94,97.5,101,104.5,108,111.5,115,118.5,122,125.5,129,132.5,136,152,198,255,320,390],l=c.length-1,p=[],g=[],d=[],M=[],u=[];for(let f=0;f<=268;f++){const i=230+-590*(f/268),n=le(i),x=Ce(i);for(let y=0;y<=l;y++){const P=c[y],m=n+o*(x+P);let w;y===0?w=-1.65:y===1?w=-1.25:w=Ee(m,i),p.push(m,w,i);const b=y<=1?(w-$)/2.5:P/2.5,F=i/2.5;g.push(b,F),d.push(Math.max(0,P)),M.push(1)}}const S=l+1;for(let f=0;f<268;f++)for(let v=0;v<l;v++){const i=f*S+v,n=i+1,x=i+S,y=x+1;if(v>=2&&c[v]<=136){const P=.25*(p[i*3]+p[n*3]+p[x*3]+p[y*3]),m=.25*(p[i*3+2]+p[n*3+2]+p[x*3+2]+p[y*3+2]);if(Mt(P,m,.65)||Mt(p[i*3],p[i*3+2],.15)||Mt(p[n*3],p[n*3+2],.15)||Mt(p[x*3],p[x*3+2],.15)||Mt(p[y*3],p[y*3+2],.15))continue}o>0?u.push(i,n,x,n,y,x):u.push(i,x,n,n,x,y)}const h=new xt;return h.setAttribute("position",new Te(p,3)),h.setAttribute("uv",new Te(g,2)),h.setAttribute("aBankDist",new Te(d,1)),h.setAttribute("aCreekEdge",new Te(M,1)),h.setIndex(u),h.computeVertexNormals(),h}function Ho(o){const c=[[-.1,.84],[-.08,1.04],[.58,1.04],[.64,.95]],l=c.length,p=[],g=[],d=[];for(let u=0;u<=96;u++){const h=51+-83*(u/96),f=le(h),v=Ce(h);for(let i=0;i<l;i++){const[n,x]=c[i],y=f+o*(v+n);p.push(y,x,h),g.push(i/(l-1),h/2.2)}}for(let u=0;u<96;u++){const S=51+-83*((u+.5)/96);let h=!1;for(let f=0;f<Ye.length;f++){const v=Ye[f];if(v.side===o&&Math.abs(S-v.z)<v.halfW+.35){h=!0;break}}if(!h)for(let f=0;f<l-1;f++){const v=u*l+f,i=v+1,n=v+l,x=n+1;o>0?d.push(v,i,n,i,x,n):d.push(v,n,i,i,n,x)}}const M=new xt;return M.setAttribute("position",new Te(p,3)),M.setAttribute("uv",new Te(g,2)),M.setIndex(d),M.computeVertexNormals(),M}function Qs(){const o=[],e=[],r=[],t=[],c=[];let l=0;const p=(f,v,i=0)=>f>Nt(v)-i&&f<It(v)+i,g=(f,v,i,n,x=0,y=0,P=1,m=1)=>{const w=v[0]-f[0],b=v[2]-f[2],F=i[0]-f[0],_=i[2]-f[2],G=b*F-w*_,T=G>=0?[f,v,i,n]:[f,n,i,v],W=G>=0?[x,y,P,m]:[x,m,P,y];for(let L=0;L<4;L++){const U=T[L][0],E=T[L][1],z=T[L][2],Y=le(z),O=Ce(z),ae=Math.max(0,Math.abs(U-Y)-O);o.push(U,E,z),e.push(ae/2.5,z/2.5),r.push(ae),t.push(W[L])}c.push(l,l+1,l+2,l,l+2,l+3),l+=4},d=(f,v,i)=>{const n=Math.max(0,Math.min(1,(i-f)/(v-f)));return n*n*(3-2*n)},M=4.15,u=78;for(let f=0;f<Ye.length;f++){const v=Ye[f],i=le(v.z),n=Ce(v.z);for(const x of[-1,1])for(let y=0;y<u;y++){const P=y/u*(v.length+2.5),m=(y+1)/u*(v.length+2.5),w=i+v.side*(n+P),b=i+v.side*(n+m),F=St(v,P),_=St(v,m),G=Qe(v,P)+x*(F>.08?F+.04:-.06),T=Qe(v,m)+x*(_>.08?_+.04:-.06),W=G+x*M,L=T+x*M,U=.5*(w+b),E=.5*(G+T),z=.5*(E+.5*(W+L));let Y=p(U,E,.05);if(!Y){for(let re=0;re<st.length;re++)if(ht(re,w,G,.38)||ht(re,b,T,.38)||ht(re,U,E,.38)||ht(re,U,z,.05)){Y=!0;break}}if(Y)continue;const O=d(42,58,P)*(F>.08?d(.08,.45,F):0),ae=d(42,58,m)*(_>.08?d(.08,.45,_):0),ue=Ee(w,G)+.008,We=Ee(b,T)+.008,Re=ue*(1-O)+.07*O,Ae=We*(1-ae)+.07*ae,ze=Ee(b,L)+.008,Ne=Ee(w,W)+.008;if(g([w,Re,G],[b,Ae,T],[b,ze,L],[w,Ne,W],0,0,1,1),P>42&&F>.14&&_>.14){const re=G-x*Math.min(.45,F*.42),De=T-x*Math.min(.45,_*.42);g([w,-.22,re],[b,-.22,De],[b,Ae,T],[w,Re,G],0,0,0,0)}}}const S=58;for(let f=0;f<st.length;f++){const v=st[f],i=Ye[v.parentIdx],n=le(i.z),x=Ce(i.z);for(const y of[-1,1])for(let P=0;P<S;P++){const m=v.startD+P/S*(v.endD+2.5-v.startD),w=v.startD+(P+1)/S*(v.endD+2.5-v.startD),b=n+i.side*(x+m),F=n+i.side*(x+w),_=jt(v,m),G=jt(v,w),T=Ft(v,m)+y*(_>.08?_+.04:-.06),W=Ft(v,w)+y*(G>.08?G+.04:-.06),L=T+y*M,U=W+y*M,E=.5*(b+F),z=.5*(T+W),Y=.5*(z+.5*(L+U));let O=p(E,z,.05);if(!O){for(let De=0;De<Ye.length;De++)if(pt(De,b,T,.38)||pt(De,F,W,.38)||pt(De,E,z,.38)||pt(De,E,Y,.05)){O=!0;break}}if(O)continue;const ae=d(42,58,m)*(_>.08?d(.08,.42,_):0),ue=d(42,58,w)*(G>.08?d(.08,.42,G):0),We=Ee(b,T)+.008,Re=Ee(F,W)+.008,Ae=We*(1-ae)+.07*ae,ze=Re*(1-ue)+.07*ue,Ne=Ee(F,U)+.008,re=Ee(b,L)+.008;if(g([b,Ae,T],[F,ze,W],[F,Ne,U],[b,re,L],0,0,1,1),m>42&&_>.14&&G>.14){const De=T-y*Math.min(.4,_*.42),et=W-y*Math.min(.4,G*.42);g([b,-.22,De],[F,-.22,et],[F,ze,W],[b,Ae,T],0,0,0,0)}}}const h=new xt;return h.setAttribute("position",new Te(o,3)),h.setAttribute("uv",new Te(e,2)),h.setAttribute("aBankDist",new Te(r,1)),h.setAttribute("aCreekEdge",new Te(t,1)),h.setIndex(c),h.computeVertexNormals(),h}function ea(){const o=[],e=[],r=[];let t=0;const c=(i,n,x,y,P=0)=>{let m=[i,n,x,y];if(P!==0){const w=n[0]-i[0],b=n[1]-i[1],F=x[0]-i[0],_=x[1]-i[1];(w*_-b*F)*P<0&&(m=[i,y,x,n])}for(let w=0;w<4;w++)o.push(m[w][0],m[w][1],m[w][2]),e.push((m[w][0]+m[w][2])*.36,m[w][1]*.45);r.push(t,t+1,t+2,t,t+2,t+3),t+=4},l=(i,n,x,y)=>{const P=n[0]-i[0],m=n[2]-i[2],w=x[0]-i[0],b=x[2]-i[2],_=m*w-P*b>=0?[i,n,x,y]:[i,y,x,n];for(let G=0;G<4;G++)o.push(_[G][0],_[G][1],_[G][2]),e.push(_[G][0]*.42,_[G][2]*.42);r.push(t,t+1,t+2,t,t+2,t+3),t+=4},p=(i,n,x,y,P,m)=>{l([i,y,P],[i,y,m],[n,y,m],[n,y,P]),c([i,x,m],[n,x,m],[n,y,m],[i,y,m]),c([n,x,P],[i,x,P],[i,y,P],[n,y,P]),c([n,x,m],[n,x,P],[n,y,P],[n,y,m]),c([i,x,P],[i,x,m],[i,y,m],[i,y,P])},g=36,d=.28,M=44,u=-1.25,S=.945;for(let i=0;i<Ye.length;i++){const n=Ye[i],x=le(n.z),y=Ce(n.z),P=Math.min(n.length,M);for(const L of[-1,1])for(let U=0;U<g;U++){const E=U/g*P,z=(U+1)/g*P,Y=x+n.side*(y+E),O=x+n.side*(y+z),ae=Qe(n,E)+L*St(n,E),ue=Qe(n,z)+L*St(n,z),We=ae+L*d,Re=ue+L*d,Ae=.5*(Y+O),ze=.5*(ae+ue);let Ne=!1;for(let re=0;re<st.length;re++)if(ht(re,Y,ae,.32)||ht(re,O,ue,.32)||ht(re,Ae,ze,.32)){Ne=!0;break}Ne||(c([Y,u,ae],[O,u,ue],[O,S,ue],[Y,S,ae],-L),l([Y,S,ae],[O,S,ue],[O,S,Re],[Y,S,We]))}const m=x+n.side*(y+.35),w=x+n.side*(y+2.85),b=Math.min(m,w),F=Math.max(m,w),_=St(n,1.5)+1.25,G=Qe(n,1.5),T=12,W=.96;for(let L=0;L<T;L++){const U=L/T,E=(L+1)/T,z=G-_+U*_*2,Y=G-_+E*_*2,O=.5*(U+E),ae=Math.sin(O*Math.PI),ue=$+.04+ae*W,We=.28+(1-ae)*.22;p(b,F,ue-We,ue,z,Y),p(b,b+.22,ue,ue+.54,z,Y),p(F-.22,F,ue,ue+.54,z,Y)}}const h=24,f=.24;for(let i=0;i<st.length;i++){const n=st[i],x=Ye[n.parentIdx],y=le(x.z),P=Ce(x.z),m=Math.min(n.endD,M);if(!(m<=n.startD+1))for(const w of[-1,1])for(let b=0;b<h;b++){const F=n.startD+b/h*(m-n.startD),_=n.startD+(b+1)/h*(m-n.startD),G=y+x.side*(P+F),T=y+x.side*(P+_),W=Ft(n,F)+w*jt(n,F),L=Ft(n,_)+w*jt(n,_),U=W+w*f,E=L+w*f,z=.5*(G+T),Y=.5*(W+L);let O=!1;for(let ae=0;ae<Ye.length;ae++)if(pt(ae,G,W,.32)||pt(ae,T,L,.32)||pt(ae,z,Y,.32)){O=!0;break}O||(c([G,u,W],[T,u,L],[T,S-.015,L],[G,S-.015,W],-w),l([G,S-.015,W],[T,S-.015,L],[T,S-.015,E],[G,S-.015,U]))}}const v=new xt;return v.setAttribute("position",new Te(o,3)),v.setAttribute("uv",new Te(e,2)),v.setIndex(r),v.computeVertexNormals(),v}function ta(){return new at({uniforms:{uTime:{value:0},uFogColor:{value:new q(_e.mist)}},vertexShader:`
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

      ${tt}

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

        vec3 deepWater = vec3(0.062, 0.094, 0.088);
        vec3 skySheen  = vec3(0.42, 0.46, 0.48);
        vec3 col = mix(deepWater, skySheen, clamp(0.10 + fresnel * 0.46 + (rip - 0.5) * 0.08, 0.0, 0.62));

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
    `,depthWrite:!0,transparent:!1})}function oa(o,e){const r=e?128:176,t=o.size*.5,c=[],l=[],p=[];for(let M=0;M<=r;M++){const u=M/r*2-1,S=.62*u+.38*u*u*u,h=o.centerZ-S*t,f=.5-(h-o.centerZ)/o.size;for(let v=0;v<=r;v++){const i=v/r*2-1,n=.62*i+.38*i*i*i,x=o.centerX+n*t,y=(x-o.centerX)/o.size+.5;c.push(x,0,h),l.push(y,f)}}const g=r+1;for(let M=0;M<r;M++)for(let u=0;u<r;u++){const S=M*g+u,h=S+1,f=S+g,v=f+1;p.push(S,h,f,h,v,f)}const d=new xt;return d.setAttribute("position",new Te(c,3)),d.setAttribute("uv",new Te(l,2)),d.setIndex(p),d}function sa(o,e,r){const t=[];let c=20261231;const l=()=>{c=c+1831565813|0;let m=Math.imul(c^c>>>15,1|c);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},[p,g,d]=e||[-83.6,24.3,-215],M=[{x:p+20,y:g-15,z:d+28,w:118,h:30,tile:1,op:.58},{x:p-36,y:g-13.5,z:d+20,w:104,h:28,tile:0,op:.52},{x:-34,y:12,z:-156,w:122,h:46,tile:2,op:.72},{x:26,y:13.5,z:-162,w:128,h:48,tile:1,op:.76},{x:92,y:16.5,z:-160,w:126,h:50,tile:0,op:.74},{x:-136,y:15.5,z:-168,w:118,h:46,tile:2,op:.64}];for(let m=0;m<M.length;m++)r&&(m===5||m===1)||t.push({...M[m],seed:l()});const u=[{ang:-1.02,r:264,y:18.5,w:160,h:66,tile:0,op:.68},{ang:-.58,r:254,y:21,w:168,h:70,tile:3,op:.78},{ang:-.14,r:268,y:26.5,w:174,h:72,tile:1,op:.82},{ang:.28,r:262,y:31.5,w:178,h:74,tile:3,op:.84},{ang:.68,r:274,y:36.5,w:170,h:72,tile:0,op:.78},{ang:1.1,r:272,y:29,w:162,h:68,tile:1,op:.66},{ang:-.34,r:298,y:31,w:182,h:74,tile:3,op:.72},{ang:.46,r:304,y:39.5,w:184,h:76,tile:2,op:.7}];for(let m=0;m<u.length;m++){if(r&&(m===0||m===5||m===6||m===7))continue;const w=u[m],b=Math.sin(w.ang)*w.r,F=-30-Math.cos(w.ang)*w.r;t.push({x:b,y:w.y,z:F,w:w.w,h:w.h,tile:w.tile,op:w.op,seed:l()})}const S=r?2:3;for(let m=0;m<S;m++){const w=(m+.5)/S,b=-.92+w*1.84,F=354+(l()-.5)*18,_=Math.sin(b)*F,G=-30-Math.cos(b)*F,T=38+w*14,W=m%2===0?3:0;t.push({x:_,y:T,z:G,w:208,h:82,tile:W,op:.6,seed:l()})}const h=new lo(1,1),f=new Float32Array(t.length),v=new Float32Array(t.length),i=new Float32Array(t.length),n=new Float32Array(t.length*2);for(let m=0;m<t.length;m++)f[m]=t[m].tile,v[m]=t[m].seed,i[m]=t[m].op,n[m*2+0]=t[m].w,n[m*2+1]=t[m].h;h.setAttribute("aTileIdx",new ft(f,1)),h.setAttribute("aSeed",new ft(v,1)),h.setAttribute("aOpacity",new ft(i,1)),h.setAttribute("aSize",new ft(n,2));const x=Es(o),y=new Xe(h,x,t.length);y.frustumCulled=!1,y.renderOrder=3;const P=new rt;for(let m=0;m<t.length;m++)P.position.set(t[m].x,t[m].y,t[m].z),P.rotation.set(0,0,0),P.scale.set(1,1,1),P.updateMatrix(),y.setMatrixAt(m,P.matrix);return y.instanceMatrix.needsUpdate=!0,{mesh:y,geo:h,mat:x}}function aa(){const o=document.createElement("canvas");o.width=512,o.height=512;const e=o.getContext("2d");e.fillStyle="#b8afa0",e.fillRect(0,0,512,512);let r=137;const t=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let M=0;M<28;M++){const u=M/28*512;e.fillStyle=M%2===0?"rgba(74, 64, 54, 0.18)":"rgba(92, 82, 70, 0.14)",e.fillRect(0,u,512,2.5);const S=M%2*24;for(let h=S;h<512;h+=48)if(t()<.42){const f=Math.round(92+t()*55);e.fillStyle=`rgba(${f}, ${f-8}, ${f-15}, 0.28)`,e.fillRect(h+2,u+3,42,13)}}for(let M=0;M<240;M++){const u=t()*512,S=t()*512,h=14+t()*56,f=10+t()*34,v=t();if(v<.42){const i=Math.round(62+t()*44);e.fillStyle=`rgba(${i+10}, ${i+2}, ${i-6}, ${.26+t()*.24})`}else if(v<.68)e.fillStyle=`rgba(${68+Math.round(t()*24)}, ${78+Math.round(t()*24)}, ${64+Math.round(t()*18)}, ${.22+t()*.22})`;else{const i=Math.round(182+t()*34);e.fillStyle=`rgba(${i}, ${i-6}, ${i-16}, 0.30)`}e.fillRect(u,S,h,f)}for(let M=0;M<68;M++){const u=t()*512,S=3+t()*11,h=95+t()*290,f=e.createLinearGradient(0,42,0,42+h);f.addColorStop(0,`rgba(26, 24, 21, ${.32+t()*.26})`),f.addColorStop(.65,`rgba(38, 35, 30, ${.14+t()*.14})`),f.addColorStop(1,"rgba(38, 35, 30, 0)"),e.fillStyle=f,e.fillRect(u,42,S,h)}e.fillStyle="#594a33",e.fillRect(0,0,512,50),e.fillRect(0,446,512,66),e.fillStyle="#7c6947",e.fillRect(0,50,512,20),e.fillRect(0,426,512,20),e.fillStyle="rgba(116, 98, 66, 0.58)",e.fillRect(0,366,512,16),e.fillStyle="rgba(74, 62, 42, 0.52)",e.fillRect(0,382,512,44);const c=4,l=512/c;for(let M=0;M<=c;M++){const u=M*l;e.fillStyle="#5d4e36",e.fillRect(u-15,0,30,512),e.fillStyle="#85714c",e.fillRect(u-6,0,10,512)}e.strokeStyle="rgba(112, 95, 64, 0.58)",e.lineWidth=4;for(let M=0;M<c;M++){const u=M*l+20,S=(M+1)*l-20;e.strokeRect(u,92,S-u,274)}const p=e.createLinearGradient(0,0,0,210);p.addColorStop(0,"rgba(22, 20, 17, 0.44)"),p.addColorStop(1,"rgba(22, 20, 17, 0)"),e.fillStyle=p,e.fillRect(0,0,512,210);const g=e.createLinearGradient(0,350,0,512);g.addColorStop(0,"rgba(38, 44, 34, 0)"),g.addColorStop(1,"rgba(32, 38, 30, 0.42)"),e.fillStyle=g,e.fillRect(0,350,512,162);const d=new kt(o);return d.colorSpace=fe,d.wrapS=Pe,d.wrapT=Pe,d.anisotropy=4,d.needsUpdate=!0,d}function ra(){const o=document.createElement("canvas");o.width=512,o.height=512;const e=o.getContext("2d");e.fillStyle="#162022",e.fillRect(0,0,512,512);const r=28,t=512/r;for(let u=0;u<r;u++){const S=u*t,h=e.createLinearGradient(S,0,S+t,0);h.addColorStop(0,"#0f1517"),h.addColorStop(.32,"#1f2c2f"),h.addColorStop(.56,"#2c3c40"),h.addColorStop(.85,"#162022"),h.addColorStop(1,"#0c1113"),e.fillStyle=h,e.fillRect(S,0,t+.5,512)}const c=14,l=512/c;for(let u=0;u<c;u++){const S=u*l;e.fillStyle="rgba(8, 12, 13, 0.62)",e.fillRect(0,S,512,3.5),e.fillStyle="rgba(96, 122, 126, 0.16)",e.fillRect(0,S+3.5,512,2)}let p=919;const g=()=>(p=p*16807%2147483647,(p-1)/2147483646);for(let u=0;u<110;u++){const S=g()*512,h=g()*512,f=10+g()*36,v=8+g()*26;e.fillStyle=g()<.55?`rgba(116, 122, 118, ${.14+g()*.16})`:`rgba(48, 60, 46, ${.16+g()*.18})`,e.fillRect(S,h,f,v)}const d=e.createLinearGradient(0,400,0,512);d.addColorStop(0,"rgba(36, 48, 38, 0)"),d.addColorStop(1,"rgba(26, 36, 28, 0.54)"),e.fillStyle=d,e.fillRect(0,400,512,112);const M=new kt(o);return M.colorSpace=fe,M.wrapS=Pe,M.wrapT=Pe,M.anisotropy=4,M.needsUpdate=!0,M}function na(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#241814",e.fillRect(0,0,256,256),e.fillStyle="#34231c",e.fillRect(14,14,228,242);const r=e.createLinearGradient(0,36,0,256);r.addColorStop(0,"#070505"),r.addColorStop(.55,"#110c09"),r.addColorStop(1,"#060404"),e.fillStyle=r,e.beginPath(),e.moveTo(32,256),e.lineTo(32,110),e.arc(128,110,96,Math.PI,0,!1),e.lineTo(224,256),e.closePath(),e.fill(),e.strokeStyle="rgba(74, 48, 35, 0.58)",e.lineWidth=3.5;for(let c=68;c<=188;c+=30)e.beginPath(),e.moveTo(c,68),e.lineTo(c,248),e.stroke();for(let c=98;c<=232;c+=34)e.beginPath(),e.moveTo(38,c),e.lineTo(218,c),e.stroke();const t=new kt(o);return t.colorSpace=fe,t.anisotropy=4,t.needsUpdate=!0,t}function ia(o,e,r,t=.24){const g=[],d=[],M=[],u=[];for(let f=0;f<3;f++){const v=f/2,i=o+(e-o)*v,n=r*Math.pow(1-v,1.55);for(let x=0;x<8;x++){const y=x/8*Math.PI*2,P=(x+1)/8*Math.PI*2;for(let m=0;m<2;m++){const w=m/2,b=Math.cos(y),F=Math.sin(y),_=Math.cos(P),G=Math.sin(P),T=b+(_-b)*w,W=F+(G-F)*w,L=Math.pow(1-Math.sin(w*Math.PI),1.6),U=t*v*v*L,E=i*(1+.065*v*v*L);g.push(T*E,n+U,W*E),d.push((x+w)*1,v*1);const z=.78+.22*(1-v);M.push(z,z,z)}}}const S=8*2;for(let f=0;f<2;f++)for(let v=0;v<S;v++){const i=(v+1)%S,n=f*S+v,x=f*S+i,y=(f+1)*S+v,P=(f+1)*S+i;u.push(n,y,x,x,y,P)}const h=new xt;return h.setAttribute("position",new Te(g,3)),h.setAttribute("uv",new Te(d,2)),h.setAttribute("color",new Te(M,3)),h.setIndex(u),h.computeVertexNormals(),h}function la({position:o=[-72,23.3,-207],scale:e=1.24}){const r=j.useMemo(()=>{const l=aa(),p=ra(),g=na(),d=ot({map:l,baseColor:"#6a5f4a",uvScale:1,wetnessStrength:.32,aoStrength:.64,aoFloor:.44,fogStart:150,fogEnd:460,fogDensityMul:.24,fogMax:.26}),M=ot({map:p,baseColor:"#1b1f20",uvScale:1,wetnessStrength:.22,aoStrength:.56,aoFloor:.42,fogStart:150,fogEnd:460,fogDensityMul:.22,fogMax:.24,side:Se}),u=ot({map:g,baseColor:"#171311",uvScale:1,wetnessStrength:.14,aoStrength:.56,aoFloor:.38,fogStart:150,fogEnd:460,fogDensityMul:.2,fogMax:.22}),S=ot({baseColor:"#524631",wetnessStrength:.14,aoStrength:.5,aoFloor:.46,fogStart:150,fogEnd:460,fogDensityMul:.22,fogMax:.24}),h=ot({baseColor:"#534b3b",wetnessStrength:.12,aoStrength:.44,aoFloor:.52,fogStart:150,fogEnd:460,fogDensityMul:.2,fogMax:.22}),f=ot({map:l,baseColor:"#3b3c37",uvScale:2,wetnessStrength:.28,aoStrength:.52,aoFloor:.46,fogStart:150,fogEnd:460,fogDensityMul:.26,fogMax:.28});return{body:d,eave:M,door:u,trim:S,spire:h,podium:f,textures:[l,p,g]}},[]);j.useEffect(()=>()=>{r.body.dispose(),r.eave.dispose(),r.door.dispose(),r.trim.dispose(),r.spire.dispose(),r.podium.dispose(),r.textures.forEach(l=>l.dispose())},[r]);const t=(l,p=1)=>{if(!l.attributes.color){const g=new Float32Array(l.attributes.position.count*3).fill(p);l.setAttribute("color",new Co(g,3))}return l},c=j.useMemo(()=>{const l=[],p=t(new Le(4,5.2,7.6,8),.9);p.translate(0,-3.6,0),l.push({geo:p,mat:r.podium});const g=t(new Le(3.25,3.65,1.05,8),.96);g.translate(0,.52,0),l.push({geo:g,mat:r.podium});let d=1;const M=7;for(let f=0;f<M;f++){const v=f/(M-1),i=2.68*Math.pow(.875,f),n=2.85*Math.pow(.905,f),x=i*(1.72-.04*v),y=.96*Math.pow(.92,f),P=t(new Le(i*.96,i,n,8),.96);if(P.translate(0,d+n*.5,0),l.push({geo:P,mat:r.body}),f>0){const b=t(new Le(i*1.14,i*1.08,.24,8),.86);b.translate(0,d+.12,0),l.push({geo:b,mat:r.trim})}for(let b=0;b<8;b++){const F=b/8*Math.PI*2+Math.PI/8,_=i*.94,G=i*.4,T=n*.66,W=t(new lo(G,T),.95);W.rotateY(-F+Math.PI/2),W.translate(Math.cos(F)*_,d+T*.48,Math.sin(F)*_),l.push({geo:W,mat:r.door})}const m=t(new Le(i*1.18,i*1.02,.28,8),.74);m.translate(0,d+n-.12,0),l.push({geo:m,mat:r.trim});const w=ia(i*.86,x,y,.36*Math.pow(.92,f));w.translate(0,d+n-.08,0),l.push({geo:w,mat:r.eave}),d+=n+y*.52}const u=t(new Le(.48,.9,.58,8),.95);u.translate(0,d+.16,0),l.push({geo:u,mat:r.spire});const S=t(new Le(.06,.19,4.6,8),.92);S.translate(0,d+2.55,0),l.push({geo:S,mat:r.spire}),[.95,1.45,1.95,2.45].forEach((f,v)=>{const i=t(new Go(.32-v*.045,.048,6,12),.94);i.rotateX(Math.PI/2),i.translate(0,d+f,0),l.push({geo:i,mat:r.spire})});const h=t(new gs(.24,10,10),.96);return h.translate(0,d+4.75,0),l.push({geo:h,mat:r.spire}),l},[r]);return j.useEffect(()=>()=>{c.forEach(l=>l.geo.dispose())},[c]),s.jsx("group",{position:o,scale:e,name:"DistantSuzhouPagoda",children:c.map((l,p)=>s.jsx("mesh",{geometry:l.geo,material:l.mat,castShadow:!1,receiveShadow:!1},p))})}function ca(){const o=[],e=[],r=[],t=[{ang:0,lean:.13,h:.23,w:.036,ox:0,oz:0},{ang:.9,lean:.16,h:.19,w:.032,ox:.08,oz:.04},{ang:1.82,lean:.15,h:.27,w:.038,ox:-.04,oz:.08},{ang:2.74,lean:.17,h:.21,w:.034,ox:-.08,oz:.02},{ang:3.66,lean:.18,h:.17,w:.03,ox:-.05,oz:-.07},{ang:4.58,lean:.15,h:.25,w:.035,ox:.04,oz:-.08},{ang:5.48,lean:.16,h:.2,w:.032,ox:.07,oz:-.04}];let c=0;for(let p=0;p<t.length;p++){const g=t[p],d=Math.cos(g.ang),M=Math.sin(g.ang),u=-M,S=d,h=g.w*.5,f=g.h*.52,v=g.lean*.38;o.push(g.ox-u*h,0,g.oz-S*h,g.ox+u*h,0,g.oz+S*h,g.ox+d*v-u*h*.65,f,g.oz+M*v-S*h*.65,g.ox+d*v+u*h*.65,f,g.oz+M*v+S*h*.65,g.ox+d*g.lean,g.h,g.oz+M*g.lean),e.push(0,0,0,0,0,0,.55,.55,.55,.55,.55,.55,1,1,1),r.push(c+0,c+1,c+2,c+1,c+3,c+2,c+2,c+3,c+4),c+=5}const l=new xt;return l.setAttribute("position",new Te(o,3)),l.setAttribute("color",new Te(e,3)),l.setIndex(r),l.computeVertexNormals(),l}function ua(){return new at({side:Se,uniforms:{uTime:{value:0},uRootColor:{value:new q("#101812")},uTipColor:{value:new q("#233222")},uDryTipColor:{value:new q("#313c2b")},uFogColor:{value:_e.fogColor}},vertexShader:`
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

      ${tt}
      void main() {
        vec3 tip = mix(uTipColor, uDryTipColor, smoothstep(0.55, 0.98, vSeed) * 0.65);
        vec3 col = mix(uRootColor, tip, pow(vH, 0.78));
        col *= mix(0.84, 1.12, fract(vSeed * 7.13));

        float fgClear = smoothstep(50.0, 102.0, distance(cameraPosition, vWorldPos));
        float fogAmt = computeJiangnanHeightFog(vWorldPos, cameraPosition, 1.04) * fgClear;
        col = mix(col, uFogColor, fogAmt);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function da(o,e){const r=o==="low",t=ca(),c=[];let l=20261221;const p=()=>{l=l+1831565813|0;let i=Math.imul(l^l>>>15,1|l);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},g=(i,n,x,y,P,m,w=1)=>{c.push({x:i,y:n,z:x,rotY:p()*Math.PI*2,sx:y*w,sy:y*(.85+p()*.5),sz:y*w,seed:p()});for(let b=0;b<P;b++){const F=p()*Math.PI*2,_=(.28+p()*.72)*m,G=i+Math.cos(F)*_,T=x+Math.sin(F)*_,W=y*(.62+p()*.42);c.push({x:G,y:n,z:T,rotY:p()*Math.PI*2,sx:W*w,sy:W*(.78+p()*.48),sz:W*w,seed:p()})}},d=r?115:255;for(let i=0;i<d;i++){const n=i%2===0?-1:1,y=p()<.5?54.5+p()*11.5:66+p()*19,P=.85+Math.pow(p(),.85)*26;if(y<58&&P<12&&p()<.65)continue;const m=le(y),w=Ce(y),b=m+n*(w+P),F=.78+p()*.72,_=y>62?r?2:3:r?1:2;g(b,$-.02,y,F,_,.85)}const M=r?34:76;for(let i=0;i<M;i++){const n=i%2===0?-1:1,x=56.5+p()*30,y=.65+Math.pow(p(),1.35)*6.8,P=le(x),m=Ce(x),w=P+n*(m+y),b=1.05+p()*.95;g(w,Ee(w,x)-.03,x,b,r?2:3,1.15,1.18)}const u=r?75:180;for(let i=0;i<u;i++){const n=i%2===0?-1:1,x=56-p()*150,y=44+p()*16,P=le(x),m=Ce(x),w=P+n*(m+y),b=1.05+p()*1.05;g(w,Ee(w,x)-.02,x,b,r?1:2,1.15)}const S=r?150:420;for(let i=0;i<S;i++){const n=i%2===0?-1:1,x=95-p()*255,y=56+Math.pow(p(),.82)*90,P=le(x),m=Ce(x),w=P+n*(m+y),b=1.6+p()*1.8;g(w,Ee(w,x)-.04,x,b,r?1:3,1.85,1.25)}const h=new Float32Array(c.length);for(let i=0;i<c.length;i++)h[i]=c[i].seed;t.setAttribute("aSeed",new ft(h,1));const f=new Xe(t,e,c.length);f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1;const v=new rt;for(let i=0;i<c.length;i++){const n=c[i];v.position.set(n.x,n.y,n.z),v.rotation.set(0,n.rotY,0),v.scale.set(n.sx,n.sy,n.sz),v.updateMatrix(),f.setMatrixAt(i,v.matrix)}return f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere(),{mesh:f,geo:t}}function ma({quality:o}){const{gl:e,scene:r}=io(),t=Lt({street:"assets/textures/jiangnan/bluestone_street_albedo.webp",cobble:"assets/textures/jiangnan/jiangnan_cobble_albedo.webp",grass:"assets/textures/jiangnan/jiangnan_grass_albedo.webp",map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",skyMap:"assets/textures/jiangnan/rainy_sky_panorama.webp",basinHeight:"assets/textures/jiangnan/taihu_basin_height.webp",basinNormal:"assets/textures/jiangnan/taihu_basin_normal.webp",basinCanopy:"assets/textures/jiangnan/taihu_basin_canopy.webp",cloudAtlas:"assets/textures/jiangnan/cloud_wisps_atlas.webp",forestSlope:"assets/textures/jiangnan/mountain_forest_slope.webp",riceMap:"assets/textures/jiangnan/jiangnan_rice_only.webp",pondMap:"assets/textures/jiangnan/jiangnan_pond_only.webp",pondMask:"assets/textures/jiangnan/jiangnan_pond_mask.webp"});j.useMemo(()=>{t.skyMap.colorSpace=fe,t.skyMap.mapping=fs,t.skyMap.wrapS=Pe,t.skyMap.wrapT=mt,t.skyMap.generateMipmaps=!1,t.skyMap.minFilter=Ht,t.skyMap.magFilter=Ht,t.skyMap.needsUpdate=!0,t.basinHeight.colorSpace=to,t.basinHeight.wrapS=mt,t.basinHeight.wrapT=mt,t.basinHeight.generateMipmaps=!1,t.basinHeight.minFilter=Ht,t.basinHeight.magFilter=Ht,t.basinHeight.needsUpdate=!0,t.basinNormal.colorSpace=to,t.basinNormal.wrapS=mt,t.basinNormal.wrapT=mt,t.basinNormal.anisotropy=4,t.basinNormal.needsUpdate=!0,t.basinCanopy.colorSpace=fe,t.basinCanopy.wrapS=mt,t.basinCanopy.wrapT=mt,t.basinCanopy.anisotropy=4,t.basinCanopy.needsUpdate=!0,t.cloudAtlas.colorSpace=fe,t.cloudAtlas.wrapS=mt,t.cloudAtlas.wrapT=mt,t.cloudAtlas.needsUpdate=!0,t.forestSlope.colorSpace=fe,t.forestSlope.wrapS=Pe,t.forestSlope.wrapT=Pe,t.forestSlope.anisotropy=4,t.forestSlope.needsUpdate=!0,[t.riceMap,t.pondMap].forEach(i=>{i.colorSpace=fe,i.wrapS=Pe,i.wrapT=Pe,i.anisotropy=4,i.needsUpdate=!0}),t.pondMask.colorSpace=to,t.pondMask.wrapS=Pe,t.pondMask.wrapT=Pe,t.pondMask.anisotropy=4,t.pondMask.needsUpdate=!0},[t]),j.useEffect(()=>{if(!e||!r||!t.skyMap)return;const i=new ps(e);i.compileEquirectangularShader();const n=i.fromEquirectangular(t.skyMap),x=r.environment;return r.environment=n.texture,r.environmentIntensity=.92,i.dispose(),()=>{r.environment===n.texture&&(r.environment=x||null),n.dispose()}},[e,r,t.skyMap]);const c=j.useMemo(()=>Ls(t.skyMap),[t.skyMap]);j.useEffect(()=>()=>c.dispose(),[c]);const l=j.useMemo(()=>ua(),[]),p=j.useMemo(()=>da(o,l),[o,l]),g=j.useMemo(()=>({west:_o(-1),east:_o(1),curbWest:Ho(-1),curbEast:Ho(1),sideGroundCollar:Qs(),sideQuaysAndBridges:ea()}),[]),d=j.useMemo(()=>{[t.street,t.cobble,t.grass,t.map,t.normalMap,t.roughnessMap].forEach(n=>{n.wrapS=Pe,n.wrapT=Pe,n.anisotropy=4,n.needsUpdate=!0}),t.street.colorSpace=fe,t.cobble.colorSpace=fe,t.grass.colorSpace=fe,t.map.colorSpace=fe;const i=new hs({map:t.street,roughness:.68,metalness:0,clearcoat:.03,clearcoatRoughness:.58,envMapIntensity:.34,fog:!1,transparent:!1,depthWrite:!0,side:Se});return i.customProgramCacheKey=()=>"suzhou-3layer-rice-pond-zoned-v25",i.onBeforeCompile=n=>{n.uniforms.uRoadFogColor={value:_e.fogColor},n.uniforms.uCobbleMap={value:t.cobble},n.uniforms.uGrassMap={value:t.grass},n.uniforms.uRiceMap={value:t.riceMap},n.uniforms.uPondMap={value:t.pondMap},n.uniforms.uPondMask={value:t.pondMask},n.vertexShader=n.vertexShader.replace("#include <common>",`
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
          `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`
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
          ${tt}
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
          float cobbleNear  = smoothstep(52.0, 62.0, vRoadWorldPos.z + edgeNoise * 1.15);
          float cobbleLat   = smoothstep(38.0, 46.0, vBankDist + edgeNoise);
          float cobbleFar   = 1.0 - smoothstep(-76.0, -66.0, vRoadWorldPos.z + edgeNoise);
          float cobbleRiver = (1.0 - smoothstep(0.15, 1.35, vBankDist + (clumpNoise - 0.5) * 0.7)) * 0.62;
          float cobbleZone  = clamp(max(max(cobbleNear, cobbleLat), max(cobbleFar, cobbleRiver)), 0.0, 1.0);

          float grassLat  = smoothstep(43.0, 53.0, vBankDist + edgeNoise);
          float grassFar  = 1.0 - smoothstep(-84.0, -72.0, vRoadWorldPos.z + edgeNoise);
          float grassNear = smoothstep(60.0, 72.0, vRoadWorldPos.z + edgeNoise * 1.25);
          float grassZone = clamp(max(grassLat, max(grassFar, grassNear)), 0.0, 1.0);

          // Subtle moss tucked inside damp bluestone joints so front plaza reads organically aged
          float stoneSeamMoss = (1.0 - smoothstep(0.06, 0.28, stoneHeight)) * smoothstep(0.42, 0.78, clumpNoise) * (1.0 - isWall);
          stoneTex = mix(stoneTex, vec3(0.065, 0.095, 0.062), stoneSeamMoss * 0.42);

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
          // Rain-soaked heavy Jiangnan meadow (deepened ~38-40% so overcast ground is clearly darker & richer than sky/roofs!)
          float meadowClump = rFbm(vRoadWorldPos.xz * 0.20 + vec2(7.3, 3.8));
          float beltT = clamp((vBankDist - 42.0) / 34.0, 0.0, 1.0); // 0 near stone edge -> 1 near outer rice paddies
          vec3 gDeep  = vec3(0.026, 0.048, 0.028); // deep rain-soaked moss under eaves & trees
          vec3 gLush  = vec3(0.050, 0.082, 0.046); // rich wet dark Jiangnan grass
          vec3 gSun   = vec3(0.078, 0.108, 0.062); // muted damp olive-moss variation (NO bright lime wash!)
          vec3 gEarth = vec3(0.080, 0.074, 0.052); // wet dark loam / damp sedge pockets
          vec3 gReed  = vec3(0.058, 0.080, 0.064); // dark humid reed-slate transitioning into outer paddies

          vec3 meadowCol = mix(gDeep, gLush, smoothstep(0.18, 0.70, meadowSwale * 0.65 + meadowClump * 0.35));
          // Organic sunlit spring-green patches visible both up-close and from aerial overview
          float sunPatch = smoothstep(0.36, 0.80, meadowPatch * 0.62 + macroLum * 0.38);
          meadowCol = mix(meadowCol, gSun, sunPatch * 0.72);
          // Warm damp earth / dry thatch pockets near stone edges & drier mounds
          float earthMask = smoothstep(0.60, 0.88, meadowClump * 0.58 + (1.0 - macroWet) * 0.42);
          meadowCol = mix(meadowCol, gEarth, earthMask * mix(0.42, 0.24, beltT));
          // Natural radial gradient toward outer paddies (warmer mossy inner edge -> mistier reed outer rim)
          meadowCol = mix(meadowCol, gReed, smoothstep(0.55, 1.0, beltT) * 0.48);

          // Crisp multi-scale blade & clump contrast (stays textured even in high aerial view!)
          float grainMod = clamp(0.68 + (gGrain - 0.16) * 2.4 + (meadowClump - 0.5) * 0.42 + (meadowTuft - 0.5) * 0.30, 0.56, 1.46);
          vec3 grassTex = meadowCol * grainMod;

          // Dappled tree-canopy shade (organic patches instead of a flat dark grey-green band!)
          float canopyDapple = smoothstep(0.32, 0.76, rFbm(vRoadWorldPos.xz * 0.13 + vec2(1.9, 6.2)));
          float beltShade = smoothstep(46.0, 56.0, vBankDist) * (1.0 - smoothstep(68.0, 84.0, vBankDist)) * (0.08 + 0.18 * canopyDapple);
          grassTex *= (1.0 - beltShade) * (1.0 - shoreDamp * 0.38);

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

          // Sample seamless aerial rice paddies -> darkened 38-42% into wet deep moss-green & dark damp mud-slate!
          vec2 rUv = vRoadWorldPos.xz / 48.0;
          vec3 riceRaw = texture2D(uRiceMap, rUv).rgb;
          float riceLum = dot(riceRaw, vec3(0.299, 0.587, 0.114));
          vec3 riceCol = mix(riceRaw, vec3(riceLum), 0.18) * vec3(0.54, 0.61, 0.54);

          // Sample seamless aerial fish ponds -> darkened 38-42% with ZERO chalky white diffuse wash!
          vec2 pUvA = vRoadWorldPos.xz / 58.0;
          vec2 pUvB = vec2(vRoadWorldPos.z, -vRoadWorldPos.x) / 72.0 + vec2(0.41, 0.19);
          float pBlend = smoothstep(0.32, 0.68, rFbm(vRoadWorldPos.xz * 0.009 + vec2(6.2, 1.4))) * 0.42;
          vec3 pondRaw = mix(texture2D(uPondMap, pUvA).rgb, texture2D(uPondMap, pUvB).rgb, pBlend);
          float pondLum = dot(pondRaw, vec3(0.299, 0.587, 0.114));
          vec3 pondCol = mix(pondRaw, vec3(pondLum), 0.20) * vec3(0.52, 0.58, 0.58);
          float pondWater = mix(texture2D(uPondMask, pUvA).r, texture2D(uPondMask, pUvB).r, pBlend);

          // Restrained dark wet-slate pond shimmer (keeps overcast water darker than sky & roofs!)
          pondCol = mix(pondCol * 0.90, pondCol * vec3(0.88, 0.96, 1.00), pondWater * 0.46);

          vec3 ruralCol = mix(riceCol, pondCol, pondRingMask);
          float paddyWaterMask = mix(0.14, pondWater, pondRingMask);
          float paddyZone = outerRuralMask;

          // Organic wet mossy earthen paddy-dike rim along outer side-canal banks (土坡田埂自然咬合深色水田!)
          float dikeNoise = (rFbm(vRoadWorldPos.xz * 0.32 + vec2(4.1, 8.7)) - 0.5) * 0.30;
          float ruralCreekMask = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.05, 0.72, vCreekEdge + dikeNoise));
          float waterlineMud = smoothstep(64.0, 80.0, vBankDist) * (1.0 - smoothstep(0.0, 0.24, vCreekEdge + dikeNoise * 0.45));
          vec3 dikeBase = mix(ruralCol * vec3(0.76, 0.82, 0.74), vec3(0.072, 0.095, 0.076), 0.38);
          vec3 wetMudRim = mix(ruralCol * vec3(0.62, 0.68, 0.65), vec3(0.055, 0.074, 0.068), 0.46);
          vec3 ruralWithDike = mix(ruralCol, dikeBase, ruralCreekMask * 0.72);
          ruralWithDike = mix(ruralWithDike, wetMudRim, waterlineMud * 0.65);

          diffuseColor.rgb = mix(townGround, ruralWithDike, outerRuralMask);
          `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          // Damp matte stone patina (0.56-0.70) with soft thin puddle basins (0.20-0.32); matte wet grass (0.90)
          float stoneRough = mix(0.54, 0.70, macroLum);
          float puddleRough = mix(0.20, 0.32, clamp(macroWet, 0.0, 1.0));
          float wetStoneRough = mix(stoneRough, puddleRough, puddleMask);
          float townRough = mix(wetStoneRough, 0.90, clamp(finalGrassMask + isWall * 0.5, 0.0, 1.0));
          float paddyRough = mix(0.88, 0.14, paddyWaterMask);
          paddyRough = mix(paddyRough, 0.82, ruralCreekMask * 0.65);
          paddyRough = mix(paddyRough, 0.24, waterlineMud * 0.78);
          roughnessFactor = mix(townRough, paddyRough, paddyZone);
          `).replace("#include <tonemapping_fragment>",`
          float camDistRoad = distance(cameraPosition, vRoadWorldPos);
          // Strict foreground 50m anti-washout protection: NEVER let fog wash out near-camera paddies or grass!
          float fgClearRoad = smoothstep(50.0, 105.0, camDistRoad);
          float southFgCut = 1.0 - smoothstep(28.0, 68.0, vRoadWorldPos.z);

          float rHeightFog = computeJiangnanHeightFog(vRoadWorldPos, cameraPosition, 1.02);
          float camHighRoad = smoothstep(20.0, 56.0, cameraPosition.y);
          // Organic domain-warped paddy-to-foothill transition + retained ~42% low seam mist behind & beside town!
          float radRaw = length(vRoadWorldPos.xz - vec2(0.0, -30.0));
          float seamWarp = (rFbm(vRoadWorldPos.xz * 0.014 + vec2(3.1, 7.4)) - 0.5) * 44.0;
          float radWarped = radRaw + seamWarp;
          float foothillSkirt = smoothstep(116.0, 178.0, radWarped);
          vec3 foothillMatch = vec3(0.095, 0.122, 0.108);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, foothillMatch, foothillSkirt * 0.62);

          // Soft broken ink-wash mist over distant foothill junction ring ONLY (attenuated in southern foreground!)
          float junctionMist = smoothstep(118.0, 158.0, radWarped) * (1.0 - smoothstep(176.0, 238.0, radWarped))
                             * (0.55 + 0.45 * rFbm(vRoadWorldPos.xz * 0.024 + vec2(1.4, 8.2)))
                             * mix(0.46, 0.38, camHighRoad) * (0.15 + 0.85 * southFgCut);

          float rOuter = smoothstep(165.0, 315.0, vBankDist) * mix(0.58, 0.38, camHighRoad);
          float rFarZ = (1.0 - smoothstep(-245.0, -142.0, vRoadWorldPos.z)) * mix(0.66, 0.42, camHighRoad);
          float rNearZ = smoothstep(188.0, 315.0, vRoadWorldPos.z) * mix(0.44, 0.26, camHighRoad);
          float fogFinal = clamp(max(max(rHeightFog, junctionMist), max(rOuter, max(rFarZ, rNearZ))), 0.0, 0.74) * fgClearRoad;
          float rLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(rLum), fogFinal * 0.24);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uRoadFogColor, fogFinal);
          #include <tonemapping_fragment>
          `)},i.needsUpdate=!0,i},[t]),M=j.useMemo(()=>{const i=new Me({color:"#adb3ad",map:t.map,normalMap:t.normalMap,normalScale:new Be(1,1),roughnessMap:t.roughnessMap,roughness:.74,metalness:0,fog:!0,side:Se});return i.customProgramCacheKey=()=>"suzhou-weathered-curb-v4",i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vCurbWorldPos;
          varying vec3 vCurbWorldNorm;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vCurbWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vCurbWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`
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
          `)},i.needsUpdate=!0,i},[t]),u=j.useMemo(()=>{const i=oa(zt,o==="low"),n=Is({heightMap:t.basinHeight,normalMap:t.basinNormal,canopyMap:t.basinCanopy,forestDetailMap:t.forestSlope,centerX:zt.centerX,centerZ:zt.centerZ,terrainSize:zt.size,hMin:zt.hMin,hMax:zt.hMax,heightPow:zt.heightPow});return{geo:i,mat:n}},[o,t.basinHeight,t.basinNormal,t.basinCanopy,t.forestSlope]);j.useEffect(()=>()=>{u.geo.dispose(),u.mat.dispose()},[u]);const S=j.useMemo(()=>ta(),[]);j.useEffect(()=>()=>{S.dispose(),g.sideGroundCollar.dispose(),g.sideQuaysAndBridges.dispose()},[S,g]);const h=j.useMemo(()=>[-72,23.3,-207],[]),f=j.useMemo(()=>sa(t.cloudAtlas,h,o==="low"),[t.cloudAtlas,h,o]),v=j.useMemo(()=>{const i=document.createElement("canvas");i.width=128,i.height=128;const n=i.getContext("2d"),x=n.createRadialGradient(64,64,4,64,64,62);x.addColorStop(0,"rgba(255, 232, 192, 1.0)"),x.addColorStop(.32,"rgba(252, 224, 178, 0.56)"),x.addColorStop(.66,"rgba(245, 214, 166, 0.16)"),x.addColorStop(1,"rgba(240, 208, 160, 0.0)"),n.fillStyle=x,n.fillRect(0,0,128,128);const y=new kt(i);y.colorSpace=fe,y.needsUpdate=!0;const P=new so({map:y,color:"#f8e2bc",transparent:!0,opacity:.1,blending:ao,depthWrite:!1,fog:!1,side:Se}),m=new so({map:y,color:"#f4dab0",transparent:!0,opacity:.075,blending:ao,depthWrite:!1,fog:!1,side:Se});return{tex:y,matMain:P,matSub:m}},[]);return j.useEffect(()=>()=>{f.geo.dispose(),f.mat.dispose(),f.mesh.dispose(),v.tex.dispose(),v.matMain.dispose(),v.matSub.dispose()},[f,v]),vt(i=>{const n=i.clock.elapsedTime;c.uniforms.uTime.value=n,l.uniforms.uTime.value=n,S.uniforms.uTime.value=n,u.mat.uniforms.uTime.value=n,f.mat.uniforms.uTime.value=n;const x=1-vs.smoothstep(i.camera.position.y,24,56);v.matMain.opacity=.1*x,v.matSub.opacity=.075*x}),s.jsxs("group",{name:"TaihuHillsAndSky",children:[s.jsx("mesh",{material:c,frustumCulled:!1,castShadow:!1,receiveShadow:!1,renderOrder:-100,onUpdate:i=>i.layers.enable(1),children:s.jsx("sphereGeometry",{args:[90,32,20]})}),s.jsx("mesh",{geometry:g.west,material:d,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:g.east,material:d,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:g.curbWest,material:M,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:g.curbEast,material:M,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:g.sideGroundCollar,material:d,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("mesh",{geometry:g.sideQuaysAndBridges,material:M,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("primitive",{object:p.mesh}),s.jsx("mesh",{geometry:u.geo,material:u.mat,frustumCulled:!1,castShadow:!1,receiveShadow:!1,onUpdate:i=>i.layers.enable(1)}),s.jsx("primitive",{object:f.mesh}),s.jsx("mesh",{position:[-68,56,-238],rotation:[.05,.14,-.1],material:v.matMain,renderOrder:4,frustumCulled:!1,children:s.jsx("planeGeometry",{args:[225,114]})}),s.jsx("mesh",{position:[-30,50,-226],rotation:[.04,.04,-.15],material:v.matSub,renderOrder:4,frustumCulled:!1,children:s.jsx("planeGeometry",{args:[170,86]})}),s.jsx(la,{position:h})]})}const Fe="assets/draco/";function no(o){let e=null;return o.traverse(r=>{!e&&r.isMesh&&r.geometry&&(e={geometry:r.geometry,material:r.material})}),e}function fa(o){let e=o>>>0;return function(){e|=0,e=e+1831565813|0;let r=Math.imul(e^e>>>15,1|e);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function pa(o=1,e=1,r=2,t=!1){const c=[],l=[],p=[];let M=0;for(let S=0;S<r;S++){const h=S/r*Math.PI+(S===1?.14:0),f=Math.cos(h),v=Math.sin(h);for(let n=0;n<=4;n++){const x=n/4,y=x*e;for(let P=0;P<=4;P++){const m=P/4,w=(m-.5)*o,b=Math.sin(m*Math.PI)*.12*o+Math.sin(x*Math.PI)*.06*e,F=w*f-b*v,_=w*v+b*f;c.push(F,y,_),l.push(m,x)}}const i=5;for(let n=0;n<4;n++)for(let x=0;x<4;x++){const y=M+n*i+x,P=y+1,m=y+i,w=m+1;p.push(y,P,m,P,w,m)}M+=5*5}if(t){const h=[{baseY:e*.48,domeH:e*.24,span:o*1.02,rot:0},{baseY:e*.66,domeH:e*.22,span:o*.86,rot:.78}];for(const f of h){const v=Math.cos(f.rot),i=Math.sin(f.rot);for(let x=0;x<=4;x++){const y=x/4;for(let P=0;P<=4;P++){const m=P/4,w=(m-.5)*f.span,b=(y-.5)*f.span,F=w*v-b*i,_=w*i+b*v,G=Math.min(1,Math.hypot(m-.5,y-.5)*1.45),T=f.baseY+Math.cos(G*Math.PI*.5)*f.domeH;c.push(F,T,_),l.push(.08+m*.84,.34+y*.6)}}const n=5;for(let x=0;x<4;x++)for(let y=0;y<4;y++){const P=M+x*n+y,m=P+1,w=P+n,b=w+1;p.push(P,w,m,m,w,b)}M+=5*5}}const u=new xt;return u.setAttribute("position",new Te(c,3)),u.setAttribute("uv",new Te(l,2)),u.setIndex(p),u}function je(o,e=.52,r=1){const t=o.attributes.position;o.computeBoundingBox();const c=o.boundingBox.min.y,l=Math.max(c+1e-4,o.boundingBox.max.y),p=new Float32Array(t.count*3);for(let g=0;g<t.count;g++){const d=(t.getY(g)-c)/(l-c),M=e+(r-e)*Math.pow(Math.max(0,Math.min(1,d)),.7);p[g*3]=M,p[g*3+1]=M,p[g*3+2]=M}return o.setAttribute("color",new Co(p,3)),o}const Bo=[new q("#e8e6de"),new q("#dbd8ce"),new q("#cfd2cc"),new q("#e2ddd1"),new q("#c8cbc5"),new q("#d6d1c6"),new q("#e4e2da"),new q("#d1d3cd"),new q("#cac7bd")];let Kt=null;function ha(){if(Kt)return Kt;const o=document.createElement("canvas");o.width=128,o.height=128;const e=o.getContext("2d"),r=e.createRadialGradient(64,64,16,64,64,62);r.addColorStop(0,"rgba(28, 34, 32, 0.54)"),r.addColorStop(.68,"rgba(28, 34, 32, 0.30)"),r.addColorStop(1,"rgba(28, 34, 32, 0.0)"),e.fillStyle=r,e.fillRect(0,0,128,128);const t=new kt(o);return t.colorSpace=fe,Kt=new so({map:t,transparent:!0,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Kt}function Ke({gltfScene:o,placements:e,cacheKey:r,waterDamp:t=.24,brightness:c=1.12,sinkOffset:l=.05,addFoundationPlinth:p=!1,addContactShadow:g=!1,plinthMat:d=null,bluestoneMap:M=null,floorBlendMaxY:u=-1,overrideMaterial:S=null}){const h=j.useMemo(()=>{const f=no(o);if(!f||!e.length)return null;f.geometry.boundingBox||f.geometry.computeBoundingBox(),f.geometry.boundingSphere||f.geometry.computeBoundingSphere();const v=f.geometry.boundingBox,i=v?v.min.y:0,n=v?v.max.x-v.min.x:10,x=v?v.max.y-v.min.y:8,y=v?v.max.z-v.min.z:10,P=f.geometry.boundingSphere?f.geometry.boundingSphere.radius:Math.hypot(n,x,y)*.5,m=Et(S||f.material,{fogStart:66,fogEnd:305,waterDamp:t,brightness:c,bluestoneMap:M,floorBlendMaxY:u,cacheKey:r}),w=Array.from({length:12},(W,L)=>({list:[],reflect:L<2}));for(let W=0;W<e.length;W++){const L=e[W],U=(L.side!==void 0?L.side>0:L.x>=0)?1:0,E=L.z>=10?0:L.z>=-50?2:4,z=L.tier!==void 0&&L.tier>=2?6:0;w[z+E+U].list.push({p:L,origIdx:W})}const b=[],F=[m],_=g?new lo(1,1):null;_&&(_.rotateX(-Math.PI*.5),F.push(_));const G=p&&d?new it(1,1,1):null;G&&F.push(G);const T=new rt;for(let W=0;W<w.length;W++){const L=w[W];if(!L.list.length)continue;const U=new Xe(f.geometry,m,L.list.length);U.castShadow=!1,U.receiveShadow=!1,L.reflect&&U.layers.enable(1);const E=_?new Xe(_,ha(),L.list.length):null;E&&(E.castShadow=!1,E.receiveShadow=!1,E.renderOrder=2);const z=G?new Xe(G,d,L.list.length):null;z&&(z.castShadow=!1,z.receiveShadow=!1,L.reflect&&z.layers.enable(1));let Y=1/0,O=-1/0,ae=1/0,ue=-1/0,We=1/0,Re=-1/0,Ae=1;for(let et=0;et<L.list.length;et++){const{p:oe,origIdx:qe}=L.list[et],yt=oe.y!==void 0?oe.y:$,H=yt-i*oe.sy-l;T.position.set(oe.x,H,oe.z),T.rotation.set(0,oe.rotY,0),T.scale.set(oe.sx,oe.sy,oe.sz),T.updateMatrix(),U.setMatrixAt(et,T.matrix),U.setColorAt(et,Bo[qe%Bo.length]);const Z=Math.max(oe.sx,oe.sy,oe.sz);if(Z>Ae&&(Ae=Z),oe.x<Y&&(Y=oe.x),oe.x>O&&(O=oe.x),H<ae&&(ae=H),H+x*oe.sy>ue&&(ue=H+x*oe.sy),oe.z<We&&(We=oe.z),oe.z>Re&&(Re=oe.z),E){const we=Math.max($,yt);T.position.set(oe.x,we+.014,oe.z),T.rotation.set(0,oe.rotY,0),T.scale.set(n*oe.sx*1.16,1,y*oe.sz*1.16),T.updateMatrix(),E.setMatrixAt(et,T.matrix)}z&&(T.position.set(oe.x,yt-.725+.03,oe.z),T.rotation.set(0,oe.rotY,0),T.scale.set(n*oe.sx*1.05,1.45,y*oe.sz*1.05),T.updateMatrix(),z.setMatrixAt(et,T.matrix))}U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0);const ze=.5*(Y+O),Ne=.5*(ae+ue),re=.5*(We+Re),De=Math.hypot(O-ze,ue-Ne,Re-re)+P*Ae+2;U.boundingSphere=new xs(new ye(ze,Ne,re),De),U.frustumCulled=!0,z&&(z.instanceMatrix.needsUpdate=!0,z.boundingSphere=U.boundingSphere.clone(),z.frustumCulled=!0,b.push(z),F.push(z)),E&&(E.instanceMatrix.needsUpdate=!0,E.boundingSphere=U.boundingSphere.clone(),E.frustumCulled=!0,b.push(E),F.push(E)),b.push(U),F.push(U)}return{meshes:b,disposables:F}},[o,e,r,t,c,l,p,g,d,M,u,S]);return j.useEffect(()=>()=>{h&&h.disposables.forEach(f=>f.dispose())},[h]),h?s.jsx(s.Fragment,{children:h.meshes.map((f,v)=>s.jsx("primitive",{object:f},v))}):null}function gt(o,e=2){!o||!o.count||(o.computeBoundingSphere(),o.boundingSphere&&Number.isFinite(o.boundingSphere.radius)&&o.boundingSphere.radius>0&&(o.boundingSphere.radius+=e,o.frustumCulled=!0))}function ga({propsData:o,stoneMat:e,clayMat:r,wallMat:t,tileMat:c,timberMat:l,glowMat:p}){const g=j.useMemo(()=>{const d=[],M=[],u=new rt,S=(m,w,b,F={})=>{if(!b||!b.length)return m.dispose(),null;if(!F.skipSeed){const G=new Float32Array(b.length);for(let T=0;T<b.length;T++)G[T]=T*.381966%1;m.setAttribute("aInstanceSeed",new ft(G,1))}const _=new Xe(m,w,b.length);_.frustumCulled=!1,F.reflect&&_.layers.enable(1);for(let G=0;G<b.length;G++){const T=b[G];u.position.set(T.x,T.y,T.z),u.rotation.set(0,T.rotY||0,0);const W=T.scale||1;u.scale.set(T.sx||W,T.sy||W,T.sz||W),u.updateMatrix(),_.setMatrixAt(G,u.matrix),F.colors&&F.colors.length&&_.setColorAt(G,F.colors[G%F.colors.length])}return _.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),gt(_,2.5),d.push(m,_),M.push(_),_},h=je(new Le(.11,.14,.74,8),.55,1);h.translate(0,.35,0),S(h,e,o.bollards);const f=je(new it(1.65,.13,.44),.75,1);f.translate(0,.44,0),S(f,e,o.benches);const v=je(new it(1.18,.38,.32),.45,.85);v.translate(0,.19,0),S(v,e,o.benches);const i=[new Be(0,0),new Be(.24,0),new Be(.36,.24),new Be(.38,.46),new Be(.31,.62),new Be(.34,.67),new Be(.27,.67),new Be(.25,.56)],n=je(new ys(i,12),.48,.96);S(n,r,o.jars);const x=je(new Le(.13,.21,1.12,6),.52,.95);x.translate(0,.56,0),S(x,e,o.lanterns);const y=je(new oo(.36,.26,6),.65,1);y.translate(0,1.48,0),S(y,e,o.lanterns);const P=new Le(.16,.14,.3,6);if(P.translate(0,1.24,0),S(P,p,o.lanterns,{reflect:!0}),o.wells&&o.wells.length){const m=je(new it(2.3,.14,2.3),.52,.92);m.translate(0,.07,0),S(m,e,o.wells);const w=je(new Le(.68,.76,.74,8),.48,.96);w.translate(0,.46,0),S(w,e,o.wells);const b=je(new Go(.6,.1,6,8),.62,1);b.rotateX(Math.PI*.5),b.translate(0,.83,0),S(b,e,o.wells);const F=new ws(.52,8);F.rotateX(-Math.PI*.5),F.translate(0,.76,0);const _=new Me({color:"#1e2a28",roughness:.22,metalness:.05,fog:!0});d.push(_),S(F,_,o.wells)}if(o.rockeries&&o.rockeries.length){const m=je(new $t(1.45,1),.45,.88);m.scale(1.25,.52,1.08),m.translate(0,.48,0),S(m,e,o.rockeries);const w=je(new $t(.92,1),.56,1);w.scale(.86,1.55,.72),w.rotateY(.45),w.translate(-.18,1.65,.08),S(w,e,o.rockeries);const b=je(new $t(.72,1),.52,.96);b.scale(.95,1.15,.82),b.rotateZ(-.22),b.translate(.68,1.15,-.24),S(b,e,o.rockeries)}if(o.wallPiers&&o.wallPiers.length&&t&&c){const m=je(new it(.56,2.48,.56),.54,1);m.translate(0,1.24,0),S(m,t,o.wallPiers,{reflect:!0});const w=je(new oo(.52,.28,4),.62,1);w.rotateY(Math.PI*.25),w.translate(0,2.6,0),S(w,c,o.wallPiers,{reflect:!0})}if(o.flowerbeds&&o.flowerbeds.length){const m=new Me({color:"#303628",roughness:.96,metalness:0,fog:!0});d.push(m);const w=je(new it(2.35,.44,1.22),.52,.96);w.translate(0,.22,0),S(w,e,o.flowerbeds);const b=new it(2.05,.46,.92);b.translate(0,.23,0),S(b,m,o.flowerbeds,{skipSeed:!0})}if(o.teaSets&&o.teaSets.length){const m=je(new Le(.58,.56,.11,12),.72,1);m.translate(0,.72,0),S(m,e,o.teaSets);const w=je(new Le(.18,.26,.68,8),.45,.88);w.translate(0,.34,0),S(w,e,o.teaSets);const b=[];for(const _ of o.teaSets){const G=.86*(_.scale||1);for(let T=0;T<4;T++){const W=(_.rotY||0)+T*Math.PI*.5+.35;b.push({x:_.x+Math.cos(W)*G,y:_.y,z:_.z+Math.sin(W)*G,scale:_.scale||1})}}const F=je(new Le(.21,.19,.42,10),.55,.96);F.translate(0,.21,0),S(F,e,b)}if(o.canopies&&o.canopies.length&&l){const m=[];for(const G of o.canopies){const T=G.scale||1,W=Math.cos(G.rotY||0),L=Math.sin(G.rotY||0);for(const[U,E]of[[-1.35,-1.15],[1.35,-1.15],[-1.35,1.15],[1.35,1.15]])m.push({x:G.x+(U*W+E*L)*T,y:G.y,z:G.z+(-U*L+E*W)*T,scale:T})}const w=je(new Le(.048,.058,2.38,6),.48,.92);w.translate(0,1.19,0),S(w,l,m);const b=new Me({color:"#ffffff",roughness:.9,metalness:0,side:Se,fog:!0});d.push(b);const F=[new q("#d0c9b6"),new q("#526675"),new q("#c5beaa"),new q("#6b6254")],_=new oo(2.15,.52,4);_.rotateY(Math.PI*.25),_.scale(1.12,1,.96),_.translate(0,2.52,0),S(_,b,o.canopies,{skipSeed:!0,colors:F,reflect:!0})}if(o.planters&&o.planters.length){const m=je(new Le(.32,.22,.42,10),.48,.95);m.translate(0,.21,0),S(m,r,o.planters);const w=new Me({color:"#4e7037",roughness:.92,metalness:0,fog:!0});d.push(w);const b=new $t(.34,1);b.scale(1.05,.85,1.05),b.translate(0,.58,0),S(b,w,o.planters,{skipSeed:!0,colors:[new q("#567a3d"),new q("#456531"),new q("#648646")]})}if(o.crates&&o.crates.length&&l){const m=je(new it(.76,.52,.56),.46,.92);m.translate(0,.26,0),S(m,l,o.crates)}return{meshes:M,disposables:d}},[o,e,r,t,c,l,p]);return j.useEffect(()=>()=>{g.disposables.forEach(d=>d.dispose())},[g]),s.jsx(s.Fragment,{children:g.meshes.map((d,M)=>s.jsx("primitive",{object:d},M))})}function va({placements:o,material:e,width:r,height:t,crossCount:c=2,reflect:l=!1,addCanopyCap:p=!1}){const g=j.useMemo(()=>{if(!o.length)return null;const d=pa(r,t,c,p),M=new Float32Array(o.length);for(let h=0;h<o.length;h++)M[h]=o[h].seed??h*.6180339%1;d.setAttribute("aInstanceSeed",new ft(M,1));const u=new Xe(d,e,o.length);u.frustumCulled=!1,u.castShadow=!1,u.receiveShadow=!1,l&&u.layers.enable(1);const S=new rt;for(let h=0;h<o.length;h++){const f=o[h];S.position.set(f.x,f.y,f.z),S.rotation.set(f.tiltX||0,f.rotY,f.tiltZ||0),S.scale.set(f.sx,f.sy,f.sz),S.updateMatrix(),u.setMatrixAt(h,S.matrix)}return u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere(),{mesh:u,geo:d}},[o,e,r,t,c,p]);return j.useEffect(()=>()=>{g&&(g.mesh.dispose(),g.geo.dispose())},[g]),g?s.jsx("primitive",{object:g.mesh}):null}function xa({gltfScene:o,placements:e,albedoMap:r,normalMap:t}){const c=j.useMemo(()=>{if(!e||!e.length||!o)return null;const l=[];if(o.traverse(h=>{h.isMesh&&h.geometry&&l.push(h.geometry)}),!l.length)return null;const p=new Me({color:"#a8a497",map:r,normalMap:t,normalScale:new Be(1.35,1.35),vertexColors:!0,roughness:.9,metalness:0,fog:!0}),g=l.map(()=>[]);for(let h=0;h<e.length;h++){const f=e[h];g[(f.variant||0)%l.length].push(f)}const d=[],M=[p],u=new rt,S=[new q("#b4b0a2"),new q("#9e9b8f"),new q("#aca696"),new q("#919288")];for(let h=0;h<g.length;h++){const f=g[h];if(!f.length)continue;const v=new Xe(l[h],p,f.length);v.castShadow=!1,v.receiveShadow=!1,v.frustumCulled=!1,v.layers.enable(1);for(let i=0;i<f.length;i++){const n=f[i];u.position.set(n.x,n.y,n.z),u.rotation.set(n.rx||0,n.rotY||0,n.rz||0),u.scale.set(n.sx,n.sy,n.sz),u.updateMatrix(),v.setMatrixAt(i,u.matrix),v.setColorAt(i,S[(i+h)%S.length])}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),gt(v,3),d.push(v),M.push(v)}return{meshes:d,disposables:M}},[o,e,r,t]);return j.useEffect(()=>()=>{c&&c.disposables.forEach(l=>l.dispose())},[c]),c?s.jsx(s.Fragment,{children:c.meshes.map((l,p)=>s.jsx("primitive",{object:l},p))}):null}function ya({placements:o}){const e=j.useMemo(()=>{if(!o||!o.length)return null;const r=new Le(.028,.044,1,5);r.translate(0,.5,0);const t=new Me({color:"#ffffff",roughness:.56,metalness:0,fog:!0}),c=new Xe(r,t,o.length);c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.layers.enable(1);const l=new rt,p=[new q("#5c8646"),new q("#4d753c"),new q("#699450"),new q("#466c38")];for(let g=0;g<o.length;g++){const d=o[g];l.position.set(d.x,d.y,d.z),l.rotation.set(d.tiltX||0,d.rotY||0,d.tiltZ||0),l.scale.set(d.thick||1,d.h,d.thick||1),l.updateMatrix(),c.setMatrixAt(g,l.matrix),c.setColorAt(g,p[g%p.length])}return c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),gt(c,3),{mesh:c,geo:r,mat:t}},[o]);return j.useEffect(()=>()=>{e&&(e.mesh.dispose(),e.geo.dispose(),e.mat.dispose())},[e]),e?s.jsx("primitive",{object:e.mesh}):null}function wa({posts:o,spans:e,stoneMat:r}){const t=j.useMemo(()=>{if((!o||!o.length)&&(!e||!e.length))return null;const c=[],l=[],p=new rt;if(o.length){const g=new it(.18,.78,.18);g.translate(0,.39,0);const d=new Xe(g,r,o.length);d.castShadow=!1,d.receiveShadow=!1,d.frustumCulled=!1,d.layers.enable(1);for(let M=0;M<o.length;M++){const u=o[M];p.position.set(u.x,u.y,u.z),p.rotation.set(0,u.rotY,0),p.scale.set(1,1,1),p.updateMatrix(),d.setMatrixAt(M,p.matrix)}d.instanceMatrix.needsUpdate=!0,gt(d,2.5),c.push(d),l.push(g,d)}if(e.length){const g=new it(.14,.13,1),d=new it(.22,.16,1),M=new Xe(g,r,e.length),u=new Xe(d,r,e.length);M.castShadow=!1,M.receiveShadow=!1,M.frustumCulled=!1,M.layers.enable(1),u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.layers.enable(1);for(let S=0;S<e.length;S++){const h=e[S];p.position.set(h.x,h.y+.64,h.z),p.rotation.set(0,h.rotY,0),p.scale.set(1,1,h.len),p.updateMatrix(),M.setMatrixAt(S,p.matrix),p.position.set(h.x,h.y+.08,h.z),p.rotation.set(0,h.rotY,0),p.scale.set(1,1,h.len),p.updateMatrix(),u.setMatrixAt(S,p.matrix)}M.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,gt(M,2.5),gt(u,2.5),c.push(M,u),l.push(g,d,M,u)}return{meshes:c,disposables:l}},[o,e,r]);return j.useEffect(()=>()=>{t&&t.disposables.forEach(c=>c.dispose())},[t]),t?s.jsx(s.Fragment,{children:t.meshes.map((c,l)=>s.jsx("primitive",{object:c},l))}):null}function ba({boatMesh:o,count:e=4}){const r=j.useRef(null),t=o?o.minY:0,c=j.useMemo(()=>{const h=(n,x)=>{const y=le(n),P=Math.exp(-Math.pow((n-15)/6.2,2)),m=Math.exp(-Math.pow((n+14.5)/6.2,2)),w=Math.exp(-Math.pow((n+45)/13.5,4)),b=Math.max(P,m,w),F=n<-62?1.55:1.95,_=x*F*(1-b),G=y*(1-w)+-10.85*w;return new ye(G+_,0,n)},f=[];for(let n=66;n>=-112;n-=6)f.push(h(n,1));const v=le(-118);f.push(new ye(v+1.8,0,-116.5)),f.push(new ye(v+1.4,0,-119.8)),f.push(new ye(v+0,0,-121)),f.push(new ye(v-1.4,0,-119.8)),f.push(new ye(v-1.8,0,-116.5));for(let n=-112;n<=66;n+=6)f.push(h(n,-1));const i=le(71);return f.push(new ye(i-2.5,0,69.8)),f.push(new ye(i-2,0,73.4)),f.push(new ye(i+0,0,74.6)),f.push(new ye(i+2,0,73.4)),f.push(new ye(i+2.5,0,69.8)),new zo(f,!0,"centripetal",.5)},[]),l=j.useMemo(()=>[{phase:.08,scale:.92,swayPh:0},{phase:.33,scale:.89,swayPh:1.6},{phase:.58,scale:.91,swayPh:3.2},{phase:.83,scale:.9,swayPh:4.8}].slice(0,e),[e]),p=j.useRef(null);(!p.current||p.current.length!==l.length)&&(p.current=l.map(h=>h.phase%1));const g=j.useMemo(()=>{if(!o||!l.length)return null;const h=new Xe(o.geometry,o.material,l.length);return h.frustumCulled=!1,h.layers.enable(1),h},[o,l]),d=j.useMemo(()=>{if(!o||!l.length)return null;const h=new Le(.085,.075,.19,6),f=new oo(.11,.07,6),v=new Me({color:"#f5b058",emissive:"#ff9b3d",emissiveIntensity:1.55,roughness:.45,fog:!0}),i=new Me({color:"#43382c",roughness:.65,metalness:.22,fog:!0}),n=new Lo({map:Eo(),color:"#ffa948",transparent:!0,opacity:.64,blending:ao,depthWrite:!1,fog:!0});return{groups:l.map(()=>{const y=new bs,P=new Yo(h,v);P.layers.enable(1),P.raycast=()=>null;const m=new Yo(f,i);m.position.y=.125,m.layers.enable(1),m.raycast=()=>null;const w=new zs(n);return w.scale.set(1.32,1.32,1),w.layers.enable(1),w.raycast=()=>null,y.add(P,m,w),y}),disposables:[h,f,v,i,n]}},[o,l]);j.useEffect(()=>(r.current=g,()=>{g&&g.dispose()}),[g]),j.useEffect(()=>()=>{d&&d.disposables.forEach(h=>h.dispose())},[d]);const M=j.useMemo(()=>new rt,[]),u=j.useMemo(()=>l.map(()=>new ye),[l]),S=j.useMemo(()=>l.map(()=>new ye),[l]);return vt((h,f)=>{if(!r.current||!l.length)return;const v=Math.min(f,.05),i=h.clock.elapsedTime,n=.00215,x=p.current,y=l.length;for(let m=0;m<y;m++)c.getPointAt(x[m],u[m]),c.getTangentAt(x[m],S[m]);const P=m=>m>8.5&&m<21.5?1:m>-21&&m<-8?2:m>-57&&m<-33?3:0;for(let m=0;m<y;m++){const w=u[m].z,b=S[m].z;let F=1;if(P(w)===0){const G=w>=21.5&&w<25.5&&b<0||w<=8.5&&w>4.5&&b>0,T=w>=-8&&w<-4&&b<0||w<=-21&&w>-25&&b>0,W=w>=-33&&w<-28&&b<0||w<=-57&&w>-62&&b>0;for(let L=0;L<y;L++){if(m===L)continue;const U=P(u[L].z);if(G&&U===1||T&&U===2||W&&U===3){F=.04;break}}}x[m]=(x[m]+v*n*F)%1,c.getPointAt(x[m],u[m]),c.getTangentAt(x[m],S[m])}for(let m=0;m<y;m++)for(let w=m+1;w<y;w++){const b=u[m].z-u[w].z,F=u[m].x-u[w].x;if(Math.abs(b)<6.4&&Math.abs(F)<2.65){const _=(2.65-Math.abs(F))*.52*(F>=0?1:-1);u[m].x+=_,u[w].x-=_}}for(let m=0;m<y;m++){const w=l[m],b=u[m],F=S[m],_=Math.hypot(F.x,F.z)||1,G=F.x/_,T=F.z/_,W=Math.atan2(-F.z,F.x),L=-t*w.scale+.02+Math.sin(i*1.25+w.swayPh)*.018;M.position.set(b.x,L,b.z),M.rotation.set(Math.sin(i*.95+w.swayPh)*.012,W,Math.cos(i*.85+w.swayPh)*.015),M.scale.set(w.scale,w.scale,w.scale),M.updateMatrix(),r.current.setMatrixAt(m,M.matrix),Wt[m]&&(Wt[m].x=b.x,Wt[m].z=b.z,Wt[m].dirX=G,Wt[m].dirZ=T,Wt[m].active=!0),d&&d.groups[m]&&d.groups[m].position.set(b.x+G*1.92*w.scale,L+1.18*w.scale,b.z+T*1.92*w.scale)}r.current.instanceMatrix.needsUpdate=!0}),g?s.jsxs(s.Fragment,{children:[s.jsx("primitive",{object:g}),d&&d.groups.map((h,f)=>s.jsx("primitive",{object:h},f))]}):null}function Do({gltfScene:o,placements:e,sinkFrac:r=.08,baseCutFrac:t=.068,trunkRadiusFrac:c=.095,swayAmp:l=.09,cacheKey:p="hy-real-tree-v1",reflect:g=!1}){const d=j.useMemo(()=>{if(!o||!e||!e.length)return null;const M=no(o);if(!M)return null;const u=M.geometry;u.boundingBox||u.computeBoundingBox();const S=u.boundingBox,h=S?S.min.y:0,f=S?Math.max(.5,S.max.y-S.min.y):9,v=S?.5*(S.min.x+S.max.x):0,i=S?.5*(S.min.z+S.max.z):0,n=Ns(M.material,{boxMinY:h,boxHeight:f,trunkCenterXZ:[v,i],baseCutFrac:t,trunkRadius:f*c,swayAmp:l,cacheKey:p}),x=[new q("#ffffff"),new q("#f4f7f1"),new q("#eef3eb"),new q("#fafcf7"),new q("#f1f5ed")],y=new Xe(u,n,e.length);y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1,g&&y.layers.enable(1);const P=new rt;for(let m=0;m<e.length;m++){const w=e[m],b=w.sx||w.scale||1,F=w.sy||w.scale||1,_=w.sz||w.scale||1,T=(w.y!==void 0?w.y:$)-h*F-f*r*F;P.position.set(w.x,T,w.z),P.rotation.set(w.tiltX||0,w.rotY||0,w.tiltZ||0),P.scale.set(b,F,_),P.updateMatrix(),y.setMatrixAt(m,P.matrix),y.setColorAt(m,x[m%x.length])}return y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),gt(y,5),{im:y,mat:n}},[o,e,r,t,c,l,p,g]);return vt(M=>{d&&d.mat.userData.uTime&&(d.mat.userData.uTime.value=M.clock.elapsedTime)}),j.useEffect(()=>()=>{d&&(d.mat.dispose(),d.im.dispose())},[d]),d?s.jsx("primitive",{object:d.im}):null}function za({gltfScene:o,shrubPlacements:e}){const r=j.useMemo(()=>{if(!o||!e||!e.length)return null;let t=null;if(o.traverse(d=>{d.isMesh&&d.geometry&&d.name.startsWith("Shrub_A__")&&(t={geometry:d.geometry,material:d.material})}),!t)return null;const c=Uo(t.material,{crownMinY:.15,crownMaxY:1.5,isPine:!1,swayAmp:.03}),l=[new q("#dde8d6"),new q("#d2e0cb"),new q("#e4ecd9")],p=new Xe(t.geometry,c,e.length);p.castShadow=!1,p.receiveShadow=!1,p.frustumCulled=!1;const g=new rt;for(let d=0;d<e.length;d++){const M=e[d],u=M.scale||1;g.position.set(M.x,(M.y??$)-.05,M.z),g.rotation.set(0,M.rotY||0,0),g.scale.set((M.sx||u)*.92,(M.sy||u)*.85,(M.sz||u)*.92),g.updateMatrix(),p.setMatrixAt(d,g.matrix),p.setColorAt(d,l[d%l.length])}return p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),gt(p,2.5),{im:p,mat:c}},[o,e]);return vt(t=>{r&&r.mat.userData.uTime&&(r.mat.userData.uTime.value=t.clock.elapsedTime)}),j.useEffect(()=>()=>{r&&(r.mat.dispose(),r.im.dispose())},[r]),r?s.jsx("primitive",{object:r.im}):null}function Ma({gltfScene:o,placements:e}){const r=j.useMemo(()=>{if(!o||!e||!e.length)return null;const t=[];if(o.traverse(M=>{!M.isMesh||!M.geometry||t.push({name:M.name,geometry:M.geometry,material:M.material})}),!t.length)return null;const c=[new q("#a6ba9f"),new q("#98ae95"),new q("#b2c4a8")],l=[],p=[],g=[],d=new rt;for(const M of t){const u=/Needle|Canopy|Leaf/i.test(M.name);let S;u?(S=Uo(M.material,{crownMinY:2.2,crownMaxY:7.2,isPine:!0,swayAmp:.055}),p.push(S)):S=Et(M.material,{fogStart:54,fogEnd:295,waterDamp:.08,brightness:1.04,plasterLift:0,roofSheen:0,alphaTest:0,vertexColors:!1,cacheKey:"hy-ancient-pine-bark-v4"}),g.push(S);const h=new Xe(M.geometry,S,e.length);h.castShadow=!1,h.receiveShadow=!1,h.frustumCulled=!1,h.layers.enable(1);for(let f=0;f<e.length;f++){const v=e[f],i=v.sc||v.scale||1;d.position.set(v.x,v.y,v.z),d.rotation.set(0,v.rotY||0,0),d.scale.set(v.sx||i,v.sy||i*(v.syMul||1),v.sz||i),d.updateMatrix(),h.setMatrixAt(f,d.matrix),u&&h.setColorAt(f,c[f%c.length])}h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),gt(h,5),l.push(h),g.push(h)}return{meshes:l,swayMats:p,disposables:g}},[o,e]);return vt(t=>{if(!r)return;const c=t.clock.elapsedTime;for(let l=0;l<r.swayMats.length;l++)r.swayMats[l].userData.uTime.value=c}),j.useEffect(()=>()=>{r&&r.disposables.forEach(t=>t.dispose())},[r]),r?s.jsx(s.Fragment,{children:r.meshes.map((t,c)=>s.jsx("primitive",{object:t},c))}):null}function Oo(o=!1,e=!1){const r=Lt({plaster:"assets/textures/jiangnan/plaster_albedo.webp",roof:"assets/textures/jiangnan/roof_tiles_albedo.webp",timber:"assets/textures/jiangnan/timber_albedo.webp",bluestone:"assets/textures/jiangnan/bluestone_albedo.webp",lattice:"assets/textures/jiangnan/lattice_window.webp"});return j.useMemo(()=>(Object.values(r).forEach(t=>{t.wrapS=Pe,t.wrapT=Pe,t.anisotropy=4,t.colorSpace=fe,t.needsUpdate=!0}),{Mat_Plaster:ot({map:r.plaster,baseColor:e?"#d4cfc2":"#d8d4c8",uvScale:e?.34:1.5,wetnessStrength:.4,mossTint:"#4a5c44",aoStrength:.78,aoFloor:.56,isInstanced:o,worldTriplanar:e,side:Se}),Mat_RoofTile:ot({map:r.roof,baseColor:"#d8d5cc",uvScale:e?.64:1.9,wetnessStrength:.24,mossTint:"#4a5646",aoStrength:.72,aoFloor:.62,isInstanced:o,worldTriplanar:e,side:Se}),Mat_Timber:ot({map:r.timber,baseColor:"#c8ae94",uvScale:e?.35:1.6,wetnessStrength:.3,mossTint:"#465543",aoStrength:.72,aoFloor:.58,isInstanced:o,worldTriplanar:e,side:Se}),Mat_Bluestone:ot({map:r.bluestone,baseColor:e?"#9e9d95":"#c4c2b8",uvScale:e?.32:1.8,wetnessStrength:.4,mossTint:"#485c45",aoStrength:.76,aoFloor:.56,isInstanced:o,worldTriplanar:e,side:Se}),Mat_ClayJar:ot({map:r.timber,baseColor:"#d8b490",uvScale:1.2,wetnessStrength:.24,mossTint:"#4b5a44",aoStrength:.58,aoFloor:.72,isInstanced:o,side:Se}),Mat_Lattice:ot({map:r.lattice,baseColor:e?"#86705c":"#b8a088",uvScale:e?.55:1,wetnessStrength:.14,aoStrength:.82,aoFloor:.46,isInstanced:o,worldTriplanar:e,side:Se})}),[r,o,e])}function Sa({quality:o}){const e=be("assets/models/hy-house-waterfront.glb",Fe),r=be("assets/models/hy-house-corner-L.glb",Fe),t=be("assets/models/hy-house-courtyard.glb",Fe),c=be("assets/models/hy-library-tower.glb",Fe),l=be("assets/models/hy-corridor-pavilion.glb",Fe),p=be("assets/models/hy-paifang-pavilion.glb",Fe),g=be("assets/models/hy-wupeng-boat.glb",Fe),d=be("assets/models/hy-zz-rowhouse.glb",Fe),M=be("assets/models/hy-zz-skywell.glb",Fe),u=be("assets/models/hy-zz-gable.glb",Fe),S=be("assets/models/hy-zz-shop.glb",Fe),h=be("assets/models/hy-old-cottage.glb",Fe),f=be("assets/models/hy-old-twojin.glb",Fe),v=be("assets/models/hy-annex-cottage.glb",Fe),i=be("assets/models/hy-annex-leanto.glb",Fe),n=be("assets/models/hy-old-wall.glb",Fe),x=be("assets/models/suzhou-scenic-rocks.glb",Fe),y=be("assets/models/suzhou-camphor-trees.glb",Fe),P=be("assets/models/hy-camphor-tree.glb",Fe),m=be("assets/models/hy-willow-tree.glb",Fe),w=be("assets/models/suzhou-ancient-pine.glb",Fe),b=j.useMemo(()=>{const z=no(h.scene);return z?z.material:null},[h.scene]),F=Oo(!0,!1),_=j.useMemo(()=>new Me({color:"#d89a52",emissive:"#d89a52",emissiveIntensity:.52,roughness:.65,fog:!0}),[]),G=j.useMemo(()=>{const z=no(g.scene);if(!z)return null;z.geometry.boundingBox||z.geometry.computeBoundingBox();const Y=z.geometry.boundingBox?z.geometry.boundingBox.min.y:0;return{geometry:z.geometry,minY:Y,material:Et(z.material,{fogStart:66,fogEnd:295,waterDamp:.24,brightness:1.18,cacheKey:"hy-wupeng-boat-v4"})}},[g.scene]);j.useEffect(()=>()=>{G&&G.material.dispose()},[G]);const T=Lt({pine:"assets/textures/foliage/ink_pine.webp",bamboo:"assets/textures/foliage/ink_bamboo.webp",willow:"assets/textures/foliage/ink_willow.webp",woodland:"assets/textures/foliage/ink_woodland.webp",plinthMap:"assets/textures/jiangnan/bluestone_road_albedo.webp",plinthNorm:"assets/textures/jiangnan/bluestone_road_normal.webp"}),W=j.useMemo(()=>([T.plinthMap,T.plinthNorm].forEach(z=>{z.wrapS=Pe,z.wrapT=Pe,z.repeat.set(3,1),z.needsUpdate=!0}),T.plinthMap.colorSpace=fe,new Me({color:"#c2bcb0",map:T.plinthMap,normalMap:T.plinthNorm,normalScale:new Be(1.1,1.1),roughness:.84,metalness:0,fog:!0})),[T.plinthMap,T.plinthNorm]),L=j.useMemo(()=>([T.pine,T.bamboo,T.willow,T.woodland].forEach(z=>{z.colorSpace=fe,z.anisotropy=4,z.needsUpdate=!0}),{pine:Rt({map:T.pine,tint:"#455942",swayAmp:.11,fogStart:62,fogEnd:290}),bamboo:Rt({map:T.bamboo,tint:"#7aa264",swayAmp:.16,fogStart:58,fogEnd:280}),willow:Rt({map:T.willow,tint:"#4a5e44",swayAmp:.2,fogStart:58,fogEnd:280}),woodland:Rt({map:T.woodland,tint:"#3d4f40",swayAmp:.08,fogStart:54,fogEnd:280}),shrub:Rt({map:T.woodland,tint:"#44583f",swayAmp:.06,fogStart:54,fogEnd:270})}),[T]);vt(z=>{const Y=z.clock.elapsedTime;L.pine.uniforms.uTime.value=Y,L.bamboo.uniforms.uTime.value=Y,L.willow.uniforms.uTime.value=Y,L.woodland.uniforms.uTime.value=Y,L.shrub.uniforms.uTime.value=Y});const U=o==="low",E=j.useMemo(()=>{const z=fa(20261220),Y={waterfront:[],cornerL:[],courtyard:[],library:[],corridor:[],paifang:[],zzRowhouse:[],zzSkywell:[],zzGable:[],zzShop:[],oldCottage:[],oldTwoJin:[],annexCottage:[],annexLeanto:[],oldWalls:[],walls:[],pine:[],bamboo:[],willow:[],shrub:[],woodland:[],ancientPines:[],mooredBoats:[],eaveLanterns:[],windowGlows:[],scenicRocks:[],bambooStalks:[],railingPosts:[],railingSpans:[],props:{bollards:[],benches:[],jars:[],lanterns:[],wells:[],rockeries:[],wallPiers:[],flowerbeds:[],teaSets:[],canopies:[],planters:[],crates:[]}},O={"-1_1":[],"1_1":[],"-1_2":[],"1_2":[]},ae={waterfront:{hx:5.47,hz:4.44},cornerL:{hx:4.08,hz:4.36},courtyard:{hx:6.29,hz:6.8},library:{hx:4.12,hz:3.66},corridor:{hx:7.4,hz:3.53},paifang:{hx:6.5,hz:2.83},zzRowhouse:{hx:7.94,hz:3.27},zzSkywell:{hx:6.64,hz:7.75},zzGable:{hx:2.62,hz:6.89},zzShop:{hx:5.43,hz:2.84},oldCottage:{hx:4.6,hz:3.47},oldTwoJin:{hx:3.04,hz:6.42}},ue={waterfront:5.5,cornerL:4.6,courtyard:6,library:4.8,corridor:7.3,paifang:5.6,zzRowhouse:8,zzSkywell:6.8,zzGable:2.6,zzShop:5.6,oldCottage:4.55,oldTwoJin:3.25},We=(a,k)=>k>0&&(a>43.2||Math.abs(a-26.5)<4.4)||k<0&&(Math.abs(a-43.5)<4.4||Math.abs(a-1.5)<5)||Math.abs(a-15)<3.4||Math.abs(a+14.5)<3.6||a<-128,Re={"-1":[15,-14.5,-52,-90],1:[15,-14.5,-52,-90]},Ae=(a,k,R=0)=>{const C=Re[String(k)]||[];for(let A=0;A<C.length;A++)if(Math.abs(a-C[A])<.8+Math.min(.45,R*.06))return!0;return!1},ze=[],Ne=[],re=(a,k,R,C,A)=>{const B=Math.cos(R),I=Math.sin(R);return{x:a,z:k,ux:B,uz:-I,vx:I,vz:B,hx:C,hz:A}},De=(a,k,R=.25)=>{const C=k.x-a.x,A=k.z-a.z,B=a.hx+R*.5,I=a.hz+R*.5,V=k.hx+R*.5,N=k.hz+R*.5,X=[[a.ux,a.uz],[a.vx,a.vz],[k.ux,k.uz],[k.vx,k.vz]];for(let K=0;K<4;K++){const Q=X[K][0],J=X[K][1],ee=Math.abs(C*Q+A*J),te=B*Math.abs(a.ux*Q+a.uz*J)+I*Math.abs(a.vx*Q+a.vz*J),se=V*Math.abs(k.ux*Q+k.uz*J)+N*Math.abs(k.vx*Q+k.vz*J);if(ee>te+se)return!1}return!0},et=(a,k,R=1.4,C=50)=>{for(const A of[-1,1])for(const B of[-1,1]){const I=a.x+A*a.hx*a.ux+B*a.hz*a.vx,V=a.z+A*a.hx*a.uz+B*a.hz*a.vz,N=le(V),X=Ce(V),K=(I-N)*k-X;if(K<R||K>C||V<-126||V>64||Mt(I,V,1.1))return!1}return!0},oe=(a,k=.25)=>{for(let R=0;R<ze.length;R++)if(De(a,ze[R],k))return!1;return!0},qe=(a,k,R,C,A,B=0)=>{const I=ie(a,k,R);ze.push(re(I.x,I.z,I.rotY+B,C,A))},yt=ie(48,1,4.15);ze.push(re(yt.x,yt.z,-.22,4.85,3.05));const H=ie(54.2,1,4.2);ze.push(re(H.x,H.z,-.18,5.2,3.6)),qe(43.5,-1,2.55,3.7,3.5),qe(26.5,1,2.45,4.1,3.3),qe(1.5,-1,2.15,4.9,2.5),qe(15,-1,2,2.5,2.4),qe(15,1,2,2.5,2.4),qe(-14.5,-1,2.2,3,2.4),qe(-14.5,1,2.2,3,2.4);for(const a of Ye){const k=le(a.z),R=Ce(a.z),C=18,A=a.length/C;for(let B=0;B<C;B++){const I=B*A,V=(B+1)*A,N=.5*(I+V),X=k+a.side*(R+N),K=Qe(a,I),Q=Qe(a,V),J=Qe(a,N),ee=St(a,N);if(ee<.15)continue;const te=a.side*A,se=Q-K,me=-Math.atan2(se,te);ze.push(re(X,J,me,Math.hypot(te,se)*.55+.75,ee+1.35))}}for(const a of st){const R=(a.endD-a.startD)/14;for(let C=0;C<14;C++){const A=a.startD+C*R,B=a.startD+(C+1)*R,I=.5*(A+B),V=ho(a,A),N=ho(a,B),X=ho(a,I);if(X.hw<.15)continue;const K=N.x-V.x,Q=N.z-V.z,J=-Math.atan2(Q,K);ze.push(re(X.x,X.z,J,Math.hypot(K,Q)*.56+.75,X.hw+1.4))}}qe(-6.8,-1,4.4,4.4,4.4),qe(-26.2,1,4.4,4.4,4.4),qe(-52.5,-1,4.2,4,4.2);const Z=(a,k,R,C,A=1,B=0,I=!1,V=null,N=1,X=1,K=1,Q=1)=>{const J=ie(k,R,C),ee=J.rotY+B,te=A*K,se=A*Q,me={x:J.x,y:V!==null?V:$,z:J.z,rotY:ee,sx:te,sy:A*N,sz:se,side:R,tier:X,seed:z()};Y[a].push(me);const Ze=ae[a]||{hx:4.8,hz:4.8};ze.push(re(J.x,J.z,ee,Ze.hx*te,Ze.hz*se)),a==="zzSkywell"&&Ne.push({x:J.x,z:J.z,rotY:ee,side:R,scale:A});const Je=`${R}_${X}`;O[Je]&&O[Je].push({z:k,halfSpan:(ue[a]||5)*te,offsetOut:C,y:$,bucket:a})},we=[{side:-1,z:53.4,type:"oldCottage",sc:.94},{side:-1,z:33.4,type:"waterfront",sc:.88},{side:-1,z:23,type:"zzShop",sc:.84},{side:-1,z:8.4,type:"waterfront",sc:.82},{side:-1,z:-6.8,type:"oldCottage",sc:.9},{side:-1,z:-26.2,type:"zzRowhouse",sc:.88},{side:-1,z:-39.8,type:"zzShop",sc:.9},{side:-1,z:-52.5,type:"zzRowhouse",sc:.88},{side:-1,z:-64.8,type:"waterfront",sc:.86},{side:-1,z:-77.8,type:"zzRowhouse",sc:.9},{side:-1,z:-90.5,type:"oldCottage",sc:.94},{side:-1,z:-102.8,type:"zzRowhouse",sc:.9},{side:-1,z:-115.8,type:"zzShop",sc:.9},{side:1,z:36.8,type:"zzShop",sc:.9},{side:1,z:6,type:"zzShop",sc:.88},{side:1,z:-5.4,type:"waterfront",sc:.86},{side:1,z:-26.2,type:"zzRowhouse",sc:.88},{side:1,z:-39.8,type:"oldCottage",sc:.94},{side:1,z:-52.5,type:"zzRowhouse",sc:.88},{side:1,z:-64.8,type:"waterfront",sc:.86},{side:1,z:-77.8,type:"zzShop",sc:.9},{side:1,z:-90.5,type:"zzRowhouse",sc:.9},{side:1,z:-103,type:"oldCottage",sc:.94},{side:1,z:-115.8,type:"zzRowhouse",sc:.9}];for(const a of we){if(We(a.z,a.side))continue;const k=ae[a.type];let R=!1;for(const C of[1,.92,.86]){const A=a.sc*C,B=a.type==="waterfront"?3.55*A:1.55+k.hz*A;for(const I of[0,-.8,.8,-1.6,1.6]){const V=a.z+I,N=ie(V,a.side,B),X=re(N.x,N.z,N.rotY,k.hx*A,k.hz*A);if(oe(X,.06)){Z(a.type,V,a.side,B,A,(z()-.5)*.02,!1,a.type==="waterfront"?.02:$,a.type==="oldCottage"?.96+z()*.06:a.type==="zzShop"?.82+z()*.14:a.type==="waterfront"?.88+z()*.12:.92+z()*.14,1),R=!0;break}}if(R)break}}const pe=({z:a,side:k,offsetOut:R,bucket:C,scale:A,syMul:B,orientMode:I=0,tier:V=2,gap:N=.04,respectAlleys:X=!0,sxMul:K=1,szMul:Q=1,wavefrontMinD:J=null})=>{const ee=ae[C];if(!ee)return!1;const te=A*K,se=A*Q,me=I===1?Math.PI*.5:I===2?-Math.PI*.5:I===3?Math.PI:0,Ze=(z()-.5)*.014,Je=I===1||I===2?ee.hz*se:ee.hx*te;if(X){const ge=Re[String(k)]||[];for(let Ve=0;Ve<ge.length;Ve++)if(Math.abs(a-ge[Ve])<Je+.9)return!1}const ke=U?33:52,He=ge=>{const Ve=ie(a,k,ge),he=Ve.rotY+me+Ze,de=re(Ve.x,Ve.z,he,ee.hx*te,ee.hz*se);return!et(de,k,1.35,ke)||!oe(de,N)?null:{d:ge,rotOff:he-Ve.rotY}};let ne=He(R);if(J!==null){const ge=I===1||I===2?ee.hx*te:ee.hz*se,Ve=Math.max(1.5+ge,J+ge);if(ne)for(let he=R-.55;he>=Ve;he-=.55){const de=He(he);if(!de)break;ne=de}else for(let he=R+.65;he<=R+5.5;he+=.65){const de=He(he);if(de){ne=de;break}}}return ne?(Z(C,a,k,ne.d,A,ne.rotOff,!1,$,B,V,K,Q),!0):!1},ve=[{z:25.5,side:-1,off:16.5,sc:.88,sy:.96},{z:-6.5,side:1,off:16.5,sc:.88,sy:.98},{z:-68,side:-1,off:16.8,sc:.86,sy:.94}];for(const a of ve)U&&a.z<-35||pe({z:a.z,side:a.side,offsetOut:a.off,bucket:"library",scale:a.sc,syMul:a.sy,orientMode:0,tier:2,gap:.55,respectAlleys:!1});const lt=[{side:1,z:48.2,d:14.5,bucket:"zzRowhouse",sc:.88,minD:10.6},{side:-1,z:43.5,d:11.2,bucket:"oldCottage",sc:.94,minD:7.4},{side:1,z:26.5,d:11.4,bucket:"zzShop",sc:.9,minD:7.2},{side:-1,z:1.5,d:11.2,bucket:"zzRowhouse",sc:.9,minD:6.4},{side:1,z:15,d:11.5,bucket:"oldCottage",sc:.94,minD:6.8},{side:-1,z:15,d:11.5,bucket:"zzShop",sc:.9,minD:6.8},{side:1,z:-14.5,d:11.8,bucket:"oldCottage",sc:.94,minD:7.2},{side:-1,z:-14.5,d:11.8,bucket:"zzShop",sc:.9,minD:7.2}];for(const a of lt)pe({z:a.z,side:a.side,offsetOut:a.d,bucket:a.bucket,scale:a.sc,syMul:a.bucket==="oldCottage"?.96:.86,orientMode:0,tier:2,gap:.08,respectAlleys:!1,wavefrontMinD:a.minD});const ce=["oldTwoJin","zzGable","zzSkywell","paired_cottage_row","oldTwoJin","zzGable","courtyard","paired_shop_cottage","oldTwoJin","zzGable","paired_cottage_corner","zzSkywell"],Ue=(a,k,R,C,A,B,I,V=!1,N=9.4)=>{let X=A,K=I,Q=0,J=2+Math.floor(z()*3);const ee=Re[String(a)]||[];for(;X>B;){let te=!1;for(let ne=0;ne<ee.length;ne++){const ge=ee[ne];if(X<=ge+.95&&X>=ge-.95){X=ge-1,Q=0,te=!0;break}}if(te)continue;let se=B;for(let ne=0;ne<ee.length;ne++){const ge=ee[ne];ge+.92<X&&ge+.92>se&&(se=ge+.92)}const me=X-se;if(me<4.4){X=se-1.85,Q=0;continue}const Ze=Q>=J,Je=Ze?.65+z()*.3:.04;let ke;if(V){ke=me>=14.5?["zzRowhouse","zzShop","oldCottage","cornerL"]:me>=9.6?["zzShop","oldCottage","cornerL"]:["oldCottage","cornerL","zzGable","oldTwoJin"];const ne=K%ke.length;ke=[...ke.slice(ne),...ke.slice(0,ne)]}else{const ne=ce[K%ce.length];ke=me<7.2?["oldTwoJin","zzGable"]:me<10.6?["oldCottage_single","paired_cottage_corner","oldTwoJin","zzGable","cornerL_single"]:[ne,"oldTwoJin","zzGable","paired_cottage_corner","zzShop_single","oldCottage_single"]}K++;let He=0;for(let ne=0;ne<ke.length&&He===0;ne++){const ge=ke[ne],Ve=(z()-.5)*.8;if(ge==="paired_cottage_row"||ge==="paired_shop_cottage"||ge==="paired_cottage_corner"){const he=ge==="paired_shop_cottage"?"zzShop":"oldCottage",de=ge==="paired_cottage_row"?"zzRowhouse":ge==="paired_cottage_corner"?"cornerL":"oldCottage",xe=he==="oldCottage"?.9+z()*.08:.86+z()*.08,$e=de==="zzRowhouse"?.86+z()*.08:.88+z()*.08,Ie=ae[he],nt=ae[de],dt=Math.max(Ie.hx*xe,nt.hx*$e)*2;if(dt>me+.15)continue;const Pt=X-dt*.5,Xt=k+Ie.hz*xe+Ve,po=Xt+Ie.hz*xe+.65+nt.hz*$e;if(po+nt.hz*$e>R+2)continue;const is=pe({z:Pt,side:a,offsetOut:Xt,bucket:he,scale:xe,syMul:he==="oldCottage"?.95+z()*.08:.8+z()*.12,orientMode:0,tier:C,gap:.06,respectAlleys:!1,wavefrontMinD:N}),ls=pe({z:Pt+(z()-.5)*.7,side:a,offsetOut:po,bucket:de,scale:$e,syMul:de==="oldCottage"||de==="cornerL"?.96+z()*.08:.98+z()*.14,orientMode:0,tier:C,gap:.06,respectAlleys:!1,wavefrontMinD:N});(is||ls)&&(He=dt+Je)}else{const he=ge==="oldCottage_single"?"oldCottage":ge==="zzShop_single"?"zzShop":ge==="cornerL_single"?"cornerL":ge,de=ae[he],xe=he==="zzSkywell"||he==="courtyard"?.88+z()*.08:he==="oldTwoJin"||he==="zzGable"?.9+z()*.1:.86+z()*.1;let $e=1;const Ie=de.hx*xe*2;(he==="zzRowhouse"||he==="zzShop"||he==="zzGable")&&me-Ie>.2&&me-Ie<Ie*.14&&($e=Math.min(1.13,me/Ie));const nt=Ie*$e;if(nt>me+.15)continue;const dt=X-nt*.5,Pt=k+de.hz*xe+Ve;if(Pt+de.hz*xe>R+2.2)continue;const Xt=he==="oldCottage"||he==="oldTwoJin"||he==="cornerL"?.94+z()*.1:he==="zzSkywell"||he==="courtyard"?.9+z()*.12:.8+z()*.24;pe({z:dt,side:a,offsetOut:Pt,bucket:he,scale:xe,syMul:Xt,orientMode:0,tier:C,gap:.06,respectAlleys:!1,sxMul:$e,szMul:1,wavefrontMinD:N})&&(He=nt+Je)}}He>0?(X-=He,Ze?(Q=0,J=2+Math.floor(z()*3)):Q++):X-=2.2}},ct=U?-86:-122;for(const a of[-1,1])Ue(a,10.6,26.5,2,a>0?58:56,ct,a>0?0:4,!1,9.2),U||(Ue(a,26.8,42.5,3,61,ct,a>0?5:1,!1,12),Ue(a,42,51.5,3,61,ct,a>0?2:0,!0,24));if(!U){const a=["zzGable","oldTwoJin","oldCottage","cornerL","zzShop"];for(const k of[-1,1])for(let R=56;R>=ct;R-=2.5)for(let C=10.5;C<=47;C+=3.2){const B=(Math.floor((R+300)/7+C)%a.length+a.length)%a.length;let I=!1;for(let V=0;V<a.length&&!I;V++){const N=a[(B+V)%a.length],X=N==="oldCottage"||N==="oldTwoJin"?.86+z()*.08:.84+z()*.08,K=N==="oldCottage"||N==="oldTwoJin"?.94+z()*.08:.82+z()*.16,Q=N==="cornerL"||N==="oldCottage"?[0,3,1,2]:[0,3];for(let J=0;J<Q.length&&!I;J++)I=pe({z:R,side:k,offsetOut:C,bucket:N,scale:X,syMul:K,orientMode:Q[J],tier:C<22?2:3,gap:.08,respectAlleys:!0,wavefrontMinD:C<18?9.2:12})}}}(()=>{const k=U?31:49,R=U?-84:-119,C=56,A=k-4+1,B=C-R+1,I=(N,X,K,Q=.24)=>{const J=N-K.x,ee=X-K.z,te=Math.abs(J*K.ux+ee*K.uz),se=Math.abs(J*K.vx+ee*K.vz);return te<=K.hx+Q&&se<=K.hz+Q};let V=0;for(const N of[-1,1]){const X=Re[String(N)]||[],K=new Uint8Array(A*B);for(let Q=0;Q<B;Q++){const J=R+Q;let ee=!1;for(let se=0;se<X.length;se++)if(Math.abs(J-X[se])<1.05){ee=!0;break}const te=Math.abs(J-15)<7||Math.abs(J+14.5)<7;for(let se=0;se<A;se++){const me=4+se,Ze=Q*A+se;if(ee||te&&me<9.5){K[Ze]=1;continue}if(N>0&&J>42&&me<11){K[Ze]=1;continue}if(N<0&&J>38&&J<49&&me<8){K[Ze]=1;continue}const Je=ie(J,N,me);for(let ke=0;ke<ze.length;ke++)if(I(Je.x,Je.z,ze[ke],.28)){K[Ze]=1;break}}}for(let Q=0;Q<B;Q++)for(let J=0;J<A;J++){if(K[Q*A+J])continue;let ee=0;for(;ee<8&&Q+ee<B&&!K[(Q+ee)*A+J];)ee++;if(ee<3)continue;let te=1;for(;te<8&&J+te<A;){let de=!0;for(let xe=0;xe<ee;xe++)if(K[(Q+xe)*A+(J+te)]){de=!1;break}if(!de)break;te++}let se=0;for(;se<8&&J+se<A&&!K[Q*A+(J+se)];)se++;let me=1;for(;me<8&&Q+me<B;){let de=!0;for(let xe=0;xe<se;xe++)if(K[(Q+me)*A+(J+xe)]){de=!1;break}if(!de)break;me++}if(me*se>ee*te&&me>=3&&se>=3&&(ee=me,te=se),ee<3||te<3)continue;for(let de=0;de<ee;de++)for(let xe=0;xe<te;xe++)K[(Q+de)*A+(J+xe)]=1;const Ze=R+Q+(ee-1)*.5,Je=4+J+(te-1)*.5,ke=ee,He=te,ne=ie(Ze,N,Je),ge=re(ne.x,ne.z,ne.rotY,ke*.48,He*.48);if(!oe(ge,.04))continue;ze.push(ge),V++;const Ve=Je<8.8;if(Ve&&ke>=3.2&&He>=3.2||ke>=4&&He>=4&&V%10<4){const xe=ie(Ze,N,Je-He*.42);Y.walls.push({x:xe.x,y:$,z:xe.z,rotY:xe.rotY,len:ke*.86,height:2.25});const $e=ie(Ze+ke*.42,N,Je);Y.walls.push({x:$e.x,y:$,z:$e.z,rotY:$e.rotY+Math.PI*.5,len:He*.82,height:2.25});const Ie=Math.min(.84,Math.max(.52,Math.min(ke,He)*.135));Y.woodland.push({x:ne.x,y:$-.18,z:ne.z,rotY:z()*Math.PI*2,sx:Ie,sy:Ie*1.06,sz:Ie,seed:z()}),V%2===0?Y.props.wells.push({x:ne.x+N*.65,y:$,z:ne.z+.55,rotY:z()*Math.PI,scale:.84}):Y.scenicRocks.push({x:ne.x-N*.55,y:$-.04,z:ne.z-.45,rotY:z()*Math.PI*2,rx:0,rz:0,sx:.76,sy:.8,sz:.76,variant:V%3})}else if(!Ve){const de=Math.max(ke,He),xe=Math.min(ke,He),$e=He>ke*1.15;if(de>=5.2&&xe>=3.8){const Ie=Math.max(.74,Math.min(1.16,de*.96/7.02)),nt=Math.max(.74,Math.min(1.18,xe*.96/5.05)),dt=.88+z()*.14;Y.annexCottage.push({x:ne.x,y:$,z:ne.z,rotY:ne.rotY+($e?Math.PI*.5:z()>.5?0:Math.PI),sx:Ie,sy:dt,sz:nt,side:N,tier:3,seed:z()})}else{const Ie=Math.max(.84,Math.min(1.38,xe*.95/2.7)),nt=Math.max(.82,Math.min(1.38,de*.95/3.48)),dt=.92+z()*.14,Pt=$e?z()>.5?0:Math.PI:z()>.5?Math.PI*.5:-Math.PI*.5;Y.annexLeanto.push({x:ne.x,y:$,z:ne.z,rotY:ne.rotY+Pt,sx:Ie,sy:dt,sz:nt,side:N,tier:3,seed:z()})}}}}})();for(let a=0;a<Ne.length;a++){const k=Ne[a];Y.props.rockeries.push({x:k.x,y:$+4.35*k.scale,z:k.z,rotY:k.rotY+a*.9,scale:k.scale*(.95+z()*.16)})}const wt=[],Oe=(a,k,R,C=5.5)=>{const A=re(a,k,0,R,R);if(!oe(A,.3))return!1;for(let B=0;B<wt.length;B++){const I=wt[B];if(Math.hypot(a-I.x,k-I.z)<R+I.r+C)return!1}return!0};let Yt=0,ut=0,Ct=0;const Zo=U?10:18,Po=U?16:36,Vo=U?8:22;for(const a of[-1,1])for(let k=50;k>=-98;k-=3.2)if(!(Math.abs(k-15)<3||Math.abs(k+14.5)<3.2))for(let R=3.8;R<=(U?26:44);R+=2.8){if(a>0&&k>42.5&&R<10.5||a<0&&k>39&&k<48&&R<7.5)continue;const C=ie(k+(z()-.5)*.7,a,R+(z()-.5)*.7);if(Yt<Zo&&Oe(C.x,C.z,1.25,5.2)){if(Y.props.wells.push({x:C.x,y:$,z:C.z,rotY:z()*Math.PI,scale:.9}),oe(re(C.x+1.05,C.z+.5,0,.45,.45),.12)&&Y.props.jars.push({x:C.x+1.05,y:$,z:C.z+.5,scale:.88}),ut<Po&&oe(re(C.x-a*1.1,C.z-.75,0,.75,.75),.12)){const A=.72+z()*.22;Y.bamboo.push({x:C.x-a*1.1,y:$-.04,z:C.z-.75,rotY:z()*Math.PI*2,sx:A,sy:A*1.08,sz:A,seed:z()}),ut++}wt.push({x:C.x,z:C.z,r:1.4}),Yt++}else if(Ct<Vo&&R>=5.2&&Oe(C.x,C.z,1.75,5.8)){const A=.46+z()*.2;Y.woodland.push({x:C.x,y:$-.16,z:C.z,rotY:z()*Math.PI*2,sx:A,sy:A*(1.02+z()*.12),sz:A,seed:z()}),wt.push({x:C.x,z:C.z,r:1.8}),Ct++}else if(ut<Po&&Oe(C.x,C.z,1.05,4.2)){const A=.68+z()*.24;Y.bamboo.push({x:C.x,y:$-.04,z:C.z,rotY:z()*Math.PI*2,sx:A,sy:A*(1+z()*.16),sz:A,seed:z()}),z()>.5&&oe(re(C.x+a*.95,C.z+.65,C.rotY,.85,.32),.12)&&Y.props.benches.push({x:C.x+a*.95,y:$,z:C.z+.65,rotY:C.rotY,scale:.88}),wt.push({x:C.x,z:C.z,r:1.15}),ut++}}for(const a of[-1,1]){const k=Re[String(a)];for(let R=0;R<k.length;R++){const C=k[R];if(!We(C,a)){const A=ie(C,a,2);Y.props.lanterns.push({x:A.x,y:$,z:A.z,rotY:A.rotY,scale:.94});const B=ie(C+1.15,a,2.8);Y.props.jars.push({x:B.x,y:$,z:B.z,scale:.95})}}}const Bt=(a,k,R,C,A,B=!0,I=!1)=>{if(C<1.35)return!1;const V=re(a,k,R,C*.46,.24);return I&&!oe(V,.08)?!1:(Y.walls.push({x:a,y:$,z:k,rotY:R,len:C,height:A}),!0)};for(const a of[-1,1]){for(const k of[1]){const R=O[`${a}_${k}`];R.sort((C,A)=>A.z-C.z);for(let C=0;C<R.length-1;C++){const A=R[C],B=R[C+1],I=A.z-A.halfSpan,V=B.z+B.halfSpan,N=I-V;if(N>1.8&&N<18){const X=.5*(I+V);if(k===1&&We(X,a))continue;const K=k===1?Math.max(3.8,Math.min(4.8,.5*(A.offsetOut+B.offsetOut))):Math.max(9.8,Math.min(18.5,.5*(A.offsetOut+B.offsetOut))),Q=2.28+z()*.28;if(N>6.4&&!Ae(X,a,.2)){const J=(N-2.35)*.5,ee=ie(I-J*.5,a,K),te=ie(V+J*.5,a,K);Bt(ee.x,ee.z,ee.rotY,J,Q,!0,!0),Bt(te.x,te.z,te.rotY,J,Q,!0,!0);const se=ie(X+1.35,a,K-.58),me=ie(X-1.35,a,K-.58);Y.props.planters.push({x:se.x,y:$,z:se.z,scale:.95}),Y.props.planters.push({x:me.x,y:$,z:me.z,scale:.95})}else if(!Ae(X,a,.15)){const J=N>4.2?N-1.4:N-.15,ee=ie(X,a,K);Bt(ee.x,ee.z,ee.rotY,J,Q,!0,!0)}}}}for(let k=44;k>=-54;k-=6.8)if(!(We(k,a)||Ae(k,a,.6)))for(const[R,C]of[[8.2,4.2],[14.8,4.4]]){const A=ie(k+(z()-.5)*1.4,a,R);Bt(A.x,A.z,A.rotY+Math.PI*.5,C,2.25+z()*.22,!0,!0)&&z()>.35&&Y.props.jars.push({x:A.x+(z()-.5)*.8,y:$,z:A.z+.58,scale:.92})}}const Xo=[{z:48.8,side:1,off:10.6,len:8.8,height:2.55},{z:20.3,side:1,off:4.4,len:3.4,height:2.25},{z:19.8,side:-1,off:4.4,len:3.2,height:2.25},{z:10.6,side:-1,off:8.6,len:4.8,height:2.3},{z:-.8,side:1,off:8.4,len:5.2,height:2.3},{z:-20.8,side:1,off:8.6,len:5,height:2.3},{z:-20.8,side:-1,off:8.6,len:5,height:2.3}];for(const a of Xo){const k=ie(a.z,a.side,a.off);Bt(k.x,k.z,k.rotY,a.len,a.height,!0,!1)}const Jo=[{z:35.8,side:-1},{z:33.2,side:-1},{z:8.8,side:-1},{z:4.2,side:-1},{z:28.8,side:1},{z:24.2,side:1},{z:-4.2,side:1},{z:-7.6,side:1}];for(const a of Jo){const k=ie(a.z,a.side,.34);Y.props.bollards.push({x:k.x,y:1.02,z:k.z,rotY:z()*Math.PI,scale:.94})}for(const a of[-1,1]){for(let k=20;k>=-70;k-=16){if(We(k,a)||a===-1&&Math.abs(k-6.8)<9)continue;const R=ie(k+(z()-.5)*2,a,2.85);Mt(R.x,R.z,1.4)||Y.props.benches.push({x:R.x,y:$,z:R.z,rotY:R.rotY,scale:.96})}for(let k=24;k>=-72;k-=14.5){if(We(k,a))continue;const R=ie(k+1.2,a,2.75);z()>.35&&Y.props.lanterns.push({x:R.x,y:$,z:R.z,rotY:R.rotY,scale:.92});const C=ie(k-2.6,a,3.25+z()*.4);z()>.35&&!Mt(C.x,C.z,1.2)&&Y.props.jars.push({x:C.x,y:$,z:C.z,scale:.88+z()*.22})}}for(const a of Ye){const k=le(a.z),R=Ce(a.z),C=9.2,A=Qe(a,C),B=Qe(a,C+1.5)-Qe(a,C-1.5),I=a.side*3;Y.mooredBoats.push({x:k+a.side*(R+C),z:A,rotY:-Math.atan2(B,I),scale:.72});for(const V of[-1,1]){const N=a.z+V*(a.halfW+1.55);Y.props.lanterns.push({x:k+a.side*(R+2.95),y:$,z:N,rotY:a.side>0?-Math.PI*.5:Math.PI*.5,scale:.96})}}let Ot=0;const To=U?16:34;for(const a of[-1,1])for(let k=48;k>=-54&&Ot<To;k-=4.6)if(!Ae(k,a,.5))for(let R=5.4;R<=19.6&&Ot<To;R+=3.8){const C=ie(k+(z()-.5)*.9,a,R+(z()-.5)*.8);if(!Oe(C.x,C.z,1.9,3.2))continue;const A=Ot%4,B=C.rotY+(z()>.5?0:Math.PI*.5);A===0&&R>=6.4?(Y.props.canopies.push({x:C.x,y:$,z:C.z,rotY:B,scale:.96+z()*.14}),Y.props.teaSets.push({x:C.x,y:$,z:C.z,rotY:B+.2,scale:.96}),Y.props.planters.push({x:C.x+1.45,y:$,z:C.z+1.05,scale:.92}),Y.props.lanterns.push({x:C.x-1.55,y:$,z:C.z-.95,rotY:B,scale:.86})):A===1?(Y.props.flowerbeds.push({x:C.x,y:$,z:C.z,rotY:B,scale:.95+z()*.18}),Y.shrub.push({x:C.x,y:$+.28,z:C.z,rotY:z()*Math.PI*2,sx:.58,sy:.52,sz:.58,seed:z()}),Y.props.planters.push({x:C.x+1.45,y:$,z:C.z,scale:.88})):A===2?(Y.props.teaSets.push({x:C.x,y:$,z:C.z,rotY:z()*Math.PI,scale:.94}),Y.props.jars.push({x:C.x+1.35,y:$,z:C.z-.85,scale:.92}),Y.props.jars.push({x:C.x+1.72,y:$,z:C.z-.42,scale:.78}),Y.props.crates.push({x:C.x-1.35,y:$,z:C.z+.85,rotY:B,scale:.95})):(Y.props.benches.push({x:C.x,y:$,z:C.z,rotY:B,scale:.96}),Y.props.crates.push({x:C.x+1.25,y:$,z:C.z+.35,rotY:B+.12,scale:.94}),Y.props.jars.push({x:C.x-1.25,y:$,z:C.z+.25,scale:.95}),Y.props.planters.push({x:C.x-1.55,y:$,z:C.z-.45,scale:.92})),wt.push({x:C.x,z:C.z,r:2}),Ot++}const At=(a,k,R=2.4)=>oe(re(a,k,0,R,R),.18),$o=[{z:48.2,side:-1,lean:.14,sc:.86},{z:34.2,side:1,lean:.12,sc:.82},{z:20.2,side:-1,lean:.13,sc:.88},{z:20.6,side:1,lean:.13,sc:.84},{z:-8.5,side:1,lean:.12,sc:.82},{z:-20,side:-1,lean:.14,sc:.9},{z:-26.2,side:-1,lean:.12,sc:.84},{z:-31.5,side:1,lean:.14,sc:.92},{z:-43.5,side:-1,lean:.12,sc:.88},{z:-55.5,side:1,lean:.13,sc:.92},{z:-65.5,side:1,lean:.11,sc:.84},{z:-82.5,side:-1,lean:.12,sc:.86},{z:63.2,side:-1,lean:.13,sc:.96,off:2.2},{z:67.5,side:-1,lean:.15,sc:.82,off:3.4},{z:75.2,side:-1,lean:.14,sc:1.02,off:1.9},{z:64.4,side:1,lean:.13,sc:.94,off:2.4},{z:70.2,side:1,lean:.15,sc:.84,off:3.6},{z:77.6,side:1,lean:.13,sc:1.04,off:2}];for(const a of $o){const k=ie(a.z,a.side,a.off!==void 0?a.off:.72),R=k.x-a.side*.12;At(R+a.side*.55,k.z,1.15)&&Y.willow.push({x:R,y:Ee(R,k.z),z:k.z,rotY:z()*Math.PI*2,tiltZ:a.side*a.lean,tiltX:(z()-.5)*.05,sx:a.sc*(.94+z()*.14),sy:a.sc*(.9+z()*.16),sz:a.sc*(.94+z()*.14),seed:z()})}const Dt=(a,k,R,C=4,A=1)=>{const B=ie(a,k,R);for(let I=0;I<C;I++){const V=I/C*Math.PI*2+z()*.9,N=I===0?0:.72+z()*.85,X=(I===0?.95:.48+z()*.42)*A;Y.scenicRocks.push({x:B.x+Math.cos(V)*N,y:$-.05,z:B.z+Math.sin(V)*N,rotY:z()*Math.PI*2,rx:(z()-.5)*.14,rz:(z()-.5)*.14,sx:X*(.9+z()*.28),sy:X*(.85+z()*.32),sz:X*(.88+z()*.28),variant:I===0?0:I%2===1?1:2})}},co=(a,k,R,C=12,A=2,B=5.4,I=!0)=>{const V=ie(a,k,R);if(!(I&&!At(V.x,V.z,1.05))){for(let N=0;N<C;N++){const X=z()*Math.PI*2,K=Math.sqrt(z())*1.15;Y.bambooStalks.push({x:V.x+Math.cos(X)*K,y:$-.06,z:V.z+Math.sin(X)*K,h:B+(z()-.35)*1.9,thick:.85+z()*.45,rotY:z()*Math.PI*2,tiltX:(z()-.5)*.1,tiltZ:(z()-.5)*.1})}for(let N=0;N<A;N++){const X=.95+z()*.32;Y.bamboo.push({x:V.x+(z()-.5)*1.1,y:$-.08,z:V.z+(z()-.5)*1.1,rotY:z()*Math.PI*2,sx:X*.95,sy:X*1.18,sz:X*.95,seed:z()})}}};co(46.6,1,9.2,16,3,5.8,!1),co(49.8,1,9.2,12,2,5.2,!1);{const a=ie(44.2,1,8.6);At(a.x,a.z,1.15)&&Y.willow.push({x:a.x,y:$,z:a.z,rotY:.4,tiltZ:-.05,tiltX:.03,sx:.9,sy:.95,sz:.9,seed:.37});const k=ie(48.2,1,8.6);At(k.x,k.z,1.05)&&Y.willow.push({x:k.x,y:$,z:k.z,rotY:1.15,tiltZ:-.07,tiltX:.02,sx:.98,sy:1.04,sz:.98,seed:.61})}Dt(48.4,1,8.9,5,1.05),Dt(51,1,8.7,4,.92),Dt(45.8,1,8.6,3,.85);for(const a of[{z:50.8,off:9.1,sc:.72},{z:49,off:9.2,sc:.64},{z:46.8,off:8.8,sc:.62},{z:45.5,off:9.2,sc:.68}]){const k=ie(a.z,1,a.off);Y.shrub.push({x:k.x,y:$-.14,z:k.z,rotY:z()*Math.PI*2,sx:a.sc,sy:a.sc*.88,sz:a.sc,seed:z()})}const Ko=[{z:47.6,side:-1,off:4.8,bamboo:!0,rocks:3,shrub:!0},{z:-6.8,side:-1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-26.2,side:1,off:4.6,bamboo:!0,rocks:4,shrub:!0},{z:-52.5,side:-1,off:4.4,bamboo:!0,rocks:3,shrub:!0},{z:20.4,side:1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:19.8,side:-1,off:3.7,bamboo:!0,rocks:3,shrub:!0},{z:-20.2,side:-1,off:3.8,bamboo:!0,rocks:4,shrub:!0},{z:-20.2,side:1,off:3.8,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:-1,off:4,bamboo:!0,rocks:3,shrub:!0},{z:-32,side:1,off:4,bamboo:!1,rocks:3,shrub:!0}];for(const a of Ko)if(Dt(a.z,a.side,a.off,a.rocks,.78),a.bamboo&&co(a.z+.5,a.side,a.off+.75,9,2,5.1),a.shrub){const k=ie(a.z-.4,a.side,a.off-.15),R=.54+z()*.18;Y.shrub.push({x:k.x,y:$-.12,z:k.z,rotY:z()*Math.PI*2,sx:R,sy:R*.84,sz:R,seed:z()})}const qo=[{side:1,z0:39.8,z1:58},{side:1,z0:30.8,z1:32.4},{side:1,z0:19.4,z1:22.2},{side:1,z0:-1.6,z1:10.8},{side:1,z0:-60,z1:-19.6},{side:1,z0:-122,z1:-68},{side:-1,z0:37.4,z1:58},{side:-1,z0:19.4,z1:31.2},{side:-1,z0:-9.5,z1:-3.4},{side:-1,z0:-21.2,z1:-19.6},{side:-1,z0:-80.6,z1:-27.8},{side:-1,z0:-122,z1:-87.4}];for(const a of qo){const k=a.z1-a.z0;if(k<1.8)continue;const R=Math.max(1,Math.round(k/2.25)),C=[];for(let A=0;A<=R;A++){const B=a.z0+k*A/R,I=le(B),V=Ce(B),N=I+a.side*(V+.26),X=ro(B);C.push({x:N,y:$-.02,z:B,rotY:-X}),Y.railingPosts.push({x:N,y:$-.02,z:B,rotY:-X})}for(let A=0;A<R;A++){const B=C[A],I=C[A+1],V=I.x-B.x,N=I.z-B.z,X=Math.hypot(V,N);Y.railingSpans.push({x:.5*(B.x+I.x),y:$-.02,z:.5*(B.z+I.z),rotY:Math.atan2(V,N),len:X+.04})}}const Qo=[Y.waterfront,Y.cornerL,Y.courtyard,Y.library,Y.corridor,Y.paifang,Y.zzRowhouse,Y.zzSkywell,Y.zzGable,Y.zzShop,Y.oldCottage,Y.oldTwoJin,Y.annexCottage,Y.annexLeanto],Zt=[];for(const a of Qo)for(let k=0;k<a.length;k++)Zt.push(a[k]);const Wo=(a,k,R,C=9.5)=>{const A=C*C;for(let B=0;B<Zt.length;B++){const I=Zt[B].x-a,V=Zt[B].z-k;if(V*R>.4&&I*I+V*V<=A)return!0}return!1},Ro=(a,k,R=.35)=>a>Nt(k)-R&&a<It(k)+R,Vt=a=>{if(!(a.length<2)){for(let k=0;k<a.length;k++){const R=a[k],C=a[Math.max(0,k-1)],A=a[Math.min(a.length-1,k+1)],B=Math.atan2(A.x-C.x,A.z-C.z);Y.railingPosts.push({x:R.x,y:$-.02,z:R.z,rotY:B})}for(let k=0;k<a.length-1;k++){const R=a[k],C=a[k+1],A=C.x-R.x,B=C.z-R.z,I=Math.hypot(A,B);Y.railingSpans.push({x:.5*(R.x+C.x),y:$-.02,z:.5*(R.z+C.z),rotY:Math.atan2(A,B),len:I+.04})}}},Fo=2.25;for(let a=0;a<Ye.length;a++){const k=Ye[a],R=le(k.z),C=Ce(k.z),A=3.2,B=Math.min(k.length-2,46),I=Math.max(2,Math.round((B-A)/Fo));for(const V of[-1,1]){let N=[];for(let X=0;X<=I;X++){const K=A+(B-A)*X/I,Q=R+k.side*(C+K),J=Qe(k,K)+V*(St(k,K)+.22);let ee=Ro(Q,J,.35)||!Wo(Q,J,V,9.5);if(!ee){for(let te=0;te<st.length;te++)if(ht(te,Q,J,.55)){ee=!0;break}}ee?(Vt(N),N=[]):N.push({x:Q,z:J})}Vt(N)}}for(let a=0;a<st.length;a++){const k=st[a],R=Ye[k.parentIdx],C=le(R.z),A=Ce(R.z),B=k.startD,I=Math.min(k.endD-2,46);if(I<=B+2)continue;const V=Math.max(2,Math.round((I-B)/Fo));for(const N of[-1,1]){let X=[];for(let K=0;K<=V;K++){const Q=B+(I-B)*K/V,J=C+R.side*(A+Q),ee=Ft(k,Q)+N*(jt(k,Q)+.22);let te=Ro(J,ee,.35)||!Wo(J,ee,N,9.5);if(!te){for(let se=0;se<Ye.length;se++)if(pt(se,J,ee,.55)){te=!0;break}}te?(Vt(X),X=[]):X.push({x:J,z:ee})}Vt(X)}}const uo=(a,k,R,C=4.6,A=1.06,B=1.35)=>{for(let I=0;I<R;I++){const V=I===0,N=I/Math.max(1,R-1)*Math.PI*2+z()*.9,X=V?0:2.3+z()*C,K=a+Math.cos(N)*X,Q=k+Math.sin(N)*X,J=le(Q),ee=Ce(Q);if(Math.abs(K-J)<ee+5.8)continue;const te=V?A+z()*(B-A):.65+z()*.42;At(K,Q,2.3*te)&&Y.woodland.push({x:K,y:Ee(K,Q),z:Q,rotY:z()*Math.PI*2,sx:te*(.94+z()*.14),sy:te*(.88+z()*.18),sz:te*(.94+z()*.14),seed:z()})}},es=U?35:52,ts=U?[{z:54,side:-1,off:4,n:3},{z:16,side:-1,off:3,n:3},{z:-26,side:-1,off:4,n:4},{z:-72,side:-1,off:3,n:4},{z:50,side:1,off:4,n:3},{z:8,side:1,off:4,n:3},{z:-38,side:1,off:3,n:4},{z:-82,side:1,off:4,n:4}]:[{z:56,side:-1,off:3.5,n:4},{z:30,side:-1,off:6.5,n:4},{z:4,side:-1,off:2.8,n:5},{z:-24,side:-1,off:5.5,n:4},{z:-54,side:-1,off:3.2,n:5},{z:-86,side:-1,off:4.5,n:5},{z:52,side:1,off:4,n:4},{z:24,side:1,off:3,n:5},{z:-4,side:1,off:6,n:4},{z:-34,side:1,off:3.2,n:5},{z:-66,side:1,off:5,n:4},{z:-92,side:1,off:3.5,n:5}];for(const a of ts){const k=le(a.z),R=Ce(a.z),C=k+a.side*(R+es+a.off);uo(C,a.z,a.n,4.8,1.05,1.34)}const os=U?[{x:-74,z:-116,n:4},{x:-42,z:-116,n:4},{x:-20,z:-114,n:3},{x:18,z:-116,n:4},{x:48,z:-118,n:4},{x:74,z:-92,n:4},{x:84,z:-114,n:4},{x:-82,z:-130,n:4},{x:38,z:-132,n:4}]:[{x:-86,z:-114,n:5},{x:-66,z:-116,n:5},{x:-46,z:-118,n:5},{x:-26,z:-112,n:4},{x:16,z:-114,n:5},{x:38,z:-118,n:5},{x:62,z:-115,n:5},{x:84,z:-116,n:5},{x:-94,z:-130,n:5},{x:-64,z:-132,n:5},{x:-36,z:-130,n:4},{x:24,z:-130,n:5},{x:54,z:-130,n:5},{x:86,z:-132,n:5},{x:73,z:-82,n:5},{x:83,z:-101,n:5}];for(const a of os)uo(a.x,a.z,a.n,5.2,1.08,1.35);const jo=(zt.hillsideTrees||[]).filter(a=>a.z<=-135&&a.z>=-178&&a.y>=1&&a.y<=10.5&&Math.abs(a.x)<=108&&Math.abs(a.x)>=16),ss=U?8:16,mo=[];for(let a=0;a<jo.length&&mo.length<ss;a++){const k=jo[a];if(mo.some(C=>Math.hypot(C.x-k.x,C.z-k.z)<14))continue;mo.push(k);const R=U?3:3+Math.floor(z()*3);for(let C=0;C<R;C++){const A=C/R*Math.PI*2+z()*1.1,B=C===0?0:1.8+z()*3.2,I=k.x+Math.cos(A)*B,V=k.z+Math.sin(A)*B,N=.39+z()*.31;Y.woodland.push({x:I,y:Math.max($,k.y-.25),z:V,rotY:z()*Math.PI*2,sx:N*(.94+z()*.14),sy:N*(.9+z()*.16),sz:N*(.94+z()*.14),seed:z()})}}const as=U?[{x:-44,z:76,n:3},{x:46,z:78,n:3}]:[{x:-56,z:76,n:4},{x:-36,z:82,n:3},{x:38,z:80,n:4},{x:60,z:75,n:4}];for(const a of as)uo(a.x,a.z,a.n,4.4,.96,1.24);const rs=[{z:61.8,side:-1,off:2.1,sc:.78},{z:65.5,side:-1,off:2.8,sc:.92},{z:69.4,side:-1,off:1.9,sc:.84},{z:74,side:-1,off:2.5,sc:.96},{z:79.2,side:-1,off:2,sc:.86},{z:62.6,side:1,off:2.3,sc:.8},{z:66.8,side:1,off:3,sc:.94},{z:71.5,side:1,off:2,sc:.86},{z:76.2,side:1,off:2.6,sc:.98},{z:81,side:1,off:2.2,sc:.88}];for(const a of rs){const k=ie(a.z,a.side,a.off),R=Ee(k.x,k.z);Y.shrub.push({x:k.x,y:R-.14,z:k.z,rotY:z()*Math.PI*2,sx:a.sc*1.12,sy:a.sc*.82,sz:a.sc*1.12,seed:z()}),z()>.35&&Y.shrub.push({x:k.x+a.side*(1.1+z()*1),y:R-.16,z:k.z+(z()-.5)*1.6,rotY:z()*Math.PI*2,sx:a.sc*.82,sy:a.sc*.68,sz:a.sc*.82,seed:z()}),Dt(a.z+.6,a.side,a.off-.45,3,.72)}const ns=[{z:-29.2,side:-1,off:2.8,rotY:.55,sc:.94},{z:-55.8,side:1,off:3.2,rotY:-2.1,sc:.9},{z:20.6,side:-1,off:2.6,rotY:1.15,sc:.82},{z:-20.2,side:1,off:2.8,rotY:-1.35,sc:.86}];for(const a of ns){const k=ie(a.z,a.side,a.off);At(k.x,k.z,2)&&Y.ancientPines.push({x:k.x,y:$-.08,z:k.z,rotY:a.rotY,sx:a.sc,sy:a.sc,sz:a.sc})}for(let a=0;a<Y.walls.length;a++){const k=Y.walls[a],R=Math.max(1,Math.round(k.len/4.2)),C=k.len/R,A=Math.cos(k.rotY),B=Math.sin(k.rotY),I=(k.height||2.25)/2.25;for(let V=0;V<R;V++){const N=(V-(R-1)*.5)*C;Y.oldWalls.push({x:k.x+A*N,y:k.y!==void 0?k.y:$,z:k.z-B*N,rotY:k.rotY,sx:C/4,sy:I,sz:1,side:k.x>=0?1:-1,tier:1,seed:z()})}}const fo=(a,k=4.5)=>{for(let R=0;R<Y.bamboo.length;R++){const C=Y.bamboo[R];if(Math.hypot(a.x-C.x,a.z-C.z)<k)return!1}return!0};return Y.ancientPines=Y.ancientPines.filter(a=>fo(a,4.8)),Y.willow=Y.willow.filter(a=>fo(a,4.2)),Y.woodland=Y.woodland.filter(a=>fo(a,4.2)),Y},[U]);return s.jsxs("group",{name:"SuzhouInstancedVillage",children:[s.jsx(Ke,{gltfScene:e.scene,placements:E.waterfront,cacheKey:"hy-wf-v8",waterDamp:.38,brightness:1.04,sinkOffset:0,bluestoneMap:T.plinthMap,floorBlendMaxY:1.15}),s.jsx(Ke,{gltfScene:r.scene,placements:E.cornerL,cacheKey:"hy-cl-v8",waterDamp:.24,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.46}),s.jsx(Ke,{gltfScene:t.scene,placements:E.courtyard,cacheKey:"hy-cy-v8",waterDamp:.2,brightness:1.04,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.56}),s.jsx(Ke,{gltfScene:c.scene,placements:E.library,cacheKey:"hy-lib-v8",waterDamp:.2,brightness:1.1,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.52}),s.jsx(Ke,{gltfScene:l.scene,placements:E.corridor,cacheKey:"hy-cor-v8",waterDamp:.42,brightness:1.08,sinkOffset:0,bluestoneMap:T.plinthMap,floorBlendMaxY:1.32}),s.jsx(Ke,{gltfScene:p.scene,placements:E.paifang,cacheKey:"hy-pf-v8",waterDamp:.42,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:1.26}),s.jsx(Ke,{gltfScene:d.scene,placements:E.zzRowhouse,cacheKey:"hy-zz-rh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.34}),s.jsx(Ke,{gltfScene:M.scene,placements:E.zzSkywell,cacheKey:"hy-zz-sw-v2",waterDamp:.22,brightness:.98,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.32}),s.jsx(Ke,{gltfScene:u.scene,placements:E.zzGable,cacheKey:"hy-zz-gb-v2",waterDamp:.24,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.32}),s.jsx(Ke,{gltfScene:S.scene,placements:E.zzShop,cacheKey:"hy-zz-sh-v2",waterDamp:.28,brightness:1,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.34}),s.jsx(Ke,{gltfScene:h.scene,placements:E.oldCottage,cacheKey:"hy-old-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.24}),s.jsx(Ke,{gltfScene:f.scene,placements:E.oldTwoJin,cacheKey:"hy-old-2j-v1",waterDamp:.22,brightness:1.05,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.28}),s.jsx(Ke,{gltfScene:v.scene,overrideMaterial:b,placements:E.annexCottage,cacheKey:"hy-anx-cot-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.24}),s.jsx(Ke,{gltfScene:i.scene,overrideMaterial:b,placements:E.annexLeanto,cacheKey:"hy-anx-lt-v1",waterDamp:.24,brightness:1.06,sinkOffset:0,addContactShadow:!0,bluestoneMap:T.plinthMap,floorBlendMaxY:.24}),s.jsx(Ke,{gltfScene:n.scene,overrideMaterial:b,placements:E.oldWalls,cacheKey:"hy-old-wall-v1",waterDamp:.26,brightness:1.06,sinkOffset:0,addContactShadow:!0}),s.jsx(ga,{propsData:E.props,stoneMat:F.Mat_Bluestone,clayMat:F.Mat_ClayJar,wallMat:F.Mat_Plaster,tileMat:F.Mat_RoofTile,timberMat:F.Mat_Timber,glowMat:_}),s.jsx(xa,{gltfScene:x.scene,placements:E.scenicRocks,albedoMap:T.plinthMap,normalMap:T.plinthNorm}),s.jsx(ya,{placements:E.bambooStalks}),s.jsx(wa,{posts:E.railingPosts,spans:E.railingSpans,stoneMat:W}),s.jsx(va,{placements:E.bamboo,material:L.bamboo,width:4,height:5.4,crossCount:3,reflect:!0}),s.jsx(Do,{gltfScene:P.scene,placements:E.woodland,sinkFrac:.085,baseCutFrac:.075,trunkRadiusFrac:.09,swayAmp:.085,cacheKey:"hy-real-camphor-v1"}),s.jsx(Do,{gltfScene:m.scene,placements:E.willow,sinkFrac:.08,baseCutFrac:.072,trunkRadiusFrac:.09,swayAmp:.11,cacheKey:"hy-real-willow-v1",reflect:!0}),s.jsx(za,{gltfScene:y.scene,shrubPlacements:E.shrub}),s.jsx(Ma,{gltfScene:w.scene,placements:E.ancientPines}),s.jsx(ba,{boatMesh:G,count:4})]})}const _t="assets/draco/",D=()=>null;function qt(o,e,r=1.15,t=null,c=-1,l="#ffffff",p=.22,g=1){let d=null;return o.traverse(M=>{!d&&M.isMesh&&M.geometry&&(d={geometry:M.geometry,material:Et(M.material,{fogStart:66,fogEnd:305,waterDamp:p,brightness:r,colorTint:l,plasterLift:g,bluestoneMap:t,floorBlendMaxY:c,cacheKey:e})})}),d}function Qt(o,e){const r=[];return o.traverse(t=>{if(t.isMesh&&t.name.startsWith(e+"__")){const c=t.name.slice((e+"__").length);if(!t.geometry.attributes.color){const l=new Float32Array(t.geometry.attributes.position.count*3).fill(1);t.geometry.setAttribute("color",new Co(l,3))}r.push({slot:c,geometry:t.geometry})}}),r}function yo({parts:o,materials:e,position:r=[0,0,0],rotation:t=[0,0,0],scale:c=1}){return s.jsx("group",{position:r,rotation:t,scale:c,children:o.map((l,p)=>s.jsx("mesh",{geometry:l.geometry,material:e[l.slot]||e.Mat_Plaster,raycast:D},p))})}function ka(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#363a35",e.fillRect(0,0,256,256),e.save(),e.beginPath(),e.arc(128,128,118,0,Math.PI*2),e.clip(),e.fillStyle="#343934",e.fillRect(0,0,128,256),e.fillStyle="#cfc7b2",e.fillRect(128,0,128,256),e.beginPath(),e.arc(128,69,59,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.beginPath(),e.arc(128,187,59,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,69,16,0,Math.PI*2),e.fillStyle="#cfc7b2",e.fill(),e.beginPath(),e.arc(128,187,16,0,Math.PI*2),e.fillStyle="#343934",e.fill(),e.restore(),e.strokeStyle="#7a6b4f",e.lineWidth=8,e.beginPath(),e.arc(128,128,116,0,Math.PI*2),e.stroke();const r=new kt(o);return r.colorSpace=fe,r}function Ca(o=.88,e=2.58,r=.256,t=6){const c=[],l=[],p=[];for(let d=0;d<=t;d++){const M=d/t,u=-r+M*r*2,S=Math.sin(u),h=Math.cos(u);c.push(S*o,h*o,0),l.push(M,0),c.push(S*e,h*e,0),l.push(M,1)}for(let d=0;d<t;d++){const M=d*2,u=M+1,S=M+2,h=M+3;p.push(M,S,u,u,S,h)}const g=new xt;return g.setAttribute("position",new Te(c,3)),g.setAttribute("uv",new Te(l,2)),g.setIndex(p),g.computeVertexNormals(),g}function eo({width:o,height:e,border:r=.068,matPad:t=.045,depth:c=.068,woodMat:l,silkMat:p}){const g=o+(t+r)*2,d=e+(t+r)*2,M=o*.5+t+r*.5,u=e*.5+t+r*.5;return s.jsxs("group",{children:[s.jsx("mesh",{position:[0,0,-.015],material:p,raycast:D,children:s.jsx("boxGeometry",{args:[o+t*2,e+t*2,c*.55]})}),s.jsx("mesh",{position:[0,u,0],material:l,raycast:D,children:s.jsx("boxGeometry",{args:[g,r,c]})}),s.jsx("mesh",{position:[0,-u,0],material:l,raycast:D,children:s.jsx("boxGeometry",{args:[g,r,c]})}),s.jsx("mesh",{position:[-M,0,0],material:l,raycast:D,children:s.jsx("boxGeometry",{args:[r,d-r*2,c]})}),s.jsx("mesh",{position:[M,0,0],material:l,raycast:D,children:s.jsx("boxGeometry",{args:[r,d-r*2,c]})})]})}function Tt({size:o=[6,5,4],position:e=[0,2.5,0],handlers:r}){return s.jsxs("mesh",{position:e,...r,children:[s.jsx("boxGeometry",{args:o}),s.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})]})}function Pa(){if(typeof document>"u")return null;const o=256,e=document.createElement("canvas");e.width=o,e.height=o;const r=e.getContext("2d"),t=o/2,c=o/2,l=o*.44;r.clearRect(0,0,o,o),r.save(),r.beginPath(),r.arc(t,c,l,0,Math.PI*2),r.clip(),r.fillStyle="#e7dfd0",r.fillRect(0,0,o,o),r.fillStyle="#1b1f1e",r.beginPath(),r.arc(t,c,l,-Math.PI/2,Math.PI/2,!1),r.arc(t,c+l/2,l/2,Math.PI/2,-Math.PI/2,!0),r.arc(t,c-l/2,l/2,Math.PI/2,-Math.PI/2,!1),r.closePath(),r.fill(),r.fillStyle="#1b1f1e",r.beginPath(),r.arc(t,c-l/2,l*.145,0,Math.PI*2),r.fill(),r.fillStyle="#e7dfd0",r.beginPath(),r.arc(t,c+l/2,l*.145,0,Math.PI*2),r.fill(),r.restore(),r.strokeStyle="#8c6d3f",r.lineWidth=4.5,r.beginPath(),r.arc(t,c,l,0,Math.PI*2),r.stroke();const p=new kt(e);return p.colorSpace=fe,p.anisotropy=4,p}function Ta({bridgeFanFlipped:o,onHoverArtifact:e,onClickArtifact:r}){const t=be("assets/models/suzhou-landmarks.glb",_t),c=be("assets/models/hy-stone-bridge.glb?v=warm3",_t),l=be("assets/models/hy-exhibit-pavilion.glb?v=warm3",_t),p=be("assets/models/hy-opera-stage.glb?v=warm3",_t),g=be("assets/models/hy-corridor-bridge.glb",_t),d=be("assets/models/suzhou-museum-hall-v4.glb",_t),M=Oo(!1),u=Lt({map:"assets/textures/jiangnan/bluestone_road_albedo.webp",normalMap:"assets/textures/jiangnan/bluestone_road_normal.webp",roughnessMap:"assets/textures/jiangnan/bluestone_road_rough.webp",stuccoMap:"assets/textures/jiangnan/museum_stucco_albedo.webp",stuccoNorm:"assets/textures/jiangnan/museum_stucco_normal.webp",stuccoRough:"assets/textures/jiangnan/museum_stucco_rough.webp",graniteMap:"assets/textures/jiangnan/museum_granite_albedo.webp",graniteNorm:"assets/textures/jiangnan/museum_granite_normal.webp",graniteRough:"assets/textures/jiangnan/museum_granite_rough.webp",roofTileMap:"assets/textures/jiangnan/roof_tiles_albedo.webp",bambooCard:"assets/textures/foliage/ink_bamboo.webp",pineCard:"assets/textures/foliage/ink_pine.webp"}),S=j.useMemo(()=>([u.map,u.normalMap,u.roughnessMap,u.stuccoMap,u.stuccoNorm,u.stuccoRough,u.graniteMap,u.graniteNorm,u.graniteRough,u.roofTileMap].forEach(H=>{H.wrapS=Pe,H.wrapT=Pe,H.anisotropy=4,H.needsUpdate=!0}),u.map.repeat.set(2.4,2.4),u.normalMap.repeat.set(2.4,2.4),u.roughnessMap.repeat.set(2.4,2.4),u.map.colorSpace=fe,u.stuccoMap.colorSpace=fe,u.graniteMap.colorSpace=fe,u.roofTileMap.colorSpace=fe,u.bambooCard.colorSpace=fe,u.pineCard.colorSpace=fe,new Me({color:"#c8c3b6",map:u.map,normalMap:u.normalMap,normalScale:new Be(1.15,1.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:0,fog:!0})),[u]),h=j.useMemo(()=>qt(c.scene,"hy-bridge-exhibit-v6",.86,null,-1,"#dcd9d1",.16,0),[c.scene]),f=j.useMemo(()=>qt(l.scene,"hy-exhibit-pavilion-v2",1.12,null,-1,"#ffffff",.18,1.15),[l.scene]),v=j.useMemo(()=>qt(p.scene,"hy-opera-stage-v4",1.1,null,-1,"#ffffff",.22,1.05),[p.scene]),i=j.useMemo(()=>qt(g.scene,"hy-corridor-bridge-v1",1.06,null,-1,"#ffffff",.26,.92),[g.scene]),n=j.useMemo(()=>{let H=null;return d.scene.traverse(Z=>{!H&&Z.isMesh&&Z.geometry&&(H={geometry:Z.geometry,material:Gs(Z.material,{graniteMap:u.graniteMap,stuccoMap:u.stuccoMap,roofTileMap:u.roofTileMap})})}),H},[d.scene,u.graniteMap,u.stuccoMap,u.roofTileMap]),x=j.useMemo(()=>{const H=(Z,we)=>{const pe=new Me({vertexColors:!0,...Z}),ve=Et(pe,we);return Z.roughness!==void 0&&(ve.roughness=Z.roughness),Z.metalness!==void 0&&(ve.metalness=Z.metalness),Z.normalScale&&(ve.normalScale=Z.normalScale),pe.dispose(),ve};return{Mat_MuseumWhite:H({color:"#d4d1c7",map:u.stuccoMap,normalMap:u.stuccoNorm,normalScale:new Be(1.55,1.55),roughnessMap:u.stuccoRough,roughness:.88,metalness:0},{waterDamp:.44,brightness:.94}),Mat_ChinaBlack:H({color:"#555c5d",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Be(1.3,1.3),roughnessMap:u.graniteRough,roughness:.74,metalness:.02},{waterDamp:.52,brightness:.94}),Mat_MuseumCedar:H({color:"#cc9150",map:M.Mat_Timber.uniforms.uMap.value,roughness:.48,metalness:.06,emissive:new q("#6e4216"),emissiveIntensity:.16},{waterDamp:.08,brightness:1.08}),Mat_Bluestone:H({color:"#c6cac7",map:u.graniteMap,normalMap:u.graniteNorm,normalScale:new Be(1.55,1.55),roughnessMap:u.graniteRough,roughness:.5,metalness:.08},{waterDamp:.56,brightness:1.05}),Mat_LakeRock:H({color:"#7f867f",map:u.map,normalMap:u.normalMap,normalScale:new Be(2.15,2.15),roughnessMap:u.roughnessMap,roughness:.8,metalness:.04},{waterDamp:.68,brightness:.96}),Mat_GlassRoof:new at({uniforms:{...Ms.fog,uTint:{value:new q("#b2c2ca")},uSkyZenith:{value:new q("#b8c1c7")},uSkyHorizon:{value:new q("#dfe5e7")},uWarmBounce:{value:new q("#e2b274")}},vertexShader:`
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
        `,transparent:!0,side:Se,depthWrite:!1,fog:!0}),Mat_WarmGlow:new Me({color:"#ffecd0",emissive:"#ffba52",emissiveIntensity:2.35,roughness:.32,side:Se,fog:!0}),gardenBamboo:Rt({map:u.bambooCard,tint:"#576e5a",swayAmp:.14,fogStart:58,fogEnd:280}),gardenPine:Rt({map:u.pineCard,tint:"#556a56",swayAmp:.1,fogStart:58,fogEnd:280})}},[M,u]),y=j.useMemo(()=>({pavilion:Qt(t.scene,"Landmark_Pavilion"),doublePavilion:Qt(t.scene,"Landmark_DoublePavilion"),stoneBridge:Qt(t.scene,"Landmark_StoneBridge"),corridorBridge:Qt(t.scene,"Landmark_CorridorBridge")}),[t.scene]),P=Lt({intelDash:"assets/media/opt/thumbs/intelDash.webp",code:"assets/media/opt/thumbs/codeCov.webp",expo:"assets/media/opt/thumbs/expoCov.webp",p1:"assets/media/opt/thumbs/poster1.webp",p2:"assets/media/opt/thumbs/poster2.webp",p3:"assets/media/opt/thumbs/poster3.webp",b1_en:"assets/media/opt/thumbs/bro01.webp",b2_en:"assets/media/opt/thumbs/bro03.webp",b3_en:"assets/media/opt/thumbs/bro05.webp",b4_en:"assets/media/opt/thumbs/bro07.webp",b5_en:"assets/media/opt/thumbs/bro09.webp",b1_zh:"assets/media/opt/thumbs/bro02.webp",b2_zh:"assets/media/opt/thumbs/bro04.webp",b3_zh:"assets/media/opt/thumbs/bro06.webp",b4_zh:"assets/media/opt/thumbs/bro08.webp",b5_zh:"assets/media/opt/thumbs/bro10.webp",li1:"assets/media/opt/thumbs/li1.webp",li2:"assets/media/opt/thumbs/li2.webp",li4:"assets/media/opt/thumbs/li4.webp",webDesk:"assets/media/opt/thumbs/webDesk.webp",webMob:"assets/media/opt/thumbs/webMob.webp"});j.useMemo(()=>{Object.values(P).forEach(H=>{H.colorSpace=fe,H.needsUpdate=!0})},[P]);const m=j.useMemo(()=>ka(),[]),w=j.useMemo(()=>Ca(.88,2.58,.256,6),[]);j.useEffect(()=>()=>{m.dispose(),w.dispose()},[m,w]);const b=j.useMemo(()=>({bronze:new Me({color:"#685c45",roughness:.52,metalness:.3,fog:!0}),rosewood:new Me({color:"#433126",roughness:.66,metalness:.04,fog:!0}),darkTimber:new Me({color:"#342a23",roughness:.72,metalness:.02,fog:!0}),stageWall:new Me({color:"#cbc5b7",roughness:.9,metalness:0,fog:!0}),silkMount:new Me({color:"#c4bba5",roughness:.88,metalness:0,fog:!0}),slateRoof:new Me({color:"#43494b",roughness:.8,metalness:.02,fog:!0}),crimson:new Me({color:"#7a322a",roughness:.76,fog:!0}),lantern:new Me({color:"#ffe09a",emissive:"#ffb845",emissiveIntensity:3.85,roughness:.3,fog:!0}),lanternGlow:new Lo({map:Eo(),color:"#ffc062",transparent:!0,opacity:.72,blending:ao,depthWrite:!1,fog:!0}),museumGlass:new Me({color:"#d7e3e2",transparent:!0,opacity:.16,roughness:.12,metalness:.18,depthWrite:!1,fog:!0}),galleryGlow:new so({color:"#e6b877",transparent:!0,opacity:.44,depthWrite:!1,fog:!0}),bambooRib:new Me({color:"#a4865b",roughness:.6,fog:!0})}),[]),F=j.useMemo(()=>({intel:bt(P.intelDash,{softenAmount:.22,fogBoost:.96,shade:.88,desat:.08,paperTint:"#ebe5d7"}),code:bt(P.code,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"}),expo:bt(P.expo,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"}),banners:[xo(P.p1,{phase:0,swayAmp:.11,shade:.8,desat:.18,paperTint:"#e2dac8",softenAmount:.32,fogBoost:1.02}),xo(P.p2,{phase:1.9,swayAmp:.12,shade:.8,desat:.18,paperTint:"#e2dac8",softenAmount:.32,fogBoost:1.02}),xo(P.p3,{phase:3.7,swayAmp:.11,shade:.8,desat:.18,paperTint:"#e2dac8",softenAmount:.32,fogBoost:1.02})],fanEn:[P.b1_en,P.b2_en,P.b3_en,P.b4_en,P.b5_en].map(H=>bt(H,{side:Se,softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})),fanZh:[P.b1_zh,P.b2_zh,P.b3_zh,P.b4_zh,P.b5_zh].map(H=>bt(H,{side:Se,softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})),linkedin:[P.li1,P.li2,P.li4].map(H=>bt(H,{side:Se,softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})),webDesk:bt(P.webDesk,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"}),webMob:bt(P.webMob,{softenAmount:.32,fogBoost:1.02,shade:.8,desat:.18,paperTint:"#e2dac8"})}),[P,m]),_=j.useRef(),G=j.useRef(),T=j.useRef(),W=j.useRef(),L=j.useRef(),U=j.useRef(0),E=j.useRef([]),z=j.useRef(null),Y=j.useMemo(()=>{const H=Pa(),Z=new Me({map:H,transparent:!0,roughness:.48,metalness:.12,emissive:new q("#2b2419"),emissiveIntensity:.35});return{map:H,mat:Z}},[]);j.useEffect(()=>()=>{Y.map&&Y.map.dispose(),Y.mat.dispose()},[Y]);const O=j.useRef(null),ae=j.useRef({intel:0,codeVideo:0,expoVideo:0,poster:0,brochure:0,linkedin:0,web:0});j.useEffect(()=>{_.current&&_.current.traverse(H=>{(H.isMesh||H.isSprite)&&H.material&&H.material.colorWrite!==!1&&H.layers.enable(1)})},[h,f,v,y.museumHall]),vt((H,Z)=>{const we=Math.min(Z,.05),pe=H.clock.elapsedTime;if(G.current&&(G.current.rotation.y+=we*.42),T.current&&(T.current.rotation.x+=we*.34),W.current&&(W.current.rotation.z-=we*.28),L.current){const ce=o?Math.PI:0;U.current+=(ce-U.current)*Math.min(1,we*6.5),L.current.rotation.y=U.current}for(let ce=0;ce<E.current.length;ce++){const Ue=E.current[ce];Ue&&(Ue.rotation.z=Math.sin(pe*1.8+ce*1.4)*.085)}const ve=ae.current,lt=Math.min(1,we*7);for(const ce of Object.keys(ve)){const Ue=O.current===ce?1:0;ve[ce]+=(Ue-ve[ce])*lt}F.intel.uniforms.uHover.value=ve.intel,z.current&&(z.current.rotation.z=-pe*.16),F.code.uniforms.uHover.value=ve.codeVideo,F.expo.uniforms.uHover.value=ve.expoVideo;for(let ce=0;ce<F.banners.length;ce++)F.banners[ce].uniforms.uTime.value=pe,F.banners[ce].uniforms.uHover.value=ve.poster;for(let ce=0;ce<F.fanEn.length;ce++)F.fanEn[ce].uniforms.uHover.value=ve.brochure,F.fanZh[ce].uniforms.uHover.value=ve.brochure;for(let ce=0;ce<F.linkedin.length;ce++)F.linkedin[ce].uniforms.uHover.value=ve.linkedin;F.webDesk.uniforms.uHover.value=ve.web,F.webMob.uniforms.uHover.value=ve.web,x.gardenBamboo.uniforms.uTime.value=pe,x.gardenPine.uniforms.uTime.value=pe});const ue=H=>({onPointerOver:Z=>{Z.buttons===0&&(Z.stopPropagation(),O.current=H,document.body.style.cursor="pointer",e&&e({key:H,x:Z.clientX,y:Z.clientY}))},onPointerMove:Z=>{Z.buttons===0&&(Z.stopPropagation(),e&&e({key:H,x:Z.clientX,y:Z.clientY}))},onPointerOut:Z=>{Z.stopPropagation(),O.current===H&&(O.current=null),document.body.style.cursor="grab",e&&e(null)},onClick:Z=>{Z.stopPropagation(),!(Z.delta>8)&&r&&r(H)}}),We=Ge.intel.placement,Re=Ge.codeVideo.placement,Ae=Ge.expoVideo.placement,ze=Ge.poster.placement,Ne=Ge.brochure.placement,re=Ge.linkedin.placement,De=Ge.web.placement,et=[-1.03,-.515,0,.515,1.03],oe=j.useMemo(()=>{const H=[{x:-3.05,y:4.55,z:1.72},{x:3.05,y:4.55,z:1.72}];if(!h||!h.geometry||!h.geometry.attributes.position)return H;const Z=h.geometry.attributes.position,we=1.04,pe=.72,ve=.94,lt=ce=>{let Ue=-1/0,ct=0,Ut=0;for(let Oe=0;Oe<Z.count;Oe++){const Yt=Z.getX(Oe)*we,ut=Z.getY(Oe)*pe,Ct=Z.getZ(Oe)*ve;Math.abs(Yt-ce)<.38&&Ct>1&&ut>Ue&&(Ue=ut)}if(!Number.isFinite(Ue))return{x:ce,y:4.55,z:1.72};for(let Oe=0;Oe<Z.count;Oe++){const Yt=Z.getX(Oe)*we,ut=Z.getY(Oe)*pe,Ct=Z.getZ(Oe)*ve;Math.abs(Yt-ce)<.38&&Ct>1&&ut>=Ue-.14&&(ct+=Ct,Ut+=1)}const wt=Ut>0?ct/Ut:1.72;return{x:ce,y:Ue-.06,z:wt}};return[lt(-3.05),lt(3.05)]},[h]),qe=[{x:-4.15,z:-.35,poleH:7.25,armDir:1,w:1.6,h:2.92,mat:F.banners[0],yaw:0},{x:-1.2,z:-.35,poleH:8.45,armDir:1,w:1.8,h:3.08,mat:F.banners[1],yaw:0},{x:1.95,z:-.35,poleH:7.55,armDir:1,w:1.85,h:2.62,mat:F.banners[2],yaw:0}],yt=[{x:-2.4,mat:F.linkedin[0]},{x:0,mat:F.linkedin[1]},{x:2.4,mat:F.linkedin[2]}];return s.jsxs("group",{ref:_,name:"SevenInteractiveExhibits",children:[s.jsxs("group",{position:[We.x,.89,We.z],rotation:[0,We.rotY,0],children:[s.jsx(Tt,{size:[9,7.2,5.4],position:[0,3.6,.1],handlers:ue("intel")}),s.jsxs("group",{scale:.92,children:[f?s.jsx("mesh",{geometry:f.geometry,material:f.material,raycast:D}):s.jsx(yo,{parts:y.pavilion,materials:M,scale:.78}),s.jsxs("group",{position:[1.19,2.78,1.72],children:[s.jsx(eo,{width:2.96,height:1.79,border:.045,matPad:.024,depth:.048,woodMat:b.rosewood,silkMat:b.darkTimber}),s.jsx("mesh",{position:[0,0,.028],material:F.intel,raycast:D,children:s.jsx("planeGeometry",{args:[2.96,1.79]})}),s.jsxs("group",{position:[0,1.15,.03],children:[s.jsx("mesh",{position:[0,-.15,-.015],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.016,.02,.14,6]})}),s.jsx("mesh",{material:b.bronze,raycast:D,children:s.jsx("torusGeometry",{args:[.205,.022,8,28]})}),s.jsx("mesh",{ref:z,position:[0,0,.008],material:Y.mat,raycast:D,children:s.jsx("circleGeometry",{args:[.195,28]})})]})]}),s.jsxs("group",{position:[-1.92,3.68,1.56],children:[s.jsx("mesh",{position:[0,.24,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.14,.12,.3,6]})}),s.jsx("sprite",{scale:[1.78,1.78,1],material:b.lanternGlow,raycast:D})]}),[-2.72,2.72].map((H,Z)=>s.jsxs("group",{position:[H,4.02,1.72],children:[s.jsx("mesh",{position:[0,.25,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.014,.014,.36,5]})}),s.jsx("mesh",{position:[0,.17,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.17,.16,.04,6]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),s.jsx("mesh",{position:[0,-.17,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.14,.12,.04,6]})}),s.jsx("mesh",{position:[0,-.29,0],material:b.crimson,raycast:D,children:s.jsx("cylinderGeometry",{args:[.018,.032,.2,5]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]},Z)),s.jsx("pointLight",{position:[0,3.2,1.2],color:"#ffa44a",intensity:4.3,distance:13,decay:2})]})]}),s.jsxs("group",{position:[Re.x,.36,Re.z],rotation:[0,Re.rotY,0],children:[s.jsx(Tt,{size:[6.6,5.6,6.6],position:[0,3,0],handlers:ue("codeVideo")}),s.jsx("mesh",{position:[0,.16,0],material:S,raycast:D,children:s.jsx("cylinderGeometry",{args:[3.45,3.85,1.32,8]})}),s.jsx("mesh",{position:[0,.88,0],material:S,raycast:D,children:s.jsx("cylinderGeometry",{args:[2.75,2.95,.24,8]})}),s.jsx("mesh",{position:[0,1.06,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.92,1.16,.24,8]})}),s.jsx("mesh",{position:[0,1.92,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.085,.12,1.58,8]})}),s.jsxs("group",{position:[0,3.3,0],children:[s.jsx("mesh",{ref:G,material:b.bronze,raycast:D,children:s.jsx("torusGeometry",{args:[2.18,.072,10,42]})}),s.jsx("mesh",{ref:T,material:b.bronze,rotation:[.6,.4,0],raycast:D,children:s.jsx("torusGeometry",{args:[1.88,.06,10,38]})}),s.jsx("mesh",{ref:W,material:b.bronze,rotation:[1.2,.2,.8],raycast:D,children:s.jsx("torusGeometry",{args:[1.56,.048,8,32]})}),s.jsx(eo,{width:2.24,height:1.26,border:.052,matPad:.035,depth:.065,woodMat:b.bronze,silkMat:b.darkTimber}),s.jsx("mesh",{position:[0,0,.038],material:F.code,raycast:D,children:s.jsx("planeGeometry",{args:[2.24,1.26]})}),s.jsx("mesh",{position:[0,0,-.038],rotation:[0,Math.PI,0],material:F.code,raycast:D,children:s.jsx("planeGeometry",{args:[2.24,1.26]})})]}),[-2.55,2.55].map((H,Z)=>{const we=H<0?1:-1;return s.jsxs("group",{position:[H,.88,1.15],children:[s.jsx("mesh",{position:[0,1.65,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.045,.068,3.3,8]})}),s.jsx("mesh",{position:[we*.34,3.24,0],rotation:[0,0,Math.PI*.5],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.028,.036,.72,6]})}),s.jsxs("group",{position:[we*.62,2.74,0],children:[s.jsx("mesh",{position:[0,.34,0],material:b.darkTimber,raycast:D,children:s.jsx("cylinderGeometry",{args:[.014,.014,.36,6]})}),s.jsx("mesh",{position:[0,.18,0],material:b.bronze,raycast:D,children:s.jsx("coneGeometry",{args:[.22,.12,6]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.16,.13,.32,6]})}),s.jsx("mesh",{position:[0,-.2,0],material:b.crimson,raycast:D,children:s.jsx("cylinderGeometry",{args:[.02,.04,.16,6]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]})]},Z)}),s.jsx("pointLight",{position:[0,3.6,1.25],color:"#ffa44a",intensity:4.3,distance:13,decay:2})]}),s.jsxs("group",{position:[Ae.x,.86,Ae.z],rotation:[0,Ae.rotY,0],children:[s.jsx(Tt,{size:[8,7.8,6.4],position:[0,3.8,0],handlers:ue("expoVideo")}),s.jsx("mesh",{position:[0,-.82,0],material:S,raycast:D,children:s.jsx("boxGeometry",{args:[7.5,1.72,5.8]})}),s.jsxs("group",{scale:.92,children:[v&&s.jsx("mesh",{geometry:v.geometry,material:v.material,raycast:D}),s.jsxs("group",{position:[0,3.29,-1.88],children:[s.jsx(eo,{width:3.36,height:1.89,border:.075,matPad:.042,depth:.06,woodMat:b.rosewood,silkMat:b.silkMount}),s.jsx("mesh",{position:[0,0,.036],material:F.expo,raycast:D,children:s.jsx("planeGeometry",{args:[3.36,1.89]})})]}),[-2.02,2.02].map((H,Z)=>s.jsxs("group",{position:[H,4.18,1.78],children:[s.jsx("mesh",{position:[0,.24,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.15,.13,.32,6]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]},Z)),s.jsx("pointLight",{position:[0,3.6,1.5],color:"#ff9f42",intensity:3.5,distance:10.5,decay:2})]})]}),s.jsxs("group",{position:[ze.x,0,ze.z],rotation:[0,ze.rotY,0],children:[s.jsx(Tt,{size:[9.6,8.8,4.2],position:[0,4.6,.2],handlers:ue("poster")}),qe.map((H,Z)=>{const pe=1+H.poleH,ve=H.w+.58,lt=H.armDir*(ve*.52),ce=pe-.38-H.h*.5;return s.jsxs("group",{position:[H.x,0,H.z],rotation:[0,H.yaw,0],children:[s.jsx("mesh",{position:[0,1+.34,0],material:S,raycast:D,children:s.jsx("cylinderGeometry",{args:[.34,.44,.68,8]})}),[-.22,.22].map((Ue,ct)=>s.jsx("mesh",{position:[Ue,1+.96,0],material:S,raycast:D,children:s.jsx("boxGeometry",{args:[.1,1.28,.18]})},ct)),s.jsx("mesh",{position:[0,1+H.poleH*.5,0],material:b.rosewood,raycast:D,children:s.jsx("cylinderGeometry",{args:[.075,.125,H.poleH,10]})}),s.jsx("mesh",{position:[0,pe+.26,0],material:b.bronze,raycast:D,children:s.jsx("coneGeometry",{args:[.11,.52,8]})}),s.jsx("mesh",{position:[0,pe-.04,0],material:b.bronze,raycast:D,children:s.jsx("sphereGeometry",{args:[.12,8,8]})}),s.jsx("mesh",{position:[lt,pe-.34,0],rotation:[0,0,Math.PI*.5],material:b.rosewood,raycast:D,children:s.jsx("cylinderGeometry",{args:[.045,.055,ve,8]})}),s.jsx("mesh",{position:[H.armDir*(ve+.06),pe-.34,0],material:b.bronze,raycast:D,children:s.jsx("sphereGeometry",{args:[.075,8,8]})}),s.jsx("mesh",{position:[H.armDir*.44,pe-.72,0],rotation:[0,0,H.armDir*-.75],material:b.darkTimber,raycast:D,children:s.jsx("cylinderGeometry",{args:[.032,.036,1.15,6]})}),s.jsx("mesh",{position:[lt,ce,.03],material:H.mat,raycast:D,children:s.jsx("planeGeometry",{args:[H.w,H.h,10,18]})}),s.jsxs("group",{position:[H.armDir*(ve-.04),pe-.86,0],children:[s.jsx("mesh",{position:[0,.34,0],material:b.darkTimber,raycast:D,children:s.jsx("cylinderGeometry",{args:[.015,.015,.38,6]})}),s.jsx("mesh",{position:[0,.18,0],material:b.bronze,raycast:D,children:s.jsx("coneGeometry",{args:[.23,.12,6]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.17,.14,.34,6]})}),s.jsx("mesh",{position:[0,-.24,0],material:b.crimson,raycast:D,children:s.jsx("cylinderGeometry",{args:[.02,.042,.24,6]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]})]},Z)}),s.jsx("pointLight",{position:[0,5.2,.9],color:"#ff9f42",intensity:3.6,distance:11.5,decay:2})]}),s.jsxs("group",{position:[Ne.x,-.35,Ne.z],rotation:[0,Ne.rotY,0],children:[s.jsx(Tt,{size:[8.5,4.4,4.8],position:[0,6.2,0],handlers:ue("brochure")}),h?s.jsx("mesh",{geometry:h.geometry,material:h.material,scale:[1.04,.72,.94],raycast:D}):s.jsx(yo,{parts:y.stoneBridge,materials:M,scale:[1.06,.75,.94]}),s.jsxs("group",{position:[0,5.02,0],scale:.86,children:[s.jsx("mesh",{position:[0,.16,0],material:S,raycast:D,children:s.jsx("boxGeometry",{args:[2.25,.32,.68]})}),s.jsx("mesh",{position:[0,.38,0],material:b.rosewood,raycast:D,children:s.jsx("boxGeometry",{args:[1.55,.16,.38]})}),s.jsxs("group",{ref:L,position:[0,.62,0],children:[s.jsx("mesh",{rotation:[Math.PI*.5,0,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.12,.12,.2,12]})}),[-1.31,1.31].map((H,Z)=>s.jsx("mesh",{position:[Math.sin(H)*1.34,Math.cos(H)*1.34,0],rotation:[0,0,-H],material:b.rosewood,raycast:D,children:s.jsx("boxGeometry",{args:[.1,2.72,.06]})},Z)),et.map((H,Z)=>{const we=Z%2===0?.015:-.015;return s.jsxs("group",{position:[0,0,we],rotation:[0,0,-H],children:[s.jsx("mesh",{position:[0,.72,-.012],material:b.bambooRib,raycast:D,children:s.jsx("boxGeometry",{args:[.045,1.44,.024]})}),s.jsx("mesh",{geometry:w,position:[0,0,.012],material:F.fanEn[Z],raycast:D}),s.jsx("mesh",{geometry:w,position:[0,0,-.012],rotation:[0,Math.PI,0],material:F.fanZh[Z],raycast:D})]},Z)})]})]}),oe.map((H,Z)=>{const we=H.x<0?1:-1;return s.jsxs("group",{position:[H.x,H.y,H.z],children:[s.jsx("mesh",{position:[0,-.02,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.105,.12,.22,8]})}),s.jsx("mesh",{position:[0,.62,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.032,.044,1.32,8]})}),s.jsx("mesh",{position:[we*.28,1.24,0],rotation:[0,0,Math.PI*.5],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.022,.028,.58,6]})}),s.jsxs("group",{position:[we*.5,.78,0],children:[s.jsx("mesh",{position:[0,.31,0],material:b.darkTimber,raycast:D,children:s.jsx("cylinderGeometry",{args:[.014,.014,.34,6]})}),s.jsx("mesh",{position:[0,.17,0],material:b.bronze,raycast:D,children:s.jsx("coneGeometry",{args:[.21,.11,6]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.155,.125,.3,6]})}),s.jsx("mesh",{position:[0,-.19,0],material:b.crimson,raycast:D,children:s.jsx("cylinderGeometry",{args:[.018,.038,.15,6]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]})]},Z)}),s.jsx("pointLight",{position:[0,6.7,1.55],color:"#ff9f42",intensity:3.5,distance:11,decay:2})]}),s.jsxs("group",{position:[re.x,0,re.z],rotation:[0,re.rotY,0],children:[s.jsx(Tt,{size:[15.5,5.8,4.6],position:[0,4,0],handlers:ue("linkedin")}),i?s.jsx("mesh",{position:[0,.92,0],scale:[.92,1,1],geometry:i.geometry,material:i.material,raycast:D}):s.jsx(yo,{parts:y.corridorBridge,materials:M,scale:[1.02,.78,.9]}),[[-7.35,5.62,1.88],[7.35,5.62,1.88],[-7.35,5.62,-1.88],[7.35,5.62,-1.88]].map(([H,Z,we],pe)=>s.jsxs("group",{ref:ve=>{E.current[pe]=ve},position:[H,Z,we],children:[s.jsx("mesh",{position:[0,-.22,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.018,.018,.44,5]})}),s.jsx("mesh",{position:[0,-.52,0],material:b.bronze,raycast:D,children:s.jsx("coneGeometry",{args:[.15,.3,8]})}),s.jsx("mesh",{position:[0,-.8,0],material:b.crimson,raycast:D,children:s.jsx("boxGeometry",{args:[.065,.32,.02]})})]},pe)),yt.map((H,Z)=>s.jsxs("group",{position:[H.x,4.46,0],scale:.72,children:[[-.58,.58].map((we,pe)=>s.jsx("mesh",{position:[we,1.06,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.02,.02,.62,6]})},pe)),s.jsx(eo,{width:1.42,height:1.42,border:.072,matPad:.048,depth:.11,woodMat:b.rosewood,silkMat:b.silkMount}),s.jsx("mesh",{position:[0,0,.06],material:H.mat,raycast:D,children:s.jsx("planeGeometry",{args:[1.42,1.42]})}),s.jsx("mesh",{position:[0,0,-.06],rotation:[0,Math.PI,0],material:H.mat,raycast:D,children:s.jsx("planeGeometry",{args:[1.42,1.42]})}),s.jsx("mesh",{position:[0,-.94,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.025,.045,.14,6]})}),s.jsx("mesh",{position:[0,-1.12,0],material:b.crimson,raycast:D,children:s.jsx("cylinderGeometry",{args:[.02,.04,.2,6]})})]},Z)),[-3.85,3.85].map((H,Z)=>s.jsxs("group",{position:[H,4.82,1.78],children:[s.jsx("mesh",{position:[0,.26,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.015,.015,.36,5]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]},Z)),s.jsx("pointLight",{position:[0,4.1,.8],color:"#ff9f42",intensity:3.5,distance:10.5,decay:2})]}),s.jsx("group",{position:[De.x,0,De.z],rotation:[0,De.rotY,0],children:s.jsxs("group",{position:[3.4,-.04,-2.5],children:[s.jsx(Tt,{size:[22.5,10.6,16.5],position:[0,5.2,0],handlers:ue("web")}),n&&s.jsx("mesh",{geometry:n.geometry,material:n.material,scale:22,castShadow:!0,receiveShadow:!0,raycast:D,onUpdate:H=>H.layers.enable(1)}),s.jsxs("group",{position:[-3.7,2.68,4.26],children:[s.jsxs("mesh",{position:[0,0,-.05],castShadow:!0,receiveShadow:!0,raycast:D,children:[s.jsx("boxGeometry",{args:[4.44,2.68,.09]}),s.jsx("meshStandardMaterial",{color:"#181b1c",roughness:.44,metalness:.32})]}),s.jsxs("mesh",{position:[0,0,-.002],raycast:D,children:[s.jsx("planeGeometry",{args:[4.28,2.52]}),s.jsx("meshStandardMaterial",{color:"#0d0f10",roughness:.75,metalness:.1})]}),s.jsx("mesh",{position:[0,0,.005],material:F.webDesk,raycast:D,children:s.jsx("planeGeometry",{args:[4.2,2.44]})}),s.jsx("mesh",{position:[0,0,.016],material:b.museumGlass,raycast:D,children:s.jsx("planeGeometry",{args:[4.22,2.46]})})]}),s.jsxs("group",{position:[-6.97,2.66,4.26],children:[s.jsxs("mesh",{position:[0,0,-.05],castShadow:!0,receiveShadow:!0,raycast:D,children:[s.jsx("boxGeometry",{args:[1.64,2.56,.09]}),s.jsx("meshStandardMaterial",{color:"#181b1c",roughness:.44,metalness:.32})]}),s.jsxs("mesh",{position:[0,0,-.002],raycast:D,children:[s.jsx("planeGeometry",{args:[1.49,2.41]}),s.jsx("meshStandardMaterial",{color:"#0d0f10",roughness:.75,metalness:.1})]}),s.jsx("mesh",{position:[0,0,.005],material:F.webMob,raycast:D,children:s.jsx("planeGeometry",{args:[1.42,2.34]})}),s.jsx("mesh",{position:[0,0,.016],material:b.museumGlass,raycast:D,children:s.jsx("planeGeometry",{args:[1.44,2.36]})})]}),[-8.6,-.6].map((H,Z)=>s.jsxs("group",{position:[H,4.02,4.46],children:[s.jsx("mesh",{position:[0,.24,0],material:b.bronze,raycast:D,children:s.jsx("cylinderGeometry",{args:[.015,.015,.34,5]})}),s.jsx("mesh",{material:b.lantern,raycast:D,children:s.jsx("cylinderGeometry",{args:[.15,.13,.3,6]})}),s.jsx("sprite",{scale:[2.2,2.2,1],material:b.lanternGlow,raycast:D})]},Z)),s.jsx("pointLight",{position:[-4.65,3.6,4.9],color:"#ff9f42",intensity:3.5,distance:11,decay:2}),s.jsx("pointLight",{position:[5.6,3.6,3.6],color:"#ff9f42",intensity:3.5,distance:11,decay:2}),[{pos:[11.4,1.1,2.8],w:3.8,h:4.5,mat:x.gardenPine},{pos:[11,1.05,-2.6],w:3,h:4.4,mat:x.gardenBamboo}].map((H,Z)=>s.jsxs("group",{position:H.pos,rotation:[0,Z*.9,0],children:[s.jsx("mesh",{position:[0,H.h*.5,0],material:H.mat,raycast:D,children:s.jsx("planeGeometry",{args:[H.w,H.h]})}),s.jsx("mesh",{position:[0,H.h*.5,0],rotation:[0,Math.PI*.52,0],material:H.mat,raycast:D,children:s.jsx("planeGeometry",{args:[H.w,H.h]})})]},Z))]})})]})}const Wa=Mo.memo(Ta),Ra=new So().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Fa({quality:o}){const{gl:e,scene:r,camera:t}=io(),c=j.useRef(),l=j.useRef({lastPos:new ye(999,999,999),lastQuat:new Ss,lastMoveT:-10,lastRenderT:-10}),p=j.useMemo(()=>Us(null),[]),g=j.useMemo(()=>Os(),[]);j.useEffect(()=>{let S=!1,h=null;return new ks().load("assets/textures/jiangnan/water_ripple_normal.webp",v=>{if(S){v.dispose();return}v.wrapS=Pe,v.wrapT=Pe,v.colorSpace=to,v.anisotropy=4,v.needsUpdate=!0,h=v,p.uniforms.uNormalMap.value=v,p.uniforms.uHasNormalMap.value=1}),()=>{S=!0,h&&h.dispose()}},[p]),j.useEffect(()=>()=>{p.dispose(),g.dispose()},[p,g]);const d=j.useMemo(()=>{if(o==="low")return null;const S=o==="high"?384:256,h=new Cs(S,S,{minFilter:Ht,magFilter:Ht,format:Ps,depthBuffer:!0,stencilBuffer:!1}),f=new Ts;f.layers.set(1);const v=new ye,i=new ye,n=new ye,x=new So;return{rt:h,virtualCam:f,lookDir:v,target:i,up:n,reflMatrix:x}},[o]);j.useEffect(()=>(l.current.lastPos.set(999,999,999),l.current.lastRenderT=-10,d?(p.uniforms.uReflectMap.value=d.rt.texture,p.uniforms.uUseReflect.value=1):(p.uniforms.uReflectMap.value=null,p.uniforms.uUseReflect.value=0),()=>{d&&d.rt.dispose()}),[d,p]);const M=o==="high"?1550:o==="medium"?1e3:520,u=j.useMemo(()=>{const S=new lo(.014,1.15),h=new Ws;h.index=S.index,h.attributes.position=S.attributes.position,h.attributes.uv=S.attributes.uv;const f=new Float32Array(M*3),v=new Float32Array(M);for(let i=0;i<M;i++)f[i*3+0]=(Math.random()-.5)*30,f[i*3+1]=Math.random()*18,f[i*3+2]=(Math.random()-.5)*30,v[i]=8.4+Math.random()*4.8;return h.setAttribute("aOffset",new ft(f,3)),h.setAttribute("aSpeed",new ft(v,1)),h.instanceCount=M,S.dispose(),h},[M]);return j.useEffect(()=>()=>u.dispose(),[u]),vt(S=>{const h=S.clock.elapsedTime;p.uniforms.uTime.value=h,g.uniforms.uTime.value=h,g.uniforms.uCamPos.value.copy(t.position);const f=p.uniforms.uBoatPos.value;for(let F=0;F<f.length;F++){const _=Wt[F];_&&_.active?f[F].set(_.x,_.z,_.dirX,_.dirZ):f[F].set(0,999,0,-1)}if(!d||!c.current)return;const v=l.current,i=v.lastPos.distanceToSquared(t.position)>1e-6||Math.abs(v.lastQuat.dot(t.quaternion))<.9999995;if(i&&(v.lastPos.copy(t.position),v.lastQuat.copy(t.quaternion),v.lastMoveT=h),!i&&h-v.lastMoveT>.45&&h-v.lastRenderT<.032)return;v.lastRenderT=h;const{rt:n,virtualCam:x,lookDir:y,target:P,up:m,reflMatrix:w}=d;x.fov=t.fov,x.aspect=t.aspect,x.near=t.near,x.far=Math.min(t.far,o==="high"?135:118),x.updateProjectionMatrix(),x.position.set(t.position.x,-t.position.y,t.position.z),t.getWorldDirection(y),P.copy(t.position).add(y),P.y=-P.y,m.set(0,1,0).applyQuaternion(t.quaternion),m.y=-m.y,x.up.copy(m),x.lookAt(P),x.updateMatrixWorld(),x.updateMatrixWorld(!0),w.copy(Ra),w.multiply(x.projectionMatrix),w.multiply(x.matrixWorldInverse),p.uniforms.uReflectMatrix.value.copy(w),c.current.visible=!1;const b=e.getRenderTarget();e.setRenderTarget(n),e.clear(),e.render(r,x),e.setRenderTarget(b),c.current.visible=!0}),s.jsxs("group",{name:"CanalWaterAndRain",children:[s.jsx("mesh",{ref:c,rotation:[-Math.PI*.5,0,0],position:[0,0,-65],material:p,renderOrder:1,children:s.jsx("planeGeometry",{args:[360,640,1,1]})}),s.jsx("mesh",{geometry:u,material:g,frustumCulled:!1,renderOrder:7})]})}_s({maxConcurrent:8,maxRetries:4});function ja({ctrlRef:o,scrollEntered:e,onWaypointChange:r,onCruiseChange:t,onOverviewChange:c,onReady:l}){const{camera:p,gl:g}=io(),d=j.useRef({currentPos:new ye(...Ge.vista.pos),currentTarget:new ye(...Ge.vista.target),goalPos:new ye(...Ge.vista.pos),goalTarget:new ye(...Ge.vista.target),isFlying:!1,isCruise:!1,isOverview:!1,cruiseT:0,isDragging:!1,lastX:0,lastY:0,orbitYaw:0,orbitPitch:0,orbitRadius:48}),M=()=>typeof window<"u"&&window.innerHeight>window.innerWidth,u=()=>M()?222:204;j.useEffect(()=>{const n=()=>{if(typeof window>"u")return;const x=window.innerWidth/Math.max(1,window.innerHeight),y=x<1?Math.min(50,Math.max(43,Math.round(42/Math.pow(x,.24)))):42;Math.abs(p.fov-y)>.5&&(p.fov=y,p.updateProjectionMatrix())};return n(),window.addEventListener("resize",n),window.addEventListener("orientationchange",n),()=>{window.removeEventListener("resize",n),window.removeEventListener("orientationchange",n)}},[p]);const S=()=>{const n=d.current,x=n.goalPos.clone().sub(n.goalTarget);n.orbitRadius=Math.max(8,Math.min(u(),x.length())),n.orbitYaw=Math.atan2(x.x,x.z),n.orbitPitch=Math.asin(Math.max(-.92,Math.min(.92,x.y/n.orbitRadius)))},h=n=>{const x=Math.max(0,Math.min(1,(n.y-10)/72)),y=-96-x*105,P=128+x*118;n.z=Math.max(y,Math.min(P,n.z));const m=le(n.z),w=n.x-m,b=Math.abs(w),F=34+x*148;b>F&&(n.x=m+Math.sign(w)*F);const _=Math.max(0,(Math.abs(n.x-m)-16)/22),G=_>0?4.5+_*24:2.2,T=Math.max(G,Ee(n.x,n.z)+1.6);n.y<T&&(n.y=T),n.y>92&&(n.y=92)},f=n=>{const x=Ge[n]||Ge.vista,y=new ye(...x.pos),P=new ye(...x.target);if(M()){const m=n==="overview"?1.12:n==="vista"?1.04:1.32,w=y.clone().sub(P).multiplyScalar(m);y.copy(P).add(w),n==="vista"&&(y.y=Math.max(17.2,y.y-2.6),P.y+=1.6),h(y)}return{pos:y,target:P}};j.useEffect(()=>{const{pos:n,target:x}=f("vista"),y=d.current;y.currentPos.copy(n),y.currentTarget.copy(x),y.goalPos.copy(n),y.goalTarget.copy(x),p.position.copy(n),p.lookAt(x),S()},[p]),j.useImperativeHandle(o,()=>({playEntrance:()=>{const n=d.current;n.isCruise=!1,n.isOverview=!1;const{pos:x,target:y}=f("vista");n.currentPos.set(x.x,x.y+7.8,x.z+22),n.currentTarget.set(y.x,y.y+3.6,y.z-4),n.goalPos.copy(x),n.goalTarget.copy(y),n.isFlying=!0,S()},flyTo:n=>{const{pos:x,target:y}=f(n),P=d.current;P.isCruise=!1,P.isOverview=n==="overview",P.goalPos.copy(x),P.goalTarget.copy(y),P.isFlying=!0,S()},setCruise:n=>{const x=d.current;x.isOverview=!1,x.isCruise=n,n&&(x.isFlying=!1,x.cruiseT=0)},setOverview:n=>{const x=d.current;x.isCruise=!1,x.isOverview=n;const{pos:y,target:P}=f(n?"overview":"vista");x.goalPos.copy(y),x.goalTarget.copy(P),x.isFlying=!0,S()}}),[]),j.useEffect(()=>{const n=g.domElement;n.style.cursor="grab";const x=T=>{if(!e||T.button!==0)return;const W=d.current;W.isDragging=!0,W.lastX=T.clientX,W.lastY=T.clientY,W.isFlying=!1,W.isCruise&&(W.isCruise=!1,t&&t(!1)),W.isOverview&&(W.isOverview=!1,c&&c(!1)),S(),n.style.cursor="grabbing"},y=T=>{const W=d.current;if(!W.isDragging)return;const L=T.clientX-W.lastX,U=T.clientY-W.lastY;W.lastX=T.clientX,W.lastY=T.clientY,W.orbitYaw-=L*.0052,W.orbitPitch=Math.max(.06,Math.min(.84,W.orbitPitch+U*.0042));const E=Math.cos(W.orbitPitch);W.goalPos.set(W.goalTarget.x+Math.sin(W.orbitYaw)*E*W.orbitRadius,W.goalTarget.y+Math.sin(W.orbitPitch)*W.orbitRadius,W.goalTarget.z+Math.cos(W.orbitYaw)*E*W.orbitRadius),h(W.goalPos)},P=()=>{d.current.isDragging=!1,n.style.cursor="grab"},m=T=>{if(!e)return;T.preventDefault();const W=d.current;W.isFlying=!1,W.isCruise&&(W.isCruise=!1,t&&t(!1)),S();const L=T.deltaY<0,U=Math.min(5.5,Math.abs(T.deltaY)*.022);if(L&&W.orbitRadius<=16){const z=W.goalTarget.clone().sub(W.goalPos);z.y*=.25,z.lengthSq()>1e-4&&(z.normalize().multiplyScalar(U),W.goalPos.z+z.z>-34&&(W.goalPos.add(z),W.goalTarget.add(z),W.goalPos.y=Math.max(4.6,W.goalPos.y),h(W.goalPos),S()));return}if(!L&&W.goalTarget.z<-12&&W.orbitRadius>=22){const z=W.goalPos.clone().sub(W.goalTarget);z.y*=.25,z.lengthSq()>1e-4&&(z.normalize().multiplyScalar(U),W.goalPos.add(z),W.goalTarget.add(z),W.goalTarget.z>-8&&(W.goalTarget.z=-8),h(W.goalPos),S());return}W.orbitRadius=Math.max(12,Math.min(u(),W.orbitRadius*(1+T.deltaY*.00105)));const E=Math.cos(W.orbitPitch);W.goalPos.set(W.goalTarget.x+Math.sin(W.orbitYaw)*E*W.orbitRadius,W.goalTarget.y+Math.sin(W.orbitPitch)*W.orbitRadius,W.goalTarget.z+Math.cos(W.orbitYaw)*E*W.orbitRadius),h(W.goalPos)};let w=0;const b=(T,W)=>Math.hypot(T.clientX-W.clientX,T.clientY-W.clientY),F=T=>{if(!e)return;const W=d.current;W.isFlying=!1,W.isCruise&&(W.isCruise=!1,t&&t(!1)),W.isOverview&&(W.isOverview=!1,c&&c(!1)),S(),T.touches.length===1?(W.isDragging=!0,W.lastX=T.touches[0].clientX,W.lastY=T.touches[0].clientY,w=0):T.touches.length>=2&&(W.isDragging=!1,w=b(T.touches[0],T.touches[1]))},_=T=>{if(!e)return;const W=d.current;if(T.touches.length>=2&&w>0){T.preventDefault();const L=b(T.touches[0],T.touches[1]),U=w/Math.max(10,L);w=L,W.orbitRadius=Math.max(9,Math.min(u(),W.orbitRadius*U));const E=Math.cos(W.orbitPitch);W.goalPos.set(W.goalTarget.x+Math.sin(W.orbitYaw)*E*W.orbitRadius,W.goalTarget.y+Math.sin(W.orbitPitch)*W.orbitRadius,W.goalTarget.z+Math.cos(W.orbitYaw)*E*W.orbitRadius),h(W.goalPos)}},G=T=>{T.touches.length<2&&(w=0),T.touches.length===0&&(d.current.isDragging=!1)};return n.addEventListener("pointerdown",x),window.addEventListener("pointermove",y),window.addEventListener("pointerup",P),n.addEventListener("wheel",m,{passive:!1}),n.addEventListener("touchstart",F,{passive:!0}),n.addEventListener("touchmove",_,{passive:!1}),n.addEventListener("touchend",G,{passive:!0}),()=>{n.removeEventListener("pointerdown",x),window.removeEventListener("pointermove",y),window.removeEventListener("pointerup",P),n.removeEventListener("wheel",m),n.removeEventListener("touchstart",F),n.removeEventListener("touchmove",_),n.removeEventListener("touchend",G)}},[g,e,t,c]);const v=j.useMemo(()=>{const n=[new ye(...Ge.vista.pos),...Gt.map(y=>new ye(...Ge[y].pos))],x=[new ye(...Ge.vista.target),...Gt.map(y=>new ye(...Ge[y].target))];return{pos:new zo(n),look:new zo(x)}},[]),i=j.useRef(-1);return vt((n,x)=>{const y=d.current,P=Math.min(x,.05);if(y.isCruise){y.cruiseT=(y.cruiseT+P*.022)%1,v.pos.getPointAt(y.cruiseT,y.goalPos),v.look.getPointAt(y.cruiseT,y.goalTarget);const b=Math.min(Gt.length-1,Math.floor(y.cruiseT*Gt.length));b!==i.current&&(i.current=b,r&&r(Gt[b]))}const m=y.isDragging?11.5:y.isFlying?4.4:6,w=1-Math.exp(-m*P);y.currentPos.lerp(y.goalPos,w),y.currentTarget.lerp(y.goalTarget,w),p.position.set(y.currentPos.x,y.currentPos.y,y.currentPos.z),p.lookAt(y.currentTarget)}),null}function Ya(){const{gl:o,scene:e,camera:r}=io(),t=j.useRef(!1);return j.useEffect(()=>{if(t.current)return;const c=setTimeout(()=>{if(!t.current){t.current=!0;try{o.compile(e,r)}catch{}}},180);return()=>clearTimeout(c)},[o,e,r]),null}class wo extends Mo.Component{constructor(e){super(e),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e){console.warn(`[JiangnanPart:${this.props.name||"part"}]`,e),this.props.onFail&&this.props.onFail()}render(){return this.state.hasError?null:this.props.children}}function bo({onMounted:o}){const e=j.useRef(!1);return j.useEffect(()=>{e.current||(e.current=!0,o())},[o]),null}function Aa({partStatus:o,allMounted:e,coreFailed:r,onLoadProgress:t,onReady:c,onLoadIssue:l}){const p=j.useRef(!1),g=j.useRef(4),d=j.useRef(12),M=j.useRef(0),u=j.useRef(c),S=j.useRef(t),h=j.useRef(l);return j.useEffect(()=>{u.current=c,S.current=t,h.current=l},[c,t,l]),j.useEffect(()=>{const f=As,v=f.onProgress,i=f.onLoad,n=f.onError;return f.onProgress=(x,y,P)=>{try{typeof v=="function"&&v(x,y,P)}catch{}M.current+=1;const m=Math.max(38,P||38),w=Math.min(1,M.current/m),b=Math.min(84,10+w*74);b>d.current&&(d.current=b)},f.onLoad=()=>{try{typeof i=="function"&&i()}catch{}d.current<88&&(d.current=88)},f.onError=x=>{try{typeof n=="function"&&n(x)}catch{}},()=>{f.onProgress=v,f.onLoad=i,f.onError=n}},[]),j.useEffect(()=>{if(!o)return;let f=12;o.hills==="mounted"&&(f+=20),o.exhibits==="mounted"&&(f+=26),o.village!=="loading"&&(f+=34);const v=e?100:Math.min(92,f);v>d.current&&(d.current=v)},[o,e]),j.useEffect(()=>{const f=setInterval(()=>{if(p.current)return;const v=e?100:d.current,i=g.current,n=v-i;let x=0;e?x=Math.max(3.2,Math.min(8.5,n*.35)):n>.2?x=Math.min(n,Math.max(.8,Math.min(2.6,n*.14))):i<86&&(x=.22);const y=Math.min(e?100:94,i+x);g.current=y;const P=Math.round(y);S.current&&S.current({progress:P,loaded:M.current,total:38,active:P<100}),e&&P>=100&&!p.current&&(p.current=!0,clearInterval(f),setTimeout(()=>{u.current&&u.current()},140))},60);return()=>clearInterval(f)},[e]),j.useEffect(()=>{r&&!p.current&&h.current&&h.current("failed")},[r]),j.useEffect(()=>{const f=setTimeout(()=>{!p.current&&!r&&h.current&&h.current("slow")},32e3);return()=>clearTimeout(f)},[r]),null}function _a(o,e=1){if(typeof window>"u")return 1;const r=o==="high"?32e5:o==="medium"?24e5:145e4,t=Math.max(1,window.innerWidth*window.innerHeight),c=Math.sqrt(r/t),l=o==="high"?1.5:o==="medium"?1.35:1.25,p=window.devicePixelRatio||1,g=Math.min(p,l,c)*e;return Math.max(.95,Math.min(1.5,Number(g.toFixed(2))))}const Ha=j.forwardRef(function({quality:e,paused:r,scrollEntered:t,bridgeFanFlipped:c,onReady:l,onLoadProgress:p,onLoadIssue:g,onWaypointChange:d,onCruiseChange:M,onOverviewChange:u,onHoverArtifact:S,onClickArtifact:h,onAutoDowngrade:f},v){const i=j.useRef(null),n=j.useRef(!1),x=j.useRef(0),[y,P]=j.useState(1);j.useEffect(()=>{t&&(x.current=performance.now())},[t]);const[m,w]=j.useState({hills:"loading",exhibits:"loading",village:"loading"}),[b,F]=j.useState(!1),_=j.useMemo(()=>()=>w(O=>O.hills==="mounted"?O:{...O,hills:"mounted"}),[]),G=j.useMemo(()=>()=>w(O=>O.exhibits==="mounted"?O:{...O,exhibits:"mounted"}),[]),T=j.useMemo(()=>()=>w(O=>O.village==="mounted"?O:{...O,village:"mounted"}),[]),W=j.useMemo(()=>()=>w(O=>O.hills==="failed"?O:{...O,hills:"failed"}),[]),L=j.useMemo(()=>()=>w(O=>O.exhibits==="failed"?O:{...O,exhibits:"failed"}),[]),U=j.useMemo(()=>()=>w(O=>O.village==="failed"?O:{...O,village:"failed"}),[]);j.useEffect(()=>{if(b)return;if(m.hills!=="loading"||m.exhibits!=="loading"){F(!0);return}const O=setTimeout(()=>F(!0),2200);return()=>clearTimeout(O)},[b,m.hills,m.exhibits]);const E=m.hills==="failed"||m.exhibits==="failed",z=m.hills==="mounted"&&m.exhibits==="mounted"&&m.village!=="loading";j.useImperativeHandle(v,()=>({playEntrance:()=>i.current&&i.current.playEntrance(),flyTo:O=>i.current&&i.current.flyTo(O),setCruise:O=>i.current&&i.current.setCruise(O),setOverview:O=>i.current&&i.current.setOverview(O)}));const Y=_a(e,y);return s.jsxs(Rs,{dpr:Y,frameloop:r?"never":"always",shadows:!1,gl:{antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1},camera:{fov:42,near:.9,far:980,position:Ge.vista.pos},onCreated:({gl:O,scene:ae})=>{O.toneMapping=js,O.toneMappingExposure=.96,O.outputColorSpace=fe,ae.background=new q("#dadcd6"),ae.fog=new Ys("#cccec7",95e-5)},children:[s.jsx(Fs,{bounds:()=>[32,54],onChange:({factor:O})=>{P(.82+O*.18)},onDecline:()=>{if(n.current||e==="low"||!t||performance.now()-x.current<4e3)return;n.current=!0,f&&f(e==="high"?"medium":"low")}}),s.jsx("hemisphereLight",{args:["#ccd0cb","#5b564d",.86],onUpdate:O=>O.layers.enable(1)}),s.jsx("directionalLight",{position:[-48,66,44],intensity:1.06,color:"#e6e3da",onUpdate:O=>O.layers.enable(1)}),s.jsx("directionalLight",{position:[44,42,-30],intensity:.3,color:"#c7cdcb",onUpdate:O=>O.layers.enable(1)}),s.jsx(ja,{ctrlRef:i,scrollEntered:t,onWaypointChange:d,onCruiseChange:M,onOverviewChange:u,onReady:l}),s.jsx(Fa,{quality:e}),s.jsx(Ya,{}),s.jsx(wo,{name:"TaihuHills",onFail:W,children:s.jsxs(j.Suspense,{fallback:null,children:[s.jsx(ma,{quality:e}),s.jsx(bo,{onMounted:_})]})}),s.jsx(wo,{name:"SevenExhibits",onFail:L,children:s.jsxs(j.Suspense,{fallback:null,children:[s.jsx(Wa,{bridgeFanFlipped:c,onHoverArtifact:S,onClickArtifact:h}),s.jsx(bo,{onMounted:G})]})}),b&&s.jsx(wo,{name:"SuzhouVillage",onFail:U,children:s.jsxs(j.Suspense,{fallback:null,children:[s.jsx(Sa,{quality:e}),s.jsx(bo,{onMounted:T})]})}),s.jsx(Aa,{partStatus:m,allMounted:z,coreFailed:E,onLoadProgress:p,onReady:l,onLoadIssue:g})]})}),La=Mo.memo(Ha);export{La as default};
