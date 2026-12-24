/**
 * Asia/Taipei 日期工具（第二期信任修復：日期統一台北時區）。
 *
 * 「今天」一律以台北曆日為準：人類圖流日、每日塔羅、小六壬、每日簡報、
 * 快取新鮮度等凡以曆日切換者，都不得用 UTC 日期（toISOString）或
 * 執行環境本地時區，否則台北清晨 00:00–08:00 會讀到「昨天」。
 * 純函數、無 DOM 依賴，可供 engines / components / api 共用。
 */
export const TAIPEI_TIME_ZONE = "Asia/Taipei" as const;

const taipeiDateFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: TAIPEI_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const taipeiPartsFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: TAIPEI_TIME_ZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
  weekday: "short",
});

/** 任一時刻在台北的曆日（YYYY-MM-DD）。 */
export function taipeiDateString(date: Date = new Date()): string {
  return taipeiDateFmt.format(date);
}

/** 台北的「今天」（YYYY-MM-DD）。 */
export function taipeiToday(): string {
  return taipeiDateString(new Date());
}

export interface TaipeiDateParts {
  year: number;
  month: number; // 1-12
  day: number;
  hour: number; // 0-23
  minute: number; // 0-59
  weekday: number; // 0=日 … 6=六
}

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** 任一時刻在台北的年月日時與星期。 */
export function taipeiDateParts(date: Date = new Date()): TaipeiDateParts {
  const parts = Object.fromEntries(
    taipeiPartsFmt.formatToParts(date).map((p) => [p.type, p.value]),
  );
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute) || 0,
    weekday: WEEKDAY_INDEX[parts.weekday] ?? 0,
  };
}

/**
 * 將台北牆上時間轉成絕對時刻。Asia/Taipei 全年 UTC+8、無夏令時。
 * 供奇門／六爻在 UTC 伺服器上以台北曆法排盤。
 */
export function taipeiWallTimeToDate(
  year: number,
  month: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0,
): Date {
  return new Date(Date.UTC(year, month - 1, day, hour - 8, minute, second));
}

/** 台北牆上時間的 YYYY-MM-DD HH:mm。 */
export function taipeiDateTimeString(date: Date = new Date()): string {
  const p = taipeiDateParts(date);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)} ${pad(p.hour)}:${pad(p.minute)}`;
}

/** 台北曆日的年份（流年切換以台北為準）。 */
export function taipeiYear(date: Date = new Date()): number {
  return taipeiDateParts(date).year;
}

/** 台北曆日所在季（1–4）。 */
export function taipeiQuarter(date: Date = new Date()): 1 | 2 | 3 | 4 {
  const month = taipeiDateParts(date).month;
  return (Math.ceil(month / 3) as 1 | 2 | 3 | 4);
}

/**
 * 依目標流年與台北當下，給出可讀的季度／窗口稱呼。
 * 不用 Q1–Q4 工程縮寫，避免消費者介面出現代號。
 */
export function taipeiSeasonWindowLabel(targetYear: number, date: Date = new Date()): string {
  const parts = taipeiDateParts(date);
  const quarter = taipeiQuarter(date);
  const seasonNames = ["第一季", "第二季", "第三季", "第四季"] as const;
  if (targetYear > parts.year) return `${targetYear} 年第一季`;
  if (targetYear < parts.year) return `${targetYear} 年第四季`;
  if (quarter === 4) return "今年第四季";
  const next = seasonNames[quarter] ?? "下一季";
  return `今年${seasonNames[quarter - 1]}至${next}`;
}
