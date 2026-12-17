"use client";

import React, { useEffect, useRef, useState } from "react";
import { Compass, Orbit, Sparkles, TrendingUp } from "lucide-react";
import { BEHAVIOR_AXES, type AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";

interface LivingChart3DObservatoryHeroProps {
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  confidencePct: number;
  consensusScore: number;
  precisionGainPct: number;
  answeredPsychCount: number;
  totalPsychCount: number;
  archetypeHeadline: string;
  statusLabel: string;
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
 * Pure White Architectural 3D Porcelain Astrolabe & Future Forecast Polyhedron.
 * Crisp graphite hairlines, alabaster faceted sculpture, celadon/gold forecast peaks.
 * Zero exterior box-shadow; 60fps Canvas 3D projection.
 */
function PureWhiteForecastAstrolabe3D({
  priorVector,
  posteriorVector,
  pulseTick,
}: {
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  pulseTick: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number; rotX: number; rotY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.36,
    rotY: 0.42,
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

    const nodes = Array.from({ length: 36 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 36);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.24 + (i % 4) * 0.14;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.sin(theta),
        size: 1.0 + (i % 3) * 0.45,
      };
    });

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(240, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        time += 0.007;
        if (!dragRef.current.active) {
          dragRef.current.rotY += 0.004;
        }
      }
      if (pulseRef.current > 0.01) {
        pulseRef.current *= 0.94;
      } else {
        pulseRef.current = 0;
      }

      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.31;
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

      // Soft porcelain alabaster studio lighting halo
      const halo = ctx.createRadialGradient(cx, cy, 6, cx, cy, scale * 1.65);
      halo.addColorStop(0, `rgba(44, 107, 99, ${(0.08 + pulseRef.current * 0.08).toFixed(3)})`);
      halo.addColorStop(0.55, "rgba(17, 17, 17, 0.025)");
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // 3 Architectural White-Porcelain Orbital Rings
      const drawRing = (radius: number, tiltX: number, tiltZ: number, color: string, spin: number, dashed = false) => {
        ctx.beginPath();
        ctx.setLineDash(dashed ? [3, 5] : []);
        const steps = 64;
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
        ctx.lineWidth = dashed ? 0.9 : 1.2;
        ctx.stroke();
        ctx.setLineDash([]);
      };

      drawRing(1.34, 1.15, 0.25, "rgba(154, 116, 50, 0.38)", time * 0.4, false);
      drawRing(1.16, 0.52, -0.78, "rgba(17, 17, 17, 0.24)", -time * 0.6, false);
      drawRing(1.48, 1.48, 0.92, "rgba(44, 107, 99, 0.28)", time * 0.22, true);

      // Floating architectural micro-dots
      for (const s of nodes) {
        const sp = project(rotate3D(s, time * 0.1, -time * 0.15));
        const alpha = Math.max(0.12, Math.min(0.45, (sp.depth - 0.55) * 0.8));
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, s.size * sp.depth, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(17, 17, 17, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // Baseline (Champagne Gold Dashed) vs. Future Forecast Crystal (Porcelain White & Celadon)
      const priorPts = BEHAVIOR_AXES.map((ax, i) => {
        const mag = 0.34 + (priorVector[ax.id] / 100) * 0.72;
        return project({
          x: axisDirs[i].x * mag,
          y: axisDirs[i].y * mag,
          z: axisDirs[i].z * mag,
        });
      });

      const postPts = BEHAVIOR_AXES.map((ax, i) => {
        const boost = 1 + pulseRef.current * 0.1;
        const mag = (0.36 + (posteriorVector[ax.id] / 100) * 0.76) * boost;
        return project({
          x: axisDirs[i].x * mag,
          y: axisDirs[i].y * mag,
          z: axisDirs[i].z * mag,
        });
      });

      // Baseline wireframe
      ctx.beginPath();
      ctx.setLineDash([3, 4]);
      for (const [u, v] of edges) {
        ctx.moveTo(priorPts[u].x, priorPts[u].y);
        ctx.lineTo(priorPts[v].x, priorPts[v].y);
      }
      ctx.strokeStyle = "rgba(154, 116, 50, 0.55)";
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.setLineDash([]);

      // Sculpted Pure-White Frosted Porcelain 3D Facets (Painter's algorithm)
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
        // Pure white porcelain shading: front facets luminous alabaster, rear facets soft celadon-mist
        const tint = Math.max(0.05, Math.min(0.18, 0.11 - z * 0.06));
        ctx.fillStyle = z < 0 ? `rgba(255, 255, 255, 0.72)` : `rgba(44, 107, 99, ${tint.toFixed(2)})`;
        ctx.fill();
      }

      // Crisp architectural ink & celadon crystal edges
      ctx.beginPath();
      for (const [u, v] of edges) {
        ctx.moveTo(postPts[u].x, postPts[u].y);
        ctx.lineTo(postPts[v].x, postPts[v].y);
      }
      ctx.strokeStyle = "rgba(17, 17, 17, 0.72)";
      ctx.lineWidth = 1.35;
      ctx.stroke();

      // Axis vertices & stark editorial ink labels
      ctx.font = "600 10.5px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < BEHAVIOR_AXES.length; i++) {
        const pt = postPts[i];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.8 * pt.depth, 0, Math.PI * 2);
        ctx.fillStyle = "#2c6b63";
        ctx.fill();

        const labelPt = project({
          x: axisDirs[i].x * 1.24,
          y: axisDirs[i].y * 1.24,
          z: axisDirs[i].z * 1.24,
        });
        ctx.fillStyle = "#111111";
        ctx.fillText(BEHAVIOR_AXES[i].label.slice(0, 2), labelPt.x, labelPt.y);
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => window.cancelAnimationFrame(rafId);
  }, [priorVector, posteriorVector]);

  return (
    <div className="relative w-full h-[250px] sm:h-[290px] select-none touch-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="純白 3D 未來趨勢預兆儀（可拖曳旋轉檢視六維預測晶體）"
        onPointerDown={(e) => {
          dragRef.current.active = true;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          dragRef.current.rotY += dx * 0.01;
          dragRef.current.rotX = Math.max(-1.2, Math.min(1.2, dragRef.current.rotX + dy * 0.01));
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
      <div className="pointer-events-none absolute bottom-1.5 inset-x-0 flex items-center justify-center gap-4 text-[10px] font-mono tracking-[0.12em] text-neutral-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9a7432]" />
          天生底色基準
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2c6b63]" />
          未來趨勢 3D 晶體（拖曳旋轉）
        </span>
      </div>
    </div>
  );
}

export function LivingChart3DObservatoryHero({
  priorVector,
  posteriorVector,
  confidencePct,
  consensusScore,
  precisionGainPct,
  answeredPsychCount,
  totalPsychCount,
  archetypeHeadline,
  statusLabel,
  onJumpToPsychSuite,
  onJumpToPulse,
}: LivingChart3DObservatoryHeroProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    setPulseTick((t) => t + 1);
  }, [answeredPsychCount, confidencePct]);

  return (
    <section
      className="relative overflow-hidden rounded-3xl border border-black/12 bg-white text-[#111111]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -ny * 3.5, ry: nx * 4.5 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      {/* Ultra-fine pure-white architectural coordinate grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17, 17, 17, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.045) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Pure White Editorial Forecast Command */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono tracking-[0.18em] uppercase">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#f7f7f5] px-3 py-0.5 text-[#111111] font-semibold">
              <Orbit className="h-3.5 w-3.5 text-[#2c6b63]" />
              <span>FUTURE FORECAST LAB</span>
            </span>
            <span className="rounded-full border border-[#2c6b63]/25 bg-[#2c6b63]/[0.06] px-2.5 py-0.5 text-[#2c6b63] font-semibold">
              {statusLabel}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif-editorial text-2xl sm:text-4xl font-bold tracking-[-0.01em] leading-tight text-[#111111]">
              未來趨勢預測室
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-xl">
              以純白立體星象晶體預覽你接下來 7 日精力起伏、關鍵抉擇結果與十年順逆轉折。回答直覺小測驗與每日驗證，預測會隨你的真實狀態持續更準。
            </p>
          </div>

          {/* Editorial Forecast Mirror Strip */}
          <div className="rounded-2xl border border-black/10 bg-[#fafaf8] px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#9a7432] font-semibold">
                CURRENT FORECAST SIGNATURE · 當下趨勢判讀
              </div>
              <div className="text-xs sm:text-sm font-serif-editorial font-bold text-[#111111] truncate mt-0.5">
                {archetypeHeadline}
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-neutral-600">
              校準 {answeredPsychCount}/{totalPsychCount}
            </span>
          </div>

          {/* Pure-White 3D Perspective Forecast KPI Row */}
          <div
            className="grid grid-cols-3 gap-2.5 transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(960px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="rounded-2xl border border-black/10 bg-white/95 p-3 sm:p-3.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500">
                預測信心度
              </div>
              <div className="text-lg sm:text-2xl font-mono font-bold text-[#111111] mt-1">
                {confidencePct}%
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/95 p-3 sm:p-3.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500">
                趨勢共識
              </div>
              <div className="text-lg sm:text-2xl font-mono font-bold text-[#2c6b63] mt-1">
                {consensusScore}
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/95 p-3 sm:p-3.5">
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500">
                準度加成
              </div>
              <div className="text-lg sm:text-2xl font-mono font-bold text-[#9a7432] mt-1">
                +{precisionGainPct}%
              </div>
            </div>
          </div>

          {/* Crisp Monochrome + Celadon Action Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onJumpToPsychSuite}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] hover:bg-[#2c6b63] text-white font-semibold px-4 py-2 text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>做 1 分鐘測驗提升預測準度</span>
            </button>
            <button
              type="button"
              onClick={onJumpToPulse}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/18 bg-white hover:bg-[#f5f5f2] text-[#111111] font-medium px-4 py-2 text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <TrendingUp className="h-3.5 w-3.5 text-[#2c6b63]" />
              <span>今日預測驗證打卡</span>
            </button>
            <span className="inline-flex items-center gap-1 text-[11px] text-neutral-500">
              <Compass className="h-3.5 w-3.5 text-[#9a7432]" />
              純白 3D 互動預測儀
            </span>
          </div>
        </div>

        {/* Right: Pure White Porcelain 3D Astrolabe Stage */}
        <div className="lg:col-span-5 rounded-3xl border border-black/10 bg-[#fbfbfa] p-2">
          <PureWhiteForecastAstrolabe3D
            priorVector={priorVector}
            posteriorVector={posteriorVector}
            pulseTick={pulseTick}
          />
        </div>
      </div>
    </section>
  );
}
