"use client";

import React from "react";
import {
  EIGHT_TRIGRAMS_DB,
  type BaguaKey,
  type SixLineSlot,
} from "@/lib/data/iching64Hexagrams";
import type { HexagramFinderMode } from "@/components/panels/iching/IchingStudioShared";
import {
  ArrowLeftRight,
  BookOpen,
  ChevronDown,
  Coins,
  HelpCircle,
  Search,
  X,
} from "lucide-react";

export interface IchingHexagramQueryBarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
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
  onOpenCoinModal: (tab: "coins" | "zhuxi") => void;
  onOpenTenWingsModal: () => void;
  onSwitchToMovingDossier: () => void;
}

export function IchingHexagramQueryBar({
  searchQuery,
  setSearchQuery,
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
  onOpenCoinModal,
  onOpenTenWingsModal,
  onSwitchToMovingDossier,
}: IchingHexagramQueryBarProps) {
  return (
    <div className="surface-card rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2.5">
      {/* Row 1: Prominent Search Input + Section Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[230px]">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="輸入卦名、卦號、關鍵字、384 爻辭（如 潛龍、飛龍在天）或六爻（797686）..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl mingli-field text-[12.5px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              aria-label="清除搜尋"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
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

      {/* Row 2: Compact Collapsible Filter Triggers (Left) & Utility Tools (Right) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[var(--text-muted)] font-semibold mr-0.5">找卦方式：</span>
          {(
            [
              {
                mode: "trigrams" as const,
                label: "上下卦組卦",
                activeCount:
                  (upperQuickFilter !== "all" ? 1 : 0) + (lowerQuickFilter !== "all" ? 1 : 0),
              },
              {
                mode: "sixline" as const,
                label: "六爻陰陽",
                activeCount: hasVisualSixLineFilter ? 1 : 0,
              },
              {
                mode: "palace" as const,
                label: "京房八宮",
                activeCount: palaceFilter !== "all" ? 1 : 0,
              },
            ]
          ).map((item) => {
            const isOpen = finderMode === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                onClick={() => setFinderMode(isOpen ? "none" : item.mode)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  isOpen || item.activeCount > 0
                    ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] text-[var(--accent-brand)]"
                    : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)]"
                }`}
              >
                <span>{item.label}</span>
                {item.activeCount > 0 && (
                  <span className="px-1 rounded-full bg-[var(--accent-brand)] text-white text-[9.5px] leading-tight">
                    {item.activeCount}
                  </span>
                )}
                <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
            );
          })}

          {(upperQuickFilter !== "all" ||
            lowerQuickFilter !== "all" ||
            palaceFilter !== "all" ||
            hasVisualSixLineFilter ||
            sectionFilter !== "all" ||
            searchQuery.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSectionFilter("all");
                setUpperQuickFilter("all");
                setLowerQuickFilter("all");
                setPalaceFilter("all");
                setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
              }}
              className="px-2 py-1 rounded-lg pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
            >
              重設篩選
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onOpenCoinModal("coins")}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg pill-gold font-bold cursor-pointer hover:opacity-90"
            title="使用三枚銅錢模擬起出完整六爻與變爻"
          >
            <Coins className="w-3.5 h-3.5" />
            三錢起卦
          </button>
          <button
            type="button"
            onClick={() => onOpenCoinModal("zhuxi")}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
            title="檢視南宋朱熹《易學啟蒙》0～6 爻變占斷法速查表"
          >
            <HelpCircle className="w-3.5 h-3.5 tone-gold" />
            變爻斷法
          </button>
          <button
            type="button"
            onClick={onOpenTenWingsModal}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
            title="通讀《繫辭上下》《說卦》《序卦》《雜卦》《乾坤文言》十翼原典"
          >
            <BookOpen className="w-3.5 h-3.5 tone-gold" />
            十翼通讀
          </button>
        </div>
      </div>

      {/* Subtle Quick-Example Row (Only when search is empty and no finder drawer is open) */}
      {finderMode === "none" && !searchQuery.trim() && (
        <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--text-muted)] pt-0.5">
          <span>試試搜尋：</span>
          {[
            { label: "潛龍", q: "潛龍", toMoving: false },
            { label: "飛龍在天", q: "飛龍在天", toMoving: false },
            { label: "履霜", q: "履霜", toMoving: false },
            { label: "用九", q: "用九", toMoving: false },
            { label: "797686（含變爻）", q: "797686", toMoving: true },
          ].map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => {
                setSearchQuery(chip.q);
                if (chip.toMoving) onSwitchToMovingDossier();
              }}
              className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-secondary)] cursor-pointer transition-colors"
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {parsedTextSixLines && (
        <div className="flex items-center gap-2 text-[11px]">
          <span className="pill-jade text-[10.5px] px-2 py-0.5 font-mono font-bold">
            已辨識六爻：{parsedTextSixLines.join("")}（初→上）
          </span>
        </div>
      )}

      {/* Collapsible Drawer 1: 2-Click Upper × Lower Trigram Quick Picker */}
      {finderMode === "trigrams" && (
        <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[var(--text-muted)] font-semibold w-16 shrink-0">上卦（外）：</span>
            <button
              type="button"
              onClick={() => setUpperQuickFilter("all")}
              className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                upperQuickFilter === "all"
                  ? "pill-gold"
                  : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              全部
            </button>
            {EIGHT_TRIGRAMS_DB.map((t) => (
              <button
                key={`uq-${t.key}`}
                type="button"
                onClick={() => setUpperQuickFilter(t.key)}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                  upperQuickFilter === t.key
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {t.unicode} {t.key}（{t.nature}）
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[var(--text-muted)] font-semibold w-16 shrink-0">下卦（內）：</span>
            <button
              type="button"
              onClick={() => setLowerQuickFilter("all")}
              className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                lowerQuickFilter === "all"
                  ? "pill-gold"
                  : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              全部
            </button>
            {EIGHT_TRIGRAMS_DB.map((t) => (
              <button
                key={`lq-${t.key}`}
                type="button"
                onClick={() => setLowerQuickFilter(t.key)}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                  lowerQuickFilter === t.key
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {t.unicode} {t.key}（{t.nature}）
              </button>
            ))}

            {(upperQuickFilter !== "all" || lowerQuickFilter !== "all") && (
              <div className="flex items-center gap-1.5 ml-auto">
                {upperQuickFilter !== "all" && lowerQuickFilter !== "all" && (
                  <button
                    type="button"
                    onClick={() => {
                      const u = upperQuickFilter;
                      const l = lowerQuickFilter;
                      setUpperQuickFilter(l);
                      setLowerQuickFilter(u);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                    title="互換上下卦（綜／反對參考）"
                  >
                    <ArrowLeftRight className="w-3 h-3 tone-gold" />
                    上下互換
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setUpperQuickFilter("all");
                    setLowerQuickFilter("all");
                  }}
                  className="px-2 py-0.5 rounded-md pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
                >
                  清除上下卦
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Collapsible Drawer 2: Jing Fang Eight Palaces */}
      {finderMode === "palace" && (
        <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-[var(--text-muted)] font-semibold mr-1">京房八宮：</span>
          <button
            type="button"
            onClick={() => setPalaceFilter("all")}
            className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
              palaceFilter === "all"
                ? "pill-gold"
                : "surface-elevated text-[var(--text-muted)]"
            }`}
          >
            全八宮
          </button>
          {EIGHT_TRIGRAMS_DB.map((t) => (
            <button
              key={`pf-${t.key}`}
              type="button"
              onClick={() => setPalaceFilter(t.key)}
              className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                palaceFilter === t.key
                  ? "btn-imperial"
                  : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {t.unicode} {t.key}宮（{t.element}）
            </button>
          ))}
        </div>
      )}

      {/* Collapsible Drawer 3: 6-Line Binary Pattern Finder */}
      {finderMode === "sixline" && (
        <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="text-[var(--text-muted)]">
              依初爻至上爻陰陽快速篩選符合卦象
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex p-0.5 rounded-md segmented-track text-[10px]">
                <button
                  type="button"
                  onClick={() => setSixLineInputOrder("bottom-to-top")}
                  className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                    sixLineInputOrder === "bottom-to-top"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  輸入：初→上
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
                  輸入：上→初
                </button>
              </div>
              {hasVisualSixLineFilter && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSixLineSlots((prev) =>
                        prev.map((v) => (v === "1" ? "0" : v === "0" ? "1" : "*"))
                      )
                    }
                    className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] text-[10.5px] font-semibold cursor-pointer"
                  >
                    反轉陰陽
                  </button>
                  <button
                    type="button"
                    onClick={() => setSixLineSlots(["*", "*", "*", "*", "*", "*"])}
                    className="px-2 py-0.5 rounded-md pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
                  >
                    清除篩選
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {[
              { idx: 0, label: "初爻", group: "下卦" },
              { idx: 1, label: "二爻", group: "下卦" },
              { idx: 2, label: "三爻", group: "下卦" },
              { idx: 3, label: "四爻", group: "上卦" },
              { idx: 4, label: "五爻", group: "上卦" },
              { idx: 5, label: "上爻", group: "上卦" },
            ].map(({ idx, label, group }) => {
              const val = sixLineSlots[idx];
              return (
                <div
                  key={idx}
                  className={`rounded-lg p-1.5 border ${
                    val !== "*"
                      ? "surface-card border-[var(--accent-gold)]"
                      : "surface-elevated border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[9.5px] text-[var(--text-muted)] mb-1">
                    <span className="font-semibold text-[var(--text-main)]">{label}</span>
                    <span>{group}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-0.5 text-[9.5px]">
                    {(
                      [
                        ["1", "陽"],
                        ["0", "陰"],
                        ["*", "略"],
                      ] as const
                    ).map(([v, txt]) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() =>
                          setSixLineSlots((prev) =>
                            prev.map((cur, i) => (i === idx ? v : cur))
                          )
                        }
                        className={`py-1 rounded font-semibold cursor-pointer ${
                          val === v
                            ? v === "1"
                              ? "pill-gold"
                              : v === "0"
                              ? "pill-cinnabar"
                              : "surface-card text-[var(--text-main)] border border-[var(--border-soft)]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {txt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
