import React, { useEffect, useState } from "react";
import {
  getIntelData,
  getLinkedinData,
  getSiteConfig,
  getUiCopy,
  pickText,
  resolveHdMedia,
  resolveLogoSrc
} from "../data/portfolioData";
import { CHAPTER_BRIEF } from "./WorldHud";

function renderLinkedText(copy, hashtags) {
  const parts = String(copy || "").split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#0a66c2", fontWeight: 600, textDecoration: "none" }}
          >
            {part}
          </a>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
      {hashtags ? (
        <>
          {"\n\n"}
          <span style={{ color: "#0a66c2", fontWeight: 600 }}>{hashtags}</span>
        </>
      ) : null}
    </>
  );
}

export default function WorkSheetModal({ activeKey, lang, onClose, onMediaPlay, onMediaStop }) {
  const [intelTab, setIntelTab] = useState("industry");
  const [intelCompany, setIntelCompany] = useState("all");
  const [liExpanded, setLiExpanded] = useState({});
  const [liTranslated, setLiTranslated] = useState({});
  const [activePosterIdx, setActivePosterIdx] = useState(null);
  const [webMode, setWebMode] = useState("desktop");

  useEffect(() => {
    setActivePosterIdx(null);
    setWebMode("desktop");
  }, [activeKey]);

  useEffect(() => {
    if (!activeKey) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeKey, onClose]);

  if (!activeKey) return null;

  const zh = lang === "zh";
  const cfg = getSiteConfig();
  const ui = getUiCopy(lang);
  const project = cfg.projects && cfg.projects[activeKey];

  let panelMod = "sheet-panel--theater sheet-panel--xuan";
  let titleText = "";

  if (activeKey === "intel") {
    panelMod = "sheet-panel--taiji";
    titleText = zh ? "两仪亭 · 两仪镜 — 行业情报监测" : "Taiji Pavilion · Peer Media Monitor";
  } else if (activeKey === "linkedin") {
    panelMod = "sheet-panel--narrow sheet-panel--xuan";
    titleText = zh ? "飞鸿廊桥 · 海外领英矩阵" : "Covered Bridge · LinkedIn Matrix";
  } else if (project) {
    const isDark = activeKey === "codeVideo" || activeKey === "web";
    panelMod =
      project.type === "web"
        ? "sheet-panel--web sheet-panel--obsidian"
        : isDark
          ? "sheet-panel--theater sheet-panel--obsidian"
          : "sheet-panel--theater sheet-panel--xuan";
    const prefix =
      activeKey === "poster"
        ? zh
          ? "高幡阵 · 展会视觉 — "
          : "Banner Array · "
        : activeKey === "codeVideo"
          ? zh
            ? "浑天仪 · "
            : "Armillary Sphere · "
          : activeKey === "expoVideo"
            ? zh
              ? "古戏台 · "
              : "Opera Stage · "
            : activeKey === "web"
              ? zh
                ? "水镜轩 · "
                : "Water Mirror Hall · "
              : "";
    titleText = prefix + pickText(project.cardTitle, lang);
  }

  const renderIntel = () => {
    const data = getIntelData();
    if (!data) return null;
    const isInd = intelTab === "industry";
    const companies = data.companies || [];
    const filteredList = intelCompany === "all" ? companies : companies.filter((c) => c.key === intelCompany);

    return (
      <>
        <div className="ov-intel-header" style={{ background: "#f5f5f4" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6 }}>
            <div style={{ fontFamily: "var(--font-serif-cn)", fontSize: 20, fontWeight: 700 }}>
              {zh ? "☯ 两仪镜 · 同行媒体看板" : "Peer Media Monitor"}
            </div>
            <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "#71717a" }}>
              {zh ? "PEER MEDIA MONITOR" : "PYTHON PIPELINE · DAILY DIGEST"}
            </div>
          </div>
          {!zh && (
            <div style={{ fontSize: 12, color: "#52525b", marginTop: 6 }}>
              Automated B2B pharma elastomer &amp; packaging tracker (original links in EN/ZH; Chinese executive digests below).
            </div>
          )}
          <div className="ov-intel-tabs">
            <button
              type="button"
              className={`ov-intel-tab ${isInd ? "is-active" : ""}`}
              onClick={() => setIntelTab("industry")}
            >
              <div style={{ fontSize: 15, fontWeight: 600 }}>{zh ? "左阴 · 行业速递" : "Industry Pulse"}</div>
              <div className="font-mono" style={{ fontSize: 10.5, marginTop: 2 }}>{zh ? "INDUSTRY PULSE" : "LIVE FEED"}</div>
            </button>
            <button
              type="button"
              className={`ov-intel-tab ${!isInd ? "is-active" : ""}`}
              onClick={() => setIntelTab("monthly")}
            >
              <div style={{ fontSize: 15, fontWeight: 600 }}>{zh ? "右阳 · 月度复盘" : "Monthly Digest"}</div>
              <div className="font-mono" style={{ fontSize: 10.5, marginTop: 2 }}>{zh ? "MONTHLY DIGEST" : "TREND RECAP"}</div>
            </button>
          </div>
        </div>

        {isInd ? (
          <div className="ov-intel-panel">
            <div style={{ fontSize: 13, color: "#52525b" }}>
              {ui.intelUpdated} <strong style={{ color: "#111114" }}>{data.updateDate}</strong> ·{" "}
              <strong style={{ color: "#111114" }}>{data.totalCount}</strong> {ui.intelRecords} ·{" "}
              <strong style={{ color: "#111114" }}>{data.activeCompanyCount}</strong> {ui.intelCompanies}
            </div>
            <div className="ov-chip-bar">
              <button
                type="button"
                className={`ov-chip ${intelCompany === "all" ? "is-active" : ""}`}
                onClick={() => setIntelCompany("all")}
              >
                {ui.intelAll} ({data.totalCount})
              </button>
              {companies.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`ov-chip ${intelCompany === c.key ? "is-active" : ""}`}
                  onClick={() => setIntelCompany(c.key)}
                >
                  {c.name} ({c.items.length})
                </button>
              ))}
            </div>

            {intelCompany === "all" && Array.isArray(data.summary) && data.summary.length > 0 && (
              <div className="ov-summary-box">
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{ui.intelHighlights}</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "#2c2b28" }}>
                  {data.summary.map((s, idx) => (
                    <li key={idx} style={{ margin: "4px 0" }}>{s}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              {filteredList.map((c) => {
                let prevCat = null;
                return (
                  <div key={c.key} className="ov-company">
                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>
                      {c.name}{" "}
                      <span style={{ fontSize: 12.5, fontWeight: 400, color: "#71717a" }}>({c.items.length})</span>
                    </div>
                    {c.items.map((it, idx) => {
                      const cat = it.category || "";
                      const sep = prevCat !== null && prevCat !== cat;
                      prevCat = cat;
                      return (
                        <div key={idx} className={`ov-item ${sep ? "ov-item--sep" : ""}`}>
                          <div>
                            <a href={it.url} target="_blank" rel="noopener noreferrer">{it.title}</a>
                          </div>
                          <div style={{ fontSize: 12, color: "#71717a", marginTop: 4, display: "flex", gap: 8, flexWrap: "wrap" }}>
                            {it.source && <span>[{it.source}]</span>}
                            {cat && <span>· {cat}</span>}
                            {it.date && <span>· {it.date}</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="ov-intel-panel">
            {!data.monthly ? (
              <div style={{ color: "#71717a" }}>{zh ? "暂无月度复盘" : "No monthly digest available."}</div>
            ) : (
              <>
                <div style={{ fontSize: 13, color: "#52525b", marginBottom: 18 }}>
                  {ui.intelPeriod} <strong style={{ color: "#111114" }}>{data.monthly.period}</strong>
                </div>
                <div className="ov-summary-box">
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{ui.intelMonthlySummary}</div>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.75, color: "#27272a" }}>{data.monthly.summary}</p>
                </div>
                {(data.monthly.sections || []).map((sec, sIdx) => (
                  <div key={sIdx}>
                    {sec.heading && (
                      <h3 style={{ fontSize: 15.5, fontWeight: 700, margin: "26px 0 12px", paddingBottom: 7, borderBottom: "1px solid rgba(17,17,20,0.08)" }}>
                        {sec.heading}
                      </h3>
                    )}
                    {sec.type === "table" ? (
                      <div style={{ overflowX: "auto" }}>
                        <table className="ov-table">
                          <thead>
                            <tr>
                              {sec.headers.map((h, hIdx) => <th key={hIdx}>{h}</th>)}
                            </tr>
                          </thead>
                          <tbody>
                            {sec.rows.map((r, rIdx) => (
                              <tr key={rIdx}>
                                {r.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    style={sec.nowrapCols && sec.nowrapCols.includes(cIdx) ? { whiteSpace: "nowrap", color: "#52525b" } : undefined}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : sec.type === "trends" ? (
                      sec.items.map((tr, tIdx) => (
                        <div key={tIdx} style={{ marginBottom: 14 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{tr.title}</div>
                          <p style={{ margin: 0, fontSize: 13.5, color: "#27272a", lineHeight: 1.75 }}>{tr.desc}</p>
                        </div>
                      ))
                    ) : (
                      (sec.items || []).map((p, pIdx) => (
                        <p key={pIdx} style={{ fontSize: 13.5, lineHeight: 1.75 }}>{p}</p>
                      ))
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </>
    );
  };

  const renderLinkedin = () => {
    const data = getLinkedinData();
    if (!data) return null;
    const brand = data.brand || {};
    const posts = data.posts || [];

    return (
      <div className="ov-li-wrap">
        {posts.map((post) => {
          const showTrans = zh && !!liTranslated[post.id] && !!post.zhCopy;
          const activeCopy = showTrans ? post.zhCopy : post.copy;
          const isLong = (activeCopy || "").length > (showTrans ? 110 : 220);
          const expanded = !!liExpanded[post.id] || !isLong;

          return (
            <article
              key={post.id}
              className="ov-li-card"
              style={{ borderRadius: 8, border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", marginBottom: 12 }}
            >
              <div style={{ padding: "12px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  {brand.avatar && (
                    <img
                      src={resolveLogoSrc(brand.avatar)}
                      alt={brand.author}
                      style={{ width: 48, height: 48, borderRadius: 4, objectFit: "cover", border: "1px solid rgba(0,0,0,0.08)", flexShrink: 0 }}
                      decoding="async"
                    />
                  )}
                  <div>
                    <a
                      href={post.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 14, fontWeight: 700, color: "rgba(0,0,0,0.9)", textDecoration: "none", display: "block" }}
                    >
                      {brand.author}
                    </a>
                    <div style={{ fontSize: 12, color: "rgba(0,0,0,0.6)", marginTop: 1 }}>{brand.industry}</div>
                  </div>
                </div>
                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "rgba(0,0,0,0.45)", textDecoration: "none", fontSize: 14, padding: "4px 6px" }}
                  >
                    ↗
                  </a>
                )}
              </div>

              <div style={{ padding: "10px 16px 12px", fontSize: 14, lineHeight: 1.55, color: "rgba(0,0,0,0.9)" }}>
                <div className={expanded ? "" : "li-clamp-3"} style={{ whiteSpace: "pre-line", wordBreak: "break-word" }}>
                  {renderLinkedText(activeCopy, post.hashtags)}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6, flexWrap: "wrap" }}>
                  {isLong && (
                    <button
                      type="button"
                      onClick={() => setLiExpanded((prev) => ({ ...prev, [post.id]: !prev[post.id] }))}
                      style={{ border: 0, background: "none", padding: 0, color: "rgba(0,0,0,0.6)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
                    >
                      {expanded ? (zh ? "收起" : "show less") : zh ? "...更多" : "...more"}
                    </button>
                  )}
                  {zh && post.zhCopy && (
                    <button
                      type="button"
                      onClick={() => {
                        setLiTranslated((prev) => {
                          const nextVal = !prev[post.id];
                          if (nextVal) setLiExpanded((ex) => ({ ...ex, [post.id]: true }));
                          return { ...prev, [post.id]: nextVal };
                        });
                      }}
                      style={{ border: 0, background: "none", padding: 0, color: "#0a66c2", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
                    >
                      {showTrans ? "显示原文" : "显示译文"}
                    </button>
                  )}
                </div>
              </div>

              {post.type === "loopVideo" && post.videoSrc ? (
                <video
                  src={post.videoSrc}
                  poster={post.posterSrc || ""}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  style={{ width: "100%", display: "block", background: "#000" }}
                />
              ) : post.type === "video" && post.videoSrc ? (
                <video
                  src={post.videoSrc}
                  poster={post.posterSrc || ""}
                  controls
                  playsInline
                  preload="none"
                  onPlay={onMediaPlay}
                  onPause={onMediaStop}
                  onEnded={onMediaStop}
                  style={{ width: "100%", display: "block", background: "#000" }}
                />
              ) : post.type === "image" && post.imageSrc ? (
                <img
                  src={post.imageSrc}
                  alt={post.imageAlt || "LinkedIn"}
                  style={{ width: "100%", height: "auto", display: "block", borderTop: "1px solid rgba(0,0,0,0.06)" }}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
            </article>
          );
        })}
      </div>
    );
  };

  const renderProject = () => {
    if (!project) return null;
    const media = project.media || {};
    let stage = null;

    if (project.type === "web") {
      stage = (
        <>
          <div className="mode-bar">
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                className={`mode-pill ${webMode === "desktop" ? "is-active" : ""}`}
                onClick={() => setWebMode("desktop")}
              >
                DESKTOP
              </button>
              <button
                type="button"
                className={`mode-pill ${webMode === "mobile" ? "is-active" : ""}`}
                onClick={() => setWebMode("mobile")}
              >
                MOBILE
              </button>
            </div>
            {media.demoUrl && (
              <a href={media.demoUrl} target="_blank" rel="noopener noreferrer" className="mode-pill is-active">
                {zh ? "全屏体验 Demo ↗" : "Open Full Demo ↗"}
              </a>
            )}
          </div>

          {/* Single persistent iframe smoothly resizing between DESKTOP & MOBILE (zero reload flash!) */}
          <div className={`web-demo-frame ${webMode === "mobile" ? "is-mobile" : "is-desktop"}`}>
            {webMode === "desktop" ? (
              <div className="web-demo-chrome">
                <div className="web-demo-dots"><span /><span /><span /></div>
                <div className="web-demo-url">Redesign Demo</div>
                <div style={{ width: 36 }} />
              </div>
            ) : (
              <div className="web-demo-phone__notch" />
            )}
            <iframe
              className="web-demo-iframe-shared"
              src={media.demoUrl}
              title="HUALAN Responsive Web Demo"
            />
          </div>
        </>
      );
    } else if (project.type === "poster" && Array.isArray(media.posterImages)) {
      if (activePosterIdx !== null && media.posterImages[activePosterIdx]) {
        const pItem = media.posterImages[activePosterIdx];
        stage = (
          <div className="poster-zoom-stage">
            <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <button type="button" className="mode-pill is-active" onClick={() => setActivePosterIdx(null)}>
                {zh ? "← 返回三幅卷轴" : "← All Scrolls"}
              </button>
              <span style={{ fontFamily: "var(--font-serif-cn)", fontSize: 13, fontWeight: 700, color: "#27272a" }}>
                {pickText(pItem.label, lang)}
              </span>
            </div>
            <img
              src={resolveHdMedia(pItem.src)}
              alt={pickText(pItem.label, lang)}
              decoding="async"
              onClick={() => setActivePosterIdx(null)}
            />
          </div>
        );
      } else {
        stage = (
          <div className="scroll-gallery-stage">
            {media.posterImages.map((pItem, i) => (
              <button
                key={i}
                type="button"
                className="silk-scroll-item"
                onClick={() => setActivePosterIdx(i)}
              >
                <div className="silk-roller" />
                <div className="silk-mount">
                  <img
                    src={resolveHdMedia(pItem.src)}
                    alt={pickText(pItem.label, lang)}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="silk-roller" />
                <span className="silk-caption">{pickText(pItem.label, lang)}</span>
              </button>
            ))}
          </div>
        );
      }
    } else if (project.type === "video" && media.videoSrc) {
      stage = (
        <video
          className="real-media-video"
          src={media.videoSrc}
          poster={media.posterSrc || undefined}
          controls
          playsInline
          autoPlay
          preload="metadata"
          onPlay={onMediaPlay}
          onPause={onMediaStop}
          onEnded={onMediaStop}
        />
      );
    }

    const chapterProof = CHAPTER_BRIEF[activeKey] && CHAPTER_BRIEF[activeKey].proof;

    return (
      <>
        <div className="theater-stage">{stage}</div>
        {chapterProof && (
          <div className="theater-proof-strip">
            <span className="theater-proof-strip__badge">{zh ? "核心亮点" : "KEY IMPACT"}</span>
            <span className="theater-proof-strip__text">{pickText(chapterProof, lang)}</span>
          </div>
        )}
        <div className="theater-meta">
          <div>
            <div className="t-meta-label">{ui.lbDeliverable}</div>
            <div className="t-meta-val">{pickText(project.deliverable, lang)}</div>
          </div>
          <div>
            <div className="t-meta-label">{ui.lbTools}</div>
            <div className="t-meta-val">{pickText(project.tools, lang)}</div>
          </div>
          <div>
            <div className="t-meta-label">{ui.lbNote}</div>
            <div className="t-meta-val t-meta-val--muted">{pickText(project.note, lang)}</div>
          </div>
        </div>
      </>
    );
  };

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`sheet-panel ${panelMod}`}>
        <div className="sheet-head">
          <div id="sheet-title" className="sheet-head__title">{titleText}</div>
          <div className="sheet-head__right">
            <span className="sheet-hint">{zh ? "点击空白处返回" : "Click outside to return"}</span>
            <button type="button" className="sheet-close" onClick={onClose} aria-label={zh ? "关闭" : "Close"}>
              ✕
            </button>
          </div>
        </div>
        <div className="sheet-body">
          {activeKey === "intel"
            ? renderIntel()
            : activeKey === "linkedin"
              ? renderLinkedin()
              : renderProject()}
        </div>
      </div>
    </div>
  );
}

