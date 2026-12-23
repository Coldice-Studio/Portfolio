// Zero-dependency desktop pointer micro-interactions:
// 1. Cursor-origin ink wash bloom (--ink-x / --ink-y) on buttons & pills
// 2. Subtle damped magnetic pull (--mx / --my) on primary CTAs (.hs-open-btn, .focus-cta)
export function initInkButtonMotion() {
  if (typeof window === "undefined") return () => {};
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return () => {};

  const WASH_SEL = ".hs-open-btn, .focus-cta, .ink-pill, .focus-sec-btn";
  const MAG_SEL = ".hs-open-btn, .focus-cta";
  let activeMagEl = null;

  const resetMag = (el) => {
    if (!el) return;
    el.style.setProperty("--mx", "0px");
    el.style.setProperty("--my", "0px");
    el.classList.remove("is-mag-active");
  };

  const onPointerMove = (e) => {
    const target = e.target && e.target.closest ? e.target.closest(WASH_SEL) : null;
    if (activeMagEl && activeMagEl !== target) {
      resetMag(activeMagEl);
      activeMagEl = null;
    }
    if (!target) return;

    const rect = target.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    target.style.setProperty("--ink-x", `${(rx * 100).toFixed(1)}%`);
    target.style.setProperty("--ink-y", `${(ry * 100).toFixed(1)}%`);

    if (target.matches(MAG_SEL)) {
      const dx = (rx - 0.5) * 7.0; // max +-3.5px
      const dy = (ry - 0.5) * 5.0; // max +-2.5px
      target.style.setProperty("--mx", `${dx.toFixed(2)}px`);
      target.style.setProperty("--my", `${dy.toFixed(2)}px`);
      target.classList.add("is-mag-active");
      activeMagEl = target;
    }
  };

  const onPointerOut = (e) => {
    if (!activeMagEl) return;
    if (!e.relatedTarget || !activeMagEl.contains(e.relatedTarget)) {
      resetMag(activeMagEl);
      activeMagEl = null;
    }
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerout", onPointerOut, { passive: true });
  window.addEventListener("blur", () => {
    resetMag(activeMagEl);
    activeMagEl = null;
  });

  return () => {
    resetMag(activeMagEl);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerout", onPointerOut);
  };
}
