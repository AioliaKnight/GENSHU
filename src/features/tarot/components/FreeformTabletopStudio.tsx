"use client";

import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  TAROT_78_DECK,
  TAROT_CARD_BACK_IMG,
  getTarotArtworkPath,
  getTarotYesNoTiming,
  TAROT_YES_NO_LABEL,
  type TarotCardDef,
} from "../core";
import { useTarotApp } from "../app/TarotProvider";
import { InteractiveCardFan } from "./InteractiveCardFan";
import {
  BookOpen,
  Check,
  Eye,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";

interface FreeformSlot {
  uid: string;
  card: TarotCardDef;
  reversed: boolean;
  revealed: boolean;
  label: string;
  isClarifier?: boolean;
  parentUid?: string;
}

export function FreeformTabletopStudio() {
  const { settings, addJournalEntry, openAtlasCard, platform } = useTarotApp();

  const [question, setQuestion] = useState("");
  const [slots, setSlots] = useState<FreeformSlot[]>([]);
  const [instantReveal, setInstantReveal] = useState(false);
  const [savedToJournal, setSavedToJournal] = useState(false);

  const usedIds = useMemo(() => new Set(slots.map((s) => s.card.id)), [slots]);
  const remainingCount = TAROT_78_DECK.length - usedIds.size;

  const drawFromRemaining = (): { card: TarotCardDef; reversed: boolean } | null => {
    const pool = TAROT_78_DECK.filter((c) => !usedIds.has(c.id));
    if (pool.length === 0) return null;
    const card = pool[Math.floor(Math.random() * pool.length)];
    const reversed = settings.allowReversed && Math.random() < 0.34;
    return { card, reversed };
  };

  const handleDrawCard = () => {
    if (slots.length >= 12) {
      toast.error("單次自由牌桌最多展開 12 張牌");
      return;
    }
    const picked = drawFromRemaining();
    if (!picked) {
      toast.error("牌疊已全部抽完");
      return;
    }
    const mainCount = slots.filter((s) => !s.isClarifier).length;
    setSlots((prev) => [
      ...prev,
      {
        uid: `${picked.card.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        card: picked.card,
        reversed: picked.reversed,
        revealed: instantReveal,
        label: `自由牌位 ${mainCount + 1}`,
      },
    ]);
    setSavedToJournal(false);
    if (settings.enableSound) platform.playTone("flip");
    if (settings.enableHaptics) platform.haptic("light").catch(() => {});
  };

  const handleDrawClarifier = (parent: FreeformSlot) => {
    if (slots.length >= 12) {
      toast.error("單次自由牌桌最多展開 12 張牌");
      return;
    }
    const picked = drawFromRemaining();
    if (!picked) return;
    const clarifier: FreeformSlot = {
      uid: `${picked.card.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      card: picked.card,
      reversed: picked.reversed,
      revealed: true,
      label: `補牌（針對「${parent.label}」）`,
      isClarifier: true,
      parentUid: parent.uid,
    };
    setSlots((prev) => {
      const idx = prev.findIndex((s) => s.uid === parent.uid);
      if (idx === -1) return [...prev, clarifier];
      const next = [...prev];
      next.splice(idx + 1, 0, clarifier);
      return next;
    });
    setSavedToJournal(false);
    if (settings.enableSound) platform.playTone("flip");
    if (settings.enableHaptics) platform.haptic("medium").catch(() => {});
  };

  const handleRevealSlot = (uid: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.uid === uid ? { ...s, revealed: true } : s))
    );
    if (settings.enableSound) platform.playTone("flip");
    if (settings.enableHaptics) platform.haptic("selection").catch(() => {});
  };

  const handleRevealAll = () => {
    setSlots((prev) => prev.map((s) => ({ ...s, revealed: true })));
    if (settings.enableSound) platform.playTone("chime");
    if (settings.enableHaptics) platform.haptic("medium").catch(() => {});
  };

  const handleUpdateLabel = (uid: string, label: string) => {
    setSlots((prev) => prev.map((s) => (s.uid === uid ? { ...s, label } : s)));
  };

  const handleRemoveSlot = (uid: string) => {
    setSlots((prev) => prev.filter((s) => s.uid !== uid));
    setSavedToJournal(false);
  };

  const handleClearTable = () => {
    setSlots([]);
    setSavedToJournal(false);
  };

  const handleSaveToJournal = () => {
    if (slots.length === 0) return;
    const revealedSlots = slots.map((s) => ({ ...s, revealed: true }));
    setSlots(revealedSlots);

    const summaryLines = revealedSlots.map((s) => {
      const meta = getTarotYesNoTiming(s.card.id);
      const polarity = meta ? TAROT_YES_NO_LABEL[s.reversed ? meta.yesNoReversed : meta.yesNo] : "視條件／保留";
      return `${s.label}：${s.card.name}${s.reversed ? "（逆位）" : "（正位）"} · ${polarity}`;
    });

    addJournalEntry({
      question: question.trim() || "自由桌面直覺抽牌",
      spreadId: revealedSlots.length === 1 ? "single" : "three_time",
      spreadName: `自由桌面（${revealedSlots.length} 張）`,
      source: "digital",
      cards: revealedSlots.map((s) => ({
        cardId: s.card.id,
        name: s.card.name,
        nameEn: s.card.nameEn,
        positionLabel: s.label.trim() || "自由牌位",
        reversed: s.reversed,
        element: s.card.element,
      })),
      note: summaryLines.join("\n"),
      verifiedStatus: "pending",
    });

    setSavedToJournal(true);
    if (settings.enableSound) platform.playTone("chime");
    toast.success("已將自由桌面牌陣寫入占卜日誌");
  };

  const unrevealedCount = slots.filter((s) => !s.revealed).length;

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              FREEFORM TABLETOP
            </p>
            <h2 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              自由桌面直覺抽牌
            </h2>
            <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">
              不受固定牌陣限制，隨當下提問逐張抽牌、為任一張牌追加補牌（Clarifier）並自訂牌位標籤。
            </p>
          </div>
          <span className="text-[12px] font-medium text-[var(--text-muted)] tabular-nums px-2.5 py-1 rounded-full bg-[var(--bg-reading-well)] border border-[var(--border-subtle)]">
            牌疊剩餘 {remainingCount} / 78 張
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="輸入此刻想探索的開放式主題（選填）..."
            className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDrawCard}
              disabled={slots.length >= 12}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/55 hover:bg-[#315477] disabled:opacity-45 text-[13.5px] font-semibold transition-colors touch-manipulation"
            >
              <Plus className="w-4 h-4 text-[#c9a66b]" />
              抽一張牌
            </button>
            <button
              type="button"
              onClick={() => setInstantReveal((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl text-[12.5px] font-medium border transition-colors touch-manipulation ${
                instantReveal
                  ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {instantReveal ? "抽即翻開" : "點牌翻開"}
            </button>
          </div>
        </div>

        <InteractiveCardFan
          cardCount={13}
          disabled={slots.length >= 12}
          label="從扇形牌疊憑直覺點選一張（或按左右方向鍵 + Enter）"
          onPickCard={() => handleDrawCard()}
          onShuffle={() => {
            if (settings.enableSound) platform.playTone("breath");
            if (settings.enableHaptics) platform.haptic("light").catch(() => {});
          }}
        />

        {slots.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-2">
              {unrevealedCount > 0 && (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-medium bg-[var(--bg-reading-well)] border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] touch-manipulation"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#c9a66b]" />
                  全部翻開（剩 {unrevealedCount} 張）
                </button>
              )}
              <button
                type="button"
                onClick={handleClearTable}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12.5px] font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-cinnabar)] touch-manipulation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                清空桌面
              </button>
            </div>

            <button
              type="button"
              onClick={handleSaveToJournal}
              disabled={savedToJournal}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[12.5px] font-semibold border transition-colors touch-manipulation ${
                savedToJournal
                  ? "border-[#3c6e67]/50 bg-[#3c6e67]/12 text-[#3c6e67]"
                  : "border-[#c9a66b]/55 bg-[#284664] text-[#f7f2e8] hover:bg-[#315477]"
              }`}
            >
              {savedToJournal ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  已存入日誌
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5 text-[#c9a66b]" />
                  整桌存入日誌（{slots.length} 張）
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* Tabletop Grid */}
      {slots.length === 0 ? (
        <div className="surface-card rounded-2xl border-dashed p-8 text-center space-y-3">
          <img
            src={TAROT_CARD_BACK_IMG}
            alt="GENSHU 渾天儀牌背"
            className="w-20 aspect-[2/3] rounded-lg object-cover mx-auto border border-[#c9a66b]/45"
          />
          <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            牌桌已淨空，隨時展開第一張直覺牌
          </p>
          <p className="text-[13px] text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
            適合邊對話邊追問、需要即時抽補牌釐清細節，或不想被制式牌陣綁住的進階解牌練習。
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {slots.map((slot) => {
            const meta = getTarotYesNoTiming(slot.card.id);
            const polarityKey = meta ? (slot.reversed ? meta.yesNoReversed : meta.yesNo) : "maybe";
            return (
              <article
                key={slot.uid}
                className={`surface-card rounded-2xl p-3.5 space-y-3 ${
                  slot.isClarifier
                    ? "border-l-[3px] border-l-[#c9a66b]"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={slot.label}
                    onChange={(e) => handleUpdateLabel(slot.uid, e.target.value)}
                    aria-label="編輯此牌位名稱"
                    className="flex-1 min-w-0 h-8 px-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12.5px] font-medium text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSlot(slot.uid)}
                    aria-label="移出桌面"
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {!slot.revealed ? (
                  <button
                    type="button"
                    onClick={() => handleRevealSlot(slot.uid)}
                    className="w-full py-4 rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[#c9a66b]/65 flex flex-col items-center gap-2.5 transition-colors touch-manipulation"
                  >
                    <img
                      src={TAROT_CARD_BACK_IMG}
                      alt="點擊翻開牌面"
                      className="w-24 aspect-[2/3] rounded-lg object-cover border border-[#c9a66b]/40"
                    />
                    <span className="text-[12.5px] font-medium text-[var(--accent-starlight)]">
                      點擊翻開此牌
                    </span>
                  </button>
                ) : (
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => openAtlasCard(slot.card.id)}
                      title={`在牌典查看 ${slot.card.name}`}
                      className="shrink-0 touch-manipulation"
                    >
                      <img
                        src={getTarotArtworkPath(slot.card.id)}
                        alt={slot.card.name}
                        className={`w-20 aspect-[2/3] rounded-lg object-cover bg-[#0e0d0b] ${
                          slot.reversed ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                          {slot.card.name}
                        </h3>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[11px] font-medium ${
                            slot.reversed
                              ? "bg-[#b04038]/12 text-[#b04038]"
                              : "bg-[#284664]/12 text-[#284664] dark:text-[#c9a66b]"
                          }`}
                        >
                          {slot.reversed ? "逆位" : "正位"}
                        </span>
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        {slot.card.element}元素 · {TAROT_YES_NO_LABEL[polarityKey]}{meta?.timing ? ` · ${meta.timing}` : ""}
                      </div>
                      <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                        {(slot.reversed
                          ? slot.card.reversedKeywords
                          : slot.card.uprightKeywords
                        )
                          .slice(0, 4)
                          .join("、")}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {!slot.isClarifier && (
                          <button
                            type="button"
                            onClick={() => handleDrawClarifier(slot)}
                            disabled={slots.length >= 12}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11.5px] font-medium border border-[#c9a66b]/55 bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] disabled:opacity-40 touch-manipulation"
                          >
                            <Plus className="w-3 h-3 text-[#c9a66b]" />
                            抽補牌
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openAtlasCard(slot.card.id)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11.5px] font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] touch-manipulation"
                        >
                          <BookOpen className="w-3 h-3" />
                          查牌典
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
