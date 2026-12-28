"use client";

import React, { useMemo, useState } from "react";
import { Compass, Sparkles } from "lucide-react";
import { calculateZodiacalReleasingTimeline } from "@/lib/engines/astroDeepAnalysisEngine";

export function ZodiacalReleasingCard({
  spiritLongitude,
  fortuneLongitude,
  birthYear,
  targetYear,
}: {
  spiritLongitude: number;
  fortuneLongitude: number;
  birthYear: number;
  targetYear: number;
}) {
  const [lotType, setLotType] = useState<"spirit" | "fortune">("spirit");

  const timeline = useMemo(
    () =>
      calculateZodiacalReleasingTimeline({
        lotLongitude: lotType === "spirit" ? spiritLongitude : fortuneLongitude,
        birthYear,
        targetYear,
        lotType,
      }),
    [lotType, spiritLongitude, fortuneLongitude, birthYear, targetYear],
  );

  return (
    <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <h4 className="font-serif-editorial font-medium text-sm sm:text-base text-[var(--text-main)] flex items-center gap-2">
            <Compass className="w-4 h-4 tone-brand shrink-0" />
            希臘古典黃道解放運（Zodiacal Releasing · L1／L2 人生篇章）
          </h4>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            依瓦倫斯《占星選集・卷四》以「精神點（事業志業）」與「福點（現實資源）」起運，標示人生大章與角宮巔峰期。
          </p>
        </div>

        <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5">
          {(
            [
              ["spirit", "精神點・事業軸"],
              ["fortune", "福點・資源軸"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setLotType(key)}
              className={`min-h-[40px] px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                lotType === key ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Current L1 × L2 Active Chapter Spotlight */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="reading-well rounded-lg p-3.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
              當下 L1 人生大章：{timeline.currentL1.signZh}（{timeline.currentL1.rulerZh}主理）
            </span>
            <div className="flex items-center gap-1">
              {timeline.currentL1.isPeak && (
                <span className="pill-gold text-[length:var(--type-meta)] font-medium">角宮巔峰期</span>
              )}
              <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {timeline.currentL1.startYear}–{timeline.currentL1.endYear}
              </span>
            </div>
          </div>
          <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
            {lotType === "spirit"
              ? timeline.currentL1.canon.spiritChapterTheme
              : timeline.currentL1.canon.fortuneChapterTheme}
          </p>
          <p className="text-[length:var(--type-meta)] tone-brand font-medium">
            行動建議：{timeline.currentL1.canon.actionGuidance}
          </p>
        </div>

        <div className="reading-well rounded-lg p-3.5 space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-serif-editorial font-medium text-sm text-[var(--text-main)] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0" />
              當下 L2 流年副章：{timeline.currentL2.signZh}（{timeline.currentL2.rulerZh}）
            </span>
            <div className="flex items-center gap-1">
              {timeline.currentL2.isPeak && (
                <span className="pill-jade text-[length:var(--type-meta)] font-medium">高能見窗口</span>
              )}
              {timeline.currentL2.isLoosingOfBond && (
                <span className="pill-gold text-[length:var(--type-meta)] font-medium">解縛轉折 LB</span>
              )}
              <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {timeline.currentL2.startYear}–{timeline.currentL2.endYear}
              </span>
            </div>
          </div>
          <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
            {lotType === "spirit"
              ? timeline.currentL2.canon.spiritChapterTheme
              : timeline.currentL2.canon.fortuneChapterTheme}
          </p>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            起運星座：{timeline.startSignZh} · {timeline.currentL2.canon.citation}
          </p>
        </div>
      </div>

      {/* L1 Life Chapters Timeline Grid */}
      <div className="space-y-1.5">
        <div className="text-[length:var(--type-meta)] font-medium text-[var(--text-muted)]">
          一生 L1 大章節序（起運自 {timeline.startSignZh}，標記角宮巔峰章節）：
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {timeline.l1Chapters.slice(0, 6).map((ch) => (
            <div
              key={`${ch.signIndex}-${ch.startAge}`}
              className={`rounded-lg p-2.5 border text-xs space-y-0.5 ${
                ch.isCurrent
                  ? "surface-elevated border-[var(--accent-brand)] palace-active-glow"
                  : "surface-elevated border-[var(--border-subtle)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-serif-editorial font-medium text-[var(--text-main)]">{ch.signZh}</span>
                {ch.isPeak && <span className="text-[length:var(--type-meta)] tone-gold font-medium">巔峰</span>}
              </div>
              <div className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {ch.startAge}–{ch.endAge} 歲
              </div>
              <div className="font-mono text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                {ch.startYear}–{ch.endYear}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
