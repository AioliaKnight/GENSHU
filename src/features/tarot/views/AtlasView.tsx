"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import {
  getCardKabbalahProfile,
  getDecanByCardId,
  getMinorNumerologyStage,
  getTarotArtworkPath,
  getTarotEsotericMeta,
  getTarotPracticeGuide,
  getTarotYesNoTiming,
  lookupTarotCourtPipRelation,
  TAROT_YES_NO_LABEL,
  type TarotYesNoPolarity,
  getTarotVisualSymbolism,
  TAROT_78_DECK,
  type TarotCardDef,
  type TarotSuit,
} from "../core";
import { useTarotApp } from "../app/TarotProvider";
import { CardComparisonPanel } from "../components/CardComparisonPanel";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import {
  ArrowLeft,
  ArrowLeftRight,
  Bookmark,
  BookMarked,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Dices,
  LayoutGrid,
  List,
  NotebookPen,
  RotateCw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Type,
  X,
  ZoomIn,
} from "lucide-react";

const ATLAS_NOTES_KEY = "genshu_tarot_atlas_notes_v1";

const SUIT_TABS: Array<{ id: "all" | TarotSuit; label: string }> = [
  { id: "all", label: "全部 78" },
  { id: "major", label: "大阿爾克那 22" },
  { id: "wands", label: "權杖 · 火" },
  { id: "cups", label: "聖杯 · 水" },
  { id: "swords", label: "寶劍 · 風" },
  { id: "pentacles", label: "錢幣 · 土" },
];

const ELEMENT_FILTERS = ["全部", "火", "水", "風", "土"] as const;

type RankFilter = "all" | "ace" | "pip" | "court";
const RANK_FILTERS: Array<{ id: RankFilter; label: string }> = [
  { id: "all", label: "全部階層" },
  { id: "ace", label: "Ace 起點" },
  { id: "pip", label: "2–10 數字牌" },
  { id: "court", label: "宮廷牌（侍／騎／后／王）" },
];

const POLARITY_FILTERS: Array<{ id: "all" | TarotYesNoPolarity; label: string }> = [
  { id: "all", label: "全極性" },
  { id: "yes", label: "偏向「是」" },
  { id: "maybe", label: "視條件／保留" },
  { id: "no", label: "偏向「否」" },
];

const SYMBOL_MOTIFS: Array<{ id: string; label: string; keywords: string[] }> = [
  { id: "sun", label: "太陽與光", keywords: ["太陽", "陽光", "光芒", "向日葵", "晨曦"] },
  { id: "moon", label: "月亮與星", keywords: ["月", "星", "夜空", "新月", "滿月"] },
  { id: "water", label: "水域河流", keywords: ["水", "河", "海", "泉", "湖", "浪", "杯"] },
  { id: "mountain", label: "山巒道路", keywords: ["山", "懸崖", "道路", "峰", "石"] },
  { id: "crown", label: "王冠權柄", keywords: ["冠", "寶座", "王座", "權杖", "寶劍"] },
  { id: "pillar", label: "城牆與柱", keywords: ["柱", "城", "門", "塔", "教堂", "拱門"] },
  { id: "flora", label: "花草果實", keywords: ["花", "玫瑰", "百合", "樹", "果", "藤", "麥"] },
  { id: "steed", label: "白馬飛鳥", keywords: ["馬", "鳥", "鷹", "獅", "狗", "蝴蝶", "翼"] },
];

function getCardRankGroup(card: TarotCardDef): Exclude<RankFilter, "all"> | "major" {
  if (card.suit === "major") return "major";
  if (card.number === 1) return "ace";
  if (card.number >= 11) return "court";
  return "pip";
}
type ElementFilter = (typeof ELEMENT_FILTERS)[number];

function getRelatedCards(card: TarotCardDef): {
  title: string;
  cards: TarotCardDef[];
} {
  if (card.suit !== "major") {
    const sameNumber = TAROT_78_DECK.filter(
      (c) => c.suit !== "major" && c.number === card.number && c.id !== card.id
    );
    return {
      title: `同階四元素橫向對照（${card.roman}）`,
      cards: sameNumber.slice(0, 3),
    };
  }
  const majorOnly = TAROT_78_DECK.filter((c) => c.suit === "major");
  const idx = majorOnly.findIndex((c) => c.id === card.id);
  const neighbors: TarotCardDef[] = [];
  if (idx > 0) neighbors.push(majorOnly[idx - 1]);
  if (idx >= 0 && idx < majorOnly.length - 1) neighbors.push(majorOnly[idx + 1]);
  const resonant = majorOnly.find(
    (c) =>
      c.id !== card.id &&
      !neighbors.some((n) => n.id === c.id) &&
      c.element === card.element
  );
  if (resonant) neighbors.push(resonant);
  return {
    title: "愚人之旅前後脈絡與同元素共鳴",
    cards: neighbors.slice(0, 3),
  };
}

interface CardDetailContentProps {
  card: TarotCardDef;
  previewReversed: boolean;
  largeText: boolean;
  personalNote: string;
  onToggleLargeText: () => void;
  onToggleReversed: () => void;
  onOpenLightbox: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSavePersonalNote: (note: string) => void;
  onSelectRelatedCard: (cardId: string) => void;
  onCopySummary: () => void;
}

function CardDetailContent({
  card,
  previewReversed,
  largeText,
  personalNote,
  onToggleLargeText,
  onToggleReversed,
  onOpenLightbox,
  isFavorite,
  onToggleFavorite,
  onSavePersonalNote,
  onSelectRelatedCard,
  onCopySummary,
}: CardDetailContentProps) {
  const { journal } = useTarotApp();
  const [draftNote, setDraftNote] = useState(personalNote);
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {
    setDraftNote(personalNote);
    setNoteSaved(false);
  }, [card.id, personalNote]);

  const visual = useMemo(() => getTarotVisualSymbolism(card, previewReversed), [card, previewReversed]);
  const esoteric = useMemo(
    () => getTarotEsotericMeta(card.id, card.suit, card.number, card.element),
    [card.id, card.suit, card.number, card.element]
  );
  const yesNoMeta = useMemo(() => getTarotYesNoTiming(card.id), [card.id]);
  const courtPipMeta = useMemo(() => lookupTarotCourtPipRelation(card.id), [card.id]);
  const practiceGuide = useMemo(() => getTarotPracticeGuide(card.id), [card.id]);
  const decanMeta = useMemo(() => getDecanByCardId(card.id), [card.id]);
  const decanSignCard = useMemo(
    () => (decanMeta ? TAROT_78_DECK.find((c) => c.id === decanMeta.signMajorId) ?? null : null),
    [decanMeta]
  );
  const decanPlanetCard = useMemo(
    () => (decanMeta ? TAROT_78_DECK.find((c) => c.id === decanMeta.rulerMajorId) ?? null : null),
    [decanMeta]
  );
  const pastEncounters = useMemo(() => {
    const matches: Array<{
      entryId: string;
      createdAt: string;
      spreadName: string;
      question: string;
      positionLabel: string;
      reversed: boolean;
      note: string;
    }> = [];
    for (const entry of journal) {
      for (const drawn of entry.cards) {
        if (drawn.cardId === card.id) {
          matches.push({
            entryId: entry.id,
            createdAt: entry.createdAt,
            spreadName: entry.spreadName,
            question: entry.question,
            positionLabel: drawn.positionLabel,
            reversed: drawn.reversed,
            note: entry.note,
          });
        }
      }
    }
    return matches;
  }, [journal, card.id]);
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
  const related = useMemo(() => getRelatedCards(card), [card]);

  const bodyCls = largeText
    ? "text-[16px] leading-[1.95] text-[var(--text-secondary)]"
    : "text-[14.5px] leading-[1.88] text-[var(--text-secondary)]";

  const handleSaveNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePersonalNote(draftNote.trim());
    setNoteSaved(true);
  };

  return (
    <div className="space-y-6">
      {/* 1. Editorial Hero: Borderless Card + Refined Title & 4-Cell Metadata Grid */}
      <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-center sm:items-start">
        <div className="w-[216px] sm:w-[224px] shrink-0 space-y-2.5">
          <button
            type="button"
            onClick={onOpenLightbox}
            className="relative block w-full group rounded-[3px] overflow-hidden bg-[#0e0d0b] touch-manipulation"
          >
            <img width={900} height={1539}
              src={getTarotArtworkPath(card.id)}
              alt={`${card.name} (${card.nameEn})`}
              className={`w-full aspect-[100/171] object-cover transition-transform duration-500 ${
                previewReversed ? "rotate-180" : ""
              }`}
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#284664]/90 text-[11.5px] text-[#f7f2e8]">
              <ZoomIn className="w-3.5 h-3.5" />
              原畫放大
            </span>
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onToggleReversed}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-[3px] text-[12.5px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
            >
              <RotateCw className="w-3.5 h-3.5" />
              {previewReversed ? "切回正位" : "逆位預覽"}
            </button>
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-[3px] text-[12.5px] font-medium border transition-colors touch-manipulation ${
                isFavorite
                  ? "border-[#b04038]/55 bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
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

        {/* Monograph Header + Hairline Metadata Table */}
        <div className="flex-1 w-full space-y-4 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-center sm:text-left">
            <div>
              <p className="text-[length:var(--type-meta)] uppercase tracking-[0.22em] font-display-latin text-[var(--accent-starlight)]">
                {card.suitLabel} · {card.roman}
              </p>
              <h2 className="text-[24px] sm:text-[26px] font-serif-editorial font-bold text-[var(--text-main)] mt-0.5 leading-snug tracking-[0.02em]">
                {card.name}
                {previewReversed && (
                  <span className="ml-2 text-[13px] font-medium text-[var(--accent-cinnabar)] align-middle">
                    逆位視角
                  </span>
                )}
              </h2>
              <p className="text-[12.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase font-display-latin mt-0.5">
                {card.nameEn}
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onToggleLargeText}
                title="切換閱讀字級"
                className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-[4px] border text-[12px] font-medium transition-colors touch-manipulation ${
                  largeText
                    ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)]"
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                {largeText ? "大字" : "標準字"}
              </button>
              <button
                type="button"
                onClick={onCopySummary}
                title="複製牌義摘要"
                className="inline-flex items-center gap-1 px-2.5 h-8 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors touch-manipulation"
              >
                <Copy className="w-3.5 h-3.5" />
                複製
              </button>
            </div>
          </div>

          {/* 4-Cell Editorial Metadata Grid */}
          <div className="grid grid-cols-2 gap-px rounded-[3px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
            <div className="bg-[var(--bg-reading-well)] px-3 py-2.5">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tracking-wider">元素屬性</div>
              <div className="text-[13.5px] font-semibold text-[var(--text-main)] mt-0.5">
                {card.element}元素
              </div>
            </div>
            <div className="bg-[var(--bg-reading-well)] px-3 py-2.5">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tracking-wider">占星對應</div>
              <div className="text-[13.5px] font-semibold text-[var(--text-main)] mt-0.5 truncate">
                {card.astro}
              </div>
            </div>
            <div className="bg-[var(--bg-reading-well)] px-3 py-2.5">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tracking-wider">黃金黎明頭銜</div>
              <div className="text-[13px] font-medium text-[var(--text-main)] mt-0.5 truncate">
                {esoteric?.goldenDawnTitle || card.suitLabel}
              </div>
            </div>
            <div className="bg-[var(--bg-reading-well)] px-3 py-2.5">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tracking-wider">卡巴拉脈絡</div>
              <div className="text-[13px] font-medium text-[var(--text-main)] mt-0.5 truncate">
                {kabbalah ? `${kabbalah.world.zhName} · ${kabbalah.pillarLabel}` : card.roman}
              </div>
            </div>
          </div>

          {/* Classical Pull-Quote */}
          {card.classicalEssence && (
            <blockquote className="border-l-[3px] border-l-[#b04038] pl-4 py-1 font-serif-editorial text-[15px] leading-[1.9] text-[var(--text-main)]">
              {card.classicalEssence}
            </blockquote>
          )}

          {/* Structured Yes/No Polarity, Timing & Shadow Pitfall (78-Card Standard Schema) */}
          {yesNoMeta && (() => {
            const polarityTone = (p: TarotYesNoPolarity) =>
              p === "yes"
                ? "text-[var(--accent-jade)]"
                : p === "no"
                ? "text-[var(--accent-cinnabar)]"
                : "text-[var(--accent-gold)]";
            return (
              <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5 space-y-2.5">
                <div className="grid grid-cols-3 gap-2.5 text-[12px]">
                  <div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">正位傾向</div>
                    <div className={`font-semibold mt-0.5 ${polarityTone(yesNoMeta.yesNo)}`}>
                      {TAROT_YES_NO_LABEL[yesNoMeta.yesNo]}
                    </div>
                  </div>
                  <div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">逆位傾向</div>
                    <div className={`font-semibold mt-0.5 ${polarityTone(yesNoMeta.yesNoReversed)}`}>
                      {TAROT_YES_NO_LABEL[yesNoMeta.yesNoReversed]}
                    </div>
                  </div>
                  <div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">時機節奏</div>
                    <div className="font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
                      {yesNoMeta.timing}
                    </div>
                  </div>
                </div>
                <div className="pt-2 border-t border-[var(--border-subtle)] text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                  <span className="font-semibold text-[var(--accent-cinnabar)]">盲點提醒：</span>
                  {yesNoMeta.shadowPitfall}
                </div>
                <ClassicalProseBlock
                  canon={yesNoMeta.waiteMotif}
                  citation="《塔羅圖鑰》（1911）"
                  bridge={yesNoMeta.timingNuance}
                  action={previewReversed ? yesNoMeta.reversedCounsel : yesNoMeta.uprightCounsel}
                  collapsibleCanon
                />
                {courtPipMeta && (
                  <ClassicalProseBlock
                    canon={courtPipMeta.relationGuidance}
                    citation={courtPipMeta.citation}
                    bridge={courtPipMeta.relationGuidance}
                  />
                )}
              </div>
            );
          })()}
        </div>
      </div>

      {/* 2. Upright & Reversed Monograph Reading Sections */}
      <div className="space-y-3.5">
        <div
          className={`rounded-[3px] p-4 sm:p-5 border transition-colors space-y-3 ${
            !previewReversed
              ? "bg-[var(--bg-reading-well)] border-[var(--accent-starlight)]/55"
              : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:var(--type-meta)] uppercase tracking-[0.18em] font-display-latin text-[var(--accent-jade)] font-semibold">
              UPRIGHT · 正位核心
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {card.uprightKeywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[12.5px] font-medium text-[var(--text-main)]"
              >
                {kw}
              </span>
            ))}
          </div>
          <p className={bodyCls}>{card.uprightMeaning}</p>
        </div>

        <div
          className={`rounded-[3px] p-4 sm:p-5 border transition-colors space-y-3 ${
            previewReversed
              ? "bg-[var(--bg-reading-well)] border-[var(--accent-cinnabar)]/55"
              : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:var(--type-meta)] uppercase tracking-[0.18em] font-display-latin text-[var(--accent-cinnabar)] font-semibold">
              REVERSED · 逆位提醒
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {card.reversedKeywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[12.5px] font-medium text-[var(--text-main)]"
              >
                {kw}
              </span>
            ))}
          </div>
          <p className={bodyCls}>{card.reversedMeaning}</p>
        </div>
      </div>

      {/* 3. Applied Life Domains: Love & Career */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 sm:p-5 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            <Sparkles className="w-4 h-4 text-[var(--accent-cinnabar)]" />
            情感與關係指引
          </div>
          <p className={bodyCls}>{card.loveAdvice}</p>
        </div>
        <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 sm:p-5 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            <Compass className="w-4 h-4 text-[var(--accent-starlight)]" />
            事業與現實行動
          </div>
          <p className={bodyCls}>{card.careerWealthAdvice}</p>
        </div>
      </div>

      {/* 3.5 Daily Affirmation, Concrete Action & Shadow-Work Prompt */}
      {practiceGuide && (
        <div className="rounded-[3px] border border-[var(--gold-on-dark)]/35 bg-[var(--bg-reading-well)] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:var(--type-meta)] uppercase tracking-[0.18em] font-display-latin text-[var(--gold-on-dark)] font-semibold">
              PRACTICE &amp; SHADOW WORK · 實踐與陰影覺察
            </span>
          </div>
          <blockquote className="border-l-[3px] border-l-[var(--gold-on-dark)] pl-3.5 py-0.5 font-serif-editorial text-[15px] leading-[1.85] text-[var(--text-main)]">
            「{practiceGuide.affirmation}」
          </blockquote>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div
              className={`rounded-[3px] border p-3 space-y-1 ${
                !previewReversed
                  ? "border-[var(--accent-jade)]/50 bg-[var(--bg-card)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)]/60"
              }`}
            >
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-jade)]">
                正位落地行動
              </div>
              <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                {practiceGuide.uprightAction}
              </p>
            </div>
            <div
              className={`rounded-[3px] border p-3 space-y-1 ${
                previewReversed
                  ? "border-[var(--accent-cinnabar)]/50 bg-[var(--bg-card)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)]/60"
              }`}
            >
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-cinnabar)]">
                逆位修復微調
              </div>
              <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                {practiceGuide.reversedRepair}
              </p>
            </div>
          </div>
          <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-main)]">陰影覺察提問：</span>
              {practiceGuide.shadowQuestion}
            </div>
            <button
              type="button"
              onClick={() => {
                setDraftNote((prev) =>
                  prev.trim()
                    ? `${prev.trim()}\n\n【陰影提問】${practiceGuide.shadowQuestion}\n`
                    : `【陰影提問】${practiceGuide.shadowQuestion}\n`
                );
                setNoteSaved(false);
                toast.success("已帶入下方解牌心得筆記");
              }}
              className="shrink-0 px-2.5 h-8 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[length:var(--type-meta)] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
            >
              帶入筆記
            </button>
          </div>
        </div>
      )}

      {/* 3.8 Golden Dawn Book T Decan Lineage (36 Minor Pips 2–10) */}
      {decanMeta && (
        <div className="rounded-[3px] border border-[#284664]/35 bg-[var(--bg-reading-well)] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              黃金黎明 36 旬度脈絡 · {decanMeta.bookTTitle}
            </div>
            <span className="text-[length:var(--type-meta)] font-mono text-[var(--accent-starlight)]">
              {decanMeta.sign} {decanMeta.degreeRange} · {decanMeta.dateRange}
            </span>
          </div>
          <p className="text-[13px] leading-[1.75] text-[var(--text-secondary)]">
            Book T 頭銜：<span className="font-medium text-[var(--text-main)]">{decanMeta.bookTTitleEn}</span>
            ｜迦勒底主星：<span className="font-medium text-[var(--text-main)]">{decanMeta.ruler}</span>。{decanMeta.essence}
          </p>
          {(decanSignCard || decanPlanetCard) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {decanSignCard && (
                <button
                  type="button"
                  onClick={() => onSelectRelatedCard(decanSignCard.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[12px] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  <span className="text-[var(--text-muted)]">星座大牌</span>
                  <span className="font-semibold">{decanSignCard.name}</span>
                </button>
              )}
              {decanPlanetCard && (
                <button
                  type="button"
                  onClick={() => onSelectRelatedCard(decanPlanetCard.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[12px] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  <span className="text-[var(--text-muted)]">主星大牌</span>
                  <span className="font-semibold">{decanPlanetCard.name}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* 4. 1909 Rider-Waite Symbolism & Esoteric Context */}
      {(visual || esoteric || minorStage) && (
        <div className="editorial-callout rounded-[3px] p-4 sm:p-5 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-[14px] font-serif-editorial font-semibold text-[var(--text-main)]">
            <BookMarked className="w-4 h-4 text-[var(--accent-gold)]" />
            1909 偉特牌面象徵與深層脈絡
          </div>
          {visual && (
            <div className="space-y-1">
              <div className="text-[12px] font-semibold text-[var(--accent-starlight)]">
                榮格原型：{visual.jungianArchetype}
              </div>
              <p className={bodyCls}>
                {visual.palette}
                {visual.gazeAndPosture ? `｜${visual.gazeAndPosture}` : ""}
              </p>
            </div>
          )}
          {minorStage && (
            <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)]">
              <div className="text-[12px] font-semibold text-[var(--accent-gold)]">
                數字階段：{minorStage.stageTitle}
              </div>
              <p className={bodyCls}>{minorStage.lifecycleNote}</p>
            </div>
          )}
          {esoteric && (
            <p className="text-[13px] leading-[1.75] text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
              黃金黎明系統：{esoteric.goldenDawnTitle}（{esoteric.kabbalahOrDecan}）
            </p>
          )}
        </div>
      )}

      {/* 5. Personal Study Notes (Per-Card Persistence) */}
      <form
        onSubmit={handleSaveNoteSubmit}
        className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            <NotebookPen className="w-4 h-4 text-[var(--accent-gold)]" />
            我的解牌心得筆記
          </span>
          {noteSaved && (
            <span className="inline-flex items-center gap-1 text-[12px] text-[var(--accent-jade)] font-medium">
              <Check className="w-3.5 h-3.5" />
              已儲存
            </span>
          )}
        </div>
        <textarea
          rows={2}
          value={draftNote}
          onChange={(e) => {
            setDraftNote(e.target.value);
            setNoteSaved(false);
          }}
          placeholder={`記下你對《${card.name}》的專屬聯想、實際應驗案例或關鍵字...`}
          className="w-full rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2.5 text-[16px] sm:text-[13.5px] leading-[1.75] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)] resize-none"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 min-h-[40px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[12.5px] font-medium hover:bg-[#315477] transition-colors touch-manipulation"
          >
            儲存此牌筆記
          </button>
        </div>
      </form>

      {/* 5.5 Past Encounters Timeline (Cross-referenced from Journal) */}
      <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            <CalendarClock className="w-4 h-4 text-[var(--accent-starlight)]" />
            歷史遇見時間軸（日誌連動）
          </span>
          <span className="text-[12px] text-[var(--text-muted)]">
            {pastEncounters.length > 0
              ? `共抽中 ${pastEncounters.length} 次（正位 ${pastEncounters.filter((e) => !e.reversed).length} ／ 逆位 ${pastEncounters.filter((e) => e.reversed).length}）`
              : "尚無抽中紀錄"}
          </span>
        </div>
        {pastEncounters.length === 0 ? (
          <p className="text-[12.5px] leading-[1.7] text-[var(--text-muted)]">
            未來在占卜或實體牌錄入中抽到《{card.name}》時，這裡會自動彙整歷次遇見的時間、提問與牌位脈絡。
          </p>
        ) : (
          <div className="space-y-2">
            {pastEncounters.slice(0, 6).map((enc, idx) => (
              <div
                key={`${enc.entryId}-${idx}`}
                className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[length:var(--type-meta)]">
                  <span className="font-mono text-[var(--text-muted)]">
                    {new Date(enc.createdAt).toLocaleDateString("zh-TW")} · {enc.spreadName}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md font-medium ${
                      enc.reversed
                        ? "bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
                        : "bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                    }`}
                  >
                    {enc.positionLabel} · {enc.reversed ? "逆位" : "正位"}
                  </span>
                </div>
                <div className="text-[13px] font-medium text-[var(--text-main)] line-clamp-1">
                  {enc.question}
                </div>
                {enc.note && (
                  <p className="text-[12px] text-[var(--text-secondary)] line-clamp-2">
                    {enc.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. Related Cards Cross-Reference Strip */}
      {related.cards.length > 0 && (
        <div className="space-y-3 pt-1">
          <h3 className="text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            {related.title}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {related.cards.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectRelatedCard(rel.id)}
                className="group text-left transition-transform active:scale-[0.98] touch-manipulation"
              >
                <div className="overflow-hidden rounded-[4px] bg-[#0e0d0b]">
                  <img width={900} height={1539}
                    src={getTarotArtworkPath(rel.id)}
                    alt={rel.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[100/171] object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="mt-1.5 text-[12.5px] font-semibold text-[var(--text-main)] truncate">
                  {rel.name}
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                  {rel.roman} · {rel.element}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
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
  } = useTarotApp();

  const [query, setQuery] = useState("");
  const [suitFilter, setSuitFilter] = useState<"all" | TarotSuit>("all");
  const [elementFilter, setElementFilter] = useState<ElementFilter>("全部");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showSymbolBrowser, setShowSymbolBrowser] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [polarityFilter, setPolarityFilter] = useState<"all" | TarotYesNoPolarity>("all");
  const [rankFilter, setRankFilter] = useState<RankFilter>("all");
  const [symbolMotifId, setSymbolMotifId] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedId, setSelectedId] = useState("major-0");
  const [previewReversed, setPreviewReversed] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [personalNotes, setPersonalNotes] = useState<Record<string, string>>({});
  const sheetBodyRef = useRef<HTMLDivElement | null>(null);
  const desktopInspectorRef = useRef<HTMLDivElement | null>(null);
  const [portalMounted, setPortalMounted] = useState(false);

  useEffect(() => {
    setPortalMounted(true);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ATLAS_NOTES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setPersonalNotes(parsed as Record<string, string>);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSavePersonalNote = (cardId: string, note: string) => {
    setPersonalNotes((prev) => {
      const next = { ...prev };
      if (note) next[cardId] = note;
      else delete next[cardId];
      try {
        localStorage.setItem(ATLAS_NOTES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    toast.success(note ? "已儲存你的牌義筆記" : "已清除此牌筆記");
  };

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
        else closeMobileSheet();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileSheetOpen, lightboxOpen]);

  // Reset sheet & desktop inspector scroll position when stepping between cards
  useEffect(() => {
    if (mobileSheetOpen && sheetBodyRef.current) {
      sheetBodyRef.current.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
    if (desktopInspectorRef.current) {
      desktopInspectorRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedId, mobileSheetOpen]);

  // Let browser / iOS / Android back gesture close the card detail sheet instead of leaving the app
  useEffect(() => {
    if (typeof window === "undefined" || !mobileSheetOpen) return;
    const stateTag = { genshuAtlasDetail: true };
    window.history.pushState(stateTag, "");
    const onPopState = () => {
      setMobileSheetOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, [mobileSheetOpen]);

  const closeMobileSheet = () => {
    if (
      typeof window !== "undefined" &&
      (window.history.state as { genshuAtlasDetail?: boolean } | null)?.genshuAtlasDetail
    ) {
      window.history.back();
    } else {
      setMobileSheetOpen(false);
    }
  };

  const activeAdvancedFilterCount =
    (elementFilter !== "全部" ? 1 : 0) +
    (polarityFilter !== "all" ? 1 : 0) +
    (rankFilter !== "all" ? 1 : 0) +
    (symbolMotifId !== "all" ? 1 : 0);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    const motif = SYMBOL_MOTIFS.find((m) => m.id === symbolMotifId);
    return TAROT_78_DECK.filter((c) => {
      if (favoritesOnly && !favoriteCardIds.includes(c.id)) return false;
      if (suitFilter !== "all" && c.suit !== suitFilter) return false;
      if (elementFilter !== "全部" && c.element !== elementFilter) return false;
      if (polarityFilter !== "all") {
        const yn = getTarotYesNoTiming(c.id);
        if (!yn || yn.yesNo !== polarityFilter) return false;
      }
      if (rankFilter !== "all") {
        if (getCardRankGroup(c) !== rankFilter) return false;
      }
      if (motif) {
        const sym = getTarotVisualSymbolism(c, false);
        const corpus = [
          c.name,
          c.astro,
          sym.palette,
          sym.keyMotifs,
          ...(sym.motifTags || []),
        ].join(" ");
        if (!motif.keywords.some((kw) => corpus.includes(kw))) return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.roman.toLowerCase().includes(q) ||
        c.astro.toLowerCase().includes(q) ||
        c.element.includes(q) ||
        c.uprightKeywords.some((k) => k.toLowerCase().includes(q)) ||
        c.reversedKeywords.some((k) => k.toLowerCase().includes(q)) ||
        (personalNotes[c.id] || "").toLowerCase().includes(q)
      );
    });
  }, [query, suitFilter, elementFilter, favoritesOnly, favoriteCardIds, personalNotes, polarityFilter, rankFilter, symbolMotifId]);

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
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
  };

  const handleRandomCard = () => {
    const pool = filteredCards.length > 0 ? filteredCards : TAROT_78_DECK;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      if (settings.enableSound) platform.playTone("flip");
      handleSelectCard(pick.id);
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

  const handleCopySummary = async () => {
    const note = personalNotes[activeCard.id];
    const text = [
      `《${activeCard.name}》${activeCard.nameEn}（${activeCard.suitLabel} · ${activeCard.roman}）`,
      `元素：${activeCard.element}｜占星：${activeCard.astro}`,
      `正位：${activeCard.uprightKeywords.join("、")} — ${activeCard.uprightMeaning}`,
      `逆位：${activeCard.reversedKeywords.join("、")} — ${activeCard.reversedMeaning}`,
      note ? `我的筆記：${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const ok = await platform.shareText({
      title: `GENSHU | TAROT · ${activeCard.name}`,
      text,
    });
    if (ok) toast.success(`已複製《${activeCard.name}》牌義摘要`);
  };

  const resetAllFilters = () => {
    setQuery("");
    setSuitFilter("all");
    setElementFilter("全部");
    setFavoritesOnly(false);
    setPolarityFilter("all");
    setRankFilter("all");
    setSymbolMotifId("all");
  };

  const hasActiveFilter =
    query.trim().length > 0 ||
    suitFilter !== "all" ||
    elementFilter !== "全部" ||
    favoritesOnly ||
    polarityFilter !== "all" ||
    rankFilter !== "all" ||
    symbolMotifId !== "all";

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) return;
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
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleStepCard(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleStepCard(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="space-y-4">
      {/* Clean 2-Row Sticky Search & Suit Toolbar */}
      <div
        className={`surface-card rounded-[3px] p-3 sm:p-3.5 space-y-2.5 ${
          mode === "standalone"
            ? "sticky top-0 md:top-[64px] z-20"
            : ""
        }`}
      >
        {/* Row 1: Search + Compact Filter Drawer Toggle + Favorites + Random + View Switch */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋牌名、星座、關鍵字或筆記..."
              aria-label="搜尋 78 張塔羅牌典"
              className="w-full h-10 pl-9 pr-8 text-[15px] sm:text-[13.5px] rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清除搜尋字詞"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSymbolBrowser((v) => !v)}
            aria-expanded={showSymbolBrowser}
            className={`inline-flex items-center justify-center gap-1.5 h-10 px-2.5 sm:px-3 rounded-[3px] border text-[12.5px] font-medium transition-colors touch-manipulation shrink-0 ${
              showSymbolBrowser || activeAdvancedFilterCount > 0
                ? "border-[var(--gold-on-dark)]/60 bg-[#284664] text-[#f7f2e8]"
                : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">篩選</span>
            {activeAdvancedFilterCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[var(--gold-on-dark)]/25 text-[length:var(--type-meta)] font-semibold tabular-nums">
                {activeAdvancedFilterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setFavoritesOnly((v) => !v)}
            title="僅顯示收藏牌面"
            aria-pressed={favoritesOnly}
            className={`inline-flex items-center justify-center gap-1 h-10 px-2.5 rounded-[3px] border text-[12.5px] font-medium transition-colors touch-manipulation shrink-0 ${
              favoritesOnly
                ? "border-[#b04038]/55 bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${favoritesOnly ? "fill-current" : ""}`} />
            <span className="hidden sm:inline">收藏</span>
            {favoriteCardIds.length > 0 && (
              <span className="text-[length:var(--type-meta)] tabular-nums opacity-80">{favoriteCardIds.length}</span>
            )}
          </button>

          <button
            type="button"
            onClick={handleRandomCard}
            title="隨機抽一張牌學習"
            aria-label="隨機學習一張牌"
            className="inline-flex items-center justify-center gap-1.5 h-10 w-10 sm:w-auto sm:px-3 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12.5px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation shrink-0"
          >
            <Dices className="w-4 h-4 text-[var(--accent-gold)]" />
            <span className="hidden md:inline">隨機</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode((m) => (m === "grid" ? "list" : "grid"))}
            aria-label={viewMode === "grid" ? "切換為清單檢視" : "切換為格狀檢視"}
            title={viewMode === "grid" ? "切換為清單檢視" : "切換為格狀檢視"}
            className="w-10 h-10 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors touch-manipulation shrink-0"
          >
            {viewMode === "grid" ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
          </button>
        </div>

        {/* Row 2: Clean Suit Strip + Live Result Counter (Zero hidden horizontal scroll) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
            {SUIT_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSuitFilter(t.id)}
                className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-[4px] text-[12.5px] font-medium whitespace-nowrap transition-colors border touch-manipulation shrink-0 ${
                  suitFilter === t.id
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-transparent hover:border-[var(--border-subtle)] hover:text-[var(--text-main)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 shrink-0 pl-1">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-[11.5px] font-medium text-[var(--accent-cinnabar)] hover:underline whitespace-nowrap"
              >
                重設
              </button>
            )}
            <span className="text-[11.5px] text-[var(--text-muted)] tabular-nums whitespace-nowrap">
              {filteredCards.length} / 78
            </span>
          </div>
        </div>

        {/* Collapsible Advanced Filters & Dual-Card Compare Drawer (Hidden by default for clean canvas) */}
        {showSymbolBrowser && (
          <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] mr-1">
                四元素：
              </span>
              {ELEMENT_FILTERS.map((el) => (
                <button
                  key={el}
                  type="button"
                  onClick={() => setElementFilter(el)}
                  className={`px-2.5 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                    elementFilter === el
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                      : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {el === "全部" ? "全元素" : `${el}象`}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowCompare((v) => !v)}
                className={`ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                  showCompare
                    ? "border-[var(--gold-on-dark)]/65 bg-[#284664] text-[#f7f2e8]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                <ArrowLeftRight className="w-3 h-3" />
                {showCompare ? "收合雙牌對照" : "開啟雙牌對照"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] mr-1">
                正位極性：
              </span>
              {POLARITY_FILTERS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPolarityFilter(p.id)}
                  className={`px-2.5 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                    polarityFilter === p.id
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                      : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] mr-1">
                數字階層：
              </span>
              {RANK_FILTERS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRankFilter(r.id)}
                  className={`px-2.5 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                    rankFilter === r.id
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                      : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] mr-1">
                共通象徵：
              </span>
              <button
                type="button"
                onClick={() => setSymbolMotifId("all")}
                className={`px-2.5 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                  symbolMotifId === "all"
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                全部意象
              </button>
              {SYMBOL_MOTIFS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSymbolMotifId(m.id)}
                  className={`px-2.5 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                    symbolMotifId === m.id
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                      : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content: Natural-Scroll Card Collection (Mobile) + Sticky Split Inspector (Desktop lg+) */}
      {showCompare && (
        <CardComparisonPanel
          initialLeftId={activeCard.id}
          onSelectCardInAtlas={handleSelectCard}
          onClose={() => setShowCompare(false)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5">
          {filteredCards.length === 0 ? (
            <div className="surface-card rounded-[3px] p-8 text-center space-y-3">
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
                  className="px-4 py-2 rounded-[3px] text-[13px] font-medium bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45"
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
                const hasNote = Boolean(personalNotes[c.id]);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCard(c.id)}
                    className="group relative text-left transition-transform active:scale-[0.98] touch-manipulation focus:outline-none"
                  >
                    <div
                      className={`relative overflow-hidden rounded-[3px] bg-[#0e0d0b] transition-all ${
                        isSelected
                          ? "ring-2 ring-[var(--accent-starlight)] ring-offset-2 ring-offset-[var(--bg-page)]"
                          : ""
                      }`}
                    >
                      <img width={900} height={1539}
                        src={getTarotArtworkPath(c.id)}
                        alt={`${c.name} ${c.nameEn}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[100/171] object-cover"
                      />
                      {(isFav || hasNote) && (
                        <div className="absolute top-2 right-2 flex items-center gap-1">
                          {hasNote && (
                            <span
                              className="w-6 h-6 rounded-full bg-[#284664]/85 text-[var(--gold-on-dark)] flex items-center justify-center"
                              aria-label="已有個人筆記"
                            >
                              <NotebookPen className="w-3 h-3" />
                            </span>
                          )}
                          {isFav && (
                            <span
                              className="w-6 h-6 rounded-full bg-[#284664]/85 text-[#e8949a] flex items-center justify-center"
                              aria-label="已收藏"
                            >
                              <Bookmark className="w-3.5 h-3.5 fill-current" />
                            </span>
                          )}
                        </div>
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
                const hasNote = Boolean(personalNotes[c.id]);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCard(c.id)}
                    className={`w-full text-left rounded-[3px] p-2.5 border flex items-center gap-3.5 transition-colors touch-manipulation bg-[var(--bg-card)] ${
                      isSelected
                        ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)]"
                        : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <img width={900} height={1539}
                      src={getTarotArtworkPath(c.id)}
                      alt={c.name}
                      loading="lazy"
                      decoding="async"
                      className="w-14 aspect-[100/171] rounded-[4px] object-cover bg-[#0e0d0b] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                          {c.roman} · {c.name}
                        </span>
                        {hasNote && (
                          <NotebookPen className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                        )}
                        {isFav && (
                          <Bookmark className="w-3.5 h-3.5 text-[#b04038] fill-current shrink-0" />
                        )}
                      </div>
                      <div className="text-[12px] text-[var(--text-muted)] truncate mt-0.5">
                        {c.element}元素 · {c.astro}
                      </div>
                      <div className="text-[12.5px] text-[var(--text-secondary)] truncate mt-1">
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
        <div
          ref={desktopInspectorRef}
          className="hidden lg:block lg:col-span-7 surface-card rounded-[3px] p-6 lg:sticky lg:top-[84px] lg:max-h-[calc(100dvh-6.5rem)] lg:overflow-y-auto overscroll-contain tarot-atlas-scroll"
        >
          <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-[var(--border-subtle)]">
            <span className="text-[12.5px] text-[var(--text-muted)] tabular-nums">
              {activeIndexInFiltered >= 0
                ? `第 ${activeIndexInFiltered + 1} / ${filteredCards.length} 張`
                : activeCard.roman}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStepCard(-1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一張
              </button>
              <button
                type="button"
                onClick={() => handleStepCard(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
              >
                下一張
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <CardDetailContent
            card={activeCard}
            previewReversed={previewReversed}
            largeText={largeText}
            personalNote={personalNotes[activeCard.id] || ""}
            onToggleLargeText={() => setLargeText((v) => !v)}
            onToggleReversed={handleToggleReversed}
            onOpenLightbox={() => setLightboxOpen(true)}
            isFavorite={favoriteCardIds.includes(activeCard.id)}
            onToggleFavorite={() => toggleFavoriteCard(activeCard.id)}
            onSavePersonalNote={(note) => handleSavePersonalNote(activeCard.id, note)}
            onSelectRelatedCard={(cid) => handleSelectCard(cid)}
            onCopySummary={handleCopySummary}
          />
        </div>
      </div>

      {/* Mobile & Tablet (< lg) Portaled Full-Screen Card Detail Sheet */}
      {portalMounted &&
        mobileSheetOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCard.name} 牌義詳解`}
            className="lg:hidden fixed inset-0 z-[90] flex flex-col bg-[var(--bg-card)] text-[var(--text-main)]"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            {/* Unmistakable High-Contrast Sticky Return Bar */}
            <div className="h-14 px-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0 bg-[var(--bg-card)]/96 backdrop-blur-md">
              <button
                type="button"
                onClick={closeMobileSheet}
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[13.5px] font-semibold text-[var(--text-main)] active:scale-[0.98] transition-all touch-manipulation shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                返回牌典
              </button>

              <div className="min-w-0 text-center">
                <div className="text-[13.5px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                  {activeCard.name}
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tabular-nums leading-tight">
                  {activeIndexInFiltered >= 0
                    ? `${activeIndexInFiltered + 1} / ${filteredCards.length}`
                    : activeCard.roman}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFavoriteCard(activeCard.id)}
                  aria-label={favoriteCardIds.includes(activeCard.id) ? "取消收藏" : "收藏此牌"}
                  className={`w-9 h-9 rounded-[3px] inline-flex items-center justify-center touch-manipulation ${
                    favoriteCardIds.includes(activeCard.id)
                      ? "text-[#b04038] bg-[var(--accent-cinnabar-bg)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-card-elevated)]"
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${
                      favoriteCardIds.includes(activeCard.id) ? "fill-current" : ""
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={closeMobileSheet}
                  aria-label="關閉詳情並返回牌典"
                  className="w-9 h-9 rounded-[3px] inline-flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-card-elevated)] touch-manipulation"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dedicated Smooth-Scrolling Reading Body */}
            <div
              ref={sheetBodyRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-5"
            >
              <CardDetailContent
                card={activeCard}
                previewReversed={previewReversed}
                largeText={largeText}
                personalNote={personalNotes[activeCard.id] || ""}
                onToggleLargeText={() => setLargeText((v) => !v)}
                onToggleReversed={handleToggleReversed}
                onOpenLightbox={() => setLightboxOpen(true)}
                isFavorite={favoriteCardIds.includes(activeCard.id)}
                onToggleFavorite={() => toggleFavoriteCard(activeCard.id)}
                onSavePersonalNote={(note) => handleSavePersonalNote(activeCard.id, note)}
                onSelectRelatedCard={(cid) => handleSelectCard(cid)}
                onCopySummary={handleCopySummary}
              />
            </div>

            {/* Fixed Bottom Prev / Next Stepper */}
            <div className="px-3.5 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleStepCard(-1)}
                className="flex-1 h-11 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] inline-flex items-center justify-center gap-1 text-[13.5px] font-medium text-[var(--text-main)] touch-manipulation"
              >
                <ChevronLeft className="w-4 h-4" />
                上一張
              </button>
              <button
                type="button"
                onClick={handleRandomCard}
                aria-label="隨機學習一張牌"
                className="w-11 h-11 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] inline-flex items-center justify-center text-[var(--accent-gold)] shrink-0 touch-manipulation"
              >
                <Dices className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStepCard(1)}
                className="flex-1 h-11 rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 inline-flex items-center justify-center gap-1 text-[13.5px] font-medium touch-manipulation"
              >
                下一張
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* Fullscreen High-Res Borderless Artwork Lightbox (Portaled above Sheet) */}
      {portalMounted &&
        lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] bg-black/88 flex flex-col items-center justify-center p-4"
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
            <img width={900} height={1539}
              src={getTarotArtworkPath(activeCard.id)}
              alt={activeCard.name}
              onClick={(e) => e.stopPropagation()}
              className={`max-h-[78dvh] w-auto rounded-[3px] bg-[#0e0d0b] ${
                previewReversed ? "rotate-180" : ""
              }`}
            />
            <p className="mt-3 text-[15px] font-serif-editorial font-medium text-[#f7f2e8]">
              {activeCard.roman} · {activeCard.name}（{activeCard.nameEn}）
            </p>
          </div>,
          document.body
        )}
    </div>
  );
}
