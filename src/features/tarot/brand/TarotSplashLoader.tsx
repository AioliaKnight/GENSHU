"use client";

import React, { useEffect, useId, useState } from "react";
import { GENSHU_ENSO_PATH } from "@/lib/palette";
import { TAROT_APP_CONFIG } from "../app/standaloneConfig";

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

/**
 * GENSHU | TAROT — Official CIS v7.5 Pure-Flat Launch Animation (Plan B Circular Ruby)
 * Renders directly on GENSHU's live Yang (汝窯素宣) or Yin (松煙墨硯) --bg-page
 * canvas so entering the Tarot App produces zero jarring black-screen flash.
 */
export function TarotSplashLoader({
  enabled,
  forceShow = false,
  onComplete,
}: TarotSplashLoaderProps) {
  const clipId = useId();
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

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

    const fadeTimer = window.setTimeout(() => setFading(true), 920);
    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1240);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [enabled, forceShow, onComplete]);

  if (!visible) return null;

  const handleSkip = () => {
    setFading(true);
    window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 160);
  };

  return (
    <div
      role="status"
      aria-label="GENSHU | TAROT 載入中"
      onClick={handleSkip}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center cursor-pointer select-none transition-opacity duration-300 bg-[var(--bg-page)] ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <style>{`
        @keyframes gtCisRingRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gtCisEmblemIn {
          0% { opacity: 0; transform: scale(0.92); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes gtCisRubyPop {
          0% { opacity: 0; transform: scale(0.5); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes gtCisWordRise {
          0% { opacity: 0; transform: translateY(7px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Pure-Flat Plan B Circular Ruby Medallion */}
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Subtle rotating tea-gold compass ring */}
        <svg
          viewBox="0 0 144 144"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "gtCisRingRotate 20s linear infinite" }}
        >
          <circle
            cx="72"
            cy="72"
            r="68"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="1"
            strokeDasharray="2 6"
            opacity="0.5"
          />
        </svg>

        {/* Starry Deep Indigo Tile + Tarot Frame + Enso Halo + Circular Crimson Ruby */}
        <div
          className="w-[104px] h-[104px] rounded-2xl flex items-center justify-center border overflow-hidden"
          style={{
            backgroundColor: "#182635",
            borderColor: "rgba(201, 166, 107, 0.5)",
            animation: "gtCisEmblemIn 0.52s ease-out forwards",
          }}
        >
          <svg
            viewBox="0 0 40 40"
            width={104}
            height={104}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <clipPath id={clipId}>
                <circle cx="20" cy="20.2" r="4.95" />
              </clipPath>
            </defs>
            <rect
              x="7.4"
              y="3.5"
              width="25.2"
              height="33"
              rx="2.5"
              stroke="#c9a66b"
              strokeWidth="1.15"
            />
            <path
              d="M9.6 8.0V5.7H11.9 M30.4 8.0V5.7H28.1 M9.6 32.0V34.3H11.9 M30.4 32.0V34.3H28.1"
              stroke="#c9a66b"
              strokeWidth="0.8"
              strokeLinecap="square"
            />
            <path
              d="M21.45 6.45 A2.15 2.15 0 1 0 21.45 10.15 A1.68 1.68 0 1 1 21.45 6.45 Z"
              fill="#c9a66b"
            />
            <g transform="translate(9.2 9.4) scale(0.54)">
              <path d={GENSHU_ENSO_PATH} fill="#f7f3eb" />
            </g>
            <g
              style={{
                transformOrigin: "20px 20.2px",
                animation: "gtCisRubyPop 0.48s ease-out 0.16s both",
              }}
            >
              <circle
                cx="20"
                cy="20.2"
                r="5.73"
                stroke="#c9a66b"
                strokeWidth="0.58"
                opacity="0.85"
              />
              <g clipPath={`url(#${clipId})`}>
                <circle cx="20" cy="20.2" r="4.95" fill="#b82931" />
                <path d="M15.8 24.0 L23.8 16.0 L26.0 26.2 Z" fill="#871b22" />
                <polygon points={RUBY_OCTAGON_TABLE} fill="#b82931" />
                <polygon points={RUBY_SPECULAR_FACET} fill="#e8949a" opacity="0.88" />
              </g>
              <polygon points={RUBY_CENTER_SPARK} fill="#f7f3eb" />
            </g>
            <polygon points={EIGHT_POINT_STAR} fill="#c9a66b" />
          </svg>
        </div>
      </div>

      {/* CIS Cinzel Lockup */}
      <div
        className="mt-7 text-center"
        style={{ animation: "gtCisWordRise 0.5s ease-out 0.12s both" }}
      >
        <div className="inline-flex items-center text-[22px] sm:text-[25px] font-semibold tracking-[0.26em] font-display-latin text-[var(--text-main)]">
          GENSHU
          <span
            className="mx-3 inline-block w-px h-5 bg-[var(--accent-gold)] opacity-60"
            aria-hidden="true"
          />
          <span className="text-[var(--accent-starlight)]">TAROT</span>
        </div>
        <p className="mt-2.5 text-[11.5px] tracking-[0.24em] text-[var(--text-muted)]">
          玄樞塔羅
        </p>
      </div>

      <span className="mt-10 text-[11px] tracking-[0.18em] text-[var(--text-muted)] opacity-75">
        輕觸畫面立即進入
      </span>
    </div>
  );
}
