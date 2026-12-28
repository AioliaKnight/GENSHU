"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Eye, HelpCircle, Info, Layers, Sparkles } from "lucide-react";
import { getTransitTensionProfile } from "@/lib/data/siteWideLexiconDB";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type {
  CosinorRhythmResult,
  BayesianLivingChartResult,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import {
  buildPredictiveForecastBundle,
  FORECAST_ENGINE_VERSION,
  type ForecastCategoryId,
  type ForecastDayPoint,
  type StoredVerificationMap,
  type VerificationOutcome,
} from "@/lib/engines/living-chart/predictiveForecastEngine";
import {
  MOOD_WEATHER_STORAGE_KEY,
  MOOD_WEATHER_UPDATED_EVENT,
  type MoodWeatherEntry,
} from "@/lib/engines/living-chart/dailyEmaPulseEngine";

// 紫微流日＋心情天氣版：舊版紀錄歸零重記，不沿用
const VERIFICATION_STORAGE_KEY = "genshu_forecast_verifications_v2";
const QUICK_QA_STORAGE_KEY = "genshu_forecast_quick_qa_v1";

interface QuickForecastQaState {
  energy?: "high" | "steady" | "tense" | "low";
  focus?: "career" | "relation" | "wealth" | "inner";
  stance?: "push" | "observe" | "guard";
}

type CameraPreset = "perspective" | "orbital";

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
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
  { id: "mood", label: "心情天氣" },
];

function getDayValue(day: ForecastDayPoint, cat: ForecastCategoryId, qa: QuickForecastQaState): number {
  let base =
    cat === "breakthrough"
      ? day.breakthroughPct
      : cat === "friction"
        ? day.frictionPct
        : cat === "mood"
          ? day.moodPct
          : day.rechargePct;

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
 * GENSHU Next-Gen Brand Dual-Theme 3D 30-Day Forecast Ribbon Canvas.
 * Features:
 * - Real-time hover spatial laser reticle & floating HUD readout
 * - 3D camera perspective toggle (立體透視 / 高空軌道) with spring-damped inertia
 * - Dual-ring expanding 3D shockwave + rising mineral sparks on every Q&A or verification tap
 * - Flat matte canvas; reduced-motion compliant.
 */
function Forecast30DayRibbon3DCanvas({
  timeline,
  category,
  qa,
  selectedIdx,
  onSelectIdx,
  pulseKey,
  cameraPreset,
}: {
  timeline: ForecastDayPoint[];
  category: ForecastCategoryId;
  qa: QuickForecastQaState;
  selectedIdx: number;
  onSelectIdx: (idx: number) => void;
  pulseKey: number;
  cameraPreset: CameraPreset;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hitColsRef = useRef<Array<{ idx: number; x: number; y: number }>>([]);
  const hoverIdxRef = useRef<number | null>(null);
  const tiltRef = useRef({
    yaw: 0.16,
    targetYaw: 0.16,
    pitch: 0.34,
    targetPitch: 0.34,
    dragging: false,
    lastX: 0,
  });
  const pulseRef = useRef(0);
  const sparksRef = useRef<SparkParticle[]>([]);

  useEffect(() => {
    tiltRef.current.targetPitch = cameraPreset === "orbital" ? 0.72 : 0.34;
    tiltRef.current.targetYaw = cameraPreset === "orbital" ? 0.32 : 0.16;
  }, [cameraPreset]);

  useEffect(() => {
    if (pulseKey > 0) {
      pulseRef.current = 1;
      const origin = hitColsRef.current[selectedIdx];
      if (origin) {
        const burst: SparkParticle[] = Array.from({ length: 14 }, (_, idx) => {
          const angle = -Math.PI * 0.15 - (idx / 13) * Math.PI * 0.7;
          const speed = 1.1 + (idx % 4) * 0.55;
          return {
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.6,
            life: 1,
            size: 1.5 + (idx % 3) * 0.7,
          };
        });
        sparksRef.current = [...sparksRef.current.slice(-14), ...burst];
      }
    }
  }, [pulseKey, selectedIdx]);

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
    let w = 320;
    let h = 240;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(280, rect.width);
      h = Math.max(230, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    ro?.observe(canvas);
    window.addEventListener("resize", syncSize, { passive: true });

    const render = () => {
      if (document.hidden) {
        if (!prefersReduced) rafId = window.requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      const isYin =
        typeof document !== "undefined" &&
        document.documentElement.classList.contains("theme-ink");

      const celadon = isYin ? "#87bcb2" : "#3c6e67";
      const gold = isYin ? "#dfc79a" : "#82602d";
      const cinnabar = isYin ? "#e8847a" : "#b04038";
      const inkRgb = isYin ? "240, 235, 226" : "33, 30, 27";
      const celadonRgb = isYin ? "135, 188, 178" : "60, 110, 103";
      const goldRgb = isYin ? "209, 181, 130" : "130, 96, 45";
      const cinnabarRgb = isYin ? "232, 132, 122" : "176, 64, 56";
      const surfaceHex = isYin ? "#1b1916" : "#f7f2e8";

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
        phase += 0.015;
      }
      if (!tiltRef.current.dragging) {
        tiltRef.current.yaw += (tiltRef.current.targetYaw - tiltRef.current.yaw) * 0.08;
      }
      tiltRef.current.pitch += (tiltRef.current.targetPitch - tiltRef.current.pitch) * 0.08;

      if (pulseRef.current > 0.008) {
        pulseRef.current *= 0.93;
      } else {
        pulseRef.current = 0;
      }

      const padL = 26;
      const padR = 26;
      const baseY = h * 0.80;
      const maxH = h * 0.54;
      const spanW = w - padL - padR;
      const depthShiftX = Math.sin(tiltRef.current.yaw) * 32;
      const depthShiftY = -Math.sin(tiltRef.current.pitch) * 32;

      // Subtle architectural perspective grid lines
      for (const ratio of [0, 0.5, 1]) {
        const y = baseY - maxH * ratio;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.strokeStyle =
          ratio === 0 ? `rgba(${inkRgb}, 0.22)` : `rgba(${inkRgb}, 0.08)`;
        ctx.setLineDash(ratio === 0.5 ? [3, 4] : []);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const frontPts: Array<{ x: number; y: number; val: number; idx: number }> = [];
      const backPts: Array<{ x: number; y: number }> = [];
      const hits: Array<{ idx: number; x: number; y: number }> = [];

      for (let i = 0; i < timeline.length; i++) {
        const t = i / Math.max(1, timeline.length - 1);
        const val = getDayValue(timeline[i], category, qa);
        const waveMicro = prefersReduced ? 0 : Math.sin(phase + i * 0.35) * 2.2;
        const distFromSel = Math.abs(i - selectedIdx);
        const rippleLift =
          pulseRef.current > 0
            ? pulseRef.current * Math.max(0, 1 - distFromSel * 0.14) * 11
            : 0;
        const x = padL + t * spanW;
        const y = baseY - ((val / 100) * maxH + waveMicro + rippleLift);
        frontPts.push({ x, y, val, idx: i });
        backPts.push({ x: x + depthShiftX, y: y + depthShiftY });
        hits.push({ idx: i, x, y });
      }
      hitColsRef.current = hits;

      // Back translucent depth ribbon
      ctx.beginPath();
      backPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.lineTo(backPts[backPts.length - 1].x, baseY + depthShiftY);
      ctx.lineTo(backPts[0].x, baseY + depthShiftY);
      ctx.closePath();
      ctx.fillStyle = `rgba(${inkRgb}, ${isYin ? "0.06" : "0.04"})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${inkRgb}, 0.18)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // 3D extruded top glaze plane + subtle ribs every 5 days
      ctx.beginPath();
      frontPts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      for (let i = backPts.length - 1; i >= 0; i--) {
        ctx.lineTo(backPts[i].x, backPts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = isYin ? "rgba(37, 34, 29, 0.74)" : "rgba(247, 242, 232, 0.84)";
      ctx.fill();

      for (let i = 0; i < frontPts.length; i += 5) {
        ctx.beginPath();
        ctx.moveTo(frontPts[i].x, frontPts[i].y);
        ctx.lineTo(backPts[i].x, backPts[i].y);
        ctx.strokeStyle = `rgba(${inkRgb}, 0.12)`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Front curtain fill in brand mineral glaze
      const grad = ctx.createLinearGradient(0, baseY - maxH, 0, baseY);
      grad.addColorStop(0, `rgba(${accentRgb}, ${isYin ? "0.30" : "0.20"})`);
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
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.font = "500 10px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      const hoverIdx = hoverIdxRef.current;

      for (let i = 0; i < frontPts.length; i++) {
        const pt = frontPts[i];
        const isSel = i === selectedIdx;
        const isHov = hoverIdx !== null && i === hoverIdx && !isSel;

        if (i % 5 === 0 || isSel || isHov) {
          ctx.beginPath();
          ctx.moveTo(pt.x, baseY);
          ctx.lineTo(pt.x, pt.y);
          ctx.strokeStyle = isSel
            ? accentColor
            : isHov
              ? `rgba(${accentRgb}, 0.55)`
              : `rgba(${inkRgb}, 0.14)`;
          ctx.lineWidth = isSel ? 1.8 : isHov ? 1.2 : 0.85;
          if (isHov) ctx.setLineDash([2, 3]);
          ctx.stroke();
          ctx.setLineDash([]);

          if (i % 5 === 0) {
            ctx.fillStyle = isSel ? accentColor : `rgba(${inkRgb}, 0.55)`;
            ctx.fillText(timeline[i].dateLabel, pt.x, baseY + 8);
          }
        }

        if (isHov) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = surfaceHex;
          ctx.fill();
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        if (isSel) {
          // 3D depth tether line from front crest to back crest
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(backPts[i].x, backPts[i].y);
          ctx.strokeStyle = `rgba(${accentRgb}, 0.58)`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Dual-ring expanding shockwave on pulse
          if (pulseRef.current > 0.02) {
            const outerR = 10 + (1 - pulseRef.current) * 34;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, outerR, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(pulseRef.current * 0.52).toFixed(2)})`;
            ctx.lineWidth = 1.3;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 8 + pulseRef.current * 9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${accentRgb}, 0.48)`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.8, 0, Math.PI * 2);
          ctx.fillStyle = accentColor;
          ctx.fill();
        }
      }

      // Floating Spatial HUD Pill for hovered or selected point
      const hudIdx = hoverIdx !== null ? hoverIdx : selectedIdx;
      const hudPt = frontPts[hudIdx];
      if (hudPt && timeline[hudIdx]) {
        const label = `${timeline[hudIdx].dateLabel} · ${hudPt.val}%`;
        ctx.font = "600 10.5px ui-monospace, SFMono-Regular, monospace";
        const tw = ctx.measureText(label).width + 16;
        const bx = Math.max(padL, Math.min(w - padR - tw, hudPt.x - tw / 2));
        const by = Math.max(10, hudPt.y - 32);

        ctx.beginPath();
        ctx.roundRect(bx, by, tw, 20, 6);
        ctx.fillStyle = surfaceHex;
        ctx.fill();
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = accentColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, bx + tw / 2, by + 10.5);
      }

      // Update & draw rising mineral sparks
      if (sparksRef.current.length > 0 && !prefersReduced) {
        const alive: SparkParticle[] = [];
        for (const sp of sparksRef.current) {
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.03;
          sp.life *= 0.92;
          if (sp.life > 0.05) {
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${accentRgb}, ${(sp.life * 0.85).toFixed(2)})`;
            ctx.fill();
            alive.push(sp);
          }
        }
        sparksRef.current = alive;
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", syncSize);
    };
  }, [timeline, category, qa, selectedIdx]);

  const findNearestIndex = (clientX: number, rect: DOMRect): number => {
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
    return bestIdx;
  };

  return (
    <div className="relative w-full h-[235px] sm:h-[260px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] overflow-hidden select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair touch-pan-y"
        aria-label="互動 3D 未來 30 天趨勢預測波浪圖（滑動預覽、點擊鎖定或拖曳旋轉視角）"
        onPointerDown={(e) => {
          tiltRef.current.dragging = true;
          tiltRef.current.lastX = e.clientX;
          const idx = findNearestIndex(e.clientX, e.currentTarget.getBoundingClientRect());
          hoverIdxRef.current = idx;
          onSelectIdx(idx);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const idx = findNearestIndex(e.clientX, rect);
          hoverIdxRef.current = idx;
          if (!tiltRef.current.dragging) return;
          const dx = e.clientX - tiltRef.current.lastX;
          tiltRef.current.lastX = e.clientX;
          tiltRef.current.yaw = Math.max(-0.55, Math.min(0.55, tiltRef.current.yaw + dx * 0.005));
          tiltRef.current.targetYaw = tiltRef.current.yaw;
          onSelectIdx(idx);
        }}
        onPointerUp={() => {
          tiltRef.current.dragging = false;
        }}
        onPointerLeave={() => {
          tiltRef.current.dragging = false;
          hoverIdxRef.current = null;
        }}
      />
      <div className="pointer-events-none absolute top-2.5 right-3 text-[11.5px] font-mono text-[var(--text-muted)]">
        滑動即時預覽 · 拖曳微調 3D 視角
      </div>
    </div>
  );
}

/**
 * GENSHU Brand-Unified Next-Gen 3D Forecast Console
 * Combines: 3-Second Interactive Q&A + 30-Day Interactive 3D Ribbon + 3 One-Tap Verification Cards + Live Self-Learning Weights.
 */
export function PureWhite3DForecastStage({
  analysis,
  living,
  cosinor,
  onCalibrated,
  onNextStep,
}: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
  cosinor: CosinorRhythmResult;
  onCalibrated?: () => void;
  onNextStep?: () => void;
}) {
  const [category, setCategory] = useState<ForecastCategoryId>("breakthrough");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("perspective");
  const [showPlainGuide, setShowPlainGuide] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number>(3);
  const [verifications, setVerifications] = useState<StoredVerificationMap>({});
  const [moodEntries, setMoodEntries] = useState<MoodWeatherEntry[]>([]);
  const [qa, setQa] = useState<QuickForecastQaState>({});
  const [pulseKey, setPulseKey] = useState(0);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);
  const [weightDeltas, setWeightDeltas] = useState<Record<string, number>>({});
  const prevWeightsRef = useRef<Record<string, number>>({});
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const loadMood = () => {
      try {
        const rawMood = window.localStorage.getItem(MOOD_WEATHER_STORAGE_KEY);
        if (rawMood) {
          const parsedMood = JSON.parse(rawMood) as MoodWeatherEntry[];
          if (Array.isArray(parsedMood)) setMoodEntries(parsedMood);
        }
      } catch {
        // ignore storage errors
      }
    };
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
    loadMood();
    window.addEventListener(MOOD_WEATHER_UPDATED_EVENT, loadMood);
    return () => {
      window.removeEventListener(MOOD_WEATHER_UPDATED_EVENT, loadMood);
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const bundle = useMemo(
    () =>
      buildPredictiveForecastBundle({
        analysis,
        living,
        cosinor,
        verifications,
        moodEntries,
      }),
    [analysis, living, cosinor, verifications, moodEntries]
  );

  useEffect(() => {
    const prev = prevWeightsRef.current;
    if (Object.keys(prev).length > 0) {
      const deltas: Record<string, number> = {};
      for (const tr of bundle.hedge.tracks) {
        const diff = tr.weightPct - (prev[tr.id] ?? tr.weightPct);
        if (diff !== 0) deltas[tr.id] = diff;
      }
      if (Object.keys(deltas).length > 0) {
        setWeightDeltas(deltas);
      }
    }
    const nextSnapshot: Record<string, number> = {};
    for (const tr of bundle.hedge.tracks) {
      nextSnapshot[tr.id] = tr.weightPct;
    }
    prevWeightsRef.current = nextSnapshot;
  }, [bundle.hedge.tracks]);

  const showTransientFeedback = (msg: string) => {
    setFeedbackNotice(msg);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setFeedbackNotice(null);
    }, 2600);
  };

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
    onCalibrated?.();
    showTransientFeedback("已同步至 30 天 3D 預測曲線");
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
    trackProbs: Record<"bazi" | "ziwei" | "astro" | "hd" | "rhythm", number>
  ) => {
    const next: StoredVerificationMap = {
      ...verifications,
      [forecastId]: {
        outcome,
        recordedAt: new Date().toISOString(),
        engineVersion: FORECAST_ENGINE_VERSION,
        trackProbs,
      },
    };
    setVerifications(next);
    setPulseKey((k) => k + 1);
    onCalibrated?.();
    showTransientFeedback("記下了，誰準誰多說一點");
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
  const qaDoneCount = [qa.energy, qa.focus, qa.stance].filter(Boolean).length;

  return (
    <section
      aria-label="未來 30 天互動 3D 預測引擎"
      className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 sm:p-6 space-y-4"
    >
      {/* Header + 3 Forecast Mode Pills + 3D Camera Preset Toggle */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="costar-kicker">30-DAY 3D FORECAST ENGINE</span>
            {feedbackNotice && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-brand)]">
                <Check className="h-3 w-3" />
                {feedbackNotice}
              </span>
            )}
          </div>
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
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

          <button
            type="button"
            onClick={() =>
              setCameraPreset((prev) => (prev === "perspective" ? "orbital" : "perspective"))
            }
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3 py-1.5 text-[length:var(--type-meta)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
            title="切換 3D 觀察視角"
          >
            {cameraPreset === "perspective" ? (
              <>
                <Layers className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
                <span>立體透視</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                <span>高空軌道</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3-Second Inline Calibration Q&A */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3 sm:p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[length:var(--type-meta)]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-main)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            3 秒直覺問答・即時調校 3D 曲線
          </span>
          <span className="font-mono text-[var(--accent-brand)] font-semibold">
            {qaDoneCount} / 3 已校準
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {QUICK_QA_ITEMS.map((item) => (
            <div key={item.key} className="space-y-1.5">
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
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
                      className={`rounded-lg px-2.5 py-1 text-[length:var(--type-meta)] font-medium border transition-colors cursor-pointer ${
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
      </div>

      {/* Brand-Unified Interactive 3D 30-Day Ribbon Canvas */}
      <Forecast30DayRibbon3DCanvas
        timeline={bundle.timeline}
        category={category}
        qa={qa}
        selectedIdx={selectedIdx}
        onSelectIdx={setSelectedIdx}
        pulseKey={pulseKey}
        cameraPreset={cameraPreset}
      />

      {/* Crisp Single-Line Personalized Day Forecast Cue + Plain-Language Term Helper */}
      {(() => {
        const tensionProfile = getTransitTensionProfile(activeDay.transitSeverityLevel);
        return (
          <div className="space-y-2">
            <div className="costar-quote-bar rounded-r-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                  <span>
                    {activeDay.dateLabel}（{activeDay.weekdayLabel}）· {activeCategoryLabel}強度{" "}
                    <strong className="text-[var(--text-main)]">{activeScore}%</strong>
                  </span>
                  <span
                    title="當天的干支時間座標，代表今日外在氣場與你本命盤互動的底色。"
                    className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[length:var(--type-meta)] text-[var(--text-main)] font-semibold"
                  >
                    流日 {activeDay.transitDayGanZhi}
                  </span>
                  {activeDay.transitSeverityLevel >= 2 && (
                    <button
                      type="button"
                      onClick={() => setShowPlainGuide((v) => !v)}
                      title={`${tensionProfile.plainTitle}：${tensionProfile.plainExplain}`}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--wuxing-fire)]/40 bg-[var(--wuxing-fire)]/5 text-[length:var(--type-meta)] font-semibold text-[var(--wuxing-fire)] hover:bg-[var(--wuxing-fire)]/10 transition-colors cursor-pointer"
                    >
                      <Info className="w-3 h-3 shrink-0" />
                      {tensionProfile.badgeLabel}
                    </button>
                  )}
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
              <div className="shrink-0 flex items-center gap-2">
                <span
                  title="八字、紫微、西洋占星與個人實測節律在同一天指向相同趨勢的共識程度。"
                  className="font-mono text-[length:var(--type-meta)] text-[var(--accent-brand)] font-semibold"
                >
                  多維同步 {activeDay.resonanceIndex}%
                </span>
                <button
                  type="button"
                  onClick={() => setShowPlainGuide((v) => !v)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[length:var(--type-meta)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)]/40 transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-3 h-3" />
                  {showPlainGuide ? "收合白話說明" : "白話解說"}
                </button>
              </div>
            </div>

            {showPlainGuide && (
              <div className="reading-well rounded-xl px-4 py-3 border border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-3 gap-3 text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                <div className="space-y-1">
                  <div className="font-semibold text-[var(--text-main)]">
                    {activeDay.transitSeverityLevel >= 2
                      ? `什麼是「${tensionProfile.badgeLabel}」？（${tensionProfile.plainTitle}）`
                      : "今日互動節奏：微幅波動"}
                  </div>
                  <p>
                    {tensionProfile.plainExplain} {tensionProfile.actionHint}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-[var(--text-main)]">
                    什麼是「流日 {activeDay.transitDayGanZhi}」？
                  </div>
                  <p>
                    每天都有一組對應的天干地支，像當日的天氣氣壓。系統會把今日干支和你的本命盤對照，判斷今天適合推進、溝通或留白休養。
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-[var(--text-main)]">
                    什麼是「多維同步 {activeDay.resonanceIndex}%」？
                  </div>
                  <p>
                    代表八字、紫微、星盤與你的日常實測在同一天指向相同訊號的程度；數值越高，表示當天的體感與轉折越容易明顯察覺。
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Streamlined 2-Column Strip: 3 One-Tap Predictions + Live Self-Learning Weights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-main)]">本月 3 條可驗證預測</span>
            <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
              點選實測結果，模型即時自學習
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {bundle.forecasts.map((fc) => {
              const saved = verifications[fc.id]?.outcome;
              const isFocused = fc.category === category && fc.dayOffset === selectedIdx;
              return (
                <div
                  key={fc.id}
                  onClick={() => {
                    setCategory(fc.category);
                    setSelectedIdx(fc.dayOffset);
                    setPulseKey((k) => k + 1);
                  }}
                  className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-colors cursor-pointer ${
                    isFocused
                      ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)]/60"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[var(--accent-brand)] font-semibold">
                        {fc.categoryLabel}
                      </span>
                      <span className="text-[var(--text-main)] font-bold">
                        {fc.probabilityPct}%
                      </span>
                    </div>
                    <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                      {fc.dateLabel}
                    </div>
                    <p className="text-[13px] text-[var(--text-main)] leading-[1.8] font-medium">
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
                          className={`rounded-lg py-1 text-[length:var(--type-meta)] font-semibold border transition-colors cursor-pointer ${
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

        {/* Live Self-Learning Weights with Delta Feedback */}
        <div className="lg:col-span-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                五種看法，誰準誰多說一點
              </div>
              <div className="text-sm font-serif-editorial font-bold text-[var(--text-main)]">
{bundle.hedge.verifiedCount > 0
                  ? `目前最準：${bundle.hedge.bestTrack.label}`
                  : "五種看法一開始一樣重要"}
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-xs font-semibold text-[var(--accent-brand)]">
{bundle.hedge.overallAccuracyPct === null
                  ? "尚未開始驗證"
                  : `準度 ${bundle.hedge.overallAccuracyPct}%`}
              </div>
              {bundle.hedge.verifiedCount >= 5 && (
                <div className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
穩定準度 {bundle.hedge.trimmedAccuracyPct}%
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            {bundle.hedge.tracks.map((tr) => {
              const delta = weightDeltas[tr.id] ?? 0;
              return (
                <div key={tr.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-main)]">{tr.label}</span>
                    <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)] inline-flex items-center gap-1.5">
                      {delta !== 0 && (
                        <span
                          className="font-semibold"
                          style={{
                            color:
                              delta > 0 ? "var(--accent-brand)" : "var(--wuxing-fire)",
                          }}
                        >
                          {delta > 0 ? `+${delta}%` : `${delta}%`}
                        </span>
                      )}
                      <span>
                        權重 <strong className="text-[var(--text-main)]">{tr.weightPct}%</strong>
                      </span>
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
              );
            })}
          </div>

          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 flex-wrap">
            <span>
              {bundle.hedge.verifiedCount > 0
                ? `已依 ${bundle.hedge.verifiedCount} 筆核對調整看法輕重，順風、摩擦、回血分開記分。`
                : "換了真看法，舊分數歸零重記。點左側「準 / 偏 / 無」開始核對。"}
            </span>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              原局沖刑 L{bundle.natalConflictSeverity.maxLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Direct Closed-Loop Handoff to Step 02 */}
      {onNextStep && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
          <span className="text-xs text-[var(--text-secondary)]">
            想讓下週預測曲線更貼近你的現實節奏？
          </span>
          <button
            type="button"
            onClick={onNextStep}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--accent-brand)]/45 bg-[var(--accent-brand-bg)] hover:border-[var(--accent-brand)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-brand)] transition-colors cursor-pointer shrink-0"
          >
            <span>下一步：02 · 每日 15 秒驗證</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
