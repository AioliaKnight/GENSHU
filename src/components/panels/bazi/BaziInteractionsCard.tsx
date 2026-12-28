"use client";

import React, { useMemo, useState } from "react";
import type { BaziResult } from "@/lib/types";
import { getTransitTensionProfile } from "@/lib/data/siteWideLexiconDB";
import {
  analyzeBaziBranchInteractions,
  buildAdjacentShichenPreviews,
  computeSexagenaryYearPillar,
  computeTransitNatalCollisions,
} from "@/lib/engines/baziInteractionsEngine";
import { Calendar, Clock, GitCompare, Layers, Scale, ShieldAlert, Sparkles } from "lucide-react";

interface BaziInteractionsCardProps {
  bazi: BaziResult;
  targetYear?: number;
}

export function BaziInteractionsCard({ bazi, targetYear }: BaziInteractionsCardProps) {
  const baseYear = targetYear || new Date().getFullYear();
  const [view, setView] = useState<"interactions" | "transit" | "shichen">("interactions");
  const [selectedYear, setSelectedYear] = useState<number>(baseYear);

  const branches = useMemo(() => bazi.pillars.map((p) => p.zhi), [bazi.pillars]);
  const report = useMemo(() => analyzeBaziBranchInteractions(branches), [branches]);
  const shichenList = useMemo(() => buildAdjacentShichenPreviews(bazi), [bazi]);

  const transitReport = useMemo(() => {
    const activeDaYun =
      bazi.daYun.find((d) => selectedYear >= d.startYear && selectedYear <= d.endYear)?.ganZhi ||
      bazi.daYun[0]?.ganZhi;
    return computeTransitNatalCollisions({
      natalPillars: bazi.pillars.slice(0, 4).map((p) => ({
        label: p.label,
        ganZhi: p.ganZhi,
      })),
      dayMasterGan: bazi.dayMaster.gan,
      transitGanZhi: computeSexagenaryYearPillar(selectedYear),
      transitLabel: `${selectedYear}流年`,
      daYunGanZhi: activeDaYun,
    });
  }, [bazi.pillars, bazi.dayMaster.gan, bazi.daYun, selectedYear]);

  return (
    <section
      aria-label="四柱地支互動強弱、流年生活引動與相鄰時辰對照"
      className="surface-card rounded-xl p-5 sm:p-6 space-y-4"
    >
      {/* Header + 3-Tab Segmented Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="font-display-latin text-xs tracking-[0.18em] uppercase tone-gold">
            BRANCH DYNAMICS, TRANSIT COLLISIONS & SHICHEN CHECK
          </div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] flex items-center gap-2">
            <GitCompare className="w-4 h-4 tone-brand shrink-0" />
            四柱互動強弱 × 流年生活引動 × 相鄰時辰對照
          </h3>
        </div>

        <div className="inline-flex flex-wrap p-1 rounded-xl segmented-track text-xs self-start lg:self-center shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setView("interactions")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              view === "interactions"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            原局八類定級
          </button>
          <button
            type="button"
            onClick={() => setView("transit")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              view === "transit"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            流年生活引動
          </button>
          <button
            type="button"
            onClick={() => setView("shichen")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              view === "shichen"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            相鄰時辰對照
          </button>
        </div>
      </div>

      {/* Plain-Language Quick Reading Guide */}
      <div className="reading-well rounded-xl px-3.5 py-2.5 border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-brand)] text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">
        <strong className="font-serif-editorial font-semibold text-[var(--text-main)] mr-1.5">
          白話怎麼看：
        </strong>
        {view === "interactions"
          ? "「合」代表容易串聯與緩衝，「沖、刑」代表生活裡容易反覆拉扯或推著你改變的地方。「微幅波動」是有緩衝的小插曲，「變動提醒」代表有感調整、預留彈性即可，「轉折高峰」則是值得提前備案的關鍵分水嶺。"
          : view === "transit"
          ? "這裡把「今年流年」和「你的本命四柱」分開比對，只抓真正被今年點燃的柱位——年柱看大環境長輩、月柱看職場事業、日柱看親密關係與住居、時柱看作品與後輩。"
          : "若出生時間剛好落在兩小時交界（或跨真太陽時邊界），切換相鄰時辰可直接確認命盤核心性格與晚年走勢是否跟著改道。"}
      </div>

      {/* VIEW 1: 8 Classical Earthly Branch Interactions + 3-Tier Severity Grading */}
      {view === "interactions" && (
        <div className="space-y-4">
          {/* 3-Tier Conflict Severity Summary Strip */}
          <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[length:var(--type-meta)] font-semibold tone-brand inline-flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  原局互動強度總覽
                </span>
                <span
                  className={`tag-slip text-[length:var(--type-meta)] font-medium ${
                    report.severitySummary.maxLevel === 3
                      ? "pill-cinnabar"
                      : report.severitySummary.maxLevel === 2
                        ? "pill-gold"
                        : "pill-jade"
                  }`}
                >
                  {report.severitySummary.maxLevel === 0
                    ? "清純平穩 · 無刑沖破害"
                    : `${getTransitTensionProfile(report.severitySummary.maxLevel).badgeLabel} · ${getTransitTensionProfile(report.severitySummary.maxLevel).shortLabel}`}
                </span>
              </div>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                {report.severitySummary.headline}
              </p>
            </div>
            <div className="flex items-center gap-2 text-[length:var(--type-meta)] font-mono shrink-0 flex-wrap">
              {report.severitySummary.maxLevel === 0 ? (
                <span className="px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  相合助力 {report.harmonies.length} · 衝突 0
                </span>
              ) : (
                <>
                  <span
                    title="輕微摩擦・有緩衝，日常多半只是小插曲"
                    className="px-2 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    微幅波動 {report.severitySummary.level1Count}
                  </span>
                  <span
                    title="中度變動・留好緩衝，生活裡會有感需要微調"
                    className="px-2 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    變動提醒 {report.severitySummary.level2Count}
                  </span>
                  <span
                    title="高度變動・提前備案，適合主動取捨的關鍵課題"
                    className={`px-2 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] ${
                      report.severitySummary.level3Count > 0
                        ? "text-[var(--accent-cinnabar)] font-medium"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    轉折高峰 {report.severitySummary.level3Count}
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-[13px] sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
            {report.summary}
          </p>

          {/* Same-Pillar Convergence & Clash (同柱合沖並見) */}
          {report.samePillarDuals.length > 0 && (
            <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/35 p-4 space-y-1.5">
              <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.1em] tone-gold flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" />
                《子平真詮》同柱合沖並見深度提示
              </div>
              {report.samePillarDuals.map((d, idx) => (
                <p key={idx} className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                  {d.classicalNote}
                </p>
              ))}
            </div>
          )}

          {/* 2-Column Split: Harmonies vs Tensions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Harmonies */}
            <div className="reading-well rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-xs font-semibold tone-jade flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  相合助力（三會・三合・六合・暗合）
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {report.harmonies.length} 組
                </span>
              </div>

              {report.harmonies.length === 0 ? (
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8] py-2">
                  原局四支無明顯合局，代表各宮位能量界線分明、獨立運作，逢流年歲運合動時感應特別鮮明。
                </p>
              ) : (
                <div className="space-y-2.5">
                  {report.harmonies.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                          {item.title}
                        </span>
                        <span className="tag-slip pill-jade text-[length:var(--type-meta)]">{item.kind}</span>
                      </div>
                      <div className="text-[length:var(--type-meta)] font-medium tone-gold">{item.lifeDomain}</div>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                        {item.plainInsight}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tensions with 3-Tier Severity Badges */}
            <div className="reading-well rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-xs font-semibold tone-cinnabar flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5" />
                  張力修煉（六沖・相刑・六害・相破）
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {report.tensions.length} 組
                </span>
              </div>

              {report.tensions.length === 0 ? (
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8] py-2">
                  原局四支平順無刑沖破害，生活節奏相對穩定少劇烈震盪，適合靠長期複利與深耕累積成果。
                </p>
              ) : (
                <div className="space-y-2.5">
                  {report.tensions.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                          {item.title}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="tag-slip pill-cinnabar text-[length:var(--type-meta)]">{item.kind}</span>
                          {item.severityLevel && (
                            <span
                              className={`tag-slip text-[length:var(--type-meta)] font-mono font-semibold ${
                                item.severityLevel === 3
                                  ? "pill-cinnabar"
                                  : item.severityLevel === 2
                                    ? "pill-gold"
                                    : "pill-jade"
                              }`}
                            >
                              L{item.severityLevel} {item.severityLabel}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-[length:var(--type-meta)] font-medium tone-gold">{item.lifeDomain}</div>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                        {item.plainInsight}
                      </p>
                      {item.mitigatedBy && item.mitigatedBy.length > 0 && (
                        <div className="text-xs tone-jade font-medium pt-0.5">
                          合解緩衝：{item.mitigatedBy.join("、")}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Isolated Query-Filtered Transit × Natal Pillar-by-Pillar Matrix (+rel.) */}
      {view === "transit" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl surface-elevated border border-[var(--border-subtle)] p-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  {selectedYear} 流年（{transitReport.transitGanZhi}）× 本命四柱感應矩陣
                </span>
                <span className="tag-slip pill-gold text-xs font-semibold">
                  流年十神・{transitReport.transitTenGod}
                </span>
                <span
                  className={`tag-slip text-xs font-mono font-semibold ${
                    transitReport.severityLevel === 3
                      ? "pill-cinnabar"
                      : transitReport.severityLevel === 2
                        ? "pill-gold"
                        : "pill-jade"
                  }`}
                >
                  {getTransitTensionProfile(transitReport.severityLevel).badgeLabel} · {getTransitTensionProfile(transitReport.severityLevel).shortLabel}
                </span>
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                核心引動：{transitReport.primaryTrigger}。{getTransitTensionProfile(transitReport.severityLevel).plainExplain}
              </p>
            </div>

            <div className="inline-flex rounded-lg p-0.5 bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[length:var(--type-meta)] shrink-0 self-start sm:self-center">
              {[baseYear, baseYear + 1].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-2.5 py-1 rounded-md font-mono font-bold cursor-pointer transition-colors ${
                    selectedYear === yr
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {yr}（{computeSexagenaryYearPillar(yr)}）
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {transitReport.slots.map((slot) => {
              const hasRel = slot.relations.length > 0;
              const isHighTension = slot.relations.some((r) =>
                ["天剋地沖", "伏吟", "六沖", "相刑", "自刑"].includes(r)
              );
              return (
                <div
                  key={slot.pillarLabel}
                  className={`rounded-xl p-3.5 border space-y-2 ${
                    isHighTension
                      ? "border-[var(--accent-cinnabar)]/45 bg-[var(--bg-card)]"
                      : hasRel
                        ? "border-[var(--accent-brand)]/40 bg-[var(--bg-card)]"
                        : "border-[var(--border-subtle)] surface-elevated"
                  }`}
                >
                  <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                    <span className="font-bold text-[var(--text-muted)]">{slot.pillarLabel}</span>
                    <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {slot.pillarGanZhi}
                    </span>
                  </div>
                  <div className="pt-1 border-t border-[var(--border-subtle)]">
                    {hasRel ? (
                      <div className="flex flex-wrap gap-1">
                        {slot.relations.map((rel) => (
                          <span
                            key={rel}
                            className={`tag-slip text-[length:var(--type-meta)] font-semibold ${
                              ["天剋地沖", "伏吟", "六沖", "相刑", "自刑", "六害", "相破", "天干相沖"].includes(
                                rel
                              )
                                ? "pill-cinnabar"
                                : "pill-jade"
                            }`}
                          >
                            {rel}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                        平順無干擾
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: Adjacent Shichen Comparator (一字之差) */}
      {view === "shichen" && (
        <div className="space-y-3.5">
          <p className="text-[13px] sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
            出生時間落在交界點、或不確定確切時辰嗎？下方以「五鼠遁」即時對照前後相鄰兩個時辰的時柱十神與地支互動變化，幫你從日常性格與人生節奏反推最契合的時辰。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {shichenList.map((item) => {
              const isCurrent = item.offset === 0;
              return (
                <div
                  key={item.offset}
                  className={`rounded-xl p-4 space-y-2.5 border ${
                    isCurrent
                      ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]/40"
                      : "surface-elevated border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                        isCurrent
                          ? "bg-[var(--accent-brand)] text-[#fcf8ef]"
                          : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {item.shichenName} {item.timeRange}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2 pt-0.5">
                    <div className="font-serif-editorial text-xl font-bold text-[var(--text-main)] tracking-widest">
                      {item.hourPillar}
                    </div>
                    <span className="tag-slip pill-gold text-xs font-semibold">
                      時干・{item.hourTenGod}
                    </span>
                  </div>

                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    {item.plainContrast}
                  </p>

                  <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1">
                    <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] tracking-wider">
                      與年／月／日三柱互動：
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.hourInteractionsWithNatal.map((rel, rIdx) => (
                        <span
                          key={rIdx}
                          className="text-xs px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        >
                          {rel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
