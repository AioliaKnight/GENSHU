"use client";

import React from "react";
import { AnimatePresence, m } from "framer-motion";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export type BurstParticleShape = "heart-solid" | "heart-outline" | "star-four" | "celadon-mote";

export interface BurstParticle {
  id: number;
  shape: BurstParticleShape;
  color: string;
  size: number;
  startX: number;
  startY: number;
  midX: number;
  endX: number;
  midY: number;
  endY: number;
  rotateStart: number;
  rotateEnd: number;
  duration: number;
  delay: number;
}

export interface BurstRipple {
  id: number;
  color: string;
  maxScale: number;
  duration: number;
  delay: number;
}

const HEART_COLORS_NORMAL = ["#DC6046", "#E87A62", "#F19B87", "#B84732"] as const;
const HEART_COLORS_COMBO = ["#DC6046", "#E87A62", "#B68B4C", "#F2A18D", "#3A6D66"] as const;
const SNACK_COLORS = ["#B68B4C", "#D6A85A", "#DC6046", "#5E8F85"] as const;
const SLIP_COLORS = ["#82602D", "#C89B52", "#3A6D66"] as const;

let particleSeq = 0;

/**
 * Generates curved, organic Song-kiln heart & starlight particles for pet/combo taps.
 * Escalates cleanly across 3 visual tiers: normal (x1–x2), combo (x3–x4), and super burst (x5+).
 */
export function createHeartBurst(comboCount: number): {
  particles: BurstParticle[];
  ripples: BurstRipple[];
} {
  const isSuper = comboCount >= 5 && comboCount % 5 === 0;
  const isCombo = comboCount >= 3;
  const count = isSuper ? 12 : isCombo ? 7 : 4;
  const particles: BurstParticle[] = [];

  for (let i = 0; i < count; i += 1) {
    const id = ++particleSeq;
    const spreadRatio = i / (count - 1) - 0.5; // -0.5 .. +0.5
    const jitter = ((id * 37) % 13) - 6;

    if (isSuper) {
      // Grand radial fountain + golden starlight
      const angle = (-155 + (130 * i) / Math.max(1, count - 1) + jitter * 0.6) * (Math.PI / 180);
      const radius = 44 + ((id * 17) % 24);
      const endX = Math.cos(angle) * radius;
      const endY = Math.sin(angle) * radius - 16;
      const shape: BurstParticleShape =
        i % 4 === 3 ? "star-four" : i % 3 === 1 ? "heart-outline" : "heart-solid";
      particles.push({
        id,
        shape,
        color: HEART_COLORS_COMBO[id % HEART_COLORS_COMBO.length],
        size: shape === "star-four" ? 11 : 12 + (id % 5),
        startX: spreadRatio * 14,
        startY: -4,
        midX: endX * 0.58 + (i % 2 === 0 ? 5 : -5),
        endX,
        midY: endY * 0.55 - 8,
        endY,
        rotateStart: (i % 2 === 0 ? -1 : 1) * 16,
        rotateEnd: (i % 2 === 0 ? 1 : -1) * (14 + (id % 14)),
        duration: 0.78 + (id % 4) * 0.06,
        delay: (i % 4) * 0.025,
      });
    } else if (isCombo) {
      const endX = spreadRatio * 64 + jitter;
      const endY = -44 - ((id * 11) % 22);
      const shape: BurstParticleShape =
        i === 0 || i === count - 1
          ? "star-four"
          : i % 3 === 0
          ? "heart-outline"
          : "heart-solid";
      particles.push({
        id,
        shape,
        color: HEART_COLORS_COMBO[id % HEART_COLORS_COMBO.length],
        size: shape === "star-four" ? 10 : 11 + (id % 4),
        startX: spreadRatio * 16,
        startY: -4,
        midX: endX * 0.55 + (i % 2 === 0 ? 6 : -6),
        endX,
        midY: endY * 0.52,
        endY,
        rotateStart: -12 + (i % 3) * 10,
        rotateEnd: 12 - (i % 3) * 10,
        duration: 0.72 + (id % 3) * 0.06,
        delay: (i % 3) * 0.03,
      });
    } else {
      const endX = spreadRatio * 44 + jitter * 0.8;
      const endY = -36 - ((id * 9) % 18);
      const shape: BurstParticleShape = i === count - 1 ? "heart-outline" : "heart-solid";
      particles.push({
        id,
        shape,
        color: HEART_COLORS_NORMAL[id % HEART_COLORS_NORMAL.length],
        size: 10 + (id % 4),
        startX: spreadRatio * 12,
        startY: -2,
        midX: endX * 0.6 + (i % 2 === 0 ? 5 : -5),
        endX,
        midY: endY * 0.52,
        endY,
        rotateStart: i % 2 === 0 ? -12 : 12,
        rotateEnd: i % 2 === 0 ? 10 : -10,
        duration: 0.66 + (id % 3) * 0.05,
        delay: i * 0.035,
      });
    }
  }

  const ripples: BurstRipple[] = isSuper
    ? [
        { id: ++particleSeq, color: "#DC6046", maxScale: 1.55, duration: 0.58, delay: 0 },
        { id: ++particleSeq, color: "#B68B4C", maxScale: 1.85, duration: 0.72, delay: 0.08 },
      ]
    : isCombo
    ? [
        { id: ++particleSeq, color: "#DC6046", maxScale: 1.45, duration: 0.52, delay: 0 },
        { id: ++particleSeq, color: "#E87A62", maxScale: 1.65, duration: 0.64, delay: 0.07 },
      ]
    : [{ id: ++particleSeq, color: "#DC6046", maxScale: 1.32, duration: 0.46, delay: 0 }];

  return { particles, ripples };
}

/**
 * Generates contextual Song-kiln sparkles for non-pet actions (snack, slip, talisman, level-up).
 */
export function createActionSparkBurst(kind: "snack" | "slip" | "levelup"): {
  particles: BurstParticle[];
  ripples: BurstRipple[];
} {
  const count = kind === "levelup" ? 12 : 5;
  const palette = kind === "snack" ? SNACK_COLORS : SLIP_COLORS;
  const particles: BurstParticle[] = [];

  for (let i = 0; i < count; i += 1) {
    const id = ++particleSeq;
    const spreadRatio = i / (count - 1) - 0.5;
    const jitter = ((id * 29) % 11) - 5;
    const endX = spreadRatio * (kind === "levelup" ? 74 : 48) + jitter;
    const endY = -(kind === "levelup" ? 48 : 34) - ((id * 7) % 18);
    const shape: BurstParticleShape =
      kind === "levelup" && i % 3 === 0
        ? "heart-solid"
        : i % 2 === 0
        ? "star-four"
        : "celadon-mote";
    particles.push({
      id,
      shape,
      color: palette[id % palette.length],
      size: shape === "celadon-mote" ? 7 : 11 + (id % 3),
      startX: spreadRatio * 14,
      startY: -4,
      midX: endX * 0.55,
      endX,
      midY: endY * 0.5,
      endY,
      rotateStart: -20,
      rotateEnd: 24,
      duration: 0.72 + (id % 3) * 0.06,
      delay: (i % 4) * 0.03,
    });
  }

  const ripples: BurstRipple[] =
    kind === "levelup"
      ? [
          { id: ++particleSeq, color: "#B68B4C", maxScale: 1.75, duration: 0.68, delay: 0 },
          { id: ++particleSeq, color: "#DC6046", maxScale: 1.95, duration: 0.82, delay: 0.1 },
        ]
      : [
          {
            id: ++particleSeq,
            color: kind === "snack" ? "#B68B4C" : "#3A6D66",
            maxScale: 1.35,
            duration: 0.48,
            delay: 0,
          },
        ];

  return { particles, ripples };
}

function ParticleGlyph({ shape, color, size }: { shape: BurstParticleShape; color: string; size: number }) {
  if (shape === "heart-solid") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20.4C12 20.4 3.5 15.1 3.5 9.1C3.5 6.2 5.7 4 8.4 4C10.1 4 11.4 5 12 6.2C12.6 5 13.9 4 15.6 4C18.3 4 20.5 6.2 20.5 9.1C20.5 15.1 12 20.4 12 20.4Z"
          fill={color}
        />
        <path
          d="M8.6 6.8C7.2 6.8 6.2 7.8 6.2 9.2"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (shape === "heart-outline") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 19.6C12 19.6 4.2 14.7 4.2 9.2C4.2 6.7 6.1 4.8 8.5 4.8C10 4.8 11.3 5.6 12 6.8C12.7 5.6 14 4.8 15.5 4.8C17.9 4.8 19.8 6.7 19.8 9.2C19.8 14.7 12 19.6 12 19.6Z"
          stroke={color}
          strokeWidth="2.1"
          fill={color}
          fillOpacity="0.18"
        />
      </svg>
    );
  }
  if (shape === "star-four") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6L12 2.5Z"
          fill={color}
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="4.5" fill={color} fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Overlaid around the mascot sprite to render concentric Song-kiln aura ripples
 * and curved multi-heart / starlight particle bursts at 60fps.
 */
export function MascotHeartBurstLayer({
  particles,
  ripples,
  comboCount,
  prefersReduced,
}: {
  particles: BurstParticle[];
  ripples: BurstRipple[];
  comboCount: number;
  prefersReduced: boolean;
}) {
  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible flex items-center justify-center"
    >
      {/* Warm Cinnabar Blush Halo during active Heart Combo (x3+) */}
      <AnimatePresence>
        {comboCount >= 3 && (
          <m.span
            key="combo-blush-halo"
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{
              opacity: comboCount >= 5 ? [0.28, 0.52, 0.34] : [0.18, 0.35, 0.22],
              scale: [0.94, 1.08, 0.96],
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full blur-md"
            style={{
              background:
                comboCount >= 5
                  ? "radial-gradient(circle, rgba(220,96,70,0.45) 0%, rgba(182,139,76,0.22) 55%, rgba(220,96,70,0) 75%)"
                  : "radial-gradient(circle, rgba(220,96,70,0.36) 0%, rgba(220,96,70,0) 72%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Expanding Concentric Aura Ripples */}
      <AnimatePresence>
        {ripples.map((r) => (
          <m.span
            key={r.id}
            initial={{ opacity: 0.65, scale: 0.68 }}
            animate={{ opacity: 0, scale: r.maxScale }}
            exit={{ opacity: 0 }}
            transition={{ duration: r.duration, delay: r.delay, ease: "easeOut" }}
            className="absolute inset-1 rounded-full border-[1.5px] will-change-transform"
            style={{ borderColor: r.color }}
          />
        ))}
      </AnimatePresence>

      {/* Curved Multi-Heart & Starlight Particles */}
      <AnimatePresence>
        {particles.map((pt) => (
          <m.span
            key={pt.id}
            initial={{
              opacity: 0,
              x: pt.startX,
              y: pt.startY,
              scale: 0.35,
              rotate: pt.rotateStart,
            }}
            animate={{
              opacity: [0, 1, 0.95, 0],
              x: [pt.startX, pt.midX, pt.endX],
              y: [pt.startY, pt.midY, pt.endY],
              scale: [0.35, 1.18, 0.92, 0.45],
              rotate: [pt.rotateStart, (pt.rotateStart + pt.rotateEnd) * 0.5, pt.rotateEnd],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: pt.duration,
              delay: pt.delay,
              ease: SONG_EASE,
            }}
            className="absolute will-change-transform drop-shadow-[0_1px_2px_rgba(220,96,70,0.22)]"
          >
            <ParticleGlyph shape={pt.shape} color={pt.color} size={pt.size} />
          </m.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * Tactile Song-Kiln Animated Heart Button Icon:
 * - Lub-dub double heartbeat spring on click
 * - Smooth cinnabar fill bloom + subtle highlight glint
 * - Expanding mini ring + 3 micro floating hearts above the button
 */
export function AnimatedHeartButtonIcon({
  pulseKey,
  comboCount,
  prefersReduced,
}: {
  pulseKey: number;
  comboCount: number;
  prefersReduced: boolean;
}) {
  const isFilled = comboCount >= 1 || pulseKey > 0;

  return (
    <span className="relative inline-flex items-center justify-center w-4 h-4 overflow-visible">
      {/* Mini expanding cinnabar ring on each click */}
      {!prefersReduced && pulseKey > 0 && (
        <m.span
          key={`btn-ring-${pulseKey}`}
          aria-hidden="true"
          initial={{ scale: 0.65, opacity: 0.75 }}
          animate={{ scale: 2.05, opacity: 0 }}
          transition={{ duration: 0.48, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-[#DC6046]"
        />
      )}

      {/* 3 Micro rising hearts right above the button */}
      {!prefersReduced && pulseKey > 0 && (
        <span
          key={`btn-micros-${pulseKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
        >
          {[
            { dx: -10, dy: -16, rot: -16, delay: 0, color: "#DC6046", s: 7 },
            { dx: 1, dy: -22, rot: 6, delay: 0.04, color: "#E87A62", s: 8 },
            { dx: 11, dy: -15, rot: 18, delay: 0.08, color: comboCount >= 3 ? "#B68B4C" : "#F19B87", s: 7 },
          ].map((mh, idx) => (
            <m.svg
              key={idx}
              width={mh.s}
              height={mh.s}
              viewBox="0 0 24 24"
              fill="none"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
              animate={{
                opacity: [0, 1, 0.85, 0],
                x: [0, mh.dx * 0.65, mh.dx],
                y: [0, mh.dy * 0.6, mh.dy],
                scale: [0.3, 1.15, 0.7],
                rotate: [0, mh.rot],
              }}
              transition={{ duration: 0.54, delay: mh.delay, ease: SONG_EASE }}
              className="absolute will-change-transform"
            >
              <path
                d="M12 20.4C12 20.4 3.5 15.1 3.5 9.1C3.5 6.2 5.7 4 8.4 4C10.1 4 11.4 5 12 6.2C12.6 5 13.9 4 15.6 4C18.3 4 20.5 6.2 20.5 9.1C20.5 15.1 12 20.4 12 20.4Z"
                fill={mh.color}
              />
            </m.svg>
          ))}
        </span>
      )}

      {/* Main Heart SVG with lub-dub double heartbeat spring */}
      <m.svg
        key={prefersReduced ? "static-heart" : `heart-beat-${pulseKey}`}
        width={15}
        height={15}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        initial={false}
        animate={
          prefersReduced || pulseKey === 0
            ? { scale: 1 }
            : {
                scale: [1, 1.38, 0.9, 1.24, 1],
                rotate: [0, -8, 6, -3, 0],
              }
        }
        transition={{ duration: 0.46, ease: SONG_EASE }}
        className="relative z-10 will-change-transform"
      >
        <path
          d="M12 20.4C12 20.4 3.5 15.1 3.5 9.1C3.5 6.2 5.7 4 8.4 4C10.1 4 11.4 5 12 6.2C12.6 5 13.9 4 15.6 4C18.3 4 20.5 6.2 20.5 9.1C20.5 15.1 12 20.4 12 20.4Z"
          stroke="#DC6046"
          strokeWidth={isFilled ? 1.6 : 2}
          fill="#DC6046"
          fillOpacity={comboCount >= 3 ? 1 : isFilled ? 0.88 : 0.14}
        />
        {isFilled && (
          <path
            d="M8.5 7.2C7.3 7.2 6.4 8.1 6.4 9.3"
            stroke="#FFF7F4"
            strokeOpacity="0.72"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </m.svg>
    </span>
  );
}
