"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { TAROT_78_DECK, type TarotCardDef } from "@/lib/data/tarot78DB";
import { TarotCardCatalogPicker } from "./TarotCardCatalogPicker";
import {
  SPREAD_FORMATION_LABEL,
  TarotSpreadFormationBoard,
} from "./TarotSpreadFormationBoard";
import type { TarotSpreadId } from "@/lib/types";
import {
  ChevronLeft,
  ChevronRight,
  Hand,
  RotateCcw,
  RotateCw,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

export interface ManualTarotSlot {
  cardId: string;
  isReversed: boolean;
}

interface TarotPhysicalDeckModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spreadId: TarotSpreadId;
  spreadName: string;
  positions: { label: string; role: string }[];
  questionDisplay: string;
  manualSlots: ManualTarotSlot[];
  onChangeSlots: React.Dispatch<React.SetStateAction<ManualTarotSlot[]>>;
  submitting: boolean;
  onSubmit: () => void;
}

const CARD_BY_ID = new Map(TAROT_78_DECK.map((c) => [c.id, c]));

export function TarotPhysicalDeckModal({
  open,
  onOpenChange,
  spreadId,
  spreadName,
  positions,
  questionDisplay,
  manualSlots,
  onChangeSlots,
  submitting,
  onSubmit,
}: TarotPhysicalDeckModalProps) {
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);
  const [defaultReversed, setDefaultReversed] = useState(false);

  // Reset active slot to first empty slot whenever modal opens or spread changes
  useEffect(() => {
    if (!open) return;
    const firstEmpty = manualSlots.findIndex((s) => !s?.cardId);
    setActiveSlotIdx(firstEmpty >= 0 ? firstEmpty : 0);
    setDefaultReversed(false);
  }, [open, spreadId]); // eslint-disable-line react-hooks/exhaustive-deps

  const normalizedSlots: ManualTarotSlot[] = useMemo(
    () =>
      positions.map((_, i) => manualSlots[i] || { cardId: "", isReversed: false }),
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

  const safeActiveIdx = Math.min(Math.max(0, activeSlotIdx), Math.max(0, positions.length - 1));
  const activePos = positions[safeActiveIdx];
  const activeSlot = normalizedSlots[safeActiveIdx] || { cardId: "", isReversed: false };
  const activeCard = activeSlot.cardId ? CARD_BY_ID.get(activeSlot.cardId) : undefined;

  const findNextEmptySlot = (nextSlots: ManualTarotSlot[], afterIdx: number): number => {
    for (let offset = 1; offset <= nextSlots.length; offset++) {
      const candidate = (afterIdx + offset) % nextSlots.length;
      if (!nextSlots[candidate]?.cardId) return candidate;
    }
    return Math.min(afterIdx + 1, nextSlots.length - 1);
  };

  const handleSelectCard = (card: TarotCardDef, isReversed: boolean) => {
    if (spreadId === "shadow_work" && card.suit !== "major") {
      toast.info("榮格心靈牌陣傳統僅使用 22 張大阿爾克納，已為您保留挑選權限");
    }

    const existingIdx = normalizedSlots.findIndex(
      (s, i) => s.cardId === card.id && i !== safeActiveIdx
    );
    if (existingIdx >= 0) {
      toast.error(`《${card.name}》已放置於第 ${existingIdx + 1} 位，同一副實體牌不可重複`);
      return;
    }

    // Clicking the exact same card already in the focused slot toggles its orientation
    if (activeSlot.cardId === card.id) {
      onChangeSlots((prev) =>
        positions.map((_, i) => {
          const cur = prev[i] || { cardId: "", isReversed: false };
          return i === safeActiveIdx ? { ...cur, isReversed: !cur.isReversed } : cur;
        })
      );
      return;
    }

    const nextSlots = normalizedSlots.map((item, i) =>
      i === safeActiveIdx ? { cardId: card.id, isReversed } : item
    );
    onChangeSlots(nextSlots);

    const nextEmpty = findNextEmptySlot(nextSlots, safeActiveIdx);
    setActiveSlotIdx(nextEmpty);
  };

  const handleToggleReverse = (idx: number) => {
    onChangeSlots((prev) =>
      positions.map((_, i) => {
        const cur = prev[i] || { cardId: "", isReversed: false };
        return i === idx ? { ...cur, isReversed: !cur.isReversed } : cur;
      })
    );
  };

  const handleClearSlot = (idx: number) => {
    onChangeSlots((prev) =>
      positions.map((_, i) => {
        const cur = prev[i] || { cardId: "", isReversed: false };
        return i === idx ? { cardId: "", isReversed: false } : cur;
      })
    );
    setActiveSlotIdx(idx);
  };

  const handleResetAll = () => {
    onChangeSlots(positions.map(() => ({ cardId: "", isReversed: false })));
    setActiveSlotIdx(0);
  };

  const formationLabel = SPREAD_FORMATION_LABEL[spreadId] || "實景牌陣排列";

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`實體牌入陣 · ${spreadName.split("（")[0]}`}
      description="對照桌上的實體牌陣排列，點選牌位並從右側牌庫依序入牌，立即啟用四層流派與全陣合參解讀"
      icon={<Hand className="w-4 h-4" />}
      maxWidthClass="sm:max-w-5xl xl:max-w-6xl"
      contentClassName="max-h-[92dvh]"
      footer={
        <div className="px-4 sm:px-5 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`px-2.5 py-1 rounded-full font-medium font-mono tabular-nums ${
                allFilled ? "pill-jade" : "pill-gold"
              }`}
            >
              已入陣 {filledCount} / {positions.length}
            </span>
            {filledCount > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[length:var(--type-meta)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                清空重排
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="px-4 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs font-medium cursor-pointer hover:border-[var(--border-strong)] transition-colors"
            >
              取消
            </button>
            <button
              type="button"
              disabled={submitting || !allFilled}
              onClick={onSubmit}
              className="px-5 py-2 rounded-xl btn-imperial text-xs font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              {submitting
                ? "解析牌局中…"
                : allFilled
                ? "提交實體牌陣・立即解讀"
                : `尚缺 ${positions.length - filledCount} 張牌`}
            </button>
          </div>
        </div>
      }
    >
      <div className="p-4 sm:p-5 space-y-3.5 text-xs">
        {/* Question & Formation Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 surface-elevated rounded-xl px-3.5 py-2 border border-[var(--border-subtle)]">
          <div className="min-w-0 text-[12px] text-[var(--text-muted)] truncate">
            問事題目：<strong className="text-[var(--text-main)]">{questionDisplay}</strong>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-medium">
              {formationLabel}
            </span>
            {spreadId === "shadow_work" && (
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-medium">
                22 大牌專用
              </span>
            )}
          </div>
        </div>

        {/* Main 2-Column Interactive Workspace: Left Visual Formation | Right 78-Card Picker */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-4 items-start">
          {/* LEFT: Authentic Geometric Spread Board + Active Slot Inspector */}
          <div className="space-y-2.5">
            <TarotSpreadFormationBoard
              spreadId={spreadId}
              positions={positions}
              slots={normalizedSlots}
              activeSlotIdx={safeActiveIdx}
              onSelectSlot={setActiveSlotIdx}
              onToggleReverse={handleToggleReverse}
              onClearSlot={handleClearSlot}
            />

            {/* Focused Slot Control Bar */}
            {activePos && (
              <div className="rounded-xl border border-[var(--accent-gold)]/45 bg-[var(--bg-card-elevated)] px-3.5 py-2.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[length:var(--type-meta)] font-mono font-medium px-1.5 py-0.5 rounded bg-[var(--accent-cinnabar)] text-white">
                        第 {safeActiveIdx + 1} 位
                      </span>
                      <span className="font-serif-editorial font-medium text-[13.5px] text-[var(--text-main)]">
                        {activePos.label}
                      </span>
                      {activeCard && (
                        <span
                          className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-medium ${
                            activeSlot.isReversed ? "pill-cinnabar" : "pill-jade"
                          }`}
                        >
                          {activeCard.name} · {activeSlot.isReversed ? "逆位" : "正位"}
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-[var(--text-secondary)] mt-1 leading-relaxed">
                      {activePos.role}
                    </p>
                  </div>

                  {/* Prev / Next Slot Navigation */}
                  {positions.length > 1 && (
                    <div className="inline-flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlotIdx((prev) => (prev - 1 + positions.length) % positions.length)
                        }
                        aria-label="上一個牌位"
                        className="w-7 h-7 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSlotIdx((prev) => (prev + 1) % positions.length)}
                        aria-label="下一個牌位"
                        className="w-7 h-7 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {activeCard && (
                  <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-[var(--border-subtle)]/70">
                    <button
                      type="button"
                      onClick={() => handleToggleReverse(safeActiveIdx)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-medium cursor-pointer transition-colors ${
                        activeSlot.isReversed ? "pill-cinnabar" : "pill-jade"
                      }`}
                    >
                      <RotateCw className="w-3 h-3" />
                      {activeSlot.isReversed ? "目前逆位・點擊轉正" : "目前正位・點擊轉逆"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleClearSlot(safeActiveIdx)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)] text-[length:var(--type-meta)] text-[var(--text-secondary)] hover:tone-cinnabar cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      移除此位
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT: 78-Card Visual Catalog Picker */}
          <div className="rounded-xl border border-[var(--border-subtle)] surface-card p-3 sm:p-3.5">
            <TarotCardCatalogPicker
              onSelectCard={handleSelectCard}
              assignedBadges={assignedBadges}
              activeCardId={activeSlot.cardId || null}
              defaultReversed={defaultReversed}
              onChangeDefaultReversed={setDefaultReversed}
              gridMaxHeightClass="max-h-[42dvh] lg:max-h-[48dvh]"
              compact
              actionHint={`點擊牌面直接放入第 ${safeActiveIdx + 1} 位（${activePos?.label || "牌位"}）`}
            />
          </div>
        </div>
      </div>
    </AppDialog>
  );
}
