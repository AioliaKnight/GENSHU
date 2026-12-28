"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Compass, ShieldCheck, ShieldAlert, ChevronDown, ChevronUp } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import type { DailyEmaEntry } from "@/lib/engines/dailyEmaPulseEngine";
import { computeIdiographicDynamics } from "@/lib/engines/idiographicDynamicsEngine";
import { computeActiveInferenceCompass } from "@/lib/engines/activeInferenceCausalEngine";

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";

export function ActiveInferenceCompassCard({
  analysis,
  livingVector,
}: {
  analysis: UnifiedAnalysisResponse;
  livingVector: AxisVector;
}) {
  const [halfLifeDays, setHalfLifeDays] = useState<number | null>(null);
  const [showProvenance, setShowProvenance] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(EMA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DailyEmaEntry[];
        if (Array.isArray(parsed) && parsed.length >= 3) {
          const dyn = computeIdiographicDynamics(parsed);
          setHalfLifeDays(dyn.recoveryHalfLifeDays);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const compass = useMemo(
    () => computeActiveInferenceCompass(analysis, livingVector, halfLifeDays),
    [analysis, livingVector, halfLifeDays],
  );

  return (
    <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Compass className="h-4 w-4" />
            <span>當下行動配比 × 策略對照</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            {compass.postureTitle}
          </h3>
          <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8]">
            {compass.plainRationale}
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)] px-3 py-1 text-xs font-semibold shrink-0">
          {compass.postureBadge}
        </span>
      </div>

      {/* Epistemic vs. Pragmatic Split Bar */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[var(--accent-brand)]">
            探索試錯（Epistemic） {compass.epistemicPct}%
          </span>
          <span className="text-[var(--accent-gold)]">
            收割複利（Pragmatic） {compass.pragmaticPct}%
          </span>
        </div>
        <div className="h-3 rounded-full overflow-hidden flex bg-[var(--bg-track)]">
          <div
            className="h-full transition-all"
            style={{
              width: `${compass.epistemicPct}%`,
              backgroundColor: "var(--accent-brand)",
            }}
          />
          <div
            className="h-full transition-all"
            style={{
              width: `${compass.pragmaticPct}%`,
              backgroundColor: "var(--accent-gold)",
            }}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
          <div className="rounded-xl bg-[var(--accent-brand)]/6 border border-[var(--accent-brand)]/20 p-3 space-y-1">
            <div className="font-bold text-[var(--accent-brand)]">
              探索配額建議（降低不確定度）
            </div>
            {compass.epistemicActions.map((a, idx) => (
              <p key={idx} className="text-[var(--text-muted)] leading-relaxed">
                • {a}
              </p>
            ))}
          </div>
          <div className="rounded-xl bg-[var(--accent-gold)]/8 border border-[var(--accent-gold)]/25 p-3 space-y-1">
            <div className="font-bold text-[var(--text-main)]">
              收割配額建議（放大既有優勢）
            </div>
            {compass.pragmaticActions.map((a, idx) => (
              <p key={idx} className="text-[var(--text-muted)] leading-relaxed">
                • {a}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Counterfactual Causal Decomposition & Placebo Refutation */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-[var(--text-main)]">
            時機拆解：外在環境風向 vs. 自身行動槓桿
          </div>
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[length:var(--type-meta)] font-semibold"
            style={{
              backgroundColor: compass.causalDecomposition.placeboPassed
                ? "rgba(60, 110, 103, 0.12)"
                : "rgba(185, 65, 55, 0.12)",
              color: compass.causalDecomposition.placeboPassed
                ? "var(--accent-brand)"
                : "var(--accent-cinnabar)",
            }}
          >
            {compass.causalDecomposition.placeboPassed ? (
              <ShieldCheck className="h-3.5 w-3.5" />
            ) : (
              <ShieldAlert className="h-3.5 w-3.5" />
            )}
            安慰劑反駁 Δ={compass.causalDecomposition.placeboRefutationDelta}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[var(--bg-reading-well)] px-3 py-2.5">
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">今年大環境影響</div>
            <div className="font-mono text-lg font-bold text-[var(--text-main)]">
              {compass.causalDecomposition.environmentTailwindPct}%
            </div>
          </div>
          <div className="rounded-xl bg-[var(--accent-brand)]/8 px-3 py-2.5">
            <div className="text-[length:var(--type-meta)] text-[var(--accent-brand)]">自身策略槓桿（Treatment）</div>
            <div className="font-mono text-lg font-bold text-[var(--accent-brand)]">
              {compass.causalDecomposition.personalLeveragePct}%
            </div>
          </div>
        </div>

        <p className="text-[13px] text-[var(--text-main)] leading-[1.8]">
          {compass.causalDecomposition.honestVerdict}
        </p>
        <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
          <strong>翻轉臨界點：</strong>
          {compass.causalDecomposition.flipThresholdNote}
        </p>
      </div>

      {/* Rule Provenance Drawer */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setShowProvenance((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
        >
          {showProvenance ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          <span>檢視本次推演的規則溯源編號（Provenance Tags · {compass.provenanceTags.length} 項）</span>
        </button>
        {showProvenance && (
          <div className="mt-2.5 grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {compass.provenanceTags.map((tag) => (
              <div
                key={tag.code}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3 space-y-1 text-[length:var(--type-meta)]"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono font-bold text-[var(--accent-brand)]">{tag.code}</span>
                  <span className="text-[var(--text-muted)]">{tag.system}</span>
                </div>
                <p className="text-[var(--text-main)] leading-relaxed">{tag.summary}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
