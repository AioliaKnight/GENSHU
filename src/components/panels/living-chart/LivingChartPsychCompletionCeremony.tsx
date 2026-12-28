"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import {
  BEHAVIOR_AXES,
  type AxisVector,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import type { PsychSuiteEvaluation } from "@/lib/engines/living-chart/psychometricLabSuiteEngine";

interface LivingChartPsychCompletionCeremonyProps {
  evaluation: PsychSuiteEvaluation;
  priorVector?: AxisVector;
  posteriorVector?: AxisVector;
  onPulseAstrolabe?: () => void;
  onGoForecast?: () => void;
  onGoExplore?: () => void;
  compact?: boolean;
}

type ReflectionLensId = "action" | "blindspot" | "guardrail";

export function LivingChartPsychCompletionCeremony({
  evaluation,
  priorVector,
  posteriorVector,
  onPulseAstrolabe,
  onGoForecast,
  onGoExplore,
  compact = false,
}: LivingChartPsychCompletionCeremonyProps) {
  const [activeLens, setActiveLens] = useState<ReflectionLensId>("action");
  const [anchoredLenses, setAnchoredLenses] = useState<Record<ReflectionLensId, boolean>>({
    action: false,
    blindspot: false,
    guardrail: false,
  });
  const [sealedFeedback, setSealedFeedback] = useState(false);

  const topDeltas = useMemo(() => {
    if (!priorVector || !posteriorVector) return [];
    return BEHAVIOR_AXES.map((ax) => {
      const before = Math.round(priorVector[ax.id]);
      const after = Math.round(posteriorVector[ax.id]);
      return {
        id: ax.id,
        label: ax.label,
        before,
        after,
        delta: after - before,
      };
    })
      .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
      .slice(0, 3);
  }, [priorVector, posteriorVector]);

  const lenses: Array<{
    id: ReflectionLensId;
    title: string;
    eyebrow: string;
    content: string;
    resonance: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "action",
      title: "行動節奏籤",
      eyebrow: "OCEAN · 日常推進策略",
      content: evaluation.ocean.actionAdvice,
      resonance: evaluation.ocean.eastWestResonance,
      icon: Compass,
    },
    {
      id: "blindspot",
      title: "盲點護欄籤",
      eyebrow: `JUNG · ${evaluation.jung8.dominantFn} 主導 / ${evaluation.jung8.inferiorGripFn} 壓力警訊`,
      content: evaluation.jung8.gripWarning,
      resonance: evaluation.jung8.eastWestResonance,
      icon: ShieldCheck,
    },
    {
      id: "guardrail",
      title: "決策停損籤",
      eyebrow: "DECISION · 風險與修復底線",
      content: evaluation.decision.guardrailAdvice,
      resonance: evaluation.decision.eastWestResonance,
      icon: Target,
    },
  ];

  const currentLens = lenses.find((l) => l.id === activeLens) ?? lenses[0];
  const anchoredCount = Object.values(anchoredLenses).filter(Boolean).length;

  const handleSealIntoChart = () => {
    setSealedFeedback(true);
    onPulseAstrolabe?.();
  };

  return (
    <div className="antique-frame rounded-2xl p-4 sm:p-6 space-y-5 relative overflow-hidden">
      <div className="lab-holo-beam absolute inset-x-0 top-0 pointer-events-none" aria-hidden="true" />

      {/* Ceremonial Seal Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
        <div className="flex items-start gap-3.5">
          {/* Dual-Theme Celadon-Gold Celestial Seal */}
          <div className="relative w-12 h-12 rounded-2xl bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/45 flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 text-[var(--accent-brand)]"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.65"
              />
              <circle
                cx="24"
                cy="24"
                r="14"
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="1.2"
                opacity="0.85"
              />
              <path
                d="M17 24.5 L22 29.5 L31.5 19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill-jade text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {evaluation.irt.totalQuestions} 題全維度校準封緘完成
              </span>
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--accent-gold)] font-semibold">
                校準清晰度 +{evaluation.irt.precisionGainPct}%
              </span>
            </div>
            <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
              {evaluation.synthesisHeadline}
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              {evaluation.synthesisBody}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSealIntoChart}
          className={`shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
            sealedFeedback
              ? "pill-jade border border-[var(--accent-jade)]/45"
              : "btn-imperial btn-tactile"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{sealedFeedback ? "已寫入活盤星軌" : "寫入今日活盤印記"}</span>
        </button>
      </div>

      {/* 3-Archetype Triad Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="surface-card rounded-xl border border-[var(--border-subtle)] p-3.5 space-y-1">
          <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.12em] tone-gold font-semibold">
            第一幕 · 五大人格原型
          </div>
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
            {evaluation.ocean.archetypeTitle}
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
            {evaluation.ocean.archetypeSummary}
          </p>
        </div>

        <div className="surface-card rounded-xl border border-[var(--border-subtle)] p-3.5 space-y-1">
          <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.12em] tone-brand font-semibold">
            第二幕 · 榮格認知核心
          </div>
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
            {evaluation.jung8.topMatches[0]?.code} · {evaluation.jung8.topMatches[0]?.title}
          </div>
          <p className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
            心智序列：{evaluation.jung8.topMatches[0]?.stack.join(" → ")}
          </p>
        </div>

        <div className="surface-card rounded-xl border border-[var(--border-subtle)] p-3.5 space-y-1">
          <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.12em] tone-jade font-semibold">
            第三幕 · 決策抗壓原型
          </div>
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
            {evaluation.decision.archetypeTitle}
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
            {evaluation.decision.archetypeSummary}
          </p>
        </div>
      </div>

      {/* Before vs. After Calibration Shift (if prior/posterior available) */}
      {topDeltas.length > 0 && !compact && (
        <div className="rounded-xl reading-well p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-main)]">
              本次心理校準對六維活盤的最大修正幅度（本命底圖 → 測後校準）
            </span>
            <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">Top 3 修正維度</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {topDeltas.map((d) => (
              <div
                key={d.id}
                className="surface-card rounded-xl border border-[var(--border-subtle)] px-3 py-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-main)]">{d.label}</span>
                  <span
                    className={`font-mono text-[length:var(--type-meta)] font-semibold ${
                      d.delta >= 0 ? "tone-brand" : "tone-gold"
                    }`}
                  >
                    {d.delta >= 0 ? `+${d.delta}` : d.delta}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                  原本底色 {d.before} → 測後 <strong className="text-[var(--text-main)]">{d.after}</strong>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent-brand)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${Math.max(8, Math.min(100, d.after))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive 3-Lens Reflection Cards */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-[var(--text-main)]">
            翻閱你的三張專屬校準籤卡（已收存 {anchoredCount}/3 張）
          </div>
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl segmented-track">
            {lenses.map((lens) => {
              const Icon = lens.icon;
              const active = activeLens === lens.id;
              const saved = anchoredLenses[lens.id];
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveLens(lens.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "btn-imperial"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{lens.title}</span>
                  {saved && (
                    <CheckCircle2
                      className={`w-3 h-3 shrink-0 ${
                        active ? "text-[var(--btn-primary-text)]" : "tone-jade"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="surface-card rounded-xl border border-[var(--accent-brand)]/35 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.12em] tone-brand font-semibold">
              {currentLens.eyebrow}
            </span>
            <button
              type="button"
              onClick={() => {
                setAnchoredLenses((prev) => ({
                  ...prev,
                  [currentLens.id]: !prev[currentLens.id],
                }));
                onPulseAstrolabe?.();
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[length:var(--type-meta)] font-semibold border transition-colors cursor-pointer ${
                anchoredLenses[currentLens.id]
                  ? "border-[var(--accent-jade)]/45 bg-[var(--accent-brand-bg)] tone-jade"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
              }`}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>
                {anchoredLenses[currentLens.id] ? "已收存為今日行動錨點" : "收存為今日行動錨點"}
              </span>
            </button>
          </div>
          <p className="font-serif-editorial text-sm sm:text-[15px] font-semibold text-[var(--text-main)] leading-relaxed">
            {currentLens.content}
          </p>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            {currentLens.resonance}
          </p>
        </div>
      </div>

      {/* Ceremonial Next-Stage Actions */}
      {(onGoForecast || onGoExplore) && (
        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[var(--border-subtle)]">
          {onGoExplore && (
            <button
              type="button"
              onClick={onGoExplore}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
            >
              <span>前往 04 · 路線模擬</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
            </button>
          )}
          {onGoForecast && (
            <button
              type="button"
              onClick={onGoForecast}
              className="btn-imperial btn-tactile inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              <span>帶著校準活盤查看 30 天 3D 預測</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
