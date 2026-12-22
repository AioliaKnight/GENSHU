"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import {
  getTarotArtworkPath,
  TAROT_78_DECK,
  type TarotCardDef,
} from "@/lib/data/tarot78DB";
import { TAROT_SPREADS } from "@/lib/engines/tarotEngine";
import type { TarotSpreadId } from "@/lib/types";
import { TarotCardCatalogPicker } from "./TarotCardCatalogPicker";
import { Check, Hand, LayoutGrid, RotateCcw, RotateCw, Trash2 } from "lucide-react";

export interface ManualTarotSlot {
  cardId: string;
  isReversed: boolean;
}

interface TarotPhysicalDeckModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spreadId: TarotSpreadId;
  onSelectSpread: (nextSpreadId: TarotSpreadId) => void;
  spreadName: string;
  spreadSubtitle?: string;
  positions: { label: string; role: string }[];
  questionValue: string;
  questionPlaceholder: string;
  onChangeQuestion: (nextQuestion: string) => void;
  manualSlots: ManualTarotSlot[];
  onChangeSlots: React.Dispatch<React.SetStateAction<ManualTarotSlot[]>>;
  submitting: boolean;
  onSubmit: () => void;
}

const CARD_BY_ID = new Map<string, TarotCardDef>(
  TAROT_78_DECK.map((c) => [c.id, c])
);

export function TarotPhysicalDeckModal({
  open,
  onOpenChange,
  spreadId,
  onSelectSpread,
  spreadName,
  spreadSubtitle,
  positions,
  questionValue,
  questionPlaceholder,
  onChangeQuestion,
  manualSlots,
  onChangeSlots,
  submitting,
  onSubmit,
}: TarotPhysicalDeckModalProps) {
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);
  const [defaultReversed, setDefaultReversed] = useState(false);

  // Reset focus to the first unassigned slot whenever the modal opens or spread changes
  useEffect(() => {
    if (!open) return;
    const firstEmpty = positions.findIndex((_, i) => !manualSlots[i]?.cardId);
    setActiveSlotIdx(firstEmpty !== -1 ? firstEmpty : 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, spreadId, positions.length]);

  useEffect(() => {
    if (!open) return;
    setDefaultReversed(false);
  }, [open]);

  const normalizedSlots = useMemo(
    () =>
      positions.map((_, i) => ({
        cardId: manualSlots[i]?.cardId || "",
        isReversed: manualSlots[i]?.isReversed ?? false,
      })),
    [positions, manualSlots]
  );

  const filledCount = useMemo(
    () => normalizedSlots.filter((s) => Boolean(s.cardId)).length,
    [normalizedSlots]
  );

  const allFilled = filledCount === positions.length && positions.length > 0;

  const assignedBadges = useMemo(() => {
    const map: Record<string, string> = {};
    normalizedSlots.forEach((slot, idx) => {
      if (slot.cardId) {
        map[slot.cardId] = `#${idx + 1}`;
      }
    });
    return map;
  }, [normalizedSlots]);

  const activeSlot = normalizedSlots[activeSlotIdx] || { cardId: "", isReversed: false };
  const activePos = positions[activeSlotIdx];

  const handleSelectCard = (card: TarotCardDef, isReversed: boolean) => {
    const nextSlots = normalizedSlots.map((s) => ({ ...s }));
    const existingIdx = nextSlots.findIndex(
      (s, idx) => idx !== activeSlotIdx && s.cardId === card.id
    );

    if (existingIdx !== -1) {
      // Swap cleanly so physical deck spreads never contain duplicate cards
      const displaced = nextSlots[activeSlotIdx];
      nextSlots[existingIdx] = displaced.cardId
        ? { cardId: displaced.cardId, isReversed: displaced.isReversed }
        : { cardId: "", isReversed: false };
    }

    nextSlots[activeSlotIdx] = { cardId: card.id, isReversed };
    onChangeSlots(nextSlots);

    // Advance automatically to the next empty slot (wrapping around), or step forward by 1
    const nextEmptyAfter = nextSlots.findIndex(
      (s, idx) => idx > activeSlotIdx && !s.cardId
    );
    if (nextEmptyAfter !== -1) {
      setActiveSlotIdx(nextEmptyAfter);
      return;
    }
    const anyEmpty = nextSlots.findIndex((s) => !s.cardId);
    if (anyEmpty !== -1) {
      setActiveSlotIdx(anyEmpty);
      return;
    }
    if (activeSlotIdx < positions.length - 1) {
      setActiveSlotIdx(activeSlotIdx + 1);
    }
  };

  const handleToggleSlotReverse = (idx: number) => {
    onChangeSlots(
      normalizedSlots.map((s, i) =>
        i === idx ? { ...s, isReversed: !s.isReversed } : s
      )
    );
  };

  const handleClearSlot = (idx: number) => {
    onChangeSlots(
      normalizedSlots.map((s, i) =>
        i === idx ? { cardId: "", isReversed: false } : s
      )
    );
    setActiveSlotIdx(idx);
  };

  const handleClearAll = () => {
    onChangeSlots(positions.map(() => ({ cardId: "", isReversed: false })));
    setActiveSlotIdx(0);
  };

  const remaining = Math.max(0, positions.length - filledCount);

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`實體牌入陣 · ${spreadName.split("（")[0]}`}
      description="先選擇對應實體牌陣，再依牌組分類或快搜點選牌面，自動入陣並跳往下一空位"
      icon={<Hand className="w-4 h-4" />}
      maxWidthClass="sm:max-w-4xl"
      contentClassName="max-h-[92dvh]"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <span>
              入陣進度：
              <strong className={allFilled ? "tone-jade" : "tone-gold"}>
                {filledCount} / {positions.length} 張
              </strong>
            </span>
            {filledCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-[3px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)] text-[11.5px] text-[var(--text-secondary)] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                清空重選
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="px-4 py-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] font-medium cursor-pointer"
            >
              取消
            </button>
            <button
              type="button"
              disabled={submitting || !allFilled}
              onClick={onSubmit}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[3px] btn-imperial font-medium cursor-pointer disabled:opacity-50"
            >
              {allFilled && !submitting && <Check className="w-3.5 h-3.5" />}
              <span>
                {submitting
                  ? "解析牌局中…"
                  : allFilled
                  ? "提交實體牌陣・立即解讀"
                  : `尚缺 ${remaining} 張牌未入陣`}
              </span>
            </button>
          </div>
        </div>
      }
    >
      <div className="p-4 sm:p-5 space-y-3.5 text-xs">
        {/* Step 1: Spread Formation Selector (all 10 classic spreads) */}
        <div className="surface-elevated rounded-[3px] p-3 border border-[var(--border-subtle)] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-xs font-serif-editorial text-[var(--text-main)] inline-flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5 tone-gold" />
              一、選擇實體牌陣型（切換時會保留已選牌面）
            </strong>
            <span className="text-[11.5px] text-[var(--text-muted)]">
              共 {TAROT_SPREADS.length} 種陣型 · 當前 {positions.length} 張牌位
            </span>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="radiogroup"
            aria-label="選擇實體牌陣型"
          >
            {TAROT_SPREADS.map((sp) => {
              const active = sp.id === spreadId;
              const shortTitle = sp.name.split("（")[0];
              return (
                <button
                  key={sp.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectSpread(sp.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] text-xs font-medium border cursor-pointer transition-colors touch-manipulation ${
                    active
                      ? "btn-imperial border-transparent"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <span>{shortTitle}</span>
                  <span
                    className={`text-[11.5px] font-mono ${
                      active ? "opacity-85" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {sp.cardCount}張
                  </span>
                </button>
              );
            })}
          </div>

          {(spreadSubtitle || spreadId === "shadow_work") && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)] pt-0.5">
              <span>{spreadSubtitle}</span>
              {spreadId === "shadow_work" && (
                <span className="px-2 py-0.5 rounded-[3px] pill-gold">
                  榮格心靈陣建議由「大牌 22」挑選
                </span>
              )}
            </div>
          )}
        </div>

        {/* Editable Question & Active Slot Indicator */}
        <div className="surface-elevated rounded-[3px] px-3 py-2 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="text-xs text-[var(--text-muted)] shrink-0">
            問事題目：
          </label>
          <input
            type="text"
            value={questionValue}
            onChange={(e) => onChangeQuestion(e.target.value)}
            placeholder={questionPlaceholder}
            aria-label="實體牌占問問題"
            className="flex-1 min-w-0 h-8 px-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-base sm:text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-gold)]"
          />
          {activePos && (
            <span className="text-[11.5px] px-2 py-1 rounded-[3px] pill-cinnabar shrink-0 self-start sm:self-auto">
              正在指定：第 {activeSlotIdx + 1} 位・{activePos.label}
            </span>
          )}
        </div>

        {/* Two-Column Guided Entry Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Spread Position Slots */}
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)]">
              <strong className="text-xs font-serif-editorial text-[var(--text-main)]">
                二、牌陣牌位（點選切換目標位）
              </strong>
              <span>{filledCount}/{positions.length}</span>
            </div>

            <div className="space-y-1.5 lg:max-h-[48dvh] lg:overflow-y-auto overscroll-contain pr-0.5">
              {positions.map((pos, idx) => {
                const slot = normalizedSlots[idx];
                const card = slot.cardId ? CARD_BY_ID.get(slot.cardId) : undefined;
                const isFocused = idx === activeSlotIdx;
                return (
                  <div
                    key={`${spreadId}-${pos.label}-${idx}`}
                    onClick={() => setActiveSlotIdx(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveSlotIdx(idx);
                      }
                    }}
                    className={`rounded-[3px] p-2 border cursor-pointer transition-colors flex items-center gap-2.5 ${
                      isFocused
                        ? "surface-card border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-cinnabar)]/30"
                        : card
                        ? "surface-elevated border-[var(--border-strong)]/60 hover:border-[var(--accent-gold)]"
                        : "surface-elevated border-dashed border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                    }`}
                  >
                    {/* Mini Card Artwork Preview or Empty Slot Badge */}
                    {card ? (
                      <img
                        src={getTarotArtworkPath(card.id)}
                        alt={card.name}
                        className={`w-8 aspect-[2/3] rounded-[2px] object-cover shrink-0 bg-[var(--bg-reading-well)] transition-transform duration-200 ${
                          slot.isReversed ? "rotate-180" : ""
                        }`}
                      />
                    ) : (
                      <div className="w-8 aspect-[2/3] rounded-[2px] border border-dashed border-[var(--border-strong)]/60 bg-[var(--bg-reading-well)] flex items-center justify-center shrink-0 font-mono text-[11.5px] text-[var(--text-muted)]">
                        #{idx + 1}
                      </div>
                    )}

                    {/* Slot Meta & Selected Card Name */}
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-[11.5px] font-mono tone-cinnabar shrink-0">
                          #{idx + 1}
                        </span>
                        <strong className="text-xs text-[var(--text-main)] truncate">
                          {pos.label}
                        </strong>
                      </div>
                      {card ? (
                        <div className="text-[11.5px] text-[var(--text-secondary)] truncate">
                          {card.suit === "major" ? `${card.roman} ` : ""}
                          {card.name}
                          <span className="text-[var(--text-muted)]"> · {card.nameEn}</span>
                        </div>
                      ) : (
                        <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                          {isFocused ? "請在右側點選對應牌面…" : pos.role}
                        </div>
                      )}
                    </div>

                    {/* Quick Orientation Flip & Clear Controls */}
                    {card && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleSlotReverse(idx);
                          }}
                          title="切換正位／逆位"
                          className={`inline-flex items-center gap-0.5 px-2 py-1 rounded-[3px] text-[11.5px] font-medium cursor-pointer touch-manipulation ${
                            slot.isReversed ? "pill-cinnabar" : "pill-jade"
                          }`}
                        >
                          <RotateCw className="w-2.5 h-2.5" />
                          <span>{slot.isReversed ? "逆位" : "正位"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleClearSlot(idx);
                          }}
                          aria-label={`清除第 ${idx + 1} 位牌面`}
                          title="清除此牌位"
                          className="p-1 rounded-[3px] text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Categorized 78-Card Visual Catalog */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)]">
              <strong className="text-xs font-serif-editorial text-[var(--text-main)]">
                三、依牌組分類或快搜選牌
              </strong>
              <span>點擊牌面即入陣（重複點已選牌會自動對調）</span>
            </div>

            <TarotCardCatalogPicker
              onSelectCard={handleSelectCard}
              assignedBadges={assignedBadges}
              activeCardId={activeSlot.cardId || null}
              defaultReversed={defaultReversed}
              onChangeDefaultReversed={setDefaultReversed}
              gridMaxHeightClass="max-h-[40dvh] lg:max-h-[42dvh]"
              compact
            />
          </div>
        </div>
      </div>
    </AppDialog>
  );
}
