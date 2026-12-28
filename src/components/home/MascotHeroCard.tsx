"use client";

import React, { useEffect, useState } from "react";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { resolveSeasonalGreeting, type SeasonalGreetingResult } from "@/lib/seasonalGreetings";
import { composeMascotGreeting, type MascotGreeting } from "@/lib/mascotGreeting";
import { GenshuHero } from "@/components/home/GenshuHero";

/**
 * 首頁主角：三獸同框 HERO 隨機池（不分靈獸切換）與節氣敘事。
 * HERO 已壓品牌 VI，下方不重複眉標；Q 版互動入口為「陪互動」鈕進陪伴閣，不另設陪伴卡；
 * 問候依日主喜用流日節氣時段與靈獸性格組句。
 * 品牌英文 GENSHU 單行主導（.brand-wordmark nowrap），中文輔助。
 */
export function MascotHeroCard({
  seasonal: seasonalProp,
  activeMascot,
  userName,
  xiYong,
  dayMasterGan,
  dayMasterElement,
  onOpenDaily,
  onOpenCompanion,
}: {
  seasonal?: SeasonalGreetingResult | null;
  activeMascot: MascotId;
  onSelectMascot: (id: MascotId) => void;
  userName?: string;
  xiYong?: string[] | null;
  dayMasterGan?: string | null;
  dayMasterElement?: string | null;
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

  return (
    <section
      aria-label="靈獸問候"
      data-season={seasonal?.entry.element}
      className="surface-card relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)] md:grid md:grid-cols-[minmax(320px,390px)_1fr] lg:grid-cols-[416px_1fr] md:items-stretch"
    >
      <div className="w-full md:border-r md:border-[var(--border-subtle)]/70">
        <GenshuHero seasonal={seasonal} />
      </div>
      <div className="flex flex-col justify-center">
        <div className="min-w-0 space-y-2.5 px-4 py-4 sm:px-7 sm:py-6 lg:px-8">
          <h2 className="type-title text-[var(--text-main)]">
            {greeting?.headline ?? `${userName ? `${userName}，` : ""}早安。`}
          </h2>
          {seasonal && greeting ? (
            <p className="text-[length:var(--type-meta)] tracking-[0.14em] text-[var(--accent-brand)]">
              {seasonal.dateLabel}
            </p>
          ) : null}
          {greeting?.paragraphs.map((p, i) => (
            <p
              key={i}
              className={
                p.startsWith("「")
                  ? "font-serif-editorial text-[15px] leading-[1.7] text-[var(--text-main)] sm:text-[16px] sm:leading-[1.85]"
                  : "text-[13.5px] leading-[1.65] text-[var(--text-secondary)] sm:leading-[1.8]"
              }
            >
              {p}
            </p>
          ))}
          {greeting?.lifeTip ? (
            <p className="text-[13.5px] leading-relaxed text-[var(--text-main)]">
              <span className="text-[var(--text-muted)]">今天的小事：</span>
              {greeting.lifeTip}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => (onOpenCompanion ? onOpenCompanion() : scrollTo("spirit-sanctuary"))}
              className="btn-tactile min-h-[44px] whitespace-nowrap rounded-full bg-[var(--accent-brand)] px-5 py-2.5 text-sm font-medium text-white"
            >
              陪{mascot.nameZh}互動
            </button>
            <button
              type="button"
              onClick={() => (onOpenDaily ? onOpenDaily() : scrollTo("daily-hub"))}
              className="btn-tactile min-h-[44px] whitespace-nowrap rounded-full border border-[var(--accent-brand)]/50 px-5 py-2.5 text-sm font-medium text-[var(--accent-brand)]"
            >
              看今日運勢
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
