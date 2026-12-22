"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  Activity,
  ArrowUpRight,
  Bell,
  BellRing,
  BookOpen,
  Calendar,
  ChevronRight,
  Columns2,
  Grid2x2,
  HardDrive,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Wand2,
  X,
} from "lucide-react";
import { BrandEmblem, BrandLockup, SongColophonRule } from "@/components/common/BrandEmblem";
import { SongCornerMarks, SongVermilionChop } from "@/components/common/EditorialPrimitives";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import {
  CORE_STUDIO_QUICK_LINKS,
  MASTHEAD_NAV_ITEM_BASE,
  MASTHEAD_NAV_ITEM_IDLE,
  MASTHEAD_NAV_TRACK_CLASS,
  SiteMasthead,
} from "@/components/layout/SiteMasthead";
import { DESKTOP_TABS, MobileBottomNav, NAV_GROUPS, type TabKey } from "@/components/layout/MobileBottomNav";
import { getPathForTab } from "@/lib/seoRoutes";
import {
  STORAGE_KEYS,
  buildAnalysisCacheKey,
  getCachedChartAnalysis,
  bootstrapVaultDB,
  idbListDivinationLogs,
  applySavedTheme,
  readStorage,
  writeStorage,
  writeThemeMode,
  type UnifiedDivinationLog,
} from "@/lib/storage";
import type { BirthFormState, SavedProfileItem } from "@/components/common/BirthProfileForm";
import { AccountStatusPill } from "@/components/common/AccountStatusPill";
import { useAuthSession } from "@/lib/useAuthSession";
import { markAppHomeSession } from "@/lib/useIsStandalonePwa";
import { DailyBriefingCard } from "@/components/home/DailyBriefingCard";
import { MascotHeroCard } from "@/components/home/MascotHeroCard";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import { resolveXiYong } from "@/lib/xiYongSource";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { HomeLiveSkyStrip } from "@/components/home/HomeLiveSkyStrip";
import type { CompanionInteractionKind } from "@/components/home/CompanionDockCard";
import {
  COMBO_X5_DAILY_BONUS_XP,
  DAILY_INTERACTION_XP,
  getEffectiveDailyLimits,
  resolveTrioResonance,
  DEFAULT_COMPANION_STATS,
  DEFAULT_MASCOT_BOND_XP,
  loadMascotBondXpMap,
  saveMascotBondXpMap,
  appendSettlingCheckin,
  buildRecentStampCalendar,
  computeSettlingMetrics,
  createEmptyDailyQuota,
  detectNewlyUnlockedAchievements,
  evaluateAchievements,
  isFullDayRitualComplete,
  loadCompanionStats,
  loadDailyCompanionQuota,
  loadSettlingLog,
  loadUnlockedAchievementIds,
  saveCompanionStats,
  saveDailyCompanionQuota,
  saveUnlockedAchievementIds,
  countUnclaimedAchievementRewards,
  loadClaimedAchievementIds,
  saveClaimedAchievementIds,
  recordVisitAndComputeGapDays,
  type CompanionInteractionStats,
  type DailyCompanionQuota,
  type MascotBondXpMap,
  type SettlingCheckinEntry,
  type SettlingModeId,
} from "@/lib/mascot/companionAchievements";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { MASCOT_LEVEL_UP_QUOTES, resolveCompanionBondTier } from "@/lib/mascot/mascotCompanionBank";
import type { MascotOccasionBirthInfo, MascotOccasionMatch } from "@/lib/mascot/mascotOccasionBank";
import { GenshuMascotScene, type MascotBubblePayload } from "@/components/common/GenshuMascotScene";
import {
  buildDailyNotificationCopy,
  computeDailyBriefing,
  resolveChineseZodiacFromYear,
  resolveSunSignFromBirth,
  type ZodiacSignId,
} from "@/lib/engines/dailyHoroscopeEngine";
import {
  getNotificationPermissionStatus,
  loadDailyReminderSettings,
  resolveNotificationChannels,
  saveDailyReminderSettings,
  sendLivingChartPwaNotification,
  subscribeDailyReminderChanges,
  type DailyReminderSettings,
  type PwaNotificationSupportStatus,
} from "@/lib/pwaDailyReminder";

const AccountCloudDialog = dynamic(
  () => import("@/components/common/AccountCloudDialog").then((m) => m.AccountCloudDialog),
  { ssr: false }
);

const PwaNotificationCenterModal = dynamic(
  () => import("@/components/home/PwaNotificationCenterModal").then((m) => m.PwaNotificationCenterModal),
  { ssr: false }
);
const PwaInstallBanner = dynamic(
  () => import("@/components/layout/PwaInstallBanner").then((m) => m.PwaInstallBanner),
  { ssr: false }
);
const CompanionDockCard = dynamic(
  () => import("@/components/home/CompanionDockCard").then((m) => m.CompanionDockCard),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card)] skeleton-shimmer" />
    ),
  }
);
const MindSettlingRitualModal = dynamic(
  () => import("@/components/home/MindSettlingRitualModal").then((m) => m.MindSettlingRitualModal),
  { ssr: false }
);
const SettlingAchievementsModal = dynamic(
  () => import("@/components/home/SettlingAchievementsModal").then((m) => m.SettlingAchievementsModal),
  { ssr: false }
);

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

interface ShichenGreetingSlot {
  shichen: string;
  hours: readonly number[];
  variants: readonly { greeting: string; cue: string }[];
}

const SHICHEN_GREETINGS: readonly ShichenGreetingSlot[] = [
  {
    shichen: "子時",
    hours: [23, 0],
    variants: [
      { greeting: "夜深了", cue: "把白天的事放到明天，先讓神經系統靜下來" },
      { greeting: "子夜靜好", cue: "別在這個點重寫整個人生計畫，先讓自己好好睡一覺" },
      { greeting: "夜色已深", cue: "今天撐到這裡已經足夠，剩下的交給明早的清醒" },
      { greeting: "還沒睡嗎", cue: "把手機亮度調低一點，思緒會跟著慢慢沉澱下來" },
      { greeting: "安靜的深夜", cue: "此刻不需要回答任何人的期待，只管照顧好自己的休息" },
    ],
  },
  {
    shichen: "丑時",
    hours: [1, 2],
    variants: [
      { greeting: "凌晨時分", cue: "城市最安靜的兩小時，還醒著就先喝口溫水" },
      { greeting: "深宵未眠", cue: "夜裡想不通的事，往往天亮後十分鐘就會有答案" },
      { greeting: "萬籟俱靜", cue: "如果腦袋還在轉，先把念頭記在紙上再安心躺平" },
      { greeting: "凌晨好", cue: "別急著跟失眠對抗，把呼吸放慢就是很好的休息" },
      { greeting: "夜半片刻", cue: "把肩膀鬆開、下巴放鬆，明天還有大把時間慢慢來" },
    ],
  },
  {
    shichen: "寅時",
    hours: [3, 4],
    variants: [
      { greeting: "天快亮了", cue: "破曉前的空氣最清澈，醒得早就不必急著趕進度" },
      { greeting: "黎明前夕", cue: "趁世界還沒吵起來，安靜替自己泡杯熱茶或再補個眠" },
      { greeting: "早起的人", cue: "清晨前的專注力很純粹，適合只做一件對你最重要的事" },
      { greeting: "微光將至", cue: "這段安靜完全屬於你，不必急著打開任何工作訊息" },
      { greeting: "破曉時分", cue: "深吸一口清晨的氣息，照自己的步調開啟這一天" },
    ],
  },
  {
    shichen: "卯時",
    hours: [5, 6],
    variants: [
      { greeting: "早安", cue: "晨光剛亮，先看一眼今日節奏，替重要決定留好餘裕" },
      { greeting: "清晨好", cue: "醒來後先給自己十分鐘安靜，比立刻滑訊息更能穩住一整天" },
      { greeting: "日出時分", cue: "今天不必把清單全部填滿，先挑出最關鍵的一件事" },
      { greeting: "早安，新的一天", cue: "先喝一杯溫水、伸展一下肩膀，讓身體慢慢開機" },
      { greeting: "朝氣初起", cue: "晨間的頭腦最沒有雜訊，適合想清楚今天想守住的界線" },
    ],
  },
  {
    shichen: "辰時",
    hours: [7, 8],
    variants: [
      { greeting: "早安", cue: "吃頓好好坐下來的早餐，體力到位判斷力才會在線上" },
      { greeting: "上午好", cue: "通勤或開工前看一眼今日重點，能省下不少臨時分心" },
      { greeting: "早安，準備出發", cue: "別被別人的急件搶走開場，先把你自己的主軸定下來" },
      { greeting: "晨間節奏", cue: "今天適合從最小可行的第一步開始，動起來就會順了" },
      { greeting: "早安", cue: "把最需要專注力的任務排在上午，效率會比午後高出一截" },
    ],
  },
  {
    shichen: "巳時",
    hours: [9, 10],
    variants: [
      { greeting: "上午好", cue: "現在是思緒最俐落的黃金時段，把力氣留給核心推進" },
      { greeting: "進入狀態了嗎", cue: "關掉非必要通知，一次只處理一個畫面會輕鬆許多" },
      { greeting: "上午順心", cue: "別再替還沒送出的版本反覆潤飾，先推進下一個節點" },
      { greeting: "專注時段", cue: "把最難啃的那件事先解決掉，整天心裡都會輕盈很多" },
      { greeting: "早安", cue: "遇到臨時插隊的請求，你有權力先確認優先順序再回覆" },
    ],
  },
  {
    shichen: "午時",
    hours: [11, 12],
    variants: [
      { greeting: "午安", cue: "暫時離開螢幕吃頓熱飯，休息本來就是效率的一部分" },
      { greeting: "中午好", cue: "上半場辛苦了，讓眼睛和腦袋放空十五分鐘再繼續" },
      { greeting: "日正當中", cue: "別一邊配著工作訊息一邊吃飯，給自己一段真正的午休" },
      { greeting: "午間換氣", cue: "稍微起身走動一下，下午的專注力會比硬撐穩得多" },
      { greeting: "午安", cue: "上午沒做完的事不會跑掉，先填飽肚子下午更好解決" },
    ],
  },
  {
    shichen: "未時",
    hours: [13, 14],
    variants: [
      { greeting: "午後好", cue: "下午開局適合整理與對話，把零散訊息一次收口" },
      { greeting: "午後時光", cue: "如果眼皮有點沉，先喝口溫茶或散步五分鐘再切回工作" },
      { greeting: "下午好", cue: "別同時開五個分頁消耗注意力，選一件收尾最有成就感" },
      { greeting: "微調步調", cue: "上午的計畫若略有變動無妨，順勢調整往往更省力" },
      { greeting: "午後從容", cue: "替自己保留一段不被打擾的時間，慢慢把細節磨到位" },
    ],
  },
  {
    shichen: "申時",
    hours: [15, 16],
    variants: [
      { greeting: "下午好", cue: "午後最容易被雜訊拉走，把重心收回到今天必完成的三件事" },
      { greeting: "三四點了", cue: "站起來伸個懶腰、補點水分，別在疲累時做重大承諾" },
      { greeting: "午後收斂", cue: "把拖了幾天的那封回覆送出去，下班前心裡會清爽很多" },
      { greeting: "日斜西窗", cue: "離收工不遠了，整理好收尾清單就不必把焦慮帶回家" },
      { greeting: "下午順心", cue: "需要點靈感的話，不妨換個角度看一眼今日的十脈提醒" },
    ],
  },
  {
    shichen: "酉時",
    hours: [17, 18],
    variants: [
      { greeting: "傍晚好", cue: "把今天完成的事劃上句號，允許自己準時切換回生活模式" },
      { greeting: "日落時分", cue: "辛苦了一整天，今晚替自己挑一頓舒心的晚餐吧" },
      { greeting: "傍晚時光", cue: "還沒收尾的瑣事就留給明天，下班後的時間應該屬於你" },
      { greeting: "暮色微起", cue: "回顧今天做對的一件小事，比檢討沒做完的清單更有力量" },
      { greeting: "下班了嗎", cue: "深呼吸三次，把白天的忙碌留在門外再走進夜晚" },
    ],
  },
  {
    shichen: "戌時",
    hours: [19, 20],
    variants: [
      { greeting: "晚安", cue: "夜晚適合留給自己或在乎的人，少滑一點讓人焦慮的動態" },
      { greeting: "晚上好", cue: "把步調放慢半拍，讀幾頁書、散個步，讓身心慢慢回溫" },
      { greeting: "夜色漸濃", cue: "今天的情緒與體感值得花十五秒記錄下來，留給未來的自己" },
      { greeting: "晚間靜好", cue: "不需要把每個晚上都過得很上進，單純放空也是很好的充電" },
      { greeting: "晚上好", cue: "如果想釐清心裡某個念頭，安靜抽張牌或看看流日提醒吧" },
    ],
  },
  {
    shichen: "亥時",
    hours: [21, 22],
    variants: [
      { greeting: "晚安前", cue: "鬆開肩膀與眉心，不必在今晚把所有答案都想透" },
      { greeting: "夜靜了", cue: "睡前二十分鐘把手機放遠一點，明早醒來思路會格外清明" },
      { greeting: "準備休息了嗎", cue: "別在腦中反覆彩排明天的對話，今天你已經盡力了" },
      { greeting: "靜夜安神", cue: "洗個熱水澡、泡杯無咖啡因熱茶，讓身體知道今天安全結束了" },
      { greeting: "晚安", cue: "把沒解開的題折好放進明天，今晚只管好好睡上一覺" },
    ],
  },
];

function computeLiveShichenMeta(): {
  shichen: string;
  greeting: string;
  cue: string;
  dateLabel: string;
} {
  const now = new Date();
  const h = now.getHours();
  const slotIdx = SHICHEN_GREETINGS.findIndex((g) => g.hours.includes(h));
  const slot = SHICHEN_GREETINGS[slotIdx >= 0 ? slotIdx : 4];
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000
  );
  const variant = slot.variants[(dayOfYear + Math.max(0, slotIdx)) % slot.variants.length];
  const dateLabel = now.toLocaleDateString("zh-TW", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  });
  return {
    shichen: slot.shichen,
    greeting: variant.greeting,
    cue: variant.cue,
    dateLabel,
  };
}

const FLAGSHIP_TILES = [
  {
    kiln: "flagship" as const,
    href: "/overview",
    title: "十脈總論",
    sub: "天賦全貌",
  },
  {
    kiln: "bazi" as const,
    href: "/bazi",
    title: "子平八字",
    sub: "真太陽時",
  },
  {
    kiln: "ziwei" as const,
    href: "/ziwei",
    title: "紫微斗數",
    sub: "飛星四化",
  },
  {
    kiln: "tarot" as const,
    href: "/tarot",
    title: "玄樞塔羅",
    sub: "今日與占卜",
  },
] as const;

const LAYER_SHORT_LABELS: Record<string, string> = {
  "01": "總覽",
  "02": "東方",
  "03": "西方",
  "04": "占決",
  "05": "行運",
  "06": "造物",
};

/**
 * Ambient Song-Edition Celestial Orbital Ring for the App Home Hero.
 * Echoes the Login armillary aesthetic while remaining whisper-quiet & reduced-motion safe.
 */
function ShichenCelestialHalo() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-10 -right-10 sm:-top-8 sm:-right-6 w-48 h-48 sm:w-56 sm:h-56 opacity-65"
    >
      <m.div
        className="absolute inset-6 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent-brand) 12%, transparent) 0%, transparent 72%)",
        }}
        animate={prefersReduced ? undefined : { scale: [0.95, 1.06, 0.95], opacity: [0.55, 0.95, 0.55] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.svg
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="98"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="0.85"
          strokeDasharray="3 6"
        />
        <circle cx="110" cy="12" r="2.8" fill="var(--accent-gold)" />
      </m.svg>
      <m.svg
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full"
        animate={prefersReduced ? undefined : { rotate: -360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="68"
          fill="none"
          stroke="var(--accent-brand)"
          strokeOpacity="0.34"
          strokeWidth="0.9"
          strokeDasharray="20 12 4 12"
        />
        <circle cx="178" cy="110" r="2.3" fill="var(--accent-cinnabar)" />
      </m.svg>
    </div>
  );
}

export function AppHomeClient() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const [isYin, setIsYin] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [timeMeta, setTimeMeta] = useState({
    shichen: "書房",
    greeting: "玄樞書房",
    cue: "靜心觀盤，看清今日步調",
    dateLabel: "",
  });

  const [activeForm, setActiveForm] = useState<BirthFormState | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<SavedProfileItem[]>([]);
  const [recentLogs, setRecentLogs] = useState<UnifiedDivinationLog[]>([]);
  const [emaDaysCount, setEmaDaysCount] = useState(0);

  const [dailyHubTab, setDailyHubTab] = useState<"briefing" | "companion">("briefing");
  const [showBothDaily, setShowBothDaily] = useState(true);
  const [shelfTab, setShelfTab] = useState<"profiles" | "logs">("profiles");
  const [activeLayerCode, setActiveLayerCode] = useState<string>(NAV_GROUPS[0]?.code ?? "01");
  const [showAllLayers, setShowAllLayers] = useState(false);
  const [studioQuery, setStudioQuery] = useState("");
  const studioSearchRef = useRef<HTMLInputElement | null>(null);
  const studioSectionRef = useRef<HTMLElement | null>(null);

  const normalizedStudioQuery = studioQuery.trim().toLowerCase();
  const filteredStudioItems = useMemo(() => {
    if (!normalizedStudioQuery) return [];
    return DESKTOP_TABS.filter((item) => {
      const hay = `${item.label} ${item.shortLabel ?? ""} ${item.desc} ${item.key}`.toLowerCase();
      return hay.includes(normalizedStudioQuery);
    });
  }, [normalizedStudioQuery]);

  const handleFocusStudioSearch = useCallback(() => {
    studioSectionRef.current?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => studioSearchRef.current?.focus(), prefersReduced ? 30 : 280);
  }, [prefersReduced]);

  const handleNavigateStudioTab = useCallback(
    (tab: TabKey) => {
      router.push(getPathForTab(tab));
    },
    [router]
  );

  const [showCloudDialog, setShowCloudDialog] = useState(false);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [showSettlingModal, setShowSettlingModal] = useState(false);
  const [showAchievementsModal, setShowAchievementsModal] = useState(false);
  const [achievementsModalTab, setAchievementsModalTab] = useState<"checkin" | "achievements">("checkin");
  const [activeMascot, setActiveMascot] = useState<MascotId>("yaoni");
  const [heroMascotWhisper, setHeroMascotWhisper] = useState<MascotBubblePayload | null>(null);
  const [mascotBondXp, setMascotBondXp] = useState<MascotBondXpMap>({ ...DEFAULT_MASCOT_BOND_XP });
  const bondXp = mascotBondXp.xuanhu + mascotBondXp.shuhe + mascotBondXp.yaoni;
  const [sealStreak, setSealStreak] = useState<number>(0);
  const [sealedToday, setSealedToday] = useState<boolean>(false);
  const [settlingLog, setSettlingLog] = useState<SettlingCheckinEntry[]>([]);
  const [companionStats, setCompanionStats] = useState<CompanionInteractionStats>(DEFAULT_COMPANION_STATS);
  const [dailyQuota, setDailyQuota] = useState<DailyCompanionQuota>(() => createEmptyDailyQuota(""));
  const dailyQuotaRef = useRef<DailyCompanionQuota>(dailyQuota);
  dailyQuotaRef.current = dailyQuota;
  const unlockedIdsRef = useRef<string[]>([]);
  const [claimedAchievementIds, setClaimedAchievementIds] = useState<string[]>([]);
  const [daysSinceLastVisit, setDaysSinceLastVisit] = useState<number>(0);
  const [selectedSignId, setSelectedSignId] = useState<ZodiacSignId>("leo");
  const [hasCustomSign, setHasCustomSign] = useState(false);
  const [notifSettings, setNotifSettings] = useState<DailyReminderSettings>({
    enabled: false,
    reminderTime: "21:00",
    morningTime: "08:00",
  });
  const [notifPerm, setNotifPerm] = useState<PwaNotificationSupportStatus>("default");
  const { session: authSession, refresh: refreshAuthSession } = useAuthSession();

  const refreshLocalState = useCallback(async () => {
    try {
      await bootstrapVaultDB();
      const lastForm = readStorage<BirthFormState | null>(STORAGE_KEYS.LAST_FORM, null);
      const profiles = readStorage<SavedProfileItem[]>(STORAGE_KEYS.SAVED_PROFILES, []);
      setActiveForm(lastForm);
      setSavedProfiles(Array.isArray(profiles) ? profiles : []);

      const rawEma = window.localStorage.getItem("genshu_daily_ema_entries_v1");
      if (rawEma) {
        const parsed = JSON.parse(rawEma);
        setEmaDaysCount(Array.isArray(parsed) ? parsed.length : 0);
      } else {
        setEmaDaysCount(0);
      }

      const logs = await idbListDivinationLogs("all");
      setRecentLogs(logs.slice(0, 4));
    } catch {
      // non-fatal
    }
  }, []);

  // Auth session & bfcache/visibility re-validation handled by useAuthSession()

  useEffect(() => {
    markAppHomeSession(true);
    setTimeMeta(computeLiveShichenMeta());
    try {
      setIsYin(applySavedTheme());

      const sp = new URLSearchParams(window.location.search);
      const authStatus = sp.get("auth");
      if (authStatus) {
        if (authStatus === "connected") {
          toast.success("已連結 Google 帳號，可立即同步雲端備份");
          setShowCloudDialog(true);
        } else if (authStatus === "cancelled") {
          toast.info("已取消 Google 登入，目前以本機模式使用");
        } else if (authStatus === "unconfigured") {
          toast.info("可先使用本機備份檔功能");
          setShowCloudDialog(true);
        } else if (authStatus === "error" || authStatus === "invalid_state") {
          void import("@/lib/supabase/client").then(async ({ createSupabaseBrowserClient }) => {
            const sb = createSupabaseBrowserClient();
            const { data } = sb ? await sb.auth.getUser().catch(() => ({ data: { user: null } })) : { data: { user: null } };
            if (!data?.user) {
              toast.error("Google 驗證未完成，請再試一次");
            }
          });
        }
        sp.delete("auth");
        const cleanQuery = sp.toString();
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}`
        );
      }
    } catch {
      // ignore
    }

    void refreshLocalState();
    void refreshAuthSession();
    try {
      const savedMascot = window.localStorage.getItem("genshu_active_mascot_v1");
      const resolvedMascot: MascotId =
        savedMascot === "xuanhu" || savedMascot === "shuhe" || savedMascot === "yaoni"
          ? savedMascot
          : "yaoni";
      setActiveMascot(resolvedMascot);
      const savedLegacyXp = Number(window.localStorage.getItem("genshu_companion_bond_xp_v1"));
      const xpMap = loadMascotBondXpMap(
        Number.isFinite(savedLegacyXp) ? savedLegacyXp : undefined,
        resolvedMascot
      );
      setMascotBondXp(xpMap);
      const rawStreak = window.localStorage.getItem("genshu_daily_seal_streak_v1");
      if (rawStreak) {
        const parsed = JSON.parse(rawStreak);
        if (parsed && typeof parsed.count === "number") setSealStreak(parsed.count);
      }
      setSettlingLog(loadSettlingLog());
      const loadedStats = loadCompanionStats();
      const nowLocal = new Date();
      const todayLocalKey = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, "0")}-${String(nowLocal.getDate()).padStart(2, "0")}`;
      const gapDays = recordVisitAndComputeGapDays(todayLocalKey);
      setDaysSinceLastVisit(gapDays);
      const hr = nowLocal.getHours();
      let updatedStats = loadedStats;
      if (hr >= 23 || hr < 5) {
        updatedStats = { ...loadedStats, nightVisits: loadedStats.nightVisits + 1 };
        saveCompanionStats(updatedStats);
      } else if (hr >= 5 && hr < 9) {
        updatedStats = { ...loadedStats, morningVisits: loadedStats.morningVisits + 1 };
        saveCompanionStats(updatedStats);
      }
      setCompanionStats(updatedStats);
      unlockedIdsRef.current = loadUnlockedAchievementIds();
      setClaimedAchievementIds(loadClaimedAchievementIds());
    } catch {
      // ignore
    }
    setHydrated(true);
    if (typeof navigator !== "undefined" && "clearAppBadge" in navigator) {
      (navigator as Navigator & { clearAppBadge?: () => Promise<void> }).clearAppBadge?.().catch(() => {});
    }
  }, [refreshLocalState, refreshAuthSession]);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    writeThemeMode(next ? "ink" : "paper");
  };

  const handleQuickSwitchProfile = (profile: SavedProfileItem) => {
    const [y, m, d] = (profile.date || "1992-08-18").split("-").map(Number);
    const [hh, mm] = (profile.time || "09:30").split(":").map(Number);
    const nextForm: BirthFormState = {
      name: profile.name || "緣主",
      formerName: profile.formerName || "",
      calendarType: profile.calendarType || "solar",
      isLeapMonth: Boolean(profile.isLeapMonth),
      year: Number.isFinite(y) ? y : 1992,
      month: Number.isFinite(m) ? m : 8,
      day: Number.isFinite(d) ? d : 18,
      hour: Number.isFinite(hh) ? hh : 9,
      minute: Number.isFinite(mm) ? mm : 30,
      unknownTime: Boolean(profile.unknownTime),
      gender: profile.gender === "female" ? "female" : "male",
      cityIdx: typeof profile.cityIdx === "number" ? profile.cityIdx : 0,
      targetYear: new Date().getFullYear(),
    };
    writeStorage(STORAGE_KEYS.LAST_FORM, nextForm);
    toast.success(`已切換至「${nextForm.name}」`);
    router.push("/overview");
  };

  const activeName = activeForm?.name?.trim() || "";
  const [activeXiYong, setActiveXiYong] = useState<string[] | null>(null);
  const [activeDayMaster, setActiveDayMaster] = useState<{ gan: string; element: string } | null>(null);
  useEffect(() => {
    if (!hydrated || !activeForm?.year) { setActiveXiYong(null); setActiveDayMaster(null); return; }
    let cancelled = false;
    const pad = (n: number) => String(n).padStart(2, "0");
    const city = CITY_PRESETS[activeForm.cityIdx] || CITY_PRESETS[0];
    const payload = {
      name: activeForm.name.trim() || "緣主",
      formerName: activeForm.formerName?.trim() || undefined,
      calendarType: activeForm.calendarType,
      isLeapMonth: activeForm.calendarType === "lunar" ? activeForm.isLeapMonth : false,
      unknownTime: activeForm.unknownTime,
      date: `${activeForm.year}-${pad(activeForm.month)}-${pad(activeForm.day)}`,
      time: `${pad(activeForm.hour)}:${pad(activeForm.minute)}`,
      gender: activeForm.gender,
      city: city.name,
      longitude: city.longitude,
      latitude: city.latitude,
      timezoneOffset: city.timezoneOffset,
      targetYear: activeForm.targetYear || new Date().getFullYear(),
    };
    (async () => {
      try {
        const cached = await getCachedChartAnalysis<UnifiedAnalysisResponse>(buildAnalysisCacheKey(payload));
        if (!cancelled && cached?.bazi?.dayMaster?.xiYong?.length) {
          setActiveXiYong(resolveXiYong(cached).elements);
          setActiveDayMaster({ gan: cached.bazi.dayMaster.gan, element: cached.bazi.dayMaster.element });
          return;
        }
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) return;
        const json = (await res.json()) as UnifiedAnalysisResponse;
        if (!cancelled) {
          setActiveXiYong(resolveXiYong(json).elements);
          if (json.bazi?.dayMaster) setActiveDayMaster({ gan: json.bazi.dayMaster.gan, element: json.bazi.dayMaster.element });
        }
      } catch { /* 節氣語錄喜用個人化失敗時退回姓名版 */ }
    })();
    return () => { cancelled = true; };
  }, [hydrated, activeForm]);
  const natalSignId = useMemo<ZodiacSignId | null>(() => {
    if (!hydrated || !activeForm?.month || !activeForm?.day) return null;
    return resolveSunSignFromBirth(activeForm.month, activeForm.day);
  }, [hydrated, activeForm?.month, activeForm?.day]);

  const activeBirth = useMemo<MascotOccasionBirthInfo | null>(() => {
    if (!hydrated || !activeForm?.month || !activeForm?.day) return null;
    return {
      month: activeForm.month,
      day: activeForm.day,
      calendarType: activeForm.calendarType === "lunar" ? "lunar" : "solar",
    };
  }, [hydrated, activeForm?.month, activeForm?.day, activeForm?.calendarType]);

  const userChineseZodiac = useMemo(
    () => (hydrated && activeForm?.year ? resolveChineseZodiacFromYear(activeForm.year) : "龍"),
    [hydrated, activeForm?.year]
  );

  useEffect(() => {
    if (natalSignId && !hasCustomSign) {
      setSelectedSignId(natalSignId);
    }
  }, [natalSignId, hasCustomSign]);

  useEffect(() => {
    setNotifSettings(loadDailyReminderSettings());
    setNotifPerm(getNotificationPermissionStatus());
    const unsub = subscribeDailyReminderChanges((next) => {
      setNotifSettings(next);
      setNotifPerm(getNotificationPermissionStatus());
    });
    return unsub;
  }, []);

  const dailyBriefing = useMemo(() => {
    try {
      return computeDailyBriefing({
        signId: selectedSignId,
        userChineseZodiac,
      });
    } catch {
      return computeDailyBriefing({
        signId: "leo",
        userChineseZodiac: "龍",
      });
    }
  }, [selectedSignId, userChineseZodiac]);

  useEffect(() => {
    try {
      setSealedToday(window.localStorage.getItem(`genshu_daily_attune_${dailyBriefing.dateKey}`) === "1");
      const loadedQuota = loadDailyCompanionQuota(dailyBriefing.dateKey);
      dailyQuotaRef.current = loadedQuota;
      setDailyQuota(loadedQuota);
    } catch {
      setSealedToday(false);
    }
  }, [dailyBriefing.dateKey]);

  const settlingMetrics = useMemo(
    () => computeSettlingMetrics(settlingLog, dailyBriefing.dateKey, sealStreak),
    [settlingLog, dailyBriefing.dateKey, sealStreak]
  );

  const recent7Days = useMemo(
    () => buildRecentStampCalendar(settlingLog, dailyBriefing.dateKey, 7),
    [settlingLog, dailyBriefing.dateKey]
  );

  const trioResonance = useMemo(() => resolveTrioResonance(mascotBondXp), [mascotBondXp]);

  const evaluatedAchievements = useMemo(
    () =>
      evaluateAchievements({
        metrics: settlingMetrics,
        stats: companionStats,
        bondXp,
        maxMascotXp: trioResonance.maxMascotXp,
        trioMinLevel: trioResonance.minLevel,
        claimedIds: claimedAchievementIds,
      }),
    [settlingMetrics, companionStats, bondXp, trioResonance.maxMascotXp, trioResonance.minLevel, claimedAchievementIds]
  );

  const unlockedAchievementCount = useMemo(
    () => evaluatedAchievements.filter((a) => a.unlocked).length,
    [evaluatedAchievements]
  );

  const unclaimedRewards = useMemo(
    () => countUnclaimedAchievementRewards(evaluatedAchievements),
    [evaluatedAchievements]
  );

  // Detect newly unlocked achievements & celebrate with instant toast
  useEffect(() => {
    if (!hydrated) return;
    const newlyUnlocked = detectNewlyUnlockedAchievements(
      evaluatedAchievements,
      unlockedIdsRef.current
    );
    if (newlyUnlocked.length > 0) {
      const allUnlockedIds = evaluatedAchievements
        .filter((a) => a.unlocked)
        .map((a) => a.def.id);
      unlockedIdsRef.current = allUnlockedIds;
      saveUnlockedAchievementIds(allUnlockedIds);
      newlyUnlocked.slice(0, 2).forEach((item) => {
        toast.success(`解鎖書房成就「${item.def.title}」：${item.def.desc}`);
      });
    }
  }, [hydrated, evaluatedAchievements]);

  const handleOpenAchievements = useCallback((tab: "checkin" | "achievements" = "checkin") => {
    setAchievementsModalTab(tab);
    setShowAchievementsModal(true);
  }, []);

  const handleSelectMascot = useCallback((id: MascotId) => {
    setActiveMascot(id);
    setCompanionStats((prev) => {
      if (prev.mascotsVisited.includes(id)) return prev;
      const next = { ...prev, mascotsVisited: [...prev.mascotsVisited, id] };
      saveCompanionStats(next);
      return next;
    });
    try {
      window.localStorage.setItem("genshu_active_mascot_v1", id);
      window.dispatchEvent(new CustomEvent("genshu:mascot-sync", { detail: id }));
    } catch {
      // ignore
    }
  }, []);

  const handleAddBondXp = useCallback((delta: number, targetMascot: MascotId) => {
    setMascotBondXp((prev) => {
      const beforeXp = prev[targetMascot] ?? 0;
      const afterXp = beforeXp + delta;
      const beforeLv = resolveCompanionBondTier(beforeXp, targetMascot).tier.level;
      const afterTier = resolveCompanionBondTier(afterXp, targetMascot).tier;
      const nextMap: MascotBondXpMap = { ...prev, [targetMascot]: afterXp };
      saveMascotBondXpMap(nextMap);
      if (afterTier.level > beforeLv) {
        const msg =
          MASCOT_LEVEL_UP_QUOTES[targetMascot]?.[afterTier.level] ??
          `恭喜升級至 Lv.${afterTier.level} ${afterTier.title}！`;
        toast.success(msg);
      }
      return nextMap;
    });
  }, []);

  const handleAttemptCompanionInteraction = useCallback(
    (kind: CompanionInteractionKind): boolean => {
      const curr =
        dailyQuotaRef.current.dateKey === dailyBriefing.dateKey
          ? dailyQuotaRef.current
          : loadDailyCompanionQuota(dailyBriefing.dateKey);

      const activeMascotXp = mascotBondXp[activeMascot] ?? 0;
      const effectiveLimits = getEffectiveDailyLimits(
        resolveCompanionBondTier(activeMascotXp, activeMascot).tier.level
      );
      if (curr[kind] >= effectiveLimits[kind]) {
        return false;
      }

      const passiveBonus = activeMascot === "yaoni" && kind === "snack" ? 1 : 0;
      const xpDelta = DAILY_INTERACTION_XP[kind] + passiveBonus;
      const draftQuota: DailyCompanionQuota = {
        ...curr,
        dateKey: dailyBriefing.dateKey,
        [kind]: curr[kind] + 1,
        xpEarnedToday: curr.xpEarnedToday + xpDelta,
      };
      const justCompletedFullDay = !draftQuota.fullDayRecorded && isFullDayRitualComplete(draftQuota);
      const fullDayBonus = justCompletedFullDay ? resolveTrioResonance(mascotBondXp).fullDayBonusXp : 0;
      const totalXpDelta = xpDelta + fullDayBonus;
      const nextQuota: DailyCompanionQuota = justCompletedFullDay
        ? {
            ...draftQuota,
            fullDayRecorded: true,
            xpEarnedToday: draftQuota.xpEarnedToday + fullDayBonus,
          }
        : draftQuota;

      dailyQuotaRef.current = nextQuota;
      setDailyQuota(nextQuota);
      saveDailyCompanionQuota(nextQuota);
      handleAddBondXp(totalXpDelta, activeMascot);
      if (justCompletedFullDay) {
        toast.success(`今日五項靜心都完成了，書房默契 +${fullDayBonus} XP。`);
      }

      setCompanionStats((prev) => {
        const visited = prev.mascotsVisited.includes(activeMascot)
          ? prev.mascotsVisited
          : [...prev.mascotsVisited, activeMascot];
        const next: CompanionInteractionStats = {
          ...prev,
          pets: prev.pets + (kind === "pet" ? 1 : 0),
          snacks: prev.snacks + (kind === "snack" ? 1 : 0),
          jokes: prev.jokes + (kind === "joke" ? 1 : 0),
          slips: prev.slips + (kind === "slip" ? 1 : 0),
          moods: prev.moods + (kind === "mood" ? 1 : 0),
          fullDaysCompleted: prev.fullDaysCompleted + (justCompletedFullDay ? 1 : 0),
          mascotsVisited: visited,
        };
        saveCompanionStats(next);
        return next;
      });
      return true;
    },
    [activeMascot, mascotBondXp, dailyBriefing.dateKey, handleAddBondXp]
  );

  const handleClaimComboBonus = useCallback((): number => {
    const curr =
      dailyQuotaRef.current.dateKey === dailyBriefing.dateKey
        ? dailyQuotaRef.current
        : loadDailyCompanionQuota(dailyBriefing.dateKey);
    if (curr.comboBonusClaimed) return 0;
    const nextQuota: DailyCompanionQuota = {
      ...curr,
      dateKey: dailyBriefing.dateKey,
      comboBonusClaimed: true,
      xpEarnedToday: curr.xpEarnedToday + COMBO_X5_DAILY_BONUS_XP,
    };
    dailyQuotaRef.current = nextQuota;
    setDailyQuota(nextQuota);
    saveDailyCompanionQuota(nextQuota);
    handleAddBondXp(COMBO_X5_DAILY_BONUS_XP, activeMascot);
    return COMBO_X5_DAILY_BONUS_XP;
  }, [activeMascot, dailyBriefing.dateKey, handleAddBondXp]);

  const handleClaimOccasionBonus = useCallback(
    (occasion: MascotOccasionMatch): number => {
      if (occasion.bonusXp <= 0) return 0;
      const curr =
        dailyQuotaRef.current.dateKey === dailyBriefing.dateKey
          ? dailyQuotaRef.current
          : loadDailyCompanionQuota(dailyBriefing.dateKey);
      if (curr.occasionBonusClaimed) return 0;
      const nextQuota: DailyCompanionQuota = {
        ...curr,
        dateKey: dailyBriefing.dateKey,
        occasionBonusClaimed: true,
        xpEarnedToday: curr.xpEarnedToday + occasion.bonusXp,
      };
      dailyQuotaRef.current = nextQuota;
      setDailyQuota(nextQuota);
      saveDailyCompanionQuota(nextQuota);
      handleAddBondXp(occasion.bonusXp, activeMascot);
      setCompanionStats((prev) => {
        const next: CompanionInteractionStats = {
          ...prev,
          birthdaysCelebrated: prev.birthdaysCelebrated + (occasion.kind === "birthday" ? 1 : 0),
          holidaysCelebrated: prev.holidaysCelebrated + (occasion.kind === "holiday" ? 1 : 0),
          solarTermsVisited: prev.solarTermsVisited + (occasion.kind === "solar_term" ? 1 : 0),
          occasionsCelebrated: prev.occasionsCelebrated + 1,
        };
        saveCompanionStats(next);
        return next;
      });
      toast.success(`已收下「${occasion.title}」書房賀禮，默契 +${occasion.bonusXp} XP。`);
      return occasion.bonusXp;
    },
    [activeMascot, dailyBriefing.dateKey, handleAddBondXp]
  );

  const handleTrackCompanionActivity = useCallback(
    (kind: "chat" | "skit" | "talisman" | "pose" | "combo_x5") => {
      setCompanionStats((prev) => {
        const next: CompanionInteractionStats = {
          ...prev,
          chats: prev.chats + (kind === "chat" ? 1 : 0),
          skits: prev.skits + (kind === "skit" ? 1 : 0),
          talismans: prev.talismans + (kind === "talisman" ? 1 : 0),
          posesCycled: prev.posesCycled + (kind === "pose" ? 1 : 0),
          comboTriggers: prev.comboTriggers + (kind === "combo_x5" ? 1 : 0),
        };
        saveCompanionStats(next);
        return next;
      });
    },
    []
  );

  const handleClaimAchievementReward = useCallback(
    (achievementId: string, rewardXp: number) => {
      if (claimedAchievementIds.includes(achievementId)) return;
      const nextClaimed = Array.from(new Set([...claimedAchievementIds, achievementId]));
      setClaimedAchievementIds(nextClaimed);
      saveClaimedAchievementIds(nextClaimed);
      handleAddBondXp(rewardXp, activeMascot);
      toast.success(`已領取成就獎勵 +${rewardXp} XP！`);
    },
    [claimedAchievementIds, activeMascot, handleAddBondXp]
  );

  const handleClaimAllAchievementRewards = useCallback(() => {
    const claimable = evaluatedAchievements.filter((a) => a.unlocked && !a.claimed);
    if (claimable.length === 0) return;
    const totalXp = claimable.reduce((sum, item) => sum + item.def.rewardXp, 0);
    const nextClaimed = Array.from(
      new Set([...claimedAchievementIds, ...claimable.map((item) => item.def.id)])
    );
    setClaimedAchievementIds(nextClaimed);
    saveClaimedAchievementIds(nextClaimed);
    handleAddBondXp(totalXp, activeMascot);
    toast.success(`已一鍵領取 ${claimable.length} 項成就獎勵，共 +${totalXp} XP！`);
  }, [evaluatedAchievements, claimedAchievementIds, activeMascot, handleAddBondXp]);

  const handleCompleteSettlingRitual = useCallback(
    (modeLabel: string, modeId: SettlingModeId) => {
      const key = `genshu_daily_attune_${dailyBriefing.dateKey}`;
      const wasSealed = sealedToday;
      setSealedToday(true);

      const curr =
        dailyQuotaRef.current.dateKey === dailyBriefing.dateKey
          ? dailyQuotaRef.current
          : loadDailyCompanionQuota(dailyBriefing.dateKey);
      const activeMascotXp = mascotBondXp[activeMascot] ?? 0;
      const effectiveLimits = getEffectiveDailyLimits(
        resolveCompanionBondTier(activeMascotXp, activeMascot).tier.level
      );
      const canEarnRitualXp = curr.ritualXp < effectiveLimits.ritualXp;
      const shuheBonus = activeMascot === "shuhe" ? 1 : 0;
      const xpDelta = canEarnRitualXp ? DAILY_INTERACTION_XP.ritual + shuheBonus : 0;

      let justCompletedFullDay = false;
      let nextRitualXpCount = curr.ritualXp;
      if (canEarnRitualXp) {
        const draftQuota: DailyCompanionQuota = {
          ...curr,
          dateKey: dailyBriefing.dateKey,
          ritualXp: curr.ritualXp + 1,
          xpEarnedToday: curr.xpEarnedToday + xpDelta,
        };
        justCompletedFullDay = !draftQuota.fullDayRecorded && isFullDayRitualComplete(draftQuota);
        const fullDayBonus = justCompletedFullDay ? resolveTrioResonance(mascotBondXp).fullDayBonusXp : 0;
        const nextQuota: DailyCompanionQuota = justCompletedFullDay
          ? {
              ...draftQuota,
              fullDayRecorded: true,
              xpEarnedToday: draftQuota.xpEarnedToday + fullDayBonus,
            }
          : draftQuota;
        nextRitualXpCount = nextQuota.ritualXp;
        dailyQuotaRef.current = nextQuota;
        setDailyQuota(nextQuota);
        saveDailyCompanionQuota(nextQuota);
        handleAddBondXp(xpDelta + fullDayBonus, activeMascot);
        if (justCompletedFullDay) {
          toast.success(`今日五項靜心都完成了，書房默契 +${fullDayBonus} XP。`);
        }
      }

      setSettlingLog((prev) =>
        appendSettlingCheckin(prev, {
          dateKey: dailyBriefing.dateKey,
          modeId,
          modeLabel,
          mascotId: activeMascot,
        })
      );

      setCompanionStats((prev) => {
        const visited = prev.mascotsVisited.includes(activeMascot)
          ? prev.mascotsVisited
          : [...prev.mascotsVisited, activeMascot];
        const next: CompanionInteractionStats = {
          ...prev,
          totalRituals: prev.totalRituals + 1,
          woodenFishRituals: prev.woodenFishRituals + (modeId === "wooden-fish" ? 1 : 0),
          breathRituals: prev.breathRituals + (modeId !== "wooden-fish" ? 1 : 0),
          deepBreathRituals: prev.deepBreathRituals + (modeId === "deep-breath" ? 1 : 0),
          fullDaysCompleted: prev.fullDaysCompleted + (justCompletedFullDay ? 1 : 0),
          mascotsVisited: visited,
        };
        saveCompanionStats(next);
        return next;
      });

      try {
        window.localStorage.setItem(key, "1");
        if (!wasSealed) {
          const raw = window.localStorage.getItem("genshu_daily_seal_streak_v1");
          const prev = raw ? JSON.parse(raw) : { lastDate: "", count: 0 };
          const nextCount = prev.lastDate === dailyBriefing.dateKey ? prev.count : (prev.count || 0) + 1;
          setSealStreak(nextCount);
          window.localStorage.setItem(
            "genshu_daily_seal_streak_v1",
            JSON.stringify({ lastDate: dailyBriefing.dateKey, count: nextCount })
          );
        }
      } catch {
        // ignore
      }
      if (canEarnRitualXp) {
        toast.success(`已完成「${modeLabel}」定心記錄 · 默契 +${xpDelta}`);
      } else {
        toast.success(`已完成「${modeLabel}」定心記錄，隨時歡迎回來靜心。`);
      }
    },
    [activeMascot, mascotBondXp, dailyBriefing.dateKey, handleAddBondXp, sealedToday]
  );

  const isNotifActive = notifSettings.enabled && notifPerm === "granted";

  // Auto-dispatch morning horoscope/almanac notification once per day after scheduled morningTime
  // Re-checks on Android/iOS PWA foreground resume (`visibilitychange` / `pageshow`).
  useEffect(() => {
    if (!hydrated || !isNotifActive) return;
    const channels = resolveNotificationChannels(notifSettings);
    if (!channels.horoscope && !channels.almanac) return;

    const tryDispatchMorning = () => {
      const latest = loadDailyReminderSettings();
      if (!latest.enabled || latest.lastMorningNotifiedDateKey === dailyBriefing.dateKey) return;
      const now = new Date();
      const [mh, mm] = (latest.morningTime || "08:00").split(":").map(Number);
      const nowMin = now.getHours() * 60 + now.getMinutes();
      const targetMin = (mh || 8) * 60 + (mm || 0);
      if (nowMin < targetMin) return;

      const copy = buildDailyNotificationCopy(dailyBriefing, resolveNotificationChannels(latest));
      void sendLivingChartPwaNotification({
        title: copy.title,
        body: copy.body,
        tag: copy.tag,
        url: copy.url,
      }).then((sent) => {
        if (sent) {
          saveDailyReminderSettings({
            ...latest,
            lastMorningNotifiedDateKey: dailyBriefing.dateKey,
          });
        }
      });
    };

    tryDispatchMorning();
    const onVisible = () => {
      if (document.visibilityState === "visible") tryDispatchMorning();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", tryDispatchMorning);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", tryDispatchMorning);
    };
  }, [hydrated, isNotifActive, notifSettings, dailyBriefing]);
  const activeBirthSummary = activeForm
    ? `${activeForm.calendarType === "lunar" ? "農" : "陽"} ${activeForm.year}.${String(activeForm.month).padStart(2, "0")}.${String(activeForm.day).padStart(2, "0")}${
        activeForm.unknownTime
          ? ""
          : ` ${String(activeForm.hour).padStart(2, "0")}:${String(activeForm.minute).padStart(2, "0")}`
      }`
    : null;

  const pinnedProfiles = [...savedProfiles]
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
    .slice(0, 4);

  const selectedLayer =
    NAV_GROUPS.find((g) => g.code === activeLayerCode) ?? NAV_GROUPS[0];

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.36, delay, ease: SONG_EASE },
        };

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-10">
        {/* Unified Song-Edition Brand Masthead */}
        <SiteMasthead
          maxWidthClass="max-w-5xl"
          zIndexClass="z-30"
          left={
            <Link href="/home" className="flex items-center min-w-0 shrink-0">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>
          }
          center={
            <nav
              aria-label="桌面精選功能導覽"
              className={`hidden lg:flex ${MASTHEAD_NAV_TRACK_CLASS}`}
            >
              {CORE_STUDIO_QUICK_LINKS.map((navItem) => (
                <Link
                  key={navItem.href}
                  href={navItem.href}
                  className={`${MASTHEAD_NAV_ITEM_BASE} ${MASTHEAD_NAV_ITEM_IDLE}`}
                >
                  {navItem.label}
                </Link>
              ))}
              <span className="h-3.5 w-px bg-[var(--border-subtle)] mx-0.5 shrink-0" aria-hidden="true" />
              <Link
                href="/brand"
                className={`${MASTHEAD_NAV_ITEM_BASE} ${MASTHEAD_NAV_ITEM_IDLE}`}
              >
                品牌
              </Link>
            </nav>
          }
          right={
            <>
              <m.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={handleFocusStudioSearch}
                className="hidden sm:inline-flex min-h-[38px] min-w-[38px] px-2.5 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold items-center justify-center gap-1.5 cursor-pointer transition-colors"
                aria-label="快速搜尋功能"
                title="快速搜尋功能"
              >
                <Search className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                <span>功能快搜</span>
              </m.button>
              <m.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={() => setShowNotifModal(true)}
                className={`relative min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 py-1.5 rounded-[3px] surface-card border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0 ${
                  isNotifActive
                    ? "border-[var(--accent-brand)]/45"
                    : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
                aria-label={isNotifActive ? "管理每日運勢與提醒通知" : "開啟每日星座運勢與黃曆通知"}
                title={isNotifActive ? `已開啟每日通知（晨報 ${notifSettings.morningTime || "08:00"}）` : "設定每日星座運勢與黃曆推播"}
              >
                {isNotifActive ? (
                  <BellRing className="w-3.5 h-3.5 tone-brand" />
                ) : (
                  <Bell className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                )}
                {isNotifActive && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)] shrink-0"
                  />
                )}
              </m.button>

              <AccountStatusPill
                loaded={authSession.loaded}
                user={authSession.user}
                accountHref="/login?returnTo=/home"
                loginHref="/login?returnTo=/home"
                variant="studio"
              />

              <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            </>
          }
        />

        <main
          id="main-content"
          className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-7"
        >
          <PwaInstallBanner />

          {/* 1. Unified Celestial Shichen Hero & Active Profile Card — CIS v7.6 Song Monograph */}
          <m.section
            {...fadeUp(0)}
            className="relative antique-frame archival-corner-frame rounded-[3px] p-5 sm:p-6 overflow-hidden"
          >
            <div className="song-hero-glaze" aria-hidden="true" />
            {/* Bespoke Song-Dynasty Misty Celadon Mountain Horizon Backdrop */}
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/home-study-horizon.jpg"
                alt=""
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className={`w-full h-full object-cover object-right transition-opacity duration-500 ${
                  isYin ? "opacity-[0.12] mix-blend-screen" : "opacity-[0.52]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-card)]/90 via-[var(--bg-card)]/55 to-transparent" />
            </div>
            <SongCornerMarks size="md" className="z-10" />
            <ShichenCelestialHalo />

            <div className="relative z-10 space-y-4">
              {/* Top Shichen & Storage Status Pill Row */}
              <div className="flex items-center justify-between gap-2 text-[11.5px] font-mono tracking-[0.12em] text-[var(--text-muted)]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2 py-0.5 rounded-md pill-brand font-bold shrink-0">
                    {timeMeta.shichen}
                  </span>
                  {timeMeta.dateLabel && <span className="truncate">{timeMeta.dateLabel}</span>}
                  {hydrated && (
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs font-serif-editorial text-[var(--text-secondary)] shrink-0">
                      <span>·</span>
                      <span>{dailyBriefing.lunarDateLabel}</span>
                      <span>·</span>
                      <span>{dailyBriefing.almanac.dayGanZhi}日</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowCloudDialog(true)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer shrink-0"
                >
                  {authSession.authenticated ? (
                    <>
                      <ShieldCheck className="w-3 h-3 tone-jade" />
                      <span>雲端已連</span>
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3 h-3 tone-gold" />
                      <span>本機金庫</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clean Greeting + Shichen-Aware GENSHU Mascot Trio Companion */}
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="font-serif-editorial text-2xl sm:text-[28px] font-bold tracking-[0.03em] text-[var(--text-main)] leading-snug">
                      {activeName ? `${activeName}，${timeMeta.greeting}` : timeMeta.greeting}
                    </h1>
                    <SongVermilionChop char="樞" />
                  </div>
                  <p className="text-xs sm:text-[13px] text-[var(--text-secondary)]">
                    {timeMeta.cue}
                  </p>
                </div>
                <GenshuMascotScene
                  scene={
                    !activeForm
                      ? "home-newcomer"
                      : timeMeta.shichen === "亥時" ||
                        timeMeta.shichen === "子時" ||
                        timeMeta.shichen === "丑時" ||
                        timeMeta.shichen === "寅時"
                      ? "home-night"
                      : timeMeta.shichen === "卯時" ||
                        timeMeta.shichen === "辰時" ||
                        timeMeta.shichen === "巳時"
                      ? "home-morning"
                      : timeMeta.shichen === "午時" || timeMeta.shichen === "未時"
                      ? "home-midday"
                      : "home-dusk"
                  }
                  preferredMascot={activeMascot}
                  size={64}
                  showFloatingBubble={false}
                  onBubbleChange={setHeroMascotWhisper}
                />
              </div>

              {/* Zero-Clip Inline Hero Mascot Whisper Drawer */}
              <AnimatePresence>
                {heroMascotWhisper && (
                  <m.div
                    key={`hero-whisper-${heroMascotWhisper.mascotName}`}
                    role="status"
                    initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, height: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: SONG_EASE }}
                    className="overflow-visible"
                  >
                    <div className="relative rounded-[3px] surface-elevated border border-[var(--accent-brand)]/40 px-3.5 py-2.5 flex items-start justify-between gap-2.5">
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 right-7 w-2.5 h-2.5 rotate-45 bg-[var(--bg-card-elevated)] border-t border-l border-[var(--accent-brand)]/40"
                      />
                      <m.p
                        key={heroMascotWhisper.seq}
                        initial={prefersReduced ? false : { opacity: 0.45, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16, ease: SONG_EASE }}
                        className="relative text-xs font-serif-editorial text-[var(--text-main)] leading-relaxed"
                      >
                        <span className="tone-brand font-bold mr-1">
                          {heroMascotWhisper.mascotName}：
                        </span>
                        <span>{heroMascotWhisper.text}</span>
                      </m.p>
                      <button
                        type="button"
                        onClick={() => setHeroMascotWhisper(null)}
                        aria-label="關閉靈獸對話"
                        className="relative shrink-0 p-0.5 rounded-md text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>

              {/* Quiet Daily One-Liner Divider */}
              {hydrated && dailyBriefing?.headline && (
                <div className="pt-3 border-t border-[var(--accent-gold)]/25 flex items-baseline gap-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-mono tracking-[0.12em] tone-gold font-semibold shrink-0">
                    <span className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-gold)]/80 shrink-0" aria-hidden="true" />
                    <span>{dailyBriefing.focusTag || "今日一句"}</span>
                  </span>
                  <p className="text-xs sm:text-[13px] font-serif-editorial text-[var(--text-main)] leading-relaxed">
                    {dailyBriefing.headline}
                  </p>
                </div>
              )}

              {/* Compact Embedded Active Profile & Primary Action */}
              <m.div
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.14 }}
              >
                <Link
                  href={activeForm ? "/overview" : "/onboarding"}
                  className="flex items-center justify-between gap-3 rounded-[3px] surface-elevated border border-[var(--border-strong)]/70 border-l-2 border-l-[var(--accent-brand)]/75 hover:border-[var(--accent-brand)] px-3.5 py-3 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-[3px] flex items-center justify-center font-serif-editorial font-bold text-sm shrink-0 ${
                        activeForm?.gender === "female"
                          ? "monogram-seal-female"
                          : "monogram-seal-male"
                      }`}
                    >
                      {(activeName || "玄").slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-[13.5px] text-[var(--text-main)] truncate">
                        {activeName || "建立你的專屬命盤"}
                      </div>
                      <div className="text-[11.5px] font-mono text-[var(--text-muted)] leading-snug mt-0.5">
                        {activeBirthSummary || "輸入出生時間，開啟十脈命盤"}
                      </div>
                    </div>
                  </div>

                  <span className="min-h-[36px] px-3.5 py-1.5 rounded-[4px] btn-imperial text-xs font-bold inline-flex items-center gap-1 shrink-0">
                    <span>{activeForm ? "十脈總論" : "開始排盤"}</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </m.div>

              {/* Above-the-Fold 4-Tile Daily Quick-Action Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setShowSettlingModal(true)}
                  className={`min-h-[56px] rounded-[3px] px-3 py-2.5 border text-left transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2.5 cursor-pointer group ${
                    sealedToday
                      ? "pill-jade border-[var(--accent-jade)]/45 hover:opacity-90"
                      : "surface-elevated border-[var(--accent-cinnabar)]/40 hover:border-[var(--accent-cinnabar)]"
                  }`}
                >
                  <span className="w-8 h-8 rounded-[4px] bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <Sparkles className={`w-4 h-4 ${sealedToday ? "tone-jade" : "tone-cinnabar"}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)] truncate">
                      {sealedToday ? "今日已定心" : "今日定心"}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {hydrated && settlingMetrics.currentStreak > 0
                        ? `連續 ${settlingMetrics.currentStreak} 天`
                        : "1 分鐘靜心"}
                    </div>
                  </div>
                </button>

                {[
                  {
                    href: "/tarot",
                    icon: Wand2,
                    useTarotEmblem: true,
                    title: "玄樞塔羅",
                    sub: "今日一牌與占卜",
                    tone: "tone-gold",
                  },
                  {
                    href: "/timing",
                    icon: Calendar,
                    useTarotEmblem: false,
                    title: "今日吉時",
                    sub: "時辰與方位",
                    tone: "tone-brand",
                  },
                  {
                    href: "/living-chart",
                    icon: Activity,
                    useTarotEmblem: false,
                    title: "活盤脈搏",
                    sub: hydrated && emaDaysCount > 0 ? `已記 ${emaDaysCount} 天` : "15 秒打卡",
                    tone: "tone-jade",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-[3px] surface-elevated px-3 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-center gap-2.5 group min-w-0"
                    >
                      {item.useTarotEmblem ? (
                        <BrandEmblem size={32} kiln="tarot" />
                      ) : (
                        <span className="w-8 h-8 rounded-[4px] bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                          <Icon className={`w-4 h-4 ${item.tone}`} />
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors truncate">
                          {item.title}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                          {item.sub}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </m.section>

          <MascotHeroCard activeMascot={activeMascot} onSelectMascot={setActiveMascot} userName={activeName || undefined} xiYong={activeXiYong} dayMasterGan={activeDayMaster?.gan} dayMasterElement={activeDayMaster?.element} />

          {/* 01. Unified Progressive-Disclosure Daily Hub (Briefing | Mascot Companion + Live Sky Strip) */}
          <m.section {...fadeUp(0.04)} id="daily-hub" aria-label="今日中樞" className="space-y-3 scroll-mt-20">
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold tone-gold tracking-[0.14em]">01</span>
                <span className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/75 shrink-0" aria-hidden="true" />
                <h2 className="font-serif-editorial text-[15px] font-bold text-[var(--text-main)] tracking-[0.04em]">
                  今日中樞
                </h2>
                <SongVermilionChop char="運" />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!showBothDaily && (
                  <div
                    role="tablist"
                    aria-label="今日中樞切換"
                    className="inline-flex flex-wrap items-center gap-1 p-0.5 rounded-[3px] surface-elevated border border-[var(--border-subtle)]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={dailyHubTab === "briefing"}
                      onClick={() => setDailyHubTab("briefing")}
                      className={`relative px-2.5 py-1 rounded-[10px] text-xs font-serif-editorial font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        dailyHubTab === "briefing"
                          ? "text-[var(--text-main)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {dailyHubTab === "briefing" && (
                        <m.span
                          layoutId="home-daily-hub-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-[10px] bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>氣運與黃曆</span>
                        {hydrated && (
                          <span className="text-[11.5px] font-mono tone-gold">
                            {dailyBriefing.almanac.dayGanZhi}日
                          </span>
                        )}
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={dailyHubTab === "companion"}
                      onClick={() => setDailyHubTab("companion")}
                      className={`relative px-2.5 py-1 rounded-[10px] text-xs font-serif-editorial font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        dailyHubTab === "companion"
                          ? "text-[var(--text-main)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {dailyHubTab === "companion" && (
                        <m.span
                          layoutId="home-daily-hub-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-[10px] bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>靈獸陪伴閣</span>
                        <span className="text-[11.5px] font-mono tone-brand">
                          {GENSHU_MASCOT_TRIO[activeMascot].nameZh}
                        </span>
                      </span>
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowBothDaily((v) => !v)}
                  className="text-[11.5px] font-semibold text-[var(--text-muted)] hover:text-[var(--accent-brand)] inline-flex items-center gap-1 px-2 py-1 rounded-[4px] surface-card border border-[var(--border-subtle)] cursor-pointer transition-colors"
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span>{showBothDaily ? "單區聚焦" : "雙區展開"}</span>
                </button>
              </div>
            </div>

            {showBothDaily ? (
              <div className="space-y-4">
                <DailyBriefingCard
                  briefing={dailyBriefing}
                  selectedSignId={selectedSignId}
                  natalSignId={natalSignId}
                  onSelectSign={(id) => {
                    setSelectedSignId(id);
                    setHasCustomSign(true);
                  }}
                  notificationEnabled={isNotifActive}
                  morningTime={notifSettings.morningTime || "08:00"}
                  onOpenNotifications={() => setShowNotifModal(true)}
                  sealedTodayOverride={sealedToday}
                  onOpenSettlingRitual={() => setShowSettlingModal(true)}
                />
                <div id="spirit-sanctuary" className="scroll-mt-20">
                <CompanionDockCard
                  activeMascot={activeMascot}
                  onSelectMascot={handleSelectMascot}
                  mascotBondXp={mascotBondXp}
                  dailyQuota={dailyQuota}
                  streakCount={settlingMetrics.currentStreak}
                  sealedToday={sealedToday}
                  onOpenSettlingRitual={() => setShowSettlingModal(true)}
                  onOpenAchievements={handleOpenAchievements}
                  onAttemptInteraction={handleAttemptCompanionInteraction}
                  onClaimComboBonus={handleClaimComboBonus}
                  recent7Days={recent7Days}
                  unlockedAchievementCount={unlockedAchievementCount}
                  totalAchievementCount={evaluatedAchievements.length}
                  unclaimedAchievementCount={unclaimedRewards.count}
                  activeName={activeName || undefined}
                  activeBirth={activeBirth}
                  daysSinceLastVisit={daysSinceLastVisit}
                  onClaimOccasionBonus={handleClaimOccasionBonus}
                  onTrackCompanionActivity={handleTrackCompanionActivity}
                />
                </div>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {dailyHubTab === "briefing" ? (
                  <m.div
                    key="daily-briefing-pane"
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: SONG_EASE }}
                  >
                    <DailyBriefingCard
                      briefing={dailyBriefing}
                      selectedSignId={selectedSignId}
                      natalSignId={natalSignId}
                      onSelectSign={(id) => {
                        setSelectedSignId(id);
                        setHasCustomSign(true);
                      }}
                      notificationEnabled={isNotifActive}
                      morningTime={notifSettings.morningTime || "08:00"}
                      onOpenNotifications={() => setShowNotifModal(true)}
                      sealedTodayOverride={sealedToday}
                      onOpenSettlingRitual={() => setShowSettlingModal(true)}
                    />
                  </m.div>
                ) : (
                  <m.div
                    key="daily-companion-pane"
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: SONG_EASE }}
                  >
                    <CompanionDockCard
                      activeMascot={activeMascot}
                      onSelectMascot={handleSelectMascot}
                      mascotBondXp={mascotBondXp}
                      dailyQuota={dailyQuota}
                      streakCount={settlingMetrics.currentStreak}
                      sealedToday={sealedToday}
                      onOpenSettlingRitual={() => setShowSettlingModal(true)}
                      onOpenAchievements={handleOpenAchievements}
                      onAttemptInteraction={handleAttemptCompanionInteraction}
                      onClaimComboBonus={handleClaimComboBonus}
                      recent7Days={recent7Days}
                      unlockedAchievementCount={unlockedAchievementCount}
                      totalAchievementCount={evaluatedAchievements.length}
                      unclaimedAchievementCount={unclaimedRewards.count}
                      activeName={activeName || undefined}
                      activeBirth={activeBirth}
                      daysSinceLastVisit={daysSinceLastVisit}
                      onClaimOccasionBonus={handleClaimOccasionBonus}
                      onTrackCompanionActivity={handleTrackCompanionActivity}
                    />
                  </m.div>
                )}
              </AnimatePresence>
            )}

            <HomeLiveSkyStrip />
          </m.section>

          {/* 02. Core Flagship Studios & Personal Shelf (Responsive 2-Column Pairing) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold tone-gold tracking-[0.14em]">02</span>
                <span className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/75 shrink-0" aria-hidden="true" />
                <h2 className="font-serif-editorial text-[15px] font-bold text-[var(--text-main)] tracking-[0.04em]">
                  核心功能與書房紀錄
                </h2>
                <SongVermilionChop char="藏" />
              </div>
              <Link
                href="/cross"
                className="text-[11.5px] font-semibold tone-brand hover:underline inline-flex items-center gap-0.5"
              >
                <span>十脈對照</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          {/* 3. Four-Kiln Signature Grid (2×2 Balanced Flagship Cards) */}
          <m.section {...fadeUp(0.08)} aria-label="四大功能">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {FLAGSHIP_TILES.map((tile) => (
                <m.div
                  key={tile.href}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                >
                  <Link
                    href={tile.href}
                    className="relative overflow-hidden h-full surface-card rounded-[3px] p-3.5 sm:p-4 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 transition-colors duration-200 flex flex-col justify-between gap-3 group"
                  >
                    <SongCornerMarks size="sm" />
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <span className="inline-flex items-center justify-center rounded-full p-1 border border-[var(--accent-gold)]/30 bg-[var(--bg-card-elevated)]/65">
                        <BrandEmblem size={30} kiln={tile.kiln} />
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div>
                      <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors">
                        {tile.title}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] mt-0.5">
                        {tile.sub}
                      </div>
                    </div>
                  </Link>
                </m.div>
              ))}
            </div>
          </m.section>

            </div>
          {/* 4. Unified Personal Shelf (Animated Segmented Switcher: 收藏命造 | 近期日誌) */}
          <m.section
            {...fadeUp(0.16)}
            className="relative overflow-hidden lg:col-span-5 antique-frame rounded-[3px] p-4 sm:p-5 space-y-3.5"
          >
            <SongCornerMarks size="sm" />
            <div className="flex items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="我的書房紀錄"
                className="inline-grid grid-cols-2 p-0.5 rounded-[3px] surface-elevated border border-[var(--border-subtle)]"
              >
                {[
                  {
                    id: "profiles" as const,
                    label: "命造",
                    count: hydrated ? savedProfiles.length : 0,
                    icon: Star,
                  },
                  {
                    id: "logs" as const,
                    label: "日誌",
                    count: hydrated ? recentLogs.length : 0,
                    icon: BookOpen,
                  },
                ].map((tab) => {
                  const active = shelfTab === tab.id;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setShelfTab(tab.id)}
                      className={`relative px-3 py-1.5 rounded-[10px] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        active ? "text-[var(--text-main)]" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="home-shelf-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-[10px] bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1">
                        <Icon className="w-3.5 h-3.5 tone-brand" />
                        <span>{tab.label}</span>
                        {tab.count > 0 && (
                          <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                            {tab.count}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {shelfTab === "profiles" ? (
                <div className="flex items-center gap-3">
                  {activeForm && (
                    <Link
                      href="/onboarding"
                      className="text-[11.5px] font-semibold tone-gold hover:underline"
                    >
                      新增命造
                    </Link>
                  )}
                  <Link
                    href="/overview"
                    className="text-[11.5px] font-semibold tone-brand hover:underline"
                  >
                    管理
                  </Link>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCloudDialog(true)}
                  className="text-[11.5px] font-semibold tone-brand hover:underline cursor-pointer"
                >
                  備份
                </button>
              )}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {shelfTab === "profiles" ? (
                <m.div
                  key="profiles"
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: SONG_EASE }}
                >
                  {pinnedProfiles.length === 0 ? (
                    activeForm ? (
                      <Link
                        href="/onboarding"
                        className="flex items-center justify-between gap-3 rounded-[3px] reading-well border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] px-3.5 py-3 transition-colors group"
                      >
                        <span className="text-xs text-[var(--text-muted)]">
                          尚未釘選親友檔案，可隨時新增
                        </span>
                        <span className="text-xs font-bold tone-brand inline-flex items-center gap-0.5 shrink-0">
                          新增
                          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3 rounded-[3px] reading-well border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]">
                        <GenshuMascotScene scene="home-empty-shelf" size={46} bubbleAlign="left" />
                        <span>建立個人或親友檔案後，會自動收錄於此，方便隨時切換對照。</span>
                      </div>
                    )
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pinnedProfiles.map((p) => (
                        <m.button
                          key={p.id}
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                          onClick={() => handleQuickSwitchProfile(p)}
                          className="text-left rounded-[3px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-colors"
                        >
                          <span
                            className={`w-8 h-8 rounded-[4px] flex items-center justify-center font-serif-editorial font-bold text-xs shrink-0 ${
                              p.gender === "female"
                                ? "monogram-seal-female"
                                : "monogram-seal-male"
                            }`}
                          >
                            {(p.name || "緣").slice(0, 1)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-[var(--text-main)] truncate">
                              {p.name}
                            </div>
                            <div className="text-xs font-mono text-[var(--text-muted)] truncate">
                              {p.date} · {p.tag || "本人"}
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                        </m.button>
                      ))}
                    </div>
                  )}
                </m.div>
              ) : (
                <m.div
                  key="logs"
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: SONG_EASE }}
                >
                  {recentLogs.length === 0 ? (
                    <div className="flex items-center justify-between gap-2 rounded-[3px] reading-well border border-[var(--border-subtle)] px-3.5 py-3 text-xs">
                      <span className="text-[var(--text-muted)]">尚無近期占卜紀錄</span>
                      <div className="flex items-center gap-3 font-bold shrink-0">
                        <Link href="/tarot" className="tone-brand hover:underline">
                          塔羅
                        </Link>
                        <Link href="/runes" className="tone-gold hover:underline">
                          盧恩
                        </Link>
                        <Link href="/liuyao" className="text-[var(--text-main)] hover:underline">
                          六爻
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {recentLogs.map((log) => (
                        <Link
                          key={log.id}
                          href={
                            log.kind === "tarot"
                              ? "/tarot"
                              : log.kind === "runes"
                              ? "/runes"
                              : "/liuyao"
                          }
                          className="flex items-center justify-between gap-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] px-3 py-2.5 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[var(--text-main)] truncate">
                              {log.title}
                            </div>
                            <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                              {log.question || log.summary}
                            </div>
                          </div>
                          <span className="text-[11.5px] font-mono text-[var(--text-muted)] shrink-0">
                            {log.createdAt}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </m.div>
              )}
            </AnimatePresence>
          </m.section>

          </div>
          </div>

          {/* 5. Interactive 6-Layer Studio Index + Instant 20-Studio Filter (Zero Scroll Wall) */}
          <m.section ref={studioSectionRef} {...fadeUp(0.21)} className="space-y-3 scroll-mt-20">
            <div className="flex items-center justify-between px-0.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold tone-gold tracking-[0.14em]">03</span>
                <span className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/75 shrink-0" aria-hidden="true" />
                <h2 className="font-serif-editorial text-[15px] font-bold text-[var(--text-main)] tracking-[0.04em]">
                  二十個功能直達
                </h2>
                <SongVermilionChop char="卷" />
              </div>
              <button
                type="button"
                onClick={() => setShowAllLayers((v) => !v)}
                className="text-[11.5px] font-semibold text-[var(--text-muted)] hover:text-[var(--accent-brand)] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Grid2x2 className="w-3.5 h-3.5" />
                <span>{showAllLayers ? "分層收合" : "展開全部"}</span>
              </button>
            </div>

            {/* Inline 20-Studio Quick Search Bar */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={studioSearchRef}
                type="search"
                value={studioQuery}
                onChange={(e) => setStudioQuery(e.target.value)}
                placeholder="搜尋功能（八字、紫微、水逆、塔羅、合盤…）"
                aria-label="搜尋功能"
                className="w-full min-h-[40px] pl-9 pr-9 py-2 rounded-[3px] surface-card border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)] transition-colors"
              />
              {studioQuery && (
                <button
                  type="button"
                  onClick={() => setStudioQuery("")}
                  aria-label="清除搜尋字詞"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {normalizedStudioQuery ? (
              filteredStudioItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {filteredStudioItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.key}
                        href={getPathForTab(item.key)}
                        className="surface-card rounded-[3px] px-3.5 py-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-start justify-between gap-2.5 group"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-[4px] surface-elevated border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4 tone-brand" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate transition-colors">
                              {item.label}
                            </div>
                            <div className="text-[11.5px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0 mt-1" />
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-[3px] reading-well border border-[var(--border-subtle)] px-4 py-3 text-xs text-[var(--text-muted)] flex items-center justify-between gap-2">
                  <span>找不到符合「{studioQuery}」的功能，試試八字、紫微、塔羅或合盤。</span>
                  <button
                    type="button"
                    onClick={() => setStudioQuery("")}
                    className="font-bold tone-brand hover:underline shrink-0 cursor-pointer"
                  >
                    重設
                  </button>
                </div>
              )
            ) : !showAllLayers ? (
              <div className="space-y-3">
                {/* 6-Layer Wrapped Grid (Zero Horizontal Scroll) */}
                <div
                  role="tablist"
                  aria-label="功能分類"
                  className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
                >
                  {NAV_GROUPS.map((group) => {
                    const active = group.code === activeLayerCode;
                    return (
                      <button
                        key={group.code}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveLayerCode(group.code)}
                        className={`relative min-h-[38px] px-2 py-1.5 rounded-[3px] text-xs font-semibold cursor-pointer transition-colors border ${
                          active
                            ? "border-[var(--accent-brand)]/55 text-[var(--text-main)]"
                            : "border-[var(--border-subtle)] surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="home-layer-pill"
                            transition={{ type: "spring", stiffness: 460, damping: 34 }}
                            className="absolute inset-0 rounded-[3px] surface-elevated"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center justify-center gap-1">
                          <span className="font-mono text-[11.5px] tone-gold">{group.code}</span>
                          <span>{LAYER_SHORT_LABELS[group.code] ?? group.group.slice(0, 2)}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Layer Tiles */}
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={selectedLayer.code}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: SONG_EASE }}
                    className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                  >
                    {selectedLayer.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <m.div
                          key={item.key}
                          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        >
                          <Link
                            href={getPathForTab(item.key)}
                            className="h-full surface-card rounded-[3px] px-3.5 py-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-center justify-between gap-2 group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-[4px] surface-elevated border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                                <Icon className="w-3.5 h-3.5 tone-brand" />
                              </span>
                              <span className="text-xs font-bold text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate transition-colors">
                                {item.label}
                              </span>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </m.div>
                      );
                    })}
                  </m.div>
                </AnimatePresence>
              </div>
            ) : (
              <m.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {NAV_GROUPS.map((group) => (
                  <div
                    key={group.code}
                    className="relative overflow-hidden surface-card rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex items-center gap-2 pb-1.5 border-b border-[var(--border-subtle)]/70">
                      <span className="font-mono text-[11.5px] font-bold tone-gold">
                        {group.code}
                      </span>
                      <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                        {LAYER_SHORT_LABELS[group.code] ?? group.group}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.key}
                            href={getPathForTab(item.key)}
                            className="flex items-center gap-2 px-2.5 py-2 rounded-[4px] hover:bg-[var(--bg-card-elevated)] transition-colors group"
                          >
                            <Icon className="w-3.5 h-3.5 tone-brand shrink-0" />
                            <span className="text-xs font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate">
                              {item.label}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </m.div>
            )}
          </m.section>

          {/* Whisper-Quiet Legal Footer */}
          <footer className="pt-3 space-y-3.5">
            <SongColophonRule compact />
            <div className="text-[11.5px] text-[var(--text-muted)] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
            <span>僅供自我覺察與文化參考</span>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/" className="hover:text-[var(--text-main)] transition-colors">
                產品介紹
              </Link>
              <Link href="/brand" className="hover:text-[var(--text-main)] transition-colors">
                品牌介紹
              </Link>
              <Link href="/privacy" className="hover:text-[var(--text-main)] transition-colors">
                隱私
              </Link>
              <Link href="/terms" className="hover:text-[var(--text-main)] transition-colors">
                條款
              </Link>
              <Link href="/support" className="hover:text-[var(--text-main)] transition-colors">
                支援
              </Link>
            </div>
                      </div>
          </footer>
        </main>

        {/* Unified Song-Edition Mobile Bottom Dock (Identical across APP Home & all 20 Studio Pages) */}
        <MobileBottomNav
          activeTab="home"
          onChange={handleNavigateStudioTab}
          onOpenCommandPalette={handleFocusStudioSearch}
          onToggleTheme={handleToggleTheme}
          isYin={isYin}
        />

        {showCloudDialog && (
          <AccountCloudDialog
            open={showCloudDialog}
            onClose={() => setShowCloudDialog(false)}
            session={authSession}
            onRefreshSession={refreshAuthSession}
            onVaultRestored={() => void refreshLocalState()}
          />
        )}

        <MindSettlingRitualModal
          open={showSettlingModal}
          onClose={() => setShowSettlingModal(false)}
          onComplete={handleCompleteSettlingRitual}
          onOpenAchievements={() => handleOpenAchievements("checkin")}
          companionId={activeMascot}
          streakCount={settlingMetrics.currentStreak}
          sealedToday={sealedToday}
        />

        <SettlingAchievementsModal
          open={showAchievementsModal}
          onClose={() => setShowAchievementsModal(false)}
          todayKey={dailyBriefing.dateKey}
          log={settlingLog}
          metrics={settlingMetrics}
          achievements={evaluatedAchievements}
          dailyQuota={dailyQuota}
          bondXp={bondXp}
          sealedToday={sealedToday}
          onStartSettlingRitual={() => setShowSettlingModal(true)}
          initialTab={achievementsModalTab}
          activeMascotName={GENSHU_MASCOT_TRIO[activeMascot]?.nameZh}
          onClaimAchievementReward={handleClaimAchievementReward}
          onClaimAllAchievementRewards={handleClaimAllAchievementRewards}
        />

        {showNotifModal && (
          <PwaNotificationCenterModal
            open={showNotifModal}
            onClose={() => setShowNotifModal(false)}
            briefing={dailyBriefing}
            onSettingsChange={(next, perm) => {
              setNotifSettings(next);
              setNotifPerm(perm);
            }}
          />
        )}

      </div>
    </div>
  );
}
