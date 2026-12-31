"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { ZiWeiResult } from "@/lib/types";
import type { ZiWeiFlyingStarMasterReport } from "@/lib/engines/ziweiFlyingStarMasterEngine";
import type { PlanTier } from "@/lib/entitlements";
import { matchZiWeiClassicalVerses } from "@/lib/data/ziweiClassicsCanonDB";
import type { ZiweiDualStarAuditResult } from "@/lib/data/ziweiDualStar24DB";
import { summarizeChartAdjectiveStars } from "@/lib/data/ziweiAdjectiveStarsDB";
import { buildZiWeiSixDomainsV2 } from "@/lib/data/ziweiSixDomainsDB";
import { BookOpen, Orbit, ShieldAlert, Sparkles, Target } from "lucide-react";
import type { DeepStudioTab } from "./ziweiHelpers";

const TabSkeleton = () => (
  <div className="rounded-lg p-6 surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] text-center">
    正在展開專研內容…
  </div>
);

const ZiWeiSixDomainsWorkbench = dynamic(
  () => import("./ZiWeiSixDomainsWorkbench").then((m) => m.ZiWeiSixDomainsWorkbench),
  { ssr: false, loading: TabSkeleton }
);
const ZiWeiFlyingTimingTab = dynamic(
  () => import("./ZiWeiFlyingTimingTab").then((m) => m.ZiWeiFlyingTimingTab),
  { ssr: false, loading: TabSkeleton }
);
const ZiWeiAdjectivesTab = dynamic(
  () => import("./ZiWeiAdjectivesTab").then((m) => m.ZiWeiAdjectivesTab),
  { ssr: false, loading: TabSkeleton }
);
const ZiWeiClassicsTab = dynamic(
  () => import("./ZiWeiClassicsTab").then((m) => m.ZiWeiClassicsTab),
  { ssr: false, loading: TabSkeleton }
);

export interface ZiWeiClassicsAndSiHuaSectionProps {
  ziwei: ZiWeiResult;
  tier: PlanTier;
  mingIdx: number;
  decadalMingIdx: number;
  flyingMaster?: ZiWeiFlyingStarMasterReport;
  dualStarAudit?: ZiweiDualStarAuditResult;
  onUpgradeClick: () => void;
  onJumpToPalaceAndFocus: (idx: number) => void;
  hideSixDomains?: boolean;
}

export function ZiWeiClassicsAndSiHuaSection({
  ziwei,
  tier,
  mingIdx,
  decadalMingIdx,
  flyingMaster,
  dualStarAudit,
  onUpgradeClick,
  onJumpToPalaceAndFocus,
  hideSixDomains = false,
}: ZiWeiClassicsAndSiHuaSectionProps) {
  const [studioTab, setStudioTab] = useState<DeepStudioTab>(
    hideSixDomains ? "flying_timing" : "six_domains"
  );

  // Counts for tab badges (lightweight memos)
  const canonMatch = useMemo(() => matchZiWeiClassicalVerses(ziwei.palaces), [ziwei.palaces]);
  const chartAdjOverview = useMemo(
    () => summarizeChartAdjectiveStars(ziwei.palaces),
    [ziwei.palaces]
  );
  const sixDomains = useMemo(
    () => (!hideSixDomains && studioTab === "six_domains" ? buildZiWeiSixDomainsV2(ziwei) : []),
    [hideSixDomains, studioTab, ziwei]
  );

  return (
    <section className="antique-frame rounded-lg p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-serif-editorial font-medium text-base sm:text-lg flex items-center gap-2">
            <Orbit className="w-4 h-4 tone-cinnabar" />
            {hideSixDomains ? "進階飛星、雜曜與古籍原典" : "紫微深研工作台"}
          </h4>
          <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5 leading-[1.65]">
            {hideSixDomains
              ? "進階玩家專用：三代飛星風險追蹤、古典 83 格局核驗與《全書》古賦原典全部集中在此。"
              : "整合六大人生面向專論、三代飛星四化軌跡與《全書》實盤命中原典，互補不重複。"}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="紫微深研工作台分頁"
          className="inline-flex flex-wrap rounded-lg p-1 surface-elevated border border-[var(--border-subtle)] text-xs gap-1"
        >
          {!hideSixDomains && (
            <button
              type="button"
              role="tab"
              aria-selected={studioTab === "six_domains"}
              onClick={() => setStudioTab("six_domains")}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-all ${
                studioTab === "six_domains"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              六大人生專論
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "flying_timing"}
            onClick={() => setStudioTab("flying_timing")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-all ${
              studioTab === "flying_timing"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            飛星四化與風險
            {ziwei.huaJiAlerts.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[length:var(--type-meta)] bg-black/15">
                {ziwei.huaJiAlerts.length}
              </span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "classics"}
            onClick={() => setStudioTab("classics")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-all ${
              studioTab === "classics"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            古賦原典與 83 格局
            <span className="px-1.5 py-0.5 rounded-full text-[length:var(--type-meta)] bg-black/15">
              {canonMatch.matched.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "adjectives_gods"}
            onClick={() => setStudioTab("adjectives_gods")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-all ${
              studioTab === "adjectives_gods"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            全盤雜曜與神煞
            <span className="px-1.5 py-0.5 rounded-full text-[length:var(--type-meta)] bg-black/15 tabular-nums">
              {chartAdjOverview.totalAdjectiveCount}
            </span>
          </button>
        </div>
      </div>

      {!hideSixDomains && studioTab === "six_domains" && (
        <ZiWeiSixDomainsWorkbench
          domains={sixDomains}
          onJumpToPalaceAndFocus={onJumpToPalaceAndFocus}
        />
      )}

      {studioTab === "flying_timing" && (
        <ZiWeiFlyingTimingTab
          ziwei={ziwei}
          tier={tier}
          mingIdx={mingIdx}
          decadalMingIdx={decadalMingIdx}
          flyingMaster={flyingMaster}
          onUpgradeClick={onUpgradeClick}
          onJumpToPalaceAndFocus={onJumpToPalaceAndFocus}
        />
      )}

      {studioTab === "adjectives_gods" && (
        <ZiWeiAdjectivesTab
          chartAdjOverview={chartAdjOverview}
          onJumpToPalaceAndFocus={onJumpToPalaceAndFocus}
        />
      )}

      {studioTab === "classics" && (
        <ZiWeiClassicsTab
          ziwei={ziwei}
          canonMatch={canonMatch}
          dualStarAudit={dualStarAudit}
          onJumpToPalaceAndFocus={onJumpToPalaceAndFocus}
        />
      )}
    </section>
  );
}
