"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandEmblem } from "@/components/common/BrandEmblem";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export type AstrolabeOrbVariant = "shichen" | "bagua" | "tarot" | "seal";

export interface InteractiveAstrolabeOrbProps {
  variant: AstrolabeOrbVariant;
  /** Visual diameter in pixels (default 56) */
  size?: number;
  /** Center 1–2 character classical glyph or emblem */
  glyph?: string;
  /** Intensify rotation & luminous resonance when a ritual is actively running */
  active?: boolean;
  /** Optional fleeting poetic cue shown when the user taps the instrument */
  cue?: string;
  /** Alignment of the tap cue popover */
  cueAlign?: "left" | "center" | "right";
  interactive?: boolean;
  className?: string;
}

/**
 * Interactive Song-Edition Celestial Astrolabe & Meridian Orb (互動天球儀・星軌羅盤)
 * Pure SVG + 60fps Framer Motion — zero raster overhead, crisp on both Yang & Yin themes.
 * Tapping triggers a tactile cinnabar meridian pulse wave, brief spin boost, and haptic feedback.
 */
export function InteractiveAstrolabeOrb({
  variant,
  size = 56,
  glyph,
  active = false,
  cue,
  cueAlign = "right",
  interactive = true,
  className = "",
}: InteractiveAstrolabeOrbProps) {
  const prefersReduced = useReducedMotion();
  const [pulseTick, setPulseTick] = useState(0);
  const [showCue, setShowCue] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleTap = () => {
    if (!interactive) return;
    setPulseTick((t) => t + 1);
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(12);
      }
    } catch {
      // ignore unsupported environments
    }
    if (cue) {
      setShowCue(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setShowCue(false), 2600);
    }
  };

  const isBagua = variant === "bagua";
  const isSeal = variant === "seal";
  const isTarot = variant === "tarot";
  const tickCount = isBagua ? 8 : 12;

  const ticks = Array.from({ length: tickCount }, (_, i) => {
    const a = (i / tickCount) * Math.PI * 2 - Math.PI / 2;
    const isCardinal = i % (tickCount / 4) === 0;
    const r1 = isCardinal ? 38 : 41;
    const r2 = 46;
    return {
      x1: (50 + Math.cos(a) * r1).toFixed(2),
      y1: (50 + Math.sin(a) * r1).toFixed(2),
      x2: (50 + Math.cos(a) * r2).toFixed(2),
      y2: (50 + Math.sin(a) * r2).toFixed(2),
      isCardinal,
    };
  });

  const cueAlignClass =
    cueAlign === "left"
      ? "left-0"
      : cueAlign === "center"
      ? "left-1/2 -translate-x-1/2"
      : "right-0";

  const content = (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Tap / Active Cinnabar Meridian Ripple Wave */}
      {!prefersReduced && (pulseTick > 0 || (isSeal && active)) && (
        <motion.span
          key={`ripple-${pulseTick}-${active ? "on" : "off"}`}
          aria-hidden="true"
          initial={{ scale: 0.75, opacity: 0.85 }}
          animate={{ scale: 1.48, opacity: 0 }}
          transition={{ duration: 0.78, ease: SONG_EASE }}
          className="pointer-events-none absolute inset-1 rounded-full border border-[var(--accent-cinnabar)]"
        />
      )}

      {/* Ambient Celadon Aura */}
      <motion.span
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : active
            ? { scale: [0.92, 1.14, 0.92], opacity: [0.45, 0.9, 0.45] }
            : { scale: [0.95, 1.05, 0.95], opacity: [0.28, 0.52, 0.28] }
        }
        transition={{ duration: active ? 1.3 : 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-1 rounded-full"
        style={{
          background: isSeal
            ? "radial-gradient(circle, color-mix(in srgb, var(--accent-cinnabar) 20%, transparent) 0%, transparent 72%)"
            : "radial-gradient(circle, color-mix(in srgb, var(--accent-brand) 18%, transparent) 0%, transparent 72%)",
        }}
      />

      {/* Rotating Outer Meridian Dial */}
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        animate={
          prefersReduced
            ? undefined
            : { rotate: active ? 360 : 360 }
        }
        transition={{
          duration: active ? (isBagua ? 2.4 : 6) : 28,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke={isSeal ? "var(--accent-cinnabar)" : "var(--border-strong)"}
          strokeOpacity={isSeal ? 0.55 : 0.7}
          strokeWidth="1.1"
        />
        {ticks.map((t, idx) => (
          <line
            key={idx}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={
              t.isCardinal
                ? isSeal
                  ? "var(--accent-cinnabar)"
                  : "var(--accent-gold)"
                : "var(--accent-brand)"
            }
            strokeOpacity={t.isCardinal ? 0.95 : 0.55}
            strokeWidth={t.isCardinal ? "1.8" : "1.1"}
            strokeLinecap="round"
          />
        ))}
        {/* Orbiting Celestial Node */}
        <circle
          cx="50"
          cy="4"
          r="2.8"
          fill={isSeal ? "var(--accent-cinnabar)" : "var(--accent-gold)"}
        />
      </motion.svg>

      {/* Counter-Rotating Tilted Ecliptic / Resonance Ring */}
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        animate={prefersReduced ? undefined : { rotate: -360 }}
        transition={{
          duration: active ? 3.2 : 18,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {isTarot ? (
          <g transform="rotate(-23.4 50 50)">
            <ellipse
              cx="50"
              cy="50"
              rx="36"
              ry="22"
              fill="none"
              stroke="var(--accent-gold)"
              strokeOpacity="0.62"
              strokeWidth="1.1"
              strokeDasharray="10 5"
            />
            <circle cx="86" cy="50" r="2.2" fill="var(--accent-cinnabar)" />
          </g>
        ) : (
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke={isSeal ? "var(--accent-gold)" : "var(--accent-brand)"}
            strokeOpacity={active ? 0.82 : 0.45}
            strokeWidth="1.1"
            strokeDasharray={isBagua ? "6 4" : "14 6 3 6"}
          />
        )}
      </motion.svg>

      {/* Center Sculptural Core */}
      <motion.div
        key={`core-${pulseTick}`}
        initial={prefersReduced || pulseTick === 0 ? false : { scale: 0.86, rotate: -14 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.42, ease: SONG_EASE }}
        className={`relative z-10 rounded-full flex items-center justify-center border ${
          isSeal
            ? "bg-[var(--accent-cinnabar)]/12 border-[var(--accent-cinnabar)]/55"
            : "surface-card border-[var(--border-strong)]/80"
        }`}
        style={{ width: Math.round(size * 0.56), height: Math.round(size * 0.56) }}
      >
        {glyph ? (
          <span
            className={`font-serif-editorial font-bold leading-none ${
              isSeal ? "tone-cinnabar" : "tone-brand"
            }`}
            style={{ fontSize: Math.max(10, Math.round(size * (glyph.length > 1 ? 0.19 : 0.25))) }}
          >
            {glyph}
          </span>
        ) : (
          <BrandEmblem size={Math.round(size * 0.38)} kiln="flagship" />
        )}
      </motion.div>
    </div>
  );

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {interactive ? (
        <motion.button
          type="button"
          onClick={handleTap}
          whileTap={prefersReduced ? undefined : { scale: 0.92 }}
          aria-label={cue ? `${cue} — 點擊校準星軌` : "互動天球星軌儀"}
          title={cue || "點擊觸發星軌共鳴"}
          className="relative w-full h-full flex items-center justify-center cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand)]"
        >
          {content}
        </motion.button>
      ) : (
        content
      )}

      <AnimatePresence>
        {showCue && cue && (
          <motion.div
            role="status"
            initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.22, ease: SONG_EASE }}
            className={`absolute bottom-full mb-2 z-40 w-max max-w-[200px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-strong)] shadow-sm text-[11px] font-serif-editorial text-[var(--text-main)] leading-snug pointer-events-none ${cueAlignClass}`}
          >
            {cue}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * 4-Stage Morphing Celestial Mandala for the 5.4s Opening Ritual Calibration (渾天星軌・十脈交印)
 * - Stage 0 (經緯): Solar-time meridian crosshair lock
 * - Stage 1 (東方): 12 Earthly Branches nodes illuminating in sequence
 * - Stage 2 (西方): Animated SVG constellation starlight geometry drawing itself
 * - Stage 3 (落印): F6 BrandEmblem settles with expanding cinnabar ink-seal shockwave
 */
export function CelestialCalibrationMandala({
  stageIndex,
  size = 132,
}: {
  stageIndex: number;
  size?: number;
}) {
  const prefersReduced = useReducedMotion();
  const isFinal = stageIndex >= 3;

  const branchNodes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return {
      cx: Number((60 + Math.cos(a) * 44).toFixed(2)),
      cy: Number((60 + Math.sin(a) * 44).toFixed(2)),
      delay: i * 0.06,
    };
  });

  // Sacred hexagonal / ecliptic constellation starlight path
  const constellationPath = "M 60 18 L 96 39 L 96 81 L 60 102 L 24 81 L 24 39 Z M 60 18 L 96 81 L 24 81 Z";

  return (
    <div
      className="relative rounded-full surface-card border border-[var(--border-strong)] flex items-center justify-center select-none overflow-visible"
      style={{ width: size, height: size }}
    >
      {/* Expanding Cinnabar Ink-Seal Shockwave on Final Stage */}
      {isFinal && !prefersReduced && (
        <>
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.8, opacity: 0.9 }}
            animate={{ scale: 1.55, opacity: 0 }}
            transition={{ duration: 0.95, ease: SONG_EASE }}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--accent-cinnabar)]"
          />
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.88, opacity: 0.65 }}
            animate={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 1.15, delay: 0.16, ease: SONG_EASE }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[var(--accent-gold)]"
          />
        </>
      )}

      {/* Stage-Reactive SVG Celestial Geometry */}
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Stage 0+: Meridian Crosshair & Equatorial Circle */}
        <motion.g
          initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: SONG_EASE }}
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="var(--border-strong)"
            strokeOpacity="0.55"
            strokeWidth="0.8"
            strokeDasharray="3 5"
          />
          <line x1="60" y1="8" x2="60" y2="24" stroke="var(--accent-gold)" strokeWidth="1.2" />
          <line x1="60" y1="96" x2="60" y2="112" stroke="var(--accent-gold)" strokeWidth="1.2" />
          <line x1="8" y1="60" x2="24" y2="60" stroke="var(--accent-gold)" strokeWidth="1.2" />
          <line x1="96" y1="60" x2="112" y2="60" stroke="var(--accent-gold)" strokeWidth="1.2" />
        </motion.g>

        {/* Stage 1+: 12 Earthly Branch Nodes Illuminating */}
        {stageIndex >= 1 &&
          branchNodes.map((n, idx) => (
            <motion.circle
              key={idx}
              cx={n.cx}
              cy={n.cy}
              r={idx % 3 === 0 ? 2.4 : 1.6}
              fill={idx % 3 === 0 ? "var(--accent-gold)" : "var(--accent-brand)"}
              initial={prefersReduced ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 0.35, delay: prefersReduced ? 0 : n.delay, ease: SONG_EASE }}
            />
          ))}

        {/* Stage 2+: Animated Constellation Starlight Lines */}
        {stageIndex >= 2 && (
          <motion.path
            d={constellationPath}
            fill="none"
            stroke="var(--accent-gold)"
            strokeOpacity="0.68"
            strokeWidth="0.95"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: SONG_EASE }}
          />
        )}
      </svg>

      {/* Center F6 Sculptural Emblem */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : isFinal
            ? { scale: [0.92, 1.12, 1], rotate: [0, 12, 0] }
            : { scale: [0.96, 1.04, 0.96] }
        }
        transition={
          isFinal
            ? { duration: 0.65, ease: SONG_EASE }
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative z-10 w-16 h-16 rounded-full surface-elevated border border-[var(--border-strong)]/80 flex items-center justify-center shadow-sm"
      >
        <BrandEmblem size={44} kiln="flagship" />
      </motion.div>
    </div>
  );
}
