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
const QUICK_QA_STORAGE_KEY = "genshu_forecast_quick_qa_v1";

interface QuickForecastQaState {
  energy?: "high" | "steady" | "tense" | "low";
  focus?: "career" | "relation" | "wealth" | "inner";
  stance?: "push" | "observe" | "guard";
}

const QUICK_QA_ITEMS: Array<{
  key: keyof QuickForecastQaState;
  label: string;
  options: Array<{ id: string; text: string; targetCat?: ForecastCategoryId }>;
}> = [
  {
    key: "energy",
    label: "此刻狀態",
    options: [
      { id: "high", text: "精力充沛", targetCat: "breakthrough" },
      { id: "steady", text: "平穩專注", targetCat: "breakthrough" },
      { id: "tense", text: "略感緊繃", targetCat: "friction" },
      { id: "low", text: "需要充電", targetCat: "recharge" },
    ],
  },
  {
    key: "focus",
    label: "近期焦點",
    options: [
      { id: "career", text: "事業推進" },
      { id: "relation", text: "人際情感" },
      { id: "wealth", text: "財務決策" },
      { id: "inner", text: "內在安定" },
    ],
  },
  {
    key: "stance",
    label: "面對變化",
    options: [
      { id: "push", text: "主動出擊" },
      { id: "observe", text: "觀察後動" },
      { id: "guard", text: "守穩底線" },
    ],
  },
];

const CATEGORY_TABS: Array<{
  id: ForecastCategoryId;
  label: string;
}> = [
  { id: "breakthrough", label: "順風突破" },
  { id: "friction", label: "人際摩擦" },
  { id: "recharge", label: "能量低谷" },
];

function getDayValue(day: ForecastDayPoint, cat: ForecastCategoryId, qa: QuickForecastQaState): number {
  let base =
    cat === "breakthrough"
      ? day.breakthroughPct
      : cat === "friction"
        ? day.frictionPct
        : day.rechargePct;

  // Modulate forecast intensity gently from live 3-second Q&A state
  if (cat === "breakthrough") {
    if (qa.energy === "high") base += 5;
    if (qa.energy === "low") base -= 6;
    if (qa.stance === "push") base += 3;
  } else if (cat === "friction") {
    if (qa.energy === "tense") base += 7;
    if (qa.stance === "guard") base -= 4;
  } else if (cat === "recharge") {
    if (qa.energy === "low") base += 8;
    if (qa.energy === "high") base -= 6;
  }
  return Math.max(8, Math.min(96, Math.round(base)));
}

function getQaFocusSuffix(qa: QuickForecastQaState, cat: ForecastCategoryId): string {
  if (!qa.focus && !qa.stance) return "";
  const focusMap: Record<NonNullable<QuickForecastQaState["focus"]>, string> = {
    career: "事業與提案",
    relation: "重要關係與溝通",
    wealth: "財務與資源配置",
    inner: "身心節奏與專注力",
  };
  const stanceMap: Record<NonNullable<QuickForecastQaState["stance"]>, string> = {
    push: "適合趁順風主動敲定",
    observe: "先觀察半步再出手更穩",
    guard: "守住核心底線不急於加碼",
  };
  const parts: string[] = [];
  if (qa.focus) parts.push(`聚焦「${focusMap[qa.focus]}」`);
  if (qa.stance) parts.push(stanceMap[qa.stance]);
  if (cat === "recharge" && qa.energy === "low") parts.push("優先安排減量與深層休養");
  return parts.length > 0 ? `（${parts.join("・")}）` : "";
}

/**
 * GENSHU Brand Dual-Theme 3D 30-Day Forecast Ribbon Canvas.
 * Dynamically adapts to Yang (Song Ru-Ware Celadon & Xuan Paper) and Yin (Pine-Soot Inkstone).
 * Zero exterior box-shadow; reduced-motion compliant.
 */
function Forecast30DayRibbon3DCanvas({
  timeline,
  category,
  qa,
  selectedIdx,
  onSelectIdx,
  pulseKey,
}: {
  timeline: ForecastDayPoint[];
  category: ForecastCategoryId;
  qa: QuickForecastQaState;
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

      const isYin =
        typeof document !== "undefined" &&
        document.documentElement.classList.contains("theme-ink");

      const celadon = isYin ? "#87bcb2" : "#3c6e67";
      const gold = isYin ? "#d1b582" : "#82602d";
      const cinnabar = isYin ? "#e8847a" : "#b04038";
      const inkRgb = isYin ? "240, 235, 226" : "33, 30, 27";
      const celadonRgb = isYin ? "135, 188, 178" : "60, 110, 103";
      const goldRgb = isYin ? "209, 181, 130" : "130, 96, 45";
      const cinnabarRgb = isYin ? "232, 132, 122" : "176, 64, 56";

      const accentColor =
        category === "breakthrough"
          ? celadon
          : category === "friction"
            ? cinnabar
            : gold;
      const accentRgb =
        category === "breakthrough"
          ? celadonRgb
          : category === "friction"
            ? cinnabarRgb
            : goldRgb;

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

      // Subtle architectural horizon lines
      for (const ratio of [0, 0.5, 1]) {
        const y = baseY - maxH * ratio;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.strokeStyle =
          ratio === 0 ? `rgba(${inkRgb}, 0.20)` : `rgba(${inkRgb}, 0.08)`;
        ctx.setLineDash(ratio === 0.5 ? [3, 4] : []);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const frontPts: Array<{ x: number; y: number; val: number; idx: number }> = [];
      const backPts: Array<{ x: number; y: number }> = [];
      const hits: Array<{ idx: number; x: number }> = [];

      for (let i = 0; i < timeline.length; i++) {
        const t = i / Math.max(1, timeline.length - 1);
        const val = getDayValue(timeline[i], category, qa);
        const waveMicro = prefersReduced ? 0 : Math.sin(phase + i * 0.35) * 2.1;
        const pulseLift = pulseRef.current * 8;
        const x = padL + t * spanW;
        const y = baseY - ((val / 100) * maxH + waveMicro + pulseLift);
        frontPts.push({ x, y, val, idx: i });
        backPts.push({ x: x + depthShiftX, y: y + depthShiftY });
        hits.push({ idx: i, x });
      }
      hitColsRef.current = hits;

      // Back translucent depth ribbon
      ctx.beginPath();
      backPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.lineTo(backPts[backPts.length - 1].x, baseY + depthShiftY);
      ctx.lineTo(backPts[0].x, baseY + depthShiftY);
      ctx.closePath();
      ctx.fillStyle = `rgba(${inkRgb}, ${isYin ? "0.05" : "0.04"})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${inkRgb}, 0.16)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // 3D extruded top glaze plane
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      for (let i = backPts.length - 1; i >= 0; i--) {
        ctx.lineTo(backPts[i].x, backPts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = isYin ? "rgba(37, 34, 29, 0.72)" : "rgba(247, 242, 232, 0.80)";
      ctx.fill();

      // Front curtain fill in brand mineral glaze
      const grad = ctx.createLinearGradient(0, baseY - maxH, 0, baseY);
      grad.addColorStop(0, `rgba(${accentRgb}, ${isYin ? "0.26" : "0.18"})`);
      grad.addColorStop(1, `rgba(${accentRgb}, 0.01)`);
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.lineTo(frontPts[frontPts.length - 1].x, baseY);
      ctx.lineTo(frontPts[0].x, baseY);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Crisp crest spline
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2.1;
      ctx.stroke();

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
          ctx.strokeStyle = isSel ? accentColor : `rgba(${inkRgb}, 0.14)`;
          ctx.lineWidth = isSel ? 1.8 : 0.85;
          ctx.stroke();

          if (i % 5 === 0) {
            ctx.fillStyle = isSel ? accentColor : `rgba(${inkRgb}, 0.55)`;
            ctx.fillText(timeline[i].dateLabel, pt.x, baseY + 8);
          }
        }

        if (isSel) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 8 + pulseRef.current * 10, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${accentRgb}, 0.45)`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.6, 0, Math.PI * 2);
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
  }, [timeline, category, qa, selectedIdx]);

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
    <div className="relative w-full h-[225px] sm:h-[250px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-pointer touch-none"
        aria-label="互動 3D 未來 30 天趨勢預測波浪圖（點擊或拖曳任一天檢視預測）"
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
      <div className="pointer-events-none absolute top-2.5 right-3 text-[10px] font-mono text-[var(--text-muted)]">
        點擊或拖曳日期檢視 30 天預測
      </div>
    </div>
  );
}

/**
 * GENSHU Brand-Unified Next-Gen 3D Forecast Console
 * Combines: 3-Second Interactive Q&A + 30-Day 3D Ribbon + 3 One-Tap Verification Cards + Live System Weights.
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
  const [qa, setQa] = useState<QuickForecastQaState>({});
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(VERIFICATION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredVerificationMap;
        if (parsed && typeof parsed === "object") setVerifications(parsed);
      }
      const rawQa = window.localStorage.getItem(QUICK_QA_STORAGE_KEY);
      if (rawQa) {
        const parsedQa = JSON.parse(rawQa) as QuickForecastQaState;
        if (parsedQa && typeof parsedQa === "object") setQa(parsedQa);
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

  const handleSwitchCategory = (nextCat: ForecastCategoryId) => {
    setCategory(nextCat);
    setSelectedIdx(bundle.peaks[nextCat].dayOffset);
    setPulseKey((k) => k + 1);
  };

  const handleSelectQa = (
    key: keyof QuickForecastQaState,
    val: string,
    targetCat?: ForecastCategoryId
  ) => {
    const next: QuickForecastQaState = { ...qa, [key]: val };
    setQa(next);
    setPulseKey((k) => k + 1);
    if (targetCat) {
      setCategory(targetCat);
      setSelectedIdx(bundle.peaks[targetCat].dayOffset);
    }
    try {
      window.localStorage.setItem(QUICK_QA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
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
  const activeScore = getDayValue(activeDay, category, qa);
  const activeCategoryLabel =
    CATEGORY_TABS.find((c) => c.id === category)?.label ?? "順風突破";
  const qaSuffix = getQaFocusSuffix(qa, category);

  return (
    <section
      aria-label="未來 30 天互動 3D 預測引擎"
      className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 sm:p-6 space-y-5"
    >
      {/* Header + 3 Forecast Mode Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="costar-kicker">30-DAY FORECAST ENGINE · 未來趨勢預測</div>
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)] mt-0.5">
            未來 30 天關鍵窗口與即時校準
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
                    ? "btn-imperial border-transparent"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Second Inline Calibration Q&A — every tap immediately pulses & refines the 3D forecast */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3 sm:p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3">
        {QUICK_QA_ITEMS.map((item) => (
          <div key={item.key} className="space-y-1.5">
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">
              {item.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {item.options.map((opt) => {
                const selected = qa[item.key] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectQa(item.key, opt.id, opt.targetCat)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                      selected
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-[var(--btn-primary-text)] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]/60 hover:text-[var(--text-main)]"
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Brand-Unified Interactive 3D 30-Day Ribbon Canvas */}
      <Forecast30DayRibbon3DCanvas
        timeline={bundle.timeline}
        category={category}
        qa={qa}
        selectedIdx={selectedIdx}
        onSelectIdx={setSelectedIdx}
        pulseKey={pulseKey}
      />

      {/* Crisp Single-Line Personalized Day Forecast Cue */}
      <div className="costar-quote-bar rounded-r-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="space-y-0.5">
          <div className="text-[11px] font-mono text-[var(--text-muted)]">
            {activeDay.dateLabel}（{activeDay.weekdayLabel}）· {activeCategoryLabel}強度{" "}
            <strong className="text-[var(--text-main)]">{activeScore}%</strong>
          </div>
          <p className="font-serif-editorial text-sm font-bold text-[var(--text-main)] leading-relaxed">
            {activeDay.cues[category]}
            {qaSuffix && (
              <span className="font-normal text-xs text-[var(--text-secondary)] ml-1">
                {qaSuffix}
              </span>
            )}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-[var(--accent-brand)] font-semibold">
          多維同步 {activeDay.resonanceIndex}%
        </span>
      </div>

      {/* Streamlined 2-Column Strip: 3 One-Tap Predictions + Live Self-Learning Weights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-main)]">本月 3 條可驗證預測</span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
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
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)]/60 p-3.5 flex flex-col justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10.5px] font-mono">
                      <span className="text-[var(--accent-brand)] font-semibold">
                        {fc.categoryLabel}
                      </span>
                      <span className="text-[var(--text-main)] font-bold">
                        {fc.probabilityPct}%
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-muted)]">
                      {fc.dateLabel}
                    </div>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed font-medium">
                      {fc.statement}
                    </p>
                  </div>

                  <div
                    className="grid grid-cols-3 gap-1 pt-2 border-t border-[var(--border-subtle)]"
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
                              ? "btn-imperial border-transparent"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)] hover:text-[var(--text-main)]"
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

        {/* Minimal Self-Learning Weights */}
        <div className="lg:col-span-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                SELF-LEARNING WEIGHTS
              </div>
              <div className="text-sm font-serif-editorial font-bold text-[var(--text-main)]">
                目前最準：{bundle.hedge.bestTrack.label}
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-[var(--accent-brand)]">
              準度 {bundle.hedge.overallAccuracyPct}%
            </span>
          </div>

          <div className="space-y-2.5">
            {bundle.hedge.tracks.map((tr) => (
              <div key={tr.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-main)]">{tr.label}</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    權重 <strong className="text-[var(--text-main)]">{tr.weightPct}%</strong>
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${tr.weightPct}%`,
                      backgroundColor:
                        tr.id === bundle.hedge.bestTrack.id
                          ? "var(--accent-brand)"
                          : "var(--accent-gold)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
            {bundle.hedge.verifiedCount > 0
              ? `已依你驗證的 ${bundle.hedge.verifiedCount} 筆實測自動調整權重。`
              : "點選左側「準 / 偏 / 無」即可開始個人化學習。"}
          </div>
        </div>
      </div>
    </section>
  );
}
