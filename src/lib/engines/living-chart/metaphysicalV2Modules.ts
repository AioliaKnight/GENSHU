/**
 * Modern Metaphysics v2.0 Mathematical Modules
 *
 * Implements the four theoretical upgrades from docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md (Ch. 5):
 * 1. Kuramoto Phase-Coupled Resonance & Abrupt Triggering (fabridamicelli/kuramoto)
 * 2. Hypergraph Multi-Body Gates & Signed Structural Balance (pnnl/HyperNetX + alfonsosemeraro/sygno)
 * 3. PySINDy Sparse Symbolic Rule Discovery (dynamicslab/pysindy)
 * 4. Continuous Ranked Probability Score & Kennedy-O'Hagan Discrepancy (properscoring + BayCal/HBMIN-GP)
 *
 * Clean-room deterministic TypeScript implementation.
 */

import type { ElementName, UnifiedAnalysisResponse } from "@/lib/types";
import { clamp, round2 } from "../../utils/mathCore";
import { BRANCHES } from "../../utils/ganZhiCore";

export interface KuramotoPhaseTriggerResult {
  orderParameterR: number; // 0..1 global phase coherence
  criticalCouplingKc: number;
  effectiveCouplingKeff: number;
  couplingRatio: number; // Keff / Kc
  regime: "相變臨界（應期將至）" | "高度共振（順勢放大）" | "相位分散（緩衝期）";
  oscillatorPhasesDeg: Array<{ label: string; phaseDeg: number }>;
  plainSummary: string;
}

export interface HypergraphComboGate {
  id: string;
  name: string;
  category: "三合局" | "三會局" | "三刑" | "三方四正";
  targetElement: ElementName | "宮位連動";
  requiredNodes: string[];
  presentNodes: string[];
  missingNodes: string[];
  activationPct: number; // 0..100 joint product gate
  statusLabel: "已成局共振" | "缺一待填實" | "潛在蓄勢";
}

export interface SignedBalanceAudit {
  frustratedTriadCount: number;
  structuralBalancePct: number; // 0..100
  primaryConflictPair: string;
  optimalTongGuanElement: ElementName;
  tongGuanGainNote: string;
  hyperedges: HypergraphComboGate[];
}

export interface SindySparseRuleItem {
  id: string;
  ruleName: string;
  symbolicTerm: string;
  activationScore: number; // 0..100
  direction: "承壓耗損" | "流通增益";
  plainInsight: string;
}

export interface CrpsKohCalibrationAudit {
  hasObservation: boolean;
  crpsScore: number | null; // lower is better (0..100 scale)
  calibrationQualityPct: number | null; // 0..100
  predictedStrainMu: number;
  observedStrainY: number | null;
  kohDiscrepancyDelta: number | null; // y_obs - m(x, theta)
  lifestyleNoiseSharePct: number; // % attributed to modern lifestyle/sleep discrepancy δ_GP
  chartParamSharePct: number; // % attributed to metaphysical parameter calibration
  humilityNote: string;
}


function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-clamp(x, -12, 12)));
}


function erfApprox(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

function normalCdf(z: number): number {
  return 0.5 * (1 + erfApprox(z / Math.SQRT2));
}

function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/** Kuramoto 序參量 R = |平均 e^(iθ)|：同相位 R=1，均勻分散 R≈0。公開數學定義。 */
export function kuramotoOrderParameter(phasesRad: number[]): number {
  if (phasesRad.length === 0) return 0;
  const cos = phasesRad.reduce((a, t) => a + Math.cos(t), 0) / phasesRad.length;
  const sin = phasesRad.reduce((a, t) => a + Math.sin(t), 0) / phasesRad.length;
  return Math.hypot(cos, sin);
}

/**
 * 1. Kuramoto Phase-Coupled Resonance & Triggering
 * 相位來源（2026-12-24 修復）：真事件，不用命盤雜湊種子。
 * 大運宮位、流年宮位、命宮地支、官殺/印星實測分數、EMA 壓力變化，
 * 各自映射到圓周相位；R 只量測這些真事件此刻有多同向。
 */
export function computeKuramotoPhaseTrigger(params: {
  analysis: UnifiedAnalysisResponse;
  guanshaScore: number;
  yinxingScore: number;
  hasElevatedStrain: boolean;
  emaStressDelta: number;
}): KuramotoPhaseTriggerResult {
  const { analysis, guanshaScore, yinxingScore, hasElevatedStrain, emaStressDelta } = params;

  const clashCount = (analysis.bazi.classicalCombos ?? []).filter(
    (c) => c.polarity === "須救應提醒" || /沖|刑|害|破/.test(c.name),
  ).length;
  const huaJiCount = (analysis.ziwei.huaJiAlerts ?? []).length;

  // 5 coupled oscillators: 大運, 流年, 節氣, 日主生理, 外境壓力
  const labels = ["大運宮位", "流年宮位", "命宮位置", "印星狀態", "外境張力"];
  const omega = [0.62, 0.85, 1.05, 1.18, 1.32];
  const meanOmega = omega.reduce((a, b) => a + b, 0) / omega.length;
  const sigmaOmega = Math.sqrt(
    omega.reduce((acc, w) => acc + (w - meanOmega) ** 2, 0) / omega.length,
  );

  // Critical coupling Kc = sqrt(8 / pi) * sigma(omega)
  const criticalCouplingKc = round2(Math.sqrt(8 / Math.PI) * sigmaOmega);

  // Effective coupling Keff driven by classical clashes + live strain + sensor tension
  const strainRatio = Math.max(0, guanshaScore - yinxingScore) / 40;
  const effectiveCouplingKeff = round2(
    0.32 +
      clashCount * 0.08 +
      huaJiCount * 0.06 +
      strainRatio * 0.22 +
      (hasElevatedStrain ? 0.14 : 0) +
      Math.max(0, emaStressDelta) * 0.02,
  );

  // 真事件相位：宮位/地支在十二宮圓周上的位置 + 實測分數映射
  const palacePhase = (name: string | undefined) => {
    const idx = analysis.ziwei.palaces.findIndex((pl) => pl.name === name);
    return ((idx >= 0 ? idx : 0) / 12) * 2 * Math.PI;
  };
  const branchPhase = (branch: string | undefined) => {
    const idx = BRANCHES.indexOf((branch ?? "子") as (typeof BRANCHES)[number]);
    return ((idx >= 0 ? idx : 0) / 12) * 2 * Math.PI;
  };
  const scorePhase = (score: number) => (clamp(score, 0, 100) / 100) * 2 * Math.PI;
  const theta = [
    palacePhase(analysis.ziwei.targetYearInfo.decadalPalace),
    palacePhase(analysis.ziwei.targetYearInfo.yearlyPalace),
    branchPhase(analysis.ziwei.mingPalaceBranch),
    scorePhase(yinxingScore),
    scorePhase(guanshaScore + Math.max(0, emaStressDelta) * 2),
  ];
  const orderParameterR = round2(kuramotoOrderParameter(theta));
  const couplingRatio = round2(effectiveCouplingKeff / Math.max(0.05, criticalCouplingKc));

  let regime: KuramotoPhaseTriggerResult["regime"] = "相位分散（緩衝期）";
  let plainSummary =
    "大運、流年與命宮位置目前保持錯峰分散，外在變數不易同時疊加引爆，適合穩步調整節奏。";

  if (couplingRatio >= 0.92 && couplingRatio <= 1.2 && orderParameterR >= 0.65) {
    regime = "相變臨界（應期將至）";
    plainSummary =
      "多股時間節律與現實壓力正快速同步靠攏（接近臨界耦合閾值），近期節氣或事件容易觸發「突然有感」的轉折應期，宜預先留好緩衝。";
  } else if (orderParameterR >= 0.78 && couplingRatio > 1.2) {
    regime = "高度共振（順勢放大）";
    plainSummary =
      "流年、命宮與個人狀態已進入高度同頻鎖定，做對方向會事半功倍，但若硬扛壓力也會被同頻放大。";
  }

  return {
    orderParameterR,
    criticalCouplingKc,
    effectiveCouplingKeff,
    couplingRatio,
    regime,
    oscillatorPhasesDeg: labels.map((label, i) => ({
      label,
      phaseDeg: Math.round((((theta[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) * (180 / Math.PI)),
    })),
    plainSummary,
  };
}

/**
 * 2. Hypergraph Multi-Body Gates & Signed Structural Balance
 */
const SAN_HE_GROUPS: Array<{ name: string; branches: [string, string, string]; element: ElementName }> = [
  { name: "申子辰三合水局", branches: ["申", "子", "辰"], element: "水" },
  { name: "亥卯未三合木局", branches: ["亥", "卯", "未"], element: "木" },
  { name: "寅午戌三合火局", branches: ["寅", "午", "戌"], element: "火" },
  { name: "巳酉丑三合金局", branches: ["巳", "酉", "丑"], element: "金" },
];

const SAN_XING_GROUPS: Array<{ name: string; branches: [string, string, string] }> = [
  { name: "寅巳申無恩三刑", branches: ["寅", "巳", "申"] },
  { name: "丑戌未恃勢三刑", branches: ["丑", "戌", "未"] },
];

export function computeHypergraphAndBalance(params: {
  analysis: UnifiedAnalysisResponse;
  liveFiveMap: Record<ElementName, number>;
}): SignedBalanceAudit {
  const { analysis, liveFiveMap } = params;

  const natalBranches = new Set<string>(
    (analysis.bazi.pillars ?? []).map((p) => p.zhi).filter(Boolean),
  );
  if (analysis.bazi.annualTransit?.ganZhi) {
    const zhi = analysis.bazi.annualTransit.ganZhi.slice(-1);
    if (zhi) natalBranches.add(zhi);
  }

  const hyperedges: HypergraphComboGate[] = [];

  for (const grp of SAN_HE_GROUPS) {
    const present = grp.branches.filter((b) => natalBranches.has(b));
    const missing = grp.branches.filter((b) => !natalBranches.has(b));
    if (present.length >= 2) {
      const elQi = liveFiveMap[grp.element] ?? 20;
      const gate = Math.round(
        clamp(
          (present.length / 3) * 75 * sigmoid((elQi - 14) / 5) + (missing.length === 0 ? 25 : 0),
          12,
          98,
        ),
      );
      hyperedges.push({
        id: grp.name,
        name: grp.name,
        category: "三合局",
        targetElement: grp.element,
        requiredNodes: grp.branches,
        presentNodes: present,
        missingNodes: missing,
        activationPct: gate,
        statusLabel: missing.length === 0 ? "已成局共振" : "缺一待填實",
      });
    }
  }

  for (const grp of SAN_XING_GROUPS) {
    const present = grp.branches.filter((b) => natalBranches.has(b));
    const missing = grp.branches.filter((b) => !natalBranches.has(b));
    if (present.length >= 2) {
      const gate = Math.round(clamp((present.length / 3) * 80 + (missing.length === 0 ? 15 : 0), 15, 95));
      hyperedges.push({
        id: grp.name,
        name: grp.name,
        category: "三刑",
        targetElement: "宮位連動",
        requiredNodes: grp.branches,
        presentNodes: present,
        missingNodes: missing,
        activationPct: gate,
        statusLabel: missing.length === 0 ? "已成局共振" : "缺一待填實",
      });
    }
  }

  // Always include ZiWei 三方四正 hyperedge summary
  const mingBranch = analysis.ziwei.mingPalaceBranch || "命宮";
  const huaJiCount = (analysis.ziwei.huaJiAlerts ?? []).length;
  hyperedges.push({
    id: "zw-sanfang",
    name: `紫微三方四正（${mingBranch}宮主軸）`,
    category: "三方四正",
    targetElement: "宮位連動",
    requiredNodes: ["命宮", "財帛", "官祿", "遷移"],
    presentNodes: ["命宮", "財帛", "官祿", "遷移"],
    missingNodes: [],
    activationPct: Math.round(clamp(76 - huaJiCount * 8, 35, 92)),
    statusLabel: huaJiCount >= 2 ? "缺一待填實" : "已成局共振",
  });

  // Signed Structural Balance on 5-element conflict pairs (s_ij = +1 for 生扶, -1 for 剋戰)
  const conflictPairs: Array<{
    pair: string;
    attacker: ElementName;
    victim: ElementName;
    bridge: ElementName;
    tension: number;
  }> = [
    { pair: "金剋木", attacker: "金", victim: "木", bridge: "水", tension: (liveFiveMap["金"] * liveFiveMap["木"]) / 100 - liveFiveMap["水"] * 0.14 },
    { pair: "木剋土", attacker: "木", victim: "土", bridge: "火", tension: (liveFiveMap["木"] * liveFiveMap["土"]) / 100 - liveFiveMap["火"] * 0.14 },
    { pair: "土剋水", attacker: "土", victim: "水", bridge: "金", tension: (liveFiveMap["土"] * liveFiveMap["水"]) / 100 - liveFiveMap["金"] * 0.14 },
    { pair: "水剋火", attacker: "水", victim: "火", bridge: "木", tension: (liveFiveMap["水"] * liveFiveMap["火"]) / 100 - liveFiveMap["木"] * 0.14 },
    { pair: "火剋金", attacker: "火", victim: "金", bridge: "土", tension: (liveFiveMap["火"] * liveFiveMap["金"]) / 100 - liveFiveMap["土"] * 0.14 },
  ];

  const sortedConflicts = [...conflictPairs].sort((a, b) => b.tension - a.tension);
  const topConflict = sortedConflicts[0];
  const frustratedTriadCount = conflictPairs.filter((c) => c.tension > 1.2).length;
  const structuralBalancePct = Math.round(clamp(92 - frustratedTriadCount * 14 - Math.max(0, topConflict.tension) * 4, 28, 96));

  return {
    frustratedTriadCount,
    structuralBalancePct,
    primaryConflictPair: topConflict.pair,
    optimalTongGuanElement: topConflict.bridge,
    tongGuanGainNote: `盤面張力集中在「${topConflict.pair}」，補足「${topConflict.bridge}」氣可作為通關橋樑，將直接相剋轉化為連續相生。`,
    hyperedges: hyperedges.slice(0, 4),
  };
}

/**
 * 3. PySINDy Sparse Symbolic Rule Discovery
 */
export function computeSindySparseRules(params: {
  liveFiveMap: Record<ElementName, number>;
  dayMasterElement: ElementName;
  guanshaScore: number;
  yinxingScore: number;
  shishangScore: number;
  bijieScore: number;
  caixingScore: number;
}): SindySparseRuleItem[] {
  const { liveFiveMap, guanshaScore, yinxingScore, shishangScore, bijieScore, caixingScore } = params;

  const candidates: SindySparseRuleItem[] = [
    {
      id: "guansha-no-yin",
      ruleName: "官殺無印攻身",
      symbolicTerm: "e_官殺 · (1 - σ(e_印))",
      activationScore: Math.round(clamp(guanshaScore * (1 - sigmoid((yinxingScore - 55) / 10)) * 1.15, 0, 100)),
      direction: "承壓耗損",
      plainInsight: "外在責任與壓力高於內在修復資源，硬撐容易快速耗神，需要先補印星保護。",
    },
    {
      id: "huotu-dry-jin",
      ruleName: "火土過燥脆金",
      symbolicTerm: "e_火 · e_土 / 100",
      activationScore: Math.round(clamp((liveFiveMap["火"] * liveFiveMap["土"]) / 6.2, 0, 100)),
      direction: "承壓耗損",
      plainInsight: "火氣與土氣同時偏旺，容易讓決斷變急躁或思慮卡死，需要水氣降溫潤澤。",
    },
    {
      id: "shishang-leak",
      ruleName: "食傷過度洩秀",
      symbolicTerm: "e_食傷 · (1 - σ(e_比劫))",
      activationScore: Math.round(clamp(shishangScore * (1 - sigmoid((bijieScore - 52) / 10)) * 1.1, 0, 100)),
      direction: "承壓耗損",
      plainInsight: "輸出與表達消耗過快，底氣還沒補回來就急著對外付出，容易出現疲勞掏空。",
    },
    {
      id: "shuimu-flow",
      ruleName: "水木相生流通",
      symbolicTerm: "e_水 · e_木 / 100",
      activationScore: Math.round(clamp((liveFiveMap["水"] * liveFiveMap["木"]) / 5.5, 0, 100)),
      direction: "流通增益",
      plainInsight: "沉澱思考能順利轉化成創意與行動力，是這張盤目前最順暢的回血通道。",
    },
    {
      id: "jinshui-cold",
      ruleName: "金水寒凝待暖",
      symbolicTerm: "(e_金 · e_水 / 100) · (1 - σ(e_火))",
      activationScore: Math.round(
        clamp(((liveFiveMap["金"] * liveFiveMap["水"]) / 5.2) * (1 - sigmoid((liveFiveMap["火"] - 17) / 4)), 0, 100),
      ),
      direction: "承壓耗損",
      plainInsight: "理性收斂有餘但動能偏冷，容易猶豫觀望，需要一點火氣主動破局。",
    },
    {
      id: "cai-po-yin",
      ruleName: "財星破印耗神",
      symbolicTerm: "max(0, e_財 - e_印)",
      activationScore: Math.round(clamp((caixingScore - yinxingScore + 20) * 1.4, 0, 100)),
      direction: "承壓耗損",
      plainInsight: "現實目標與物質推進力壓過了休息節奏，小心過度追求效率而忽略身體訊號。",
    },
  ];

  // L0 hard-thresholding: keep top 2-3 genuinely active sparse terms (score >= 42)
  const sparse = candidates
    .filter((c) => c.activationScore >= 42)
    .sort((a, b) => b.activationScore - a.activationScore)
    .slice(0, 3);

  return sparse.length > 0 ? sparse : [candidates.sort((a, b) => b.activationScore - a.activationScore)[0]];
}

/**
 * 4. CRPS Continuous Proper Scoring & Kennedy-O'Hagan Discrepancy Separation
 */
export function computeCrpsAndKohCalibration(params: {
  priorStrainMu: number; // 0..100 predicted strain from classical chart
  observedStressY: number | null; // 0..100 from EMA observations
  dayMasterShiftDelta: number;
}): CrpsKohCalibrationAudit {
  const { priorStrainMu, observedStressY, dayMasterShiftDelta } = params;

  if (observedStressY === null) {
    return {
      hasObservation: false,
      crpsScore: null,
      calibrationQualityPct: null,
      predictedStrainMu: Math.round(priorStrainMu),
      observedStrainY: null,
      kohDiscrepancyDelta: null,
      lifestyleNoiseSharePct: 0,
      chartParamSharePct: 100,
      humilityNote: "完成今日體感打卡或心理測評校準後，系統會自動計算連續預測準確度並分離「命盤趨勢 vs. 現代作息干擾」。",
    };
  }

  // Gaussian predictive uncertainty sigma = 12 points on 0..100 scale
  const sigma = 12;
  const z = (observedStressY - priorStrainMu) / sigma;
  // Exact closed-form Gaussian CRPS: sigma * [z*(2*Phi(z)-1) + 2*phi(z) - 1/sqrt(pi)]
  const crps = round2(
    Math.max(0, sigma * (z * (2 * normalCdf(z) - 1) + 2 * normalPdf(z) - 1 / Math.sqrt(Math.PI))),
  );
  const calibrationQualityPct = Math.round(clamp(100 - crps * 2.8, 15, 98));

  const kohDiscrepancyDelta = round2(observedStressY - priorStrainMu);
  const absTotal = Math.abs(kohDiscrepancyDelta) + Math.abs(dayMasterShiftDelta) + 0.01;
  const lifestyleNoiseSharePct = Math.round(clamp((Math.abs(kohDiscrepancyDelta) / absTotal) * 100, 10, 90));
  const chartParamSharePct = 100 - lifestyleNoiseSharePct;

  const humilityNote =
    Math.abs(kohDiscrepancyDelta) >= 14
      ? `實測壓力與先天推算相差 ${kohDiscrepancyDelta > 0 ? "+" : ""}${Math.round(kohDiscrepancyDelta)} 分，其中約 ${lifestyleNoiseSharePct}% 來自睡眠或現代工作節奏等命盤外干擾，系統不會強行扭曲你的先天格局。`
      : "先天命盤推算與實際身心觀測誤差極小，當前模型與真實體感高度吻合。";

  return {
    hasObservation: true,
    crpsScore: crps,
    calibrationQualityPct,
    predictedStrainMu: Math.round(priorStrainMu),
    observedStrainY: Math.round(observedStressY),
    kohDiscrepancyDelta,
    lifestyleNoiseSharePct,
    chartParamSharePct,
    humilityNote,
  };
}
