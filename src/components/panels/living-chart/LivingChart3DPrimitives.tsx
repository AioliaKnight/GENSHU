"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BEHAVIOR_AXES,
  type AxisVector,
  type BehaviorAxisId,
  type CosinorRhythmResult,
  type EnergyCheckinPoint,
} from "@/lib/engines/computationalMetaphysicsEngine";

/**
 * Interactive 3D Perspective Glass Chamber Card with cursor-tracked specular sheen.
 * Strictly flat-border luminous glass (zero exterior box-shadow).
 */
export function Tilt3DGlassCard({
  children,
  className = "",
  maxTiltDeg = 4.5,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
  active?: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border transition-[transform,border-color,background-color] duration-200 ease-out ${
        active
          ? "border-teal-300/60 bg-teal-400/[0.09]"
          : "border-teal-300/20 bg-[#0b1b20]/82 hover:border-teal-300/45"
      } ${className}`}
      style={{
        transform: tilt.hovered
          ? `perspective(960px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(4px)`
          : "perspective(960px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
        transformStyle: "preserve-3d",
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / Math.max(1, rect.width);
        const py = (e.clientY - rect.top) / Math.max(1, rect.height);
        setTilt({
          rx: (0.5 - py) * maxTiltDeg * 2,
          ry: (px - 0.5) * maxTiltDeg * 2,
          gx: Math.round(px * 100),
          gy: Math.round(py * 100),
          hovered: true,
        });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })}
    >
      {/* Dynamic cursor-tracked holographic specular sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          opacity: tilt.hovered ? 0.9 : 0.25,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(94, 214, 194, 0.16), transparent 58%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Miniature CSS 3D Spinning Gyroscope Orb Badge for Observatory Chambers.
 */
export function Pillar3DOrbBadge({ active = false }: { active?: boolean }) {
  return (
    <span
      className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center"
      style={{ perspective: "120px" }}
      aria-hidden="true"
    >
      <span
        className={`absolute inset-0 rounded-full border ${
          active ? "border-teal-300/90" : "border-teal-300/45"
        } lab-orbit-ring-a`}
      />
      <span
        className={`absolute inset-0.5 rounded-full border ${
          active ? "border-amber-300/85" : "border-amber-300/35"
        } lab-orbit-ring-b`}
      />
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-teal-300" : "bg-teal-200/70"
        }`}
      />
    </span>
  );
}

/**
 * Interactive 3D Tilted Holographic 6D Radar Prism (replaces static 2D DualRadarSvg).
 * Projects Natal Prior (gold orbital ring) & Live Posterior (jade 3D extruded light-pillar prism).
 */
export function Radar3DHologramCanvas({
  prior,
  posterior,
  selectedAxis,
  onSelectAxis,
}: {
  prior: AxisVector;
  posterior: AxisVector;
  selectedAxis: BehaviorAxisId;
  onSelectAxis: (id: BehaviorAxisId) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hitNodesRef = useRef<Array<{ id: BehaviorAxisId; x: number; y: number }>>([]);
  const spinRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(260, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      spinRef.current += 0.0045;
      const cx = w / 2;
      const cy = h * 0.56;
      const rx = Math.min(w * 0.36, 130);
      const ry = rx * 0.54; // 3D isometric tilt squash
      const maxPillarH = Math.min(h * 0.34, 92);

      // Ambient holographic base glow
      const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, rx * 1.35);
      bg.addColorStop(0, "rgba(94, 214, 194, 0.16)");
      bg.addColorStop(0.6, "rgba(14, 34, 42, 0.06)");
      bg.addColorStop(1, "rgba(6, 16, 19, 0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Concentric 3D tilted holographic rings
      for (const lvl of [0.25, 0.5, 0.75, 1]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * lvl, ry * lvl, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          lvl === 1
            ? "rgba(94, 214, 194, 0.36)"
            : lvl === 0.5
              ? "rgba(223, 186, 116, 0.28)"
              : "rgba(94, 214, 194, 0.16)";
        ctx.setLineDash(lvl === 0.5 ? [4, 4] : []);
        ctx.lineWidth = lvl === 1 ? 1.3 : 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Slowly rotating outer compass ticks
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2 + spinRef.current * 0.35;
        const x1 = cx + Math.cos(ang) * (rx * 1.03);
        const y1 = cy + Math.sin(ang) * (ry * 1.03);
        const x2 = cx + Math.cos(ang) * (rx * (i % 4 === 0 ? 1.11 : 1.07));
        const y2 = cy + Math.sin(ang) * (ry * (i % 4 === 0 ? 1.11 : 1.07));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = i % 4 === 0 ? "rgba(223, 186, 116, 0.55)" : "rgba(94, 214, 194, 0.25)";
        ctx.lineWidth = i % 4 === 0 ? 1.4 : 1;
        ctx.stroke();
      }

      const angles = BEHAVIOR_AXES.map((_, idx) => -Math.PI / 2 + idx * (Math.PI / 3) + Math.sin(spinRef.current * 0.5) * 0.06);

      // Axis spoke lines
      angles.forEach((ang) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry);
        ctx.strokeStyle = "rgba(94, 214, 194, 0.2)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Prior polygon (Golden baseline on floor plane)
      const priorPts = BEHAVIOR_AXES.map((ax, idx) => {
        const ratio = prior[ax.id] / 100;
        return {
          x: cx + Math.cos(angles[idx]) * rx * ratio,
          y: cy + Math.sin(angles[idx]) * ry * ratio,
        };
      });

      ctx.beginPath();
      priorPts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.closePath();
      ctx.fillStyle = "rgba(223, 186, 116, 0.12)";
      ctx.fill();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "rgba(223, 186, 116, 0.72)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Posterior 3D extruded prism (base + elevated light-pillar peaks)
      const postBase = BEHAVIOR_AXES.map((ax, idx) => {
        const ratio = posterior[ax.id] / 100;
        return {
          x: cx + Math.cos(angles[idx]) * rx * ratio,
          y: cy + Math.sin(angles[idx]) * ry * ratio,
          elev: ratio * maxPillarH,
          id: ax.id,
          label: ax.label,
          val: Math.round(posterior[ax.id]),
        };
      });

      // Translucent vertical walls connecting floor to elevated holographic crown
      for (let i = 0; i < postBase.length; i++) {
        const a = postBase[i];
        const b = postBase[(i + 1) % postBase.length];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(b.x, b.y - b.elev);
        ctx.lineTo(a.x, a.y - a.elev);
        ctx.closePath();
        ctx.fillStyle = "rgba(94, 214, 194, 0.11)";
        ctx.fill();
      }

      // Elevated holographic crown polygon
      ctx.beginPath();
      postBase.forEach((pt, idx) =>
        idx === 0 ? ctx.moveTo(pt.x, pt.y - pt.elev) : ctx.lineTo(pt.x, pt.y - pt.elev)
      );
      ctx.closePath();
      ctx.fillStyle = "rgba(94, 214, 194, 0.24)";
      ctx.fill();
      ctx.strokeStyle = "rgba(128, 240, 222, 0.92)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Light pillars, nodes & clickable labels
      const nextHits: Array<{ id: BehaviorAxisId; x: number; y: number }> = [];
      ctx.font = "600 11px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      postBase.forEach((pt, idx) => {
        const active = pt.id === selectedAxis;
        const topY = pt.y - pt.elev;

        // Vertical beam
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x, topY);
        ctx.strokeStyle = active ? "rgba(223, 186, 116, 0.95)" : "rgba(128, 240, 222, 0.55)";
        ctx.lineWidth = active ? 2.2 : 1.3;
        ctx.stroke();

        // Peak node
        ctx.beginPath();
        ctx.arc(pt.x, topY, active ? 5.2 : 3.6, 0, Math.PI * 2);
        ctx.fillStyle = active ? "#f3cf86" : "#8cf0de";
        ctx.fill();

        const lx = cx + Math.cos(angles[idx]) * (rx * 1.2);
        const ly = cy + Math.sin(angles[idx]) * (ry * 1.25) - (angles[idx] < 0 ? 18 : -4);
        ctx.fillStyle = active ? "#f3cf86" : "rgba(226, 244, 240, 0.88)";
        ctx.fillText(`${pt.label} ${pt.val}`, lx, ly);
        nextHits.push({ id: pt.id, x: pt.x, y: topY });
        nextHits.push({ id: pt.id, x: lx, y: ly });
      });

      hitNodesRef.current = nextHits;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [prior, posterior, selectedAxis]);

  return (
    <div className="relative w-full h-[275px] sm:h-[305px] select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-pointer"
        aria-label="3D 全息六維活盤雷達稜柱圖（點擊節點切換維度）"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          let best: BehaviorAxisId | null = null;
          let bestDist = 42;
          for (const node of hitNodesRef.current) {
            const d = Math.hypot(mx - node.x, my - node.y);
            if (d < bestDist) {
              bestDist = d;
              best = node.id;
            }
          }
          if (best) onSelectAxis(best);
        }}
      />
      <div className="pointer-events-none absolute bottom-1 inset-x-0 flex items-center justify-center gap-4 text-[10px] font-mono text-teal-200/75">
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-3 rounded-full bg-amber-300/75" />
          先天十脈基準面
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-3 rounded-full bg-teal-300" />
          活盤 3D 全息稜柱（點擊切換維度）
        </span>
      </div>
    </div>
  );
}

/**
 * Animated 3D Depth-Layered Bio-Rhythm Harmonic Ribbon Canvas (replaces static 2D CosinorWaveSvg).
 */
export function QuantumWave3DCanvas({
  cosinor,
  checkins,
}: {
  cosinor: CosinorRhythmResult;
  checkins: EnergyCheckinPoint[];
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phaseShift = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(124, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      phaseShift += 0.018;
      const padX = 18;
      const padY = 16;
      const plotW = w - padX * 2;
      const plotH = h - padY * 2;

      // Perspective horizon grid lines
      for (const ratio of [0.2, 0.5, 0.8]) {
        const y = padY + plotH * ratio;
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(w - padX, y);
        ctx.strokeStyle = ratio === 0.5 ? "rgba(223, 186, 116, 0.25)" : "rgba(94, 214, 194, 0.14)";
        ctx.setLineDash(ratio === 0.5 ? [4, 4] : []);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const period = Math.max(3, cosinor.periodDays || 7);
      const amp = Math.max(6, cosinor.amplitude || 12);
      const mesor = cosinor.mesor || 65;

      // 3 depth-layered harmonic ribbons for 3D parallax wave motion
      const layers = [
        { offsetY: -8, alpha: 0.22, color: "rgba(139, 149, 255, 0.55)", speed: 0.65, width: 1.1 },
        { offsetY: 6, alpha: 0.28, color: "rgba(223, 186, 116, 0.62)", speed: -0.45, width: 1.2 },
        { offsetY: 0, alpha: 0.92, color: "rgba(116, 236, 216, 0.95)", speed: 1.0, width: 2.2 },
      ];

      for (const layer of layers) {
        ctx.beginPath();
        const steps = 60;
        for (let i = 0; i <= steps; i++) {
          const day = (i / steps) * period;
          const x = padX + (i / steps) * plotW;
          const val =
            mesor +
            amp *
              Math.cos(
                ((2 * Math.PI) / period) * day + (cosinor.acrophaseRad || 0) +
                  phaseShift * layer.speed * 0.4
              );
          const norm = Math.max(0.05, Math.min(0.95, val / 100));
          const y = padY + (1 - norm) * plotH + layer.offsetY;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = layer.width;
        ctx.stroke();
      }

      // Check-in glowing beacons
      for (const pt of checkins.slice(-14)) {
        const x = padX + ((pt.dayIndex % period) / period) * plotW;
        const norm = Math.max(0.05, Math.min(0.95, pt.energy / 100));
        const y = padY + (1 - norm) * plotH;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "#f3cf86";
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [cosinor, checkins]);

  return (
    <div className="relative w-full h-[132px] rounded-xl border border-teal-300/20 bg-black/25 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        aria-label="3D 量子節律餘弦波浪動畫圖"
      />
    </div>
  );
}
