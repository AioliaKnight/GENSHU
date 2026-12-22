import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import type { Gender } from "@/lib/types";

export type ProfileCategoryTag = "本人" | "家人" | "伴侶" | "客戶" | "夥伴";
export type BirthStudioTab = "create" | "saved" | "vault";

export const PROFILE_CATEGORY_TAGS: ProfileCategoryTag[] = ["本人", "家人", "伴侶", "客戶", "夥伴"];

export const PROFILE_TAG_PILL: Record<ProfileCategoryTag, string> = {
  本人: "profile-tag-neutral profile-tag-self",
  家人: "profile-tag-neutral",
  伴侶: "profile-tag-neutral",
  客戶: "profile-tag-neutral",
  夥伴: "profile-tag-neutral",
};

export interface BirthFormState {
  name: string;
  formerName: string;
  profileTag?: ProfileCategoryTag;
  note?: string;
  calendarType: "solar" | "lunar";
  isLeapMonth: boolean;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  unknownTime: boolean;
  gender: Gender;
  cityIdx: number;
  targetYear: number;
}

export interface SavedProfileItem {
  id: string;
  name: string;
  formerName?: string;
  tag?: ProfileCategoryTag;
  note?: string;
  pinned?: boolean;
  updatedAt?: string;
  calendarType: "solar" | "lunar";
  isLeapMonth?: boolean;
  date: string;
  time: string;
  unknownTime?: boolean;
  gender: Gender;
  cityIdx: number;
}

export const SHICHEN_BUTTONS: { label: string; range: string; hour: number; minute: number }[] = [
  { label: "早子", range: "00-01", hour: 0, minute: 30 },
  { label: "丑時", range: "01-03", hour: 2, minute: 0 },
  { label: "寅時", range: "03-05", hour: 4, minute: 0 },
  { label: "卯時", range: "05-07", hour: 6, minute: 0 },
  { label: "辰時", range: "07-09", hour: 8, minute: 0 },
  { label: "巳時", range: "09-11", hour: 10, minute: 0 },
  { label: "午時", range: "11-13", hour: 12, minute: 0 },
  { label: "未時", range: "13-15", hour: 14, minute: 0 },
  { label: "申時", range: "15-17", hour: 16, minute: 0 },
  { label: "酉時", range: "17-19", hour: 18, minute: 0 },
  { label: "戌時", range: "19-21", hour: 20, minute: 0 },
  { label: "亥時", range: "21-23", hour: 22, minute: 0 },
  { label: "晚子", range: "23-24", hour: 23, minute: 30 },
];

export const HOT_CITY_NAMES = ["台北", "台中", "高雄", "香港", "上海", "北京", "新加坡", "東京", "紐約"];

export const MIN_BIRTH_YEAR = 1926;

export function getMaxBirthYear(): number {
  return Math.max(2026, new Date().getFullYear());
}

export function getBirthYears(maxYear = getMaxBirthYear()): number[] {
  return Array.from({ length: maxYear - MIN_BIRTH_YEAR + 1 }, (_, i) => maxYear - i);
}

export const LUNAR_MONTH_NAMES = [
  "正月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "冬月",
  "臘月",
];

export function daysInMonth(year: number, month: number, calendarType: "solar" | "lunar"): number {
  if (calendarType === "lunar") return 30;
  return new Date(year, month, 0).getDate();
}

export function getShichenIndex(hour: number): number {
  if (hour === 0) return 0;
  if (hour === 23) return 12;
  return Math.floor((hour + 1) / 2);
}

export function formatShortCity(cityIdx: number): string {
  const preset = CITY_PRESETS[cityIdx] || CITY_PRESETS[0];
  return preset.name.split(" ")[0];
}

export function parseManualBirthDate(
  raw: string,
  calendarType: "solar" | "lunar",
  maxYear = getMaxBirthYear(),
): { year: number; month: number; day: number; normalized: string } | null {
  const trimmed = raw.trim().replace(/[年]/g, "-").replace(/[月]/g, "-").replace(/[日號]/g, "");
  if (!trimmed) return null;

  const isExplicitRoc = /^民國|^民/.test(trimmed);
  const cleaned = trimmed.replace(/^民國|^民/, "").trim();

  let year = NaN;
  let month = NaN;
  let day = NaN;

  const sepMatch = cleaned.match(/^(\d{2,4})\s*[-/.]\s*(\d{1,2})\s*[-/.]\s*(\d{1,2})$/);
  if (sepMatch) {
    year = Number(sepMatch[1]);
    month = Number(sepMatch[2]);
    day = Number(sepMatch[3]);
  } else if (/^\d{8}$/.test(cleaned)) {
    year = Number(cleaned.slice(0, 4));
    month = Number(cleaned.slice(4, 6));
    day = Number(cleaned.slice(6, 8));
  } else if (/^\d{7}$/.test(cleaned)) {
    // 7-digit ROC format e.g. 0810818 -> 1992-08-18
    year = Number(cleaned.slice(0, 3)) + 1911;
    month = Number(cleaned.slice(3, 5));
    day = Number(cleaned.slice(5, 7));
  } else {
    return null;
  }

  if (isExplicitRoc || (year >= 1 && year <= 150)) {
    year += 1911;
  }

  if (!Number.isInteger(year) || year < MIN_BIRTH_YEAR || year > maxYear) return null;
  if (!Number.isInteger(month) || month < 1 || month > 12) return null;
  const maxD = daysInMonth(year, month, calendarType);
  if (!Number.isInteger(day) || day < 1 || day > maxD) return null;

  return {
    year,
    month,
    day,
    normalized: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
  };
}

export function parseManualBirthTime(raw: string): { hour: number; minute: number; normalized: string } | null {
  const cleaned = raw.trim().replace(/[：點時]/g, ":").replace(/[分]/g, "");
  if (!cleaned) return null;

  let hour = NaN;
  let minute = NaN;

  const colonMatch = cleaned.match(/^(\d{1,2}):(\d{1,2})$/);
  if (colonMatch) {
    hour = Number(colonMatch[1]);
    minute = Number(colonMatch[2]);
  } else if (/^\d{4}$/.test(cleaned)) {
    hour = Number(cleaned.slice(0, 2));
    minute = Number(cleaned.slice(2, 4));
  } else if (/^\d{3}$/.test(cleaned)) {
    hour = Number(cleaned.slice(0, 1));
    minute = Number(cleaned.slice(1, 3));
  } else if (/^\d{1,2}$/.test(cleaned)) {
    hour = Number(cleaned);
    minute = 0;
  } else {
    return null;
  }

  if (!Number.isInteger(hour) || hour < 0 || hour > 23) return null;
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) return null;

  return {
    hour,
    minute,
    normalized: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
  };
}

const HEAVENLY_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
const ZODIAC_ANIMALS = ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"] as const;

export function getYearGanZhi(year: number): { ganZhi: string; zodiac: string } {
  const stemIdx = ((year - 4) % 10 + 10) % 10;
  const branchIdx = ((year - 4) % 12 + 12) % 12;
  return {
    ganZhi: `${HEAVENLY_STEMS[stemIdx]}${EARTHLY_BRANCHES[branchIdx]}`,
    zodiac: ZODIAC_ANIMALS[branchIdx],
  };
}
