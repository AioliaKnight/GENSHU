"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, ChevronDown, Compass, Sparkles, Wind } from "lucide-react";
import type { LivingChartVernacularBrief } from "@/lib/engines/living-chart/livingChartVernacularEngine";

export type ActiveRitualTab = "radar" | "pulse" | "checkup" | "explore";

interface LivingChartRitualBarProps {
  activeTab: ActiveRitualTab;
  brief: LivingChartVernacularBrief;
  psychAnsweredCount: number;
  psychTotalCount: number;
  checkinCount: number;
  onSelectTab: (tab: ActiveRitualTab) => void;
}

const RITUAL_STEPS: Array<{
  tab: ActiveRitualTab;
  stepNo: string;
  label: string;
  ritualVerb: string;
}> = [
  { tab: "radar", stepNo: "01", label: "定錨未來", ritualVerb: "看清三十日重心" },
  { tab: "pulse", stepNo: "02", label: "每日靜心", ritualVerb: "十五秒如實紀錄" },
  { tab: "checkup", stepNo: "03", label: "心理校準", ritualVerb: "情境選擇題調頻" },
  { tab: "explore", stepNo: "04", label: "路線模擬", ritualVerb: "出手前沙盤推演" },
];

export function LivingChartRitualBar({
  activeTab,
  brief,
  psychAnsweredCount,
  psychTotalCount,
  checkinCount,
  onSelectTab,
}: LivingChartRitualBarProps) {
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"吸氣" | "停留" | "吐氣" | "完成">("吸氣");
  const [showMethodology, setShowMethodology] = useState(false);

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
      aria-label="活盤儀式導引與白話收斂摘要"
      className="antique-frame rounded-2xl p-4 sm:p-5 space-y-4"
    >
      {/* Top Ceremonial Header + 6-Second Breathing Ritual Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${maturityPillClass}`}>
              {brief.maturityBadge}
            </span>
            <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
              實測 {checkinCount} 天 · 心理校準 {psychAnsweredCount}/{psychTotalCount} 題
            </span>
          </div>
          <p className="text-sm sm:text-[15px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
            {brief.ceremonialOpening}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setBreathingActive((v) => !v)}
          className={`shrink-0 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
            breathingActive
              ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/50"
              : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-main)]"
          }`}
        >
          <Wind className={`w-3.5 h-3.5 ${breathingActive ? "tone-brand animate-pulse" : "tone-gold"}`} />
          <span>
            {breathingActive
              ? `靜心調息中：${breathPhase}…`
              : breathPhase === "完成"
              ? "已定心・再調息一次"
              : "六秒靜心入局"}
          </span>
        </button>
      </div>

      {/* Optional 6-Second Ceremonial Breathing Visual */}
      {breathingActive && (
        <div className="rounded-xl reading-well-accent px-4 py-3 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full border-2 border-[var(--accent-brand)]/60 flex items-center justify-center font-serif-editorial font-bold tone-brand animate-pulse">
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
              <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                儀式完成後將自動關閉，亦可隨時點擊右側按鈕略過
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBreathingActive(false)}
            className="text-[11px] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
          >
            略過
          </button>
        </div>
      )}

      {/* 4-Step Immersive Journey Progress Rail */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {RITUAL_STEPS.map((st) => {
          const isCurrent = activeTab === st.tab;
          const isDone =
            (st.tab === "pulse" && checkinCount > 0) ||
            (st.tab === "checkup" && psychAnsweredCount >= 12);
          return (
            <button
              key={st.tab}
              type="button"
              onClick={() => onSelectTab(st.tab)}
              aria-current={isCurrent ? "step" : undefined}
              className={`text-left rounded-xl px-3 py-2.5 border transition-colors cursor-pointer ${
                isCurrent
                  ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/45"
                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className={`text-[11px] font-mono font-bold ${isCurrent ? "tone-brand" : "tone-gold"}`}>
                  STEP {st.stepNo}
                </span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0" />}
              </div>
              <div className={`text-xs font-serif-editorial font-bold mt-0.5 ${isCurrent ? "tone-brand" : "text-[var(--text-main)]"}`}>
                {st.label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">{st.ritualVerb}</div>
            </button>
          );
        })}
      </div>

      {/* Converged 3-Card Plain-Vernacular Synthesis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {brief.signals.map((sig) => (
          <div
            key={sig.id}
            className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1"
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold">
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
            <div className="text-xs font-serif-editorial font-bold text-[var(--text-main)]">{sig.title}</div>
            <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{sig.body}</p>
          </div>
        ))}
      </div>

      {/* Honest Data Maturity Meter & Expandable Plain Methodology */}
      <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Compass className="w-3.5 h-3.5 tone-brand shrink-0" />
          <span className="text-[11.5px] text-[var(--text-muted)] leading-snug">
            <strong className="text-[var(--text-main)]">下一步建議：</strong>
            {brief.nextMilestoneLabel}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {activeTab !== "checkup" && psychAnsweredCount < psychTotalCount && (
            <button
              type="button"
              onClick={() => onSelectTab("checkup")}
              className="text-[11px] px-2.5 py-1 rounded-lg btn-imperial font-semibold cursor-pointer"
            >
              去做心理選擇題（{psychAnsweredCount}/{psychTotalCount}）
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowMethodology((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            <span>演算法白話原理</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${showMethodology ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {showMethodology && (
        <div className="rounded-xl reading-well p-3.5 space-y-2 text-xs">
          <div className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{brief.maturityDescription}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {brief.methodologyPlainList.map((m) => (
              <div key={m.label} className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-0.5">
                <div className="font-bold text-[var(--text-main)] text-[11.5px]">{m.label}</div>
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{m.plain}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
