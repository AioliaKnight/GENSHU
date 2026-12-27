"use client";

import React, { useEffect, useRef } from "react";

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

/**
 * Minimalist interactive celestial starfield & cursor constellation.
 * Subtly adapts to Yang (light alabaster) and Yin (celestial obsidian) modes.
 * Zero exterior box-shadow; fully respects prefers-reduced-motion.
 */
export function InteractiveCosmicField({
  className = "",
  density = 38,
  palette = "auto",
}: {
  className?: string;
  density?: number;
  palette?: "auto" | "observatory" | "purewhite";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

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
    let width = 0;
    let height = 0;
    let stars: StarNode[] = [];

    const seedStars = (w: number, h: number) => {
      const count = Math.max(18, Math.min(64, Math.round((w * h) / 28000) + density / 2));
      stars = Array.from({ length: count }, (_, idx) => {
        // Deterministic golden-ratio spread with mild organic jitter
        const phi = ((idx * 1.61803398875) % 1);
        const theta = ((idx * 0.754877666) % 1);
        return {
          x: phi * w,
          y: theta * h,
          vx: ((idx % 2 === 0 ? 1 : -1) * (0.08 + (idx % 5) * 0.03)),
          vy: ((idx % 3 === 0 ? 1 : -1) * (0.06 + (idx % 4) * 0.025)),
          r: 0.9 + (idx % 4) * 0.45,
          alpha: 0.22 + (idx % 5) * 0.11,
          phase: idx * 0.7,
        };
      });
    };

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const maxH = typeof window !== "undefined" ? Math.max(window.innerHeight, 960) : 1080;
      width = Math.max(200, Math.min(rect.width, 2560));
      height = Math.max(120, Math.min(rect.height, maxH));
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        seedStars(width, height);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => syncSize()) : null;
    resizeObserver?.observe(canvas);
    window.addEventListener("resize", syncSize, { passive: true });

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      };
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });

    let t = 0;
    const render = () => {
      if (document.hidden) {
        if (!prefersReduced) rafId = window.requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      t += 0.015;

      const isYin =
        palette === "purewhite"
          ? false
          : palette === "observatory" ||
            (typeof document !== "undefined" &&
              document.documentElement.classList.contains("theme-ink"));
      const starRgb =
        palette === "purewhite"
          ? "17, 17, 17"
          : palette === "observatory"
            ? "223, 186, 116"
            : isYin
              ? "244, 243, 239"
              : "24, 24, 27";
      const accentRgb =
        palette === "purewhite"
          ? "44, 107, 99"
          : palette === "observatory"
            ? "94, 214, 194"
            : isYin
              ? "110, 231, 212"
              : "31, 92, 85";

      const ptr = pointerRef.current;

      for (const s of stars) {
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < -8) s.x = width + 8;
          if (s.x > width + 8) s.x = -8;
          if (s.y < -8) s.y = height + 8;
          if (s.y > height + 8) s.y = -8;
        }

        const twinkle = 0.72 + Math.sin(t * 1.4 + s.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starRgb}, ${(s.alpha * twinkle * (isYin ? 0.85 : 0.42)).toFixed(3)})`;
        ctx.fill();

        // Draw subtle constellation lines to pointer when nearby
        if (ptr.active) {
          const dist = Math.hypot(s.x - ptr.x, s.y - ptr.y);
          if (dist < 135) {
            const strength = 1 - dist / 135;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(ptr.x, ptr.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(strength * (isYin ? 0.42 : 0.24)).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Faint hairline links between closest neighbor stars
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 92) {
            const opacity = (1 - d / 92) * (isYin ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${starRgb}, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
