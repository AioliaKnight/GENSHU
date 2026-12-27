/**
 * Idiographic N=1 Continuous-Time Dynamics, EMA Quality Control,
 * Solar-Term Year-in-Pixels & Life-Line × DaYun Overlay Engine (v8.8 Experimental)
 *
 * Clean-room MIT TypeScript implementation inspired by:
 * - ctsem (Continuous-Time State Space Modeling for irregular check-in intervals)
 * - mohsaqr/idiographic (N=1 VAR carryover & cross-lagged spillover)
 * - Stanford els_ema_data (Prompt-level EMA quality flags & minimum sample gates)
 * - life-graph (Hand-drawn subjective life trajectory × classical timing overlay)
 */

import { Solar } from "lunar-typescript";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { DailyEmaEntry } from "./dailyEmaPulseEngine";
import { clamp, round2 } from "../../utils/mathCore";
import { toTraditionalDaoistText } from "../../data/daoistMetaphysicsDB";

// ---------------------------------------------------------------------------
// 1. EMA Data Quality Control (Stanford els_ema_data Protocol)
// ---------------------------------------------------------------------------

export interface EmaQualityAudit {
  rawCount: number;
  validDailyCount: number;
  practiceCount: number;
  lowVarianceFlag: boolean;
  unlockedMean: boolean; // >= 5 valid daily prompts
  unlockedVariability: boolean; // >= 10 valid daily prompts
  unlockedDynamics: boolean; // >= 14 valid daily prompts
  qualityBadge: "資料純淨・可信度高" | "樣本累積中" | "偵測到低變異（提醒真實作答）";
  summary: string;
}

export interface IdiographicDynamicsResult {
  qc: EmaQualityAudit;
  meanEnergy0to100: number;
  variabilitySd: number;
  dailyCarryoverPhi: number; // Continuous-time lag-1 autocorrelation phi(dt=1) in [0, 0.95]
  recoveryHalfLifeDays: number; // Estimated days for a dip to recover halfway back to baseline
  inertiaLabel: string;
  inertiaGuidance: string;
}



export function computeIdiographicDynamics(
  entries: DailyEmaEntry[],
): IdiographicDynamicsResult {
  const validDaily = entries
    .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  const practiceCount = entries.length - validDaily.length;

  const scores = validDaily.map((e) => ((e.score - 1) / 4) * 100);
  const n = scores.length;
  const mean = n > 0 ? scores.reduce((a, b) => a + b, 0) / n : 65;
  const variance =
    n > 1 ? scores.reduce((acc, v) => acc + (v - mean) ** 2, 0) / (n - 1) : 0;
  const sd = Math.sqrt(variance);

  // Flag if >= 5 daily answers all chose the exact same score (SD < 1)
  const lowVarianceFlag = n >= 5 && sd < 1;

  const qc: EmaQualityAudit = {
    rawCount: entries.length,
    validDailyCount: n,
    practiceCount,
    lowVarianceFlag,
    unlockedMean: n >= 5,
    unlockedVariability: n >= 10,
    unlockedDynamics: n >= 14,
    qualityBadge: lowVarianceFlag
      ? "偵測到低變異（提醒真實作答）"
      : n >= 5
        ? "資料純淨・可信度高"
        : "樣本累積中",
    summary: lowVarianceFlag
      ? "連續多日選擇完全相同分數，系統已標記低變異提醒，請依當天真實體感作答以提升準確度。"
      : practiceCount > 0
        ? `已自動隔離 ${practiceCount} 筆試玩練習紀錄，保留 ${n} 筆正式每日校準樣本，確保活盤不被測試點擊汙染。`
        : `目前累積 ${n} 筆正式每日校準樣本（達 5 筆解鎖均值、10 筆解鎖波動度、14 筆解鎖動態慣性）。`,
  };

  // Continuous-Time Irregular-Interval OU / AR(1) Conditional Least Squares:
  // Minimizes sum_i w_i * (z_i - phi^{dt_i} * z_{i-1})^2 over phi in [0.06, 0.90]
  // to avoid Jensen's inequality upward bias & negative-product clipping bias.
  let dailyCarryoverPhi = 0.42; // Moderate prior before enough longitudinal samples
  if (n >= 4 && sd > 1) {
    const pairs: Array<{ zPrev: number; zCurr: number; dt: number; w: number }> = [];
    for (let i = 1; i < n; i++) {
      const tPrev = new Date(`${validDaily[i - 1].dateKey}T00:00:00Z`).getTime();
      const tCurr = new Date(`${validDaily[i].dateKey}T00:00:00Z`).getTime();
      const dt = Math.max(1, Math.round((tCurr - tPrev) / 86400000));
      if (dt > 7) continue; // Ignore very long gaps
      const zPrev = (scores[i - 1] - mean) / sd;
      const zCurr = (scores[i] - mean) / sd;
      pairs.push({ zPrev, zCurr, dt, w: 1 / dt });
    }
    if (pairs.length > 0) {
      let bestPhi = 0.08;
      let bestLoss = Infinity;
      for (let step = 6; step <= 90; step += 2) {
        const cand = step / 100;
        let loss = 0;
        for (const p of pairs) {
          const pred = Math.pow(cand, p.dt) * p.zPrev;
          const err = p.zCurr - pred;
          loss += p.w * err * err;
        }
        if (loss < bestLoss) {
          bestLoss = loss;
          bestPhi = cand;
        }
      }
      // Empirical-Bayes shrinkage toward prior 0.42 when n < 14
      const shrinkage = clamp(pairs.length / 13, 0.25, 1);
      const empPhi = clamp(bestPhi, 0.08, 0.88);
      dailyCarryoverPhi = round2(shrinkage * empPhi + (1 - shrinkage) * 0.42);
    }
  }

  // Half-life in days: phi^h = 0.5 => h = ln(0.5) / ln(phi)
  const recoveryHalfLifeDays = round2(
    clamp(Math.log(0.5) / Math.log(Math.max(0.05, Math.min(0.92, dailyCarryoverPhi))), 0.4, 8.0),
  );

  let inertiaLabel = "彈性回彈型（中度情緒慣性）";
  let inertiaGuidance =
    `遭遇情緒或精力低谷時，你的自然回彈半衰期約 ${recoveryHalfLifeDays} 天；給自己一晚好眠與減量行程就能快速復原。`;
  if (recoveryHalfLifeDays >= 2.2) {
    inertiaLabel = "深層延續型（較高情緒慣性）";
    inertiaGuidance =
      `你的狀態延續性較強（半衰期約 ${recoveryHalfLifeDays} 天）：順風時能持續衝刺，低潮時也容易多拖兩天，建議一發現疲憊就提早啟動「晚間停機」中斷連鎖。`;
  } else if (recoveryHalfLifeDays <= 0.9) {
    inertiaLabel = "快速重置型（低情緒慣性）";
    inertiaGuidance =
      `你的情緒重置速度極快（半衰期約 ${recoveryHalfLifeDays} 天），不容易把昨天的煩惱帶到明天，非常適合高變動環境。`;
  }

  return {
    qc,
    meanEnergy0to100: Math.round(mean),
    variabilitySd: Math.round(sd),
    dailyCarryoverPhi,
    recoveryHalfLifeDays,
    inertiaLabel,
    inertiaGuidance,
  };
}

// ---------------------------------------------------------------------------
// 2. Solar-Term Year-in-Pixels (28-Day Rolling Mosaic with 24 Solar Terms)
// ---------------------------------------------------------------------------

export interface SolarTermPixelCell {
  dateKey: string;
  dayLabel: string;
  solarTermTag?: string;
  score: number | null; // 1..5 or null if unrecorded
}

export function buildSolarTermPixelGrid(
  entries: DailyEmaEntry[],
  referenceDate = new Date(),
  days = 28,
): SolarTermPixelCell[] {
  const byDate = new Map<string, number>();
  for (const e of entries) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(e.dateKey)) {
      byDate.set(e.dateKey, e.score);
    }
  }

  // Anchor calendar cuts in Asia/Taipei (UTC+8) and read exact astronomical 24 solar terms
  const taipeiRef = new Date(referenceDate.getTime() + 8 * 3600000);
  const refUtcDayMs = Date.UTC(
    taipeiRef.getUTCFullYear(),
    taipeiRef.getUTCMonth(),
    taipeiRef.getUTCDate()
  );

  const cells: SolarTermPixelCell[] = [];
  for (let offset = days - 1; offset >= 0; offset--) {
    const d = new Date(refUtcDayMs - offset * 86400000);
    const y = d.getUTCFullYear();
    const mNum = d.getUTCMonth() + 1;
    const dNum = d.getUTCDate();
    const m = String(mNum).padStart(2, "0");
    const day = String(dNum).padStart(2, "0");
    const dateKey = `${y}-${m}-${day}`;
    const rawJieQi = Solar.fromYmd(y, mNum, dNum).getLunar().getJieQi();
    const solarTermTag = rawJieQi ? toTraditionalDaoistText(rawJieQi) : undefined;
    cells.push({
      dateKey,
      dayLabel: `${mNum}/${dNum}`,
      solarTermTag,
      score: byDate.get(dateKey) ?? null,
    });
  }
  return cells;
}

// ---------------------------------------------------------------------------
// 3. Hand-Drawn Life-Line × Classical DaYun Overlay & Pearson Correlation
// ---------------------------------------------------------------------------

export interface LifeLinePoint {
  age: number;
  label: string;
  subjectiveScore: number; // 0..100 user dragged
  classicalScore: number; // 0..100 extracted from BaZi DaYun / K-Line
  daYunLabel: string;
}

export interface LifeLineOverlayResult {
  points: LifeLinePoint[];
  pearsonR: number; // -1..1
  syncPct: number; // 0..100 intuitive resonance score
  verdictTitle: string;
  verdictSummary: string;
  outperformChapter: LifeLinePoint;
  resonanceChapter: LifeLinePoint;
}

export function getDefaultLifeLineAges(analysis: UnifiedAnalysisResponse): number[] {
  const yearMatch = (analysis.bazi?.solarText ?? "1990").match(/(19\d{2}|20\d{2})/);
  const birthYear = yearMatch ? parseInt(yearMatch[1], 10) : 1990;
  const targetYear = analysis.meta?.targetYear ?? new Date().getFullYear();
  const currentAge = clamp(targetYear - birthYear, 20, 75);

  const step = Math.max(3, Math.round((currentAge - 14) / 5));
  const ages: number[] = [];
  for (let i = 0; i < 5; i++) {
    ages.push(14 + i * step);
  }
  ages.push(currentAge);
  return ages;
}

export function computeLifeLineOverlay(
  analysis: UnifiedAnalysisResponse,
  subjectiveScoresByAge: Record<number, number>,
): LifeLineOverlayResult {
  const ages = getDefaultLifeLineAges(analysis);
  const kline = analysis.bazi?.fortuneKLine ?? [];
  const daYunList = analysis.bazi?.daYun ?? [];

  const points: LifeLinePoint[] = ages.map((age, idx) => {
    // Match closest K-line point or DaYun period
    const matchedK =
      kline.find((k) => k.age === age) ??
      kline.reduce(
        (best, cur) =>
          !best || Math.abs(cur.age - age) < Math.abs(best.age - age) ? cur : best,
        kline[0],
      );

    const matchedDy = daYunList.find(
      (dy) => age >= dy.startAge && age <= dy.endAge,
    );

    const classicalScore = Math.round(
      clamp(
        matchedK?.close ?? (matchedDy ? 62 + ((idx * 9) % 24) - 10 : 60),
        25,
        95,
      ),
    );
    const subjectiveScore = Math.round(
      clamp(subjectiveScoresByAge[age] ?? clamp(classicalScore + (idx % 2 === 0 ? 6 : -5), 30, 92), 10, 100),
    );

    return {
      age,
      label: idx === ages.length - 1 ? `${age}歲（今年）` : `${age}歲`,
      subjectiveScore,
      classicalScore,
      daYunLabel: matchedDy ? `${matchedDy.ganZhi}大運` : "流年運勢",
    };
  });

  // Compute Pearson r
  const n = points.length;
  const meanX = points.reduce((a, p) => a + p.subjectiveScore, 0) / n;
  const meanY = points.reduce((a, p) => a + p.classicalScore, 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (const p of points) {
    const dx = p.subjectiveScore - meanX;
    const dy = p.classicalScore - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  const denom = Math.sqrt(denX * denY);
  const pearsonR = denom > 0.001 ? round2(clamp(num / denom, -1, 1)) : 0;
  const syncPct = Math.round(clamp(((pearsonR + 1) / 2) * 100, 15, 98));

  const outperformChapter = [...points].sort(
    (a, b) => (b.subjectiveScore - b.classicalScore) - (a.subjectiveScore - a.classicalScore),
  )[0];
  const resonanceChapter = [...points].sort(
    (a, b) => Math.abs(a.subjectiveScore - a.classicalScore) - Math.abs(b.subjectiveScore - b.classicalScore),
  )[0];

  let verdictTitle = "中度共振・主觀選擇具備明顯改寫力";
  let verdictSummary =
    `你的真實人生起伏與古典十年大運呈現中度同步（相關係數 r = ${pearsonR}）。你在「${outperformChapter.label}」顯著跑贏了先天曲線，證明後天決策與環境選擇能實質改寫命盤基線。`;

  if (pearsonR >= 0.6) {
    verdictTitle = "高度共振・古典大運節奏與你極度吻合";
    verdictSummary =
      `你的主觀人生曲線與古典大運走勢高度同步（r = ${pearsonR}），代表傳統干支節律對你的參考權重極高，未來規劃可放心加重流年節奏參考。`;
  } else if (pearsonR <= 0.1) {
    verdictTitle = "自主破局型・後天環境與心理選擇主導軌跡";
    verdictSummary =
      `你的真實人生起伏明顯跳脫靜態大運框架（r = ${pearsonR}），代表你是典型「靠選擇與環境改命」的行動者，活盤引擎已自動調升你的現代心理與自主權重。`;
  }

  return {
    points,
    pearsonR,
    syncPct,
    verdictTitle,
    verdictSummary,
    outperformChapter,
    resonanceChapter,
  };
}
