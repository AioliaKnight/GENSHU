"use client";

import React, { useEffect, useState } from "react";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { resolveSeasonalGreeting, type SeasonalGreetingResult } from "@/lib/seasonalGreetings";
import { composeMascotGreeting, type MascotGreeting } from "@/lib/mascotGreeting";
import { MascotStandingScene } from "@/components/common/MascotStandingScene";
import { MascotQInteraction } from "@/components/home/MascotQInteraction";

/**
 * 首頁主角：靈獸與節氣敘事。立繪場景圖與 Q 版互動徹底分開：
 * 立繪完整背景畫面在本卡主視覺區，Q 貼紙互動在下方獨立區塊；
 * 問候依日主喜用流日節氣時段與靈獸性格組句。
 * 品牌英文 GENSHU 單行主導（.brand-wordmark nowrap），中文輔助。
 */
export function MascotHeroCard({
  activeMascot,
  onSelectMascot,
  userName,
  xiYong,
  dayMasterGan,
  dayMasterElement,
  onOpenDaily,
  onOpenCompanion,
}: {
  activeMascot: MascotId;
  onSelectMascot: (id: MascotId) => void;
  userName?: string;
  xiYong?: string[] | null;
  dayMasterGan?: string | null;
  dayMasterElement?: string | null;
  onOpenDaily?: () => void;
  onOpenCompanion?: () => void;
}) {
  const [seasonal, setSeasonal] = useState<SeasonalGreetingResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSeasonal(resolveSeasonalGreeting(new Date()));
    setReady(true);
  }, []);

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
    <>
    <section
      aria-label="靈獸問候"
      data-season={seasonal?.entry.element}
      className="surface-card relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)]"
    >
      <div className="flex flex-col sm:grid sm:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-2.5 px-5 py-5 sm:px-7 sm:py-6">
          <p className="flex items-baseline gap-2 text-[11.5px] tracking-[0.18em] text-[var(--text-muted)]">
            <span className="brand-wordmark font-display-latin text-[13px] font-medium tracking-[0.22em] text-[var(--accent-brand)]">
              GENSHU
            </span>
            <span aria-hidden="true" className="h-px w-6 self-center bg-[var(--accent-gold)]/70" />
            <span className="whitespace-nowrap">{mascot.nameZh} · 書房靈獸</span>
          </p>
          <h2 className="type-title text-[var(--text-main)]">
            {greeting?.headline ?? `${userName ? `${userName}，` : ""}早安。`}
          </h2>
          {seasonal && greeting ? (
            <p className="text-[11.5px] tracking-[0.14em] text-[var(--accent-brand)]">
              {seasonal.daysUntil === 0
                ? seasonal.entry.name
                : seasonal.daysUntil > 0
                  ? `${seasonal.daysUntil} 天後 · ${seasonal.entry.name}`
                  : `昨天是${seasonal.entry.name}`}
              {" · "}{seasonal.dateLabel}
            </p>
          ) : null}
          {greeting?.paragraphs.map((p, i) => (
            <p
              key={i}
              className={
                p.startsWith("「")
                  ? "font-serif-editorial text-[15px] leading-[1.85] text-[var(--text-main)] sm:text-[16px]"
                  : "text-[13.5px] leading-[1.8] text-[var(--text-secondary)]"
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
          <div className="flex flex-wrap gap-2 pt-1">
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
          <div className="flex flex-nowrap gap-2 pt-0.5" role="group" aria-label="切換靈獸">
            {(Object.keys(GENSHU_MASCOT_TRIO) as MascotId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === activeMascot}
                onClick={() => onSelectMascot(id)}
                className={`museum-selectable min-h-[40px] whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs ${
                  id === activeMascot ? "is-selected" : "text-[var(--text-muted)]"
                }`}
              >
                {GENSHU_MASCOT_TRIO[id].nameZh}
              </button>
            ))}
          </div>
        </div>
        <MascotStandingScene mascot={mascot} className="order-first aspect-[4/5] w-full sm:order-none sm:aspect-auto sm:min-h-[420px]" />
      </div>
    </section>
    <div className="mt-4">
      <MascotQInteraction key={mascot.id} mascot={mascot} />
    </div>
    </>
  );
}
