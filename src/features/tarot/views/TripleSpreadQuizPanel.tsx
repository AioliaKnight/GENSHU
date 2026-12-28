"use client";

import React, { useEffect, useMemo } from "react";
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

  useEffect(() => {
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
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (selectedIndex !== null && (k === "enter" || k === "arrowright")) {
        e.preventDefault();
        onNext();
        return;
      }
      const idxMap: Record<string, number> = {
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3,
        a: 0,
        b: 1,
        c: 2,
        d: 3,
      };
      if (selectedIndex === null && k in idxMap) {
        const idx = idxMap[k];
        if (idx < shuffled.options.length) {
          e.preventDefault();
          const isRight = idx === shuffled.correctIndex;
          const isPartial =
            shuffled.partialIndex !== undefined && idx === shuffled.partialIndex;
          const grade: "exact" | "partial" | "wrong" = isRight
            ? "exact"
            : isPartial
              ? "partial"
              : "wrong";
          onSelect(idx, grade, question.cards[1].cardId);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, shuffled, question, onSelect, onNext]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="pill-indigo text-[length:var(--type-meta)]">{question.spreadTitle}</span>
        <span
          className={`text-[length:var(--type-meta)] ${
            question.difficulty === "master" ? "pill-cinnabar" : "pill-gold"
          }`}
        >
          {question.difficulty === "master" ? "大師三牌敘事" : "進階三牌"}
        </span>
      </div>

      {/* Context */}
      <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
        {question.context}
      </div>

      {/* 3 Borderless Raw Cards Side-by-Side */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 max-w-xl mx-auto py-1">
        {question.cards.map((slot, i) => {
          const card = getCard(slot.cardId);
          return (
            <div key={`${slot.cardId}-${i}`} className="text-center space-y-1.5">
              <div className="text-[length:var(--type-meta)] font-medium text-[var(--accent-starlight)] tracking-wide">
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
                  className={`w-full aspect-[100/171] rounded-[3px] object-cover bg-[#0e0d0b] transition-transform duration-200 group-hover:scale-[1.03] ${
                    slot.reversed ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className="text-[length:var(--type-meta)] sm:text-[12.5px] font-semibold text-[var(--text-main)] leading-tight">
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
            "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
          let badgeCls =
            "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
          if (selectedIndex !== null) {
            if (isRight) {
              cls =
                "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
              badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
            } else if (isPartial && chosen) {
              cls =
                "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/15 text-[var(--text-main)]";
              badgeCls = "bg-[var(--gold-on-dark)] border-[var(--gold-on-dark)] text-[#141311]";
            } else if (chosen) {
              cls =
                "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
              badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
            } else {
              cls =
                "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
            }
          }
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx, grade, question.cards[1].cardId)}
              className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[13.5px] leading-[1.7] transition-all active:scale-[0.99] touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`w-6 h-6 mt-0.5 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span>{opt}</span>
              </div>
              {selectedIndex !== null && isRight && (
                <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0 mt-1" />
              )}
              {selectedIndex !== null && chosen && isPartial && (
                <Award className="w-4 h-4 text-[var(--gold-on-light)] shrink-0 mt-1" />
              )}
              {selectedIndex !== null && chosen && !isRight && !isPartial && (
                <XCircle className="w-4 h-4 text-[#b04038] shrink-0 mt-1" />
              )}
            </button>
          );
        })}
      </div>

      {selectedIndex !== null && (() => {
        const pickedRight = selectedIndex === shuffled.correctIndex;
        const pickedPartial =
          shuffled.partialIndex !== undefined && selectedIndex === shuffled.partialIndex;
        return (
        <div
          className={`rounded-[3px] border p-4 space-y-3 ${
            pickedRight
              ? "border-[#3c6e67]/45 bg-[#3c6e67]/8"
              : pickedPartial
                ? "border-[var(--gold-on-dark)]/65 bg-[var(--gold-on-dark)]/10"
                : "border-[#b04038]/40 bg-[#b04038]/8"
          }`}
        >
          <div className="flex items-center gap-1.5 text-[13px] font-semibold">
            {pickedRight && (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#3c6e67]" />
                <span className="text-[#3c6e67]">最佳整合！完整串起了三張牌的脈絡</span>
              </>
            )}
            {pickedPartial && (
              <>
                <Award className="w-4 h-4 text-[var(--gold-on-light)]" />
                <span className="text-[#7a5a26] dark:text-[#e3c995]">
                  合理但未全面（不算錯 · 保留連對）
                </span>
              </>
            )}
            {!pickedRight && !pickedPartial && (
              <>
                <XCircle className="w-4 h-4 text-[#b04038]" />
                <span className="text-[#b04038]">
                  這題偏離了三牌主線 · 已自動收入錯題本與記憶箱 0
                </span>
              </>
            )}
          </div>
          {pickedPartial && question.partialNote && (
            <div className="text-[12.5px] leading-[1.7] text-[#7a5a26] dark:text-[#e3c995] font-medium border-l-2 border-[var(--gold-on-dark)] pl-2.5">
              {question.partialNote}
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
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium touch-manipulation"
            >
              下一題
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenAtlas(question.cards[1].cardId)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] touch-manipulation"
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
