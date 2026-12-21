"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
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
import { BrandLockup, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { SongVermilionChop } from "@/components/common/EditorialPrimitives";
import { CelestialCalibrationMandala } from "@/components/common/InteractiveAstrolabeOrb";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";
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
  applySavedTheme,
  readStorage,
  setCachedChartAnalysis,
  writeStorage,
  writeThemeMode,
} from "@/lib/storage";
import { usePreferredHomeHref } from "@/lib/useIsStandalonePwa";
import type { BirthInput, Gender, UnifiedAnalysisResponse } from "@/lib/types";
import { SAMPLE_CHART, SAMPLE_VALUE_LABEL } from "@/lib/sampleChart";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

type Phase = "wizard" | "calibrating" | "reveal";
type StepIndex = 0 | 1 | 2 | 3;

const WIZARD_SEALS: Array<{ step: StepIndex; glyph: string; label: string }> = [
  { step: 0, glyph: "名", label: "立名" },
  { step: 1, glyph: "日", label: "定日" },
  { step: 2, glyph: "時", label: "刻時" },
  { step: 3, glyph: "地", label: "尋地" },
];

const SHICHEN_POETIC_NAMES = [
  "子時 · 夜半",
  "丑時 · 雞鳴",
  "寅時 · 平旦",
  "卯時 · 日出",
  "辰時 · 食時",
  "巳時 · 隅中",
  "午時 · 日中",
  "未時 · 日昳",
  "申時 · 哺時",
  "酉時 · 日入",
  "戌時 · 黃昏",
  "亥時 · 人定",
] as const;

const HEAVENLY_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
const ZODIAC_ANIMALS = ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"] as const;

function getGanzhiYearLabel(year: number): string {
  const offset = ((year - 4) % 60 + 60) % 60;
  return `${HEAVENLY_STEMS[offset % 10]}${EARTHLY_BRANCHES[offset % 12]}年 · ${ZODIAC_ANIMALS[offset % 12]}`;
}

const CALIBRATION_STAGES = [
  { code: "01", seal: "經緯", title: "校準經緯與均時差", sub: "依出生地經度換算天文真太陽時" },
  { code: "02", seal: "東方", title: "排定四柱與紫微十二宮", sub: "推演八字格局、喜用神與紫微星曜" },
  { code: "03", seal: "西方", title: "交會星盤三印與人類圖", sub: "校驗太陽月亮上升與內在權威" },
  { code: "04", seal: "落印", title: "落印成盤・生成命格字卡", sub: "完成東西十脈共振交叉印證" },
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
 * Pure-SVG Diurnal Horizon Arc (晝夜天光弧)
 * Visualizes the sun/moon altitude across the 24-hour celestial dome for Step 03.
 */
function DiurnalHorizonArc({ hour, minute }: { hour: number; minute: number }) {
  const totalMinutes = hour * 60 + minute;
  const isDay = hour >= 6 && hour < 18;
  // Map 06:00 -> 18:00 across the upper dome (PI -> 0); night maps 18:00 -> 06:00 across the dome
  const progress = isDay
    ? (totalMinutes - 360) / 720
    : ((totalMinutes + 360) % 1440) / 720;
  const angle = Math.PI - progress * Math.PI;
  const cx = 110;
  const cy = 58;
  const r = 46;
  const nx = cx + Math.cos(angle) * r;
  const ny = cy - Math.sin(angle) * r;

  return (
    <svg
      viewBox="0 0 220 68"
      className="w-48 h-[58px] mx-auto overflow-visible select-none"
      aria-hidden="true"
    >
      {/* Horizon Line */}
      <line
        x1="28"
        y1="58"
        x2="192"
        y2="58"
        stroke="var(--border-strong)"
        strokeWidth="0.9"
        strokeDasharray="2 4"
      />
      {/* Celestial Dome Arc */}
      <path
        d="M 64 58 A 46 46 0 0 1 156 58"
        fill="none"
        stroke={isDay ? "var(--accent-gold)" : "var(--accent-brand)"}
        strokeOpacity="0.48"
        strokeWidth="1.15"
      />
      {/* East / West Horizon Ticks */}
      <text x="50" y="61" textAnchor="end" className="fill-[var(--text-muted)] text-[11.5px] font-mono">
        {isDay ? "卯" : "酉"}
      </text>
      <text x="170" y="61" textAnchor="start" className="fill-[var(--text-muted)] text-[11.5px] font-mono">
        {isDay ? "酉" : "卯"}
      </text>
      {/* Orbiting Solar or Lunar Celestial Node */}
      <m.g
        animate={{ x: nx - cx, y: ny - cy }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
      >
        <circle
          cx={cx}
          cy={cy}
          r="9"
          fill={isDay ? "var(--accent-gold)" : "var(--accent-brand)"}
          fillOpacity="0.16"
        />
        <circle
          cx={cx}
          cy={cy}
          r="4.2"
          fill={isDay ? "var(--accent-gold)" : "var(--accent-brand)"}
        />
        {!isDay && (
          <circle cx={cx + 1.8} cy={cy - 1.1} r="3.1" fill="var(--bg-page)" />
        )}
      </m.g>
    </svg>
  );
}

/**
 * Choreographed Celestial Armillary & Seal-Stamping Calibration Ceremony (渾天校時・落印成盤)
 * Turns deterministic chart calculation into a serene Song-edition astronomical ritual.
 */
const CALIBRATION_TELEMETRY_LINES = [
  "校準出生地經緯座標與真太陽時差…",
  "核對東方四柱八字、紫微十二宮與神煞典籍…",
  "計算西方行星黃經度數、人類圖閘門與星軌共振…",
  "十脈星軌交印完成，正在生成專屬命格字卡…",
] as const;

function CelestialCalibrationStage({
  stageIndex,
  inscribedSummary,
  canSkipEarly,
  onSkipEarly,
}: {
  stageIndex: number;
  inscribedSummary: string;
  canSkipEarly: boolean;
  onSkipEarly: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const stage = CALIBRATION_STAGES[Math.min(stageIndex, CALIBRATION_STAGES.length - 1)];
  const isFinalStamp = stageIndex >= CALIBRATION_STAGES.length - 1;

  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const isCardinal = i % 6 === 0;
    const isMajor = i % 2 === 0;
    const r1 = isCardinal ? 90 : isMajor ? 95 : 99;
    const r2 = 108;
    return {
      x1: (120 + Math.cos(a) * r1).toFixed(2),
      y1: (120 + Math.sin(a) * r1).toFixed(2),
      x2: (120 + Math.cos(a) * r2).toFixed(2),
      y2: (120 + Math.sin(a) * r2).toFixed(2),
      isCardinal,
      isMajor,
    };
  });

  return (
    <m.div
      key="calibrating"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.42, ease: SONG_EASE }}
      className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-7"
    >
      <div className="relative w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center select-none">
        {/* Soft Celadon Breathing Aura */}
        <m.div
          aria-hidden="true"
          className="absolute inset-8 rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-brand) 16%, transparent) 0%, transparent 72%)",
          }}
          animate={
            prefersReduced
              ? undefined
              : { scale: [0.92, 1.08, 0.92], opacity: [0.5, 0.95, 0.5] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Final Stage Cinnabar Seal Pulse Ring */}
        {isFinalStamp && !prefersReduced && (
          <m.div
            aria-hidden="true"
            initial={{ scale: 0.72, opacity: 0.8 }}
            animate={{ scale: 1.24, opacity: 0 }}
            transition={{ duration: 0.85, ease: SONG_EASE }}
            className="absolute inset-14 rounded-full border-2 border-[var(--accent-cinnabar)]/70"
          />
        )}

        {/* Outer 24-Solar-Term Graduated Dial */}
        <m.svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="120"
            cy="120"
            r="108"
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
              stroke={
                t.isCardinal
                  ? "var(--accent-gold)"
                  : t.isMajor
                  ? "var(--accent-brand)"
                  : "var(--border-strong)"
              }
              strokeOpacity={t.isCardinal ? 0.95 : t.isMajor ? 0.65 : 0.45}
              strokeWidth={t.isCardinal ? "1.6" : t.isMajor ? "1.0" : "0.75"}
            />
          ))}
          {/* Solar Node */}
          <circle cx="120" cy="12" r="3.8" fill="var(--accent-gold)" />
        </m.svg>

        {/* Tilted 23.4° Elliptical Ecliptic Orbit */}
        <m.svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <g transform="rotate(-23.4 120 120)">
            <ellipse
              cx="120"
              cy="120"
              rx="88"
              ry="58"
              fill="none"
              stroke="var(--accent-gold)"
              strokeOpacity="0.42"
              strokeWidth="0.95"
              strokeDasharray="18 8 4 8"
            />
            <circle cx="208" cy="120" r="2.8" fill="var(--accent-cinnabar)" />
            <circle cx="32" cy="120" r="2.4" fill="var(--accent-brand)" />
          </g>
        </m.svg>

        {/* Middle Counter-Rotating Ru-Ware Celadon Ring */}
        <m.svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: 180 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="120"
            cy="120"
            r="74"
            fill="none"
            stroke="var(--accent-brand)"
            strokeOpacity="0.58"
            strokeWidth="1.2"
            strokeDasharray="30 10 5 10"
          />
          <circle cx="194" cy="120" r="3.1" fill="var(--accent-cinnabar)" />
        </m.svg>

        {/* Inner Stipple Meridian Ring */}
        <m.svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="absolute inset-0 w-full h-full"
          animate={prefersReduced ? undefined : { rotate: -180 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="120"
            cy="120"
            r="52"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </m.svg>

        {/* Center 4-Stage Morphing Celestial Armillary & Constellation Mandala */}
        <div className="relative z-10 flex items-center justify-center">
          <CelestialCalibrationMandala stageIndex={stageIndex} size={132} />
        </div>
      </div>

      {/* Animated Calibration Caption */}
      <div className="min-h-[76px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <m.div
            key={stage.code}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: SONG_EASE }}
            className="space-y-1.5"
          >
            <div className="inline-flex items-center gap-2">
              <span className="seal-stamp seal-stamp-hanko text-[11.5px]">{stage.seal}</span>
              <span className="text-xs font-mono tracking-[0.22em] tone-gold font-bold">
                CALIBRATING · {stage.code} / 04
              </span>
            </div>
            <div className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
              {stage.title}
            </div>
            <div className="text-xs text-[var(--text-muted)]">{stage.sub}</div>
          </m.div>
        </AnimatePresence>
      </div>

      {/* 4-Stage Seal Progress Bar */}
      <div className="flex items-center gap-2" aria-hidden="true">
        {CALIBRATION_STAGES.map((s, idx) => (
          <span
            key={s.code}
            className={`h-1 rounded-full transition-all duration-350 ${
              idx < stageIndex
                ? "w-5 bg-[var(--accent-gold)]"
                : idx === stageIndex
                ? "w-8 bg-[var(--accent-brand)]"
                : "w-2 bg-[var(--border-strong)]"
            }`}
          />
        ))}
      </div>

      {/* Live Astronomical Telemetry Caption + Trio Calibration Companion */}
      <div className="flex items-center justify-center gap-2.5 min-h-[44px] px-4">
        <GenshuMascotScene
          scene={
            stageIndex === 0
              ? "onboarding-step4"
              : stageIndex === 1
              ? "onboarding-calibrating"
              : stageIndex === 2
              ? "astro-transit"
              : "onboarding-reveal"
          }
          size={44}
          active
          interactive={false}
        />
        <AnimatePresence mode="wait">
          <m.p
            key={`telemetry-${stageIndex}`}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="text-xs font-serif-editorial text-[var(--text-secondary)] text-left"
          >
            {CALIBRATION_TELEMETRY_LINES[Math.min(stageIndex, CALIBRATION_TELEMETRY_LINES.length - 1)]}
          </m.p>
        </AnimatePresence>
      </div>

      {/* Live Inscribed Coordinates Ledger */}
      <div className="px-3.5 py-1.5 rounded-full surface-card border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)] tracking-[0.06em]">
        {inscribedSummary}
      </div>

      {/* Subtle Early-Reveal Escape Hatch once API response is ready */}
      <div className="min-h-[28px]">
        <AnimatePresence>
          {canSkipEarly && (
            <m.button
              type="button"
              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={onSkipEarly}
              className="text-[11.5px] font-serif-editorial text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-4 cursor-pointer transition-colors"
            >
              排盤已就緒・提前揭卷
            </m.button>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
}

export function RitualOnboardingClient() {
  const prefersReduced = useReducedMotion();
  const { homeHref, isAppContext } = usePreferredHomeHref();
  const [isYin, setIsYin] = useState(false);

  const [phase, setPhase] = useState<Phase>("wizard");
  const [step, setStep] = useState<StepIndex>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [calibrationStage, setCalibrationStage] = useState(0);
  const [canSkipEarly, setCanSkipEarly] = useState(false);
  const skipWaitResolveRef = useRef<(() => void) | null>(null);

  // Birth input state
  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender | null>(null); // 性別不預選（必填）：乾坤造影響大運順逆，不可默認
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [isLeapMonth, setIsLeapMonth] = useState(false);
  // 日期／時間初始值為統一範例值（SAMPLE_CHART），介面標示「範例值」
  const [year, setYear] = useState<number>(SAMPLE_CHART.year);
  const [month, setMonth] = useState<number>(SAMPLE_CHART.month);
  const [day, setDay] = useState<number>(SAMPLE_CHART.day);
  const [hour, setHour] = useState<number>(SAMPLE_CHART.hour);
  const [minute, setMinute] = useState<number>(SAMPLE_CHART.minute);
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
  const ganzhiYearLabel = useMemo(() => getGanzhiYearLabel(year), [year]);
  const poeticShichen = SHICHEN_POETIC_NAMES[activeShichenIdx] || SHICHEN_POETIC_NAMES[0];

  useEffect(() => {
    try {
      setIsYin(applySavedTheme());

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
    writeThemeMode(next ? "ink" : "paper");
  };

  const goNext = () => {
    if (step === 0 && !gender) {
      toast.error("請先選擇乾造／坤造（影響大運順逆，為必填）");
      return;
    }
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

  const jumpToStep = (target: StepIndex) => {
    if (target === step || target > step) return;
    setDirection(target > step ? 1 : -1);
    setStep(target);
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

  const inscribedSummary = `${name.trim() || "緣主"} · ${birthSummary} · ${formatShortCity(cityIdx)}`;

  const handleStartCalibration = async () => {
    if (!gender) {
      toast.error("請先選擇乾造／坤造（影響大運順逆，為必填）");
      setStep(0);
      return;
    }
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
    setCanSkipEarly(false);

    // Deliberately paced 5.4s choreographed celestial calibration ceremony (fast 420ms on reduced-motion)
    const t1 = window.setTimeout(() => setCalibrationStage(1), prefersReduced ? 100 : 1350);
    const t2 = window.setTimeout(() => setCalibrationStage(2), prefersReduced ? 200 : 2700);
    const t3 = window.setTimeout(() => setCalibrationStage(3), prefersReduced ? 300 : 4050);

    let waitTimer: number | null = null;
    let skipRevealTimer: number | null = null;
    const minWait = new Promise<void>((resolve) => {
      skipWaitResolveRef.current = resolve;
      waitTimer = window.setTimeout(() => {
        skipWaitResolveRef.current = null;
        resolve();
      }, prefersReduced ? 420 : 5400);
    });

    try {
      const fetchPromise = fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then(async (res) => {
        const json = (await res.json()) as UnifiedAnalysisResponse & { error?: string };
        if (!res.ok) throw new Error(json.error || "排盤計算失敗，請檢查出生日期");
        if (!prefersReduced) {
          skipRevealTimer = window.setTimeout(() => setCanSkipEarly(true), 1900);
        }
        return json;
      });

      const [result] = await Promise.all([fetchPromise, minWait]);

      // Persist form, mark onboarding complete (prevent /overview banner nagging), & upsert pinned profile
      writeStorage(STORAGE_KEYS.LAST_FORM, formState);
      writeStorage(STORAGE_KEYS.ONBOARDING_STATE, { dismissed: true, completed: true });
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
      window.clearTimeout(t3);
      if (waitTimer) window.clearTimeout(waitTimer);
      if (skipRevealTimer) window.clearTimeout(skipRevealTimer);
      skipWaitResolveRef.current = null;
      setCanSkipEarly(false);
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
      toast.success("已匯出高解析 9:16 命格字卡 PNG");
    } catch {
      toast.error("字卡匯出失敗，請再試一次");
    } finally {
      setExportingPng(false);
    }
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReduced ? { opacity: 1 } : { opacity: 0, x: dir > 0 ? 26 : -26, y: 4 },
    center: { opacity: 1, x: 0, y: 0 },
    exit: (dir: number) =>
      prefersReduced ? { opacity: 1 } : { opacity: 0, x: dir > 0 ? -26 : 26, y: -4 },
  };

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip">
        {/* Subtle Song-Edition Sumi-e Celestial Archival Backdrop */}
        <CelestialArchivalBackdrop
          motif="celestial"
          align="center"
          className="opacity-[0.14] pointer-events-none"
        />

        {/* Ambient Step-Reactive Astrolabe Ring Behind Wizard */}
        {phase === "wizard" && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden z-0"
          >
            <m.svg
              viewBox="0 0 420 420"
              className="w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] opacity-[0.22]"
              animate={prefersReduced ? undefined : { rotate: step * 90 }}
              transition={{ duration: 0.85, ease: SONG_EASE }}
            >
              <circle
                cx="210"
                cy="210"
                r="196"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="0.7"
                strokeDasharray="3 7"
              />
              <circle
                cx="210"
                cy="210"
                r="158"
                fill="none"
                stroke="var(--accent-gold)"
                strokeOpacity="0.32"
                strokeWidth="0.6"
              />
              <line x1="210" y1="6" x2="210" y2="24" stroke="var(--accent-gold)" strokeWidth="1.2" />
              <line x1="210" y1="396" x2="210" y2="414" stroke="var(--accent-gold)" strokeWidth="1.2" />
              <line x1="6" y1="210" x2="24" y2="210" stroke="var(--accent-gold)" strokeWidth="1.2" />
              <line x1="396" y1="210" x2="414" y2="210" stroke="var(--accent-gold)" strokeWidth="1.2" />
              <circle cx="210" cy="14" r="3" fill="var(--accent-brand)" />
            </m.svg>
          </div>
        )}

        {/* Top Architectural Hairline */}
        <div className="header-brand-hairline w-full relative z-20" aria-hidden="true" />

        {/* Minimal Sticky Top Bar with Four-Seal Progress Ribbon */}
        <header className="relative z-20 pt-[env(safe-area-inset-top)]">
          <div className="max-w-lg mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            {phase === "wizard" && step > 0 ? (
              <button
                type="button"
                onClick={goBack}
                className="min-h-[40px] min-w-[40px] -ml-1.5 inline-flex items-center justify-center rounded-[3px] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                aria-label="返回上一步"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <Link
                href={homeHref}
                className="min-h-[40px] -ml-1.5 px-2 inline-flex items-center gap-1.5 rounded-[3px] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>{isAppContext ? "書房" : "首頁"}</span>
              </Link>
            )}

            {/* Four-Seal Song Progress Ribbon (名 · 日 · 時 · 地) */}
            {phase === "wizard" ? (
              <div
                className="flex-1 max-w-[228px] flex items-center justify-between"
                aria-label={`步驟 ${step + 1} / 4`}
              >
                {WIZARD_SEALS.map((node, idx) => {
                  const isDone = idx < step;
                  const isActive = idx === step;
                  return (
                    <React.Fragment key={node.glyph}>
                      <button
                        type="button"
                        disabled={idx > step}
                        onClick={() => jumpToStep(node.step)}
                        aria-label={`第 ${idx + 1} 步：${node.label}`}
                        className={`relative w-7 h-7 rounded-full font-serif-editorial text-[11.5px] font-bold flex items-center justify-center transition-all border ${
                          isActive
                            ? "bg-[var(--accent-brand)] text-[#f8f5ee] border-[var(--accent-brand)] scale-105 cursor-default"
                            : isDone
                            ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/45 cursor-pointer hover:border-[var(--accent-brand)]"
                            : "surface-card text-[var(--text-muted)]/70 border-[var(--border-subtle)] cursor-default"
                        }`}
                      >
                        {node.glyph}
                      </button>
                      {idx < WIZARD_SEALS.length - 1 && (
                        <div className="flex-1 h-[1.5px] mx-1 bg-[var(--border-subtle)] overflow-hidden rounded-full">
                          <m.div
                            className="h-full bg-[var(--accent-brand)]"
                            initial={false}
                            animate={{ scaleX: idx < step ? 1 : 0 }}
                            transition={{ duration: 0.36, ease: SONG_EASE }}
                            style={{ transformOrigin: "left center" }}
                          />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            ) : (
              <BrandLockup size="sm" variant="seal" />
            )}

            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </div>
        </header>

        {/* Main Centered Editorial Stage */}
        <main
          id="main-content"
          className="relative z-10 flex-1 flex flex-col max-w-lg w-full mx-auto px-5 sm:px-6 pt-3 pb-[max(1.75rem,env(safe-area-inset-bottom))]"
        >
          <AnimatePresence mode="wait">
            {/* PHASE 1: FOUR-STEP SONG-EDITION RITUAL WIZARD */}
            {phase === "wizard" && (
              <m.div
                key="wizard-stage"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="flex-1 flex flex-col justify-between gap-6"
              >
                <div className="flex-1 flex flex-col justify-center py-3">
                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    {/* STEP 01: NAME & POLARITY */}
                    {step === 0 && (
                      <m.section
                        key="step-0"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.34, ease: SONG_EASE }}
                        className="space-y-7 text-center"
                      >
                        {/* Opening Interactive Celadon Astrolabe Medallion */}
                        <div className="flex flex-col items-center gap-3">
                          <m.div
                            initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.48, ease: SONG_EASE }}
                            className="flex items-center justify-center"
                          >
                            <GenshuMascotScene
                              scene="onboarding-step1"
                              size={76}
                              bubbleAlign="center"
                            />
                          </m.div>

                          <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.22em] tone-gold font-bold">
                              <span>01 / 04 · 立名定儀</span><SongVermilionChop char="名" />
                            </div>
                            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                              我們該如何稱呼你？
                            </h1>
                            <p className="text-xs text-[var(--text-muted)]">
                              用於鐫刻你的專屬天賦字卡與東西十脈印記
                            </p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="space-y-2">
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
                            <div className="min-h-[20px] text-xs font-mono tracking-[0.12em] text-[var(--text-muted)]">
                              {name.trim()
                                ? `命格字卡署名：${name.trim()} · ${gender === "female" ? "坤造" : gender === "male" ? "乾造" : "乾坤造待選（必填）"}`
                                : "留白將以「緣主」落款"}
                            </div>
                          </div>

                          {/* Polarity Segmented Pill */}
                          <div className="inline-grid grid-cols-2 p-1 rounded-[3px] surface-card border border-[var(--border-subtle)] w-full max-w-[264px]">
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
                                  className={`relative min-h-[40px] rounded-[4px] text-xs font-bold cursor-pointer transition-colors ${
                                    active ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                                  }`}
                                >
                                  {active && (
                                    <m.span
                                      layoutId="onboarding-gender-pill"
                                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                                      className="absolute inset-0 rounded-[4px] surface-elevated border border-[var(--border-strong)]/60"
                                    />
                                  )}
                                  <span className="relative z-10">{g.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </m.section>
                    )}

                    {/* STEP 02: DATE OF BIRTH */}
                    {step === 1 && (
                      <m.section
                        key="step-1"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.34, ease: SONG_EASE }}
                        className="space-y-6 text-center"
                      >
                        <div className="space-y-2.5">
                          <div className="text-xs font-mono tracking-[0.22em] tone-gold font-bold">
                            02 / 04 · 定日紀年
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            你來到世界的那一天？
                          </h1>
                          <p className="text-[11.5px] text-[var(--text-muted)]">{SAMPLE_VALUE_LABEL}</p>
                        </div>

                        {/* Solar / Lunar Switch */}
                        <div className="flex items-center justify-center gap-3">
                          <div className="inline-grid grid-cols-2 p-1 rounded-[3px] surface-card border border-[var(--border-subtle)] w-48">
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
                                  className={`relative min-h-[36px] rounded-[4px] text-xs font-semibold cursor-pointer ${
                                    active ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                                  }`}
                                >
                                  {active && (
                                    <m.span
                                      layoutId="onboarding-cal-pill"
                                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                                      className="absolute inset-0 rounded-[4px] surface-elevated border border-[var(--border-strong)]/60"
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
                              className={`min-h-[36px] px-3 rounded-[3px] text-xs font-semibold border cursor-pointer transition-colors ${
                                isLeapMonth
                                  ? "pill-brand border-[var(--accent-brand)]"
                                  : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)]"
                              }`}
                            >
                              閏月
                            </button>
                          )}
                        </div>

                        {/* Oversized Date Readout + Classical Ganzhi Year Tag */}
                        <div className="space-y-1.5">
                          <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.08em] text-[var(--text-main)] tabular-nums">
                            {year}
                            <span className="text-[var(--text-muted)] mx-1.5">.</span>
                            {pad2(month)}
                            <span className="text-[var(--text-muted)] mx-1.5">.</span>
                            {pad2(safeDay)}
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] text-[11.5px] font-serif-editorial tone-gold">
                            <span>{ganzhiYearLabel}</span>
                          </div>
                        </div>

                        {/* Crisp 3-Column Selectors */}
                        <div className="grid grid-cols-3 gap-2.5 text-left">
                          <label className="space-y-1">
                            <span className="block text-[11.5px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                              年份
                            </span>
                            <select
                              value={year}
                              onChange={(e) => setYear(Number(e.target.value))}
                              className="w-full min-h-[44px] px-3 rounded-[3px] surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                            >
                              {birthYears.map((y) => (
                                <option key={y} value={y}>
                                  {y}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="space-y-1">
                            <span className="block text-[11.5px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                              月份
                            </span>
                            <select
                              value={month}
                              onChange={(e) => setMonth(Number(e.target.value))}
                              className="w-full min-h-[44px] px-3 rounded-[3px] surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                            >
                              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                                <option key={m} value={m}>
                                  {calendarType === "lunar" ? LUNAR_MONTH_NAMES[m - 1] : `${m} 月`}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="space-y-1">
                            <span className="block text-[11.5px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                              日期
                            </span>
                            <select
                              value={safeDay}
                              onChange={(e) => setDay(Number(e.target.value))}
                              className="w-full min-h-[44px] px-3 rounded-[3px] surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                            >
                              {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
                                <option key={d} value={d}>
                                  {d} 日
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                      </m.section>
                    )}

                    {/* STEP 03: EXACT BIRTH TIME + DIURNAL HORIZON ARC */}
                    {step === 2 && (
                      <m.section
                        key="step-2"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.34, ease: SONG_EASE }}
                        className="space-y-5 text-center"
                      >
                        <div className="space-y-2">
                          <div className="text-xs font-mono tracking-[0.22em] tone-gold font-bold">
                            03 / 04 · 刻時定宮
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            記得那一刻的時間嗎？
                          </h1>
                          <p className="text-xs text-[var(--text-muted)]">
                            精準至分鐘可定紫微命宮與上升星座
                          </p>
                        </div>

                        {!unknownTime ? (
                          <div className="space-y-4">
                            {/* Diurnal Sun/Moon Horizon Arc + Classical Shichen Caption */}
                            <div className="space-y-1">
                              <DiurnalHorizonArc hour={hour} minute={minute} />
                              <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.1em] text-[var(--text-main)] tabular-nums">
                                {pad2(hour)}
                                <span className="text-[var(--text-muted)] mx-1">:</span>
                                {pad2(minute)}
                              </div>
                              <div className="min-h-[22px] flex items-center justify-center">
                                <AnimatePresence mode="wait">
                                  <m.span
                                    key={poeticShichen}
                                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                                    transition={{ duration: 0.2, ease: SONG_EASE }}
                                    className="text-xs font-serif-editorial tone-brand font-semibold tracking-[0.12em]"
                                  >
                                    {poeticShichen}
                                  </m.span>
                                </AnimatePresence>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 max-w-[260px] mx-auto text-left">
                              <label className="space-y-1">
                                <span className="block text-[11.5px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                                  時（24H）
                                </span>
                                <select
                                  value={hour}
                                  onChange={(e) => setHour(Number(e.target.value))}
                                  className="w-full min-h-[44px] px-3 rounded-[3px] surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                                >
                                  {Array.from({ length: 24 }, (_, h) => (
                                    <option key={h} value={h}>
                                      {pad2(h)} 時
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <label className="space-y-1">
                                <span className="block text-[11.5px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                                  分
                                </span>
                                <select
                                  value={minute}
                                  onChange={(e) => setMinute(Number(e.target.value))}
                                  className="w-full min-h-[44px] px-3 rounded-[3px] surface-card border border-[var(--border-strong)] text-base font-mono font-semibold text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-brand)]"
                                >
                                  {Array.from({ length: 60 }, (_, m) => (
                                    <option key={m} value={m}>
                                      {pad2(m)} 分
                                    </option>
                                  ))}
                                </select>
                              </label>
                            </div>

                            {/* Compact Wrapped Shichen Quick Grid */}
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
                                    className={`min-h-[36px] rounded-[4px] border text-[11.5px] font-semibold cursor-pointer transition-colors ${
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
                          <div className="rounded-[3px] surface-card border border-[var(--border-subtle)] p-5 text-xs text-[var(--text-secondary)] leading-relaxed">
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
                      </m.section>
                    )}

                    {/* STEP 04: ORIGIN CITY & COORDINATES */}
                    {step === 3 && (
                      <m.section
                        key="step-3"
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.34, ease: SONG_EASE }}
                        className="space-y-5 text-center"
                      >
                        <div className="space-y-2.5">
                          <div className="text-xs font-mono tracking-[0.22em] tone-gold font-bold">
                            04 / 04 · 尋地校經
                          </div>
                          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                            你的第一口呼吸，在哪裡？
                          </h1>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full surface-card border border-[var(--border-subtle)] text-[11.5px] font-mono text-[var(--text-muted)]">
                            <MapPin className="w-3.5 h-3.5 tone-brand" />
                            <span>
                              {selectedCity.name} · {Math.abs(selectedCity.latitude).toFixed(2)}°
                              {selectedCity.latitude >= 0 ? "N" : "S"} ·{" "}
                              {Math.abs(selectedCity.longitude).toFixed(2)}°
                              {selectedCity.longitude >= 0 ? "E" : "W"}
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
                            className="w-full min-h-[44px] pl-10 pr-4 rounded-[3px] surface-card border border-[var(--border-strong)] text-base text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-brand)]"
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
                                    className={`min-h-[42px] px-3 py-2 rounded-[3px] border text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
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
                                <m.button
                                  key={c.shortName}
                                  type="button"
                                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                                  onClick={() => setCityIdx(c.idx)}
                                  className={`min-h-[44px] px-2.5 py-2 rounded-[3px] border text-xs font-semibold cursor-pointer transition-colors ${
                                    active
                                      ? "pill-brand border-[var(--accent-brand)] font-bold"
                                      : "surface-card border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                                  }`}
                                >
                                  {c.shortName}
                                </m.button>
                              );
                            })}
                          </div>
                        )}

                        {/* Final Inscribed Coordinates Ledger Preview */}
                        <div className="pt-1">
                          <div className="px-3.5 py-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] text-[11.5px] font-mono text-[var(--text-secondary)]">
                            <span className="tone-gold font-bold mr-1.5">待啟座標</span>
                            {inscribedSummary}
                          </div>
                        </div>
                      </m.section>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Action Button */}
                <div className="space-y-3 pt-2">
                  <m.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    onClick={goNext}
                    className="w-full min-h-[50px] px-6 py-3 rounded-[3px] btn-imperial text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {step === 3 ? (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>啟盤・鐫刻天賦字卡</span>
                      </>
                    ) : (
                      <>
                        <span>下一步</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </m.button>

                  {step === 0 && (
                    <div className="text-center">
                      <Link
                        href={homeHref}
                        className="text-[11.5px] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                      >
                        {isAppContext ? "稍後再設定，先瀏覽書房" : "稍後再設定，先瀏覽首頁"}
                      </Link>
                    </div>
                  )}
                </div>
              </m.div>
            )}

            {/* PHASE 2: CHOREOGRAPHED CELESTIAL ARMILLARY CALIBRATION */}
            {phase === "calibrating" && (
              <CelestialCalibrationStage
                stageIndex={calibrationStage}
                inscribedSummary={inscribedSummary}
                canSkipEarly={canSkipEarly}
                onSkipEarly={() => {
                  setCalibrationStage(3);
                  if (skipWaitResolveRef.current) {
                    const resolve = skipWaitResolveRef.current;
                    skipWaitResolveRef.current = null;
                    resolve();
                  }
                }}
              />
            )}

            {/* PHASE 3: COLLECTIBLE ART-EDITORIAL TYPOGRAPHY CARDS REVEAL */}
            {phase === "reveal" && analysis && (
              <m.div
                key="reveal-stage"
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, ease: SONG_EASE }}
                className="flex-1 flex flex-col justify-between gap-5 py-1"
              >
                <div className="space-y-4">
                  {/* Celebratory Cinnabar Seal Reveal Banner */}
                  <div className="flex items-center justify-between gap-3 rounded-[3px] surface-card border border-[var(--border-subtle)] px-3.5 py-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GenshuMascotScene
                        scene="onboarding-reveal"
                        size={48}
                        active
                        bubbleAlign="left"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-serif-editorial font-bold text-[var(--text-main)] truncate">
                          專屬天賦字卡已鐫刻完成
                        </div>
                        <div className="text-xs text-[var(--text-muted)] truncate">
                          可切換三幅字卡樣式，或直接存成 9:16 高解析圖卡
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Deck Header & 3-Segment Switcher */}
                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="tablist"
                      aria-label="字卡樣式"
                      className="inline-grid grid-cols-3 p-0.5 rounded-[3px] surface-card border border-[var(--border-subtle)] flex-1"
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
                              <m.span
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
                      className="min-h-[38px] min-w-[38px] rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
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
                  <m.div whileTap={prefersReduced ? undefined : { scale: 0.985 }}>
                    <Link
                      href="/overview"
                      className="w-full min-h-[48px] px-5 py-3 rounded-[3px] btn-imperial text-sm font-bold inline-flex items-center justify-center gap-2"
                    >
                      <span>進入完整十脈總論</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </m.div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <m.button
                      type="button"
                      disabled={exportingPng}
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      onClick={handleDownloadArtCard}
                      className="min-h-[44px] px-3.5 py-2.5 rounded-[3px] surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 tone-brand" />
                      <span>{exportingPng ? "生成中…" : "存成命格字卡"}</span>
                    </m.button>

                    <Link
                      href={homeHref}
                      className="min-h-[44px] px-3.5 py-2.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Home className="w-3.5 h-3.5" />
                      <span>{isAppContext ? "前往 APP 首頁" : "前往產品介紹"}</span>
                    </Link>
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
