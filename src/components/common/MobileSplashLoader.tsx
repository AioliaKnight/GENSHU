"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const SPLASH_SESSION_KEY = "genshu_mobile_splash_v1";

/**
 * GENSHU · 玄樞 — Two-Layer Mobile & Route Loading Experience (CIS v6.2)
 * - Layer A: Mobile-only first-session Enso-Taiji ink-arc splash (pure SVG + CSS, ~850ms, zero SSR blocking).
 * - Layer B: Ultra-thin 2px tea-gold top route progress line on internal navigation.
 */
export function MobileSplashLoader() {
  const pathname = usePathname();
  const [splashState, setSplashState] = useState<"idle" | "visible" | "exiting">("idle");
  const [routeLoading, setRouteLoading] = useState(false);
  const prevPathRef = useRef(pathname);
  const routeTimerRef = useRef<number | null>(null);

  // Layer A: Mobile-only first-session brand splash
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

    setSplashState("visible");
    const exitTimer = window.setTimeout(() => setSplashState("exiting"), 760);
    const doneTimer = window.setTimeout(() => setSplashState("idle"), 1160);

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
      {/* Layer B: Ultra-thin 2px Tea-Gold Top Route Progress Bar */}
      {routeLoading && (
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 z-[120] h-[2.5px] pointer-events-none overflow-hidden bg-transparent no-print"
        >
          <div className="h-full w-full genshu-route-bar" />
        </div>
      )}

      {/* Layer A: Mobile First-Session Enso-Taiji Brand Splash */}
      {splashState !== "idle" && (
        <div
          role="status"
          aria-label="正在載入 GENSHU · 玄樞"
          className={`fixed inset-0 z-[115] md:hidden pointer-events-none flex flex-col items-center justify-center px-6 bg-[var(--bg-page)] transition-opacity duration-300 no-print ${
            splashState === "exiting" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="relative flex flex-col items-center gap-4">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 overflow-visible"
                aria-hidden="true"
              >
                {/* Faint Celestial Meridian Ring */}
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="var(--accent-gold)"
                  strokeOpacity="0.28"
                  strokeWidth="0.9"
                  strokeDasharray="3 4"
                  className="genshu-loader-orbit"
                />
                {/* Enso Brush Arc Draw */}
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  fill="none"
                  stroke="var(--text-main)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray="252"
                  strokeDashoffset="252"
                  transform="rotate(-115 60 60)"
                  className="genshu-splash-arc"
                />
                {/* Tea-Gold Pivot Dot */}
                <circle
                  cx="60"
                  cy="60"
                  r="4.5"
                  fill="var(--accent-gold)"
                  className="genshu-splash-pivot"
                />
              </svg>
            </div>

            <div className="text-center space-y-1 genshu-splash-text">
              <div className="flex items-center justify-center gap-2">
                <span className="font-display-latin text-xl font-bold tracking-[0.22em] text-[var(--text-main)]">
                  GENSHU
                </span>
                <span className="tone-gold font-bold">·</span>
                <span className="font-serif-editorial text-lg font-bold tracking-[0.14em] text-[var(--text-main)]">
                  玄樞
                </span>
              </div>
              <p className="text-[11px] tracking-[0.16em] text-[var(--text-muted)]">
                你的天賦出廠手冊 · 東西十脈映照
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
