"use client";

import React, { useMemo } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, RefreshCw, RotateCcw } from "lucide-react";
import { getYearGanZhi } from "@/components/common/birth-profile/birthProfileHelpers";

const MIN_TARGET_YEAR = 1950;
const MAX_TARGET_YEAR = 2080;

export interface TargetYearSwitcherProps {
  targetYear: number;
  loading?: boolean;
  onChangeYear: (nextYear: number) => void;
  variant: "sidebar" | "mobile-ribbon" | "inline-strip";
}

export function TargetYearSwitcher({
  targetYear,
  loading = false,
  onChangeYear,
  variant,
}: TargetYearSwitcherProps) {
  const currentYear = new Date().getFullYear();
  const gz = getYearGanZhi(targetYear);
  const isCurrentYear = targetYear === currentYear;

  const quickYears = useMemo(
    () => [
      { year: currentYear - 1, tag: "去年" },
      { year: currentYear, tag: "今年" },
      { year: currentYear + 1, tag: "明年" },
      { year: currentYear + 2, tag: "後年" },
    ],
    [currentYear]
  );

  const yearOptions = useMemo(
    () =>
      Array.from({ length: MAX_TARGET_YEAR - MIN_TARGET_YEAR + 1 }, (_, i) => {
        const y = MAX_TARGET_YEAR - i;
        const yGz = getYearGanZhi(y);
        return { year: y, label: `${y} ${yGz.ganZhi}年` };
      }),
    []
  );

  const stepYear = (delta: number) => {
    const next = Math.max(MIN_TARGET_YEAR, Math.min(MAX_TARGET_YEAR, targetYear + delta));
    if (next !== targetYear) onChangeYear(next);
  };

  if (variant === "sidebar") {
    return (
      <div className="pt-2 border-t border-[var(--border-subtle)]/75 space-y-2">
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[10.5px] font-bold tracking-[0.06em] text-[var(--text-muted)] inline-flex items-center gap-1">
            <CalendarDays className="w-3 h-3 tone-cinnabar shrink-0" />
            <span>流年年份</span>
          </span>
          {!isCurrentYear ? (
            <button
              type="button"
              onClick={() => onChangeYear(currentYear)}
              disabled={loading}
              className="text-[10px] font-semibold tone-brand hover:underline inline-flex items-center gap-0.5 cursor-pointer disabled:opacity-50"
              title={`回到今年 (${currentYear})`}
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>回今年</span>
            </button>
          ) : (
            <span className="text-[10px] font-mono tone-gold font-semibold">
              {gz.ganZhi}{gz.zodiac}年
            </span>
          )}
        </div>

        {/* Stepper + Native Select (1950–2080) */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => stepYear(-1)}
            disabled={loading || targetYear <= MIN_TARGET_YEAR}
            className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40 shrink-0"
            aria-label="前一年流年"
            title="前一年"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div className="relative flex-1 min-w-0">
            <select
              value={targetYear}
              disabled={loading}
              onChange={(e) => onChangeYear(Number(e.target.value))}
              aria-label="選擇推算流年年份"
              className="w-full h-7 rounded-lg px-2 text-[11.5px] font-mono font-bold text-center mingli-field cursor-pointer disabled:opacity-60"
            >
              {yearOptions.map((opt) => (
                <option key={opt.year} value={opt.year}>
                  {opt.label}
                </option>
              ))}
            </select>
            {loading && (
              <RefreshCw className="w-3 h-3 animate-spin tone-gold absolute right-2 top-2 pointer-events-none" />
            )}
          </div>

          <button
            type="button"
            onClick={() => stepYear(1)}
            disabled={loading || targetYear >= MAX_TARGET_YEAR}
            className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40 shrink-0"
            aria-label="後一年流年"
            title="後一年"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 1-Tap Quick Year Chips */}
        <div className="grid grid-cols-4 gap-1">
          {quickYears.map(({ year, tag }) => {
            const active = targetYear === year;
            return (
              <button
                key={year}
                type="button"
                disabled={loading}
                onClick={() => onChangeYear(year)}
                className={`py-1 px-1 rounded-md text-[10px] font-mono font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                  active
                    ? "pill-cinnabar"
                    : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
                title={`切換至 ${year} ${getYearGanZhi(year).ganZhi}流年（${tag}）`}
              >
                {String(year).slice(-2)}
                <span className="font-sans font-normal opacity-80 ml-0.5">{tag === "今年" ? "今" : ""}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === "mobile-ribbon") {
    return (
      <div className="lg:hidden w-full surface-card rounded-xl px-2.5 py-2 border border-[var(--border-subtle)] flex items-center justify-between gap-2 no-print">
        <div className="flex items-center gap-1.5 min-w-0">
          <CalendarDays className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
          <span className="text-[11px] font-bold text-[var(--text-muted)] whitespace-nowrap">流年</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => stepYear(-1)}
              disabled={loading || targetYear <= MIN_TARGET_YEAR}
              className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer touch-manipulation disabled:opacity-40"
              aria-label="前一年流年"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <select
              value={targetYear}
              disabled={loading}
              onChange={(e) => onChangeYear(Number(e.target.value))}
              aria-label="選擇推算流年年份"
              className="h-7 rounded-lg px-2 text-[11.5px] font-mono font-bold mingli-field cursor-pointer disabled:opacity-60"
            >
              {yearOptions.map((opt) => (
                <option key={opt.year} value={opt.year}>
                  {opt.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => stepYear(1)}
              disabled={loading || targetYear >= MAX_TARGET_YEAR}
              className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer touch-manipulation disabled:opacity-40"
              aria-label="後一年流年"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {[
            { year: currentYear, label: "今年" },
            { year: currentYear + 1, label: "明年" },
          ].map((item) => (
            <button
              key={item.year}
              type="button"
              disabled={loading}
              onClick={() => onChangeYear(item.year)}
              className={`h-7 px-2 rounded-lg text-[10.5px] font-bold cursor-pointer touch-manipulation transition-colors disabled:opacity-50 ${
                targetYear === item.year
                  ? "pill-cinnabar"
                  : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // "inline-strip" for Desktop Main Reading Canvas
  return (
    <div className="hidden lg:flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl surface-card border border-[var(--border-subtle)] no-print">
      <div className="flex items-center gap-2 min-w-0">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[var(--text-main)] whitespace-nowrap">
          <CalendarDays className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
          <span>當前流年視角</span>
        </span>
        <span className="text-[11.5px] font-mono font-bold px-2 py-0.5 rounded-full pill-cinnabar whitespace-nowrap">
          {targetYear} {gz.ganZhi}{gz.zodiac}年
        </span>
        {!isCurrentYear && (
          <button
            type="button"
            onClick={() => onChangeYear(currentYear)}
            disabled={loading}
            className="text-[11px] font-semibold tone-brand hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            <RotateCcw className="w-3 h-3" />
            <span>回到今年 ({currentYear})</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1">
          {quickYears.map(({ year, tag }) => {
            const active = targetYear === year;
            return (
              <button
                key={year}
                type="button"
                disabled={loading}
                onClick={() => onChangeYear(year)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50 ${
                  active
                    ? "pill-cinnabar font-bold"
                    : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <span className="font-mono">{year}</span>
                <span className="ml-1 text-[10px] opacity-80">{tag}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 pl-2 border-l border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => stepYear(-1)}
            disabled={loading || targetYear <= MIN_TARGET_YEAR}
            className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40"
            aria-label="前一年流年"
            title="前一年"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <select
            value={targetYear}
            disabled={loading}
            onChange={(e) => onChangeYear(Number(e.target.value))}
            aria-label="切換任意流年年份"
            className="h-7 rounded-lg px-2 text-[11.5px] font-mono font-bold mingli-field cursor-pointer disabled:opacity-60"
          >
            {yearOptions.map((opt) => (
              <option key={opt.year} value={opt.year}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => stepYear(1)}
            disabled={loading || targetYear >= MAX_TARGET_YEAR}
            className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40"
            aria-label="後一年流年"
            title="後一年"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          {loading && <RefreshCw className="w-3.5 h-3.5 animate-spin tone-gold ml-0.5" />}
        </div>
      </div>
    </div>
  );
}
