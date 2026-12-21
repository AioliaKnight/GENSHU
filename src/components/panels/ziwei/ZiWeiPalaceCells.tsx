"use client";

import React from "react";
import type { ZiWeiPalaceView } from "@/lib/types";
import {
  getZiWeiAdjectiveMeta,
} from "@/lib/data/ziweiAdjectiveStarsDB";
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

  return (
    <button
      type="button"
      onClick={() => onSelect(p.index)}
      className={`relative min-w-0 overflow-hidden text-left rounded-[4px] sm:rounded-[3px] p-1 sm:p-2 xl:p-2.5 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[106px] sm:min-h-[136px] xl:min-h-[146px] border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] active:scale-[0.98] ${
        isSelected
          ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] palace-active-glow z-10"
          : isEmphasizedByFilter
          ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] ring-1 ring-[var(--accent-brand)]/35"
          : isOpp
          ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/90 border-dashed"
          : isTrine
          ? "bg-[var(--accent-cyan-bg)] border-[var(--accent-cyan)]/75"
          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/65"
      } ${isDimmedByFilter ? "opacity-50" : "opacity-100"}`}
    >
      {/* Top Section: Flying-Star Overlay Tags + Major & Minor Stars */}
      <div className="space-y-0.5 sm:space-y-1 min-w-0">
        {flyingTags && flyingTags.length > 0 && (
          <div className="flex flex-wrap gap-0.5 mb-0.5">
            {flyingTags.map((ft) => (
              <span
                key={`${ft.mutagen}-${ft.star}`}
                title={`${ft.isSelf ? "本宮自化" : "宮干飛化"}${ft.mutagen}（${ft.star}）`}
                className={`inline-flex items-center px-1 py-[0.5px] rounded text-[11.5px] sm:text-[11.5px] font-bold leading-tight ${
                  SIHUA_BADGE[ft.mutagen] || "pill-cinnabar"
                }`}
              >
                {ft.isSelf ? `自${ft.mutagen}` : `飛${ft.mutagen}`}
              </span>
            ))}
          </div>
        )}
        {/* Major Stars */}
        <div className="flex flex-wrap gap-0.5 sm:gap-1 min-w-0">
          {p.majorStars.map((st) => {
            const isBright = st.brightness === "廟" || st.brightness === "旺";
            const isDim = st.brightness === "不" || st.brightness === "陷";
            const yMut = !st.borrowed && layerMode === "yearly" ? yearlyMutagenMap.get(st.name) : undefined;
            return (
              <span
                key={st.name}
                className={`inline-flex items-center max-w-full text-[11.5px] sm:text-[11.5px] leading-tight px-1 sm:px-1.5 py-[1px] sm:py-0.5 rounded ${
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
                    className={`text-[7.5px] sm:text-[11.5px] ml-[1px] sm:ml-0.5 shrink-0 ${
                      isBright ? "tone-gold font-bold" : "opacity-75"
                    }`}
                  >
                    {st.brightness}
                  </span>
                )}
                {st.mutagen && (
                  <span
                    className={`ml-[1.5px] sm:ml-0.5 px-[2.5px] sm:px-1 rounded text-[7.5px] sm:text-[11.5px] leading-tight font-bold shrink-0 ${
                      SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                    }`}
                  >
                    {st.mutagen}
                  </span>
                )}
                {yMut && (
                  <span
                    className={`ml-[1.5px] px-[2.5px] rounded text-[7.5px] sm:text-[11.5px] leading-tight font-bold shrink-0 ring-1 ring-white/60 ${
                      SIHUA_BADGE[yMut]
                    }`}
                    title={`流年化${yMut}`}
                  >
                    流{yMut}
                  </span>
                )}
                {st.borrowed && (
                  <span className="text-[7.5px] sm:text-[11.5px] ml-[1px] opacity-80 shrink-0">借</span>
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
                  className={`text-[11.5px] sm:text-[11.5px] ${starTone} ${
                    i >= 3 && !yMut && !isMal ? "hidden sm:inline" : "inline"
                  }`}
                >
                  {st.name}
                  {st.brightness && (
                    <span className="text-[7.5px] sm:text-[11.5px] opacity-80">{st.brightness}</span>
                  )}
                  {st.mutagen && (
                    <strong
                      className={`ml-[1px] px-[2px] rounded text-[11.5px] ${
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

        {/* Color-Coded Adjective Stars (雜曜) on 4x4 Grid — visible in standard & full modes */}
        {densityMode !== "compact" && p.adjectiveStars.length > 0 && (
          <div className="flex flex-wrap gap-x-1 gap-y-[1px] leading-tight pt-0.5 border-t border-[var(--border-subtle)]/45">
            {p.adjectiveStars.slice(0, adjLimit).map((adj, idx) => {
              const meta = getZiWeiAdjectiveMeta(adj);
              const hit = isAdjectiveHighlighted(adj, highlightFilter);
              const toneCls = hit
                ? `${getAdjectivePillClass(meta.tone)} px-1 rounded font-bold`
                : meta.category === "煞耗空曜"
                ? "text-[var(--text-muted)] opacity-85"
                : `${getAdjectiveToneTextClass(meta.tone)} font-medium`;
              return (
                <span
                  key={adj}
                  className={`text-[11.5px] sm:text-[11.5px] ${toneCls} ${
                    idx >= 2 && !hit && densityMode !== "full" ? "hidden sm:inline" : "inline"
                  }`}
                  title={`${meta.name}（${meta.category}・${meta.shortTag}）`}
                >
                  {adj}
                </span>
              );
            })}
            {p.adjectiveStars.length > adjLimit && (
              <span className="hidden sm:inline text-[11.5px] text-[var(--text-muted)] opacity-70">
                +{p.adjectiveStars.length - adjLimit}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Section: 12-Gods Strip (Full Mode), Age Range, Overlay Badge, Palace Name & Stem-Branch */}
      <div className="pt-1 sm:pt-1.5 mt-1 sm:mt-1.5 border-t border-[var(--border-subtle)]/80 space-y-0.5">
        {densityMode === "full" && (p.changsheng12 || p.boshi12 || p.suiqian12) && (
          <div className="hidden sm:flex items-center justify-between gap-1 text-[11.5px] text-[var(--text-muted)] leading-none pb-0.5">
            <span className="truncate">
              {p.changsheng12 ? <span className="tone-gold font-medium">{p.changsheng12}</span> : null}
              {p.changsheng12 && p.boshi12 ? " · " : ""}
              {p.boshi12 || ""}
            </span>
            {p.suiqian12 && <span className="opacity-75 shrink-0">{p.suiqian12}</span>}
          </div>
        )}
        <div className="flex items-center justify-between gap-0.5 text-[11.5px] sm:text-[11.5px] font-mono text-[var(--text-muted)] leading-none">
          <span className="tabular-nums">
            {p.decadalRange[0]}–{p.decadalRange[1]}
            <span className="hidden sm:inline">歲</span>
          </span>
          <div className="flex items-center gap-0.5">
            {overlay ? (
              <span className={`px-1 py-[0.5px] rounded font-sans font-bold text-[11.5px] sm:text-[11.5px] ${overlay.tone}`}>
                {overlay.label}
              </span>
            ) : (
              <>
                {isYearly && (
                  <span className="px-1 rounded bg-[var(--accent-jade)]/20 tone-jade font-sans font-bold text-[11.5px] sm:text-[11.5px]">
                    流
                  </span>
                )}
                {isDecadal && (
                  <span className="px-1 rounded bg-[var(--accent-gold)]/20 tone-gold font-sans font-bold text-[11.5px] sm:text-[11.5px]">
                    限
                  </span>
                )}
              </>
            )}
            {isOpp && (
              <span className="px-1 rounded pill-gold font-sans font-bold text-[11.5px] sm:text-[11.5px]">
                對
              </span>
            )}
            {isTrine && (
              <span className="px-1 rounded pill-indigo font-sans font-bold text-[11.5px] sm:text-[11.5px]">
                合
              </span>
            )}
          </div>
        </div>

        <div className="flex items-end justify-between gap-0.5 leading-none">
          <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
            <span className="text-[11.5px] sm:text-[11.5px] font-bold truncate">
              <span className="sm:hidden">{shortPalaceLabel(p.name)}</span>
              <span className="hidden sm:inline">{normalizePalaceKey(p.name)}</span>
            </span>
            {p.isBodyPalace && (
              <span className="text-[11.5px] sm:text-[11.5px] px-1 py-[1px] rounded seal-stamp seal-stamp-glyph font-bold shrink-0">
                身
              </span>
            )}
            {p.isOriginalPalace && (
              <span
                className="text-[11.5px] sm:text-[11.5px] px-1 py-[0.5px] rounded pill-gold font-bold shrink-0"
                title="來因宮（生年天干同干之宮，北派四化源頭）"
              >
                來因
              </span>
            )}
            {p.isEmptyPalace && (
              <span className="hidden sm:inline text-[11.5px] px-1 rounded pill-indigo shrink-0">
                空
              </span>
            )}
          </div>
          <span
            role="button"
            tabIndex={0}
            title={`點擊 ${p.heavenlyStem}干 立即點亮此宮飛星四化（祿・權・科・忌）`}
            onClick={(e) => {
              e.stopPropagation();
              if (onFlyFromStem) onFlyFromStem(p.index);
              else onSelect(p.index);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                if (onFlyFromStem) onFlyFromStem(p.index);
                else onSelect(p.index);
              }
            }}
            className={`text-[11.5px] font-mono font-bold tone-gold shrink-0 px-1 py-[1px] rounded transition-colors hover:bg-[var(--accent-gold-bg)] border border-transparent hover:border-[var(--accent-gold)]/45 cursor-pointer ${
              isSelected ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/45" : ""
            }`}
          >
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
      className={`text-left rounded-[3px] p-3 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[136px] border focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] active:scale-[0.98] ${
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
        <div className="flex items-center justify-between gap-1">
          <span className="font-serif-editorial text-sm font-bold flex items-center gap-1 flex-wrap">
            {normalizePalaceKey(p.name)}
            {p.isBodyPalace && (
              <span className="text-[11.5px] px-1 py-[1px] rounded seal-stamp seal-stamp-glyph font-bold shrink-0">身</span>
            )}
            {p.isOriginalPalace && (
              <span className="text-[11.5px] px-1 rounded pill-gold font-bold">來因</span>
            )}
            {overlay && (
              <span className={`text-[11.5px] px-1.5 py-0.5 rounded font-sans font-bold ${overlay.tone}`}>
                {overlay.label}
              </span>
            )}
          </span>
          <span className="text-[11.5px] font-mono font-bold tone-gold shrink-0">
            {p.heavenlyStem}
            {p.earthlyBranch}
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {p.majorStars.map((st) => (
            <span
              key={st.name}
              className={`inline-flex items-center text-[11.5px] font-bold px-1.5 py-0.5 rounded ${
                st.borrowed
                  ? "border border-dashed border-[var(--accent-cyan)] tone-indigo"
                  : "pill-cinnabar"
              }`}
            >
              {st.name}
              {st.brightness && <span className="text-[11.5px] opacity-80 ml-0.5">{st.brightness}</span>}
              {st.mutagen && (
                <span
                  className={`ml-0.5 px-1 rounded text-[11.5px] font-bold ${
                    SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                  }`}
                >
                  {st.mutagen}
                </span>
              )}
              {st.borrowed && <span className="text-[11.5px] ml-0.5 opacity-80">借</span>}
            </span>
          ))}
        </div>

        {p.minorStars.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {p.minorStars.slice(0, 5).map((st) => {
              const isBen = BENEFIC_MINOR_SET.has(st.name);
              const isMal = MALEFIC_MINOR_SET.has(st.name);
              return (
                <span
                  key={st.name}
                  className={`text-[11.5px] ${
                    isMal ? "tone-cinnabar font-semibold" : isBen ? "tone-jade font-semibold" : "text-[var(--text-muted)]"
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
          <div className="flex flex-wrap gap-1 pt-1 border-t border-[var(--border-subtle)]/50">
            {p.adjectiveStars.slice(0, densityMode === "full" ? p.adjectiveStars.length : 5).map((adj) => {
              const meta = getZiWeiAdjectiveMeta(adj);
              const hit = isAdjectiveHighlighted(adj, highlightFilter);
              return (
                <span
                  key={adj}
                  className={`text-[11.5px] ${
                    hit
                      ? `${getAdjectivePillClass(meta.tone)} px-1 rounded font-bold`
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
        <span className="font-mono text-[var(--text-muted)] truncate tabular-nums">
          {p.decadalRange[0]}–{p.decadalRange[1]}歲
          {p.changsheng12 ? ` · ${p.changsheng12}` : ""}
          {densityMode === "full" && p.boshi12 ? `/${p.boshi12}` : ""}
        </span>
        <span className="font-bold shrink-0">
          {isSelected ? (
            <span className="tone-cinnabar">● 本宮</span>
          ) : isOpp ? (
            <span className="tone-gold">↔ 對宮</span>
          ) : isTrine ? (
            <span className="tone-indigo">△ 三合</span>
          ) : (
            <span className="text-[var(--text-muted)]">詳解 ▸</span>
          )}
        </span>
      </div>
    </button>
  );
}
