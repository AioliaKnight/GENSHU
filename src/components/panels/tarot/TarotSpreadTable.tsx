"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  Plus,
  RefreshCw,
  Rows3,
  Scale,
} from "lucide-react";
import { getTarotArtworkPath, TAROT_CARD_BACK_IMG } from "@/lib/data/tarot78DB";
import { playTarotFoley } from "@/lib/audio/tarotFoley";
import type {
  TarotChoiceComparison,
  TarotClarifierCard,
  TarotSpreadId,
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

const SPREAD_FORMATION_BADGE: Partial<Record<TarotSpreadId, string>> = {
  three_time: "時間軸排盤",
  simple_cross: "十字實景排盤",
  choice_two: "二選一 V 字分岔排盤",
  love_bond: "人際關係十字排盤",
  career_wealth: "築基破局金字塔排盤",
  moon_cycle: "四象限月相循環排盤",
  shadow_work: "榮格五點心靈矩陣",
  horseshoe: "馬蹄形 U 字弧線排盤",
  celtic_cross: "凱爾特十字＋權杖縱軸",
};

const GEOMETRIC_SPREADS = new Set<TarotSpreadId>([
  "simple_cross",
  "choice_two",
  "love_bond",
  "career_wealth",
  "moon_cycle",
  "shadow_work",
  "horseshoe",
  "celtic_cross",
]);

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
  const [layoutMode, setLayoutMode] = useState<"authentic" | "linear">("authentic");

  // Keyboard navigation (inspired by renanbotasse/tarot & DestinyOS): Left/Right switches focused card
  useEffect(() => {
    if (!allFlipped || result.cards.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prevIdx = (selectedCardIdx - 1 + result.cards.length) % result.cards.length;
        onFocusCard(prevIdx);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        const nextIdx = (selectedCardIdx + 1) % result.cards.length;
        onFocusCard(nextIdx);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [allFlipped, result.cards.length, selectedCardIdx, onFocusCard]);

  const showAddClarifierSlot = allFlipped && remainingClarifiers > 0;
  const totalRailItems =
    result.cards.length + drawnClarifiers.length + (showAddClarifierSlot ? 1 : 0);
  const cardWidthClass =
    result.cards.length === 1 && totalRailItems <= 2
      ? "w-[186px] sm:w-[210px]"
      : result.cards.length <= 3 && totalRailItems <= 4
      ? "w-[148px] sm:w-[174px] md:w-[188px]"
      : "w-[142px] sm:w-[158px] md:w-[166px]";

  const supportsAuthenticFormation = GEOMETRIC_SPREADS.has(result.spreadId);
  const useAuthenticFormation = supportsAuthenticFormation && layoutMode === "authentic";
  const formationBadge = SPREAD_FORMATION_BADGE[result.spreadId];

  const currentTargetName =
    clarifierTargetIdx === 0
      ? result.spreadId === "choice_two"
        ? "#6 外界影響／環境建議"
        : "全陣破局建議"
      : result.cards.find((c) => c.positionIndex === clarifierTargetIdx)?.positionLabel ||
        "指定牌位";

  const renderMainCard = (
    idx: number,
    customWidth?: string,
    extraTag?: { text: string; toneClass: string }
  ) => {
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
          {extraTag && (
            <div className="flex justify-center">
              <span
                className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold leading-none ${extraTag.toneClass}`}
              >
                {extraTag.text}
              </span>
            </div>
          )}
          <div className="text-[11.5px] sm:text-xs font-bold tone-gold tracking-wider truncate">
            {c.positionIndex}. {c.positionLabel}
          </div>
          <div className="text-[11.5px] text-[var(--text-muted)] truncate">
            {c.readingLens || "牌位"}
          </div>
        </div>

        <button
          type="button"
          onClick={() => { if (!isFlipped) playTarotFoley("flip", { isMajor: c.cardId.startsWith("major") || c.cardId.startsWith("m_") }); onCardClick(idx); }}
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
            <div className="tarot-face tarot-shimmer bg-[#151412] ring-1 ring-[var(--gold-on-dark)]/45 group-hover:scale-[1.02] group-hover:ring-[#d9bb86]/80 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <img
                src={TAROT_CARD_BACK_IMG}
                alt="塔羅牌背"
                loading="eager"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-2.5 flex justify-center px-1">
                <span className="text-[11.5px] sm:text-[11.5px] font-serif-editorial font-bold px-2.5 py-0.5 sm:py-1 rounded-full bg-[#181714]/86 text-[#ebd6aa] border border-[var(--gold-on-dark)]/55">
                  輕點翻牌
                </span>
              </div>
            </div>

            {/* FRONT FACE */}
            <div className="tarot-face tarot-face-front bg-[#0e0d0b]">
              <img
                src={artSrc}
                alt={c.name}
                loading="eager"
                decoding="async"
                draggable={false}
                className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  c.isReversed ? "rotate-180" : ""
                }`}
              />

              <div className="absolute top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 flex items-center justify-between gap-1">
                <span className="text-[11.5px] font-serif-editorial font-bold px-1.5 py-0.5 rounded-md bg-[#181714]/84 text-[#dfd5c3] border border-[var(--gold-on-dark)]/50">
                  {c.roman}
                </span>
                <span
                  className={`text-[11.5px] font-bold px-1.5 py-0.5 rounded-full ${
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
                <div className="text-[11.5px] text-[#e8d5b3] truncate mt-0.5">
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
                className="text-[11.5px] px-1.5 py-0.5 rounded pill-gold font-medium"
              >
                {kw}
              </span>
            ))}
          </div>
        ) : (
          <div className="text-[11.5px] text-[var(--text-muted)]">點擊揭曉</div>
        )}
      </div>
    );
  };

  const renderClarifierCardsAndSlot = (inlineInRail = false) => {
    if (drawnClarifiers.length === 0 && !showAddClarifierSlot) return null;

    const items = (
      <>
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
                <div className="text-[11.5px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                  ✦ 補牌 #{cl.clarifierIndex}
                </div>
                <div className="text-xs text-[var(--text-muted)] truncate">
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
                  <div className="tarot-face tarot-face-front bg-[#0e0d0b]">
                    <img
                      src={artSrc}
                      alt={cl.name}
                      className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        cl.isReversed ? "rotate-180" : ""
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-1.5 sm:top-2 inset-x-1.5 sm:inset-x-2 flex items-center justify-between gap-1">
                      <span className="text-[11.5px] sm:text-xs font-bold px-1.5 py-0.5 rounded-md bg-[#8e241b]/92 text-[#ece7de] border border-[#f2d08b]/60">
                        補牌 · {cl.roman}
                      </span>
                      <span
                        className={`text-xs sm:text-[11.5px] font-bold px-1.5 py-0.5 rounded-full ${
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
                      <div className="text-xs sm:text-[11.5px] text-[#e8d5b3] truncate mt-0.5">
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
                    className="text-xs sm:text-[11.5px] px-1.5 py-0.5 rounded pill-cinnabar font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          );
        })}

        {showAddClarifierSlot && (
          <div
            className={`${cardWidthClass} shrink-0 snap-center space-y-2 text-center animate-tarot-deal`}
          >
            <div className="space-y-0.5">
              <div className="text-[11.5px] sm:text-xs font-bold tone-cinnabar tracking-wider truncate">
                ＋ 補牌建議位
              </div>
              <div className="text-xs text-[var(--text-muted)] truncate">
                剩餘 {remainingClarifiers} 張可補
              </div>
            </div>

            <button
              type="button"
              onClick={() => onDrawClarifier()}
              aria-label="從剩餘牌堆抽補牌"
              className="w-full aspect-[100/171] rounded-[3px] border-2 border-dashed border-[var(--accent-gold)]/85 hover:border-[var(--accent-cinnabar)] bg-[var(--accent-gold-bg)]/45 hover:bg-[var(--accent-gold-bg)]/80 transition-all flex flex-col items-center justify-center gap-2 px-2.5 py-4 cursor-pointer group active:scale-[0.97]"
            >
              <div className="w-10 h-10 rounded-full seal-stamp flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="font-serif-editorial font-bold text-xs sm:text-[13px] tone-cinnabar">
                  抽一張補牌
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)] leading-snug">
                  目標：{currentTargetName}
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full pill-gold font-bold">
                剩餘牌堆直抽 ✦
              </span>
            </button>

            <div className="text-xs text-[var(--text-muted)] truncate">
              {result.clarifierRecommendation?.recommended ? "建議抽牌破僵局" : "可選細探指引"}
            </div>
          </div>
        )}
      </>
    );

    if (inlineInRail) return items;

    return (
      <div className="pt-3 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-start justify-center gap-3.5">
        {items}
      </div>
    );
  };

  const renderAuthenticSpreadStage = () => {
    const smCardW = "w-[104px] sm:w-[140px] md:w-[152px]";

    // 1. Two-Choice Spread (5 cards) — Authentic Open V-Shape Formation (經典 V 字型雙軌)
    // Top outer tips: #4 選項 A 結果 (left) & #5 選項 B 結果 (right)
    // Mid inner arms: #2 選項 A 過程 (left) & #3 選項 B 過程 (right)
    // Bottom center apex: #1 現況核心
    if (result.spreadId === "choice_two" && result.cards.length >= 5) {
      const mA = result.question.match(/選項\s*A[（(「]([^）)」]+)[）)」]/);
      const mB = result.question.match(/選項\s*B[（(「]([^）)」]+)[）)」]/);
      const optATitle = mA?.[1] ? `選項 A：${mA[1]}` : "左翼・選項 A 路徑";
      const optBTitle = mB?.[1] ? `選項 B：${mB[1]}` : "右翼・選項 B 路徑";
      const vCardW = "w-[116px] sm:w-[132px] md:w-[144px]";

      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 max-w-[760px] mx-auto px-2 text-[11.5px] font-bold">
            <span className="px-2.5 py-1 rounded-full pill-cinnabar truncate max-w-[46%]">
              ↖ {optATitle}
            </span>
            <span className="px-2.5 py-1 rounded-full pill-indigo truncate max-w-[46%]">
              {optBTitle} ↗
            </span>
          </div>

          <div className="hidden sm:block relative max-w-[780px] mx-auto py-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 760 460"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
            >
              <polyline
                points="380,385 240,235 90,85"
                fill="none"
                stroke="var(--accent-cinnabar)"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
              <polyline
                points="380,385 520,235 670,85"
                fill="none"
                stroke="var(--accent-indigo)"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            </svg>

            <div className="relative space-y-3">
              <div className="flex items-start justify-between px-2">
                {renderMainCard(3, vCardW, {
                  text: "路徑 A・結果",
                  toneClass: "pill-cinnabar",
                })}
                {renderMainCard(4, vCardW, {
                  text: "路徑 B・結果",
                  toneClass: "pill-indigo",
                })}
              </div>

              <div className="flex items-start justify-between px-14 md:px-24">
                {renderMainCard(1, vCardW, {
                  text: "路徑 A・過程",
                  toneClass: "pill-cinnabar",
                })}
                {renderMainCard(2, vCardW, {
                  text: "路徑 B・過程",
                  toneClass: "pill-indigo",
                })}
              </div>

              <div className="flex justify-center">
                {renderMainCard(0, vCardW, {
                  text: "V 字起點・現況",
                  toneClass: "pill-jade",
                })}
              </div>
            </div>
          </div>

          <div className="sm:hidden space-y-3 max-w-[360px] mx-auto">
            <div className="grid grid-cols-2 gap-3 justify-items-center">
              {renderMainCard(3, "w-[132px]", { text: "路徑 A・結果", toneClass: "pill-cinnabar" })}
              {renderMainCard(4, "w-[132px]", { text: "路徑 B・結果", toneClass: "pill-indigo" })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center px-4">
              {renderMainCard(1, "w-[126px]", { text: "路徑 A・過程", toneClass: "pill-cinnabar" })}
              {renderMainCard(2, "w-[126px]", { text: "路徑 B・過程", toneClass: "pill-indigo" })}
            </div>
            <div className="flex justify-center">
              {renderMainCard(0, "w-[132px]", { text: "V 字起點・現況", toneClass: "pill-jade" })}
            </div>
          </div>

          <div className="max-w-[760px] mx-auto surface-elevated rounded-[3px] px-3.5 py-2 border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-muted)] leading-relaxed flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-bold tone-gold">解牌規則</span>
            <span>分正逆位 · 正逆位／大小牌配比／靈數流動／牌面相似與互動皆「分兩路」各自檢視</span>
            <span>補牌（#6 建議位）代表不屬於兩邊的外界影響或環境氛圍</span>
          </div>

          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 2. Simple Cross (5 cards) — Authentic 3x3 Cross Formation
    if (result.spreadId === "simple_cross" && result.cards.length >= 5) {
      return (
        <div className="space-y-4">
          <div className="relative max-w-[600px] mx-auto py-2">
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
                {renderMainCard(4, smCardW)}
              </div>
              <div className="col-start-1 row-start-2 flex justify-center">
                {renderMainCard(1, smCardW)}
              </div>
              <div className="col-start-2 row-start-2 flex justify-center">
                {renderMainCard(0, smCardW)}
              </div>
              <div className="col-start-3 row-start-2 flex justify-center">
                {renderMainCard(2, smCardW)}
              </div>
              <div className="col-start-2 row-start-3 flex justify-center">
                {renderMainCard(3, smCardW)}
              </div>
            </div>
          </div>
          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 3. Love Bond — Authentic 6-Card Relationship Cross (人際關係十字陣) + 5-card legacy fallback
    // Top: #2 對方的心態 | Left: #3 現在 | Center: #4 阻礙 + tilted #6 環境／建議 | Right: #5 未來 | Bottom: #1 我的心態
    if (result.spreadId === "love_bond" && result.cards.length >= 6) {
      const crossW = "w-[104px] sm:w-[134px] md:w-[146px]";
      return (
        <div className="space-y-4">
          {/* Desktop / Tablet: Authentic 6-Card Relationship Cross */}
          <div className="hidden sm:block relative max-w-[840px] mx-auto py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-10 bottom-10 w-px -translate-x-1/2 bg-gradient-to-b from-[var(--accent-indigo)]/40 via-[var(--accent-gold)]/45 to-[var(--accent-cinnabar)]/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-10 right-10 h-px -translate-y-1/2 bg-gradient-to-r from-[var(--border-strong)]/45 via-[var(--accent-gold)]/45 to-[var(--accent-jade)]/40"
            />
            <div className="relative grid grid-cols-[1fr_auto_1fr] gap-3 md:gap-6 items-center justify-items-center">
              <div className="col-start-2 row-start-1 flex justify-center">
                {renderMainCard(1, crossW, { text: "對方視角", toneClass: "pill-indigo" })}
              </div>
              <div className="col-start-1 row-start-2 flex justify-center">
                {renderMainCard(2, crossW, { text: "相處現況", toneClass: "pill-gold" })}
              </div>
              <div className="col-start-2 row-start-2 flex items-start justify-center gap-2 md:gap-3">
                <div className="relative z-10">
                  {renderMainCard(3, "w-[116px] md:w-[132px]", {
                    text: "核心阻礙",
                    toneClass: "pill-cinnabar",
                  })}
                </div>
                <div className="relative z-20 -ml-3 md:-ml-4 mt-3 rotate-6 hover:rotate-0 transition-transform duration-300">
                  {renderMainCard(5, "w-[112px] md:w-[126px]", {
                    text: "外界／建議",
                    toneClass: "pill-jade",
                  })}
                </div>
              </div>
              <div className="col-start-3 row-start-2 flex justify-center">
                {renderMainCard(4, crossW, { text: "關係未來", toneClass: "pill-jade" })}
              </div>
              <div className="col-start-2 row-start-3 flex justify-center">
                {renderMainCard(0, crossW, { text: "我的視角", toneClass: "pill-cinnabar" })}
              </div>
            </div>
          </div>

          {/* Mobile: Compact 6-Card Cross Flow */}
          <div className="sm:hidden space-y-3 max-w-[360px] mx-auto">
            <div className="flex justify-center">
              {renderMainCard(1, "w-[128px]", { text: "對方視角", toneClass: "pill-indigo" })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center">
              {renderMainCard(2, "w-[128px]", { text: "相處現況", toneClass: "pill-gold" })}
              {renderMainCard(4, "w-[128px]", { text: "關係未來", toneClass: "pill-jade" })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center px-1">
              {renderMainCard(3, "w-[128px]", { text: "核心阻礙", toneClass: "pill-cinnabar" })}
              {renderMainCard(5, "w-[128px]", { text: "外界／建議", toneClass: "pill-jade" })}
            </div>
            <div className="flex justify-center">
              {renderMainCard(0, "w-[128px]", { text: "我的視角", toneClass: "pill-cinnabar" })}
            </div>
          </div>

          <div className="max-w-[760px] mx-auto surface-elevated rounded-[3px] px-3.5 py-2 border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-muted)] leading-relaxed flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-bold tone-gold">解牌規則</span>
            <span>分正逆位 · 正逆位／大小牌配比簡看 · 靈數不看 · 牌面相似與互動可看</span>
            <span>#4 阻礙依全陣判斷偏內心恐懼或現實阻礙 · #6 代表外界環境氛圍或建議</span>
          </div>

          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    if (result.spreadId === "love_bond" && result.cards.length === 5) {
      return (
        <div className="space-y-4">
          <div className="relative max-w-[640px] mx-auto py-2 space-y-5">
            <div className="relative grid grid-cols-3 gap-2 sm:gap-4 items-start justify-items-center">
              {renderMainCard(0, smCardW, { text: "你的視角", toneClass: "pill-cinnabar" })}
              {renderMainCard(2, smCardW, { text: "互動橋樑", toneClass: "pill-gold" })}
              {renderMainCard(1, smCardW, { text: "對方視角", toneClass: "pill-indigo" })}
            </div>
            <div className="flex flex-wrap items-start justify-center gap-4 sm:gap-8">
              {renderMainCard(3, smCardW, { text: "深層課題", toneClass: "pill-cinnabar" })}
              {renderMainCard(4, smCardW, { text: "後續發展", toneClass: "pill-jade" })}
            </div>
          </div>
          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 4. Career & Wealth (5 cards) — Foundation-to-Summit Pyramid
    // Top: #5 階段結果 | Mid: #2 最大阻力 · #4 破局策略 · #3 隱藏資源 | Bottom: #1 現況根基
    if (result.spreadId === "career_wealth" && result.cards.length >= 5) {
      return (
        <div className="space-y-4">
          <div className="relative max-w-[640px] mx-auto py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-10 bottom-10 w-px -translate-x-1/2 bg-gradient-to-b from-[var(--accent-jade)]/40 via-[var(--accent-gold)]/35 to-[var(--border-strong)]/35"
            />
            <div className="relative grid grid-cols-3 gap-2 sm:gap-4 items-start justify-items-center">
              <div className="col-start-2 row-start-1 flex justify-center">
                {renderMainCard(4, smCardW, { text: "成果目標", toneClass: "pill-jade" })}
              </div>
              <div className="col-start-1 row-start-2 flex justify-center">
                {renderMainCard(1, smCardW, { text: "眼前阻力", toneClass: "pill-cinnabar" })}
              </div>
              <div className="col-start-2 row-start-2 flex justify-center">
                {renderMainCard(3, smCardW, { text: "破局策略", toneClass: "pill-gold" })}
              </div>
              <div className="col-start-3 row-start-2 flex justify-center">
                {renderMainCard(2, smCardW, { text: "可用資源", toneClass: "pill-indigo" })}
              </div>
              <div className="col-start-2 row-start-3 flex justify-center">
                {renderMainCard(0, smCardW, {
                  text: "現實底盤",
                  toneClass: "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]",
                })}
              </div>
            </div>
          </div>
          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 5. Moon Cycle (4 cards) — 4-Phase Lunar Diamond Orbit
    // Top: #3 滿月顯化 | Left: #2 上弦推進 | Right: #4 下弦釋放 | Bottom: #1 新月播種
    if (result.spreadId === "moon_cycle" && result.cards.length >= 4) {
      return (
        <div className="space-y-4">
          <div className="relative max-w-[580px] mx-auto py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 sm:inset-16 rounded-full border border-dashed border-[var(--accent-gold)]/35"
            />
            <div className="relative grid grid-cols-3 gap-2 sm:gap-4 items-center justify-items-center">
              <div className="col-start-2 row-start-1 flex justify-center">
                {renderMainCard(2, smCardW, { text: "滿月高峰", toneClass: "pill-gold" })}
              </div>
              <div className="col-start-1 row-start-2 flex justify-center">
                {renderMainCard(1, smCardW, { text: "上弦推進", toneClass: "pill-jade" })}
              </div>
              <div className="col-start-2 row-start-2 flex flex-col items-center justify-center text-center px-1">
                <span className="text-[11.5px] font-serif-editorial font-bold tone-gold">
                  月相循環
                </span>
                <span className="text-[11.5px] text-[var(--text-muted)]">
                  #1 ➔ #2 ➔ #3 ➔ #4
                </span>
              </div>
              <div className="col-start-3 row-start-2 flex justify-center">
                {renderMainCard(3, smCardW, { text: "下弦釋放", toneClass: "pill-indigo" })}
              </div>
              <div className="col-start-2 row-start-3 flex justify-center">
                {renderMainCard(0, smCardW, { text: "新月起點", toneClass: "pill-cinnabar" })}
              </div>
            </div>
          </div>
          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 6. Shadow Work — Authentic 5-Card Jungian Psyche Quincunx (榮格心靈牌陣・22大牌) + 4-card legacy fallback
    // Top-left: #1 人格面具 | Top-right: #2 陰影 | Dead center: #5 現階段心靈目標
    // Bottom-left: #4 智慧老人指引 | Bottom-right: #3 阿尼瑪／阿尼姆斯
    if (result.spreadId === "shadow_work" && result.cards.length >= 5) {
      const jungW = "w-[118px] sm:w-[138px] md:w-[150px]";
      return (
        <div className="space-y-4">
          {/* Desktop / Tablet: 4-Corner + Dead-Center Quincunx */}
          <div className="hidden sm:block relative max-w-[680px] mx-auto py-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 640 440"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
            >
              <line
                x1="120"
                y1="95"
                x2="520"
                y2="345"
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              <line
                x1="520"
                y1="95"
                x2="120"
                y2="345"
                stroke="var(--accent-indigo)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
            </svg>
            <div className="relative grid grid-cols-3 grid-rows-2 gap-x-4 gap-y-5 items-center justify-items-center">
              <div className="col-start-1 row-start-1 flex justify-center">
                {renderMainCard(0, jungW, { text: "表層面具", toneClass: "pill-gold" })}
              </div>
              <div className="col-start-3 row-start-1 flex justify-center">
                {renderMainCard(1, jungW, { text: "壓抑陰影", toneClass: "pill-cinnabar" })}
              </div>
              <div className="col-start-2 row-start-1 row-span-2 flex justify-center self-center">
                {renderMainCard(4, jungW, { text: "核心目標", toneClass: "pill-jade" })}
              </div>
              <div className="col-start-1 row-start-2 flex justify-center">
                {renderMainCard(3, jungW, { text: "智慧指引", toneClass: "pill-gold" })}
              </div>
              <div className="col-start-3 row-start-2 flex justify-center">
                {renderMainCard(2, jungW, { text: "內在原型", toneClass: "pill-indigo" })}
              </div>
            </div>
          </div>

          {/* Mobile: Symmetrical 2-1-2 Quincunx */}
          <div className="sm:hidden space-y-3 max-w-[360px] mx-auto">
            <div className="grid grid-cols-2 gap-3 justify-items-center">
              {renderMainCard(0, "w-[130px]", { text: "表層面具", toneClass: "pill-gold" })}
              {renderMainCard(1, "w-[130px]", { text: "壓抑陰影", toneClass: "pill-cinnabar" })}
            </div>
            <div className="flex justify-center">
              {renderMainCard(4, "w-[136px]", { text: "核心目標", toneClass: "pill-jade" })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center">
              {renderMainCard(3, "w-[130px]", { text: "智慧指引", toneClass: "pill-gold" })}
              {renderMainCard(2, "w-[130px]", { text: "內在原型", toneClass: "pill-indigo" })}
            </div>
          </div>

          <div className="max-w-[740px] mx-auto surface-elevated rounded-[3px] px-3.5 py-2 border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-muted)] leading-relaxed flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-bold tone-gold">解牌規則</span>
            <span>22 張大阿爾克納・分正逆位 · 正逆位／大小牌配比／靈數／牌面互動皆不看 · 牌面相似點可看</span>
            <span>完全聚焦探索內心世界</span>
          </div>

          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    if (result.spreadId === "shadow_work" && result.cards.length === 4) {
      return (
        <div className="space-y-4">
          <div className="max-w-[560px] mx-auto py-2 space-y-4">
            <div className="flex justify-center">
              {renderMainCard(0, smCardW, { text: "表層意識", toneClass: "pill-gold" })}
            </div>
            <div className="flex flex-wrap items-start justify-center gap-4 sm:gap-10">
              {renderMainCard(1, smCardW, { text: "內在陰影", toneClass: "pill-cinnabar" })}
              {renderMainCard(2, smCardW, { text: "隱藏金礦", toneClass: "pill-indigo" })}
            </div>
            <div className="flex justify-center pt-1">
              {renderMainCard(3, smCardW, { text: "整合出口", toneClass: "pill-jade" })}
            </div>
          </div>
          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 7. Horseshoe Spread (7 cards) — Authentic U-Shaped Horseshoe Arc
    // Left arm down: #1, #2, #3 -> Bottom center apex: #4 -> Right arm up: #5, #6, #7
    if (result.spreadId === "horseshoe" && result.cards.length >= 7) {
      const horseshoeCardW = "w-[104px] sm:w-[116px] lg:w-[126px]";
      return (
        <div className="space-y-4">
          {/* Desktop/Tablet: Authentic 7-Card U-Arc */}
          <div className="hidden md:block relative max-w-[960px] mx-auto py-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 900 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
            >
              <path
                d="M 70 70 Q 170 280 450 285 Q 730 280 830 70"
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>
            <div className="relative grid grid-cols-7 gap-2 items-start justify-items-center">
              <div className="pt-0">{renderMainCard(0, horseshoeCardW)}</div>
              <div className="pt-8">{renderMainCard(1, horseshoeCardW)}</div>
              <div className="pt-16">{renderMainCard(2, horseshoeCardW)}</div>
              <div className="pt-22">
                {renderMainCard(3, horseshoeCardW, { text: "U 底轉折", toneClass: "pill-cinnabar" })}
              </div>
              <div className="pt-16">{renderMainCard(4, horseshoeCardW)}</div>
              <div className="pt-8">{renderMainCard(5, horseshoeCardW)}</div>
              <div className="pt-0">
                {renderMainCard(6, horseshoeCardW, { text: "最終走向", toneClass: "pill-jade" })}
              </div>
            </div>
          </div>

          {/* Mobile: Symmetrical U-Arc (Left arm vs Right arm + Centered #4 bottom apex) */}
          <div className="md:hidden space-y-3 max-w-[380px] mx-auto">
            <div className="grid grid-cols-2 gap-3 justify-items-center">
              {renderMainCard(0, "w-[128px]")}
              {renderMainCard(6, "w-[128px]", { text: "最終走向", toneClass: "pill-jade" })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center px-3">
              {renderMainCard(1, "w-[124px]")}
              {renderMainCard(5, "w-[124px]")}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center px-6">
              {renderMainCard(2, "w-[120px]")}
              {renderMainCard(4, "w-[120px]")}
            </div>
            <div className="flex justify-center">
              {renderMainCard(3, "w-[128px]", { text: "U 底轉折", toneClass: "pill-cinnabar" })}
            </div>
          </div>

          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    // 8. Celtic Cross (10 cards) — Authentic Left 6-Card Cross + Right Vertical 1-Column Staff (#10 top -> #7 bottom)
    if (result.spreadId === "celtic_cross" && result.cards.length >= 10) {
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Left: 6-Card Celtic Cross Nexus (#1-#6) */}
            <div className="lg:col-span-9 space-y-2">
              <div className="text-[11.5px] font-bold text-[var(--text-muted)] text-center">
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
                  <div className="col-start-2 row-start-2 flex flex-col sm:flex-row items-center justify-center gap-2 p-1.5 rounded-[3px] surface-elevated/75 border border-[var(--accent-gold)]/40">
                    {renderMainCard(0, "w-[96px] sm:w-[112px]")}
                    {renderMainCard(1, "w-[96px] sm:w-[112px]", {
                      text: "橫跨考驗 ✕",
                      toneClass: "pill-cinnabar",
                    })}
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

            {/* Right: Authentic Vertical 1-Column Staff (#10 top -> #7 bottom on desktop) */}
            <div className="lg:col-span-3 space-y-2 lg:border-l lg:border-[var(--border-subtle)]/70 lg:pl-4">
              <div className="text-[11.5px] font-bold text-[var(--text-muted)] text-center">
                右側・權杖縱軸（由下而上 #7 ➔ #10）
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2.5 justify-items-center">
                {renderMainCard(9, "w-[106px] sm:w-[118px]", {
                  text: "終局歸宿",
                  toneClass: "pill-jade",
                })}
                {renderMainCard(8, "w-[106px] sm:w-[118px]")}
                {renderMainCard(7, "w-[106px] sm:w-[118px]")}
                {renderMainCard(6, "w-[106px] sm:w-[118px]")}
              </div>
            </div>
          </div>
          {renderClarifierCardsAndSlot(false)}
        </div>
      );
    }

    return null;
  };

  return (
    <>
      {/* Sacred Tarot Table */}
      <section className="antique-frame tarot-altar-glow rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2 flex-wrap">
              <span>{result.spreadName}</span>
              {formationBadge && (
                <span className="text-xs font-sans px-2 py-0.5 rounded-full pill-indigo font-bold">
                  {useAuthenticFormation || !supportsAuthenticFormation
                    ? formationBadge
                    : "橫排檢視"}
                </span>
              )}
              {allFlipped && (
                <>
                  <span
                    className={`text-[11.5px] font-sans px-2.5 py-0.5 rounded-full font-bold ${tendencyPill}`}
                  >
                    總勢：{result.overallTendency}
                  </span>
                  {result.energyMotto && (
                    <span className="text-[11.5px] font-serif-editorial px-2.5 py-0.5 rounded-full seal-stamp font-bold tracking-widest">
                      {result.energyMotto}
                    </span>
                  )}
                </>
              )}
            </h4>
            <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
              問事：{result.question} ｜ {result.castTime}
              {result.seed && (
                <span className="ml-1.5 font-mono text-xs opacity-80">
                  · Seed #{result.seed}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-wrap">
            {supportsAuthenticFormation && (
              <button
                type="button"
                onClick={() =>
                  setLayoutMode((m) => (m === "authentic" ? "linear" : "authentic"))
                }
                className="text-xs px-2.5 py-1.5 rounded-[3px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold flex items-center gap-1 cursor-pointer active:scale-95"
                title="切換實景牌陣與橫向一字排開檢視"
              >
                {layoutMode === "authentic" ? (
                  <>
                    <Rows3 className="w-3.5 h-3.5" />
                    橫排檢視
                  </>
                ) : (
                  <>
                    <LayoutGrid className="w-3.5 h-3.5" />
                    實景排陣
                  </>
                )}
              </button>
            )}

            {!allFlipped ? (
              <button
                type="button"
                onClick={() => onRevealAll(result.cards.length)}
                className="text-xs px-3.5 py-2 rounded-[3px] btn-imperial font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Eye className="w-3.5 h-3.5" />
                一鍵逐張翻開 ({flippedIndices.length}/{result.cards.length})
              </button>
            ) : (
              <button
                type="button"
                onClick={onReshuffle}
                className="text-xs px-3 py-1.5 rounded-[3px] pill-gold font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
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
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-bold transition-all cursor-pointer border active:scale-95 ${
                      isSel
                        ? "btn-imperial border-transparent"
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
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-bold transition-all cursor-pointer border active:scale-95 ${
                      isSel ? "btn-imperial border-transparent" : "pill-cinnabar"
                    }`}
                  >
                    ✦ 補牌#{cl.clarifierIndex} · {cl.name}
                  </button>
                );
              })}
            </div>

            {!useAuthenticFormation && result.cards.length + drawnClarifiers.length >= 3 && (
              <div className="hidden sm:flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onScrollRail(-1)}
                  aria-label="向左捲動牌陣"
                  className="w-7 h-7 rounded-[4px] surface-elevated hover:border-[var(--border-strong)] flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onScrollRail(1)}
                  aria-label="向右捲動牌陣"
                  className="w-7 h-7 rounded-[4px] surface-elevated hover:border-[var(--border-strong)] flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Spread Table Stage: Authentic Real-World Formation OR Linear Rail */}
        <div className="space-y-3">
          {useAuthenticFormation ? (
            renderAuthenticSpreadStage()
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
              {result.cards.map((_, idx) => (
                <React.Fragment key={`rail-${idx}`}>
                  {renderMainCard(idx)}
                  {result.spreadId === "three_time" && idx < result.cards.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:flex items-center justify-center self-center text-[var(--accent-gold)]/75 font-bold text-lg shrink-0 select-none"
                    >
                      ➔
                    </div>
                  )}
                </React.Fragment>
              ))}
              {renderClarifierCardsAndSlot(true)}
            </div>
          )}

          {!useAuthenticFormation && totalRailItems >= 3 && (
            <div className="text-xs text-center text-[var(--text-muted)] xl:hidden">
              ← 左右橫向滑動檢視全部 {result.cards.length} 張主牌
              {drawnClarifiers.length > 0 ? `＋${drawnClarifiers.length} 張補牌` : ""}
              {showAddClarifierSlot ? "＋補牌建議位" : ""} →
            </div>
          )}

          {allFlipped && result.cards.length > 1 && (
            <div className="hidden sm:block text-xs text-center text-[var(--text-muted)]/85">
              小提示：可用鍵盤方向鍵 ← / → 快速切換檢視各牌位解讀
            </div>
          )}

          {/* Compact Clarifier Target Picker & Guidance Bar */}
          {allFlipped && result.clarifierPool && result.clarifierPool.length > 0 && (
            <div className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      result.clarifierRecommendation?.recommended
                        ? "pill-cinnabar"
                        : "pill-jade"
                    }`}
                  >
                    {result.clarifierRecommendation?.urgency || "剩餘牌堆補牌指引"}
                  </span>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    {result.clarifierRecommendation?.reason}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold tone-gold shrink-0">
                  {drawnClarifiers.length >= 1
                    ? "已補 1/1 張（達單張上限）"
                    : "最多限補 1 張（0/1）"}
                </span>
              </div>

              {remainingClarifiers > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1.5 border-t border-[var(--border-subtle)]/70">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-1 py-0.5">
                    <span className="text-[11.5px] font-bold text-[var(--text-muted)] shrink-0">
                      補牌目標：
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeClarifierTarget(0)}
                      className={`shrink-0 text-[11.5px] px-2.5 py-1 rounded-full font-bold cursor-pointer border transition-colors ${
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
                        className={`shrink-0 text-[11.5px] px-2.5 py-1 rounded-full font-semibold cursor-pointer border transition-colors ${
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
                    className="shrink-0 text-xs px-3 py-1.5 rounded-[3px] btn-imperial font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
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
        <section className="antique-frame rounded-[3px] p-4 sm:p-5 space-y-4 animate-scroll-reveal">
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
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full pill-cinnabar text-[11.5px] font-mono font-bold">
                  A
                </span>
                {liveChoiceComparison.optionALabel} · {liveChoiceComparison.optionAScore} 分
              </span>
              <span className="tone-indigo inline-flex items-center gap-1.5">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full pill-indigo text-[11.5px] font-mono font-bold">
                  B
                </span>
                {liveChoiceComparison.optionBLabel} · {liveChoiceComparison.optionBScore} 分
              </span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div
                className="h-full bg-[var(--wuxing-fire)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
              <div className="h-full bg-[var(--wuxing-water)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex-1" />
            </div>
          </div>

          {/* Side-by-side Option A & Option B Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="surface-elevated rounded-[3px] p-3.5 border border-[var(--accent-cinnabar)]/30 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-serif-editorial font-bold text-sm tone-cinnabar inline-flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full pill-cinnabar text-[11.5px] font-mono font-bold">
                    A
                  </span>
                  {liveChoiceComparison.optionALabel}
                </div>
                {remainingClarifiers > 0 && (
                  <button
                    type="button"
                    onClick={() => onDrawClarifier(2)}
                    className="text-xs px-2 py-0.5 rounded-full pill-cinnabar font-bold cursor-pointer hover:opacity-90 active:scale-95"
                  >
                    ＋ 補抽選項 A
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {liveChoiceComparison.optionATags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11.5px] px-2 py-0.5 rounded-full pill-gold font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-[var(--text-main)]/90 leading-relaxed">
                {liveChoiceComparison.optionASummary}
              </p>
            </div>

            <div className="surface-elevated rounded-[3px] p-3.5 border border-[var(--accent-indigo)]/30 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-serif-editorial font-bold text-sm tone-indigo inline-flex items-center gap-1.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full pill-indigo text-[11.5px] font-mono font-bold">
                    B
                  </span>
                  {liveChoiceComparison.optionBLabel}
                </div>
                {remainingClarifiers > 0 && (
                  <button
                    type="button"
                    onClick={() => onDrawClarifier(3)}
                    className="text-xs px-2 py-0.5 rounded-full pill-indigo font-bold cursor-pointer hover:opacity-90 active:scale-95"
                  >
                    ＋ 補抽選項 B
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {liveChoiceComparison.optionBTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11.5px] px-2 py-0.5 rounded-full pill-gold font-semibold"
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

          <div className="text-xs leading-relaxed px-3.5 py-2.5 rounded-[3px] surface-card border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[var(--text-main)]/92 flex-1 min-w-[220px]">
              <strong className="tone-gold">✦ 綜合裁決與補牌建議：</strong>
              {liveChoiceComparison.tieBreakAdvice}
            </span>
            {remainingClarifiers > 0 && (
              <button
                type="button"
                onClick={() => onDrawClarifier(0)}
                className="text-xs px-3 py-1.5 rounded-[3px] pill-gold font-bold cursor-pointer shrink-0 active:scale-95"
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
