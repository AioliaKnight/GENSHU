/**
 * GENSHU · 玄樞 — Deterministic Recursive Self-Improvement (RSI) Meta-Optimizer
 *
 * Strictly deterministic, zero-LLM, zero-Math.random() Level-2 self-training loop
 * for the Living-Chart 5-track predictive forecast system:
 *
 * - Level 0: Five real deterministic engines (BaZi, ZiWei, Astro, HD, Cosinor Rhythm)
 * - Level 1: Discounted Prequential Online Hedge adapts track weights w_t
 * - Level 2 (THIS ENGINE): Monitors out-of-sample Prequential Brier + 5-bin ECE and
 *   runs multi-generation Champion-Challenger meta-optimization over:
 *     (eta: learningRate, gamma: discountFactor, tau: logit temperature, delta: logit bias)
 *   with strict monotonic promotion gates + tail-holdout anti-overfitting validation.
 *
 * Cold-start honesty: with < 6 real verified outcomes, stays strictly at safe defaults
 * and never fabricates improvement or overfits tiny samples.
 */

import { clamp, fnv1a32 } from "../../utils/mathCore";
import type {
  ForecastTrackId,
  StoredVerificationMap,
} from "./predictiveForecastEngine";

export const RSI_ENGINE_VERSION = "rsi-meta-prequential-v1";
export const RSI_MIN_OBSERVATIONS = 6;

const RSI_TRACK_IDS: readonly ForecastTrackId[] = [
  "bazi",
  "astro",
  "hd",
  "ziwei",
  "rhythm",
];

export interface RsiMetaPolicy {
  /** Online Hedge learning rate eta in [0.6, 3.0] */
  learningRate: number;
  /** Exponential forgetting factor gamma in [0.80, 1.00] */
  discountFactor: number;
  /** Logit temperature scaling tau in [0.65, 1.85] (>1 softens overconfidence, <1 sharpens) */
  temperature: number;
  /** Logit base-rate bias delta in [-0.45, +0.45] */
  logitBias: number;
}

export const DEFAULT_RSI_META_POLICY: RsiMetaPolicy = {
  learningRate: 1.65,
  discountFactor: 0.96,
  temperature: 1.0,
  logitBias: 0.0,
};

export interface RsiObservation {
  id: string;
  recordedAt: string;
  outcomeY: number; // 1 = hit, 0.55 = partial, 0 = miss
  trackProbs: Record<ForecastTrackId, number>;
}

export interface RsiPolicyEvaluation {
  policy: RsiMetaPolicy;
  sampleCount: number;
  prequentialBrier: number;
  tailBrier: number;
  ece: number;
  compositeLoss: number;
  brierSkillPct: number;
}

export interface RsiGenerationRecord {
  generation: number;
  parentPolicy: RsiMetaPolicy;
  promotedPolicy: RsiMetaPolicy;
  brierBefore: number;
  brierAfter: number;
  eceBefore: number;
  eceAfter: number;
  lossReductionPct: number;
  fingerprint: string;
  rationale: string;
}

export interface RsiEvolutionReport {
  engineVersion: string;
  status: "observing" | "stable_champion" | "evolved";
  generation: number;
  sampleCount: number;
  minSamplesRequired: number;
  activePolicy: RsiMetaPolicy;
  baselineEval: RsiPolicyEvaluation | null;
  activeEval: RsiPolicyEvaluation | null;
  brierImprovementPct: number;
  eceImprovementPct: number;
  history: RsiGenerationRecord[];
  plainSummary: string;
}

function round3(v: number): number {
  return Math.round(v * 1000) / 1000;
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

/**
 * Applies temperature-scaled logit recalibration:
 *   p_cal = sigmoid(logit(p) / temperature + logitBias)
 * Identity when temperature === 1 and logitBias === 0.
 */
export function calibrateProbabilityLogit(
  prob: number,
  temperature = 1.0,
  logitBias = 0.0
): number {
  const p = clamp(prob, 0.02, 0.98);
  const safeTemp = clamp(temperature, 0.5, 2.5);
  const safeBias = clamp(logitBias, -0.6, 0.6);
  if (Math.abs(safeTemp - 1.0) < 1e-9 && Math.abs(safeBias) < 1e-9) {
    return clamp(p, 0.05, 0.95);
  }
  const logit = Math.log(p / (1 - p));
  const scaled = logit / safeTemp + safeBias;
  const calibrated = 1 / (1 + Math.exp(-scaled));
  return clamp(calibrated, 0.05, 0.95);
}

/**
 * Extracts chronologically ordered valid RSI observations from a verification map.
 */
export function extractRsiObservations(
  verifications: StoredVerificationMap,
  requiredEngineVersion?: string
): RsiObservation[] {
  const rows: RsiObservation[] = [];
  for (const [id, entry] of Object.entries(verifications)) {
    if (!entry || typeof entry.trackProbs?.hd !== "number") continue;
    if (requiredEngineVersion && entry.engineVersion !== requiredEngineVersion) continue;
    const outcomeY =
      entry.outcome === "hit" ? 1 : entry.outcome === "partial" ? 0.55 : 0;
    const trackProbs = Object.fromEntries(
      RSI_TRACK_IDS.map((tid) => [tid, clamp(entry.trackProbs[tid] ?? 0.5, 0.05, 0.95)])
    ) as Record<ForecastTrackId, number>;
    rows.push({
      id,
      recordedAt: entry.recordedAt || "",
      outcomeY,
      trackProbs,
    });
  }
  rows.sort((a, b) =>
    a.recordedAt === b.recordedAt
      ? a.id.localeCompare(b.id)
      : a.recordedAt.localeCompare(b.recordedAt)
  );
  return rows;
}

/**
 * Strictly out-of-sample (prequential) evaluation of a candidate meta-policy.
 * Zero look-ahead leakage: step t predicts using weights learned only from steps 0..t-1.
 */
export function evaluateMetaPolicyPrequential(
  observations: RsiObservation[],
  policy: RsiMetaPolicy
): RsiPolicyEvaluation {
  const n = observations.length;
  if (n === 0) {
    return {
      policy,
      sampleCount: 0,
      prequentialBrier: 0.25,
      tailBrier: 0.25,
      ece: 0,
      compositeLoss: 0.25,
      brierSkillPct: 0,
    };
  }

  const eta = clamp(policy.learningRate, 0.5, 3.5);
  const gamma = clamp(policy.discountFactor, 0.75, 1.0);
  const lossSum = Object.fromEntries(RSI_TRACK_IDS.map((id) => [id, 0])) as Record<
    ForecastTrackId,
    number
  >;

  const sqErrors: number[] = [];
  const bins = Array.from({ length: 5 }, () => ({ sumP: 0, sumY: 0, n: 0 }));

  for (const obs of observations) {
    const rawW = RSI_TRACK_IDS.map((id) => Math.exp(-eta * lossSum[id]));
    const sumW = rawW.reduce((a, b) => a + b, 0) || 1;
    let rawP = 0;
    for (let i = 0; i < RSI_TRACK_IDS.length; i++) {
      const id = RSI_TRACK_IDS[i];
      rawP += (rawW[i] / sumW) * obs.trackProbs[id];
    }
    const calP = calibrateProbabilityLogit(rawP, policy.temperature, policy.logitBias);
    const err = (calP - obs.outcomeY) ** 2;
    sqErrors.push(err);

    const binIdx = Math.min(4, Math.max(0, Math.floor(calP * 5)));
    bins[binIdx].sumP += calP;
    bins[binIdx].sumY += obs.outcomeY;
    bins[binIdx].n += 1;

    // Update track cumulative discounted losses AFTER observing outcomeY
    for (const id of RSI_TRACK_IDS) {
      const trackErr = (obs.trackProbs[id] - obs.outcomeY) ** 2;
      lossSum[id] = lossSum[id] * gamma + trackErr;
    }
  }

  const prequentialBrier = sqErrors.reduce((a, b) => a + b, 0) / n;
  const tailStart = n >= 10 ? Math.floor(n * 0.65) : 0;
  const tailSlice = sqErrors.slice(tailStart);
  const tailBrier = tailSlice.reduce((a, b) => a + b, 0) / Math.max(1, tailSlice.length);

  const ece = bins.reduce(
    (acc, b) =>
      b.n > 0 ? acc + (b.n / n) * Math.abs(b.sumP / b.n - b.sumY / b.n) : acc,
    0
  );
  // Gentle 1/n empirical-Bayes prior penalty toward DEFAULT_RSI_META_POLICY
  // prevents small-sample overfitting while vanishing cleanly as real sample count grows.
  const dEta = (policy.learningRate - DEFAULT_RSI_META_POLICY.learningRate) / 1.2;
  const dGamma = (policy.discountFactor - DEFAULT_RSI_META_POLICY.discountFactor) / 0.12;
  const dTemp = (policy.temperature - DEFAULT_RSI_META_POLICY.temperature) / 0.6;
  const dBias = (policy.logitBias - DEFAULT_RSI_META_POLICY.logitBias) / 0.35;
  const priorPenalty = (0.04 / Math.max(6, n)) * (dEta * dEta + dGamma * dGamma + dTemp * dTemp + dBias * dBias);
  const compositeLoss = 0.72 * prequentialBrier + 0.28 * ece + priorPenalty;
  const brierSkillPct = Math.round(((0.25 - prequentialBrier) / 0.25) * 100);

  return {
    policy,
    sampleCount: n,
    prequentialBrier: round3(prequentialBrier),
    tailBrier: round3(tailBrier),
    ece: round3(ece),
    compositeLoss: round3(compositeLoss),
    brierSkillPct,
  };
}

function describePolicyShift(prev: RsiMetaPolicy, next: RsiMetaPolicy): string {
  const parts: string[] = [];
  if (next.temperature > prev.temperature + 0.08) {
    parts.push("放寬把握度尺度以降低過度自信");
  } else if (next.temperature < prev.temperature - 0.08) {
    parts.push("收斂把握度尺度以強化有效訊號");
  }
  if (next.discountFactor < prev.discountFactor - 0.02) {
    parts.push("加速遺忘舊紀錄以更快跟上近期節奏轉換");
  } else if (next.discountFactor > prev.discountFactor + 0.02) {
    parts.push("拉長歷史記憶以穩定長期權重");
  }
  if (next.learningRate > prev.learningRate + 0.2) {
    parts.push("提高強弱軌道權重分化速度");
  } else if (next.learningRate < prev.learningRate - 0.2) {
    parts.push("放緩權重切換以減少短期雜訊波動");
  }
  if (Math.abs(next.logitBias - prev.logitBias) >= 0.08) {
    parts.push(
      next.logitBias > prev.logitBias
        ? "微幅上修基準機率補償保守偏誤"
        : "微幅下修基準機率補償樂觀偏誤"
    );
  }
  return parts.length > 0 ? parts.join("、") : "微調權重與機率校準參數";
}

function makePolicyFingerprint(gen: number, policy: RsiMetaPolicy, n: number): string {
  const raw = `G${gen}|n=${n}|eta=${policy.learningRate}|g=${policy.discountFactor}|t=${policy.temperature}|b=${policy.logitBias}`;
  return `RSI-${fnv1a32(raw).toString(16).toUpperCase().padStart(8, "0")}`;
}

/**
 * Multi-generation deterministic Recursive Self-Improvement cycle:
 * - Round 1: Coarse meta-policy tournament across (eta, gamma, temperature, logitBias)
 * - Rounds 2..maxRounds: Local coordinate refinement around the newly promoted champion
 * Each promotion strictly requires:
 *   1. Composite loss improvement >= threshold
 *   2. Non-degrading Prequential Brier
 *   3. Non-degrading holdout tail Brier (anti-overfitting gate when n >= 10)
 */
export function runRsiSelfTrainingCycle(
  observations: RsiObservation[],
  options: {
    initialPolicy?: RsiMetaPolicy;
    minSamples?: number;
    maxRounds?: number;
  } = {}
): RsiEvolutionReport {
  const minSamples = options.minSamples ?? RSI_MIN_OBSERVATIONS;
  const maxRounds = clamp(options.maxRounds ?? 3, 1, 5);
  const startPolicy = options.initialPolicy ?? DEFAULT_RSI_META_POLICY;

  if (observations.length < minSamples) {
    const remaining = minSamples - observations.length;
    return {
      engineVersion: RSI_ENGINE_VERSION,
      status: "observing",
      generation: 0,
      sampleCount: observations.length,
      minSamplesRequired: minSamples,
      activePolicy: { ...startPolicy },
      baselineEval: null,
      activeEval: null,
      brierImprovementPct: 0,
      eceImprovementPct: 0,
      history: [],
      plainSummary: `目前已累積 ${observations.length} 筆核對紀錄，再累積 ${remaining} 筆真實回饋後將啟動自我校準淘汰賽。`,
    };
  }

  const baselineEval = evaluateMetaPolicyPrequential(observations, startPolicy);
  let championEval = baselineEval;
  let generation = 0;
  const history: RsiGenerationRecord[] = [];
  const checkTailHoldout = observations.length >= 10;

  const tryPromoteCandidates = (
    candidates: RsiMetaPolicy[],
    minLossImprovement: number
  ): boolean => {
    let bestEval = championEval;
    for (const cand of candidates) {
      const ev = evaluateMetaPolicyPrequential(observations, cand);
      const improvesLoss = ev.compositeLoss <= bestEval.compositeLoss - minLossImprovement;
      const nonDegradingBrier = ev.prequentialBrier <= championEval.prequentialBrier + 1e-9;
      const tailSafe =
        !checkTailHoldout || ev.tailBrier <= championEval.tailBrier + 0.005;
      if (improvesLoss && nonDegradingBrier && tailSafe) {
        bestEval = ev;
      }
    }
    if (bestEval === championEval) return false;

    generation += 1;
    const lossReductionPct =
      championEval.compositeLoss > 1e-6
        ? Math.round(
            ((championEval.compositeLoss - bestEval.compositeLoss) /
              championEval.compositeLoss) *
              100
          )
        : 0;
    history.push({
      generation,
      parentPolicy: championEval.policy,
      promotedPolicy: bestEval.policy,
      brierBefore: championEval.prequentialBrier,
      brierAfter: bestEval.prequentialBrier,
      eceBefore: championEval.ece,
      eceAfter: bestEval.ece,
      lossReductionPct,
      fingerprint: makePolicyFingerprint(generation, bestEval.policy, observations.length),
      rationale: describePolicyShift(championEval.policy, bestEval.policy),
    });
    championEval = bestEval;
    return true;
  };

  // Round 1: Structured coarse tournament
  const coarseCandidates: RsiMetaPolicy[] = [];
  for (const learningRate of [0.9, 1.3, 1.65, 2.2, 2.8]) {
    for (const discountFactor of [0.85, 0.91, 0.96, 1.0]) {
      for (const temperature of [0.75, 0.9, 1.0, 1.2, 1.45, 1.75]) {
        for (const logitBias of [-0.25, 0, 0.25]) {
          coarseCandidates.push({
            learningRate,
            discountFactor,
            temperature,
            logitBias,
          });
        }
      }
    }
  }
  tryPromoteCandidates(coarseCandidates, 0.005);

  // Rounds 2..maxRounds: Recursive local coordinate refinement around current champion
  let stepEta = 0.25;
  let stepGamma = 0.03;
  let stepTemp = 0.12;
  let stepBias = 0.12;

  for (let round = 2; round <= maxRounds; round++) {
    const p = championEval.policy;
    const localCandidates: RsiMetaPolicy[] = [];
    for (const dEta of [-stepEta, 0, stepEta]) {
      for (const dGamma of [-stepGamma, 0, stepGamma]) {
        for (const dTemp of [-stepTemp, 0, stepTemp]) {
          for (const dBias of [-stepBias, 0, stepBias]) {
            if (dEta === 0 && dGamma === 0 && dTemp === 0 && dBias === 0) continue;
            localCandidates.push({
              learningRate: round2(clamp(p.learningRate + dEta, 0.6, 3.0)),
              discountFactor: round3(clamp(p.discountFactor + dGamma, 0.8, 1.0)),
              temperature: round2(clamp(p.temperature + dTemp, 0.65, 1.85)),
              logitBias: round2(clamp(p.logitBias + dBias, -0.45, 0.45)),
            });
          }
        }
      }
    }
    const promoted = tryPromoteCandidates(localCandidates, 0.0015);
    if (!promoted) break;
    stepEta *= 0.5;
    stepGamma *= 0.5;
    stepTemp *= 0.5;
    stepBias *= 0.5;
  }

  const brierImprovementPct =
    baselineEval.prequentialBrier > 1e-6
      ? Math.round(
          ((baselineEval.prequentialBrier - championEval.prequentialBrier) /
            baselineEval.prequentialBrier) *
            100
        )
      : 0;
  const eceImprovementPct =
    baselineEval.ece > 1e-6
      ? Math.round(((baselineEval.ece - championEval.ece) / baselineEval.ece) * 100)
      : 0;

  const status: RsiEvolutionReport["status"] =
    generation > 0 ? "evolved" : "stable_champion";

  const latestRationale = history[history.length - 1]?.rationale;
  const plainSummary =
    status === "evolved"
      ? `已完成第 ${generation} 代自我校準（依 ${observations.length} 筆真實核對）：${latestRationale}，預估誤差較基準降低 ${Math.max(0, brierImprovementPct)}%。`
      : `已依 ${observations.length} 筆真實核對完成自我檢驗，目前預設節律參數已為最佳狀態，暫無需更動。`;

  return {
    engineVersion: RSI_ENGINE_VERSION,
    status,
    generation,
    sampleCount: observations.length,
    minSamplesRequired: minSamples,
    activePolicy: championEval.policy,
    baselineEval,
    activeEval: championEval,
    brierImprovementPct,
    eceImprovementPct,
    history,
    plainSummary,
  };
}

/**
 * Convenience wrapper directly consuming Living-Chart's StoredVerificationMap.
 */
export function runRsiSelfTrainingFromVerifications(
  verifications: StoredVerificationMap,
  requiredEngineVersion?: string
): RsiEvolutionReport {
  const obs = extractRsiObservations(verifications, requiredEngineVersion);
  return runRsiSelfTrainingCycle(obs);
}
