"use client";

import React from "react";
import type { ZiWeiPalaceView } from "@/lib/types";
import { getZiWeiAdjectiveMeta } from "@/lib/data/ziweiAdjectiveStarsDB";
import {
  BENEFIC_MINOR_SET,
  MALEFIC_MINOR_SET,
  SIHUA_BADGE,
  getAdjectivePillClass,
  getAdjectiveToneTextClass,
  getOverlayRole,
  isAdjectiveHighlighted,
  matchesStarHighlight,
  normalizePalaceKey,
  shortPalaceLabel,
  type GridDensityMode,
  type LayerMode,
  type StarHighlightFilter,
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
  densityMode: GridDensityMode;
  highlightFilter: StarHighlightFilter;
  yearlyMutagenMap: Map<string, "祿" | "權" | "科" | "忌">;
  flyingTags?: { mutagen: "祿" | "權" | "科" | "忌"; star: string; isSelf: boolean }[];
  onSelect: (index: number) => void;
  onFlyFromStem?: (index: number) => void;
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
  densityMode,
  highlightFilter,
  yearlyMutagenMap,
  flyingTags,
  onSelect,
  onFlyFromStem,
}: ZiWeiGridCellProps) {
  const isSelected = p.index === activeIdx;
  const isOpp = p.index === oppIdx;
  const isTrine = p.index === trine1Idx || p.index === trine2Idx;
  const isYearly = p.index === yearlyMingIdx;
  const isDecadal = p.index === decadalMingIdx;
  const overlay = getOverlayRole(layerMode, p.index, decadalMingIdx, yearlyMingIdx);
  const filterMatched = matchesStarHighlight(p, highlightFilter);
  const isDimmedByFilter = highlightFilter !== "all" && !filterMatched && !isSelected;
  const isEmphasizedByFilter = highlightFilter !== "all" && filterMatched && !isSelected;

  const adjLimit = densityMode === "full" ? p.adjectiveStars.length : 5;
  const hasSpecialFlags = p.isBodyPalace || p.isOriginalPalace || p.isEmptyPalace;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`${normalizePalaceKey(p.name)} ${p.heavenlyStem}${p.earthlyBranch}`}
      onClick={() => onSelect(p.index)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(p.index);
        }
      }}
      className={`relative z-20 min-w-0 text-left rounded-[3px] p-2 sm:p-2.5 transition-colors duration-200 cursor-pointer flex flex-col justify-between min-h-[132px] sm:min-h-[152px] xl:min-h-[164px] border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
        isSelected
          ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] palace-active-glow z-[22]"
          : isEmphasizedByFilter
          ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] ring-1 ring-[var(--accent-brand)]/35"
          : isOpp
          ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/90 border-dashed"
          : isTrine
          ? "bg-[var(--accent-cyan-bg)] border-[var(--accent-cyan)]/75"
          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/65"
      } ${isDimmedByFilter ? "opacity-50" : "opacity-100"}`}
    >
      {/* Top Section: Flying-Star Overlay Tags + Major, Minor & Adjective Stars */}
      <div className="space-y-1 min-w-0">
        {flyingTags && flyingTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-0.5">
            {flyingTags.map((ft) => (
              <span
                key={`${ft.mutagen}-${ft.star}`}
                title={`${ft.isSelf ? "本宮自化" : "宮干飛化"}${ft.mutagen}（${ft.star}）`}
                className={`inline-flex items-center px-1.5 py-[1px] rounded-[2px] text-[11.5px] font-medium leading-tight whitespace-nowrap ${
                  SIHUA_BADGE[ft.mutagen] || "pill-cinnabar"
                }`}
              >
                {ft.isSelf ? `自${ft.mutagen}` : `飛${ft.mutagen}`}
              </span>
            ))}
          </div>
        )}

        {/* Major Stars: Full Name Never Truncated, Clean Legible Brightness & Mutagen Pills */}
        <div className="flex flex-wrap gap-1 min-w-0">
          {p.majorStars.map((st) => {
            const isBright = st.brightness === "廟" || st.brightness === "旺";
            const isDim = st.brightness === "不" || st.brightness === "陷";
            const yMut = !st.borrowed && layerMode === "yearly" ? yearlyMutagenMap.get(st.name) : undefined;
            return (
              <span
                key={st.name}
                className={`inline-flex items-center gap-0.5 text-xs leading-snug px-1.5 py-[1px] rounded-[2px] whitespace-nowrap ${
                  st.borrowed
                    ? "border border-dashed border-[var(--accent-cyan)] tone-indigo bg-transparent font-medium"
                    : isDim
                    ? "pill-cinnabar opacity-85"
                    : "pill-cinnabar"
                }`}
              >
                <strong>{st.name}</strong>
                {st.brightness && (
                  <span
                    className={`text-[11.5px] leading-none ${
                      isBright ? "tone-gold" : "opacity-80"
                    }`}
                  >
                    {st.brightness}
                  </span>
                )}
                {st.mutagen && (
                  <span
                    className={`px-1 rounded-[2px] text-[11.5px] leading-tight ${
                      SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                    }`}
                  >
                    {st.mutagen}
                  </span>
                )}
                {yMut && (
                  <span
                    className={`px-1 rounded-[2px] text-[11.5px] leading-tight ring-1 ring-white/55 ${SIHUA_BADGE[yMut]}`}
                    title={`流年化${yMut}`}
                  >
                    流{yMut}
                  </span>
                )}
                {st.borrowed && (
                  <span className="text-[11.5px] opacity-85">借</span>
                )}
              </span>
            );
          })}
        </div>

        {/* Minor Stars: Color-Coded Benefics (Jade) vs Malefics (Cinnabar) + Brightness */}
        {p.minorStars.length > 0 && (
          <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 leading-snug">
            {p.minorStars.map((st) => {
              const yMut = layerMode === "yearly" ? yearlyMutagenMap.get(st.name) : undefined;
              const isBen = BENEFIC_MINOR_SET.has(st.name);
              const isMal = MALEFIC_MINOR_SET.has(st.name);
              const starTone = isMal
                ? "tone-cinnabar font-medium"
                : isBen
                ? "tone-jade font-medium"
                : "text-[var(--text-muted)]";
              return (
                <span
                  key={st.name}
                  className={`inline-flex items-center gap-[1px] text-[11.5px] whitespace-nowrap ${starTone}`}
                >
                  <span>{st.name}</span>
                  {st.brightness && (
                    <span className="text-[11.5px] opacity-75">{st.brightness}</span>
                  )}
                  {st.mutagen && (
                    <strong
                      className={`ml-[1px] px-1 rounded-[2px] text-[11.5px] leading-tight ${
                        SIHUA_BADGE[st.mutagen] || "tone-gold"
                      }`}
                    >
                      {st.mutagen}
                    </strong>
                  )}
                  {yMut && (
                    <strong
                      className={`ml-[1px] px-1 rounded-[2px] text-[11.5px] leading-tight ${SIHUA_BADGE[yMut]}`}
                    >
                      流{yMut}
                    </strong>
                  )}
                </span>
              );
            })}
          </div>
        )}

        {/* Color-Coded Adjective Stars (雜曜) — visible in standard & full modes */}
        {densityMode !== "compact" && p.adjectiveStars.length > 0 && (
          <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 leading-snug pt-1 border-t border-[var(--border-subtle)]/45">
            {p.adjectiveStars.slice(0, adjLimit).map((adj) => {
              const meta = getZiWeiAdjectiveMeta(adj);
              const hit = isAdjectiveHighlighted(adj, highlightFilter);
              const toneCls = hit
                ? `${getAdjectivePillClass(meta.tone)} px-1 rounded-[2px] font-medium`
                : meta.category === "煞耗空曜"
                ? "text-[var(--text-muted)] opacity-90"
                : `${getAdjectiveToneTextClass(meta.tone)} font-medium`;
              return (
                <span
                  key={adj}
                  className={`text-[11.5px] whitespace-nowrap ${toneCls}`}
                  title={`${meta.name}（${meta.category}・${meta.shortTag}）`}
                >
                  {adj}
                </span>
              );
            })}
            {p.adjectiveStars.length > adjLimit && (
              <span className="text-[11.5px] text-[var(--text-muted)] opacity-75 whitespace-nowrap">
                +{p.adjectiveStars.length - adjLimit}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Section: Non-Overlapping Stacked Rows (12-Gods -> Age/Role -> Palace Name & Stem-Branch -> Special Stamps) */}
      <div className="pt-1.5 mt-1.5 border-t border-[var(--border-subtle)]/80 space-y-1">
        {densityMode === "full" && (p.changsheng12 || p.boshi12 || p.suiqian12) && (
          <div className="flex flex-wrap items-center justify-between gap-x-1.5 gap-y-0.5 text-[11.5px] text-[var(--text-muted)] leading-tight">
            <span>
              {p.changsheng12 ? <span className="tone-gold font-medium">{p.changsheng12}</span> : null}
              {p.changsheng12 && p.boshi12 ? " · " : ""}
              {p.boshi12 || ""}
            </span>
            {p.suiqian12 && <span className="opacity-80">{p.suiqian12}</span>}
          </div>
        )}

        {/* Row A: Decadal Age Range + Overlay / SanFang Tags */}
        <div className="flex flex-wrap items-center justify-between gap-1 text-[11.5px] font-mono text-[var(--text-muted)] leading-tight">
          <span className="tabular-nums whitespace-nowrap">
            {p.decadalRange[0]}–{p.decadalRange[1]}歲
          </span>
          <div className="flex flex-wrap items-center gap-0.5">
            {overlay ? (
              <span className={`px-1 py-[0.5px] rounded-[2px] font-sans font-medium text-[11.5px] ${overlay.tone}`}>
                {overlay.label}
              </span>
            ) : (
              <>
                {isYearly && (
                  <span className="px-1 rounded-[2px] bg-[var(--accent-jade)]/20 tone-jade font-sans font-medium text-[11.5px]">
                    流
                  </span>
                )}
                {isDecadal && (
                  <span className="px-1 rounded-[2px] bg-[var(--accent-gold)]/20 tone-gold font-sans font-medium text-[11.5px]">
                    限
                  </span>
                )}
              </>
            )}
            {isOpp && (
              <span className="px-1 rounded-[2px] pill-gold font-sans font-medium text-[11.5px]">
                對
              </span>
            )}
            {isTrine && (
              <span className="px-1 rounded-[2px] pill-indigo font-sans font-medium text-[11.5px]">
                合
              </span>
            )}
          </div>
        </div>

        {/* Row B: Unclipped Palace Name + Clickable Stem-Branch Flying Trigger */}
        <div className="flex items-center justify-between gap-1 leading-tight">
          <strong className="font-serif-editorial text-xs text-[var(--text-main)] whitespace-nowrap">
            {normalizePalaceKey(p.name)}
          </strong>
          <button
            type="button"
            title={`點擊 ${p.heavenlyStem}干 立即點亮此宮飛星四化（祿・權・科・忌）`}
            onClick={(e) => {
              e.stopPropagation();
              if (onFlyFromStem) onFlyFromStem(p.index);
              else onSelect(p.index);
            }}
            className={`text-[11.5px] font-mono tone-gold shrink-0 px-1.5 py-[1px] rounded-[2px] transition-colors hover:bg-[var(--accent-gold-bg)] border border-transparent hover:border-[var(--accent-gold)]/45 cursor-pointer ${
              isSelected ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/45" : ""
            }`}
          >
            {p.heavenlyStem}
            {p.earthlyBranch}
          </button>
        </div>

        {/* Row C: Special Palace Stamps (身宮 / 來因宮 / 空宮) in own clean row so Palace Name never clips */}
        {hasSpecialFlags && (
          <div className="flex flex-wrap items-center gap-1 leading-none pt-0.5">
            {p.isBodyPalace && (
              <span className="text-[11.5px] px-1.5 py-[1px] rounded-[2px] seal-stamp seal-stamp-glyph shrink-0">
                身宮
              </span>
            )}
            {p.isOriginalPalace && (
              <span
                className="text-[11.5px] px-1.5 py-[1px] rounded-[2px] pill-gold shrink-0"
                title="來因宮（生年天干同干之宮，北派四化源頭）"
              >
                來因
              </span>
            )}
            {p.isEmptyPalace && (
              <span className="text-[11.5px] px-1.5 py-[1px] rounded-[2px] pill-indigo shrink-0">
                空宮
              </span>
            )}
          </div>
        )}
      </div>
    </div>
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
  densityMode: GridDensityMode;
  highlightFilter: StarHighlightFilter;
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
  densityMode,
  highlightFilter,
  onOpenSheet,
}: ZiWeiMobilePalaceCardProps) {
  const isSelected = p.index === activeIdx;
  const isOpp = p.index === oppIdx;
  const isTrine = p.index === trine1Idx || p.index === trine2Idx;
  const overlay = getOverlayRole(layerMode, p.index, decadalMingIdx, yearlyMingIdx);
  const filterMatched = matchesStarHighlight(p, highlightFilter);
  const isDimmedByFilter = highlightFilter !== "all" && !filterMatched && !isSelected;

  return (
    <button
      type="button"
      onClick={() => onOpenSheet(p.index)}
      className={`text-left rounded-[3px] p-3 transition-colors duration-200 cursor-pointer flex flex-col justify-between min-h-[144px] border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] ${
        isSelected
          ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] palace-active-glow"
          : isOpp
          ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/80 border-dashed"
          : isTrine
          ? "bg-[var(--accent-cyan-bg)] border-[var(--accent-cyan)]/65"
          : "surface-elevated border-[var(--border-subtle)]"
      } ${isDimmedByFilter ? "opacity-50" : "opacity-100"}`}
    >
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-1.5">
          <div className="flex items-center gap-1 flex-wrap min-w-0">
            <strong className="font-serif-editorial text-sm text-[var(--text-main)] whitespace-nowrap">
              {normalizePalaceKey(p.name)}
            </strong>
            {p.isBodyPalace && (
              <span className="text-[11.5px] px-1 py-[1px] rounded-[2px] seal-stamp seal-stamp-glyph shrink-0">
                身
              </span>
            )}
            {p.isOriginalPalace && (
              <span className="text-[11.5px] px-1 rounded-[2px] pill-gold">來因</span>
            )}
            {overlay && (
              <span className={`text-[11.5px] px-1.5 py-0.5 rounded-[2px] font-sans font-medium ${overlay.tone}`}>
                {overlay.label}
              </span>
            )}
          </div>
          <span className="text-xs font-mono tone-gold shrink-0">
            {p.heavenlyStem}
            {p.earthlyBranch}
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {p.majorStars.map((st) => (
            <span
              key={st.name}
              className={`inline-flex items-center gap-0.5 text-xs px-1.5 py-0.5 rounded-[2px] whitespace-nowrap ${
                st.borrowed
                  ? "border border-dashed border-[var(--accent-cyan)] tone-indigo"
                  : "pill-cinnabar"
              }`}
            >
              <strong>{st.name}</strong>
              {st.brightness && <span className="text-[11.5px] opacity-85">{st.brightness}</span>}
              {st.mutagen && (
                <span
                  className={`px-1 rounded-[2px] text-[11.5px] ${
                    SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                  }`}
                >
                  {st.mutagen}
                </span>
              )}
              {st.borrowed && <span className="text-[11.5px] opacity-85">借</span>}
            </span>
          ))}
        </div>

        {p.minorStars.length > 0 && (
          <div className="flex flex-wrap gap-x-1.5 gap-y-0.5">
            {p.minorStars.slice(0, 6).map((st) => {
              const isBen = BENEFIC_MINOR_SET.has(st.name);
              const isMal = MALEFIC_MINOR_SET.has(st.name);
              return (
                <span
                  key={st.name}
                  className={`text-[11.5px] whitespace-nowrap ${
                    isMal ? "tone-cinnabar font-medium" : isBen ? "tone-jade font-medium" : "text-[var(--text-muted)]"
                  }`}
                >
                  {st.name}
                  {st.mutagen ? <strong className="tone-gold">[{st.mutagen}]</strong> : null}
                </span>
              );
            })}
          </div>
        )}

        {densityMode !== "compact" && p.adjectiveStars.length > 0 && (
          <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 pt-1 border-t border-[var(--border-subtle)]/50">
            {p.adjectiveStars.slice(0, densityMode === "full" ? p.adjectiveStars.length : 5).map((adj) => {
              const meta = getZiWeiAdjectiveMeta(adj);
              const hit = isAdjectiveHighlighted(adj, highlightFilter);
              return (
                <span
                  key={adj}
                  className={`text-[11.5px] whitespace-nowrap ${
                    hit
                      ? `${getAdjectivePillClass(meta.tone)} px-1 rounded-[2px] font-medium`
                      : meta.category === "煞耗空曜"
                      ? "text-[var(--text-muted)]"
                      : `${getAdjectiveToneTextClass(meta.tone)} font-medium`
                  }`}
                >
                  {adj}
                </span>
              );
            })}
          </div>
        )}
      </div>

      <div className="pt-2 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11.5px] gap-1">
        <span className="font-mono text-[var(--text-muted)] tabular-nums">
          {p.decadalRange[0]}–{p.decadalRange[1]}歲
          {p.changsheng12 ? ` · ${p.changsheng12}` : ""}
          {densityMode === "full" && p.boshi12 ? `/${p.boshi12}` : ""}
        </span>
        <strong className="shrink-0">
          {isSelected ? (
            <span className="tone-cinnabar">● 本宮</span>
          ) : isOpp ? (
            <span className="tone-gold">↔ 對宮</span>
          ) : isTrine ? (
            <span className="tone-indigo">△ 三合</span>
          ) : (
            <span className="text-[var(--text-muted)]">詳解 ▸</span>
          )}
        </strong>
      </div>
    </button>
  );
}
