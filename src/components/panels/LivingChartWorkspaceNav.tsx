"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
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
import type { DailyEmaEntry } from "@/lib/engines/dailyEmaPulseEngine";
import { getLocalDateKey } from "@/lib/engines/dailyEmaPulseEngine";
import { LivingChartSpiritStrip } from "./living-chart/LivingChartSpiritStrip";

export type UnifiedLabTab =
  | "pulse"
  | "checkup"
  | "explore"
  | "radar"
  | "landing"
  | "theory";

export type PrimaryLabPillar = Exclude<UnifiedLabTab, "landing" | "theory">;

export interface LabModuleDirectoryItem {
  id: string;
  anchorId: string;
  shortLabel: string;
  title: string;
  badge: string;
}

export interface LabPillarCatalog {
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
    title: "未來預測",
    shortLabel: "預測",
    subtitle: "30 天 3D 互動趨勢曲線、命理本體活盤與決策風險護欄",
    modules: [
      {
        id: "metaphysical-core",
        anchorId: "lab-mod-metaphysical-core",
        shortLabel: "命理本體活盤",
        title: "實測五行氣機 × 十神張力 × 用神動態切換",
        badge: "核心",
      },
      {
        id: "radar-6d",
        anchorId: "lab-mod-radar-6d",
        shortLabel: "6D 性格稜柱",
        title: "先天命盤 vs. 現在的你：6D 雙雷達",
        badge: "雷達",
      },
      {
        id: "cosinor",
        anchorId: "lab-mod-cosinor",
        shortLabel: "七日節律波形",
        title: "生活里程碑紀錄 × 七日精力起伏波形",
        badge: "週期",
      },
      {
        id: "scm",
        anchorId: "lab-mod-scm",
        shortLabel: "決定前沙盤",
        title: "重大決定前模擬（風險護欄與翻轉點）",
        badge: "沙盤",
      },
      {
        id: "nscm-v8",
        anchorId: "lab-mod-nscm-v8",
        shortLabel: "安全範圍與行動",
        title: "安全誤差範圍 × 狀態轉折 × 今日推薦行動",
        badge: "護欄",
      },
      {
        id: "nscm-v9",
        anchorId: "lab-mod-nscm-v9",
        shortLabel: "因果與平衡點",
        title: "誰在牽動明天 × 轉折對照 × 三項兼顧平衡點",
        badge: "平衡",
      },
    ],
  },
  {
    tab: "pulse",
    pillarCode: "02",
    title: "每日驗證",
    shortLabel: "驗證",
    subtitle: "15 秒微打卡、28 天節氣能量牆與月度預測實測對帳",
    modules: [
      {
        id: "daily-ema",
        anchorId: "lab-mod-daily-ema",
        shortLabel: "今日 15 秒打卡",
        title: "每日 15 秒一題微校準與提醒",
        badge: "每日",
      },
      {
        id: "solar-pixels",
        anchorId: "lab-mod-solar-pixels",
        shortLabel: "節氣能量牆",
        title: "24 節氣 28 天能量牆 × 情緒回彈速度",
        badge: "節氣",
      },
      {
        id: "forecast-ledger",
        anchorId: "lab-mod-forecast-ledger",
        shortLabel: "月度預測驗證",
        title: "月度趨勢封存與實測對帳本",
        badge: "對帳",
      },
    ],
  },
  {
    tab: "checkup",
    pillarCode: "03",
    title: "準度校準",
    shortLabel: "校準",
    subtitle: "40 題心理選擇題、生時穩健檢核與 30 秒狀態快篩",
    modules: [
      {
        id: "psych-suite",
        anchorId: "lab-mod-psych-suite",
        shortLabel: "心理校準選擇題",
        title: "五大人格 × 榮格認知 × 決策風格互動測驗",
        badge: "測評",
      },
      {
        id: "birth-sens",
        anchorId: "lab-mod-birth-sens",
        shortLabel: "生時穩健檢核",
        title: "出生時辰誤差穩健檢核",
        badge: "時辰",
      },
      {
        id: "bazi-flow",
        anchorId: "lab-mod-bazi-flow",
        shortLabel: "五行流通與用神",
        title: "八字五行流通與日常補運建議",
        badge: "五行",
      },
      {
        id: "ziwei-ds",
        anchorId: "lab-mod-ziwei-ds",
        shortLabel: "紫微飛星與衝突",
        title: "紫微 12 宮壓力走向 × 綜合狀態天氣",
        badge: "飛星",
      },
      {
        id: "psych-v4",
        anchorId: "lab-mod-psych-v4",
        shortLabel: "30 秒狀態快篩",
        title: "你是太累還是走低潮？30 秒揪出內耗根源",
        badge: "快篩",
      },
    ],
  },
  {
    tab: "explore",
    pillarCode: "04",
    title: "路線模擬",
    shortLabel: "路線",
    subtitle: "衝刺守成指南針、三條平行路線模擬與宜居城市配對",
    modules: [
      {
        id: "active-inference",
        anchorId: "lab-mod-active-inference",
        shortLabel: "行動節奏指南針",
        title: "現在該衝刺還是守成？行動指南針",
        badge: "指南",
      },
      {
        id: "worldline",
        anchorId: "lab-mod-worldline",
        shortLabel: "平行路線模擬",
        title: "平行路線模擬器（3 種策略比較）",
        badge: "模擬",
      },
      {
        id: "culture",
        anchorId: "lab-mod-culture",
        shortLabel: "全球宜居文化",
        title: "12 城市生活氛圍與職場環境配對",
        badge: "城市",
      },
      {
        id: "stage-wuyun",
        anchorId: "lab-mod-stage-wuyun",
        shortLabel: "生命階段與五運六氣",
        title: "生命階段定位 × 古典五運六氣節律",
        badge: "節律",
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

export interface LabCommandMetrics {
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
  { id: "radar", code: "01", label: "未來預測", shortLabel: "預測", icon: Radar },
  { id: "pulse", code: "02", label: "每日驗證", shortLabel: "驗證", icon: HeartPulse },
  { id: "checkup", code: "03", label: "準度校準", shortLabel: "校準", icon: Activity },
  { id: "explore", code: "04", label: "路線模擬", shortLabel: "路線", icon: Rocket },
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
    try {
      const raw = window.localStorage.getItem(EMA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DailyEmaEntry[];
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.dateKey));
          const today = getLocalDateKey();
          setTodayDone(valid.some((e) => e.dateKey === today));
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, [activeTab]);

  return (
    <nav
      aria-label="活盤實驗室主導航"
      className="sticky top-2 z-30 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)]/95 backdrop-blur-md px-3 py-2 shadow-sm"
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
                className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg px-2 sm:px-3.5 py-1.5 text-[11.5px] sm:text-xs font-semibold transition-colors cursor-pointer touch-manipulation ${
                  isActive
                    ? "btn-imperial"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                }`}
              >
                <span className="hidden md:inline font-mono text-[11px] opacity-75">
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

        {/* Streamlined Utility Controls */}
        <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
          {onToggleOnboarding && (
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                setShowBackupDrawer(false);
                onToggleOnboarding();
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                showOnboarding
                  ? "btn-imperial border-transparent"
                  : "border-[var(--accent-gold)]/45 bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
              }`}
            >
              <Compass className={`h-3.5 w-3.5 shrink-0 ${showOnboarding ? "" : "tone-gold"}`} />
              <span>新手導引</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowBackupDrawer(false);
              setShowDirectory((v) => !v);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11.5px] sm:text-xs font-semibold transition-colors cursor-pointer ${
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
            <span>功能地圖</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowDirectory(false);
              setShowBackupDrawer(false);
              onSelectTab("theory");
            }}
            className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11.5px] sm:text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "theory"
                ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-semibold"
                : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>白皮書</span>
          </button>

          {onExportBackup && (
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                setShowBackupDrawer((v) => !v);
              }}
              aria-label="本機隱私與資料備份"
              className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11.5px] sm:text-xs font-medium transition-colors cursor-pointer ${
                showBackupDrawer
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">本機備份</span>
            </button>
          )}
        </div>
      </div>

      {/* Expandable Privacy & Backup Drawer (Accessible on Every Tab) */}
      {showBackupDrawer && onExportBackup && (
        <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
              <span>
                <strong className="text-[var(--text-main)]">本機隱私保存：</strong>
                所有打卡、心理作答與校準權重僅存於此裝置瀏覽器，支援隨時匯出 JSON 備份或還原。
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer"
              >
                <Download className="w-3 h-3 text-[var(--accent-brand)]" />
                匯出 JSON
              </button>
              {onTriggerImportBackup && (
                <button
                  type="button"
                  onClick={onTriggerImportBackup}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer"
                >
                  <Upload className="w-3 h-3 text-[var(--accent-gold)]" />
                  匯入還原
                </button>
              )}
              {hasAnyCalibration && onResetAll && (
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  重設校準
                </button>
              )}
            </div>
          </div>
          {backupNotice && (
            <div className="rounded-lg border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-3 py-1.5 text-[11px] text-[var(--accent-brand)] font-medium">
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
                  <span className="text-xs font-bold text-[var(--accent-brand)] group-hover:underline">
                    {pillar.pillarCode} · {pillar.title}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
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
                        className="w-full text-left rounded-lg px-2 py-1.5 text-[11px] hover:bg-[var(--bg-card)] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-[var(--text-main)] font-medium truncate">
                          {mod.title}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--accent-gold)] shrink-0">
                          {mod.badge}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1 border-t border-[var(--border-subtle)]">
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
 * Compact in-pillar anchor rail
 */
export function LabPillarJumpBar({ tab }: { tab: PrimaryLabPillar }) {
  const pillar = LAB_PILLAR_CATALOG.find((p) => p.tab === tab);
  if (!pillar) return null;

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-mono text-[11px] font-bold text-[var(--accent-brand)] shrink-0">
          {pillar.pillarCode} · {pillar.title}
        </span>
        <span className="text-xs text-[var(--text-muted)] truncate hidden md:inline">
          {pillar.subtitle}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {pillar.modules.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => scrollToAnchor(mod.anchorId)}
            className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-main)] transition-colors cursor-pointer"
          >
            {mod.shortLabel}
          </button>
        ))}
      </div>
    </div>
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
            {currentPillar.pillarCode} · {currentPillar.title} 已即時同步至本機活盤模型
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            所有打卡、問答與驗證權重皆保存在你的裝置中，切換階段不會遺失。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {prevPillar && (
            <button
              type="button"
              onClick={() => onSelectTab(prevPillar.tab)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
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
            className="btn-imperial inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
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
      data-mobile-subdock="true"
      className="md:hidden fixed bottom-[calc(5.15rem+env(safe-area-inset-bottom))] left-2.5 right-2.5 z-30 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)]/95 backdrop-blur-md px-1.5 py-1.5 shadow-sm select-none"
    >
      <div className="grid grid-cols-4 gap-1">
        {PRIMARY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelectTab(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition-colors cursor-pointer touch-manipulation active:scale-95 ${
                isActive
                  ? "btn-imperial"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-card-elevated)]"
              }`}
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
