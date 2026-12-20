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
  className?: string;
}

const TAROT_LOGO_COLORWAYS: Record<
  TarotLogoColorway,
  { tile: string; enso: string; pivot: string; border: string }
> = {
  // Official CIS v7.5 SUB_BRAND_KILN_PALETTE.tarot — 官窯深花青靛
  indigo: {
    tile: SUB_BRAND_KILN_PALETTE.tarot.tileHex, // #284664
    enso: SUB_BRAND_KILN_PALETTE.tarot.lineHex, // #f7f3eb
    pivot: SUB_BRAND_KILN_PALETTE.tarot.pivotHex, // #c9a66b
    border: "rgba(201, 166, 107, 0.35)",
  },
  // Official CIS v7.5 Collector Edition — 松煙黑金
  obsidian: {
    tile: "#141311",
    enso: "#c8b08a",
    pivot: "#dc6046",
    border: "rgba(200, 176, 138, 0.35)",
  },
};

/**
 * GENSHU | TAROT — Official CIS v7.5 Pure-Flat Enso-Taiji Sub-Brand Lockup
 * Reuses the exact sculptural GENSHU_ENSO_PATH & GENSHU_TAIJI_PATH geometry
 * from src/lib/palette.ts with zero 3D bevels, zero gradients, and zero glare,
 * dressed in the official Tarot Guan-Kiln Deep Indigo (#284664) glaze.
 */
export function TarotLogo({
  variant = "horizontal",
  colorway = "indigo",
  size = "md",
  className = "",
}: TarotLogoProps) {
  const palette = TAROT_LOGO_COLORWAYS[colorway];
  const iconPx = size === "sm" ? 28 : size === "lg" ? 44 : 34;
  const titleCls =
    size === "sm"
      ? "text-[13px] tracking-[0.2em]"
      : size === "lg"
      ? "text-[19px] tracking-[0.24em]"
      : "text-[15px] tracking-[0.22em]";

  const emblem = (
    <span
      className="inline-flex items-center justify-center shrink-0 rounded-lg border select-none"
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
        width={Math.round(iconPx * 0.82)}
        height={Math.round(iconPx * 0.82)}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={GENSHU_ENSO_PATH} fill={palette.enso} />
        <path d={GENSHU_TAIJI_PATH} fill={palette.enso} />
        <circle cx="21.55" cy="15.24" r="2.22" fill={palette.pivot} />
        <circle cx="18.45" cy="24.76" r="1.70" fill={palette.tile} />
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
          className={`inline-flex items-center font-semibold uppercase ${titleCls}`}
          style={{
            fontFamily: "var(--font-latin-display, 'Cinzel', Georgia, serif)",
            color: "#DFC79A",
          }}
        >
          GENSHU
          <span
            className="mx-2 inline-block w-px h-3.5 bg-[#c9a66b]/55"
            aria-hidden="true"
          />
          <span style={{ color: "#F7F3EB" }}>TAROT</span>
        </span>
        {variant === "horizontal" && (
          <span className="mt-1 text-[10.5px] tracking-[0.2em] text-stone-400">
            玄樞塔羅 · 官窯深靛典藏
          </span>
        )}
      </span>
    </span>
  );
}
