"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useAnimationControls, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Gift,
  Heart,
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
  MASCOT_MOOD_RESPONSES,
  MASCOT_MYSTERY_BOX_OUTCOMES,
  MASCOT_MYSTERY_BOX_SPEC,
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
  type MysteryBoxOutcome,
  type StudyFortuneSlip,
  type TrioSkitDialogue,
} from "@/lib/mascot/mascotCompanionBank";
import {
  DAILY_INTERACTION_XP,
  getEffectiveDailyLimits,
  getEffectiveMaxDailyBondXp,
  getEffectiveMysteryLimit,
  getRemainingQuota,
  isFullDayRitualComplete,
  type CalendarStampDay,
  type DailyCompanionQuota,
  type MascotBondXpMap,
} from "@/lib/mascot/companionAchievements";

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
  onClaimMysteryBox: (bonusXp: number) => boolean;
  onOpenSettlingRitual: () => void;
  onOpenAchievements: (tab?: "checkin" | "achievements") => void;
  recent7Days: CalendarStampDay[];
  unlockedAchievementCount: number;
  totalAchievementCount: number;
  activeName?: string;
}

export function CompanionDockCard({
  activeMascot,
  onSelectMascot,
  mascotBondXp,
  streakCount,
  sealedToday,
  dailyQuota,
  onAttemptInteraction,
  onClaimMysteryBox,
  onOpenSettlingRitual,
  onOpenAchievements,
  recent7Days,
  unlockedAchievementCount,
  totalAchievementCount,
  activeName,
}: CompanionDockCardProps) {
  const prefersReduced = useReducedMotion();
  const mascot = GENSHU_MASCOT_TRIO[activeMascot];
  const favoriteSnack = MASCOT_FAVORITE_SNACK[activeMascot];
  const mysterySpec = MASCOT_MYSTERY_BOX_SPEC[activeMascot];

  const activeMascotXp = mascotBondXp[activeMascot] ?? 0;
  const activeTierList = MASCOT_INDIVIDUAL_TIERS[activeMascot];
  const { tier, progressPct, toNext } = resolveCompanionBondTier(activeMascotXp, activeMascot);
  const effectiveLimits = getEffectiveDailyLimits(tier.level);
  const effectiveMaxXp = getEffectiveMaxDailyBondXp(tier.level);
  const mysteryLimit = getEffectiveMysteryLimit(tier.level);
  const mysteryLeft = Math.max(0, mysteryLimit - (dailyQuota.mystery ?? 0));

  const [poseKey, setPoseKey] = useState<MascotPoseKey>("idle");
  const [showDossier, setShowDossier] = useState(false);
  const [showBondPerks, setShowBondPerks] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showMysteryStage, setShowMysteryStage] = useState(false);
  const [shakingVesselIdx, setShakingVesselIdx] = useState<number | null>(null);
  const [mysteryResult, setMysteryResult] = useState<{
    vesselIdx: number;
    outcome: MysteryBoxOutcome;
    xpAwarded: boolean;
  } | null>(null);

  const [speechTag, setSpeechTag] = useState("書房陪伴中");
  const [speechLine, setSpeechLine] = useState<string>(MASCOT_POKE_BANTER[activeMascot][0]);
  const [selectedMood, setSelectedMood] = useState<CompanionMoodId | null>(null);
  const [drawnSlip, setDrawnSlip] = useState<{
    slip: StudyFortuneSlip;
    xuanhuBonus?: string;
  } | null>(null);
  const [activeSkit, setActiveSkit] = useState<TrioSkitDialogue | null>(null);
  const [activeTalisman, setActiveTalisman] = useState<MascotBlessingTalisman | null>(null);
  const [floatingFeedback, setFloatingFeedback] = useState<{ id: number; text: string } | null>(null);
  const [comboCount, setComboCount] = useState<number>(0);

  const petCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const comboCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const snackCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const jokeCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const talismanCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const lv5CursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const mysteryCursorRef = useRef<Record<MascotId, number>>({
    xuanhu: Math.floor(Date.now() / 60_000) % 9,
    shuhe: Math.floor(Date.now() / 60_000) % 9,
    yaoni: Math.floor(Date.now() / 60_000) % 9,
  });
  const skitCursorRef = useRef<number>(Math.floor(Date.now() / 3_600_000) % TRIO_SKIT_DIALOGUES.length);
  const quotaCursorRef = useRef<Record<string, number>>({});
  const moodCursorRef = useRef<Record<string, number>>({});
  const slipCursorRef = useRef<number>(Math.floor(Date.now() / 86_400_000) % STUDY_FORTUNE_SLIPS.length);
  const comboTimerRef = useRef<number | null>(null);
  const mysteryTimerRef = useRef<number | null>(null);
  const feedbackIdRef = useRef(0);
  const spriteControls = useAnimationControls();

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
      if (mysteryTimerRef.current) window.clearTimeout(mysteryTimerRef.current);
    };
  }, []);

  // Preload all 9 expressive poses (including snack & blush) for zero-flicker transitions
  useEffect(() => {
    if (typeof window === "undefined") return;
    Object.values(mascot.poseSprites).forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [mascot.poseSprites]);

  // Refresh greeting line & reset transient mini-stage when switching active mascot
  useEffect(() => {
    const period = resolveShichenPeriod();
    const whispers = MASCOT_SHICHEN_WHISPERS[period][activeMascot];
    const line = whispers[new Date().getDate() % whispers.length] || MASCOT_POKE_BANTER[activeMascot][0];
    setPoseKey("idle");
    setActiveTalisman(null);
    setMysteryResult(null);
    setShakingVesselIdx(null);
    setComboCount(0);
    setSpeechTag(`${mascot.nameZh} · Lv.${tier.level} ${tier.title}`);
    setSpeechLine(line);
  }, [activeMascot, mascot.nameZh, tier.level, tier.title]);

  const triggerBounce = (
    style: "pet" | "combo" | "snack" | "joke" | "slip" | "mood" | "full" | "mystery" | "skit" | "talisman"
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
      } else if (style === "mystery") {
        void spriteControls.start({
          y: [0, -16, -2, -10, 0],
          scale: [1, 1.16, 0.95, 1.08, 1],
          rotate: [0, -8, 9, -4, 0],
          transition: { duration: 0.64, ease: SONG_EASE },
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
        navigator.vibrate(style === "combo" || style === "mystery" ? [12, 26, 14] : 10);
      }
    } catch {
      // ignore
    }
  };

  const showToastBadge = (text: string) => {
    const id = ++feedbackIdRef.current;
    setFloatingFeedback({ id, text });
    window.setTimeout(() => {
      setFloatingFeedback((cur) => (cur?.id === id ? null : cur));
    }, 1350);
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
      `${prefix}「${perkName}」需要${mascot.nameZh}個人默契達 Lv.${requiredLevel}（還差 ${needXp} XP）才會開啟喔，多來互動或開盲盒就能很快升級！`
    );
    triggerBounce("full");
    showToastBadge(`還差 ${needXp} XP`);
  };

  const handlePet = () => {
    const nextCombo = comboCount + 1;
    setComboCount(nextCombo);
    if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
    comboTimerRef.current = window.setTimeout(() => setComboCount(0), 3200);

    const earnedXp = onAttemptInteraction("pet");

    // Combo x5 super blush or x3 blush trigger — works even after quota full for pure interactive fun!
    if (nextCombo >= 5 && nextCombo % 5 === 0) {
      const pool = MASCOT_COMBO_REACTIONS[activeMascot].x5;
      const idx = comboCursorRef.current[activeMascot] % pool.length;
      comboCursorRef.current[activeMascot] += 1;
      setPoseKey("blush");
      setSpeechTag(`心動連擊 x${nextCombo} · 害羞暴擊`);
      setSpeechLine(pool[idx]);
      triggerBounce("combo");
      showToastBadge(earnedXp ? `Combo x${nextCombo} · +${DAILY_INTERACTION_XP.pet} XP` : `Combo x${nextCombo} 心動！`);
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
      showToastBadge(earnedXp ? `Combo x3 · +${DAILY_INTERACTION_XP.pet} XP` : "Combo x3 害羞！");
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
    setSpeechTag(nextCombo >= 2 ? `摸摸頭 · Combo x${nextCombo}` : "摸摸頭");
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
    triggerBounce("snack");
    showToastBadge(`${favoriteSnack.name} +${DAILY_INTERACTION_XP.snack + bonus} XP`);
  };

  const handleJoke = () => {
    if (!onAttemptInteraction("joke")) {
      showQuotaFullFeedback("joke", "無厘頭冷笑話");
      return;
    }
    const pool = MASCOT_JOKES_AND_ABSURD[activeMascot];
    const idx = jokeCursorRef.current[activeMascot] % pool.length;
    jokeCursorRef.current[activeMascot] += 1;
    setPoseKey("joke");
    setSpeechTag("無厘頭冷笑話");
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
    setShowMysteryStage(false);
    setPoseKey("scroll");
    setSpeechTag(`書房一言籤 · ${slip.rank}`);
    const prefix =
      activeMascot === "xuanhu"
        ? "嚶嗚～替你搖出這支「"
        : activeMascot === "shuhe"
        ? "嘎咕～銜來今日一言籤「"
        : "汪嗚！幫你叼出這支「";
    setSpeechLine(`${prefix}${slip.title}」：${slip.tip}`);
    triggerBounce("slip");
    showToastBadge(`抽籤 +${DAILY_INTERACTION_XP.slip} XP`);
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

  // --- Interactive 3-Choice Mystery Box (Replaces Boring Performance System) ---
  const handleToggleMysteryBox = () => {
    setShowMysteryStage((prev) => {
      const next = !prev;
      if (next) {
        setActiveSkit(null);
        setActiveTalisman(null);
        setDrawnSlip(null);
        setMysteryResult(null);
      }
      return next;
    });
  };

  const handlePickMysteryVessel = (vesselIdx: number) => {
    if (shakingVesselIdx !== null) return;
    setShakingVesselIdx(vesselIdx);
    if (mysteryTimerRef.current) window.clearTimeout(mysteryTimerRef.current);

    mysteryTimerRef.current = window.setTimeout(() => {
      const pool = MASCOT_MYSTERY_BOX_OUTCOMES[activeMascot];
      const cursor = mysteryCursorRef.current[activeMascot];
      const pickIdx = (cursor + vesselIdx * 3) % pool.length;
      mysteryCursorRef.current[activeMascot] = cursor + 1;
      const outcome = pool[pickIdx];
      const xpAwarded = onClaimMysteryBox(outcome.bonusXp);

      setShakingVesselIdx(null);
      setMysteryResult({ vesselIdx, outcome, xpAwarded });
      setPoseKey(outcome.rarity === "大吉彩蛋" ? "blush" : "celebrate");
      setSpeechTag(`${mysterySpec.boxName} · ${outcome.rarity}`);
      setSpeechLine(outcome.line);
      triggerBounce("mystery");
      showToastBadge(
        xpAwarded ? `${outcome.rarity} +${outcome.bonusXp} XP` : `${outcome.rarity}（純趣味試玩）`
      );
    }, prefersReduced ? 60 : 380);
  };

  // --- Level-Unlocked Interactive Perks (Lv.2 / Lv.4 / Lv.5) ---
  const handlePlayTrioSkit = () => {
    if (tier.level < 2) {
      showLockedPerkFeedback(2, "三靈小劇場");
      return;
    }
    const skit = TRIO_SKIT_DIALOGUES[skitCursorRef.current % TRIO_SKIT_DIALOGUES.length];
    skitCursorRef.current += 1;
    setActiveSkit(skit);
    setDrawnSlip(null);
    setActiveTalisman(null);
    setShowMysteryStage(false);
    setPoseKey("happy");
    setSpeechTag(`Lv.2 三靈小劇場 · ${skit.title}`);
    setSpeechLine(skit.lines[0]?.text ?? "");
    triggerBounce("skit");
    showToastBadge("劇場開演");
  };

  const handleDrawTalisman = () => {
    if (tier.level < 4) {
      showLockedPerkFeedback(4, "靈獸御守錦囊");
      return;
    }
    const pool = MASCOT_BLESSING_TALISMANS[activeMascot];
    const idx = talismanCursorRef.current[activeMascot] % pool.length;
    talismanCursorRef.current[activeMascot] += 1;
    const talisman = pool[idx];
    setActiveTalisman(talisman);
    setActiveSkit(null);
    setDrawnSlip(null);
    setShowMysteryStage(false);
    setPoseKey("celebrate");
    setSpeechTag(`Lv.4 御守錦囊 · ${talisman.title}`);
    setSpeechLine(talisman.guidance);
    triggerBounce("talisman");
    showToastBadge("親批御守");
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

  const activeSpriteSrc = mascot.poseSprites[poseKey] || mascot.avatarSrc;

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
      className="surface-card rounded-2xl border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3.5"
    >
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
            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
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
            <span className="px-2 py-0.5 rounded-md pill-gold border border-[var(--accent-gold)]/55 text-[10px] font-serif-editorial font-bold inline-flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5" />
              {tier.badgeTitle}
            </span>
          )}
          {streakCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenAchievements("checkin")}
              className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md pill-cinnabar text-[10px] font-mono font-bold cursor-pointer"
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
                  className={`px-2 py-1 rounded-lg text-[11px] font-serif-editorial inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-brand)] text-white font-bold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span>{spec.nameZh}</span>
                  <span
                    className={`text-[9px] font-mono px-1 rounded ${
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
            className={`px-2 py-1 rounded-xl border text-[10.5px] font-serif-editorial inline-flex items-center gap-1 transition-colors cursor-pointer ${
              showDossier
                ? "pill-gold border-[var(--accent-gold)]/60 font-bold"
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
            className={`px-2 py-1 rounded-xl border text-[10.5px] font-serif-editorial inline-flex items-center gap-1 transition-colors cursor-pointer ${
              showHelp
                ? "pill-brand border-[var(--accent-brand)]/60 font-bold"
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
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/40 p-3.5 space-y-2.5 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img
                    src="/mascot/emblems/study-guide-scroll.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 object-contain shrink-0 select-none"
                  />
                  <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                    書房靈獸系統玩法與升級說明
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHelp(false)}
                  className="text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  收合
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    01 · 三靈獨立等級與專屬被動
                  </p>
                  <p className="text-[10.5px] text-[var(--text-secondary)] leading-relaxed">
                    玄小狐、樞小鶴、窯小猊各自獨立累積默契 XP 與 5 階稱號：玄小狐抽「一言籤」附帶毒舌解籤彩蛋、樞小鶴定心落印額外 +1 XP、窯小猊餵小麻糬額外 +1 XP。
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    02 · 摸摸頭連擊 Combo（x3 / x5）
                  </p>
                  <p className="text-[10.5px] text-[var(--text-secondary)] leading-relaxed">
                    3 秒內連續點擊靈獸本體或「摸摸頭」可堆疊心動連擊，第 3 次與第 5 次會觸發專屬害羞新動作圖與隱藏反應（今日額滿後仍可無限連擊解壓）。
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    03 · 三選一靈感盲盒
                  </p>
                  <p className="text-[10.5px] text-[var(--text-secondary)] leading-relaxed">
                    點擊下方「靈感盲盒」可從 3 件宋窯器物（茶盞／星箋／窯珠）任選其一敲開驚喜，最高獲得大吉彩蛋 +3 XP；靈獸達 Lv.3 後每日可開次數升級為 2 次。
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 space-y-1">
                  <p className="font-serif-editorial font-bold text-[var(--text-main)]">
                    04 · 每日配額、定心印與 20 項成就
                  </p>
                  <p className="text-[10.5px] text-[var(--text-secondary)] leading-relaxed">
                    各項互動默契配額於每日午夜重置；完成每日五項互動可累積「書房日課滿貫」，搭配定心呼吸或木魚敲擊可點亮 14 日硃砂印曆與 20 枚成就徽章。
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
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/35 p-3.5 space-y-3 text-[11px]">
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
                        <span className="font-serif-editorial font-bold text-[11px] text-[var(--text-main)] truncate">
                          {spec.nameZh}
                        </span>
                        <span className="text-[9.5px] font-mono tone-brand font-bold">
                          Lv.{info.tier.level}
                        </span>
                      </div>
                      <p className="text-[9.5px] text-[var(--text-muted)] truncate mt-0.5">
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
                <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <img
                    src="/mascot/emblems/level-up-halo.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 object-contain"
                  />
                  {mascot.nameZh}專屬 5 階成長圖鑑
                </span>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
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
                          <span className="text-[9.5px] font-mono text-[var(--text-muted)]">
                            ({t.minXp} XP)
                          </span>
                        </div>
                        <span
                          className={`text-[9.5px] font-mono px-1.5 py-0.5 rounded ${
                            unlocked ? "pill-jade" : "surface-elevated text-[var(--text-muted)]"
                          }`}
                        >
                          {unlocked ? "已解鎖" : "待解鎖"}
                        </span>
                      </div>
                      <ul className="mt-1 pl-4.5 space-y-0.5 text-[10.5px] text-[var(--text-secondary)] list-disc">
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
            <div className="rounded-xl surface-elevated border border-[var(--accent-gold)]/35 p-3.5 space-y-2.5 text-[11.5px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-serif-editorial font-bold text-[var(--text-main)] text-xs">
                    {mascot.nameZh}（{mascot.nameEn}）
                  </span>
                  <span className="text-[var(--text-muted)] ml-1.5 text-[11px]">
                    {mascot.archetypeTag}
                  </span>
                </div>
                <div className="flex items-center gap-1 flex-wrap">
                  {mascot.verbalTics.map((tic) => (
                    <span
                      key={tic}
                      className="px-1.5 py-0.5 rounded-md pill-brand text-[10px] font-serif-editorial"
                    >
                      {tic}
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-serif-editorial tone-gold text-[11.5px]">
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
                <span className="font-semibold text-[var(--text-main)]">反差萌小秘密：</span>
                {mascot.quirk}
              </p>

              {tier.level >= 2 ? (
                <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 space-y-1.5">
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    <span className="font-semibold text-[var(--text-main)]">小小地雷：</span>
                    {mascot.petPeeve}
                  </p>
                  <div className="space-y-1">
                    <span className="font-semibold text-[var(--text-main)] text-[11px]">
                      對書房夥伴的真心吐槽：
                    </span>
                    {otherMascots.map((otherId) => (
                      <p
                        key={otherId}
                        className="text-[11px] text-[var(--text-secondary)] pl-2 border-l-2 border-[var(--accent-brand)]/35"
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
                <p className="text-[10.5px] text-[var(--text-muted)] italic">
                  {mascot.nameZh}升至 Lv.2（{activeTierList[1]?.title}），解鎖「小小地雷」與「三靈互相吐槽卷宗」。
                </p>
              )}

              {tier.level >= 5 ? (
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--accent-gold)]/45 p-2.5 text-[11px] text-[var(--text-secondary)] leading-relaxed">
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
                    className="px-2 py-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]"
                  >
                    {fav}
                  </span>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Mascot Multi-Pose Stage (9 Poses incl. Blush Combo + Lv.4 Orbital Aura) + Live Speech Bubble */}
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

          <button
            type="button"
            onClick={handlePet}
            aria-label={`摸摸${mascot.nameZh}（連點可觸發心動連擊）`}
            className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] flex items-center justify-center cursor-pointer select-none focus:outline-none"
          >
            <m.img
              src={activeSpriteSrc}
              alt={`${mascot.nameZh}（${mascot.species}）`}
              animate={spriteControls}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          </button>

          {/* Live Petting Combo Indicator Pill */}
          <AnimatePresence>
            {comboCount >= 2 && (
              <m.div
                key={`combo-${comboCount}`}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.22, ease: SONG_EASE }}
                className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--accent-cinnabar)]/55 text-[9.5px] font-mono font-bold tone-cinnabar whitespace-nowrap"
              >
                <img
                  src="/mascot/emblems/combo-heart-seal.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-3 h-3 object-contain"
                />
                <span>x{comboCount}</span>
              </m.div>
            )}
          </AnimatePresence>

          {/* Floating +XP / Combo Micro Badge */}
          <AnimatePresence>
            {floatingFeedback && (
              <m.span
                key={floatingFeedback.id}
                initial={{ opacity: 0, y: 4, scale: 0.85 }}
                animate={{ opacity: 1, y: -16, scale: 1 }}
                exit={{ opacity: 0, y: -26 }}
                transition={{ duration: 0.55, ease: SONG_EASE }}
                className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full pill-cinnabar text-[10px] font-mono font-bold"
              >
                {floatingFeedback.text}
              </m.span>
            )}
          </AnimatePresence>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-serif-editorial font-bold tone-brand truncate">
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
              <span className="text-[9.5px] font-mono text-[var(--text-muted)]">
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
              className="text-xs sm:text-[12.5px] text-[var(--text-main)] leading-relaxed"
            >
              {speechLine}
            </m.p>
          </AnimatePresence>

          <p className="text-[10px] text-[var(--text-muted)] truncate">
            {activeName ? `${mascot.nameZh}正陪著${activeName} · ` : ""}
            專屬被動：{mascot.passiveBonus.name}
          </p>
        </div>
      </div>

      {/* 5 Tactile Companion Action Buttons with Level-Aware Remaining Quota & Species Snack Emblem */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        <m.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handlePet}
          className={`rounded-xl surface-elevated border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${
            petLeft === 0
              ? "border-[var(--border-subtle)] opacity-85"
              : "border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/60"
          }`}
        >
          <Heart className="w-3.5 h-3.5 tone-cinnabar" />
          <span className="text-[10.5px] sm:text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            摸摸頭
          </span>
          <span className="text-[9px] font-mono text-[var(--text-muted)] leading-none">
            {petLeft > 0 ? `${petLeft}/${effectiveLimits.pet}` : "可連擊"}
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
            className="w-4 h-4 object-contain select-none"
          />
          <span className="text-[10.5px] sm:text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            餵點心
          </span>
          <span className="text-[9px] font-mono text-[var(--text-muted)] leading-none">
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
          <span className="text-[10.5px] sm:text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            聽笑話
          </span>
          <span className="text-[9px] font-mono text-[var(--text-muted)] leading-none">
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
          <span className="text-[10.5px] sm:text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            一言籤
          </span>
          <span className="text-[9px] font-mono text-[var(--text-muted)] leading-none">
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
          <span className="text-[10.5px] sm:text-[11px] font-serif-editorial font-bold">
            {sealedToday ? "再定心" : "定心印"}
          </span>
          <span className="text-[9px] font-mono opacity-80 leading-none">
            {sealedToday ? "可續練" : activeMascot === "shuhe" ? "+6 XP" : "+5 XP"}
          </span>
        </m.button>
      </div>

      {/* Special Interactive Strip: Mystery Box (Lv.1+) / Trio Skit (Lv.2) / Talisman (Lv.4) / Lv.5 Whisper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        <button
          type="button"
          onClick={handleToggleMysteryBox}
          aria-expanded={showMysteryStage}
          className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-1.5 text-left transition-colors cursor-pointer ${
            showMysteryStage
              ? "pill-gold border-[var(--accent-gold)]/70"
              : "surface-elevated border-[var(--accent-gold)]/45 hover:border-[var(--accent-gold)]"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Gift className="w-3.5 h-3.5 tone-gold shrink-0" />
            <span className="text-[10.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
              靈感盲盒
            </span>
          </div>
          <span className="text-[9px] font-mono tone-gold shrink-0">
            {mysteryLeft}/{mysteryLimit}
          </span>
        </button>

        <button
          type="button"
          onClick={handlePlayTrioSkit}
          className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-1.5 text-left transition-colors cursor-pointer ${
            tier.level >= 2
              ? "surface-elevated border-[var(--accent-brand)]/40 hover:border-[var(--accent-brand)]"
              : "surface-elevated border-[var(--border-subtle)] opacity-70"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <MessageSquare className="w-3.5 h-3.5 tone-brand shrink-0" />
            <span className="text-[10.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
              三靈小劇場
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] shrink-0 inline-flex items-center gap-0.5">
            {tier.level >= 2 ? "Lv.2" : <Lock className="w-2.5 h-2.5" />}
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
            <span className="text-[10.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
              御守錦囊
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] shrink-0 inline-flex items-center gap-0.5">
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
            <span className="text-[10.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
              千年私房話
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] shrink-0 inline-flex items-center gap-0.5">
            {tier.level >= 5 ? "Lv.5" : <Lock className="w-2.5 h-2.5" />}
          </span>
        </button>
      </div>

      {/* Inline Interactive 3-Choice Song-Kiln Mystery Box Mini-Game */}
      <AnimatePresence>
        {showMysteryStage && (
          <m.div
            key={`mystery-${activeMascot}`}
            initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-gold)]/45 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-serif-editorial text-xs font-bold tone-gold">
                    {mascot.nameZh} · {mysterySpec.boxName}
                  </span>
                  <p className="text-[10.5px] text-[var(--text-muted)] mt-0.5">
                    {mysterySpec.subtitle}
                  </p>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  今日剩餘 {mysteryLeft}/{mysteryLimit} 次{tier.level < 3 ? "（Lv.3 升至 2 次）" : ""}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {mysterySpec.vesselLabels.map((label, idx) => {
                  const isShaking = shakingVesselIdx === idx;
                  const isPicked = mysteryResult?.vesselIdx === idx;
                  return (
                    <m.button
                      key={label}
                      type="button"
                      disabled={shakingVesselIdx !== null}
                      onClick={() => handlePickMysteryVessel(idx)}
                      whileHover={prefersReduced ? undefined : { y: -3, scale: 1.03 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                      animate={
                        isShaking && !prefersReduced
                          ? { rotate: [-8, 8, -10, 10, -5, 5, 0], scale: [1, 1.08, 0.96, 1.06, 1] }
                          : isPicked && !prefersReduced
                          ? { scale: [0.95, 1.05, 1] }
                          : undefined
                      }
                      transition={{ duration: 0.36, ease: SONG_EASE }}
                      className={`rounded-xl border p-2.5 flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                        isPicked
                          ? "bg-[var(--bg-card)] border-[var(--accent-gold)]"
                          : "bg-[var(--bg-card)]/75 border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60"
                      }`}
                    >
                      <img
                        src={mysterySpec.emblemSrc}
                        alt=""
                        aria-hidden="true"
                        className="w-9 h-9 object-contain select-none"
                      />
                      <span className="text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
                        {label}
                      </span>
                      <span className="text-[9.5px] text-[var(--text-muted)]">
                        {isShaking ? "開啟中…" : isPicked ? "已揭曉" : "點我翻開"}
                      </span>
                    </m.button>
                  );
                })}
              </div>

              {mysteryResult && (
                <m.div
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: SONG_EASE }}
                  className="rounded-lg bg-[var(--bg-card)] border border-[var(--accent-gold)]/50 px-3 py-2 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial text-xs font-bold text-[var(--text-main)]">
                      {mysteryResult.outcome.title}
                    </span>
                    <span className="px-1.5 py-0.5 rounded pill-cinnabar text-[9.5px] font-mono font-bold">
                      {mysteryResult.outcome.rarity}
                      {mysteryResult.xpAwarded ? ` +${mysteryResult.outcome.bonusXp} XP` : " · 試玩"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {mysteryResult.outcome.line}
                  </p>
                </m.div>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Inline Lv.2 Trio Mini-Theater Card */}
      <AnimatePresence>
        {activeSkit && (
          <m.div
            key={`skit-${activeSkit.id}`}
            initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/45 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial text-xs font-bold tone-brand">
                  三靈小劇場 · {activeSkit.title}
                </span>
                <button
                  type="button"
                  onClick={handlePlayTrioSkit}
                  className="text-[10px] font-serif-editorial font-bold tone-gold hover:underline cursor-pointer"
                >
                  再看下一齣
                </button>
              </div>
              <div className="space-y-1.5">
                {activeSkit.lines.map((line, idx) => {
                  const sp = GENSHU_MASCOT_TRIO[line.speaker];
                  return (
                    <div key={`${activeSkit.id}-${idx}`} className="flex items-start gap-2 text-[11.5px]">
                      <img
                        src={sp.avatarSrc}
                        alt={sp.nameZh}
                        className="w-6 h-6 rounded-full object-contain bg-[var(--bg-card)] border border-[var(--border-subtle)] shrink-0 mt-0.5"
                      />
                      <div className="min-w-0 leading-relaxed text-[var(--text-secondary)]">
                        <strong className="font-serif-editorial text-[var(--text-main)] mr-1">
                          {sp.nameZh}：
                        </strong>
                        {line.text}
                      </div>
                    </div>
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
                className="w-8 h-8 object-contain shrink-0 mt-0.5 select-none"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif-editorial text-xs font-bold tone-cinnabar">
                    {mascot.nameZh}親批 · {activeTalisman.title}
                  </span>
                  <span className="px-1.5 py-0.5 rounded pill-gold text-[9.5px] font-mono">
                    Lv.4 御守
                  </span>
                </div>
                <p className="text-[11.5px] text-[var(--text-main)] leading-relaxed">
                  {activeTalisman.guidance}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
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
                  className="w-8 h-8 object-contain select-none"
                />
                <span className="px-1.5 py-0.5 rounded-md pill-cinnabar border border-[var(--accent-cinnabar)]/40 font-serif-editorial text-[10px] font-bold leading-none">
                  {drawnSlip.slip.rank}
                </span>
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 tone-gold shrink-0" />
                  <span className="font-serif-editorial text-xs font-bold text-[var(--text-main)]">
                    {drawnSlip.slip.title}
                  </span>
                </div>
                <p className="font-serif-editorial text-[11.5px] text-[var(--text-secondary)]">
                  「{drawnSlip.slip.verse}」
                </p>
                <p className="text-[11px] text-[var(--text-muted)] leading-snug">
                  {drawnSlip.slip.tip}
                </p>
                {drawnSlip.xuanhuBonus && (
                  <p className="pt-1 text-[10.5px] tone-brand leading-snug font-serif-editorial">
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
        <span className="text-[10.5px] text-[var(--text-muted)] shrink-0 mr-0.5">
          此刻心情（剩 {moodLeft}/{effectiveLimits.mood}）：
        </span>
        {COMPANION_MOOD_OPTIONS.map((moodOpt) => {
          const active = selectedMood === moodOpt.id;
          return (
            <button
              key={moodOpt.id}
              type="button"
              onClick={() => handleSelectMood(moodOpt.id)}
              className={`px-2.5 py-1 rounded-full border text-[10.5px] transition-colors cursor-pointer ${
                active
                  ? "pill-brand border-[var(--accent-brand)] font-bold"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
              }`}
            >
              {moodOpt.label}
            </button>
          );
        })}
      </div>

      {/* Daily Study Bond Quota & Full-Day Status Micro Bar */}
      <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/mascot/emblems/study-tea-cup.svg"
            alt=""
            aria-hidden="true"
            className="w-5 h-5 object-contain shrink-0 select-none"
          />
          <span className="text-[var(--text-secondary)] truncate">
            今日書房默契{" "}
            <strong className="font-mono text-[var(--text-main)]">
              {dailyQuota.xpEarnedToday} / {effectiveMaxXp}
            </strong>
            {tier.level >= 3 && (
              <span className="ml-1 text-[9.5px] tone-gold font-mono">
                (Lv.{tier.level} 擴容)
              </span>
            )}
          </span>
        </div>
        {fullDayDone ? (
          <span className="px-2 py-0.5 rounded-md pill-gold text-[10px] font-serif-editorial font-bold shrink-0">
            今日五韻全勤達成
          </span>
        ) : (
          <span className="text-[10px] text-[var(--text-muted)] shrink-0">
            完成五項互動解鎖「書房日課滿貫」
          </span>
        )}
      </div>

      {/* Compact 7-Day Cinnabar Check-in Strip + Achievements Launcher */}
      <div className="pt-2 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => onOpenAchievements("checkin")}
          className="flex items-center gap-2 min-w-0 cursor-pointer group"
        >
          <span className="text-[10.5px] font-serif-editorial font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-main)] shrink-0">
            近七日定心印
          </span>
          <div className="flex items-center gap-1">
            {recent7Days.map((day) => {
              const stamped = day.count > 0;
              return (
                <span
                  key={day.dateKey}
                  title={`${day.dateKey}${stamped ? ` · 已定心 ${day.count} 次` : " · 未打卡"}`}
                  className={`w-5 h-5 rounded-md border flex items-center justify-center text-[9px] font-mono transition-colors ${
                    stamped
                      ? "bg-[var(--accent-cinnabar)] border-[var(--accent-cinnabar)] text-white font-bold"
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
          className="px-2.5 py-1 rounded-xl pill-gold border border-[var(--accent-gold)]/50 hover:border-[var(--accent-gold)] text-[11px] font-serif-editorial font-bold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
        >
          <Award className="w-3.5 h-3.5" />
          <span>
            打卡與成就 ({unlockedAchievementCount}/{totalAchievementCount})
          </span>
          <ChevronRight className="w-3 h-3 opacity-80" />
        </button>
      </div>
    </section>
  );
}
