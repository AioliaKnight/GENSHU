"use client";

import React, { useEffect, useState } from "react";
import { TAROT_CARD_BACK_IMG } from "../core";
import { Shuffle, Volume2, VolumeX } from "lucide-react";
import { isTarotSoundEnabled, playTarotFoley, setTarotSoundEnabled } from "@/lib/audio/tarotFoley";
import { triggerHaptic } from "../platform/capacitorBridge";

interface InteractiveCardFanProps {
  /** Number of face-down cards displayed in the curved fan (default 11) */
  cardCount?: number;
  /** Compact mode for tighter spaces like TodayView QuickYesNoOracleCard */
  compact?: boolean;
  disabled?: boolean;
  label?: string;
  onPickCard: (fanIndex: number) => void;
  onShuffle?: () => void;
}

export function InteractiveCardFan({
  cardCount = 11,
  compact = false,
  disabled = false,
  label = "輕觸選牌",
  onPickCard,
  onShuffle,
}: InteractiveCardFanProps) {
  const [focusedIdx, setFocusedIdx] = useState<number>(Math.floor(cardCount / 2));
  const [shuffling, setShuffling] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    setSoundOn(isTarotSoundEnabled());
  }, []);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setTarotSoundEnabled(next);
    if (next) playTarotFoley("tick");
  };

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const triggerShuffle = () => {
    if (disabled || shuffling) return;
    triggerHaptic("shuffle");
    playTarotFoley("shuffle");
    onShuffle?.();
    if (reducedMotion) return;
    setShuffling(true);
    window.setTimeout(() => setShuffling(false), 480);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      triggerHaptic("tick");
      playTarotFoley("tick");
      setFocusedIdx((prev) => (prev + 1) % cardCount);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      triggerHaptic("tick");
      playTarotFoley("tick");
      setFocusedIdx((prev) => (prev - 1 + cardCount) % cardCount);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerHaptic("pick");
      playTarotFoley("pick");
      onPickCard(focusedIdx);
    }
  };

  const mid = (cardCount - 1) / 2;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] text-[var(--text-muted)]">{label}</span>
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? "關閉抽牌音效" : "開啟抽牌音效"}
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--gold-on-dark)]/60 inline-flex items-center justify-center touch-manipulation"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[var(--gold-on-dark)]" /> : <VolumeX className="w-4 h-4 text-[var(--text-muted)]" />}
          </button>
          <button
            type="button"
            onClick={triggerShuffle}
            disabled={disabled || shuffling}
            className="inline-flex min-h-[40px] sm:min-h-[36px] items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[12px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--gold-on-dark)]/60 disabled:opacity-45 transition-colors touch-manipulation"
          >
            <Shuffle className={`w-3.5 h-3.5 ${shuffling ? "animate-spin" : ""}`} />
            洗牌
          </button>
        </div>
      </div>

      <div
        role="listbox"
        tabIndex={disabled ? -1 : 0}
        aria-label="扇形塔羅抽牌區（支援左右方向鍵與 Enter 抽牌）"
        onKeyDown={handleKeyDown}
        className={`relative w-full overflow-x-auto no-scrollbar rounded-[3px] border border-[var(--gold-on-dark)]/30 bg-gradient-to-b from-[var(--bg-reading-well)] via-[var(--bg-card-elevated)]/80 to-[var(--bg-reading-well)] px-3 focus:outline-none focus:ring-2 focus:ring-[var(--gold-on-dark)]/55 ${
          compact ? "pt-6 pb-4" : "pt-8 pb-6"
        }`}
      >
        {/* Subtle Ceremonial Corner Hairlines */}
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[var(--gold-on-dark)]/45" />
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[var(--gold-on-dark)]/45" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[var(--gold-on-dark)]/45" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[var(--gold-on-dark)]/45" />
        {/* Soft Altar Arc Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-0 h-20 opacity-70"
          style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(223, 199, 154,0.22), transparent 72%)" }}
        />
        <div
          className={`flex items-end justify-center mx-auto ${
            compact ? "min-w-[300px] h-[108px]" : "min-w-[340px] h-[136px]"
          }`}
        >
          {Array.from({ length: cardCount }).map((_, idx) => {
            const offset = idx - mid;
            const angle = offset * (compact ? 4.2 : 4.8);
            const arcDrop = Math.abs(offset) * Math.abs(offset) * (compact ? 1.15 : 1.45);
            const isFocused = focusedIdx === idx;
            const shuffleOffset = shuffling
              ? (idx % 2 === 0 ? -1 : 1) * 10
              : 0;

            return (
              <button
                key={idx}
                type="button"
                role="option"
                aria-selected={isFocused}
                aria-label={`抽取扇形牌疊第 ${idx + 1} 張`}
                disabled={disabled}
                onMouseEnter={() => { if (focusedIdx !== idx) { triggerHaptic("tick"); playTarotFoley("tick"); } setFocusedIdx(idx); }}
                onFocus={() => setFocusedIdx(idx)}
                onClick={() => { triggerHaptic("pick"); playTarotFoley("pick"); onPickCard(idx); }}
                style={{
                  transform: reducedMotion
                    ? isFocused
                      ? "translateY(-8px)"
                      : "none"
                    : `translate3d(${
                        idx === focusedIdx || Math.abs(idx - focusedIdx) > 1
                          ? 0
                          : idx < focusedIdx
                          ? -7
                          : 7
                      }px, ${arcDrop - (isFocused ? 14 : 0) + shuffleOffset}px, 0) rotate(${
                        shuffling ? angle * 0.35 : angle
                      }deg)`,
                  zIndex: isFocused ? 30 : 10 + idx,
                }}
                className={`relative shrink-0 rounded-[9px] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer touch-manipulation disabled:opacity-45 ${
                  compact
                    ? "w-[56px] sm:w-[64px] -mx-3 sm:-mx-2.5"
                    : "w-[64px] sm:w-[76px] -mx-3.5 sm:-mx-3"
                } aspect-[100/171] overflow-hidden bg-[#151412] ${
                  isFocused
                    ? "ring-2 ring-[#d9bb86]"
                    : "ring-1 ring-[var(--gold-on-dark)]/40 hover:ring-[#d9bb86]/80"
                }`}
              >
                <img
                  src={TAROT_CARD_BACK_IMG}
                  alt=""
                  draggable={false}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
                {isFocused && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#161513]/92 via-[#161513]/60 to-transparent py-0.5 text-center text-[11.5px] font-mono font-semibold text-[#ebd6aa]"
                  >
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
