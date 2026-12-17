"use client";

import React, { useEffect, useRef, useState } from "react";

export interface PsychConstellationNode {
  id: string;
  code: string;
  label: string;
  score: number; // 0-100
  accent?: "jade" | "gold" | "violet";
}

/**
 * Interactive 3D Psychometric Constellation Orb.
 * - Real-time reactive 3D projection: every quiz answer sends a luminous pulse ring
 *   and smoothly morphs each node's orbital radius & constellation web.
 * - Pointer drag rotates the 3D sphere; clicking a star selects it for live readout.
 * - Zero exterior box-shadow; reduced-motion compliant.
 */
export function PsychConstellationCanvas({
  nodes,
  pulseKey,
  headline,
  subline,
}: {
  nodes: PsychConstellationNode[];
  pulseKey: number;
  headline: string;
  subline: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ yaw: 0.35, pitch: 0.24, dragging: false, lastX: 0, lastY: 0 });
  const pulseRef = useRef(0);
  const hitRef = useRef<Array<{ id: string; x: number; y: number }>>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    // Trigger luminous resonance wave whenever the user answers a question
    if (pulseKey > 0) {
      pulseRef.current = 1.0;
    }
  }, [pulseKey]);

  const activeNode =
    nodes.find((n) => n.id === selectedId) ??
    [...nodes].sort((a, b) => b.score - a.score)[0] ??
    null;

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

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(220, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!rotRef.current.dragging && !prefersReduced) {
        rotRef.current.yaw += 0.0042;
      }
      if (pulseRef.current > 0.005) {
        pulseRef.current *= 0.94;
      } else {
        pulseRef.current = 0;
      }

      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.34;
      const { yaw, pitch } = rotRef.current;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Ambient radial aura
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR * 1.45);
      aura.addColorStop(0, `rgba(110, 231, 212, ${(0.14 + pulseRef.current * 0.16).toFixed(3)})`);
      aura.addColorStop(0.55, "rgba(223, 186, 116, 0.05)");
      aura.addColorStop(1, "rgba(6, 10, 14, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Answer-triggered expanding resonance ripple
      if (pulseRef.current > 0.01) {
        const waveR = baseR * (0.45 + (1 - pulseRef.current) * 1.15);
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(110, 231, 212, ${(pulseRef.current * 0.72).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Minimalist Co-Star celestial hairline rings
      for (const scale of [0.52, 0.84, 1.08]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, baseR * scale, baseR * scale * 0.44, yaw * 0.25, 0, Math.PI * 2);
        ctx.strokeStyle =
          scale === 1.08 ? "rgba(244, 243, 239, 0.16)" : "rgba(110, 231, 212, 0.18)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Project nodes onto Fibonacci sphere scaled by each trait score
      const count = Math.max(1, nodes.length);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const projected = nodes.map((node, i) => {
        const yUnit = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
        const theta = goldenAngle * i;
        const radScale = 0.52 + (Math.max(10, Math.min(100, node.score)) / 100) * 0.62;
        const x0 = Math.cos(theta) * radiusAtY * baseR * radScale;
        const y0 = yUnit * baseR * radScale * 0.88;
        const z0 = Math.sin(theta) * radiusAtY * baseR * radScale;

        // Rotate Y then X
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosP - z1 * sinP;
        const z2 = y0 * sinP + z1 * cosP;

        const fov = 320;
        const persp = fov / (fov + z2 + baseR);
        return {
          node,
          x: cx + x1 * persp,
          y: cy + y2 * persp,
          z: z2,
          persp,
        };
      });

      // Draw constellation wireframe connecting adjacent & high-resonance nodes
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const b = projected[(i + 1) % projected.length];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = "rgba(110, 231, 212, 0.34)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Cross chord to center core
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(a.x, a.y);
        ctx.strokeStyle = "rgba(223, 186, 116, 0.16)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw core singularity point
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2 + pulseRef.current * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#f4f3ef";
      ctx.fill();

      // Depth-sort stars back-to-front
      projected.sort((a, b) => a.z - b.z);
      const nextHits: Array<{ id: string; x: number; y: number }> = [];
      ctx.font = "600 10.5px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const pt of projected) {
        const isSel = activeNode?.id === pt.node.id;
        const alpha = Math.max(0.45, Math.min(1, (pt.z + baseR) / (2 * baseR) + 0.35));
        const dotR = (isSel ? 5.6 : 3.4 + (pt.node.score / 100) * 1.8) * pt.persp;
        const fill =
          isSel || pt.node.accent === "gold"
            ? `rgba(223, 186, 116, ${alpha.toFixed(2)})`
            : pt.node.accent === "violet"
              ? `rgba(167, 139, 250, ${alpha.toFixed(2)})`
              : `rgba(110, 231, 212, ${alpha.toFixed(2)})`;

        if (isSel) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, dotR + 5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(223, 186, 116, 0.65)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();

        ctx.fillStyle = isSel
          ? "#f3cf86"
          : `rgba(233, 246, 243, ${(alpha * 0.92).toFixed(2)})`;
        ctx.fillText(`${pt.node.code} ${Math.round(pt.node.score)}`, pt.x, pt.y - dotR - 9);
        nextHits.push({ id: pt.node.id, x: pt.x, y: pt.y });
      }

      hitRef.current = nextHits;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [nodes, activeNode?.id]);

  return (
    <div className="relative rounded-2xl border border-teal-300/22 bg-[#060b0f]/90 overflow-hidden select-none">
      <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-1 border-b border-white/10">
        <div className="min-w-0">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-teal-300/80">
            LIVE PSYCHOLOGICAL CONSTELLATION · 拖曳旋轉星盤
          </div>
          <div className="font-serif-editorial text-sm font-bold text-[#f4f3ef] truncate mt-0.5">
            {headline}
          </div>
        </div>
        {activeNode && (
          <div className="shrink-0 text-right">
            <div className="text-[10px] font-mono text-amber-300/90">{activeNode.label}</div>
            <div className="text-sm font-mono font-bold text-[#f4f3ef]">
              {Math.round(activeNode.score)}
            </div>
          </div>
        )}
      </div>

      <div className="relative h-[220px] sm:h-[240px] w-full">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
          aria-label="互動 3D 心理測驗星象球（可拖曳旋轉或點擊星點檢視特質分數）"
          onPointerDown={(e) => {
            rotRef.current.dragging = true;
            rotRef.current.lastX = e.clientX;
            rotRef.current.lastY = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!rotRef.current.dragging) return;
            const dx = e.clientX - rotRef.current.lastX;
            const dy = e.clientY - rotRef.current.lastY;
            rotRef.current.lastX = e.clientX;
            rotRef.current.lastY = e.clientY;
            rotRef.current.yaw += dx * 0.008;
            rotRef.current.pitch = Math.max(
              -1.05,
              Math.min(1.05, rotRef.current.pitch + dy * 0.008)
            );
          }}
          onPointerUp={(e) => {
            rotRef.current.dragging = false;
            try {
              e.currentTarget.releasePointerCapture(e.pointerId);
            } catch {
              // ignore
            }
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            let best: string | null = null;
            let bestD = 32;
            for (const h of hitRef.current) {
              const d = Math.hypot(mx - h.x, my - h.y);
              if (d < bestD) {
                bestD = d;
                best = h.id;
              }
            }
            if (best) setSelectedId(best);
          }}
        />
      </div>

      <div className="px-4 py-2.5 border-t border-white/10 text-[11px] text-teal-100/75 leading-relaxed">
        {subline}
      </div>
    </div>
  );
}
