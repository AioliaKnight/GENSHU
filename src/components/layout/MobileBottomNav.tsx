"use client";

import { scrollPageToTop } from "@/lib/urlSync";

import React, { useEffect, useState } from "react";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  Coins,
  Compass,
  Fingerprint,
  Gem,
  GitBranch,
  HeartHandshake,
  HelpCircle,
  LayoutGrid,
  Layers,
  MessageSquareText,
  Moon,
  Orbit,
  PenTool,
  Scale,
  ScrollText,
  Sparkles,
  Sun,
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
  | "iching"
  | "natal"
  | "humandesign"
  | "kabbalah"
  | "tarot"
  | "runes"
  | "liuyao"
  | "kline"
  | "timing"
  | "compat"
  | "tools"
  | "crystal"
  | "naming";

export interface NavItemConfig {
  key: TabKey;
  label: string;
  shortLabel?: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface NavGroupConfig {
  id: "manual" | "east" | "west" | "oracle" | "practice" | "atelier";
  code: string;
  group: string;
  subtitle: string;
  items: NavItemConfig[];
}

/**
 * Four-Layer Information Architecture aligned with GENSHU Brand Philosophy:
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
      {
        key: "iching",
        label: "易經八卦",
        shortLabel: "易經",
        desc: "先後天八卦羅盤・64卦全典籍・梅花易數體用",
        icon: Compass,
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
      {
        key: "kabbalah",
        label: "生命之樹",
        shortLabel: "卡巴拉",
        desc: "本命十質點・Liber 777 原典・3D 星圖與塔羅投影",
        icon: GitBranch,
      },
    ],
  },
  {
    id: "oracle",
    code: "04",
    group: "即時占決・東西卜筮",
    subtitle: "獨立占卜工具・塔羅 × 盧恩 × 易卦互參",
    items: [
      {
        key: "tarot",
        label: "偉特塔羅",
        shortLabel: "塔羅",
        desc: "78 張實圖塔羅・榮格原型・星盤呼應與牌陣解讀",
        icon: Wand2,
      },
      {
        key: "runes",
        label: "盧恩符文",
        shortLabel: "盧恩",
        desc: "北歐古弗薩克 24 符文・生命靈數・合體盧恩刺青與鎖屏",
        icon: Sparkles,
      },
      {
        key: "liuyao",
        label: "六爻占決",
        shortLabel: "六爻",
        desc: "京房六爻納甲（六親世應）・大六壬三傳十二將",
        icon: Coins,
      },
    ],
  },
  {
    id: "practice",
    code: "05",
    group: "行運合盤・奇門風水",
    subtitle: "大運時間軸・專屬擇吉・雙人合盤・空間局勢",
    items: [
      {
        key: "kline",
        label: "運勢 K 線",
        shortLabel: "K線",
        desc: "45 年人生大運流年 OHLC 趨勢曲線",
        icon: TrendingUp,
      },
      {
        key: "timing",
        label: "專屬擇吉",
        shortLabel: "擇吉",
        desc: "喜用神加權黃曆・7～14 日行動吉日與吉時",
        icon: CalendarDays,
      },
      {
        key: "compat",
        label: "雙人合盤",
        shortLabel: "合盤",
        desc: "八字五行 × 紫微四化互飛 × 西洋比較盤三視角",
        icon: HeartHandshake,
      },
      {
        key: "tools",
        label: "奇門風水",
        shortLabel: "奇門風水",
        desc: "玄空九宮飛星羅盤・陽宅卦象・奇門遁甲 81 格",
        icon: Compass,
      },
    ],
  },
  {
    id: "atelier",
    code: "06",
    group: "開運造物・命名工坊",
    subtitle: "五行水晶手串客製・新生兒取名與改名評測",
    items: [
      {
        key: "crystal",
        label: "開運水晶",
        shortLabel: "水晶",
        desc: "依喜用五行客製 15 種天然礦石手串・符文吊墜規格卡",
        icon: Gem,
      },
      {
        key: "naming",
        label: "命名工坊",
        shortLabel: "命名",
        desc: "新生兒／小孩取名分析・康熙五格三才・候選名 PK 排行",
        icon: PenTool,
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
  { key: "bazi", shortLabel: "東方", matchKeys: ["bazi", "ziwei", "iching"], icon: BookOpen },
  { key: "natal", shortLabel: "西方", matchKeys: ["natal", "humandesign", "kabbalah"], icon: Orbit },
];

const DRAWER_MATCH_KEYS: TabKey[] = ["tarot", "runes", "liuyao", "kline", "timing", "compat", "tools", "crystal", "naming"];

export function MobileBottomNav({
  activeTab,
  onChange,
  onOpenTour,
  onOpenGlossary,
  onOpenConsult,
  onToggleTheme,
  isYin = false,
}: {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
  onOpenTour?: () => void;
  onOpenGlossary?: () => void;
  onOpenConsult?: () => void;
  onToggleTheme?: () => void;
  isYin?: boolean;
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
    scrollPageToTop();
  };

  const runQuickAction = (fn?: () => void) => {
    setSheetOpen(false);
    fn?.();
  };

  return (
    <>
      {/* Native App-Style GENSHU Branded 4-Layer Bottom Sheet Drawer */}
      {sheetOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end no-print select-none animate-modal-fade">
          <div
            onClick={() => setSheetOpen(false)}
            className="absolute inset-0 bg-black/52 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="天機玄樞六層全站導覽"
            className="relative z-10 max-h-[85dvh] rounded-t-2xl bg-[var(--bg-card)] border-t border-[var(--border-strong)] flex flex-col overflow-hidden pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            {/* Signature Celadon-Gold Top Hairline */}
            <div className="header-brand-hairline w-full shrink-0" />

            {/* Drag Handle & Branded Archival Masthead */}
            <div className="pt-2.5 pb-3 px-4 border-b border-[var(--border-subtle)] flex flex-col items-center">
              <span className="w-9 h-1 rounded-full bg-[var(--border-strong)] mb-3" />
              <div className="w-full flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandEmblem size={30} variant="seal" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-serif-editorial font-bold text-[15px] tracking-[0.14em] text-[var(--text-main)] leading-none">
                        天機玄樞
                      </h3>
                      <span className="text-[9.5px] font-mono tracking-[0.2em] uppercase tone-gold font-bold">
                        GENSHU
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1 truncate">
                      六層十八卷典籍工坊・快速切換模組
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="w-9 h-9 rounded-xl reading-well flex items-center justify-center cursor-pointer active:scale-95 text-[var(--text-main)]"
                  aria-label="關閉導覽選單"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Quick Utilities + 4-Layer Archival Index */}
            <div className="overflow-y-auto px-4 py-3.5 space-y-4">
              {/* Quick Utility Bar (keeps top mobile header serene & uncluttered) */}
              {(onOpenTour || onOpenGlossary || onOpenConsult || onToggleTheme) && (
                <div className="grid grid-cols-4 gap-1.5">
                  {onOpenTour && (
                    <button
                      type="button"
                      onClick={() => runQuickAction(onOpenTour)}
                      className="reading-well py-2.5 px-1.5 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[var(--text-main)] cursor-pointer active:scale-95"
                    >
                      <HelpCircle className="w-4 h-4 tone-brand" />
                      <span>新手導覽</span>
                    </button>
                  )}
                  {onOpenGlossary && (
                    <button
                      type="button"
                      onClick={() => runQuickAction(onOpenGlossary)}
                      className="reading-well py-2.5 px-1.5 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[var(--text-main)] cursor-pointer active:scale-95"
                    >
                      <BookMarked className="w-4 h-4 tone-gold" />
                      <span>典籍百科</span>
                    </button>
                  )}
                  {onOpenConsult && (
                    <button
                      type="button"
                      onClick={() => runQuickAction(onOpenConsult)}
                      className="reading-well py-2.5 px-1.5 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[var(--text-main)] cursor-pointer active:scale-95"
                    >
                      <MessageSquareText className="w-4 h-4 tone-cinnabar" />
                      <span>線上問事</span>
                    </button>
                  )}
                  {onToggleTheme && (
                    <button
                      type="button"
                      onClick={() => runQuickAction(onToggleTheme)}
                      className="reading-well py-2.5 px-1.5 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[var(--text-main)] cursor-pointer active:scale-95"
                    >
                      {isYin ? (
                        <Sun className="w-4 h-4 tone-gold" />
                      ) : (
                        <Moon className="w-4 h-4 tone-indigo" />
                      )}
                      <span>{isYin ? "日間宣紙" : "夜間墨硯"}</span>
                    </button>
                  )}
                </div>
              )}

              {NAV_GROUPS.map((grp) => (
                <div key={grp.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 px-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10.5px] font-mono font-bold tone-gold">{grp.code}</span>
                      <span className="font-serif-editorial text-xs font-bold tracking-[0.08em] text-[var(--text-main)]">
                        {grp.group}
                      </span>
                    </div>
                    <span className="text-[10.5px] text-[var(--text-muted)] truncate">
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
                          className={`text-left rounded-xl p-3 border transition-colors cursor-pointer touch-manipulation active:scale-[0.97] flex items-start gap-2.5 min-h-[64px] ${
                            active
                              ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/45"
                              : "reading-well"
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                                : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div
                              className={`font-serif-editorial text-[12.5px] font-bold leading-snug tracking-wide ${
                                active ? "tone-brand" : "text-[var(--text-main)]"
                              }`}
                            >
                              {item.label}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] leading-snug line-clamp-2 mt-0.5">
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

      {/* Bespoke 5-Column Song Archival Bottom Dock */}
      <nav
        aria-label="手機底部導覽列"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 mobile-dock-glass backdrop-blur-xl [transform:translate3d(0,0,0)] pb-[max(0.45rem,env(safe-area-inset-bottom))] no-print select-none"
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
                className={`relative flex flex-col items-center justify-center min-h-[52px] py-1 rounded-xl gap-1 transition-colors cursor-pointer touch-manipulation active:scale-95 ${
                  active ? "tone-brand font-bold" : "text-[var(--text-muted)]"
                }`}
              >
                {active && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0.5 rounded-xl bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/25"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-brand)]"
                    />
                  </>
                )}
                <Icon
                  className={`relative z-10 w-[19px] h-[19px] transition-transform ${
                    active ? "scale-105" : ""
                  }`}
                />
                <span className="relative z-10 font-serif-editorial text-[11px] leading-none tracking-[0.06em]">
                  {shortLabel}
                </span>
              </button>
            );
          })}

          {/* 5th Slot: Full 4-Layer Archival Drawer Trigger */}
          <button
            type="button"
            aria-expanded={sheetOpen}
            aria-haspopup="dialog"
            onClick={() => setSheetOpen((v) => !v)}
            className={`relative flex flex-col items-center justify-center min-h-[52px] py-1 rounded-xl gap-1 transition-colors cursor-pointer touch-manipulation active:scale-95 ${
              isMoreActive ? "tone-brand font-bold" : "text-[var(--text-muted)]"
            }`}
          >
            {isMoreActive && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-0.5 rounded-xl bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-brand)]"
                />
              </>
            )}
            <LayoutGrid className="relative z-10 w-[19px] h-[19px]" />
            <span className="relative z-10 font-serif-editorial text-[11px] leading-none tracking-[0.06em]">
              全卷工坊
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
