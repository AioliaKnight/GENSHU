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
 * Calm Guan-Kiln Deep Indigo (#162536 / #284664) ground, crisp hairline rotating ring,
 * pure-flat sculptural Enso-Taiji reveal with antique tea-gold pivot dot (#c9a66b),
 * and Cinzel GENSHU | TAROT lockup (~1.15s total, tap-to-skip, reduced-motion safe).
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
        if (window.sessionStorage.getItem(TAROT_APP_CONFIG.storageKeys.splashSeenSession) === "1") {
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
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center cursor-pointer select-none transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: "#141D29" }}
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
        @keyframes gtCisPivotPop {
          0% { opacity: 0; transform: scale(0.4); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes gtCisWordRise {
          0% { opacity: 0; transform: translateY(7px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Pure-Flat CIS Enso-Taiji Medallion */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Subtle rotating hairline compass track */}
        <svg
          viewBox="0 0 128 128"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "gtCisRingRotate 18s linear infinite" }}
        >
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke={tarotKiln.pivotHex}
            strokeWidth="1"
            strokeDasharray="2 5"
            opacity="0.55"
          />
        </svg>

        {/* Official Guan-Kiln Deep Indigo Tile + Sculptural Enso-Taiji */}
        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center border"
          style={{
            backgroundColor: tarotKiln.tileHex,
            borderColor: "rgba(201, 166, 107, 0.45)",
            animation: "gtCisEmblemIn 0.55s ease-out forwards",
          }}
        >
          <svg
            viewBox="0 0 40 40"
            width={72}
            height={72}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d={GENSHU_ENSO_PATH} fill={tarotKiln.lineHex} />
            <path d={GENSHU_TAIJI_PATH} fill={tarotKiln.lineHex} />
            <circle
              cx="21.55"
              cy="15.24"
              r="2.22"
              fill={tarotKiln.pivotHex}
              style={{
                transformOrigin: "21.55px 15.24px",
                animation: "gtCisPivotPop 0.5s ease-out 0.2s both",
              }}
            />
            <circle cx="18.45" cy="24.76" r="1.70" fill={tarotKiln.tileHex} />
          </svg>
        </div>
      </div>

      {/* CIS Cinzel Lockup */}
      <div
        className="mt-7 text-center"
        style={{ animation: "gtCisWordRise 0.5s ease-out 0.14s both" }}
      >
        <div
          className="inline-flex items-center text-[22px] sm:text-[25px] font-semibold tracking-[0.26em]"
          style={{
            fontFamily: "var(--font-latin-display, 'Cinzel', Georgia, serif)",
            color: "#DFC79A",
          }}
        >
          GENSHU
          <span
            className="mx-3 inline-block w-px h-5 bg-[#c9a66b]/55"
            aria-hidden="true"
          />
          <span style={{ color: "#F7F3EB" }}>TAROT</span>
        </div>
        <p className="mt-2.5 text-[11.5px] tracking-[0.24em] text-stone-300/80">
          玄樞塔羅 · 官窯深靛典藏
        </p>
      </div>

      <span className="mt-10 text-[11px] tracking-[0.18em] text-stone-400/70">
        輕觸畫面立即進入
      </span>
    </div>
  );
}
