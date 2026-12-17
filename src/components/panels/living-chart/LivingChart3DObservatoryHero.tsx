"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Compass, Orbit, Sparkles } from "lucide-react";
import { BEHAVIOR_AXES, type AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import type { UnifiedLabTab } from "@/components/panels/LivingChartWorkspaceNav";

interface LivingChart3DObservatoryHeroProps {
  activeTab: UnifiedLabTab;
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  confidencePct: number;
  consensusScore: number;
  precisionGainPct: number;
  answeredPsychCount: number;
  totalPsychCount: number;
  todayPulseDone: boolean;
  archetypeHeadline: string;
  statusLabel: string;
  pulseSignal?: number;
  onSelectTab: (tab: UnifiedLabTab) => void;
  onJumpToPsychSuite: () => void;
  onJumpToPulse: () => void;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotate3D(p: Vec3, rx: number, ry: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Compact GENSHU Brand Dual-Theme Interactive 3D Forecast Astrolabe.
 * Responds to pointer hover tilt, drag-to-spin, and live calibration pulse waves.
 */
function BrandForecastAstrolabe3D({
  priorVector,
  posteriorVector,
  pulseTick,
}: {
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  pulseTick: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.34,
    rotY: 0.42,
    velY: 0,
  });
  const pulseRef = useRef(0);

  useEffect(() => {
    if (pulseTick > 0) pulseRef.current = 1;
  }, [pulseTick]);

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
    let time = 0;

    const axisDirs: Vec3[] = [
      { x: 0, y: -1, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: -1, y: 0, z: 0 },
      { x: 0, y: 0, z: -1 },
      { x: 0, y: 1, z: 0 },
    ];

    const edges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    const nodes = Array.from({ length: 24 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 24);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.24 + (i % 3) * 0.14;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.sin(theta),
        size: 1.0 + (i % 3) * 0.4,
      };
    });

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(160, rect.width);
      const h = Math.max(150, rect.height);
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
      const celadonRgb = isYin ? "135, 188, 178" : "60, 110, 103";
      const goldRgb = isYin ? "209, 181, 130" : "130, 96, 45";
      const inkRgb = isYin ? "240, 235, 226" : "33, 30, 27";

      if (!prefersReduced) {
        time += 0.008;
        if (!dragRef.current.active) {
          dragRef.current.rotY += 0.0046 + dragRef.current.velY;
          dragRef.current.velY *= 0.94;
        }
      }
      if (pulseRef.current > 0.01) {
        pulseRef.current *= 0.93;
      } else {
        pulseRef.current = 0;
      }

      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.34;
      const fov = 3.8;

      const project = (p: Vec3) => {
        const r = rotate3D(p, dragRef.current.rotX, dragRef.current.rotY);
        const depth = fov / (fov + r.z);
        return {
          x: cx + r.x * scale * depth,
          y: cy + r.y * scale * depth,
          z: r.z,
          depth,
        };
      };

      // Mineral radial aura
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.6);
      halo.addColorStop(0, `rgba(${celadonRgb}, ${(isYin ? 0.18 : 0.12) + pulseRef.current * 0.14})`);
      halo.addColorStop(0.6, `rgba(${goldRgb}, 0.04)`);
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Expanding pulse ring when calibrated
      if (pulseRef.current > 0.02) {
        const ringR = scale * (0.7 + (1 - pulseRef.current) * 0.95);
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${celadonRgb}, ${(pulseRef.current * 0.55).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      const drawRing = (radius: number, tiltX: number, tiltZ: number, color: string, spin: number, dashed = false) => {
        ctx.beginPath();
        ctx.setLineDash(dashed ? [3, 4] : []);
        const steps = 56;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2 + spin;
          const x = Math.cos(a) * radius;
          const y = Math.sin(a) * radius;
          const y1 = y * Math.cos(tiltX);
          const z1 = y * Math.sin(tiltX);
          const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
          const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
          const pt = project({ x: x2, y: y2, z: z1 });
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 0.85 : 1.15;
        ctx.stroke();
        ctx.setLineDash([]);
      };

      drawRing(1.32, 1.15, 0.25, `rgba(${goldRgb}, 0.48)`, time * 0.42, false);
      drawRing(1.14, 0.52, -0.78, `rgba(${inkRgb}, 0.24)`, -time * 0.58, false);
      drawRing(1.44, 1.48, 0.92, `rgba(${celadonRgb}, 0.36)`, time * 0.24, true);

      for (const s of nodes) {
        const sp = project(rotate3D(s, time * 0.1, -time * 0.15));
        const alpha = Math.max(0.14, Math.min(0.52, (sp.depth - 0.55) * 0.9));
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, s.size * sp.depth, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${inkRgb}, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      const priorPts = BEHAVIOR_AXES.map((ax, i) => {
        const mag = 0.34 + (priorVector[ax.id] / 100) * 0.72;
        return project({
          x: axisDirs[i].x * mag,
          y: axisDirs[i].y * mag,
          z: axisDirs[i].z * mag,
        });
      });

      const postPts = BEHAVIOR_AXES.map((ax, i) => {
        const boost = 1 + pulseRef.current * 0.12;
        const mag = (0.36 + (posteriorVector[ax.id] / 100) * 0.76) * boost;
        return project({
          x: axisDirs[i].x * mag,
          y: axisDirs[i].y * mag,
          z: axisDirs[i].z * mag,
        });
      });

      // Baseline wireframe
      ctx.beginPath();
      ctx.setLineDash([2, 3]);
      for (const [u, v] of edges) {
        ctx.moveTo(priorPts[u].x, priorPts[u].y);
        ctx.lineTo(priorPts[v].x, priorPts[v].y);
      }
      ctx.strokeStyle = `rgba(${goldRgb}, 0.58)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Translucent celadon-glaze 3D facets
      const faces: [number, number, number][] = [
        [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
        [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1],
      ];
      const sortedFaces = faces
        .map((f) => ({
          f,
          z: (postPts[f[0]].z + postPts[f[1]].z + postPts[f[2]].z) / 3,
        }))
        .sort((a, b) => b.z - a.z);

      for (const { f, z } of sortedFaces) {
        ctx.beginPath();
        ctx.moveTo(postPts[f[0]].x, postPts[f[0]].y);
        ctx.lineTo(postPts[f[1]].x, postPts[f[1]].y);
        ctx.lineTo(postPts[f[2]].x, postPts[f[2]].y);
        ctx.closePath();
        const tint = Math.max(0.06, Math.min(0.24, 0.15 - z * 0.06));
        ctx.fillStyle = `rgba(${celadonRgb}, ${tint.toFixed(2)})`;
        ctx.fill();
      }

      // Crisp crystal edges
      ctx.beginPath();
      for (const [u, v] of edges) {
        ctx.moveTo(postPts[u].x, postPts[u].y);
        ctx.lineTo(postPts[v].x, postPts[v].y);
      }
      ctx.strokeStyle = celadon;
      ctx.lineWidth = 1.45;
      ctx.stroke();

      for (let i = 0; i < BEHAVIOR_AXES.length; i++) {
        const pt = postPts[i];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2 * pt.depth, 0, Math.PI * 2);
        ctx.fillStyle = celadon;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => window.cancelAnimationFrame(rafId);
  }, [priorVector, posteriorVector]);

  return (
    <div className="relative w-full h-[155px] sm:h-[175px] select-none touch-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="互動式 3D 活盤預測晶體（可拖曳旋轉）"
        onPointerDown={(e) => {
          dragRef.current.active = true;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          dragRef.current.rotY += dx * 0.012;
          dragRef.current.velY = dx * 0.0025;
          dragRef.current.rotX = Math.max(-1.15, Math.min(1.15, dragRef.current.rotX + dy * 0.01));
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      />
      <div className="pointer-events-none absolute bottom-1 inset-x-0 text-center text-[10px] font-mono text-[var(--text-muted)]">
        拖曳旋轉 3D 活盤晶體
      </div>
    </div>
  );
}

const JOURNEY_STEPS: Array<{
  tab: UnifiedLabTab;
  code: string;
  label: string;
}> = [
  { tab: "radar", code: "01", label: "看 30 天預測" },
  { tab: "pulse", code: "02", label: "15 秒驗證" },
  { tab: "checkup", code: "03", label: "3D 準度校準" },
  { tab: "explore", code: "04", label: "路線模擬" },
];

export function LivingChart3DObservatoryHero({
  activeTab,
  priorVector,
  posteriorVector,
  confidencePct,
  consensusScore: _consensusScore,
  precisionGainPct,
  answeredPsychCount,
  totalPsychCount,
  todayPulseDone,
  archetypeHeadline,
  statusLabel,
  pulseSignal = 0,
  onSelectTab,
  onJumpToPsychSuite,
  onJumpToPulse,
}: LivingChart3DObservatoryHeroProps) {
  const [localPulse, setLocalPulse] = useState(0);
  const effectivePulse = localPulse + pulseSignal;
  const effectivePrecision = Math.min(99, confidencePct + precisionGainPct);

  // On secondary tabs (02/03/04/landing/theory), collapse to a crisp 1-line telemetry bar
  // so users immediately interact with the active module above the fold.
  if (activeTab !== "radar") {
    const activeLabel =
      JOURNEY_STEPS.find((s) => s.tab === activeTab)?.label ??
      (activeTab === "theory" ? "演算法白皮書" : "實驗室總覽");
    return (
      <section
        aria-label="活盤預測精準度狀態列"
        className="relative z-10 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-brand)]">
            <Orbit className="h-3 w-3" />
            <span>{activeLabel}</span>
          </span>
          <span className="text-xs font-serif-editorial font-bold text-[var(--text-main)] truncate">
            {archetypeHeadline}
          </span>
          <span className="text-[11px] font-mono text-[var(--text-muted)] hidden sm:inline">
            · 預測準度 <strong className="text-[var(--text-main)]">{effectivePrecision}%</strong>
            {precisionGainPct > 0 ? ` (+${precisionGainPct}%)` : ""}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab("radar")}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3 py-1 text-[11px] font-semibold text-[var(--text-main)] transition-colors cursor-pointer shrink-0"
        >
          <span>返回 01 · 3D 預測主舞台</span>
          <ArrowRight className="h-3 w-3 text-[var(--accent-brand)]" />
        </button>
      </section>
    );
  }

  // Smart next-step recommendation
  const nextRecommendation = !todayPulseDone
    ? { label: "完成今日 15 秒驗證", action: onJumpToPulse }
    : answeredPsychCount < Math.min(6, totalPsychCount)
      ? { label: "作答 3D 心理星圖提升準度", action: onJumpToPsychSuite }
      : { label: "進入 04 · 路線模擬", action: () => onSelectTab("explore") };

  return (
    <section
      aria-label="活盤預測引擎指揮台"
      className="relative z-10 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-4 sm:px-6 sm:py-5"
    >
      <div className="lab-holo-beam absolute inset-x-0 top-0 pointer-events-none" aria-hidden="true" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Left: Compact Command Identity + 4-Step Predictive Loop Rail */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-2.5 py-0.5 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[var(--accent-brand)] font-semibold">
              <Orbit className="h-3 w-3" />
              GENSHU PREDICTIVE ENGINE
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-2.5 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)]">
              <Sparkles className="h-3 w-3 text-[var(--accent-gold)]" />
              {statusLabel}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent-brand)] font-semibold">
              實測準度 {effectivePrecision}%
              {precisionGainPct > 0 && (
                <span className="text-[var(--accent-gold)] ml-1">+{precisionGainPct}%</span>
              )}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)] leading-snug">
              {archetypeHeadline}
            </h1>
            <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
              先看 30 天 3D 預測窗口，再用 3 秒直覺問答與實測反饋讓演算法持續對齊你的真實節奏。
            </p>
          </div>

          {/* Interactive 4-Step Guided Predictive Loop */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {JOURNEY_STEPS.map((step) => {
              const isCurrent = step.tab === activeTab;
              const isDone =
                (step.tab === "pulse" && todayPulseDone) ||
                (step.tab === "checkup" && answeredPsychCount >= 6);
              return (
                <button
                  key={step.tab}
                  type="button"
                  onClick={() => {
                    setLocalPulse((p) => p + 1);
                    onSelectTab(step.tab);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    isCurrent
                      ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]/60 hover:text-[var(--text-main)]"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-3 w-3 text-[var(--accent-brand)] shrink-0" />
                  ) : (
                    <span className="font-mono text-[10px] opacity-75">{step.code}</span>
                  )}
                  <span>{step.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setLocalPulse((p) => p + 1);
                nextRecommendation.action();
              }}
              className="btn-imperial inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ml-auto"
            >
              <Compass className="h-3 w-3" />
              <span>{nextRecommendation.label}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Right: Compact Interactive 3D Astrolabe Orb */}
        <div className="lg:col-span-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] px-2 py-1">
          <BrandForecastAstrolabe3D
            priorVector={priorVector}
            posteriorVector={posteriorVector}
            pulseTick={effectivePulse}
          />
        </div>
      </div>
    </section>
  );
}
