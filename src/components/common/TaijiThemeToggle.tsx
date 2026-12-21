"use client";

import React from "react";

interface TaijiThemeToggleProps {
  /** false = 陽・汝窯素宣 (Yang / Warm Xuan Paper), true = 陰・松煙墨硯 (Yin / Warm Pine-Soot Obsidian) */
  isYin: boolean;
  onToggle: () => void;
  /** Compact icon-only on narrow mobile, or full 陽/陰 pill */
  compact?: boolean;
  className?: string;
}

/**
 * GENSHU Signature Flat Song-Celadon Taiji Polarity Switcher.
 * Rotates 180° smoothly between 陽・汝窯素宣 and 陰・松煙墨硯
 * while preserving one unified calm Song Ru-Ware Celadon brand voice.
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
      aria-label={isYin ? "目前夜間墨硯，點擊切換日間素宣" : "目前日間素宣，點擊切換夜間墨硯"}
      title={isYin ? "夜間墨硯 · 切換日間" : "日間素宣 · 切換夜間"}
      className={`min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] shrink-0 ${
        compact ? "px-2.5" : "px-2.5 sm:px-3"
      } rounded-[3px] surface-card hover:border-[var(--accent-brand)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors touch-manipulation btn-tactile tone-brand ${className}`}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: isYin ? "rotate(180deg)" : "rotate(0deg)" }}
        aria-hidden="true"
      >
        {/* Pure Flat Song-Celadon Taiji Circle */}
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.45" />
        {/* Filled Yin Half with S-curve */}
        <path
          d="M12 2 A10 10 0 0 1 12 22 A5 5 0 0 1 12 12 A5 5 0 0 0 12 2 Z"
          fill="currentColor"
        />
        {/* Upper Pivot Dot (antique cinnabar pivot echoing BrandEmblem) */}
        <circle cx="12" cy="7" r="1.55" fill="var(--accent-cinnabar)" />
        {/* Lower Pivot Dot (paper cutout inside solid Yin lobe) */}
        <circle cx="12" cy="17" r="1.55" fill="var(--bg-card)" />
      </svg>

      {!compact && (
        <span className="hidden sm:inline font-serif-editorial text-[11.5px] font-semibold tracking-[0.14em] leading-none text-[var(--text-main)]">
          {isYin ? "陰" : "陽"}
        </span>
      )}
    </button>
  );
}
