/**
 * Neuro-Symbolic Computational Metaphysics & Modern Psychology Lab Engine (NS-CM v5.0 Experimental)
 *
 * Strictly isolated standalone experimental module for `/living-chart` Lab.
 * Does NOT mutate or alter any existing classical calculation engines.
 * Clean-room MIT TypeScript implementation inspired by:
 * - Generalized Annotated Temporal Graph Logic (PyReason concept)
 * - Stratified Datalog & Provenance Trees (LemmaLog / bazi-pro concept)
 * - Birth-Time Perturbation Invariance Analysis (bodygraph-api concept)
 * - Dempster-Shafer Conflict-Preserving Evidence Fusion
 * - Modern Empirical Psychology v4.0 (HEXACO + Schwartz Values, SDT + JD-R Burnout, Schema + ACT + Regional Safety)
 */

import type { ElementName, UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  ANTHROPOLOGICAL_LIFE_STAGES,
  CULTURAL_HUB_DB,
  LIUQI_BY_BRANCH,
  MORAL_FOUNDATIONS_DB,
  WUYUN_BY_STEM,
  type AnthropologicalLifeStage,
  type CulturalHubProfile,
  type MoralFoundationArchetype,
} from "@/lib/data/anthropologyPsychMetaphysicsDb";

export const LAB_ENGINE_VERSION = "NS-CM-v8.0-conformal-cpd-bandit-network";

export interface ProvenanceNode {
  id: string;
  stratum: 0 | 1 | 2 | 3;
  sourceSystem: "八字子平" | "紫微飛星" | "西洋占星" | "跨脈融合" | "現代心理";
  ruleCode: string;
  claim: string;
  evidencePath: string;
  interval: [number, number]; // Annotated truth interval [l, u] in [0, 1]
}

// ---------------------------------------------------------------------------
// Module A: BaZi Coupled Element Flow (Fixed-Point Iteration) & 4-Layer YongShen
// ---------------------------------------------------------------------------

const ELEMENTS: ElementName[] = ["木", "火", "土", "金", "水"];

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

const GENERATED_BY: Record<ElementName, ElementName> = {
  木: "水",
  火: "木",
  土: "火",
  金: "土",
  水: "金",
};

export interface ElementFlowRow {
  element: ElementName;
  rawPct: number;
  postFlowPct: number;
  deltaPct: number;
  role: "流通樞紐" | "過旺需洩" | "偏弱待補" | "中和流轉";
}

export interface FourLayerYongShen {
  tiaoHou: { label: string; elements: ElementName[]; rationale: string };
  fuYi: { label: string; elements: ElementName[]; rationale: string };
  geJu: { label: string; patternName: string; rationale: string };
  tongGuan: { label: string; element: ElementName | null; rationale: string };
  diseases: Array<{ name: string; severity: "顯著" | "輕微"; remedy: string }>;
}

export interface BaZiNeuroSymbolicAudit {
  flowRows: ElementFlowRow[];
  bottleneckElement: ElementName;
  convergenceResidual: number;
  fourLayerYongShen: FourLayerYongShen;
  provenance: ProvenanceNode[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

function round3(v: number): number {
  return Math.round(v * 1000) / 1000;
}

export function computeElementFlowAndYongShen(
  analysis: UnifiedAnalysisResponse,
): BaZiNeuroSymbolicAudit {
  const bazi = analysis.bazi;
  const rawVec: Record<ElementName, number> = {
    木: bazi.elements?.木?.pct ?? 20,
    火: bazi.elements?.火?.pct ?? 20,
    土: bazi.elements?.土?.pct ?? 20,
    金: bazi.elements?.金?.pct ?? 20,
    水: bazi.elements?.水?.pct ?? 20,
  };

  // Coupled 5x5 generative/controlling damped flow: e^(k+1) = normalize(e^k + eta * A_eff * e^k)
  let current: Record<ElementName, number> = { ...rawVec };
  const eta = 0.08;
  const genCoeff = 0.28;
  const ctrlCoeff = 0.22;
  let lastResidual = 0;

  for (let step = 0; step < 12; step++) {
    const next: Record<ElementName, number> = { ...current };
    for (const el of ELEMENTS) {
      const parent = GENERATED_BY[el];
      const child = GENERATES[el];
      const controller = ELEMENTS.find((k) => CONTROLS[k] === el) ?? "金";
      const target = CONTROLS[el];

      const inflow = genCoeff * current[parent];
      const outflowDrain = 0.14 * current[child];
      const controlledLoss = ctrlCoeff * current[controller] * (current[controller] > current[el] ? 1.15 : 0.75);
      const controllingCost = 0.08 * current[target];

      // Month commander boost if dayMaster deLing aligns
      const monthBonus = bazi.dayMaster.deLing && el === bazi.dayMaster.element ? 1.8 : 0;
      const delta = eta * (inflow - outflowDrain - controlledLoss - controllingCost + monthBonus);
      next[el] = clamp(current[el] + delta, 2, 75);
    }

    const sum = ELEMENTS.reduce((acc, el) => acc + next[el], 0) || 100;
    let residual = 0;
    for (const el of ELEMENTS) {
      next[el] = (next[el] / sum) * 100;
      residual += Math.abs(next[el] - current[el]);
    }
    lastResidual = residual;
    current = next;
  }

  // Detect two strongest battling elements for TongGuan (通關)
  const sorted = [...ELEMENTS].sort((a, b) => current[b] - current[a]);
  const top1 = sorted[0];
  const top2 = sorted[1];
  const weakest = sorted[sorted.length - 1];

  let tongGuanEl: ElementName | null = null;
  let tongGuanRationale = "五行勢力未出現劇烈兩強對峙，無需強制通關。";
  if (CONTROLS[top1] === top2 && current[top1] >= 24 && current[top2] >= 20) {
    tongGuanEl = GENERATES[top1];
    tongGuanRationale = `${top1}（${round1(current[top1])}%）與${top2}（${round1(current[top2])}%）形成相戰格局，取「${tongGuanEl}」洩${top1}生${top2}以化戰為生。`;
  } else if (CONTROLS[top2] === top1 && current[top1] >= 24 && current[top2] >= 20) {
    tongGuanEl = GENERATES[top2];
    tongGuanRationale = `${top2}（${round1(current[top2])}%）與${top1}（${round1(current[top1])}%）形成相戰格局，取「${tongGuanEl}」作為流通橋樑。`;
  }

  // Climate (調候) heuristic from tiaoHou string or month branch
  const tiaoHouText = bazi.dayMaster.tiaoHou || "";
  const tiaoHouEls: ElementName[] = ELEMENTS.filter((el) => tiaoHouText.includes(el));
  if (tiaoHouEls.length === 0) {
    tiaoHouEls.push(bazi.dayMaster.xiYong?.[0] ?? "火");
  }

  // Pattern diseases (五類格局之病 detection from pillars tenGod + hiddenStems)
  const diseases: FourLayerYongShen["diseases"] = [];
  const allTenGodNames: string[] = [];
  for (const pil of bazi.pillars ?? []) {
    if (pil.tenGod) allTenGodNames.push(pil.tenGod);
    for (const hs of pil.hiddenStems ?? []) {
      if (hs.tenGod) allTenGodNames.push(hs.tenGod);
    }
  }
  const countGod = (kw: string) => allTenGodNames.filter((n) => n.includes(kw)).length;

  const zhengGuan = countGod("正官");
  const qiSha = countGod("七殺");
  const shangGuan = countGod("傷官");
  const caiXing = countGod("正財") + countGod("偏財");
  const yinXing = countGod("正印") + countGod("偏印");
  const biJie = countGod("比肩") + countGod("劫財");
  const shiShen = countGod("食神");
  const pianYin = countGod("偏印");

  if (zhengGuan > 0 && qiSha > 0) {
    diseases.push({
      name: "官殺混雜",
      severity: zhengGuan + qiSha >= 3 ? "顯著" : "輕微",
      remedy: "宜「去留清純」（合殺留官或制殺），聚焦單一核心賽道避免多頭承壓。",
    });
  }
  if (shangGuan > 0 && zhengGuan > 0) {
    diseases.push({
      name: "傷官見官",
      severity: shangGuan >= 2 ? "顯著" : "輕微",
      remedy: "宜取「財星通關」或「正印佩印」，將鋒芒轉化為制度內的專業影響力。",
    });
  }
  if (caiXing >= 3 && yinXing > 0 && bazi.dayMaster.strengthScore < 48) {
    diseases.push({
      name: "財星破印",
      severity: "顯著",
      remedy: "宜「比劫護印」或節制過度擴張，先穩住根基與長期信用再談變現。",
    });
  }
  if (biJie >= 3 && caiXing > 0) {
    diseases.push({
      name: "比劫奪財",
      severity: "輕微",
      remedy: "宜「官殺制劫」或「食傷生財」，合夥須以明確合約界定股權與分潤。",
    });
  }
  if (pianYin >= 2 && shiShen > 0) {
    diseases.push({
      name: "梟神奪食",
      severity: "輕微",
      remedy: "宜「偏財制梟」，避免過度內耗空想，以具體產出與市場回饋打破停滯。",
    });
  }

  const flowRows: ElementFlowRow[] = ELEMENTS.map((el) => {
    const rawPct = round1(rawVec[el]);
    const postFlowPct = round1(current[el]);
    const deltaPct = round1(postFlowPct - rawPct);
    let role: ElementFlowRow["role"] = "中和流轉";
    if (el === tongGuanEl) role = "流通樞紐";
    else if (postFlowPct >= 28) role = "過旺需洩";
    else if (postFlowPct <= 12) role = "偏弱待補";
    return { element: el, rawPct, postFlowPct, deltaPct, role };
  });

  const bottleneckElement = tongGuanEl ?? weakest;

  const provenance: ProvenanceNode[] = [
    {
      id: "bazi-flow-01",
      stratum: 1,
      sourceSystem: "八字子平",
      ruleCode: "BZ-FLOW-ODE",
      claim: `五行阻尼流通後，能量主峰落於「${top1}」（${round1(current[top1])}%），流通關鍵樞紐為「${bottleneckElement}」。`,
      evidencePath: `原局比例 ${ELEMENTS.map((e) => `${e}${round1(rawVec[e])}%`).join("/")} → 12 步生剋耦合收斂`,
      interval: [0.72, 0.91],
    },
    {
      id: "bazi-ys-02",
      stratum: 2,
      sourceSystem: "八字子平",
      ruleCode: "BZ-4LAYER-YS",
      claim: `四層裁決分離：調候取「${tiaoHouEls.join("、")}」、扶抑取「${(bazi.dayMaster.xiYong ?? []).join("、") || "中和"}」、格局為「${bazi.dayMaster.patternName}」。`,
      evidencePath: `日主 ${bazi.dayMaster.gan}${bazi.dayMaster.element}（${bazi.dayMaster.strengthLabel} ${bazi.dayMaster.strengthScore}分）× ${diseases.length} 項格局之病檢核`,
      interval: [0.68, 0.88],
    },
  ];

  return {
    flowRows,
    bottleneckElement,
    convergenceResidual: round3(lastResidual),
    fourLayerYongShen: {
      tiaoHou: {
        label: "第一層・調候用神（寒暖燥濕）",
        elements: tiaoHouEls,
        rationale: tiaoHouText || `依月令氣候優先調節命局寒暖燥濕，以「${tiaoHouEls.join("、")}」為首要氣候藥方。`,
      },
      fuYi: {
        label: "第二層・扶抑用神（身強弱平衡）",
        elements: bazi.dayMaster.xiYong?.length ? bazi.dayMaster.xiYong : [bottleneckElement],
        rationale: `日主「${bazi.dayMaster.gan}${bazi.dayMaster.element}」處於${bazi.dayMaster.strengthLabel}（${bazi.dayMaster.strengthScore}分），宜順勢扶抑。`,
      },
      geJu: {
        label: "第三層・格局用神（成敗與清純）",
        patternName: bazi.dayMaster.patternName || "常格中和",
        rationale:
          diseases.length > 0
            ? `檢出 ${diseases.map((d) => d.name).join("、")}，格局優先以「去病留清」為上。`
            : "原局格局清純、未見嚴重破格衝突，順用主星氣勢即可。",
      },
      tongGuan: {
        label: "第四層・通關用神（化解兩強相戰）",
        element: tongGuanEl,
        rationale: tongGuanRationale,
      },
      diseases,
    },
    provenance,
  };
}

// ---------------------------------------------------------------------------
// Module B: ZiWei 12-Palace Signed Directed Sihua Multigraph (PyReason Concept)
// ---------------------------------------------------------------------------

const STEM_SIHUA_TABLE: Record<string, { lu: string; quan: string; ke: string; ji: string }> = {
  甲: { lu: "廉貞", quan: "破軍", ke: "武曲", ji: "太陽" },
  乙: { lu: "天機", quan: "天梁", ke: "紫微", ji: "太陰" },
  丙: { lu: "天同", quan: "天機", ke: "文昌", ji: "廉貞" },
  丁: { lu: "太陰", quan: "天同", ke: "天機", ji: "巨門" },
  戊: { lu: "貪狼", quan: "太陰", ke: "右弼", ji: "天機" },
  己: { lu: "武曲", quan: "貪狼", ke: "天梁", ji: "文曲" },
  庚: { lu: "太陽", quan: "武曲", ke: "太陰", ji: "天同" },
  辛: { lu: "巨門", quan: "太陽", ke: "文曲", ji: "文昌" },
  壬: { lu: "天梁", quan: "紫微", ke: "左輔", ji: "武曲" },
  癸: { lu: "破軍", quan: "巨門", ke: "太陰", ji: "貪狼" },
};

export interface SihuaDirectedEdge {
  fromPalace: string;
  fromStem: string;
  toPalace: string;
  star: string;
  sihua: "化祿" | "化權" | "化科" | "化忌";
  weight: number;
  isSelfTransform: boolean;
  clashPalace: string;
}

export interface PalaceAnnotatedState {
  palaceName: string;
  stem: string;
  resourceInterval: [number, number]; // [l, u] for inflowing Lu/Quan/Ke
  pressureInterval: [number, number]; // [l, u] for inflowing Ji + opposite clash
  netScore: number;
  selfTransforms: string[];
  twoHopChains: string[];
}

export interface ZiWeiSihuaGraphResult {
  edges: SihuaDirectedEdge[];
  palaceStates: PalaceAnnotatedState[];
  topResourcePalace: PalaceAnnotatedState;
  topPressurePalace: PalaceAnnotatedState;
  multiHopChains: string[];
  provenance: ProvenanceNode[];
}

export function computeZiWeiSihuaGraph(
  analysis: UnifiedAnalysisResponse,
): ZiWeiSihuaGraphResult {
  const palaces = analysis.ziwei?.palaces ?? [];
  const starToPalace = new Map<string, { name: string; index: number }>();

  for (const p of palaces) {
    for (const s of [...(p.majorStars ?? []), ...(p.minorStars ?? [])]) {
      if (!("borrowed" in s && s.borrowed) && !starToPalace.has(s.name)) {
        starToPalace.set(s.name, { name: p.name, index: p.index });
      }
    }
  }

  const edges: SihuaDirectedEdge[] = [];
  const palaceByIndex = new Map(palaces.map((p) => [p.index, p]));

  for (const p of palaces) {
    const rule = STEM_SIHUA_TABLE[p.heavenlyStem];
    if (!rule) continue;
    const entries: Array<{ sihua: SihuaDirectedEdge["sihua"]; star: string; weight: number }> = [
      { sihua: "化祿", star: rule.lu, weight: 1.0 },
      { sihua: "化權", star: rule.quan, weight: 0.7 },
      { sihua: "化科", star: rule.ke, weight: 0.5 },
      { sihua: "化忌", star: rule.ji, weight: -1.0 },
    ];
    for (const item of entries) {
      const target = starToPalace.get(item.star);
      if (!target) continue;
      const oppIndex = (target.index + 6) % 12;
      const clashPalace = palaceByIndex.get(oppIndex)?.name ?? "對宮";
      edges.push({
        fromPalace: p.name,
        fromStem: p.heavenlyStem,
        toPalace: target.name,
        star: item.star,
        sihua: item.sihua,
        weight: item.weight,
        isSelfTransform: target.name === p.name,
        clashPalace,
      });
    }
  }

  // Compute 1-hop & 2-hop propagation chains (忌轉忌 / 祿轉祿)
  const multiHopChains: string[] = [];
  const jiOut = new Map<string, SihuaDirectedEdge>();
  const luOut = new Map<string, SihuaDirectedEdge>();
  for (const e of edges) {
    if (e.sihua === "化忌") jiOut.set(e.fromPalace, e);
    if (e.sihua === "化祿") luOut.set(e.fromPalace, e);
  }

  const keyPalaces = ["命宮", "官祿宮", "財帛宮", "夫妻宮", "遷移宮", "福德宮"];
  for (const start of keyPalaces) {
    const hop1Ji = jiOut.get(start);
    if (hop1Ji && !hop1Ji.isSelfTransform) {
      const hop2Ji = jiOut.get(hop1Ji.toPalace);
      if (hop2Ji) {
        multiHopChains.push(
          `[忌轉忌壓力鏈] ${start}(${hop1Ji.fromStem}) ─${hop1Ji.star}忌→ ${hop1Ji.toPalace}(${hop2Ji.fromStem}) ─${hop2Ji.star}忌→ ${hop2Ji.toPalace}（沖${hop2Ji.clashPalace}）`,
        );
      }
    }
    const hop1Lu = luOut.get(start);
    if (hop1Lu && !hop1Lu.isSelfTransform) {
      const hop2Lu = luOut.get(hop1Lu.toPalace);
      if (hop2Lu) {
        multiHopChains.push(
          `[祿轉祿資源鏈] ${start}(${hop1Lu.fromStem}) ─${hop1Lu.star}祿→ ${hop1Lu.toPalace}(${hop2Lu.fromStem}) ─${hop2Lu.star}祿→ ${hop2Lu.toPalace}`,
        );
      }
    }
  }

  const palaceStates: PalaceAnnotatedState[] = palaces.map((p) => {
    const incomingPos = edges
      .filter((e) => e.toPalace === p.name && e.weight > 0)
      .reduce((acc, e) => acc + e.weight, 0);
    const incomingJi = edges
      .filter((e) => e.toPalace === p.name && e.sihua === "化忌")
      .length;
    const clashJi = edges
      .filter((e) => e.clashPalace === p.name && e.sihua === "化忌")
      .length;
    const selfTransforms = edges
      .filter((e) => e.fromPalace === p.name && e.isSelfTransform)
      .map((e) => `自${e.sihua}(${e.star})`);

    const resL = round3(clamp(incomingPos / 5.5, 0.08, 0.88));
    const resU = round3(clamp(resL + 0.14, resL, 0.98));
    const pressRaw = incomingJi * 0.24 + clashJi * 0.18 + (selfTransforms.some((s) => s.includes("忌")) ? 0.15 : 0);
    const pressL = round3(clamp(pressRaw, 0.05, 0.86));
    const pressU = round3(clamp(pressL + 0.13, pressL, 0.98));

    const relatedChains = multiHopChains.filter((c) => c.includes(p.name)).slice(0, 2);

    return {
      palaceName: p.name,
      stem: p.heavenlyStem,
      resourceInterval: [resL, resU],
      pressureInterval: [pressL, pressU],
      netScore: round1((resL - pressL) * 100),
      selfTransforms,
      twoHopChains: relatedChains,
    };
  });

  const fallbackState: PalaceAnnotatedState = {
    palaceName: "命宮",
    stem: "甲",
    resourceInterval: [0.4, 0.55],
    pressureInterval: [0.25, 0.38],
    netScore: 15,
    selfTransforms: [],
    twoHopChains: [],
  };

  const topResourcePalace =
    [...palaceStates].sort((a, b) => b.resourceInterval[0] - a.resourceInterval[0])[0] ?? fallbackState;
  const topPressurePalace =
    [...palaceStates].sort((a, b) => b.pressureInterval[0] - a.pressureInterval[0])[0] ?? fallbackState;

  const provenance: ProvenanceNode[] = [
    {
      id: "zw-graph-01",
      stratum: 2,
      sourceSystem: "紫微飛星",
      ruleCode: "ZW-SIHUA-MULTIGRAPH",
      claim: `十二宮飛星有向圖共展開 ${edges.length} 條四化邊；資源匯聚樞紐為「${topResourcePalace.palaceName}」（區間 [${topResourcePalace.resourceInterval[0]}, ${topResourcePalace.resourceInterval[1]}]），張力匯聚樞紐為「${topPressurePalace.palaceName}」（區間 [${topPressurePalace.pressureInterval[0]}, ${topPressurePalace.pressureInterval[1]}]）。`,
      evidencePath: multiHopChains[0] ?? `${topPressurePalace.palaceName} 受到多宮化忌入宮或對宮沖照`,
      interval: topPressurePalace.pressureInterval,
    },
  ];

  return {
    edges,
    palaceStates,
    topResourcePalace,
    topPressurePalace,
    multiHopChains: multiHopChains.slice(0, 6),
    provenance,
  };
}

// ---------------------------------------------------------------------------
// Module C: Birth-Time Perturbation & Invariance Sweep (bodygraph-api concept)
// ---------------------------------------------------------------------------

export interface BirthTimeFeatureStability {
  featureName: string;
  system: string;
  invarianceScore: number; // 0..1
  status: "完全穩健" | "邊界敏感" | "高度易變";
  detail: string;
}

export interface BirthTimeSensitivityReport {
  uncertaintyMinutes: number;
  trueSolarTimeText: string;
  overallInvariance: number; // 0..100
  grade: "高度穩健" | "邊界敏感" | "建議定時校盤";
  features: BirthTimeFeatureStability[];
  rectificationHint: string;
}

function parseMinutesFromClock(clockText: string): number {
  const m = clockText.match(/(\d{1,2}):(\d{2})/);
  if (!m) return 12 * 60;
  return clamp(parseInt(m[1], 10) * 60 + parseInt(m[2], 10), 0, 1439);
}

export function computeBirthTimeSensitivity(
  analysis: UnifiedAnalysisResponse,
  uncertaintyMinutes = 30,
): BirthTimeSensitivityReport {
  const safeUnc = clamp(Math.round(uncertaintyMinutes), 5, 180);
  const clockText = analysis.bazi?.trueSolar?.trueSolarTime ?? "12:00";
  const baseMin = parseMinutesFromClock(clockText);
  const ascDeg = analysis.natalChart?.ascendantDegree ?? 15;

  // Sample 21 points uniformly across [-safeUnc, +safeUnc]
  const samples = 21;
  const shichenIndex = (min: number) => Math.floor(((min + 60) % 1440) / 120);
  const baseShichen = shichenIndex(baseMin);
  const baseDaySwitch = baseMin >= 23 * 60;

  let sameShichen = 0;
  let sameDay = 0;
  let sameAscSign = 0;
  let sameHouseAxis = 0;

  const baseAscSignIdx = Math.floor((((ascDeg % 360) + 360) % 360) / 30);

  for (let i = 0; i < samples; i++) {
    const offset = -safeUnc + (2 * safeUnc * i) / (samples - 1);
    const shiftedMin = ((baseMin + offset) % 1440 + 1440) % 1440;
    if (shichenIndex(shiftedMin) === baseShichen) sameShichen++;
    if ((shiftedMin >= 23 * 60) === baseDaySwitch) sameDay++;

    // Ascendant advances ~1 degree every 4 minutes on average
    const shiftedAsc = (((ascDeg + offset / 4) % 360) + 360) % 360;
    if (Math.floor(shiftedAsc / 30) === baseAscSignIdx) sameAscSign++;
    // MC/House cusp sensitivity (~12 degrees tolerance)
    if (Math.abs(offset / 4) <= 12) sameHouseAxis++;
  }

  const invShichen = round3(sameShichen / samples);
  const invDay = round3(sameDay / samples);
  const invAsc = round3(sameAscSign / samples);
  const invHouse = round3(sameHouseAxis / samples);

  const toStatus = (score: number): BirthTimeFeatureStability["status"] =>
    score >= 0.95 ? "完全穩健" : score >= 0.7 ? "邊界敏感" : "高度易變";

  const features: BirthTimeFeatureStability[] = [
    {
      featureName: "八字年／月／日三柱與五行主軸",
      system: "八字子平",
      invarianceScore: invDay,
      status: toStatus(invDay),
      detail:
        invDay >= 0.95
          ? "遠離 23:00 子時換日邊界，日主與月令格局 100% 穩定。"
          : "接近晚子時（23:00）交界，日柱可能跨日跳變，需比對過往流年事件定盤。",
    },
    {
      featureName: "八字時柱與紫微斗數十二宮位",
      system: "八字 × 紫微",
      invarianceScore: invShichen,
      status: toStatus(invShichen),
      detail:
        invShichen >= 0.95
          ? `在 ±${safeUnc} 分鐘誤差內完全位於同一時辰，紫微命宮與飛星四化不跳宮。`
          : `落於兩小時時辰交界附近，±${safeUnc} 分鐘內有 ${Math.round((1 - invShichen) * 100)}% 機率切換時柱與紫微命宮。`,
    },
    {
      featureName: "西洋占星上升星座（ASC）",
      system: "西洋占星",
      invarianceScore: invAsc,
      status: toStatus(invAsc),
      detail:
        invAsc >= 0.95
          ? `目前上升度數（${round1(ascDeg % 30)}°）距換座線安全，上升主星與命主星穩定。`
          : `上升點接近星座交界（${round1(ascDeg % 30)}°），誤差區間內可能跨入相鄰上升星座。`,
    },
    {
      featureName: "後天十二宮位軸線（ASC/MC）",
      system: "西洋占星 × 七政",
      invarianceScore: invHouse,
      status: toStatus(invHouse),
      detail:
        invHouse >= 0.95
          ? "宮位軸線位移小於 12°，事業天頂（MC）與主要宮位落點維持一致。"
          : "誤差偏大時部分行星可能滑入相鄰宮位，建議優先參考相位與星體尊貴。",
    },
  ];

  const overallInvariance = Math.round(
    (invDay * 0.3 + invShichen * 0.35 + invAsc * 0.25 + invHouse * 0.1) * 100,
  );
  const grade: BirthTimeSensitivityReport["grade"] =
    overallInvariance >= 88 ? "高度穩健" : overallInvariance >= 68 ? "邊界敏感" : "建議定時校盤";

  const rectificationHint =
    grade === "高度穩健"
      ? `在 ±${safeUnc} 分鐘生時誤差下，核心結構穩健度達 ${overallInvariance}%，可直接信任跨系統結論。`
      : `在 ±${safeUnc} 分鐘誤差下檢出交界敏感項，建議透過下方「人生里程碑共振日誌」記錄 2–3 件重大年份事件進行貝氏定盤。`;

  return {
    uncertaintyMinutes: safeUnc,
    trueSolarTimeText: clockText,
    overallInvariance,
    grade,
    features,
    rectificationHint,
  };
}

// ---------------------------------------------------------------------------
// Module D: Dempster-Shafer Cross-System Conflict-Preserving Fusion
// ---------------------------------------------------------------------------

export interface SystemBeliefMass {
  systemName: string;
  belief: number; // Support for expansion / flow
  disbelief: number; // Support for tension / structural caution
  uncertainty: number; // Epistemic slack
  rawScore: number;
}

export interface DempsterShaferFusionResult {
  systems: SystemBeliefMass[];
  combinedBelief: number;
  combinedDisbelief: number;
  combinedUncertainty: number;
  conflictMassK: number; // 0..0.99
  regime: "high_resonance" | "moderate_blend" | "high_tension_divergence";
  regimeLabel: string;
  interpretation: string;
  provenance: ProvenanceNode[];
}

export function computeDempsterShaferFusion(
  analysis: UnifiedAnalysisResponse,
): DempsterShaferFusionResult {
  const summaries = analysis.crossVerification?.systemSummaries ?? [];
  const baseItems: Array<{ name: string; score: number }> =
    summaries.length >= 3
      ? summaries.slice(0, 6).map((s) => ({ name: s.name, score: s.avgScore }))
      : [
          { name: "子平八字", score: analysis.bazi?.dayMaster?.strengthScore ?? 62 },
          { name: "紫微斗數", score: Math.max(35, 78 - (analysis.ziwei?.huaJiAlerts?.length ?? 0) * 12) },
          { name: "西洋占星", score: analysis.crossVerification?.westAvgScore ?? 65 },
          { name: "跨脈綜效", score: analysis.crossVerification?.overallResonanceScore ?? 68 },
        ];

  const systems: SystemBeliefMass[] = baseItems.map((item) => {
    const norm = clamp(item.score / 100, 0.1, 0.92);
    const uncertainty = 0.22;
    const usable = 1 - uncertainty;
    const belief = round3(usable * norm);
    const disbelief = round3(usable * (1 - norm));
    return {
      systemName: item.name,
      belief,
      disbelief,
      uncertainty,
      rawScore: Math.round(item.score),
    };
  });

  // Iterative Dempster's Rule of Combination on frame {Expansion, Tension}
  let mB = systems[0].belief;
  let mD = systems[0].disbelief;
  let mU = systems[0].uncertainty;
  let cumulativeConflict = 0;

  for (let i = 1; i < systems.length; i++) {
    const s = systems[i];
    const k = mB * s.disbelief + mD * s.belief;
    cumulativeConflict = 1 - (1 - cumulativeConflict) * (1 - k);
    const denom = Math.max(0.05, 1 - k);
    const nextB = (mB * s.belief + mB * s.uncertainty + mU * s.belief) / denom;
    const nextD = (mD * s.disbelief + mD * s.uncertainty + mU * s.disbelief) / denom;
    const nextU = (mU * s.uncertainty) / denom;
    mB = nextB;
    mD = nextD;
    mU = nextU;
  }

  // Pairwise spread also contributes to real-world divergence check
  const scores = systems.map((s) => s.rawScore);
  const spread = Math.max(...scores) - Math.min(...scores);
  const conflictMassK = round3(clamp(cumulativeConflict * 0.65 + (spread / 100) * 0.35, 0.04, 0.92));

  let regime: DempsterShaferFusionResult["regime"] = "moderate_blend";
  let regimeLabel = "溫和混合期（漸進校準）";
  let interpretation =
    "各命理體系大致協調、局部存在細微張力；適合採取「小步快跑、設定驗證點」的推進節奏。";

  if (conflictMassK < 0.22) {
    regime = "high_resonance";
    regimeLabel = "高共識共振視窗（Resonance）";
    interpretation =
      "東西多脈訊號高度同向、系統衝突極低，代表外在環境與內在節奏對齊，適合果斷押注核心目標。";
  } else if (conflictMassK > 0.35) {
    regime = "high_tension_divergence";
    regimeLabel = "高張力分歧期（High-Tension Divergence）";
    interpretation =
      "不同體系呈現明顯對立訊號（外在擴張機會與內部規則／情緒壓力並存）。引擎刻意保留衝突而非平均糊化，建議同步配置機會捕獲與風險防線。";
  }

  const provenance: ProvenanceNode[] = [
    {
      id: "ds-fusion-01",
      stratum: 3,
      sourceSystem: "跨脈融合",
      ruleCode: "DS-CONFLICT-PRESERVE",
      claim: `Dempster-Shafer 融合結果：支持度 ${Math.round(mB * 100)}%、張力警戒 ${Math.round(mD * 100)}%、系統衝突係數 K = ${conflictMassK}（${regimeLabel}）。`,
      evidencePath: systems.map((s) => `${s.systemName}:${s.rawScore}`).join(" | "),
      interval: [round3(mB), round3(clamp(mB + mU, mB, 1))],
    },
  ];

  return {
    systems,
    combinedBelief: round3(mB),
    combinedDisbelief: round3(mD),
    combinedUncertainty: round3(mU),
    conflictMassK,
    regime,
    regimeLabel,
    interpretation,
    provenance,
  };
}

// ---------------------------------------------------------------------------
// Module E: Modern Empirical Psychology v4.0
// (HEXACO H + Schwartz Values Alignment, SDT + JD-R Burnout, Schema -> ACT + Safety)
// ---------------------------------------------------------------------------

export type SchwartzValueId = "autonomy" | "achievement" | "benevolence" | "security" | "stimulation";

export interface SchwartzValueOption {
  id: SchwartzValueId;
  label: string;
  idealProfile: AxisVector;
}

export const SCHWARTZ_VALUE_OPTIONS: SchwartzValueOption[] = [
  {
    id: "autonomy",
    label: "自主創造（Self-Direction）",
    idealProfile: { O: 86, C: 50, E: 78, A: 55, S: 65, R: 72 },
  },
  {
    id: "achievement",
    label: "成就卓越（Achievement）",
    idealProfile: { O: 64, C: 80, E: 88, A: 48, S: 70, R: 68 },
  },
  {
    id: "benevolence",
    label: "仁慈連結（Benevolence）",
    idealProfile: { O: 60, C: 62, E: 52, A: 88, S: 72, R: 40 },
  },
  {
    id: "security",
    label: "穩定安全（Security）",
    idealProfile: { O: 42, C: 86, E: 48, A: 62, S: 78, R: 25 },
  },
  {
    id: "stimulation",
    label: "探索冒險（Stimulation）",
    idealProfile: { O: 90, C: 38, E: 76, A: 54, S: 58, R: 88 },
  },
];

export interface ModernPsychologyV4Input {
  livingVector: AxisVector;
  honestyHumility: number; // HEXACO H (0..100)
  primaryValue: SchwartzValueId;
  exhaustion: number; // JD-R / Maslach 1..5
  cynicism: number; // JD-R / Maslach 1..5
  autonomyScore: number; // SDT 1..5
  topPressurePalaceName?: string;
}

export interface ModernPsychologyV4Result {
  valueAlignmentPct: number; // 0..100
  valueMismatchGap: number; // 0..100
  valueDiagnosis: string;
  honestyHumilityNote: string;
  burnoutRiskPct: number;
  burnoutClassification: "能量充沛（心流區）" | "輕度資源失衡" | "結構性倦怠預警（非命格問題）";
  burnoutDiagnosis: string;
  leverageNode: {
    title: string;
    reason: string;
  };
  schemaToAct: {
    schemaName: string;
    classicalTrigger: string;
    actMicroAction: string;
  };
  safetyAlertTriggered: boolean;
  regionalSafetyResources: Array<{ name: string; phone: string; note: string }>;
}

export function evaluateModernPsychologyV4(
  input: ModernPsychologyV4Input,
): ModernPsychologyV4Result {
  const valDef =
    SCHWARTZ_VALUE_OPTIONS.find((v) => v.id === input.primaryValue) ?? SCHWARTZ_VALUE_OPTIONS[0];
  const keys: Array<keyof AxisVector> = ["O", "C", "E", "A", "S", "R"];

  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const k of keys) {
    const a = input.livingVector[k];
    const b = valDef.idealProfile[k];
    dot += a * b;
    normA += a * a;
    normB += b * b;
  }
  const cosine = dot / (Math.sqrt(normA) * Math.sqrt(normB) || 1);
  // Amplify realistic spread around [0.75, 1.0] into intuitive 0..100 alignment
  const valueAlignmentPct = Math.round(clamp(((cosine - 0.72) / 0.28) * 100, 18, 99));
  const valueMismatchGap = 100 - valueAlignmentPct;

  const valueDiagnosis =
    valueMismatchGap <= 22
      ? `你的行為習慣與核心價值「${valDef.label}」高度同頻（對齊度 ${valueAlignmentPct}%），日常行動能自然累積內在動機。`
      : `偵測到顯著「價值－行為落差」（落差 ${valueMismatchGap}%）：內心渴望「${valDef.label}」，實際慣性卻往其他維度拉扯，這是造成表面順遂卻深感空虛的典型主因。`;

  const h = clamp(input.honestyHumility, 0, 100);
  const honestyHumilityNote =
    h >= 68
      ? `HEXACO 誠實－謙遜（H=${h}）偏高：重視公平透明與長期信用，合夥時宜挑選同樣重視契約與倫理邊界的對象，避免被過度承諾者消耗。`
      : h <= 40
        ? `HEXACO 誠實－謙遜（H=${h}）偏務實策略導向：擅長談判與資源槓桿，高壓決策時建議加入外部透明稽核機制以守住長期信任資產。`
        : `HEXACO 誠實－謙遜（H=${h}）處於平衡區間：兼具原則底線與商業彈性，適合擔任跨團隊協調者。`;

  // SDT + JD-R Burnout score
  const exh = clamp(input.exhaustion, 1, 5);
  const cyn = clamp(input.cynicism, 1, 5);
  const aut = clamp(input.autonomyScore, 1, 5);
  const burnoutRiskPct = Math.round(
    clamp(((exh * 0.42 + cyn * 0.33 + (6 - aut) * 0.25 - 1) / 4) * 100, 5, 98),
  );

  let burnoutClassification: ModernPsychologyV4Result["burnoutClassification"] = "能量充沛（心流區）";
  let burnoutDiagnosis =
    "SDT 自主感與環境資源支撐良好，目前處於可持續成長的 PERMA 正向區間。";
  if (burnoutRiskPct >= 68) {
    burnoutClassification = "結構性倦怠預警（非命格問題）";
    burnoutDiagnosis =
      "JD-R 檢核顯示「高要求 × 低自主」造成的結構性過載。此刻的卡關源自環境耗損與恢復不足，切勿把職業倦怠誤歸咎於運勢低谷或個人能力缺陷。";
  } else if (burnoutRiskPct >= 42) {
    burnoutClassification = "輕度資源失衡";
    burnoutDiagnosis =
      "情緒耗竭或自主空間正在收縮，建議先削減 1 項低回報承諾，重建每週固定恢復窗口。";
  }

  // Network Psychometrics Leverage Node (highest-leverage single habit)
  const leverageNode =
    burnoutRiskPct >= 60
      ? {
          title: "高槓桿樞紐節點：守住「晚間決策停機線」",
          reason: "當倦怠風險超過 60%，晚間認知耗竭會連鎖放大隔日焦慮與人際摩擦；先固定 22:30 後不做重大決策，可同時拉升情緒穩健與自主感。",
        }
      : input.livingVector.S < 55
        ? {
            title: "高槓桿樞紐節點：建立「48 小時情緒冷卻緩衝」",
            reason: "情緒穩健度是目前心理網路的橋接樞紐，將高情緒波動的承諾延後 48 小時確認，能阻斷 70% 以上的衝動決策連鎖。",
          }
        : {
            title: "高槓桿樞紐節點：每週 90 分鐘「價值對齊深度輸出」",
            reason: `你目前的系統穩定度充足，將精力集中投入與「${valDef.label}」直接對齊的單一產出，槓桿回報最高。`,
          };

  // Schema Therapy -> ACT Micro-Action
  const palace = input.topPressurePalaceName ?? "官祿宮";
  const schemaToAct =
    palace.includes("官") || palace.includes("財")
      ? {
          schemaName: "嚴苛標準基模（Unrelenting Standards）",
          classicalTrigger: `紫微張力樞紐落於「${palace}」× 現代成就壓力`,
          actMicroAction: `今日進行 10 分鐘 ACT 價值微行動：寫下 1 件「做到 80 分就足以推進『${valDef.label}』」的任務並直接交付，練習與不完美共處。`,
        }
      : palace.includes("夫") || palace.includes("交") || palace.includes("兄")
        ? {
            schemaName: "遺棄敏感／過度迎合基模（Abandonment / Subjugation）",
            classicalTrigger: `紫微張力樞紐落於「${palace}」× 關係界線張力`,
            actMicroAction: `今日進行 10 分鐘 ACT 價值微行動：對一件超出負荷的請求溫和說「我需要確認時間後回覆」，在不犧牲關係的前提下守住自主邊界。`,
          }
        : {
            schemaName: "過度警覺基模（Hypervigilance / Negativity）",
            classicalTrigger: `紫微張力樞紐落於「${palace}」× 內在安全感拉扯`,
            actMicroAction: `今日進行 10 分鐘 ACT 價值微行動：把腦中擔憂寫在紙上並標註「這是大腦的保護訊號，不等於即將發生的事實」，接著完成 1 件微小的具體行動。`,
          };

  const safetyAlertTriggered = exh >= 5 && cyn >= 5 && aut <= 1;

  return {
    valueAlignmentPct,
    valueMismatchGap,
    valueDiagnosis,
    honestyHumilityNote,
    burnoutRiskPct,
    burnoutClassification,
    burnoutDiagnosis,
    leverageNode,
    schemaToAct,
    safetyAlertTriggered,
    regionalSafetyResources: [
      { name: "衛福部 24 小時安心專線", phone: "1925", note: "免費心理諮詢與危機支持（依舊愛我）" },
      { name: "台灣生命線協談專線", phone: "1995", note: "24 小時情緒陪伴與傾聽" },
      { name: "張老師輔導專線", phone: "1980", note: "專業心理輔導與壓力調適支持" },
    ],
  };
}


// ---------------------------------------------------------------------------
// Module F (v6.0): Cross-Cultural Ecosystem Match (Hofstede × WVS Cultural Map)
// ---------------------------------------------------------------------------

export interface CulturalMatchItem {
  hub: CulturalHubProfile;
  matchScore: number; // 0..100
  resonanceReason: string;
}

export interface CulturalEcosystemMatchResult {
  topMatches: CulturalMatchItem[];
  contrastHub: CulturalMatchItem;
  culturalSummary: string;
}

export function computeCulturalEcosystemMatch(
  livingVector: AxisVector,
  honestyHumility = 70,
): CulturalEcosystemMatchResult {
  // Project user's 6D behavior + HEXACO H into the 6 cultural ecosystem dimensions
  const userCulture = {
    autonomy: clamp(livingVector.O * 0.55 + livingVector.R * 0.45, 10, 98),
    structure: clamp(livingVector.C * 0.65 + livingVector.S * 0.35, 10, 98),
    egalitarian: clamp(honestyHumility * 0.6 + livingVector.O * 0.4, 10, 98),
    longTerm: clamp(livingVector.C * 0.5 + livingVector.S * 0.5, 10, 98),
    exploration: clamp(livingVector.O * 0.6 + livingVector.E * 0.4, 10, 98),
    harmony: clamp(livingVector.A * 0.7 + honestyHumility * 0.3, 10, 98),
  };

  const keys = ["autonomy", "structure", "egalitarian", "longTerm", "exploration", "harmony"] as const;

  const scored: CulturalMatchItem[] = CULTURAL_HUB_DB.map((hub) => {
    let distSq = 0;
    let bestDim: (typeof keys)[number] = "autonomy";
    let smallestGap = 999;

    for (const k of keys) {
      const gap = Math.abs(userCulture[k] - hub.cultureVector[k]);
      distSq += gap * gap;
      if (gap < smallestGap) {
        smallestGap = gap;
        bestDim = k;
      }
    }
    const rmse = Math.sqrt(distSq / keys.length);
    const matchScore = Math.round(clamp(100 - rmse * 1.45, 38, 98));

    const dimLabels: Record<(typeof keys)[number], string> = {
      autonomy: "自主表現與個人空間",
      structure: "秩序節奏與制度安全感",
      egalitarian: "扁平公平與高信任溝通",
      longTerm: "長期主義與複利累積",
      exploration: "開放探索與創新容錯",
      harmony: "人情溫度與社群歸屬",
    };

    return {
      hub,
      matchScore,
      resonanceReason: `與你在「${dimLabels[bestDim]}」維度高度同頻（契合度 ${matchScore}%）。`,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);

  const topMatches = scored.slice(0, 3);
  const contrastHub = scored[scored.length - 1];

  return {
    topMatches,
    contrastHub,
    culturalSummary: `你的活盤性格與「${topMatches[0].hub.cityName}」（${topMatches[0].matchScore}%）及「${topMatches[1].hub.cityName}」（${topMatches[1].matchScore}%）的文化土壤最相合；若身處偏向「${contrastHub.hub.cityName}」型態的職場文化，較容易感到隱性摩擦。`,
  };
}

// ---------------------------------------------------------------------------
// Module G (v6.0): Anthropological Life Stage (Rites of Passage) & Moral Foundations
// ---------------------------------------------------------------------------

export interface AnthropologicalStageResult {
  age: number;
  stage: AnthropologicalLifeStage;
  topMoralFoundations: MoralFoundationArchetype[];
  stageBridgeNote: string;
}

export function computeAnthropologicalLifeStage(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
): AnthropologicalStageResult {
  const yearMatch = (analysis.bazi?.solarText ?? "1990").match(/(19\d{2}|20\d{2})/);
  const birthYear = yearMatch ? parseInt(yearMatch[1], 10) : 1990;
  const targetYear = analysis.meta?.targetYear ?? new Date().getFullYear();
  const age = clamp(targetYear - birthYear, 12, 95);

  const stage =
    ANTHROPOLOGICAL_LIFE_STAGES.find((s) => age >= s.minAge && age <= s.maxAge) ??
    ANTHROPOLOGICAL_LIFE_STAGES[3];

  const topMoralFoundations = [...MORAL_FOUNDATIONS_DB]
    .sort((a, b) => livingVector[b.axisKey] - livingVector[a.axisKey])
    .slice(0, 2);

  return {
    age,
    stage,
    topMoralFoundations,
    stageBridgeNote: `你目前 ${age} 歲，正走入人類學「${stage.heroJourneyPhase}」與東方「${stage.easternStage}」交會的章節；內在最驅動你的兩大道德羅盤是「${topMoralFoundations[0].name}」與「${topMoralFoundations[1].name}」。`,
  };
}

// ---------------------------------------------------------------------------
// Module H (v6.0): Bayesian Worldline Branch Simulator (I Ching 5D Concept)
// ---------------------------------------------------------------------------

export type WorldlineDilemmaId =
  | "career_leap"
  | "side_hustle"
  | "relationship_boundary"
  | "relocation_reset";

export interface WorldlineBranchItem {
  branchId: "breakthrough" | "steady" | "experiment";
  branchName: string;
  hexagramTransition: string;
  momentumScore: number; // 0..100
  energyCostPct: number; // 0..100
  recommendedTag: boolean;
  plainForecast: string;
  guardrail: string;
}

export interface WorldlineSimulationResult {
  dilemmaTitle: string;
  branches: WorldlineBranchItem[];
  recommendedBranchName: string;
}

export function computeWorldlineBranches(
  analysis: UnifiedAnalysisResponse,
  livingVector: AxisVector,
  dilemma: WorldlineDilemmaId,
): WorldlineSimulationResult {
  const ds = computeDempsterShaferFusion(analysis);
  const conflict = ds.conflictMassK;
  const belief = ds.combinedBelief;

  const titles: Record<WorldlineDilemmaId, string> = {
    career_leap: "職涯升遷／跳槽轉軌抉擇",
    side_hustle: "啟動副業／獨立創業實驗",
    relationship_boundary: "重要關係承諾／合夥界線",
    relocation_reset: "換城市生活／遠距重啟節奏",
  };

  const breakthroughMomentum = Math.round(
    clamp(belief * 60 + livingVector.R * 0.25 + livingVector.E * 0.2 - conflict * 18, 35, 94),
  );
  const breakthroughCost = Math.round(clamp(58 + conflict * 35 - livingVector.S * 0.18, 28, 92));

  const steadyMomentum = Math.round(
    clamp(55 + livingVector.C * 0.22 + livingVector.S * 0.2 - (1 - belief) * 12, 42, 90),
  );
  const steadyCost = Math.round(clamp(32 + (1 - belief) * 20, 18, 65));

  const experimentMomentum = Math.round(
    clamp(58 + livingVector.O * 0.24 + belief * 24 - conflict * 6, 48, 95),
  );
  const experimentCost = Math.round(clamp(42 + conflict * 15 - livingVector.O * 0.1, 22, 72));

  const rawBranches: Omit<WorldlineBranchItem, "recommendedTag">[] = [
    {
      branchId: "breakthrough",
      branchName: "世界線 A・主動破局（全力押注）",
      hexagramTransition: "水雷屯 → 震為雷（破土而出）",
      momentumScore: breakthroughMomentum,
      energyCostPct: breakthroughCost,
      plainForecast:
        "直接切斷舊有牽絆、大步跨入新賽道。短期成長曲線最陡峭，若目前系統共識高能快速拉開差距。",
      guardrail: "務必預留 6 個月財務與心理緩衝，避免在跨系統高衝突期孤注一擲。",
    },
    {
      branchId: "steady",
      branchName: "世界線 B・穩健蓄勢（深耕底盤）",
      hexagramTransition: "地山謙 → 坤為地（厚德載物）",
      momentumScore: steadyMomentum,
      energyCostPct: steadyCost,
      plainForecast:
        "先守住既有資源與現金流，把重心放在累積作品集、核心人脈與身心恢復，等待更順風的時機點。",
      guardrail: "設定明確的「檢核截止日（例如 90 天）」，避免把穩健拖延成原地踏步。",
    },
    {
      branchId: "experiment",
      branchName: "世界線 C・跨界小步實驗（雙軌驗證）",
      hexagramTransition: "風火家人 → 火風鼎（革新鑄器）",
      momentumScore: experimentMomentum,
      energyCostPct: experimentCost,
      plainForecast:
        "保留 70% 穩定主航道，撥出 30% 時間用低成本原型（MVP）測試新方向，用真實市場回饋代替空想。",
      guardrail: "每次只測試 1 個最小假設，切忌同時開三個副專案把精力切碎。",
    },
  ];

  // Pick highest net utility (momentum - 0.35 * energyCost)
  let bestIdx = 0;
  let bestUtility = -999;
  rawBranches.forEach((b, idx) => {
    const u = b.momentumScore - 0.35 * b.energyCostPct;
    if (u > bestUtility) {
      bestUtility = u;
      bestIdx = idx;
    }
  });

  const branches: WorldlineBranchItem[] = rawBranches.map((b, idx) => ({
    ...b,
    recommendedTag: idx === bestIdx,
  }));

  return {
    dilemmaTitle: titles[dilemma],
    branches,
    recommendedBranchName: branches[bestIdx].branchName,
  };
}

// ---------------------------------------------------------------------------
// Module I (v6.0): Classical WuYun LiuQi (五運六氣) Lifestyle Rhythm
// ---------------------------------------------------------------------------

export interface WuYunLiuQiRhythmResult {
  targetYear: number;
  ganZhiYear: string;
  suiYun: string;
  siTian: string;
  zaiQuan: string;
  yearTone: string;
  rhythmTip: string;
  personalSynergyNote: string;
  classicalFormulaNote: string;
  ruleProvenanceCode: string;
}

const STEMS_10 = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES_12 = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

export function computeWuYunLiuQiRhythm(
  targetYear: number,
  bottleneckElement: ElementName,
): WuYunLiuQiRhythmResult {
  const stemIdx = (((targetYear - 4) % 10) + 10) % 10;
  const branchIdx = (((targetYear - 4) % 12) + 12) % 12;
  const stem = STEMS_10[stemIdx];
  const branch = BRANCHES_12[branchIdx];
  const ganZhiYear = `${stem}${branch}年`;

  const yunInfo = WUYUN_BY_STEM[stem] ?? WUYUN_BY_STEM["丙"];
  const qiInfo = LIUQI_BY_BRANCH[branch] ?? LIUQI_BY_BRANCH["午"];

  const personalSynergyNote =
    yunInfo.element === bottleneckElement
      ? `今年大環境主運五行（「${yunInfo.element}」）正好補上你命盤的流通樞紐！非常適合順著年度節奏推進長期計畫。`
      : `今年大環境主運偏「${yunInfo.element}」，而你個人流通樞紐在「${bottleneckElement}」；日常作息多保留彈性與規律運動，能讓內外節奏自然銜接。（純生活節律參考，非醫療建議）`;

  const STEM_PAIR_FORMULA: Record<string, { pair: string; baziElem: string }> = {
    甲: { pair: "甲己化土（陽干太過）", baziElem: "陽木" },
    己: { pair: "甲己化土（陰干不及）", baziElem: "陰土" },
    乙: { pair: "乙庚化金（陰干不及）", baziElem: "陰木" },
    庚: { pair: "乙庚化金（陽干太過）", baziElem: "陽金" },
    丙: { pair: "丙辛化水（陽干太過）", baziElem: "陽火" },
    辛: { pair: "丙辛化水（陰干不及）", baziElem: "陰金" },
    丁: { pair: "丁壬化木（陰干不及）", baziElem: "陰火" },
    壬: { pair: "丁壬化木（陽干太過）", baziElem: "陽水" },
    戊: { pair: "戊癸化火（陽干太過）", baziElem: "陽土" },
    癸: { pair: "戊癸化火（陰干不及）", baziElem: "陰水" },
  };
  const pairMeta = STEM_PAIR_FORMULA[stem] ?? STEM_PAIR_FORMULA["丙"];
  const clashNote =
    stem === "丙" && branch === "午"
      ? "因此 2026 丙午年會出現典型的「司天君火在上（外熱）、歲運寒水在中（內寒）」水火激盪節律，上半年熱度高、底層又藏著冷靜與變動暗流。"
      : `地支「${branch}」對應「${qiInfo.siTian}」，與中運「${yunInfo.yun}」共同構成全年的氣候與生活節律。`;

  const classicalFormulaNote = `常見疑問小科普：子平八字看天干「${stem}」本氣屬${pairMeta.baziElem}，而《黃帝內經・素問》五運六氣的「歲運」依「天干五合化氣」定運——「${pairMeta.pair}」，故稱「${yunInfo.yun}」。${clashNote}`;

  return {
    targetYear,
    ganZhiYear,
    suiYun: yunInfo.yun,
    siTian: qiInfo.siTian,
    zaiQuan: qiInfo.zaiQuan,
    yearTone: yunInfo.tone,
    rhythmTip: qiInfo.rhythmTip,
    personalSynergyNote,
    classicalFormulaNote,
    ruleProvenanceCode: `WYLQ-SW-${stem}${branch}`,
  };
}

// ---------------------------------------------------------------------------
// Module J (v6.0): Bayesian Birth-Time Rectification (過往大事貝氏定盤)
// ---------------------------------------------------------------------------

export interface BirthRectificationCues {
  majorChangeBefore30: "yes" | "no" | "unsure";
  stressStyle: "outward" | "inward" | "balanced";
  achievementSource: "solo_craft" | "social_network" | "mixed";
}

export interface BirthRectificationSlot {
  slotId: "prev" | "current" | "next";
  label: string;
  posteriorPct: number;
  rationale: string;
}

export interface BayesianBirthRectificationResult {
  slots: BirthRectificationSlot[];
  mostLikelyLabel: string;
  confidenceNote: string;
}

export function computeBayesianBirthRectification(
  analysis: UnifiedAnalysisResponse,
  cues: BirthRectificationCues,
): BayesianBirthRectificationResult {
  const sens = computeBirthTimeSensitivity(analysis, 60);
  // Base prior favors current input time, moderated by how close we are to a Shichen boundary
  const shichenInv = sens.features[1]?.invarianceScore ?? 0.85;
  let wPrev = (1 - shichenInv) * 0.45 + 0.14;
  let wCurr = shichenInv * 0.72 + 0.18;
  let wNext = (1 - shichenInv) * 0.45 + 0.14;

  // Bayesian likelihood multipliers from user's real-life cues
  if (cues.majorChangeBefore30 === "yes") {
    wNext *= 1.38;
    wCurr *= 1.05;
  } else if (cues.majorChangeBefore30 === "no") {
    wCurr *= 1.25;
    wPrev *= 1.12;
  }

  if (cues.stressStyle === "outward") {
    wCurr *= 1.18;
    wNext *= 1.22;
  } else if (cues.stressStyle === "inward") {
    wPrev *= 1.32;
    wCurr *= 1.08;
  }

  if (cues.achievementSource === "solo_craft") {
    wPrev *= 1.2;
    wCurr *= 1.15;
  } else if (cues.achievementSource === "social_network") {
    wNext *= 1.25;
    wCurr *= 1.12;
  }

  const total = wPrev + wCurr + wNext || 1;
  const pPrev = Math.round((wPrev / total) * 100);
  const pNext = Math.round((wNext / total) * 100);
  const pCurr = Math.max(1, 100 - pPrev - pNext);

  const slots: BirthRectificationSlot[] = [
    {
      slotId: "prev",
      label: "前一個時辰（提早約 2 小時）",
      posteriorPct: pPrev,
      rationale: "若你較偏內斂蓄勢、深耕單一專業且早年變動較小，前一時辰的吻合度會上升。",
    },
    {
      slotId: "current",
      label: `目前輸入時辰（真太陽時 ${sens.trueSolarTimeText}）`,
      posteriorPct: pCurr,
      rationale: "與目前輸入的出生時間與主要結構最貼合的基準時辰。",
    },
    {
      slotId: "next",
      label: "後一個時辰（延後約 2 小時）",
      posteriorPct: pNext,
      rationale: "若你早年轉折較大、遇壓傾向主動外衝與跨界拓展，後一時辰的可能性較高。",
    },
  ];

  const best = [...slots].sort((a, b) => b.posteriorPct - a.posteriorPct)[0];
  const confidenceNote =
    best.slotId === "current"
      ? `根據你的生活線索，目前輸入時辰維持最高後驗機率（${best.posteriorPct}%），可直接以此盤作為主參考。`
      : `生活線索顯示「${best.label}」的後驗機率達 ${best.posteriorPct}%，建議可切換相鄰時辰對照紫微命宮與八字時柱是否更貼近你的真實人生。`;

  return {
    slots,
    mostLikelyLabel: best.label,
    confidenceNote,
  };
}
