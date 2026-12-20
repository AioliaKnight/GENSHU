"use client";

import React, { useEffect, useState } from "react";
import {
  GENSHU_ENSO_PATH,
  GENSHU_TAIJI_PATH,
  SUB_BRAND_KILN_PALETTE,
} from "@/lib/palette";
import { TAROT_APP_CONFIG } from "../app/standaloneConfig";

interface TarotSplashLoaderProps {
  enabled: boolean;
  forceShow?: boolean;
  onComplete?: () => void;
}

/**
 * GENSHU | TAROT — Official CIS v7.5 Pure-Flat Launch Animation
 * Renders directly on GENSHU's live Yang (汝窯素宣) or Yin (松煙墨硯) --bg-page
 * canvas so entering the Tarot App produces zero jarring black-screen flash.
 */
export function TarotSplashLoader({
  enabled,
  forceShow = false,
  onComplete,
}: TarotSplashLoaderProps) {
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

  const tarotKiln = SUB_BRAND_KILN_PALETTE.tarot;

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
          0% { opacity: 0; transform: scale(0.35); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes gtCisWordRise {
          0% { opacity: 0; transform: translateY(7px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Pure-Flat CIS Tarot + Ruby Medallion */}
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

        {/* Official Guan-Kiln Deep Indigo Tile + Tarot Frame + Enso-Taiji + Crimson Ruby */}
        <div
          className="w-[104px] h-[104px] rounded-2xl flex items-center justify-center border overflow-hidden"
          style={{
            backgroundColor: tarotKiln.tileHex,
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
            <rect
              x="8.2"
              y="3.8"
              width="23.6"
              height="32.4"
              rx="2.6"
              stroke={tarotKiln.pivotHex}
              strokeWidth="1.25"
            />
            <path
              d="M20 6.2L20.7 7.9L22.4 8.6L20.7 9.3L20 11.0L19.3 9.3L17.6 8.6L19.3 7.9Z"
              fill={tarotKiln.pivotHex}
            />
            <g transform="translate(10.4 10.4) scale(0.48)">
              <path d={GENSHU_ENSO_PATH} fill={tarotKiln.lineHex} />
              <path d={GENSHU_TAIJI_PATH} fill={tarotKiln.lineHex} />
              <g
                style={{
                  transformOrigin: "21.55px 15.24px",
                  animation: "gtCisRubyPop 0.48s ease-out 0.18s both",
                }}
              >
                <circle cx="21.55" cy="15.24" r="2.75" fill="#b82931" />
                <polygon
                  points="20.7,14.1 21.8,14.1 21.2,15.0"
                  fill="#f4b8bc"
                  opacity="0.82"
                />
              </g>
              <circle cx="18.45" cy="24.76" r="1.75" fill={tarotKiln.tileHex} />
            </g>
            <path
              d="M20 29.3L20.9 31.1L22.7 32.0L20.9 32.9L20 34.7L19.1 32.9L17.3 32.0L19.1 31.1Z"
              fill={tarotKiln.pivotHex}
            />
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
          玄樞塔羅 · 官窯深靛典藏
        </p>
      </div>

      <span className="mt-10 text-[11px] tracking-[0.18em] text-[var(--text-muted)] opacity-75">
        輕觸畫面立即進入
      </span>
    </div>
  );
}
