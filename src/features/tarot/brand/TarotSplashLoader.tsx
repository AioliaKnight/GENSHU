"use client";

import React, { useEffect, useState } from "react";
import { TAROT_APP_CONFIG } from "../app/standaloneConfig";

interface TarotSplashLoaderProps {
  enabled: boolean;
  forceShow?: boolean;
  onComplete?: () => void;
}

/**
 * GENSHU | TAROT Launch Animation
 * Deep obsidian curtain -> rotating champagne-gold armillary rings -> crimson ruby ignition ->
 * Cinzel wordmark fade-in (~1.15s total). Respects prefers-reduced-motion, tap-to-skip,
 * and plays at most once per browser session unless forceShow is true.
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
    }, 1260);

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
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center cursor-pointer select-none transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 44%, #1B1813 0%, #0E0D0B 56%, #080706 100%)",
      }}
    >
      <style>{`
        @keyframes gtSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gtSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes gtRubyPulse {
          0% { transform: scale(0.75); opacity: 0.35; }
          60% { transform: scale(1.06); opacity: 1; }
          100% { transform: scale(1); opacity: 0.96; }
        }
        @keyframes gtFadeRise {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Animated Armillary Medallion */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Outer rotating gold ring */}
        <svg
          viewBox="0 0 128 128"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "gtSpinSlow 14s linear infinite" }}
        >
          <defs>
            <linearGradient id="gt-splash-gold" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F1DEB4" />
              <stop offset="50%" stopColor="#C7A66B" />
              <stop offset="100%" stopColor="#8A6E40" />
            </linearGradient>
          </defs>
          <circle cx="64" cy="64" r="56" fill="none" stroke="url(#gt-splash-gold)" strokeWidth="1.6" opacity="0.92" />
          <circle cx="64" cy="64" r="47" fill="none" stroke="url(#gt-splash-gold)" strokeWidth="1.1" strokeDasharray="2.5 4.2" opacity="0.82" />
          <path d="M64 3L67.5 16L64 12.5L60.5 16L64 3Z" fill="url(#gt-splash-gold)" />
          <path d="M64 125L67.5 112L64 115.5L60.5 112L64 125Z" fill="url(#gt-splash-gold)" />
          <path d="M3 64L16 60.5L12.5 64L16 67.5L3 64Z" fill="url(#gt-splash-gold)" />
          <path d="M125 64L112 60.5L115.5 64L112 67.5L125 64Z" fill="url(#gt-splash-gold)" />
        </svg>

        {/* Inner counter-rotating elliptical orbits */}
        <svg
          viewBox="0 0 128 128"
          className="absolute inset-0 w-full h-full"
          style={{ animation: "gtSpinReverse 10s linear infinite" }}
        >
          <ellipse cx="64" cy="64" rx="38" ry="17" transform="rotate(-32 64 64)" fill="none" stroke="#D2B47C" strokeWidth="1.3" opacity="0.85" />
          <ellipse cx="64" cy="64" rx="38" ry="17" transform="rotate(32 64 64)" fill="none" stroke="#B69358" strokeWidth="1.1" opacity="0.65" />
        </svg>

        {/* Crimson ruby cabochon ignition core */}
        <div
          className="relative w-10 h-10 rounded-full flex items-center justify-center border border-[#D8BC88]/80"
          style={{
            background: "radial-gradient(circle at 38% 34%, #EE424E 0%, #9E1B24 55%, #43060B 100%)",
            boxShadow: "0 0 28px rgba(178, 30, 42, 0.55), inset 0 1px 4px rgba(255, 224, 226, 0.55)",
            animation: "gtRubyPulse 0.85s ease-out forwards",
          }}
        >
          <span className="w-2.5 h-1.5 rounded-full bg-rose-100/70 -translate-x-1 -translate-y-1 -rotate-25" />
        </div>
      </div>

      {/* Wordmark Reveal */}
      <div
        className="mt-7 text-center"
        style={{ animation: "gtFadeRise 0.55s ease-out 0.12s both" }}
      >
        <div
          className="text-[22px] sm:text-[26px] font-semibold tracking-[0.28em]"
          style={{
            fontFamily: "var(--font-latin-display, 'Cinzel', Georgia, serif)",
            color: "#DFC48E",
          }}
        >
          GENSHU
          <span className="mx-2.5 opacity-45 font-light">|</span>
          <span style={{ color: "#F6EBD2" }}>TAROT</span>
        </div>
        <p className="mt-2.5 text-[11.5px] tracking-[0.28em] text-stone-400">
          玄樞塔羅 · 1909 偉特典藏
        </p>
      </div>

      <span className="mt-10 text-[11px] tracking-[0.18em] text-stone-500">
        輕觸畫面立即進入
      </span>
    </div>
  );
}
