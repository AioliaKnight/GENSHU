"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type {
  CosinorRhythmResult,
  BayesianLivingChartResult,
} from "@/lib/engines/computationalMetaphysicsEngine";
import {
  buildPredictiveForecastBundle,
  type ForecastCategoryId,
  type ForecastDayPoint,
  type StoredVerificationMap,
  type VerificationOutcome,
} from "@/lib/engines/living-chart/predictiveForecastEngine";

const VERIFICATION_STORAGE_KEY = "genshu_forecast_verifications_v1";

const CATEGORY_TABS: Array<{
  id: ForecastCategoryId;
  label: string;
  accent: string;
}> = [
  { id: "breakthrough", label: "順風突破", accent: "#2c6b63" },
  { id: "friction", label: "人際摩擦", accent: "#9a7432" },
  { id: "recharge", label: "能量低谷", accent: "#111111" },
];

function getDayValue(day: ForecastDayPoint, cat: ForecastCategoryId): number {
  if (cat === "breakthrough") return day.breakthroughPct;
  if (cat === "friction") return day.frictionPct;
  return day.rechargePct;
}

/**
 * Pure White Architectural 3D 30-Day Forecast Ribbon Canvas.
 * - Ultra-clean pure white sculptural 3D landscape of the next 30 days.
 * - Click or hover any day to inspect its exact forecast & cue; drag subtly to tilt perspective.
 * - Zero exterior box-shadow; reduced-motion compliant.
 */
function Forecast30DayRibbon3DCanvas({
  timeline,
  category,
  selectedIdx,
  onSelectIdx,
  pulseKey,
}: {
  timeline: ForecastDayPoint[];
  category: ForecastCategoryId;
  selectedIdx: number;
  onSelectIdx: (idx: number) => void;
  pulseKey: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hitColsRef = useRef<Array<{ idx: number; x: number }>>([]);
  const tiltRef = useRef({ yaw: 0.14, pitch: 0.34, dragging: false, lastX: 0 });
  const pulseRef = useRef(0);

  useEffect(() => {
    if (pulseKey > 0) pulseRef.current = 1;
  }, [pulseKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let phase = 0;

    const accentColor =
      category === "breakthrough"
        ? "#2c6b63"
        : category === "friction"
          ? "#9a7432"
          : "#111111";

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(280, rect.width);
      const h = Math.max(220, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        phase += 0.014;
      }
      if (pulseRef.current > 0.008) {
        pulseRef.current *= 0.93;
      } else {
        pulseRef.current = 0;
      }

      const padL = 24;
      const padR = 24;
      const baseY = h * 0.78;
      const maxH = h * 0.54;
      const spanW = w - padL - padR;
      const depthShiftX = Math.sin(tiltRef.current.yaw) * 26;
      const depthShiftY = -Math.sin(tiltRef.current.pitch) * 24;

      // Subtle architectural floor horizon planes
      for (const ratio of [0, 0.5, 1]) {
        const y = baseY - maxH * ratio;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.strokeStyle = ratio === 0 ? "rgba(17, 17, 17, 0.20)" : "rgba(17, 17, 17, 0.07)";
        ctx.setLineDash(ratio === 0.5 ? [3, 4] : []);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Compute front & back 3D extruded ribbon vertices for all 30 days
      const frontPts: Array<{ x: number; y: number; val: number; idx: number }> = [];
      const backPts: Array<{ x: number; y: number }> = [];
      const hits: Array<{ idx: number; x: number }> = [];

      for (let i = 0; i < timeline.length; i++) {
        const t = i / Math.max(1, timeline.length - 1);
        const val = getDayValue(timeline[i], category);
        const waveMicro = prefersReduced ? 0 : Math.sin(phase + i * 0.35) * 2.2;
        const pulseLift = pulseRef.current * 8;
        const x = padL + t * spanW;
        const y = baseY - ((val / 100) * maxH + waveMicro + pulseLift);
        frontPts.push({ x, y, val, idx: i });
        backPts.push({ x: x + depthShiftX, y: y + depthShiftY });
        hits.push({ idx: i, x });
      }
      hitColsRef.current = hits;

      // Back translucent porcelain depth ribbon
      ctx.beginPath();
      backPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.lineTo(backPts[backPts.length - 1].x, baseY + depthShiftY);
      ctx.lineTo(backPts[0].x, baseY + depthShiftY);
      ctx.closePath();
      ctx.fillStyle = "rgba(17, 17, 17, 0.035)";
      ctx.fill();
      ctx.strokeStyle = "rgba(17, 17, 17, 0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // 3D extruded top roof plane (frosted pure white alabaster connecting front & back curves)
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      for (let i = backPts.length - 1; i >= 0; i--) {
        ctx.lineTo(backPts[i].x, backPts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      ctx.fill();

      // Front curtain fill (delicate celadon/gold architectural gradient)
      const grad = ctx.createLinearGradient(0, baseY - maxH, 0, baseY);
      if (category === "breakthrough") {
        grad.addColorStop(0, "rgba(44, 107, 99, 0.16)");
        grad.addColorStop(1, "rgba(44, 107, 99, 0.01)");
      } else if (category === "friction") {
        grad.addColorStop(0, "rgba(154, 116, 50, 0.16)");
        grad.addColorStop(1, "rgba(154, 116, 50, 0.01)");
      } else {
        grad.addColorStop(0, "rgba(17, 17, 17, 0.12)");
        grad.addColorStop(1, "rgba(17, 17, 17, 0.01)");
      }
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.lineTo(frontPts[frontPts.length - 1].x, baseY);
      ctx.lineTo(frontPts[0].x, baseY);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Crisp front crest spline
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Fine vertical architectural ribs every 5 days + active selected day beacon
      ctx.font = "500 10px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      for (let i = 0; i < frontPts.length; i++) {
        const pt = frontPts[i];
        const isSel = i === selectedIdx;
        if (i % 5 === 0 || isSel) {
          ctx.beginPath();
          ctx.moveTo(pt.x, baseY);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = isSel ? accentColor : "rgba(17, 17, 17, 0.12)";
          ctx.lineWidth = isSel ? 1.8 : 0.85;
          ctx.stroke();

          if (i % 5 === 0) {
            ctx.fillStyle = isSel ? "#111111" : "rgba(17, 17, 17, 0.45)";
            ctx.fillText(timeline[i].dateLabel, pt.x, baseY + 8);
          }
        }

        if (isSel) {
          // Expanding ring on selected day
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 8 + pulseRef.current * 10, 0, Math.PI * 2);
          ctx.strokeStyle =
            category === "friction"
              ? "rgba(154, 116, 50, 0.45)"
              : "rgba(44, 107, 99, 0.42)";
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => window.cancelAnimationFrame(rafId);
  }, [timeline, category, selectedIdx]);

  const pickIndexFromClientX = (clientX: number, rect: DOMRect) => {
    const mx = clientX - rect.left;
    let bestIdx = selectedIdx;
    let bestD = Infinity;
    for (const col of hitColsRef.current) {
      const d = Math.abs(mx - col.x);
      if (d < bestD) {
        bestD = d;
        bestIdx = col.idx;
      }
    }
    onSelectIdx(bestIdx);
  };

  return (
    <div className="relative w-full h-[220px] sm:h-[245px] rounded-2xl border border-black/10 bg-[#fbfbfa] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-pointer touch-none"
        aria-label="純白 3D 未來 30 天事件風險與順風趨勢波浪圖（點擊任一天檢視預測）"
        onPointerDown={(e) => {
          tiltRef.current.dragging = true;
          tiltRef.current.lastX = e.clientX;
          pickIndexFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
        }}
        onPointerMove={(e) => {
          if (!tiltRef.current.dragging) return;
          const dx = e.clientX - tiltRef.current.lastX;
          tiltRef.current.lastX = e.clientX;
          tiltRef.current.yaw = Math.max(-0.55, Math.min(0.55, tiltRef.current.yaw + dx * 0.004));
          pickIndexFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
        }}
        onPointerUp={() => {
          tiltRef.current.dragging = false;
        }}
        onPointerLeave={() => {
          tiltRef.current.dragging = false;
        }}
      />
      <div className="pointer-events-none absolute top-2.5 right-3 text-[10px] font-mono text-neutral-400">
        點擊或拖曳日期檢視 30 天預測
      </div>
    </div>
  );
}

/**
 * Ultra-Simple Pure White 3D Forecast Console
 * Integrates: 30-Day 3D Ribbon + 3 One-Tap Verification Cards + Live System Weight Bars.
 */
export function PureWhite3DForecastStage({
  analysis,
  living,
  cosinor,
}: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
}) {
  const [category, setCategory] = useState<ForecastCategoryId>("breakthrough");
  const [selectedIdx, setSelectedIdx] = useState<number>(3);
  const [verifications, setVerifications] = useState<StoredVerificationMap>({});
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(VERIFICATION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredVerificationMap;
        if (parsed && typeof parsed === "object") {
          setVerifications(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const bundle = useMemo(
    () =>
      buildPredictiveForecastBundle({
        analysis,
        living,
        cosinor,
        verifications,
      }),
    [analysis, living, cosinor, verifications]
  );

  // When switching category, jump smoothly to that category's peak day
  const handleSwitchCategory = (nextCat: ForecastCategoryId) => {
    setCategory(nextCat);
    setSelectedIdx(bundle.peaks[nextCat].dayOffset);
    setPulseKey((k) => k + 1);
  };

  const handleRecordOutcome = (
    forecastId: string,
    outcome: VerificationOutcome,
    trackProbs: Record<"bazi" | "ziwei" | "astro" | "rhythm", number>
  ) => {
    const next: StoredVerificationMap = {
      ...verifications,
      [forecastId]: {
        outcome,
        recordedAt: new Date().toISOString(),
        trackProbs,
      },
    };
    setVerifications(next);
    setPulseKey((k) => k + 1);
    try {
      window.localStorage.setItem(VERIFICATION_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const activeDay = bundle.timeline[selectedIdx] ?? bundle.timeline[0];
  const activeScore = getDayValue(activeDay, category);
  const activeCategoryLabel =
    CATEGORY_TABS.find((c) => c.id === category)?.label ?? "順風突破";

  return (
    <section
      aria-label="未來 30 天純白 3D 預測主舞台"
      className="rounded-3xl border border-black/12 bg-white p-4 sm:p-6 space-y-5"
    >
      {/* Minimal Header: Title + 3 Category Pills + Live Best System */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9a7432] font-semibold">
            30-DAY LIVE FORECAST · 未來趨勢預覽
          </div>
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#111111] mt-0.5">
            未來 30 天關鍵窗口
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = tab.id === category;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchCategory(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-black/12 bg-[#f7f7f5] text-[#111111] hover:border-black/35"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pure White 3D 30-Day Ribbon Canvas */}
      <Forecast30DayRibbon3DCanvas
        timeline={bundle.timeline}
        category={category}
        selectedIdx={selectedIdx}
        onSelectIdx={setSelectedIdx}
        pulseKey={pulseKey}
      />

      {/* Single Crisp Floating Day Insight Strip */}
      <div className="costar-quote-bar rounded-r-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="space-y-0.5">
          <div className="text-[11px] font-mono text-neutral-500">
            {activeDay.dateLabel}（{activeDay.weekdayLabel}）· {activeCategoryLabel}強度{" "}
            <strong className="text-[#111111]">{activeScore}%</strong>
          </div>
          <p className="font-serif-editorial text-sm font-bold text-[#111111]">
            {activeDay.cues[category]}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-[#2c6b63] font-semibold">
          多維同步 {activeDay.resonanceIndex}%
        </span>
      </div>

      {/* Clean 2-Column Interactive Strip: 3 One-Tap Predictions + Live Self-Learning Weights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
        {/* Left: 3 Falsifiable Predictions with 1-Tap Verification */}
        <div className="lg:col-span-8 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111111]">本月 3 條可驗證預測</span>
            <span className="font-mono text-[11px] text-neutral-500">
              點選實測結果，模型即時變準
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {bundle.forecasts.map((fc) => {
              const saved = verifications[fc.id]?.outcome;
              return (
                <div
                  key={fc.id}
                  onClick={() => {
                    setCategory(fc.category);
                    setSelectedIdx(fc.dayOffset);
                  }}
                  className="rounded-2xl border border-black/10 bg-[#fafaf8] hover:border-black/25 p-3.5 flex flex-col justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10.5px] font-mono">
                      <span className="text-[#2c6b63] font-semibold">{fc.categoryLabel}</span>
                      <span className="text-[#111111] font-bold">{fc.probabilityPct}%</span>
                    </div>
                    <div className="text-[11px] font-mono text-neutral-500">{fc.dateLabel}</div>
                    <p className="text-xs text-[#111111] leading-relaxed font-medium">
                      {fc.statement}
                    </p>
                  </div>

                  <div
                    className="grid grid-cols-3 gap-1 pt-2 border-t border-black/8"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {(
                      [
                        { id: "hit", label: "準" },
                        { id: "partial", label: "偏" },
                        { id: "miss", label: "無" },
                      ] as const
                    ).map((btn) => {
                      const active = saved === btn.id;
                      return (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => handleRecordOutcome(fc.id, btn.id, fc.trackProbs)}
                          className={`rounded-lg py-1 text-[11px] font-semibold border transition-colors cursor-pointer ${
                            active
                              ? "border-[#111111] bg-[#111111] text-white"
                              : "border-black/10 bg-white text-neutral-600 hover:border-black/35 hover:text-[#111111]"
                          }`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Minimal Live Self-Learning Track Weights */}
        <div className="lg:col-span-4 rounded-2xl border border-black/10 bg-[#fafaf8] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                SELF-LEARNING WEIGHTS
              </div>
              <div className="text-sm font-serif-editorial font-bold text-[#111111]">
                目前最準：{bundle.hedge.bestTrack.label}
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-[#2c6b63]">
              準度 {bundle.hedge.overallAccuracyPct}%
            </span>
          </div>

          <div className="space-y-2.5">
            {bundle.hedge.tracks.map((tr) => (
              <div key={tr.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#111111]">{tr.label}</span>
                  <span className="font-mono text-[11px] text-neutral-600">
                    權重 <strong className="text-[#111111]">{tr.weightPct}%</strong>
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-black/8 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${tr.weightPct}%`,
                      backgroundColor:
                        tr.id === bundle.hedge.bestTrack.id ? "#2c6b63" : "#111111",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-neutral-500 pt-1 border-t border-black/8">
            {bundle.hedge.verifiedCount > 0
              ? `已根據你驗證的 ${bundle.hedge.verifiedCount} 筆實測自動調整權重。`
              : "尚未驗證；點擊左側「準 / 偏 / 無」即可開始個人化學習。"}
          </div>
        </div>
      </div>
    </section>
  );
}
