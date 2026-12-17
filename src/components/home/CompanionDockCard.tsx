"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Heart,
  Lock,
  MessageSquare,
  ScrollText,
  Shield,
  Smile,
  Sparkles,
  Star,
  Wand2,
  Wind,
} from "lucide-react";
import {
  GENSHU_MASCOT_TRIO,
  MASCOT_POKE_BANTER,
  type MascotId,
  type MascotPoseKey,
} from "@/lib/mascot/genshuTrioProfile";
import {
  COMPANION_BOND_TIERS,
  COMPANION_MOOD_OPTIONS,
  MASCOT_BLESSING_TALISMANS,
  MASCOT_FAVORITE_SNACK,
  MASCOT_JOKES_AND_ABSURD,
  MASCOT_LEVEL_FIVE_WHISPERS,
  MASCOT_MOOD_RESPONSES,
  MASCOT_PET_REACTIONS,
  MASCOT_QUOTA_FULL_LINES,
  MASCOT_SHICHEN_WHISPERS,
  MASCOT_SIGNATURE_TRICKS,
  MASCOT_SNACK_REACTIONS,
  STUDY_FORTUNE_SLIPS,
  TRIO_SKIT_DIALOGUES,
  resolveCompanionBondTier,
  resolveShichenPeriod,
  type CompanionMoodId,
  type CompanionQuotaKind,
  type MascotBlessingTalisman,
  type StudyFortuneSlip,
  type TrioSkitDialogue,
} from "@/lib/mascot/mascotCompanionBank";
import {
  DAILY_INTERACTION_XP,
  getEffectiveDailyLimits,
  getEffectiveMaxDailyBondXp,
  getRemainingQuota,
  isFullDayRitualComplete,
  type CalendarStampDay,
  type DailyCompanionQuota,
} from "@/lib/mascot/companionAchievements";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

const MASCOT_ORDER: readonly MascotId[] = ["xuanhu", "shuhe", "yaoni"];

export type CompanionInteractionKind = CompanionQuotaKind;

export interface CompanionDockCardProps {
  activeMascot: MascotId;
  onSelectMascot: (id: MascotId) => void;
  bondXp: number;
  streakCount: number;
  sealedToday: boolean;
  dailyQuota: DailyCompanionQuota;
  onAttemptInteraction: (kind: CompanionInteractionKind) => boolean;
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
  bondXp,
  streakCount,
  sealedToday,
  dailyQuota,
  onAttemptInteraction,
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
  const { tier, progressPct, toNext } = resolveCompanionBondTier(bondXp);
  const effectiveLimits = getEffectiveDailyLimits(tier.level);
  const effectiveMaxXp = getEffectiveMaxDailyBondXp(tier.level);

  const [poseKey, setPoseKey] = useState<MascotPoseKey>("idle");
  const [showDossier, setShowDossier] = useState(false);
  const [showBondPerks, setShowBondPerks] = useState(false);
  const [speechTag, setSpeechTag] = useState("書房陪伴中");
  const [speechLine, setSpeechLine] = useState<string>(
    MASCOT_POKE_BANTER[activeMascot][0]
  );
  const [selectedMood, setSelectedMood] = useState<CompanionMoodId | null>(null);
  const [drawnSlip, setDrawnSlip] = useState<StudyFortuneSlip | null>(null);
  const [activeSkit, setActiveSkit] = useState<TrioSkitDialogue | null>(null);
  const [activeTalisman, setActiveTalisman] = useState<MascotBlessingTalisman | null>(null);
  const [floatingFeedback, setFloatingFeedback] = useState<{ id: number; text: string } | null>(null);

  const petCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const snackCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const jokeCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const trickCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const talismanCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const lv5CursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const skitCursorRef = useRef<number>(Math.floor(Date.now() / 3_600_000) % TRIO_SKIT_DIALOGUES.length);
  const quotaCursorRef = useRef<Record<string, number>>({});
  const moodCursorRef = useRef<Record<string, number>>({});
  const slipCursorRef = useRef<number>(Math.floor(Date.now() / 86_400_000) % STUDY_FORTUNE_SLIPS.length);
  const feedbackIdRef = useRef(0);
  const spriteControls = useAnimationControls();

  // Preload all 9 expressive poses (including snack & trick) for zero-flicker transitions
  useEffect(() => {
    if (typeof window === "undefined") return;
    Object.values(mascot.poseSprites).forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [mascot.poseSprites]);

  // Refresh greeting line with time-of-day Shichen whisper when switching active mascot
  useEffect(() => {
    const period = resolveShichenPeriod();
    const whispers = MASCOT_SHICHEN_WHISPERS[period][activeMascot];
    const line = whispers[new Date().getDate() % whispers.length] || MASCOT_POKE_BANTER[activeMascot][0];
    setPoseKey("idle");
    setActiveTalisman(null);
    setSpeechTag(`${mascot.nameZh} · ${mascot.species}`);
    setSpeechLine(line);
  }, [activeMascot, mascot.nameZh, mascot.species]);

  const triggerBounce = (
    style: "pet" | "snack" | "joke" | "slip" | "mood" | "full" | "trick" | "skit" | "talisman"
  ) => {
    if (!prefersReduced) {
      if (style === "pet") {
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
      } else if (style === "trick") {
        if (activeMascot === "xuanhu") {
          void spriteControls.start({
            y: [0, -14, -2, -9, 0],
            rotate: [0, -10, 12, -5, 0],
            scale: [1, 1.15, 0.96, 1.08, 1],
            transition: { duration: 0.68, ease: SONG_EASE },
          });
        } else if (activeMascot === "shuhe") {
          void spriteControls.start({
            y: [0, -15, 0, -10, 0],
            rotate: [0, -9, 9, -6, 6, 0],
            scaleY: [1, 1.12, 0.92, 1.07, 1],
            transition: { duration: 0.72, ease: SONG_EASE },
          });
        } else {
          void spriteControls.start({
            rotate: [0, -14, 14, -10, 8, 0],
            y: [0, -8, 2, -6, 0],
            scaleX: [1, 1.12, 0.94, 1.08, 1],
            scaleY: [1, 0.9, 1.1, 0.95, 1],
            transition: { duration: 0.72, ease: SONG_EASE },
          });
        }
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
        navigator.vibrate(style === "trick" ? [12, 30, 14] : 10);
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
    const targetTier = COMPANION_BOND_TIERS.find((t) => t.level === requiredLevel);
    const needXp = Math.max(0, (targetTier?.minXp ?? 0) - bondXp);
    setPoseKey("joke");
    setSpeechTag(`Lv.${requiredLevel} ${targetTier?.title ?? ""}解鎖`);
    const prefix =
      activeMascot === "xuanhu"
        ? "嚶嗚～"
        : activeMascot === "shuhe"
        ? "嘎咕～"
        : "汪嗚～";
    setSpeechLine(
      `${prefix}「${perkName}」要等到默契達 Lv.${requiredLevel}（還差 ${needXp} XP）才會正式開啟喔，多來摸摸頭或完成定心印就能很快解鎖！`
    );
    triggerBounce("full");
    showToastBadge(`還差 ${needXp} XP`);
  };

  const handlePet = () => {
    if (!onAttemptInteraction("pet")) {
      showQuotaFullFeedback("pet", "摸摸頭");
      return;
    }
    const pool = MASCOT_PET_REACTIONS[activeMascot];
    const idx = petCursorRef.current[activeMascot] % pool.length;
    petCursorRef.current[activeMascot] += 1;
    setPoseKey("happy");
    setSpeechTag("摸摸頭");
    setSpeechLine(pool[idx]);
    triggerBounce("pet");
    showToastBadge(`默契 +${DAILY_INTERACTION_XP.pet}`);
  };

  const handleFeedSnack = () => {
    if (!onAttemptInteraction("snack")) {
      showQuotaFullFeedback("snack", `餵點心 · ${favoriteSnack.name}`);
      return;
    }
    const pool = MASCOT_SNACK_REACTIONS[activeMascot];
    const idx = snackCursorRef.current[activeMascot] % pool.length;
    snackCursorRef.current[activeMascot] += 1;
    setPoseKey("snack");
    setSpeechTag(`餵點心 · ${favoriteSnack.name}`);
    setSpeechLine(pool[idx]);
    triggerBounce("snack");
    showToastBadge(`${favoriteSnack.name} +${DAILY_INTERACTION_XP.snack}`);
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
    showToastBadge(`笑意 +${DAILY_INTERACTION_XP.joke}`);
  };

  const handleDrawSlip = () => {
    if (!onAttemptInteraction("slip")) {
      showQuotaFullFeedback("slip", "書房一言籤");
      return;
    }
    const slip = STUDY_FORTUNE_SLIPS[slipCursorRef.current % STUDY_FORTUNE_SLIPS.length];
    slipCursorRef.current += 1;
    setDrawnSlip(slip);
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
    triggerBounce("slip");
    showToastBadge(`抽籤 +${DAILY_INTERACTION_XP.slip}`);
  };

  const handleSelectMood = (moodId: CompanionMoodId) => {
    setSelectedMood(moodId);
    const moodMeta = COMPANION_MOOD_OPTIONS.find((m) => m.id === moodId);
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
    showToastBadge(`陪伴 +${DAILY_INTERACTION_XP.mood}`);
  };

  // --- Level-Unlocked Interactive Perks (Lv.2 / Lv.3 / Lv.4 / Lv.5) ---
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
    setPoseKey("happy");
    setSpeechTag(`Lv.2 三靈小劇場 · ${skit.title}`);
    setSpeechLine(skit.lines[0]?.text ?? "");
    triggerBounce("skit");
    showToastBadge("劇場開演");
  };

  const handlePerformSignatureTrick = () => {
    if (tier.level < 3) {
      showLockedPerkFeedback(3, `${mascot.hiddenTalent.name}才藝秀`);
      return;
    }
    const pool = MASCOT_SIGNATURE_TRICKS[activeMascot];
    const idx = trickCursorRef.current[activeMascot] % pool.length;
    trickCursorRef.current[activeMascot] += 1;
    setPoseKey("trick");
    setSpeechTag(`Lv.3 專屬才藝 · ${mascot.hiddenTalent.name}`);
    setSpeechLine(pool[idx]);
    triggerBounce("trick");
    showToastBadge(mascot.hiddenTalent.name);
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
    setSpeechTag(`Lv.5 千年靈契 · ${mascot.nameZh}的心底話`);
    setSpeechLine(pool[idx]);
    triggerBounce("mood");
    showToastBadge("千年靈契");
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
      {/* Header: Title + Interactive Bond Level Pill + Honorary Seal (Lv.5) + Mascot Trio Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-wrap">
          <h2 className="font-serif-editorial text-[14.5px] font-bold text-[var(--text-main)] tracking-[0.04em]">
            書房靈獸陪伴
          </h2>
          <button
            type="button"
            onClick={() => setShowBondPerks((v) => !v)}
            aria-expanded={showBondPerks}
            title="檢視各等級解鎖獎勵與權益"
            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
              showBondPerks
                ? "pill-gold border border-[var(--accent-gold)]/60"
                : "pill-brand hover:opacity-90"
            }`}
          >
            <span>
              Lv.{tier.level} {tier.title}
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

        <div className="flex items-center gap-1.5">
          {/* Mascot Trio Switcher */}
          <div className="inline-flex items-center gap-1 p-0.5 rounded-xl surface-elevated border border-[var(--border-subtle)]">
            {MASCOT_ORDER.map((id) => {
              const spec = GENSHU_MASCOT_TRIO[id];
              const isSelected = id === activeMascot;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectMascot(id)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-serif-editorial transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-brand)] text-white font-bold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {spec.nameZh}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowDossier((v) => !v)}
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
        </div>
      </div>

      {/* Expandable Bond Level Unlock Roadmap (Lv.1 -> Lv.5) */}
      <AnimatePresence>
        {showBondPerks && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/35 p-3.5 space-y-2.5 text-[11px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                  靈獸默契等級解鎖圖鑑
                </span>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
                  {tier.level < 5
                    ? `目前 ${bondXp} XP · 距 Lv.${tier.level + 1} 還差 ${toNext} XP`
                    : `已達滿級 Lv.5（${bondXp} XP）· 全特權已解鎖`}
                </span>
              </div>
              <div className="space-y-1.5">
                {COMPANION_BOND_TIERS.map((t) => {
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Deepened Mascot Character Bible Dossier */}
      <AnimatePresence>
        {showDossier && (
          <motion.div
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
                <span className="font-semibold text-[var(--text-main)]">最愛點心：</span>
                {favoriteSnack.name}（{favoriteSnack.desc}）
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                <span className="font-semibold text-[var(--text-main)]">反差萌小秘密：</span>
                {mascot.quirk}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                <span className="font-semibold text-[var(--text-main)]">專屬才藝（Lv.3）：</span>
                {mascot.hiddenTalent.name}——{mascot.hiddenTalent.desc}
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
                      <p key={otherId} className="text-[11px] text-[var(--text-secondary)] pl-2 border-l-2 border-[var(--accent-brand)]/35">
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
                  默契升至 Lv.2 案頭知己，解鎖「小小地雷」與「三靈互相吐槽卷宗」。
                </p>
              )}

              {tier.level >= 5 ? (
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--accent-gold)]/45 p-2.5 text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  <span className="font-serif-editorial font-bold tone-gold block mb-0.5">
                    千年靈契 · 給你的心底話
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot Multi-Pose Stage (9 Poses + Lv.4 Rotating Orbital Aura) + Live Speech Bubble */}
      <div className="flex items-start gap-3.5 rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5">
        <div className="relative shrink-0">
          {/* Lv.4+ Unlocked Song-Kiln Rotating Star-Orbit Aura Ring */}
          {tier.level >= 4 && (
            <motion.svg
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
            </motion.svg>
          )}

          <button
            type="button"
            onClick={handlePet}
            aria-label={`摸摸${mascot.nameZh}`}
            className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] flex items-center justify-center cursor-pointer select-none focus:outline-none"
          >
            <motion.img
              src={activeSpriteSrc}
              alt={`${mascot.nameZh}（${mascot.species}）`}
              animate={spriteControls}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          </button>

          {/* Floating +XP / Trick Micro Badge */}
          <AnimatePresence>
            {floatingFeedback && (
              <motion.span
                key={floatingFeedback.id}
                initial={{ opacity: 0, y: 4, scale: 0.85 }}
                animate={{ opacity: 1, y: -16, scale: 1 }}
                exit={{ opacity: 0, y: -26 }}
                transition={{ duration: 0.55, ease: SONG_EASE }}
                className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full pill-cinnabar text-[10px] font-mono font-bold"
              >
                {floatingFeedback.text}
              </motion.span>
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
              title="點擊查看等級解鎖圖鑑"
              className="flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <div className="w-16 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-brand)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[9.5px] font-mono text-[var(--text-muted)]">
                {bondXp}
              </span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={`${activeMascot}-${speechLine}`}
              initial={prefersReduced ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -2 }}
              transition={{ duration: 0.2 }}
              className="text-xs sm:text-[12.5px] text-[var(--text-main)] leading-relaxed"
            >
              {speechLine}
            </motion.p>
          </AnimatePresence>

          {activeName && (
            <p className="text-[10px] text-[var(--text-muted)]">
              {mascot.nameZh}正陪著{activeName}在玄樞書房小憩，每日互動額度午夜重置。
            </p>
          )}
        </div>
      </div>

      {/* 5 Tactile Companion Action Buttons with Level-Aware Remaining Quota & Species Snack Emblem */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        <motion.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handlePet}
          className={`rounded-xl surface-elevated border py-2 px-1 flex flex-col items-center gap-0.5 cursor-pointer transition-colors ${
            petLeft === 0
              ? "border-[var(--border-subtle)] opacity-70"
              : "border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/60"
          }`}
        >
          <Heart className="w-3.5 h-3.5 tone-cinnabar" />
          <span className="text-[10.5px] sm:text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            摸摸頭
          </span>
          <span className="text-[9px] font-mono text-[var(--text-muted)] leading-none">
            {petLeft > 0 ? `${petLeft}/${effectiveLimits.pet}` : "已滿"}
          </span>
        </motion.button>

        <motion.button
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
        </motion.button>

        <motion.button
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
        </motion.button>

        <motion.button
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
        </motion.button>

        <motion.button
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
            {sealedToday ? "可續練" : "+5 XP"}
          </span>
        </motion.button>
      </div>

      {/* Level-Unlocked Special Companion Perks Strip (Lv.2 / Lv.3 / Lv.4 / Lv.5) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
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
          onClick={handlePerformSignatureTrick}
          className={`rounded-xl border px-2.5 py-1.5 flex items-center justify-between gap-1.5 text-left transition-colors cursor-pointer ${
            tier.level >= 3
              ? "surface-elevated border-[var(--accent-gold)]/45 hover:border-[var(--accent-gold)]"
              : "surface-elevated border-[var(--border-subtle)] opacity-70"
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Wand2 className="w-3.5 h-3.5 tone-gold shrink-0" />
            <span className="text-[10.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
              專屬才藝秀
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] shrink-0 inline-flex items-center gap-0.5">
            {tier.level >= 3 ? "Lv.3" : <Lock className="w-2.5 h-2.5" />}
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

      {/* Inline Lv.2 Trio Mini-Theater Card */}
      <AnimatePresence>
        {activeSkit && (
          <motion.div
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline Lv.4 Mascot-Signed Blessing Talisman Card */}
      <AnimatePresence>
        {activeTalisman && (
          <motion.div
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline Drawn Fortune Slip Card with Gold Fortune Tube Emblem */}
      <AnimatePresence>
        {drawnSlip && (
          <motion.div
            key={drawnSlip.id}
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
                  {drawnSlip.rank}
                </span>
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 tone-gold shrink-0" />
                  <span className="font-serif-editorial text-xs font-bold text-[var(--text-main)]">
                    {drawnSlip.title}
                  </span>
                </div>
                <p className="font-serif-editorial text-[11.5px] text-[var(--text-secondary)]">
                  「{drawnSlip.verse}」
                </p>
                <p className="text-[11px] text-[var(--text-muted)] leading-snug">
                  {drawnSlip.tip}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Daily Mood Empathy Strip */}
      <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
        <span className="text-[10.5px] text-[var(--text-muted)] shrink-0 mr-0.5">
          此刻心情（剩 {moodLeft}/{effectiveLimits.mood}）：
        </span>
        {COMPANION_MOOD_OPTIONS.map((m) => {
          const active = selectedMood === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectMood(m.id)}
              className={`px-2.5 py-1 rounded-full border text-[10.5px] transition-colors cursor-pointer ${
                active
                  ? "pill-brand border-[var(--accent-brand)] font-bold"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
              }`}
            >
              {m.label}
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
