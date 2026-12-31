"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Calendar, Compass, Layers, ShieldAlert, Sparkles } from "lucide-react";
import { Solar } from "lunar-typescript";
import type { ZiWeiResult } from "@/lib/types";
import {
  calculateZiWeiMonthlyHoroscope,
  type ZiWeiMonthlySlot,
  type ZiWeiSiHuaSchool,
} from "@/lib/engines/ziweiHoroscopeEngine";
import { taipeiDateParts } from "@/lib/utils/taipeiTime";

export function ZiWeiMonthlyHoroscopeCard({
  ziwei,
  gender = "male",
  activeMonthNumber,
  onSelectPalace,
  onSelectMonthSlot,
}: {
  ziwei: ZiWeiResult;
  gender?: "male" | "female";
  activeMonthNumber?: number | null;
  onSelectPalace?: (palaceIndex: number) => void;
  onSelectMonthSlot?: (slot: ZiWeiMonthlySlot | null) => void;
}) {
  const [schoolMode, setSchoolMode] = useState<ZiWeiSiHuaSchool>(
    ziwei.siHuaSchool === "quanshu" ? "quanshu" : "zhongzhou"
  );
  useEffect(() => {
    setSchoolMode(ziwei.siHuaSchool === "quanshu" ? "quanshu" : "zhongzhou");
  }, [ziwei.siHuaSchool]);

  const horoscope = useMemo(
    () => calculateZiWeiMonthlyHoroscope(ziwei, gender, schoolMode),
    [ziwei, gender, schoolMode]
  );

  // SSR-safe default lunar month (synced on mount via Taipei timezone to avoid hydration mismatch)
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  useEffect(() => {
    try {
      const { year, month, day } = taipeiDateParts();
      const lunarMonth = Math.abs(Solar.fromYmd(year, month, day).getLunar().getMonth());
      if (lunarMonth >= 1 && lunarMonth <= 12) {
        setSelectedMonth(lunarMonth);
      }
    } catch {
      // Keep正月 fallback if lunar conversion fails
    }
  }, []);

  const activeSlot =
    horoscope.months.find((m) => m.month === selectedMonth) || horoscope.months[0];

  const handlePickMonth = (slot: ZiWeiMonthlySlot, focusPalace = true) => {
    setSelectedMonth(slot.month);
    if (onSelectMonthSlot) onSelectMonthSlot(slot);
    if (focusPalace && onSelectPalace) onSelectPalace(slot.palaceIndex);
  };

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
            流年命宮落【{horoscope.yearlyPalace}】・流年斗君（正月起宮）【{horoscope.douJunPalace}（{horoscope.douJunBranch}）】・小限參考【{horoscope.smallLimitPalace}（{horoscope.smallLimitBranch}）】，點擊任一月份檢視當月流月四化落宮與本命祿忌疊加。
          </p>
        </div>

        {/* School SiHua Switcher */}
        <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setSchoolMode("zhongzhou")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all ${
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
            className={`min-h-[40px] px-3 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all ${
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
      <div
        className={`rounded-xl p-3.5 surface-elevated border text-xs space-y-2 transition-colors ${
          schoolMode === "quanshu"
            ? "border-[var(--accent-indigo)]/45"
            : "border-[var(--accent-gold)]/45"
        }`}
      >
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="space-y-1 min-w-0">
            <div className="font-bold flex items-center flex-wrap gap-1.5">
              <Layers
                className={`w-3.5 h-3.5 shrink-0 ${
                  schoolMode === "quanshu" ? "tone-indigo" : "tone-gold"
                }`}
              />
              <span
                className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${
                  schoolMode === "quanshu" ? "pill-indigo" : "pill-gold"
                }`}
              >
                {horoscope.schoolComparison.activeSchoolLabel}
              </span>
              <span className="text-[var(--text-main)]">
                {horoscope.year} 年（{horoscope.yearlyStem}干）流年四化：
              </span>
              <span className="font-mono text-[var(--text-main)]">
                {activeSchoolMutagens
                  .map((st, idx) => `${st}化${["祿", "權", "科", "忌"][idx]}`)
                  .join(" · ")}
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-main)]/85 leading-[1.8]">
              {horoscope.schoolComparison.schoolMethodology}
            </p>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              {horoscope.schoolComparison.note}
            </p>
          </div>
        </div>

        {horoscope.schoolComparison.monthlyDiffMonths.length > 0 && (
          <div className="pt-2 border-t border-[var(--border-subtle)]/70 flex items-center gap-1.5 flex-wrap">
            <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
              本年流月四化分歧點（點擊跳轉）：
            </span>
            {horoscope.schoolComparison.monthlyDiffMonths.map((item) => {
              const activeKe =
                schoolMode === "zhongzhou" ? item.zhongzhouKe : item.quanshuKe;
              const activeKePalace =
                schoolMode === "zhongzhou"
                  ? item.zhongzhouKePalace
                  : item.quanshuKePalace;
              const isCurrent = activeSlot.month === item.month;
              return (
                <button
                  key={item.month}
                  type="button"
                  onClick={() => {
                    const slot = horoscope.months.find((m) => m.month === item.month);
                    if (slot) handlePickMonth(slot, true);
                  }}
                  className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold border transition-all cursor-pointer touch-manipulation ${
                    isCurrent
                      ? schoolMode === "quanshu"
                        ? "pill-indigo border-[var(--accent-indigo)]"
                        : "pill-gold border-[var(--accent-gold)]"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {item.monthLabel}（{item.stem}干）科：{activeKe}·{activeKePalace}
                </button>
              );
            })}
          </div>
        )}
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
                <span className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${pillCls}`}>
                  {fs.palaceName}（{fs.branch}）
                </span>
              </div>
              <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">{fs.meaning}</p>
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
              onClick={() => handlePickMonth(m, true)}
              className={`min-h-[84px] rounded-xl p-2.5 text-left border transition-all cursor-pointer touch-manipulation active:scale-[0.98] ${
                isSel
                  ? "surface-card border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/30"
                  : activeMonthNumber === m.month
                  ? "surface-card border-[var(--accent-jade)] ring-1 ring-[var(--accent-jade)]/35"
                  : m.hasSchoolDiff
                  ? schoolMode === "quanshu"
                    ? "surface-elevated border-[var(--accent-indigo)]/50 hover:border-[var(--accent-indigo)]"
                    : "surface-elevated border-[var(--accent-gold)]/50 hover:border-[var(--accent-gold)]"
                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                <span className="font-bold text-[var(--text-main)]">{m.monthLabel}</span>
                <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  {m.monthStem}
                  {m.monthBranch}
                </span>
              </div>
              <div className="text-[11.5px] font-serif-editorial font-semibold tone-gold mt-1 truncate">
                {m.palaceName}
              </div>
              <div className="mt-1 flex items-center gap-1 flex-wrap">
                <span className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${badgeTone}`}>
                  {m.hitsNatalLu && m.hitsNatalJi
                    ? "祿忌同動"
                    : m.hitsNatalLu
                    ? "疊本命祿"
                    : m.hitsNatalJi
                    ? "引本命忌"
                    : "平穩推進"}
                </span>
                {m.hasSchoolDiff && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${
                      schoolMode === "quanshu" ? "pill-indigo" : "pill-gold"
                    }`}
                  >
                    科·{m.mutagens.ke}
                  </span>
                )}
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
          <div className="font-bold flex items-center gap-1.5 flex-wrap">
            {activeSlot.tone === "cinnabar" ? (
              <ShieldAlert className="w-3.5 h-3.5 tone-cinnabar" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 tone-gold" />
            )}
            <span>
              {activeSlot.monthLabel}（{activeSlot.monthStem}
              {activeSlot.monthBranch}）流月詳解・命宮落【{activeSlot.palaceName}】
            </span>
            <span
              className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${
                schoolMode === "quanshu" ? "pill-indigo" : "pill-gold"
              }`}
            >
              {horoscope.schoolComparison.activeSchoolLabel}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <span className="px-2 py-0.5 rounded pill-jade font-bold">
              祿：{activeSlot.mutagens.lu}（{activeSlot.luPalace}）
            </span>
            <span className="px-2 py-0.5 rounded pill-gold font-bold">
              權：{activeSlot.mutagens.quan}
            </span>
            <span className="px-2 py-0.5 rounded pill-indigo font-bold">
              科：{activeSlot.mutagens.ke}（{activeSlot.kePalace}）
            </span>
            <span className="px-2 py-0.5 rounded pill-cinnabar font-bold">
              忌：{activeSlot.mutagens.ji}（{activeSlot.jiPalace}）
            </span>
          </div>
        </div>
        <p className="leading-relaxed text-[var(--text-main)]/92">{activeSlot.verdict}</p>
        {activeSlot.schoolDiffNote && (
          <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/85 pt-1 border-t border-[var(--border-subtle)]/70">
            <span className="font-semibold tone-indigo">宗派四化差異：</span>
            {activeSlot.schoolDiffNote}
          </p>
        )}
        {activeSlot.classicalNote && (
          <p className="text-[13px] leading-[1.8] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]/70">
            <span className="font-semibold tone-gold">典籍理法：</span>
            {activeSlot.classicalNote}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {onSelectPalace && (
            <button
              type="button"
              onClick={() => handlePickMonth(activeSlot, true)}
              className="min-h-[40px] px-3 rounded-full pill-jade inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer touch-manipulation"
            >
              <Compass className="w-3.5 h-3.5" />
              於上方命盤標記【{activeSlot.monthLabel}・{activeSlot.palaceName}】
            </button>
          )}
          {activeMonthNumber != null && onSelectMonthSlot && (
            <button
              type="button"
              onClick={() => onSelectMonthSlot(null)}
              className="min-h-[40px] px-3 rounded-full btn-secondary text-xs font-semibold cursor-pointer touch-manipulation"
            >
              清除盤面月命標記
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
