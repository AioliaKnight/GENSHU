"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_CARD_BACK_IMG } from "@/lib/data/tarot78DB";
import { drawDailyTarotCard } from "@/lib/engines/dailyTarotEngine";
import { Sparkles, Sun } from "lucide-react";

interface DailyTarotCardProps {
  userSeed: string;
}

function getLocalDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function DailyTarotCard({ userSeed }: DailyTarotCardProps) {
  const [dateKey, setDateKey] = useState<string>("");
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const today = getLocalDateKey();
    setDateKey(today);
    try {
      const saved = localStorage.getItem(`genshu_daily_tarot_revealed_${today}`);
      if (saved === "1") setRevealed(true);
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

  const isReversed = reading.orientation === "reversed";

  return (
    <section
      aria-label="今日一牌每日指引"
      className="surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 tone-gold shrink-0" />
          <span className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
            今日一牌・每日定心指引
          </span>
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
            {reading.dateStr}
          </span>
        </div>
        <span className="font-display-latin text-[11.5px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
          Daily Arcana · 每日一啟
        </span>
      </div>

      {!revealed ? (
        <div className="flex flex-col sm:flex-row items-center gap-4 py-1">
          <button
            type="button"
            onClick={handleReveal}
            className="w-20 h-32 rounded-lg overflow-hidden border border-[var(--accent-gold)]/45 shrink-0 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95"
            aria-label="翻開今日一牌"
          >
            <img
              src={TAROT_CARD_BACK_IMG}
              alt="偉特塔羅牌背"
              className="w-full h-full object-cover" loading="lazy" decoding="async" />
          </button>
          <div className="space-y-2 text-center sm:text-left flex-1">
            <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
              靜下心呼吸一次，翻開屬於你今天的指引牌
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-[1.75]">
              每日依你的生辰印記與當日日期穩定生成唯一一張指引牌——不隨重新整理變動，陪你為今天定下清醒的步調。
            </p>
            <button
              type="button"
              onClick={handleReveal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-imperial text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              翻開今日指引牌
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="w-24 sm:w-28 aspect-[2/3] rounded-lg overflow-hidden border border-[var(--accent-gold)]/45 bg-[var(--bg-card-elevated)] shrink-0 mx-auto sm:mx-0">
            <img
              src={getTarotArtworkPath(reading.card.id)}
              alt={reading.card.name}
              className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isReversed ? "rotate-180" : ""
              }`} loading="lazy" decoding="async" />
          </div>

          <div className="flex-1 space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  {reading.card.name}
                </h4>
                <span className="font-display-latin text-xs text-[var(--text-muted)]">
                  {reading.card.nameEn}
                </span>
                <span
                  className={`tag-slip text-xs font-bold ${
                    isReversed ? "pill-cinnabar" : "pill-jade"
                  }`}
                >
                  {reading.orientationLabel}
                </span>
                <span className="tag-neutral text-[11.5px]">
                  {reading.card.element}元素
                </span>
                {reading.focusArena && (
                  <span className="tag-slip pill-gold text-[11.5px] font-bold">
                    {reading.focusArena}
                  </span>
                )}
              </div>

            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold tone-brand">{reading.dailyMantra}</span>
              {reading.energyPhase && (
                <span className="text-xs px-2 py-0.5 rounded bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                  {reading.energyPhase}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              {reading.coreMessage}
            </p>
            {reading.tierFraming && (
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                {reading.tierFraming}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-2.5 space-y-0.5">
                <div className="text-xs font-bold tone-jade">今日一步小行動</div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                  {reading.microAction}
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-2.5 space-y-0.5">
                <div className="text-xs font-bold tone-gold">溫柔提醒</div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                  {reading.gentleCaution}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
