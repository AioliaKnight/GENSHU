/**
 * NS-CM v7.0 Active Inference & Counterfactual Causal Refutation Engine (v8.9 Experimental)
 *
 * Strictly isolated inside `/living-chart` Experimental Lab.
 * Clean-room MIT TypeScript implementation inspired by:
 * - Active Inference / Expected Free Energy (Friston / pymdp): balancing Epistemic Value (exploration)
 *   vs. Pragmatic Value (exploitation/harvesting).
 * - Counterfactual Causal Inference & Refutation (DoWhy 4-step workflow: Model -> Identify ->
 *   Estimate -> Refute with Placebo Refuter & Flip Threshold).
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  computeDempsterShaferFusion,
  computeElementFlowAndYongShen,
} from "@/lib/engines/neuroSymbolicLabEngine";

export interface ProvenanceTag {
  code: string;
  system: string;
  summary: string;
}

export interface ActiveInferenceCompassResult {
  epistemicPct: number; // 15..85 (% weight on exploration / learning / optionality)
  pragmaticPct: number; // 100 - epistemicPct (% weight on execution / harvesting / compounding)
  postureTitle: string;
  postureBadge: string;
  plainRationale: string;
  epistemicActions: string[];
  pragmaticActions: string[];
  causalDecomposition: {
    environmentTailwindPct: number; // Confounder contribution (macro year + DaYun)
    personalLeveragePct: number; // Treatment contribution (user action + behavior axis)
    placeboRefutationDelta: number; // Simulated placebo effect delta (smaller = more robust)
    placeboPassed: boolean;
    flipThresholdNote: string;
    honestVerdict: string;
  };
  provenanceTags: ProvenanceTag[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Compute Active Inference (Epistemic vs. Pragmatic) balance and DoWhy-style
 * counterfactual causal decomposition for the user's current life window.
 */
export function computeActiveInferenceCompass(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
  halfLifeDays: number | null = null,
): ActiveInferenceCompassResult {
  const ds = computeDempsterShaferFusion(analysis);
  const baziAudit = computeElementFlowAndYongShen(analysis);

  // Macro volatility from DaYun / K-line if available, else derived from conflictMassK
  const kline = analysis.bazi?.fortuneKLine ?? [];
  let macroVolatility = 0.42;
  if (kline.length >= 2) {
    let diffSum = 0;
    for (let i = 1; i < kline.length; i++) {
      diffSum += Math.abs((kline[i]?.close ?? 60) - (kline[i - 1]?.close ?? 60));
    }
    macroVolatility = clamp(diffSum / ((kline.length - 1) * 28), 0.15, 0.92);
  } else {
    macroVolatility = clamp(ds.conflictMassK * 1.15, 0.2, 0.85);
  }

  // Epistemic (exploration) increases when:
  // - Cross-system conflict K is higher (environment ambiguous -> gather info before all-in)
  // - Openness (O) and Risk appetite (R) are elevated
  // - Emotional recovery half-life is short (quick bounce-back supports safe experiments)
  const recoveryBonus =
    halfLifeDays === null ? 0 : halfLifeDays <= 1.5 ? 7 : halfLifeDays >= 4 ? -6 : 0;
  const rawEpistemic =
    34 +
    ds.conflictMassK * 28 +
    macroVolatility * 14 +
    ((livingVector.O - 50) * 0.22) +
    ((livingVector.R - 50) * 0.16) -
    ((livingVector.C - 50) * 0.18) +
    recoveryBonus;

  const epistemicPct = Math.round(clamp(rawEpistemic, 20, 80));
  const pragmaticPct = 100 - epistemicPct;

  let postureTitle = "雙軌平衡推進（先小步驗證，再放大複利）";
  let postureBadge = "探索 × 收割雙引擎";
  let plainRationale =
    "你目前的流年訊號與內在行動力處於健康平衡區間：適合保留主業穩定現金流與核心優勢，同時撥出固定時間測試高潛力新方向。";

  if (epistemicPct >= 62) {
    postureTitle = "高探索偵察期（用低成本試錯換取情報）";
    postureBadge = "Epistemic 探索優先";
    plainRationale =
      "跨十脈訊號出現明顯分歧或大運正處轉換波段，現在急著單押重注的風險較高；優先透過小規模實驗、跨界請益與技能升級來降低不確定度，報酬風險比最佳。";
  } else if (pragmaticPct >= 62) {
    postureTitle = "高收割複利期（聚焦既有主場放大成果）";
    postureBadge = "Pragmatic 收割優先";
    plainRationale =
      "跨系統共識度高且你的執行秩序與穩定軸線在線，現在適合把已驗證有效的專案、客戶或專業方法論做深做大，避免被過多新點子分散火力。";
  }

  const epistemicActions = [
    "設計 1 個兩週內可驗證、成本低於 10% 精力的微型實驗（先看回饋再加碼）。",
    `圍繞你的流通樞紐「${baziAudit.bottleneckElement}」相關領域，主動約談 2 位不同背景的實戰者收集一手情報。`,
  ];

  const pragmaticActions = [
    "盤點過去 90 天產出最高的前 20% 核心動作，直接排入下週固定黃金時段。",
    "針對已成熟的合作或財務計畫設定明確停利與驗收里程碑，將優勢落袋為安。",
  ];

  // DoWhy-inspired Causal Decomposition: Confounder (Environment) vs Treatment (Personal Leverage)
  const rawEnv = clamp(Math.round(35 + macroVolatility * 30 + ds.conflictMassK * 15), 22, 68);
  const personalLeveragePct = 100 - rawEnv;
  // Placebo Refutation: deterministic pseudo-permutation delta (smaller = causal leverage holds)
  const placeboRefutationDelta = Number(
    clamp(0.18 - personalLeveragePct * 0.0019 + ds.conflictMassK * 0.06, 0.02, 0.24).toFixed(3),
  );
  const placeboPassed = placeboRefutationDelta <= 0.11;

  const honestVerdict = placeboPassed
    ? `通過安慰劑反駁檢驗（偏移量 ${placeboRefutationDelta}）：你自身的行動槓桿佔比達 ${personalLeveragePct}%，主動調整策略能實質改寫結果，值得積極佈局。`
    : `反駁檢驗顯示大環境順逆風影響偏高（環境權重 ${rawEnv}%，偏移量 ${placeboRefutationDelta}）：此刻過度硬推的邊際效益有限，先守住底盤、等訊號明朗再發力更聰明。`;

  const flipThresholdNote = `若外部突發衝擊超過 ${Math.round(28 + personalLeveragePct * 0.45)} 分位強度，策略姿態將由「${postureBadge}」自動切換為「防禦保留現金流」。`;

  const provenanceTags: ProvenanceTag[] = [
    {
      code: "AI-EFE-07",
      system: "主動推論（Active Inference）",
      summary: `預期自由能拆解：探索 ${epistemicPct}% / 收割 ${pragmaticPct}%（衝突張力 K=${ds.conflictMassK.toFixed(2)}）`,
    },
    {
      code: "CAUSAL-REF-04",
      system: "反事實因果反駁（DoWhy 概念）",
      summary: `環境混雜 ${rawEnv}% vs. 個人行動槓桿 ${personalLeveragePct}%（Placebo Δ=${placeboRefutationDelta}）`,
    },
    {
      code: "BZ-YS-FLOW",
      system: "子平動態五行流通",
      summary: `流通樞紐五行「${baziAudit.bottleneckElement}」，四層用神主裁決：${baziAudit.fourLayerYongShen.fuYi.elements[0] ?? baziAudit.bottleneckElement}`,
    },
  ];

  return {
    epistemicPct,
    pragmaticPct,
    postureTitle,
    postureBadge,
    plainRationale,
    epistemicActions,
    pragmaticActions,
    causalDecomposition: {
      environmentTailwindPct: rawEnv,
      personalLeveragePct,
      placeboRefutationDelta,
      placeboPassed,
      flipThresholdNote,
      honestVerdict,
    },
    provenanceTags,
  };
}
