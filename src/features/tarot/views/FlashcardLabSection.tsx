"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK, type TarotSuit } from "../core";
import {
  computeNextSRS,
  getSRSSummary,
  loadSRSStore,
  previewIntervalLabel,
  saveSRSStore,
  type SRSGrade,
  type SRSStore,
} from "../core/flashcardSRS";
import { useTarotApp } from "../app/TarotProvider";
import { BookOpen, Eye, EyeOff, ListOrdered, RotateCw, Shuffle } from "lucide-react";

const RANDOM_PREF_KEY = "genshu_tarot_srs_random_v1";

function deterministicHash(str: string, seed: number): number {
  let h = (2166136261 ^ seed) >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function shuffleWithSeed<T extends { id: string }>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed || 1) >>> 0;
  const nextRand = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 0x100000000;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeFreshSeed(): number {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return (buf[0] % 0x7fffffff) + 1;
  }
  return ((Date.now() ^ Math.floor(Math.random() * 0xfffffff)) >>> 0) || 1;
}

type SRSDeckFilter = "due" | "all" | TarotSuit;

const DECK_FILTER_TABS: Array<{ id: SRSDeckFilter; label: string }> = [
  { id: "due", label: "今日待複習" },
  { id: "all", label: "全部 78" },
  { id: "major", label: "大牌 22" },
  { id: "wands", label: "權杖" },
  { id: "cups", label: "聖杯" },
  { id: "swords", label: "寶劍" },
  { id: "pentacles", label: "錢幣" },
];

const SUIT_NAMES: Record<TarotSuit, string> = {
  major: "大阿爾克那",
  wands: "權杖",
  cups: "聖杯",
  swords: "寶劍",
  pentacles: "錢幣",
};

const GRADE_BUTTONS: Array<{
  grade: SRSGrade;
  label: string;
  tone: string;
}> = [
  {
    grade: "again",
    label: "忘記重學",
    tone: "border-[var(--accent-cinnabar)]/55 bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]",
  },
  {
    grade: "hard",
    label: "有點模糊",
    tone: "border-[var(--accent-gold)]/55 bg-[var(--bg-reading-well)] text-[var(--text-main)]",
  },
  {
    grade: "good",
    label: "記得清晰",
    tone: "border-[var(--accent-jade)]/55 bg-[var(--accent-jade-bg)] text-[var(--accent-jade)]",
  },
  {
    grade: "easy",
    label: "非常熟練",
    tone: "border-[var(--gold-on-dark)]/55 bg-[#284664] text-[#f7f2e8]",
  },
];

export function FlashcardLabSection({
  onReviewed,
}: {
  onReviewed?: (cardId: string, grade: SRSGrade) => void;
} = {}) {
  const { settings, platform, openAtlasCard } = useTarotApp();
  const [store, setStore] = useState<SRSStore>({});
  const [deckFilter, setDeckFilter] = useState<SRSDeckFilter>("due");
  const [blindMode, setBlindMode] = useState(true);
  const [includeReversed, setIncludeReversed] = useState(true);
  const [randomOrder, setRandomOrder] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [sessionDone, setSessionDone] = useState(0);

  useEffect(() => {
    setStore(loadSRSStore());
    try {
      const savedRandom = window.localStorage.getItem(RANDOM_PREF_KEY);
      if (savedRandom === "1") {
        setRandomOrder(true);
        setShuffleSeed(makeFreshSeed());
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleRandomOrder = () => {
    const next = !randomOrder;
    setRandomOrder(next);
    setCursor(0);
    setFlipped(false);
    if (next) {
      setShuffleSeed(makeFreshSeed());
      if (settings.enableSound) platform.playTone("shuffle");
    }
    try {
      window.localStorage.setItem(RANDOM_PREF_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
  };

  const handleReshuffle = () => {
    setShuffleSeed(makeFreshSeed());
    setCursor(0);
    setFlipped(false);
    if (settings.enableSound) platform.playTone("shuffle");
    if (settings.enableHaptics) platform.haptic("light").catch(() => {});
  };

  const summary = useMemo(() => getSRSSummary(store), [store]);

  const queue = useMemo(() => {
    const now = Date.now();
    const base =
      deckFilter === "due"
        ? TAROT_78_DECK.filter((c) => {
            const prog = store[c.id];
            return !prog || prog.dueAt <= now;
          })
        : deckFilter === "all"
          ? TAROT_78_DECK
          : TAROT_78_DECK.filter((c) => c.suit === deckFilter);

    return randomOrder ? shuffleWithSeed(base, shuffleSeed) : base;
  }, [deckFilter, store, randomOrder, shuffleSeed]);

  const currentCard = queue.length > 0 ? queue[cursor % queue.length] : null;
  const isReversedPreview =
    includeReversed && currentCard
      ? randomOrder
        ? deterministicHash(currentCard.id, shuffleSeed + cursor) % 5 < 2
        : (currentCard.number + cursor) % 3 === 1
      : false;
  const currentProgress = currentCard ? store[currentCard.id] : undefined;

  const handleFlip = () => {
    setFlipped((f) => !f);
    if (settings.enableSound) platform.playTone("flip");
    if (settings.enableHaptics) platform.haptic("light").catch(() => {});
  };

  const handleGrade = (grade: SRSGrade) => {
    if (!currentCard) return;
    const updatedProg = computeNextSRS(store[currentCard.id], grade);
    const nextStore = { ...store, [currentCard.id]: updatedProg };
    setStore(nextStore);
    saveSRSStore(nextStore);
    onReviewed?.(currentCard.id, grade);
    setSessionDone((n) => n + 1);
    setFlipped(false);
    if (deckFilter !== "due") {
      setCursor((c) => c + 1);
    }
    if (settings.enableHaptics) {
      platform.haptic(grade === "again" ? "medium" : "light").catch(() => {});
    }
  };

  return (
    <div className="space-y-4">
      {/* SRS Progress Overview */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="surface-card rounded-[3px] p-3 text-center">
          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">今日待複習</div>
          <div className="text-[18px] font-semibold text-[var(--accent-cinnabar)] tabular-nums mt-0.5">
            {summary.dueNow}
          </div>
        </div>
        <div className="surface-card rounded-[3px] p-3 text-center">
          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">已熟練牌面</div>
          <div className="text-[18px] font-semibold text-[var(--accent-jade)] tabular-nums mt-0.5">
            {summary.mastered} / 78
          </div>
        </div>
        <div className="surface-card rounded-[3px] p-3 text-center">
          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">本次完成</div>
          <div className="text-[18px] font-semibold text-[var(--accent-starlight)] tabular-nums mt-0.5">
            {sessionDone}
          </div>
        </div>
      </div>

      {/* Main Flashcard Stage */}
      <div className="surface-card rounded-[3px] p-4 sm:p-6 space-y-5">
        {/* Filter Pills + Study Options */}
        <div className="space-y-2.5 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
            {DECK_FILTER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setDeckFilter(t.id);
                  setCursor(0);
                  setFlipped(false);
                  if (randomOrder) setShuffleSeed(makeFreshSeed());
                }}
                className={`px-3 py-1.5 rounded-[3px] text-[12.5px] font-medium whitespace-nowrap border transition-colors touch-manipulation ${
                  deckFilter === t.id
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleRandomOrder}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                  randomOrder
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {randomOrder ? (
                  <Shuffle className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
                ) : (
                  <ListOrdered className="w-3.5 h-3.5" />
                )}
                {randomOrder ? "隨機出題" : "順序出題"}
              </button>

              {randomOrder && queue.length > 1 && (
                <button
                  type="button"
                  onClick={handleReshuffle}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] text-[12px] font-medium border border-[var(--border-strong)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  <Shuffle className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                  重新洗牌
                </button>
              )}

              <button
                type="button"
                onClick={() => setBlindMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                  blindMode
                    ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {blindMode ? "盲卡模式" : "顯示正面牌名"}
              </button>
              <button
                type="button"
                onClick={() => setIncludeReversed((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                  includeReversed
                    ? "border-[var(--accent-gold)]/60 bg-[var(--bg-reading-well)] text-[var(--text-main)]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                {includeReversed ? "含逆位練習" : "僅正位練習"}
              </button>
            </div>

            {queue.length > 0 && (
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] tabular-nums">
                {randomOrder ? "隨機洗牌" : "順序排程"} · {(cursor % queue.length) + 1} / {queue.length}
              </span>
            )}
          </div>
        </div>

        {!currentCard ? (
          <div className="py-10 text-center space-y-2.5">
            <p className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)]">
              今日待複習的牌面已全部完成
            </p>
            <p className="text-[13.5px] text-[var(--text-secondary)]">
              可切換至「全部 78」或指定花色繼續強化熟練度。
            </p>
            <button
              type="button"
              onClick={() => setDeckFilter("all")}
              className="mt-2 px-4 min-h-[40px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium"
            >
              瀏覽全部 78 張記憶卡
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-5">
            {/* Interactive 3D Borderless Flashcard */}
            <button
              type="button"
              onClick={handleFlip}
              style={{ perspective: "1100px" }}
              className="w-full max-w-[270px] aspect-[100/171] cursor-pointer focus:outline-none touch-manipulation"
              aria-label={flipped ? "翻回牌面" : "翻開查看牌義解答"}
            >
              <div
                className="relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformStyle: "preserve-3d",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Front Face: Pure Borderless Raw Artwork */}
                <div
                  className="absolute inset-0 rounded-[3px] overflow-hidden bg-[#0e0d0b]"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src={getTarotArtworkPath(currentCard.id)}
                    alt="記憶翻卡"
                    className={`w-full h-full object-cover ${
                      isReversedPreview ? "rotate-180" : ""
                    }`}
                  />
                  {!blindMode && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pt-8 pb-3 px-3 text-center">
                      <div className="font-serif-editorial text-[16px] font-bold text-[#f7f2e8]">
                        {currentCard.roman} · {currentCard.name}
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[#e8d5b3]">
                        {isReversedPreview ? "逆位視角" : "正位視角"}
                      </div>
                    </div>
                  )}
                </div>

                {/* Back Face: Structured Study Answer */}
                <div
                  className="absolute inset-0 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-reading-well)] p-5 flex flex-col justify-between text-left"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="space-y-2.5 overflow-y-auto no-scrollbar">
                    <div>
                      <div className="text-[length:var(--type-meta)] uppercase tracking-[0.18em] font-display-latin text-[var(--accent-starlight)]">
                        {currentCard.suitLabel} · {currentCard.roman}
                        {isReversedPreview ? " · 逆位" : " · 正位"}
                      </div>
                      <h3 className="text-[21px] font-serif-editorial font-bold text-[var(--text-main)] mt-0.5">
                        {currentCard.name}
                      </h3>
                      <div className="text-[12px] text-[var(--text-muted)]">
                        {currentCard.nameEn} · {currentCard.element}元素 · {currentCard.astro}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {(isReversedPreview
                        ? currentCard.reversedKeywords
                        : currentCard.uprightKeywords
                      )
                        .slice(0, 4)
                        .map((kw) => (
                          <span
                            key={kw}
                            className="px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-medium text-[var(--text-main)]"
                          >
                            {kw}
                          </span>
                        ))}
                    </div>

                    <p className="text-[13.5px] leading-[1.78] text-[var(--text-secondary)]">
                      {isReversedPreview
                        ? currentCard.reversedMeaning
                        : currentCard.uprightMeaning}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    <span>記憶盒階：Lv.{currentProgress?.box ?? 0} / 5</span>
                    <span>已複習 {currentProgress?.reviews ?? 0} 次</span>
                  </div>
                </div>
              </div>
            </button>

            {/* Controls */}
            {!flipped ? (
              <div className="text-center space-y-2.5 w-full max-w-md">
                <p className="text-[13px] text-[var(--text-muted)]">
                  {isReversedPreview ? "目前為「逆位」視角：" : "目前為「正位」視角："}
                  先在腦中回想牌名與關鍵字，再輕點翻面核對。
                </p>
                <button
                  type="button"
                  onClick={handleFlip}
                  className="w-full min-h-[44px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[14px] font-medium touch-manipulation"
                >
                  翻面查看答案
                </button>
              </div>
            ) : (
              <div className="w-full max-w-lg space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {GRADE_BUTTONS.map((btn) => (
                    <button
                      key={btn.grade}
                      type="button"
                      onClick={() => handleGrade(btn.grade)}
                      className={`rounded-[3px] border px-2.5 py-2.5 text-center transition-colors touch-manipulation ${btn.tone}`}
                    >
                      <div className="text-[13px] font-semibold">{btn.label}</div>
                      <div className="text-[length:var(--type-meta)] opacity-80 mt-0.5 tabular-nums">
                        {previewIntervalLabel(currentProgress, btn.grade)}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => openAtlasCard(currentCard.id)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--accent-starlight)] hover:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    在牌典細讀完整象徵與心得
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5-Suit Mastery Progress Bars */}
      <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
        <h3 className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
          五大牌組長期記憶熟練度（Lv.3 以上計入熟練）
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(Object.keys(summary.bySuit) as TarotSuit[]).map((suit) => {
            const s = summary.bySuit[suit];
            const pct = Math.round((s.mastered / s.total) * 100);
            return (
              <div key={suit} className="space-y-1">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-[var(--text-main)]">{SUIT_NAMES[suit]}</span>
                  <span className="text-[var(--text-muted)] tabular-nums">
                    {s.mastered} / {s.total}（{pct}%）
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
                  <div
                    className="h-full bg-[#284664] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
