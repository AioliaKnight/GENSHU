import React from "react";

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /**
   * Visual finish (all pure flat, Song Ru-Ware Celadon × Wabi-Sabi Ink):
   * - "seal": Flat Song Ru-Celadon tile (#2E5B55 Yang / #3A6E66 Yin) + Ivory Enso-Taiji + single antique cinnabar pivot dot
   * - "outline": Flat paper tile with Song Ru-Celadon Enso-Taiji & 1px hairline border
   * - "gold": Flat paper tile with Tea-Bronze Enso-Taiji & Ru-Celadon pivot dot
   */
  variant?: "seal" | "outline" | "gold";
  className?: string;
}

/**
 * GENSHU · 天機玄樞 — Song Ru-Ware Celadon Enso-Taiji Pivot Mark (CIS v2.0)
 *
 * Pure flat calligraphy geometry with zero 3D bevels, zero gradients, zero glare.
 * Unified calm Song Celadon across both Yang (Xuan Paper) and Yin (Pine-Soot Ink).
 */
export function BrandEmblem({
  size = 34,
  variant = "seal",
  className = "",
}: BrandEmblemProps) {
  const isSolidSeal = variant === "seal";

  const frameClass = isSolidSeal
    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-[var(--accent-brand)]/40"
    : variant === "gold"
    ? "bg-[var(--bg-card)] text-[var(--accent-gold)] border-[var(--border-strong)]"
    : "bg-[var(--bg-card)] text-[var(--accent-brand)] border-[var(--border-strong)]";

  const pivotFill =
    variant === "gold"
      ? "var(--accent-brand)"
      : isSolidSeal
      ? "#d8b778"
      : "var(--accent-gold)";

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
        {/* Outer Open Enso Horizon (圓相留白 — 水流而不盈) */}
        <path
          d="M 35.69 14.90 A 16.5 16.5 0 1 1 30.16 7.00"
          stroke="currentColor"
          strokeWidth="2.0"
          strokeLinecap="round"
        />
        {/* Upper Song Water Current (主波流勢) */}
        <path
          d="M 10.2 19.6 C 13.8 15.2, 17.6 15.2, 20.0 18.6 C 22.4 22.0, 26.2 22.0, 29.8 17.6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Lower Deep Water Echo Current (靜水深流) */}
        <path
          d="M 11.8 25.2 C 15.2 22.0, 18.4 22.2, 20.8 24.4 C 23.2 26.6, 26.0 26.4, 28.6 23.6"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeOpacity="0.82"
          strokeLinecap="round"
        />
        {/* Calm Pivot Anchor Dot (波心樞點) */}
        <circle cx="20" cy="12.6" r="2.15" fill={pivotFill} />
      </svg>
    </span>
  );
}

/**
 * Pure Clean Sumi-e Ink & Flying-White (飛白) Backdrop
 * - Yang (陽・汝窯素宣): `/brand/sumi-ink-day.jpg` via pure `mix-blend-mode: multiply` (ZERO color-cast filter)
 * - Yin (陰・松煙墨硯): `/brand/sumi-ink-night.jpg` via pure `mix-blend-mode: screen` (ZERO yellow tint)
 */
export type BrandBackdropMotif =
  | "sumi"
  | "celestial"
  | "iching"
  | "tarot"
  | "fengshui";

const BACKDROP_ASSETS: Record<BrandBackdropMotif, { day: string; night: string }> = {
  sumi: {
    day: "/brand/sumi-ink-day.jpg",
    night: "/brand/sumi-ink-night.jpg",
  },
  celestial: {
    day: "/brand/celestial-armillary-day.jpg",
    night: "/brand/celestial-armillary-night.jpg",
  },
  iching: {
    day: "/brand/iching-plum-day.jpg",
    night: "/brand/iching-plum-night.jpg",
  },
  tarot: {
    day: "/brand/tarot-tree-day.jpg",
    night: "/brand/tarot-tree-night.jpg",
  },
  fengshui: {
    day: "/brand/fengshui-mountain-day.jpg",
    night: "/brand/fengshui-mountain-night.jpg",
  },
};

export function CelestialArchivalBackdrop({
  className = "",
  align = "right",
  motif = "sumi",
}: {
  className?: string;
  align?: "right" | "center";
  motif?: BrandBackdropMotif;
}) {
  const maskClass =
    align === "center" ? "brand-backdrop-mask-center" : "brand-backdrop-mask-right";
  const asset = BACKDROP_ASSETS[motif] ?? BACKDROP_ASSETS.sumi;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      <img
        src={asset.day}
        alt=""
        loading="lazy"
        decoding="async"
        className={`brand-backdrop-day ${maskClass} absolute inset-0 w-full h-full object-cover object-right`}
      />
      <img
        src={asset.night}
        alt=""
        loading="lazy"
        decoding="async"
        className={`brand-backdrop-night ${maskClass} absolute inset-0 w-full h-full object-cover object-right`}
      />
    </div>
  );
}
