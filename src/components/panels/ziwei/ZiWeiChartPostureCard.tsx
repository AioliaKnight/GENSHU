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
}: {
  ziwei: ZiWeiResult;
  flyingMaster?: ZiWeiFlyingStarMasterReport;
  onSelectPalace: (palaceIdx: number) => void;
}) {
  const posture = useMemo(
    () => analyzeZiWeiChartPosture(ziwei, flyingMaster),
    [ziwei, flyingMaster]
  );
  const matchedPatterns83 = useMemo(() => evaluateZiWei83Patterns(ziwei).slice(0, 4), [ziwei]);

  const stancePill =
    posture.annualPosture.tone === "jade"
      ? "pill-jade"
      : posture.annualPosture.tone === "cinnabar"
      ? "pill-cinnabar"
      : posture.annualPosture.tone === "indigo"
      ? "pill-indigo"
      : "pill-gold";

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
      {/* Header: Macro Archetype + Annual Tactical Stance */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/80">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5 text-[var(--text-main)]">
              <Compass className="w-4 h-4 tone-gold shrink-0" />
              全盤盤勢總綱解析
            </h3>
            <span className="tag-verdict pill-gold font-bold">
              {posture.archetype.name}
            </span>
            <span className="tag-slip pill-indigo font-semibold">
              {posture.archetype.tempoTag}
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] font-serif-editorial leading-[1.8]">
            {posture.archetype.classicalBasis}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className={`tag-verdict font-bold ${stancePill}`}>
            {ziwei.targetYearInfo.year} 盤勢：{posture.annualPosture.stance}
          </span>
          {posture.laiYinPalace && (
            <button
              type="button"
              onClick={() => onSelectPalace(posture.laiYinPalace!.index)}
              className="min-h-[40px] px-3 tag-slip pill-cinnabar font-bold cursor-pointer touch-manipulation hover:opacity-85 active:scale-95"
              title="點擊跳轉至欽天四化來因宮"
            >
              來因宮・{posture.laiYinPalace.palaceName}（{posture.laiYinPalace.stemBranch}）
            </button>
          )}
        </div>
      </div>

      {/* Row 1: Archetype Summary + Strategy & LaiYin / Shen Transition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
        <div className="lg:col-span-7 rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2 leading-[1.72]">
          <div className="font-semibold text-xs tone-gold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            格局骨架與破局策略
          </div>
          <p className="text-[13px] text-[var(--text-main)]/95">{posture.archetype.summary}</p>
          <p className="pt-1.5 border-t border-[var(--border-subtle)]/60 text-xs text-[var(--text-secondary)]">
            <strong className="tone-jade">實戰總策：</strong>
            {posture.archetype.strategy}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5 leading-[1.68]">
          {posture.laiYinPalace && (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold tone-cinnabar">欽天四化・來因宮因果源頭</span>
                <button
                  type="button"
                  onClick={() => onSelectPalace(posture.laiYinPalace!.index)}
                  className="text-xs tone-indigo font-semibold hover:underline cursor-pointer whitespace-nowrap"
                >
                  看{posture.laiYinPalace.palaceName} ▸
                </button>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{posture.laiYinPalace.meaning}</p>
            </div>
          )}

          <div className={`${posture.laiYinPalace ? "pt-2 border-t border-[var(--border-subtle)]/60" : ""} space-y-1`}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold tone-gold">
                身宮後運轉折（{posture.shenTransition.palaceName}）
              </span>
              <button
                type="button"
                onClick={() => onSelectPalace(posture.shenTransition.index)}
                className="text-xs tone-indigo font-semibold hover:underline cursor-pointer whitespace-nowrap"
              >
                定位身宮 ▸
              </button>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{posture.shenTransition.narrative}</p>
          </div>
        </div>
      </div>

      {/* Row 2: Three Primary Opposite-Palace Axes (命遷 / 夫官 / 財福) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
          <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 tone-indigo shrink-0" />
            三大核心對宮軸線強弱診斷（點擊軸線直接跳宮）
          </span>
          <span className="text-[var(--text-muted)]">
            強勢軸：<strong className="tone-jade">{posture.strongestAxis.split("（")[0]}</strong> · 張力軸：
            <strong className="tone-cinnabar">{posture.tensionAxis.split("（")[0]}</strong>
          </span>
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
                className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <strong className="text-[var(--text-main)]">{ax.label}</strong>
                  <span className={`tag-slip font-bold ${pillCls}`}>{ax.status}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${ax.score}%`, backgroundColor: barColor }}
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">{ax.score}</span>
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">{ax.summary}</p>
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectPalace(ax.palaceAIndex)}
                    className="min-h-[40px] px-3 tag-slip btn-secondary cursor-pointer touch-manipulation"
                  >
                    看{ax.palaceALabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPalace(ax.palaceBIndex)}
                    className="min-h-[40px] px-3 tag-slip btn-secondary cursor-pointer touch-manipulation"
                  >
                    看{ax.palaceBLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2B: 83 Classical Patterns Live Verification (成格 / 破格 / 救應) */}
      {matchedPatterns83.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold tone-cinnabar">
              古典 83 格局實盤核驗（成格 × 破格 × 救應）
            </span>
            <Link
              href="/wiki?tab=patterns"
              className="inline-flex min-h-[40px] items-center text-xs font-semibold tone-brand hover:underline touch-manipulation"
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
                  className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Link
                        href={patternHref}
                        className="inline-flex min-h-[40px] items-center font-serif-editorial font-bold text-[13px] text-[var(--text-main)] hover:text-[var(--accent-brand)] touch-manipulation"
                      >
                        {pat.name}
                      </Link>
                      <span className={`tag-slip text-[length:var(--type-meta)] font-semibold ${stPill}`}>
                        {pat.status}
                      </span>
                    </div>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{pat.source}</span>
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
        <div className="font-bold tone-gold flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 shrink-0" />
          <span>{posture.annualPosture.headline}</span>
        </div>
        <p className="text-[var(--text-main)]/92">{posture.annualPosture.guidance}</p>
      </div>
    </section>
  );
}
