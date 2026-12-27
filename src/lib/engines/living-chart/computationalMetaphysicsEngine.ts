import type { AxisVector, BehaviorAxisId, UnifiedAnalysisResponse } from "../../types";
import { clamp, round1 } from "../../utils/mathCore";
export type { AxisVector, BehaviorAxisId };

export const LIVING_CHART_INSTRUMENT_VERSION = "v2.0.0-scm-cat-cosinor";

export type SubSystemId = "bazi" | "ziwei" | "natal" | "humandesign" | "numerology" | "cross";
export type DecisionScenarioId =
  | "career_pivot"
  | "entrepreneurship"
  | "partnership"
  | "wealth_leverage";

export interface BehaviorAxisMeta {
  id: BehaviorAxisId;
  label: string;
  enLabel: string;
  oceanLink: string;
  lowPole: string;
  highPole: string;
  classicalAnchor: string;
  calibrationPrompt: string;
}

export const BEHAVIOR_AXES: readonly BehaviorAxisMeta[] = [
  {
    id: "O",
    label: "開放探索",
    enLabel: "Openness",
    oceanLink: "Big Five · Openness",
    lowPole: "務實守成・重經驗驗證",
    highPole: "跨界好奇・重概念創新",
    classicalAnchor: "食傷偏印 · 火風象 · 靈數 3/5/7",
    calibrationPrompt: "面對全新領域或未經驗證的觀點時，我傾向主動探索並嘗試新方法。",
  },
  {
    id: "C",
    label: "秩序執行",
    enLabel: "Conscientiousness",
    oceanLink: "Big Five · Conscientiousness",
    lowPole: "彈性即興・隨境調整",
    highPole: "結構紀律・重長期系統",
    classicalAnchor: "正官正印 · 紫府武相 · 土象星座",
    calibrationPrompt: "我習慣建立明確計畫、流程與邊界，並能長期穩定執行。",
  },
  {
    id: "E",
    label: "外向推進",
    enLabel: "Extraversion",
    oceanLink: "Big Five · Extraversion",
    lowPole: "內省蓄能・深度獨處",
    highPole: "主動破冰・舞台驅動",
    classicalAnchor: "陽干比劫 · 開創星座 · 人類圖類型",
    calibrationPrompt: "在高互動場合與團隊主導位置上，我通常能獲得動能而非迅速耗竭。",
  },
  {
    id: "A",
    label: "關係親和",
    enLabel: "Agreeableness",
    oceanLink: "Big Five · Agreeableness",
    lowPole: "直率獨立・原則優先",
    highPole: "同理共鳴・協作和諧",
    classicalAnchor: "正財食神 · 同梁太陰 · 水風象",
    calibrationPrompt: "在合作與親密關係中，我通常優先顧及他人感受與長期互信。",
  },
  {
    id: "S",
    label: "情緒韌性",
    enLabel: "Stability",
    oceanLink: "Big Five · Stability (N-Reverse)",
    lowPole: "敏銳警戒・易受壓力波及",
    highPole: "沉穩耐壓・快速復原",
    classicalAnchor: "五行流通 · 東西同步度 · 土月穩定",
    calibrationPrompt: "遇到突發變動或高壓挫折時，我能保持冷靜並快速回到理性基準。",
  },
  {
    id: "R",
    label: "風險槓桿",
    enLabel: "Risk & Agency",
    oceanLink: "Decision Agency · Risk Appetite",
    lowPole: "安全邊際・步步為營",
    highPole: "逆勢破局・高槓桿布局",
    classicalAnchor: "七殺偏財 · 殺破狼 · 事業財富動能",
    calibrationPrompt: "當機會伴隨不確定性與高回報時，我願意承擔可控風險來換取突破。",
  },
] as const;

export const SUBSYSTEM_LABELS: Record<SubSystemId, { name: string; tag: string; baseWeight: number }> = {
  bazi: { name: "子平八字", tag: "五行氣候", baseWeight: 0.24 },
  ziwei: { name: "紫微斗數", tag: "十二宮人事", baseWeight: 0.22 },
  natal: { name: "西洋星盤", tag: "行星心理", baseWeight: 0.2 },
  humandesign: { name: "人類圖", tag: "能量機制", baseWeight: 0.14 },
  numerology: { name: "靈數與原型", tag: "生命路徑", baseWeight: 0.08 },
  cross: { name: "十脈交叉", tag: "綜合共振", baseWeight: 0.12 },
};


export interface AxisPriorDetail {
  axis: BehaviorAxisId;
  priorMean: number;
  priorStd: number;
  systemDispersion: number;
  perSystem: Record<SubSystemId, number>;
}

export interface InnerTensionPair {
  axis: BehaviorAxisId;
  label: string;
  highestSystem: SubSystemId;
  highestScore: number;
  lowestSystem: SubSystemId;
  lowestScore: number;
  spread: number;
  interpretation: string;
}

export interface TenSystemPriorProfile {
  instrumentVersion: string;
  vector: AxisVector;
  axes: Record<BehaviorAxisId, AxisPriorDetail>;
  consensusScore: number;
  innerTensionIndex: number;
  macroCycleScore: number;
  topTensions: InnerTensionPair[];
}

export interface MilestoneResonanceEvent {
  id: string;
  year: number;
  title: string;
  domain: "career" | "wealth" | "relationship" | "growth";
  /** -2 (顯著受挫/低谷) to +2 (顯著突破/順流) */
  valence: -2 | -1 | 0 | 1 | 2;
  /** 1 (輕微) to 5 (重大轉折) */
  intensity: 1 | 2 | 3 | 4 | 5;
}

export interface CalibrationObservationInput {
  /** Optional 6-axis modern psychology self-assessment (0–100 per axis) */
  psychometricSelfScores?: Partial<AxisVector>;
  /** Optional append-only historical milestone events */
  milestoneEvents?: MilestoneResonanceEvent[];
  /** Instrument version tag for longitudinal comparability */
  instrumentVersion?: string;
}

export interface AxisPosteriorDetail {
  axis: BehaviorAxisId;
  priorMean: number;
  priorStd: number;
  observedMean: number | null;
  posteriorMean: number;
  posteriorStd: number;
  natureNurtureDelta: number;
  confidencePct: number;
  shiftBand: "aligned" | "expanded" | "suppressed";
  narrative: string;
}

export interface SystemResonanceWeight {
  system: SubSystemId;
  name: string;
  tag: string;
  baseWeight: number;
  adaptedWeight: number;
  mae: number;
  resonancePct: number;
}

export interface BayesianLivingChartResult {
  instrumentVersion: string;
  calibrationStatus: "prior_only" | "psychometric_calibrated" | "living_calibrated";
  overallConfidencePct: number;
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  axes: Record<BehaviorAxisId, AxisPosteriorDetail>;
  systemWeights: SystemResonanceWeight[];
  topAlignedSystems: SubSystemId[];
  largestShifts: AxisPosteriorDetail[];
  macroCycleScore: number;
}

export interface AntiBarnumAuditReport {
  sampleCount: number;
  pairCount: number;
  meanCenteredCosineDistance: number;
  minCenteredCosineDistance: number;
  meanAbsoluteDivergence: number;
  minAbsoluteDivergence: number;
  passed: boolean;
}

export interface DecisionGuardrailPreview {
  scenario: DecisionScenarioId;
  scenarioTitle: string;
  macroScore: number;
  microEnergy: number;
  resonanceIndex: number;
  posture: "進攻擴張窗" | "精準試點窗" | "蓄力防呆窗";
  blindSpotRiskPct: number;
  primaryBlindSpot: string;
  cbtReframePrompt: string;
  guardrails: string[];
}



// Authentic 10-Stem zero-centered archetypal contrasts (O, C, E, A, S, R)
const STEM_DELTA: Record<string, AxisVector> = {
  甲: { O: 14, C: 6, E: 16, A: -6, S: 4, R: 16 },
  乙: { O: 16, C: -6, E: -4, A: 18, S: -4, R: -8 },
  丙: { O: 12, C: -12, E: 24, A: 6, S: -10, R: 20 },
  丁: { O: 18, C: 4, E: -8, A: 10, S: -12, R: 6 },
  戊: { O: -16, C: 22, E: 4, A: 4, S: 22, R: -12 },
  己: { O: -10, C: 14, E: -14, A: 16, S: 12, R: -18 },
  庚: { O: -6, C: 12, E: 14, A: -20, S: 6, R: 24 },
  辛: { O: 4, C: 16, E: -12, A: -10, S: -8, R: -6 },
  壬: { O: 22, C: -14, E: 12, A: -4, S: -6, R: 18 },
  癸: { O: 18, C: -4, E: -18, A: 14, S: -10, R: -12 },
};

function scoreFromBazi(analysis: UnifiedAnalysisResponse): AxisVector {
  const bazi = analysis.bazi;
  const dm = bazi.dayMaster?.gan || "甲";
  const st = STEM_DELTA[dm] || STEM_DELTA["甲"];
  const strength = bazi.dayMaster?.strengthLabel || "中和";
  const strBias = strength.includes("旺") ? 1 : strength.includes("弱") ? -1 : 0;

  const els = bazi.elements;
  const wR = (els?.["木"]?.pct ?? 20) / 100;
  const fR = (els?.["火"]?.pct ?? 20) / 100;
  const eR = (els?.["土"]?.pct ?? 20) / 100;
  const mR = (els?.["金"]?.pct ?? 20) / 100;
  const waR = (els?.["水"]?.pct ?? 20) / 100;
  const wD = wR - 0.2;
  const fD = fR - 0.2;
  const eD = eR - 0.2;
  const mD = mR - 0.2;
  const waD = waR - 0.2;

  const wxStd = Math.sqrt(
    ([wD, fD, eD, mD, waD]).reduce((acc, d) => acc + d * d, 0) / 5
  ) * 10;

  const O = clamp(50 + st.O + (wD + waD) * 65 - eD * 45, 16, 92);
  const C = clamp(50 + st.C + (eD + mD) * 70 - (fD + waD) * 35, 16, 92);
  const E = clamp(50 + st.E + (fD + wD) * 60 + strBias * 10 - waD * 30, 16, 92);
  const A = clamp(50 + st.A + (wD + eD) * 55 - mD * 55 - strBias * 4, 16, 92);
  const S = clamp(56 + st.S + eD * 55 - wxStd * 14 - fD * 35 + strBias * 6, 16, 92);
  const R = clamp(50 + st.R + (fD + mD) * 65 + strBias * 12 - eD * 45, 16, 92);

  return { O: round1(O), C: round1(C), E: round1(E), A: round1(A), S: round1(S), R: round1(R) };
}

// 14 ZiWei Major Stars zero-centered contrasts
const ZIWEI_STAR_DELTA: Record<string, AxisVector> = {
  紫微: { O: 4, C: 20, E: 12, A: -4, S: 16, R: 10 },
  天機: { O: 24, C: 2, E: -4, A: 6, S: -12, R: -4 },
  太陽: { O: 10, C: 4, E: 24, A: 12, S: 4, R: 12 },
  武曲: { O: -14, C: 22, E: 6, A: -18, S: 14, R: 18 },
  天同: { O: 8, C: -14, E: -6, A: 24, S: 6, R: -20 },
  廉貞: { O: 12, C: 8, E: 10, A: -14, S: -10, R: 22 },
  天府: { O: -12, C: 22, E: 2, A: 10, S: 22, R: -12 },
  太陰: { O: 10, C: 10, E: -20, A: 18, S: 4, R: -16 },
  貪狼: { O: 24, C: -16, E: 20, A: 8, S: -8, R: 24 },
  巨門: { O: 16, C: 10, E: -8, A: -16, S: -14, R: 4 },
  天相: { O: -4, C: 18, E: 4, A: 20, S: 14, R: -14 },
  天梁: { O: 2, C: 16, E: -8, A: 16, S: 18, R: -16 },
  七殺: { O: 8, C: 4, E: 14, A: -24, S: -6, R: 28 },
  破軍: { O: 22, C: -22, E: 16, A: -16, S: -16, R: 28 },
};

function scoreFromZiWei(analysis: UnifiedAnalysisResponse): AxisVector {
  const zw = analysis.ziwei;
  const palaces = zw.palaces || [];
  const ming = palaces.find((p) => p.name.includes("命宮")) || palaces[0];
  const career = palaces.find((p) => p.name.includes("官祿"));
  const mingStars = ming?.majorStars || [];
  const careerStars = career?.majorStars || [];

  const acc: AxisVector = { O: 0, C: 0, E: 0, A: 0, S: 0, R: 0 };
  let wSum = 0;

  for (const s of mingStars) {
    const d = ZIWEI_STAR_DELTA[s.name];
    if (d) {
      for (const k of ["O", "C", "E", "A", "S", "R"] as BehaviorAxisId[]) acc[k] += d[k] * 1.0;
      wSum += 1.0;
    }
  }
  for (const s of careerStars) {
    const d = ZIWEI_STAR_DELTA[s.name];
    if (d) {
      for (const k of ["O", "C", "E", "A", "S", "R"] as BehaviorAxisId[]) acc[k] += d[k] * 0.45;
      wSum += 0.45;
    }
  }

  const norm = Math.max(1, wSum);
  const hasMutagenJi = mingStars.some((s) => s.mutagen === "忌");
  const hasMutagenLuQuan = mingStars.some((s) => s.mutagen === "祿" || s.mutagen === "權");

  return {
    O: round1(clamp(50 + acc.O / norm, 16, 92)),
    C: round1(clamp(50 + acc.C / norm, 16, 92)),
    E: round1(clamp(50 + acc.E / norm + (hasMutagenLuQuan ? 7 : 0), 16, 92)),
    A: round1(clamp(50 + acc.A / norm, 16, 92)),
    S: round1(clamp(50 + acc.S / norm - (hasMutagenJi ? 14 : 0), 16, 92)),
    R: round1(clamp(50 + acc.R / norm + (hasMutagenLuQuan ? 6 : 0), 16, 92)),
  };
}

function scoreFromNatal(analysis: UnifiedAnalysisResponse): AxisVector {
  const natal = analysis.natalChart;
  const western = analysis.western;
  const planets = natal.planets || [];

  const elCounts = { fire: 0, earth: 0, air: 0, water: 0 };
  const FIRE = new Set(["牡羊座", "獅子座", "射手座"]);
  const EARTH = new Set(["金牛座", "處女座", "摩羯座"]);
  const AIR = new Set(["雙子座", "天秤座", "水瓶座"]);
  const WATER = new Set(["巨蟹座", "天蠍座", "雙魚座"]);

  for (const p of planets) {
    const weight = p.name === "太陽" || p.name === "月亮" ? 2.2 : 1.0;
    if (FIRE.has(p.sign)) elCounts.fire += weight;
    else if (EARTH.has(p.sign)) elCounts.earth += weight;
    else if (AIR.has(p.sign)) elCounts.air += weight;
    else if (WATER.has(p.sign)) elCounts.water += weight;
  }
  const n = Math.max(1, elCounts.fire + elCounts.earth + elCounts.air + elCounts.water);
  const fD = elCounts.fire / n - 0.25;
  const eD = elCounts.earth / n - 0.25;
  const aD = elCounts.air / n - 0.25;
  const wD = elCounts.water / n - 0.25;

  const retroCount = Math.min(5, natal.aspects?.filter((a) => a.nature === "張力").length ?? 2);
  const mod = western.modality || "開創";

  const O = clamp(50 + (aD + fD) * 110 + (mod === "變動" ? 12 : mod === "固定" ? -8 : 0) - eD * 75, 16, 92);
  const C = clamp(50 + eD * 130 + (mod === "固定" ? 10 : mod === "變動" ? -10 : 2) - fD * 65, 16, 92);
  const E = clamp(50 + (fD + aD) * 105 + (mod === "開創" ? 12 : -4) - wD * 75 - (retroCount - 2) * 5, 16, 92);
  const A = clamp(50 + (wD + aD) * 95 - fD * 75, 16, 92);
  const S = clamp(50 + eD * 95 + (mod === "固定" ? 10 : -4) - wD * 80 - (retroCount - 2) * 4, 16, 92);
  const R = clamp(50 + fD * 130 + (mod === "開創" ? 14 : mod === "固定" ? -8 : 2) - eD * 85, 16, 92);

  return { O: round1(O), C: round1(C), E: round1(E), A: round1(A), S: round1(S), R: round1(R) };
}

function scoreFromHumanDesign(analysis: UnifiedAnalysisResponse): AxisVector {
  const hd = analysis.humanDesign;
  const type = hd.type || "";
  const profile = hd.profile || "";
  const definedCount = (hd.definedCenters || []).length;
  const defDelta = definedCount - 4.5;
  const auth = hd.authority || "";

  const isManifestor = type.includes("顯示者") && !type.includes("生產");
  const isMG = type.includes("顯示生產");
  const isGenerator = type.includes("生產者") && !isMG;
  const isProjector = type.includes("投射者");
  const isReflector = type.includes("反映者");

  const hasLine3 = profile.includes("3");
  const hasLine1 = profile.includes("1");
  const hasLine4 = profile.includes("4");
  const hasLine5 = profile.includes("5");
  const isEmotionalAuth = auth.includes("情緒");

  const O = clamp(
    50 + (hasLine3 ? 18 : 0) + (isReflector ? 22 : 0) + (isMG ? 14 : 0) - defDelta * 5.5,
    16,
    92
  );
  const C = clamp(
    50 + defDelta * 8.5 + (hasLine1 ? 16 : 0) + (isGenerator ? 8 : 0) - (isReflector ? 20 : 0) - (hasLine3 ? 8 : 0),
    16,
    92
  );
  const E = clamp(
    50 + (isManifestor ? 22 : 0) + (isMG ? 18 : 0) + (isGenerator ? 6 : 0) - (isProjector ? 16 : 0) - (isReflector ? 20 : 0),
    16,
    92
  );
  const A = clamp(
    50 + (isProjector ? 16 : 0) + (isReflector ? 14 : 0) + (hasLine4 ? 16 : 0) - (isManifestor ? 20 : 0),
    16,
    92
  );
  const S = clamp(
    50 + defDelta * 7.5 - (isEmotionalAuth ? 18 : 0) + (auth.includes("直覺") || auth.includes("薦骨") ? 10 : 0),
    16,
    92
  );
  const R = clamp(
    50 + (isManifestor ? 26 : 0) + (isMG ? 18 : 0) + (hasLine3 ? 14 : 0) + (hasLine5 ? 10 : 0) - (isProjector ? 14 : 0) - (isReflector ? 14 : 0),
    16,
    92
  );

  return { O: round1(O), C: round1(C), E: round1(E), A: round1(A), S: round1(S), R: round1(R) };
}

function scoreFromNumerology(analysis: UnifiedAnalysisResponse): AxisVector {
  const lp = analysis.numerology?.lifePathNumber || 5;
  const TABLE: Record<number, AxisVector> = {
    1: { O: 64, C: 60, E: 82, A: 30, S: 62, R: 86 },
    2: { O: 52, C: 58, E: 32, A: 86, S: 46, R: 26 },
    3: { O: 86, C: 30, E: 84, A: 72, S: 42, R: 70 },
    4: { O: 26, C: 88, E: 38, A: 48, S: 78, R: 28 },
    5: { O: 88, C: 26, E: 78, A: 50, S: 40, R: 88 },
    6: { O: 46, C: 70, E: 50, A: 88, S: 68, R: 32 },
    7: { O: 80, C: 66, E: 22, A: 38, S: 58, R: 48 },
    8: { O: 44, C: 82, E: 76, A: 34, S: 74, R: 84 },
    9: { O: 82, C: 44, E: 64, A: 80, S: 52, R: 60 },
    11: { O: 90, C: 44, E: 56, A: 72, S: 36, R: 68 },
    22: { O: 68, C: 90, E: 66, A: 54, S: 72, R: 78 },
    33: { O: 74, C: 62, E: 64, A: 90, S: 60, R: 46 },
  };
  return TABLE[lp] || TABLE[(lp % 9) || 9];
}

function scoreFromCross(analysis: UnifiedAnalysisResponse): AxisVector {
  const dims = analysis.crossVerification?.dimensions || [];
  const getDim = (kw: string, fallback: number) => {
    const hit = dims.find((d) => d.dimension.includes(kw));
    return hit?.weightedScore ?? hit?.confidence ?? fallback;
  };

  const career = getDim("事業", 62);
  const wealth = getDim("財富", 60);
  const love = getDim("感情", 58);
  const health = getDim("健康", 62);
  const personality = getDim("性格", 62);
  const sync = analysis.crossVerification?.eastWestSyncScore ?? 65;

  // Contrast-stretch relative to cross-verification baseline (~62)
  const stretch = (x: number) => clamp(50 + (x - 62) * 1.85, 18, 90);

  return {
    O: round1(stretch(personality * 0.65 + career * 0.35)),
    C: round1(stretch(career * 0.55 + health * 0.45)),
    E: round1(stretch(career * 0.5 + personality * 0.5)),
    A: round1(stretch(love * 0.7 + sync * 0.3)),
    S: round1(stretch(health * 0.5 + sync * 0.5)),
    R: round1(stretch(wealth * 0.55 + career * 0.45)),
  };
}

/**
 * Phase 1.1: Extracts the standardized 6D Unified Archetypal Prior Vector
 * from all 6 orthogonal classical subsystems inside UnifiedAnalysisResponse.
 */
export function extractTenSystemPriorVector(
  analysis: UnifiedAnalysisResponse
): TenSystemPriorProfile {
  const perSystemMatrix: Record<SubSystemId, AxisVector> = {
    bazi: scoreFromBazi(analysis),
    ziwei: scoreFromZiWei(analysis),
    natal: scoreFromNatal(analysis),
    humandesign: scoreFromHumanDesign(analysis),
    numerology: scoreFromNumerology(analysis),
    cross: scoreFromCross(analysis),
  };

  const sysIds = Object.keys(SUBSYSTEM_LABELS) as SubSystemId[];
  const BASE_UNCERTAINTY = 8.5;

  const vector = {} as AxisVector;
  const axes = {} as Record<BehaviorAxisId, AxisPriorDetail>;
  const tensions: InnerTensionPair[] = [];

  let sumDispersion = 0;

  for (const meta of BEHAVIOR_AXES) {
    const id = meta.id;
    let weightedMean = 0;
    const perSystem = {} as Record<SubSystemId, number>;

    for (const s of sysIds) {
      const val = perSystemMatrix[s][id];
      perSystem[s] = val;
      weightedMean += SUBSYSTEM_LABELS[s].baseWeight * val;
    }

    let weightedVar = 0;
    let hiSys: SubSystemId = sysIds[0];
    let loSys: SubSystemId = sysIds[0];
    for (const s of sysIds) {
      const v = perSystem[s];
      weightedVar += SUBSYSTEM_LABELS[s].baseWeight * Math.pow(v - weightedMean, 2);
      if (v > perSystem[hiSys]) hiSys = s;
      if (v < perSystem[loSys]) loSys = s;
    }

    const dispersion = Math.sqrt(weightedVar);
    sumDispersion += dispersion;
    const priorStd = Math.sqrt(BASE_UNCERTAINTY * BASE_UNCERTAINTY + weightedVar);
    const meanRounded = round1(clamp(weightedMean, 15, 92));

    vector[id] = meanRounded;
    axes[id] = {
      axis: id,
      priorMean: meanRounded,
      priorStd: round1(priorStd),
      systemDispersion: round1(dispersion),
      perSystem,
    };

    const spread = round1(perSystem[hiSys] - perSystem[loSys]);
    tensions.push({
      axis: id,
      label: meta.label,
      highestSystem: hiSys,
      highestScore: perSystem[hiSys],
      lowestSystem: loSys,
      lowestScore: perSystem[loSys],
      spread,
      interpretation:
        spread >= 24
          ? `${SUBSYSTEM_LABELS[hiSys].name}呈現高度「${meta.highPole.split("・")[0]}」，而${SUBSYSTEM_LABELS[loSys].name}偏向「${meta.lowPole.split("・")[0]}」，代表外在表現與內在慣性存在明顯雙極拉扯。`
          : `各脈絡在「${meta.label}」維度趨於收斂，內在訊號一致性良好。`,
    });
  }

  const avgDispersion = sumDispersion / BEHAVIOR_AXES.length;
  const consensusScore = round1(clamp(100 - avgDispersion * 2.6, 25, 96));

  const vecVals = Object.values(vector);
  const axisRange = Math.max(...vecVals) - Math.min(...vecVals);
  const innerTensionIndex = round1(clamp(avgDispersion * 2.3 + axisRange * 0.42, 12, 95));

  const macroCycleScore = round1(
    clamp(
      (analysis.crossVerification?.overallResonanceScore ?? 65) * 0.6 +
        ((analysis.masterSynthesis?.radarAxes?.reduce((a, b) => a + b.score, 0) ?? 360) / Math.max(1, analysis.masterSynthesis?.radarAxes?.length ?? 6)) * 0.4,
      25,
      95
    )
  );

  tensions.sort((a, b) => b.spread - a.spread);

  return {
    instrumentVersion: LIVING_CHART_INSTRUMENT_VERSION,
    vector,
    axes,
    consensusScore,
    innerTensionIndex,
    macroCycleScore,
    topTensions: tensions.slice(0, 3),
  };
}

/**
 * Phase 1.2: Closed-form Conjugate Normal-Normal Bayesian Living-Chart Update
 * + Nature-Nurture Delta + Softmax Per-User System Resonance Weight Adaptation.
 */
export function computeBayesianLivingChart(
  prior: TenSystemPriorProfile,
  input: CalibrationObservationInput = {}
): BayesianLivingChartResult {
  const psy = input.psychometricSelfScores || {};
  const events = input.milestoneEvents || [];
  const hasPsy = Object.keys(psy).length > 0;
  const hasEvents = events.length > 0;

  // Derive subtle empirical axis adjustments from milestone resonance history
  const eventSignals: Partial<Record<BehaviorAxisId, { mean: number; precision: number }>> = {};
  if (hasEvents) {
    const accum: Record<BehaviorAxisId, { sum: number; weight: number }> = {
      O: { sum: 0, weight: 0 },
      C: { sum: 0, weight: 0 },
      E: { sum: 0, weight: 0 },
      A: { sum: 0, weight: 0 },
      S: { sum: 0, weight: 0 },
      R: { sum: 0, weight: 0 },
    };

    for (const ev of events) {
      const w = ev.intensity * 0.35;
      const baseShift = 50 + ev.valence * 14;
      if (ev.domain === "career") {
        accum.C.sum += baseShift * w;
        accum.C.weight += w;
        accum.E.sum += (50 + ev.valence * 12) * w;
        accum.E.weight += w;
      } else if (ev.domain === "wealth") {
        accum.R.sum += (50 + ev.valence * 16) * w;
        accum.R.weight += w;
        accum.C.sum += (50 + ev.valence * 8) * w;
        accum.C.weight += w;
      } else if (ev.domain === "relationship") {
        accum.A.sum += baseShift * w;
        accum.A.weight += w;
        accum.S.sum += (50 + ev.valence * 10) * w;
        accum.S.weight += w;
      } else {
        accum.O.sum += (54 + Math.abs(ev.valence) * 10) * w;
        accum.O.weight += w;
        accum.S.sum += (52 + ev.valence * 11) * w;
        accum.S.weight += w;
      }
    }

    for (const meta of BEHAVIOR_AXES) {
      const bucket = accum[meta.id];
      if (bucket.weight > 0) {
        // Each milestone adds gentle precision (sigma_evt ~ 18 / sqrt(weight))
        eventSignals[meta.id] = {
          mean: clamp(bucket.sum / bucket.weight, 15, 92),
          precision: bucket.weight / (18 * 18),
        };
      }
    }
  }

  const PSY_OBS_STD = 10.0;
  const axes = {} as Record<BehaviorAxisId, AxisPosteriorDetail>;
  const posteriorVector = {} as AxisVector;

  let confSum = 0;

  for (const meta of BEHAVIOR_AXES) {
    const id = meta.id;
    const axPrior = prior.axes[id];
    const tau0 = 1 / (axPrior.priorStd * axPrior.priorStd);

    const psyVal = typeof psy[id] === "number" ? clamp(psy[id] as number, 0, 100) : null;
    const tauPsy = psyVal !== null ? 1 / (PSY_OBS_STD * PSY_OBS_STD) : 0;

    const evtSig = eventSignals[id];
    const tauEvt = evtSig ? evtSig.precision : 0;

    const tauPost = tau0 + tauPsy + tauEvt;
    const muPost =
      (tau0 * axPrior.priorMean +
        (psyVal !== null ? tauPsy * psyVal : 0) +
        (evtSig ? tauEvt * evtSig.mean : 0)) /
      tauPost;
    const stdPost = Math.sqrt(1 / tauPost);

    const postRounded = round1(clamp(muPost, 5, 98));
    const delta = round1(postRounded - axPrior.priorMean);
    const confidencePct = round1(clamp(100 - stdPost * 4.4, 32, 96));
    confSum += confidencePct;

    let shiftBand: AxisPosteriorDetail["shiftBand"] = "aligned";
    let narrative = `後天現況與先天十脈基準高度貼合（落差 ${delta >= 0 ? "+" : ""}${delta}），屬於順流發揮區。`;
    if (delta >= 8) {
      shiftBand = "expanded";
      narrative = `後天「${meta.label}」顯著高於先天預設（+${delta}），顯示你透過刻意練習或環境歷練主動開拓了這項能力。`;
    } else if (delta <= -8) {
      shiftBand = "suppressed";
      narrative = `後天「${meta.label}」低於先天預設（${delta}），值得留意是否因配合環境期待或過去挫折而暫時收斂了原本天性。`;
    }

    posteriorVector[id] = postRounded;
    axes[id] = {
      axis: id,
      priorMean: axPrior.priorMean,
      priorStd: axPrior.priorStd,
      observedMean: psyVal !== null ? round1(psyVal) : evtSig ? round1(evtSig.mean) : null,
      posteriorMean: postRounded,
      posteriorStd: round1(stdPost),
      natureNurtureDelta: delta,
      confidencePct,
      shiftBand,
      narrative,
    };
  }

  // Softmax Per-User System Resonance Weights (Temperature T = 12)
  const sysIds = Object.keys(SUBSYSTEM_LABELS) as SubSystemId[];
  const TEMPERATURE = 12;
  const rawExps: Record<SubSystemId, { mae: number; exp: number }> = {} as Record<
    SubSystemId,
    { mae: number; exp: number }
  >;
  let expSum = 0;

  for (const s of sysIds) {
    let errSum = 0;
    for (const meta of BEHAVIOR_AXES) {
      errSum += Math.abs(prior.axes[meta.id].perSystem[s] - posteriorVector[meta.id]);
    }
    const mae = errSum / BEHAVIOR_AXES.length;
    const exp = Math.exp(-mae / TEMPERATURE);
    rawExps[s] = { mae, exp };
    expSum += exp;
  }

  const systemWeights: SystemResonanceWeight[] = sysIds
    .map((s) => {
      const meta = SUBSYSTEM_LABELS[s];
      const adapted = expSum > 0 ? rawExps[s].exp / expSum : meta.baseWeight;
      const mae = round1(rawExps[s].mae);
      return {
        system: s,
        name: meta.name,
        tag: meta.tag,
        baseWeight: meta.baseWeight,
        adaptedWeight: Math.round(adapted * 1000) / 1000,
        mae,
        resonancePct: round1(clamp(100 - mae * 2.2, 20, 98)),
      };
    })
    .sort((a, b) => b.adaptedWeight - a.adaptedWeight);

  const calibrationStatus: BayesianLivingChartResult["calibrationStatus"] =
    hasPsy && hasEvents
      ? "living_calibrated"
      : hasPsy || hasEvents
        ? "psychometric_calibrated"
        : "prior_only";

  const largestShifts = Object.values(axes).sort(
    (a, b) => Math.abs(b.natureNurtureDelta) - Math.abs(a.natureNurtureDelta)
  );

  return {
    instrumentVersion: input.instrumentVersion || LIVING_CHART_INSTRUMENT_VERSION,
    calibrationStatus,
    overallConfidencePct: round1(confSum / BEHAVIOR_AXES.length),
    priorVector: prior.vector,
    posteriorVector,
    axes,
    systemWeights,
    topAlignedSystems: systemWeights.slice(0, 2).map((s) => s.system),
    largestShifts,
    macroCycleScore: prior.macroCycleScore,
  };
}

/**
 * Phase 1.3: Anti-Barnum Discriminability Auditor
 * Verifies mathematically that distinct birth charts yield genuinely distinct 6D vectors.
 */
export function computeAntiBarnumDiscriminability(
  profiles: TenSystemPriorProfile[]
): AntiBarnumAuditReport {
  if (profiles.length < 2) {
    return {
      sampleCount: profiles.length,
      pairCount: 0,
      meanCenteredCosineDistance: 0,
      minCenteredCosineDistance: 0,
      meanAbsoluteDivergence: 0,
      minAbsoluteDivergence: 0,
      passed: false,
    };
  }

  const axisIds = BEHAVIOR_AXES.map((a) => a.id);
  let pairCount = 0;
  let cosSum = 0;
  let minCos = Infinity;
  let madSum = 0;
  let minMad = Infinity;

  for (let i = 0; i < profiles.length; i++) {
    for (let j = i + 1; j < profiles.length; j++) {
      const va = axisIds.map((id) => profiles[i].vector[id]);
      const vb = axisIds.map((id) => profiles[j].vector[id]);

      const ua = va.map((x) => x - 50);
      const ub = vb.map((x) => x - 50);
      const dot = ua.reduce((acc, x, idx) => acc + x * ub[idx], 0);
      const normA = Math.sqrt(ua.reduce((acc, x) => acc + x * x, 0));
      const normB = Math.sqrt(ub.reduce((acc, x) => acc + x * x, 0));
      const cosDist = normA > 0 && normB > 0 ? clamp(1 - dot / (normA * normB), 0, 2) : 0;

      const mad = va.reduce((acc, x, idx) => acc + Math.abs(x - vb[idx]), 0) / axisIds.length;

      pairCount += 1;
      cosSum += cosDist;
      madSum += mad;
      if (cosDist < minCos) minCos = cosDist;
      if (mad < minMad) minMad = mad;
    }
  }

  const meanCos = round1((cosSum / pairCount) * 100) / 100;
  const meanMad = round1(madSum / pairCount);

  return {
    sampleCount: profiles.length,
    pairCount,
    meanCenteredCosineDistance: meanCos,
    minCenteredCosineDistance: round1(minCos * 100) / 100,
    meanAbsoluteDivergence: meanMad,
    minAbsoluteDivergence: round1(minMad),
    passed: meanMad >= 6.0 && meanCos >= 0.35,
  };
}

const SCENARIO_META: Record<
  DecisionScenarioId,
  { title: string; keyAxes: [BehaviorAxisId, BehaviorAxisId] }
> = {
  career_pivot: { title: "職涯轉軌與跨界切換", keyAxes: ["O", "C"] },
  entrepreneurship: { title: "創業啟動與獨立專案", keyAxes: ["R", "E"] },
  partnership: { title: "商業合夥與深度關係推進", keyAxes: ["A", "S"] },
  wealth_leverage: { title: "資產配置與槓桿擴張", keyAxes: ["R", "S"] },
};

/**
 * Phase 1.4: Dual-Clock Temporal Field & Counterfactual CBT Guardrail Preview
 */
export function buildPhase1DecisionGuardrails(
  living: BayesianLivingChartResult,
  microEnergy: number,
  scenario: DecisionScenarioId
): DecisionGuardrailPreview {
  const energy = clamp(microEnergy, 10, 100);
  const meta = SCENARIO_META[scenario];
  const [a1, a2] = meta.keyAxes;
  const v = living.posteriorVector;
  const capabilityFit = (v[a1] + v[a2]) / 2;

  const resonanceIndex = round1(
    clamp(living.macroCycleScore * 0.35 + energy * 0.35 + capabilityFit * 0.3, 15, 96)
  );

  const posture: DecisionGuardrailPreview["posture"] =
    resonanceIndex >= 72
      ? "進攻擴張窗"
      : resonanceIndex >= 52
        ? "精準試點窗"
        : "蓄力防呆窗";

  // High risk + low stability or low micro energy elevates blind spot risk
  const fatiguePenalty = energy < 45 ? (45 - energy) * 0.7 : 0;
  const stabilityGap = Math.max(0, 62 - v.S) * 0.65;
  const riskOverreach = Math.max(0, v.R - v.C) * 0.45;
  const blindSpotRiskPct = round1(clamp(22 + fatiguePenalty + stabilityGap + riskOverreach, 15, 88));

  let primaryBlindSpot = "過度追求完美結構，導致錯過小步驗證的最佳窗口。";
  let cbtReframePrompt =
    "CBT 認知重評：如果這件事只投入 10% 成本做兩週小規模實驗，最壞的真實後果是什麼？我能否承受？";

  if (v.R - v.C >= 12) {
    primaryBlindSpot = "風險槓桿明顯高於秩序執行，高壓時容易憑直覺提前押注而忽略現金流與退場機制。";
    cbtReframePrompt =
      "CBT 認知重評：我現在是基於可驗證的證據做決定，還是被「錯過焦慮（FOMO）」推動了速度？";
  } else if (v.S < 50 || energy < 45) {
    primaryBlindSpot = "微觀精力或情緒韌性偏低，決策容易受到短期疲勞與「災難化思維」牽引。";
    cbtReframePrompt =
      "CBT 認知重評：先延後 48 小時並補足睡眠後再看同一份資料，我對風險的判斷是否會改變？";
  } else if (v.A >= 70 && scenario === "partnership") {
    primaryBlindSpot = "關係親和度偏高，容易為了維持和諧而延後談清權責邊界與退場條款。";
    cbtReframePrompt =
      "CBT 認知重評：把白紙黑字的邊界提前講清楚，究竟是在破壞信任，還是在保護這段合作走得更遠？";
  }

  const guardrails: string[] = [
    posture === "蓄力防呆窗"
      ? "將不可逆的大額承諾拆分為 30 天低成本試點，先拉升微觀精力至 60 分以上再拍板。"
      : posture === "精準試點窗"
        ? "設定單一可量化驗證指標（KPI）與 60 天檢核點，達標才投入第二批資源。"
        : "內外共振條件良好，可主動爭取主導權，同時保留 20% 緩衝餘裕以防外部突發波動。",
    `針對「${meta.title}」，在簽署或啟動前請先完成一頁「反事實最壞情境檢查表」，預先寫下止損紅線。`,
    `目前與你共振度最高的體系為【${living.systemWeights[0]?.name}（${living.systemWeights[0]?.resonancePct}%）】，建議決策前優先交叉核對該盤面的流月提示。`,
  ];

  return {
    scenario,
    scenarioTitle: meta.title,
    macroScore: living.macroCycleScore,
    microEnergy: round1(energy),
    resonanceIndex,
    posture,
    blindSpotRiskPct,
    primaryBlindSpot,
    cbtReframePrompt,
    guardrails,
  };
}


// ============================================================================
// v2.0 Chronobiology Cosinor Micro-Rhythm Engine (CircadiPy / Cosinor OLS)
// ============================================================================

export interface EnergyCheckinPoint {
  id: string;
  /** Day index within cycle (e.g. 0..6 for 7-day rhythm, or continuous day offset) */
  dayIndex: number;
  /** Recorded subjective or wearable-derived energy score (10..100) */
  energy: number;
  label?: string;
}

export const LUNAR_SYNODIC_PERIOD_DAYS = 29.530588;

export interface CosinorHarmonicComponent {
  periodDays: number;
  amplitude: number;
  acrophaseRad: number;
  peakDayOfPeriod: number;
  rSquaredGain: number;
}

export interface CosinorRhythmResult {
  status: "fitted" | "insufficient_samples";
  periodDays: number;
  sampleCount: number;
  /** MESOR: rhythm-adjusted mean baseline */
  mesor: number;
  /** Amplitude: half peak-to-trough swing */
  amplitude: number;
  /** Acrophase in radians [0, 2*pi) */
  acrophaseRad: number;
  /** Peak day offset within period [0, periodDays) */
  peakDayOfPeriod: number;
  /** Goodness-of-fit R^2 in [0, 1] */
  rSquared: number;
  /** Projected current energy at next/latest phase */
  projectedNow: number;
  /** 15-point smooth curve for SVG rendering */
  fittedCurve: Array<{ t: number; value: number }>;
  /** Single 7-day OLS or Dual-Harmonic Ridge (7d + 29.53d synodic cycle when n >= 14) */
  modelKind?: "single_harmonic" | "dual_harmonic_ridge";
  /** Optional secondary lunar/monthly harmonic component when statistically justified */
  lunarHarmonic?: CosinorHarmonicComponent | null;
  summary: string;
}

/**
 * Evaluates a fitted Cosinor model (single or dual-harmonic) at a continuous day offset.
 * Uses canonical Halberg form: M + A1 * cos(w1 * t - phi1) [+ A2 * cos(w2 * t - phi2)].
 */
export function evaluateCosinorAtDay(
  cosinor: CosinorRhythmResult,
  dayOffset: number
): number {
  if (cosinor.status !== "fitted") return clamp(cosinor.mesor, 5, 95);
  const p1 = Math.max(1, cosinor.periodDays || 7);
  const w1 = (2 * Math.PI) / p1;
  let val =
    cosinor.mesor +
    cosinor.amplitude * Math.cos(w1 * dayOffset - cosinor.acrophaseRad);
  if (cosinor.lunarHarmonic && cosinor.lunarHarmonic.amplitude > 0) {
    const p2 = Math.max(7, cosinor.lunarHarmonic.periodDays);
    const w2 = (2 * Math.PI) / p2;
    val +=
      cosinor.lunarHarmonic.amplitude *
      Math.cos(w2 * dayOffset - cosinor.lunarHarmonic.acrophaseRad);
  }
  return clamp(val, 5, 95);
}

/**
 * Gaussian elimination with partial pivoting for small dense linear systems (3x3 / 5x5).
 */
function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = A.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxAbs = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(M[r][col]);
      if (v > maxAbs) {
        maxAbs = v;
        pivot = r;
      }
    }
    if (maxAbs < 1e-10) return null;
    if (pivot !== col) {
      const tmp = M[col];
      M[col] = M[pivot];
      M[pivot] = tmp;
    }
    const diag = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] /= diag;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      if (Math.abs(factor) < 1e-12) continue;
      for (let j = col; j <= n; j++) {
        M[r][j] -= factor * M[col][j];
      }
    }
  }
  return M.map((row) => row[n]);
}

function solve3x3(A: number[][], b: number[]): [number, number, number] | null {
  const det = (m: number[][]) =>
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);

  const d = det(A);
  if (Math.abs(d) < 1e-9) return null;

  const replaceCol = (col: number) =>
    A.map((row, r) => row.map((val, c) => (c === col ? b[r] : val)));

  return [det(replaceCol(0)) / d, det(replaceCol(1)) / d, det(replaceCol(2)) / d];
}

/**
 * Closed-form OLS Cosinor regression:
 * E(t) = M + beta * cos(w*t) + gamma * sin(w*t), w = 2*pi / periodDays
 */
export function fitCosinorRhythm(
  samples: EnergyCheckinPoint[],
  periodDays = 7,
  fallbackEnergy = 68
): CosinorRhythmResult {
  const clean = samples.filter((s) => Number.isFinite(s.dayIndex) && Number.isFinite(s.energy));
  const w = (2 * Math.PI) / Math.max(1, periodDays);

  if (clean.length < 3) {
    const base = round1(clamp(clean.length > 0 ? clean[clean.length - 1].energy : fallbackEnergy, 10, 100));
    const flatCurve = Array.from({ length: 15 }, (_, idx) => ({
      t: round1((idx / 14) * periodDays),
      value: base,
    }));
    return {
      status: "insufficient_samples",
      periodDays,
      sampleCount: clean.length,
      mesor: base,
      amplitude: 0,
      acrophaseRad: 0,
      peakDayOfPeriod: 0,
      rSquared: 0,
      projectedNow: base,
      fittedCurve: flatCurve,
      summary: "記錄至少 3 筆不同時段或日期的精力打卡後，系統將以 Cosinor 餘弦模型自動擬合你的個人精力波峰與低谷相位。",
    };
  }

  let s1 = 0;
  let sc = 0;
  let ss = 0;
  let scc = 0;
  let sss = 0;
  let scs = 0;
  let sy = 0;
  let scy = 0;
  let ssy = 0;

  for (const pt of clean) {
    const c = Math.cos(w * pt.dayIndex);
    const s = Math.sin(w * pt.dayIndex);
    const y = clamp(pt.energy, 5, 100);
    s1 += 1;
    sc += c;
    ss += s;
    scc += c * c;
    sss += s * s;
    scs += c * s;
    sy += y;
    scy += c * y;
    ssy += s * y;
  }

  const sol = solve3x3(
    [
      [s1, sc, ss],
      [sc, scc, scs],
      [ss, scs, sss],
    ],
    [sy, scy, ssy]
  );

  const meanY = sy / s1;
  let [M, beta, gamma] = sol ?? [meanY, 0, 0];
  let amp = Math.sqrt(beta * beta + gamma * gamma);
  let phi = Math.atan2(gamma, beta);
  if (phi < 0) phi += 2 * Math.PI;
  let peakDay = (phi / (2 * Math.PI)) * periodDays;

  let ssTot = 0;
  let ssResSingle = 0;
  for (const pt of clean) {
    const y = clamp(pt.energy, 5, 100);
    const yHat = M + beta * Math.cos(w * pt.dayIndex) + gamma * Math.sin(w * pt.dayIndex);
    ssTot += Math.pow(y - meanY, 2);
    ssResSingle += Math.pow(y - yHat, 2);
  }
  let r2 = ssTot > 1e-6 ? clamp(1 - ssResSingle / ssTot, 0, 1) : 1;

  // Dual-Harmonic Ridge Cosinor (7d social cycle + 29.53d synodic monthly cycle)
  // Activates only when >= 14 samples span >= 12 days AND improves explained variance materially.
  let modelKind: "single_harmonic" | "dual_harmonic_ridge" = "single_harmonic";
  let lunarHarmonic: CosinorHarmonicComponent | null = null;
  const minDay = Math.min(...clean.map((p) => p.dayIndex));
  const maxDay = Math.max(...clean.map((p) => p.dayIndex));
  const daySpan = maxDay - minDay;

  if (clean.length >= 14 && daySpan >= 12 && Math.abs(periodDays - LUNAR_SYNODIC_PERIOD_DAYS) > 5) {
    const w2 = (2 * Math.PI) / LUNAR_SYNODIC_PERIOD_DAYS;
    const ridgeLambda = 0.35;
    const XtX = Array.from({ length: 5 }, () => Array(5).fill(0));
    const Xty = Array(5).fill(0);
    for (const pt of clean) {
      const x = [
        1,
        Math.cos(w * pt.dayIndex),
        Math.sin(w * pt.dayIndex),
        Math.cos(w2 * pt.dayIndex),
        Math.sin(w2 * pt.dayIndex),
      ];
      const y = clamp(pt.energy, 5, 100);
      for (let r = 0; r < 5; r++) {
        Xty[r] += x[r] * y;
        for (let c = 0; c < 5; c++) XtX[r][c] += x[r] * x[c];
      }
    }
    // Regularize harmonic weights only (keep intercept M unpenalized)
    for (let k = 1; k < 5; k++) XtX[k][k] += ridgeLambda;
    const sol5 = solveLinearSystem(XtX, Xty);
    if (sol5) {
      const [M2, b1, g1, b2, g2] = sol5;
      const amp2 = Math.sqrt(b2 * b2 + g2 * g2);
      let ssResDual = 0;
      for (const pt of clean) {
        const y = clamp(pt.energy, 5, 100);
        const yHat =
          M2 +
          b1 * Math.cos(w * pt.dayIndex) +
          g1 * Math.sin(w * pt.dayIndex) +
          b2 * Math.cos(w2 * pt.dayIndex) +
          g2 * Math.sin(w2 * pt.dayIndex);
        ssResDual += Math.pow(y - yHat, 2);
      }
      const r2Dual = ssTot > 1e-6 ? clamp(1 - ssResDual / ssTot, 0, 1) : r2;
      const r2Gain = r2Dual - r2;
      if (r2Gain >= 0.04 && amp2 >= 1.5) {
        M = M2;
        beta = b1;
        gamma = g1;
        amp = Math.sqrt(b1 * b1 + g1 * g1);
        phi = Math.atan2(g1, b1);
        if (phi < 0) phi += 2 * Math.PI;
        peakDay = (phi / (2 * Math.PI)) * periodDays;
        let phi2 = Math.atan2(g2, b2);
        if (phi2 < 0) phi2 += 2 * Math.PI;
        const peakDay2 = (phi2 / (2 * Math.PI)) * LUNAR_SYNODIC_PERIOD_DAYS;
        r2 = r2Dual;
        modelKind = "dual_harmonic_ridge";
        lunarHarmonic = {
          periodDays: round1(LUNAR_SYNODIC_PERIOD_DAYS),
          amplitude: round1(amp2),
          acrophaseRad: Math.round(phi2 * 1000) / 1000,
          peakDayOfPeriod: round1(peakDay2),
          rSquaredGain: Math.round(r2Gain * 1000) / 1000,
        };
      }
    }
  }

  const latestT = clean[clean.length - 1].dayIndex;
  const evalAt = (t: number) => {
    let val = M + beta * Math.cos(w * t) + gamma * Math.sin(w * t);
    if (lunarHarmonic) {
      const w2 = (2 * Math.PI) / LUNAR_SYNODIC_PERIOD_DAYS;
      val += lunarHarmonic.amplitude * Math.cos(w2 * t - lunarHarmonic.acrophaseRad);
    }
    return val;
  };
  const projectedNow = round1(clamp(evalAt(latestT), 10, 100));

  const fittedCurve = Array.from({ length: 15 }, (_, idx) => {
    const t = (idx / 14) * periodDays;
    return { t: round1(t), value: round1(clamp(evalAt(t), 8, 100)) };
  });

  const summary =
    modelKind === "dual_harmonic_ridge" && lunarHarmonic
      ? `已依 ${clean.length} 筆紀錄擬合雙頻諧波（${periodDays} 日＋${lunarHarmonic.periodDays} 日月節律）Ridge Cosinor：基線 M=${round1(M)}、週振幅 ±${round1(amp)}、月振幅 ±${lunarHarmonic.amplitude}（擬合度 R²=${Math.round(r2 * 100)}%，月週期增益 +${Math.round(lunarHarmonic.rSquaredGain * 100)}%）。`
      : `已依 ${clean.length} 筆紀錄擬合 ${periodDays} 日 Cosinor 節律：精力中值基線 M=${round1(M)}、振幅 ±${round1(amp)}，高峰落在週期第 ${round1(peakDay)} 天（擬合度 R²=${Math.round(r2 * 100)}%）。`;

  return {
    status: "fitted",
    periodDays,
    sampleCount: clean.length,
    mesor: round1(clamp(M, 10, 100)),
    amplitude: round1(amp),
    acrophaseRad: Math.round(phi * 1000) / 1000,
    peakDayOfPeriod: round1(peakDay),
    rSquared: Math.round(r2 * 1000) / 1000,
    projectedNow,
    fittedCurve,
    modelKind,
    lunarHarmonic,
    summary,
  };
}

// ============================================================================
// v2.0 Structural Causal Model (SCM / DAG) & DoWhy-style Refutation Analysis
// ============================================================================

export interface ScmCounterfactualReport extends DecisionGuardrailPreview {
  dagEquation: string;
  assumptions: string[];
  expectedOutcomeImpulse: number;
  expectedOutcomeGuarded: number;
  /** Average Treatment Effect of applying CBT guardrails: E[Y|do(guarded)] - E[Y|do(impulse)] */
  ateWithGuardrail: number;
  /** Minimum unobserved external shock U (0..50 pts) that would flip posture into defensive mode */
  unobservedConfounderFlipThreshold: number;
  refutationVerdict: "穩健（抗干擾餘裕高）" | "中等敏感（須設止損）" | "高度敏感（建議降速）";
  refutationSummary: string;
}

export function buildScmCounterfactualAnalysis(
  living: BayesianLivingChartResult,
  microEnergy: number,
  scenario: DecisionScenarioId,
  cosinor?: CosinorRhythmResult
): ScmCounterfactualReport {
  const effectiveEnergy =
    cosinor && cosinor.status === "fitted" ? cosinor.projectedNow : microEnergy;
  const base = buildPhase1DecisionGuardrails(living, effectiveEnergy, scenario);

  // Structural equations under explicit unobserved confounder U (default E[U] = 0)
  const riskDrag = base.blindSpotRiskPct * 0.28;
  const expectedOutcomeImpulse = round1(clamp(base.resonanceIndex - riskDrag, 12, 92));
  // Intervention do(A = CBT Guardrail) attenuates blind-spot drag by ~55%
  const guardrailUplift = round1(clamp(riskDrag * 0.55 + (living.overallConfidencePct / 100) * 3.5, 4, 24));
  const expectedOutcomeGuarded = round1(clamp(expectedOutcomeImpulse + guardrailUplift, 18, 96));

  // Refutation sensitivity: how large an adverse unobserved shock U flips resonance below 52 (defensive threshold)
  const marginAboveDefensive = Math.max(0, base.resonanceIndex - 52);
  // Assuming U has structural path weight 0.65 on net decision quality
  const flipThreshold = round1(clamp(marginAboveDefensive / 0.65, 2, 65));

  const refutationVerdict: ScmCounterfactualReport["refutationVerdict"] =
    flipThreshold >= 24
      ? "穩健（抗干擾餘裕高）"
      : flipThreshold >= 10
        ? "中等敏感（須設止損）"
        : "高度敏感（建議降速）";

  const assumptions = [
    "無未觀測之立即性財務破產或健康急症衝擊（預設未觀測干擾 E[U] = 0）。",
    `後驗 6D 行為向量（信心度 ${living.overallConfidencePct}%）能代表你未來 3–6 個月的真實行為慣性。`,
    cosinor && cosinor.status === "fitted"
      ? `Cosinor 生理節律（R²=${Math.round(cosinor.rSquared * 100)}%）於近期維持穩定週期。`
      : "目前以單點微觀精力估計中介變數 E_t，建議累積 3 筆以上打卡以啟用 Cosinor 曲線。",
  ];

  const refutationSummary =
    base.posture === "蓄力防呆窗"
      ? `目前共振指數（${base.resonanceIndex}）已位於防呆警戒線（52）附近，對未觀測外部變數 U 高度敏感（僅需 ${flipThreshold} 點負向衝擊即惡化），強行重倉的期望值偏低。`
      : `反駁敏感度檢驗：若外部出現強度達 ${flipThreshold} 點以上的未觀測負向衝擊 U（例如突發市場劇震或關鍵夥伴退出），目前「${base.posture}」將翻轉為「蓄力防呆窗」；啟用 CBT 護欄預估可帶來 +${guardrailUplift} 分的期望決策品質提升（ATE）。`;

  return {
    ...base,
    dagEquation: "{先天先驗 C, 宏觀流年 M_t, 未觀測干擾 U} → 微觀節律 E_t → 決策結果 Y  |  干預 do(CBT護欄) → Y",
    assumptions,
    expectedOutcomeImpulse,
    expectedOutcomeGuarded,
    ateWithGuardrail: guardrailUplift,
    unobservedConfounderFlipThreshold: flipThreshold,
    refutationVerdict,
    refutationSummary,
  };
}
