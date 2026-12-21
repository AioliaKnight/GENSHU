"use client";

import React, { useState } from "react";
import {
  EIGHT_TRIGRAMS_DB,
  type BaguaKey,
  type HexagramClassicEntry,
} from "@/lib/data/iching64Hexagrams";
import type { HexagramYaoCiEntry } from "@/lib/data/iching384YaoCiDB";
import { computeJingFangPalaceMeta } from "@/lib/engines/ichingStructureEngine";
import { ChevronDown, ChevronLeft, ChevronRight, Grid3X3 } from "lucide-react";

export interface IchingHexagramMatrixProps {
  filteredHexagrams: HexagramClassicEntry[];
  matchedYaoByKingWen: Record<number, HexagramYaoCiEntry[]>;
  activeHex: HexagramClassicEntry;
  palaceFilter: "all" | BaguaKey;
  setPalaceFilter: (val: "all" | BaguaKey) => void;
  matrixOrder: "kingwen" | "bagong";
  setMatrixOrder: (order: "kingwen" | "bagong") => void;
  onSelectKingWen: (kingWen: number) => void;
  onOpenHexagramModal: (kingWen: number) => void;
  onResetAllFilters: () => void;
}

export function IchingHexagramMatrix({
  filteredHexagrams,
  matchedYaoByKingWen,
  activeHex,
  palaceFilter,
  setPalaceFilter,
  matrixOrder,
  setMatrixOrder,
  onSelectKingWen,
  onOpenHexagramModal,
  onResetAllFilters,
}: IchingHexagramMatrixProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const hasYaoHits = Object.keys(matchedYaoByKingWen).length > 0;
  // Auto-show compact grid on mobile whenever narrowed down (<= 12, e.g. 1 palace = 8 hexagrams) or YaoCi search hits
  const isMobileListOpen = mobileExpanded || hasYaoHits || filteredHexagrams.length <= 12;

  const currentIdx = filteredHexagrams.findIndex((h) => h.kingWen === activeHex.kingWen);
  const canStep = filteredHexagrams.length > 1;
  const stepHex = (delta: -1 | 1) => {
    if (!canStep) return;
    const base = currentIdx >= 0 ? currentIdx : 0;
    const nextIdx = (base + delta + filteredHexagrams.length) % filteredHexagrams.length;
    onSelectKingWen(filteredHexagrams[nextIdx].kingWen);
  };

  const handlePick = (kw: number) => {
    onSelectKingWen(kw);
    if (mobileExpanded) {
      setMobileExpanded(false);
    }
  };

  return (
    <div className="lg:col-span-4 surface-card rounded-[3px] p-3 sm:p-3.5 border border-[var(--border-subtle)] space-y-2.5">
      {/* Header Row: Title + Count + Order Switch */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/75">
        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5 min-w-0 truncate">
          <Grid3X3 className="w-4 h-4 tone-gold shrink-0" />
          <span className="truncate">
            {matrixOrder === "kingwen" ? "文王 64 卦" : "京房八宮"}
          </span>
          <span className="text-[11.5px] font-sans font-normal text-[var(--text-muted)] shrink-0">
            （{filteredHexagrams.length} 卦）
          </span>
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="inline-flex p-0.5 rounded-[4px] segmented-track gap-0.5 text-xs">
            <button
              type="button"
              onClick={() => setMatrixOrder("kingwen")}
              className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                matrixOrder === "kingwen" ? "btn-imperial" : "text-[var(--text-muted)]"
              }`}
            >
              文王序
            </button>
            <button
              type="button"
              onClick={() => setMatrixOrder("bagong")}
              className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                matrixOrder === "bagong" ? "btn-imperial" : "text-[var(--text-muted)]"
              }`}
            >
              八宮序
            </button>
          </div>
        </div>
      </div>

      {/* 1-Tap 8-Palace Quick Jump Grid (All 8 Palaces Always Visible — Zero Hidden Horizontal Scroll) */}
      <div className="grid grid-cols-5 sm:grid-cols-9 lg:flex lg:flex-wrap items-center gap-1 text-[11.5px]">
        <button
          type="button"
          onClick={() => setPalaceFilter("all")}
          className={`shrink-0 px-2 py-1 rounded-[4px] font-bold cursor-pointer border transition-colors ${
            palaceFilter === "all"
              ? "btn-imperial border-transparent"
              : "surface-elevated border-transparent text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
          }`}
        >
          全64
        </button>
        {EIGHT_TRIGRAMS_DB.map((t) => (
          <button
            key={`pal-pill-${t.key}`}
            type="button"
            onClick={() => setPalaceFilter(palaceFilter === t.key ? "all" : t.key)}
            className={`shrink-0 px-2 py-1 rounded-[4px] font-bold cursor-pointer border transition-colors ${
              palaceFilter === t.key
                ? "btn-imperial border-transparent"
                : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--accent-gold)]"
            }`}
          >
            {t.unicode}
            {t.key}
          </button>
        ))}
      </div>

      {/* Compact Active Hexagram Prev/Next Navigator (Mobile-first above-the-fold control; keeps Dossier immediately visible!) */}
      <div className="flex items-center justify-between gap-1.5 surface-elevated rounded-[3px] p-1.5 border border-[var(--border-subtle)]/80">
        <button
          type="button"
          onClick={() => stepHex(-1)}
          disabled={!canStep}
          className="p-1.5 rounded-[4px] hover:bg-[var(--bg-card)] text-[var(--text-main)] disabled:opacity-35 cursor-pointer transition-colors shrink-0"
          aria-label="上一卦"
          title="上一卦"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="min-w-0 flex-1 flex items-center justify-center gap-1.5 text-center px-1">
          <span className="text-lg tone-gold leading-none shrink-0">{activeHex.unicode}</span>
          <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)] truncate">
            #{String(activeHex.kingWen).padStart(2, "0")} {activeHex.name}
          </span>
          <span className="text-xs text-[var(--text-muted)] shrink-0 hidden sm:inline">
            上{activeHex.upperTrigram}下{activeHex.lowerTrigram}
          </span>
        </div>

        <button
          type="button"
          onClick={() => stepHex(1)}
          disabled={!canStep}
          className="p-1.5 rounded-[4px] hover:bg-[var(--bg-card)] text-[var(--text-main)] disabled:opacity-35 cursor-pointer transition-colors shrink-0"
          aria-label="下一卦"
          title="下一卦"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {!hasYaoHits && filteredHexagrams.length > 12 && (
          <button
            type="button"
            onClick={() => setMobileExpanded((v) => !v)}
            className="lg:hidden inline-flex items-center gap-0.5 px-2 py-1.5 rounded-[4px] surface-card border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-main)] cursor-pointer shrink-0"
          >
            <span>{mobileExpanded ? "收合" : "全表"}</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform ${mobileExpanded ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      {filteredHexagrams.length === 0 ? (
        <div className="reading-well p-5 text-center space-y-2.5">
          <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
            目前篩選條件下無符合卦象
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            請檢查搜尋關鍵字、上下卦／八宮篩選或六爻陰陽組合是否衝突。
          </p>
          <button
            type="button"
            onClick={onResetAllFilters}
            className="px-3.5 py-1.5 rounded-[4px] btn-imperial text-xs font-semibold cursor-pointer"
          >
            重設全部篩選條件
          </button>
        </div>
      ) : (
        <div
          className={`${isMobileListOpen ? "block" : "hidden lg:block"} ${
            hasYaoHits
              ? "space-y-2 lg:max-h-[640px] lg:overflow-y-auto lg:pr-1"
              : "grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-3 gap-1.5 lg:max-h-[680px] lg:overflow-y-auto lg:pr-1"
          }`}
        >
          {filteredHexagrams.map((h) => {
            const isSel = h.kingWen === activeHex.kingWen;
            const yaoHits = matchedYaoByKingWen[h.kingWen] ?? [];
            if (hasYaoHits) {
              return (
                <button
                  key={h.kingWen}
                  type="button"
                  onClick={() => handlePick(h.kingWen)}
                  onDoubleClick={() => onOpenHexagramModal(h.kingWen)}
                  className={`w-full p-2.5 rounded-[3px] border text-left transition-colors cursor-pointer ${
                    isSel
                      ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl tone-gold shrink-0">{h.unicode}</span>
                      <span className="font-serif-editorial font-bold text-[13.5px] text-[var(--text-main)] truncate">
                        #{String(h.kingWen).padStart(2, "0")} {h.name}
                      </span>
                    </div>
                    <span className="text-xs text-[var(--text-muted)] shrink-0">
                      {h.upperTrigram}上{h.lowerTrigram}下 · {h.palace}宮
                    </span>
                  </div>
                  {yaoHits.length > 0 && (
                    <div className="mt-1.5 space-y-1">
                      {yaoHits.slice(0, 2).map((yh) => (
                        <div
                          key={`${h.kingWen}-hit-${yh.line}`}
                          className="text-[11.5px] font-serif-editorial leading-relaxed bg-[var(--bg-surface)]/70 px-2 py-1 rounded-md space-y-0.5"
                        >
                          <div className="tone-gold">{yh.text}</div>
                          <div className="text-xs text-[var(--text-muted)]">
                            《小象》：{yh.xiaoXiang}
                          </div>
                        </div>
                      ))}
                      {yaoHits.length > 2 && (
                        <div className="text-[11.5px] text-[var(--text-muted)] pl-1">
                          另有 {yaoHits.length - 2} 條符合爻辭⋯
                        </div>
                      )}
                    </div>
                  )}
                </button>
              );
            }

            return (
              <button
                key={h.kingWen}
                type="button"
                onClick={() => handlePick(h.kingWen)}
                onDoubleClick={() => onOpenHexagramModal(h.kingWen)}
                className={`group p-1.5 sm:p-2 rounded-[3px] border text-center transition-colors cursor-pointer active:scale-[0.97] ${
                  isSel
                    ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                    : "surface-elevated border-transparent hover:border-[var(--accent-gold)]"
                }`}
                title={`點擊選取第 ${h.kingWen} 卦 ${h.name}`}
              >
                <div className="flex items-center justify-between text-[11.5px] sm:text-[11.5px] font-mono text-[var(--text-muted)]">
                  <span>#{String(h.kingWen).padStart(2, "0")}</span>
                  <span className="truncate">
                    {matrixOrder === "bagong"
                      ? `${h.palace}·${computeJingFangPalaceMeta(h.binary).rankName.replace("卦", "")}`
                      : `${h.palace}宮`}
                  </span>
                </div>
                <div className="text-[22px] sm:text-[24px] leading-tight tone-gold my-0.5">
                  {h.unicode}
                </div>
                <div className="text-[11.5px] sm:text-[12.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
                  {h.name}
                </div>
                <div className="text-[11.5px] sm:text-[11.5px] text-[var(--text-muted)] truncate hidden sm:block">
                  {h.upperTrigram}上{h.lowerTrigram}下
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
