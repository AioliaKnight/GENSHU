#!/usr/bin/env node
/**
 * 設計紀律守衛（CIS 現行版・系統收斂＋版面紀律）：
 *
 * 1. 四項計數 ratchet（只進不退）：
 *    - hardcodedHex：硬編碼六碼色票上限
 *    - subFloorType：低於 11.5px 微字級上限（ZiWeiGrid.tsx 宮格豁免）
 *    - largeRadius：大圓角上限
 *    - boldWeight：粗體總量上限（BRAND_CIS §4.2 粗體是層級，不是裝飾）
 * 2. 零容忍硬守衛：
 *    - 舊金色票零容忍（改用 --gold-on-light / --gold-on-dark）
 *    - 脫離宋窯礦物色系之霓虹 Tailwind 色票零容忍（pink/fuchsia/lime/cyan/purple）
 *    - 立繪與塔羅牌原生比例守衛（禁 aspect-[2/3]、禁 .genshu-hero 橫裁或窄柱縮圖）
 *    - 全站頂部導覽列 max-w-6xl 寬度一致守衛
 *    - 公開閱讀頁過度留白（pb-24 / py-16+ / space-y-12+）與無樣式裸文牆守衛
 *
 * 執行：npm run design:audit（已併入 npm run verify）
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");

// 2026-12-28 P1 首屏三頁收斂後實測上限（ratchet 只進不退；hex 2225→2218、bold 4421→4402）
const CEILINGS = {
  hardcodedHex: 2218,
  subFloorType: 0,
  largeRadius: 1869,
  boldWeight: 4402,
};

const BANNED_GOLDS = ["#c9a66b", "#c8b08a", "#c4aa80", "#d8c29d", "#d1b582"];
const NEON_DRIFT_RE = /\b(?:bg|text|border)-(?:pink|fuchsia|lime|cyan|purple)-[0-9]{2,3}\b/g;
const EXCESS_WHITESPACE_RE = /\b(?:pb-24|py-16|py-20|py-24|space-y-12|space-y-14|space-y-16)\b/g;

const PUBLIC_EDITORIAL_FILES = [
  "src/components/landing/LandingPageClient.tsx",
  "src/components/brand/BrandPageClient.tsx",
  "src/app/pricing/page.tsx",
  "src/app/research/page.tsx",
  "src/app/wiki/page.tsx",
  "src/app/wiki/[slug]/page.tsx",
  "src/components/ModuleGuideSection.tsx",
  "src/components/legal/LegalPageShell.tsx",
];

const FRAMED_PROSE_FILES = [
  "src/app/wiki/page.tsx",
  "src/app/wiki/[slug]/page.tsx",
  "src/app/research/page.tsx",
  "src/components/ModuleGuideSection.tsx",
];

const MASTHEAD_PARITY_FILES = [
  "src/components/layout/PublicSiteMasthead.tsx",
  "src/components/legal/LegalPageShell.tsx",
  "src/components/auth/LoginScreenClient.tsx",
  "src/components/home/AppHomeClient.tsx",
  "src/components/brand/BrandPageClient.tsx",
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const counts = { hardcodedHex: 0, subFloorType: 0, largeRadius: 0, boldWeight: 0 };
const perFile = { hardcodedHex: [], subFloorType: [], largeRadius: [], boldWeight: [] };
const bannedHits = [];
const neonHits = [];
const tarotCropHits = [];

for (const file of walk(SRC)) {
  if (!/\.(ts|tsx|css)$/.test(file)) continue;
  const rel = path.relative(ROOT, file);
  const text = fs.readFileSync(file, "utf8");

  const hexN = (text.match(/#[0-9a-fA-F]{6}\b/g) ?? []).length;
  counts.hardcodedHex += hexN;
  if (hexN > 0) perFile.hardcodedHex.push([rel, hexN]);

  if (!file.endsWith("ZiWeiGrid.tsx")) {
    const subN = (text.match(/text-\[(?:9|9\.5|10|10\.5|11)px\]/g) ?? []).length;
    counts.subFloorType += subN;
    if (subN > 0) perFile.subFloorType.push([rel, subN]);
  }

  const radN = (text.match(/rounded(?:-[a-z]{1,2})?-(?:xl|2xl|3xl)\b/g) ?? []).length;
  counts.largeRadius += radN;
  if (radN > 0) perFile.largeRadius.push([rel, radN]);

  const boldN = (text.match(/font-(?:bold|semibold|extrabold)\b/g) ?? []).length;
  counts.boldWeight += boldN;
  if (boldN > 0) perFile.boldWeight.push([rel, boldN]);

  const lower = text.toLowerCase();
  for (const gold of BANNED_GOLDS) {
    if (lower.includes(gold)) bannedHits.push(`${rel}: ${gold}`);
  }

  const neonMatches = text.match(NEON_DRIFT_RE);
  if (neonMatches) {
    neonHits.push(`${rel}: ${[...new Set(neonMatches)].join(", ")}`);
  }

  if (file.endsWith(".tsx") && text.includes("aspect-[2/3]")) {
    tarotCropHits.push(rel);
  }
}

let failed = false;

// 1. Ratchet checks with actionable top-offender diagnostics
for (const [key, ceiling] of Object.entries(CEILINGS)) {
  const value = counts[key];
  const status = value <= ceiling ? "ok" : "FAIL";
  if (value > ceiling) {
    failed = true;
    console.log(`[design:audit] ${key}: ${value} / ceiling ${ceiling} ${status}`);
    const top = perFile[key].sort((a, b) => b[1] - a[1]).slice(0, 5);
    for (const [f, n] of top) console.error(`  ↳ top: ${f} (${n})`);
  } else {
    console.log(`[design:audit] ${key}: ${value} / ceiling ${ceiling} ${status}`);
    if (value < ceiling) {
      console.log(`  ↳ 已下降，請將 CEILINGS.${key} 下修至 ${value}（ratchet）`);
    }
  }
}

// 2. Banned legacy golds
if (bannedHits.length > 0) {
  failed = true;
  console.error("[design:audit] 舊金色票零容忍，發現：");
  for (const hit of bannedHits) console.error(`  - ${hit}`);
  console.error("  改用 var(--gold-on-dark) / var(--gold-on-light) token。");
}

// 3. Off-palette neon Tailwind hues
if (neonHits.length > 0) {
  failed = true;
  console.error("[design:audit] 脫離宋窯礦物色系之霓虹色票，發現：");
  for (const hit of neonHits) console.error(`  - ${hit}`);
}

// 4. Portrait & Tarot native framing guard
const css = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
const framingErrors = [];
if (!css.includes(".genshu-hero {") || !css.includes("aspect-ratio: 4 / 5")) {
  framingErrors.push("globals.css: .genshu-hero 必須維持原生 aspect-ratio: 4 / 5");
}
if (css.includes("aspect-ratio: 5 / 4; max-height: min(38dvh, 292px)")) {
  framingErrors.push("globals.css: 禁止退回 PR6 橫幅裁切");
}
if (css.includes("calc(min(46dvh, 392px) * 4 / 5)")) {
  framingErrors.push("globals.css: 禁止退回 PR12 居中窄柱縮圖");
}
if (!css.includes(":where(.surface-card, .antique-frame) :where(.surface-card, .surface-elevated, .reading-well, .antique-frame)")) {
  framingErrors.push("globals.css: 必須保留二層宋版巢狀卡底色階梯（禁整站清空為透明裸字）");
}
if (tarotCropHits.length > 0) {
  framingErrors.push(`塔羅牌框必須使用原生 aspect-[100/171]，發現 aspect-[2/3]: ${tarotCropHits.join(", ")}`);
}
const boardPath = path.join(ROOT, "src/components/panels/tarot/TarotSpreadFormationBoard.tsx");
if (fs.existsSync(boardPath)) {
  const boardSrc = fs.readFileSync(boardPath, "utf8");
  if (!boardSrc.includes("aspect-[100/171]")) {
    framingErrors.push("TarotSpreadFormationBoard.tsx 必須使用原生 aspect-[100/171]");
  }
}
if (framingErrors.length > 0) {
  failed = true;
  console.error("[design:audit] 立繪與塔羅比例守衛失敗：");
  for (const err of framingErrors) console.error(`  - ${err}`);
} else {
  console.log("[design:audit] artworkFraming (4:5 hero & 100:171 tarot): ok");
}

// 5. Unified max-w-6xl masthead parity
const mastheadErrors = [];
for (const rel of MASTHEAD_PARITY_FILES) {
  const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (!src.includes("max-w-6xl")) {
    mastheadErrors.push(`${rel} 缺少統一的 max-w-6xl 頂部版心寬度`);
  }
}
if (mastheadErrors.length > 0) {
  failed = true;
  console.error("[design:audit] 頂部導覽列寬度一致守衛失敗：");
  for (const err of mastheadErrors) console.error(`  - ${err}`);
} else {
  console.log("[design:audit] mastheadParity (max-w-6xl): ok");
}

// 6. Public editorial whitespace & structured prose framing discipline
const whitespaceErrors = [];
for (const rel of PUBLIC_EDITORIAL_FILES) {
  const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const hits = src.match(EXCESS_WHITESPACE_RE);
  if (hits) {
    whitespaceErrors.push(`${rel}: ${[...new Set(hits)].join(", ")}`);
  }
}
if (whitespaceErrors.length > 0) {
  failed = true;
  console.error("[design:audit] 公開頁過度留白守衛失敗（禁止 pb-24 / py-16+ / space-y-12+）：");
  for (const err of whitespaceErrors) console.error(`  - ${err}`);
} else {
  console.log("[design:audit] whitespaceDiscipline (public editorial pages): ok");
}

const proseErrors = [];
for (const rel of FRAMED_PROSE_FILES) {
  const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (!src.includes("surface-card")) {
    proseErrors.push(`${rel} 缺少宋版 surface-card 排版框架（禁止無樣式裸文牆）`);
  }
}
if (proseErrors.length > 0) {
  failed = true;
  console.error("[design:audit] 閱讀區塊排版樣式守衛失敗：");
  for (const err of proseErrors) console.error(`  - ${err}`);
} else {
  console.log("[design:audit] editorialFraming (Song surface-card prose): ok");
}

if (failed) {
  console.error("[design:audit] 設計紀律守衛失敗，請依上述項目修正後再提交。");
  process.exit(1);
}
console.log("[design:audit] pass");
