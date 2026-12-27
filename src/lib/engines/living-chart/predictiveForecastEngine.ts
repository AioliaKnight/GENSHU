/**
 * 活盤五軌真引擎預測（2026-12-23 Lee 批准校準落地）
 *
 * 五軌皆為真引擎事件，不用種子相位：
 * 1. bazi   八字看今天的日子 — 流日干支 × 本命四柱刑沖合害
 * 2. astro  星星今天走到哪   — 真黃經流運日月水金火 × 本命七星相位
 * 3. hd     今天被接通的開關 — 人類圖流日閘門接通通道
 * 4. ziwei  這個月的底色     — 紫微流月四化落宮（月底色）＋流日宮位/日干四化（日節奏）
 *    流日口徑（2026-12-24，Lee 批准）：流月命宮起初一、逐日順行一宮；
 *    流日四化採當日日干（中州表）。與 iztro 公開口徑交叉驗證一致（測試 02.5）。
 *    閏月以農曆月絕對值計，流派差異（斗君法/飛星宮干）不混算，證據層標明。
 * 5. rhythm 你自己的節奏     — 打卡精力餘弦擬合；無打卡恆 50 平線明標未校準
 *
 * 校準：過去一年（365 天，不偷看未來）原始分算中心與波動，
 * cal = clamp(50 + 12 × clamp((raw − center)/sd, −3, +3), 5, 95)，五軌同一把尺。
 * 紫微離散階梯以眾數定心（普通月貼基準），其餘以平均定心。
 * 分數映射與校準皆為人定選擇，公開可稽核，非準度保證；準不準由記分本核對。
 *
 * 權重重置：舊四軌核對紀錄（缺 hd 軌）不沿用，歸零重記並明說。
 * 分類記分：順風／摩擦／回血各自累積核對、各自演化權重，不混總準度。
 * 星河一條主線（mainRiverPct，五軌合成）；五股光為證據層，點開才看。
 * 十脈交叉不當獨立看法（避免重複計算），只以共振指標呈現五軌一致程度。
 * 純函數、確定性、零 Math.random、零網路。
 */

import { Solar } from "lunar-typescript";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { clamp } from "../../utils/mathCore";
import { getTransitTensionProfile } from "../../data/siteWideLexiconDB";
import { toTraditionalDaoistText } from "../../data/daoistMetaphysicsDB";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryDayPillar,
  computeTransitNatalCollisions,
  type ConflictSeveritySummary,
} from "../baziInteractionsEngine";
import { getGeocentricLongitude } from "../natalChartEngine";
import { calculateHumanDesignTransits } from "../humanDesignEngine";
import { calculateZiWeiMonthlyHoroscope } from "../ziweiHoroscopeEngine";
import { ZIWEI_SIHUA_ZHONGZHOU } from "../classicalConstants";
import {
  evaluateCosinorAtDay,
  fitCosinorRhythm,
  type CosinorRhythmResult,
  type BayesianLivingChartResult,
} from "@/lib/engines/computationalMetaphysicsEngine";
import {
  computeMoodWeather,
  type MoodWeatherEntry,
} from "./dailyEmaPulseEngine";
import {
  calibrateProbabilityLogit,
  DEFAULT_RSI_META_POLICY,
  runRsiSelfTrainingFromVerifications,
  type RsiEvolutionReport,
  type RsiMetaPolicy,
} from "./rsiSelfTrainingEngine";

export const FORECAST_ENGINE_VERSION = "five-track-calibrated-v3-ziwei-daily-mood";
export const FORECAST_WEIGHT_RESET_NOTICE =
  "紫微看法升級為流月加流日、心情天氣新加入，舊分數歸零重記，不沿用。五種看法一開始一樣重要，誰準誰多說一點，由記分本決定。";

export type ForecastTrackId = "bazi" | "ziwei" | "astro" | "hd" | "rhythm";
export type ForecastCategoryId = "breakthrough" | "friction" | "recharge" | "mood";
export type VerificationOutcome = "hit" | "partial" | "miss";

export interface TrackWeightItem {
  id: ForecastTrackId;
  label: string;
  weightPct: number;
  /** 無核對紀錄時為 null，不顯示假準度 */
  accuracyPct: number | null;
  deltaPct: number;
}

export interface CategoryHedgeState {
  category: ForecastCategoryId;
  tracks: TrackWeightItem[];
  verifiedCount: number;
  /** 無核對紀錄時為 null */
  accuracyPct: number | null;
  brierScore: number | null;
}

export interface OnlineHedgeState {
  tracks: TrackWeightItem[];
  bestTrack: TrackWeightItem;
  verifiedCount: number;
  /** 無核對紀錄時為 null，不顯示假準度 */
  overallAccuracyPct: number | null;
  trimmedAccuracyPct: number | null;
  brierScore: number | null;
  /** 分類記分：三類各自權重與準度 */
  byCategory: Record<ForecastCategoryId, CategoryHedgeState>;
  /** 指數遺忘因子（預設 0.96，約 17 次核對半衰期），避免換運後舊誤差拖慢權重切換 */
  discountFactor: number;
  engineVersion: string;
  resetNotice: string;
  /** 舊四軌紀錄被歸零排除的筆數 */
  resetExcludedCount: number;
}

export interface TrackCalibration {
  id: ForecastTrackId;
  label: string;
  center: number;
  sd: number;
  centerKind: "mean" | "mode" | "flat";
  windowDays: number;
}

export interface ForecastDayPoint {
  dayOffset: number;
  dateKey: string;
  dateLabel: string;
  weekdayLabel: string;
  /** 一條主河：校準後五軌合成，畫面只看這條 */
  mainRiverPct: number;
  breakthroughPct: number;
  frictionPct: number;
  rechargePct: number;
  /** 心情天氣：摩擦反向與個人節奏合成，非診斷 */
  moodPct: number;
  /** 五軌意見一致程度 0..100（校準分離散度換算，非相位假同步） */
  resonanceIndex: number;
  transitDayGanZhi: string;
  transitSeverityLevel: 0 | 1 | 2 | 3;
  /** 校準後五軌分數，50 = 平常的一天 */
  trackScores: Record<ForecastTrackId, number>;
  trackBreakthrough: Record<ForecastTrackId, number>;
  trackFriction: Record<ForecastTrackId, number>;
  trackRecharge: Record<ForecastTrackId, number>;
  trackMood: Record<ForecastTrackId, number>;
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
  trackProbs: Record<ForecastTrackId, number>;
}

export interface StoredVerificationMap {
  [forecastId: string]: {
    outcome: VerificationOutcome;
    recordedAt: string;
    category?: ForecastCategoryId;
    engineVersion?: string;
    trackProbs: Partial<Record<ForecastTrackId, number>>;
  };
}

export interface PredictiveForecastBundle {
  hedge: OnlineHedgeState;
  /** Level-2 Deterministic RSI Meta-Optimizer evolution report (observing until >= 6 verifications) */
  rsi: RsiEvolutionReport;
  timeline: ForecastDayPoint[];
  forecasts: FalsifiableForecastCard[];
  peaks: Record<ForecastCategoryId, ForecastDayPoint>;
  natalConflictSeverity: ConflictSeveritySummary;
  calibration: TrackCalibration[];
  engineVersion: string;
  resetNotice: string;
}

export const FORECAST_TRACK_META: Array<{ id: ForecastTrackId; label: string }> = [
  { id: "bazi", label: "八字看今天的日子" },
  { id: "astro", label: "星星今天走到哪" },
  { id: "hd", label: "今天被接通的開關" },
  { id: "ziwei", label: "這個月與今天的宮位" },
  { id: "rhythm", label: "你自己的節奏" },
];
const TRACK_META = FORECAST_TRACK_META;
const CATEGORIES: ForecastCategoryId[] = ["breakthrough", "friction", "recharge", "mood"];
const WEEKDAYS_ZH = ["日", "一", "二", "三", "四", "五", "六"];
const CALIBRATION_WINDOW_DAYS = 365;
const TARGET_SD = 12;
const Z_CAP = 3;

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

function formatDateKey(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

/** 校準映射（公開公式）：50 基準、上下對稱、五軌同一把尺 */
export function calibrateTrackScore(raw: number, center: number, sd: number): number {
  if (!Number.isFinite(sd) || sd === 0) return 50;
  const z = clamp((raw - center) / sd, -Z_CAP, Z_CAP);
  return round1(clamp(50 + TARGET_SD * z, 5, 95));
}

export function trackCalibrationStats(
  values: number[],
  centerKind: "mean" | "mode"
): { center: number; sd: number } {
  const n = values.length || 1;
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
  if (centerKind === "mode") {
    const freq = new Map<number, number>();
    for (const v of values) freq.set(v, (freq.get(v) ?? 0) + 1);
    let mode = values[0] ?? 50;
    let best = 0;
    for (const [v, c] of freq) {
      if (c > best || (c === best && Math.abs(v - mean) < Math.abs(mode - mean))) {
        mode = v;
        best = c;
      }
    }
    return { center: mode, sd };
  }
  return { center: mean, sd };
}

function inferCategory(id: string, entry: StoredVerificationMap[string]): ForecastCategoryId | null {
  if (entry.category && CATEGORIES.includes(entry.category)) return entry.category;
  for (const c of CATEGORIES) if (id.startsWith(`fc-${c}-`)) return c;
  return null;
}

export const DEFAULT_HEDGE_DISCOUNT_FACTOR = 0.96;

function hedgeFromEntries(
  entries: Array<StoredVerificationMap[string]>,
  learningRate: number,
  discountFactor: number
): { tracks: TrackWeightItem[]; brierScore: number | null; trimmedBrier: number | null } {
  // Discounted Prequential Online Hedge: sort chronologically so each step predicts with
  // weights learned strictly from past observations (zero look-ahead bias), with exponential
  // forgetting (discountFactor) so life-regime / DaYun transitions adapt smoothly.
  const ordered = [...entries].sort((a, b) =>
    (a.recordedAt || "").localeCompare(b.recordedAt || "")
  );
  const gamma = clamp(discountFactor, 0.75, 1.0);
  const lossSum = Object.fromEntries(TRACK_META.map((t) => [t.id, 0])) as Record<ForecastTrackId, number>;
  const rawLossSum = Object.fromEntries(TRACK_META.map((t) => [t.id, 0])) as Record<ForecastTrackId, number>;
  const ensembleLosses: number[] = [];
  for (const item of ordered) {
    const y = item.outcome === "hit" ? 1 : item.outcome === "partial" ? 0.55 : 0;
    const rawPre = TRACK_META.map((t) => Math.exp(-learningRate * lossSum[t.id]));
    const totalPre = rawPre.reduce((a, b) => a + b, 0) || 1;
    let weightedP = 0;
    for (let i = 0; i < TRACK_META.length; i++) {
      const { id } = TRACK_META[i];
      const p = clamp(item.trackProbs[id] ?? 0.5, 0.05, 0.95);
      weightedP += (rawPre[i] / totalPre) * p;
      const sqErr = (p - y) ** 2;
      lossSum[id] = lossSum[id] * gamma + sqErr;
      rawLossSum[id] += sqErr;
    }
    ensembleLosses.push((weightedP - y) ** 2);
  }
  const raw = TRACK_META.map((t) => Math.exp(-learningRate * lossSum[t.id]));
  const total = raw.reduce((a, b) => a + b, 0) || 1;
  const uniform = Math.round(100 / TRACK_META.length);
  const tracks: TrackWeightItem[] = TRACK_META.map(({ id, label }, i) => {
    const weightPct = Math.round((raw[i] / total) * 100);
    return {
      id,
      label,
      weightPct,
      accuracyPct:
        ordered.length > 0
          ? Math.round(clamp((1 - rawLossSum[id] / ordered.length) * 100, 0, 100))
          : null,
      deltaPct: weightPct - uniform,
    };
  });
  const sumPct = tracks.reduce((a, t) => a + t.weightPct, 0);
  if (sumPct !== 100) {
    tracks[0].weightPct += 100 - sumPct;
    tracks[0].deltaPct = tracks[0].weightPct - uniform;
  }
  if (ordered.length === 0) return { tracks, brierScore: null, trimmedBrier: null };
  const brier = ensembleLosses.reduce((a, b) => a + b, 0) / ensembleLosses.length;
  let trimmed = brier;
  if (ensembleLosses.length >= 5) {
    const s = [...ensembleLosses].sort((a, b) => a - b).slice(1, -1);
    trimmed = s.reduce((a, b) => a + b, 0) / s.length;
  }
  return {
    tracks,
    brierScore: Number(brier.toFixed(3)),
    trimmedBrier: Number(trimmed.toFixed(3)),
  };
}

/**
 * 五軌權重：誰準誰多說一點。舊版紀錄（缺 hd 或引擎版本不同）歸零排除並明說筆數。
 * 分類記分：四類各自演化，並套用指數遺忘因子（預設 0.96）平滑適應換運或生活節奏轉折。
 */
export function computeOnlineHedgeWeights(
  verifications: StoredVerificationMap,
  learningRate = 1.65,
  discountFactor = DEFAULT_HEDGE_DISCOUNT_FACTOR
): OnlineHedgeState {
  const safeDiscount = clamp(discountFactor, 0.75, 1.0);
  const all = Object.entries(verifications);
  const current = all.filter(([, e]) => typeof e.trackProbs?.hd === "number" && e.engineVersion === FORECAST_ENGINE_VERSION);
  const resetExcludedCount = all.length - current.length;
  const entries = current.map(([, e]) => e);
  const overall = hedgeFromEntries(entries, learningRate, safeDiscount);

  const byCategory = Object.fromEntries(
    CATEGORIES.map((category) => {
      const catEntries = current
        .filter(([id, e]) => inferCategory(id, e) === category)
        .map(([, e]) => e);
      const h = hedgeFromEntries(catEntries, learningRate, safeDiscount);
      const state: CategoryHedgeState = {
        category,
        tracks: h.tracks,
        verifiedCount: catEntries.length,
        accuracyPct:
          h.brierScore === null ? null : Math.round(clamp((1 - h.brierScore) * 100, 0, 100)),
        brierScore: h.brierScore,
      };
      return [category, state];
    })
  ) as Record<ForecastCategoryId, CategoryHedgeState>;

  const sorted = [...overall.tracks].sort((a, b) => b.weightPct - a.weightPct);
  return {
    tracks: overall.tracks,
    bestTrack: sorted[0],
    verifiedCount: entries.length,
    overallAccuracyPct:
      overall.brierScore === null
        ? null
        : Math.round(clamp((1 - overall.brierScore) * 100, 0, 100)),
    trimmedAccuracyPct:
      overall.trimmedBrier === null
        ? null
        : Math.round(clamp((1 - overall.trimmedBrier) * 100, 0, 100)),
    brierScore: overall.brierScore,
    byCategory,
    discountFactor: safeDiscount,
    engineVersion: FORECAST_ENGINE_VERSION,
    resetNotice: FORECAST_WEIGHT_RESET_NOTICE,
    resetExcludedCount,
  };
}

interface RawDay {
  y: number;
  m: number;
  d: number;
  scores: Record<ForecastTrackId, number>;
  transitDayGanZhi: string;
  severityLevel: 0 | 1 | 2 | 3;
  tenGod: string;
  primaryTrigger: string;
}

const TONE_BASE: Record<string, number> = { jade: 65, gold: 60, indigo: 50, cinnabar: 40 };
const ASPECTS: Array<[number, number]> = [
  [0, 1],
  [60, 1],
  [120, 1],
  [90, -1],
  [180, -1],
];
const STEM_ELEMENT: Record<string, string> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const BRANCH_ELEMENT: Record<string, string> = {
  寅: "木", 卯: "木", 巳: "火", 午: "火", 辰: "土", 戌: "土",
  丑: "土", 未: "土", 申: "金", 酉: "金", 亥: "水", 子: "水",
};
const TENSE_CONJUNCTION_PLANETS = new Set(["Mars", "Saturn"]);
const TEN_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const TWELVE_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const BRANCH_CLASH_PAIR: Record<string, string> = {
  子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅",
  卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳",
};

/** 依六十甲子旬空口訣計算日柱空亡二支（純確定性算術，零依賴） */
export function computeXunKongBranches(ganZhi: string): [string, string] | null {
  if (!ganZhi || ganZhi.length < 2) return null;
  const sIdx = TEN_STEMS.indexOf(ganZhi.slice(0, 1));
  const bIdx = TWELVE_BRANCHES.indexOf(ganZhi.slice(1, 2));
  if (sIdx < 0 || bIdx < 0) return null;
  const xunStartBranch = (((bIdx - sIdx) % 12) + 12) % 12;
  const void1 = TWELVE_BRANCHES[(xunStartBranch + 10) % 12];
  const void2 = TWELVE_BRANCHES[(xunStartBranch + 11) % 12];
  return [void1, void2];
}

/**
 * 紫微流日（自寫，口徑公開）：流月命宮起初一、逐日順行一宮；
 * 流日四化採當日日干（中州表）。回傳流日宮位索引與四化星，
 * 供測試與 iztro 公開口徑交叉驗證（不抄碼）。
 */
export function computeZiWeiDailyTransit(params: {
  monthlyPalaceIndex: number;
  lunarDay: number;
  dayStem: string;
}): { dailyPalaceIndex: number; mutagens: [string, string, string, string] } {
  const dailyPalaceIndex = (((params.monthlyPalaceIndex + params.lunarDay - 1) % 12) + 12) % 12;
  const table = ZIWEI_SIHUA_ZHONGZHOU[params.dayStem] || ZIWEI_SIHUA_ZHONGZHOU["甲"];
  return { dailyPalaceIndex, mutagens: [table[0], table[1], table[2], table[3]] };
}

function buildRawScoreFn(params: {
  analysis: UnifiedAnalysisResponse;
  cosinor: CosinorRhythmResult;
  baseUtcMs: number;
}) {
  const { analysis, cosinor } = params;
  const natalPillars = analysis.bazi.pillars.slice(0, 4).map((p) => ({
    label: p.label,
    ganZhi: p.ganZhi,
  }));
  const natalGanZhiSet = new Set(natalPillars.map((p) => p.ganZhi));
  const natalMonthBranch = natalPillars[1]?.ganZhi.slice(1, 2) || "";
  const natalDayBranch = natalPillars[2]?.ganZhi.slice(1, 2) || "";
  const dayXunKong = computeXunKongBranches(natalPillars[2]?.ganZhi || "");
  const dayXunKongSet = new Set(dayXunKong ?? []);
  const xiYongSet = new Set<string>(analysis.bazi.dayMaster.xiYong ?? []);
  const jiShenSet = new Set<string>(analysis.bazi.dayMaster.jiShen ?? []);
  const natalPlanets = (analysis.natalChart?.planets ?? []).filter((p) =>
    ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"].includes(p.key)
  );
  const gender: "male" | "female" =
    analysis.bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）" ? "female" : "male";
  const ziweiByLunarYear = new Map<number, ReturnType<typeof calculateZiWeiMonthlyHoroscope>>();
  const ziweiSlots = (lunarYear: number) => {
    let hit = ziweiByLunarYear.get(lunarYear);
    if (!hit) {
      // 流月引擎只吃本命盤面 + 目標年；換年只換 targetYearInfo，不重排本命
      const ziweiForYear = {
        ...analysis.ziwei,
        targetYearInfo: {
          ...analysis.ziwei.targetYearInfo,
          year: lunarYear,
          yearlyStem: "",
        },
      };
      hit = calculateZiWeiMonthlyHoroscope(ziweiForYear, gender);
      ziweiByLunarYear.set(lunarYear, hit);
    }
    return hit;
  };

  return (utcMs: number): RawDay => {
    const dt = new Date(utcMs);
    const y = dt.getUTCFullYear();
    const m = dt.getUTCMonth() + 1;
    const d = dt.getUTCDate();
    const noonTaipei = new Date(Date.UTC(y, m - 1, d, 4, 0, 0));

    // 1. 八字流日真沖合 + 流月×流日雙層耦合 + 喜用／忌神 + 空亡／伏吟權重
    const lunar = Solar.fromYmd(y, m, d).getLunar();
    const gz = computeSexagenaryDayPillar(y, m, d);
    const monthGz = toTraditionalDaoistText(lunar.getMonthInGanZhiExact());
    const col = computeTransitNatalCollisions({
      natalPillars,
      dayMasterGan: analysis.bazi.dayMaster.gan,
      transitGanZhi: gz,
      transitLabel: "流日",
    });
    const stemEl = STEM_ELEMENT[gz.slice(0, 1)] || "";
    const branchEl = BRANCH_ELEMENT[gz.slice(1, 2)] || "";
    const xiYongBias =
      (xiYongSet.has(stemEl) ? 2.4 : jiShenSet.has(stemEl) ? -2.4 : 0) +
      (xiYongSet.has(branchEl) ? 3.6 : jiShenSet.has(branchEl) ? -3.6 : 0);

    // 流月慢波底色 + 流月×流日地支耦合 + 同沖疊加（月日共沖本命月/日支）
    const monthStemEl = STEM_ELEMENT[monthGz.slice(0, 1)] || "";
    const monthBranch = monthGz.slice(1, 2);
    const monthBranchEl = BRANCH_ELEMENT[monthBranch] || "";
    const dayBranch = gz.slice(1, 2);
    const monthBaseBias =
      (xiYongSet.has(monthStemEl) ? 0.9 : jiShenSet.has(monthStemEl) ? -0.9 : 0) +
      (xiYongSet.has(monthBranchEl) ? 1.5 : jiShenSet.has(monthBranchEl) ? -1.5 : 0);
    const monthDayIx = analyzeBaziBranchInteractions([monthBranch, dayBranch]);
    const monthDayClash = BRANCH_CLASH_PAIR[monthBranch] === dayBranch;
    const monthDayCoupling =
      (monthDayIx.harmonies.length > 0 ? 3.0 : 0) -
      (monthDayClash ? 4.5 : monthDayIx.severitySummary.maxLevel >= 2 ? 2.0 : 0);
    const doubleClashNatal =
      (BRANCH_CLASH_PAIR[monthBranch] === natalDayBranch && BRANCH_CLASH_PAIR[dayBranch] === natalDayBranch) ||
      (BRANCH_CLASH_PAIR[monthBranch] === natalMonthBranch && BRANCH_CLASH_PAIR[dayBranch] === natalMonthBranch)
        ? -4.0
        : 0;
    // 本命日柱空亡（虛浮收斂）與伏吟（同柱共振放大喜忌）
    const xunKongBias = dayXunKongSet.has(dayBranch) ? -2.0 : 0;
    const fuYinBias = natalGanZhiSet.has(gz)
      ? xiYongSet.has(branchEl) || xiYongSet.has(stemEl)
        ? 2.0
        : -3.5
      : 0;

    const bazi = clamp(
      54 +
        9 * col.harmonyCount -
        7 * col.severityLevel -
        3 * col.tensionCount +
        xiYongBias +
        monthBaseBias +
        monthDayCoupling +
        doubleClashNatal +
        xunKongBias +
        fuYinBias,
      5,
      95
    );

    // 2. 星盤真黃經相位（區分凶星合相張力與月亮 5° 緊容許度）
    let astroSum = 0;
    for (const body of ["Sun", "Moon", "Mercury", "Venus", "Mars"]) {
      const lon = getGeocentricLongitude(body, noonTaipei);
      const maxOrb = body === "Moon" ? 5 : 6;
      const bodyWeight = body === "Sun" || body === "Mars" ? 1.15 : body === "Moon" ? 0.85 : 1.0;
      for (const np of natalPlanets) {
        let diff = Math.abs((((lon - np.longitude) % 360) + 360) % 360);
        if (diff > 180) diff = 360 - diff;
        for (const [ang, baseSign] of ASPECTS) {
          const orb = Math.abs(diff - ang);
          if (orb <= maxOrb) {
            const sign =
              ang === 0 && (TENSE_CONJUNCTION_PLANETS.has(body) || TENSE_CONJUNCTION_PLANETS.has(np.key))
                ? -0.5
                : baseSign;
            astroSum += bodyWeight * sign * (1 - orb / maxOrb);
          }
        }
      }
    }
    const astro = clamp(50 + 6 * astroSum, 5, 95);

    // 3. 人類圖流日接通
    const tr = calculateHumanDesignTransits(analysis.humanDesign, noonTaipei);
    const hd = clamp(
      15 + 9 * tr.ephemeralChannels.length + 4 * tr.transitOnlyChannels.length + 2 * tr.newlyDefinedCenters.length,
      5,
      95
    );

    // 4. 紫微：流月月底色（55%）＋流日日節奏（45%）
    const slot = ziweiSlots(lunar.getYear()).months[Math.abs(lunar.getMonth()) - 1];
    const monthScore = slot
      ? clamp((TONE_BASE[slot.tone] ?? 50) + (slot.hitsNatalLu ? 8 : 0) - (slot.hitsNatalJi ? 8 : 0), 5, 95)
      : 50;
    let dailyScore = 50;
    if (slot) {
      const daily = computeZiWeiDailyTransit({
        monthlyPalaceIndex: slot.palaceIndex,
        lunarDay: lunar.getDay(),
        dayStem: gz.slice(0, 1),
      });
      const dailyPalace = analysis.ziwei.palaces[daily.dailyPalaceIndex];
      const natalLuPalace = analysis.ziwei.siHuaSummary.find((x) => x.mutagen === "祿")?.palace;
      const natalQuanPalace = analysis.ziwei.siHuaSummary.find((x) => x.mutagen === "權")?.palace;
      const natalKePalace = analysis.ziwei.siHuaSummary.find((x) => x.mutagen === "科")?.palace;
      const natalJiPalace = analysis.ziwei.siHuaSummary.find((x) => x.mutagen === "忌")?.palace;
      const starPalace = (star: string) =>
        analysis.ziwei.palaces.find((pl) =>
          pl.majorStars.filter((st) => !st.borrowed).concat(pl.minorStars).some((st) => st.name === star)
        )?.name;
      const lifePalaceName = analysis.ziwei.palaces.find((pl) => pl.name === "命宮")?.name;
      dailyScore = clamp(
        50 +
          (dailyPalace?.name === natalLuPalace ? 10 : 0) +
          (dailyPalace?.name === natalQuanPalace ? 5 : 0) +
          (dailyPalace?.name === natalKePalace ? 4 : 0) -
          (dailyPalace?.name === natalJiPalace ? 10 : 0) +
          (starPalace(daily.mutagens[0]) === natalLuPalace || starPalace(daily.mutagens[0]) === lifePalaceName ? 6 : 0) +
          (starPalace(daily.mutagens[1]) === lifePalaceName ? 3 : 0) +
          (starPalace(daily.mutagens[2]) === lifePalaceName ? 3 : 0) -
          (starPalace(daily.mutagens[3]) === natalJiPalace || starPalace(daily.mutagens[3]) === lifePalaceName ? 6 : 0),
        5,
        95
      );
    }
    const ziwei = clamp(0.55 * monthScore + 0.45 * dailyScore, 5, 95);

    // 5. 個人節奏：無打卡平線 50 明標未校準；有擬合才畫曲線（自動支援單頻／雙頻 Ridge Cosinor）
    let rhythm = 50;
    if (cosinor.status === "fitted" && (cosinor.amplitude > 0 || (cosinor.lunarHarmonic?.amplitude ?? 0) > 0)) {
      const dayOffset = Math.round((utcMs - params.baseUtcMs) / 86400000);
      rhythm = evaluateCosinorAtDay(cosinor, dayOffset);
    }

    return {
      y,
      m,
      d,
      scores: { bazi: round1(bazi), astro: round1(astro), hd: round1(hd), ziwei: round1(ziwei), rhythm: round1(rhythm) },
      transitDayGanZhi: gz,
      severityLevel: col.severityLevel,
      tenGod: col.transitTenGod,
      primaryTrigger: col.primaryTrigger,
    };
  };
}

export function compute30DayHazardTimeline(params: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  hedge: OnlineHedgeState;
  moodEntries?: MoodWeatherEntry[];
  rsiPolicy?: RsiMetaPolicy;
  baseDate?: Date;
}): { timeline: ForecastDayPoint[]; calibration: TrackCalibration[] } {
  const {
    analysis,
    cosinor,
    hedge,
    moodEntries = [],
    rsiPolicy = DEFAULT_RSI_META_POLICY,
    baseDate = new Date(),
  } = params;
  // 台北日界：以台北曆日為第 0 天
  const taipeiNow = new Date(baseDate.getTime() + 8 * 3600000);
  const baseUtcMs = Date.UTC(taipeiNow.getUTCFullYear(), taipeiNow.getUTCMonth(), taipeiNow.getUTCDate());
  const rawFn = buildRawScoreFn({ analysis, cosinor, baseUtcMs });

  // 二軸心情天氣閉環回饋（僅在 >= 3 筆真實打卡時啟動，零合成資料）
  const moodSummary = computeMoodWeather(moodEntries);
  const hasRealMoodLoop =
    moodSummary.status === "ready" &&
    moodSummary.valenceEma !== null &&
    moodSummary.arousalEma !== null;
  const moodValenceBaselinePct = hasRealMoodLoop ? clamp(moodSummary.valenceEma! * 100, 5, 95) : 50;
  const moodArousalBaselinePct = hasRealMoodLoop ? clamp(moodSummary.arousalEma! * 100, 5, 95) : 50;
  // 累積 >= 7 筆心情打卡時，額外擬合個人心情週期（單頻／雙頻 Cosinor）外推至 30 天
  const moodValenceCosinor =
    moodEntries.length >= 7
      ? fitCosinorRhythm(
          [...moodEntries]
            .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey) && Number.isFinite(e.valence))
            .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
            .map((e, idx) => {
              const tMs = Date.parse(`${e.dateKey}T00:00:00Z`);
              const dayIndex = Number.isFinite(tMs)
                ? Math.round((tMs - baseUtcMs) / 86400000)
                : idx;
              return { id: `m_${idx}`, dayIndex, energy: clamp(e.valence * 100, 5, 95) };
            }),
          7,
          moodValenceBaselinePct
        )
      : null;

  const calibRows: RawDay[] = [];
  for (let i = CALIBRATION_WINDOW_DAYS; i >= 1; i--) {
    calibRows.push(rawFn(baseUtcMs - i * 86400000));
  }
  const calibration: TrackCalibration[] = TRACK_META.map(({ id, label }) => {
    const values = calibRows.map((r) => r.scores[id]);
    if (id === "rhythm" && cosinor.status !== "fitted") {
      return { id, label, center: 50, sd: 0, centerKind: "flat" as const, windowDays: CALIBRATION_WINDOW_DAYS };
    }
    const kind = "mean" as const;
    const { center, sd } = trackCalibrationStats(values, kind);
    return {
      id,
      label,
      center: round1(center),
      sd: round1(sd),
      centerKind: kind as "mean" | "mode",
      windowDays: CALIBRATION_WINDOW_DAYS,
    };
  });
  const calibMap = Object.fromEntries(calibration.map((c) => [c.id, c])) as Record<
    ForecastTrackId,
    TrackCalibration
  >;

  const hasFittedRhythm =
    cosinor.status === "fitted" &&
    (cosinor.amplitude > 0 || (cosinor.lunarHarmonic?.amplitude ?? 0) > 0);
  const activeTrackIds: ForecastTrackId[] = hasFittedRhythm
    ? TRACK_META.map((t) => t.id)
    : TRACK_META.filter((t) => t.id !== "rhythm").map((t) => t.id);

  const weightOf = (category: ForecastCategoryId) => {
    const map = {} as Record<ForecastTrackId, number>;
    let activeSum = 0;
    for (const t of hedge.byCategory[category].tracks) {
      const w = !hasFittedRhythm && t.id === "rhythm" ? 0 : t.weightPct;
      map[t.id] = w;
      activeSum += w;
    }
    const denom = activeSum > 0 ? activeSum : activeTrackIds.length;
    for (const { id } of TRACK_META) {
      map[id] = activeSum > 0 ? map[id] / denom : activeTrackIds.includes(id) ? 1 / denom : 0;
    }
    return map;
  };
  const wBreak = weightOf("breakthrough");
  const wFriction = weightOf("friction");
  const wRecharge = weightOf("recharge");
  const wMood = weightOf("mood");

  const dmElement = analysis.bazi.dayMaster.element || "木";
  const xiYongPrimary = analysis.bazi.dayMaster.xiYong[0] || dmElement;
  const btAngle = ELEMENT_BREAKTHROUGH_ANGLE[xiYongPrimary] || ELEMENT_BREAKTHROUGH_ANGLE[dmElement];
  const rcTip = ELEMENT_RECHARGE_TIP[dmElement] || ELEMENT_RECHARGE_TIP["水"];

  const timeline: ForecastDayPoint[] = [];
  for (let d = 0; d < 30; d++) {
    const raw = rawFn(baseUtcMs + d * 86400000);
    const trackScores = Object.fromEntries(
      TRACK_META.map(({ id }) => [
        id,
        calibrateTrackScore(raw.scores[id], calibMap[id].center, calibMap[id].sd),
      ])
    ) as Record<ForecastTrackId, number>;
    const inverse = Object.fromEntries(
      TRACK_META.map(({ id }) => [id, round1(100 - trackScores[id])])
    ) as Record<ForecastTrackId, number>;

    const weighted = (vals: Record<ForecastTrackId, number>, w: Record<ForecastTrackId, number>) =>
      TRACK_META.reduce((acc, { id }) => acc + vals[id] * w[id], 0);
    const applyRsiCal = (rawPct: number) =>
      Math.round(
        calibrateProbabilityLogit(rawPct / 100, rsiPolicy.temperature, rsiPolicy.logitBias) * 100
      );
    const breakthroughPct = applyRsiCal(clamp(weighted(trackScores, wBreak), 5, 95));
    const frictionPct = applyRsiCal(clamp(weighted(inverse, wFriction), 5, 95));
    // 回血：有打卡擬合時以個人節奏為主（50%），未打卡時避免恆 50 平線稀釋四條真實軌；
    // 若有真實二軸心情打卡（>=3 筆），將喚醒疲勞度 (100 - arousal) 以狀態空間指數衰減閉環回饋至近期回血需求。
    const baseRecharge = hasFittedRhythm
      ? 0.5 * inverse.rhythm + 0.5 * weighted(inverse, wRecharge)
      : weighted(inverse, wRecharge);
    const horizonDecay = Math.exp(-d / 5);
    const arousalBlendW = hasRealMoodLoop ? 0.3 * horizonDecay : 0;
    const rechargePct = applyRsiCal(
      clamp(
        (1 - arousalBlendW) * baseRecharge + arousalBlendW * (100 - moodArousalBaselinePct),
        5,
        95
      )
    );
    // 心情天氣：摩擦越低、個人節奏越穩，心情越晴；若有真實二軸效價打卡（>=3 筆），近期以 EMA 回饋，
    // 滿 7 筆以上進一步疊加個人心情週期曲線外推；非診斷、非諮商。
    const baseMood = hasFittedRhythm
      ? 0.5 * (100 - frictionPct) + 0.25 * weighted(trackScores, wMood) + 0.25 * trackScores.rhythm
      : 0.55 * (100 - frictionPct) + 0.45 * weighted(trackScores, wMood);
    const projectedMoodSignal =
      moodValenceCosinor && moodValenceCosinor.status === "fitted"
        ? 0.6 * moodValenceBaselinePct + 0.4 * evaluateCosinorAtDay(moodValenceCosinor, d)
        : moodValenceBaselinePct;
    const moodBlendW = hasRealMoodLoop
      ? moodValenceCosinor?.status === "fitted"
        ? 0.2 + 0.2 * horizonDecay
        : 0.35 * horizonDecay
      : 0;
    const moodPct = applyRsiCal(
      clamp((1 - moodBlendW) * baseMood + moodBlendW * projectedMoodSignal, 5, 95)
    );
    // 共振一致性只計活躍真軌，避免未打卡平線 50 人工拉低離散度
    const vals = activeTrackIds.map((id) => trackScores[id]);
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length);
    const resonanceIndex = Math.round(clamp(100 - 2.5 * sd, 0, 100));
    const weekday = new Date(Date.UTC(raw.y, raw.m - 1, raw.d)).getUTCDay();

    timeline.push({
      dayOffset: d,
      dateKey: formatDateKey(raw.y, raw.m, raw.d),
      dateLabel: `${raw.m}/${raw.d}`,
      weekdayLabel: `週${WEEKDAYS_ZH[weekday]}`,
      mainRiverPct: breakthroughPct,
      breakthroughPct,
      frictionPct,
      rechargePct,
      moodPct,
      resonanceIndex,
      transitDayGanZhi: raw.transitDayGanZhi,
      transitSeverityLevel: raw.severityLevel,
      trackScores,
      trackBreakthrough: trackScores,
      trackFriction: inverse,
      trackRecharge: inverse,
      trackMood: trackScores,
      cues: {
        breakthrough:
          breakthroughPct >= 62
            ? `這天比平常順，適合${btAngle}。`
            : breakthroughPct >= 50
              ? "節奏平穩，穩紮穩打完成手邊重要的事。"
              : "外在推力較緩，先盤點方向，把力氣留給較順的日子。",
        friction:
          raw.severityLevel >= 2
            ? `${raw.primaryTrigger}，重要回覆先緩一緩再送出。`
            : frictionPct >= 62
              ? "溝通容易擦槍，關鍵訊息先放兩小時再送出。"
              : frictionPct >= 50
                ? "留意預期落差，重要約定用文字再確認一次。"
                : "人際磁場和緩，適合坦誠對話與修補關係。",
        mood:
          moodPct >= 62
            ? "心情天氣偏晴，適合把想說的話好好說完。"
            : moodPct >= 50
              ? "心情多雲，給自己留一點空白，不用硬撐晴天。"
              : "心情偏陰，先照顧睡眠與吃飯；若持續低落，請撥 1925 安心專線聊聊。",
        recharge:
          rechargePct >= 62
            ? `電量進入保護期，建議${rcTip}。`
            : rechargePct >= 50
              ? "電量中等，單線專注比多工切換更省力。"
              : "身心電量充沛，可承接高強度產出或重要社交。",
      },
    });
  }
  return { timeline, calibration };
}

const bundleCache = new WeakMap<object, { key: string; bundle: PredictiveForecastBundle }>();

export function buildPredictiveForecastBundle(params: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  verifications: StoredVerificationMap;
  moodEntries?: MoodWeatherEntry[];
  baseDate?: Date;
}): PredictiveForecastBundle {
  // 同日同輸入快取（以台北曆日、完整單/雙頻 Cosinor 與心情打卡摘要為鍵）
  const base = params.baseDate ?? new Date();
  const taipeiNow = new Date(base.getTime() + 8 * 3600000);
  const dayKey = formatDateKey(
    taipeiNow.getUTCFullYear(),
    taipeiNow.getUTCMonth() + 1,
    taipeiNow.getUTCDate()
  );
  const lh = params.cosinor.lunarHarmonic;
  const cosKey = `${params.cosinor.status}:${params.cosinor.mesor}:${params.cosinor.amplitude}:${params.cosinor.acrophaseRad}:${params.cosinor.periodDays}:${lh ? `${lh.amplitude}:${lh.acrophaseRad}` : "none"}`;
  const moodKey = params.moodEntries?.length
    ? `${params.moodEntries.length}:${params.moodEntries[params.moodEntries.length - 1]?.dateKey}:${params.moodEntries[params.moodEntries.length - 1]?.valence}:${params.moodEntries[params.moodEntries.length - 1]?.arousal}`
    : "0";
  const key = `${dayKey}|${JSON.stringify(params.verifications)}|${JSON.stringify(params.living.posteriorVector)}|${cosKey}|${moodKey}`;
  const hit = bundleCache.get(params.analysis);
  if (hit && hit.key === key) return hit.bundle;
  const bundle = buildPredictiveForecastBundleUncached(params);
  bundleCache.set(params.analysis, { key, bundle });
  return bundle;
}

function buildPredictiveForecastBundleUncached(params: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  verifications: StoredVerificationMap;
  moodEntries?: MoodWeatherEntry[];
  baseDate?: Date;
}): PredictiveForecastBundle {
  // Level-2 Recursive Self-Improvement: optimize (eta, gamma, temperature, logitBias)
  // strictly prequentially once >= 6 real verifications accumulate.
  const rsi = runRsiSelfTrainingFromVerifications(
    params.verifications,
    FORECAST_ENGINE_VERSION
  );
  const hedge = computeOnlineHedgeWeights(
    params.verifications,
    rsi.activePolicy.learningRate,
    rsi.activePolicy.discountFactor
  );
  const { timeline, calibration } = compute30DayHazardTimeline({
    analysis: params.analysis,
    living: params.living,
    cosinor: params.cosinor,
    hedge,
    moodEntries: params.moodEntries,
    rsiPolicy: rsi.activePolicy,
    baseDate: params.baseDate,
  });

  const windowSlice = timeline.slice(1, 21);
  const peakOf = (key: "breakthroughPct" | "frictionPct" | "rechargePct" | "moodPct") =>
    [...windowSlice].sort((a, b) => b[key] - a[key])[0] ?? timeline[0];
  const peaks = {
    breakthrough: peakOf("breakthroughPct"),
    friction: peakOf("frictionPct"),
    recharge: peakOf("rechargePct"),
    mood: peakOf("moodPct"),
  };
  const probs = (day: ForecastDayPoint, cat: ForecastCategoryId) =>
    Object.fromEntries(
      TRACK_META.map(({ id }) => [
        id,
        (cat === "breakthrough" ? day.trackBreakthrough[id] : cat === "friction" ? day.trackFriction[id] : cat === "mood" ? day.trackMood[id] : day.trackRecharge[id]) / 100,
      ])
    ) as Record<ForecastTrackId, number>;

  const forecasts: FalsifiableForecastCard[] = [
    {
      id: `fc-breakthrough-${peaks.breakthrough.dateKey}`,
      category: "breakthrough",
      categoryLabel: "順風突破",
      dateKey: peaks.breakthrough.dateKey,
      dateLabel: `${peaks.breakthrough.dateLabel}（${peaks.breakthrough.weekdayLabel}）`,
      dayOffset: peaks.breakthrough.dayOffset,
      probabilityPct: peaks.breakthrough.breakthroughPct,
      statement: `預計 ${peaks.breakthrough.dateLabel} 前後比平常順，適合${ELEMENT_BREAKTHROUGH_ANGLE[params.analysis.bazi.dayMaster.xiYong[0] || params.analysis.bazi.dayMaster.element] || "主動提案與推進關鍵合作"}。事前寫死，事後攤開核對。`,
      actionTip: `把最關鍵的推進或對話安排在 ${peaks.breakthrough.dateLabel} 前後一天。`,
      trackProbs: probs(peaks.breakthrough, "breakthrough"),
    },
    {
      id: `fc-friction-${peaks.friction.dateKey}`,
      category: "friction",
      categoryLabel: "人際摩擦",
      dateKey: peaks.friction.dateKey,
      dateLabel: `${peaks.friction.dateLabel}（${peaks.friction.weekdayLabel}）`,
      dayOffset: peaks.friction.dayOffset,
      probabilityPct: peaks.friction.frictionPct,
      statement: `預計 ${peaks.friction.dateLabel} 前後溝通張力升高，容易出現計畫微調或預期落差${peaks.friction.transitSeverityLevel >= 2 ? `（${getTransitTensionProfile(peaks.friction.transitSeverityLevel).badgeLabel}）` : ""}。事前寫死，事後攤開核對。`,
      actionTip: "當天遇到分歧先延後兩小時再拍板，能避開多數內耗。",
      trackProbs: probs(peaks.friction, "friction"),
    },
    {
      id: `fc-recharge-${peaks.recharge.dateKey}`,
      category: "recharge",
      categoryLabel: "能量低谷",
      dateKey: peaks.recharge.dateKey,
      dateLabel: `${peaks.recharge.dateLabel}（${peaks.recharge.weekdayLabel}）`,
      dayOffset: peaks.recharge.dayOffset,
      probabilityPct: peaks.recharge.rechargePct,
      statement: `預計 ${peaks.recharge.dateLabel} 前後身心電量進入保護期，專注力易受雜訊消耗。事前寫死，事後攤開核對。`,
      actionTip: `提早留出空白時段，${ELEMENT_RECHARGE_TIP[params.analysis.bazi.dayMaster.element] || "避免把硬仗排在電量最低點"}。`,
      trackProbs: probs(peaks.recharge, "recharge"),
    },
    {
      id: `fc-mood-${peaks.mood.dateKey}`,
      category: "mood",
      categoryLabel: "心情天氣",
      dateKey: peaks.mood.dateKey,
      dateLabel: `${peaks.mood.dateLabel}（${peaks.mood.weekdayLabel}）`,
      dayOffset: peaks.mood.dayOffset,
      probabilityPct: peaks.mood.moodPct,
      statement: `預計 ${peaks.mood.dateLabel} 前後心情天氣偏晴，摩擦較低、節奏較穩。事前寫死，事後攤開核對；這是節奏整理，不是診斷。`,
      actionTip: "把想好好說的話、想見的人，排在心情偏晴的日子。",
      trackProbs: probs(peaks.mood, "mood"),
    },
  ];

  return {
    hedge,
    rsi,
    timeline,
    forecasts,
    peaks,
    natalConflictSeverity: analyzeBaziBranchInteractions(
      params.analysis.bazi.pillars.map((p) => p.zhi)
    ).severitySummary,
    calibration,
    engineVersion: FORECAST_ENGINE_VERSION,
    resetNotice: FORECAST_WEIGHT_RESET_NOTICE,
  };
}
