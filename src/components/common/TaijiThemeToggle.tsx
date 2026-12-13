"use client";

import React from "react";

interface TaijiThemeToggleProps {
  /** false = 陽・素絹青墨 (Yang / Warm Washi & Aizome Indigo), true = 陰・玄青黛夜 (Yin / Midnight Indigo & Antique Gold) */
  isYin: boolean;
  onToggle: () => void;
  /** Compact icon-only on narrow mobile, or full 陽/陰 pill */
  compact?: boolean;
  className?: string;
}

/**
 * GENSHU Signature Flat Mineral-Ink Taiji Polarity Switcher.
 * Rotates 180° cleanly as the interface mirrors between
 * 陽・素絹青墨 (Warm Hinoki Washi + Kyoto Aizome Indigo)
 * and 陰・玄青黛夜 (Deep Indigo-Obsidian + Brushed Antique Gold).
 */
export function TaijiThemeToggle({
  isYin,
  onToggle,
  compact = false,
  className = "",
}: TaijiThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={isYin}
      aria-label={isYin ? "切換至陽・素絹青墨主題" : "切換至陰・玄青黛夜主題"}
      title={isYin ? "目前：陰・玄青黛夜（點擊切換至陽・素絹青墨）" : "目前：陽・素絹青墨（點擊切換至陰・玄青黛夜）"}
      className={`min-h-[38px] sm:min-h-[36px] ${
        compact ? "px-2.5" : "px-2.5 sm:px-3"
      } rounded-lg surface-card border border-[var(--accent-gold)]/35 hover:border-[var(--accent-gold)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors active:scale-95 ${
        isYin ? "tone-gold" : "tone-indigo"
      } ${className}`}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 ease-out"
        style={{ transform: isYin ? "rotate(180deg)" : "rotate(0deg)" }}
        aria-hidden="true"
      >
        {/* Pure Flat Mineral Taiji Circle */}
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        {/* Filled Yin Half with S-curve */}
        <path
          d="M12 2 A10 10 0 0 1 12 22 A5 5 0 0 1 12 12 A5 5 0 0 0 12 2 Z"
          fill="currentColor"
        />
        {/* Upper Pivot Dot (cinnabar focal drop inside open Yang lobe) */}
        <circle cx="12" cy="7" r="1.6" fill="var(--accent-cinnabar)" />
        {/* Lower Pivot Dot (paper cutout inside solid Yin lobe) */}
        <circle cx="12" cy="17" r="1.55" fill="var(--bg-card)" />
      </svg>

      {!compact && (
        <span className="hidden sm:inline font-serif-editorial text-[11.5px] font-bold tracking-[0.14em] leading-none">
          {isYin ? "陰" : "陽"}
        </span>
      )}
    </button>
  );
}
