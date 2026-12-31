"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Compass, Orbit, Sparkles } from "lucide-react";
import { BEHAVIOR_AXES, type AxisVector } from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import type { UnifiedLabTab } from "@/components/panels/LivingChartWorkspaceNav";
import { SongCornerMarks, SongFolioRunningLine } from "@/components/common/EditorialPrimitives";

interface LivingChart3DObservatoryHeroProps {
  activeTab: UnifiedLabTab;
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  confidencePct: number;
  consensusScore: number;
  precisionGainPct: number;
  answeredPsychCount: number;
  totalPsychCount: number;
  checkinCount?: number;
  todayPulseDone: boolean;
  archetypeHeadline: string;
  protagonistBadge?: string;
  statusLabel: string;
  pulseSignal?: number;
  onSelectTab: (tab: UnifiedLabTab) => void;
  onJumpToPsychSuite: () => void;
  onJumpToPulse: () => void;
  onJumpToLedger?: () => void;
  onOpenOnboarding?: () => void;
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

    let w = 220;
    let h = 165;
    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(160, rect.width);
      h = Math.max(150, rect.height);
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

      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.6);
      halo.addColorStop(0, `rgba(${celadonRgb}, ${(isYin ? 0.18 : 0.12) + pulseRef.current * 0.14})`);
      halo.addColorStop(0.6, `rgba(${goldRgb}, 0.04)`);
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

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
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", syncSize);
    };
  }, [priorVector, posteriorVector]);

  return (
    <div className="relative w-full h-[155px] sm:h-[175px] select-none touch-pan-y">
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
      <div className="pointer-events-none absolute bottom-1 inset-x-0 text-center text-[11.5px] font-mono text-[var(--text-muted)]">
        拖曳旋轉 3D 活盤晶體
      </div>
    </div>
  );
}

const TAB_TITLES: Record<UnifiedLabTab, string> = {
  radar: "01 · 未來趨勢",
  pulse: "02 · 每日紀錄",
  checkup: "03 · 自我校準",
  explore: "04 · 決策路線",
  theory: "活盤運作原理",
  landing: "活盤功能總覽",
};

export function LivingChart3DObservatoryHero({
  activeTab,
  priorVector,
  posteriorVector,
  confidencePct,
  consensusScore: _consensusScore,
  precisionGainPct,
  answeredPsychCount,
  totalPsychCount,
  checkinCount = 0,
  todayPulseDone,
  archetypeHeadline,
  protagonistBadge,
  statusLabel,
  pulseSignal = 0,
  onSelectTab,
  onJumpToPsychSuite,
  onJumpToPulse,
  onJumpToLedger,
  onOpenOnboarding,
}: LivingChart3DObservatoryHeroProps) {
  const [localPulse, setLocalPulse] = useState(0);
  const effectivePulse = localPulse + pulseSignal;
  const effectivePrecision = Math.min(99, confidencePct + precisionGainPct);

  // On secondary tabs, keep a sleek 1-line telemetry bar so users immediately reach the workspace tools.
  if (activeTab !== "radar") {
    return (
      <section
        aria-label="活盤預測精準度狀態列"
        className="relative z-10 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-2.5 py-0.5 text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
            <Orbit className="h-3 w-3" />
            <span>{TAB_TITLES[activeTab]}</span>
          </span>
          <span className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] truncate">
            {archetypeHeadline}
          </span>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] hidden sm:inline">
            · {(checkinCount ?? 0) > 0 ? <>記分準度 <strong className="text-[var(--text-main)]">{effectivePrecision}%</strong></> : "尚未開始驗證"}
            {precisionGainPct > 0 ? ` (+${precisionGainPct}%)` : ""} · 實測 {checkinCount} 天 · 心測 {answeredPsychCount}/{totalPsychCount} 題
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab("radar")}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer shrink-0 touch-manipulation"
        >
          <span>返回 01 · 未來趨勢</span>
          <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
        </button>
      </section>
    );
  }

  const nextRecommendation = !todayPulseDone
    ? { label: "今日 15 秒打卡", action: onJumpToPulse }
    : answeredPsychCount < Math.min(6, totalPsychCount)
      ? { label: "答幾題心測，讓活盤更懂你", action: onJumpToPsychSuite }
      : { label: "進入 04 · 決策路線", action: () => onSelectTab("explore") };

  return (
    <section
      aria-label="活盤預測引擎指揮台"
      className="relative z-10 overflow-hidden archival-corner-frame rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-4 sm:px-6 sm:py-5"
    >
      <SongCornerMarks size="sm" />
      <div className="lab-holo-beam absolute inset-x-0 top-0 pointer-events-none" aria-hidden="true" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-center">
        {/* Left: Calm Editorial Identity + Interactive Telemetry + Single Primary CTA */}
        <div className="lg:col-span-8 space-y-3">
          <SongFolioRunningLine label="卷四・活盤實驗室" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] px-2.5 py-0.5 text-[length:var(--type-meta)] tracking-[0.12em] text-[var(--accent-brand)] font-semibold">
              <Orbit className="h-3 w-3" />
              玄樞活盤
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-2.5 py-0.5 text-[length:var(--type-meta)] font-medium text-[var(--text-secondary)]">
              <Sparkles className="h-3 w-3 text-[var(--accent-gold)]" />
              {statusLabel}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)] leading-snug">
              {archetypeHeadline}
            </h1>
            {protagonistBadge && (
              <div className="text-xs font-medium tracking-wide text-[var(--accent-brand)]">
                本命底盤：{protagonistBadge}
              </div>
            )}
            <p className="text-[13.5px] sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              以十脈命盤為起點，透過每日 15 秒真實體感驗證與 52 題情境校準，讓未來 30 天節律與決策建議越用越貼近你。
            </p>
          </div>

          {/* 3-Metric Interactive Telemetry Strip — Each Card Navigates Directly */}
          <div className="grid grid-cols-3 gap-2 max-w-xl">
            <button
              type="button"
              onClick={() => (onJumpToLedger ? onJumpToLedger() : onJumpToPulse())}
              className="text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3 py-2 min-h-[58px] transition-colors cursor-pointer touch-manipulation"
            >
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">預測記分本</div>
              <div className="font-mono text-sm sm:text-base font-bold text-[var(--accent-brand)] mt-0.5 tabular-nums truncate">
                {(checkinCount ?? 0) > 0 ? `${effectivePrecision}%` : "待驗證"}
                {(checkinCount ?? 0) > 0 && precisionGainPct > 0 && (
                  <span className="text-[length:var(--type-meta)] text-[var(--accent-gold)] ml-1">+{precisionGainPct}%</span>
                )}
              </div>
            </button>
            <button
              type="button"
              onClick={onJumpToPulse}
              className="text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3 py-2 min-h-[58px] transition-colors cursor-pointer touch-manipulation"
            >
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">累積實測</div>
              <div className="font-mono text-sm sm:text-base font-bold text-[var(--text-main)] mt-0.5 tabular-nums">
                {checkinCount} <span className="text-[length:var(--type-meta)] font-normal text-[var(--text-muted)]">天</span>
              </div>
            </button>
            <button
              type="button"
              onClick={onJumpToPsychSuite}
              className="text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3 py-2 min-h-[58px] transition-colors cursor-pointer touch-manipulation"
            >
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">心理校準</div>
              <div className="font-mono text-sm sm:text-base font-bold text-[var(--text-main)] mt-0.5 tabular-nums">
                {answeredPsychCount}
                <span className="text-[length:var(--type-meta)] font-normal text-[var(--text-muted)]">/{totalPsychCount}</span>
              </div>
            </button>
          </div>

          {/* Focused Primary Action + Quiet Secondary Trigger */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => {
                setLocalPulse((p) => p + 1);
                nextRecommendation.action();
              }}
              className="btn-imperial inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer touch-manipulation"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{nextRecommendation.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            {onOpenOnboarding && (
              <button
                type="button"
                onClick={onOpenOnboarding}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer touch-manipulation"
              >
                <span>30 秒上手導覽</span>
              </button>
            )}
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
