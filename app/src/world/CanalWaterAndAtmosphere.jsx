import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { createCanalWaterMaterial, createGpuDrizzleMaterial } from "./shaders";
import { CRUISING_BOAT_STATES } from "./riverMath";

const TEXTURE_MATRIX_BIAS = new THREE.Matrix4().set(
  0.5, 0.0, 0.0, 0.5,
  0.0, 0.5, 0.0, 0.5,
  0.0, 0.0, 0.5, 0.5,
  0.0, 0.0, 0.0, 1.0
);

/**
 * Canal Water with Adaptive Real-Time Planar Mirror Reflection, Dual-Scrolling Ripple Normal Map,
 * Zero-Geometry Cruising Boat V-Wakes, and 100% GPU Suzhou Drizzle.
 */
export default function CanalWaterAndAtmosphere({ quality }) {
  const { gl, scene, camera } = useThree();
  const waterRef = useRef();
  const reflStateRef = useRef({
    lastPos: new THREE.Vector3(999, 999, 999),
    lastQuat: new THREE.Quaternion(),
    lastMoveT: -10,
    lastRenderT: -10
  });

  const waterMat = useMemo(() => createCanalWaterMaterial(null), []);
  const drizzleMat = useMemo(() => createGpuDrizzleMaterial(), []);

  // Load seamless 256x256 fine canal water ripple normal map non-blocking
  useEffect(() => {
    let disposed = false;
    let loadedTex = null;
    const loader = new THREE.TextureLoader();
    loader.load("assets/textures/jiangnan/water_ripple_normal.webp", (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      loadedTex = tex;
      waterMat.uniforms.uNormalMap.value = tex;
      waterMat.uniforms.uHasNormalMap.value = 1.0;
    });
    return () => {
      disposed = true;
      if (loadedTex) loadedTex.dispose();
    };
  }, [waterMat]);

  useEffect(() => {
    return () => {
      waterMat.dispose();
      drizzleMat.dispose();
    };
  }, [waterMat, drizzleMat]);

  // Real-time planar reflection target: Layer-1 + far=135m filtered
  const reflectSetup = useMemo(() => {
    if (quality === "low") return null;
    const size = quality === "high" ? 384 : 256;
    const rt = new THREE.WebGLRenderTarget(size, size, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true,
      stencilBuffer: false
    });
    const virtualCam = new THREE.PerspectiveCamera();
    virtualCam.layers.set(1);
    const lookDir = new THREE.Vector3();
    const target = new THREE.Vector3();
    const up = new THREE.Vector3();
    const reflMatrix = new THREE.Matrix4();
    return { rt, virtualCam, lookDir, target, up, reflMatrix };
  }, [quality]);

  useEffect(() => {
    reflStateRef.current.lastPos.set(999, 999, 999);
    reflStateRef.current.lastRenderT = -10;
    if (reflectSetup) {
      waterMat.uniforms.uReflectMap.value = reflectSetup.rt.texture;
      waterMat.uniforms.uUseReflect.value = 1.0;
    } else {
      waterMat.uniforms.uReflectMap.value = null;
      waterMat.uniforms.uUseReflect.value = 0.0;
    }
    return () => {
      if (reflectSetup) reflectSetup.rt.dispose();
    };
  }, [reflectSetup, waterMat]);

  // 100% GPU instanced hair-fine Suzhou slanted drizzle (single draw call, poetic silk-thin threads, zero CPU cost!)
  const drizzleCount = quality === "high" ? 1550 : quality === "medium" ? 1000 : 520;
  const drizzleGeo = useMemo(() => {
    const base = new THREE.PlaneGeometry(0.014, 1.15);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.attributes.position = base.attributes.position;
    geo.attributes.uv = base.attributes.uv;

    const offsets = new Float32Array(drizzleCount * 3);
    const speeds = new Float32Array(drizzleCount);
    for (let i = 0; i < drizzleCount; i++) {
      offsets[i * 3 + 0] = (Math.random() - 0.5) * 30;
      offsets[i * 3 + 1] = Math.random() * 18;
      offsets[i * 3 + 2] = (Math.random() - 0.5) * 30;
      speeds[i] = 8.4 + Math.random() * 4.8;
    }
    geo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 3));
    geo.setAttribute("aSpeed", new THREE.InstancedBufferAttribute(speeds, 1));
    geo.instanceCount = drizzleCount;
    base.dispose();
    return geo;
  }, [drizzleCount]);

  useEffect(() => () => drizzleGeo.dispose(), [drizzleGeo]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    waterMat.uniforms.uTime.value = t;
    drizzleMat.uniforms.uTime.value = t;
    drizzleMat.uniforms.uCamPos.value.copy(camera.position);

    // Sync live cruising Wupeng boat world positions & heading directions for zero-geometry V-wakes
    const uBoats = waterMat.uniforms.uBoatPos.value;
    for (let i = 0; i < uBoats.length; i++) {
      const b = CRUISING_BOAT_STATES[i];
      if (b && b.active) {
        uBoats[i].set(b.x, b.z, b.dirX, b.dirZ);
      } else {
        uBoats[i].set(0, 999, 0, -1);
      }
    }

    if (!reflectSetup || !waterRef.current) return;
    const rs = reflStateRef.current;
    const camMoved =
      rs.lastPos.distanceToSquared(camera.position) > 1e-6 ||
      Math.abs(rs.lastQuat.dot(camera.quaternion)) < 0.9999995;
    if (camMoved) {
      rs.lastPos.copy(camera.position);
      rs.lastQuat.copy(camera.quaternion);
      rs.lastMoveT = t;
    }
    // Full-rate planar reflection while camera moves; smoothly pace to ~30 Hz when idle (> 0.45s)
    // so cruising boats & swaying willows stay fluid while cutting idle reflection GPU cost by 50-75%.
    if (!camMoved && t - rs.lastMoveT > 0.45 && t - rs.lastRenderT < 0.032) {
      return;
    }
    rs.lastRenderT = t;

    const { rt, virtualCam, lookDir, target, up, reflMatrix } = reflectSetup;

    virtualCam.fov = camera.fov;
    virtualCam.aspect = camera.aspect;
    virtualCam.near = camera.near;
    virtualCam.far = Math.min(camera.far, quality === "high" ? 135 : 118);
    virtualCam.updateProjectionMatrix();

    virtualCam.position.set(camera.position.x, -camera.position.y, camera.position.z);
    camera.getWorldDirection(lookDir);
    target.copy(camera.position).add(lookDir);
    target.y = -target.y;

    up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    up.y = -up.y;
    virtualCam.up.copy(up);
    virtualCam.lookAt(target);
    virtualCam.updateMatrixWorld();
    virtualCam.updateMatrixWorld(true);

    reflMatrix.copy(TEXTURE_MATRIX_BIAS);
    reflMatrix.multiply(virtualCam.projectionMatrix);
    reflMatrix.multiply(virtualCam.matrixWorldInverse);
    waterMat.uniforms.uReflectMatrix.value.copy(reflMatrix);

    waterRef.current.visible = false;
    const prevTarget = gl.getRenderTarget();
    gl.setRenderTarget(rt);
    gl.clear();
    gl.render(scene, virtualCam);
    gl.setRenderTarget(prevTarget);
    waterRef.current.visible = true;
  });

  return (
    <group name="CanalWaterAndRain">
      <mesh
        ref={waterRef}
        rotation={[-Math.PI * 0.5, 0, 0]}
        position={[0, 0, -65]}
        material={waterMat}
        renderOrder={1}
      >
        <planeGeometry args={[360, 640, 1, 1]} />
      </mesh>
      <mesh
        geometry={drizzleGeo}
        material={drizzleMat}
        frustumCulled={false}
        renderOrder={7}
      />
    </group>
  );
}
