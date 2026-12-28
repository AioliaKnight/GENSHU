"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import type { ElementName } from "@/lib/types";
import { WUXING_ORDER, WUXING_SONG_GLAZE } from "@/lib/palette";

interface WuXingBadgeProps {
  element: ElementName;
  /** Show classical Song kiln glaze name alongside element (e.g., 木 · 汝窯松青) */
  showGlazeName?: boolean;
  /** Optional prefix such as "補" or "喜" */
  prefix?: string;
  /** Optional suffix such as percentage */
  suffix?: string;
  className?: string;
}

/**
 * Song Dynasty Five-Kiln Ceramic Glaze Five-Element Badge (宋瓷五行色標)
 * Pure flat 1px hairline + quiet mineral glaze wash + crisp live swatch dot.
 */
export function WuXingBadge({
  element,
  showGlazeName = false,
  prefix = "",
  suffix = "",
  className = "",
}: WuXingBadgeProps) {
  const spec = WUXING_SONG_GLAZE[element];
  const isAccent = prefix.includes("喜") || prefix.includes("補");
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[length:var(--type-meta)] font-semibold leading-snug tracking-[0.03em] transition-colors ${spec.pillClass} ${className}`}
      title={`${element}行 · ${spec.glazeName}（${spec.kilnOrigin}）— ${spec.essence}`}
    >
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${isAccent ? "wuxing-dot-breathe" : ""}`}
        style={{ backgroundColor: spec.cssVar }}
        aria-hidden="true"
      />
      <span>
        {prefix}
        {element}
        {showGlazeName ? ` · ${spec.glazeName}` : ""}
        {suffix}
      </span>
    </span>
  );
}

interface WuXingBalanceRibbonProps {
  /** Five-element percentage/count breakdown from bazi.elements */
  elements: Record<ElementName, { count: number; pct: number }>;
  /** Beneficial elements (喜用神) highlighted with Song ceramic focus marker */
  xiYong?: ElementName[];
  /** Optional click handler to inspect an element */
  onSelectElement?: (el: ElementName) => void;
  className?: string;
}

/**
 * Song-Edition Kinetic Five-Element Ceramic Glaze Proportion Ribbon (宋瓷動態五行氣場條)
 * Renders all five elements (木・火・土・金・水) with smooth spring width expansion,
 * synchronized hover focus across bar & kiln tiles, and quiet mineral glaze sheen on XiYong.
 */
export function WuXingBalanceRibbon({
  elements,
  xiYong = [],
  onSelectElement,
  className = "",
}: WuXingBalanceRibbonProps) {
  const [hoveredEl, setHoveredEl] = useState<ElementName | null>(null);
  const totalPct = WUXING_ORDER.reduce((sum, el) => sum + (elements[el]?.pct || 0), 0) || 100;

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Animated Proportional 5-Glaze Horizontal Hairline Bar */}
      <div
        className="h-2.5 w-full rounded-full overflow-hidden flex gap-[2px] bg-[var(--bg-track)] p-[1px]"
        role="img"
        aria-label={`五行分佈：${WUXING_ORDER.map((el) => `${el}${Math.round(elements[el]?.pct || 0)}%`).join("、")}`}
      >
        {WUXING_ORDER.map((el, idx) => {
          const pct = Math.max(0, elements[el]?.pct || 0);
          if (pct <= 0) return null;
          const spec = WUXING_SONG_GLAZE[el];
          const isXi = xiYong.includes(el);
          const isDimmed = hoveredEl !== null && hoveredEl !== el;
          const widthPct = `${(pct / totalPct) * 100}%`;

          return (
            <m.div
              key={el}
              initial={{ width: 0, opacity: 0.4 }}
              animate={{ width: widthPct, opacity: isDimmed ? 0.35 : 1 }}
              transition={{ duration: 0.65, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveredEl(el)}
              onMouseLeave={() => setHoveredEl(null)}
              onClick={onSelectElement ? () => onSelectElement(el) : undefined}
              style={{ backgroundColor: spec.cssVar }}
              className={`relative h-full first:rounded-l-full last:rounded-r-full overflow-hidden ${
                onSelectElement ? "cursor-pointer" : ""
              }`}
              title={`${el}（${spec.glazeName}）：${Math.round(pct)}%`}
            >
              {isXi && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent wuxing-glaze-sheen"
                />
              )}
            </m.div>
          );
        })}
      </div>

      {/* Interactive 5-Column Song Kiln Glaze Legend Cards */}
      <div className="grid grid-cols-5 gap-1.5">
        {WUXING_ORDER.map((el, idx) => {
          const spec = WUXING_SONG_GLAZE[el];
          const pct = Math.round(elements[el]?.pct || 0);
          const isXi = xiYong.includes(el);
          const isFocused = hoveredEl === el;
          const isDimmed = hoveredEl !== null && hoveredEl !== el;
          const Tag = onSelectElement ? "button" : "div";

          return (
            <Tag
              key={el}
              {...(onSelectElement
                ? { type: "button" as const, onClick: () => onSelectElement(el) }
                : {})}
              onMouseEnter={() => setHoveredEl(el)}
              onMouseLeave={() => setHoveredEl(null)}
              className={`relative overflow-hidden rounded-lg px-1.5 py-2 text-center border transition-all duration-200 ${
                isXi
                  ? `${spec.pillClass}`
                  : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] text-[var(--text-main)]"
              } ${
                isFocused
                  ? "-translate-y-0.5 border-[var(--border-strong)]"
                  : isDimmed
                    ? "opacity-65"
                    : ""
              } ${onSelectElement ? "cursor-pointer" : ""}`}
              title={`${el}行 · ${spec.glazeName}（${spec.kilnOrigin}）`}
            >
              <div className="flex items-center justify-center gap-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${isXi ? "wuxing-dot-breathe" : ""}`}
                  style={{ backgroundColor: spec.cssVar }}
                />
                <span className="font-serif-editorial text-xs font-semibold leading-none">
                  {el}
                </span>
                {isXi && (
                  <span className="text-[length:var(--type-meta)] font-semibold opacity-90 leading-none">喜</span>
                )}
              </div>
              <div className="font-mono text-xs font-semibold mt-1 tabular-nums opacity-90">
                {pct}%
              </div>
              <div className="hidden sm:block text-[11.5px] text-[var(--text-muted)] truncate leading-tight mt-0.5">
                {spec.glazeName}
              </div>
              {/* Subtle Animated Bottom Glaze Meter */}
              <div className="mt-1.5 h-[2px] w-full rounded-full bg-[var(--border-subtle)]/60 overflow-hidden">
                <m.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.max(pct > 0 ? 8 : 0, pct * 1.6))}%` }}
                  transition={{ duration: 0.65, delay: 0.1 + idx * 0.05, ease: "easeOut" }}
                  style={{ backgroundColor: spec.cssVar }}
                  className="h-full rounded-full"
                />
              </div>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
