"use client";

import { useEffect } from "react";

const CHUNK_RELOAD_GUARD_KEY = "mingli_chunk_reload_at";
const SW_AUTO_RELOAD_GUARD_KEY = "mingli_sw_auto_reload_at";
const SW_EARLY_RELOAD_WINDOW_MS = 8_000;
const SW_RELOAD_GUARD_WINDOW_MS = 30_000;
const SW_UPDATE_COOLDOWN_MS = 60_000;
const SW_PERIODIC_CHECK_MS = 30 * 60_000;
const YANG_THEME_COLOR = "#e3dcd0";
const YIN_THEME_COLOR = "#11100e";

export const SW_UPDATE_READY_EVENT = "genshu:sw-update-ready";
export const SW_UPGRADE_REQUESTED_EVENT = "genshu:sw-upgrade-requested";
export const INSTALL_PROMPT_CHANGED_EVENT = "genshu:install-prompt-changed";

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredInstallPromptStore: BeforeInstallPromptEvent | null = null;

export function getDeferredInstallPrompt(): BeforeInstallPromptEvent | null {
  return deferredInstallPromptStore;
}

export function clearDeferredInstallPrompt(): void {
  deferredInstallPromptStore = null;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(INSTALL_PROMPT_CHANGED_EVENT));
  }
}

export function subscribeDeferredInstallPrompt(
  listener: (prompt: BeforeInstallPromptEvent | null) => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => listener(deferredInstallPromptStore);
  window.addEventListener(INSTALL_PROMPT_CHANGED_EVENT, handler);
  return () => window.removeEventListener(INSTALL_PROMPT_CHANGED_EVENT, handler);
}

function syncRuntimeThemeColorMeta(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const pathname = window.location.pathname || "";
  // Standalone child app (/tarot-app) owns its dedicated viewport themeColor
  if (pathname.startsWith("/tarot-app")) {
    const existing = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"][data-genshu-runtime="true"]'
    );
    existing?.remove();
    return;
  }
  const isYin = document.documentElement.classList.contains("theme-ink");
  const color = isYin ? YIN_THEME_COLOR : YANG_THEME_COLOR;
  let meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"][data-genshu-runtime="true"]'
  );
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.setAttribute("data-genshu-runtime", "true");
    document.head.appendChild(meta);
  }
  if (meta.content !== color) {
    meta.content = color;
  }
}

/**
 * Global PWA Service Worker Registrar (mounted once in RootLayout)
 *
 * - Captures `beforeinstallprompt` globally across all routes (`/`, `/home`, `/login`, studios)
 * - Registers `/sw.js` with throttled foreground/bfcache/periodic update checks
 * - Handles `CHUNK_STALE` messages from SW and runtime ChunkLoadError self-healing
 * - Synchronizes `<meta name="theme-color">` with manual Yang/Yin theme switches in standalone PWA
 * - Requests persistent storage, clears stale app badges on resume, and warms core offline routes
 */
export function PwaServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hostname === "story.genshu.app" || window.location.hostname === "story.localhost") {
      return;
    }

    // 1. Clean up cache-busting `_r` query param after PWA self-heal reload
    try {
      const curUrl = new URL(window.location.href);
      if (curUrl.searchParams.has("_r")) {
        curUrl.searchParams.delete("_r");
        window.history.replaceState(null, "", curUrl.pathname + curUrl.search + curUrl.hash);
      }
    } catch {
      // ignore URL errors
    }

    // 2. Capture `beforeinstallprompt` globally so route navigation never loses it
    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      deferredInstallPromptStore = e as BeforeInstallPromptEvent;
      window.dispatchEvent(new Event(INSTALL_PROMPT_CHANGED_EVENT));
    };
    const onAppInstalled = () => {
      clearDeferredInstallPrompt();
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);

    // 3. Dynamically sync iOS/Android PWA status bar theme-color with Yang/Yin glaze polarity
    syncRuntimeThemeColorMeta();
    const themeObserver = new MutationObserver(() => {
      syncRuntimeThemeColorMeta();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // 4. Request persistent storage & clear stale app badge in standalone mode
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    if (isStandalone && navigator.storage?.persist) {
      navigator.storage.persist().catch(() => {});
    }
    const clearAppBadgeSafe = () => {
      const navWithBadge = navigator as Navigator & { clearAppBadge?: () => Promise<void> };
      if (typeof navWithBadge.clearAppBadge === "function") {
        navWithBadge.clearAppBadge().catch(() => {});
      }
    };
    clearAppBadgeSafe();

    // 5. Self-heal stale cross-deployment dynamic JS chunk mismatches
    const recoverFromChunkError = (msg: string) => {
      if (!/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(msg)) {
        return;
      }
      try {
        const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_GUARD_KEY) || "0");
        if (Date.now() - lastReload < 15000) return;
        sessionStorage.setItem(CHUNK_RELOAD_GUARD_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }
      if (typeof caches !== "undefined") {
        caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
          .catch(() => {})
          .finally(() => window.location.reload());
      } else {
        window.location.reload();
      }
    };

    const onWindowError = (event: ErrorEvent) => {
      recoverFromChunkError(event.message || event.error?.message || "");
    };
    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg = typeof reason === "string" ? reason : reason?.message || "";
      recoverFromChunkError(msg);
    };
    window.addEventListener("error", onWindowError);
    window.addEventListener("unhandledrejection", onUnhandledRejection);

    if (!("serviceWorker" in navigator)) {
      return () => {
        themeObserver.disconnect();
        window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
        window.removeEventListener("appinstalled", onAppInstalled);
        window.removeEventListener("error", onWindowError);
        window.removeEventListener("unhandledrejection", onUnhandledRejection);
      };
    }

    let swReg: ServiceWorkerRegistration | null = null;
    let reloading = false;
    let hasController = Boolean(navigator.serviceWorker.controller);
    let userRequestedUpgrade = false;
    let lastUpdateCheckAt = 0;

    const notifyWaitingWorker = (worker: ServiceWorker) => {
      window.dispatchEvent(
        new CustomEvent<{ worker: ServiceWorker }>(SW_UPDATE_READY_EVENT, {
          detail: { worker },
        })
      );
    };

    const checkSwUpdateThrottled = () => {
      if (!swReg) return;
      const now = Date.now();
      if (now - lastUpdateCheckAt < SW_UPDATE_COOLDOWN_MS) return;
      lastUpdateCheckAt = now;
      swReg.update().catch(() => {});
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        clearAppBadgeSafe();
        checkSwUpdateThrottled();
      }
    };
    const onPageShow = () => {
      clearAppBadgeSafe();
      checkSwUpdateThrottled();
    };
    const onUpgradeRequested = () => {
      userRequestedUpgrade = true;
    };
    const onControllerChange = () => {
      if (userRequestedUpgrade && !reloading) {
        reloading = true;
        window.location.reload();
        return;
      }
      if (hasController && !reloading) {
        if (performance.now() < SW_EARLY_RELOAD_WINDOW_MS) {
          let recentlyReloaded = false;
          try {
            const last = Number(sessionStorage.getItem(SW_AUTO_RELOAD_GUARD_KEY) || "0");
            recentlyReloaded = Number.isFinite(last) && last > 0 && Date.now() - last < SW_RELOAD_GUARD_WINDOW_MS;
          } catch {
            recentlyReloaded = false;
          }
          if (!recentlyReloaded) {
            try {
              sessionStorage.setItem(SW_AUTO_RELOAD_GUARD_KEY, String(Date.now()));
            } catch {
              // ignore storage errors
            }
            reloading = true;
            window.location.reload();
            return;
          }
        }
        return;
      }
      hasController = true;
    };
    const onSwMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "CHUNK_STALE") {
        recoverFromChunkError("ChunkLoadError");
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener(SW_UPGRADE_REQUESTED_EVENT, onUpgradeRequested);
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
    navigator.serviceWorker.addEventListener("message", onSwMessage);

    const periodicTimer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        checkSwUpdateThrottled();
      }
    }, SW_PERIODIC_CHECK_MS);

    let warmTimer: number | null = null;

    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((reg) => {
        swReg = reg;
        lastUpdateCheckAt = Date.now();
        reg.update().catch(() => {});
        if (reg.waiting) {
          notifyWaitingWorker(reg.waiting);
          if (performance.now() < SW_EARLY_RELOAD_WINDOW_MS) {
            try {
              reg.waiting.postMessage({ type: "SKIP_WAITING" });
            } catch {
              // ignore postMessage errors
            }
          }
        }
        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              notifyWaitingWorker(newWorker);
            }
          });
        });

        // Gently warm core offline routes during idle time in standalone PWA
        if (isStandalone && reg.active) {
          const triggerWarm = () => {
            try {
              reg.active?.postMessage({ type: "WARM_OFFLINE_SHELL" });
            } catch {
              // ignore postMessage errors
            }
          };
          const winIdle = window as Window & {
            requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
          };
          if (typeof winIdle.requestIdleCallback === "function") {
            winIdle.requestIdleCallback(triggerWarm, { timeout: 4000 });
          } else {
            warmTimer = window.setTimeout(triggerWarm, 2500);
          }
        }
      })
      .catch(() => {});

    return () => {
      themeObserver.disconnect();
      window.clearInterval(periodicTimer);
      if (warmTimer !== null) window.clearTimeout(warmTimer);
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener(SW_UPGRADE_REQUESTED_EVENT, onUpgradeRequested);
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      navigator.serviceWorker.removeEventListener("message", onSwMessage);
      window.removeEventListener("error", onWindowError);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
    };
  }, []);

  return null;
}
