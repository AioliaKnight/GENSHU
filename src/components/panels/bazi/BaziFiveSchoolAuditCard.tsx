"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Compass, Layers, ShieldCheck, AlertTriangle } from "lucide-react";
import type { BaziResult } from "@/lib/types";
import { computeBaziFiveSchoolReasoning, type ConfidenceTier } from "@/lib/engines/baziFiveSchoolReasoningEngine";
import { auditZipingShenfengCanon } from "@/lib/data/baziZipingShenfengCanonDB";
import { auditBaziMangpaiZuogong } from "@/lib/data/baziMangpaiZuogongCanonDB";

interface BaziFiveSchoolAuditCardProps {
  bazi: BaziResult;
}

function tierPillClass(tier: ConfidenceTier): string {
  if (tier === "高") return "pill-jade";
  if (tier === "中") return "pill-gold";
  return "pill-cinnabar";
}

export function BaziFiveSchoolAuditCard({ bazi }: BaziFiveSchoolAuditCardProps) {
  const [expanded, setExpanded] = useState(false);

  const report = useMemo(() => computeBaziFiveSchoolReasoning(bazi), [bazi]);
  const canonAudit = useMemo(
    () =>
      auditZipingShenfengCanon({
        patternName: bazi.dayMaster.patternName,
        dayMasterStrength: bazi.dayMaster.strengthLabel,
        usefulGods: bazi.dayMaster.xiYong,
        avoidGods: bazi.dayMaster.jiShen,
        monthBranch: bazi.pillars[1]?.zhi || "寅",
        tenGodSummary: bazi.pillars.map((p) => p.tenGod).join(" "),
      }),
    [bazi]
  );
  const mangpaiAudit = useMemo(
    () =>
      auditBaziMangpaiZuogong({
        tenGodSummary: bazi.pillars.map((p) => p.tenGod).join(" "),
        branches: bazi.pillars.map((p) => p.zhi),
        dayMasterStrength: bazi.dayMaster.strengthLabel,
      }),
    [bazi]
  );

  return (
    <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-serif-editorial font-bold tone-gold">
              <Layers className="w-4 h-4" />
              五派格局對照 × 能量流向 × 綜合把握度
            </span>
            <span className={`text-xs px-2.5 py-0.5 rounded-lg font-semibold ${tierPillClass(report.uncertainty.overallTier)}`}>
              綜合把握度：{report.uncertainty.overallTier}
            </span>
            <span className="meta-dot-strip">
              <span>五派共識：{report.consensusElements.join("、")}</span>
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            融合盲派賓主做功、旺衰扶抑、子平格局、調候寒暖與五行流通五派並置對照，並分離「靜態原局結構」與「歲運時間組合」，透明呈現流派一致點與分歧取捨。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="min-h-[40px] text-xs px-3.5 py-1.5 rounded-lg pill-gold font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer self-start sm:self-center"
        >
          {expanded ? "收合完整六維切面" : "展開五派詳解與六維切面"}
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 3-Tier Uncertainty Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {[
          {
            title: "一、星曆排盤準確度",
            data: report.uncertainty.toolCertainty,
          },
          {
            title: "二、靜態原局顯著度",
            data: report.uncertainty.staticSignalClarity,
          },
          {
            title: "三、五派流派共識度",
            data: report.uncertainty.crossSchoolConsensus,
          },
        ].map((item) => (
          <div key={item.title} className="surface-elevated rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--text-main)]">{item.title}</span>
              <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-lg font-semibold tabular-metrics ${tierPillClass(item.data.tier)}`}>
                {item.data.score} 分・{item.data.tier}
              </span>
            </div>
            <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">{item.data.note}</p>
          </div>
        ))}
      </div>

      {report.uncertainty.calibrationWarning && (
        <div className="editorial-callout rounded-lg p-3 flex items-start gap-2 text-xs text-[var(--text-main)]">
          <AlertTriangle className="w-4 h-4 tone-cinnabar shrink-0 mt-0.5" />
          <span>{report.uncertainty.calibrationWarning}</span>
        </div>
      )}

      {/* Spatial Topology Energy Chain + MangPai Work Summary */}
      <div className="surface-elevated rounded-lg p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tone-jade">
            <Compass className="w-3.5 h-3.5" />
            原局賓主能量流向（外在環境年／月 → 個人核心日／時）
          </span>
          <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-lg font-semibold tabular-metrics ${tierPillClass(report.mangPaiSummary.efficiency)}`}>
            盲派做功效率：{report.mangPaiSummary.efficiency}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {report.spatialTopology.nodes.map((node) => (
            <div
              key={node.pillarKey}
              className="rounded-lg p-2.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-1"
            >
              <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                <span className="font-bold text-[var(--text-muted)]">{node.pillarLabel}</span>
                <span className={node.zone === "主位" ? "tone-gold font-bold" : "tone-indigo font-semibold"}>
                  {node.zone}
                </span>
              </div>
              <div className="text-sm font-serif-editorial font-bold text-[var(--text-main)]">
                {node.ganZhi} · {node.stemTenGod}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                五行{node.element} ｜ {node.tiYongRole}
              </div>
            </div>
          ))}
        </div>

        <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
          <strong className="tone-gold">盲派做功判讀（{report.mangPaiSummary.workType}）：</strong>
          {report.mangPaiSummary.guestHostSummary}
        </p>

        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] space-y-0.5">
          <div>
            <strong className="text-[var(--text-main)]">能量流向：</strong>
            {report.spatialTopology.energyFlowChain}
          </div>
          <div>
            <strong className="text-[var(--text-main)]">瓶頸檢核：</strong>
            {report.spatialTopology.bottlenecks.join(" ")}
          </div>
        </div>
      </div>

      {/* 《子平真詮》格局成敗救應 × 《神峰通考》病藥說原典核帳 (v12.82) */}
      <div className="surface-elevated rounded-xl p-3.5 sm:p-4 space-y-2.5 border border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-serif-editorial font-semibold tone-brand">
            《子平真詮》格局成敗 × 《神峰通考》病藥處方
          </div>
          <div className="meta-dot-strip">
            <span>{canonAudit.zipingPattern.patternName}</span>
            <span>{canonAudit.shenfengPrescription.syndromeName.split("（")[0]}</span>
          </div>
        </div>
        <p className="text-xs editorial-prose text-[var(--text-main)]/90">
          {canonAudit.synthesisBrief}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          <div className="surface-card rounded-lg p-3 space-y-1.5 border border-[var(--border-subtle)]">
            <div className="font-bold text-[var(--text-main)]">
              《子平真詮》{canonAudit.zipingPattern.patternName}（{canonAudit.zipingPattern.chapter}）
            </div>
            <p className="text-[13px] italic text-[var(--text-muted)] leading-[1.8]">
              「{canonAudit.zipingPattern.classicalQuote}」
            </p>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              <strong className="text-[var(--text-main)]">救應解藥：</strong>
              {canonAudit.zipingPattern.rescueMechanism}
            </p>
            <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
              {canonAudit.zipingPattern.modernGuidance}
            </p>
          </div>
          <div className="surface-card rounded-lg p-3 space-y-1.5 border border-[var(--border-subtle)]">
            <div className="font-bold text-[var(--text-main)]">
              《神峰通考》{canonAudit.shenfengPrescription.syndromeName}
            </div>
            <p className="text-[13px] italic text-[var(--text-muted)] leading-[1.8]">
              「{canonAudit.shenfengPrescription.classicalQuote}」
            </p>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              <strong className="text-[var(--text-main)]">對症處方：</strong>
              {canonAudit.shenfengPrescription.remedyPrescription}
            </p>
            <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
              {canonAudit.shenfengPrescription.actionGuardrail}
            </p>
          </div>
        </div>
      </div>

      {/* School Consensus & Conflicts */}
      <div className="rounded-lg p-3 border border-[var(--accent-gold)]/35 bg-[var(--bg-elevated)] space-y-1.5">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold tone-gold">
          <ShieldCheck className="w-3.5 h-3.5" />
          五派一致與分歧取捨
        </div>
        <ul className="space-y-1 text-[13px] leading-[1.8] text-[var(--text-main)]/90 list-disc pl-4">
          {report.schoolConflicts.map((line, idx) => (
            <li key={idx}>{line}</li>
          ))}
        </ul>
      </div>

      {/* Expandable 5-School Matrix & 6 Static-vs-Temporal Real-Life Dimensions */}
      {expanded && (
        <div className="space-y-4 pt-1">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[var(--text-main)]">五派獨立判讀明細</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {report.fiveSchools.map((s) => (
                <div key={s.id} className="surface-elevated rounded-lg p-3 space-y-1.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-semibold text-[var(--text-main)]">{s.label}</span>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                      喜 {s.favored.join("、")}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] tone-indigo font-semibold">{s.roleTag}</div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{s.verdict}</p>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">依據：{s.basis}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[var(--text-main)]">
              靜態原局 × 歲運組合六大實務切面（含把握度分級）
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {report.dimensions.map((d) => (
                <div key={d.domain} className="surface-elevated rounded-lg p-3 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-main)]">{d.domain}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                        {d.layer}
                      </span>
                      <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-lg font-semibold tabular-metrics ${tierPillClass(d.confidence)}`}>
                        把握度：{d.confidence}
                      </span>
                    </div>
                  </div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{d.verdict}</p>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">推演依據：{d.evidence}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-[var(--text-main)]">
                《淵海子平》×《千里命稿》× 盲派「五種做功法」變現稽核
              </h4>
              <span className="text-[length:var(--type-meta)] font-mono px-2.5 py-0.5 rounded-full pill-gold font-semibold">
                {mangpaiAudit.primaryZuogong.efficiencyTier}
              </span>
            </div>
            <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
              <div className="font-serif-editorial font-bold text-[var(--text-main)]">
                主做功模式：{mangpaiAudit.primaryZuogong.modeName}（{mangpaiAudit.primaryZuogong.mechanismLabel}）
              </div>
              <p className="text-[var(--text-muted)] leading-relaxed">{mangpaiAudit.primaryZuogong.classicalPrinciple}</p>
              <p className="text-[var(--text-main)]/90 leading-relaxed">
                <strong className="tone-jade">財官變現路徑：</strong>{mangpaiAudit.primaryZuogong.wealthCareerPath}
              </p>
              <p className="text-[var(--text-muted)] leading-relaxed">
                <strong className="tone-cinnabar">盲派護欄：</strong>{mangpaiAudit.primaryZuogong.pitfallGuardrail}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
              {mangpaiAudit.matchedVerses.map((v) => (
                <div key={v.ruleId} className="surface-elevated rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-[var(--text-main)]">{v.sourceBook}</span>
                  </div>
                  <div className="text-[length:var(--type-meta)] tone-gold font-medium">「{v.originalQuote}」</div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{v.actionTip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
