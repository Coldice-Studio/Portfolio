import React, { useEffect, useRef, useState } from "react";
import { ARTIFACT_ORDER, pickText } from "../data/portfolioData";

const QUALITY_TIERS = [
  { id: "high", zh: "高配", en: "High" },
  { id: "medium", zh: "标准", en: "Mid" },
  { id: "low", zh: "流畅", en: "Fast" }
];

// Concise, recruiter-clear 3D navigation & 1-sentence conclusion + 1 proof/method line per exhibit
export const CHAPTER_BRIEF = {
  vista: {
    isVista: true,
    name: { zh: "烟雨江南", en: "Misty Jiangnan" },
    tag: { zh: "七折作品", en: "7 Works" },
    line: {
      zh: "7 项 B2B 市场与创意技术案例，点击河岸展点直达详情。",
      en: "7 B2B marketing & creative-tech works along the canal."
    },
    proof: null
  },
  intel: {
    name: { zh: "两仪亭", en: "Taiji" },
    tag: { zh: "行业监测", en: "Intel" },
    line: {
      zh: "自研医药行业情报自动化追踪工具。",
      en: "Automated pharma market intelligence tracker."
    },
    proof: {
      zh: "Python 抓取 + 每日推送 · 覆盖国内外药包材动态",
      en: "Python pipeline · daily automated industry digest"
    }
  },
  codeVideo: {
    name: { zh: "浑天仪", en: "Sphere" },
    tag: { zh: "代码宣传片", en: "Code Film" },
    line: {
      zh: "用代码驱动三维动效呈现 AI 医药知识图谱。",
      en: "Code-driven 3D film for an AI pharma knowledge graph."
    },
    proof: {
      zh: "代码视频管线 · 零外包全流程视觉交付",
      en: "Programmatic video pipeline · end-to-end in-house delivery"
    }
  },
  expoVideo: {
    name: { zh: "古戏台", en: "Stage" },
    tag: { zh: "展会实景", en: "Expo Film" },
    line: {
      zh: "全球医药行业展会的现场品牌叙事短片。",
      en: "On-site brand film capturing global pharma expos."
    },
    proof: {
      zh: "20+ 场国内外展会实拍剪辑 · 官网与社媒复用",
      en: "20+ global expos · reused across web & social"
    }
  },
  poster: {
    name: { zh: "高幡阵", en: "Banners" },
    tag: { zh: "展会视觉", en: "Posters" },
    line: {
      zh: "医药展会主视觉与系列平面宣传系统。",
      en: "Key visuals and poster system for B2B pharma expos."
    },
    proof: {
      zh: "CPHI / 药机展主视觉 · 统一展台与物料识别",
      en: "CPHI & API China · unified booth & print identity"
    }
  },
  brochure: {
    name: { zh: "白石折扇", en: "Fan" },
    tag: { zh: "双语画册", en: "Brochure" },
    line: {
      zh: "面向海外买家的中英双语产品折页画册。",
      en: "Bilingual product brochure for global buyers."
    },
    proof: {
      zh: "5 折正反结构 · 技术参数与场景卖点合一",
      en: "5-panel dual-sided fold · specs paired with use cases"
    }
  },
  linkedin: {
    name: { zh: "飞鸿廊桥", en: "Bridge" },
    tag: { zh: "海外社媒", en: "LinkedIn" },
    line: {
      zh: "面向欧美药企决策层的 LinkedIn 内容矩阵。",
      en: "LinkedIn content engine for global pharma buyers."
    },
    proof: {
      zh: "行业专题 + 展会内容 · 持续拉动海外曝光与询盘",
      en: "Thought leadership & expo coverage · sustained global reach"
    }
  },
  web: {
    name: { zh: "水镜轩", en: "Hall" },
    tag: { zh: "官网重塑", en: "Corp Web" },
    line: {
      zh: "从品牌定位到前端交互的医药企业官网重塑。",
      en: "Full corporate website redesign from brand to UI."
    },
    proof: {
      zh: "双语架构 + 产品选型动线 · 提升 B2B 询盘转化",
      en: "Bilingual UX & product flow · built for B2B conversion"
    }
  }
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
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const settingsRef = useRef(null);

  // Collapse detail text & mobile left drawer automatically when switching chapters
  useEffect(() => {
    setMobileCardOpen(false);
    setMobileRailOpen(false);
  }, [currentWaypoint]);

  useEffect(() => {
    if (!mobileRailOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileRailOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileRailOpen]);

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
  const brief = CHAPTER_BRIEF[currentWaypoint] || CHAPTER_BRIEF.vista;
  const idx = ARTIFACT_ORDER.indexOf(currentWaypoint);
  const nextKey = idx >= 0 ? ARTIFACT_ORDER[(idx + 1) % ARTIFACT_ORDER.length] : "intel";

  const openLbl =
    currentWaypoint === "brochure"
      ? zh
        ? "展开折扇 ↗"
        : "Open Fan ↗"
      : currentWaypoint === "poster"
        ? zh
          ? "查看海报 ↗"
          : "View Posters ↗"
        : zh
          ? "查看详情 ↗"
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
              <span className="ink-brand__sub">{zh ? "烟雨江南 · 作品集" : "MISTY JIANGNAN · PORTFOLIO"}</span>
            </span>
          </button>

          <div className="ink-hud-right">
            <button
              type="button"
              className={`ink-pill hud-desktop-only ${cruiseActive ? "is-active" : ""}`}
              onClick={onToggleCruise}
            >
              {cruiseActive ? (zh ? "暂停漫游" : "Pause") : zh ? "漫游" : "Cruise"}
            </button>

            <button
              type="button"
              className={`ink-pill ${overviewActive ? "is-active" : ""}`}
              onClick={onToggleOverview}
            >
              <span className="hud-label-desktop">
                {overviewActive ? (zh ? "返回近景" : "Close") : zh ? "俯瞰" : "Aerial"}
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
              onClick={() => {
                setMobileRailOpen(false);
                setZenMode((prev) => !prev);
              }}
            >
              {zenMode ? (zh ? "显界" : "HUD") : zh ? "清屏" : "Clean"}
            </button>

            <button type="button" className="ink-pill hud-desktop-only" onClick={onReopenHandscroll}>
              {zh ? "履历" : "Resume"}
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

            <div className="ink-settings-wrap" ref={settingsRef}>
              <button
                type="button"
                className={`ink-pill ${settingsOpen ? "is-active" : ""}`}
                onClick={() => setSettingsOpen((prev) => !prev)}
                aria-expanded={settingsOpen}
                aria-label={zh ? "菜单与设置" : "Menu and settings"}
              >
                <span aria-hidden="true">⚙</span>
                <span className="hud-label-desktop">{zh ? "设置" : "Setup"}</span>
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
                      {cruiseActive ? (zh ? "暂停" : "Pause") : zh ? "开启" : "Start"}
                    </button>
                  </div>
                  <div className="ink-settings-row">
                    <span className="ink-settings-label">{zh ? "画质" : "Quality"}</span>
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
                    <span className="ink-settings-label">{zh ? "背景音" : "BGM"}</span>
                    <button
                      type="button"
                      className={`ink-pill ink-pill--audio ${audioOn ? "is-on" : ""}`}
                      onClick={onToggleAudio}
                    >
                      <span aria-hidden="true">♪</span>
                      <span>{audioOn ? (zh ? "开" : "On") : zh ? "关" : "Off"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <nav className="spatial-left-rail" aria-label={zh ? "3D 地标导航" : "3D Jiangnan landmarks"}>
          <div className="srail-group">{zh ? "七折导航" : "7 WORKS"}</div>
          {ARTIFACT_ORDER.map((k) => {
            const item = CHAPTER_BRIEF[k];
            if (!item) return null;
            return (
              <button
                key={k}
                type="button"
                className={`srail-item ${currentWaypoint === k ? "is-active" : ""}`}
                onClick={() => onFlyTo(k)}
              >
                <span className="srail-dot" />
                <span className="srail-text">
                  <span className="srail-name">{pickText(item.name, lang)}</span>
                  <span className="srail-tag">{pickText(item.tag, lang)}</span>
                </span>
              </button>
            );
          })}
          <button
            type="button"
            className={`srail-item srail-item--vista ${currentWaypoint === "vista" ? "is-active" : ""}`}
            onClick={onReturnVista}
          >
            <span className="srail-dot" />
            <span>{zh ? "◎ 卷首全景" : "◎ Vista"}</span>
          </button>
        </nav>

        {/* Mobile Option A: Left-edge slim vertical trigger + slide-out 7-chapter drawer (keeps bottom 100% single-bar!) */}
        <button
          type="button"
          className={`mobile-rail-trigger ${mobileRailOpen ? "is-open" : ""}`}
          onClick={() => setMobileRailOpen((prev) => !prev)}
          aria-expanded={mobileRailOpen}
          aria-controls="mobile-rail-drawer"
          aria-label={zh ? "展开七折导航" : "Toggle 7 works navigation"}
        >
          <span className="mrail-trig__title">{zh ? "七折" : "7W"}</span>
          <span className="mrail-trig__prog">{idx >= 0 ? `${idx + 1}/7` : zh ? "全景" : "All"}</span>
          <span className="mrail-trig__chev" aria-hidden="true">{mobileRailOpen ? "‹" : "›"}</span>
        </button>

        {mobileRailOpen && (
          <div
            className="mobile-rail-backdrop"
            onClick={() => setMobileRailOpen(false)}
            aria-hidden="true"
          />
        )}

        <aside
          id="mobile-rail-drawer"
          className={`mobile-rail-drawer ${mobileRailOpen ? "is-open" : ""}`}
          aria-hidden={!mobileRailOpen}
          aria-label={zh ? "移动端七折导航" : "Mobile 7 works navigation"}
        >
          <div className="mobile-rail-drawer__head">
            <span className="mobile-rail-drawer__title">{zh ? "七折导航" : "7 WORKS"}</span>
            <button
              type="button"
              className="mobile-rail-drawer__close"
              onClick={() => setMobileRailOpen(false)}
              aria-label={zh ? "收起导航" : "Close navigation"}
            >
              ×
            </button>
          </div>
          <div className="mobile-rail-drawer__list">
            {ARTIFACT_ORDER.map((k) => {
              const item = CHAPTER_BRIEF[k];
              if (!item) return null;
              return (
                <button
                  key={k}
                  type="button"
                  className={`mrail-item ${currentWaypoint === k ? "is-active" : ""}`}
                  onClick={() => {
                    onFlyTo(k);
                    setMobileRailOpen(false);
                  }}
                >
                  <span className="mrail-dot" />
                  <span className="mrail-name">{pickText(item.name, lang)}</span>
                  <span className="mrail-tag">{pickText(item.tag, lang)}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className={`mrail-item mrail-item--vista ${currentWaypoint === "vista" ? "is-active" : ""}`}
            onClick={() => {
              onReturnVista();
              setMobileRailOpen(false);
            }}
          >
            <span className="mrail-dot" />
            <span className="mrail-name">{zh ? "◎ 卷首全景" : "◎ Vista"}</span>
          </button>
        </aside>

        <aside
          className={`focus-card ${mobileCardOpen ? "is-mobile-expanded" : "is-mobile-compact"}`}
          aria-live="polite"
        >
          <div className="focus-card__body">
            <div className="focus-card__meta">
              <span className="focus-card__artifact">{pickText(brief.name, lang)}</span>
              <span className="focus-card__sep" aria-hidden="true">|</span>
              <span className="focus-card__sub">{pickText(brief.tag, lang)}</span>
              <button
                type="button"
                className="focus-mobile-toggle"
                onClick={() => setMobileCardOpen((prev) => !prev)}
                aria-expanded={mobileCardOpen}
              >
                {mobileCardOpen ? (zh ? "收起 ⌄" : "Hide ⌄") : zh ? "简介 ⌃" : "Info ⌃"}
              </button>
            </div>
            <p className="focus-card__line">{pickText(brief.line, lang)}</p>
          </div>

          <div className="focus-card__actions">
            {brief.isVista ? (
              <>
                <button type="button" className="focus-sec-btn hud-mobile-only" onClick={onToggleCruise}>
                  {cruiseActive ? (zh ? "暂停" : "Pause") : zh ? "漫游" : "Cruise"}
                </button>
                <button type="button" className="focus-cta" onClick={() => onFlyTo("intel")}>
                  {zh ? "两仪亭 · 行业监测 →" : "Start · Intel →"}
                </button>
              </>
            ) : (
              <>
                {currentWaypoint === "brochure" && (
                  <button type="button" className="focus-sec-btn" onClick={onFlipBridgeFan}>
                    {bridgeFanFlipped ? (zh ? "↻ 正面" : "↻ Front") : zh ? "↻ 反面" : "↻ Back"}
                  </button>
                )}
                <button type="button" className="focus-sec-btn" onClick={() => onFlyTo(nextKey)}>
                  {zh ? "下一项 →" : "Next →"}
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
