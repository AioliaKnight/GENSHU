"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Calendar, Clock, Sparkles } from "lucide-react";
import {
  calculate7DayTarabalaForecast,
  type DailyTarabalaReading,
} from "@/lib/engines/vedicYogaAndCompatEngine";

const SSR_SAFE_DATE = new Date(2026, 11, 28, 12, 0, 0);

function tierBadgeClass(tier: DailyTarabalaReading["tarabala"]["rhythmTier"]): string {
  if (tier === "推進順風") return "pill-jade";
  if (tier === "穩健推進") return "pill-brand";
  if (tier === "審慎校準") return "pill-gold";
  return "tag-neutral";
}

export function VedicTarabalaCard({
  siderealMoonDeg,
  natalNakshatraName,
}: {
  siderealMoonDeg: number;
  natalNakshatraName: string;
}) {
  const [anchorDate, setAnchorDate] = useState<Date>(SSR_SAFE_DATE);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);

  useEffect(() => {
    setAnchorDate(new Date());
  }, []);

  const forecast = useMemo(
    () => calculate7DayTarabalaForecast(siderealMoonDeg, anchorDate),
    [siderealMoonDeg, anchorDate],
  );

  const active = forecast[selectedDayIdx] ?? forecast[0];
  const bestDay = useMemo(
    () => [...forecast].sort((a, b) => b.combinedScore - a.combinedScore)[0],
    [forecast],
  );

  return (
    <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <h4 className="font-serif-editorial font-medium text-sm sm:text-base text-[var(--text-main)] flex items-center gap-2">
            <Sparkles className="w-4 h-4 tone-gold shrink-0" />
            印度吠陀九星宿擇時（Tarabala × Chandrabala 未來 7 日）
          </h4>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            以本命月宿【{natalNakshatraName}】為原點，即時對照當日恆星月亮落宿，計算九宿節奏、十二月宮氣勢與行星值時。
          </p>
        </div>
        {bestDay && (
          <span className="pill-jade text-[length:var(--type-meta)] font-medium">
            七日最佳推進日：{bestDay.dateIso.slice(5)}（{bestDay.weekdayZh} · {bestDay.tarabala.zhName.split("（")[0]}）
          </span>
        )}
      </div>

      {/* 7-Day Interactive Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-7 gap-1.5">
        {forecast.map((day, idx) => {
          const isSelected = idx === selectedDayIdx;
          return (
            <button
              key={day.dateIso}
              type="button"
              onClick={() => setSelectedDayIdx(idx)}
              className={`min-h-[64px] rounded-lg p-2 border text-left transition-colors cursor-pointer space-y-0.5 ${
                isSelected
                  ? "surface-elevated border-[var(--accent-brand)] palace-active-glow"
                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                <span>{idx === 0 ? "今日" : day.dateIso.slice(5)}</span>
                <span>{day.weekdayZh}</span>
              </div>
              <div className="font-serif-editorial font-medium text-xs text-[var(--text-main)] truncate">
                {day.tarabala.zhName.split("（")[0]}
              </div>
              <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                <span className={`font-medium ${day.combinedScore >= 80 ? "tone-jade" : day.combinedScore >= 60 ? "tone-gold" : "text-[var(--text-muted)]"}`}>
                  {day.combinedScore} 分
                </span>
                <span className="text-[var(--text-muted)]">{day.chandrabala.rhythmTier}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Day Deep Reading */}
      {active && (
        <div className="reading-well rounded-lg p-3.5 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Calendar className="w-3.5 h-3.5 tone-brand shrink-0" />
              <span className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                {active.dateIso}（{active.weekdayZh}）· 第 {active.taraNumber} 宿「{active.tarabala.zhName}」
              </span>
              <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-medium ${tierBadgeClass(active.tarabala.rhythmTier)}`}>
                {active.tarabala.rhythmTier} · {active.combinedScore} 分
              </span>
            </div>
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              流日月宿：{active.transitNakshatraName}（{active.transitRashiName}）
            </span>
          </div>

          <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
            {active.tarabala.plainMeaning}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
            <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
              <div className="text-[length:var(--type-meta)] font-medium tone-jade">適合推進</div>
              <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{active.tarabala.bestFor}</p>
            </div>
            <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
              <div className="text-[length:var(--type-meta)] font-medium tone-gold">
                十二月宮・第 {active.chandrabala.houseFromNatalMoon} 宮（{active.chandrabala.rhythmTier}）
              </div>
              <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                {active.chandrabala.plainMeaning} {active.chandrabala.actionTip}
              </p>
            </div>
            <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
              <div className="text-[length:var(--type-meta)] font-medium tone-brand flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {active.dayHora.zhName}
              </div>
              <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                {active.dayHora.bestActivities}；{active.tarabala.watchout}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
