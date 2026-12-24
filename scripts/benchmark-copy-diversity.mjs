#!/usr/bin/env node
/**
 * Offline copy-diversity benchmark.
 * 40 deterministic charts × 30 days + DaLiuRen casts.
 *
 * Usage:
 *   node scripts/benchmark-copy-diversity.mjs
 */

import fs from "node:fs";
import path from "node:path";
import module from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = path.join(SRC, specifier.slice(2));
      for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return { url: pathToFileURL(cand).href, shortCircuit: true };
        }
      }
    }
    if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const base = path.resolve(parentDir, specifier);
      for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return { url: pathToFileURL(cand).href, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
const { castDaLiuRenOracle } = await import("../src/lib/engines/daliurenEngine.ts");
const { taipeiWallTimeToDate } = await import("../src/lib/utils/taipeiTime.ts");

function charts() {
  const rows = [];
  for (let i = 0; i < 40; i++) {
    const year = 1970 + (i % 30);
    const month = String((i % 12) + 1).padStart(2, "0");
    const day = String((i % 27) + 1).padStart(2, "0");
    const hour = String((i * 3) % 24).padStart(2, "0");
    rows.push({
      name: `樣本${i + 1}`,
      calendarType: "solar",
      isLeapMonth: false,
      unknownTime: false,
      date: `${year}-${month}-${day}`,
      time: `${hour}:30`,
      gender: i % 2 === 0 ? "male" : "female",
      city: "台北",
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: 2026,
    });
  }
  return rows;
}

function sentencesOf(text) {
  return String(text || "")
    .split(/[。！？\n]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 8);
}

function openingStem(text) {
  return String(text || "").replace(/[\s，。、；：！？「」『』（）()·・—\-]/g, "").slice(0, 8);
}

const joinRe = /。[，；、]/g;
const boilerplateNeedles = ["先說真實的底色", "今年 Q4", "整體共振度", "開掛", "凶煞警戒"];

const allSentences = [];
const openings = [];
let punctErrors = 0;
let boilerplateHits = 0;
const dailyTips = [];

for (const input of charts()) {
  const res = runUnifiedAnalysis(input);
  const corpus = [
    ...res.masterSynthesis.chapters.map((c) => c.body),
    res.masterSynthesis.plainTextBrief,
    res.crossVerification.executiveSummary,
    res.crossVerification.userLifeSynthesis?.coreEdge,
    res.crossVerification.userLifeSynthesis?.wealthAndCareerPlaybook,
    res.crossVerification.userLifeSynthesis?.loveAndSocialGuide,
    ...(res.masterSynthesis.phaseDeepDossier?.phaseEssay || []),
  ].join("\n");
  punctErrors += (corpus.match(joinRe) || []).length;
  for (const needle of boilerplateNeedles) {
    if (corpus.includes(needle)) boilerplateHits += 1;
  }
  allSentences.push(...sentencesOf(corpus));
  openings.push(openingStem(res.masterSynthesis.chapters[0]?.body || ""));
  dailyTips.push(res.dailyFortune.dailyActionTip);
}

for (let day = 1; day <= 30; day++) {
  const date = taipeiWallTimeToDate(2026, 6, day, 10, 30);
  for (let i = 0; i < 3; i++) {
    const oracle = castDaLiuRenOracle(`基準問事${i}`, date);
    allSentences.push(...sentencesOf(oracle.verdictSummary));
    punctErrors += (oracle.verdictSummary.match(joinRe) || []).length;
    openings.push(openingStem(oracle.verdictSummary));
  }
}

const uniqueSentences = new Set(allSentences);
const uniqueRatio = allSentences.length ? uniqueSentences.size / allSentences.length : 0;
const openingFreq = new Map();
for (const stem of openings) openingFreq.set(stem, (openingFreq.get(stem) || 0) + 1);
const topOpening = [...openingFreq.entries()].sort((a, b) => b[1] - a[1])[0] || ["", 0];
const openingConcentration = openings.length ? topOpening[1] / openings.length : 0;
const uniqueDailyTips = new Set(dailyTips).size;
const boilerplateRatio = charts().length ? boilerplateHits / (charts().length * boilerplateNeedles.length) : 0;

const report = {
  charts: 40,
  days: 30,
  sentenceCount: allSentences.length,
  uniqueSentenceCount: uniqueSentences.size,
  uniqueSentenceRatio: Number(uniqueRatio.toFixed(4)),
  openingConcentration: Number(openingConcentration.toFixed(4)),
  topOpeningStem: topOpening[0],
  punctuationErrorCount: punctErrors,
  boilerplateHits,
  boilerplateRatio: Number(boilerplateRatio.toFixed(4)),
  uniqueDailyTips,
};

console.log("=== GENSHU copy diversity benchmark ===");
console.log(JSON.stringify(report, null, 2));
if (punctErrors !== 0) {
  console.error("Punctuation join errors must be 0");
  process.exit(1);
}
if (openingConcentration > 0.4) {
  console.error("Opening concentration exceeds 40%");
  process.exit(1);
}
