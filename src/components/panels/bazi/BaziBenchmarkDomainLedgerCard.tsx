"use client";

import React, { useMemo, useState } from "react";
import { Compass, Filter, ShieldCheck } from "lucide-react";
import type { BaziResult, NatalChartResult } from "@/lib/types";
import {
  computeBenchmarkDomainLedger,
  type BenchmarkDomainKey,
} from "@/lib/engines/baziBenchmarkDomainEngine";
import type { ConfidenceTier } from "@/lib/engines/baziFiveSchoolReasoningEngine";

interface BaziBenchmarkDomainLedgerCardProps {
  bazi: BaziResult;
  natalChart?: NatalChartResult;
  targetYear: number;
}

const DOMAIN_FILTERS: Array<{ key: "all" | BenchmarkDomainKey; label: string }> = [
  { key: "all", label: "全部四域" },
  { key: "career", label: "事業" },
  { key: "wealth", label: "財運" },
  { key: "marriage", label: "婚姻" },
  { key: "health", label: "身心" },
];

function tierPill(tier: ConfidenceTier): string {
  if (tier === "高") return "pill-jade";
  if (tier === "中") return "pill-gold";
  return "pill-cinnabar";
}

export function BaziBenchmarkDomainLedgerCard({
  bazi,
  natalChart,
  targetYear,
}: BaziBenchmarkDomainLedgerCardProps) {
  const report = useMemo(
    () => computeBenchmarkDomainLedger({ bazi, natalChart, targetYear }),
    [bazi, natalChart, targetYear]
  );

  const [selectedYear, setSelectedYear] = useState<number>(targetYear);
  const [selectedDomain, setSelectedDomain] = useState<"all" | BenchmarkDomainKey>("all");

  const activeYear = report.entriesByYear[selectedYear] ? selectedYear : report.targetYear;
  const rows = (report.entriesByYear[activeYear] || []).filter(
    (item) => selectedDomain === "all" || item.domain === selectedDomain
  );

  return (
    <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-serif-editorial font-bold tone-brand">
              <Compass className="w-4 h-4" />
              五年四域分科證據帳本（排盤事實 × 推理結論解耦）
            </span>
            <span className="text-xs px-2 py-0.5 rounded-md surface-elevated text-[var(--text-muted)] font-mono">
              {activeYear} {rows[0]?.annualGanZhi || ""}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            依循國際命理評測「事實層與推理層分離」方法論，支援按年份與生活領域篩選，逐項列明原典規則依據、置信度分級與可證偽核驗點。
          </p>
        </div>
      </div>

      {/* Year × Category Interactive Filter Strip (Zero Horizontal Scroll) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1 border-t border-[var(--border-subtle)]/70">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="篩選檢視年份">
          {report.candidateYears.map((yr) => {
            const active = yr === activeYear;
            return (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer touch-manipulation transition-colors ${
                  active
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {yr}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="篩選生活領域">
          <Filter className="w-3.5 h-3.5 text-[var(--text-muted)] mr-0.5 hidden sm:inline" />
          {DOMAIN_FILTERS.map((f) => {
            const active = f.key === selectedDomain;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setSelectedDomain(f.key)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer touch-manipulation transition-colors ${
                  active
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Decoupled Fact vs Reasoning Domain Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {rows.map((item) => (
          <div
            key={`${item.year}-${item.domain}`}
            className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                  {item.label}
                </span>
                <span className="font-mono tabular-metrics text-sm font-bold tone-brand">
                  {item.score} 分
                </span>
              </div>
              <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-bold ${tierPill(item.confidenceTier)}`}>
                置信度：{item.confidenceTier}
              </span>
            </div>

            <p className="text-xs editorial-prose text-[var(--text-main)]/92">
              {item.verdict}
            </p>

            {/* Fact Layer */}
            <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)]/80 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11.5px] font-bold text-[var(--text-muted)]">
                  排盤事實與原典依據
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {item.traceableRuleIds.join(" · ")}
                </span>
              </div>
              <ul className="space-y-0.5 text-[11.5px] text-[var(--text-secondary)] list-disc pl-4 leading-relaxed">
                {item.factSignals.map((sig, i) => (
                  <li key={i}>{sig}</li>
                ))}
              </ul>
            </div>

            {/* Guardrail + Falsifiable Check */}
            <div className="space-y-1 text-[11.5px] leading-relaxed">
              <div className="text-[var(--text-main)]/90">
                <strong className="tone-gold">行動護欄：</strong>
                {item.actionGuardrail}
              </div>
              <div className="text-[var(--text-muted)] inline-flex items-start gap-1">
                <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                <span>{item.falsifiableCheck}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
