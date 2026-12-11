/**
 * Unified Pure B&W Ink-Wash Valley Controller
 * 1. Pure White Horizontal Chinese Handscroll Resume -> Peach Blossom Spring Waterfall Entrance
 * 2. Full 360° Free Orbit Drag & Zoom + Unified 7-Artifact Directory Rail
 * 3. Wide-Spread Image-2-Accurate 5-Leaf Wooden-Ribbed Double-Sided Folding Fan
 * 4. All 7 Real Interactive Works + Click-Outside-to-Return
 */
(function () {
  "use strict";

  let world = null;
  let scrollEntered = false;
  let overviewActive = false;
  let cruiseActive = false;
  let currentWaypoint = "vista";
  let bridgeFanFlipped = false;

  let activeExpIndex = 0;
  let activeSheetType = null;
  let activeWorkKey = null;

  let intelTab = "industry";
  let intelCompany = "all";
  const liExpanded = {};
  const liTranslated = {};
  let activePosterIdx = null;

  // Image-2-Style Wide 5-Leaf Folding Fan Theater State
  let fanOpen = false;
  let fanAllFlipped = false;
  let fanFocusLeafIdx = null;
  let fanSingleFlipped = false;

  let toastTimer = null;
  let dreamVeilTimer = null;
  let scrollGoneTimer = null;

  const ARTIFACT_ORDER = ["intel", "codeVideo", "expoVideo", "poster", "brochure", "linkedin", "web"];

  const ARTIFACT_META = {
    vista: {
      isVista: true,
      artifact: { zh: "烟雨苏城 · 湿墨江南", en: "RAINY SUZHOU · INK CANAL" },
      sub: { zh: "按住 360° 自由环视 · 滚轮缩放 · 点击临水展阁正面飞抵细赏", en: "Drag 360° freely · Scroll to zoom · Click any waterside landmark to fly close" },
      line: {
        zh: "斑驳粉墙、湿润黛瓦、横铺青石板映微雨涟漪；七座苏式展阁紧凑沿河展开——点选七折或点击「俯瞰江南」鸟瞰全镇。",
        en: "Weathered plaster, wet dark tiles & rain-slicked blue-stone alleys lining 7 compact waterside exhibits."
      }
    },
    intel: {
      rail: { zh: "一折 · 临水两仪亭", en: "1 · Taiji Mirror" },
      short: { zh: "两仪亭", en: "Mirror" },
      artifact: { zh: "第一折 · 临水两仪亭", en: "CHAPTER I · TAIJI MIRROR PAVILION" },
      line: {
        zh: "东岸临水两仪亭陈设青铜三足鼎炉与太湖石，铜架承托两仪圆镜，以 Python 与大模型追踪全球药包同行动态——左阴行业速递，右阳月度复盘。",
        en: "Waterside Suzhou pavilion accented with bronze tripod urns and the Taiji Mirror tracking global pharma-packaging peers via Python & LLM."
      }
    },
    codeVideo: {
      rail: { zh: "二折 · 临崖浑天仪", en: "2 · Armillary Sphere" },
      short: { zh: "浑天仪", en: "Sphere" },
      artifact: { zh: "第二折 · 临崖石台璇玑浑天仪", en: "CHAPTER II · ARMILLARY SPHERE" },
      line: {
        zh: "西岸八角青石雕栏台上，唐宋青石石灯笼与四柱青铜托起三层旋转浑天仪，包裹 Remotion 代码驱动概念宣传片。",
        en: "Octagonal carved-stone terrace with Tang-Song stone lanterns and rotating bronze armillary rings framing the Remotion code film."
      }
    },
    expoVideo: {
      rail: { zh: "三折 · 临水古戏台", en: "3 · Water Stage" },
      short: { zh: "古戏台", en: "Stage" },
      artifact: { zh: "第三折 · 东岸烟波临水古戏台", en: "CHAPTER III · RIVERSIDE STAGE" },
      line: {
        zh: "东岸石基古戏台垂挂戏台锦幡、侧置梨园堂鼓，台柱间皮影水幕映出海外医药展会现场实拍快剪回顾成片。",
        en: "Riverside timber opera stage dressed with swaying silk pennants and a traditional barrel drum screening the CPHI live recap film."
      }
    },
    poster: {
      rail: { zh: "四折 · 水榭画廊", en: "4 · Pavilion Scrolls" },
      short: { zh: "水榭画廊", en: "Scrolls" },
      artifact: { zh: "第四折 · 西岸水榭丝绸卷轴画", en: "CHAPTER IV · PAVILION SCROLLS" },
      line: {
        zh: "西岸青石水榭临波陈设青花瓷古松盆景与美人靠，廊内正悬 CPHI 欧洲、美国与俄罗斯三幅丝绸立轴海报。",
        en: "Waterside double-eave Suzhou pavilion with blue-and-white porcelain pine bonsai displaying 3 global CPHI scrolls."
      }
    },
    brochure: {
      rail: { zh: "五折 · 白石桥折扇", en: "5 · Arch Bridge Fan" },
      short: { zh: "五叶折扇", en: "5-Leaf Fan" },
      artifact: { zh: "第五折 · 白石拱桥五叶折扇", en: "CHAPTER V · 5-LEAF WOODEN FAN" },
      line: {
        zh: "单孔白石雕栏拱桥横跨窄河两岸，桥端立雕石狮望柱，桥心乌木扇座承托五叶双面木骨折扇——正面英文、翻面中文。",
        en: "Carved stone arch bridge with stone lion finials displaying all 5 bilingual product sheets on a walnut-ribbed folding fan."
      }
    },
    linkedin: {
      rail: { zh: "六折 · 廊桥飞鸿屏", en: "6 · Corridor Screen" },
      short: { zh: "廊桥折屏", en: "Screen" },
      artifact: { zh: "第六折 · 风雨廊桥飞鸿折屏", en: "CHAPTER VI · COURIER CORRIDOR" },
      line: {
        zh: "苏式风雨廊桥横卧烟波之上，檐下古铜风铎随风轻曳；桥廊内四折漆木屏陈列华兰海外领英传播矩阵。",
        en: "Suzhou covered corridor bridge with swaying bronze eave wind-chimes curating HUALAN's global LinkedIn feed."
      }
    },
    web: {
      rail: { zh: "七折 · 湖心榫卯阁", en: "7 · Island Hall" },
      short: { zh: "榫卯阁", en: "Hall" },
      artifact: { zh: "第七折 · 水尽云深榫卯玉阁", en: "CHAPTER VII · TERMINUS ISLAND HALL" },
      line: {
        zh: "长河尽头开阔湖湾内，青石湖心屿上压轴立起悬垂朱红宫灯的重檐榫卯玉阁，正面向河陈列华兰企业官网双端零构建重构 Demo。",
        en: "Crowning the misty terminus bay with crimson palace lanterns, the grounded island hall showcases HUALAN's responsive website redesign."
      }
    }
  };

  function cfg() { return window.SITE_CONFIG || {}; }
  function ui() { return (cfg().ui && cfg().ui[window.I18N.getLang()]) || {}; }
  function isZh() { return !window.I18N || window.I18N.getLang() === "zh"; }
  function escapeHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function setText(id, val) { const el = document.getElementById(id); if (el && val !== undefined) el.textContent = val; }
  function getWorkTitle(k) { const c = cfg().bentoCards && cfg().bentoCards[k]; return c ? window.I18N.pick(c.title) : k; }
  function logoBadgeClass(style, base) { return style === "dark" ? `${base} ${base}--dark` : style === "bleed" ? `${base} ${base}--bleed` : base; }

  function showToast(msg) {
    const t = document.getElementById("global-toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  }

  function copyEmail() {
    const email = (cfg().profile && cfg().profile.email) || "coldice0115@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).catch(() => {});
    showToast((ui().copiedToast || "已复制邮箱：") + email);
  }

  /* ----------------------------------------------------------------------- */
  /* STAGE 1: PURE WHITE HORIZONTAL HANDSCROLL -> PEACH BLOSSOM WATERFALL!   */
  /* ----------------------------------------------------------------------- */
  function renderHandscrollResume() {
    const lang = window.I18N.getLang(), pick = window.I18N.pick, t = ui();
    const about = cfg().about || {}, exps = about.experience || [], edus = about.education || [];
    const p = cfg().profile || {}, links = p.links || {}, zh = isZh();

    setText("hs-title", zh ? "沈文松 Cold · 履历手卷" : "Wensong Shen (Cold) · Resume Scroll");
    setText("hs-sub", zh ? "香港浸会大学传媒本硕 · 品牌战略与全域传播 · 亦以 Python / 代码造物" : "HKBU M.A. & B.A. · Brand Strategy & Global Comms · Code-Built Tools");
    setText("hs-quick-enter", zh ? "展卷穿瀑 ↗" : "Unroll Scroll ↗");
    setText("hs-open-label", zh ? "展开画卷 · 穿瀑入画" : "Unroll Scroll & Enter Waterfall");

    const tabsEl = document.getElementById("exp-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = exps.map((ex, idx) => {
        const active = idx === activeExpIndex;
        return `<button type="button" role="tab" aria-selected="${active}" onclick="window.App.selectExp(${idx})" class="exp-tab ${active ? "is-active" : ""}">
          <span class="${logoBadgeClass(ex.logoStyle, "exp-tab__logo")}"><img src="${escapeHtml(ex.logo)}" alt="${escapeHtml(pick(ex.org))}"></span>
          <span class="exp-tab__meta"><div class="exp-tab__role">${escapeHtml(pick(ex.role))}</div><div class="exp-tab__org">${escapeHtml(pick(ex.org))}</div><div class="exp-tab__period">${escapeHtml(lang === "en" ? ex.periodEn : ex.period)}</div></span>
        </button>`;
      }).join("");
    }

    const detailEl = document.getElementById("exp-detail"), cur = exps[activeExpIndex];
    const eduHtml = edus.length
      ? `<div class="edu-strip"><div class="edu-strip__head"><span class="edu-badge">HKBU</span><span class="edu-strip__label">${escapeHtml(t.eduHeading || "教育背景")} · ${escapeHtml(pick(edus[0].school))}</span></div><div class="edu-grid">${edus.map((ed) => `<div class="edu-item"><div class="edu-item__top"><span class="edu-item__degree">${escapeHtml(pick(ed.degree))}</span><span class="edu-item__period">${escapeHtml(lang === "en" && ed.periodEn ? ed.periodEn : ed.period)}</span></div><div class="edu-item__gpa">${escapeHtml(pick(ed.gpa))}</div><div class="edu-item__courses">${escapeHtml(pick(ed.courses))}</div></div>`).join("")}</div></div>`
      : "";

    if (detailEl && cur) {
      const bullets = (cur.bullets && cur.bullets[lang]) || (cur.bullets && cur.bullets.zh) || [];
      detailEl.innerHTML = `<div><div class="exp-detail__head"><div><div class="exp-detail__title">${escapeHtml(pick(cur.role))}</div><div class="exp-detail__org">${escapeHtml(pick(cur.org))}</div></div><span class="exp-detail__period">${escapeHtml(lang === "en" ? cur.periodEn : cur.period)}</span></div><ul class="exp-bullets" style="margin-top:11px;">${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>${eduHtml}`;
    }

    const contacts = document.getElementById("hs-contacts");
    if (contacts) {
      const btns = [`<button type="button" class="ink-pill" onclick="window.App.copyEmail()">${escapeHtml(p.email || "coldice0115@gmail.com")}</button>`];
      if (links.github) btns.push(`<a class="ink-pill" href="${escapeHtml(links.github)}" target="_blank" rel="noopener">GitHub ↗</a>`);
      if (links.linkedin) btns.push(`<a class="ink-pill" href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);
      contacts.innerHTML = btns.join("");
    }
  }

  function selectExp(idx) { activeExpIndex = idx; renderHandscrollResume(); }

  function unrollIntoWorld() {
    if (scrollEntered) return;
    scrollEntered = true;
    clearTimeout(dreamVeilTimer);
    clearTimeout(scrollGoneTimer);
    const curtain = document.getElementById("scroll-curtain");
    const veil = document.getElementById("dream-mist-veil");
    if (curtain) curtain.classList.add("is-opening");
    if (veil) {
      veil.classList.remove("is-active");
      void veil.offsetWidth;
      veil.classList.add("is-active");
      dreamVeilTimer = setTimeout(() => veil.classList.remove("is-active"), 1160);
    }
    document.body.classList.add("world-active");
    scrollGoneTimer = setTimeout(() => {
      if (scrollEntered && curtain) curtain.classList.add("is-gone");
    }, 460);
    if (world) world.playPeachBlossomEntrance();
  }

  function reopenHandscroll() {
    closeFanTheater();
    closeSheet();
    scrollEntered = false;
    clearTimeout(dreamVeilTimer);
    clearTimeout(scrollGoneTimer);
    const veil = document.getElementById("dream-mist-veil");
    if (veil) veil.classList.remove("is-active");
    const curtain = document.getElementById("scroll-curtain");
    if (curtain) {
      curtain.classList.remove("is-gone");
      void curtain.offsetWidth;
      curtain.classList.remove("is-opening");
    }
    document.body.classList.remove("world-active");
    if (world) world.setWorldReady(false);
  }

  /* ----------------------------------------------------------------------- */
  /* STAGE 2: UNIFIED LEFT DIRECTORY RAIL & 360° EXPLORATION HUD             */
  /* ----------------------------------------------------------------------- */
  function renderSpatialNavigation() {
    const rail = document.getElementById("spatial-left-rail");
    const mob = document.getElementById("mobile-dock");
    const pick = window.I18N.pick, zh = isZh();

    if (rail) {
      rail.innerHTML = `
        <div class="srail-group">${zh ? "江南长卷 · 七折顺游" : "7 CHAPTERS · RIVER SCROLL"}</div>
        ${ARTIFACT_ORDER.map((k) => `<button type="button" class="srail-item ${currentWaypoint === k ? "is-active" : ""}" onclick="window.App.flyToArtifact('${k}')"><span class="srail-dot"></span><span>${escapeHtml(pick(ARTIFACT_META[k].rail))}</span></button>`).join("")}
        <div class="srail-group" style="margin-top:8px;">${zh ? "卷首" : "SCROLL"}</div>
        <button type="button" class="srail-item" onclick="window.App.returnToVista()"><span class="srail-dot"></span><span>${zh ? "◎ 长卷开篇" : "◎ Scroll Opening"}</span></button>
        <button type="button" class="srail-item" onclick="window.App.reopenHandscroll()"><span class="srail-dot"></span><span>${zh ? "↺ 重展履历手卷" : "↺ Reopen Resume Scroll"}</span></button>
      `;
    }

    if (mob) {
      mob.innerHTML = ARTIFACT_ORDER.map((k) => `<button type="button" class="${currentWaypoint === k ? "is-active" : ""}" onclick="window.App.flyToArtifact('${k}')">${escapeHtml(pick(ARTIFACT_META[k].short))}</button>`).join("");
    }
  }

  function renderFocusCard() {
    const meta = ARTIFACT_META[currentWaypoint] || ARTIFACT_META.vista;
    const pick = window.I18N.pick, zh = isZh();

    setText("focus-artifact", pick(meta.artifact));
    setText("focus-sub", meta.sub ? pick(meta.sub) : `${getWorkTitle(currentWaypoint)} · ${zh ? "可 360° 自由拖动环看" : "Drag 360° to orbit"}`);
    setText("focus-line", pick(meta.line));

    const actions = document.getElementById("focus-actions");
    if (!actions) return;

    if (meta.isVista) {
      actions.innerHTML = `
        <button type="button" class="focus-sec-btn" onclick="window.App.toggleCruise()">${cruiseActive ? (zh ? "暂停漫游" : "Pause Cruise") : zh ? "顺流漫游长卷" : "Cruise Valley"}</button>
        <button type="button" class="focus-cta" onclick="window.App.flyToArtifact('intel')">${zh ? "第一折 · 临水两仪亭 →" : "Chapter I · Taiji Pavilion →"}</button>
      `;
      return;
    }

    const idx = ARTIFACT_ORDER.indexOf(currentWaypoint);
    const nextKey = idx >= 0 ? ARTIFACT_ORDER[(idx + 1) % ARTIFACT_ORDER.length] : "intel";
    const btns = [];
    if (currentWaypoint === "brochure") {
      const fTxt = bridgeFanFlipped ? (zh ? "↻ 桥上翻扇（英）" : "↻ Flip Fan (EN)") : zh ? "↻ 桥上翻扇（中）" : "↻ Flip Fan (ZH)";
      btns.push(`<button type="button" class="focus-sec-btn" onclick="window.App.flipBridgeFan()">${escapeHtml(fTxt)}</button>`);
    }
    btns.push(`<button type="button" class="focus-sec-btn" onclick="window.App.flyToArtifact('${nextKey}')">${zh ? "下一折 →" : "Next →"}</button>`);
    const openLbl = currentWaypoint === "brochure" ? (zh ? "大展开五叶折扇 ↗" : "Open 5-Leaf Fan ↗") : currentWaypoint === "poster" ? (zh ? "展卷细赏 ↗" : "Unroll Scrolls ↗") : zh ? "启封细赏 ↗" : "Inspect ↗";
    btns.push(`<button type="button" class="focus-cta" onclick="window.App.openWorkByKey('${currentWaypoint}')">${escapeHtml(openLbl)}</button>`);
    actions.innerHTML = btns.join("");
  }

  function flyToArtifact(key) {
    if (!world) return;
    if (!scrollEntered) unrollIntoWorld();
    overviewActive = false;
    cruiseActive = false;
    updateOverviewBtn();
    updateCruiseBtn();
    world.flyTo(key);
  }
  function returnToVista() {
    if (!world) return;
    overviewActive = false;
    cruiseActive = false;
    updateOverviewBtn();
    updateCruiseBtn();
    world.flyTo("vista");
  }
  function flipBridgeFan() { if (!world) return; bridgeFanFlipped = world.flipBridgeFan(); renderFocusCard(); }
  function updateCruiseBtn() {
    const b = document.getElementById("hud-cruise-btn");
    if (!b) return;
    b.classList.toggle("is-active", cruiseActive);
    b.textContent = cruiseActive ? (isZh() ? "暂停漫游" : "Pause Cruise") : isZh() ? "漫游长卷" : "Cruise Scroll";
  }
  function toggleCruise() {
    if (!world) return;
    overviewActive = false;
    updateOverviewBtn();
    cruiseActive = world.toggleCruise();
    updateCruiseBtn();
    renderFocusCard();
  }
  function updateOverviewBtn() {
    const b = document.getElementById("hud-overview-btn");
    if (!b) return;
    b.classList.toggle("is-active", overviewActive);
    b.textContent = overviewActive ? (isZh() ? "返回近景" : "Exit Aerial") : isZh() ? "俯瞰江南" : "Aerial View";
  }
  function toggleOverview() {
    if (!world) return;
    cruiseActive = false;
    updateCruiseBtn();
    overviewActive = world.toggleOverview();
    updateOverviewBtn();
  }
  function toggleAudio() {
    if (!world) return;
    const on = world.toggleAudio();
    const b = document.getElementById("btn-audio");
    if (b) b.classList.toggle("is-on", on);
  }

  function updateCursorTip(x, y, hoveredKey, activeWp) {
    const tip = document.getElementById("ink-cursor-tip");
    const seal = document.getElementById("ink-cursor-seal");
    const lbl = document.getElementById("ink-cursor-label");
    if (!tip || !seal || !lbl) return;
    if (!hoveredKey || !scrollEntered || fanOpen || activeSheetType) { tip.classList.remove("is-visible"); return; }

    const zh = isZh();
    if (hoveredKey === activeWp) {
      seal.textContent = hoveredKey === "brochure" ? "扇" : "启";
      lbl.textContent = `${zh ? "细赏 · " : "Open · "}${getWorkTitle(hoveredKey)} ↗`;
    } else {
      const m = ARTIFACT_META[hoveredKey];
      seal.textContent = "飞";
      lbl.textContent = `${zh ? "飞往 · " : "Fly to · "}${m ? window.I18N.pick(m.artifact) : getWorkTitle(hoveredKey)}`;
    }
    tip.style.transform = `translate3d(${(x + 16).toFixed(1)}px, ${(y - 18).toFixed(1)}px, 0)`;
    tip.classList.add("is-visible");
  }

  /* ----------------------------------------------------------------------- */
  /* GRAND WIDE-SPREAD IMAGE-2 REPLICA: 5-LEAF WOODEN-RIBBED FOLDING FAN!    */
  /* ----------------------------------------------------------------------- */
  function openFanTheater() {
    fanOpen = true;
    fanAllFlipped = false;
    fanFocusLeafIdx = null;
    fanSingleFlipped = false;
    document.getElementById("fan-backdrop").classList.remove("hidden");
    renderFanTheater();
    history.replaceState(null, "", "#view-brochure");
  }

  function closeFanTheater() {
    fanOpen = false;
    document.getElementById("fan-backdrop").classList.add("hidden");
    if (window.location.hash === "#view-brochure") history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  function renderFanTheater() {
    const item = cfg().projects && cfg().projects.brochure;
    const sheets = (item && item.media && item.media.sheets) || [];
    if (!sheets.length) return;
    const zh = isZh(), pick = window.I18N.pick;
    const slot = document.getElementById("fan-visual-slot");
    const ctrl = document.getElementById("fan-controls-bar");

    if (fanFocusLeafIdx !== null && sheets[fanFocusLeafIdx]) {
      setText("fan-hint-close", zh ? "点击空白处返回五叶折扇" : "Click outside to return to 5-leaf fan");
      const cur = sheets[fanFocusLeafIdx];
      const titleStr = fanSingleFlipped ? cur.backTitle : cur.frontTitle;
      setText("fan-title-text", `${pick(cur.label)} · ${titleStr} (${fanSingleFlipped ? (zh ? "反面中文" : "Back ZH") : zh ? "正面英文" : "Front EN"})`);

      slot.innerHTML = `
        <div class="fan-single-stage">
          <div class="fan-single-scene">
            <div id="fan-single-flip" class="fan-single-flip ${fanSingleFlipped ? "is-flipped" : ""}" onclick="window.App.flipSingleFanLeaf()">
              <div class="fan-single-face fan-single-face--front"><img src="${escapeHtml(cur.frontEn)}" alt="${escapeHtml(cur.frontTitle)}" decoding="sync"></div>
              <div class="fan-single-face fan-single-face--back"><img src="${escapeHtml(cur.backZh)}" alt="${escapeHtml(cur.backTitle)}" decoding="sync"></div>
            </div>
          </div>
        </div>`;

      ctrl.innerHTML = `
        <button type="button" class="focus-sec-btn" onclick="window.App.stepFanLeaf(-1)">${zh ? "‹ 上一叶" : "‹ Prev Leaf"}</button>
        <button id="fan-single-flip-btn" type="button" class="focus-cta" onclick="window.App.flipSingleFanLeaf()">${fanSingleFlipped ? (zh ? "↻ 翻回正面（EN）" : "↻ Flip to Front (EN)") : zh ? "↻ 翻至反面（中文）" : "↻ Flip to Back (ZH)"}</button>
        <button type="button" class="focus-sec-btn" onclick="window.App.exitSingleFanLeaf()">${zh ? "收归五叶大扇" : "Back to 5-Leaf Fan"}</button>
        <button type="button" class="focus-sec-btn" onclick="window.App.stepFanLeaf(1)">${zh ? "下一叶 ›" : "Next Leaf ›"}</button>`;
      return;
    }

    // WIDE-SPREAD IMAGE-2 REPLICA WITH WHOLE-FAN 180° PHYSICAL 3D ROTATION!
    setText("fan-hint-close", zh ? "点击空白处返回白石桥" : "Click outside to return to Arch Bridge");
    updateWholeFanCopy();

    const anglesFront = [-46, -23, 0, 23, 46];
    const anglesBack  = [ 46,  23, 0, -23, -46]; // Physically exact back-to-back with each front sheet during 180° whole-fan flip!
    const zOrders = [4, 6, 8, 6, 4];

    let ribsHtml = "";
    for (let r = 0; r < 15; r++) {
      const a = -64 + (r / 14) * 128;
      const isGuard = r === 0 || r === 14;
      ribsHtml += `<div class="fan-rib ${isGuard ? "fan-rib--guard" : ""}" style="transform:rotate(${a.toFixed(1)}deg);"></div>`;
    }

    const frontLeavesHtml = sheets.slice(0, 5).map((sh, i) => `
      <div class="fan-leaf-slot" style="--leaf-ang:${anglesFront[i]}deg;--leaf-z:${zOrders[i]};" onclick="window.App.focusFanLeaf(${i})" title="${escapeHtml(pick(sh.label))}">
        <div class="fan-leaf-card"><img src="${escapeHtml(sh.frontEn)}" alt="${escapeHtml(sh.frontTitle)}" decoding="sync"></div>
      </div>`).join("");

    const backLeavesHtml = sheets.slice(0, 5).map((sh, i) => `
      <div class="fan-leaf-slot" style="--leaf-ang:${anglesBack[i]}deg;--leaf-z:${zOrders[i]};" onclick="window.App.focusFanLeaf(${i})" title="${escapeHtml(pick(sh.label))}">
        <div class="fan-leaf-card"><img src="${escapeHtml(sh.backZh)}" alt="${escapeHtml(sh.backTitle)}" decoding="sync"></div>
      </div>`).join("");

    slot.innerHTML = `
      <div class="radial-fan-stage">
        <div id="radial-fan-rotor" class="radial-fan-rotor ${fanAllFlipped ? "is-flipped" : ""}">
          <div class="fan-side fan-side--front">
            <div class="fan-bamboo-ribs">${ribsHtml}</div>
            ${frontLeavesHtml}
            <div class="fan-pivot-pin"></div>
          </div>
          <div class="fan-side fan-side--back">
            <div class="fan-bamboo-ribs">${ribsHtml}</div>
            ${backLeavesHtml}
            <div class="fan-pivot-pin"></div>
          </div>
        </div>
        <div class="fan-wooden-stand"></div>
      </div>`;

    ctrl.innerHTML = `
      <button id="fan-flip-all-btn" type="button" class="focus-cta" onclick="window.App.flipAllFanLeaves()">
        ${fanAllFlipped ? (zh ? "↻ 整扇翻回正面（英文 5 页）" : "↻ Flip Whole Fan to Front (EN)") : zh ? "↻ 整扇翻至反面（中文 5 页）" : "↻ Flip Whole Fan to Back (ZH)"}
      </button>`;
  }

  function updateWholeFanCopy() {
    const zh = isZh();
    setText(
      "fan-title-text",
      zh
        ? `五叶木骨折扇 · 当前：${fanAllFlipped ? "反面中文（5 页）" : "正面英文（5 页）"} — 点击任意一叶立起高清细读`
        : `5-Leaf Wooden Fan · ${fanAllFlipped ? "Back Chinese (5 Sheets)" : "Front English (5 Sheets)"} — Click any leaf to inspect`
    );
    setText(
      "fan-flip-all-btn",
      fanAllFlipped
        ? (zh ? "↻ 整扇翻回正面（英文 5 页）" : "↻ Flip Whole Fan to Front (EN)")
        : (zh ? "↻ 整扇翻至反面（中文 5 页）" : "↻ Flip Whole Fan to Back (ZH)")
    );
  }

  function flipAllFanLeaves() {
    fanAllFlipped = !fanAllFlipped;
    if (world) world.playChime(fanAllFlipped ? 440 : 329.63, 0.55);
    const rotor = document.getElementById("radial-fan-rotor");
    if (rotor) {
      rotor.classList.toggle("is-flipped", fanAllFlipped);
      updateWholeFanCopy();
    } else {
      renderFanTheater();
    }
  }
  function focusFanLeaf(idx) { fanFocusLeafIdx = idx; fanSingleFlipped = fanAllFlipped; if (world) world.playChime(392.0, 0.45); renderFanTheater(); }
  function exitSingleFanLeaf() { fanFocusLeafIdx = null; renderFanTheater(); }
  function flipSingleFanLeaf() {
    fanSingleFlipped = !fanSingleFlipped;
    if (world) world.playChime(fanSingleFlipped ? 440 : 329.63, 0.5);
    const el = document.getElementById("fan-single-flip");
    const item = cfg().projects && cfg().projects.brochure;
    const cur = item && item.media && item.media.sheets && item.media.sheets[fanFocusLeafIdx];
    const zh = isZh();
    if (el && cur) {
      el.classList.toggle("is-flipped", fanSingleFlipped);
      const titleStr = fanSingleFlipped ? cur.backTitle : cur.frontTitle;
      setText("fan-title-text", `${window.I18N.pick(cur.label)} · ${titleStr} (${fanSingleFlipped ? (zh ? "反面中文" : "Back ZH") : zh ? "正面英文" : "Front EN"})`);
      setText("fan-single-flip-btn", fanSingleFlipped ? (zh ? "↻ 翻回正面（EN）" : "↻ Flip to Front (EN)") : zh ? "↻ 翻至反面（中文）" : "↻ Flip to Back (ZH)");
    } else {
      renderFanTheater();
    }
  }
  function stepFanLeaf(delta) {
    const sheets = (cfg().projects && cfg().projects.brochure && cfg().projects.brochure.media.sheets) || [];
    if (!sheets.length) return;
    fanFocusLeafIdx = ((fanFocusLeafIdx || 0) + delta + sheets.length) % sheets.length;
    renderFanTheater();
  }

  /* ----------------------------------------------------------------------- */
  /* REMAINING 6 BESPOKE ARTIFACT OVERLAYS                                   */
  /* ----------------------------------------------------------------------- */
  function openWorkByKey(key) {
    if (world) world.playChime(392.0, 0.6);
    if (key === "brochure") { openFanTheater(); return; }
    if (key === "intel") openIntel();
    else if (key === "linkedin") openLinkedin();
    else openWork(key);
  }

  function openBackdrop(panelMod, titleText) {
    const backdrop = document.getElementById("sheet-backdrop");
    const panel = document.getElementById("sheet-panel");
    panel.className = `sheet-panel ${panelMod || ""}`;
    setText("sheet-title", titleText);
    backdrop.classList.remove("hidden");
    document.getElementById("sheet-body").scrollTop = 0;
  }

  function closeSheet() {
    activeSheetType = null; activeWorkKey = null;
    const backdrop = document.getElementById("sheet-backdrop");
    if (backdrop) { backdrop.querySelectorAll("video").forEach((v) => v.pause()); backdrop.classList.add("hidden"); }
    if (window.location.hash && window.location.hash.startsWith("#view-")) history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  function openIntel() {
    activeSheetType = "intel";
    openBackdrop("sheet-panel--taiji", isZh() ? "湖心石台 · 两仪镜 — 同行媒体看板" : "Taiji Mirror · Peer Media Monitor");
    renderIntelOverlay();
    history.replaceState(null, "", "#view-intel");
  }

  function renderIntelOverlay() {
    const data = window.INTEL_DATA, t = ui(), body = document.getElementById("sheet-body");
    if (!data || !body) return;
    const isInd = intelTab === "industry", companies = data.companies || [];
    let panelHtml = "";
    if (isInd) {
      const chips = [
        `<button type="button" class="ov-chip ${intelCompany === "all" ? "is-active" : ""}" onclick="window.App.setIntelCompany('all')">${escapeHtml(t.intelAll)} (${data.totalCount})</button>`,
        ...companies.map((c) => `<button type="button" class="ov-chip ${intelCompany === c.key ? "is-active" : ""}" onclick="window.App.setIntelCompany('${escapeHtml(c.key)}')">${escapeHtml(c.name)} (${c.items.length})</button>`)
      ].join("");
      const summaryHtml = intelCompany === "all" && Array.isArray(data.summary) && data.summary.length > 0
        ? `<div class="ov-summary-box"><div style="font-size:14px;font-weight:700;margin-bottom:8px;">${escapeHtml(t.intelHighlights)}</div><ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.75;color:#2c2b28;">${data.summary.map((s) => `<li style="margin:4px 0;">${escapeHtml(s)}</li>`).join("")}</ul></div>`
        : "";
      const list = intelCompany === "all" ? companies : companies.filter((c) => c.key === intelCompany);
      const blocks = list.map((c) => {
        let prevCat = null;
        const itemsHtml = c.items.map((it) => {
          const cat = it.category || "", sep = prevCat !== null && prevCat !== cat; prevCat = cat;
          return `<div class="ov-item ${sep ? "ov-item--sep" : ""}"><div><a href="${escapeHtml(it.url)}" target="_blank" rel="noopener">${escapeHtml(it.title)}</a></div><div style="font-size:12px;color:#71717a;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;">${it.source ? `<span>[${escapeHtml(it.source)}]</span>` : ""}${cat ? `<span>· ${escapeHtml(cat)}</span>` : ""}${it.date ? `<span>· ${escapeHtml(it.date)}</span>` : ""}</div></div>`;
        }).join("");
        return `<div class="ov-company"><div style="font-size:16px;font-weight:700;margin-bottom:10px;">${escapeHtml(c.name)} <span style="font-size:12.5px;font-weight:400;color:#71717a;">(${c.items.length})</span></div>${itemsHtml}</div>`;
      }).join("");
      panelHtml = `<div class="ov-intel-panel"><div style="font-size:13px;color:#52525b;">${escapeHtml(t.intelUpdated)} <strong style="color:#111114;">${escapeHtml(data.updateDate)}</strong> · <strong style="color:#111114;">${data.totalCount}</strong> ${escapeHtml(t.intelRecords)} · <strong style="color:#111114;">${data.activeCompanyCount}</strong> ${escapeHtml(t.intelCompanies)}</div><div class="ov-chip-bar">${chips}</div>${summaryHtml}<div>${blocks}</div></div>`;
    } else {
      const m = data.monthly;
      if (!m) panelHtml = `<div class="ov-intel-panel" style="color:#71717a;">暂无月度复盘</div>`;
      else {
        const secHtml = (m.sections || []).map((sec) => {
          const head = sec.heading ? `<h3 style="font-size:15.5px;font-weight:700;margin:26px 0 12px;padding-bottom:7px;border-bottom:1px solid rgba(17,17,20,0.08);">${escapeHtml(sec.heading)}</h3>` : "";
          if (sec.type === "table") return `${head}<div style="overflow-x:auto;"><table class="ov-table"><thead><tr>${sec.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${sec.rows.map((r) => `<tr>${r.map((cell, idx) => `<td style="${sec.nowrapCols && sec.nowrapCols.includes(idx) ? "white-space:nowrap;color:#52525b;" : ""}">${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
          if (sec.type === "trends") return head + sec.items.map((tr) => `<div style="margin-bottom:14px;"><div style="font-size:14px;font-weight:700;margin-bottom:4px;">${escapeHtml(tr.title)}</div><p style="margin:0;font-size:13.5px;color:#27272a;line-height:1.75;">${escapeHtml(tr.desc)}</p></div>`).join("");
          return head + (sec.items || []).map((p) => `<p style="font-size:13.5px;line-height:1.75;">${escapeHtml(p)}</p>`).join("");
        }).join("");
        panelHtml = `<div class="ov-intel-panel"><div style="font-size:13px;color:#52525b;margin-bottom:18px;">${escapeHtml(t.intelPeriod)} <strong style="color:#111114;">${escapeHtml(m.period)}</strong></div><div class="ov-summary-box"><div style="font-size:14px;font-weight:700;margin-bottom:6px;">${escapeHtml(t.intelMonthlySummary)}</div><p style="margin:0;font-size:13.5px;line-height:1.75;color:#27272a;">${escapeHtml(m.summary)}</p></div>${secHtml}</div>`;
      }
    }
    body.innerHTML = `<div class="ov-intel-header" style="background:#f5f5f4;"><div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px;"><div style="font-family:var(--font-serif-cn);font-size:20px;font-weight:700;">☯ 两仪镜 · 同行媒体看板</div><div class="font-mono" style="font-size:11px;letter-spacing:0.1em;color:#71717a;">PEER MEDIA MONITOR</div></div><div class="ov-intel-tabs"><button type="button" class="ov-intel-tab ${isInd ? "is-active" : ""}" onclick="window.App.setIntelTab('industry')"><div style="font-size:15px;font-weight:600;">左阴 · 行业速递</div><div class="font-mono" style="font-size:10.5px;margin-top:2px;">INDUSTRY PULSE</div></button><button type="button" class="ov-intel-tab ${!isInd ? "is-active" : ""}" onclick="window.App.setIntelTab('monthly')"><div style="font-size:15px;font-weight:600;">右阳 · 月度复盘</div><div class="font-mono" style="font-size:10.5px;margin-top:2px;">MONTHLY DIGEST</div></button></div></div>${panelHtml}`;
  }
  function setIntelTab(tab) { intelTab = tab; renderIntelOverlay(); }
  function setIntelCompany(key) { intelCompany = key; renderIntelOverlay(); }

  function openLinkedin() {
    activeSheetType = "linkedin";
    openBackdrop("sheet-panel--narrow sheet-panel--xuan", isZh() ? "风雨廊桥 · 飞鸿折屏 — 海外领英矩阵" : "Corridor Screen · LinkedIn Matrix");
    renderLinkedinOverlay();
    history.replaceState(null, "", "#view-linkedin");
  }
  function formatLiBody(copy, hashtags) {
    const linked = escapeHtml(copy).replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:#0a66c2;font-weight:600;text-decoration:none;">$1</a>');
    return linked + (hashtags ? `\n\n<span style="color:#0a66c2;font-weight:600;">${escapeHtml(hashtags)}</span>` : "");
  }
  function renderLinkedinOverlay() {
    const data = window.LINKEDIN_DATA, body = document.getElementById("sheet-body");
    if (!data || !body) return;
    const b = data.brand, posts = data.posts || [], zh = isZh();
    body.innerHTML = `<div class="ov-li-wrap">${posts.map((post) => {
      const showTrans = zh && !!liTranslated[post.id] && !!post.zhCopy;
      const activeCopy = showTrans ? post.zhCopy : post.copy;
      const isLong = (activeCopy || "").length > (showTrans ? 110 : 220);
      const exp = !!liExpanded[post.id] || !isLong;
      let mediaHtml = "";
      if (post.type === "video" && post.videoSrc) mediaHtml = `<video src="${escapeHtml(post.videoSrc)}" poster="${escapeHtml(post.posterSrc || "")}" controls playsinline preload="metadata" style="width:100%;display:block;background:#000;"></video>`;
      else if (post.type === "image" && post.imageSrc) mediaHtml = `<img src="${escapeHtml(post.imageSrc)}" alt="${escapeHtml(post.imageAlt || "LinkedIn")}" style="width:100%;height:auto;display:block;border-top:1px solid rgba(0,0,0,0.06);" loading="lazy">`;
      const avatarHtml = b.avatar ? `<img src="${escapeHtml(b.avatar)}" alt="${escapeHtml(b.author)}" style="width:48px;height:48px;border-radius:4px;object-fit:cover;border:1px solid rgba(0,0,0,0.08);flex-shrink:0;">` : "";
      return `<article class="ov-li-card" style="border-radius:8px;border:1px solid rgba(0,0,0,0.08);box-shadow:0 2px 6px rgba(0,0,0,0.04);margin-bottom:12px;">
        <div style="padding:12px 16px 0;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div style="display:flex;gap:10px;align-items:center;">${avatarHtml}<div><a href="${escapeHtml(post.url || "#")}" target="_blank" rel="noopener" style="font-size:14px;font-weight:700;color:rgba(0,0,0,0.9);text-decoration:none;display:block;">${escapeHtml(b.author)}</a><div style="font-size:12px;color:rgba(0,0,0,0.6);margin-top:1px;">${escapeHtml(b.industry)}</div></div></div>
          ${post.url ? `<a href="${escapeHtml(post.url)}" target="_blank" rel="noopener" style="color:rgba(0,0,0,0.45);text-decoration:none;font-size:14px;padding:4px 6px;">↗</a>` : ""}
        </div>
        <div style="padding:10px 16px 12px;font-size:14px;line-height:1.55;color:rgba(0,0,0,0.9);">
          <div id="ov-litext-${post.id}" class="${exp ? "" : "li-clamp-3"}" style="white-space:pre-line;word-break:break-word;">${formatLiBody(activeCopy, post.hashtags)}</div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:6px;flex-wrap:wrap;">
            ${isLong ? `<button type="button" onclick="window.App.toggleLiExpand('${post.id}', this)" style="border:0;background:none;padding:0;color:rgba(0,0,0,0.6);font-size:13px;font-weight:600;cursor:pointer;">${exp ? (zh ? "收起" : "show less") : zh ? "...更多" : "...more"}</button>` : ""}
            ${zh && post.zhCopy ? `<button type="button" onclick="window.App.toggleLiTranslate('${post.id}')" style="border:0;background:none;padding:0;color:#0a66c2;font-size:13px;font-weight:600;cursor:pointer;">${showTrans ? "显示原文" : "显示译文"}</button>` : ""}
          </div>
        </div>${mediaHtml}</article>`;
    }).join("")}</div>`;
  }
  function toggleLiExpand(id, btn) { liExpanded[id] = !liExpanded[id]; const el = document.getElementById(`ov-litext-${id}`); if (el) el.classList.toggle("li-clamp-3", !liExpanded[id]); btn.textContent = liExpanded[id] ? (isZh() ? "收起" : "show less") : isZh() ? "...更多" : "...more"; }
  function toggleLiTranslate(id) { liTranslated[id] = !liTranslated[id]; if (liTranslated[id]) liExpanded[id] = true; const b = document.getElementById("sheet-body"); const pos = b ? b.scrollTop : 0; renderLinkedinOverlay(); if (b) b.scrollTop = pos; }

  function openWork(key) {
    const item = cfg().projects && cfg().projects[key];
    if (!item) return;
    activeSheetType = "work"; activeWorkKey = key; activePosterIdx = null;
    const isDark = key === "codeVideo" || key === "web";
    const mod = item.type === "web" ? "sheet-panel--web sheet-panel--obsidian" : isDark ? "sheet-panel--theater sheet-panel--obsidian" : "sheet-panel--theater sheet-panel--xuan";
    const prefix = key === "poster" ? (isZh() ? "水榭亭 · 丝绸卷轴 — " : "Silk Scrolls · ") : key === "codeVideo" ? (isZh() ? "璇玑浑天仪 · " : "Armillary Sphere · ") : key === "web" ? (isZh() ? "榫卯玉阁 · " : "Jade Pavilion · ") : "";
    openBackdrop(mod, prefix + window.I18N.pick(item.cardTitle));
    renderWorkOverlay();
    history.replaceState(null, "", `#view-${key}`);
  }

  function renderWorkOverlay() {
    const item = cfg().projects && cfg().projects[activeWorkKey], body = document.getElementById("sheet-body");
    if (!item || !body) return;
    const pick = window.I18N.pick, t = ui(), media = item.media || {}, zh = isZh();
    let stageHtml = "";
    if (item.type === "web") {
      const demoBtn = media.demoUrl ? `<a href="${escapeHtml(media.demoUrl)}" target="_blank" rel="noopener" class="mode-pill is-active">${zh ? "全屏体验 Demo ↗" : "Open Full Demo ↗"}</a>` : "";
      stageHtml = `<div class="mode-bar"><div style="display:flex;gap:6px;"><button id="btn-web-desk" type="button" class="mode-pill is-active" onclick="window.App.toggleWebMode('desktop')">DESKTOP</button><button id="btn-web-mob" type="button" class="mode-pill" onclick="window.App.toggleWebMode('mobile')">MOBILE</button></div>${demoBtn}</div><div id="ov-web-desk"><div class="web-demo-browser"><div class="web-demo-chrome"><div class="web-demo-dots"><span></span><span></span><span></span></div><div class="web-demo-url">en.hua-lan.com · Redesign Demo</div><div style="width:36px;"></div></div><iframe class="web-demo-iframe-desk" src="${escapeHtml(media.demoUrl)}" title="HUALAN Desktop Demo"></iframe></div></div><div id="ov-web-mob" class="hidden"><div class="web-demo-phone"><div class="web-demo-phone__notch"></div><iframe class="web-demo-iframe-mob" src="${escapeHtml(media.demoUrl)}" title="HUALAN Mobile Demo"></iframe></div></div>`;
    } else if (item.type === "poster" && Array.isArray(media.posterImages)) {
      if (activePosterIdx !== null && media.posterImages[activePosterIdx]) {
        const pItem = media.posterImages[activePosterIdx];
        stageHtml = `<div class="poster-zoom-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;"><button type="button" class="mode-pill is-active" onclick="window.App.zoomPoster(null)">${zh ? "← 返回三幅卷轴" : "← All Scrolls"}</button><span style="font-family:var(--font-serif-cn);font-size:13px;font-weight:700;color:#27272a;">${escapeHtml(pick(pItem.label))}</span></div><img src="${escapeHtml(pItem.src)}" alt="${escapeHtml(pick(pItem.label))}" onclick="window.App.zoomPoster(null)"></div>`;
      } else {
        stageHtml = `<div class="scroll-gallery-stage">${media.posterImages.map((pItem, i) => `<button type="button" class="silk-scroll-item" onclick="window.App.zoomPoster(${i})"><div class="silk-roller"></div><div class="silk-mount"><img src="${escapeHtml(pItem.src)}" alt="${escapeHtml(pick(pItem.label))}" loading="lazy"></div><div class="silk-roller"></div><span class="silk-caption">${escapeHtml(pick(pItem.label))}</span></button>`).join("")}</div>`;
      }
    } else if (item.type === "video" && media.videoSrc) {
      const posterAttr = media.posterSrc ? `poster="${escapeHtml(media.posterSrc)}"` : "";
      stageHtml = `<video class="real-media-video" src="${escapeHtml(media.videoSrc)}" ${posterAttr} controls playsinline autoplay preload="metadata"></video>`;
    }
    body.innerHTML = `<div class="theater-stage">${stageHtml}</div><div class="theater-meta"><div><div class="t-meta-label">${escapeHtml(t.lbDeliverable)}</div><div class="t-meta-val">${escapeHtml(pick(item.deliverable))}</div></div><div><div class="t-meta-label">${escapeHtml(t.lbTools)}</div><div class="t-meta-val">${escapeHtml(pick(item.tools))}</div></div><div><div class="t-meta-label">${escapeHtml(t.lbNote)}</div><div class="t-meta-val t-meta-val--muted">${escapeHtml(pick(item.note))}</div></div></div>`;
    if (item.type === "video" && media.videoSrc) { const v = body.querySelector("video"); if (v) v.play().catch(() => {}); }
  }

  function toggleWebMode(mode) {
    const desk = mode === "desktop";
    document.getElementById("ov-web-desk").classList.toggle("hidden", !desk);
    document.getElementById("ov-web-mob").classList.toggle("hidden", desk);
    document.getElementById("btn-web-desk").classList.toggle("is-active", desk);
    document.getElementById("btn-web-mob").classList.toggle("is-active", !desk);
  }
  function zoomPoster(idx) { activePosterIdx = idx; renderWorkOverlay(); }

  /* ----------------------------------------------------------------------- */
  /* GLOBAL REFRESH & BOOTSTRAP                                              */
  /* ----------------------------------------------------------------------- */
  function renderAllText() {
    const pick = window.I18N.pick, t = ui(), p = cfg().profile || {}, zh = isZh();
    document.title = t.pageTitle || "沈文松 Cold — Portfolio";
    setText("hud-brand-name", pick(p.brand));
    setText("hud-brand-sub", zh ? "云海烟雨 · 江南长卷" : "CLOUD-SEA · JIANGNAN SCROLL");
    setText("hud-audio-label", zh ? "音" : "Sound");
    setText("hud-resume-btn", zh ? "履历手卷" : "Resume");
    setText("sheet-hint", t.sheetHint);
    setText("ent-title", zh ? "复行数十步 · 豁然开朗" : "BEYOND THE WATERFALL");
    setText("ent-sub", zh ? "穿过飞瀑水帘 — 步入云海烟雨江南水乡" : "Emerging into the celadon cloud-sea Jiangnan valley");

    updateOverviewBtn();
    updateCruiseBtn();
    renderHandscrollResume();
    renderSpatialNavigation();
    renderFocusCard();
    if (fanOpen) renderFanTheater();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAllText();

    let lastPtrX = -999, lastPtrY = -999;
    const canvas = document.getElementById("ink-canvas");
    if (canvas && window.THREE && window.InkWorld) {
      world = new window.InkWorld(canvas, {
        onWaypointChange: (wpId) => {
          currentWaypoint = wpId;
          renderSpatialNavigation();
          renderFocusCard();
        },
        onCruiseChange: (active) => {
          cruiseActive = !!active;
          updateCruiseBtn();
          renderFocusCard();
        },
        onPointerMove: (x, y, hk, aw) => { lastPtrX = x; lastPtrY = y; updateCursorTip(x, y, hk, aw); },
        onHoverChange: (hk, aw) => { updateCursorTip(lastPtrX, lastPtrY, hk, aw); },
        onArtifactClick: (key, alreadyFocused) => {
          if (!scrollEntered || fanOpen || activeSheetType) return;
          if (alreadyFocused) openWorkByKey(key);
          else flyToArtifact(key);
        }
      });
    }

    document.getElementById("fan-backdrop").addEventListener("click", (e) => {
      if (e.target.closest(".fan-single-flip, .fan-leaf-slot, .fan-controls-bar, .fan-topbar, button, a")) return;
      if (fanFocusLeafIdx !== null) exitSingleFanLeaf();
      else closeFanTheater();
    });
    document.getElementById("sheet-backdrop").addEventListener("click", (e) => { if (e.target.id === "sheet-backdrop") closeSheet(); });

    window.I18N.onLangChange(() => {
      renderAllText();
      if (activeSheetType === "intel") renderIntelOverlay();
      else if (activeSheetType === "linkedin") renderLinkedinOverlay();
      else if (activeSheetType === "work" && activeWorkKey) renderWorkOverlay();
    });

    const h = window.location.hash;
    if (h && h.startsWith("#view-")) {
      unrollIntoWorld();
      const k = h.replace("#view-", "");
      setTimeout(() => {
        if (k === "brochure") { flyToArtifact("brochure"); openFanTheater(); }
        else if (k === "intel") { flyToArtifact("intel"); openIntel(); }
        else if (k === "linkedin") { flyToArtifact("linkedin"); openLinkedin(); }
        else if (cfg().projects && cfg().projects[k]) { flyToArtifact(k); openWork(k); }
      }, 300);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (fanOpen && fanFocusLeafIdx !== null) exitSingleFanLeaf();
      else if (fanOpen) closeFanTheater();
      else if (activeSheetType) closeSheet();
    }
    if (fanOpen) {
      if (fanFocusLeafIdx !== null) {
        if (e.key === "ArrowRight") stepFanLeaf(1);
        if (e.key === "ArrowLeft") stepFanLeaf(-1);
        if (e.key === " " || e.code === "Space") { e.preventDefault(); flipSingleFanLeaf(); }
      } else if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        flipAllFanLeaves();
      }
    }
  });

  window.App = {
    copyEmail, selectExp, unrollIntoWorld, reopenHandscroll,
    flyToArtifact, returnToVista, flipBridgeFan,
    toggleCruise, toggleOverview, toggleAudio, openWorkByKey,
    openFanTheater, closeFanTheater, flipAllFanLeaves, focusFanLeaf, exitSingleFanLeaf, flipSingleFanLeaf, stepFanLeaf,
    openIntel, setIntelTab, setIntelCompany,
    openLinkedin, toggleLiExpand, toggleLiTranslate,
    openWork, toggleWebMode, zoomPoster, closeSheet
  };
})();
