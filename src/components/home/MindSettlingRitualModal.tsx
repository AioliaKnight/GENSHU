"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  Award,
  Check,
  Flame,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
  X,
} from "lucide-react";
import {
  GENSHU_MASCOT_TRIO,
  type MascotId,
} from "@/lib/mascot/genshuTrioProfile";
import { MASCOT_SETTLE_PRAISE } from "@/lib/mascot/mascotCompanionBank";
import type { SettlingModeId } from "@/lib/mascot/companionAchievements";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

type RitualMode = SettlingModeId;
type BreathPhase = "idle" | "inhale" | "hold" | "exhale" | "complete";

interface BreathConfig {
  label: string;
  sub: string;
  cycles: number;
  inhaleSec: number;
  holdSec: number;
  exhaleSec: number;
}

const BREATH_CONFIGS: Record<"quick-breath" | "deep-breath", BreathConfig> = {
  "quick-breath": {
    label: "三息定心",
    sub: "3 輪 · 30 秒",
    cycles: 3,
    inhaleSec: 4,
    holdSec: 2,
    exhaleSec: 4,
  },
  "deep-breath": {
    label: "深沉歸息",
    sub: "4 輪 · 56 秒",
    cycles: 4,
    inhaleSec: 4,
    holdSec: 4,
    exhaleSec: 6,
  },
};

const WOODEN_FISH_WORDS = ["靜", "緩", "定", "明", "安", "息", "清", "順", "圓"] as const;

/** Pure Web Audio API warm wooden-fish knock or singing-bowl harmonic (zero external audio files). */
function playZenTone(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  kind: "wood" | "breath" | "bowl"
): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;

    if (kind === "wood") {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(520, now);
      osc1.frequency.exponentialRampToValueAtTime(390, now + 0.08);
      osc2.frequency.setValueAtTime(1040, now);
      osc2.frequency.exponentialRampToValueAtTime(760, now + 0.06);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.26);
      osc2.stop(now + 0.26);
      return;
    }

    if (kind === "breath") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(432, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
      return;
    }

    [396, 594].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.12 : 0.055, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0006, now + 1.85);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.9);
    });
  } catch {
    // ignore unsupported audio contexts
  }
}

export interface MindSettlingRitualModalProps {
  open: boolean;
  onClose: () => void;
  onComplete: (modeLabel: string, modeId: SettlingModeId) => void;
  onOpenAchievements?: () => void;
  companionId?: MascotId;
  streakCount?: number;
  sealedToday?: boolean;
}

export function MindSettlingRitualModal({
  open,
  onClose,
  onComplete,
  onOpenAchievements,
  companionId = "yaoni",
  streakCount = 0,
  sealedToday = false,
}: MindSettlingRitualModalProps) {
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState<RitualMode>("quick-breath");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [phase, setPhase] = useState<BreathPhase>("idle");
  const [cycleIndex, setCycleIndex] = useState(0);
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState(0);

  const [tapCount, setTapCount] = useState(0);
  const [ripples, setRipples] = useState<{ id: number; word: string }[]>([]);
  const [praiseLine, setPraiseLine] = useState("");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const rippleIdRef = useRef(0);
  const praiseCursorRef = useRef(0);

  const companion = GENSHU_MASCOT_TRIO[companionId];

  const resetRitual = useCallback(() => {
    setPhase("idle");
    setCycleIndex(0);
    setPhaseSecondsLeft(0);
    setTapCount(0);
    setRipples([]);
  }, []);

  useEffect(() => {
    if (!open) {
      resetRitual();
    }
  }, [open, resetRitual]);

  const finishRitual = useCallback(
    (modeLabel: string, completedMode: SettlingModeId) => {
      setPhase("complete");
      const pool = MASCOT_SETTLE_PRAISE[companionId];
      const line = pool[praiseCursorRef.current % pool.length];
      praiseCursorRef.current += 1;
      setPraiseLine(line);
      if (soundEnabled) playZenTone(audioCtxRef, "bowl");
      try {
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          navigator.vibrate([16, 40, 22]);
        }
      } catch {
        // ignore
      }
      onComplete(modeLabel, completedMode);
    },
    [companionId, onComplete, soundEnabled]
  );

  // Guided breathing timer machine
  useEffect(() => {
    if (!open || mode === "wooden-fish" || phase === "idle" || phase === "complete") return;
    const cfg = BREATH_CONFIGS[mode];

    if (phaseSecondsLeft > 1) {
      const t = window.setTimeout(() => setPhaseSecondsLeft((s) => s - 1), 1000);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      if (phase === "inhale") {
        setPhase("hold");
        setPhaseSecondsLeft(cfg.holdSec);
      } else if (phase === "hold") {
        setPhase("exhale");
        setPhaseSecondsLeft(cfg.exhaleSec);
        if (soundEnabled) playZenTone(audioCtxRef, "breath");
      } else if (phase === "exhale") {
        const nextCycle = cycleIndex + 1;
        if (nextCycle >= cfg.cycles) {
          finishRitual(cfg.label, mode);
        } else {
          setCycleIndex(nextCycle);
          setPhase("inhale");
          setPhaseSecondsLeft(cfg.inhaleSec);
          if (soundEnabled) playZenTone(audioCtxRef, "breath");
        }
      }
    }, 1000);
    return () => window.clearTimeout(t);
  }, [open, mode, phase, phaseSecondsLeft, cycleIndex, soundEnabled, finishRitual]);

  const handleStartBreathing = () => {
    if (mode === "wooden-fish") return;
    const cfg = BREATH_CONFIGS[mode];
    setCycleIndex(0);
    setPhase("inhale");
    setPhaseSecondsLeft(cfg.inhaleSec);
    if (soundEnabled) playZenTone(audioCtxRef, "breath");
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(12);
      }
    } catch {
      // ignore
    }
  };

  const handleWoodenFishTap = () => {
    if (phase === "complete") return;
    const next = tapCount + 1;
    const word = WOODEN_FISH_WORDS[(next - 1) % WOODEN_FISH_WORDS.length];
    const id = ++rippleIdRef.current;

    setTapCount(next);
    setRipples((prev) => [...prev.slice(-4), { id, word }]);
    if (soundEnabled) playZenTone(audioCtxRef, "wood");
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(14);
      }
    } catch {
      // ignore
    }

    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1050);

    if (next >= WOODEN_FISH_WORDS.length) {
      window.setTimeout(() => {
        finishRitual("靜心敲木魚", "wooden-fish");
      }, 360);
    }
  };

  const switchMode = (nextMode: RitualMode) => {
    setMode(nextMode);
    resetRitual();
  };

  const breathCfg = mode === "wooden-fish" ? BREATH_CONFIGS["quick-breath"] : BREATH_CONFIGS[mode];
  const ringScale =
    phase === "inhale"
      ? 1.18
      : phase === "hold"
      ? 1.18
      : phase === "exhale"
      ? 0.78
      : phase === "complete"
      ? 1.04
      : 0.9;

  const ringDuration =
    phase === "inhale"
      ? breathCfg.inhaleSec
      : phase === "hold"
      ? 0.4
      : phase === "exhale"
      ? breathCfg.exhaleSec
      : 0.5;

  const phaseTitle =
    phase === "inhale"
      ? "緩緩吸氣"
      : phase === "hold"
      ? "輕輕安住"
      : phase === "exhale"
      ? "慢慢吐氣"
      : phase === "complete"
      ? "定心落印完成"
      : "準備開始";

  const phaseHint =
    phase === "inhale"
      ? "感受氣息沉入丹田，把肩膀輕輕放開"
      : phase === "hold"
      ? "留住這一秒的清澈與平靜"
      : phase === "exhale"
      ? "把心裡的雜訊與緊繃緩緩吐出去"
      : phase === "complete"
      ? "硃砂印已落定，打卡紀錄與成就進度已自動更新"
      : mode === "wooden-fish"
      ? "輕點中央青瓷木魚九響，每一下皆是一次歸心"
      : `跟著光環完成 ${breathCfg.cycles} 輪呼吸，最後落下今日硃砂定心印`;

  const progressRatio =
    phase === "complete"
      ? 1
      : mode === "wooden-fish"
      ? tapCount / WOODEN_FISH_WORDS.length
      : phase === "idle"
      ? 0
      : (cycleIndex + (phase === "inhale" ? 0.33 : phase === "hold" ? 0.66 : 0.95)) /
        breathCfg.cycles;

  // Strictly keep the SAME companion across idle -> active -> complete (zero species-swap!)
  const companionPoseSrc =
    phase === "complete"
      ? companion.poseSprites.happy
      : phase !== "idle"
      ? companionId === "yaoni"
        ? "/mascot/yaoni-seal-charge.svg"
        : companion.poseSprites.zen
      : companion.poseSprites.idle;

  const circumference = 2 * Math.PI * 82;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="玄樞定心儀式"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="relative w-full max-w-md rounded-2xl surface-card border border-[var(--border-strong)] p-5 sm:p-6 space-y-4 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-8 h-8 rounded-xl pill-cinnabar border border-[var(--accent-cinnabar)]/40 flex items-center justify-center shrink-0">
                  <Wind className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-serif-editorial text-base font-bold text-[var(--text-main)] leading-tight">
                    書房定心儀式
                  </h2>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {streakCount > 0 ? `已連續定心 ${streakCount} 天` : "用幾十秒把心神帶回當下"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  aria-label={soundEnabled ? "關閉清音" : "開啟清音"}
                  title={soundEnabled ? "清音已開啟" : "目前靜音"}
                  className="w-8 h-8 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5 tone-brand" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="關閉定心視窗"
                  className="w-8 h-8 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mode Selector Pills */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)]">
              {(
                [
                  { id: "quick-breath", label: "三息定心", sub: "30 秒呼吸" },
                  { id: "deep-breath", label: "深沉歸息", sub: "56 秒 4-4-6" },
                  { id: "wooden-fish", label: "靜心木魚", sub: "9 響敲擊" },
                ] as const
              ).map((item) => {
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => switchMode(item.id)}
                    className={`rounded-lg px-2 py-2 text-center transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--accent-brand)] text-white font-bold"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <div className="text-[length:var(--type-meta)] font-serif-editorial leading-tight">{item.label}</div>
                    <div className={`text-[length:var(--type-meta)] mt-0.5 ${active ? "text-white/85" : "text-[var(--text-muted)]"}`}>
                      {item.sub}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Centerpiece Stage */}
            <div className="relative flex flex-col items-center justify-center py-4">
              <div className="relative w-52 h-52 flex items-center justify-center">
                {/* Ambient Breathing Halo */}
                <m.div
                  aria-hidden="true"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: mode === "wooden-fish" ? (tapCount > 0 ? [1, 1.08, 1] : 1) : ringScale,
                          opacity: phase === "idle" ? 0.35 : phase === "complete" ? 0.55 : 0.72,
                        }
                  }
                  transition={{
                    duration: mode === "wooden-fish" ? 0.35 : ringDuration,
                    ease: "easeInOut",
                  }}
                  className={`absolute w-40 h-40 rounded-full border-2 ${
                    phase === "complete"
                      ? "border-[var(--accent-cinnabar)]/55 bg-[var(--accent-cinnabar)]/10"
                      : "border-[var(--accent-brand)]/45 bg-[var(--accent-brand)]/10"
                  }`}
                />

                {/* Secondary Outer Pulse Ring */}
                <m.div
                  aria-hidden="true"
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale:
                            phase === "inhale" || phase === "hold"
                              ? 1.32
                              : phase === "complete"
                              ? 1.16
                              : 0.94,
                          opacity: phase === "inhale" || phase === "hold" ? 0.38 : 0.16,
                        }
                  }
                  transition={{ duration: ringDuration, ease: "easeInOut" }}
                  className="absolute w-40 h-40 rounded-full border border-[var(--accent-gold)]/50"
                />

                {/* Wooden Fish Tap Ripples & Floating Calligraphy Words */}
                <AnimatePresence>
                  {ripples.map((r) => (
                    <React.Fragment key={r.id}>
                      <m.span
                        aria-hidden="true"
                        initial={{ scale: 0.65, opacity: 0.85 }}
                        animate={{ scale: 1.55, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.85, ease: SONG_EASE }}
                        className="pointer-events-none absolute w-36 h-36 rounded-full border-2 border-[var(--accent-brand)]"
                      />
                      <m.span
                        aria-hidden="true"
                        initial={{ y: -8, opacity: 0, scale: 0.8 }}
                        animate={{ y: -74, opacity: [0, 1, 0], scale: 1.15 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.95, ease: SONG_EASE }}
                        className="pointer-events-none absolute font-serif-editorial text-lg font-bold tone-gold"
                      >
                        {r.word}
                      </m.span>
                    </React.Fragment>
                  ))}
                </AnimatePresence>

                {/* SVG Circular Progress Track */}
                <svg
                  className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                  viewBox="0 0 184 184"
                  aria-hidden="true"
                >
                  <circle
                    cx="92"
                    cy="92"
                    r="82"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="3"
                  />
                  <m.circle
                    cx="92"
                    cy="92"
                    r="82"
                    fill="none"
                    stroke={phase === "complete" ? "var(--accent-cinnabar)" : "var(--accent-brand)"}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset: circumference * (1 - progressRatio) }}
                    transition={{ duration: 0.45, ease: SONG_EASE }}
                  />
                </svg>

                {/* Center Interactive Core with Song-Kiln SVG Emblems */}
                {phase === "complete" ? (
                  <m.div
                    initial={prefersReduced ? false : { scale: 1.7, rotate: -10, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18 }}
                    className="relative z-10 w-28 h-28 rounded-2xl pill-cinnabar border-2 border-[var(--accent-cinnabar)] flex flex-col items-center justify-center gap-0.5"
                  >
                    <img
                      src="/mascot/emblems/cinnabar-seal-hanko.svg"
                      alt="定心落印"
                      className="w-14 h-14 object-contain select-none" loading="lazy" decoding="async" />
                    <span className="text-xs font-mono font-semibold opacity-95 inline-flex items-center gap-0.5">
                      <Check className="w-3 h-3" />
                      已落印
                    </span>
                  </m.div>
                ) : mode === "wooden-fish" ? (
                  <m.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                    onClick={handleWoodenFishTap}
                    className="relative z-10 w-32 h-32 rounded-full surface-elevated border-2 border-[var(--accent-brand)]/70 hover:border-[var(--accent-brand)] flex flex-col items-center justify-center gap-0.5 cursor-pointer select-none touch-manipulation"
                  >
                    <img
                      src="/mascot/emblems/wooden-fish-celadon.svg"
                      alt="青瓷靜心木魚"
                      className="w-12 h-12 object-contain pointer-events-none select-none" loading="lazy" decoding="async" />
                    <span className="text-[length:var(--type-meta)] font-mono tone-brand font-semibold">
                      {tapCount} / {WOODEN_FISH_WORDS.length} 響
                    </span>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">輕敲定心</span>
                  </m.button>
                ) : phase === "idle" ? (
                  <m.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                    onClick={handleStartBreathing}
                    className="relative z-10 w-32 h-32 rounded-full btn-imperial flex flex-col items-center justify-center gap-1 cursor-pointer select-none"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span className="font-serif-editorial text-sm font-bold tracking-wider">
                      開始呼吸
                    </span>
                    <span className="text-[length:var(--type-meta)] opacity-85">{breathCfg.sub}</span>
                  </m.button>
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center text-center">
                    <span className="font-serif-editorial text-lg font-bold text-[var(--text-main)]">
                      {phaseTitle}
                    </span>
                    <span className="font-mono text-3xl font-bold tone-brand mt-0.5">
                      {phaseSecondsLeft}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)] mt-1">
                      第 {cycleIndex + 1} / {breathCfg.cycles} 輪
                    </span>
                  </div>
                )}
              </div>

              {/* Phase Guidance Copy */}
              <div className="mt-2 text-center space-y-1 max-w-xs">
                <p className="text-[13px] font-medium text-[var(--text-secondary)] leading-[1.8]">
                  {phaseHint}
                </p>
              </div>
            </div>

            {/* Companion Presence Strip */}
            <div className="flex items-center gap-3 rounded-xl surface-elevated border border-[var(--border-subtle)] px-3.5 py-2.5">
              <m.img
                key={companionPoseSrc}
                src={companionPoseSrc}
                alt={companion.nameZh}
                animate={
                  prefersReduced
                    ? undefined
                    : phase === "complete"
                    ? { y: [0, -7, 0], rotate: [-3, 3, 0], scale: [1, 1.07, 1] }
                    : phase === "inhale"
                    ? { scale: 1.08, y: -3 }
                    : phase === "exhale"
                    ? { scale: 0.96, y: 1 }
                    : { y: [0, -3, 0] }
                }
                transition={
                  phase === "complete"
                    ? { duration: 0.7, ease: SONG_EASE }
                    : phase === "inhale" || phase === "exhale"
                    ? { duration: ringDuration, ease: "easeInOut" }
                    : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
                }
                className="w-14 h-14 object-contain shrink-0 select-none pointer-events-none"
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5 text-[length:var(--type-meta)]">
                  <span className="font-serif-editorial font-bold tone-brand">
                    {companion.nameZh}
                  </span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">
                    {phase === "complete" ? "為你掌燈落印" : "陪你同步呼吸中"}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {phase === "complete"
                    ? praiseLine
                    : phase === "idle"
                    ? sealedToday
                      ? "今天已經落過定心印了，隨時覺得心浮氣躁都可以再來靜心一次喔。"
                      : "選一個最順手的節奏，我就在旁邊陪你一起把心安頓下來。"
                    : "不用急，只要跟著光環慢慢吐納就好，我在旁邊幫你守著時間。"}
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {phase === "complete" ? (
                <>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={resetRitual}
                      className="px-2.5 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>再靜心</span>
                    </button>
                    {onOpenAchievements && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenAchievements();
                        }}
                        className="px-2.5 py-2 rounded-xl pill-gold border border-[var(--accent-gold)]/55 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>看打卡與成就</span>
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3.5 py-2 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>帶著平靜出發</span>
                  </button>
                </>
              ) : phase !== "idle" ? (
                <>
                  <button
                    type="button"
                    onClick={resetRitual}
                    className="px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                  >
                    重新開始
                  </button>
                  <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    完成後將自動蓋上今日硃砂定心印
                  </span>
                </>
              ) : (
                <div className="w-full flex items-center justify-between text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  <span>{sealedToday ? "今日已落印（可隨時重複練習）" : "完成儀式即獲得今日定心印與默契值"}</span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-main)] font-semibold cursor-pointer"
                  >
                    稍後再做
                  </button>
                </div>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
