"use client";

import { useEffect, useState } from "react";

const APP_HOME_SESSION_KEY = "genshu_app_home_session_v1";

/**
 * Detect whether the app is currently running as an installed standalone PWA
 * (iOS Home Screen, Android TWA/PWA, or Desktop installed PWA).
 * Returns `false` during SSR and on regular desktop/mobile web browsers.
 */
export function useIsStandalonePwa(): boolean {
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mqStandalone = window.matchMedia?.("(display-mode: standalone)");
    const mqMinimalUi = window.matchMedia?.("(display-mode: minimal-ui)");

    const check = () => {
      const navStandalone = Boolean(
        (window.navigator as Navigator & { standalone?: boolean }).standalone
      );
      setIsStandalone(
        Boolean(mqStandalone?.matches || mqMinimalUi?.matches || navStandalone)
      );
    };

    check();
    mqStandalone?.addEventListener?.("change", check);
    mqMinimalUi?.addEventListener?.("change", check);

    return () => {
      mqStandalone?.removeEventListener?.("change", check);
      mqMinimalUi?.removeEventListener?.("change", check);
    };
  }, []);

  return isStandalone;
}

/**
 * Mark or clear whether the current browser tab entered via APP Home (`/home`).
 * Ensures tapping Studio pages from `/home` keeps all "首頁" buttons returning to `/home`
 * instead of unexpectedly kicking the user back to the web marketing landing page (`/`).
 */
export function markAppHomeSession(active: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (active) {
      window.sessionStorage.setItem(APP_HOME_SESSION_KEY, "1");
    } else {
      window.sessionStorage.removeItem(APP_HOME_SESSION_KEY);
    }
  } catch {
    // ignore private-mode storage errors
  }
}

/**
 * Resolve the canonical home route for the current browsing context:
 * - Standalone PWA, mobile browser viewport (<768px), OR session entered via `/home` -> `"/home"`
 * - Regular desktop web browser entered via `/` -> `"/"`
 */
export function usePreferredHomeHref(): { homeHref: "/home" | "/"; isAppContext: boolean } {
  const isStandalone = useIsStandalonePwa();
  const [fromAppHome, setFromAppHome] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      setFromAppHome(window.sessionStorage.getItem(APP_HOME_SESSION_KEY) === "1");
    } catch {
      setFromAppHome(false);
    }

    const mqMobile = window.matchMedia?.("(max-width: 767px)");
    const updateMobile = () => setIsMobileViewport(Boolean(mqMobile?.matches));
    updateMobile();
    mqMobile?.addEventListener?.("change", updateMobile);
    return () => {
      mqMobile?.removeEventListener?.("change", updateMobile);
    };
  }, []);

  const isAppContext = isStandalone || fromAppHome || isMobileViewport;
  return {
    homeHref: isAppContext ? "/home" : "/",
    isAppContext,
  };
}
