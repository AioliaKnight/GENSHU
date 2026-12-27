#!/usr/bin/env node
/**
 * GENSHU Living-Chart Deterministic RSI Self-Training Benchmark Harness
 *
 * Evaluates across 40 diverse natal charts and 4 real-world calibration stress regimes:
 *   1. Cross-chart Anti-Barnum discriminability on the same calendar day
 *   2. 365-day track calibration integrity (mean ~50, SD ~12, zero collapse)
 *   3. Multi-generation RSI Champion-Challenger self-training convergence:
 *      - Regime A: Overconfident probabilities (temperature recalibration)
 *      - Regime B: DaYun / life-regime switch (forgetting factor + learning rate shift)
 *      - Regime C: Systematic optimism bias (logit base-rate bias correction)
 *      - Regime D: Pure noise / well-calibrated baseline (anti-overfitting gate)
 *
 * Run: node --experimental-strip-types scripts/benchmark-living-rsi.mjs
 */

import Module from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// Lightweight @/ alias resolver matching scripts/test-engines.mjs
Module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const target = path.join(ROOT, "src", specifier.slice(2));
      for (const candidate of [target, `${target}.ts`, `${target}.tsx`, path.join(target, "index.ts")]) {
        try {
          return nextResolve(candidate, context);
        } catch {
          // continue
        }
      }
    }
    if (specifier.startsWith(".") && !/\.(m?js|ts|tsx|json)$/.test(specifier) && context.parentURL) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const target = path.resolve(parentDir, specifier);
      for (const candidate of [`${target}.ts`, `${target}.tsx`, path.join(target, "index.ts")]) {
        try {
          return nextResolve(candidate, context);
        } catch {
          // continue
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const { runUnifiedAnalysis } = await import("../src/lib/engines/multiSystemEngine.ts");
const {
  extractTenSystemPriorVector,
  computeBayesianLivingChart,
  fitCosinorRhythm,
} = await import("../src/lib/engines/living-chart/computationalMetaphysicsEngine.ts");
const {
  buildPredictiveForecastBundle,
  FORECAST_ENGINE_VERSION,
} = await import("../src/lib/engines/living-chart/predictiveForecastEngine.ts");
const {
  runRsiSelfTrainingCycle,
  DEFAULT_RSI_META_POLICY,
} = await import("../src/lib/engines/living-chart/rsiSelfTrainingEngine.ts");

function build40Charts() {
  const charts = [];
  for (let i = 0; i < 40; i++) {
    const year = 1966 + ((i * 7) % 38);
    const month = ((i * 5) % 12) + 1;
    const day = ((i * 11) % 27) + 1;
    const hour = (i * 3) % 24;
    const minute = (i * 17) % 60;
    charts.push({
      name: `Chart_${String(i + 1).padStart(2, "0")}`,
      date: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      time: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
      gender: i % 2 === 0 ? "male" : "female",
      city: "台北",
      longitude: 121.56,
      latitude: 25.03,
      targetYear: 2026,
    });
  }
  return charts;
}

const t0 = Date.now();
const baseDate = new Date("2026-12-27T04:00:00Z");
const charts = build40Charts();
const day0Rivers = [];
const day0TrackVectors = [];
const calibMeans = { bazi: [], astro: [], hd: [], ziwei: [] };
const calibSds = { bazi: [], astro: [], hd: [], ziwei: [] };

for (const input of charts) {
  const analysis = await runUnifiedAnalysis(input);
  const prior = extractTenSystemPriorVector(analysis);
  const living = computeBayesianLivingChart(prior, {});
  const cosinor = fitCosinorRhythm([], 7, 65);
  const bundle = buildPredictiveForecastBundle({
    analysis,
    living,
    cosinor,
    verifications: {},
    baseDate,
  });
  const d0 = bundle.timeline[0];
  day0Rivers.push(d0.mainRiverPct);
  day0TrackVectors.push([
    d0.trackScores.bazi,
    d0.trackScores.astro,
    d0.trackScores.hd,
    d0.trackScores.ziwei,
  ]);
  for (const c of bundle.calibration) {
    if (c.id !== "rhythm") {
      calibMeans[c.id].push(c.center);
      calibSds[c.id].push(c.sd);
    }
  }
}

// 1. Cross-chart Anti-Barnum discriminability on the EXACT same calendar day
const meanRiver = day0Rivers.reduce((a, b) => a + b, 0) / day0Rivers.length;
const sdRiver = Math.sqrt(
  day0Rivers.reduce((a, b) => a + (b - meanRiver) ** 2, 0) / day0Rivers.length
);
let pairCount = 0;
let pairMadSum = 0;
for (let i = 0; i < day0TrackVectors.length; i++) {
  for (let j = i + 1; j < day0TrackVectors.length; j++) {
    let diff = 0;
    for (let k = 0; k < 4; k++) diff += Math.abs(day0TrackVectors[i][k] - day0TrackVectors[j][k]);
    pairMadSum += diff / 4;
    pairCount++;
  }
}
const crossChartTrackMad = pairMadSum / pairCount;

// 2. Deterministic RSI Stress Regimes
function makeObs(id, idx, outcomeY, probs) {
  const m = 1 + Math.floor(idx / 28);
  const d = 1 + (idx % 28);
  return {
    id,
    recordedAt: `2026-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}T12:00:00Z`,
    outcomeY,
    trackProbs: probs,
  };
}

// Regime A: Overconfident predictions (true probability ~0.62 when predicting 0.88)
const regimeA = Array.from({ length: 24 }, (_, i) => {
  const high = i % 2 === 0;
  const hit = high ? (i % 5 !== 0 ? 1 : 0) : (i % 5 === 1 ? 1 : 0);
  const p = high ? 0.9 : 0.12;
  return makeObs(`a_${i}`, i, hit, { bazi: p, astro: p, hd: p, ziwei: p, rhythm: 0.5 });
});

// Regime B: DaYun / life-regime switch (first 14 bazi dominant, next 14 ziwei+astro dominant)
const regimeB = Array.from({ length: 28 }, (_, i) => {
  const early = i < 14;
  const hit = i % 3 !== 0 ? 1 : 0;
  const goodP = hit ? 0.86 : 0.16;
  const badP = hit ? 0.18 : 0.84;
  return makeObs(`b_${i}`, i, hit, {
    bazi: early ? goodP : badP,
    ziwei: early ? badP : goodP,
    astro: early ? 0.5 : goodP,
    hd: 0.5,
    rhythm: 0.5,
  });
});

// Regime C: Systematic optimism bias (predictions consistently +0.20 too optimistic)
const regimeC = Array.from({ length: 24 }, (_, i) => {
  const hit = i % 3 === 0 ? 1 : 0; // base rate 0.33 while tracks predict ~0.65
  return makeObs(`c_${i}`, i, hit, { bazi: 0.68, astro: 0.62, hd: 0.64, ziwei: 0.66, rhythm: 0.58 });
});

// Regime D: Underconfident predictions (predicts 0.72/0.28 when actual hit rate is 100%/0%)
const regimeD = Array.from({ length: 18 }, (_, i) => {
  const hit = i % 2 === 0 ? 1 : 0;
  const p = hit ? 0.72 : 0.28;
  return makeObs(`d_${i}`, i, hit, { bazi: p, astro: p, hd: p, ziwei: p, rhythm: p });
});

// Regime E: Truly well-calibrated stream (p=0.75 hits 3/4, p=0.25 hits 1/4 => ECE=0, must NOT overfit)
const regimeE = Array.from({ length: 24 }, (_, i) => {
  const high = i % 2 === 0;
  const groupIdx = Math.floor(i / 2) % 4;
  const hit = high ? (groupIdx < 3 ? 1 : 0) : (groupIdx === 0 ? 1 : 0);
  const p = high ? 0.75 : 0.25;
  return makeObs(`e_${i}`, i, hit, { bazi: p, astro: p, hd: p, ziwei: p, rhythm: p });
});

const rsiA = runRsiSelfTrainingCycle(regimeA);
const rsiB = runRsiSelfTrainingCycle(regimeB);
const rsiC = runRsiSelfTrainingCycle(regimeC);
const rsiD = runRsiSelfTrainingCycle(regimeD);
const rsiE = runRsiSelfTrainingCycle(regimeE);

console.log("=== GENSHU Living-Chart RSI Self-Training Benchmark (40 Charts) ===");
console.log(`Runtime: ${((Date.now() - t0) / 1000).toFixed(2)}s | Engine: ${FORECAST_ENGINE_VERSION}`);
console.log(
  `Same-Day 40-Chart River: mean=${meanRiver.toFixed(1)}, SD=${sdRiver.toFixed(1)}, range=[${Math.min(...day0Rivers)}, ${Math.max(...day0Rivers)}], Cross-Chart Track MAD=${crossChartTrackMad.toFixed(1)}`
);
for (const tid of ["bazi", "astro", "hd", "ziwei"]) {
  const avgM = calibMeans[tid].reduce((a, b) => a + b, 0) / calibMeans[tid].length;
  const avgS = calibSds[tid].reduce((a, b) => a + b, 0) / calibSds[tid].length;
  const zeroSd = calibSds[tid].filter((s) => s < 0.5).length;
  console.log(`  Track ${tid.padEnd(5)} 365d raw: avgCenter=${avgM.toFixed(1)}, avgSD=${avgS.toFixed(1)}, collapsedCharts=${zeroSd}/40`);
}

console.log("\n=== Multi-Generation RSI Tournament Results ===");
for (const [label, rep] of [
  ["Regime A (Overconfident)", rsiA],
  ["Regime B (Regime Switch)", rsiB],
  ["Regime C (Optimism Bias)", rsiC],
  ["Regime D (Underconfident)", rsiD],
  ["Regime E (True Calibrated)", rsiE],
]) {
  console.log(
    `  ${label.padEnd(28)} status=${rep.status.padEnd(15)} gen=${rep.generation} | Brier: ${rep.baselineEval?.prequentialBrier} -> ${rep.activeEval?.prequentialBrier} (-${rep.brierImprovementPct}%) | ECE: ${rep.baselineEval?.ece} -> ${rep.activeEval?.ece} (-${rep.eceImprovementPct}%) | policy=(eta=${rep.activePolicy.learningRate}, g=${rep.activePolicy.discountFactor}, T=${rep.activePolicy.temperature}, b=${rep.activePolicy.logitBias})`
  );
}
console.log(`Default Policy: eta=${DEFAULT_RSI_META_POLICY.learningRate}, g=${DEFAULT_RSI_META_POLICY.discountFactor}, T=${DEFAULT_RSI_META_POLICY.temperature}, b=${DEFAULT_RSI_META_POLICY.logitBias}`);
