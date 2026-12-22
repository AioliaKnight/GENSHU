"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_CARD_BACK_IMG } from "@/lib/data/tarot78DB";
import { playTarotFoley } from "@/lib/audio/tarotFoley";
import { drawDailyTarotCard } from "@/lib/engines/dailyTarotEngine";
import { BookOpen, Check, Sparkles, Sun } from "lucide-react";
import { SentenceUsedSet } from "@/lib/utils/dedupeNarrative";

const DAILY_MOOD_TAGS = [
  "平靜清明",
  "專注行動",
  "猶豫拉扯",
  "需要沉澱",
  "充滿靈感",
] as const;

interface DailyTarotCardProps {
  userSeed: string;
  onRevealSound?: () => void;
  onInspectCard?: (cardId: string) => void;
  onSaveReflection?: (payload: {
    dateKey: string;
    cardId: string;
    name: string;
    nameEn: string;
    element: string;
    reversed: boolean;
    dateStr: string;
    mood: string;
    reflection: string;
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
  onRevealSound,
  onInspectCard,
  onSaveReflection,
}: DailyTarotCardProps) {
  const [dateKey, setDateKey] = useState<string>("");
  const [revealed, setRevealed] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [reflection, setReflection] = useState<string>("");
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    const today = getLocalDateKey();
    setDateKey(today);
    try {
      if (localStorage.getItem(`genshu_daily_tarot_revealed_${today}`) === "1") {
        setRevealed(true);
      }
      const savedRaw = localStorage.getItem(`genshu_daily_tarot_reflection_${today}`);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw) as { mood?: string; reflection?: string };
        if (parsed.mood) setSelectedMood(parsed.mood);
        if (parsed.reflection) setReflection(parsed.reflection);
        if (parsed.mood || parsed.reflection) setSavedFlag(true);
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
    playTarotFoley("flip", { isMajor: String(reading.card.id).startsWith("major") || String(reading.card.id).startsWith("m_") });
    if (revealed || flipping) return;
    setFlipping(true);
    onRevealSound?.();
    window.setTimeout(() => {
      setRevealed(true);
      setFlipping(false);
      try {
        localStorage.setItem(`genshu_daily_tarot_revealed_${dateKey}`, "1");
      } catch {
        // ignore
      }
    }, 340);
  };

  const persistReflection = (nextMood: string, nextText: string) => {
    const activeDate = dateKey || getLocalDateKey();
    try {
      localStorage.setItem(
        `genshu_daily_tarot_reflection_${activeDate}`,
        JSON.stringify({ mood: nextMood, reflection: nextText })
      );
    } catch {
      // ignore
    }
    if (onSaveReflection && (nextMood || nextText.trim())) {
      onSaveReflection({
        dateKey: activeDate,
        cardId: reading.card.id,
        name: reading.card.name,
        nameEn: reading.card.nameEn,
        element: reading.card.element,
        reversed: reading.orientation === "reversed",
        dateStr: reading.dateStr,
        mood: nextMood,
        reflection: nextText.trim(),
      });
      setSavedFlag(true);
    }
  };

  const handlePickMood = (mood: string) => {
    const nextMood = selectedMood === mood ? "" : mood;
    setSelectedMood(nextMood);
    if (nextMood || reflection.trim()) {
      persistReflection(nextMood, reflection);
    }
  };

  const handleSaveText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMood && !reflection.trim()) return;
    persistReflection(selectedMood, reflection);
  };

  const isReversed = reading.orientation === "reversed";
  // 同句同頁只出現一次（生成管線去重）
  const usedSentences = new SentenceUsedSet();
  usedSentences.claim(reading.coreMessage);
  const showTierFraming = Boolean(reading.tierFraming) && usedSentences.claim(reading.tierFraming);
  const showMicroAction = usedSentences.claim(reading.microAction);
  const showGentleCaution = usedSentences.claim(reading.gentleCaution);

  return (
    <section
      aria-label="今日一牌每日指引"
      className="surface-card rounded-[24px] p-4 sm:p-6 border border-[var(--border-subtle)] space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 tone-gold shrink-0" />
          <span className="font-serif-editorial font-bold text-[16px] sm:text-[17px] text-[var(--text-main)]">
            今日一牌・每日定心指引
          </span>
          <span className="font-mono text-[12px] px-2 py-0.5 rounded-md bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)] tabular-nums">
            {reading.dateStr}
          </span>
        </div>
        <span className="hidden sm:inline font-display-latin text-[11.5px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
          Daily Arcana
        </span>
      </div>

      {!revealed ? (
        <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
          {/* Borderless 2:3 Tactile 3D Card-Flip Container */}
          <button
            type="button"
            onClick={handleReveal}
            style={{ perspective: "1000px" }}
            className="w-56 sm:w-64 aspect-[100/171] shrink-0 cursor-pointer touch-manipulation focus:outline-none -rotate-2 drop-shadow-[0_22px_30px_rgba(0,0,0,0.30)]"
            aria-label="翻開今日一牌"
          >
            <div
              className="relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transformStyle: "preserve-3d",
                transform: flipping ? "rotateY(180deg) scale(1.03)" : "rotateY(0deg)",
              }}
            >
              {/* Back Face — Full-bleed borderless */}
              <div
                className="absolute inset-0 rounded-[14px] overflow-hidden bg-[#151412] ring-1 ring-[var(--gold-on-dark)]/45"
                style={{ backfaceVisibility: "hidden" }}
              >
                <img
                  src={TAROT_CARD_BACK_IMG}
                  alt="偉特塔羅牌背"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {/* Front Face Preview During Flip */}
              <div
                className="absolute inset-0 rounded-[14px] overflow-hidden bg-[#0e0d0b] shadow-[0_22px_30px_rgba(0,0,0,0.30)] ring-1 ring-[var(--gold-on-dark)]/45"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                {/* 翻牌前不透字：正面圖僅在翻動當下掛載，alt 不洩牌名 */}
                {flipping && (
                  <img
                    src={getTarotArtworkPath(reading.card.id)}
                    alt=""
                    aria-hidden="true"
                    className={`w-full h-full object-cover ${isReversed ? "rotate-180" : ""}`}
                  />
                )}
              </div>
            </div>
          </button>

          <div className="space-y-3 text-center sm:text-left flex-1">
            <div className="font-serif-editorial font-bold text-[17px] text-[var(--text-main)] leading-snug">
              深呼吸一次，輕觸翻牌
            </div>
            <p className="text-[14px] text-[var(--text-secondary)] leading-[1.8]">
              今日專屬一牌，為你定下今天的步調。
            </p>
            <button
              type="button"
              onClick={handleReveal}
              disabled={flipping}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-[3px] btn-imperial text-[14px] font-bold cursor-pointer touch-manipulation disabled:opacity-70"
            >
              <Sparkles className="w-4 h-4" />
              {flipping ? "正在翻開牌面..." : "翻開今日指引牌"}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
            {/* Borderless Full-Bleed 2:3 Card Artwork */}
            <div className="w-56 sm:w-64 shrink-0 flex flex-col items-center gap-2 -rotate-2">
              <button
                type="button"
                onClick={() => onInspectCard?.(reading.card.id)}
                disabled={!onInspectCard}
                className={`w-full aspect-[100/171] rounded-[14px] overflow-hidden bg-[#0e0d0b] shadow-[0_22px_30px_rgba(0,0,0,0.30)] ${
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
              {onInspectCard && (
                <button
                  type="button"
                  onClick={() => onInspectCard(reading.card.id)}
                  className="inline-flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[var(--accent-starlight)] hover:underline py-1 touch-manipulation"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  查看牌典詳解
                </button>
              )}
            </div>

            <div className="flex-1 w-full space-y-3 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <h4 className="font-serif-editorial font-bold text-[20px] sm:text-[21px] text-[var(--text-main)] leading-snug">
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

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[14px]">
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
              {showTierFraming && reading.tierFraming && (
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.75]">
                  {reading.tierFraming}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                <div className={`rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-1 ${showMicroAction ? "" : "hidden"}`}>
                  <div className="text-[12.5px] font-bold tone-jade">今日一步小行動</div>
                  <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.75]">
                    {reading.microAction}
                  </p>
                </div>
                <div className={`rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-1 ${showGentleCaution ? "" : "hidden"}`}>
                  <div className="text-[12.5px] font-bold tone-gold">溫柔提醒</div>
                  <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.75]">
                    {reading.gentleCaution}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Inline Personal Reflection & Mood Check-In (Directly syncs to Journal) */}
          {onSaveReflection && (
            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-[var(--text-main)]">
                  此刻覺察微筆記
                </span>
                {savedFlag && (
                  <span className="inline-flex items-center gap-1 text-[12px] text-[var(--accent-jade)] font-medium">
                    <Check className="w-3.5 h-3.5" />
                    已同步至占卜日誌
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {DAILY_MOOD_TAGS.map((mood) => {
                  const active = selectedMood === mood;
                  return (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => handlePickMood(mood)}
                      className={`px-3 min-h-[34px] rounded-full text-[12.5px] font-medium border transition-colors touch-manipulation ${
                        active
                          ? "bg-[#182635] text-[#f7f3eb] border-[var(--gold-on-dark)]/45"
                          : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {mood}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSaveText} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={reflection}
                  onChange={(e) => {
                    setReflection(e.target.value);
                    setSavedFlag(false);
                  }}
                  placeholder="寫下看到這張牌的第一個念頭，或今天想留意的現實線索..."
                  className="flex-1 min-h-[42px] px-3.5 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[13.5px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
                />
                <button
                  type="submit"
                  disabled={!selectedMood && !reflection.trim()}
                  className="px-4 min-h-[42px] rounded-[3px] bg-[#182635] text-[#f7f3eb] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium hover:bg-[#1f3246] transition-colors disabled:opacity-45 touch-manipulation shrink-0"
                >
                  記下此刻
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
