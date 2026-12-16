"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Compass, Layers, ShieldAlert, Sparkles } from "lucide-react";
import type { ZiWeiResult } from "@/lib/types";
import { calculateZiWeiMonthlyHoroscope } from "@/lib/engines/ziweiHoroscopeEngine";

export function ZiWeiMonthlyHoroscopeCard({
  ziwei,
  onSelectPalace,
}: {
  ziwei: ZiWeiResult;
  onSelectPalace?: (palaceIndex: number) => void;
}) {
  const horoscope = useMemo(() => calculateZiWeiMonthlyHoroscope(ziwei), [ziwei]);
  const [selectedMonth, setSelectedMonth] = useState<number>(() => Math.min(12, Math.max(1, new Date().getMonth() + 1)));
  const [schoolMode, setSchoolMode] = useState<"zhongzhou" | "quanshu">("zhongzhou");

  const activeSlot =
    horoscope.months.find((m) => m.month === selectedMonth) || horoscope.months[0];

  const activeSchoolMutagens =
    schoolMode === "zhongzhou"
      ? horoscope.schoolComparison.zhongzhou
      : horoscope.schoolComparison.quanshu;

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Calendar className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              {horoscope.year} 流月運限・小限・動態流耀與宗派四化比對
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            流年命宮落【{horoscope.yearlyPalace}】・小限參考【{horoscope.smallLimitPalace}（{horoscope.smallLimitBranch}）】，點擊任一月份檢視當月流月四化落宮與本命祿忌疊加。
          </p>
        </div>

        {/* School SiHua Switcher */}
        <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setSchoolMode("zhongzhou")}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all ${
              schoolMode === "zhongzhou"
                ? "pill-gold"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            中州／三合派
          </button>
          <button
            type="button"
            onClick={() => setSchoolMode("quanshu")}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all ${
              schoolMode === "quanshu"
                ? "pill-indigo"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            全書古典派
          </button>
        </div>
      </div>

      {/* School Comparison Banner */}
      <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="space-y-1 min-w-0">
          <div className="font-bold tone-indigo flex items-center flex-wrap gap-1.5">
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>
              {horoscope.year} 年（{horoscope.yearlyStem}干）
              {schoolMode === "zhongzhou" ? "中州／三合派" : "全書古典派"}四化：
            </span>
            <span className="font-mono text-[var(--text-main)]">
              {activeSchoolMutagens
                .map((st, idx) => `${st}化${["祿", "權", "科", "忌"][idx]}`)
                .join(" · ")}
            </span>
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            {horoscope.schoolComparison.note}
          </p>
        </div>
      </div>

      {/* Yearly Dynamic Flow Stars (流祿 / 流羊 / 流陀 / 流馬) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        {horoscope.flowStars.map((fs) => {
          const pillCls =
            fs.nature === "吉耀"
              ? "pill-jade"
              : fs.nature === "煞耀"
              ? "pill-cinnabar"
              : "pill-indigo";
          return (
            <div
              key={fs.name}
              className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                  {fs.name}
                </span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${pillCls}`}>
                  {fs.palaceName}（{fs.branch}）
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] leading-snug">{fs.meaning}</p>
            </div>
          );
        })}
      </div>

      {/* 12-Month Interactive Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        {horoscope.months.map((m) => {
          const isSel = m.month === activeSlot.month;
          const badgeTone =
            m.tone === "jade"
              ? "pill-jade"
              : m.tone === "cinnabar"
              ? "pill-cinnabar"
              : m.tone === "gold"
              ? "pill-gold"
              : "pill-indigo";
          return (
            <button
              key={m.month}
              type="button"
              onClick={() => {
                setSelectedMonth(m.month);
                if (onSelectPalace) onSelectPalace(m.palaceIndex);
              }}
              className={`min-h-[76px] rounded-xl p-2.5 text-left border transition-all cursor-pointer touch-manipulation active:scale-[0.98] ${
                isSel
                  ? "surface-card border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/30"
                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-[var(--text-main)]">{m.monthLabel}</span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {m.monthStem}
                  {m.monthBranch}
                </span>
              </div>
              <div className="text-[11px] font-serif-editorial font-bold tone-gold mt-1 truncate">
                {m.palaceName}
              </div>
              <div className="mt-1 flex items-center gap-1 flex-wrap">
                <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold ${badgeTone}`}>
                  {m.hitsNatalLu && m.hitsNatalJi
                    ? "祿忌同動"
                    : m.hitsNatalLu
                    ? "疊本命祿"
                    : m.hitsNatalJi
                    ? "引本命忌"
                    : "平穩推進"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Month Deep Verdict */}
      <div
        className={`editorial-callout ${
          activeSlot.tone === "jade"
            ? "callout-jade"
            : activeSlot.tone === "cinnabar"
            ? "callout-cinnabar"
            : activeSlot.tone === "gold"
            ? "callout-gold"
            : "callout-indigo"
        } space-y-2 text-xs`}
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="font-bold flex items-center gap-1.5">
            {activeSlot.tone === "cinnabar" ? (
              <ShieldAlert className="w-3.5 h-3.5 tone-cinnabar" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 tone-gold" />
            )}
            {activeSlot.monthLabel}（{activeSlot.monthStem}
            {activeSlot.monthBranch}）流月詳解・命宮落【{activeSlot.palaceName}】
          </div>
          <div className="flex items-center gap-1.5 flex-wrap text-[10.5px]">
            <span className="px-2 py-0.5 rounded pill-jade font-bold">
              祿：{activeSlot.mutagens.lu}（{activeSlot.luPalace}）
            </span>
            <span className="px-2 py-0.5 rounded pill-gold font-bold">
              權：{activeSlot.mutagens.quan}
            </span>
            <span className="px-2 py-0.5 rounded pill-indigo font-bold">
              科：{activeSlot.mutagens.ke}
            </span>
            <span className="px-2 py-0.5 rounded pill-cinnabar font-bold">
              忌：{activeSlot.mutagens.ji}（{activeSlot.jiPalace}）
            </span>
          </div>
        </div>
        <p className="leading-relaxed text-[var(--text-main)]/92">{activeSlot.verdict}</p>
        {activeSlot.classicalNote && (
          <p className="text-[11px] leading-relaxed text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]/70">
            <span className="font-semibold tone-gold">典籍理法：</span>
            {activeSlot.classicalNote}
          </p>
        )}
        {onSelectPalace && (
          <button
            type="button"
            onClick={() => onSelectPalace(activeSlot.palaceIndex)}
            className="inline-flex items-center gap-1 text-[11px] font-bold tone-gold hover:underline cursor-pointer"
          >
            <Compass className="w-3 h-3" />
            於上方命盤高亮【{activeSlot.palaceName}】
          </button>
        )}
      </div>
    </section>
  );
}
