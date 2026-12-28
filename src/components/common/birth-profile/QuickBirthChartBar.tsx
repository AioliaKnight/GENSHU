"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  MapPin,
  Scale,
  ChevronUp,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";
import {
  daysInMonth,
  formatShortCity,
  getMaxBirthYear,
  getShichenIndex,
  HOT_CITY_NAMES,
  LUNAR_MONTH_NAMES,
  MIN_BIRTH_YEAR,
  parseManualBirthDate,
  parseManualBirthTime,
  SHICHEN_BUTTONS,
  type BirthFormState,
} from "./birthProfileHelpers";

export interface QuickBirthPreviewSnapshot {
  name: string;
  gender: "male" | "female";
  dateLabel: string;
  timeLabel: string;
  cityLabel: string;
  hasSavedMemory: boolean;
}

const DEFAULT_QUICK_STATE: BirthFormState = {
  name: "",
  formerName: "",
  profileTag: "本人",
  note: "",
  calendarType: "solar",
  isLeapMonth: false,
  year: 1993,
  month: 8,
  day: 18,
  hour: 9,
  minute: 30,
  unknownTime: false,
  gender: "female",
  cityIdx: 0,
  targetYear: new Date().getFullYear(),
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function clampCityIdx(idx: unknown): number {
  const n = Number(idx);
  if (Number.isInteger(n) && n >= 0 && n < CITY_PRESETS.length) return n;
  return 0;
}

export function QuickBirthChartBar({
  onLaunch,
  onSnapshotChange,
}: {
  onLaunch: (targetPath: "/overview" | "/cross") => void;
  onSnapshotChange?: (snapshot: QuickBirthPreviewSnapshot) => void;
}) {
  const [form, setForm] = useState<BirthFormState>(DEFAULT_QUICK_STATE);
  const [hasSavedMemory, setHasSavedMemory] = useState(false);
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const maxBirthYear = getMaxBirthYear();
  const maxDay = daysInMonth(form.year, form.month, form.calendarType);
  const safeDay = Math.min(form.day, maxDay);
  const currentDateStr = `${form.year}-${pad2(form.month)}-${pad2(safeDay)}`;
  const currentTimeStr = `${pad2(form.hour)}:${pad2(form.minute)}`;

  const [manualDateInput, setManualDateInput] = useState(currentDateStr);
  const [manualDateError, setManualDateError] = useState<string | null>(null);
  const [manualTimeInput, setManualTimeInput] = useState(currentTimeStr);
  const [manualTimeError, setManualTimeError] = useState<string | null>(null);

  const nativeDateRef = useRef<HTMLInputElement | null>(null);
  const nativeTimeRef = useRef<HTMLInputElement | null>(null);

  // Hydrate from shared STORAGE_KEYS.LAST_FORM so returning users see their exact saved profile
  useEffect(() => {
    const stored = readStorage<Partial<BirthFormState> | null>(STORAGE_KEYS.LAST_FORM, null);
    if (!stored) return;
    setHasSavedMemory(true);
    setForm((prev) => {
      const nextCal: "solar" | "lunar" = stored.calendarType === "lunar" ? "lunar" : "solar";
      const nextYear =
        typeof stored.year === "number" && stored.year >= MIN_BIRTH_YEAR && stored.year <= maxBirthYear
          ? stored.year
          : prev.year;
      const nextMonth =
        typeof stored.month === "number" && stored.month >= 1 && stored.month <= 12
          ? stored.month
          : prev.month;
      const cap = daysInMonth(nextYear, nextMonth, nextCal);
      const nextDay =
        typeof stored.day === "number" && stored.day >= 1 && stored.day <= cap
          ? stored.day
          : Math.min(prev.day, cap);
      const nextHour =
        typeof stored.hour === "number" && stored.hour >= 0 && stored.hour <= 23
          ? stored.hour
          : prev.hour;
      const nextMinute =
        typeof stored.minute === "number" && stored.minute >= 0 && stored.minute <= 59
          ? stored.minute
          : prev.minute;

      return {
        ...prev,
        ...stored,
        name: typeof stored.name === "string" ? stored.name : prev.name,
        formerName: typeof stored.formerName === "string" ? stored.formerName : prev.formerName,
        calendarType: nextCal,
        isLeapMonth: Boolean(stored.isLeapMonth),
        year: nextYear,
        month: nextMonth,
        day: nextDay,
        hour: nextHour,
        minute: nextMinute,
        unknownTime: Boolean(stored.unknownTime),
        gender: stored.gender === "male" ? "male" : "female",
        cityIdx: clampCityIdx(stored.cityIdx),
        targetYear:
          typeof stored.targetYear === "number" && stored.targetYear >= 1950 && stored.targetYear <= 2080
            ? stored.targetYear
            : new Date().getFullYear(),
      };
    });
  }, [maxBirthYear]);

  useEffect(() => {
    setManualDateInput(currentDateStr);
    setManualDateError(null);
  }, [currentDateStr]);

  useEffect(() => {
    setManualTimeInput(currentTimeStr);
    setManualTimeError(null);
  }, [currentTimeStr]);

  const activeShichenIdx = getShichenIndex(form.hour);
  const selectedCity = CITY_PRESETS[form.cityIdx] || CITY_PRESETS[0];
  const shortCity = formatShortCity(form.cityIdx);

  const hotCityItems = useMemo(() => {
    return HOT_CITY_NAMES.map((shortName) => {
      const idx = CITY_PRESETS.findIndex((c) => c.name.startsWith(shortName));
      return idx >= 0 ? { idx, label: shortName } : null;
    }).filter((x): x is { idx: number; label: string } => x !== null);
  }, []);

  // Broadcast live snapshot to Hero preview card
  useEffect(() => {
    if (!onSnapshotChange) return;
    const dateLabel =
      form.calendarType === "lunar"
        ? `農曆${form.isLeapMonth ? "閏" : ""}${LUNAR_MONTH_NAMES[form.month - 1]}${safeDay}日`
        : `陽曆 ${currentDateStr}`;
    const timeLabel = form.unknownTime
      ? "不知道出生時間"
      : `${currentTimeStr} ${SHICHEN_BUTTONS[activeShichenIdx]?.label || ""}`;
    onSnapshotChange({
      name: form.name.trim(),
      gender: form.gender,
      dateLabel,
      timeLabel,
      cityLabel: shortCity,
      hasSavedMemory,
    });
  }, [
    form.name,
    form.gender,
    form.calendarType,
    form.isLeapMonth,
    form.month,
    safeDay,
    currentDateStr,
    form.unknownTime,
    currentTimeStr,
    activeShichenIdx,
    shortCity,
    hasSavedMemory,
    onSnapshotChange,
  ]);

  const patchForm = (patch: Partial<BirthFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const applyManualDateText = (raw: string): BirthFormState | null => {
    const parsed = parseManualBirthDate(raw, form.calendarType, maxBirthYear);
    if (!parsed) {
      setManualDateError(`請輸入有效日期（例：1993-08-18、19930818 或 民82/8/18）`);
      return null;
    }
    setManualDateError(null);
    setManualDateInput(parsed.normalized);
    const next: BirthFormState = {
      ...form,
      year: parsed.year,
      month: parsed.month,
      day: parsed.day,
    };
    setForm(next);
    return next;
  };

  const applyManualTimeText = (raw: string): BirthFormState | null => {
    if (form.unknownTime) return form;
    const parsed = parseManualBirthTime(raw);
    if (!parsed) {
      setManualTimeError("請輸入有效時間（例：09:30 或 0930）");
      return null;
    }
    setManualTimeError(null);
    setManualTimeInput(parsed.normalized);
    const next: BirthFormState = {
      ...form,
      hour: parsed.hour,
      minute: parsed.minute,
      unknownTime: false,
    };
    setForm(next);
    return next;
  };

  const persistAndNavigate = (targetPath: "/overview" | "/cross") => {
    const dateValidated = applyManualDateText(manualDateInput);
    if (!dateValidated) return;
    const timeValidated = dateValidated.unknownTime
      ? dateValidated
      : (() => {
          const parsed = parseManualBirthTime(manualTimeInput);
          if (!parsed) {
            setManualTimeError("請輸入有效時間（例：09:30 或 0930）");
            return null;
          }
          setManualTimeError(null);
          return {
            ...dateValidated,
            hour: parsed.hour,
            minute: parsed.minute,
            unknownTime: false,
          };
        })();
    if (!timeValidated) return;

    const finalState: BirthFormState = {
      ...timeValidated,
      name: timeValidated.name.trim() || "緣主",
      targetYear: new Date().getFullYear(),
    };
    writeStorage(STORAGE_KEYS.LAST_FORM, finalState);
    writeStorage(STORAGE_KEYS.ONBOARDING_STATE, { dismissed: true, completed: true });
    onLaunch(targetPath);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    persistAndNavigate("/overview");
  };

  const monogramChar = (form.name.trim() || "緣").slice(0, 1);

  if (!isExpanded) {
    return (
      <div
        id="quick-start-form"
        className="mt-7 sm:mt-9 antique-frame rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4"
      >
        {hasSavedMemory ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif-editorial font-bold text-base shrink-0 ${
                  form.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                }`}
              >
                {monogramChar}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif-editorial text-sm font-bold text-[var(--text-main)] truncate">
                    {form.name.trim() || "已保存個人命盤"}
                  </span>
                  <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-jade font-semibold inline-flex items-center gap-1 shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    本機已記憶
                  </span>
                </div>
                <div className="text-[11.5px] font-mono text-[var(--text-muted)] truncate mt-0.5">
                  {form.gender === "male" ? "乾造" : "坤造"} ·{" "}
                  {form.calendarType === "lunar" ? `農曆${form.isLeapMonth ? "(閏)" : ""}` : "陽曆"}{" "}
                  {currentDateStr} ·{" "}
                  {form.unknownTime
                    ? "時辰待定"
                    : `${currentTimeStr} ${SHICHEN_BUTTONS[activeShichenIdx]?.label}`}{" "}
                  · {shortCity}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onLaunch("/overview")}
                className="btn-imperial btn-tactile px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>直接進入命盤</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onLaunch("/cross")}
                className="btn-secondary btn-tactile px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 tone-brand" />
                <span>十脈印證</span>
              </button>
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>修改生辰</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="seal-stamp seal-stamp-hanko text-[length:var(--type-meta)] shrink-0">速算</span>
              <p className="text-xs text-[var(--text-secondary)] truncate">
                想直接在此頁快速填寫生辰排盤？
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 rounded-xl surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 touch-manipulation"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 tone-brand" />
              <span>展開單頁快速表單</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      id="quick-start-form"
      onSubmit={handleSubmit}
      className="mt-7 sm:mt-9 antique-frame rounded-2xl p-4 sm:p-5 space-y-4"
    >
      {/* Top Identity Strip: Synchronized Monogram Seal + Calendar & Privacy Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/80">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif-editorial font-bold text-base shrink-0 ${
              form.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
            }`}
          >
            {monogramChar}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono tracking-[0.16em] uppercase tone-brand font-semibold">
                免註冊・建立個人命盤
              </span>
              {hasSavedMemory && (
                <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-jade font-semibold inline-flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  已載入上次資料
                </span>
              )}
            </div>
            <div className="text-xs sm:text-[13px] font-semibold text-[var(--text-main)] mt-0.5 truncate">
              {form.name.trim() || "輸入姓名與生辰"}
              <span className="font-normal text-[var(--text-muted)] ml-2 font-mono text-[length:var(--type-meta)]">
                {form.gender === "male" ? "男性" : "女性"} ·{" "}
                {form.calendarType === "lunar" ? `農曆${form.isLeapMonth ? "(閏)" : ""}` : "陽曆"}{" "}
                {currentDateStr} ·{" "}
                {form.unknownTime
                  ? "時辰待定"
                  : `${currentTimeStr} ${SHICHEN_BUTTONS[activeShichenIdx]?.label}`}
              </span>
            </div>
          </div>
        </div>

        {/* Solar / Lunar Switch + Leap Month + Collapse */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[length:var(--type-meta)] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span>收合</span>
          </button>
          <div className="inline-flex rounded-xl p-0.5 segmented-track text-[length:var(--type-meta)]">
            <button
              type="button"
              onClick={() => patchForm({ calendarType: "solar", isLeapMonth: false })}
              className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                form.calendarType === "solar"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              陽曆
            </button>
            <button
              type="button"
              onClick={() => patchForm({ calendarType: "lunar" })}
              className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                form.calendarType === "lunar"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              農曆
            </button>
          </div>
          {form.calendarType === "lunar" && (
            <label className="inline-flex items-center gap-1 text-[length:var(--type-meta)] px-2 py-1 rounded-lg surface-elevated cursor-pointer font-semibold">
              <input
                type="checkbox"
                checked={form.isLeapMonth}
                onChange={(e) => patchForm({ isLeapMonth: e.target.checked })}
                className="accent-[var(--accent-gold)]"
              />
              <span>閏月</span>
            </label>
          )}
        </div>
      </div>

      {/* Main 4-Column Unified Birth Fields: Name, Gender, Birth Date, Birth Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-start">
        {/* 1. Name (Links to 5-Grid Nameology & Dossier Seal) */}
        <div className="lg:col-span-3 space-y-1">
          <label
            htmlFor="qs-name"
            className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] flex items-center justify-between"
          >
            <span className="inline-flex items-center gap-1">
              <User className="w-3 h-3 tone-gold" />
              姓名／稱呼
            </span>
            <span className="text-[length:var(--type-meta)]">選填・同步看姓名解析</span>
          </label>
          <input
            id="qs-name"
            type="text"
            maxLength={24}
            placeholder="例：陳宇軒、林雅婷"
            value={form.name}
            onChange={(e) => patchForm({ name: e.target.value })}
            className="w-full h-11 px-3 rounded-xl mingli-field text-base sm:text-sm font-medium"
          />
        </div>

        {/* 2. Gender (Determines Dayun Direction) */}
        <div className="lg:col-span-3 space-y-1">
          <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] block">
            性別（影響運勢走向）
          </span>
          <div className="grid grid-cols-2 gap-1.5 h-11 p-1 rounded-xl segmented-track">
            {(
              [
                ["female", "女性"],
                ["male", "男性"],
              ] as const
            ).map(([val, label]) => {
              const active = form.gender === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => patchForm({ gender: val })}
                  className={`rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? val === "male"
                        ? "pill-indigo"
                        : "pill-cinnabar"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Birth Date (Unified Direct Keyboard + ROC Conversion + Native Picker) */}
        <div className="lg:col-span-3 space-y-1">
          <label
            htmlFor="qs-date"
            className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] flex items-center justify-between"
          >
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3 h-3 tone-gold" />
              {form.calendarType === "lunar" ? "農曆出生日期" : "陽曆出生日期"}
            </span>
            <span className="text-[length:var(--type-meta)] font-mono tone-gold">
              {form.calendarType === "lunar"
                ? `${form.isLeapMonth ? "閏" : ""}${LUNAR_MONTH_NAMES[form.month - 1]}${safeDay}日`
                : `民${form.year - 1911}年`}
            </span>
          </label>
          <div
            className={`flex items-center gap-1 h-11 px-2.5 rounded-xl mingli-field ${
              manualDateError ? "border-[var(--accent-cinnabar)]" : ""
            }`}
          >
            <input
              id="qs-date"
              type="text"
              inputMode="text"
              value={manualDateInput}
              onChange={(e) => {
                const val = e.target.value;
                setManualDateInput(val);
                setManualDateError(null);
                const parsed = parseManualBirthDate(val, form.calendarType, maxBirthYear);
                if (parsed && (val.length >= 8 || /[-/.]/.test(val))) {
                  patchForm({ year: parsed.year, month: parsed.month, day: parsed.day });
                }
              }}
              onBlur={() => applyManualDateText(manualDateInput)}
              placeholder="1993-08-18 或 民82/8/18"
              className="flex-1 min-w-0 bg-transparent text-base sm:text-sm font-mono font-bold text-[var(--text-main)] focus:outline-none"
            />
            {form.calendarType === "solar" && (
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
                  className="w-7 h-7 rounded-lg surface-card border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
                  title="點選日曆快速挑選"
                >
                  <Calendar className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
          {manualDateError && (
            <p className="text-xs tone-cinnabar font-medium">{manualDateError}</p>
          )}
        </div>

        {/* 4. Birth Time (Unified Keyboard + Native Picker + Unknown-Time Toggle) */}
        <div className="lg:col-span-3 space-y-1">
          <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] flex items-center justify-between gap-1">
            <label htmlFor="qs-time" className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3 tone-gold" />
              出生時間
            </label>
            <button
              type="button"
              onClick={() => patchForm({ unknownTime: !form.unknownTime })}
              className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                form.unknownTime
                  ? "pill-ochre"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] underline decoration-dotted"
              }`}
            >
              {form.unknownTime ? "已設時辰待定" : "不確定時辰？"}
            </button>
          </div>
          {form.unknownTime ? (
            <div className="h-11 px-3 rounded-xl surface-elevated border border-[var(--border-subtle)] flex items-center justify-between text-xs">
              <span className="font-semibold tone-gold">不知道時間也能算（準確度 82%+）</span>
              <button
                type="button"
                onClick={() => patchForm({ unknownTime: false })}
                className="text-[length:var(--type-meta)] font-semibold tone-brand hover:underline cursor-pointer"
              >
                補填時間
              </button>
            </div>
          ) : (
            <div
              className={`flex items-center gap-1 h-11 px-2.5 rounded-xl mingli-field ${
                manualTimeError ? "border-[var(--accent-cinnabar)]" : ""
              }`}
            >
              <input
                id="qs-time"
                type="text"
                inputMode="numeric"
                value={manualTimeInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setManualTimeInput(val);
                  setManualTimeError(null);
                  const parsed = parseManualBirthTime(val);
                  if (parsed && (val.includes(":") || val.length === 4)) {
                    patchForm({ hour: parsed.hour, minute: parsed.minute, unknownTime: false });
                  }
                }}
                onBlur={() => applyManualTimeText(manualTimeInput)}
                placeholder="09:30 或 0930"
                className="flex-1 min-w-0 bg-transparent text-base sm:text-sm font-mono font-bold text-[var(--text-main)] focus:outline-none"
              />
              <span className="text-[length:var(--type-meta)] font-semibold tone-gold shrink-0">
                {SHICHEN_BUTTONS[activeShichenIdx]?.label}
              </span>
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
                  className="w-7 h-7 rounded-lg surface-card border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
                  title="點選時間轉盤"
                >
                  <Clock className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
          {manualTimeError && (
            <p className="text-xs tone-cinnabar font-medium">{manualTimeError}</p>
          )}
        </div>
      </div>

      {/* Bottom Action & True-Solar-Time City Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]/70">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowCityPicker((v) => !v)}
            aria-expanded={showCityPicker}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] cursor-pointer transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 tone-gold shrink-0" />
            <span>出生地：{shortCity}</span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              ({selectedCity.longitude}°)
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform ${
                showCityPicker ? "rotate-180" : ""
              }`}
            />
          </button>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] hidden md:inline">
            支援直接輸入民國年，生日資料只存在你的裝置裡
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => persistAndNavigate("/cross")}
            className="btn-secondary btn-tactile h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5 tone-brand" />
            <span>東西方交叉對照</span>
          </button>
          <button
            type="submit"
            className="btn-imperial btn-tactile h-10 px-5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer flex-1 sm:flex-none"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>免費查看我的命盤</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expandable Birth City Picker (Shared 9 Hot Cities + Full 42-City Selector) */}
      {showCityPicker && (
        <div className="pt-3 border-t border-[var(--border-subtle)]/70 space-y-2.5 animate-modal-fade">
          <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
            <span className="text-[var(--text-muted)] font-semibold mr-1">熱門城市：</span>
            {hotCityItems.map((hc) => (
              <button
                key={hc.label}
                type="button"
                onClick={() => patchForm({ cityIdx: hc.idx })}
                className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                  form.cityIdx === hc.idx
                    ? "pill-indigo font-bold"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {hc.label}
              </button>
            ))}
          </div>
          <select
            aria-label="選擇出生城市（真太陽時經度校準）"
            value={form.cityIdx}
            onChange={(e) => patchForm({ cityIdx: Number(e.target.value) })}
            className="w-full rounded-xl px-3 py-2 text-sm font-medium mingli-field"
          >
            {CITY_PRESETS.map((c, idx) => (
              <option key={c.name} value={idx}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </form>
  );
}
