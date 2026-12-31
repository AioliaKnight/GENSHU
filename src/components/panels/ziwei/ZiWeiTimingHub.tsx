"use client";

import React, { useState } from "react";
import { Activity, Calendar } from "lucide-react";
import type { BirthInput, ZiWeiResult } from "@/lib/types";
import type { ZiWeiMonthlySlot } from "@/lib/engines/ziweiHoroscopeEngine";
import { ZiWeiMonthlyHoroscopeCard } from "./ZiWeiMonthlyHoroscopeCard";
import { ZiWeiStressHeatmapSection } from "./ZiWeiStressHeatmapSection";

export function ZiWeiTimingHub({
  ziwei,
  birthInput,
  targetYear,
  gender,
  activeMonthNumber,
  onSelectPalace,
  onSelectMonthSlot,
}: {
  ziwei: ZiWeiResult;
  birthInput?: BirthInput;
  targetYear?: number;
  gender?: "male" | "female";
  activeMonthNumber?: number | null;
  onSelectPalace: (palaceIndex: number) => void;
  onSelectMonthSlot?: (slot: ZiWeiMonthlySlot | null) => void;
}) {
  const [view, setView] = useState<"monthly" | "heatmap">("monthly");

  return (
    <section className="space-y-3" aria-label="紫微流年與流月運限中心">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="space-y-0.5">
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
            流年與流月運限
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            點選農曆流月可同步標記上方盤面「月命」，或切換檢視多年三忌疊沖壓力熱力圖。
          </p>
        </div>
        <div
          role="tablist"
          aria-label="運限視角切換"
          className="inline-flex rounded-full p-0.5 segmented-track text-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "monthly"}
            onClick={() => setView("monthly")}
            className={`min-h-[40px] px-3.5 rounded-full font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-colors ${
              view === "monthly"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>流月運限與小限</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "heatmap"}
            onClick={() => setView("heatmap")}
            className={`min-h-[40px] px-3.5 rounded-full font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-colors ${
              view === "heatmap"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span>多年三忌熱力圖</span>
          </button>
        </div>
      </div>

      {view === "monthly" ? (
        <ZiWeiMonthlyHoroscopeCard
          ziwei={ziwei}
          gender={gender}
          activeMonthNumber={activeMonthNumber}
          onSelectPalace={onSelectPalace}
          onSelectMonthSlot={onSelectMonthSlot}
        />
      ) : (
        <ZiWeiStressHeatmapSection birthInput={birthInput} targetYear={targetYear} />
      )}
    </section>
  );
}
