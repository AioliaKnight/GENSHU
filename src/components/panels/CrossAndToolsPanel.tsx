"use client";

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
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { InfoExplainer } from "@/components/common/InfoExplainer";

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
          className={`flex-1 sm:flex-none min-h-[40px] px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "luopan"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          羅盤・測向
        </button>
        <button
          type="button"
          onClick={() => setToolsSubTab("qimen_studio")}
          className={`flex-1 sm:flex-none min-h-[40px] px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "qimen_studio"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
          奇門・占決
        </button>
      </div>

      {toolsSubTab === "luopan" ? (
        <div className="space-y-4 animate-tab-enter">
          {fengShui && (
            <SongFolioHero
              backdropMotif="fengshui"
              eyebrow="17 · FENG SHUI LUOPAN FOLIO"
              sealLabel="卷十七・風水羅盤"
              title="二十四山玄空飛星羅盤 × 九運方位"
              subtitle="整合流年飛星九宮、八宅命卦與本命喜用五行，一指量測居家與辦公吉方。"
              actions={
                <InfoExplainer
                  compact
                  label="羅盤要訣"
                  title="如何合參「玄空九宮飛星 × 八宅命卦」？"
                  summary="先切換或轉動羅盤對準房屋坐向與大門方位，再對照今年九宮飛星與你的本命喜用五行，找出最適合書桌、床位與財位的落點。"
                  details={[
                    "九紫當運旺氣與一白、八白吉星方位適合常坐辦公或會客。",
                    "五黃、二黑流年煞方宜保持整潔安靜，避免動土或堆放雜物。",
                  ]}
                />
              }
              tags={
                <>
                  <span className="tier-tag-static pill-brand font-medium">九運方位</span>
                  <span className="tier-tag-static">
                    本命喜用：{data.bazi.dayMaster.xiYong.join("・") || "均衡"}
                  </span>
                </>
              }
            >
              <FengShuiLuopan
                fengShui={fengShui}
                selectedDirection={selectedPalaceDir}
                onSelectDirection={setSelectedPalaceDir}
                xiYong={data.bazi.dayMaster.xiYong}
                jiShen={data.bazi.dayMaster.jiShen}
                homeExtra={(
                  <div className="space-y-3">
                    <a href="/home-direction" className="surface-card rounded-lg px-4 py-3 flex items-center justify-between gap-3 min-h-[48px]">
                      <span className="text-sm font-medium text-[var(--text-main)]">家居方位・入宅看房</span>
                      <span className="text-xs text-[var(--text-muted)]">出生年看床位書桌朝哪邊，免費速覽 →</span>
                    </a>
                    <YangzhaiGuaCard />
                  </div>
                )}
                proExtra={(
                  <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] space-y-2 text-xs">
                    <p className="font-medium text-[var(--text-muted)]">本命參考・出生時奇門：{data.qimen.dunType}{data.qimen.juNumber}局 · 值使{data.qimen.zhiShiDoor.split("（")[0]} · 本命利方 {data.qimen.auspiciousDirection}</p>
                    <ClassicalProseBlock fallbackText={data.qimen.strategyNote} bridge={data.qimen.strategyNote} citation="《奇門遁甲統宗》" />
                    <button type="button" onClick={() => setToolsSubTab("qimen_studio")} className="px-3 min-h-[40px] rounded-md btn-secondary text-[length:var(--type-meta)] font-medium cursor-pointer">開啟完整奇門占決盤 →</button>
                  </div>
                )}
              />
            </SongFolioHero>
          )}
        </div>
      ) : (
        <div className="animate-tab-enter">
          <QimenStudioPanel bazi={data.bazi} />
        </div>
      )}
    </div>
  );
}
