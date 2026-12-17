"use client";

import { useEffect } from "react";

const CHUNK_RELOAD_GUARD_KEY = "mingli_chunk_reload_at";
export const SW_UPDATE_READY_EVENT = "genshu:sw-update-ready";
export const SW_UPGRADE_REQUESTED_EVENT = "genshu:sw-upgrade-requested";

/**
 * Global PWA Service Worker Registrar (mounted once in RootLayout)
 *
 * Ensures `/sw.js` is registered on every route (`/`, `/home`, `/login`, and all studio modules),
 * checks for updates on foreground/bfcache resume, requests persistent storage in standalone mode,
 * and notifies any mounted `PwaInstallBanner` when a new Service Worker is waiting to activate.
 */
export function PwaServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === "undefined") return;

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

    // 2. Request persistent storage when running as an installed standalone PWA
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    if (isStandalone && navigator.storage?.persist) {
      navigator.storage.persist().catch(() => {});
    }

    // 3. Self-heal stale cross-deployment dynamic JS chunk mismatches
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
        window.removeEventListener("error", onWindowError);
        window.removeEventListener("unhandledrejection", onUnhandledRejection);
      };
    }

    let swReg: ServiceWorkerRegistration | null = null;
    let reloading = false;
    let hasController = Boolean(navigator.serviceWorker.controller);
    let userRequestedUpgrade = false;

    const notifyWaitingWorker = (worker: ServiceWorker) => {
      window.dispatchEvent(
        new CustomEvent<{ worker: ServiceWorker }>(SW_UPDATE_READY_EVENT, {
          detail: { worker },
        })
      );
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && swReg) {
        swReg.update().catch(() => {});
      }
    };
    const onPageShow = () => {
      if (swReg) {
        swReg.update().catch(() => {});
      }
    };
    const onUpgradeRequested = () => {
      userRequestedUpgrade = true;
    };
    const onControllerChange = () => {
      if ((hasController || userRequestedUpgrade) && !reloading) {
        reloading = true;
        window.location.reload();
        return;
      }
      hasController = true;
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener(SW_UPGRADE_REQUESTED_EVENT, onUpgradeRequested);
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((reg) => {
        swReg = reg;
        reg.update().catch(() => {});
        if (reg.waiting) {
          notifyWaitingWorker(reg.waiting);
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
      })
      .catch(() => {});

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener(SW_UPGRADE_REQUESTED_EVENT, onUpgradeRequested);
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      window.removeEventListener("error", onWindowError);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
    };
  }, []);

  return null;
}
