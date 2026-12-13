"use client";

import React from "react";

interface TaijiThemeToggleProps {
  /** false = 陽・宣紙松煙 (Yang / Light), true = 陰・玄墨飛白 (Yin / Dark) */
  isYin: boolean;
  onToggle: () => void;
  /** Compact icon-only on narrow mobile, or full 陽/陰 pill */
  compact?: boolean;
  className?: string;
}

/**
 * GENSHU Signature Flat Taiji Yin-Yang Polarity Switcher.
 * Replaces generic sun/moon icons with a pure flat monochrome Taiji symbol
 * that rotates 180° smoothly as the entire interface mirrors between
 * 陽・宣紙松煙 (Washi & Sumi) and 陰・玄墨飛白 (Obsidian & Chalk).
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
      aria-label={isYin ? "切換至陽・宣紙松煙主題" : "切換至陰・玄墨飛白主題"}
      title={isYin ? "目前：陰・玄墨飛白（點擊反轉至陽・宣紙松煙）" : "目前：陽・宣紙松煙（點擊反轉至陰・玄墨飛白）"}
      className={`min-h-[38px] sm:min-h-[36px] ${
        compact ? "px-2.5" : "px-2.5 sm:px-3"
      } rounded-lg surface-card hover:border-[var(--border-strong)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors active:scale-95 ${className}`}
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
        {/* Pure Flat Monochrome Taiji Circle */}
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        {/* Filled Yin Half with S-curve */}
        <path
          d="M12 2 A10 10 0 0 1 12 22 A5 5 0 0 1 12 12 A5 5 0 0 0 12 2 Z"
          fill="currentColor"
        />
        {/* Upper Pivot Dot (solid ink inside open Yang lobe) */}
        <circle cx="12" cy="7" r="1.55" fill="currentColor" />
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
