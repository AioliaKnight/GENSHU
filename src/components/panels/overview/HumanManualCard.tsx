"use client";

import React from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { ArchivalSpecStamp } from "@/components/common/EditorialPrimitives";
import { TermExplain } from "@/components/common/TermExplain";
import { composeHumanManualCopy } from "@/lib/data/overviewAndDossierNarrativeDB";
import {
  ArrowRight,
  Compass,
  Cpu,
  GitCompare,
  Layers,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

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
  const dmStrong =
    bazi.dayMaster.strengthScore >= 52 ||
    bazi.dayMaster.strengthLabel.includes("偏強") ||
    bazi.dayMaster.strengthLabel.includes("極強") ||
    bazi.dayMaster.strengthLabel.includes("專旺");

  const manualSeed = [
    bazi.pillars.map((p) => p.ganZhi).join("-"),
    mingStars,
    natalChart.sunSign,
    natalChart.moonSign,
    humanDesign.type,
  ].join("|");

  const manualCopy = composeHumanManualCopy({
    seed: manualSeed,
    archetypeTitle: masterSynthesis.archetypeTitle,
    dmGan: bazi.dayMaster.gan,
    dmElement: bazi.dayMaster.element,
    dmStrong,
    mingStars,
    sunSign: natalChart.sunSign,
    moonSign: natalChart.moonSign,
    hdStrategy: humanDesign.strategy,
    hdAuthority: humanDesign.authority,
    hdEnv,
    xiYong: bazi.dayMaster.xiYong,
    jiShen: bazi.dayMaster.jiShen,
    hdNotSelf: humanDesign.notSelf,
    lowestDimName: lowestDim?.dimension,
    lowestDimScore: lowestDim ? getScore(lowestDim) : undefined,
    isDamped: masterSynthesis.plainLanguageDigest?.pacingCalibration.isDamped,
    mostAlignedName: mostAligned?.dimension,
    mostAlignedEast: mostAligned ? getEast(mostAligned) : undefined,
    mostAlignedWest: mostAligned ? getWest(mostAligned) : undefined,
    alignedGap,
    mostDivergentName: mostDivergent?.dimension,
    mostDivergentEast: mostDivergent ? getEast(mostDivergent) : undefined,
    mostDivergentWest: mostDivergent ? getWest(mostDivergent) : undefined,
    divergentGap,
  });

  const displayName = userName?.trim() || "緣主";
  const modelCode = `${bazi.dayMaster.gan}${bazi.dayMaster.element} · ${mingStars} · ${natalChart.sunSign}/${natalChart.moonSign} · ${humanDesign.type}`;

  return (
    <section
      aria-label="你的天賦使用手冊"
      className="relative antique-frame archival-corner-frame rounded-[3px] p-5 sm:p-6 space-y-4 overflow-hidden"
    >
      <CelestialArchivalBackdrop />
      {/* Editorial Manual Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="editorial-eyebrow">
              01 · PERSONAL NATAL GUIDE
            </span>
            <span className="type-meta">
              {BRAND_IDENTITY.fullName} · 東西合參白話讀盤手冊
            </span>
          </div>
          <h3 className="type-heading text-lg sm:text-xl">
            {displayName} 的「<TermExplain term="人類原廠使用說明書" label="天賦使用手冊" className="font-bold" />」
          </h3>
          <ArchivalSpecStamp code="PROFILE" label={modelCode} />
        </div>

        {onJumpTab && (
          <button
            type="button"
            onClick={() => onJumpTab("cross")}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer touch-manipulation self-start sm:self-center shrink-0"
          >
            <GitCompare className="w-3.5 h-3.5 tone-brand" />
            深入東西十脈映照
            <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          </button>
        )}
      </div>

      {/* 4 Empathetic Spec Modules — Kyoto Editorial 2x2 Hairline Grid */}
      <div className="relative z-10 reading-well p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0">
        {/* 1. Core Strengths & Natural Flow */}
        <div className="py-3.5 md:pr-5 md:pb-4 md:border-b md:border-r border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-gold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              01 · 天賦底色與發力方式
            </span>
            <span className="tag-neutral font-mono">
              {bazi.dayMaster.strengthLabel}
            </span>
          </div>
          <p className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)]">
            {manualCopy.talentCopy}
          </p>
        </div>

        {/* 2. Where You Recharge & Thrive */}
        <div className="py-3.5 md:pl-5 md:pb-4 md:border-b border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-jade flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              02 · 讓你最省力的環境
            </span>
            <span className="tag-neutral font-mono">
              喜用 {bazi.dayMaster.xiYong.join("・")}
            </span>
          </div>
          <p className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)]">
            {manualCopy.environmentCopy}
          </p>
        </div>

        {/* 3. Early Burnout Signals & Gentle Boundaries */}
        <div className="py-3.5 md:pr-5 md:pt-4 md:border-r border-[var(--border-subtle)] space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-cinnabar flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              03 · 疲勞訊號與溫柔停損
            </span>
            {lowestDim && (
              <span className="tag-neutral font-mono">
                留意：{lowestDim.dimension}
              </span>
            )}
          </div>
          <p className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)]">
            {manualCopy.boundaryCopy}
          </p>
        </div>

        {/* 4. East-West Convergence & Inner Tension */}
        <div className="py-3.5 md:pl-5 md:pt-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="type-label tone-indigo flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              04 · 東西共鳴 × 內在張力
            </span>
            <span className="tag-neutral font-mono">
              同頻 {crossVerification.eastWestDimSyncScore ?? crossVerification.overallResonanceScore}%
            </span>
          </div>
          <div className="type-body text-[13.5px] sm:text-[14px] leading-[1.88] text-[var(--text-secondary)] space-y-1">
            {manualCopy.alignedCopy && (
              <p>
                <strong className="tone-jade font-semibold">安心強項：</strong>
                {manualCopy.alignedCopy}
              </p>
            )}
            {manualCopy.divergentCopy && (
              <p>
                <strong className="tone-ochre font-semibold">成長張力：</strong>
                {manualCopy.divergentCopy}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Philosophy Footer Note */}
      <div className="relative z-10 flex items-start gap-2 type-meta leading-relaxed pt-0.5">
        <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
        <p>
          <strong className="text-[var(--text-main)] font-semibold">讀盤心法：</strong>
          {manualCopy.philosophyNote}
        </p>
      </div>
    </section>
  );
}
