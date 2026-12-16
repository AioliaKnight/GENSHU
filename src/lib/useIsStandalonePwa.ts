"use client";

import { useEffect, useState } from "react";

/**
 * Detects whether the app is currently running inside an installed PWA
 * (standalone / minimal-ui display mode or iOS Home Screen web app).
 * Returns `false` on standard desktop/mobile web browsers so web headers
 * don't show redundant "APP 首頁" chrome.
 */
export function useIsStandalonePwa(): boolean {
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqStandalone = window.matchMedia("(display-mode: standalone)");
    const mqMinimal = window.matchMedia("(display-mode: minimal-ui)");

    const sync = () => {
      const iosStandalone = Boolean(
        (window.navigator as Navigator & { standalone?: boolean }).standalone
      );
      setIsStandalone(mqStandalone.matches || mqMinimal.matches || iosStandalone);
    };

    sync();
    mqStandalone.addEventListener("change", sync);
    mqMinimal.addEventListener("change", sync);
    return () => {
      mqStandalone.removeEventListener("change", sync);
      mqMinimal.removeEventListener("change", sync);
    };
  }, []);

  return isStandalone;
}
