/**
 * GENSHU · 玄樞 — Deterministic BaZi Four-Pillar / Three-Pillar Reverse Calendar Engine
 *
 * Inspired by 6tail/tyme4ts ThreePillars reverse lookup:
 * Given Year, Month, Day (and optional Hour) GanZhi pillars, rapidly locates all matching
 * Gregorian calendar dates across 1900–2100 using 60-Jiazi stepping + exact Solar/EightChar verification.
 */

import { Solar } from "lunar-typescript";

export interface BaziReverseLookupInput {
  yearPillar: string;
  monthPillar: string;
  dayPillar: string;
  hourPillar?: string;
  startYear?: number;
  endYear?: number;
  limit?: number;
}

export interface BaziReverseMatch {
  date: string;
  lunarText: string;
  solarTerm: string;
  pillars: {
    year: string;
    month: string;
    day: string;
    hour: string | null;
  };
  hourWindow: string | null;
}

export interface BaziReverseLookupResult {
  query: {
    yearPillar: string;
    monthPillar: string;
    dayPillar: string;
    hourPillar: string | null;
    range: string;
  };
  count: number;
  matches: BaziReverseMatch[];
}

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

const SHICHEN_WINDOWS: Record<string, { hour: number; window: string }> = {
  子: { hour: 0, window: "23:00–00:59（子時）" },
  丑: { hour: 2, window: "01:00–02:59（丑時）" },
  寅: { hour: 4, window: "03:00–04:59（寅時）" },
  卯: { hour: 6, window: "05:00–06:59（卯時）" },
  辰: { hour: 8, window: "07:00–08:59（辰時）" },
  巳: { hour: 10, window: "09:00–10:59（巳時）" },
  午: { hour: 12, window: "11:00–12:59（午時）" },
  未: { hour: 14, window: "13:00–14:59（未時）" },
  申: { hour: 16, window: "15:00–16:59（申時）" },
  酉: { hour: 18, window: "17:00–18:59（酉時）" },
  戌: { hour: 20, window: "19:00–20:59（戌時）" },
  亥: { hour: 22, window: "21:00–22:59（亥時）" },
};

// Approximate Gregorian month center for each Chinese solar month branch (寅=Feb .. 丑=Jan)
const MONTH_BRANCH_SEARCH_WINDOWS: Record<string, [number, number][]> = {
  寅: [[2, 3], [3, 8]],
  卯: [[3, 4], [4, 7]],
  辰: [[4, 3], [5, 8]],
  巳: [[5, 4], [6, 8]],
  午: [[6, 4], [7, 9]],
  未: [[7, 6], [8, 10]],
  申: [[8, 6], [9, 10]],
  酉: [[9, 6], [10, 10]],
  戌: [[10, 7], [11, 9]],
  亥: [[11, 6], [12, 9]],
  子: [[12, 5], [1, 8]],
  丑: [[1, 4], [2, 6]],
};

function isValidGanZhi(gz: string): boolean {
  if (!gz || gz.length !== 2) return false;
  const s = STEMS.indexOf(gz[0] as (typeof STEMS)[number]);
  const b = BRANCHES.indexOf(gz[1] as (typeof BRANCHES)[number]);
  return s >= 0 && b >= 0 && s % 2 === b % 2;
}

function getJiaziIndex(gz: string): number {
  const s = STEMS.indexOf(gz[0] as (typeof STEMS)[number]);
  const b = BRANCHES.indexOf(gz[1] as (typeof BRANCHES)[number]);
  if (s < 0 || b < 0 || s % 2 !== b % 2) return -1;
  for (let i = 0; i < 60; i++) {
    if (i % 10 === s && i % 12 === b) return i;
  }
  return -1;
}

/**
 * Reverse-lookup Gregorian dates matching Year + Month + Day (+ optional Hour) BaZi pillars.
 * Runs deterministically in < 5ms across 200 years via 60-Jiazi year stepping & solar-month bounding.
 */
export function reverseLookupBaziDates(input: BaziReverseLookupInput): BaziReverseLookupResult {
  const yearPillar = String(input.yearPillar || "").trim();
  const monthPillar = String(input.monthPillar || "").trim();
  const dayPillar = String(input.dayPillar || "").trim();
  const hourPillar = input.hourPillar ? String(input.hourPillar).trim() : null;

  const startYear = Math.max(1900, Math.min(2099, Math.floor(input.startYear ?? 1900)));
  const endYear = Math.max(startYear, Math.min(2100, Math.floor(input.endYear ?? 2100)));
  const limit = Math.max(1, Math.min(30, Math.floor(input.limit ?? 12)));

  const baseResult: BaziReverseLookupResult = {
    query: {
      yearPillar,
      monthPillar,
      dayPillar,
      hourPillar,
      range: `${startYear}–${endYear}`,
    },
    count: 0,
    matches: [],
  };

  if (!isValidGanZhi(yearPillar) || !isValidGanZhi(monthPillar) || !isValidGanZhi(dayPillar)) {
    return baseResult;
  }
  if (hourPillar && !isValidGanZhi(hourPillar)) {
    return baseResult;
  }

  const targetYearIdx = getJiaziIndex(yearPillar);
  const monthBranch = monthPillar[1];
  const windowBounds = MONTH_BRANCH_SEARCH_WINDOWS[monthBranch];
  if (targetYearIdx < 0 || !windowBounds) return baseResult;

  // 1984 is 甲子 (index 0)
  const sampleHour = hourPillar ? SHICHEN_WINDOWS[hourPillar[1]]?.hour ?? 12 : 12;
  const matches: BaziReverseMatch[] = [];

  for (let y = startYear; y <= endYear && matches.length < limit; y++) {
    const gzIdx = ((y - 1984) % 60 + 60) % 60;
    if (gzIdx !== targetYearIdx) continue;

    // For 子/丑 months, the Chinese solar year y extends into January/early February of y+1
    const [m1, d1] = windowBounds[0];
    const [m2, d2] = windowBounds[1];
    const startDt = new Date(Date.UTC(monthBranch === "丑" ? y + 1 : y, m1 - 1, d1));
    const endDt = new Date(Date.UTC(monthBranch === "子" || monthBranch === "丑" ? y + 1 : y, m2 - 1, d2));

    for (let t = startDt.getTime(); t <= endDt.getTime() && matches.length < limit; t += 86_400_000) {
      const cur = new Date(t);
      const sy = cur.getUTCFullYear();
      const sm = cur.getUTCMonth() + 1;
      const sd = cur.getUTCDate();
      const solar = Solar.fromYmdHms(sy, sm, sd, sampleHour, 30, 0);
      const lunar = solar.getLunar();
      const ec = lunar.getEightChar();

      if (ec.getYear() !== yearPillar || ec.getMonth() !== monthPillar || ec.getDay() !== dayPillar) {
        continue;
      }
      if (hourPillar && ec.getTime() !== hourPillar) {
        continue;
      }

      const prevJie = lunar.getPrevJieQi(true);
      matches.push({
        date: `${sy}-${String(sm).padStart(2, "0")}-${String(sd).padStart(2, "0")}`,
        lunarText: `農曆${lunar.getYearInChinese()}年${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`,
        solarTerm: prevJie ? `${prevJie.getName()}後` : "節氣交界",
        pillars: {
          year: ec.getYear(),
          month: ec.getMonth(),
          day: ec.getDay(),
          hour: hourPillar ? ec.getTime() : null,
        },
        hourWindow: hourPillar ? SHICHEN_WINDOWS[hourPillar[1]]?.window ?? null : null,
      });
    }
  }

  return {
    ...baseResult,
    count: matches.length,
    matches,
  };
}
