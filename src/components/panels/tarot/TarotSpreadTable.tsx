"use client";

import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
  RefreshCw,
  Scale,
} from "lucide-react";
import { getTarotArtworkPath, TAROT_CARD_BACK_IMG } from "@/lib/data/tarot78DB";
import type {
  TarotChoiceComparison,
  TarotClarifierCard,
  TarotSpreadResult,
} from "@/lib/types";

export interface TarotSpreadTableProps {
  result: TarotSpreadResult;
  allFlipped: boolean;
  tendencyPill: string;
  flippedIndices: number[];
  selectedCardIdx: number;
  drawnClarifiers: TarotClarifierCard[];
  selectedClarifierIdx: number | null;
  remainingClarifiers: number;
  clarifierTargetIdx: number;
  liveChoiceComparison?: TarotChoiceComparison;
  tableRailRef: React.MutableRefObject<HTMLDivElement | null>;
  cardElRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  clarifierElRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  onRevealAll: (count: number) => void;
  onReshuffle: () => void;
  onFocusCard: (idx: number) => void;
  onFocusClarifier: (cIdx: number) => void;
  onScrollRail: (dir: -1 | 1) => void;
  onCardClick: (idx: number) => void;
  onDrawClarifier: (overrideTargetIdx?: number) => void;
  onChangeClarifierTarget: (idx: number) => void;
}

export function TarotSpreadTable({
  result,
  allFlipped,
  tendencyPill,
  flippedIndices,
  selectedCardIdx,
  drawnClarifiers,
  selectedClarifierIdx,
  remainingClarifiers,
  clarifierTargetIdx,
  liveChoiceComparison,
  tableRailRef,
  cardElRefs,
  clarifierElRefs,
  onRevealAll,
  onReshuffle,
  onFocusCard,
  onFocusClarifier,
  onScrollRail,
  onCardClick,
  onDrawClarifier,
  onChangeClarifierTarget,
}: TarotSpreadTableProps) {
  const showAddClarifierSlot = allFlipped && remainingClarifiers > 0;
  const totalRailItems =
    result.cards.length + drawnClarifiers.length + (showAddClarifierSlot ? 1 : 0);
  const cardWidthClass =
    result.cards.length === 1 && totalRailItems <= 2
      ? "w-[186px] sm:w-[210px]"
      : result.cards.length <= 3 && totalRailItems <= 4
      ? "w-[148px] sm:w-[174px] md:w-[188px]"
      : "w-[142px] sm:w-[158px] md:w-[166px]";

  const isSimpleCross = result.spreadId === "simple_cross" && result.cards.length >= 5;
  const isCelticCross = result.spreadId === "celtic_cross" && result.cards.length >= 10;
  const isCrossLayout = isSimpleCross || isCelticCross;

  const currentTargetName =
    clarifierTargetIdx === 0
      ? result.spreadId === "choice_two"
        ? "最終破局建議"
        : "全陣破局建議"
      : result.cards.find((c) => c.positionIndex === clarifierTargetIdx)?.positionLabel ||
        "指定牌位";

  const renderMainCard = (idx: number, customWidth?: string) => {
    const c = result.cards[idx];
    if (!c) return null;
    const isFlipped = flippedIndices.includes(idx);
    const selected = selectedClarifierIdx === null && isFlipped && idx === selectedCardIdx;
    const artSrc = getTarotArtworkPath(c.cardId);

    return (
      <div
        key={`${c.cardId}-${idx}`}
        ref={(el) => {
          cardElRefs.current[idx] = el;
        }}
        className={`${customWidth || cardWidthClass} shrink-0 space-y-1.5 text-center animate-tarot-deal stagger-${Math.min(6, idx + 1)}`}
      >
        <div className="space-y-0.5">
          <div className="text-[11px] sm:text-xs font-bold tone-gold tracking-wider truncate">
            {c.positionIndex}. {c.positionLabel}
          </div>
          <div className="text-[10px] text-[var(--text-muted)] truncate">
            {c.readingLens || "牌位"}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onCardClick(idx)}
          className="w-full tarot-perspective cursor-pointer group focus:outline-none"
          aria-label={isFlipped ? `查看 ${c.name}` : `翻開第 ${c.positionIndex} 張牌`}
        >
          <div
            className={`tarot-flip-inner ${isFlipped ? "is-flipped" : ""} ${
              selected
                ? "ring-2 ring-[var(--accent-cinnabar)] rounded-[1rem] tarot-selected-aura"
                : ""
            }`}
          >
            {/* BACK FACE */}
            <div className="tarot-face tarot-shimmer border-2 border-[var(--accent-gold)]/75 group-hover:scale-[1.02] transition-transform">
              <img
                src={TAROT_CARD_BACK_IMG}
                alt="塔羅牌背"
                loading="eager"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-2.5 flex justify-center px-1">
                <span className="text-[10px] sm:text-[11px] font-serif-editorial font-bold px-2.5 py-0.5 sm:py-1 rounded-full bg-[#181714]/88 text-[#dfd5c3] border border-[#c4aa80]/60 shadow">
                  輕點翻牌
                </span>
              </div>
            </div>

            {/* FRONT FACE */}
            <div className="tarot-face tarot-face-front border-2 border-[var(--border-strong)] bg-[#fbf9f4]">
              <img
                src={artSrc}
                alt={c.name}
                loading="eager"
                decoding="async"
                draggable={false}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  c.isReversed ? "rotate-180" : ""
                }`}
              />

              <div className="absolute top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 flex items-center justify-between gap-1">
                <span className="text-[10px] font-serif-editorial font-bold px-1.5 py-0.5 rounded-md bg-[#181714]/84 text-[#dfd5c3] border border-[#c4aa80]/50">
                  {c.roman}
                </span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow ${
                    c.isReversed
                      ? "bg-[var(--accent-cinnabar)]/92 text-[#fbf9f4]"
                      : "bg-[var(--accent-jade)]/92 text-[#fbf9f4]"
                  }`}
                >
                  {c.isReversed ? "逆↻" : "正位"}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181714]/96 via-[#181714]/78 to-transparent pt-7 pb-2 px-1.5 text-center">
                <div className="font-serif-editorial font-bold text-xs sm:text-sm text-[#ece7de] tracking-wider leading-tight truncate">
                  {c.name}
                </div>
                <div className="text-[10px] text-[#e8d5b3] truncate mt-0.5">
                  {c.element}象 · {c.astro}
                </div>
              </div>
            </div>
          </div>
        </button>

        {isFlipped ? (
          <div className="flex flex-wrap justify-center gap-1">
            {c.keywords.slice(0, 2).map((kw) => (
              <span
                key={kw}
                className="text-[10px] px-1.5 py-0.5 rounded pill-gold font-medium"
              >
                {kw}
              </span>
            ))}
          </div>
        ) : (
          <div className="text-[10px] text-[var(--text-muted)]">點擊揭曉</div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Sacred Tarot Table */}
      <section className="antique-frame tarot-altar-glow rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2 flex-wrap">
              <span>{result.spreadName}</span>
              {isCrossLayout && (
                <span className="text-[10.5px] font-sans px-2 py-0.5 rounded-full pill-indigo font-bold">
                  {isCelticCross ? "凱爾特十字排盤" : "十字實景排盤"}
                </span>
              )}
              {allFlipped && (
                <>
                  <span
                    className={`text-[11px] font-sans px-2.5 py-0.5 rounded-full font-bold ${tendencyPill}`}
                  >
                    總勢：{result.overallTendency}
                  </span>
                  {result.energyMotto && (
                    <span className="text-[11px] font-serif-editorial px-2.5 py-0.5 rounded-full seal-stamp font-bold tracking-widest">
                      {result.energyMotto}
                    </span>
                  )}
                </>
              )}
            </h4>
            <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
              問事：{result.question} ｜ {result.castTime}
              {result.seed && (
                <span className="ml-1.5 font-mono text-[10.5px] opacity-80">
                  · Seed #{result.seed}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-wrap">
            {!allFlipped ? (
              <button
                type="button"
                onClick={() => onRevealAll(result.cards.length)}
                className="text-xs px-3.5 py-2 rounded-xl btn-imperial font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Eye className="w-3.5 h-3.5" />
                一鍵逐張翻開 ({flippedIndices.length}/{result.cards.length})
              </button>
            ) : (
              <button
                type="button"
                onClick={onReshuffle}
                className="text-xs px-3 py-1.5 rounded-xl pill-gold font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                再抽一組
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Quick-Position Jump Bar + Clarifier Pills + Scroll Arrows */}
        {(result.cards.length > 1 || drawnClarifiers.length > 0) && (
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]/70">
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar flex-1">
              {result.cards.map((c, idx) => {
                const flipped = flippedIndices.includes(idx);
                const isSel = selectedClarifierIdx === null && flipped && idx === selectedCardIdx;
                return (
                  <button
                    key={`jump-${c.positionIndex}`}
                    type="button"
                    onClick={() => onFocusCard(idx)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer border active:scale-95 ${
                      isSel
                        ? "btn-imperial border-transparent "
                        : flipped
                        ? "pill-gold"
                        : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    {c.positionIndex}. {c.positionLabel}
                    {flipped ? ` · ${c.name}` : ""}
                  </button>
                );
              })}

              {drawnClarifiers.map((cl, cIdx) => {
                const isSel = selectedClarifierIdx === cIdx;
                return (
                  <button
                    key={`jump-clarifier-${cl.cardId}-${cIdx}`}
                    type="button"
                    onClick={() => onFocusClarifier(cIdx)}
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer border active:scale-95 ${
                      isSel ? "btn-imperial border-transparent " : "pill-cinnabar"
                    }`}
                  >
                    ✦ 補牌#{cl.clarifierIndex} · {cl.name}
                  </button>
                );
              })}
            </div>

            {!isCrossLayout && result.cards.length + drawnClarifiers.length >= 3 && (
              <div className="hidden sm:flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onScrollRail(-1)}
                  aria-label="向左捲動牌陣"
                  className="w-7 h-7 rounded-lg surface-elevated hover:border-[var(--border-strong)] flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onScrollRail(1)}
                  aria-label="向右捲動牌陣"
                  className="w-7 h-7 rounded-lg surface-elevated hover:border-[var(--border-strong)] flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Spread Table Stage: Authentic Cross Formation for simple_cross / celtic_cross, Horizontal Rail for others */}
        <div className="space-y-3">
          {isSimpleCross ? (
            <div className="space-y-4">
              <div className="relative max-w-[600px] mx-auto py-2">
                {/* Subtle Cross Axis Hairlines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-10 bottom-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--accent-gold)]/35 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-8 right-8 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
                />
                <div className="relative grid grid-cols-3 gap-2.5 sm:gap-4 items-start justify-items-center">
                  <div className="col-start-2 row-start-1 flex justify-center">
                    {renderMainCard(4, "w-[106px] sm:w-[144px] md:w-[156px]")}
                  </div>
                  <div className="col-start-1 row-start-2 flex justify-center">
                    {renderMainCard(1, "w-[106px] sm:w-[144px] md:w-[156px]")}
                  </div>
                  <div className="col-start-2 row-start-2 flex justify-center">
                    {renderMainCard(0, "w-[106px] sm:w-[144px] md:w-[156px]")}
                  </div>
                  <div className="col-start-3 row-start-2 flex justify-center">
                    {renderMainCard(2, "w-[106px] sm:w-[144px] md:w-[156px]")}
                  </div>
                  <div className="col-start-2 row-start-3 flex justify-center">
                    {renderMainCard(3, "w-[106px] sm:w-[144px] md:w-[156px]")}
                  </div>
                </div>
              </div>
              {(drawnClarifiers.length > 0 || showAddClarifierSlot) && (
                <div className="pt-3 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-start justify-center gap-3.5">
            {/* Inline Drawn Clarifier Cards on the EXACT SAME horizontal row */}
            {drawnClarifiers.map((cl, cIdx) => {
              const selected = selectedClarifierIdx === cIdx;
              const artSrc = getTarotArtworkPath(cl.cardId);

              return (
                <div
                  key={`clarifier-${cl.cardId}-${cIdx}`}
                  ref={(el) => {
                    clarifierElRefs.current[cIdx] = el;
                  }}
                  className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
                >
                  <div className="space-y-0.5">
                    <div className="text-[11px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                      ✦ 補牌 #{cl.clarifierIndex}
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                      針對：{cl.positionLabel.split(" · ")[1] || "破局建議"}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onFocusClarifier(cIdx)}
                    className="w-full tarot-perspective cursor-pointer group focus:outline-none"
                    aria-label={`查看補牌 ${cl.name}`}
                  >
                    <div
                      className={`tarot-flip-inner is-flipped ${
                        selected
                          ? "ring-2 ring-[var(--accent-cinnabar)] rounded-[1rem] palace-active-glow"
                          : "ring-1 ring-[var(--accent-cinnabar)]/55 rounded-[1rem]"
                      }`}
                    >
                      <div className="tarot-face tarot-face-front border-2 border-[var(--accent-cinnabar)]/80 bg-[#fbf9f4] ">
                        <img
                          src={artSrc}
                          alt={cl.name}
                          className={`w-full h-full object-cover transition-transform duration-500 ${
                            cl.isReversed ? "rotate-180" : ""
                          }`} loading="lazy" decoding="async" />
                        <div className="absolute top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 flex items-center justify-between gap-1">
                          <span className="text-[10px] sm:text-[10.5px] font-bold px-1.5 py-0.5 rounded-md bg-[#8e241b]/92 text-[#ece7de] border border-[#f2d08b]/60">
                            補牌 · {cl.roman}
                          </span>
                          <span
                            className={`text-[10.5px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow ${
                              cl.isReversed
                                ? "bg-[var(--accent-cinnabar)]/92 text-[#fbf9f4]"
                                : "bg-[var(--accent-jade)]/92 text-[#fbf9f4]"
                            }`}
                          >
                            {cl.isReversed ? "逆↻" : "正位"}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181714]/96 via-[#181714]/78 to-transparent pt-7 pb-2 px-1.5 text-center">
                          <div className="font-serif-editorial font-bold text-xs sm:text-sm text-[#ece7de] tracking-wider leading-tight truncate">
                            {cl.name}
                          </div>
                          <div className="text-[10.5px] sm:text-[10px] text-[#e8d5b3] truncate mt-0.5">
                            {cl.element}象 · {cl.astro}
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-wrap justify-center gap-1">
                    {cl.keywords.slice(0, 2).map((kw) => (
                      <span
                        key={kw}
                        className="text-[10.5px] sm:text-[10px] px-1.5 py-0.5 rounded pill-cinnabar font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Inline Interactive "+ Clarifier Suggestion Slot" on the EXACT SAME horizontal row! */}
            {showAddClarifierSlot && (
              <div
                className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                    ＋ 補牌建議位
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                    剩餘 {remainingClarifiers} 張可補
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDrawClarifier()}
                  aria-label="從剩餘牌堆抽補牌"
                  className="w-full aspect-[2/3] rounded-2xl border-2 border-dashed border-[var(--accent-gold)]/85 hover:border-[var(--accent-cinnabar)] bg-[var(--accent-gold-bg)]/45 hover:bg-[var(--accent-gold-bg)]/80 transition-all flex flex-col items-center justify-center gap-2 px-2.5 py-4 cursor-pointer group active:scale-[0.97] shadow-inner"
                >
                  <div className="w-10 h-10 rounded-full seal-stamp flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-serif-editorial font-bold text-xs sm:text-[13px] tone-cinnabar">
                      抽一張補牌
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] leading-snug">
                      目標：{currentTargetName}
                    </div>
                  </div>
                  <span className="text-[10.5px] px-2 py-0.5 rounded-full pill-gold font-bold">
                    剩餘牌堆直抽 ✦
                  </span>
                </button>

                <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                  {result.clarifierRecommendation?.recommended ? "建議抽牌破僵局" : "可選細探指引"}
                </div>
              </div>
            )}
                </div>
              )}
            </div>
          ) : isCelticCross ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                {/* Left: 6-Card Celtic Cross Nexus (#1-#6) */}
                <div className="lg:col-span-8 space-y-2">
                  <div className="text-[11px] font-bold text-[var(--text-muted)] text-center">
                    左側・凱爾特核心十字（#1–#6）
                  </div>
                  <div className="relative max-w-[660px] mx-auto py-1">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--accent-gold)]/35 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-6 right-6 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
                    />
                    <div className="relative grid grid-cols-3 gap-2 sm:gap-3 items-start justify-items-center">
                      <div className="col-start-2 row-start-1 flex justify-center">
                        {renderMainCard(2, "w-[102px] sm:w-[128px]")}
                      </div>
                      <div className="col-start-1 row-start-2 flex justify-center">
                        {renderMainCard(4, "w-[102px] sm:w-[128px]")}
                      </div>
                      <div className="col-start-2 row-start-2 flex flex-col sm:flex-row items-center justify-center gap-2 p-1.5 rounded-xl surface-elevated/70 border border-[var(--accent-gold)]/35">
                        {renderMainCard(0, "w-[96px] sm:w-[112px]")}
                        {renderMainCard(1, "w-[96px] sm:w-[112px]")}
                      </div>
                      <div className="col-start-3 row-start-2 flex justify-center">
                        {renderMainCard(5, "w-[102px] sm:w-[128px]")}
                      </div>
                      <div className="col-start-2 row-start-3 flex justify-center">
                        {renderMainCard(3, "w-[102px] sm:w-[128px]")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: 4-Card Vertical Staff (#10 top -> #7 bottom) */}
                <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-[var(--border-subtle)]/70 lg:pl-4">
                  <div className="text-[11px] font-bold text-[var(--text-muted)] text-center">
                    右側・權杖縱軸（由下而上 #7 ➔ #10）
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 justify-items-center">
                    {renderMainCard(9, "w-[106px] sm:w-[122px]")}
                    {renderMainCard(8, "w-[106px] sm:w-[122px]")}
                    {renderMainCard(7, "w-[106px] sm:w-[122px]")}
                    {renderMainCard(6, "w-[106px] sm:w-[122px]")}
                  </div>
                </div>
              </div>
              {(drawnClarifiers.length > 0 || showAddClarifierSlot) && (
                <div className="pt-3 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-start justify-center gap-3.5">
            {/* Inline Drawn Clarifier Cards on the EXACT SAME horizontal row */}
            {drawnClarifiers.map((cl, cIdx) => {
              const selected = selectedClarifierIdx === cIdx;
              const artSrc = getTarotArtworkPath(cl.cardId);

              return (
                <div
                  key={`clarifier-${cl.cardId}-${cIdx}`}
                  ref={(el) => {
                    clarifierElRefs.current[cIdx] = el;
                  }}
                  className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
                >
                  <div className="space-y-0.5">
                    <div className="text-[11px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                      ✦ 補牌 #{cl.clarifierIndex}
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                      針對：{cl.positionLabel.split(" · ")[1] || "破局建議"}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onFocusClarifier(cIdx)}
                    className="w-full tarot-perspective cursor-pointer group focus:outline-none"
                    aria-label={`查看補牌 ${cl.name}`}
                  >
                    <div
                      className={`tarot-flip-inner is-flipped ${
                        selected
                          ? "ring-2 ring-[var(--accent-cinnabar)] rounded-[1rem] palace-active-glow"
                          : "ring-1 ring-[var(--accent-cinnabar)]/55 rounded-[1rem]"
                      }`}
                    >
                      <div className="tarot-face tarot-face-front border-2 border-[var(--accent-cinnabar)]/80 bg-[#fbf9f4] ">
                        <img
                          src={artSrc}
                          alt={cl.name}
                          className={`w-full h-full object-cover transition-transform duration-500 ${
                            cl.isReversed ? "rotate-180" : ""
                          }`} loading="lazy" decoding="async" />
                        <div className="absolute top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 flex items-center justify-between gap-1">
                          <span className="text-[10px] sm:text-[10.5px] font-bold px-1.5 py-0.5 rounded-md bg-[#8e241b]/92 text-[#ece7de] border border-[#f2d08b]/60">
                            補牌 · {cl.roman}
                          </span>
                          <span
                            className={`text-[10.5px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow ${
                              cl.isReversed
                                ? "bg-[var(--accent-cinnabar)]/92 text-[#fbf9f4]"
                                : "bg-[var(--accent-jade)]/92 text-[#fbf9f4]"
                            }`}
                          >
                            {cl.isReversed ? "逆↻" : "正位"}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181714]/96 via-[#181714]/78 to-transparent pt-7 pb-2 px-1.5 text-center">
                          <div className="font-serif-editorial font-bold text-xs sm:text-sm text-[#ece7de] tracking-wider leading-tight truncate">
                            {cl.name}
                          </div>
                          <div className="text-[10.5px] sm:text-[10px] text-[#e8d5b3] truncate mt-0.5">
                            {cl.element}象 · {cl.astro}
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-wrap justify-center gap-1">
                    {cl.keywords.slice(0, 2).map((kw) => (
                      <span
                        key={kw}
                        className="text-[10.5px] sm:text-[10px] px-1.5 py-0.5 rounded pill-cinnabar font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Inline Interactive "+ Clarifier Suggestion Slot" on the EXACT SAME horizontal row! */}
            {showAddClarifierSlot && (
              <div
                className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                    ＋ 補牌建議位
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                    剩餘 {remainingClarifiers} 張可補
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDrawClarifier()}
                  aria-label="從剩餘牌堆抽補牌"
                  className="w-full aspect-[2/3] rounded-2xl border-2 border-dashed border-[var(--accent-gold)]/85 hover:border-[var(--accent-cinnabar)] bg-[var(--accent-gold-bg)]/45 hover:bg-[var(--accent-gold-bg)]/80 transition-all flex flex-col items-center justify-center gap-2 px-2.5 py-4 cursor-pointer group active:scale-[0.97] shadow-inner"
                >
                  <div className="w-10 h-10 rounded-full seal-stamp flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-serif-editorial font-bold text-xs sm:text-[13px] tone-cinnabar">
                      抽一張補牌
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] leading-snug">
                      目標：{currentTargetName}
                    </div>
                  </div>
                  <span className="text-[10.5px] px-2 py-0.5 rounded-full pill-gold font-bold">
                    剩餘牌堆直抽 ✦
                  </span>
                </button>

                <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                  {result.clarifierRecommendation?.recommended ? "建議抽牌破僵局" : "可選細探指引"}
                </div>
              </div>
            )}
                </div>
              )}
            </div>
          ) : (
            <div
              ref={tableRailRef}
              className={`flex flex-nowrap overflow-x-auto overscroll-x-contain touch-pan-x gap-3.5 sm:gap-4 pt-1 pb-3 px-1 no-scrollbar ${
                totalRailItems <= 2
                  ? "justify-center"
                  : totalRailItems <= 3
                  ? "sm:justify-center"
                  : totalRailItems <= 5
                  ? "xl:justify-center"
                  : ""
              }`}
            >
              {result.cards.map((_, idx) => renderMainCard(idx))}
            {/* Inline Drawn Clarifier Cards on the EXACT SAME horizontal row */}
            {drawnClarifiers.map((cl, cIdx) => {
              const selected = selectedClarifierIdx === cIdx;
              const artSrc = getTarotArtworkPath(cl.cardId);

              return (
                <div
                  key={`clarifier-${cl.cardId}-${cIdx}`}
                  ref={(el) => {
                    clarifierElRefs.current[cIdx] = el;
                  }}
                  className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
                >
                  <div className="space-y-0.5">
                    <div className="text-[11px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                      ✦ 補牌 #{cl.clarifierIndex}
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                      針對：{cl.positionLabel.split(" · ")[1] || "破局建議"}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onFocusClarifier(cIdx)}
                    className="w-full tarot-perspective cursor-pointer group focus:outline-none"
                    aria-label={`查看補牌 ${cl.name}`}
                  >
                    <div
                      className={`tarot-flip-inner is-flipped ${
                        selected
                          ? "ring-2 ring-[var(--accent-cinnabar)] rounded-[1rem] palace-active-glow"
                          : "ring-1 ring-[var(--accent-cinnabar)]/55 rounded-[1rem]"
                      }`}
                    >
                      <div className="tarot-face tarot-face-front border-2 border-[var(--accent-cinnabar)]/80 bg-[#fbf9f4] ">
                        <img
                          src={artSrc}
                          alt={cl.name}
                          className={`w-full h-full object-cover transition-transform duration-500 ${
                            cl.isReversed ? "rotate-180" : ""
                          }`} loading="lazy" decoding="async" />
                        <div className="absolute top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 flex items-center justify-between gap-1">
                          <span className="text-[10px] sm:text-[10.5px] font-bold px-1.5 py-0.5 rounded-md bg-[#8e241b]/92 text-[#ece7de] border border-[#f2d08b]/60">
                            補牌 · {cl.roman}
                          </span>
                          <span
                            className={`text-[10.5px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow ${
                              cl.isReversed
                                ? "bg-[var(--accent-cinnabar)]/92 text-[#fbf9f4]"
                                : "bg-[var(--accent-jade)]/92 text-[#fbf9f4]"
                            }`}
                          >
                            {cl.isReversed ? "逆↻" : "正位"}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181714]/96 via-[#181714]/78 to-transparent pt-7 pb-2 px-1.5 text-center">
                          <div className="font-serif-editorial font-bold text-xs sm:text-sm text-[#ece7de] tracking-wider leading-tight truncate">
                            {cl.name}
                          </div>
                          <div className="text-[10.5px] sm:text-[10px] text-[#e8d5b3] truncate mt-0.5">
                            {cl.element}象 · {cl.astro}
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-wrap justify-center gap-1">
                    {cl.keywords.slice(0, 2).map((kw) => (
                      <span
                        key={kw}
                        className="text-[10.5px] sm:text-[10px] px-1.5 py-0.5 rounded pill-cinnabar font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Inline Interactive "+ Clarifier Suggestion Slot" on the EXACT SAME horizontal row! */}
            {showAddClarifierSlot && (
              <div
                className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                    ＋ 補牌建議位
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                    剩餘 {remainingClarifiers} 張可補
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDrawClarifier()}
                  aria-label="從剩餘牌堆抽補牌"
                  className="w-full aspect-[2/3] rounded-2xl border-2 border-dashed border-[var(--accent-gold)]/85 hover:border-[var(--accent-cinnabar)] bg-[var(--accent-gold-bg)]/45 hover:bg-[var(--accent-gold-bg)]/80 transition-all flex flex-col items-center justify-center gap-2 px-2.5 py-4 cursor-pointer group active:scale-[0.97] shadow-inner"
                >
                  <div className="w-10 h-10 rounded-full seal-stamp flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-serif-editorial font-bold text-xs sm:text-[13px] tone-cinnabar">
                      抽一張補牌
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] leading-snug">
                      目標：{currentTargetName}
                    </div>
                  </div>
                  <span className="text-[10.5px] px-2 py-0.5 rounded-full pill-gold font-bold">
                    剩餘牌堆直抽 ✦
                  </span>
                </button>

                <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                  {result.clarifierRecommendation?.recommended ? "建議抽牌破僵局" : "可選細探指引"}
                </div>
              </div>
            )}
            </div>
          )}

          {!isCrossLayout && totalRailItems >= 3 && (
            <div className="text-[10.5px] text-center text-[var(--text-muted)] xl:hidden">
              ← 左右橫向滑動檢視全部 {result.cards.length} 張主牌
              {drawnClarifiers.length > 0 ? `＋${drawnClarifiers.length} 張補牌` : ""}
              {showAddClarifierSlot ? "＋補牌建議位" : ""} →
            </div>
          )}

          {/* Compact Clarifier Target Picker & Guidance Bar */}
          {allFlipped && result.clarifierPool && result.clarifierPool.length > 0 && (
            <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${
                      result.clarifierRecommendation?.recommended
                        ? "pill-cinnabar"
                        : "pill-jade"
                    }`}
                  >
                    {result.clarifierRecommendation?.urgency || "剩餘牌堆補牌指引"}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {result.clarifierRecommendation?.reason}
                  </span>
                </div>
                <span className="text-[10.5px] font-mono font-bold tone-gold shrink-0">
                  {drawnClarifiers.length >= 1
                    ? "已補 1/1 張（達單張上限）"
                    : "最多限補 1 張（0/1）"}
                </span>
              </div>

              {remainingClarifiers > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1.5 border-t border-[var(--border-subtle)]/70">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-1 py-0.5">
                    <span className="text-[11px] font-bold text-[var(--text-muted)] shrink-0">
                      補牌目標：
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeClarifierTarget(0)}
                      className={`shrink-0 text-[11px] px-2.5 py-1 rounded-full font-bold cursor-pointer border transition-colors ${
                        clarifierTargetIdx === 0
                          ? "btn-imperial border-transparent"
                          : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      ✦ {result.spreadId === "choice_two" ? "最終破局建議" : "全陣破局建議"}
                    </button>
                    {result.cards.map((c) => (
                      <button
                        key={`cl-target-${c.positionIndex}`}
                        type="button"
                        onClick={() => onChangeClarifierTarget(c.positionIndex)}
                        className={`shrink-0 text-[11px] px-2.5 py-1 rounded-full font-semibold cursor-pointer border transition-colors ${
                          clarifierTargetIdx === c.positionIndex
                            ? "btn-imperial border-transparent"
                            : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {c.positionIndex}. {c.positionLabel}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDrawClarifier()}
                    className="shrink-0 text-xs px-3 py-1.5 rounded-xl btn-imperial font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    抽補牌（{currentTargetName}）
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Exclusive Two-Choice A vs B Decision Comparison Dashboard */}
      {allFlipped && liveChoiceComparison && (
        <section className="antique-frame rounded-xl p-4 sm:p-5 space-y-4 animate-scroll-reveal">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Scale className="w-4 h-4 tone-cinnabar" />
              <h4 className="font-serif-editorial font-bold text-base sm:text-lg">
                二選一 A / B 雙軌勝率對照儀表
              </h4>
            </div>
            <span
              className={`text-xs px-3 py-1 rounded-full font-bold ${
                liveChoiceComparison.verdict === "勢均力敵・建議補牌定調"
                  ? "pill-cinnabar"
                  : "seal-stamp"
              }`}
            >
              裁決傾向：{liveChoiceComparison.verdict}
              {liveChoiceComparison.margin >= 8 ? `（領先 ${liveChoiceComparison.margin} 分）` : ""}
            </span>
          </div>

          {/* Dual Tug-of-War Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="tone-cinnabar inline-flex items-center gap-1.5">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full pill-cinnabar text-[10px] font-mono font-bold">
                  A
                </span>
                {liveChoiceComparison.optionALabel} · {liveChoiceComparison.optionAScore} 分
              </span>
              <span className="tone-indigo inline-flex items-center gap-1.5">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full pill-indigo text-[10px] font-mono font-bold">
                  B
                </span>
                {liveChoiceComparison.optionBLabel} · {liveChoiceComparison.optionBScore} 分
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div
                className="h-full bg-[var(--wuxing-fire)] transition-all duration-500"
                style={{
                  width: `${Math.round(
                    (liveChoiceComparison.optionAScore /
                      Math.max(
                        1,
                        liveChoiceComparison.optionAScore + liveChoiceComparison.optionBScore
                      )) *
                      100
                  )}%`,
                }}
              />
              <div className="h-full bg-[var(--wuxing-water)] transition-all duration-500 flex-1" />
            </div>
          </div>

          {/* Side-by-side Option A & Option B Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--accent-cinnabar)]/30 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-serif-editorial font-bold text-sm tone-cinnabar inline-flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full pill-cinnabar text-[11px] font-mono font-bold">
                    A
                  </span>
                  {liveChoiceComparison.optionALabel}
                </div>
                {remainingClarifiers > 0 && (
                  <button
                    type="button"
                    onClick={() => onDrawClarifier(2)}
                    className="text-[10.5px] px-2 py-0.5 rounded-full pill-cinnabar font-bold cursor-pointer hover:opacity-90 active:scale-95"
                  >
                    ＋ 補抽選項 A
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {liveChoiceComparison.optionATags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full pill-gold font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-[var(--text-main)]/90 leading-relaxed">
                {liveChoiceComparison.optionASummary}
              </p>
            </div>

            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--accent-indigo)]/30 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-serif-editorial font-bold text-sm tone-indigo inline-flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full pill-indigo text-[11px] font-mono font-bold">
                    B
                  </span>
                  {liveChoiceComparison.optionBLabel}
                </div>
                {remainingClarifiers > 0 && (
                  <button
                    type="button"
                    onClick={() => onDrawClarifier(3)}
                    className="text-[10.5px] px-2 py-0.5 rounded-full pill-indigo font-bold cursor-pointer hover:opacity-90 active:scale-95"
                  >
                    ＋ 補抽選項 B
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {liveChoiceComparison.optionBTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full pill-gold font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-[var(--text-main)]/90 leading-relaxed">
                {liveChoiceComparison.optionBSummary}
              </p>
            </div>
          </div>

          <div className="text-xs leading-relaxed px-3.5 py-2.5 rounded-xl surface-card border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[var(--text-main)]/92 flex-1 min-w-[220px]">
              <strong className="tone-gold">✦ 綜合裁決與補牌建議：</strong>
              {liveChoiceComparison.tieBreakAdvice}
            </span>
            {remainingClarifiers > 0 && (
              <button
                type="button"
                onClick={() => onDrawClarifier(0)}
                className="text-xs px-3 py-1.5 rounded-xl pill-gold font-bold cursor-pointer shrink-0 active:scale-95"
              >
                抽最終破局補牌 ✦
              </button>
            )}
          </div>
        </section>
      )}
    </>
  );
}
