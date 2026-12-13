"use client";

import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Coins,
  Compass,
  Fingerprint,
  LayoutGrid,
  Layers,
  Orbit,
  Scale,
  ScrollText,
  TrendingUp,
  UserCheck,
  Wand2,
  X,
} from "lucide-react";

export type TabKey =
  | "overview"
  | "personal"
  | "cross"
  | "bazi"
  | "ziwei"
  | "natal"
  | "humandesign"
  | "kline"
  | "tarot"
  | "liuyao"
  | "tools";

export interface NavItemConfig {
  key: TabKey;
  label: string;
  shortLabel?: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface NavGroupConfig {
  id: "manual" | "east" | "west" | "practice";
  code: string;
  group: string;
  subtitle: string;
  items: NavItemConfig[];
}

/**
 * Four-Layer Information Architecture aligned with MingLi Studio's Brand Philosophy:
 * Layer 1: Human Operating Manual & East-West Verification (原廠總覽・十脈論證)
 * Layer 2: Eastern Classical 5-System Core (東方五脈・原典精算)
 * Layer 3: Western Ephemeris & Energetic Blueprint (西方五脈・星曆覺察)
 * Layer 4: Timing Cycles, Divination, Compatibility & Space (行運占決・合盤工坊)
 */
export const NAV_GROUPS: NavGroupConfig[] = [
  {
    id: "manual",
    code: "01",
    group: "原廠總覽・十脈論證",
    subtitle: "先看原廠規格書與東西方共通／矛盾",
    items: [
      {
        key: "overview",
        label: "原廠總論",
        shortLabel: "總論",
        desc: "人類原廠使用說明書・六維雷達・年度定調",
        icon: ScrollText,
      },
      {
        key: "cross",
        label: "東西論證",
        shortLabel: "論證",
        desc: "6×10 共通與矛盾交叉驗證・十脈白話全書",
        icon: Scale,
      },
      {
        key: "personal",
        label: "人生專論",
        shortLabel: "專論",
        desc: "六大生活實戰剖析・行動紅綠燈・黃金十年",
        icon: UserCheck,
      },
    ],
  },
  {
    id: "east",
    code: "02",
    group: "東方五脈・原典精算",
    subtitle: "真太陽時曆法 × 中華古籍實證",
    items: [
      {
        key: "bazi",
        label: "八字姓名",
        shortLabel: "八字",
        desc: "四參合定用・窮通滴天髓・康熙五格姓名",
        icon: BookOpen,
      },
      {
        key: "ziwei",
        label: "紫微斗數",
        shortLabel: "紫微",
        desc: "十二宮三方四正・四化飛星・骨髓賦 36 古籍",
        icon: Layers,
      },
    ],
  },
  {
    id: "west",
    code: "03",
    group: "西方五脈・星曆覺察",
    subtitle: "NASA 星曆 × 現代心理與能量圖譜",
    items: [
      {
        key: "natal",
        label: "西洋星盤",
        shortLabel: "星盤",
        desc: "NASA 星曆・七政四餘・ACG 地理占星・印度吠陀",
        icon: Orbit,
      },
      {
        key: "humandesign",
        label: "人類圖",
        shortLabel: "人類圖",
        desc: "64 閘門・四箭頭生活變數・基因天命光譜",
        icon: Fingerprint,
      },
    ],
  },
  {
    id: "practice",
    code: "04",
    group: "行運占決・合盤工坊",
    subtitle: "時間軸推演・一事一占・雙人與空間",
    items: [
      {
        key: "kline",
        label: "運勢 K 線",
        shortLabel: "K線",
        desc: "45 年人生大運流年 OHLC 趨勢曲線",
        icon: TrendingUp,
      },
      {
        key: "tarot",
        label: "塔羅盧恩",
        shortLabel: "塔羅",
        desc: "78 張實圖塔羅・3D 卡巴拉・靈數盧恩工坊",
        icon: Wand2,
      },
      {
        key: "liuyao",
        label: "六爻梅花",
        shortLabel: "六爻",
        desc: "京房六爻・梅花易數・大六壬三傳十二將",
        icon: Coins,
      },
      {
        key: "tools",
        label: "合盤・奇門風水",
        shortLabel: "合盤風水",
        desc: "三脈雙人深度合盤・奇門 81 格・玄空陽宅羅盤",
        icon: Compass,
      },
    ],
  },
];

export const DESKTOP_TABS: NavItemConfig[] = NAV_GROUPS.flatMap((g) => g.items);

export function findNavGroupByTab(tab: TabKey): NavGroupConfig {
  return NAV_GROUPS.find((g) => g.items.some((i) => i.key === tab)) || NAV_GROUPS[0];
}

const MOBILE_PRIMARY_TABS: {
  key: TabKey;
  shortLabel: string;
  matchKeys: TabKey[];
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "overview", shortLabel: "總論", matchKeys: ["overview", "personal"], icon: ScrollText },
  { key: "cross", shortLabel: "論證", matchKeys: ["cross"], icon: Scale },
  { key: "bazi", shortLabel: "東方", matchKeys: ["bazi", "ziwei"], icon: BookOpen },
  { key: "natal", shortLabel: "西方", matchKeys: ["natal", "humandesign"], icon: Orbit },
];

const DRAWER_MATCH_KEYS: TabKey[] = ["kline", "tarot", "liuyao", "tools"];

export function MobileBottomNav({
  activeTab,
  onChange,
}: {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const isMoreActive = sheetOpen || DRAWER_MATCH_KEYS.includes(activeTab);

  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  const navigateTo = (tab: TabKey) => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(8);
      } catch {
        // ignore vibration errors
      }
    }
    setSheetOpen(false);
    onChange(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Native App-Style 4-Layer Bottom Sheet Drawer */}
      {sheetOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end no-print select-none animate-modal-fade">
          <div
            onClick={() => setSheetOpen(false)}
            className="absolute inset-0 bg-black/50"
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="天機玄樞四層全站導覽"
            className="relative z-10 max-h-[82dvh] rounded-t-3xl bg-[var(--bg-card)] border-t border-[var(--border-strong)] shadow-2xl flex flex-col overflow-hidden pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            {/* Drag Handle & Header */}
            <div className="pt-2.5 pb-2.5 px-5 border-b border-[var(--border-subtle)] flex flex-col items-center">
              <span className="w-10 h-1 rounded-full bg-[var(--border-strong)] mb-2.5" />
              <div className="w-full flex items-center justify-between">
                <div>
                  <h3 className="font-serif-editorial font-bold text-base tracking-wide">
                    天機玄樞 · 四層全站導覽
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    原廠總覽 → 東方五脈 → 西方五脈 → 行運占決與合盤
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="w-9 h-9 rounded-xl surface-elevated flex items-center justify-center cursor-pointer active:scale-95"
                  aria-label="關閉導覽選單"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable 4-Layer Grid */}
            <div className="overflow-y-auto px-4 py-3.5 space-y-4">
              {NAV_GROUPS.map((grp) => (
                <div key={grp.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 px-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold tone-gold">{grp.code}</span>
                      <span className="text-[11.5px] font-bold tracking-wider text-[var(--text-main)]">
                        {grp.group}
                      </span>
                    </div>
                    <span className="text-[10px] text-[var(--text-muted)] truncate">
                      {grp.subtitle}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {grp.items.map((item) => {
                      const Icon = item.icon;
                      const active = activeTab === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => navigateTo(item.key)}
                          className={`text-left rounded-2xl p-3 border transition-colors cursor-pointer touch-manipulation active:scale-[0.97] flex items-start gap-2.5 min-h-[60px] ${
                            active
                              ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]/45 shadow-xs"
                              : "surface-elevated border-[var(--border-subtle)]"
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                              active ? "pill-cinnabar" : "surface-card tone-gold"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-xs font-bold leading-snug ${
                                active ? "tone-cinnabar" : "text-[var(--text-main)]"
                              }`}
                            >
                              {item.label}
                            </div>
                            <div className="text-[10.5px] text-[var(--text-muted)] leading-snug line-clamp-2 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Comfortable 5-Column Native Bottom Tab Bar */}
      <nav
        aria-label="手機底部導覽列"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/96 backdrop-blur-md [transform:translate3d(0,0,0)] shadow-[0_-6px_24px_-12px_rgba(24,18,12,0.16)] pb-[max(0.45rem,env(safe-area-inset-bottom))] no-print select-none"
      >
        <div className="grid grid-cols-5 gap-1 px-2 pt-1.5 pb-1">
          {MOBILE_PRIMARY_TABS.map(({ key, shortLabel, matchKeys, icon: Icon }) => {
            const active = !sheetOpen && matchKeys.includes(activeTab);
            return (
              <button
                key={key}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => navigateTo(key)}
                className={`relative flex flex-col items-center justify-center min-h-[50px] py-1 rounded-2xl gap-1 transition-colors cursor-pointer touch-manipulation active:scale-95 ${
                  active ? "tone-cinnabar font-extrabold" : "text-[var(--text-muted)]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl bg-[var(--accent-cinnabar-bg)] border border-[var(--accent-cinnabar)]/25"
                  />
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-cinnabar)]"
                  />
                )}
                <Icon
                  className={`relative z-10 w-[19px] h-[19px] transition-transform ${
                    active ? "scale-105" : ""
                  }`}
                />
                <span className="relative z-10 text-[11px] leading-none tracking-tight">
                  {shortLabel}
                </span>
              </button>
            );
          })}

          {/* 5th Slot: Full 4-Layer Drawer Trigger */}
          <button
            type="button"
            aria-expanded={sheetOpen}
            aria-haspopup="dialog"
            onClick={() => setSheetOpen((v) => !v)}
            className={`relative flex flex-col items-center justify-center min-h-[50px] py-1 rounded-2xl gap-1 transition-colors cursor-pointer touch-manipulation active:scale-95 ${
              isMoreActive ? "tone-cinnabar font-extrabold" : "text-[var(--text-muted)]"
            }`}
          >
            {isMoreActive && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-[var(--accent-cinnabar-bg)] border border-[var(--accent-cinnabar)]/25"
              />
            )}
            {isMoreActive && (
              <span
                aria-hidden="true"
                className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-cinnabar)]"
              />
            )}
            <LayoutGrid className="relative z-10 w-[19px] h-[19px]" />
            <span className="relative z-10 text-[11px] leading-none tracking-tight">
              工坊全部
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
