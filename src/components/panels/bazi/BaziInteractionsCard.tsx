"use client";

import React, { useMemo, useState } from "react";
import type { BaziResult } from "@/lib/types";
import {
  analyzeBaziBranchInteractions,
  buildAdjacentShichenPreviews,
} from "@/lib/engines/baziInteractionsEngine";
import { Clock, GitCompare, Layers, Scale, Sparkles } from "lucide-react";

interface BaziInteractionsCardProps {
  bazi: BaziResult;
}

export function BaziInteractionsCard({ bazi }: BaziInteractionsCardProps) {
  const [view, setView] = useState<"interactions" | "shichen">("interactions");

  const branches = useMemo(() => bazi.pillars.map((p) => p.zhi), [bazi.pillars]);
  const report = useMemo(() => analyzeBaziBranchInteractions(branches), [branches]);
  const shichenList = useMemo(() => buildAdjacentShichenPreviews(bazi), [bazi]);

  return (
    <section
      aria-label="四柱地支刑沖會合與相鄰時辰對照"
      className="surface-card rounded-xl p-5 sm:p-6 space-y-4"
    >
      {/* Header + Segmented Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="font-display-latin text-[10.5px] tracking-[0.18em] uppercase tone-gold">
            BRANCH DYNAMICS & SHICHEN CHECK
          </div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] flex items-center gap-2">
            <GitCompare className="w-4 h-4 tone-brand shrink-0" />
            四柱地支刑沖會合 × 相鄰時辰「一字之差」對照
          </h3>
        </div>

        <div className="inline-flex p-1 rounded-xl segmented-track text-xs self-start sm:self-center shrink-0">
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
            八類地支關係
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

      {/* VIEW 1: 8 Classical Earthly Branch Interactions */}
      {view === "interactions" && (
        <div className="space-y-4">
          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
            {report.summary}
          </p>

          {/* Same-Pillar Convergence & Clash (同柱合沖並見) */}
          {report.samePillarDuals.length > 0 && (
            <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/35 p-4 space-y-1.5">
              <div className="text-[11px] font-bold tracking-[0.1em] tone-gold flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" />
                《子平真詮》同柱合沖並見深度提示
              </div>
              {report.samePillarDuals.map((d, idx) => (
                <p key={idx} className="text-xs text-[var(--text-main)]/92 leading-[1.8]">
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
                <span className="text-xs font-bold tone-jade flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  相合助力（三會・三合・六合・暗合）
                </span>
                <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                  {report.harmonies.length} 組
                </span>
              </div>

              {report.harmonies.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] leading-relaxed py-2">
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
                        <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                          {item.title}
                        </span>
                        <span className="tag-slip pill-jade text-[10px]">{item.kind}</span>
                      </div>
                      <div className="text-[11px] font-medium tone-gold">{item.lifeDomain}</div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.72]">
                        {item.plainInsight}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tensions */}
            <div className="reading-well rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-xs font-bold tone-cinnabar flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5" />
                  張力修煉（六沖・相刑・六害・相破）
                </span>
                <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                  {report.tensions.length} 組
                </span>
              </div>

              {report.tensions.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] leading-relaxed py-2">
                  原局四支平順無刑沖破害，生活節奏相對穩定少劇烈震盪，適合靠長期複利與深耕累積成果。
                </p>
              ) : (
                <div className="space-y-2.5">
                  {report.tensions.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                          {item.title}
                        </span>
                        <span className="tag-slip pill-cinnabar text-[10px]">{item.kind}</span>
                      </div>
                      <div className="text-[11px] font-medium tone-gold">{item.lifeDomain}</div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.72]">
                        {item.plainInsight}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Adjacent Shichen Comparator (一字之差) */}
      {view === "shichen" && (
        <div className="space-y-3.5">
          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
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
                      className={`text-[10.5px] font-bold px-2 py-0.5 rounded-md ${
                        isCurrent
                          ? "bg-[var(--accent-brand)] text-[#fcf8ef]"
                          : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.shichenName} {item.timeRange}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2 pt-0.5">
                    <div className="font-serif-editorial text-xl font-bold text-[var(--text-main)] tracking-widest">
                      {item.hourPillar}
                    </div>
                    <span className="tag-slip pill-gold text-[10.5px] font-bold">
                      時干・{item.hourTenGod}
                    </span>
                  </div>

                  <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.75]">
                    {item.plainContrast}
                  </p>

                  <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1">
                    <div className="text-[10px] font-bold text-[var(--text-muted)] tracking-wider">
                      與年／月／日三柱互動：
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.hourInteractionsWithNatal.map((rel, rIdx) => (
                        <span
                          key={rIdx}
                          className="text-[10.5px] px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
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
