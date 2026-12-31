"use client";

import React, { useMemo, useState } from "react";
import type { BirthInput } from "@/lib/types";
import {
  calculateZiWeiStressHeatmap,
  type YearlyStressCell,
} from "@/lib/engines/ziweiStressHeatmapEngine";
import { Activity, AlertTriangle, ShieldCheck, Sparkles } from "lucide-react";

const TIER_META: Record<
  YearlyStressCell["tier"],
  {
    barColor: string;
    badgeClass: string;
    ringClass: string;
  }
> = {
  high: {
    barColor: "var(--accent-cinnabar)",
    badgeClass:
      "border-[var(--accent-cinnabar)]/45 text-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)]/10",
    ringClass: "border-[var(--accent-cinnabar)]",
  },
  watch: {
    barColor: "var(--accent-gold)",
    badgeClass:
      "border-[var(--accent-gold)]/50 text-[var(--accent-gold)] bg-[var(--accent-gold)]/10",
    ringClass: "border-[var(--accent-gold)]",
  },
  calm: {
    barColor: "var(--accent-brand)",
    badgeClass:
      "border-[var(--accent-brand)]/45 text-[var(--accent-brand)] bg-[var(--accent-brand)]/10",
    ringClass: "border-[var(--accent-brand)]",
  },
};

export function ZiWeiStressHeatmapSection({
  birthInput,
  targetYear,
}: {
  birthInput?: BirthInput;
  targetYear?: number;
}) {
  const [spanYears, setSpanYears] = useState<5 | 7>(5);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const report = useMemo(() => {
    if (!birthInput) return null;
    try {
      return calculateZiWeiStressHeatmap(birthInput, {
        startYear: targetYear,
        spanYears,
      });
    } catch {
      return null;
    }
  }, [birthInput, targetYear, spanYears]);

  if (!report || report.yearlyHeatmap.length === 0) return null;

  const activeCell =
    report.yearlyHeatmap.find((c) => c.year === selectedYear) ??
    report.yearlyHeatmap.find((c) => c.year === report.peakYear.year) ??
    report.yearlyHeatmap[0];

  const activeMeta = TIER_META[activeCell.tier];

  return (
    <section
      aria-label="紫微三忌重疊熱力圖與借星能量衰減診斷"
      className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-brand)]">
            <Activity className="w-3.5 h-3.5" aria-hidden="true" />
            <span>飛星四化壓力診斷・三忌重疊熱力圖</span>
          </div>
          <h3 className="font-serif-editorial text-lg text-[var(--text-main)]">
            {report.startYear}–{report.startYear + report.spanYears - 1} 流年三忌重疊與空宮借星衰減
          </h3>
          <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
            依本命忌、大限忌、流年忌三層重疊係數（高危 ≥ {report.thresholds.high}／預警 ≥{" "}
            {report.thresholds.watch}）量化各年壓力窗口，並標註空宮借星的能量折減係數。
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {([5, 7] as const).map((span) => (
            <button
              key={span}
              type="button"
              onClick={() => setSpanYears(span)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer touch-manipulation ${
                spanYears === span
                  ? "bg-[var(--accent-brand)] text-[var(--bg-page)] border-[var(--accent-brand)] font-medium"
                  : "bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-brand)]"
              }`}
            >
              {span} 年視窗
            </button>
          ))}
        </div>
      </div>

      {/* Peak vs Calmest Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setSelectedYear(report.peakYear.year)}
          className="text-left reading-well rounded-lg p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/60 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 text-[var(--accent-cinnabar)] font-medium">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>最高壓力窗口</span>
            </span>
            <span className="text-[var(--text-muted)]">
              係數 {report.peakYear.overlapIndex.toFixed(1)} · {report.peakYear.tierLabel}
            </span>
          </div>
          <p className="text-sm text-[var(--text-main)]">
            {report.peakYear.year}（{report.peakYear.yearlyStem}年・流年{report.peakYear.yearlyPalace}）
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedYear(report.calmestYear.year)}
          className="text-left reading-well rounded-lg p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 transition-colors space-y-1"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 text-[var(--accent-brand)] font-medium">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>最平穩推進年</span>
            </span>
            <span className="text-[var(--text-muted)]">
              係數 {report.calmestYear.overlapIndex.toFixed(1)} · {report.calmestYear.tierLabel}
            </span>
          </div>
          <p className="text-sm text-[var(--text-main)]">
            {report.calmestYear.year}（{report.calmestYear.yearlyStem}年・流年{report.calmestYear.yearlyPalace}）
          </p>
        </button>
      </div>

      {/* Multi-Year Stress Heatmap Grid */}
      <div
        className={`grid gap-2.5 ${
          spanYears === 7 ? "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7" : "grid-cols-2 sm:grid-cols-5"
        }`}
      >
        {report.yearlyHeatmap.map((cell) => {
          const meta = TIER_META[cell.tier];
          const isSelected = cell.year === activeCell.year;
          const pct = Math.min(100, Math.max(8, Math.round(cell.pressureScore)));

          return (
            <button
              key={cell.year}
              type="button"
              onClick={() => setSelectedYear(cell.year)}
              aria-pressed={isSelected}
              className={`text-left rounded-lg p-3 border transition-colors space-y-2 bg-[var(--bg-page)]/80 ${
                isSelected
                  ? `${meta.ringClass} ring-1 ring-inset`
                  : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-1">
                <span className="font-serif-editorial text-sm text-[var(--text-main)]">
                  {cell.year}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {cell.yearlyStem}年
                </span>
              </div>

              <div className="flex items-center justify-between gap-1 text-xs">
                <span className="text-[var(--text-secondary)] truncate">
                  {cell.yearlyPalace}
                </span>
                <span className="font-mono text-xs text-[var(--text-main)]">
                  {cell.overlapIndex.toFixed(1)}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-[var(--border-subtle)]/70 overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{ width: `${pct}%`, backgroundColor: meta.barColor }}
                />
              </div>

              <span
                className={`inline-block text-xs px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
              >
                {cell.tierLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Year Detail Card */}
      <div className="reading-well rounded-lg p-4 border border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <h4 className="font-serif-editorial text-base text-[var(--text-main)]">
              {activeCell.year}（{activeCell.yearlyStem}年）· 流年{activeCell.yearlyPalace}／大限
              {activeCell.decadalPalace}
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              本命化忌：{activeCell.natalJiStar} ｜ 流年化忌：{activeCell.yearlyJiStar} ｜ 壓力分數：
              {Math.round(activeCell.pressureScore)}／100
            </p>
          </div>
          <span
            className={`text-xs px-2.5 py-1 rounded-full border ${activeMeta.badgeClass}`}
          >
            重疊係數 {activeCell.overlapIndex.toFixed(1)} · {activeCell.tierLabel}
          </span>
        </div>

        {activeCell.triggers.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {activeCell.triggers.map((trigger, idx) => (
              <span
                key={idx}
                className="text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
              >
                {trigger}
              </span>
            ))}
          </div>
        )}

        <p className="text-[13.5px] leading-[1.8] text-[var(--text-secondary)]">
          {activeCell.actionNote}
        </p>
      </div>

      {/* Borrowed-Star Energy Decay Diagnostic */}
      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-brand)]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>空宮借星能量衰減診斷（常態 {report.thresholds.borrowedNormal.toFixed(2)}×／夾煞 {report.thresholds.borrowedWithSha.toFixed(2)}×）</span>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            {report.borrowedPalaces.length} 個空宮
          </span>
        </div>

        {report.borrowedPalaces.length === 0 ? (
          <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
            本盤十二宮皆有主星坐守，無須對宮借星，各宮主星皆維持 1.00× 完整本位能量。
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {report.borrowedPalaces.map((entry) => {
              const isShaDecay = entry.energyMultiplier <= report.thresholds.borrowedWithSha;
              return (
                <div
                  key={entry.palace}
                  className="reading-well rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial text-sm text-[var(--text-main)]">
                      {entry.palace}（借自{entry.borrowedFrom}）
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border ${
                        isShaDecay
                          ? TIER_META.high.badgeClass
                          : TIER_META.watch.badgeClass
                      }`}
                    >
                      {entry.energyMultiplier.toFixed(2)}× 能量
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    借入主星：{entry.borrowedStars.join("、") || "無"}
                    {entry.oppositeShaStars.length > 0
                      ? ` ｜ 對宮煞星：${entry.oppositeShaStars.join("、")}`
                      : " ｜ 對宮無六煞干擾"}
                  </p>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                    {entry.rationale}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
