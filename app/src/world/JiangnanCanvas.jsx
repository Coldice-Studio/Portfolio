import React, {
  Suspense,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor, useProgress } from "@react-three/drei";
import { ARTIFACT_ORDER } from "../data/portfolioData";
import { WAYPOINTS, getBankGroundHeight, riverCenterX } from "./riverMath";
import TaihuHills from "./TaihuHills";
import SuzhouVillage from "./SuzhouVillage";
import SevenExhibits from "./SevenExhibits";
import CanalWaterAndAtmosphere from "./CanalWaterAndAtmosphere";

/**
 * Smooth 360° Free Orbit + Zoom + FlyTo + River Cruise + Aerial Overview Camera Rig
 * Includes smooth ground/water floor clamping so the camera never clips below y = 1.6m.
 */
function CameraController({
  ctrlRef,
  scrollEntered,
  onWaypointChange,
  onCruiseChange,
  onOverviewChange,
  onReady
}) {
  const { camera, gl } = useThree();

  const stateRef = useRef({
    currentPos: new THREE.Vector3(...WAYPOINTS.vista.pos),
    currentTarget: new THREE.Vector3(...WAYPOINTS.vista.target),
    goalPos: new THREE.Vector3(...WAYPOINTS.vista.pos),
    goalTarget: new THREE.Vector3(...WAYPOINTS.vista.target),
    isFlying: false,
    isCruise: false,
    isOverview: false,
    cruiseT: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    orbitYaw: 0,
    orbitPitch: 0,
    orbitRadius: 48
  });

  const isPortraitViewport = () =>
    typeof window !== "undefined" && window.innerHeight > window.innerWidth;

  const getMaxOrbitRadius = () => (isPortraitViewport() ? 360.0 : 280.0);

  // Portrait-adaptive FOV: keeps 42° on landscape desktop, smoothly widens up to 64° on tall portrait phones
  // so the horizontal view isn't cropped like a telephoto lens!
  useEffect(() => {
    const syncResponsiveFov = () => {
      if (typeof window === "undefined") return;
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const nextFov =
        aspect < 1.0
          ? Math.min(64, Math.max(44, Math.round(42 / Math.pow(aspect, 0.50))))
          : 42;
      if (Math.abs(camera.fov - nextFov) > 0.5) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    };
    syncResponsiveFov();
    window.addEventListener("resize", syncResponsiveFov);
    window.addEventListener("orientationchange", syncResponsiveFov);
    return () => {
      window.removeEventListener("resize", syncResponsiveFov);
      window.removeEventListener("orientationchange", syncResponsiveFov);
    };
  }, [camera]);

  // Sync spherical orbit state from current camera -> target vector
  const syncOrbitFromVectors = () => {
    const s = stateRef.current;
    const offset = s.goalPos.clone().sub(s.goalTarget);
    s.orbitRadius = Math.max(8, Math.min(getMaxOrbitRadius(), offset.length()));
    s.orbitYaw = Math.atan2(offset.x, offset.z);
    s.orbitPitch = Math.asin(Math.max(-0.92, Math.min(0.92, offset.y / s.orbitRadius)));
  };

  // Keep camera strictly inside the scenic canal/town bowl while allowing wide full-town aerial & frontal zoom-out!
  const clampCameraInValley = (pos) => {
    const altT = Math.max(0, Math.min(1, (pos.y - 10.0) / 60.0));
    const portraitBoost = isPortraitViewport() ? 1.35 : 1.0;
    const minZ = -90.0 - altT * 130.0 * portraitBoost;
    const maxZ = 82.0 + altT * 165.0 * portraitBoost;
    pos.z = Math.max(minZ, Math.min(maxZ, pos.z));
    const rx = riverCenterX(pos.z);
    const dx = pos.x - rx;
    const absDx = Math.abs(dx);

    // Maximum lateral reach scales smoothly with altitude: snug when low, sweeping full-town panorama when zoomed out!
    const maxLateral = 26.0 + altT * 190.0 * portraitBoost;
    if (absDx > maxLateral) {
      pos.x = rx + Math.sign(dx) * maxLateral;
    }

    // Outside the inner canal corridor (absDx > 16m), smoothly lift minimum floor above rooftops & trees!
    const sideLift = Math.max(0, (Math.abs(pos.x - rx) - 16.0) / 22.0);
    const minRoofClear = sideLift > 0 ? 4.5 + sideLift * 24.0 : 2.2;
    const minFloor = Math.max(minRoofClear, getBankGroundHeight(pos.x, pos.z) + 1.6);
    if (pos.y < minFloor) pos.y = minFloor;
    if (pos.y > 240.0) pos.y = 240.0;
  };

  // Helper: on portrait mobile, gently pull vista/overview back so the entire frontal panorama fits cleanly
  const computeWaypointVectors = (key) => {
    const wp = WAYPOINTS[key] || WAYPOINTS.vista;
    const pos = new THREE.Vector3(...wp.pos);
    const target = new THREE.Vector3(...wp.target);
    if (isPortraitViewport()) {
      const pullFactor = key === "overview" ? 1.38 : key === "vista" ? 1.24 : 1.16;
      const offset = pos.clone().sub(target).multiplyScalar(pullFactor);
      pos.copy(target).add(offset);
      clampCameraInValley(pos);
    }
    return { pos, target };
  };

  useEffect(() => {
    const { pos, target } = computeWaypointVectors("vista");
    const s = stateRef.current;
    s.currentPos.copy(pos);
    s.currentTarget.copy(target);
    s.goalPos.copy(pos);
    s.goalTarget.copy(target);
    camera.position.copy(pos);
    camera.lookAt(target);
    syncOrbitFromVectors();
  }, [camera]);

  // Imperative navigation API exposed to App.jsx
  useImperativeHandle(
    ctrlRef,
    () => ({
      playEntrance: () => {
        const s = stateRef.current;
        s.isCruise = false;
        s.isOverview = false;
        const { pos, target } = computeWaypointVectors("vista");
        s.currentPos.set(pos.x, pos.y + 5.5, pos.z + 15.0);
        s.currentTarget.set(target.x, target.y + 2.5, target.z);
        s.goalPos.copy(pos);
        s.goalTarget.copy(target);
        s.isFlying = true;
        syncOrbitFromVectors();
      },
      flyTo: (key) => {
        const { pos, target } = computeWaypointVectors(key);
        const s = stateRef.current;
        s.isCruise = false;
        s.isOverview = key === "overview";
        s.goalPos.copy(pos);
        s.goalTarget.copy(target);
        s.isFlying = true;
        syncOrbitFromVectors();
      },
      setCruise: (on) => {
        const s = stateRef.current;
        s.isOverview = false;
        s.isCruise = on;
        if (on) {
          s.isFlying = false;
          s.cruiseT = 0;
        }
      },
      setOverview: (on) => {
        const s = stateRef.current;
        s.isCruise = false;
        s.isOverview = on;
        const { pos, target } = computeWaypointVectors(on ? "overview" : "vista");
        s.goalPos.copy(pos);
        s.goalTarget.copy(target);
        s.isFlying = true;
        syncOrbitFromVectors();
      }
    }),
    []
  );

  // Pointer drag 360° orbit + wheel zoom + pinch zoom
  useEffect(() => {
    const dom = gl.domElement;
    dom.style.cursor = "grab";

    const onPointerDown = (e) => {
      if (!scrollEntered || e.button !== 0) return;
      const s = stateRef.current;
      s.isDragging = true;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
      s.isFlying = false;
      if (s.isCruise) {
        s.isCruise = false;
        if (onCruiseChange) onCruiseChange(false);
      }
      if (s.isOverview) {
        s.isOverview = false;
        if (onOverviewChange) onOverviewChange(false);
      }
      syncOrbitFromVectors();
      dom.style.cursor = "grabbing";
    };

    const onPointerMove = (e) => {
      const s = stateRef.current;
      if (!s.isDragging) return;
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;

      s.orbitYaw -= dx * 0.0052;
      s.orbitPitch = Math.max(0.06, Math.min(1.18, s.orbitPitch + dy * 0.0042));

      const cosP = Math.cos(s.orbitPitch);
      s.goalPos.set(
        s.goalTarget.x + Math.sin(s.orbitYaw) * cosP * s.orbitRadius,
        s.goalTarget.y + Math.sin(s.orbitPitch) * s.orbitRadius,
        s.goalTarget.z + Math.cos(s.orbitYaw) * cosP * s.orbitRadius
      );
      clampCameraInValley(s.goalPos);
    };

    const onPointerUp = () => {
      stateRef.current.isDragging = false;
      dom.style.cursor = "grab";
    };

    const onWheel = (e) => {
      if (!scrollEntered) return;
      e.preventDefault();
      const s = stateRef.current;
      s.isFlying = false;
      if (s.isCruise) {
        s.isCruise = false;
        if (onCruiseChange) onCruiseChange(false);
      }
      syncOrbitFromVectors();

      // Dolly-through scroll zoom:
      //  - Scrolling IN shrinks orbitRadius down to 14m, then smoothly glides BOTH camera & target forward
      //    past the White Stone Bridge and straight THROUGH/OVER the Corridor Bridge right up to 湖心亭!
      //  - Scrolling OUT glides smoothly back out along the canal up to the front vista rim!
      const zoomingIn = e.deltaY < 0;
      const step = Math.min(5.5, Math.abs(e.deltaY) * 0.022);
      if (zoomingIn && s.orbitRadius <= 16.0) {
        const fwd = s.goalTarget.clone().sub(s.goalPos);
        fwd.y *= 0.25;
        if (fwd.lengthSq() > 1e-4) {
          fwd.normalize().multiplyScalar(step);
          const nextZ = s.goalPos.z + fwd.z;
          // Stop respectfully in front of Terminus Island Hall (z = -43)
          if (nextZ > -34.0) {
            s.goalPos.add(fwd);
            s.goalTarget.add(fwd);
            // Smoothly hold a pleasant canal-glide height (5.2..6.8m) so you sail right over/past Corridor Bridge!
            s.goalPos.y = Math.max(4.6, s.goalPos.y);
            clampCameraInValley(s.goalPos);
            syncOrbitFromVectors();
          }
        }
        return;
      }

      if (!zoomingIn && s.goalTarget.z < -12.0 && s.orbitRadius >= 22.0) {
        const back = s.goalPos.clone().sub(s.goalTarget);
        back.y *= 0.25;
        if (back.lengthSq() > 1e-4) {
          back.normalize().multiplyScalar(step);
          s.goalPos.add(back);
          s.goalTarget.add(back);
          if (s.goalTarget.z > -8.0) s.goalTarget.z = -8.0;
          clampCameraInValley(s.goalPos);
          syncOrbitFromVectors();
        }
        return;
      }

      s.orbitRadius = Math.max(12.0, Math.min(getMaxOrbitRadius(), s.orbitRadius * (1 + e.deltaY * 0.00105)));
      const cosP = Math.cos(s.orbitPitch);
      s.goalPos.set(
        s.goalTarget.x + Math.sin(s.orbitYaw) * cosP * s.orbitRadius,
        s.goalTarget.y + Math.sin(s.orbitPitch) * s.orbitRadius,
        s.goalTarget.z + Math.cos(s.orbitYaw) * cosP * s.orbitRadius
      );
      clampCameraInValley(s.goalPos);
    };

    // Touch 1-finger orbit drag + 2-finger pinch-to-zoom for mobile/tablet
    let pinchDist = 0;
    const getTouchDist = (t1, t2) => Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);

    const onTouchStart = (e) => {
      if (!scrollEntered) return;
      const s = stateRef.current;
      s.isFlying = false;
      if (s.isCruise) {
        s.isCruise = false;
        if (onCruiseChange) onCruiseChange(false);
      }
      if (s.isOverview) {
        s.isOverview = false;
        if (onOverviewChange) onOverviewChange(false);
      }
      syncOrbitFromVectors();
      if (e.touches.length === 1) {
        s.isDragging = true;
        s.lastX = e.touches[0].clientX;
        s.lastY = e.touches[0].clientY;
        pinchDist = 0;
      } else if (e.touches.length >= 2) {
        s.isDragging = false;
        pinchDist = getTouchDist(e.touches[0], e.touches[1]);
      }
    };

    const onTouchMove = (e) => {
      if (!scrollEntered) return;
      const s = stateRef.current;
      if (e.touches.length >= 2 && pinchDist > 0) {
        e.preventDefault();
        const nextDist = getTouchDist(e.touches[0], e.touches[1]);
        const ratio = pinchDist / Math.max(10, nextDist);
        pinchDist = nextDist;
        s.orbitRadius = Math.max(9.0, Math.min(getMaxOrbitRadius(), s.orbitRadius * ratio));
        const cosP = Math.cos(s.orbitPitch);
        s.goalPos.set(
          s.goalTarget.x + Math.sin(s.orbitYaw) * cosP * s.orbitRadius,
          s.goalTarget.y + Math.sin(s.orbitPitch) * s.orbitRadius,
          s.goalTarget.z + Math.cos(s.orbitYaw) * cosP * s.orbitRadius
        );
        clampCameraInValley(s.goalPos);
      }
    };

    const onTouchEnd = (e) => {
      if (e.touches.length < 2) pinchDist = 0;
      if (e.touches.length === 0) stateRef.current.isDragging = false;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    dom.addEventListener("touchstart", onTouchStart, { passive: true });
    dom.addEventListener("touchmove", onTouchMove, { passive: false });
    dom.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
      dom.removeEventListener("touchstart", onTouchStart);
      dom.removeEventListener("touchmove", onTouchMove);
      dom.removeEventListener("touchend", onTouchEnd);
    };
  }, [gl, scrollEntered, onCruiseChange, onOverviewChange]);

  // Smooth river cruise spline across all 7 chapters
  const cruiseCurve = useMemo(() => {
    const pts = [
      new THREE.Vector3(...WAYPOINTS.vista.pos),
      ...ARTIFACT_ORDER.map((k) => new THREE.Vector3(...WAYPOINTS[k].pos))
    ];
    const looks = [
      new THREE.Vector3(...WAYPOINTS.vista.target),
      ...ARTIFACT_ORDER.map((k) => new THREE.Vector3(...WAYPOINTS[k].target))
    ];
    return {
      pos: new THREE.CatmullRomCurve3(pts),
      look: new THREE.CatmullRomCurve3(looks)
    };
  }, []);

  const lastCruiseIdxRef = useRef(-1);

  useFrame((state, delta) => {
    const s = stateRef.current;
    const dt = Math.min(delta, 0.05);

    if (s.isCruise) {
      s.cruiseT = (s.cruiseT + dt * 0.022) % 1.0;
      cruiseCurve.pos.getPointAt(s.cruiseT, s.goalPos);
      cruiseCurve.look.getPointAt(s.cruiseT, s.goalTarget);

      // Highlight nearest chapter during cruise
      const segIdx = Math.min(ARTIFACT_ORDER.length - 1, Math.floor(s.cruiseT * ARTIFACT_ORDER.length));
      if (segIdx !== lastCruiseIdxRef.current) {
        lastCruiseIdxRef.current = segIdx;
        if (onWaypointChange) onWaypointChange(ARTIFACT_ORDER[segIdx]);
      }
    }

    const lerpRate = s.isDragging ? 11.5 : s.isFlying ? 4.4 : 6.0;
    const alpha = 1 - Math.exp(-lerpRate * dt);

    s.currentPos.lerp(s.goalPos, alpha);
    s.currentTarget.lerp(s.goalTarget, alpha);

    // Subtle poetic breathing when resting at opening vista (zero motion sickness)
    const idleBreath = !s.isDragging && !s.isCruise && !s.isOverview ? Math.sin(state.clock.elapsedTime * 0.45) * 0.08 : 0;
    camera.position.set(s.currentPos.x, s.currentPos.y + idleBreath, s.currentPos.z);
    camera.lookAt(s.currentTarget);
  });

  return null;
}

/**
 * Pre-warms WebGL shader programs once scene objects mount so camera swoops have zero first-frame compile hitch!
 */
function ShaderPrewarmer() {
  const { gl, scene, camera } = useThree();
  const compiledRef = useRef(false);
  useEffect(() => {
    if (compiledRef.current) return undefined;
    const tid = setTimeout(() => {
      if (compiledRef.current) return;
      compiledRef.current = true;
      try {
        gl.compile(scene, camera);
      } catch (_) {}
    }, 180);
    return () => clearTimeout(tid);
  }, [gl, scene, camera]);
  return null;
}

/**
 * Compute pixel-budget-capped DPR (similar to swingverse.app) so 4K monitors and high-DPI phones
 * never exceed the target fill-rate budget!
 */
/**
 * Reports real-time THREE.DefaultLoadingManager progress (all GLB models & WebP textures)
 * up to the Resume Handscroll & Cloud-Parting Veil, and triggers onReady ONLY once 100% loaded!
 */
function MountSignal({ onMounted }) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!firedRef.current) {
      firedRef.current = true;
      onMounted();
    }
  }, [onMounted]);
  return null;
}

/**
 * Truly synchronous 3D readiness bridge:
 * 1) Caps displayed progress at 96% until ALL 3 Suspense worlds (TaihuHills, SevenExhibits, SuzhouVillage)
 *    have finished downloading, Draco-decoding, building InstancedMeshes, and mounting into the scene.
 * 2) Runs gl.compile(scene, camera) + 2 real gl.render(scene, camera) frames behind the opaque Xuan-paper
 *    handscroll so every shader, texture, and house is already painted on the GPU before the scroll opens!
 * 3) Only then advances to 100% and calls onReady() -> ZERO empty-ground flash or 1-second pop-in!
 */
function LoadProgressBridge({ allMounted, onLoadProgress, onReady }) {
  const { active, progress, loaded, total } = useProgress();
  const { gl, scene, camera } = useThree();
  const readyFiredRef = useRef(false);
  const warmupStartedRef = useRef(false);
  const maxPctRef = useRef(0);
  const readyTimerRef = useRef(null);
  const raf1Ref = useRef(null);
  const raf2Ref = useRef(null);
  const onReadyRef = useRef(onReady);
  const onLoadProgressRef = useRef(onLoadProgress);

  useEffect(() => {
    onReadyRef.current = onReady;
    onLoadProgressRef.current = onLoadProgress;
  }, [onReady, onLoadProgress]);

  useEffect(() => {
    if (readyFiredRef.current) return;
    const rawPct =
      total > 0
        ? Math.min(100, Math.max(0, Math.round((loaded / total) * 100)))
        : Math.min(100, Math.max(0, Math.round(progress)));
    // Hold at <= 96% until all 3 Suspense scenes (including SuzhouVillage InstancedMeshes) are actually mounted!
    const cappedPct = allMounted ? Math.max(97, rawPct) : Math.min(96, rawPct);
    if (cappedPct > maxPctRef.current) maxPctRef.current = cappedPct;

    if (onLoadProgressRef.current) {
      onLoadProgressRef.current({
        progress: maxPctRef.current,
        loaded,
        total,
        active: active || !allMounted
      });
    }

    if (allMounted && !active && !warmupStartedRef.current) {
      warmupStartedRef.current = true;
      // Frame 1: compile all shaders & render full scene off-curtain to upload all textures/buffers to GPU
      raf1Ref.current = requestAnimationFrame(() => {
        try {
          gl.compile(scene, camera);
          gl.render(scene, camera);
        } catch (_) {}
        if (onLoadProgressRef.current) {
          maxPctRef.current = 99;
          onLoadProgressRef.current({ progress: 99, loaded, total, active: false });
        }
        // Frame 2: second render pass guarantees GPU pipeline + InstancedMesh buffers are 100% painted
        raf2Ref.current = requestAnimationFrame(() => {
          try {
            gl.render(scene, camera);
          } catch (_) {}
          maxPctRef.current = 100;
          if (onLoadProgressRef.current) {
            onLoadProgressRef.current({ progress: 100, loaded, total, active: false });
          }
          readyTimerRef.current = setTimeout(() => {
            if (!readyFiredRef.current) {
              readyFiredRef.current = true;
              if (onReadyRef.current) onReadyRef.current();
            }
          }, 220);
        });
      });
    }
  }, [active, progress, loaded, total, allMounted, gl, scene, camera]);

  // Safety fallback (15s) + unmount cleanup
  useEffect(() => {
    const tSafe = setTimeout(() => {
      if (!readyFiredRef.current) {
        try {
          gl.compile(scene, camera);
          gl.render(scene, camera);
        } catch (_) {}
        readyFiredRef.current = true;
        if (onLoadProgressRef.current) {
          onLoadProgressRef.current({ progress: 100, loaded: 1, total: 1, active: false });
        }
        if (onReadyRef.current) onReadyRef.current();
      }
    }, 15000);
    return () => {
      clearTimeout(tSafe);
      if (raf1Ref.current) cancelAnimationFrame(raf1Ref.current);
      if (raf2Ref.current) cancelAnimationFrame(raf2Ref.current);
      if (readyTimerRef.current) {
        clearTimeout(readyTimerRef.current);
        readyTimerRef.current = null;
      }
    };
  }, [gl, scene, camera]);

  return null;
}

function computeBudgetDpr(quality, factor = 1.0) {
  if (typeof window === "undefined") return 1.0;
  const maxPixels = quality === "high" ? 2100000 : quality === "medium" ? 1350000 : 850000;
  const cssPixels = Math.max(1, window.innerWidth * window.innerHeight);
  const pixelCapDpr = Math.sqrt(maxPixels / cssPixels);
  const tierCap = quality === "high" ? 1.65 : quality === "medium" ? 1.25 : 1.0;
  const nativeDpr = window.devicePixelRatio || 1.0;
  const raw = Math.min(nativeDpr, tierCap, pixelCapDpr) * factor;
  return Math.max(0.75, Math.min(1.65, Number(raw.toFixed(2))));
}

const JiangnanCanvas = forwardRef(function JiangnanCanvas(
  {
    quality,
    paused,
    scrollEntered,
    bridgeFanFlipped,
    onReady,
    onLoadProgress,
    onWaypointChange,
    onCruiseChange,
    onOverviewChange,
    onHoverArtifact,
    onClickArtifact,
    onAutoDowngrade
  },
  ref
) {
  const ctrlRef = useRef(null);
  const downgradedRef = useRef(false);
  const [dprFactor, setDprFactor] = useState(1.0);
  const [mountedParts, setMountedParts] = useState({
    hills: false,
    exhibits: false,
    village: false
  });
  const markHillsMounted = useMemo(() => () => setMountedParts((p) => (p.hills ? p : { ...p, hills: true })), []);
  const markExhibitsMounted = useMemo(() => () => setMountedParts((p) => (p.exhibits ? p : { ...p, exhibits: true })), []);
  const markVillageMounted = useMemo(() => () => setMountedParts((p) => (p.village ? p : { ...p, village: true })), []);
  const allMounted = mountedParts.hills && mountedParts.exhibits && mountedParts.village;

  useImperativeHandle(ref, () => ({
    playEntrance: () => ctrlRef.current && ctrlRef.current.playEntrance(),
    flyTo: (k) => ctrlRef.current && ctrlRef.current.flyTo(k),
    setCruise: (on) => ctrlRef.current && ctrlRef.current.setCruise(on),
    setOverview: (on) => ctrlRef.current && ctrlRef.current.setOverview(on)
  }));

  const targetDpr = computeBudgetDpr(quality, dprFactor);

  return (
    <Canvas
      dpr={targetDpr}
      frameloop={paused ? "never" : "always"}
      shadows={false}
      gl={{
        antialias: quality !== "low",
        powerPreference: "high-performance",
        alpha: false,
        stencil: false
      }}
      camera={{
        fov: 42,
        near: 0.4,
        far: 980,
        position: WAYPOINTS.vista.pos
      }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.96;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        // Let the custom fog-disabled Sky Dome render the sole sky background (no flat color override!)
        scene.background = null;
        scene.fog = new THREE.FogExp2("#9fb2ba", 0.00095);
      }}
    >
      <PerformanceMonitor
        bounds={() => [32, 54]}
        onChange={({ factor }) => {
          // Smooth continuous DPR micro-adjustment (0.80 .. 1.00) before stepping quality tier!
          setDprFactor(0.80 + factor * 0.20);
        }}
        onDecline={() => {
          if (downgradedRef.current || quality === "low") return;
          downgradedRef.current = true;
          const next = quality === "high" ? "medium" : "low";
          if (onAutoDowngrade) onAutoDowngrade(next);
        }}
      />

      {/* Decoupled overcast rainy rig: HemisphereLight(cool cyan sky, warm dark-grey ground, 0.82) lifts shadows without blowing out sky! */}
      <hemisphereLight
        args={["#a8c0cc", "#57524b", 0.82]}
        onUpdate={(self) => self.layers.enable(1)}
      />
      <directionalLight
        position={[-48, 66, 44]}
        intensity={1.08}
        color="#d4e0e6"
        onUpdate={(self) => self.layers.enable(1)}
      />
      <directionalLight
        position={[44, 42, -30]}
        intensity={0.32}
        color="#aec0ca"
        onUpdate={(self) => self.layers.enable(1)}
      />

      <CameraController
        ctrlRef={ctrlRef}
        scrollEntered={scrollEntered}
        onWaypointChange={onWaypointChange}
        onCruiseChange={onCruiseChange}
        onOverviewChange={onOverviewChange}
        onReady={onReady}
      />

      <CanalWaterAndAtmosphere quality={quality} />
      <ShaderPrewarmer />

      {/* Progressive 3-Stage Non-Blocking Suspense:
          1) Sky + 360° Mountains + 3-Layer Ground render instantly (<200ms)
          2) Interactive 7 Exhibits stream in immediately next
          3) Dense 10-archetype Suzhou Village renders without blocking sky/water/exhibits! */}
      <Suspense fallback={null}>
        <TaihuHills quality={quality} />
        <MountSignal onMounted={markHillsMounted} />
      </Suspense>
      <Suspense fallback={null}>
        <SevenExhibits
          bridgeFanFlipped={bridgeFanFlipped}
          onHoverArtifact={onHoverArtifact}
          onClickArtifact={onClickArtifact}
        />
        <MountSignal onMounted={markExhibitsMounted} />
      </Suspense>
      <Suspense fallback={null}>
        <SuzhouVillage quality={quality} />
        <MountSignal onMounted={markVillageMounted} />
      </Suspense>
      <LoadProgressBridge allMounted={allMounted} onLoadProgress={onLoadProgress} onReady={onReady} />
    </Canvas>
  );
});

export default React.memo(JiangnanCanvas);
