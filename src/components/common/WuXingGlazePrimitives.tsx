"use client";

import React from "react";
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
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11.5px] font-semibold leading-snug tracking-[0.03em] ${spec.pillClass} ${className}`}
      title={`${element}行 · ${spec.glazeName}（${spec.kilnOrigin}）— ${spec.essence}`}
    >
      <span
        className="w-2 h-2 rounded-full shrink-0"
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
 * Song-Edition Five-Element Ceramic Glaze Proportion Ribbon (宋瓷五行氣場條)
 * Renders all five elements (木・火・土・金・水) in one unified low-chroma Song kiln palette
 * with clear perceptual balance and zero visual noise.
 */
export function WuXingBalanceRibbon({
  elements,
  xiYong = [],
  onSelectElement,
  className = "",
}: WuXingBalanceRibbonProps) {
  const totalPct = WUXING_ORDER.reduce((sum, el) => sum + (elements[el]?.pct || 0), 0) || 100;

  return (
    <div className={`space-y-2 ${className}`}>
      {/* Proportional 5-Glaze Horizontal Hairline Bar */}
      <div
        className="h-2 w-full rounded-full overflow-hidden flex gap-[2px] bg-[var(--bg-track)]"
        role="img"
        aria-label={`五行分佈：${WUXING_ORDER.map((el) => `${el}${Math.round(elements[el]?.pct || 0)}%`).join("、")}`}
      >
        {WUXING_ORDER.map((el) => {
          const pct = Math.max(0, elements[el]?.pct || 0);
          if (pct <= 0) return null;
          const spec = WUXING_SONG_GLAZE[el];
          return (
            <div
              key={el}
              style={{
                width: `${(pct / totalPct) * 100}%`,
                backgroundColor: spec.cssVar,
              }}
              className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-500"
              title={`${el}（${spec.glazeName}）：${Math.round(pct)}%`}
            />
          );
        })}
      </div>

      {/* Calm 5-Column Song Kiln Glaze Legend */}
      <div className="grid grid-cols-5 gap-1.5">
        {WUXING_ORDER.map((el) => {
          const spec = WUXING_SONG_GLAZE[el];
          const pct = Math.round(elements[el]?.pct || 0);
          const isXi = xiYong.includes(el);
          const Tag = onSelectElement ? "button" : "div";

          return (
            <Tag
              key={el}
              {...(onSelectElement
                ? { type: "button" as const, onClick: () => onSelectElement(el) }
                : {})}
              className={`rounded-md px-1.5 py-1.5 text-center border transition-colors ${
                isXi
                  ? `${spec.pillClass}`
                  : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] text-[var(--text-main)]"
              } ${onSelectElement ? "cursor-pointer hover:border-[var(--border-strong)]" : ""}`}
              title={`${el}行 · ${spec.glazeName}（${spec.kilnOrigin}）`}
            >
              <div className="flex items-center justify-center gap-1">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: spec.cssVar }}
                />
                <span className="font-serif-editorial text-xs font-bold leading-none">
                  {el}
                </span>
                {isXi && (
                  <span className="text-[10px] font-semibold opacity-85 leading-none">喜</span>
                )}
              </div>
              <div className="font-mono text-[10.5px] font-semibold mt-0.5 tabular-nums opacity-85">
                {pct}%
              </div>
              <div className="hidden sm:block text-[10px] text-[var(--text-muted)] truncate leading-tight mt-0.5">
                {spec.glazeName}
              </div>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
