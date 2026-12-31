#!/usr/bin/env node
/**
 * Offline copy-diversity benchmark.
 * 40 deterministic charts × 30 days + DaLiuRen casts,
 * plus Tarot / Qimen / Ziwei / Compatibility / Living Chart.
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
const { calculateDailyXiaoLiuRen } = await import("../src/lib/engines/nameologyEngine.ts");
const { drawTarotSpread, calculateNatalTarot } = await import("../src/lib/engines/tarotEngine.ts");
const { calculateLiveQimenBoard } = await import("../src/lib/engines/qimenLiveEngine.ts");
const { synthesizePalaceReading } = await import("../src/lib/data/ziweiSynthesisDB.ts");
const { calculateCompatibility } = await import("../src/lib/engines/compatibilityEngine.ts");
const { buildLivingChartVernacularBrief } = await import("../src/lib/engines/living-chart/livingChartVernacularEngine.ts");
const { calculateBazi } = await import("../src/lib/engines/baziEngine.ts");
const { castRunes } = await import("../src/lib/engines/runesEngine.ts");
const { analyzeHexagramStructure } = await import("../src/lib/engines/ichingStructureEngine.ts");
const { detectVedicYogas } = await import("../src/lib/engines/vedicYogaAndCompatEngine.ts");
const { analyzeZiWeiChartPosture } = await import("../src/lib/engines/ziweiChartPostureEngine.ts");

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
    .filter((s) => s.length >= 8 && !/^[─\-_=]{4,}$/.test(s) && !/^【/.test(s));
}

function openingStem(text) {
  return String(text || "").replace(/[\s，。、；：！？「」『』（）()·・—\-]/g, "").slice(0, 8);
}

function maxFreq(items) {
  const freq = new Map();
  for (const item of items) freq.set(item, (freq.get(item) || 0) + 1);
  const top = [...freq.entries()].sort((a, b) => b[1] - a[1])[0] || ["", 0];
  return { stem: top[0], count: top[1], share: items.length ? top[1] / items.length : 0 };
}

const joinRe = /。[，；、]/g;
const boilerplateNeedles = ["先說真實的底色", "今年 Q4", "整體共振度", "開掛"];
const bannedNeedles = ["必然破產", "注定離婚", "必死無疑", "命中注定失敗", "無解絕路", "GitHub", "github.com"];
const PINNED_NOW = taipeiWallTimeToDate(2026, 6, 15, 10, 30);

function collectOnce() {
  const allSentences = [];
  const openings = [];
  let punctErrors = 0;
  let boilerplateHits = 0;
  const dailyTips = [];
  const wealthOpenings = [];
  const loveOpenings = [];
  const tarotTexts = [];
  const qimenTexts = [];
  const ziweiTexts = [];
  const compatTexts = [];
  const livingTexts = [];
  const daliurenSentences = [];
  const qimenSentences = [];
  const ziweiSentences = [];
  const compatSentences = [];
  const overviewSentences = [];
  const bannedHits = [];
  const suffixHits = { old: 0, anyWindow: 0 };
  const mechanicalPrefixRe = /不必重講性格全貌|先記住[^，。]{2,20}，再看這句|可核對重點是|會更具體/g;
  let mechanicalPrefixHits = 0;
  let longWallParagraphCount = 0;
  let intraChartEchoTotal = 0;
  const hdSet = new Set();
  const runeSet = new Set();
  const nameSet = new Set();
  const ichingSet = new Set();
  const vedicSet = new Set();
  const ziweiPostureSet = new Set();
  const chartRows = charts();
  const snapshots = [];

  for (let i = 0; i < chartRows.length; i++) {
    const input = chartRows[i];
    const res = runUnifiedAnalysis(input);
    const chBodies = res.masterSynthesis.chapters.map((c) => c.body);
    const actBodies = (res.masterSynthesis.fourActNarrative?.acts || []).map((a) => a.body);
    const letterParagraphs = res.masterSynthesis.fourActNarrative?.everydayStory?.paragraphs || [];
    const pageTexts = [...chBodies, ...actBodies, ...letterParagraphs, res.crossVerification.executiveSummary];
    const pageCorpus = pageTexts.join("\n");
    mechanicalPrefixHits += (pageCorpus.match(mechanicalPrefixRe) || []).length;
    for (const b of [...chBodies, ...actBodies]) {
      if (b.length > 380) longWallParagraphCount += 1;
    }
    const seenOnPage = new Set();
    for (const s of sentencesOf(pageCorpus)) {
      const k = s.replace(/[\s，。、；：！？「」『』（）()·・—\-]/g, "");
      if (k.length >= 14) {
        if (seenOnPage.has(k)) intraChartEchoTotal += 1;
        seenOnPage.add(k);
      }
    }
    if (i < 20) {
      hdSet.add(`${res.humanDesign.typePlainGuide}|${res.humanDesign.authorityExplain}`);
      runeSet.add(castRunes({ spreadId: "three_time", question: `基準${i}`, seed: `rune-bench-${input.date}-${i}` }).synthesisVerdict);
      nameSet.add(res.nameology.baziMatchSummary);
      ichingSet.add(analyzeHexagramStructure((i * 3) % 64 + 1).leadershipLesson);
      vedicSet.add(detectVedicYogas(res.natalChart, undefined, input.date).summary);
      ziweiPostureSet.add(analyzeZiWeiChartPosture(res.ziwei).annualPosture.guidance);
    }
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
    for (const needle of bannedNeedles) {
      if (corpus.includes(needle)) bannedHits.push(`chart${i + 1}:${needle}`);
    }
    if (corpus.includes("即可提早卡位")) suffixHits.old += 1;
    const overviewChunk = sentencesOf(corpus);
    overviewSentences.push(...overviewChunk);
    allSentences.push(...overviewChunk);
    openings.push(openingStem(res.masterSynthesis.chapters[0]?.body || ""));
    wealthOpenings.push(openingStem(res.crossVerification.userLifeSynthesis?.wealthAndCareerPlaybook || ""));
    loveOpenings.push(openingStem(res.crossVerification.userLifeSynthesis?.loveAndSocialGuide || ""));

    const bazi = calculateBazi(input);
    const daily = calculateDailyXiaoLiuRen({
      now: PINNED_NOW,
      dayMaster: bazi.dayMaster.gan,
      favorableElements: bazi.dayMaster.xiYong,
      chartSeed: `${bazi.pillars.map((p) => p.ganZhi).join("")}|${input.date}|${input.time}`,
    });
    dailyTips.push(daily.dailyActionTip);

    const natalTarot = calculateNatalTarot(input, bazi.dayMaster.xiYong);
    const spread = drawTarotSpread({
      spreadId: "simple_cross",
      question: `基準牌陣${i + 1}`,
      seed: `copy-div-${input.date}-${input.time}`,
      userXiYong: bazi.dayMaster.xiYong,
    });
    const tarotCorpus = [
      natalTarot.tarotElementAdvice,
      spread.narrativeArc?.origin,
      spread.narrativeArc?.tension,
      spread.narrativeArc?.turning,
      spread.narrativeArc?.exit,
      spread.narrativeArc?.echo,
    ].join("\n");
    tarotTexts.push(tarotCorpus);
    allSentences.push(...sentencesOf(tarotCorpus));
    punctErrors += (tarotCorpus.match(joinRe) || []).length;

    const qimenNow = taipeiWallTimeToDate(2026, (i % 12) + 1, (i % 27) + 1, (i * 2) % 24, (i * 11) % 60);
    const qimenCorpus = [res.qimen?.strategyNote || "", calculateLiveQimenBoard(qimenNow).summaryNote].join("\n");
    qimenTexts.push(qimenCorpus);
    const qimenChunk = sentencesOf(qimenCorpus);
    qimenSentences.push(...qimenChunk);
    allSentences.push(...qimenChunk);

    const ziweiCorpus = (res.ziwei?.palaces || [])
      .map((_, idx) => synthesizePalaceReading(res.ziwei.palaces, idx).plainSummary)
      .join("\n");
    ziweiTexts.push(ziweiCorpus);
    const ziweiChunk = sentencesOf(ziweiCorpus);
    ziweiSentences.push(...ziweiChunk);
    allSentences.push(...ziweiChunk);

    const partner = chartRows[(i + 1) % chartRows.length];
    const compat = calculateCompatibility(input, partner);
    const compatCorpus = [
      compat.overallAdvice,
      compat.lensProfiles?.all?.narrative,
      compat.lensProfiles?.romance?.narrative,
      compat.lensProfiles?.business?.narrative,
    ].join("\n");
    compatTexts.push(compatCorpus);
    const compatChunk = sentencesOf(compatCorpus);
    compatSentences.push(...compatChunk);
    allSentences.push(...compatChunk);

    const living = buildLivingChartVernacularBrief({
      checkinCount: 2 + (i % 6),
      psychAnsweredCount: 4 + (i % 10),
      psychTotalCount: 52,
      precisionGainPct: 8 + (i % 12),
      synthesisHeadline: res.masterSynthesis.plainTextBrief?.slice(0, 24) || "活盤摘要",
      topDimensionLabel: "事業官祿",
      topDimensionScore: 50 + (i % 40),
      yongShenModeLabel: "穩中調衡",
      activeTab: ["radar", "pulse", "checkup", "explore"][i % 4],
      diversitySeed: `${input.date}|${input.time}|${i}`,
    });
    const livingCorpus = [living.ceremonialOpening, ...living.signals.map((s) => s.body)].join("\n");
    livingTexts.push(livingCorpus);
    allSentences.push(...sentencesOf(livingCorpus));

    snapshots.push(JSON.stringify({
      chapters: res.masterSynthesis.chapters.map((c) => c.body),
      tip: daily.dailyActionTip,
      tarot: tarotCorpus,
      qimen: qimenCorpus,
      ziwei: ziweiCorpus,
      compat: compatCorpus,
      living: livingCorpus,
    }));
  }

  for (let day = 1; day <= 30; day++) {
    const date = taipeiWallTimeToDate(2026, 6, day, 10, 30);
    for (let i = 0; i < 3; i++) {
      const oracle = castDaLiuRenOracle(`基準問事${i}`, date);
      const dlrChunk = sentencesOf(oracle.verdictSummary);
      daliurenSentences.push(...dlrChunk);
      allSentences.push(...dlrChunk);
      punctErrors += (oracle.verdictSummary.match(joinRe) || []).length;
      openings.push(openingStem(oracle.verdictSummary));
    }
  }

  const uniqueSentences = new Set(allSentences);
  const uniqueRatio = allSentences.length ? uniqueSentences.size / allSentences.length : 0;
  const ratioOf = (items) => {
    const unique = new Set(items);
    return items.length ? Number((unique.size / items.length).toFixed(4)) : 0;
  };
  const sentenceFreq = new Map();
  for (const s of allSentences) sentenceFreq.set(s, (sentenceFreq.get(s) || 0) + 1);
  const topSentence = [...sentenceFreq.entries()].sort((a, b) => b[1] - a[1])[0] || ["", 0];
  const opening = maxFreq(openings);
  const wealth = maxFreq(wealthOpenings);
  const love = maxFreq(loveOpenings);

  return {
    report: {
      charts: 40,
      days: 30,
      sentenceCount: allSentences.length,
      uniqueSentenceCount: uniqueSentences.size,
      uniqueSentenceRatio: Number(uniqueRatio.toFixed(4)),
      openingConcentration: Number(opening.share.toFixed(4)),
      topOpeningStem: opening.stem,
      punctuationErrorCount: punctErrors,
      boilerplateHits,
      boilerplateRatio: Number((chartRows.length ? boilerplateHits / (chartRows.length * boilerplateNeedles.length) : 0).toFixed(4)),
      uniqueDailyTips: new Set(dailyTips).size,
      maxSentenceRepeat: topSentence[1],
      topRepeatedSentence: String(topSentence[0]).slice(0, 48),
      oldSuffixRepeat: suffixHits.old,
      wealthOpeningMax: wealth.count,
      loveOpeningMax: love.count,
      uniqueTarotNarratives: new Set(tarotTexts).size,
      uniqueQimenNarratives: new Set(qimenTexts).size,
      uniqueZiweiNarratives: new Set(ziweiTexts).size,
      uniqueCompatNarratives: new Set(compatTexts).size,
      uniqueLivingNarratives: new Set(livingTexts).size,
      uniqueRatioOverview: ratioOf(overviewSentences),
      uniqueRatioDaLiuRen: ratioOf(daliurenSentences),
      uniqueRatioQimen: ratioOf(qimenSentences),
      uniqueRatioZiwei: ratioOf(ziweiSentences),
      uniqueRatioCompat: ratioOf(compatSentences),
      intraChartEchoAvg: Number((intraChartEchoTotal / chartRows.length).toFixed(2)),
      mechanicalPrefixHits,
      longWallParagraphCount,
      extended6EnginesUnique: {
        humanDesign: hdSet.size,
        runes: runeSet.size,
        nameology: nameSet.size,
        iching: ichingSet.size,
        vedic: vedicSet.size,
        ziweiPosture: ziweiPostureSet.size,
      },
      bannedHits: bannedHits.length,
    },
    snapshots,
    bannedHits,
  };
}

const first = collectOnce();
const second = collectOnce();
const deterministic = JSON.stringify(first.snapshots) === JSON.stringify(second.snapshots);

const report = { ...first.report, deterministicRerun: deterministic };
console.log("=== GENSHU copy diversity benchmark ===");
console.log(JSON.stringify(report, null, 2));

const failures = [];
if (report.punctuationErrorCount !== 0) failures.push("Punctuation join errors must be 0");
if (report.openingConcentration >= 0.08) failures.push(`Opening concentration ${report.openingConcentration} must stay below 0.08`);
if (report.uniqueSentenceRatio < 0.7) failures.push(`uniqueSentenceRatio ${report.uniqueSentenceRatio} must be >= 0.70`);
if (report.uniqueDailyTips < 30) failures.push(`uniqueDailyTips ${report.uniqueDailyTips} must be >= 30 across 40 charts`);
if (report.maxSentenceRepeat >= 20) failures.push(`maxSentenceRepeat ${report.maxSentenceRepeat} must stay below 20`);
if (report.oldSuffixRepeat > 0) failures.push("Hardcoded suffix 即可提早卡位 must be eliminated");
if (report.wealthOpeningMax > 8) failures.push(`Wealth opening max ${report.wealthOpeningMax} exceeds 8/40`);
if (report.loveOpeningMax > 8) failures.push(`Love opening max ${report.loveOpeningMax} exceeds 8/40`);
if (report.uniqueTarotNarratives < 30) failures.push("Tarot narratives must stay diverse across 40 charts");
if (report.uniqueQimenNarratives < 20) failures.push("Qimen narratives must stay diverse across 40 charts");
if (report.uniqueZiweiNarratives < 30) failures.push("Ziwei narratives must stay diverse across 40 charts");
if (report.uniqueCompatNarratives < 20) failures.push("Compatibility narratives must stay diverse across 40 charts");
if (report.uniqueLivingNarratives < 16) failures.push("Living Chart narratives must stay diverse across 40 charts");
if (!deterministic) failures.push("Re-running the benchmark must produce byte-identical snapshots");
if (report.bannedHits > 0) failures.push(`Banned phrases found: ${first.bannedHits.slice(0, 8).join(", ")}`);
if (report.mechanicalPrefixHits > 0) failures.push(`Mechanical wrapper prefixes found: ${report.mechanicalPrefixHits}`);

if (failures.length) {
  for (const line of failures) console.error(line);
  process.exit(1);
}
