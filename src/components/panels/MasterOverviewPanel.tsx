"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ElementName, RadarAxisItem, UnifiedAnalysisResponse } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { PaywallGate } from "@/components/common/PaywallGate";
import { TermExplain } from "@/components/common/TermExplain";
import { DailySkyRitualCard } from "@/components/panels/overview/DailySkyRitualCard";
import { AppDialog } from "@/components/common/AppDialog";
import { MonthlyDetailModalBody } from "@/components/common/MonthlyDetailModalBody";
import { AnimatedNumber } from "@/components/common/MotionPrimitives";
import { auditQiongtongAndDitiansui } from "@/lib/data/baziQiongtongDitiansuiDB";
import { matchZiWeiClassicalVerses } from "@/lib/data/ziweiClassicsCanonDB";
import { analyzeAstroClassics } from "@/lib/data/astroClassicsCanonDB";
import { lookupGeneKey } from "@/lib/data/geneKeys64DB";
import { OverviewChapterModal, OverviewClassicDossierModal } from "@/components/panels/overview/OverviewModals";
import { EvidenceDrawerBadge } from "@/components/common/EvidenceDrawerBadge";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { ArchivalSpecStamp, EditorialTierRail } from "@/components/common/EditorialPrimitives";
import { SongFolioRunningLine } from "@/components/common/EditorialPrimitives";
import { HumanManualCard } from "@/components/panels/overview/HumanManualCard";
import { PlainNarrativeCompanionCard } from "@/components/panels/overview/PlainNarrativeCompanionCard";
import { SCORE_BASELINE_NOTE, scoreBandLabel } from "@/lib/scoreBands";
import { ResultShareBar } from "@/components/common/ResultShareBar";
import { dedupeVerdicts, makeVerdict, verdictSourceLabel } from "@/lib/verdictUnit";
import {
  RADAR_AXIS_BAND_SENTENCES,
  SHARE_CARD_SHORT_TEXTS,
  eastWestGapSentence,
  echoKey,
  pickAntiEcho,
  pickDiversifiedVariant,
  radarScoreBand,
} from "@/lib/data/narrativeDiversificationDB";
import { RealLifeCalibrationCard } from "@/components/panels/overview/RealLifeCalibrationCard";
import { SchoolConflictArbitrationChamber } from "@/components/common/SchoolConflictArbitrationChamber";
import { ProSignalTelemetryDeck } from "@/components/common/ProSignalTelemetryDeck";
import { ProgressiveDrawer } from "@/components/common/ProgressiveDrawer";
import { WuXingBadge, WuXingBalanceRibbon } from "@/components/common/WuXingGlazePrimitives";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarRange,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Fingerprint,
  Flame,
  Layers,
  Orbit,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
  UserCheck,
  Wand2,
} from "lucide-react";

type OverviewTabKey = "annual" | "chapters" | "strategy" | "playbook";

const OVERVIEW_TABS: { key: OverviewTabKey; label: string; sub: string; icon: string }[] = [
  { key: "annual", label: "流年全景・12月脈動", sub: "十脈年度定調・旺守月份", icon: "flame" },
  { key: "chapters", label: "四章深批・攻防牌面", sub: "原典白話全文・王牌避雷", icon: "book" },
  { key: "strategy", label: "三年藍圖・四季財官", sub: "36個月演進・決策協議", icon: "crown" },
  { key: "playbook", label: "實戰清單・開運對比", sub: "四域宜忌・東西十脈圖", icon: "compass" },
];

function SixDimRadarChart({
  axes,
  selectedKey,
  onSelect,
}: {
  axes: RadarAxisItem[];
  selectedKey: RadarAxisItem["key"];
  onSelect: (key: RadarAxisItem["key"]) => void;
}) {
  const chartData = axes.map((ax) => ({
    key: ax.key,
    subject: ax.shortLabel,
    fullLabel: ax.label,
    score: ax.score,
    tag: ax.tag,
  }));

  return (
    <div className="space-y-2">
      <div className="w-full h-[228px]" role="img" aria-label="六維盤勢能量互動雷達圖">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="74%" data={chartData}>
            <PolarGrid stroke="var(--border-strong)" strokeOpacity={0.5} />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: "var(--text-main)", fontSize: 11.5, fontWeight: 700 }}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const row = payload[0].payload as (typeof chartData)[number];
                return (
                  <div className="surface-card rounded-[4px] px-3 py-2 border border-[var(--border-strong)] text-xs">
                    <div className="font-serif-editorial font-semibold">{row.fullLabel}</div>
                    <div className="font-mono font-semibold tone-cinnabar mt-0.5">
                      {row.score} 分 · {row.tag}
                    </div>
                  </div>
                );
              }}
            />
            <Radar
              name="能量評分"
              dataKey="score"
              stroke="var(--accent-brand)"
              strokeWidth={2}
              fill="var(--accent-brand)"
              fillOpacity={0.18}
              animationDuration={620}
              dot={{ r: 3.5, fill: "var(--accent-brand)", stroke: "var(--bg-card)", strokeWidth: 1.5 }}
              activeDot={{ r: 5, fill: "var(--accent-brand)", stroke: "var(--bg-card)", strokeWidth: 2 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {axes.map((ax) => {
          const active = ax.key === selectedKey;
          return (
            <button
              key={ax.key}
              type="button"
              onClick={() => onSelect(ax.key)}
              className={`px-2 py-1 rounded-md text-[11.5px] font-semibold flex items-center justify-between gap-1 cursor-pointer transition-colors active:scale-95 ${
                active
                  ? "btn-imperial"
                  : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <span className="truncate">{ax.shortLabel}</span>
              <span className="font-mono">{ax.score}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function MasterOverviewPanel({
  data,
  userName,
  tier,
  onNavigate,
  onOpenRunes,
  onUpgradeClick,
  overviewGuide,
}: {
  data: UnifiedAnalysisResponse;
  userName: string;
  tier: PlanTier;
  onNavigate: (tab: TabKey) => void;
  onOpenRunes?: () => void;
  onUpgradeClick: () => void;
  overviewGuide?: React.ReactNode;
}) {
  const syn = data.masterSynthesis;
  const ap = syn.annualPanorama;
  const [overviewTab, setOverviewTab] = useState<OverviewTabKey>("annual");
  const [execHubTab, setExecHubTab] = useState<"narrative" | "calibration" | "temporal" | "conflict" | "telemetry">("narrative");
  const [expandAllAudit, setExpandAllAudit] = useState(false);
  const [selectedAxisKey, setSelectedAxisKey] = useState<RadarAxisItem["key"]>("timing");
  const [modalChapterIdx, setModalChapterIdx] = useState<number | null>(null);
  const [modalMonthIdx, setModalMonthIdx] = useState<number | null>(null);
  const [classicDossierOpen, setClassicDossierOpen] = useState(false);
  const [strategySubTab, setStrategySubTab] = useState<"roadmap" | "quarters" | "wealth" | "protocol">("roadmap");

  const activeAxis =
    syn.radarAxes.find((a) => a.key === selectedAxisKey) || syn.radarAxes[0];
  const monthlyRhythm = data.bazi.annualTransit?.monthlyRhythm || [];
  const modalMonth = modalMonthIdx !== null ? monthlyRhythm[modalMonthIdx] || null : null;

  const eastWestChartData = useMemo(
    () =>
      data.crossVerification.dimensions.map((dim) => ({
        name: dim.dimension,
        fullName: `${dim.dimension}（${dim.eastWestStatus ?? dim.signalType}）`,
        東方五脈: dim.eastAvg ?? dim.weightedScore ?? dim.confidence,
        西方五脈: dim.westAvg ?? dim.weightedScore ?? dim.confidence,
      })),
    [data.crossVerification.dimensions]
  );

  const tenSystemCards = useMemo(() => {
    const summaryMap = new Map(
      (data.crossVerification.systemSummaries || []).map((s) => [s.systemKey, s])
    );
    return [
      {
        key: "bazi",
        camp: "東",
        label: "子平八字",
        value: `${data.bazi.dayMaster.gan}${data.bazi.dayMaster.element}・${data.bazi.dayMaster.patternName}`,
        score: summaryMap.get("bazi")?.avgScore ?? syn.overallScore,
        tab: "bazi" as TabKey,
      },
      {
        key: "ziwei",
        camp: "東",
        label: "紫微斗數",
        value: data.ziwei.patternBadges[0] || data.ziwei.fiveElementsClass,
        score: summaryMap.get("ziwei")?.avgScore ?? 72,
        tab: "ziwei" as TabKey,
      },
      {
        key: "nameology",
        camp: "東",
        label: "康熙姓名",
        value: `三才 ${data.nameology.sanCaiFlow?.classicalLuck || "平"}・${data.nameology.baziMatchScore}分`,
        score: data.nameology.baziMatchScore,
        tab: "bazi" as TabKey,
      },
      {
        key: "qimen",
        camp: "東",
        label: "奇門遁甲",
        value: `${data.qimen.zhiShiDoor.split("（")[0]}・利${data.qimen.auspiciousDirection.split("（")[0]}`,
        score: summaryMap.get("qimen")?.avgScore ?? 74,
        tab: "tools" as TabKey,
      },
      {
        key: "fengshui",
        camp: "東",
        label: "飛星八宅",
        value: data.fengShui
          ? `${data.fengShui.kuaName}・旺${data.fengShui.annualHighlights.topProsperityDir.split("（")[0]}`
          : "羅盤待啟",
        score: summaryMap.get("fengShui")?.avgScore ?? 75,
        tab: "tools" as TabKey,
      },
      {
        key: "natal",
        camp: "西",
        label: "西洋星盤",
        value: `☉${data.natalChart.sunSign.slice(0, 2)}·☽${data.natalChart.moonSign.slice(0, 2)}·↑${data.natalChart.ascendantSign.slice(0, 2)}`,
        score: summaryMap.get("natalChart")?.avgScore ?? 74,
        tab: "natal" as TabKey,
      },
      {
        key: "hd",
        camp: "西",
        label: "人類圖",
        value: `${data.humanDesign.type} ${data.humanDesign.profile}`,
        score: summaryMap.get("humanDesign")?.avgScore ?? 76,
        tab: "humandesign" as TabKey,
      },
      {
        key: "tarot",
        camp: "西",
        label: "本命塔羅",
        value: `${data.natalTarot.yearCard.roman}.${data.natalTarot.yearCard.name}`,
        score: summaryMap.get("natalTarot")?.avgScore ?? 72,
        tab: "tarot" as TabKey,
      },
      {
        key: "vedic",
        camp: "西",
        label: "印度月宿",
        value: data.vedicNakshatra ? `${data.vedicNakshatra.nameZh}·P${data.vedicNakshatra.pada}` : "27月宿",
        score: summaryMap.get("vedicNakshatra")?.avgScore ?? 73,
        tab: "natal" as TabKey,
      },
      {
        key: "rune",
        camp: "西",
        label: "靈數盧恩",
        value: data.birthRune
          ? `${data.birthRune.rune.glyph} ${data.birthRune.rune.nameZh.split("（")[0]}`
          : `靈數 ${data.numerology?.lifePathNumber ?? "--"}`,
        score: summaryMap.get("numerologyRunes")?.avgScore ?? 74,
        tab: "tarot" as TabKey,
        isRune: true,
      },
    ];
  }, [data, syn.overallScore]);

  const sortedAxes = [...syn.radarAxes].sort((a, b) => b.score - a.score);
  const topAxis = sortedAxes[0];
  const lowAxis = sortedAxes[sortedAxes.length - 1];
  const eastScore = data.crossVerification.eastAvgScore ?? data.crossVerification.overallResonanceScore;
  const westScore = data.crossVerification.westAvgScore ?? data.crossVerification.overallResonanceScore;
  const gapSentence = eastWestGapSentence(eastScore, westScore, `${userName}|${data.meta.targetYear}|gap`);
  const radarSentence = topAxis
    ? pickDiversifiedVariant(
        `${userName}|${topAxis.key}|${topAxis.score}`,
        RADAR_AXIS_BAND_SENTENCES[topAxis.key][radarScoreBand(topAxis.score)]
      )
    : "";
  const conclusionSentence = syn.currentPhaseSummary.split("。")[0] + "。";
  const shareShortText = pickAntiEcho(
    `${userName}|${data.meta.targetYear}|card`,
    SHARE_CARD_SHORT_TEXTS,
    new Set([echoKey(conclusionSentence), echoKey(radarSentence)])
  );

  const verdictUnits = dedupeVerdicts([
    makeVerdict({
      text: conclusionSentence,
      system: "十脈合參", school: "跨系統策展", lens: "結論",
      timeScope: `${data.meta.targetYear} 流年`, stance: "neutral",
      confidence: "medium", source: "總覽定調輸出",
    }),
    makeVerdict({
      text: gapSentence,
      system: "東方五脈／西方五脈", school: "多元視角", lens: "軸差",
      timeScope: `${data.meta.targetYear} 流年`, stance: "divergent",
      confidence: "medium", source: `東 ${eastScore}／西 ${westScore}`,
    }),
    makeVerdict({
      text: radarSentence,
      system: "六維雷達", school: "加權合參", lens: topAxis?.label ?? "雷達",
      timeScope: `${data.meta.targetYear} 流年`, stance: "support",
      confidence: "medium", source: "雷達分數帶句庫",
      variants: [shareShortText],
    }),
  ]);

  const phasePillClass =
    syn.currentPhaseTag === "順風擴張期"
      ? "pill-jade"
      : syn.currentPhaseTag === "結構突破期"
      ? "pill-gold"
      : syn.currentPhaseTag === "穩健築底期"
      ? "pill-indigo"
      : "pill-cinnabar";


  return (
    <div className="space-y-6">
      {/* 1. Grand Imperial Command Hero: Unified Song-Edition Folio Masthead (卷一・玄樞總論) */}
      <section className="relative antique-frame archival-corner-frame rounded-[3px] p-4 sm:p-6 space-y-5 overflow-hidden">
        <div className="song-hero-glaze" aria-hidden="true" />
        <CelestialArchivalBackdrop />
        <div
          className="hidden sm:flex items-center justify-center absolute top-5 right-5 pointer-events-none select-none song-folio-watermark"
          aria-hidden="true"
        >
          <BrandEmblem size={42} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/35" />
        </div>
        {/* Top Masthead: Unified Song Running-Line + Crisp Graphic Title + 3-Tier Rail */}
        <div className="relative z-10 space-y-3.5 sm:space-y-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="space-y-1.5 sm:space-y-2 min-w-0 sm:pr-12">
            <SongFolioRunningLine label="卷一・玄樞總論" />
            <div className="flex items-start gap-2.5 sm:gap-3">
              <BrandEmblem size={32} variant="seal" className="shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <h2 className="folio-title leading-snug">
                  {syn.archetypeTitle}
                </h2>
                <p className="folio-subtitle">
                  命造：<strong className="text-[var(--text-main)]">{userName}</strong> ｜ {syn.currentDaYunBrief} ｜ {data.meta.targetYear} {ap?.ganZhi || ""} 流年卷
                </p>
              </div>
            </div>
          </div>

          <EditorialTierRail
            actions={
              <>
                {overviewGuide}
                <button
                  type="button"
                  onClick={() => onNavigate("personal")}
                  className="text-xs px-3 py-1.5 rounded-md btn-secondary font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 tone-brand" />
                  個人剖析
                </button>
              </>
            }
            tags={
              <>
                <span className="tag-verdict pill-cinnabar">{syn.overallGrade}</span>
                <span className={`tag-verdict ${phasePillClass}`}>
                  {data.meta.targetYear} 盤勢：{syn.currentPhaseTag}
                </span>
                <span className="tier-tag-static font-mono">
                  <span className="text-[var(--text-muted)]">綜合</span>
                  <strong className="text-[var(--text-main)]"><AnimatedNumber value={syn.overallScore} /></strong>
                  <span className="text-[var(--text-muted)]">/100 · {scoreBandLabel(syn.overallScore)}</span>
                </span>
              </>
            }
            meta={
              <span className="tier-meta-item">
                真太陽時 {data.bazi.trueSolar.trueSolarTime} ｜ {SCORE_BASELINE_NOTE}
              </span>
            }
          />
        </div>

        {/* 字卡第一屏：結論先行（標來源）＋三關鍵發現＋下一步 */}
        <div className="relative z-10 exhibit-plate p-4 sm:p-6 space-y-4">
          <p className="exhibit-caption">結論字卡 · {data.meta.targetYear} {ap?.ganZhi || ""} 流年</p>
          <p className="font-serif-editorial text-lg sm:text-[22px] leading-[1.75] text-[var(--text-main)] max-w-[42ch]">
            {verdictUnits[0]?.text ?? conclusionSentence}
          </p>
          <p className="text-[13px] leading-[1.85] text-[var(--text-secondary)] max-w-[62ch]">
            {verdictUnits[1]?.text ?? gapSentence} <span className="source-label">{verdictUnits[1] ? verdictSourceLabel(verdictUnits[1]) : ""} · 東 {eastScore}／西 {westScore}</span>
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px] leading-relaxed">
            <li className="border-t border-[var(--border-subtle)] pt-2.5">
              <span className="exhibit-caption block">發現一 · 最強軸</span>
              {topAxis?.label} {topAxis?.score} 分。{radarSentence}
            </li>
            <li className="border-t border-[var(--border-subtle)] pt-2.5">
              <span className="exhibit-caption block">發現二 · 宜守軸</span>
              {lowAxis?.label} {lowAxis?.score} 分，先守底盤、緩加碼。
              <span className="source-label ml-1">六維雷達</span>
            </li>
            <li className="border-t border-[var(--border-subtle)] pt-2.5">
              <span className="exhibit-caption block">發現三 · 今年期別</span>
              {syn.currentPhaseTag}。{shareShortText}
              <span className="source-label ml-1">十脈合參</span>
            </li>
          </ol>
          <div className="flex flex-wrap items-center gap-2">
            <span className="exhibit-caption mr-1">下一步</span>
            <button type="button" onClick={() => onNavigate("personal")} className="min-h-[40px] px-3 py-1.5 rounded-[3px] btn-imperial text-xs font-medium cursor-pointer">看個人剖析</button>
            <button type="button" onClick={() => onNavigate("cross")} className="min-h-[40px] px-3 py-1.5 rounded-[3px] btn-secondary text-xs font-medium cursor-pointer">看東西對照</button>
            <button type="button" onClick={() => onNavigate("timing")} className="min-h-[40px] px-3 py-1.5 rounded-[3px] btn-secondary text-xs font-medium cursor-pointer">挑好日子</button>
          </div>
          <ResultShareBar title={`GENSHU 總覽 · ${userName}`} conclusion={`${conclusionSentence}${shareShortText}`} />
        </div>

        {/* Hero 2-Column Core */}
        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Left: Poetic Couplet + Live Annual Pulse */}
          <div className="xl:col-span-7 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {(data.bazi.trueSolar.dstApplied?.active ||
                data.bazi.trueSolar.boundaryGuard?.nearShichenBoundary ||
                data.bazi.trueSolar.conventionVariance?.hourPillarVaries ||
                data.bazi.trueSolar.conventionVariance?.dayPillarVaries) && (
                <div className="rounded-[3px] surface-elevated border border-[var(--accent-gold)]/40 px-3.5 py-2.5 text-xs space-y-1">
                  {data.bazi.trueSolar.dstApplied?.active && (
                    <div className="flex items-start gap-1.5 text-[var(--text-main)]">
                      <ShieldAlert className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
                      <span>
                        <strong>{data.bazi.trueSolar.dstApplied.region}：</strong>
                        {data.bazi.trueSolar.dstApplied.note}
                      </span>
                    </div>
                  )}
                  {data.bazi.trueSolar.boundaryGuard?.warning && (
                    <div className="flex items-start gap-1.5 text-[var(--text-main)]">
                      <AlertTriangle className="w-3.5 h-3.5 tone-cinnabar shrink-0 mt-0.5" />
                      <span>{data.bazi.trueSolar.boundaryGuard.warning}</span>
                    </div>
                  )}
                  {data.bazi.trueSolar.conventionVariance?.note && (
                    <div className="flex items-start gap-1.5 text-[var(--text-main)]">
                      <ShieldAlert className="w-3.5 h-3.5 tone-brand shrink-0 mt-0.5" />
                      <span>
                        <strong>三口徑時辰核對：</strong>
                        {data.bazi.trueSolar.conventionVariance.note}
                      </span>
                    </div>
                  )}
                </div>
              )}
              <EvidenceDrawerBadge
                label="查看全盤定調依據"
                nodes={[
                  {
                    id: "ev-bazi",
                    system: "子平八字",
                    factor: `${data.bazi.dayMaster.gan}${data.bazi.dayMaster.element}・${data.bazi.dayMaster.strengthLabel}`,
                    ruleCode: "BZ-DM-01",
                    basis: `真太陽時 ${data.bazi.trueSolar.trueSolarTime}（${data.bazi.trueSolar.shichenName}），喜用：${data.bazi.dayMaster.xiYong.join("、")}。`,
                    polarity: "support",
                  },
                  {
                    id: "ev-ziwei",
                    system: "紫微斗數",
                    factor: `${data.ziwei.fiveElementsClass}・${data.ziwei.palaces.find((p) => p.name.includes("命"))?.majorStars.map((s) => s.name).join("／") || "命宮借星"}`,
                    ruleCode: "ZW-MG-02",
                    basis: `${data.ziwei.fiveElementsClass}，${data.meta.targetYear}年流年四化聯動全盤十二宮。`,
                    polarity: "neutral",
                  },
                  {
                    id: "ev-astro",
                    system: "西洋星盤",
                    factor: `太陽${data.natalChart.sunSign}・月亮${data.natalChart.moonSign}・上升${data.natalChart.ascendantSign}`,
                    ruleCode: "AS-B3-03",
                    basis: `七政四餘星氣：${data.natalChart.qizhengSiyu?.regime || "中和守成"}。`,
                    polarity: "support",
                  },
                  {
                    id: "ev-hd",
                    system: "人類圖",
                    factor: `${data.humanDesign.type}・${data.humanDesign.profile}・${data.humanDesign.authority}`,
                    ruleCode: "HD-AU-04",
                    basis: `核心策略為「${data.humanDesign.strategy}」。`,
                    polarity: "support",
                  },
                ]}
              />

              {/* Song-Edition Poetic Couplet Calligraphy Plate */}
              <div className="song-couplet-plate space-y-2">
                <div className="text-[11.5px] tracking-[0.22em] tone-gold font-semibold flex items-center justify-between gap-2">
                  <span>典籍判詞 · 命格詩批</span>
                  {ap && <span className="tag-neutral tracking-normal font-sans text-xs">{ap.ganTenGod} × {ap.zhiTenGod}</span>}
                </div>
                <p className="font-serif-editorial text-base sm:text-[19px] font-semibold tracking-[0.14em] leading-[1.85] text-[var(--text-main)]">
                  {syn.poeticCouplet[0]}，{syn.poeticCouplet[1]}。
                </p>
              </div>

              <div className="editorial-prose">
                <p>{syn.currentPhaseSummary}</p>
              </div>
            </div>

            {/* East-West ribbon folded to second layer */}
            <details className="exhibit-fold">
              <summary>數據牆 · 東西十脈共識讀數</summary>
            <div className="rounded-[4px] p-3.5 bg-[var(--bg-card-elevated)]/65 border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold tone-gold flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5" />
                    <TermExplain term="十脈共振" label="東西十脈即時共識" className="font-semibold tone-gold" />
                  </span>
                  <span className="tag-neutral">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)]" />
                    強共識 {data.crossVerification.strongSignalsCount}/{data.crossVerification.dimensions.length} 維
                  </span>
                  {data.crossVerification.eastWestSyncScore !== undefined && (
                    <span className="tag-neutral font-mono">
                      東西同頻 {data.crossVerification.eastWestSyncScore}%
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("cross")}
                  className="text-[11.5px] font-semibold tone-cinnabar inline-flex items-center gap-0.5 hover:underline cursor-pointer"
                >
                  檢視 6×10 矩陣
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

              {/* Dual East vs West Progress Split */}
              <div className="grid grid-cols-2 gap-2.5 text-[11.5px]">
                <div className="surface-card rounded-[4px] px-2.5 py-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">東方五脈均分</span>
                    <span className="font-mono font-semibold tone-jade">
                      {data.crossVerification.eastAvgScore ?? data.crossVerification.overallResonanceScore}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-jade)]"
                      style={{
                        width: `${data.crossVerification.eastAvgScore ?? data.crossVerification.overallResonanceScore}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="surface-card rounded-[4px] px-2.5 py-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">西方全球五脈均分</span>
                    <span className="font-mono font-semibold tone-gold">
                      {data.crossVerification.westAvgScore ?? data.crossVerification.overallResonanceScore}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-gold)]"
                      style={{
                        width: `${data.crossVerification.westAvgScore ?? data.crossVerification.overallResonanceScore}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            </details>
          </div>

          {/* Right: 6-Dimension Energy Radar + Interactive Axis Detail */}
          <div className="xl:col-span-5 surface-elevated rounded-[3px] p-4 flex flex-col justify-between gap-2.5 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif-editorial font-semibold text-sm tracking-wider">
                  六維盤勢能量雷達
                </h3>
                <p className="text-[11.5px] text-[var(--text-muted)]">
                  與十脈加權驗證 100% 同步・點選看詳解
                </p>
              </div>
              <span className="tag-metric pill-gold font-mono">
                共振 <AnimatedNumber value={data.crossVerification.overallResonanceScore} suffix="%" />
              </span>
            </div>

            <SixDimRadarChart
              axes={syn.radarAxes}
              selectedKey={selectedAxisKey}
              onSelect={setSelectedAxisKey}
            />

            <div className="surface-card rounded-[3px] p-3 space-y-1 text-xs border border-[var(--border-subtle)]/70">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-sm font-serif-editorial">{activeAxis.label}</span>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11.5px] font-semibold ${
                      activeAxis.score >= 80
                        ? "pill-jade"
                        : activeAxis.score >= 65
                        ? "pill-gold"
                        : "pill-cinnabar"
                    }`}
                  >
                    {activeAxis.tag}
                  </span>
                  <span className="font-mono font-semibold tone-cinnabar">{activeAxis.score} 分</span>
                </div>
              </div>
              <div className="space-y-1.5">
                {activeAxis.plainReason && (
                  <p className="text-[12.5px] text-[var(--text-main)]/92 leading-[1.78]">
                    {activeAxis.plainReason}
                  </p>
                )}
                {(activeAxis.reason || !activeAxis.plainReason) && (
                  <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                    {activeAxis.plainReason ? `推演依據：${activeAxis.reason}` : activeAxis.reason}
                  </p>
                )}
              </div>
              {onNavigate && (
                <div className="pt-2 mt-1.5 border-t border-[var(--border-subtle)]/60 flex items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-muted)] truncate">
                    對應專論：
                    {activeAxis.key === "foundation"
                      ? "性格操作手冊"
                      : activeAxis.key === "career"
                      ? "事業與談薪"
                      : activeAxis.key === "wealth"
                      ? "財富與風控"
                      : activeAxis.key === "relationship"
                      ? "伴侶與人際"
                      : activeAxis.key === "resilience"
                      ? "健康與精力"
                      : "年度流月節奏"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate("personal")}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold tone-brand hover:underline cursor-pointer shrink-0"
                  >
                    進入專論深讀
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Lunar / Unknown-Time Notices */}
      {(data.meta.calendarConvertedFrom || data.meta.unknownTimeNotice) && (
        <div className="surface-elevated rounded-[3px] p-3.5 text-xs space-y-1 border border-[var(--border-strong)]">
          {data.meta.calendarConvertedFrom && (
            <div>
              <strong className="tone-gold">農曆自動換算：</strong>
              {data.meta.calendarConvertedFrom}
            </div>
          )}
          {data.meta.unknownTimeNotice && (
            <div className="tone-ochre font-semibold flex items-start gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{data.meta.unknownTimeNotice}</span>
            </div>
          )}
        </div>
      )}

      {/* v12.72 Daily Sky, Box Breathing & Local Grounding Journal */}
      <DailySkyRitualCard
        data={data}
        onNavigate={onNavigate}
        onOpenRunes={onOpenRunes}
      />

      {/* v11.3 Unified 4-Tab Executive Reading Hub (Replaces 7 Stacked Vertical Sections!) */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 border border-[var(--border-strong)]/65">
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
          <div
            role="tablist"
            aria-label="核心總覽策展分頁"
            className="segmented-track inline-flex flex-wrap items-center gap-1 rounded-[4px] p-1 text-xs"
          >
            {([
              {
                id: "narrative",
                label: "01 · 白話總覽",
                badge: syn.fourActNarrative ? `喜用${syn.fourActNarrative.voiceElement}` : undefined,
              },
              {
                id: "calibration",
                label: "02 · 寫實校準",
                badge: syn.realLifeCalibration?.lifeBaselineProfile ? "5軸" : "事件",
              },
              {
                id: "temporal",
                label: "03 · 時間縱深",
                badge: syn.temporalLayerNarrative?.arcTag?.split(" × ")[0],
              },
              {
                id: "conflict",
                label: "04 · 派系仲裁",
                badge: syn.schoolConflictReport ? `張力 ${syn.schoolConflictReport.overallTensionIndex}` : undefined,
              },
              {
                id: "telemetry",
                label: "05 · 十脈訊號",
                badge: "10脈",
              },
            ] as const).map((tab) => {
              const active = execHubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setExecHubTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[11.5px] font-mono px-1.5 py-0.5 rounded ${
                        active ? "bg-black/20 text-[var(--btn-primary-text)]" : "surface-card text-[var(--text-muted)]"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <span className="text-[11.5px] text-[var(--text-muted)]">
            {"依 01 → 05 閱讀路徑逐步展開，白話與原典分層呈現"}
          </span>
        </div>

        {/* HUB TAB 1: Focused 30-Second Plain Overview & Honest Verdict */}
        {execHubTab === "narrative" && (
          <div className="space-y-4">
            {syn.plainLanguageDigest && (
              <PlainNarrativeCompanionCard
                digest={syn.plainLanguageDigest}
                threeYearRoadmap={syn.proStrategicDossier?.threeYearRoadmap}
                targetYear={ap?.year || new Date().getFullYear()}
                userName={userName}
                onJumpStrategy={() => {
                  setOverviewTab("strategy");
                  setStrategySubTab("roadmap");
                  setTimeout(() => {
                    document
                      .getElementById("overview-deep-tabs")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 60);
                }}
              />
            )}

            {syn.honestVerdict && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-editorial text-sm sm:text-base font-semibold flex items-center gap-2">
                    <span className="seal-stamp seal-stamp-hanko">直斷</span>
                    十脈客觀總斷・好壞明講
                  </h3>
                  <span className="tag-verdict pill-gold">{syn.honestVerdict.stanceLabel}</span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-[13px]">
                  <div className="editorial-callout callout-jade space-y-1">
                    <div className="font-serif-editorial font-semibold text-xs tone-jade flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      核心優勢
                    </div>
                    <p className="editorial-prose-compact">{syn.honestVerdict.brightSide}</p>
                  </div>
                  <div className="editorial-callout callout-cinnabar space-y-1">
                    <div className="font-serif-editorial font-semibold text-xs tone-cinnabar flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      需要留意的代價
                    </div>
                    <p className="editorial-prose-compact">{syn.honestVerdict.hardTruth}</p>
                  </div>
                </div>
                <div className="editorial-callout callout-brand text-[13.5px] leading-[1.82] font-medium text-[var(--text-main)]">
                  <strong className="font-serif-editorial font-semibold tone-brand mr-1.5">▸ 最終定論（跨系統合參視角）：</strong>
                  {syn.honestVerdict.decisiveConclusion.replace(/^最終總斷：/, "")}
                </div>
                {/* 策展人註解：不同系統結論並存是特色，不是矛盾——標明各自看什麼 */}
                <p className="text-[12px] leading-[1.8] text-[var(--text-muted)] border-l-2 border-[var(--accent-gold)] pl-3">
                  策展註解：本頁結論來自不同視角——「天生底色」看本命格局（你是什麼底盤），
                  「今年體感」看今年盤勢（今年走什麼節奏），「最終定論」是跨系統合參。
                  若底盤說攻、今年說守，兩者都成立：底盤強的人在守的年份，做法是把力氣收進
                  代表作與現金流，等節奏轉攻再放大；八字看攻、紫微看守時亦同理——
                  先分清「我是什麼」與「今年適合怎麼走」，再決定行動，不必二選一。
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
              <span className="text-[var(--text-muted)]">
                想看今年最有感的現實事件領域、人生底盤五軸與個人使用說明書？
              </span>
              <button
                type="button"
                onClick={() => setExecHubTab("calibration")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] btn-secondary font-semibold cursor-pointer touch-manipulation"
              >
                下一步：02 · 寫實校準與人生底盤
                <ArrowRight className="w-3.5 h-3.5 tone-brand" />
              </button>
            </div>
          </div>
        )}

        {/* HUB TAB 2: Dedicated Real-Life Calibration & Personal Manual */}
        {execHubTab === "calibration" && (
          <div className="space-y-4">
            {syn.realLifeCalibration && (
              <RealLifeCalibrationCard report={syn.realLifeCalibration} />
            )}

            <ProgressiveDrawer
              title="個人原廠使用說明書（決策開關・充電方式・人際雷區）"
              subtitle="整合八字、紫微、西洋占星與人類圖的日常操作手冊，點此展開快速對照"
              badge="操作手冊"
              icon={<Fingerprint className="w-4 h-4 tone-gold" />}
              defaultOpen={false}
            >
              <HumanManualCard data={data} userName={userName} onJumpTab={onNavigate} />
            </ProgressiveDrawer>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
              <span className="text-[var(--text-muted)]">
                接著從「本命 × 十年大運 × 流年」三層時間縱深看長期走勢與四幕敘事
              </span>
              <button
                type="button"
                onClick={() => setExecHubTab("temporal")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] btn-secondary font-semibold cursor-pointer touch-manipulation"
              >
                下一步：03 · 時間縱深與四幕敘事
                <ArrowRight className="w-3.5 h-3.5 tone-brand" />
              </button>
            </div>
          </div>
        )}

        {/* HUB TAB 2: 3-Layer Temporal Depth + Annual Phase x WuXing Strategy */}
        {execHubTab === "temporal" && (
          <div className="space-y-5">
            {syn.temporalLayerNarrative && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11.5px] font-semibold tracking-wider uppercase tone-gold">本命 × 十年大運 × 流年・三層時間縱深</div>
                    <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-main)]">{syn.temporalLayerNarrative.arcTitle}</h3>
                  </div>
                  <span className="tag-verdict pill-gold">{syn.temporalLayerNarrative.arcTag}</span>
                </div>
                <p className="text-[13.5px] leading-[1.85] text-[var(--text-main)]/93">{syn.temporalLayerNarrative.horizonSummary}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {syn.temporalLayerNarrative.layers.map((ly) => (
                    <div key={ly.layer} className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">{ly.layer}</span>
                        <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-semibold ${
                          ly.statusTone === "jade" ? "pill-jade" : ly.statusTone === "cinnabar" ? "pill-cinnabar" : ly.statusTone === "indigo" ? "pill-indigo" : "pill-gold"
                        }`}>{ly.label}</span>
                      </div>
                      <p className="text-[12.5px] leading-[1.76] text-[var(--text-secondary)]">{ly.narrative}</p>
                    </div>
                  ))}
                </div>
                <div className="editorial-callout callout-jade text-[13px] leading-[1.82] text-[var(--text-main)]/94">
                  <strong className="tone-jade font-semibold mr-1.5">▸ 跨年長線操作策略：</strong>
                  {syn.temporalLayerNarrative.multiYearStrategy}
                </div>
              </div>
            )}

            {syn.phaseDeepDossier && (
              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11.5px] font-semibold tracking-wider uppercase tone-brand">{data.meta.targetYear} 年度盤勢 × 喜用五行三階段策論</div>
                    <h4 className="font-serif-editorial text-base font-semibold text-[var(--text-main)]">{syn.phaseDeepDossier.phaseHeadline}</h4>
                  </div>
                  <span className="tag-neutral text-[11.5px] font-semibold">{syn.currentPhaseTag} × 喜用{syn.luckyElementsGuide.xiYong[0]}</span>
                </div>
                <div className="surface-elevated rounded-[3px] px-4 py-2.5 border border-[var(--border-subtle)] text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-main)] mr-1">盤勢推導依據：</strong>
                  {syn.phaseDeepDossier.derivationBasis}
                </div>
                <div className="editorial-prose text-[13px] leading-[1.85] space-y-2 text-[var(--text-main)]/93">
                  {syn.phaseDeepDossier.phaseEssay.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {syn.phaseDeepDossier.stagedAnnualMilestones.map((m, i) => (
                    <div key={m.stage} className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-serif-editorial text-xs font-semibold tone-brand">{m.stage}</span>
                        <span className="text-[11.5px] font-mono px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">{m.timeframe}</span>
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-main)]">{i + 1}. {m.objective}</div>
                      <p className="text-[12px] leading-[1.7] text-[var(--text-secondary)]">{m.deliverable}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px]">
                  <div className="editorial-callout callout-cinnabar space-y-1">
                    <div className="font-semibold tone-cinnabar text-xs">此盤勢最易忽略的盲點</div>
                    <p className="leading-[1.75] text-[var(--text-main)]/90">{syn.phaseDeepDossier.blindspotAlert}</p>
                  </div>
                  <div className="editorial-callout callout-gold space-y-1">
                    <div className="font-semibold tone-gold text-xs">年度決策羅盤自檢</div>
                    <p className="leading-[1.75] text-[var(--text-main)]/92 font-medium">「{syn.phaseDeepDossier.annualSelfCheck}」</p>
                  </div>
                </div>
              </div>
            )}

            {syn.fourActNarrative?.everydayStory && (
              <div className="editorial-callout callout-gold space-y-2">
                <div className="font-serif-editorial text-sm font-semibold tone-gold">
                  {syn.fourActNarrative.everydayStory.headline}
                </div>
                <div className="space-y-2 text-[13.5px] leading-[1.88] text-[var(--text-main)]/94">
                  {syn.fourActNarrative.everydayStory.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            )}

            {syn.fourActNarrative && (
              <ProgressiveDrawer
                title={`四幕深度敘事卷宗・${syn.fourActNarrative.voiceTitle}`}
                subtitle={`「${syn.fourActNarrative.closingMotto}」`}
                badge={syn.fourActNarrative.architectureVariant}
                icon={<BookOpen className="w-4 h-4 tone-brand" />}
                defaultOpen={false}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {syn.fourActNarrative.acts.map((act) => (
                    <article key={act.actNumber} className="surface-card rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded pill-brand">{act.actNumber}</span>
                          <h4 className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)]">{act.actTitle}</h4>
                        </div>
                        <span className="text-xs text-[var(--text-muted)]">{act.subtitle}</span>
                      </div>
                      <p className="text-[12.5px] leading-[1.82] text-[var(--text-main)]/92">{act.body}</p>
                    </article>
                  ))}
                </div>
                <div className="antique-frame rounded-[3px] px-4 py-2.5 text-[13px] font-serif-editorial font-semibold text-[var(--text-main)]">
                  <span className="tone-brand mr-1.5">▸ 卷宗收束金句：</span>
                  「{syn.fourActNarrative.closingMotto}」
                </div>
              </ProgressiveDrawer>
            )}
          </div>
        )}

        {/* HUB TAB 3: Cross-School Conflict Graph & Layered Arbitration */}
        {execHubTab === "conflict" && syn.schoolConflictReport && (
          <SchoolConflictArbitrationChamber report={syn.schoolConflictReport} />
        )}

        {/* HUB TAB 4: Pro Signal Telemetry Deck + Ten-System Panorama Matrix & Classics */}
        {execHubTab === "telemetry" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs text-[var(--text-muted)]">
                彙整十脈核心訊號、流年觸發佇列與七大古籍原典核帳
              </span>
              <button
                type="button"
                onClick={() => setExpandAllAudit((v) => !v)}
                className="text-xs px-3 py-1.5 rounded-md btn-secondary font-semibold cursor-pointer touch-manipulation"
              >
                {expandAllAudit ? "收合全部原典抽屜" : "展開全部原典抽屜"}
              </button>
            </div>
            <ProSignalTelemetryDeck
              data={data}
              title="十脈訊號與原典核帳總表"
              forceOpen={expandAllAudit}
            />
      {/* 1.5 Progressive Drawer: Ten-System Panorama Matrix & Classical Books Synthesis */}
      <ProgressiveDrawer
        title="十脈全息快覽矩陣 × 古典典籍原典跨脈核帳"
        subtitle="東方五脈（八字・紫微・奇門・飛星・易經）× 西方五脈（占星・人類圖・塔羅・靈數・盧恩）與七大古籍原典直達"
        badge="10 脈 × 古籍原典"
        icon={<Layers className="w-4 h-4 tone-brand" />}
        syncOpen={expandAllAudit}
      >
      <div className="space-y-5">
        {/* 10-System Interactive Panorama Dock (East 5 × West 5) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[11.5px] text-[var(--text-muted)] flex-wrap gap-2">
            <span className="section-kicker">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]" />
              十脈全息快覽矩陣（點擊任一體系直達專頁詳盤）
            </span>
            <span className="hidden sm:inline text-xs">東方五脈（天青標）× 西方全球五脈（茶金標）</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {tenSystemCards.map((sys) => (
              <button
                key={sys.key}
                type="button"
                onClick={() => (sys.isRune && onOpenRunes ? onOpenRunes() : onNavigate(sys.tab))}
                className="surface-elevated card-interactive rounded-[4px] px-3 py-2.5 text-left border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] cursor-pointer group active:scale-[0.98] space-y-1"
              >
                <div className="flex items-center justify-between gap-1 text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-[var(--text-muted)]">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        sys.camp === "東" ? "bg-[var(--accent-jade)]" : "bg-[var(--accent-gold)]"
                      }`}
                    />
                    {sys.label}
                  </span>
                  <span className="tag-neutral px-1.5 py-0 text-xs font-mono">{sys.score}</span>
                </div>
                <div className="font-serif-editorial text-[12.5px] font-semibold text-[var(--text-main)] truncate group-hover:tone-brand">
                  {sys.value}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Classical Books Cross-Canon Synthesis Strip (Directly pulls from 5 Classical DBs!) */}
        {(() => {
          const allStems = data.bazi.pillars.flatMap((p) => [
            p.gan,
            ...(p.hiddenStems || []).map((h) => h.gan),
          ]);
          const qt = auditQiongtongAndDitiansui({
            dayMaster: data.bazi.dayMaster.gan,
            monthBranch: data.bazi.pillars[1]?.zhi || "寅",
            allStemsAndHidden: allStems,
          });
          const zw = matchZiWeiClassicalVerses(data.ziwei.palaces);
          const astroC = analyzeAstroClassics({
            planets: data.natalChart.planets,
            ascendantSign: data.natalChart.ascendantSign,
            ascendantDegree: data.natalChart.ascendantDegree,
          });
          const sunGate = data.humanDesign.personality[0]?.gate;
          const gk = typeof sunGate === "number" ? lookupGeneKey(sunGate) : null;

          return (
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-between text-[11.5px] text-[var(--text-muted)] flex-wrap gap-1.5">
                <span className="font-semibold tracking-wider flex items-center gap-1.5 tone-gold">
                  <BookOpen className="w-3.5 h-3.5" />
                  古典典籍原典跨脈核帳（點擊直達專頁或彈窗全覽）
                </span>
                <button
                  type="button"
                  onClick={() => setClassicDossierOpen(true)}
                  className="px-2.5 py-1 rounded-md btn-secondary text-[11.5px] font-semibold cursor-pointer inline-flex items-center gap-1"
                >
                  <BookOpen className="w-3 h-3 tone-brand" />
                  彈窗全覽七大古籍批註
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {qt && (
                  <button
                    type="button"
                    onClick={() => onNavigate("bazi")}
                    className="surface-card card-interactive rounded-[3px] p-3.5 text-left border border-[var(--border-subtle)] cursor-pointer space-y-1.5"
                  >
                    <div className="text-xs font-semibold tone-cinnabar flex items-center justify-between gap-1">
                      <span>《窮通寶鑑》×《滴天髓》</span>
                      <span className="px-1.5 py-0.5 rounded pill-gold text-xs">{qt.grade.split("・")[0]}</span>
                    </div>
                    <div className="text-[13px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                      {qt.entry.dayMaster}生{qt.entry.monthBranch}月 · 調候「{qt.entry.priorityStems.join("、")}」
                    </div>
                    <div className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      {qt.ditiansui.title} · {qt.entry.climateDiagnosis}
                    </div>
                  </button>
                )}

                {zw.matched[0] && (
                  <button
                    type="button"
                    onClick={() => onNavigate("ziwei")}
                    className="surface-card card-interactive rounded-[3px] p-3.5 text-left border border-[var(--border-subtle)] cursor-pointer space-y-1.5"
                  >
                    <div className="text-xs font-semibold tone-gold flex items-center justify-between gap-1">
                      <span>《紫微全書・骨髓賦》</span>
                      <span className="px-1.5 py-0.5 rounded pill-jade text-xs">命中 {zw.matched.length} 條</span>
                    </div>
                    <div className="text-[13px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                      {zw.matched[0].name}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      「{zw.matched[0].originalVerse}」
                    </div>
                  </button>
                )}

                {astroC.sunDecan && (
                  <button
                    type="button"
                    onClick={() => onNavigate("natal")}
                    className="surface-card card-interactive rounded-[3px] p-3.5 text-left border border-[var(--border-subtle)] cursor-pointer space-y-1.5"
                  >
                    <div className="text-xs font-semibold tone-indigo flex items-center justify-between gap-1">
                      <span>古典 36 旬度 × 恆星</span>
                      {astroC.fixedStarHits[0] && (
                        <span className="px-1.5 py-0.5 rounded pill-indigo text-xs">
                          ☌ {astroC.fixedStarHits[0].star.nameEn}
                        </span>
                      )}
                    </div>
                    <div className="text-[13px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                      {astroC.sunDecan.signZh}第{astroC.sunDecan.decanNum}旬 · {astroC.sunDecan.titleZh}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      塔羅共振：{astroC.sunDecan.tarotCardZh}
                    </div>
                  </button>
                )}

                {gk && (
                  <button
                    type="button"
                    onClick={() => onNavigate("humandesign")}
                    className="surface-card card-interactive rounded-[3px] p-3.5 text-left border border-[var(--border-subtle)] cursor-pointer space-y-1.5"
                  >
                    <div className="text-xs font-semibold tone-jade flex items-center justify-between gap-1">
                      <span>基因天命 64 閘門</span>
                      <span className="px-1.5 py-0.5 rounded pill-jade text-xs">閘門 {gk.gate} · {gk.hexagramZh}卦</span>
                    </div>
                    <div className="text-[13px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                      {gk.shadowZh.split("（")[0]} → {gk.giftZh.split("（")[0]} → {gk.siddhiZh.split("（")[0]}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      {gk.upgradePractice}
                    </div>
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </div>
      </ProgressiveDrawer>

          </div>
        )}
      </section>

      {/* 2. Overview 4-Tab Master Command Bar with Framer Motion Sliding Pill */}
      <nav
        id="overview-deep-tabs"
        aria-label="全盤總論四大視角切換"
        className="segmented-track rounded-[4px] p-1 grid grid-cols-2 lg:grid-cols-4 gap-1 scroll-mt-20"
      >
        {OVERVIEW_TABS.map((t) => {
          const isActive = overviewTab === t.key;
          const IconComp =
            t.icon === "flame"
              ? Flame
              : t.icon === "book"
              ? BookOpen
              : t.icon === "crown"
              ? Crown
              : Compass;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setOverviewTab(t.key)}
              className={`relative rounded-md px-3 py-2 text-left transition-colors cursor-pointer ${
                isActive ? "tone-brand" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {isActive && (
                <m.div
                  layoutId="overview-studio-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/35"
                />
              )}
              <div className="relative z-10 flex items-center gap-2">
                <IconComp className={`w-4 h-4 shrink-0 ${isActive ? "tone-brand" : "opacity-65"}`} />
                <div className="min-w-0">
                  <div className="font-serif-editorial text-xs sm:text-sm font-semibold truncate">{t.label}</div>
                  <div className="text-[11.5px] text-[var(--text-muted)] truncate hidden sm:block">{t.sub}</div>
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* 3. Animated 4-Tab Content Stage */}
      <AnimatePresence initial={false}>
        {/* TAB 1: Annual 10-System Panorama & Interactive 12-Month Pulse */}
        {overviewTab === "annual" && (
          <m.div
            key="ov-annual"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {ap && (
              <section className="surface-card rounded-[3px] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
                  <div className="space-y-1">
                    <div className="text-[11.5px] font-semibold tracking-wider tone-cinnabar flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" />
                      十脈專屬流年司令台 · 八字太歲 × 紫微四化 × 歲運靈數飛星合參
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-xl font-semibold text-[var(--text-main)]">
                      {ap.annualThemeTitle}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs px-2.5 py-1 rounded-full pill-gold font-semibold">
                      納音：{ap.naYin}
                    </span>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-mono font-semibold ${
                        ap.annualScore >= 76
                          ? "pill-jade"
                          : ap.annualScore >= 60
                          ? "pill-gold"
                          : "pill-cinnabar"
                      }`}
                    >
                      流年評分 {ap.annualScore} / 100
                    </span>
                  </div>
                </div>

                {/* Annual Verdict Highlight */}
                <div className="surface-elevated rounded-[3px] p-4 border-l-2 border-[var(--accent-gold)] text-xs sm:text-[13.5px] leading-[1.85] text-[var(--text-main)]/94">
                  {ap.annualVerdict}
                </div>

                {/* 6-System Target-Year Synchronized Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[var(--text-muted)]">道教太歲星君</span>
                      <span
                        className={`text-[11.5px] px-2 py-0.5 rounded-full font-semibold ${
                          ap.taiSuiTypes.length > 0 ? "pill-cinnabar" : "pill-jade"
                        }`}
                      >
                        {ap.taiSuiStatus}
                      </span>
                    </div>
                    <div className="font-serif-editorial font-semibold text-sm tone-cinnabar">
                      {ap.taiSuiGeneral}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      {ap.taiSuiTypes.length > 0
                        ? `引動：${ap.taiSuiTypes.join("・")}`
                        : "今年無犯太歲刑沖，氣場安穩"}
                    </div>
                  </div>

                  <div className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[var(--text-muted)]">紫微流年命宮</span>
                      <span
                        className={`text-[11.5px] px-2 py-0.5 rounded-full font-mono font-semibold ${
                          ap.ziweiPressureScore >= 65 ? "pill-cinnabar" : "pill-jade"
                        }`}
                      >
                        壓力 {ap.ziweiPressureScore}/100
                      </span>
                    </div>
                    <div className="font-serif-editorial font-semibold text-sm tone-gold">
                      流年走入【{ap.ziweiYearlyPalace}】
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {ap.ziweiYearlyMutagens.length > 0
                        ? ap.ziweiYearlyMutagens.slice(0, 2).join(" ｜ ")
                        : "四化平穩過渡"}
                    </div>
                  </div>

                  <div className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[var(--text-muted)]">希臘歲運 × 流年靈數</span>
                      <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                        {ap.personalYearNumber ? `靈數 ${ap.personalYearNumber} 號` : "歲運主軸"}
                      </span>
                    </div>
                    <div className="font-serif-editorial font-semibold text-sm tone-indigo">
                      {ap.profectionHouse
                        ? `第 ${ap.profectionHouse} 宮・主星 ${ap.profectionTimeLord}`
                        : ap.personalYearTheme || "年度週期推進"}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {ap.personalYearTheme ? `${ap.personalYearTheme} · ` : ""}
                      {ap.tarotYearCard ? `塔羅：${ap.tarotYearCard}` : ap.profectionTheme || ""}
                    </div>
                  </div>

                  <div className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)] sm:col-span-2 lg:col-span-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11.5px] font-semibold tone-gold">
                        九宮飛星流年空間佈局：{ap.flyingStarCenter}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                        {ap.topProsperityDir && (
                          <span className="px-2 py-0.5 rounded-full pill-jade font-semibold">
                            當旺方：{ap.topProsperityDir.split("（")[0]}
                          </span>
                        )}
                        {ap.topWealthDir && (
                          <span className="px-2 py-0.5 rounded-full pill-gold font-semibold">
                            財位：{ap.topWealthDir.split("（")[0]}
                          </span>
                        )}
                        {ap.avoidFiveYellowDir && (
                          <span className="px-2 py-0.5 rounded-full pill-cinnabar font-semibold">
                            避五黃：{ap.avoidFiveYellowDir.split("（")[0]}
                          </span>
                        )}
                      </div>
                    </div>
                    {ap.natalTriggers.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-[var(--border-subtle)]/70">
                        <span className="text-xs font-semibold text-[var(--text-muted)]">原局流年互動：</span>
                        {ap.natalTriggers.slice(0, 3).map((tr, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] text-[var(--text-main)]"
                          >
                            {tr}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Recharts 12-Month Rhythm Chart (Click any month bar for unique Ten-God strategy!) */}
                {monthlyRhythm.length === 12 && (
                  <div className="surface-elevated rounded-[3px] p-4 space-y-3 border border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-serif-editorial font-semibold text-sm flex items-center gap-1.5">
                          <CalendarRange className="w-4 h-4 tone-cinnabar" />
                          {ap.year} 年五虎遁月・十二流月能量脈動（點擊任一月份柱狀看當月專屬打法）
                        </h4>
                        <p className="text-[11.5px] text-[var(--text-muted)]">
                          松石綠＝旺運衝刺（≥78）、古金色＝穩步積累、硃砂紅＝宜守控險（≤58），與八字及個人剖析 100% 同源
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate("bazi")}
                        className="text-[11.5px] font-semibold tone-jade hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        前往八字流月詳盤 <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="w-full h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={monthlyRhythm.map((m, idx) => ({
                            idx,
                            name: m.monthName,
                            ganZhi: m.ganZhi,
                            tenGod: m.ganTenGod,
                            score: m.score,
                            fav: m.favorability,
                          }))}
                          margin={{ top: 8, right: 6, left: -24, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                          <XAxis
                            dataKey="name"
                            tick={{ fill: "var(--text-main)", fontSize: 10.5, fontWeight: 600 }}
                          />
                          <YAxis domain={[35, 100]} tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                          <Tooltip
                            content={({ active, payload }) => {
                              if (!active || !payload?.length) return null;
                              const r = payload[0].payload;
                              return (
                                <div className="surface-card rounded-[3px] px-3 py-2 border border-[var(--border-strong)] text-xs">
                                  <div className="font-serif-editorial font-semibold">
                                    {r.name} · {r.ganZhi}（{r.tenGod}）
                                  </div>
                                  <div className="font-mono font-semibold tone-cinnabar mt-0.5">
                                    {r.score} 分 · {r.fav}
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Bar
                            dataKey="score"
                            radius={[6, 6, 0, 0]}
                            onClick={(_barData, index) => {
                              if (typeof index === "number") setModalMonthIdx(index);
                            }}
                            className="cursor-pointer"
                          >
                            {monthlyRhythm.map((m, idx) => {
                              const fill =
                                m.score >= 78 ? "var(--accent-jade)" : m.score <= 58 ? "var(--accent-cinnabar)" : "var(--accent-gold)";
                              return (
                                <Cell
                                  key={m.monthName}
                                  fill={fill}
                                  fillOpacity={idx === modalMonthIdx ? 1 : 0.82}
                                  stroke={idx === modalMonthIdx ? "var(--text-main)" : "none"}
                                  strokeWidth={idx === modalMonthIdx ? 1.5 : 0}
                                />
                              );
                            })}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {/* Peak Windows vs Caution Windows */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                  <div className="surface-elevated rounded-[4px] p-4 space-y-2 border-l-2 border-[var(--accent-jade)]">
                    <div className="font-serif-editorial font-semibold text-sm tone-jade flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {ap.year} 三大黃金衝刺月（高勝率出手窗）
                    </div>
                    <div className="space-y-1.5">
                      {ap.peakMonths.map((pm) => (
                        <div key={pm.monthName} className="surface-card rounded-[4px] px-3 py-2 space-y-0.5">
                          <div className="flex items-center justify-between font-semibold">
                            <span>
                              {pm.monthName} · {pm.ganZhi}（{pm.ganTenGod}）
                            </span>
                            <span className="font-mono tone-jade">{pm.score} 分</span>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{pm.tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="surface-elevated rounded-[4px] p-4 space-y-2 border-l-2 border-[var(--accent-cinnabar)]">
                    <div className="font-serif-editorial font-semibold text-sm tone-cinnabar flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      {ap.year} 須守成控險月（嚴防衝動與波動）
                    </div>
                    <div className="space-y-1.5">
                      {ap.cautionMonths.map((cm) => (
                        <div key={cm.monthName} className="surface-card rounded-[4px] px-3 py-2 space-y-0.5">
                          <div className="flex items-center justify-between font-semibold">
                            <span>
                              {cm.monthName} · {cm.ganZhi}（{cm.ganTenGod}）
                            </span>
                            <span className="font-mono tone-cinnabar">{cm.score} 分</span>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{cm.tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Daily XiaoLiuRen Pulse + Instant Divination Shortcuts */}
            <section className="antique-frame rounded-[3px] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold tone-indigo">
                    今日小六壬微觀速占 · {data.dailyFortune.lunarDateText}
                  </span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                      data.dailyFortune.score >= 80
                        ? "pill-jade"
                        : data.dailyFortune.score >= 60
                        ? "pill-gold"
                        : "pill-cinnabar"
                    }`}
                  >
                    {data.dailyFortune.palace} · {data.dailyFortune.luckLevel}（{data.dailyFortune.score}分）
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-main)]/92">
                  {data.dailyFortune.meaning} <strong className="tone-gold">{data.dailyFortune.dailyActionTip}</strong>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                <button
                  type="button"
                  onClick={() => onNavigate("kline")}
                  className="text-[11.5px] px-2.5 py-1.5 rounded-[4px] surface-elevated font-semibold hover:border-[var(--border-strong)] cursor-pointer flex items-center gap-1"
                >
                  <Layers className="w-3 h-3 tone-gold" />
                  45年運勢K線
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("tools")}
                  className="text-[11.5px] px-2.5 py-1.5 rounded-[4px] surface-elevated font-semibold hover:border-[var(--border-strong)] cursor-pointer flex items-center gap-1"
                >
                  <Orbit className="w-3 h-3 tone-indigo" />
                  合盤 / 7日擇吉
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("tarot")}
                  className="text-[11.5px] px-2.5 py-1.5 rounded-[4px] surface-elevated font-semibold hover:border-[var(--border-strong)] cursor-pointer flex items-center gap-1"
                >
                  <Wand2 className="w-3 h-3 tone-cinnabar" />
                  偉特塔羅
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("liuyao")}
                  className="text-[11.5px] px-2.5 py-1.5 rounded-[4px] surface-elevated font-semibold hover:border-[var(--border-strong)] cursor-pointer flex items-center gap-1"
                >
                  <Fingerprint className="w-3 h-3 tone-jade" />
                  六爻六壬
                </button>
              </div>
            </section>
          </m.div>
        )}

        {/* TAB 2: Four Master Chapters Split Reader + SWOT Strategic Matrix */}
        {overviewTab === "chapters" && (
          <m.div
            key="ov-chapters"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {/* Clean 2×2 Master Chapter Cards -> Instant Editorial Reader Popup! */}
            <section className="surface-card rounded-[3px] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div>
                  <h3 className="font-serif-editorial text-lg font-semibold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 tone-cinnabar" />
                    大師四章 · 十脈合參完整批示
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    點擊任一章節即以沉浸式彈出視窗閱讀全文（支援視窗內直接切換上一章／下一章，免上下滑動）。
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {syn.chapters.map((ch, idx) => (
                  <button
                    key={ch.numeral}
                    type="button"
                    onClick={() => setModalChapterIdx(idx)}
                    className="w-full text-left surface-elevated rounded-[3px] p-4 sm:p-5 space-y-3 flex flex-col justify-between cursor-pointer border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-all active:scale-[0.99] group"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-[4px] seal-stamp seal-stamp-glyph flex items-center justify-center font-serif-editorial text-sm font-semibold shrink-0">
                            {ch.numeral}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs text-[var(--text-muted)] font-semibold truncate">
                              {ch.subtitle}
                            </div>
                            <h4 className="font-serif-editorial text-base font-semibold text-[var(--text-main)] truncate group-hover:tone-cinnabar">
                              {ch.title}
                            </h4>
                          </div>
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded-full surface-card border border-[var(--border-subtle)] font-semibold tone-gold shrink-0 inline-flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          詳解 ↗
                        </span>
                      </div>
                      <p className="text-xs font-semibold tone-cinnabar leading-relaxed line-clamp-2">
                        {ch.headline}
                      </p>
                      {(ch.brightSide || ch.hardTruth) && (
                        <div className="space-y-1 text-[11.5px] leading-relaxed">
                          {ch.brightSide && (
                            <div className="flex items-start gap-1.5 text-[var(--text-main)]/90 line-clamp-1">
                              <span className="px-1.5 py-0.5 rounded pill-jade font-semibold text-[11.5px] shrink-0">好</span>
                              <span className="truncate">{ch.brightSide}</span>
                            </div>
                          )}
                          {ch.hardTruth && (
                            <div className="flex items-start gap-1.5 text-[var(--text-muted)] line-clamp-1">
                              <span className="px-1.5 py-0.5 rounded pill-cinnabar font-semibold text-[11.5px] shrink-0">壞</span>
                              <span className="truncate">{ch.hardTruth}</span>
                            </div>
                          )}
                        </div>
                      )}
                      <p className="text-xs text-[var(--text-main)]/88 font-medium leading-relaxed line-clamp-2">
                        {ch.keyTakeaway}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]/70">
                      {ch.sources.slice(0, 4).map((src) => (
                        <span
                          key={src}
                          className="text-[11.5px] px-2 py-0.5 rounded-md pill-gold font-medium"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* SWOT Strategic Matrix: Core Strengths vs Risk Guardrails */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="surface-card rounded-[3px] p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-editorial font-semibold text-base flex items-center gap-2 tone-jade">
                    <Swords className="w-4 h-4" />
                    三大天賦王牌（進攻放大項）
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-full pill-jade font-semibold">
                    高勝率長板
                  </span>
                </div>
                <div className="space-y-2.5">
                  {syn.coreStrengths.map((st, idx) => (
                    <div key={idx} className="surface-elevated rounded-[3px] p-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                          {idx + 1}. {st.title}
                        </span>
                        <span className="text-[11.5px] px-2 py-0.5 rounded pill-jade shrink-0 font-semibold">
                          {st.source}
                        </span>
                      </div>
                      <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.84]">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="surface-card rounded-[3px] p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-editorial font-semibold text-base flex items-center gap-2 tone-cinnabar">
                    <ShieldAlert className="w-4 h-4" />
                    三大盲區避雷（防守停損線）
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-full pill-cinnabar font-semibold">
                    反證風險警示
                  </span>
                </div>
                <div className="space-y-2.5">
                  {syn.riskGuardrails.map((rk, idx) => (
                    <div key={idx} className="surface-elevated rounded-[3px] p-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                          {idx + 1}. {rk.title}
                        </span>
                        <span className="text-[11.5px] px-2 py-0.5 rounded pill-cinnabar shrink-0 font-semibold">
                          {rk.source}
                        </span>
                      </div>
                      <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.84]">{rk.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </m.div>
        )}

        {/* TAB 3: 3-Year Unique Strategic Roadmap + Monthly-Synced 4-Season Calendar + Wealth Matrix */}
        {overviewTab === "strategy" && syn.proStrategicDossier && (
          <m.div
            key="ov-strategy"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <PaywallGate
              tier={tier}
              feature="pro_strategic_dossier"
              title="解鎖「未來三年獨立戰略藍圖 × 流月同步四季攻守曆 × 財官矩陣」"
              description="逐年精算干支十神、靈數流年、希臘歲運與九宮飛星，把未來 36 個月拆解為零重複的具體攻守節奏。"
              bullets={[
                `未來三年演進（${data.meta.targetYear}–${data.meta.targetYear + 2}）：逐年獨立干支十神、太歲沖合、靈數與歲運攻守`,
                `${data.meta.targetYear} 四季攻守曆：100% 同步十二流月五虎遁月均分，精準鎖定最強月與風控月`,
                "財官四象限攻防矩陣＋重大決策四步協議＋十脈分歧調停心法",
              ]}
              onUpgradeClick={onUpgradeClick}
            >
              <div className="antique-frame rounded-[3px] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="font-serif-editorial text-lg font-semibold flex items-center gap-2">
                      <Crown className="w-4 h-4 tone-gold" />
                      完整報告・未來三年戰略藍圖 × 四季攻守曆 × 財官矩陣
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      每一年度均依專屬干支十神、原局沖合、靈數、希臘歲運與九宮飛星獨立推演。
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(
                      [
                        ["roadmap", "未來三年藍圖", TrendingUp],
                        ["quarters", "四季攻守曆", CalendarRange],
                        ["wealth", "財官攻防矩陣", Target],
                        ["protocol", "重大決策協議", Scale],
                      ] as const
                    ).map(([k, lbl, Icon]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setStrategySubTab(k)}
                        className={`px-3 py-1.5 rounded-[3px] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          strategySubTab === k
                            ? "btn-imperial "
                            : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {strategySubTab === "roadmap" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {syn.proStrategicDossier.threeYearRoadmap.map((yr) => (
                      <div
                        key={yr.year}
                        className="surface-elevated rounded-[3px] p-4 space-y-2.5 border border-[var(--border-subtle)] flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif-editorial font-semibold text-base">
                              {yr.year} · {yr.ganZhi}
                            </span>
                            <span
                              className={`text-[11.5px] px-2 py-0.5 rounded-full font-semibold ${
                                yr.posture === "積極擴張"
                                  ? "pill-jade"
                                  : yr.posture === "精準突破"
                                  ? "pill-gold"
                                  : yr.posture === "築底佈局"
                                  ? "pill-indigo"
                                  : "pill-cinnabar"
                              }`}
                            >
                              {yr.posture}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
                            <span>大運：{yr.daYun}</span>
                            <span className="font-mono font-semibold tone-gold">指數 {yr.kClose}</span>
                          </div>
                          <div className="h-1.5 rounded-full bar-track overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${yr.kClose}%`,
                                backgroundColor:
                                  yr.kClose >= 74 ? "var(--accent-jade)" : yr.kClose >= 58 ? "var(--accent-gold)" : "var(--accent-cinnabar)",
                              }}
                            />
                          </div>
                          {yr.annualSignals && yr.annualSignals.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {yr.annualSignals.map((sig) => (
                                <span
                                  key={sig}
                                  className="text-[11.5px] px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] font-semibold text-[var(--text-muted)]"
                                >
                                  {sig}
                                </span>
                              ))}
                            </div>
                          )}
                          {(yr.collisionBadge || typeof yr.eventActivationScore === "number") && (
                            <div className="flex items-center justify-between gap-2 text-xs px-2.5 py-1 rounded-[4px] surface-card border border-[var(--border-subtle)]">
                              <span className="font-semibold tone-brand truncate">
                                {yr.collisionBadge || "流年事件動能"}
                              </span>
                              {typeof yr.eventActivationScore === "number" && (
                                <span className="font-mono font-semibold tone-gold shrink-0">
                                  事件動能 {yr.eventActivationScore}
                                </span>
                              )}
                            </div>
                          )}
                          {yr.plainYearStory && (
                            <p className="text-[12.5px] leading-[1.78] text-[var(--text-main)]/95">
                              {yr.plainYearStory}
                            </p>
                          )}
                          <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                            {yr.plainYearStory ? `進階脈絡：${yr.actionFocus}` : yr.actionFocus}
                          </p>
                        </div>
                        {yr.riskWatch && (
                          <div className="pt-2 border-t border-[var(--border-subtle)] text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                            {yr.riskWatch}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {strategySubTab === "quarters" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {syn.proStrategicDossier.quarterlyCalendar.map((q) => (
                      <div
                        key={q.quarter}
                        className="surface-elevated rounded-[3px] p-3.5 space-y-2 border border-[var(--border-subtle)]"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-serif-editorial font-semibold text-sm">{q.quarter}</span>
                          <span className="font-mono text-xs font-semibold tone-gold">{q.score}分</span>
                        </div>
                        <div className="flex items-center justify-between gap-1 text-xs">
                          <span className="text-[var(--text-muted)]">{q.months}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full font-semibold ${
                              q.rating === "黃金進攻季"
                                ? "pill-jade"
                                : q.rating === "穩步累積季"
                                ? "pill-gold"
                                : q.rating === "彈性調整季"
                                ? "pill-indigo"
                                : "pill-cinnabar"
                            }`}
                          >
                            {q.rating}
                          </span>
                        </div>
                        {q.monthGanZhis && q.monthGanZhis.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {q.monthGanZhis.map((mgz) => (
                              <span
                                key={mgz}
                                className="text-xs px-1.5 py-0.5 rounded surface-card font-mono text-[var(--text-muted)]"
                              >
                                {mgz}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-xs leading-relaxed text-[var(--text-main)]/92">
                          <strong className="tone-jade">宜：</strong>
                          {q.bestFor}
                        </p>
                        <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                          <strong className="tone-cinnabar">避：</strong>
                          {q.avoid}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {strategySubTab === "wealth" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="surface-elevated rounded-[4px] p-3.5 space-y-1 border-l-2 border-[var(--accent-jade)]">
                      <div className="font-semibold tone-jade">① 主財源變現引擎</div>
                      <p className="leading-relaxed text-[var(--text-main)]/92">
                        {syn.proStrategicDossier.wealthRiskMatrix.incomeEngine}
                      </p>
                    </div>
                    <div className="surface-elevated rounded-[4px] p-3.5 space-y-1 border-l-2 border-[var(--accent-gold)]">
                      <div className="font-semibold tone-gold">② 最高勝率倍增槓桿</div>
                      <p className="leading-relaxed text-[var(--text-main)]/92">
                        {syn.proStrategicDossier.wealthRiskMatrix.leveragePoint}
                      </p>
                    </div>
                    <div className="surface-elevated rounded-[4px] p-3.5 space-y-1 border-l-2 border-[var(--accent-cinnabar)]">
                      <div className="font-semibold tone-cinnabar">③ 潛在漏財與盲點破口</div>
                      <p className="leading-relaxed text-[var(--text-main)]/92">
                        {syn.proStrategicDossier.wealthRiskMatrix.leakageRisk}
                      </p>
                    </div>
                    <div className="surface-elevated rounded-[4px] p-3.5 space-y-1 border-l-2 border-[var(--accent-cyan)]">
                      <div className="font-semibold tone-indigo">④ 忌神與高壓防禦底線</div>
                      <p className="leading-relaxed text-[var(--text-main)]/92">
                        {syn.proStrategicDossier.wealthRiskMatrix.defenseFloor}
                      </p>
                    </div>
                  </div>
                )}

                {strategySubTab === "protocol" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {syn.proStrategicDossier.decisionProtocol.map((p) => (
                        <div
                          key={p.step}
                          className="surface-elevated rounded-[3px] p-3.5 space-y-1 border border-[var(--border-subtle)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif-editorial font-semibold text-sm tone-cinnabar">
                              {p.step}
                            </span>
                            <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-gold font-semibold">
                              {p.system}
                            </span>
                          </div>
                          <p className="leading-relaxed text-[var(--text-main)]/92">{p.rule}</p>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-[3px] p-3.5 surface-card border border-[var(--border-strong)]/60 text-xs leading-relaxed">
                      <strong className="tone-gold">✦ 十脈分歧調停心法：</strong>
                      {syn.proStrategicDossier.divergenceArbitration}
                    </div>
                  </div>
                )}
              </div>
            </PaywallGate>
          </m.div>
        )}

        {/* TAB 4: Year-Specific 4-Domain Action Playbook + Lucky Blueprint + Inline East-vs-West Bar Chart */}
        {overviewTab === "playbook" && (
          <m.div
            key="ov-playbook"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {/* Annual Four-Domain Strategic Playbook */}
            <section className="surface-card rounded-[3px] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif-editorial text-base sm:text-lg font-semibold tracking-wider">
                    {data.meta.targetYear}（{ap?.ganZhi || ""}）四大領域・專屬實戰行動清單
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    結合今年流年十神、旺守月份與原廠設定，轉化為直接可執行的「宜 / 忌」準則。
                  </p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-[4px] pill-gold font-semibold">
                  喜用：{syn.luckyElementsGuide.xiYong.join("、")} ｜ 忌神：{syn.luckyElementsGuide.jiShen.join("、")}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {syn.actionPlaybook.map((item) => (
                  <div
                    key={item.domain}
                    className="surface-elevated rounded-[3px] p-4 flex flex-col justify-between gap-3 border border-[var(--border-subtle)]"
                  >
                    <div className="space-y-2.5">
                      <div className="font-serif-editorial font-semibold text-sm pb-2 border-b border-[var(--border-subtle)] flex items-center justify-between">
                        <span>{item.domain}</span>
                        <span className="text-[11.5px] font-sans px-2 py-0.5 rounded-full pill-gold font-semibold">
                          {data.meta.targetYear} 實戰綱領
                        </span>
                      </div>
                      <div className="text-xs leading-relaxed">
                        <span className="inline-block px-1.5 py-0.5 rounded pill-jade font-semibold mr-1.5 text-[11.5px]">
                          宜
                        </span>
                        {item.doAction}
                      </div>
                      <div className="text-xs leading-relaxed text-[var(--text-muted)]">
                        <span className="inline-block px-1.5 py-0.5 rounded pill-cinnabar font-semibold mr-1.5 text-[11.5px]">
                          忌
                        </span>
                        {item.avoidAction}
                      </div>
                      {item.weeklyHabit && (
                        <div className="surface-card rounded-[4px] px-3 py-2 text-[11.5px] leading-relaxed border border-[var(--border-subtle)]">
                          <strong className="tone-jade">▸ 每週微習慣：</strong>
                          {item.weeklyHabit}
                        </div>
                      )}
                      {item.decisionTrigger && (
                        <div className="surface-card rounded-[4px] px-3 py-2 text-[11.5px] leading-relaxed border border-[var(--border-subtle)]">
                          <strong className="tone-gold">▸ 觸發訊號線：</strong>
                          {item.decisionTrigger}
                        </div>
                      )}
                    </div>
                    <div className="pt-2 border-t border-[var(--border-subtle)] font-serif-editorial text-xs font-semibold tone-gold">
                      「{item.mantra}」
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Lucky Elements Visual Swatch + Inline East-vs-West 6D Comparison Chart */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 surface-card rounded-[3px] p-5 space-y-3.5 text-xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="font-serif-editorial font-semibold text-base flex items-center gap-1.5 text-[var(--text-main)]">
                    <Compass className="w-4 h-4 tone-brand" />
                    宋瓷五行開運色票與決策心法
                  </div>
                  <span className="type-meta">忌神：{syn.luckyElementsGuide.jiShen.join("、")}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {syn.luckyElementsGuide.xiYong.map((el) => (
                    <WuXingBadge key={el} element={el} prefix="喜用補 " showGlazeName />
                  ))}
                </div>
                <WuXingBalanceRibbon
                  elements={data.bazi.elements}
                  xiYong={data.bazi.dayMaster.xiYong}
                  onSelectElement={() => onNavigate("bazi")}
                />
                <div className="space-y-1.5 leading-relaxed pt-1">
                  <div>
                    <strong className="tone-jade">開運色系：</strong>
                    {syn.luckyElementsGuide.colors}
                  </div>
                  <div>
                    <strong className="tone-indigo">有利方位：</strong>
                    {syn.luckyElementsGuide.directions}
                  </div>
                  <div>
                    <strong className="tone-gold">決策節奏：</strong>
                    {syn.luckyElementsGuide.rhythmTip}
                  </div>
                </div>
                {data.natalTarot && (
                  <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 flex-wrap">
                    <span>
                      <strong className="tone-cinnabar">本命靈魂牌：</strong>
                      {data.natalTarot.soulCard.roman}. {data.natalTarot.soulCard.name}（流年：{data.natalTarot.yearCard.roman}. {data.natalTarot.yearCard.name}）
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate("tarot")}
                      className="text-[11.5px] font-semibold tone-cinnabar hover:underline cursor-pointer"
                    >
                      塔羅抽牌 →
                    </button>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 surface-card rounded-[3px] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="font-serif-editorial font-semibold text-base flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 tone-cinnabar" />
                    東西十脈・六維共振對比圖
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate("cross")}
                    className="text-[11.5px] px-2.5 py-1 rounded-[4px] btn-imperial font-semibold cursor-pointer"
                  >
                    6×10 熱力矩陣 →
                  </button>
                </div>
                <div className="w-full h-[215px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={eastWestChartData} margin={{ top: 6, right: 8, left: -20, bottom: 2 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                      <XAxis dataKey="name" tick={{ fill: "var(--text-main)", fontSize: 11, fontWeight: 600 }} />
                      <YAxis domain={[0, 100]} tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          const row = payload[0].payload as (typeof eastWestChartData)[number];
                          return (
                            <div className="surface-card rounded-[3px] px-3 py-2 border border-[var(--border-strong)] text-xs space-y-0.5">
                              <div className="font-serif-editorial font-semibold">{row.fullName}</div>
                              <div className="tone-cinnabar font-mono font-semibold">東方五脈：{row.東方五脈} 分</div>
                              <div className="tone-indigo font-mono font-semibold">西方五脈：{row.西方五脈} 分</div>
                            </div>
                          );
                        }}
                      />
                      <Bar dataKey="東方五脈" fill="var(--accent-jade)" radius={[4, 4, 0, 0]} animationDuration={600} />
                      <Bar dataKey="西方五脈" fill="var(--accent-gold)" radius={[4, 4, 0, 0]} animationDuration={680} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-jade)]" />
                    東方五脈（八字・紫微・姓名・奇門・風水）
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-gold)]" />
                    西方五脈（星盤・人類圖・塔羅・月宿・盧恩）
                  </span>
                </div>
              </div>
            </section>
          </m.div>
        )}
      </AnimatePresence>

      {/* Modal 1: Overview 12-Month Bar Detail Popup (Prev/Next Navigation) */}
      <AppDialog
        open={modalMonth !== null}
        onOpenChange={(o) => {
          if (!o) setModalMonthIdx(null);
        }}
        title={
          modalMonth
            ? `${ap?.year || data.meta.targetYear} 年 ${modalMonth.monthName} · ${modalMonth.ganZhi}（${modalMonth.ganTenGod}）`
            : "流月能量詳解"
        }
        description={
          modalMonth ? `${modalMonth.solarApprox} · 地支屬${modalMonth.element} · ${modalMonth.favorability}` : undefined
        }
        icon={<CalendarRange className="w-4 h-4" />}
        maxWidthClass="sm:max-w-2xl"
        footer={
          modalMonthIdx !== null && (
            <div className="flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  setModalMonthIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + monthlyRhythm.length) % monthlyRhythm.length
                  )
                }
                className="px-3 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一月
              </button>
              <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                {modalMonthIdx + 1} / {monthlyRhythm.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setModalMonthIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % monthlyRhythm.length
                  )
                }
                className="px-3 py-1.5 rounded-[3px] btn-imperial font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                下一月
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        }
      >
        {modalMonth && (
          <MonthlyDetailModalBody
            item={{
              ganZhi: modalMonth.ganZhi,
              ganTenGod: modalMonth.ganTenGod,
              zhiTenGod: modalMonth.zhiTenGod,
              element: modalMonth.element,
              score: modalMonth.score,
              levelLabel: modalMonth.favorability,
              levelTone:
                modalMonth.favorability === "旺運"
                  ? "jade"
                  : modalMonth.favorability === "宜守"
                  ? "cinnabar"
                  : "gold",
              subHeader: `節氣區間：${modalMonth.solarApprox}`,
              structureTag: modalMonth.structureTag,
              shenShaTags: modalMonth.shenShaTags,
              natalTriggers: modalMonth.natalTriggers,
              monthlyFlyingStar: modalMonth.monthlyFlyingStar,
              personalMonthNum: modalMonth.personalMonthNum,
              domainScores: modalMonth.domainScores,
              doActions: modalMonth.doActions,
              avoidActions: modalMonth.avoidActions,
              luckyElementTip: modalMonth.luckyElementTip,
              tip: modalMonth.tip,
            }}
          />
        )}
      </AppDialog>


      {/* Modal 2 & Modal 3: Extracted Master Chapter Reader & Seven Classical Books Dossier */}
      <OverviewChapterModal
        chapters={syn.chapters}
        modalChapterIdx={modalChapterIdx}
        onChangeIdx={setModalChapterIdx}
      />
      <OverviewClassicDossierModal
        open={classicDossierOpen}
        onOpenChange={setClassicDossierOpen}
        userName={userName}
        data={data}
      />
    </div>
  );
}
