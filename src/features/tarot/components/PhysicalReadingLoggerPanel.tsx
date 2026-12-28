"use client";

import React, { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { getTarotArtworkPath, TAROT_SPREADS, type TarotCardDef } from "../core";
import { useTarotApp } from "../app/TarotProvider";
import { TarotCardCatalogPicker } from "@/components/panels/tarot/TarotCardCatalogPicker";
import { SPREAD_FORMATION_LABEL, TarotSpreadFormationBoard } from "@/components/panels/tarot/TarotSpreadFormationBoard";
import type { TarotSpreadId } from "@/lib/types";
import {
  BookMarked,
  Check,
  LayoutGrid,
  RotateCw,
  Trash2,
  X,
} from "lucide-react";

const DECK_PRESETS = [
  "1909 偉特塔羅",
  "托特塔羅",
  "馬賽塔羅",
  "神諭／自訂牌組",
] as const;

type LoggerSpreadOption = TarotSpreadId | "custom";

interface PickedPhysicalCard {
  uid: string;
  card: TarotCardDef;
  positionLabel: string;
  reversed: boolean;
}

interface PhysicalReadingLoggerPanelProps {
  onClose: () => void;
}

export function PhysicalReadingLoggerPanel({
  onClose,
}: PhysicalReadingLoggerPanelProps) {
  const { addJournalEntry, settings, platform } = useTarotApp();

  const [question, setQuestion] = useState("");
  const [selectedSpreadId, setSelectedSpreadId] = useState<LoggerSpreadOption>("three_time");
  const [spreadName, setSpreadName] = useState("實體三牌時間流");
  const [deckName, setDeckName] = useState<string>(DECK_PRESETS[0]);
  const [note, setNote] = useState("");
  const [defaultReversed, setDefaultReversed] = useState(false);
  const [pickedCards, setPickedCards] = useState<PickedPhysicalCard[]>([]);
  const uidCounterRef = useRef(0);

  const activeSpreadDef = useMemo(
    () =>
      selectedSpreadId === "custom"
        ? null
        : TAROT_SPREADS.find((s) => s.id === selectedSpreadId) || null,
    [selectedSpreadId]
  );

  const assignedBadges = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of pickedCards) {
      counts[item.card.id] = (counts[item.card.id] || 0) + 1;
    }
    const badges: Record<string, string> = {};
    for (const [id, count] of Object.entries(counts)) {
      badges[id] = count > 1 ? `已入×${count}` : "已入";
    }
    return badges;
  }, [pickedCards]);

  const handleSelectSpread = (nextId: LoggerSpreadOption) => {
    setSelectedSpreadId(nextId);
    if (nextId === "custom") {
      setSpreadName("實體自訂牌陣");
      return;
    }
    const def = TAROT_SPREADS.find((s) => s.id === nextId);
    if (!def) return;
    setSpreadName(`實體${def.name.split("（")[0]}`);
    setPickedCards((prev) =>
      prev.map((item, idx) => ({
        ...item,
        positionLabel: def.positions[idx]?.label || `牌位 ${idx + 1}`,
      }))
    );
  };

  const handleAddCard = (card: TarotCardDef, isReversed: boolean) => {
    if (pickedCards.length >= 12) {
      toast.error("單筆實體牌紀錄最多收錄 12 張牌");
      return;
    }
    const nextIdx = pickedCards.length;
    uidCounterRef.current += 1;
    const defaultLabel =
      activeSpreadDef?.positions[nextIdx]?.label || `牌位 ${nextIdx + 1}`;
    setPickedCards((prev) => [
      ...prev,
      {
        uid: `${card.id}-${uidCounterRef.current}`,
        card,
        positionLabel: defaultLabel,
        reversed: isReversed,
      },
    ]);
    if (settings.enableHaptics) {
      platform.haptic("selection").catch(() => {});
    }
  };

  const handleToggleReversed = (uid: string) => {
    setPickedCards((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, reversed: !item.reversed } : item
      )
    );
  };

  const handleUpdatePosition = (uid: string, label: string) => {
    setPickedCards((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, positionLabel: label } : item
      )
    );
  };

  const handleRemoveCard = (uid: string) => {
    setPickedCards((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickedCards.length === 0) {
      toast.error("請至少選擇 1 張實體抽出的牌面");
      return;
    }
    const cleanQuestion = question.trim() || "實體牌桌自我覺察紀錄";
    const cleanSpread = spreadName.trim() || "實體牌占卜";
    const cleanDeck = deckName.trim() || DECK_PRESETS[0];
    const resolvedSpreadId: TarotSpreadId =
      selectedSpreadId === "custom"
        ? pickedCards.length === 1
          ? "single"
          : "three_time"
        : selectedSpreadId;

    addJournalEntry({
      question: cleanQuestion,
      spreadId: resolvedSpreadId,
      spreadName: cleanSpread,
      source: "physical",
      deckName: cleanDeck,
      cards: pickedCards.map((item, idx) => ({
        cardId: item.card.id,
        name: item.card.name,
        nameEn: item.card.nameEn,
        positionLabel: item.positionLabel.trim() || `牌位 ${idx + 1}`,
        reversed: item.reversed,
        element: item.card.element,
      })),
      note: note.trim(),
      verifiedStatus: "pending",
    });

    if (settings.enableSound) platform.playTone("chime");
    if (settings.enableHaptics) platform.haptic("medium").catch(() => {});
    toast.success(`已錄入實體牌占卜（${cleanDeck} · ${pickedCards.length} 張）`);
    onClose();
  };

  const nextSlotPreview = activeSpreadDef?.positions[pickedCards.length]?.label;

  return (
    <form
      onSubmit={handleSave}
      className="surface-card rounded-[3px] border border-[var(--gold-on-dark)]/55 p-4 sm:p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[length:var(--type-meta)] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
            PHYSICAL DECK LOGGER
          </p>
          <h3 className="text-[16.5px] font-serif-editorial font-medium text-[var(--text-main)] mt-0.5 inline-flex items-center gap-1.5">
            <BookMarked className="w-4 h-4 text-[var(--gold-on-dark)]" />
            <strong>錄入實體牌占卜</strong>
          </h3>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
            先選定實體牌陣型，再依大牌與四元素花色點選牌面，自動帶入牌位名與元素統計。
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉實體牌錄入表單"
          className="w-8 h-8 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Full 10 Official Spreads + Custom Option */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-[12px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1.5">
            <LayoutGrid className="w-3.5 h-3.5 tone-gold" />
            選擇實體牌陣型（共 {TAROT_SPREADS.length} 種經典陣型）
          </label>
          {activeSpreadDef && (
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              {activeSpreadDef.subtitle}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="選擇實體牌陣型">
          {TAROT_SPREADS.map((sp) => {
            const active = selectedSpreadId === sp.id;
            return (
              <button
                key={sp.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleSelectSpread(sp.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors cursor-pointer touch-manipulation ${
                  active
                    ? "btn-imperial border-transparent"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span>{sp.name.split("（")[0]}</span>
                <span className={`text-[length:var(--type-meta)] font-mono ${active ? "opacity-85" : "text-[var(--text-muted)]"}`}>
                  {sp.cardCount}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            role="radio"
            aria-checked={selectedSpreadId === "custom"}
            onClick={() => handleSelectSpread("custom")}
            className={`px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors cursor-pointer touch-manipulation ${
              selectedSpreadId === "custom"
                ? "btn-imperial border-transparent"
                : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
            }`}
          >
            自由錄入（自訂）
          </button>
        </div>
      </div>

      {/* Question & Spread Name */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="sm:col-span-2">
          <label className="block text-[12px] font-medium text-[var(--text-secondary)] mb-1">
            占卜問題
          </label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="例如：這個月新專案該如何調整推進節奏？"
            className="w-full h-10 px-3 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[13.5px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
          />
        </div>
        <div>
          <label className="block text-[12px] font-medium text-[var(--text-secondary)] mb-1">
            牌陣名稱
          </label>
          <input
            type="text"
            value={spreadName}
            onChange={(e) => setSpreadName(e.target.value)}
            placeholder="例如：實體三牌時間流"
            className="w-full h-10 px-3 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[13.5px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
          />
        </div>
      </div>

      {/* Deck Name Presets */}
      <div className="space-y-1.5">
        <label className="block text-[12px] font-medium text-[var(--text-secondary)]">
          使用實體牌組
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          {DECK_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDeckName(preset)}
              className={`px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors cursor-pointer touch-manipulation ${
                deckName === preset
                  ? "btn-imperial border-transparent"
                  : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              {preset}
            </button>
          ))}
          <input
            type="text"
            value={deckName}
            onChange={(e) => setDeckName(e.target.value)}
            aria-label="自訂實體牌組名稱"
            placeholder="或輸入牌組名稱..."
            className="h-8 px-2.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[12.5px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)] min-w-[140px]"
          />
        </div>
      </div>

      {/* Visual Spread Formation Preview (for all 10 preset spreads) */}
      {activeSpreadDef && (
        <div className="space-y-1.5 pt-1 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] font-medium text-[var(--text-secondary)]">
              實景牌陣排列 ·{" "}
              <strong className="tone-gold">{SPREAD_FORMATION_LABEL[activeSpreadDef.id]}</strong>
            </span>
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              點已入位牌面可快速翻轉正逆位或移除
            </span>
          </div>
          <TarotSpreadFormationBoard
            spreadId={activeSpreadDef.id}
            positions={activeSpreadDef.positions}
            slots={activeSpreadDef.positions.map((_, i) =>
              pickedCards[i]
                ? { cardId: pickedCards[i].card.id, isReversed: pickedCards[i].reversed }
                : { cardId: "", isReversed: false }
            )}
            activeSlotIdx={
              pickedCards.length < activeSpreadDef.cardCount ? pickedCards.length : null
            }
            onSelectSlot={(idx) => {
              const target = pickedCards[idx];
              if (target) handleToggleReversed(target.uid);
            }}
            onToggleReverse={(idx) => {
              const target = pickedCards[idx];
              if (target) handleToggleReversed(target.uid);
            }}
            onClearSlot={(idx) => {
              const target = pickedCards[idx];
              if (target) handleRemoveCard(target.uid);
            }}
            compact
          />
        </div>
      )}

      {/* Categorized 78-Card Visual Picker */}
      <div className="space-y-2 pt-1 border-t border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-[12px] font-medium text-[var(--text-secondary)]">
            依牌組分類或快搜點選抽到的牌面（已選{" "}
            <strong className="tone-gold">
              {pickedCards.length}
              {activeSpreadDef ? ` / ${activeSpreadDef.cardCount}` : " / 12"}
            </strong>{" "}
            張）
          </label>
          {nextSlotPreview && (
            <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-[3px] pill-gold">
              下一張將入位：#{pickedCards.length + 1} {nextSlotPreview}
            </span>
          )}
        </div>

        <TarotCardCatalogPicker
          onSelectCard={handleAddCard}
          assignedBadges={assignedBadges}
          defaultReversed={defaultReversed}
          onChangeDefaultReversed={setDefaultReversed}
          gridMaxHeightClass="max-h-64"
          actionHint="點擊牌面即加入下方明細"
        />
      </div>

      {/* Selected Cards List */}
      {pickedCards.length > 0 && (
        <div className="space-y-2 pt-1 border-t border-[var(--border-subtle)]">
          <div className="text-[12px] font-medium text-[var(--text-secondary)]">
            已選牌陣明細（可切換正／逆位與修改牌位標籤）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pickedCards.map((item, idx) => (
              <div
                key={item.uid}
                className="flex items-center gap-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-2"
              >
                <img
                  src={getTarotArtworkPath(item.card.id)}
                  alt={item.card.name}
                  className={`w-9 aspect-[100/171] rounded-[2px] object-cover bg-[var(--bg-reading-well)] shrink-0 transition-transform ${
                    item.reversed ? "rotate-180" : ""
                  }`}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-[13px] font-medium text-[var(--text-main)] truncate">
                    <span className="font-mono text-[length:var(--type-meta)] tone-gold mr-1">#{idx + 1}</span>
                    <strong>{item.card.name}</strong>
                    {item.reversed ? "（逆位）" : "（正位）"}
                  </div>
                  <input
                    type="text"
                    value={item.positionLabel}
                    onChange={(e) => handleUpdatePosition(item.uid, e.target.value)}
                    aria-label={`${item.card.name} 牌位名稱`}
                    className="w-full h-7 px-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[12px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
                  />
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleReversed(item.uid)}
                    title="切換正／逆位"
                    className={`px-2 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border inline-flex items-center gap-1 transition-colors cursor-pointer touch-manipulation ${
                      item.reversed
                        ? "pill-cinnabar border-[var(--accent-cinnabar)]/40"
                        : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                    }`}
                  >
                    <RotateCw className="w-3 h-3" />
                    {item.reversed ? "逆位" : "正位"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveCard(item.uid)}
                    aria-label={`移除 ${item.card.name}`}
                    className="px-2 py-1 rounded-[4px] text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional Note */}
      <div>
        <label className="block text-[12px] font-medium text-[var(--text-secondary)] mb-1">
          當下直覺或解讀筆記（選填）
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="記下抽牌時的靈感、畫面細節或待觀察重點..."
          className="w-full rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-2.5 text-[16px] sm:text-[13.5px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="px-4 min-h-[40px] rounded-[3px] text-[13px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
        >
          取消
        </button>
        <button
          type="submit"
          disabled={pickedCards.length === 0}
          className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-[3px] text-[13px] font-medium btn-imperial disabled:opacity-45 transition-colors cursor-pointer touch-manipulation"
        >
          <Check className="w-4 h-4" />
          寫入占卜日誌
        </button>
      </div>
    </form>
  );
}
