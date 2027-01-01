"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  Bell,
  BellRing,
  BookOpen,
  ChevronRight,
  Search,
  Star,
} from "lucide-react";
import { BrandLockup, SongColophonRule } from "@/components/common/BrandEmblem";
import { GenshuHallIcon, getHallIconByRoute } from "@/components/brand/GenshuHallIcons";
import { MascotHeroCard } from "@/components/home/MascotHeroCard";
import { HomeEditorialShowcaseSection } from "@/components/home/HomeEditorialShowcaseSection";
import { HomeStudioDirectorySection } from "@/components/home/HomeStudioDirectorySection";
import { useHomeGreeting } from "@/components/home/useHomeGreeting";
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
  bootstrapVaultDB,
  idbListDivinationLogs,
  readStorage,
  writeStorage,
  type UnifiedDivinationLog,
  applySavedTheme,
  writeThemeMode,
} from "@/lib/storage";
import type { BirthFormState, SavedProfileItem } from "@/components/common/BirthProfileForm";
import { AccountStatusPill } from "@/components/common/AccountStatusPill";
import { useAuthSession } from "@/lib/useAuthSession";
import { markAppHomeSession } from "@/lib/useIsStandalonePwa";
import { DailyBriefingCard } from "@/components/home/DailyBriefingCard";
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
      <div className="h-56 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] skeleton-shimmer" />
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
  const { seasonal: homeSeasonal, shichen: timeMeta } = useHomeGreeting();

  const [activeForm, setActiveForm] = useState<BirthFormState | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<SavedProfileItem[]>([]);
  const [recentLogs, setRecentLogs] = useState<UnifiedDivinationLog[]>([]);
  const [emaDaysCount, setEmaDaysCount] = useState(0);

  const [dailyHubTab, setDailyHubTab] = useState<"briefing" | "companion">("briefing");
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

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.36, delay, ease: SONG_EASE },
        };

  return (
    <div className={isYin ? "theme-ink min-h-[100svh]" : "min-h-[100svh]"}>
      <div className="min-h-[100svh] flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip pb-[calc(8.25rem+env(safe-area-inset-bottom))] md:pb-10">
        {/* Unified Song-Edition Brand Masthead */}
        <SiteMasthead
          maxWidthClass="max-w-6xl"
          zIndexClass="z-30"
          left={
            <Link href="/home" className="flex min-h-[40px] items-center min-w-0 shrink-0 touch-manipulation">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>
          }
          center={
            <nav
              aria-label="桌面精選工具導覽"
              className={`hidden xl:flex ${MASTHEAD_NAV_TRACK_CLASS}`}
            >
              {CORE_STUDIO_QUICK_LINKS.map((navItem) => {
                const hallId = getHallIconByRoute(navItem.href);
                return (
                  <Link
                    key={navItem.href}
                    href={navItem.href}
                    className={`${MASTHEAD_NAV_ITEM_BASE} ${MASTHEAD_NAV_ITEM_IDLE}`}
                  >
                    {hallId && <GenshuHallIcon id={hallId} size={18} className="shrink-0" decorative />}
                    <span>{navItem.label}</span>
                  </Link>
                );
              })}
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
                className="hidden sm:inline-flex min-h-[40px] min-w-[38px] px-2.5 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold items-center justify-center gap-1.5 cursor-pointer transition-colors"
                aria-label="快速搜尋功能"
                title="快速搜尋功能"
              >
                <Search className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                <span>工具快搜</span>
              </m.button>
              <m.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={() => setShowNotifModal(true)}
                className={`relative min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 py-1.5 rounded-xl surface-card border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0 ${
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
          className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6 sm:space-y-7"
        >
          <PwaInstallBanner />

          {/* Preserved 0e06892 MascotHeroCard (4:5 artwork + refined editorial greeting) */}
          <m.div {...fadeUp(0)}>
            <MascotHeroCard
              seasonal={homeSeasonal}
              activeMascot={activeMascot}
              onSelectMascot={setActiveMascot}
              userName={activeName || undefined}
              shichenLabel={timeMeta.shichen}
              lunarDateLabel={hydrated ? dailyBriefing.lunarDateLabel : undefined}
              dayGanZhi={hydrated ? dailyBriefing.almanac.dayGanZhi : undefined}
              halo={<ShichenCelestialHalo />}
              onOpenDaily={() => {
                setDailyHubTab("briefing");
                window.requestAnimationFrame(() =>
                  document.getElementById("daily-hub")?.scrollIntoView({
                    behavior: prefersReduced ? "auto" : "smooth",
                    block: "start",
                  })
                );
              }}
              onOpenCompanion={() => {
                setDailyHubTab("companion");
                window.requestAnimationFrame(() =>
                  document.getElementById("daily-hub")?.scrollIntoView({
                    behavior: prefersReduced ? "auto" : "smooth",
                    block: "start",
                  })
                );
              }}
            />
          </m.div>

          {/* Zone A & Zone B: Minimalist Ribbon + 3-Column Feature Showcase + Ritual/Intent Bar */}
          <m.div {...fadeUp(0.05)}>
            <HomeEditorialShowcaseSection
              shichenLabel={timeMeta.shichen}
              dayGanZhi={hydrated ? dailyBriefing.almanac.dayGanZhi : undefined}
              dailyBriefing={dailyBriefing}
              hydrated={hydrated}
              isAuthenticated={authSession.authenticated}
              onOpenCloudDialog={() => setShowCloudDialog(true)}
              activeName={activeName}
              activeBirthSummary={activeBirthSummary || ""}
              activeGender={activeForm?.gender}
              hasActiveForm={Boolean(activeForm)}
              sealedToday={sealedToday}
              settlingStreak={settlingMetrics.currentStreak}
              emaDaysCount={emaDaysCount}
              onOpenSettlingModal={() => setShowSettlingModal(true)}
            />
          </m.div>

          {/* Zone C: Dual-Column Modern Dashboard (Daily Hub + Sticky Study Card) */}
          <m.section
            {...fadeUp(0.1)}
            id="daily-hub"
            aria-label="今日中樞與我的書房"
            className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
          >
            {/* Left 8 cols: Today's Hub */}
            <div className="lg:col-span-8 space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                <h2 className="font-serif-editorial text-base font-medium text-[var(--text-main)] tracking-[0.02em]">
                  今日中樞
                </h2>

                <div
                  role="tablist"
                  aria-label="今日中樞切換"
                  className="inline-flex flex-wrap items-center gap-1 p-0.5 rounded-lg surface-elevated border border-[var(--border-subtle)]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={dailyHubTab === "briefing"}
                    onClick={() => setDailyHubTab("briefing")}
                    className={`relative min-h-[40px] px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
                      dailyHubTab === "briefing"
                        ? "text-[var(--text-main)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {dailyHubTab === "briefing" && (
                      <m.span
                        layoutId="home-daily-hub-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>氣運與黃曆</span>
                      {hydrated && (
                        <span className="text-[length:var(--type-meta)] font-mono tone-gold">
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
                    className={`relative min-h-[40px] px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
                      dailyHubTab === "companion"
                        ? "text-[var(--text-main)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {dailyHubTab === "companion" && (
                      <m.span
                        layoutId="home-daily-hub-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>靈獸陪伴閣</span>
                      <span className="text-[length:var(--type-meta)] font-mono tone-brand">
                        {GENSHU_MASCOT_TRIO[activeMascot].nameZh}
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {dailyHubTab === "briefing" ? (
                  <m.div
                    key="daily-briefing-pane"
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: SONG_EASE }}
                    className="space-y-3"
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
                      isDefaultSign={!natalSignId && !hasCustomSign}
                      onOpenSettlingRitual={() => setShowSettlingModal(true)}
                    />
                    <HomeLiveSkyStrip />
                  </m.div>
                ) : (
                  <m.div
                    key="daily-companion-pane"
                    id="spirit-sanctuary"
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
            </div>

            {/* Right 4 cols: Modern Clean Study Card (Saved Profiles | Recent Logs) */}
            <aside
              aria-label="我的書房"
              className="lg:col-span-4 lg:sticky lg:top-20 rounded-lg surface-card border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif-editorial text-base font-medium text-[var(--text-main)]">
                  我的書房
                </h2>
                {shelfTab === "profiles" ? (
                  <div className="flex items-center gap-2.5 text-xs">
                    {activeForm && (
                      <Link
                        href="/onboarding"
                        className="min-h-[40px] inline-flex items-center font-medium tone-gold hover:underline"
                      >
                        新增命造
                      </Link>
                    )}
                    <Link
                      href="/overview"
                      className="min-h-[40px] inline-flex items-center font-medium text-[var(--accent-brand)] hover:underline"
                    >
                      管理
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowCloudDialog(true)}
                    className="min-h-[40px] inline-flex items-center text-xs font-medium text-[var(--accent-brand)] hover:underline cursor-pointer"
                  >
                    備份
                  </button>
                )}
              </div>

              <div
                role="tablist"
                aria-label="我的書房紀錄"
                className="grid grid-cols-2 p-0.5 rounded-lg surface-elevated border border-[var(--border-subtle)]"
              >
                {[
                  {
                    id: "profiles" as const,
                    label: "收藏命造",
                    count: hydrated ? savedProfiles.length : 0,
                    icon: Star,
                  },
                  {
                    id: "logs" as const,
                    label: "近期日誌",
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
                      className={`relative min-h-[40px] px-2.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
                        active ? "text-[var(--text-main)]" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="home-shelf-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1 whitespace-nowrap">
                        <Icon className="w-3.5 h-3.5 tone-brand" />
                        <span>{tab.label}</span>
                        {tab.count > 0 && (
                          <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                            {tab.count}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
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
                      <div className="rounded-lg bg-[var(--bg-card-elevated)]/60 border border-[var(--border-subtle)] px-3.5 py-3.5 text-xs space-y-2.5">
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          {activeForm
                            ? "還沒有釘選的人，把最常惦記的那位放前面。"
                            : "建立個人或親友檔案後，會自動收錄於此，方便隨時切換對照。"}
                        </p>
                        <Link
                          href="/onboarding"
                          className="min-h-[40px] px-3 rounded-full bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] text-xs font-medium inline-flex items-center gap-1 hover:opacity-90 transition-opacity"
                        >
                          <span>新增命造</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {pinnedProfiles.map((p) => (
                          <m.button
                            key={p.id}
                            type="button"
                            whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                            onClick={() => handleQuickSwitchProfile(p)}
                            className="w-full min-h-[52px] text-left rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 px-3 py-2 flex items-center gap-2.5 cursor-pointer transition-colors"
                          >
                            <span
                              className={`w-8 h-8 rounded-full flex items-center justify-center font-serif-editorial font-medium text-xs shrink-0 ${
                                p.gender === "female"
                                  ? "monogram-seal-female"
                                  : "monogram-seal-male"
                              }`}
                            >
                              {(p.name || "緣").slice(0, 1)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-medium text-[var(--text-main)] truncate">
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
                      <div className="rounded-lg bg-[var(--bg-card-elevated)]/60 border border-[var(--border-subtle)] px-3.5 py-3.5 text-xs space-y-2.5">
                        <p className="text-[var(--text-muted)]">尚無近期占卜紀錄</p>
                        <div className="flex flex-wrap items-center gap-2 font-medium">
                          <Link
                            href="/tarot"
                            className="min-h-[40px] px-3 rounded-full bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] inline-flex items-center"
                          >
                            塔羅
                          </Link>
                          <Link
                            href="/runes"
                            className="min-h-[40px] px-3 rounded-full pill-gold inline-flex items-center"
                          >
                            盧恩
                          </Link>
                          <Link
                            href="/liuyao"
                            className="min-h-[40px] px-3 rounded-full surface-card border border-[var(--border-subtle)] text-[var(--text-main)] inline-flex items-center"
                          >
                            六爻
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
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
                            className="flex min-h-[52px] items-center justify-between gap-2 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 px-3 py-2 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-[var(--text-main)] truncate">
                                {log.title}
                              </div>
                              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] truncate">
                                {log.question || log.summary}
                              </div>
                            </div>
                            <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                              {log.createdAt}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </m.div>
                )}
              </AnimatePresence>
            </aside>
          </m.section>

          {/* Zone D: Modern Clean 20-Studio Directory */}
          <m.div {...fadeUp(0.15)}>
            <HomeStudioDirectorySection
              sectionRef={studioSectionRef}
              searchRef={studioSearchRef}
              studioQuery={studioQuery}
              onChangeQuery={setStudioQuery}
              showAllLayers={showAllLayers}
              onToggleShowAll={() => setShowAllLayers((v) => !v)}
              activeLayerCode={activeLayerCode}
              onSelectLayerCode={setActiveLayerCode}
              filteredStudioItems={filteredStudioItems}
            />
          </m.div>

          {/* Whisper-Quiet Legal Footer */}
          <footer className="pt-1 space-y-2.5">
            <SongColophonRule compact />
            <div className="text-[length:var(--type-body)] text-[var(--text-muted)] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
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
