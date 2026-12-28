"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * GPU-accelerated reading progress hairline bar.
 * Updates DOM transform directly via rAF so scrolling triggers ZERO React re-renders.
 */
export function ScrollProgressBar({ loading }: { loading: boolean }) {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (loading) {
      if (barRef.current) {
        barRef.current.style.transform = "scaleX(1)";
        barRef.current.style.opacity = "0.85";
      }
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
      el.style.opacity = ratio > 0.02 ? "0.85" : "0";
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [loading]);

  return (
    <div className="h-[2px] w-full bg-transparent overflow-hidden pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--accent-brand)] will-change-transform"
        style={{ transform: "scaleX(0)", opacity: 0 }}
      />
    </div>
  );
}

/**
 * Isolated responsive Back-to-Top button (mobile floating circle + desktop quiet pill).
 * Respects prefers-reduced-motion and only flips visibility once crossing 420px scroll threshold.
 */
export function MobileBackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [hasSubDock, setHasSubDock] = useState(false);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const RING_CIRC = 2 * Math.PI * 10;

  useEffect(() => {
    let rafId = 0;
    const check = () => {
      rafId = 0;
      const y = window.scrollY;
      const shouldShow = y > 640;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
      const subDockPresent = Boolean(document.querySelector('[data-mobile-subdock="true"]'));
      setHasSubDock((prev) => (prev === subDockPresent ? prev : subDockPresent));
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / max));
      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(ratio * 100)}%`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [RING_CIRC]);

  if (!visible) return null;

  const handleScrollTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="回到頂部"
      title="回到頁面頂部"
      className={`fixed right-[max(0.5rem,env(safe-area-inset-right))] ${
        hasSubDock
          ? "bottom-[calc(9.65rem+env(safe-area-inset-bottom))]"
          : "bottom-[calc(6.15rem+env(safe-area-inset-bottom))]"
      } md:right-6 md:bottom-6 z-30 w-11 h-11 md:w-auto md:h-10 md:px-3.5 rounded-full surface-card border border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)] flex items-center justify-center gap-1.5 tone-brand cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] btn-tactile no-print`}
    >
      <span className="relative inline-flex items-center justify-center w-6 h-6 shrink-0">
        <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="1.8"
          />
          <circle
            ref={ringRef}
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="var(--accent-brand)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray={RING_CIRC.toFixed(2)}
            strokeDashoffset={RING_CIRC.toFixed(2)}
          />
        </svg>
        <ArrowUp className="w-3 h-3 absolute" />
      </span>
      <span className="hidden md:inline text-xs font-semibold tracking-wide">
        回頂部 <span ref={pctRef} className="font-mono text-[length:var(--type-meta)] opacity-75 tabular-nums ml-0.5">0%</span>
      </span>
    </button>
  );
}
