"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_GROUPS: { group: string; items: NavItemConfig[] }[] = [
  {
    group: "卷首總論",
    items: [
      { key: "overview", label: "全盤總論", desc: "整體盤勢・六維雷達・七大古籍核帳", icon: ScrollText },
      { key: "personal", label: "個人剖析", desc: "六大人生實戰專論・行動紅綠燈・黃金十年", icon: UserCheck },
      { key: "cross", label: "交叉驗證", desc: "東西十脈・6×10熱力矩陣・白話全書", icon: Scale },
    ],
  },
  {
    group: "原局命盤",
    items: [
      { key: "bazi", label: "八字姓名", desc: "窮通・三命・滴天髓・康熙五格", icon: BookOpen },
      { key: "ziwei", label: "紫微斗數", desc: "十二宮三方四正・骨髓賦36古籍", icon: Layers },
      { key: "natal", label: "西洋星盤", desc: "NASA星曆・即時水逆・吠陀大運次運", icon: Orbit },
      { key: "humandesign", label: "人類圖", desc: "64閘門・四箭頭生活變數・基因天命", icon: Fingerprint },
    ],
  },
  {
    group: "流運占決",
    items: [
      { key: "kline", label: "運勢 K 線", desc: "45年人生大運流年 OHLC 走勢", icon: TrendingUp },
      { key: "tarot", label: "塔羅盧恩", desc: "78塔羅・生命靈數四大高峰・盧恩工坊", icon: Wand2 },
      { key: "liuyao", label: "六爻梅花", desc: "京房六爻・梅花易數・大六壬三傳", icon: Coins },
      { key: "tools", label: "風水擇吉", desc: "奇門81格・玄空飛星八宅・合盤", icon: Compass },
    ],
  },
];

export const DESKTOP_TABS: NavItemConfig[] = NAV_GROUPS.flatMap((g) => g.items);

const MOBILE_PRIMARY_TABS: {
  key: TabKey;
  shortLabel: string;
  matchKeys: TabKey[];
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "overview", shortLabel: "總論", matchKeys: ["overview", "personal"], icon: ScrollText },
  { key: "cross", shortLabel: "十脈", matchKeys: ["cross"], icon: Scale },
  { key: "bazi", shortLabel: "八字", matchKeys: ["bazi"], icon: BookOpen },
  { key: "natal", shortLabel: "星盤", matchKeys: ["natal"], icon: Orbit },
];

const DRAWER_MATCH_KEYS: TabKey[] = ["ziwei", "humandesign", "kline", "tarot", "liuyao", "tools"];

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
      {/* Native App-Style Full 11-Module Bottom Sheet Drawer */}
      <AnimatePresence>
        {sheetOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end no-print select-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSheetOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              role="dialog"
              aria-modal="true"
              aria-label="全部十一脈功能導覽"
              className="relative z-10 max-h-[82dvh] rounded-t-3xl surface-card border-t border-[var(--border-strong)] shadow-2xl flex flex-col overflow-hidden pb-[max(1rem,env(safe-area-inset-bottom))]"
            >
              {/* Drag Handle & Header */}
              <div className="pt-2.5 pb-2 px-5 border-b border-[var(--border-subtle)] flex flex-col items-center">
                <span className="w-10 h-1 rounded-full bg-[var(--border-strong)] mb-2.5" />
                <div className="w-full flex items-center justify-between">
                  <div>
                    <h3 className="font-serif-editorial font-bold text-base tracking-wide">
                      天機玄樞 · 全站導覽
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      點選任一命理脈絡或工具立即切換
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

              {/* Scrollable 3-Group Grid */}
              <div className="overflow-y-auto px-4 py-3.5 space-y-4">
                {NAV_GROUPS.map((grp) => (
                  <div key={grp.group} className="space-y-2">
                    <div className="text-[11px] font-bold tracking-widest text-[var(--text-muted)] px-1">
                      {grp.group}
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
                            className={`text-left rounded-2xl p-3 border transition-all cursor-pointer touch-manipulation active:scale-[0.97] flex items-start gap-2.5 min-h-[60px] ${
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
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Comfortable 5-Column Native Bottom Tab Bar */}
      <nav
        aria-label="手機底部導覽列"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/94 backdrop-blur-2xl shadow-[0_-6px_24px_-12px_rgba(24,18,12,0.16)] pb-[max(0.45rem,env(safe-area-inset-bottom))] no-print select-none"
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
                  <motion.span
                    layoutId="mobile-bottom-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-[var(--accent-cinnabar-bg)] border border-[var(--accent-cinnabar)]/25"
                  />
                )}
                {active && (
                  <motion.span
                    layoutId="mobile-bottom-active-bar"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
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

          {/* 5th Slot: Full 11-Module Bottom Sheet Trigger */}
          <button
            type="button"
            aria-expanded={sheetOpen}
            onClick={() => {
              if (typeof navigator !== "undefined" && "vibrate" in navigator) {
                try {
                  navigator.vibrate(8);
                } catch {
                  // ignore
                }
              }
              setSheetOpen((prev) => !prev);
            }}
            className={`relative flex flex-col items-center justify-center min-h-[50px] py-1 rounded-2xl gap-1 transition-colors cursor-pointer touch-manipulation active:scale-95 ${
              isMoreActive ? "tone-cinnabar font-extrabold" : "text-[var(--text-muted)]"
            }`}
          >
            {isMoreActive && (
              <motion.span
                layoutId="mobile-bottom-active-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-cinnabar-bg)] border border-[var(--accent-cinnabar)]/25"
              />
            )}
            <LayoutGrid className="relative z-10 w-[19px] h-[19px]" />
            <span className="relative z-10 text-[11px] leading-none tracking-tight">
              全部脈絡
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
