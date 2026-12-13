import React from "react";

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /**
   * Visual finish (all pure flat, curated mineral-ink palette):
   * - "seal": Flat Aizome Indigo (Yang) / Antique Gold (Yin) seal tile with warm ivory/obsidian Enso-Taiji & cinnabar pivot dot
   * - "outline": Flat paper tile with Aizome Indigo Enso-Taiji & 1px bronze hairline
   * - "gold": Flat paper tile with Antique Bronze Enso-Taiji & Song Celadon pivot
   */
  variant?: "seal" | "outline" | "gold";
  className?: string;
}

/**
 * GENSHU · 天機玄樞 — Flat Mineral-Ink Enso-Taiji Pivot Mark
 *
 * Designed under 《玄青・天青・赤朱・枯金》 Flat Wabi-Sabi Mineral CIS:
 * - Zero 3D bevels, zero glossy gradients, zero heavy drop shadows
 * - Mirrors seamlessly between Yang (Kyoto Aizome Indigo #233B4D + Ivory #FAF7F0)
 *   and Yin (Brushed Antique Gold #C89D54 + Deep Indigo-Obsidian #11161C)
 * - Outer open Enso (圓相) leaves breathing space (間 / Ma);
 *   inner balanced Taiji S-curve anchors the East-West cosmic pivot (玄樞).
 */
export function BrandEmblem({
  size = 34,
  variant = "seal",
  className = "",
}: BrandEmblemProps) {
  const isSolidSeal = variant === "seal";

  const frameClass = isSolidSeal
    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-[var(--accent-gold)]/55"
    : variant === "gold"
    ? "bg-[var(--bg-card)] text-[var(--accent-gold)] border-[var(--accent-gold)]/50"
    : "bg-[var(--bg-card)] text-[var(--accent-cyan)] border-[var(--border-strong)]";

  const yangEyeFill =
    variant === "gold"
      ? "var(--accent-jade)"
      : "var(--accent-cinnabar)";

  const cutoutFill = isSolidSeal ? "var(--btn-primary-bg)" : "var(--bg-card)";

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
          strokeWidth="2.15"
          strokeLinecap="round"
        />
        {/* Inner Taiji bounding hairline */}
        <circle
          cx="20"
          cy="20"
          r="10.2"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.9"
        />
        {/* Yin half-body */}
        <path
          d="M 20 9.8 A 10.2 10.2 0 0 1 20 30.2 A 5.1 5.1 0 0 1 20 20 A 5.1 5.1 0 0 0 20 9.8 Z"
          fill="currentColor"
        />
        {/* Upper Yang Pivot Eye (matte persimmon cinnabar / Song celadon accent) */}
        <circle cx="20" cy="14.9" r="2.0" fill={yangEyeFill} />
        {/* Lower Yin Pivot Eye (punched out cleanly to tile background) */}
        <circle cx="20" cy="25.1" r="1.85" fill={cutoutFill} />
      </svg>
    </span>
  );
}

/**
 * Flat Mineral-Tinted Sumi-e Ink & Flying-White (飛白) Backdrop
 * - Yang (陽・素絹青墨): `/brand/sumi-ink-day.jpg` blended via `mix-blend-mode: multiply`
 *   with blue-pine indigo ink tint so pure white vanishes into warm Hinoki paper.
 * - Yin (陰・玄青黛夜): `/brand/sumi-ink-night.jpg` blended via `mix-blend-mode: screen`
 *   with warm antique gold tint so pure black vanishes into deep indigo-obsidian.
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
