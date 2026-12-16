import React from "react";
import { SUB_BRAND_KILN_PALETTE, type SubBrandKilnSpec } from "@/lib/palette";

export type BrandKilnId = SubBrandKilnSpec["id"];

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /**
   * Visual finish (all pure flat, Song Ru-Ware Celadon × Wabi-Sabi Ink):
   * - "seal": Flat Song Ru-Celadon tile (#3c6e67 Yang / #386961 Yin) + Ivory Enso-Taiji + single antique cinnabar pivot dot
   * - "outline": Flat paper tile with Song Ru-Celadon Enso-Taiji & 1px hairline border
   * - "gold": Flat paper tile with Tea-Bronze Enso-Taiji & Ru-Celadon pivot dot
   */
  variant?: "seal" | "outline" | "gold";
  /**
   * Same-Kiln, Distinct-Glaze product matrix emblem (BRAND_CIS.md §2.5 & §6.4):
   * - "flagship" (default): Ru-Ware Celadon Enso-Taiji
   * - "tarot": Guan-Kiln Deep Indigo × Tarot Card Frame + Crescent + Star + Enso
   * - "bazi": Jun-Kiln Crabapple Cinnabar × Enso + Four-Pillar Solar-Term Ticks
   * - "ziwei": Starlight Plum-Indigo × Enso + North-Dipper Star Axis
   */
  kiln?: BrandKilnId;
  className?: string;
}

/**
 * GENSHU · 玄樞 — Song Ru-Ware Celadon Enso-Taiji & Same-Kiln Distinct-Glaze Pivot Mark (CIS v6.3)
 *
 * Pure flat calligraphy geometry with zero 3D bevels, zero gradients, zero glare.
 * Unified calm Song Celadon across both Yang (Xuan Paper) and Yin (Pine-Soot Ink),
 * with authentic Song Five-Kiln sister glazes for vertical sub-brands.
 */
export function BrandEmblem({
  size = 34,
  variant = "seal",
  kiln = "flagship",
  className = "",
}: BrandEmblemProps) {
  const isSolidSeal = variant === "seal";
  const isSubBrandKiln = kiln !== "flagship";
  const kilnSpec = SUB_BRAND_KILN_PALETTE[kiln];

  const frameClass = isSubBrandKiln
    ? "border-black/15"
    : isSolidSeal
    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-[var(--accent-brand)]/40"
    : variant === "gold"
    ? "bg-[var(--bg-card)] text-[var(--accent-gold)] border-[var(--border-strong)]"
    : "bg-[var(--bg-card)] text-[var(--accent-brand)] border-[var(--border-strong)]";

  const frameStyle: React.CSSProperties = isSubBrandKiln
    ? {
        width: size,
        height: size,
        backgroundColor: kilnSpec.tileHex,
        color: kilnSpec.lineHex,
      }
    : { width: size, height: size };

  const yangEyeFill = isSubBrandKiln
    ? kilnSpec.pivotHex
    : variant === "gold"
    ? "var(--accent-brand)"
    : isSolidSeal
    ? "#d88a7d"
    : "var(--accent-cinnabar)";

  const cutoutFill = isSubBrandKiln
    ? kilnSpec.tileHex
    : isSolidSeal
    ? "var(--btn-primary-bg)"
    : "var(--bg-card)";

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-lg border ${frameClass} ${className}`}
      style={frameStyle}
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
        {kiln === "tarot" ? (
          <>
            {/* Elongated Song-proportion Tarot card frame */}
            <rect
              x="9.5"
              y="4.5"
              width="21"
              height="31"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeOpacity="0.92"
            />
            {/* Upper waxing crescent */}
            <path
              d="M 22.4 10.1 A 3.4 3.4 0 1 0 22.4 15.5 A 2.6 2.6 0 1 1 22.4 10.1 Z"
              fill="currentColor"
              fillOpacity="0.92"
            />
            {/* Central Ensō open ring */}
            <path
              d="M 26.2 21.8 A 6.4 6.4 0 1 1 24.1 18.7"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {/* Antique Tea-Gold pivot dot */}
            <circle cx="20" cy="23.2" r="1.8" fill={yangEyeFill} />
            {/* Lower four-point guiding star */}
            <path
              d="M 20 29.8 L 20.85 31.65 L 22.7 32.5 L 20.85 33.35 L 20 35.2 L 19.15 33.35 L 17.3 32.5 L 19.15 31.65 Z"
              fill={yangEyeFill}
            />
          </>
        ) : kiln === "bazi" ? (
          <>
            {/* Outer Ensō ring */}
            <path
              d="M 35.69 14.90 A 16.5 16.5 0 1 1 30.16 7.00"
              stroke="currentColor"
              strokeWidth="2.0"
              strokeLinecap="round"
            />
            {/* Four-Pillar Solar-Term axial ticks (Year / Month / Day / Hour) */}
            <line x1="20" y1="7.2" x2="20" y2="11.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="20" y1="28.6" x2="20" y2="32.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="7.2" y1="20" x2="11.4" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="28.6" y1="20" x2="32.8" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            {/* Inner Four-Pillar square chamber */}
            <rect
              x="14.2"
              y="14.2"
              width="11.6"
              height="11.6"
              rx="1.6"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeOpacity="0.92"
            />
            {/* Tea-Gold Day-Master pivot dot */}
            <circle cx="20" cy="20" r="2.2" fill={yangEyeFill} />
          </>
        ) : kiln === "ziwei" ? (
          <>
            {/* Outer Ensō ring */}
            <path
              d="M 35.69 14.90 A 16.5 16.5 0 1 1 30.16 7.00"
              stroke="currentColor"
              strokeWidth="2.0"
              strokeLinecap="round"
            />
            {/* North-Dipper (北斗) subtle constellation axis */}
            <path
              d="M 11.8 25.2 L 15.8 21.6 L 20.0 20.0 L 24.4 16.8 L 28.0 19.6 L 26.8 24.4 L 22.4 23.6"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.88"
            />
            {/* Polaris Emperor Star (紫微星樞) */}
            <circle cx="20" cy="12.2" r="2.1" fill={yangEyeFill} />
            <circle cx="11.8" cy="25.2" r="1.25" fill="currentColor" />
            <circle cx="15.8" cy="21.6" r="1.25" fill="currentColor" />
            <circle cx="20.0" cy="20.0" r="1.4" fill={yangEyeFill} />
            <circle cx="24.4" cy="16.8" r="1.25" fill="currentColor" />
            <circle cx="28.0" cy="19.6" r="1.25" fill="currentColor" />
            <circle cx="26.8" cy="24.4" r="1.25" fill="currentColor" />
            <circle cx="22.4" cy="23.6" r="1.25" fill="currentColor" />
          </>
        ) : (
          <>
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
          </>
        )}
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
