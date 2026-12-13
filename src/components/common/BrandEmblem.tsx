import React from "react";

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /**
   * Visual finish (all pure flat, monochrome-first):
   * - "seal": Flat archival frame + Enso-Taiji mark with one quiet cinnabar pivot dot (default)
   * - "outline": Pure monochrome flat mark with 1px hairline border (0% red)
   * - "gold": Pure flat mark with subtle antique bronze hairline accent
   */
  variant?: "seal" | "outline" | "gold";
  className?: string;
}

/**
 * GENSHU · 天機玄樞 — Pure Flat Monochrome Enso-Taiji Pivot Mark
 *
 * Designed under the 《太極・侘寂墨韻》 Flat Wabi-Sabi CIS:
 * - Zero 3D bevels, zero gradients, zero drop shadows
 * - Mirrors seamlessly between Yang (Sumi Ink #191816 on Rice Paper #FAF8F3)
 *   and Yin (Chalk Ivory #ECE8DF on Obsidian Ink #171715)
 * - Outer open Enso (圓相) leaves breathing space (間 / Ma);
 *   inner balanced Taiji S-curve anchors the East-West cosmic pivot (玄樞).
 */
export function BrandEmblem({
  size = 34,
  variant = "seal",
  className = "",
}: BrandEmblemProps) {
  const frameClass =
    variant === "gold"
      ? "border-[var(--accent-gold)]/55 bg-[var(--bg-card)] text-[var(--text-main)]"
      : variant === "outline"
      ? "border-[var(--border-strong)] bg-transparent text-[var(--text-main)]"
      : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)]";

  const yangEyeFill =
    variant === "seal"
      ? "var(--accent-cinnabar)"
      : variant === "gold"
      ? "var(--accent-gold)"
      : "currentColor";

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-lg border ${frameClass} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        width={Math.round(size * 0.82)}
        height={Math.round(size * 0.82)}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="select-none pointer-events-none"
      >
        {/* Outer Wabi-Sabi Enso (圓相) — deliberate upper-right opening (間) */}
        <path
          d="M 35.69 14.90 A 16.5 16.5 0 1 1 30.16 7.00"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Inner Taiji bounding hairline */}
        <circle
          cx="20"
          cy="20"
          r="10.2"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeOpacity="0.88"
        />
        {/* Yin half-body (solid monochrome ink) */}
        <path
          d="M 20 9.8 A 10.2 10.2 0 0 1 20 30.2 A 5.1 5.1 0 0 1 20 20 A 5.1 5.1 0 0 0 20 9.8 Z"
          fill="currentColor"
        />
        {/* Upper Yang Pivot Eye (single quiet cinnabar drop in seal variant) */}
        <circle cx="20" cy="14.9" r="1.85" fill={yangEyeFill} />
        {/* Lower Yin Pivot Eye (punched out in canvas ground) */}
        <circle cx="20" cy="25.1" r="1.85" fill="var(--bg-card)" />
      </svg>
    </span>
  );
}

/**
 * Pure Flat Monochrome Sumi-e Ink & Flying-White (飛白) Backdrop
 * - Yang (陽・宣紙): `/brand/sumi-ink-day.jpg` blended via `mix-blend-mode: multiply`
 *   so pure white paper vanishes completely into `--bg-card` leaving only authentic ink fibers.
 * - Yin (陰・玄墨): `/brand/sumi-ink-night.jpg` blended via `mix-blend-mode: screen`
 *   so pure black void vanishes completely into `--bg-card` leaving only chalk-white strokes.
 * Zero gold, zero 3D, zero JS hydration flash.
 */
export function CelestialArchivalBackdrop({
  className = "",
  align = "right",
}: {
  className?: string;
  align?: "right" | "center";
}) {
  const maskClass =
    align === "center" ? "brand-backdrop-mask-center" : "brand-backdrop-mask-right";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      <img
        src="/brand/sumi-ink-day.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className={`brand-backdrop-day ${maskClass} absolute inset-0 w-full h-full object-cover object-right`}
      />
      <img
        src="/brand/sumi-ink-night.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className={`brand-backdrop-night ${maskClass} absolute inset-0 w-full h-full object-cover object-right`}
      />
    </div>
  );
}
