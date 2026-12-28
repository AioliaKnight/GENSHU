"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import type { BaziResult, ElementName, NameologyResult } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { PILLAR_LIFE_STAGE } from "@/lib/plainGuides";
import { analyzeWuXingTongGuan } from "@/lib/data/wuxingDeepDB";
import { lookupQianliZaohuaCanon } from "@/lib/data/baziQianliZaohuaCanonDB";
import { findBaziModernPracticeInsights } from "@/lib/data/baziLiangMangpaiModernDB";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { TermExplain } from "@/components/common/TermExplain";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
const WuXingSynergyWheel = dynamic(
  () => import("@/components/panels/WuXingSynergyWheel").then((m) => m.WuXingSynergyWheel),
  { ssr: false }
);
const BaziNameologyTab = dynamic(
  () => import("@/components/panels/BaziNameologyTab").then((m) => m.BaziNameologyTab),
  { ssr: false }
);
const BaziDaoistLuckTab = dynamic(
  () => import("@/components/panels/BaziDaoistLuckTab").then((m) => m.BaziDaoistLuckTab),
  { ssr: false }
);
const BaziShenShaExplorer = dynamic(
  () => import("@/components/panels/bazi/BaziShenShaExplorer").then((m) => m.BaziShenShaExplorer),
  { ssr: false }
);
import { lookupBaziShenShaCanon } from "@/lib/data/baziShenShaCanonDB";
import { BaziSiheAuditCard } from "@/components/panels/bazi/BaziSiheAuditCard";
const BaziInteractionsCard = dynamic(
  () => import("@/components/panels/bazi/BaziInteractionsCard").then((m) => m.BaziInteractionsCard),
  { ssr: false }
);
import { BaziPillarMatrixSection } from "@/components/panels/bazi/BaziPillarMatrixSection";
import { BaziTenGodAndFacetsSection } from "@/components/panels/bazi/BaziTenGodAndFacetsSection";
import { BaziClassicalBooksCard } from "@/components/panels/bazi/BaziClassicalBooksCard";
import { BaziReverseAndRectifyCard } from "@/components/panels/bazi/BaziReverseAndRectifyCard";
import { BaziYongShenTreeCard } from "@/components/panels/bazi/BaziYongShenTreeCard";
import { BaziFiveSchoolAuditCard } from "@/components/panels/bazi/BaziFiveSchoolAuditCard";
import { BaziBenchmarkDomainLedgerCard } from "@/components/panels/bazi/BaziBenchmarkDomainLedgerCard";
import { BaziLuckDrilldownCard } from "@/components/panels/bazi/BaziLuckDrilldownCard";
import { MultiSchoolCompareCard } from "@/components/common/MultiSchoolCompareCard";
import { buildBaziAiMarkdownExport } from "@/lib/engines/baziLuckDrilldownEngine";
import { toast } from "sonner";
import {
  detectPillarArcs,
  detectStemArcs,
  EL_BAR_COLOR,
  EL_COLOR,
  getPillarShenShaList,
  getShenShaToneClass,
  STUDIO_TABS,
  type StudioTabKey,
} from "@/components/panels/bazi/baziHelpers";
import { buildBaziDirectRiskBrief } from "@/lib/data/baziZiweiDirectRiskDB";
import { analyzeBaziClassicalMechanisms } from "@/lib/engines/baziClassicalMechanismEngine";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  Copy,
  Flame,
  GitBranch,
  Layers,
  Scale,
  Sparkles,
  Type,
} from "lucide-react";

export function BaziPanel({
  bazi,
  nameology,
  targetYear,
  tier,
  onUpgradeClick,
}: {
  bazi: BaziResult;
  nameology: NameologyResult;
  targetYear?: number;
  tier: PlanTier;
  onUpgradeClick: () => void;
}) {
  const { dayMaster, trueSolar } = bazi;
  const activeYear = targetYear || new Date().getFullYear();
  const [studioTab, setStudioTab] = useState<StudioTabKey>("natal");
  const [auditLens, setAuditLens] = useState<"schools" | "benchmark">("schools");
  const [natalStage, setNatalStage] = useState<"core" | "facets" | "deep">("core");
  const [expandAllPillarShenSha, setExpandAllPillarShenSha] = useState<boolean>(false);
  const [focusedPillarIdx, setFocusedPillarIdx] = useState<number>(2); // default 日柱
  const [copiedAiMode, setCopiedAiMode] = useState<"thick" | "thin" | null>(null);

  const tongGuan = useMemo(() => analyzeWuXingTongGuan(bazi), [bazi]);
  const directRiskBrief = useMemo(() => buildBaziDirectRiskBrief(bazi), [bazi]);
  const classicalMechanisms = useMemo(() => analyzeBaziClassicalMechanisms(bazi), [bazi]);
  const activeBridgeEl: ElementName = tongGuan.bridgeElement || dayMaster.xiYong[0] || "木";
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activePillarsForArcs = bazi.hourPillarExcluded ? bazi.pillars.slice(0, 3) : bazi.pillars;
  const stemArcs = detectStemArcs(activePillarsForArcs.map((p) => p.gan));
  const pillarArcs = detectPillarArcs(activePillarsForArcs.map((p) => p.zhi));

  const handleCopyAiChart = async (mode: "thick" | "thin" = "thick") => {
    const md = buildBaziAiMarkdownExport(bazi, activeYear, activeBridgeEl, mode);
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(md);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = md;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedAiMode(mode);
      toast.success(
        mode === "thin"
          ? "已複製「精簡純盤」Markdown，適合直接交給 AI 做純四柱推論"
          : "已複製「深度厚盤（含神煞、刑沖與五階用神仲裁）」Markdown，可直接貼給 AI 深度解讀"
      );
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedAiMode(null), 2200);
    } else {
      toast.error("瀏覽器不支援自動複製，請手動確認剪貼簿權限");
    }
  };
  const focusedPillar = bazi.pillars[focusedPillarIdx] || bazi.pillars[2];
  const focusedPillarShenSha = getPillarShenShaList(focusedPillar, bazi);
  const strengthScore = Math.min(100, Math.max(0, dayMaster.strengthScore));

  return (
    <div className="space-y-6">
      {/* 1. Unified BaZi × Nameology Dual-Core Song Folio Hero */}
      <SongFolioHero
          backdropMotif="iching"
        eyebrow="02 · BAZI & NAMEOLOGY FOLIO"
        sealLabel="卷五・子平八字"
        title={`子平四柱原局 · ${dayMaster.patternName}`}
        subtitle={`${bazi.lunarText}｜${bazi.jieQiContext}`}
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => handleCopyAiChart("thick")}
              className="btn-secondary text-xs px-2.5 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              title="複製完整厚盤（四柱、神煞、刑沖、五階用神仲裁與大運流年）Markdown"
            >
              {copiedAiMode === "thick" ? (
                <Check className="w-3.5 h-3.5 tone-jade" />
              ) : (
                <Copy className="w-3.5 h-3.5 tone-gold" />
              )}
              <span>{copiedAiMode === "thick" ? "已複製厚盤" : "複製厚盤 AI"}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopyAiChart("thin")}
              className="btn-secondary text-xs px-2.5 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              title="僅輸出四柱、藏干、十神、喜忌與大運，減少多餘雜訊干擾 AI 解讀"
            >
              {copiedAiMode === "thin" ? (
                <Check className="w-3.5 h-3.5 tone-jade" />
              ) : (
                <Copy className="w-3.5 h-3.5 tone-indigo" />
              )}
              <span>{copiedAiMode === "thin" ? "已複製薄盤" : "複製薄盤 AI"}</span>
            </button>
            <InfoExplainer
              compact
              label="看盤要訣"
            title="如何同頁合參「子平八字 × 五行通關 × 康熙五格姓名」？"
            summary="八字定先天格局（扶抑喜用 × 調候寒暖 × 通關橋樑 × 柱內神煞），五行羅盤對應身體養生與現代產業，姓名五格檢驗後天三才與字義五行是否精準補益你的喜用神。"
            details={[
              "卷首雙核儀表板同步呈現四柱原局、各柱核心神煞、通關藥引與姓名契合評分，全頁已統一扶抑、調候、通關與五格計分口徑，前後零矛盾。",
              "第一分頁預設展示「古法專業排盤總表（含四柱 × 胎命身三垣 × 柱內神煞）」，可一鍵切換為「精批卡片」檢視逐柱白話詳解。",
              "點擊柱內任一神煞徽章即可展開原典白話釋義（松石＝吉神護佑、青藍＝動能魅力、硃砂＝張力提醒）。",
            ]}
          />
          </div>
        }
        tags={
          <>
            <span className="tier-tag-static pill-brand font-mono font-semibold">
              {dayMaster.strengthLabel} · {dayMaster.strengthScore}分
            </span>
            <span className="tier-tag-static">生肖：{bazi.zodiac}</span>
          </>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch pt-1">
          {/* Left Core: BaZi Natal Summary + True Solar Time */}
          <div className="xl:col-span-7 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {/* Four Pillars Compact Classical Ribbon (Clickable + Per-Pillar ShenSha Chips + Top/Bottom Dual Architectural Arcs) */}
              <div className="space-y-1.5">
                {/* Top Heavenly Stem Arcs (天干五合 / 天干四沖) */}
                {stemArcs.length > 0 && (() => {
                  const centers = [50, 150, 250, 350];
                  const shown = stemArcs.slice(0, 3);
                  const h = 14 + shown.length * 16;
                  return (
                    <div className="w-full -mb-0.5 select-none" aria-label="天干五合相沖圖譜">
                      <svg
                        viewBox={`0 0 400 ${h}`}
                        className="w-full overflow-visible"
                        style={{ height: `${h}px` }}
                      >
                        {shown.map((arc, k) => {
                          const x1 = centers[arc.i];
                          const x2 = centers[arc.j];
                          const mx = (x1 + x2) / 2;
                          const laneY = h - (10 + k * 15);
                          const stroke =
                            arc.kind === "clash"
                              ? "var(--accent-cinnabar)"
                              : "var(--accent-jade)";
                          const pathD = `M ${x1} ${h - 2.5} C ${x1} ${laneY}, ${x2} ${laneY}, ${x2} ${h - 2.5}`;
                          return (
                            <g key={`stem-${arc.i}-${arc.j}`}>
                              <m.path
                                d={pathD}
                                fill="none"
                                stroke={stroke}
                                strokeWidth="1.4"
                                strokeOpacity="0.82"
                                strokeDasharray={arc.kind === "clash" ? "4 2.5" : undefined}
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.85 }}
                                transition={{ duration: 0.5, delay: 0.08 * k, ease: "easeOut" }}
                              />
                              <circle cx={x1} cy={h - 2.5} r="2.2" fill={stroke} />
                              <circle cx={x2} cy={h - 2.5} r="2.2" fill={stroke} />
                              <rect
                                x={mx - 31}
                                y={laneY - 7.5}
                                width={62}
                                height={15}
                                rx={7.5}
                                fill="var(--bg-card)"
                                stroke={stroke}
                                strokeWidth="1"
                              />
                              <text
                                x={mx}
                                y={laneY + 3}
                                textAnchor="middle"
                                fontSize="8.8"
                                fontWeight="bold"
                                fill={stroke}
                              >
                                {arc.label}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  );
                })()}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
                  {bazi.pillars.map((p, idx) => {
                    const isDay = p.label === "日柱";
                    const isFocused = idx === focusedPillarIdx;
                    const pStars = getPillarShenShaList(p, bazi);
                    return (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setFocusedPillarIdx(idx)}
                        className={`rounded-xl py-2 sm:py-2.5 px-1 sm:px-2 border flex flex-col items-center justify-between gap-1 transition-colors cursor-pointer active:scale-[0.98] ${
                          isFocused
                            ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]"
                            : isDay
                            ? "surface-elevated border-[var(--accent-brand)]/45"
                            : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] flex items-center justify-center gap-0.5 leading-none">
                          <span>{p.label}</span>
                          {isDay && <span className="tone-cinnabar font-bold">★</span>}
                        </div>
                        <span
                          className={`text-xs sm:text-[length:var(--type-meta)] px-1.5 py-[1px] rounded font-semibold leading-tight ${
                            isDay ? "pill-cinnabar" : "pill-gold"
                          }`}
                        >
                          {p.tenGod}
                        </span>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 my-0.5">
                          <span
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg font-serif-editorial text-base sm:text-xl font-bold inline-flex items-center justify-center leading-none ${EL_COLOR[p.ganElement]}`}
                          >
                            {p.gan}
                          </span>
                          <span
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg font-serif-editorial text-base sm:text-xl font-bold inline-flex items-center justify-center leading-none ${EL_COLOR[p.zhiElement]}`}
                          >
                            {p.zhi}
                          </span>
                        </div>
                        <div className="text-xs sm:text-[11.5px] text-[var(--text-muted)] font-medium leading-none truncate w-full">
                          {p.naYin}
                        </div>
                        {/* Direct Per-Pillar ShenSha Preview Tags inside Hero Four Pillars */}
                        <div className="flex flex-wrap items-center justify-center gap-0.5 pt-0.5 w-full">
                          {pStars.length > 0 ? (
                            pStars.slice(0, 2).map((ss) => (
                              <span
                                key={ss}
                                className={`text-[11.5px] sm:text-xs px-1 py-[0.5px] rounded font-semibold leading-tight truncate max-w-full ${getShenShaToneClass(ss)}`}
                              >
                                {ss.replace("貴人", "")}
                              </span>
                            ))
                          ) : (
                            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]/75">清純</span>
                          )}
                          {pStars.length > 2 && (
                            <span className="text-[length:var(--type-meta)] font-mono tone-gold font-semibold">
                              +{pStars.length - 2}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live SVG Branch Clash / Combine Architectural Bracket Visualizer (Zero Overlap!) */}
                {pillarArcs.length > 0 && (() => {
                  const visibleArcs = pillarArcs.slice(0, 4);
                  const svgH = 14 + visibleArcs.length * 22;
                  return (
                    <div className="w-full px-1 pt-0.5">
                      <svg
                        viewBox={`0 0 400 ${svgH}`}
                        className="w-full h-auto max-h-28 select-none overflow-visible"
                        aria-label="四柱地支合沖互動連線圖"
                      >
                        {visibleArcs.map((arc, k) => {
                          const x1 = arc.i * 100 + 50;
                          const x2 = arc.j * 100 + 50;
                          const mx = (x1 + x2) / 2;
                          const laneY = 14 + k * 21;
                          const stroke = arc.kind === "clash" ? "var(--accent-cinnabar)" : "var(--accent-jade)";
                          const r = 6;
                          const pathD = `M ${x1} 2 L ${x1} ${laneY - r} Q ${x1} ${laneY} ${x1 + r} ${laneY} L ${x2 - r} ${laneY} Q ${x2} ${laneY} ${x2} ${laneY - r} L ${x2} 2`;
                          return (
                            <g key={`${arc.i}-${arc.j}`}>
                              <m.path
                                d={pathD}
                                fill="none"
                                stroke={stroke}
                                strokeWidth="1.4"
                                strokeOpacity="0.82"
                                strokeDasharray={arc.kind === "clash" ? "4 2.5" : undefined}
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.85 }}
                                transition={{ duration: 0.55, delay: 0.08 * k, ease: "easeOut" }}
                              />
                              <circle cx={x1} cy={2.5} r="2.2" fill={stroke} />
                              <circle cx={x2} cy={2.5} r="2.2" fill={stroke} />
                              <m.g
                                initial={{ opacity: 0, scale: 0.88 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: 0.2 + 0.08 * k }}
                              >
                                <rect
                                  x={mx - 31}
                                  y={laneY - 7.5}
                                  width={62}
                                  height={15}
                                  rx={7.5}
                                  fill="var(--bg-card)"
                                  stroke={stroke}
                                  strokeWidth="1"
                                />
                                <text
                                  x={mx}
                                  y={laneY + 3}
                                  textAnchor="middle"
                                  fontSize="8.8"
                                  fontWeight="bold"
                                  fill={stroke}
                                >
                                  {arc.label}
                                </text>
                              </m.g>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  );
                })()}

                {/* Focused Pillar Instant Hidden-Stem & Per-Pillar ShenSha Strip */}
                {focusedPillar && (
                  <div
                    key={focusedPillar.label}
                    className="rounded-xl px-3 py-2.5 surface-elevated space-y-1.5 text-[length:var(--type-meta)] border border-[var(--border-subtle)]/80"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold tone-cinnabar">
                          聚焦【{focusedPillar.label}・{focusedPillar.ganZhi}】
                        </span>
                        <span className="text-[var(--text-muted)]">
                          {PILLAR_LIFE_STAGE[focusedPillar.label]?.age} · 星運{focusedPillar.lifeStage}
                          {focusedPillar.selfLifeStage ? ` / 自坐${focusedPillar.selfLifeStage}` : ""} · 旬空
                          {focusedPillar.kongWang}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">藏干：</span>
                        {focusedPillar.hiddenStems.map((h, hIdx) => {
                          const pctLabel = h.weightPct
                            ? `${h.weightPct}%`
                            : focusedPillar.hiddenStems.length === 1
                            ? "100%"
                            : focusedPillar.hiddenStems.length === 2
                            ? hIdx === 0
                              ? "70%"
                              : "30%"
                            : hIdx === 0
                            ? "60%"
                            : hIdx === 1
                            ? "28%"
                            : "12%";
                          return (
                            <span
                              key={`${h.gan}-${hIdx}`}
                              className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-card font-semibold"
                            >
                              {h.gan}({h.tenGod}) <span className="font-mono tone-gold">{pctLabel}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap pt-1.5 border-t border-[var(--border-subtle)]/60">
                      <span className="text-[length:var(--type-meta)] font-semibold tone-gold shrink-0">
                        本柱神煞（{focusedPillarShenSha.length}）：
                      </span>
                      {focusedPillarShenSha.length > 0 ? (
                        <>
                          {(expandAllPillarShenSha
                            ? focusedPillarShenSha
                            : focusedPillarShenSha.slice(0, 4)
                          ).map((ss) => (
                            <span
                              key={ss}
                              className={`tag-slip whitespace-nowrap text-[11.5px] font-semibold ${getShenShaToneClass(ss)}`}
                            >
                              <TermExplain term={ss} label={ss} className="font-bold" />
                            </span>
                          ))}
                          {focusedPillarShenSha.length > 4 && (
                            <button
                              type="button"
                              onClick={() => setExpandAllPillarShenSha((v) => !v)}
                              className="text-[11.5px] px-2 py-0.5 rounded-full surface-card border border-[var(--border-strong)]/70 font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer whitespace-nowrap"
                            >
                              {expandAllPillarShenSha
                                ? "收合"
                                : `+${focusedPillarShenSha.length - 4} 顆`}
                            </button>
                          )}
                        </>
                      ) : (
                        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                          此柱清純無雜煞，以正格十神為主
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Day Master Strength Balance Visual Meter */}
              <div className="rounded-xl px-3.5 py-2.5 surface-elevated space-y-1.5">
                <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                  <span className="font-bold text-[var(--text-main)]">
                    日主強弱平衡尺（{dayMaster.gan}{dayMaster.element}・{dayMaster.strengthLabel}）
                  </span>
                  <span className="font-mono font-bold tone-cinnabar">{strengthScore} / 100</span>
                </div>
                <div className="relative h-2 rounded-full overflow-hidden bg-[var(--bg-track)] border border-[var(--border-subtle)]">
                  <div className="absolute inset-y-0 left-[44%] right-[42%] bg-[var(--accent-jade)]/25 border-x border-[var(--accent-jade)]/40" />
                  <m.div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[var(--accent-cinnabar)] border-2 border-[var(--bg-card)] "
                    initial={{ left: "50%" }}
                    animate={{ left: `${Math.min(96, Math.max(4, strengthScore))}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  />
                </div>
                <div className="flex justify-between text-xs text-[var(--text-muted)]">
                  <span>極弱（從勢）</span>
                  <span>身弱（喜生扶）</span>
                  <span className="tone-jade font-bold">中和</span>
                  <span>身旺（喜洩耗）</span>
                  <span>極旺</span>
                </div>
              </div>

              {/* Day Pillar 60-Jiazi Highlight */}
              {bazi.dayPillarHighlight && (
                <div className="editorial-callout callout-cinnabar text-[12.5px] leading-[1.8]">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <strong className="font-serif-editorial text-sm tone-cinnabar">
                      日柱精批：{bazi.pillars[2].ganZhi}（{bazi.dayPillarHighlight.archetype}）
                    </strong>
                    {bazi.dayPillarHighlight.specialTags.map((t) => (
                      <span key={t} className="tag-slip pill-gold text-[length:var(--type-meta)] font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-[var(--text-main)]/92">{bazi.dayPillarHighlight.classicalNote}</p>
                </div>
              )}
            </div>

            {/* XiYong / JiShen / TongGuan & True Solar Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)] text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[var(--text-muted)]">喜用：</span>
                {dayMaster.xiYong.map((el) => (
                  <span key={el} className={`px-2 py-0.5 rounded-md font-bold ${EL_COLOR[el]}`}>
                    {el}
                  </span>
                ))}
                <span className="text-[var(--text-muted)] ml-1">忌神：</span>
                {dayMaster.jiShen.map((el) => (
                  <span key={el} className="px-2 py-0.5 rounded-md surface-elevated opacity-85 font-semibold">
                    {el}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setStudioTab("wuxing")}
                  className="ml-1 px-2.5 py-0.5 rounded-md btn-secondary font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  title="點擊切換至五行通關與養生羅盤"
                >
                  通關：{activeBridgeEl}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStudioTab("classics_dayun");
                    setTimeout(() => {
                      document.getElementById("bazi-luck-drilldown")?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 80);
                  }}
                  className="px-2.5 py-0.5 rounded-md btn-secondary font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  title="點擊展開大運 → 流年 → 流月三層互動推演器"
                >
                  <GitBranch className="w-3 h-3 tone-cinnabar" />
                  {bazi.annualTransit
                    ? `${activeYear} ${bazi.annualTransit.ganZhi}（${bazi.annualTransit.ganTenGod}×${bazi.annualTransit.zhiTenGod} ${bazi.annualTransit.score}分）`
                    : "三層歲運穿透"}
                </button>
                {bazi.daoistProfile?.boneWeight && (
                  <button
                    type="button"
                    onClick={() => {
                      setStudioTab("natal");
                      setTimeout(() => {
                        document.getElementById("bazi-bone-weight")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 80);
                    }}
                    className="px-2.5 py-0.5 rounded-md btn-secondary font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                    title="點擊查看八字稱骨重量精算詳解"
                  >
                    <Scale className="w-3 h-3 tone-brand" />
                    骨重：{bazi.daoistProfile.boneWeight.label}
                  </button>
                )}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 tone-gold" />
                真太陽時 <strong className="tone-gold font-mono">{trueSolar.trueSolarTime.slice(11)}</strong>（
                {trueSolar.totalOffsetMin >= 0 ? "+" : ""}
                {trueSolar.totalOffsetMin}m）
              </div>
            </div>
          </div>

          {/* Right Core: Nameology Instant Harmony Dashboard */}
          <div className="xl:col-span-5 surface-elevated rounded-xl p-4 flex flex-col justify-between gap-3.5 border border-[var(--border-subtle)]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="seal-stamp seal-stamp-hanko">
                    姓名
                  </span>
                  <div>
                    <div className="text-[length:var(--type-meta)] font-semibold tracking-wider tone-indigo">
                      康熙五格姓名學 · 後天補益磁場
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {nameology.isCompoundSurname ? "複姓五格剖象" : "單姓五格剖象"} · 三才【{nameology.sanCai}】
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">名×命契合度</div>
                  <div className="text-xl font-mono font-bold tone-cinnabar leading-none">
                    {nameology.baziMatchScore}
                    <span className="text-[length:var(--type-meta)] font-normal opacity-75">/100</span>
                  </div>
                </div>
              </div>

              {/* Calligraphy Character Tiles (Dual-Axis: 字義五行 × 筆畫數理五行) */}
              <div className="flex items-center justify-center gap-2.5 py-1">
                {nameology.charBreakdown.map((c, idx) => (
                  <div
                    key={`${c.char}-${idx}`}
                    className="flex-1 max-w-[104px] surface-card rounded-xl p-2.5 text-center border border-[var(--border-strong)]/60"
                  >
                    <div className="font-serif-editorial text-2xl font-bold text-[var(--text-main)] leading-none">
                      {c.char}
                    </div>
                    <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] mt-1.5">
                      {c.strokes} 畫
                    </div>
                    <span className={`inline-block mt-1 text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${EL_COLOR[c.element]}`}>
                      字義 {c.element}
                    </span>
                    {c.strokeElement && (
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-1 leading-tight">
                        數理 {c.strokeElement}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Compact Five-Grid Numerology Strip (explains SanCai 金・土・土 origin at a glance) */}
              {nameology.fiveGridsDetailed && nameology.fiveGridsDetailed.length > 0 && (
              <div className="grid grid-cols-5 gap-1 pt-0.5">
                {nameology.fiveGridsDetailed.map((g) => (
                  <div
                    key={g.label}
                    className="surface-card rounded-lg py-1.5 px-1 text-center border border-[var(--border-subtle)]"
                  >
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-none">{g.label}</div>
                    <div className="text-[length:var(--type-meta)] font-mono font-semibold text-[var(--text-main)] mt-1 leading-none">
                      {g.num}
                      <span className="ml-0.5 text-[length:var(--type-meta)] font-sans font-semibold opacity-85">{g.element}</span>
                    </div>
                  </div>
                ))}
              </div>
              )}

              {/* Harmony Meter */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                  <span className="font-semibold text-[var(--text-muted)]">姓名 × 八字綜合契合度</span>
                  {nameology.sanCaiFlow && (
                    <span
                      className={`tag-verdict text-xs py-0.5 px-2 ${
                        nameology.sanCaiFlow.grade === "上吉連生"
                          ? "pill-jade"
                          : nameology.sanCaiFlow.grade === "磨練相克"
                          ? "pill-cinnabar"
                          : "pill-gold"
                      }`}
                    >
                      三才：{nameology.sanCaiFlow.classicalLuck ? `${nameology.sanCaiFlow.classicalLuck}・` : ""}
                      {nameology.sanCaiFlow.grade}
                    </span>
                  )}
                </div>
                <div className="h-2 rounded-full bar-track overflow-hidden">
                  <m.div
                    className="h-full rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${nameology.baziMatchScore}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    style={{
                      backgroundColor:
                        nameology.baziMatchScore >= 80
                          ? "var(--accent-jade)"
                          : nameology.baziMatchScore >= 68
                          ? "var(--accent-gold)"
                          : "var(--accent-cinnabar)",
                    }}
                  />
                </div>
              </div>

              <p className="text-[13px] leading-[1.85] text-[var(--text-main)]/93">
                {nameology.baziMatchSummary}
              </p>
            </div>

            <div className="space-y-2.5">
              {nameology.zodiacHint && (
                <div className="editorial-callout callout-gold text-[12px] leading-[1.78] text-[var(--text-main)]/92">
                  <strong className="tone-gold">✦ 生肖姓名參看：</strong>
                  {nameology.zodiacHint}
                </div>
              )}
              <button
                type="button"
                onClick={() => setStudioTab("nameology")}
                className="w-full text-xs py-2 px-3 rounded-lg btn-secondary font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Type className="w-3.5 h-3.5 tone-brand" />
                <span>展開五格三才詳解與補運選字</span>
                <ArrowRight className="w-3.5 h-3.5 tone-brand" />
              </button>
            </div>
          </div>
        </div>
      </SongFolioHero>

      {/* 2. Master Studio 4-Tab Bar with Framer Motion Sliding Pill */}
      <nav
        aria-label="八字五行姓名總覽分頁"
        className="segmented-track rounded-lg p-1 grid grid-cols-2 lg:grid-cols-4 gap-1"
      >
        {STUDIO_TABS.map((t) => {
          const isActive = studioTab === t.key;
          const IconComp =
            t.icon === "layers"
              ? Layers
              : t.icon === "flame"
              ? Flame
              : t.icon === "type"
              ? Type
              : BookOpen;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setStudioTab(t.key)}
              className={`relative rounded-md px-3 py-2 text-left transition-colors cursor-pointer ${
                isActive ? "tone-brand" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="baziStudioTabIndicator"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/35"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <IconComp className={`w-4 h-4 shrink-0 ${isActive ? "tone-brand" : "opacity-75"}`} />
                <span className="min-w-0">
                  <span className="block font-serif-editorial text-xs sm:text-sm font-semibold leading-tight truncate">
                    {t.label}
                  </span>
                  <span className="block text-[11.5px] opacity-75 truncate mt-0.5">{t.sub}</span>
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* 3. Animated 4-Tab Master Studio Content */}
      <AnimatePresence mode="wait" initial={false}>
        {studioTab === "natal" && (
          <m.div
            key="tab-natal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* 3.0 Guided 3-Stage Natal Sub-Navigator (Eliminates 10-Section Vertical Overload) */}
            <div
              role="tablist"
              aria-label="本命原局三階段閱讀路徑"
              className="segmented-track rounded-xl p-1 grid grid-cols-1 sm:grid-cols-3 gap-1 text-xs"
            >
              {(
                [
                  {
                    key: "core",
                    label: "01 · 四柱排盤與用神總覽",
                    sub: "原局四柱・合沖刑害・五階用神・直斷避雷",
                  },
                  {
                    key: "facets",
                    label: "02 · 十神・感情・六大面向",
                    sub: "心神能量・夫妻良緣・生財模型・六面向評析",
                  },
                  {
                    key: "deep",
                    label: "03 · 古法機制・神煞・三典原典",
                    sub: "流派機制・56神煞・窮通／三命／滴天髓",
                  },
                ] as const
              ).map((st) => {
                const isActive = natalStage === st.key;
                return (
                  <button
                    key={st.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setNatalStage(st.key)}
                    className={`rounded-lg px-3 py-2 text-left transition-colors cursor-pointer touch-manipulation ${
                      isActive
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span className="block font-serif-editorial font-semibold text-xs leading-tight">
                      {st.label}
                    </span>
                    <span
                      className={`block text-[11.5px] mt-0.5 truncate ${
                        isActive ? "opacity-90" : "opacity-75"
                      }`}
                    >
                      {st.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            {natalStage === "core" && (
              <div className="space-y-6">
            {bazi.siheAudit && <BaziSiheAuditCard sihe={bazi.siheAudit} />}
            <BaziInteractionsCard bazi={bazi} />
            {/* 3A. Master Classical Four-Pillar Table (Default) ↔ Detailed Cards Toggle */}
            <BaziPillarMatrixSection
              bazi={bazi}
              expandAllPillarShenSha={expandAllPillarShenSha}
              onToggleExpandAllShenSha={() => setExpandAllPillarShenSha((v) => !v)}
              onExpandAllShenSha={() => setExpandAllPillarShenSha(true)}
            />

            {/* 3A.5 Direct Risk & Blind-Spot Briefing (不諱言直斷：原局特別注意與避雷清單) */}
            {directRiskBrief.items.length > 0 && (
              <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3.5 border border-[var(--accent-cinnabar)]/25 bg-[var(--accent-cinnabar)]/[0.02]">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="space-y-0.5">
                    <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2 tone-cinnabar">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      不諱言直斷：原局特別注意與避雷清單
                    </h3>
                    <p className="text-[12px] text-[var(--text-main)]/85 leading-[1.75]">
                      {directRiskBrief.opening}
                    </p>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full pill-cinnabar font-semibold shrink-0">
                    實話實說 · {directRiskBrief.items.length} 項提醒
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {directRiskBrief.items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg p-3.5 bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                          {item.title}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] font-semibold">
                            {item.badge}
                          </span>
                          <span
                            className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                              item.severity === "高警戒" ? "pill-cinnabar" : "pill-gold"
                            }`}
                          >
                            {item.severity}
                          </span>
                        </div>
                      </div>
                      <p className="text-[12px] leading-[1.78] text-[var(--text-main)]/90">
                        <strong className="tone-cinnabar">容易踩的坑：</strong>
                        {item.whatGoesWrong}
                      </p>
                      <p className="text-[12px] leading-[1.78] text-[var(--text-main)]/90 pt-1 border-t border-[var(--border-subtle)]/70">
                        <strong className="tone-jade">具體避雷法：</strong>
                        {item.howToAvoid}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3B-1.5. 5-Step Auditable YongShen Arbitration Tree (R-01 ~ R-05) & WuXing Lifestyle Guide */}
            <BaziYongShenTreeCard bazi={bazi} bridgeElement={activeBridgeEl} />
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-xs font-serif-editorial font-semibold text-[var(--text-main)]">
                  進階原典與年度實證核帳
                </span>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="八字進階核帳切換">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={auditLens === "schools"}
                    onClick={() => setAuditLens("schools")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      auditLens === "schools"
                        ? "btn-imperial"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    五派原典與盲派做功
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={auditLens === "benchmark"}
                    onClick={() => setAuditLens("benchmark")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      auditLens === "benchmark"
                        ? "btn-imperial"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    五年四域實證推演
                  </button>
                </div>
              </div>
              {auditLens === "schools" ? (
                <BaziFiveSchoolAuditCard bazi={bazi} />
              ) : (
                <BaziBenchmarkDomainLedgerCard bazi={bazi} targetYear={targetYear || new Date().getFullYear()} />
              )}
            </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
                  <span className="text-[var(--text-muted)]">
                    看完四柱結構與用神決策後，接著檢視十神心性、伴侶氣質、生財模型與六大面向評析
                  </span>
                  <button
                    type="button"
                    onClick={() => setNatalStage("facets")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-secondary font-semibold cursor-pointer touch-manipulation"
                  >
                    下一步：02 · 十神・感情・六大面向
                    <ArrowRight className="w-3.5 h-3.5 tone-brand" />
                  </button>
                </div>
              </div>
            )}

            {natalStage === "facets" && (
              <div className="space-y-6">
            {/* 3C + 3C.2 + 3D: Five Ten-God Cluster, Spouse Palace & Monetization, Six-Facet Deep Commentary */}
            <BaziTenGodAndFacetsSection bazi={bazi} />

            {/* 3B.0 Month Commander (人元司令分野) × Pattern Integrity & Classical Combinations */}
            {(bazi.monthCommander || bazi.patternAudit || (bazi.classicalCombos && bazi.classicalCombos.length > 0)) && (
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left: Month Commander + Day Pillar NaYin Essence */}
                <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 space-y-3.5 border border-[var(--border-subtle)]">
                  {bazi.monthCommander && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                          <Compass className="w-4 h-4 tone-gold" />
                          《淵海子平》人元司令分野
                        </h3>
                        <span className="text-xs px-2 py-0.5 rounded-full pill-gold font-semibold">
                          {bazi.monthCommander.jieName}後第 {bazi.monthCommander.daysAfterJie} 日
                        </span>
                      </div>
                      <div className="surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-subtle)]/80">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-semibold text-[var(--text-main)]">
                            當令用事人元：
                            <span className={`ml-1 px-2 py-0.5 rounded font-bold ${EL_COLOR[bazi.monthCommander.commanderElement]}`}>
                              {bazi.monthCommander.commanderStem}{bazi.monthCommander.commanderElement}（{bazi.monthCommander.commanderTenGod}）
                            </span>
                          </span>
                          <span className="text-xs text-[var(--text-muted)] font-semibold">
                            {bazi.monthCommander.commanderRole}司權
                          </span>
                        </div>
                        <div className="text-xs font-mono text-[var(--text-muted)]">
                          {bazi.monthCommander.monthBranch}月分野：{bazi.monthCommander.scheduleSummary}
                        </div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                          {bazi.monthCommander.note}
                        </p>
                      </div>
                    </div>
                  )}

                  {bazi.dayNaYinDetail && (
                    <div className="surface-elevated rounded-xl p-3 space-y-1 border-l-2 border-[var(--accent-gold)] text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="font-serif-editorial text-sm tone-gold">
                          日柱納音精義：{bazi.dayNaYinDetail.name}
                        </strong>
                        <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded font-semibold ${EL_COLOR[bazi.dayNaYinDetail.element]}`}>
                          {bazi.dayNaYinDetail.imagery}
                        </span>
                      </div>
                      <p className="text-[var(--text-main)]/90 leading-relaxed">{bazi.dayNaYinDetail.trait}</p>
                    </div>
                  )}
                </div>

                {/* Right: Pattern Integrity Audit + Classical Ten-God Combinations */}
                <div className="lg:col-span-7 surface-card rounded-xl p-4 sm:p-5 space-y-3.5 border border-[var(--border-subtle)]">
                  {bazi.patternAudit && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                          <BookOpen className="w-4 h-4 tone-cinnabar" />
                          《子平真詮》格局成敗與相神救應（{bazi.patternAudit.patternName}）
                        </h3>
                        <span
                          className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${
                            bazi.patternAudit.grade === "清純成格"
                              ? "pill-jade"
                              : bazi.patternAudit.grade === "成格帶救"
                              ? "pill-gold"
                              : "pill-cinnabar"
                          }`}
                        >
                          {bazi.patternAudit.grade}
                        </span>
                      </div>
                      <div className="surface-elevated rounded-xl p-3 space-y-1.5 text-xs">
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] italic">
                          {bazi.patternAudit.classicalQuote}
                        </div>
                        <p className="leading-relaxed text-[var(--text-main)]/92">
                          <strong className="tone-gold">核心相神【{bazi.patternAudit.xiangShen}】：</strong>
                          {bazi.patternAudit.verdict}
                        </p>
                        <div className="text-[length:var(--type-meta)] px-2.5 py-1.5 rounded-lg pill-jade font-medium">
                          ▸ 破局／成格建議：{bazi.patternAudit.actionGuide}
                        </div>
                      </div>
                      {bazi.dayMaster.patternState && (
                        <details className="surface-elevated rounded-xl p-3 text-[13px] leading-[1.8]">
                          <summary className="cursor-pointer font-medium tone-gold min-h-[40px] flex items-center">
                            格局依據與原典（{bazi.dayMaster.patternState.kind}
                            {bazi.dayMaster.patternState.zhuanWangName ? `・${bazi.dayMaster.patternState.zhuanWangName}` : ""}）
                          </summary>
                          <div className="mt-2 space-y-2 text-[var(--text-main)]/92">
                            <p>{bazi.dayMaster.patternState.note}</p>
                            {bazi.dayMaster.patternState.lifeInterpretation && (
                              <p>{bazi.dayMaster.patternState.lifeInterpretation}</p>
                            )}
                            {bazi.dayMaster.patternState.classicalCitation && (
                              <div className="space-y-1 text-[var(--text-muted)]">
                                <div className="font-medium text-[var(--text-main)]">
                                  {bazi.dayMaster.patternState.classicalCitation.citationLabel}
                                </div>
                                <p>「{bazi.dayMaster.patternState.classicalCitation.originalText}」</p>
                                <p>{bazi.dayMaster.patternState.classicalCitation.plainReading}</p>
                              </div>
                            )}
                          </div>
                        </details>
                      )}
                      {(() => {
                        const qlzh = lookupQianliZaohuaCanon(bazi.dayMaster.gan, bazi.patternAudit?.patternName);
                        return (
                          <div className="surface-elevated rounded-xl p-3 space-y-1.5 text-xs border border-[var(--border-subtle)]/70">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                                《千里命稿》×《造化元鑰》實戰雙斷（{qlzh.dayMasterCanon.dayMaster}日主・{qlzh.tenGodCanon.tenGod}）
                              </span>
                              <span className="text-[length:var(--type-meta)] pill-indigo px-2 py-0.5 rounded-full font-semibold">
                                {qlzh.tenGodCanon.tenGod}主軸
                              </span>
                            </div>
                            <p className="text-[13px] text-[var(--text-muted)] italic leading-[1.8]">
                              「{qlzh.dayMasterCanon.classicalQuote}」
                            </p>
                            <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                              <strong className="tone-gold">職涯適配：</strong>{qlzh.tenGodCanon.careerFit}　
                              <strong className="tone-jade">破局樞紐：</strong>{qlzh.dayMasterCanon.successKey}
                            </p>
                            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                              <strong className="tone-cinnabar">風險提醒：</strong>{qlzh.dayMasterCanon.pitfallGuard}
                            </p>
                          </div>
                        );
                      })()}
                      {(() => {
                        const modernInsights = findBaziModernPracticeInsights(
                          bazi.dayMaster.gan,
                          [bazi.patternAudit?.patternName || "", ...bazi.pillars.map((pl) => pl.tenGod || "")],
                          bazi.pillars.map((pl) => pl.zhi),
                          2
                        );
                        return (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                            {modernInsights.map((mi) => (
                              <div key={mi.id} className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]/70">
                                <div className="flex items-center justify-between gap-2 flex-wrap">
                                  <span className="font-serif-editorial font-bold text-[var(--text-main)]">{mi.title}</span>
                                  <span className="text-[length:var(--type-meta)] font-mono pill-gold px-2 py-0.5 rounded-full font-semibold">{mi.sourceBook}</span>
                                </div>
                                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{mi.corePrinciple}</p>
                                <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                                  <strong className="tone-jade">實務行動：</strong>{mi.actionDirective}
                                </p>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {bazi.classicalCombos && bazi.classicalCombos.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                      <div className="text-xs font-semibold text-[var(--text-muted)] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 tone-gold" />
                        原局檢出經典十神與氣象組合（共 {bazi.classicalCombos.length} 項）
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {bazi.classicalCombos.map((cb) => (
                          <div key={cb.name} className="surface-elevated rounded-xl p-3 space-y-1 text-xs border border-[var(--border-subtle)]/70">
                            <div className="flex items-center justify-between gap-1.5 flex-wrap">
                              <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                                {cb.name}
                              </span>
                              <span
                                className={`text-xs px-1.5 py-0.5 rounded font-semibold ${
                                  cb.polarity === "上吉格局"
                                    ? "pill-jade"
                                    : cb.polarity === "雙面張力"
                                    ? "pill-gold"
                                    : "pill-cinnabar"
                                }`}
                              >
                                {cb.polarity}
                              </span>
                            </div>
                            <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">{cb.modernInsight}</p>
                            <div className="text-xs text-[var(--text-muted)]">實戰：{cb.remedy}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
                  <span className="text-[var(--text-muted)]">
                    想進一步查閱古法結構機制、56 神煞全典與《窮通／三命／滴天髓》原典？
                  </span>
                  <button
                    type="button"
                    onClick={() => setNatalStage("deep")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-secondary font-semibold cursor-pointer touch-manipulation"
                  >
                    下一步：03 · 古法機制・神煞・三典原典
                    <ArrowRight className="w-3.5 h-3.5 tone-brand" />
                  </button>
                </div>
              </div>
            )}

            {natalStage === "deep" && (
              <div className="space-y-6">
            {/* 3A.6 Classical Structural Mechanisms & School-Divergence Transparency */}
            {(classicalMechanisms.mechanisms.length > 0 || classicalMechanisms.boundaryAdvisories.length > 0 || classicalMechanisms.stemCombineAudits.length > 0 || classicalMechanisms.branchClashMitigations.length > 0) && (
              <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3.5 border border-[var(--accent-gold)]/28">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="space-y-0.5">
                    <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2 tone-brand">
                      <BookOpen className="w-4 h-4 shrink-0" />
                      古籍生克結構自動偵測 × 派別口徑透明提醒
                    </h3>
                    <p className="text-[12px] text-[var(--text-secondary)] leading-[1.75]">
                      {classicalMechanisms.opening}
                    </p>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-semibold shrink-0">
                    原典實算 · {classicalMechanisms.mechanisms.length} 組結構
                  </span>
                </div>

                {classicalMechanisms.mechanisms.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {classicalMechanisms.mechanisms.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-lg p-3.5 bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                            {m.name}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] font-semibold">
                              {m.sourceBook}
                            </span>
                            <span
                              className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                                m.polarity === "助力結構"
                                  ? "pill-jade"
                                  : m.polarity === "轉化樞紐"
                                  ? "pill-indigo"
                                  : "pill-gold"
                              }`}
                            >
                              {m.polarity}
                            </span>
                          </div>
                        </div>
                        <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                          命盤證據：{m.evidenceTag}
                        </div>
                        <p className="text-[length:var(--type-meta)] italic text-[var(--text-secondary)] pl-2.5 border-l-2 border-[var(--accent-gold)]/55">
                          「{m.classicalQuote}」
                        </p>
                        <p className="text-[12px] leading-[1.78] text-[var(--text-main)]/90">
                          {m.plainInsight}
                        </p>
                        <p className="text-[12px] leading-[1.76] text-[var(--text-main)]/90 pt-1 border-t border-[var(--border-subtle)]/70">
                          <strong className="tone-brand">現代活用：</strong>
                          {m.modernAction}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {(classicalMechanisms.stemCombineAudits.length > 0 || classicalMechanisms.branchClashMitigations.length > 0) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                    {classicalMechanisms.stemCombineAudits.map((sc) => (
                      <div
                        key={sc.pairLabel + sc.pillars}
                        className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--accent-brand)]/25"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                            天干五合：{sc.pairLabel}
                          </span>
                          <span
                            className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded font-semibold ${
                              sc.status === "合化得令"
                                ? "pill-jade"
                                : sc.status === "爭合妬合"
                                ? "pill-cinnabar"
                                : "pill-gold"
                            }`}
                          >
                            {sc.status}
                          </span>
                        </div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                          {sc.reading}
                        </p>
                      </div>
                    ))}
                    {classicalMechanisms.branchClashMitigations.map((bc) => (
                      <div
                        key={bc.clashLabel + bc.harmonyLabel}
                        className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--accent-jade)]/30"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                            貪合忘沖・合能解沖
                          </span>
                          <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-jade font-semibold">
                            {bc.harmonyLabel}
                          </span>
                        </div>
                        <div className="text-xs font-mono text-[var(--text-muted)]">
                          化解對象：{bc.clashLabel}
                        </div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                          {bc.reading}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {classicalMechanisms.boundaryAdvisories.length > 0 && (
                  <div className="space-y-2 pt-1">
                    {classicalMechanisms.boundaryAdvisories.map((adv) => (
                      <div
                        key={adv.id}
                        className="reading-well-accent p-3 text-[12px] space-y-1"
                      >
                        <div className="font-serif-editorial font-bold text-[var(--text-main)]">
                          派別口徑透明提醒：{adv.topic}
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                          {adv.schoolA.name}（{adv.schoolA.rule}）vs. {adv.schoolB.name}（{adv.schoolB.rule}）
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-main)]/90">
                          <strong className="tone-gold">玄樞建議：</strong>
                          {adv.plainGuidance}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]/70">
                  {classicalMechanisms.closing}
                </p>
              </section>
            )}

            {/* 3B. Unified 扶抑 × 調候 × 通關合參總綱 + 干支合沖與核心神煞全覽 */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="surface-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                      <Flame className="w-4 h-4 tone-cinnabar" />
                      扶抑 × 調候 × 通關合參總綱
                    </h3>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {bazi.hourPillarExcluded ? "三柱六字計權 · " : ""}
                      {dayMaster.deLing ? "得令" : "失令"} · 得地 {dayMaster.deDiCount} 柱 · 得勢{" "}
                      {dayMaster.deShiCount} 透
                    </span>
                  </div>

                  {/* Compact Natal 5-Element Weighted Breakdown Ribbon (Synced 100% with Tab 2 WuXing Wheel) */}
                  <div className="surface-elevated rounded-xl p-3 space-y-2 border border-[var(--border-subtle)]/75">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--text-main)]">
                        原局五行藏干加權分佈（合計 100%）
                      </span>
                      <span>
                        {bazi.hourPillarExcluded ? "依年月日 6 字含藏干" : "依四柱 8 字含藏干"}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {(["木", "火", "土", "金", "水"] as ElementName[]).map((el) => {
                        const item = bazi.elements[el];
                        const isXi = dayMaster.xiYong.includes(el);
                        const isJi = dayMaster.jiShen.includes(el);
                        return (
                          <button
                            key={el}
                            type="button"
                            onClick={() => setStudioTab("wuxing")}
                            className="surface-card rounded-lg p-2 text-center space-y-1 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 transition-colors cursor-pointer"
                            title={`查看【${el}】行通關與養生詳解（明字 ${item.count} 個・加權 ${item.weight}）`}
                          >
                            <div className="flex items-center justify-center gap-0.5">
                              <span className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold leading-none ${EL_COLOR[el]}`}>
                                {el}
                              </span>
                              {isXi && <span className="text-[length:var(--type-meta)] font-semibold tone-jade">喜</span>}
                              {isJi && <span className="text-[length:var(--type-meta)] font-semibold tone-cinnabar">忌</span>}
                            </div>
                            <div className="font-mono font-semibold text-xs text-[var(--text-main)] leading-none">
                              {item.pct}%
                            </div>
                            <div className="h-1.5 rounded-full bar-track overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${item.pct > 0 ? Math.max(6, item.pct) : 0}%`,
                                  backgroundColor: EL_BAR_COLOR[el],
                                }}
                              />
                            </div>
                            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-mono leading-none">
                              {item.count}字
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="surface-elevated rounded-xl p-2.5 space-y-1">
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-semibold">扶抑喜用</div>
                      <div className="flex items-center justify-center gap-1 flex-wrap">
                        {dayMaster.xiYong.map((el) => (
                          <span key={el} className={`text-xs px-2 py-0.5 rounded font-semibold ${EL_COLOR[el]}`}>
                            {el}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="surface-elevated rounded-xl p-2.5 space-y-1">
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-semibold">通關藥引</div>
                      <div className="flex items-center justify-center">
                        <span className={`text-xs px-2.5 py-0.5 rounded font-semibold ${EL_COLOR[activeBridgeEl]}`}>
                          {activeBridgeEl}
                        </span>
                      </div>
                    </div>
                    <div className="surface-elevated rounded-xl p-2.5 space-y-1">
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-semibold">原局忌神</div>
                      <div className="flex items-center justify-center gap-1 flex-wrap">
                        {dayMaster.jiShen.map((el) => (
                          <span key={el} className="text-xs px-2 py-0.5 rounded surface-card font-semibold opacity-85">
                            {el}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="text-[13px] p-3.5 rounded-xl surface-elevated border-l-2 border-[var(--accent-gold)] leading-[1.8]">
                    <strong className="tone-gold">《窮通寶典》寒暖調候與扶抑合參：</strong>
                    {dayMaster.tiaoHou}
                  </div>

                  <div className="text-[13px] p-3 rounded-xl surface-elevated leading-[1.8] text-[var(--text-main)]/90">
                    <strong className="tone-jade">五行通關解析（{tongGuan.flowLabel}）：</strong>
                    {tongGuan.headline}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStudioTab("wuxing")}
                  className="w-full text-xs py-2.5 px-3 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 tone-cinnabar" />
                  <span>進入「五行通關・養生・產業」完整互動羅盤</span>
                  <ArrowRight className="w-3.5 h-3.5 tone-gold" />
                </button>
              </div>

              <div className="surface-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                    <Compass className="w-4 h-4 tone-gold" />
                    干支合沖刑害與能量氣勢摘要
                  </h3>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[var(--text-muted)]">
                      四柱天干五合・地支三會三合六合・六沖三刑六害
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {bazi.branchInteractions && bazi.branchInteractions.length > 0 ? (
                        bazi.branchInteractions.map((inter) => (
                          <span
                            key={inter}
                            className={`text-xs px-2.5 py-1 rounded-lg font-semibold ${
                              inter.includes("沖") || inter.includes("刑") || inter.includes("害")
                                ? "pill-cinnabar"
                                : "pill-jade"
                            }`}
                          >
                            {inter}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs px-2.5 py-1 rounded-lg surface-elevated text-[var(--text-muted)]">
                          四柱干支平和穩健，無劇烈沖刑相害
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Concise Non-Redundant ShenSha Energy Balance Summary */}
                  {(() => {
                    let ji = 0;
                    let mid = 0;
                    let sha = 0;
                    for (const s of bazi.shenSha) {
                      const cat = lookupBaziShenShaCanon(s.name)?.category;
                      if (cat === "吉神") ji += 1;
                      else if (cat === "煞星磨練") sha += 1;
                      else mid += 1;
                    }
                    const total = Math.max(1, ji + mid + sha);
                    return (
                      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--text-muted)] flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 tone-gold" />
                            原局神煞氣場結構（共 {bazi.shenSha.length} 柱次）
                          </span>
                          <span className="text-xs text-[var(--text-muted)]">
                            喜用 {dayMaster.xiYong.join("・") || "中和"}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full overflow-hidden flex bg-[var(--bg-muted)]">
                          <div
                            className="bg-[var(--accent-jade)] transition-all"
                            style={{ width: `${(ji / total) * 100}%` }}
                            title={`吉神護佑 ${ji}`}
                          />
                          <div
                            className="bg-[var(--accent-cyan)] transition-all"
                            style={{ width: `${(mid / total) * 100}%` }}
                            title={`中性動能 ${mid}`}
                          />
                          <div
                            className="bg-[var(--accent-cinnabar)] transition-all"
                            style={{ width: `${(sha / total) * 100}%` }}
                            title={`煞星磨練 ${sha}`}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center text-[length:var(--type-meta)]">
                          <div className="rounded-lg py-1.5 px-2 surface-elevated border border-[var(--border-subtle)]/80">
                            <div className="font-mono font-bold tone-jade text-sm">{ji}</div>
                            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">吉神護佑</div>
                          </div>
                          <div className="rounded-lg py-1.5 px-2 surface-elevated border border-[var(--border-subtle)]/80">
                            <div className="font-mono font-bold tone-indigo text-sm">{mid}</div>
                            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">中性動能</div>
                          </div>
                          <div className="rounded-lg py-1.5 px-2 surface-elevated border border-[var(--border-subtle)]/80">
                            <div className="font-mono font-bold tone-cinnabar text-sm">{sha}</div>
                            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">煞星磨練</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                <a
                  href="#bazi-shensha-encyclopedia"
                  className="w-full text-xs py-2.5 px-3 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 tone-gold" />
                  <span>前往下方「四柱神煞矩陣 × 56 星辨證」</span>
                  <ArrowRight className="w-3.5 h-3.5 tone-gold" />
                </a>
              </div>
            </section>

            {/* 3B-2. Interactive 56-Star BaZi ShenSha Encyclopedia & Dialectical Canon Decoder */}
            <div id="bazi-shensha-encyclopedia" className="scroll-mt-20">
              <BaziShenShaExplorer
                shenSha={bazi.shenSha}
                xiYong={dayMaster.xiYong}
                jiShen={dayMaster.jiShen}
                pillars={bazi.pillars}
                dayMasterStrength={dayMaster.strengthLabel}
                targetYear={activeYear}
              />
            </div>

            {/* Classical Books 3-Tab Interactive Reader: 《窮通寶鑑》120 調候 × 《三命通會》120 論日時 × 《滴天髓》十干真義 */}
            <BaziClassicalBooksCard bazi={bazi} />

            {/* Four-Pillar Reverse Date Lookup & 12-Shichen Event Rectifier Workbench */}
            <BaziReverseAndRectifyCard bazi={bazi} />
              </div>
            )}
          </m.div>
        )}

        {studioTab === "wuxing" && (
          <m.div
            key="tab-wuxing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <WuXingSynergyWheel bazi={bazi} nameology={nameology} />
          </m.div>
        )}

        {studioTab === "nameology" && (
          <m.div
            key="tab-nameology"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <BaziNameologyTab bazi={bazi} nameology={nameology} />
          </m.div>
        )}

        {studioTab === "classics_dayun" && (
          <m.div
            key="tab-classics-dayun"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="space-y-6"
          >
            <BaziLuckDrilldownCard bazi={bazi} activeYear={activeYear} />
            <BaziDaoistLuckTab
              bazi={bazi}
              activeYear={activeYear}
              tier={tier}
              onUpgradeClick={onUpgradeClick}
            />
          </m.div>
        )}
      </AnimatePresence>

      {/* Five-School Classical Verdicts & Era-Context Reference (Lazy via /api/kb?section=schools&system=bazi) */}
      <MultiSchoolCompareCard
        system="bazi"
        highlightKeywords={[
          dayMaster.patternName,
          ...dayMaster.xiYong,
          ...bazi.pillars.map((p) => p.tenGod).filter(Boolean).slice(0, 3),
        ]}
      />
    </div>
  );
}
