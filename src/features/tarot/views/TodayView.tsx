"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { DailyTarotCard } from "@/components/panels/tarot/DailyTarotCard";
import { getTarotArtworkPath } from "../core";
import { TAROT_SOUNDSCAPE_CATALOG } from "../platform/soundscapeEngine";
import { useTarotApp } from "../app/TarotProvider";
import type { TarotSpreadId } from "@/lib/types";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Heart,
  NotebookPen,
  Scale,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";

const QUICK_SCENARIOS: Array<{
  title: string;
  subtitle: string;
  spreadId: TarotSpreadId;
  question: string;
  badge: string;
  icon: "heart" | "scale" | "compass" | "sparkles";
}> = [
  {
    title: "感情與關係洞察",
    subtitle: "雙方真實心境、互動盲點與關係走向",
    spreadId: "love_bond",
    question: "我與對方目前的互動核心是什麼？接下來該如何調整相處節奏？",
    badge: "關係十字 · 6 牌",
    icon: "heart",
  },
  {
    title: "關鍵抉擇二選一",
    subtitle: "並排比較兩條路徑的代價、收穫與變數",
    spreadId: "choice_two",
    question: "面對眼前兩個選項（A 與 B），各自會帶來什麼發展與提醒？",
    badge: "二選一 · 5 牌",
    icon: "scale",
  },
  {
    title: "時間軸局勢推演",
    subtitle: "釐清過去成因、當下核心與近期演化",
    spreadId: "three_time",
    question: "我目前關注的這件事，核心瓶頸與未來三個月的發展趨勢為何？",
    badge: "三牌時間流",
    icon: "compass",
  },
  {
    title: "當下覺察一牌提點",
    subtitle: "聚焦此刻最該看見的內在狀態與行動建議",
    spreadId: "single",
    question: "此刻我最需要覺察的內在狀態與具體行動提醒是什麼？",
    badge: "單牌快占",
    icon: "sparkles",
  },
];

const BREATH_PHASES = [
  { label: "緩緩吸氣", sec: 4, hint: "在心中默念此刻最想釐清的問題" },
  { label: "輕柔停留", sec: 3, hint: "讓思緒沉澱，感受當下狀態" },
  { label: "慢慢吐氣", sec: 5, hint: "放下預設立場，準備迎接牌面訊息" },
] as const;

export function TodayView() {
  const {
    hostBridge,
    journal,
    favoriteCardIds,
    settings,
    ambientPlaying,
    toggleAmbient,
    selectAmbientTrack,
    setActiveTab,
    openAtlasCard,
    addJournalEntry,
    launchQuickDivination,
    platform,
  } = useTarotApp();

  const [breathing, setBreathing] = useState(false);
  const [breathStep, setBreathStep] = useState(0);
  const [breathSecLeft, setBreathSecLeft] = useState<number>(BREATH_PHASES[0].sec);

  useEffect(() => {
    if (!breathing) return;
    const timer = window.setInterval(() => {
      setBreathSecLeft((prev) => {
        if (prev > 1) return prev - 1;
        setBreathStep((step) => {
          const nextStep = (step + 1) % BREATH_PHASES.length;
          if (nextStep === 0) {
            setBreathing(false);
            if (settings.enableSound) platform.playTone("chime");
            return 0;
          }
          if (settings.enableSound) platform.playTone("breath");
          setBreathSecLeft(BREATH_PHASES[nextStep].sec);
          return nextStep;
        });
        return 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathing, platform, settings.enableSound]);

  const handleToggleBreath = () => {
    if (breathing) {
      setBreathing(false);
      return;
    }
    setBreathStep(0);
    setBreathSecLeft(BREATH_PHASES[0].sec);
    setBreathing(true);
    if (settings.enableSound) platform.playTone("breath");
  };

  const userSeed = `${hostBridge.natalTarot?.soulCard?.number ?? "0"}|${hostBridge.natalTarot?.yearCard?.number ?? "0"}|${hostBridge.natalChart?.sunSign ?? "genshu-tarot"}`;
  const latestEntry = journal[0];
  const currentPhase = BREATH_PHASES[breathStep];

  const elapsedSec = breathing
    ? BREATH_PHASES.slice(0, breathStep).reduce((acc, p) => acc + p.sec, 0) +
      (currentPhase.sec - breathSecLeft)
    : 0;
  const breathPct = breathing ? Math.min(100, Math.round((elapsedSec / 12) * 100)) : 0;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Daily Tarot Ritual Hero */}
      <DailyTarotCard
        userSeed={userSeed}
        onInspectCard={(cardId) => openAtlasCard(cardId)}
        onSaveToJournal={(payload) => {
          addJournalEntry({
            question: `今日一牌指引（${payload.dateStr}）`,
            spreadId: "single",
            spreadName: "每日一牌",
            cards: [
              {
                cardId: payload.cardId,
                name: payload.name,
                nameEn: payload.nameEn,
                positionLabel: "今日定心",
                reversed: payload.reversed,
                element: payload.element,
              },
            ],
            note: `${payload.mantra} — ${payload.coreMessage}`,
            verifiedStatus: "pending",
          });
          toast.success(`已將《${payload.name}》存入占卜日誌`);
        }}
      />

      {/* Pre-Draw Centering Breath & Healing Soundscape Strip */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={handleToggleBreath}
            className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-colors touch-manipulation ${
              breathing
                ? "bg-[#182635] text-[#f7f3eb] border-[#c9a66b]/55"
                : "bg-[var(--bg-reading-well)] text-[var(--accent-starlight)] border-[var(--border-strong)] hover:border-[var(--accent-starlight)]"
            }`}
            aria-label={breathing ? "結束靜心呼吸" : "開始 12 秒抽牌前靜心呼吸"}
          >
            <Wind className="w-5 h-5" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
                {breathing
                  ? `${currentPhase.label}（${breathSecLeft} 秒）`
                  : "抽牌前靜心呼吸與療癒聲景"}
              </h2>
              <button
                type="button"
                onClick={handleToggleBreath}
                className="text-[13px] font-medium text-[var(--accent-starlight)] hover:underline touch-manipulation"
              >
                {breathing ? "結束引導" : "12 秒收心呼吸"}
              </button>
            </div>
            <p className="text-[13.5px] text-[var(--text-secondary)] mt-1 leading-[1.7]">
              {breathing
                ? currentPhase.hint
                : "開啟 432Hz 頌缽、星夜弦音或細雨書房背景聲景，在安靜節奏中進行抽牌與閱讀。"}
            </p>
            {breathing && (
              <div className="mt-2.5 h-1.5 w-full rounded-full bg-[var(--bg-reading-well)] overflow-hidden border border-[var(--border-subtle)]">
                <div
                  className="h-full bg-[#182635] transition-all duration-700"
                  style={{ width: `${breathPct}%` }}
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {TAROT_SOUNDSCAPE_CATALOG.map((track) => {
            const active = ambientPlaying && settings.ambientTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() =>
                  active ? toggleAmbient() : selectAmbientTrack(track.id)
                }
                className={`inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl text-[13px] font-medium border whitespace-nowrap transition-colors touch-manipulation shrink-0 ${
                  active
                    ? "bg-[#182635] text-[#f7f3eb] border-[#c9a66b]/45"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                }`}
              >
                {active ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 opacity-60" />
                )}
                {track.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Guided Quick-Start Scenarios */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              GUIDED DIVINATION
            </p>
            <h2 className="text-[17px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
              依你此刻的疑問，直接進入牌陣
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("divination")}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-starlight)] hover:underline touch-manipulation"
          >
            完整占卜牌桌
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {QUICK_SCENARIOS.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => launchQuickDivination(item.spreadId, item.question)}
              className="group text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--accent-starlight)] p-4 transition-colors touch-manipulation"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--text-main)]">
                  {item.icon === "heart" && (
                    <Heart className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0" />
                  )}
                  {item.icon === "scale" && (
                    <Scale className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  )}
                  {item.icon === "compass" && (
                    <Compass className="w-4 h-4 text-[var(--accent-starlight)] shrink-0" />
                  )}
                  {item.icon === "sparkles" && (
                    <Sparkles className="w-4 h-4 text-[var(--accent-jade)] shrink-0" />
                  )}
                  {item.title}
                </span>
                <span className="tag-slip text-[11.5px] shrink-0">{item.badge}</span>
              </div>
              <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)]">
                {item.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Two-Column Companion Row: Recent Journal & Academy/Atlas Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--text-secondary)]">
                <NotebookPen className="w-4 h-4 text-[var(--accent-gold)]" />
                最近占卜日誌
              </span>
              <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
                共 {journal.length} 筆紀錄
              </span>
            </div>
            {latestEntry ? (
              <div className="mt-1 space-y-2.5">
                <div>
                  <p className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)] line-clamp-1">
                    {latestEntry.question}
                  </p>
                  <p className="text-[12px] text-[var(--text-muted)] mt-0.5 tabular-nums">
                    {latestEntry.spreadName} ·{" "}
                    {new Date(latestEntry.createdAt).toLocaleDateString("zh-TW")}
                  </p>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {latestEntry.cards.slice(0, 6).map((c, idx) => (
                    <button
                      key={`${c.cardId}-${idx}`}
                      type="button"
                      onClick={() => openAtlasCard(c.cardId)}
                      title={`在牌典查看 ${c.name}`}
                      className="shrink-0 touch-manipulation"
                    >
                      <img
                        src={getTarotArtworkPath(c.cardId)}
                        alt={c.name}
                        className={`w-11 h-[66px] rounded-lg object-cover border border-[var(--border-strong)] ${
                          c.reversed ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                尚未有占卜紀錄。完成抽牌或將今日一牌存入日誌後，系統會自動保存牌陣、正逆位與復盤筆記。
              </p>
            )}
          </div>
          <div>
            <button
              type="button"
              onClick={() => setActiveTab("journal")}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent-starlight)] hover:underline touch-manipulation"
            >
              前往占卜日誌與能量統計
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--accent-starlight)] mb-1.5">
              <GraduationCap className="w-4 h-4" />
              塔羅學院與 78 張牌典
            </div>
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
              從 1909 偉特象徵到看圖認牌練習
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
              完整收錄 22 張大阿爾克那與四元素小牌架構、正逆位原則與互動認牌測驗{favoriteCardIds.length > 0 ? `；目前已收藏 ${favoriteCardIds.length} 張重點牌面。` : "。"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("atlas")}
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl text-[13px] font-medium bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 hover:bg-[#1f3246] transition-colors touch-manipulation"
            >
              <BookOpen className="w-4 h-4" />
              瀏覽 78 張牌典
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("academy")}
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
            >
              開始學習與測驗
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
