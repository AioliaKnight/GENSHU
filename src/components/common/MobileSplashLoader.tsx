"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GENSHU_ENSO_PATH, GENSHU_TAIJI_PATH } from "@/components/common/BrandEmblem";

const SPLASH_SESSION_KEY = "genshu_mobile_splash_v2";

/**
 * GENSHU · 玄樞 — Two-Layer Opening Ritual & Route Loading Experience (CIS v6.3)
 * - Layer A: Mobile first-session Song-edition F6 Celadon Enso-Taiji seal-unfolding ritual (~460ms exit / 760ms total, zero SSR blocking).
 * - Layer B: Ultra-thin 2.5px tea-gold-to-celadon top route progress line on internal navigation.
 */
export function MobileSplashLoader() {
  const pathname = usePathname();
  const [splashState, setSplashState] = useState<"idle" | "visible" | "exiting">("idle");
  const [isObsidianSplash, setIsObsidianSplash] = useState(false);
  const [routeLoading, setRouteLoading] = useState(false);
  const prevPathRef = useRef(pathname);
  const routeTimerRef = useRef<number | null>(null);

  // Layer A: Mobile-only first-session Song-edition opening ritual
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobileViewport = window.innerWidth < 768;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isMobileViewport || prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      return;
    }

    setIsObsidianSplash(
      typeof document !== "undefined" && document.documentElement.classList.contains("theme-ink")
    );
    setSplashState("visible");
    const exitTimer = window.setTimeout(() => setSplashState("exiting"), 460);
    const doneTimer = window.setTimeout(() => setSplashState("idle"), 760);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  // Layer B: Instant tea-gold top progress line on internal link navigation
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setRouteLoading(false);
      if (routeTimerRef.current) {
        window.clearTimeout(routeTimerRef.current);
        routeTimerRef.current = null;
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (!href.startsWith("/") || href.startsWith("//") || anchor.target === "_blank") return;
      const nextPath = href.split("?")[0].split("#")[0];
      if (nextPath === pathname) return;

      setRouteLoading(true);
      if (routeTimerRef.current) window.clearTimeout(routeTimerRef.current);
      routeTimerRef.current = window.setTimeout(() => {
        setRouteLoading(false);
      }, 2400);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (routeTimerRef.current) window.clearTimeout(routeTimerRef.current);
    };
  }, [pathname]);

  return (
    <>
      {/* Layer B: Ultra-thin Tea-Gold Top Route Progress Bar */}
      {routeLoading && (
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 z-[120] h-[2.5px] pointer-events-none overflow-hidden bg-transparent no-print"
        >
          <div className="h-full w-full genshu-route-bar" />
        </div>
      )}

      {/* Layer A: Mobile First-Session Song-Edition F6 Celadon Enso-Taiji Opening Ritual */}
      {splashState !== "idle" && (
        <div
          role="status"
          aria-label="正在開卷載入 GENSHU · 玄樞"
          className={`fixed inset-0 z-[115] md:hidden pointer-events-none flex flex-col items-center justify-center px-6 bg-[var(--bg-page)] transition-opacity duration-350 no-print ${
            splashState === "exiting" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Subtle Archival Corner Hairlines */}
          <div
            aria-hidden="true"
            className="ritual-corner-frame fixed inset-4 pointer-events-none opacity-65"
          />

          <div className="relative flex flex-col items-center gap-5">
            {/* Celestial Armillary Halo + Authentic F6 Celadon Seal */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="absolute inset-0 w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Faint Antique Tea-Gold Meridian Ring */}
                <circle
                  cx="70"
                  cy="70"
                  r="62"
                  fill="none"
                  stroke="var(--accent-gold)"
                  strokeOpacity="0.34"
                  strokeWidth="0.9"
                  strokeDasharray="2.5 5"
                  className="genshu-loader-orbit"
                />
                {/* Four Cardinal Registration Hairlines */}
                <line x1="70" y1="2" x2="70" y2="10" stroke="var(--accent-gold)" strokeOpacity="0.55" strokeWidth="1" />
                <line x1="70" y1="130" x2="70" y2="138" stroke="var(--accent-gold)" strokeOpacity="0.55" strokeWidth="1" />
                <line x1="2" y1="70" x2="10" y2="70" stroke="var(--accent-gold)" strokeOpacity="0.55" strokeWidth="1" />
                <line x1="130" y1="70" x2="138" y2="70" stroke="var(--accent-gold)" strokeOpacity="0.55" strokeWidth="1" />
                {/* Sweeping Celadon Ink Arc */}
                <circle
                  cx="70"
                  cy="70"
                  r="48"
                  fill="none"
                  stroke="var(--accent-brand)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="252"
                  strokeDashoffset="252"
                  transform="rotate(-115 70 70)"
                  className="genshu-splash-arc"
                />
              </svg>

              {/* Authentic Original Enso-Taiji Medallion — Song Ru-Celadon (Yang) or Obsidian Gold (Yin) */}
              <div
                className={`relative z-10 w-16 h-16 rounded-[3px] flex items-center justify-center genshu-enso-reveal ${
                  isObsidianSplash
                    ? "bg-[#161513] text-[var(--gold-on-dark)] border border-[var(--gold-on-dark)]/35"
                    : "bg-[#3a6d66] text-[#f8f5ee]"
                }`}
              >
                <svg
                  viewBox="0 0 40 40"
                  width={52}
                  height={52}
                  fill="none"
                  aria-hidden="true"
                  className="select-none"
                >
                  <path d={GENSHU_ENSO_PATH} fill="currentColor" />
                  <path d={GENSHU_TAIJI_PATH} fill="currentColor" />
                  <circle
                    cx="21.55"
                    cy="15.24"
                    r="2.22"
                    fill="#dc6046"
                    className="genshu-seal-stamp"
                    style={{ transformOrigin: "21.55px 15.24px", animationDelay: "180ms" }}
                  />
                  <circle
                    cx="18.45"
                    cy="24.76"
                    r="1.70"
                    fill={isObsidianSplash ? "#161513" : "#3a6d66"}
                  />
                </svg>
              </div>
            </div>

            {/* CIS v7.0 Proposal 02 Stacked Monograph Lockup + Cinnabar Opening Seal */}
            <div className="text-center space-y-2.5 genshu-splash-text">
              <div
                className={`font-display-latin text-[22px] font-semibold tracking-[0.28em] leading-none ${
                  isObsidianSplash ? "text-[var(--gold-on-dark)]" : "text-[var(--text-main)]"
                }`}
              >
                GENSHU
              </div>
              <div className="cis-divider-gold genshu-meridian-sweep" aria-hidden="true">
                <span
                  className={`w-1.5 h-1.5 rotate-45 shrink-0 ${
                    isObsidianSplash ? "bg-[var(--gold-on-dark)]" : "bg-[var(--accent-gold)]/75"
                  }`}
                />
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="font-serif-editorial text-lg font-semibold tracking-[0.24em] text-[var(--text-main)]">
                  玄樞
                </span>
                <span
                  className="seal-stamp seal-solid seal-stamp-hanko text-[11.5px] genshu-seal-stamp"
                  style={{ animationDelay: "260ms" }}
                >
                  開卷
                </span>
              </div>
              <p className="text-[11.5px] font-serif-editorial tracking-[0.18em] text-[var(--text-muted)]">
                天文實算 × 東西十脈自我覺察書房
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
