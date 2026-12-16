"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import { XUANHU_CHARACTER_BIBLE, XUANHU_POSES, type XuanHuPose } from "@/lib/mascot/xuanhuProfile";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export interface XuanHuMascotProps {
  pose: XuanHuPose;
  /** Rendered visual width/height in pixels (default 64) */
  size?: number;
  /** Intensify motion when an associated ritual is actively running (e.g. coin tossing) */
  active?: boolean;
  /** Optional custom whisper line shown on tap/poke */
  whisper?: string;
  /** Enable interactive click/tap poke bounce + speech bubble (default true) */
  interactive?: boolean;
  /** Where the speech bubble aligns horizontally relative to the mascot */
  bubbleAlign?: "left" | "center" | "right";
  className?: string;
}

function getPoseAnimation(pose: XuanHuPose, active: boolean): TargetAndTransition {
  switch (pose) {
    case "joy-jump":
      return {
        y: [0, active ? -9 : -6, 0],
        scaleY: [1, 1.05, 0.96, 1],
        rotate: [0, -2, 2, 0],
        transition: {
          duration: active ? 0.95 : 1.75,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "mochi-melt":
      return {
        scaleX: [1, 1.06, 1],
        scaleY: [1, 0.94, 1],
        y: [0, 1.5, 0],
        transition: {
          duration: 3.1,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "peek-tail":
      return {
        y: [2.5, -2.5, 2.5],
        rotate: [-1.4, 1.4, -1.4],
        transition: {
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "coin-shake":
      return active
        ? {
            rotate: [-6, 6, -5, 5, 0],
            y: [0, -4, 0, -3, 0],
            scale: [1, 1.04, 1],
            transition: {
              duration: 0.42,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }
        : {
            rotate: [-2.2, 2.2, -1.5, 1.5, 0],
            y: [0, -1.5, 0],
            transition: {
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          };
    case "sleep-bubble":
      return {
        rotate: [-1.6, 1.6, -1.6],
        scale: [0.99, 1.025, 0.99],
        transition: {
          duration: 3.8,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
    case "hug-tail":
    default:
      return {
        y: [0, -3.5, 0],
        rotate: [-1.2, 1.2, -1.2],
        transition: {
          duration: 2.9,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
  }
}

/**
 * Interactive Animated 玄小狐 (Xuan-Hu) Companion Component
 * - 6 bespoke pose-specific 60fps Framer Motion idle/active animations
 * - Click/tap poke bounce + gentle haptic + Song-edition character whisper bubble
 * - Fully respects prefers-reduced-motion and renders crisply on both Yang & Yin themes
 */
export function XuanHuMascot({
  pose,
  size = 64,
  active = false,
  whisper,
  interactive = true,
  bubbleAlign = "right",
  className = "",
}: XuanHuMascotProps) {
  const prefersReduced = useReducedMotion();
  const meta = XUANHU_POSES[pose];
  const [whisperIdx, setWhisperIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [pokeTick, setPokeTick] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const currentWhisper = whisper || meta.whispers[whisperIdx % meta.whispers.length];

  const handlePoke = () => {
    if (!interactive) return;
    setPokeTick((t) => t + 1);
    setWhisperIdx((i) => (i + 1) % meta.whispers.length);
    setShowBubble(true);

    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(10);
      }
    } catch {
      // ignore unsupported environments
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setShowBubble(false);
    }, 3200);
  };

  const bubbleAlignClass =
    bubbleAlign === "left"
      ? "left-0"
      : bubbleAlign === "center"
      ? "left-1/2 -translate-x-1/2"
      : "right-0";

  const motionProps = prefersReduced ? undefined : getPoseAnimation(pose, active);

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ambient Sparkle Accent for joy-jump / active coin-shake */}
      {!prefersReduced && (pose === "joy-jump" || (pose === "coin-shake" && active)) && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--accent-gold)]"
        />
      )}

      {/* Ambient Gentle Sleep Drift Dot for sleep-bubble */}
      {!prefersReduced && pose === "sleep-bubble" && (
        <motion.span
          aria-hidden="true"
          animate={{ y: [2, -8], opacity: [0, 0.75, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute -top-1 right-1 text-[9px] font-mono tone-brand font-bold"
        >
          z
        </motion.span>
      )}

      {interactive ? (
        <motion.button
          type="button"
          onClick={handlePoke}
          whileTap={prefersReduced ? undefined : { scale: 0.9 }}
          aria-label={`${XUANHU_CHARACTER_BIBLE.nameZh}（${meta.title}）— 點擊互動`}
          title={`${XUANHU_CHARACTER_BIBLE.nameZh} · ${meta.subtitle}（點一下聽他說話）`}
          className="relative w-full h-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand)] rounded-2xl"
        >
          <motion.img
            key={`${pose}-${pokeTick}`}
            src={meta.imageSrc}
            alt={meta.alt}
            width={size}
            height={size}
            draggable={false}
            animate={motionProps}
            className="w-full h-full object-contain pointer-events-none drop-shadow-[0_2px_6px_rgba(20,24,22,0.12)]"
          />
        </motion.button>
      ) : (
        <motion.img
          key={pose}
          src={meta.imageSrc}
          alt={meta.alt}
          width={size}
          height={size}
          draggable={false}
          animate={motionProps}
          className="w-full h-full object-contain pointer-events-none drop-shadow-[0_2px_6px_rgba(20,24,22,0.12)]"
        />
      )}

      {/* Fleeting Song-Edition Character Whisper Bubble on Poke */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            role="status"
            initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.24, ease: SONG_EASE }}
            className={`absolute bottom-full mb-2 z-40 w-max max-w-[210px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-strong)] shadow-sm text-[11px] font-serif-editorial text-[var(--text-main)] leading-snug pointer-events-none ${bubbleAlignClass}`}
          >
            <span className="tone-brand font-bold mr-1">{XUANHU_CHARACTER_BIBLE.nameZh}：</span>
            <span>{currentWhisper}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
