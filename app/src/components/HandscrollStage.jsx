import React, { useState } from "react";
import { createPortal } from "react-dom";
import { getSiteConfig, pickText, resolveLogoSrc } from "../data/portfolioData";

function logoBadgeClass(style, base) {
  if (style === "dark") return `${base} ${base}--dark`;
  if (style === "bleed") return `${base} ${base}--bleed`;
  return base;
}

// Finalized zero-fluff bilingual resume data (aligned with updated ZH/EN Word CVs; no filler numbers, GPA, or course lists)
const RESUME_EXPERIENCES = [
  {
    org: {
      zh: "江苏华兰药用新材料股份有限公司",
      en: "Jiangsu Hualan New Pharmaceutical Material"
    },
    role: { zh: "市场经理", en: "Marketing Manager" },
    period: "2025.06 – 至今",
    periodEn: "Jun 2025 – Present",
    bullets: {
      zh: [
        "统筹 Pharmapack、InterPHEX、CPHI 等海内外医药展会的视觉、物料与传播。",
        "主导企业官网重构、产品画册与技术手册设计，以及企业宣传片全流程制作。",
        "负责公众号与 LinkedIn 官方矩阵运营、付费广告投放、SEO/SEM 获客及行业洞察。"
      ],
      en: [
        "Direct booth visual systems and brand comms for global pharma expos (Pharmapack, InterPHEX, CPHI).",
        "Lead corporate website overhaul, technical go-to-market collateral, and brand film production.",
        "Own LinkedIn and WeChat editorial, paid campaigns, SEO/SEM acquisition, and industry briefings."
      ]
    }
  },
  {
    org: {
      zh: "励展（中国）投资有限公司",
      en: "RX Global (Reed Exhibitions China)"
    },
    role: { zh: "市场传讯主任", en: "Marketing Comms Executive" },
    period: "2024.02 – 2025.04",
    periodEn: "Feb 2024 – Apr 2025",
    bullets: {
      zh: [
        "制定并执行视频号、抖音及 TikTok、LinkedIn、Facebook 海内外社媒传播策略。",
        "统筹电子制造行业 KOL 合作共创，同步运营公众号与垂直行业社群。",
        "维护展会官网及小程序报名动线，结合 SEO/SEM 与落地页优化获客转化。"
      ],
      en: [
        "Executed omnichannel social campaigns across WeChat, Douyin, TikTok, LinkedIn, and Facebook.",
        "Managed electronics-industry KOL partnerships, co-created editorial, and B2B communities.",
        "Maintained expo websites and registration journeys while optimizing SEO/SEM conversion."
      ]
    }
  },
  {
    org: {
      zh: "金茂（中国）酒店投资管理有限公司",
      en: "Jinmao (China) Hotel Investments"
    },
    role: { zh: "营销策划专员", en: "Marketing Planning Specialist" },
    period: "2023.02 – 2024.02",
    periodEn: "Feb 2023 – Feb 2024",
    bullets: {
      zh: [
        "运营金茂尊享公众号与商城小程序，负责内容排期、界面体验优化与促销策划。",
        "搭建供应链与供应商准入评估机制，协同把控仓储、产销进度与品控。",
        "负责商品经销商务对接，沉淀采购、经销与销售标准化合同模板。"
      ],
      en: [
        "Managed Jinmao VIP WeChat and e-commerce Mini Program across content, UX, and promos.",
        "Built vendor onboarding and supply-chain workflows covering inventory and quality assurance.",
        "Led commercial distribution contracting and standardized procurement and sales templates."
      ]
    }
  },
  {
    org: {
      zh: "协鑫集团有限公司",
      en: "GCL Group (Golden Concord)"
    },
    role: { zh: "品牌经理", en: "Brand Manager" },
    period: "2021.11 – 2023.01",
    periodEn: "Nov 2021 – Jan 2023",
    bullets: {
      zh: [
        "参与集团品牌战略从零搭建，制定品牌定位、VI 视觉体系及多品牌联动架构。",
        "搭建微信、视频号与抖音内容矩阵，主导系列短视频内容策划与传播。",
        "优化集团及子公司官网信息架构，统筹 SNEC 等新能源大型展会品牌传播。"
      ],
      en: [
        "Co-built group brand architecture, positioning, visual identity (VI), and multi-brand alignment.",
        "Launched owned-media and short-form video channels across WeChat, Channels, and Douyin.",
        "Restructured corporate web architecture and led brand comms for flagship clean-energy expos (SNEC)."
      ]
    }
  }
];

const RESUME_EDUCATION = [
  {
    school: { zh: "香港浸会大学", en: "Hong Kong Baptist University" },
    degree: { zh: "传媒管理 · 文学硕士", en: "M.A. in Media Management" },
    period: "2020.09 – 2021.10",
    periodEn: "Sep 2020 – Oct 2021"
  },
  {
    school: { zh: "香港浸会大学", en: "Hong Kong Baptist University" },
    degree: { zh: "公共关系与广告 · 文学学士", en: "B.A. in Public Relations & Advertising" },
    period: "2016.09 – 2020.07",
    periodEn: "Sep 2016 – Jul 2020"
  }
];

export default function HandscrollStage({
  lang,
  onSetLang,
  isOpening,
  isGone,
  isEntering = false,
  worldReady,
  loadProgress = 0,
  loadCounts = { loaded: 0, total: 0 },
  loadIssue = null,
  onReload3D,
  onSwitch2D,
  onUnroll,
  onCancelEnter,
  onCopyEmail
}) {
  const [activeExpIndex, setActiveExpIndex] = useState(0);
  const [mobileSheetIdx, setMobileSheetIdx] = useState(null);
  const cfg = getSiteConfig();
  const zh = lang === "zh";
  const about = cfg.about || {};
  const rawExps = about.experience || [];
  const exps = RESUME_EXPERIENCES.map((item, idx) => ({
    ...(rawExps[idx] || {}),
    ...item
  }));
  const edus = RESUME_EDUCATION;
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
      aria-label={zh ? "沈文松履历手卷" : "Wensong Shen Resume"}
    >
      {/* Poetic Jiangnan Ink-Wash Mountain & Mist Backdrop behind the Resume Handscroll */}
      <div className="scroll-ink-backdrop" aria-hidden="true">
        <svg className="scroll-ink-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="inkSkyWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efede6" />
              <stop offset="52%" stopColor="#e2e8e8" />
              <stop offset="100%" stopColor="#cfdadd" />
            </linearGradient>
            <linearGradient id="inkFarPeak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b7f83" stopOpacity="0.30" />
              <stop offset="68%" stopColor="#9db0b4" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#dce4e5" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="inkMidPeak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#43575b" stopOpacity="0.34" />
              <stop offset="72%" stopColor="#778c90" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#d9e2e3" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="inkNearPeak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2b3a3d" stopOpacity="0.30" />
              <stop offset="75%" stopColor="#5c7073" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#d8e1e2" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#inkSkyWash)" />
          <path d="M-40 620 Q160 470 360 540 T780 500 T1180 465 T1480 545 L1480 900 L-40 900 Z" fill="url(#inkFarPeak)" />
          <path d="M-40 700 Q190 560 430 630 T880 585 T1260 560 T1480 650 L1480 900 L-40 900 Z" fill="url(#inkMidPeak)" />
          <path d="M-40 790 Q240 690 520 755 T1010 715 T1480 760 L1480 900 L-40 900 Z" fill="url(#inkNearPeak)" />
        </svg>
        <div className="scroll-ink-mist scroll-ink-mist--a" />
        <div className="scroll-ink-mist scroll-ink-mist--b" />
      </div>

      <div className="h-scroll-object">
        <div className="h-scroll-rod h-scroll-rod--left" aria-hidden="true" />

        <div className="h-scroll-silk">
          <div className="h-scroll-heart">
            <div className="hs-head-wrap">
              <div className="hs-head">
                <div className="hs-identity">
                  <img src="./shen-seal.webp" alt="沈" className="seal hs-seal" draggable={false} />
                  <h1 className="hs-title">
                    <span className="hs-title--desktop">
                      {zh ? "沈文松 Cold" : "Wensong Shen (Cold)"}
                    </span>
                    <span className="hs-title--mobile">
                      {zh ? "沈文松 Cold" : "Wensong Shen"}
                    </span>
                  </h1>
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
                </div>
              </div>
              <div className="hs-sub">
                {zh
                  ? "B2B 品牌市场 · 创意技术"
                  : "B2B Brand Marketing · Creative Technology"}
              </div>
              <div className="hs-highlights">
                {zh
                  ? "全球医药展会 · 企业官网重构 · 品牌视觉与宣传片 · Python 创意工具"
                  : "Global Pharma Expos · Web Overhaul · Brand Films · Creative Tech"}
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
                      onClick={() => {
                        setActiveExpIndex(idx);
                        if (typeof window !== "undefined" && window.innerWidth <= 768) {
                          setMobileSheetIdx(idx);
                        }
                      }}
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
                      <span className="exp-tab__chevron" aria-hidden="true">›</span>
                    </button>
                  );
                })}
              </div>

              <div className="exp-detail" role="tabpanel">
                {curExp && (
                  <div className="exp-detail__role-block">
                    <div className="exp-detail__head">
                      <div>
                        <div className="exp-detail__title">{pickText(curExp.role, lang)}</div>
                        <div className="exp-detail__org">{pickText(curExp.org, lang)}</div>
                      </div>
                      <span className="exp-detail__period">
                        {lang === "en" ? curExp.periodEn : curExp.period}
                      </span>
                    </div>
                    <ul className="exp-bullets" style={{ marginTop: 12 }}>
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
                        {zh ? "教育背景" : "Education"} · {pickText(edus[0].school, lang)}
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
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="hs-foot">
              <div className="hs-contacts">
                <button
                  type="button"
                  className="ink-pill"
                  onClick={onCopyEmail}
                  title={profile.email || "coldice0115@gmail.com"}
                >
                  Gmail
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
              </div>

              <button type="button" className="hs-open-btn" onClick={onUnroll}>
                <span className="hs-open-btn__seal" aria-hidden="true">入</span>
                <span className="hs-open-btn__label">{zh ? "展开画卷 · 步入烟雨江南" : "Enter 3D Portfolio"}</span>
                <span className="hs-open-btn__arrow" aria-hidden="true">→</span>
              </button>
            </div>

            {mobileSheetIdx !== null && exps[mobileSheetIdx] && typeof document !== "undefined" && createPortal(
              <div
                className="exp-mobile-drawer-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={pickText(exps[mobileSheetIdx].org, lang)}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setMobileSheetIdx(null);
                }}
              >
                <div className="exp-mobile-drawer">
                  <div className="exp-mobile-drawer__handle" aria-hidden="true" />
                  <div className="exp-mobile-drawer__head">
                    <span className={logoBadgeClass(exps[mobileSheetIdx].logoStyle, "exp-tab__logo")}>
                      <img
                        src={resolveLogoSrc(exps[mobileSheetIdx].logo)}
                        alt={pickText(exps[mobileSheetIdx].org, lang)}
                        decoding="async"
                      />
                    </span>
                    <div className="exp-mobile-drawer__titles">
                      <div className="exp-detail__title">{pickText(exps[mobileSheetIdx].role, lang)}</div>
                      <div className="exp-detail__org">{pickText(exps[mobileSheetIdx].org, lang)}</div>
                      <div className="exp-mobile-drawer__period">
                        {lang === "en" ? exps[mobileSheetIdx].periodEn : exps[mobileSheetIdx].period}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="exp-mobile-drawer__close"
                      onClick={() => setMobileSheetIdx(null)}
                      aria-label={zh ? "关闭详情" : "Close details"}
                    >
                      ×
                    </button>
                  </div>
                  <div className="exp-mobile-drawer__body">
                    <ul className="exp-bullets">
                      {(
                        (exps[mobileSheetIdx].bullets && exps[mobileSheetIdx].bullets[lang]) ||
                        (exps[mobileSheetIdx].bullets && exps[mobileSheetIdx].bullets.zh) ||
                        []
                      ).map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="exp-mobile-drawer__foot">
                    <button
                      type="button"
                      className="exp-mobile-drawer__nav"
                      onClick={() => {
                        const prev = (mobileSheetIdx - 1 + exps.length) % exps.length;
                        setActiveExpIndex(prev);
                        setMobileSheetIdx(prev);
                      }}
                    >
                      {zh ? "← 上一段" : "← Prev"}
                    </button>
                    <button
                      type="button"
                      className="exp-mobile-drawer__nav"
                      onClick={() => {
                        const next = (mobileSheetIdx + 1) % exps.length;
                        setActiveExpIndex(next);
                        setMobileSheetIdx(next);
                      }}
                    >
                      {zh ? "下一段 →" : "Next →"}
                    </button>
                  </div>
                </div>
              </div>,
              document.body
            )}

            {isEntering && !worldReady && (
              <div className="hs-antique-loader" role="status" aria-live="polite">
                <div className="hs-antique-frame" aria-hidden="true" />
                <svg
                  className="hs-antique-hills"
                  viewBox="0 0 1000 260"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="antiqueInkFar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6b695e" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#eee9da" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="antiqueInkNear" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3c3a34" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#e8e2d0" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 178 Q160 92 340 142 T710 108 T1000 156 L1000 260 L0 260 Z"
                    fill="url(#antiqueInkFar)"
                  />
                  <path
                    d="M0 212 Q220 146 470 190 T860 158 T1000 184 L1000 260 L0 260 Z"
                    fill="url(#antiqueInkNear)"
                  />
                </svg>

                <div className="hs-antique-body">
                  <img src="./shen-seal.webp" alt="沈" className="seal hs-antique-seal" draggable={false} />
                  <div className="hs-antique-title">
                    {zh ? "烟雨江南 · 展卷入画" : "MISTY JIANGNAN"}
                  </div>
                  <div className="hs-antique-sub">
                    {zh ? "水墨画卷加载中…" : "Loading 3D scene…"}
                  </div>

                  <div className="hs-antique-bar-row">
                    <span className="hs-antique-finial" aria-hidden="true" />
                    <div
                      className="hs-antique-track-wrap"
                      role="progressbar"
                      aria-valuenow={loadProgress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className="hs-antique-track">
                        <div
                          className="hs-antique-fill"
                          style={{ width: `${Math.max(4, loadProgress)}%` }}
                        />
                      </div>
                      <div
                        className="hs-antique-boat"
                        style={{ left: `${Math.max(10, Math.min(92, loadProgress))}%` }}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 46 24" className="hs-antique-boat__svg">
                          <path d="M1 21 Q6 19.6 11 21" stroke="#6c6659" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.55" />
                          <path d="M5 23 Q10 22 15 23" stroke="#6c6659" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.35" />
                          <path d="M9 17.5 Q12 20.5 24 20.5 Q36 20.5 42 15.8 Q36.5 18.2 24 18.2 Q14 18.2 9 17.5 Z" fill="#23211d" />
                          <path d="M16 17.6 Q18.5 9.2 25.5 9.2 Q31.5 9.2 33 17.6 Z" fill="#3b3730" />
                          <path d="M19.5 17.4 Q21.5 11.2 26 11.2 Q29.5 11.2 30.8 17.4" stroke="#7d7463" strokeWidth="0.9" fill="none" opacity="0.7" />
                          <path d="M23.5 17.4 Q25 11.8 27.5 11.8" stroke="#7d7463" strokeWidth="0.75" fill="none" opacity="0.55" />
                          <path d="M13 15.5 L6.5 21.5" stroke="#3a352e" strokeWidth="1.2" strokeLinecap="round" />
                          <line x1="37.5" y1="16.5" x2="38.5" y2="12.5" stroke="#3a352e" strokeWidth="0.9" />
                          <circle cx="38.6" cy="13.5" r="2.1" fill="#b82924" opacity="0.28" />
                          <circle cx="38.6" cy="13.5" r="1.25" fill="#b82924" />
                        </svg>
                      </div>
                    </div>
                    <span className="hs-antique-finial" aria-hidden="true" />
                  </div>

                  <div className="hs-antique-meta hs-antique-meta--center">
                    <span className="hs-antique-pct">{loadProgress}%</span>
                  </div>

                  {onCancelEnter && (
                    <button
                      type="button"
                      className="hs-antique-back"
                      onClick={onCancelEnter}
                    >
                      {zh ? "暂返履历" : "Back to CV"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="h-scroll-rod h-scroll-rod--right" aria-hidden="true" />
      </div>
    </section>
  );
}
