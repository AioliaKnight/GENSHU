import type { BaziResult, ElementName } from "../types";
import { BRANCHES, STEMS, computeTenGod } from "../utils/ganZhiCore";

export type BranchInteractionKind =
  | "三會方局"
  | "三合局"
  | "半三合"
  | "六合"
  | "暗合"
  | "六沖"
  | "相刑"
  | "六害"
  | "相破";

export type BranchInteractionPolarity = "harmony" | "tension";

/**
 * 3-Tier Conflict Severity Level (aligned with BaziQA v2.3.0 / arXiv:2602.12889 SRP Severity Grading):
 * - 1 (輕微可解): Mitigated by harmony/合解 (三會/三合/半三合/六合), or minor 六害/相破 without compounding clash
 * - 2 (中度半損): Unmitigated 相刑 or non-adjacent 六沖 (遙沖減力), or mitigated double-strike
 * - 3 (嚴重無解): Adjacent unmitigated 六沖 (緊貼無解) or compounding double-clash / clash+punishment without harmony buffer
 */
export type ConflictSeverityLevel = 1 | 2 | 3;
export type ConflictSeverityLabel = "輕微可解" | "中度半損" | "嚴重無解";

export interface BranchInteractionItem {
  kind: BranchInteractionKind;
  polarity: BranchInteractionPolarity;
  pillars: string[]; // e.g. ["日支", "時支"] or ["年支", "月支", "時支"]
  branches: string[]; // e.g. ["酉", "卯"]
  element?: ElementName;
  title: string;
  lifeDomain: string;
  plainInsight: string;
  severityLevel?: ConflictSeverityLevel;
  severityLabel?: ConflictSeverityLabel;
  mitigatedBy?: string[];
}

export interface ConflictSeveritySummary {
  maxLevel: 0 | 1 | 2 | 3;
  level1Count: number;
  level2Count: number;
  level3Count: number;
  weightedTensionScore: number; // 0..100 normalized severity pressure
  headline: string;
}

export interface SamePillarTensionNote {
  pillar: string;
  branch: string;
  harmonies: string[];
  clashes: string[];
  classicalNote: string;
}

export interface BaziBranchInteractionsReport {
  harmonies: BranchInteractionItem[];
  tensions: BranchInteractionItem[];
  samePillarDuals: SamePillarTensionNote[];
  severitySummary: ConflictSeveritySummary;
  summary: string;
}

export interface AdjacentShichenItem {
  offset: -1 | 0 | 1;
  label: string; // e.g. "前一時辰" | "目前時辰" | "後一時辰"
  shichenName: string; // e.g. "辰時"
  timeRange: string; // e.g. "07:00–08:59"
  hourGan: string;
  hourZhi: string;
  hourPillar: string;
  hourTenGod: string;
  hourInteractionsWithNatal: string[];
  plainContrast: string;
}

const SHICHEN_META: Record<string, { name: string; range: string }> = {
  子: { name: "子時", range: "23:00–00:59" },
  丑: { name: "丑時", range: "01:00–02:59" },
  寅: { name: "寅時", range: "03:00–04:59" },
  卯: { name: "卯時", range: "05:00–06:59" },
  辰: { name: "辰時", range: "07:00–08:59" },
  巳: { name: "巳時", range: "09:00–10:59" },
  午: { name: "午時", range: "11:00–12:59" },
  未: { name: "未時", range: "13:00–14:59" },
  申: { name: "申時", range: "15:00–16:59" },
  酉: { name: "酉時", range: "17:00–18:59" },
  戌: { name: "戌時", range: "19:00–20:59" },
  亥: { name: "亥時", range: "21:00–22:59" },
};

const PILLAR_LABELS = ["年支", "月支", "日支", "時支"] as const;

const SEVERITY_LABELS: Record<ConflictSeverityLevel, ConflictSeverityLabel> = {
  1: "輕微可解",
  2: "中度半損",
  3: "嚴重無解",
};

const PAIR_DOMAIN_MAP: Record<string, string> = {
  "年支-月支": "原生家庭背景與青年職涯舞台",
  "月支-日支": "外在職場環境與內在自我節奏",
  "日支-時支": "親密伴侶關係與長期代表作／晚輩緣",
  "年支-日支": "早年家族底色與核心自我／伴侶宮",
  "月支-時支": "同儕平台資源與中後期事業收成",
  "年支-時支": "人生起點根基與最終成果呼應",
};

const SAN_HUI: { branches: [string, string, string]; element: ElementName; title: string }[] = [
  { branches: ["寅", "卯", "辰"], element: "木", title: "寅卯辰三會東方木局" },
  { branches: ["巳", "午", "未"], element: "火", title: "巳午未三會南方火局" },
  { branches: ["申", "酉", "戌"], element: "金", title: "申酉戌三會西方金局" },
  { branches: ["亥", "子", "丑"], element: "水", title: "亥子丑三會北方水局" },
];

const SAN_HE: { branches: [string, string, string]; element: ElementName; title: string }[] = [
  { branches: ["申", "子", "辰"], element: "水", title: "申子辰三合水局" },
  { branches: ["亥", "卯", "未"], element: "木", title: "亥卯未三合木局" },
  { branches: ["寅", "午", "戌"], element: "火", title: "寅午戌三合火局" },
  { branches: ["巳", "酉", "丑"], element: "金", title: "巳酉丑三合金局" },
];

const LIU_HE: { pair: [string, string]; element: ElementName; label: string }[] = [
  { pair: ["子", "丑"], element: "土", label: "子丑六合土" },
  { pair: ["寅", "亥"], element: "木", label: "寅亥六合木" },
  { pair: ["卯", "戌"], element: "火", label: "卯戌六合火" },
  { pair: ["辰", "酉"], element: "金", label: "辰酉六合金" },
  { pair: ["巳", "申"], element: "水", label: "巳申六合水" },
  { pair: ["午", "未"], element: "土", label: "午未六合土" },
];

const AN_HE: { pair: [string, string]; label: string }[] = [
  { pair: ["寅", "丑"], label: "寅丑暗合" },
  { pair: ["午", "亥"], label: "午亥暗合" },
  { pair: ["卯", "申"], label: "卯申暗合" },
];

const LIU_CHONG: [string, string][] = [
  ["子", "午"],
  ["丑", "未"],
  ["寅", "申"],
  ["卯", "酉"],
  ["辰", "戌"],
  ["巳", "亥"],
];

const LIU_HAI: [string, string][] = [
  ["子", "未"],
  ["丑", "午"],
  ["寅", "巳"],
  ["卯", "辰"],
  ["申", "亥"],
  ["酉", "戌"],
];

const XIANG_PO: [string, string][] = [
  ["子", "酉"],
  ["卯", "午"],
  ["辰", "丑"],
  ["未", "戌"],
  ["寅", "亥"],
  ["巳", "申"],
];

const LIU_HE_INSIGHT: Record<string, string> = {
  子丑六合土: "務實收斂與穩健落地之合，擅長把零散點子沉澱為長期資產與可靠制度。",
  寅亥六合木: "生發啟蒙與貴人提攜之合，容易在跨領域學習、遠行或合作中遇到願意拉你一把的夥伴。",
  卯戌六合火: "熱情共振與創意點燃之合，重視價值契合與情感溫度，一旦認同目標便能爆發極高投入度。",
  辰酉六合金: "精密協作與標準化之合，擅長將混亂流程梳理成清晰架構，在專業分工中特別吃香。",
  巳申六合水: "機敏變通與資源串聯之合，臨場反應快、善讀局勢，適合在動態談判與專案推進中掌舵。",
  午未六合土: "明朗溫暖與聚人氣之合，自帶號召力與協調氣場，團隊凝聚與口碑累積往往事半功倍。",
};

const LIU_CHONG_INSIGHT: Record<string, string> = {
  子午: "水火對沖，象徵感性直覺與理性決斷的強烈切換；最怕情緒拉扯，把衝突轉為快節奏執行與明確止損最見效。",
  丑未: "四庫厚土相沖，代表原則堅持與資源重組的深層磨合；透過主動盤點資產與調整固著習慣，能把壓力化為突破契機。",
  寅申: "驛馬奔波之沖，自帶開拓、出差、跨界與變動動能；與其守舊硬撐，不如主動走出舒適圈換取更大舞台。",
  卯酉: "桃花門戶之沖，容易在審美標準、人際界線與情感期待上出現鮮明反差；保持溝通直率與邊界清晰即可化阻力為魅力。",
  辰戌: "天羅地網庫沖，象徵舊結構鬆動與資產／事業賽道翻新；逢關鍵轉折宜果斷汰弱留強，切忌拖泥帶水。",
  巳亥: "驛馬智謀之沖，思維跳躍且對環境變化高度敏感；適合用旅行、進修或切換視角釋放焦慮，忌過度內耗猜測。",
};

function getChongInsight(a: string, b: string, domain: string): string {
  const key = LIU_CHONG_INSIGHT[`${a}${b}`] ? `${a}${b}` : `${b}${a}`;
  const specific = LIU_CHONG_INSIGHT[key];
  return specific
    ? `在「${domain}」上呈現${specific}`
    : `「${domain}」之間存在明顯的節奏反差與變動張力，宜建立清晰邊界而非硬碰硬。`;
}

const SELF_XING = new Set(["辰", "午", "酉", "亥"]);

function samePair(a: string, b: string, target: [string, string]): boolean {
  return (a === target[0] && b === target[1]) || (a === target[1] && b === target[0]);
}

function getDomain(p1: string, p2: string): string {
  return PAIR_DOMAIN_MAP[`${p1}-${p2}`] || PAIR_DOMAIN_MAP[`${p2}-${p1}`] || "命局宮位聯動";
}

/**
 * Analyzes all 8 classical Earthly Branch interactions across the 4 BaZi pillars,
 * including same-pillar convergence & clash (同柱合沖並見) per《子平真詮》
 * and 3-tier Conflict Severity Grading (輕微可解 / 中度半損 / 嚴重無解).
 */
export function analyzeBaziBranchInteractions(branches: string[]): BaziBranchInteractionsReport {
  const safeBranches = branches.slice(0, 4);
  const harmonies: BranchInteractionItem[] = [];
  const tensions: BranchInteractionItem[] = [];

  const branchSet = new Set(safeBranches);
  const pillarHarmonies: Record<number, string[]> = { 0: [], 1: [], 2: [], 3: [] };
  const pillarMitigators: Record<number, string[]> = { 0: [], 1: [], 2: [], 3: [] };
  const pillarClashes: Record<number, string[]> = { 0: [], 1: [], 2: [], 3: [] };
  const pillarTensionCount: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };

  // 1. 三會方局
  for (const sh of SAN_HUI) {
    if (sh.branches.every((b) => branchSet.has(b))) {
      const involvedIndices = safeBranches
        .map((b, idx) => (sh.branches.includes(b) ? idx : -1))
        .filter((idx) => idx >= 0);
      const involvedPillars = involvedIndices.map((idx) => PILLAR_LABELS[idx]);
      for (const idx of involvedIndices) pillarMitigators[idx].push(sh.title);
      harmonies.push({
        kind: "三會方局",
        polarity: "harmony",
        pillars: involvedPillars,
        branches: [...sh.branches],
        element: sh.element,
        title: sh.title,
        lifeDomain: "跨宮位同氣連枝的極強五行氣勢",
        plainInsight: `命局匯聚同方三支成「${sh.element}」氣大勢，代表你在對應領域天生極易形成專長與氣場凝聚力，順勢而為事半功倍。`,
      });
    }
  }

  // 2. 三合局 & 半三合
  for (const sh of SAN_HE) {
    const [b1, b2, b3] = sh.branches; // 長生、帝旺、墓庫
    const has1 = branchSet.has(b1);
    const has2 = branchSet.has(b2);
    const has3 = branchSet.has(b3);
    if (has1 && has2 && has3) {
      const involvedIndices = safeBranches
        .map((b, idx) => (sh.branches.includes(b) ? idx : -1))
        .filter((idx) => idx >= 0);
      const involvedPillars = involvedIndices.map((idx) => PILLAR_LABELS[idx]);
      for (const idx of involvedIndices) pillarMitigators[idx].push(sh.title);
      harmonies.push({
        kind: "三合局",
        polarity: "harmony",
        pillars: involvedPillars,
        branches: [...sh.branches],
        element: sh.element,
        title: sh.title,
        lifeDomain: "跨階段資源整合與貴人協作",
        plainInsight: `三支齊聚成「${sh.element}」合局，象徵你擅長串聯不同階段的人脈與資源，團隊合作與跨界整合力遠高於常人。`,
      });
    } else if (has2 && (has1 || has3)) {
      const subBranches = has1 ? [b1, b2] : [b2, b3];
      const title = `${subBranches.join("")}半合${sh.element}局`;
      const involvedIndices = safeBranches
        .map((b, idx) => (subBranches.includes(b) ? idx : -1))
        .filter((idx) => idx >= 0);
      const involvedPillars = involvedIndices.map((idx) => PILLAR_LABELS[idx]);
      for (const idx of involvedIndices) pillarMitigators[idx].push(title);
      harmonies.push({
        kind: "半三合",
        polarity: "harmony",
        pillars: involvedPillars,
        branches: subBranches,
        element: sh.element,
        title,
        lifeDomain: "雙宮協作・逢歲運補齊成局",
        plainInsight: `已具三合核心中神「${b2}」，平時即有良好的${sh.element}氣助力；逢大運或流年補齊第三支時，往往會引動顯著的資源爆發。`,
      });
    }
  }

  // 3–8. Pairwise relationships across the 6 pillar pairs
  const tensionMeta: Array<{ item: BranchInteractionItem; idxA: number; idxB: number }> = [];

  for (let i = 0; i < safeBranches.length; i++) {
    for (let j = i + 1; j < safeBranches.length; j++) {
      const a = safeBranches[i];
      const b = safeBranches[j];
      const pA = PILLAR_LABELS[i];
      const pB = PILLAR_LABELS[j];
      const domain = getDomain(pA, pB);

      // 六合
      const liuHe = LIU_HE.find((item) => samePair(a, b, item.pair));
      if (liuHe) {
        harmonies.push({
          kind: "六合",
          polarity: "harmony",
          pillars: [pA, pB],
          branches: [a, b],
          element: liuHe.element,
          title: `${pA}${a} × ${pB}${b}（${liuHe.label}）`,
          lifeDomain: domain,
          plainInsight: `「${domain}」之間呈現${LIU_HE_INSIGHT[liuHe.label] || "天生默契與向心力，遇到變動時較容易找到緩衝與貴人。"}`,
        });
        pillarHarmonies[i].push(liuHe.label);
        pillarHarmonies[j].push(liuHe.label);
        pillarMitigators[i].push(liuHe.label);
        pillarMitigators[j].push(liuHe.label);
      }

      // 暗合
      const anHe = AN_HE.find((item) => samePair(a, b, item.pair));
      if (anHe) {
        harmonies.push({
          kind: "暗合",
          polarity: "harmony",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（${anHe.label}）`,
          lifeDomain: domain,
          plainInsight: `地支藏干私下相合，象徵「${domain}」存在低調卻真實的默契、幕後助力或私下資源串聯。`,
        });
      }

      // 六沖
      if (LIU_CHONG.some((pair) => samePair(a, b, pair))) {
        const item: BranchInteractionItem = {
          kind: "六沖",
          polarity: "tension",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（${a}${b}相沖）`,
          lifeDomain: domain,
          plainInsight: getChongInsight(a, b, domain),
        };
        tensions.push(item);
        tensionMeta.push({ item, idxA: i, idxB: j });
        pillarClashes[i].push(`${a}${b}沖`);
        pillarClashes[j].push(`${a}${b}沖`);
        pillarTensionCount[i] += 1;
        pillarTensionCount[j] += 1;
      }

      // 相刑
      if (a === b && SELF_XING.has(a)) {
        const item: BranchInteractionItem = {
          kind: "相刑",
          polarity: "tension",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（${a}${b}自刑）`,
          lifeDomain: domain,
          plainInsight: `同字重複引發自我較勁與過度完美主義，在「${domain}」容易自己給自己設門檻，學會適度鬆手反而表現更好。`,
        };
        tensions.push(item);
        tensionMeta.push({ item, idxA: i, idxB: j });
        pillarTensionCount[i] += 1;
        pillarTensionCount[j] += 1;
      } else if (samePair(a, b, ["子", "卯"])) {
        const item: BranchInteractionItem = {
          kind: "相刑",
          polarity: "tension",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（子卯相刑）`,
          lifeDomain: domain,
          plainInsight: `在「${domain}」互動時容易因溝通太直接或界線感不同而產生小摩擦，保持分寸與禮節即可化解。`,
        };
        tensions.push(item);
        tensionMeta.push({ item, idxA: i, idxB: j });
        pillarTensionCount[i] += 1;
        pillarTensionCount[j] += 1;
      } else if (
        samePair(a, b, ["寅", "巳"]) ||
        samePair(a, b, ["巳", "申"]) ||
        samePair(a, b, ["寅", "申"]) ||
        samePair(a, b, ["丑", "戌"]) ||
        samePair(a, b, ["戌", "未"]) ||
        samePair(a, b, ["丑", "未"])
      ) {
        const xingName =
          ["寅", "巳", "申"].includes(a) && ["寅", "巳", "申"].includes(b)
            ? `${a}${b}寅巳申刑`
            : `${a}${b}丑戌未刑`;
        const item: BranchInteractionItem = {
          kind: "相刑",
          polarity: "tension",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（${xingName}）`,
          lifeDomain: domain,
          plainInsight: `在「${domain}」容易有責任壓力、觀念拉扯或反覆修正的過程，把這份磨合轉化為制度與契約，就能化壓力為專業護城河。`,
        };
        tensions.push(item);
        tensionMeta.push({ item, idxA: i, idxB: j });
        pillarTensionCount[i] += 1;
        pillarTensionCount[j] += 1;
      }

      // 六害
      if (LIU_HAI.some((pair) => samePair(a, b, pair))) {
        const item: BranchInteractionItem = {
          kind: "六害",
          polarity: "tension",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（${a}${b}相害）`,
          lifeDomain: domain,
          plainInsight: `「${domain}」之間容易出現期待落差或無心誤解，重要事情建議白紙黑字講清楚，別靠猜測。`,
        };
        tensions.push(item);
        tensionMeta.push({ item, idxA: i, idxB: j });
        pillarTensionCount[i] += 1;
        pillarTensionCount[j] += 1;
      }

      // 相破
      if (XIANG_PO.some((pair) => samePair(a, b, pair))) {
        const item: BranchInteractionItem = {
          kind: "相破",
          polarity: "tension",
          pillars: [pA, pB],
          branches: [a, b],
          title: `${pA}${a} × ${pB}${b}（${a}${b}相破）`,
          lifeDomain: domain,
          plainInsight: `在「${domain}」容易因細節疏忽或臨時插曲打亂原訂節奏，預留 15% 緩衝時間最能保持從容。`,
        };
        tensions.push(item);
        tensionMeta.push({ item, idxA: i, idxB: j });
        pillarTensionCount[i] += 1;
        pillarTensionCount[j] += 1;
      }
    }
  }

  // Assign 3-Tier Conflict Severity Grading (BaziQA SRP Stage 2)
  let level1Count = 0;
  let level2Count = 0;
  let level3Count = 0;

  for (const { item, idxA, idxB } of tensionMeta) {
    const isAdjacent = Math.abs(idxA - idxB) === 1;
    const mitigators = Array.from(
      new Set([...pillarMitigators[idxA], ...pillarMitigators[idxB]])
    );
    const hasMitigation = mitigators.length > 0;
    const isDoubleStrike =
      pillarClashes[idxA].length >= 2 ||
      pillarClashes[idxB].length >= 2 ||
      (item.kind === "六沖" && (pillarTensionCount[idxA] >= 2 || pillarTensionCount[idxB] >= 2));

    let level: ConflictSeverityLevel = 1;
    if (item.kind === "六沖") {
      if (!hasMitigation && (isAdjacent || isDoubleStrike)) level = 3;
      else if (!hasMitigation || isDoubleStrike) level = 2;
      else level = 1;
    } else if (item.kind === "相刑") {
      if (!hasMitigation && isAdjacent && isDoubleStrike) level = 3;
      else if (!hasMitigation) level = 2;
      else level = 1;
    } else {
      // 六害 / 相破
      level = !hasMitigation && isAdjacent && isDoubleStrike ? 2 : 1;
    }

    item.severityLevel = level;
    item.severityLabel = SEVERITY_LABELS[level];
    if (mitigators.length > 0) {
      item.mitigatedBy = mitigators;
      if (level === 1) {
        item.plainInsight = `${item.plainInsight}（已有${mitigators.slice(0, 2).join("、")}緩衝，屬輕微可解之張力，無須過度放大。）`;
      }
    } else if (level === 3) {
      item.plainInsight = `${item.plainInsight}（緊貼無解第 3 級主張力，逢歲運引動時最容易轉化為關鍵轉折點。）`;
    }

    if (level === 1) level1Count += 1;
    else if (level === 2) level2Count += 1;
    else level3Count += 1;
  }

  const maxLevel: 0 | 1 | 2 | 3 =
    level3Count > 0 ? 3 : level2Count > 0 ? 2 : level1Count > 0 ? 1 : 0;
  const weightedTensionScore = Math.min(
    100,
    level1Count * 10 + level2Count * 24 + level3Count * 42
  );
  const severitySummary: ConflictSeveritySummary = {
    maxLevel,
    level1Count,
    level2Count,
    level3Count,
    weightedTensionScore,
    headline:
      maxLevel === 0
        ? "四柱地支無刑沖破害（衝突定級 0 級），底層結構清純平穩。"
        : maxLevel === 3
          ? `檢出 ${level3Count} 處第 3 級（嚴重無解）緊貼沖刑，為歲運引動變動的首要高權重訊號。`
          : maxLevel === 2
            ? `最高為第 2 級（中度半損，共 ${level2Count} 處），屬有餘氣或間隔緩衝之張力，宜以制度與節奏管理消化。`
            : `所有張力皆為第 1 級（輕微可解，共 ${level1Count} 處），已有合局緩衝或屬輕度磨合，無須過度解讀。`,
  };

  // Detect Same-Pillar Dual (同柱合沖並見) per《子平真詮・論刑沖會合解法》
  const samePillarDuals: SamePillarTensionNote[] = [];
  for (let i = 0; i < safeBranches.length; i++) {
    if (pillarHarmonies[i].length > 0 && pillarClashes[i].length > 0) {
      samePillarDuals.push({
        pillar: PILLAR_LABELS[i],
        branch: safeBranches[i],
        harmonies: pillarHarmonies[i],
        clashes: pillarClashes[i],
        classicalNote: `《子平真詮》論「合可解沖、沖亦動合」：${PILLAR_LABELS[i]}「${safeBranches[i]}」同時遇見【${pillarHarmonies[i].join("、")}】與【${pillarClashes[i].join("、")}】，代表這個領域既有強力牽絆與支援、又藏著想突破變動的張力——最忌猶豫拉扯，宜用明確優先序化解內耗。`,
      });
    }
  }

  const summary =
    harmonies.length === 0 && tensions.length === 0
      ? "四柱地支清純平穩，沒有劇烈的刑沖合害干擾，性格與人生節奏相對獨立自主、少受外境拉扯。"
      : `四柱地支共檢出 ${harmonies.length} 組「相合助力」與 ${tensions.length} 組「張力修煉」（最高定級：第 ${maxLevel} 級${
          samePillarDuals.length > 0 ? `，含 ${samePillarDuals.length} 處同柱合沖並見` : ""
        }）。相合處是你借力省力的貴人通道，張力處則是推動你破框升級的成長動能。`;

  return { harmonies, tensions, samePillarDuals, severitySummary, summary };
}

/**
 * Computes Ten God (十神) of targetGan relative to dayGan.
 */
function getTenGod(dayGan: string, targetGan: string): string {
  const dayIdx = STEMS.indexOf(dayGan as (typeof STEMS)[number]);
  const targetIdx = STEMS.indexOf(targetGan as (typeof STEMS)[number]);
  if (dayIdx < 0 || targetIdx < 0) return "—";

  const dayEl = Math.floor(dayIdx / 2); // 0木 1火 2土 3金 4水
  const targetEl = Math.floor(targetIdx / 2);
  const samePol = dayIdx % 2 === targetIdx % 2;

  const diff = (targetEl - dayEl + 5) % 5;
  if (diff === 0) return samePol ? "比肩" : "劫財";
  if (diff === 1) return samePol ? "食神" : "傷官";
  if (diff === 2) return samePol ? "偏財" : "正財";
  if (diff === 3) return samePol ? "七殺" : "正官";
  return samePol ? "偏印" : "正印";
}

/**
 * Classical Five-Rat Hour Stem Rule (五鼠遁):
 * 甲己還加甲，乙庚丙作初，丙辛從戊起，丁壬庚子居，戊癸何方發，壬子是真途。
 */
function computeHourGan(dayGan: string, hourZhiIdx: number): string {
  const dayIdx = STEMS.indexOf(dayGan as (typeof STEMS)[number]);
  if (dayIdx < 0) return "甲";
  const ziStemStart = [0, 2, 4, 6, 8][dayIdx % 5]; // 甲丙戊庚壬
  return STEMS[(ziStemStart + hourZhiIdx) % 10];
}

const TEN_GOD_HOUR_VIBE: Record<string, string> = {
  比肩: "晚年與事業後期重獨立自主，喜歡親力親為與平權夥伴合作。",
  劫財: "行動力與人脈擴張欲強，適合帶隊衝刺，需留意財務分工界線。",
  食神: "重生活質感與長期作品累積，愈到中後期愈能靠才華穩定收成。",
  傷官: "思維犀利具原創力，不愛被框架綁死，適合打造個人特色代表作。",
  正財: "務實穩健、重現金流與家庭安全感，中後期資產累積踏實可靠。",
  偏財: "商業嗅覺靈敏、善抓跨界機會與副業紅利，格局寬廣講義氣。",
  正官: "重承諾、制度與長期公信力，適合承擔管理職或建立專業招牌。",
  七殺: "危機處理與開創魄力極強，越到關鍵時刻越敢果斷破局。",
  正印: "重視學習沉澱與心靈安頓，中後期貴人緣佳、適合傳承與顧問角色。",
  偏印: "直覺敏銳、擅長冷門深度研究與非典型洞察，獨處時靈感最豐沛。",
};

/**
 * "一字之差" Adjacent Shichen Comparator:
 * Compares previous shichen (-2h), current shichen (0), and next shichen (+2h)
 * to show exactly how shifting 1 shichen alters the hour pillar, ten-god, and branch interactions.
 */
export function buildAdjacentShichenPreviews(bazi: BaziResult): AdjacentShichenItem[] {
  const dayGan = bazi.dayMaster.gan;
  const natalBranches = bazi.pillars.slice(0, 3).map((p) => p.zhi); // 年、月、日
  const currentHourZhi = bazi.pillars[3]?.zhi || "辰";
  const curIdx = Math.max(0, BRANCHES.indexOf(currentHourZhi as (typeof BRANCHES)[number]));

  const offsets: (-1 | 0 | 1)[] = [-1, 0, 1];
  const labels: Record<-1 | 0 | 1, string> = {
    [-1]: "前一時辰",
    [0]: "目前時辰",
    [1]: "後一時辰",
  };

  return offsets.map((offset) => {
    const zhiIdx = (curIdx + offset + 12) % 12;
    const hourZhi = BRANCHES[zhiIdx];
    const hourGan = computeHourGan(dayGan, zhiIdx);
    const hourTenGod = getTenGod(dayGan, hourGan);
    const meta = SHICHEN_META[hourZhi];

    // Check interactions specifically involving this candidate hourZhi with 年/月/日
    const report = analyzeBaziBranchInteractions([...natalBranches, hourZhi]);
    const hourRelated = [...report.harmonies, ...report.tensions]
      .filter((item) => item.pillars.includes("時支"))
      .map((item) => `${item.kind}（${item.pillars.join("×")}・${item.branches.join("")}）`);

    const uniqueRelated = Array.from(new Set(hourRelated)).slice(0, 3);

    return {
      offset,
      label: labels[offset],
      shichenName: meta.name,
      timeRange: meta.range,
      hourGan,
      hourZhi,
      hourPillar: `${hourGan}${hourZhi}`,
      hourTenGod,
      hourInteractionsWithNatal:
        uniqueRelated.length > 0 ? uniqueRelated : ["與前三柱平穩無明顯刑沖"],
      plainContrast:
        TEN_GOD_HOUR_VIBE[hourTenGod] || "時柱呈現你的中後期重心與代表作方向。",
    };
  });
}

export interface TransitCollisionSlot {
  pillarLabel: string;
  pillarGanZhi: string;
  relations: string[];
  displayText: string; // Explicit "無" when empty per arXiv:2611.13597v2 +rel. layout
}

export interface TransitNatalCollisionReport {
  transitLabel: string;
  transitGanZhi: string;
  transitTenGod: string;
  slots: TransitCollisionSlot[];
  severityLevel: 0 | 1 | 2 | 3;
  severityLabel: "平穩無沖" | ConflictSeverityLabel;
  harmonyCount: number;
  tensionCount: number;
  primaryTrigger: string;
  promptLines: string[];
}

/**
 * Exact Gregorian-to-Sexagenary Day Pillar (流日干支) via Fliegel-Van Flandern JDN:
 * (JDN + 49) mod 60 — verified exhaustively across 73,414 dates (1900–2100) in arXiv:2611.13597v2.
 * Reference anchors: 1949-10-01 = 甲子, 2009-09-22 = 庚午.
 */
export function computeSexagenaryDayPillar(year: number, month: number, day: number): string {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const jdn =
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;
  const idx = ((jdn + 49) % 60 + 60) % 60;
  return `${STEMS[idx % 10]}${BRANCHES[idx % 12]}`;
}

export function computeSexagenaryYearPillar(year: number): string {
  const stemIdx = ((year - 4) % 10 + 10) % 10;
  const branchIdx = ((year - 4) % 12 + 12) % 12;
  return `${STEMS[stemIdx]}${BRANCHES[branchIdx]}`;
}

function pairwiseGanZhiRelations(gzA: string, gzB: string): {
  relations: string[];
  hasHarmony: boolean;
  hasClash: boolean;
  hasDoubleClash: boolean;
  hasFuyin: boolean;
  hasXing: boolean;
  hasMinorTension: boolean;
} {
  if (gzA.length < 2 || gzB.length < 2) {
    return {
      relations: [],
      hasHarmony: false,
      hasClash: false,
      hasDoubleClash: false,
      hasFuyin: false,
      hasXing: false,
      hasMinorTension: false,
    };
  }
  const sA = gzA[0];
  const bA = gzA[1];
  const sB = gzB[0];
  const bB = gzB[1];
  const siA = STEMS.indexOf(sA as (typeof STEMS)[number]);
  const siB = STEMS.indexOf(sB as (typeof STEMS)[number]);
  const biA = BRANCHES.indexOf(bA as (typeof BRANCHES)[number]);
  const biB = BRANCHES.indexOf(bB as (typeof BRANCHES)[number]);

  const relations: string[] = [];
  let hasHarmony = false;
  let hasClash = false;
  let hasDoubleClash = false;
  let hasFuyin = false;
  let hasXing = false;
  let hasMinorTension = false;

  if (gzA === gzB) {
    relations.push("伏吟");
    hasFuyin = true;
  }
  if (siA >= 0 && siB >= 0) {
    if (Math.abs(siA - siB) === 5) {
      relations.push("天干五合");
      hasHarmony = true;
    }
    if (Math.abs(siA - siB) === 6) {
      relations.push("天干相沖");
      hasMinorTension = true;
    }
  }
  if (biA >= 0 && biB >= 0) {
    if ((biA + biB) % 12 === 1) {
      relations.push("六合");
      hasHarmony = true;
    }
    if (
      biA !== biB &&
      biA % 4 === biB % 4 &&
      (biA % 3 === 0 || biB % 3 === 0)
    ) {
      relations.push("半合");
      hasHarmony = true;
    }
    if (Math.abs(biA - biB) === 6) {
      relations.push("六沖");
      hasClash = true;
      if (siA >= 0 && siB >= 0 && Math.abs(siA - siB) === 6) {
        relations.push("天剋地沖");
        hasDoubleClash = true;
      }
    }
    if (bA === bB && SELF_XING.has(bA)) {
      relations.push("自刑");
      hasXing = true;
    } else if (
      samePair(bA, bB, ["子", "卯"]) ||
      samePair(bA, bB, ["寅", "巳"]) ||
      samePair(bA, bB, ["巳", "申"]) ||
      samePair(bA, bB, ["寅", "申"]) ||
      samePair(bA, bB, ["丑", "戌"]) ||
      samePair(bA, bB, ["戌", "未"]) ||
      samePair(bA, bB, ["丑", "未"])
    ) {
      relations.push("相刑");
      hasXing = true;
    }
    if (LIU_HAI.some((pair) => samePair(bA, bB, pair))) {
      relations.push("六害");
      hasMinorTension = true;
    }
    if (XIANG_PO.some((pair) => samePair(bA, bB, pair))) {
      relations.push("相破");
      hasMinorTension = true;
    }
  }

  return {
    relations,
    hasHarmony,
    hasClash,
    hasDoubleClash,
    hasFuyin,
    hasXing,
    hasMinorTension,
  };
}

/**
 * Query-Filtered Transit × Natal Pillar-by-Pillar Collision Engine (+rel. fact layer).
 * Implements arXiv:2611.13597v2 ("Compute the Interactions, Not the Attributes"):
 * isolates transit × each natal pillar strictly from natal × natal relations with explicit "無" slots.
 */
export function computeTransitNatalCollisions(params: {
  natalPillars: Array<{ label: string; ganZhi: string }>;
  dayMasterGan: string;
  transitGanZhi: string;
  transitLabel: string;
  daYunGanZhi?: string;
}): TransitNatalCollisionReport {
  const { natalPillars, dayMasterGan, transitGanZhi, transitLabel, daYunGanZhi } = params;
  const transitGan = transitGanZhi[0] || "甲";
  const transitTenGod = computeTenGod(dayMasterGan, transitGan);

  const targets: Array<{ label: string; ganZhi: string }> = [
    ...natalPillars.slice(0, 4),
    ...(daYunGanZhi && daYunGanZhi.length >= 2
      ? [{ label: "當前大運", ganZhi: daYunGanZhi }]
      : []),
  ];

  let harmonyCount = 0;
  let tensionCount = 0;
  let clashSlotCount = 0;
  let hasSevereSignal = false;
  let hasModerateSignal = false;
  let primaryTrigger = "與原局四柱平穩無直接刑沖";

  const slots: TransitCollisionSlot[] = targets.map((t) => {
    const res = pairwiseGanZhiRelations(transitGanZhi, t.ganZhi);
    if (res.hasHarmony) harmonyCount += 1;
    const isTension =
      res.hasClash || res.hasDoubleClash || res.hasFuyin || res.hasXing || res.hasMinorTension;
    if (isTension) tensionCount += 1;
    if (res.hasClash) clashSlotCount += 1;

    const isCorePillar = t.label === "日柱" || t.label === "月柱";
    if (res.hasDoubleClash || (res.hasFuyin && isCorePillar)) {
      hasSevereSignal = true;
      primaryTrigger = `${transitLabel}（${transitGanZhi}）與${t.label}${t.ganZhi}構成${
        res.hasDoubleClash ? "天剋地沖" : "伏吟"
      }`;
    } else if (res.hasClash || res.hasXing || res.hasFuyin) {
      hasModerateSignal = true;
      if (!hasSevereSignal) {
        primaryTrigger = `${transitLabel}（${transitGanZhi}）引動${t.label}${t.ganZhi}${
          res.hasClash ? "六沖" : res.hasFuyin ? "伏吟" : "相刑"
        }`;
      }
    }

    return {
      pillarLabel: t.label,
      pillarGanZhi: t.ganZhi,
      relations: res.relations,
      displayText: res.relations.length > 0 ? res.relations.join("、") : "無",
    };
  });

  if (clashSlotCount >= 2) {
    hasSevereSignal = true;
    const clashed = slots
      .filter((s) => s.relations.includes("六沖"))
      .map((s) => `${s.pillarLabel}${s.pillarGanZhi}`)
      .join("、");
    primaryTrigger = `${transitLabel}（${transitGanZhi}）一字雙沖${clashed}`;
  }

  const severityLevel: 0 | 1 | 2 | 3 = hasSevereSignal
    ? 3
    : hasModerateSignal
      ? 2
      : tensionCount > 0
        ? 1
        : 0;
  const severityLabel: "平穩無沖" | ConflictSeverityLabel =
    severityLevel === 0 ? "平穩無沖" : SEVERITY_LABELS[severityLevel];

  const promptLines = [
    `- **${transitLabel}干支與十神**：${transitGanZhi}（天干「${transitGan}」對日主「${dayMasterGan}」為「${transitTenGod}」｜衝突定級：第 ${severityLevel} 級・${severityLabel}）`,
    ...slots.map(
      (s) => `- ${transitLabel} ${transitGanZhi} × ${s.pillarLabel} ${s.pillarGanZhi}：${s.displayText}`
    ),
  ];

  return {
    transitLabel,
    transitGanZhi,
    transitTenGod,
    slots,
    severityLevel,
    severityLabel,
    harmonyCount,
    tensionCount,
    primaryTrigger,
    promptLines,
  };
}
