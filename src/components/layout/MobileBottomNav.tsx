"use client";

import { scrollPageToTop } from "@/lib/urlSync";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { animate, m, useDragControls, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { BrandEmblem, BrandLockup } from "@/components/common/BrandEmblem";
import { STUDIO_ROUTES } from "@/lib/seoRoutes";
import {
  Activity,
  ArrowRight,
  BookMarked,
  BookOpen,
  CalendarDays,
  ChevronUp,
  Coins,
  Compass,
  Home,
  Fingerprint,
  Gem,
  GitBranch,
  HeartHandshake,
  HelpCircle,
  LayoutGrid,
  Layers,
  Moon,
  Orbit,
  PenTool,
  Scale,
  ScrollText,
  Search,
  Sparkles,
  Sun,
  TrendingUp,
  UserCheck,
  Wand2,
  X,
} from "lucide-react";

import type { TabKey } from "@/lib/types";
export type { TabKey };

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
 * Six-Layer Information Architecture aligned with GENSHU Brand Philosophy:
 * Layer 01: 天賦總覽・十脈映照
 * Layer 02: 東方五脈・原典精算
 * Layer 03: 西方五脈・星曆覺察
 * Layer 04: 即時占決・東西卜筮
 * Layer 05: 行運合盤・奇門風水
 * Layer 06: 命理小工具・開運造物
 */
export const NAV_GROUPS: NavGroupConfig[] = [
  {
    id: "manual",
    code: "01",
    group: "個人總覽・快速看懂",
    subtitle: "性格、年度節奏、東西對照",
    items: [
      {
        key: "overview",
        label: "原廠總論",
        shortLabel: "總論",
        desc: "天賦、年度節奏與個人長信",
        icon: ScrollText,
      },
      {
        key: "cross",
        label: "東西論證",
        shortLabel: "論證",
        desc: "東方與西方並排，看一致與分歧",
        icon: Scale,
      },
      {
        key: "personal",
        label: "人生專論",
        shortLabel: "專論",
        desc: "性格、職涯、財富、感情、健康、貴人",
        icon: UserCheck,
      },
      {
        key: "living-chart",
        label: "活盤實驗室",
        shortLabel: "活盤",
        desc: "記錄日常狀態，看節奏變化",
        icon: Activity,
      },
    ],
  },
  {
    id: "east",
    code: "02",
    group: "東方命理・經典排盤",
    subtitle: "依出生地校準，古籍翻白話",
    items: [
      {
        key: "bazi",
        label: "八字姓名",
        shortLabel: "八字",
        desc: "八字排盤、五行喜忌、白話詳批",
        icon: BookOpen,
      },
      {
        key: "ziwei",
        label: "紫微斗數",
        shortLabel: "紫微",
        desc: "十二宮、流年重點、白話解析",
        icon: Layers,
      },
      {
        key: "iching",
        label: "易經六爻",
        shortLabel: "易經",
        desc: "64 卦白話占卜、梅花易數",
        icon: Compass,
      },
    ],
  },
  {
    id: "west",
    code: "03",
    group: "西方占星・能量探索",
    subtitle: "星盤、人類圖、生命之樹",
    items: [
      {
        key: "natal",
        label: "西洋星盤",
        shortLabel: "星盤",
        desc: "星盤、水逆提醒、適合的城市",
        icon: Orbit,
      },
      {
        key: "humandesign",
        label: "人類圖",
        shortLabel: "人類圖",
        desc: "你的類型、決策方式、省力節奏",
        icon: Fingerprint,
      },
      {
        key: "kabbalah",
        label: "生命之樹",
        shortLabel: "卡巴拉",
        desc: "生命之樹、十個能量節點",
        icon: GitBranch,
      },
    ],
  },
  {
    id: "oracle",
    code: "04",
    group: "當下占卜・釐清抉擇",
    subtitle: "免填生日，抽牌或起卦",
    items: [
      {
        key: "tarot",
        label: "偉特塔羅",
        shortLabel: "塔羅",
        desc: "免生日抽牌，附行動建議",
        icon: Wand2,
      },
      {
        key: "runes",
        label: "盧恩符文",
        shortLabel: "盧恩",
        desc: "24 枚盧恩符文占卜",
        icon: Sparkles,
      },
      {
        key: "liuyao",
        label: "六爻占決",
        shortLabel: "六爻",
        desc: "起卦看走向與下一步",
        icon: Coins,
      },
    ],
  },
  {
    id: "practice",
    code: "05",
    group: "運勢曲線・合盤與空間",
    subtitle: "45 年起伏、好日子、合盤、方位",
    items: [
      {
        key: "kline",
        label: "運勢 K 線",
        shortLabel: "K線",
        desc: "未來 45 年運勢起伏",
        icon: TrendingUp,
      },
      {
        key: "timing",
        label: "專屬擇吉",
        shortLabel: "擇吉",
        desc: "依你的命盤挑 7～14 天好日子",
        icon: CalendarDays,
      },
      {
        key: "compat",
        label: "雙人合盤",
        shortLabel: "合盤",
        desc: "三個視角看兩人相處",
        icon: HeartHandshake,
      },
      {
        key: "tools",
        label: "奇門風水",
        shortLabel: "奇門風水",
        desc: "居家與出行方位參考",
        icon: Compass,
      },
    ],
  },
  {
    id: "atelier",
    code: "06",
    group: "生活美學・實用工具",
    subtitle: "水晶、桌布、命名",
    items: [
      {
        key: "crystal",
        label: "開運水晶",
        shortLabel: "水晶",
        desc: "依五行喜忌挑水晶配色",
        icon: Gem,
      },
      {
        key: "bindrune",
        label: "符印鎖屏",
        shortLabel: "符印",
        desc: "專屬符印手機桌布",
        icon: Wand2,
      },
      {
        key: "naming",
        label: "命名工坊",
        shortLabel: "命名",
        desc: "新生兒、改名與公司取名",
        icon: PenTool,
      },
    ],
  },
];

export const DESKTOP_TABS: NavItemConfig[] = NAV_GROUPS.flatMap((g) => g.items);

const TAB_ITEM_MAP: Record<TabKey, NavItemConfig> = Object.fromEntries(
  DESKTOP_TABS.map((item) => [item.key, item])
) as Record<TabKey, NavItemConfig>;

export function findNavGroupByTab(tab: TabKey): NavGroupConfig {
  return NAV_GROUPS.find((g) => g.items.some((i) => i.key === tab)) || NAV_GROUPS[0];
}

type MobileDrawerId = "manual" | "east" | "west" | "all";

interface DrawerSection {
  code: string;
  title: string;
  subtitle: string;
  keys: TabKey[];
}

interface MobileDockSlot {
  id: Exclude<MobileDrawerId, "all">;
  shortLabel: string;
  title: string;
  subtitle: string;
  matchKeys: TabKey[];
  icon: React.ComponentType<{ className?: string }>;
  sections: DrawerSection[];
}

const MOBILE_PRIMARY_TABS: MobileDockSlot[] = [
  {
    id: "manual",
    shortLabel: "總覽",
    title: "原廠總覽・論證行運",
    subtitle: "總論、論證、大運、擇吉、合盤",
    matchKeys: ["overview", "cross", "personal", "living-chart", "kline", "timing", "compat"],
    icon: ScrollText,
    sections: [
      {
        code: "01",
        title: "天賦總覽・十脈映照",
        subtitle: "總論 × 論證 × 活盤",
        keys: ["overview", "cross", "personal", "living-chart"],
      },
      {
        code: "05",
        title: "行運趨勢・擇吉與合盤",
        subtitle: "大運 × 吉日 × 合盤",
        keys: ["kline", "timing", "compat"],
      },
    ],
  },
  {
    id: "east",
    shortLabel: "東方",
    title: "東方五脈・原典與占決",
    subtitle: "古籍、六爻、奇門風水",
    matchKeys: ["bazi", "ziwei", "iching", "liuyao", "tools"],
    icon: BookOpen,
    sections: [
      {
        code: "02",
        title: "東方五脈・原典精算",
        subtitle: "真太陽時 × 古籍",
        keys: ["bazi", "ziwei", "iching"],
      },
      {
        code: "04–06",
        title: "東方占決・空間與命名",
        subtitle: "六爻 × 奇門 × 取名",
        keys: ["liuyao", "tools", "naming"],
      },
    ],
  },
  {
    id: "west",
    shortLabel: "西方",
    title: "西方五脈・星曆與能量",
    subtitle: "星盤、人類圖、卡巴拉、塔羅、盧恩",
    matchKeys: ["natal", "humandesign", "kabbalah", "tarot", "runes"],
    icon: Orbit,
    sections: [
      {
        code: "03",
        title: "西方五脈・星曆覺察",
        subtitle: "星盤 × 人類圖",
        keys: ["natal", "humandesign", "kabbalah"],
      },
      {
        code: "04–06",
        title: "西方占決・符印與水晶",
        subtitle: "塔羅 × 盧恩 × 水晶符印",
        keys: ["tarot", "runes", "crystal", "bindrune"],
      },
    ],
  },
];

/** Strictly disjoint ownership for the 5th dock slot (Layer 06: 命理小工具・開運造物) so ONLY ONE dock tab ever lights up */
const DRAWER_MATCH_KEYS: TabKey[] = ["crystal", "bindrune", "naming"];

export function MobileBottomNav({
  activeTab,
  onChange,
  onOpenCommandPalette,
  onOpenTour,
  onOpenGlossary,
  onToggleTheme,
  isYin = false,
}: {
  activeTab: TabKey | "home";
  onChange: (tab: TabKey) => void;
  onOpenCommandPalette?: () => void;
  onOpenTour?: () => void;
  onOpenGlossary?: () => void;
  onToggleTheme?: () => void;
  isYin?: boolean;
}) {
  const [openDrawer, setOpenDrawer] = useState<MobileDrawerId | null>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const drawerScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);
  const isAllDrawerOpen = openDrawer === "all";
  const dragControls = useDragControls();
  const sheetY = useMotionValue(0);
  const backdropOpacity = useTransform(sheetY, [0, 320], [1, 0]);
  const isHomeRoute = activeTab === "home";
  const activeDockId: MobileDrawerId | "home" =
    openDrawer ??
    (isHomeRoute
      ? "home"
      : MOBILE_PRIMARY_TABS.find((t) => t.matchKeys.includes(activeTab))?.id ??
        (DRAWER_MATCH_KEYS.includes(activeTab) ? "all" : "all"));
  const isMoreActive = activeDockId === "all";

  useEffect(() => {
    if (!openDrawer) return;
    sheetY.set(0);
    if (drawerScrollRef.current) {
      drawerScrollRef.current.scrollTop = 0;
    }
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDrawer(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openDrawer]);

  const hapticTap = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(8);
      } catch {
        // ignore vibration errors
      }
    }
  };

  const navigateTo = (tab: TabKey) => {
    hapticTap();
    setOpenDrawer(null);
    onChange(tab);
    scrollPageToTop();
  };

  const toggleDrawer = (id: MobileDrawerId) => {
    hapticTap();
    setOpenDrawer((cur) => (cur === id ? null : id));
  };

  const dismissSheetWithPhysics = () => {
    hapticTap();
    animate(sheetY, 420, {
      type: "spring",
      stiffness: 420,
      damping: 38,
      onComplete: () => {
        setOpenDrawer(null);
        sheetY.set(0);
      },
    });
  };

  const handleSheetDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 92 || info.velocity.y > 420) {
      dismissSheetWithPhysics();
    } else {
      animate(sheetY, 0, { type: "spring", stiffness: 460, damping: 36 });
    }
  };

  const runQuickAction = (fn?: () => void) => {
    setOpenDrawer(null);
    fn?.();
  };

  const activeSlot =
    openDrawer && openDrawer !== "all"
      ? MOBILE_PRIMARY_TABS.find((t) => t.id === openDrawer) || null
      : null;

  const renderDrawerCard = (item: NavItemConfig) => {
    const Icon = item.icon;
    const active = activeTab === item.key;
    return (
      <button
        key={item.key}
        type="button"
        onClick={() => navigateTo(item.key)}
        className={`relative text-left rounded-[3px] p-2.5 border transition-colors cursor-pointer touch-manipulation btn-tactile flex items-start gap-2 min-h-[56px] ${
          active
            ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/50 shadow-[inset_3px_0_0_var(--accent-brand)]"
            : "surface-elevated hover:border-[var(--border-strong)]"
        }`}
      >
        <span
          className={`w-8 h-8 rounded-[4px] flex items-center justify-center shrink-0 mt-0.5 ${
            active
              ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
              : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
          }`}
        >
          <Icon className="w-4 h-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <span
              className={`font-serif-editorial text-[12.5px] font-bold leading-snug tracking-wide truncate ${
                active ? "tone-brand" : "text-[var(--text-main)]"
              }`}
            >
              {item.label}
            </span>
            {active && (
              <span className="text-[11.5px] px-1.5 py-0.5 rounded pill-brand font-bold shrink-0">
                閱覽中
              </span>
            )}
          </div>
          <div className="text-[11.5px] text-[var(--text-muted)] leading-snug line-clamp-1 mt-0.5">
            {item.desc}
          </div>
        </div>
      </button>
    );
  };

  const dockContent = (
    <>
      {/* Native App-Style GENSHU Bottom-Sheet Sub-Navigation Drawer (Vaul-Inspired Physics Swipe-to-Dismiss) */}
      {openDrawer && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end no-print select-none overscroll-contain">
          <m.div
            onClick={() => setOpenDrawer(null)}
            style={{ opacity: backdropOpacity }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-black/52 backdrop-blur-[2px] overscroll-contain"
            aria-hidden="true"
          />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={activeSlot ? `${activeSlot.title} 次級導覽` : "GENSHU · 玄樞六層全站導覽"}
            style={{ y: sheetY }}
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 420 }}
            dragElastic={{ top: 0.04, bottom: 0.25 }}
            onDragEnd={handleSheetDragEnd}
            className="relative z-10 max-h-[82dvh] rounded-t-[3px] bg-[var(--bg-card)] border-t border-[var(--border-strong)] flex flex-col overflow-hidden pb-[max(1rem,env(safe-area-inset-bottom))] animate-modal-spring overscroll-contain will-change-transform"
          >
            {/* Signature Celadon-Gold Top Hairline */}
            <div className="header-brand-hairline w-full shrink-0" />

            {/* Drag Handle & Sheet Masthead (Touch-Action-None Drag Zone) */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="pt-2.5 pb-3 px-4 border-b border-[var(--border-subtle)] flex flex-col items-center touch-none cursor-grab active:cursor-grabbing"
            >
              <span className="w-10 h-1 rounded-full bg-[var(--border-strong)]/85 mb-3" />
              <div className="w-full flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {activeSlot ? (
                    <>
                      <BrandEmblem size={30} variant="seal" />
                      <div className="min-w-0">
                        <h3 className="font-serif-editorial font-bold text-[15px] tracking-[0.12em] text-[var(--text-main)] leading-none truncate">
                          {activeSlot.title}
                        </h3>
                        <p className="text-[11.5px] text-[var(--text-muted)] mt-1 truncate">
                          {activeSlot.subtitle}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="min-w-0">
                      <BrandLockup size="md" variant="seal" />
                      <p className="text-[11.5px] text-[var(--text-muted)] mt-1 truncate">
                        {"全部功能"}
                      </p>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setOpenDrawer(null)}
                  className="w-11 h-11 rounded-[3px] reading-well flex items-center justify-center cursor-pointer touch-manipulation active:scale-95 text-[var(--text-main)] shrink-0"
                  aria-label="關閉導覽選單"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              ref={drawerScrollRef}
              className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-3.5 overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]"
            >
              {/* Thumb-Zone Global Search & Quick Navigation Row (360px-safe layout) */}
              <div className="space-y-2">
                {onOpenCommandPalette && (
                  <button
                    type="button"
                    onClick={() => runQuickAction(onOpenCommandPalette)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[3px] reading-well border border-[var(--border-subtle)] flex items-center gap-2 text-xs text-[var(--text-muted)] cursor-pointer touch-manipulation btn-tactile"
                  >
                    <Search className="w-4 h-4 tone-brand shrink-0" />
                    <span className="truncate">搜尋功能</span>
                  </button>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  {!isHomeRoute && (
                    <Link
                      href="/home"
                      onClick={() => setOpenDrawer(null)}
                      className="flex-1 min-w-[96px] min-h-[44px] px-3 py-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text-main)] touch-manipulation btn-tactile"
                    >
                      <Home className="w-3.5 h-3.5 tone-gold shrink-0" />
                      <span>APP 首頁</span>
                    </Link>
                  )}
                  <Link
                    href="/"
                    onClick={() => setOpenDrawer(null)}
                    className="flex-1 min-w-[84px] min-h-[44px] px-3 py-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] inline-flex items-center justify-center text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] touch-manipulation btn-tactile"
                  >
                    產品介紹
                  </Link>
                  <Link
                    href="/brand"
                    onClick={() => setOpenDrawer(null)}
                    className="flex-1 min-w-[84px] min-h-[44px] px-3 py-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] inline-flex items-center justify-center text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] touch-manipulation btn-tactile"
                  >
                    品牌介紹
                  </Link>
                </div>
              </div>
              {activeSlot ? (
                <>
                  {activeSlot.sections.map((sec) => (
                    <div key={sec.title} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2 px-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11.5px] font-display-latin font-bold tracking-[0.12em] tone-gold">
                            {sec.code}
                          </span>
                          <span className="font-serif-editorial text-xs font-bold tracking-[0.08em] text-[var(--text-main)]">
                            {sec.title}
                          </span>
                        </div>
                        <span className="text-[11.5px] text-[var(--text-muted)] truncate">
                          {sec.subtitle}
                        </span>
                      </div>
                      <div className="menu-grid grid grid-cols-2 gap-2">
                        {sec.keys.map((k) => renderDrawerCard(TAB_ITEM_MAP[k]))}
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => setOpenDrawer("all")}
                    className="w-full py-2.5 px-3.5 rounded-[3px] surface-elevated border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] flex items-center justify-between cursor-pointer touch-manipulation active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LayoutGrid className="w-3.5 h-3.5 tone-gold" />
                      瀏覽全部功能
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </button>
                </>
              ) : (
                <>
                  {/* Quick Utility Bar (auto-fits 1 to 3 available actions without orphan columns) */}
                  {(onOpenTour || onOpenGlossary || onToggleTheme) && (
                    <div className="flex items-stretch gap-1.5">
                      {onOpenTour && (
                        <button
                          type="button"
                          onClick={() => runQuickAction(onOpenTour)}
                          className="flex-1 reading-well min-h-[54px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 text-[11.5px] font-semibold text-[var(--text-main)] cursor-pointer touch-manipulation active:scale-95"
                        >
                          <HelpCircle className="w-4 h-4 tone-brand" />
                          <span>新手導覽</span>
                        </button>
                      )}
                      {onOpenGlossary && (
                        <button
                          type="button"
                          onClick={() => runQuickAction(onOpenGlossary)}
                          className="flex-1 reading-well min-h-[54px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 text-[11.5px] font-semibold text-[var(--text-main)] cursor-pointer touch-manipulation active:scale-95"
                        >
                          <BookMarked className="w-4 h-4 tone-gold" />
                          <span>典籍百科</span>
                        </button>
                      )}
                      {onToggleTheme && (
                        <button
                          type="button"
                          onClick={() => runQuickAction(onToggleTheme)}
                          className="flex-1 reading-well min-h-[54px] py-2.5 px-2 flex flex-col items-center justify-center gap-1 text-[11.5px] font-semibold text-[var(--text-main)] cursor-pointer touch-manipulation active:scale-95"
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
                          <span className="text-[11.5px] font-display-latin font-bold tracking-[0.12em] tone-gold">
                            {grp.code}
                          </span>
                          <span className="font-serif-editorial text-xs font-bold tracking-[0.08em] text-[var(--text-main)]">
                            {grp.group}
                          </span>
                        </div>
                        <span className="text-[11.5px] text-[var(--text-muted)] truncate">
                          {grp.subtitle}
                        </span>
                      </div>
                      <div className="menu-grid grid grid-cols-2 gap-2">
                        {grp.items.map((item) => renderDrawerCard(item))}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </m.div>
        </div>
      )}

      {/* Bespoke 5-Column Song Archival Bottom Dock — ALL 5 Slots Open Sub-Navigation Drawers */}
      <nav
        aria-label="手機底部導覽列"
        className="md:hidden fixed left-[max(0.625rem,env(safe-area-inset-left))] right-[max(0.625rem,env(safe-area-inset-right))] bottom-[calc(0.5rem+env(safe-area-inset-bottom))] z-40 rounded-[3px] mobile-dock-glass no-print select-none"
      >
        <div className="grid grid-cols-5 gap-1 px-1.5 py-1">
          {/* 1st Slot: Unified APP Home (/home) across both APP & Standard Studio */}
          <Link
            href="/home"
            onClick={() => {
              hapticTap();
              setOpenDrawer(null);
            }}
            aria-current={activeDockId === "home" ? "page" : undefined}
            className={`relative flex flex-col items-center justify-center min-h-[52px] py-1 rounded-[3px] gap-1 transition-colors cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] active:scale-95 ${
              activeDockId === "home" ? "tone-brand font-bold" : "text-[var(--text-muted)]"
            }`}
          >
            {activeDockId === "home" && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-0.5 rounded-[3px] bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-brand)]"
                />
              </>
            )}
            <span className="relative z-10 flex items-center justify-center">
              <Home
                className={`w-[19px] h-[19px] transition-transform ${
                  activeDockId === "home" ? "scale-105" : ""
                }`}
              />
            </span>
            <span className="relative z-10 font-serif-editorial text-[11.5px] leading-none tracking-[0.06em]">
              首頁
            </span>
          </Link>

          {MOBILE_PRIMARY_TABS.map(({ id, shortLabel, icon: Icon }) => {
            const isThisDrawerOpen = openDrawer === id;
            const active = activeDockId === id;
            return (
              <button
                key={id}
                type="button"
                aria-expanded={isThisDrawerOpen}
                aria-haspopup="dialog"
                onClick={() => toggleDrawer(id)}
                className={`relative flex flex-col items-center justify-center min-h-[52px] py-1 rounded-[3px] gap-1 transition-colors cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] active:scale-95 ${
                  active ? "tone-brand font-bold" : "text-[var(--text-muted)]"
                }`}
              >
                {active && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0.5 rounded-[3px] bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/25"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-brand)]"
                    />
                  </>
                )}
                <span className="relative z-10 flex items-center justify-center">
                  <Icon
                    className={`w-[19px] h-[19px] transition-transform ${
                      active ? "scale-105" : ""
                    }`}
                  />
                  {isThisDrawerOpen && (
                    <ChevronUp className="w-2.5 h-2.5 absolute -top-1.5 -right-2.5 tone-brand" />
                  )}
                </span>
                <span className="relative z-10 font-serif-editorial text-[11.5px] leading-none tracking-[0.06em]">
                  {shortLabel}
                </span>
              </button>
            );
          })}

          {/* 5th Slot: Full 6-Layer Archival Drawer Trigger */}
          <button
            type="button"
            aria-expanded={isAllDrawerOpen}
            aria-haspopup="dialog"
            onClick={() => toggleDrawer("all")}
            className={`relative flex flex-col items-center justify-center min-h-[52px] py-1 rounded-[3px] gap-1 transition-colors cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] active:scale-95 ${
              isMoreActive ? "tone-brand font-bold" : "text-[var(--text-muted)]"
            }`}
          >
            {isMoreActive && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-0.5 rounded-[3px] bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 w-6 h-[2.5px] rounded-full bg-[var(--accent-brand)]"
                />
              </>
            )}
            <span className="relative z-10 flex items-center justify-center">
              <LayoutGrid className="w-[19px] h-[19px]" />
              {isAllDrawerOpen && (
                <ChevronUp className="w-2.5 h-2.5 absolute -top-1.5 -right-2.5 tone-brand" />
              )}
            </span>
            <span className="relative z-10 font-serif-editorial text-[11.5px] leading-none tracking-[0.06em]">
              全部功能
            </span>
          </button>
        </div>
      </nav>
    </>
  );

  return portalTarget ? createPortal(dockContent, portalTarget) : dockContent;
}
