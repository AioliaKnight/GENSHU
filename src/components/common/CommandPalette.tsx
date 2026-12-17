"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookMarked,
  Cloud,
  Command,
  CornerDownLeft,
  HelpCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  SunMoon,
  UserCheck,
  X,
} from "lucide-react";
import { NAV_GROUPS, type TabKey } from "@/components/layout/MobileBottomNav";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { useReadingLens, type ReadingLensMode } from "@/components/common/ReadingLensToggle";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  inkNightMode: boolean;
  onToggleTheme: () => void;
  workspaceMode: "explorer" | "pro";
  onToggleWorkspaceMode: () => void;
  onOpenGlossary: () => void;
  onOpenBirthStudio: () => void;
  onOpenOnboarding: () => void;
  onOpenCloudAccount?: () => void;
}

const TAB_SEARCH_ALIASES: Partial<Record<TabKey, string>> = {
  overview: "首頁 總覽 說明書 雷達 原廠 四幕 劇本 故事 雙視角",
  cross: "交叉驗證 十脈 矛盾 共識 論證 衝突 仲裁 訊號",
  personal: "性格 事業 財富 感情 婚姻 專論 訊號 白話",
  "living-chart": "活盤 心理 向量 貝氏 校準",
  bazi: "八字 四柱 子平 十神 喜用 姓名 康熙",
  ziwei: "紫微 斗數 命宮 四化 飛星 十二宮",
  iching: "易經 六爻 八卦 羅盤 64卦 梅花 大六壬 河洛",
  liuyao: "六爻 京房 納甲 世應 用神 占卜",
  natal: "西洋 星盤 占星 上升 太陽 月亮 行運 吠陀 印度 靈數",
  humandesign: "人類圖 顯示者 生產者 投射者 內在權威 基因天命",
  tarot: "塔羅 抽牌 偉特 牌陣 78張",
  kabbalah: "卡巴拉 生命之樹 72聖名 質點 路徑",
  runes: "北歐 盧恩 符文 24符文",
  timing: "奇門 遁甲 擇日 黃曆 通書 吉日 風水 陽宅 玄空 羅盤",
  compat: "合盤 合婚 雙人 關係 配對 緣分",
  kline: "流年 K線 大運 運勢 趨勢 波段",
  tools: "工具 方位 幸運色 貴人 數字",
  crystal: "水晶 礦石 五行 能量 配戴",
  bindrune: "綁定符文 盧恩 護符 造物",
  naming: "命名 工坊 骰子 隨機 取名 詩經 楚辭 唐詩 宋詞 康熙",
};

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  desc: string;
  keywords: string;
  badge?: string;
  isCurrent?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}

/**
 * Instant Zero-Animation Global Command Palette (⌘K / Ctrl+K)
 * Inspired by pacocoursey/cmdk, Raycast & Emil Kowalski's Design Engineering principles:
 * - Zero entrance delay for high-frequency keyboard invocations (100+ times/day rule)
 * - Full IME-safe keyboard handling (guards isComposing / keyCode 229 for Bopomofo & Cangjie)
 * - Accessible ARIA combobox/listbox semantics + roving active highlight
 */
export function CommandPalette({
  open,
  onClose,
  activeTab,
  onSelectTab,
  inkNightMode,
  onToggleTheme,
  workspaceMode,
  onToggleWorkspaceMode,
  onOpenGlossary,
  onOpenBirthStudio,
  onOpenOnboarding,
  onOpenCloudAccount,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const { lens: readingLens, setLens: setReadingLens } = useReadingLens("both");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const allItems = useMemo<PaletteItem[]>(() => {
    const moduleItems: PaletteItem[] = NAV_GROUPS.flatMap((grp) =>
      grp.items.map((item) => ({
        id: `tab:${item.key}`,
        group: `${grp.code} ${grp.group}`,
        label: item.label,
        desc: item.desc,
        keywords: `${item.label} ${item.shortLabel || ""} ${item.desc} ${grp.group} ${item.key} ${TAB_SEARCH_ALIASES[item.key] || ""}`.toLowerCase(),
        badge: item.key === activeTab ? "目前所在" : grp.code,
        isCurrent: item.key === activeTab,
        icon: item.icon,
        onSelect: () => {
          onSelectTab(item.key);
          onClose();
        },
      }))
    );

    const actionItems: PaletteItem[] = [
      {
        id: "action:theme",
        group: "快捷指令・工作台操作",
        label: inkNightMode ? "切換至 陽・汝窯素宣（日間和紙主題）" : "切換至 陰・松煙墨硯（深墨護眼主題）",
        desc: "零殘影即時切換全站陰陽太極色彩系統",
        keywords: "主題 深色 淺色 護眼 夜間 日間 太極 theme dark light".toLowerCase(),
        badge: inkNightMode ? "目前：陰" : "目前：陽",
        icon: SunMoon,
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "action:glossary",
        group: "快捷指令・工作台操作",
        label: "開啟十脈典籍百科與名詞辭典",
        desc: `即時檢索 ${KB_MANIFEST.dbFileCount} 座原典資料庫與白話術語對照（快捷鍵 ⌘/）`,
        keywords: "典籍 百科 辭典 名詞 術語 資料庫 glossary ⌘/".toLowerCase(),
        badge: "⌘/",
        icon: BookMarked,
        onSelect: () => {
          onClose();
          onOpenGlossary();
        },
      },
      ...(onOpenCloudAccount
        ? [
            {
              id: "action:cloud-account",
              group: "快捷指令・工作台操作",
              label: "Google 帳號登入與資料備份還原中心",
              desc: "使用個人 Google Drive 隱藏空間備份與還原命盤，或匯出離線備份檔",
              keywords: "google 帳號 登入 雲端 備份 還原 匯出 匯入 account cloud backup restore".toLowerCase(),
              badge: "雲端 / 本機",
              icon: Cloud,
              onSelect: () => {
                onClose();
                onOpenCloudAccount();
              },
            },
          ]
        : []),
      {
        id: "action:birth",
        group: "快捷指令・工作台操作",
        label: "編輯生辰八字與命造收藏庫",
        desc: "修改出生年月日時、真太陽時出生地或切換已收藏命造",
        keywords: "生辰 八字 出生 時間 收藏 命造 profile birth".toLowerCase(),
        icon: UserCheck,
        onSelect: () => {
          onClose();
          onOpenBirthStudio();
        },
      },
      {
        id: "action:reading-lens",
        group: "快捷指令・工作台操作",
        label:
          readingLens === "narrative"
            ? "閱讀視角：切換至「專業訊號視角」"
            : readingLens === "pro"
            ? "閱讀視角：切換至「雙軌完整視角」"
            : "閱讀視角：切換至「大眾白話故事視角」",
        desc: "即時切換跨頁雙軌閱讀模式（白話故事／專業訊號遙測／雙軌完整）",
        keywords: "視角 白話 故事 專業 訊號 雙軌 閱讀 lens narrative pro".toLowerCase(),
        badge:
          readingLens === "narrative"
            ? "目前：白話"
            : readingLens === "pro"
            ? "目前：訊號"
            : "目前：雙軌",
        icon: Sparkles,
        onSelect: () => {
          const next: ReadingLensMode =
            readingLens === "both" ? "narrative" : readingLens === "narrative" ? "pro" : "both";
          setReadingLens(next);
          onClose();
        },
      },
      {
        id: "action:mode",
        group: "快捷指令・工作台操作",
        label: workspaceMode === "pro" ? "切換至「大眾白話探索模式」" : "切換至「專業命理師工作台」",
        desc: workspaceMode === "pro" ? "精簡工具列，聚焦直覺閱讀體驗" : "開啟顧問報告匯出、自訂署名與論命備註",
        keywords: "模式 專業 命理師 白話 工作台 pro explorer".toLowerCase(),
        badge: workspaceMode === "pro" ? "目前：專業" : "目前：白話",
        icon: SlidersHorizontal,
        onSelect: () => {
          onToggleWorkspaceMode();
          onClose();
        },
      },
      {
        id: "action:onboarding",
        group: "快捷指令・工作台操作",
        label: "開啟 1 分鐘新手互動導覽",
        desc: "依感情、事業、轉職或命名情境快速對應最適專館",
        keywords: "新手 導覽 教學 場景 怎麼用 onboarding guide".toLowerCase(),
        icon: HelpCircle,
        onSelect: () => {
          onClose();
          onOpenOnboarding();
        },
      },
    ];

    return [...actionItems, ...moduleItems];
  }, [
    activeTab,
    inkNightMode,
    workspaceMode,
    readingLens,
    setReadingLens,
    onSelectTab,
    onToggleTheme,
    onToggleWorkspaceMode,
    onOpenGlossary,
    onOpenBirthStudio,
    onOpenOnboarding,
    onClose,
  ]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems.filter((item) => tokens.every((tk) => item.keywords.includes(tk)));
  }, [allItems, query]);

  // Group filtered results while preserving flat keyboard index
  const groupedSections = useMemo(() => {
    const map = new Map<string, { item: PaletteItem; flatIndex: number }[]>();
    filteredItems.forEach((item, idx) => {
      const list = map.get(item.group) || [];
      list.push({ item, flatIndex: idx });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filteredItems]);

  // Save/restore focus and lock background scroll
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus search input synchronously for instant keyboard typing (desktop only to avoid mobile keyboard jump)
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  // Reset active index when query narrows results
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep highlighted row smoothly visible during arrow-key traversal
  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector<HTMLElement>(`[data-palette-idx="${activeIndex}"]`);
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // IME-safe guard (nextlevelbuilder/ui-ux-pro-max-skill): never hijack Enter/Esc during Bopomofo/Cangjie composition
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;

    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredItems[activeIndex];
      if (target) target.onSelect();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center pt-[8vh] sm:pt-[12vh] px-3 sm:px-4 bg-black/55 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label="全域快速跳轉與指令面板"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="w-full max-w-xl rounded-2xl bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-strong)] overflow-hidden flex flex-col max-h-[78dvh] overscroll-contain">
        {/* Signature Song Ru-Celadon to Tea-Gold Glaze Hairline */}
        <div className="header-brand-hairline w-full shrink-0" aria-hidden="true" />

        {/* Search Combobox Header */}
        <div className="song-dialog-header px-3.5 py-3 border-b border-[var(--accent-gold)]/20 flex items-center gap-2.5 shrink-0">
          <Search className="w-4 h-4 tone-brand shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="genshu-command-listbox"
            aria-activedescendant={
              filteredItems[activeIndex] ? `cmd-opt-${filteredItems[activeIndex].id}` : undefined
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="輸入專館或指令，如：骰子取名、八卦羅盤、紫微、塔羅、切換深色..."
            className="flex-1 bg-transparent text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none min-w-0"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="清除搜尋字詞"
              className="w-8 h-8 rounded-lg hover:bg-[var(--bg-card-elevated)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉快速跳轉面板"
            className="min-h-[34px] px-2.5 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
          >
            Esc
          </button>
        </div>

        {/* Scrollable Results Listbox */}
        <div
          ref={listRef}
          id="genshu-command-listbox"
          role="listbox"
          className="overflow-y-auto flex-1 p-2 space-y-3 overscroll-contain"
        >
          {groupedSections.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-2">
              <div className="flex justify-center">
                <BrandEmblem size={34} variant="outline" className="opacity-80" />
              </div>
              <div className="text-sm font-semibold text-[var(--text-main)]">
                查無符合「{query}」的專館或快捷指令
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                試試輸入「八字」「紫微」「易經」「骰子」「塔羅」「合盤」「K線」或「主題」。
              </p>
            </div>
          ) : (
            groupedSections.map(([groupTitle, entries]) => (
              <div key={groupTitle} className="space-y-1">
                <div className="px-2.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  {groupTitle}
                </div>
                {entries.map(({ item, flatIndex }) => {
                  const Icon = item.icon;
                  const isActive = flatIndex === activeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`cmd-opt-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-palette-idx={flatIndex}
                      onMouseEnter={() => setActiveIndex(flatIndex)}
                      onClick={item.onSelect}
                      className={`w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between gap-2.5 text-left cursor-pointer touch-manipulation btn-tactile ${
                        isActive
                          ? "surface-elevated border border-[var(--accent-brand)]/65 text-[var(--text-main)]"
                          : "border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-card-elevated)]/60"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isActive ? "btn-imperial" : "surface-elevated border border-[var(--border-subtle)] tone-brand"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-[13px] font-bold text-[var(--text-main)] truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.badge && (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${
                              item.isCurrent ? "pill-jade" : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {isActive && <ArrowRight className="w-3.5 h-3.5 tone-brand" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Keyboard Legend Footer */}
        <div className="hidden sm:flex items-center justify-between px-4 py-2 border-t border-[var(--border-subtle)] surface-elevated/60 text-[11px] text-[var(--text-muted)] shrink-0">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] font-mono text-[10px]">↑↓</kbd>
              移動
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] font-mono text-[10px]">
                <CornerDownLeft className="w-2.5 h-2.5 inline" />
              </kbd>
              跳轉／執行
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] font-mono text-[10px]">⌘/</kbd>
              典籍百科
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px]">
            <Command className="w-3 h-3" />
            共 {filteredItems.length} 項
          </span>
        </div>
      </div>
    </div>
  );
}
