"use client";

import React, { useState } from "react";
import {
  EIGHT_TRIGRAMS_DB,
  getHexagramByTrigrams,
  TRIGRAM_BY_KEY,
  type BaguaKey,
  type HexagramClassicEntry,
  type SixLineSlot,
} from "@/lib/data/iching64Hexagrams";
import {
  BaguaCompassSvg,
  type BaguaArrangement,
} from "@/components/panels/iching/BaguaCompassSvg";
import type { HexagramFinderMode } from "@/components/panels/iching/IchingStudioShared";
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Coins,
  Compass,
  HelpCircle,
  Search,
  X,
} from "lucide-react";

export interface IchingHexagramQueryBarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filteredCount: number;
  sectionFilter: "all" | "上經" | "下經";
  setSectionFilter: (sec: "all" | "上經" | "下經") => void;
  finderMode: HexagramFinderMode;
  setFinderMode: (mode: HexagramFinderMode) => void;
  upperQuickFilter: BaguaKey | "all";
  setUpperQuickFilter: (val: BaguaKey | "all") => void;
  lowerQuickFilter: BaguaKey | "all";
  setLowerQuickFilter: (val: BaguaKey | "all") => void;
  palaceFilter: "all" | BaguaKey;
  setPalaceFilter: (val: "all" | BaguaKey) => void;
  sixLineSlots: SixLineSlot[];
  setSixLineSlots: React.Dispatch<React.SetStateAction<SixLineSlot[]>>;
  hasVisualSixLineFilter: boolean;
  sixLineInputOrder: "bottom-to-top" | "top-to-bottom";
  setSixLineInputOrder: (order: "bottom-to-top" | "top-to-bottom") => void;
  parsedTextSixLines: SixLineSlot[] | null;
  // Inline Bagua Compass props (zero tab ping-pong)
  arrangement: BaguaArrangement;
  setArrangement: (next: BaguaArrangement) => void;
  activeHex: HexagramClassicEntry;
  onCompassSetUpper: (key: BaguaKey) => void;
  onCompassSetLower: (key: BaguaKey) => void;
  onCompassSwap: () => void;
  onOpenFullCompassTab: () => void;
  onOpenCoinModal: (tab: "coins" | "zhuxi") => void;
  onOpenTenWingsModal: () => void;
  onSwitchToMovingDossier: () => void;
}

export function IchingHexagramQueryBar({
  searchQuery,
  setSearchQuery,
  filteredCount,
  sectionFilter,
  setSectionFilter,
  finderMode,
  setFinderMode,
  upperQuickFilter,
  setUpperQuickFilter,
  lowerQuickFilter,
  setLowerQuickFilter,
  palaceFilter,
  setPalaceFilter,
  sixLineSlots,
  setSixLineSlots,
  hasVisualSixLineFilter,
  sixLineInputOrder,
  setSixLineInputOrder,
  parsedTextSixLines,
  arrangement,
  setArrangement,
  activeHex,
  onCompassSetUpper,
  onCompassSetLower,
  onCompassSwap,
  onOpenFullCompassTab,
  onOpenCoinModal,
  onOpenTenWingsModal,
  onSwitchToMovingDossier,
}: IchingHexagramQueryBarProps) {
  const [inlineCompassTarget, setInlineCompassTarget] = useState<"upper" | "lower">("upper");

  const hasAnyFilter =
    upperQuickFilter !== "all" ||
    lowerQuickFilter !== "all" ||
    palaceFilter !== "all" ||
    hasVisualSixLineFilter ||
    sectionFilter !== "all" ||
    searchQuery.trim() !== "";

  const resetFilters = () => {
    setSearchQuery("");
    setSectionFilter("all");
    setUpperQuickFilter("all");
    setLowerQuickFilter("all");
    setPalaceFilter("all");
    setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
  };

  const upperEntry = TRIGRAM_BY_KEY[activeHex.upperTrigram];
  const lowerEntry = TRIGRAM_BY_KEY[activeHex.lowerTrigram];

  const handleInlineCompassPick = (key: BaguaKey) => {
    if (inlineCompassTarget === "upper") {
      onCompassSetUpper(key);
      setInlineCompassTarget("lower");
    } else {
      onCompassSetLower(key);
      setInlineCompassTarget("upper");
    }
  };

  return (
    <div className="surface-card rounded-xl p-3 sm:p-4 border border-[var(--border-subtle)] space-y-2.5">
      {/* Row 1: Full-Width iOS-Safe Search Input (16px on mobile) + Section Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜卦名、卦號、384 爻辭（潛龍）或六爻（797686）"
            className="w-full pl-9 pr-20 py-2.5 rounded-xl mingli-field text-base sm:text-[13px]"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <span className="text-xs font-mono px-1.5 py-0.5 rounded-md surface-elevated text-[var(--text-muted)]">
              {filteredCount} 卦
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                aria-label="清除搜尋"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[length:var(--type-meta)] shrink-0 self-start sm:self-auto">
          {(["all", "上經", "下經"] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSectionFilter(sec)}
              className={`px-2.5 py-1.5 rounded-md font-semibold cursor-pointer ${
                sectionFilter === sec
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {sec === "all" ? "全 64 卦" : sec}
            </button>
          ))}
        </div>
      </div>

      {/* Row 2: Full-Visibility Wrapped Action & Finder Bar (Zero Off-Screen Tools) */}
      <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
        <button
          type="button"
          onClick={() => setFinderMode(finderMode === "compass" ? "none" : "compass")}
          className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer transition-colors ${
            finderMode === "compass"
              ? "btn-imperial border-transparent"
              : "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/70 tone-gold hover:border-[var(--accent-gold)]"
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>羅盤組卦</span>
          <ChevronDown
            className={`w-3 h-3 transition-transform ${
              finderMode === "compass" ? "rotate-180" : ""
            }`}
          />
        </button>

        {(
          [
            {
              mode: "trigrams" as const,
              label: "上下卦篩選",
              activeCount:
                (upperQuickFilter !== "all" ? 1 : 0) + (lowerQuickFilter !== "all" ? 1 : 0),
            },
            {
              mode: "sixline" as const,
              label: "六爻查卦",
              activeCount: hasVisualSixLineFilter ? 1 : 0,
            },
          ] as const
        ).map((item) => {
          const isOpen = finderMode === item.mode;
          return (
            <button
              key={item.mode}
              type="button"
              onClick={() => setFinderMode(isOpen ? "none" : item.mode)}
              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-semibold cursor-pointer transition-colors ${
                isOpen || item.activeCount > 0
                  ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] text-[var(--accent-brand)]"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)]"
              }`}
            >
              <span>{item.label}</span>
              {item.activeCount > 0 && (
                <span className="px-1 rounded-full bg-[var(--accent-brand)] text-white text-[length:var(--type-meta)] leading-tight">
                  {item.activeCount}
                </span>
              )}
              <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
          );
        })}

        {hasAnyFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="shrink-0 px-2.5 py-1.5 rounded-lg pill-cinnabar text-[length:var(--type-meta)] font-semibold cursor-pointer"
          >
            重設
          </button>
        )}

        <span className="shrink-0 w-px h-4 bg-[var(--border-subtle)] mx-0.5" aria-hidden="true" />

        <button
          type="button"
          onClick={() => onOpenCoinModal("coins")}
          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg pill-gold font-bold cursor-pointer hover:opacity-90"
        >
          <Coins className="w-3.5 h-3.5" />
          三錢起卦
        </button>
        <button
          type="button"
          onClick={onOpenTenWingsModal}
          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 tone-gold" />
          十翼通讀
        </button>
        <button
          type="button"
          onClick={() => onOpenCoinModal("zhuxi")}
          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5 tone-gold" />
          變爻斷法
        </button>
      </div>

      {/* Quick-Example Chips: Wrapped so all examples stay visible */}
      {finderMode === "none" && !searchQuery.trim() && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <span className="shrink-0">熱搜：</span>
          {[
            { label: "潛龍", q: "潛龍", toMoving: false },
            { label: "飛龍在天", q: "飛龍在天", toMoving: false },
            { label: "履霜", q: "履霜", toMoving: false },
            { label: "地天泰", q: "泰", toMoving: false },
            { label: "797686（含變爻）", q: "797686", toMoving: true },
          ].map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => {
                setSearchQuery(chip.q);
                if (chip.toMoving) onSwitchToMovingDossier();
              }}
              className="shrink-0 px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-secondary)] cursor-pointer transition-colors"
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {parsedTextSixLines && (
        <div className="flex items-center gap-2 text-[length:var(--type-meta)]">
          <span className="pill-jade text-xs px-2 py-0.5 font-mono font-semibold">
            已辨識六爻：{parsedTextSixLines.join("")}（初→上）
          </span>
        </div>
      )}

      {/* Drawer 0: Inline Interactive Bagua Compass Composer (Live-updates 64-Hexagram Dossier below, ZERO tab switching!) */}
      {finderMode === "compass" && (
        <div className="pt-3 border-t border-[var(--border-subtle)]/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 flex flex-col items-center space-y-2">
            <div className="w-full max-w-[260px] mx-auto">
              <BaguaCompassSvg
                arrangement={arrangement}
                selectedTrigram={
                  inlineCompassTarget === "upper"
                    ? activeHex.upperTrigram
                    : activeHex.lowerTrigram
                }
                onSelectTrigram={handleInlineCompassPick}
                highlightUpper={activeHex.upperTrigram}
                highlightLower={activeHex.lowerTrigram}
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--text-main)]">
                兩步直覺組卦：點上卦 → 點下卦，下方詳解即時切換
              </span>
              <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setArrangement("xiantian")}
                  className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                    arrangement === "xiantian" ? "btn-imperial" : "text-[var(--text-muted)]"
                  }`}
                >
                  先天
                </button>
                <button
                  type="button"
                  onClick={() => setArrangement("houtian")}
                  className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                    arrangement === "houtian" ? "btn-imperial" : "text-[var(--text-muted)]"
                  }`}
                >
                  後天
                </button>
              </div>
            </div>

            {/* Interactive Upper × Lower Slots */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setInlineCompassTarget("upper")}
                className={`flex-1 min-w-[115px] px-3 py-2 rounded-xl border text-left cursor-pointer transition-all ${
                  inlineCompassTarget === "upper"
                    ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/40"
                    : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                }`}
              >
                <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                  {inlineCompassTarget === "upper" ? "● 正在選上卦" : "點此改上卦"}
                </div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] mt-0.5">
                  {upperEntry.unicode} {upperEntry.key}・{upperEntry.nature}
                </div>
              </button>

              <button
                type="button"
                onClick={onCompassSwap}
                className="p-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] tone-gold cursor-pointer shrink-0"
                title="上下互換"
                aria-label="上下互換"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setInlineCompassTarget("lower")}
                className={`flex-1 min-w-[115px] px-3 py-2 rounded-xl border text-left cursor-pointer transition-all ${
                  inlineCompassTarget === "lower"
                    ? "bg-[var(--accent-jade-bg)] border-[var(--accent-jade)] ring-1 ring-[var(--accent-jade)]/40"
                    : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-jade)]"
                }`}
              >
                <div className="text-[length:var(--type-meta)] font-semibold tone-jade">
                  {inlineCompassTarget === "lower" ? "● 正在選下卦" : "點此改下卦"}
                </div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] mt-0.5">
                  {lowerEntry.unicode} {lowerEntry.key}・{lowerEntry.nature}
                </div>
              </button>
            </div>

            {/* 8-Trigram Quick-Tap Row (Mirrors Compass for 1-thumb mobile use) */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {EIGHT_TRIGRAMS_DB.map((t) => {
                const isTargetCurrent =
                  (inlineCompassTarget === "upper" && activeHex.upperTrigram === t.key) ||
                  (inlineCompassTarget === "lower" && activeHex.lowerTrigram === t.key);
                const previewHex =
                  inlineCompassTarget === "upper"
                    ? getHexagramByTrigrams(t.key, activeHex.lowerTrigram)
                    : getHexagramByTrigrams(activeHex.upperTrigram, t.key);
                return (
                  <button
                    key={`ic-tri-${t.key}`}
                    type="button"
                    onClick={() => handleInlineCompassPick(t.key)}
                    title={`設為${inlineCompassTarget === "upper" ? "上" : "下"}卦 → ${previewHex.name}`}
                    className={`min-h-[40px] rounded-lg border text-[length:var(--type-meta)] font-semibold flex items-center justify-center gap-0.5 cursor-pointer transition-colors active:scale-[0.97] ${
                      isTargetCurrent
                        ? inlineCompassTarget === "upper"
                          ? "btn-imperial border-transparent"
                          : "pill-jade border-[var(--accent-jade)]"
                        : "surface-elevated border-[var(--border-subtle)]/70 text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                    }`}
                  >
                    <span>{t.unicode}</span>
                    <span>{t.key}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[length:var(--type-meta)]">
              <span className="text-[var(--text-secondary)]">
                目前本卦：
                <strong className="font-serif-editorial text-[var(--text-main)]">
                  {activeHex.unicode} #{String(activeHex.kingWen).padStart(2, "0")}{" "}
                  {activeHex.name}
                </strong>
              </span>
              <button
                type="button"
                onClick={onOpenFullCompassTab}
                className="inline-flex items-center gap-1 font-semibold tone-gold hover:underline cursor-pointer"
              >
                切換完整羅盤與《說卦傳》
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drawer 1: Thumb-Friendly Grid Upper × Lower Trigram Quick Filter */}
      {finderMode === "trigrams" && (
        <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-3 text-[length:var(--type-meta)]">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[var(--text-muted)]">上卦（外境）</span>
              {upperQuickFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => setUpperQuickFilter("all")}
                  className="text-xs tone-cinnabar font-semibold cursor-pointer"
                >
                  清除上卦
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {EIGHT_TRIGRAMS_DB.map((t) => (
                <button
                  key={`uq-${t.key}`}
                  type="button"
                  onClick={() =>
                    setUpperQuickFilter(upperQuickFilter === t.key ? "all" : t.key)
                  }
                  className={`min-h-[40px] px-1.5 py-1 rounded-lg font-bold cursor-pointer border transition-colors ${
                    upperQuickFilter === t.key
                      ? "btn-imperial border-transparent"
                      : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  {t.unicode} {t.key}
                  <span className="text-[length:var(--type-meta)] font-normal opacity-80 ml-0.5">
                    {t.nature}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[var(--text-muted)]">下卦（內在）</span>
              <div className="flex items-center gap-2">
                {upperQuickFilter !== "all" && lowerQuickFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      const u = upperQuickFilter;
                      const l = lowerQuickFilter;
                      setUpperQuickFilter(l);
                      setLowerQuickFilter(u);
                    }}
                    className="inline-flex items-center gap-1 text-xs tone-gold font-semibold cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    上下互換
                  </button>
                )}
                {lowerQuickFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => setLowerQuickFilter("all")}
                    className="text-xs tone-cinnabar font-semibold cursor-pointer"
                  >
                    清除下卦
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {EIGHT_TRIGRAMS_DB.map((t) => (
                <button
                  key={`lq-${t.key}`}
                  type="button"
                  onClick={() =>
                    setLowerQuickFilter(lowerQuickFilter === t.key ? "all" : t.key)
                  }
                  className={`min-h-[40px] px-1.5 py-1 rounded-lg font-bold cursor-pointer border transition-colors ${
                    lowerQuickFilter === t.key
                      ? "pill-jade border-[var(--accent-jade)]"
                      : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  {t.unicode} {t.key}
                  <span className="text-[length:var(--type-meta)] font-normal opacity-80 ml-0.5">
                    {t.nature}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Drawer 3: 6-Line Binary Pattern Finder */}
      {finderMode === "sixline" && (
        <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)]">
            <span className="text-[var(--text-muted)]">
              點按各爻切換「陽／陰／不限」篩選
            </span>
            <div className="flex items-center gap-1.5">
              <div className="inline-flex p-0.5 rounded-md segmented-track text-[length:var(--type-meta)]">
                <button
                  type="button"
                  onClick={() => setSixLineInputOrder("bottom-to-top")}
                  className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                    sixLineInputOrder === "bottom-to-top"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  初→上
                </button>
                <button
                  type="button"
                  onClick={() => setSixLineInputOrder("top-to-bottom")}
                  className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                    sixLineInputOrder === "top-to-bottom"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  上→初
                </button>
              </div>
              {hasVisualSixLineFilter && (
                <button
                  type="button"
                  onClick={() => setSixLineSlots(["*", "*", "*", "*", "*", "*"])}
                  className="px-2 py-0.5 rounded-md pill-cinnabar text-xs font-semibold cursor-pointer"
                >
                  清空六爻
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"].map((lbl, idx) => {
              const slot = sixLineSlots[idx];
              const nextSlot: SixLineSlot = slot === "*" ? "1" : slot === "1" ? "0" : "*";
              return (
                <button
                  key={lbl}
                  type="button"
                  onClick={() =>
                    setSixLineSlots((prev) =>
                      prev.map((v, i) => (i === idx ? nextSlot : v))
                    )
                  }
                  className={`min-h-[44px] rounded-xl border p-1.5 flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                    slot === "1"
                      ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)] tone-gold"
                      : slot === "0"
                      ? "bg-[var(--accent-indigo-bg)] border-[var(--accent-indigo)] tone-indigo"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="text-[length:var(--type-meta)] font-semibold">{lbl}</span>
                  <span className="text-xs font-semibold">
                    {slot === "1" ? "━━ 陽" : slot === "0" ? "━ ━ 陰" : "不限"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
