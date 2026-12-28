"use client";

import React from "react";
import { CalendarRange, Compass, Flame, Orbit, Sparkles, Sun } from "lucide-react";
import type { CompatibilityResult, ElementName } from "@/lib/types";

const ELEMENTS_ORDER: ElementName[] = ["木", "火", "土", "金", "水"];

const ELEMENT_BAR_STYLE: Record<ElementName, string> = {
  木: "bg-[var(--wuxing-wood)]",
  火: "bg-[var(--wuxing-fire)]",
  土: "bg-[var(--wuxing-earth)]",
  金: "bg-[var(--wuxing-metal)]",
  水: "bg-[var(--wuxing-water)]",
};

function phaseBadgeClass(
  phase: NonNullable<CompatibilityResult["sharedAnnualForecast"]>["years"][number]["phase"]
): string {
  if (phase === "雙雙順風期") return "pill-jade";
  if (phase === "一攻一守互補期") return "pill-gold";
  if (phase === "共同承壓磨合期") return "pill-cinnabar";
  return "pill-indigo";
}

export function SharedForecastAndCompositeSection({
  compat,
  labelA,
  labelB,
}: {
  compat: CompatibilityResult;
  labelA: string;
  labelB: string;
}) {
  const forecast = compat.sharedAnnualForecast;
  const composite = compat.compositeProfile;

  if (!forecast && !composite) {
    return (
      <div className="surface-elevated rounded-lg p-4 text-xs text-[var(--text-muted)] border border-[var(--border-subtle)]">
        請重新點擊「開始三脈深度合盤」以產生最新三年共運雷達與組合中點盤分析。
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* 1. 3-Year Shared Annual Transit & Dual-Luck Synchrony */}
      {forecast && (
        <section className="surface-elevated rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CalendarRange className="w-4 h-4 tone-gold shrink-0" />
                <h5 className="font-serif-editorial font-medium text-sm sm:text-base text-[var(--text-main)]">
                  未來三年雙人共運雷達（{forecast.baseYear}–{forecast.baseYear + 2}）
                </h5>
                <span className="text-xs px-2 py-0.5 rounded-md pill-gold font-medium">
                  黃金推進年：{forecast.bestWindowYear}
                </span>
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                {forecast.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {forecast.years.map((yr) => {
              const isBest = yr.year === forecast.bestWindowYear;
              return (
                <article
                  key={yr.year}
                  className={`surface-card rounded-lg p-3.5 space-y-3 border ${
                    isBest ? "border-[var(--accent-gold)]" : "border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-sm font-medium text-[var(--text-main)]">
                        {yr.year} {yr.ganZhi}年
                      </span>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-[var(--bg-reading-well)] text-[var(--text-muted)]">
                        {yr.yearElement}年
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${phaseBadgeClass(yr.phase)}`}>
                      {yr.phase}
                    </span>
                  </div>

                  {/* Dual Progress Meters */}
                  <div className="space-y-2 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--text-secondary)] truncate">
                          {labelA}（{yr.aTag}）
                        </span>
                        <span className="font-mono font-medium text-[var(--text-main)] shrink-0">
                          {yr.aScore}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bar-track overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent-gold)]"
                          style={{ width: `${yr.aScore}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--text-secondary)] truncate">
                          {labelB}（{yr.bTag}）
                        </span>
                        <span className="font-mono font-medium text-[var(--text-main)] shrink-0">
                          {yr.bScore}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bar-track overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent-jade)]"
                          style={{ width: `${yr.bScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 border-t border-[var(--border-subtle)]">
                    <span className="text-[var(--text-muted)]">雙人共運同步度</span>
                    <span className="font-mono font-medium tone-gold">{yr.synchronyScore} / 100</span>
                  </div>

                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    {yr.milestoneGuidance}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. Western Midpoint Composite Core + Joint 5-Element Lucky Remedy */}
      {composite && (
        <section className="surface-elevated rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Orbit className="w-4 h-4 tone-indigo shrink-0" />
              <h5 className="font-serif-editorial font-medium text-sm sm:text-base text-[var(--text-main)]">
                雙人組合中點盤（Composite）× 共同開運五行
              </h5>
              <span className="text-xs px-2 py-0.5 rounded-md pill-jade font-medium">
                共同開運元素：{composite.sharedLuckyElement}行
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              以黃道中點法計算「這段關係本身」的太陽、月亮與金星氣質，並結合兩人八字總五行找出最能同步帶旺的共同調候元素。
            </p>
          </div>

          {/* Composite Sun / Moon / Venus 3-Card Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-medium tone-gold">
                  <Sun className="w-3.5 h-3.5" />
                  組合太陽（對外氣場）
                </span>
                <span className="px-2 py-0.5 rounded pill-gold font-medium">
                  {composite.compositeSunSign}
                </span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {composite.compositeSunTheme}
              </p>
            </div>

            <div className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-medium tone-indigo">
                  <Sparkles className="w-3.5 h-3.5" />
                  組合月亮（私下依附）
                </span>
                <span className="px-2 py-0.5 rounded pill-indigo font-medium">
                  {composite.compositeMoonSign}
                </span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {composite.compositeMoonTheme}
              </p>
            </div>

            <div className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-medium tone-cinnabar">
                  <Flame className="w-3.5 h-3.5" />
                  組合金星（愛與相處）
                </span>
                <span className="px-2 py-0.5 rounded pill-cinnabar font-medium">
                  {composite.compositeVenusSign}
                </span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {composite.compositeVenusTheme}
              </p>
            </div>
          </div>

          {/* Joint 5-Element Balance & Shared Lucky Remedy Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
            <div className="lg:col-span-5 surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2.5">
              <div className="font-medium text-[var(--text-main)]">雙人合計五行分布</div>
              <div className="space-y-2">
                {ELEMENTS_ORDER.map((el) => {
                  const pct = composite.jointElements[el] ?? 0;
                  const isLucky = el === composite.sharedLuckyElement;
                  return (
                    <div key={el} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <span className="font-medium text-[var(--text-main)]">{el}行</span>
                          {isLucky && (
                            <span className="px-1.5 py-0.5 rounded pill-jade text-xs">
                              共同開運
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-[var(--text-muted)]">{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bar-track overflow-hidden">
                        <div
                          className={`h-full rounded-full ${ELEMENT_BAR_STYLE[el]}`}
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center gap-1.5 font-medium tone-jade">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>雙人專屬「{composite.sharedLuckyElement}行」開運共修建議</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {composite.sharedLuckyReason}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-0.5">
                  <div className="text-[var(--text-muted)]">約會／空間開運配色</div>
                  <div className="font-medium text-[var(--text-main)]">
                    {composite.sharedLuckyPalette}
                  </div>
                </div>
                <div className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-0.5">
                  <div className="text-[var(--text-muted)]">共同有利方位</div>
                  <div className="font-medium text-[var(--text-main)]">
                    {composite.sharedLuckyDirection}
                  </div>
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-0.5">
                <div className="text-[var(--text-muted)]">最能升溫默契的共同儀式</div>
                <div className="text-[var(--text-main)] leading-relaxed">
                  {composite.sharedLuckyActivity}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
