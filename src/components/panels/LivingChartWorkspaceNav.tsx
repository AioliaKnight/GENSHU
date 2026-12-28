"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  HeartPulse,
  LayoutGrid,
  Radar,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import type { DailyEmaEntry } from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import { getLocalDateKey } from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import { LivingChartSpiritStrip } from "./living-chart/LivingChartSpiritStrip";

export type UnifiedLabTab =
  | "pulse"
  | "checkup"
  | "explore"
  | "radar"
  | "landing"
  | "theory";

export type PrimaryLabPillar = Exclude<UnifiedLabTab, "landing" | "theory">;

interface LabModuleDirectoryItem {
  id: string;
  anchorId: string;
  shortLabel: string;
  title: string;
  badge: string;
}

interface LabPillarCatalog {
  tab: PrimaryLabPillar;
  pillarCode: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  modules: LabModuleDirectoryItem[];
}

/**
 * Unified 4-Step Next-Gen Predictive Loop Catalog:
 * 01 未來預測 (radar) -> 02 每日驗證 (pulse) -> 03 準度校準 (checkup) -> 04 路線模擬 (explore)
 */
export const LAB_PILLAR_CATALOG: LabPillarCatalog[] = [
  {
    tab: "radar",
    pillarCode: "01",
    title: "未來趨勢",
    shortLabel: "趨勢",
    subtitle: "今日星河節奏、未來 30 天趨勢圖與本命六維對照",
    modules: [
      {
        id: "immersive-river",
        anchorId: "lab-mod-immersive-river",
        shortLabel: "今日星河",
        title: "今日立繪 × 30 天星河 × 十二宮對話",
        badge: "首屏",
      },
      {
        id: "forecast-3d",
        anchorId: "lab-mod-forecast-3d",
        shortLabel: "30 天趨勢圖",
        title: "30 天立體趨勢曲線與五源對照",
        badge: "趨勢",
      },
      {
        id: "metaphysical-core",
        anchorId: "lab-mod-metaphysical-core",
        shortLabel: "命理活盤",
        title: "五行氣機 × 十神張力 × 動態用神",
        badge: "本命",
      },
      {
        id: "radar-6d",
        anchorId: "lab-mod-radar-6d",
        shortLabel: "六維性格對照",
        title: "天生性格底色 vs. 此刻的你",
        badge: "六維",
      },
    ],
  },
  {
    tab: "pulse",
    pillarCode: "02",
    title: "每日紀錄",
    shortLabel: "紀錄",
    subtitle: "15 秒每日打卡、28 天節氣能量牆與月度準度對帳",
    modules: [
      {
        id: "daily-ema",
        anchorId: "lab-mod-daily-ema",
        shortLabel: "今日 15 秒打卡",
        title: "每日一題真實體感紀錄與提醒",
        badge: "每日",
      },
      {
        id: "solar-pixels",
        anchorId: "lab-mod-solar-pixels",
        shortLabel: "28 天節氣牆",
        title: "24 節氣能量牆與情緒回彈速度",
        badge: "節氣",
      },
      {
        id: "forecast-ledger",
        anchorId: "lab-mod-forecast-ledger",
        shortLabel: "月度預測對帳",
        title: "月初封存觀察、月底回填準度",
        badge: "對帳",
      },
      {
        id: "cosinor",
        anchorId: "lab-mod-cosinor",
        shortLabel: "里程碑與七日週期",
        title: "人生里程碑共振 × 七日精力起伏",
        badge: "週期",
      },
    ],
  },
  {
    tab: "checkup",
    pillarCode: "03",
    title: "自我校準",
    shortLabel: "校準",
    subtitle: "情境問答、生時五行檢核與身心狀態快篩",
    modules: [
      {
        id: "psych-suite",
        anchorId: "lab-mod-psych-suite",
        shortLabel: "情境心測",
        title: "五大人格 × 認知習慣 × 決策風格",
        badge: "心測",
      },
      {
        id: "birth-sens",
        anchorId: "lab-mod-birth-sens",
        shortLabel: "生時穩健檢核",
        title: "測試出生時辰誤差對盤面的影響",
        badge: "時辰",
      },
      {
        id: "bazi-flow",
        anchorId: "lab-mod-bazi-flow",
        shortLabel: "五行流通與用神",
        title: "八字五行流通與日常調整建議",
        badge: "五行",
      },
      {
        id: "ziwei-ds",
        anchorId: "lab-mod-ziwei-ds",
        shortLabel: "紫微壓力與分歧",
        title: "資源匯聚宮位 × 跨系統分歧提醒",
        badge: "紫微",
      },
      {
        id: "psych-v4",
        anchorId: "lab-mod-psych-v4",
        shortLabel: "狀態與關係快篩",
        title: "30 秒過勞鑑別 × 親密關係安全感",
        badge: "快篩",
      },
    ],
  },
  {
    tab: "explore",
    pillarCode: "04",
    title: "決策路線",
    shortLabel: "決策",
    subtitle: "行動指南、決定前風險模擬、平衡點與宜居定盤",
    modules: [
      {
        id: "active-inference",
        anchorId: "lab-mod-active-inference",
        shortLabel: "行動節奏指南",
        title: "現在適合衝刺收割還是低成本試錯",
        badge: "指南",
      },
      {
        id: "worldline",
        anchorId: "lab-mod-worldline",
        shortLabel: "平行路線模擬",
        title: "比較三條行動路線的順流與代價",
        badge: "路線",
      },
      {
        id: "scm",
        anchorId: "lab-mod-scm",
        shortLabel: "決定前風險模擬",
        title: "重大決定前先設停損與變局緩衝",
        badge: "模擬",
      },
      {
        id: "nscm-v8",
        anchorId: "lab-mod-nscm-v8",
        shortLabel: "誤差範圍與行動",
        title: "安全波動區間 × 近況轉折 × 今日建議",
        badge: "護欄",
      },
      {
        id: "nscm-v9",
        anchorId: "lab-mod-nscm-v9",
        shortLabel: "前後影響與平衡點",
        title: "找出牽動明天的關鍵與三項兼顧平衡",
        badge: "平衡",
      },
      {
        id: "culture",
        anchorId: "lab-mod-culture",
        shortLabel: "宜居城市與節律",
        title: "12 城市氛圍配對 × 生命階段定位",
        badge: "城市",
      },
      {
        id: "rectification",
        anchorId: "lab-mod-rectification",
        shortLabel: "過往大事定盤",
        title: "用過往大事反推最吻合的出生時辰",
        badge: "定盤",
      },
    ],
  },
];

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";

interface LabCommandMetrics {
  confidencePct: number;
  consensusScore: number;
  epistemicPct: number;
  pragmaticPct: number;
  conflictLabel: string;
}

const PRIMARY_TABS: Array<{
  id: PrimaryLabPillar;
  code: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "radar", code: "01", label: "未來趨勢", shortLabel: "趨勢", icon: Radar },
  { id: "pulse", code: "02", label: "每日紀錄", shortLabel: "紀錄", icon: HeartPulse },
  { id: "checkup", code: "03", label: "自我校準", shortLabel: "校準", icon: Activity },
  { id: "explore", code: "04", label: "決策路線", shortLabel: "決策", icon: Rocket },
];

export function LivingChartWorkspaceNav({
  activeTab,
  onSelectTab,
  onJumpToModule,
  metrics: _metrics,
  psychAnsweredCount = 0,
  showOnboarding = false,
  onToggleOnboarding,
  hasAnyCalibration = false,
  backupNotice = null,
  onExportBackup,
  onTriggerImportBackup,
  onResetAll,
}: {
  activeTab: UnifiedLabTab;
  onSelectTab: (tab: UnifiedLabTab) => void;
  onJumpToModule: (tab: PrimaryLabPillar, anchorId: string) => void;
  metrics: LabCommandMetrics;
  psychAnsweredCount?: number;
  showOnboarding?: boolean;
  onToggleOnboarding?: () => void;
  hasAnyCalibration?: boolean;
  backupNotice?: string | null;
  onExportBackup?: () => void;
  onTriggerImportBackup?: () => void;
  onResetAll?: () => void;
}) {
  const [todayDone, setTodayDone] = useState(false);
  const [showDirectory, setShowDirectory] = useState(false);
  const [showBackupDrawer, setShowBackupDrawer] = useState(false);

  useEffect(() => {
    const syncToday = () => {
      try {
        const raw = window.localStorage.getItem(EMA_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as DailyEmaEntry[];
          if (Array.isArray(parsed)) {
            const valid = parsed.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey));
            const today = getLocalDateKey();
            setTodayDone(valid.some((e) => e.dateKey === today));
            return;
          }
        }
        setTodayDone(false);
      } catch {
        // Ignore storage read errors
      }
    };
    syncToday();
    window.addEventListener("storage", syncToday);
    window.addEventListener("genshu-sensor-updated", syncToday);
    return () => {
      window.removeEventListener("storage", syncToday);
      window.removeEventListener("genshu-sensor-updated", syncToday);
    };
  }, [activeTab]);

  return (
    <nav
      aria-label="活盤實驗室主導航"
      className="relative md:sticky md:top-[calc(4.375rem+env(safe-area-inset-top))] z-20 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)]/95 backdrop-blur-md px-3 py-2 shadow-sm"
    >
      <div className="lab-holo-beam absolute inset-x-0 top-0 pointer-events-none" aria-hidden="true" />
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
        {/* Authoritative 4-Step Predictive Loop */}
        <div className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 rounded-xl segmented-track">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isDone =
              (tab.id === "pulse" && todayDone) ||
              (tab.id === "checkup" && psychAnsweredCount >= 6);

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setShowDirectory(false);
                  setShowBackupDrawer(false);
                  onSelectTab(tab.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3.5 py-2 text-[length:var(--type-meta)] sm:text-xs font-semibold transition-colors cursor-pointer touch-manipulation ${
                  isActive
                    ? "btn-imperial"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                }`}
              >
                <span className="hidden md:inline font-mono text-[length:var(--type-meta)] opacity-75">
                  {tab.code}
                </span>
                <Icon className="h-3.5 w-3.5 shrink-0 hidden sm:inline" />
                <span className="truncate sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                {isDone ? (
                  <CheckCircle2
                    className={`h-3 w-3 shrink-0 ${
                      isActive ? "text-[var(--btn-primary-text)]" : "tone-jade"
                    }`}
                  />
                ) : tab.id === "pulse" && !todayDone ? (
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: isActive
                        ? "var(--btn-primary-text)"
                        : "var(--accent-gold)",
                    }}
                    title="今日尚未完成 15 秒驗證"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Streamlined Utility Controls (3 focused actions) */}
        <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
          {onToggleOnboarding && (
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                setShowBackupDrawer(false);
                onToggleOnboarding();
              }}
              className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[length:var(--type-meta)] sm:text-xs font-semibold transition-colors cursor-pointer touch-manipulation ${
                showOnboarding
                  ? "btn-imperial border-transparent"
                  : "border-[var(--accent-gold)]/45 bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
              }`}
            >
              <Compass className={`h-3.5 w-3.5 shrink-0 ${showOnboarding ? "" : "tone-gold"}`} />
              <span>上手導覽</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowBackupDrawer(false);
              setShowDirectory((v) => !v);
            }}
            className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[length:var(--type-meta)] sm:text-xs font-semibold transition-colors cursor-pointer touch-manipulation ${
              showDirectory
                ? "btn-imperial border-transparent"
                : "border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] hover:border-[var(--accent-brand)]"
            }`}
          >
            {showDirectory ? (
              <X className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>全部工具</span>
          </button>

          {onExportBackup && (
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                setShowBackupDrawer((v) => !v);
              }}
              aria-label="本機隱私、備份與運作原理"
              className={`min-h-[40px] min-w-[40px] inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[length:var(--type-meta)] sm:text-xs font-medium transition-colors cursor-pointer touch-manipulation ${
                showBackupDrawer
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">備份與說明</span>
            </button>
          )}
        </div>
      </div>

      {/* Expandable Privacy, Backup & Principles Drawer */}
      {showBackupDrawer && onExportBackup && (
        <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
              <span>
                <strong className="text-[var(--text-main)]">本機隱私保存：</strong>
                所有打卡與心測紀錄僅存於此裝置瀏覽器，不外傳。
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onExportBackup}
                className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                匯出備份
              </button>
              {onTriggerImportBackup && (
                <button
                  type="button"
                  onClick={onTriggerImportBackup}
                  className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
                >
                  <Upload className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  匯入還原
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setShowBackupDrawer(false);
                  onSelectTab("theory");
                }}
                className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-brand)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
              >
                <BookOpen className="w-3.5 h-3.5" />
                活盤運作原理
              </button>
              {hasAnyCalibration && onResetAll && (
                <button
                  type="button"
                  onClick={onResetAll}
                  className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  重設校準
                </button>
              )}
            </div>
          </div>
          {backupNotice && (
            <div className="rounded-lg border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-3 py-1.5 text-[length:var(--type-meta)] text-[var(--accent-brand)] font-medium">
              {backupNotice}
            </div>
          )}
        </div>
      )}

      {/* Expandable 4-Step Panorama Directory */}
      {showDirectory && (
        <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LAB_PILLAR_CATALOG.map((pillar) => (
              <div
                key={pillar.tab}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3 space-y-2"
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowDirectory(false);
                    onSelectTab(pillar.tab);
                  }}
                  className="w-full flex items-center justify-between gap-1 border-b border-[var(--border-subtle)] pb-1.5 text-left cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-[var(--accent-brand)] group-hover:underline">
                    {pillar.pillarCode} · {pillar.title}
                  </span>
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                    {pillar.modules.length} 模組 →
                  </span>
                </button>
                <ul className="space-y-1">
                  {pillar.modules.map((mod) => (
                    <li key={mod.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setShowDirectory(false);
                          onJumpToModule(pillar.tab, mod.anchorId);
                        }}
                        className="w-full text-left rounded-lg px-2 py-1.5 text-[length:var(--type-meta)] hover:bg-[var(--bg-card)] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-[var(--text-main)] font-medium truncate">
                          {mod.title}
                        </span>
                        <span className="font-mono text-[length:var(--type-meta)] text-[var(--accent-gold)] shrink-0">
                          {mod.badge}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)] pt-1 border-t border-[var(--border-subtle)]">
            <span className="text-[var(--text-muted)]">
              想先看活盤實驗室完整功能總覽與設計理念？
            </span>
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                onSelectTab("landing");
              }}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-brand)] hover:underline cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>開啟總覽導覽</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

/**
 * Synchronized Inter-Pillar Footer Navigation Bar following 01 -> 02 -> 03 -> 04
 */
export function LabPillarFooterNav({
  currentTab,
  onSelectTab,
}: {
  currentTab: PrimaryLabPillar;
  onSelectTab: (tab: UnifiedLabTab) => void;
}) {
  const idx = LAB_PILLAR_CATALOG.findIndex((p) => p.tab === currentTab);
  const prevPillar = idx > 0 ? LAB_PILLAR_CATALOG[idx - 1] : null;
  const nextPillar =
    idx >= 0 && idx < LAB_PILLAR_CATALOG.length - 1
      ? LAB_PILLAR_CATALOG[idx + 1]
      : LAB_PILLAR_CATALOG[0];

  const currentPillar = LAB_PILLAR_CATALOG[idx] ?? LAB_PILLAR_CATALOG[0];

  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 sm:p-5 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="space-y-0.5">
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
            {currentPillar.title}已自動儲存
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            你的紀錄都安全留在裝置裡，隨時切換階段也不會遺失。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {prevPillar && (
            <button
              type="button"
              onClick={() => onSelectTab(prevPillar.tab)}
              className="min-h-[42px] inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer touch-manipulation"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
              <span>
                {prevPillar.pillarCode} · {prevPillar.title}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onSelectTab(nextPillar.tab)}
            className="btn-imperial min-h-[42px] inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer touch-manipulation"
          >
            <span>
              {idx === LAB_PILLAR_CATALOG.length - 1
                ? `回到 ${nextPillar.pillarCode} · ${nextPillar.title}`
                : `下一步：${nextPillar.pillarCode} · ${nextPillar.title}`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="mt-3">
        <LivingChartSpiritStrip activeTab={currentTab} />
      </div>
    </div>
  );
}
