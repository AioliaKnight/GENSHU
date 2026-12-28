"use client";

import React from "react";
import { Activity, Compass, Flame, GitMerge, Scale, ShieldCheck, Sparkles } from "lucide-react";
import type { MetaphysicalLivingCoreResult } from "@/lib/engines/living-chart/metaphysicalLivingCoreEngine";

export function MetaphysicalLivingCoreCard({
  core,
}: {
  core: MetaphysicalLivingCoreResult;
}) {
  return (
    <section
      id="lab-mod-metaphysical-core"
      className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5"
    >
      {/* Strict 3-Tier Header */}
      <div className="space-y-3">
        <div>
          <p className="text-[length:var(--type-meta)] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
            00 · 命理活盤本體狀態
          </p>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[var(--accent-brand)]" />
            {core.qiConditionBadge}
          </h2>
          <p className="text-[13px] sm:text-sm text-[var(--text-muted)] mt-1 leading-[1.8]">
            {core.qiConditionSummary}
          </p>
        </div>

        {/* Row 2: Static Semantic Highlight Pills */}
        <div className="tier-tag-row">
          <span className="tier-tag-static pill-brand font-semibold">
            <Sparkles className="h-3 w-3" />
            日主「{core.prior.dayMasterElement}」實測底氣 {core.dayMasterStrengthPosteriorPct} 分
          </span>
          <span className="tier-tag-static pill-gold font-semibold">
            <Flame className="h-3 w-3" />
            當前首選：{core.activeYongShen.label}
          </span>
          <span className="tier-tag-static">
            {core.prior.climateProfile}
          </span>
          <span className="tier-tag-static">
            時辰穩健度 {core.shichenConfidencePct}%
          </span>
        </div>

        {/* Row 3: Colophon */}
        <div className="tier-meta-row">
          <span className="tier-meta-item">
            以五行、十神與用神為主軸，並用你的日常體感即時校正
          </span>
          <span className="tier-meta-sep" aria-hidden="true">·</span>
          <span className="tier-meta-item">{core.prescription.sensorConfirmation}</span>
        </div>
      </div>

      {/* 1. Live Five-Element Qi Flow */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--text-main)]">
            五行實測氣機流轉（先天命盤 vs. 加入近況觀測後）
          </span>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            {core.dayMasterShiftNote}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {core.liveFiveElements.map((row) => {
            const isWeak = row.statusLabel === "受剋偏虛";
            const isExcess = row.statusLabel === "過旺待洩";
            return (
              <div
                key={row.element}
                className="rounded-xl border bg-[var(--bg-card-elevated)] p-3.5 space-y-1.5"
                style={{
                  borderColor: isWeak
                    ? "var(--accent-gold)"
                    : isExcess
                      ? "var(--accent-brand)"
                      : "var(--border-strong)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg font-bold text-[var(--text-main)]">
                    {row.element}
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--accent-brand)]">
                    {row.liveQiPct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(100, Math.round(row.liveQiPct * 2.5))}%`,
                      backgroundColor: isWeak
                        ? "var(--accent-gold)"
                        : "var(--accent-brand)",
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>先天 {row.classicalPct}%</span>
                  <span>
                    {row.deltaPct === 0
                      ? "未變動"
                      : `${row.deltaPct > 0 ? "+" : ""}${row.deltaPct}%`}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                  {row.statusLabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Ten-God Tension & 4-Layer YongShen Mode Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Ten Gods */}
        <div className="lg:col-span-7 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3">
          <div className="text-xs font-semibold text-[var(--text-main)]">
            十神體用張力（把外在壓力、才華輸出與修復底氣分開看）
          </div>
          <div className="space-y-2.5">
            {core.liveTenGods.map((god) => (
              <div key={god.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[var(--text-main)]">{god.name}</span>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] ml-2">
                      {god.plainRole}
                    </span>
                  </div>
                  <div className="font-mono text-xs font-semibold text-[var(--accent-brand)] shrink-0">
                    {god.liveScore}
                    {god.delta !== 0 && (
                      <span className="ml-1 text-xs text-[var(--accent-gold)]">
                        ({god.delta > 0 ? `+${god.delta}` : god.delta})
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${god.liveScore}%`,
                      backgroundColor:
                        god.id === "guansha" && god.liveScore >= 65
                          ? "var(--accent-cinnabar)"
                          : "var(--accent-brand)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Four-Layer YongShen Mode Posterior */}
        <div className="lg:col-span-5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3">
          <div className="text-xs font-semibold text-[var(--text-main)]">
            四層用神實測優先順序
          </div>
          <div className="space-y-2">
            {core.liveYongShenModes.map((mode) => (
              <div
                key={mode.id}
                className="rounded-lg border px-3 py-2 text-xs space-y-1"
                style={{
                  borderColor: mode.isPrimaryActive
                    ? "var(--accent-brand)"
                    : "var(--border-subtle)",
                  backgroundColor: mode.isPrimaryActive
                    ? "var(--accent-brand-bg)"
                    : "var(--bg-card)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--text-main)]">
                    {mode.label}
                  </span>
                  <span className="font-mono font-bold text-[var(--accent-brand)] shrink-0">
                    {mode.posteriorWeightPct}%
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  重點元素／方向：<strong className="text-[var(--text-main)]">{mode.targetElements}</strong>
                </div>
                {mode.isPrimaryActive && (
                  <p className="text-[13px] text-[var(--accent-brand)] leading-[1.8]">
                    {mode.triggerEvidence}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Metaphysics-First Action Prescription */}
      <div className="rounded-xl border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] p-4 space-y-2 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-[var(--accent-brand)]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>{core.prescription.headline}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="rounded-lg bg-[var(--bg-card)]/80 border border-[var(--border-subtle)] p-3 space-y-1">
            <div className="font-semibold text-[var(--text-main)]">今日建議調候行動</div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              {core.prescription.dailyPractice}
            </p>
          </div>
          <div className="rounded-lg bg-[var(--bg-card)]/80 border border-[var(--border-subtle)] p-3 space-y-1">
            <div className="font-semibold text-[var(--accent-gold)]">今日避雷提醒</div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              {core.prescription.avoidanceCue}
            </p>
          </div>
        </div>
      </div>

      {/* 4. v2.0 High-Dimensional Plain-Language Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
        {/* 4A. Phase Transition & Structural Balance */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
              應期轉折與三合結構偵測
            </span>
            <span className="font-mono text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
              同步度 {Math.round(core.v2Dynamics.kuramoto.orderParameterR * 100)}%
            </span>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[var(--text-main)]">
                時間節奏狀態：{core.v2Dynamics.kuramoto.regime}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                臨界比 {core.v2Dynamics.kuramoto.couplingRatio}x
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              {core.v2Dynamics.kuramoto.plainSummary}
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[var(--text-main)] flex items-center gap-1">
                <GitMerge className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                多宮共振與通關解藥
              </span>
              <span className="text-xs font-semibold text-[var(--accent-gold)]">
                建議通關：「{core.v2Dynamics.hypergraphBalance.optimalTongGuanElement}」
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              {core.v2Dynamics.hypergraphBalance.tongGuanGainNote}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {core.v2Dynamics.hypergraphBalance.hyperedges.map((edge) => (
                <span
                  key={edge.id}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-2 py-0.5 text-xs text-[var(--text-main)]"
                >
                  <span>{edge.name}</span>
                  <span className="font-mono text-[var(--accent-brand)]">{edge.activationPct}%</span>
                  {edge.missingNodes.length > 0 && (
                    <span className="text-[var(--text-muted)]">
                      (待補 {edge.missingNodes.join("、")})
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4B. Active Classical Rules & Model Humility Audit */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
              <Scale className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
              當下真正起作用的古訣與校準檢核
            </span>
            {core.v2Dynamics.calibrationAudit.calibrationQualityPct !== null && (
              <span className="font-mono text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
                實測吻合 {core.v2Dynamics.calibrationAudit.calibrationQualityPct}%
              </span>
            )}
          </div>

          <div className="space-y-2">
            {core.v2Dynamics.sindyRules.map((rule) => (
              <div
                key={rule.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[var(--text-main)]">{rule.ruleName}</span>
                  <span
                    className="text-xs font-semibold"
                    style={{
                      color:
                        rule.direction === "承壓耗損"
                          ? "var(--accent-gold)"
                          : "var(--accent-brand)",
                    }}
                  >
                    {rule.direction} · 強度 {rule.activationScore}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  {rule.plainInsight}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 space-y-1">
            <div className="flex items-center justify-between text-[length:var(--type-meta)]">
              <span className="font-semibold text-[var(--text-main)]">命盤趨勢 vs. 現代作息干擾</span>
              {core.v2Dynamics.calibrationAudit.hasObservation && (
                <span className="text-[var(--text-muted)]">
                  生活干擾占比 {core.v2Dynamics.calibrationAudit.lifestyleNoiseSharePct}%
                </span>
              )}
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              {core.v2Dynamics.calibrationAudit.humilityNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
