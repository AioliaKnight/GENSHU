"use client";

import React, { useMemo } from "react";
import type { ZiWeiPalaceView, ZiWeiPlateType, ZiWeiResult } from "@/lib/types";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import {
  HIGHLIGHT_FILTER_OPTIONS,
  SIHUA_BADGE,
  shortPalaceLabel,
  type GridDensityMode,
  type LayerMode,
  type StarHighlightFilter,
} from "./ziweiHelpers";
import { Calendar, Expand, Eye, Grid2x2, List, RotateCcw, Sparkles } from "lucide-react";

export interface FlyingStarSummaryItem {
  mutagen: "祿" | "權" | "科" | "忌";
  star: string;
  targetIdx: number;
  targetName: string;
  targetBranch: string;
  isSelf: boolean;
}

export interface ZiWeiChartControlsProps {
  heavenZiWei: ZiWeiResult;
  ziwei: ZiWeiResult;
  plateMode: ZiWeiPlateType;
  isAutoSelectedPlate: boolean;
  layerMode: LayerMode;
  controlsOpen: boolean;
  activeIdx: number;
  activePalace: ZiWeiPalaceView;
  mingIdx: number;
  decadalMingIdx: number;
  defaultDecadalMingIdx: number;
  yearlyMingIdx: number;
  decadalOverrideIdx: number | null;
  orderedQuickPalaces: ZiWeiPalaceView[];
  sanFangSet: Set<number>;
  densityMode: GridDensityMode;
  mobileView: "grid" | "cards";
  highlightFilter: StarHighlightFilter;
  showFlyingStars: boolean;
  flyingStarSummary: FlyingStarSummaryItem[];
  onSwitchPlate: (plate: ZiWeiPlateType) => void;
  onSetLayerMode: (mode: LayerMode) => void;
  onSelectDecadalOverride: (idx: number | null) => void;
  onSelectPalace: (idx: number) => void;
  onSetDensityMode: (mode: GridDensityMode) => void;
  onSetMobileView: (view: "grid" | "cards") => void;
  onOpenSheet: () => void;
  onSetHighlightFilter: (filter: StarHighlightFilter) => void;
  onToggleFlyingStars: () => void;
}

export function ZiWeiChartControls({
  heavenZiWei,
  ziwei,
  plateMode,
  isAutoSelectedPlate,
  layerMode,
  controlsOpen,
  activeIdx,
  activePalace,
  mingIdx,
  decadalMingIdx,
  defaultDecadalMingIdx,
  yearlyMingIdx,
  decadalOverrideIdx,
  orderedQuickPalaces,
  sanFangSet,
  densityMode,
  mobileView,
  highlightFilter,
  showFlyingStars,
  flyingStarSummary,
  onSwitchPlate,
  onSetLayerMode,
  onSelectDecadalOverride,
  onSelectPalace,
  onSetDensityMode,
  onSetMobileView,
  onOpenSheet,
  onSetHighlightFilter,
  onToggleFlyingStars,
}: ZiWeiChartControlsProps) {
  const zhongzhouPlates = heavenZiWei.zhongzhouPlates;
  const plateLabel = plateMode === "earth" ? "地盤" : plateMode === "human" ? "人盤" : "天盤";

  const sortedDecadals = useMemo(
    () => [...ziwei.palaces].sort((a, b) => a.decadalRange[0] - b.decadalRange[0]),
    [ziwei.palaces]
  );

  return (
    <div className="space-y-2.5">
      {/* ALWAYS-VISIBLE QUICK BAR: Layer switcher + Flying-Star toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex flex-wrap rounded-full p-0.5 segmented-track text-xs"
          role="group"
          aria-label="本命大限流年快速切換"
        >
          {(
            [
              ["natal", "看天生（本命）"],
              ["decadal", "看十年（大限）"],
              ["yearly", `看今年（${ziwei.targetYearInfo.year}）`],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                onSetLayerMode(k);
                if (k === "decadal") onSelectPalace(decadalMingIdx);
                else if (k === "yearly") onSelectPalace(yearlyMingIdx);
                else onSelectPalace(mingIdx);
              }}
              className={`min-h-[40px] px-3 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer touch-manipulation ${
                layerMode === k
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleFlyingStars}
            aria-pressed={showFlyingStars}
            title="點亮目前選中宮位天干飛化出的祿權科忌落宮"
            className={`min-h-[40px] px-3 rounded-full text-xs font-medium border cursor-pointer touch-manipulation transition-colors inline-flex items-center gap-1 ${
              showFlyingStars
                ? "pill-cinnabar border-[var(--accent-cinnabar)]/50"
                : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              飛星連線（{activePalace.heavenlyStem}干）
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSheet}
            className="md:hidden min-h-[40px] px-3 rounded-full text-xs font-medium pill-gold inline-flex items-center gap-1 cursor-pointer touch-manipulation"
          >
            <Expand className="w-3.5 h-3.5 shrink-0" />
            詳解
          </button>
        </div>
      </div>

      {/* Contextual 1-line plain hint */}
      {layerMode === "decadal" && (
        <p className="text-[12.5px] text-[var(--text-muted)] px-1 leading-[1.65]">
          目前切換到「十年大限」視角，每個宮位都會標上這十年扮演的角色，也可在下方選擇不同十年。
        </p>
      )}
      {layerMode === "yearly" && (
        <p className="text-[12.5px] text-[var(--text-muted)] px-1 leading-[1.65]">
          目前切換到「{ziwei.targetYearInfo.year}流年」視角，看看今年的生活重心與機會落在哪些宮位。
        </p>
      )}
      {showFlyingStars && layerMode === "natal" && (
        <p className="text-[12.5px] text-[var(--text-muted)] px-1 leading-[1.65]">
          已開啟飛星連線：從目前選中的【{shortPalaceLabel(activePalace.name)}】出發，箭頭會指出祿、權、科、忌四股能量飛往哪裡。
        </p>
      )}

      {/* INTERACTIVE 10-YEAR DECADAL TIMELINE (always shown when in decadal layer) */}
      {layerMode === "decadal" && (
        <div className="surface-card rounded-lg border border-[var(--accent-gold)]/40 p-2.5 space-y-2 animate-scroll-reveal">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium tone-gold inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              十年大限時間軸（點選任一階段模擬大限疊宮）
            </span>
            {decadalOverrideIdx !== null && (
              <button
                type="button"
                onClick={() => {
                  onSelectDecadalOverride(null);
                  onSelectPalace(defaultDecadalMingIdx);
                }}
                className="min-h-[40px] px-2.5 rounded-full btn-secondary text-xs font-medium inline-flex items-center gap-1 cursor-pointer touch-manipulation"
              >
                <RotateCcw className="w-3 h-3 shrink-0" />
                回到今年大限
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="選擇十年大限">
            {sortedDecadals.map((pal) => {
              const isCurrent = pal.index === defaultDecadalMingIdx;
              const isSelected = pal.index === decadalMingIdx;
              return (
                <button
                  key={`dec-${pal.index}`}
                  type="button"
                  onClick={() => {
                    onSelectDecadalOverride(pal.index === defaultDecadalMingIdx ? null : pal.index);
                    onSelectPalace(pal.index);
                  }}
                  className={`min-h-[40px] px-2.5 rounded-lg text-xs font-mono tabular-nums cursor-pointer touch-manipulation border transition-colors inline-flex items-center gap-1 ${
                    isSelected
                      ? "btn-imperial border-transparent font-semibold"
                      : isCurrent
                      ? "pill-gold border-[var(--accent-gold)]/60 font-semibold"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span>
                    {pal.decadalRange[0]}–{pal.decadalRange[1]}
                  </span>
                  <span className="font-sans text-[11.5px] opacity-85">
                    {shortPalaceLabel(pal.name)}
                    {isCurrent ? "·今" : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Flying-Star quick trajectory bar when enabled */}
      {showFlyingStars && flyingStarSummary.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs surface-card rounded-lg border border-[var(--border-subtle)] px-3 py-2">
          <span className="font-medium text-[var(--text-muted)]">
            {shortPalaceLabel(activePalace.name)}（{activePalace.heavenlyStem}干）飛化：
          </span>
          {flyingStarSummary.map((item) => (
            <button
              key={item.mutagen}
              type="button"
              onClick={() => onSelectPalace(item.targetIdx)}
              className={`inline-flex min-h-[40px] items-center gap-1 px-2.5 rounded-full font-medium cursor-pointer touch-manipulation ${
                SIHUA_BADGE[item.mutagen] || "pill-cinnabar"
              }`}
            >
              <span>{item.isSelf ? `自化${item.mutagen}` : `飛${item.mutagen}`}</span>
              <span className="opacity-85">
                {item.star}→{item.targetName}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* ADVANCED COLLAPSIBLE DRAWER */}
      {controlsOpen && (
        <div className="surface-card rounded-lg border border-[var(--border-subtle)] p-3.5 space-y-3.5 animate-scroll-reveal">
          {zhongzhouPlates && (
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[var(--text-muted)]">盤別（中州派）</p>
              <div
                className="inline-flex rounded-full p-0.5 segmented-track text-xs"
                role="group"
                aria-label="中州派天地人盤切換"
              >
                {(
                  [
                    ["heaven", "天盤", "本命原局"],
                    ["earth", "地盤", "身宮立命"],
                    ["human", "人盤", "福德立命"],
                  ] as const
                ).map(([k, lbl, tip]) => {
                  const isRec = zhongzhouPlates.recommendedPlate === k && k !== "heaven";
                  return (
                    <button
                      key={k}
                      type="button"
                      title={`中州派${lbl}（${tip}）`}
                      onClick={() => onSwitchPlate(k)}
                      className={`min-h-[40px] px-3.5 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer touch-manipulation flex items-center gap-1 ${
                        plateMode === k
                          ? "btn-imperial"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <span>{lbl}</span>
                      {isRec && (
                        <span className="px-1.5 py-0.5 rounded text-xs leading-none pill-gold font-medium whitespace-nowrap">
                          推
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs leading-[1.75] text-[var(--text-muted)]">
                中州{plateLabel}
                {isAutoSelectedPlate && plateMode !== "heaven" ? "（已依刻分自動定盤）" : ""}
                {plateMode !== "heaven"
                  ? ` · 命宮 ${heavenZiWei.mingPalaceBranch} → ${ziwei.mingPalaceBranch} · 五行局 ${heavenZiWei.fiveElementsClass} → ${ziwei.fiveElementsClass}`
                  : ""}
                。{zhongzhouPlates.recommendationReason}（{zhongzhouPlates.yuanEraNote}）
              </p>
              {plateMode !== "heaven" && (
                <button
                  type="button"
                  onClick={() => onSwitchPlate("heaven")}
                  className="min-h-[40px] px-3 rounded-full btn-secondary text-xs font-medium cursor-pointer touch-manipulation"
                >
                  切回天盤
                </button>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--text-muted)]">跳到宮位</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {orderedQuickPalaces.map((pal) => {
                const isSel = pal.index === activeIdx;
                const isSF = sanFangSet.has(pal.index) && !isSel;
                return (
                  <button
                    key={pal.name}
                    type="button"
                    onClick={() => onSelectPalace(pal.index)}
                    className={`min-h-[40px] px-3 rounded-full text-xs font-medium cursor-pointer touch-manipulation flex items-center gap-1 border transition-colors ${
                      isSel
                        ? "btn-imperial border-transparent"
                        : isSF
                        ? "pill-indigo"
                        : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span>{shortPalaceLabel(pal.name)}</span>
                    {pal.isBodyPalace && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)] inline-block"
                        title="身宮"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[var(--text-muted)]">星曜密度</p>
              <div
                className="inline-flex rounded-full p-0.5 segmented-track text-xs"
                role="group"
                aria-label="星盤星曜顯示密度"
              >
                {(
                  [
                    ["compact", "精簡（推薦）"],
                    ["standard", "含雜曜"],
                    ["full", "全曜神煞"],
                  ] as const
                ).map(([mode, lbl]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onSetDensityMode(mode)}
                    className={`min-h-[40px] px-3 rounded-full font-medium cursor-pointer touch-manipulation transition-colors ${
                      densityMode === mode
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5 md:hidden">
              <p className="text-xs font-medium text-[var(--text-muted)]">盤面看法</p>
              <div className="inline-flex rounded-full p-0.5 surface-elevated text-xs border border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => onSetMobileView("grid")}
                  className={`min-h-[40px] min-w-[40px] px-2 rounded-full inline-flex items-center justify-center cursor-pointer touch-manipulation ${
                    mobileView === "grid"
                      ? "btn-imperial font-semibold"
                      : "text-[var(--text-muted)]"
                  }`}
                  aria-label="傳統方盤"
                >
                  <Grid2x2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSetMobileView("cards")}
                  className={`min-h-[40px] min-w-[40px] px-2 rounded-full inline-flex items-center justify-center cursor-pointer touch-manipulation ${
                    mobileView === "cards"
                      ? "btn-imperial font-semibold"
                      : "text-[var(--text-muted)]"
                  }`}
                  aria-label="卡片列表"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
              <Eye className="w-3 h-3" /> 星群聚焦
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {HIGHLIGHT_FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => onSetHighlightFilter(opt.key)}
                  className={`min-h-[40px] px-3 rounded-full font-medium border cursor-pointer touch-manipulation transition-colors ${
                    highlightFilter === opt.key
                      ? "btn-imperial border-transparent"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <InfoExplainer
            compact
            label="看盤要訣"
            title="「三代疊宮 × 分宮星曜語境 × 飛星四化」紫微看盤導覽"
            summary="點擊十二宮任一格，即時展開該宮專屬的「白話總結 × 主星與雙星化學 × 避雷直斷與飛星落宮 × 雜曜與神煞」。"
            details={[
              "盤面上方常駐「本命原局 / 大限疊宮 / 流年」切換與「飛星連線」開關；切到大限層還可滑選任一十年大限。",
              "點盤心格局名展開成格條件與實戰策論；點盤下「四化」任一顆直接跳轉落宮。",
              "下方「流年與流月運限」點選農曆流月時，盤面會同步亮出「月命」標記，方便對照三方四正。",
            ]}
          />
        </div>
      )}
    </div>
  );
}
