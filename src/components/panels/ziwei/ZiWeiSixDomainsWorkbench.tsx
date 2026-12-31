"use client";

import React, { useMemo, useState } from "react";
import type { SixDomainId, ZiWeiLifeArenaDossier } from "@/lib/data/ziweiSixDomainsDB";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coins,
  Compass,
  Heart,
  Home,
  Orbit,
  Sparkles,
  Sun,
} from "lucide-react";

const DOMAIN_ICONS: Record<SixDomainId, React.ComponentType<{ className?: string }>> = {
  career: Briefcase,
  wealth: Coins,
  love: Heart,
  migration: Compass,
  mind: Sun,
  assets: Home,
};

function tonePillClass(tone: ZiWeiLifeArenaDossier["tone"]): string {
  if (tone === "jade") return "pill-jade";
  if (tone === "cinnabar") return "pill-cinnabar";
  if (tone === "indigo") return "pill-indigo";
  return "pill-gold";
}

function scoreBarClass(score: number, active: boolean): string {
  if (active) return "bg-white/80";
  if (score >= 76) return "bg-[var(--accent-jade)]";
  if (score >= 64) return "bg-[var(--accent-gold)]";
  return "bg-[var(--accent-cinnabar)]";
}

function sihuaPillClass(sihua: "化祿" | "化權" | "化科" | "化忌"): string {
  if (sihua === "化祿") return "pill-jade";
  if (sihua === "化權") return "pill-gold";
  if (sihua === "化科") return "pill-indigo";
  return "pill-cinnabar";
}

export function ZiWeiSixDomainsWorkbench({
  domains,
  onJumpToPalaceAndFocus,
}: {
  domains: ZiWeiLifeArenaDossier[];
  onJumpToPalaceAndFocus: (palaceIndex: number) => void;
}) {
  const [activeId, setActiveId] = useState<SixDomainId>("career");
  const [subTab, setSubTab] = useState<"core" | "flying" | "stages">("core");

  const activeIdx = Math.max(0, domains.findIndex((d) => d.id === activeId));
  const active = domains[activeIdx] || domains[0];

  const { highestId, lowestId } = useMemo(() => {
    const sorted = [...domains].sort((a, b) => b.score - a.score);
    return {
      highestId: sorted[0]?.id,
      lowestId: sorted.length > 1 ? sorted[sorted.length - 1]?.id : undefined,
    };
  }, [domains]);

  if (!active) return null;

  const prevDomain = activeIdx > 0 ? domains[activeIdx - 1] : null;
  const nextDomain = activeIdx < domains.length - 1 ? domains[activeIdx + 1] : null;

  return (
    <div className="space-y-4">
      {/* 1. Six-Domain Master Selector Strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 px-0.5 text-xs text-[var(--text-muted)]">
          <span className="font-semibold tracking-wide">
            六大人生專論・點選任一領域切換完整專論精讀
          </span>
          <span className="font-mono tabular-nums">
            {activeIdx + 1} / {domains.length}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="紫微六大人生專論切換"
          className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2"
        >
          {domains.map((d) => {
            const Icon = DOMAIN_ICONS[d.id] || Briefcase;
            const isActive = d.id === active.id;
            const isPeak = d.id === highestId && domains.length > 1;
            const isLow = d.id === lowestId && highestId !== lowestId;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(d.id)}
                className={`w-full min-h-[84px] rounded-xl p-2.5 text-left transition-all cursor-pointer touch-manipulation border flex flex-col justify-between ${
                  isActive
                    ? "btn-imperial border-transparent"
                    : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 btn-tactile"
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full">
                  <div className="flex items-center gap-1 min-w-0">
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? "text-[var(--btn-primary-text)]" : "tone-cinnabar"
                      }`}
                    />
                    {isPeak && (
                      <span
                        className={`text-[11.5px] font-semibold px-1.5 py-0.2 rounded whitespace-nowrap ${
                          isActive ? "bg-white/20 text-[var(--btn-primary-text)]" : "pill-jade"
                        }`}
                      >
                        王牌
                      </span>
                    )}
                    {isLow && (
                      <span
                        className={`text-[11.5px] font-semibold px-1.5 py-0.2 rounded whitespace-nowrap ${
                          isActive ? "bg-white/20 text-[var(--btn-primary-text)]" : "pill-cinnabar"
                        }`}
                      >
                        修補
                      </span>
                    )}
                  </div>
                  <span
                    className={`tag-metric px-1.5 py-0.5 text-xs font-mono tabular-nums shrink-0 ${
                      isActive
                        ? "bg-black/22 text-[var(--btn-primary-text)] border border-white/15"
                        : "tag-neutral"
                    }`}
                  >
                    {d.score}分
                  </span>
                </div>

                <div className="mt-1.5 min-w-0 space-y-1.5">
                  <div>
                    <div className="font-serif-editorial font-bold text-[13px] leading-snug truncate">
                      {d.label}
                    </div>
                    <div
                      className={`text-xs truncate mt-0.5 ${
                        isActive ? "opacity-85" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {d.palaceName}・{d.starsLabel.split("・")[0]}
                    </div>
                  </div>
                  <div
                    className={`h-1 w-full rounded-full overflow-hidden ${
                      isActive ? "bg-black/20" : "bg-[var(--border-subtle)]/70"
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all ${scoreBarClass(d.score, isActive)}`}
                      style={{ width: `${Math.max(12, Math.min(100, d.score))}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Active Domain Full Monograph Reader */}
      <article
        key={active.id}
        className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-strong)]/60 space-y-4 animate-scroll-reveal"
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h5 className="font-serif-editorial text-lg font-bold tracking-[0.04em] text-[var(--text-main)]">
                {active.label}專論
              </h5>
              <span className={`tag-verdict ${tonePillClass(active.tone)}`}>
                {active.headline}
              </span>
              <span className="tag-slip text-xs text-[var(--text-secondary)]">
                {active.axisLabel}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
              <span>
                主宮 <strong className="tone-cinnabar">{active.palaceName}</strong>：{active.starsLabel}
              </span>
              <span>
                對宮 <strong className="tone-indigo">{active.oppositePalaceName}</strong>：{active.oppositeStarsLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onJumpToPalaceAndFocus(active.palaceIndex)}
                className="min-h-[40px] text-xs px-3 py-1.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/50 font-semibold tone-cinnabar cursor-pointer touch-manipulation whitespace-nowrap"
              >
                定位{active.palaceName} ▸
              </button>
              <button
                type="button"
                onClick={() => onJumpToPalaceAndFocus(active.oppositePalaceIndex)}
                className="min-h-[40px] text-xs px-3 py-1.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-indigo)]/50 font-semibold tone-indigo cursor-pointer touch-manipulation whitespace-nowrap"
              >
                定位{active.oppositePalaceName} ▸
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[var(--text-muted)]">
              <span>盤勢指數 {active.score}/100</span>
              <div className="w-20 h-1.5 rounded-full bg-[var(--border-subtle)]/70 overflow-hidden">
                <div
                  className={`h-full rounded-full ${scoreBarClass(active.score, false)}`}
                  style={{ width: `${active.score}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Signal Badges + Classical Canon Callout */}
        {active.signalBadges.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {active.signalBadges.map((sig) => (
              <span
                key={sig}
                className="tag-slip text-xs surface-elevated text-[var(--text-secondary)] font-semibold"
              >
                {sig}
              </span>
            ))}
          </div>
        )}

        <div className="antique-frame rounded-xl p-3.5 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold tone-gold inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              典籍依據與宮位心法
            </span>
            <span className="text-[var(--text-muted)] font-medium">
              {active.classicalCanon.source}
            </span>
          </div>
          <p className="font-serif-editorial text-[13.5px] leading-[1.78] text-[var(--text-main)] font-semibold">
            「{active.classicalCanon.verse}」
          </p>
          <p className="text-[13px] leading-[1.75] text-[var(--text-secondary)]">
            {active.classicalCanon.heartMethod}
          </p>
        </div>

        {/* Executive Summary */}
        <div className="editorial-callout callout-cinnabar text-[13.5px] font-medium leading-[1.82] text-[var(--text-main)]">
          {active.summary}
        </div>

        {/* 3 Sub-Tabs for Deep Reading */}
        <div
          role="tablist"
          aria-label="專論深度切面切換"
          className="segmented-track inline-flex flex-wrap items-center gap-1 rounded-lg p-1 text-xs"
        >
          {(
            [
              { id: "core", label: "核心星情與軸線詳解" },
              { id: "flying", label: "飛星四化與歲運共振" },
              { id: "stages", label: "人生三階段與實戰清單" },
            ] as const
          ).map((t) => {
            const isTabActive = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                onClick={() => setSubTab(t.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer touch-manipulation whitespace-nowrap ${
                  isTabActive
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* SUB-TAB 1: Core Mechanism + Opposite Axis + Strength/Watchout + Leverage */}
        {subTab === "core" && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
              <div className="editorial-callout callout-jade space-y-1">
                <div className="font-semibold tone-jade flex items-center gap-1.5 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  順風優勢
                </div>
                <p className="leading-[1.78] text-[var(--text-main)]/92">{active.strength}</p>
              </div>
              <div className="editorial-callout callout-cinnabar space-y-1">
                <div className="font-semibold tone-cinnabar flex items-center gap-1.5 text-xs">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  潛在盲區與留意
                </div>
                <p className="leading-[1.78] text-[var(--text-main)]/92">{active.watchout}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-[13px]">
              <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                <div className="text-xs font-semibold tone-brand tracking-wide">
                  主星底層運作機制
                </div>
                <p className="leading-[1.8] text-[var(--text-main)]/92">
                  {active.deepMonograph.coreMechanism}
                </p>
              </div>
              <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                <div className="text-xs font-semibold tone-indigo tracking-wide">
                  對宮軸線與三方會照
                </div>
                <p className="leading-[1.8] text-[var(--text-main)]/92">
                  {active.deepMonograph.axisInteraction}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-xl p-3.5 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22 space-y-1">
                <div className="text-xs font-semibold tone-jade flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  主星破局槓桿
                </div>
                <p className="leading-[1.76] text-[var(--text-main)]/92">{active.starLeverage}</p>
              </div>
              <div className="rounded-xl p-3.5 bg-[var(--accent-cinnabar)]/6 border border-[var(--accent-cinnabar)]/20 space-y-1">
                <div className="text-xs font-semibold tone-cinnabar">
                  結構盲點警示
                </div>
                <p className="leading-[1.76] text-[var(--text-main)]/92">{active.starBlindspot}</p>
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 2: 4-Vector Flying-Star Traces + Decadal/Yearly Timing Resonance */}
        {subTab === "flying" && (
          <div className="space-y-3.5">
            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-[13px]">
              <div className="text-xs font-semibold tone-cinnabar inline-flex items-center gap-1.5">
                <Orbit className="w-3.5 h-3.5 shrink-0" />
                {active.palaceName}飛星四化因果總覽
              </div>
              <p className="leading-[1.8] text-[var(--text-main)]/92">
                {active.deepMonograph.flyingStarNarrative}
              </p>
            </div>

            {active.flyingTraces.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {active.flyingTraces.map((tr) => (
                  <button
                    key={tr.sihua}
                    type="button"
                    onClick={() => onJumpToPalaceAndFocus(tr.targetIndex)}
                    className="text-left surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55 transition-colors cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`tag-slip text-xs font-semibold ${sihuaPillClass(tr.sihua)}`}>
                          {tr.sihua}
                        </span>
                        <span className="text-xs font-semibold text-[var(--text-main)]">
                          {tr.star} → {tr.targetPalace}
                        </span>
                        {tr.isSelf && (
                          <span className="text-[length:var(--type-meta)] px-1.5 py-0.2 rounded pill-gold font-semibold">
                            自化
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-semibold tone-cinnabar shrink-0">
                        跳宮 ▸
                      </span>
                    </div>
                    {tr.clashPalace && !tr.isSelf && (
                      <div className="text-xs tone-cinnabar font-medium">
                        沖對宮：{tr.clashPalace}
                      </div>
                    )}
                    <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                      {tr.domainMeaning}
                    </p>
                  </button>
                ))}
              </div>
            )}

            <div className="editorial-callout callout-gold text-[13px] space-y-1">
              <div className="text-xs font-semibold tone-gold">
                當前大限 × 流年引動共振
              </div>
              <p className="leading-[1.8] text-[var(--text-main)]/92">
                {active.deepMonograph.timingResonance}
              </p>
            </div>
          </div>
        )}

        {/* SUB-TAB 3: 3-Stage Life Evolution + 3 Decision Checkpoints + Action Directive */}
        {subTab === "stages" && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {active.lifeStages.map((st, idx) => (
                <div
                  key={st.stage}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold text-[13px] tone-brand">
                      {idx + 1}. {st.stage}
                    </span>
                    <span className="font-mono text-xs px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">
                      {st.ageHint}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                    {st.guidance}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold tone-gold tracking-wide">
                重大決策前必核 3 問
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {active.decisionChecklist.map((q, i) => (
                  <div
                    key={i}
                    className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] text-[13px] leading-[1.8] text-[var(--text-main)]/92 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                    <span>{q}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="editorial-callout callout-jade text-[13px] space-y-1">
              <div className="text-xs font-semibold tone-jade">
                本專論最優先行動指令
              </div>
              <p className="leading-[1.78] text-[var(--text-main)]/95 font-medium">
                {active.action}
              </p>
            </div>
          </div>
        )}

        {/* Bottom Prev / Next Domain Navigation */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            {prevDomain && (
              <button
                type="button"
                onClick={() => setActiveId(prevDomain.id)}
                className="min-h-[40px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 font-semibold text-[var(--text-main)] cursor-pointer touch-manipulation transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一專論：{prevDomain.label}
              </button>
            )}
          </div>
          {nextDomain && (
            <button
              type="button"
              onClick={() => setActiveId(nextDomain.id)}
              className="min-h-[40px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 font-semibold tone-brand cursor-pointer touch-manipulation transition-colors"
            >
              下一專論：{nextDomain.label}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
