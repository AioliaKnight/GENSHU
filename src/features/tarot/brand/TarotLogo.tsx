"use client";

import React, { useId } from "react";
import { GENSHU_ENSO_PATH } from "@/lib/palette";

export type TarotLogoColorway = "indigo" | "obsidian";

interface TarotLogoProps {
  variant?: "horizontal" | "compact" | "emblem";
  colorway?: TarotLogoColorway;
  size?: "sm" | "md" | "lg";
  /** Use ivory wordmark when rendered on a dark ground; defaults to Yang/Yin CIS CSS vars */
  onDark?: boolean;
  className?: string;
}

const TAROT_LOGO_COLORWAYS: Record<
  TarotLogoColorway,
  {
    tile: string;
    enso: string;
    gold: string;
    rubyMain: string;
    rubyDark: string;
    rubyLight: string;
    border: string;
  }
> = {
  // Primary: Starry Deep Indigo (#284664) × Tea-Gold (var(--gold-on-dark)) × Circular Crimson Ruby (#b04038)
  indigo: {
    tile: "#284664",
    enso: "#f7f2e8",
    gold: "var(--gold-on-dark)",
    rubyMain: "#b04038",
    rubyDark: "#871b22",
    rubyLight: "#e8949a",
    border: "rgba(223, 199, 154, 0.42)",
  },
  // Collector Alt: Matte Obsidian (#141311) × Champagne Gold (var(--gold-on-dark)) × Circular Crimson Ruby
  obsidian: {
    tile: "#141311",
    enso: "#e8decb",
    gold: "var(--gold-on-dark)",
    rubyMain: "#c22d36",
    rubyDark: "#8c1b22",
    rubyLight: "#eda0a6",
    border: "rgba(223, 199, 154, 0.4)",
  },
};

const EIGHT_POINT_STAR =
  "20.00,30.00 20.35,31.50 21.66,30.69 20.85,32.00 22.35,32.35 20.85,32.70 21.66,34.01 20.35,33.20 20.00,34.70 19.65,33.20 18.34,34.01 19.15,32.70 17.65,32.35 19.15,32.00 18.34,30.69 19.65,31.50";
const RUBY_OCTAGON_TABLE =
  "22.82,21.37 21.17,23.02 18.83,23.02 17.18,21.37 17.18,19.03 18.83,17.38 21.17,17.38 22.82,19.03";
const RUBY_SPECULAR_FACET = "16.85,18.55 18.75,16.75 20.45,17.65 18.15,19.65";
const RUBY_CENTER_SPARK =
  "20.00,18.65 20.32,19.88 21.55,20.20 20.32,20.52 20.00,21.75 19.68,20.52 18.45,20.20 19.68,19.88";

/**
 * GENSHU | TAROT — Plan B Refined Pure-Flat Circular Ruby Pivot Lockup (CIS v7.5)
 * Combines the calligraphic GENSHU_ENSO_PATH halo, Tarot bezel card frame,
 * upper crescent moon, lower 8-point star, and gold-rimmed circular brilliant-cut
 * crimson ruby pivot eye (100% pure-flat, zero gradients, zero drop shadows).
 */
export function TarotLogo({
  variant = "horizontal",
  colorway = "indigo",
  size = "md",
  onDark = false,
  className = "",
}: TarotLogoProps) {
  const clipId = useId();
  const palette = TAROT_LOGO_COLORWAYS[colorway];
  const iconPx = size === "sm" ? 24 : size === "lg" ? 46 : 36;
  const titleCls =
    size === "sm"
      ? "text-[length:var(--type-meta)] tracking-[0.04em] sm:text-[12.5px] sm:tracking-[0.18em]"
      : size === "lg"
      ? "text-[19px] tracking-[0.24em]"
      : "text-[15px] tracking-[0.22em]";

  const emblem = (
    <span
      className="inline-flex items-center justify-center shrink-0 rounded-[4px] border select-none overflow-hidden"
      style={{
        width: iconPx,
        height: iconPx,
        backgroundColor: palette.tile,
        borderColor: palette.border,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        width={iconPx}
        height={iconPx}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="20" cy="20.2" r="4.95" />
          </clipPath>
        </defs>
        {/* Outer Tarot Card Frame */}
        <rect
          x="7.4"
          y="3.5"
          width="25.2"
          height="33"
          rx="2.5"
          stroke={palette.gold}
          strokeWidth="1.15"
        />
        {/* Inner Corner Tarot Bezel Brackets */}
        <path
          d="M9.6 8.0V5.7H11.9 M30.4 8.0V5.7H28.1 M9.6 32.0V34.3H11.9 M30.4 32.0V34.3H28.1"
          stroke={palette.gold}
          strokeWidth="0.8"
          strokeLinecap="square"
        />
        {/* Upper Crescent Moon */}
        <path
          d="M21.45 6.45 A2.15 2.15 0 1 0 21.45 10.15 A1.68 1.68 0 1 1 21.45 6.45 Z"
          fill={palette.gold}
        />
        {/* Official GENSHU Sculptural Enso Halo */}
        <g transform="translate(9.2 9.4) scale(0.54)">
          <path d={GENSHU_ENSO_PATH} fill={palette.enso} />
        </g>
        {/* Circular Crimson Ruby Pivot Eye + Gold Bezel */}
        <circle
          cx="20"
          cy="20.2"
          r="5.73"
          stroke={palette.gold}
          strokeWidth="0.58"
          opacity="0.85"
        />
        <g clipPath={`url(#${clipId})`}>
          <circle cx="20" cy="20.2" r="4.95" fill={palette.rubyMain} />
          <path d="M15.8 24.0 L23.8 16.0 L26.0 26.2 Z" fill={palette.rubyDark} />
          <polygon points={RUBY_OCTAGON_TABLE} fill={palette.rubyMain} />
          <polygon points={RUBY_SPECULAR_FACET} fill={palette.rubyLight} opacity="0.88" />
        </g>
        <polygon points={RUBY_CENTER_SPARK} fill={palette.enso} />
        {/* Lower 8-Point Tarot Star */}
        <polygon points={EIGHT_POINT_STAR} fill={palette.gold} />
      </svg>
    </span>
  );

  if (variant === "emblem") {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2.5 select-none whitespace-nowrap ${className}`}>
      {emblem}
      <span className="flex flex-col leading-none">
        <span
          className={`inline-flex items-center font-semibold uppercase font-display-latin ${titleCls}`}
          style={{
            color: onDark ? "#DFC79A" : "var(--text-main)",
          }}
        >
          GENSHU
          <span
            className="mx-1 sm:mx-2 inline-block w-px h-3"
            style={{
              backgroundColor: onDark ? "rgba(223, 199, 154,0.55)" : "var(--accent-gold)",
              opacity: onDark ? 1 : 0.65,
            }}
            aria-hidden="true"
          />
          <span
            style={{
              color: onDark ? "#F7F3EB" : "var(--accent-starlight)",
            }}
          >
            TAROT
          </span>
        </span>
        {variant === "horizontal" && (
          <span
            className="mt-1 text-[length:var(--type-meta)] tracking-[0.2em]"
            style={{
              color: onDark ? "rgba(247,243,235,0.72)" : "var(--text-muted)",
            }}
          >
            玄樞塔羅
          </span>
        )}
      </span>
    </span>
  );
}
