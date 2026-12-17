"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import {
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
} from "@/lib/mascot/genshuTrioProfile";
import {
  COMPANION_MOOD_OPTIONS,
  MASCOT_JOKES_AND_ABSURD,
  MASCOT_MOOD_RESPONSES,
  MASCOT_PET_REACTIONS,
  STUDY_FORTUNE_SLIPS,
  resolveCompanionBondTier,
  type CompanionMoodId,
  type StudyFortuneSlip,
} from "@/lib/mascot/mascotCompanionBank";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

const MASCOT_ORDER: readonly MascotId[] = ["xuanhu", "shuhe", "yaoni"];

const MASCOT_ANIMAL_TAG: Record<MascotId, string> = {
  xuanhu: "靈狐",
  shuhe: "仙鶴",
  yaoni: "瑞獸",
};

export interface CompanionDockCardProps {
  activeMascot: MascotId;
  onSelectMascot: (id: MascotId) => void;
  bondXp: number;
  onAddBondXp: (delta: number) => void;
  streakCount: number;
  sealedToday: boolean;
  onOpenSettlingRitual: () => void;
  activeName?: string;
}

export function CompanionDockCard({
  activeMascot,
  onSelectMascot,
  bondXp,
  onAddBondXp,
  streakCount,
  sealedToday,
  onOpenSettlingRitual,
  activeName,
}: CompanionDockCardProps) {
  const prefersReduced = useReducedMotion();
  const mascot = GENSHU_MASCOT_TRIO[activeMascot];
  const { tier, progressPct } = resolveCompanionBondTier(bondXp);

  const [speechTag, setSpeechTag] = useState("書房陪伴中");
  const [speechLine, setSpeechLine] = useState<string>(
    MASCOT_POKE_BANTER[activeMascot][0]
  );
  const [selectedMood, setSelectedMood] = useState<CompanionMoodId | null>(null);
  const [drawnSlip, setDrawnSlip] = useState<StudyFortuneSlip | null>(null);
  const [floatingFeedback, setFloatingFeedback] = useState<{ id: number; text: string } | null>(null);

  const petCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const jokeCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 0, shuhe: 0, yaoni: 0 });
  const banterCursorRef = useRef<Record<MascotId, number>>({ xuanhu: 1, shuhe: 1, yaoni: 1 });
  const moodCursorRef = useRef<Record<string, number>>({});
  const slipCursorRef = useRef<number>(Math.floor(Date.now() / 86_400_000) % STUDY_FORTUNE_SLIPS.length);
  const feedbackIdRef = useRef(0);
  const spriteControls = useAnimationControls();

  // Refresh greeting line when user switches active mascot
  useEffect(() => {
    const pool = MASCOT_POKE_BANTER[activeMascot];
    const idx = banterCursorRef.current[activeMascot] % pool.length;
    banterCursorRef.current[activeMascot] += 1;
    setSpeechTag(`${mascot.nameZh}報到`);
    setSpeechLine(pool[idx]);
  }, [activeMascot, mascot.nameZh]);

  const triggerBounce = (intense = false) => {
    if (!prefersReduced) {
      void spriteControls.start({
        y: [0, intense ? -10 : -7, 1, -2, 0],
        scaleX: [1, 1.1, 0.93, 1.03, 1],
        scaleY: [1, 0.88, 1.08, 0.98, 1],
        rotate: [0, intense ? -6 : 4.5, intense ? 5 : -3, 0],
        transition: { duration: 0.44, ease: SONG_EASE },
      });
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

  const handlePet = () => {
    const pool = MASCOT_PET_REACTIONS[activeMascot];
    const idx = petCursorRef.current[activeMascot] % pool.length;
    petCursorRef.current[activeMascot] += 1;
    setSpeechTag("摸摸頭");
    setSpeechLine(pool[idx]);
    triggerBounce(true);
    onAddBondXp(2);
    showToastBadge("默契 +2");
  };

  const handleJoke = () => {
    const pool = MASCOT_JOKES_AND_ABSURD[activeMascot];
    const idx = jokeCursorRef.current[activeMascot] % pool.length;
    jokeCursorRef.current[activeMascot] += 1;
    setSpeechTag("無厘頭冷笑話");
    setSpeechLine(pool[idx]);
    triggerBounce(false);
    onAddBondXp(1);
    showToastBadge("笑意 +1");
  };

  const handleDrawSlip = () => {
    const slip = STUDY_FORTUNE_SLIPS[slipCursorRef.current % STUDY_FORTUNE_SLIPS.length];
    slipCursorRef.current += 1;
    setDrawnSlip(slip);
    setSpeechTag(`書房一言籤 · ${slip.rank}`);
    const prefix =
      activeMascot === "xuanhu"
        ? "嚶嗚～替你搖出這支「"
        : activeMascot === "shuhe"
        ? "嘎咕～銜來今日一言籤「"
        : "汪嗚！幫你叼出這支「";
    setSpeechLine(`${prefix}${slip.title}」：${slip.tip}`);
    triggerBounce(true);
    onAddBondXp(2);
    showToastBadge("抽籤 +2");
  };

  const handleSelectMood = (moodId: CompanionMoodId) => {
    setSelectedMood(moodId);
    const pool = MASCOT_MOOD_RESPONSES[moodId][activeMascot];
    const key = `${moodId}:${activeMascot}`;
    const idx = (moodCursorRef.current[key] ?? 0) % pool.length;
    moodCursorRef.current[key] = idx + 1;
    const moodMeta = COMPANION_MOOD_OPTIONS.find((m) => m.id === moodId);
    setSpeechTag(`心情回應 · ${moodMeta?.label ?? ""}`);
    setSpeechLine(pool[idx]);
    triggerBounce(false);
    onAddBondXp(1);
    showToastBadge("陪伴 +1");
  };

  return (
    <section
      aria-label="書房靈獸陪伴閣"
      className="surface-card rounded-2xl border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3.5"
    >
      {/* Header: Title + Switchable Mascot Trio + Bond Tier */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="font-serif-editorial text-[14.5px] font-bold text-[var(--text-main)] tracking-[0.04em]">
            書房靈獸陪伴
          </h2>
          <span className="px-2 py-0.5 rounded-md pill-brand text-[10px] font-mono font-bold">
            Lv.{tier.level} {tier.title}
          </span>
          {streakCount > 0 && (
            <span className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md pill-cinnabar text-[10px] font-mono font-bold">
              <Flame className="w-2.5 h-2.5" />
              定心 {streakCount} 天
            </span>
          )}
        </div>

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
      </div>

      {/* Mascot Avatar + Live Speech Bubble */}
      <div className="flex items-start gap-3.5 rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5">
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={handlePet}
            aria-label={`摸摸${mascot.nameZh}`}
            className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] flex items-center justify-center cursor-pointer select-none focus:outline-none"
          >
            <motion.img
              src={mascot.avatarSrc}
              alt={`${mascot.nameZh}（${MASCOT_ANIMAL_TAG[activeMascot]}）`}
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
              {mascot.nameZh}正陪著{activeName}在玄樞書房小憩，點下方按鈕互動或隨時來做定心呼吸。
            </p>
          )}
        </div>
      </div>

      {/* 4 Tactile Companion Action Buttons */}
      <div className="grid grid-cols-4 gap-2">
        <motion.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handlePet}
          className="rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/60 py-2 px-1.5 flex flex-col items-center gap-1 cursor-pointer transition-colors"
        >
          <Heart className="w-3.5 h-3.5 tone-cinnabar" />
          <span className="text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            摸摸頭
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handleJoke}
          className="rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 py-2 px-1.5 flex flex-col items-center gap-1 cursor-pointer transition-colors"
        >
          <Smile className="w-3.5 h-3.5 tone-gold" />
          <span className="text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            聽笑話
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={handleDrawSlip}
          className="rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] py-2 px-1.5 flex flex-col items-center gap-1 cursor-pointer transition-colors"
        >
          <ScrollText className="w-3.5 h-3.5 tone-brand" />
          <span className="text-[11px] font-serif-editorial font-bold text-[var(--text-main)]">
            抽一言籤
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          onClick={onOpenSettlingRitual}
          className={`rounded-xl border py-2 px-1.5 flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            sealedToday
              ? "pill-cinnabar border-[var(--accent-cinnabar)]/50"
              : "surface-elevated border-[var(--border-strong)] hover:border-[var(--accent-brand)]"
          }`}
        >
          <Wind className={`w-3.5 h-3.5 ${sealedToday ? "" : "tone-jade"}`} />
          <span className="text-[11px] font-serif-editorial font-bold">
            {sealedToday ? "再定心" : "定心儀式"}
          </span>
        </motion.button>
      </div>

      {/* Inline Drawn Fortune Slip Card */}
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
              <div className="shrink-0 px-2 py-1 rounded-lg pill-cinnabar border border-[var(--accent-cinnabar)]/40 text-center">
                <div className="text-[9.5px] font-mono opacity-85">一言籤</div>
                <div className="font-serif-editorial text-xs font-bold leading-tight">
                  {drawnSlip.rank}
                </div>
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
          此刻心情：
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
    </section>
  );
}
