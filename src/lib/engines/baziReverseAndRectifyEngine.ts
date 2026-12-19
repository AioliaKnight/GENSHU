/**
 * BaZi Four-Pillar Reverse Lookup, 12-Shichen Event Rectifier & Pure-Fact Dual Synastry Engine
 * (四柱反推公曆 × 十二時辰往事定盤器 × 八字紫微純事實合盤引擎)
 *
 * Synthesizes architectural patterns from:
 * - hhszzzz/taibu (`bazi_pillars_resolve`, `bazi_hour_candidates`, `bazi_hepan`)
 * - ChenJiangxi/BaziQA v2.3.0 (BaZi × ZiWei combined verification & 23:00 day boundary awareness)
 * - jinjingzhong/ziwei-web (Mutual Flying SiHua cross-palace mapping)
 */

import { Solar } from "lunar-typescript";
import type { BaziResult, BirthInput, ElementName, ZiWeiResult } from "../types";
import { computeTenGod } from "../utils/ganZhiCore";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryYearPillar,
  computeTransitNatalCollisions,
} from "./baziInteractionsEngine";
import { calculateBazi } from "./baziEngine";
import { calculateZiWei } from "./ziweiEngine";
import { computeZiWeiFlyingSiHua } from "../data/ziweiSiHuaFeiXingDB";

const GAN_10 = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const ZHI_12 = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

const SHICHEN_WINDOWS: Array<{
  zhi: string;
  label: string;
  sampleHour: number;
  sampleTime: string;
  range: string;
}> = [
  { zhi: "子", label: "早子時", sampleHour: 0, sampleTime: "00:30", range: "00:00–00:59" },
  { zhi: "丑", label: "丑時", sampleHour: 2, sampleTime: "02:00", range: "01:00–02:59" },
  { zhi: "寅", label: "寅時", sampleHour: 4, sampleTime: "04:00", range: "03:00–04:59" },
  { zhi: "卯", label: "卯時", sampleHour: 6, sampleTime: "06:00", range: "05:00–06:59" },
  { zhi: "辰", label: "辰時", sampleHour: 8, sampleTime: "08:00", range: "07:00–08:59" },
  { zhi: "巳", label: "巳時", sampleHour: 10, sampleTime: "10:00", range: "09:00–10:59" },
  { zhi: "午", label: "午時", sampleHour: 12, sampleTime: "12:00", range: "11:00–12:59" },
  { zhi: "未", label: "未時", sampleHour: 14, sampleTime: "14:00", range: "13:00–14:59" },
  { zhi: "申", label: "申時", sampleHour: 16, sampleTime: "16:00", range: "15:00–16:59" },
  { zhi: "酉", label: "酉時", sampleHour: 18, sampleTime: "18:00", range: "17:00–18:59" },
  { zhi: "戌", label: "戌時", sampleHour: 20, sampleTime: "20:00", range: "19:00–20:59" },
  { zhi: "亥", label: "亥時", sampleHour: 22, sampleTime: "22:00", range: "21:00–22:59" },
];

const ZHI_TO_SOLAR_MONTH_APPROX: Record<string, number[]> = {
  寅: [2, 3],
  卯: [3, 4],
  辰: [4, 5],
  巳: [5, 6],
  午: [6, 7],
  未: [7, 8],
  申: [8, 9],
  酉: [9, 10],
  戌: [10, 11],
  亥: [11, 12],
  子: [12, 1],
  丑: [1, 2],
};

const HIDDEN_STEMS_SIMPLE: Record<string, string[]> = {
  子: ["癸"],
  丑: ["己", "癸", "辛"],
  寅: ["甲", "丙", "戊"],
  卯: ["乙"],
  辰: ["戊", "乙", "癸"],
  巳: ["丙", "戊", "庚"],
  午: ["丁", "己"],
  未: ["己", "丁", "乙"],
  申: ["庚", "壬", "戊"],
  酉: ["辛"],
  戌: ["戊", "辛", "丁"],
  亥: ["壬", "甲"],
};

const GAN_ELEMENT: Record<string, ElementName> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

export interface FourPillarCandidateDate {
  solarDate: string;
  shichenLabel: string;
  timeRange: string;
  lunarDate: string;
  verifiedPillars: [string, string, string, string];
}

export interface FourPillarResolveResult {
  query: { yearGZ: string; monthGZ: string; dayGZ: string; hourGZ: string };
  range: { startYear: number; endYear: number };
  isValidCombination: boolean;
  validationNote: string;
  matches: FourPillarCandidateDate[];
}

function isValidSexagenary(gz: string): boolean {
  if (!gz || gz.length !== 2) return false;
  const gIdx = GAN_10.indexOf(gz[0] as (typeof GAN_10)[number]);
  const zIdx = ZHI_12.indexOf(gz[1] as (typeof ZHI_12)[number]);
  return gIdx >= 0 && zIdx >= 0 && gIdx % 2 === zIdx % 2;
}

/**
 * Deterministic Four-Pillar Reverse Lookup (四柱干支反推公曆出生日期)
 * Inspired by hhszzzz/taibu `bazi_pillars_resolve`.
 */
export function resolveSolarDatesFromFourPillars(params: {
  yearGZ: string;
  monthGZ: string;
  dayGZ: string;
  hourGZ: string;
  startYear?: number;
  endYear?: number;
}): FourPillarResolveResult {
  const yearGZ = params.yearGZ.trim();
  const monthGZ = params.monthGZ.trim();
  const dayGZ = params.dayGZ.trim();
  const hourGZ = params.hourGZ.trim();
  const startYear = Math.max(1900, params.startYear ?? 1900);
  const endYear = Math.min(2100, params.endYear ?? 2100);

  if (
    !isValidSexagenary(yearGZ) ||
    !isValidSexagenary(monthGZ) ||
    !isValidSexagenary(dayGZ) ||
    !isValidSexagenary(hourGZ)
  ) {
    return {
      query: { yearGZ, monthGZ, dayGZ, hourGZ },
      range: { startYear, endYear },
      isValidCombination: false,
      validationNote: "輸入干支格式不符合六十甲子（陰陽干支須同性配對，例如：辛未、戊戌、丁酉、癸卯）。",
      matches: [],
    };
  }

  // Verify 五虎遁 (Year Stem -> Month Stem)
  const yGanIdx = GAN_10.indexOf(yearGZ[0] as (typeof GAN_10)[number]);
  const mZhiIdx = ZHI_12.indexOf(monthGZ[1] as (typeof ZHI_12)[number]);
  const yinOffset = (mZhiIdx - 2 + 12) % 12;
  const expectedMonthGan = GAN_10[((yGanIdx % 5) * 2 + 2 + yinOffset) % 10];
  if (expectedMonthGan !== monthGZ[0]) {
    return {
      query: { yearGZ, monthGZ, dayGZ, hourGZ },
      range: { startYear, endYear },
      isValidCombination: false,
      validationNote: `依《五虎遁》口訣，${yearGZ[0]}年之${monthGZ[1]}月天干必為「${expectedMonthGan}」，而非「${monthGZ[0]}」。`,
      matches: [],
    };
  }

  // Verify 五鼠遁 (Day Stem -> Hour Stem)
  const dGanIdx = GAN_10.indexOf(dayGZ[0] as (typeof GAN_10)[number]);
  const hZhiIdx = ZHI_12.indexOf(hourGZ[1] as (typeof ZHI_12)[number]);
  const expectedHourGan = GAN_10[((dGanIdx % 5) * 2 + hZhiIdx) % 10];
  if (expectedHourGan !== hourGZ[0]) {
    return {
      query: { yearGZ, monthGZ, dayGZ, hourGZ },
      range: { startYear, endYear },
      isValidCombination: false,
      validationNote: `依《五鼠遁》口訣，${dayGZ[0]}日之${hourGZ[1]}時天干必為「${expectedHourGan}」，而非「${hourGZ[0]}」。`,
      matches: [],
    };
  }

  const shichenWin = SHICHEN_WINDOWS.find((w) => w.zhi === hourGZ[1]) || SHICHEN_WINDOWS[0];
  const approxMonths = ZHI_TO_SOLAR_MONTH_APPROX[monthGZ[1]] || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const matches: FourPillarCandidateDate[] = [];

  for (let y = startYear; y <= endYear; y++) {
    // Include adjacent year for 子/丑月 (Dec/Jan/early Feb before Lichun)
    const yPillar = computeSexagenaryYearPillar(y);
    const prevYPillar = computeSexagenaryYearPillar(y - 1);
    const couldMatchYear = yPillar === yearGZ || ((monthGZ[1] === "子" || monthGZ[1] === "丑") && prevYPillar === yearGZ);
    if (!couldMatchYear) continue;

    for (const m of approxMonths) {
      const daysInMonth = new Date(y, m, 0).getDate();
      for (let d = 1; d <= daysInMonth; d++) {
        const solar = Solar.fromYmdHms(y, m, d, shichenWin.sampleHour, 30, 0);
        const lunar = solar.getLunar();
        const ec = lunar.getEightChar();
        if (
          ec.getYear() === yearGZ &&
          ec.getMonth() === monthGZ &&
          ec.getDay() === dayGZ &&
          ec.getTime() === hourGZ
        ) {
          const mm = String(m).padStart(2, "0");
          const dd = String(d).padStart(2, "0");
          matches.push({
            solarDate: `${y}-${mm}-${dd}`,
            shichenLabel: shichenWin.label,
            timeRange: shichenWin.range,
            lunarDate: `${lunar.getYearInGanZhi()}年${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`,
            verifiedPillars: [ec.getYear(), ec.getMonth(), ec.getDay(), ec.getTime()],
          });
        }
      }
    }
  }

  return {
    query: { yearGZ, monthGZ, dayGZ, hourGZ },
    range: { startYear, endYear },
    isValidCombination: true,
    validationNote:
      matches.length > 0
        ? `在 ${startYear}–${endYear} 年間共檢索到 ${matches.length} 筆完全吻合的四柱公曆日期。`
        : `干支符合五虎遁／五鼠遁規則，但 ${startYear}–${endYear} 年間無此組合落日（部分稀缺組合每 120–240 年方遇一次）。`,
    matches,
  };
}

export interface ShichenEventSignal {
  year: number;
  yearGanZhi: string;
  hourPillarCollision: string;
  ziweiYearlyPalace: string;
  signalStrength: number;
}

export interface ShichenRectifyCandidate {
  zhi: string;
  label: string;
  timeRange: string;
  sampleTime: string;
  hourPillar: string;
  hourTenGod: string;
  hasDayMasterRootInHour: boolean;
  hourRelations: string[];
  ziweiMingBranch: string;
  ziweiFiveElementsClass: string;
  ziweiMingStars: string[];
  eventSignals: ShichenEventSignal[];
  totalSignalScore: number;
}

export interface ShichenRectifyReport {
  date: string;
  gender: "male" | "female";
  eventYears: number[];
  candidates: ShichenRectifyCandidate[];
}

/**
 * 12-Shichen BaZi × ZiWei Event Rectifier (未知時辰／交界時辰往事定盤器)
 * Lists pure BaZi + ZiWei structural facts across all 12 shichen of a birth date,
 * plus exact transit-vs-Hour-Pillar & ZiWei yearly signals for user-supplied major life years.
 */
export function rectifyBirthShichenByEvents(params: {
  date: string;
  gender: "male" | "female";
  longitude?: number;
  timezoneOffset?: number;
  eventYears?: number[];
}): ShichenRectifyReport {
  const { date, gender, longitude = 121.5, timezoneOffset = 8 } = params;
  const cleanYears = Array.from(
    new Set(
      (params.eventYears || [])
        .map((y) => Math.trunc(Number(y)))
        .filter((y) => Number.isFinite(y) && y >= 1920 && y <= 2100)
    )
  ).slice(0, 5);

  const candidates: ShichenRectifyCandidate[] = SHICHEN_WINDOWS.map((win) => {
    const input: BirthInput = {
      name: `時辰候選-${win.label}`,
      date,
      time: win.sampleTime,
      gender,
      longitude,
      timezoneOffset,
      targetYear: cleanYears[0] || new Date().getFullYear(),
    };

    const bz = calculateBazi(input);
    const zw = calculateZiWei(input);
    const dayGan = bz.pillars[2].gan;
    const dayEl = GAN_ELEMENT[dayGan];
    const hourPillar = bz.pillars[3];
    const hourHidden = HIDDEN_STEMS_SIMPLE[hourPillar.zhi] || [];
    const hasRoot = hourHidden.some((g) => GAN_ELEMENT[g] === dayEl);

    const branchReport = analyzeBaziBranchInteractions(bz.pillars.map((p) => p.zhi));
    const hourRelations: string[] = [];
    for (const h of branchReport.harmonies) {
      if (h.pillars.some((x) => x.includes("時"))) hourRelations.push(`${h.kind}（${h.branches.join("")}）`);
    }
    for (const t of branchReport.tensions) {
      if (t.pillars.some((x) => x.includes("時"))) hourRelations.push(`${t.kind}（${t.branches.join("")}）`);
    }

    const mingPalace = zw.palaces.find((p) => p.name === "命宮" || p.name === "命") || zw.palaces[0];
    const mingStars = mingPalace.majorStars.map(
      (s) => `${s.name}${s.brightness ? `(${s.brightness})` : ""}${s.borrowed ? "借" : ""}`
    );

    const eventSignals: ShichenEventSignal[] = cleanYears.map((yr) => {
      const yrGZ = computeSexagenaryYearPillar(yr);
      const col = computeTransitNatalCollisions({
        natalPillars: bz.pillars.map((p) => ({ label: p.label, ganZhi: p.ganZhi })),
        dayMasterGan: dayGan,
        transitGanZhi: yrGZ,
        transitLabel: `${yr}流年`,
      });
      const hourSlot = col.slots[3];
      const hasHourHit = Boolean(hourSlot && hourSlot.displayText !== "無");
      const yrZhi = yrGZ[1];
      const yrPalace = zw.palaces.find((p) => p.earthlyBranch === yrZhi);
      const yrPalName = yrPalace ? (yrPalace.name.endsWith("宮") ? yrPalace.name : `${yrPalace.name}宮`) : "—";
      const yrHasSiHua = Boolean(
        yrPalace &&
          [...yrPalace.majorStars, ...yrPalace.minorStars].some((s) => Boolean(s.mutagen))
      );

      let sig = 0;
      if (hasHourHit) sig += 2;
      if (yrHasSiHua) sig += 1;
      if (yrPalName === "命宮" || yrPalName === "遷移宮" || yrPalName === "夫妻宮" || yrPalName === "官祿宮" || yrPalName === "財帛宮") {
        sig += 1;
      }

      return {
        year: yr,
        yearGanZhi: yrGZ,
        hourPillarCollision: hasHourHit ? hourSlot.displayText : "時柱無直接刑沖合",
        ziweiYearlyPalace: `${yrZhi}宮（疊原局${yrPalName}${yrHasSiHua ? "・帶生年四化" : ""}）`,
        signalStrength: sig,
      };
    });

    const totalSignalScore = eventSignals.reduce((acc, s) => acc + s.signalStrength, 0);

    return {
      zhi: win.zhi,
      label: win.label,
      timeRange: win.range,
      sampleTime: win.sampleTime,
      hourPillar: hourPillar.ganZhi,
      hourTenGod: computeTenGod(dayGan, hourPillar.gan),
      hasDayMasterRootInHour: hasRoot,
      hourRelations: hourRelations.slice(0, 3),
      ziweiMingBranch: mingPalace.earthlyBranch,
      ziweiFiveElementsClass: zw.fiveElementsClass,
      ziweiMingStars: mingStars,
      eventSignals,
      totalSignalScore,
    };
  });

  return {
    date,
    gender,
    eventYears: cleanYears,
    candidates,
  };
}

export interface PureFactSynastryReport {
  personA: { name: string; dayPillar: string; mingBranch: string };
  personB: { name: string; dayPillar: string; mingBranch: string };
  baziFacts: {
    aSeesBDayMaster: string;
    bSeesADayMaster: string;
    dayBranchRelation: string;
    yearBranchRelation: string;
    elementComplementNote: string;
  };
  ziweiMutualFlying: {
    aMingToB: Array<{ sihua: string; star: string; targetPalace: string }>;
    bMingToA: Array<{ sihua: string; star: string; targetPalace: string }>;
  };
}

/**
 * Pure-Fact BaZi × ZiWei Dual Synastry (雙人八字×紫微純事實合盤，不打虛浮百分比分數)
 * Inspired by hhszzzz/taibu `bazi_hepan` & jinjingzhong/ziwei-web 四化互飛.
 */
export function analyzePureFactDualSynastry(
  a: { name: string; bazi: BaziResult; ziwei: ZiWeiResult },
  b: { name: string; bazi: BaziResult; ziwei: ZiWeiResult }
): PureFactSynastryReport {
  const aDayGan = a.bazi.pillars[2].gan;
  const bDayGan = b.bazi.pillars[2].gan;
  const aDayZhi = a.bazi.pillars[2].zhi;
  const bDayZhi = b.bazi.pillars[2].zhi;
  const aYearZhi = a.bazi.pillars[0].zhi;
  const bYearZhi = b.bazi.pillars[0].zhi;

  const describePair = (z1: string, z2: string): string => {
    if (z1 === z2) return `${z1}${z2}伏吟同支（頻率同步，易放大共同慣性）`;
    const rep = analyzeBaziBranchInteractions([z1, z2, z1, z2]);
    const hits = [
      ...rep.harmonies.map((h) => `${h.kind}（${h.branches.join("")}）`),
      ...rep.tensions.map((t) => `${t.kind}（${t.branches.join("")}）`),
    ];
    return hits.length > 0 ? Array.from(new Set(hits)).slice(0, 2).join("、") : `${z1}${z2}平和無刑沖`;
  };

  const aNeeds = a.bazi.dayMaster.xiYong;
  const bNeeds = b.bazi.dayMaster.xiYong;
  const aTopEl = (Object.entries(a.bazi.elements) as [ElementName, { weight: number }][]).sort((x, y) => y[1].weight - x[1].weight)[0]?.[0];
  const bTopEl = (Object.entries(b.bazi.elements) as [ElementName, { weight: number }][]).sort((x, y) => y[1].weight - x[1].weight)[0]?.[0];

  const aHelpedByB = bTopEl && aNeeds.includes(bTopEl);
  const bHelpedByA = aTopEl && bNeeds.includes(aTopEl);
  const elementComplementNote =
    aHelpedByB && bHelpedByA
      ? `雙向五行互補：${b.name}最旺五行「${bTopEl}」正好補${a.name}喜用，${a.name}最旺五行「${aTopEl}」亦補${b.name}喜用。`
      : aHelpedByB
      ? `單向滋養：${b.name}最旺五行「${bTopEl}」切中${a.name}喜用（${aNeeds.join("、")}）。`
      : bHelpedByA
      ? `單向滋養：${a.name}最旺五行「${aTopEl}」切中${b.name}喜用（${bNeeds.join("、")}）。`
      : `五行結構偏各自獨立（${a.name}旺${aTopEl || "—"}喜${aNeeds.join("、")}；${b.name}旺${bTopEl || "—"}喜${bNeeds.join("、")}），重視共同目標與溝通分工。`;

  const aMing = a.ziwei.palaces.find((p) => p.name === "命宮" || p.name === "命") || a.ziwei.palaces[0];
  const bMing = b.ziwei.palaces.find((p) => p.name === "命宮" || p.name === "命") || b.ziwei.palaces[0];

  const flyAtoB = computeZiWeiFlyingSiHua(b.ziwei.palaces, `${a.name}命宮`, "命宮", aMing.heavenlyStem);
  const flyBtoA = computeZiWeiFlyingSiHua(a.ziwei.palaces, `${b.name}命宮`, "命宮", bMing.heavenlyStem);

  return {
    personA: { name: a.name, dayPillar: a.bazi.pillars[2].ganZhi, mingBranch: aMing.earthlyBranch },
    personB: { name: b.name, dayPillar: b.bazi.pillars[2].ganZhi, mingBranch: bMing.earthlyBranch },
    baziFacts: {
      aSeesBDayMaster: `${a.name}（${aDayGan}）見${b.name}（${bDayGan}）為「${computeTenGod(aDayGan, bDayGan)}」`,
      bSeesADayMaster: `${b.name}（${bDayGan}）見${a.name}（${aDayGan}）為「${computeTenGod(bDayGan, aDayGan)}」`,
      dayBranchRelation: describePair(aDayZhi, bDayZhi),
      yearBranchRelation: describePair(aYearZhi, bYearZhi),
      elementComplementNote,
    },
    ziweiMutualFlying: {
      aMingToB: (flyAtoB?.traces || []).map((t) => ({
        sihua: t.sihua,
        star: t.star,
        targetPalace: t.targetPalaceShort,
      })),
      bMingToA: (flyBtoA?.traces || []).map((t) => ({
        sihua: t.sihua,
        star: t.star,
        targetPalace: t.targetPalaceShort,
      })),
    },
  };
}
