"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { BookmarkPlus, BookOpen, Compass, RotateCcw, Sparkles } from "lucide-react";
import {
  TAROT_78_DECK,
  TAROT_YES_NO_LABEL,
  getTarotArtworkPath,
  getTarotYesNoTiming,
  type TarotCardDef,
} from "../core";
import { useTarotApp } from "../app/TarotProvider";
import { InteractiveCardFan } from "./InteractiveCardFan";

export function QuickYesNoOracleCard() {
  const { settings, addJournalEntry, openAtlasCard, platform } = useTarotApp();
  const [question, setQuestion] = useState("");
  const [drawn, setDrawn] = useState<{ card: TarotCardDef; reversed: boolean } | null>(null);
  const [saved, setSaved] = useState(false);

  const handleQuickDraw = () => {
    const idx = Math.floor(Math.random() * TAROT_78_DECK.length);
    const card = TAROT_78_DECK[idx];
    const reversed = settings.allowReversed ? Math.random() < 0.34 : false;
    setDrawn({ card, reversed });
    setSaved(false);
    if (settings.enableHaptics) {
      platform.haptic("light").catch(() => {});
    }
    if (settings.enableSound) {
      platform.playTone("flip");
    }
  };

  const handleSave = () => {
    if (!drawn || saved) return;
    const meta = getTarotYesNoTiming(drawn.card.id);
    const polarity = meta
      ? drawn.reversed
        ? meta.yesNoReversed
        : meta.yesNo
      : "maybe";
    addJournalEntry({
      question: question.trim() || "是非快問 · 單張直覺抽",
      spreadId: "single",
      spreadName: "是非直覺快抽",
      cards: [
        {
          cardId: drawn.card.id,
          name: drawn.card.name,
          nameEn: drawn.card.nameEn,
          positionLabel: TAROT_YES_NO_LABEL[polarity],
          reversed: drawn.reversed,
          element: drawn.card.element,
        },
      ],
      note: meta ? `時機節奏：${meta.timing}｜盲點提醒：${meta.shadowPitfall}` : "",
      verifiedStatus: "pending",
    });
    setSaved(true);
    toast.success("已存入占卜日誌");
  };

  const meta = drawn ? getTarotYesNoTiming(drawn.card.id) : undefined;
  const polarity = meta && drawn ? (drawn.reversed ? meta.yesNoReversed : meta.yesNo) : null;

  const polarityBadgeCls =
    polarity === "yes"
      ? "bg-[#3c6e67] text-[#f7f2e8]"
      : polarity === "no"
        ? "bg-[#b04038] text-[#f7f2e8]"
        : "bg-[var(--gold-on-dark)] text-[#1f1c18]";

  return (
    <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] uppercase tracking-[0.16em] font-display-latin text-[var(--gold-on-dark)] font-semibold">
            <Compass className="w-3.5 h-3.5" />
            QUICK YES / NO ORACLE
          </div>
          <h3 className="font-serif-editorial text-[17px] font-semibold text-[var(--text-main)] mt-0.5">
            是非直覺快問 · 時機速查
          </h3>
        </div>
        {drawn && (
          <button
            type="button"
            onClick={handleQuickDraw}
            className="inline-flex items-center gap-1 px-3 min-h-[40px] sm:min-h-[32px] rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] touch-manipulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重抽
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="心中默念一個是非問題（例：這週適合主動提出提案嗎？）"
          className="w-full sm:flex-1 min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#284664]"
        />
        <button
          type="button"
          onClick={handleQuickDraw}
          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] sm:min-h-[40px] rounded-[3px] bg-[#284664] hover:bg-[#315477] text-[#f7f2e8] text-[13px] font-medium shrink-0 transition-colors touch-manipulation"
        >
          <Sparkles className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
          直覺抽一張
        </button>
      </div>

      {!drawn && (
        <InteractiveCardFan
          cardCount={9}
          compact
          label="默念問題，憑直覺抽一張牌"
          onPickCard={() => handleQuickDraw()}
          onShuffle={() => {
            if (settings.enableSound) platform.playTone("breath");
            if (settings.enableHaptics) platform.haptic("light").catch(() => {});
          }}
        />
      )}

      {drawn && meta && polarity && (
        <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5 flex flex-col sm:flex-row gap-3.5 items-start">
          <button
            type="button"
            onClick={() => openAtlasCard(drawn.card.id)}
            className="w-20 sm:w-24 shrink-0 mx-auto sm:mx-0 group touch-manipulation"
          >
            <img
              src={getTarotArtworkPath(drawn.card.id)}
              alt={drawn.card.name}
              className={`w-full aspect-[100/171] rounded-[4px] object-cover bg-[#0e0d0b] transition-transform duration-200 group-hover:scale-[1.03] ${
                drawn.reversed ? "rotate-180" : ""
              }`}
            />
          </button>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${polarityBadgeCls}`}>
                {TAROT_YES_NO_LABEL[polarity]}
              </span>
              <span className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                {drawn.card.name}
                {drawn.reversed ? "（逆位）" : "（正位）"}
              </span>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {meta.timing}
              </span>
            </div>

            <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
              {drawn.reversed ? drawn.card.reversedMeaning : drawn.card.uprightMeaning}
            </p>

            <p className="text-[12px] text-[var(--text-secondary)]">
              <span className="font-semibold text-[#b04038]">盲點提醒：</span>
              {meta.shadowPitfall}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleSave}
                disabled={saved}
                className={`inline-flex items-center gap-1 px-3 h-8 rounded-[4px] text-[12px] font-medium transition-colors touch-manipulation ${
                  saved
                    ? "bg-[#3c6e67]/15 text-[#3c6e67] border border-[#3c6e67]/40"
                    : "bg-[#3c6e67] hover:bg-[#325d57] text-[#f7f2e8]"
                }`}
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                {saved ? "已存入日誌" : "存入日誌"}
              </button>
              <button
                type="button"
                onClick={() => openAtlasCard(drawn.card.id)}
                className="inline-flex items-center gap-1 px-3 h-8 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] touch-manipulation"
              >
                <BookOpen className="w-3.5 h-3.5" />
                看完整牌典
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
