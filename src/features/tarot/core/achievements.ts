import { TAROT_78_DECK } from "./index";
import { loadSRSStore } from "./flashcardSRS";

export type AchievementCategory = "quiz" | "mastery" | "srs" | "ritual";
export type AchievementRarity = "bronze" | "silver" | "gold" | "mythic";

export interface AchievementProgressState {
  /** Unlocked achievement IDs mapped to epoch ms */
  unlocked: Record<string, number>;
  /** Number of completed 10-question sprint exams */
  sprintsCompleted: number;
  /** Best score out of 10 on sprint exams */
  bestSprintScore: number;
  /** Best score on 60s lightning challenge */
  bestLightningScore: number;
  /** Total SRS flashcard reviews completed */
  totalSrsReviews: number;
  /** Total times a missed card was cleared from mistake notebook */
  mistakesCleared: number;
  /** Last calendar date key for daily quests (YYYY-MM-DD) */
  dailyDateKey: string;
  /** Daily counters */
  dailyQuizCount: number;
  dailySrsCount: number;
  dailyRitualCount: number;
  /** Unique quiz modes practiced */
  modesTried: string[];
  /** Up to 3 pinned showcase badge IDs */
  pinnedIds: string[];
}

export interface AchievementDef {
  id: string;
  title: string;
  desc: string;
  category: AchievementCategory;
  categoryLabel: string;
  rarity: AchievementRarity;
  xp: number;
  goal: number;
  unit: string;
  getCurrent: (ctx: AchievementEvalContext) => number;
}

export interface AchievementEvalContext {
  state: AchievementProgressState;
  quizAnswered: number;
  quizCorrect: number;
  quizBestStreak: number;
  dailyStreak: number;
  journalCount: number;
  favoriteCount: number;
  srsReviewedCards: number;
  srsMasteredCards: number;
  notesCount: number;
}

export interface DailyQuestItem {
  id: string;
  title: string;
  desc: string;
  current: number;
  goal: number;
  xp: number;
  completed: boolean;
}

export const ACHIEVEMENT_STORAGE_KEY = "genshu_tarot_achievements_v1";

export function getTodayKey(): string {
  // Asia/Taipei date both sides to avoid SSR/client day mismatch (#418).
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Taipei",
  }).format(new Date());
}

export function createDefaultAchievementState(): AchievementProgressState {
  return {
    unlocked: {},
    sprintsCompleted: 0,
    bestSprintScore: 0,
    bestLightningScore: 0,
    totalSrsReviews: 0,
    mistakesCleared: 0,
    dailyDateKey: getTodayKey(),
    dailyQuizCount: 0,
    dailySrsCount: 0,
    dailyRitualCount: 0,
    modesTried: [],
    pinnedIds: [],
  };
}

export function loadAchievementState(): AchievementProgressState {
  const fallback = createDefaultAchievementState();
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AchievementProgressState>;
    const today = getTodayKey();
    const isSameDay = parsed.dailyDateKey === today;
    return {
      unlocked:
        parsed.unlocked && typeof parsed.unlocked === "object" ? parsed.unlocked : {},
      sprintsCompleted: Number(parsed.sprintsCompleted) || 0,
      bestSprintScore: Number(parsed.bestSprintScore) || 0,
      bestLightningScore: Number(parsed.bestLightningScore) || 0,
      totalSrsReviews: Number(parsed.totalSrsReviews) || 0,
      mistakesCleared: Number(parsed.mistakesCleared) || 0,
      dailyDateKey: today,
      dailyQuizCount: isSameDay ? Number(parsed.dailyQuizCount) || 0 : 0,
      dailySrsCount: isSameDay ? Number(parsed.dailySrsCount) || 0 : 0,
      dailyRitualCount: isSameDay ? Number(parsed.dailyRitualCount) || 0 : 0,
      modesTried: Array.isArray(parsed.modesTried)
        ? parsed.modesTried.filter((x): x is string => typeof x === "string")
        : [],
      pinnedIds: Array.isArray(parsed.pinnedIds)
        ? parsed.pinnedIds.filter((x): x is string => typeof x === "string").slice(0, 3)
        : [],
    };
  } catch {
    return fallback;
  }
}

export function saveAchievementState(state: AchievementProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function countSavedCardNotes(): number {
  if (typeof window === "undefined") return 0;
  try {
    const notedCardIds = new Set<string>();
    for (const key of ["genshu_tarot_atlas_notes_v1", "genshu_tarot_card_notes_v1"]) {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as Record<string, string>;
      if (!parsed || typeof parsed !== "object") continue;
      for (const [cardId, text] of Object.entries(parsed)) {
        if (typeof text === "string" && text.trim().length > 0) {
          notedCardIds.add(cardId);
        }
      }
    }
    return notedCardIds.size;
  } catch {
    return 0;
  }
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = [
  // Quiz Milestones
  {
    id: "quiz_first",
    title: "初試啼聲",
    desc: "完成第 1 題塔羅測驗，踏出系統學習第一步。",
    category: "quiz",
    categoryLabel: "答題里程碑",
    rarity: "bronze",
    xp: 30,
    goal: 1,
    unit: "題",
    getCurrent: (c) => c.quizAnswered,
  },
  {
    id: "quiz_25",
    title: "學有所成",
    desc: "累計答對 25 題，建立穩固的基礎直覺。",
    category: "quiz",
    categoryLabel: "答題里程碑",
    rarity: "silver",
    xp: 80,
    goal: 25,
    unit: "題",
    getCurrent: (c) => c.quizCorrect,
  },
  {
    id: "quiz_100",
    title: "百題通曉",
    desc: "累計答對 100 題，熟悉牌義脈絡與實戰應用。",
    category: "quiz",
    categoryLabel: "答題里程碑",
    rarity: "gold",
    xp: 200,
    goal: 100,
    unit: "題",
    getCurrent: (c) => c.quizCorrect,
  },
  {
    id: "quiz_streak_10",
    title: "連勝不墜",
    desc: "創下連續答對 10 題的穩定紀錄。",
    category: "quiz",
    categoryLabel: "答題里程碑",
    rarity: "gold",
    xp: 120,
    goal: 10,
    unit: "連對",
    getCurrent: (c) => c.quizBestStreak,
  },

  // Mode Mastery & Certification
  {
    id: "sprint_first",
    title: "段位初登",
    desc: "完成第 1 次 7 維度 10 題綜合段位模擬考。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "bronze",
    xp: 50,
    goal: 1,
    unit: "次",
    getCurrent: (c) => c.state.sprintsCompleted,
  },
  {
    id: "sprint_a",
    title: "A 級解讀師",
    desc: "於 10 題段位模擬考中取得 7 題以上成績。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "silver",
    xp: 120,
    goal: 7,
    unit: "分",
    getCurrent: (c) => c.state.bestSprintScore,
  },
  {
    id: "sprint_s",
    title: "S 級大宗師",
    desc: "於 10 題段位模擬考中拿下 9 題以上最高段位。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "mythic",
    xp: 300,
    goal: 9,
    unit: "分",
    getCurrent: (c) => c.state.bestSprintScore,
  },
  {
    id: "lightning_8",
    title: "閃電快手",
    desc: "在 60 秒閃電快考中答對 8 題以上。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "gold",
    xp: 150,
    goal: 8,
    unit: "題",
    getCurrent: (c) => c.state.bestLightningScore,
  },

  // SRS & Atlas
  {
    id: "srs_10",
    title: "翻卡啟程",
    desc: "於記憶翻卡實驗室累計完成 10 次自評複習。",
    category: "srs",
    categoryLabel: "記憶圖譜",
    rarity: "bronze",
    xp: 40,
    goal: 10,
    unit: "次",
    getCurrent: (c) => c.state.totalSrsReviews,
  },
  {
    id: "srs_master_12",
    title: "記憶築基",
    desc: "讓 12 張塔羅牌進入 Leitner 第 3 箱以上熟練區。",
    category: "srs",
    categoryLabel: "記憶圖譜",
    rarity: "silver",
    xp: 120,
    goal: 12,
    unit: "張",
    getCurrent: (c) => c.srsMasteredCards,
  },
  {
    id: "srs_half_deck",
    title: "半壁圖譜",
    desc: "於記憶翻卡累積接觸超過一半（39 張）牌面。",
    category: "srs",
    categoryLabel: "記憶圖譜",
    rarity: "gold",
    xp: 180,
    goal: 39,
    unit: "張",
    getCurrent: (c) => c.srsReviewedCards,
  },
  {
    id: "atlas_scholar",
    title: "牌典批註家",
    desc: "收藏 5 張牌或累積撰寫 3 則單牌個人心得筆記。",
    category: "srs",
    categoryLabel: "記憶圖譜",
    rarity: "silver",
    xp: 90,
    goal: 1,
    unit: "達成",
    getCurrent: (c) => (c.favoriteCount >= 5 || c.notesCount >= 3 ? 1 : 0),
  },

  // Ritual & Habit
  {
    id: "ritual_streak_3",
    title: "三日靜心",
    desc: "連續 3 天完成每日抽牌或覺察定心。",
    category: "ritual",
    categoryLabel: "實踐習慣",
    rarity: "bronze",
    xp: 50,
    goal: 3,
    unit: "天",
    getCurrent: (c) => c.dailyStreak,
  },
  {
    id: "ritual_streak_7",
    title: "七日同行",
    desc: "連續 7 天維持每日塔羅對話習慣。",
    category: "ritual",
    categoryLabel: "實踐習慣",
    rarity: "gold",
    xp: 160,
    goal: 7,
    unit: "天",
    getCurrent: (c) => c.dailyStreak,
  },
  {
    id: "journal_5",
    title: "覺察耕耘",
    desc: "在占卜日誌中累積保存 5 則紀錄。",
    category: "ritual",
    categoryLabel: "實踐習慣",
    rarity: "silver",
    xp: 100,
    goal: 5,
    unit: "則",
    getCurrent: (c) => c.journalCount,
  },
  {
    id: "mistake_clear_5",
    title: "化錯為熟",
    desc: "將錯題本中的 5 張薄弱牌成功答對並移除。",
    category: "ritual",
    categoryLabel: "實踐習慣",
    rarity: "gold",
    xp: 130,
    goal: 5,
    unit: "張",
    getCurrent: (c) => c.state.mistakesCleared,
  },
  // Prestige & High-Difficulty Badges (v12.206)
  {
    id: "quiz_250",
    title: "大師博學",
    desc: "累計答對 250 題，橫跨 112 題精編庫與 78 張動態盲測。",
    category: "quiz",
    categoryLabel: "答題里程碑",
    rarity: "mythic",
    xp: 350,
    goal: 250,
    unit: "題",
    getCurrent: (c) => c.quizCorrect,
  },
  {
    id: "quiz_streak_20",
    title: "心流連斬",
    desc: "創下連續答對 20 題的巔峰紀錄。",
    category: "quiz",
    categoryLabel: "答題里程碑",
    rarity: "mythic",
    xp: 280,
    goal: 20,
    unit: "連對",
    getCurrent: (c) => c.quizBestStreak,
  },
  {
    id: "sprint_5",
    title: "五戰定段",
    desc: "完成 5 輪 7 維度綜合段位模擬考。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "gold",
    xp: 180,
    goal: 5,
    unit: "次",
    getCurrent: (c) => c.state.sprintsCompleted,
  },
  {
    id: "sprint_perfect",
    title: "十全大圓滿",
    desc: "於 7 維度 10 題段位模擬考拿下 10/10 滿分。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "mythic",
    xp: 450,
    goal: 10,
    unit: "分",
    getCurrent: (c) => c.state.bestSprintScore,
  },
  {
    id: "lightning_15",
    title: "瞬影宗師",
    desc: "於 60 秒限時閃電挑戰中答對 15 題以上。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "mythic",
    xp: 320,
    goal: 15,
    unit: "題",
    getCurrent: (c) => c.state.bestLightningScore,
  },
  {
    id: "modes_all",
    title: "九脈貫通",
    desc: "親身演練全部 7 種以上不同測驗模式。",
    category: "mastery",
    categoryLabel: "模式專精",
    rarity: "gold",
    xp: 200,
    goal: 7,
    unit: "模式",
    getCurrent: (c) => c.state.modesTried.length,
  },
  {
    id: "srs_all_78",
    title: "全圖啟封",
    desc: "於記憶翻卡實驗室完整接觸全部 78 張塔羅牌。",
    category: "srs",
    categoryLabel: "記憶圖譜",
    rarity: "mythic",
    xp: 360,
    goal: 78,
    unit: "張",
    getCurrent: (c) => c.srsReviewedCards,
  },
  {
    id: "ritual_streak_21",
    title: "廿一日築基",
    desc: "連續 21 天維持每日抽牌與覺察定心習慣。",
    category: "ritual",
    categoryLabel: "實踐習慣",
    rarity: "mythic",
    xp: 400,
    goal: 21,
    unit: "天",
    getCurrent: (c) => c.dailyStreak,
  },
];

export const LEVEL_TABLE = [
  { level: 1, title: "啟程學徒", minXp: 0 },
  { level: 2, title: "秘儀行者", minXp: 150 },
  { level: 3, title: "牌義研習師", minXp: 380 },
  { level: 4, title: "元素解讀師", minXp: 720 },
  { level: 5, title: "星象解牌師", minXp: 1180 },
  { level: 6, title: "高階導引師", minXp: 1760 },
  { level: 7, title: "阿爾克那宗師", minXp: 2480 },
  { level: 8, title: "七十八度大宗師", minXp: 3350 },
  { level: 9, title: "黃金黎明傳承師", minXp: 4500 },
  { level: 10, title: "玄樞塔羅大覺者", minXp: 6000 },
] as const;

export function buildAchievementContext(input: {
  state: AchievementProgressState;
  quizAnswered: number;
  quizCorrect: number;
  quizBestStreak: number;
  dailyStreak: number;
  journalCount: number;
  favoriteCount: number;
}): AchievementEvalContext {
  const srsStore = loadSRSStore();
  let srsReviewedCards = 0;
  let srsMasteredCards = 0;
  for (const card of TAROT_78_DECK) {
    const prog = srsStore[card.id];
    if (prog && prog.reviews > 0) {
      srsReviewedCards += 1;
      if (prog.box >= 3) srsMasteredCards += 1;
    }
  }
  return {
    ...input,
    srsReviewedCards,
    srsMasteredCards,
    notesCount: countSavedCardNotes(),
  };
}

/** Check and unlock any newly satisfied achievements; returns updated state + newly unlocked defs */
export function evaluateAndPersistAchievements(
  ctx: AchievementEvalContext
): { state: AchievementProgressState; newlyUnlocked: AchievementDef[] } {
  const nextUnlocked = { ...ctx.state.unlocked };
  const newlyUnlocked: AchievementDef[] = [];
  const now = Date.now();

  for (const def of ACHIEVEMENT_DEFS) {
    if (nextUnlocked[def.id]) continue;
    if (def.getCurrent(ctx) >= def.goal) {
      nextUnlocked[def.id] = now;
      newlyUnlocked.push(def);
    }
  }

  const nextState: AchievementProgressState = {
    ...ctx.state,
    unlocked: nextUnlocked,
  };
  if (newlyUnlocked.length > 0) {
    saveAchievementState(nextState);
  }
  return { state: nextState, newlyUnlocked };
}

export function computeTotalXp(ctx: AchievementEvalContext): number {
  let xp = 0;
  xp += ctx.quizCorrect * 8;
  xp += Math.max(0, ctx.quizAnswered - ctx.quizCorrect) * 2;
  xp += ctx.state.totalSrsReviews * 5;
  xp += ctx.state.sprintsCompleted * 25;
  xp += ctx.journalCount * 12;
  xp += ctx.dailyStreak * 15;
  for (const def of ACHIEVEMENT_DEFS) {
    if (ctx.state.unlocked[def.id]) xp += def.xp;
  }
  return xp;
}

export function getLevelInfo(totalXp: number): {
  level: number;
  title: string;
  currentXp: number;
  nextLevelXp: number;
  progressPct: number;
  isMax: boolean;
} {
  let current: (typeof LEVEL_TABLE)[number] = LEVEL_TABLE[0];
  let next: (typeof LEVEL_TABLE)[number] | null = LEVEL_TABLE[1];
  for (let i = 0; i < LEVEL_TABLE.length; i += 1) {
    if (totalXp >= LEVEL_TABLE[i].minXp) {
      current = LEVEL_TABLE[i];
      next = LEVEL_TABLE[i + 1] ?? null;
    }
  }
  if (!next) {
    return {
      level: current.level,
      title: current.title,
      currentXp: totalXp,
      nextLevelXp: current.minXp,
      progressPct: 100,
      isMax: true,
    };
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const progressPct = Math.min(100, Math.round(((totalXp - current.minXp) / span) * 100));
  return {
    level: current.level,
    title: current.title,
    currentXp: totalXp,
    nextLevelXp: next.minXp,
    progressPct,
    isMax: false,
  };
}

export function getDailyQuests(ctx: AchievementEvalContext): DailyQuestItem[] {
  return [
    {
      id: "daily_quiz_5",
      title: "完成 5 題互動測驗",
      desc: "不限題型，累積今日 5 次作答。",
      current: Math.min(5, ctx.state.dailyQuizCount),
      goal: 5,
      xp: 30,
      completed: ctx.state.dailyQuizCount >= 5,
    },
    {
      id: "daily_srs_5",
      title: "翻卡複習 5 張牌",
      desc: "於「記憶翻卡」完成 5 張自評排程。",
      current: Math.min(5, ctx.state.dailySrsCount),
      goal: 5,
      xp: 30,
      completed: ctx.state.dailySrsCount >= 5,
    },
    {
      id: "daily_streak_check",
      title: "維持每日定心覺察",
      desc: "今日完成 1 次抽牌或占卜紀錄。",
      current: Math.min(1, ctx.dailyStreak > 0 ? 1 : ctx.state.dailyRitualCount),
      goal: 1,
      xp: 25,
      completed: ctx.dailyStreak > 0 || ctx.state.dailyRitualCount >= 1,
    },
  ];
}

export function rarityMeta(rarity: AchievementRarity): {
  label: string;
  badgeCls: string;
} {
  switch (rarity) {
    case "mythic":
      return {
        label: "傳說",
        badgeCls: "border-[#b04038]/55 bg-[#b04038]/12 text-[#b04038]",
      };
    case "gold":
      return {
        label: "輝金",
        badgeCls: "border-[var(--gold-on-dark)]/55 bg-[var(--gold-on-dark)]/15 text-[var(--gold-on-light)]",
      };
    case "silver":
      return {
        label: "銀輝",
        badgeCls: "border-[#64748b]/40 bg-[#64748b]/12 text-[var(--text-secondary)]",
      };
    default:
      return {
        label: "青銅",
        badgeCls: "border-[#9a6b48]/40 bg-[#9a6b48]/12 text-[#8c5a37]",
      };
  }
}

/**
 * Deterministic 0–100 Mastery Score inspired by open-source Mastery OS:
 * 35 pts Quiz Volume & Accuracy + 30 pts SRS Deck Mastery + 20 pts Achievement Rate + 15 pts Habit Streak
 */
export function computeMasteryScore(ctx: AchievementEvalContext): number {
  const accuracy = ctx.quizAnswered > 0 ? ctx.quizCorrect / ctx.quizAnswered : 0;
  const quizPts = Math.min(35, ctx.quizCorrect * 0.25 + accuracy * 10);
  const srsPts = Math.min(30, (ctx.srsMasteredCards / 78) * 22 + (ctx.srsReviewedCards / 78) * 8);
  const unlockedCount = Object.keys(ctx.state.unlocked).length;
  const badgePts = Math.min(20, (unlockedCount / ACHIEVEMENT_DEFS.length) * 20);
  const streakPts = Math.min(15, (ctx.dailyStreak / 21) * 15);
  return Math.round(quizPts + srsPts + badgePts + streakPts);
}
