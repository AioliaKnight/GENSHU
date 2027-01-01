"use client";

import React, { useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK } from "../core";
import {
  COURT_ELEMENT_MATRIX,
  DIGNITY_ELEMENTS,
  DIGNITY_PRESET_SCENARIOS,
  ELEMENT_TEN_PAIRS_MATRIX,
  ELEMENTAL_BALANCE_GUIDE,
  evaluateElementalDignity,
  READING_PRIORITY_HIERARCHY,
  REVERSED_NINE_VISUAL_GUIDE,
  type DignityElement,
  type ElementPairCategory,
  type ReversedDiagramKind,
  type ReversedMethodCategory,
  type ReversedNineMethodItem,
} from "../core/academyCurriculumDB";
import { useTarotApp } from "../app/TarotProvider";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Eye,
  HelpCircle,
  RotateCw,
  Scale,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

const PAIR_CATEGORY_FILTERS: Array<{
  id: "all" | ElementPairCategory;
  label: string;
}> = [
  { id: "all", label: "全部 10 組" },
  { id: "friendly", label: "友善相助（2）" },
  { id: "hostile", label: "對立張力（2）" },
  { id: "neutral", label: "中性轉化（2）" },
  { id: "same", label: "同源強化（4）" },
];

const COURT_SUIT_FILTERS: Array<{
  id: "all" | DignityElement;
  label: string;
}> = [
  { id: "all", label: "全部 16 張" },
  { id: "火", label: "權杖 · 火" },
  { id: "水", label: "聖杯 · 水" },
  { id: "風", label: "寶劍 · 風" },
  { id: "土", label: "錢幣 · 土" },
];

const CATEGORY_FILTERS: Array<{
  id: "all" | ReversedMethodCategory;
  label: string;
}> = [
  { id: "all", label: "全部九式" },
  { id: "inner", label: "心理與內在" },
  { id: "intensity", label: "程度與時間" },
  { id: "visual", label: "圖像與脈絡" },
];

/** Pure-flat CIS v7.5 geometric energy diagram for each of the 9 Reversed Methods */
function ReversedEnergyDiagram({
  kind,
  isReversed,
}: {
  kind: ReversedDiagramKind;
  isReversed: boolean;
}) {
  const strokePrimary = isReversed ? "#b04038" : "#284664";
  const strokeAccent = "var(--gold-on-dark)";
  const strokeSubtle = "currentColor";

  return (
    <svg
      viewBox="0 0 40 40"
      className="w-9 h-9 shrink-0 text-[var(--border-strong)]"
      aria-hidden="true"
      fill="none"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="8"
        stroke={strokeSubtle}
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      {kind === "repress" && (
        <>
          <circle cx="20" cy="22" r="9" stroke={strokePrimary} strokeWidth="1.6" strokeDasharray="3 2" />
          <path d="M20 8v10m0 0-3.5-3.5M20 18l3.5-3.5" stroke={strokeAccent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 31h16" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {kind === "latent" && (
        <>
          <circle cx="20" cy="20" r="10" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M20 10a10 10 0 0 1 0 20V10z" fill={strokeAccent} fillOpacity="0.32" />
          <circle cx="20" cy="20" r="3" fill={strokePrimary} />
        </>
      )}
      {kind === "scale" && (
        <>
          <path d="M11 29V18M20 29V11M29 29V22" stroke={strokePrimary} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="11" r="2.2" fill={strokeAccent} />
          <path d="M8 29h24" stroke={strokeSubtle} strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {kind === "balance" && (
        <>
          <path d="M9 22l22-6" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M20 19v11M15 30h10" stroke={strokeSubtle} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="11" cy="25" r="3" stroke={strokeAccent} strokeWidth="1.5" />
          <circle cx="29" cy="13" r="3" fill={strokePrimary} fillOpacity="0.28" stroke={strokePrimary} strokeWidth="1.5" />
        </>
      )}
      {kind === "timing" && (
        <>
          <path d="M13 10h14M13 30h14M14 10c0 6 6 7 6 10s-6 4-6 10M26 10c0 6-6 7-6 10s6 4 6 10" stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="20" cy="25" r="2" fill={strokeAccent} />
        </>
      )}
      {kind === "misuse" && (
        <>
          <path d="M10 28l9-9 4 4 7-11" stroke={strokePrimary} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25 12h5v5" stroke={strokeAccent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === "mirror" && (
        <>
          <path d="M14 11v18m0-18-3.5 3.5M14 11l3.5 3.5" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 29V11m0 18-3.5-3.5M26 29l3.5-3.5" stroke={strokeAccent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === "invert" && (
        <>
          <rect x="14" y="9" width="12" height="22" rx="2" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M8 20a12 12 0 0 1 4-9M32 20a12 12 0 0 1-4 9" stroke={strokeAccent} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="20" cy={isReversed ? 25 : 15} r="2.3" fill={strokeAccent} />
        </>
      )}
      {kind === "preceding" && (
        <>
          <rect x="8" y="13" width="9" height="14" rx="1.8" stroke={strokeAccent} strokeWidth="1.5" />
          <rect x="23" y="13" width="9" height="14" rx="1.8" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M21 20h-4m0 0 2-2m-2 2 2 2" stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

function ReversedMethodVisualCard({
  item,
  globalReversed,
  onOpenCard,
}: {
  item: ReversedNineMethodItem;
  globalReversed: boolean;
  onOpenCard: (cardId: string) => void;
}) {
  const [localOverride, setLocalOverride] = useState<boolean | null>(null);
  const [showcaseIdx, setShowcaseIdx] = useState(0);
  const [showTips, setShowTips] = useState(false);

  const isReversed = localOverride ?? globalReversed;
  const activeShowcase = item.showcaseCards?.[showcaseIdx];
  const displayCardId = activeShowcase?.cardId ?? item.primaryCardId;
  const displayCardLabel = activeShowcase?.label ?? item.primaryCardLabel;
  const displayVisualCue = activeShowcase
    ? isReversed
      ? activeShowcase.reversedVisualCue
      : activeShowcase.uprightCue
    : item.visualCue;

  const isPrecedingMethod = Boolean(item.precedingCardId);

  return (
    <article className="border-t border-[var(--border-subtle)] pt-4 flex flex-col justify-between gap-3.5 [content-visibility:auto] [contain-intrinsic-size:auto_560px]">
      {/* Header Row */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5 min-w-0">
            <ReversedEnergyDiagram kind={item.diagram} isReversed={isReversed} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[length:var(--type-meta)] font-mono font-semibold text-[var(--gold-on-dark)] bg-[#284664] px-1.5 py-0.5 rounded shrink-0">
                  {item.num}
                </span>
                <span className="tag-slip text-[length:var(--type-meta)] shrink-0">{item.tag}</span>
              </div>
              <h4 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug mt-1">
                {item.title}
              </h4>
              <p className="text-[length:var(--type-meta)] font-display-latin tracking-wider text-[var(--text-muted)]">
                {item.enTitle}
              </p>
            </div>
          </div>
        </div>

        <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
          {item.desc}
        </p>
      </div>

      {/* Visual Card Stage: Real 1909 RWS Full-Bleed Artwork with Interactive 180° Flip */}
      <div className="space-y-2.5">
        {isPrecedingMethod && item.precedingCardId ? (
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            {/* Preceding Card (Upright Lesson) */}
            <button
              type="button"
              onClick={() => onOpenCard(item.precedingCardId!)}
              className="group flex flex-col items-center gap-1.5 text-center touch-manipulation"
              title={`檢視前位牌：${item.precedingCardLabel}`}
            >
              <div className="w-[74px] sm:w-[82px] aspect-[100/171] rounded-[4px] overflow-hidden bg-[#0e0d0b]">
                <img width={900} height={1539}
                  src={getTarotArtworkPath(item.precedingCardId)}
                  alt={item.precedingCardLabel || "前位牌"}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="text-[length:var(--type-meta)] font-medium text-[var(--accent-gold)] leading-tight">
                {item.precedingCardLabel}
              </span>
            </button>

            <div className="flex flex-col items-center gap-1 text-[var(--accent-starlight)]">
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">前課</span>
              <ArrowRight className="w-4 h-4" />
              <span className="text-[length:var(--type-meta)] font-mono text-[#b04038]">回修</span>
            </div>

            {/* Current Reversed Card */}
            <div className="flex flex-col items-center gap-1.5 text-center">
              <button
                type="button"
                onClick={() => setLocalOverride(!isReversed)}
                className="w-[74px] sm:w-[82px] aspect-[100/171] rounded-[4px] overflow-hidden bg-[#0e0d0b] cursor-pointer touch-manipulation"
                title="點擊翻轉正逆位對照"
              >
                <img width={900} height={1539}
                  src={getTarotArtworkPath(displayCardId)}
                  alt={displayCardLabel}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    isReversed ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] leading-tight">
                {isReversed ? "XIX 太陽（逆位）" : "XIX 太陽（轉正）"}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3">
            {/* Click-to-Flip Borderless Card */}
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setLocalOverride(!isReversed)}
                aria-label={`翻轉 ${displayCardLabel} 觀察${isReversed ? "正位" : "逆位"}`}
                className="w-[82px] sm:w-[88px] aspect-[100/171] rounded-[4px] overflow-hidden bg-[#0e0d0b] cursor-pointer touch-manipulation"
              >
                <img width={900} height={1539}
                  src={getTarotArtworkPath(displayCardId)}
                  alt={displayCardLabel}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    isReversed ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
              <span
                className={`text-[length:var(--type-meta)] font-semibold px-2 py-0.5 rounded-full ${
                  isReversed
                    ? "bg-[#b04038]/12 text-[#b04038] border border-[#b04038]/30"
                    : "bg-[#3c6e67]/12 text-[#3c6e67] border border-[#3c6e67]/30"
                }`}
              >
                {isReversed ? "逆位 180°" : "正位原貌"}
              </span>
            </div>

            {/* Visual Cue & Quick Controls */}
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[13px] font-semibold text-[var(--text-main)]">
                  {displayCardLabel}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setLocalOverride(!isReversed)}
                    className="inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[12px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                  >
                    <RotateCw className="w-3 h-3 text-[var(--accent-starlight)]" />
                    翻轉
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCard(displayCardId)}
                    className="inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] transition-colors touch-manipulation"
                  >
                    <BookOpen className="w-3 h-3" />
                    牌典
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-1.5 text-[12px] leading-[1.65] text-[var(--text-secondary)]">
                <Eye className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                <span>{displayVisualCue}</span>
              </div>
            </div>
          </div>
        )}

        {/* Method 08 Multi-Card Visual Switcher */}
        {item.showcaseCards && item.showcaseCards.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] mr-0.5">切換範例：</span>
            {item.showcaseCards.map((sc, idx) => (
              <button
                key={sc.cardId}
                type="button"
                onClick={() => setShowcaseIdx(idx)}
                className={`px-2 py-1 rounded-[4px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                  showcaseIdx === idx
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        )}

        {/* Method 09 Visual Cue Footer */}
        {isPrecedingMethod && (
          <div className="flex items-start gap-1.5 pt-2 border-t border-[var(--border-subtle)] text-[12px] leading-[1.65] text-[var(--text-secondary)]">
            <Eye className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
            <span>{displayVisualCue}</span>
          </div>
        )}
      </div>

      {/* Upright vs Reversed Contrast Strip */}
      <div className="grid grid-cols-2 gap-2 text-[12px] leading-[1.55]">
        <div
          className={`rounded-[3px] p-2.5 border transition-colors ${
            !isReversed
              ? "border-[#3c6e67]/45 bg-[#3c6e67]/8"
              : "border-[var(--border-subtle)] bg-[var(--bg-card)]/60"
          }`}
        >
          <div className="text-[length:var(--type-meta)] font-semibold text-[#3c6e67] mb-0.5">正位基準</div>
          <p className="text-[var(--text-secondary)]">{item.uprightBaseline}</p>
        </div>
        <div
          className={`rounded-[3px] p-2.5 border transition-colors ${
            isReversed
              ? "border-[#b04038]/45 bg-[#b04038]/8"
              : "border-[var(--border-subtle)] bg-[var(--bg-card)]/60"
          }`}
        >
          <div className="text-[length:var(--type-meta)] font-semibold text-[#b04038] mb-0.5">逆位轉化</div>
          <p className="text-[var(--text-secondary)]">{item.reversedShift}</p>
        </div>
      </div>

      {/* Diagnostic Question & Common Pitfall (Expandable to keep grid crisp) */}
      <div className="pt-1.5 border-t border-[var(--border-subtle)] space-y-2">
        <button
          type="button"
          onClick={() => setShowTips((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-[12px] font-medium text-[var(--accent-starlight)] hover:opacity-85 transition-opacity touch-manipulation"
        >
          <span className="inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            {showTips ? "收合判讀自問與常見誤區" : "展開判讀自問與常見誤區"}
          </span>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            {showTips ? "收合" : "實戰心法"}
          </span>
        </button>

        {showTips && (
          <div className="space-y-2 pt-1 text-[12px] leading-[1.65]">
            <div className="rounded-[4px] bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5">
              <div className="font-semibold text-[var(--text-main)] mb-0.5">
                實戰判讀自問
              </div>
              <p className="text-[var(--text-secondary)]">{item.diagnosticQuestion}</p>
            </div>
            <div className="rounded-[4px] bg-[#b04038]/6 border border-[#b04038]/25 p-2.5 flex items-start gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-[#b04038] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#b04038]">常見誤區：</span>
                <span className="text-[var(--text-secondary)]">{item.pitfall}</span>
              </div>
            </div>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              更多舉例：{item.example}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

export function ReversedNineVisualSection() {
  const { openAtlasCard } = useTarotApp();
  const [category, setCategory] = useState<"all" | ReversedMethodCategory>("all");
  const [globalReversed, setGlobalReversed] = useState(true);

  // Interactive Golden Dawn Elemental Dignity Triplet Calculator
  const [leftEl, setLeftEl] = useState<DignityElement>("火");
  const [centerEl, setCenterEl] = useState<DignityElement>("水");
  const [rightEl, setRightEl] = useState<DignityElement>("土");
  const [pairFilter, setPairFilter] = useState<"all" | ElementPairCategory>("all");
  const [courtFilter, setCourtFilter] = useState<"all" | DignityElement>("all");

  const filteredMethods = useMemo(() => {
    if (category === "all") return REVERSED_NINE_VISUAL_GUIDE;
    return REVERSED_NINE_VISUAL_GUIDE.filter((m) => m.category === category);
  }, [category]);

  const filteredPairs = useMemo(() => {
    if (pairFilter === "all") return ELEMENT_TEN_PAIRS_MATRIX;
    return ELEMENT_TEN_PAIRS_MATRIX.filter((p) => p.category === pairFilter);
  }, [pairFilter]);

  const filteredCourts = useMemo(() => {
    if (courtFilter === "all") return COURT_ELEMENT_MATRIX;
    return COURT_ELEMENT_MATRIX.filter((c) => c.suitElement === courtFilter);
  }, [courtFilter]);

  const dignityReport = useMemo(
    () => evaluateElementalDignity(leftEl, centerEl, rightEl),
    [leftEl, centerEl, rightEl]
  );

  const getCardName = (id: string) =>
    TAROT_78_DECK.find((c) => c.id === id)?.name ?? id;

  return (
    <div className="space-y-4">
      {/* Part 1: Visual 9 Reversed Methods */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-[16.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                逆位解讀九式・實圖視覺對照
              </h3>
              <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
                翻轉 1909 偉特牌面，直觀對照正逆能量與畫面變化
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGlobalReversed((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[12.5px] font-medium hover:bg-[#315477] transition-colors touch-manipulation shrink-0"
            >
              <RotateCw className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
              {globalReversed ? "全部翻回正位對照" : "全部轉為逆位觀察"}
            </button>
          </div>

          <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)] border-l-2 border-[#b04038] pl-3">
            逆位讀作正位能量的內化、延遲、過度或未完成前課。先看正位原貌，再翻轉對照以下九式，就能讀出層次分明的建議。
          </p>

          {/* Filter Pills (Wrapped, Zero Horizontal Clipping) */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {CATEGORY_FILTERS.map((f) => {
              const active = category === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategory(f.id)}
                  className={`px-3 py-1.5 rounded-[3px] text-[12px] font-medium border transition-colors touch-manipulation ${
                    active
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                      : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-3.5 gap-y-5">
          {filteredMethods.map((item) => (
            <ReversedMethodVisualCard
              key={item.num}
              item={item}
              globalReversed={globalReversed}
              onOpenCard={openAtlasCard}
            />
          ))}
        </div>
      </section>

      {/* Part 2: Interactive Golden Dawn 3-Card Elemental Dignity Lab */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold text-[var(--accent-starlight)]">
              <Compass className="w-3.5 h-3.5" />
              單點觀念練習：黃金黎明「元素尊貴」（輔助層）
            </div>
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              三牌並排互動練習（專練左右元素強弱 · 非唯一判定依據）
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)] mt-1 leading-[1.7]">
              這個互動畫面刻意把「元素尊貴」抽出來單獨練習，幫助你看懂左右鄰牌元素如何支持或牽制中間主牌的推進流暢度。
            </p>
          </div>
          <span className="pill-gold text-[length:var(--type-meta)] shrink-0">輔助校準層 · 火風友善 · 水土友善</span>
        </div>

        {/* Explicit Pedagogical Boundary Callout + 4-Tier Reading Priority Ladder */}
        <div className="rounded-[3px] bg-[#b04038]/6 border border-[#b04038]/30 p-3.5 sm:p-4 space-y-3">
          <div className="flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-[#b04038] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-[13.5px] font-semibold text-[#b04038]">
                重要觀念提醒：實戰解牌絕不能只靠「元素尊貴」，它也不是最主要的判定來源
              </div>
              <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                解牌時永遠先看「提問與牌位」及「1909 牌面本身的圖像故事」，元素尊貴只排在第四順位，用來補充觀察能量流動順不順暢、節奏快或慢，絕不可單憑兩側元素相剋就推翻原牌義。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {READING_PRIORITY_HIERARCHY.map((tier) => (
              <div
                key={tier.rank}
                className={`rounded-[3px] p-2.5 border text-[12px] leading-[1.55] space-y-1 ${
                  tier.isCurrentFocus
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/60"
                    : "bg-[var(--bg-card)] text-[var(--text-main)] border-[var(--border-subtle)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`font-mono text-[length:var(--type-meta)] font-semibold px-1.5 py-0.5 rounded ${
                      tier.isCurrentFocus
                        ? "bg-[var(--gold-on-dark)]/25 text-[#f7f2e8]"
                        : "bg-[var(--bg-reading-well)] text-[var(--accent-starlight)]"
                    }`}
                  >
                    順位 {tier.rank}
                  </span>
                  <span
                    className={`text-[length:var(--type-meta)] font-medium ${
                      tier.isCurrentFocus ? "text-[#e8d5b3]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {tier.weightLabel}
                  </span>
                </div>
                <div className="font-semibold text-[12.5px] leading-snug">
                  {tier.title}
                </div>
                <p
                  className={`text-[length:var(--type-meta)] leading-[1.55] ${
                    tier.isCurrentFocus ? "text-[#f7f2e8]/85" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Classic Golden Dawn Triplet Presets */}
        <div className="space-y-1.5">
          <div className="text-[length:var(--type-meta)] font-medium text-[var(--text-muted)]">
            經典三牌劇本一鍵試算：
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {DIGNITY_PRESET_SCENARIOS.map((preset) => {
              const active =
                leftEl === preset.elements[0] &&
                centerEl === preset.elements[1] &&
                rightEl === preset.elements[2];
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setLeftEl(preset.elements[0]);
                    setCenterEl(preset.elements[1]);
                    setRightEl(preset.elements[2]);
                  }}
                  title={preset.tagline}
                  className={`px-2.5 py-1.5 rounded-[3px] text-[12px] font-medium border transition-colors touch-manipulation ${
                    active
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                      : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {preset.label}（{preset.elements.join("·")}）
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Element Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(
            [
              { slot: "左側影響牌", val: leftEl, set: setLeftEl },
              { slot: "中間核心主牌", val: centerEl, set: setCenterEl },
              { slot: "右側影響牌", val: rightEl, set: setRightEl },
            ] as const
          ).map(({ slot, val, set }, idx) => (
            <div
              key={slot}
              className={`rounded-[3px] p-3 border space-y-2 ${
                idx === 1
                  ? "bg-[var(--bg-card)] border-[var(--accent-starlight)]/55"
                  : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold text-[var(--text-main)]">
                  {slot}
                </span>
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  {DIGNITY_ELEMENTS.find((e) => e.id === val)?.suitLabel}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {DIGNITY_ELEMENTS.map((el) => {
                  const active = val === el.id;
                  return (
                    <button
                      key={el.id}
                      type="button"
                      onClick={() => set(el.id)}
                      className={`min-h-[40px] rounded-[4px] text-[12.5px] font-semibold border transition-colors touch-manipulation ${
                        active
                          ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                          : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {el.id}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Live Triplet Visual Preview + Verdict */}
        <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              <Sparkles className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
              {dignityReport.verdict}
            </div>
            <div className="flex items-center gap-1.5 text-[length:var(--type-meta)]">
              <span className="tag-slip">左→中：{dignityReport.leftRelation}</span>
              <span className="tag-slip">右→中：{dignityReport.rightRelation}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
            {dignityReport.sampleTripletIds.map((cardId, idx) => (
              <button
                key={`${cardId}-${idx}`}
                type="button"
                onClick={() => openAtlasCard(cardId)}
                className="group flex flex-col items-center gap-1.5 text-center touch-manipulation"
              >
                <div
                  className={`w-full max-w-[96px] aspect-[100/171] rounded-[4px] overflow-hidden bg-[#0e0d0b] ${
                    idx === 1 ? "ring-2 ring-[var(--gold-on-dark)]" : ""
                  }`}
                >
                  <img width={900} height={1539}
                    src={getTarotArtworkPath(cardId)}
                    alt={getCardName(cardId)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="text-[length:var(--type-meta)] font-medium text-[var(--text-main)] leading-tight">
                  {idx === 1 ? `主牌 · ${getCardName(cardId)}` : getCardName(cardId)}
                </span>
              </button>
            ))}
          </div>

          <div className="space-y-1.5 text-[13px] leading-[1.75]">
            <p className="text-[var(--text-main)]">{dignityReport.summary}</p>
            <p className="text-[var(--text-secondary)] border-l-2 border-[var(--accent-gold)] pl-3">
              解牌要領：{dignityReport.readingAdvice}
            </p>
          </div>
        </div>

        {/* Complete 10-Pair Dual-Element Interaction Matrix */}
        <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                完整 10 組雙元素交互全圖鑑（含同源、相助、對立與中性轉化）
              </h4>
              <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
                涵蓋四元素全部 10 種組合與實牌對照
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {PAIR_CATEGORY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPairFilter(f.id)}
                  className={`px-2.5 py-1 rounded-[3px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                    pairFilter === f.id
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                      : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredPairs.map((item) => (
              <div
                key={item.id}
                className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[14px] font-semibold text-[var(--text-main)]">
                      {item.pair}
                    </span>
                    <span
                      className={`text-[length:var(--type-meta)] font-semibold px-2 py-0.5 rounded-full border ${
                        item.category === "friendly"
                          ? "bg-[#3c6e67]/12 text-[#3c6e67] border-[#3c6e67]/35"
                          : item.category === "hostile"
                            ? "bg-[#b04038]/12 text-[#b04038] border-[#b04038]/35"
                            : item.category === "same"
                              ? "bg-[#284664]/12 text-[var(--accent-starlight)] border-[var(--accent-starlight)]/35"
                              : "pill-gold"
                      }`}
                    >
                      {item.categoryLabel}
                    </span>
                  </div>
                  <div className="text-[12.5px] font-medium text-[var(--accent-starlight)]">
                    {item.dynamic}
                  </div>
                  <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {item.lifeExpression}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)] flex items-end justify-between gap-3">
                  <p className="text-[12px] leading-[1.65] text-[var(--text-muted)] flex-1 min-w-0">
                    解牌提醒：{item.readingTip}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.sampleCards.map((cid) => (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => openAtlasCard(cid)}
                        title={`查閱 ${getCardName(cid)}`}
                        className="w-10 aspect-[100/171] rounded-md overflow-hidden bg-[#0e0d0b] hover:opacity-90 transition-opacity touch-manipulation"
                      >
                        <img width={900} height={1539}
                          src={getTarotArtworkPath(cid)}
                          alt={getCardName(cid)}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 3: Spread Elemental Excess vs. Deficit Diagnostic */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold text-[var(--accent-starlight)]">
              <Scale className="w-3.5 h-3.5" />
              全景牌陣掃描心法
            </div>
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              四元素「過旺 vs 缺失」實戰診斷表
            </h3>
            <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
              抽完多張牌陣先點算四元素分布：出現 3 張以上為過旺、完全缺席（0 張）往往直指當下盲點。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ELEMENTAL_BALANCE_GUIDE.map((entry) => (
            <div
              key={entry.element}
              className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-[4px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 flex items-center justify-center text-[13px] font-semibold shrink-0">
                    {entry.element}
                  </span>
                  <span className="text-[14px] font-semibold text-[var(--text-main)]">
                    {entry.suitLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openAtlasCard(entry.anchorCardId)}
                  className="text-[length:var(--type-meta)] text-[var(--accent-starlight)] hover:underline touch-manipulation"
                >
                  看代表王牌
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] leading-[1.6]">
                <div className="rounded-[4px] bg-[#b04038]/8 border border-[#b04038]/25 p-2.5">
                  <div className="font-semibold text-[#b04038] mb-0.5">過旺（3 張以上）</div>
                  <p className="text-[var(--text-secondary)]">{entry.excessSign}</p>
                </div>
                <div className="rounded-[4px] bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5">
                  <div className="font-semibold text-[var(--accent-starlight)] mb-0.5">缺失（0 張缺席）</div>
                  <p className="text-[var(--text-secondary)]">{entry.deficitSign}</p>
                </div>
              </div>

              <p className="text-[12px] leading-[1.65] text-[var(--text-muted)] border-l-2 border-[#3c6e67] pl-2.5">
                平衡建議：{entry.rebalanceAction}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Part 4: Golden Dawn 16 Court Cards Dual-Element Fusion Matrix */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold text-[var(--accent-starlight)]">
              <Crown className="w-3.5 h-3.5" />
              進階雙重元素融合（階級子元素 × 牌組主元素）
            </div>
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              16 張宮廷牌雙元素交互矩陣
            </h3>
            <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5 leading-[1.65]">
              黃金黎明系統以「侍者＝土、騎士＝火、皇后＝水、國王＝風」疊加牌組元素，一秒讀懂每張宮廷牌獨特性格張力（例如「權杖皇后＝火中之水」「寶劍騎士＝風中之火」）。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {COURT_SUIT_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCourtFilter(f.id)}
                className={`px-2.5 py-1 rounded-[3px] text-[length:var(--type-meta)] font-medium border transition-colors touch-manipulation ${
                  courtFilter === f.id
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {filteredCourts.map((cell) => (
            <button
              key={cell.cardId}
              type="button"
              onClick={() => openAtlasCard(cell.cardId)}
              className="group text-left rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[var(--accent-starlight)] p-3 flex items-start gap-2.5 transition-colors touch-manipulation"
            >
              <div className="w-12 aspect-[100/171] rounded-md overflow-hidden bg-[#0e0d0b] shrink-0">
                <img width={900} height={1539}
                  src={getTarotArtworkPath(cell.cardId)}
                  alt={cell.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[13.5px] font-semibold text-[var(--text-main)] truncate">
                    {cell.name}
                  </span>
                </div>
                <span className="pill-gold text-[length:var(--type-meta)] inline-block">
                  {cell.fusionLabel}（{cell.rankLabel}·{cell.rankElement}）
                </span>
                <p className="text-[length:var(--type-meta)] leading-[1.55] text-[var(--text-secondary)]">
                  {cell.trait}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
