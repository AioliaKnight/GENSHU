"use client";

import React, { useState } from "react";
import type { RealLifeCalibrationReport } from "@/lib/types";
import {
  Activity,
  Compass,
  HeartHandshake,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

interface RealLifeCalibrationCardProps {
  report: RealLifeCalibrationReport;
}

type CalibrationView = "events" | "marriageOrigin" | "stress";

export function RealLifeCalibrationCard({ report }: RealLifeCalibrationCardProps) {
  const [view, setView] = useState<CalibrationView>("events");

  return (
    <section
      aria-label="寫實人生校準與流年事件領域分析"
      className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]"
    >
      {/* Header + 3-Tab Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="font-display-latin text-[10.5px] tracking-[0.18em] uppercase tone-gold">
            REAL-LIFE CALIBRATION &amp; DOMAIN TRIGGERS
          </div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] flex items-center gap-2">
            <Compass className="w-4 h-4 tone-brand shrink-0" />
            {report.targetYear}（{report.annualGanZhi}）寫實事件領域 × 感情早年校準
          </h3>
        </div>

        <div className="inline-flex flex-wrap p-1 rounded-xl segmented-track text-xs self-start lg:self-center shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setView("events")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
              view === "events"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            今年有感領域
          </button>
          <button
            type="button"
            onClick={() => setView("marriageOrigin")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
              view === "marriageOrigin"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            感情四型與早年
          </button>
          <button
            type="button"
            onClick={() => setView("stress")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
              view === "stress"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            身心偏枯提醒
          </button>
        </div>
      </div>

      {/* VIEW 1: Event-Given-Year Ranked Real-Life Domains */}
      {view === "events" && (
        <div className="space-y-3">
          <div
            className={`reading-well rounded-xl px-3.5 py-2.5 border text-[12px] leading-[1.78] ${
              report.isCalmBaselineYear
                ? "border-[var(--accent-jade)]/40 text-[var(--text-secondary)]"
                : "border-[var(--accent-gold)]/40 text-[var(--text-secondary)]"
            }`}
          >
            <strong className="font-serif-editorial font-semibold text-[var(--text-main)] mr-1.5">
              {report.isCalmBaselineYear ? "平淡現實校準：" : "重點引動校準："}
            </strong>
            {report.antiDramaNote}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {report.topTriggeredDomains.map((dom, idx) => (
              <article
                key={dom.key}
                className={`surface-elevated rounded-xl p-3.5 border space-y-2 ${
                  idx === 0 ? "border-[var(--accent-gold)]" : "border-[var(--border-subtle)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                    {idx + 1}. {dom.label}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold shrink-0 ${
                      dom.level === "高度有感"
                        ? "pill-cinnabar"
                        : dom.level === "中度牽動"
                        ? "pill-gold"
                        : "tag-neutral"
                    }`}
                  >
                    {dom.level} {dom.score}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bar-track overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${dom.score}%`,
                      backgroundColor:
                        dom.level === "高度有感"
                          ? "var(--accent-cinnabar)"
                          : dom.level === "中度牽動"
                          ? "var(--accent-gold)"
                          : "var(--accent-brand)",
                    }}
                  />
                </div>
                <p className="text-[12.5px] leading-[1.78] text-[var(--text-main)]/92">
                  <strong className="font-semibold text-[var(--text-main)]">生活現象：</strong>
                  {dom.phenomenon}
                </p>
                <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                  <strong className="font-semibold text-[var(--text-secondary)]">觸發原因：</strong>
                  {dom.trigger}
                </p>
                <p className="text-[12px] leading-[1.72] text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)]">
                  <strong className="font-semibold tone-jade">避坑／加分：</strong>
                  {dom.action}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: 4-Quadrant Marriage Reality + Early-Life Origin & Learning */}
      {view === "marriageOrigin" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {/* Marriage 4-Quadrant Card */}
          <article className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 tone-brand shrink-0" />
                感情結構定型：{report.marriageReality.quadrant}
              </span>
              <span
                className={`text-[10.5px] px-2 py-0.5 rounded font-mono font-bold ${
                  report.marriageReality.tensionScore >= 4
                    ? "pill-cinnabar"
                    : report.marriageReality.tensionScore >= 2
                    ? "pill-gold"
                    : "pill-jade"
                }`}
              >
                張力 {report.marriageReality.tensionScore}/7
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {report.marriageReality.basisTags.map((tag) => (
                <span key={tag} className="tag-neutral text-[10.5px]">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
              {report.marriageReality.realitySummary}
            </p>
            <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">
              <strong className="font-semibold tone-cinnabar">現實盲點：</strong>
              {report.marriageReality.keyPitfall}
            </p>
            <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)]">
              <strong className="font-semibold tone-jade">經營建議：</strong>
              {report.marriageReality.bestAction}
            </p>
          </article>

          {/* Early-Life Origin & Learning Card */}
          <article className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 tone-gold shrink-0" />
                早年環境與學習風格
              </span>
              <span className="tag-slip pill-gold text-[10.5px] font-semibold">
                {report.earlyOrigin.originSupportLevel}
              </span>
            </div>
            <div className="text-[11px] font-mono text-[var(--text-muted)]">
              {report.earlyOrigin.earlyDaYunSummary}
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
              <strong className="font-semibold text-[var(--text-main)]">
                學習模式（{report.earlyOrigin.learningTag}）：
              </strong>
              {report.earlyOrigin.learningPlainSummary}
            </p>
            <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-main)]">原生托底感：</strong>
              {report.earlyOrigin.originPlainSummary}
            </p>
            <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)]">
              {report.earlyOrigin.familyStarNote}
            </p>
          </article>
        </div>
      )}

      {/* VIEW 3: Five-Element Imbalance x Transit Trigger Stress Alert */}
      {view === "stress" && (
        <div className="space-y-3">
          <div
            className={`editorial-callout space-y-2 ${
              report.elementStress.stressLevel === "高"
                ? "callout-cinnabar"
                : report.elementStress.stressLevel === "中"
                ? "callout-gold"
                : "callout-jade"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                五行偏枯 × 流年引動負荷評估：{report.elementStress.stressLevel}
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                <span className="tag-neutral">最旺 {report.elementStress.dominantElement}</span>
                <span className="tag-neutral">最弱 {report.elementStress.weakestElement}</span>
              </div>
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
              <strong className="font-semibold text-[var(--text-main)]">觸發訊號：</strong>
              {report.elementStress.triggerSummary}
            </p>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)]">
              <strong className="font-semibold tone-brand">節律調整建議：</strong>
              {report.elementStress.wellnessPlainAdvice}
            </p>
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
              {report.elementStress.boundaryNote}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
