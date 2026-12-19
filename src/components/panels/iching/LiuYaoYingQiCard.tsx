"use client";

import React, { useMemo } from "react";
import { CalendarClock, Sparkles } from "lucide-react";
import type { LiuYaoResult } from "@/lib/types";
import { calculateLiuYaoYingQi } from "@/lib/engines/liuyaoEngine";

export function LiuYaoYingQiCard({ result }: { result: LiuYaoResult }) {
  const yingQi = useMemo(() => calculateLiuYaoYingQi(result), [result]);

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3 border border-[var(--border-subtle)]">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="space-y-0.5">
          <h4 className="text-xs sm:text-sm font-serif-editorial font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4 tone-gold" />
            《增刪卜易》未來 30 日應期公曆推演
          </h4>
          <p className="text-[11.5px] text-[var(--text-muted)]">{yingQi.summary}</p>
        </div>
      </div>

      {yingQi.windows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {yingQi.windows.map((w) => (
            <div
              key={`${w.dateStr}-${w.triggerType}`}
              className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-mono font-bold text-[var(--text-main)]">
                  {w.dateStr} {w.weekday}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11.5px] font-bold ${
                    w.priority === "高" ? "pill-gold" : "pill-indigo"
                  }`}
                >
                  {w.triggerType}
                </span>
              </div>
              <div className="text-[11px] font-semibold tone-gold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {w.dayGanZhi}日
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{w.reason}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
