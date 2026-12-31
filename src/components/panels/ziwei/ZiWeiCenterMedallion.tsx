"use client";

import React from "react";
import { Compass } from "lucide-react";
import type { ZiWeiPlateType, ZiWeiResult } from "@/lib/types";
import { shortPalaceLabel, type LayerMode } from "./ziweiHelpers";

export interface ZiWeiCenterMedallionProps {
  ziwei: ZiWeiResult;
  plateMode: ZiWeiPlateType;
  layerMode: LayerMode;
  activePalaceName: string;
  patternsOpen: boolean;
  onTogglePatterns: () => void;
  onOpenSheet: () => void;
  onSelectPalace: (idx: number) => void;
}

export function ZiWeiCenterMedallion({
  ziwei,
  plateMode,
  layerMode,
  activePalaceName,
  patternsOpen,
  onTogglePatterns,
  onOpenSheet,
  onSelectPalace,
}: ZiWeiCenterMedallionProps) {
  const pressure = ziwei.targetYearInfo.pressureScore;
  const gaugeColor =
    pressure >= 68
      ? "var(--accent-cinnabar)"
      : pressure >= 52
      ? "var(--accent-gold)"
      : "var(--accent-jade)";
  const gaugeCirc = Math.PI * 38;
  const gaugeOffset = gaugeCirc * (1 - Math.max(0, Math.min(100, pressure)) / 100);
  const laiYin = ziwei.palaces.find((p) => p.isOriginalPalace);
  const shen = ziwei.palaces.find((p) => p.isBodyPalace);

  return (
    <div className="col-span-2 row-span-2 surface-card rounded-lg sm:rounded-xl p-2 sm:p-3.5 flex flex-col justify-between gap-1.5 sm:gap-2 border border-[var(--accent-gold)]/55 relative z-10">
      <span className="pointer-events-none absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[var(--accent-gold)]/45 rounded-tl-xs" />
      <span className="pointer-events-none absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[var(--accent-gold)]/45 rounded-tr-xs" />
      <span className="pointer-events-none absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[var(--accent-gold)]/45 rounded-bl-xs" />
      <span className="pointer-events-none absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[var(--accent-gold)]/45 rounded-br-xs" />

      <div className="flex items-start justify-between gap-1.5">
        <div className="space-y-0.5 min-w-0">
          <div className="text-[11.5px] sm:text-xs tone-gold font-semibold flex items-center gap-1 leading-snug">
            <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span>
              {plateMode === "earth" ? "地盤" : plateMode === "human" ? "人盤" : "天盤"} ·{" "}
              {layerMode === "natal"
                ? "本命原局"
                : layerMode === "decadal"
                ? "大限疊宮"
                : `${ziwei.targetYearInfo.year}流年`}
            </span>
          </div>
          <div className="text-[11.5px] text-[var(--text-muted)] leading-snug break-words">
            {ziwei.lunarDate}
          </div>
          <div className="hidden sm:block text-[11.5px] text-[var(--text-muted)] leading-snug break-words">
            干支：{ziwei.chineseDate}
          </div>
          <div className="text-[11.5px] leading-snug pt-0.5 flex flex-wrap gap-x-2 gap-y-0.5">
            <span>
              大限：<strong className="tone-gold">{ziwei.targetYearInfo.decadalPalace}</strong>
            </span>
            <span>
              流年：<strong className="tone-cinnabar">{ziwei.targetYearInfo.yearlyPalace}</strong>
            </span>
          </div>
        </div>

        {/* Desktop / Tablet Semi-Circle Pressure Gauge SVG */}
        <div className="hidden sm:flex flex-col items-center shrink-0">
          <svg
            viewBox="0 0 96 56"
            className="w-[84px] h-[50px] select-none"
            aria-label="流年壓力儀表盤"
          >
            <path
              d="M 10 48 A 38 38 0 0 1 86 48"
              fill="none"
              stroke="var(--bg-track)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M 10 48 A 38 38 0 0 1 86 48"
              fill="none"
              stroke={gaugeColor}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={gaugeCirc}
              strokeDashoffset={gaugeOffset}
              style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)" }}
            />
            <text
              x="48"
              y="40"
              textAnchor="middle"
              fontSize="14"
              fontFamily="monospace"
              fontWeight="bold"
              fill={gaugeColor}
            >
              {pressure}
            </text>
            <text x="48" y="52" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
              流年壓力
            </text>
          </svg>
        </div>
      </div>

      {/* Mobile Compact Pressure Bar */}
      <div className="sm:hidden space-y-1">
        <div className="flex justify-between items-center text-[11.5px] leading-snug">
          <span className="text-[var(--text-muted)]">{ziwei.targetYearInfo.year}壓力</span>
          <span className={`font-mono font-bold ${pressure >= 65 ? "tone-cinnabar" : "tone-jade"}`}>
            {pressure}/100
          </span>
        </div>
        <div className="h-1.5 rounded-full bar-track overflow-hidden">
          <div
            className="h-full rounded-full animate-bar-reveal"
            style={{ width: `${pressure}%`, backgroundColor: gaugeColor }}
          />
        </div>
      </div>

      {/* Patterns live in the chart heart; tap to open the drawer below */}
      {ziwei.patternBadges.length > 0 && (
        <button
          type="button"
          aria-expanded={patternsOpen}
          onClick={onTogglePatterns}
          className="w-full min-h-[40px] rounded-lg surface-elevated border border-[var(--accent-gold)]/40 px-2 py-1.5 text-center cursor-pointer touch-manipulation"
        >
          <span className="block font-serif-editorial text-[13px] sm:text-sm font-medium tone-gold leading-snug">
            {ziwei.patternBadges[0]}
          </span>
          <span className="block text-[11.5px] text-[var(--text-muted)] leading-snug">
            共 {ziwei.patternBadges.length} 個格局 · 點開 {patternsOpen ? "▴" : "▾"}
          </span>
        </button>
      )}

      {/* Mobile Quick Trigger to Open Palace Bottom Sheet (>=40px) */}
      <button
        type="button"
        onClick={onOpenSheet}
        className="md:hidden w-full min-h-[40px] py-1.5 px-2 rounded-md pill-cinnabar text-[11.5px] font-semibold text-center cursor-pointer touch-manipulation active:scale-95 leading-snug"
      >
        詳看【{shortPalaceLabel(activePalaceName)}】▸
      </button>

      <div className="hidden md:flex flex-wrap items-center justify-between gap-1 text-[11.5px] leading-snug px-2 py-1 rounded-lg surface-elevated text-[var(--text-muted)]">
        <span className="truncate">
          身宮 <strong className="tone-gold">{ziwei.shenPalaceName}</strong>
          {laiYin ? (
            <span className="ml-1.5 text-[var(--text-muted)]">
              ・來因 <strong className="tone-cinnabar">{laiYin.name}</strong>
            </span>
          ) : null}
        </span>
        <span className="flex items-center gap-1 shrink-0">
          {laiYin && (
            <button
              type="button"
              onClick={() => onSelectPalace(laiYin.index)}
              className="min-h-[40px] px-2 tone-gold font-bold hover:underline cursor-pointer touch-manipulation"
            >
              來因 ▸
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (shen) onSelectPalace(shen.index);
            }}
            className="min-h-[40px] px-2 tone-cinnabar font-bold hover:underline cursor-pointer touch-manipulation"
          >
            身宮 ▸
          </button>
        </span>
      </div>
    </div>
  );
}
