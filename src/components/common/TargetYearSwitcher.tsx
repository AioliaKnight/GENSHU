"use client";

import React, { useMemo } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, RefreshCw, RotateCcw } from "lucide-react";
import { getYearGanZhi } from "@/components/common/birth-profile/birthProfileHelpers";

const MIN_TARGET_YEAR = 1950;
const MAX_TARGET_YEAR = 2080;

export interface TargetYearSwitcherProps {
  targetYear: number;
  loading?: boolean;
  onChangeYear: (nextYear: number) => void;
  variant: "sidebar" | "compact-pill";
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
        const rel =
          y === currentYear
            ? " · 今年"
            : y === currentYear + 1
            ? " · 明年"
            : y === currentYear - 1
            ? " · 去年"
            : "";
        return { year: y, label: `${y} ${yGz.ganZhi}年${rel}` };
      }),
    [currentYear]
  );

  const stepYear = (delta: number) => {
    const next = Math.max(MIN_TARGET_YEAR, Math.min(MAX_TARGET_YEAR, targetYear + delta));
    if (next !== targetYear) onChangeYear(next);
  };

  if (variant === "compact-pill") {
    return (
      <div
        className="relative inline-flex items-center h-8 rounded-lg pill-cinnabar border border-[var(--accent-cinnabar)]/30 shrink-0"
        title={`目前推算 ${targetYear} ${gz.ganZhi}流年（點此快速切換年份）`}
      >
        <CalendarDays className="w-3 h-3 ml-2 shrink-0 pointer-events-none opacity-85" />
        <select
          value={targetYear}
          disabled={loading}
          onChange={(e) => onChangeYear(Number(e.target.value))}
          aria-label="切換推算流年年份"
          className="appearance-none bg-transparent pl-1 pr-5 h-full text-[11px] font-mono font-bold text-current cursor-pointer focus:outline-none disabled:opacity-60"
        >
          {yearOptions.map((opt) => (
            <option key={opt.year} value={opt.year} className="text-[var(--text-main)] bg-[var(--bg-card)]">
              {opt.label}
            </option>
          ))}
        </select>
        {loading ? (
          <RefreshCw className="w-3 h-3 animate-spin absolute right-1.5 pointer-events-none opacity-80" />
        ) : (
          <ChevronDown className="w-3 h-3 absolute right-1.5 pointer-events-none opacity-75" />
        )}
      </div>
    );
  }

  // "sidebar" variant inside Desktop Left Sticky Profile Card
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
            className="w-full h-7 rounded-lg px-2 text-[11px] font-mono font-bold text-center mingli-field cursor-pointer disabled:opacity-60"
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
