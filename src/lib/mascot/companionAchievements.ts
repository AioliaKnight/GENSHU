/**
 * GENSHU · 玄樞 — Mind-Settling Check-in History, Daily Interaction Quotas & 32-Achievement System
 *
 * Pure local-first persistence (localStorage) with deterministic streak calculation,
 * daily anti-spam interaction quotas (reset at local midnight), 14-day cinnabar stamp
 * calendar builder, 4-tier rarity badges, claimable Bond XP rewards, and real-time
 * 32-achievement unlock tracking across 5 categories.
 * Strictly Zero-Emoji editorial policy.
 */

import type { MascotId } from "./genshuTrioProfile";
import type { CompanionQuotaKind } from "./mascotCompanionBank";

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
  chats: number;
  skits: number;
  talismans: number;
  posesCycled: number;
  comboTriggers: number;
  birthdaysCelebrated: number;
  holidaysCelebrated: number;
  solarTermsVisited: number;
  occasionsCelebrated: number;
  nightVisits: number;
  morningVisits: number;
  totalRituals: number;
  woodenFishRituals: number;
  breathRituals: number;
  deepBreathRituals: number;
  fullDaysCompleted: number;
  mascotsVisited: MascotId[];
}

export interface DailyCompanionQuota {
  dateKey: string;
  pet: number;
  snack: number;
  joke: number;
  slip: number;
  mood: number;
  ritualXp: number;
  xpEarnedToday: number;
  fullDayRecorded: boolean;
  comboBonusClaimed: boolean;
  occasionBonusClaimed: boolean;
}

export type MascotBondXpMap = Record<MascotId, number>;

export const DEFAULT_MASCOT_BOND_XP: MascotBondXpMap = {
  xuanhu: 2,
  shuhe: 2,
  yaoni: 2,
};

const MASCOT_XP_MAP_STORAGE_KEY = "genshu_mascot_bond_xp_map_v1";

export function loadMascotBondXpMap(
  legacyTotalXp?: number,
  activeMascot: MascotId = "yaoni"
): MascotBondXpMap {
  if (typeof window === "undefined") return { ...DEFAULT_MASCOT_BOND_XP };
  try {
    const raw = window.localStorage.getItem(MASCOT_XP_MAP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<MascotBondXpMap>;
      return {
        xuanhu: Number.isFinite(parsed.xuanhu) ? Math.max(0, Number(parsed.xuanhu)) : 2,
        shuhe: Number.isFinite(parsed.shuhe) ? Math.max(0, Number(parsed.shuhe)) : 2,
        yaoni: Number.isFinite(parsed.yaoni) ? Math.max(0, Number(parsed.yaoni)) : 2,
      };
    }
  } catch {
    // ignore
  }
  const migrated: MascotBondXpMap = { ...DEFAULT_MASCOT_BOND_XP };
  if (typeof legacyTotalXp === "number" && Number.isFinite(legacyTotalXp) && legacyTotalXp > 6) {
    migrated[activeMascot] = Math.max(migrated[activeMascot], Math.floor(legacyTotalXp));
  }
  return migrated;
}

export function saveMascotBondXpMap(map: MascotBondXpMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MASCOT_XP_MAP_STORAGE_KEY, JSON.stringify(map));
    const total = map.xuanhu + map.shuhe + map.yaoni;
    window.localStorage.setItem("genshu_companion_bond_xp_v1", String(total));
  } catch {
    // ignore
  }
}

export const DAILY_INTERACTION_LIMITS = {
  pet: 5,
  snack: 3,
  joke: 5,
  slip: 3,
  mood: 3,
  ritualXp: 3,
} as const;

export const DAILY_INTERACTION_XP = {
  pet: 2,
  snack: 3,
  joke: 1,
  slip: 2,
  mood: 1,
  ritual: 5,
} as const;

export const MAX_DAILY_BOND_XP =
  DAILY_INTERACTION_LIMITS.pet * DAILY_INTERACTION_XP.pet +
  DAILY_INTERACTION_LIMITS.snack * DAILY_INTERACTION_XP.snack +
  DAILY_INTERACTION_LIMITS.joke * DAILY_INTERACTION_XP.joke +
  DAILY_INTERACTION_LIMITS.slip * DAILY_INTERACTION_XP.slip +
  DAILY_INTERACTION_LIMITS.mood * DAILY_INTERACTION_XP.mood +
  DAILY_INTERACTION_LIMITS.ritualXp * DAILY_INTERACTION_XP.ritual;

export const FULL_DAY_BASE_BONUS_XP = 5;
export const COMBO_X5_DAILY_BONUS_XP = 3;

const MASCOT_TIER_MIN_XP = [0, 15, 45, 100, 220] as const;

export function resolveMascotLevelFromXp(xp: number): number {
  const safe = Math.max(0, Math.floor(xp));
  let lv = 1;
  for (let i = 0; i < MASCOT_TIER_MIN_XP.length; i += 1) {
    if (safe >= MASCOT_TIER_MIN_XP[i]) lv = i + 1;
  }
  return lv;
}

export interface TrioResonanceStatus {
  totalLevel: number;
  maxTotalLevel: number;
  minLevel: number;
  maxMascotXp: number;
  totalXp: number;
  title: string;
  bonusDesc: string;
  fullDayBonusXp: number;
  nextMilestoneHint: string | null;
}

export function resolveTrioResonance(map: MascotBondXpMap): TrioResonanceStatus {
  const xuanhuLv = resolveMascotLevelFromXp(map.xuanhu ?? 0);
  const shuheLv = resolveMascotLevelFromXp(map.shuhe ?? 0);
  const yaoniLv = resolveMascotLevelFromXp(map.yaoni ?? 0);
  const totalLevel = xuanhuLv + shuheLv + yaoniLv;
  const minLevel = Math.min(xuanhuLv, shuheLv, yaoniLv);
  const maxMascotXp = Math.max(map.xuanhu ?? 0, map.shuhe ?? 0, map.yaoni ?? 0);
  const totalXp = (map.xuanhu ?? 0) + (map.shuhe ?? 0) + (map.yaoni ?? 0);

  if (minLevel >= 4) {
    return {
      totalLevel,
      maxTotalLevel: 15,
      minLevel,
      maxMascotXp,
      totalXp,
      title: "三靈玄契",
      bonusDesc: "全勤獎勵 +9 XP",
      fullDayBonusXp: FULL_DAY_BASE_BONUS_XP + 4,
      nextMilestoneHint: minLevel >= 5 ? null : "三靈皆達 Lv.5 解鎖書房圓滿總階",
    };
  }
  if (minLevel >= 3) {
    return {
      totalLevel,
      maxTotalLevel: 15,
      minLevel,
      maxMascotXp,
      totalXp,
      title: "三靈同韻",
      bonusDesc: "全勤獎勵 +8 XP",
      fullDayBonusXp: FULL_DAY_BASE_BONUS_XP + 3,
      nextMilestoneHint: "三靈皆達 Lv.4 升級「三靈玄契」（全勤 +9 XP）",
    };
  }
  if (minLevel >= 2) {
    return {
      totalLevel,
      maxTotalLevel: 15,
      minLevel,
      maxMascotXp,
      totalXp,
      title: "三靈齊心",
      bonusDesc: "全勤獎勵 +6 XP",
      fullDayBonusXp: FULL_DAY_BASE_BONUS_XP + 1,
      nextMilestoneHint: "三靈皆達 Lv.3 升級「三靈同韻」（全勤 +8 XP）",
    };
  }
  return {
    totalLevel,
    maxTotalLevel: 15,
    minLevel,
    maxMascotXp,
    totalXp,
    title: "初聚書齋",
    bonusDesc: "全勤獎勵 +5 XP",
    fullDayBonusXp: FULL_DAY_BASE_BONUS_XP,
    nextMilestoneHint: "三靈皆達 Lv.2 開啟「三靈齊心」（全勤 +6 XP）",
  };
}

export interface CompanionVitalityState {
  label: string;
  sub: string;
  tone: "muted" | "brand" | "gold" | "cinnabar";
  completedCount: number;
}

export function resolveCompanionVitality(
  quota: DailyCompanionQuota,
  sealedToday: boolean
): CompanionVitalityState {
  const completedCount =
    (quota.pet >= 1 ? 1 : 0) +
    (quota.snack >= 1 ? 1 : 0) +
    (quota.joke >= 1 ? 1 : 0) +
    (quota.slip >= 1 ? 1 : 0) +
    (quota.ritualXp >= 1 || sealedToday ? 1 : 0);

  if (completedCount >= 5) {
    return { label: "五韻圓滿", sub: "今日全勤達成", tone: "gold", completedCount };
  }
  if (completedCount >= 3) {
    return { label: "元氣飽滿", sub: `已完成 ${completedCount}/5 日課`, tone: "cinnabar", completedCount };
  }
  if (completedCount >= 1) {
    return { label: "微醺愉悅", sub: `已完成 ${completedCount}/5 日課`, tone: "brand", completedCount };
  }
  return { label: "初醒待撫", sub: "點一下摸摸頭喚醒元氣", tone: "muted", completedCount };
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

export type AchievementCategory = "settling" | "companion" | "study" | "occasion" | "milestone";
export type AchievementRarity = "celadon" | "gold" | "cinnabar" | "imperial";

export const ACHIEVEMENT_RARITY_META: Record<
  AchievementRarity,
  { label: string; pillClass: string }
> = {
  celadon: { label: "青瓷", pillClass: "pill-brand" },
  gold: { label: "茶金", pillClass: "pill-gold" },
  cinnabar: { label: "硃砂", pillClass: "pill-cinnabar" },
  imperial: { label: "御窯", pillClass: "pill-gold border border-[var(--accent-gold)]/70" },
};

export interface AchievementContext {
  metrics: SettlingMetrics;
  stats: CompanionInteractionStats;
  bondXp: number;
  maxMascotXp?: number;
  trioMinLevel?: number;
  claimedIds?: readonly string[];
}

export interface CompanionAchievementDef {
  id: string;
  title: string;
  desc: string;
  category: AchievementCategory;
  categoryLabel: string;
  rarity: AchievementRarity;
  rewardXp: number;
  hidden?: boolean;
  hiddenHint?: string;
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
  claimed: boolean;
}

const LOG_STORAGE_KEY = "genshu_settling_log_v1";
const STATS_STORAGE_KEY = "genshu_companion_stats_v1";
const UNLOCKED_STORAGE_KEY = "genshu_unlocked_achievements_v1";
const CLAIMED_STORAGE_KEY = "genshu_claimed_achievements_v1";
const DAILY_QUOTA_STORAGE_KEY = "genshu_companion_daily_quota_v1";
const LAST_VISIT_STORAGE_KEY = "genshu_companion_last_visit_v1";

const WEEKDAY_ZH = ["日", "一", "二", "三", "四", "五", "六"] as const;

export const DEFAULT_COMPANION_STATS: CompanionInteractionStats = {
  pets: 0,
  snacks: 0,
  jokes: 0,
  slips: 0,
  moods: 0,
  chats: 0,
  skits: 0,
  talismans: 0,
  posesCycled: 0,
  comboTriggers: 0,
  birthdaysCelebrated: 0,
  holidaysCelebrated: 0,
  solarTermsVisited: 0,
  occasionsCelebrated: 0,
  nightVisits: 0,
  morningVisits: 0,
  totalRituals: 0,
  woodenFishRituals: 0,
  breathRituals: 0,
  deepBreathRituals: 0,
  fullDaysCompleted: 0,
  mascotsVisited: ["yaoni"],
};

export function createEmptyDailyQuota(dateKey: string): DailyCompanionQuota {
  return {
    dateKey,
    pet: 0,
    snack: 0,
    joke: 0,
    slip: 0,
    mood: 0,
    ritualXp: 0,
    xpEarnedToday: 0,
    fullDayRecorded: false,
    comboBonusClaimed: false,
    occasionBonusClaimed: false,
  };
}

export function getEffectiveDailyLimits(bondLevel: number): {
  pet: number;
  snack: number;
  joke: number;
  slip: number;
  mood: number;
  ritualXp: number;
} {
  const lv3Boost = bondLevel >= 3 ? 1 : 0;
  const lv5Boost = bondLevel >= 5 ? 1 : 0;
  return {
    pet: DAILY_INTERACTION_LIMITS.pet + lv3Boost,
    snack: DAILY_INTERACTION_LIMITS.snack + lv3Boost,
    joke: DAILY_INTERACTION_LIMITS.joke + lv3Boost,
    slip: DAILY_INTERACTION_LIMITS.slip + lv5Boost,
    mood: DAILY_INTERACTION_LIMITS.mood + lv5Boost,
    ritualXp: DAILY_INTERACTION_LIMITS.ritualXp + lv5Boost,
  };
}

export function getEffectiveMaxDailyBondXp(bondLevel: number): number {
  const limits = getEffectiveDailyLimits(bondLevel);
  return (
    limits.pet * DAILY_INTERACTION_XP.pet +
    limits.snack * DAILY_INTERACTION_XP.snack +
    limits.joke * DAILY_INTERACTION_XP.joke +
    limits.slip * DAILY_INTERACTION_XP.slip +
    limits.mood * DAILY_INTERACTION_XP.mood +
    limits.ritualXp * DAILY_INTERACTION_XP.ritual
  );
}

export function getRemainingQuota(
  quota: DailyCompanionQuota,
  kind: CompanionQuotaKind,
  bondLevel = 1
): number {
  const limits = getEffectiveDailyLimits(bondLevel);
  return Math.max(0, limits[kind] - (quota[kind] || 0));
}

export function isFullDayRitualComplete(quota: DailyCompanionQuota): boolean {
  return (
    quota.pet >= 1 &&
    quota.snack >= 1 &&
    quota.joke >= 1 &&
    quota.slip >= 1 &&
    quota.ritualXp >= 1
  );
}

export const COMPANION_ACHIEVEMENTS: readonly CompanionAchievementDef[] = [
  // --- 定心打卡 (6) ---
  {
    id: "first_seal",
    title: "初落定心印",
    desc: "完成人生第一次書房定心儀式，為心神點起一盞青瓷燈。",
    category: "settling",
    categoryLabel: "定心打卡",
    rarity: "celadon",
    rewardXp: 5,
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
    rarity: "celadon",
    rewardXp: 10,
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
    rarity: "gold",
    rewardXp: 15,
    target: 7,
    unit: "天",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ metrics }) => Math.max(metrics.currentStreak, metrics.bestStreak),
  },
  {
    id: "streak_14",
    title: "半月澄明燈",
    desc: "連續 14 天完成定心打卡，雙週印曆滿紙硃砂紅。",
    category: "settling",
    categoryLabel: "定心打卡",
    rarity: "cinnabar",
    rewardXp: 20,
    target: 14,
    unit: "天",
    emblemSrc: "/mascot/emblems/incense-censer-celadon.svg",
    getProgress: ({ metrics }) => Math.max(metrics.currentStreak, metrics.bestStreak),
  },
  {
    id: "wooden_fish_3",
    title: "木魚禪音師",
    desc: "完成 3 次「靜心敲木魚」九響歸心儀式。",
    category: "settling",
    categoryLabel: "定心打卡",
    rarity: "celadon",
    rewardXp: 10,
    target: 3,
    unit: "次",
    emblemSrc: "/mascot/emblems/wooden-fish-celadon.svg",
    getProgress: ({ stats }) => stats.woodenFishRituals,
  },
  {
    id: "deep_breath_5",
    title: "深息養氣者",
    desc: "完成 5 次「深沉歸息（56 秒 4-4-6）」深度呼吸引導。",
    category: "settling",
    categoryLabel: "定心打卡",
    rarity: "gold",
    rewardXp: 15,
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/incense-censer-celadon.svg",
    getProgress: ({ stats }) => stats.deepBreathRituals,
  },

  // --- 靈獸互動 (9) ---
  {
    id: "pet_5",
    title: "靈獸順毛手",
    desc: "溫柔摸摸頭累計 5 次，獲得靈獸全體一致好評。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "celadon",
    rewardXp: 5,
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/celadon-lantern.svg",
    getProgress: ({ stats }) => stats.pets,
  },
  {
    id: "pet_20",
    title: "頂級擼獸大師",
    desc: "溫柔摸摸頭累計 20 次，三靈獸見你便自動翻肚討摸。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "gold",
    rewardXp: 15,
    target: 20,
    unit: "次",
    emblemSrc: "/mascot/emblems/celadon-mochi.svg",
    getProgress: ({ stats }) => stats.pets,
  },
  {
    id: "combo_x5",
    title: "心動暴擊手",
    desc: "連續撫摸觸發「心動連擊 x5」害羞暴擊反應。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "gold",
    rewardXp: 10,
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/combo-heart-seal.svg",
    getProgress: ({ stats }) => stats.comboTriggers,
  },
  {
    id: "snack_3",
    title: "茶酥投餵官",
    desc: "請靈獸吃專屬茶點累計 3 次，書房充滿甜香。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "celadon",
    rewardXp: 5,
    target: 3,
    unit: "次",
    emblemSrc: "/mascot/emblems/tea-snack-plate.svg",
    getProgress: ({ stats }) => stats.snacks,
  },
  {
    id: "snack_10",
    title: "宋窯御膳總管",
    desc: "投餵靈獸專屬點心累計 10 次，榮膺書房首席茶點官。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "gold",
    rewardXp: 15,
    target: 10,
    unit: "次",
    emblemSrc: "/mascot/emblems/osmanthus-tea-pastry.svg",
    getProgress: ({ stats }) => stats.snacks,
  },
  {
    id: "joke_5",
    title: "書房笑點王",
    desc: "聽靈獸講笑話累計 5 次，笑口常開。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "celadon",
    rewardXp: 5,
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/pine-nut-candy.svg",
    getProgress: ({ stats }) => stats.jokes,
  },
  {
    id: "joke_15",
    title: "段子手知音",
    desc: "累積聆聽 15 則靈獸冷笑話，連最冷的諧音梗都能接住。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "gold",
    rewardXp: 15,
    target: 15,
    unit: "次",
    emblemSrc: "/mascot/emblems/pine-nut-candy.svg",
    getProgress: ({ stats }) => stats.jokes,
  },
  {
    id: "chat_10",
    title: "書房話匣子",
    desc: "點開「閒聊話匣」與靈獸暢聊日常與命理趣聞累計 10 次。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "celadon",
    rewardXp: 10,
    target: 10,
    unit: "次",
    emblemSrc: "/mascot/emblems/study-tea-cup.svg",
    getProgress: ({ stats }) => stats.chats,
  },
  {
    id: "skit_5",
    title: "小劇場常客",
    desc: "在「三靈小劇場」欣賞三靈獸拌嘴短劇累計 5 齣。",
    category: "companion",
    categoryLabel: "靈獸互動",
    rarity: "celadon",
    rewardXp: 10,
    target: 5,
    unit: "齣",
    emblemSrc: "/mascot/emblems/study-guide-scroll.svg",
    getProgress: ({ stats }) => stats.skits,
  },

  // --- 書房雅趣 (7) ---
  {
    id: "slip_5",
    title: "籤筒藏詩客",
    desc: "在書房抽出 5 支一言籤，細品古詩與日常小提示。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "celadon",
    rewardXp: 10,
    target: 5,
    unit: "支",
    emblemSrc: "/mascot/emblems/fortune-tube-gold.svg",
    getProgress: ({ stats }) => stats.slips,
  },
  {
    id: "slip_15",
    title: "滿卷籤詩錄",
    desc: "累計抽出 15 支書房一言籤，收集滿滿案頭雅趣。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "gold",
    rewardXp: 15,
    target: 15,
    unit: "支",
    emblemSrc: "/mascot/emblems/celestial-scroll-seal.svg",
    getProgress: ({ stats }) => stats.slips,
  },
  {
    id: "mood_5",
    title: "心緒紀錄官",
    desc: "向靈獸分享此刻心情累計 5 次，練習誠實看見情緒。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "celadon",
    rewardXp: 10,
    target: 5,
    unit: "次",
    emblemSrc: "/mascot/emblems/study-tea-cup.svg",
    getProgress: ({ stats }) => stats.moods,
  },
  {
    id: "pose_collector_10",
    title: "百變姿態賞",
    desc: "切換欣賞靈獸十種宋窯姿態累計 10 次。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "celadon",
    rewardXp: 5,
    target: 10,
    unit: "次",
    emblemSrc: "/mascot/emblems/level-up-halo.svg",
    getProgress: ({ stats }) => stats.posesCycled,
  },
  {
    id: "daily_full_day",
    title: "書房滿韻日",
    desc: "單日完成摸頭、餵點心、聽笑話、抽籤與定心五項全勤互動。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "gold",
    rewardXp: 15,
    target: 1,
    unit: "日",
    emblemSrc: "/mascot/emblems/study-tea-cup.svg",
    getProgress: ({ stats }) => stats.fullDaysCompleted,
  },
  {
    id: "morning_dew_visit",
    title: "晨光初醒客",
    desc: "在清晨時分（05:00–09:00）造訪書房與靈獸互道早安。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "celadon",
    rewardXp: 10,
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/mystery-teacup-celadon.svg",
    getProgress: ({ stats }) => stats.morningVisits,
  },
  {
    id: "night_owl_visit",
    title: "子夜守燈人",
    desc: "在深夜靜謐時分（23:00–05:00）回到書房，與靈獸共點一盞夜燈。",
    category: "study",
    categoryLabel: "書房雅趣",
    rarity: "gold",
    rewardXp: 10,
    hidden: true,
    hiddenHint: "在萬籟俱寂的子夜時分推開書房門……",
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/celadon-lantern.svg",
    getProgress: ({ stats }) => stats.nightVisits,
  },

  // --- 歲時奇遇 (4) ---
  {
    id: "birthday_wish",
    title: "生辰共慶印",
    desc: "在你的生辰吉日回到書房，收下三靈獸親獻的生辰賀禮。",
    category: "occasion",
    categoryLabel: "歲時奇遇",
    rarity: "cinnabar",
    rewardXp: 20,
    hidden: true,
    hiddenHint: "在屬於你的那一天造訪書房……",
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/mystery-star-bookmark.svg",
    getProgress: ({ stats }) => stats.birthdaysCelebrated,
  },
  {
    id: "holiday_celebrate",
    title: "歲時同歡客",
    desc: "在傳統節日或西曆佳節收下靈獸的歲時賀禮與祝福。",
    category: "occasion",
    categoryLabel: "歲時奇遇",
    rarity: "gold",
    rewardXp: 10,
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/cinnabar-seal-hanko.svg",
    getProgress: ({ stats }) => stats.holidaysCelebrated,
  },
  {
    id: "solar_term_watcher",
    title: "節氣觀天者",
    desc: "在二十四節氣交令之日與靈獸共迎天時節氣。",
    category: "occasion",
    categoryLabel: "歲時奇遇",
    rarity: "celadon",
    rewardXp: 10,
    target: 1,
    unit: "次",
    emblemSrc: "/mascot/emblems/mystery-kiln-bead.svg",
    getProgress: ({ stats }) => stats.solarTermsVisited,
  },
  {
    id: "occasion_collector_3",
    title: "四季歲時錄",
    desc: "累計收集 3 次生辰、佳節或節氣限定互動，與靈獸共度四季流轉。",
    category: "occasion",
    categoryLabel: "歲時奇遇",
    rarity: "imperial",
    rewardXp: 25,
    target: 3,
    unit: "次",
    emblemSrc: "/mascot/emblems/celestial-scroll-seal.svg",
    getProgress: ({ stats }) => stats.occasionsCelebrated,
  },

  // --- 養成里程碑 (6) ---
  {
    id: "all_three_mascots",
    title: "三靈全制霸",
    desc: "先後與玄小狐、樞小鶴、窯小猊三位書房靈獸都互動過。",
    category: "milestone",
    categoryLabel: "養成里程碑",
    rarity: "celadon",
    rewardXp: 10,
    target: 3,
    unit: "位",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ stats }) => stats.mascotsVisited.length,
  },
  {
    id: "ritual_10",
    title: "十回歸息者",
    desc: "累計完成 10 次書房定心儀式（呼吸或木魚皆計入）。",
    category: "milestone",
    categoryLabel: "養成里程碑",
    rarity: "gold",
    rewardXp: 15,
    target: 10,
    unit: "次",
    emblemSrc: "/mascot/emblems/cinnabar-seal-hanko.svg",
    getProgress: ({ metrics }) => metrics.totalSessions,
  },
  {
    id: "full_day_7",
    title: "七日滿韻堂",
    desc: "累計達成 7 次「五韻全勤」書房日課，靜心與雅趣兼得。",
    category: "milestone",
    categoryLabel: "養成里程碑",
    rarity: "cinnabar",
    rewardXp: 20,
    target: 7,
    unit: "日",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ stats }) => stats.fullDaysCompleted,
  },
  {
    id: "bond_lv3",
    title: "靈犀伴讀契",
    desc: "任一靈獸默契值達 45（晉升 Lv.3 靈犀伴讀，解鎖每日配額擴容）。",
    category: "milestone",
    categoryLabel: "養成里程碑",
    rarity: "gold",
    rewardXp: 15,
    target: 45,
    unit: "XP",
    emblemSrc: "/mascot/emblems/achievement-medallion.svg",
    getProgress: ({ bondXp, maxMascotXp }) => maxMascotXp ?? bondXp,
  },
  {
    id: "trio_resonance_lv3",
    title: "三靈同韻契",
    desc: "玄小狐、樞小鶴、窯小猊三靈獸皆達 Lv.3，開啟三靈同韻共鳴。",
    category: "milestone",
    categoryLabel: "養成里程碑",
    rarity: "imperial",
    rewardXp: 25,
    target: 3,
    unit: "級",
    emblemSrc: "/mascot/emblems/level-up-halo.svg",
    getProgress: ({ trioMinLevel }) => trioMinLevel ?? 1,
  },
  {
    id: "bond_lv5",
    title: "千年靈契成",
    desc: "任一靈獸默契值達 220（晉升 Lv.5 千年靈契最高階，解鎖私房長信）。",
    category: "milestone",
    categoryLabel: "養成里程碑",
    rarity: "imperial",
    rewardXp: 25,
    target: 220,
    unit: "XP",
    emblemSrc: "/mascot/emblems/celestial-scroll-seal.svg",
    getProgress: ({ bondXp, maxMascotXp }) => maxMascotXp ?? bondXp,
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
      chats: Number(parsed.chats) || 0,
      skits: Number(parsed.skits) || 0,
      talismans: Number(parsed.talismans) || 0,
      posesCycled: Number(parsed.posesCycled) || 0,
      comboTriggers: Number(parsed.comboTriggers) || 0,
      birthdaysCelebrated: Number(parsed.birthdaysCelebrated) || 0,
      holidaysCelebrated: Number(parsed.holidaysCelebrated) || 0,
      solarTermsVisited: Number(parsed.solarTermsVisited) || 0,
      occasionsCelebrated: Number(parsed.occasionsCelebrated) || 0,
      nightVisits: Number(parsed.nightVisits) || 0,
      morningVisits: Number(parsed.morningVisits) || 0,
      totalRituals: Number(parsed.totalRituals) || 0,
      woodenFishRituals: Number(parsed.woodenFishRituals) || 0,
      breathRituals: Number(parsed.breathRituals) || 0,
      deepBreathRituals: Number(parsed.deepBreathRituals) || 0,
      fullDaysCompleted: Number(parsed.fullDaysCompleted) || 0,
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

export function loadDailyCompanionQuota(todayKey: string): DailyCompanionQuota {
  if (typeof window === "undefined") return createEmptyDailyQuota(todayKey);
  try {
    const raw = window.localStorage.getItem(DAILY_QUOTA_STORAGE_KEY);
    if (!raw) return createEmptyDailyQuota(todayKey);
    const parsed = JSON.parse(raw) as Partial<DailyCompanionQuota>;
    if (!parsed || parsed.dateKey !== todayKey) {
      return createEmptyDailyQuota(todayKey);
    }
    return {
      dateKey: todayKey,
      pet: Math.max(0, Number(parsed.pet) || 0),
      snack: Math.max(0, Number(parsed.snack) || 0),
      joke: Math.max(0, Number(parsed.joke) || 0),
      slip: Math.max(0, Number(parsed.slip) || 0),
      mood: Math.max(0, Number(parsed.mood) || 0),
      ritualXp: Math.max(0, Number(parsed.ritualXp) || 0),
      xpEarnedToday: Math.max(0, Number(parsed.xpEarnedToday) || 0),
      fullDayRecorded: Boolean(parsed.fullDayRecorded),
      comboBonusClaimed: Boolean(parsed.comboBonusClaimed),
      occasionBonusClaimed: Boolean(parsed.occasionBonusClaimed),
    };
  } catch {
    return createEmptyDailyQuota(todayKey);
  }
}

export function saveDailyCompanionQuota(quota: DailyCompanionQuota): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DAILY_QUOTA_STORAGE_KEY, JSON.stringify(quota));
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

export function loadClaimedAchievementIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CLAIMED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveClaimedAchievementIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CLAIMED_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // ignore
  }
}

/**
 * Records today's visit date key and returns how many days elapsed since the previous visit.
 * Returns 0 on first-ever visit or same-day repeat visit.
 */
export function recordVisitAndComputeGapDays(todayKey: string): number {
  if (typeof window === "undefined") return 0;
  try {
    const prevKey = window.localStorage.getItem(LAST_VISIT_STORAGE_KEY);
    window.localStorage.setItem(LAST_VISIT_STORAGE_KEY, todayKey);
    if (!prevKey || prevKey === todayKey) return 0;
    const diffMs = parseDateKeyToUtcMs(todayKey) - parseDateKeyToUtcMs(prevKey);
    return Math.max(0, Math.round(diffMs / 86_400_000));
  } catch {
    return 0;
  }
}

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
    currentStreak: Math.max(
      currentStreak,
      legacyStreakFallback > 0 && todayCount > 0 ? legacyStreakFallback : currentStreak
    ),
    bestStreak: Math.max(bestStreak, legacyStreakFallback),
    todayCount,
  };
}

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
  const claimedSet = new Set(ctx.claimedIds ?? []);
  return COMPANION_ACHIEVEMENTS.map((def) => {
    const raw = Math.max(0, Math.floor(def.getProgress(ctx)));
    const progress = Math.min(raw, def.target);
    const progressPct = Math.min(100, Math.round((progress / Math.max(1, def.target)) * 100));
    const unlocked = raw >= def.target;
    return {
      def,
      progress,
      target: def.target,
      progressPct,
      unlocked,
      claimed: unlocked && claimedSet.has(def.id),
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

export function countUnclaimedAchievementRewards(evaluated: EvaluatedAchievement[]): {
  count: number;
  totalXp: number;
} {
  let count = 0;
  let totalXp = 0;
  for (const item of evaluated) {
    if (item.unlocked && !item.claimed) {
      count += 1;
      totalXp += item.def.rewardXp;
    }
  }
  return { count, totalXp };
}
