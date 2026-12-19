"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarPlus, Compass, Layers, Moon, Sparkles, Wand2 } from "lucide-react";
import { toast } from "sonner";
import {
  buildCelestial90DayIcs,
  computeLiveSkyCountdown,
  type LiveSkyCountdown,
} from "@/lib/utils/celestialIcsExporter";

export function HomeLiveSkyStrip() {
  const [sky, setSky] = useState<LiveSkyCountdown | null>(null);

  useEffect(() => {
    setSky(computeLiveSkyCountdown(new Date()));
  }, []);

  const handleDownloadIcs = () => {
    try {
      const { icsContent, eventCount, filename } = buildCelestial90DayIcs(new Date());
      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`已匯出未來 90 天天象與節氣行事曆（共 ${eventCount} 筆提醒），可直接匯入系統行事曆`);
    } catch {
      toast.error("行事曆檔案產生失敗，請稍後再試");
    }
  };

  return (
    <section
      aria-label="即時天象與 90 天節氣行事曆"
      className="surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-serif-editorial font-bold tone-gold">
              <Moon className="w-3.5 h-3.5" />
              即時月相與天象節拍
            </span>
            {sky ? (
              <>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-indigo font-bold">
                  {sky.phaseName}（{sky.illumPct}%）· 月亮在{sky.moonSign}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full surface-elevated text-[var(--text-secondary)] font-semibold">
                  距下回新月 {sky.nextNewMoon.daysUntil} 天（{sky.nextNewMoon.dateLabel}）
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full surface-elevated text-[var(--text-secondary)] font-semibold">
                  距下回滿月 {sky.nextFullMoon.daysUntil} 天（{sky.nextFullMoon.dateLabel}）
                </span>
              </>
            ) : (
              <span className="text-[11px] text-[var(--text-muted)]">正在推算即時月相與節氣…</span>
            )}
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
            無需開啟瀏覽器推播權限，亦可一鍵將未來 90 天新滿月與二十四節氣交接匯入 Apple／Google 原生行事曆提醒。
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="min-h-[38px] px-3.5 py-1.5 rounded-xl pill-gold border border-[var(--accent-gold)]/45 hover:opacity-90 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start md:self-center transition-opacity"
        >
          <CalendarPlus className="w-3.5 h-3.5" />
          <span>匯出 90 天天象 .ics</span>
        </button>
      </div>

      {/* Quick Direct Links to Newly Upgraded Studios */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-[var(--border-subtle)]/70">
        {[
          {
            href: "/overview",
            label: "今日定心儀軌",
            sub: "月相呼吸・30日日誌",
            icon: Sparkles,
            tone: "tone-gold",
          },
          {
            href: "/bazi",
            label: "八字五派審核",
            sub: "盲派做功・三層置信",
            icon: Layers,
            tone: "tone-brand",
          },
          {
            href: "/tarot",
            label: "塔羅實證牌陣",
            sub: "關係十字・榮格五點",
            icon: Wand2,
            tone: "tone-indigo",
          },
          {
            href: "/runes",
            label: "北歐古盧恩",
            sub: "九界陣・圓形擲石布",
            icon: Compass,
            tone: "tone-jade",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl surface-elevated px-3 py-2 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 transition-colors flex items-center gap-2.5 min-w-0"
            >
              <Icon className={`w-4 h-4 shrink-0 ${item.tone}`} />
              <div className="min-w-0">
                <div className="text-xs font-serif-editorial font-bold text-[var(--text-main)] truncate">
                  {item.label}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)] truncate">{item.sub}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
