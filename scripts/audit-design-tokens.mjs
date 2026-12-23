#!/usr/bin/env node
/**
 * 設計紀律守衛（第二期・系統收斂）：硬編碼色 ratchet。
 *
 * 原則：只擋新增、不要求一次清零。CEILINGS 為第二期收斂後實測值，
 * 任何 PR 讓數字上升即失敗；下降時請同步下修上限（ratchet 只進不退）。
 * 金單一化為硬規則：舊金色票（#c9a66b / #c8b08a / #c4aa80 / #d8c29d /
 * #d1b582）全站零容忍，新金只能用 --gold-on-light / --gold-on-dark token
 * （canvas / OG 等無法用 CSS var 處用 canonical #dfc79a / #82602d）。
 *
 * 執行：npm run design:audit（已併入 npm run verify）
 */
import fs from "node:fs";
import path from "node:path";

const SRC = path.join(process.cwd(), "src");

// 第二期收斂後實測上限（2026-12）：hex 2464→2176、11px 1583→0（紫微宮格豁免）、
// rounded-xl+ 3141→0、粗體 4625（紀律見 BRAND_CIS，待逐頁降級時下修）
// 2026-12-22 創辦人指示多數 UIUX 恢復 8cdedec 基準，ratchet 重置為恢復後實測值，之後只進不退。
const CEILINGS = {
  hardcodedHex: 2249,
  subFloorType: 13, // 2026-12-24 cardnest batch: 11px floor raised sitewide, ziwei palace exempt
  largeRadius: 1989,
  boldWeight: 4636,
};

const BANNED_GOLDS = ["#c9a66b", "#c8b08a", "#c4aa80", "#d8c29d", "#d1b582"];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const counts = { hardcodedHex: 0, subFloorType: 0, largeRadius: 0, boldWeight: 0 };
const bannedHits = [];

for (const file of walk(SRC)) {
  if (!/\.(ts|tsx|css)$/.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  counts.hardcodedHex += (text.match(/#[0-9a-fA-F]{6}\b/g) ?? []).length;
  if (!file.endsWith("ZiWeiGrid.tsx")) {
    counts.subFloorType += (text.match(/text-\[(?:9|9\.5|10|10\.5|11)px\]/g) ?? []).length;
  }
  counts.largeRadius += (text.match(/rounded(?:-[a-z]{1,2})?-(?:xl|2xl|3xl)\b/g) ?? []).length;
  counts.boldWeight += (text.match(/font-(?:bold|semibold|extrabold)\b/g) ?? []).length;
  for (const gold of BANNED_GOLDS) {
    if (text.toLowerCase().includes(gold)) {
      bannedHits.push(`${path.relative(process.cwd(), file)}: ${gold}`);
    }
  }
}

let failed = false;
for (const [key, ceiling] of Object.entries(CEILINGS)) {
  const value = counts[key];
  const status = value <= ceiling ? "ok" : "FAIL";
  if (value > ceiling) failed = true;
  console.log(`[design:audit] ${key}: ${value} / ceiling ${ceiling} ${status}`);
  if (value < ceiling) {
    console.log(`  ↳ 已下降，請將 CEILINGS.${key} 下修至 ${value}（ratchet）`);
  }
}
if (bannedHits.length > 0) {
  failed = true;
  console.error("[design:audit] 舊金色票零容忍，發現：");
  for (const hit of bannedHits) console.error(`  - ${hit}`);
  console.error("  改用 var(--gold-on-dark) / var(--gold-on-light) token。");
}

if (failed) {
  console.error("[design:audit] 設計紀律守衛失敗：不得新增硬編碼色／微字級／大圓角／粗體。");
  process.exit(1);
}
console.log("[design:audit] pass");
