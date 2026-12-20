import React from "react";
import { SUB_BRAND_KILN_PALETTE, type BrandWordmarkScriptMode, type LogoColorwayId, type SubBrandKilnSpec } from "@/lib/palette";

export type BrandKilnId = SubBrandKilnSpec["id"];

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /**
   * Visual finish (all pure flat, Song Ru-Ware Celadon × Wabi-Sabi Ink):
   * - "seal": Flat Song Ru-Celadon tile (#3c6e67 Yang / #386961 Yin) + Ivory Enso-Taiji + single antique cinnabar pivot dot
   * - "outline": Flat paper tile with Song Ru-Celadon Enso-Taiji & 1px hairline border
   * - "gold": Flat paper tile with Tea-Bronze Enso-Taiji & Ru-Celadon pivot dot
   * - "obsidian": Special Collector Edition Matte Obsidian (#161513) tile with Champagne Gold (#c8b08a) Enso-Taiji & Cinnabar pivot dot
   */
  variant?: "seal" | "outline" | "gold" | "obsidian" | "white" | "celadon-ground";
  /**
   * Same-Kiln, Distinct-Glaze product matrix emblem (BRAND_CIS.md §2.5 & §6.4):
   * - "flagship" (default): Ru-Ware Celadon Enso-Taiji
   * - "tarot": Guan-Kiln Deep Indigo × Tarot Card Frame + Crescent + Star + Enso
   * - "bazi": Jun-Kiln Crabapple Cinnabar × Enso + Four-Pillar Solar-Term Ticks
   * - "ziwei": Starlight Plum-Indigo × Enso + North-Dipper Star Axis
   */
  kiln?: BrandKilnId;
  /** CIS v7.1 page-adaptive glaze colorway (auto-adapts Yang/Yin via CSS vars) */
  colorway?: LogoColorwayId;
  className?: string;
}

/**
 * GENSHU · 玄樞 — Song Ru-Ware Celadon Enso-Taiji & Same-Kiln Distinct-Glaze Pivot Mark (CIS v6.3)
 *
 * Pure flat calligraphy geometry with zero 3D bevels, zero gradients, zero glare.
 * Unified calm Song Celadon across both Yang (Xuan Paper) and Yin (Pine-Soot Ink),
 * with authentic Song Five-Kiln sister glazes for vertical sub-brands.
 */
/**
 * Pure-Flat Sculptural Enso-Taiji Vector Geometry (F6 Song Ru-Ware Celadon #3A6D66)
 * - Outer Enso: tapered calligraphic blade (3.70 -> 0.44 chisel tips)
 * - Inner Taiji: negative-space Gestalt curve rotated 18deg toward upper-right opening
 */
export const GENSHU_ENSO_PATH =
  "M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z";

export const GENSHU_TAIJI_PATH =
  "M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z";

export function BrandEmblem({
  size = 34,
  variant = "seal",
  kiln = "flagship",
  colorway,
  className = "",
}: BrandEmblemProps) {
  const isSolidSeal = variant === "seal";
  const isWhiteGround = variant === "white";
  const isCeladonGround = variant === "celadon-ground";
  const isObsidian = variant === "obsidian" || colorway === "obsidian";
  const isSubBrandKiln = kiln !== "flagship";
  const kilnSpec = SUB_BRAND_KILN_PALETTE[kiln];
  const resolvedColorway: LogoColorwayId | undefined = isSubBrandKiln || isWhiteGround || isCeladonGround
    ? undefined
    : isObsidian
    ? "obsidian"
    : colorway ?? (isSolidSeal ? "celadon" : undefined);

  const frameClass = isSubBrandKiln
    ? "border-black/15"
    : isWhiteGround
    ? "bg-white text-[#3c6e67] border-[#3c6e67]/20"
    : isCeladonGround
    ? "bg-[#3a6d66] text-[#f8f5ee] border-[#f8f5ee]/25"
    : resolvedColorway
    ? "transition-colors duration-200"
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
    : isWhiteGround || isCeladonGround
    ? { width: size, height: size }
    : resolvedColorway
    ? {
        width: size,
        height: size,
        backgroundColor: "var(--logo-tile-bg)",
        color: "var(--logo-enso-fg)",
        borderColor: "var(--logo-border)",
      }
    : { width: size, height: size };

  const yangEyeFill = isSubBrandKiln
    ? kilnSpec.pivotHex
    : isWhiteGround || isCeladonGround
    ? "#dc6046"
    : resolvedColorway
    ? "var(--logo-pivot-fg)"
    : variant === "gold"
    ? "var(--accent-brand)"
    : "var(--accent-cinnabar)";

  const cutoutFill = isSubBrandKiln
    ? kilnSpec.tileHex
    : isWhiteGround
    ? "#ffffff"
    : isCeladonGround
    ? "#3a6d66"
    : resolvedColorway
    ? "var(--logo-tile-bg)"
    : "var(--bg-card)";

  return (
    <span
      data-logo-colorway={resolvedColorway}
      className={`inline-flex items-center justify-center shrink-0 rounded-lg border ${frameClass} ${className}`}
      style={frameStyle}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        width={Math.round(size * (isSubBrandKiln ? 0.82 : 0.84))}
        height={Math.round(size * (isSubBrandKiln ? 0.82 : 0.84))}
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
            {/* Sculptural Wabi-Sabi Enso (圓相) — tapered calligraphic blade opening toward upper-right (間) */}
            <path d={GENSHU_ENSO_PATH} fill="currentColor" />
            {/* Negative-space Taiji S-curve aligned 18deg toward upper-right opening */}
            <path d={GENSHU_TAIJI_PATH} fill="currentColor" />
            {/* Upper Yang Cinnabar Pivot Eye */}
            <circle cx="21.55" cy="15.24" r="2.22" fill={yangEyeFill} />
            {/* Lower Yin Pivot Eye (punched out cleanly to tile ground) */}
            <circle cx="18.45" cy="24.76" r="1.70" fill={cutoutFill} />
          </>
        )}
      </svg>
    </span>
  );
}


export interface BrandLockupProps {
  /** Lockup scale: sm (footer/compact), md (landing header/drawer), lg (studio masthead) */
  size?: "sm" | "md" | "lg";
  variant?: "seal" | "outline" | "gold" | "obsidian" | "white" | "celadon-ground";
  /** CIS v7.3 lockup layout: horizontal (Proposal 01) or stacked monograph (Proposal 02) */
  layout?: "horizontal" | "stacked";
  /** CIS v7.3 script mode: "bilingual" (GENSHU | 玄樞, English-primary) or "latin-only" (GENSHU only for Tarot/Western domains) */
  scriptMode?: BrandWordmarkScriptMode;
  /** CIS v7.1 page-adaptive glaze colorway */
  colorway?: LogoColorwayId;
  badge?: string;
  subtitle?: string;
  interactive?: boolean;
  className?: string;
}

/**
 * GENSHU | 玄樞 — Official Brand Lockup (CIS v7.0 Single Source of Truth)
 *
 * Preserves original Cinzel (`GENSHU` primary) and Noto Serif TC (`玄樞` secondary) typography
 * with a crisp Ru-celadon vertical hairline separator (horizontal) or tapered bronze-gold rule (stacked),
 * supporting both everyday Song Ru-Celadon and special-occasion Obsidian & Gold editions.
 */
export function BrandLockup({
  size = "md",
  variant = "seal",
  layout = "horizontal",
  scriptMode = "bilingual",
  colorway,
  badge,
  subtitle,
  interactive = false,
  className = "",
}: BrandLockupProps) {
  const isWhiteGround = variant === "white";
  const isCeladonGround = variant === "celadon-ground";
  const isObsidian = variant === "obsidian" || colorway === "obsidian";
  const isLatinOnly = scriptMode === "latin-only";
  const resolvedColorway: LogoColorwayId | undefined =
    isWhiteGround || isCeladonGround
      ? undefined
      : isObsidian
      ? "obsidian"
      : colorway ?? "celadon";
  const emblemSize =
    layout === "stacked"
      ? size === "lg"
        ? 52
        : size === "sm"
        ? 32
        : 42
      : size === "lg"
      ? 36
      : size === "sm"
      ? 22
      : 30;
  const enClass =
    size === "lg"
      ? "text-[14px] sm:text-[18px] tracking-[0.18em] sm:tracking-[0.24em]"
      : size === "sm"
      ? "text-[11px] tracking-[0.18em] sm:tracking-[0.22em]"
      : "text-[13px] sm:text-[16px] tracking-[0.17em] sm:tracking-[0.23em]";
  const zhClass =
    size === "lg"
      ? "text-[12.5px] sm:text-[15.5px] tracking-[0.14em] sm:tracking-[0.2em]"
      : size === "sm"
      ? "text-[11px] tracking-[0.12em] sm:tracking-[0.16em]"
      : "text-[12px] sm:text-[14.5px] tracking-[0.14em] sm:tracking-[0.18em]";

  const enColorClass = isObsidian
    ? "text-[#dfc79a]"
    : isCeladonGround
    ? "text-[#f8f5ee]"
    : isWhiteGround
    ? "text-[#211e1b]"
    : "text-[var(--text-main)]";
  const zhColorClass = isObsidian
    ? "text-[#c8b08a]"
    : isCeladonGround
    ? "text-[#f8f5ee]"
    : isWhiteGround
    ? "text-[#3c362f]"
    : "text-[var(--text-secondary)]";
  const subtitleColorClass = isObsidian
    ? "text-[#a8987e]"
    : isCeladonGround
    ? "text-[#d8e7e3]"
    : isWhiteGround
    ? "text-[#524e48]"
    : "text-[var(--text-muted)]";

  if (layout === "stacked") {
    return (
      <span className={`inline-flex flex-col items-center text-center gap-2 ${className}`}>
        <BrandEmblem
          size={emblemSize}
          variant={variant}
          colorway={resolvedColorway}
          className={`${size === "sm" ? "rounded-lg" : "rounded-xl"} ${
            interactive
              ? "ring-1 ring-[var(--accent-gold)]/25 group-hover:scale-[1.04] group-active:scale-95 transition-transform"
              : ""
          }`}
        />
        <span
          className={`font-display-latin font-semibold uppercase leading-none ${enColorClass} ${enClass}`}
        >
          GENSHU
        </span>
        {!isLatinOnly && (
          <>
            <span className="cis-divider-gold" aria-hidden="true">
              <span
                className={`w-1 h-1 rotate-45 shrink-0 ${
                  isObsidian ? "bg-[#dfc79a]" : isCeladonGround ? "bg-[#d8c29d]" : isWhiteGround ? "bg-[#3c6e67]" : "bg-[var(--accent-gold)]/75"
                }`}
              />
            </span>
            <span
              className={`font-serif-editorial font-semibold leading-none ${zhColorClass} ${zhClass}`}
            >
              玄樞
            </span>
          </>
        )}
        {subtitle && (
          <span
            className={`text-[11px] tracking-[0.14em] leading-none mt-0.5 ${
              subtitleColorClass
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    );
  }

  return (
    <span data-logo-colorway={resolvedColorway} data-script-mode={scriptMode} className={`inline-flex items-center gap-2 sm:gap-2.5 min-w-0 ${className}`}>
      <BrandEmblem
        size={emblemSize}
        variant={variant}
        colorway={resolvedColorway}
        className={`${size === "sm" ? "rounded-md" : "rounded-lg"} ${
          interactive
            ? "ring-1 ring-[var(--accent-gold)]/22 group-hover:scale-[1.04] group-active:scale-95 transition-transform"
            : ""
        }`}
      />
      <span className="min-w-0 flex flex-col">
        <span className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0">
          <span
            className={`font-display-latin font-semibold uppercase leading-none shrink-0 ${enColorClass} ${enClass}`}
          >
            GENSHU
          </span>
          {!isLatinOnly && (
            <>
              <span
                className={
                  isCeladonGround
                    ? "w-px h-4 shrink-0 bg-[#d8c29d]/65"
                    : isWhiteGround
                    ? "w-px h-4 shrink-0 bg-[#3c6e67]/55"
                    : "cis-divider-adaptive"
                }
                aria-hidden="true"
              />
              <span
                className={`font-serif-editorial font-semibold leading-none truncate ${zhColorClass} ${zhClass}`}
              >
                玄樞
              </span>
            </>
          )}
          {badge && (
            <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-serif-editorial tracking-[0.12em] bg-[var(--accent-brand-bg)] tone-brand border border-[var(--accent-brand)]/25 leading-none self-center shrink-0">
              {badge}
            </span>
          )}
        </span>
        {subtitle && (
          <span
            className={`text-[11.5px] tracking-[0.08em] truncate mt-1 leading-none md:hidden ${
              subtitleColorClass
            }`}
          >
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
/**
 * Song-Edition Engraved Hanko Stamp (宋版藏書印記標章 — Pure Flat Double-Rule)
 */
export function SongHankoStamp({
  label,
  tone = "celadon",
  className = "",
}: {
  label: string;
  tone?: "celadon" | "gold" | "cinnabar";
  className?: string;
}) {
  const toneClass =
    tone === "cinnabar"
      ? "tone-cinnabar border-[var(--accent-cinnabar)]/45 bg-[var(--accent-cinnabar-bg)]"
      : tone === "gold"
      ? "tone-gold border-[var(--accent-gold)]/45 bg-[var(--accent-gold-bg)]"
      : "tone-brand border-[var(--accent-brand)]/45 bg-[var(--accent-brand-bg)]";

  return (
    <span
      className={`song-hanko-stamp px-2 py-0.5 text-[11.5px] font-semibold border ${toneClass} ${className}`}
    >
      {label}
    </span>
  );
}

/**
 * Song-Edition Closing Colophon Rule (宋版卷末牌記收束線)
 * Unifies the closing cadence across Studio, Home, Legal, 404, and Error pages.
 */
export function SongColophonRule({
  caption,
  compact = false,
  className = "",
}: {
  caption?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={`song-colophon-rule ${className}`} aria-hidden={!caption}>
      <span className="song-colophon-line-left" aria-hidden="true" />
      <span
        className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/70 shrink-0"
        aria-hidden="true"
      />
      <span className="inline-flex items-center gap-1.5 shrink-0">
        <BrandEmblem
          size={compact ? 16 : 18}
          variant="outline"
          className="rounded-[5px] border-[var(--accent-gold)]/35"
        />
        {caption && (
          <span className="text-xs sm:text-[11px] font-serif-editorial tracking-[0.12em] text-[var(--text-muted)]">
            {caption}
          </span>
        )}
      </span>
      <span
        className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/70 shrink-0"
        aria-hidden="true"
      />
      <span className="song-colophon-line-right" aria-hidden="true" />
    </div>
  );
}
