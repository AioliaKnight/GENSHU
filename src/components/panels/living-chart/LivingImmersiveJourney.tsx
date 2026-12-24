"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Solar } from "lunar-typescript";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { BayesianLivingChartResult, CosinorRhythmResult } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  buildPredictiveForecastBundle,
  computeZiWeiDailyTransit,
  FORECAST_TRACK_META,
  type ForecastCategoryId,
} from "@/lib/engines/living-chart/predictiveForecastEngine";
import { calculateZiWeiMonthlyHoroscope } from "@/lib/engines/ziweiHoroscopeEngine";
import { HERO_VARIANTS } from "@/components/home/GenshuHero";
import { GenshuSeal } from "@/components/common/GenshuSeal";
import { activeFestivalHeroName, festivalCalendar, taipeiToday } from "@/lib/seasonalGreetings";

/**
 * 活盤沉浸串接（2026-12-24 Lee）：六屏一條捲動旅程。
 * 今日全屏立繪 → 星河光流 → 命盤地圖十二房 → 點星 → 靈獸日記與節慶印記 → 記分本。
 * 翻譯層只組裝真引擎輸出（五軌 bundle、流月流日宮位、節氣、本機打卡心情），
 * 白話、誠實顯示：零驗證不假準、錢的節奏明標準備、斷簽不懲罰。
 * 立繪成熟展示軌與 Q 互動軌分開；藝廊圖不進活盤。
 */

const CHAPTERS = [
  { id: "today", label: "今日" },
  { id: "river", label: "星河" },
  { id: "map", label: "地圖" },
  { id: "star", label: "點星" },
  { id: "diary", label: "日記" },
  { id: "ledger", label: "記分本" },
] as const;
type ChapterId = (typeof CHAPTERS)[number]["id"];

const ROOM_PLAIN: Array<[string, string, string]> = [
  ["命宮", "自己", "你怎麼看自己"],
  ["兄弟", "手足朋友", "靠近的人"],
  ["夫妻", "感情", "一起過日子的人"],
  ["子女", "孩子與作品", "你生出來的東西"],
  ["財帛", "錢", "錢進錢出的地方"],
  ["疾厄", "身體", "身體的訊號"],
  ["遷移", "外面世界", "出門遇見的風景"],
  ["交友", "朋友圈", "一起做事的人"],
  ["僕役", "朋友圈", "一起做事的人"],
  ["官祿", "工作", "你站在什麼位置"],
  ["田宅", "家", "住的地方與根"],
  ["福德", "內心", "夜深時的心"],
  ["父母", "長輩", "來處與照顧"],
];

const CATEGORY_PLAIN: Record<ForecastCategoryId, string> = {
  breakthrough: "順風的日子",
  friction: "容易卡住的日子",
  recharge: "回血的日子",
  mood: "心情天氣",
};

function smoothPath(pts: Array<[number, number]>): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

function stateWord(v: number): string {
  return v >= 58 ? "較順" : v <= 42 ? "先收" : "平常";
}

export function LivingImmersiveJourney({
  analysis,
  living,
  cosinor,
  todayPulseDone,
  checkinCount,
  psychAnsweredCount,
  psychTotalCount,
  onLightStar,
  onChat,
}: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  todayPulseDone: boolean;
  checkinCount: number;
  psychAnsweredCount: number;
  psychTotalCount: number;
  onLightStar: () => void;
  onChat: () => void;
}) {
  const bundle = useMemo(
    () => buildPredictiveForecastBundle({ analysis, living, cosinor, verifications: {} }),
    [analysis, living, cosinor],
  );
  const days = bundle.timeline.slice(0, 30);
  const today = days[0];
  const [selected, setSelected] = useState(0);
  const [showEvidence, setShowEvidence] = useState(false);
  const [activeChapter, setActiveChapter] = useState<ChapterId>("today");
  const [ink, setInk] = useState(false);
  const [moodToday, setMoodToday] = useState<{ valence: number; arousal: number } | null>(null);
  const sectionRefs = useRef<Partial<Record<ChapterId, HTMLElement | null>>>({});

  useEffect(() => {
    setInk(document.documentElement.classList.contains("theme-ink"));
    try {
      const raw = window.localStorage.getItem("genshu_mood_weather_entries_v1");
      if (raw) {
        const entries = JSON.parse(raw) as Array<{ dateKey: string; valence: number; arousal: number }>;
        const t = taipeiToday();
        const key = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
        const hit = entries.find((e) => e.dateKey === key);
        if (hit) setMoodToday({ valence: hit.valence, arousal: hit.arousal });
      }
    } catch {
      /* 本機心情讀不到就當還沒記，不合成 */
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveChapter(e.target.id.replace("living-", "") as ChapterId);
        }
      },
      { rootMargin: "-38% 0px -52% 0px" },
    );
    for (const c of CHAPTERS) {
      const el = sectionRefs.current[c.id];
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const hero = useMemo(() => {
    // 節慶限定立繪只在節慶前後 3 天（含當天）出現，平日排除。
    const festName = activeFestivalHeroName();
    const pool = HERO_VARIANTS.filter((v) => !v.gallery && (!v.festival || v.festival === festName) && (v.mood === "both" || (ink ? v.mood === "yin" : v.mood === "yang")));
    const t = taipeiToday();
    const seed = t.getFullYear() * 372 + (t.getMonth() + 1) * 31 + t.getDate();
    return pool[seed % pool.length] ?? HERO_VARIANTS[0];
  }, [ink]);

  const mapInfo = useMemo(() => {
    const t = taipeiToday();
    const lunar = Solar.fromYmd(t.getFullYear(), t.getMonth() + 1, t.getDate()).getLunar();
    const gender: "male" | "female" =
      analysis.bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）" ? "female" : "male";
    const ziweiForYear = {
      ...analysis.ziwei,
      targetYearInfo: { ...analysis.ziwei.targetYearInfo, year: lunar.getYear(), yearlyStem: "" },
    };
    const slot = calculateZiWeiMonthlyHoroscope(ziweiForYear, gender).months[Math.abs(lunar.getMonth()) - 1];
    const dayStem = today.transitDayGanZhi.slice(0, 1);
    const daily = slot
      ? computeZiWeiDailyTransit({ monthlyPalaceIndex: slot.palaceIndex, lunarDay: lunar.getDay(), dayStem })
      : null;
    return { monthlyIndex: slot?.palaceIndex ?? -1, dailyIndex: daily?.dailyPalaceIndex ?? -1 };
  }, [analysis, today.transitDayGanZhi]);

  // 整合曆：節氣區間＋節慶假期特殊節日合併，不分東西
  const calendar = useMemo(() => festivalCalendar(), []);
  const termInterval = calendar.term;
  const term = termInterval?.current ?? null;
  const sel = days[selected] ?? today;
  const todayLine =
    today.mainRiverPct >= 58
      ? "今天比平常順，重要的事可以往前排。"
      : today.mainRiverPct <= 42
        ? "今天先收，不急著攻，留一點力氣給自己。"
        : "今天跟平常差不多，一件一件來就好。";

  const W = 640;
  const H = 240;
  const padX = 14;
  const x = (i: number) => padX + (i / Math.max(1, days.length - 1)) * (W - padX * 2);
  // 對稱顯示尺：基準居中，依本月真實波動放大形狀，不改資料
  const maxDev = Math.max(14, ...days.map((d) => Math.abs(d.mainRiverPct - 50) * 1.35));
  const y = (v: number) => H / 2 - ((Math.max(50 - maxDev, Math.min(50 + maxDev, v)) - 50) / maxDev) * (H / 2 - 18);
  const river = smoothPath(days.map((d, i) => [x(i), y(d.mainRiverPct)] as [number, number]));
  const area = `${river} L${x(days.length - 1).toFixed(1)},${y(50).toFixed(1)} L${x(0).toFixed(1)},${y(50).toFixed(1)} Z`;

  const scrollTo = (id: ChapterId) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const chapterRef = (id: ChapterId) => (el: HTMLElement | null) => {
    sectionRefs.current[id] = el;
  };

  const diaryLine = moodToday
    ? moodToday.valence >= 0.6
      ? "玄小狐記：今天你心裡有太陽，星也跟著亮。嚶嗚，這樣就好。"
      : moodToday.valence <= 0.4
        ? "窯小猊記：今天雲多一點，門我守著，你安心睡。汪嗚。"
        : "樞小鶴記：今天平平的，時辰到了，我先到。嘎咕。"
    : todayPulseDone
      ? "樞小鶴記：今天的星點亮了，日子有被好好記著。嘎咕。"
      : "玄小狐等你：點亮今天的星，我就替你寫一行日記。嚶嗚。";

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <style>{`
        @keyframes living-river-flow { to { stroke-dashoffset: -28; } }
        @keyframes living-star-pulse { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        .living-river-flow { stroke-dasharray: 3 11; animation: living-river-flow 2.6s linear infinite; }
        .living-star-pulse { animation: living-star-pulse 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .living-river-flow, .living-star-pulse { animation: none; }
        }
      `}</style>

      {/* 章節導航：六屏串接的路標 */}
      <nav aria-label="活盤旅程" className="sticky top-0 z-20 flex gap-1 overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/92 px-3 py-2 backdrop-blur-sm">
        {CHAPTERS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => scrollTo(c.id)}
            aria-current={activeChapter === c.id ? "true" : undefined}
            className={`min-h-[40px] shrink-0 rounded-full px-3.5 text-sm transition-colors cursor-pointer ${
              activeChapter === c.id
                ? "bg-[var(--accent-brand)] text-[var(--bg-card)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            {c.label}
          </button>
        ))}
        <span className="ml-auto hidden shrink-0 items-center pr-1 text-[11.5px] tracking-[0.18em] text-[var(--text-muted)] sm:inline-flex">
          GENSHU
        </span>
      </nav>

      {/* 一・今日：桌機左畫右文雙欄、手機滿寬 4:5 立繪 */}
      <section
        id="living-today"
        ref={chapterRef("today")}
        aria-label="今日"
        className="relative scroll-mt-16 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-card)] md:grid md:grid-cols-[minmax(320px,380px)_1fr] md:items-stretch"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[color-mix(in_srgb,var(--accent-brand)_10%,var(--bg-card))] md:border-r md:border-[var(--border-subtle)]/70">
          <Image src={hero.src} alt={hero.label} fill priority sizes="(max-width: 768px) 100vw, 380px" className="object-cover object-center" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/62 via-black/22 to-transparent md:hidden" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 space-y-2 px-5 pb-6 text-white md:hidden">
            <p className="text-[11.5px] tracking-[0.22em] text-white/85">
              {today.dateLabel}（{today.weekdayLabel}）・{stateWord(today.mainRiverPct)}
              {termInterval ? `・${termInterval.label}` : ""}{calendar.today.map((f) => `・${f.name}`).join("")}
            </p>
            <h2 className="font-serif-editorial text-[1.7rem] leading-snug">{todayLine}</h2>
            <p className="text-sm text-white/85">往下走，看這三十天的河。</p>
          </div>
        </div>
        <div className="hidden md:flex flex-col justify-center space-y-4 px-8 py-8">
          <p className="text-[11.5px] tracking-[0.22em] text-[var(--accent-brand)]">
            {today.dateLabel}（{today.weekdayLabel}）・{stateWord(today.mainRiverPct)}
            {termInterval ? `・${termInterval.label}` : ""}{calendar.today.map((f) => `・${f.name}`).join("")}
          </p>
          <h2 className="font-serif-editorial text-3xl lg:text-4xl leading-snug text-[var(--text-main)]">{todayLine}</h2>
          <div className="h-px w-12 bg-[var(--accent-gold)]/70" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">往下走，看這三十天的河。</p>
        </div>
      </section>

      {/* 二・星河：一條主河光流，證據點開看 */}
      <section id="living-river" ref={chapterRef("river")} aria-label="星河" className="scroll-mt-16 space-y-3 px-5 py-7">
        <div className="space-y-1">
          <p className="text-[11.5px] tracking-[0.22em] text-[var(--accent-brand)]">星河</p>
          <h3 className="font-serif-editorial text-2xl text-[var(--text-main)]">一條河，看三十天</h3>
          <p className="text-sm text-[var(--text-muted)]">線在「平常的一天」上面較順，下面先收。點任一天看那天。</p>
        </div>
        <div className="relative">
          <span className="absolute left-0 top-0 text-[11.5px] text-[var(--text-muted)]">較順</span>
          <span
            className="absolute right-0 -translate-y-1/2 bg-[var(--bg-card)] px-1 text-[11.5px] text-[var(--text-muted)]"
            style={{ top: `${(y(50) / H) * 100}%` }}
          >
            平常的一天
          </span>
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full select-none" role="img" aria-label="未來三十天節律一條河">
            <defs>
              <linearGradient id="living-river-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-brand)" />
                <stop offset="62%" stopColor="var(--accent-gold)" />
                <stop offset="100%" stopColor="var(--accent-brand)" />
              </linearGradient>
            </defs>
            <path d={area} fill="var(--accent-brand)" fillOpacity={0.09} />
            <line x1={padX} y1={y(50)} x2={W - padX} y2={y(50)} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="5 5" />
            <path d={river} fill="none" stroke="url(#living-river-grad)" strokeWidth={3.4} strokeLinecap="round" />
            <path d={river} fill="none" stroke="var(--accent-gold)" strokeWidth={1.6} strokeLinecap="round" strokeOpacity={0.75} className="living-river-flow" />
            {days.map((d, i) => (
              <circle
                key={d.dateKey}
                cx={x(i)}
                cy={y(d.mainRiverPct)}
                r={i === selected ? 7.5 : i === 0 ? 5 : 3}
                fill={i === selected ? "var(--accent-gold)" : "var(--accent-brand)"}
                stroke="var(--bg-card)"
                strokeWidth={2}
                className={`cursor-pointer ${i === 0 ? "living-star-pulse" : ""}`}
                onClick={() => setSelected(i)}
              >
                <title>{`${d.dateLabel} ${stateWord(d.mainRiverPct)}`}</title>
              </circle>
            ))}
          </svg>
          <div className="flex justify-between px-1 text-[11.5px] text-[var(--text-muted)]">
            <span>今天 {today.dateLabel}</span>
            <span>{days[14]?.dateLabel}</span>
            <span>{days[days.length - 1]?.dateLabel}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-[var(--text-main)]">
            {sel.dateLabel}（{sel.weekdayLabel}）・{stateWord(sel.mainRiverPct)}
          </span>
          <button
            type="button"
            onClick={() => setShowEvidence((v) => !v)}
            aria-expanded={showEvidence}
            className="ml-auto inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-subtle)] px-4 text-sm text-[var(--text-secondary)] cursor-pointer"
          >
            {showEvidence ? "收起證據" : "點開看證據"}
          </button>
        </div>
        {showEvidence && (
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
            <p className="text-xs text-[var(--text-muted)]">五種看法一起畫這條河，意見不同都留著，誰準誰多說一點，由記分本決定。</p>
            {FORECAST_TRACK_META.map(({ id, label }) => {
              const v = sel.trackScores[id];
              return (
                <div key={id} className="flex items-center gap-2 text-xs">
                  <span className="w-32 shrink-0 text-[var(--text-secondary)]">{label}</span>
                  <span className="relative h-1.5 flex-1 rounded-full bg-[var(--border-subtle)]">
                    <span className="absolute inset-y-0 left-1/2 w-px bg-[var(--text-muted)]" aria-hidden />
                    <span
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-brand)]"
                      style={{ left: `${Math.max(0, Math.min(100, v))}%` }}
                    />
                  </span>
                  <span className="w-14 shrink-0 text-right text-[var(--text-muted)]">{stateWord(v)}</span>
                </div>
              );
            })}
            <p className="text-[11.5px] text-[var(--text-muted)]">錢的節奏還在準備，不假裝有。</p>
          </div>
        )}
      </section>

      {/* 三・地圖：十二房，今天亮一間 */}
      <section id="living-map" ref={chapterRef("map")} aria-label="命盤地圖" className="scroll-mt-16 space-y-3 border-t border-[var(--border-subtle)] px-5 py-7">
        <div className="space-y-1">
          <p className="text-[11.5px] tracking-[0.22em] text-[var(--accent-brand)]">命盤地圖</p>
          <h3 className="font-serif-editorial text-2xl text-[var(--text-main)]">十二間房，今天亮一間</h3>
          <p className="text-sm text-[var(--text-muted)]">金光是今天走到的房，青框是這個月的底色。燈一年走完十二間。</p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {analysis.ziwei.palaces.map((palace, i) => {
            const room = ROOM_PLAIN.find(([key]) => palace.name.includes(key));
            const isToday = i === mapInfo.dailyIndex;
            const isMonth = i === mapInfo.monthlyIndex;
            return (
              <div
                key={palace.name + i}
                className={`rounded-xl px-3 py-3 ${i % 4 === 1 ? "sm:translate-y-2" : ""} ${
                  isToday
                    ? "bg-[var(--accent-gold-bg)] ring-1 ring-[var(--accent-gold)]"
                    : isMonth
                      ? "ring-1 ring-[var(--accent-brand)]"
                      : "bg-[var(--accent-brand-bg)]/50"
                }`}
              >
                <p className="font-serif-editorial text-base text-[var(--text-main)]">{room?.[1] ?? palace.name}</p>
                <p className="text-[11.5px] text-[var(--text-muted)]">
                  {palace.name}
                  {palace.majorStars[0] ? `・${palace.majorStars[0].name}` : "・空房借光"}
                </p>
                {isToday && <p className="mt-1 text-[11.5px] text-[var(--accent-gold)]">今天的燈在這裡</p>}
                {!isToday && isMonth && <p className="mt-1 text-[11.5px] text-[var(--accent-brand)]">這個月的底色</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 四・點星：15 秒儀式，斷簽不懲罰 */}
      <section id="living-star" ref={chapterRef("star")} aria-label="點星" className="scroll-mt-16 space-y-4 border-t border-[var(--border-subtle)] px-5 py-7 text-center">
        <p className="text-[11.5px] tracking-[0.22em] text-[var(--accent-brand)]">點星</p>
        <h3 className="font-serif-editorial text-2xl text-[var(--text-main)]">
          {todayPulseDone ? "今天的星，亮著" : "點亮今天的星"}
        </h3>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
          十五秒，記下今天的力氣與心情天氣。漏了幾天星也不熄，回來慢慢亮就好。
          {checkinCount > 0 ? ` 你已經記了 ${checkinCount} 天。` : ""}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={onLightStar}
            className="inline-flex min-h-[48px] items-center rounded-full bg-[var(--accent-brand)] px-6 text-base text-[var(--bg-card)] cursor-pointer"
          >
            {todayPulseDone ? "再看看今天的記錄" : "點亮今天的星・15 秒"}
          </button>
          <button
            type="button"
            onClick={onChat}
            className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--border-subtle)] px-5 text-sm text-[var(--text-secondary)] cursor-pointer"
          >
            聊三句話{psychTotalCount > 0 ? `（已認識你 ${psychAnsweredCount}/${psychTotalCount} 句）` : ""}
          </button>
        </div>
      </section>

      {/* 五・日記與節慶印記 */}
      <section id="living-diary" ref={chapterRef("diary")} aria-label="靈獸日記" className="scroll-mt-16 space-y-3 border-t border-[var(--border-subtle)] px-5 py-7">
        <p className="text-[11.5px] tracking-[0.22em] text-[var(--accent-brand)]">靈獸日記</p>
        <p className="font-serif-editorial text-xl leading-relaxed text-[var(--text-main)]">{diaryLine}</p>
        <div className="flex items-center gap-4 pt-1">
          <GenshuSeal size={52} />
          <div className="space-y-0.5">
            <p className="text-sm text-[var(--text-main)]">
              {term ? `${term.name}的印記` : "節氣印記"}
              {termInterval?.next && termInterval.nextDays ? `・${termInterval.next.name}還有 ${termInterval.nextDays} 天` : ""}
            </p>
            <p className="text-sm text-[var(--text-main)]">
              {[...calendar.today, ...calendar.upcoming].map((f) => f.label).join("・")}
            </p>
            <p className="text-[11.5px] text-[var(--text-muted)]">節氣、節慶與假期到了自然蓋章，缺席也不取消資格。三十天，成一本小冊子。</p>
          </div>
        </div>
      </section>

      {/* 六・記分本：事前寫死，事後攤開 */}
      <section id="living-ledger" ref={chapterRef("ledger")} aria-label="記分本" className="scroll-mt-16 space-y-3 border-t border-[var(--border-subtle)] px-5 py-7">
        <div className="space-y-1">
          <p className="text-[11.5px] tracking-[0.22em] text-[var(--accent-brand)]">記分本</p>
          <h3 className="font-serif-editorial text-2xl text-[var(--text-main)]">先寫死，再攤開核對</h3>
          <p className="text-sm text-[var(--text-muted)]">{bundle.resetNotice}</p>
        </div>
        <div className="space-y-0">
          {(Object.keys(CATEGORY_PLAIN) as ForecastCategoryId[]).map((cat) => {
            const state = bundle.hedge.byCategory[cat];
            return (
              <div key={cat} className="flex items-baseline justify-between gap-3 border-b border-[var(--border-subtle)] py-2.5 last:border-b-0">
                <span className="text-sm text-[var(--text-main)]">{CATEGORY_PLAIN[cat]}</span>
                <span className="text-xs text-[var(--text-muted)]">
                  {state.accuracyPct === null ? "尚未開始驗證" : `核對 ${state.verifiedCount} 次`}
                </span>
              </div>
            );
          })}
        </div>
        {bundle.forecasts.slice(0, 3).map((f) => (
          <p key={f.id} className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {f.dateLabel}・{f.statement}
          </p>
        ))}
        <p className="pt-2 text-center font-serif-editorial text-base text-[var(--text-main)]">看完命盤，關掉頁面，好好生活。</p>
      </section>
    </div>
  );
}
