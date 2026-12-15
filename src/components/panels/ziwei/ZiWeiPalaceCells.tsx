"use client";

import React from "react";
import type { ZiWeiPalaceView } from "@/lib/types";
import {
  BENEFIC_MINOR_SET,
  MALEFIC_MINOR_SET,
  SIHUA_BADGE,
  getOverlayRole,
  normalizePalaceKey,
  shortPalaceLabel,
  type LayerMode,
} from "./ziweiHelpers";

export interface ZiWeiGridCellProps {
  palace: ZiWeiPalaceView;
  activeIdx: number;
  oppIdx: number;
  trine1Idx: number;
  trine2Idx: number;
  decadalMingIdx: number;
  yearlyMingIdx: number;
  layerMode: LayerMode;
  yearlyMutagenMap: Map<string, "祿" | "權" | "科" | "忌">;
  showAdjectivesOnGrid: boolean;
  onSelect: (index: number) => void;
}

export function ZiWeiGridCell({
  palace: p,
  activeIdx,
  oppIdx,
  trine1Idx,
  trine2Idx,
  decadalMingIdx,
  yearlyMingIdx,
  layerMode,
  yearlyMutagenMap,
  showAdjectivesOnGrid,
  onSelect,
}: ZiWeiGridCellProps) {
  const isSelected = p.index === activeIdx;
  const isOpp = p.index === oppIdx;
  const isTrine = p.index === trine1Idx || p.index === trine2Idx;
  const isYearly = p.index === yearlyMingIdx;
  const isDecadal = p.index === decadalMingIdx;
  const overlay = getOverlayRole(layerMode, p.index, decadalMingIdx, yearlyMingIdx);

  return (
    <button
      type="button"
      onClick={() => onSelect(p.index)}
      className={`relative min-w-0 overflow-hidden text-left rounded-lg sm:rounded-xl p-1 sm:p-2 xl:p-2.5 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[100px] sm:min-h-[124px] xl:min-h-[132px] border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] active:scale-[0.98] ${
        isSelected
          ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] palace-active-glow z-10"
          : isOpp
          ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/90 border-dashed"
          : isTrine
          ? "bg-[var(--accent-cyan-bg)] border-[var(--accent-cyan)]/75"
          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/65"
      }`}
    >
      {/* Top Section: Major & Minor Stars */}
      <div className="space-y-0.5 sm:space-y-1 min-w-0">
        {/* Major Stars */}
        <div className="flex flex-wrap gap-0.5 sm:gap-1 min-w-0">
          {p.majorStars.map((st) => {
            const isBright = st.brightness === "廟" || st.brightness === "旺";
            const isDim = st.brightness === "不" || st.brightness === "陷";
            const yMut = !st.borrowed && layerMode === "yearly" ? yearlyMutagenMap.get(st.name) : undefined;
            return (
              <span
                key={st.name}
                className={`inline-flex items-center max-w-full text-[10.5px] sm:text-[11px] leading-tight px-1 sm:px-1.5 py-[1px] sm:py-0.5 rounded ${
                  st.borrowed
                    ? "border border-dashed border-[var(--accent-cyan)] tone-indigo bg-transparent font-bold"
                    : isBright
                    ? "pill-cinnabar font-bold"
                    : isDim
                    ? "pill-cinnabar font-semibold opacity-80"
                    : "pill-cinnabar font-bold"
                }`}
              >
                <span className="truncate">{st.name}</span>
                {st.brightness && (
                  <span
                    className={`text-[7.5px] sm:text-[10.5px] ml-[1px] sm:ml-0.5 shrink-0 ${
                      isBright ? "tone-gold font-bold" : "opacity-75"
                    }`}
                  >
                    {st.brightness}
                  </span>
                )}
                {st.mutagen && (
                  <span
                    className={`ml-[1.5px] sm:ml-0.5 px-[2.5px] sm:px-1 rounded text-[7.5px] sm:text-[10.5px] leading-tight font-bold shrink-0 ${
                      SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                    }`}
                  >
                    {st.mutagen}
                  </span>
                )}
                {yMut && (
                  <span
                    className={`ml-[1.5px] px-[2.5px] rounded text-[7.5px] sm:text-[10px] leading-tight font-bold shrink-0 ring-1 ring-white/60 ${
                      SIHUA_BADGE[yMut]
                    }`}
                    title={`流年化${yMut}`}
                  >
                    流{yMut}
                  </span>
                )}
                {st.borrowed && (
                  <span className="text-[7.5px] sm:text-[10px] ml-[1px] opacity-80 shrink-0">借</span>
                )}
              </span>
            );
          })}
        </div>

        {/* Minor Stars: Color-Coded Benefics (Jade) vs Malefics (Cinnabar) + Brightness */}
        {p.minorStars.length > 0 && (
          <div className="flex flex-wrap gap-x-1 gap-y-0.5 leading-tight">
            {p.minorStars.map((st, i) => {
              const yMut = layerMode === "yearly" ? yearlyMutagenMap.get(st.name) : undefined;
              const isBen = BENEFIC_MINOR_SET.has(st.name);
              const isMal = MALEFIC_MINOR_SET.has(st.name);
              const starTone = isMal
                ? "tone-cinnabar font-semibold"
                : isBen
                ? "tone-jade font-semibold"
                : "text-[var(--text-muted)]";
              return (
                <span
                  key={st.name}
                  className={`text-[10px] sm:text-[10.5px] ${starTone} ${
                    i >= 3 && !yMut && !isMal ? "hidden sm:inline" : "inline"
                  }`}
                >
                  {st.name}
                  {st.brightness && (
                    <span className="text-[7.5px] sm:text-[10px] opacity-80">{st.brightness}</span>
                  )}
                  {st.mutagen && (
                    <strong
                      className={`ml-[1px] px-[2px] rounded text-[10px] ${
                        SIHUA_BADGE[st.mutagen] || "tone-gold"
                      }`}
                    >
                      {st.mutagen}
                    </strong>
                  )}
                  {yMut && (
                    <strong
                      className={`ml-[1px] px-[2px] rounded text-[7.5px] ${SIHUA_BADGE[yMut]}`}
                    >
                      流{yMut}
                    </strong>
                  )}
                </span>
              );
            })}
          </div>
        )}

        {/* Optional Adjective Stars Overlay on 4x4 Grid */}
        {showAdjectivesOnGrid && p.adjectiveStars.length > 0 && (
          <div className="hidden sm:flex flex-wrap gap-x-1 gap-y-0 leading-tight pt-0.5 border-t border-[var(--border-subtle)]/45">
            {p.adjectiveStars.slice(0, 4).map((adj) => (
              <span key={adj} className="text-[10px] text-[var(--text-muted)] opacity-85">
                {adj}
              </span>
            ))}
            {p.adjectiveStars.length > 4 && (
              <span className="text-[10px] text-[var(--text-muted)] opacity-65">
                +{p.adjectiveStars.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Section: Age Range, Overlay Badge, Palace Name & Stem-Branch */}
      <div className="pt-1 sm:pt-1.5 mt-1 sm:mt-1.5 border-t border-[var(--border-subtle)]/80 space-y-0.5">
        <div className="flex items-center justify-between gap-0.5 text-[10px] sm:text-[10.5px] font-mono text-[var(--text-muted)] leading-none">
          <span>
            {p.decadalRange[0]}–{p.decadalRange[1]}
            <span className="hidden sm:inline">歲</span>
          </span>
          <div className="flex items-center gap-0.5">
            {overlay ? (
              <span className={`px-1 py-[0.5px] rounded font-sans font-bold text-[10px] sm:text-[10.5px] ${overlay.tone}`}>
                {overlay.label}
              </span>
            ) : (
              <>
                {isYearly && (
                  <span className="px-1 rounded bg-[var(--accent-jade)]/20 tone-jade font-sans font-bold text-[10px] sm:text-[10px]">
                    流
                  </span>
                )}
                {isDecadal && (
                  <span className="px-1 rounded bg-[var(--accent-gold)]/20 tone-gold font-sans font-bold text-[10px] sm:text-[10px]">
                    限
                  </span>
                )}
              </>
            )}
            {isOpp && (
              <span className="px-1 rounded pill-gold font-sans font-bold text-[10px] sm:text-[10px]">
                對
              </span>
            )}
            {isTrine && (
              <span className="px-1 rounded pill-indigo font-sans font-bold text-[10px] sm:text-[10px]">
                合
              </span>
            )}
          </div>
        </div>

        <div className="flex items-end justify-between gap-0.5 leading-none">
          <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
            <span className="text-[10.5px] sm:text-[11.5px] font-bold truncate">
              <span className="sm:hidden">{shortPalaceLabel(p.name)}</span>
              <span className="hidden sm:inline">{normalizePalaceKey(p.name)}</span>
            </span>
            {p.isBodyPalace && (
              <span className="text-[10px] sm:text-[10px] px-1 py-[0.5px] rounded seal-stamp font-bold shrink-0">
                身
              </span>
            )}
            {p.isEmptyPalace && (
              <span className="hidden sm:inline text-[10px] px-1 rounded pill-indigo shrink-0">
                空
              </span>
            )}
          </div>
          <span className="text-[10.5px] sm:text-[10.5px] font-mono font-bold tone-gold shrink-0">
            {p.heavenlyStem}
            {p.earthlyBranch}
          </span>
        </div>
      </div>
    </button>
  );
}

export interface ZiWeiMobilePalaceCardProps {
  palace: ZiWeiPalaceView;
  activeIdx: number;
  oppIdx: number;
  trine1Idx: number;
  trine2Idx: number;
  decadalMingIdx: number;
  yearlyMingIdx: number;
  layerMode: LayerMode;
  onOpenSheet: (index: number) => void;
}

export function ZiWeiMobilePalaceCard({
  palace: p,
  activeIdx,
  oppIdx,
  trine1Idx,
  trine2Idx,
  decadalMingIdx,
  yearlyMingIdx,
  layerMode,
  onOpenSheet,
}: ZiWeiMobilePalaceCardProps) {
  const isSelected = p.index === activeIdx;
  const isOpp = p.index === oppIdx;
  const isTrine = p.index === trine1Idx || p.index === trine2Idx;
  const overlay = getOverlayRole(layerMode, p.index, decadalMingIdx, yearlyMingIdx);

  return (
    <button
      type="button"
      onClick={() => onOpenSheet(p.index)}
      className={`text-left rounded-xl p-3 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[124px] border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] active:scale-[0.98] ${
        isSelected
          ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] palace-active-glow"
          : isOpp
          ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/80 border-dashed"
          : isTrine
          ? "bg-[var(--accent-cyan-bg)] border-[var(--accent-cyan)]/65"
          : "surface-elevated border-[var(--border-subtle)]"
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-1">
          <span className="font-serif-editorial text-sm font-bold flex items-center gap-1">
            {normalizePalaceKey(p.name)}
            {p.isBodyPalace && (
              <span className="text-[10.5px] px-1 rounded seal-stamp font-bold">身</span>
            )}
            {overlay && (
              <span className={`text-[10.5px] px-1.5 py-0.2 rounded font-sans font-bold ${overlay.tone}`}>
                {overlay.label}
              </span>
            )}
          </span>
          <span className="text-[11px] font-mono font-bold tone-gold">
            {p.heavenlyStem}
            {p.earthlyBranch}
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {p.majorStars.map((st) => (
            <span
              key={st.name}
              className={`inline-flex items-center text-[11px] font-bold px-1.5 py-0.5 rounded ${
                st.borrowed
                  ? "border border-dashed border-[var(--accent-cyan)] tone-indigo"
                  : "pill-cinnabar"
              }`}
            >
              {st.name}
              {st.brightness && <span className="text-[10.5px] opacity-80 ml-0.5">{st.brightness}</span>}
              {st.mutagen && (
                <span
                  className={`ml-0.5 px-1 rounded text-[10.5px] font-bold ${
                    SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                  }`}
                >
                  {st.mutagen}
                </span>
              )}
              {st.borrowed && <span className="text-[10.5px] ml-0.5 opacity-80">借</span>}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1">
          {p.minorStars.slice(0, 4).map((st) => (
            <span key={st.name} className="text-[10px] text-[var(--text-muted)]">
              {st.name}
              {st.mutagen ? <strong className="tone-gold">[{st.mutagen}]</strong> : null}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-2 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[10px]">
        <span className="font-mono text-[var(--text-muted)]">
          {p.decadalRange[0]}–{p.decadalRange[1]}歲大限
        </span>
        <span className="font-bold">
          {isSelected ? (
            <span className="tone-cinnabar">● 本宮</span>
          ) : isOpp ? (
            <span className="tone-gold">↔ 對宮</span>
          ) : isTrine ? (
            <span className="tone-indigo">△ 三合</span>
          ) : (
            <span className="text-[var(--text-muted)]">點看詳解 ▸</span>
          )}
        </span>
      </div>
    </button>
  );
}
