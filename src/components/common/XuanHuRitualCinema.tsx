"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { XuanHuMascot } from "@/components/common/XuanHuMascot";
import type { XuanHuPose } from "@/lib/mascot/xuanhuProfile";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

const CALIBRATION_STAGE_POSES: readonly XuanHuPose[] = [
  "hug-tail",
  "peek-tail",
  "coin-shake",
  "joy-jump",
];

export interface XuanHuRitualCinemaProps {
  /** P1 immersive mode: 5.4s opening calibration or 2.8s daily seal celebration */
  mode: "calibration" | "celebration";
  /** Active calibration stage (0..3) used to choreograph fallback poses */
  stageIndex?: number;
  /** Circular medallion diameter in pixels */
  size?: number;
  className?: string;
}

/**
 * Circular Song-Edition Video / Motion Medallion for P1 Immersive Rituals.
 * - Plays lightweight muted looped MP4 from `/mascot/xuanhu-calibration.mp4`
 *   or `/mascot/xuanhu-celebrate.mp4` when deployed in `public/mascot/`.
 * - Seamlessly falls back (zero broken frames) to a choreographed 4-stage
 *   Framer Motion玄小狐 sequence with floating tea-gold starlight motes when
 *   the video file is not yet present or when `prefers-reduced-motion` is on.
 */
export function XuanHuRitualCinema({
  mode,
  stageIndex = 0,
  size = 128,
  className = "",
}: XuanHuRitualCinemaProps) {
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  const videoSrc =
    mode === "calibration"
      ? "/mascot/xuanhu-calibration.mp4"
      : "/mascot/xuanhu-celebrate.mp4";
  const posterSrc =
    mode === "calibration"
      ? "/mascot/xuanhu-hug-tail.png"
      : "/mascot/xuanhu-joy-jump.png";

  const activePose: XuanHuPose =
    mode === "celebration"
      ? "joy-jump"
      : CALIBRATION_STAGE_POSES[Math.min(stageIndex, CALIBRATION_STAGE_POSES.length - 1)];

  const showVideo = !prefersReduced && !videoFailed;

  return (
    <div
      className={`relative rounded-full overflow-hidden surface-card border border-[var(--border-strong)] flex items-center justify-center select-none ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: "#F8F5EE",
      }}
    >
      {/* Subtle Tea-Gold Starlight Motes */}
      {!prefersReduced && (
        <>
          <motion.span
            aria-hidden="true"
            animate={{ y: [6, -12, 6], opacity: [0.2, 0.85, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-3 left-4 z-20 w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]"
          />
          <motion.span
            aria-hidden="true"
            animate={{ y: [-4, 10, -4], opacity: [0.25, 0.9, 0.25], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 2.2, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-4 right-4 z-20 w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]"
          />
        </>
      )}

      {showVideo ? (
        <video
          key={videoSrc}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover scale-[1.06]"
        />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${activePose}`}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.88, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.34, ease: SONG_EASE }}
            className="flex items-center justify-center"
          >
            <XuanHuMascot
              pose={activePose}
              size={Math.round(size * 0.74)}
              active
              interactive={false}
            />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Soft Inner Celadon Rim Vignette */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[var(--accent-brand)]/20 z-20"
      />
    </div>
  );
}
