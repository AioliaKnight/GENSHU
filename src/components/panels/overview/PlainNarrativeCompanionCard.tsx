"use client";

import React, { useState } from "react";
import type { PlainJargonTranslation, PlainLanguageDigest, ProThreeYearNode } from "@/lib/types";
import { SentenceUsedSet } from "@/lib/utils/dedupeNarrative";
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
  // 同句同頁只出現一次：底色句先佔位，今年三格重複句剔除
  const usedSentences = new SentenceUsedSet();
  usedSentences.claim(digest.oneLineWhoYouAre);
  const showFeeling = usedSentences.claim(digest.thisYearFeeling);
  const showTurning = usedSentences.claim(digest.thisYearTurningPoint);
  const showBestMove = usedSentences.claim(digest.thisYearBestMove);
  const dampingPct = Math.max(15, Math.min(100, Math.round(digest.pacingCalibration.dampingFactor * 100)));
  const peakNode =
    digest.peakTransitionYear ||
    (threeYearRoadmap.length > 0
      ? (() => {
          const top = [...threeYearRoadmap].sort(
            (a, b) => (b.eventActivationScore ?? b.kClose) - (a.eventActivationScore ?? a.kClose)
          )[0];
          return {
            year: top.year,
            ganZhi: top.ganZhi,
            score: top.eventActivationScore ?? top.kClose,
            badge: top.collisionBadge || top.posture,
            plainSummary: top.plainYearStory || top.actionFocus,
          };
        })()
      : undefined);

  return (
    <section
      aria-label="全盤白話導讀與節奏校準"
      className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="font-display-latin text-xs tracking-[0.18em] uppercase tone-brand">
            PLAIN-LANGUAGE READING &amp; PACING GUIDE
          </div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] flex items-center gap-2">
            <BookOpenText className="w-4 h-4 tone-brand shrink-0" />
            {displayName} 的 {targetYear} 白話摘要
          </h3>
          <p className="text-[11.5px] text-[var(--text-muted)]">
            把命盤專有名詞翻成聽得懂的日常節奏，不製造焦慮，只給清楚方向
          </p>
        </div>
        <span
          className={`tag-slip text-[11.5px] font-semibold self-start sm:self-center shrink-0 ${
            digest.pacingCalibration.isDamped ? "pill-gold" : "pill-jade"
          }`}
        >
          {digest.pacingCalibration.modeLabel}
        </span>
      </div>

      {/* 1. One-line Who You Are */}
      <div className="reading-well rounded-[3px] p-3.5 sm:p-4 space-y-1.5 border border-[var(--border-subtle)] border-l-3 border-l-[var(--accent-gold)]">
        <div className="text-[11.5px] font-bold tracking-wider uppercase tone-gold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          天生底色 · 視角：本命格局（八字子平）
        </div>
        <p className="text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-main)]/95">
          {digest.oneLineWhoYouAre}
        </p>
      </div>

      {/* 2. 3-Part Plain Narrative of Target Year */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <article className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-brand)] space-y-1.5">
          <div className="text-xs font-serif-editorial font-bold tone-brand flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            01 · 今年整體體感（視角：今年盤勢）
          </div>
          <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
            {showFeeling ? digest.thisYearFeeling : "（同上，不重複陳述）"}
          </p>
        </article>

        <article className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-cinnabar)] space-y-1.5">
          <div className="text-xs font-serif-editorial font-bold tone-cinnabar flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 shrink-0" />
            02 · 最容易有感的轉折點（視角：今年盤勢）
          </div>
          <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
            {showTurning ? digest.thisYearTurningPoint : "（同上，不重複陳述）"}
          </p>
        </article>

        <article className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-jade)] space-y-1.5">
          <div className="text-xs font-serif-editorial font-bold tone-jade flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            03 · 今年最划算的一件事（視角：今年盤勢）
          </div>
          <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
            {showBestMove ? digest.thisYearBestMove : "（同上，不重複陳述）"}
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
          <span className="font-mono text-[11.5px] font-bold tag-neutral">
            本命承載餘裕（證據） {dampingPct}%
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
        <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
          {digest.pacingCalibration.tierNote}
        </p>
      </div>

      {/* 4. Interactive Jargon-to-Plain-Language Translator */}
      {digest.jargonTranslations.length > 0 && activeJargon && (
        <div className="surface-elevated rounded-[3px] p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-serif-editorial font-bold text-[var(--text-main)]">
                本盤四大關鍵詞・白話翻譯對照
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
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
                    className={`px-2.5 py-1 rounded-[4px] text-[11.5px] font-semibold cursor-pointer transition-colors touch-manipulation ${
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

          <div className="surface-card rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-[13px] tone-brand">
                {activeJargon.label}
              </span>
              <span className="tag-neutral font-mono text-[11.5px]">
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

      {/* 5. Consolidated Peak Transition Year Spotlight (No duplicate 3-year grid; deep link to Strategy Roadmap) */}
      {peakNode && (
        <div className="surface-elevated rounded-[3px] px-3.5 py-3 border border-[var(--accent-gold)]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                近三年轉折高峰：{peakNode.year} {peakNode.ganZhi}
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded font-mono font-bold pill-gold">
                動能 {peakNode.score} · {peakNode.badge}
              </span>
              {peakNode.year === targetYear && (
                <span className="text-[11.5px] px-1.5 py-0.5 rounded pill-jade font-bold">
                  即為今年
                </span>
              )}
            </div>
            <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
              {peakNode.plainSummary}
            </p>
          </div>
          {onJumpStrategy && (
            <button
              type="button"
              onClick={onJumpStrategy}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] btn-secondary text-[11.5px] font-semibold cursor-pointer touch-manipulation shrink-0 self-start sm:self-center"
            >
              展開完整三年藍圖
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
