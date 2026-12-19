"use client";

import React, { useState } from "react";
import type { PlainJargonTranslation, PlainLanguageDigest, ProThreeYearNode } from "@/lib/types";
import {
  Activity,
  ArrowRight,
  BookOpenText,
  Compass,
  Gauge,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface PlainNarrativeCompanionCardProps {
  digest: PlainLanguageDigest;
  threeYearRoadmap?: ProThreeYearNode[];
  targetYear: number;
  userName: string;
  onJumpStrategy?: () => void;
}

export function PlainNarrativeCompanionCard({
  digest,
  threeYearRoadmap = [],
  targetYear,
  userName,
  onJumpStrategy,
}: PlainNarrativeCompanionCardProps) {
  const [activeJargonKey, setActiveJargonKey] = useState<PlainJargonTranslation["key"]>("dayMaster");
  const activeJargon =
    digest.jargonTranslations.find((item) => item.key === activeJargonKey) ||
    digest.jargonTranslations[0];
  const displayName = userName?.trim() || "緣主";
  const dampingPct = Math.max(15, Math.min(100, Math.round(digest.pacingCalibration.dampingFactor * 100)));

  return (
    <section
      aria-label="全盤白話導讀與節奏校準"
      className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="font-display-latin text-[10.5px] tracking-[0.18em] uppercase tone-brand">
            PLAIN-LANGUAGE READING &amp; PACING GUIDE
          </div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] flex items-center gap-2">
            <BookOpenText className="w-4 h-4 tone-brand shrink-0" />
            {displayName} 的 {targetYear} 白話總覽（零術語 30 秒看懂）
          </h3>
        </div>
        <span
          className={`tag-slip text-[11px] font-semibold self-start sm:self-center shrink-0 ${
            digest.pacingCalibration.isDamped ? "pill-gold" : "pill-jade"
          }`}
        >
          {digest.pacingCalibration.modeLabel}
        </span>
      </div>

      {/* 1. One-line Who You Are */}
      <div className="reading-well rounded-xl p-3.5 sm:p-4 space-y-1.5 border border-[var(--border-subtle)] border-l-3 border-l-[var(--accent-gold)]">
        <div className="text-[11px] font-bold tracking-wider uppercase tone-gold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          一句話看懂你的天生底色
        </div>
        <p className="text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-main)]/95">
          {digest.oneLineWhoYouAre}
        </p>
      </div>

      {/* 2. 3-Part Plain Narrative of Target Year */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <article className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-brand)] space-y-1.5">
          <div className="text-xs font-serif-editorial font-bold tone-brand flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            01 · 今年整體體感
          </div>
          <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
            {digest.thisYearFeeling}
          </p>
        </article>

        <article className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-cinnabar)] space-y-1.5">
          <div className="text-xs font-serif-editorial font-bold tone-cinnabar flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 shrink-0" />
            02 · 最容易有感的轉折點
          </div>
          <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
            {digest.thisYearTurningPoint}
          </p>
        </article>

        <article className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-jade)] space-y-1.5">
          <div className="text-xs font-serif-editorial font-bold tone-jade flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            03 · 今年最划算的一件事
          </div>
          <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
            {digest.thisYearBestMove}
          </p>
        </article>
      </div>

      {/* 3. Pacing Calibration (Day-Master Pressure Damping in Plain Language) */}
      <div
        className={`editorial-callout space-y-2 ${
          digest.pacingCalibration.isDamped ? "callout-gold" : "callout-jade"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-serif-editorial font-bold text-xs sm:text-[13px] text-[var(--text-main)] flex items-center gap-1.5">
            {digest.pacingCalibration.isDamped ? (
              <Gauge className="w-3.5 h-3.5 tone-gold shrink-0" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0" />
            )}
            節奏校準：{digest.pacingCalibration.headline}
          </div>
          <span className="font-mono text-[11px] font-bold tag-neutral">
            承載係數 {dampingPct}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bar-track overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${dampingPct}%`,
              backgroundColor: digest.pacingCalibration.isDamped
                ? "var(--accent-gold)"
                : "var(--accent-jade)",
            }}
          />
        </div>
        <p className="text-[12.5px] sm:text-[13px] leading-[1.82] text-[var(--text-main)]/92">
          {digest.pacingCalibration.plainAdvice}
        </p>
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          {digest.pacingCalibration.tierNote}
        </p>
      </div>

      {/* 4. Interactive Jargon-to-Plain-Language Translator */}
      {digest.jargonTranslations.length > 0 && activeJargon && (
        <div className="surface-elevated rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-serif-editorial font-bold text-[var(--text-main)]">
                本盤四大關鍵詞・白話翻譯對照
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                點選任一項目，直接把盤面專有名詞翻譯成日常白話與做法
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {digest.jargonTranslations.map((item) => {
                const isActive = item.key === activeJargon.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveJargonKey(item.key)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors touch-manipulation ${
                      isActive
                        ? "btn-imperial"
                        : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {item.label.split("（")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-[13px] tone-brand">
                {activeJargon.label}
              </span>
              <span className="tag-neutral font-mono text-[11px]">
                你的盤面：{activeJargon.yourChartValue}
              </span>
            </div>
            <p className="text-[13px] leading-[1.82] text-[var(--text-main)]/92">
              <strong className="font-semibold text-[var(--text-main)]">白話意思：</strong>
              {activeJargon.plainMeaning}
            </p>
            <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
              <strong className="font-semibold tone-jade">生活怎麼用：</strong>
              {activeJargon.dailyTip}
            </p>
          </div>
        </div>
      )}

      {/* 5. Compact 3-Year Turning Point Radar Strip */}
      {threeYearRoadmap.length > 0 && (
        <div className="surface-elevated rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-serif-editorial font-bold text-[var(--text-main)]">
                近三年轉折強度雷達（哪一年最容易有大事／換軌）
              </div>
              <p className="text-[11px] text-[var(--text-muted)]">
                依流年與原局逐柱碰撞強度排序，分數越高代表事件動能越明顯
              </p>
            </div>
            {onJumpStrategy && (
              <button
                type="button"
                onClick={onJumpStrategy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg btn-secondary text-[11px] font-semibold cursor-pointer touch-manipulation"
              >
                看完整三年藍圖
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {threeYearRoadmap.map((yr) => {
              const isPeak = digest.peakTransitionYear?.year === yr.year;
              const isCurrent = yr.year === targetYear;
              const actScore = yr.eventActivationScore ?? yr.kClose;
              return (
                <div
                  key={yr.year}
                  className={`surface-card rounded-xl p-3 border space-y-1.5 ${
                    isPeak
                      ? "border-[var(--accent-gold)]"
                      : isCurrent
                      ? "border-[var(--accent-brand)]/50"
                      : "border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)] flex items-center gap-1.5">
                      <span>
                        {yr.year} {yr.ganZhi}
                      </span>
                      {isCurrent && (
                        <span className="text-[9.5px] px-1.5 py-0.2 rounded pill-jade font-sans font-bold">
                          今年
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                        isPeak ? "pill-gold" : "tag-neutral"
                      }`}
                    >
                      {isPeak ? `轉折高峰 ${actScore}` : `動能 ${actScore}`}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${actScore}%`,
                        backgroundColor: isPeak ? "var(--accent-gold)" : "var(--accent-brand)",
                      }}
                    />
                  </div>
                  <div className="text-[10.5px] font-semibold tone-brand">
                    {yr.collisionBadge || yr.posture}
                  </div>
                  <p className="text-[11.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {yr.plainYearStory || yr.actionFocus}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
