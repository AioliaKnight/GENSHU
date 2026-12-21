"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { CANVAS_GOLD_ON_DARK } from "@/lib/palette";
import {
  resolveSeasonalGreeting,
  seasonalPersonalLine,
  type SeasonalGreetingResult,
} from "@/lib/seasonalGreetings";

/**
 * 首頁主角：靈獸放大出血＋問候整合＋節氣語錄由靈獸說＋互動入口明顯。
 * 不再把靈獸藏在分頁切換裡。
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
      className="celadon-ground relative overflow-hidden rounded-[24px] px-6 py-8 sm:px-10 sm:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-32 h-[420px] w-[420px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(223,199,154,0.34) 0%, rgba(223,199,154,0.10) 45%, transparent 70%)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute left-6 right-6 top-5 h-px sm:left-10 sm:right-10" style={{ background: "linear-gradient(90deg, rgba(223,199,154,0.65), transparent 72%)" }} />
      <div className="relative z-10 max-w-[62%] sm:max-w-[58%] space-y-3">
        <p className="text-[11.5px] tracking-[0.18em] celadon-ground-muted">
          {mascot.nameZh} · 書房靈獸
        </p>
        <h2 className="font-serif-editorial text-[22px] sm:text-[28px] leading-snug">
          {userName ? `${userName}，` : ""}{greeting}
        </h2>
        {seasonal ? (
          <div className="space-y-1.5">
            <p className="text-[11.5px] tracking-[0.14em] celadon-ground-muted">
              {seasonal.daysUntil === 0
                ? `今天是${seasonal.entry.name}`
                : seasonal.daysUntil > 0
                  ? `${seasonal.daysUntil} 天後 · ${seasonal.entry.name}`
                  : `昨天是${seasonal.entry.name}`}
              {" · "}{seasonal.dateLabel}
            </p>
            <p className="font-serif-editorial text-[17px] sm:text-lg leading-[1.9]">
              「{seasonal.entry.quote}」
            </p>
            <p className="text-[13px] leading-relaxed celadon-ground-muted">
              {seasonalPersonalLine(seasonal.entry, xiYong ?? null, userName)}
            </p>
            <p className="text-[13px] leading-relaxed">
              <span className="celadon-ground-muted">今天的小事：</span>
              {seasonal.entry.lifeTip}
            </p>
          </div>
        ) : (
          <p className="font-serif-editorial text-[15px] leading-relaxed">{mascot.signatureMotto}</p>
        )}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => scrollTo("spirit-sanctuary")}
            className="btn-tactile rounded-full px-5 py-2.5 text-sm font-medium" style={{ backgroundColor: CANVAS_GOLD_ON_DARK, color: "var(--text-main)" }}
          >
            陪{mascot.nameZh}互動
          </button>
          <button
            type="button"
            onClick={() => scrollTo("daily-hub")}
            className="btn-tactile rounded-full border border-white/50 px-5 py-2.5 text-sm font-medium text-white"
          >
            看今日運勢
          </button>
        </div>
        <div className="flex gap-2 pt-1" role="group" aria-label="切換靈獸">
          {(Object.keys(GENSHU_MASCOT_TRIO) as MascotId[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === activeMascot}
              onClick={() => onSelectMascot(id)}
              className={`museum-selectable rounded-full px-3 py-1 text-xs ${id === activeMascot ? "is-selected" : "celadon-ground-muted"}`}
            >
              {GENSHU_MASCOT_TRIO[id].nameZh}
            </button>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute -right-6 -bottom-8 w-[52%] max-w-[340px] sm:-right-2 sm:w-[44%]">
        <Image
          src={mascot.avatarSrc}
          alt={mascot.nameZh}
          width={640}
          height={640}
          priority
          className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.28)]"
        />
      </div>
    </section>
  );
}
