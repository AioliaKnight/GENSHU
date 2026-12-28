"use client";

import React, { useMemo } from "react";
import type { BaziResult, ZiWeiResult } from "@/lib/types";
import { runBaziZiWeiCounterEvidenceAudit } from "@/lib/engines/hecanCounterEvidenceEngine";
import { AlertTriangle, CheckCircle2, Scale, ShieldCheck } from "lucide-react";

export function HecanCounterEvidenceCard({
  bazi,
  ziwei,
}: {
  bazi: BaziResult;
  ziwei: ZiWeiResult;
}) {
  const audit = useMemo(
    () => runBaziZiWeiCounterEvidenceAudit(bazi, ziwei),
    [bazi, ziwei]
  );

  const confPill =
    audit.overallConfidence === "高把握度"
      ? "pill-jade"
      : audit.overallConfidence === "中把握度"
      ? "pill-gold"
      : "pill-cinnabar";

  return (
    <section className="antique-frame rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Scale className="w-4 h-4 tone-cinnabar shrink-0" />
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              八字 × 紫微雙盤「反證審計器」與把握度拆解
            </h3>
            <span className={`tag-verdict ${confPill}`}>
              {audit.overallConfidence}・{audit.confidenceScore}%
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            強制並列兩大東方體系的「雙盤共振」與「顯著反證（例如八字進財強但紫微財帛逢空忌）」，杜絕單盤盲點與報喜不報憂。
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono tabular-nums shrink-0">
          <span className="tag-slip pill-jade font-bold">
            共振 {audit.convergenceCount} 項
          </span>
          <span className="tag-slip pill-cinnabar font-bold">
            反證 {audit.divergenceCount} 項
          </span>
        </div>
      </div>

      {/* 1. Confidence Factors (Shichen Boundary, Historical DST, Cross-System Consensus) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
        {audit.confidenceBreakdown.map((cf) => {
          const pill =
            cf.status === "穩定"
              ? "pill-jade"
              : cf.status === "留意"
              ? "pill-gold"
              : "pill-cinnabar";
          return (
            <div
              key={cf.label}
              className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--text-main)]">{cf.label}</span>
                <span className={`tag-slip text-[length:var(--type-meta)] font-semibold ${pill}`}>{cf.status}</span>
              </div>
              <p className="leading-[1.7] text-[var(--text-secondary)]">{cf.detail}</p>
            </div>
          );
        })}
      </div>

      {/* 2. 6-Arena Counter-Evidence Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
        {audit.items.map((item) => {
          const isDiv = item.alignment === "顯著反證";
          const isRes = item.alignment === "雙盤共振";
          const zwScoreMatch = item.ziweiSignal.match(/(\d+)\s*分/);
          const zwScore = zwScoreMatch ? Number(zwScoreMatch[1]) : null;
          const bothWeakResonance =
            isRes &&
            ((item.domain.includes("流年") &&
              (bazi.annualTransit?.score ?? 68) < 68 &&
              ziwei.targetYearInfo.pressureScore > 58) ||
              (item.domain === "感情伴侶" && item.baziSignal.includes("六沖") && (zwScore ?? 68) < 68) ||
              (item.domain === "福德身心" &&
                (bazi.dayMaster.strengthScore < 38 || bazi.dayMaster.strengthScore > 68) &&
                (zwScore ?? 68) < 68) ||
              (zwScore != null &&
                zwScore < 70 &&
                (item.domain === "事業官祿" || item.domain === "財富現金流" || item.domain === "外拓貴人")));
          const pill = bothWeakResonance ? "pill-gold" : isRes ? "pill-jade" : isDiv ? "pill-cinnabar" : "pill-gold";
          return (
            <div
              key={item.domain}
              className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  {item.domain}
                </span>
                <span className={`tag-slip text-[length:var(--type-meta)] font-semibold ${pill}`}>
                  {item.alignment}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[12px]">
                <div className="rounded-lg px-2.5 py-1.5 surface-elevated border border-[var(--border-subtle)]/70">
                  <span className="font-bold tone-gold">八字：</span>
                  <span className="text-[var(--text-main)]/90">{item.baziSignal}</span>
                </div>
                <div className="rounded-lg px-2.5 py-1.5 surface-elevated border border-[var(--border-subtle)]/70">
                  <span className="font-bold tone-cinnabar">紫微：</span>
                  <span className="text-[var(--text-main)]/90">{item.ziweiSignal}</span>
                </div>
              </div>

              <p
                className={`leading-[1.72] ${
                  isDiv ? "tone-cinnabar font-medium" : "text-[var(--text-secondary)]"
                }`}
              >
                {item.divergenceNote}
              </p>

              <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 text-[var(--text-main)]/92 flex items-start gap-1.5">
                {isDiv ? (
                  <AlertTriangle className="w-3.5 h-3.5 tone-cinnabar shrink-0 mt-0.5" />
                ) : bothWeakResonance ? (
                  <AlertTriangle className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                )}
                <span>
                  <strong>校準建議：</strong>
                  {item.resolutionAdvice}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Report QA Verification Strip */}
      <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold tone-indigo inline-flex items-center gap-1 mr-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          合參品質檢核
        </span>
        {audit.qaChecklist.map((qa) => (
          <span
            key={qa.rule}
            title={qa.note}
            className={`tag-slip text-[length:var(--type-meta)] font-semibold ${
              qa.passed ? "pill-jade" : "pill-gold"
            }`}
          >
            {qa.passed ? "✓" : "▸"} {qa.rule}
          </span>
        ))}
      </div>
    </section>
  );
}
