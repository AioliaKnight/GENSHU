"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Download,
  Home,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { OnboardingArtCards } from "@/components/onboarding/OnboardingArtCards";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import {
  daysInMonth,
  formatShortCity,
  getBirthYears,
  getMaxBirthYear,
  getShichenIndex,
  HOT_CITY_NAMES,
  LUNAR_MONTH_NAMES,
  SHICHEN_BUTTONS,
  type BirthFormState,
  type SavedProfileItem,
} from "@/components/common/birth-profile/birthProfileHelpers";
import {
  renderOnboardingMonographPng,
  type MonographCardVariant,
} from "@/lib/renderers/onboardingMonographRenderer";
import {
  STORAGE_KEYS,
  buildAnalysisCacheKey,
  readStorage,
  setCachedChartAnalysis,
  writeStorage,
} from "@/lib/storage";
import type { BirthInput, Gender, UnifiedAnalysisResponse } from "@/lib/types";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

type Phase = "wizard" | "calibrating" | "reveal";
type StepIndex = 0 | 1 | 2 | 3;

const CALIBRATION_STAGES = [
  { code: "01", title: "校準經緯與均時差", sub: "計算出生地真太陽時" },
  { code: "02", title: "排定四柱與紫微十二宮", sub: "推演東方五脈原局" },
  { code: "03", title: "交會星盤三印與十脈共振", sub: "凝練你的原廠典藏字卡" },
] as const;

const CARD_TABS: Array<{ id: MonographCardVariant; label: string }> = [
  { id: "origin", label: "原廠三印" },
  { id: "axiom", label: "能量宣言" },
  { id: "harmonic", label: "十脈星圖" },
];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Choreographed Celestial Armillary Calibration Animation
 * Turns real deterministic chart computation into a serene astronomical ritual.
 */
function CelestialCalibrationStage({ stageIndex }: { stageIndex: number }) {
  const prefersReduced = useReducedMotion();
  const stage = CALIBRATION_STAGES[Math.min(stageIndex, CALIBRATION_STAGES.length - 1)];

  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const r1 = isMajor ? 88 : 94;
    const r2 = 102;
    return {
      x1: (110 + Math.cos(a) * r1).toFixed(2),
      y1: (110 + Math.sin(a) * r1).toFixed(2),
      x2: (110 + Math.cos(a) * r2).toFixed(2),
      y2: (110 + Math.sin(a) * r2).toFixed(2),
      isMajor,
    };
  });

  return (
    <motion.div
      key="calibrating"
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35, ease: SONG_EASE }}
      className="flex-1 flex flex-col items-center justify-center text-center py-8 space-y-8"
    >
      <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center select-none">
        {/* Soft Celadon Breathing Core */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-8 rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-brand) 16%, transparent) 0%, transparent 72%)",
          }}
          animate={
            prefersReduced
              ? undefined
              : { scale: [0.92, 1.08, 0.92], opacity: [0.55, 1, 0.55] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Outer Graduated Degree Dial */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="110"
            cy="110"
            r="102"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="0.9"
          />
          {ticks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? "var(--accent-gold)" : "var(--border-strong)"}
              strokeWidth={t.isMajor ? "1.4" : "0.8"}
            />
          ))}
          <circle cx="110" cy="8" r="3.6" fill="var(--accent-gold)" />
        </motion.svg>

        {/* Middle Counter-Rotating Armillary Ring */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="110"
            cy="110"
            r="74"
            fill="none"
            stroke="var(--accent-brand)"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            strokeDasharray="28 10 6 10"
          />
          <circle cx="184" cy="110" r="3" fill="var(--accent-cinnabar)" />
        </motion.svg>

        {/* Inner Stipple Ring */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: 180 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="110"
            cy="110"
            r="52"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </motion.svg>

        {/* Center Brand Seal */}
        <motion.div
          className="relative z-10 w-20 h-20 rounded-full surface-card border border-[var(--border-strong)] flex items-center justify-center"
          animate={prefersReduced ? undefined : { scale: [0.97, 1.03, 0.97] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <BrandEmblem size={44} kiln="flagship" />
        </motion.div>
      </div>

      {/* Animated Calibration Caption */}
      <div className="min-h-[64px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.code}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="space-y-1.5"
          >
            <div className="text-[10.5px] font-mono tracking-[0.22em] tone-gold font-bold">
              CALIBRATING · {stage.code} / 03
            </div>
            <div className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
              {stage.title}
            </div>
            <div className="text-xs text-[var(--text-muted)]">{stage.sub}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal 3-Dot Stage Progress */}
      <div className="flex items-center gap-2" aria-hidden="true">
        {CALIBRATION_STAGES.map((s, idx) => (
          <span
            key={s.code}
            className={`h-1 rounded-full transition-all duration-300 ${
              idx <= stageIndex
                ? "w-7 bg-[var(--accent-brand)]"
                : "w-2 bg-[var(--border-strong)]"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

export function RitualOnboardingClient() {
  const prefersReduced = useReducedMotion();
  const [isYin, setIsYin] = useState(false);

  const [phase, setPhase] = useState<Phase>("wizard");
  const [step, setStep] = useState<StepIndex>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [calibrationStage, setCalibrationStage] = useState(0);

  // Birth input state
  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender>("female");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [isLeapMonth, setIsLeapMonth] = useState(false);
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(30);
  const [unknownTime, setUnknownTime] = useState(false);
  const [cityIdx, setCityIdx] = useState(0);
  const [cityQuery, setCityQuery] = useState("");

  // Reveal state
  const [analysis, setAnalysis] = useState<UnifiedAnalysisResponse | null>(null);
  const [activeCard, setActiveCard] = useState<MonographCardVariant>("origin");
  const [exportingPng, setExportingPng] = useState(false);

  const maxBirthYear = useMemo(() => getMaxBirthYear(), []);
  const birthYears = useMemo(() => getBirthYears(maxBirthYear), [maxBirthYear]);
  const maxDay = daysInMonth(year, month, calendarType);
  const safeDay = Math.min(day, maxDay);
  const activeShichenIdx = getShichenIndex(hour);
  const selectedCity = CITY_PRESETS[cityIdx] || CITY_PRESETS[0];

  useEffect(() => {
    try {
      const savedTheme = readStorage<"paper" | "ink" | null>(STORAGE_KEYS.THEME, null);
      if (savedTheme === "ink") {
        document.documentElement.classList.add("theme-ink");
        setIsYin(true);
      } else {
        document.documentElement.classList.remove("theme-ink");
        setIsYin(false);
      }

      const lastForm = readStorage<BirthFormState | null>(STORAGE_KEYS.LAST_FORM, null);
      if (lastForm) {
        if (lastForm.name) setName(lastForm.name);
        setGender(lastForm.gender === "male" ? "male" : "female");
        setCalendarType(lastForm.calendarType === "lunar" ? "lunar" : "solar");
        setIsLeapMonth(Boolean(lastForm.isLeapMonth));
        if (lastForm.year) setYear(lastForm.year);
        if (lastForm.month) setMonth(lastForm.month);
        if (lastForm.day) setDay(lastForm.day);
        if (typeof lastForm.hour === "number") setHour(lastForm.hour);
        if (typeof lastForm.minute === "number") setMinute(lastForm.minute);
        setUnknownTime(Boolean(lastForm.unknownTime));
        if (typeof lastForm.cityIdx === "number" && CITY_PRESETS[lastForm.cityIdx]) {
          setCityIdx(lastForm.cityIdx);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    writeStorage(STORAGE_KEYS.THEME, next ? "ink" : "paper");
  };

  const goNext = () => {
    if (step < 3) {
      setDirection(1);
      setStep((s) => (s + 1) as StepIndex);
    } else {
      void handleStartCalibration();
    }
  };

  const goBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => (s - 1) as StepIndex);
    }
  };

  const hotCities = useMemo(() => {
    return HOT_CITY_NAMES.map((shortName) => {
      const idx = CITY_PRESETS.findIndex((c) => c.name.startsWith(shortName));
      return idx >= 0 ? { idx, shortName, preset: CITY_PRESETS[idx] } : null;
    }).filter((x): x is { idx: number; shortName: string; preset: (typeof CITY_PRESETS)[number] } =>
      Boolean(x)
    );
  }, []);

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return [];
    return CITY_PRESETS.map((preset, idx) => ({ idx, preset })).filter((item) =>
      item.preset.name.toLowerCase().includes(q)
    );
  }, [cityQuery]);

  const birthSummary = `${calendarType === "lunar" ? "農曆" : "陽曆"} ${year}.${pad2(month)}.${pad2(safeDay)}${
    unknownTime ? " · 時辰待定" : ` · ${pad2(hour)}:${pad2(minute)}`
  }`;

  const handleStartCalibration = async () => {
    const finalName = name.trim() || "緣主";
    const targetYear = new Date().getFullYear();
    const formState: BirthFormState = {
      name: finalName,
      formerName: "",
      profileTag: "本人",
      calendarType,
      isLeapMonth: calendarType === "lunar" ? isLeapMonth : false,
      year,
      month,
      day: safeDay,
      hour,
      minute,
      unknownTime,
      gender,
      cityIdx,
      targetYear,
    };

    const payload: BirthInput = {
      name: finalName,
      calendarType,
      isLeapMonth: calendarType === "lunar" ? isLeapMonth : false,
      unknownTime,
      date: `${year}-${pad2(month)}-${pad2(safeDay)}`,
      time: `${pad2(hour)}:${pad2(minute)}`,
      gender,
      city: selectedCity.name,
      longitude: selectedCity.longitude,
      latitude: selectedCity.latitude,
      timezoneOffset: selectedCity.timezoneOffset,
      targetYear,
    };

    setPhase("calibrating");
    setCalibrationStage(0);

    const t1 = window.setTimeout(() => setCalibrationStage(1), prefersReduced ? 120 : 760);
    const t2 = window.setTimeout(() => setCalibrationStage(2), prefersReduced ? 240 : 1520);
    const minWait = new Promise<void>((resolve) =>
      window.setTimeout(resolve, prefersReduced ? 380 : 2250)
    );

    try {
      const fetchPromise = fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then(async (res) => {
        const json = (await res.json()) as UnifiedAnalysisResponse & { error?: string };
        if (!res.ok) throw new Error(json.error || "排盤計算失敗，請檢查出生日期");
        return json;
      });

      const [result] = await Promise.all([fetchPromise, minWait]);

      // Persist form & upsert pinned profile so /home and /overview load instantly
      writeStorage(STORAGE_KEYS.LAST_FORM, formState);
      const existing = readStorage<SavedProfileItem[]>(STORAGE_KEYS.SAVED_PROFILES, []);
      const safeExisting = Array.isArray(existing) ? existing : [];
      const newProfileId = `ritual_${Date.now()}`;
      const matchIdx = safeExisting.findIndex(
        (p) => p.name === finalName && p.date === payload.date && p.time === payload.time
      );
      const profileEntry: SavedProfileItem = {
        id: matchIdx >= 0 ? safeExisting[matchIdx].id : newProfileId,
        name: finalName,
        tag: "本人",
        pinned: true,
        updatedAt: new Date().toISOString().slice(0, 10),
        calendarType,
        isLeapMonth: formState.isLeapMonth,
        date: payload.date,
        time: payload.time,
        unknownTime,
        gender,
        cityIdx,
      };
      const updatedProfiles =
        matchIdx >= 0
          ? safeExisting.map((p, i) => (i === matchIdx ? profileEntry : p))
          : [profileEntry, ...safeExisting].slice(0, 30);
      writeStorage(STORAGE_KEYS.SAVED_PROFILES, updatedProfiles);

      const cacheKey = buildAnalysisCacheKey(payload);
      void setCachedChartAnalysis(
        cacheKey,
        `${finalName} · ${payload.date} (${targetYear})`,
        result
      );

      setAnalysis(result);
      setActiveCard("origin");
      setPhase("reveal");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "排盤計算異常，請重試";
      toast.error(msg);
      setPhase("wizard");
    } finally {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    }
  };

  const handleDownloadArtCard = async () => {
    if (!analysis || exportingPng) return;
    setExportingPng(true);
    try {
      const dataUrl = renderOnboardingMonographPng(analysis, {
        variant: activeCard,
        isYin,
        userName: name.trim() || "緣主",
        birthSummary,
        cityShort: formatShortCity(cityIdx),
      });
      if (!dataUrl) {
        toast.error("目前瀏覽器暫不支援圖卡匯出");
        return;
      }
      const link = document.createElement("a");
      link.download = `genshu-${activeCard}-${year}${pad2(month)}${pad2(safeDay)}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("已匯出高解析 9:16 典藏字卡 PNG");
    } catch {
      toast.error("字卡匯出失敗，請再試一次");
    } finally {
      setExportingPng(false);
    }
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReduced ? { opacity: 1 } : { opacity: 0, x: dir > 0 ? 22 : -22 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      prefersReduced ? { opacity: 1 } : { opacity: 0, x: dir > 0 ? -22 : 22 },
  };

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip">
        {/* Top Architectural Hairline */}
        <div className="header-brand-hairline w-full" aria-hidden="true" />

        {/* Minimal Sticky Top Bar */}
        <header className="relative z-20 pt-[env(safe-area-inset-top)]">
          <div className="max-w-lg mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            {phase === "wizard" && step > 0 ? (
              <button
                type="button"
                onClick={goBack}
                className="min-h-[40px] min-w-[40px] -ml-1.5 inline-flex items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                aria-label="返回上一步"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <Link
                href="/home"
                className="min-h-[40px] -ml-1.5 px-2 inline-flex items-center gap-1.5 rounded-xl text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>書房</span>
              </Link>
            )}

            {/* 4-Segment Progress Hairline (visible during wizard) */}
            {phase === "wizard" ? (
              <div className="flex-1 max-w-[180px] flex items-center gap-1.5" aria-label={`步驟 ${step + 1} / 4`}>
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="h-[2.5px] flex-1 rounded-full bg-[var(--border-subtle)] overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-[var(--accent-brand)]"
                      initial={false}
                      animate={{ width: idx <= step ? "100%" : "0%" }}
                      transition={{ duration: 0.3, ease: SONG_EASE }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-[10.5px] font-mono tracking-[0.2em] text-[var(--text-muted)]">
                GENSHU · 玄樞
              </span>
            )}

            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </div>
        </header>

        {/* Main Centered Editorial Stage */}
        <main
          id="main-content"
          className="relative z-10 flex-1 flex flex-col max-w-lg w-full mx-auto px-5 sm:px-6 pt-4 pb-[max(1.75rem,env(safe-area-inset-bottom))]"
        >
          <AnimatePresence mode="wait">
            {/* PHASE 1: FOUR-STEP MINIMALIST RITUAL WIZARD */}
            {phase === "wizard" && (
              <motion.div
                key="wizard-stage"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex flex-col justify-between gap-6"
              >
                <div className="flex-1 flex flex-col justify-center py-4">
                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    {/* STEP 01: NAME & POLARITY */}
                    {step === 0 && (
                      <motion.section
                        key="step-0"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: SONG_EASE }}
                        className="space-y-8 text-center"
                      >
                        <div className="space-y-3">
                          <div className="text-[10.5px] font-mono tracking-[0.24em] tone-gold font-bold">
                            01 / 04 · ORIGIN NAME
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            我們該如何稱呼你？
                          </h1>
                          <p className="text-xs text-[var(--text-muted)]">
                            用於生成你的專屬天賦字卡與命盤印記
                          </p>
                        </div>

                        <div className="space-y-6">
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") goNext();
                            }}
                            placeholder="輸入姓名或暱稱（可留白）"
                            maxLength={24}
                            autoFocus
                            className="w-full bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-brand)] focus:outline-none py-3 text-center font-serif-editorial text-2xl text-[var(--text-main)] placeholder:text-[var(--text-muted)]/55 transition-colors"
                          />

                          {/* Polarity Segmented Pill */}
                          <div className="inline-grid grid-cols-2 p-1 rounded-xl surface-card border border-[var(--border-subtle)] w-full max-w-[260px]">
                            {(
                              [
                                { id: "female", label: "坤造・女" },
                                { id: "male", label: "乾造・男" },
                              ] as const
                            ).map((g) => {
                              const active = gender === g.id;
                              return (
                                <button
                                  key={g.id}
                                  type="button"
                                  onClick={() => setGender(g.id)}
                                  className={`relative min-h-[40px] rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                                    active ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="onboarding-gender-pill"
                                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                                      className="absolute inset-0 rounded-lg surface-elevated border border-[var(--border-strong)]/60"
                                    />
                                  )}
                                  <span className="relative z-10">{g.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.section>
                    )}

                    {/* STEP 02: DATE OF BIRTH */}
                    {step === 1 && (
                      <motion.section
                        key="step-1"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: SONG_EASE }}
                        className="space-y-7 text-center"
                      >
                        <div className="space-y-3">
                          <div className="text-[10.5px] font-mono tracking-[0.24em] tone-gold font-bold">
                            02 / 04 · SOLAR OR LUNAR DATE
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            你來到世界的那一天？
                          </h1>
                        </div>

                        {/* Solar / Lunar Switch */}
                        <div className="flex items-center justify-center gap-3">
                          <div className="inline-grid grid-cols-2 p-1 rounded-xl surface-card border border-[var(--border-subtle)] w-48">
                            {(
                              [
                                { id: "solar", label: "陽曆（國曆）" },
                                { id: "lunar", label: "農曆（陰曆）" },
                              ] as const
                            ).map((cal) => {
                              const active = calendarType === cal.id;
                              return (
                                <button
                                  key={cal.id}
                                  type="button"
                                  onClick={() => setCalendarType(cal.id)}
                                  className={`relative min-h-[36px] rounded-lg text-xs font-semibold cursor-pointer ${
                                    active ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="onboarding-cal-pill"
                                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                                      className="absolute inset-0 rounded-lg surface-elevated border border-[var(--border-strong)]/60"
                                    />
                                  )}
                                  <span className="relative z-10">{cal.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          {calendarType === "lunar" && (
                            <button
                              type="button"
                              onClick={() => setIsLeapMonth((v) => !v)}
                              className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                                isLeapMonth
                                  ? "pill-brand border-[var(--accent-brand)]"
                                  : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)]"
                              }`}
                            >
                              閏月
                            </button>
                          )}
                        </div>

                        {/* Oversized Date Readout */}
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.08em] text-[var(--text-main)] tabular-nums">
                          {year}
                          <span className="text-[var(--text-muted)] mx-1.5">.</span>
                          {pad2(month)}
                          <span className="text-[var(--text-muted)] mx-1.5">.</span>
                          {pad2(safeDay)}
                        </div>

                        {/* Crisp 3-Column Selectors */}
                        <div className="grid grid-cols-3 gap-2.5 text-left">
                          <label className="space-y-1">
                            <span className="block text-[10px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                              年份
                            </span>
                            <select
                              value={year}
                              onChange={(e) => setYear(Number(e.target.value))}
                              className="w-full min-h-[44px] px-3 rounded-xl surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                            >
                              {birthYears.map((y) => (
                                <option key={y} value={y}>
                                  {y}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="space-y-1">
                            <span className="block text-[10px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                              月份
                            </span>
                            <select
                              value={month}
                              onChange={(e) => setMonth(Number(e.target.value))}
                              className="w-full min-h-[44px] px-3 rounded-xl surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                            >
                              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                                <option key={m} value={m}>
                                  {calendarType === "lunar" ? LUNAR_MONTH_NAMES[m - 1] : `${m} 月`}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="space-y-1">
                            <span className="block text-[10px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                              日期
                            </span>
                            <select
                              value={safeDay}
                              onChange={(e) => setDay(Number(e.target.value))}
                              className="w-full min-h-[44px] px-3 rounded-xl surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                            >
                              {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
                                <option key={d} value={d}>
                                  {d} 日
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                      </motion.section>
                    )}

                    {/* STEP 03: EXACT BIRTH TIME */}
                    {step === 2 && (
                      <motion.section
                        key="step-2"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: SONG_EASE }}
                        className="space-y-6 text-center"
                      >
                        <div className="space-y-2.5">
                          <div className="text-[10.5px] font-mono tracking-[0.24em] tone-gold font-bold">
                            03 / 04 · EXACT MOMENT
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            記得那一刻的時間嗎？
                          </h1>
                          <p className="text-xs text-[var(--text-muted)]">
                            精準至分鐘可定紫微命宮與上升星座
                          </p>
                        </div>

                        {!unknownTime ? (
                          <div className="space-y-5">
                            <div className="font-mono text-4xl font-bold tracking-[0.1em] text-[var(--text-main)] tabular-nums">
                              {pad2(hour)}
                              <span className="text-[var(--text-muted)] mx-1">:</span>
                              {pad2(minute)}
                            </div>

                            <div className="grid grid-cols-2 gap-3 max-w-[260px] mx-auto text-left">
                              <label className="space-y-1">
                                <span className="block text-[10px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                                  時（24H）
                                </span>
                                <select
                                  value={hour}
                                  onChange={(e) => setHour(Number(e.target.value))}
                                  className="w-full min-h-[44px] px-3 rounded-xl surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                                >
                                  {Array.from({ length: 24 }, (_, h) => (
                                    <option key={h} value={h}>
                                      {pad2(h)} 時
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <label className="space-y-1">
                                <span className="block text-[10px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                                  分
                                </span>
                                <select
                                  value={minute}
                                  onChange={(e) => setMinute(Number(e.target.value))}
                                  className="w-full min-h-[44px] px-3 rounded-xl surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                                >
                                  {Array.from({ length: 60 }, (_, m) => (
                                    <option key={m} value={m}>
                                      {pad2(m)} 分
                                    </option>
                                  ))}
                                </select>
                              </label>
                            </div>

                            {/* Compact Wrapped Shichen Quick Grid (Zero Horizontal Scroll) */}
                            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 pt-1">
                              {SHICHEN_BUTTONS.slice(0, 12).map((sc, idx) => {
                                const isSel = activeShichenIdx === idx;
                                return (
                                  <button
                                    key={sc.label}
                                    type="button"
                                    onClick={() => {
                                      setHour(sc.hour);
                                      setMinute(sc.minute);
                                    }}
                                    className={`min-h-[36px] rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                                      isSel
                                        ? "pill-brand border-[var(--accent-brand)]"
                                        : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                                    }`}
                                  >
                                    {sc.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <div className="rounded-2xl surface-card border border-[var(--border-subtle)] p-5 text-xs text-[var(--text-secondary)] leading-relaxed">
                            系統將自動切換為「三柱實算模式」，精準保留日主、月令與星盤太陽月亮，並標示需時辰項目。
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setUnknownTime((v) => !v)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-brand)] cursor-pointer transition-colors"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>
                            {unknownTime ? "我想輸入精準出生時間" : "不確定出生時間，先以三柱排盤"}
                          </span>
                        </button>
                      </motion.section>
                    )}

                    {/* STEP 04: ORIGIN CITY & COORDINATES */}
                    {step === 3 && (
                      <motion.section
                        key="step-3"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: SONG_EASE }}
                        className="space-y-6 text-center"
                      >
                        <div className="space-y-2.5">
                          <div className="text-[10.5px] font-mono tracking-[0.24em] tone-gold font-bold">
                            04 / 04 · ORIGIN COORDINATES
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            你的第一口呼吸，在哪裡？
                          </h1>
                          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                            <MapPin className="w-3.5 h-3.5 tone-brand" />
                            <span>
                              {selectedCity.name} · {selectedCity.latitude.toFixed(2)}°N
                            </span>
                          </div>
                        </div>

                        {/* Search City Input (16px text-base prevents iOS Safari zoom) */}
                        <div className="relative">
                          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="search"
                            value={cityQuery}
                            onChange={(e) => setCityQuery(e.target.value)}
                            placeholder="搜尋全球 42 座出生城市…"
                            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl surface-card border border-[var(--border-strong)] text-base text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-brand)]"
                          />
                        </div>

                        {/* Search Results or 3x3 Hot Cities Grid */}
                        {cityQuery.trim() ? (
                          <div className="grid grid-cols-2 gap-2 text-left">
                            {filteredCities.length === 0 ? (
                              <div className="col-span-2 text-xs text-[var(--text-muted)] py-4 text-center">
                                找不到相近城市，請改選鄰近都會區
                              </div>
                            ) : (
                              filteredCities.slice(0, 8).map((item) => {
                                const active = item.idx === cityIdx;
                                return (
                                  <button
                                    key={item.preset.name}
                                    type="button"
                                    onClick={() => {
                                      setCityIdx(item.idx);
                                      setCityQuery("");
                                    }}
                                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                      active
                                        ? "pill-brand border-[var(--accent-brand)]"
                                        : "surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)]"
                                    }`}
                                  >
                                    <span className="truncate">{item.preset.name.split(" ")[0]}</span>
                                    {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                                  </button>
                                );
                              })
                            )}
                          </div>
                        ) : (
                          <div className="grid grid-cols-3 gap-2">
                            {hotCities.map((c) => {
                              const active = c.idx === cityIdx;
                              return (
                                <motion.button
                                  key={c.shortName}
                                  type="button"
                                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                                  onClick={() => setCityIdx(c.idx)}
                                  className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                                    active
                                      ? "pill-brand border-[var(--accent-brand)] font-bold"
                                      : "surface-card border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                                  }`}
                                >
                                  {c.shortName}
                                </motion.button>
                              );
                            })}
                          </div>
                        )}
                      </motion.section>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Action Button */}
                <div className="space-y-3 pt-2">
                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    onClick={goNext}
                    className="w-full min-h-[50px] px-6 py-3 rounded-xl btn-imperial text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {step === 3 ? (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>開啟我的天賦字卡</span>
                      </>
                    ) : (
                      <>
                        <span>下一步</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>

                  {step === 0 && (
                    <div className="text-center">
                      <Link
                        href="/home"
                        className="text-[11.5px] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                      >
                        稍後再設定，先瀏覽書房
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* PHASE 2: CHOREOGRAPHED CELESTIAL CALIBRATION */}
            {phase === "calibrating" && (
              <CelestialCalibrationStage stageIndex={calibrationStage} />
            )}

            {/* PHASE 3: COLLECTIBLE ART-EDITORIAL TYPOGRAPHY CARDS REVEAL */}
            {phase === "reveal" && analysis && (
              <motion.div
                key="reveal-stage"
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: SONG_EASE }}
                className="flex-1 flex flex-col justify-between gap-5 py-1"
              >
                <div className="space-y-4">
                  {/* Card Deck Header & 3-Segment Switcher */}
                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="tablist"
                      aria-label="典藏字卡樣式"
                      className="inline-grid grid-cols-3 p-0.5 rounded-xl surface-card border border-[var(--border-subtle)] flex-1"
                    >
                      {CARD_TABS.map((t) => {
                        const active = activeCard === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveCard(t.id)}
                            className={`relative min-h-[36px] rounded-[10px] text-xs font-semibold cursor-pointer transition-colors ${
                              active
                                ? "text-[var(--text-main)]"
                                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="onboarding-card-tab"
                                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                                className="absolute inset-0 rounded-[10px] surface-elevated border border-[var(--border-strong)]/60"
                              />
                            )}
                            <span className="relative z-10">{t.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(0);
                        setPhase("wizard");
                      }}
                      className="min-h-[38px] min-w-[38px] rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                      aria-label="重新調整生辰"
                      title="重新調整生辰"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Art-Editorial Typography Card */}
                  <OnboardingArtCards
                    analysis={analysis}
                    variant={activeCard}
                    userName={name.trim() || "緣主"}
                    birthSummary={birthSummary}
                    cityShort={formatShortCity(cityIdx)}
                  />
                </div>

                {/* Reveal Footer Actions */}
                <div className="space-y-2.5 pt-1">
                  <motion.div whileTap={prefersReduced ? undefined : { scale: 0.985 }}>
                    <Link
                      href="/overview"
                      className="w-full min-h-[48px] px-5 py-3 rounded-xl btn-imperial text-sm font-bold inline-flex items-center justify-center gap-2"
                    >
                      <span>進入完整十脈總論</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <motion.button
                      type="button"
                      disabled={exportingPng}
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      onClick={handleDownloadArtCard}
                      className="min-h-[44px] px-3.5 py-2.5 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 tone-brand" />
                      <span>{exportingPng ? "生成中…" : "存成典藏字卡"}</span>
                    </motion.button>

                    <Link
                      href="/home"
                      className="min-h-[44px] px-3.5 py-2.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Home className="w-3.5 h-3.5" />
                      <span>前往 APP 首頁</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
