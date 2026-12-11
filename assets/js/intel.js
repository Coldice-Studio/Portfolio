/**
 * Industry Intelligence Page Controller (intel.html)
 * Renders data/intel-data.js cleanly with tab switching and company filtering.
 */
(function () {
  let activeCompany = "all";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function uiText() {
    const isEn = window.I18N && window.I18N.getLang() === "en";
    return isEn
      ? {
          back: "← Back",
          note: "Click outside to return",
          allCompanies: "All",
          updateDate: "Updated",
          totalRecords: "items",
          activeCompanies: "companies active",
          highlights: "本期核心速览 / Key Highlights",
          period: "Period",
          monthlySummary: "月度概要 / Monthly Summary",
          empty: "No items match the current filter."
        }
      : {
          back: "← 返回",
          note: "点击空白处返回",
          allCompanies: "全部企业",
          updateDate: "更新日期",
          totalRecords: "条记录",
          activeCompanies: "家企业有更新",
          highlights: "本期核心速览",
          period: "统计周期",
          monthlySummary: "月度概要",
          empty: "暂无符合筛选条件的记录。"
        };
  }

  function switchTab(name) {
    const isInd = name === "industry";
    document.getElementById("panel-industry").classList.toggle("hidden", !isInd);
    document.getElementById("panel-monthly").classList.toggle("hidden", isInd);

    const ti = document.getElementById("tab-industry");
    const tm = document.getElementById("tab-monthly");
    ti.classList.toggle("is-active", isInd);
    ti.setAttribute("aria-selected", String(isInd));
    tm.classList.toggle("is-active", !isInd);
    tm.setAttribute("aria-selected", String(!isInd));
  }

  function setCompanyFilter(key) {
    activeCompany = key;
    renderIndustryPanel();
  }

  function renderIndustryPanel() {
    const data = window.INTEL_DATA;
    const t = uiText();
    if (!data) return;

    const metaEl = document.getElementById("intel-meta-bar");
    metaEl.innerHTML = `${escapeHtml(t.updateDate)} <strong>${escapeHtml(
      data.updateDate
    )}</strong> · 共 <strong>${data.totalCount}</strong> ${escapeHtml(
      t.totalRecords
    )} · <strong>${data.activeCompanyCount}</strong> ${escapeHtml(t.activeCompanies)}`;

    // Company filter bar
    const companies = data.companies || [];
    const filterEl = document.getElementById("intel-filter-bar");
    if (companies.length > 1) {
      const chips = [
        `<button type="button" class="intel-chip ${
          activeCompany === "all" ? "is-active" : ""
        }" onclick="window.IntelApp.setCompanyFilter('all')">${escapeHtml(
          t.allCompanies
        )} (${data.totalCount})</button>`
      ];
      companies.forEach((c) => {
        chips.push(
          `<button type="button" class="intel-chip ${
            activeCompany === c.key ? "is-active" : ""
          }" onclick="window.IntelApp.setCompanyFilter('${escapeHtml(c.key)}')">${escapeHtml(
            c.name
          )} (${c.items.length})</button>`
        );
      });
      filterEl.innerHTML = chips.join("");
      filterEl.classList.remove("hidden");
    } else {
      filterEl.classList.add("hidden");
    }

    // Core summary box
    const summaryWrap = document.getElementById("intel-summary-wrap");
    if (Array.isArray(data.summary) && data.summary.length > 0 && activeCompany === "all") {
      summaryWrap.innerHTML = `
        <div class="intel-summary-box">
          <div class="intel-summary-title">${escapeHtml(t.highlights)}</div>
          <ul>${data.summary.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
        </div>
      `;
    } else {
      summaryWrap.innerHTML = "";
    }

    // Company blocks
    const filtered =
      activeCompany === "all"
        ? companies
        : companies.filter((c) => c.key === activeCompany);

    const companiesWrap = document.getElementById("intel-companies-wrap");
    if (filtered.length === 0) {
      companiesWrap.innerHTML = `<div class="intel-empty">${escapeHtml(t.empty)}</div>`;
      return;
    }

    companiesWrap.innerHTML = filtered
      .map((comp) => {
        let prevCat = null;
        const rows = (comp.items || [])
          .map((item) => {
            const curCat = item.category || "";
            const isGroupStart = prevCat !== null && curCat !== prevCat;
            prevCat = curCat;

            const titleHtml = item.url
              ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(
                  item.title
                )}</a>`
              : escapeHtml(item.title);

            const metaBits = [];
            if (item.source) metaBits.push(`<span>[${escapeHtml(item.source)}]</span>`);
            if (item.category) {
              metaBits.push(
                `<span class="intel-item__sep">·</span><span class="intel-item__cat">${escapeHtml(
                  item.category
                )}</span>`
              );
            }
            if (item.date) {
              metaBits.push(
                `<span class="intel-item__sep">·</span><span>${escapeHtml(item.date)}</span>`
              );
            }

            return `
              <div class="intel-item ${isGroupStart ? "intel-item--group-start" : ""}">
                <div class="intel-item__title">${titleHtml}</div>
                <div class="intel-item__meta">${metaBits.join("")}</div>
              </div>
            `;
          })
          .join("");

        return `
          <section class="company-block">
            <div class="company-name">
              <span>${escapeHtml(comp.name)}</span>
              <span class="company-count">(${comp.items.length})</span>
            </div>
            ${rows}
          </section>
        `;
      })
      .join("");
  }

  function renderMonthlyPanel() {
    const data = window.INTEL_DATA;
    const t = uiText();
    const monthly = data && data.monthly;

    const metaEl = document.getElementById("monthly-meta-bar");
    const contentEl = document.getElementById("monthly-content-wrap");

    if (!monthly) {
      metaEl.innerHTML = `${escapeHtml(t.period)} <strong>—</strong>`;
      contentEl.innerHTML = `<div class="intel-empty">尚未生成月度复盘</div>`;
      return;
    }

    metaEl.innerHTML = `${escapeHtml(t.period)} <strong>${escapeHtml(
      monthly.period || "—"
    )}</strong>`;

    const parts = [];
    if (monthly.summary) {
      parts.push(`
        <div class="intel-summary-box intel-summary-box--monthly">
          <div class="intel-summary-title">${escapeHtml(t.monthlySummary)}</div>
          <p>${escapeHtml(monthly.summary)}</p>
        </div>
      `);
    }

    (monthly.sections || []).forEach((sec) => {
      if (sec.heading) {
        parts.push(`<h3 class="monthly-h3">${escapeHtml(sec.heading)}</h3>`);
      }

      if (sec.type === "table" && Array.isArray(sec.headers) && Array.isArray(sec.rows)) {
        const ths = sec.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
        const trs = sec.rows
          .map((row) => {
            const tds = row
              .map((cell, idx) => {
                const isNowrap =
                  (sec.nowrapCols && sec.nowrapCols.includes(idx)) || false;
                return `<td class="${isNowrap ? "nowrap" : ""}">${escapeHtml(cell)}</td>`;
              })
              .join("");
            return `<tr>${tds}</tr>`;
          })
          .join("");
        parts.push(`
          <div class="monthly-table-wrap">
            <table class="monthly-table">
              <thead><tr>${ths}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>
        `);
      } else if (sec.type === "trends" && Array.isArray(sec.items)) {
        sec.items.forEach((tr) => {
          parts.push(`
            <div class="trend-block">
              ${tr.title ? `<div class="trend-block__title">${escapeHtml(tr.title)}</div>` : ""}
              <p class="trend-block__desc">${escapeHtml(tr.desc)}</p>
            </div>
          `);
        });
      } else if (sec.type === "paragraphs" && Array.isArray(sec.items)) {
        sec.items.forEach((p) => {
          parts.push(`<p class="trend-block__desc" style="margin-bottom:12px;">${escapeHtml(p)}</p>`);
        });
      }
    });

    contentEl.innerHTML = parts.join("");
  }

  function renderChrome() {
    const t = uiText();
    const back = document.getElementById("intel-back-link");
    const note = document.getElementById("intel-topbar-note");
    if (back) back.textContent = t.back;
    if (note) note.textContent = t.note;
  }

  function renderAll() {
    renderChrome();
    renderIndustryPanel();
    renderMonthlyPanel();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    if (window.I18N) {
      window.I18N.onLangChange(renderAll);
    }
    if (window.location.hash === "#monthly") {
      switchTab("monthly");
    }
    document.body.addEventListener("click", (e) => {
      if (!e.target.closest(".intel-sheet") && !e.target.closest(".intel-topbar")) {
        window.location.href = "./index.html";
      }
    });
  });

  window.IntelApp = {
    switchTab,
    setCompanyFilter
  };
})();
