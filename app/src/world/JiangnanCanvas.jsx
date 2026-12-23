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
import { installAssetAutoRetry } from "./assetRetry";
installAssetAutoRetry({ maxConcurrent: 8, maxRetries: 4 });
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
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

  const getMaxOrbitRadius = () => (isPortraitViewport() ? 222.0 : 204.0);

  // Portrait-adaptive FOV: keeps 42° on desktop, gentle 50° wide-normal on portrait phones (no fisheye, no empty edge void!)
  useEffect(() => {
    const syncResponsiveFov = () => {
      if (typeof window === "undefined") return;
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const nextFov =
        aspect < 1.0
          ? Math.min(50, Math.max(43, Math.round(42 / Math.pow(aspect, 0.24))))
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

  // Keep camera strictly inside the scenic canal/town bowl while allowing wide frontal & panoramic zoom-out!
  const clampCameraInValley = (pos) => {
    const altT = Math.max(0, Math.min(1, (pos.y - 10.0) / 72.0));
    const minZ = -96.0 - altT * 105.0;
    const maxZ = 128.0 + altT * 118.0;
    pos.z = Math.max(minZ, Math.min(maxZ, pos.z));
    const rx = riverCenterX(pos.z);
    const dx = pos.x - rx;
    const absDx = Math.abs(dx);

    // Maximum lateral reach scales smoothly with altitude: snug when low, sweeping town panorama when zoomed out!
    const maxLateral = 34.0 + altT * 148.0;
    if (absDx > maxLateral) {
      pos.x = rx + Math.sign(dx) * maxLateral;
    }

    // Outside the inner canal corridor (absDx > 16m), smoothly lift minimum floor above rooftops & trees!
    const sideLift = Math.max(0, (Math.abs(pos.x - rx) - 16.0) / 22.0);
    const minRoofClear = sideLift > 0 ? 4.5 + sideLift * 24.0 : 2.2;
    const minFloor = Math.max(minRoofClear, getBankGroundHeight(pos.x, pos.z) + 1.6);
    if (pos.y < minFloor) pos.y = minFloor;
    if (pos.y > 92.0) pos.y = 92.0;
  };

  // Helper: on portrait mobile, keep vista strictly frontal and pull close exhibits back cleanly
  const computeWaypointVectors = (key) => {
    const wp = WAYPOINTS[key] || WAYPOINTS.vista;
    const pos = new THREE.Vector3(...wp.pos);
    const target = new THREE.Vector3(...wp.target);
    if (isPortraitViewport()) {
      const pullFactor = key === "overview" ? 1.12 : key === "vista" ? 1.04 : 1.32;
      const offset = pos.clone().sub(target).multiplyScalar(pullFactor);
      pos.copy(target).add(offset);
      if (key === "vista") {
        // Gently lower camera height & lift horizon target on tall portrait screens:
        // foreshortens the north mountain-foot plain and frames the 7-tier pagoda cleanly below the top HUD
        pos.y = Math.max(17.2, pos.y - 2.6);
        target.y += 1.6;
      }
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
        // v63: Restrained "入画" push-in glide — descends gently from misty cloud height onto bridge + boat anchor
        s.currentPos.set(pos.x, pos.y + 7.8, pos.z + 22.0);
        s.currentTarget.set(target.x, target.y + 3.6, target.z - 4.0);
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
      s.orbitPitch = Math.max(0.06, Math.min(0.84, s.orbitPitch + dy * 0.0042));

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

    // Rock-solid static camera when resting (zero idle bobbing/sway on mobile or desktop!)
    camera.position.set(s.currentPos.x, s.currentPos.y, s.currentPos.z);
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
class PartErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn(`[JiangnanPart:${this.props.name || "part"}]`, err);
    if (this.props.onFail) this.props.onFail();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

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
 * Crash-proof progress bridge using THREE.DefaultLoadingManager directly (no drei useProgress/Zustand
 * inside Canvas, no manual gl.render calls). Throttled to 120ms so mobile never stutters.
 */
function LoadProgressBridge({ partStatus, allMounted, coreFailed, onLoadProgress, onReady, onLoadIssue }) {
  const readyFiredRef = useRef(false);
  const displayPctRef = useRef(4);
  const targetPctRef = useRef(12);
  const loadedFilesRef = useRef(0);
  const onReadyRef = useRef(onReady);
  const onLoadProgressRef = useRef(onLoadProgress);
  const onLoadIssueRef = useRef(onLoadIssue);

  useEffect(() => {
    onReadyRef.current = onReady;
    onLoadProgressRef.current = onLoadProgress;
    onLoadIssueRef.current = onLoadIssue;
  }, [onReady, onLoadProgress, onLoadIssue]);

  // Track real file arrivals across all 2 waves (~34 total textures + 23 GLBs) without jumping to 90% on Wave 1
  useEffect(() => {
    const mgr = THREE.DefaultLoadingManager;
    const prevProgress = mgr.onProgress;
    const prevLoad = mgr.onLoad;
    const prevError = mgr.onError;

    mgr.onProgress = (url, itemsLoaded, itemsTotal) => {
      try {
        if (typeof prevProgress === "function") prevProgress(url, itemsLoaded, itemsTotal);
      } catch (_) {}
      loadedFilesRef.current += 1;
      // Smoothly map real progress across expected total (~38 assets) capped at 84% until allMounted fires
      const estTotal = Math.max(38, itemsTotal || 38);
      const fileRatio = Math.min(1, loadedFilesRef.current / estTotal);
      const nextTarget = Math.min(84, 10 + fileRatio * 74);
      if (nextTarget > targetPctRef.current) targetPctRef.current = nextTarget;
    };

    mgr.onLoad = () => {
      try {
        if (typeof prevLoad === "function") prevLoad();
      } catch (_) {}
      if (targetPctRef.current < 88) targetPctRef.current = 88;
    };

    mgr.onError = (url) => {
      try {
        if (typeof prevError === "function") prevError(url);
      } catch (_) {}
    };

    return () => {
      mgr.onProgress = prevProgress;
      mgr.onLoad = prevLoad;
      mgr.onError = prevError;
    };
  }, []);

  // Raise target smoothly as each 3D stage actually mounts (hills -> exhibits -> village)
  useEffect(() => {
    if (!partStatus) return;
    let stageFloor = 12;
    if (partStatus.hills === "mounted") stageFloor += 20;
    if (partStatus.exhibits === "mounted") stageFloor += 26;
    if (partStatus.village !== "loading") stageFloor += 34;
    const capped = allMounted ? 100 : Math.min(92, stageFloor);
    if (capped > targetPctRef.current) targetPctRef.current = capped;
  }, [partStatus, allMounted]);

  // Steady, uniform 60ms glide ticker so the Wupeng boat sails smoothly instead of jumping to 90% and stalling
  useEffect(() => {
    const tid = setInterval(() => {
      if (readyFiredRef.current) return;
      const target = allMounted ? 100 : targetPctRef.current;
      const cur = displayPctRef.current;
      const gap = target - cur;

      let step = 0;
      if (allMounted) {
        // Finish briskly & evenly once 3D world is truly mounted
        step = Math.max(3.2, Math.min(8.5, gap * 0.35));
      } else if (gap > 0.2) {
        // Calm, uniform glide toward current milestone (never teleports!)
        step = Math.min(gap, Math.max(0.8, Math.min(2.6, gap * 0.14)));
      } else if (cur < 86) {
        // Gentle micro-creep during shader compilation so bar never feels frozen
        step = 0.22;
      }

      const next = Math.min(allMounted ? 100 : 94, cur + step);
      displayPctRef.current = next;
      const rounded = Math.round(next);

      if (onLoadProgressRef.current) {
        onLoadProgressRef.current({
          progress: rounded,
          loaded: loadedFilesRef.current,
          total: 38,
          active: rounded < 100
        });
      }

      if (allMounted && rounded >= 100 && !readyFiredRef.current) {
        readyFiredRef.current = true;
        clearInterval(tid);
        setTimeout(() => {
          if (onReadyRef.current) onReadyRef.current();
        }, 140);
      }
    }, 60);

    return () => clearInterval(tid);
  }, [allMounted]);

  // Notify UI if core scene parts failed to fetch (never falsely open empty water at 100%)
  useEffect(() => {
    if (coreFailed && !readyFiredRef.current) {
      if (onLoadIssueRef.current) onLoadIssueRef.current("failed");
    }
  }, [coreFailed]);

  // Slow-network notice (32s): keep loading in background instead of dumping user into empty water
  useEffect(() => {
    const tSlow = setTimeout(() => {
      if (!readyFiredRef.current && !coreFailed) {
        if (onLoadIssueRef.current) onLoadIssueRef.current("slow");
      }
    }, 32000);
    return () => clearTimeout(tSlow);
  }, [coreFailed]);

  return null;
}

function computeBudgetDpr(quality, factor = 1.0) {
  if (typeof window === "undefined") return 1.0;
  const maxPixels = quality === "high" ? 3200000 : quality === "medium" ? 2400000 : 1450000;
  const cssPixels = Math.max(1, window.innerWidth * window.innerHeight);
  const pixelCapDpr = Math.sqrt(maxPixels / cssPixels);
  const tierCap = quality === "high" ? 1.5 : quality === "medium" ? 1.35 : 1.25;
  const nativeDpr = window.devicePixelRatio || 1.0;
  const raw = Math.min(nativeDpr, tierCap, pixelCapDpr) * factor;
  return Math.max(0.95, Math.min(1.5, Number(raw.toFixed(2))));
}

const JiangnanCanvas = forwardRef(function JiangnanCanvas(
  {
    quality,
    paused,
    scrollEntered,
    bridgeFanFlipped,
    onReady,
    onLoadProgress,
    onLoadIssue,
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
  const enteredAtRef = useRef(0);
  const [dprFactor, setDprFactor] = useState(1.0);

  useEffect(() => {
    if (scrollEntered) enteredAtRef.current = performance.now();
  }, [scrollEntered]);
  const [partStatus, setPartStatus] = useState({
    hills: "loading",
    exhibits: "loading",
    village: "loading"
  });
  const [villageActive, setVillageActive] = useState(false);

  const markHillsMounted = useMemo(() => () => setPartStatus((p) => (p.hills === "mounted" ? p : { ...p, hills: "mounted" })), []);
  const markExhibitsMounted = useMemo(() => () => setPartStatus((p) => (p.exhibits === "mounted" ? p : { ...p, exhibits: "mounted" })), []);
  const markVillageMounted = useMemo(() => () => setPartStatus((p) => (p.village === "mounted" ? p : { ...p, village: "mounted" })), []);

  const markHillsFailed = useMemo(() => () => setPartStatus((p) => (p.hills === "failed" ? p : { ...p, hills: "failed" })), []);
  const markExhibitsFailed = useMemo(() => () => setPartStatus((p) => (p.exhibits === "failed" ? p : { ...p, exhibits: "failed" })), []);
  const markVillageFailed = useMemo(() => () => setPartStatus((p) => (p.village === "failed" ? p : { ...p, village: "failed" })), []);

  // Gentle 2-wave mounting: let TaihuHills + SevenExhibits finish first (or wait 2.2s) before fetching 17 SuzhouVillage GLBs
  useEffect(() => {
    if (villageActive) return undefined;
    if (partStatus.hills !== "loading" || partStatus.exhibits !== "loading") {
      setVillageActive(true);
      return undefined;
    }
    const tid = setTimeout(() => setVillageActive(true), 2200);
    return () => clearTimeout(tid);
  }, [villageActive, partStatus.hills, partStatus.exhibits]);

  const coreFailed = partStatus.hills === "failed" || partStatus.exhibits === "failed";
  const allMounted =
    partStatus.hills === "mounted" &&
    partStatus.exhibits === "mounted" &&
    partStatus.village !== "loading";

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
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
        stencil: false
      }}
      camera={{
        fov: 42,
        near: 0.9,
        far: 980,
        position: WAYPOINTS.vista.pos
      }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.96;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        // Let the custom fog-disabled Sky Dome render the sole sky background (no flat color override!)
        scene.background = new THREE.Color("#dadcd6");
        scene.fog = new THREE.FogExp2("#cccec7", 0.00095);
      }}
    >
      <PerformanceMonitor
        bounds={() => [32, 54]}
        onChange={({ factor }) => {
          // Smooth continuous DPR micro-adjustment (0.82 .. 1.00) on frame drop across all tiers!
          setDprFactor(0.82 + factor * 0.18);
        }}
        onDecline={() => {
          if (downgradedRef.current || quality === "low") return;
          if (!scrollEntered || performance.now() - enteredAtRef.current < 4000) return;
          downgradedRef.current = true;
          const next = quality === "high" ? "medium" : "low";
          if (onAutoDowngrade) onAutoDowngrade(next);
        }}
      />

      {/* Decoupled warm-neutral rainy overcast rig harmonized with JIANGNAN_PALETTE */}
      <hemisphereLight
        args={["#ccd0cb", "#5b564d", 0.86]}
        onUpdate={(self) => self.layers.enable(1)}
      />
      <directionalLight
        position={[-48, 66, 44]}
        intensity={1.06}
        color="#e6e3da"
        onUpdate={(self) => self.layers.enable(1)}
      />
      <directionalLight
        position={[44, 42, -30]}
        intensity={0.30}
        color="#c7cdcb"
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
      <PartErrorBoundary name="TaihuHills" onFail={markHillsFailed}>
        <Suspense fallback={null}>
          <TaihuHills quality={quality} />
          <MountSignal onMounted={markHillsMounted} />
        </Suspense>
      </PartErrorBoundary>
      <PartErrorBoundary name="SevenExhibits" onFail={markExhibitsFailed}>
        <Suspense fallback={null}>
          <SevenExhibits
            bridgeFanFlipped={bridgeFanFlipped}
            onHoverArtifact={onHoverArtifact}
            onClickArtifact={onClickArtifact}
          />
          <MountSignal onMounted={markExhibitsMounted} />
        </Suspense>
      </PartErrorBoundary>
      {villageActive && (
        <PartErrorBoundary name="SuzhouVillage" onFail={markVillageFailed}>
          <Suspense fallback={null}>
            <SuzhouVillage quality={quality} />
            <MountSignal onMounted={markVillageMounted} />
          </Suspense>
        </PartErrorBoundary>
      )}
      <LoadProgressBridge
        partStatus={partStatus}
        allMounted={allMounted}
        coreFailed={coreFailed}
        onLoadProgress={onLoadProgress}
        onReady={onReady}
        onLoadIssue={onLoadIssue}
      />
    </Canvas>
  );
});

export default React.memo(JiangnanCanvas);
