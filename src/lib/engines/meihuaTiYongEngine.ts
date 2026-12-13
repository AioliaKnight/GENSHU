import {
  getHexagramByBinary,
  getHexagramByTrigrams,
  TRIGRAM_BY_BINARY,
  TRIGRAM_BY_KEY,
  TRIGRAM_BY_XIANTIAN_NUM,
  type BaguaElement,
  type BaguaKey,
  type BaguaTrigramEntry,
  type HexagramClassicEntry,
} from "../data/iching64Hexagrams";

/**
 * MingLi Studio · 宋・邵雍《梅花易數》體用生克起卦引擎（v4.5）
 *
 * Classical Lineage & GitHub Open-Source Cross-Reference:
 * - 《梅花易數》卷二、卷三〈體用總訣〉〈體用互變之訣〉
 * - `YuYigeng/meihua-yijing-tool`, `bnchiang96/iChing-JS`, `guanfujushi/guanfu-meihua-yishu`
 *
 * Canonical Binary Convention: bottom-to-top (index 0 = 初爻, index 5 = 上爻; 1 = 陽, 0 = 陰).
 */

export type TiYongRelationKey =
  | "yong_produces_ti" // 用生體（吉・進益之喜）
  | "ti_controls_yong" // 體克用（吉・掌握主動）
  | "same_element" // 體用比和（吉・順遂同頻）
  | "ti_produces_yong" // 體生用（慎・耗失宜節）
  | "yong_controls_ti"; // 用克體（守・阻力考驗）

export interface TiYongStageEvaluation {
  stageLabel: string;
  targetTrigram: BaguaTrigramEntry;
  relation: TiYongRelationKey;
  relationZh: string;
  classicVerdict: string;
  tone: "jade" | "gold" | "cinnabar";
  plainExplain: string;
}

export interface MeihuaReadingResult {
  method: "time" | "number" | "manual";
  methodLabel: string;
  formulaNote: string;
  question: string;
  movingLine: number; // 1..6 (bottom-to-top)
  movingLineName: string;
  tiPosition: "upper" | "lower";
  tiTrigram: BaguaTrigramEntry;
  yongTrigram: BaguaTrigramEntry;
  primaryHex: HexagramClassicEntry;
  nuclearHex: HexagramClassicEntry;
  changedHex: HexagramClassicEntry;
  oppositeHex: HexagramClassicEntry;
  invertedHex: HexagramClassicEntry;
  stages: {
    initial: TiYongStageEvaluation; // 本卦：體 vs 用
    middleTi: TiYongStageEvaluation; // 互卦：體 vs 體之互
    middleYong: TiYongStageEvaluation; // 互卦：體 vs 用之互
    final: TiYongStageEvaluation; // 變卦：體 vs 變用
  };
  overallTrendLabel: string;
  overallTone: "jade" | "gold" | "cinnabar";
  overallSynthesis: string;
}

const PRODUCES: Record<BaguaElement, BaguaElement> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

const CONTROLS: Record<BaguaElement, BaguaElement> = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

const LINE_NAMES_YANG = ["初九", "九二", "九三", "九四", "九五", "上九"];
const LINE_NAMES_YIN = ["初六", "六二", "六三", "六四", "六五", "上六"];

function mod1Based(n: number, mod: number): number {
  const safe = Math.abs(Math.floor(n));
  const rem = safe % mod;
  return rem === 0 ? mod : rem;
}

export function evaluateTiYongRelation(
  ti: BaguaTrigramEntry,
  other: BaguaTrigramEntry,
  stageLabel: string
): TiYongStageEvaluation {
  const tiEl = ti.element;
  const otEl = other.element;

  if (PRODUCES[otEl] === tiEl) {
    return {
      stageLabel,
      targetTrigram: other,
      relation: "yong_produces_ti",
      relationZh: "用生體",
      classicVerdict: "用生體，有進益之喜。",
      tone: "jade",
      plainExplain: `${other.key}（${otEl}）生扶體卦${ti.key}（${tiEl}），外部環境、資源或貴人主動助力，屬於順風進益之象。`,
    };
  }
  if (CONTROLS[tiEl] === otEl) {
    return {
      stageLabel,
      targetTrigram: other,
      relation: "ti_controls_yong",
      relationZh: "體克用",
      classicVerdict: "體克用，諸事可成。",
      tone: "jade",
      plainExplain: `體卦${ti.key}（${tiEl}）克制${other.key}（${otEl}），主導權與節奏握在自己手中，雖須主動出力但終能推進達標。`,
    };
  }
  if (tiEl === otEl) {
    return {
      stageLabel,
      targetTrigram: other,
      relation: "same_element",
      relationZh: "體用比和",
      classicVerdict: "體用比和，百事順遂。",
      tone: "gold",
      plainExplain: `體卦${ti.key}與${other.key}同屬「${tiEl}」氣，彼此同頻共鳴、阻力極低，最利協作與穩定推進。`,
    };
  }
  if (PRODUCES[tiEl] === otEl) {
    return {
      stageLabel,
      targetTrigram: other,
      relation: "ti_produces_yong",
      relationZh: "體生用",
      classicVerdict: "體生用，防耗失宜節。",
      tone: "gold",
      plainExplain: `體卦${ti.key}（${tiEl}）反生${other.key}（${otEl}），代表你投入較多心力或資源去支撐外部局勢，務必控管成本與精力邊界。`,
    };
  }
  return {
    stageLabel,
    targetTrigram: other,
    relation: "yong_controls_ti",
    relationZh: "用克體",
    classicVerdict: "用克體，阻力考驗宜守。",
    tone: "cinnabar",
    plainExplain: `${other.key}（${otEl}）克制體卦${ti.key}（${tiEl}），外部條件或時機尚有壓力與卡點，宜先守住底盤、調整策略再進場。`,
  };
}

function relationScore(rel: TiYongRelationKey): number {
  switch (rel) {
    case "yong_produces_ti":
      return 2;
    case "same_element":
      return 2;
    case "ti_controls_yong":
      return 1;
    case "ti_produces_yong":
      return -1;
    case "yong_controls_ti":
      return -2;
  }
}

export function evaluateMeihuaHexagram(params: {
  upper: BaguaKey;
  lower: BaguaKey;
  movingLine: number;
  method: "time" | "number" | "manual";
  methodLabel: string;
  formulaNote: string;
  question?: string;
}): MeihuaReadingResult {
  const { upper, lower, method, methodLabel, formulaNote } = params;
  const movingLine = Math.min(6, Math.max(1, Math.floor(params.movingLine)));
  const question = params.question?.trim() || "當前階段局勢與行動參考";

  const primaryHex = getHexagramByTrigrams(upper, lower);
  const b = primaryHex.binary; // 6-bit bottom-to-top

  // Nuclear hexagram (互卦): lower = b[1..3], upper = b[2..4]
  const nucBin = b.slice(1, 4) + b.slice(2, 5);
  const nuclearHex = getHexagramByBinary(nucBin);

  // Changed hexagram (變卦): flip movingLine - 1
  const flipIdx = movingLine - 1;
  const flippedBit = b[flipIdx] === "1" ? "0" : "1";
  const changedBin = b.slice(0, flipIdx) + flippedBit + b.slice(flipIdx + 1);
  const changedHex = getHexagramByBinary(changedBin);

  // Opposite (錯卦) & Inverted (綜卦)
  const oppBin = b
    .split("")
    .map((ch) => (ch === "1" ? "0" : "1"))
    .join("");
  const invBin = b.split("").reverse().join("");
  const oppositeHex = getHexagramByBinary(oppBin);
  const invertedHex = getHexagramByBinary(invBin);

  const movingIsYang = b[flipIdx] === "1";
  const movingLineName = movingIsYang
    ? LINE_NAMES_YANG[flipIdx]
    : LINE_NAMES_YIN[flipIdx];

  // Ti-Yong split per Shao Yong: moving line in lower (1..3) -> lower is Yong, upper is Ti
  const tiPosition: "upper" | "lower" = movingLine <= 3 ? "upper" : "lower";
  const tiTrigram = TRIGRAM_BY_KEY[tiPosition === "upper" ? upper : lower];
  const yongTrigram = TRIGRAM_BY_KEY[tiPosition === "upper" ? lower : upper];

  // Nuclear upper & lower trigrams
  const nucLower = TRIGRAM_BY_BINARY[nucBin.slice(0, 3)];
  const nucUpper = TRIGRAM_BY_BINARY[nucBin.slice(3, 6)];
  const tiNuclear = tiPosition === "upper" ? nucUpper : nucLower;
  const yongNuclear = tiPosition === "upper" ? nucLower : nucUpper;

  // Changed Yong trigram (the side containing the moving line)
  const changedYongBin =
    tiPosition === "upper" ? changedBin.slice(0, 3) : changedBin.slice(3, 6);
  const changedYong = TRIGRAM_BY_BINARY[changedYongBin];

  const initial = evaluateTiYongRelation(tiTrigram, yongTrigram, "初段・本卦用");
  const middleTi = evaluateTiYongRelation(tiTrigram, tiNuclear, "中段・體之互");
  const middleYong = evaluateTiYongRelation(tiTrigram, yongNuclear, "中段・用之互");
  const final = evaluateTiYongRelation(tiTrigram, changedYong, "終局・變卦用");

  const initScore = relationScore(initial.relation);
  const finalScore = relationScore(final.relation);

  let overallTrendLabel = "平穩推進・審時度勢";
  let overallTone: "jade" | "gold" | "cinnabar" = "gold";
  if (initScore > 0 && finalScore > 0) {
    overallTrendLabel = "先順後成・一路暢通";
    overallTone = "jade";
  } else if (initScore <= 0 && finalScore > 0) {
    overallTrendLabel = "先阻後開・柳暗花明";
    overallTone = "jade";
  } else if (initScore > 0 && finalScore <= 0) {
    overallTrendLabel = "先順後慎・見好鎖利";
    overallTone = "gold";
  } else if (initScore < 0 && finalScore < 0) {
    overallTrendLabel = "外壓考驗・守靜待時";
    overallTone = "cinnabar";
  }

  const overallSynthesis = `本卦得【${primaryHex.name}】（體卦為${tiTrigram.key}${tiTrigram.unicode}屬${tiTrigram.element}、用卦為${yongTrigram.key}${yongTrigram.unicode}屬${yongTrigram.element}，動在${movingLineName}）。初段「${initial.relationZh}」，中段互見【${nuclearHex.name}】，終局變為【${changedHex.name}】呈「${final.relationZh}」——整體走勢屬「${overallTrendLabel}」。建議結合《大象傳》「${primaryHex.xiangZhuan}」與變卦「${changedHex.plainMeaning}」作為行動節奏參考。`;

  return {
    method,
    methodLabel,
    formulaNote,
    question,
    movingLine,
    movingLineName,
    tiPosition,
    tiTrigram,
    yongTrigram,
    primaryHex,
    nuclearHex,
    changedHex,
    oppositeHex,
    invertedHex,
    stages: { initial, middleTi, middleYong, final },
    overallTrendLabel,
    overallTone,
    overallSynthesis,
  };
}

export function castMeihuaByTime(
  date: Date = new Date(),
  question?: string
): MeihuaReadingResult {
  const year = date.getFullYear();
  const yearBranch = ((year - 4) % 12) + 1; // 子1..亥12
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hourBranch = (Math.floor(((date.getHours() + 1) % 24) / 2) % 12) + 1; // 子1..亥12

  const upperNum = mod1Based(yearBranch + month + day, 8);
  const lowerNum = mod1Based(yearBranch + month + day + hourBranch, 8);
  const movingLine = mod1Based(yearBranch + month + day + hourBranch, 6);

  const upper = TRIGRAM_BY_XIANTIAN_NUM[upperNum].key;
  const lower = TRIGRAM_BY_XIANTIAN_NUM[lowerNum].key;

  return evaluateMeihuaHexagram({
    upper,
    lower,
    movingLine,
    method: "time",
    methodLabel: "即時時間起卦",
    formulaNote: `年支(${yearBranch})＋月(${month})＋日(${day}) ÷ 8 餘 ${upperNum}（上${upper}）；加時支(${hourBranch}) ÷ 8 餘 ${lowerNum}（下${lower}）；÷ 6 餘 ${movingLine} 動`,
    question,
  });
}

export function castMeihuaByNumbers(
  numA: number,
  numB: number,
  numC?: number,
  question?: string
): MeihuaReadingResult {
  const a = Math.max(1, Math.floor(Math.abs(numA) || 1));
  const b = Math.max(1, Math.floor(Math.abs(numB) || 1));
  const c =
    numC !== undefined && Number.isFinite(numC) && numC > 0
      ? Math.floor(numC)
      : a + b;

  const upperNum = mod1Based(a, 8);
  const lowerNum = mod1Based(b, 8);
  const movingLine = mod1Based(c, 6);

  const upper = TRIGRAM_BY_XIANTIAN_NUM[upperNum].key;
  const lower = TRIGRAM_BY_XIANTIAN_NUM[lowerNum].key;

  return evaluateMeihuaHexagram({
    upper,
    lower,
    movingLine,
    method: "number",
    methodLabel: "靈動數字起卦",
    formulaNote: `上數 ${a} ÷ 8 餘 ${upperNum}（上${upper}）；下數 ${b} ÷ 8 餘 ${lowerNum}（下${lower}）；動數 ${c} ÷ 6 餘 ${movingLine} 動`,
    question,
  });
}
