"use client";

import React, { useMemo } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, RefreshCw, RotateCcw } from "lucide-react";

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
  const isCurrentYear = targetYear === currentYear;

  const quickYears = useMemo(
    () => [currentYear - 1, currentYear, currentYear + 1, currentYear + 2],
    [currentYear]
  );

  const yearOptions = useMemo(
    () =>
      Array.from({ length: MAX_TARGET_YEAR - MIN_TARGET_YEAR + 1 }, (_, i) => {
        const y = MAX_TARGET_YEAR - i;
        const rel =
          y === currentYear
            ? "（今年）"
            : y === currentYear + 1
            ? "（明年）"
            : y === currentYear - 1
            ? "（去年）"
            : "";
        return { year: y, label: `${y}${rel}` };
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
        className={`relative inline-flex items-center justify-center gap-1 h-10 px-2.5 rounded-lg border transition-colors shrink-0 touch-manipulation ${
          isCurrentYear
            ? "reading-well border-[var(--border-subtle)] text-[var(--text-main)]"
            : "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/35 tone-brand"
        }`}
        title={`流年 ${targetYear}（點擊切換年份）`}
      >
        <CalendarDays className="w-3 h-3 tone-brand shrink-0 pointer-events-none" />
        <span className="text-[length:var(--type-meta)] font-mono font-semibold tabular-nums leading-none pointer-events-none">
          {targetYear}
        </span>
        {loading ? (
          <RefreshCw className="w-2.5 h-2.5 animate-spin opacity-75 shrink-0 pointer-events-none" />
        ) : (
          <ChevronDown className="w-3 h-3 text-[var(--text-muted)] shrink-0 pointer-events-none" />
        )}
        {/* Transparent native select prevents iOS 16px zoom/oversized layout while keeping native picker UX */}
        <select
          value={targetYear}
          disabled={loading}
          onChange={(e) => onChangeYear(Number(e.target.value))}
          aria-label="切換流年西元年"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        >
          {yearOptions.map((opt) => (
            <option key={opt.year} value={opt.year}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  // "sidebar" variant inside Desktop Left Sticky Profile Card (Song-Edition Celadon Palette)
  return (
    <div className="pt-2 border-t border-[var(--border-subtle)]/75 space-y-2">
      <div className="flex items-center justify-between gap-1.5">
        <span className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] inline-flex items-center gap-1">
          <CalendarDays className="w-3 h-3 tone-brand shrink-0" />
          <span>流年年份</span>
        </span>
        {!isCurrentYear && (
          <button
            type="button"
            onClick={() => onChangeYear(currentYear)}
            disabled={loading}
            className="text-[length:var(--type-meta)] font-semibold tone-brand hover:underline inline-flex items-center gap-0.5 cursor-pointer disabled:opacity-50"
            title={`回到今年 (${currentYear})`}
          >
            <RotateCcw className="w-2.5 h-2.5" />
            <span>回今年</span>
          </button>
        )}
      </div>

      {/* Stepper + Visual Year Pill with Transparent Native Select */}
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

        <div className="relative flex-1 min-w-0 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center gap-1 transition-colors">
          <span className="text-[12px] font-mono font-semibold tabular-nums text-[var(--text-main)] pointer-events-none">
            {targetYear}
          </span>
          {loading ? (
            <RefreshCw className="w-3 h-3 animate-spin tone-brand pointer-events-none" />
          ) : (
            <ChevronDown className="w-3 h-3 text-[var(--text-muted)] pointer-events-none" />
          )}
          <select
            value={targetYear}
            disabled={loading}
            onChange={(e) => onChangeYear(Number(e.target.value))}
            aria-label="選擇推算流年年份"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          >
            {yearOptions.map((opt) => (
              <option key={opt.year} value={opt.year}>
                {opt.label}
              </option>
            ))}
          </select>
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

      {/* 1-Tap Quick Western Year Chips */}
      <div className="grid grid-cols-4 gap-1">
        {quickYears.map((year) => {
          const active = targetYear === year;
          return (
            <button
              key={year}
              type="button"
              disabled={loading}
              onClick={() => onChangeYear(year)}
              className={`py-1 px-1 rounded-md text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer disabled:opacity-50 ${
                active
                  ? "bg-[var(--accent-brand)] text-white"
                  : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
              title={`切換至 ${year} 流年`}
            >
              {year}
            </button>
          );
        })}
      </div>
    </div>
  );
}
