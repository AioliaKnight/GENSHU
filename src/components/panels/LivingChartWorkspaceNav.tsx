"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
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
  illustration: string;
  modules: LabModuleDirectoryItem[];
}

export const LAB_PILLAR_CATALOG: LabPillarCatalog[] = [
  {
    tab: "pulse",
    pillarCode: "01",
    title: "每日脈搏與驗證館",
    shortLabel: "每日脈搏",
    subtitle: "15 秒微校準・節氣像素牆與凍結預言盲測",
    illustration: "/brand/illustrations/lab-pulse.webp",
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
    shortLabel: "命盤與狀態",
    subtitle: "生時穩健度・五行紫微圖與 30 秒身心快篩",
    illustration: "/brand/illustrations/lab-checkup.webp",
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
    shortLabel: "人生決策艙",
    subtitle: "人生曲線・主動推論・世界線・文化與五運六氣",
    illustration: "/brand/illustrations/lab-explore.webp",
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
    shortLabel: "6D 活盤沙盤",
    subtitle: "先驗／後驗雙雷達・CAT 測評・Cosinor 與 SCM",
    illustration: "/brand/illustrations/lab-radar.webp",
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
  id: PrimaryLabPillar;
  code: string;
  label: string;
  shortLabel: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "pulse", code: "01", label: "每日脈搏", shortLabel: "脈搏", count: 3, icon: HeartPulse },
  { id: "checkup", code: "02", label: "命盤與狀態", shortLabel: "體檢", count: 4, icon: Activity },
  { id: "explore", code: "03", label: "人生決策艙", shortLabel: "決策", count: 6, icon: Rocket },
  { id: "radar", code: "04", label: "6D 活盤沙盤", shortLabel: "活盤", count: 4, icon: Radar },
];

export function LivingChartWorkspaceNav({
  activeTab,
  onSelectTab,
  onJumpToModule,
  metrics,
}: {
  activeTab: UnifiedLabTab;
  onSelectTab: (tab: UnifiedLabTab) => void;
  onJumpToModule: (tab: PrimaryLabPillar, anchorId: string) => void;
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
    <div className="space-y-4">
      {/* Unified Flat Wabi-Sabi CIS v5.0 Sticky Navigation Bar */}
      <nav
        aria-label="活盤實驗室主導航"
        className="sticky top-2 z-30 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-2.5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          {/* Primary 4 Pillars inside official segmented-track */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg segmented-track">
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
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                      isActive
                        ? "btn-imperial"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-mono text-[10px] opacity-75">{tab.code}</span>
                    <span>{tab.label}</span>
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] font-mono ${
                        isActive
                          ? "bg-white/20 text-[var(--btn-primary-text)]"
                          : "tag-neutral"
                      }`}
                    >
                      {tab.count}
                    </span>
                    {tab.id === "pulse" && !todayDone && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: isActive
                            ? "var(--btn-primary-text)"
                            : "var(--accent-gold)",
                        }}
                        title="今日尚未完成 15 秒打卡"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 17-Module Panorama Map + Landing + Whitepaper */}
          <div className="flex items-center gap-1.5 border-t lg:border-t-0 border-[var(--border-subtle)] pt-2 lg:pt-0 justify-end shrink-0">
            <button
              type="button"
              onClick={() => setShowDirectory((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                showDirectory
                  ? "btn-imperial border-transparent"
                  : "border-[var(--accent-brand)]/45 bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] hover:border-[var(--accent-brand)]"
              }`}
            >
              {showDirectory ? <X className="h-3.5 w-3.5" /> : <LayoutGrid className="h-3.5 w-3.5" />}
              <span>全站功能地圖（17）</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                onSelectTab("landing");
              }}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === "landing"
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>導覽</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDirectory(false);
                onSelectTab("theory");
              }}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === "theory"
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>白皮書</span>
            </button>
          </div>
        </div>

        {/* Expandable 17-Module Panorama Directory */}
        {showDirectory && (
          <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
                  <span className="text-[10px] font-mono text-[var(--text-muted)]">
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
                        <span className="font-mono text-[9.5px] text-[var(--accent-gold)] shrink-0">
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

      {/* 4-Tile Live Command Dock — CIS v5.0 Flat Wabi-Sabi Cards with Explicit Action Affordance */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            tab: "pulse" as PrimaryLabPillar,
            code: "01 · 每日脈搏館",
            count: "3 模組",
            icon: HeartPulse,
            headline: todayDone ? "已完成今日打卡" : "今日待校準（15 秒）",
            meta: `累積 ${totalPulseDays} 天 · 節氣像素・凍結預言`,
          },
          {
            tab: "checkup" as PrimaryLabPillar,
            code: "02 · 命盤與狀態館",
            count: "4 模組",
            icon: Activity,
            headline: `跨脈共識 ${metrics.consensusScore} 分`,
            meta: `生時・五行・紫微・${metrics.conflictLabel}`,
          },
          {
            tab: "explore" as PrimaryLabPillar,
            code: "03 · 人生決策艙",
            count: "6 模組",
            icon: Compass,
            headline: `探索 ${metrics.epistemicPct}% / 收割 ${metrics.pragmaticPct}%`,
            meta: "曲線・世界線・文化・五運六氣・定盤",
          },
          {
            tab: "radar" as PrimaryLabPillar,
            code: "04 · 6D 活盤沙盤",
            count: "4 模組",
            icon: Radar,
            headline: `活盤信心 ${metrics.confidencePct}%`,
            meta: "雙雷達・CAT 測評・Cosinor・SCM",
          },
        ].map((tile) => {
          const Icon = tile.icon;
          const isActive = activeTab === tile.tab;
          return (
            <button
              key={tile.tab}
              type="button"
              onClick={() => onSelectTab(tile.tab)}
              className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                isActive
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)]/65 hover:bg-[var(--bg-card-elevated)]"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1 text-[11px]">
                  <span className="font-mono font-bold text-[var(--accent-brand)]">
                    {tile.code}
                  </span>
                  <Icon className="h-3.5 w-3.5 text-[var(--accent-brand)] shrink-0" />
                </div>
                <div className="font-serif-editorial text-sm sm:text-[15px] font-bold text-[var(--text-main)] leading-snug">
                  {tile.headline}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">
                  {tile.meta}
                </div>
              </div>
              <div className="flex items-center justify-between pt-1.5 border-t border-[var(--border-subtle)] text-[11px] font-semibold">
                <span className="font-mono text-[var(--text-muted)]">{tile.count}</span>
                <span className="inline-flex items-center gap-1 text-[var(--accent-brand)]">
                  {isActive ? "目前檢視中" : "進入本館"}
                  {!isActive && <ArrowRight className="h-3 w-3" />}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * In-pillar smooth-scroll anchor rail so ALL modules remain visible with 1-click jumps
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
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_210px] gap-4 items-center">
      <div className="space-y-2.5 min-w-0">
        <div className="space-y-1">
          <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)]">
            {pillar.pillarCode}・{pillar.title}
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            {pillar.subtitle}
          </p>
        </div>
        <div className="tier-action-row">
          {pillar.modules.map((mod, idx) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => scrollToAnchor(mod.anchorId)}
              className="inline-flex items-center gap-1 rounded-md btn-secondary hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              <span className="font-mono text-[10px] text-[var(--accent-gold)]">{idx + 1}.</span>
              <span>{mod.shortLabel}</span>
            </button>
          ))}
        </div>
        <div className="tier-meta-row !pt-1.5">
          <span className="tier-meta-item">PILLAR {pillar.pillarCode}</span>
          <span className="tier-meta-sep" aria-hidden="true">·</span>
          <span className="tier-meta-item">共 {pillar.modules.length} 個展開模組</span>
        </div>
      </div>

      <figure className="editorial-art-frame aspect-[16/9] w-full max-w-[240px] md:max-w-none mx-auto md:mx-0">
        <img
          src={pillar.illustration}
          alt={pillar.title}
          loading="lazy"
          decoding="async"
          className="editorial-art-img"
        />
      </figure>
    </div>
  );
}

/**
 * Unmistakable Inter-Pillar Footer Navigation Bar placed at the bottom of EVERY Pillar.
 * Allows effortless Prev / Direct-Any-Pillar / Next transitions in CIS v5.0 styling.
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
    <div className="antique-frame rounded-xl p-4 sm:p-5 space-y-3.5">
      {/* Peak-End Closure & Zero-Loss Reassurance */}
      <div className="space-y-1">
        <div className="font-serif-editorial text-sm sm:text-[15px] font-bold text-[var(--text-main)]">
          已完成「{currentPillar.pillarCode}・{currentPillar.title}」檢視，順流前往下一步
        </div>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          你的每日打卡與實驗校準權重皆已自動安全保存在本機，切換分館或關閉頁面皆不會遺失。
        </p>
      </div>

      {/* Row 1 (優先): 互動跳轉與主次導航按鈕 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        {prevPillar ? (
          <button
            type="button"
            onClick={() => onSelectTab(prevPillar.tab)}
            className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-4 py-2.5 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--accent-brand)]" />
            <span>
              返回 {prevPillar.pillarCode}・{prevPillar.title}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSelectTab("landing")}
            className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-4 py-2.5 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" />
            <span>檢視活盤總覽與說明</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelectTab(nextPillar.tab)}
          className="btn-imperial inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          <span>
            {idx === LAB_PILLAR_CATALOG.length - 1
              ? `回到 ${nextPillar.pillarCode}・${nextPillar.title}`
              : `前往下一館：${nextPillar.pillarCode}・${nextPillar.title}`}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Quick Pillar Pills + Row 3 Internal Flow Meta */}
      <div className="tier-meta-row justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {LAB_PILLAR_CATALOG.map((p) => {
            const active = p.tab === currentTab;
            return (
              <button
                key={p.tab}
                type="button"
                onClick={() => onSelectTab(p.tab)}
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                }`}
              >
                {p.pillarCode} {p.shortLabel}
              </button>
            );
          })}
        </div>
        <span className="tier-meta-item uppercase tracking-[0.1em]">
          WORKSPACE FLOW · {idx + 1} / {LAB_PILLAR_CATALOG.length}
        </span>
      </div>
    </div>
  );
}

/**
 * Compact mobile bottom quick-switch bar (md:hidden) — 100% CIS v5.0 Dual-Theme
 */
export function LivingChartMobileBottomNav({
  activeTab,
  onSelectTab,
}: {
  activeTab: UnifiedLabTab;
  onSelectTab: (tab: UnifiedLabTab) => void;
}) {
  return (
    <div className="md:hidden fixed bottom-2.5 left-2.5 right-2.5 z-40 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-1.5 py-1.5">
      <div className="grid grid-cols-4 gap-1">
        {PRIMARY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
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
