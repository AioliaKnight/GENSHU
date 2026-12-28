"use client";

import React from "react";
import { BookOpen, Compass, Layers } from "lucide-react";
import { getTarotArtworkPath } from "@/lib/data/tarot78DB";
import type {
  DrawnTarotCard,
  TarotFullSpreadReading,
  TarotPositionReading,
} from "@/lib/types";
import { EL_PILL } from "./tarotHelpers";

export interface TarotFullSpreadReadingCardProps {
  spreadName: string;
  cards: DrawnTarotCard[];
  positionReadings: TarotPositionReading[];
  fullSpreadReading: TarotFullSpreadReading;
  selectedCardIdx: number;
  onSelectCard: (idx: number) => void;
}

export function TarotFullSpreadReadingCard({
  spreadName,
  cards,
  positionReadings,
  fullSpreadReading,
  selectedCardIdx,
  onSelectCard,
}: TarotFullSpreadReadingCardProps) {
  return (
    <div className="space-y-4">
      {/* 1. Whole-Spread Structural Synthesis (全牌陣結構整合解盤) */}
      <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 flex-wrap">
            <Compass className="w-4 h-4 tone-gold shrink-0" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {fullSpreadReading.spreadArchitectureTitle}
            </h3>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-semibold">
            全陣 {cards.length} 牌整合解盤
          </span>
        </div>

        <p className="text-[13px] sm:text-sm leading-[1.85] text-[var(--text-main)]/95">
          {fullSpreadReading.openingOverview}
        </p>

        {fullSpreadReading.structuralSections.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {fullSpreadReading.structuralSections.map((sec, sIdx) => (
              <div
                key={sIdx}
                className={`surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2 ${
                  fullSpreadReading.structuralSections.length === 1 ||
                  (fullSpreadReading.structuralSections.length === 3 && sIdx === 2)
                    ? "lg:col-span-2"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="font-semibold text-xs sm:text-[13px] tone-cinnabar">
                    {sec.title}
                  </div>
                  <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold shrink-0">
                    {sec.badge}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {sec.cardRefs.map((ref) => (
                    <span
                      key={ref}
                      className="text-[length:var(--type-meta)] px-2 py-0.5 rounded surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
                <p className="text-[13px] sm:text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
                  {sec.narrative}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-xl px-3.5 py-2.5 surface-elevated border-l-3 border-[var(--accent-gold)] text-[13px] sm:text-[12.5px] leading-[1.8] text-[var(--text-main)]">
          <strong className="tone-gold mr-1">▸ 全陣收束總結：</strong>
          {fullSpreadReading.closingSynthesis}
        </div>
      </div>

      {/* 2. All Positions Position-by-Position Walkthrough (全牌陣逐位牌義總覽) */}
      <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 flex-wrap">
            <Layers className="w-4 h-4 tone-indigo shrink-0" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              全牌陣逐位牌義總覽（{spreadName}）
            </h3>
          </div>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            點擊任一牌位可切換上方詳細鑑賞
          </span>
        </div>

        <div className="space-y-2.5">
          {cards.map((card, idx) => {
            const pr = card.positionReading || positionReadings[idx];
            const isSelected = selectedCardIdx === idx;
            return (
              <div
                key={`${card.cardId}-${card.positionIndex}`}
                className={`rounded-xl p-3 sm:p-3.5 border transition-colors ${
                  isSelected
                    ? "surface-elevated border-[var(--accent-gold)]/75"
                    : "surface-elevated/70 border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/45"
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCard(idx)}
                    className="w-14 sm:w-16 aspect-[100/171] rounded-lg overflow-hidden bg-[#0e0d0b] shrink-0 cursor-pointer relative group"
                    title={`聚焦第 ${card.positionIndex} 位：${card.name}`}
                  >
                    <img
                      src={getTarotArtworkPath(card.cardId)}
                      alt={card.name}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform ${
                        card.isReversed ? "rotate-180" : ""
                      }`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded seal-stamp font-mono text-[length:var(--type-meta)] font-semibold">
                          #{card.positionIndex}
                        </span>
                        <span className="font-serif-editorial font-semibold text-xs sm:text-sm text-[var(--text-main)]">
                          {card.positionLabel}：{card.roman}. {card.name}（
                          {card.isReversed ? "逆位" : "正位"}）
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full font-semibold ${EL_PILL[card.element]}`}
                        >
                          {card.element}象
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectCard(idx)}
                          className={`text-xs px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                            isSelected
                              ? "pill-gold"
                              : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          {isSelected ? "目前檢視中" : "單牌深讀"}
                        </button>
                      </div>
                    </div>

                    {pr ? (
                      <>
                        <div className="text-xs font-semibold tone-cinnabar leading-snug">
                          {pr.positionHeadline}
                        </div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                          {pr.contextualMeaning}
                        </p>
                        {pr.axisContextNote && (
                          <div className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                            <span className="font-semibold tone-indigo">軸線對位：</span>
                            {pr.axisContextNote}
                          </div>
                        )}
                        <div className="text-[13px] tone-jade font-semibold leading-[1.8]">
                          ▸ {pr.positionActionTip}
                        </div>
                      </>
                    ) : (
                      <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                        {card.interpretation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-1 flex items-center gap-1.5 text-[length:var(--type-meta)] text-[var(--text-muted)]">
          <BookOpen className="w-3.5 h-3.5 shrink-0 tone-gold" />
          <span>
            上方「單牌詳情」可進一步檢視每張牌的偉特原典、視線物品互動與卡巴拉生命之樹路徑。
          </span>
        </div>
      </div>
    </div>
  );
}
