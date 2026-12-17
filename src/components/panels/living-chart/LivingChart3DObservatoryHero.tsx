"use client";

import React, { useEffect, useRef, useState } from "react";
import { Compass, Orbit, Sparkles, Zap } from "lucide-react";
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
 * Interactive 3D Armillary & 6D Octahedral Resonance Crystal Canvas.
 * Pure Canvas 3D perspective projection (zero WebGL/Three.js bundle overhead, 60fps smooth).
 */
function CelestialArmillary3DCanvas({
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
    rotX: 0.38,
    rotY: 0.45,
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

    let rafId = 0;
    let time = 0;

    // 6-axis octahedral unit directions matching the 6 Living-Chart Behavior Axes
    const axisDirs: Vec3[] = [
      { x: 0, y: -1, z: 0 }, // agency (Top)
      { x: 1, y: 0, z: 0 }, // resilience (Right)
      { x: 0, y: 0, z: 1 }, // riskAppetite (Front)
      { x: -1, y: 0, z: 0 }, // relationalSensitivity (Left)
      { x: 0, y: 0, z: -1 }, // structureDiscipline (Back)
      { x: 0, y: 1, z: 0 }, // creativeDivergence (Bottom)
    ];

    const edges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [5, 1], [5, 2], [5, 3], [5, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
    ];

    // Deterministic ambient orbital particles
    const stars = Array.from({ length: 42 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 42);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.25 + (i % 5) * 0.14;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi),
        z: r * Math.sin(phi) * Math.sin(theta),
        size: 1.0 + (i % 3) * 0.55,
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

      time += 0.008;
      if (!dragRef.current.active) {
        dragRef.current.rotY += 0.0045;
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

      // Subtle core radial aura
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.65);
      aura.addColorStop(0, `rgba(94, 214, 194, ${0.22 + pulseRef.current * 0.18})`);
      aura.addColorStop(0.5, "rgba(60, 110, 103, 0.09)");
      aura.addColorStop(1, "rgba(7, 19, 21, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Draw 3 nested 3D Armillary Celestial Rings
      const drawRing = (radius: number, tiltX: number, tiltZ: number, color: string, spin: number, dashed = false) => {
        ctx.beginPath();
        ctx.setLineDash(dashed ? [4, 5] : []);
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2 + spin;
          let x = Math.cos(a) * radius;
          let y = Math.sin(a) * radius;
          let z = 0;
          // Tilt around X
          const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
          const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
          // Tilt around Z
          const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
          const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
          const pt = project({ x: x2, y: y2, z: z1 });
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 1 : 1.35;
        ctx.stroke();
        ctx.setLineDash([]);
      };

      drawRing(1.32, 1.15, 0.25, "rgba(214, 178, 108, 0.34)", time * 0.45, false);
      drawRing(1.16, 0.52, -0.78, "rgba(94, 214, 194, 0.42)", -time * 0.65, false);
      drawRing(1.48, 1.48, 0.92, "rgba(129, 140, 248, 0.26)", time * 0.25, true);

      // Draw orbital particles
      for (const s of stars) {
        const sp = project(rotate3D(s, time * 0.12, -time * 0.18));
        const alpha = Math.max(0.12, Math.min(0.85, (sp.depth - 0.6) * 1.4));
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, s.size * sp.depth, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(182, 238, 228, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // Compute 3D vertices for Natal Prior (gold dashed) and Live Calibrated Posterior (jade crystal)
      const priorPts = BEHAVIOR_AXES.map((ax, i) => {
        const mag = 0.35 + (priorVector[ax.id] / 100) * 0.72;
        return project({
          x: axisDirs[i].x * mag,
          y: axisDirs[i].y * mag,
          z: axisDirs[i].z * mag,
        });
      });

      const postPts = BEHAVIOR_AXES.map((ax, i) => {
        const boost = 1 + pulseRef.current * 0.12;
        const mag = (0.35 + (posteriorVector[ax.id] / 100) * 0.75) * boost;
        return project({
          x: axisDirs[i].x * mag,
          y: axisDirs[i].y * mag,
          z: axisDirs[i].z * mag,
        });
      });

      // Draw Prior wireframe (Golden Natal Baseline)
      ctx.beginPath();
      ctx.setLineDash([3, 4]);
      for (const [u, v] of edges) {
        ctx.moveTo(priorPts[u].x, priorPts[u].y);
        ctx.lineTo(priorPts[v].x, priorPts[v].y);
      }
      ctx.strokeStyle = "rgba(214, 178, 108, 0.48)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw translucent 3D Posterior faces (Painter's algorithm sorted by average depth)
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
        const shade = Math.max(0.06, Math.min(0.24, 0.15 - z * 0.08));
        ctx.fillStyle = `rgba(94, 214, 194, ${shade.toFixed(2)})`;
        ctx.fill();
      }

      // Draw Posterior luminous edges
      ctx.beginPath();
      for (const [u, v] of edges) {
        ctx.moveTo(postPts[u].x, postPts[u].y);
        ctx.lineTo(postPts[v].x, postPts[v].y);
      }
      ctx.strokeStyle = "rgba(116, 232, 212, 0.88)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Draw axis nodes & crisp labels
      ctx.font = "600 10.5px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < BEHAVIOR_AXES.length; i++) {
        const pt = postPts[i];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.6 * pt.depth, 0, Math.PI * 2);
        ctx.fillStyle = "#8cf0de";
        ctx.fill();

        const labelPt = project({
          x: axisDirs[i].x * 1.24,
          y: axisDirs[i].y * 1.24,
          z: axisDirs[i].z * 1.24,
        });
        ctx.fillStyle = "rgba(232, 246, 243, 0.86)";
        ctx.fillText(BEHAVIOR_AXES[i].label.slice(0, 2), labelPt.x, labelPt.y);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [priorVector, posteriorVector]);

  return (
    <div className="relative w-full h-[250px] sm:h-[290px] select-none touch-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="互動式 3D 天球儀與六維活盤共振晶體（可拖曳旋轉）"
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
      <div className="pointer-events-none absolute bottom-1.5 inset-x-0 flex items-center justify-center gap-3 text-[10px] font-mono tracking-[0.12em] text-teal-200/75">
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80" />
          先天十脈先驗
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
          活盤實測晶體（可拖曳旋轉）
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
      className="relative overflow-hidden rounded-2xl border border-teal-400/25 text-slate-100"
      style={{
        background:
          "radial-gradient(circle at 18% 15%, rgba(60, 168, 152, 0.22), transparent 45%), radial-gradient(circle at 84% 78%, rgba(196, 154, 86, 0.16), transparent 46%), linear-gradient(135deg, #071315 0%, #0b1c20 52%, #0e1624 100%)",
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -ny * 4, ry: nx * 5 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      {/* Subtle architectural coordinate grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(120, 210, 195, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(120, 210, 195, 0.14) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Avant-Garde Editorial Command Copy & Telemetry */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tracking-[0.16em]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/35 bg-teal-400/12 px-2.5 py-0.5 text-teal-200 font-semibold">
              <Orbit className="h-3.5 w-3.5" />
              <span>卷四・活盤觀象台 3.0</span>
            </span>
            <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-0.5 text-amber-200">
              {statusLabel}
            </span>
            <span className="text-slate-400 hidden sm:inline">GENSHU NEXT-GEN LAB</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.03em] leading-tight text-white">
              次世代活盤實驗室・3D 命理共振儀
            </h1>
            <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-xl">
              捨棄繁瑣手動滑桿，改以「IPIP 五大人格 × 榮格八維餘弦 × 決策情境問答」與 IRT 貝氏演算法即時校準你的先天十脈模型，在 3D 星象晶體中看見最真實的自己。
            </p>
          </div>

          {/* Live Archetype Resonance Pill */}
          <div className="rounded-xl border border-teal-300/25 bg-white/[0.04] backdrop-blur-md px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-teal-300/80">
                LIVE ARCHETYPE SIGNATURE
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white truncate">
                {archetypeHeadline}
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs font-bold text-amber-300">
              {answeredPsychCount}/{totalPsychCount} 題
            </span>
          </div>

          {/* 3D Perspective Telemetry HUD Row */}
          <div
            className="grid grid-cols-3 gap-2.5 transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-2.5 sm:p-3">
              <div className="text-[10px] font-mono text-slate-400">活盤信心</div>
              <div className="text-lg sm:text-xl font-mono font-bold text-teal-300 mt-0.5">
                {confidencePct}%
              </div>
            </div>
            <div className="rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-2.5 sm:p-3">
              <div className="text-[10px] font-mono text-slate-400">十脈共識</div>
              <div className="text-lg sm:text-xl font-mono font-bold text-amber-300 mt-0.5">
                {consensusScore}
              </div>
            </div>
            <div className="rounded-xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-2.5 sm:p-3">
              <div className="text-[10px] font-mono text-slate-400">IRT 精度增益</div>
              <div className="text-lg sm:text-xl font-mono font-bold text-indigo-300 mt-0.5">
                +{precisionGainPct}%
              </div>
            </div>
          </div>

          {/* Direct Action Triggers */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onJumpToPsychSuite}
              className="inline-flex items-center gap-1.5 rounded-full bg-teal-400 hover:bg-teal-300 text-slate-950 font-semibold px-4 py-2 text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>開始心理測驗與校準問答</span>
            </button>
            <button
              type="button"
              onClick={onJumpToPulse}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-slate-100 font-medium px-3.5 py-2 text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              <span>今日 15 秒打卡</span>
            </button>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              <Compass className="h-3.5 w-3.5 text-teal-300/75" />
              純本機演算・零人工滑桿
            </span>
          </div>
        </div>

        {/* Right: Interactive 3D Armillary & Resonance Crystal Stage */}
        <div className="lg:col-span-5 rounded-2xl border border-teal-300/20 bg-black/25 backdrop-blur-md p-2">
          <CelestialArmillary3DCanvas
            priorVector={priorVector}
            posteriorVector={posteriorVector}
            pulseTick={pulseTick}
          />
        </div>
      </div>
    </section>
  );
}
