"use client";

import React, { useMemo, useState } from "react";
import {
  getCardKabbalahProfile,
  getMinorNumerologyStage,
  getTarotArtworkPath,
  getTarotEsotericMeta,
  getTarotVisualSymbolism,
  TAROT_78_DECK,
  type TarotSuit,
} from "../core";
import {
  BookMarked,
  Compass,
  RotateCw,
  Search,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";

const SUIT_TABS: Array<{ id: "all" | TarotSuit; label: string }> = [
  { id: "all", label: "全套 78" },
  { id: "major", label: "大阿爾克那 22" },
  { id: "wands", label: "權杖 14" },
  { id: "cups", label: "聖杯 14" },
  { id: "swords", label: "寶劍 14" },
  { id: "pentacles", label: "錢幣 14" },
];

export function AtlasView() {
  const [query, setQuery] = useState("");
  const [suitFilter, setSuitFilter] = useState<"all" | TarotSuit>("all");
  const [selectedId, setSelectedId] = useState("major-0");
  const [previewReversed, setPreviewReversed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TAROT_78_DECK.filter((c) => {
      if (suitFilter !== "all" && c.suit !== suitFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.astro.toLowerCase().includes(q) ||
        c.element.includes(q) ||
        c.uprightKeywords.some((k) => k.toLowerCase().includes(q)) ||
        c.reversedKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, suitFilter]);

  const activeCard = useMemo(
    () =>
      TAROT_78_DECK.find((c) => c.id === selectedId) ||
      filteredCards[0] ||
      TAROT_78_DECK[0],
    [selectedId, filteredCards]
  );

  const esoteric = useMemo(
    () =>
      getTarotEsotericMeta(
        activeCard.id,
        activeCard.suit,
        activeCard.number,
        activeCard.element
      ),
    [activeCard.id, activeCard.suit, activeCard.number, activeCard.element]
  );
  const visual = useMemo(
    () => getTarotVisualSymbolism(activeCard, previewReversed),
    [activeCard, previewReversed]
  );
  const kabbalah = useMemo(
    () =>
      getCardKabbalahProfile({
        id: activeCard.id,
        suit: activeCard.suit,
        number: activeCard.number,
        element: activeCard.element,
      }),
    [activeCard.id, activeCard.suit, activeCard.number, activeCard.element]
  );
  const minorStage = useMemo(
    () => getMinorNumerologyStage(activeCard),
    [activeCard]
  );

  return (
    <div className="space-y-4">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/80 dark:bg-stone-950/60 p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋牌名、英文、星座、元素或關鍵字（如：愚者、Moon、轉折）"
              className="w-full pl-9 pr-3 py-2 text-[13px] rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/60 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-600/70"
            />
          </div>
          <span className="text-[12px] text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
            顯示 {filteredCards.length} / 78 張
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {SUIT_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSuitFilter(t.id)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors ${
                suitFilter === t.id
                  ? "bg-stone-900 text-amber-100 dark:bg-amber-200/90 dark:text-stone-950"
                  : "bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split View: Card Grid + Full Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Card Thumbnails */}
        <div className="lg:col-span-5 rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/75 dark:bg-stone-950/60 p-3 max-h-[680px] overflow-y-auto">
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2">
            {filteredCards.map((c) => {
              const isSelected = c.id === activeCard.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(c.id);
                    setPreviewReversed(false);
                  }}
                  className={`group text-left rounded-xl p-1.5 border transition-all touch-manipulation ${
                    isSelected
                      ? "border-amber-600 bg-amber-50/70 dark:bg-amber-950/30 ring-1 ring-amber-600/40"
                      : "border-transparent hover:border-stone-300 dark:hover:border-stone-700"
                  }`}
                >
                  <img
                    src={getTarotArtworkPath(c.id)}
                    alt={`${c.name} ${c.nameEn}`}
                    loading="lazy"
                    className="w-full aspect-[2/3] object-cover rounded-lg border border-stone-900/20"
                  />
                  <div className="mt-1.5 px-0.5">
                    <div className="text-[11.5px] font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {c.roman} · {c.name}
                    </div>
                    <div className="text-[10.5px] text-stone-500 dark:text-stone-400 truncate">
                      {c.element} · {c.astro}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Card Full Detail */}
        <div className="lg:col-span-7 rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/85 dark:bg-stone-950/70 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            {/* High-Res Card Artwork with Upright/Reversed Flip */}
            <div className="w-[190px] sm:w-[210px] shrink-0 space-y-2.5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="relative block w-full group rounded-xl overflow-hidden border border-amber-700/40 bg-[#12110F]"
              >
                <img
                  src={getTarotArtworkPath(activeCard.id)}
                  alt={`${activeCard.name} (${activeCard.nameEn})`}
                  className={`w-full aspect-[2/3] object-cover transition-transform duration-500 ${
                    previewReversed ? "rotate-180" : ""
                  }`}
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/70 text-[11px] text-amber-100 opacity-90 group-hover:opacity-100">
                  <ZoomIn className="w-3 h-3" />
                  放大檢視
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewReversed((r) => !r)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-[12px] font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/70"
              >
                <RotateCw className="w-3.5 h-3.5" />
                {previewReversed ? "切換回正位視角" : "翻轉預覽逆位"}
              </button>
            </div>

            {/* Metadata & Core Meaning */}
            <div className="flex-1 space-y-3 min-w-0">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-amber-800/80 dark:text-amber-300/80">
                  {activeCard.suitLabel} · {activeCard.roman}
                </p>
                <h2 className="text-[22px] font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                  {activeCard.name}
                </h2>
                <p
                  className="text-[13px] tracking-[0.14em] text-stone-500 dark:text-stone-400 uppercase"
                  style={{ fontFamily: "var(--font-latin-display, 'Cinzel', Georgia, serif)" }}
                >
                  {activeCard.nameEn}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[11.5px]">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100/80 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200">
                  {activeCard.element}元素
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                  星象對應：{activeCard.astro}
                </span>
                {kabbalah && (
                  <span className="px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                    卡巴拉：{kabbalah.world.zhName} · {kabbalah.pillarLabel}
                  </span>
                )}
              </div>

              {activeCard.classicalEssence && (
                <p className="text-[13px] leading-relaxed text-stone-700 dark:text-stone-300 border-l-2 border-amber-600/60 pl-3">
                  {activeCard.classicalEssence}
                </p>
              )}

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <div className="rounded-xl bg-stone-50 dark:bg-stone-900/60 p-3 border border-stone-200/70 dark:border-stone-800">
                  <div className="text-[12px] font-semibold text-stone-900 dark:text-stone-100 mb-1">
                    正位核心 · {activeCard.uprightKeywords.join("、")}
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-stone-700 dark:text-stone-300">
                    {activeCard.uprightMeaning}
                  </p>
                </div>

                <div className="rounded-xl bg-stone-50 dark:bg-stone-900/60 p-3 border border-stone-200/70 dark:border-stone-800">
                  <div className="text-[12px] font-semibold text-stone-900 dark:text-stone-100 mb-1">
                    逆位提醒 · {activeCard.reversedKeywords.join("、")}
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-stone-700 dark:text-stone-300">
                    {activeCard.reversedMeaning}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Guidance & Visual Symbolism */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-stone-200/70 dark:border-stone-800 p-3.5">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-stone-900 dark:text-stone-100 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                情感與關係指引
              </div>
              <p className="text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">
                {activeCard.loveAdvice}
              </p>
            </div>
            <div className="rounded-xl border border-stone-200/70 dark:border-stone-800 p-3.5">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-stone-900 dark:text-stone-100 mb-1">
                <Compass className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                事業與現實行動
              </div>
              <p className="text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">
                {activeCard.careerWealthAdvice}
              </p>
            </div>
          </div>

          {(visual || esoteric || minorStage) && (
            <div className="rounded-xl border border-stone-200/70 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/40 p-3.5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-stone-900 dark:text-stone-100">
                <BookMarked className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                1909 偉特牌面象徵與深層脈絡
              </div>
              {visual && (
                <p className="text-[12.5px] leading-relaxed text-stone-700 dark:text-stone-300">
                  榮格原型（{visual.jungianArchetype}）：{visual.palette}
                  {visual.gazeAndPosture ? `｜${visual.gazeAndPosture}` : ""}
                </p>
              )}
              {minorStage && (
                <p className="text-[12px] leading-relaxed text-stone-600 dark:text-stone-400">
                  數字階段（{minorStage.stageTitle}）：{minorStage.lifecycleNote}
                </p>
              )}
              {esoteric && (
                <p className="text-[12px] leading-relaxed text-stone-600 dark:text-stone-400">
                  黃金黎明對應：{esoteric.goldenDawnTitle}（{esoteric.kabbalahOrDecan}）
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[80] bg-black/85 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="關閉大圖"
            className="absolute top-4 right-4 p-2 rounded-full bg-stone-900/90 text-stone-200 border border-stone-700"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={getTarotArtworkPath(activeCard.id)}
            alt={activeCard.name}
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[78vh] w-auto rounded-2xl border border-amber-500/40 ${
              previewReversed ? "rotate-180" : ""
            }`}
          />
          <p className="mt-3 text-[14px] font-medium text-amber-100">
            {activeCard.roman} · {activeCard.name}（{activeCard.nameEn}）
          </p>
        </div>
      )}
    </div>
  );
}
