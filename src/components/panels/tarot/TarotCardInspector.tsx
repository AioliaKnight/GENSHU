"use client";

import React from "react";
import { AnimatePresence, m } from "framer-motion";
import { Compass, RotateCw, ZoomIn } from "lucide-react";
import { getTarotArtworkPath } from "@/lib/data/tarot78DB";
import { getCardPolarityProfile } from "@/lib/data/tarotAdvancedMeta";
import { getCardKabbalahProfile } from "@/lib/data/kabbalahTreeDB";
import { getCardPictorialMeta } from "@/lib/data/tarotPictorialInteractionDB";
import type { DrawnTarotCard, TarotClarifierCard } from "@/lib/types";
import { EL_PILL, type TarotLightboxCard } from "./tarotHelpers";

export interface TarotCardInspectorProps {
  activeCard: DrawnTarotCard & Partial<TarotClarifierCard>;
  spreadCards?: DrawnTarotCard[];
  flippedIndices?: number[];
  selectedCardIdx?: number;
  onSelectCardIndex?: (idx: number) => void;
  cardInspectorTab: "meaning" | "pictorial" | "esoteric";
  onChangeTab: (tab: "meaning" | "pictorial" | "esoteric") => void;
  allFlipped: boolean;
  remainingClarifiers: number;
  onDrawClarifier: (targetPositionIndex: number) => void;
  onOpenPictorialTab: () => void;
  onOpenLightbox: (card: TarotLightboxCard) => void;
}

export function TarotCardInspector({
  activeCard,
  spreadCards,
  flippedIndices,
  selectedCardIdx,
  onSelectCardIndex,
  cardInspectorTab,
  onChangeTab,
  allFlipped,
  remainingClarifiers,
  onDrawClarifier,
  onOpenPictorialTab,
  onOpenLightbox,
}: TarotCardInspectorProps) {
  const pMeta =
    activeCard.pictorialMeta || getCardPictorialMeta(activeCard.cardId, activeCard.isReversed);
  const kb = getCardKabbalahProfile({
    cardId: activeCard.cardId,
    element: activeCard.element,
    isReversed: activeCard.isReversed,
  });
  const polarity = getCardPolarityProfile(activeCard.cardId, activeCard.isReversed, activeCard.reversalLens);

  return (
    <section className="antique-frame rounded-xl p-4 sm:p-5 overflow-hidden space-y-3.5">
      {spreadCards && spreadCards.length > 1 && onSelectCardIndex && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 border-b border-[var(--border-subtle)]/80">
          <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] shrink-0 mr-0.5">
            切換牌位解讀：
          </span>
          {spreadCards.map((sc, idx) => {
            const isFlipped = !flippedIndices || flippedIndices.includes(idx);
            const isCurrent = !activeCard.clarifierIndex && selectedCardIdx === idx;
            return (
              <button
                key={`${sc.cardId}-${sc.positionIndex}`}
                type="button"
                onClick={() => onSelectCardIndex(idx)}
                className={`px-2.5 py-1 rounded-full text-[length:var(--type-meta)] font-semibold shrink-0 cursor-pointer transition-all ${
                  isCurrent
                    ? "btn-imperial"
                    : isFlipped
                    ? "surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                    : "surface-card border border-[var(--border-subtle)]/60 text-[var(--text-muted)] opacity-70 hover:opacity-100"
                }`}
              >
                #{sc.positionIndex} {sc.positionLabel}
                {isFlipped ? ` · ${sc.name}${sc.isReversed ? "逆" : ""}` : " · 待翻牌"}
              </button>
            );
          })}
        </div>
      )}
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={`active-card-${activeCard.cardId}-${activeCard.positionIndex}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
        >
          <div className="md:col-span-3 flex justify-center">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: getTarotArtworkPath(activeCard.cardId),
                  title: `${activeCard.roman}. ${activeCard.name}（${activeCard.nameEn}）`,
                  subtitle: `${activeCard.positionLabel} · ${activeCard.isReversed ? "逆位 ↻" : "正位"} · ${activeCard.astro}`,
                  isReversed: activeCard.isReversed,
                })
              }
              className="w-44 md:w-full max-w-[208px] aspect-[100/171] rounded-xl overflow-hidden bg-[#0e0d0b] relative group cursor-pointer focus:outline-none"
              title="點擊放大鑑賞原畫"
            >
              <img
                src={getTarotArtworkPath(activeCard.cardId)}
                alt={activeCard.name}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                  activeCard.isReversed ? "rotate-180" : ""
                }`} loading="lazy" decoding="async" />
              <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-[#ece7de] opacity-85 group-hover:opacity-100">
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181714]/95 via-[#181714]/70 to-transparent pt-6 pb-2.5 px-2 text-center">
                <div className="font-serif-editorial font-bold text-sm sm:text-base text-[#ece7de]">
                  {activeCard.roman}. {activeCard.name}
                </div>
                <div className="text-[length:var(--type-meta)] text-[#e8d5b3]">
                  {activeCard.isReversed ? "逆位 ↻" : "正位"} · {activeCard.astro}
                </div>
              </div>
            </button>
          </div>

          <div className="md:col-span-9 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded seal-stamp font-serif-editorial text-xs font-semibold">
                  {activeCard.clarifierIndex
                    ? `補牌 #${activeCard.clarifierIndex}`
                    : `第 ${activeCard.positionIndex} 位`}
                </span>
                <h4 className="font-serif-editorial text-base sm:text-lg font-bold">
                  {activeCard.positionLabel}：{activeCard.roman}. {activeCard.name}（
                  {activeCard.isReversed ? "逆位" : "正位"}）
                </h4>
              </div>
              <div className="flex items-center gap-1.5 text-xs flex-wrap">
                {!activeCard.clarifierIndex && allFlipped && remainingClarifiers > 0 && (
                  <button
                    type="button"
                    onClick={() => onDrawClarifier(activeCard.positionIndex)}
                    className="px-2.5 py-0.5 rounded-full pill-cinnabar font-bold cursor-pointer hover:opacity-90 active:scale-95"
                  >
                    ＋ 對此牌位抽補牌
                  </button>
                )}
                {activeCard.readingLens && (
                  <span className="px-2 py-0.5 rounded-full pill-indigo font-bold">
                    透鏡：{activeCard.readingLens}
                  </span>
                )}
                <span
                  className={`px-2 py-0.5 rounded-full font-bold ${EL_PILL[activeCard.element]}`}
                >
                  {activeCard.suitLabel}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-bold ${
                    polarity.polarityTone === "jade"
                      ? "pill-jade"
                      : polarity.polarityTone === "cinnabar"
                      ? "pill-cinnabar"
                      : "pill-gold"
                  }`}
                  title={polarity.briefNote}
                >
                  單牌傾向：{polarity.yesNo}
                </span>
                <span className="px-2 py-0.5 rounded-full pill-gold font-semibold">
                  占星：{activeCard.astro}
                </span>
              </div>
            </div>

            {/* Clarifier-to-Target Resonance Callout (when viewing a Clarifier Card!) */}
            {activeCard.clarifierInsight && (
              <div className="rounded-xl p-3 surface-elevated border-l-3 border-[var(--accent-gold)] space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className="tone-cinnabar">
                    ✦ 補牌對位共振解讀（對象：{activeCard.targetLabel}）
                  </strong>
                  {activeCard.dignityWithTarget && (
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                      {activeCard.dignityWithTarget}
                    </span>
                  )}
                </div>
                <p className="leading-relaxed text-[var(--text-main)]/95">
                  {activeCard.clarifierInsight}
                </p>
              </div>
            )}

            {/* Clean 3-Tab Focused Card Micro-Inspector (Zero Vertical Wall of Text!) */}
            <div className="space-y-3">
              {/* 3-Tab Switcher */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)] sm:text-xs">
                {(
                  [
                    ["meaning", "牌義與直斷"],
                    ["pictorial", "方向・物品・視線"],
                    ["esoteric", "古籍・卡巴拉"],
                  ] as const
                ).map(([tk, tLabel]) => (
                  <button
                    key={tk}
                    type="button"
                    onClick={() => onChangeTab(tk)}
                    className={`py-1.5 px-2 rounded-lg font-bold cursor-pointer transition-all truncate ${
                      cardInspectorTab === tk
                        ? "btn-imperial "
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {tLabel}
                  </button>
                ))}
              </div>

              {/* TAB A: CORE MEANING, REVERSAL DECODER & PRACTICAL ADVICE */}
              {cardInspectorTab === "meaning" && (
                <div className="space-y-3 animate-tab-enter">
                  <div className="text-xs text-[var(--text-muted)]">
                    <strong>牌位職責：</strong>
                    {activeCard.positionRole}
                  </div>

                  {/* Spread-Position Contextual Interpretation (Diverse & Position-Aware) */}
                  {activeCard.positionReading && (
                    <div className="rounded-xl px-3.5 py-3 surface-elevated border-l-3 border-[var(--accent-cinnabar)] space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)]">
                        <span className="font-bold tone-cinnabar">
                          ▸ 當下牌位專屬解讀・{activeCard.positionLabel}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {activeCard.keywords.slice(0, 3).map((kw) => (
                            <span key={kw} className="tag-slip text-xs">
                              <span className="tone-gold font-bold">#</span>
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] leading-snug">
                        {activeCard.positionReading.positionHeadline}
                      </div>

                      <p className="text-sm leading-[1.85] text-[var(--text-main)]/95">
                        {activeCard.positionReading.contextualMeaning}
                      </p>

                      {activeCard.positionReading.axisContextNote && (
                        <div className="rounded-lg px-2.5 py-1.5 surface-card border border-[var(--border-subtle)] text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                          <span className="font-bold tone-indigo">✦ 牌陣軸線對位：</span>
                          {activeCard.positionReading.axisContextNote}
                        </div>
                      )}

                      <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-[13px] leading-[1.8]">
                        <span className="text-[var(--text-muted)]">
                          <strong className="tone-gold">元素透鏡：</strong>
                          {activeCard.positionReading.elementPositionCue}
                        </span>
                      </div>

                      <div className="text-[13px] tone-jade font-semibold leading-[1.8]">
                        ▸ 本位行動建議：{activeCard.positionReading.positionActionTip}
                      </div>
                    </div>
                  )}

                  {/* Base Card Meaning & Waite Classical Essence */}
                  <div className="rounded-xl px-3.5 py-2.5 surface-card border border-[var(--border-subtle)] space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)]">
                      <span className="font-bold tone-gold">
                        ✦ 牌面基礎原義（{activeCard.isReversed ? "逆位" : "正位"}）
                      </span>
                      {!activeCard.positionReading && (
                        <div className="flex flex-wrap gap-1.5">
                          {activeCard.keywords.slice(0, 3).map((kw) => (
                            <span key={kw} className="tag-slip text-xs">
                              <span className="tone-gold font-bold">#</span>
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                      {activeCard.interpretation}
                    </p>
                    {activeCard.classicalEssence && (
                      <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 text-[13px] leading-[1.8] text-[var(--text-muted)]">
                        <span className="font-bold tone-indigo">
                          古典原典（偉特《塔羅圖鑰》）：
                        </span>
                        {activeCard.classicalEssence}
                      </div>
                    )}
                  </div>

                  {/* Four-Lens Reversal Decoder (when reversed!) */}
                  {activeCard.isReversed && activeCard.reversalDecode && (
                    <div className="rounded-xl p-3 surface-elevated border-l-3 border-[var(--accent-cinnabar)] space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className="tone-cinnabar flex items-center gap-1">
                          <RotateCw className="w-3.5 h-3.5" />
                          逆位四維解碼（非宿命凶牌）
                        </strong>
                        {activeCard.reversalLens && (
                          <span
                            className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                              activeCard.reversalLens === "解脫翻轉"
                                ? "pill-jade"
                                : "pill-cinnabar"
                            }`}
                          >
                            逆位型態：{activeCard.reversalLens}
                          </span>
                        )}
                      </div>
                      <p className="leading-relaxed text-[var(--text-main)]/92">
                        {activeCard.reversalDecode}
                      </p>
                      {activeCard.remediationKey && (
                        <div className="text-[length:var(--type-meta)] tone-jade font-semibold pt-0.5">
                          ▸ 轉化鑰匙：{activeCard.remediationKey}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                      <div className="font-bold tone-gold">工作・學業與現實行動</div>
                      <p className="text-[var(--text-muted)] leading-relaxed">
                        {activeCard.careerWealthAdvice}
                      </p>
                    </div>
                    <div className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                      <div className="font-bold tone-cinnabar">情感・人際與自我覺察</div>
                      <p className="text-[var(--text-muted)] leading-relaxed">
                        {activeCard.loveAdvice}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB B: VERIFIED DIRECTION, ITEMS, GAZE & JUNGIAN SYMBOLISM */}
              {cardInspectorTab === "pictorial" && (
                <div className="space-y-3 animate-tab-enter">
                  <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full pill-jade font-semibold text-xs">
                          視線：{pMeta.gazeLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-full pill-indigo font-semibold text-xs">
                          身向：{pMeta.bodyFacingLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-full pill-gold font-semibold text-xs">
                          {pMeta.itemSideLabel}
                        </span>
                        {pMeta.isSplitVector && (
                          <span className="px-2 py-0.5 rounded-full pill-cinnabar font-semibold text-xs">
                            身眼分離
                          </span>
                        )}
                      </div>
                      {allFlipped && (
                        <button
                          type="button"
                          onClick={onOpenPictorialTab}
                          className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg pill-cinnabar font-semibold cursor-pointer hover:opacity-90 shrink-0"
                        >
                          看跨牌互動分鏡 →
                        </button>
                      )}
                    </div>

                    <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/93">
                      <strong className="tone-gold">實圖動作解析：</strong>
                      {pMeta.actionVector}
                    </p>

                    <div className="space-y-1">
                      <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                        畫面關鍵物品與所在側邊：
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {pMeta.keyItems.map((item) => (
                          <span
                            key={item}
                            className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] font-medium text-[var(--text-main)]"
                          >
                            ✦ {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* RWS Visual Iconography & Jungian Mirror */}
                  {activeCard.visualSymbolism && (
                    <div className="rounded-xl p-3.5 surface-elevated border-l-3 border-[var(--accent-gold)] space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className="tone-gold flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5" />
                          偉特符號密碼 × 榮格原型
                        </strong>
                        <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                          {activeCard.visualSymbolism.jungianArchetype}
                        </span>
                      </div>

                      {activeCard.visualSymbolism.symbolicElements &&
                        activeCard.visualSymbolism.symbolicElements.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                            {activeCard.visualSymbolism.symbolicElements.map((el) => (
                              <div
                                key={el.symbol}
                                className="surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)] space-y-0.5"
                              >
                                <div className="text-xs font-semibold tone-cinnabar">
                                  ✦ {el.symbol}
                                </div>
                                <div className="text-xs leading-snug text-[var(--text-muted)]">
                                  {el.meaning}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                      {(activeCard.visualSymbolism.lightExpression ||
                        activeCard.visualSymbolism.shadowExpression) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeCard.visualSymbolism.lightExpression && (
                            <div className="surface-card rounded-lg px-2.5 py-2 border-l-2 border-[var(--accent-jade)] text-[13px] leading-[1.8]">
                              <span className="font-bold tone-jade block mb-0.5">
                                榮格光明面（成熟顯化）
                              </span>
                              <span className="text-[var(--text-main)]/90">
                                {activeCard.visualSymbolism.lightExpression}
                              </span>
                            </div>
                          )}
                          {activeCard.visualSymbolism.shadowExpression && (
                            <div className="surface-card rounded-lg px-2.5 py-2 border-l-2 border-[var(--accent-cinnabar)] text-[13px] leading-[1.8]">
                              <span className="font-bold tone-cinnabar block mb-0.5">
                                榮格陰影面（失衡覺察）
                              </span>
                              <span className="text-[var(--text-muted)]">
                                {activeCard.visualSymbolism.shadowExpression}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]/70">
                        <div className="flex flex-wrap items-center gap-2 text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                          <span className="px-2 py-0.5 rounded surface-card border border-[var(--border-subtle)] font-semibold">
                            色票氣場：{activeCard.visualSymbolism.palette}
                          </span>
                          {activeCard.visualSymbolism.jungianFamily && (
                            <span className="px-2 py-0.5 rounded surface-card border border-[var(--border-subtle)]">
                              原型家族：{activeCard.visualSymbolism.jungianFamily}
                            </span>
                          )}
                        </div>
                        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                          <strong className="text-[var(--text-main)]">姿態與視線焦點：</strong>
                          {activeCard.visualSymbolism.gazeAndPosture}
                        </p>
                        <div className="rounded-lg bg-[var(--bg-reading-well)] border border-[var(--accent-gold)]/35 px-3 py-2 text-[13px] leading-[1.8]">
                          <strong className="tone-gold block mb-0.5">榮格自我覺察提問</strong>
                          <span className="text-[var(--text-main)]">
                            {activeCard.visualSymbolism.journalPrompt}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB C: GOLDEN DAWN, KABBALAH, COURT & META-THINKING */}
              {cardInspectorTab === "esoteric" && (
                <div className="space-y-3 animate-tab-enter">
                  <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="tone-gold font-bold">
                        ✦ {activeCard.kabbalahOrDecan || kb.title}
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                          {kb.world.zhName} · {kb.pillarLabel}
                        </span>
                        {activeCard.goldenDawnTitle && (
                          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                            黃金黎明：{activeCard.goldenDawnTitle}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                      <strong className="tone-jade">盧里亞修復（Tikkun）：</strong>
                      {kb.lurianicTikkun}
                    </div>
                    {activeCard.numerologyStage && (
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        <strong className="tone-indigo">1–10 數字生命週期：</strong>
                        {activeCard.numerologyStage.stageTitle} —{" "}
                        {activeCard.numerologyStage.lifecycleNote}
                      </div>
                    )}
                  </div>

                  {activeCard.courtProfile && (
                    <div className="rounded-xl p-3 surface-elevated border-l-3 border-[var(--accent-gold)] space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className="tone-gold">
                          ♛ 宮廷牌四階角色解碼 · {activeCard.courtProfile.rankLabel}
                        </strong>
                        <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                          {activeCard.courtProfile.elementCombo}
                        </span>
                      </div>
                      <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                        <strong>內在姿態（若指自己）：</strong>
                        {activeCard.courtProfile.internalState}
                      </p>
                      <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                        <strong>外在人物（若指對象）：</strong>
                        {activeCard.courtProfile.externalPerson}
                      </p>
                      <p className="text-[length:var(--type-meta)] tone-jade font-semibold">
                        ▸ 階位策略：{activeCard.courtProfile.stageRole}
                      </p>
                    </div>
                  )}

                  {activeCard.metaThinking && (
                    <div className="rounded-xl p-3 surface-elevated border-l-3 border-[var(--accent-cyan)] space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className="tone-indigo">
                          ✦ 元思維視角：{activeCard.metaThinking.biasBroken}
                        </strong>
                        <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                          破除認知慣性
                        </span>
                      </div>
                      <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                        {activeCard.metaThinking.sharpPrompt}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </m.div>
      </AnimatePresence>
    </section>
  );
}
