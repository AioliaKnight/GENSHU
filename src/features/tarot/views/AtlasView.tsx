"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTarotApp } from "../app/TarotProvider";
import {
  getCardKabbalahProfile,
  getMinorNumerologyStage,
  getTarotArtworkPath,
  getTarotEsotericMeta,
  getTarotVisualSymbolism,
  TAROT_78_DECK,
  type TarotCardDef,
  type TarotSuit,
} from "../core";
import {
  ArrowLeft,
  Bookmark,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Compass,
  LayoutGrid,
  List,
  RotateCw,
  Search,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";

const SUIT_TABS: Array<{ id: "all" | TarotSuit; label: string }> = [
  { id: "all", label: "全套 78" },
  { id: "major", label: "大牌 22" },
  { id: "wands", label: "權杖 14" },
  { id: "cups", label: "聖杯 14" },
  { id: "swords", label: "寶劍 14" },
  { id: "pentacles", label: "錢幣 14" },
];

const ELEMENT_FILTERS = ["全部", "火", "水", "風", "土"] as const;
type ElementFilter = (typeof ELEMENT_FILTERS)[number];

interface CardDetailContentProps {
  card: TarotCardDef;
  previewReversed: boolean;
  onToggleReversed: () => void;
  onOpenLightbox: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAskWithCard: () => void;
}

function CardDetailContent({
  card,
  previewReversed,
  onToggleReversed,
  onOpenLightbox,
  isFavorite,
  onToggleFavorite,
  onAskWithCard,
}: CardDetailContentProps) {
  const esoteric = useMemo(
    () => getTarotEsotericMeta(card.id, card.suit, card.number, card.element),
    [card.id, card.suit, card.number, card.element]
  );
  const visual = useMemo(
    () => getTarotVisualSymbolism(card, previewReversed),
    [card, previewReversed]
  );
  const kabbalah = useMemo(
    () =>
      getCardKabbalahProfile({
        id: card.id,
        suit: card.suit,
        number: card.number,
        element: card.element,
      }),
    [card.id, card.suit, card.number, card.element]
  );
  const minorStage = useMemo(() => getMinorNumerologyStage(card), [card]);

  return (
    <div className="space-y-5">
      {/* Hero Card Artwork + Header Meta */}
      <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
        <div className="w-[216px] sm:w-[224px] shrink-0 space-y-2.5">
          <button
            type="button"
            onClick={onOpenLightbox}
            className="relative block w-full group rounded-xl overflow-hidden bg-[#0e0d0b] touch-manipulation"
          >
            <img
              src={getTarotArtworkPath(card.id)}
              alt={`${card.name} (${card.nameEn})`}
              className={`w-full aspect-[2/3] object-cover transition-transform duration-500 ${
                previewReversed ? "rotate-180" : ""
              }`}
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#182635]/90 text-[11.5px] text-[#f7f3eb]">
              <ZoomIn className="w-3.5 h-3.5" />
              放大
            </span>
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onToggleReversed}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-xl text-[12.5px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
            >
              <RotateCw className="w-3.5 h-3.5" />
              {previewReversed ? "正位" : "逆位"}
            </button>
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-xl text-[12.5px] font-medium border transition-colors touch-manipulation ${
                isFavorite
                  ? "border-[#b82931]/55 bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]"
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isFavorite ? "fill-current" : ""}`}
              />
              {isFavorite ? "已收藏" : "收藏"}
            </button>
          </div>
        </div>

        {/* Title & Key Tags */}
        <div className="flex-1 w-full space-y-3 min-w-0">
          <div className="text-center sm:text-left">
            <p className="text-[11.5px] uppercase tracking-[0.18em] font-display-latin text-[var(--accent-starlight)]">
              {card.suitLabel} · {card.roman}
            </p>
            <h2 className="text-[22px] sm:text-[24px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
              {card.name}
              {previewReversed && (
                <span className="ml-2 text-[13px] font-normal text-[var(--accent-cinnabar)]">
                  （逆位視角）
                </span>
              )}
            </h2>
            <p className="text-[13px] tracking-[0.14em] text-[var(--text-muted)] uppercase font-display-latin mt-0.5">
              {card.nameEn}
            </p>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 text-[12px]">
            <span className="pill-gold">{card.element}元素</span>
            <span className="tag-slip">星象：{card.astro}</span>
            {kabbalah && (
              <span className="pill-indigo">
                卡巴拉：{kabbalah.world.zhName} · {kabbalah.pillarLabel}
              </span>
            )}
          </div>

          {card.classicalEssence && (
            <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)] border-l-2 border-[var(--accent-starlight)] pl-3.5">
              {card.classicalEssence}
            </p>
          )}
        </div>
      </div>

      {/* Upright & Reversed Core Meanings */}
      <div className="grid grid-cols-1 gap-3">
        <div
          className={`rounded-xl p-4 border transition-colors ${
            !previewReversed
              ? "bg-[var(--bg-reading-well)] border-[var(--accent-starlight)]/50"
              : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)]"
          }`}
        >
          <div className="text-[13.5px] font-semibold text-[var(--text-main)] mb-1.5">
            正位核心 · {card.uprightKeywords.join("、")}
          </div>
          <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
            {card.uprightMeaning}
          </p>
        </div>

        <div
          className={`rounded-xl p-4 border transition-colors ${
            previewReversed
              ? "bg-[var(--bg-reading-well)] border-[var(--accent-cinnabar)]/50"
              : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)]"
          }`}
        >
          <div className="text-[13.5px] font-semibold text-[var(--text-main)] mb-1.5">
            逆位提醒 · {card.reversedKeywords.join("、")}
          </div>
          <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
            {card.reversedMeaning}
          </p>
        </div>
      </div>

      {/* Love & Career Practical Advice */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4">
          <div className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-main)] mb-1.5">
            <Sparkles className="w-4 h-4 text-[var(--accent-cinnabar)]" />
            情感與關係指引
          </div>
          <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
            {card.loveAdvice}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4">
          <div className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-main)] mb-1.5">
            <Compass className="w-4 h-4 text-[var(--accent-starlight)]" />
            事業與現實行動
          </div>
          <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
            {card.careerWealthAdvice}
          </p>
        </div>
      </div>

      {/* 1909 Rider-Waite Visual Symbolism & Esoteric Context */}
      {(visual || esoteric || minorStage) && (
        <div className="editorial-callout rounded-xl p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-main)]">
            <BookMarked className="w-4 h-4 text-[var(--accent-gold)]" />
            1909 偉特牌面象徵與深層脈絡
          </div>
          {visual && (
            <p className="text-[13.5px] leading-[1.8] text-[var(--text-secondary)]">
              榮格原型（{visual.jungianArchetype}）：{visual.palette}
              {visual.gazeAndPosture ? `｜${visual.gazeAndPosture}` : ""}
            </p>
          )}
          {minorStage && (
            <p className="text-[13.5px] leading-[1.8] text-[var(--text-secondary)]">
              數字階段（{minorStage.stageTitle}）：{minorStage.lifecycleNote}
            </p>
          )}
          {esoteric && (
            <p className="text-[13px] leading-[1.75] text-[var(--text-muted)]">
              黃金黎明對應：{esoteric.goldenDawnTitle}（{esoteric.kabbalahOrDecan}）
            </p>
          )}
        </div>
      )}

      {/* Desktop Action CTA */}
      <div className="hidden lg:flex items-center justify-end pt-1">
        <button
          type="button"
          onClick={onAskWithCard}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 text-[13px] font-medium hover:bg-[#1f3246] transition-colors"
        >
          <Sparkles className="w-4 h-4 text-[#c9a66b]" />
          以《{card.name}》為靈感發起占卜
        </button>
      </div>
    </div>
  );
}

export function AtlasView() {
  const {
    mode,
    settings,
    platform,
    favoriteCardIds,
    toggleFavoriteCard,
    atlasTarget,
    consumeAtlasTarget,
    launchQuickDivination,
  } = useTarotApp();

  const [query, setQuery] = useState("");
  const [suitFilter, setSuitFilter] = useState<"all" | TarotSuit>("all");
  const [elementFilter, setElementFilter] = useState<ElementFilter>("全部");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedId, setSelectedId] = useState("major-0");
  const [previewReversed, setPreviewReversed] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const sheetBodyRef = useRef<HTMLDivElement | null>(null);

  // Handle deep-link navigation from Today, Journal, or Academy
  useEffect(() => {
    if (!atlasTarget) return;
    if (atlasTarget.suit) {
      setSuitFilter(atlasTarget.suit);
      setElementFilter("全部");
      setFavoritesOnly(false);
      setQuery("");
    }
    if (atlasTarget.cardId) {
      setSelectedId(atlasTarget.cardId);
      setPreviewReversed(false);
      if (atlasTarget.openSheetOnMobile) {
        setMobileSheetOpen(true);
      }
    }
    consumeAtlasTarget();
  }, [atlasTarget, consumeAtlasTarget]);

  // Lock document scroll only when mobile full-screen sheet or lightbox is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!mobileSheetOpen && !lightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else setMobileSheetOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileSheetOpen, lightboxOpen]);

  // Reset mobile sheet scroll position when stepping between cards
  useEffect(() => {
    if (mobileSheetOpen && sheetBodyRef.current) {
      sheetBodyRef.current.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [selectedId, mobileSheetOpen]);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TAROT_78_DECK.filter((c) => {
      if (favoritesOnly && !favoriteCardIds.includes(c.id)) return false;
      if (suitFilter !== "all" && c.suit !== suitFilter) return false;
      if (elementFilter !== "全部" && c.element !== elementFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.roman.toLowerCase().includes(q) ||
        c.astro.toLowerCase().includes(q) ||
        c.element.includes(q) ||
        c.uprightKeywords.some((k) => k.toLowerCase().includes(q)) ||
        c.reversedKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, suitFilter, elementFilter, favoritesOnly, favoriteCardIds]);

  const activeCard = useMemo(
    () =>
      TAROT_78_DECK.find((c) => c.id === selectedId) ||
      filteredCards[0] ||
      TAROT_78_DECK[0],
    [selectedId, filteredCards]
  );

  const activeIndexInFiltered = useMemo(
    () => filteredCards.findIndex((c) => c.id === activeCard.id),
    [filteredCards, activeCard.id]
  );

  const handleSelectCard = (cardId: string) => {
    if (settings.enableHaptics) {
      platform.haptic("selection").catch(() => {});
    }
    setSelectedId(cardId);
    setPreviewReversed(false);
    // On mobile (< 1024px), open the dedicated full-height reading sheet
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
  };

  const handleStepCard = (delta: -1 | 1) => {
    const pool = filteredCards.length > 0 ? filteredCards : TAROT_78_DECK;
    const currIdx = pool.findIndex((c) => c.id === activeCard.id);
    const nextIdx =
      currIdx < 0 ? 0 : (currIdx + delta + pool.length) % pool.length;
    if (settings.enableHaptics) {
      platform.haptic("light").catch(() => {});
    }
    setSelectedId(pool[nextIdx].id);
    setPreviewReversed(false);
  };

  const handleToggleReversed = () => {
    if (settings.enableSound) platform.playTone("flip");
    setPreviewReversed((r) => !r);
  };

  const handleAskWithActiveCard = () => {
    setMobileSheetOpen(false);
    launchQuickDivination(
      "single",
      `關於《${activeCard.name}》所象徵的「${activeCard.uprightKeywords.slice(0, 2).join("、")}」，我目前最該看見的提醒是什麼？`
    );
  };

  const resetAllFilters = () => {
    setQuery("");
    setSuitFilter("all");
    setElementFilter("全部");
    setFavoritesOnly(false);
  };

  const hasActiveFilter =
    query.trim().length > 0 ||
    suitFilter !== "all" ||
    elementFilter !== "全部" ||
    favoritesOnly;

  return (
    <div className="space-y-4">
      {/* Sticky Mobile-First Search & Filter Toolbar (Zero Scroll Trap) */}
      <div
        className={`surface-card rounded-2xl p-3.5 sm:p-4 space-y-3 ${
          mode === "standalone"
            ? "sticky top-[calc(58px+env(safe-area-inset-top))] sm:top-[64px] z-20"
            : ""
        }`}
      >
        {/* Row 1: Search Input (16px on mobile to prevent iOS auto-zoom) + Result Count + View Mode */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋牌名、英文、星座或關鍵字..."
              aria-label="搜尋 78 張塔羅牌典"
              className="w-full h-11 pl-9 pr-9 text-[16px] sm:text-[14px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清除搜尋字詞"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-1 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="格狀檢視"
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors ${
                viewMode === "grid"
                  ? "bg-[#182635] text-[#f7f3eb]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="清單檢視"
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors ${
                viewMode === "list"
                  ? "bg-[#182635] text-[#f7f3eb]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Row 2: Suit Filter Pills (Horizontal Touch Scroll, Hidden Scrollbar) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-1 px-1 pb-0.5">
          {SUIT_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSuitFilter(t.id)}
              className={`px-3.5 py-2 rounded-xl text-[13px] font-medium whitespace-nowrap transition-colors border touch-manipulation shrink-0 ${
                suitFilter === t.id
                  ? "bg-[#182635] text-[#f7f3eb] border-[#c9a66b]/45"
                  : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Row 3: Element Chips + Favorites Filter + Mobile View Mode + Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {ELEMENT_FILTERS.map((el) => (
              <button
                key={el}
                type="button"
                onClick={() => setElementFilter(el)}
                className={`px-2.5 py-1 rounded-lg text-[12px] font-medium whitespace-nowrap border transition-colors touch-manipulation ${
                  elementFilter === el
                    ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {el === "全部" ? "全元素" : `${el}象`}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-medium whitespace-nowrap border transition-colors touch-manipulation ${
                favoritesOnly
                  ? "border-[#b82931]/55 bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
                  : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Bookmark
                className={`w-3 h-3 ${favoritesOnly ? "fill-current" : ""}`}
              />
              收藏（{favoriteCardIds.length}）
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
              {filteredCards.length} / 78 張
            </span>
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === "grid" ? "list" : "grid"))}
              aria-label={viewMode === "grid" ? "切換為清單檢視" : "切換為格狀檢視"}
              className="sm:hidden w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] inline-flex items-center justify-center text-[var(--text-secondary)]"
            >
              {viewMode === "grid" ? (
                <List className="w-4 h-4" />
              ) : (
                <LayoutGrid className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Natural-Scroll Card Collection (Mobile) + Sticky Split Inspector (Desktop lg+) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Card Collection — ZERO max-h / overflow-y-auto trap on mobile! */}
        <div className="lg:col-span-5">
          {filteredCards.length === 0 ? (
            <div className="surface-card rounded-2xl p-8 text-center space-y-3">
              <p className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                {favoritesOnly
                  ? "目前尚未收藏任何塔羅牌"
                  : "查無符合條件的塔羅牌"}
              </p>
              <p className="text-[13.5px] text-[var(--text-secondary)] leading-relaxed">
                {favoritesOnly
                  ? "點擊任一張牌面詳解中的「收藏」，即可建立專屬學習牌庫。"
                  : "可試著清除關鍵字或切換花色、元素篩選。"}
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-4 py-2 rounded-xl text-[13px] font-medium bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45"
                >
                  顯示全部 78 張牌
                </button>
              )}
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {filteredCards.map((c) => {
                const isSelected = c.id === activeCard.id;
                const isFav = favoriteCardIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCard(c.id)}
                    className="group relative text-left transition-transform active:scale-[0.98] touch-manipulation focus:outline-none"
                  >
                    <div
                      className={`relative overflow-hidden rounded-xl bg-[#0e0d0b] transition-all ${
                        isSelected
                          ? "ring-2 ring-[var(--accent-starlight)] ring-offset-2 ring-offset-[var(--bg-page)]"
                          : ""
                      }`}
                    >
                      <img
                        src={getTarotArtworkPath(c.id)}
                        alt={`${c.name} ${c.nameEn}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[2/3] object-cover"
                      />
                      {isFav && (
                        <span
                          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#182635]/85 text-[#e8949a] flex items-center justify-center"
                          aria-label="已收藏"
                        >
                          <Bookmark className="w-3.5 h-3.5 fill-current" />
                        </span>
                      )}
                    </div>
                    <div className="mt-2 px-0.5">
                      <div
                        className={`text-[13.5px] font-semibold truncate leading-snug ${
                          isSelected ? "text-[var(--accent-starlight)]" : "text-[var(--text-main)]"
                        }`}
                      >
                        {c.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                        {c.roman} · {c.element}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredCards.map((c) => {
                const isSelected = c.id === activeCard.id;
                const isFav = favoriteCardIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCard(c.id)}
                    className={`w-full text-left rounded-xl p-2.5 border flex items-center gap-3 transition-colors touch-manipulation bg-[var(--bg-card)] ${
                      isSelected
                        ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)]"
                        : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <img
                      src={getTarotArtworkPath(c.id)}
                      alt={c.name}
                      loading="lazy"
                      decoding="async"
                      className="w-14 aspect-[2/3] rounded-lg object-cover bg-[#0e0d0b] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[14px] font-semibold text-[var(--text-main)] truncate">
                          {c.roman} · {c.name}
                        </span>
                        {isFav && (
                          <Bookmark className="w-3.5 h-3.5 text-[#b82931] fill-current shrink-0" />
                        )}
                      </div>
                      <div className="text-[12px] text-[var(--text-muted)] truncate mt-0.5">
                        {c.element}元素 · {c.astro}
                      </div>
                      <div className="text-[12px] text-[var(--text-secondary)] truncate mt-1">
                        {c.uprightKeywords.slice(0, 3).join("、")}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Desktop (lg+) Sticky Split Inspector */}
        <div className="hidden lg:block lg:col-span-7 surface-card rounded-2xl p-6 lg:sticky lg:top-[84px] lg:max-h-[calc(100dvh-6.5rem)] lg:overflow-y-auto overscroll-contain tarot-atlas-scroll">
          <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--border-subtle)]">
            <span className="text-[12.5px] text-[var(--text-muted)] tabular-nums">
              {activeIndexInFiltered >= 0
                ? `第 ${activeIndexInFiltered + 1} / ${filteredCards.length} 張`
                : activeCard.roman}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStepCard(-1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一張
              </button>
              <button
                type="button"
                onClick={() => handleStepCard(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
              >
                下一張
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <CardDetailContent
            card={activeCard}
            previewReversed={previewReversed}
            onToggleReversed={handleToggleReversed}
            onOpenLightbox={() => setLightboxOpen(true)}
            isFavorite={favoriteCardIds.includes(activeCard.id)}
            onToggleFavorite={() => toggleFavoriteCard(activeCard.id)}
            onAskWithCard={handleAskWithActiveCard}
          />
        </div>
      </div>

      {/* Mobile (< lg) Full-Height Native Card Inspector Sheet (Smooth Independent Scroll) */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCard.name} 牌義詳解`}
          className="lg:hidden fixed inset-0 z-[70] flex flex-col bg-[var(--bg-card)] text-[var(--text-main)]"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
        >
          {/* Fixed Sheet Header */}
          <div className="h-14 px-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0 bg-[var(--bg-card)]">
            <button
              type="button"
              onClick={() => setMobileSheetOpen(false)}
              className="inline-flex items-center gap-1.5 px-2.5 h-10 rounded-xl text-[14px] font-medium text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] touch-manipulation"
            >
              <ArrowLeft className="w-4 h-4" />
              返回牌典
            </button>

            <span className="text-[12.5px] font-medium text-[var(--text-muted)] tabular-nums truncate">
              {activeIndexInFiltered >= 0
                ? `${activeIndexInFiltered + 1} / ${filteredCards.length}`
                : activeCard.roman}
            </span>

            <button
              type="button"
              onClick={() => toggleFavoriteCard(activeCard.id)}
              aria-label={favoriteCardIds.includes(activeCard.id) ? "取消收藏" : "收藏此牌"}
              className={`w-10 h-10 rounded-xl inline-flex items-center justify-center touch-manipulation ${
                favoriteCardIds.includes(activeCard.id)
                  ? "text-[#b82931] bg-[var(--accent-cinnabar-bg)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-card-elevated)]"
              }`}
            >
              <Bookmark
                className={`w-4 h-4 ${
                  favoriteCardIds.includes(activeCard.id) ? "fill-current" : ""
                }`}
              />
            </button>
          </div>

          {/* Dedicated Smooth-Scrolling Reading Body */}
          <div
            ref={sheetBodyRef}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-5"
          >
            <CardDetailContent
              card={activeCard}
              previewReversed={previewReversed}
              onToggleReversed={handleToggleReversed}
              onOpenLightbox={() => setLightboxOpen(true)}
              isFavorite={favoriteCardIds.includes(activeCard.id)}
              onToggleFavorite={() => toggleFavoriteCard(activeCard.id)}
              onAskWithCard={handleAskWithActiveCard}
            />
          </div>

          {/* Fixed Bottom Stepper + Divination Action Bar */}
          <div className="px-3.5 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStepCard(-1)}
              aria-label="上一張牌"
              className="w-11 h-11 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] inline-flex items-center justify-center text-[var(--text-main)] shrink-0 touch-manipulation"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleAskWithActiveCard}
              className="flex-1 h-11 rounded-xl bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 touch-manipulation"
            >
              <Sparkles className="w-4 h-4 text-[#c9a66b]" />
              以此牌提問占卜
            </button>
            <button
              type="button"
              onClick={() => handleStepCard(1)}
              aria-label="下一張牌"
              className="w-11 h-11 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] inline-flex items-center justify-center text-[var(--text-main)] shrink-0 touch-manipulation"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen High-Res Artwork Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[85] bg-black/85 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="關閉大圖"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-strong)] inline-flex items-center justify-center"
            style={{ top: "max(1rem, env(safe-area-inset-top))" }}
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={getTarotArtworkPath(activeCard.id)}
            alt={activeCard.name}
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[76dvh] w-auto rounded-2xl border border-[#c9a66b]/55 ${
              previewReversed ? "rotate-180" : ""
            }`}
          />
          <p className="mt-3 text-[15px] font-serif-editorial font-medium text-[#f7f3eb]">
            {activeCard.roman} · {activeCard.name}（{activeCard.nameEn}）
          </p>
        </div>
      )}
    </div>
  );
}
