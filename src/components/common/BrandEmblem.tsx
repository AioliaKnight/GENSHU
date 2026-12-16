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
 * GENSHU · 玄樞 — Song Ru-Ware Celadon Enso-Taiji Pivot Mark (CIS v2.0)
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

  const yangEyeFill =
    variant === "gold"
      ? "var(--accent-brand)"
      : isSolidSeal
      ? "#d88a7d"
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
          strokeOpacity="0.9"
        />
        {/* Yin half-body */}
        <path
          d="M 20 9.8 A 10.2 10.2 0 0 1 20 30.2 A 5.1 5.1 0 0 1 20 20 A 5.1 5.1 0 0 0 20 9.8 Z"
          fill="currentColor"
        />
        {/* Upper Yang Pivot Eye */}
        <circle cx="20" cy="14.9" r="1.95" fill={yangEyeFill} />
        {/* Lower Yin Pivot Eye (punched out cleanly to tile ground) */}
        <circle cx="20" cy="25.1" r="1.85" fill={cutoutFill} />
      </svg>
    </span>
  );
}


export interface BrandLockupProps {
  /** Lockup scale: sm (footer/compact), md (landing header/drawer), lg (studio masthead) */
  size?: "sm" | "md" | "lg";
  variant?: "seal" | "outline" | "gold";
  badge?: string;
  subtitle?: string;
  interactive?: boolean;
  className?: string;
}

/**
 * GENSHU · 玄樞 — Official Horizontal Brand Lockup (CIS v6.2 Single Source of Truth)
 *
 * Unifies emblem scale, Cinzel uppercase wordmark (`GENSHU`), antique Tea-Gold middot (`·`),
 * and Song serif CJK signature (`玄樞`) across Landing Page, Studio Masthead, Drawer, and Footers.
 */
export function BrandLockup({
  size = "md",
  variant = "seal",
  badge,
  subtitle,
  interactive = false,
  className = "",
}: BrandLockupProps) {
  const emblemSize = size === "lg" ? 36 : size === "sm" ? 22 : 30;
  const enClass =
    size === "lg"
      ? "text-[15.5px] sm:text-[17.5px] tracking-[0.22em]"
      : size === "sm"
      ? "text-[11px] tracking-[0.22em]"
      : "text-[14.5px] sm:text-[16px] tracking-[0.22em]";
  const dotClass =
    size === "lg"
      ? "text-[13.5px]"
      : size === "sm"
      ? "text-[11px]"
      : "text-[13px]";
  const zhClass =
    size === "lg"
      ? "text-[14.5px] sm:text-[16px] tracking-[0.18em]"
      : size === "sm"
      ? "text-[11.5px] tracking-[0.14em]"
      : "text-[13.5px] sm:text-[15px] tracking-[0.16em]";

  return (
    <span className={`inline-flex items-center gap-2.5 min-w-0 ${className}`}>
      <BrandEmblem
        size={emblemSize}
        variant={variant}
        className={`${size === "sm" ? "rounded-md" : "rounded-lg"} ${
          interactive
            ? "ring-1 ring-[var(--accent-gold)]/22 group-hover:scale-[1.04] group-active:scale-95 transition-transform"
            : ""
        }`}
      />
      <span className="min-w-0 flex flex-col">
        <span className="inline-flex items-baseline gap-1.5 sm:gap-2 min-w-0">
          <span
            className={`font-display-latin font-bold uppercase text-[var(--text-main)] leading-none shrink-0 ${enClass}`}
          >
            GENSHU
          </span>
          <span
            className={`tone-gold opacity-80 font-serif-editorial leading-none shrink-0 ${dotClass}`}
            aria-hidden="true"
          >
            ·
          </span>
          <span
            className={`font-serif-editorial font-semibold text-[var(--text-secondary)] leading-none truncate ${zhClass}`}
          >
            玄樞
          </span>
          {badge && (
            <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded text-[9.5px] font-serif-editorial tracking-[0.12em] bg-[var(--accent-brand-bg)] tone-brand border border-[var(--accent-brand)]/25 leading-none self-center shrink-0">
              {badge}
            </span>
          )}
        </span>
        {subtitle && (
          <span className="text-[9.5px] sm:text-[10px] text-[var(--text-muted)] tracking-[0.08em] truncate mt-1 leading-none md:hidden">
            {subtitle}
          </span>
        )}
      </span>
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
