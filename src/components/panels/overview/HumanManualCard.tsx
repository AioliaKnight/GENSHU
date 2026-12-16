"use client";

import React, { useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { ArchivalSpecStamp } from "@/components/common/EditorialPrimitives";
import { TermExplain } from "@/components/common/TermExplain";
import {
  ArrowRight,
  Check,
  Compass,
  Copy,
  Cpu,
  GitCompare,
  Layers,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

interface HumanManualCardProps {
  data: UnifiedAnalysisResponse;
  userName: string;
  onJumpTab?: (tab: TabKey) => void;
}

export function HumanManualCard({ data, userName, onJumpTab }: HumanManualCardProps) {
  const { bazi, ziwei, natalChart, humanDesign, crossVerification, masterSynthesis } = data;

  const mingPalace = ziwei.palaces.find((p) => p.name.includes("命"));
  const mingStars = mingPalace?.majorStars.map((s) => s.name).join("・") || "空宮借星";

  // Find highest-consensus (East-West convergence) and highest-tension (productive contradiction) dimensions
  const dims = crossVerification.dimensions;
  const getEast = (d: (typeof dims)[number]) => d.eastAvg ?? d.weightedScore ?? d.confidence;
  const getWest = (d: (typeof dims)[number]) => d.westAvg ?? d.weightedScore ?? d.confidence;
  const getScore = (d: (typeof dims)[number]) => d.weightedScore ?? d.confidence;

  const sortedBySync = [...dims].sort((a, b) => {
    const gapA = Math.abs(getEast(a) - getWest(a));
    const gapB = Math.abs(getEast(b) - getWest(b));
    return gapA - gapB || getScore(b) - getScore(a);
  });
  const mostAligned = sortedBySync[0];
  const mostDivergent = [...dims].sort(
    (a, b) => Math.abs(getEast(b) - getWest(b)) - Math.abs(getEast(a) - getWest(a))
  )[0];
  const lowestDim = [...dims].sort((a, b) => getScore(a) - getScore(b))[0];

  const alignedGap = mostAligned ? Math.round(Math.abs(getEast(mostAligned) - getWest(mostAligned))) : 0;
  const divergentGap = mostDivergent ? Math.round(Math.abs(getEast(mostDivergent) - getWest(mostDivergent))) : 0;

  const hdEnv = humanDesign.variables?.environment?.name;
  const optimalEnvSummary = hdEnv
    ? `五行喜用【${bazi.dayMaster.xiYong.join("、")}】搭配人類圖環境設定「${hdEnv}」，在對的空間與節奏裡做事最省力。`
    : `八字喜用【${bazi.dayMaster.xiYong.join("、")}】為你的能量補給站，配合人類圖「${humanDesign.strategy}」的決策節奏最不易內耗。`;

  const displayName = userName?.trim() || "緣主";
  const modelCode = `${bazi.dayMaster.gan}${bazi.dayMaster.element} · ${mingStars} · ${natalChart.sunSign}/${natalChart.moonSign} · ${humanDesign.type}`;
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopyManualSummary = async () => {
    const lines = [
      `【GENSHU · 玄樞｜${displayName} 的天賦出廠手冊】`,
      `核心規格：${modelCode}`,
      `最佳環境：${optimalEnvSummary}`,
      mostAligned ? `東西共振強項：${mostAligned.dimension}（同步度高，東西差僅 ${alignedGap} 分）` : "",
      mostDivergent ? `內在成長課題：${mostDivergent.dimension}（東西張力差 ${divergentGap} 分）` : "",
      masterSynthesis?.archetypeTitle ? `核心原型：${masterSynthesis.archetypeTitle}` : "",
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedSummary(true);
      toast.success("已複製天賦出廠摘要，可直接貼上筆記或分享");
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      toast.error("目前環境無法自動複製，請手動選取文字");
    }
  };

  return (
    <section
      aria-label="你的天賦出廠手冊"
      className="relative antique-frame archival-corner-frame rounded-xl p-5 sm:p-6 space-y-4 overflow-hidden"
    >
      <CelestialArchivalBackdrop />
      {/* Editorial Manual Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="editorial-eyebrow">
              01 · HUMAN OPERATING MANUAL
            </span>
            <span className="type-meta">
              {BRAND_IDENTITY.fullName} · 天文曆法 × 古典原典天賦規格
            </span>
          </div>
          <h3 className="type-heading text-lg sm:text-xl">
            {displayName} 的「<TermExplain term="人類原廠使用說明書" label="天賦出廠手冊" className="font-bold" />」
          </h3>
          <ArchivalSpecStamp code="MODEL" label={modelCode} />
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
          <button
            type="button"
            onClick={handleCopyManualSummary}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer touch-manipulation"
            title="一鍵複製核心天賦摘要"
          >
            {copiedSummary ? (
              <Check className="w-3.5 h-3.5 tone-brand" />
            ) : (
              <Copy className="w-3.5 h-3.5 tone-gold" />
            )}
            <span>{copiedSummary ? "已複製摘要" : "複製摘要"}</span>
          </button>
          {onJumpTab && (
            <button
              type="button"
              onClick={() => onJumpTab("cross")}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer touch-manipulation"
            >
              <GitCompare className="w-3.5 h-3.5 tone-brand" />
              深入東西十脈映照
              <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
          )}
        </div>
      </div>

      {/* 4 Factory Spec Modules — Kyoto Editorial 2x2 Hairline Grid (Zero Box-in-Box Clutter) */}
      <div className="relative z-10 reading-well p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        {/* 1. Core Hardware */}
        <div className="py-3.5 md:pr-5 md:pb-4 md:border-b md:border-r border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-gold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              01 · 出廠硬體規格（核心天賦）
            </span>
            <span className="tag-neutral font-mono">
              {bazi.dayMaster.strengthLabel}
            </span>
          </div>
          <p className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)]">
            你的底層架構是「{masterSynthesis.archetypeTitle}」。日主{bazi.dayMaster.gan}
            {bazi.dayMaster.element}結合紫微「{mingStars}」與太陽{natalChart.sunSign}
            ，天生最順手的啟動方式是「{humanDesign.strategy}」，以{humanDesign.authority}做最終校準。
          </p>
        </div>

        {/* 2. Optimal Operating Environment */}
        <div className="py-3.5 md:pl-5 md:pb-4 md:border-b border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-jade flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              02 · 最佳運行環境（省力設定）
            </span>
            <span className="tag-neutral font-mono">
              喜用 {bazi.dayMaster.xiYong.join("・")}
            </span>
          </div>
          <p className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)]">
            {optimalEnvSummary}
          </p>
        </div>

        {/* 3. Troubleshooting / Overheat Warning */}
        <div className="py-3.5 md:pr-5 md:pt-4 md:border-r border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-cinnabar flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              03 · 過熱警訊與排錯（盲點覺察）
            </span>
            {lowestDim && (
              <span className="tag-neutral font-mono">
                留意：{lowestDim.dimension}
              </span>
            )}
          </div>
          <p className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)]">
            當偏離原廠節奏時，容易落入「{humanDesign.notSelf}」訊號
            {lowestDim ? `，特別在「${lowestDim.dimension}（${Math.round(getScore(lowestDim))}分）」維度需設停損邊界` : ""}
            。感到卡關時先回到忌神避雷（少碰過度{bazi.dayMaster.jiShen.join("、")}的消耗場景），再做決策。
          </p>
        </div>

        {/* 4. East-West Convergence & Contradiction Dialectics */}
        <div className="py-3.5 md:pl-5 md:pt-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-indigo flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              04 · 東西共通 × 矛盾修煉題
            </span>
            <span className="tag-neutral font-mono">
              同頻 {crossVerification.eastWestDimSyncScore ?? crossVerification.overallResonanceScore}%
            </span>
          </div>
          <div className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)] space-y-1">
            {mostAligned && (
              <p>
                <strong className="tone-jade font-semibold">共通確信：</strong>「{mostAligned.dimension}」東西五脈高度一致（東{" "}
                {Math.round(getEast(mostAligned))} vs 西 {Math.round(getWest(mostAligned))}，差僅 {alignedGap} 分），是可放心押注的原廠強項。
              </p>
            )}
            {mostDivergent && (
              <p>
                <strong className="tone-ochre font-semibold">矛盾辯證：</strong>「{mostDivergent.dimension}」東西視角張力最大（東{" "}
                {Math.round(getEast(mostDivergent))} vs 西 {Math.round(getWest(mostDivergent))}，差 {divergentGap} 分）——外在結構與內在心理需求並存，正是你運用自由意志提升心靈層次的修煉場。
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Philosophy Footer Note */}
      <div className="relative z-10 flex items-start gap-2 type-meta leading-relaxed pt-0.5">
        <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
        <p>
          <strong className="text-[var(--text-main)] font-semibold">閱讀心法：</strong>
          命盤標示的是出廠時的傾向與摩擦力，而非無法改變的結局；看懂東西方體系的共鳴與矛盾，你就能從「被慣性推著走」進階到「有意識地使用自己」。
        </p>
      </div>
    </section>
  );
}
