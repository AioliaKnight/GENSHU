"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Solar } from "lunar-typescript";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type {
  BayesianLivingChartResult,
  CosinorRhythmResult,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import {
  buildPredictiveForecastBundle,
  computeZiWeiDailyTransit,
  FORECAST_TRACK_META,
  type ForecastCategoryId,
} from "@/lib/engines/living-chart/predictiveForecastEngine";
import {
  MOOD_WEATHER_STORAGE_KEY,
  MOOD_WEATHER_UPDATED_EVENT,
  type MoodWeatherEntry,
} from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import { calculateZiWeiMonthlyHoroscope } from "@/lib/engines/ziweiHoroscopeEngine";
import { HERO_VARIANTS } from "@/components/home/GenshuHero";
import { GenshuSeal } from "@/components/common/GenshuSeal";
import { activeFestivalHeroName, festivalCalendar, taipeiToday } from "@/lib/seasonalGreetings";
import type {
  PsychSuiteAnswers,
  PsychSuiteEvaluation,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import {
  buildProtagonistStoryContext,
  composeRoomOpeningLine,
  getPalaceRoomProgress,
  matchPalaceRoomByName,
  PALACE_STORY_ROOMS,
  STORY_SPIRITS,
  type PalaceStoryRoom,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";

/**
 * GENSHU · 活盤物語 v2（第一階段統一四分頁殼層）
 * - 宋窯斜切金線（右下切角幾何、全正立 >= 15.5px 閱讀字級、立繪零遮臉）
 * - 陰陽雙底色一致化（松煙墨硯 / 汝窯素宣）
 * - 統一四分頁：星河 · 十二房（52 題無縫進房心測）· 狀態誌（主角命盤底盤＋五源證據＋記分本）· 收藏冊（54 幅立繪＋節氣印記）
 * - 結合 ProtagonistStoryContext，以八字／星盤／人類圖與 52 題心測打造十二宮互動問答與節律對照。
 */

type StoryShellTab = "river" | "palaces" | "status" | "collection";

const SHELL_TABS: ReadonlyArray<{ id: StoryShellTab; label: string; hint: string }> = [
  { id: "river", label: "星河", hint: "今日與 30 天" },
  { id: "palaces", label: "十二房", hint: "52 題進房聊" },
  { id: "status", label: "狀態誌", hint: "底盤與記分本" },
  { id: "collection", label: "收藏冊", hint: "立繪與節氣" },
];

const CATEGORY_PLAIN: Record<ForecastCategoryId, string> = {
  breakthrough: "順風的日子",
  friction: "容易卡住的日子",
  recharge: "回血的日子",
  mood: "心情天氣",
};

const OCEAN_NATURAL_CHOICES: ReadonlyArray<{ val: 1 | 2 | 3 | 4 | 5; label: string }> = [
  { val: 5, label: "非常貼近我平常的樣子" },
  { val: 4, label: "大多數時候會這樣" },
  { val: 3, label: "看情境，一半一半" },
  { val: 2, label: "平常比較少這樣" },
  { val: 1, label: "幾乎不會這樣做" },
];

const CHAMFER_STYLE: React.CSSProperties = {
  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)",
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
  psychAnswers,
  psychEval,
  onChangePsychAnswers,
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
  psychAnswers?: PsychSuiteAnswers;
  psychEval?: PsychSuiteEvaluation;
  onChangePsychAnswers?: (next: PsychSuiteAnswers) => void;
  onLightStar: () => void;
  onChat: () => void;
}) {
  const [moodEntries, setMoodEntries] = useState<MoodWeatherEntry[]>([]);
  const bundle = useMemo(
    () => buildPredictiveForecastBundle({ analysis, living, cosinor, verifications: {}, moodEntries }),
    [analysis, living, cosinor, moodEntries],
  );
  const days = bundle.timeline.slice(0, 30);
  const today = days[0];

  const [activeTab, setActiveTab] = useState<StoryShellTab>("river");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [showEvidence, setShowEvidence] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [justSealedNote, setJustSealedNote] = useState<string | null>(null);
  const [selectedArtworkIdx, setSelectedArtworkIdx] = useState(0);
  const [ink, setInk] = useState(false);
  const [moodToday, setMoodToday] = useState<{ valence: number; arousal: number } | null>(null);

  const safeAnswers: PsychSuiteAnswers = psychAnswers ?? { ocean: {}, jung8: {}, decision: {} };
  const riverSvgRef = useRef<SVGSVGElement | null>(null);

  // 星河入場：Anime.js 動態載入描繪主曲線、星點依序亮起（僅活盤 chunk 載入）。
  // 失敗或偏好減少動態時曲線直接完整顯示，不藏內容。
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    import("animejs")
      .then(({ animate, stagger, svg }) => {
        const root = riverSvgRef.current;
        if (cancelled || !root) return;
        const mainPath = root.querySelector<SVGPathElement>("[data-river-main]");
        const dots = root.querySelectorAll<SVGCircleElement>("[data-river-dot]");
        const animations: Array<{ revert: () => void }> = [];
        if (mainPath) {
          animations.push(
            animate(svg.createDrawable(mainPath), {
              draw: ["0 0", "0 1"],
              duration: 1400,
              ease: "inOutQuad",
            }),
          );
        }
        if (dots.length > 0) {
          animations.push(
            animate(dots, {
              opacity: [0, 1],
              duration: 420,
              delay: stagger(36, { start: 240 }),
              ease: "outQuad",
            }),
          );
        }
        revert = () => animations.forEach((a) => a.revert());
      })
      .catch(() => {
        /* 動畫載入失敗時保持靜態完整曲線 */
      });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  useEffect(() => {
    setInk(document.documentElement.classList.contains("theme-ink"));
    const loadMood = () => {
      try {
        const raw = window.localStorage.getItem(MOOD_WEATHER_STORAGE_KEY);
        if (raw) {
          const entries = JSON.parse(raw) as MoodWeatherEntry[];
          if (Array.isArray(entries)) {
            setMoodEntries(entries);
            const t = taipeiToday();
            const key = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
            const hit = entries.find((e) => e.dateKey === key);
            if (hit) setMoodToday({ valence: hit.valence, arousal: hit.arousal });
          }
        }
      } catch {
        /* 本機心情讀不到時保持空白 */
      }
    };
    loadMood();
    window.addEventListener(MOOD_WEATHER_UPDATED_EVENT, loadMood);
    return () => window.removeEventListener(MOOD_WEATHER_UPDATED_EVENT, loadMood);
  }, []);

  const protagonist = useMemo(
    () => buildProtagonistStoryContext(analysis, psychEval),
    [analysis, psychEval],
  );

  const hero = useMemo(() => {
    const festName = activeFestivalHeroName();
    const pool = HERO_VARIANTS.filter(
      (v) =>
        !v.gallery &&
        (!v.festival || v.festival === festName) &&
        (v.mood === "both" || (ink ? v.mood === "yin" : v.mood === "yang")),
    );
    const t = taipeiToday();
    const seed = t.getFullYear() * 372 + (t.getMonth() + 1) * 31 + t.getDate();
    return pool[seed % pool.length] ?? HERO_VARIANTS[0];
  }, [ink]);

  const galleryShowcase = useMemo(
    () => HERO_VARIANTS.filter((v) => !v.gallery).slice(0, 12),
    [],
  );

  const mapInfo = useMemo(() => {
    const t = taipeiToday();
    const lunar = Solar.fromYmd(t.getFullYear(), t.getMonth() + 1, t.getDate()).getLunar();
    const gender: "male" | "female" =
      analysis.bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）" ? "female" : "male";
    const ziweiForYear = {
      ...analysis.ziwei,
      targetYearInfo: { ...analysis.ziwei.targetYearInfo, year: lunar.getYear(), yearlyStem: "" },
    };
    const slot = calculateZiWeiMonthlyHoroscope(ziweiForYear, gender).months[
      Math.abs(lunar.getMonth()) - 1
    ];
    const dayStem = today.transitDayGanZhi.slice(0, 1);
    const daily = slot
      ? computeZiWeiDailyTransit({
          monthlyPalaceIndex: slot.palaceIndex,
          lunarDay: lunar.getDay(),
          dayStem,
        })
      : null;
    const monthlyPalace = slot ? analysis.ziwei.palaces[slot.palaceIndex] : undefined;
    const dailyPalace = daily ? analysis.ziwei.palaces[daily.dailyPalaceIndex] : undefined;
    return {
      monthlyIndex: slot?.palaceIndex ?? -1,
      dailyIndex: daily?.dailyPalaceIndex ?? -1,
      monthlyRoomId: monthlyPalace ? matchPalaceRoomByName(monthlyPalace.name).id : "self",
      dailyRoomId: dailyPalace ? matchPalaceRoomByName(dailyPalace.name).id : "spouse",
    };
  }, [analysis, today.transitDayGanZhi]);

  const palaceMajorStarByRoomId = useMemo(() => {
    const rec: Record<string, string | undefined> = {};
    for (const p of analysis.ziwei.palaces) {
      const rm = matchPalaceRoomByName(p.name);
      if (!rec[rm.id]) {
        rec[rm.id] = p.majorStars[0]?.name;
      }
    }
    return rec;
  }, [analysis.ziwei.palaces]);

  const todayRoom = useMemo(
    () => PALACE_STORY_ROOMS.find((r) => r.id === mapInfo.dailyRoomId) ?? PALACE_STORY_ROOMS[0],
    [mapInfo.dailyRoomId],
  );

  const activeRoom: PalaceStoryRoom | null = useMemo(
    () => PALACE_STORY_ROOMS.find((r) => r.id === activeRoomId) ?? null,
    [activeRoomId],
  );

  const calendar = useMemo(() => festivalCalendar(), []);
  const termInterval = calendar.term;
  const term = termInterval?.current ?? null;
  const sel = days[selectedDayIdx] ?? today;

  const todayHeadline =
    today.mainRiverPct >= 58
      ? "今天河面順暢，重要的事可以往前排"
      : today.mainRiverPct <= 42
        ? "今天先收力氣，穩住眼前一件小事"
        : "今天河面平常，一件一件慢慢來";

  const todaySpiritGreeting = `${protagonist.companionSpirit.voiceTag}。${protagonist.dayMasterGan}${protagonist.dayMasterElement}的你今天走到「${todayRoom.plainTitle}・${todayRoom.palaceLabel}」，星河沒有催你，先把最重要的一件小事做穩就好。`;

  const diaryLine = moodToday
    ? moodToday.valence >= 0.6
      ? "玄小狐記：今天你心裡有太陽，星也跟著亮。嚶嗚，這樣就好。"
      : moodToday.valence <= 0.4
        ? "曜猊記：今天雲多一點，門我守著，你安心睡。低吟。"
        : "樞鶴記：今天步調平穩，時辰到了，我先在這裡等你。清鳴。"
    : todayPulseDone
      ? "樞鶴記：今天的星點亮了，日子有被好好記著。清鳴。"
      : "玄小狐等你：花 15 秒點亮今天的星，我就替你寫一行日記。嚶嗚。";

  // Star River SVG geometry (clean non-overlapping curve)
  const W = 640;
  const H = 190;
  const padX = 16;
  const x = (i: number) => padX + (i / Math.max(1, days.length - 1)) * (W - padX * 2);
  const maxDev = Math.max(14, ...days.map((d) => Math.abs(d.mainRiverPct - 50) * 1.35));
  const y = (v: number) =>
    H / 2 - ((Math.max(50 - maxDev, Math.min(50 + maxDev, v)) - 50) / maxDev) * (H / 2 - 20);
  const riverPath = smoothPath(days.map((d, i) => [x(i), y(d.mainRiverPct)] as [number, number]));
  const areaPath = `${riverPath} L${x(days.length - 1).toFixed(1)},${y(50).toFixed(1)} L${x(0).toFixed(1)},${y(50).toFixed(1)} Z`;

  const openRoomDialogue = (roomId: string) => {
    setActiveTab("palaces");
    setActiveRoomId(roomId);
    setJustSealedNote(null);
  };

  const handleAnswerOcean = (id: string, val: 1 | 2 | 3 | 4 | 5) => {
    if (!onChangePsychAnswers) {
      onChat();
      return;
    }
    onChangePsychAnswers({
      ...safeAnswers,
      ocean: { ...safeAnswers.ocean, [id]: val },
    });
    setJustSealedNote("已記下你的回答，並即時校準活盤權重。");
  };

  const handleAnswerJung = (id: string, choice: "A" | "B") => {
    if (!onChangePsychAnswers) {
      onChat();
      return;
    }
    onChangePsychAnswers({
      ...safeAnswers,
      jung8: { ...safeAnswers.jung8, [id]: choice },
    });
    setJustSealedNote("已記下你的直覺選擇，認知輪廓同步更新。");
  };

  const handleAnswerDecision = (id: string, val: 1 | 2 | 3 | 4) => {
    if (!onChangePsychAnswers) {
      onChat();
      return;
    }
    onChangePsychAnswers({
      ...safeAnswers,
      decision: { ...safeAnswers.decision, [id]: val },
    });
    setJustSealedNote("已記下你的決策節奏，下次路線模擬會更貼近你。");
  };

  // Focus Mode: 進房對話層（零遮臉立繪 + 正立 >= 15.5px 對話與選項）
  if (activeRoom) {
    const progress = getPalaceRoomProgress(activeRoom, safeAnswers);
    const spirit = STORY_SPIRITS[activeRoom.spiritId];
    const majorStar = palaceMajorStarByRoomId[activeRoom.id];
    const openingLine = composeRoomOpeningLine({
      room: activeRoom,
      ctx: protagonist,
      majorStarName: majorStar,
      isTodayRoom: activeRoom.id === mapInfo.dailyRoomId,
      isMonthMain: activeRoom.id === mapInfo.monthlyRoomId,
      answeredCount: progress.answeredCount,
    });
    const nextQ = progress.nextQuestion;

    return (
      <section
        aria-label={`${activeRoom.plainTitle}房專注對話`}
        className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)]"
      >
        {/* Top Focus Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-3">
          <button
            type="button"
            onClick={() => {
              setActiveRoomId(null);
              setJustSealedNote(null);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-main)] hover:text-[var(--accent-brand)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回十二間房</span>
          </button>
          <span className="rounded border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--accent-brand)]">
            {activeRoom.palaceLabel} · 已記住 {progress.answeredCount}/{progress.totalCount} 句
          </span>
        </div>

        {/* Unobstructed Spirit Stage + Upright Dialogue */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative aspect-[4/5] md:col-span-5 md:aspect-auto md:min-h-[420px] overflow-hidden bg-[color-mix(in_srgb,var(--accent-brand)_10%,var(--bg-card))] border-b md:border-b-0 md:border-r border-[var(--border-subtle)]">
            <Image
              src={spirit.artworkSrc}
              alt={spirit.name}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-top"
            />
            <div className="absolute right-3 top-3 rounded border border-[var(--accent-gold)]/45 bg-black/70 px-2.5 py-1 text-xs font-medium text-[var(--btn-primary-text)] backdrop-blur-sm">
              {activeRoom.plainTitle}房 · {majorStar ? `${majorStar}坐鎮` : "空房借光"}
            </div>
          </div>

          <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              {/* Spirit Speech Card */}
              <div
                style={CHAMFER_STYLE}
                className="border border-[var(--border-strong)] border-l-[3px] border-l-[var(--accent-gold)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block bg-[var(--accent-gold)] px-2.5 py-0.5 text-xs font-medium text-[var(--btn-primary-text)]">
                    {spirit.name}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{spirit.role}</span>
                </div>
                <p className="text-[15.5px] leading-relaxed text-[var(--text-main)]">
                  {openingLine}
                </p>
              </div>

              {justSealedNote && (
                <div className="flex items-center gap-2 rounded-lg border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--accent-brand)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{justSealedNote}</span>
                </div>
              )}

              {/* Question & Upright Choices */}
              {nextQ ? (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="text-xs font-medium tracking-wide text-[var(--accent-brand)]">
                      第 {progress.answeredCount + 1} / {progress.totalCount} 句情境對話
                    </div>
                    <p className="font-serif-editorial text-[16.5px] font-medium leading-snug text-[var(--text-main)]">
                      {nextQ.item.prompt}
                    </p>
                  </div>

                  {nextQ.kind === "ocean" && (
                    <div className="space-y-2">
                      {OCEAN_NATURAL_CHOICES.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          style={CHAMFER_STYLE}
                          onClick={() => handleAnswerOcean(nextQ.item.id, opt.val)}
                          className="w-full text-left border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] px-4 py-3 text-[15px] leading-snug text-[var(--text-main)] transition-colors cursor-pointer"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {nextQ.kind === "jung8" && (
                    <div className="space-y-2.5">
                      {(["A", "B"] as const).map((side) => {
                        const opt = side === "A" ? nextQ.item.optionA : nextQ.item.optionB;
                        return (
                          <button
                            key={side}
                            type="button"
                            style={CHAMFER_STYLE}
                            onClick={() => handleAnswerJung(nextQ.item.id, side)}
                            className="w-full text-left border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] px-4 py-3.5 transition-colors cursor-pointer space-y-1"
                          >
                            <div className="text-[15.5px] font-medium text-[var(--text-main)]">
                              <span className="mr-2 font-mono text-xs text-[var(--accent-brand)]">
                                {side}
                              </span>
                              {opt.label}
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                              {opt.sub}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {nextQ.kind === "decision" && (
                    <div className="space-y-2">
                      {nextQ.item.options.map((opt, idx) => (
                        <button
                          key={opt.value}
                          type="button"
                          style={CHAMFER_STYLE}
                          onClick={() => handleAnswerDecision(nextQ.item.id, opt.value)}
                          className="w-full text-left border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] px-4 py-3 transition-colors cursor-pointer space-y-0.5"
                        >
                          <div className="text-[15px] font-medium text-[var(--text-main)]">
                            <span className="mr-2 font-mono text-xs text-[var(--accent-brand)]">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            {opt.label}
                          </div>
                          <p className="text-sm text-[var(--text-secondary)]">{opt.detail}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div
                  style={CHAMFER_STYLE}
                  className="border border-[var(--accent-gold)]/50 bg-[var(--accent-gold-bg)] p-4 space-y-2"
                >
                  <div className="font-serif-editorial text-base font-medium text-[var(--text-main)]">
                    {activeRoom.plainTitle}房已全數封緘（{progress.totalCount}/{progress.totalCount} 句）
                  </div>
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {spirit.name}已經記住你在{activeRoom.palaceLabel}的真實反應。你可以隨時逛去下一間還沒聊完的房，或回到星河看今天節奏。
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
              <span>回答即時寫入活盤心測權重，隨時離開都自動存檔</span>
              <button
                type="button"
                onClick={() => {
                  setActiveRoomId(null);
                  setJustSealedNote(null);
                }}
                className="font-medium text-[var(--accent-brand)] hover:underline cursor-pointer"
              >
                先聊到這裡，回十二間房
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)]">
      <style>{`
        @keyframes living-river-flow { to { stroke-dashoffset: -28; } }
        @keyframes living-star-pulse { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        .living-river-flow { stroke-dasharray: 3 11; animation: living-river-flow 2.6s linear infinite; }
        .living-star-pulse { animation: living-star-pulse 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .living-river-flow, .living-star-pulse { animation: none; }
        }
      `}</style>

      {/* Top Bar: Brand Identity + Date/Solar Term */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="font-serif-editorial text-sm font-medium tracking-[0.14em] text-[var(--accent-brand)]">
            GENSHU · 活盤物語
          </span>
          <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
            {protagonist.storySeedLabel}
          </span>
        </div>
        <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]">
          {today.dateLabel}（{today.weekdayLabel}）
          {termInterval ? `・${termInterval.label}` : ""}
          {calendar.today.map((f) => `・${f.name}`).join("")}
        </span>
      </div>

      {/* Unified 4-Tab Bar (宋窯四分頁導覽) */}
      <nav
        aria-label="活盤物語四分頁導覽"
        className="grid grid-cols-4 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]"
      >
        {SHELL_TABS.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center py-3 px-2 transition-colors cursor-pointer ${
                isActive
                  ? "text-[var(--accent-brand)] font-medium bg-[var(--accent-brand-bg)]/45"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]/60"
              }`}
            >
              <span className="text-[14.5px] leading-tight">{t.label}</span>
              <span className="text-xs text-[var(--text-muted)] mt-0.5 hidden sm:block">
                {t.hint}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-0 h-[2.5px] rounded-t bg-[var(--accent-brand)]"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* TAB 1: 今日星河（立繪零遮臉 + 30 日曲線 + 15 秒單次閉環） */}
      {activeTab === "river" && (
        <div className="space-y-5 p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Unobstructed Portrait Stage */}
            <div className="relative aspect-[4/5] md:col-span-5 md:aspect-auto md:min-h-[340px] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--accent-brand)_10%,var(--bg-card))]">
              <Image
                src={hero.src}
                alt={hero.label}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute left-3 bottom-3 rounded border border-[var(--accent-gold)]/45 bg-black/72 px-3 py-1 text-xs font-medium text-[var(--btn-primary-text)] backdrop-blur-sm">
                同行靈獸・{protagonist.companionSpirit.name}
                {checkinCount > 0 ? ` · 第 ${checkinCount} 天` : " · 初見"}
              </div>
            </div>

            {/* Right: Star River Card + Spirit Dialogue */}
            <div className="md:col-span-7 flex flex-col justify-between gap-4">
              {/* Star River Card */}
              <div
                style={CHAMFER_STYLE}
                className="border border-[var(--border-strong)] border-l-[3px] border-l-[var(--accent-gold)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium tracking-[0.14em] text-[var(--accent-brand)]">
                      今日星河 · 未來三十天節律
                    </div>
                    <h2 className="font-serif-editorial text-xl sm:text-2xl font-medium text-[var(--text-main)] mt-0.5">
                      {todayHeadline}
                    </h2>
                  </div>
                  <span className="rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-muted)]">
                    虛線為平常基準
                  </span>
                </div>

                <div className="pt-1">
                  <svg
                    ref={riverSvgRef}
                    viewBox={`0 0 ${W} ${H}`}
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label="未來三十天節律星河曲線"
                  >
                    <defs>
                      <linearGradient id="living-river-v2-grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="var(--accent-brand)" />
                        <stop offset="60%" stopColor="var(--accent-gold)" />
                        <stop offset="100%" stopColor="var(--accent-brand)" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="var(--accent-brand)" fillOpacity={0.1} />
                    <line
                      x1={padX}
                      y1={y(50)}
                      x2={W - padX}
                      y2={y(50)}
                      stroke="currentColor"
                      strokeOpacity={0.32}
                      strokeDasharray="5 5"
                    />
                    <path
                      data-river-main
                      d={riverPath}
                      fill="none"
                      stroke="url(#living-river-v2-grad)"
                      strokeWidth={3.2}
                      strokeLinecap="round"
                    />
                    <path
                      d={riverPath}
                      fill="none"
                      stroke="var(--accent-gold)"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeOpacity={0.75}
                      className="living-river-flow"
                    />
                    {days.map((d, i) => (
                      <circle
                        data-river-dot
                        key={d.dateKey}
                        cx={x(i)}
                        cy={y(d.mainRiverPct)}
                        r={i === selectedDayIdx ? 7 : i === 0 ? 5.2 : 3}
                        fill={
                          i === selectedDayIdx
                            ? "var(--accent-gold)"
                            : "var(--accent-brand)"
                        }
                        stroke="var(--bg-card)"
                        strokeWidth={2}
                        className={`cursor-pointer ${i === 0 ? "living-star-pulse" : ""}`}
                        onClick={() => setSelectedDayIdx(i)}
                      >
                        <title>{`${d.dateLabel} ${stateWord(d.mainRiverPct)}`}</title>
                      </circle>
                    ))}
                  </svg>
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
                    <span>今天 {today.dateLabel}</span>
                    <span>
                      已選：{sel.dateLabel}（{sel.weekdayLabel}）・{stateWord(sel.mainRiverPct)}
                    </span>
                    <span>{days[days.length - 1]?.dateLabel}</span>
                  </div>
                </div>
              </div>

              {/* 15-Second Single-Session Dialogue Box */}
              <div
                style={CHAMFER_STYLE}
                className="border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block bg-[var(--accent-gold)] px-2.5 py-0.5 text-xs font-medium text-[var(--btn-primary-text)]">
                    {protagonist.companionSpirit.name}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    15 秒單次閉環 · 斷簽不扣分
                  </span>
                </div>
                <p className="text-[15.5px] leading-relaxed text-[var(--text-main)]">
                  {todaySpiritGreeting}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-0.5">
                  <button
                    type="button"
                    style={CHAMFER_STYLE}
                    onClick={() => openRoomDialogue(todayRoom.id)}
                    className="btn-imperial inline-flex min-h-[44px] items-center justify-center px-4 py-2 text-sm font-medium cursor-pointer"
                  >
                    進今日房：{todayRoom.plainTitle}（{todayRoom.palaceLabel}）→
                  </button>
                  <button
                    type="button"
                    style={CHAMFER_STYLE}
                    onClick={onLightStar}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition-colors cursor-pointer"
                  >
                    {todayPulseDone ? "今日已點星・看紀錄" : "點亮今天的星・15 秒"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEvidence((v) => !v)}
                    aria-expanded={showEvidence}
                    className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-brand)] cursor-pointer"
                  >
                    {showEvidence ? "收起五源證據" : "展開五源證據"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {showEvidence && (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[var(--text-main)]">
                  {sel.dateLabel} 五源證據對照
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  五種看法各自保留，誰準誰多說一點由記分本決定
                </span>
              </div>
              <div className="space-y-2">
                {FORECAST_TRACK_META.map(({ id, label }) => {
                  const v = sel.trackScores[id];
                  return (
                    <div key={id} className="flex items-center gap-3 text-sm">
                      <span className="w-36 shrink-0 text-[var(--text-secondary)]">{label}</span>
                      <span className="relative h-2 flex-1 rounded-full bg-[var(--border-subtle)]">
                        <span
                          className="absolute inset-y-0 left-1/2 w-px bg-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                        <span
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-brand)]"
                          style={{ left: `${Math.max(4, Math.min(96, v))}%` }}
                        />
                      </span>
                      <span className="w-14 shrink-0 text-right font-medium text-[var(--text-main)]">
                        {stateWord(v)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                錢的節奏還在準備中，目前誠實留白、絕不假裝有預測。
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 十二間房（52 題無縫進房心測） */}
      {activeTab === "palaces" && (
        <div className="space-y-5 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[var(--accent-brand)]">
                十二間房 · 52 句無縫心測
              </p>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-medium text-[var(--text-main)] mt-0.5">
                挑一間房坐下聊，活盤會慢慢記住你
              </h2>
            </div>
            <span className="rounded border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-3 py-1 text-xs font-medium text-[var(--accent-brand)]">
              已記住 {psychAnsweredCount} / {psychTotalCount} 句
            </span>
          </div>

          {/* Today Spotlight Card */}
          <div
            style={CHAMFER_STYLE}
            className="flex flex-col sm:flex-row sm:items-center gap-4 border-[1.5px] border-[var(--accent-brand)] bg-[var(--bg-card-elevated)] p-4"
          >
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)]">
              <Image
                src={STORY_SPIRITS[todayRoom.spiritId].artworkSrc}
                alt={STORY_SPIRITS[todayRoom.spiritId].name}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1 space-y-1">
              <div className="text-xs font-medium tracking-wider text-[var(--accent-brand)]">
                今日流日亮燈
              </div>
              <div className="font-serif-editorial text-lg font-medium text-[var(--text-main)]">
                {todayRoom.plainTitle}・{todayRoom.palaceLabel}
                {palaceMajorStarByRoomId[todayRoom.id]
                  ? `（${palaceMajorStarByRoomId[todayRoom.id]}）`
                  : ""}
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                {STORY_SPIRITS[todayRoom.spiritId].name}在房裡等你 · 已記住{" "}
                {getPalaceRoomProgress(todayRoom, safeAnswers).answeredCount}/
                {todayRoom.questionRefs.length} 句
              </p>
            </div>
            <button
              type="button"
              style={CHAMFER_STYLE}
              onClick={() => openRoomDialogue(todayRoom.id)}
              className="btn-imperial inline-flex min-h-[44px] shrink-0 items-center justify-center px-5 py-2 text-sm font-medium cursor-pointer"
            >
              進房聊一句 →
            </button>
          </div>

          {/* 3x4 Song Celadon Architectural Room Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {PALACE_STORY_ROOMS.map((room) => {
              const prog = getPalaceRoomProgress(room, safeAnswers);
              const isToday = room.id === mapInfo.dailyRoomId;
              const isMonth = room.id === mapInfo.monthlyRoomId;
              const majorStar = palaceMajorStarByRoomId[room.id];

              return (
                <button
                  key={room.id}
                  type="button"
                  style={CHAMFER_STYLE}
                  onClick={() => openRoomDialogue(room.id)}
                  className={`text-left p-3.5 transition-all cursor-pointer flex flex-col justify-between min-h-[108px] border ${
                    isToday
                      ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]/55"
                      : isMonth
                        ? "border-[var(--accent-gold)] bg-[var(--accent-gold-bg)]/55"
                        : room.financePending
                          ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-reading-well)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-serif-editorial text-base font-medium text-[var(--text-main)]">
                        {room.plainTitle}
                      </span>
                      {isToday && (
                        <span className="text-xs font-medium text-[var(--accent-brand)]">
                          今日
                        </span>
                      )}
                      {!isToday && isMonth && (
                        <span className="text-xs font-medium text-[var(--accent-gold)]">
                          本月
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      {room.palaceLabel}
                      {majorStar ? `・${majorStar}` : ""}
                    </div>
                  </div>

                  <div className="pt-2.5 flex items-center justify-between text-xs font-medium">
                    <span
                      className={
                        room.financePending
                          ? "text-[var(--text-muted)]"
                          : prog.isComplete
                            ? "text-[var(--accent-brand)]"
                            : "text-[var(--text-secondary)]"
                      }
                    >
                      {room.financePending
                        ? `節奏準備中 · ${prog.answeredCount}/${prog.totalCount}`
                        : prog.answeredCount === 0
                          ? "還沒聊過"
                          : `已記住 ${prog.answeredCount}/${prog.totalCount} 句`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
            青框為今日流日亮燈房，金框為本月主房；未亮不鎖門、漏天不扣分。52 題心測自然散落在十二間房裡，每次進房聊一兩句即可完成校準。
          </p>
        </div>
      )}

      {/* TAB 3: 狀態誌（主角出廠底盤 × 五源證據 × 記分本） */}
      {activeTab === "status" && (
        <div className="space-y-5 p-4 sm:p-6">
          {/* Protagonist Chart-Aware Identity Banner */}
          <div
            style={CHAMFER_STYLE}
            className="border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-medium tracking-[0.14em] text-[var(--accent-brand)]">
                  PERSONAL STATUS · 主角出廠底盤
                </div>
                <h2 className="font-serif-editorial text-xl font-medium text-[var(--text-main)] mt-0.5">
                  {protagonist.dayMasterGan}
                  {protagonist.dayMasterElement}日主 · {protagonist.sunSign} ·{" "}
                  {protagonist.humanDesignType}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                專屬劇情底本已就緒
              </span>
            </div>

            {/* 4 Pillars Row */}
            {protagonist.fourPillars.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {protagonist.fourPillars.map((p) => (
                  <div
                    key={p.label}
                    style={CHAMFER_STYLE}
                    className={`p-2.5 text-center border ${
                      p.isDay
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-[var(--btn-primary-text)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)]"
                    }`}
                  >
                    <div className="text-xs opacity-80">{p.label}</div>
                    <div className="font-serif-editorial text-lg font-medium mt-0.5">
                      {p.ganZhi}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Core Traits */}
            <div className="divide-y divide-[var(--border-subtle)] text-[15px]">
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-[var(--text-muted)]">天生底子</span>
                <span className="font-medium text-[var(--text-main)]">
                  {protagonist.dayMasterImagery}
                </span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-[var(--text-muted)]">星盤與決策節奏</span>
                <span className="font-medium text-[var(--text-main)]">
                  上升{protagonist.ascendantSign} · {protagonist.humanDesignStrategy}
                </span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 py-2.5">
                <span className="text-[var(--text-muted)]">心測校準進度</span>
                <span className="font-medium text-[var(--text-main)]">
                  {psychAnsweredCount}/{psychTotalCount} 句
                  {protagonist.mbtiCode ? `（認知輪廓 ${protagonist.mbtiCode}）` : ""}
                </span>
              </div>
            </div>
          </div>

          {/* Pre-Committed Forecast Ledger */}
          <div
            style={CHAMFER_STYLE}
            className="border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3"
          >
            <div>
              <div className="text-xs font-medium tracking-[0.14em] text-[var(--accent-brand)]">
                記分本 · 先寫死，再攤開核對
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{bundle.resetNotice}</p>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {(Object.keys(CATEGORY_PLAIN) as ForecastCategoryId[]).map((cat) => {
                const state = bundle.hedge.byCategory[cat];
                return (
                  <div
                    key={cat}
                    className="flex items-baseline justify-between gap-3 py-2.5 text-[15px]"
                  >
                    <span className="text-[var(--text-main)]">{CATEGORY_PLAIN[cat]}</span>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {state.accuracyPct === null
                        ? "尚未開始驗證"
                        : `已核對 ${state.verifiedCount} 次`}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="space-y-1.5 pt-1 border-t border-[var(--border-subtle)]">
              {bundle.forecasts.slice(0, 3).map((f) => (
                <p key={f.id} className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {f.dateLabel}・{f.statement}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 收藏冊（54 幅立繪鑑賞 × 24 節氣印記 × 靈獸日記） */}
      {activeTab === "collection" && (
        <div className="space-y-5 p-4 sm:p-6">
          {/* Spirit Diary & Solar Term Seal */}
          <div
            style={CHAMFER_STYLE}
            className="border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5"
          >
            <div className="text-xs font-medium tracking-[0.14em] text-[var(--accent-brand)]">
              靈獸日記與節氣印記
            </div>
            <p className="font-serif-editorial text-lg sm:text-xl leading-relaxed text-[var(--text-main)]">
              {diaryLine}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <GenshuSeal size={52} />
              <div className="space-y-0.5 text-sm">
                <p className="font-medium text-[var(--text-main)]">
                  {term ? `${term.name}的印記` : "節氣印記"}
                  {termInterval?.next && termInterval.nextDays
                    ? `・距離${termInterval.next.name}還有 ${termInterval.nextDays} 天`
                    : ""}
                </p>
                {calendar.today.length + calendar.upcoming.length > 0 && (
                  <p className="text-[var(--text-secondary)]">
                    {[...calendar.today, ...calendar.upcoming].map((f) => f.label).join("・")}
                  </p>
                )}
                <p className="text-xs text-[var(--text-muted)]">
                  節氣與節慶到了自然蓋章，缺席也不取消資格。
                </p>
              </div>
            </div>
          </div>

          {/* 54-Artwork Hero Collection Preview */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif-editorial text-lg font-medium text-[var(--text-main)]">
                立繪鑑賞（現有立繪池 {HERO_VARIANTS.length} 幅）
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                點擊下方縮圖可切換欣賞
              </span>
            </div>

            {galleryShowcase[selectedArtworkIdx] && (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3.5">
                <div className="relative aspect-[4/5] sm:col-span-4 overflow-hidden rounded-lg border border-[var(--border-subtle)]">
                  <Image
                    src={galleryShowcase[selectedArtworkIdx].src}
                    alt={galleryShowcase[selectedArtworkIdx].label}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-8 space-y-3">
                  <div className="font-serif-editorial text-lg font-medium text-[var(--text-main)]">
                    {galleryShowcase[selectedArtworkIdx].label}
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {galleryShowcase.map((art, idx) => (
                      <button
                        key={art.src}
                        type="button"
                        onClick={() => setSelectedArtworkIdx(idx)}
                        className={`relative aspect-square overflow-hidden rounded-lg border transition-all cursor-pointer ${
                          idx === selectedArtworkIdx
                            ? "border-[var(--accent-brand)] ring-2 ring-[var(--accent-brand)]/40"
                            : "border-[var(--border-subtle)] opacity-75 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={art.src}
                          alt={art.label}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
