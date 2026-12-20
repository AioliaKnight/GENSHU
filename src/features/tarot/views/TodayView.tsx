"use client";

import React from "react";
import { DailyTarotCard } from "@/components/panels/tarot/DailyTarotCard";
import { getTarotArtworkPath } from "../core";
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

export function TodayView() {
  const {
    hostBridge,
    journal,
    setActiveTab,
    launchQuickDivination,
  } = useTarotApp();

  const userSeed = `${hostBridge.natalTarot?.soulCard?.number ?? "0"}|${hostBridge.natalTarot?.yearCard?.number ?? "0"}|${hostBridge.natalChart?.sunSign ?? "genshu-tarot"}`;
  const latestEntry = journal[0];

  return (
    <div className="space-y-6">
      {/* Daily Tarot Ritual Hero */}
      <DailyTarotCard userSeed={userSeed} />

      {/* Guided Quick-Start Scenarios */}
      <section className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/75 dark:bg-stone-950/60 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber-800/80 dark:text-amber-300/80">
              GUIDED DIVINATION
            </p>
            <h2 className="text-[16px] font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
              不知道選哪個牌陣？依你此刻的疑問直接開始
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("divination")}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-amber-800 dark:text-amber-300 hover:underline"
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
              className="group text-left rounded-xl border border-stone-200/90 dark:border-stone-800/90 bg-stone-50/70 dark:bg-stone-900/50 hover:border-amber-600/60 dark:hover:border-amber-400/50 p-3.5 transition-colors touch-manipulation"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-stone-900 dark:text-stone-100">
                  {item.icon === "heart" && <Heart className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />}
                  {item.icon === "scale" && <Scale className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />}
                  {item.icon === "compass" && <Compass className="w-3.5 h-3.5 text-indigo-700 dark:text-indigo-400" />}
                  {item.icon === "sparkles" && <Sparkles className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />}
                  {item.title}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                  {item.badge}
                </span>
              </div>
              <p className="text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">
                {item.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Two-Column Companion Row: Academy Onboarding & Latest Journal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/75 dark:bg-stone-950/60 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-amber-800 dark:text-amber-300 mb-1.5">
              <GraduationCap className="w-4 h-4" />
              新手 3 分鐘快速上手
            </div>
            <h3 className="text-[15px] font-semibold text-stone-900 dark:text-stone-100">
              塔羅學院：從 1909 偉特象徵到提問心法
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              完整收錄大阿爾克那「愚人之旅」、四元素與宮廷牌架構、正逆位解讀原則，以及 78 張典藏牌面互動認牌練習。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("academy")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-medium bg-stone-900 text-amber-100 dark:bg-amber-200/90 dark:text-stone-950 hover:opacity-90 transition-opacity"
            >
              開始學習導覽
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("atlas")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/60"
            >
              <BookOpen className="w-3.5 h-3.5" />
              瀏覽 78 張牌典
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/75 dark:bg-stone-950/60 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-stone-700 dark:text-stone-300">
                <NotebookPen className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                占卜日誌
              </span>
              <span className="text-[11.5px] text-stone-500 dark:text-stone-400 tabular-nums">
                已累積 {journal.length} 筆紀錄
              </span>
            </div>
            {latestEntry ? (
              <div className="mt-1">
                <p className="text-[13.5px] font-semibold text-stone-900 dark:text-stone-100 line-clamp-1">
                  {latestEntry.question}
                </p>
                <p className="text-[11.5px] text-stone-500 dark:text-stone-400 mt-0.5">
                  {latestEntry.spreadName} · {new Date(latestEntry.createdAt).toLocaleDateString("zh-TW")}
                </p>
                <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
                  {latestEntry.cards.slice(0, 5).map((c, idx) => (
                    <img
                      key={`${c.cardId}-${idx}`}
                      src={getTarotArtworkPath(c.cardId)}
                      alt={c.name}
                      className={`w-10 h-[60px] rounded object-cover border border-amber-700/40 shrink-0 ${
                        c.reversed ? "rotate-180" : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">
                尚未有占卜紀錄。完成第一次抽牌後，系統會自動為你保存牌陣、正逆位與個人復盤筆記，支援本機離線保存與 JSON 匯出。
              </p>
            )}
          </div>
          <div>
            <button
              type="button"
              onClick={() => setActiveTab("journal")}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-amber-800 dark:text-amber-300 hover:underline"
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
