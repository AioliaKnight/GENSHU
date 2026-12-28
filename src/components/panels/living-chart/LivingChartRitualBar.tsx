"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, ChevronDown, Compass, Sparkles, Wind } from "lucide-react";
import type { LivingChartVernacularBrief } from "@/lib/engines/living-chart/livingChartVernacularEngine";

type ActiveRitualTab = "radar" | "pulse" | "checkup" | "explore";

interface LivingChartRitualBarProps {
  activeTab: ActiveRitualTab;
  brief: LivingChartVernacularBrief;
  psychAnsweredCount: number;
  psychTotalCount: number;
  checkinCount: number;
  onSelectTab: (tab: ActiveRitualTab) => void;
}

export function LivingChartRitualBar({
  activeTab,
  brief,
  psychAnsweredCount,
  psychTotalCount,
  checkinCount: _checkinCount,
  onSelectTab,
}: LivingChartRitualBarProps) {
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"吸氣" | "停留" | "吐氣" | "完成">("吸氣");
  const [showSignals, setShowSignals] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);

  // Keep collapsed by default across tab switches so primary content always starts above the fold
  useEffect(() => {
    setShowSignals(false);
  }, [activeTab]);

  useEffect(() => {
    if (!breathingActive) return;
    setBreathPhase("吸氣");
    const t1 = window.setTimeout(() => setBreathPhase("停留"), 2000);
    const t2 = window.setTimeout(() => setBreathPhase("吐氣"), 4000);
    const t3 = window.setTimeout(() => {
      setBreathPhase("完成");
      setBreathingActive(false);
    }, 6200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [breathingActive]);

  const maturityPillClass =
    brief.maturityStage === "calibrated"
      ? "pill-jade"
      : brief.maturityStage === "warming"
      ? "pill-gold"
      : "pill-indigo";

  return (
    <section
      aria-label="活盤此刻脈象與靜心調息"
      className="relative z-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 sm:px-5 sm:py-3 space-y-3"
    >
      {/* Sleek Single-Row Ceremonial Whisper + Opt-in Breathing & Expand Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold shrink-0 ${maturityPillClass}`}>
            {brief.maturityBadge}
          </span>
          <p className="text-xs sm:text-[13px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
            {brief.ceremonialOpening}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setBreathingActive((v) => !v)}
            className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors touch-manipulation ${
              breathingActive
                ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/50"
                : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-main)]"
            }`}
          >
            <Wind className={`w-3.5 h-3.5 ${breathingActive ? "tone-brand animate-pulse" : "tone-gold"}`} />
            <span>
              {breathingActive
                ? `調息中：${breathPhase}…`
                : breathPhase === "完成"
                ? "再調息六秒"
                : "六秒靜心"}
            </span>
          </button>

          <button
            type="button"
            aria-expanded={showSignals}
            onClick={() => setShowSignals((v) => !v)}
            className="min-h-[40px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors touch-manipulation"
          >
            <span>{showSignals ? "收合脈象" : "今日脈象摘要"}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSignals ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {/* Optional 6-Second Ceremonial Breathing Visual */}
      {breathingActive && (
        <div className="rounded-xl reading-well-accent px-4 py-3 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full border-2 border-[var(--accent-brand)]/60 flex items-center justify-center font-serif-editorial font-bold tone-brand animate-pulse shrink-0">
              {breathPhase.slice(0, 1)}
            </span>
            <div>
              <div className="font-serif-editorial font-bold text-[var(--text-main)]">
                {breathPhase === "吸氣"
                  ? "緩慢深吸一口氣，把注意力收回到此刻……"
                  : breathPhase === "停留"
                  ? "輕輕停住兩秒，覺察肩膀與胸口的感受……"
                  : "慢慢吐氣放鬆，帶著清明與誠實展開今日推演……"}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                儀式完成後將自動關閉，亦可隨時點擊右側略過
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBreathingActive(false)}
            className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
          >
            略過
          </button>
        </div>
      )}

      {/* Collapsible 3-Card Plain-Vernacular Synthesis + Next Milestone */}
      {showSignals && (
        <div className="space-y-3 pt-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {brief.signals.map((sig) => (
              <div
                key={sig.id}
                className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1"
              >
                <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold">
                  <Sparkles
                    className={`w-3 h-3 shrink-0 ${
                      sig.tone === "brand" ? "tone-brand" : sig.tone === "gold" ? "tone-gold" : "tone-jade"
                    }`}
                  />
                  <span
                    className={
                      sig.tone === "brand" ? "tone-brand" : sig.tone === "gold" ? "tone-gold" : "tone-jade"
                    }
                  >
                    {sig.eyebrow}
                  </span>
                </div>
                <div className="text-xs font-serif-editorial font-semibold text-[var(--text-main)]">{sig.title}</div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{sig.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <Compass className="w-3.5 h-3.5 tone-brand shrink-0" />
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">
                <strong className="text-[var(--text-main)]">下一步建議：</strong>
                {brief.nextMilestoneLabel}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {activeTab !== "checkup" && psychAnsweredCount < psychTotalCount && (
                <button
                  type="button"
                  onClick={() => onSelectTab("checkup")}
                  className="min-h-[40px] text-xs px-3 py-1.5 rounded-lg btn-imperial font-semibold cursor-pointer touch-manipulation"
                >
                  前往心測校準（{psychAnsweredCount}/{psychTotalCount}）
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowMethodology((v) => !v)}
                className="min-h-[40px] inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium cursor-pointer touch-manipulation"
              >
                <BookOpen className="w-3 h-3" />
                <span>活盤如何運作</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${showMethodology ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>

          {showMethodology && (
            <div className="rounded-xl reading-well p-3.5 space-y-2 text-xs">
              <div className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{brief.maturityDescription}</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {brief.methodologyPlainList.map((m) => (
                  <div key={m.label} className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-0.5">
                    <div className="font-semibold text-[var(--text-main)] text-[length:var(--type-meta)]">{m.label}</div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{m.plain}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
