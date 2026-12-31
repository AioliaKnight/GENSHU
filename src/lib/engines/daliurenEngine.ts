/**
 * GENSHU · 玄樞 — 正宗大六壬起課引擎（《六壬大全》四課＋九宗門三傳）
 *
 * 確定性天文月將（中氣換將）＋十干寄宮＋天地盤＋晝夜貴人。
 * 詞庫與十二天將／九宗門條目仍由 `daliurenCanonDB.ts` 提供；本檔只負責排盤。
 */

import * as Astronomy from "astronomy-engine";
import { Solar } from "lunar-typescript";
import {
  DALIUREN_12_GENERALS_DB,
  DALIUREN_9_METHODS_DB,
  type DaLiuRenGeneral,
  type DaLiuRenMethodCanon,
  type DaLiuRenOracleResult,
  type DaLiuRenTransmission,
} from "../data/daliurenCanonDB";
import type { ElementName } from "../types";
import { BRANCHES, GAN_ELEMENT, STEMS, ZHI_ELEMENT } from "../utils/ganZhiCore";
import { taipeiDateParts, taipeiDateTimeString } from "../utils/taipeiTime";
import { composeDaLiuRenProse, matchBifaFuHundredPassages } from "./classicalProseComposer";

const STEM_JI_GONG: Record<string, string> = {
  甲: "寅",
  乙: "辰",
  丙: "巳",
  丁: "未",
  戊: "巳",
  己: "未",
  庚: "申",
  辛: "戌",
  壬: "亥",
  癸: "丑",
};

const STEM_YANG = new Set(["甲", "丙", "戊", "庚", "壬"]);
const BRANCH_YANG = new Set(["子", "寅", "辰", "午", "申", "戌"]);

const ELEMENT_CONTROLS: Record<ElementName, ElementName> = {
  木: "土",
  火: "金",
  土: "水",
  金: "木",
  水: "火",
};

/** 中氣黃經起點 → 月將。雨水 330° 登明亥 … 大寒 300° 神后子。 */
const MONTH_GENERALS = [
  { branch: "亥", name: "登明將（亥）", startLon: 330 },
  { branch: "戌", name: "河魁將（戌）", startLon: 0 },
  { branch: "酉", name: "從魁將（酉）", startLon: 30 },
  { branch: "申", name: "傳送將（申）", startLon: 60 },
  { branch: "未", name: "小吉將（未）", startLon: 90 },
  { branch: "午", name: "勝光將（午）", startLon: 120 },
  { branch: "巳", name: "太乙將（巳）", startLon: 150 },
  { branch: "辰", name: "天罡將（辰）", startLon: 180 },
  { branch: "卯", name: "太沖將（卯）", startLon: 210 },
  { branch: "寅", name: "功曹將（寅）", startLon: 240 },
  { branch: "丑", name: "大吉將（丑）", startLon: 270 },
  { branch: "子", name: "神后將（子）", startLon: 300 },
] as const;

/** 晝貴／夜貴：甲戊庚牛羊、乙己鼠猴鄉、丙丁豬雞位、壬癸兔蛇藏、六辛逢馬虎。 */
const GUIREN_DAY_NIGHT: Record<string, { day: string; night: string }> = {
  甲: { day: "丑", night: "未" },
  戊: { day: "丑", night: "未" },
  庚: { day: "丑", night: "未" },
  乙: { day: "子", night: "申" },
  己: { day: "子", night: "申" },
  丙: { day: "亥", night: "酉" },
  丁: { day: "亥", night: "酉" },
  壬: { day: "卯", night: "巳" },
  癸: { day: "卯", night: "巳" },
  辛: { day: "午", night: "寅" },
};

const STEM_COMBINE: Record<string, string> = {
  甲: "己",
  己: "甲",
  乙: "庚",
  庚: "乙",
  丙: "辛",
  辛: "丙",
  丁: "壬",
  壬: "丁",
  戊: "癸",
  癸: "戊",
};

const BRANCH_PUNISH: Record<string, string> = {
  寅: "巳",
  巳: "申",
  申: "寅",
  丑: "戌",
  戌: "未",
  未: "丑",
  子: "卯",
  卯: "子",
  辰: "辰",
  午: "午",
  酉: "酉",
  亥: "亥",
};

const BRANCH_CLASH: Record<string, string> = {
  子: "午",
  午: "子",
  丑: "未",
  未: "丑",
  寅: "申",
  申: "寅",
  卯: "酉",
  酉: "卯",
  辰: "戌",
  戌: "辰",
  巳: "亥",
  亥: "巳",
};

const YIMA: Record<string, string> = {
  申: "寅",
  子: "寅",
  辰: "寅",
  寅: "申",
  午: "申",
  戌: "申",
  巳: "亥",
  酉: "亥",
  丑: "亥",
  亥: "巳",
  卯: "巳",
  未: "巳",
};

const SANHE_NEXT: Record<string, string> = {
  申: "子",
  子: "辰",
  辰: "申",
  亥: "卯",
  卯: "未",
  未: "亥",
  寅: "午",
  午: "戌",
  戌: "寅",
  巳: "酉",
  酉: "丑",
  丑: "巳",
};

export interface DaLiuRenFourClass {
  index: 1 | 2 | 3 | 4;
  label: "一課日陽" | "二課日陰" | "三課辰陽" | "四課辰陰";
  lower: string;
  upper: string;
  relation: "下賊上" | "上克下" | "比和" | "下生上" | "上生下";
}

export interface DaLiuRenClassicalOracleResult extends DaLiuRenOracleResult {
  fourClasses?: DaLiuRenFourClass[];
  solarLongitudeDeg?: number;
  monthlyGeneralBranch?: string;
  guirenBranch?: string;
  guirenDirection?: "順布" | "逆布";
  zongmenRuleId?: string;
  dayStem?: string;
  dayBranch?: string;
  dayNight?: "晝占" | "夜占";
  heavenPlate?: Record<string, string>;
}

function branchIndex(branch: string): number {
  return Math.max(0, BRANCHES.indexOf(branch as (typeof BRANCHES)[number]));
}

function controls(a: ElementName, b: ElementName): boolean {
  return ELEMENT_CONTROLS[a] === b;
}

function branchEl(branch: string): ElementName {
  return ZHI_ELEMENT[branch] || "土";
}

function stemEl(stem: string): ElementName {
  return GAN_ELEMENT[stem] || "土";
}

function lowerElement(lower: string): ElementName {
  return STEMS.includes(lower as (typeof STEMS)[number]) ? stemEl(lower) : branchEl(lower);
}

function classifyRelation(lower: string, upper: string): DaLiuRenFourClass["relation"] {
  const lo = lowerElement(lower);
  const up = branchEl(upper);
  if (controls(lo, up)) return "下賊上";
  if (controls(up, lo)) return "上克下";
  if (lo === up) return "比和";
  const produces: Record<ElementName, ElementName> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
  if (produces[lo] === up) return "下生上";
  return "上生下";
}

export function computeSolarLongitudeDeg(date: Date): number {
  const lon = Astronomy.SunPosition(date).elon;
  return ((lon % 360) + 360) % 360;
}

export function resolveMonthlyGeneral(solarLongitudeDeg: number): (typeof MONTH_GENERALS)[number] {
  const lon = ((solarLongitudeDeg % 360) + 360) % 360;
  const shifted = (lon + 30) % 360;
  const idx = Math.floor(shifted / 30) % 12;
  return MONTH_GENERALS[idx] || MONTH_GENERALS[0];
}

function hourBranchFromHour(hour: number): string {
  if (hour === 23 || hour === 0) return "子";
  return BRANCHES[Math.floor((hour + 1) / 2) % 12];
}

function buildHeavenPlate(monthGeneral: string, hourBranch: string): Record<string, string> {
  const mgIdx = branchIndex(monthGeneral);
  const hourIdx = branchIndex(hourBranch);
  const plate: Record<string, string> = {};
  for (let i = 0; i < 12; i++) {
    const earth = BRANCHES[i];
    plate[earth] = BRANCHES[(mgIdx + (i - hourIdx) + 12) % 12];
  }
  return plate;
}

function earthUnderHeaven(plate: Record<string, string>, heavenBranch: string): string {
  for (const earth of BRANCHES) {
    if (plate[earth] === heavenBranch) return earth;
  }
  return heavenBranch;
}

function methodById(id: string): DaLiuRenMethodCanon {
  return DALIUREN_9_METHODS_DB.find((m) => m.id === id) || DALIUREN_9_METHODS_DB[0];
}

function uniqueClassKeys(classes: DaLiuRenFourClass[]): number {
  return new Set(classes.map((c) => `${c.lower}|${c.upper}`)).size;
}

/** 地盤地支所寄天干（《六壬大全》涉害深淺法：子卯午酉無寄干，巳寄丙戊、未寄丁己）。 */
const EARTH_HIDDEN_STEMS: Record<string, readonly string[]> = {
  子: [],
  丑: ["癸"],
  寅: ["甲"],
  卯: [],
  辰: ["乙"],
  巳: ["丙", "戊"],
  午: [],
  未: ["丁", "己"],
  申: ["庚"],
  酉: [],
  戌: ["辛"],
  亥: ["壬"],
};

function sheHaiDepth(
  upper: string,
  plate: Record<string, string>,
  mode: "下賊上" | "上克下",
): number {
  const start = earthUnderHeaven(plate, upper);
  const home = upper;
  const upperEl = branchEl(upper);
  let depth = 0;
  let cursor = start;
  for (let step = 0; step < 12; step++) {
    const cursorEl = branchEl(cursor);
    const hidden = EARTH_HIDDEN_STEMS[cursor] || [];
    if (mode === "下賊上") {
      if (controls(cursorEl, upperEl)) depth += 1;
      for (const s of hidden) {
        if (controls(stemEl(s), upperEl)) depth += 1;
      }
    } else {
      if (controls(upperEl, cursorEl)) depth += 1;
      for (const s of hidden) {
        if (controls(upperEl, stemEl(s))) depth += 1;
      }
    }
    if (cursor === home && step > 0) break;
    cursor = BRANCHES[(branchIndex(cursor) + 1) % 12];
    if (cursor === start) break;
  }
  return depth;
}

function mengZhongJiRank(branch: string): number {
  if ("寅申巳亥".includes(branch)) return 3;
  if ("子午卯酉".includes(branch)) return 2;
  return 1;
}

function pickSheHai(
  candidates: DaLiuRenFourClass[],
  plate: Record<string, string>,
  dayStem: string,
  classes: DaLiuRenFourClass[],
  mode: "下賊上" | "上克下",
): DaLiuRenFourClass {
  const scored = candidates.map((c) => ({
    c,
    depth: sheHaiDepth(c.upper, plate, mode),
    meng: mengZhongJiRank(earthUnderHeaven(plate, c.upper)),
  }));
  scored.sort((a, b) => b.depth - a.depth || b.meng - a.meng);
  const best = scored[0];
  const tied = scored.filter((s) => s.depth === best.depth && s.meng === best.meng);
  if (tied.length === 1) return tied[0].c;
  const yangDay = STEM_YANG.has(dayStem);
  return yangDay ? classes[0] : classes[2];
}

function chainTransmissions(
  first: string,
  plate: Record<string, string>,
): [string, string, string] {
  const second = plate[first] || first;
  const third = plate[second] || second;
  return [first, second, third];
}

function fuYinTransmissions(dayStem: string, classes: DaLiuRenFourClass[]): [string, string, string] {
  const first = STEM_YANG.has(dayStem) ? classes[0].upper : classes[2].upper;
  let second = BRANCH_PUNISH[first] || first;
  if (second === first) second = BRANCH_CLASH[first] || first;
  let third = BRANCH_PUNISH[second] || second;
  if (third === second) third = BRANCH_CLASH[second] || second;
  return [first, second, third];
}

interface ZongmenPick {
  method: DaLiuRenMethodCanon;
  ruleId: string;
  first: string;
  transmissions: [string, string, string];
}

function resolveNineZongmen(
  classes: DaLiuRenFourClass[],
  plate: Record<string, string>,
  dayStem: string,
  dayBranch: string,
  monthGeneral: string,
  hourBranch: string,
): ZongmenPick {
  const zei = classes.filter((c) => c.relation === "下賊上");
  const ke = classes.filter((c) => c.relation === "上克下");
  const attackers = zei.length > 0 ? zei : ke;
  const isFuYin = monthGeneral === hourBranch;
  const isFanYin = BRANCH_CLASH[monthGeneral] === hourBranch;
  const incomplete = uniqueClassKeys(classes) < 4;
  const baZhuan = STEM_JI_GONG[dayStem] === dayBranch;

  const finish = (
    methodId: string,
    ruleId: string,
    first: string,
    transmissions?: [string, string, string],
  ): ZongmenPick => ({
    method: methodById(methodId),
    ruleId,
    first,
    transmissions: transmissions ?? chainTransmissions(first, plate),
  });

  if (attackers.length === 1) {
    return finish("dlr-zeike", zei.length === 1 ? "DLR-ZEIKE-CHONGSHEN" : "DLR-ZEIKE-YUANSHOU", attackers[0].upper);
  }

  if (attackers.length > 1) {
    const yangDay = STEM_YANG.has(dayStem);
    const bi = attackers.filter((c) => BRANCH_YANG.has(c.upper) === yangDay);
    if (bi.length === 1) return finish("dlr-biyong", "DLR-BIYONG-ZHIYI", bi[0].upper);
    const pool = bi.length > 1 ? bi : attackers;
    const mode = zei.length > 0 ? "下賊上" : "上克下";
    const picked = pickSheHai(pool, plate, dayStem, classes, mode);
    return finish("dlr-shehai", "DLR-SHEHAI-DEPTH", picked.upper);
  }

  if (isFanYin) {
    const horse = YIMA[dayBranch] || "寅";
    // 《六壬大全》無克反吟（井欄射）：初傳日驛馬、中傳支上神、末傳干上神
    return finish("dlr-fanyin", "DLR-FANYIN-JINGLAN", horse, [horse, classes[2].upper, classes[0].upper]);
  }

  if (isFuYin) {
    const trans = fuYinTransmissions(dayStem, classes);
    return finish("dlr-fuyin", "DLR-FUYIN-ZIREN", trans[0], trans);
  }

  if (!incomplete) {
    const dayEl = stemEl(dayStem);
    const remoteKeDay = classes.filter((c) => controls(branchEl(c.upper), dayEl));
    const dayKeRemote = classes.filter((c) => controls(dayEl, branchEl(c.upper)));
    if (remoteKeDay.length > 0) {
      const yangDay = STEM_YANG.has(dayStem);
      const bi = remoteKeDay.filter((c) => BRANCH_YANG.has(c.upper) === yangDay);
      const pick = (bi[0] || remoteKeDay[0]).upper;
      return finish("dlr-yaoke", "DLR-YAOKE-HAOSHI", pick);
    }
    if (dayKeRemote.length > 0) {
      const yangDay = STEM_YANG.has(dayStem);
      const bi = dayKeRemote.filter((c) => BRANCH_YANG.has(c.upper) === yangDay);
      const pick = (bi[0] || dayKeRemote[0]).upper;
      return finish("dlr-yaoke", "DLR-YAOKE-TANSHE", pick);
    }
  }

  if (baZhuan && incomplete) {
    const yangDay = STEM_YANG.has(dayStem);
    const start = yangDay ? classes[0].upper : classes[2].upper;
    const first = BRANCHES[(branchIndex(start) + (yangDay ? 2 : -2) + 12) % 12];
    // 《六壬大全》八專法：中末皆取干上神
    return finish("dlr-bazhuan", "DLR-BAZHUAN-WEIBU", first, [first, classes[0].upper, classes[0].upper]);
  }

  if (incomplete) {
    if (STEM_YANG.has(dayStem)) {
      const heStem = STEM_COMBINE[dayStem] || dayStem;
      const heGong = STEM_JI_GONG[heStem] || "寅";
      const first = plate[heGong] || heGong;
      // 《六壬大全》別責法：中末皆取干上神
      return finish("dlr-bieze", "DLR-BIEZE-GANG", first, [first, classes[0].upper, classes[0].upper]);
    }
    const first = SANHE_NEXT[dayBranch] || dayBranch;
    return finish("dlr-bieze", "DLR-BIEZE-ROU", first, [first, classes[0].upper, classes[0].upper]);
  }

  if (STEM_YANG.has(dayStem)) {
    // 陽日昴星「虎視轉蓬」：初=酉上神、中=支上神、末=干上神
    const first = plate["酉"] || "酉";
    const trans: [string, string, string] = [first, classes[2].upper, classes[0].upper];
    return finish("dlr-maoxing", "DLR-MAOXING-HUSHI", first, trans);
  }
  // 陰日昴星「冬蛇掩目」：初=酉下神、中=干上神、末=支上神
  const youEarth = earthUnderHeaven(plate, "酉");
  const transYin: [string, string, string] = [youEarth, classes[0].upper, classes[2].upper];
  return finish("dlr-maoxing", "DLR-MAOXING-DONGSHE", youEarth, transYin);
}

function resolveGuiRen(dayStem: string, hour: number): { branch: string; isDay: boolean } {
  const isDay = hour >= 5 && hour < 17;
  const row = GUIREN_DAY_NIGHT[dayStem] || GUIREN_DAY_NIGHT["甲"];
  return { branch: isDay ? row.day : row.night, isDay };
}

function generalForHeavenBranch(
  heavenBranch: string,
  plate: Record<string, string>,
  guirenBranch: string,
): DaLiuRenGeneral {
  const guirenEarth = earthUnderHeaven(plate, guirenBranch);
  const forward = "亥子丑寅卯辰".includes(guirenEarth);
  const start = branchIndex(guirenBranch);
  const target = branchIndex(heavenBranch);
  const step = forward ? (target - start + 12) % 12 : (start - target + 12) % 12;
  return DALIUREN_12_GENERALS_DB[step] || DALIUREN_12_GENERALS_DB[0];
}

function scoreOf(g: DaLiuRenGeneral): number {
  return g.auspiciousness === "大吉將" ? 2 : g.auspiciousness === "中吉將" ? 1 : g.auspiciousness === "平性將" ? 0 : -2;
}

/**
 * 正宗大六壬起課。同一時刻必得同一課；問句只作紀錄，不再以雜湊改盤。
 */
export function castDaLiuRenOracle(question: string, now = new Date()): DaLiuRenClassicalOracleResult {
  const parts = taipeiDateParts(now);
  const solarLon = computeSolarLongitudeDeg(now);
  const mg = resolveMonthlyGeneral(solarLon);
  const hourBranch = hourBranchFromHour(parts.hour);

  const solar = Solar.fromYmdHms(parts.year, parts.month, parts.day, parts.hour, parts.minute, 0);
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();
  ec.setSect(1);
  const dayStem = ec.getDayGan();
  const dayBranch = ec.getDayZhi();
  const jiGong = STEM_JI_GONG[dayStem] || "寅";

  const plate = buildHeavenPlate(mg.branch, hourBranch);
  const ganUpper = plate[jiGong];
  const ganYinUpper = plate[ganUpper] || ganUpper;
  const zhiUpper = plate[dayBranch];
  const zhiYinUpper = plate[zhiUpper] || zhiUpper;

  const fourClasses: DaLiuRenFourClass[] = [
    { index: 1, label: "一課日陽", lower: dayStem, upper: ganUpper, relation: classifyRelation(dayStem, ganUpper) },
    { index: 2, label: "二課日陰", lower: ganUpper, upper: ganYinUpper, relation: classifyRelation(ganUpper, ganYinUpper) },
    { index: 3, label: "三課辰陽", lower: dayBranch, upper: zhiUpper, relation: classifyRelation(dayBranch, zhiUpper) },
    { index: 4, label: "四課辰陰", lower: zhiUpper, upper: zhiYinUpper, relation: classifyRelation(zhiUpper, zhiYinUpper) },
  ];

  const zongmen = resolveNineZongmen(fourClasses, plate, dayStem, dayBranch, mg.branch, hourBranch);
  const { branch: guirenBranch, isDay } = resolveGuiRen(dayStem, parts.hour);
  const guirenEarth = earthUnderHeaven(plate, guirenBranch);
  const guirenDirection: "順布" | "逆布" = "亥子丑寅卯辰".includes(guirenEarth) ? "順布" : "逆布";

  const makeTx = (
    stage: DaLiuRenTransmission["stage"],
    branch: string,
  ): DaLiuRenTransmission => ({
    stage,
    branch,
    general: generalForHeavenBranch(branch, plate, guirenBranch),
  });

  const t1 = makeTx("初傳（起因・發用）", zongmen.transmissions[0]);
  const t2 = makeTx("中傳（過程・演進）", zongmen.transmissions[1]);
  const t3 = makeTx("末傳（終局・歸宿）", zongmen.transmissions[2]);

  const total = scoreOf(t1.general) + scoreOf(t2.general) + scoreOf(t3.general) * 1.4;
  let overallTier: DaLiuRenOracleResult["overallTier"];
  if (total >= 2.5) overallTier = "大吉順成";
  else if (total >= -1 && scoreOf(t3.general) > scoreOf(t1.general)) overallTier = "先曲後直";
  else if (total >= -1) overallTier = "穩守化解";
  else overallTier = "警戒避險";

  const actionGuide = `發用重點：${t1.general.modernAdvice} 終局成敗關鍵：${t3.general.modernAdvice}`;
  const draft: DaLiuRenClassicalOracleResult = {
    question: question.trim() || "近期核心決策與事業走勢",
    castTime: taipeiDateTimeString(now),
    monthGeneral: mg.name,
    hourBranch: `${hourBranch}時（${isDay ? "晝占" : "夜占"}）`,
    method: zongmen.method,
    transmissions: [t1, t2, t3],
    overallTier,
    verdictSummary: "",
    actionGuide,
    fourClasses,
    solarLongitudeDeg: Number(solarLon.toFixed(4)),
    monthlyGeneralBranch: mg.branch,
    guirenBranch,
    guirenDirection,
    zongmenRuleId: zongmen.ruleId,
    dayStem,
    dayBranch,
    dayNight: isDay ? "晝占" : "夜占",
    heavenPlate: plate,
  };
  const prose = composeDaLiuRenProse(draft);
  return {
    ...draft,
    verdictSummary: prose.verdictSummary,
    fourClassesSummary: prose.fourClassesSummary,
    zongmenExplanation: prose.zongmenExplanation,
    classicalCitation: prose.classicalCitation,
    bifaFuPassages: matchBifaFuHundredPassages({
      fingerprint: `${dayStem}${dayBranch}|${draft.method.id}|${draft.hourBranch}|${question}`,
      methodName: draft.method.name,
      generalNames: draft.transmissions.map((tr) => tr.general.name),
      question,
      dayStem,
      dayBranch,
    }),
  };
}
