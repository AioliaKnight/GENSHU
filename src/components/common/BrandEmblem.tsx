import React from "react";

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /** Visual finish: cinnabar lacquer seal (default) or subtle framed accent */
  variant?: "seal" | "outline" | "gold";
  className?: string;
}

/**
 * Luxury Brand Seal Emblem for 天機玄樞 · MingLi Studio
 * Powered by bespoke studio artwork (`/brand/emblem-seal.png`):
 * imperial vermilion-cinnabar lacquer with beveled brushed champagne-gold armillary compass rose.
 */
export function BrandEmblem({
  size = 34,
  variant = "seal",
  className = "",
}: BrandEmblemProps) {
  const borderClass =
    variant === "gold"
      ? "border-[var(--accent-gold)]/55 shadow-[0_4px_14px_-4px_rgba(153,105,32,0.38)]"
      : variant === "outline"
      ? "border-[var(--border-strong)]"
      : "border-[#c94b3f]/70 shadow-[0_4px_14px_-4px_rgba(166,44,34,0.45)]";

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-xl overflow-hidden border bg-[#9e271f] ${borderClass} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src="/brand/emblem-seal.png"
        alt=""
        width={size}
        height={size}
        decoding="async"
        className="w-full h-full object-cover select-none pointer-events-none"
      />
    </span>
  );
}

/**
 * Bespoke Dual-Theme Editorial Gallery Artwork Backdrop
 * - Day (月白宣紙): `/brand/hero-art-day.jpg` (Song-dynasty sumi ink clouds + brushed gold arcs)
 * - Night (玄玉夜覽 .theme-ink): `/brand/hero-art-night.jpg` (obsidian lacquer + champagne-gold armillary sphere)
 * Automatically switches via CSS classes with zero JS hydration flash and directional edge masking
 * so typography always maintains crisp WCAG AAA legibility.
 */
export function CelestialArchivalBackdrop({
  className = "",
  align = "right",
}: {
  className?: string;
  align?: "right" | "center";
}) {
  const maskClass =
    align === "center" ? "brand-backdrop-mask-center" : "brand-backdrop-mask-right";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      <img
        src="/brand/hero-art-day.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className={`brand-backdrop-day ${maskClass} absolute inset-0 w-full h-full object-cover object-right`}
      />
      <img
        src="/brand/hero-art-night.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className={`brand-backdrop-night ${maskClass} absolute inset-0 w-full h-full object-cover object-right`}
      />
    </div>
  );
}
