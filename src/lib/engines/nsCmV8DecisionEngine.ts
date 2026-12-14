/**
 * NS-CM v8.0 Decision Intelligence Engine (v9.9 Experimental — Clean-Room MIT)
 *
 * Strictly isolated inside `/living-chart` Experimental Lab.
 * Zero mutation to classic ten-system engines (BaZi, ZiWei, Natal, Human Design, etc.).
 *
 * Synthesizes four verified open-source scientific paradigms (Clean-Room TypeScript):
 *   1. Adaptive Conformal Inference (ACI / Split Conformal) — inspired by `scikit-learn-contrib/MAPIE` & `valeman/pyconformal`
 *   2. Online Changepoint & Regime-Shift Detection (Page-Hinkley + ADWIN Hoeffding) — inspired by `online-ml/river` & `centre-borelli/ruptures`
 *   3. Contextual Multi-Armed Action Bandit (Contextual UCB1 + Beta-Bernoulli) — inspired by `fidelity/mabwiser`
 *   4. 6D Psychological Network & Expected-Influence Centrality — inspired by `SachaEpskamp/bootnet` & `KarolineHuth/easybgm`
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  BEHAVIOR_AXES,
  type AxisVector,
  type BehaviorAxisId,
  type BayesianLivingChartResult,
} from "@/lib/engines/computationalMetaphysicsEngine";
import type { DailyEmaEntry } from "@/lib/engines/dailyEmaPulseEngine";
import type { FrozenForecastBatch } from "@/lib/engines/forecastAuditLedger";
import { computeLifeLineOverlay } from "@/lib/engines/idiographicDynamicsEngine";
import { computeDempsterShaferFusion } from "@/lib/engines/neuroSymbolicLabEngine";
import { computeActiveInferenceCompass } from "@/lib/engines/activeInferenceCausalEngine";

export const NS_CM_V8_ENGINE_VERSION = "NS-CM-v8.0-conformal-cpd-bandit-network";
export const BANDIT_STORAGE_KEY = "genshu_nscm_v8_bandit_v1";

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function round3(val: number): number {
  return Math.round(val * 1000) / 1000;
}

/* ============================================================================
 * 1. ADAPTIVE CONFORMAL PREDICTION (MAPIE / ACI Clean-Room Implementation)
 * ========================================================================== */

export type ExchangeabilityStatus = "stable" | "drifting" | "cold_start";

export interface ConformalForecastBand {
  ruleCode: string;
  mode: "empirical_aci" | "prior_bootstrap";
  pointEstimate: number; // 0..100 composite living trajectory index
  lowerBound: number; // 0..100
  upperBound: number; // 0..100
  halfWidth: number; // quantile q_{1-alpha}
  targetCoveragePct: number; // e.g. 90
  effectiveAlpha: number; // ACI adapted alpha_t
  empiricalCoveragePct: number | null;
  calibrationCount: number;
  exchangeabilityStatus: ExchangeabilityStatus;
  statusLabel: string;
  plainSummary: string;
}

function splitConformalQuantile(residuals: number[], alpha: number): number {
  if (residuals.length === 0) return 14;
  const sorted = [...residuals].sort((a, b) => a - b);
  const n = sorted.length;
  const level = Math.min(1, Math.ceil((n + 1) * (1 - alpha)) / n);
  const idx = Math.min(n - 1, Math.max(0, Math.ceil(level * n) - 1));
  return sorted[idx];
}

/**
 * Computes distribution-free finite-sample Conformal Prediction intervals with
 * Adaptive Conformal Inference (ACI) step-size tracking for non-exchangeable streams.
 */
export function computeConformalForecastBand(
  living: BayesianLivingChartResult,
  emaEntries: DailyEmaEntry[] = [],
  forecastBatches: FrozenForecastBatch[] = [],
  targetAlpha = 0.1,
): ConformalForecastBand {
  const safeAlpha = clamp(targetAlpha, 0.05, 0.3);
  const targetCoveragePct = Math.round((1 - safeAlpha) * 100);

  // Composite point estimate from 6D posterior mean (0..100)
  const axisIds: BehaviorAxisId[] = ["O", "C", "E", "A", "S", "R"];
  const pointEstimate = round1(
    axisIds.reduce((acc, id) => acc + living.posteriorVector[id], 0) / axisIds.length,
  );

  // Gather ordered calibration residuals |y_t - y_hat_t| on 0..100 scale
  const residuals: number[] = [];

  // (A) From valid daily EMA entries compared against user's axis posterior baseline
  const validDaily = emaEntries
    .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  for (const entry of validDaily) {
    const observed = (entry.score - 1) * 25; // 1..5 -> 0..100
    const predicted = living.posteriorVector[entry.axis] ?? pointEstimate;
    residuals.push(Math.abs(observed - predicted));
  }

  // (B) From scored Frozen-Forecast Ledger items (scaled to 0..100)
  for (const batch of forecastBatches) {
    for (const item of batch.items) {
      if (item.outcome !== null) {
        residuals.push(Math.abs(item.outcome - item.predictedProb) * 100);
      }
    }
  }

  // Cold-start prior bootstrap when fewer than 4 real observations exist
  if (residuals.length < 4) {
    const meanStd =
      axisIds.reduce((acc, id) => acc + living.axes[id].posteriorStd, 0) / axisIds.length;
    const zFactor = safeAlpha <= 0.1 ? 1.645 : safeAlpha <= 0.2 ? 1.282 : 1.036;
    const bootstrapHalfWidth = round1(clamp(meanStd * zFactor * 1.15, 8, 28));
    const lowerBound = round1(clamp(pointEstimate - bootstrapHalfWidth, 0, 100));
    const upperBound = round1(clamp(pointEstimate + bootstrapHalfWidth, 0, 100));

    return {
      ruleCode: "CP-ACI-01",
      mode: "prior_bootstrap",
      pointEstimate,
      lowerBound,
      upperBound,
      halfWidth: bootstrapHalfWidth,
      targetCoveragePct,
      effectiveAlpha: round3(safeAlpha),
      empiricalCoveragePct: null,
      calibrationCount: residuals.length,
      exchangeabilityStatus: "cold_start",
      statusLabel: "先驗寬區間（待累積 ≥4 筆實測）",
      plainSummary: `目前累積 ${residuals.length} 筆實測殘差，先以六維後驗離散度推算 ${targetCoveragePct}% 保守信賴帶 [${lowerBound}, ${upperBound}]；累積 4 筆以上每日脈搏或凍結預言回填後，將自動切換為無分佈假設之自適應保形區間（ACI）。`,
    };
  }

  // Adaptive Conformal Inference (Gibbs & Candès 2021 / MAPIE ACI)
  const gamma = 0.05;
  let alphaT = safeAlpha;
  let coveredCount = 0;

  for (let t = 0; t < residuals.length; t++) {
    const history = t === 0 ? [residuals[0]] : residuals.slice(0, t);
    const qT = splitConformalQuantile(history, alphaT);
    const errT = residuals[t] > qT ? 1 : 0;
    if (errT === 0) coveredCount += 1;
    alphaT = clamp(alphaT + gamma * (safeAlpha - errT), 0.02, 0.35);
  }

  const halfWidth = round1(clamp(splitConformalQuantile(residuals, alphaT), 4, 38));
  const lowerBound = round1(clamp(pointEstimate - halfWidth, 0, 100));
  const upperBound = round1(clamp(pointEstimate + halfWidth, 0, 100));
  const empiricalCoveragePct = Math.round((coveredCount / residuals.length) * 100);

  const alphaDrift = Math.abs(alphaT - safeAlpha);
  const exchangeabilityStatus: ExchangeabilityStatus =
    alphaDrift >= 0.045 || empiricalCoveragePct < targetCoveragePct - 18
      ? "drifting"
      : "stable";

  const statusLabel =
    exchangeabilityStatus === "drifting"
      ? "節律飄移・區間已自動加寬"
      : "覆蓋率穩健・可交換性良好";

  const plainSummary =
    exchangeabilityStatus === "drifting"
      ? `近期實測誤差出現非平穩飄移（經驗覆蓋率 ${empiricalCoveragePct}%），ACI 演算法已將有效 α 動態調整為 ${round3(alphaT)}，自動展寬預測區間至 ±${halfWidth} 分以守住 ${targetCoveragePct}% 安全邊界。`
      : `根據 ${residuals.length} 筆真實殘差計算，目前預測經驗覆蓋率達 ${empiricalCoveragePct}%，在無須假設常態分佈下給出 [${lowerBound}, ${upperBound}]（±${halfWidth} 分）的有限樣本保形信賴帶。`;

  return {
    ruleCode: "CP-ACI-01",
    mode: "empirical_aci",
    pointEstimate,
    lowerBound,
    upperBound,
    halfWidth,
    targetCoveragePct,
    effectiveAlpha: round3(alphaT),
    empiricalCoveragePct,
    calibrationCount: residuals.length,
    exchangeabilityStatus,
    statusLabel,
    plainSummary,
  };
}

/* ============================================================================
 * 2. ONLINE CHANGEPOINT & REGIME-SHIFT DETECTION (river Page-Hinkley + ADWIN)
 * ========================================================================== */

export interface LifeLineRegimeShift {
  age: number;
  delta: number;
  direction: "upward" | "downward";
  dayunAligned: boolean;
  label: string;
}

export interface RegimeChangepointReport {
  ruleCode: string;
  sampleCount: number;
  emaShiftDetected: boolean;
  emaShiftDirection: "upward" | "downward" | "steady";
  emaShiftDateKey: string | null;
  pageHinkleyStat: number;
  adwinDelta: number;
  lifeLineShifts: LifeLineRegimeShift[];
  regimeVerdict: string;
  plainExplanation: string;
}

/**
 * Runs streaming Page-Hinkley test + ADWIN Hoeffding split-window check on daily EMA
 * and detects structural inflection points on the Life-Line x DaYun curve.
 */
export function detectLifeRegimeChangepoints(
  analysis: UnifiedAnalysisResponse,
  emaEntries: DailyEmaEntry[] = [],
  lifeLineScores: Record<number, number> = {},
): RegimeChangepointReport {
  const validDaily = emaEntries
    .filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));

  const values = validDaily.map((e) => (e.score - 1) * 25); // 0..100

  // (A) Streaming Page-Hinkley (two-sided: upward & downward mean shift)
  const deltaTolerance = 4.0;
  const thresholdLambda = 32.0;
  let runningMean = 0;
  let cumUp = 0;
  let minCumUp = 0;
  let cumDown = 0;
  let maxCumDown = 0;
  let maxPhStat = 0;
  let detectedIdx = -1;
  let detectedDir: "upward" | "downward" | "steady" = "steady";

  for (let i = 0; i < values.length; i++) {
    const x = values[i];
    runningMean = runningMean + (x - runningMean) / (i + 1);
    cumUp += x - runningMean - deltaTolerance;
    if (cumUp < minCumUp) minCumUp = cumUp;
    const upStat = cumUp - minCumUp;

    cumDown += x - runningMean + deltaTolerance;
    if (cumDown > maxCumDown) maxCumDown = cumDown;
    const downStat = maxCumDown - cumDown;

    if (upStat > maxPhStat) maxPhStat = upStat;
    if (downStat > maxPhStat) maxPhStat = downStat;

    if (i >= 3 && detectedIdx === -1) {
      if (upStat > thresholdLambda) {
        detectedIdx = i;
        detectedDir = "upward";
      } else if (downStat > thresholdLambda) {
        detectedIdx = i;
        detectedDir = "downward";
      }
    }
  }

  // (B) ADWIN-style split-window Hoeffding check (best split on >= 6 observations)
  let adwinDelta = 0;
  if (values.length >= 6) {
    for (let split = 3; split <= values.length - 3; split++) {
      const left = values.slice(0, split);
      const right = values.slice(split);
      const meanL = left.reduce((a, b) => a + b, 0) / left.length;
      const meanR = right.reduce((a, b) => a + b, 0) / right.length;
      const diff = Math.abs(meanR - meanL);
      const harmonicM = 1 / (1 / left.length + 1 / right.length);
      const epsCut = 50 * Math.sqrt((1 / (2 * harmonicM)) * Math.log(4 / 0.15));
      if (diff > adwinDelta) {
        adwinDelta = diff;
      }
      if (detectedIdx === -1 && diff > epsCut) {
        detectedIdx = split;
        detectedDir = meanR >= meanL ? "upward" : "downward";
      }
    }
  }

  const emaShiftDetected = detectedIdx !== -1;
  const emaShiftDateKey = emaShiftDetected ? validDaily[detectedIdx].dateKey : null;

  // (C) Life-Line x DaYun inflection point alignment
  const overlay = computeLifeLineOverlay(analysis, lifeLineScores);
  const lifeLineShifts: LifeLineRegimeShift[] = [];
  for (let i = 1; i < overlay.points.length; i++) {
    const prev = overlay.points[i - 1];
    const curr = overlay.points[i];
    const userDelta = curr.subjectiveScore - prev.subjectiveScore;
    const dayunDelta = curr.classicalScore - prev.classicalScore;
    if (Math.abs(userDelta) >= 12 || Math.abs(dayunDelta) >= 12) {
      const sameSign = (userDelta >= 0 && dayunDelta >= 0) || (userDelta <= 0 && dayunDelta <= 0);
      const direction: "upward" | "downward" = userDelta >= 0 ? "upward" : "downward";
      lifeLineShifts.push({
        age: curr.age,
        delta: Math.round(userDelta),
        direction,
        dayunAligned: sameSign,
        label: sameSign
          ? `${curr.age} 歲節點（體感與大運同向${direction === "upward" ? "抬升" : "轉折"}）`
          : `${curr.age} 歲節點（體感與大運反向分化）`,
      });
    }
  }

  let regimeVerdict = "狀態平穩・未檢出結構相變";
  let plainExplanation =
    "目前尚未累積足夠的每日脈搏序列（建議 ≥6 天），先以十年大運曲線標定關鍵轉折節點；累積打卡後，Page-Hinkley 與 ADWIN 演算法會即時偵測你的生活節律是否發生結構性換檔。";

  if (values.length >= 4) {
    if (emaShiftDetected) {
      regimeVerdict =
        detectedDir === "upward"
          ? `檢出正向相變拐點（${emaShiftDateKey}）`
          : `檢出低谷降載相變（${emaShiftDateKey}）`;
      plainExplanation =
        detectedDir === "upward"
          ? `Page-Hinkley 統計量達 ${round1(maxPhStat)}（視窗均值差 ${round1(adwinDelta)} 分），於 ${emaShiftDateKey} 檢出顯著正向狀態躍升，代表近期節律已脫離舊基準，可將探索權重適度放大。`
          : `Page-Hinkley 統計量達 ${round1(maxPhStat)}（視窗均值差 ${round1(adwinDelta)} 分），於 ${emaShiftDateKey} 檢出顯著負荷下移，這屬於結構性狀態切換而非單日雜訊，建議啟動防呆減載與能量回補。`;
    } else {
      regimeVerdict = "近況節律穩態・無突發相變";
      plainExplanation = `已掃描 ${values.length} 筆每日脈搏（Page-Hinkley 峰值 ${round1(maxPhStat)} < 門檻 ${thresholdLambda}），狀態波動維持在個人常態走廊內，適合按原定節奏穩定推進。`;
    }
  }

  return {
    ruleCode: "CPD-PH-02",
    sampleCount: values.length,
    emaShiftDetected,
    emaShiftDirection: detectedDir,
    emaShiftDateKey,
    pageHinkleyStat: round1(maxPhStat),
    adwinDelta: round1(adwinDelta),
    lifeLineShifts: lifeLineShifts.slice(0, 4),
    regimeVerdict,
    plainExplanation,
  };
}

/* ============================================================================
 * 3. CONTEXTUAL MULTI-ARMED ACTION BANDIT (MABWiser UCB1 + Beta-Bernoulli)
 * ========================================================================== */

export type BanditContextRegime = "tailwind" | "steady" | "high_tension";
export type BanditArmId =
  | "deep_solitude"
  | "somatic_reset"
  | "structured_review"
  | "ally_alignment"
  | "micro_experiment";

export interface BanditArmStats {
  trials: number;
  successes: number;
}

export type BanditStateStore = Record<
  BanditContextRegime,
  Record<BanditArmId, BanditArmStats>
>;

export interface BanditArmRecommendation {
  armId: BanditArmId;
  title: string;
  durationTag: string;
  actionCue: string;
  posteriorSuccessPct: number;
  ucbScore: number;
  trials: number;
  successes: number;
  isTopPick: boolean;
}

export interface ContextualBanditResult {
  ruleCode: string;
  contextRegime: BanditContextRegime;
  contextLabel: string;
  totalFeedbackCount: number;
  arms: BanditArmRecommendation[];
  topArm: BanditArmRecommendation;
  plainExplanation: string;
}

const BANDIT_ARM_META: Array<{
  armId: BanditArmId;
  title: string;
  durationTag: string;
  actionCue: string;
  regimeAffinity: Record<BanditContextRegime, number>;
  axisAffinity: BehaviorAxisId;
}> = [
  {
    armId: "deep_solitude",
    title: "深度獨處與低噪重整",
    durationTag: "25 分鐘單工",
    actionCue: "關閉通知 25 分鐘，只處理 1 件最高思考密度的核心問題，切斷外界情緒雜訊。",
    regimeAffinity: { tailwind: 0.56, steady: 0.64, high_tension: 0.71 },
    axisAffinity: "S",
  },
  {
    armId: "somatic_reset",
    title: "節律體能與呼吸降載",
    durationTag: "15 分鐘復原",
    actionCue: "先做 15 分鐘快走或 4-7-8 節律呼吸，把自律神經從高張力切換回理性基準。",
    regimeAffinity: { tailwind: 0.50, steady: 0.58, high_tension: 0.74 },
    axisAffinity: "S",
  },
  {
    armId: "structured_review",
    title: "結構化覆盤與優先級減法",
    durationTag: "15 分鐘清單",
    actionCue: "把本週待辦砍到只剩 3 件不可替代事項，其餘明確延後或取消，奪回秩序感。",
    regimeAffinity: { tailwind: 0.62, steady: 0.72, high_tension: 0.65 },
    axisAffinity: "C",
  },
  {
    armId: "ally_alignment",
    title: "關鍵夥伴對齊與邊界確認",
    durationTag: "1 通高價值對話",
    actionCue: "主動找 1 位核心合作者或信任對象對齊期待與底線，降低隱性猜測與摩擦成本。",
    regimeAffinity: { tailwind: 0.68, steady: 0.63, high_tension: 0.54 },
    axisAffinity: "A",
  },
  {
    armId: "micro_experiment",
    title: "低風險小步實驗",
    durationTag: "今日 1 個驗證",
    actionCue: "不等待完美方案，今天用最小成本送出 1 個原型、提案或試探訊息收集真實回饋。",
    regimeAffinity: { tailwind: 0.74, steady: 0.61, high_tension: 0.48 },
    axisAffinity: "O",
  },
];

export function createEmptyBanditState(): BanditStateStore {
  const emptyArms = (): Record<BanditArmId, BanditArmStats> => ({
    deep_solitude: { trials: 0, successes: 0 },
    somatic_reset: { trials: 0, successes: 0 },
    structured_review: { trials: 0, successes: 0 },
    ally_alignment: { trials: 0, successes: 0 },
    micro_experiment: { trials: 0, successes: 0 },
  });
  return {
    tailwind: emptyArms(),
    steady: emptyArms(),
    high_tension: emptyArms(),
  };
}

export function recordBanditFeedback(
  state: BanditStateStore,
  context: BanditContextRegime,
  armId: BanditArmId,
  helpful: boolean,
): BanditStateStore {
  const prev = state[context]?.[armId] ?? { trials: 0, successes: 0 };
  return {
    ...state,
    [context]: {
      ...state[context],
      [armId]: {
        trials: prev.trials + 1,
        successes: prev.successes + (helpful ? 1 : 0),
      },
    },
  };
}

export function inferBanditContextRegime(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
): { regime: BanditContextRegime; label: string } {
  const ds = computeDempsterShaferFusion(analysis);
  const compass = computeActiveInferenceCompass(analysis, livingVector);
  if (ds.conflictMassK > 0.35 || livingVector.S < 44) {
    return { regime: "high_tension", label: "高張力防禦窗" };
  }
  if (compass.pragmaticPct >= 55 && livingVector.E >= 52) {
    return { regime: "tailwind", label: "順風推進窗" };
  }
  return { regime: "steady", label: "穩態深耕窗" };
}

/**
 * Contextual UCB1 + Beta-Bernoulli posterior action recommender conditioned on
 * today's regime (tailwind / steady / high_tension) and 6D posterior profile.
 */
export function recommendContextualBanditAction(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
  store?: BanditStateStore,
): ContextualBanditResult {
  const safeStore = store ?? createEmptyBanditState();
  const { regime, label } = inferBanditContextRegime(analysis, livingVector);
  const ctxStats = safeStore[regime];

  const totalFeedbackCount = Object.values(ctxStats).reduce((acc, s) => acc + s.trials, 0);
  const explorationC = 0.32;

  const scored: BanditArmRecommendation[] = BANDIT_ARM_META.map((meta) => {
    const stat = ctxStats[meta.armId] ?? { trials: 0, successes: 0 };
    // Prior Beta(alpha0, beta0) calibrated by regime affinity + user's 6D axis score
    const axisBoost = ((livingVector[meta.axisAffinity] ?? 50) - 50) * 0.0022;
    const priorMean = clamp(meta.regimeAffinity[regime] + axisBoost, 0.35, 0.85);
    const priorStrength = 3.0;
    const alphaPost = priorMean * priorStrength + stat.successes;
    const betaPost = (1 - priorMean) * priorStrength + (stat.trials - stat.successes);
    const posteriorMean = alphaPost / (alphaPost + betaPost);

    // Contextual UCB1 exploration bonus
    const ucbBonus =
      explorationC * Math.sqrt(Math.log(totalFeedbackCount + 2) / (stat.trials + 1));
    const ucbScore = round3(posteriorMean + ucbBonus);

    return {
      armId: meta.armId,
      title: meta.title,
      durationTag: meta.durationTag,
      actionCue: meta.actionCue,
      posteriorSuccessPct: Math.round(posteriorMean * 100),
      ucbScore,
      trials: stat.trials,
      successes: stat.successes,
      isTopPick: false,
    };
  });

  scored.sort((a, b) => b.ucbScore - a.ucbScore);
  scored[0].isTopPick = true;

  const plainExplanation =
    totalFeedbackCount === 0
      ? `系統依今日「${label}」與你的六維活盤先驗，以 Contextual UCB1 推薦「${scored[0].title}」作為首選微行動；每次點選「有效／無感」都會即時更新本機 Beta 後驗，讓推薦越用越貼合你的真實體質。`
      : `已在「${label}」下累積 ${totalFeedbackCount} 次個人回饋；綜合後驗有效率與探索加權（UCB1），當前最值得優先執行的是「${scored[0].title}」（估計有效率 ${scored[0].posteriorSuccessPct}%）。`;

  return {
    ruleCode: "MAB-UCB-03",
    contextRegime: regime,
    contextLabel: label,
    totalFeedbackCount,
    arms: scored,
    topArm: scored[0],
    plainExplanation,
  };
}

/* ============================================================================
 * 4. 6D PSYCHOLOGICAL NETWORK & EXPECTED-INFLUENCE CENTRALITY (bootnet/easybgm)
 * ========================================================================== */

export interface NetworkNodeCentrality {
  axisId: BehaviorAxisId;
  label: string;
  score: number;
  expectedInfluence: number; // signed sum of incident regularized partial correlations
  strength: number; // absolute sum
  isKeystone: boolean;
}

export interface NetworkEdge {
  source: BehaviorAxisId;
  target: BehaviorAxisId;
  sourceLabel: string;
  targetLabel: string;
  weight: number; // regularized partial correlation in [-0.75, 0.75]
  kind: "reinforcing" | "tension";
}

export interface SixDimKeystoneNetwork {
  ruleCode: string;
  nodes: NetworkNodeCentrality[];
  edges: NetworkEdge[];
  keystoneNode: NetworkNodeCentrality;
  bottleneckEdge: NetworkEdge | null;
  networkDensityPct: number;
  plainSummary: string;
}

// Empirical Big-Five + Agency baseline partial-correlation skeleton
const BASE_PARTIAL_SKELETON: Array<[BehaviorAxisId, BehaviorAxisId, number]> = [
  ["O", "E", 0.34],
  ["O", "R", 0.42],
  ["O", "C", -0.18],
  ["C", "S", 0.38],
  ["C", "R", -0.24],
  ["C", "A", 0.22],
  ["E", "A", 0.31],
  ["E", "R", 0.36],
  ["E", "S", 0.25],
  ["A", "S", 0.29],
  ["S", "R", 0.21],
  ["A", "R", -0.19],
];

/**
 * Computes a personalized regularized 6x6 psychological network across the 6 Living-Chart axes
 * with Expected Influence (EI) centrality to pinpoint the #1 Keystone Leverage Axis.
 */
export function computeSixDimKeystoneNetwork(
  living: BayesianLivingChartResult,
): SixDimKeystoneNetwork {
  const vec = living.posteriorVector;
  const labelMap = Object.fromEntries(
    BEHAVIOR_AXES.map((a) => [a.id, a.label]),
  ) as Record<BehaviorAxisId, string>;

  // Modulate baseline partial correlations by individual posterior activation & convergence
  const allEdges: NetworkEdge[] = BASE_PARTIAL_SKELETON.map(([s, t, baseW]) => {
    const actS = (vec[s] - 50) / 50; // -1..1
    const actT = (vec[t] - 50) / 50;
    const sameSignBoost = actS * actT * 0.16;
    const gapTension = Math.abs(vec[s] - vec[t]) > 26 ? -0.09 : 0.04;
    // L1 glasso-style soft-thresholding shrinkage (lambda = 0.05)
    const raw = clamp(baseW + sameSignBoost + gapTension, -0.75, 0.75);
    const shrunk =
      Math.abs(raw) <= 0.05 ? 0 : round3(Math.sign(raw) * (Math.abs(raw) - 0.05));

    return {
      source: s,
      target: t,
      sourceLabel: labelMap[s],
      targetLabel: labelMap[t],
      weight: shrunk,
      kind: (shrunk >= 0 ? "reinforcing" : "tension") as "reinforcing" | "tension",
    };
  }).filter((e) => Math.abs(e.weight) >= 0.06);

  const axisIds: BehaviorAxisId[] = ["O", "C", "E", "A", "S", "R"];
  const nodes: NetworkNodeCentrality[] = axisIds.map((id) => {
    let ei = 0;
    let str = 0;
    for (const e of allEdges) {
      if (e.source === id || e.target === id) {
        ei += e.weight;
        str += Math.abs(e.weight);
      }
    }
    return {
      axisId: id,
      label: labelMap[id],
      score: Math.round(vec[id]),
      expectedInfluence: round3(ei),
      strength: round3(str),
      isKeystone: false,
    };
  });

  nodes.sort((a, b) => b.expectedInfluence - a.expectedInfluence);
  nodes[0].isKeystone = true;
  const keystoneNode = nodes[0];

  const tensionEdges = allEdges
    .filter((e) => e.weight < 0)
    .sort((a, b) => a.weight - b.weight);
  const bottleneckEdge = tensionEdges[0] ?? null;

  const sortedEdges = [...allEdges]
    .sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight))
    .slice(0, 8);

  const networkDensityPct = Math.round((allEdges.length / 15) * 100);

  const plainSummary = bottleneckEdge
    ? `在你的個人六維心理網路中，「${keystoneNode.label}」具有最高預期影響力（EI = ${keystoneNode.expectedInfluence >= 0 ? "+" : ""}${keystoneNode.expectedInfluence}），優先維護此軸能正向帶動整體活盤表現；同時「${bottleneckEdge.sourceLabel} ↔ ${bottleneckEdge.targetLabel}」呈現結構拉扯（${bottleneckEdge.weight}），建議為這條邊設下行為護欄。`
    : `在你的個人六維心理網路中，「${keystoneNode.label}」具有最高預期影響力（EI = +${keystoneNode.expectedInfluence}），六軸整體呈現正向協同結構，優先投入此樞紐軸即可獲得最大槓桿。`;

  return {
    ruleCode: "NET-EI-04",
    nodes,
    edges: sortedEdges,
    keystoneNode,
    bottleneckEdge,
    networkDensityPct,
    plainSummary,
  };
}
