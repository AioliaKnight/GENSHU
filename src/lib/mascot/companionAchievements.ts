/**
 * GENSHU · 玄樞 — Mind-Settling Check-in History & 12-Achievement Unlock System
 *
 * Pure local-first persistence (localStorage) with deterministic streak calculation,
 * 14-day cinnabar stamp calendar builder, and real-time achievement unlock tracking.
 * Strictly Zero-Emoji editorial policy.
 */

import type { MascotId } from "./genshuTrioProfile";

export type SettlingModeId = "quick-breath" | "deep-breath" | "wooden-fish";

export interface SettlingCheckinEntry {
  id: string;
  dateKey: string; // YYYY-MM-DD
  timestamp: number;
  modeId: SettlingModeId;
  modeLabel: string;
  mascotId: MascotId;
}

export interface CompanionInteractionStats {
  pets: number;
  snacks: number;
  jokes: number;
  slips: number;
  moods: number;
  totalRituals: number;
  woodenFishRituals: number;
  breathRituals: number;
  mascotsVisited: MascotId[];
}

export interface SettlingMetrics {
  totalSessions: number;
  uniqueDays: number;
  currentStreak: number;
  bestStreak: number;
  todayCount: number;
}

export interface CalendarStampDay {
  dateKey: string;
  dayNum: string;
  weekdayLabel: string;
  isToday: boolean;
  count: number;
  lastModeLabel: string | null;
}

export type AchievementCategory = "settling" | "companion" | "study";

export interface AchievementContext {
  metrics: SettlingMetrics;
  stats: CompanionInteractionStats;
  bondXp: number;
}

export interface CompanionAchievementDef {
  id: string;
  title: string;
  desc: string;
  category: AchievementCategory;
  categoryLabel: string;
  target: number;
  unit: string;
  emblemSrc: string;
  getProgress: (ctx: AchievementContext) => number;
}

export interface EvaluatedAchievement {
  def: CompanionAchievementDef;
  progress: number;
  target: number;
  progressPct: number;
  unlocked: boolean;
}

const LOG_STORAGE_KEY = "genshu_settling_log_v1";
const STATS_STORAGE_KEY = "genshu_companion_stats_v1";
const UNLOCKED_STORAGE_KEY = "genshu_unlocked_achievements_v1";

const WEEKDAY_ZH = ["日", "一", "二", "三", "四", "五", "六"] as const;

export const DEFAULT_COMPANION_STATS: CompanionInteractionStats = {
  pets: 0,
  snacks: 0,
  jokes: 0,
  slips: 0,
  moods: 0,
  totalRituals: 0,
  woodenFishRituals: 0,
  breathRituals: 0,
  mascotsVisited: ["yaoni"],
};

export const COMPANION_ACHIEVEMENTS: readonly CompanionAchievementDef[] = [
  {
    id: "first_seal",
    title: "初落定心印",
    desc: "完成人生第一次書房定心儀式，為心神點起一盞青瓷燈。",
    category: "settling",
    categoryLabel: "定心打卡",
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/cinnabar-seal-hanko.svg",
    getProgress: ({ metrics }) => metrics.totalSessions,
  },
  {
    id: "streak_3",
    title: "三日靜心流",
    desc: "連續 3 天完成定心打卡，開始建立穩定的覺察節奏。",
    category: "settling",
    categoryLabel: "定心打卡",
    target: 3,
    unit: "天",
    emblemSrc: "/mascot/emblems/celadon-lantern.svg",
    getProgress: ({ metrics }) => Math.max(metrics.currentStreak, metrics.bestStreak),
  },
  {
    id: "streak_7",
    title: "七日青瓷燈",
    desc: "連續 7 天定心落印，讓平靜成為書房日常習慣。",
    category: "settling",
    categoryLabel: "定心打卡",
    target: 7,
    unit: "天",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ metrics }) => Math.max(metrics.currentStreak, metrics.bestStreak),
  },
  {
    id: "ritual_10",
    title: "十回歸息者",
    desc: "累計完成 10 次書房定心儀式（呼吸或木魚皆計入）。",
    category: "settling",
    categoryLabel: "定心打卡",
    target: 10,
    unit: "次",
    emblemSrc: "/mascot/emblems/cinnabar-seal-hanko.svg",
    getProgress: ({ metrics }) => metrics.totalSessions,
  },
  {
    id: "wooden_fish_3",
    title: "木魚禪音師",
    desc: "完成 3 次「靜心敲木魚」九響歸心儀式。",
    category: "settling",
    categoryLabel: "定心打卡",
    target: 3,
    unit: "次",
    emblemSrc: "/mascot/emblems/wooden-fish-celadon.svg",
    getProgress: ({ stats }) => stats.woodenFishRituals,
  },
  {
    id: "pet_5",
    title: "靈獸順毛手",
    desc: "溫柔摸摸頭累計 5 次，獲得靈獸全體一致好評。",
    category: "companion",
    categoryLabel: "靈獸互動",
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/celadon-lantern.svg",
    getProgress: ({ stats }) => stats.pets,
  },
  {
    id: "snack_3",
    title: "茶酥投餵官",
    desc: "請靈獸吃專屬茶點累計 3 次，書房充滿甜香。",
    category: "companion",
    categoryLabel: "靈獸互動",
    target: 3,
    unit: "次",
    emblemSrc: "/mascot/emblems/tea-snack-plate.svg",
    getProgress: ({ stats }) => stats.snacks,
  },
  {
    id: "joke_5",
    title: "書房笑點王",
    desc: "向靈獸討教無厘頭笑話累計 5 次，笑口常開。",
    category: "companion",
    categoryLabel: "靈獸互動",
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ stats }) => stats.jokes,
  },
  {
    id: "all_three_mascots",
    title: "三靈全制霸",
    desc: "先後與玄小狐、樞小鶴、窯小猊三位書房靈獸都互動過。",
    category: "companion",
    categoryLabel: "靈獸互動",
    target: 3,
    unit: "位",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ stats }) => stats.mascotsVisited.length,
  },
  {
    id: "slip_5",
    title: "籤筒藏詩客",
    desc: "在書房抽出 5 支一言籤，細品古詩與日常小提示。",
    category: "study",
    categoryLabel: "書房雅趣",
    target: 5,
    unit: "支",
    emblemSrc: "/mascot/emblems/fortune-tube-gold.svg",
    getProgress: ({ stats }) => stats.slips,
  },
  {
    id: "mood_5",
    title: "心緒紀錄官",
    desc: "向靈獸分享此刻心情累計 5 次，練習誠實看見情緒。",
    category: "study",
    categoryLabel: "書房雅趣",
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/celadon-lantern.svg",
    getProgress: ({ stats }) => stats.moods,
  },
  {
    id: "bond_lv3",
    title: "靈犀伴讀契",
    desc: "靈獸默契值累積達 60（升級至 Lv.3 靈犀伴讀）。",
    category: "study",
    categoryLabel: "書房雅趣",
    target: 60,
    unit: "XP",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ bondXp }) => bondXp,
  },
];

function parseDateKeyToUtcMs(dateKey: string): number {
  const parts = dateKey.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    const now = new Date();
    return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  }
  return Date.UTC(parts[0], parts[1] - 1, parts[2]);
}

function formatUtcMsToDateKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function loadSettlingLog(): SettlingCheckinEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SettlingCheckinEntry =>
        Boolean(item) &&
        typeof item.dateKey === "string" &&
        typeof item.timestamp === "number" &&
        typeof item.modeLabel === "string"
    );
  } catch {
    return [];
  }
}

export function saveSettlingLog(entries: SettlingCheckinEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(entries.slice(0, 180)));
  } catch {
    // ignore quota errors
  }
}

export function appendSettlingCheckin(
  currentLog: SettlingCheckinEntry[],
  input: Omit<SettlingCheckinEntry, "id" | "timestamp">
): SettlingCheckinEntry[] {
  const entry: SettlingCheckinEntry = {
    ...input,
    id: `${input.dateKey}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
  };
  const next = [entry, ...currentLog].slice(0, 180);
  saveSettlingLog(next);
  return next;
}

export function loadCompanionStats(): CompanionInteractionStats {
  if (typeof window === "undefined") return { ...DEFAULT_COMPANION_STATS };
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_COMPANION_STATS };
    const parsed = JSON.parse(raw) as Partial<CompanionInteractionStats>;
    const visited = Array.isArray(parsed.mascotsVisited)
      ? parsed.mascotsVisited.filter(
          (m): m is MascotId => m === "xuanhu" || m === "shuhe" || m === "yaoni"
        )
      : ["yaoni" as MascotId];
    return {
      pets: Number(parsed.pets) || 0,
      snacks: Number(parsed.snacks) || 0,
      jokes: Number(parsed.jokes) || 0,
      slips: Number(parsed.slips) || 0,
      moods: Number(parsed.moods) || 0,
      totalRituals: Number(parsed.totalRituals) || 0,
      woodenFishRituals: Number(parsed.woodenFishRituals) || 0,
      breathRituals: Number(parsed.breathRituals) || 0,
      mascotsVisited: visited.length > 0 ? Array.from(new Set(visited)) : ["yaoni"],
    };
  } catch {
    return { ...DEFAULT_COMPANION_STATS };
  }
}

export function saveCompanionStats(stats: CompanionInteractionStats): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // ignore
  }
}

export function loadUnlockedAchievementIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(UNLOCKED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveUnlockedAchievementIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(UNLOCKED_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // ignore
  }
}

/**
 * Compute deterministic streak & cumulative metrics from check-in history.
 * Falls back gracefully if legacy streakCount exists before v11.81 log was created.
 */
export function computeSettlingMetrics(
  log: SettlingCheckinEntry[],
  todayKey: string,
  legacyStreakFallback = 0
): SettlingMetrics {
  const totalSessions = log.length;
  const uniqueSet = new Set(log.map((e) => e.dateKey));
  const uniqueDays = uniqueSet.size;
  const todayCount = log.filter((e) => e.dateKey === todayKey).length;

  if (uniqueDays === 0) {
    return {
      totalSessions: 0,
      uniqueDays: 0,
      currentStreak: legacyStreakFallback,
      bestStreak: legacyStreakFallback,
      todayCount: 0,
    };
  }

  const DAY_MS = 86_400_000;
  const sortedMs = Array.from(uniqueSet)
    .map(parseDateKeyToUtcMs)
    .sort((a, b) => a - b);

  // Best streak across all recorded dates
  let bestStreak = 1;
  let running = 1;
  for (let i = 1; i < sortedMs.length; i += 1) {
    if (sortedMs[i] - sortedMs[i - 1] === DAY_MS) {
      running += 1;
      if (running > bestStreak) bestStreak = running;
    } else {
      running = 1;
    }
  }

  // Current streak ending at todayKey or yesterday
  const todayMs = parseDateKeyToUtcMs(todayKey);
  let anchorMs = uniqueSet.has(todayKey)
    ? todayMs
    : uniqueSet.has(formatUtcMsToDateKey(todayMs - DAY_MS))
    ? todayMs - DAY_MS
    : null;

  let currentStreak = 0;
  while (anchorMs !== null && uniqueSet.has(formatUtcMsToDateKey(anchorMs))) {
    currentStreak += 1;
    anchorMs -= DAY_MS;
  }

  return {
    totalSessions,
    uniqueDays,
    currentStreak: Math.max(currentStreak, legacyStreakFallback > 0 && todayCount > 0 ? legacyStreakFallback : currentStreak),
    bestStreak: Math.max(bestStreak, legacyStreakFallback),
    todayCount,
  };
}

/**
 * Build the trailing N-day (default 14 days) cinnabar stamp calendar ending on todayKey.
 */
export function buildRecentStampCalendar(
  log: SettlingCheckinEntry[],
  todayKey: string,
  days = 14
): CalendarStampDay[] {
  const DAY_MS = 86_400_000;
  const todayMs = parseDateKeyToUtcMs(todayKey);
  const byDate = new Map<string, SettlingCheckinEntry[]>();

  for (const entry of log) {
    const arr = byDate.get(entry.dateKey);
    if (arr) arr.push(entry);
    else byDate.set(entry.dateKey, [entry]);
  }

  const result: CalendarStampDay[] = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const ms = todayMs - offset * DAY_MS;
    const key = formatUtcMsToDateKey(ms);
    const d = new Date(ms);
    const matches = byDate.get(key) ?? [];
    result.push({
      dateKey: key,
      dayNum: String(d.getUTCDate()),
      weekdayLabel: WEEKDAY_ZH[d.getUTCDay()],
      isToday: key === todayKey,
      count: matches.length,
      lastModeLabel: matches[0]?.modeLabel ?? null,
    });
  }
  return result;
}

export function evaluateAchievements(ctx: AchievementContext): EvaluatedAchievement[] {
  return COMPANION_ACHIEVEMENTS.map((def) => {
    const raw = Math.max(0, Math.floor(def.getProgress(ctx)));
    const progress = Math.min(raw, def.target);
    const progressPct = Math.min(100, Math.round((progress / Math.max(1, def.target)) * 100));
    return {
      def,
      progress,
      target: def.target,
      progressPct,
      unlocked: raw >= def.target,
    };
  });
}

export function detectNewlyUnlockedAchievements(
  evaluated: EvaluatedAchievement[],
  prevUnlockedIds: string[]
): EvaluatedAchievement[] {
  const prevSet = new Set(prevUnlockedIds);
  return evaluated.filter((item) => item.unlocked && !prevSet.has(item.def.id));
}
