"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  ChevronRight,
  Flame,
  Heart,
  ScrollText,
  Smile,
  Sparkles,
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
  MASCOT_FAVORITE_SNACK,
  MASCOT_JOKES_AND_ABSURD,
  MASCOT_MOOD_RESPONSES,
  MASCOT_PET_REACTIONS,
  MASCOT_QUOTA_FULL_LINES,
  MASCOT_SHICHEN_WHISPERS,
  MASCOT_SNACK_REACTIONS,
  STUDY_FORTUNE_SLIPS,
  resolveCompanionBondTier,
  resolveShichenPeriod,
  type CompanionMoodId,
  type CompanionQuotaKind,
  type StudyFortuneSlip,
} from "@/lib/mascot/mascotCompanionBank";
import {
  DAILY_INTERACTION_LIMITS,
  DAILY_INTERACTION_XP,
  MAX_DAILY_BOND_XP,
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
  const { tier, progressPct } = resolveCompanionBondTier(bondXp);

  const [poseKey, setPoseKey] = useState<MascotPoseKey>("idle");
  const [showDossier, setShowDossier] = useState(false);
  const [speechTag, setSpeechTag] = useState("書房陪伴中");
  const [speechLine, setSpeechLine] = useState<string>(
    MASCOT_POKE_BANTER[activeMascot][0]
  );
  const [selectedMood, setSelectedMood] = useState<CompanionMoodId | null>(null);
  const [drawnSlip, setDrawnSlip] = useState<StudyFortuneSlip | null>(null);
  const [floatingFeedback, setFloatingFeedback] = useState<{ id: number; text: string } | null>(null);

  const petCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const snackCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const jokeCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const quotaCursorRef = useRef<Record<string, number>>({});
  const moodCursorRef = useRef<Record<string, number>>({});
  const slipCursorRef = useRef<number>(Math.floor(Date.now() / 86_400_000) % STUDY_FORTUNE_SLIPS.length);
  const feedbackIdRef = useRef(0);
  const spriteControls = useAnimationControls();

  // Preload all 7 expressive poses for the active mascot for zero-flicker pose transitions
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
    setSpeechTag(`${mascot.nameZh} · ${mascot.species}`);
    setSpeechLine(line);
  }, [activeMascot, mascot.nameZh, mascot.species]);

  const triggerBounce = (style: "pet" | "snack" | "joke" | "slip" | "mood" | "full") => {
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
      } else if (style === "joke") {
        void spriteControls.start({
          rotate: [0, -8, 8, -5, 4, 0],
          y: [0, -5, 0, -3, 0],
          scale: [1, 1.05, 0.98, 1.03, 1],
          transition: { duration: 0.52, ease: SONG_EASE },
        });
      } else if (style === "slip") {
        void spriteControls.start({
          y: [0, -9, 0, -5, 0],
          scale: [1, 1.08, 0.96, 1.04, 1],
          transition: { duration: 0.46, ease: SONG_EASE },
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
        navigator.vibrate(10);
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
    }, 1150);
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
    setPoseKey("celebrate");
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

  const activeSpriteSrc = mascot.poseSprites[poseKey] || mascot.avatarSrc;

  const petLeft = getRemainingQuota(dailyQuota, "pet");
  const snackLeft = getRemainingQuota(dailyQuota, "snack");
  const jokeLeft = getRemainingQuota(dailyQuota, "joke");
  const slipLeft = getRemainingQuota(dailyQuota, "slip");
  const moodLeft = getRemainingQuota(dailyQuota, "mood");
  const fullDayDone = isFullDayRitualComplete(dailyQuota);

  return (
    <section
      aria-label="書房靈獸陪伴閣"
      className="surface-card rounded-2xl border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3.5"
    >
      {/* Header: Title + Bond Tier + Switchable Mascot Trio + Character Dossier Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          <h2 className="font-serif-editorial text-[14.5px] font-bold text-[var(--text-main)] tracking-[0.04em]">
            書房靈獸陪伴
          </h2>
          <span className="px-2 py-0.5 rounded-md pill-brand text-[10px] font-mono font-bold">
            Lv.{tier.level} {tier.title}
          </span>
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

      {/* Expandable Mascot Character Bible Dossier */}
      <AnimatePresence>
        {showDossier && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: SONG_EASE }}
            className="overflow-hidden"
          >
            <div className="rounded-xl surface-elevated border border-[var(--accent-gold)]/35 p-3.5 space-y-2 text-[11.5px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-serif-editorial font-bold text-[var(--text-main)] text-xs">
                    {mascot.nameZh}（{mascot.nameEn}）
                  </span>
                  <span className="text-[var(--text-muted)] ml-1.5 text-[11px]">
                    {mascot.epithet}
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

      {/* Mascot Multi-Pose Stage + Live Speech Bubble */}
      <div className="flex items-start gap-3.5 rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5">
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={handlePet}
            aria-label={`摸摸${mascot.nameZh}`}
            className="relative w-16 h-16 sm:w-[74px] sm:h-[74px] flex items-center justify-center cursor-pointer select-none focus:outline-none"
          >
            <motion.img
              src={activeSpriteSrc}
              alt={`${mascot.nameZh}（${mascot.species}）`}
              animate={spriteControls}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          </button>

          {/* Floating +XP Micro Badge */}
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
            <span className="text-[10.5px] font-serif-editorial font-bold tone-brand">
              {speechTag}
            </span>
            <div className="flex items-center gap-1.5">
              <div className="w-16 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-brand)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[9.5px] font-mono text-[var(--text-muted)]">
                {bondXp}
              </span>
            </div>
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

      {/* 5 Tactile Companion Action Buttons with Per-Day Remaining Quota & Species Snack Emblem */}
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
            {petLeft > 0 ? `${petLeft}/${DAILY_INTERACTION_LIMITS.pet}` : "已滿"}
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
            {snackLeft > 0 ? `${snackLeft}/${DAILY_INTERACTION_LIMITS.snack}` : "吃飽"}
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
            {jokeLeft > 0 ? `${jokeLeft}/${DAILY_INTERACTION_LIMITS.joke}` : "已滿"}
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
            {slipLeft > 0 ? `${slipLeft}/${DAILY_INTERACTION_LIMITS.slip}` : "已滿"}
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
          此刻心情（剩 {moodLeft}/{DAILY_INTERACTION_LIMITS.mood}）：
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
              {dailyQuota.xpEarnedToday} / {MAX_DAILY_BOND_XP}
            </strong>
          </span>
        </div>
        {fullDayDone ? (
          <span className="px-2 py-0.5 rounded-md pill-gold text-[10px] font-serif-editorial font-bold shrink-0">
            今日五韻全勤達成
          </span>
        ) : (
          <span className="text-[10px] text-[var(--text-muted)] shrink-0">
            完成五項互動解鎖「書房滿韻日」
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
