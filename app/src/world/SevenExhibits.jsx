import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import { WAYPOINTS } from "./riverMath";
import { useJiangnanMaterials } from "./SuzhouVillage";
import {
  createExhibitBannerMaterial,
  createExhibitScreenMaterial,
  createInkFoliageCardMaterial,
  enhanceHunyuanPbrMaterial,
  getWarmLanternGlowTexture
} from "./shaders";

const DRACO_PATH = "assets/draco/";
const NO_RAYCAST = () => null;

function extractFirstPbrMesh(
  scene,
  cacheKey,
  brightness = 1.15,
  bluestoneMap = null,
  floorBlendMaxY = -1.0,
  colorTint = "#ffffff",
  waterDamp = 0.22,
  plasterLift = 1.0
) {
  let found = null;
  scene.traverse((obj) => {
    if (!found && obj.isMesh && obj.geometry) {
      found = {
        geometry: obj.geometry,
        material: enhanceHunyuanPbrMaterial(obj.material, {
          fogStart: 66.0,
          fogEnd: 305.0,
          waterDamp,
          brightness,
          colorTint,
          plasterLift,
          bluestoneMap,
          floorBlendMaxY,
          cacheKey
        })
      };
    }
  });
  return found;
}

function extractMeshes(scene, prefix) {
  const out = [];
  scene.traverse((obj) => {
    if (obj.isMesh && obj.name.startsWith(prefix + "__")) {
      const slot = obj.name.slice((prefix + "__").length);
      if (!obj.geometry.attributes.color) {
        const arr = new Float32Array(obj.geometry.attributes.position.count * 3).fill(1.0);
        obj.geometry.setAttribute("color", new THREE.BufferAttribute(arr, 3));
      }
      out.push({ slot, geometry: obj.geometry });
    }
  });
  return out;
}

function BlenderGroup({ parts, materials, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {parts.map((p, idx) => (
        <mesh
          key={idx}
          geometry={p.geometry}
          material={materials[p.slot] || materials.Mat_Plaster}
          raycast={NO_RAYCAST}
        />
      ))}
    </group>
  );
}

/**
 * Generates antique patinated bronze & aged Xuan-ivory Taiji Mirror texture (256x256, <2ms once).
 */
function createTaijiTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#363a35";
  ctx.fillRect(0, 0, 256, 256);

  ctx.save();
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = "#343934";
  ctx.fillRect(0, 0, 128, 256);
  ctx.fillStyle = "#cfc7b2";
  ctx.fillRect(128, 0, 128, 256);

  ctx.beginPath();
  ctx.arc(128, 69, 59, 0, Math.PI * 2);
  ctx.fillStyle = "#343934";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(128, 187, 59, 0, Math.PI * 2);
  ctx.fillStyle = "#cfc7b2";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(128, 69, 16, 0, Math.PI * 2);
  ctx.fillStyle = "#cfc7b2";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(128, 187, 16, 0, Math.PI * 2);
  ctx.fillStyle = "#343934";
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = "#7a6b4f";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 116, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a true curved trapezoidal Chinese folding-fan leaf (上宽下窄连贯折扇扇页)
 */
function buildTrapezoidFanLeafGeometry(innerR = 0.88, outerR = 2.58, halfAngle = 0.256, segs = 6) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = -halfAngle + t * halfAngle * 2;
    const sn = Math.sin(a);
    const cs = Math.cos(a);
    positions.push(sn * innerR, cs * innerR, 0);
    uvs.push(t, 0);
    positions.push(sn * outerR, cs * outerR, 0);
    uvs.push(t, 1);
  }

  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b, b, c, d);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Reusable Suzhou Mitered Rosewood Frame around an exact-aspect artwork plane
 */
function SuzhouWoodFrame({ width, height, border = 0.068, matPad = 0.045, depth = 0.068, woodMat, silkMat }) {
  const outerW = width + (matPad + border) * 2;
  const outerH = height + (matPad + border) * 2;
  const halfW = width * 0.5 + matPad + border * 0.5;
  const halfH = height * 0.5 + matPad + border * 0.5;
  return (
    <group>
      <mesh position={[0, 0, -0.015]} material={silkMat} raycast={NO_RAYCAST}>
        <boxGeometry args={[width + matPad * 2, height + matPad * 2, depth * 0.55]} />
      </mesh>
      <mesh position={[0, halfH, 0]} material={woodMat} raycast={NO_RAYCAST}>
        <boxGeometry args={[outerW, border, depth]} />
      </mesh>
      <mesh position={[0, -halfH, 0]} material={woodMat} raycast={NO_RAYCAST}>
        <boxGeometry args={[outerW, border, depth]} />
      </mesh>
      <mesh position={[-halfW, 0, 0]} material={woodMat} raycast={NO_RAYCAST}>
        <boxGeometry args={[border, outerH - border * 2, depth]} />
      </mesh>
      <mesh position={[halfW, 0, 0]} material={woodMat} raycast={NO_RAYCAST}>
        <boxGeometry args={[border, outerH - border * 2, depth]} />
      </mesh>
    </group>
  );
}

/**
 * Lightweight 12-triangle invisible hit-proxy box so dragging/orbiting NEVER raycasts
 * against 12,500-triangle Hunyuan GLB meshes (eliminates 99.8% CPU drag stutter!).
 */
const _cueTexCache = new Map();
function getExhibitCueTexture(glyph, accentHex) {
  const key = `${glyph}_${accentHex}`;
  if (_cueTexCache.has(key)) return _cueTexCache.get(key);
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // Soft low-saturation Oriental radial aura
  const grad = ctx.createRadialGradient(64, 64, 14, 64, 64, 60);
  grad.addColorStop(0, `${accentHex}55`);
  grad.addColorStop(0.52, `${accentHex}22`);
  grad.addColorStop(1, `${accentHex}00`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle Xuan-paper circular medallion with fine ink border
  ctx.beginPath();
  ctx.arc(64, 64, 27, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(247, 245, 237, 0.88)";
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = accentHex;
  ctx.stroke();

  // Inner thin hairline ring
  ctx.beginPath();
  ctx.arc(64, 64, 23, 0, Math.PI * 2);
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = "rgba(28, 32, 29, 0.22)";
  ctx.stroke();

  // Crisp calligraphic Songti character
  ctx.fillStyle = "#1c201d";
  ctx.font = '700 28px "Noto Serif SC", "Songti SC", "STSong", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(glyph, 64, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  _cueTexCache.set(key, tex);
  return tex;
}

/**
 * Ultra-lightweight floating Oriental visual signature (1 sprite per exhibit, <0.01ms GPU):
 * gives each of the 7 chapters an immediately recognizable calligraphic glyph & muted color aura.
 */
function ExhibitVisualCue({ position = [0, 7.5, 0], glyph, accent = "#5d8580", phase = 0, scale = 1.9 }) {
  const spriteRef = useRef();
  const tex = useMemo(() => getExhibitCueTexture(glyph, accent), [glyph, accent]);
  useFrame(({ clock }) => {
    if (!spriteRef.current) return;
    const t = clock.elapsedTime;
    spriteRef.current.position.y = position[1] + Math.sin(t * 1.15 + phase) * 0.24;
    const pulse = scale * (0.97 + Math.sin(t * 1.5 + phase) * 0.04);
    spriteRef.current.scale.set(pulse, pulse, 1);
  });
  return (
    <sprite
      ref={spriteRef}
      position={position}
      scale={[scale, scale, 1]}
      raycast={NO_RAYCAST}
      renderOrder={6}
    >
      <spriteMaterial
        map={tex}
        transparent
        depthWrite={false}
        opacity={0.92}
        fog={true}
      />
    </sprite>
  );
}

function ExhibitHitProxy({ size = [6, 5, 4], position = [0, 2.5, 0], handlers }) {
  return (
    <mesh position={position} {...handlers}>
      <boxGeometry args={size} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
    </mesh>
  );
}

function SevenExhibits({
  bridgeFanFlipped,
  onHoverArtifact,
  onClickArtifact
}) {
  const landmarksGltf = useGLTF("assets/models/suzhou-landmarks.glb", DRACO_PATH);
  const hyBridgeGltf = useGLTF("assets/models/hy-stone-bridge.glb?v=warm3", DRACO_PATH);
  const hyExhibitPavilionGltf = useGLTF("assets/models/hy-exhibit-pavilion.glb?v=warm3", DRACO_PATH);
  const hyOperaStageGltf = useGLTF("assets/models/hy-opera-stage.glb?v=warm3", DRACO_PATH);
  const hyCorridorBridgeGltf = useGLTF("assets/models/hy-corridor-bridge.glb", DRACO_PATH);
  const museumHallGltf = useGLTF("assets/models/suzhou-museum-hall.glb?v=v3", DRACO_PATH);
  const mats = useJiangnanMaterials(false);

  const ancientStoneTex = useTexture({
    map: "assets/textures/jiangnan/bluestone_road_albedo.webp",
    normalMap: "assets/textures/jiangnan/bluestone_road_normal.webp",
    roughnessMap: "assets/textures/jiangnan/bluestone_road_rough.webp",
    stuccoMap: "assets/textures/jiangnan/museum_stucco_albedo.webp",
    stuccoNorm: "assets/textures/jiangnan/museum_stucco_normal.webp",
    stuccoRough: "assets/textures/jiangnan/museum_stucco_rough.webp",
    graniteMap: "assets/textures/jiangnan/museum_granite_albedo.webp",
    graniteNorm: "assets/textures/jiangnan/museum_granite_normal.webp",
    graniteRough: "assets/textures/jiangnan/museum_granite_rough.webp",
    bambooCard: "assets/textures/foliage/ink_bamboo.webp",
    pineCard: "assets/textures/foliage/ink_pine.webp"
  });
  const ancientStoneMat = useMemo(() => {
    [
      ancientStoneTex.map,
      ancientStoneTex.normalMap,
      ancientStoneTex.roughnessMap,
      ancientStoneTex.stuccoMap,
      ancientStoneTex.stuccoNorm,
      ancientStoneTex.stuccoRough,
      ancientStoneTex.graniteMap,
      ancientStoneTex.graniteNorm,
      ancientStoneTex.graniteRough
    ].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.needsUpdate = true;
    });
    ancientStoneTex.map.repeat.set(2.4, 2.4);
    ancientStoneTex.normalMap.repeat.set(2.4, 2.4);
    ancientStoneTex.roughnessMap.repeat.set(2.4, 2.4);
    ancientStoneTex.map.colorSpace = THREE.SRGBColorSpace;
    ancientStoneTex.stuccoMap.colorSpace = THREE.SRGBColorSpace;
    ancientStoneTex.graniteMap.colorSpace = THREE.SRGBColorSpace;
    ancientStoneTex.bambooCard.colorSpace = THREE.SRGBColorSpace;
    ancientStoneTex.pineCard.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({
      color: "#c8c3b6",
      map: ancientStoneTex.map,
      normalMap: ancientStoneTex.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: ancientStoneTex.roughnessMap,
      roughness: 0.80,
      metalness: 0.0,
      fog: true
    });
  }, [ancientStoneTex]);

  // Darker muted neutral weathered granite stone bridge (zero blue, zero bright yellow — matches rainy Suzhou arch bridge!)
  const hyBridge = useMemo(
    () => extractFirstPbrMesh(hyBridgeGltf.scene, "hy-bridge-exhibit-v6", 0.86, null, -1.0, "#dcd9d1", 0.16, 0.0),
    [hyBridgeGltf.scene]
  );
  const hyExhibitPavilion = useMemo(
    () => extractFirstPbrMesh(hyExhibitPavilionGltf.scene, "hy-exhibit-pavilion-v2", 1.12, null, -1.0, "#ffffff", 0.18, 1.15),
    [hyExhibitPavilionGltf.scene]
  );
  const hyOperaStage = useMemo(
    () => extractFirstPbrMesh(hyOperaStageGltf.scene, "hy-opera-stage-v4", 1.10, null, -1.0, "#ffffff", 0.22, 1.05),
    [hyOperaStageGltf.scene]
  );
  const hyCorridorBridge = useMemo(
    () => extractFirstPbrMesh(hyCorridorBridgeGltf.scene, "hy-corridor-bridge-v1", 1.06, null, -1.0, "#ffffff", 0.26, 0.92),
    [hyCorridorBridgeGltf.scene]
  );

  // Real Three.js PBR (MeshStandardMaterial + Normal + Roughness + Baked Vertex AO + Waterline Dampness!)
  // Matches the exact lighting & rainy atmospheric realism of the surrounding Zhouzhuang Hunyuan 3D buildings!
  const museumMats = useMemo(() => {
    const mkPbr = (opts, hyOpts) => {
      const base = new THREE.MeshStandardMaterial({ vertexColors: true, ...opts });
      const enhanced = enhanceHunyuanPbrMaterial(base, hyOpts);
      if (opts.roughness !== undefined) enhanced.roughness = opts.roughness;
      if (opts.metalness !== undefined) enhanced.metalness = opts.metalness;
      if (opts.normalScale) enhanced.normalScale = opts.normalScale;
      base.dispose();
      return enhanced;
    };
    return {
      Mat_MuseumWhite: mkPbr(
        {
          color: "#d4d1c7",
          map: ancientStoneTex.stuccoMap,
          normalMap: ancientStoneTex.stuccoNorm,
          normalScale: new THREE.Vector2(1.55, 1.55),
          roughnessMap: ancientStoneTex.stuccoRough,
          roughness: 0.88,
          metalness: 0.0
        },
        { waterDamp: 0.44, brightness: 0.94 }
      ),
      Mat_ChinaBlack: mkPbr(
        {
          color: "#555c5d",
          map: ancientStoneTex.graniteMap,
          normalMap: ancientStoneTex.graniteNorm,
          normalScale: new THREE.Vector2(1.30, 1.30),
          roughnessMap: ancientStoneTex.graniteRough,
          roughness: 0.74,
          metalness: 0.02
        },
        { waterDamp: 0.52, brightness: 0.94 }
      ),
      Mat_MuseumCedar: mkPbr(
        {
          color: "#cc9150",
          map: mats.Mat_Timber.uniforms.uMap.value,
          roughness: 0.48,
          metalness: 0.06,
          emissive: new THREE.Color("#6e4216"),
          emissiveIntensity: 0.16
        },
        { waterDamp: 0.08, brightness: 1.08 }
      ),
      Mat_Bluestone: mkPbr(
        {
          color: "#c6cac7",
          map: ancientStoneTex.graniteMap,
          normalMap: ancientStoneTex.graniteNorm,
          normalScale: new THREE.Vector2(1.55, 1.55),
          roughnessMap: ancientStoneTex.graniteRough,
          roughness: 0.50,
          metalness: 0.08
        },
        { waterDamp: 0.56, brightness: 1.05 }
      ),
      Mat_LakeRock: mkPbr(
        {
          color: "#7f867f",
          map: ancientStoneTex.map,
          normalMap: ancientStoneTex.normalMap,
          normalScale: new THREE.Vector2(2.15, 2.15),
          roughnessMap: ancientStoneTex.roughnessMap,
          roughness: 0.80,
          metalness: 0.04
        },
        { waterDamp: 0.68, brightness: 0.96 }
      ),
      // Custom Fresnel Low-Iron Architectural Glass Shader (luminous sky reflection + subtle warm interior amber bounce!)
      Mat_GlassRoof: new THREE.ShaderMaterial({
        uniforms: {
          ...THREE.UniformsLib.fog,
          uTint: { value: new THREE.Color("#b2c2ca") },
          uSkyZenith: { value: new THREE.Color("#b8c1c7") },
          uSkyHorizon: { value: new THREE.Color("#dfe5e7") },
          uWarmBounce: { value: new THREE.Color("#e2b274") }
        },
        vertexShader: `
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
        `,
        fragmentShader: `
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
        `,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        fog: true
      }),
      Mat_WarmGlow: new THREE.MeshStandardMaterial({
        color: "#ffecd0",
        emissive: "#ffba52",
        emissiveIntensity: 2.35,
        roughness: 0.32,
        side: THREE.DoubleSide,
        fog: true
      }),
      gardenBamboo: createInkFoliageCardMaterial({
        map: ancientStoneTex.bambooCard,
        tint: "#576e5a",
        swayAmp: 0.14,
        fogStart: 58,
        fogEnd: 280
      }),
      gardenPine: createInkFoliageCardMaterial({
        map: ancientStoneTex.pineCard,
        tint: "#556a56",
        swayAmp: 0.10,
        fogStart: 58,
        fogEnd: 280
      })
    };
  }, [mats, ancientStoneTex]);

  const kits = useMemo(() => ({
    pavilion: extractMeshes(landmarksGltf.scene, "Landmark_Pavilion"),
    doublePavilion: extractMeshes(landmarksGltf.scene, "Landmark_DoublePavilion"),
    stoneBridge: extractMeshes(landmarksGltf.scene, "Landmark_StoneBridge"),
    corridorBridge: extractMeshes(landmarksGltf.scene, "Landmark_CorridorBridge"),
    museumHall: extractMeshes(museumHallGltf.scene, "MuseumHall")
  }), [landmarksGltf.scene, museumHallGltf.scene]);

  const thumbs = useTexture({
    intelDash: "assets/media/opt/thumbs/intelDash.webp",
    code: "assets/media/opt/thumbs/codeCov.webp",
    expo: "assets/media/opt/thumbs/expoCov.webp",
    p1: "assets/media/opt/thumbs/poster1.webp",
    p2: "assets/media/opt/thumbs/poster2.webp",
    p3: "assets/media/opt/thumbs/poster3.webp",
    b1_en: "assets/media/opt/thumbs/bro01.webp",
    b2_en: "assets/media/opt/thumbs/bro03.webp",
    b3_en: "assets/media/opt/thumbs/bro05.webp",
    b4_en: "assets/media/opt/thumbs/bro07.webp",
    b5_en: "assets/media/opt/thumbs/bro09.webp",
    b1_zh: "assets/media/opt/thumbs/bro02.webp",
    b2_zh: "assets/media/opt/thumbs/bro04.webp",
    b3_zh: "assets/media/opt/thumbs/bro06.webp",
    b4_zh: "assets/media/opt/thumbs/bro08.webp",
    b5_zh: "assets/media/opt/thumbs/bro10.webp",
    li1: "assets/media/opt/thumbs/li1.webp",
    li2: "assets/media/opt/thumbs/li2.webp",
    li4: "assets/media/opt/thumbs/li4.webp",
    webDesk: "assets/media/opt/thumbs/webDesk.webp",
    webMob: "assets/media/opt/thumbs/webMob.webp"
  });

  useMemo(() => {
    Object.values(thumbs).forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
    });
  }, [thumbs]);

  const taijiTex = useMemo(() => createTaijiTexture(), []);
  const fanLeafGeo = useMemo(() => buildTrapezoidFanLeafGeometry(0.88, 2.58, 0.256, 6), []);

  useEffect(() => {
    return () => {
      taijiTex.dispose();
      fanLeafGeo.dispose();
    };
  }, [taijiTex, fanLeafGeo]);

  const accentMats = useMemo(() => ({
    bronze: new THREE.MeshStandardMaterial({ color: "#685c45", roughness: 0.52, metalness: 0.30, fog: true }),
    rosewood: new THREE.MeshStandardMaterial({ color: "#433126", roughness: 0.66, metalness: 0.04, fog: true }),
    darkTimber: new THREE.MeshStandardMaterial({ color: "#342a23", roughness: 0.72, metalness: 0.02, fog: true }),
    stageWall: new THREE.MeshStandardMaterial({ color: "#cbc5b7", roughness: 0.90, metalness: 0.0, fog: true }),
    silkMount: new THREE.MeshStandardMaterial({ color: "#c4bba5", roughness: 0.88, metalness: 0.0, fog: true }),
    slateRoof: new THREE.MeshStandardMaterial({ color: "#43494b", roughness: 0.80, metalness: 0.02, fog: true }),
    crimson: new THREE.MeshStandardMaterial({ color: "#7a322a", roughness: 0.76, fog: true }),
    lantern: new THREE.MeshStandardMaterial({
      color: "#ffe09a",
      emissive: "#ffb845",
      emissiveIntensity: 3.85,
      roughness: 0.30,
      fog: true
    }),
    lanternGlow: new THREE.SpriteMaterial({
      map: getWarmLanternGlowTexture(),
      color: "#ffd47a",
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: true
    }),
    museumGlass: new THREE.MeshStandardMaterial({
      color: "#d7e3e2",
      transparent: true,
      opacity: 0.16,
      roughness: 0.12,
      metalness: 0.18,
      depthWrite: false,
      fog: true
    }),
    galleryGlow: new THREE.MeshBasicMaterial({
      color: "#e6b877",
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      fog: true
    }),
    bambooRib: new THREE.MeshStandardMaterial({ color: "#a4865b", roughness: 0.60, fog: true })
  }), []);

  const screenMats = useMemo(() => ({
    intel: createExhibitScreenMaterial(thumbs.intelDash, {
      softenAmount: 0.22,
      fogBoost: 0.96,
      shade: 0.88,
      desat: 0.08,
      paperTint: "#ebe5d7"
    }),
    code: createExhibitScreenMaterial(thumbs.code, {
      softenAmount: 0.62,
      fogBoost: 1.20,
      shade: 0.66,
      desat: 0.32,
      paperTint: "#d5ccb5"
    }),
    expo: createExhibitScreenMaterial(thumbs.expo, {
      softenAmount: 0.62,
      fogBoost: 1.20,
      shade: 0.68,
      desat: 0.30,
      paperTint: "#d8cfb9"
    }),
    // Chapter IV: 3 Wind-Billowing Riverside Silk Banners (woven cloth tone, zero backlit glare!)
    banners: [
      createExhibitBannerMaterial(thumbs.p1, { phase: 0.0, swayAmp: 0.11, shade: 0.62, desat: 0.34, paperTint: "#d5cebc" }),
      createExhibitBannerMaterial(thumbs.p2, { phase: 1.9, swayAmp: 0.12, shade: 0.62, desat: 0.34, paperTint: "#d5cebc" }),
      createExhibitBannerMaterial(thumbs.p3, { phase: 3.7, swayAmp: 0.11, shade: 0.62, desat: 0.34, paperTint: "#d5cebc" })
    ],
    fanEn: [thumbs.b1_en, thumbs.b2_en, thumbs.b3_en, thumbs.b4_en, thumbs.b5_en].map((t) =>
      createExhibitScreenMaterial(t, {
        side: THREE.DoubleSide,
        softenAmount: 0.26,
        fogBoost: 1.05,
        shade: 0.78,
        desat: 0.20,
        paperTint: "#e2dac6"
      })
    ),
    fanZh: [thumbs.b1_zh, thumbs.b2_zh, thumbs.b3_zh, thumbs.b4_zh, thumbs.b5_zh].map((t) =>
      createExhibitScreenMaterial(t, {
        side: THREE.DoubleSide,
        softenAmount: 0.26,
        fogBoost: 1.05,
        shade: 0.78,
        desat: 0.20,
        paperTint: "#e2dac6"
      })
    ),
    linkedin: [thumbs.li1, thumbs.li2, thumbs.li4].map((t) =>
      createExhibitScreenMaterial(t, {
        side: THREE.DoubleSide,
        softenAmount: 0.70,
        fogBoost: 1.38,
        shade: 0.68,
        desat: 0.28,
        paperTint: "#dcd3bd"
      })
    ),
    webDesk: createExhibitScreenMaterial(thumbs.webDesk, {
      softenAmount: 0.68,
      fogBoost: 1.32,
      shade: 0.64,
      desat: 0.34,
      paperTint: "#d6cdb6"
    }),
    webMob: createExhibitScreenMaterial(thumbs.webMob, {
      softenAmount: 0.68,
      fogBoost: 1.32,
      shade: 0.64,
      desat: 0.34,
      paperTint: "#d6cdb6"
    })
  }), [thumbs, taijiTex]);

  const exhibitsGroupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const fanRotorRef = useRef();
  const fanAngleRef = useRef(0);
  const chimesRef = useRef([]);
  const hoveredKeyRef = useRef(null);
  const hoverValsRef = useRef({
    intel: 0,
    codeVideo: 0,
    expoVideo: 0,
    poster: 0,
    brochure: 0,
    linkedin: 0,
    web: 0
  });

  // Enable Layer 1 on all 7 interactive exhibits so they reflect cleanly in the canal water
  useEffect(() => {
    if (!exhibitsGroupRef.current) return;
    exhibitsGroupRef.current.traverse((obj) => {
      if ((obj.isMesh || obj.isSprite) && obj.material && obj.material.colorWrite !== false) {
        obj.layers.enable(1);
      }
    });
  }, [hyBridge, hyExhibitPavilion, hyOperaStage, kits.museumHall]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) ring1Ref.current.rotation.y += dt * 0.42;
    if (ring2Ref.current) ring2Ref.current.rotation.x += dt * 0.34;
    if (ring3Ref.current) ring3Ref.current.rotation.z -= dt * 0.28;

    if (fanRotorRef.current) {
      const target = bridgeFanFlipped ? Math.PI : 0;
      fanAngleRef.current += (target - fanAngleRef.current) * Math.min(1, dt * 6.5);
      fanRotorRef.current.rotation.y = fanAngleRef.current;
    }

    for (let i = 0; i < chimesRef.current.length; i++) {
      const ch = chimesRef.current[i];
      if (ch) ch.rotation.z = Math.sin(t * 1.8 + i * 1.4) * 0.085;
    }

    const hv = hoverValsRef.current;
    const rate = Math.min(1, dt * 7.0);
    for (const k of Object.keys(hv)) {
      const goal = hoveredKeyRef.current === k ? 1.0 : 0.0;
      hv[k] += (goal - hv[k]) * rate;
    }
    screenMats.intel.uniforms.uHover.value = hv.intel;
    screenMats.code.uniforms.uHover.value = hv.codeVideo;
    screenMats.expo.uniforms.uHover.value = hv.expoVideo;
    for (let i = 0; i < screenMats.banners.length; i++) {
      screenMats.banners[i].uniforms.uTime.value = t;
      screenMats.banners[i].uniforms.uHover.value = hv.poster;
    }
    for (let i = 0; i < screenMats.fanEn.length; i++) {
      screenMats.fanEn[i].uniforms.uHover.value = hv.brochure;
      screenMats.fanZh[i].uniforms.uHover.value = hv.brochure;
    }
    for (let i = 0; i < screenMats.linkedin.length; i++) {
      screenMats.linkedin[i].uniforms.uHover.value = hv.linkedin;
    }
    screenMats.webDesk.uniforms.uHover.value = hv.web;
    screenMats.webMob.uniforms.uHover.value = hv.web;
    museumMats.gardenBamboo.uniforms.uTime.value = t;
    museumMats.gardenPine.uniforms.uTime.value = t;
  });

  // Zero-lag pointer handlers: never fire React hover updates while dragging the camera (e.buttons !== 0)!
  const makeHandlers = (key) => ({
    onPointerOver: (e) => {
      if (e.buttons !== 0) return;
      e.stopPropagation();
      hoveredKeyRef.current = key;
      document.body.style.cursor = "pointer";
      if (onHoverArtifact) onHoverArtifact({ key, x: e.clientX, y: e.clientY });
    },
    onPointerMove: (e) => {
      if (e.buttons !== 0) return;
      e.stopPropagation();
      if (onHoverArtifact) onHoverArtifact({ key, x: e.clientX, y: e.clientY });
    },
    onPointerOut: (e) => {
      e.stopPropagation();
      if (hoveredKeyRef.current === key) hoveredKeyRef.current = null;
      document.body.style.cursor = "grab";
      if (onHoverArtifact) onHoverArtifact(null);
    },
    onClick: (e) => {
      e.stopPropagation();
      if (e.delta > 8) return;
      if (onClickArtifact) onClickArtifact(key);
    }
  });

  const pIntel = WAYPOINTS.intel.placement;
  const pCode = WAYPOINTS.codeVideo.placement;
  const pExpo = WAYPOINTS.expoVideo.placement;
  const pPoster = WAYPOINTS.poster.placement;
  const pBrochure = WAYPOINTS.brochure.placement;
  const pLinkedin = WAYPOINTS.linkedin.placement;
  const pWeb = WAYPOINTS.web.placement;

  const fanAngles = [-1.03, -0.515, 0, 0.515, 1.03];

  // Snap Fan Bridge railing lanterns directly to the exact top vertices of hy-stone-bridge.glb so they NEVER float!
  const bridgeRailAnchors = useMemo(() => {
    const fallback = [
      { x: -3.05, y: 4.55, z: 1.72 },
      { x: 3.05, y: 4.55, z: 1.72 }
    ];
    if (!hyBridge || !hyBridge.geometry || !hyBridge.geometry.attributes.position) return fallback;
    const pos = hyBridge.geometry.attributes.position;
    const sx = 1.04, sy = 0.72, sz = 0.94;
    const sampleAnchor = (targetX) => {
      let bestY = -Infinity;
      let sumZ = 0;
      let cnt = 0;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i) * sx;
        const vy = pos.getY(i) * sy;
        const vz = pos.getZ(i) * sz;
        if (Math.abs(vx - targetX) < 0.38 && vz > 1.0) {
          if (vy > bestY) bestY = vy;
        }
      }
      if (!Number.isFinite(bestY)) return { x: targetX, y: 4.55, z: 1.72 };
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i) * sx;
        const vy = pos.getY(i) * sy;
        const vz = pos.getZ(i) * sz;
        if (Math.abs(vx - targetX) < 0.38 && vz > 1.0 && vy >= bestY - 0.14) {
          sumZ += vz;
          cnt += 1;
        }
      }
      const avgZ = cnt > 0 ? sumZ / cnt : 1.72;
      return { x: targetX, y: bestY - 0.06, z: avgZ };
    };
    return [sampleAnchor(-3.05), sampleAnchor(3.05)];
  }, [hyBridge]);

  // Chapter IV: 3 Tall Riverside Timber Banner Poles flying uniformly in the SAME wind direction (ZERO overlap!)
  // poster1: 0.548 (1.60x2.92m), poster2: 0.584 (1.80x3.08m), poster3: 0.707 (1.85x2.62m)
  const bannerPoles = [
    { x: -4.15, z: -0.35, poleH: 7.25, armDir: 1, w: 1.60, h: 2.92, mat: screenMats.banners[0], yaw: 0.0 },
    { x: -1.20, z: -0.35, poleH: 8.45, armDir: 1, w: 1.80, h: 3.08, mat: screenMats.banners[1], yaw: 0.0 },
    { x:  1.95, z: -0.35, poleH: 7.55, armDir: 1, w: 1.85, h: 2.62, mat: screenMats.banners[2], yaw: 0.0 }
  ];

  // Chapter VI: 3 Suspended Square Suzhou Lantern Frames aligned to the 3 central bays of hy-corridor-bridge.glb!
  const corridorLanterns = [
    { x: -2.40, mat: screenMats.linkedin[0] },
    { x:  0.00, mat: screenMats.linkedin[1] },
    { x:  2.40, mat: screenMats.linkedin[2] }
  ];

  return (
    <group ref={exhibitsGroupRef} name="SevenInteractiveExhibits">
      {/* ===================================================================== */}
      {/* CHAPTER I: 临水两仪亭 — 正面朝向开篇广场（无码头）+ 右间嵌数据面板Demo */}
      {/* ===================================================================== */}
      <group position={[pIntel.x, 0.89, pIntel.z]} rotation={[0, pIntel.rotY, 0]}>
        <ExhibitHitProxy size={[9.0, 7.2, 5.4]} position={[0, 3.6, 0.1]} handlers={makeHandlers("intel")} />
        <ExhibitVisualCue position={[0, 7.6, 0]} glyph="察" accent="#5d8580" phase={0.0} scale={1.85} />
        <group scale={0.92}>
          {hyExhibitPavilion ? (
            <mesh geometry={hyExhibitPavilion.geometry} material={hyExhibitPavilion.material} raycast={NO_RAYCAST} />
          ) : (
            <BlenderGroup parts={kits.pavilion} materials={mats} scale={0.78} />
          )}
          {/* Flush-mounted Peer Media Monitor Data Dashboard Demo inlaid directly inside the right carved wood board! */}
          <group position={[1.19, 2.78, 1.72]}>
            <SuzhouWoodFrame
              width={2.96}
              height={1.79}
              border={0.045}
              matPad={0.024}
              depth={0.048}
              woodMat={accentMats.rosewood}
              silkMat={accentMats.darkTimber}
            />
            <mesh position={[0, 0, 0.028]} material={screenMats.intel} raycast={NO_RAYCAST}>
              <planeGeometry args={[2.96, 1.79]} />
            </mesh>
          </group>
          {/* Subtle warm interior lantern tucked under left walk-through bay eave */}
          <group position={[-1.92, 3.68, 1.56]}>
            <mesh position={[0, 0.24, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.015, 0.015, 0.34, 5]} />
            </mesh>
            <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.14, 0.12, 0.30, 6]} />
            </mesh>
            <sprite scale={[1.55, 1.55, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
          </group>
          {/* Twin anchored hexagonal warm palace lanterns under left & right front upturned eaves */}
          {[-2.72, 2.72].map((lx, i) => (
            <group key={i} position={[lx, 4.02, 1.72]}>
              <mesh position={[0, 0.25, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.014, 0.014, 0.36, 5]} />
              </mesh>
              <mesh position={[0, 0.17, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.17, 0.16, 0.04, 6]} />
              </mesh>
              <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.15, 0.13, 0.32, 6]} />
              </mesh>
              <mesh position={[0, -0.17, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.14, 0.12, 0.04, 6]} />
              </mesh>
              <mesh position={[0, -0.29, 0]} material={accentMats.crimson} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.018, 0.032, 0.20, 5]} />
              </mesh>
              <sprite scale={[1.95, 1.95, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
            </group>
          ))}
          {/* Short-range warm amber PointLight illuminating wet pavilion columns & stone steps */}
          <pointLight position={[0, 3.2, 1.2]} color="#ffa244" intensity={5.1} distance={12.0} decay={2} />
        </group>
      </group>

      {/* ===================================================================== */}
      {/* CHAPTER II: 临崖浑天仪 — 极简八角观星青石台 + 三环青铜浑天仪           */}
      {/* ===================================================================== */}
      <group position={[pCode.x, 0.36, pCode.z]} rotation={[0, pCode.rotY, 0]}>
        <ExhibitHitProxy size={[6.6, 5.6, 6.6]} position={[0, 3.0, 0]} handlers={makeHandlers("codeVideo")} />
        <ExhibitVisualCue position={[0, 6.4, 0]} glyph="码" accent="#54738e" phase={0.9} scale={1.85} />
        {/* Clean two-tier octagonal mossy bluestone observatory plinth (no noisy mini-fence posts!) */}
        <mesh position={[0, 0.16, 0]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[3.45, 3.85, 1.32, 8]} />
        </mesh>
        <mesh position={[0, 0.88, 0]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[2.75, 2.95, 0.24, 8]} />
        </mesh>
        <mesh position={[0, 1.06, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.92, 1.16, 0.24, 8]} />
        </mesh>
        <mesh position={[0, 1.92, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.085, 0.12, 1.58, 8]} />
        </mesh>

        {/* Rotating 3-ring antique bronze Armillary Sphere + slender bronze-framed 16:9 screen */}
        <group position={[0, 3.30, 0]}>
          <mesh ref={ring1Ref} material={accentMats.bronze} raycast={NO_RAYCAST}>
            <torusGeometry args={[2.18, 0.072, 10, 42]} />
          </mesh>
          <mesh ref={ring2Ref} material={accentMats.bronze} rotation={[0.6, 0.4, 0]} raycast={NO_RAYCAST}>
            <torusGeometry args={[1.88, 0.060, 10, 38]} />
          </mesh>
          <mesh ref={ring3Ref} material={accentMats.bronze} rotation={[1.2, 0.2, 0.8]} raycast={NO_RAYCAST}>
            <torusGeometry args={[1.56, 0.048, 8, 32]} />
          </mesh>
          <SuzhouWoodFrame
            width={2.24}
            height={1.26}
            border={0.052}
            matPad={0.035}
            depth={0.065}
            woodMat={accentMats.bronze}
            silkMat={accentMats.darkTimber}
          />
          <mesh position={[0, 0, 0.038]} material={screenMats.code} raycast={NO_RAYCAST}>
            <planeGeometry args={[2.24, 1.26]} />
          </mesh>
          <mesh position={[0, 0, -0.038]} rotation={[0, Math.PI, 0]} material={screenMats.code} raycast={NO_RAYCAST}>
            <planeGeometry args={[2.24, 1.26]} />
          </mesh>
        </group>

        {/* Pair of suspended warm palace lanterns hanging from tall bronze observatory lamp brackets (non-grounded!) */}
        {[-2.55, 2.55].map((lx, i) => {
          const armDir = lx < 0 ? 1 : -1;
          return (
            <group key={i} position={[lx, 0.88, 1.15]}>
              {/* Slender bronze lamp post rising from stone terrace */}
              <mesh position={[0, 1.65, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.045, 0.068, 3.30, 8]} />
              </mesh>
              {/* Cantilevered bronze hanging arm */}
              <mesh position={[armDir * 0.34, 3.24, 0]} rotation={[0, 0, Math.PI * 0.5]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.028, 0.036, 0.72, 6]} />
              </mesh>
              {/* Hanging cord + hexagonal palace lantern + warm glow sprite */}
              <group position={[armDir * 0.62, 2.74, 0]}>
                <mesh position={[0, 0.34, 0]} material={accentMats.darkTimber} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.014, 0.014, 0.36, 6]} />
                </mesh>
                <mesh position={[0, 0.18, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                  <coneGeometry args={[0.22, 0.12, 6]} />
                </mesh>
                <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.16, 0.13, 0.32, 6]} />
                </mesh>
                <mesh position={[0, -0.20, 0]} material={accentMats.crimson} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.02, 0.04, 0.16, 6]} />
                </mesh>
                <sprite scale={[1.95, 1.95, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
              </group>
            </group>
          );
        })}
        <pointLight position={[0, 3.6, 1.25]} color="#ffa244" intensity={5.1} distance={13.0} decay={2} />
      </group>

      {/* ===================================================================== */}
      {/* CHAPTER III: 临水古戏台 — 混元精建独立苏式古戏台 + 白墙平嵌影戏背幕    */}
      {/* ===================================================================== */}
      <group position={[pExpo.x, 0.86, pExpo.z]} rotation={[0, pExpo.rotY, 0]}>
        <ExhibitHitProxy size={[8.0, 7.8, 6.4]} position={[0, 3.8, 0]} handlers={makeHandlers("expoVideo")} />
        <ExhibitVisualCue position={[0, 8.2, 0]} glyph="映" accent="#c88b48" phase={1.8} scale={1.9} />
        {/* Grounded mossy bluestone plinth skirt anchoring stage stairs seamlessly into canal bank */}
        <mesh position={[0, -0.82, 0.0]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <boxGeometry args={[7.5, 1.72, 5.8]} />
        </mesh>
        <group scale={0.92}>
          {hyOperaStage && (
            <mesh geometry={hyOperaStage.geometry} material={hyOperaStage.material} raycast={NO_RAYCAST} />
          )}
          {/* Exact 16:9 CPHI shadow-play screen (3.36 x 1.89m) mounted FLUSH against the measured flat white back wall! */}
          <group position={[0.0, 3.29, -1.88]}>
            <SuzhouWoodFrame
              width={3.36}
              height={1.89}
              border={0.075}
              matPad={0.042}
              depth={0.06}
              woodMat={accentMats.rosewood}
              silkMat={accentMats.silkMount}
            />
            <mesh position={[0, 0, 0.036]} material={screenMats.expo} raycast={NO_RAYCAST}>
              <planeGeometry args={[3.36, 1.89]} />
            </mesh>
          </group>
          {/* Twin restrained warm silk lanterns tucked beneath front stage lintel beam */}
          {[-2.02, 2.02].map((lx, i) => (
            <group key={i} position={[lx, 4.18, 1.78]}>
              <mesh position={[0, 0.24, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.015, 0.015, 0.34, 5]} />
              </mesh>
              <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.15, 0.13, 0.32, 6]} />
              </mesh>
              <sprite scale={[1.95, 1.95, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
            </group>
          ))}
          <pointLight position={[0, 3.6, 1.5]} color="#ffa244" intensity={5.1} distance={12.0} decay={2} />
        </group>
      </group>

      {/* ===================================================================== */}
      {/* CHAPTER IV: 水畔高幡阵 — 临水青石码头 + 三根高低错落古木高杆垂幡       */}
      {/*   (Zero crammed pavilion! Wind-billowing silk guild banners by water!) */}
      {/* ===================================================================== */}
      <group position={[pPoster.x, 0.0, pPoster.z]} rotation={[0, pPoster.rotY, 0]}>
        <ExhibitHitProxy size={[9.6, 8.8, 4.2]} position={[0, 4.6, 0.2]} handlers={makeHandlers("poster")} />
        <ExhibitVisualCue position={[0, 9.2, 0]} glyph="绘" accent="#b24b42" phase={2.7} scale={1.9} />

        {/* Clean waterside carved bluestone quay terrace stepping cleanly into canal water */}
        <mesh position={[0, 0.18, 0.15]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <boxGeometry args={[9.4, 1.95, 3.8]} />
        </mesh>
        <mesh position={[0, 1.18, 0.15]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <boxGeometry args={[9.65, 0.12, 4.05]} />
        </mesh>
        {/* Waterside descending bluestone jetty steps */}
        <mesh position={[0, 0.72, 2.28]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <boxGeometry args={[3.4, 0.28, 0.56]} />
        </mesh>
        <mesh position={[0, 0.36, 2.68]} material={ancientStoneMat} raycast={NO_RAYCAST}>
          <boxGeometry args={[3.4, 0.28, 0.56]} />
        </mesh>

        {/* 3 Staggered Tall Timber Banner Poles + Flowing Vertical Silk CPHI Banners */}
        {bannerPoles.map((bp, i) => {
          const poleBaseY = 1.24;
          const poleTopY = poleBaseY + bp.poleH;
          const armLen = bp.w + 0.58;
          const bannerCenterX = bp.armDir * (armLen * 0.52);
          const bannerCenterY = poleTopY - 0.38 - bp.h * 0.5;
          return (
            <group key={i} position={[bp.x, 0, bp.z]} rotation={[0, bp.yaw, 0]}>
              {/* Carved octagonal bluestone drum plinth (抱鼓石础) */}
              <mesh position={[0, poleBaseY + 0.34, 0]} material={ancientStoneMat} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.34, 0.44, 0.68, 8]} />
              </mesh>
              {/* Flanking twin wooden夹杆石 clamp-posts bracing the tall pole */}
              {[-0.22, 0.22].map((sx, j) => (
                <mesh key={j} position={[sx, poleBaseY + 0.96, 0]} material={ancientStoneMat} raycast={NO_RAYCAST}>
                  <boxGeometry args={[0.10, 1.28, 0.18]} />
                </mesh>
              ))}
              {/* Tall tapered weathered dark-timber flagpole */}
              <mesh position={[0, poleBaseY + bp.poleH * 0.5, 0]} material={accentMats.rosewood} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.075, 0.125, bp.poleH, 10]} />
              </mesh>
              {/* Antique bronze finial spear-tip at flagpole crown */}
              <mesh position={[0, poleTopY + 0.26, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <coneGeometry args={[0.11, 0.52, 8]} />
              </mesh>
              <mesh position={[0, poleTopY - 0.04, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <sphereGeometry args={[0.12, 8, 8]} />
              </mesh>

              {/* Horizontal cantilevered rosewood cross-arm (挑杆) + diagonal bracket */}
              <mesh
                position={[bannerCenterX, poleTopY - 0.34, 0]}
                rotation={[0, 0, Math.PI * 0.5]}
                material={accentMats.rosewood}
                raycast={NO_RAYCAST}
              >
                <cylinderGeometry args={[0.045, 0.055, armLen, 8]} />
              </mesh>
              <mesh
                position={[bp.armDir * (armLen + 0.06), poleTopY - 0.34, 0]}
                material={accentMats.bronze}
                raycast={NO_RAYCAST}
              >
                <sphereGeometry args={[0.075, 8, 8]} />
              </mesh>
              {/* Diagonal timber brace under cross-arm */}
              <mesh
                position={[bp.armDir * 0.44, poleTopY - 0.72, 0]}
                rotation={[0, 0, bp.armDir * -0.75]}
                material={accentMats.darkTimber}
                raycast={NO_RAYCAST}
              >
                <cylinderGeometry args={[0.032, 0.036, 1.15, 6]} />
              </mesh>

              {/* Subdivided Wind-Billowing Vertical Silk Poster Banner (10x18 segs for smooth breeze waves!) */}
              <mesh
                position={[bannerCenterX, bannerCenterY, 0.03]}
                material={bp.mat}
                raycast={NO_RAYCAST}
              >
                <planeGeometry args={[bp.w, bp.h, 10, 18]} />
              </mesh>

              {/* Suspended warm hexagonal palace lantern hanging cleanly from banner pole cross-arm tip */}
              <group position={[bp.armDir * (armLen - 0.04), poleTopY - 0.86, 0]}>
                <mesh position={[0, 0.34, 0]} material={accentMats.darkTimber} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.015, 0.015, 0.38, 6]} />
                </mesh>
                <mesh position={[0, 0.18, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                  <coneGeometry args={[0.23, 0.12, 6]} />
                </mesh>
                <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.17, 0.14, 0.34, 6]} />
                </mesh>
                <mesh position={[0, -0.24, 0]} material={accentMats.crimson} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.02, 0.042, 0.24, 6]} />
                </mesh>
                <sprite scale={[1.95, 1.95, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
              </group>
            </group>
          );
        })}

        {/* Elevated warm PointLight matching the 3 suspended banner-pole lanterns */}
        <pointLight position={[0, 5.2, 0.9]} color="#ffa244" intensity={5.1} distance={14.0} decay={2} />
      </group>

      {/* ===================================================================== */}
      {/* CHAPTER V: 白石桥五叶木骨折扇 — 压低桥拱(0.72x) + 桥冠五叶真梯形折扇   */}
      {/* ===================================================================== */}
      <group position={[pBrochure.x, -0.35, pBrochure.z]} rotation={[0, pBrochure.rotY, 0]}>
        <ExhibitHitProxy size={[8.5, 4.4, 4.8]} position={[0, 6.2, 0]} handlers={makeHandlers("brochure")} />
        <ExhibitVisualCue position={[0, 8.9, 0]} glyph="扇" accent="#c29950" phase={3.6} scale={1.95} />
        {hyBridge ? (
          <mesh geometry={hyBridge.geometry} material={hyBridge.material} scale={[1.04, 0.72, 0.94]} raycast={NO_RAYCAST} />
        ) : (
          <BlenderGroup parts={kits.stoneBridge} materials={mats} scale={[1.06, 0.75, 0.94]} />
        )}

        <group position={[0, 5.02, 0]} scale={0.86}>
          <mesh position={[0, 0.16, 0]} material={ancientStoneMat} raycast={NO_RAYCAST}>
            <boxGeometry args={[2.25, 0.32, 0.68]} />
          </mesh>
          <mesh position={[0, 0.38, 0]} material={accentMats.rosewood} raycast={NO_RAYCAST}>
            <boxGeometry args={[1.55, 0.16, 0.38]} />
          </mesh>

          <group ref={fanRotorRef} position={[0, 0.62, 0]}>
            <mesh rotation={[Math.PI * 0.5, 0, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.12, 0.12, 0.20, 12]} />
            </mesh>

            {[-1.31, 1.31].map((ang, i) => (
              <mesh
                key={i}
                position={[Math.sin(ang) * 1.34, Math.cos(ang) * 1.34, 0]}
                rotation={[0, 0, -ang]}
                material={accentMats.rosewood}
                raycast={NO_RAYCAST}
              >
                <boxGeometry args={[0.10, 2.72, 0.06]} />
              </mesh>
            ))}

            {fanAngles.map((ang, idx) => {
              const zOff = idx % 2 === 0 ? 0.015 : -0.015;
              return (
                <group key={idx} position={[0, 0, zOff]} rotation={[0, 0, -ang]}>
                  <mesh position={[0, 0.72, -0.012]} material={accentMats.bambooRib} raycast={NO_RAYCAST}>
                    <boxGeometry args={[0.045, 1.44, 0.024]} />
                  </mesh>
                  <mesh geometry={fanLeafGeo} position={[0, 0, 0.012]} material={screenMats.fanEn[idx]} raycast={NO_RAYCAST} />
                  <mesh
                    geometry={fanLeafGeo}
                    position={[0, 0, -0.012]}
                    rotation={[0, Math.PI, 0]}
                    material={screenMats.fanZh[idx]}
                    raycast={NO_RAYCAST}
                  />
                </group>
              );
            })}
          </group>
        </group>

        {/* Twin compact bronze railing-mounted hanging palace lanterns snapped to exact stone railing vertices (ZERO float!) */}
        {bridgeRailAnchors.map((pt, i) => {
          const armDir = pt.x < 0 ? 1 : -1;
          return (
            <group key={i} position={[pt.x, pt.y, pt.z]}>
              {/* Bronze clamp collar seated flush & embedded 6cm into the stone railing top */}
              <mesh position={[0, -0.02, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.105, 0.12, 0.22, 8]} />
              </mesh>
              {/* Compact vertical bronze stem rising cleanly from inside the collar */}
              <mesh position={[0, 0.62, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.032, 0.044, 1.32, 8]} />
              </mesh>
              {/* Short horizontal bronze hanging arm */}
              <mesh position={[armDir * 0.28, 1.24, 0]} rotation={[0, 0, Math.PI * 0.5]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.022, 0.028, 0.58, 6]} />
              </mesh>
              {/* Suspended warm hexagonal palace lantern hanging cleanly from the arm */}
              <group position={[armDir * 0.50, 0.78, 0]}>
                <mesh position={[0, 0.31, 0]} material={accentMats.darkTimber} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.014, 0.014, 0.34, 6]} />
                </mesh>
                <mesh position={[0, 0.17, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                  <coneGeometry args={[0.21, 0.11, 6]} />
                </mesh>
                <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.155, 0.125, 0.30, 6]} />
                </mesh>
                <mesh position={[0, -0.19, 0]} material={accentMats.crimson} raycast={NO_RAYCAST}>
                  <cylinderGeometry args={[0.018, 0.038, 0.15, 6]} />
                </mesh>
                <sprite scale={[1.95, 1.95, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
              </group>
            </group>
          );
        })}
        <pointLight position={[0, 6.7, 1.55]} color="#ffa244" intensity={5.1} distance={13.0} decay={2} />
      </group>

      {/* ===================================================================== */}
      {/* CHAPTER VI: 飞鸿廊桥 — 300年古朴卷棚顶廊桥（修补直棂美人靠+入水石墩）+ 悬灯画 */}
      {/* ===================================================================== */}
      <group position={[pLinkedin.x, 0.0, pLinkedin.z]} rotation={[0, pLinkedin.rotY, 0]}>
        <ExhibitHitProxy size={[15.5, 5.8, 4.6]} position={[0, 4.0, 0]} handlers={makeHandlers("linkedin")} />
        <ExhibitVisualCue position={[0, 7.6, 0]} glyph="鸿" accent="#5a8174" phase={4.5} scale={2.0} />
        {hyCorridorBridge ? (
          <mesh
            position={[0, 0.92, 0]}
            scale={[0.92, 1.0, 1.0]}
            geometry={hyCorridorBridge.geometry}
            material={hyCorridorBridge.material}
            raycast={NO_RAYCAST}
          />
        ) : (
          <BlenderGroup parts={kits.corridorBridge} materials={mats} scale={[1.02, 0.78, 0.90]} />
        )}

        {/* 4 gentle swaying antique bronze eave wind-chimes (古铜风铎) under the 4 upturned flying eaves */}
        {[
          [-7.35, 5.62,  1.88],
          [ 7.35, 5.62,  1.88],
          [-7.35, 5.62, -1.88],
          [ 7.35, 5.62, -1.88]
        ].map(([cx, cy, cz], idx) => (
          <group
            key={idx}
            ref={(el) => {
              chimesRef.current[idx] = el;
            }}
            position={[cx, cy, cz]}
          >
            <mesh position={[0, -0.22, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.018, 0.018, 0.44, 5]} />
            </mesh>
            <mesh position={[0, -0.52, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
              <coneGeometry args={[0.15, 0.30, 8]} />
            </mesh>
            <mesh position={[0, -0.80, 0]} material={accentMats.crimson} raycast={NO_RAYCAST}>
              <boxGeometry args={[0.065, 0.32, 0.02]} />
            </mesh>
          </group>
        ))}

        {/* 3 Suspended 1:1 Square Suzhou Wooden Lantern Art Frames aligned cleanly inside the 3 central bays */}
        {corridorLanterns.map((cl, i) => (
          <group key={i} position={[cl.x, 4.46, 0.0]} scale={0.72}>
            {/* Twin slender bronze suspension rods connecting frame top to upper bridge ceiling beam */}
            {[-0.58, 0.58].map((rx, j) => (
              <mesh key={j} position={[rx, 1.06, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.020, 0.020, 0.62, 6]} />
              </mesh>
            ))}
            <SuzhouWoodFrame
              width={1.42}
              height={1.42}
              border={0.072}
              matPad={0.048}
              depth={0.11}
              woodMat={accentMats.rosewood}
              silkMat={accentMats.silkMount}
            />
            <mesh position={[0, 0, 0.060]} material={cl.mat} raycast={NO_RAYCAST}>
              <planeGeometry args={[1.42, 1.42]} />
            </mesh>
            <mesh position={[0, 0, -0.060]} rotation={[0, Math.PI, 0]} material={cl.mat} raycast={NO_RAYCAST}>
              <planeGeometry args={[1.42, 1.42]} />
            </mesh>
            {/* Subtle crimson lantern silk tassel hanging cleanly beneath */}
            <mesh position={[0, -0.94, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.025, 0.045, 0.14, 6]} />
            </mesh>
            <mesh position={[0, -1.12, 0]} material={accentMats.crimson} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.020, 0.040, 0.20, 6]} />
            </mesh>
          </group>
        ))}

        {/* Twin anchored warm hexagonal corridor-eave lanterns + restrained PointLight */}
        {[-3.85, 3.85].map((lx, i) => (
          <group key={i} position={[lx, 4.82, 1.78]}>
            <mesh position={[0, 0.26, 0]} material={accentMats.bronze} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.015, 0.015, 0.36, 5]} />
            </mesh>
            <mesh material={accentMats.lantern} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.15, 0.13, 0.30, 6]} />
            </mesh>
            <sprite scale={[1.95, 1.95, 1]} material={accentMats.lanternGlow} raycast={NO_RAYCAST} />
          </group>
        ))}
        <pointLight position={[0, 4.1, 0.8]} color="#ffa244" intensity={5.1} distance={12.0} decay={2} />
      </group>

      {/* ===================================================================== */}
      {/* CHAPTER VII: 湖心水镜轩 — Blender 精建贝聿铭苏博风现代苏式水轩          */}
      {/*   Desktop & Mobile website views sit FLUSH inside architectural glass  */}
      {/*   curtain bays (2,324 tris, 38 KB Draco GLB — 30x lighter than tower!) */}
      {/* ===================================================================== */}
      <group position={[pWeb.x, 0.0, pWeb.z]} rotation={[0, pWeb.rotY, 0]}>
        <ExhibitHitProxy size={[19.5, 12.2, 13.5]} position={[0, 6.2, 0.0]} handlers={makeHandlers("web")} />
        <ExhibitVisualCue position={[0, 12.6, 0]} glyph="镜" accent="#7994a0" phase={5.4} scale={2.25} />

        <group scale={1.06}>
          {/* Photo-faithful Suzhou Museum: Double-tiered translucent octagonal glass water pavilion + white gallery wings! */}
          <BlenderGroup parts={kits.museumHall} materials={museumMats} />

          {/* Center-Left Main Gallery Glass Portal: exact 1.722 Desktop Website view (4.30 x 2.50m, 100% unobstructed!) */}
          <mesh position={[-2.10, 3.30, -3.32]} material={screenMats.webDesk} raycast={NO_RAYCAST}>
            <planeGeometry args={[4.30, 2.50]} />
          </mesh>
          <mesh position={[-2.10, 3.30, -3.22]} material={accentMats.museumGlass} raycast={NO_RAYCAST}>
            <planeGeometry args={[4.34, 2.54]} />
          </mesh>

          {/* Left Stepped White Wing Tall Gallery Window: exact 0.613 Mobile Website view (1.48 x 2.42m, beside Desktop!) */}
          <mesh position={[-7.65, 3.26, -3.52]} material={screenMats.webMob} raycast={NO_RAYCAST}>
            <planeGeometry args={[1.48, 2.42]} />
          </mesh>
          <mesh position={[-7.65, 3.26, -3.42]} material={accentMats.museumGlass} raycast={NO_RAYCAST}>
            <planeGeometry args={[1.52, 2.46]} />
          </mesh>

          {/* Organic Lakeside Courtyard Trees & Bamboo flanking strictly outside both website portals & right glass pavilion! */}
          {[
            { pos: [-11.8, 1.35,  1.2], w: 4.4, h: 5.0, mat: museumMats.gardenPine },
            { pos: [-10.8, 1.25, -2.0], w: 3.2, h: 4.6, mat: museumMats.gardenBamboo },
            { pos: [  1.6, 1.30, -2.2], w: 3.0, h: 4.4, mat: museumMats.gardenBamboo },
            { pos: [ 11.9, 1.35,  1.4], w: 4.0, h: 4.8, mat: museumMats.gardenPine },
            { pos: [ 11.2, 1.25, -2.4], w: 3.2, h: 4.7, mat: museumMats.gardenBamboo }
          ].map((tr, idx) => (
            <group key={idx} position={tr.pos} rotation={[0, idx * 0.9, 0]}>
              <mesh position={[0, tr.h * 0.5, 0]} material={tr.mat} raycast={NO_RAYCAST}>
                <planeGeometry args={[tr.w, tr.h]} />
              </mesh>
              <mesh position={[0, tr.h * 0.5, 0]} rotation={[0, Math.PI * 0.52, 0]} material={tr.mat} raycast={NO_RAYCAST}>
                <planeGeometry args={[tr.w, tr.h]} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

export default React.memo(SevenExhibits);

