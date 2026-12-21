"use client";

import React, { useEffect, useId, useMemo, useState } from "react";
import { GENSHU_ENSO_PATH } from "@/lib/palette";
import { TAROT_APP_CONFIG } from "../app/standaloneConfig";
import {
  getCurrentLunarPhase,
  getSanctuaryTimeContext,
} from "../core/lunarRitual";

interface TarotSplashLoaderProps {
  enabled: boolean;
  forceShow?: boolean;
  onComplete?: () => void;
}

const EIGHT_POINT_STAR =
  "20.00,30.00 20.35,31.50 21.66,30.69 20.85,32.00 22.35,32.35 20.85,32.70 21.66,34.01 20.35,33.20 20.00,34.70 19.65,33.20 18.34,34.01 19.15,32.70 17.65,32.35 19.15,32.00 18.34,30.69 19.65,31.50";
const RUBY_OCTAGON_TABLE =
  "22.82,21.37 21.17,23.02 18.83,23.02 17.18,21.37 17.18,19.03 18.83,17.38 21.17,17.38 22.82,19.03";
const RUBY_SPECULAR_FACET = "16.85,18.55 18.75,16.75 20.45,17.65 18.15,19.65";
const RUBY_CENTER_SPARK =
  "20.00,18.65 20.32,19.88 21.55,20.20 20.32,20.52 20.00,21.75 19.68,20.52 18.45,20.20 19.68,19.88";

const DIAL_TICKS = Array.from({ length: 12 }, (_, i) => i * 30);

/**
 * GENSHU | TAROT — Ceremonial CIS v7.5 Sanctuary Launch Ritual
 * Choreographed 4-beat entrance (Astrolabe Meridian -> Card Frame Draw ->
 * Enso & Circular Crimson Ruby Awakening -> Typographic & Lunar Lockup).
 * Renders directly on live Yang (汝窯素宣) / Yin (松煙墨硯) --bg-page with zero
 * harsh flash, 60fps GPU-composited transforms, and instant tap-to-enter.
 */
export function TarotSplashLoader({
  enabled,
  forceShow = false,
  onComplete,
}: TarotSplashLoaderProps) {
  const clipId = useId();
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  const lunar = useMemo(() => getCurrentLunarPhase(), []);
  const sanctuaryTime = useMemo(() => getSanctuaryTimeContext(), []);

  useEffect(() => {
    if (!enabled) {
      onComplete?.();
      return;
    }

    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced && !forceShow) {
      onComplete?.();
      return;
    }

    if (!forceShow) {
      try {
        if (
          window.sessionStorage.getItem(TAROT_APP_CONFIG.storageKeys.splashSeenSession) === "1"
        ) {
          onComplete?.();
          return;
        }
        window.sessionStorage.setItem(TAROT_APP_CONFIG.storageKeys.splashSeenSession, "1");
      } catch {
        // Ignore sessionStorage restrictions
      }
    }

    setVisible(true);
    setFading(false);

    const fadeTimer = window.setTimeout(() => setFading(true), 1750);
    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 2180);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [enabled, forceShow, onComplete]);

  if (!visible) return null;

  const handleSkip = () => {
    if (fading) return;
    setFading(true);
    window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 220);
  };

  return (
    <div
      role="status"
      aria-label="GENSHU | TAROT 儀式載入中"
      onClick={handleSkip}
      className={`fixed inset-0 z-[90] h-dvh w-full flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden bg-[var(--bg-page)] transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fading
          ? "opacity-0 scale-[1.018] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <style>{`
        @keyframes gtDialCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gtDialCCW {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes gtCornerFade {
          0% { opacity: 0; transform: scale(1.04); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes gtTileRise {
          0% { opacity: 0; transform: scale(0.9) translateY(6px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes gtFrameTrace {
          0% { stroke-dashoffset: 122; opacity: 0.25; }
          100% { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes gtEnsoUnfurl {
          0% { opacity: 0; transform: rotate(-16deg) scale(0.94); }
          100% { opacity: 1; transform: rotate(0deg) scale(1); }
        }
        @keyframes gtRubyAwaken {
          0% { opacity: 0; transform: scale(0.42); }
          70% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes gtRubyPulse {
          0% { opacity: 0.65; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.58); }
        }
        @keyframes gtSparkTwinkle {
          0% { opacity: 0; transform: rotate(-45deg) scale(0.35); }
          100% { opacity: 1; transform: rotate(0deg) scale(1); }
        }
        @keyframes gtDividerDraw {
          0% { opacity: 0; transform: scaleY(0); }
          100% { opacity: 0.68; transform: scaleY(1); }
        }
        @keyframes gtLeftWord {
          0% { opacity: 0; transform: translateX(8px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes gtRightWord {
          0% { opacity: 0; transform: translateX(-8px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes gtSubtitleFade {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes gtHairlineFill {
          0% { transform: scaleX(0); opacity: 0.5; }
          100% { transform: scaleX(1); opacity: 1; }
        }
      `}</style>

      {/* Architectural Sanctuary Corner Brackets (Echoing Tarot Card Bezel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 sm:inset-7"
        style={{
          top: "max(1rem, env(safe-area-inset-top))",
          bottom: "max(1rem, env(safe-area-inset-bottom))",
          animation: "gtCornerFade 0.7s cubic-bezier(0.22,1,0.36,1) both",
        }}
      >
        <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[var(--accent-gold)]/45" />
        <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[var(--accent-gold)]/45" />
        <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[var(--accent-gold)]/45" />
        <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[var(--accent-gold)]/45" />
      </div>

      {/* Central Astrolabe & Plan B Circular Ruby Medallion */}
      <div className="relative w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center">
        {/* Outer 12-Tick Celestial Dial (Slow Clockwise) */}
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "gtDialCW 36s linear infinite" }}
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="0.75"
            opacity="0.34"
          />
          {DIAL_TICKS.map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="8"
              x2="100"
              y2={deg % 90 === 0 ? "16" : "12.5"}
              stroke="var(--accent-gold)"
              strokeWidth={deg % 90 === 0 ? "1.2" : "0.75"}
              opacity={deg % 90 === 0 ? "0.7" : "0.42"}
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
        </svg>

        {/* Inner Counter-Rotating Meridian Ring */}
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "gtDialCCW 26s linear infinite" }}
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="76"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="0.9"
            strokeDasharray="2 7"
            opacity="0.52"
          />
          {/* Cardinal 4-point tiny diamond markers */}
          <polygon points="100,21 102.5,24 100,27 97.5,24" fill="var(--accent-gold)" opacity="0.65" />
          <polygon points="100,173 102.5,176 100,179 97.5,176" fill="var(--accent-gold)" opacity="0.65" />
        </svg>

        {/* Sovereign Starry Deep Indigo Emblem Tile */}
        <div
          className="relative w-[112px] h-[112px] rounded-[3px] flex items-center justify-center border overflow-hidden"
          style={{
            backgroundColor: "#284664",
            borderColor: "rgba(223, 199, 154, 0.58)",
            animation: "gtTileRise 0.62s cubic-bezier(0.22,1,0.36,1) 0.08s both",
          }}
        >
          <svg
            viewBox="0 0 40 40"
            width={112}
            height={112}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <clipPath id={clipId}>
                <circle cx="20" cy="20.2" r="4.95" />
              </clipPath>
            </defs>

            {/* Animated Tarot Card Outer Frame Trace */}
            <rect
              x="7.4"
              y="3.5"
              width="25.2"
              height="33"
              rx="2.5"
              stroke="var(--gold-on-dark)"
              strokeWidth="1.15"
              strokeDasharray="122"
              style={{
                animation: "gtFrameTrace 0.8s cubic-bezier(0.22,1,0.36,1) 0.16s both",
              }}
            />

            {/* Corner Bezel Brackets */}
            <path
              d="M9.6 8.0V5.7H11.9 M30.4 8.0V5.7H28.1 M9.6 32.0V34.3H11.9 M30.4 32.0V34.3H28.1"
              stroke="var(--gold-on-dark)"
              strokeWidth="0.8"
              strokeLinecap="square"
              style={{ animation: "gtSubtitleFade 0.45s ease-out 0.35s both" }}
            />

            {/* Upper Crescent Moon */}
            <path
              d="M21.45 6.45 A2.15 2.15 0 1 0 21.45 10.15 A1.68 1.68 0 1 1 21.45 6.45 Z"
              fill="var(--gold-on-dark)"
              style={{ animation: "gtSubtitleFade 0.5s ease-out 0.38s both" }}
            />

            {/* Calligraphic GENSHU Enso Halo Unfurling */}
            <g
              style={{
                transformOrigin: "20px 20.2px",
                animation: "gtEnsoUnfurl 0.72s cubic-bezier(0.22,1,0.36,1) 0.24s both",
              }}
            >
              <g transform="translate(9.2 9.4) scale(0.54)">
                <path d={GENSHU_ENSO_PATH} fill="#f7f2e8" />
              </g>
            </g>

            {/* Concentric Awakening Ripple Ring */}
            <circle
              cx="20"
              cy="20.2"
              r="5.73"
              stroke="var(--gold-on-dark)"
              strokeWidth="0.65"
              style={{
                transformOrigin: "20px 20.2px",
                animation: "gtRubyPulse 0.95s cubic-bezier(0.22,1,0.36,1) 0.52s both",
              }}
            />

            {/* Circular Brilliant-Cut Crimson Ruby Pivot Eye */}
            <g
              style={{
                transformOrigin: "20px 20.2px",
                animation: "gtRubyAwaken 0.58s cubic-bezier(0.22,1,0.36,1) 0.42s both",
              }}
            >
              <circle
                cx="20"
                cy="20.2"
                r="5.73"
                stroke="var(--gold-on-dark)"
                strokeWidth="0.58"
                opacity="0.88"
              />
              <g clipPath={`url(#${clipId})`}>
                <circle cx="20" cy="20.2" r="4.95" fill="#b04038" />
                <path d="M15.8 24.0 L23.8 16.0 L26.0 26.2 Z" fill="#871b22" />
                <polygon points={RUBY_OCTAGON_TABLE} fill="#b04038" />
                <polygon points={RUBY_SPECULAR_FACET} fill="#e8949a" opacity="0.88" />
              </g>
              <polygon
                points={RUBY_CENTER_SPARK}
                fill="#f7f2e8"
                style={{
                  transformOrigin: "20px 20.2px",
                  animation: "gtSparkTwinkle 0.45s ease-out 0.68s both",
                }}
              />
            </g>

            {/* Lower 8-Point Tarot Star */}
            <polygon
              points={EIGHT_POINT_STAR}
              fill="var(--gold-on-dark)"
              style={{ animation: "gtSubtitleFade 0.5s ease-out 0.44s both" }}
            />
          </svg>
        </div>
      </div>

      {/* Ceremonial Typographic Lockup */}
      <div className="mt-8 text-center px-6">
        <div className="inline-flex items-center text-[22px] sm:text-[26px] font-semibold tracking-[0.28em] font-display-latin text-[var(--text-main)]">
          <span
            style={{
              animation: "gtLeftWord 0.58s cubic-bezier(0.22,1,0.36,1) 0.52s both",
            }}
          >
            GENSHU
          </span>
          <span
            className="mx-3.5 inline-block w-px h-5 bg-[var(--accent-gold)]"
            style={{
              transformOrigin: "center",
              animation: "gtDividerDraw 0.45s ease-out 0.46s both",
            }}
            aria-hidden="true"
          />
          <span
            className="text-[var(--accent-starlight)]"
            style={{
              animation: "gtRightWord 0.58s cubic-bezier(0.22,1,0.36,1) 0.52s both",
            }}
          >
            TAROT
          </span>
        </div>

        <p
          className="mt-2.5 text-[12.5px] font-serif-editorial tracking-[0.32em] text-[var(--text-secondary)]"
          style={{ animation: "gtSubtitleFade 0.55s ease-out 0.7s both" }}
        >
          玄樞塔羅
        </p>

        {/* Live Offline Sanctuary Time & Lunar Phase Whisper */}
        <p
          className="mt-3 text-[12px] tracking-[0.14em] text-[var(--text-muted)] tabular-nums"
          style={{ animation: "gtSubtitleFade 0.55s ease-out 0.86s both" }}
        >
          {sanctuaryTime.greeting} · {lunar.name}（月明 {lunar.illuminationPct}%）
        </p>
      </div>

      {/* Fine Tea-Gold Ceremonial Progress Hairline */}
      <div
        aria-hidden="true"
        className="mt-7 w-28 h-[1.5px] rounded-full bg-[var(--border-subtle)] overflow-hidden"
      >
        <div
          className="h-full w-full bg-[var(--accent-gold)]"
          style={{
            transformOrigin: "center",
            animation: "gtHairlineFill 1.45s cubic-bezier(0.22,1,0.36,1) 0.25s both",
          }}
        />
      </div>

      <span
        className="mt-8 text-[11.5px] tracking-[0.2em] text-[var(--text-muted)]"
        style={{ animation: "gtSubtitleFade 0.5s ease-out 0.95s both" }}
      >
        輕觸畫面立即啟扉
      </span>
    </div>
  );
}
