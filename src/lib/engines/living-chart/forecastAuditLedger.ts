/**
 * NS-CM v7.0 Frozen-Forecast Verification Ledger & Brier Calibration Engine (v8.9 Experimental)
 *
 * Strictly isolated inside `/living-chart` Experimental Lab.
 * Inspired by `shani8dev/jyotish-engine` (`kundali_verify.py`) and proper scoring rules:
 * Freezes concrete monthly/solar-term forecasts with a deterministic hash fingerprint BEFORE
 * events occur, then lets the user score real outcomes afterwards to compute Brier Score &
 * Brier Skill Score (BSS) against a 0.25 coin-flip baseline.
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "./computationalMetaphysicsEngine";
import { fnv1a32 } from "../../utils/mathCore";
import {
  computeDempsterShaferFusion,
  computeElementFlowAndYongShen,
} from "./neuroSymbolicLabEngine";

export type ForecastOutcomeScore = 1 | 0.5 | 0;

export interface FrozenForecastItem {
  id: string;
  ruleCode: string;
  domainLabel: string;
  statement: string;
  observableCue: string;
  predictedProb: number; // 0.25 .. 0.85
  outcome: ForecastOutcomeScore | null;
}

export interface FrozenForecastBatch {
  batchId: string;
  monthKey: string; // YYYY-MM
  frozenAt: string; // ISO timestamp
  fingerprint: string; // Deterministic FNV-1a hex hash
  items: FrozenForecastItem[];
}

export interface BrierCalibrationSummary {
  totalScored: number;
  brierScore: number | null; // 0.000 (perfect) .. 1.000; coin-flip baseline = 0.250
  brierSkillScorePct: number | null; // > 0% beats random baseline
  /** Expected Calibration Error (ECE, 0.000..1.000) across probability bins */
  expectedCalibrationError: number | null;
  calibrationLabel: string;
  plainExplanation: string;
}

/** Deterministic FNV-1a 32-bit hash for tamper-evident local freeze fingerprint */
export function computeFreezeFingerprint(payload: string): string {
  return `GS-${fnv1a32(payload).toString(16).toUpperCase().padStart(8, "0")}`;
}

function clampProb(p: number): number {
  return Number(Math.max(0.3, Math.min(0.82, p)).toFixed(2));
}

/**
 * Generate 3 concrete, falsifiable monthly forecast claims bound to classical rule codes.
 */
export function generateMonthlyForecastDraft(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
  monthKey: string,
): FrozenForecastItem[] {
  const ds = computeDempsterShaferFusion(analysis);
  const bazi = computeElementFlowAndYongShen(analysis);

  const pAction = clampProb(0.45 + (livingVector.E - 50) * 0.005 + (1 - ds.conflictMassK) * 0.14);
  const pTension = clampProb(0.38 + ds.conflictMassK * 0.34 + (50 - livingVector.S) * 0.004);
  const pBreakthrough = clampProb(0.42 + (livingVector.O - 50) * 0.005 + (livingVector.C - 50) * 0.003);

  return [
    {
      id: `${monthKey}-f1`,
      ruleCode: "BZ-YS-014",
      domainLabel: "職涯與專案推進",
      statement:
        pAction >= 0.58
          ? "本月在既有主線專案上會出現明顯推進窗口，主動發起溝通或提案更容易拿到正向回應。"
          : "本月外部決策節奏偏慢，專案容易遇到反覆確認或排程延後，適合把心力放在底層收尾。",
      observableCue: "觀察指標：本月是否有 1 件以上關鍵任務比預期提早推進或拿到明確拍板。",
      predictedProb: pAction,
      outcome: null,
    },
    {
      id: `${monthKey}-f2`,
      ruleCode: "DS-CONFLICT-03",
      domainLabel: "情緒節律與關係張力",
      statement:
        pTension >= 0.55
          ? "本月中下旬容易遇到跨立場意見摩擦或行程突發插曲，需要刻意保留情緒緩衝與界線。"
          : "本月人際與內在節律相對平順，即使有小插曲也能在 24–48 小時內快速消化回穩。",
      observableCue: "觀察指標：本月是否發生明顯的溝通卡關、臨時變卦或高內耗日。",
      predictedProb: pTension,
      outcome: null,
    },
    {
      id: `${monthKey}-f3`,
      ruleCode: `WUXING-${bazi.bottleneckElement}`,
      domainLabel: "靈感破框與學習收穫",
      statement: `圍繞「${bazi.bottleneckElement}」屬性相關的新方法、新工具或跨界對話，將在本月帶來至少 1 個讓你眼睛一亮的實質啟發。`,
      observableCue: "觀察指標：本月是否記錄到 1 個能直接套用在工作或生活上的新解法。",
      predictedProb: pBreakthrough,
      outcome: null,
    },
  ];
}

export function createFrozenForecastBatch(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
  monthKey: string,
  frozenAt = new Date().toISOString(),
): FrozenForecastBatch {
  const items = generateMonthlyForecastDraft(analysis, livingVector, monthKey);
  const canonical = JSON.stringify({
    monthKey,
    frozenAt,
    items: items.map((i) => ({ id: i.id, ruleCode: i.ruleCode, p: i.predictedProb })),
  });
  const fingerprint = computeFreezeFingerprint(canonical);
  return {
    batchId: `batch_${monthKey}_${fingerprint.slice(3)}`,
    monthKey,
    frozenAt,
    fingerprint,
    items,
  };
}

/**
 * Compute Brier Score and Brier Skill Score (BSS) across all scored frozen forecasts.
 * Lower Brier Score is better: 0.00 = perfect, 0.25 = random 50/50 baseline.
 */
export function computeBrierCalibration(
  batches: FrozenForecastBatch[],
): BrierCalibrationSummary {
  const scored: Array<{ p: number; y: number }> = [];
  for (const b of batches) {
    for (const item of b.items) {
      if (item.outcome !== null) {
        scored.push({ p: item.predictedProb, y: item.outcome });
      }
    }
  }

  if (scored.length === 0) {
    return {
      totalScored: 0,
      brierScore: null,
      brierSkillScorePct: null,
      expectedCalibrationError: null,
      calibrationLabel: "尚未完成盲測回填",
      plainExplanation:
        "先一鍵「凍結本月預言」留下時間戳指紋，月底再回來打分，系統就能算出對你個人的真實科學準確度（Brier Score）。",
    };
  }

  const mse =
    scored.reduce((acc, cur) => acc + Math.pow(cur.p - cur.y, 2), 0) / scored.length;
  const brierScore = Number(mse.toFixed(3));
  const baseline = 0.25;
  const brierSkillScorePct = Math.round(((baseline - brierScore) / baseline) * 100);

  // 5-bin Expected Calibration Error (ECE) separating overconfidence from base-rate noise
  const bins = Array.from({ length: 5 }, () => ({ sumP: 0, sumY: 0, n: 0 }));
  for (const s of scored) {
    const idx = Math.min(4, Math.max(0, Math.floor(s.p * 5)));
    bins[idx].sumP += s.p;
    bins[idx].sumY += s.y;
    bins[idx].n += 1;
  }
  const eceRaw =
    bins.reduce(
      (acc, b) => (b.n > 0 ? acc + (b.n / scored.length) * Math.abs(b.sumP / b.n - b.sumY / b.n) : acc),
      0
    );
  const expectedCalibrationError = Number(eceRaw.toFixed(3));

  let calibrationLabel = "持續累積樣本中";
  if (brierScore <= 0.14) {
    calibrationLabel = "高度校準（顯著優於隨機基準）";
  } else if (brierScore <= 0.22) {
    calibrationLabel = "良好校準（具正向趨勢預測力）";
  } else {
    calibrationLabel = "待修正權重（建議搭配每日脈搏持續校準）";
  }

  const plainExplanation =
    brierSkillScorePct >= 0
      ? `已累計 ${scored.length} 筆凍結預言盲測，Brier 誤差為 ${brierScore}（校準偏差 ECE ${expectedCalibrationError}），相較 50/50 隨機基準提升 +${brierSkillScorePct}% 預測增益。`
      : `已累計 ${scored.length} 筆盲測，目前 Brier 誤差為 ${brierScore}（基準線 0.250，ECE ${expectedCalibrationError}），代表近期環境雜訊較高，建議搭配每日打卡讓模型重校權重。`;

  return {
    totalScored: scored.length,
    brierScore,
    brierSkillScorePct,
    expectedCalibrationError,
    calibrationLabel,
    plainExplanation,
  };
}
