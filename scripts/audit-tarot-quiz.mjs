#!/usr/bin/env node
/**
 * GENSHU · TAROT — Automated 78-Card DB & Psychometric Quiz Audit
 * Inspired by open Rider-Waite-Smith dataset validation pipelines (Tarotoo / TaroSchenker).
 * Verifies:
 *   1. All 78 canonical card IDs exist in tarotYesNoTimingDB.ts
 *   2. Zero invalid card IDs referenced anywhere in src/features/tarot/
 *   3. Zero duplicate cards within any combo or triple-card question
 *   4. Zero repeated boilerplate distractor suffixes (12-char suffix >= 3x)
 *   5. Healthy option-length distribution (strictly-longest-is-correct <= 35%)
 *   6. Valid correctIndex & partialIndex bounds (0..3, distinct)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const realIds = new Set();
for (let i = 0; i <= 21; i++) realIds.add(`major-${i}`);
for (const suit of ["wands", "cups", "swords", "pentacles"]) {
  for (let i = 1; i <= 14; i++) realIds.add(`${suit}-${i}`);
}

let failures = 0;
function fail(msg) {
  console.error("✗ FAIL:", msg);
  failures++;
}

// 1. Verify tarotYesNoTimingDB.ts covers all 78 cards
const ynPath = path.join(ROOT, "src/lib/data/tarotYesNoTimingDB.ts");
const ynSrc = fs.readFileSync(ynPath, "utf8");
const ynIds = new Set([...ynSrc.matchAll(/"((?:major|wands|cups|swords|pentacles)-\d+)":\s*\{/g)].map((m) => m[1]));
const missingYn = [...realIds].filter((id) => !ynIds.has(id));
if (missingYn.length > 0) {
  fail(`tarotYesNoTimingDB.ts missing ${missingYn.length} cards: ${missingYn.join(", ")}`);
}

// 2. Scan all src/features/tarot/**/*.{ts,tsx} for invalid card IDs
function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

const invalidRefs = [];
for (const file of walk(path.join(ROOT, "src/features/tarot"))) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const m of line.matchAll(/["']((?:major|wands|cups|swords|pentacles)-[a-z0-9-]+)["']/g)) {
      if (!realIds.has(m[1])) {
        invalidRefs.push(`${path.relative(ROOT, file)}:${i + 1} "${m[1]}"`);
      }
    }
  });
}
if (invalidRefs.length > 0) {
  fail(`Found ${invalidRefs.length} invalid card IDs: ${invalidRefs.slice(0, 5).join("; ")}`);
}

// 3. Parse academyQuizDB.ts handcrafted questions
const quizPath = path.join(ROOT, "src/features/tarot/core/academyQuizDB.ts");
const quizDir = path.join(ROOT, "src/features/tarot/core/quiz");
const quizFiles = [quizPath];
if (fs.existsSync(quizDir)) {
  for (const f of fs.readdirSync(quizDir).sort()) {
    if (f.endsWith(".ts")) quizFiles.push(path.join(quizDir, f));
  }
}
const quizSrc = quizFiles.map((fp) => fs.readFileSync(fp, "utf8")).join("\n");
const blockRe = /id:\s*"([^"]+)"[\s\S]*?options:\s*\[([\s\S]*?)\],\s*correctIndex:\s*(\d+),([\s\S]*?)explanation:/g;

let totalQ = 0;
let partialQ = 0;
let longestCorrect = 0;
const suffixCounts = new Map();

for (const m of quizSrc.matchAll(blockRe)) {
  const [full, id, optsRaw, ciStr, mid] = m;
  const ci = Number(ciStr);
  const items = [...optsRaw.matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  if (items.length !== 4) {
    fail(`${id}: expected 4 options, found ${items.length}`);
    continue;
  }
  totalQ++;
  if (ci < 0 || ci > 3) fail(`${id}: invalid correctIndex ${ci}`);

  const pm = mid.match(/partialIndex:\s*(\d+)/);
  if (pm) {
    partialQ++;
    const pi = Number(pm[1]);
    if (pi < 0 || pi > 3 || pi === ci) {
      fail(`${id}: invalid partialIndex ${pi} (correctIndex=${ci})`);
    }
  }

  // Duplicate card check inside combo/triple block
  const cardIds = [...full.matchAll(/card(?:AId|BId|Id):\s*"([^"]+)"/g)].map((x) => x[1]);
  if (cardIds.length > 1 && new Set(cardIds).size !== cardIds.length) {
    fail(`${id}: duplicate card IDs in multi-card question (${cardIds.join(", ")})`);
  }

  const lens = items.map((x) => x.length);
  const maxL = Math.max(...lens);
  if (lens[ci] === maxL && lens.filter((l) => l === maxL).length === 1) {
    longestCorrect++;
  }

  for (const opt of items) {
    if (opt.length >= 16) {
      const s = opt.slice(-12);
      suffixCounts.set(s, (suffixCounts.get(s) || 0) + 1);
    }
  }
}

const repeatedSuffixes = [...suffixCounts.entries()].filter(([, c]) => c >= 3);
if (repeatedSuffixes.length > 0) {
  fail(
    `Detected ${repeatedSuffixes.length} repeated 12-char option suffixes (>=3x): ` +
      repeatedSuffixes.map(([s, c]) => `${c}x "...${s}"`).join(", ")
  );
}

const longestPct = totalQ > 0 ? (longestCorrect / totalQ) * 100 : 0;
if (longestPct > 35) {
  fail(`Longest-answer bias too high: ${longestCorrect}/${totalQ} (${longestPct.toFixed(1)}% > 35%)`);
}

console.log("=== GENSHU · TAROT DB & Psychometric Quiz Audit ===");
console.log(`✓ 78-Card Yes/No & Timing DB coverage: ${ynIds.size}/78`);
console.log(`✓ Invalid card IDs across src/features/tarot/: ${invalidRefs.length}`);
console.log(`✓ Handcrafted questions audited: ${totalQ} (3-tier partial-credit enabled: ${partialQ})`);
console.log(`✓ Repeated 12-char distractor suffixes (>=3x): ${repeatedSuffixes.length}`);
console.log(`✓ Strictly-longest-is-correct rate: ${longestCorrect}/${totalQ} (${longestPct.toFixed(1)}%)`);

if (failures > 0) {
  console.error(`\n=== AUDIT FAILED (${failures} issue(s)) ===`);
  process.exit(1);
}
console.log("=== TAROT DB & QUIZ AUDIT PASSED ===");
