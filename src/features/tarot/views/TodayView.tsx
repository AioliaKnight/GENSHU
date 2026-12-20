"use client";

import React, { useEffect, useState } from "react";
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
    subtitle: "並排比較兩條路徑的代價、收穫與潛在變數",
    spreadId: "choice_two",
    question: "面對眼前兩個選項（A 與 B），各自會帶來什麼發展與提醒？",
    badge: "二選一 · 5 牌",
    icon: "scale",
  },
  {
    title: "時間軸局勢推演",
    subtitle: "釐清過去成因、當下核心與近期自然演化",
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
    settings,
    ambientPlaying,
    toggleAmbient,
    selectAmbientTrack,
    setActiveTab,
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

  return (
    <div className="space-y-5">
      {/* Daily Tarot Ritual Hero */}
      <DailyTarotCard userSeed={userSeed} />

      {/* Pre-Draw Centering & Healing Soundscape Strip */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <button
            type="button"
            onClick={handleToggleBreath}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
              breathing
                ? "bg-[#284664] text-[#f7f3eb] border-[#c9a66b]/50"
                : "bg-[var(--bg-reading-well)] text-[var(--accent-starlight)] border-[var(--border-strong)] hover:border-[var(--accent-starlight)]"
            }`}
            aria-label={breathing ? "結束靜心呼吸" : "開始 12 秒抽牌前靜心呼吸"}
          >
            <Wind className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                {breathing
                  ? `${currentPhase.label}（${breathSecLeft} 秒）`
                  : "抽牌前靜心呼吸與療癒聲景"}
              </h2>
              <button
                type="button"
                onClick={handleToggleBreath}
                className="text-[11.5px] font-medium text-[var(--accent-starlight)] hover:underline"
              >
                {breathing ? "結束引導" : "開始 12 秒收心呼吸"}
              </button>
            </div>
            <p className="text-[12px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              {breathing
                ? currentPhase.hint
                : "開啟 432Hz 頌缽、星夜弦音或細雨書房背景聲景，在安靜節奏中進行抽牌與閱讀。"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {TAROT_SOUNDSCAPE_CATALOG.map((track) => {
            const active = ambientPlaying && settings.ambientTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() =>
                  active ? toggleAmbient() : selectAmbientTrack(track.id)
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors ${
                  active
                    ? "bg-[#284664] text-[#f7f3eb] border-[#c9a66b]/45"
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
      <section className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              GUIDED DIVINATION
            </p>
            <h2 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              不知道選哪個牌陣？依你此刻的疑問直接開始
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("divination")}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--accent-starlight)] hover:underline"
          >
            進入完整占卜牌桌
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {QUICK_SCENARIOS.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => launchQuickDivination(item.spreadId, item.question)}
              className="group text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--accent-starlight)] p-3.5 transition-colors touch-manipulation"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-main)]">
                  {item.icon === "heart" && (
                    <Heart className="w-3.5 h-3.5 text-[var(--accent-cinnabar)]" />
                  )}
                  {item.icon === "scale" && (
                    <Scale className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  )}
                  {item.icon === "compass" && (
                    <Compass className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                  )}
                  {item.icon === "sparkles" && (
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                  )}
                  {item.title}
                </span>
                <span className="tag-slip text-[11px]">{item.badge}</span>
              </div>
              <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {item.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Two-Column Companion Row: Academy Onboarding & Latest Journal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--accent-starlight)] mb-1.5">
              <GraduationCap className="w-4 h-4" />
              新手 3 分鐘快速上手
            </div>
            <h3 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
              塔羅學院：從 1909 偉特象徵到提問心法
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              完整收錄大阿爾克那「愚人之旅」、四元素與宮廷牌架構、正逆位解讀原則，以及 78 張牌面互動認牌練習。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("academy")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-medium bg-[#284664] text-[#f7f3eb] border border-[#c9a66b]/40 hover:bg-[#1f3750] transition-colors"
            >
              開始學習導覽
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("atlas")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              瀏覽 78 張牌典
            </button>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--text-secondary)]">
                <NotebookPen className="w-4 h-4 text-[var(--accent-gold)]" />
                占卜日誌
              </span>
              <span className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
                已累積 {journal.length} 筆紀錄
              </span>
            </div>
            {latestEntry ? (
              <div className="mt-1">
                <p className="text-[13.5px] font-semibold text-[var(--text-main)] line-clamp-1">
                  {latestEntry.question}
                </p>
                <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5">
                  {latestEntry.spreadName} ·{" "}
                  {new Date(latestEntry.createdAt).toLocaleDateString("zh-TW")}
                </p>
                <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
                  {latestEntry.cards.slice(0, 5).map((c, idx) => (
                    <img
                      key={`${c.cardId}-${idx}`}
                      src={getTarotArtworkPath(c.cardId)}
                      alt={c.name}
                      className={`w-10 h-[60px] rounded object-cover border border-[var(--border-strong)] shrink-0 ${
                        c.reversed ? "rotate-180" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                尚未有占卜紀錄。完成第一次抽牌後，系統會自動為你保存牌陣、正逆位與個人復盤筆記，支援本機離線保存與 JSON 匯出。
              </p>
            )}
          </div>
          <div>
            <button
              type="button"
              onClick={() => setActiveTab("journal")}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--accent-starlight)] hover:underline"
            >
              前往占卜日誌與能量統計
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
