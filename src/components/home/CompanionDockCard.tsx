"use client";

import { SongCornerMarks } from "@/components/common/EditorialPrimitives";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useAnimationControls, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Gift,
  MessageCircle,
  HelpCircle,
  Lock,
  MessageSquare,
  ScrollText,
  Shield,
  Smile,
  Sparkles,
  Star,
  Wind,
} from "lucide-react";
import {
  GENSHU_MASCOT_TRIO,
  MASCOT_POKE_BANTER,
  type MascotId,
  type MascotPoseKey,
} from "@/lib/mascot/genshuTrioProfile";
import {
  COMPANION_MOOD_OPTIONS,
  MASCOT_BLESSING_TALISMANS,
  MASCOT_COMBO_REACTIONS,
  MASCOT_FAVORITE_SNACK,
  MASCOT_INDIVIDUAL_TIERS,
  MASCOT_JOKES_AND_ABSURD,
  MASCOT_LEVEL_FIVE_WHISPERS,
  MASCOT_CHAT_DIALOGUES,
  MASCOT_MOOD_RESPONSES,
  MASCOT_PET_REACTIONS,
  MASCOT_QUOTA_FULL_LINES,
  MASCOT_SHICHEN_WHISPERS,
  MASCOT_SNACK_REACTIONS,
  STUDY_FORTUNE_SLIPS,
  TRIO_SKIT_DIALOGUES,
  XUANHU_SLIP_BONUS_NOTES,
  resolveCompanionBondTier,
  resolveShichenPeriod,
  type CompanionMoodId,
  type CompanionQuotaKind,
  type MascotBlessingTalisman,
  type StudyFortuneSlip,
  type TrioSkitCategory,
  type TrioSkitDialogue,
} from "@/lib/mascot/mascotCompanionBank";
import {
  resolveActiveMascotOccasion,
  type MascotOccasionBirthInfo,
  type MascotOccasionMatch,
} from "@/lib/mascot/mascotOccasionBank";
import {
  DAILY_INTERACTION_XP,
  getEffectiveDailyLimits,
  getEffectiveMaxDailyBondXp,
  getRemainingQuota,
  isFullDayRitualComplete,
  resolveCompanionVitality,
  resolveTrioResonance,
  type CalendarStampDay,
  type DailyCompanionQuota,
  type MascotBondXpMap,
} from "@/lib/mascot/companionAchievements";
import {
  AnimatedHeartButtonIcon,
  MascotHeartBurstLayer,
  createActionSparkBurst,
  createHeartBurst,
  type BurstParticle,
  type BurstRipple,
} from "./HeartBurstStage";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

const MASCOT_ORDER: readonly MascotId[] = ["xuanhu", "shuhe", "yaoni"];

export type CompanionInteractionKind = CompanionQuotaKind;

export interface CompanionDockCardProps {
  activeMascot: MascotId;
  onSelectMascot: (id: MascotId) => void;
  mascotBondXp: MascotBondXpMap;
  streakCount: number;
  sealedToday: boolean;
  dailyQuota: DailyCompanionQuota;
  onAttemptInteraction: (kind: CompanionInteractionKind) => boolean;
  onClaimComboBonus?: () => number;
  onOpenSettlingRitual: () => void;
  onOpenAchievements: (tab?: "checkin" | "achievements") => void;
  recent7Days: CalendarStampDay[];
  unlockedAchievementCount: number;
  totalAchievementCount: number;
  unclaimedAchievementCount?: number;
  activeName?: string;
  activeBirth?: MascotOccasionBirthInfo | null;
  daysSinceLastVisit?: number;
  onClaimOccasionBonus?: (occasion: MascotOccasionMatch) => number;
  onTrackCompanionActivity?: (kind: "chat" | "skit" | "talisman" | "pose" | "combo_x5") => void;
}

export function CompanionDockCard({
  activeMascot,
  onSelectMascot,
  mascotBondXp,
  streakCount,
  sealedToday,
  dailyQuota,
  onAttemptInteraction,
  onClaimComboBonus,
  onOpenSettlingRitual,
  onOpenAchievements,
  recent7Days,
  unlockedAchievementCount,
  totalAchievementCount,
  unclaimedAchievementCount = 0,
  activeName,
  activeBirth,
  daysSinceLastVisit = 0,
  onClaimOccasionBonus,
  onTrackCompanionActivity,
}: CompanionDockCardProps) {
  const prefersReduced = useReducedMotion();
  const mascot = GENSHU_MASCOT_TRIO[activeMascot];
  const favoriteSnack = MASCOT_FAVORITE_SNACK[activeMascot];

  const activeMascotXp = mascotBondXp[activeMascot] ?? 0;
  const activeTierList = MASCOT_INDIVIDUAL_TIERS[activeMascot];
  const { tier, progressPct, toNext } = resolveCompanionBondTier(activeMascotXp, activeMascot);
  const effectiveLimits = getEffectiveDailyLimits(tier.level);
  const effectiveMaxXp = getEffectiveMaxDailyBondXp(tier.level);
  const trioResonance = resolveTrioResonance(mascotBondXp);
  const vitality = resolveCompanionVitality(dailyQuota, sealedToday);
  const activeOccasion = useMemo(
    () =>
      resolveActiveMascotOccasion({
        birth: activeBirth,
        userName: activeName,
        streakCount,
        daysSinceLastVisit,
      }),
    [activeBirth, activeName, streakCount, daysSinceLastVisit]
  );

  const [poseKey, setPoseKey] = useState<MascotPoseKey>("idle");
  const [showDossier, setShowDossier] = useState(false);
  const [showBondPerks, setShowBondPerks] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [skitCategory, setSkitCategory] = useState<"全部" | TrioSkitCategory>("全部");

  const [speechTag, setSpeechTag] = useState("書房陪伴中");
  const [speechLine, setSpeechLine] = useState<string>(MASCOT_POKE_BANTER[activeMascot][0]);
  const [selectedMood, setSelectedMood] = useState<CompanionMoodId | null>(null);
  const [drawnSlip, setDrawnSlip] = useState<{
    slip: StudyFortuneSlip;
    xuanhuBonus?: string;
  } | null>(null);
  const [activeSkit, setActiveSkit] = useState<TrioSkitDialogue | null>(null);
  const [activeTalisman, setActiveTalisman] = useState<MascotBlessingTalisman | null>(null);
  const [floatingBadges, setFloatingBadges] = useState<
    Array<{ id: number; text: string; offsetX: number; tone: "cinnabar" | "gold" | "brand" }>
  >([]);
  const [comboCount, setComboCount] = useState<number>(0);
  const [heartPulseKey, setHeartPulseKey] = useState<number>(0);
  const [burstParticles, setBurstParticles] = useState<BurstParticle[]>([]);
  const [burstRipples, setBurstRipples] = useState<BurstRipple[]>([]);
  const [levelUpBanner, setLevelUpBanner] = useState<{
    mascotName: string;
    level: number;
    title: string;
    unlockSummary: string;
  } | null>(null);

  const petCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const comboCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const snackCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const jokeCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const talismanCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const lv5CursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const occasionCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const chatCursorRef = useRef<Record<MascotId, number>>({
    xuanhu: Math.floor(Date.now() / 60_000) % 15,
    shuhe: Math.floor(Date.now() / 60_000) % 15,
    yaoni: Math.floor(Date.now() / 60_000) % 15,
  });
  const skitCursorRef = useRef<number>(Math.floor(Date.now() / 3_600_000) % TRIO_SKIT_DIALOGUES.length);
  const quotaCursorRef = useRef<Record<string, number>>({});
  const moodCursorRef = useRef<Record<string, number>>({});
  const slipCursorRef = useRef<number>(Math.floor(Date.now() / 86_400_000) % STUDY_FORTUNE_SLIPS.length);
  const comboTimerRef = useRef<number | null>(null);
  const feedbackIdRef = useRef(0);
  const prevTierRef = useRef<{ mascot: MascotId; level: number }>({
    mascot: activeMascot,
    level: tier.level,
  });
  const spriteControls = useAnimationControls();

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
    };
  }, []);

  const spawnBurst = (particles: BurstParticle[], ripples: BurstRipple[]) => {
    if (prefersReduced) return;
    const pIds = new Set(particles.map((item) => item.id));
    const rIds = new Set(ripples.map((item) => item.id));
    setBurstParticles((prev) => [...prev.slice(-18), ...particles]);
    setBurstRipples((prev) => [...prev.slice(-4), ...ripples]);
    window.setTimeout(() => {
      setBurstParticles((prev) => prev.filter((item) => !pIds.has(item.id)));
      setBurstRipples((prev) => prev.filter((item) => !rIds.has(item.id)));
    }, 980);
  };

  // Detect live level-up on the active mascot to show inline Song-kiln celebration banner
  useEffect(() => {
    const prev = prevTierRef.current;
    if (prev.mascot === activeMascot && tier.level > prev.level) {
      setLevelUpBanner({
        mascotName: mascot.nameZh,
        level: tier.level,
        title: tier.title,
        unlockSummary: tier.unlockSummary,
      });
      setPoseKey("celebrate");
      const burst = createActionSparkBurst("levelup");
      spawnBurst(burst.particles, burst.ripples);
    }
    prevTierRef.current = { mascot: activeMascot, level: tier.level };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMascot, tier.level, tier.title, tier.unlockSummary, mascot.nameZh]);

  // Preload all 10 expressive poses (including inspire, snack & blush) for zero-flicker transitions
  useEffect(() => {
    if (typeof window === "undefined") return;
    Object.values(mascot.poseSprites).forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [mascot.poseSprites]);

  // Refresh greeting line & reset transient mini-stage when switching active mascot
  useEffect(() => {
    setActiveTalisman(null);
    setComboCount(0);
    if (activeOccasion) {
      const occPool = activeOccasion.linesByMascot[activeMascot];
      const occLine = occPool[new Date().getHours() % occPool.length] || occPool[0];
      setPoseKey(activeOccasion.kind === "scenario" ? "idle" : activeOccasion.pose);
      setSpeechTag(`${activeOccasion.kindLabel} · ${activeOccasion.title}`);
      setSpeechLine(occLine);
      return;
    }
    const period = resolveShichenPeriod();
    const whispers = MASCOT_SHICHEN_WHISPERS[period][activeMascot];
    const line = whispers[new Date().getDate() % whispers.length] || MASCOT_POKE_BANTER[activeMascot][0];
    setPoseKey("idle");
    setSpeechTag(`${mascot.nameZh} · Lv.${tier.level} ${tier.title}`);
    setSpeechLine(line);
  }, [activeMascot, mascot.nameZh, tier.level, tier.title, activeOccasion]);

  const triggerBounce = (
    style: "pet" | "combo" | "snack" | "joke" | "slip" | "mood" | "full" | "chat" | "skit" | "talisman" | "inspire"
  ) => {
    if (!prefersReduced) {
      if (style === "combo") {
        void spriteControls.start({
          y: [0, -14, 0, -10, 0],
          scaleX: [1, 1.15, 0.9, 1.09, 1],
          scaleY: [1, 0.85, 1.14, 0.94, 1],
          rotate: [0, -10, 10, -7, 5, 0],
          transition: { duration: 0.62, ease: SONG_EASE },
        });
      } else if (style === "pet") {
        void spriteControls.start({
          y: [0, -11, 1, -4, 0],
          scaleX: [1, 1.12, 0.92, 1.04, 1],
          scaleY: [1, 0.87, 1.1, 0.97, 1],
          rotate: [0, -6.5, 5.5, -2, 0],
          transition: { duration: 0.48, ease: SONG_EASE },
        });
      } else if (style === "snack") {
        void spriteControls.start({
          y: [0, -13, 0, -7, 0],
          scale: [1, 1.14, 0.94, 1.07, 1],
          rotate: [0, 7, -6, 3, 0],
          transition: { duration: 0.54, ease: SONG_EASE },
        });
      } else if (style === "inspire") {
        if (activeMascot === "xuanhu") {
          void spriteControls.start({
            x: [0, 5, -4, 3, 0],
            y: [0, -9, -2, -6, 0],
            rotate: [0, -6, 7, -3, 0],
            scale: [1, 1.09, 0.97, 1.05, 1],
            transition: { duration: 0.62, ease: SONG_EASE },
          });
        } else if (activeMascot === "shuhe") {
          void spriteControls.start({
            x: [0, -6, 6, -3, 0],
            y: [0, -12, -5, -9, 0],
            rotate: [0, -5, 4, -2, 0],
            scale: [1, 1.07, 1.02, 1.05, 1],
            transition: { duration: 0.68, ease: SONG_EASE },
          });
        } else {
          void spriteControls.start({
            y: [0, -13, 1, -10, 0],
            scaleX: [1, 0.92, 1.12, 0.94, 1],
            scaleY: [1, 1.11, 0.89, 1.08, 1],
            rotate: [0, -7, 7, -5, 4, 0],
            transition: { duration: 0.58, ease: SONG_EASE },
          });
        }
      } else if (style === "chat") {
        void spriteControls.start({
          y: [0, -8, 0, -3, 0],
          scale: [1, 1.07, 0.98, 1.03, 1],
          rotate: [0, -4, 4, 0],
          transition: { duration: 0.44, ease: SONG_EASE },
        });
      } else if (style === "joke" || style === "skit") {
        void spriteControls.start({
          rotate: [0, -8, 8, -5, 4, 0],
          y: [0, -5, 0, -3, 0],
          scale: [1, 1.05, 0.98, 1.03, 1],
          transition: { duration: 0.52, ease: SONG_EASE },
        });
      } else if (style === "slip" || style === "talisman") {
        void spriteControls.start({
          y: [0, -10, 0, -5, 0],
          scale: [1, 1.09, 0.96, 1.04, 1],
          transition: { duration: 0.48, ease: SONG_EASE },
        });
      } else if (style === "full") {
        void spriteControls.start({
          rotate: [0, -3, 3, 0],
          scale: [1, 0.97, 1],
          transition: { duration: 0.34, ease: SONG_EASE },
        });
      } else {
        void spriteControls.start({
          y: [0, -5, 0],
          scale: [1, 1.05, 1],
          transition: { duration: 0.36, ease: SONG_EASE },
        });
      }
    }
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(style === "combo" ? [12, 26, 14] : 10);
      }
    } catch {
      // ignore
    }
  };

  const showToastBadge = (text: string, tone: "cinnabar" | "gold" | "brand" = "cinnabar") => {
    const id = ++feedbackIdRef.current;
    const offsets = [0, -14, 14];
    const offsetX = offsets[id % offsets.length];
    setFloatingBadges((prev) => [...prev.slice(-2), { id, text, offsetX, tone }]);
    window.setTimeout(() => {
      setFloatingBadges((cur) => cur.filter((item) => item.id !== id));
    }, 1250);
  };

  const showQuotaFullFeedback = (kind: CompanionInteractionKind, label: string) => {
    const pool = MASCOT_QUOTA_FULL_LINES[kind][activeMascot];
    const key = `${kind}:${activeMascot}`;
    const idx = (quotaCursorRef.current[key] ?? 0) % pool.length;
    quotaCursorRef.current[key] = idx + 1;
    setPoseKey(kind === "snack" || kind === "pet" ? "sleep" : "happy");
    setSpeechTag(`${label} · 今日額滿`);
    setSpeechLine(pool[idx]);
    triggerBounce("full");
    showToastBadge("今日額滿 · 明日重置");
  };

  const showLockedPerkFeedback = (requiredLevel: number, perkName: string) => {
    const targetTier = activeTierList.find((t) => t.level === requiredLevel);
    const needXp = Math.max(0, (targetTier?.minXp ?? 0) - activeMascotXp);
    setPoseKey("joke");
    setSpeechTag(`${mascot.nameZh} Lv.${requiredLevel} ${targetTier?.title ?? ""}解鎖`);
    const prefix =
      activeMascot === "xuanhu"
        ? "嚶嗚～"
        : activeMascot === "shuhe"
        ? "嘎咕～"
        : "汪嗚～";
    setSpeechLine(
      `${prefix}「${perkName}」需要${mascot.nameZh}個人默契達 Lv.${requiredLevel}（還差 ${needXp} XP）才會開啟喔，多來摸摸頭、餵點心或完成定心印就能很快升級！`
    );
    triggerBounce("full");
    showToastBadge(`還差 ${needXp} XP`);
  };

  const handlePet = () => {
    const nextCombo = comboCount + 1;
    setComboCount(nextCombo);
    setHeartPulseKey((k) => k + 1);
    if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
    comboTimerRef.current = window.setTimeout(() => setComboCount(0), 3400);

    const burst = createHeartBurst(nextCombo);
    spawnBurst(burst.particles, burst.ripples);

    const earnedXp = onAttemptInteraction("pet");

    // Combo x5 super blush or x3 blush trigger — works even after quota full for pure interactive fun!
    if (nextCombo >= 5 && nextCombo % 5 === 0) {
      onTrackCompanionActivity?.("combo_x5");
      const comboBonus = onClaimComboBonus ? onClaimComboBonus() : 0;
      const totalGain = (earnedXp ? DAILY_INTERACTION_XP.pet : 0) + comboBonus;
      const pool = MASCOT_COMBO_REACTIONS[activeMascot].x5;
      const idx = comboCursorRef.current[activeMascot] % pool.length;
      comboCursorRef.current[activeMascot] += 1;
      setPoseKey("blush");
      setSpeechTag(
        comboBonus > 0
          ? `心動連擊 x${nextCombo} · 每日首次暴擊 +${comboBonus} XP`
          : `心動連擊 x${nextCombo} · 害羞暴擊`
      );
      setSpeechLine(pool[idx]);
      triggerBounce("combo");
      showToastBadge(
        totalGain > 0 ? `暴擊 x${nextCombo} · +${totalGain} XP` : `心動暴擊 x${nextCombo}`,
        comboBonus > 0 ? "gold" : "cinnabar"
      );
      return;
    }

    if (nextCombo === 3) {
      const pool = MASCOT_COMBO_REACTIONS[activeMascot].x3;
      const idx = comboCursorRef.current[activeMascot] % pool.length;
      comboCursorRef.current[activeMascot] += 1;
      setPoseKey("blush");
      setSpeechTag(`心動連擊 x3 · ${mascot.nameZh}`);
      setSpeechLine(pool[idx]);
      triggerBounce("combo");
      showToastBadge(earnedXp ? `心動 x3 · +${DAILY_INTERACTION_XP.pet} XP` : "心動 x3 害羞！");
      return;
    }

    if (!earnedXp) {
      showQuotaFullFeedback("pet", "摸摸頭");
      return;
    }
    const pool = MASCOT_PET_REACTIONS[activeMascot];
    const idx = petCursorRef.current[activeMascot] % pool.length;
    petCursorRef.current[activeMascot] += 1;
    setPoseKey("happy");
    setSpeechTag(nextCombo >= 2 ? `摸摸頭 · 心動 x${nextCombo}` : "摸摸頭");
    setSpeechLine(pool[idx]);
    triggerBounce("pet");
    showToastBadge(`${mascot.nameZh} +${DAILY_INTERACTION_XP.pet} XP`);
  };

  const handleFeedSnack = () => {
    if (!onAttemptInteraction("snack")) {
      showQuotaFullFeedback("snack", `餵點心 · ${favoriteSnack.name}`);
      return;
    }
    const pool = MASCOT_SNACK_REACTIONS[activeMascot];
    const idx = snackCursorRef.current[activeMascot] % pool.length;
    snackCursorRef.current[activeMascot] += 1;
    const bonus = activeMascot === "yaoni" ? 1 : 0;
    setPoseKey("snack");
    setSpeechTag(
      bonus > 0
        ? `餵點心 · ${favoriteSnack.name}（吃貨加倍）`
        : `餵點心 · ${favoriteSnack.name}`
    );
    setSpeechLine(pool[idx]);
    const burst = createActionSparkBurst("snack");
    spawnBurst(burst.particles, burst.ripples);
    triggerBounce("snack");
    showToastBadge(`${favoriteSnack.name} +${DAILY_INTERACTION_XP.snack + bonus} XP`, "gold");
  };

  const handleJoke = () => {
    if (!onAttemptInteraction("joke")) {
      showQuotaFullFeedback("joke", "輕鬆一下");
      return;
    }
    const pool = MASCOT_JOKES_AND_ABSURD[activeMascot];
    const idx = jokeCursorRef.current[activeMascot] % pool.length;
    jokeCursorRef.current[activeMascot] += 1;
    setPoseKey("joke");
    setSpeechTag("輕鬆一下");
    setSpeechLine(pool[idx]);
    triggerBounce("joke");
    showToastBadge(`笑意 +${DAILY_INTERACTION_XP.joke} XP`);
  };

  const handleDrawSlip = () => {
    if (!onAttemptInteraction("slip")) {
      showQuotaFullFeedback("slip", "書房一言籤");
      return;
    }
    const slipIdx = slipCursorRef.current % STUDY_FORTUNE_SLIPS.length;
    const slip = STUDY_FORTUNE_SLIPS[slipIdx];
    slipCursorRef.current += 1;
    const xuanhuBonus =
      activeMascot === "xuanhu"
        ? XUANHU_SLIP_BONUS_NOTES[slipIdx % XUANHU_SLIP_BONUS_NOTES.length]
        : undefined;
    setDrawnSlip({ slip, xuanhuBonus });
    setActiveSkit(null);
    setActiveTalisman(null);
    setPoseKey("scroll");
    setSpeechTag(`書房一言籤 · ${slip.rank}`);
    const prefix =
      activeMascot === "xuanhu"
        ? "嚶嗚～替你搖出這支「"
        : activeMascot === "shuhe"
        ? "嘎咕～銜來今日一言籤「"
        : "汪嗚！幫你叼出這支「";
    setSpeechLine(`${prefix}${slip.title}」：${slip.tip}`);
    const burst = createActionSparkBurst("slip");
    spawnBurst(burst.particles, burst.ripples);
    triggerBounce("slip");
    showToastBadge(`抽籤 +${DAILY_INTERACTION_XP.slip} XP`, "brand");
  };

  const handleSelectMood = (moodId: CompanionMoodId) => {
    setSelectedMood(moodId);
    const moodMeta = COMPANION_MOOD_OPTIONS.find((item) => item.id === moodId);
    if (!onAttemptInteraction("mood")) {
      showQuotaFullFeedback("mood", `心情回應 · ${moodMeta?.label ?? ""}`);
      return;
    }
    const pool = MASCOT_MOOD_RESPONSES[moodId][activeMascot];
    const key = `${moodId}:${activeMascot}`;
    const idx = (moodCursorRef.current[key] ?? 0) % pool.length;
    moodCursorRef.current[key] = idx + 1;

    const moodPose: MascotPoseKey =
      moodId === "energetic"
        ? "celebrate"
        : moodId === "calm"
        ? "zen"
        : moodId === "tired" || moodId === "spaceout"
        ? "sleep"
        : "zen";
    setPoseKey(moodPose);
    setSpeechTag(`心情回應 · ${moodMeta?.label ?? ""}`);
    setSpeechLine(pool[idx]);
    triggerBounce("mood");
    showToastBadge(`陪伴 +${DAILY_INTERACTION_XP.mood} XP`);
  };

  // --- Free-Play 1-on-1 Casual Chat (45 Dialogues, 15 per Mascot) ---
  const handleCasualChat = () => {
    onTrackCompanionActivity?.("chat");
    const pool = MASCOT_CHAT_DIALOGUES[activeMascot];
    const idx = chatCursorRef.current[activeMascot] % pool.length;
    chatCursorRef.current[activeMascot] = idx + 1;
    const item = pool[idx];
    setActiveSkit(null);
    setDrawnSlip(null);
    setActiveTalisman(null);
    setPoseKey(item.pose);
    setSpeechTag(`閒聊話匣 · ${item.tag}`);
    setSpeechLine(item.line);
    triggerBounce(item.pose === "inspire" ? "inspire" : "chat");
    showToastBadge(item.tag, item.pose === "inspire" ? "gold" : "cinnabar");
  };

  // --- Interactive 10-Pose Showcase Cycler (Highlights new Moon Brush / Lantern Flight / Drum Cheer poses) ---
  const POSE_SHOWCASE_ORDER: readonly MascotPoseKey[] = [
    "inspire",
    "happy",
    "celebrate",
    "scroll",
    "joke",
    "zen",
    "snack",
    "trick",
    "tarot",
    "blush",
    "sleep",
    "idle",
  ];
  const POSE_LABELS: Record<MascotPoseKey, string> = {
    inspire:
      activeMascot === "xuanhu"
        ? "月下揮毫"
        : activeMascot === "shuhe"
        ? "提燈凌風"
        : "擊鼓應援",
    happy: "開懷雀躍",
    celebrate: "歡慶報喜",
    scroll: "展開古卷",
    joke: "俏皮眨眼",
    zen: "靜心品茗",
    snack: "點心滿足",
    blush: "害羞心動",
    trick:
      activeMascot === "xuanhu"
        ? "轉扇獻藝"
        : activeMascot === "shuhe"
        ? "搖鈴報喜"
        : "招財打滾",
    tarot:
      activeMascot === "xuanhu"
        ? "浮空洗牌"
        : activeMascot === "shuhe"
        ? "塔羅伴讀"
        : "星辰歡呼",
    sleep: "書房小憩",
    idle: "案頭守候",
  };

  const handleCyclePose = () => {
    onTrackCompanionActivity?.("pose");
    const curIdx = POSE_SHOWCASE_ORDER.indexOf(poseKey);
    const nextPose = POSE_SHOWCASE_ORDER[(curIdx + 1) % POSE_SHOWCASE_ORDER.length];
    const nextLabel = POSE_LABELS[nextPose];
    setPoseKey(nextPose);
    setSpeechTag(`靈獸姿態 · ${nextLabel}`);
    if (nextPose === "inspire") {
      const inspireLine =
        activeMascot === "xuanhu"
          ? "嚶嗚～月下揮毫新姿態登場！本狐替你把今日思緒寫得清朗又順手！"
          : activeMascot === "shuhe"
          ? "嘎咕！提燈凌風新姿態就位！青瓷小燈籠幫你把前方小路照得暖暖亮亮！"
          : "汪嗚！咚咚咚——擊鼓應援新姿態開敲！小猊替你把今天的好運跟幹勁通通敲滿！";
      setSpeechLine(inspireLine);
      const burst = createActionSparkBurst("slip");
      spawnBurst(burst.particles, burst.ripples);
      triggerBounce("inspire");
      showToastBadge(`新姿態 · ${nextLabel}`, "gold");
    } else {
      const pool = MASCOT_POKE_BANTER[activeMascot];
      const idx = (curIdx + 1 + new Date().getMinutes()) % pool.length;
      setSpeechLine(pool[idx]);
      triggerBounce(nextPose === "blush" ? "combo" : nextPose === "snack" ? "snack" : "chat");
      showToastBadge(nextLabel, "brand");
    }
  };

  // --- Lv.1-Unlocked Categorized Trio Mini-Theater (36 Episodes) ---
  const handlePlayTrioSkit = (forcedCategory?: "全部" | TrioSkitCategory) => {
    onTrackCompanionActivity?.("skit");
    const targetCategory = forcedCategory ?? skitCategory;
    if (forcedCategory) {
      setSkitCategory(forcedCategory);
    }
    const filtered =
      targetCategory === "全部"
        ? TRIO_SKIT_DIALOGUES
        : TRIO_SKIT_DIALOGUES.filter((item) => item.category === targetCategory);
    const pool = filtered.length > 0 ? filtered : TRIO_SKIT_DIALOGUES;
    let nextSkit = pool[skitCursorRef.current % pool.length];
    skitCursorRef.current += 1;
    if (activeSkit && pool.length > 1 && nextSkit.id === activeSkit.id) {
      nextSkit = pool[skitCursorRef.current % pool.length];
      skitCursorRef.current += 1;
    }
    setActiveSkit(nextSkit);
    setDrawnSlip(null);
    setActiveTalisman(null);
    const useInspirePose = nextSkit.id % 3 === 1;
    const useTrickPose = nextSkit.id % 3 === 0;
    setPoseKey(useTrickPose ? "trick" : useInspirePose ? "inspire" : "happy");
    setSpeechTag(`三靈小劇場 · ${nextSkit.category} · ${nextSkit.title}`);
    setSpeechLine(nextSkit.lines[0]?.text ?? "");
    triggerBounce(useInspirePose ? "inspire" : "skit");
    showToastBadge(`第 ${nextSkit.id} 齣開演`);
  };

  // --- Level-Unlocked Interactive Perks (Lv.4 / Lv.5) ---
  const handleDrawTalisman = () => {
    if (tier.level < 4) {
      showLockedPerkFeedback(4, "靈獸御守錦囊");
      return;
    }
    onTrackCompanionActivity?.("talisman");
    const pool = MASCOT_BLESSING_TALISMANS[activeMascot];
    const idx = talismanCursorRef.current[activeMascot] % pool.length;
    talismanCursorRef.current[activeMascot] += 1;
    const talisman = pool[idx];
    setActiveTalisman(talisman);
    setActiveSkit(null);
    setDrawnSlip(null);
    setPoseKey(idx % 2 === 0 ? "trick" : "celebrate");
    setSpeechTag(`Lv.4 御守錦囊 · ${talisman.title}`);
    setSpeechLine(talisman.guidance);
    const burst = createActionSparkBurst("slip");
    spawnBurst(burst.particles, burst.ripples);
    triggerBounce("talisman");
    showToastBadge("親批御守", "gold");
  };

  const handleOccasionInteract = () => {
    if (!activeOccasion) return;
    const pool = activeOccasion.linesByMascot[activeMascot];
    const idx = occasionCursorRef.current[activeMascot] % pool.length;
    occasionCursorRef.current[activeMascot] += 1;
    const line = pool[idx];

    const canClaimGift = activeOccasion.bonusXp > 0 && !dailyQuota.occasionBonusClaimed;
    const gained = canClaimGift && onClaimOccasionBonus ? onClaimOccasionBonus(activeOccasion) : 0;

    setActiveSkit(null);
    setDrawnSlip(null);
    setActiveTalisman(null);
    setPoseKey(gained > 0 ? "celebrate" : activeOccasion.pose);
    setSpeechTag(
      gained > 0
        ? `${activeOccasion.kindLabel} · 已收下賀禮 +${gained} XP`
        : `${activeOccasion.kindLabel} · ${activeOccasion.title}`
    );
    setSpeechLine(line);
    if (gained > 0) {
      const burst = createActionSparkBurst("levelup");
      spawnBurst(burst.particles, burst.ripples);
      triggerBounce("combo");
      showToastBadge(`${activeOccasion.title} +${gained} XP`, "gold");
    } else {
      triggerBounce("chat");
      showToastBadge(activeOccasion.title, activeOccasion.tone === "cinnabar" ? "cinnabar" : "brand");
    }
  };

  const handleReadLevelFiveWhisper = () => {
    if (tier.level < 5) {
      showLockedPerkFeedback(5, "千年靈契私房話");
      return;
    }
    const pool = MASCOT_LEVEL_FIVE_WHISPERS[activeMascot];
    const idx = lv5CursorRef.current[activeMascot] % pool.length;
    lv5CursorRef.current[activeMascot] += 1;
    setPoseKey("zen");
    setSpeechTag(`Lv.5 ${tier.title} · ${mascot.nameZh}的心底話`);
    setSpeechLine(pool[idx]);
    triggerBounce("mood");
    showToastBadge(tier.badgeTitle);
  };

  const activeSpriteSrc = mascot.poseSprites[poseKey] || mascot.stickerSrcs[0].src;

  const petLeft = getRemainingQuota(dailyQuota, "pet", tier.level);
  const snackLeft = getRemainingQuota(dailyQuota, "snack", tier.level);
  const jokeLeft = getRemainingQuota(dailyQuota, "joke", tier.level);
  const slipLeft = getRemainingQuota(dailyQuota, "slip", tier.level);
  const moodLeft = getRemainingQuota(dailyQuota, "mood", tier.level);
  const fullDayDone = isFullDayRitualComplete(dailyQuota);

  const otherMascots = MASCOT_ORDER.filter((id) => id !== activeMascot);

  return (
    <section
      aria-label="書房靈獸陪伴閣"
      className="relative overflow-hidden surface-card rounded-2xl border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3.5"
    >
      <SongCornerMarks size="sm" />
      {/* Header: Title + Individual Mascot Level Pill + Switcher with Per-Mascot Levels + Dossier & Help */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-wrap">
          <h2 className="font-serif-editorial text-[14.5px] font-bold text-[var(--text-main)] tracking-[0.04em]">
            書房靈獸陪伴
          </h2>
          <button
            type="button"
            onClick={() => {
              setShowBondPerks((v) => !v);
              setShowHelp(false);
            }}
            aria-expanded={showBondPerks}
            title={`檢視${mascot.nameZh}獨立等級解鎖獎勵與三靈養成總覽`}
            className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-mono font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
              showBondPerks
                ? "pill-gold border border-[var(--accent-gold)]/60"
                : "pill-brand hover:opacity-90"
            }`}
          >
            <span>
              {mascot.nameZh} Lv.{tier.level} {tier.title}
            </span>
            <Sparkles className="w-2.5 h-2.5" />
          </button>
          {tier.level >= 5 && (
            <span className="px-2 py-0.5 rounded-md pill-gold border border-[var(--accent-gold)]/55 text-[length:var(--type-meta)] font-serif-editorial font-semibold inline-flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5" />
              {tier.badgeTitle}
            </span>
          )}
          {streakCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenAchievements("checkin")}
              className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md pill-cinnabar text-[length:var(--type-meta)] font-mono font-semibold cursor-pointer"
            >
              <Flame className="w-2.5 h-2.5" />
              定心 {streakCount} 天
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {/* Mascot Trio Switcher with Individual Live Levels */}
          <div className="inline-flex items-center gap-1 p-0.5 rounded-xl surface-elevated border border-[var(--border-subtle)]">
            {MASCOT_ORDER.map((id) => {
              const spec = GENSHU_MASCOT_TRIO[id];
              const isSelected = id === activeMascot;
              const indivLv = resolveCompanionBondTier(mascotBondXp[id] ?? 0, id).tier.level;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectMascot(id)}
                  className={`px-2 py-1 rounded-lg text-[length:var(--type-meta)] font-serif-editorial inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-brand)] text-white font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span>{spec.nameZh}</span>
                  <span
                    className={`text-[length:var(--type-meta)] font-mono px-1 rounded ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[var(--bg-card)] text-[var(--text-muted)]"
                    }`}
                  >
                    L{indivLv}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setShowDossier((v) => !v);
              setShowHelp(false);
            }}
            aria-expanded={showDossier}
            className={`px-2 py-1 rounded-xl border text-xs font-serif-editorial inline-flex items-center gap-1 transition-colors cursor-pointer ${
              showDossier
                ? "pill-gold border-[var(--accent-gold)]/60 font-semibold"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <BookOpen className="w-3 h-3" />
            <span className="hidden sm:inline">檔案</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowHelp((v) => !v);
              setShowDossier(false);
              setShowBondPerks(false);
            }}
            aria-expanded={showHelp}
            title="靈獸系統玩法與規則說明"
            className={`px-2 py-1 rounded-xl border text-xs font-serif-editorial inline-flex items-center gap-1 transition-colors cursor-pointer ${
              showHelp
                ? "pill-brand border-[var(--accent-brand)]/60 font-semibold"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <HelpCircle className="w-3 h-3" />
            <span className="hidden sm:inline">說明</span>
          </button>
        </div>
      </div>

      {/* Expandable Page Help & Gameplay Guide */}
      <AnimatePresence>
        {showHelp && (
          <m.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/40 p-3.5 space-y-2.5 text-[length:var(--type-meta)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img
                    src="/mascot/emblems/study-guide-scroll.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 object-contain shrink-0 select-none" loading="lazy" decoding="async" />
                  <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                    靈獸陪伴小指南
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHelp(false)}
                  className="text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  收合
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    各自陪伴・獨立默契
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    玄小狐、樞小鶴與窯小猊各自累積默契與稱號，也各有拿手的日常互動彩蛋。
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    摸摸頭與日常互動
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    摸摸頭會觸發害羞反應；餵點心、聽笑話與抽一言籤都能陪你放鬆片刻。
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    閒聊話匣與三靈小劇場
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    隨時打開「閒聊話匣」和當值靈獸說說話，或在「三靈小劇場」看牠們互相吐槽與暖心鬥嘴。
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    每日定心與默契成長
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    每天完成互動與定心儀式即可累積默契，隨等級解鎖御守錦囊、私房話與成就紀錄。
                  </p>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Expandable Individual Mascot Bond Level Roadmap + Trio Overview */}
      <AnimatePresence>
        {showBondPerks && (
          <m.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/35 p-3.5 space-y-3 text-[length:var(--type-meta)]">
              {/* Trio Resonance Summary Bar */}
              <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--accent-gold)]/45 px-2.5 py-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="px-1.5 py-0.5 rounded pill-gold text-[length:var(--type-meta)] font-mono font-semibold shrink-0">
                    三靈共鳴 Lv.{trioResonance.totalLevel}/{trioResonance.maxTotalLevel}
                  </span>
                  <span className="font-serif-editorial font-semibold text-[11.5px] text-[var(--text-main)] truncate">
                    {trioResonance.title} · {trioResonance.bonusDesc}
                  </span>
                </div>
                {trioResonance.nextMilestoneHint && (
                  <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {trioResonance.nextMilestoneHint}
                  </span>
                )}
              </div>

              {/* Side-by-side 3-Mascot Independent Level Comparison */}
              <div className="grid grid-cols-3 gap-1.5">
                {MASCOT_ORDER.map((id) => {
                  const spec = GENSHU_MASCOT_TRIO[id];
                  const xpVal = mascotBondXp[id] ?? 0;
                  const info = resolveCompanionBondTier(xpVal, id);
                  const isCur = id === activeMascot;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectMascot(id)}
                      className={`rounded-lg border px-2 py-1.5 text-left transition-colors cursor-pointer ${
                        isCur
                          ? "bg-[var(--bg-card)] border-[var(--accent-brand)]/60"
                          : "bg-[var(--bg-card)]/60 border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-serif-editorial font-semibold text-[11.5px] text-[var(--text-main)] truncate">
                          {spec.nameZh}
                        </span>
                        <span className="text-[length:var(--type-meta)] font-mono tone-brand font-semibold">
                          Lv.{info.tier.level}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                        {info.tier.title} · {xpVal} XP
                      </p>
                      <div className="mt-1 h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                        <div
                          className="h-full bg-[var(--accent-brand)]"
                          style={{ width: `${info.progressPct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <img
                    src="/mascot/emblems/level-up-halo.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 object-contain" loading="lazy" decoding="async" />
                  {mascot.nameZh}專屬 5 階成長圖鑑
                </span>
                <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                  {tier.level < 5
                    ? `目前 ${activeMascotXp} XP · 距 Lv.${tier.level + 1} 還差 ${toNext} XP`
                    : `已達滿級 Lv.5（${activeMascotXp} XP）· 全特權已解鎖`}
                </span>
              </div>
              <div className="space-y-1.5">
                {activeTierList.map((t) => {
                  const unlocked = tier.level >= t.level;
                  const isCurrent = tier.level === t.level;
                  return (
                    <div
                      key={t.level}
                      className={`rounded-lg border px-2.5 py-2 transition-colors ${
                        isCurrent
                          ? "bg-[var(--bg-card)] border-[var(--accent-brand)]/55"
                          : unlocked
                          ? "bg-[var(--bg-card)]/70 border-[var(--border-subtle)]"
                          : "bg-[var(--bg-card)]/35 border-[var(--border-subtle)]/70 opacity-75"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {unlocked ? (
                            <Check className="w-3 h-3 tone-jade shrink-0" />
                          ) : (
                            <Lock className="w-3 h-3 text-[var(--text-muted)] shrink-0" />
                          )}
                          <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                            Lv.{t.level} {t.title}
                          </span>
                          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                            ({t.minXp} XP)
                          </span>
                        </div>
                        <span
                          className={`text-[length:var(--type-meta)] font-mono px-1.5 py-0.5 rounded ${
                            unlocked ? "pill-jade" : "surface-elevated text-[var(--text-muted)]"
                          }`}
                        >
                          {unlocked ? "已解鎖" : "待解鎖"}
                        </span>
                      </div>
                      <ul className="mt-1 pl-4.5 space-y-0.5 text-xs text-[var(--text-secondary)] list-disc">
                        {t.perks.map((perk) => (
                          <li key={perk}>{perk}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Expandable Deepened Mascot Character Bible Dossier */}
      <AnimatePresence>
        {showDossier && (
          <m.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-gold)]/35 p-3.5 space-y-2.5 text-[length:var(--type-meta)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-serif-editorial font-semibold text-[var(--text-main)] text-xs">
                    {mascot.nameZh}（{mascot.nameEn}）
                  </span>
                  <span className="text-[var(--text-muted)] ml-1.5 text-[length:var(--type-meta)]">
                    {mascot.archetypeTag}
                  </span>
                </div>
                <div className="flex items-center gap-1 flex-wrap">
                  {mascot.verbalTics.map((tic) => (
                    <span
                      key={tic}
                      className="px-1.5 py-0.5 rounded-md pill-brand text-[length:var(--type-meta)] font-serif-editorial"
                    >
                      {tic}
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-serif-editorial tone-gold text-[length:var(--type-meta)]">
                {mascot.signatureMotto}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                <span className="font-semibold text-[var(--text-main)]">專長職責：</span>
                {mascot.domain}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                <span className="font-semibold text-[var(--text-main)]">專屬被動：</span>
                {mascot.passiveBonus.name}——{mascot.passiveBonus.desc}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                <span className="font-semibold text-[var(--text-main)]">最愛點心：</span>
                {favoriteSnack.name}（{favoriteSnack.desc}）
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                <span className="font-semibold text-[var(--text-main)]">私下小習慣：</span>
                {mascot.quirk}
              </p>

              {tier.level >= 2 ? (
                <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 space-y-1.5">
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    <span className="font-semibold text-[var(--text-main)]">小小地雷：</span>
                    {mascot.petPeeve}
                  </p>
                  <div className="space-y-1">
                    <span className="font-semibold text-[var(--text-main)] text-[length:var(--type-meta)]">
                      對書房夥伴的真心吐槽：
                    </span>
                    {otherMascots.map((otherId) => (
                      <p
                        key={otherId}
                        className="text-[length:var(--type-meta)] text-[var(--text-secondary)] pl-2 border-l-2 border-[var(--accent-brand)]/35"
                      >
                        <strong className="text-[var(--text-main)]">
                          評 {GENSHU_MASCOT_TRIO[otherId].nameZh}：
                        </strong>
                        {mascot.relationshipNotes[otherId]}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[var(--text-muted)] italic">
                  {mascot.nameZh}升至 Lv.2（{activeTierList[1]?.title}），解鎖「小小地雷」與「三靈互相吐槽卷宗」。
                </p>
              )}

              {tier.level >= 5 ? (
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--accent-gold)]/45 p-2.5 text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  <span className="font-serif-editorial font-bold tone-gold block mb-0.5">
                    {tier.title} · 給你的心底話
                  </span>
                  {mascot.innerVoice}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {mascot.favoriteThings.map((fav) => (
                  <span
                    key={fav}
                    className="px-2 py-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[length:var(--type-meta)] text-[var(--text-muted)]"
                  >
                    {fav}
                  </span>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Inline Song-Kiln Level-Up Celebration Banner */}
      <AnimatePresence>
        {levelUpBanner && (
          <m.div
            key={`lvup-${levelUpBanner.mascotName}-${levelUpBanner.level}`}
            initial={prefersReduced ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="rounded-xl pill-gold border border-[var(--accent-gold)]/65 px-3.5 py-2.5 flex items-start justify-between gap-2.5"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <img
                src="/mascot/emblems/level-up-halo.svg"
                alt=""
                aria-hidden="true"
                className="w-6 h-6 object-contain shrink-0 mt-0.5 select-none"
              />
              <div className="min-w-0 space-y-0.5">
                <p className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                  {levelUpBanner.mascotName}晉升 Lv.{levelUpBanner.level}「{levelUpBanner.title}」
                </p>
                <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)] leading-snug">
                  {levelUpBanner.unlockSummary}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLevelUpBanner(null)}
              className="text-[length:var(--type-meta)] font-serif-editorial text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
            >
              收下賀箋
            </button>
          </m.div>
        )}
      </AnimatePresence>

      {/* Contextual Occasion Ribbon (Birthday / Holiday / Solar Term / Life Scenario) */}
      {activeOccasion && (
        <div
          className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2.5 ${
            activeOccasion.tone === "cinnabar"
              ? "pill-cinnabar border-[var(--accent-cinnabar)]/55"
              : activeOccasion.tone === "gold"
              ? "pill-gold border-[var(--accent-gold)]/60"
              : "surface-elevated border-[var(--accent-brand)]/45"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`px-1.5 py-0.5 rounded-md text-[length:var(--type-meta)] font-serif-editorial font-semibold shrink-0 ${
                activeOccasion.tone === "cinnabar"
                  ? "bg-[var(--accent-cinnabar)] text-white"
                  : activeOccasion.tone === "gold"
                  ? "bg-[var(--accent-gold)] text-white"
                  : "bg-[var(--accent-brand)] text-white"
              }`}
            >
              {activeOccasion.kindLabel}
            </span>
            <div className="min-w-0">
              <p className="font-serif-editorial text-xs font-semibold text-[var(--text-main)] truncate">
                {activeOccasion.title}
              </p>
              <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                {activeOccasion.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleOccasionInteract}
            className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-serif-editorial font-semibold inline-flex items-center gap-1 transition-opacity hover:opacity-90 cursor-pointer shrink-0 ${
              activeOccasion.bonusXp > 0 && !dailyQuota.occasionBonusClaimed
                ? "bg-[var(--accent-cinnabar)] text-white"
                : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-main)]"
            }`}
          >
            {activeOccasion.bonusXp > 0 && !dailyQuota.occasionBonusClaimed ? (
              <>
                <Gift className="w-3 h-3" />
                <span>收下賀禮 +{activeOccasion.bonusXp} XP</span>
              </>
            ) : (
              <span>再聽一句</span>
            )}
          </button>
        </div>
      )}

            {/* Mascot Multi-Pose Stage (10 Poses incl. Inspire & Blush Combo + Heart Burst Engine + Lv.4 Orbital Aura) + Live Speech Bubble */}
      <div className="flex items-start gap-3.5 rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5">
        <div className="relative shrink-0">
          {/* Lv.4+ Unlocked Song-Kiln Rotating Star-Orbit Aura Ring */}
          {tier.level >= 4 && (
            <m.svg
              aria-hidden="true"
              viewBox="0 0 88 88"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] opacity-75"
            >
              <circle
                cx="44"
                cy="44"
                r="40"
                fill="none"
                stroke={
                  tier.level >= 5
                    ? "var(--accent-gold)"
                    : activeMascot === "yaoni"
                    ? "var(--accent-cinnabar)"
                    : "var(--accent-brand)"
                }
                strokeWidth="1.2"
                strokeDasharray="5 5"
              />
              <circle
                cx="44"
                cy="4"
                r="2.4"
                fill={tier.level >= 5 ? "var(--accent-cinnabar)" : "var(--accent-gold)"}
              />
            </m.svg>
          )}

          <MascotHeartBurstLayer
            particles={burstParticles}
            ripples={burstRipples}
            comboCount={comboCount}
            prefersReduced={Boolean(prefersReduced)}
          />

          <button
            type="button"
            onClick={handlePet}
            aria-label={`摸摸${mascot.nameZh}（連點可觸發心動連擊）`}
            className="relative z-10 w-16 h-16 sm:w-[76px] sm:h-[76px] flex items-center justify-center cursor-pointer select-none touch-manipulation [-webkit-tap-highlight-color:transparent] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cinnabar)] rounded-2xl"
          >
            <m.img
              src={activeSpriteSrc}
              alt={`${mascot.nameZh}（${mascot.species}）`}
              animate={spriteControls}
              className="mascot-sprite-safe w-full h-full pointer-events-none select-none will-change-transform"
            />
          </button>

          {/* Live Petting Combo Indicator Pill with Heartbeat Pop */}
          <AnimatePresence>
            {comboCount >= 2 && (
              <m.div
                key={`combo-${comboCount}`}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.65, y: 3 }}
                animate={{ opacity: 1, scale: comboCount >= 5 ? [1.22, 1] : [1.14, 1], y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.26, ease: SONG_EASE }}
                className={`pointer-events-none absolute z-20 -bottom-1.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full border text-[11.5px] font-mono font-semibold whitespace-nowrap ${
                  comboCount >= 5
                    ? "pill-gold border-[var(--accent-gold)]/70"
                    : "bg-[var(--bg-card)] border-[var(--accent-cinnabar)]/60 tone-cinnabar"
                }`}
              >
                <img
                  src="/mascot/emblems/combo-heart-seal.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-3 h-3 object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <span>x{comboCount}</span>
              </m.div>
            )}
          </AnimatePresence>

          {/* Stacked Floating +XP / Combo Micro Badges */}
          <AnimatePresence>
            {floatingBadges.map((badge) => (
              <m.span
                key={badge.id}
                initial={prefersReduced ? false : { opacity: 0, y: 4, x: badge.offsetX, scale: 0.82 }}
                animate={{ opacity: [0, 1, 1, 0], y: -26, x: badge.offsetX, scale: [0.82, 1.04, 1] }}
                exit={{ opacity: 0, y: -32 }}
                transition={{ duration: 0.95, ease: SONG_EASE }}
                className={`pointer-events-none absolute z-30 -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full text-[11.5px] font-mono font-semibold ${
                  badge.tone === "gold"
                    ? "pill-gold"
                    : badge.tone === "brand"
                    ? "pill-brand"
                    : "pill-cinnabar"
                }`}
              >
                {badge.text}
              </m.span>
            ))}
          </AnimatePresence>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-serif-editorial font-semibold tone-brand truncate">
              {speechTag}
            </span>
            <button
              type="button"
              onClick={() => setShowBondPerks((v) => !v)}
              title={`點擊查看${mascot.nameZh}升級進度`}
              className="flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <div className="w-16 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-brand)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                {activeMascotXp} XP
              </span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <m.p
              key={`${activeMascot}-${speechLine}`}
              initial={prefersReduced ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -2 }}
              transition={{ duration: 0.2 }}
              className="text-[13px] sm:text-sm text-[var(--text-main)] leading-relaxed"
            >
              {speechLine}
            </m.p>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
            <p className="text-[11.5px] text-[var(--text-muted)] truncate">
              {activeName ? `${mascot.nameZh}正陪著${activeName}` : `${mascot.nameZh}值守中`}
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCyclePose}
                title={`切換${mascot.nameZh}姿態`}
                className="px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
              >
                換姿態
              </button>
              <span
                title={vitality.sub}
                className={`px-1.5 py-0.5 rounded-md text-[length:var(--type-meta)] font-serif-editorial font-semibold shrink-0 ${
                  vitality.tone === "gold"
                    ? "pill-gold"
                    : vitality.tone === "cinnabar"
                    ? "pill-cinnabar"
                    : vitality.tone === "brand"
                    ? "pill-brand"
                    : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {vitality.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Tactile Companion Action Buttons with Level-Aware Remaining Quota & Species Snack Emblem */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        <m.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.92 }}
          onClick={handlePet}
          className={`relative overflow-visible rounded-xl border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-all touch-manipulation [-webkit-tap-highlight-color:transparent] ${
            comboCount >= 3
              ? "pill-cinnabar border-[var(--accent-cinnabar)]/75"
              : comboCount >= 1
              ? "surface-elevated border-[var(--accent-cinnabar)]/60"
              : petLeft === 0
              ? "surface-elevated border-[var(--border-subtle)] opacity-90 hover:border-[var(--accent-cinnabar)]/55"
              : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/65"
          }`}
        >
          <AnimatedHeartButtonIcon
            pulseKey={heartPulseKey}
            comboCount={comboCount}
            prefersReduced={Boolean(prefersReduced)}
          />
          <span className="text-xs sm:text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-main)]">
            摸摸頭
          </span>
          <span
            className={`text-[length:var(--type-meta)] font-mono leading-none ${
              comboCount >= 2 ? "tone-cinnabar font-semibold" : "text-[var(--text-muted)]"
            }`}
          >
            {comboCount >= 2
              ? `心動 x${comboCount}`
              : petLeft > 0
              ? `${petLeft}/${effectiveLimits.pet}`
              : "可連擊"}
          </span>
        </m.button>

        <m.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handleFeedSnack}
          title={`請${mascot.nameZh}吃${favoriteSnack.name}`}
          className={`rounded-xl surface-elevated border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${
            snackLeft === 0
              ? "border-[var(--border-subtle)] opacity-70"
              : "border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70"
          }`}
        >
          <img
            src={favoriteSnack.emblemSrc}
            alt=""
            aria-hidden="true"
            className="w-4 h-4 object-contain select-none" loading="lazy" decoding="async" />
          <span className="text-xs sm:text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-main)]">
            餵點心
          </span>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] leading-none">
            {snackLeft > 0 ? `${snackLeft}/${effectiveLimits.snack}` : "吃飽"}
          </span>
        </m.button>

        <m.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handleJoke}
          className={`rounded-xl surface-elevated border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${
            jokeLeft === 0
              ? "border-[var(--border-subtle)] opacity-70"
              : "border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70"
          }`}
        >
          <Smile className="w-3.5 h-3.5 tone-gold" />
          <span className="text-xs sm:text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-main)]">
            聽笑話
          </span>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] leading-none">
            {jokeLeft > 0 ? `${jokeLeft}/${effectiveLimits.joke}` : "已滿"}
          </span>
        </m.button>

        <m.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handleDrawSlip}
          className={`rounded-xl surface-elevated border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${
            slipLeft === 0
              ? "border-[var(--border-subtle)] opacity-70"
              : "border-[var(--border-subtle)] hover:border-[var(--accent-brand)]"
          }`}
        >
          <ScrollText className="w-3.5 h-3.5 tone-brand" />
          <span className="text-xs sm:text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-main)]">
            一言籤
          </span>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] leading-none">
            {slipLeft > 0 ? `${slipLeft}/${effectiveLimits.slip}` : "已滿"}
          </span>
        </m.button>

        <m.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={onOpenSettlingRitual}
          className={`rounded-xl border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${
            sealedToday
              ? "pill-cinnabar border-[var(--accent-cinnabar)]/50"
              : "surface-elevated border-[var(--border-strong)] hover:border-[var(--accent-brand)]"
          }`}
        >
          <Wind className={`w-3.5 h-3.5 ${sealedToday ? "" : "tone-jade"}`} />
          <span className="text-xs sm:text-[length:var(--type-meta)] font-serif-editorial font-semibold">
            {sealedToday ? "再定心" : "定心印"}
          </span>
          <span className="text-[length:var(--type-meta)] font-mono opacity-80 leading-none">
            {sealedToday ? "可續練" : activeMascot === "shuhe" ? "+6 XP" : "+5 XP"}
          </span>
        </m.button>
      </div>

      {/* Special Interactive Strip: Casual Chat (Lv.1+) / Trio Skit (Lv.1+) / Talisman (Lv.4) / Lv.5 Whisper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        <button
          type="button"
          onClick={handleCasualChat}
          className="rounded-xl border px-3 py-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer surface-elevated border-[var(--accent-gold)]/45 hover:border-[var(--accent-gold)] touch-manipulation"
        >
          <MessageCircle className="w-3.5 h-3.5 tone-gold shrink-0" />
          <span className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] truncate">
            閒聊話匣
          </span>
        </button>

        <button
          type="button"
          onClick={() => handlePlayTrioSkit()}
          aria-expanded={Boolean(activeSkit)}
          className={`rounded-xl border px-3 py-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer touch-manipulation ${
            activeSkit
              ? "pill-brand border-[var(--accent-brand)]/70"
              : "surface-elevated border-[var(--accent-brand)]/40 hover:border-[var(--accent-brand)]"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 tone-brand shrink-0" />
          <span className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] truncate">
            三靈小劇場
          </span>
        </button>

        <button
          type="button"
          onClick={handleDrawTalisman}
          className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-1.5 text-left transition-colors cursor-pointer ${
            tier.level >= 4
              ? "surface-elevated border-[var(--accent-cinnabar)]/45 hover:border-[var(--accent-cinnabar)]"
              : "surface-elevated border-[var(--border-subtle)] opacity-70"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Shield className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
            <span className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] truncate">
              御守錦囊
            </span>
          </div>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0 inline-flex items-center gap-0.5">
            {tier.level >= 4 ? "Lv.4" : <Lock className="w-2.5 h-2.5" />}
          </span>
        </button>

        <button
          type="button"
          onClick={handleReadLevelFiveWhisper}
          className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-1.5 text-left transition-colors cursor-pointer ${
            tier.level >= 5
              ? "pill-gold border-[var(--accent-gold)]/55"
              : "surface-elevated border-[var(--border-subtle)] opacity-70"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Star className="w-3.5 h-3.5 tone-gold shrink-0" />
            <span className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] truncate">
              千年私房話
            </span>
          </div>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0 inline-flex items-center gap-0.5">
            {tier.level >= 5 ? "Lv.5" : <Lock className="w-2.5 h-2.5" />}
          </span>
        </button>
      </div>

      {/* Inline Categorized Trio Mini-Theater Card (36 Episodes, Lv.1 Unlocked) */}
      <AnimatePresence mode="wait">
        {activeSkit && (
          <m.div
            key={`skit-${activeSkit.id}`}
            initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/45 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="px-2 py-0.5 rounded-md pill-brand text-[length:var(--type-meta)] font-serif-editorial font-semibold shrink-0">
                    {activeSkit.category}
                  </span>
                  <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)] truncate">
                    {activeSkit.title}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handlePlayTrioSkit()}
                    className="text-xs font-serif-editorial font-semibold tone-gold hover:underline cursor-pointer"
                  >
                    換一齣
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSkit(null)}
                    className="text-xs font-serif-editorial text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    收合
                  </button>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(["全部", "日常", "搞笑", "暖心", "星象"] as const).map((cat) => {
                  const isActiveCat = skitCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handlePlayTrioSkit(cat)}
                      className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-serif-editorial border transition-colors cursor-pointer ${
                        isActiveCat
                          ? "pill-brand border-[var(--accent-brand)]/65 font-semibold"
                          : "bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)]/45"
                      }`}
                    >
                      {cat === "搞笑" ? "輕鬆" : cat}
                    </button>
                  );
                })}
              </div>

              {/* Staggered Animated Dialogue Bubbles */}
              <div className="space-y-2.5">
                {activeSkit.lines.map((line, idx) => {
                  const sp = GENSHU_MASCOT_TRIO[line.speaker];
                  return (
                    <m.div
                      key={`${activeSkit.id}-${idx}`}
                      initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: prefersReduced ? 0 : idx * 0.08, ease: SONG_EASE }}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] px-3 py-2.5"
                    >
                      <img
                        src={sp.stickerSrcs[0].src}
                        alt={sp.nameZh}
                        className="w-9 h-9 object-contain mascot-sprite-safe shrink-0 mt-0.5" loading="lazy" decoding="async" />
                      <div className="min-w-0 leading-relaxed text-[var(--text-secondary)]">
                        <strong className="font-serif-editorial text-[var(--text-main)] mr-1">
                          {sp.nameZh}：
                        </strong>
                        {line.text}
                      </div>
                    </m.div>
                  );
                })}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Inline Lv.4 Mascot-Signed Blessing Talisman Card */}
      <AnimatePresence>
        {activeTalisman && (
          <m.div
            key={`talisman-${activeTalisman.title}`}
            initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-cinnabar)]/45 px-3.5 py-2.5 flex items-start gap-3">
              <img
                src="/mascot/emblems/celestial-scroll-seal.svg"
                alt=""
                aria-hidden="true"
                className="w-8 h-8 object-contain shrink-0 mt-0.5 select-none" loading="lazy" decoding="async" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif-editorial text-xs font-semibold tone-cinnabar">
                    {mascot.nameZh}親批 · {activeTalisman.title}
                  </span>
                  <span className="px-1.5 py-0.5 rounded pill-gold text-[length:var(--type-meta)] font-mono">
                    Lv.4 御守
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-main)] leading-[1.8]">
                  {activeTalisman.guidance}
                </p>
                <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-main)]">今日開運微動作：</strong>
                  {activeTalisman.microAction}
                </p>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Inline Drawn Fortune Slip Card with Gold Fortune Tube Emblem + Xuan-Hu Passive Bonus */}
      <AnimatePresence>
        {drawnSlip && (
          <m.div
            key={drawnSlip.slip.id}
            initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-gold)]/45 px-3.5 py-2.5 flex items-start gap-3">
              <div className="shrink-0 flex flex-col items-center gap-1">
                <img
                  src="/mascot/emblems/fortune-tube-gold.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 object-contain select-none" loading="lazy" decoding="async" />
                <span className="px-1.5 py-0.5 rounded-md pill-cinnabar border border-[var(--accent-cinnabar)]/40 font-serif-editorial text-[length:var(--type-meta)] font-semibold leading-none">
                  {drawnSlip.slip.rank}
                </span>
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 tone-gold shrink-0" />
                  <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                    {drawnSlip.slip.title}
                  </span>
                </div>
                <p className="font-serif-editorial text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                  「{drawnSlip.slip.verse}」
                </p>
                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">
                  {drawnSlip.slip.tip}
                </p>
                {drawnSlip.xuanhuBonus && (
                  <p className="pt-1 text-xs tone-brand leading-snug font-serif-editorial">
                    {drawnSlip.xuanhuBonus}
                  </p>
                )}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Quick Daily Mood Empathy Strip */}
      <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
        <span className="text-xs text-[var(--text-muted)] shrink-0 mr-0.5">
          此刻心情：
        </span>
        {COMPANION_MOOD_OPTIONS.map((moodOpt) => {
          const active = selectedMood === moodOpt.id;
          return (
            <button
              key={moodOpt.id}
              type="button"
              onClick={() => handleSelectMood(moodOpt.id)}
              className={`px-2.5 py-1 rounded-full border text-xs transition-colors cursor-pointer ${
                active
                  ? "pill-brand border-[var(--accent-brand)] font-semibold"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
              }`}
            >
              {moodOpt.label}
            </button>
          );
        })}
      </div>

      {/* Daily Study Bond Quota & Full-Day Status Micro Bar */}
      <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/mascot/emblems/study-tea-cup.svg"
            alt=""
            aria-hidden="true"
            className="w-5 h-5 object-contain shrink-0 select-none" loading="lazy" decoding="async" />
          <span className="text-[var(--text-secondary)] truncate">
            今日書房默契{" "}
            <strong className="font-mono text-[var(--text-main)]">
              {dailyQuota.xpEarnedToday} / {effectiveMaxXp}
            </strong>

          </span>
        </div>
        <div className="flex items-center gap-1 flex-wrap shrink-0">
          {(
            [
              { key: "pet", label: "摸", done: dailyQuota.pet >= 1, action: handlePet, title: "摸摸頭" },
              { key: "snack", label: "點", done: dailyQuota.snack >= 1, action: handleFeedSnack, title: "餵點心" },
              { key: "joke", label: "笑", done: dailyQuota.joke >= 1, action: handleJoke, title: "聽笑話" },
              { key: "slip", label: "籤", done: dailyQuota.slip >= 1, action: handleDrawSlip, title: "書房一言籤" },
              {
                key: "ritual",
                label: "印",
                done: dailyQuota.ritualXp >= 1 || sealedToday,
                action: onOpenSettlingRitual,
                title: "定心儀式",
              },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.action}
              title={item.done ? `${item.title}：今日已完成` : `點擊立即完成「${item.title}」`}
              className={`w-5 h-5 rounded-md border text-[length:var(--type-meta)] font-serif-editorial font-semibold inline-flex items-center justify-center transition-colors cursor-pointer ${
                item.done
                  ? "bg-[var(--accent-brand)] border-[var(--accent-brand)] text-white"
                  : "bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cinnabar)]/60 hover:text-[var(--text-main)]"
              }`}
            >
              {item.label}
            </button>
          ))}
          {fullDayDone ? (
            <span className="ml-1 px-2 py-0.5 rounded-md pill-gold text-[length:var(--type-meta)] font-serif-editorial font-semibold">
              五韻全勤 +{trioResonance.fullDayBonusXp} XP
            </span>
          ) : (
            <span className="ml-1 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
              全勤 +{trioResonance.fullDayBonusXp} XP
            </span>
          )}
        </div>
      </div>

      {/* Compact 7-Day Cinnabar Check-in Strip + Achievements Launcher */}
      <div className="pt-2 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => onOpenAchievements("checkin")}
          className="flex items-center gap-2 min-w-0 cursor-pointer group"
        >
          <span className="text-xs font-serif-editorial font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-main)] shrink-0">
            近七日定心印
          </span>
          <div className="flex items-center gap-1">
            {recent7Days.map((day) => {
              const stamped = day.count > 0;
              return (
                <span
                  key={day.dateKey}
                  title={`${day.dateKey}${stamped ? ` · 已定心 ${day.count} 次` : " · 未打卡"}`}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center text-[length:var(--type-meta)] font-mono transition-colors ${
                    stamped
                      ? "bg-[var(--accent-cinnabar)] border-[var(--accent-cinnabar)] text-white font-semibold"
                      : day.isToday
                      ? "surface-elevated border-[var(--accent-brand)] border-dashed text-[var(--accent-brand)]"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  {stamped ? "印" : day.weekdayLabel}
                </span>
              );
            })}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenAchievements("achievements")}
          className="px-2.5 py-1 rounded-xl pill-gold border border-[var(--accent-gold)]/50 hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-serif-editorial font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
        >
          <Award className="w-3.5 h-3.5" />
          <span>
            打卡與成就 ({unlockedAchievementCount}/{totalAchievementCount})
          </span>
          {unclaimedAchievementCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[var(--accent-cinnabar)] text-white text-[length:var(--type-meta)] font-mono font-semibold leading-none">
              待領 {unclaimedAchievementCount}
            </span>
          )}
          <ChevronRight className="w-3 h-3 opacity-80" />
        </button>
      </div>
    </section>
  );
}
