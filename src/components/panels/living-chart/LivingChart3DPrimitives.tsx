"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BEHAVIOR_AXES,
  type AxisVector,
  type BehaviorAxisId,
  type CosinorRhythmResult,
  type EnergyCheckinPoint,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";

/**
 * Pure White Architectural 3D Perspective Glass Card with cursor-tracked pearl sheen.
 * Strictly flat hairline borders (zero exterior box-shadow).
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
          ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
          : "border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)]/65"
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
      {/* Subtle porcelain-celadon specular reflection */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          opacity: tilt.hovered ? 0.9 : 0.25,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(44, 107, 99, 0.08), transparent 58%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Miniature Pure-White Porcelain CSS 3D Spinning Gyroscope Orb Badge.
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
          active ? "border-[var(--accent-brand)]" : "border-[var(--border-strong)]"
        } lab-orbit-ring-a`}
      />
      <span
        className={`absolute inset-0.5 rounded-full border ${
          active ? "border-[var(--accent-gold)]" : "border-[var(--accent-gold)]/55"
        } lab-orbit-ring-b`}
      />
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-[var(--accent-brand)]" : "bg-[var(--text-muted)]"
        }`}
      />
    </span>
  );
}

/**
 * Pure White Architectural 3D Tilted 6D Forecast Prism.
 * Projects Baseline (gold floor wireframe) & Live Forecast (frosted porcelain extruded 3D prism).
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

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let w = 280;
    let h = 280;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(260, rect.width);
      h = Math.max(260, rect.height);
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

      if (!prefersReduced) {
        spinRef.current += 0.004;
      }
      const isYin =
        typeof document !== "undefined" &&
        document.documentElement.classList.contains("theme-ink");
      const inkHex = isYin ? "#efeae0" : "#1c1a17";
      const celadonHex = isYin ? "#87bcb2" : "#3c6e67";
      const goldHex = isYin ? "#dfc79a" : "#82602d";
      const inkRingStrong = isYin ? "rgba(239, 234, 224, 0.28)" : "rgba(28, 26, 23, 0.24)";
      const inkRingSoft = isYin ? "rgba(239, 234, 224, 0.13)" : "rgba(28, 26, 23, 0.10)";
      const inkTick = isYin ? "rgba(239, 234, 224, 0.20)" : "rgba(28, 26, 23, 0.16)";
      const goldRing = isYin ? "rgba(223, 199, 154, 0.36)" : "rgba(154, 116, 50, 0.28)";
      const goldTick = isYin ? "rgba(223, 199, 154, 0.62)" : "rgba(154, 116, 50, 0.55)";
      const celadonLine = isYin ? "rgba(135, 188, 178, 0.65)" : "rgba(60, 110, 103, 0.55)";
      const wallFill = isYin ? "rgba(135, 188, 178, 0.12)" : "rgba(60, 110, 103, 0.08)";
      const crownFill = isYin ? "rgba(27, 25, 22, 0.78)" : "rgba(255, 255, 255, 0.78)";
      const priorFill = isYin ? "rgba(223, 199, 154, 0.10)" : "rgba(154, 116, 50, 0.08)";
      const priorStroke = isYin ? "rgba(223, 199, 154, 0.76)" : "rgba(154, 116, 50, 0.72)";

      const cx = w / 2;
      const cy = h * 0.56;
      const rx = Math.min(w * 0.36, 130);
      const ry = rx * 0.54;
      const maxPillarH = Math.min(h * 0.34, 92);

      // Soft studio glow adapted to Yang / Yin canvas
      const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, rx * 1.35);
      bg.addColorStop(0, isYin ? "rgba(135, 188, 178, 0.10)" : "rgba(60, 110, 103, 0.08)");
      bg.addColorStop(0.65, isYin ? "rgba(239, 234, 224, 0.02)" : "rgba(28, 26, 23, 0.02)");
      bg.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Concentric architectural 3D floor rings
      for (const lvl of [0.25, 0.5, 0.75, 1]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * lvl, ry * lvl, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          lvl === 1 ? inkRingStrong : lvl === 0.5 ? goldRing : inkRingSoft;
        ctx.setLineDash(lvl === 0.5 ? [4, 4] : []);
        ctx.lineWidth = lvl === 1 ? 1.2 : 0.9;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Rotating compass ticks
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2 + spinRef.current * 0.35;
        const x1 = cx + Math.cos(ang) * (rx * 1.03);
        const y1 = cy + Math.sin(ang) * (ry * 1.03);
        const x2 = cx + Math.cos(ang) * (rx * (i % 4 === 0 ? 1.11 : 1.07));
        const y2 = cy + Math.sin(ang) * (ry * (i % 4 === 0 ? 1.11 : 1.07));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = i % 4 === 0 ? goldTick : inkTick;
        ctx.lineWidth = i % 4 === 0 ? 1.3 : 0.9;
        ctx.stroke();
      }

      const angles = BEHAVIOR_AXES.map(
        (_, idx) => -Math.PI / 2 + idx * (Math.PI / 3) + Math.sin(spinRef.current * 0.5) * 0.05
      );

      angles.forEach((ang) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry);
        ctx.strokeStyle = inkRingSoft;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      // Baseline polygon (Champagne Gold floor reference)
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
      ctx.fillStyle = priorFill;
      ctx.fill();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = priorStroke;
      ctx.lineWidth = 1.35;
      ctx.stroke();
      ctx.setLineDash([]);

      // Extruded Dual-Theme Frosted Forecast 3D Prism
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

      // Translucent vertical walls
      for (let i = 0; i < postBase.length; i++) {
        const a = postBase[i];
        const b = postBase[(i + 1) % postBase.length];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(b.x, b.y - b.elev);
        ctx.lineTo(a.x, a.y - a.elev);
        ctx.closePath();
        ctx.fillStyle = wallFill;
        ctx.fill();
      }

      // Elevated porcelain / obsidian crown polygon
      ctx.beginPath();
      postBase.forEach((pt, idx) =>
        idx === 0 ? ctx.moveTo(pt.x, pt.y - pt.elev) : ctx.lineTo(pt.x, pt.y - pt.elev)
      );
      ctx.closePath();
      ctx.fillStyle = crownFill;
      ctx.fill();
      ctx.strokeStyle = inkHex;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Architectural vertical columns, peak nodes & clickable ink labels
      const nextHits: Array<{ id: BehaviorAxisId; x: number; y: number }> = [];
      ctx.font = "600 11.5px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      postBase.forEach((pt, idx) => {
        const active = pt.id === selectedAxis;
        const topY = pt.y - pt.elev;

        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x, topY);
        ctx.strokeStyle = active ? goldHex : celadonLine;
        ctx.lineWidth = active ? 2.1 : 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pt.x, topY, active ? 5.2 : 3.6, 0, Math.PI * 2);
        ctx.fillStyle = active ? goldHex : celadonHex;
        ctx.fill();

        const lx = cx + Math.cos(angles[idx]) * (rx * 1.2);
        const ly = cy + Math.sin(angles[idx]) * (ry * 1.25) - (angles[idx] < 0 ? 18 : -4);
        ctx.fillStyle = active ? goldHex : inkHex;
        ctx.fillText(`${pt.label} ${pt.val}`, lx, ly);
        nextHits.push({ id: pt.id, x: pt.x, y: topY });
        nextHits.push({ id: pt.id, x: lx, y: ly });
      });

      hitNodesRef.current = nextHits;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    const themeObs =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            if (prefersReduced) render();
          })
        : null;
    themeObs?.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      themeObs?.disconnect();
      window.removeEventListener("resize", syncSize);
    };
  }, [prior, posterior, selectedAxis]);

  return (
    <div className="relative w-full h-[275px] sm:h-[305px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-pointer"
        aria-label="純白 3D 六維趨勢預測稜柱圖（點擊節點切換維度）"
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
      <div className="pointer-events-none absolute bottom-2 inset-x-0 flex items-center justify-center gap-4 text-[11.5px] font-mono text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-3 rounded-full bg-[var(--accent-gold)]" />
          天生底色基準
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-3 rounded-full bg-[var(--accent-brand)]" />
          未來趨勢 3D 稜柱（點擊切換）
        </span>
      </div>
    </div>
  );
}

/**
 * Pure White Architectural 3D Depth-Layered 7-Day Forecast Wave Canvas.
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

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let phaseShift = 0;
    let w = 260;
    let h = 132;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(240, rect.width);
      h = Math.max(124, rect.height);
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

      if (!prefersReduced) {
        phaseShift += 0.016;
      }
      const isYin =
        typeof document !== "undefined" &&
        document.documentElement.classList.contains("theme-ink");
      const padX = 18;
      const padY = 16;
      const plotW = w - padX * 2;
      const plotH = h - padY * 2;

      for (const ratio of [0.2, 0.5, 0.8]) {
        const y = padY + plotH * ratio;
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(w - padX, y);
        ctx.strokeStyle =
          ratio === 0.5
            ? isYin
              ? "rgba(223, 199, 154, 0.34)"
              : "rgba(154, 116, 50, 0.28)"
            : isYin
              ? "rgba(239, 234, 224, 0.12)"
              : "rgba(28, 26, 23, 0.09)";
        ctx.setLineDash(ratio === 0.5 ? [4, 4] : []);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const period = Math.max(3, cosinor.periodDays || 7);
      const amp = Math.max(6, cosinor.amplitude || 12);
      const mesor = cosinor.mesor || 65;

      // 3 depth-layered dual-theme forecast curves
      const layers = [
        {
          offsetY: -8,
          color: isYin ? "rgba(239, 234, 224, 0.20)" : "rgba(28, 26, 23, 0.16)",
          speed: 0.65,
          width: 1.0,
        },
        {
          offsetY: 6,
          color: isYin ? "rgba(223, 199, 154, 0.52)" : "rgba(154, 116, 50, 0.42)",
          speed: -0.45,
          width: 1.15,
        },
        {
          offsetY: 0,
          color: isYin ? "#efeae0" : "#1c1a17",
          speed: 1.0,
          width: 2.0,
        },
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
                ((2 * Math.PI) / period) * day +
                  (cosinor.acrophaseRad || 0) +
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

      // Verified check-in points
      for (const pt of checkins.slice(-14)) {
        const x = padX + ((pt.dayIndex % period) / period) * plotW;
        const norm = Math.max(0.05, Math.min(0.95, pt.energy / 100));
        const y = padY + (1 - norm) * plotH;
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = isYin ? "#87bcb2" : "#3c6e67";
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    const themeObs =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            if (prefersReduced) render();
          })
        : null;
    themeObs?.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      themeObs?.disconnect();
      window.removeEventListener("resize", syncSize);
    };
  }, [cosinor, checkins]);

  return (
    <div className="relative w-full h-[132px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        aria-label="純白 3D 七日未來精力預測波形圖"
      />
    </div>
  );
}
