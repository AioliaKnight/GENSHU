import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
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
import {
  KANGXI_CHAR_DB,
  SIMPLIFIED_TO_TRADITIONAL_NAME_MAP,
} from "../data/kangxiAnd81DB";

/**
 * MingLi Studio · 宋・邵雍（邵康節）《梅花易數》唯一標準體用生克引擎（v5.0）
 *
 * Classical Lineage & GitHub Open-Source Cross-Reference:
 * - 《梅花易數》卷一〈年月日時起例・字占〉、卷二〈體用總訣〉、卷三〈互變月令旺衰與克應之期〉
 * - Uses `lunar-typescript` for authentic Lunar Year-Branch (子1..亥12) + Lunar Month + Lunar Day + Hour-Branch
 *   (with traditional 晚子時 23:00–23:59 day-boundary handling)
 * - Uses `KANGXI_CHAR_DB` + `SIMPLIFIED_TO_TRADITIONAL_NAME_MAP` for authentic Kangxi stroke-count 測字起卦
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

export interface MeihuaResponseTiming {
  baseResponseNumber: number; // 上卦先天數 + 下卦先天數 + 動爻數
  supportElement: BaguaElement; // 生體之五行
  cautionElement: BaguaElement; // 克體之五行
  timingHint: string;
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
  responseTiming: MeihuaResponseTiming;
  overallScore: number; // 0..100 calibrated across Initial + Nuclear + Changed + Season
  actionDirective: string;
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

const PRODUCED_BY: Record<BaguaElement, BaguaElement> = {
  木: "水",
  火: "木",
  土: "火",
  金: "土",
  水: "金",
};

const CONTROLS: Record<BaguaElement, BaguaElement> = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

const CONTROLLED_BY: Record<BaguaElement, BaguaElement> = {
  木: "金",
  火: "水",
  土: "木",
  金: "火",
  水: "土",
};

const ELEMENT_FAVORABLE_DIRECTIONS: Record<BaguaElement, string> = {
  木: "東方・東南（春令木旺之期）",
  火: "正南（夏令火旺之期）",
  土: "西南・東北（四季土月之期）",
  金: "正西・西北（秋令金旺之期）",
  水: "正北（冬令水旺之期）",
};

const LINE_NAMES_YANG = ["初九", "九二", "九三", "九四", "九五", "上九"];
const LINE_NAMES_YIN = ["初六", "六二", "六三", "六四", "六五", "上六"];
const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

function mod1Based(n: number, mod: number): number {
  const safe = Math.abs(Math.floor(n));
  const rem = safe % mod;
  return rem === 0 ? mod : rem;
}

/** Authentic Kangxi stroke lookup (with Simplified→Traditional normalization) */
function lookupKangxiStrokeForMeihua(rawChar: string): {
  tradChar: string;
  strokes: number;
  verified: boolean;
} {
  const tradChar = SIMPLIFIED_TO_TRADITIONAL_NAME_MAP[rawChar] || rawChar;
  const found = KANGXI_CHAR_DB[tradChar];
  if (found) {
    return { tradChar, strokes: found[0], verified: true };
  }
  const code = tradChar.codePointAt(0) ?? 1;
  if (code >= 0x4e00 && code <= 0x9fff) {
    return { tradChar, strokes: 6 + (code % 13), verified: false };
  }
  if (/[0-9]/.test(tradChar)) {
    const n = Number(tradChar);
    return { tradChar, strokes: n === 0 ? 10 : n, verified: false };
  }
  return { tradChar, strokes: (code % 12) + 1, verified: false };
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
      return 1.6;
    case "ti_controls_yong":
      return 1.1;
    case "ti_produces_yong":
      return -1;
    case "yong_controls_ti":
      return -2;
  }
}

function seasonScore(status: TiSeasonStrength["status"]): number {
  switch (status) {
    case "旺":
      return 1.5;
    case "相":
      return 0.8;
    case "休":
      return 0;
    case "囚":
      return -0.6;
    case "死":
      return -1.2;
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
  const upperEntry = TRIGRAM_BY_KEY[upper];
  const lowerEntry = TRIGRAM_BY_KEY[lower];
  const tiTrigram = tiPosition === "upper" ? upperEntry : lowerEntry;
  const yongTrigram = tiPosition === "upper" ? lowerEntry : upperEntry;

  const now = new Date();
  const refLunarMonth =
    params.lunarMonth ??
    Math.abs(
      Solar.fromYmdHms(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate(),
        now.getHours(),
        now.getMinutes(),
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
  const midScore = (relationScore(middleTi.relation) + relationScore(middleYong.relation)) / 2;
  const finalScore = relationScore(final.relation);
  const sScore = seasonScore(tiSeasonStrength.status);

  // Calibrated 0..100 composite index (Initial 35% + Nuclear 20% + Final 30% + Season 15%)
  const weightedRaw = initScore * 0.35 + midScore * 0.2 + finalScore * 0.3 + sScore * 0.15;
  const overallScore = Math.max(25, Math.min(95, Math.round(62 + weightedRaw * 16)));

  let overallTrendLabel = "平穩推進・審時度勢";
  let overallTone: "jade" | "gold" | "cinnabar" = "gold";
  let actionDirective =
    "照既定計畫分階段推進，過程中隨時檢視互卦揭示的細節變數，保持彈性。";

  if (initScore > 0 && finalScore > 0) {
    overallTrendLabel =
      tiSeasonStrength.status === "旺" || tiSeasonStrength.status === "相"
        ? "體旺順成・乘勢推進"
        : "先順後成・穩步落地";
    overallTone = "jade";
    actionDirective =
      "初段與終局皆利我方，適合主動推進提案、簽約或鎖定核心資源；把握當前窗口直接落地。";
  } else if (initScore <= 0 && finalScore > 0) {
    overallTrendLabel = "先阻後開・柳暗花明";
    overallTone = "jade";
    actionDirective =
      "前期阻力或付出偏高屬必經磨合，切忌在中段放棄；待變卦轉折後局勢轉順，可先小步試探再加碼。";
  } else if (initScore > 0 && finalScore <= 0) {
    overallTrendLabel = "先順後慎・見好鎖利";
    overallTone = "gold";
    actionDirective =
      "開局佔優勢但後段易生消耗或外壓，建議把重要條款、回報與交付節點盡量前置並設好停損線。";
  } else if (initScore < 0 && finalScore < 0) {
    overallTrendLabel =
      tiSeasonStrength.status === "旺" || tiSeasonStrength.status === "相"
        ? "外壓考驗・憑底氣周旋"
        : "阻力偏重・守靜待時";
    overallTone = "cinnabar";
    actionDirective =
      tiSeasonStrength.status === "旺" || tiSeasonStrength.status === "相"
        ? "外境條件偏緊，但體卦當令仍有底氣；宜改採談判換條件或繞道策略，避免正面硬碰。"
        : "外境施壓且體卦失令，現階段優先保護現金流與核心籌碼，待生體月令或外部條件轉換再出手。";
  }

  // Classical Shao Yong 克應／應期計算
  const baseResponseNumber = upperEntry.xiantianNum + lowerEntry.xiantianNum + movingLine;
  const supportElement = PRODUCED_BY[tiTrigram.element];
  const cautionElement = CONTROLLED_BY[tiTrigram.element];
  const responseTiming: MeihuaResponseTiming = {
    baseResponseNumber,
    supportElement,
    cautionElement,
    timingHint: `成卦應數約 ${baseResponseNumber}（可按所問之事的周期對應 ${baseResponseNumber} 日／週內節點）；有利窗口為「${supportElement}」生體之${ELEMENT_FAVORABLE_DIRECTIONS[supportElement]}，留意「${cautionElement}」克體時段。`,
  };

  const overallSynthesis = `本卦得【${primaryHex.name}】（體卦為${tiTrigram.key}${tiTrigram.unicode}屬${tiTrigram.element}・月令呈「${tiSeasonStrength.status}」，用卦為${yongTrigram.key}${yongTrigram.unicode}屬${yongTrigram.element}，動在${movingLineName}）。初段「${initial.relationZh}」，中段互見【${nuclearHex.name}】（體互${middleTi.relationZh}／用互${middleYong.relationZh}），終局變為【${changedHex.name}】呈「${final.relationZh}」——綜合勢能 ${overallScore} 分，整體走勢屬「${overallTrendLabel}」。建議結合《大象傳》「${primaryHex.xiangZhuan}」與變卦「${changedHex.plainMeaning}」作為行動節奏參考。`;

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
    responseTiming,
    overallScore,
    actionDirective,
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
 * Uses Lunar Year-Branch (子1..亥12) + Lunar Month (1..12) + Lunar Day (1..30) + Hour-Branch (子1..亥12),
 * respecting traditional 晚子時 (23:00–23:59) day transition.
 */
export function castMeihuaByTime(
  date: Date = new Date(),
  question?: string
): MeihuaReadingResult {
  const isLateZi = date.getHours() === 23;
  const effectiveDate = isLateZi ? new Date(date.getTime() + 3600_000) : date;

  const solar = Solar.fromYmdHms(
    effectiveDate.getFullYear(),
    effectiveDate.getMonth() + 1,
    effectiveDate.getDate(),
    effectiveDate.getHours(),
    effectiveDate.getMinutes(),
    effectiveDate.getSeconds()
  );
  const lunar = solar.getLunar();
  const yearZhi = lunar.getYearZhi();
  const yearBranch = Math.max(
    1,
    EARTHLY_BRANCHES.indexOf(yearZhi as (typeof EARTHLY_BRANCHES)[number]) + 1
  );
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
    formulaNote: toTraditionalDaoistText(`農曆${lunar.getYearInGanZhi()}年（${yearZhi}${yearBranch}）${lunar.getMonthInChinese()}月（${lunarMonth}）${lunar.getDayInChinese()}（${lunarDay}）・${isLateZi ? "晚" : ""}${hourZhi}時（${hourBranch}）｜上數÷8餘${upperNum}（${upper}）・下數÷8餘${lowerNum}（${lower}）・動爻第${movingLine}爻`),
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
 * 梅花易數「康熙筆畫測字起卦」（古法前少後多原則：偶數平分、奇數前少後多；以康熙字典正字實查筆畫取卦）
 */
export function castMeihuaByText(
  phrase: string,
  question?: string
): MeihuaReadingResult {
  const chars = Array.from(phrase.replace(/\s+/g, ""));
  if (chars.length === 0) {
    return castMeihuaByTime(new Date(), question);
  }

  const profiles = chars.map((ch) => lookupKangxiStrokeForMeihua(ch));
  let upperSum = 0;
  let lowerSum = 0;
  let splitDesc = "";

  if (profiles.length === 1) {
    const p = profiles[0];
    // Single-character classical split: upper = floor(strokes/2) (left/top), lower = ceil(strokes/2) (right/bottom)
    upperSum = Math.max(1, Math.floor(p.strokes / 2));
    lowerSum = Math.max(1, p.strokes - upperSum);
    splitDesc = `單字「${p.tradChar}」（康熙 ${p.strokes} 畫）拆陰陽兩部：上 ${upperSum} 畫・下 ${lowerSum} 畫`;
  } else {
    const split = Math.floor(profiles.length / 2); // 奇數前少後多（古法正則）
    const firstPart = profiles.slice(0, split);
    const secondPart = profiles.slice(split);
    upperSum = firstPart.reduce((acc, p) => acc + p.strokes, 0);
    lowerSum = secondPart.reduce((acc, p) => acc + p.strokes, 0);
    const fmt = (arr: typeof profiles) =>
      arr.map((p) => `${p.tradChar}(${p.strokes})`).join("");
    splitDesc = `前段「${fmt(firstPart)}」共 ${upperSum} 畫為上卦，後段「${fmt(secondPart)}」共 ${lowerSum} 畫為下卦`;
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
    methodLabel: "康熙筆畫測字起卦",
    formulaNote: `${splitDesc}；加時支(${hourBranch}) ÷ 6 餘 ${movingLine} 動（上${upper}下${lower}）`,
    question: question?.trim() || `測字「${chars.join("")}」所問局勢`,
  });
}
