"use client";

import { SongFolioRunningLine } from "@/components/common/EditorialPrimitives";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import React, { useState } from "react";
import { readUrlSubTab, scrollPageToTop, syncUrlSubTab } from "@/lib/urlSync";
import type {
  BirthInput,
  FengShuiAnnualPalace,
  UnifiedAnalysisResponse,
} from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { FengShuiLuopan } from "@/components/panels/FengShuiLuopan";
import { QimenStudioPanel } from "@/components/panels/QimenStudioPanel";
import { YangzhaiGuaCard } from "@/components/panels/fengshui/YangzhaiGuaCard";
import { Compass, Grid3X3 } from "lucide-react";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";

export { CrossVerificationPanel } from "./CrossVerificationPanel";

/**
 * Focused Space & Strategic Timing Page: 玄空九宮飛星羅盤 × 陽宅卦象 × 奇門遁甲 81 格 (?tab=tools)
 * (Compatibility & 7-Day Timing has been promoted to its own dedicated page: CompatTimingPage / ?tab=compat)
 */
export function CompatAndTimingPanel({
  data,
}: {
  primaryInput?: BirthInput;
  data: UnifiedAnalysisResponse;
  tier?: PlanTier;
  onUpgradeClick?: () => void;
  savedProfiles?: { id: string; name: string; date: string; time?: string; gender: "male" | "female" }[];
}) {
  const [toolsSubTab, setToolsSubTabState] = useState<"luopan" | "qimen_studio">(() =>
    readUrlSubTab(["luopan", "qimen_studio"] as const, "luopan")
  );
  const setToolsSubTab = (next: "luopan" | "qimen_studio") => {
    if (next !== toolsSubTab) scrollPageToTop();
    setToolsSubTabState(next);
    syncUrlSubTab(next === "luopan" ? null : next);
  };

  const fengShui = data.fengShui;
  const defaultProsperityDir: FengShuiAnnualPalace["direction"] =
    fengShui?.palaces.find((p) => p.starNumber === 9)?.direction || "東南";
  const [selectedPalaceDir, setSelectedPalaceDir] = useState<FengShuiAnnualPalace["direction"]>(
    defaultProsperityDir
  );

  return (
    <div className="space-y-5">
      {/* Focused 2-Tab Switcher: Luopan × Qimen Nine-Palace Studio */}
      <div className="inline-flex flex-wrap p-0.5 sm:p-1 rounded-lg segmented-track gap-1 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => setToolsSubTab("luopan")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "luopan"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          實景八卦奇門羅盤
        </button>
        <button
          type="button"
          onClick={() => setToolsSubTab("qimen_studio")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "qimen_studio"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
          奇門遁甲九宮占決
        </button>
      </div>

      {toolsSubTab === "luopan" ? (
        <div className="space-y-4 animate-tab-enter">
          {fengShui && (
            <section className="relative antique-frame archival-corner-frame rounded-xl p-4 sm:p-6 space-y-4 overflow-hidden">
              <div className="song-hero-glaze" aria-hidden="true" />
              <CelestialArchivalBackdrop align="right" motif="sumi" />
              <div
                className="hidden sm:flex items-center justify-center absolute top-5 right-5 pointer-events-none select-none song-folio-watermark"
                aria-hidden="true"
              >
                <BrandEmblem size={42} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/35" />
              </div>
              <div className="relative z-10 flex flex-wrap items-end justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]/75 sm:pr-12">
                <div className="space-y-1.5 min-w-0">
                  <SongFolioRunningLine label="卷十七・奇門風水" />
                  <h2 className="folio-title">
                    二十四山玄空飛星羅盤 × 九運方位
                  </h2>
                </div>
                <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                  {fengShui.kuaName} · 旺 {fengShui.annualHighlights.topProsperityDir.split("（")[0]}
                </span>
              </div>
              <FengShuiLuopan
                fengShui={fengShui}
                selectedDirection={selectedPalaceDir}
                onSelectDirection={setSelectedPalaceDir}
                xiYong={data.bazi.dayMaster.xiYong}
                jiShen={data.bazi.dayMaster.jiShen}
              />
            </section>
          )}

          <a href="/home-direction" className="surface-card rounded-lg px-4 py-3 flex items-center justify-between gap-3 min-h-[48px]">
            <span className="text-sm font-medium text-[var(--text-main)]">家居方位・入宅看房</span>
            <span className="text-xs text-[var(--text-muted)]">出生年看床位書桌朝哪邊，免費速覽 →</span>
          </a>

          {/* Quiet Collapsible Birth-Hour Qimen Reference Strip with Quick Link to Full 9-Palace Workbench */}
          <details className="surface-card rounded-xl px-4 py-3 text-xs group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-2 font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]">
              <span className="flex items-center gap-2 min-w-0">
                <Compass className="w-3.5 h-3.5 tone-gold shrink-0" />
                <span className="truncate">
                  原局出生時家奇門：{data.qimen.dunType}{data.qimen.juNumber}局 · 值使{data.qimen.zhiShiDoor.split("（")[0]} · 本命利方 {data.qimen.auspiciousDirection}
                </span>
              </span>
              <span className="text-xs tone-gold shrink-0 group-open:hidden">詳解</span>
              <span className="text-xs tone-gold shrink-0 hidden group-open:inline">收合</span>
            </summary>
            <div className="mt-2.5 pt-2.5 border-t border-[var(--border-subtle)] space-y-2">
              <ClassicalProseBlock
                fallbackText={data.qimen.strategyNote}
                bridge={data.qimen.strategyNote}
                citation="《奇門遁甲統宗》"
              />
              <button
                type="button"
                onClick={() => setToolsSubTab("qimen_studio")}
                className="px-3 py-1.5 rounded-md btn-secondary text-[11.5px] font-semibold cursor-pointer"
              >
                開啟完整奇門遁甲九宮占決盤（主客生剋・擊刑門迫・81剋應）→
              </button>
            </div>
          </details>
          <YangzhaiGuaCard />
        </div>
      ) : (
        <div className="animate-tab-enter">
          <QimenStudioPanel bazi={data.bazi} />
        </div>
      )}
    </div>
  );
}
