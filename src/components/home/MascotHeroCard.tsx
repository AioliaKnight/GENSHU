"use client";

import React, { useEffect, useState } from "react";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { resolveSeasonalGreeting, type SeasonalGreetingResult } from "@/lib/seasonalGreetings";
import { composeMascotGreeting, type MascotGreeting } from "@/lib/mascotGreeting";
import { GenshuHero } from "@/components/home/GenshuHero";

/**
 * 首頁主角：原封維持 0e06892 的三獸同框 4:5 立繪與問候卡片比例，
 * 並優化右側閱讀層次、時辰眉標、生活小事引導條與語義 h1。
 */
export function MascotHeroCard({
  seasonal: seasonalProp,
  activeMascot,
  userName,
  xiYong,
  dayMasterGan,
  dayMasterElement,
  shichenLabel,
  lunarDateLabel,
  dayGanZhi,
  halo,
  onOpenDaily,
  onOpenCompanion,
}: {
  seasonal?: SeasonalGreetingResult | null;
  activeMascot: MascotId;
  onSelectMascot?: (id: MascotId) => void;
  userName?: string;
  xiYong?: string[] | null;
  dayMasterGan?: string | null;
  dayMasterElement?: string | null;
  shichenLabel?: string;
  lunarDateLabel?: string;
  dayGanZhi?: string;
  halo?: React.ReactNode;
  onOpenDaily?: () => void;
  onOpenCompanion?: () => void;
}) {
  const [ownSeasonal, setOwnSeasonal] = useState<SeasonalGreetingResult | null>(null);
  const [ready, setReady] = useState(false);
  // 首頁由 useHomeGreeting 共用傳入；獨立使用時才自己算。
  const seasonal = seasonalProp !== undefined ? seasonalProp : ownSeasonal;

  useEffect(() => {
    if (seasonalProp === undefined) setOwnSeasonal(resolveSeasonalGreeting(new Date()));
    setReady(true);
  }, [seasonalProp]);

  const mascot = GENSHU_MASCOT_TRIO[activeMascot];
  const greeting: MascotGreeting | null = ready
    ? composeMascotGreeting({
        mascotId: activeMascot,
        userName,
        dayMasterGan,
        dayMasterElement,
        xiYong,
        seasonal,
      })
    : null;
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const dateLine =
    seasonal?.dateLabel ||
    (lunarDateLabel && dayGanZhi ? `${lunarDateLabel} · ${dayGanZhi}日` : lunarDateLabel || "");

  return (
    <section
      aria-label="靈獸問候"
      data-season={seasonal?.entry.element}
      className="surface-card relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)] md:grid md:grid-cols-[minmax(320px,390px)_1fr] lg:grid-cols-[416px_1fr] md:items-stretch"
    >
      <div className="w-full md:border-r md:border-[var(--border-subtle)]/70">
        <GenshuHero seasonal={seasonal} />
      </div>

      <div className="relative flex flex-col justify-center overflow-hidden">
        {halo}

        <div className="relative z-10 min-w-0 space-y-3.5 px-5 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
          {/* Eyebrow metadata row */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs">
            {shichenLabel && (
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-medium shrink-0">
                {shichenLabel}
              </span>
            )}
            {dateLine && (
              <span className="font-mono tracking-[0.06em] text-[var(--text-muted)] tabular-nums">
                {dateLine}
              </span>
            )}
            <span className="text-[var(--text-muted)] sm:ml-auto">
              由 {mascot.nameZh} 陪伴
            </span>
          </div>

          {/* Primary greeting heading */}
          <h1 className="font-serif-editorial text-2xl sm:text-[28px] font-medium tracking-[0.02em] text-[var(--text-main)] leading-snug">
            {greeting?.headline ?? `${userName ? `${userName}，` : ""}早安。`}
          </h1>

          {/* Warm editorial paragraphs */}
          {greeting?.paragraphs && greeting.paragraphs.length > 0 && (
            <div className="space-y-2">
              {greeting.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    p.startsWith("「")
                      ? "font-serif-editorial text-[15px] leading-[1.82] text-[var(--text-main)] sm:text-[16px]"
                      : "text-[13.5px] sm:text-sm leading-[1.82] text-[var(--text-secondary)]"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          )}

          {/* Warm life-tip accent bar */}
          {greeting?.lifeTip ? (
            <div className="rounded-lg bg-[var(--bg-card-elevated)]/75 border-l-2 border-l-[var(--accent-gold)]/70 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[var(--text-main)]">
              <span className="text-[var(--accent-gold)] font-medium mr-1">今天的小事：</span>
              <span>{greeting.lifeTip}</span>
            </div>
          ) : null}

          {/* Two signature tactile pill actions */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => (onOpenDaily ? onOpenDaily() : scrollTo("daily-hub"))}
              className="btn-tactile min-h-[44px] whitespace-nowrap rounded-full bg-[var(--accent-brand)] px-5 py-2.5 text-sm font-medium text-white cursor-pointer touch-manipulation"
            >
              看今日運勢
            </button>
            <button
              type="button"
              onClick={() => (onOpenCompanion ? onOpenCompanion() : scrollTo("spirit-sanctuary"))}
              className="btn-tactile min-h-[44px] whitespace-nowrap rounded-full border border-[var(--accent-brand)]/45 px-5 py-2.5 text-sm font-medium text-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)]/50 transition-colors cursor-pointer touch-manipulation"
            >
              陪{mascot.nameZh}互動
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
