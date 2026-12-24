"use client";

import React, { useEffect, useId, useState } from "react";
import { GENSHU_ENSO_PATH, GENSHU_TAIJI_PATH } from "@/lib/palette";

const DEFAULT_STATUS_LINES = [
  "校對真太陽時與節氣交界…",
  "計算多派盤面與星曜位置…",
  "整理並列對照視角中…",
] as const;

export interface GenshuLogoRevealProps {
  /** "quick" = 1.6s everyday splash; "ritual" = 2.2s ceremonial reveal */
  mode?: "quick" | "ritual";
  showMotto?: boolean;
  motto?: string;
  className?: string;
}

/**
 * GENSHU · 玄樞 — 品牌開屏動畫（Motion VI Logo Reveal）
 * 四階段編舞：一筆成圓 → 太極定樞 → 字標現世 → 飾金收線。
 * 全色值採 CSS 變數，自動適配陽面宣紙、青瓷主場與陰面玄墨，並內建 prefers-reduced-motion 降級。
 */
export function GenshuLogoReveal({
  mode = "ritual",
  showMotto = true,
  motto = "觀象見己 · 回到生活",
  className = "",
}: GenshuLogoRevealProps) {
  const maskId = useId();
  const durVar =
    mode === "quick" ? "var(--dur-reveal-quick)" : "var(--dur-reveal-ritual)";

  return (
    <div
      className={`genshu-reveal-root flex flex-col items-center justify-center gap-4 select-none ${className}`}
      style={{ ["--genshu-reveal-dur" as string]: durVar }}
      role="img"
      aria-label="GENSHU 玄樞"
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div
          className="genshu-reveal-halo pointer-events-none absolute -inset-3 rounded-full border"
          style={{ borderColor: "rgb(var(--accent-gold-ornament))" }}
        />
        <svg viewBox="0 0 40 40" className="h-24 w-24" aria-hidden="true">
          <defs>
            <mask id={maskId}>
              <rect width="40" height="40" fill="black" />
              <circle
                className="genshu-reveal-sweep"
                cx="20"
                cy="20"
                r="18.2"
                fill="none"
                stroke="white"
                strokeWidth="10"
                strokeLinecap="round"
                transform="rotate(-55 20 20)"
              />
            </mask>
          </defs>
          <path
            d={GENSHU_ENSO_PATH}
            fill="var(--accent-brand)"
            mask={`url(#${maskId})`}
          />
          <g className="genshu-reveal-taiji">
            <path d={GENSHU_TAIJI_PATH} fill="var(--accent-brand)" />
            <circle cx="18.45" cy="24.76" r="1.7" fill="var(--bg-primary)" />
          </g>
          <circle
            className="genshu-reveal-pivot"
            cx="21.55"
            cy="15.24"
            r="2.22"
            fill="var(--accent-cinnabar)"
          />
        </svg>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span
          className="genshu-reveal-en font-serif text-2xl font-medium tracking-[0.34em] pl-[0.34em]"
          style={{ color: "var(--text-primary)" }}
        >
          GENSHU
        </span>
        <span
          className="genshu-reveal-rule block h-px w-20"
          style={{ backgroundColor: "rgb(var(--accent-gold-ornament))" }}
        />
        <span
          className="genshu-reveal-zh font-serif text-base tracking-[0.38em] pl-[0.38em]"
          style={{ color: "var(--text-secondary)" }}
        >
          玄樞
        </span>
        {showMotto && (
          <span
            className="genshu-reveal-motto text-xs tracking-[0.22em]"
            style={{ color: "var(--text-secondary)" }}
          >
            {motto}
          </span>
        )}
      </div>
    </div>
  );
}

export interface GenshuChartLoaderProps {
  statusLines?: readonly string[];
  done?: boolean;
  doneLabel?: string;
  size?: number;
  className?: string;
}

/**
 * Loader A：圓相定樞（主排盤頁運算載入器）
 * 外環飾金刻度 11s 順時針緩旋、太極內核 16s 逆轉，運算完成時定樞靜止。
 */
export function GenshuChartLoader({
  statusLines = DEFAULT_STATUS_LINES,
  done = false,
  doneLabel = "排盤定樞 · 已整理完成",
  size = 104,
  className = "",
}: GenshuChartLoaderProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (done || statusLines.length <= 1) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % statusLines.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [done, statusLines.length]);

  const currentStatus = done
    ? doneLabel
    : (statusLines[idx % statusLines.length] ?? DEFAULT_STATUS_LINES[0]);

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${done ? "genshu-orbit-paused" : ""} ${className}`}
      role="status"
      aria-live="polite"
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        aria-hidden="true"
      >
        <g className="genshu-orbit-outer">
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="rgb(var(--accent-gold-ornament))"
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path
            d="M 60 10 A 50 50 0 0 1 106 40"
            fill="none"
            stroke="rgb(var(--accent-gold-ornament))"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line x1="60" y1="6" x2="60" y2="14" stroke="rgb(var(--accent-gold-ornament))" strokeWidth="1.4" />
          <line x1="60" y1="106" x2="60" y2="114" stroke="rgb(var(--accent-gold-ornament))" strokeWidth="1.4" />
          <line x1="6" y1="60" x2="14" y2="60" stroke="rgb(var(--accent-gold-ornament))" strokeWidth="1.4" />
          <line x1="106" y1="60" x2="114" y2="60" stroke="rgb(var(--accent-gold-ornament))" strokeWidth="1.4" />
        </g>
        <g transform="translate(32 32) scale(1.4)">
          <path d={GENSHU_ENSO_PATH} fill="var(--accent-brand)" opacity="0.92" />
          <g className="genshu-orbit-inner">
            <path d={GENSHU_TAIJI_PATH} fill="var(--accent-brand)" />
            <circle cx="21.55" cy="15.24" r="2.22" fill="var(--accent-cinnabar)" />
            <circle cx="18.45" cy="24.76" r="1.7" fill="var(--bg-primary)" />
          </g>
        </g>
      </svg>
      <span
        className="text-xs tracking-[0.14em] transition-opacity duration-300"
        style={{ color: "var(--text-secondary)" }}
      >
        {currentStatus}
      </span>
    </div>
  );
}

export interface GenshuInlineSpinnerProps {
  size?: 16 | 20 | 32 | 48;
  className?: string;
  label?: string;
}

/**
 * Loader B：星軌微旋（按鈕／卡片輕量載入器）
 */
export function GenshuInlineSpinner({
  size = 20,
  className = "",
  label = "載入中",
}: GenshuInlineSpinnerProps) {
  const strokeW = size <= 20 ? 2.8 : 2.1;
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={`inline-block shrink-0 ${className}`}
      role="status"
      aria-label={label}
    >
      <circle
        cx="20"
        cy="20"
        r="15.5"
        fill="none"
        stroke="rgb(var(--accent-gold-ornament))"
        strokeOpacity="0.32"
        strokeWidth={strokeW}
      />
      <path
        className="genshu-spinner-arc"
        d="M 20 4.5 A 15.5 15.5 0 0 1 34.5 15"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeW}
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="2.8" fill="var(--accent-cinnabar)" />
    </svg>
  );
}

export interface GenshuBreathLoaderProps {
  label?: string;
  size?: number;
  className?: string;
}

/**
 * Loader C：洗牌定意（塔羅／易經起卦 3.8s 呼吸節奏載入器）
 */
export function GenshuBreathLoader({
  label = "靜心定意…",
  size = 96,
  className = "",
}: GenshuBreathLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
    >
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
        <circle
          className="genshu-breath-outer"
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke="rgb(var(--accent-gold-ornament))"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        <rect
          className="genshu-breath-diamond"
          x="34"
          y="34"
          width="52"
          height="52"
          rx="3"
          fill="none"
          stroke="rgb(var(--accent-gold-ornament))"
          strokeWidth="1.3"
        />
        <circle
          cx="60"
          cy="60"
          r="18"
          fill="none"
          stroke="var(--accent-brand)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle cx="60" cy="60" r="3.4" fill="var(--accent-cinnabar)" />
      </svg>
      {label && (
        <span
          className="text-xs tracking-[0.16em]"
          style={{ color: "var(--text-secondary)" }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
