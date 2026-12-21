"use client";

import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  TAROT_78_DECK,
  getTarotArtworkPath,
  type TarotCardDef,
} from "../core";
import { useTarotApp } from "../app/TarotProvider";
import {
  BookMarked,
  Check,
  Plus,
  RotateCw,
  Search,
  Trash2,
  X,
} from "lucide-react";

const DECK_PRESETS = [
  "1909 偉特塔羅",
  "托特塔羅",
  "馬賽塔羅",
  "神諭／自訂牌組",
] as const;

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
  const [spreadName, setSpreadName] = useState("實體牌占卜");
  const [deckName, setDeckName] = useState<string>(DECK_PRESETS[0]);
  const [note, setNote] = useState("");
  const [cardSearch, setCardSearch] = useState("");
  const [pickedCards, setPickedCards] = useState<PickedPhysicalCard[]>([]);

  const matchingCards = useMemo(() => {
    const q = cardSearch.trim().toLowerCase();
    if (!q) return TAROT_78_DECK.slice(0, 12);
    return TAROT_78_DECK.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.element.includes(q)
    ).slice(0, 12);
  }, [cardSearch]);

  const handleAddCard = (card: TarotCardDef) => {
    if (pickedCards.length >= 12) {
      toast.error("單筆實體牌紀錄最多收錄 12 張牌");
      return;
    }
    const nextIdx = pickedCards.length + 1;
    setPickedCards((prev) => [
      ...prev,
      {
        uid: `${card.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        card,
        positionLabel: `牌位 ${nextIdx}`,
        reversed: false,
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

    addJournalEntry({
      question: cleanQuestion,
      spreadId: pickedCards.length === 1 ? "single" : "three_time",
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

  return (
    <form
      onSubmit={handleSave}
      className="surface-card rounded-[3px] border border-[var(--gold-on-dark)]/55 p-4 sm:p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11.5px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
            PHYSICAL DECK LOGGER
          </p>
          <h3 className="text-[16.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 inline-flex items-center gap-1.5">
            <BookMarked className="w-4 h-4 text-[var(--gold-on-dark)]" />
            錄入實體牌占卜
          </h3>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
            記錄手邊抽出的實體牌面，自動納入元素統計與復盤筆記。
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉實體牌錄入表單"
          className="w-8 h-8 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]"
        >
          <X className="w-4 h-4" />
        </button>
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

      {/* Deck Name Presets + Custom */}
      <div className="space-y-2">
        <label className="block text-[12px] font-medium text-[var(--text-secondary)]">
          使用實體牌組
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          {DECK_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDeckName(preset)}
              className={`px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                deckName === preset
                  ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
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

      {/* Card Picker */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-[12px] font-medium text-[var(--text-secondary)]">
            搜尋並點選抽到的牌面（已選 {pickedCards.length} 張）
          </label>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={cardSearch}
            onChange={(e) => setCardSearch(e.target.value)}
            placeholder="輸入牌名搜尋（如：愚者、星星、權杖三、Moon...）"
            className="w-full h-10 pl-9 pr-3 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[13.5px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-0.5">
          {matchingCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleAddCard(card)}
              className="flex items-center gap-2 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] px-2 py-1.5 text-left hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
            >
              <img
                src={getTarotArtworkPath(card.id)}
                alt={card.name}
                className="w-7 aspect-[2/3] rounded object-cover bg-[#0e0d0b] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-medium text-[var(--text-main)] truncate">
                  {card.name}
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                  {card.element}元素
                </div>
              </div>
              <Plus className="w-3.5 h-3.5 text-[var(--accent-starlight)] shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Selected Cards List */}
      {pickedCards.length > 0 && (
        <div className="space-y-2">
          <div className="text-[12px] font-medium text-[var(--text-secondary)]">
            已選牌陣明細（可切換正／逆位與修改牌位標籤）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pickedCards.map((item) => (
              <div
                key={item.uid}
                className="flex items-center gap-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-2"
              >
                <img
                  src={getTarotArtworkPath(item.card.id)}
                  alt={item.card.name}
                  className={`w-9 aspect-[2/3] rounded object-cover bg-[#0e0d0b] shrink-0 transition-transform ${
                    item.reversed ? "rotate-180" : ""
                  }`}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-[13px] font-semibold text-[var(--text-main)] truncate">
                    {item.card.name}
                    {item.reversed ? "（逆位）" : "（正位）"}
                  </div>
                  <input
                    type="text"
                    value={item.positionLabel}
                    onChange={(e) => handleUpdatePosition(item.uid, e.target.value)}
                    aria-label={`${item.card.name} 牌位名稱`}
                    className="w-full h-7 px-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
                  />
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleReversed(item.uid)}
                    title="切換正／逆位"
                    className={`px-2 py-1 rounded-[4px] text-[11.5px] font-medium border inline-flex items-center gap-1 transition-colors touch-manipulation ${
                      item.reversed
                        ? "bg-[#b04038]/15 text-[#b04038] border-[#b04038]/40"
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
                    className="px-2 py-1 rounded-[4px] text-[11.5px] text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] inline-flex items-center justify-center"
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
          className="px-4 min-h-[40px] rounded-[3px] text-[13px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
        >
          取消
        </button>
        <button
          type="submit"
          disabled={pickedCards.length === 0}
          className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-[3px] text-[13px] font-semibold bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/55 hover:bg-[#315477] disabled:opacity-45 transition-colors touch-manipulation"
        >
          <Check className="w-4 h-4 text-[var(--gold-on-dark)]" />
          寫入占卜日誌
        </button>
      </div>
    </form>
  );
}
