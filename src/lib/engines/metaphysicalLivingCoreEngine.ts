/**
 * Metaphysics-First Living Core Engine (命理本體優先活盤核心)
 *
 * Epistemological Inversion:
 * - Metaphysical state variables (Five-Element Dynamic Qi, Ten-God Functional Tension,
 *   Day-Master Strength Posterior, Four-Layer YongShen Mode Weights, and Flying-Star
 *   Palace Resonance) form the PRIMARY latent state space.
 * - Modern psychometrics (Daily EMA Pulses), on-device biosignals (EAR/PERCLOS & dual-band
 *   POS rPPG), and milestone events act strictly as OBSERVATION SENSORS that confirm,
 *   challenge, and calibrate the metaphysical parameters in real time.
 *
 * Clean-room deterministic TypeScript implementation. Does NOT mutate any classic engine.
 */

import type { ElementName, UnifiedAnalysisResponse } from "@/lib/types";
import type { DailyEmaEntry } from "@/lib/engines/dailyEmaPulseEngine";
import type { MilestoneResonanceEvent } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  computeBirthTimeSensitivity,
  computeDempsterShaferFusion,
  computeElementFlowAndYongShen,
  computeZiWeiSihuaGraph,
} from "@/lib/engines/neuroSymbolicLabEngine";
import {
  computeCrpsAndKohCalibration,
  computeHypergraphAndBalance,
  computeKuramotoPhaseTrigger,
  computeSindySparseRules,
  type CrpsKohCalibrationAudit,
  type KuramotoPhaseTriggerResult,
  type SignedBalanceAudit,
  type SindySparseRuleItem,
} from "@/lib/engines/metaphysicalV2Modules";

export type {
  CrpsKohCalibrationAudit,
  KuramotoPhaseTriggerResult,
  SignedBalanceAudit,
  SindySparseRuleItem,
};

export const METAPHYSICAL_CORE_VERSION = "Metaphysics-First-v2.0";
export const FACIAL_SCAN_STORAGE_KEY = "genshu_facial_scan_latest_v1";

export type TenGodGroupId = "bijie" | "shishang" | "caixing" | "guansha" | "yinxing";
export type YongShenModeId = "tiaoHou" | "fuYi" | "tongGuan" | "geJu";

export interface StoredFacialScanSnapshot {
  capturedAt: string;
  energyVerdict: string;
  eyeFatiguePct: number;
  browTensionPct: number;
  heartRateBpm: number;
  respRateRpm: number;
  maskingGapPct: number;
}

export interface FiveElementQiState {
  element: ElementName;
  classicalPct: number; // Static natal + flow %
  liveQiPct: number; // Updated after real-world observation
  deltaPct: number;
  statusLabel: "當令旺相" | "流通平和" | "受剋偏虛" | "過旺待洩";
}

export interface TenGodTensionNode {
  id: TenGodGroupId;
  name: string;
  plainRole: string;
  classicalScore: number; // 0-100
  liveScore: number; // 0-100 after EMA + facial sensors
  delta: number;
  interpretation: string;
}

export interface YongShenModePosterior {
  id: YongShenModeId;
  label: string;
  targetElements: string;
  priorWeightPct: number;
  posteriorWeightPct: number;
  isPrimaryActive: boolean;
  triggerEvidence: string;
}

export interface MetaphysicalPriorState {
  dayMasterElement: ElementName;
  dayMasterStrengthPriorPct: number; // 0=極弱, 50=中和, 100=極強
  climateProfile: string; // e.g. "偏燥急水" / "偏寒急火" / "寒暖調和"
  shichenInvariancePct: number;
  fiveElements: FiveElementQiState[];
  tenGods: TenGodTensionNode[];
  yongShenModes: YongShenModePosterior[];
  topResourcePalace: string;
  topPressurePalace: string;
  conflictRegimeLabel: string;
}

export interface MetaphysicalObservationInput {
  emaEntries?: DailyEmaEntry[];
  facialScan?: StoredFacialScanSnapshot | null;
  milestoneEvents?: MilestoneResonanceEvent[];
}

export interface MetaphysicalActionPrescription {
  headline: string;
  primaryElementNeed: ElementName;
  modeLabel: string;
  dailyPractice: string;
  avoidanceCue: string;
  sensorConfirmation: string;
}

export interface MetaphysicalLivingCoreResult {
  engineVersion: string;
  prior: MetaphysicalPriorState;
  liveFiveElements: FiveElementQiState[];
  liveTenGods: TenGodTensionNode[];
  liveYongShenModes: YongShenModePosterior[];
  activeYongShen: YongShenModePosterior;
  dayMasterStrengthPosteriorPct: number;
  dayMasterShiftNote: string;
  shichenConfidencePct: number;
  observationCount: number;
  hasFacialSensor: boolean;
  hasEmaSensor: boolean;
  qiConditionBadge: string;
  qiConditionSummary: string;
  prescription: MetaphysicalActionPrescription;
  v2Dynamics: {
    kuramoto: KuramotoPhaseTriggerResult;
    hypergraphBalance: SignedBalanceAudit;
    sindyRules: SindySparseRuleItem[];
    calibrationAudit: CrpsKohCalibrationAudit;
  };
}

const ELEMENTS: ElementName[] = ["木", "火", "土", "金", "水"];

const GENERATED_BY: Record<ElementName, ElementName> = {
  木: "水",
  火: "木",
  土: "火",
  金: "土",
  水: "金",
};

const GENERATES: Record<ElementName, ElementName> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

const CONTROLS: Record<ElementName, ElementName> = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

const CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金",
  火: "水",
  土: "木",
  金: "火",
  水: "土",
};

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

function normalizeFiveElements(map: Record<ElementName, number>): Record<ElementName, number> {
  const sum = ELEMENTS.reduce((acc, el) => acc + Math.max(2, map[el]), 0) || 100;
  const out = {} as Record<ElementName, number>;
  for (const el of ELEMENTS) {
    out[el] = round1((Math.max(2, map[el]) / sum) * 100);
  }
  return out;
}

function classifyElementStatus(pct: number): FiveElementQiState["statusLabel"] {
  if (pct >= 28) return "過旺待洩";
  if (pct >= 22) return "當令旺相";
  if (pct <= 13) return "受剋偏虛";
  return "流通平和";
}

export function extractMetaphysicalPriorState(
  analysis: UnifiedAnalysisResponse,
): MetaphysicalPriorState {
  const baziAudit = computeElementFlowAndYongShen(analysis);
  const zwGraph = computeZiWeiSihuaGraph(analysis);
  const birthSens = computeBirthTimeSensitivity(analysis, 30);
  const dsFusion = computeDempsterShaferFusion(analysis);

  const dmElement: ElementName =
    (analysis.bazi.dayMaster?.element as ElementName | undefined) || "木";

  const flowMap = Object.fromEntries(
    baziAudit.flowRows.map((r) => [r.element, r.postFlowPct]),
  ) as Record<ElementName, number>;

  const fireWaterDiff = (flowMap["火"] ?? 20) - (flowMap["水"] ?? 20);
  const climateProfile =
    fireWaterDiff >= 10
      ? "偏燥急水（火土旺相，最喜潤澤調候）"
      : fireWaterDiff <= -10
        ? "偏寒急火（金水偏冷，最喜暖局疏通）"
        : "寒暖燥濕尚稱中和";

  // Day master strength prior from self + resource elements
  const selfPct = flowMap[dmElement] ?? 20;
  const resourceEl = GENERATED_BY[dmElement];
  const resourcePct = flowMap[resourceEl] ?? 20;
  const outputEl = GENERATES[dmElement];
  const wealthEl = CONTROLS[dmElement];
  const officerEl = CONTROLLED_BY[dmElement];

  const dayMasterStrengthPriorPct = Math.round(
    clamp((selfPct + resourcePct * 0.85) * 1.45, 18, 86),
  );

  const fiveElements: FiveElementQiState[] = ELEMENTS.map((el) => {
    const pct = round1(flowMap[el] ?? 20);
    return {
      element: el,
      classicalPct: pct,
      liveQiPct: pct,
      deltaPct: 0,
      statusLabel: classifyElementStatus(pct),
    };
  });

  const makeGodScore = (el: ElementName, baseOffset: number) =>
    Math.round(clamp((flowMap[el] ?? 20) * 2.7 + baseOffset, 20, 90));

  const tenGods: TenGodTensionNode[] = [
    {
      id: "bijie",
      name: "比劫（同氣邊界）",
      plainRole: "主見、抗壓底氣與同儕競爭",
      classicalScore: makeGodScore(dmElement, 8),
      liveScore: makeGodScore(dmElement, 8),
      delta: 0,
      interpretation: "反映自我意志與承受外在變動的底盤厚度。",
    },
    {
      id: "shishang",
      name: "食傷（才華輸出）",
      plainRole: "創意表達、輸出動能與精力消耗",
      classicalScore: makeGodScore(outputEl, 6),
      liveScore: makeGodScore(outputEl, 6),
      delta: 0,
      interpretation: "能量化你的靈感出口，過旺時也代表容易耗神洩氣。",
    },
    {
      id: "caixing",
      name: "財星（資源掌控）",
      plainRole: "務實落地、金錢與目標推進力",
      classicalScore: makeGodScore(wealthEl, 5),
      liveScore: makeGodScore(wealthEl, 5),
      delta: 0,
      interpretation: "顯示把想法換成具體成果與現實資源的掌控度。",
    },
    {
      id: "guansha",
      name: "官殺（外在壓力）",
      plainRole: "責任規範、考核壓力與危機感",
      classicalScore: makeGodScore(officerEl, Math.round(dsFusion.combinedDisbelief * 20)),
      liveScore: makeGodScore(officerEl, Math.round(dsFusion.combinedDisbelief * 20)),
      delta: 0,
      interpretation: "對應環境要求、職場規則與外來的推力或緊繃感。",
    },
    {
      id: "yinxing",
      name: "印綬（修復護持）",
      plainRole: "休息回血、學習沉澱與貴人保護",
      classicalScore: makeGodScore(resourceEl, 6),
      liveScore: makeGodScore(resourceEl, 6),
      delta: 0,
      interpretation: "代表內在安全網與抗壓修復力，能化解官殺帶來的緊繃。",
    },
  ];

  // Four-Layer YongShen Prior Weights
  const hasTongGuan = baziAudit.fourLayerYongShen.tongGuan.element !== null;
  const rawModes: Array<{
    id: YongShenModeId;
    label: string;
    targetElements: string;
    score: number;
    evidence: string;
  }> = [
    {
      id: "tiaoHou",
      label: "調候急用（寒暖燥濕平衡）",
      targetElements: baziAudit.fourLayerYongShen.tiaoHou.elements.join("、"),
      score: Math.abs(fireWaterDiff) >= 10 ? 36 : 22,
      evidence: baziAudit.fourLayerYongShen.tiaoHou.rationale,
    },
    {
      id: "fuYi",
      label: "扶抑平衡（日主強弱調節）",
      targetElements: baziAudit.fourLayerYongShen.fuYi.elements.join("、"),
      score: Math.abs(dayMasterStrengthPriorPct - 50) >= 12 ? 32 : 24,
      evidence: baziAudit.fourLayerYongShen.fuYi.rationale,
    },
    {
      id: "tongGuan",
      label: "通關疏導（化解內在相剋）",
      targetElements: baziAudit.fourLayerYongShen.tongGuan.element ?? "流轉順暢",
      score: hasTongGuan ? 26 : 14,
      evidence: baziAudit.fourLayerYongShen.tongGuan.rationale,
    },
    {
      id: "geJu",
      label: "順格發揮（天賦格局主軸）",
      targetElements: baziAudit.fourLayerYongShen.geJu.patternName,
      score: dsFusion.combinedBelief >= 0.45 ? 28 : 20,
      evidence: baziAudit.fourLayerYongShen.geJu.rationale,
    },
  ];

  const modeSum = rawModes.reduce((acc, m) => acc + m.score, 0) || 100;
  const sortedIds = [...rawModes].sort((a, b) => b.score - a.score);
  const topModeId = sortedIds[0].id;

  const yongShenModes: YongShenModePosterior[] = rawModes.map((m) => {
    const pct = Math.round((m.score / modeSum) * 100);
    return {
      id: m.id,
      label: m.label,
      targetElements: m.targetElements,
      priorWeightPct: pct,
      posteriorWeightPct: pct,
      isPrimaryActive: m.id === topModeId,
      triggerEvidence: m.evidence,
    };
  });

  return {
    dayMasterElement: dmElement,
    dayMasterStrengthPriorPct,
    climateProfile,
    shichenInvariancePct: birthSens.overallInvariance,
    fiveElements,
    tenGods,
    yongShenModes,
    topResourcePalace: zwGraph.topResourcePalace.palaceName,
    topPressurePalace: zwGraph.topPressurePalace.palaceName,
    conflictRegimeLabel: dsFusion.regimeLabel,
  };
}

export function updateMetaphysicalLivingState(
  analysis: UnifiedAnalysisResponse,
  observations: MetaphysicalObservationInput = {},
): MetaphysicalLivingCoreResult {
  const prior = extractMetaphysicalPriorState(analysis);
  const emaEntries = (observations.emaEntries ?? []).filter((e) =>
    /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey),
  );
  const facial = observations.facialScan ?? null;
  const milestones = observations.milestoneEvents ?? [];

  // Map EMA entries (S=官殺承壓反面, C=自律/官印, E=食傷外放, O=食傷創意, A=比印人和, R=抗壓回彈)
  // directly onto Five-Element & Ten-God shifts!
  const elShift: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const godShift: Record<TenGodGroupId, number> = {
    bijie: 0,
    shishang: 0,
    caixing: 0,
    guansha: 0,
    yinxing: 0,
  };

  const dmEl = prior.dayMasterElement;
  const resEl = GENERATED_BY[dmEl];
  const outEl = GENERATES[dmEl];
  const wealthEl = CONTROLS[dmEl];
  const offEl = CONTROLLED_BY[dmEl];
  let emaStressDelta = 0;

  if (emaEntries.length > 0) {
    const recent = emaEntries.slice(-14);
    const avgByAxis = (axis: string) => {
      const subset = recent.filter((e) => e.axis === axis);
      if (subset.length === 0) return 3;
      return subset.reduce((a, b) => a + b.score, 0) / subset.length;
    };

    const sAvg = avgByAxis("S"); // 情緒穩態 (低分 = 官殺壓力高 / 印星不足)
    const rAvg = avgByAxis("R"); // 抗壓回彈
    const eAvg = avgByAxis("E"); // 社交外放
    const cAvg = avgByAxis("C"); // 執行推進
    const oAvg = avgByAxis("O"); // 創意變通

    // Low S or low R indicates officer/killer pressure exceeding resource protection
    const stressDelta = (3 - (sAvg + rAvg) / 2) * 5.5;
    emaStressDelta = stressDelta;
    godShift.guansha += stressDelta;
    godShift.yinxing -= stressDelta * 0.7;

    // High E + O indicates strong output (食傷洩氣)
    const outputDelta = ((eAvg + oAvg) / 2 - 3) * 4.5;
    godShift.shishang += outputDelta;

    // High C indicates tangible resource/execution (財星推進)
    const wealthDelta = (cAvg - 3) * 4.5;
    godShift.caixing += wealthDelta;

    // Update Five Elements based on observed Ten-God energy
    elShift[offEl] += stressDelta * 0.45;
    elShift[resEl] -= stressDelta * 0.35;
    elShift[outEl] += outputDelta * 0.45;
    elShift[wealthEl] += wealthDelta * 0.4;
    if (stressDelta > 2) {
      elShift["火"] += 1.8;
      elShift["水"] -= 1.8;
    }
  }

  // On-Device Facial & Dual-Band POS rPPG Sensor -> Metaphysical Qi Translation
  if (facial) {
    const fatigueHigh = facial.eyeFatiguePct >= 52;
    const tensionHigh = facial.browTensionPct >= 50 || facial.heartRateBpm >= 84;
    const maskingHigh = facial.maskingGapPct >= 40;

    if (tensionHigh || maskingHigh) {
      // Sympathetic overdrive -> 火氣偏燥、官殺緊繃、水氣與印星待補
      elShift["火"] += 3.2;
      elShift["水"] -= 2.8;
      godShift.guansha += 7;
      godShift.yinxing -= 6;
    }
    if (fatigueHigh) {
      // Eye fatigue / PERCLOS high -> 食傷洩氣過多、比印元氣偏低
      elShift[resEl] -= 2.2;
      elShift[outEl] += 1.6;
      godShift.bijie -= 5;
      godShift.shishang += 4;
    }
    if (!tensionHigh && !fatigueHigh && facial.heartRateBpm <= 76) {
      // Calm & steady -> 五行流通平和、印星護持充足
      elShift["水"] += 1.6;
      elShift[resEl] += 1.5;
      godShift.yinxing += 5;
      godShift.guansha -= 3;
    }
  }

  // Milestone Resonance -> Day-Master Strength Calibration
  let strengthDelta = 0;
  for (const ev of milestones) {
    if (ev.domain === "career" || ev.domain === "wealth") {
      strengthDelta += ev.valence * ev.intensity * 0.9;
    }
    if (ev.domain === "growth") {
      strengthDelta += ev.valence * ev.intensity * 1.1;
    }
  }
  strengthDelta -= godShift.guansha * 0.45;
  strengthDelta += godShift.yinxing * 0.35;

  const dayMasterStrengthPosteriorPct = Math.round(
    clamp(prior.dayMasterStrengthPriorPct + strengthDelta, 15, 88),
  );

  // Re-normalize Five Elements
  const rawLiveMap = {} as Record<ElementName, number>;
  for (const row of prior.fiveElements) {
    rawLiveMap[row.element] = row.classicalPct + elShift[row.element];
  }
  const normalizedLiveMap = normalizeFiveElements(rawLiveMap);

  const liveFiveElements: FiveElementQiState[] = prior.fiveElements.map((row) => {
    const liveQiPct = normalizedLiveMap[row.element];
    return {
      element: row.element,
      classicalPct: row.classicalPct,
      liveQiPct,
      deltaPct: round1(liveQiPct - row.classicalPct),
      statusLabel: classifyElementStatus(liveQiPct),
    };
  });

  const liveTenGods: TenGodTensionNode[] = prior.tenGods.map((g) => {
    const liveScore = Math.round(clamp(g.classicalScore + godShift[g.id], 15, 95));
    return {
      ...g,
      liveScore,
      delta: liveScore - g.classicalScore,
    };
  });

  // Update Four-Layer YongShen Mode Posterior based on real-world sensors
  const modeAdjust: Record<YongShenModeId, number> = {
    tiaoHou: 0,
    fuYi: 0,
    tongGuan: 0,
    geJu: 0,
  };

  if (facial && (facial.browTensionPct >= 50 || facial.heartRateBpm >= 84)) {
    modeAdjust.tiaoHou += 14; // Urgent climate / nervous cooling
  }
  if (godShift.guansha >= 5 || (facial && facial.eyeFatiguePct >= 52)) {
    modeAdjust.fuYi += 12; // Day master needs rest & resource support
    modeAdjust.tongGuan += 8; // Bridge officer pressure via resource
  }
  if (godShift.guansha <= 0 && (!facial || facial.eyeFatiguePct < 45)) {
    modeAdjust.geJu += 10; // Smooth conditions -> lean into native talent pattern
  }

  const adjustedScores = prior.yongShenModes.map((m) => ({
    ...m,
    raw: Math.max(8, m.priorWeightPct + modeAdjust[m.id]),
  }));
  const adjTotal = adjustedScores.reduce((acc, m) => acc + m.raw, 0) || 100;
  const topAdjId = [...adjustedScores].sort((a, b) => b.raw - a.raw)[0].id;

  const liveYongShenModes: YongShenModePosterior[] = adjustedScores.map((m) => {
    const postPct = Math.round((m.raw / adjTotal) * 100);
    let triggerEvidence = m.triggerEvidence;
    if (m.id === "tiaoHou" && modeAdjust.tiaoHou > 0) {
      triggerEvidence = "鏡頭與體感偵測到緊繃升溫，系統自動拉高「調候降噪」優先權。";
    } else if (m.id === "fuYi" && modeAdjust.fuYi > 0) {
      triggerEvidence = "近況承壓與疲勞累積偏高，目前首重「扶抑補氣、減少消耗」。";
    } else if (m.id === "geJu" && modeAdjust.geJu > 0) {
      triggerEvidence = "身心氣機平穩，適合順著先天格局主軸放大既有優勢。";
    }
    return {
      id: m.id,
      label: m.label,
      targetElements: m.targetElements,
      priorWeightPct: m.priorWeightPct,
      posteriorWeightPct: postPct,
      isPrimaryActive: m.id === topAdjId,
      triggerEvidence,
    };
  });

  const activeYongShen =
    liveYongShenModes.find((m) => m.isPrimaryActive) ?? liveYongShenModes[0];

  // Weakest element after observation = primary practical supplement need
  const weakestEl = [...liveFiveElements].sort((a, b) => a.liveQiPct - b.liveQiPct)[0];
  const strongestEl = [...liveFiveElements].sort((a, b) => b.liveQiPct - a.liveQiPct)[0];

  const observationCount = emaEntries.length + milestones.length + (facial ? 1 : 0);
  const shichenConfidencePct = Math.round(
    clamp(
      prior.shichenInvariancePct + Math.min(8, milestones.length * 2.5),
      40,
      98,
    ),
  );

  // Qi Condition Verdict (Metaphysics-first plain language)
  const guanshaLive = liveTenGods.find((g) => g.id === "guansha")?.liveScore ?? 50;
  const yinxingLive = liveTenGods.find((g) => g.id === "yinxing")?.liveScore ?? 50;

  let qiConditionBadge = "氣機平和・順勢流轉";
  let qiConditionSummary = `目前「${strongestEl.element}」氣較旺，「${weakestEl.element}」氣偏虛；搭配實際打卡與體感觀測，整體仍落在可從容推進的平衡區。`;

  if (guanshaLive - yinxingLive >= 16) {
    qiConditionBadge = "官殺偏重・宜補印調候";
    qiConditionSummary = `現實壓力（官殺 ${guanshaLive}）高於修復護持（印綬 ${yinxingLive}），盤面上「${strongestEl.element}」氣累積過多而缺乏「${weakestEl.element}」氣緩衝，當務之急是先降載護神，再談衝刺。`;
  } else if (facial && facial.eyeFatiguePct >= 52) {
    qiConditionBadge = "氣虛神疲・先養元氣";
    qiConditionSummary = `鏡頭與近況顯示精力正在透支，盤面優先啟動「${activeYongShen.label}」，建議把多餘輸出收回，優先補回「${weakestEl.element}」對應的日常修復節奏。`;
  }

  const dayMasterShiftNote =
    Math.abs(dayMasterStrengthPosteriorPct - prior.dayMasterStrengthPriorPct) <= 2
      ? `日主（${dmEl}）實測強弱維持在 ${dayMasterStrengthPosteriorPct} 分，與先天推算一致。`
      : dayMasterStrengthPosteriorPct < prior.dayMasterStrengthPriorPct
        ? `結合近期真實耗損紀錄，日主（${dmEl}）實測底氣從 ${prior.dayMasterStrengthPriorPct} 修正為 ${dayMasterStrengthPosteriorPct} 分，實際更需要保護與借力。`
        : `結合近期穩定推進紀錄，日主（${dmEl}）實測底氣從 ${prior.dayMasterStrengthPriorPct} 提升為 ${dayMasterStrengthPosteriorPct} 分，比靜態盤面更能扛事。`;

  const sensorParts: string[] = [];
  if (emaEntries.length > 0) sensorParts.push(`已納入 ${emaEntries.length} 筆每日體感打卡`);
  if (facial) sensorParts.push(`已納入鏡頭氣色與心率（${facial.heartRateBpm} bpm）`);
  if (milestones.length > 0) sensorParts.push(`已納入 ${milestones.length} 筆人生大事驗證`);
  const sensorConfirmation =
    sensorParts.length > 0
      ? `觀測依據：${sensorParts.join("、")}。`
      : "目前僅依先天命盤推算，完成今日打卡或鏡頭氣色感測後，用神與五行餘氣會立即依實況校正。";

  const elementPracticeMap: Record<ElementName, { doText: string; avoidText: string }> = {
    木: {
      doText: "今天適合安排 15 分鐘散步、接觸綠植，或寫下一個新想法的起步草稿。",
      avoidText: "避免把自己鎖在死板重複的瑣事裡一整天，容易悶出無力感。",
    },
    火: {
      doText: "趁白天陽光充足時動起來，把最需要熱情溝通或主動發聲的事排在午前。",
      avoidText: "避免深夜過度滑手機或陷入無止境的自我檢討，以免心神耗散。",
    },
    土: {
      doText: "先整理桌面或把今天只做 3 件事列在紙上，用穩定的節奏把基礎打牢。",
      avoidText: "避免同時答應太多臨時插單，讓自己失去重心。",
    },
    金: {
      doText: "大膽做減法：砍掉一件不必要的外務或會議，把邊界與原則講清楚。",
      avoidText: "避免過度委屈求全或拖延該做的斷捨離決定。",
    },
    水: {
      doText: "多補水、放慢說話與回訊息的速度，保留 15 分鐘安靜獨處讓思緒沉澱。",
      avoidText: "避免在情緒急躁或睡眠不足時做出高風險承諾。",
    },
  };

  const elGuide = elementPracticeMap[weakestEl.element];

  // v2.0 Mathematical Modules (Kuramoto, Hypergraph/Signed Balance, PySINDy, CRPS+KOH)
  const bijieLive = liveTenGods.find((g) => g.id === "bijie")?.liveScore ?? 50;
  const shishangLive = liveTenGods.find((g) => g.id === "shishang")?.liveScore ?? 50;
  const caixingLive = liveTenGods.find((g) => g.id === "caixing")?.liveScore ?? 50;

  const kuramoto = computeKuramotoPhaseTrigger({
    analysis,
    guanshaScore: guanshaLive,
    yinxingScore: yinxingLive,
    hasFacialTension: Boolean(facial && (facial.browTensionPct >= 50 || facial.heartRateBpm >= 84)),
    emaStressDelta,
  });

  const hypergraphBalance = computeHypergraphAndBalance({
    analysis,
    liveFiveMap: normalizedLiveMap,
  });

  const sindyRules = computeSindySparseRules({
    liveFiveMap: normalizedLiveMap,
    dayMasterElement: dmEl,
    guanshaScore: guanshaLive,
    yinxingScore: yinxingLive,
    shishangScore: shishangLive,
    bijieScore: bijieLive,
    caixingScore: caixingLive,
  });

  const priorGuan = prior.tenGods.find((g) => g.id === "guansha")?.classicalScore ?? 50;
  const priorYin = prior.tenGods.find((g) => g.id === "yinxing")?.classicalScore ?? 50;
  const priorStrainMu = clamp(50 + (priorGuan - priorYin) * 0.65, 15, 88);

  let observedStressY: number | null = null;
  if (emaEntries.length > 0 || facial) {
    let sumY = 0;
    let countY = 0;
    if (emaEntries.length > 0) {
      sumY += clamp(50 + emaStressDelta * 3.2, 10, 95);
      countY += 1;
    }
    if (facial) {
      const facialStrain =
        facial.browTensionPct * 0.45 +
        facial.eyeFatiguePct * 0.3 +
        clamp((facial.heartRateBpm - 62) * 1.4, 0, 40) * 0.25;
      sumY += clamp(facialStrain, 10, 95);
      countY += 1;
    }
    observedStressY = sumY / countY;
  }

  const calibrationAudit = computeCrpsAndKohCalibration({
    priorStrainMu,
    observedStressY,
    dayMasterShiftDelta: dayMasterStrengthPosteriorPct - prior.dayMasterStrengthPriorPct,
  });

  return {
    engineVersion: METAPHYSICAL_CORE_VERSION,
    prior,
    liveFiveElements,
    liveTenGods,
    liveYongShenModes,
    activeYongShen,
    dayMasterStrengthPosteriorPct,
    dayMasterShiftNote,
    shichenConfidencePct,
    observationCount,
    hasFacialSensor: facial !== null,
    hasEmaSensor: emaEntries.length > 0,
    qiConditionBadge,
    qiConditionSummary,
    prescription: {
      headline: `當前首選用神：${activeYongShen.label}（優先補足「${weakestEl.element}」氣）`,
      primaryElementNeed: weakestEl.element,
      modeLabel: activeYongShen.label,
      dailyPractice: elGuide.doText,
      avoidanceCue: elGuide.avoidText,
      sensorConfirmation,
    },
    v2Dynamics: {
      kuramoto,
      hypergraphBalance,
      sindyRules,
      calibrationAudit,
    },
  };
}
