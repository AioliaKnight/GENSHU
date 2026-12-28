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
 * Pure White Architectural 3D Psychometric Constellation Orb.
 * - Real-time reactive 3D projection on pure alabaster white: every quiz answer emits a crisp
 *   celadon-ink resonance pulse ring and morphs each node's 3D orbital radius.
 * - Pointer drag rotates the 3D sphere; clicking a node inspects its live score.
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
    let w = 280;
    let h = 230;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(240, rect.width);
      h = Math.max(220, rect.height);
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

      // Subtle porcelain studio aura
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR * 1.45);
      aura.addColorStop(0, `rgba(44, 107, 99, ${(0.07 + pulseRef.current * 0.1).toFixed(3)})`);
      aura.addColorStop(0.55, "rgba(17, 17, 17, 0.02)");
      aura.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Answer-triggered expanding resonance ripple
      if (pulseRef.current > 0.01) {
        const waveR = baseR * (0.45 + (1 - pulseRef.current) * 1.15);
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(44, 107, 99, ${(pulseRef.current * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Crisp architectural orbital rings on pure white
      for (const scale of [0.52, 0.84, 1.08]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, baseR * scale, baseR * scale * 0.44, yaw * 0.25, 0, Math.PI * 2);
        ctx.strokeStyle =
          scale === 1.08 ? "rgba(17, 17, 17, 0.14)" : "rgba(44, 107, 99, 0.20)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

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

      // Architectural constellation wireframe
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const b = projected[(i + 1) % projected.length];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = typeof document !== "undefined" && document.documentElement.classList.contains("theme-ink") ? "rgba(135, 188, 178, 0.34)" : "rgba(60, 110, 103, 0.28)";
        ctx.lineWidth = 0.95;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(a.x, a.y);
        ctx.strokeStyle = "rgba(154, 116, 50, 0.20)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Core focal point
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2 + pulseRef.current * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = typeof document !== "undefined" && document.documentElement.classList.contains("theme-ink") ? "#87bcb2" : "#3c6e67";
      ctx.fill();

      projected.sort((a, b) => a.z - b.z);
      const nextHits: Array<{ id: string; x: number; y: number }> = [];
      ctx.font = "600 10.5px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const pt of projected) {
        const isSel = activeNode?.id === pt.node.id;
        const alpha = Math.max(0.48, Math.min(1, (pt.z + baseR) / (2 * baseR) + 0.38));
        const dotR = (isSel ? 5.6 : 3.4 + (pt.node.score / 100) * 1.8) * pt.persp;
        const fill =
          isSel || pt.node.accent === "gold"
            ? `rgba(154, 116, 50, ${alpha.toFixed(2)})`
            : `rgba(44, 107, 99, ${alpha.toFixed(2)})`;

        if (isSel) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, dotR + 5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(154, 116, 50, 0.55)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();

        const isYinMode = typeof document !== "undefined" && document.documentElement.classList.contains("theme-ink");
        ctx.fillStyle = isSel ? (isYinMode ? "#dfc79a" : "#82602d") : isYinMode ? `rgba(240, 235, 226, ${(alpha * 0.92).toFixed(2)})` : `rgba(33, 30, 27, ${(alpha * 0.9).toFixed(2)})`;
        ctx.fillText(`${pt.node.code} ${Math.round(pt.node.score)}`, pt.x, pt.y - dotR - 9);
        nextHits.push({ id: pt.node.id, x: pt.x, y: pt.y });
      }

      hitRef.current = nextHits;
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
  }, [nodes, activeNode?.id]);

  return (
    <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] overflow-hidden select-none">
      <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <div className="min-w-0">
          <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.18em] text-[var(--accent-brand)] font-semibold">
            3D FORECAST CALIBRATION ORB · 拖曳旋轉星球
          </div>
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)] truncate mt-0.5">
            {headline}
          </div>
        </div>
        {activeNode && (
          <div className="shrink-0 text-right">
            <div className="text-[length:var(--type-meta)] font-mono text-[var(--accent-gold)] font-semibold">{activeNode.label}</div>
            <div className="text-sm font-mono font-bold text-[var(--text-main)]">
              {Math.round(activeNode.score)}
            </div>
          </div>
        )}
      </div>

      <div className="relative h-[220px] sm:h-[240px] w-full">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
          aria-label="純白互動 3D 心理測驗星象球（可拖曳旋轉或點擊星點檢視特質分數）"
          onPointerDown={(e) => {
            rotRef.current.dragging = true;
            rotRef.current.lastX = e.clientX;
            rotRef.current.lastY = e.clientY;
            if (e.pointerType !== "touch") {
              e.currentTarget.setPointerCapture(e.pointerId);
            }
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

      <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] text-[13px] text-[var(--text-secondary)] leading-[1.8]">
        {subline}
      </div>
    </div>
  );
}
