"use client";

import React, { useMemo } from "react";
import { Compass, Layers, Sparkles, Target } from "lucide-react";
import type { ZiWeiResult } from "@/lib/types";
import { analyzeZiWeiChartPosture } from "@/lib/engines/ziweiChartPostureEngine";
import type { ZiWeiFlyingStarMasterReport } from "@/lib/engines/ziweiFlyingStarMasterEngine";
import Link from "next/link";
import { evaluateZiWei83Patterns } from "@/lib/data/ziwei83PatternsDB";

export function ZiWeiChartPostureCard({
  ziwei,
  flyingMaster,
  onSelectPalace,
  showPatterns83 = true,
}: {
  ziwei: ZiWeiResult;
  flyingMaster?: ZiWeiFlyingStarMasterReport;
  onSelectPalace: (palaceIdx: number) => void;
  showPatterns83?: boolean;
}) {
  const posture = useMemo(
    () => analyzeZiWeiChartPosture(ziwei, flyingMaster),
    [ziwei, flyingMaster]
  );
  const matchedPatterns83 = useMemo(
    () => (showPatterns83 ? evaluateZiWei83Patterns(ziwei).slice(0, 4) : []),
    [showPatterns83, ziwei]
  );

  const stancePill =
    posture.annualPosture.tone === "jade"
      ? "pill-jade"
      : posture.annualPosture.tone === "cinnabar"
      ? "pill-cinnabar"
      : posture.annualPosture.tone === "indigo"
      ? "pill-indigo"
      : "pill-gold";

  return (
    <section className="surface-card rounded-lg p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
      {/* Header: Macro Archetype + Annual Tactical Stance */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/80">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-medium text-base sm:text-lg flex items-center gap-1.5 text-[var(--text-main)]">
              <Compass className="w-4 h-4 tone-gold shrink-0" />
              全盤盤勢總綱解析
            </h3>
            <span className="tag-verdict pill-gold font-medium">
              {posture.archetype.name}
            </span>
            <span className="tag-slip pill-indigo font-medium">
              {posture.archetype.tempoTag}
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] font-serif-editorial leading-[1.8]">
            {posture.archetype.classicalBasis}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className={`tag-verdict font-medium ${stancePill}`}>
            {ziwei.targetYearInfo.year} 節奏：{posture.annualPosture.stance}
          </span>
          {posture.laiYinPalace && (
            <button
              type="button"
              onClick={() => onSelectPalace(posture.laiYinPalace!.index)}
              className="min-h-[40px] px-3 tag-slip pill-cinnabar font-medium cursor-pointer touch-manipulation hover:opacity-85 active:scale-95"
              title="點擊跳轉至來因宮"
            >
              來因宮・{posture.laiYinPalace.palaceName}（{posture.laiYinPalace.stemBranch}）
            </button>
          )}
        </div>
      </div>

      {/* Row 1: Archetype Summary + Strategy & LaiYin / Shen Transition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
        <div className="lg:col-span-7 rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2 leading-[1.78]">
          <div className="font-medium text-[13px] tone-gold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            你的命盤骨架與核心做法
          </div>
          <p className="text-[13.5px] text-[var(--text-main)]/95">{posture.archetype.summary}</p>
          <p className="pt-2 border-t border-[var(--border-subtle)]/60 text-[13px] text-[var(--text-secondary)]">
            <span className="font-medium tone-jade">實戰總策：</span>
            {posture.archetype.strategy}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5 leading-[1.72]">
          {posture.laiYinPalace && (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium tone-cinnabar text-[13px]">來因宮・一生能量起點</span>
                <button
                  type="button"
                  onClick={() => onSelectPalace(posture.laiYinPalace!.index)}
                  className="min-h-[40px] px-2 text-xs tone-indigo font-medium hover:underline cursor-pointer whitespace-nowrap"
                >
                  看{posture.laiYinPalace.palaceName} ▸
                </button>
              </div>
              <p className="text-[12.5px] text-[var(--text-secondary)]">{posture.laiYinPalace.meaning}</p>
            </div>
          )}

          <div
            className={`${
              posture.laiYinPalace ? "pt-2 border-t border-[var(--border-subtle)]/60" : ""
            } space-y-1`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium tone-gold text-[13px]">
                身宮・35歲後轉向（{posture.shenTransition.palaceName}）
              </span>
              <button
                type="button"
                onClick={() => onSelectPalace(posture.shenTransition.index)}
                className="min-h-[40px] px-2 text-xs tone-indigo font-medium hover:underline cursor-pointer whitespace-nowrap"
              >
                定位身宮 ▸
              </button>
            </div>
            <p className="text-[12.5px] text-[var(--text-secondary)]">
              {posture.shenTransition.narrative}
            </p>
          </div>
        </div>
      </div>

      {/* Row 2: Three Primary Opposite-Palace Axes (命遷 / 夫官 / 財福) */}
      <div className="space-y-2.5">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            <span className="font-medium text-[13.5px] text-[var(--text-main)] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 tone-indigo shrink-0" />
              三大核心軸線強弱診斷
            </span>
            <span className="text-[var(--text-muted)]">
              強勢軸：<span className="font-medium tone-jade">{posture.strongestAxis.split("（")[0]}</span> · 張力軸：
              <span className="font-medium tone-cinnabar">{posture.tensionAxis.split("（")[0]}</span>
            </span>
          </div>
          <p className="text-[12.5px] leading-[1.7] text-[var(--text-muted)]">
            紫微會把對面的兩個宮位連成一條線來看：命遷看內外表現、夫官看感情與事業平衡、財福看賺錢與內心安全感。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {posture.axes.map((ax) => {
            const pillCls =
              ax.tone === "jade" ? "pill-jade" : ax.tone === "cinnabar" ? "pill-cinnabar" : "pill-gold";
            const barColor =
              ax.tone === "jade"
                ? "var(--accent-jade)"
                : ax.tone === "cinnabar"
                ? "var(--accent-cinnabar)"
                : "var(--accent-gold)";
            return (
              <div
                key={ax.id}
                className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-medium text-[13px] text-[var(--text-main)]">{ax.label}</span>
                  <span className={`tag-slip font-medium ${pillCls}`}>{ax.status}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${ax.score}%`, backgroundColor: barColor }}
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-[var(--text-muted)]">{ax.score}</span>
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">{ax.summary}</p>
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectPalace(ax.palaceAIndex)}
                    className="min-h-[40px] px-3 tag-slip btn-secondary cursor-pointer touch-manipulation"
                  >
                    去盤上看{ax.palaceALabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPalace(ax.palaceBIndex)}
                    className="min-h-[40px] px-3 tag-slip btn-secondary cursor-pointer touch-manipulation"
                  >
                    去盤上看{ax.palaceBLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2B: Optional 83 Classical Patterns Live Verification (disabled in Tab 2 to deduplicate) */}
      {showPatterns83 && matchedPatterns83.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium tone-cinnabar">
              古典 83 格局實盤核驗（成格 × 破格 × 救應）
            </span>
            <Link
              href="/wiki?tab=patterns"
              className="inline-flex min-h-[40px] items-center text-xs font-medium tone-brand hover:underline touch-manipulation"
            >
              瀏覽完整 83 格百科圖譜 ▸
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {matchedPatterns83.map((pat) => {
              const stPill =
                pat.status === "純格成局"
                  ? "pill-jade"
                  : pat.status === "險格警訊"
                  ? "pill-cinnabar"
                  : pat.status === "帶煞有破" || pat.status === "空劫折損"
                  ? "pill-gold"
                  : "pill-indigo";
              const patternHref = pat.id ? `/wiki/pattern-${pat.id.toLowerCase()}` : "/wiki";
              return (
                <div
                  key={pat.id}
                  className="surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Link
                        href={patternHref}
                        className="inline-flex min-h-[40px] items-center font-serif-editorial font-medium text-[13px] text-[var(--text-main)] hover:text-[var(--accent-brand)] touch-manipulation"
                      >
                        {pat.name}
                      </Link>
                      <span className={`tag-slip text-[length:var(--type-meta)] font-medium ${stPill}`}>
                        {pat.status}
                      </span>
                    </div>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {pat.source}
                    </span>
                  </div>
                  <p className="text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    「{pat.verse}」
                  </p>
                  {pat.brokenBy.length > 0 && (
                    <div className="text-[length:var(--type-meta)] tone-cinnabar font-medium">
                      破格煞忌：{pat.brokenBy.join("、")}
                    </div>
                  )}
                  <div className="text-[13px] tone-jade leading-[1.8]">
                    救應解方：{pat.remedyGuidance}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Row 3: Annual Decadal × Yearly Tactical Callout */}
      <div className="editorial-callout callout-gold space-y-1 text-[13px] leading-[1.8]">
        <div className="font-medium tone-gold flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 shrink-0" />
          <span>{posture.annualPosture.headline}</span>
        </div>
        <p className="text-[var(--text-main)]/92">{posture.annualPosture.guidance}</p>
      </div>
    </section>
  );
}
