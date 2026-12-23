import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ARTIFACT_META,
  ARTIFACT_ORDER,
  getSiteConfig,
  getUiCopy,
  getWorkTitle,
  pickText
} from "./data/portfolioData";
import {
  pauseBgmForMedia,
  playEntranceChord,
  playGuqinChime,
  primeAudio,
  resumeBgmAfterMedia,
  startBgm,
  toggleGuqinAudio
} from "./utils/audio";
import { initInkButtonMotion } from "./utils/inkMotion";
import HandscrollStage from "./components/HandscrollStage";
import WorldHud from "./components/WorldHud";
import FanTheaterModal from "./components/FanTheaterModal";
import WorkSheetModal from "./components/WorkSheetModal";

function isChunkLoadError(err) {
  const msg = String((err && err.message) || err || "");
  return /dynamically imported module|Loading chunk|Importing a module script failed|Failed to fetch/i.test(msg);
}

const JiangnanCanvas = lazy(() =>
  import("./world/JiangnanCanvas").catch((err) => {
    if (typeof window !== "undefined" && isChunkLoadError(err)) {
      try {
        const last = Number(sessionStorage.getItem("jn_chunk_reload_ts") || 0);
        if (Date.now() - last > 20000) {
          sessionStorage.setItem("jn_chunk_reload_ts", String(Date.now()));
          window.location.reload();
          return new Promise(() => {});
        }
      } catch (_) {}
    }
    throw err;
  })
);

function detectWebGLSupport() {
  if (typeof window === "undefined") return true;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (_) {
    return false;
  }
}

/**
 * 2D Xuan-paper 7-chapter portfolio card gallery fallback when WebGL is unavailable or fails.
 * Every single work (5-leaf fan, Intel monitor, LinkedIn feed, posters, videos, HUALAN web demo)
 * remains 100% accessible!
 */
function FallbackGallery2D({ lang, isRuntimeError = false, errorDetail = "", onRetry3D, onReopenHandscroll, onOpenWork }) {
  const zh = lang === "zh";
  return (
    <div className="fallback-2d-gallery" role="region" aria-label={zh ? "江南七折作品画廊" : "Portfolio Gallery"}>
      <div className="fallback-2d-inner">
        <div className="fallback-2d-header">
          <span className="fallback-2d-badge">
            {isRuntimeError
              ? zh ? "宣纸典藏模式 · 轻量化视图" : "XUAN PAPER LIGHTWEIGHT VIEW"
              : zh ? "宣纸典藏模式 · 2D 兼容视图" : "XUAN PAPER 2D ARCHIVE MODE"}
          </span>
          <h2>{zh ? "烟雨江南 · 七折作品集" : "Misty Jiangnan · 7 Selected Works"}</h2>
          <p>
            {isRuntimeError
              ? zh
                ? "当前网络或移动端显存波动，3D 水乡模型暂未加载完成，已为您自动切换至轻量化宣纸长卷视图，点击任意一折即可完整赏阅作品。"
                : "3D scene loading was interrupted by network or mobile GPU memory limits. Browse all 7 interactive works below or retry 3D."
              : zh
                ? "当前设备未启用 3D WebGL 渲染，已为您切换至轻量化宣纸长卷视图，点击任意一折即可完整赏阅交互作品。"
                : "WebGL 3D rendering is unavailable on this device. Enjoy the full interactive portfolio in lightweight Xuan-paper view."}
          </p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginTop: 12 }}>
            {isRuntimeError && onRetry3D && (
              <button type="button" className="focus-cta" onClick={onRetry3D}>
                {zh ? "重试加载 3D 江南 ↻" : "Retry 3D World ↻"}
              </button>
            )}
            {onReopenHandscroll && (
              <button type="button" className="focus-sec-btn" onClick={onReopenHandscroll}>
                {zh ? "↺ 返回履历手卷" : "↺ Back to Resume"}
              </button>
            )}
          </div>
          {errorDetail && (
            <div style={{ marginTop: 8, fontSize: 11, color: "#4f5550", wordBreak: "break-all" }}>
              {errorDetail}
            </div>
          )}
        </div>
        <div className="fallback-2d-grid">
          {ARTIFACT_ORDER.map((key, idx) => {
            const meta = ARTIFACT_META[key];
            return (
              <button
                key={key}
                type="button"
                className="fallback-2d-card"
                onClick={() => onOpenWork(key)}
              >
                <div className="fallback-2d-card__top">
                  <span className="fallback-2d-card__idx">0{idx + 1}</span>
                  <span className="fallback-2d-card__artifact">{pickText(meta.artifact, lang)}</span>
                </div>
                <div className="fallback-2d-card__title">{getWorkTitle(key, lang)}</div>
                <p className="fallback-2d-card__line">{pickText(meta.line, lang)}</p>
                <span className="fallback-2d-card__cta">{zh ? "启封细赏 ↗" : "Inspect ↗"}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

class WorldErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.error("[JiangnanWorld]", err);
    if (this.props.onError) this.props.onError(err);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function detectDefaultQuality() {
  if (typeof window === "undefined") return "medium";
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "") || window.innerWidth < 768;
  if (isMobile) return "low";
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      if (ext) {
        const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "");
        if (/RTX|RX\s?[6789]\d{2}|GTX\s?1[06]|Radeon\s?Pro|Apple M[234]\s?(Pro|Max)/i.test(renderer)) {
          return "high";
        }
        if (/SwiftShader|llvmpipe|Intel.*UHD|Intel.*HD\s?[456]/i.test(renderer)) {
          return "low";
        }
      }
    }
  } catch (_) {}
  if (cores <= 4 || mem <= 4) return "low";
  return "medium";
}

export default function App() {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "zh";
  });

  const webglSupported = useMemo(() => detectWebGLSupport(), []);
  const [quality, setQuality] = useState(() => detectDefaultQuality());
  const [mountWorld, setMountWorld] = useState(false);
  const [worldReady, setWorldReady] = useState(() => !detectWebGLSupport());
  const [worldError, setWorldError] = useState(false);
  const [worldErrorDetail, setWorldErrorDetail] = useState("");
  const [worldRetryKey, setWorldRetryKey] = useState(0);
  const [loadIssue, setLoadIssue] = useState(null);
  const [loadInfo, setLoadInfo] = useState(() => ({
    progress: detectWebGLSupport() ? 0 : 100,
    loaded: 0,
    total: 0
  }));

  const [scrollEntered, setScrollEntered] = useState(false);
  const [scrollGone, setScrollGone] = useState(false);
  const [enteringOnScroll, setEnteringOnScroll] = useState(false);
  const [veilActive, setVeilActive] = useState(false);

  const [currentWaypoint, setCurrentWaypoint] = useState("vista");
  const [cruiseActive, setCruiseActive] = useState(false);
  const [overviewActive, setOverviewActive] = useState(false);
  const [audioOn, setAudioOn] = useState(true);
  const [bridgeFanFlipped, setBridgeFanFlipped] = useState(false);

  const [fanOpen, setFanOpen] = useState(false);
  const [activeSheetKey, setActiveSheetKey] = useState(null);
  const [toastMsg, setToastMsg] = useState("");

  const worldRef = useRef(null);
  const cursorTipElRef = useRef(null);
  const cursorSealElRef = useRef(null);
  const cursorLabelElRef = useRef(null);
  const lastHoverKeyRef = useRef(null);
  const worldReadyRef = useRef(!webglSupported);
  const pendingEntranceRef = useRef(false);
  const veilTimerRef = useRef(null);
  const goneTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2400);
  }, []);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem("portfolio_lang", nextLang);
    } catch (_) {}
    document.documentElement.lang = nextLang === "en" ? "en" : "zh-CN";
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }, [lang]);

  useEffect(() => initInkButtonMotion(), []);

  useEffect(() => {
    const href = "./shen-seal.webp";
    let icon = document.querySelector('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      icon.type = "image/webp";
      icon.href = href;
      document.head.appendChild(icon);
    } else if (!icon.getAttribute("href") || !icon.getAttribute("href").includes("shen-seal.webp")) {
      icon.type = "image/webp";
      icon.href = href;
    }

    let apple = document.querySelector('link[rel="apple-touch-icon"]');
    if (!apple) {
      apple = document.createElement("link");
      apple.rel = "apple-touch-icon";
      apple.href = href;
      document.head.appendChild(apple);
    } else if (!apple.getAttribute("href") || !apple.getAttribute("href").includes("shen-seal.webp")) {
      apple.href = href;
    }
  }, []);

  const triggerCloudPartingVeil = useCallback(() => {
    clearTimeout(veilTimerRef.current);
    setVeilActive(false);
    requestAnimationFrame(() => {
      setVeilActive(true);
      veilTimerRef.current = setTimeout(() => setVeilActive(false), 1380);
    });
  }, []);

  const enterWorldNow = useCallback(() => {
    setEnteringOnScroll(false);
    setScrollEntered(true);
    setScrollGone(false);
    playEntranceChord();

    clearTimeout(veilTimerRef.current);
    clearTimeout(goneTimerRef.current);
    goneTimerRef.current = setTimeout(() => {
      setScrollGone(true);
    }, 450);

    if (worldRef.current) {
      worldRef.current.playEntrance();
    }
    triggerCloudPartingVeil();
  }, [triggerCloudPartingVeil]);

  // v62: Strict on-demand 3D loading — keep first-screen 2D Handscroll ultra-light (<1.5 MB, 0 GLBs).
  // JiangnanCanvas & 23 GLBs mount ONLY when the user clicks "展卷入画" (unrollIntoWorld) or opens a #view-* deep link.

  // Fast-click race protection: if user clicked "展开画卷" before 3D assets finished loading,
  // keep the centered ink-wash progress overlay right ON the handscroll until handleWorldReady fires,
  // then cleanly unroll into the fully loaded 3D scene!
  const handleWorldReady = useCallback(() => {
    worldReadyRef.current = true;
    setWorldReady(true);
    setLoadIssue(null);
    if (pendingEntranceRef.current) {
      pendingEntranceRef.current = false;
      enterWorldNow();
    }
  }, [enterWorldNow]);

  const autoRetryCountRef = useRef(0);
  const handleLoadIssue = useCallback((issue) => {
    if (worldReadyRef.current) return;
    if (issue === "failed" && autoRetryCountRef.current < 2) {
      autoRetryCountRef.current += 1;
      setLoadIssue("slow");
      setTimeout(() => {
        if (!worldReadyRef.current) {
          setWorldRetryKey((k) => k + 1);
        }
      }, 2400);
      return;
    }
    setLoadIssue((prev) => (prev === "failed" ? prev : issue));
  }, []);

  const handleReload3D = useCallback(() => {
    try {
      window.location.reload();
    } catch (_) {
      setLoadIssue(null);
      setWorldError(false);
      worldReadyRef.current = false;
      setWorldReady(false);
      setLoadInfo({ progress: 0, loaded: 0, total: 0 });
      setWorldRetryKey((k) => k + 1);
    }
  }, []);

  const handleSwitch2D = useCallback(() => {
    pendingEntranceRef.current = false;
    worldReadyRef.current = true;
    setLoadIssue(null);
    setWorldError(true);
    setWorldReady(true);
    setEnteringOnScroll(false);
    setScrollEntered(true);
    setScrollGone(true);
    startBgm();
  }, []);

  // v43: Restore antique Xuan-paper Wupeng-boat loader on Handscroll while keeping v35-v42 weak-network & anti-empty-water fixes!
  const unrollIntoWorld = useCallback(() => {
    primeAudio();
    setMountWorld(true);
    if (scrollEntered) return;

    if (webglSupported && !worldReadyRef.current) {
      pendingEntranceRef.current = true;
      setEnteringOnScroll(true);
      playGuqinChime(392.0, 0.45);
      return;
    }

    pendingEntranceRef.current = false;
    enterWorldNow();
  }, [scrollEntered, webglSupported, enterWorldNow]);

  const cancelScrollEnter = useCallback(() => {
    pendingEntranceRef.current = false;
    setEnteringOnScroll(false);
  }, []);

  const hideCursorTip = useCallback(() => {
    lastHoverKeyRef.current = null;
    const el = cursorTipElRef.current;
    if (el) {
      el.classList.remove("is-visible");
      el.style.transform = "translate3d(-999px, -999px, 0)";
    }
  }, []);

  const reopenHandscroll = useCallback(() => {
    resumeBgmAfterMedia();
    setFanOpen(false);
    setActiveSheetKey(null);
    setScrollEntered(false);
    setScrollGone(false);
    setEnteringOnScroll(false);
    setVeilActive(false);
    pendingEntranceRef.current = false;
    clearTimeout(veilTimerRef.current);
    clearTimeout(goneTimerRef.current);
    hideCursorTip();
  }, [hideCursorTip]);

  const handleOpenWork = useCallback((key) => {
    playGuqinChime(392.0, 0.55);
    hideCursorTip();
    if (key === "brochure") {
      setActiveSheetKey(null);
      setFanOpen(true);
    } else {
      setFanOpen(false);
      setActiveSheetKey(key);
    }
    try {
      window.history.replaceState(null, "", `#view-${key}`);
    } catch (_) {}
  }, [hideCursorTip]);

  const handleCloseModals = useCallback(() => {
    resumeBgmAfterMedia();
    setFanOpen(false);
    setActiveSheetKey(null);
    if (window.location.hash && window.location.hash.startsWith("#view-")) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch (_) {}
    }
  }, []);

  // Support deep links like #view-brochure, #view-intel, #view-web
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#view-")) {
      const key = hash.replace("#view-", "");
      if (ARTIFACT_ORDER.includes(key)) {
        setMountWorld(true);
        setScrollEntered(true);
        setScrollGone(true);
        setCurrentWaypoint(key);
        setTimeout(() => handleOpenWork(key), 220);
      }
    }
  }, [handleOpenWork]);

  const handleFlyTo = useCallback(
    (key) => {
      if (!scrollEntered) unrollIntoWorld();
      setOverviewActive(false);
      setCruiseActive(false);
      setCurrentWaypoint(key);
      if (worldRef.current) {
        worldRef.current.flyTo(key);
      }
    },
    [scrollEntered, unrollIntoWorld]
  );

  const handleReturnVista = useCallback(() => {
    setOverviewActive(false);
    setCruiseActive(false);
    setCurrentWaypoint("vista");
    if (worldRef.current) {
      worldRef.current.flyTo("vista");
    }
  }, []);

  const handleToggleCruise = useCallback(() => {
    setOverviewActive(false);
    setCruiseActive((prev) => {
      const next = !prev;
      if (worldRef.current) worldRef.current.setCruise(next);
      return next;
    });
  }, []);

  const handleToggleOverview = useCallback(() => {
    setCruiseActive(false);
    setOverviewActive((prev) => {
      const next = !prev;
      if (worldRef.current) worldRef.current.setOverview(next);
      return next;
    });
  }, []);

  const handleToggleAudio = useCallback(() => {
    setAudioOn(toggleGuqinAudio());
  }, []);

  const handleFlipBridgeFan = useCallback(() => {
    setBridgeFanFlipped((prev) => {
      const next = !prev;
      playGuqinChime(next ? 440 : 329.63, 0.52);
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(() => {
    const cfg = getSiteConfig();
    const ui = getUiCopy(lang);
    const email = (cfg.profile && cfg.profile.email) || "coldice0115@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    showToast((ui.copiedToast || "已复制邮箱：") + email);
  }, [lang, showToast]);

  const handleAutoDowngrade = useCallback(
    (nextTier) => {
      setQuality(nextTier);
      showToast(
        lang === "zh"
          ? `检测到低帧率，已自动切换至「${nextTier === "low" ? "流畅" : "标准"}」档以保丝滑`
          : `Auto-adjusted render tier to ${nextTier} for smooth FPS`
      );
    },
    [lang, showToast]
  );

  // ZERO-React-rerender cursor tooltip: mutates GPU transform directly via DOM ref (eliminates 60Hz stutter near bridges!)
  const handleHoverArtifact = useCallback(
    (info) => {
      const el = cursorTipElRef.current;
      if (!el) return;
      if (!info || !info.key || !scrollEntered || fanOpen || activeSheetKey) {
        if (lastHoverKeyRef.current !== null) {
          lastHoverKeyRef.current = null;
          el.classList.remove("is-visible");
          el.style.transform = "translate3d(-999px, -999px, 0)";
        }
        return;
      }
      if (lastHoverKeyRef.current !== info.key) {
        lastHoverKeyRef.current = info.key;
        const zh = lang === "zh";
        const isCurrent = info.key === currentWaypoint;
        const seal = zh ? (isCurrent ? (info.key === "brochure" ? "扇" : "启") : "飞") : (isCurrent ? (info.key === "brochure" ? "◈" : "↗") : "→");
        const meta = ARTIFACT_META[info.key];
        const label = isCurrent
          ? `${zh ? "细赏 · " : "Open · "}${getWorkTitle(info.key, lang)} ↗`
          : `${zh ? "飞往 · " : "Fly to · "}${meta ? pickText(meta.artifact, lang) : getWorkTitle(info.key, lang)}`;
        if (cursorSealElRef.current) cursorSealElRef.current.textContent = seal;
        if (cursorLabelElRef.current) cursorLabelElRef.current.textContent = label;
        el.classList.add("is-visible");
      }
      el.style.transform = `translate3d(${(info.x + 16).toFixed(1)}px, ${(info.y - 18).toFixed(1)}px, 0)`;
    },
    [scrollEntered, fanOpen, activeSheetKey, lang, currentWaypoint]
  );

  const handleClickArtifact = useCallback(
    (key) => {
      if (key === currentWaypoint) {
        handleOpenWork(key);
      } else {
        handleFlyTo(key);
      }
    },
    [currentWaypoint, handleOpenWork, handleFlyTo]
  );

  const isPaused = !scrollEntered || fanOpen || !!activeSheetKey;
  const handleRetry3D = useCallback(() => {
    if (isChunkLoadError(worldErrorDetail)) {
      try {
        window.location.reload();
        return;
      } catch (_) {}
    }
    setLoadIssue(null);
    setWorldError(false);
    worldReadyRef.current = false;
    setWorldReady(false);
    setLoadInfo({ progress: 0, loaded: 0, total: 0 });
    setWorldRetryKey((k) => k + 1);
  }, [worldErrorDetail]);

  const fallbackEl = (
    <FallbackGallery2D
      lang={lang}
      isRuntimeError={worldError && webglSupported}
      errorDetail={worldErrorDetail}
      onRetry3D={handleRetry3D}
      onReopenHandscroll={reopenHandscroll}
      onOpenWork={handleOpenWork}
    />
  );

  return (
    <>
      <div className="ink-viewport" aria-hidden={!scrollEntered}>
        {!webglSupported ? (
          fallbackEl
        ) : (
          mountWorld && (
            <WorldErrorBoundary
              key={worldRetryKey}
              fallback={fallbackEl}
              onError={(err) => {
                worldReadyRef.current = true;
                setWorldReady(true);
                setWorldError(true);
                setWorldErrorDetail(err && err.message ? String(err.message).slice(0, 140) : "");
                setEnteringOnScroll(false);
              }}
            >
              <Suspense fallback={null}>
                <JiangnanCanvas
                  ref={worldRef}
                  quality={quality}
                  paused={isPaused}
                  scrollEntered={scrollEntered}
                  bridgeFanFlipped={bridgeFanFlipped}
                  onReady={handleWorldReady}
                  onLoadProgress={setLoadInfo}
                  onLoadIssue={handleLoadIssue}
                  onWaypointChange={setCurrentWaypoint}
                  onCruiseChange={setCruiseActive}
                  onOverviewChange={setOverviewActive}
                  onHoverArtifact={handleHoverArtifact}
                  onClickArtifact={handleClickArtifact}
                  onAutoDowngrade={handleAutoDowngrade}
                />
              </Suspense>
            </WorldErrorBoundary>
          )
        )}
        <div className="ink-paper-grain" />
      </div>

      <HandscrollStage
        lang={lang}
        onSetLang={setLang}
        isOpening={scrollEntered}
        isGone={scrollGone}
        isEntering={enteringOnScroll}
        worldReady={worldReady}
        loadProgress={loadInfo.progress}
        loadCounts={{ loaded: loadInfo.loaded, total: loadInfo.total }}
        loadIssue={loadIssue}
        onReload3D={handleReload3D}
        onSwitch2D={handleSwitch2D}
        onUnroll={unrollIntoWorld}
        onCancelEnter={cancelScrollEnter}
        onCopyEmail={handleCopyEmail}
      />

      {/* Brisk 1.1s pure-GPU cloud-parting entrance transition (auto-clears after 1.14s) */}
      <div
        className={`dream-mist-veil ${veilActive ? "is-active" : ""}`}
        aria-hidden="true"
      >
        <div className="dream-mist-glow" />
        <div className="dream-mist-bank dream-mist-bank--left" />
        <div className="dream-mist-bank dream-mist-bank--right" />
        <div className="dream-mist-wisp dream-mist-wisp--upper" />
        <div className="dream-mist-wisp dream-mist-wisp--lower" />
      </div>

      {(mountWorld || scrollEntered) && (
      <WorldHud
        active={scrollEntered && webglSupported && !worldError}
        lang={lang}
        onSetLang={setLang}
        quality={quality}
        onSetQuality={setQuality}
        audioOn={audioOn}
        onToggleAudio={handleToggleAudio}
        cruiseActive={cruiseActive}
        onToggleCruise={handleToggleCruise}
        overviewActive={overviewActive}
        onToggleOverview={handleToggleOverview}
        currentWaypoint={currentWaypoint}
        bridgeFanFlipped={bridgeFanFlipped}
        onFlipBridgeFan={handleFlipBridgeFan}
        onFlyTo={handleFlyTo}
        onReturnVista={handleReturnVista}
        onReopenHandscroll={reopenHandscroll}
        onOpenWork={handleOpenWork}
        cursorTipElRef={cursorTipElRef}
        cursorSealElRef={cursorSealElRef}
        cursorLabelElRef={cursorLabelElRef}
      />
      )}

      <FanTheaterModal
        open={fanOpen}
        lang={lang}
        onClose={handleCloseModals}
        onPlayChime={playGuqinChime}
      />

      <WorkSheetModal
        activeKey={activeSheetKey}
        lang={lang}
        onClose={handleCloseModals}
        onMediaPlay={pauseBgmForMedia}
        onMediaStop={resumeBgmAfterMedia}
      />

      <div className={`global-toast ${toastMsg ? "is-visible" : ""}`} aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
