"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookmarkPlus,
  BookOpen,
  Check,
  Dices,
  Search,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import type { ElementName } from "@/lib/types";
import {
  CLASSICAL_NAME_PAIR_DB,
  NAMING_CHAR_LEXICON,
  NAMING_CORPUS_META,
  NAMING_STYLE_META,
  type NamingCorpusTag,
  type NamingGenderTag,
  type NamingStyleTag,
} from "@/lib/data/naming/personalNamingLexicon";
import { ZODIAC_RADICAL_RULES } from "@/lib/data/nameologyDeepDB";
import {
  rollDiceNameBatch,
  type DiceNameSuggestion,
  type DiceRollStrategy,
} from "@/lib/engines/nameDiceEngine";

const EL_GLAZE_CLASS: Record<ElementName, string> = {
  木: "wuxing-wood",
  火: "wuxing-fire",
  土: "wuxing-earth",
  金: "wuxing-metal",
  水: "wuxing-water",
};

const PIP_COORDS: Record<1 | 2 | 3 | 4 | 5 | 6, [number, number][]> = {
  1: [[12, 12]],
  2: [[7.5, 7.5], [16.5, 16.5]],
  3: [[7.5, 7.5], [12, 12], [16.5, 16.5]],
  4: [[7.5, 7.5], [16.5, 7.5], [7.5, 16.5], [16.5, 16.5]],
  5: [[7.5, 7.5], [16.5, 7.5], [12, 12], [7.5, 16.5], [16.5, 16.5]],
  6: [[7.5, 6.5], [16.5, 6.5], [7.5, 12], [16.5, 12], [7.5, 17.5], [16.5, 17.5]],
};

function DieFaceSvg({
  face,
  rolling,
  size = 22,
}: {
  face: 1 | 2 | 3 | 4 | 5 | 6;
  rolling?: boolean;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-300 ${
        rolling ? "rotate-180 scale-110" : ""
      }`}
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="4.5"
        fill="var(--bg-card)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {PIP_COORDS[face].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={face === 1 ? 2.2 : 1.65}
          fill={face === 1 || face === 4 ? "var(--accent-cinnabar)" : "currentColor"}
        />
      ))}
    </svg>
  );
}

function getScorePillClass(score: number): string {
  if (score >= 82) return "pill-jade";
  if (score >= 70) return "pill-gold";
  if (score >= 58) return "pill-indigo";
  return "pill-cinnabar";
}

export function NameDiceRollerCard({
  surname,
  xiYong,
  jiShen,
  zodiac,
  defaultGender = "unisex",
  onApplyName,
  onSaveSuggestion,
}: {
  surname: string;
  xiYong: ElementName[];
  jiShen: ElementName[];
  zodiac: string;
  defaultGender?: NamingGenderTag;
  onApplyName: (givenName: string, fullName: string) => void;
  onSaveSuggestion?: (suggestion: DiceNameSuggestion) => void;
}) {
  const [gender, setGender] = useState<NamingGenderTag>(defaultGender);
  const [style, setStyle] = useState<"all" | NamingStyleTag>("all");
  const [corpus, setCorpus] = useState<"all" | NamingCorpusTag>("all");
  const [nameLength, setNameLength] = useState<1 | 2>(2);
  const [strategy, setStrategy] = useState<DiceRollStrategy>("smart");
  const [rolling, setRolling] = useState(false);
  const [rollCount, setRollCount] = useState(0);
  const [recentHistory, setRecentHistory] = useState<string[]>([]);
  const [savedNames, setSavedNames] = useState<Record<string, boolean>>({});
  const [showClassicalDrawer, setShowClassicalDrawer] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState("");

  // Sync gender when parent baby gender switches
  useEffect(() => {
    setGender(defaultGender);
  }, [defaultGender]);

  const [batch, setBatch] = useState(() =>
    rollDiceNameBatch({
      surname,
      xiYong,
      jiShen,
      zodiac,
      gender: defaultGender,
      style: "all",
      corpus: "all",
      nameLength: 2,
      strategy: "smart",
      count: 6,
    })
  );

  // Re-roll cleanly when core surname / zodiac / xiYong / filters change
  useEffect(() => {
    setBatch(
      rollDiceNameBatch({
        surname,
        xiYong,
        jiShen,
        zodiac,
        gender,
        style,
        corpus,
        nameLength,
        strategy,
        count: 6,
      })
    );
    setRecentHistory([]);
  }, [surname, zodiac, xiYong.join(","), gender, style, corpus, nameLength, strategy]);

  const handleRollDice = (autoApplyBest = false) => {
    setRolling(true);
    const nextBatch = rollDiceNameBatch({
      surname,
      xiYong,
      jiShen,
      zodiac,
      gender,
      style,
      corpus,
      nameLength,
      strategy,
      count: 6,
      excludeFullNames: recentHistory.slice(-24),
    });
    setBatch(nextBatch);
    setRollCount((n) => n + 1);
    setRecentHistory((prev) => [
      ...prev.slice(-18),
      ...nextBatch.suggestions.map((s) => s.fullName),
    ]);
    if (autoApplyBest && nextBatch.suggestions[0]) {
      onApplyName(nextBatch.suggestions[0].givenName, nextBatch.suggestions[0].fullName);
    }
    window.setTimeout(() => setRolling(false), 320);
  };

  const handleSaveOne = (s: DiceNameSuggestion) => {
    onSaveSuggestion?.(s);
    setSavedNames((prev) => ({ ...prev, [s.fullName]: true }));
    window.setTimeout(() => {
      setSavedNames((prev) => {
        const next = { ...prev };
        delete next[s.fullName];
        return next;
      });
    }, 1800);
  };

  // Filtered Classical Poetry Pair Library for direct browsing + instant search
  const classicalCatalog = useMemo(() => {
    const zodiacRule = ZODIAC_RADICAL_RULES[zodiac];
    const badSet = new Set(Array.from(zodiacRule?.badChars || ""));
    const q = catalogSearch.trim().toLowerCase();
    return CLASSICAL_NAME_PAIR_DB.filter((p) => {
      if (corpus !== "all" && p.corpus !== corpus) return false;
      if (gender !== "unisex" && p.gender !== "unisex" && p.gender !== gender) return false;
      if (style !== "all" && p.style !== style) return false;
      if (!Array.from(p.pair).every((ch) => !badSet.has(ch))) return false;
      if (!q) return true;
      return (
        p.pair.toLowerCase().includes(q) ||
        p.source.toLowerCase().includes(q) ||
        p.verse.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        p.corpus.toLowerCase().includes(q)
      );
    });
  }, [corpus, gender, style, zodiac, catalogSearch]);

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
      {/* Header & Roll CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Dices className={`w-4 h-4 tone-gold transition-transform duration-300 ${rolling ? "rotate-180" : ""}`} />
            <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              命理骰子隨機取名機・古今詩詞命名大典
            </h4>
            <span className="px-2 py-0.5 rounded-full pill-gold text-xs font-semibold">
              {NAMING_CHAR_LEXICON.length} 精選吉字 × {CLASSICAL_NAME_PAIR_DB.length} 詩詞名典
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            鎖定姓氏「<strong className="text-[var(--text-main)]">{surname || "林"}</strong>」、八字喜用（<strong className="tone-jade">{xiYong.join("、")}</strong>）與屬{zodiac}避忌字根，可依詩經、楚辭、唐詩、宋詞、經史子集一鍵擲骰連出 6 組實算吉名。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] tone-gold">
            <DieFaceSvg face={batch.diceFaces[0]} rolling={rolling} size={20} />
            <DieFaceSvg face={batch.diceFaces[1]} rolling={rolling} size={20} />
            <span className="font-mono text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] ml-0.5">
              {rollCount > 0 ? `第 ${rollCount} 擲` : "待擲"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleRollDice(true)}
            className="min-h-[40px] px-4 py-2 rounded-lg btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
          >
            <Dices className={`w-4 h-4 ${rolling ? "animate-spin" : ""}`} />
            擲骰隨機取名
          </button>

          <button
            type="button"
            onClick={() => handleRollDice(false)}
            className="min-h-[40px] px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
            title="僅刷新下方 6 組候選靈感，不覆蓋目前上方輸入框"
          >
            <Wand2 className="w-3.5 h-3.5 tone-gold" />
            換一批靈感
          </button>
        </div>
      </div>

      {/* Corpus Source Filter (Zero horizontal-scroll: responsive wrap) */}
      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">典籍來源快篩（連動擲骰與下方名典）</span>
          {corpus !== "all" && (
            <span className="text-xs tone-gold font-semibold">
              已鎖定《{corpus}》典故優先出名
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCorpus("all")}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation border transition-colors ${
              corpus === "all"
                ? "btn-imperial border-transparent"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
            }`}
          >
            全部典籍（{CLASSICAL_NAME_PAIR_DB.length}）
          </button>
          {NAMING_CORPUS_META.map((item) => {
            const countInCorpus = CLASSICAL_NAME_PAIR_DB.filter((p) => p.corpus === item.key).length;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setCorpus(item.key)}
                title={item.desc}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation border transition-colors ${
                  corpus === item.key
                    ? "btn-imperial border-transparent"
                    : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
                }`}
              >
                {item.label}（{countInCorpus}）
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Matrix (Zero horizontal-scroll: responsive wrap & grids) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 text-xs">
        <div className="lg:col-span-6 space-y-1">
          <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">取名風格偏好</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStyle("all")}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation border transition-colors ${
                style === "all"
                  ? "btn-imperial border-transparent"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
              }`}
            >
              全部風格
            </button>
            {NAMING_STYLE_META.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setStyle(item.key)}
                title={item.desc}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation border transition-colors ${
                  style === item.key
                    ? "btn-imperial border-transparent"
                    : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-1">
          <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">氣質取向</div>
          <div className="grid grid-cols-3 rounded-lg p-0.5 segmented-track gap-0.5">
            {(
              [
                ["male", "男用"],
                ["female", "女用"],
                ["unisex", "不限"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setGender(k)}
                className={`min-h-[32px] py-1 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation transition-colors ${
                  gender === k
                    ? "surface-card text-[var(--text-main)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-1">
          <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">字數與擲骰策略</div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="grid grid-cols-2 rounded-lg p-0.5 segmented-track">
              {([2, 1] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setNameLength(len)}
                  className={`min-h-[32px] py-1 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation transition-colors ${
                    nameLength === len
                      ? "surface-card text-[var(--text-main)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {len === 2 ? "雙字" : "單字"}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 rounded-lg p-0.5 segmented-track">
              {(
                [
                  ["smart", "吉運"],
                  ["poetic", "詩詞"],
                ] as const
              ).map(([st, lbl]) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStrategy(st)}
                  className={`min-h-[32px] py-1 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation transition-colors ${
                    strategy === st
                      ? "surface-card text-[var(--text-main)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 6 Rolled Name Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {batch.suggestions.map((item, idx) => {
          const isSaved = Boolean(savedNames[item.fullName]);
          return (
            <div
              key={`${item.fullName}-${idx}`}
              className={`rounded-xl p-3.5 surface-elevated border transition-all flex flex-col justify-between gap-2.5 ${
                idx === 0
                  ? "border-[var(--accent-gold)]/70"
                  : "border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="tone-gold">
                      <DieFaceSvg face={item.dieFace} rolling={rolling} size={18} />
                    </span>
                    <span className="font-serif-editorial text-lg font-bold text-[var(--text-main)] tracking-[0.06em]">
                      {item.fullName}
                    </span>
                    {idx === 0 && (
                      <span className="px-1.5 py-0.5 rounded pill-gold text-[length:var(--type-meta)] font-semibold shrink-0">
                        本擲首選
                      </span>
                    )}
                  </div>
                  <span className={`px-2 py-0.5 rounded-md font-mono font-semibold text-[length:var(--type-meta)] shrink-0 ${getScorePillClass(item.score)}`}>
                    {item.score} 分
                  </span>
                </div>

                {/* Metrics Strip */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] font-semibold">
                    三才 {item.sanCai}（{item.sanCaiLuck}）
                  </span>
                  <span className="px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                    {item.phoneticsPattern} · {item.cadenceLabel}
                  </span>
                  {item.corpus && (
                    <span className="px-1.5 py-0.5 rounded pill-gold font-semibold">
                      {item.corpus}
                    </span>
                  )}
                  <span className="px-1.5 py-0.5 rounded pill-indigo font-semibold">
                    {item.styleLabel}
                  </span>
                </div>

                {/* Per-Character Elements & Meanings */}
                <div className="space-y-1">
                  {item.charNotes.map((cn, ci) => (
                    <div key={`${cn.char}-${ci}`} className="flex items-baseline gap-1.5 text-[length:var(--type-meta)]">
                      <span className={`px-1.5 py-0.5 rounded font-semibold text-[length:var(--type-meta)] shrink-0 ${EL_GLAZE_CLASS[cn.element]}`}>
                        {cn.char}·{cn.element} {cn.strokes}畫
                      </span>
                      <span className="text-[var(--text-secondary)] truncate">{cn.meaning}</span>
                    </div>
                  ))}
                </div>

                {/* Classical Source / Verse when available */}
                {(item.literarySource || item.pairMeaning) && (
                  <div className="rounded-lg px-2.5 py-1.5 surface-card border border-[var(--border-subtle)]/80 text-xs space-y-0.5">
                    {item.literarySource && (
                      <div className="font-semibold tone-gold">
                        出處：{item.literarySource}
                        {item.literaryVerse ? `「${item.literaryVerse}」` : ""}
                      </div>
                    )}
                    {item.pairMeaning && (
                      <p className="text-[var(--text-muted)] leading-snug">{item.pairMeaning}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Card Actions */}
              <div className="flex items-center gap-1.5 pt-2 border-t border-[var(--border-subtle)]/70">
                <button
                  type="button"
                  onClick={() => onApplyName(item.givenName, item.fullName)}
                  className="flex-1 min-h-[34px] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1 cursor-pointer touch-manipulation"
                >
                  <Sparkles className="w-3 h-3 tone-gold" />
                  套用剖析
                </button>
                {onSaveSuggestion && (
                  <button
                    type="button"
                    onClick={() => handleSaveOne(item)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer touch-manipulation transition-colors ${
                      isSaved
                        ? "pill-jade"
                        : "surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-jade)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {isSaved ? <Check className="w-3 h-3" /> : <BookmarkPlus className="w-3 h-3" />}
                    {isSaved ? "已收榜" : "收評比"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Expandable Classical Poetry Name Catalog Browser */}
      <div className="pt-2 border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setShowClassicalDrawer((v) => !v)}
          className="w-full min-h-[40px] px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-main)] cursor-pointer touch-manipulation"
        >
          <span className="inline-flex items-center gap-1.5 text-left">
            <BookOpen className="w-3.5 h-3.5 tone-gold shrink-0" />
            瀏覽經典詩詞典故名典（符合當前條件且避開屬{zodiac}忌根：共 {classicalCatalog.length} 組）
          </span>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] shrink-0">
            {showClassicalDrawer ? "收合名典" : "展開搜尋點選"}
          </span>
        </button>

        {showClassicalDrawer && (
          <div className="mt-3 space-y-3">
            {/* Instant Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="搜尋名字、詩句、出處或寓意，如：蘇軾、詩經、玉、月"
                  className="w-full min-h-[40px] pl-8 pr-8 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] focus:border-[var(--accent-gold)] focus:outline-none text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
                />
                {catalogSearch && (
                  <button
                    type="button"
                    onClick={() => setCatalogSearch("")}
                    aria-label="清除搜尋"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                顯示 {classicalCatalog.length} / {CLASSICAL_NAME_PAIR_DB.length} 組
              </span>
            </div>

            {classicalCatalog.length === 0 ? (
              <div className="rounded-xl p-4 surface-elevated border border-[var(--border-subtle)] text-center text-xs text-[var(--text-muted)]">
                查無符合「{catalogSearch || corpus}」的詩詞名典，可清除關鍵字或切換「全部典籍／全部風格」。
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {classicalCatalog.map((pair) => {
                  const full = (surname || "林") + pair.pair;
                  return (
                    <button
                      key={pair.pair}
                      type="button"
                      onClick={() => onApplyName(pair.pair, full)}
                      className="text-left rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors space-y-1 cursor-pointer touch-manipulation"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                          {full}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="px-1.5 py-0.5 rounded pill-gold text-[length:var(--type-meta)] font-semibold">
                            {pair.corpus}
                          </span>
                          <span className="px-1.5 py-0.5 rounded pill-indigo text-[length:var(--type-meta)] font-semibold">
                            {pair.style}
                          </span>
                        </div>
                      </div>
                      <div className="text-xs font-semibold tone-indigo truncate">
                        {pair.source}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] line-clamp-2 leading-snug">
                        「{pair.verse}」— {pair.meaning}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
