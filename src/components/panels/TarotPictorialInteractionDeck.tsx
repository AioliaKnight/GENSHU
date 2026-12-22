"use client";

import React, { useEffect, useState } from "react";
import { m } from "framer-motion";
import { getTarotArtworkPath } from "@/lib/data/tarot78DB";
import { getCardPictorialMeta } from "@/lib/data/tarotPictorialInteractionDB";
import type {
  DrawnTarotCard,
  TarotPictorialGaze,
  TarotPictorialInteractionReport,
  TarotPictorialPairLink,
} from "@/lib/types";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Film,
  Flame,
  GitBranch,
  Layers,
  Package,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

function GazeChip({ gaze, reversedFlipped }: { gaze: TarotPictorialGaze; reversedFlipped?: boolean }) {
  const map: Record<
    TarotPictorialGaze,
    { label: string; cls: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    right: { label: "視線→右", cls: "pill-jade", Icon: ArrowRight },
    left: { label: "視線←左", cls: "pill-indigo", Icon: ArrowLeft },
    front: { label: "直視觀者", cls: "pill-cinnabar", Icon: Eye },
    away: { label: "背身轉離", cls: "pill-ochre", Icon: RotateCcw },
    up: { label: "仰望天啟", cls: "pill-gold", Icon: ArrowUp },
    down: { label: "低頭聚焦", cls: "pill-gold", Icon: ArrowDown },
    dual: { label: "雙向互望", cls: "pill-indigo", Icon: Users },
  };
  const cfg = map[gaze] || map.front;
  const Icon = cfg.Icon;
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-[11.5px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${cfg.cls}`}
    >
      <Icon className="w-2.5 h-2.5 shrink-0" />
      {cfg.label}
      {reversedFlipped ? "↻" : ""}
    </span>
  );
}

function getSupportLevelClass(
  level?: NonNullable<TarotPictorialPairLink["supportModulation"]>["level"]
): string {
  if (level === "全效助力" || level === "轉折解凍") return "pill-jade";
  if (level === "內耗警示") return "pill-cinnabar";
  if (level === "折損緩衝") return "pill-gold";
  return "pill-indigo";
}

function getPolarityChipClass(
  pattern?: TarotPictorialPairLink["polarityPattern"]
): string {
  if (pattern === "upright_upright" || pattern === "reversed_upright") return "pill-jade";
  if (pattern === "reversed_reversed") return "pill-cinnabar";
  if (pattern === "upright_reversed") return "pill-gold";
  return "pill-indigo";
}

export function TarotPictorialInteractionDeck({
  cards,
  report,
  onSelectCard,
}: {
  cards: DrawnTarotCard[];
  report: TarotPictorialInteractionReport;
  onSelectCard?: (idx: number) => void;
}) {
  const [activeLinkIdx, setActiveLinkIdx] = useState(0);
  const [subView, setSubView] = useState<"chain" | "pairs" | "overview">("chain");
  const activeLink = report.pairLinks[activeLinkIdx] || report.pairLinks[0] || null;
  const cardMetas = cards.map((c) => c.pictorialMeta || getCardPictorialMeta(c.cardId, c.isReversed));

  // Keyboard ← / → navigation across adjacent pairs when inspecting pairs view
  useEffect(() => {
    if (subView !== "pairs" || report.pairLinks.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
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
      e.preventDefault();
      setActiveLinkIdx((prev) =>
        e.key === "ArrowRight"
          ? Math.min(report.pairLinks.length - 1, prev + 1)
          : Math.max(0, prev - 1)
      );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [subView, report.pairLinks.length]);

  const reversedCount = cards.filter((c) => c.isReversed).length;

  return (
    <div className="space-y-4 animate-tab-enter">
      {/* Top Header + Storyboard Summary */}
      <div className="surface-elevated rounded-[3px] p-4 border-l-2 border-[var(--accent-gold)] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="font-serif-editorial text-sm sm:text-base flex items-center gap-1.5 tone-gold">
            <Film className="w-4 h-4" />
            層次二｜牌面互動與正逆助力因果解法（視線道具 × 元素化學 × 逆位校準）
          </strong>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs px-2.5 py-0.5 rounded-full pill-indigo font-medium">
              78 張 1909 原畫實圖校準
            </span>
            {reversedCount > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full pill-cinnabar font-medium">
                含 {reversedCount} 張逆位鏡像校準
              </span>
            )}
          </div>
        </div>
        <p className="text-xs sm:text-[13.5px] leading-[1.85] text-[var(--text-main)]/93">
          {report.storyboardNarrative}
        </p>
      </div>

      {/* Interactive Visual Storyboard Stage: Cards + Clickable Gaze & Reversal Flow Connectors */}
      <div className="surface-card rounded-[3px] p-4 space-y-3.5 border border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="text-xs text-[var(--text-main)]">
            實圖分鏡舞台（點擊鄰牌間的互動箭頭或下方極性條切換逐對解析）
          </strong>
          <div className="inline-flex flex-wrap items-center p-0.5 rounded-[4px] surface-elevated border border-[var(--border-subtle)] text-xs gap-0.5">
            <button
              type="button"
              onClick={() => setSubView("chain")}
              className={`px-2.5 py-1 rounded-[3px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors ${
                subView === "chain" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <GitBranch className="w-3 h-3" />
              連貫因果鏈
            </button>
            <button
              type="button"
              onClick={() => setSubView("pairs")}
              className={`px-2.5 py-1 rounded-[3px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors ${
                subView === "pairs" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Package className="w-3 h-3" />
              逐對牌義互動
            </button>
            <button
              type="button"
              onClick={() => setSubView("overview")}
              className={`px-2.5 py-1 rounded-[3px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors ${
                subView === "overview" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Layers className="w-3 h-3" />
              氛圍與總斷
            </button>
          </div>
        </div>

        {/* Quick Reversal & Support Modulation Jump Strip */}
        {report.pairLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <span className="text-[var(--text-muted)] shrink-0">鄰牌助力速覽：</span>
            {report.pairLinks.map((lnk, idx) => {
              const isSelected = subView === "pairs" && activeLinkIdx === idx;
              return (
                <button
                  key={`jump-${lnk.fromIndex}-${lnk.toIndex}`}
                  type="button"
                  onClick={() => {
                    setActiveLinkIdx(idx);
                    setSubView("pairs");
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[3px] border cursor-pointer transition-colors touch-manipulation ${
                    isSelected
                      ? "btn-imperial border-transparent"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-secondary)]"
                  }`}
                >
                  <span className="font-mono">
                    #{lnk.fromIndex}↔#{lnk.toIndex}
                  </span>
                  <span>{lnk.supportModulation?.level || lnk.polarityBadge || lnk.badge.split("・")[0]}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Horizontal Storyboard Rail */}
        <div className="flex flex-nowrap items-center overflow-x-auto gap-2 pb-2 pt-1 no-scrollbar">
          {cards.map((card, idx) => {
            const meta = cardMetas[idx];
            const linkAfter = report.pairLinks[idx];
            const isHighlightedByLink =
              subView === "pairs" &&
              activeLink &&
              (card.positionIndex === activeLink.fromIndex ||
                card.positionIndex === activeLink.toIndex);

            return (
              <React.Fragment key={`${card.cardId}-${card.positionIndex}`}>
                <button
                  type="button"
                  onClick={() => onSelectCard?.(idx)}
                  className={`w-[140px] sm:w-[152px] shrink-0 surface-elevated rounded-[3px] p-2 space-y-1.5 text-left transition-colors cursor-pointer border ${
                    isHighlightedByLink
                      ? "border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-gold)]/55"
                      : "border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11.5px]">
                    <span className="font-mono tone-gold">#{card.positionIndex}</span>
                    <span className="truncate font-medium text-[var(--text-muted)]">
                      {card.positionLabel}
                    </span>
                  </div>
                  <div className="relative w-full aspect-[2/3] rounded-[2px] overflow-hidden bg-[var(--bg-reading-well)]">
                    <img
                      src={getTarotArtworkPath(card.cardId)}
                      alt={card.name}
                      className={`w-full h-full object-cover ${card.isReversed ? "rotate-180" : ""}`}
                      loading="lazy"
                      decoding="async"
                    />
                    {meta.isSplitVector && (
                      <span className="absolute top-1 left-1 pill-cinnabar text-[11.5px] font-medium px-1.5 py-0.5 rounded-[2px] inline-flex items-center gap-0.5">
                        <Zap className="w-2.5 h-2.5" />
                        身眼分離
                      </span>
                    )}
                    {card.isReversed && card.reversalLens && !meta.isSplitVector && (
                      <span className="absolute top-1 right-1 bg-black/75 text-white text-[11.5px] px-1.5 py-0.5 rounded-[2px]">
                        {card.reversalLens}
                      </span>
                    )}
                    <span className="absolute bottom-1 inset-x-1 bg-black/75 text-white text-[11.5px] font-serif-editorial px-1.5 py-0.5 rounded-[2px] text-center truncate">
                      {card.name}
                      {card.isReversed ? " 逆" : ""}
                    </span>
                  </div>
                  {/* 3-Axis Compact Telemetry Chips */}
                  <div className="flex flex-col items-center gap-1 pt-0.5">
                    <GazeChip
                      gaze={meta.effectiveGaze}
                      reversedFlipped={card.isReversed && meta.gaze !== meta.effectiveGaze}
                    />
                    <span className="text-[11.5px] font-medium text-[var(--text-muted)] truncate max-w-full">
                      {meta.itemSideLabel.replace("（逆轉）", "↻")}
                    </span>
                  </div>
                </button>

                {/* Clickable Gaze + Reversal Polarity Connector */}
                {linkAfter && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLinkIdx(idx);
                      setSubView("pairs");
                    }}
                    className={`shrink-0 px-2.5 py-2 rounded-[3px] border text-center space-y-1 cursor-pointer transition-colors active:scale-95 max-w-[116px] ${
                      subView === "pairs" && activeLinkIdx === idx
                        ? "btn-imperial border-transparent"
                        : linkAfter.tone === "synergy"
                        ? "pill-jade border-[var(--accent-jade)]/40 hover:opacity-90"
                        : linkAfter.tone === "tension"
                        ? "pill-cinnabar border-[var(--accent-cinnabar)]/40 hover:opacity-90"
                        : "surface-elevated border-[var(--border-strong)]/60 hover:border-[var(--accent-gold)]"
                    }`}
                    title="點擊查看此組鄰牌視線、正逆助力與物品互動解析"
                  >
                    <div className="font-mono text-sm tracking-widest leading-none">
                      {linkAfter.arrowGlyph}
                    </div>
                    <div className="text-[11.5px] font-medium whitespace-nowrap">
                      {linkAfter.badge.split("・")[0]}
                    </div>
                    {linkAfter.supportModulation && (
                      <div className="text-[11.5px] opacity-90 truncate border-t border-current/20 pt-0.5">
                        {linkAfter.supportModulation.level}
                      </div>
                    )}
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* SUB-VIEW 0: COHERENT CAUSAL CHAIN (起勢 ➔ 承接 ➔ 轉折 ➔ 收束) */}
        {subView === "chain" && report.causalChain && report.causalChain.length > 0 && (
          <m.div
            key="pictorial-causal-chain"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="space-y-2.5"
          >
            <div className="text-[11.5px] text-[var(--text-muted)] px-0.5">
              依牌序串聯「牌位意義 × 牌面視線 × 元素生剋 × 正逆轉折」，還原整組牌局的前因後果與助力流向：
            </div>
            <div className="space-y-2">
              {report.causalChain.map((step, idx) => {
                const pairAfter = report.pairLinks[idx];
                const phasePill =
                  step.phase === "起勢"
                    ? "pill-indigo"
                    : step.phase === "收束"
                    ? "pill-jade"
                    : step.phase === "轉折"
                    ? "pill-cinnabar"
                    : "pill-gold";
                return (
                  <div
                    key={step.step}
                    className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${phasePill}`}>
                          {step.step}. {step.phase}
                        </span>
                        <strong className="font-serif-editorial text-xs sm:text-sm text-[var(--text-main)]">
                          {step.positionLabel}：{step.cardName}
                        </strong>
                        <span className="text-xs px-2 py-0.5 rounded-[3px] surface-card border border-[var(--border-subtle)] font-medium text-[var(--text-secondary)]">
                          {step.element}象・{step.isMajor ? "大主牌" : "小牌"}
                        </span>
                      </div>
                      <span className="text-xs font-medium tone-gold">
                        核心牌義：{step.coreMeaning}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-[1.78] text-[var(--text-main)]/92">
                      {step.logicalConnector}
                    </p>

                    {pairAfter && (
                      <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5 flex-wrap text-[var(--text-muted)]">
                          <span className="font-mono tone-brand">{pairAfter.arrowGlyph}</span>
                          <span className="font-medium text-[var(--text-main)]">{pairAfter.badge}</span>
                          {pairAfter.supportModulation && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11.5px] ${getSupportLevelClass(
                                pairAfter.supportModulation.level
                              )}`}
                            >
                              {pairAfter.supportModulation.level}
                            </span>
                          )}
                          {pairAfter.elementalChemistry && (
                            <span className="px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] text-[11.5px]">
                              {pairAfter.elementalChemistry.label}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveLinkIdx(idx);
                            setSubView("pairs");
                          }}
                          className="inline-flex items-center gap-1 font-medium tone-brand hover:underline cursor-pointer"
                        >
                          展開此組因果詳解
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="antique-frame rounded-[3px] px-4 py-2.5 text-xs sm:text-[13px] font-medium leading-relaxed">
              <strong className="tone-cinnabar mr-1">▸ 全陣因果收束：</strong>
              {report.decisiveConclusion.replace(/^牌面直斷：/, "")}
            </div>
          </m.div>
        )}

        {/* SUB-VIEW A: FOCUSED PAIR INTERACTION (GAZE × REVERSAL SUPPORT × BODY × ITEMS) */}
        {subView === "pairs" && activeLink && (
          <m.div
            key={`pair-link-${activeLink.fromIndex}-${activeLink.toIndex}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="antique-frame rounded-[3px] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                    activeLink.tone === "synergy"
                      ? "pill-jade"
                      : activeLink.tone === "tension"
                      ? "pill-cinnabar"
                      : "pill-gold"
                  }`}
                >
                  {activeLink.arrowGlyph} {activeLink.badge}
                </span>
                {activeLink.polarityBadge && (
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${getPolarityChipClass(
                      activeLink.polarityPattern
                    )}`}
                  >
                    {activeLink.polarityBadge}
                  </span>
                )}
                <strong className="font-serif-editorial text-sm">
                  #{activeLink.fromIndex} {activeLink.fromCardName} ↔ #{activeLink.toIndex}{" "}
                  {activeLink.toCardName}
                </strong>
              </div>
              {activeLink.atmosphereShift && (
                <span className="text-xs px-2.5 py-0.5 rounded-full pill-indigo font-medium">
                  氛圍：{activeLink.atmosphereShift}
                </span>
              )}
            </div>

            <strong className="block text-xs tone-cinnabar">{activeLink.headline}</strong>
            <p className="text-xs sm:text-[13px] leading-[1.8] text-[var(--text-main)]/93">
              {activeLink.narrative}
            </p>

            {/* Support Modulation × Reversal Dynamics Highlight */}
            {(activeLink.supportModulation || activeLink.reversalDynamics) && (
              <div className="surface-elevated rounded-[3px] px-3.5 py-3 border-l-2 border-[var(--accent-jade)] space-y-1.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="tone-jade inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    牌面助力校準 × 正逆交互效應
                  </strong>
                  {activeLink.supportModulation && (
                    <span
                      className={`text-[11.5px] px-2 py-0.5 rounded-full font-medium ${getSupportLevelClass(
                        activeLink.supportModulation.level
                      )}`}
                    >
                      {activeLink.supportModulation.level}
                    </span>
                  )}
                </div>
                {activeLink.supportModulation && (
                  <p className="leading-[1.78] text-[var(--text-main)]/95">
                    {activeLink.supportModulation.summary}
                  </p>
                )}
                {activeLink.reversalDynamics && (
                  <p className="leading-[1.78] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]/70">
                    {activeLink.reversalDynamics}
                  </p>
                )}
              </div>
            )}

            {/* Causal Meaning Bridge (Why Card A's meaning leads to Card B's meaning) */}
            {activeLink.meaningBridge && (
              <div className="surface-elevated rounded-[3px] px-3.5 py-3 border-l-2 border-[var(--accent-indigo)] space-y-1 text-xs sm:text-[13px]">
                <strong className="tone-indigo flex items-center gap-1.5 text-xs">
                  <GitBranch className="w-3.5 h-3.5" />
                  牌義因果關聯（前牌如何推動後牌）
                </strong>
                <p className="leading-[1.82] text-[var(--text-main)]/95">
                  {activeLink.meaningBridge}
                </p>
              </div>
            )}

            {/* Elemental Chemistry + Polarity/Arcana Shift */}
            {(activeLink.elementalChemistry || activeLink.polarityShift) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {activeLink.elementalChemistry && (
                  <div className="surface-elevated rounded-[3px] p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <strong className="tone-gold inline-flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" />
                        元素化學反應（含逆位折算）
                      </strong>
                      <span
                        className={`text-[11.5px] px-2 py-0.5 rounded-full font-medium ${
                          activeLink.elementalChemistry.tone === "synergy"
                            ? "pill-jade"
                            : activeLink.elementalChemistry.tone === "tension"
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {activeLink.elementalChemistry.label}
                      </span>
                    </div>
                    <p className="leading-[1.72] text-[var(--text-secondary)]">
                      {activeLink.elementalChemistry.detail}
                    </p>
                  </div>
                )}
                {activeLink.polarityShift && (
                  <div className="surface-elevated rounded-[3px] p-3 border border-[var(--border-subtle)] space-y-1">
                    <strong className="tone-indigo inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      正逆位與大小牌轉折
                    </strong>
                    <p className="leading-[1.72] text-[var(--text-secondary)]">
                      {activeLink.polarityShift}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Item Cross-Card Handoff Callout */}
            {activeLink.itemInteractionNote && (
              <div className="surface-elevated rounded-[3px] px-3.5 py-2.5 border-l-2 border-[var(--accent-gold)] space-y-1 text-xs">
                <strong className="tone-gold block">
                  {activeLink.itemInteractionBadge || "跨牌物品聯動"}
                </strong>
                <p className="leading-relaxed text-[var(--text-main)]/92">
                  {activeLink.itemInteractionNote}
                </p>
              </div>
            )}

            {/* Split-Vector Alert (when Body & Eyes point opposite ways!) */}
            {activeLink.splitVectorAlert && (
              <div className="surface-elevated rounded-[3px] px-3.5 py-2.5 border-l-2 border-[var(--accent-cinnabar)] text-xs leading-relaxed text-[var(--text-main)]/93">
                <strong className="tone-cinnabar">身眼異向警訊：</strong>
                {activeLink.splitVectorAlert}
              </div>
            )}

            {/* Side-by-side Verified Items, Gaze & Body Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11.5px]">
              {[activeLink.fromIndex - 1, activeLink.toIndex - 1].map((cIdx) => {
                const c = cards[cIdx];
                const m = cardMetas[cIdx];
                if (!c || !m) return null;
                return (
                  <div
                    key={c.positionIndex}
                    className="surface-elevated rounded-[3px] p-3 space-y-1.5 border border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <strong className="font-serif-editorial text-xs tone-gold">
                        #{c.positionIndex} {c.name}（{c.isReversed ? "逆位" : "正位"}）
                      </strong>
                      <div className="flex items-center gap-1 flex-wrap">
                        {c.isReversed && c.reversalLens && (
                          <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-cinnabar font-medium">
                            {c.reversalLens}
                          </span>
                        )}
                        <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-indigo font-medium">
                          {m.bodyFacingLabel}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 text-xs">
                      <span className="px-1.5 py-0.5 rounded-[3px] pill-gold font-medium">{c.element}象</span>
                      {c.keywords.slice(0, 3).map((kw) => (
                        <span
                          key={kw}
                          className="px-1.5 py-0.5 rounded-[3px] surface-card border border-[var(--border-subtle)] text-[var(--text-main)] font-medium"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-main)]/90">
                      {m.actionVector}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {m.keyItems.map((item) => (
                        <span
                          key={item}
                          className="text-[11.5px] px-2 py-0.5 rounded-[3px] surface-card border border-[var(--border-subtle)] font-medium text-[var(--text-muted)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[3px] px-3 py-2 pill-jade text-xs font-medium leading-relaxed">
              <strong>▸ 此組互動實戰解法：</strong>
              {activeLink.practicalTakeaway}
            </div>

            {report.pairLinks.length > 1 && (
              <div className="pt-2 border-t border-[var(--border-subtle)]/70 flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  disabled={activeLinkIdx <= 0}
                  onClick={() => setActiveLinkIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] surface-elevated border border-[var(--border-subtle)] font-medium disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  上一組關聯
                </button>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  第 {activeLinkIdx + 1} / {report.pairLinks.length} 組鄰牌（← / → 可切換）
                </span>
                <button
                  type="button"
                  disabled={activeLinkIdx >= report.pairLinks.length - 1}
                  onClick={() => setActiveLinkIdx((i) => Math.min(report.pairLinks.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] surface-elevated border border-[var(--border-subtle)] font-medium tone-brand disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  下一組關聯
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </m.div>
        )}

        {/* SUB-VIEW B: FULL-SPREAD ATMOSPHERE, MOTIF BRIDGES & CANDID GOOD/BAD CONCLUSION */}
        {subView === "overview" && (
          <m.div
            key="pictorial-overview"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="space-y-3.5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)]">
                <strong className="tone-gold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  畫面色調與氛圍轉場
                </strong>
                <p className="leading-[1.75] text-[var(--text-main)]/92">{report.atmosphereArc}</p>
              </div>
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)]">
                <strong className="tone-indigo flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  人物密度與獨處／群體節奏
                </strong>
                <p className="leading-[1.75] text-[var(--text-main)]/92">
                  {report.populationRhythm}
                </p>
              </div>
            </div>

            {report.sharedMotifBridges.length > 0 && (
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-2 border border-[var(--border-subtle)]">
                <strong className="text-xs tone-gold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  跨牌重複符號橋樑（多張牌面同時出現的 RWS 視覺密碼）
                </strong>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {report.sharedMotifBridges.map((bridge) => (
                    <div
                      key={bridge.motif}
                      className="surface-card rounded-[3px] p-3 space-y-1 border border-[var(--border-subtle)]"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className="tone-cinnabar">共用符號：{bridge.motif}</strong>
                        <span className="text-xs px-2 py-0.5 rounded-full pill-gold font-medium">
                          {bridge.cards.join(" × ")}
                        </span>
                      </div>
                      <p className="leading-relaxed text-[var(--text-main)]/90">{bridge.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="surface-elevated rounded-[3px] p-3.5 border-l-2 border-[var(--accent-jade)] space-y-1">
                  <strong className="tone-jade flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    牌面互動利好訊號（好）
                  </strong>
                  <p className="leading-[1.75] text-[var(--text-main)]/92">{report.honestGood}</p>
                </div>
                <div className="surface-elevated rounded-[3px] p-3.5 border-l-2 border-[var(--accent-cinnabar)] space-y-1">
                  <strong className="tone-cinnabar flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    牌面互動張力警訊（壞）
                  </strong>
                  <p className="leading-[1.75] text-[var(--text-main)]/92">{report.honestBad}</p>
                </div>
              </div>
              <div className="antique-frame rounded-[3px] px-4 py-2.5 text-xs sm:text-[13px] font-medium leading-relaxed">
                <strong className="tone-cinnabar mr-1">▸ 牌面互動結論：</strong>
                {report.decisiveConclusion.replace(/^牌面直斷：/, "")}
              </div>
            </div>
          </m.div>
        )}
      </div>
    </div>
  );
}
