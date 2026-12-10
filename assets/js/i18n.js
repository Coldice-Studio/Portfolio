/**
 * Lightweight Bilingual State Manager (ZH / EN)
 * Persists user preference in localStorage and supports ?lang=zh|en query param.
 */
(function () {
  const STORAGE_KEY = "portfolio_lang";

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "zh" || q === "en") {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {}
    return (window.SITE_CONFIG && window.SITE_CONFIG.defaultLang) || "zh";
  }

  let currentLang = detectInitialLang();
  const listeners = [];

  function setLang(lang) {
    if (lang !== "zh" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    syncSwitchButtons();
    listeners.forEach((fn) => {
      try {
        fn(lang);
      } catch (err) {
        console.error(err);
      }
    });
  }

  function syncSwitchButtons() {
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function pick(obj, fallback) {
    if (obj == null) return fallback || "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.zh || obj.en || fallback || "";
  }

  function onLangChange(fn) {
    listeners.push(fn);
  }

  function getLang() {
    return currentLang;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-set-lang")));
    });
    syncSwitchButtons();
  });

  window.I18N = {
    getLang,
    setLang,
    pick,
    onLangChange
  };
})();
