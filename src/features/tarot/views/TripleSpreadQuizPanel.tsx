"use client";

import React, { useMemo } from "react";
import { getTarotArtworkPath, TAROT_78_DECK } from "../core";
import {
  shuffleOptionsDeterministic,
  type AcademyTripleQuestion,
} from "../core/academyQuizDB";
import { Award, ArrowRight, BookOpen, CheckCircle2, XCircle } from "lucide-react";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function TripleSpreadQuizPanel({
  question,
  seed,
  selectedIndex,
  onSelect,
  onNext,
  onOpenAtlas,
}: {
  question: AcademyTripleQuestion;
  seed: number;
  selectedIndex: number | null;
  onSelect: (chosenIdx: number, grade: "exact" | "partial" | "wrong", primaryCardId: string) => void;
  onNext: () => void;
  onOpenAtlas: (cardId: string) => void;
}) {
  const shuffled = useMemo(
    () =>
      shuffleOptionsDeterministic(
        question.options,
        question.correctIndex,
        seed * 31 + 7,
        question.partialIndex
      ),
    [question, seed]
  );

  const getCard = (id: string) =>
    TAROT_78_DECK.find((c) => c.id === id) || TAROT_78_DECK[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="pill-indigo text-[11.5px]">{question.spreadTitle}</span>
        <span
          className={`text-[11.5px] ${
            question.difficulty === "master" ? "pill-cinnabar" : "pill-gold"
          }`}
        >
          {question.difficulty === "master" ? "大師三牌敘事" : "進階三牌"}
        </span>
      </div>

      {/* Context */}
      <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
        {question.context}
      </div>

      {/* 3 Borderless Raw Cards Side-by-Side */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-xl mx-auto py-1">
        {question.cards.map((slot, i) => {
          const card = getCard(slot.cardId);
          return (
            <div key={`${slot.cardId}-${i}`} className="text-center space-y-1.5">
              <div className="text-[11px] font-medium text-[var(--accent-starlight)] tracking-wide">
                {i + 1}. {slot.position}
              </div>
              <button
                type="button"
                onClick={() => onOpenAtlas(card.id)}
                title={`檢視 ${card.name} 牌典`}
                className="block w-full touch-manipulation group"
              >
                <img
                  src={getTarotArtworkPath(card.id)}
                  alt={`${slot.position}：${card.name}`}
                  className={`w-full aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] transition-transform duration-200 group-hover:scale-[1.03] ${
                    slot.reversed ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className="text-[11.5px] sm:text-[12.5px] font-semibold text-[var(--text-main)] leading-tight">
                {card.name}
                {slot.reversed ? "（逆）" : ""}
              </div>
            </div>
          );
        })}
      </div>

      {/* Question Prompt */}
      <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
        {question.question}
      </p>

      {/* Shuffled, Length-Balanced Options */}
      <div className="grid grid-cols-1 gap-2">
        {shuffled.options.map((opt, idx) => {
          const chosen = selectedIndex === idx;
          const isRight = idx === shuffled.correctIndex;
          const isPartial =
            shuffled.partialIndex !== undefined && idx === shuffled.partialIndex;
          const grade: "exact" | "partial" | "wrong" = isRight
            ? "exact"
            : isPartial
            ? "partial"
            : "wrong";
          let cls =
            "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
          if (selectedIndex !== null) {
            if (isRight) {
              cls =
                "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
            } else if (isPartial && chosen) {
              cls =
                "border-[#c9a66b] bg-[#c9a66b]/15 text-[var(--text-main)]";
            } else if (chosen) {
              cls =
                "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
            }
          }
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx, grade, question.cards[1].cardId)}
              className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-[1.7] transition-colors touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
            >
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 mt-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
                  {OPTION_LETTERS[idx]}
                </span>
                <span>{opt}</span>
              </div>
              {selectedIndex !== null && isRight && (
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-1" />
              )}
              {selectedIndex !== null && chosen && isPartial && (
                <Award className="w-4 h-4 text-[#9c7838] shrink-0 mt-1" />
              )}
              {selectedIndex !== null && chosen && !isRight && !isPartial && (
                <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-1" />
              )}
            </button>
          );
        })}
      </div>

      {selectedIndex !== null && (() => {
        const pickedPartial =
          shuffled.partialIndex !== undefined && selectedIndex === shuffled.partialIndex;
        return (
        <div
          className={`rounded-xl border p-4 space-y-3 ${
            pickedPartial
              ? "border-[#c9a66b]/65 bg-[#c9a66b]/10"
              : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]"
          }`}
        >
          {pickedPartial && question.partialNote && (
            <div className="text-[13px] leading-[1.7] text-[#7a5a26] dark:text-[#e3c995] font-medium border-l-2 border-[#c9a66b] pl-2.5">
              合理但未全面（不算錯 · 保留連對）：{question.partialNote}
            </div>
          )}
          <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
            <Award className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-1" />
            <span>
              <strong className="text-[var(--text-main)]">最全面整合解析：</strong>
              {question.explanation}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 text-[13px] font-medium touch-manipulation"
            >
              下一題
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenAtlas(question.cards[1].cardId)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] touch-manipulation"
            >
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
              查核心牌典
            </button>
          </div>
        </div>
        );
      })()}
    </div>
  );
}
