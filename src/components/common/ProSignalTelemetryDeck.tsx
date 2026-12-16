"use client";

import React from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { auditQiongtongAndDitiansui } from "@/lib/data/baziQiongtongDitiansuiDB";
import { ProgressiveDrawer } from "@/components/common/ProgressiveDrawer";
import { useReadingLens } from "@/components/common/ReadingLensToggle";
import { Activity, AlertTriangle, Crosshair, Radio, ShieldCheck } from "lucide-react";

/**
 * GENSHU · 玄樞 — 專業工作者訊號核帳面板（Pro Signal Telemetry Deck, v11.4）
 *
 * 專為命理師、諮詢師與進階研究者設計：
 * 主視野呈現四脈核心訊號卡（SIG-BZ / SIG-ZW / SIG-AS / SIG-HD），
 * 並將流年觸發佇列與六大維度 Δ/σ 核帳表收斂於可展開抽屜中（切換至「專業訊號」模式時自動展開）。
 */
export function ProSignalTelemetryDeck({
  data,
  title = "專業訊號核帳總表（Pro Telemetry）",
}: {
  data: UnifiedAnalysisResponse;
  title?: string;
}) {
  const { bazi, ziwei, natalChart, humanDesign, crossVerification, masterSynthesis, qimen, fengShui, annualProfection } = data;
  const { isProFocus } = useReadingLens("both");
  const dm = bazi.dayMaster;
  const ap = masterSynthesis.annualPanorama;
  const conflict = masterSynthesis.schoolConflictReport;

  const allStems = bazi.pillars.flatMap((p) => [
    p.gan,
    ...(p.hiddenStems || []).map((h) => h.gan),
  ]);
  const qt = auditQiongtongAndDitiansui({
    dayMaster: dm.gan,
    monthBranch: bazi.pillars[1]?.zhi || "寅",
    allStemsAndHidden: allStems,
  });

  const tensionCount = natalChart.aspects.filter((a) => a.nature === "張力").length;
  const harmonyCount = natalChart.aspects.filter((a) => a.nature === "和諧").length;
  const mingStars =
    ziwei.palaces
      .find((p) => p.name.includes("命"))
      ?.majorStars.map((s) => `${s.name}${s.mutagen ? `(化${s.mutagen})` : ""}`)
      .join("・") || "空宮借星";

  const signalCards = [
    {
      code: "SIG-BZ",
      label: "子平八字訊號",
      primary: `${bazi.pillars.map((p) => p.ganZhi).join(" ")}`,
      metrics: [
        `日主 ${dm.gan}${dm.element}（強弱 ${dm.strengthScore}・${dm.strengthLabel}）`,
        `格局：${dm.patternName}${bazi.patternAudit ? `（${bazi.patternAudit.grade}）` : ""}`,
        `喜用【${dm.xiYong.join("、")}】／ 忌【${dm.jiShen.join("、")}】`,
        qt
          ? `窮通調候：需「${qt.entry.priorityStems.join("、")}」｜已見「${qt.presentStems.join("、") || "無"}」｜缺「${qt.missingStems.join("、") || "無"}」`
          : `真太陽時：${bazi.trueSolar.trueSolarTime}`,
      ],
    },
    {
      code: "SIG-ZW",
      label: "紫微斗數訊號",
      primary: `${ziwei.fiveElementsClass} · 命宮 ${mingStars}`,
      metrics: [
        `流年壓力指數：${ziwei.targetYearInfo.pressureScore}/100（流年宮：${ap?.ziweiYearlyPalace || "本命聯動"}）`,
        `流年四化：${ap?.ziweiYearlyMutagens?.join("、") || "依流年干引動"}`,
        `化忌警示數：${ziwei.huaJiAlerts.length} 條（${ziwei.huaJiAlerts[0]?.basis || "無高危化忌"}）`,
        `主軸格局：${ziwei.patternBadges.slice(0, 2).join("／")}`,
      ],
    },
    {
      code: "SIG-AS",
      label: "西洋星盤與週期訊號",
      primary: `太陽${natalChart.sunSign} · 月亮${natalChart.moonSign} · 上升${natalChart.ascendantSign}`,
      metrics: [
        `天頂 MC：${natalChart.midheavenSign} ｜ 相位比：和諧 ${harmonyCount} vs 張力 ${tensionCount}`,
        annualProfection
          ? `希臘小限：第 ${annualProfection.activatedHouse} 宮（年主星 ${annualProfection.timeLord}）`
          : `元素分佈：${natalChart.dominantElementNote}`,
        `奇門遁甲：${qimen.dunType}${qimen.juNumber}局・${qimen.zhiShiDoor.split("（")[0]}・利${qimen.auspiciousDirection.split("（")[0]}`,
        fengShui
          ? `玄空飛星：旺方 ${fengShui.annualHighlights.topProsperityDir.split("（")[0]} ／ 五黃忌 ${fengShui.annualHighlights.avoidFiveYellowDir.split("（")[0]}`
          : "空間方位：依喜用神方位為主",
      ],
    },
    {
      code: "SIG-HD",
      label: "人類圖與跨脈張力訊號",
      primary: `${humanDesign.type} ${humanDesign.profile} · ${humanDesign.definition}`,
      metrics: [
        `內在權威：${humanDesign.authority.split("（")[0]} ｜ 通道 ${humanDesign.channels.length} 條（定義 ${humanDesign.definedCenters.length} 中心）`,
        `策略：${humanDesign.strategy} ｜ 非我警訊：${humanDesign.notSelf}`,
        `東西共振：${crossVerification.overallResonanceScore}%（東均 ${crossVerification.eastAvgScore ?? "--"} vs 西均 ${crossVerification.westAvgScore ?? "--"}）`,
        conflict
          ? `派系張力指數：${conflict.overallTensionIndex}/100（首要：${conflict.conflicts[0]?.id || "NONE"}）`
          : "派系張力：平穩同頻",
      ],
    },
  ];

  const triggerCount = (ap?.natalTriggers?.length || 0) + (conflict?.conflicts?.length || 0);

  return (
    <section className="surface-card rounded-xl p-5 sm:p-6 space-y-4 border border-[var(--accent-indigo)]/35">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2 flex-wrap">
          <Radio className="w-4 h-4 tone-indigo shrink-0" />
          <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)]">
            {title}
          </h3>
          <span className="font-mono text-[10.5px] px-2 py-0.5 rounded pill-indigo font-bold">
            PRACTITIONER SIGNAL VIEW
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
          <span>流年 {data.meta.targetYear} {ap?.ganZhi || ""}</span>
          <span>·</span>
          <span>真太陽時 {bazi.trueSolar.trueSolarTime}</span>
        </div>
      </div>

      {/* 4-Card Structured Signal Grid (Primary Always-Visible Telemetry) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {signalCards.map((card) => (
          <div
            key={card.code}
            className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Crosshair className="w-3.5 h-3.5 tone-brand shrink-0" />
                {card.label}
              </span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">
                {card.code}
              </span>
            </div>
            <div className="font-mono text-xs font-bold tone-brand bg-[var(--bg-card)] rounded-lg px-2.5 py-1.5 border border-[var(--border-subtle)]">
              {card.primary}
            </div>
            <ul className="space-y-1 text-[11.5px] leading-[1.65] text-[var(--text-secondary)]">
              {card.metrics.map((m, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="font-mono tone-indigo shrink-0">›</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Progressive Drawer 1: Annual Triggers & Conflict Flags Queue */}
      {(ap?.natalTriggers?.length || conflict?.conflicts?.length) && (
        <ProgressiveDrawer
          title="流年原局觸發與具名派系衝突佇列"
          subtitle={`太歲 ${ap?.taiSuiStatus || "平穩"} · 觸發 ${ap?.natalTriggers?.length || 0} 條 · 派系張力佇列 ${conflict?.conflicts?.length || 0} 筆`}
          badge={`${triggerCount} 筆訊號`}
          icon={<AlertTriangle className="w-4 h-4 tone-gold" />}
          syncOpen={isProFocus}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
            <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
              <div className="font-bold tone-gold flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                流年原局觸發與太歲訊號（{data.meta.targetYear} {ap?.ganZhi || ""}）
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {ap && (
                  <span className="px-2 py-0.5 rounded pill-gold font-bold">
                    天干{ap.ganTenGod} × 地支{ap.zhiTenGod}
                  </span>
                )}
                {ap?.taiSuiStatus && (
                  <span className="px-2 py-0.5 rounded surface-elevated border border-[var(--border-subtle)]">
                    太歲：{ap.taiSuiStatus}
                  </span>
                )}
                {(ap?.natalTriggers || []).map((tr) => (
                  <span key={tr} className="px-2 py-0.5 rounded pill-cinnabar font-bold">
                    觸發：{tr}
                  </span>
                ))}
                {(!ap?.natalTriggers || ap.natalTriggers.length === 0) && (
                  <span className="px-2 py-0.5 rounded pill-jade font-bold">
                    原局四柱地支無劇烈硬沖
                  </span>
                )}
              </div>
            </div>

            <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
              <div className="font-bold tone-cinnabar flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 shrink-0" />
                具名派系衝突訊號佇列（依張力排序）
              </div>
              <div className="space-y-1">
                {(conflict?.conflicts || []).map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-2 text-[11px] bg-[var(--bg-elevated)] rounded-md px-2.5 py-1 border border-[var(--border-subtle)]"
                  >
                    <span className="truncate font-medium text-[var(--text-main)]">
                      <span className="font-mono text-[10px] text-[var(--text-muted)] mr-1.5">
                        [{c.category}]
                      </span>
                      {c.title}
                    </span>
                    <span className="font-mono font-bold tone-cinnabar shrink-0">
                      S={c.severity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ProgressiveDrawer>
      )}

      {/* Progressive Drawer 2: 6-Dimension Quantitative Delta & Dispersion Telemetry Table */}
      <ProgressiveDrawer
        title="六大維度東西訊號落差（Δ）與系統離散度（σ）核帳表"
        subtitle={`東西綜合共振 ${crossVerification.overallResonanceScore}% · 展開檢視六大領域東均／西均、Δ 落差、σ 離散度與最強反證`}
        badge={`${crossVerification.dimensions.length} 維度明細`}
        icon={<ShieldCheck className="w-4 h-4 tone-jade" />}
        syncOpen={isProFocus}
      >
        <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] surface-card">
          <table className="w-full text-left text-[11.5px] min-w-[600px]">
            <thead className="border-b border-[var(--border-subtle)] text-[10.5px] text-[var(--text-muted)] font-mono">
              <tr>
                <th className="py-2 px-3">維度</th>
                <th className="py-2 px-2.5">加權分</th>
                <th className="py-2 px-2.5">東均 / 西均</th>
                <th className="py-2 px-2.5">東西差 Δ</th>
                <th className="py-2 px-2.5">離散 σ</th>
                <th className="py-2 px-2.5">狀態</th>
                <th className="py-2 px-3">最強發聲 / 最銳反證</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {crossVerification.dimensions.map((dim) => {
                const eAvg = dim.eastAvg ?? dim.weightedScore ?? dim.confidence;
                const wAvg = dim.westAvg ?? dim.weightedScore ?? dim.confidence;
                const delta = eAvg - wAvg;
                return (
                  <tr key={dim.dimension} className="hover:bg-[var(--bg-elevated)]/60">
                    <td className="py-2 px-3 font-bold text-[var(--text-main)] whitespace-nowrap">
                      {dim.dimension}
                    </td>
                    <td className="py-2 px-2.5 font-mono font-bold tone-brand">
                      {dim.weightedScore ?? dim.confidence}
                    </td>
                    <td className="py-2 px-2.5 font-mono whitespace-nowrap">
                      <span className="tone-jade">{eAvg}</span>
                      <span className="text-[var(--text-muted)] mx-1">/</span>
                      <span className="tone-gold">{wAvg}</span>
                    </td>
                    <td className="py-2 px-2.5 font-mono font-bold whitespace-nowrap">
                      <span
                        className={
                          Math.abs(delta) >= 12
                            ? "tone-cinnabar"
                            : Math.abs(delta) >= 7
                            ? "tone-gold"
                            : "tone-jade"
                        }
                      >
                        {delta > 0 ? `+${delta}` : delta}
                      </span>
                    </td>
                    <td className="py-2 px-2.5 font-mono text-[var(--text-secondary)]">
                      {dim.dispersion !== undefined ? dim.dispersion.toFixed(1) : "--"}
                    </td>
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          dim.signalType === "強共識信號"
                            ? "pill-jade"
                            : dim.signalType === "矛盾信號"
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {dim.eastWestStatus || dim.signalType}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-[11px] text-[var(--text-secondary)] max-w-[260px] truncate">
                      {dim.strongestVoice || "多脈平穩"}
                      {dim.sharpestDissent ? ` ｜ 反證：${dim.sharpestDissent}` : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </ProgressiveDrawer>
    </section>
  );
}
