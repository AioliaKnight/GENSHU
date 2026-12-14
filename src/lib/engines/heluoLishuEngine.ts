import type { BaziResult } from "../types";
import {
  getHexagramByBinary,
  getHexagramByTrigrams,
  type BaguaKey,
  type HexagramClassicEntry,
} from "../data/iching64Hexagrams";
import {
  HELUO_BRANCH_NUMBERS,
  HELUO_LUOSHU_TRIGRAM,
  HELUO_STEM_NUMBERS,
} from "../data/heluoLishuCanonDB";

/**
 * 《河洛理數》確定性排盤引擎（宋・陳摶傳、邵雍演）
 *
 * 完整實作：
 * 1. 四柱天干納甲配洛書數 ＋ 地支河圖生成數
 * 2. 天數（奇）滿25遞減、地數（偶）滿30遞減、遇十不用
 * 3. 三元五數寄宮法（上元 <1924、中元 1924–1983、下元 1984–2043）
 * 4. 陽男陰女／陰男陽女成先天命卦
 * 5. 六式安元堂爻（陽時子～巳、陰時午～亥）
 * 6. 元堂變爻 ＋ 上下卦互換成後天命卦
 * 7. 陽爻管 9 年、陰爻管 6 年（先天六爻 → 後天六爻共 12 步大運時間軸）
 */

export interface HeluoPillarContribution {
  pillarLabel: "年柱" | "月柱" | "日柱" | "時柱";
  stem: string;
  branch: string;
  stemNum: number;
  stemPolarity: "odd" | "even";
  branchOdd: number;
  branchEven: number;
}

export interface HeluoDayunStep {
  phase: "xiantian" | "houtian";
  phaseLabel: "先天命卦" | "後天命卦";
  stepIndex: number; // 1..12
  hexagramName: string;
  hexagramKingWen: number;
  linePosition: number; // 1..6 (初爻..上爻)
  lineLabel: string; // 初九 / 六二 ...
  isYang: boolean;
  yearsSpan: 9 | 6;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  isYuanTang: boolean;
  isCurrent: boolean;
}

export interface HeluoLishuResult {
  eraLabel: "上元" | "中元" | "下元";
  yearPolarity: "陽年" | "陰年";
  genderPolarityLabel: "陽男" | "陰男" | "陽女" | "陰女";
  pillars: HeluoPillarContribution[];
  heavenSum: number;
  earthSum: number;
  heavenReduced: number; // 1..9
  earthReduced: number; // 1..9
  heavenTrigram: BaguaKey;
  earthTrigram: BaguaKey;
  fivePalaceNote: string | null;
  upperTrigram: BaguaKey;
  lowerTrigram: BaguaKey;
  placementRule: string;
  xiantianHexagram: HexagramClassicEntry;
  hourBranch: string;
  hourPolarity: "陽時" | "陰時";
  yuanTangLine: number; // 1..6
  yuanTangLabel: string;
  yuanTangIsProperPosition: boolean;
  yuanTangRuleNote: string;
  houtianHexagram: HexagramClassicEntry;
  houtianYuanTangLine: number; // 1..6
  houtianYuanTangLabel: string;
  xiantianSpanYears: number;
  houtianSpanYears: number;
  currentAge: number;
  targetYear: number;
  dayunTimeline: HeluoDayunStep[];
  currentDayun: HeluoDayunStep;
  summary: string;
}

const YANG_STEMS = new Set(["甲", "丙", "戊", "庚", "壬"]);
const YANG_HOURS = ["子", "丑", "寅", "卯", "辰", "巳"] as const;
const YIN_HOURS = ["午", "未", "申", "酉", "戌", "亥"] as const;
const LINE_POS_CN = ["初", "二", "三", "四", "五", "上"] as const;

function formatLineLabel(pos: number, isYang: boolean): string {
  const num = isYang ? "九" : "六";
  if (pos === 1) return `初${num}`;
  if (pos === 6) return `上${num}`;
  return `${num}${LINE_POS_CN[pos - 1]}`;
}

/** 遇十不用與滿 25 / 30 遞減規則 */
function reduceHeluoSum(sum: number, modulus: 25 | 30): number {
  let rem = sum;
  while (rem > modulus) {
    rem -= modulus;
  }
  if (rem === 0) return modulus === 25 ? 5 : 3;
  if (rem % 10 === 0) {
    return Math.floor(rem / 10);
  }
  return rem % 10;
}

/** 三元五數寄宮法 */
function resolveFivePalaceTrigram(
  birthYear: number,
  gender: "male" | "female",
  isYangYear: boolean
): { trigram: BaguaKey; eraLabel: "上元" | "中元" | "下元"; note: string } {
  const eraLabel: "上元" | "中元" | "下元" =
    birthYear < 1924 ? "上元" : birthYear <= 1983 ? "中元" : "下元";

  if (eraLabel === "上元") {
    const trigram: BaguaKey = gender === "male" ? "艮" : "坤";
    return {
      trigram,
      eraLabel,
      note: `五數寄中宮（${eraLabel}${gender === "male" ? "男寄艮" : "女寄坤"} → ${trigram}卦）`,
    };
  }
  if (eraLabel === "中元") {
    const isYangMaleOrYinFemale =
      (gender === "male" && isYangYear) || (gender === "female" && !isYangYear);
    const trigram: BaguaKey = isYangMaleOrYinFemale ? "艮" : "坤";
    return {
      trigram,
      eraLabel,
      note: `五數寄中宮（中元${isYangMaleOrYinFemale ? "陽男陰女寄艮" : "陰男陽女寄坤"} → ${trigram}卦）`,
    };
  }
  const trigram: BaguaKey = gender === "male" ? "離" : "兌";
  return {
    trigram,
    eraLabel,
    note: `五數寄中宮（下元${gender === "male" ? "男寄離" : "女寄兌"} → ${trigram}卦）`,
  };
}

function numberToTrigram(
  num: number,
  birthYear: number,
  gender: "male" | "female",
  isYangYear: boolean
): { trigram: BaguaKey; fiveNote: string | null } {
  if (num === 5) {
    const res = resolveFivePalaceTrigram(birthYear, gender, isYangYear);
    return { trigram: res.trigram, fiveNote: res.note };
  }
  return {
    trigram: HELUO_LUOSHU_TRIGRAM[num as 1 | 2 | 3 | 4 | 6 | 7 | 8 | 9] ?? "乾",
    fiveNote: null,
  };
}

/**
 * 六式安元堂爻（依古訣：陰陽一二重而寄，三位雖重沒寄宮，四五無重應有寄，純爻男女不相同）
 */
function resolveYuanTangLine(
  binary: string,
  hourBranch: string,
  gender: "male" | "female",
  isYangYear: boolean
): { line: number; hourPolarity: "陽時" | "陰時"; ruleNote: string } {
  const yangIdx = YANG_HOURS.indexOf(hourBranch as (typeof YANG_HOURS)[number]);
  const isYangHour = yangIdx >= 0;
  const hourPolarity: "陽時" | "陰時" = isYangHour ? "陽時" : "陰時";
  const slotIdx = isYangHour
    ? yangIdx
    : Math.max(0, YIN_HOURS.indexOf(hourBranch as (typeof YIN_HOURS)[number]));

  // binary index 0 = 初爻 (1), index 5 = 上爻 (6)
  const primaryChar = isYangHour ? "1" : "0";
  const primaryLines: number[] = [];
  const secondaryLines: number[] = [];
  for (let i = 0; i < 6; i++) {
    if (binary[i] === primaryChar) primaryLines.push(i + 1);
    else secondaryLines.push(i + 1);
  }

  const count = primaryLines.length;
  const targetName = isYangHour ? "陽爻" : "陰爻";
  const otherName = isYangHour ? "陰爻" : "陽爻";

  // 純卦（6 爻全同或全異）
  if (count === 6 || count === 0) {
    const isForward = (gender === "male" && isYangYear) || (gender === "female" && !isYangYear);
    const line = isForward ? slotIdx + 1 : 6 - slotIdx;
    return {
      line,
      hourPolarity,
      ruleNote: `純卦安元堂（${hourPolarity}${hourBranch}時，${isForward ? "順排" : "逆排"}落第 ${line} 爻）`,
    };
  }

  let seq: number[] = [];
  let ruleNote = "";

  if (count === 1) {
    seq = [primaryLines[0], primaryLines[0], ...secondaryLines.slice(0, 4)];
    ruleNote = `一${targetName}格（重數${targetName}二時，餘四時寄${otherName}）`;
  } else if (count === 2) {
    seq = [primaryLines[0], primaryLines[1], primaryLines[0], primaryLines[1], ...secondaryLines.slice(0, 2)];
    ruleNote = `二${targetName}格（重數二${targetName}四時，餘二時寄${otherName}）`;
  } else if (count === 3) {
    seq = [...primaryLines, ...primaryLines];
    ruleNote = `三${targetName}格（重數三${targetName}滿六時，不寄${otherName}）`;
  } else if (count === 4) {
    seq = [...primaryLines, ...secondaryLines.slice(0, 2)];
    ruleNote = `四${targetName}格（先歷四${targetName}，餘二時寄${otherName}）`;
  } else {
    // count === 5
    seq = [...primaryLines, secondaryLines[0]];
    ruleNote = `五${targetName}格（先歷五${targetName}，末時寄單${otherName}）`;
  }

  return {
    line: seq[slotIdx] ?? 1,
    hourPolarity,
    ruleNote,
  };
}

/** 翻後天卦：元堂爻翻陰陽 + 上下卦互換 */
function deriveHoutianHexagram(
  xiantianBinary: string,
  yuanTangLine: number
): { houtianHexagram: HexagramClassicEntry; houtianYuanTangLine: number } {
  const flipped = xiantianBinary.split("");
  const idx = yuanTangLine - 1;
  flipped[idx] = flipped[idx] === "1" ? "0" : "1";
  // Swap lower (0..2) and upper (3..5) trigrams
  const swappedBinary = flipped.slice(3, 6).join("") + flipped.slice(0, 3).join("");
  const houtianHexagram = getHexagramByBinary(swappedBinary);
  const houtianYuanTangLine = yuanTangLine <= 3 ? yuanTangLine + 3 : yuanTangLine - 3;
  return { houtianHexagram, houtianYuanTangLine };
}

export function calculateHeluoLishu(
  bazi: BaziResult,
  gender: "male" | "female",
  birthYear: number,
  targetYear: number
): HeluoLishuResult {
  const byLabel = (lbl: "年柱" | "月柱" | "日柱" | "時柱", fallbackIdx: number) =>
    bazi.pillars.find((p) => p.label === lbl) ?? bazi.pillars[fallbackIdx];
  const pYear = byLabel("年柱", 0);
  const pMonth = byLabel("月柱", 1);
  const pDay = byLabel("日柱", 2);
  const pHour = byLabel("時柱", 3);
  const pillarDefs: Array<{ label: "年柱" | "月柱" | "日柱" | "時柱"; stem: string; branch: string }> = [
    { label: "年柱", stem: pYear?.gan ?? "甲", branch: pYear?.zhi ?? "子" },
    { label: "月柱", stem: pMonth?.gan ?? "丙", branch: pMonth?.zhi ?? "寅" },
    { label: "日柱", stem: pDay?.gan ?? "戊", branch: pDay?.zhi ?? "辰" },
    { label: "時柱", stem: pHour?.gan ?? "庚", branch: pHour?.zhi ?? "申" },
  ];

  let heavenSum = 0;
  let earthSum = 0;
  const pillars: HeluoPillarContribution[] = pillarDefs.map((p) => {
    const sSpec = HELUO_STEM_NUMBERS[p.stem] ?? HELUO_STEM_NUMBERS["甲"];
    const bSpec = HELUO_BRANCH_NUMBERS[p.branch] ?? HELUO_BRANCH_NUMBERS["子"];
    if (sSpec.polarity === "odd") heavenSum += sSpec.number;
    else earthSum += sSpec.number;
    heavenSum += bSpec.oddNum;
    earthSum += bSpec.evenNum;
    return {
      pillarLabel: p.label,
      stem: p.stem,
      branch: p.branch,
      stemNum: sSpec.number,
      stemPolarity: sSpec.polarity,
      branchOdd: bSpec.oddNum,
      branchEven: bSpec.evenNum,
    };
  });

  const isYangYear = YANG_STEMS.has(pYear?.gan ?? "甲");
  const yearPolarity: "陽年" | "陰年" = isYangYear ? "陽年" : "陰年";
  const genderPolarityLabel: "陽男" | "陰男" | "陽女" | "陰女" =
    gender === "male" ? (isYangYear ? "陽男" : "陰男") : isYangYear ? "陽女" : "陰女";
  const eraLabel: "上元" | "中元" | "下元" =
    birthYear < 1924 ? "上元" : birthYear <= 1983 ? "中元" : "下元";

  const heavenReduced = reduceHeluoSum(heavenSum, 25);
  const earthReduced = reduceHeluoSum(earthSum, 30);

  const hRes = numberToTrigram(heavenReduced, birthYear, gender, isYangYear);
  const eRes = numberToTrigram(earthReduced, birthYear, gender, isYangYear);
  const fivePalaceNote = [hRes.fiveNote, eRes.fiveNote].filter(Boolean).join("；") || null;

  const heavenOnTop =
    genderPolarityLabel === "陽男" || genderPolarityLabel === "陰女";
  const upperTrigram = heavenOnTop ? hRes.trigram : eRes.trigram;
  const lowerTrigram = heavenOnTop ? eRes.trigram : hRes.trigram;
  const placementRule = heavenOnTop
    ? `${genderPolarityLabel}：天數卦（${hRes.trigram}）在上、地數卦（${eRes.trigram}）在下`
    : `${genderPolarityLabel}：地數卦（${eRes.trigram}）在上、天數卦（${hRes.trigram}）在下`;

  const xiantianHexagram = getHexagramByTrigrams(upperTrigram, lowerTrigram);
  const hourBranch = pHour?.zhi ?? "子";
  const yt = resolveYuanTangLine(xiantianHexagram.binary, hourBranch, gender, isYangYear);
  const ytIsYang = xiantianHexagram.binary[yt.line - 1] === "1";
  const yuanTangLabel = formatLineLabel(yt.line, ytIsYang);
  const yuanTangIsProperPosition = ytIsYang ? yt.line % 2 === 1 : yt.line % 2 === 0;

  const { houtianHexagram, houtianYuanTangLine } = deriveHoutianHexagram(
    xiantianHexagram.binary,
    yt.line
  );
  const htYtIsYang = houtianHexagram.binary[houtianYuanTangLine - 1] === "1";
  const houtianYuanTangLabel = formatLineLabel(houtianYuanTangLine, htYtIsYang);

  // Build 12-step Dayun Timeline (6 Xiantian lines starting from YuanTang -> 6 Houtian lines)
  const currentAge = Math.max(1, targetYear - birthYear + 1);
  const dayunTimeline: HeluoDayunStep[] = [];
  let cursorAge = 1;
  let stepCounter = 1;

  const appendHexPhase = (
    phase: "xiantian" | "houtian",
    hex: HexagramClassicEntry,
    startLine: number
  ) => {
    for (let offset = 0; offset < 6; offset++) {
      const linePos = ((startLine - 1 + offset) % 6) + 1;
      const isYang = hex.binary[linePos - 1] === "1";
      const yearsSpan: 9 | 6 = isYang ? 9 : 6;
      const startAge = cursorAge;
      const endAge = cursorAge + yearsSpan - 1;
      const startYear = birthYear + startAge - 1;
      const endYear = birthYear + endAge - 1;
      dayunTimeline.push({
        phase,
        phaseLabel: phase === "xiantian" ? "先天命卦" : "後天命卦",
        stepIndex: stepCounter++,
        hexagramName: hex.name,
        hexagramKingWen: hex.kingWen,
        linePosition: linePos,
        lineLabel: formatLineLabel(linePos, isYang),
        isYang,
        yearsSpan,
        startAge,
        endAge,
        startYear,
        endYear,
        isYuanTang: offset === 0,
        isCurrent: currentAge >= startAge && currentAge <= endAge,
      });
      cursorAge = endAge + 1;
    }
  };

  appendHexPhase("xiantian", xiantianHexagram, yt.line);
  const xiantianSpanYears = cursorAge - 1;
  appendHexPhase("houtian", houtianHexagram, houtianYuanTangLine);
  const houtianSpanYears = cursorAge - 1 - xiantianSpanYears;

  const currentDayun =
    dayunTimeline.find((s) => s.isCurrent) ?? dayunTimeline[dayunTimeline.length - 1];

  const summary = `先天命卦為【${xiantianHexagram.name}】（統管 1–${xiantianSpanYears} 歲），元堂落【${yuanTangLabel}】${
    yuanTangIsProperPosition ? "（陰陽當位，根基穩固）" : "（陰陽交錯，宜靈活應變）"
  }；翻成後天命卦【${houtianHexagram.name}】（統管 ${xiantianSpanYears + 1}–${
    xiantianSpanYears + houtianSpanYears
  } 歲）。${targetYear} 年（虛歲 ${currentAge} 歲）正行【${currentDayun.phaseLabel}・${
    currentDayun.hexagramName
  }・${currentDayun.lineLabel}】大運（${currentDayun.startAge}–${currentDayun.endAge} 歲，管 ${
    currentDayun.yearsSpan
  } 年）。`;

  return {
    eraLabel,
    yearPolarity,
    genderPolarityLabel,
    pillars,
    heavenSum,
    earthSum,
    heavenReduced,
    earthReduced,
    heavenTrigram: hRes.trigram,
    earthTrigram: eRes.trigram,
    fivePalaceNote,
    upperTrigram,
    lowerTrigram,
    placementRule,
    xiantianHexagram,
    hourBranch,
    hourPolarity: yt.hourPolarity,
    yuanTangLine: yt.line,
    yuanTangLabel,
    yuanTangIsProperPosition,
    yuanTangRuleNote: yt.ruleNote,
    houtianHexagram,
    houtianYuanTangLine,
    houtianYuanTangLabel,
    xiantianSpanYears,
    houtianSpanYears,
    currentAge,
    targetYear,
    dayunTimeline,
    currentDayun,
    summary,
  };
}
