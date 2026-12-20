"use client";

import React from "react";

interface TarotLogoProps {
  variant?: "horizontal" | "compact" | "emblem";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * GENSHU | TAROT Exclusive Vector Emblem & Wordmark
 * Visual DNA matches v12.185 card-back: obsidian ground, satin champagne-gold
 * armillary astrolabe rings, eight-point compass needles, crimson ruby cabochon core,
 * and Cinzel monumental inscription typography.
 */
export function TarotLogo({
  variant = "horizontal",
  size = "md",
  className = "",
}: TarotLogoProps) {
  const iconPx = size === "sm" ? 28 : size === "lg" ? 48 : 34;
  const titleCls =
    size === "sm"
      ? "text-[13px] tracking-[0.2em]"
      : size === "lg"
      ? "text-[20px] tracking-[0.24em]"
      : "text-[15px] tracking-[0.22em]";

  const emblem = (
    <svg
      width={iconPx}
      height={iconPx}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="gt-gold" x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAD6A9" />
          <stop offset="50%" stopColor="#C8A96E" />
          <stop offset="100%" stopColor="#8E7245" />
        </linearGradient>
        <radialGradient id="gt-ruby" cx="42%" cy="36%" r="60%">
          <stop offset="0%" stopColor="#E63946" />
          <stop offset="52%" stopColor="#9E1B24" />
          <stop offset="100%" stopColor="#4A070D" />
        </radialGradient>
      </defs>
      {/* Obsidian disc */}
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#12110F" stroke="url(#gt-gold)" strokeWidth="1.4" />
      {/* Outer armillary ring */}
      <circle cx="32" cy="32" r="21" stroke="url(#gt-gold)" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="16.5" stroke="url(#gt-gold)" strokeWidth="0.9" strokeDasharray="1.8 2.4" opacity="0.88" />
      {/* Tilted celestial orbits */}
      <ellipse cx="32" cy="32" rx="18" ry="8.5" transform="rotate(-35 32 32)" stroke="url(#gt-gold)" strokeWidth="1.15" opacity="0.9" />
      <ellipse cx="32" cy="32" rx="18" ry="8.5" transform="rotate(35 32 32)" stroke="url(#gt-gold)" strokeWidth="1.15" opacity="0.65" />
      {/* Cardinal compass needles */}
      <path d="M32 6L34.2 15.5L32 13.2L29.8 15.5L32 6Z" fill="url(#gt-gold)" />
      <path d="M32 58L34.2 48.5L32 50.8L29.8 48.5L32 58Z" fill="url(#gt-gold)" />
      <path d="M6 32L15.5 29.8L13.2 32L15.5 34.2L6 32Z" fill="url(#gt-gold)" />
      <path d="M58 32L48.5 29.8L50.8 32L48.5 34.2L58 32Z" fill="url(#gt-gold)" />
      {/* Ruby cabochon center */}
      <circle cx="32" cy="32" r="7.2" fill="#1C1915" stroke="url(#gt-gold)" strokeWidth="1.35" />
      <circle cx="32" cy="32" r="5.3" fill="url(#gt-ruby)" />
      <ellipse cx="30.2" cy="29.9" rx="1.6" ry="1.0" transform="rotate(-25 30.2 29.9)" fill="#FFD6D9" opacity="0.72" />
    </svg>
  );

  if (variant === "emblem") {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {emblem}
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold uppercase ${titleCls}`}
          style={{
            fontFamily: "var(--font-latin-display, 'Cinzel', Georgia, serif)",
            color: "#D8BC88",
          }}
        >
          GENSHU
          <span className="mx-1.5 opacity-45 font-light">|</span>
          <span style={{ color: "#EFE2C4" }}>TAROT</span>
        </span>
        {variant === "horizontal" && (
          <span className="mt-1 text-[10.5px] tracking-[0.22em] text-stone-400">
            玄樞塔羅 · 1909 偉特典藏
          </span>
        )}
      </span>
    </span>
  );
}
