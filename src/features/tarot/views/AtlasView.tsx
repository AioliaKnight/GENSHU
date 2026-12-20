"use client";

import React, { useMemo, useState } from "react";
import { useTarotApp } from "../app/TarotProvider";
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
  const { settings, platform } = useTarotApp();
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
      <div className="surface-card rounded-2xl p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋牌名、英文、星座、元素或關鍵字（如：愚者、Moon、轉折）"
              className="w-full pl-9 pr-3 py-2 text-[13px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
            />
          </div>
          <span className="text-[12px] text-[var(--text-muted)] tabular-nums shrink-0">
            顯示 {filteredCards.length} / 78 張
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {SUIT_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSuitFilter(t.id)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors border ${
                suitFilter === t.id
                  ? "bg-[#284664] text-[#f7f3eb] border-[#c9a66b]/40"
                  : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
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
        <div className="lg:col-span-5 surface-card rounded-2xl p-3 max-h-[680px] overflow-y-auto">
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
                  className={`group text-left rounded-xl p-1.5 border transition-colors touch-manipulation ${
                    isSelected
                      ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)]"
                      : "border-transparent hover:border-[var(--border-strong)] hover:bg-[var(--bg-reading-well)]"
                  }`}
                >
                  <img
                    src={getTarotArtworkPath(c.id)}
                    alt={`${c.name} ${c.nameEn}`}
                    loading="lazy"
                    className="w-full aspect-[2/3] object-cover rounded-lg border border-[var(--border-strong)]"
                  />
                  <div className="mt-1.5 px-0.5">
                    <div className="text-[11.5px] font-semibold text-[var(--text-main)] truncate">
                      {c.roman} · {c.name}
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                      {c.element} · {c.astro}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Card Full Detail */}
        <div className="lg:col-span-7 surface-card rounded-2xl p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            {/* High-Res Card Artwork with Upright/Reversed Flip */}
            <div className="w-[190px] sm:w-[210px] shrink-0 space-y-2.5">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="relative block w-full group rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-card-elevated)]"
              >
                <img
                  src={getTarotArtworkPath(activeCard.id)}
                  alt={`${activeCard.name} (${activeCard.nameEn})`}
                  className={`w-full aspect-[2/3] object-cover transition-transform duration-500 ${
                    previewReversed ? "rotate-180" : ""
                  }`}
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#284664]/90 text-[11px] text-[#f7f3eb] opacity-90 group-hover:opacity-100">
                  <ZoomIn className="w-3 h-3" />
                  放大檢視
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (settings.enableSound) platform.playTone("flip");
                  setPreviewReversed((r) => !r);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-[12px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5" />
                {previewReversed ? "切換回正位視角" : "翻轉預覽逆位"}
              </button>
            </div>

            {/* Metadata & Core Meaning */}
            <div className="flex-1 space-y-3 min-w-0">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
                  {activeCard.suitLabel} · {activeCard.roman}
                </p>
                <h2 className="text-[22px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
                  {activeCard.name}
                </h2>
                <p className="text-[13px] tracking-[0.14em] text-[var(--text-muted)] uppercase font-display-latin">
                  {activeCard.nameEn}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[11.5px]">
                <span className="pill-gold">{activeCard.element}元素</span>
                <span className="tag-slip">星象對應：{activeCard.astro}</span>
                {kabbalah && (
                  <span className="pill-indigo">
                    卡巴拉：{kabbalah.world.zhName} · {kabbalah.pillarLabel}
                  </span>
                )}
              </div>

              {activeCard.classicalEssence && (
                <p className="text-[13px] leading-relaxed text-[var(--text-secondary)] border-l-2 border-[var(--accent-starlight)] pl-3">
                  {activeCard.classicalEssence}
                </p>
              )}

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <div className="rounded-xl bg-[var(--bg-reading-well)] p-3 border border-[var(--border-subtle)]">
                  <div className="text-[12px] font-semibold text-[var(--text-main)] mb-1">
                    正位核心 · {activeCard.uprightKeywords.join("、")}
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                    {activeCard.uprightMeaning}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--bg-reading-well)] p-3 border border-[var(--border-subtle)]">
                  <div className="text-[12px] font-semibold text-[var(--text-main)] mb-1">
                    逆位提醒 · {activeCard.reversedKeywords.join("、")}
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                    {activeCard.reversedMeaning}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Guidance & Visual Symbolism */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-main)] mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-cinnabar)]" />
                情感與關係指引
              </div>
              <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {activeCard.loveAdvice}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-main)] mb-1">
                <Compass className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                事業與現實行動
              </div>
              <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {activeCard.careerWealthAdvice}
              </p>
            </div>
          </div>

          {(visual || esoteric || minorStage) && (
            <div className="editorial-callout rounded-xl p-3.5 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-main)]">
                <BookMarked className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                1909 偉特牌面象徵與深層脈絡
              </div>
              {visual && (
                <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                  榮格原型（{visual.jungianArchetype}）：{visual.palette}
                  {visual.gazeAndPosture ? `｜${visual.gazeAndPosture}` : ""}
                </p>
              )}
              {minorStage && (
                <p className="text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  數字階段（{minorStage.stageTitle}）：{minorStage.lifecycleNote}
                </p>
              )}
              {esoteric && (
                <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">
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
          className="fixed inset-0 z-[80] bg-black/80 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="關閉大圖"
            className="absolute top-4 right-4 p-2 rounded-full bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-strong)]"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={getTarotArtworkPath(activeCard.id)}
            alt={activeCard.name}
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[78vh] w-auto rounded-2xl border border-[#c9a66b]/55 ${
              previewReversed ? "rotate-180" : ""
            }`}
          />
          <p className="mt-3 text-[14px] font-serif-editorial font-medium text-[#f7f3eb]">
            {activeCard.roman} · {activeCard.name}（{activeCard.nameEn}）
          </p>
        </div>
      )}
    </div>
  );
}
