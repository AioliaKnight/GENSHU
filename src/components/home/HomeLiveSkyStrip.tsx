"use client";

import React, { useEffect, useState } from "react";
import { CalendarPlus, Moon } from "lucide-react";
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
      className="surface-card rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 border border-[var(--border-subtle)]"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-serif-editorial font-semibold tone-gold">
              <Moon className="w-3.5 h-3.5" />
              即時月相節拍
            </span>
            {sky ? (
              <>
                <span className="text-xs px-2.5 py-0.5 rounded-lg pill-indigo font-semibold tabular-metrics">
                  {sky.phaseName} {sky.illumPct}% · 月亮在{sky.moonSign}
                </span>
                <span className="meta-dot-strip">
                  <span>新月倒數 {sky.nextNewMoon.daysUntil} 天（{sky.nextNewMoon.dateLabel}）</span>
                  <span>滿月倒數 {sky.nextFullMoon.daysUntil} 天（{sky.nextFullMoon.dateLabel}）</span>
                </span>
              </>
            ) : (
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">正在推算即時月相與節氣…</span>
            )}
          </div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            一鍵將未來 90 天新滿月與二十四節氣交接匯入 Apple／Google 原生行事曆提醒。
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="min-h-[40px] px-3.5 py-1.5 rounded-xl pill-gold border border-[var(--accent-gold)]/45 hover:opacity-90 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start md:self-center transition-opacity"
        >
          <CalendarPlus className="w-3.5 h-3.5" />
          <span>匯出 90 天天象 .ics</span>
        </button>
      </div>
    </section>
  );
}
