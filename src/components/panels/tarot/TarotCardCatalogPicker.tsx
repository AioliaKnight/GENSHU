"use client";

import React, { useMemo, useState } from "react";
import { getTarotArtworkPath, type TarotCardDef } from "@/lib/data/tarot78DB";
import {
  ALL_SUB_TABS,
  filterAndGroupTarotCards,
  MAJOR_SUB_TABS,
  MINOR_SUB_TABS,
  normalizeTarotSearchQuery,
  TAROT_SUIT_TABS,
  type TarotAllSubFilter,
  type TarotMajorSubGroup,
  type TarotMinorSubGroup,
  type TarotPickerSuitTab,
} from "./tarotPickerHelpers";
import { RotateCw, Search, X } from "lucide-react";

export interface TarotCardCatalogPickerProps {
  onSelectCard: (card: TarotCardDef, isReversed: boolean) => void;
  /** Map of cardId -> badge label (e.g. "#1" or "已選") for cards already assigned */
  assignedBadges?: Record<string, string>;
  /** Card ID currently highlighted in the focused slot */
  activeCardId?: string | null;
  /** Controlled or uncontrolled default orientation before picking */
  defaultReversed?: boolean;
  onChangeDefaultReversed?: (next: boolean) => void;
  /** Optional max height class for the scrollable card grid */
  gridMaxHeightClass?: string;
  /** Compact mode for narrower containers */
  compact?: boolean;
  /** Optional helper hint shown above the grid */
  actionHint?: string;
}

export function TarotCardCatalogPicker({
  onSelectCard,
  assignedBadges = {},
  activeCardId = null,
  defaultReversed,
  onChangeDefaultReversed,
  gridMaxHeightClass = "max-h-[44dvh]",
  compact = false,
  actionHint,
}: TarotCardCatalogPickerProps) {
  const [query, setQuery] = useState("");
  const [suitTab, setSuitTab] = useState<TarotPickerSuitTab>("major");
  const [majorSub, setMajorSub] = useState<TarotMajorSubGroup>("all");
  const [minorSub, setMinorSub] = useState<TarotMinorSubGroup>("all");
  const [allSub, setAllSub] = useState<TarotAllSubFilter>("all");
  const [internalReversed, setInternalReversed] = useState(false);

  const pickReversed = defaultReversed ?? internalReversed;
  const setPickReversed = onChangeDefaultReversed ?? setInternalReversed;

  const hasQuery = normalizeTarotSearchQuery(query).length > 0;

  const sections = useMemo(
    () =>
      filterAndGroupTarotCards({
        query,
        suitTab,
        majorSub,
        minorSub,
        allSub,
      }),
    [query, suitTab, majorSub, minorSub, allSub]
  );

  const totalVisible = useMemo(
    () => sections.reduce((sum, s) => sum + s.cards.length, 0),
    [sections]
  );

  const handleSuitChange = (next: TarotPickerSuitTab) => {
    setSuitTab(next);
    setMajorSub("all");
    setMinorSub("all");
    setAllSub("all");
  };

  return (
    <div className="space-y-2.5">
      {/* Search + Pre-pick Orientation Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="快搜：牌名、編號、花色或簡稱（如 權杖3、聖杯騎、星幣、17、Star）"
            aria-label="搜尋 78 張塔羅牌"
            className="w-full h-9 pl-8 pr-8 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-base sm:text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-gold)] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="清除搜尋字詞"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Pre-pick Upright / Reversed toggle */}
        <div
          className="inline-flex items-center p-0.5 rounded-[4px] segmented-track gap-0.5 shrink-0 self-start sm:self-auto"
          role="group"
          aria-label="入牌預設正逆位"
        >
          <button
            type="button"
            onClick={() => setPickReversed(false)}
            className={`px-2.5 py-1 rounded-[3px] text-[length:var(--type-meta)] font-medium cursor-pointer transition-colors touch-manipulation ${
              !pickReversed
                ? "pill-jade"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            預設正位
          </button>
          <button
            type="button"
            onClick={() => setPickReversed(true)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] text-[length:var(--type-meta)] font-medium cursor-pointer transition-colors touch-manipulation ${
              pickReversed
                ? "pill-cinnabar"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <RotateCw className="w-3 h-3" />
            預設逆位
          </button>
        </div>
      </div>

      {/* 5+1 Suit Category Tabs (flex-wrap, zero hidden scroll) */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="塔羅牌組分類">
        {TAROT_SUIT_TABS.map((tab) => {
          const active = suitTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSuitChange(tab.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] text-xs font-medium border cursor-pointer transition-colors touch-manipulation ${
                active
                  ? "btn-imperial border-transparent"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[length:var(--type-meta)] font-mono ${
                  active ? "opacity-85" : "text-[var(--text-muted)]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Contextual Secondary Sub-Group Filter Row */}
      {!hasQuery && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {suitTab === "major" &&
              MAJOR_SUB_TABS.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setMajorSub(sub.id)}
                  className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] border cursor-pointer transition-colors touch-manipulation ${
                    majorSub === sub.id
                      ? "pill-gold border-[var(--accent-gold)]/55 font-medium"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {sub.label}
                </button>
              ))}

            {suitTab !== "major" &&
              suitTab !== "all" &&
              MINOR_SUB_TABS.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setMinorSub(sub.id)}
                  className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] border cursor-pointer transition-colors touch-manipulation ${
                    minorSub === sub.id
                      ? "pill-gold border-[var(--accent-gold)]/55 font-medium"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {sub.label}
                </button>
              ))}

            {suitTab === "all" &&
              ALL_SUB_TABS.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setAllSub(sub.id)}
                  className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] border cursor-pointer transition-colors touch-manipulation ${
                    allSub === sub.id
                      ? "pill-gold border-[var(--accent-gold)]/55 font-medium"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
          </div>

          {actionHint && (
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{actionHint}</span>
          )}
        </div>
      )}

      {hasQuery && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)] text-[var(--text-muted)]">
          <span>
            找到 <strong className="text-[var(--text-main)]">{totalVisible}</strong> 張符合「{query.trim()}」的牌面
            {suitTab !== "all" && sections.some((s) => s.cards.some((c) => c.suit !== suitTab))
              ? "（已自動跨全 78 張展開）"
              : ""}
          </span>
          {actionHint && <span>{actionHint}</span>}
        </div>
      )}

      {/* Grouped Visual Card Grid */}
      <div className={`${gridMaxHeightClass} overflow-y-auto overscroll-contain pr-1 space-y-3`}>
        {sections.map((section) => (
          <div key={section.key} className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2 pb-1 border-b border-[var(--border-subtle)]/75">
              <strong className="text-xs font-serif-editorial text-[var(--text-main)]">
                {section.label}
              </strong>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{section.subtitle}</span>
            </div>

            <div
              className={
                compact
                  ? "grid grid-cols-2 sm:grid-cols-3 gap-1.5"
                  : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5"
              }
            >
              {section.cards.map((card) => {
                const badge = assignedBadges[card.id];
                const isActive = activeCardId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onSelectCard(card, pickReversed)}
                    className={`relative flex items-center gap-2 rounded-[3px] p-1.5 border text-left cursor-pointer transition-colors touch-manipulation ${
                      isActive
                        ? "surface-card border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-cinnabar)]/35"
                        : badge
                        ? "surface-card border-[var(--accent-gold)]/70"
                        : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                    }`}
                  >
                    <img
                      src={getTarotArtworkPath(card.id)}
                      alt={card.name}
                      loading="lazy"
                      className={`w-8 aspect-[100/171] rounded-[2px] object-cover shrink-0 bg-[var(--bg-reading-well)] transition-transform duration-200 ${
                        pickReversed ? "rotate-180" : ""
                      }`}
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1 min-w-0">
                        <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                          {card.roman}
                        </span>
                        <strong className="text-xs text-[var(--text-main)] truncate">
                          {card.name}
                        </strong>
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                        {card.suit === "major" ? card.nameEn : `${card.element} · ${card.nameEn}`}
                      </div>
                    </div>
                    {badge && (
                      <span className="shrink-0 text-[length:var(--type-meta)] font-mono px-1.5 py-0.5 rounded-[3px] pill-gold">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {sections.length === 0 && (
          <div className="reading-well rounded-[3px] p-5 text-center space-y-2">
            <p className="text-xs text-[var(--text-secondary)]">
              查無符合「{query.trim()}」的塔羅牌面
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSuitTab("all");
              }}
              className="px-3 py-1 rounded-[3px] surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-main)] cursor-pointer"
            >
              重設搜尋並瀏覽全 78 張
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
