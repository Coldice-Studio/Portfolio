/**
 * Bento Portfolio + Universal Click-Outside-to-Return Overlay Engine
 * Supports: Live Intel Overlay, Interactive LinkedIn Overlay, Work Theater Overlay,
 * Interactive 4-Company Experience Viewer, Category Filter, Bilingual ZH/EN.
 */
(function () {
  let activeWorkFilter = "all";
  let activeExpIndex = 0;
  let activeSheetType = null; // 'intel' | 'linkedin' | 'work' | null
  let activeWorkKey = null;

  // Intel overlay state
  let intelTab = "industry";
  let intelCompany = "all";

  // LinkedIn overlay state
  let liFilter = "all";
  const liVideoStates = {};
  const liPdfIndexes = {};
  const liLiked = {};
  const liExpanded = {};
  const liTranslated = {};

  // Theater video, poster & 3D double-sided flyer state
  let lbTimer = null;
  let lbPlaying = false;
  let lbSecond = 0;
  let lbDuration = 60;
  let activePosterIdx = null;
  let flyerSheetIdx = 0;
  let flyerFlipped = false;
  let flyerZoomed = false;
  let toastTimer = null;

  function cfg() {
    return window.SITE_CONFIG || {};
  }

  function ui() {
    const lang = window.I18N.getLang();
    return (cfg().ui && cfg().ui[lang]) || {};
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  }

  function formatSec(s) {
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const sec = String(Math.floor(s % 60)).padStart(2, "0");
    return `${m}:${sec}`;
  }

  function showToast(msg) {
    const toast = document.getElementById("global-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function copyEmail() {
    const email = (cfg().profile && cfg().profile.email) || "coldice0115@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
    showToast((ui().copiedToast || "Copied: ") + email);
  }

  function logoBadgeClass(style, base) {
    if (style === "dark") return `${base} ${base}--dark`;
    if (style === "bleed") return `${base} ${base}--bleed`;
    return base;
  }

  /* ----------------------------------------------------------------------- */
  /* MAIN PAGE RENDERING                                                     */
  /* ----------------------------------------------------------------------- */
  function renderMain() {
    const pick = window.I18N.pick;
    const t = ui();
    const p = cfg().profile || {};
    const hero = cfg().hero || {};
    const cards = cfg().bentoCards || {};
    const projects = cfg().projects || {};

    document.title = t.pageTitle || "Portfolio";

    // Topbar & Hero
    setText("topbar-brand-name", pick(p.brand));
    setText("nav-works", t.navWorks);
    setText("nav-exp", t.navExp);
    setText("nav-contact", t.navContact);
    setText("topbar-email-btn", t.copyEmailShort);

    setText("hero-kicker", pick(hero.kicker));
    setText("hero-title-main", pick(hero.headlineMain));
    setText("hero-title-muted", pick(hero.headlineMuted));
    setText("hero-desc", pick(hero.desc));

    // Works bar heading
    setText("works-heading", t.worksHeading);

    // Bento card labels
    Object.keys(cards).forEach((k) => {
      setText(`card-tag-${k}`, pick(cards[k].tag));
      setText(`card-title-${k}`, pick(cards[k].title));
      setText(`card-sub-${k}`, pick(cards[k].sub));
    });

    // Replace simulated card visual if real coverImage or videoSrc configured
    Object.keys(projects).forEach((key) => {
      const proj = projects[key];
      const vis = document.getElementById(`visual-${key}`);
      if (!vis || vis.dataset.hydrated === "1") return;
      if (proj.media && proj.media.coverImage) {
        vis.outerHTML = `<div id="visual-${key}" data-hydrated="1" class="bento-real-cover"><img src="${escapeHtml(
          proj.media.coverImage
        )}" alt="${escapeHtml(pick(proj.cardTitle))}" loading="lazy"></div>`;
      } else if (proj.type === "brochure" && proj.media && Array.isArray(proj.media.sheets) && proj.media.sheets.length > 0) {
        const sheets = proj.media.sheets.slice(0, 5);
        vis.setAttribute("data-hydrated", "1");
        vis.innerHTML = `
          <div class="flyer-preview-stack">
            ${sheets
              .map((sh, i) => {
                const useZh = i % 2 === 1;
                const src = useZh ? sh.backZh : sh.frontEn;
                const alt = useZh ? sh.backTitle : sh.frontTitle;
                return `<div class="flyer-preview-sheet flyer-preview-sheet--${i + 1}"><img src="${escapeHtml(
                  src
                )}" alt="${escapeHtml(alt)}" loading="lazy"></div>`;
              })
              .join("")}
          </div>`;
      } else if (proj.media && Array.isArray(proj.media.posterImages) && proj.media.posterImages.length > 0) {
        const thumbs = proj.media.posterImages
          .slice(0, 3)
          .map((pItem) => {
            const src = typeof pItem === "string" ? pItem : pItem.src;
            const alt = typeof pItem === "string" ? pick(proj.cardTitle) : pick(pItem.label);
            return `<div class="poster-thumb"><img src="${escapeHtml(src)}" alt="${escapeHtml(
              alt
            )}" loading="lazy"></div>`;
          })
          .join("");
        vis.setAttribute("data-hydrated", "1");
        vis.innerHTML = thumbs;
      } else if (proj.media && proj.media.videoSrc) {
        const durText = proj.media.durationLabel ? `▶ ${escapeHtml(proj.media.durationLabel)}` : "▶ PLAY";
        const posterImgHtml = proj.media.posterSrc
          ? `<img class="vid-cover-img" src="${escapeHtml(proj.media.posterSrc)}" alt="${escapeHtml(
              pick(proj.cardTitle)
            )}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:1;transition:opacity 0.22s ease;">`
          : "";
        vis.outerHTML = `
          <div id="visual-${key}" data-hydrated="1" class="bento-real-cover" style="position:relative;background:#0c0c0b;border-color:rgba(255,255,255,0.1);aspect-ratio:16/9;height:auto;">
            <video
              src="${escapeHtml(proj.media.videoSrc)}"
              muted
              loop
              playsinline
              preload="metadata"
              style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;"
            ></video>
            ${posterImgHtml}
            <span class="vid-dur-badge font-mono" style="position:absolute;right:10px;bottom:10px;z-index:2;background:rgba(12,12,11,0.78);backdrop-filter:blur(6px);color:#fff;font-size:10.5px;font-weight:600;padding:3px 9px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);">${durText}</span>
          </div>`;
        const newEl = document.getElementById(`visual-${key}`);
        const card = newEl && newEl.closest(".bento-card");
        const vid = newEl && newEl.querySelector("video");
        const cover = newEl && newEl.querySelector(".vid-cover-img");
        if (card && vid) {
          let isHovering = false;
          const resetToCover = () => {
            isHovering = false;
            if (cover) cover.style.opacity = "1";
            vid.pause();
            try {
              vid.currentTime = 0;
            } catch (e) {}
          };
          card.addEventListener("mouseenter", () => {
            isHovering = true;
            try {
              vid.currentTime = 0;
            } catch (e) {}
            const playPromise = vid.play();
            if (playPromise && typeof playPromise.then === "function") {
              playPromise
                .then(() => {
                  if (isHovering && cover) cover.style.opacity = "0";
                })
                .catch(() => {});
            } else if (cover) {
              cover.style.opacity = "0";
            }
          });
          card.addEventListener("mouseleave", resetToCover);
          card.addEventListener("click", resetToCover);
        }
      }
    });

    renderIntelMiniTile();
    applyWorkFilter();
    renderExperience();
    renderContactAndFooter();
    setText("sheet-hint", t.sheetHint);
  }

  function renderIntelMiniTile() {
    const data = window.INTEL_DATA;
    const t = ui();
    if (!data) return;

    setText(
      "bento-intel-meta",
      `${data.updateDate} · ${data.totalCount} ${t.intelRecords} · ${data.activeCompanyCount} ${t.intelCompanies}`
    );

    const chipsEl = document.getElementById("bento-intel-chips");
    if (chipsEl) {
      chipsEl.innerHTML = (data.companies || [])
        .slice(0, 3)
        .map((c) => `<span class="mini-chip">${escapeHtml(c.name)} (${c.items.length})</span>`)
        .join("");
    }

    const rowsEl = document.getElementById("bento-intel-rows");
    if (rowsEl) {
      const topRows = [];
      for (const comp of data.companies || []) {
        if (comp.items && comp.items.length > 0) {
          topRows.push({ company: comp.name, item: comp.items[0] });
        }
        if (topRows.length >= 2) break;
      }
      rowsEl.innerHTML = topRows
        .map(
          ({ company, item }) => `
          <div class="visual-intel__row">
            <span class="visual-intel__co">${escapeHtml(company)}</span>
            <span class="visual-intel__headline">${escapeHtml(item.title)}</span>
            <span class="visual-intel__date">${escapeHtml(item.date.slice(5))}</span>
          </div>`
        )
        .join("");
    }
  }

  function applyWorkFilter() {
    let visible = 0;
    document.querySelectorAll(".bento-card").forEach((card) => {
      const match =
        activeWorkFilter === "all" || card.getAttribute("data-cat") === activeWorkFilter;
      card.classList.toggle("hidden", !match);
      if (match) visible++;
    });
    setText("works-count", String(visible).padStart(2, "0"));
  }

  function filterWorks(cat) {
    activeWorkFilter = cat;
    renderMain();
  }

  /* ----------------------------------------------------------------------- */
  /* COMPACT INTERACTIVE 4-COMPANY EXPERIENCE VIEWER                         */
  /* ----------------------------------------------------------------------- */
  function renderExperience() {
    const lang = window.I18N.getLang();
    const pick = window.I18N.pick;
    const t = ui();
    const about = cfg().about || {};
    const exps = about.experience || [];

    setText("exp-heading", t.expHeading);
    setText("tools-label", t.toolsLabel);

    const tabsEl = document.getElementById("exp-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = exps
        .map((ex, idx) => {
          const active = idx === activeExpIndex;
          return `
            <button
              type="button"
              role="tab"
              aria-selected="${active}"
              onclick="window.App.selectExp(${idx})"
              class="exp-tab ${active ? "is-active" : ""}"
            >
              <span class="${logoBadgeClass(ex.logoStyle, "exp-tab__logo")}">
                <img src="${escapeHtml(ex.logo)}" alt="${escapeHtml(pick(ex.org))}" loading="lazy">
              </span>
              <span class="exp-tab__meta">
                <div class="exp-tab__role">${escapeHtml(pick(ex.role))}</div>
                <div class="exp-tab__org">${escapeHtml(pick(ex.org))}</div>
                <div class="exp-tab__period">${escapeHtml(
                  lang === "en" ? ex.periodEn : ex.period
                )}</div>
              </span>
            </button>
          `;
        })
        .join("");
    }

    const detailEl = document.getElementById("exp-detail");
    const cur = exps[activeExpIndex];
    const edus = about.education || [];
    const eduHtml = edus.length
      ? `
        <div class="edu-strip">
          <div class="edu-strip__head">
            <span class="edu-badge">HKBU</span>
            <span class="edu-strip__label">${escapeHtml(t.eduHeading || "教育背景")} · ${escapeHtml(
          pick(edus[0].school)
        )}</span>
          </div>
          <div class="edu-grid">
            ${edus
              .map(
                (ed) => `
              <div class="edu-item">
                <div class="edu-item__top">
                  <span class="edu-item__degree">${escapeHtml(pick(ed.degree))}</span>
                  <span class="edu-item__period">${escapeHtml(
                    lang === "en" && ed.periodEn ? ed.periodEn : ed.period
                  )}</span>
                </div>
                <div class="edu-item__gpa">${escapeHtml(pick(ed.gpa))}</div>
                <div class="edu-item__courses">${escapeHtml(pick(ed.courses))}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    if (detailEl && cur) {
      const bullets = (cur.bullets && cur.bullets[lang]) || (cur.bullets && cur.bullets.zh) || [];
      const formatBullet = (b) => {
        const text = String(b || "");
        if (lang === "en") {
          const idx = text.indexOf(":");
          if (idx > 0 && idx < 48) {
            return `<strong style="color:var(--ink-primary);font-weight:600;">${escapeHtml(
              text.slice(0, idx + 1)
            )}</strong>${escapeHtml(text.slice(idx + 1))}`;
          }
        }
        return escapeHtml(text);
      };
      detailEl.innerHTML = `
        <div>
          <div class="exp-detail__head">
            <div>
              <div class="exp-detail__title">${escapeHtml(pick(cur.role))}</div>
              <div class="exp-detail__org">${escapeHtml(pick(cur.org))}</div>
            </div>
            <span class="exp-detail__period">${escapeHtml(
              lang === "en" ? cur.periodEn : cur.period
            )}</span>
          </div>
          <ul class="exp-bullets" style="margin-top:16px;">
            ${bullets.map((b) => `<li>${formatBullet(b)}</li>`).join("")}
          </ul>
        </div>
        ${eduHtml}
      `;
    }

    const toolsEl = document.getElementById("tools-list");
    if (toolsEl) {
      toolsEl.innerHTML = (about.tools || [])
        .map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`)
        .join("");
    }
  }

  function selectExp(idx) {
    activeExpIndex = idx;
    renderExperience();
  }

  function jumpToExp(idx) {
    activeExpIndex = idx;
    renderExperience();
    const sec = document.getElementById("experience");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderContactAndFooter() {
    const pick = window.I18N.pick;
    const t = ui();
    const p = cfg().profile || {};
    const links = p.links || {};

    setText("contact-title", t.contactTitle);
    setText("contact-sub", t.contactSub);
    setText("site-footnote", pick(p.footnote));

    const el = document.getElementById("contact-actions");
    if (el) {
      const btns = [
        `<button type="button" class="contact-pill contact-pill--primary" onclick="window.App.copyEmail()">${escapeHtml(
          p.email || "coldice0115@gmail.com"
        )}</button>`
      ];
      if (links.github) {
        btns.push(
          `<a class="contact-pill" href="${escapeHtml(links.github)}" target="_blank" rel="noopener">GitHub ↗</a>`
        );
      }
      if (links.linkedin) {
        btns.push(
          `<a class="contact-pill" href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`
        );
      }
      if (links.resumePdf) {
        btns.push(
          `<a class="contact-pill" href="${escapeHtml(links.resumePdf)}" target="_blank" rel="noopener">${escapeHtml(
            t.downloadResume
          )}</a>`
        );
      }
      el.innerHTML = btns.join("");
    }
  }

  /* ----------------------------------------------------------------------- */
  /* UNIVERSAL OVERLAY CONTROLLER (Click Blank Backdrop -> Instant Return!)  */
  /* ----------------------------------------------------------------------- */
  function openBackdrop(panelModifier, titleText) {
    stopAllOverlayVideos();
    const backdrop = document.getElementById("sheet-backdrop");
    const panel = document.getElementById("sheet-panel");
    panel.className = `sheet-panel ${panelModifier || ""}`;
    setText("sheet-title", titleText);
    backdrop.classList.remove("hidden");
    document.body.classList.add("overflow-hidden-body");
    document.getElementById("sheet-body").scrollTop = 0;
  }

  function closeSheet(skipHash) {
    stopAllOverlayVideos();
    activeSheetType = null;
    activeWorkKey = null;
    const backdrop = document.getElementById("sheet-backdrop");
    if (backdrop) {
      backdrop.querySelectorAll("video").forEach((v) => v.pause());
      backdrop.classList.add("hidden");
    }
    document.body.classList.remove("overflow-hidden-body");
    if (!skipHash && window.location.hash && window.location.hash.startsWith("#view-")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function stopAllOverlayVideos() {
    clearInterval(lbTimer);
    lbPlaying = false;
    Object.keys(liVideoStates).forEach((id) => {
      clearInterval(liVideoStates[id].timer);
      liVideoStates[id].playing = false;
    });
  }

  /* ---------- OVERLAY A: INDUSTRY INTELLIGENCE ---------- */
  function openIntel() {
    activeSheetType = "intel";
    const pick = window.I18N.pick;
    openBackdrop("", pick(cfg().bentoCards.intel.title));
    renderIntelOverlay();
    history.replaceState(null, "", "#view-intel");
  }

  function renderIntelOverlay() {
    const data = window.INTEL_DATA;
    const t = ui();
    const body = document.getElementById("sheet-body");
    if (!data || !body) return;

    const isInd = intelTab === "industry";
    const companies = data.companies || [];

    let panelHtml = "";
    if (isInd) {
      const chips = [
        `<button type="button" class="ov-chip ${
          intelCompany === "all" ? "is-active" : ""
        }" onclick="window.App.setIntelCompany('all')">${escapeHtml(t.intelAll)} (${
          data.totalCount
        })</button>`,
        ...companies.map(
          (c) => `
          <button type="button" class="ov-chip ${
            intelCompany === c.key ? "is-active" : ""
          }" onclick="window.App.setIntelCompany('${escapeHtml(c.key)}')">${escapeHtml(
            c.name
          )} (${c.items.length})</button>`
        )
      ].join("");

      const summaryHtml =
        intelCompany === "all" && Array.isArray(data.summary) && data.summary.length > 0
          ? `<div class="ov-summary-box">
              <div style="font-size:14px;font-weight:700;margin-bottom:8px;">${escapeHtml(
                t.intelHighlights
              )}</div>
              <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.75;color:#2c2b28;">
                ${data.summary.map((s) => `<li style="margin:4px 0;">${escapeHtml(s)}</li>`).join("")}
              </ul>
            </div>`
          : "";

      const list =
        intelCompany === "all" ? companies : companies.filter((c) => c.key === intelCompany);

      const blocks = list
        .map((c) => {
          let prevCat = null;
          const itemsHtml = c.items
            .map((it) => {
              const cat = it.category || "";
              const sep = prevCat !== null && prevCat !== cat;
              prevCat = cat;
              return `
                <div class="ov-item ${sep ? "ov-item--sep" : ""}">
                  <div><a href="${escapeHtml(it.url)}" target="_blank" rel="noopener">${escapeHtml(
                it.title
              )}</a></div>
                  <div style="font-size:12px;color:#8b8880;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;">
                    ${it.source ? `<span>[${escapeHtml(it.source)}]</span>` : ""}
                    ${cat ? `<span>· ${escapeHtml(cat)}</span>` : ""}
                    ${it.date ? `<span>· ${escapeHtml(it.date)}</span>` : ""}
                  </div>
                </div>`;
            })
            .join("");
          return `
            <div class="ov-company">
              <div style="font-size:16px;font-weight:700;margin-bottom:10px;">
                ${escapeHtml(c.name)} <span style="font-size:12.5px;font-weight:400;color:#8b8880;">(${
            c.items.length
          })</span>
              </div>
              ${itemsHtml}
            </div>`;
        })
        .join("");

      panelHtml = `
        <div class="ov-intel-panel">
          <div style="font-size:13px;color:#66645e;">
            ${escapeHtml(t.intelUpdated)} <strong style="color:#161614;">${escapeHtml(
        data.updateDate
      )}</strong> · <strong style="color:#161614;">${data.totalCount}</strong> ${escapeHtml(
        t.intelRecords
      )} · <strong style="color:#161614;">${data.activeCompanyCount}</strong> ${escapeHtml(
        t.intelCompanies
      )}
          </div>
          <div class="ov-chip-bar">${chips}</div>
          ${summaryHtml}
          <div>${blocks}</div>
        </div>
      `;
    } else {
      const m = data.monthly;
      if (!m) {
        panelHtml = `<div class="ov-intel-panel" style="color:#8b8880;">暂无月度复盘</div>`;
      } else {
        const secHtml = (m.sections || [])
          .map((sec) => {
            const head = sec.heading
              ? `<h3 style="font-size:15.5px;font-weight:700;margin:26px 0 12px;padding-bottom:7px;border-bottom:1px solid rgba(22,22,20,0.08);">${escapeHtml(
                  sec.heading
                )}</h3>`
              : "";
            if (sec.type === "table") {
              return `
                ${head}
                <div style="overflow-x:auto;">
                  <table class="ov-table">
                    <thead><tr>${sec.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
                    <tbody>
                      ${sec.rows
                        .map(
                          (r) =>
                            `<tr>${r
                              .map((cell, idx) => {
                                const nw = sec.nowrapCols && sec.nowrapCols.includes(idx);
                                return `<td style="${
                                  nw ? "white-space:nowrap;color:#66645e;" : ""
                                }">${escapeHtml(cell)}</td>`;
                              })
                              .join("")}</tr>`
                        )
                        .join("")}
                    </tbody>
                  </table>
                </div>`;
            }
            if (sec.type === "trends") {
              return (
                head +
                sec.items
                  .map(
                    (tr) => `
                  <div style="margin-bottom:14px;">
                    <div style="font-size:14px;font-weight:700;margin-bottom:4px;">${escapeHtml(
                      tr.title
                    )}</div>
                    <p style="margin:0;font-size:13.5px;color:#2c2b28;line-height:1.75;">${escapeHtml(
                      tr.desc
                    )}</p>
                  </div>`
                  )
                  .join("")
              );
            }
            return (
              head +
              (sec.items || [])
                .map((p) => `<p style="font-size:13.5px;line-height:1.75;">${escapeHtml(p)}</p>`)
                .join("")
            );
          })
          .join("");

        panelHtml = `
          <div class="ov-intel-panel">
            <div style="font-size:13px;color:#66645e;margin-bottom:18px;">
              ${escapeHtml(t.intelPeriod)} <strong style="color:#161614;">${escapeHtml(
          m.period
        )}</strong>
            </div>
            <div class="ov-summary-box">
              <div style="font-size:14px;font-weight:700;margin-bottom:6px;">${escapeHtml(
                t.intelMonthlySummary
              )}</div>
              <p style="margin:0;font-size:13.5px;line-height:1.75;color:#2c2b28;">${escapeHtml(
                m.summary
              )}</p>
            </div>
            ${secHtml}
          </div>
        `;
      }
    }

    body.innerHTML = `
      <div class="ov-intel-header">
        <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px;">
          <div style="font-size:20px;font-weight:700;">同行媒体看板</div>
          <div class="font-mono" style="font-size:11px;letter-spacing:0.1em;color:#8b8880;">PEER MEDIA MONITOR</div>
        </div>
        <div class="ov-intel-tabs">
          <button type="button" class="ov-intel-tab ${
            isInd ? "is-active" : ""
          }" onclick="window.App.setIntelTab('industry')">
            <div style="font-size:15px;font-weight:600;">行业速递</div>
            <div class="font-mono" style="font-size:10.5px;margin-top:2px;">INDUSTRY PULSE</div>
          </button>
          <button type="button" class="ov-intel-tab ${
            !isInd ? "is-active" : ""
          }" onclick="window.App.setIntelTab('monthly')">
            <div style="font-size:15px;font-weight:600;">月度复盘</div>
            <div class="font-mono" style="font-size:10.5px;margin-top:2px;">MONTHLY DIGEST</div>
          </button>
        </div>
      </div>
      ${panelHtml}
    `;
  }

  function setIntelTab(tab) {
    intelTab = tab;
    renderIntelOverlay();
  }

  function setIntelCompany(key) {
    intelCompany = key;
    renderIntelOverlay();
  }

  /* ---------- OVERLAY B: AUTHENTIC LINKEDIN FEED (NO INTERACTION BAR) ---------- */
  function openLinkedin() {
    activeSheetType = "linkedin";
    const pick = window.I18N.pick;
    openBackdrop("sheet-panel--narrow", pick(cfg().bentoCards.linkedin.title));
    renderLinkedinOverlay();
    history.replaceState(null, "", "#view-linkedin");
  }

  function formatLiBody(copy, hashtags) {
    const linked = escapeHtml(copy).replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener" style="color:#0a66c2;font-weight:600;text-decoration:none;">$1</a>'
    );
    const tagHtml = hashtags
      ? `\n\n<span style="color:#0a66c2;font-weight:600;">${escapeHtml(hashtags)}</span>`
      : "";
    return linked + tagHtml;
  }

  function renderLinkedinOverlay() {
    stopAllOverlayVideos();
    const data = window.LINKEDIN_DATA;
    const t = ui();
    const pick = window.I18N.pick;
    const body = document.getElementById("sheet-body");
    if (!data || !body) return;

    const b = data.brand;
    const posts = data.posts || [];

    const isZhMode = window.I18N && window.I18N.getLang() === "zh";

    const cardsHtml = posts
      .map((post) => {
        const showTrans = isZhMode && !!liTranslated[post.id] && !!post.zhCopy;
        const activeCopy = showTrans ? post.zhCopy : post.copy;
        const isLong = (activeCopy || "").length > (showTrans ? 110 : 220);
        const exp = !!liExpanded[post.id] || !isLong;
        let mediaHtml = "";

        if (post.type === "video") {
          if (post.videoSrc) {
            mediaHtml = `<video src="${escapeHtml(post.videoSrc)}" poster="${escapeHtml(
              post.posterSrc || ""
            )}" controls playsinline preload="metadata" style="width:100%;display:block;background:#000;"></video>`;
          } else {
            mediaHtml = `
              <a href="${escapeHtml(post.url || "#")}" target="_blank" rel="noopener" style="position:relative;display:block;background:#000;text-decoration:none;overflow:hidden;">
                <img src="${escapeHtml(post.posterSrc || "")}" alt="${escapeHtml(
              post.imageAlt || "LinkedIn video"
            )}" style="width:100%;height:auto;display:block;" loading="lazy">
                <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.18);">
                  <span style="width:56px;height:56px;border-radius:50%;background:rgba(0,0,0,0.68);border:2px solid rgba(255,255,255,0.9);color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;padding-left:3px;box-shadow:0 4px 16px rgba(0,0,0,0.35);">▶</span>
                </span>
                ${
                  post.durationLabel
                    ? `<span class="font-mono" style="position:absolute;right:12px;bottom:12px;background:rgba(0,0,0,0.78);color:#fff;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:4px;">${escapeHtml(
                        post.durationLabel
                      )}</span>`
                    : ""
                }
              </a>`;
          }
        } else if (post.type === "image" && post.imageSrc) {
          mediaHtml = `<img src="${escapeHtml(post.imageSrc)}" alt="${escapeHtml(
            post.imageAlt || "LinkedIn post image"
          )}" style="width:100%;height:auto;display:block;border-top:1px solid rgba(0,0,0,0.06);" loading="lazy">`;
        }

        const avatarHtml = b.avatar
          ? `<img src="${escapeHtml(b.avatar)}" alt="${escapeHtml(
              b.author
            )}" style="width:48px;height:48px;border-radius:4px;object-fit:cover;border:1px solid rgba(0,0,0,0.08);flex-shrink:0;">`
          : `<div style="width:48px;height:48px;border-radius:4px;background:#141413;color:#fff;font-family:var(--font-mono);font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${escapeHtml(
              b.initials
            )}</div>`;

        return `
          <article class="ov-li-card" style="border-radius:8px;border:1px solid rgba(0,0,0,0.08);box-shadow:0 0 0 1px rgba(0,0,0,0.02),0 2px 6px rgba(0,0,0,0.04);margin-bottom:12px;">
            <div style="padding:12px 16px 0;display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div style="display:flex;gap:10px;align-items:center;">
                ${avatarHtml}
                <div>
                  <a href="${escapeHtml(
                    post.url || "#"
                  )}" target="_blank" rel="noopener" style="font-size:14px;font-weight:700;color:rgba(0,0,0,0.9);text-decoration:none;line-height:1.35;display:block;">${escapeHtml(
          b.author
        )}</a>
                  <div style="font-size:12px;color:rgba(0,0,0,0.6);line-height:1.35;margin-top:1px;">${escapeHtml(
                    b.industry
                  )}</div>
                </div>
              </div>
              ${
                post.url
                  ? `<a href="${escapeHtml(
                      post.url
                    )}" target="_blank" rel="noopener" title="LinkedIn" style="color:rgba(0,0,0,0.45);text-decoration:none;font-size:14px;padding:4px 6px;border-radius:6px;line-height:1;">↗</a>`
                  : ""
              }
            </div>

            <div style="padding:10px 16px 12px;font-size:14px;line-height:1.55;color:rgba(0,0,0,0.9);">
              <div id="ov-litext-${post.id}" class="${
          exp ? "" : "li-clamp-3"
        }" style="white-space:pre-line;word-break:break-word;">${formatLiBody(
          activeCopy,
          post.hashtags
        )}</div>
              <div style="display:flex;align-items:center;gap:14px;margin-top:6px;flex-wrap:wrap;">
                ${
                  isLong
                    ? `<button type="button" onclick="window.App.toggleLiExpand('${
                        post.id
                      }', this)" style="border:0;background:none;padding:0;color:rgba(0,0,0,0.6);font-size:13px;font-weight:600;cursor:pointer;">${
                        exp ? (isZhMode ? "收起" : "show less") : isZhMode ? "...更多" : "...more"
                      }</button>`
                    : ""
                }
                ${
                  isZhMode && post.zhCopy
                    ? `<button type="button" onclick="window.App.toggleLiTranslate('${
                        post.id
                      }')" style="border:0;background:none;padding:0;color:#0a66c2;font-size:13px;font-weight:600;cursor:pointer;">${
                        showTrans ? "显示原文" : "显示译文"
                      }</button>`
                    : ""
                }
              </div>
            </div>

            ${mediaHtml}
          </article>`;
      })
      .join("");

    body.innerHTML = `
      <div class="ov-li-wrap">
        ${cardsHtml}
      </div>
    `;
  }

  function renderLiPdfSlide(postId) {
    const post = (window.LINKEDIN_DATA.posts || []).find((p) => p.id === postId);
    const stage = document.getElementById(`ov-pdf-stage-${postId}`);
    if (!post || !stage) return;
    const idx = liPdfIndexes[postId] || 0;
    const useImg = Array.isArray(post.slideImages) && post.slideImages.length > 0;
    const total = useImg ? post.slideImages.length : post.slides.length;

    if (useImg) {
      stage.style.padding = "0";
      stage.innerHTML = `<img src="${escapeHtml(post.slideImages[idx])}" style="width:100%;height:100%;object-fit:contain;border-radius:10px;">`;
    } else {
      const s = post.slides[idx];
      stage.innerHTML = `
        <div class="font-mono" style="font-size:10px;color:#8b8880;border-bottom:1px solid #161614;padding-bottom:8px;">${escapeHtml(
          s.tag
        )}</div>
        <div style="margin:auto 0;padding:12px 0;">
          <div style="font-size:21px;font-weight:700;line-height:1.18;margin-bottom:10px;">${s.title}</div>
          <p style="margin:0;font-size:13px;color:#66645e;line-height:1.6;">${escapeHtml(s.body)}</p>
        </div>
        <div class="font-mono" style="font-size:10px;border-top:1px solid rgba(22,22,20,0.08);padding-top:10px;">${
          s.foot
        }</div>
      `;
    }
    const label = `${idx + 1} / ${total}`;
    setText(`ov-pdf-top-${postId}`, label);
    setText(`ov-pdf-bot-${postId}`, label);
    const bar = document.getElementById(`ov-pdf-bar-${postId}`);
    if (bar) bar.style.width = `${((idx + 1) / total) * 100}%`;
  }

  function stepLiPdf(postId, delta) {
    const post = (window.LINKEDIN_DATA.posts || []).find((p) => p.id === postId);
    if (!post) return;
    const total =
      post.slideImages && post.slideImages.length > 0 ? post.slideImages.length : post.slides.length;
    liPdfIndexes[postId] = ((liPdfIndexes[postId] || 0) + delta + total) % total;
    renderLiPdfSlide(postId);
  }

  function updateLiVideo(id) {
    const v = liVideoStates[id];
    const stage = document.getElementById(`ov-vstage-${id}`);
    if (!v || !stage) return;
    stage.classList.toggle("paused-anim", !v.playing);
    const ov = document.getElementById(`ov-voverlay-${id}`);
    if (ov) ov.style.opacity = v.playing ? "0" : "1";
    const btn = document.getElementById(`ov-vbtn-${id}`);
    if (btn) btn.textContent = v.playing ? "❚❚" : "▶";
    const sc = document.getElementById(`ov-vscrub-${id}`);
    if (sc) sc.value = v.sec;
    setText(`ov-vtime-${id}`, `${formatSec(v.sec)} / ${formatSec(v.dur)}`);
    const capEl = document.getElementById(`ov-vcap-${id}`);
    if (capEl && v.captions.length) {
      let txt = v.captions[0].text;
      v.captions.forEach((c) => {
        if (v.sec >= c.at) txt = c.text;
      });
      capEl.innerHTML = txt;
    }
  }

  function toggleLiVideo(id) {
    const v = liVideoStates[id];
    if (!v) return;
    if (v.playing) {
      clearInterval(v.timer);
      v.playing = false;
    } else {
      v.playing = true;
      v.timer = setInterval(() => {
        v.sec = v.sec + 1 > v.dur ? 0 : v.sec + 1;
        updateLiVideo(id);
      }, 1000);
    }
    updateLiVideo(id);
  }

  function seekLiVideo(id, val) {
    const v = liVideoStates[id];
    if (!v) return;
    v.sec = Number(val);
    updateLiVideo(id);
  }

  function setLiFilter(type) {
    liFilter = type;
    renderLinkedinOverlay();
  }

  function toggleLiExpand(id, btn) {
    liExpanded[id] = !liExpanded[id];
    const el = document.getElementById(`ov-litext-${id}`);
    if (el) el.classList.toggle("li-clamp-3", !liExpanded[id]);
    const isZh = window.I18N && window.I18N.getLang() === "zh";
    btn.textContent = liExpanded[id]
      ? isZh
        ? "收起"
        : "show less"
      : isZh
      ? "...更多"
      : "...more";
  }

  function toggleLiTranslate(id) {
    liTranslated[id] = !liTranslated[id];
    if (liTranslated[id]) liExpanded[id] = true;
    const body = document.getElementById("sheet-body");
    const scrollPos = body ? body.scrollTop : 0;
    renderLinkedinOverlay();
    if (body) body.scrollTop = scrollPos;
  }

  function toggleLiLike(id, btn) {
    liLiked[id] = !liLiked[id];
    btn.style.color = liLiked[id] ? "#0a66c2" : "#66645e";
    btn.textContent = liLiked[id] ? "♥ Liked" : "♡ Like";
  }

  function liDemoToast() {
    showToast(ui().liDemoToast || "Interactive preview");
  }

  /* ---------- OVERLAY C: WORK THEATER (WEB / CODE VIDEO / POSTER / EXPO) ---------- */
  function openWork(key) {
    const item = cfg().projects && cfg().projects[key];
    if (!item) return;
    activeSheetType = "work";
    activeWorkKey = key;
    activePosterIdx = null;
    flyerSheetIdx = 0;
    flyerFlipped = false;
    flyerZoomed = false;
    lbSecond = 0;
    lbDuration = item.duration || 60;

    const panelMod = item.type === "web" ? "sheet-panel--web" : "sheet-panel--theater";
    openBackdrop(panelMod, window.I18N.pick(item.cardTitle));
    renderWorkOverlay();
    history.replaceState(null, "", `#view-${key}`);
  }

  function renderWorkOverlay() {
    const item = cfg().projects && cfg().projects[activeWorkKey];
    const body = document.getElementById("sheet-body");
    if (!item || !body) return;

    const pick = window.I18N.pick;
    const t = ui();
    const media = item.media || {};
    let stageHtml = "";

    if (item.type === "web") {
      const isZh = !window.I18N || window.I18N.getLang() === "zh";
      const demoBtn = media.demoUrl
        ? `<a href="${escapeHtml(media.demoUrl)}" target="_blank" rel="noopener" class="mode-pill is-active">${
            isZh ? "全屏体验 Demo ↗" : "Open Full Demo ↗"
          }</a>`
        : "";

      const desk = media.demoUrl
        ? `<div class="web-demo-browser">
            <div class="web-demo-chrome">
              <div class="web-demo-dots"><span></span><span></span><span></span></div>
              <div class="web-demo-url">en.hua-lan.com · Redesign Demo</div>
              <div style="width:36px;"></div>
            </div>
            <iframe class="web-demo-iframe-desk" src="${escapeHtml(
              media.demoUrl
            )}" title="HUALAN Desktop Website Demo"></iframe>
          </div>`
        : media.desktopImage
        ? `<img class="real-media-img" src="${escapeHtml(media.desktopImage)}" alt="Desktop">`
        : "";

      const mob = media.demoUrl
        ? `<div class="web-demo-phone">
            <div class="web-demo-phone__notch"></div>
            <iframe class="web-demo-iframe-mob" src="${escapeHtml(
              media.demoUrl
            )}" title="HUALAN Mobile Website Demo"></iframe>
          </div>`
        : media.mobileImage
        ? `<img class="real-media-img" style="max-width:280px;margin:0 auto;" src="${escapeHtml(
            media.mobileImage
          )}" alt="Mobile">`
        : "";

      stageHtml = `
        <div class="mode-bar">
          <div style="display:flex;gap:6px;">
            <button id="btn-web-desk" type="button" class="mode-pill is-active" onclick="window.App.toggleWebMode('desktop')">DESKTOP</button>
            <button id="btn-web-mob" type="button" class="mode-pill" onclick="window.App.toggleWebMode('mobile')">MOBILE</button>
          </div>
          ${demoBtn}
        </div>
        <div id="ov-web-desk">${desk}</div>
        <div id="ov-web-mob" class="hidden">${mob}</div>`;
    } else if (item.type === "poster") {
      if (Array.isArray(media.posterImages) && media.posterImages.length > 0) {
        const isZh = !window.I18N || window.I18N.getLang() === "zh";
        if (activePosterIdx !== null && media.posterImages[activePosterIdx]) {
          const pItem = media.posterImages[activePosterIdx];
          const src = typeof pItem === "string" ? pItem : pItem.src;
          const label = typeof pItem === "string" ? `Poster ${activePosterIdx + 1}` : pick(pItem.label);
          stageHtml = `
            <div class="poster-zoom-stage">
              <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <button type="button" class="mode-pill is-active" onclick="window.App.zoomPoster(null)">${
                  isZh ? "← 返回全部海报" : "← All Posters"
                }</button>
                <span style="font-size:12.5px;font-weight:600;color:#66645e;">${escapeHtml(label)}</span>
              </div>
              <img src="${escapeHtml(src)}" alt="${escapeHtml(label)}" onclick="window.App.zoomPoster(null)" title="${
            isZh ? "点击返回网格" : "Click to return"
          }">
            </div>`;
        } else {
          stageHtml = `<div class="poster-modal-grid">${media.posterImages
            .map((pItem, i) => {
              const src = typeof pItem === "string" ? pItem : pItem.src;
              const label = typeof pItem === "string" ? `Poster ${i + 1}` : pick(pItem.label);
              return `
                <button type="button" class="poster-gallery-item" onclick="window.App.zoomPoster(${i})">
                  <img src="${escapeHtml(src)}" alt="${escapeHtml(label)}" loading="lazy">
                  <span class="poster-gallery-caption">${escapeHtml(label)}</span>
                </button>`;
            })
            .join("")}</div>`;
        }
      } else {
        stageHtml = `
          <div class="poster-modal-grid">
            <div class="poster-modal-card" style="background:#fff;border:1px solid rgba(22,22,20,0.1);color:#161614;">
              <div class="font-mono" style="display:flex;justify-content:space-between;font-size:10px;color:#66645e;border-bottom:1px solid #161614;padding-bottom:8px;"><span>CPHI MILAN</span><span>BOOTH 20C44</span></div>
              <div style="margin:auto 0;font-size:23px;font-weight:700;line-height:1.12;letter-spacing:-0.025em;">PRIMARY<br>PACKAGING<br>SYSTEMS</div>
              <div class="font-mono" style="font-size:9px;color:#8b8880;border-top:1px solid rgba(22,22,20,0.08);padding-top:10px;">STERILE CLOSURES · EU GMP ANNEX 1</div>
            </div>
            <div class="poster-modal-card" style="background:#141413;color:#fff;">
              <div class="font-mono" style="display:flex;justify-content:space-between;font-size:10px;color:#a19e96;border-bottom:1px solid rgba(255,255,255,0.2);padding-bottom:8px;"><span>INTERPHEX USA</span><span>BOOTH 1206</span></div>
              <div style="margin:auto 0;font-size:23px;font-weight:700;line-height:1.12;letter-spacing:-0.025em;">LARGE<br>VOLUME<br>DELIVERY</div>
              <div class="font-mono" style="font-size:9px;color:#a19e96;border-top:1px solid rgba(255,255,255,0.16);padding-top:10px;">JAVITS CENTER · NEW YORK 2026</div>
            </div>
          </div>`;
      }
    } else if (item.type === "brochure") {
      stageHtml = renderBrochure3D(item);
    } else if (item.type === "video") {
      if (media.videoSrc) {
        const posterAttr = media.posterSrc ? `poster="${escapeHtml(media.posterSrc)}"` : "";
        stageHtml = `<video class="real-media-video" src="${escapeHtml(
          media.videoSrc
        )}" ${posterAttr} controls playsinline autoplay preload="metadata"></video>`;
      } else {
        const s0 = item.scenes[0];
        stageHtml = `
          <div class="theater-video-box">
            <div class="font-mono" style="display:flex;justify-content:space-between;font-size:10.5px;color:#a19e96;">
              <span>PREVIEW</span>
              <span id="th-time">00:00 / ${formatSec(lbDuration)}</span>
            </div>
            <div style="margin:auto 0;text-align:center;padding:0 12px;">
              <div id="th-head" class="font-mono" style="font-size:16px;font-weight:700;letter-spacing:0.05em;margin-bottom:8px;">${escapeHtml(
                s0.heading
              )}</div>
              <div id="th-sub" style="font-size:13px;color:#a19e96;">${escapeHtml(pick(s0.sub))}</div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);">
              <button id="th-play" type="button" onclick="window.App.toggleTheaterPlay()" class="pill-btn" style="background:#fff;color:#141413;font-family:var(--font-mono);font-size:10.5px;padding:6px 14px;">PLAY ▶</button>
              <input id="th-scrub" type="range" min="0" max="${lbDuration}" value="0" oninput="window.App.seekTheater(this.value)" class="scrubber" style="flex:1;">
            </div>
          </div>
          <div class="scene-grid">
            ${item.scenes
              .map(
                (sc, idx) => `
              <button type="button" class="scene-btn ${
                idx === 0 ? "is-active" : ""
              }" onclick="window.App.seekTheater(${sc.sec})">
                <span>${escapeHtml(pick(sc.label))}</span>
                <span class="font-mono" style="font-size:10.5px;opacity:0.7;">${escapeHtml(sc.time)}</span>
              </button>`
              )
              .join("")}
          </div>`;
      }
    }

    body.innerHTML = `
      <div class="theater-stage">${stageHtml}</div>
      <div class="theater-meta">
        <div>
          <div class="t-meta-label">${escapeHtml(t.lbDeliverable)}</div>
          <div class="t-meta-val">${escapeHtml(pick(item.deliverable))}</div>
        </div>
        <div>
          <div class="t-meta-label">${escapeHtml(t.lbTools)}</div>
          <div class="t-meta-val">${escapeHtml(pick(item.tools))}</div>
        </div>
        <div>
          <div class="t-meta-label">${escapeHtml(t.lbNote)}</div>
          <div class="t-meta-val t-meta-val--muted">${escapeHtml(pick(item.note))}</div>
        </div>
      </div>
    `;

    if (item.type === "brochure" && !flyerZoomed) {
      bindFlyerTilt();
    } else if (item.type === "video" && media.videoSrc) {
      const vid = body.querySelector("video");
      if (vid) vid.play().catch(() => {});
    }
  }

  function toggleWebMode(mode) {
    const desk = mode === "desktop";
    document.getElementById("ov-web-desk").classList.toggle("hidden", !desk);
    document.getElementById("ov-web-mob").classList.toggle("hidden", desk);
    document.getElementById("btn-web-desk").classList.toggle("is-active", desk);
    document.getElementById("btn-web-mob").classList.toggle("is-active", !desk);
  }

  function zoomPoster(idx) {
    activePosterIdx = idx;
    renderWorkOverlay();
  }

  /* ---------- INTERACTIVE 3D DOUBLE-SIDED FLYER ENGINE ---------- */
  function getFlyerSheets(item) {
    return (item && item.media && Array.isArray(item.media.sheets) && item.media.sheets) || [];
  }

  function renderBrochure3D(item) {
    const isZh = !window.I18N || window.I18N.getLang() === "zh";
    const pick = window.I18N.pick;
    const sheets = getFlyerSheets(item);
    if (sheets.length === 0) return "";

    const idx = Math.max(0, Math.min(flyerSheetIdx, sheets.length - 1));
    flyerSheetIdx = idx;
    const cur = sheets[idx];

    const tabsHtml = sheets
      .map(
        (sh, i) => `
        <button type="button" class="flyer-tab ${
          i === idx ? "is-active" : ""
        }" onclick="window.App.selectFlyer(${i})">${escapeHtml(pick(sh.label))}</button>`
      )
      .join("");

    const sideText = flyerFlipped
      ? isZh
        ? "反面 · 中文版"
        : "Back · Chinese"
      : isZh
      ? "正面 · 英文版"
      : "Front · English";
    const curTitle = flyerFlipped ? cur.backTitle : cur.frontTitle;
    const flipBtnText = flyerFlipped
      ? isZh
        ? "↻ 翻转至正面（EN）"
        : "↻ Flip to Front (EN)"
      : isZh
      ? "↻ 翻转至反面（中文）"
      : "↻ Flip to Back (ZH)";

    const centerVisual = flyerZoomed
      ? `
        <div class="flyer-zoom-wrap">
          <img
            id="flyer-zoom-img"
            class="flyer-zoom-img"
            src="${escapeHtml(flyerFlipped ? cur.backZh : cur.frontEn)}"
            alt="${escapeHtml(curTitle)}"
            onclick="window.App.toggleFlyerZoom()"
            title="${isZh ? "点击退出放大" : "Click to exit zoom"}"
          >
        </div>`
      : `
        <div id="flyer-scene" class="flyer-scene">
          <div
            id="flyer-card-3d"
            class="flyer-card-3d ${flyerFlipped ? "is-flipped" : ""}"
            onclick="window.App.flipFlyer()"
            title="${isZh ? "点击 3D 翻转查看另一面" : "Click to flip 180° in 3D"}"
          >
            <div class="flyer-face flyer-face--front">
              <img src="${escapeHtml(cur.frontEn)}" alt="${escapeHtml(cur.frontTitle)}">
              <div class="flyer-sheen"></div>
            </div>
            <div class="flyer-face flyer-face--back">
              <img src="${escapeHtml(cur.backZh)}" alt="${escapeHtml(cur.backTitle)}">
              <div class="flyer-sheen"></div>
            </div>
          </div>
        </div>`;

    return `
      <div class="flyer-stage">
        <div class="flyer-tabs" role="tablist">${tabsHtml}</div>
        <div class="flyer-status-bar">
          <span id="flyer-side-pill" class="flyer-side-pill ${
            flyerFlipped ? "is-back" : ""
          }">${escapeHtml(sideText)}</span>
          <span id="flyer-side-title" style="font-weight:600;color:#161614;">${escapeHtml(
            curTitle
          )}</span>
          <span class="font-mono" style="font-size:11px;color:#8b8880;">${idx + 1} / ${
      sheets.length
    }</span>
        </div>
        ${centerVisual}
        <div class="flyer-controls">
          <button type="button" class="flyer-btn" onclick="window.App.stepFlyer(-1)">${
            isZh ? "‹ 上一张" : "‹ Prev"
          }</button>
          <div class="flyer-controls__center">
            <button id="flyer-flip-btn" type="button" class="flyer-btn flyer-btn--primary" onclick="window.App.flipFlyer()">${escapeHtml(
              flipBtnText
            )}</button>
            <button type="button" class="flyer-btn" onclick="window.App.toggleFlyerZoom()">${
              flyerZoomed
                ? isZh
                  ? "返回 3D 视图"
                  : "Back to 3D"
                : isZh
                ? "放大细看"
                : "Zoom In"
            }</button>
          </div>
          <button type="button" class="flyer-btn" onclick="window.App.stepFlyer(1)">${
            isZh ? "下一张 ›" : "Next ›"
          }</button>
        </div>
        <div class="flyer-hint">${
          isZh
            ? "移动鼠标感受 3D 纸张倾角光影 · 点击单页或按空格键翻转正反面 · ← / → 切换产品"
            : "Move pointer for 3D paper tilt · Click sheet or press Space to flip · ← / → to switch"
        }</div>
      </div>
    `;
  }

  function bindFlyerTilt() {
    const scene = document.getElementById("flyer-scene");
    const card = document.getElementById("flyer-card-3d");
    if (!scene || !card) return;

    scene.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      const tiltX = (-ny * 8).toFixed(2) + "deg";
      const tiltY = (nx * 10).toFixed(2) + "deg";
      const mx = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)).toFixed(1) + "%";
      const my = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)).toFixed(1) + "%";
      card.classList.add("is-tilting");
      card.style.setProperty("--tilt-x", tiltX);
      card.style.setProperty("--tilt-y", tiltY);
      card.style.setProperty("--mx", mx);
      card.style.setProperty("--my", my);
      card.style.setProperty("--sheen-op", "1");
    });

    scene.addEventListener("mouseleave", () => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--sheen-op", "0");
    });
  }

  function flipFlyer() {
    const item = cfg().projects && cfg().projects[activeWorkKey];
    if (!item || item.type !== "brochure") return;
    const sheets = getFlyerSheets(item);
    const cur = sheets[flyerSheetIdx];
    if (!cur) return;

    flyerFlipped = !flyerFlipped;

    if (flyerZoomed) {
      renderWorkOverlay();
      return;
    }

    const card = document.getElementById("flyer-card-3d");
    if (card) {
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.classList.toggle("is-flipped", flyerFlipped);
    }

    const isZh = !window.I18N || window.I18N.getLang() === "zh";
    const pill = document.getElementById("flyer-side-pill");
    if (pill) {
      pill.classList.toggle("is-back", flyerFlipped);
      pill.textContent = flyerFlipped
        ? isZh
          ? "反面 · 中文版"
          : "Back · Chinese"
        : isZh
        ? "正面 · 英文版"
        : "Front · English";
    }
    setText("flyer-side-title", flyerFlipped ? cur.backTitle : cur.frontTitle);
    setText(
      "flyer-flip-btn",
      flyerFlipped
        ? isZh
          ? "↻ 翻转至正面（EN）"
          : "↻ Flip to Front (EN)"
        : isZh
        ? "↻ 翻转至反面（中文）"
        : "↻ Flip to Back (ZH)"
    );
  }

  function selectFlyer(idx) {
    const item = cfg().projects && cfg().projects[activeWorkKey];
    if (!item || item.type !== "brochure") return;
    const sheets = getFlyerSheets(item);
    if (idx < 0 || idx >= sheets.length) return;
    flyerSheetIdx = idx;
    flyerFlipped = false;
    renderWorkOverlay();
  }

  function stepFlyer(delta) {
    const item = cfg().projects && cfg().projects[activeWorkKey];
    if (!item || item.type !== "brochure") return;
    const sheets = getFlyerSheets(item);
    if (!sheets.length) return;
    flyerSheetIdx = (flyerSheetIdx + delta + sheets.length) % sheets.length;
    flyerFlipped = false;
    renderWorkOverlay();
  }

  function toggleFlyerZoom() {
    flyerZoomed = !flyerZoomed;
    renderWorkOverlay();
  }

  function updateTheaterUI() {
    const item = cfg().projects && cfg().projects[activeWorkKey];
    if (!item || item.type !== "video") return;
    const pick = window.I18N.pick;
    const sc = document.getElementById("th-scrub");
    if (sc) sc.value = lbSecond;
    setText("th-time", `${formatSec(lbSecond)} / ${formatSec(lbDuration)}`);
    setText("th-play", lbPlaying ? "PAUSE ❚❚" : "PLAY ▶");

    let activeIdx = 0;
    item.scenes.forEach((s, i) => {
      if (lbSecond >= s.sec) activeIdx = i;
    });
    setText("th-head", item.scenes[activeIdx].heading);
    setText("th-sub", pick(item.scenes[activeIdx].sub));
    document.querySelectorAll(".scene-btn").forEach((b, i) => {
      b.classList.toggle("is-active", i === activeIdx);
    });
  }

  function toggleTheaterPlay() {
    if (lbPlaying) {
      clearInterval(lbTimer);
      lbPlaying = false;
    } else {
      lbPlaying = true;
      lbTimer = setInterval(() => {
        lbSecond = lbSecond + 1 > lbDuration ? 0 : lbSecond + 1;
        updateTheaterUI();
      }, 1000);
    }
    updateTheaterUI();
  }

  function seekTheater(sec) {
    lbSecond = Number(sec);
    updateTheaterUI();
  }

  /* ----------------------------------------------------------------------- */
  /* SCROLL-SPY, CLICK-OUTSIDE BACKDROP & HASH ROUTES                        */
  /* ----------------------------------------------------------------------- */
  function initScrollSpy() {
    const ids = ["works", "experience", "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const links = document.querySelectorAll(".topbar-nav a");

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              links.forEach((a) =>
                a.classList.toggle("is-active", a.getAttribute("data-spy") === entry.target.id)
              );
            }
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  function handleHashRoute() {
    const h = window.location.hash;
    if (h === "#view-intel" || h === "#intel") {
      openIntel();
    } else if (h === "#view-linkedin" || h === "#linkedin") {
      openLinkedin();
    } else if (h.startsWith("#view-")) {
      const k = h.replace("#view-", "");
      if (cfg().projects && cfg().projects[k]) openWork(k);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderMain();
    initScrollSpy();
    handleHashRoute();

    // Clicking ANY blank space outside the sheet panel immediately closes & returns!
    const backdrop = document.getElementById("sheet-backdrop");
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeSheet();
    });

    window.I18N.onLangChange(() => {
      renderMain();
      if (activeSheetType === "intel") {
        setText("sheet-title", window.I18N.pick(cfg().bentoCards.intel.title));
        renderIntelOverlay();
      } else if (activeSheetType === "linkedin") {
        setText("sheet-title", window.I18N.pick(cfg().bentoCards.linkedin.title));
        renderLinkedinOverlay();
      } else if (activeSheetType === "work" && activeWorkKey) {
        setText("sheet-title", window.I18N.pick(cfg().projects[activeWorkKey].cardTitle));
        renderWorkOverlay();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSheet();
    if (activeSheetType === "work" && activeWorkKey === "brochure") {
      if (e.key === "ArrowRight") stepFlyer(1);
      if (e.key === "ArrowLeft") stepFlyer(-1);
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        flipFlyer();
      }
    }
  });

  window.addEventListener("hashchange", () => {
    if (!window.location.hash) closeSheet(true);
    else handleHashRoute();
  });

  window.App = {
    copyEmail,
    filterWorks,
    selectExp,
    jumpToExp,
    openIntel,
    setIntelTab,
    setIntelCompany,
    openLinkedin,
    setLiFilter,
    toggleLiExpand,
    toggleLiTranslate,
    toggleLiLike,
    toggleLiVideo,
    seekLiVideo,
    stepLiPdf,
    liDemoToast,
    openWork,
    toggleWebMode,
    zoomPoster,
    flipFlyer,
    selectFlyer,
    stepFlyer,
    toggleFlyerZoom,
    toggleTheaterPlay,
    seekTheater,
    closeSheet
  };
})();
