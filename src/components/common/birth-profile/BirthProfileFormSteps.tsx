"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import {
  Calendar,
  ChevronDown,
  Clock,
  HelpCircle,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  daysInMonth,
  getBirthYears,
  getMaxBirthYear,
  getShichenIndex,
  getYearGanZhi,
  LUNAR_MONTH_NAMES,
  MIN_BIRTH_YEAR,
  parseManualBirthDate,
  parseManualBirthTime,
  PROFILE_CATEGORY_TAGS,
  PROFILE_TAG_PILL,
  SHICHEN_BUTTONS,
  type BirthFormState,
} from "./birthProfileHelpers";

export function BirthProfileFormSteps({
  state,
  onChange,
  hasSavedMemory,
  currentDateStr,
  currentTimeStr,
  maxDay,
  safeDay,
  hotCityItems,
}: {
  state: BirthFormState;
  onChange: (patch: Partial<BirthFormState>) => void;
  hasSavedMemory?: boolean;
  currentDateStr: string;
  currentTimeStr: string;
  maxDay: number;
  safeDay: number;
  hotCityItems: { idx: number; label: string }[];
}) {
  const [timeMode, setTimeMode] = useState<"exact" | "shichen">("exact");
  const [manualDateInput, setManualDateInput] = useState(currentDateStr);
  const [manualDateError, setManualDateError] = useState<string | null>(null);
  const [manualTimeInput, setManualTimeInput] = useState(currentTimeStr);
  const [manualTimeError, setManualTimeError] = useState<string | null>(null);
  const [showDateDropdowns, setShowDateDropdowns] = useState(false);
  const [showTimeDropdowns, setShowTimeDropdowns] = useState(false);
  const [showOptionalIdentity, setShowOptionalIdentity] = useState(
    Boolean(state.formerName?.trim() || state.note?.trim() || (state.profileTag && state.profileTag !== "本人"))
  );
  const [cityQuery, setCityQuery] = useState("");
  const nativeDateRef = useRef<HTMLInputElement | null>(null);
  const nativeTimeRef = useRef<HTMLInputElement | null>(null);

  const selectedCity = CITY_PRESETS[state.cityIdx] || CITY_PRESETS[0];
  const activeShichenIdx = getShichenIndex(state.hour);
  const currentYearNow = new Date().getFullYear();
  const maxBirthYear = getMaxBirthYear();
  const years = useMemo(() => getBirthYears(maxBirthYear), [maxBirthYear]);
  const birthYearGz = getYearGanZhi(state.year);
  const targetYearGz = getYearGanZhi(state.targetYear);
  const filteredCityOptions = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return CITY_PRESETS.map((c, idx) => ({ c, idx })).filter(
      ({ c, idx }) => !q || idx === state.cityIdx || c.name.toLowerCase().includes(q)
    );
  }, [cityQuery, state.cityIdx]);

  useEffect(() => {
    setManualDateInput(currentDateStr);
    setManualDateError(null);
  }, [currentDateStr]);

  useEffect(() => {
    setManualTimeInput(currentTimeStr);
    setManualTimeError(null);
  }, [currentTimeStr]);

  const applyManualDateText = (raw: string) => {
    const parsed = parseManualBirthDate(raw, state.calendarType, maxBirthYear);
    if (!parsed) {
      setManualDateError(
        `請輸入 ${MIN_BIRTH_YEAR}–${maxBirthYear} 有效日期（例：1992-08-18、19920818 或 民81/8/18）`
      );
      return;
    }
    setManualDateError(null);
    setManualDateInput(parsed.normalized);
    onChange({ year: parsed.year, month: parsed.month, day: parsed.day });
  };

  const applyManualTimeText = (raw: string) => {
    const parsed = parseManualBirthTime(raw);
    if (!parsed) {
      setManualTimeError("請輸入有效時間（例：09:30、0930 或 21:45）");
      return;
    }
    setManualTimeError(null);
    setManualTimeInput(parsed.normalized);
    onChange({ hour: parsed.hour, minute: parsed.minute, unknownTime: false });
  };

  const handleYearOrMonthChange = (nextYear: number, nextMonth: number, nextCal = state.calendarType) => {
    const cap = daysInMonth(nextYear, nextMonth, nextCal);
    onChange({
      year: nextYear,
      month: nextMonth,
      calendarType: nextCal,
      day: Math.min(state.day, cap),
    });
  };

  return (
    <>
      {/* Step 01: Identity, Gender & Relationship Tag */}
      <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[length:var(--type-meta)] font-semibold leading-none flex items-center justify-center shrink-0">
              01
            </span>
            <h4 className="text-xs sm:text-[13px] font-semibold flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 tone-gold" />
              基本身份與關係分類
            </h4>
          </div>
          {hasSavedMemory && (
            <span className="text-xs px-2 py-0.5 rounded-full pill-jade font-semibold inline-flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              100% 本機自動記憶
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-7 space-y-1">
            <label className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] flex items-center justify-between">
              <span>姓名 / 常用本名</span>
              <span className="text-[length:var(--type-meta)]">連動五格姓名學</span>
            </label>
            <input
              type="text"
              placeholder="例如：陳宇軒、林雅婷"
              value={state.name}
              onChange={(e) => onChange({ name: e.target.value })}
              className="w-full rounded-xl px-3.5 py-2.5 text-base sm:text-sm mingli-field font-medium"
            />
          </div>

          <div className="sm:col-span-5 space-y-1">
            <label className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] block">
              性別（決定大運順逆）
            </label>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl segmented-track">
              {(
                [
                  ["male", "男命 · 乾造"],
                  ["female", "女命 · 坤造"],
                ] as const
              ).map(([g, label]) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChange({ gender: g })}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    state.gender === g
                      ? g === "male"
                        ? "pill-indigo "
                        : "pill-cinnabar "
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Collapsible Optional Identity Metadata (Keeps Primary Form Fast & Scannable) */}
        <div className="pt-1 border-t border-[var(--border-subtle)]/60">
          <button
            type="button"
            onClick={() => setShowOptionalIdentity((v) => !v)}
            aria-expanded={showOptionalIdentity}
            className="w-full flex items-center justify-between gap-2 py-1 text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
          >
            <span className="flex items-center gap-1.5 flex-wrap">
              <span>進階選項（關係標籤、曾用名／英文名、備註）</span>
              <span className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${PROFILE_TAG_PILL[state.profileTag || "本人"]}`}>
                {state.profileTag || "本人"}
              </span>
              {state.formerName?.trim() && (
                <span className="px-1.5 py-0.5 rounded surface-elevated text-[length:var(--type-meta)]">{state.formerName.trim()}</span>
              )}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${showOptionalIdentity ? "rotate-180" : ""}`} />
          </button>

          {showOptionalIdentity && (
            <div className="pt-2.5 space-y-2.5 animate-modal-fade">
              <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
                <span className="text-[var(--text-muted)] font-semibold mr-0.5">關係標籤：</span>
                {PROFILE_CATEGORY_TAGS.map((tag) => {
                  const active = (state.profileTag || "本人") === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onChange({ profileTag: tag })}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                        active
                          ? PROFILE_TAG_PILL[tag]
                          : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)] block">
                    曾用名 / 英文名（選填）
                  </label>
                  <input
                    type="text"
                    placeholder="選填（例：Leo、小軒）"
                    value={state.formerName}
                    onChange={(e) => onChange({ formerName: e.target.value })}
                    className="w-full rounded-xl px-3 py-2 text-xs mingli-field"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)] block">
                    簡短備註（選填）
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    placeholder={`例：${currentYearNow} 轉職諮詢`}
                    value={state.note || ""}
                    onChange={(e) => onChange({ note: e.target.value })}
                    className="w-full rounded-xl px-3 py-2 text-xs mingli-field"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Step 02: Birth Date & Calendar */}
      <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[length:var(--type-meta)] font-semibold leading-none flex items-center justify-center shrink-0">
              02
            </span>
            <h4 className="text-xs sm:text-[13px] font-semibold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 tone-gold" />
              出生日期與曆法（自動民國對照）
            </h4>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl p-0.5 segmented-track text-xs">
              <button
                type="button"
                onClick={() => handleYearOrMonthChange(state.year, state.month, "solar")}
                className={`px-3 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                  state.calendarType === "solar"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                陽曆（國曆）
              </button>
              <button
                type="button"
                onClick={() => handleYearOrMonthChange(state.year, state.month, "lunar")}
                className={`px-3 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                  state.calendarType === "lunar"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                農曆（陰曆）
              </button>
            </div>

            {state.calendarType === "lunar" && (
              <label className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg surface-elevated cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={state.isLeapMonth}
                  onChange={(e) => onChange({ isLeapMonth: e.target.checked })}
                  className="accent-[var(--accent-gold)]"
                />
                <span>閏月</span>
              </label>
            )}
          </div>
        </div>

        {/* Unified Birth Date Combo Field: Direct Keyboard Typing + Integrated Picker in ONE Field */}
        <div className="space-y-2">
          <div
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 mingli-field transition-all ${
              manualDateError ? "border-[var(--accent-cinnabar)]" : ""
            }`}
          >
            <input
              type="text"
              inputMode="text"
              value={manualDateInput}
              onChange={(e) => {
                const val = e.target.value;
                setManualDateInput(val);
                setManualDateError(null);
                const parsed = parseManualBirthDate(val, state.calendarType, maxBirthYear);
                if (parsed && (val.length >= 8 || /[-/.]/.test(val))) {
                  onChange({ year: parsed.year, month: parsed.month, day: parsed.day });
                }
              }}
              onBlur={() => applyManualDateText(manualDateInput)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyManualDateText(manualDateInput);
                }
              }}
              placeholder="輸入 1992-08-18、19920818 或 民81/8/18"
              aria-label="出生日期（可手動輸入或點右側日曆選取）"
              className="flex-1 min-w-0 bg-transparent py-1 text-base sm:text-sm font-mono font-bold text-[var(--text-main)] focus:outline-none"
            />

            {/* Live ROC / Lunar + GanZhi Zodiac Reference Tag */}
            <span className="hidden xs:inline-flex items-center px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] text-xs font-semibold tone-gold shrink-0">
              {state.calendarType === "lunar"
                ? `${state.isLeapMonth ? "閏" : ""}${LUNAR_MONTH_NAMES[state.month - 1]}${safeDay}日 · ${birthYearGz.ganZhi}${birthYearGz.zodiac}`
                : `民${state.year - 1911}年 · ${birthYearGz.ganZhi}${birthYearGz.zodiac}`}
            </span>

            {/* Integrated Native Calendar Picker Icon (Solar Mode) */}
            {state.calendarType === "solar" && (
              <div className="relative shrink-0">
                <input
                  ref={nativeDateRef}
                  type="date"
                  min={`${MIN_BIRTH_YEAR}-01-01`}
                  max={`${maxBirthYear}-12-31`}
                  value={currentDateStr}
                  onChange={(e) => {
                    if (e.target.value) applyManualDateText(e.target.value);
                  }}
                  aria-label="開啟日曆選取出生日期"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => {
                    try {
                      nativeDateRef.current?.showPicker?.();
                    } catch {
                      nativeDateRef.current?.focus();
                    }
                  }}
                  className="w-8 h-8 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center text-[var(--text-secondary)] hover:tone-brand transition-colors cursor-pointer"
                  title="點選日曆快速挑選"
                >
                  <Calendar className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Optional Year/Month/Day Fine-Selector Toggle */}
            <button
              type="button"
              onClick={() => setShowDateDropdowns((v) => !v)}
              aria-expanded={showDateDropdowns || state.calendarType === "lunar"}
              className={`h-8 px-2 rounded-lg border text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 ${
                showDateDropdowns || state.calendarType === "lunar"
                  ? "pill-brand border-[var(--accent-brand)]/40"
                  : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
              title="展開／收合年月日選單"
            >
              <span>細選</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showDateDropdowns || state.calendarType === "lunar" ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {manualDateError ? (
            <p className="text-[length:var(--type-meta)] tone-cinnabar font-medium px-0.5">{manualDateError}</p>
          ) : (
            <p className="text-xs text-[var(--text-muted)] px-0.5">
              同欄支援鍵盤直打（如 <span className="font-mono">19920818</span>、<span className="font-mono">民81/8/18</span>）或點右側日曆／細選挑日。
            </p>
          )}

          {/* Collapsible Year / Month / Day Selectors (Auto-open for Lunar, On-Demand for Solar) */}
          {(showDateDropdowns || state.calendarType === "lunar") && (
            <div className="grid grid-cols-3 gap-2 pt-1 animate-modal-fade">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">
                  {state.calendarType === "lunar" ? "農曆年份" : "西元 / 民國年"}
                </label>
                <select
                  value={state.year}
                  onChange={(e) => handleYearOrMonthChange(Number(e.target.value), state.month)}
                  className="w-full rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold mingli-field"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}年 {y >= 1912 ? `(民${y - 1911})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">
                  {state.calendarType === "lunar" ? "農曆月份" : "月份"}
                </label>
                <select
                  value={state.month}
                  onChange={(e) => handleYearOrMonthChange(state.year, Number(e.target.value))}
                  className="w-full rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold mingli-field"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                    <option key={m} value={m}>
                      {state.calendarType === "lunar"
                        ? `${state.isLeapMonth ? "閏" : ""}${LUNAR_MONTH_NAMES[m - 1]}`
                        : `${m} 月`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">
                  {state.calendarType === "lunar" ? "農曆日" : "日期"}
                </label>
                <select
                  value={safeDay}
                  onChange={(e) => onChange({ day: Number(e.target.value) })}
                  className="w-full rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold mingli-field"
                >
                  {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {state.calendarType === "lunar"
                        ? `初${d <= 10 ? ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"][d - 1] : d}`
                        : `${d} 日`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Decade Quick Jump Chips */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[length:var(--type-meta)]">
            <span className="text-[var(--text-muted)] shrink-0 font-semibold">年代快跳：</span>
            {[1965, 1975, 1985, 1990, 1995, 2000, 2005].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => handleYearOrMonthChange(y, state.month)}
                className={`px-2.5 py-0.5 rounded-full shrink-0 cursor-pointer transition-colors ${
                  Math.abs(state.year - y) <= 2
                    ? "pill-gold font-bold"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {y}（民{y - 1911}）
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Step 03: Birth Time & Birth City (True Solar Time) */}
      <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[length:var(--type-meta)] font-semibold leading-none flex items-center justify-center shrink-0">
              03
            </span>
            <h4 className="text-xs sm:text-[13px] font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 tone-gold" />
              出生時辰與出生地（真太陽時精算）
            </h4>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl p-0.5 segmented-track text-xs">
              <button
                type="button"
                onClick={() => {
                  onChange({ unknownTime: false });
                  setTimeMode("exact");
                }}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-all ${
                  !state.unknownTime && timeMode === "exact"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                精確時分
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange({ unknownTime: false });
                  setTimeMode("shichen");
                }}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-all ${
                  !state.unknownTime && timeMode === "shichen"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                十二時辰
              </button>
              <button
                type="button"
                onClick={() => onChange({ unknownTime: !state.unknownTime })}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-all ${
                  state.unknownTime
                    ? "pill-ochre font-bold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                不確定
              </button>
            </div>
          </div>
        </div>

        {state.unknownTime ? (
          <div className="editorial-callout callout-gold text-[13px] leading-[1.8]">
            <HelpCircle className="w-3.5 h-3.5 inline mr-1 -mt-0.5 tone-gold" />
            不確定確切出生時辰也沒關係！系統將以午時 (12:00) 推演並自動降權時辰敏感項目，重點呈現<strong>八字三柱、日主強弱、五行喜用與姓名補益</strong>。
          </div>
        ) : timeMode === "exact" ? (
          <div className="space-y-2">
            {/* Unified Birth Time Combo Field + Live Shichen Conversion */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
              <div className="sm:col-span-7 space-y-1">
                <div
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 mingli-field transition-all ${
                    manualTimeError ? "border-[var(--accent-cinnabar)]" : ""
                  }`}
                >
                  <input
                    type="text"
                    inputMode="numeric"
                    value={manualTimeInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setManualTimeInput(val);
                      setManualTimeError(null);
                      const parsed = parseManualBirthTime(val);
                      if (parsed && (val.includes(":") || val.length === 4)) {
                        onChange({ hour: parsed.hour, minute: parsed.minute, unknownTime: false });
                      }
                    }}
                    onBlur={() => applyManualTimeText(manualTimeInput)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        applyManualTimeText(manualTimeInput);
                      }
                    }}
                    placeholder="輸入 09:30 或 0930"
                    aria-label="出生時間（可手動輸入或點右側時鐘選取）"
                    className="flex-1 min-w-0 bg-transparent py-1 text-base sm:text-sm font-mono font-bold text-[var(--text-main)] focus:outline-none"
                  />

                  {/* Integrated Native Time Picker Icon */}
                  <div className="relative shrink-0">
                    <input
                      ref={nativeTimeRef}
                      type="time"
                      value={currentTimeStr}
                      onChange={(e) => {
                        if (e.target.value) applyManualTimeText(e.target.value);
                      }}
                      aria-label="開啟時間選取器"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => {
                        try {
                          nativeTimeRef.current?.showPicker?.();
                        } catch {
                          nativeTimeRef.current?.focus();
                        }
                      }}
                      className="w-8 h-8 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center text-[var(--text-secondary)] hover:tone-brand transition-colors cursor-pointer"
                      title="點選時間轉盤快速挑選"
                    >
                      <Clock className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Optional Hour/Minute Fine-Selector Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowTimeDropdowns((v) => !v)}
                    aria-expanded={showTimeDropdowns}
                    className={`h-8 px-2 rounded-lg border text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 ${
                      showTimeDropdowns
                        ? "pill-brand border-[var(--accent-brand)]/40"
                        : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                    title="展開／收合時分選單"
                  >
                    <span>細選</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showTimeDropdowns ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {manualTimeError && (
                  <p className="text-[length:var(--type-meta)] tone-cinnabar font-medium px-0.5">{manualTimeError}</p>
                )}
              </div>

              <div className="sm:col-span-5 surface-elevated rounded-xl px-3.5 py-2 flex flex-col justify-center text-xs">
                <span className="text-xs text-[var(--text-muted)]">對應傳統時辰（經度校正前）</span>
                <span className="font-bold tone-gold mt-0.5">
                  {SHICHEN_BUTTONS[activeShichenIdx]?.label}（{SHICHEN_BUTTONS[activeShichenIdx]?.range}:00）
                </span>
              </div>
            </div>

            {/* Optional Collapsible Hour & Minute Dropdowns */}
            {showTimeDropdowns && (
              <div className="grid grid-cols-2 gap-2 pt-0.5 animate-modal-fade">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">出生小時</label>
                  <select
                    value={state.hour}
                    onChange={(e) => onChange({ hour: Number(e.target.value) })}
                    className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-semibold mingli-field"
                  >
                    {Array.from({ length: 24 }, (_, h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, "0")} 時
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">出生分鐘</label>
                  <select
                    value={state.minute}
                    onChange={(e) => onChange({ minute: Number(e.target.value) })}
                    className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-semibold mingli-field"
                  >
                    {Array.from({ length: 60 }, (_, m) => (
                      <option key={m} value={m}>
                        {String(m).padStart(2, "0")} 分
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
            {SHICHEN_BUTTONS.map((sc, idx) => (
              <button
                key={sc.label}
                type="button"
                onClick={() => onChange({ hour: sc.hour, minute: sc.minute })}
                className={`py-2 px-1.5 rounded-xl text-center border transition-all cursor-pointer ${
                  activeShichenIdx === idx
                    ? "pill-gold font-bold"
                    : "surface-elevated border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <div className="text-xs font-semibold">{sc.label}</div>
                <div className="text-[length:var(--type-meta)] font-mono opacity-80">{sc.range}</div>
              </button>
            ))}
          </div>
        )}

        {/* Birth City with 1-Tap Hot Cities + Full 42-City Selector */}
        <div className="pt-2 border-t border-[var(--border-subtle)]/70 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <label className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 tone-gold" />
              出生地（自動校準經度真太陽時與歷史夏令時）
            </label>
            <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
              UTC{selectedCity.timezoneOffset >= 0 ? `+${selectedCity.timezoneOffset}` : selectedCity.timezoneOffset} · {selectedCity.longitude}°
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
            {hotCityItems.map((hc) => (
              <button
                key={hc.label}
                type="button"
                onClick={() => onChange({ cityIdx: hc.idx })}
                className={`px-2.5 py-1 rounded-full shrink-0 cursor-pointer transition-colors ${
                  state.cityIdx === hc.idx
                    ? "pill-indigo font-bold"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {hc.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-5 relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder="快搜全球城市（如：東京、溫哥華）"
                aria-label="搜尋出生地城市"
                className="w-full rounded-xl pl-8 pr-3 py-2 text-xs mingli-field"
              />
            </div>
            <div className="sm:col-span-7">
              <select
                value={state.cityIdx}
                onChange={(e) => onChange({ cityIdx: Number(e.target.value) })}
                aria-label="選擇出生地城市"
                className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm font-medium mingli-field"
              >
                {filteredCityOptions.map(({ c, idx }) => (
                  <option key={c.name} value={idx}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Step 04: Target Annual Luck Focus */}
      <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[length:var(--type-meta)] font-semibold leading-none flex items-center justify-center shrink-0">
              04
            </span>
            <div>
              <h4 className="text-xs sm:text-[13px] font-semibold flex items-center gap-1.5">
                <span>推算流年焦點</span>
                <span className="text-xs px-2 py-0.5 rounded-full pill-cinnabar font-mono font-semibold">
                  {state.targetYear} {targetYearGz.ganZhi}{targetYearGz.zodiac}年
                </span>
              </h4>
              <p className="text-xs text-[var(--text-muted)]">
                排盤後亦可直接在主畫面流年列一鍵切換年份，無須重開表單
              </p>
            </div>
          </div>

          {state.targetYear !== currentYearNow && (
            <button
              type="button"
              onClick={() => onChange({ targetYear: currentYearNow })}
              className="px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[length:var(--type-meta)] font-semibold tone-brand inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>回到今年</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap text-[length:var(--type-meta)]">
            {[
              { yr: currentYearNow - 1, tag: "去年" },
              { yr: currentYearNow, tag: "今年" },
              { yr: currentYearNow + 1, tag: "明年" },
              { yr: currentYearNow + 2, tag: "後年" },
            ].map(({ yr, tag }) => {
              const yrGz = getYearGanZhi(yr);
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => onChange({ targetYear: yr })}
                  className={`px-2.5 py-1.5 rounded-lg font-mono font-bold cursor-pointer transition-colors ${
                    state.targetYear === yr
                      ? "pill-cinnabar"
                      : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {yr} <span className="font-sans text-[length:var(--type-meta)] opacity-85">{yrGz.ganZhi}·{tag}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onChange({ targetYear: Math.max(1950, state.targetYear - 1) })}
              className="w-9 h-9 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-bold cursor-pointer"
              aria-label="減少流年"
            >
              −
            </button>
            <input
              type="number"
              min={1950}
              max={2080}
              value={state.targetYear}
              onChange={(e) => onChange({ targetYear: Number(e.target.value) || currentYearNow })}
              className="w-20 text-center rounded-xl px-2 py-1.5 text-sm mingli-field font-mono font-bold"
            />
            <button
              type="button"
              onClick={() => onChange({ targetYear: Math.min(2080, state.targetYear + 1) })}
              className="w-9 h-9 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-bold cursor-pointer"
              aria-label="增加流年"
            >
              +
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
