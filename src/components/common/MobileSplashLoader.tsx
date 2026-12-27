"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GenshuLogoReveal } from "@/components/brand/GenshuMotion";

const PWA_SPLASH_SESSION_KEY = "genshu_pwa_splash_v3";

function isStandalonePwa(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  const byDisplayMode =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(display-mode: standalone)").matches;
  return byDisplayMode || nav.standalone === true;
}

/**
 * GENSHU · 玄樞 — Two-Layer Opening Ritual & Route Loading Experience (Motion VI)
 * - Layer A: Standalone PWA cold-launch Motion VI ritual (`GenshuLogoReveal`, quick 1.6s mode,
 *   skipped on `/tarot-app` which runs its own `TarotSplashLoader`, zero SSR/LCP impact on web).
 * - Layer B: Ultra-thin 2.5px tea-gold-to-celadon top route progress line on internal navigation.
 */
export function MobileSplashLoader() {
  const pathname = usePathname();
  const [splashState, setSplashState] = useState<"idle" | "visible" | "exiting">("idle");
  const [routeLoading, setRouteLoading] = useState(false);
  const prevPathRef = useRef(pathname);
  const routeTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const handleSkip = useCallback(() => {
    setSplashState((prev) => {
      if (prev !== "visible") return prev;
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = window.setTimeout(() => setSplashState("idle"), 260);
      return "exiting";
    });
  }, []);

  // Layer A: Standalone PWA cold-launch Motion VI opening ritual
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname?.startsWith("/tarot-app") || pathname?.startsWith("/living-app")) return;
    if (!isStandalonePwa()) return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(PWA_SPLASH_SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(PWA_SPLASH_SESSION_KEY, "1");
    } catch {
      return;
    }

    setSplashState("visible");
    exitTimerRef.current = window.setTimeout(() => setSplashState("exiting"), 1650);
    doneTimerRef.current = window.setTimeout(() => setSplashState("idle"), 2050);

    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
    };
  }, [pathname]);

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

      {/* Layer A: Standalone PWA Cold-Launch Motion VI Opening Ritual */}
      {splashState !== "idle" && (
        <div
          role="status"
          aria-label="正在啟動 GENSHU · 玄樞"
          onClick={handleSkip}
          className={`fixed inset-0 z-[115] h-dvh w-full cursor-pointer select-none flex flex-col items-center justify-center px-6 bg-[var(--bg-page)] transition-all duration-[400ms] no-print ${
            splashState === "exiting"
              ? "opacity-0 scale-[1.015] pointer-events-none"
              : "opacity-100 scale-100"
          }`}
          style={{
            transitionTimingFunction: "var(--ease-genshu-settle)",
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
        >
          <div
            aria-hidden="true"
            className="ritual-corner-frame fixed inset-4 pointer-events-none opacity-65"
          />
          <GenshuLogoReveal mode="quick" showMotto />
        </div>
      )}
    </>
  );
}
