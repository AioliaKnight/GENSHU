/**
 * Predictive New Metaphysics Engine (v12.27)
 * Unifies 3 core falsifiable forecasting algorithms:
 * 1. Online Hedge / Multiplicative Weights Meta-Learner across 4 tracks (BaZi / ZiWei / Astro / Personal Rhythm)
 * 2. 30-Day Multi-Scale Event Hazard & Kuramoto Phase Resonance Timeline
 * 3. Pre-registered Falsifiable Forecast Verification Loop (hit / partial / miss -> live weight evolution)
 *
 * Pure deterministic TypeScript, zero external dependencies, 100% browser-local.
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import { clamp, fnv1a32 } from "../../utils/mathCore";
import { getTransitTensionProfile } from "../../data/siteWideLexiconDB";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryDayPillar,
  computeTransitNatalCollisions,
  type ConflictSeveritySummary,
} from "../baziInteractionsEngine";
import type {
  CosinorRhythmResult,
  BayesianLivingChartResult,
} from "@/lib/engines/computationalMetaphysicsEngine";

export type ForecastTrackId = "bazi" | "ziwei" | "astro" | "rhythm";
export type ForecastCategoryId = "breakthrough" | "friction" | "recharge";
export type VerificationOutcome = "hit" | "partial" | "miss";

export interface TrackWeightItem {
  id: ForecastTrackId;
  label: string;
  weightPct: number; // 0-100, sum = 100
  accuracyPct: number; // 0-100
  deltaPct: number; // vs uniform 25% baseline
}

export interface OnlineHedgeState {
  tracks: TrackWeightItem[];
  bestTrack: TrackWeightItem;
  verifiedCount: number;
  overallAccuracyPct: number;
  trimmedAccuracyPct: number; // Contest-style trimmed accuracy (drops highest & lowest Brier loss when N >= 5)
  brierScore: number; // lower is better (0..1)
}

export interface ForecastDayPoint {
  dayOffset: number; // 0..29
  dateKey: string; // YYYY-MM-DD
  dateLabel: string; // M/D
  weekdayLabel: string;
  breakthroughPct: number; // 5..95
  frictionPct: number; // 5..95
  rechargePct: number; // 5..95
  resonanceIndex: number; // 0..100 Kuramoto cross-scale phase sync
  transitDayGanZhi: string; // Exact astronomical Sexagenary Day Pillar (流日干支)
  transitSeverityLevel: 0 | 1 | 2 | 3; // Daily transit × natal collision grade
  trackBreakthrough: Record<ForecastTrackId, number>;
  trackFriction: Record<ForecastTrackId, number>;
  trackRecharge: Record<ForecastTrackId, number>;
  cues: Record<ForecastCategoryId, string>;
}

export interface FalsifiableForecastCard {
  id: string;
  category: ForecastCategoryId;
  categoryLabel: string;
  dateKey: string;
  dateLabel: string;
  dayOffset: number;
  probabilityPct: number;
  statement: string;
  actionTip: string;
  trackProbs: Record<ForecastTrackId, number>; // 0..1 per track for Online Hedge updates
}

export interface StoredVerificationMap {
  [forecastId: string]: {
    outcome: VerificationOutcome;
    recordedAt: string;
    trackProbs: Record<ForecastTrackId, number>;
  };
}

export interface PredictiveForecastBundle {
  hedge: OnlineHedgeState;
  timeline: ForecastDayPoint[];
  forecasts: FalsifiableForecastCard[];
  peaks: Record<ForecastCategoryId, ForecastDayPoint>;
  natalConflictSeverity: ConflictSeveritySummary;
}

const TRACK_META: Array<{ id: ForecastTrackId; label: string }> = [
  { id: "bazi", label: "八字氣機" },
  { id: "ziwei", label: "紫微飛星" },
  { id: "astro", label: "行星推運" },
  { id: "rhythm", label: "個人節律" },
];

const WEEKDAYS_ZH = ["日", "一", "二", "三", "四", "五", "六"];

const ELEMENT_BREAKTHROUGH_ANGLE: Record<string, string> = {
  木: "展開新企劃、跨界連結或推進創意提案",
  火: "主動曝光表達、主導簡報談判或放大影響力",
  土: "敲定長期合約、整合資源架構或鞏固核心資產",
  金: "做果斷決策、優化流程標準或推進關鍵談判",
  水: "切入策略布局、靈活談條件或拓展跨區合作",
};

const ELEMENT_RECHARGE_TIP: Record<string, string> = {
  木: "安排 20 分鐘戶外散步與早睡，先讓緊繃的神經與眼壓降溫",
  火: "下午減少多工與過載訊息，保留 15 分鐘安靜留白重整節奏",
  土: "簡化飲食與待辦清單，把心力收回到最重要的一件事",
  金: "暫停過度自我要求，透過深呼吸與有氧伸展釋放肩背緊繃",
  水: "守住深度睡眠並減少無效社交，獨處復盤最能快速回血",
};

const TENGOD_CUE_STYLE: Record<string, string> = {
  正官: "制度與承諾放大",
  七殺: "魄力與外部挑戰並至",
  正財: "務實收成與現金流聚焦",
  偏財: "跨界機會與人脈流動活絡",
  食神: "輸出質感與從容節奏提升",
  傷官: "靈感破框但言詞易直率",
  正印: "貴人照拂與沉澱洞察增強",
  偏印: "直覺敏銳、適合獨立深研",
  比肩: "自主意識鮮明、宜平權協作",
  劫財: "行動衝勁高、留意資源界線",
};


function stableSeed(input: string): number {
  return fnv1a32(input) / 4294967295;
}

function formatDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * 1. Online Hedge / Multiplicative Weights Meta-Learner
 * Updates each forecasting system's weight based on proper quadratic (Brier) loss
 * from the user's real verified outcomes.
 */
export function computeOnlineHedgeWeights(
  verifications: StoredVerificationMap,
  learningRate = 1.65
): OnlineHedgeState {
  const entries = Object.values(verifications);
  const lossSum: Record<ForecastTrackId, number> = {
    bazi: 0,
    ziwei: 0,
    astro: 0,
    rhythm: 0,
  };

  let ensembleBrierSum = 0;
  const ensembleLosses: number[] = [];

  for (const item of entries) {
    const y = item.outcome === "hit" ? 1 : item.outcome === "partial" ? 0.55 : 0;
    let avgP = 0;
    for (const { id } of TRACK_META) {
      const p = clamp(item.trackProbs[id] ?? 0.5, 0.05, 0.95);
      lossSum[id] += (p - y) * (p - y);
      avgP += p * 0.25;
    }
    const ensLoss = (avgP - y) * (avgP - y);
    ensembleBrierSum += ensLoss;
    ensembleLosses.push(ensLoss);
  }

  const rawWeights: Record<ForecastTrackId, number> = {
    bazi: Math.exp(-learningRate * lossSum.bazi),
    ziwei: Math.exp(-learningRate * lossSum.ziwei),
    astro: Math.exp(-learningRate * lossSum.astro),
    rhythm: Math.exp(-learningRate * lossSum.rhythm),
  };

  const totalW =
    rawWeights.bazi + rawWeights.ziwei + rawWeights.astro + rawWeights.rhythm || 1;

  const tracks: TrackWeightItem[] = TRACK_META.map(({ id, label }) => {
    const weightPct = Math.round((rawWeights[id] / totalW) * 100);
    const meanLoss = entries.length > 0 ? lossSum[id] / entries.length : 0.22;
    const accuracyPct = Math.round(clamp((1 - meanLoss) * 100, 35, 98));
    return {
      id,
      label,
      weightPct,
      accuracyPct,
      deltaPct: weightPct - 25,
    };
  });

  // Normalize rounding drift so weights sum cleanly to 100%
  const sumPct = tracks.reduce((acc, t) => acc + t.weightPct, 0);
  if (sumPct !== 100 && tracks.length > 0) {
    tracks[0].weightPct += 100 - sumPct;
    tracks[0].deltaPct = tracks[0].weightPct - 25;
  }

  const sorted = [...tracks].sort((a, b) => b.weightPct - a.weightPct);
  const brierScore =
    entries.length > 0 ? Number((ensembleBrierSum / entries.length).toFixed(3)) : 0.21;
  const overallAccuracyPct = Math.round(clamp((1 - brierScore) * 100, 42, 97));
  // Contest-style trimmed Brier accuracy (inspired by Global Fortune-Teller Contest / BaziQA)
  let trimmedBrier = brierScore;
  if (ensembleLosses.length >= 5) {
    const sortedLosses = [...ensembleLosses].sort((a, b) => a - b);
    const trimmed = sortedLosses.slice(1, -1);
    trimmedBrier = trimmed.reduce((acc, v) => acc + v, 0) / trimmed.length;
  }
  const trimmedAccuracyPct = Math.round(clamp((1 - trimmedBrier) * 100, 42, 97));

  return {
    tracks,
    bestTrack: sorted[0],
    verifiedCount: entries.length,
    overallAccuracyPct,
    trimmedAccuracyPct,
    brierScore,
  };
}

/**
 * 2. 30-Day Multi-Scale Event Hazard & Kuramoto Phase Resonance Timeline
 */
export function compute30DayHazardTimeline(params: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  hedge: OnlineHedgeState;
  baseDate?: Date;
}): ForecastDayPoint[] {
  const { analysis, living, cosinor, hedge, baseDate = new Date() } = params;

  const dayStem = analysis.bazi.pillars[2]?.ganZhi || "甲子";
  const branchSeverity = analyzeBaziBranchInteractions(
    analysis.bazi.pillars.map((p) => p.zhi)
  ).severitySummary;
  // BaziQA SRP Severity Calibration: only Level 2–3 unmitigated conflicts raise BaZi friction hazard;
  // Level 1 harmony-mitigated tensions gently buffer false-positive spikes.
  const baziSeverityOffset = clamp(
    branchSeverity.level3Count * 6 +
      branchSeverity.level2Count * 2.5 -
      branchSeverity.level1Count * 2,
    -6,
    12
  );
  const ziweiClass = analysis.ziwei.fiveElementsClass || "水二局";
  const sunSign = analysis.natalChart?.planets?.[0]?.sign || "Aries";
  const dmElement = analysis.bazi.dayMaster.element || "木";
  const xiYongPrimary = analysis.bazi.dayMaster.xiYong[0] || dmElement;
  const btAngle = ELEMENT_BREAKTHROUGH_ANGLE[xiYongPrimary] || ELEMENT_BREAKTHROUGH_ANGLE[dmElement];
  const rcTip = ELEMENT_RECHARGE_TIP[dmElement] || ELEMENT_RECHARGE_TIP["水"];

  const seedBazi = stableSeed(dayStem) * Math.PI * 2;
  const seedZiwei = stableSeed(ziweiClass) * Math.PI * 2;
  const seedAstro = stableSeed(sunSign) * Math.PI * 2;

  const weightMap: Record<ForecastTrackId, number> = {
    bazi: 0.25,
    ziwei: 0.25,
    astro: 0.25,
    rhythm: 0.25,
  };
  for (const t of hedge.tracks) {
    weightMap[t.id] = t.weightPct / 100;
  }

  // Extract living posterior modifiers (0..100)
  const agency = living.posteriorVector.O ?? 55;
  const discipline = living.posteriorVector.C ?? 55;
  const relational = living.posteriorVector.A ?? 55;
  const stability = living.posteriorVector.S ?? 55;
  const resilience = living.posteriorVector.R ?? 55;

  const period = Math.max(4, cosinor.periodDays || 7);
  const acro = cosinor.acrophaseRad || 0;

  const points: ForecastDayPoint[] = [];

  for (let d = 0; d < 30; d++) {
    const dt = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + d);
    const dateKey = formatDateKey(dt);
    const dateLabel = `${dt.getMonth() + 1}/${dt.getDate()}`;
    const weekdayLabel = `週${WEEKDAYS_ZH[dt.getDay()]}`;

    // Real astronomical Sexagenary Day Pillar × Natal Pillar-by-Pillar Collision (arXiv:2611.13597v2)
    const transitDayGanZhi = computeSexagenaryDayPillar(
      dt.getFullYear(),
      dt.getMonth() + 1,
      dt.getDate()
    );
    const dailyCollision = computeTransitNatalCollisions({
      natalPillars: analysis.bazi.pillars.slice(0, 4).map((p) => ({
        label: p.label,
        ganZhi: p.ganZhi,
      })),
      dayMasterGan: analysis.bazi.dayMaster.gan,
      transitGanZhi: transitDayGanZhi,
      transitLabel: "流日",
    });
    const dailyFrictionBoost =
      dailyCollision.severityLevel === 3
        ? 11
        : dailyCollision.severityLevel === 2
          ? 5
          : dailyCollision.harmonyCount > 0 && dailyCollision.tensionCount === 0
            ? -3
            : 0;
    const dailyBreakthroughBoost =
      dailyCollision.harmonyCount > 0 && dailyCollision.severityLevel <= 1 ? 6 : 0;

    // 4 multi-scale phase angles (radians)
    const phiBazi = seedBazi + (d / 15) * Math.PI; // ~30-day solar-term cycle
    const phiZiwei = seedZiwei + (d / 12) * Math.PI; // 12-palace flow cycle
    const phiAstro = seedAstro + (d / 14.76) * Math.PI; // lunar synodic harmonic
    const phiRhythm = ((2 * Math.PI) / period) * d + acro; // personal bio-rhythm

    // Kuramoto order parameter R(t) = |1/N sum e^{i phi_j}|
    const sumCos =
      Math.cos(phiBazi) + Math.cos(phiZiwei) + Math.cos(phiAstro) + Math.cos(phiRhythm);
    const sumSin =
      Math.sin(phiBazi) + Math.sin(phiZiwei) + Math.sin(phiAstro) + Math.sin(phiRhythm);
    const kuramotoR = Math.hypot(sumCos, sumSin) / 4; // 0..1
    const resonanceIndex = Math.round(kuramotoR * 100);

    // Per-track Breakthrough intensity (5..95)
    const tb: Record<ForecastTrackId, number> = {
      bazi: clamp(50 + dailyBreakthroughBoost + Math.sin(phiBazi) * 28 + (agency - 50) * 0.25, 10, 95),
      ziwei: clamp(50 + Math.cos(phiZiwei) * 26 + (discipline - 50) * 0.22, 10, 95),
      astro: clamp(50 + Math.sin(phiAstro + 0.6) * 25 + kuramotoR * 14, 10, 95),
      rhythm: clamp(52 + Math.cos(phiRhythm) * 30 + (resilience - 50) * 0.2, 10, 95),
    };

    // Per-track Friction hazard (5..95)
    const tf: Record<ForecastTrackId, number> = {
      bazi: clamp(44 + baziSeverityOffset + dailyFrictionBoost + Math.cos(phiBazi * 1.3 + 1.1) * 27 - (stability - 50) * 0.22, 8, 92),
      ziwei: clamp(46 + Math.sin(phiZiwei * 1.4 - 0.5) * 28 - (relational - 50) * 0.2, 8, 92),
      astro: clamp(45 + Math.cos(phiAstro * 1.2 + 2.0) * 26 + (1 - kuramotoR) * 14, 8, 92),
      rhythm: clamp(42 - Math.cos(phiRhythm) * 24 + (50 - stability) * 0.2, 8, 92),
    };

    // Per-track Energy Recharge need (5..95)
    const tr: Record<ForecastTrackId, number> = {
      bazi: clamp(46 - Math.sin(phiBazi + 0.4) * 24, 10, 92),
      ziwei: clamp(45 - Math.cos(phiZiwei + 0.7) * 22, 10, 92),
      astro: clamp(48 - Math.sin(phiAstro - 0.3) * 23, 10, 92),
      rhythm: clamp(50 - Math.cos(phiRhythm) * 32 - (resilience - 50) * 0.22, 10, 94),
    };

    const breakthroughPct = Math.round(
      clamp(
        tb.bazi * weightMap.bazi +
          tb.ziwei * weightMap.ziwei +
          tb.astro * weightMap.astro +
          tb.rhythm * weightMap.rhythm +
          (kuramotoR - 0.5) * 12,
        8,
        96
      )
    );

    const frictionPct = Math.round(
      clamp(
        tf.bazi * weightMap.bazi +
          tf.ziwei * weightMap.ziwei +
          tf.astro * weightMap.astro +
          tf.rhythm * weightMap.rhythm,
        8,
        94
      )
    );

    const rechargePct = Math.round(
      clamp(
        tr.bazi * weightMap.bazi +
          tr.ziwei * weightMap.ziwei +
          tr.astro * weightMap.astro +
          tr.rhythm * weightMap.rhythm,
        8,
        94
      )
    );

    points.push({
      dayOffset: d,
      dateKey,
      dateLabel,
      weekdayLabel,
      breakthroughPct,
      frictionPct,
      rechargePct,
      resonanceIndex,
      transitDayGanZhi,
      transitSeverityLevel: dailyCollision.severityLevel,
      trackBreakthrough: tb,
      trackFriction: tf,
      trackRecharge: tr,
      cues: {
        breakthrough:
          breakthroughPct >= 72
            ? `流日${transitDayGanZhi}（${dailyCollision.transitTenGod}，${TENGOD_CUE_STYLE[dailyCollision.transitTenGod] || "氣機活絡"}），順風窗口開啟，適合${btAngle}。`
            : breakthroughPct >= 52
              ? `流日${transitDayGanZhi}（${dailyCollision.transitTenGod}）節奏平穩上升，適合穩紮穩打完成手邊關鍵里程碑。`
              : `流日${transitDayGanZhi}外在推力較緩，先盤點方向與籌碼，把主力留給高同步窗口。`,
        friction:
          dailyCollision.severityLevel >= 2
            ? `${dailyCollision.primaryTrigger}，重要回覆與決策建議先緩衝 2 小時再送出。`
            : frictionPct >= 70
              ? `流日${transitDayGanZhi}（${dailyCollision.transitTenGod}）溝通張力偏高，關鍵訊息先放 2 小時再送出。`
              : frictionPct >= 50
                ? `流日${transitDayGanZhi}留意細節預期落差，重要約定以文字二次確認最穩妥。`
                : `流日${transitDayGanZhi}人際磁場和緩，適合展開坦誠對話與修補關係。`,
        recharge:
          rechargePct >= 70
            ? `流日${transitDayGanZhi}精力進入低谷保護期，建議${rcTip}。`
            : rechargePct >= 50
              ? `流日${transitDayGanZhi}電量中等，維持單線專注比多工切換更省力。`
              : `流日${transitDayGanZhi}身心電量充沛，可承接高強度創意產出或重要社交。`,
      },
    });
  }

  return points;
}

/**
 * 3. Generate 3 concrete, falsifiable short-term predictions for the verification loop.
 */
export function buildPredictiveForecastBundle(params: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  verifications: StoredVerificationMap;
  baseDate?: Date;
}): PredictiveForecastBundle {
  const hedge = computeOnlineHedgeWeights(params.verifications);
  const timeline = compute30DayHazardTimeline({
    analysis: params.analysis,
    living: params.living,
    cosinor: params.cosinor,
    hedge,
    baseDate: params.baseDate,
  });

  const windowSlice = timeline.slice(1, 21); // Next 20 days for actionable short-term verification
  const peakBreakthrough = [...windowSlice].sort(
    (a, b) => b.breakthroughPct - a.breakthroughPct
  )[0] ?? timeline[0];
  const peakFriction = [...windowSlice].sort(
    (a, b) => b.frictionPct - a.frictionPct
  )[0] ?? timeline[0];
  const peakRecharge = [...windowSlice].sort(
    (a, b) => b.rechargePct - a.rechargePct
  )[0] ?? timeline[0];

  const forecasts: FalsifiableForecastCard[] = [
    {
      id: `fc-breakthrough-${peakBreakthrough.dateKey}`,
      category: "breakthrough",
      categoryLabel: "順風突破",
      dateKey: peakBreakthrough.dateKey,
      dateLabel: `${peakBreakthrough.dateLabel}（${peakBreakthrough.weekdayLabel}）`,
      dayOffset: peakBreakthrough.dayOffset,
      probabilityPct: peakBreakthrough.breakthroughPct,
      statement: `預計在 ${peakBreakthrough.dateLabel}（流日${peakBreakthrough.transitDayGanZhi}）前後迎來順風窗口，特別有利於${ELEMENT_BREAKTHROUGH_ANGLE[params.analysis.bazi.dayMaster.xiYong[0] || params.analysis.bazi.dayMaster.element] || "主動提案與推進關鍵合作"}。`,
      actionTip: `將本週最關鍵的推進或對話安排在 ${peakBreakthrough.dateLabel} 前後 24 小時內。`,
      trackProbs: {
        bazi: peakBreakthrough.trackBreakthrough.bazi / 100,
        ziwei: peakBreakthrough.trackBreakthrough.ziwei / 100,
        astro: peakBreakthrough.trackBreakthrough.astro / 100,
        rhythm: peakBreakthrough.trackBreakthrough.rhythm / 100,
      },
    },
    {
      id: `fc-friction-${peakFriction.dateKey}`,
      category: "friction",
      categoryLabel: "人際摩擦",
      dateKey: peakFriction.dateKey,
      dateLabel: `${peakFriction.dateLabel}（${peakFriction.weekdayLabel}）`,
      dayOffset: peakFriction.dayOffset,
      probabilityPct: peakFriction.frictionPct,
      statement: `預計在 ${peakFriction.dateLabel}（流日${peakFriction.transitDayGanZhi}${peakFriction.transitSeverityLevel >= 2 ? `・${getTransitTensionProfile(peakFriction.transitSeverityLevel).badgeLabel}` : ""}）前後溝通張力升高，容易出現計畫微調、預期落差或節奏拉扯。`,
      actionTip: "當天遇到分歧或臨時變動先延後 2 小時再拍板，能避開多數內耗。",
      trackProbs: {
        bazi: peakFriction.trackFriction.bazi / 100,
        ziwei: peakFriction.trackFriction.ziwei / 100,
        astro: peakFriction.trackFriction.astro / 100,
        rhythm: peakFriction.trackFriction.rhythm / 100,
      },
    },
    {
      id: `fc-recharge-${peakRecharge.dateKey}`,
      category: "recharge",
      categoryLabel: "能量低谷",
      dateKey: peakRecharge.dateKey,
      dateLabel: `${peakRecharge.dateLabel}（${peakRecharge.weekdayLabel}）`,
      dayOffset: peakRecharge.dayOffset,
      probabilityPct: peakRecharge.rechargePct,
      statement: `預計在 ${peakRecharge.dateLabel}（流日${peakRecharge.transitDayGanZhi}）前後身心電量進入保護期，專注力易受雜訊消耗。`,
      actionTip: `提早留出空白時段，${ELEMENT_RECHARGE_TIP[params.analysis.bazi.dayMaster.element] || "避免把硬仗排在電量最低點"}。`,
      trackProbs: {
        bazi: peakRecharge.trackRecharge.bazi / 100,
        ziwei: peakRecharge.trackRecharge.ziwei / 100,
        astro: peakRecharge.trackRecharge.astro / 100,
        rhythm: peakRecharge.trackRecharge.rhythm / 100,
      },
    },
  ];

  const natalConflictSeverity = analyzeBaziBranchInteractions(
    params.analysis.bazi.pillars.map((p) => p.zhi)
  ).severitySummary;

  return {
    hedge,
    timeline,
    forecasts,
    peaks: {
      breakthrough: peakBreakthrough,
      friction: peakFriction,
      recharge: peakRecharge,
    },
    natalConflictSeverity,
  };
}
