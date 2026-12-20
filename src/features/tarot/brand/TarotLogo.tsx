"use client";

import React from "react";
import {
  GENSHU_ENSO_PATH,
  GENSHU_TAIJI_PATH,
  SUB_BRAND_KILN_PALETTE,
} from "@/lib/palette";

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
    ruby: string;
    rubyFacet: string;
    border: string;
  }
> = {
  // Official CIS v7.5 SUB_BRAND_KILN_PALETTE.tarot — 官窯深靛 × 紅寶石樞眼
  indigo: {
    tile: SUB_BRAND_KILN_PALETTE.tarot.tileHex, // #284664
    enso: SUB_BRAND_KILN_PALETTE.tarot.lineHex, // #f7f3eb
    gold: SUB_BRAND_KILN_PALETTE.tarot.pivotHex, // #c9a66b
    ruby: "#b82931",
    rubyFacet: "#f4b8bc",
    border: "rgba(201, 166, 107, 0.45)",
  },
  // Official CIS v7.5 Collector Edition — 松煙黑金 × 紅寶石樞眼
  obsidian: {
    tile: "#141311",
    enso: "#c8b08a",
    gold: "#c9a66b",
    ruby: "#c22d36",
    rubyFacet: "#f5c2c6",
    border: "rgba(200, 176, 138, 0.4)",
  },
};

/**
 * GENSHU | TAROT — Official CIS v7.5 Pure-Flat Tarot + Ruby Enso-Taiji Lockup
 * Combines the exact sculptural GENSHU_ENSO_PATH & GENSHU_TAIJI_PATH geometry
 * with a Song-proportion Tarot card frame, twin 4-point guiding stars, and a
 * pure-flat Crimson Ruby cabochon pivot eye (#b82931) on Guan-Kiln Deep Indigo (#284664).
 */
export function TarotLogo({
  variant = "horizontal",
  colorway = "indigo",
  size = "md",
  onDark = false,
  className = "",
}: TarotLogoProps) {
  const palette = TAROT_LOGO_COLORWAYS[colorway];
  const iconPx = size === "sm" ? 30 : size === "lg" ? 46 : 36;
  const titleCls =
    size === "sm"
      ? "text-[13px] tracking-[0.2em]"
      : size === "lg"
      ? "text-[19px] tracking-[0.24em]"
      : "text-[15px] tracking-[0.22em]";

  const emblem = (
    <span
      className="inline-flex items-center justify-center shrink-0 rounded-lg border select-none overflow-hidden"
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
        {/* Song-proportion Tarot card frame */}
        <rect
          x="8.2"
          y="3.8"
          width="23.6"
          height="32.4"
          rx="2.6"
          stroke={palette.gold}
          strokeWidth="1.25"
        />
        {/* Upper four-point celestial star */}
        <path
          d="M20 6.2L20.7 7.9L22.4 8.6L20.7 9.3L20 11.0L19.3 9.3L17.6 8.6L19.3 7.9Z"
          fill={palette.gold}
        />
        {/* Official GENSHU Sculptural Enso-Taiji + Crimson Ruby Cabochon Pivot */}
        <g transform="translate(10.4 10.4) scale(0.48)">
          <path d={GENSHU_ENSO_PATH} fill={palette.enso} />
          <path d={GENSHU_TAIJI_PATH} fill={palette.enso} />
          <circle cx="21.55" cy="15.24" r="2.75" fill={palette.ruby} />
          <polygon
            points="20.7,14.1 21.8,14.1 21.2,15.0"
            fill={palette.rubyFacet}
            opacity="0.82"
          />
          <circle cx="18.45" cy="24.76" r="1.75" fill={palette.tile} />
        </g>
        {/* Lower four-point Tarot guiding star */}
        <path
          d="M20 29.3L20.9 31.1L22.7 32.0L20.9 32.9L20 34.7L19.1 32.9L17.3 32.0L19.1 31.1Z"
          fill={palette.gold}
        />
      </svg>
    </span>
  );

  if (variant === "emblem") {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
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
            className="mx-2 inline-block w-px h-3.5"
            style={{
              backgroundColor: onDark ? "rgba(201,166,107,0.55)" : "var(--accent-gold)",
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
            className="mt-1 text-[10.5px] tracking-[0.2em]"
            style={{
              color: onDark ? "rgba(247,243,235,0.72)" : "var(--text-muted)",
            }}
          >
            玄樞塔羅 · 官窯深靛典藏
          </span>
        )}
      </span>
    </span>
  );
}
