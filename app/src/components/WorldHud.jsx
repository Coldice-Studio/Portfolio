import React, { useEffect, useRef, useState } from "react";
import {
  ARTIFACT_ORDER,
  ARTIFACT_META,
  getWorkTitle,
  pickText
} from "../data/portfolioData";

const QUALITY_TIERS = [
  { id: "high", zh: "高配", en: "High" },
  { id: "medium", zh: "标准", en: "Mid" },
  { id: "low", zh: "流畅", en: "Fast" }
];

export default function WorldHud({
  active,
  lang,
  onSetLang,
  quality,
  onSetQuality,
  audioOn,
  onToggleAudio,
  cruiseActive,
  onToggleCruise,
  overviewActive,
  onToggleOverview,
  currentWaypoint,
  bridgeFanFlipped,
  onFlipBridgeFan,
  onFlyTo,
  onReturnVista,
  onReopenHandscroll,
  onOpenWork,
  cursorTipElRef,
  cursorSealElRef,
  cursorLabelElRef
}) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef(null);

  useEffect(() => {
    if (!settingsOpen) return undefined;
    const onDocClick = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener("pointerdown", onDocClick);
    return () => window.removeEventListener("pointerdown", onDocClick);
  }, [settingsOpen]);

  const zh = lang === "zh";
  const meta = ARTIFACT_META[currentWaypoint] || ARTIFACT_META.vista;
  const idx = ARTIFACT_ORDER.indexOf(currentWaypoint);
  const nextKey = idx >= 0 ? ARTIFACT_ORDER[(idx + 1) % ARTIFACT_ORDER.length] : "intel";

  const openLbl =
    currentWaypoint === "brochure"
      ? zh
        ? "大展开五叶折扇 ↗"
        : "Open 5-Leaf Fan ↗"
      : currentWaypoint === "poster"
        ? zh
          ? "展卷细赏 ↗"
          : "Unroll Scrolls ↗"
        : zh
          ? "启封细赏 ↗"
          : "Inspect ↗";

  return (
    <>
      <div className={`world-hud ${active ? "is-active" : ""}`}>
        <header className="ink-hud-top">
          <button type="button" className="ink-brand" onClick={onReturnVista}>
            <span className="ink-seal-mark" aria-hidden="true">沈</span>
            <span className="ink-brand__text">
              <span className="ink-brand__name">{zh ? "沈文松 Cold" : "Wensong Shen"}</span>
              <span className="ink-brand__sub">{zh ? "烟雨江南 · 太湖水墨长卷" : "MISTY JIANGNAN · INK SCROLL"}</span>
            </span>
          </button>

          <div className="ink-hud-right">
            <button
              type="button"
              className={`ink-pill ${cruiseActive ? "is-active" : ""}`}
              onClick={onToggleCruise}
            >
              {cruiseActive ? (zh ? "暂停漫游" : "Pause") : zh ? "漫游长卷" : "Cruise"}
            </button>

            <button
              type="button"
              className={`ink-pill ${overviewActive ? "is-active" : ""}`}
              onClick={onToggleOverview}
            >
              {overviewActive ? (zh ? "返回近景" : "Exit Aerial") : zh ? "俯瞰江南" : "Aerial"}
            </button>

            <button type="button" className="ink-pill" onClick={onReopenHandscroll}>
              {zh ? "履历手卷" : "Resume"}
            </button>

            <div className="ink-lang" role="group" aria-label="Language switch">
              <button
                type="button"
                className={lang === "zh" ? "is-active" : ""}
                onClick={() => onSetLang("zh")}
              >
                中
              </button>
              <button
                type="button"
                className={lang === "en" ? "is-active" : ""}
                onClick={() => onSetLang("en")}
              >
                EN
              </button>
            </div>

            {/* Compact popover folding Quality Tier + Guqin Audio to keep the top bar clean */}
            <div className="ink-settings-wrap" ref={settingsRef}>
              <button
                type="button"
                className={`ink-pill ${settingsOpen || audioOn ? "is-active" : ""}`}
                onClick={() => setSettingsOpen((prev) => !prev)}
                aria-expanded={settingsOpen}
                aria-label={zh ? "画质与音效设置" : "Quality and audio settings"}
              >
                <span aria-hidden="true">⚙</span>
                <span>{zh ? "雅设" : "Setup"}</span>
              </button>

              {settingsOpen && (
                <div className="ink-settings-popover" role="dialog" aria-label={zh ? "画质与音效" : "Settings"}>
                  <div className="ink-settings-row">
                    <span className="ink-settings-label">{zh ? "画质档位" : "Quality"}</span>
                    <div className="ink-quality" role="group" aria-label={zh ? "画质档位切换" : "Render quality tier"}>
                      {QUALITY_TIERS.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          className={quality === tier.id ? "is-active" : ""}
                          onClick={() => onSetQuality(tier.id)}
                        >
                          {zh ? tier.zh : tier.en}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="ink-settings-row">
                    <span className="ink-settings-label">{zh ? "古琴泛音" : "Guqin SFX"}</span>
                    <button
                      type="button"
                      className={`ink-pill ink-pill--audio ${audioOn ? "is-on" : ""}`}
                      onClick={onToggleAudio}
                    >
                      <span aria-hidden="true">♪</span>
                      <span>{audioOn ? (zh ? "已开启" : "On") : zh ? "已静音" : "Muted"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <nav className="spatial-left-rail" aria-label={zh ? "3D 水墨地标导航" : "3D Jiangnan landmarks"}>
          <div className="srail-group">{zh ? "江南长卷 · 七折顺游" : "7 CHAPTERS · CANAL"}</div>
          {ARTIFACT_ORDER.map((k) => (
            <button
              key={k}
              type="button"
              className={`srail-item ${currentWaypoint === k ? "is-active" : ""}`}
              onClick={() => onFlyTo(k)}
            >
              <span className="srail-dot" />
              <span>{pickText(ARTIFACT_META[k].rail, lang)}</span>
            </button>
          ))}
          <div className="srail-group" style={{ marginTop: 8 }}>
            {zh ? "卷首" : "SCROLL"}
          </div>
          <button type="button" className="srail-item" onClick={onReturnVista}>
            <span className="srail-dot" />
            <span>{zh ? "◎ 长卷开篇" : "◎ Scroll Opening"}</span>
          </button>
          <button type="button" className="srail-item" onClick={onReopenHandscroll}>
            <span className="srail-dot" />
            <span>{zh ? "↺ 重展履历手卷" : "↺ Reopen Resume"}</span>
          </button>
        </nav>

        <nav className="mobile-dock" aria-label={zh ? "移动端地标导航" : "Mobile landmark dock"}>
          {ARTIFACT_ORDER.map((k) => (
            <button
              key={k}
              type="button"
              className={currentWaypoint === k ? "is-active" : ""}
              onClick={() => onFlyTo(k)}
            >
              {pickText(ARTIFACT_META[k].short, lang)}
            </button>
          ))}
        </nav>

        <aside className="focus-card" aria-live="polite">
          <div className="focus-card__body">
            <div className="focus-card__meta">
              <span className="focus-card__artifact">{pickText(meta.artifact, lang)}</span>
              <span className="focus-card__sub">
                {meta.sub
                  ? pickText(meta.sub, lang)
                  : `${getWorkTitle(currentWaypoint, lang)} · ${zh ? "可 360° 拖动环看" : "Drag 360° to orbit"}`}
              </span>
            </div>
            <p className="focus-card__line">{pickText(meta.line, lang)}</p>
          </div>

          <div className="focus-card__actions">
            {meta.isVista ? (
              <>
                <button type="button" className="focus-sec-btn" onClick={onToggleCruise}>
                  {cruiseActive ? (zh ? "暂停漫游" : "Pause Cruise") : zh ? "顺流漫游" : "Cruise"}
                </button>
                <button type="button" className="focus-cta" onClick={() => onFlyTo("intel")}>
                  {zh ? "第一折 · 两仪亭 →" : "Chapter I · Pavilion →"}
                </button>
              </>
            ) : (
              <>
                {currentWaypoint === "brochure" && (
                  <button type="button" className="focus-sec-btn" onClick={onFlipBridgeFan}>
                    {bridgeFanFlipped
                      ? zh
                        ? "↻ 翻扇（英）"
                        : "↻ Flip (EN)"
                      : zh
                        ? "↻ 翻扇（中）"
                        : "↻ Flip (ZH)"}
                  </button>
                )}
                <button type="button" className="focus-sec-btn" onClick={() => onFlyTo(nextKey)}>
                  {zh ? "下一折 →" : "Next →"}
                </button>
                <button type="button" className="focus-cta" onClick={() => onOpenWork(currentWaypoint)}>
                  {openLbl}
                </button>
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Floating 3D Raycaster Cursor Seal Pill (Zero-React-rerender DOM ref driven!) */}
      <div
        ref={cursorTipElRef}
        className="ink-cursor-tip"
        style={{ transform: "translate3d(-999px, -999px, 0)" }}
        aria-hidden="true"
      >
        <span ref={cursorSealElRef} className="ink-cursor-tip__seal">飞</span>
        <span ref={cursorLabelElRef} />
      </div>
    </>
  );
}
