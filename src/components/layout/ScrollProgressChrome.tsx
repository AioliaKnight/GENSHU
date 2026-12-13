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
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-gold)] via-[var(--accent-cinnabar)] to-[var(--accent-jade)] will-change-transform"
        style={{ transform: "scaleX(0)", opacity: 0 }}
      />
    </div>
  );
}

/**
 * Isolated mobile Back-to-Top button.
 * Only flips boolean visibility once when crossing 420px scroll threshold.
 */
export function MobileBackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const check = () => {
      rafId = 0;
      const shouldShow = window.scrollY > 420;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="回到頂部"
      className="md:hidden fixed right-3.5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 w-10 h-10 rounded-full surface-card border border-[var(--border-strong)] shadow-lg flex items-center justify-center tone-cinnabar cursor-pointer touch-manipulation active:scale-95 [transform:translate3d(0,0,0)] no-print"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
