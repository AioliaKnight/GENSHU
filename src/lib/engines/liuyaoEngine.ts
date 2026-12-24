import { Solar } from "lunar-typescript";
import { ICHING_64_DB } from "../data/iching64Hexagrams";
import type { ElementName, LiuYaoLine, LiuYaoResult } from "../types";
import { ELEMENT_CONTROLLED_BY, ELEMENT_CONTROLS, ELEMENT_PRODUCED_BY, ELEMENT_PRODUCES, ZHI_ELEMENT } from "./baziEngine";
import { BRANCHES } from "../utils/ganZhiCore";
import { taipeiDateParts, taipeiDateTimeString, taipeiWallTimeToDate } from "../utils/taipeiTime";
import { composeLiuYaoPlainNotes } from "./classicalProseComposer";

// Trigram binary encoding (bottom-to-top, 1=Yang, 0=Yin) — Canonical 京房納甲歌
interface TrigramDef {
  name: string;
  element: ElementName;
  innerStem: string;
  outerStem: string;
  innerBranches: [string, string, string];
  outerBranches: [string, string, string];
}

const TRIGRAMS: Record<string, TrigramDef> = {
  "111": { name: "乾", element: "金", innerStem: "甲", outerStem: "壬", innerBranches: ["子", "寅", "辰"], outerBranches: ["午", "申", "戌"] },
  "110": { name: "兌", element: "金", innerStem: "丁", outerStem: "丁", innerBranches: ["巳", "卯", "丑"], outerBranches: ["亥", "酉", "未"] },
  "101": { name: "離", element: "火", innerStem: "己", outerStem: "己", innerBranches: ["卯", "丑", "亥"], outerBranches: ["酉", "未", "巳"] },
  "100": { name: "震", element: "木", innerStem: "庚", outerStem: "庚", innerBranches: ["子", "寅", "辰"], outerBranches: ["午", "申", "戌"] },
  "011": { name: "巽", element: "木", innerStem: "辛", outerStem: "辛", innerBranches: ["丑", "亥", "酉"], outerBranches: ["未", "巳", "卯"] },
  "010": { name: "坎", element: "水", innerStem: "戊", outerStem: "戊", innerBranches: ["寅", "辰", "午"], outerBranches: ["申", "戌", "子"] },
  "001": { name: "艮", element: "土", innerStem: "丙", outerStem: "丙", innerBranches: ["辰", "午", "申"], outerBranches: ["戌", "子", "寅"] },
  "000": { name: "坤", element: "土", innerStem: "乙", outerStem: "癸", innerBranches: ["未", "巳", "卯"], outerBranches: ["丑", "亥", "酉"] },
};

const BRANCH_ORDER: readonly string[] = BRANCHES;
const CLASH_MAP: Record<string, string> = {
  子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅",
  卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳",
};

// Xiantian Bagua numbers 1..8 -> trigram binary
const NUMBER_TO_TRIGRAM: Record<number, string> = {
  1: "111", // 乾
  2: "110", // 兌
  3: "101", // 離
  4: "100", // 震
  5: "011", // 巽
  6: "010", // 坎
  7: "001", // 艮
  8: "000", // 坤
};

const HEXAGRAM_NAMES: Record<string, string> = {
  // 乾宮
  "111111": "乾為天", "011111": "天風姤", "001111": "天山遁", "000111": "天地否",
  "000011": "風地觀", "000001": "山地剝", "000101": "火地晉", "111101": "火天大有",
  // 兌宮
  "110110": "兌為澤", "010110": "澤水困", "000110": "澤地萃", "001110": "澤山咸",
  "001010": "水山蹇", "001000": "地山謙", "001100": "雷山小過", "110100": "雷澤歸妹",
  // 離宮
  "101101": "離為火", "001101": "火山旅", "011101": "火風鼎", "010101": "火水未濟",
  "010001": "山水蒙", "010011": "風水渙", "010111": "天水訟", "101111": "天火同人",
  // 震宮
  "100100": "震為雷", "000100": "雷地豫", "010100": "雷水解", "011100": "雷風恆",
  "011000": "地風升", "011010": "水風井", "011110": "澤風大過", "100110": "澤雷隨",
  // 巽宮
  "011011": "巽為風", "111011": "風天小畜", "101011": "風火家人", "100011": "風雷益",
  "100111": "天雷無妄", "100101": "火雷噬嗑", "100001": "山雷頤", "011001": "山風蠱",
  // 坎宮
  "010010": "坎為水", "110010": "水澤節", "100010": "水雷屯", "101010": "水火既濟",
  "101110": "澤火革", "101100": "雷火豐", "101000": "地火明夷", "010000": "地水師",
  // 艮宮
  "001001": "艮為山", "101001": "山火賁", "111001": "山天大畜", "110001": "山澤損",
  "110101": "火澤睽", "110111": "天澤履", "110011": "風澤中孚", "001011": "風山漸",
  // 坤宮
  "000000": "坤為地", "100000": "地雷復", "110000": "地澤臨", "111000": "地天泰",
  "111100": "雷天大壯", "111110": "澤天夬", "111010": "水天需", "000010": "水地比",
};

interface JingfangMeta {
  name: string;
  palace: string;
  palaceTriBin: string;
  palaceElement: ElementName;
  generation: string;
  shiPos: number; // 1..6
  yingPos: number; // 1..6
}

function flipBit(s: string, idx: number): string {
  return s.slice(0, idx) + (s[idx] === "1" ? "0" : "1") + s.slice(idx + 1);
}

const JINGFANG_TABLE: Record<string, JingfangMeta> = (() => {
  const table: Record<string, JingfangMeta> = {};
  const gens: { label: string; shi: number }[] = [
    { label: "本宮卦", shi: 6 },
    { label: "一世卦", shi: 1 },
    { label: "二世卦", shi: 2 },
    { label: "三世卦", shi: 3 },
    { label: "四世卦", shi: 4 },
    { label: "五世卦", shi: 5 },
    { label: "游魂卦", shi: 4 },
    { label: "歸魂卦", shi: 3 },
  ];

  for (const [triBin, tri] of Object.entries(TRIGRAMS)) {
    const seq: string[] = [];
    let cur = triBin + triBin;
    seq.push(cur);
    cur = flipBit(cur, 0); seq.push(cur);
    cur = flipBit(cur, 1); seq.push(cur);
    cur = flipBit(cur, 2); seq.push(cur);
    cur = flipBit(cur, 3); seq.push(cur);
    cur = flipBit(cur, 4); seq.push(cur);
    cur = flipBit(cur, 3); seq.push(cur);
    cur = triBin + cur.slice(3); seq.push(cur);

    seq.forEach((bin, i) => {
      const shi = gens[i].shi;
      const ying = ((shi - 1 + 3) % 6) + 1;
      table[bin] = {
        name: HEXAGRAM_NAMES[bin] || `${TRIGRAMS[bin.slice(3)].name}${TRIGRAMS[bin.slice(0, 3)].name}`,
        palace: `${tri.name}宮`,
        palaceTriBin: triBin,
        palaceElement: tri.element,
        generation: gens[i].label,
        shiPos: shi,
        yingPos: ying,
      };
    });
  }
  return table;
})();

function getSixRelative(palaceEl: ElementName, lineEl: ElementName): string {
  if (lineEl === palaceEl) return "兄弟";
  if (ELEMENT_PRODUCED_BY[palaceEl] === lineEl) return "父母";
  if (ELEMENT_PRODUCES[palaceEl] === lineEl) return "子孫";
  if (ELEMENT_CONTROLS[palaceEl] === lineEl) return "妻財";
  return "官鬼";
}

function getSixGods(dayStem: string): string[] {
  const gods = ["青龍", "朱雀", "勾陳", "騰蛇", "白虎", "玄武"];
  const startMap: Record<string, number> = {
    甲: 0, 乙: 0, 丙: 1, 丁: 1, 戊: 2, 己: 3, 庚: 4, 辛: 4, 壬: 5, 癸: 5,
  };
  const start = startMap[dayStem] ?? 0;
  return Array.from({ length: 6 }, (_, i) => gods[(start + i) % 6]);
}

function getMoveEffect(baseEl: ElementName, chgEl: ElementName, baseBranch: string, chgBranch: string): string {
  const jinShen = new Set(["亥->子", "寅->卯", "巳->午", "申->酉", "丑->辰", "辰->未", "未->戌", "戌->丑"]);
  const tuiShen = new Set(["子->亥", "卯->寅", "午->巳", "酉->申", "辰->丑", "未->辰", "戌->未", "丑->戌"]);
  const pair = `${baseBranch}->${chgBranch}`;
  if (baseBranch === chgBranch) return "伏吟（反覆遲滯）";
  if (jinShen.has(pair)) return "化進神（勢頭增強）";
  if (tuiShen.has(pair)) return "化退神（力量收縮）";
  if (ELEMENT_PRODUCED_BY[baseEl] === chgEl) return "回頭生（大吉助益）";
  if (ELEMENT_CONTROLLED_BY[baseEl] === chgEl) return "回頭克（阻力反噬）";
  if (ELEMENT_CONTROLS[baseEl] === chgEl) return "化財洩力";
  return "平化轉折";
}

/**
 * Evaluates authentic《增刪卜易》Month/Day Strength (月建旺衰、月破、日沖暗動/日破).
 */
function evaluateLineStrength(
  branch: string,
  el: ElementName,
  monthBranch: string,
  dayBranch: string,
  isMoving: boolean
): { status: string; delta: number } {
  const monthEl = ZHI_ELEMENT[monthBranch];
  const dayEl = ZHI_ELEMENT[dayBranch];
  const isMonthBroken = CLASH_MAP[monthBranch] === branch;
  const isDayClashed = CLASH_MAP[dayBranch] === branch;

  const isWangXiang = el === monthEl || ELEMENT_PRODUCED_BY[el] === monthEl;
  const isDaySupport = el === dayEl || ELEMENT_PRODUCED_BY[el] === dayEl;

  if (isMonthBroken) {
    return { status: "月破（當月受沖力損）", delta: -2 };
  }
  if (isDayClashed && !isMoving) {
    if (isWangXiang) {
      return { status: "日沖暗動（旺相逢沖、暗中加速）", delta: 1 };
    }
    return { status: "日破（休囚受日沖、力散難成）", delta: -2 };
  }
  if (isWangXiang && isDaySupport) {
    return { status: "月日雙扶（極旺有力）", delta: 2 };
  }
  if (isWangXiang || isDaySupport) {
    return { status: "得月/日生扶（旺相有氣）", delta: 1 };
  }
  if (ELEMENT_CONTROLLED_BY[el] === monthEl && ELEMENT_CONTROLLED_BY[el] === dayEl) {
    return { status: "月日雙克（休囚受制）", delta: -1 };
  }
  return { status: "平相", delta: 0 };
}

export interface LiuYaoInput {
  question: string;
  method: "coins" | "numbers" | "time";
  coinSums?: (6 | 7 | 8 | 9)[];
  numbers?: [number, number, number?];
  castDate?: string;
}

function resolveLiuYaoCastInstant(castDate?: string): Date {
  if (!castDate) return new Date();
  if (/^\d{4}-\d{2}-\d{2}$/.test(castDate)) {
    const [y, m, d] = castDate.split("-").map(Number);
    return taipeiWallTimeToDate(y, m, d, 12, 0);
  }
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(castDate) && !/[zZ]|[+-]\d{2}:\d{2}$/.test(castDate)) {
    const [datePart, timePart] = castDate.replace("T", " ").split(" ");
    const [y, m, d] = datePart.split("-").map(Number);
    const [hh, mm] = timePart.split(":").map(Number);
    return taipeiWallTimeToDate(y, m, d, hh, mm);
  }
  const parsed = new Date(castDate);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function calculateLiuYao(input: LiuYaoInput): LiuYaoResult {
  const now = resolveLiuYaoCastInstant(input.castDate);
  const parts = taipeiDateParts(now);
  const solar = Solar.fromYmdHms(
    parts.year,
    parts.month,
    parts.day,
    parts.hour,
    parts.minute,
    0
  );
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();
  ec.setSect(1);
  const dayGanZhi = ec.getDay();
  const dayStem = ec.getDayGan();
  const dayBranch = ec.getDayZhi();
  const monthBranch = ec.getMonthZhi();
  const xkStr = ec.getDayXunKong();
  const xunKong: [string, string] = [xkStr[0] || "戌", xkStr[1] || "亥"];

  let coinSums: (6 | 7 | 8 | 9)[] = [];

  if (input.method === "coins" && input.coinSums && input.coinSums.length === 6) {
    coinSums = input.coinSums;
  } else if (input.method === "numbers" && input.numbers) {
    const n1 = Math.max(1, Math.abs(Math.floor(input.numbers[0] || 1)));
    const n2 = Math.max(1, Math.abs(Math.floor(input.numbers[1] || 2)));
    const n3 = Math.max(1, Math.abs(Math.floor(input.numbers[2] ?? (n1 + n2))));
    const lowerBin = NUMBER_TO_TRIGRAM[((n1 - 1) % 8) + 1];
    const upperBin = NUMBER_TO_TRIGRAM[((n2 - 1) % 8) + 1];
    const moveIdx = (n3 - 1) % 6;
    const fullBin = lowerBin + upperBin;
    coinSums = Array.from({ length: 6 }, (_, i) => {
      const isYang = fullBin[i] === "1";
      if (i === moveIdx) return isYang ? 9 : 6;
      return isYang ? 7 : 8;
    });
  } else {
    // Authentic Time-based casting (梅花年月日時法: Year Earthly Branch 子=1..亥=12!)
    const yearZhi = ec.getYearZhi();
    const yNum = Math.max(1, BRANCH_ORDER.indexOf(yearZhi) + 1);
    const mNum = Math.abs(lunar.getMonth());
    const dNum = lunar.getDay();
    const hNum = Math.floor(((parts.hour + 1) % 24) / 2) + 1;
    const upperBin = NUMBER_TO_TRIGRAM[((yNum + mNum + dNum - 1) % 8) + 1];
    const lowerBin = NUMBER_TO_TRIGRAM[((yNum + mNum + dNum + hNum - 1) % 8) + 1];
    const moveIdx = (yNum + mNum + dNum + hNum - 1) % 6;
    const fullBin = lowerBin + upperBin;
    coinSums = Array.from({ length: 6 }, (_, i) => {
      const isYang = fullBin[i] === "1";
      if (i === moveIdx) return isYang ? 9 : 6;
      return isYang ? 7 : 8;
    });
  }

  const baseBin = coinSums.map((s) => (s === 7 || s === 9 ? "1" : "0")).join("");
  const chgBin = coinSums.map((s) => (s === 7 || s === 6 ? "1" : "0")).join("");

  const baseMeta = JINGFANG_TABLE[baseBin];
  const chgMeta = JINGFANG_TABLE[chgBin];

  const baseLower = TRIGRAMS[baseBin.slice(0, 3)];
  const baseUpper = TRIGRAMS[baseBin.slice(3)];
  const chgLower = TRIGRAMS[chgBin.slice(0, 3)];
  const chgUpper = TRIGRAMS[chgBin.slice(3)];

  const sixGods = getSixGods(dayStem);
  const posNames = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

  const lines: LiuYaoLine[] = coinSums.map((sum, idx) => {
    const isInner = idx < 3;
    const tri = isInner ? baseLower : baseUpper;
    const cTri = isInner ? chgLower : chgUpper;
    const localIdx = idx % 3;

    const branch = isInner ? tri.innerBranches[localIdx] : tri.outerBranches[localIdx];
    const stem = isInner ? tri.innerStem : tri.outerStem;
    const el = ZHI_ELEMENT[branch];

    const cBranch = isInner ? cTri.innerBranches[localIdx] : cTri.outerBranches[localIdx];
    const cEl = ZHI_ELEMENT[cBranch];

    const isMoving = sum === 6 || sum === 9;
    const pos = idx + 1;
    const strength = evaluateLineStrength(branch, el, monthBranch, dayBranch, isMoving);

    return {
      position: pos,
      positionName: posNames[idx],
      coinSum: sum,
      yinYang: sum === 7 || sum === 9 ? "陽" : "陰",
      isMoving,
      changedYinYang: sum === 7 || sum === 6 ? "陽" : "陰",
      sixGod: sixGods[idx],
      sixRelative: getSixRelative(baseMeta.palaceElement, el),
      branch,
      stem,
      element: el,
      changedBranch: cBranch,
      changedRelative: getSixRelative(baseMeta.palaceElement, cEl),
      changedElement: cEl,
      isShi: pos === baseMeta.shiPos,
      isYing: pos === baseMeta.yingPos,
      isKongWang: xunKong.includes(branch),
      moveEffect: isMoving
        ? getMoveEffect(el, cEl, branch, cBranch)
        : strength.status !== "平相"
        ? `靜爻・${strength.status.split("（")[0]}`
        : "靜爻",
    };
  });

  // Authentic 伏神 (Hidden Spirit) lookup from 本宮首卦 if any Six Relative is missing
  const presentRelatives = new Set(lines.map((l) => l.sixRelative));
  const allRelatives = ["父母", "兄弟", "子孫", "妻財", "官鬼"];
  const missingRelatives = allRelatives.filter((r) => !presentRelatives.has(r));
  const palaceTri = TRIGRAMS[baseMeta.palaceTriBin];
  const fuShenNotes: string[] = [];
  if (missingRelatives.length > 0 && palaceTri) {
    const pureBranches = [...palaceTri.innerBranches, ...palaceTri.outerBranches];
    for (const mr of missingRelatives) {
      const fuIdx = pureBranches.findIndex((b) => getSixRelative(baseMeta.palaceElement, ZHI_ELEMENT[b]) === mr);
      if (fuIdx >= 0) {
        const fuBranch = pureBranches[fuIdx];
        const feiLine = lines[fuIdx];
        fuShenNotes.push(
          `卦缺【${mr}】，伏神【${mr}${fuBranch}${ZHI_ELEMENT[fuBranch]}】伏於${feiLine.positionName}飛神【${feiLine.sixRelative}${feiLine.branch}】之下`
        );
      }
    }
  }

  const movingLines = lines.filter((l) => l.isMoving);
  const shiLine = lines.find((l) => l.isShi)!;
  const yingLine = lines.find((l) => l.isYing)!;
  const shiStrength = evaluateLineStrength(shiLine.branch, shiLine.element, monthBranch, dayBranch, shiLine.isMoving);

  const baseClassic = ICHING_64_DB[baseMeta.name];
  const chgClassic = ICHING_64_DB[chgMeta.name];

  const traceBasis: string[] = [
    `本卦【${baseMeta.name}】（${baseMeta.palace}·${baseMeta.palaceElement}·${baseMeta.generation}），變卦【${chgMeta.name}】｜${monthBranch}月 ${dayGanZhi}日（旬空：${xunKong.join("")}）`,
    ...(baseClassic
      ? [`《周易·第${baseClassic.kingWen}卦 ${baseClassic.name}》卦辭：「${baseClassic.guaCi}」｜象曰：「${baseClassic.xiangZhuan}」`]
      : []),
    `世爻在${shiLine.positionName}（${shiLine.sixRelative}${shiLine.branch}${shiLine.element}·${shiLine.sixGod}）：${shiStrength.status}${shiLine.isKongWang ? "；且逢旬空" : ""}`,
    `應爻在${yingLine.positionName}（${yingLine.sixRelative}${yingLine.branch}${yingLine.element}）`,
  ];

  let score = shiStrength.delta;
  if (ELEMENT_PRODUCED_BY[shiLine.element] === yingLine.element) {
    score += 2;
    traceBasis.push("應爻生世爻：外部條件或對手盤傾向配合助力");
  } else if (ELEMENT_CONTROLLED_BY[shiLine.element] === yingLine.element) {
    score -= 2;
    traceBasis.push("應爻克世爻：外部阻力偏強，切忌盲目硬衝");
  }
  if (shiLine.isKongWang) {
    score -= 1;
    traceBasis.push(`世爻逢旬空（${xunKong.join("")}空）：${shiStrength.delta > 0 ? "旺空為假空，出空填實即驗" : "衰空偏虛，宜等條件落地再動"}`);
  }
  for (const ml of movingLines) {
    traceBasis.push(`${ml.positionName}動（${ml.sixRelative}${ml.branch}→${ml.changedBranch}）：${ml.moveEffect}`);
    if (ml.moveEffect.includes("回頭生") || ml.moveEffect.includes("化進神")) score += 2;
    if (ml.moveEffect.includes("回頭克") || ml.moveEffect.includes("化退神")) score -= 2;
  }
  for (const fn of fuShenNotes) traceBasis.push(fn);

  let tendency: LiuYaoResult["verdict"]["tendency"] = "中平偏謹慎";
  if (score >= 2) tendency = "偏吉";
  else if (score <= -2) tendency = "阻礙較多";
  else if (movingLines.length >= 2) tendency = "動中求變";

  const classicTail = baseClassic
    ? `【《周易》卦意：${baseClassic.plainMeaning}${chgClassic && chgMeta.name !== baseMeta.name ? ` → 終局趨向「${chgClassic.name}」：${chgClassic.plainMeaning}` : ""}】`
    : "";

  const yingShengShi = ELEMENT_PRODUCED_BY[shiLine.element] === yingLine.element;
  const yingKeShi = ELEMENT_CONTROLLED_BY[shiLine.element] === yingLine.element;
  const movingHelp = movingLines.some((ml) => ml.moveEffect.includes("回頭生") || ml.moveEffect.includes("化進神"));
  const movingHinder = movingLines.some((ml) => ml.moveEffect.includes("回頭克") || ml.moveEffect.includes("化退神"));
  const shiStatusShort = shiStrength.status.split("（")[0];
  const favorableCauses: string[] = [];
  if (shiStrength.delta > 0) favorableCauses.push(`世爻${shiStatusShort}`);
  if (yingShengShi) favorableCauses.push("應爻生世");
  if (movingLines.length > 0 && movingHelp) favorableCauses.push("動爻助益");
  else if (movingLines.length > 0) favorableCauses.push(`見${movingLines.length}處動爻`);
  if (favorableCauses.length === 0) favorableCauses.push("月日氣勢尚可");

  const hinderCauses: string[] = [`世爻${shiStatusShort}`];
  if (yingKeShi) hinderCauses.push("應爻克世");
  if (movingHinder) hinderCauses.push("動爻化克或化退");
  if (shiLine.isKongWang) hinderCauses.push("世爻旬空");
  if (movingLines.length === 0 && !yingKeShi && !shiLine.isKongWang) hinderCauses.push("靜卦氣勢未展");

  const summary =
    (tendency === "偏吉"
      ? shiLine.isKongWang
        ? `卦象【${baseMeta.name}】之【${chgMeta.name}】雖見${favorableCauses.join("、")}，但世爻逢旬空，所問之事宜先觀望驗證，待出空填實再推進。`
        : `卦象【${baseMeta.name}】之【${chgMeta.name}】得${favorableCauses.join("、")}，所問之事具備推進條件。`
      : tendency === "阻礙較多"
      ? `卦象【${baseMeta.name}】阻力訊號明顯（${hinderCauses.join("、")}），建議先守住底線、延後高風險拍板。`
      : tendency === "動中求變"
      ? `多爻齊動（共 ${movingLines.length} 動爻），局勢正處快速變化期，需盯緊變卦【${chgMeta.name}】的轉折節點。`
      : shiLine.isKongWang
      ? `卦象【${baseMeta.name}】整體中平且世爻逢旬空，宜補齊籌碼與資訊、待條件落地後再行決斷。`
      : `卦象【${baseMeta.name}】整體中平，尚欠臨門一腳，宜補齊籌碼與資訊後再行決斷。`) +
    (classicTail ? ` ${classicTail}` : "");

  const actionAdvice =
    (shiLine.isKongWang
      ? `世爻逢【${xunKong.join("")}】空，短期先觀望驗證，待出空填實（逢${xunKong.join("／")}日或沖空之日）再出手更穩妥。`
      : movingLines.length === 0
      ? "六爻皆靜，現狀短期難以劇烈翻轉，依月日旺衰節奏穩健推進即可。"
      : `重點盯緊【${movingLines.map((m) => `${m.positionName}${m.sixRelative}`).join("、")}】的變化方向，順勢而為。`) +
    (baseClassic ? ` 易經策論：${baseClassic.decisionAdvice}` : "");

  const SANHE_GROUPS: Array<{ branches: [string, string, string]; element: ElementName; label: string }> = [
    { branches: ["申", "子", "辰"], element: "水", label: "申子辰三合水局" },
    { branches: ["亥", "卯", "未"], element: "木", label: "亥卯未三合木局" },
    { branches: ["寅", "午", "戌"], element: "火", label: "寅午戌三合火局" },
    { branches: ["巳", "酉", "丑"], element: "金", label: "巳酉丑三合金局" },
  ];
  const movingBranches = movingLines.map((l) => l.branch);
  const sanHeJu: NonNullable<LiuYaoResult["sanHeJu"]> = [];
  for (const group of SANHE_GROUPS) {
    const movingHits = group.branches.filter((b) => movingBranches.includes(b));
    const dayMonthHits = group.branches.filter((b) => b === dayBranch || b === monthBranch);
    if (movingHits.length >= 2 && new Set([...movingHits, ...dayMonthHits]).size >= 3) {
      sanHeJu.push({ kind: "動爻三合", branches: group.branches, element: group.element, label: group.label });
    } else if (dayMonthHits.length >= 1 && movingHits.length >= 1 && new Set([...movingHits, dayBranch, monthBranch]).size >= 3 && group.branches.every((b) => movingHits.includes(b) || b === dayBranch || b === monthBranch)) {
      sanHeJu.push({ kind: "日月三合", branches: group.branches, element: group.element, label: group.label });
    }
  }

  const yongShen = shiLine.sixRelative;
  const yuanShen = ["父母", "兄弟", "子孫", "妻財", "官鬼"].find((rel) => {
    const sample = lines.find((l) => l.sixRelative === rel);
    return sample ? ELEMENT_PRODUCED_BY[shiLine.element] === sample.element || ELEMENT_PRODUCES[sample.element] === shiLine.element : false;
  }) || "父母";
  const jiShen = lines.find((l) => ELEMENT_CONTROLS[l.element] === shiLine.element)?.sixRelative || "官鬼";
  const chouShen = lines.find((l) => ELEMENT_PRODUCES[l.element] === (lines.find((x) => x.sixRelative === jiShen)?.element || "金"))?.sixRelative || "妻財";
  const fourSpirits = {
    yongShen,
    yuanShen,
    jiShen,
    chouShen,
    chain: [
      `用神取世爻六親【${yongShen}】`,
      `原神【${yuanShen}】生用`,
      `忌神【${jiShen}】克用`,
      `仇神【${chouShen}】生忌`,
    ],
  };

  const fuShenEmergence: NonNullable<LiuYaoResult["fuShenEmergence"]> = [];
  if (missingRelatives.length > 0 && palaceTri) {
    const pureBranches = [...palaceTri.innerBranches, ...palaceTri.outerBranches];
    for (const mr of missingRelatives) {
      const fuIdx = pureBranches.findIndex((b) => getSixRelative(baseMeta.palaceElement, ZHI_ELEMENT[b]) === mr);
      if (fuIdx < 0) continue;
      const fuBranch = pureBranches[fuIdx];
      const feiLine = lines[fuIdx];
      const fuEl = ZHI_ELEMENT[fuBranch];
      const feiEl = feiLine.element;
      let flyingRelation: NonNullable<LiuYaoResult["fuShenEmergence"]>[number]["flyingRelation"] = "比和";
      if (ELEMENT_PRODUCES[feiEl] === fuEl) flyingRelation = "飛生伏";
      else if (ELEMENT_CONTROLS[feiEl] === fuEl) flyingRelation = "飛克伏";
      else if (ELEMENT_PRODUCES[fuEl] === feiEl) flyingRelation = "伏生飛";
      else if (ELEMENT_CONTROLS[fuEl] === feiEl) flyingRelation = "伏克飛";
      const monthHelps = ELEMENT_PRODUCES[ZHI_ELEMENT[monthBranch]] === fuEl || ZHI_ELEMENT[monthBranch] === fuEl;
      const dayHelps = ELEMENT_PRODUCES[ZHI_ELEMENT[dayBranch]] === fuEl || ZHI_ELEMENT[dayBranch] === fuEl;
      const canEmerge =
        flyingRelation === "飛生伏" ||
        flyingRelation === "伏克飛" ||
        feiLine.isMoving ||
        monthHelps ||
        dayHelps;
      fuShenEmergence.push({
        relative: mr,
        hiddenBranch: fuBranch,
        flyingBranch: feiLine.branch,
        flyingRelation,
        canEmerge,
        condition: canEmerge
          ? `伏神【${mr}${fuBranch}】得${flyingRelation}${feiLine.isMoving ? "、飛神發動" : ""}${monthHelps || dayHelps ? "、日月生扶" : ""}，具備出伏條件。`
          : `伏神【${mr}${fuBranch}】受飛神【${feiLine.branch}】壓制，須待沖飛、飛空或日月生扶方能出伏。`,
      });
    }
  }

  for (const ju of sanHeJu) traceBasis.push(`《增刪卜易》${ju.kind}：${ju.label}`);
  for (const line of fourSpirits.chain) traceBasis.push(`四神生克：${line}`);
  for (const fu of fuShenEmergence) traceBasis.push(fu.condition);

  return {
    question: input.question || "問近期局勢與決策走向",
    method: input.method,
    castTime: taipeiDateTimeString(now),
    dayGanZhi,
    monthBranch,
    xunKong,
    baseHexagram: {
      name: baseMeta.name,
      palace: baseMeta.palace,
      palaceElement: baseMeta.palaceElement,
      generation: baseMeta.generation,
      upperTrigram: baseUpper.name,
      lowerTrigram: baseLower.name,
      binary: baseBin,
    },
    changedHexagram: {
      name: chgMeta.name,
      palace: chgMeta.palace,
      palaceElement: chgMeta.palaceElement,
      upperTrigram: chgUpper.name,
      lowerTrigram: chgLower.name,
      binary: chgBin,
    },
    lines,
    movingPositions: movingLines.map((l) => l.position),
    verdict: { tendency, summary, actionAdvice, traceBasis },
    sanHeJu: sanHeJu.length ? sanHeJu : undefined,
    fourSpirits,
    fuShenEmergence: fuShenEmergence.length ? fuShenEmergence : undefined,
    plainStructureNotes: composeLiuYaoPlainNotes({
      sanHeJu,
      fourSpirits,
      fuShenEmergence,
      fingerprint: `${baseMeta.name}|${chgMeta.name}|${dayGanZhi}|${monthBranch}|${input.question || ""}`,
    }),
  };
}


// =============================================================================
// Classical《增刪卜易》YingQi Calendar Predictor (六爻應期公曆推演引擎)
// =============================================================================

export interface LiuYaoYingQiWindow {
  dateStr: string;
  weekday: string;
  dayGanZhi: string;
  triggerType: "出空填實" | "沖空起用" | "動爻逢值" | "動爻逢合" | "變爻落地";
  reason: string;
  priority: "高" | "中";
}

export interface LiuYaoYingQiResult {
  summary: string;
  windows: LiuYaoYingQiWindow[];
}

const SIX_HARMONY: Record<string, string> = {
  子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯",
  辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午",
};

const WEEKDAY_ZH = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"] as const;

/**
 * Computes concrete Gregorian trigger dates within the next 30 days
 * following《增刪卜易》YingQi rules: 空亡出空/沖空、動爻逢值/逢合、變爻落地.
 */
export function calculateLiuYaoYingQi(
  result: LiuYaoResult,
  baseDate?: Date
): LiuYaoYingQiResult {
  const nowRef = new Date();
  const nowParts = taipeiDateParts(nowRef);
  let anchor = baseDate
    ? new Date(baseDate.getTime())
    : taipeiWallTimeToDate(nowParts.year, nowParts.month, nowParts.day, 12, 0);
  if (!baseDate && result.castTime) {
    const m = result.castTime.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) anchor = taipeiWallTimeToDate(Number(m[1]), Number(m[2]), Number(m[3]), 12, 0);
  }

  const shiLine = result.lines.find((l) => l.isShi) || result.lines[0];
  const movingLines = result.lines.filter((l) => l.isMoving);
  const kongLines = result.lines.filter((l) => l.isKongWang && (l.isShi || l.isMoving));

  const windows: LiuYaoYingQiWindow[] = [];
  const seenDates = new Set<string>();

  for (let offset = 1; offset <= 30 && windows.length < 6; offset++) {
    const anchorParts = taipeiDateParts(anchor);
    const d = taipeiWallTimeToDate(anchorParts.year, anchorParts.month, anchorParts.day + offset, 12, 0);
    const dParts = taipeiDateParts(d);
    const solar = Solar.fromYmd(dParts.year, dParts.month, dParts.day);
    const dayGZ = solar.getLunar().getDayInGanZhi();
    const dayBranch = dayGZ.slice(1);
    const dateStr = `${dParts.year}-${String(dParts.month).padStart(2, "0")}-${String(dParts.day).padStart(2, "0")}`;
    const weekday = WEEKDAY_ZH[dParts.weekday];

    if (seenDates.has(dateStr)) continue;

    // 1. KongWang fill or clash
    const kongHit = kongLines.find((l) => l.branch === dayBranch || CLASH_MAP[l.branch] === dayBranch);
    if (kongHit) {
      const isFill = kongHit.branch === dayBranch;
      seenDates.add(dateStr);
      windows.push({
        dateStr,
        weekday,
        dayGanZhi: dayGZ,
        triggerType: isFill ? "出空填實" : "沖空起用",
        reason: `${kongHit.positionName}（${kongHit.sixRelative}・${kongHit.branch}）原逢旬空，此日逢「${dayBranch}」${isFill ? "填實出空" : "沖空而起"}，延宕訊號開始落地。`,
        priority: "高",
      });
      continue;
    }

    // 2. Moving line value / harmony / changed branch
    const movVal = movingLines.find((l) => l.branch === dayBranch);
    if (movVal) {
      seenDates.add(dateStr);
      windows.push({
        dateStr,
        weekday,
        dayGanZhi: dayGZ,
        triggerType: "動爻逢值",
        reason: `動爻【${movVal.positionName}${movVal.sixRelative}（${movVal.branch}）】當日臨值發力，事件推進與回覆速度明顯加快。`,
        priority: "高",
      });
      continue;
    }

    const movChg = movingLines.find((l) => l.changedBranch === dayBranch);
    if (movChg) {
      seenDates.add(dateStr);
      windows.push({
        dateStr,
        weekday,
        dayGanZhi: dayGZ,
        triggerType: "變爻落地",
        reason: `動爻化出變爻「${movChg.changedBranch}」於此日應驗，適合觀察階段結果與談判收斂。`,
        priority: "中",
      });
      continue;
    }

    const movHarm = movingLines.find((l) => SIX_HARMONY[l.branch] === dayBranch);
    if (movHarm) {
      seenDates.add(dateStr);
      windows.push({
        dateStr,
        weekday,
        dayGanZhi: dayGZ,
        triggerType: "動爻逢合",
        reason: `日支「${dayBranch}」與動爻「${movHarm.branch}」六合，利於協調共識、達成階段協議。`,
        priority: "中",
      });
      continue;
    }

    // 3. Static hexagram fallback: Shi line value or harmony
    if (movingLines.length === 0 && (shiLine.branch === dayBranch || SIX_HARMONY[shiLine.branch] === dayBranch)) {
      seenDates.add(dateStr);
      windows.push({
        dateStr,
        weekday,
        dayGanZhi: dayGZ,
        triggerType: shiLine.branch === dayBranch ? "動爻逢值" : "動爻逢合",
        reason: `靜卦以世爻「${shiLine.branch}」為主軸，此日逢「${dayBranch}」引動，較易出現明確進度。`,
        priority: "中",
      });
    }
  }

  const summary =
    windows.length > 0
      ? `依《增刪卜易》應期法則掃描未來 30 日，共鎖定 ${windows.length} 個關鍵觸發日，首波重點關注 ${windows[0].dateStr}（${windows[0].dayGanZhi}日・${windows[0].triggerType}）。`
      : "本卦氣勢平緩，未來 30 日以漸進累積為主，可依世爻五行生旺日穩步推進。";

  return { summary, windows };
}
