"use client";

import React, { useMemo, useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { BayesianLivingChartResult, CosinorRhythmResult } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  buildPredictiveForecastBundle,
  FORECAST_TRACK_META,
} from "@/lib/engines/living-chart/predictiveForecastEngine";

/**
 * 活盤一屏互動原型（2026-12-24）：今日一句 → 一條河 → 點星 → 證據。
 * 資料全來自五軌校準真引擎 mainRiverPct / trackScores，無假形狀。
 * 軸標籤用 HTML 真字級（≥11.5px），SVG 只畫線不放小字。
 */
export function LivingOneRiverPrototype({
  analysis,
  living,
  cosinor,
  todayPulseDone,
  onLightStar,
}: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  todayPulseDone: boolean;
  onLightStar: () => void;
}) {
  const bundle = useMemo(
    () => buildPredictiveForecastBundle({ analysis, living, cosinor, verifications: {} }),
    [analysis, living, cosinor],
  );
  const days = bundle.timeline.slice(0, 30);
  const [selected, setSelected] = useState(0);
  const [showEvidence, setShowEvidence] = useState(false);
  const today = days[0];
  const sel = days[selected] ?? today;

  const W = 640;
  const H = 220;
  const padX = 12;
  const padTop = 16;
  const padBottom = 16;
  const x = (i: number) => padX + (i / Math.max(1, days.length - 1)) * (W - padX * 2);
  const y = (v: number) => padTop + ((80 - Math.max(20, Math.min(80, v))) / 60) * (H - padTop - padBottom);
  const riverPath = days.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.mainRiverPct).toFixed(1)}`).join(" ");
  const areaPath = `${riverPath} L${x(days.length - 1).toFixed(1)},${y(50).toFixed(1)} L${x(0).toFixed(1)},${y(50).toFixed(1)} Z`;

  const todayLine =
    today.mainRiverPct >= 58
      ? "今天比平常順，重要的事可以往前排。"
      : today.mainRiverPct <= 42
        ? "今天先收，不急著攻，留一點力氣給自己。"
        : "今天跟平常差不多，一件一件來就好。";
  const selLine =
    sel.mainRiverPct >= 58 ? "較順" : sel.mainRiverPct <= 42 ? "先收" : "平常";

  return (
    <section aria-label="今日一條河" className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-4 space-y-3">
      <div className="space-y-1">
        <p className="text-[11.5px] tracking-[0.14em] text-[var(--accent-brand)] ">今日一句</p>
        <h2 className="font-serif-editorial text-xl  text-[var(--text-main)] leading-snug">{todayLine}</h2>
        <p className="text-xs text-[var(--text-muted)]">線在「平常的一天」上面較順，下面先收。點任一天看那天。</p>
      </div>

      <div className="relative">
        <span className="absolute left-0 top-0 text-[11.5px] text-[var(--text-muted)]">較順</span>
        <span
          className="absolute right-0 text-[11.5px] text-[var(--text-muted)] -translate-y-1/2 bg-[var(--bg-card-elevated)] px-1"
          style={{ top: `${(y(50) / H) * 100}%` }}
        >
          平常的一天
        </span>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none" role="img" aria-label="未來三十天節律一條河">
          <path d={areaPath} fill="var(--accent-brand)" fillOpacity={0.1} />
          <line x1={padX} y1={y(50)} x2={W - padX} y2={y(50)} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="5 5" />
          <path d={riverPath} fill="none" stroke="var(--accent-brand)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          {days.map((d, i) => (
            <circle
              key={d.dateKey}
              cx={x(i)}
              cy={y(d.mainRiverPct)}
              r={i === selected ? 7 : i === 0 ? 5 : 3}
              fill={i === selected ? "var(--accent-gold)" : "var(--accent-brand)"}
              stroke="var(--bg-card-elevated)"
              strokeWidth={2}
              className="cursor-pointer"
              onClick={() => setSelected(i)}
            >
              <title>{`${d.dateLabel} ${selLine}`}</title>
            </circle>
          ))}
        </svg>
        <div className="flex justify-between text-[11.5px] text-[var(--text-muted)] px-1">
          <span>今天 {today.dateLabel}</span>
          <span>{days[14]?.dateLabel}</span>
          <span>{days[days.length - 1]?.dateLabel}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-[var(--text-main)]">
          {sel.dateLabel}（{sel.weekdayLabel}）・{selLine}
        </span>
        <button
          type="button"
          onClick={onLightStar}
          className="ml-auto inline-flex min-h-[44px] items-center rounded-full border border-[var(--accent-brand)]/45 bg-[var(--accent-brand-bg)] px-4 text-sm  text-[var(--accent-brand)] cursor-pointer"
        >
          {todayPulseDone ? "今天的星已亮" : "點亮今天的星・15 秒"}
        </button>
        <button
          type="button"
          onClick={() => setShowEvidence((v) => !v)}
          aria-expanded={showEvidence}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-subtle)] px-4 text-sm text-[var(--text-secondary)] cursor-pointer"
        >
          {showEvidence ? "收起證據" : "點開看證據"}
        </button>
      </div>

      {showEvidence && (
        <div className="border-t border-[var(--border-subtle)] pt-3 space-y-2">
          <p className="text-xs text-[var(--text-muted)]">五種看法一起畫這條河，意見不同都留著，誰準誰多說一點，由記分本決定。</p>
          {FORECAST_TRACK_META.map(({ id, label }) => {
            const v = sel.trackScores[id];
            return (
              <div key={id} className="flex items-center gap-2 text-xs">
                <span className="w-32 shrink-0 text-[var(--text-secondary)]">{label}</span>
                <span className="relative h-1.5 flex-1 rounded-full bg-[var(--border-subtle)]">
                  <span
                    className="absolute inset-y-0 left-1/2 w-px bg-[var(--text-muted)]"
                    aria-hidden
                  />
                  <span
                    className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-brand)]"
                    style={{ left: `${Math.max(0, Math.min(100, v))}%` }}
                  />
                </span>
                <span className="w-14 shrink-0 text-right text-[var(--text-muted)]">
                  {v >= 58 ? "較順" : v <= 42 ? "先收" : "平常"}
                </span>
              </div>
            );
          })}
          <p className="text-[11.5px] text-[var(--text-muted)]">錢的節奏還在準備，不假裝有。看完關掉，好好生活。</p>
        </div>
      )}
    </section>
  );
}
