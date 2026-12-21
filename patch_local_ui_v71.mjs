import fs from "fs";
import path from "path";

const root = process.cwd();
const log = (msg) => console.log("[v71-patch]", msg);

function patchFile(relPath, fn) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) {
    log(`skip (not found): ${relPath}`);
    return;
  }
  const before = fs.readFileSync(full, "utf8");
  const after = fn(before);
  if (after !== before) {
    fs.writeFileSync(full, after, "utf8");
    log(`updated: ${relPath}`);
  } else {
    log(`already clean: ${relPath}`);
  }
}

// 1. Clean FanTheaterModal.jsx: pure ZH / pure EN, no "(Front EN)" / "(Back ZH)" / "(正面英文)" / "(背面中文)" / number prefixes
patchFile("app/src/components/FanTheaterModal.jsx", (src) => {
  let s = src;

  // Strip verbose "(5 Sheets) — Click any leaf to inspect" / "— 点击任意扇叶..."
  s = s.replace(/5-Leaf Wooden Fan\s*·\s*Front English\s*\(5 Sheets\)\s*[—-]\s*Click any leaf to inspect/gi, "5-Leaf Wooden Fan · Front");
  s = s.replace(/5-Leaf Wooden Fan\s*·\s*Back Chinese\s*\(5 Sheets\)\s*[—-]\s*Click any leaf to inspect/gi, "5-Leaf Wooden Fan · Back");
  s = s.replace(/五叶木折扇\s*·\s*正面英文[^"'`]*?/g, "五叶木折扇 · 正面");
  s = s.replace(/五叶木折扇\s*·\s*反面中文[^"'`]*?/g, "五叶木折扇 · 反面");
  s = s.replace(/五叶木折扇\s*·\s*背面中文[^"'`]*?/g, "五叶木折扇 · 反面");

  // Strip "(Front EN)", "(Back ZH)", "(正面英文)", "(背面中文)", "(反面中文)", "(EN)", "(ZH)"
  s = s.replace(/\s*[（(]\s*(?:Front\s*EN|Back\s*ZH|Front\s*ZH|Back\s*EN|正面英文|反面中文|背面中文|正面中文|反面英文|EN|ZH)\s*[)）]/gi, "");

  // Strip standalone "Flip Whole Fan to Back (ZH)" / "Flip Whole Fan to Front (EN)"
  s = s.replace(/Flip Whole Fan to Back\s*\(ZH\)/gi, "Flip Whole Fan to Back");
  s = s.replace(/Flip Whole Fan to Front\s*\(EN\)/gi, "Flip Whole Fan to Front");
  s = s.replace(/整扇翻至反面\s*[（(]中文[)）]/g, "整扇翻至反面");
  s = s.replace(/整扇翻回正面\s*[（(]英文[)）]/g, "整扇翻回正面");

  // Strip single-leaf number prefix expressions like `${sheet.num} ` or `${String(idx + 1).padStart(2, "0")} ` inside header title
  s = s.replace(/\$\{(?:activeSheet|sheet|cur|leaf)\.num\}\s*/g, "");
  s = s.replace(/\$\{String\([^)]+\)\.padStart\(2,\s*["']0["']\)\}\s*/g, "");

  // Clean bilingual concatenation like `${titleZh} · ${titleEn}` or `${shortEn} · ${fullEn}` in single-leaf title
  s = s.replace(/\$\{([^}]+)\.titleZh\}\s*·\s*\$\{\1\.titleEn\}/g, "${zh ? $1.titleZh : $1.titleEn}");
  s = s.replace(/\$\{([^}]+)\.titleEn\}\s*·\s*\$\{\1\.titleZh\}/g, "${zh ? $1.titleZh : $1.titleEn}");
  s = s.replace(/\$\{([^}]+)\.labelZh\}\s*·\s*\$\{\1\.labelEn\}/g, "${zh ? $1.labelZh : $1.labelEn}");
  s = s.replace(/\$\{([^}]+)\.labelEn\}\s*·\s*\$\{\1\.labelZh\}/g, "${zh ? $1.labelZh : $1.labelEn}");

  return s;
});

// 2. Clean 5 fan sheet titles in site-config.js (and any data/*.js file)
const dataDir = path.join(root, "app/src/data");
if (fs.existsSync(dataDir)) {
  for (const file of fs.readdirSync(dataDir)) {
    if (!file.endsWith(".js") && !file.endsWith(".ts")) continue;
    patchFile(path.join("app/src/data", file), (src) => {
      let s = src;
      const replacements = [
        // EN: "Cartridge · Cartridge Components" -> "Cartridge Components", etc.
        [/Cartridge\s*·\s*Cartridge Components/gi, "Cartridge Components"],
        [/PFS\s*·\s*Pre-Fillable Syringe Components/gi, "Pre-Fillable Syringe Components"],
        [/PFS Components\s*·\s*预灌封注射器组件/gi, "Pre-Fillable Syringe Components"],
        [/COP\s*·\s*Pre-Filled Syringe System\s*\(COP\)/gi, "Pre-Filled Syringe System (COP)"],
        [/Blood Tube\s*·\s*Stopper for Blood Collection Tube/gi, "Stopper for Blood Collection Tube"],
        [/COP Vial\s*·\s*COP Vial/gi, "COP Vial"],
        // ZH: strip leading "01 ".."05 " and trailing " · English..."
        [/0?1\s+卡式瓶组件(?:\s*·\s*[^"'`]+)?/g, "卡式瓶组件"],
        [/0?2\s+预灌封注射器组件(?:\s*·\s*[^"'`]+)?/g, "预灌封注射器组件"],
        [/0?3\s+COP\s*预灌封系统(?:\s*·\s*[^"'`]+)?/g, "COP 预灌封系统"],
        [/0?4\s+采血管胶塞(?:\s*·\s*[^"'`]+)?/g, "采血管胶塞"],
        [/0?5\s+COP\s*瓶(?:\s*·\s*[^"'`]+)?/g, "COP 瓶"],
        [/卡式瓶组件\s*·\s*Cartridge[^"'`]*/gi, "卡式瓶组件"],
        [/预灌封注射器组件\s*·\s*Pre-Fillable[^"'`]*/gi, "预灌封注射器组件"],
        [/COP\s*预灌封系统\s*·\s*Pre-Filled[^"'`]*/gi, "COP 预灌封系统"],
        [/采血管胶塞\s*·\s*Stopper[^"'`]*/gi, "采血管胶塞"],
        [/COP\s*瓶\s*·\s*COP\s*Vial/gi, "COP 瓶"],
        // Strip stray (Front EN) / (Back ZH) / (正面英文) / (背面中文)
        [/\s*[（(]\s*(?:Front\s*EN|Back\s*ZH|正面英文|背面中文|反面中文)\s*[)）]/gi, ""],
      ];
      for (const [re, rep] of replacements) s = s.replace(re, rep);
      return s;
    });
  }
}

// 3. Remove "en.hua-lan.com · " from WorkSheetModal.jsx demo address bar
patchFile("app/src/components/WorkSheetModal.jsx", (src) => {
  return src
    .replace(/en\.hua-lan\.com\s*·\s*/gi, "")
    .replace(/https?:\/\/en\.hua-lan\.com\s*·?\s*/gi, "");
});

// 4. Fix broken top-left HUALAN logo in hualan-demo.html (root & app/public)
const svgLogo = `<span class="hl-logo-svg" style="display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:18px;letter-spacing:0.06em;color:#004B97;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#004B97"/><path d="M6.5 6.5v11M17.5 6.5v11M6.5 12h11" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>HUALAN</span>`;

for (const demoPath of ["hualan-demo.html", "app/public/hualan-demo.html"]) {
  patchFile(demoPath, (src) => {
    return src.replace(/<img\b[^>]*alt=["']HUALAN["'][^>]*>/i, svgLogo);
  });
}

log("Done! Please review git diff if needed, then build & push.");
