import { CLASSICAL_RULER_KEY, CLASSICAL_RULER_ZH, ZODIAC_SIGNS } from "../utils/astroCore";

/**
 * GENSHU · 玄樞 — Canonical Classical Metaphysics Constants & Pure Math Primitives
 * Single Source of Truth shared across BaZi, ZiWei, Compatibility, Astrology, and Living-Chart engines.
 * Strictly DOM-free and Next.js-free (enforced by CI Test #66).
 */

export type ZiWeiSiHuaTuple = [string, string, string, string]; // [祿, 權, 科, 忌]

/** 現行十干四化表（壬干「壬梁紫左武」，左輔化科；《紫微斗數全書》並列「壬梁紫府武」天府化科）: [化祿, 化權, 化科, 化忌] */
export const ZIWEI_SIHUA_ZHONGZHOU: Readonly<Record<string, ZiWeiSiHuaTuple>> = {
  甲: ["廉貞", "破軍", "武曲", "太陽"],
  乙: ["天機", "天梁", "紫微", "太陰"],
  丙: ["天同", "天機", "文昌", "廉貞"],
  丁: ["太陰", "天同", "天機", "巨門"],
  戊: ["貪狼", "太陰", "右弼", "天機"],
  己: ["武曲", "貪狼", "天梁", "文曲"],
  庚: ["太陽", "武曲", "太陰", "天同"],
  辛: ["巨門", "太陽", "文曲", "文昌"],
  壬: ["天梁", "紫微", "左輔", "武曲"],
  癸: ["破軍", "巨門", "太陰", "貪狼"],
};

/** 《紫微斗數全書》古典派十干四化表（戊、庚、壬存在經典化科差異） */
export const ZIWEI_SIHUA_QUANSHU: Readonly<Record<string, ZiWeiSiHuaTuple>> = {
  甲: ["廉貞", "破軍", "武曲", "太陽"],
  乙: ["天機", "天梁", "紫微", "太陰"],
  丙: ["天同", "天機", "文昌", "廉貞"],
  丁: ["太陰", "天同", "天機", "巨門"],
  戊: ["貪狼", "太陰", "太陽", "天機"],
  己: ["武曲", "貪狼", "天梁", "文曲"],
  庚: ["太陽", "武曲", "天府", "天同"],
  辛: ["巨門", "太陽", "文曲", "文昌"],
  壬: ["天梁", "紫微", "天府", "武曲"],
  癸: ["破軍", "巨門", "太陰", "貪狼"],
};

/** Object-keyed projection of ZIWEI_SIHUA_ZHONGZHOU for directed flying-star graph engines */
export const ZIWEI_SIHUA_OBJECT_MAP: Readonly<
  Record<string, { readonly lu: string; readonly quan: string; readonly ke: string; readonly ji: string }>
> = Object.fromEntries(
  Object.entries(ZIWEI_SIHUA_ZHONGZHOU).map(([stem, [lu, quan, ke, ji]]) => [
    stem,
    { lu, quan, ke, ji },
  ])
);

/** 子平八字天干五合化氣與月令引化支對照表 */
export const BAZI_STEM_FIVE_COMBINES: readonly {
  readonly a: string;
  readonly b: string;
  readonly el: string;
  readonly monthBranches: readonly string[];
}[] = [
  { a: "甲", b: "己", el: "土", monthBranches: ["辰", "戌", "丑", "未", "午"] },
  { a: "乙", b: "庚", el: "金", monthBranches: ["申", "酉", "戌", "丑"] },
  { a: "丙", b: "辛", el: "水", monthBranches: ["亥", "子", "申", "辰"] },
  { a: "丁", b: "壬", el: "木", monthBranches: ["寅", "卯", "亥", "未"] },
  { a: "戊", b: "癸", el: "火", monthBranches: ["巳", "午", "寅", "戌"] },
];

/** 地支六沖標準對照表 */
export const BAZI_SIX_CLASHES: readonly (readonly [string, string])[] = [
  ["子", "午"],
  ["丑", "未"],
  ["寅", "申"],
  ["卯", "酉"],
  ["辰", "戌"],
  ["巳", "亥"],
];

/** 地支六合標準對照表 */
export const BAZI_SIX_HARMONIES: readonly (readonly [string, string])[] = [
  ["子", "丑"],
  ["寅", "亥"],
  ["卯", "戌"],
  ["辰", "酉"],
  ["巳", "申"],
  ["午", "未"],
];

/**
 * Shortest angular separation in degrees [0, 180] between two ecliptic longitudes.
 */
export function computeAngularSeparationDeg(lonA: number, lonB: number): number {
  const rawDiff = Math.abs(lonA - lonB) % 360;
  return Number((rawDiff > 180 ? 360 - rawDiff : rawDiff).toFixed(2));
}

/** 地支三合局標準對照表（生旺墓三合與五行化局） */
export const BAZI_THREE_HARMONIES: readonly {
  readonly branches: readonly [string, string, string];
  readonly element: string;
  readonly label: string;
}[] = [
  { branches: ["申", "子", "辰"], element: "水", label: "申子辰三合水局" },
  { branches: ["亥", "卯", "未"], element: "木", label: "亥卯未三合木局" },
  { branches: ["寅", "午", "戌"], element: "火", label: "寅午戌三合火局" },
  { branches: ["巳", "酉", "丑"], element: "金", label: "巳酉丑三合金局" },
];

export interface HellenisticProfectionCore {
  age: number;
  activatedHouse: number;
  profectedSign: string;
  timeLordZh: string;
  lordPlanetKey: string;
}

/**
 * Canonical Hellenistic Annual Profection (希臘年主星小限法) core solver.
 * Whole-sign progression: age 0 -> 1st house (ASC), cycling every 12 years.
 */
export function resolveHellenisticProfectionCore(
  age: number,
  ascendantSign: string
): HellenisticProfectionCore {
  const safeAge = Math.max(0, Math.floor(age));
  const activatedHouse = (safeAge % 12) + 1;
  const ascIdx = Math.max(
    0,
    ZODIAC_SIGNS.findIndex(
      (s) => s === ascendantSign || ascendantSign.includes(s.slice(0, 2))
    )
  );
  const profectedSign = ZODIAC_SIGNS[(ascIdx + activatedHouse - 1) % 12];
  const timeLordZh = CLASSICAL_RULER_ZH[profectedSign] || "太陽";
  const lordPlanetKey = CLASSICAL_RULER_KEY[profectedSign] || "sun";
  return {
    age: safeAge,
    activatedHouse,
    profectedSign,
    timeLordZh,
    lordPlanetKey,
  };
}

/**
 * Classical Hellenistic Profection birthday-cutoff offset.
 * Returns -1 when querying the current calendar year before the native's Solar Return birthday,
 * otherwise 0.
 */
export function computeProfectionBirthdayOffset(
  targetYear: number,
  birthMonth?: number,
  birthDay?: number,
  referenceDate: Date = new Date()
): number {
  if (!birthMonth || !birthDay) return 0;
  if (targetYear !== referenceDate.getFullYear()) return 0;
  const curMonth = referenceDate.getMonth() + 1;
  const curDay = referenceDate.getDate();
  return curMonth < birthMonth || (curMonth === birthMonth && curDay < birthDay) ? -1 : 0;
}
