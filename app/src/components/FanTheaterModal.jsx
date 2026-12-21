import React, { useEffect, useState } from "react";
import { getSiteConfig, pickText, resolveHdMedia } from "../data/portfolioData";

const ANGLES_FRONT = [-46, -23, 0, 23, 46];
const ANGLES_BACK = [46, 23, 0, -23, -46];
const Z_ORDERS = [4, 6, 8, 6, 4];

const RIBS = Array.from({ length: 15 }, (_, r) => ({
  angle: (-64 + (r / 14) * 128).toFixed(1),
  isGuard: r === 0 || r === 14
}));

function cleanLeafTitle(raw) {
  return String(raw || "")
    .replace(/^\s*\d+\s+/, "")
    .replace(/\s*[（(]\s*(?:Front\s*EN|Back\s*ZH|Front\s*ZH|Back\s*EN|正面英文|反面中文|背面中文|正面中文|反面英文|EN|ZH)\s*[)）]\s*$/gi, "")
    .trim();
}

export default function FanTheaterModal({ open, lang, onClose, onPlayChime }) {
  const [allFlipped, setAllFlipped] = useState(false);
  const [focusLeafIdx, setFocusLeafIdx] = useState(null);
  const [singleFlipped, setSingleFlipped] = useState(false);

  const zh = lang === "zh";
  const cfg = getSiteConfig();
  const sheets = (cfg.projects && cfg.projects.brochure && cfg.projects.brochure.media && cfg.projects.brochure.media.sheets) || [];

  useEffect(() => {
    if (open) {
      setAllFlipped(false);
      setFocusLeafIdx(null);
      setSingleFlipped(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (focusLeafIdx !== null) setFocusLeafIdx(null);
        else onClose();
      } else if (e.key === " ") {
        e.preventDefault();
        if (focusLeafIdx !== null) {
          setSingleFlipped((prev) => {
            onPlayChime(!prev ? 440 : 329.63, 0.5);
            return !prev;
          });
        } else {
          setAllFlipped((prev) => {
            onPlayChime(!prev ? 440 : 329.63, 0.55);
            return !prev;
          });
        }
      } else if (focusLeafIdx !== null && e.key === "ArrowLeft") {
        setFocusLeafIdx((i) => ((i || 0) - 1 + sheets.length) % sheets.length);
      } else if (focusLeafIdx !== null && e.key === "ArrowRight") {
        setFocusLeafIdx((i) => ((i || 0) + 1) % sheets.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, focusLeafIdx, sheets.length, onClose, onPlayChime]);

  if (!open || !sheets.length) return null;

  const curLeaf = focusLeafIdx !== null ? sheets[focusLeafIdx] : null;

  const getLeafDisplayTitle = (sh) => {
    if (!sh) return "";
    const primary = zh ? sh.backTitle : sh.frontTitle;
    return cleanLeafTitle(primary || pickText(sh.label, lang));
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      if (focusLeafIdx !== null) setFocusLeafIdx(null);
      else onClose();
    }
  };

  const handleFlipAll = () => {
    const next = !allFlipped;
    setAllFlipped(next);
    onPlayChime(next ? 440 : 329.63, 0.55);
  };

  const handleFocusLeaf = (idx) => {
    setFocusLeafIdx(idx);
    setSingleFlipped(allFlipped);
    onPlayChime(392.0, 0.45);
  };

  const handleFlipSingle = () => {
    const next = !singleFlipped;
    setSingleFlipped(next);
    onPlayChime(next ? 440 : 329.63, 0.5);
  };

  const handleStepLeaf = (delta) => {
    setFocusLeafIdx((i) => ((i || 0) + delta + sheets.length) % sheets.length);
  };

  const titleText = curLeaf
    ? getLeafDisplayTitle(curLeaf)
    : zh
      ? `五叶木骨折扇 · ${allFlipped ? "反面" : "正面"}`
      : `5-Leaf Wooden Fan · ${allFlipped ? "Back" : "Front"}`;

  const hintText = curLeaf
    ? zh
      ? "点击空白处返回五叶折扇"
      : "Click outside to return"
    : zh
      ? "点击空白处返回白石桥"
      : "Click outside to return";

  return (
    <div
      className="fan-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={zh ? "五叶双面产品宣传折扇" : "5-Leaf Bilingual Folding Fan"}
      onClick={handleBackdropClick}
    >
      <div className="fan-stage-wrap">
        <div className="fan-topbar">
          <div className="fan-header-title">
            {zh && <span className="ink-seal-mark" aria-hidden="true">扇</span>}
            <span>{titleText}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 12, color: "#3f3f46", fontWeight: 600 }}>{hintText}</span>
            <button type="button" className="sheet-close" onClick={onClose} aria-label={zh ? "关闭" : "Close"}>
              ✕
            </button>
          </div>
        </div>

        <div style={{ width: "100%", display: "flex", justifyContent: "center", pointerEvents: "none" }}>
          {curLeaf ? (
            <div className="fan-single-stage">
              <div className="fan-single-scene">
                <div
                  className={`fan-single-flip ${singleFlipped ? "is-flipped" : ""}`}
                  onClick={handleFlipSingle}
                >
                  <div className="fan-single-face fan-single-face--front">
                    <img
                      src={resolveHdMedia(curLeaf.frontEn)}
                      alt={getLeafDisplayTitle(curLeaf)}
                      decoding="async"
                    />
                  </div>
                  <div className="fan-single-face fan-single-face--back">
                    <img
                      src={resolveHdMedia(curLeaf.backZh)}
                      alt={getLeafDisplayTitle(curLeaf)}
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="radial-fan-stage">
              <div className={`radial-fan-rotor ${allFlipped ? "is-flipped" : ""}`}>
                <div className="fan-side fan-side--front">
                  <div className="fan-bamboo-ribs">
                    {RIBS.map((rib, rIdx) => (
                      <div
                        key={rIdx}
                        className={`fan-rib ${rib.isGuard ? "fan-rib--guard" : ""}`}
                        style={{ transform: `rotate(${rib.angle}deg)` }}
                      />
                    ))}
                  </div>
                  {sheets.slice(0, 5).map((sh, i) => (
                    <div
                      key={`front-${i}`}
                      className="fan-leaf-slot"
                      style={{ "--leaf-ang": `${ANGLES_FRONT[i]}deg`, "--leaf-z": Z_ORDERS[i] }}
                      onClick={() => handleFocusLeaf(i)}
                      title={getLeafDisplayTitle(sh)}
                    >
                      <div className="fan-leaf-card">
                        <img
                          src={resolveHdMedia(sh.frontEn)}
                          alt={getLeafDisplayTitle(sh)}
                          decoding="async"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="fan-pivot-pin" />
                </div>

                <div className="fan-side fan-side--back">
                  <div className="fan-bamboo-ribs">
                    {RIBS.map((rib, rIdx) => (
                      <div
                        key={rIdx}
                        className={`fan-rib ${rib.isGuard ? "fan-rib--guard" : ""}`}
                        style={{ transform: `rotate(${rib.angle}deg)` }}
                      />
                    ))}
                  </div>
                  {sheets.slice(0, 5).map((sh, i) => (
                    <div
                      key={`back-${i}`}
                      className="fan-leaf-slot"
                      style={{ "--leaf-ang": `${ANGLES_BACK[i]}deg`, "--leaf-z": Z_ORDERS[i] }}
                      onClick={() => handleFocusLeaf(i)}
                      title={getLeafDisplayTitle(sh)}
                    >
                      <div className="fan-leaf-card">
                        <img
                          src={resolveHdMedia(sh.backZh)}
                          alt={getLeafDisplayTitle(sh)}
                          decoding="async"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="fan-pivot-pin" />
                </div>
              </div>
              <div className="fan-wooden-stand" />
            </div>
          )}
        </div>

        <div className="fan-controls-bar">
          {curLeaf ? (
            <>
              <button type="button" className="focus-sec-btn" onClick={() => handleStepLeaf(-1)}>
                {zh ? "‹ 上一叶" : "‹ Prev Leaf"}
              </button>
              <button type="button" className="focus-cta" onClick={handleFlipSingle}>
                {singleFlipped
                  ? zh
                    ? "↻ 翻回正面"
                    : "↻ Flip to Front"
                  : zh
                    ? "↻ 翻至反面"
                    : "↻ Flip to Back"}
              </button>
              <button type="button" className="focus-sec-btn" onClick={() => setFocusLeafIdx(null)}>
                {zh ? "收归五叶大扇" : "Back to 5-Leaf Fan"}
              </button>
              <button type="button" className="focus-sec-btn" onClick={() => handleStepLeaf(1)}>
                {zh ? "下一叶 ›" : "Next Leaf ›"}
              </button>
            </>
          ) : (
            <button type="button" className="focus-cta" onClick={handleFlipAll}>
              {allFlipped
                ? zh
                  ? "↻ 整扇翻回正面"
                  : "↻ Flip Whole Fan to Front"
                : zh
                  ? "↻ 整扇翻至反面"
                  : "↻ Flip Whole Fan to Back"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
