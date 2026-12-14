"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  BookOpen,
  Compass,
  FlaskConical,
  HeartPulse,
  LayoutGrid,
  Radar,
  Rocket,
  Sparkles,
  X,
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

export interface LabModuleDirectoryItem {
  id: string;
  anchorId: string;
  shortLabel: string;
  title: string;
  badge: string;
}

export interface LabPillarCatalog {
  tab: Exclude<UnifiedLabTab, "landing" | "theory">;
  pillarCode: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  modules: LabModuleDirectoryItem[];
}

export const LAB_PILLAR_CATALOG: LabPillarCatalog[] = [
  {
    tab: "pulse",
    pillarCode: "01",
    title: "每日脈搏與驗證館",
    shortLabel: "脈搏",
    subtitle: "每天 15 秒打卡・追蹤節氣慣性與盲測準確度",
    modules: [
      {
        id: "daily-ema",
        anchorId: "lab-mod-daily-ema",
        shortLabel: "IRT 每日脈搏",
        title: "IRT 智慧挑題・15 秒微校準與 PWA 提醒",
        badge: "v8.9",
      },
      {
        id: "solar-pixels",
        anchorId: "lab-mod-solar-pixels",
        shortLabel: "節氣像素與半衰期",
        title: "24 節氣 28 天像素牆 × 情緒慣性半衰期",
        badge: "v8.8",
      },
      {
        id: "forecast-ledger",
        anchorId: "lab-mod-forecast-ledger",
        shortLabel: "凍結預言帳本",
        title: "凍結預言驗證帳本（FNV-1a × Brier Score）",
        badge: "v8.9",
      },
    ],
  },
  {
    tab: "checkup",
    pillarCode: "02",
    title: "命盤體檢與狀態館",
    shortLabel: "體檢",
    subtitle: "盤面穩健度掃描・五行紫微圖與心理狀態快篩",
    modules: [
      {
        id: "birth-sens",
        anchorId: "lab-mod-birth-sens",
        shortLabel: "生時安全體檢",
        title: "生時誤差微擾掃描（±Δt 不變性檢驗）",
        badge: "v8.4",
      },
      {
        id: "bazi-flow",
        anchorId: "lab-mod-bazi-flow",
        shortLabel: "五行流通與用神",
        title: "八字動態五行流通餘氣 × 四層用神處方",
        badge: "v8.4",
      },
      {
        id: "ziwei-ds",
        anchorId: "lab-mod-ziwei-ds",
        shortLabel: "紫微飛星與衝突",
        title: "紫微 12 宮飛星壓力鏈 × 十脈衝突天氣",
        badge: "v8.4",
      },
      {
        id: "psych-v4",
        anchorId: "lab-mod-psych-v4",
        shortLabel: "30 秒狀態快篩",
        title: "現代心理快篩（HEXACO・價值・倦怠・ACT）",
        badge: "v8.5",
      },
    ],
  },
  {
    tab: "explore",
    pillarCode: "03",
    title: "人生決策與新創館",
    shortLabel: "決策",
    subtitle: "人生曲線・主動推論・世界線・文化與五運六氣",
    modules: [
      {
        id: "lifeline",
        anchorId: "lab-mod-lifeline",
        shortLabel: "手繪人生曲線",
        title: "手繪人生起伏曲線 × 十年大運疊合（Pearson r）",
        badge: "v8.8",
      },
      {
        id: "active-inference",
        anchorId: "lab-mod-active-inference",
        shortLabel: "主動推論指南針",
        title: "主動推論探索／收割配比 × 反事實因果反駁",
        badge: "v8.9",
      },
      {
        id: "worldline",
        anchorId: "lab-mod-worldline",
        shortLabel: "平行世界線模擬",
        title: "貝氏世界線分支模擬器（3 條平行策略）",
        badge: "v8.6",
      },
      {
        id: "culture",
        anchorId: "lab-mod-culture",
        shortLabel: "全球宜居文化",
        title: "跨文化人類學 × 12 城市與職場土壤配對",
        badge: "v8.6",
      },
      {
        id: "stage-wuyun",
        anchorId: "lab-mod-stage-wuyun",
        shortLabel: "生命階段與五運六氣",
        title: "英雄旅程道德羅盤 × 五運六氣古典節律",
        badge: "v8.9",
      },
      {
        id: "rectification",
        anchorId: "lab-mod-rectification",
        shortLabel: "過往大事定盤",
        title: "過往大事貝氏定盤（反推最吻合時辰）",
        badge: "v8.6",
      },
    ],
  },
  {
    tab: "radar",
    pillarCode: "04",
    title: "6D 活盤與因果沙盤館",
    shortLabel: "活盤",
    subtitle: "進階雙雷達・CAT 測評・Cosinor 節律與 SCM",
    modules: [
      {
        id: "radar-6d",
        anchorId: "lab-mod-radar-6d",
        shortLabel: "6D 先驗/後驗雷達",
        title: "先天十脈先驗 vs. 貝氏活盤 6D 雙雷達",
        badge: "v8.3",
      },
      {
        id: "cat-ecrr",
        anchorId: "lab-mod-cat-ecrr",
        shortLabel: "CAT 測評與依附",
        title: "先驗驅動 IRT/CAT 測評 × ECR-R 成人依附",
        badge: "v8.3",
      },
      {
        id: "cosinor",
        anchorId: "lab-mod-cosinor",
        shortLabel: "里程碑與 Cosinor",
        title: "人生里程碑日誌 × Cosinor 七日節律擬合",
        badge: "v8.3",
      },
      {
        id: "scm",
        anchorId: "lab-mod-scm",
        shortLabel: "SCM 因果沙盤",
        title: "結構因果決策沙盤（ATE 護欄 × 翻轉門檻）",
        badge: "v8.3",
      },
    ],
  },
];

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";

export interface LabCommandMetrics {
  confidencePct: number;
  consensusScore: number;
  epistemicPct: number;
  pragmaticPct: number;
  conflictLabel: string;
}

const PRIMARY_TABS: Array<{
  id: Exclude<UnifiedLabTab, "landing" | "theory">;
  label: string;
  shortLabel: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "pulse", label: "每日脈搏", shortLabel: "脈搏", count: 3, icon: HeartPulse },
  { id: "checkup", label: "命盤體檢", shortLabel: "體檢", count: 4, icon: Activity },
  { id: "explore", label: "決策新創", shortLabel: "決策", count: 6, icon: Rocket },
  { id: "radar", label: "6D 活盤", shortLabel: "活盤", count: 4, icon: Radar },
];

export function LivingChartWorkspaceNav({
  activeTab,
  onSelectTab,
  onJumpToModule,
  metrics,
}: {
  activeTab: UnifiedLabTab;
  onSelectTab: (tab: UnifiedLabTab) => void;
  onJumpToModule: (tab: Exclude<UnifiedLabTab, "landing" | "theory">, anchorId: string) => void;
  metrics: LabCommandMetrics;
}) {
  const [todayDone, setTodayDone] = useState(false);
  const [totalPulseDays, setTotalPulseDays] = useState(0);
  const [showDirectory, setShowDirectory] = useState(false);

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
          backgroundColor: "rgba(246, 242, 234, 0.94)",
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
          {/* Primary 4 Pillars */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
            <span className="hidden xl:inline-flex items-center gap-1 rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)] px-2.5 py-1 text-[11px] font-bold shrink-0 mr-0.5">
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
                  onClick={() => {
                    setShowDirectory(false);
                    onSelectTab(tab.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: isActive ? "var(--accent-brand)" : "transparent",
                    color: isActive ? "#f8f5ee" : "var(--text-ink)",
                    boxShadow: isActive ? "0 1px 4px rgba(60,110,103,0.22)" : "none",
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  <span
                    className="rounded-full px-1.5 py-0.2 text-[10px] font-mono"
                    style={{
                      backgroundColor: isActive
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(0,0,0,0.06)",
                      color: isActive ? "#f8f5ee" : "var(--text-sub)",
                    }}
                  >
                    {tab.count}
                  </span>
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

          {/* Right: 17-Module Feature Map + Landing + Whitepaper */}
          <div className="flex items-center gap-1.5 border-t lg:border-t-0 border-[var(--border-ink)]/40 pt-1.5 lg:pt-0 justify-end shrink-0">
            <button
              type="button"
              onClick={() => setShowDirectory((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
              style={{
                backgroundColor: showDirectory
                  ? "var(--accent-brand)"
                  : "rgba(60, 110, 103, 0.08)",
                borderColor: "rgba(60, 110, 103, 0.35)",
                color: showDirectory ? "#f8f5ee" : "var(--accent-brand)",
              }}
            >
              {showDirectory ? (
                <X className="h-3 w-3" />
              ) : (
                <LayoutGrid className="h-3 w-3" />
              )}
              <span>功能地圖（17）</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                onSelectTab("landing");
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer"
              style={{
                backgroundColor:
                  activeTab === "landing" ? "rgba(60, 110, 103, 0.14)" : "transparent",
                color: activeTab === "landing" ? "var(--accent-brand)" : "var(--text-sub)",
              }}
            >
              <Sparkles className="h-3 w-3" />
              <span>導覽</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                onSelectTab("theory");
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer"
              style={{
                backgroundColor:
                  activeTab === "theory" ? "rgba(60, 110, 103, 0.14)" : "transparent",
                color: activeTab === "theory" ? "var(--accent-brand)" : "var(--text-sub)",
              }}
            >
              <BookOpen className="h-3 w-3" />
              <span>白皮書</span>
            </button>
          </div>
        </div>

        {/* Expandable 17-Module Panorama Feature Directory */}
        {showDirectory && (
          <div className="mt-2.5 pt-3 border-t border-[var(--border-ink)]/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LAB_PILLAR_CATALOG.map((pillar) => (
              <div
                key={pillar.tab}
                className="rounded-xl border border-[var(--border-ink)]/65 bg-white/80 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-1 border-b border-[var(--border-ink)]/40 pb-1.5">
                  <span className="text-xs font-bold text-[var(--accent-brand)]">
                    {pillar.pillarCode} · {pillar.title}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--text-sub)]">
                    {pillar.modules.length} 模組
                  </span>
                </div>
                <ul className="space-y-1">
                  {pillar.modules.map((mod) => (
                    <li key={mod.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setShowDirectory(false);
                          onJumpToModule(pillar.tab, mod.anchorId);
                        }}
                        className="w-full text-left rounded-lg px-2 py-1.5 text-[11px] hover:bg-[var(--accent-brand)]/10 transition flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-[var(--text-ink)] font-medium truncate">
                          {mod.title}
                        </span>
                        <span className="font-mono text-[9px] text-[var(--accent-gold)] shrink-0">
                          {mod.badge}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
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
            <span className="font-semibold text-[var(--accent-brand)]">01 · 每日脈搏館（3）</span>
            <HeartPulse className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            {todayDone ? "已完成今日打卡" : "今日待校準（15 秒）"}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)] truncate">
            累積 {totalPulseDays} 天 · 節氣像素・凍結預言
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
            <span className="font-semibold text-[var(--accent-brand)]">02 · 命盤體檢館（4）</span>
            <Activity className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            跨脈共識 {metrics.consensusScore} 分
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)] truncate">
            生時・五行・紫微・{metrics.conflictLabel}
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
            <span className="font-semibold text-[var(--accent-brand)]">03 · 決策新創館（6）</span>
            <Compass className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            探索 {metrics.epistemicPct}% / 收割 {metrics.pragmaticPct}%
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)] truncate">
            曲線・世界線・文化・五運六氣・定盤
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
            <span className="font-semibold text-[var(--accent-brand)]">04 · 6D 活盤館（4）</span>
            <Radar className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          </div>
          <div className="mt-1 font-serif text-sm sm:text-base font-bold text-[var(--text-ink)]">
            活盤信心 {metrics.confidencePct}%
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-sub)] truncate">
            雙雷達・CAT・Cosinor・SCM 沙盤
          </div>
        </button>
      </div>
    </div>
  );
}

/**
 * In-pillar smooth-scroll anchor rail so ALL modules remain visible while offering 1-click jumps
 */
export function LabPillarJumpBar({
  tab,
}: {
  tab: Exclude<UnifiedLabTab, "landing" | "theory">;
}) {
  const pillar = LAB_PILLAR_CATALOG.find((p) => p.tab === tab);
  if (!pillar) return null;

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-ink)]/75 bg-[var(--bg-paper-elevated)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-xs">
        <span className="font-bold text-[var(--accent-brand)]">
          {pillar.pillarCode} · {pillar.title}
        </span>
        <span className="text-[11px] text-[var(--text-sub)] hidden md:inline">
          本館共 {pillar.modules.length} 個模組全部展開，點下方標籤快速捲動定位：
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {pillar.modules.map((mod, idx) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => scrollToAnchor(mod.anchorId)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-ink)]/70 bg-white/80 hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-ink)] transition cursor-pointer"
          >
            <span className="font-mono text-[10px] text-[var(--accent-gold)]">{idx + 1}.</span>
            <span>{mod.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Compact mobile bottom quick-switch bar (md:hidden)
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
