"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_CARD_BACK_IMG } from "@/lib/data/tarot78DB";
import { drawDailyTarotCard } from "@/lib/engines/dailyTarotEngine";
import { BookOpen, Check, NotebookPen, Sparkles, Sun } from "lucide-react";

interface DailyTarotCardProps {
  userSeed: string;
  onInspectCard?: (cardId: string) => void;
  onSaveToJournal?: (payload: {
    cardId: string;
    name: string;
    nameEn: string;
    element: string;
    reversed: boolean;
    dateStr: string;
    mantra: string;
    coreMessage: string;
  }) => void;
}

function getLocalDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function DailyTarotCard({
  userSeed,
  onInspectCard,
  onSaveToJournal,
}: DailyTarotCardProps) {
  const [dateKey, setDateKey] = useState<string>("");
  const [revealed, setRevealed] = useState(false);
  const [savedToday, setSavedToday] = useState(false);

  useEffect(() => {
    const today = getLocalDateKey();
    setDateKey(today);
    try {
      if (localStorage.getItem(`genshu_daily_tarot_revealed_${today}`) === "1") {
        setRevealed(true);
      }
      if (localStorage.getItem(`genshu_daily_tarot_logged_${today}`) === "1") {
        setSavedToday(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const reading = useMemo(
    () => drawDailyTarotCard(dateKey || getLocalDateKey(), userSeed),
    [dateKey, userSeed]
  );

  const handleReveal = () => {
    setRevealed(true);
    try {
      localStorage.setItem(`genshu_daily_tarot_revealed_${dateKey}`, "1");
    } catch {
      // ignore
    }
  };

  const handleLogDaily = () => {
    if (!onSaveToJournal || savedToday) return;
    onSaveToJournal({
      cardId: reading.card.id,
      name: reading.card.name,
      nameEn: reading.card.nameEn,
      element: reading.card.element,
      reversed: reading.orientation === "reversed",
      dateStr: reading.dateStr,
      mantra: reading.dailyMantra,
      coreMessage: reading.coreMessage,
    });
    setSavedToday(true);
    try {
      localStorage.setItem(`genshu_daily_tarot_logged_${dateKey}`, "1");
    } catch {
      // ignore
    }
  };

  const isReversed = reading.orientation === "reversed";

  return (
    <section
      aria-label="今日一牌每日指引"
      className="surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 tone-gold shrink-0" />
          <span className="font-serif-editorial font-bold text-[15.5px] sm:text-[17px] text-[var(--text-main)]">
            今日一牌・每日定心指引
          </span>
          <span className="font-mono text-[12px] px-2 py-0.5 rounded-md bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)] tabular-nums">
            {reading.dateStr}
          </span>
        </div>
        <span className="hidden sm:inline font-display-latin text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
          Daily Arcana
        </span>
      </div>

      {!revealed ? (
        <div className="flex flex-col sm:flex-row items-center gap-4 py-2">
          <button
            type="button"
            onClick={handleReveal}
            className="w-24 sm:w-24 aspect-[2/3] rounded-xl overflow-hidden border border-[var(--accent-gold)]/55 shrink-0 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95 touch-manipulation"
            aria-label="翻開今日一牌"
          >
            <img
              src={TAROT_CARD_BACK_IMG}
              alt="偉特塔羅牌背"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </button>
          <div className="space-y-2.5 text-center sm:text-left flex-1">
            <div className="font-serif-editorial font-bold text-[16px] text-[var(--text-main)] leading-snug">
              靜下心呼吸一次，翻開屬於你今天的指引牌
            </div>
            <p className="text-[14px] text-[var(--text-secondary)] leading-[1.8]">
              每日依你的生辰印記與當日日期穩定生成唯一一張指引牌，不隨重新整理變動，陪你為今天定下清醒的步調。
            </p>
            <button
              type="button"
              onClick={handleReveal}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl btn-imperial text-[13.5px] font-bold cursor-pointer touch-manipulation"
            >
              <Sparkles className="w-4 h-4" />
              翻開今日指引牌
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => onInspectCard?.(reading.card.id)}
            disabled={!onInspectCard}
            className={`w-28 sm:w-32 aspect-[2/3] rounded-xl overflow-hidden border border-[var(--accent-gold)]/55 bg-[var(--bg-card-elevated)] shrink-0 ${
              onInspectCard ? "cursor-pointer touch-manipulation" : "cursor-default"
            }`}
            aria-label={onInspectCard ? `在牌典查看 ${reading.card.name}` : reading.card.name}
          >
            <img
              src={getTarotArtworkPath(reading.card.id)}
              alt={reading.card.name}
              className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isReversed ? "rotate-180" : ""
              }`}
              loading="lazy"
              decoding="async"
            />
          </button>

          <div className="flex-1 w-full space-y-3 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h4 className="font-serif-editorial font-bold text-[19px] sm:text-[20px] text-[var(--text-main)] leading-snug">
                  {reading.card.name}
                </h4>
                <span className="font-display-latin text-[12.5px] text-[var(--text-muted)]">
                  {reading.card.nameEn}
                </span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
                <span
                  className={`tag-slip text-[12px] font-bold ${
                    isReversed ? "pill-cinnabar" : "pill-jade"
                  }`}
                >
                  {reading.orientationLabel}
                </span>
                <span className="tag-neutral text-[12px]">
                  {reading.card.element}元素
                </span>
                {reading.focusArena && (
                  <span className="tag-slip pill-gold text-[12px] font-bold">
                    {reading.focusArena}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[13.5px]">
              <span className="font-semibold tone-brand">{reading.dailyMantra}</span>
              {reading.energyPhase && (
                <span className="text-[12px] px-2 py-0.5 rounded-md bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                  {reading.energyPhase}
                </span>
              )}
            </div>

            <p className="text-[14px] text-[var(--text-secondary)] leading-[1.85]">
              {reading.coreMessage}
            </p>
            {reading.tierFraming && (
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.75]">
                {reading.tierFraming}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="text-[12.5px] font-bold tone-jade">今日一步小行動</div>
                <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.75]">
                  {reading.microAction}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="text-[12.5px] font-bold tone-gold">溫柔提醒</div>
                <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.75]">
                  {reading.gentleCaution}
                </p>
              </div>
            </div>

            {(onInspectCard || onSaveToJournal) && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {onInspectCard && (
                  <button
                    type="button"
                    onClick={() => onInspectCard(reading.card.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[13px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                    在牌典細看此牌
                  </button>
                )}
                {onSaveToJournal && (
                  <button
                    type="button"
                    onClick={handleLogDaily}
                    disabled={savedToday}
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border text-[13px] font-medium transition-colors touch-manipulation ${
                      savedToday
                        ? "border-[var(--accent-jade)]/45 bg-[var(--accent-jade-bg)] text-[var(--accent-jade)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]"
                    }`}
                  >
                    {savedToday ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        已寫入今日日誌
                      </>
                    ) : (
                      <>
                        <NotebookPen className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                        存入占卜日誌
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
