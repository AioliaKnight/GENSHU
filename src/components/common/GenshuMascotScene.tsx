"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useAnimationControls,
  useReducedMotion,
  type TargetAndTransition,
} from "framer-motion";
import { X } from "lucide-react";
import {
  GENSHU_MASCOT_TRIO,
  MASCOT_POKE_BANTER,
  MASCOT_SCENES,
  MASCOT_SCENE_LIST,
  type MascotAccent,
  type MascotId,
  type MascotMotionPreset,
  type MascotSceneId,
} from "@/lib/mascot/genshuTrioProfile";
import { MASCOT_JOKES_AND_ABSURD } from "@/lib/mascot/mascotCompanionBank";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

function getMotionForPreset(preset: MascotMotionPreset, active: boolean): TargetAndTransition {
  switch (preset) {
    case "joy-bounce":
      return {
        y: [0, active ? -9 : -6, 0],
        scaleY: [1, 1.05, 0.96, 1],
        rotate: [0, -2.5, 2.5, 0],
        transition: { duration: active ? 0.88 : 1.7, repeat: Infinity, ease: "easeInOut" },
      };
    case "coin-shake":
      return active
        ? {
            rotate: [-6, 6, -5, 5, 0],
            y: [0, -4, 0, -3, 0],
            scale: [1, 1.04, 1],
            transition: { duration: 0.42, repeat: Infinity, ease: "easeInOut" },
          }
        : {
            rotate: [-2.4, 2.4, -1.6, 1.6, 0],
            y: [0, -2, 0],
            transition: { duration: 2.1, repeat: Infinity, ease: "easeInOut" },
          };
    case "wing-flutter":
      return {
        y: [0, -5.5, -1.5, -6, 0],
        rotate: [-2, 2.5, -1.8, 2, 0],
        scale: [1, 1.03, 0.99, 1.03, 1],
        transition: { duration: active ? 1.15 : 2.1, repeat: Infinity, ease: "easeInOut" },
      };
    case "bell-chime":
      return {
        rotate: [-4, 4, -3, 3, 0],
        y: [0, -2.5, 0],
        transition: { duration: 1.9, repeat: Infinity, ease: "easeInOut" },
      };
    case "seal-pulse":
      return {
        scale: [1, active ? 1.07 : 1.035, 1],
        y: [0, -2, 0],
        transition: { duration: active ? 1.2 : 2.5, repeat: Infinity, ease: "easeInOut" },
      };
    case "sleep-drift":
      return {
        scaleX: [1, 1.035, 1],
        scaleY: [1, 0.97, 1],
        rotate: [-1.2, 1.2, -1.2],
        transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
      };
    case "peek-sway":
      return {
        y: [2, -2.5, 2],
        rotate: [-1.8, 1.8, -1.8],
        transition: { duration: 2.7, repeat: Infinity, ease: "easeInOut" },
      };
    case "roll-wiggle":
      return {
        rotate: [-5, 5, -4, 4, -5],
        y: [0, -2, 1, -2, 0],
        transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
      };
    case "compass-tilt":
      return {
        rotate: [-3.2, 3.2, -3.2],
        y: [0, -2.5, 0],
        transition: { duration: 3.0, repeat: Infinity, ease: "easeInOut" },
      };
    case "tea-steam":
      return {
        y: [0, -2, 0],
        scale: [0.99, 1.02, 0.99],
        transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
      };
    case "orbit-gaze":
      return {
        y: [0, -4, 0],
        rotate: [-1.5, 1.5, -1.5],
        transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
      };
    case "seal-charge":
      return {
        scale: [1, 1.07, 1.02, 1.09, 1],
        y: [0, -3.5, -1, -4.5, 0],
        rotate: [-2.2, 2.2, -1.8, 1.8, 0],
        transition: { duration: 0.58, repeat: Infinity, ease: "easeInOut" },
      };
    case "lantern-sway":
      return {
        y: [0, -3, 0],
        rotate: [-2.4, 2.4, -2.4],
        transition: { duration: 3.1, repeat: Infinity, ease: "easeInOut" },
      };
    case "giggle-shake":
      return {
        y: [0, -3.5, 0, -2.5, 0],
        rotate: [-3.5, 3.5, -2.5, 2.5, 0],
        scale: [1, 1.04, 0.98, 1.03, 1],
        transition: { duration: active ? 0.95 : 1.8, repeat: Infinity, ease: "easeInOut" },
      };
    case "happy-spin-hop":
      return {
        y: [0, -9, 1, -4, 0],
        scaleX: [1, 0.94, 1.07, 0.98, 1],
        scaleY: [1, 1.08, 0.93, 1.03, 1],
        rotate: [0, -4, 4, -2, 0],
        transition: { duration: active ? 0.95 : 1.75, repeat: Infinity, ease: "easeInOut" },
      };
    case "zen-ripple":
      return {
        scale: [0.97, 1.045, 0.97],
        y: [0, -3, 0],
        transition: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
      };
    case "head-bob-wink":
      return {
        rotate: [-4.5, 4.5, -2.5, 2.5, -4.5],
        y: [0, -3, 0, -2, 0],
        transition: { duration: 2.3, repeat: Infinity, ease: "easeInOut" },
      };
    case "star-orbit-twirl":
      return {
        y: [0, -10, -2, -7, 0],
        rotate: [0, -7, 8, -4, 0],
        scale: [1, 1.08, 0.97, 1.05, 1],
        transition: { duration: active ? 1.0 : 1.9, repeat: Infinity, ease: "easeInOut" },
      };
    case "crane-ballet-hop":
      return {
        y: [0, -11, 0, -6, 0],
        rotate: [-6, 6, -4, 4, -6],
        scaleY: [1, 1.07, 0.94, 1.04, 1],
        transition: { duration: active ? 0.95 : 1.75, repeat: Infinity, ease: "easeInOut" },
      };
    case "belly-bounce-roll":
      return {
        rotate: [-9, 9, -7, 7, -9],
        y: [0, -5, 2, -4, 0],
        scaleX: [1, 1.07, 0.95, 1.05, 1],
        scaleY: [1, 0.94, 1.06, 0.96, 1],
        transition: { duration: active ? 1.05 : 2.0, repeat: Infinity, ease: "easeInOut" },
      };
    case "aura-levitate":
      return {
        y: [0, -7, -2, -8, 0],
        scale: [0.99, 1.04, 1.0, 1.04, 0.99],
        transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
      };
    case "brush-swirl":
      return {
        x: [0, 3.5, 0, -3.5, 0],
        y: [0, -5, -1.5, -6, 0],
        rotate: [-2.8, 3.6, -1.8, 2.8, -2.8],
        scale: [1, 1.04, 0.99, 1.04, 1],
        transition: { duration: active ? 1.35 : 2.5, repeat: Infinity, ease: "easeInOut" },
      };
    case "lantern-glide":
      return {
        x: [-4, 4, -4],
        y: [0, -7, -2, -6, 0],
        rotate: [-3.5, 2.5, -3.5],
        scale: [0.99, 1.03, 0.99],
        transition: { duration: active ? 1.6 : 2.9, repeat: Infinity, ease: "easeInOut" },
      };
    case "drum-cheer-bounce":
      return {
        y: [0, -9, 1, -7, 0],
        scaleX: [1, 0.94, 1.08, 0.95, 1],
        scaleY: [1, 1.08, 0.92, 1.06, 1],
        rotate: [-4.5, 4.5, -3.5, 3.5, -4.5],
        transition: { duration: active ? 0.78 : 1.45, repeat: Infinity, ease: "easeInOut" },
      };
    case "celestial-twirl":
      return {
        y: [0, -8, -3, -9, 0],
        rotate: [-5, 5, -3, 4, -5],
        scale: [0.98, 1.06, 1.0, 1.05, 0.98],
        transition: { duration: active ? 1.2 : 2.4, repeat: Infinity, ease: "easeInOut" },
      };
    case "float-breathe":
    default:
      return {
        y: [0, -3.5, 0],
        scale: [0.99, 1.02, 0.99],
        transition: { duration: 2.9, repeat: Infinity, ease: "easeInOut" },
      };
  }
}

function accentColorVar(accent: MascotAccent): string {
  if (accent === "cinnabar") return "var(--accent-cinnabar)";
  if (accent === "gold") return "var(--accent-gold)";
  return "var(--accent-brand)";
}

export interface MascotBubblePayload {
  mascotName: string;
  text: string;
  seq: number;
}

export interface GenshuMascotSceneProps {
  scene: MascotSceneId;
  /** Optional preferred mascot override synced across pages */
  preferredMascot?: MascotId;
  /** Visual width/height in pixels (default 62) */
  size?: number;
  /** Intensify motion & resonance when an associated ritual is active */
  active?: boolean;
  /** Optional custom whisper overriding the scene's built-in whispers */
  whisper?: string;
  /** Enable click/tap bounce + haptic + speech bubble (default true) */
  interactive?: boolean;
  bubbleAlign?: "left" | "center" | "right";
  /** Render the floating bubble above or below the mascot (default "top") */
  bubblePlacement?: "top" | "bottom";
  /** Render the built-in floating bubble (set false when host renders it inline) */
  showFloatingBubble?: boolean;
  /** Optional callback fired when tap dialogue opens, cycles, or auto-dismisses */
  onBubbleChange?: (payload: MascotBubblePayload | null) => void;
  className?: string;
}

/**
 * Unified 60fps Animated Component for GENSHU's 3 Mascots × 41 Scenarios.
 * Renders edge-to-edge zero-white-rim transparent PNGs with zero-flicker
 * imperative squash-and-stretch tap physics, contextual micro-particles,
 * haptic feedback, and rich Zero-Emoji whispers + multi-poke banter.
 */
export function GenshuMascotScene({
  scene,
  preferredMascot,
  size = 62,
  active = false,
  whisper,
  interactive = true,
  bubbleAlign = "right",
  bubblePlacement = "top",
  showFloatingBubble = true,
  onBubbleChange,
  className = "",
}: GenshuMascotSceneProps) {
  const prefersReduced = useReducedMotion();
  const baseSpec = MASCOT_SCENES[scene] ?? MASCOT_SCENES["home-morning"];
  const matchedSpec =
    preferredMascot && preferredMascot !== baseSpec.mascot
      ? MASCOT_SCENE_LIST.find(
          (item) => item.mascot === preferredMascot && item.motion === baseSpec.motion
        ) ??
        MASCOT_SCENE_LIST.find((item) => item.mascot === preferredMascot) ??
        baseSpec
      : baseSpec;
  const spec =
    preferredMascot && preferredMascot !== baseSpec.mascot
      ? { ...baseSpec, mascot: matchedSpec.mascot, imageSrc: matchedSpec.imageSrc }
      : baseSpec;
  const character = GENSHU_MASCOT_TRIO[spec.mascot];
  const banterPool = MASCOT_POKE_BANTER[spec.mascot];
  const jokePool = MASCOT_JOKES_AND_ABSURD[spec.mascot];

  const [activeLine, setActiveLine] = useState<string>(spec.whispers[0] ?? "");
  const [lineSeq, setLineSeq] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  const sceneCursorRef = useRef(0);
  const banterCursorRef = useRef(0);
  const jokeCursorRef = useRef(0);
  const tapCountRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const pokeControls = useAnimationControls();
  const onBubbleChangeRef = useRef(onBubbleChange);
  onBubbleChangeRef.current = onBubbleChange;

  // Keep whisper cursor fresh when scene switches
  useEffect(() => {
    sceneCursorRef.current = 0;
    setActiveLine(spec.whispers[0] ?? "");
  }, [scene, spec.whispers]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const currentWhisper = whisper || activeLine || spec.whispers[0] || "";
  const accentColor = accentColorVar(spec.accent);

  const handlePoke = () => {
    if (!interactive) return;

    tapCountRef.current += 1;
    const tapNum = tapCountRef.current;

    // Pick next dialogue: rotate across scene whispers, playful animal banter,
    // and goofy/absurd jokes so every tap feels lively, cute, and unpredictable.
    let nextText = whisper || spec.whispers[0] || "";
    if (!whisper) {
      const slot = tapNum % 4;
      if (slot === 0 && jokePool.length > 0) {
        nextText = jokePool[jokeCursorRef.current % jokePool.length];
        jokeCursorRef.current += 1;
        setActiveLine(nextText);
      } else if (slot === 2 && banterPool.length > 0) {
        nextText = banterPool[banterCursorRef.current % banterPool.length];
        banterCursorRef.current += 1;
        setActiveLine(nextText);
      } else {
        nextText = spec.whispers[sceneCursorRef.current % spec.whispers.length];
        sceneCursorRef.current += 1;
        setActiveLine(nextText);
      }
    }

    setLineSeq(tapNum);
    setShowBubble(true);
    onBubbleChangeRef.current?.({
      mascotName: character.nameZh,
      text: nextText,
      seq: tapNum,
    });

    // Zero-flicker elastic squash-and-stretch hop (never unmounts <img> or dips opacity)
    if (!prefersReduced) {
      const tilt = tapNum % 2 === 0 ? 5.5 : -5.5;
      void pokeControls.start({
        y: [0, -7, 1, -2, 0],
        scaleX: [1, 1.09, 0.94, 1.03, 1],
        scaleY: [1, 0.9, 1.08, 0.98, 1],
        rotate: [0, tilt, -tilt * 0.5, 0],
        transition: { duration: 0.42, ease: SONG_EASE },
      });
    }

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
      onBubbleChangeRef.current?.(null);
    }, 5600);
  };

  const bubbleAlignClass =
    bubbleAlign === "left"
      ? "left-0"
      : bubbleAlign === "center"
      ? "left-1/2 -translate-x-1/2"
      : "right-0";

  const bubblePlacementClass =
    bubblePlacement === "bottom" ? "top-full mt-2.5" : "bottom-full mb-2.5";

  const caretAlignClass =
    bubbleAlign === "left"
      ? "left-5"
      : bubbleAlign === "center"
      ? "left-1/2 -translate-x-1/2"
      : "right-5";

  const caretPlacementClass =
    bubblePlacement === "bottom"
      ? "-top-1 border-t border-l"
      : "-bottom-1 border-b border-r";

  const motionProps = prefersReduced ? undefined : getMotionForPreset(spec.motion, active);

  const spriteVisual = (
    <m.div
      animate={pokeControls}
      className="w-full h-full flex items-center justify-center pointer-events-none will-change-transform"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <m.div
          key={spec.imageSrc}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.16, ease: SONG_EASE }}
          className="w-full h-full flex items-center justify-center pointer-events-none"
        >
          <m.img
            src={spec.imageSrc}
            alt={`${character.nameZh}：${spec.title}`}
            width={size}
            height={size}
            loading="eager"
            decoding="sync"
            draggable={false}
            animate={motionProps}
            className="mascot-sprite-safe w-full h-full pointer-events-none will-change-transform"
          />
        </m.div>
      </AnimatePresence>
    </m.div>
  );

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Contextual Ambient Micro-FX (Seal Ripple / Starlight Sparkle / Sleep Drift / Tea Steam) */}
      {!prefersReduced &&
        (spec.motion === "seal-pulse" ||
          spec.motion === "seal-charge" ||
          (active && spec.accent === "cinnabar")) && (
          <m.span
            aria-hidden="true"
            animate={{ scale: [0.82, 1.32], opacity: [0.55, 0] }}
            transition={{ duration: 1.65, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute inset-1 rounded-full border"
            style={{ borderColor: accentColor }}
          />
        )}

      {!prefersReduced &&
        (spec.motion === "joy-bounce" ||
          spec.motion === "bell-chime" ||
          spec.motion === "orbit-gaze" ||
          (spec.motion === "coin-shake" && active)) && (
          <m.span
            aria-hidden="true"
            animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.25, 0.8], y: [2, -5, 2] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-0.5 right-0.5 w-2 h-2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        )}

      {!prefersReduced && spec.motion === "sleep-drift" && (
        <m.span
          aria-hidden="true"
          animate={{ y: [2, -9], opacity: [0, 0.78, 0] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute -top-1 right-1 text-[11.5px] font-mono font-semibold tone-brand"
        >
          z
        </m.span>
      )}

      {!prefersReduced && spec.motion === "tea-steam" && (
        <m.span
          aria-hidden="true"
          animate={{ y: [2, -8], opacity: [0, 0.65, 0], scaleX: [0.8, 1.2, 0.9] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-3 rounded-full blur-[1px]"
          style={{ backgroundColor: accentColor }}
        />
      )}

      {/* Sprite Image (Persistent DOM on tap -> zero flicker / zero mobile tap flash) */}
      {interactive ? (
        <button
          type="button"
          onClick={handlePoke}
          aria-label={`${character.nameZh}（${spec.title}）— 點擊互動`}
          title={`${character.nameZh} · ${spec.title}`}
          className="relative w-full h-full flex items-center justify-center cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand)] rounded-2xl"
        >
          {spriteVisual}
        </button>
      ) : (
        spriteVisual
      )}

      {/* Auto-Dismissing Song-Edition Whisper Bubble (stays mounted during rapid taps) */}
      {showFloatingBubble && (
        <AnimatePresence>
          {showBubble && (
            <m.div
              role="status"
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: bubblePlacement === "bottom" ? -5 : 6, scale: 0.95 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, y: bubblePlacement === "bottom" ? -4 : 4, scale: 0.96 }
              }
              transition={{ duration: 0.2, ease: SONG_EASE }}
              className={`absolute z-50 w-max max-w-[min(248px,calc(100vw-3rem))] px-3 py-2 rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-strong)] text-[11.5px] font-serif-editorial text-[var(--text-main)] leading-relaxed pointer-events-none ${bubblePlacementClass} ${bubbleAlignClass}`}
            >
              <span
                aria-hidden="true"
                className={`absolute w-2 h-2 rotate-45 bg-[var(--bg-card-elevated)] border-[var(--border-strong)] ${caretPlacementClass} ${caretAlignClass}`}
              />
              <m.span
                key={lineSeq}
                initial={prefersReduced ? false : { opacity: 0.45, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: SONG_EASE }}
                className="relative block"
              >
                <span className="tone-brand font-bold mr-1">{character.nameZh}：</span>
                <span>{currentWhisper}</span>
              </m.span>
            </m.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

/**
 * Interactive 38-Scene Gallery Dialog for GENSHU's 3 Finalized Mascots (玄小狐 · 樞小鶴 · 窯小猊)
 * Allows users to explore all animated scenario applications live and tap any mascot to interact.
 */
export function MascotTrioGalleryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [filter, setFilter] = useState<"all" | MascotId>("all");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filteredScenes =
    filter === "all"
      ? MASCOT_SCENE_LIST
      : MASCOT_SCENE_LIST.filter((s) => s.mascot === filter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="玄樞三靈獸・動態場景圖鑑"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[86dvh] flex flex-col rounded-2xl surface-card border border-[var(--border-strong)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[var(--border-subtle)]">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="seal-stamp seal-stamp-hanko text-[length:var(--type-meta)]">靈獸</span>
              <h2 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)] truncate">
                玄樞書房三靈獸・動態場景圖鑑
              </h2>
            </div>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
              點擊任一場景中的靈獸即可觸發互動回饋與專屬宋版伴讀短語
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉圖鑑"
            className="w-8 h-8 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Character Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 px-4 sm:px-5 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40">
          {(
            [
              { id: "all", label: `全部 ${MASCOT_SCENE_LIST.length} 場景` },
              {
                id: "xuanhu",
                label: `玄小狐（${MASCOT_SCENE_LIST.filter((s) => s.mascot === "xuanhu").length}）`,
              },
              {
                id: "shuhe",
                label: `樞小鶴（${MASCOT_SCENE_LIST.filter((s) => s.mascot === "shuhe").length}）`,
              },
              {
                id: "yaoni",
                label: `窯小猊（${MASCOT_SCENE_LIST.filter((s) => s.mascot === "yaoni").length}）`,
              },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-serif-editorial font-semibold cursor-pointer transition-colors ${
                  active
                    ? "btn-imperial"
                    : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Animated Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredScenes.map((item) => {
              const char = GENSHU_MASCOT_TRIO[item.mascot];
              return (
                <div
                  key={item.id}
                  className="rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 p-3 flex flex-col items-center text-center gap-2 transition-colors"
                >
                  <GenshuMascotScene
                    scene={item.id}
                    size={76}
                    bubbleAlign="center"
                  />
                  <div className="space-y-0.5">
                    <div className="text-xs font-serif-editorial font-semibold text-[var(--text-main)]">
                      {item.title}
                    </div>
                    <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                      {char.nameZh} · {item.category}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
