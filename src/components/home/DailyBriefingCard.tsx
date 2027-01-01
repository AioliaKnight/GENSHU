"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ZodiacGlyphIcon } from "@/components/common/ZodiacGlyphIcon";
import {
  Bell,
  BellRing,
  Calendar,
  ChevronRight,
  Check,
  Compass,
  Sparkles,
  Wind,
} from "lucide-react";
import {
  ZODIAC_SIGNS,
  type DailyHoroscopeBriefing,
  type ZodiacSignId,
} from "@/lib/engines/dailyHoroscopeEngine";

interface DailyBriefingCardProps {
  briefing: DailyHoroscopeBriefing;
  selectedSignId: ZodiacSignId;
  natalSignId: ZodiacSignId | null;
  onSelectSign: (id: ZodiacSignId) => void;
  notificationEnabled: boolean;
  morningTime: string;
  onOpenNotifications: () => void;
  sealedTodayOverride?: boolean;
  isDefaultSign?: boolean;
  onOpenSettlingRitual?: () => void;
}

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export function DailyBriefingCard({
  briefing,
  selectedSignId,
  natalSignId,
  onSelectSign,
  notificationEnabled,
  morningTime,
  onOpenNotifications,
  sealedTodayOverride,
  isDefaultSign,
  onOpenSettlingRitual,
}: DailyBriefingCardProps) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"horoscope" | "almanac">("horoscope");
  const [sealedToday, setSealedToday] = useState(false);
  const [holdingSeal, setHoldingSeal] = useState(false);
  const [justStamped, setJustStamped] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  const sealStorageKey = `genshu_daily_attune_${briefing.dateKey}`;
  const effectiveSealed = sealedTodayOverride ?? sealedToday;

  useEffect(() => {
    try {
      setSealedToday(window.localStorage.getItem(sealStorageKey) === "1");
    } catch {
      setSealedToday(false);
    }
    // Preload Yao-Ni seal sequence sprites for zero-flash hold -> stamp -> guard continuity
    if (typeof window !== "undefined") {
      [
        "/mascot/yaoni-seal-charge.svg",
        "/mascot/yaoni-seal-celebrate.svg",
        "/mascot/yaoni-seal-guard.svg",
      ].forEach((src) => {
        const pre = new window.Image();
        pre.src = src;
      });
    }
    return () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, [sealStorageKey]);

  const completeAttuneSeal = () => {
    setHoldingSeal(false);
    setSealedToday(true);
    setJustStamped(true);
    try {
      window.localStorage.setItem(sealStorageKey, "1");
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate([18, 28, 22]);
      }
    } catch {
      // ignore storage/vibrate errors
    }
    window.setTimeout(() => setJustStamped(false), prefersReduced ? 900 : 2800);
  };

  const handleHoldStart = () => {
    if (sealedToday) return;
    setHoldingSeal(true);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(
      completeAttuneSeal,
      prefersReduced ? 80 : 620
    );
  };

  const handleHoldCancel = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldingSeal(false);
  };

  // Defensive guards so rapid sign switches can never throw on undefined properties
  const safeSign = briefing?.sign ?? ZODIAC_SIGNS[4];
  const safeCompatSign = briefing?.compatibleSign ?? ZODIAC_SIGNS[0];
  const safeLuckyColor = briefing?.luckyColor ?? { name: "汝窯天青", hex: "#3A6D66" };
  const safeOverallScore = Number.isFinite(briefing?.overallScore) ? briefing.overallScore : null;
  const safeScores = {
    career: Number.isFinite(briefing?.scores?.career) ? briefing.scores.career : null,
    love: Number.isFinite(briefing?.scores?.love) ? briefing.scores.love : null,
    wellness: Number.isFinite(briefing?.scores?.wellness) ? briefing.scores.wellness : null,
  };

  // Circular score gauge geometry (radius 25, circumference ~157.08)
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.max(0, Math.min(100, safeOverallScore ?? 0)) / 100);

  const relationToneClass =
    briefing.almanac.personalZodiacRelation.tone === "jade"
      ? "pill-jade"
      : briefing.almanac.personalZodiacRelation.tone === "cinnabar"
        ? "pill-cinnabar"
        : briefing.almanac.personalZodiacRelation.tone === "gold"
          ? "pill-gold"
          : "pill-indigo";

  const dimensionBars = [
    { label: "事業財運", value: safeScores.career, color: "var(--accent-brand)" },
    { label: "感情人際", value: safeScores.love, color: "var(--accent-cinnabar)" },
    { label: "身心節奏", value: safeScores.wellness, color: "var(--accent-gold)" },
  ];

  return (
    <section
      id="daily-briefing"
      aria-label="今日運勢與黃曆簡報"
      className="relative overflow-hidden surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4"
    >
      {/* Header Row: Segmented Switcher + Date / Lunar Stamp */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="tablist"
          aria-label="今日簡報切換"
          className="inline-grid grid-cols-2 p-0.5 rounded-xl surface-elevated border border-[var(--border-subtle)]"
        >
          {[
            { id: "horoscope" as const, label: "今日星座運勢", icon: Sparkles },
            { id: "almanac" as const, label: "今日黃曆宜忌", icon: Calendar },
          ].map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3 py-1.5 rounded-[10px] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  active ? "text-[var(--text-main)]" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="home-daily-briefing-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[10px] bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1">
                  <Icon className="w-3.5 h-3.5 tone-brand" />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
          <span>{briefing.dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{briefing.almanac.dayGanZhi}日</span>
          {briefing.solarTerm && (
            <span className="px-1.5 py-0.5 rounded-[4px] pill-gold font-serif-editorial text-[length:var(--type-meta)] font-semibold">
              {briefing.solarTerm}
            </span>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "horoscope" ? (
          <m.div
            key="horoscope"
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: SONG_EASE }}
            className="space-y-3.5"
          >
            {/* 12-Zodiac Responsive Grid Selector (Zero Hidden Horizontal Scroll) */}
            <div
              role="radiogroup"
              aria-label="選擇星座檢視今日運勢"
              className="grid grid-cols-4 sm:grid-cols-6 gap-1.5"
            >
              {ZODIAC_SIGNS.map((z) => {
                const isSelected = z.id === selectedSignId;
                const isNatal = z.id === natalSignId;
                return (
                  <button
                    key={z.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectSign(z.id)}
                    className={`min-h-[40px] px-2 py-1.5 rounded-lg border text-xs font-serif-editorial font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors touch-manipulation active:scale-[0.97] ${
                      isSelected
                        ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] text-[var(--accent-brand)]"
                        : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <ZodiacGlyphIcon
                      signId={z.id}
                      className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "tone-brand" : "opacity-80"}`}
                    />
                    <span className="truncate">{z.shortName}</span>
                    {isNatal && (
                      <span
                        title="依你的出生日期對應本命太陽星座"
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)] shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Score Gauge + Editorial Headline & Guidance */}
            <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 sm:p-4 space-y-3 transition-colors">
              <div className="flex items-start gap-3.5">
                {/* Song Celadon Circular Score Gauge */}
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 60 60" className="w-16 h-16 -rotate-90" aria-hidden="true">
                    <circle
                      cx="30"
                      cy="30"
                      r={radius}
                      fill="none"
                      stroke="var(--border-subtle)"
                      strokeWidth="4"
                    />
                    <m.circle
                      cx="30"
                      cy="30"
                      r={radius}
                      fill="none"
                      stroke="var(--accent-brand)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={prefersReduced ? false : { strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: dashOffset }}
                      transition={{ duration: 0.65, ease: SONG_EASE }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                    <span className="font-mono text-lg font-bold text-[var(--text-main)] tabular-nums">
                      {safeOverallScore ?? "—"}
                    </span>
                    <span className="text-[length:var(--type-meta)] font-serif-editorial text-[var(--text-muted)] mt-0.5">
                      綜合分
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="seal-stamp seal-stamp-hanko">
                        {briefing.focusTag}
                      </span>
                      <Link
                        href="/natal"
                        title={`前往西洋本命星盤檢視 ${safeSign.name} 與行星相位`}
                        className="inline-flex min-h-[40px] sm:min-h-[32px] items-center gap-1 px-1 -mx-1 rounded-md font-serif-editorial font-semibold text-sm text-[var(--text-main)] hover:text-[var(--accent-brand)] hover:underline underline-offset-2 transition-colors touch-manipulation"
                      >
                        <ZodiacGlyphIcon signId={safeSign.id} className="w-3.5 h-3.5 tone-brand shrink-0" />
                        <span>{safeSign.name}</span>
                      </Link>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {safeSign.elementLabel} · {safeSign.ruler}
                      </span>
                      {isDefaultSign && (
                        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">預設範例 · 點選你的星座</span>
                      )}
                    </div>
                    <Link
                      href="/natal"
                      className="inline-flex min-h-[40px] sm:min-h-[32px] items-center gap-0.5 px-2 -mx-2 rounded-lg text-[length:var(--type-meta)] font-semibold tone-brand hover:underline underline-offset-2 shrink-0 touch-manipulation"
                    >
                      <span>查看本命星盤</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="font-serif-editorial font-bold text-[13.5px] text-[var(--text-main)] leading-snug">
                    {briefing.headline}
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-[1.72]">
                    {briefing.summary}
                  </p>
                </div>
              </div>

              {/* 3-Dimension Quantitative Bars */}
              <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[var(--border-subtle)]/80">
                {dimensionBars.map((dim) => (
                  <div key={dim.label} className="space-y-1">
                    <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                      <span className="text-[var(--text-muted)]">{dim.label}</span>
                      <span className="font-mono font-bold text-[var(--text-main)] tabular-nums">
                        {dim.value ?? "—"}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                      <m.div
                        className="h-full rounded-full"
                        initial={prefersReduced ? false : { width: "0%" }}
                        animate={{ width: `${dim.value ?? 0}%` }}
                        transition={{ duration: 0.55, ease: SONG_EASE }}
                        style={{ backgroundColor: dim.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {briefing.transitEvidence?.length > 0 && (
                <details className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                  <summary className="cursor-pointer font-semibold text-[var(--text-secondary)]">今日星位依據</summary>
                  <ul className="mt-1.5 space-y-0.5">
                    {briefing.transitEvidence.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-1.5">{briefing.scoreBasis}</p>
                </details>
              )}

              {/* Practical Advice Line + Trio Mood Companion + Tactile Daily Seal */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-[var(--bg-card)]/75 rounded-lg px-3 py-2.5 border border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center border transition-colors ${
                      effectiveSealed
                        ? "pill-jade border-transparent"
                        : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] text-[var(--accent-brand)]"
                    }`}
                    aria-hidden="true"
                  >
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="text-[13px] text-[var(--text-secondary)] leading-[1.8] flex-1 min-w-0">
                    <span className="font-serif-editorial font-bold tone-brand mr-1.5">今日指引：</span>
                    {briefing.advice}
                  </div>
                </div>

                <div className="relative shrink-0 self-end sm:self-center">
                  {justStamped && !prefersReduced && (
                    <m.span
                      aria-hidden="true"
                      initial={{ scale: 0.85, opacity: 0.8 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      transition={{ duration: 0.75, ease: SONG_EASE }}
                      className="pointer-events-none absolute inset-0 rounded-xl border border-[var(--accent-cinnabar)]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={onOpenSettlingRitual ? onOpenSettlingRitual : undefined}
                    onPointerDown={onOpenSettlingRitual ? undefined : handleHoldStart}
                    onPointerUp={onOpenSettlingRitual ? undefined : handleHoldCancel}
                    onPointerLeave={onOpenSettlingRitual ? undefined : handleHoldCancel}
                    onPointerCancel={onOpenSettlingRitual ? undefined : handleHoldCancel}
                    onKeyDown={
                      onOpenSettlingRitual
                        ? undefined
                        : (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              completeAttuneSeal();
                            }
                          }
                    }
                    aria-pressed={effectiveSealed}
                    className={`relative overflow-hidden select-none px-3 py-1.5 rounded-xl border text-[length:var(--type-meta)] font-serif-editorial font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      effectiveSealed
                        ? "pill-cinnabar border-[var(--accent-cinnabar)]/55"
                        : "surface-elevated border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-[var(--text-main)]"
                    }`}
                  >
                    {/* Press-and-Hold Celadon Fill Progress (fallback when modal callback not supplied) */}
                    {holdingSeal && !effectiveSealed && !onOpenSettlingRitual && (
                      <m.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.62, ease: "linear" }}
                        style={{ transformOrigin: "left center" }}
                        className="absolute inset-0 bg-[var(--accent-brand)]/20 pointer-events-none"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1">
                      {effectiveSealed ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>{onOpenSettlingRitual ? "已定心 · 再靜心" : "今日已定心"}</span>
                        </>
                      ) : onOpenSettlingRitual ? (
                        <>
                          <Wind className="w-3 h-3 tone-brand" />
                          <span>開啟定心儀式</span>
                        </>
                      ) : (
                        <span>{holdingSeal ? "蓄能落印中…" : "長按定心落印"}</span>
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* 2.8s Celebratory Daily Cinnabar Seal Ink-Bloom Banner */}
              <AnimatePresence>
                {justStamped && (
                  <m.div
                    initial={prefersReduced ? false : { opacity: 0, height: 0, y: -4 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, height: 0, y: -4 }}
                    transition={{ duration: 0.34, ease: SONG_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-3 rounded-xl surface-elevated border border-[var(--accent-cinnabar)]/45 px-3.5 py-2.5">
                      <div
                        aria-hidden="true"
                        className="w-9 h-9 rounded-xl pill-cinnabar border border-[var(--accent-cinnabar)]/40 flex items-center justify-center shrink-0 font-serif-editorial font-semibold text-xs tracking-widest"
                      >
                        定心
                      </div>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="seal-stamp seal-stamp-hanko text-[length:var(--type-meta)]">定心</span>
                          <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                            今日定心落印完成
                          </span>
                        </div>
                        <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)] leading-snug">
                          硃砂印記已落定，把專注留給今日最值得推進的那一件事。
                        </p>
                      </div>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4-Cell Tactile Lucky Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">今日釉色</div>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs font-serif-editorial font-semibold text-[var(--text-main)]">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: safeLuckyColor.hex }}
                  />
                  <span className="truncate">{safeLuckyColor.name}</span>
                </div>
              </div>
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">月亮宮位</div>
                <div className="mt-0.5 text-xs font-mono font-semibold text-[var(--text-main)] tabular-nums">
                  {briefing.luckyNumber}
                </div>
              </div>
              <Link
                href="/natal"
                title={`前往西洋本命星盤檢視金星今日所在 ${safeCompatSign.name}`}
                className="group rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] px-3 py-2 transition-colors block"
              >
                <div className="flex items-center justify-between text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  <span>金星所在</span>
                  <ChevronRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-xs font-serif-editorial font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors truncate">
                  <ZodiacGlyphIcon signId={safeCompatSign.id} className="w-3.5 h-3.5 tone-gold shrink-0" />
                  <span className="truncate">{safeCompatSign.name}</span>
                </div>
              </Link>
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">今日財神方</div>
                <div className="mt-0.5 text-xs font-serif-editorial font-semibold tone-gold truncate">
                  {briefing.almanac.caiShenDir}
                </div>
              </div>
            </div>
          </m.div>
        ) : (
          <m.div
            key="almanac"
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: SONG_EASE }}
            className="space-y-3.5"
          >
            {/* Almanac Overview Strip */}
            <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    {briefing.lunarDateLabel} · {briefing.almanac.dayGanZhi}日
                  </span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-[5px] ${relationToneClass}`}>
                    屬{briefing.almanac.personalZodiacRelation.userZodiac} · {briefing.almanac.personalZodiacRelation.status}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  {briefing.moonPhase} · 二十八宿【{briefing.almanac.xiu28}・{briefing.almanac.xiuLuck}】
                </div>
              </div>
              <Link
                href="/timing"
                className="text-[length:var(--type-meta)] font-semibold tone-brand hover:underline inline-flex items-center gap-0.5 shrink-0"
              >
                <span>十二時辰能量狀態</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Yi & Ji Side-by-Side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="editorial-callout callout-jade space-y-2">
                <div className="font-serif-editorial font-semibold text-xs tone-jade">今日宜行</div>
                <div className="flex flex-wrap gap-1.5">
                  {briefing.yiList.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-[5px] surface-card border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-medium text-[var(--text-main)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="editorial-callout callout-cinnabar space-y-2">
                <div className="font-serif-editorial font-semibold text-xs tone-cinnabar">今日宜避</div>
                <div className="flex flex-wrap gap-1.5">
                  {briefing.jiList.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-[5px] surface-card border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-medium text-[var(--text-main)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Auspicious Directions + PengZu */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "財神方位", val: briefing.almanac.caiShenDir, tone: "tone-gold" },
                { label: "喜神方位", val: briefing.almanac.xiShenDir, tone: "tone-cinnabar" },
                { label: "福神方位", val: briefing.almanac.fuShenDir, tone: "tone-jade" },
              ].map((dir) => (
                <div
                  key={dir.label}
                  className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2 text-center"
                >
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] inline-flex items-center gap-1">
                    <Compass className="w-3 h-3" />
                    <span>{dir.label}</span>
                  </div>
                  <div className={`mt-0.5 text-xs font-serif-editorial font-semibold ${dir.tone}`}>
                    {dir.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[13px] text-[var(--text-muted)] px-1 leading-[1.8]">
              <span className="font-serif-editorial font-semibold text-[var(--text-secondary)] mr-1.5">
                彭祖百忌：
              </span>
              {briefing.almanac.pengZuGan}・{briefing.almanac.pengZuZhi}
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Bottom Hairline Notification Integration Bar */}
      <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2.5 flex-wrap">
        <div className="flex items-center gap-2 min-w-0 text-[length:var(--type-meta)] text-[var(--text-secondary)]">
          {notificationEnabled ? (
            <BellRing className="w-3.5 h-3.5 tone-brand shrink-0" />
          ) : (
            <Bell className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
          )}
          <span className="truncate">
            {notificationEnabled
              ? `每日 ${morningTime} 推播 ${briefing.sign.name}運勢與黃曆晨報`
              : `開啟每日 ${briefing.sign.name}運勢與黃曆晨報推播`}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenNotifications}
          className="text-[length:var(--type-meta)] font-semibold tone-brand hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
        >
          <span>{notificationEnabled ? "管理通知" : "設定提醒"}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}
