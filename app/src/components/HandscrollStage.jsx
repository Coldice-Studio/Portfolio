import React, { useState } from "react";
import { getSiteConfig, getUiCopy, pickText, resolveLogoSrc } from "../data/portfolioData";

function logoBadgeClass(style, base) {
  if (style === "dark") return `${base} ${base}--dark`;
  if (style === "bleed") return `${base} ${base}--bleed`;
  return base;
}

export default function HandscrollStage({
  lang,
  onSetLang,
  isOpening,
  isGone,
  worldReady,
  onUnroll,
  onCopyEmail
}) {
  const [activeExpIndex, setActiveExpIndex] = useState(0);
  const cfg = getSiteConfig();
  const ui = getUiCopy(lang);
  const zh = lang === "zh";
  const about = cfg.about || {};
  const exps = about.experience || [];
  const edus = about.education || [];
  const profile = cfg.profile || {};
  const links = profile.links || {};
  const curExp = exps[activeExpIndex] || exps[0];

  const curtainClass = [
    "scroll-curtain",
    isOpening ? "is-opening" : "",
    isGone ? "is-gone" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id="scroll-curtain"
      className={curtainClass}
      aria-label={zh ? "沈文松纯白横幅履历手卷" : "Wensong Shen Horizontal Resume Handscroll"}
    >
      <div className="h-scroll-object">
        <div className="h-scroll-rod h-scroll-rod--left" aria-hidden="true" />

        <div className="h-scroll-silk">
          <div className="h-scroll-heart">
            <div className="hs-head">
              <div className="hs-identity">
                <span className="hs-seal" aria-hidden="true">沈</span>
                <div>
                  <h1 className="hs-title">
                    {zh ? "沈文松 Cold · 履历手卷" : "Wensong Shen (Cold) · Resume Scroll"}
                  </h1>
                  <div className="hs-sub">
                    {zh
                      ? "香港浸会大学传媒本硕 · 品牌战略与全域传播 · 亦以 Python / 代码造物"
                      : "HKBU M.A. & B.A. · Brand Strategy & Global Comms · Code-Built Tools"}
                  </div>
                </div>
              </div>

              <div className="hs-head-right">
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
                <button type="button" className="ink-pill" onClick={onUnroll}>
                  {zh ? "展卷入画 ↗" : "Enter Scroll ↗"}
                </button>
              </div>
            </div>

            <div className="exp-shell">
              <div className="exp-tabs" role="tablist" aria-label={zh ? "切换履历公司" : "Select experience"}>
                {exps.map((ex, idx) => {
                  const active = idx === activeExpIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`exp-tab ${active ? "is-active" : ""}`}
                      onClick={() => setActiveExpIndex(idx)}
                    >
                      <span className={logoBadgeClass(ex.logoStyle, "exp-tab__logo")}>
                        <img
                          src={resolveLogoSrc(ex.logo)}
                          alt={pickText(ex.org, lang)}
                          decoding="async"
                        />
                      </span>
                      <span className="exp-tab__meta">
                        <div className="exp-tab__role">{pickText(ex.role, lang)}</div>
                        <div className="exp-tab__org">{pickText(ex.org, lang)}</div>
                        <div className="exp-tab__period">
                          {lang === "en" ? ex.periodEn : ex.period}
                        </div>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="exp-detail" role="tabpanel">
                {curExp && (
                  <div>
                    <div className="exp-detail__head">
                      <div>
                        <div className="exp-detail__title">{pickText(curExp.role, lang)}</div>
                        <div className="exp-detail__org">{pickText(curExp.org, lang)}</div>
                      </div>
                      <span className="exp-detail__period">
                        {lang === "en" ? curExp.periodEn : curExp.period}
                      </span>
                    </div>
                    <ul className="exp-bullets" style={{ marginTop: 11 }}>
                      {((curExp.bullets && curExp.bullets[lang]) || (curExp.bullets && curExp.bullets.zh) || []).map(
                        (bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        )
                      )}
                    </ul>
                  </div>
                )}

                {edus.length > 0 && (
                  <div className="edu-strip">
                    <div className="edu-strip__head">
                      <span className="edu-badge">HKBU</span>
                      <span className="edu-strip__label">
                        {ui.eduHeading || "教育背景"} · {pickText(edus[0].school, lang)}
                      </span>
                    </div>
                    <div className="edu-grid">
                      {edus.map((ed, eIdx) => (
                        <div key={eIdx} className="edu-item">
                          <div className="edu-item__top">
                            <span className="edu-item__degree">{pickText(ed.degree, lang)}</span>
                            <span className="edu-item__period">
                              {lang === "en" && ed.periodEn ? ed.periodEn : ed.period}
                            </span>
                          </div>
                          <div className="edu-item__gpa">{pickText(ed.gpa, lang)}</div>
                          <div className="edu-item__courses">{pickText(ed.courses, lang)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="hs-foot">
              <div className="hs-contacts">
                <button type="button" className="ink-pill" onClick={onCopyEmail}>
                  {profile.email || "coldice0115@gmail.com"}
                </button>
                {links.github && (
                  <a className="ink-pill" href={links.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}
                {links.linkedin && (
                  <a className="ink-pill" href={links.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                )}
                <span className="hs-preload-tag">
                  <span className={`hs-preload-dot ${worldReady ? "" : "is-loading"}`} />
                  {worldReady
                    ? zh
                      ? "烟雨江南水墨画卷已就绪"
                      : "Jiangnan 3D scroll ready"
                    : zh
                      ? "画卷静默预载中…"
                      : "Preloading 3D scroll…"}
                </span>
              </div>

              <button type="button" className="hs-open-btn" onClick={onUnroll}>
                <span className="hs-open-btn__seal" aria-hidden="true">入</span>
                <span>{zh ? "展开画卷 · 步入烟雨江南" : "Unroll Scroll · Enter Jiangnan"}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="h-scroll-rod h-scroll-rod--right" aria-hidden="true" />
      </div>
    </section>
  );
}
