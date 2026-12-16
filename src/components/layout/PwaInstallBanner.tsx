"use client";

import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AppDialog } from "@/components/common/AppDialog";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  Download,
  MonitorDown,
  RefreshCw,
  Share,
  Smartphone,
  WifiOff,
  X,
} from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_UNTIL_KEY = "mingli_pwa_dismiss_until_v2";
const CHUNK_RELOAD_GUARD_KEY = "mingli_chunk_reload_at";
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [updateWaiting, setUpdateWaiting] = useState(false);
  const waitingWorkerRef = useRef<ServiceWorker | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsOffline(!navigator.onLine);
    const onOffline = () => {
      setIsOffline(true);
      toast.info("已切換至離線閱讀模式・本機命盤與典籍百科皆可正常查閱");
    };
    const onOnline = () => {
      setIsOffline(false);
      toast.success("網路已恢復連線");
    };
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    // Self-heal stale cross-deployment JS chunk mismatches (e.g. old cached HTML referencing rotated chunks)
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

    // Register Service Worker & listen for seamless updates
    let swReg: ServiceWorkerRegistration | null = null;
    // Clean up cache-busting _r param after PWA self-heal reload
    try {
      const curUrl = new URL(window.location.href);
      if (curUrl.searchParams.has("_r")) {
        curUrl.searchParams.delete("_r");
        window.history.replaceState(null, "", curUrl.pathname + curUrl.search + curUrl.hash);
      }
    } catch {
      // ignore URL errors
    }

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
    let reloading = false;
    const hadController = "serviceWorker" in navigator && Boolean(navigator.serviceWorker.controller);
    const onControllerChange = () => {
      if (hadController && !reloading) {
        reloading = true;
        window.location.reload();
      }
    };

    if ("serviceWorker" in navigator) {
      document.addEventListener("visibilitychange", onVisibilityChange);
      window.addEventListener("pageshow", onPageShow);
      navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

      navigator.serviceWorker
        .register("/sw.js", { updateViaCache: "none" })
        .then((reg) => {
          swReg = reg;
          reg.update().catch(() => {});
          if (reg.waiting) {
            waitingWorkerRef.current = reg.waiting;
            setUpdateWaiting(true);
          }
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                waitingWorkerRef.current = newWorker;
                setUpdateWaiting(true);
              }
            });
          });
        })
        .catch(() => {});
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsStandalone(standalone);
    if (standalone && navigator.storage?.persist) {
      navigator.storage.persist().catch(() => {});
    }

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDetected = /iphone|ipad|ipod/.test(ua);
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const updateDeviceType = () => {
      const mobileDetected = iosDetected || /android|mobile/.test(ua) || !mqDesktop.matches;
      setIsDesktop(!mobileDetected);
    };
    setIsIos(iosDetected);
    updateDeviceType();
    mqDesktop.addEventListener?.("change", updateDeviceType);

    const dismissUntil = Number(localStorage.getItem(DISMISS_UNTIL_KEY) || "0");
    if (!standalone && Date.now() > dismissUntil) {
      setDismissed(false);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (Date.now() > dismissUntil) {
        setDismissed(false);
      }
    };
    const onAppInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setDismissed(true);
      toast.success("GENSHU · 玄樞 App 已安裝完成！");
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      }
      window.removeEventListener("error", onWindowError);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
      mqDesktop.removeEventListener?.("change", updateDeviceType);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setDismissed(true);
      if (choice.outcome === "dismissed") {
        localStorage.setItem(DISMISS_UNTIL_KEY, String(Date.now() + SNOOZE_MS));
      }
    } else if (isIos) {
      setShowIosGuide(true);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_UNTIL_KEY, String(Date.now() + SNOOZE_MS));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleApplyUpdate = () => {
    if (waitingWorkerRef.current) {
      waitingWorkerRef.current.postMessage({ type: "SKIP_WAITING" });
    } else {
      window.location.reload();
    }
  };

  const showInstallCard = !isStandalone && !dismissed && (Boolean(deferredPrompt) || isIos);
  if (!isOffline && !updateWaiting && !showInstallCard) return null;

  return (
    <div className="space-y-2 no-print">
      {/* Live Offline Status Pill */}
      {isOffline && (
        <div className="surface-card rounded-xl px-3.5 py-2.5 border border-[var(--accent-gold)]/55 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-lg pill-gold flex items-center justify-center shrink-0">
              <WifiOff className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <span className="font-bold tone-gold">離線閱讀模式</span>
              <span className="text-[var(--text-muted)] ml-1.5">
                本機命盤快取、{KB_MANIFEST.dbFileCount} 座典籍百科與刺青／水晶工坊皆可離線運作
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Live Service Worker Update Ready Bar */}
      {updateWaiting && (
        <div className="antique-frame rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-lg pill-jade flex items-center justify-center shrink-0">
              <RefreshCw className="w-3.5 h-3.5" />
            </span>
            <span className="font-semibold truncate">
              偵測到新版GENSHU · 玄樞典籍與功能已就緒，點擊立即無縫更新
            </span>
          </div>
          <button
            type="button"
            onClick={handleApplyUpdate}
            className="text-[11px] px-3 py-1.5 rounded-lg btn-imperial font-bold shrink-0 cursor-pointer"
          >
            立即升級
          </button>
        </div>
      )}

      {/* Smart Device-Aware Install Prompt */}
      {showInstallCard && (
        <div className="surface-card rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 border border-[var(--accent-gold)]/40 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl pill-gold flex items-center justify-center shrink-0">
              {isDesktop ? (
                <MonitorDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold leading-snug truncate">
                {isDesktop ? "安裝「GENSHU · 玄樞」獨立桌面版 App" : "加入主畫面・離線全螢幕閱讀"}
              </div>
              <div className="hidden sm:block text-[11px] text-[var(--text-muted)] leading-snug truncate">
                {isDesktop
                  ? "支援離線查盤、全螢幕極致閱讀與捷徑直達八字／紫微／三式占決"
                  : "離線查盤・全螢幕閱讀・捷徑直達命盤"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleInstall}
              className="min-h-[34px] text-[11px] px-2.5 sm:px-3 py-1 rounded-lg btn-imperial font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap btn-tactile"
            >
              {isIos ? <Share className="w-3 h-3" /> : <Download className="w-3 h-3" />}
              {isIos ? "安裝步驟" : "安裝 App"}
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="p-1.5 rounded-lg surface-elevated hover:border-[var(--border-strong)] cursor-pointer"
              aria-label="暫時隱藏安裝提示（7天）"
              title="7 天內不再提示"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Polished iOS Safari Installation Guide Modal */}
      <AppDialog
        open={showIosGuide}
        onOpenChange={setShowIosGuide}
        title="iPhone / iPad 安裝「GENSHU · 玄樞」全螢幕 App"
        description={`三步驟加入主畫面，離線也能隨時查閱本機命盤與 ${KB_MANIFEST.dbFileCount} 座古籍百科`}
        icon={<Smartphone className="w-4 h-4" />}
        maxWidthClass="sm:max-w-md"
      >
        <div className="p-5 space-y-3 text-xs sm:text-[13px] leading-relaxed">
          {[
            {
              step: "01",
              title: "點擊 Safari 底部「分享」按鈕",
              desc: "位於螢幕下方工具列正中央（方形加向上箭頭圖示）。",
            },
            {
              step: "02",
              title: "往下滑動點選「加入主畫面」",
              desc: "點擊「加入主畫面（Add to Home Screen）」選項。",
            },
            {
              step: "03",
              title: "點擊右上角「新增」即完成！",
              desc: "桌面將出現「玄樞」專屬圖示，支援獨立全螢幕 App 體驗與離線閱讀。",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]"
            >
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-lg pill-cinnabar shrink-0">
                {item.step}
              </span>
              <div>
                <div className="font-bold text-[var(--text-main)]">{item.title}</div>
                <div className="text-[11.5px] text-[var(--text-muted)] mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </AppDialog>
    </div>
  );
}
