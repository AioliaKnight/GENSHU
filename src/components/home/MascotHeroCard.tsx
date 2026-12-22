"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import {
  resolveSeasonalGreeting,
  seasonalPersonalLine,
  type SeasonalGreetingResult,
} from "@/lib/seasonalGreetings";

/**
 * 首頁主角：靈獸與節氣語錄。宣紙底、青瓷拱門承載靈獸，
 * 文字與圖分欄不重疊；色塊只作拱門與細線，不整面塗滿。
 */
export function MascotHeroCard({
  activeMascot,
  onSelectMascot,
  userName,
  xiYong,
}: {
  activeMascot: MascotId;
  onSelectMascot: (id: MascotId) => void;
  userName?: string;
  xiYong?: string[] | null;
}) {
  const [seasonal, setSeasonal] = useState<SeasonalGreetingResult | null>(null);
  const [greeting, setGreeting] = useState("今天也一起慢慢看，慢慢生活。");

  useEffect(() => {
    setSeasonal(resolveSeasonalGreeting(new Date()));
    const h = new Date().getHours();
    setGreeting(
      h < 6 ? "夜深了，還沒睡的話，我陪你坐一下。"
        : h < 11 ? "早安。今天的節奏，我先替你看好了。"
        : h < 14 ? "午安。吃飽了嗎？下午慢慢來。"
        : h < 18 ? "下午好。累了就停一下，不用硬撐。"
        : "晚上好。今天辛苦了，剩下的交給日子。"
    );
  }, []);

  const mascot = GENSHU_MASCOT_TRIO[activeMascot];
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      aria-label="靈獸問候"
      className="surface-card relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)]"
    >
      <div className="grid grid-cols-[1fr_38%] sm:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-3 px-5 py-6 sm:px-8 sm:py-8">
          <p className="flex items-baseline gap-2 text-[11.5px] tracking-[0.18em] text-[var(--text-muted)]">
            <span className="brand-wordmark font-display-latin text-[13px] font-medium tracking-[0.22em] text-[var(--accent-brand)]">
              GENSHU
            </span>
            <span aria-hidden="true" className="h-px w-6 self-center bg-[var(--accent-gold)]/70" />
            <span className="whitespace-nowrap">{mascot.nameZh} · 書房靈獸</span>
          </p>
          <h2 className="font-serif-editorial text-[21px] leading-snug text-[var(--text-main)] sm:text-[27px]">
            {userName ? `${userName}，` : ""}{greeting}
          </h2>
          {seasonal ? (
            <div className="space-y-2">
              <p className="text-[11.5px] tracking-[0.14em] text-[var(--accent-brand)]">
                {seasonal.daysUntil === 0
                  ? `今天是${seasonal.entry.name}`
                  : seasonal.daysUntil > 0
                    ? `${seasonal.daysUntil} 天後 · ${seasonal.entry.name}`
                    : `昨天是${seasonal.entry.name}`}
                {" · "}{seasonal.dateLabel}
              </p>
              <p className="font-serif-editorial text-[16px] leading-[1.9] text-[var(--text-main)] sm:text-[17px]">
                「{seasonal.entry.quote}」
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                {seasonalPersonalLine(seasonal.entry, xiYong ?? null, userName)}
              </p>
              <p className="text-[13px] leading-relaxed text-[var(--text-main)]">
                <span className="text-[var(--text-muted)]">今天的小事：</span>
                {seasonal.entry.lifeTip}
              </p>
            </div>
          ) : (
            <p className="font-serif-editorial text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {mascot.signatureMotto}
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => scrollTo("spirit-sanctuary")}
              className="btn-tactile min-h-[44px] whitespace-nowrap rounded-full bg-[var(--accent-brand)] px-5 py-2.5 text-sm font-medium text-white"
            >
              陪{mascot.nameZh}互動
            </button>
            <button
              type="button"
              onClick={() => scrollTo("daily-hub")}
              className="btn-tactile min-h-[44px] whitespace-nowrap rounded-full border border-[var(--accent-brand)]/50 px-5 py-2.5 text-sm font-medium text-[var(--accent-brand)]"
            >
              看今日運勢
            </button>
          </div>
          <div className="flex flex-nowrap gap-2 pt-1" role="group" aria-label="切換靈獸">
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
        <div className="relative flex items-center justify-center overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-[86%] w-[128%] -translate-x-1/2 rounded-t-full opacity-90"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--accent-brand) 26%, transparent), color-mix(in srgb, var(--accent-brand) 52%, transparent))",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 h-[86%] w-[128%] -translate-x-1/2 rounded-t-full border border-[var(--accent-gold)]/45"
          />
          <Image
            src={mascot.avatarSrc}
            alt={mascot.nameZh}
            width={640}
            height={640}
            priority
            className="relative z-10 h-auto w-[150%] max-w-none shrink-0 object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.20)]"
          />
        </div>
      </div>
    </section>
  );
}
