import React from "react";

interface BrandEmblemProps {
  /** Emblem size in pixels (default 34) */
  size?: number;
  /** Visual finish: cinnabar imperial seal (default) or monochrome mineral linework */
  variant?: "seal" | "outline" | "gold";
  className?: string;
}

/**
 * Bespoke Geometric Brand Emblem for 天機玄樞 · MingLi Studio
 * Symbolism:
 * - Outer square frame with beveled inner hairline = 地方・古籍朱印 (Classical Canon)
 * - Inscribed celestial astrolabe circle + 4 cardinal ticks = 天圓・天文星曆 (Astronomical Science)
 * - Intersecting East-West axis diamonds + center pivot star = 東西十脈交匯之「樞」 (The Axis / Pivot)
 */
export function BrandEmblem({
  size = 34,
  variant = "seal",
  className = "",
}: BrandEmblemProps) {
  const isSeal = variant === "seal";
  const isGold = variant === "gold";

  const strokePrimary = isSeal
    ? "#fdf6e8"
    : isGold
    ? "var(--accent-gold)"
    : "currentColor";
  const strokeSubtle = isSeal
    ? "rgba(253, 246, 232, 0.42)"
    : isGold
    ? "color-mix(in srgb, var(--accent-gold) 45%, transparent)"
    : "color-mix(in srgb, currentColor 35%, transparent)";

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-xl ${
        isSeal
          ? "seal-stamp"
          : isGold
          ? "glass-pill"
          : "surface-elevated border border-[var(--border-strong)]"
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.78)}
        height={Math.round(size * 0.78)}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Inner Archival Square Frame (地方) */}
        <rect
          x="3"
          y="3"
          width="30"
          height="30"
          rx="4"
          stroke={strokeSubtle}
          strokeWidth="1.1"
        />
        {/* Celestial Astrolabe Circle (天圓) */}
        <circle
          cx="18"
          cy="18"
          r="11.5"
          stroke={strokePrimary}
          strokeWidth="1.25"
        />
        {/* Subtle Inner Equator Ring */}
        <circle
          cx="18"
          cy="18"
          r="6.2"
          stroke={strokeSubtle}
          strokeWidth="0.9"
          strokeDasharray="1.8 1.8"
        />
        {/* 4 Cardinal Solstice / Equinox Ticks */}
        <path
          d="M18 3.2V6.6M18 29.4V32.8M3.2 18H6.6M29.4 18H32.8"
          stroke={strokePrimary}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* East-West Diamond Convergence Axis (東西十脈交匯) */}
        <path
          d="M18 8.2L25.8 18L18 27.8L10.2 18L18 8.2Z"
          stroke={strokePrimary}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Central Celestial Pivot Star (玄樞) */}
        <circle cx="18" cy="18" r="2.2" fill={strokePrimary} />
      </svg>
    </span>
  );
}

/**
 * Ultra-subtle archival astrolabe & 28-mansion fine-line watermark SVG.
 * Pure decorative backdrop (pointer-events-none, aria-hidden) that elevates hero plates
 * without affecting contrast or scroll performance.
 */
export function CelestialArchivalBackdrop({
  className = "",
  align = "right",
}: {
  className?: string;
  align?: "right" | "center";
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] opacity-[0.065] text-[var(--accent-gold)] ${
          align === "center"
            ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            : "-top-20 -right-20 sm:-top-16 sm:-right-16"
        }`}
      >
        <circle cx="210" cy="210" r="196" stroke="currentColor" strokeWidth="1" />
        <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
        <circle cx="210" cy="210" r="126" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="210" cy="210" r="78" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" />
        {/* Inscribed Luoshu Octagon / Bagua Geometry */}
        <polygon
          points="210,42 329,91 378,210 329,329 210,378 91,329 42,210 91,91"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <polygon
          points="210,84 299,121 336,210 299,299 210,336 121,299 84,210 121,121"
          stroke="currentColor"
          strokeWidth="0.65"
        />
        {/* Cardinal Meridian & Horizon Lines */}
        <line x1="210" y1="8" x2="210" y2="412" stroke="currentColor" strokeWidth="0.7" />
        <line x1="8" y1="210" x2="412" y2="210" stroke="currentColor" strokeWidth="0.7" />
        <line x1="68" y1="68" x2="352" y2="352" stroke="currentColor" strokeWidth="0.55" />
        <line x1="352" y1="68" x2="68" y2="352" stroke="currentColor" strokeWidth="0.55" />
        {/* 12 Solar-Branch Ticks */}
        {Array.from({ length: 12 }, (_, i) => {
          const rad = (i * 30 * Math.PI) / 180;
          const x1 = 210 + Math.cos(rad) * 184;
          const y1 = 210 + Math.sin(rad) * 184;
          const x2 = 210 + Math.cos(rad) * 196;
          const y2 = 210 + Math.sin(rad) * 196;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1.2"
            />
          );
        })}
        <circle cx="210" cy="210" r="6" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    </div>
  );
}
