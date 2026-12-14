"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  BookOpen,
  Compass,
  FlaskConical,
  HeartPulse,
  Radar,
  Rocket,
  Sparkles,
} from "lucide-react";
import type { DailyEmaEntry } from "@/lib/engines/dailyEmaPulseEngine";
import { getLocalDateKey } from "@/lib/engines/dailyEmaPulseEngine";

export type UnifiedLabTab =
  | "pulse"
  | "checkup"
  | "explore"
  | "radar"
  | "landing"
  | "theory";

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";

export interface LabCommandMetrics {
  confidencePct: number;
  consensusScore: number;
  epistemicPct: number;
  pragmaticPct: number;
  conflictLabel: string;
}

const PRIMARY_TABS: Array<{
  id: UnifiedLabTab;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "pulse", label: "每日脈搏", shortLabel: "脈搏", icon: HeartPulse },
  { id: "checkup", label: "命盤與狀態", shortLabel: "健檢", icon: Activity },
  { id: "explore", label: "人生決策艙", shortLabel: "決策", icon: Rocket },
  { id: "radar", label: "6D 活盤沙盤", shortLabel: "活盤", icon: Radar },
];

export function LivingChartWorkspaceNav({
  activeTab,
  onSelectTab,
  metrics,
}: {
  activeTab: UnifiedLabTab;
  onSelectTab: (tab: UnifiedLabTab) => void;
  metrics: LabCommandMetrics;
}) {
  const [todayDone, setTodayDone] = useState(false);
  const [totalPulseDays, setTotalPulseDays] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(EMA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DailyEmaEntry[];
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey));
          const today = getLocalDateKey();
          setTodayDone(valid.some((e) => e.dateKey === today));
          setTotalPulseDays(new Set(valid.map((e) => e.dateKey)).size);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, [activeTab]);

  return (
    <div className="space-y-3.5">
      {/* Unified Sticky Command Navigation Bar */}
      <nav
        aria-label="活盤實驗室主導航"
        className="sticky top-2 z-30 rounded-2xl border border-[var(--border-ink)]/90 px-2.5 py-2 shadow-sm backdrop-blur-md"
        style={{
          backgroundColor: "rgba(246, 242, 234, 0.92)",
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
          {/* Primary 4 Workspaces */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
            <span className="hidden xl:inline-flex items-center gap-1 rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)] px-2.5 py-1 text-[11px] font-bold shrink-0 mr-1">
              <FlaskConical className="h-3.5 w-3.5" />
              Beta
            </span>
            {PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: isActive ? "var(--accent-brand)" : "transparent",
                    color: isActive ? "#f8f5ee" : "var(--text-ink)",
                    boxShadow: isActive ? "0 1px 4px rgba(60,110,103,0.22)" : "none",
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {tab.id === "pulse" && !todayDone && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: isActive ? "#f5d79b" : "var(--accent-gold)",
                      }}
                      title="今日尚未完成 15 秒打卡"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Secondary Reference Views */}
          <div className="flex items-center gap-1.5 border-t lg:border-t-0 border-[var(--border-ink)]/40 pt-1.5 lg:pt-0 justify-end shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab("landing")}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer"
              style={{
                backgroundColor:
                  activeTab === "landing" ? "rgba(60, 110, 103, 0.14)" : "transparent",
                color: activeTab === "landing" ? "var(--accent-brand)" : "var(--text-sub)",
              }}
            >
              <Sparkles className="h-3 w-3" />
              <span>活盤導覽</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("theory")}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer"
              style={{
                backgroundColor:
                  activeTab === "theory" ? "rgba(60, 110, 103, 0.14)" : "transparent",
                color: activeTab === "theory" ? "var(--accent-brand)" : "var(--text-sub)",
              }}
            >
              <BookOpen className="h-3 w-3" />
              <span>v7.0 白皮書</span>
            </button>
          </div>
        </div>
      </nav>

      {/* 4-Tile Live Command Dock */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={() => onSelectTab("pulse")}
          className="text-left rounded-2xl border p-3.5 transition-all cursor-pointer"
          style={{
            backgroundColor:
              activeTab === "pulse" ? "rgba(60, 110, 103, 0.08)" : "var(--bg-paper-elevated)",
            borderColor: activeTab === "pulse" ? "var(--accent-brand)" : "var(--border-ink)",
          }}
        >
          <div className="flex items-center justify-between text-[11px] text-[var(--text-sub)]">
            <span className="font-semibold text-[var(--accent-brand)]">01 · 今日脈搏</span>
            <HeartPulse className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            {todayDone ? `已完成今日打卡` : "今日待校準（15 秒）"}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)]">
            累積 {totalPulseDays} 天 · 節氣像素與預言帳本
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("checkup")}
          className="text-left rounded-2xl border p-3.5 transition-all cursor-pointer"
          style={{
            backgroundColor:
              activeTab === "checkup" ? "rgba(60, 110, 103, 0.08)" : "var(--bg-paper-elevated)",
            borderColor: activeTab === "checkup" ? "var(--accent-brand)" : "var(--border-ink)",
          }}
        >
          <div className="flex items-center justify-between text-[11px] text-[var(--text-sub)]">
            <span className="font-semibold text-[var(--accent-brand)]">02 · 命盤與狀態</span>
            <Activity className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            跨脈共識 {metrics.consensusScore} 分
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)] truncate">
            {metrics.conflictLabel} · 狀態快測
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("explore")}
          className="text-left rounded-2xl border p-3.5 transition-all cursor-pointer"
          style={{
            backgroundColor:
              activeTab === "explore" ? "rgba(60, 110, 103, 0.08)" : "var(--bg-paper-elevated)",
            borderColor: activeTab === "explore" ? "var(--accent-brand)" : "var(--border-ink)",
          }}
        >
          <div className="flex items-center justify-between text-[11px] text-[var(--text-sub)]">
            <span className="font-semibold text-[var(--accent-brand)]">03 · 人生決策艙</span>
            <Compass className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            探索 {metrics.epistemicPct}% / 收割 {metrics.pragmaticPct}%
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)]">
            人生曲線・世界線・五運六氣
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("radar")}
          className="text-left rounded-2xl border p-3.5 transition-all cursor-pointer"
          style={{
            backgroundColor:
              activeTab === "radar" ? "rgba(60, 110, 103, 0.08)" : "var(--bg-paper-elevated)",
            borderColor: activeTab === "radar" ? "var(--accent-brand)" : "var(--border-ink)",
          }}
        >
          <div className="flex items-center justify-between text-[11px] text-[var(--text-sub)]">
            <span className="font-semibold text-[var(--accent-brand)]">04 · 6D 活盤沙盤</span>
            <Radar className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            活盤信心 {metrics.confidencePct}%
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)]">
            先驗/後驗雷達・CAT・SCM 沙盤
          </div>
        </button>
      </div>
    </div>
  );
}

/**
 * Compact mobile bottom quick-switch bar (md:hidden) for effortless one-hand switching
 */
export function LivingChartMobileBottomNav({
  activeTab,
  onSelectTab,
}: {
  activeTab: UnifiedLabTab;
  onSelectTab: (tab: UnifiedLabTab) => void;
}) {
  return (
    <div
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl border border-[var(--border-ink)]/90 px-2 py-1.5 shadow-lg backdrop-blur-md"
      style={{ backgroundColor: "rgba(246, 242, 234, 0.96)" }}
    >
      <div className="grid grid-cols-4 gap-1">
        {PRIMARY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition cursor-pointer"
              style={{
                backgroundColor: isActive ? "var(--accent-brand)" : "transparent",
                color: isActive ? "#f8f5ee" : "var(--text-ink)",
              }}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
