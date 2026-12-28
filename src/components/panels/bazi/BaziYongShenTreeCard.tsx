"use client";

import React, { useMemo } from "react";
import type { BaziResult, ElementName } from "@/lib/types";
import { buildYongShenArbitrationTree } from "@/lib/engines/baziLuckDrilldownEngine";
import { EL_COLOR } from "@/components/panels/bazi/baziHelpers";
import { CheckCircle2, Compass, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";

const STATUS_STYLE: Record<string, string> = {
  主導定調: "pill-cinnabar",
  生效修正: "pill-gold",
  輔助校驗: "pill-jade",
  未觸發: "surface-card text-[var(--text-muted)] border border-[var(--border-subtle)]",
};

export function BaziYongShenTreeCard({
  bazi,
  bridgeElement,
}: {
  bazi: BaziResult;
  bridgeElement: ElementName;
}) {
  const tree = useMemo(
    () => buildYongShenArbitrationTree(bazi, bridgeElement),
    [bazi, bridgeElement]
  );

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4 border border-[var(--border-strong)]/60">
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 tone-cinnabar" />
            五階用神取用邏輯
          </h3>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            依古籍優先序逐階裁決：先驗從格，再審寒暖調候，續定扶抑中和，終以格局與病藥通關收斂，杜絕口徑打架。
          </p>
        </div>
        <span className="text-[11.5px] px-3 py-1 rounded-full pill-gold font-semibold whitespace-nowrap">
          {tree.finalFormula}
        </span>
      </div>

      {/* 5-Step Traceable Arbitration Ladder */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
        {tree.steps.map((step, idx) => (
          <div
            key={step.ruleId}
            className={`rounded-xl p-3 space-y-2 border transition-colors ${
              step.status === "主導定調"
                ? "surface-elevated border-[var(--accent-cinnabar)]/55 border-t-2 border-t-[var(--accent-cinnabar)]"
                : step.status === "生效修正"
                ? "surface-elevated border-[var(--accent-gold)]/50 border-t-2 border-t-[var(--accent-gold)]"
                : step.status === "未觸發"
                ? "surface-elevated border-[var(--border-subtle)]/70 opacity-70"
                : "surface-elevated border-[var(--border-subtle)]/85"
            }`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-semibold px-2 py-0.5 rounded surface-card border border-[var(--border-subtle)] text-[var(--text-main)]">
                第 {idx + 1} 階
              </span>
              <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${STATUS_STYLE[step.status]}`}>
                {step.status}
              </span>
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--text-main)] leading-snug">
                {step.title}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                {step.classicSource}
              </div>
            </div>
            <div className="text-[13px] font-semibold text-[var(--text-main)]/95 leading-[1.8] pt-1 border-t border-[var(--border-subtle)]/60">
              {step.verdict}
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              {step.rationale}
            </p>
          </div>
        ))}
      </div>

      {/* WuXing Lifestyle Tuning (Myth-Buster: Follow YongShen, Not Missing Element) */}
      <div className="rounded-xl p-3.5 sm:p-4 surface-elevated border border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <HeartPulse className="w-4 h-4 tone-jade" />
            <span className="font-serif-editorial font-medium text-xs sm:text-sm text-[var(--text-main)]">
              喜用神五行日常調養指南
            </span>
            <span className={`text-xs px-2 py-0.5 rounded font-medium ${EL_COLOR[tree.lifestyle.targetElement]}`}>
              主軸 · {tree.lifestyle.targetElement}
            </span>
          </div>
          <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full surface-card text-[var(--text-muted)] border border-[var(--border-subtle)]">
            生活節奏參考・非醫囑
          </span>
        </div>

        <div className="text-[13px] leading-[1.8] p-2.5 rounded-lg surface-card border-l-2 border-[var(--accent-jade)] text-[var(--text-main)]/92">
          <strong className="tone-jade">判讀提醒：</strong>
          {tree.lifestyle.mythBuster}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[length:var(--type-meta)]">
          <div className="surface-card rounded-lg p-2.5 space-y-1 border border-[var(--border-subtle)]/70">
            <div className="font-bold tone-gold flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              作息時辰
            </div>
            <p className="text-[var(--text-main)]/90 leading-relaxed">{tree.lifestyle.schedule}</p>
          </div>
          <div className="surface-card rounded-lg p-2.5 space-y-1 border border-[var(--border-subtle)]/70">
            <div className="font-bold tone-jade flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              飲食起居
            </div>
            <p className="text-[var(--text-main)]/90 leading-relaxed">{tree.lifestyle.diet}</p>
          </div>
          <div className="surface-card rounded-lg p-2.5 space-y-1 border border-[var(--border-subtle)]/70">
            <div className="font-bold tone-indigo flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              環境色彩
            </div>
            <p className="text-[var(--text-main)]/90 leading-relaxed">{tree.lifestyle.environment}</p>
          </div>
          <div className="surface-card rounded-lg p-2.5 space-y-1 border border-[var(--border-subtle)]/70">
            <div className="font-bold tone-cinnabar flex items-center gap-1">
              <HeartPulse className="w-3.5 h-3.5" />
              情志節律
            </div>
            <p className="text-[var(--text-main)]/90 leading-relaxed">{tree.lifestyle.emotion}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
