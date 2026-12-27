"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * 2027 年曆動效層：手機優先、效能降級。
 * 只動 transform / opacity（合成層，不觸發 layout），
 * IntersectionObserver 一次性揭曉，離屏不跑動畫。
 * 降級條件（任一成立就直接顯示、不播動畫）：
 * prefers-reduced-motion、省流量模式（saveData）、
 * 低核心數 / 低記憶體裝置。無新依賴、不進首屏包袱。
 */

export function motionDegraded(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return true;
  if ((nav.hardwareConcurrency ?? 8) <= 4) return true;
  if ((nav.deviceMemory ?? 8) <= 4) return true;
  return false;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"; // --ease-genshu-settle

/** 捲動揭曉：進視口才浮現一次，delay 做同組 stagger（上限封頂避免拖沓） */
export function Reveal({
  children,
  delay = 0,
  className = "",
  id,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  id?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (motionDegraded()) {
      setInstant(true);
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cappedDelay = Math.min(delay, 480);
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      id={id}
      className={className}
      style={
        instant
          ? undefined
          : {
              opacity: shown ? 1 : 0,
              transform: shown ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
              transition: `opacity 560ms ${EASE} ${cappedDelay}ms, transform 560ms ${EASE} ${cappedDelay}ms`,
              willChange: shown ? "auto" : "opacity, transform",
            }
      }
    >
      {children}
    </Tag>
  );
}

/** 內容切換彈跳：key 改變時重新掛載，播一次輕彈（靈獸換句、投票高亮） */
export function PopIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (motionDegraded()) {
      setOn(true);
      return;
    }
    const raf = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "translate3d(0,0,0) scale(1)" : "translate3d(0,6px,0) scale(0.985)",
        transition: `opacity 320ms ${EASE}, transform 320ms ${EASE}`,
      }}
    >
      {children}
    </div>
  );
}
