import { Solar } from "lunar-typescript";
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
 * MingLi Studio · 宋・邵雍《梅花易數》體用生克起卦引擎（v4.6 農曆正統校準版）
 *
 * Classical Lineage & GitHub Open-Source Cross-Reference:
 * - 《梅花易數》卷一〈年月日時起例〉、卷二〈體用總訣〉、卷三〈體用互變與月令旺衰〉
 * - Uses `lunar-typescript` for authentic Lunar Year-Branch (子1..亥12) + Lunar Month + Lunar Day + Hour-Branch
 * - Cross-referenced with: `YuYigeng/meihua-yijing-tool`, `bnchiang96/iChing-JS`,
 *   `Nirvana113/meihua-yishu`, `muyen/meihua-yishu`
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

export interface TiSeasonStrength {
  seasonLabel: string;
  seasonElement: BaguaElement;
  status: "旺" | "相" | "休" | "囚" | "死";
  tone: "jade" | "gold" | "cinnabar";
  summary: string;
}

export interface MeihuaReadingResult {
  method: "time" | "number" | "text" | "manual";
  methodLabel: string;
  formulaNote: string;
  question: string;
  movingLine: number; // 1..6 (bottom-to-top)
  movingLineName: string;
  tiPosition: "upper" | "lower";
  tiTrigram: BaguaTrigramEntry;
  yongTrigram: BaguaTrigramEntry;
  tiSeasonStrength: TiSeasonStrength;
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
const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

function mod1Based(n: number, mod: number): number {
  const safe = Math.abs(Math.floor(n));
  const rem = safe % mod;
  return rem === 0 ? mod : rem;
}

/** Evaluate 《梅花易數》體卦在當前月令的旺相休囚死 */
export function evaluateTiSeasonStrength(
  tiElement: BaguaElement,
  lunarMonth: number
): TiSeasonStrength {
  const m = Math.abs(lunarMonth);
  let seasonLabel = "春季（木旺）";
  let seasonElement: BaguaElement = "木";
  if (m === 3 || m === 6 || m === 9 || m === 12) {
    seasonLabel = "四季土月（土旺）";
    seasonElement = "土";
  } else if (m === 1 || m === 2) {
    seasonLabel = "春季（木旺）";
    seasonElement = "木";
  } else if (m === 4 || m === 5) {
    seasonLabel = "夏季（火旺）";
    seasonElement = "火";
  } else if (m === 7 || m === 8) {
    seasonLabel = "秋季（金旺）";
    seasonElement = "金";
  } else {
    seasonLabel = "冬季（水旺）";
    seasonElement = "水";
  }

  if (tiElement === seasonElement) {
    return {
      seasonLabel,
      seasonElement,
      status: "旺",
      tone: "jade",
      summary: `體卦屬${tiElement}，當令得勢（旺），抗壓與推進力俱佳。`,
    };
  }
  if (PRODUCES[seasonElement] === tiElement) {
    return {
      seasonLabel,
      seasonElement,
      status: "相",
      tone: "jade",
      summary: `體卦屬${tiElement}，得月令${seasonElement}相生（相），氣勢漸升。`,
    };
  }
  if (PRODUCES[tiElement] === seasonElement) {
    return {
      seasonLabel,
      seasonElement,
      status: "休",
      tone: "gold",
      summary: `體卦屬${tiElement}，生扶月令（休），宜休養生息、量力而行。`,
    };
  }
  if (CONTROLS[tiElement] === seasonElement) {
    return {
      seasonLabel,
      seasonElement,
      status: "囚",
      tone: "gold",
      summary: `體卦屬${tiElement}，克月令而耗力（囚），推進偏慢須耐心。`,
    };
  }
  return {
    seasonLabel,
    seasonElement,
    status: "死",
    tone: "cinnabar",
    summary: `體卦屬${tiElement}，受月令${seasonElement}所克（休囚失令），宜先守底盤待時機轉旺。`,
  };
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
  method: "time" | "number" | "text" | "manual";
  methodLabel: string;
  formulaNote: string;
  question?: string;
  lunarMonth?: number;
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

  const refLunarMonth =
    params.lunarMonth ??
    Math.abs(
      Solar.fromYmdHms(
        new Date().getFullYear(),
        new Date().getMonth() + 1,
        new Date().getDate(),
        new Date().getHours(),
        new Date().getMinutes(),
        0
      )
        .getLunar()
        .getMonth()
    );
  const tiSeasonStrength = evaluateTiSeasonStrength(tiTrigram.element, refLunarMonth);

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

  const overallSynthesis = `本卦得【${primaryHex.name}】（體卦為${tiTrigram.key}${tiTrigram.unicode}屬${tiTrigram.element}・月令呈「${tiSeasonStrength.status}」，用卦為${yongTrigram.key}${yongTrigram.unicode}屬${yongTrigram.element}，動在${movingLineName}）。初段「${initial.relationZh}」，中段互見【${nuclearHex.name}】，終局變為【${changedHex.name}】呈「${final.relationZh}」——整體走勢屬「${overallTrendLabel}」。建議結合《大象傳》「${primaryHex.xiangZhuan}」與變卦「${changedHex.plainMeaning}」作為行動節奏參考。`;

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
    tiSeasonStrength,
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

/**
 * Authentic Song-dynasty Shao Yong 《梅花易數》時間起卦法:
 * Uses Lunar Year-Branch (子1..亥12) + Lunar Month (1..12) + Lunar Day (1..30) + Hour-Branch (子1..亥12).
 */
export function castMeihuaByTime(
  date: Date = new Date(),
  question?: string
): MeihuaReadingResult {
  const solar = Solar.fromYmdHms(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
    date.getHours(),
    date.getMinutes(),
    date.getSeconds()
  );
  const lunar = solar.getLunar();
  const yearZhi = lunar.getYearZhi();
  const yearBranch = Math.max(1, EARTHLY_BRANCHES.indexOf(yearZhi as (typeof EARTHLY_BRANCHES)[number]) + 1);
  const lunarMonth = Math.abs(lunar.getMonth());
  const lunarDay = lunar.getDay();
  const hourBranchIdx = Math.floor(((date.getHours() + 1) % 24) / 2) % 12;
  const hourBranch = hourBranchIdx + 1; // 子1..亥12
  const hourZhi = EARTHLY_BRANCHES[hourBranchIdx];

  const upperNum = mod1Based(yearBranch + lunarMonth + lunarDay, 8);
  const lowerNum = mod1Based(yearBranch + lunarMonth + lunarDay + hourBranch, 8);
  const movingLine = mod1Based(yearBranch + lunarMonth + lunarDay + hourBranch, 6);

  const upper = TRIGRAM_BY_XIANTIAN_NUM[upperNum].key;
  const lower = TRIGRAM_BY_XIANTIAN_NUM[lowerNum].key;

  return evaluateMeihuaHexagram({
    upper,
    lower,
    movingLine,
    method: "time",
    methodLabel: "農曆時辰正統起卦",
    formulaNote: `農曆${lunar.getYearInGanZhi()}年（${yearZhi}${yearBranch}）${lunar.getMonthInChinese()}月（${lunarMonth}）${lunar.getDayInChinese()}（${lunarDay}）・${hourZhi}時（${hourBranch}）｜上數÷8餘${upperNum}（${upper}）・下數÷8餘${lowerNum}（${lower}）・動爻第${movingLine}爻`,
    question,
    lunarMonth,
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

/**
 * 梅花易數「測字／語詞起卦」（前少後多原則：依字數平分前後段，偶數平分、奇數前少後多）
 */
export function castMeihuaByText(
  phrase: string,
  question?: string
): MeihuaReadingResult {
  const chars = Array.from(phrase.replace(/\s+/g, ""));
  if (chars.length === 0) {
    return castMeihuaByTime(new Date(), question);
  }
  const weight = (ch: string): number => {
    const code = ch.codePointAt(0) ?? 1;
    // Deterministic positive integer weight (1..24) per character
    return (code % 24) + 1;
  };

  let upperSum = 0;
  let lowerSum = 0;
  let splitDesc = "";

  if (chars.length === 1) {
    const code = chars[0].codePointAt(0) ?? 1;
    upperSum = (code % 12) + 1;
    lowerSum = (Math.floor(code / 12) % 12) + 1;
    splitDesc = `單字「${chars[0]}」取陰陽雙數（上 ${upperSum}・下 ${lowerSum}）`;
  } else {
    const split = Math.floor(chars.length / 2); // 奇數前少後多（古法正則）
    const firstPart = chars.slice(0, split);
    const secondPart = chars.slice(split);
    upperSum = firstPart.reduce((acc, ch) => acc + weight(ch), 0);
    lowerSum = secondPart.reduce((acc, ch) => acc + weight(ch), 0);
    splitDesc = `「${firstPart.join("")}」（數 ${upperSum}）為上卦，「${secondPart.join("")}」（數 ${lowerSum}）為下卦`;
  }

  const now = new Date();
  const hourBranch = (Math.floor(((now.getHours() + 1) % 24) / 2) % 12) + 1;
  const upperNum = mod1Based(upperSum, 8);
  const lowerNum = mod1Based(lowerSum, 8);
  const movingLine = mod1Based(upperSum + lowerSum + hourBranch, 6);

  const upper = TRIGRAM_BY_XIANTIAN_NUM[upperNum].key;
  const lower = TRIGRAM_BY_XIANTIAN_NUM[lowerNum].key;

  return evaluateMeihuaHexagram({
    upper,
    lower,
    movingLine,
    method: "text",
    methodLabel: "測字語詞起卦",
    formulaNote: `${splitDesc}；加時支(${hourBranch}) ÷ 6 餘 ${movingLine} 動（上${upper}下${lower}）`,
    question: question?.trim() || `測字「${chars.join("")}」所問局勢`,
  });
}
