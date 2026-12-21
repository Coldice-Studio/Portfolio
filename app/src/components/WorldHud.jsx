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

const WORK_TAGS = {
  intel:     { zh: "行业监测工具", en: "Intel" },
  codeVideo: { zh: "代码宣传片",   en: "Code Film" },
  expoVideo: { zh: "展会实景片",   en: "Expo Film" },
  poster:    { zh: "展会视觉海报", en: "Posters" },
  brochure:  { zh: "双语产品画册", en: "Brochure" },
  linkedin:  { zh: "海外社媒传播", en: "LinkedIn" },
  web:       { zh: "企业官网重塑", en: "Corp Web" }
};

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
  const [mobileCardOpen, setMobileCardOpen] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const settingsRef = useRef(null);

  // Collapse detail text automatically when switching chapters on mobile so the new exhibit stays unobstructed
  useEffect(() => {
    setMobileCardOpen(false);
  }, [currentWaypoint]);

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
        ? "展开五叶折扇 ↗"
        : "Open Fan ↗"
      : currentWaypoint === "poster"
        ? zh
          ? "展卷细赏 ↗"
          : "View Scrolls ↗"
        : zh
          ? "启封细赏 ↗"
          : "Inspect ↗";

  return (
    <>
      <div className={`world-hud ${active ? "is-active" : ""} ${zenMode ? "is-zen" : ""}`}>
        <header className="ink-hud-top">
          <button type="button" className="ink-brand" onClick={onReturnVista}>
            <img src="./shen-seal.webp" alt="沈" className="seal ink-seal-mark" draggable={false} />
            <span className="ink-brand__text">
              <span className="ink-brand__name">
                <span className="hud-label-desktop">{zh ? "沈文松 Cold" : "Wensong Shen"}</span>
                <span className="hud-label-mobile">{zh ? "沈文松" : "Cold"}</span>
              </span>
              <span className="ink-brand__sub">{zh ? "烟雨江南 · 太湖水墨长卷" : "MISTY JIANGNAN · INK SCROLL"}</span>
            </span>
          </button>

          <div className="ink-hud-right">
            <button
              type="button"
              className={`ink-pill hud-desktop-only ${cruiseActive ? "is-active" : ""}`}
              onClick={onToggleCruise}
            >
              {cruiseActive ? (zh ? "暂停漫游" : "Pause") : zh ? "漫游长卷" : "Cruise"}
            </button>

            <button
              type="button"
              className={`ink-pill ${overviewActive ? "is-active" : ""}`}
              onClick={onToggleOverview}
            >
              <span className="hud-label-desktop">
                {overviewActive ? (zh ? "返回近景" : "Exit Aerial") : zh ? "俯瞰江南" : "Aerial"}
              </span>
              <span className="hud-label-mobile">
                {overviewActive ? (zh ? "近景" : "Close") : zh ? "俯瞰" : "Aerial"}
              </span>
            </button>

            <button
              type="button"
              className="ink-pill hud-mobile-only"
              onClick={onReopenHandscroll}
            >
              {zh ? "履历" : "CV"}
            </button>

            <button
              type="button"
              className="ink-pill hud-mobile-only"
              onClick={() => onSetLang(zh ? "en" : "zh")}
              aria-label={zh ? "切换英文" : "Switch to Chinese"}
            >
              {zh ? "EN" : "中"}
            </button>

            <button
              type="button"
              className={`ink-pill hud-mobile-only ${zenMode ? "is-active" : ""}`}
              onClick={() => setZenMode((prev) => !prev)}
            >
              {zenMode ? (zh ? "显界" : "HUD") : zh ? "清屏" : "Clean"}
            </button>

            <button type="button" className="ink-pill hud-desktop-only" onClick={onReopenHandscroll}>
              {zh ? "履历手卷" : "Resume"}
            </button>

            <div className="ink-lang hud-desktop-only" role="group" aria-label="Language switch">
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

            {/* Compact popover folding Quality Tier + Guqin Audio (+ Cruise/Resume/Lang on mobile!) */}
            <div className="ink-settings-wrap" ref={settingsRef}>
              <button
                type="button"
                className={`ink-pill ${settingsOpen || audioOn ? "is-active" : ""}`}
                onClick={() => setSettingsOpen((prev) => !prev)}
                aria-expanded={settingsOpen}
                aria-label={zh ? "菜单与雅设" : "Menu and settings"}
              >
                <span aria-hidden="true">⚙</span>
                <span className="hud-label-desktop">{zh ? "雅设" : "Setup"}</span>
              </button>

              {settingsOpen && (
                <div className="ink-settings-popover" role="dialog" aria-label={zh ? "画质与音效" : "Settings"}>
                  <div className="ink-settings-row hud-mobile-row">
                    <span className="ink-settings-label">{zh ? "自动漫游" : "Cruise"}</span>
                    <button
                      type="button"
                      className={`ink-pill ${cruiseActive ? "is-active" : ""}`}
                      onClick={() => {
                        onToggleCruise();
                        setSettingsOpen(false);
                      }}
                    >
                      {cruiseActive ? (zh ? "暂停漫游" : "Pause") : zh ? "漫游长卷" : "Start Cruise"}
                    </button>
                  </div>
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
          {ARTIFACT_ORDER.map((k) => {
            const tag = WORK_TAGS[k] ? pickText(WORK_TAGS[k], lang) : "";
            return (
              <button
                key={k}
                type="button"
                className={`srail-item ${currentWaypoint === k ? "is-active" : ""}`}
                onClick={() => onFlyTo(k)}
              >
                <span className="srail-dot" />
                <span className="srail-text">
                  <span className="srail-name">{pickText(ARTIFACT_META[k].rail, lang)}</span>
                  {tag && <span className="srail-tag">{tag}</span>}
                </span>
              </button>
            );
          })}
          <div className="srail-group" style={{ marginTop: 8 }}>
            {zh ? "卷首" : "SCROLL"}
          </div>
          <button type="button" className="srail-item" onClick={onReturnVista}>
            <span className="srail-dot" />
            <span>{zh ? "◎ 长卷开篇" : "◎ Scroll Opening"}</span>
          </button>
        </nav>

        <div className="mobile-dock-wrap">
          <nav className="mobile-dock" aria-label={zh ? "移动端地标导航" : "Mobile landmark dock"}>
            {ARTIFACT_ORDER.map((k) => {
              const tag = WORK_TAGS[k] ? pickText(WORK_TAGS[k], lang) : "";
              return (
                <button
                  key={k}
                  type="button"
                  className={currentWaypoint === k ? "is-active" : ""}
                  onClick={() => onFlyTo(k)}
                >
                  <span className="mdock-name">{pickText(ARTIFACT_META[k].short, lang)}</span>
                  {tag && <span className="mdock-tag">{tag}</span>}
                </button>
              );
            })}
          </nav>
          <span className="mobile-dock-fade" aria-hidden="true">›</span>
        </div>

        <aside
          className={`focus-card ${mobileCardOpen ? "is-mobile-expanded" : "is-mobile-compact"}`}
          aria-live="polite"
        >
          <div className="focus-card__body">
            <div className="focus-card__meta">
              <span className="focus-card__artifact">{pickText(meta.artifact, lang)}</span>
              <span className="focus-card__sub">
                {meta.sub
                  ? pickText(meta.sub, lang)
                  : `${getWorkTitle(currentWaypoint, lang)} · ${zh ? "可 360° 拖动环看" : "Drag 360° to orbit"}`}
              </span>
              <button
                type="button"
                className="focus-mobile-toggle"
                onClick={() => setMobileCardOpen((prev) => !prev)}
                aria-expanded={mobileCardOpen}
              >
                {mobileCardOpen ? (zh ? "收起 ⌄" : "Hide ⌄") : zh ? "简介 ⌃" : "Info ⌃"}
              </button>
            </div>
            <p className="focus-card__line">{pickText(meta.line, lang)}</p>
          </div>

          <div className="focus-card__actions">
            {meta.isVista ? (
              <>
                <button type="button" className="focus-sec-btn hud-mobile-only" onClick={onToggleCruise}>
                  {cruiseActive ? (zh ? "暂停漫游" : "Pause Cruise") : zh ? "顺流漫游" : "Cruise"}
                </button>
                <button type="button" className="focus-cta" onClick={() => onFlyTo("intel")}>
                  {zh ? "第一折 · 行业监测工具 →" : "Ch.1 · Intel Tool →"}
                </button>
              </>
            ) : (
              <>
                {currentWaypoint === "brochure" && (
                  <button type="button" className="focus-sec-btn" onClick={onFlipBridgeFan}>
                    {bridgeFanFlipped
                      ? zh
                        ? "↻ 翻回正面"
                        : "↻ Flip Front"
                      : zh
                        ? "↻ 翻看反面"
                        : "↻ Flip Back"}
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
        <span ref={cursorSealElRef} className="ink-cursor-tip__seal">{zh ? "飞" : "→"}</span>
        <span ref={cursorLabelElRef} />
      </div>
    </>
  );
}
