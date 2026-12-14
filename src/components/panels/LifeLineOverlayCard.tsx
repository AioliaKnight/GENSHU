"use client";

import React, { useMemo, useState } from "react";
import { Sparkles, TrendingUp } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  computeLifeLineOverlay,
  getDefaultLifeLineAges,
} from "@/lib/engines/idiographicDynamicsEngine";

export function LifeLineOverlayCard({
  analysis,
}: {
  analysis: UnifiedAnalysisResponse;
}) {
  const ages = useMemo(() => getDefaultLifeLineAges(analysis), [analysis]);
  const [subjectiveByAge, setSubjectiveByAge] = useState<Record<number, number>>({});

  const overlay = useMemo(
    () => computeLifeLineOverlay(analysis, subjectiveByAge),
    [analysis, subjectiveByAge],
  );

  // Build crisp responsive SVG coordinates (viewBox 560 x 210)
  const W = 560;
  const H = 200;
  const padX = 44;
  const padY = 24;
  const plotW = W - padX * 2;
  const plotH = H - padY * 2 - 18;

  const toX = (idx: number) =>
    padX + (overlay.points.length > 1 ? (idx / (overlay.points.length - 1)) * plotW : plotW / 2);
  const toY = (score: number) => padY + plotH - (score / 100) * plotH;

  const subjPolyline = overlay.points
    .map((p, i) => `${toX(i).toFixed(1)},${toY(p.subjectiveScore).toFixed(1)}`)
    .join(" ");
  const classPolyline = overlay.points
    .map((p, i) => `${toX(i).toFixed(1)},${toY(p.classicalScore).toFixed(1)}`)
    .join(" ");

  return (
    <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <TrendingUp className="h-4 w-4" />
            <span>新創互動・手繪人生起伏曲線 × 十年大運疊合圖（Life-Graph）</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            拉動下方年齡滑桿畫出你「真實感受到的人生起伏」，對照古典大運準不準
          </h3>
        </div>
        <div className="shrink-0 rounded-2xl border border-[var(--accent-brand)]/35 bg-[var(--accent-brand)]/8 px-3.5 py-2 text-right">
          <div className="text-[10px] font-semibold text-[var(--text-muted)]">
            主觀人生 × 古典大運同步度
          </div>
          <div className="font-serif text-xl font-bold text-[var(--accent-brand)]">
            {overlay.syncPct}%
            <span className="ml-1.5 text-xs font-mono font-medium text-[var(--text-muted)]">
              (r = {overlay.pearsonR})
            </span>
          </div>
        </div>
      </div>

      {/* Dual Curve SVG */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-end gap-4 text-[11px] pb-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-brand)]">
            <span className="inline-block h-0.5 w-4 bg-[var(--accent-brand)]" />
            你手繪的真實人生曲線
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#9b7630]">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[#b69256]" />
            八字古典大運推演曲線
          </span>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label="手繪人生起伏曲線與八字十年大運疊合圖"
        >
          {[25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line
                x1={padX}
                y1={toY(v)}
                x2={W - padX}
                y2={toY(v)}
                stroke="var(--border-strong)"
                strokeOpacity={0.25}
                strokeDasharray={v === 50 ? "4 3" : undefined}
              />
              <text
                x={padX - 8}
                y={toY(v) + 3}
                textAnchor="end"
                fontSize="10"
                fill="var(--text-muted)"
              >
                {v}
              </text>
            </g>
          ))}

          {/* Classical dashed curve */}
          <polyline
            fill="none"
            stroke="#b69256"
            strokeWidth={2.2}
            strokeDasharray="6 4"
            points={classPolyline}
          />
          {/* Subjective solid curve */}
          <polyline
            fill="none"
            stroke="var(--accent-brand)"
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={subjPolyline}
          />

          {overlay.points.map((pt, i) => (
            <g key={pt.age}>
              <circle
                cx={toX(i)}
                cy={toY(pt.classicalScore)}
                r={3.5}
                fill="#b69256"
              />
              <circle
                cx={toX(i)}
                cy={toY(pt.subjectiveScore)}
                r={5}
                fill="var(--accent-brand)"
                stroke="#fff"
                strokeWidth={1.8}
              />
              <text
                x={toX(i)}
                y={H - 6}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="var(--text-main)"
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* 6 Age Sliders */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {overlay.points.map((pt, idx) => (
          <div
            key={ages[idx]}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-2.5 space-y-1"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-[var(--text-main)]">{pt.label}</span>
              <span className="font-mono font-bold text-[var(--accent-brand)]">
                {pt.subjectiveScore}
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={98}
              value={pt.subjectiveScore}
              aria-label={`${pt.label}主觀充實度`}
              onChange={(e) =>
                setSubjectiveByAge((prev) => ({
                  ...prev,
                  [pt.age]: Number(e.target.value),
                }))
              }
              className="w-full accent-[var(--accent-brand)]"
            />
            <div className="text-[10px] text-[var(--text-muted)] truncate">
              {pt.daYunLabel}（{pt.classicalScore}分）
            </div>
          </div>
        ))}
      </div>

      {/* Insight Box */}
      <div className="rounded-2xl border border-[var(--accent-brand)]/30 bg-[var(--accent-brand)]/7 p-4 space-y-1.5 text-xs">
        <div className="font-bold text-[var(--accent-brand)] flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{overlay.verdictTitle}</span>
        </div>
        <p className="text-[var(--text-main)] leading-relaxed">{overlay.verdictSummary}</p>
        <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-[var(--text-muted)]">
          <span>
            🏆 <strong>跑贏命盤高光點：</strong>
            {overlay.outperformChapter.label}（主觀 {overlay.outperformChapter.subjectiveScore} vs.
            大運 {overlay.outperformChapter.classicalScore}）
          </span>
          <span>
            🎯 <strong>最貼合共振點：</strong>
            {overlay.resonanceChapter.label}
          </span>
        </div>
      </div>
    </section>
  );
}
