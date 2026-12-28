"use client";

import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AppDialog } from "@/components/common/AppDialog";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import {
  clearDeferredInstallPrompt,
  getDeferredInstallPrompt,
  subscribeDeferredInstallPrompt,
  SW_UPDATE_READY_EVENT,
  SW_UPGRADE_REQUESTED_EVENT,
  type BeforeInstallPromptEvent,
} from "@/components/layout/PwaServiceWorkerRegistrar";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  Download,
  ExternalLink,
  RefreshCw,
  Share,
  WifiOff,
  X,
} from "lucide-react";

const DISMISS_UNTIL_KEY = "mingli_pwa_dismiss_until_v2";
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [updateWaiting, setUpdateWaiting] = useState(false);
  const [applyingUpdate, setApplyingUpdate] = useState(false);
  const waitingWorkerRef = useRef<ServiceWorker | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsOffline(!navigator.onLine);
    let offlineDebounceTimer: number | null = null;
    let confirmedOffline = !navigator.onLine;
    const onOffline = () => {
      if (offlineDebounceTimer !== null) window.clearTimeout(offlineDebounceTimer);
      // Debounce transient offline events emitted by iOS/Android PWA when returning from OAuth sheets
      offlineDebounceTimer = window.setTimeout(() => {
        if (!navigator.onLine) {
          confirmedOffline = true;
          setIsOffline(true);
          toast.info("已切換至離線閱讀模式・本機命盤與典籍百科皆可正常查閱");
        }
      }, 1500);
    };
    const onOnline = () => {
      if (offlineDebounceTimer !== null) {
        window.clearTimeout(offlineDebounceTimer);
        offlineDebounceTimer = null;
      }
      setIsOffline(false);
      if (confirmedOffline) {
        confirmedOffline = false;
        toast.success("網路已恢復連線");
      }
    };
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    // Subscribe to waiting Service Worker updates coordinated by PwaServiceWorkerRegistrar
    const onSwUpdateReady = (event: Event) => {
      const custom = event as CustomEvent<{ worker?: ServiceWorker }>;
      if (custom.detail?.worker) {
        waitingWorkerRef.current = custom.detail.worker;
      }
      setUpdateWaiting(true);
    };
    window.addEventListener(SW_UPDATE_READY_EVENT, onSwUpdateReady);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistration()
        .then((reg) => {
          if (reg?.waiting) {
            waitingWorkerRef.current = reg.waiting;
            setUpdateWaiting(true);
          }
        })
        .catch(() => {});
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent;
    const uaLower = ua.toLowerCase();
    const isIpadOs =
      window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
    const iosDetected = /iphone|ipad|ipod/.test(uaLower) || isIpadOs;
    const inAppDetected = /Line\/|FBAN|FBAV|Instagram|MicroMessenger|Threads/i.test(ua);
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const updateDeviceType = () => {
      const mobileDetected = iosDetected || /android|mobile/.test(uaLower) || !mqDesktop.matches;
      setIsDesktop(!mobileDetected);
    };
    setIsIos(iosDetected);
    setIsInAppBrowser(inAppDetected);
    updateDeviceType();
    mqDesktop.addEventListener?.("change", updateDeviceType);

    let dismissUntil = 0;
    try {
      dismissUntil = Number(localStorage.getItem(DISMISS_UNTIL_KEY) || "0");
    } catch {
      dismissUntil = 0;
    }
    if (!standalone && Date.now() > dismissUntil) {
      setDismissed(false);
    }

    // Hydrate any install prompt captured earlier on `/` or `/login` by PwaServiceWorkerRegistrar
    const existingPrompt = getDeferredInstallPrompt();
    if (existingPrompt) {
      setDeferredPrompt(existingPrompt);
      if (!standalone && Date.now() > dismissUntil) {
        setDismissed(false);
      }
    }
    const unsubInstallPrompt = subscribeDeferredInstallPrompt((promptEvt) => {
      setDeferredPrompt(promptEvt);
      if (promptEvt && !standalone && Date.now() > dismissUntil) {
        setDismissed(false);
      }
    });

    const onAppInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setDismissed(true);
      toast.success("GENSHU · 玄樞 App 已安裝完成！");
    };
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      if (offlineDebounceTimer !== null) window.clearTimeout(offlineDebounceTimer);
      unsubInstallPrompt();
      window.removeEventListener(SW_UPDATE_READY_EVENT, onSwUpdateReady);
      mqDesktop.removeEventListener?.("change", updateDeviceType);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      clearDeferredInstallPrompt();
      setDeferredPrompt(null);
      setDismissed(true);
      if (choice.outcome === "dismissed") {
        try {
          localStorage.setItem(DISMISS_UNTIL_KEY, String(Date.now() + SNOOZE_MS));
        } catch {
          // ignore storage quota errors
        }
      }
    } else if (isIos || isInAppBrowser) {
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

  const handleApplyUpdate = async () => {
    if (applyingUpdate) return;
    setApplyingUpdate(true);

    try {
      window.dispatchEvent(new Event(SW_UPGRADE_REQUESTED_EVENT));
    } catch {
      // ignore event dispatch errors
    }

    // Safety fallback: guarantee reload within 1.2s even if iOS/Android WebAPK suspends controllerchange
    const fallbackTimer = window.setTimeout(() => {
      if (typeof caches !== "undefined") {
        caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
          .catch(() => {})
          .finally(() => window.location.reload());
      } else {
        window.location.reload();
      }
    }, 1200);

    try {
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        const liveWaiting =
          reg?.waiting ||
          (waitingWorkerRef.current && waitingWorkerRef.current.state === "installed"
            ? waitingWorkerRef.current
            : null);

        if (liveWaiting) {
          liveWaiting.postMessage({ type: "SKIP_WAITING" });
          return;
        }
      }
    } catch {
      // fall through to direct reload
    }

    window.clearTimeout(fallbackTimer);
    window.location.reload();
  };

  const showInstallCard =
    !isStandalone && !dismissed && (Boolean(deferredPrompt) || isIos || isInAppBrowser);
  if (!isOffline && !updateWaiting && !showInstallCard) return null;

  return (
    <div className="relative z-30 space-y-2 no-print">
      {/* Live Offline Status Pill */}
      {isOffline && (
        <div className="notice-banner px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-lg pill-gold flex items-center justify-center shrink-0">
              <WifiOff className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0">
              <span className="font-bold tone-gold">離線閱讀模式</span>
              <span className="text-[var(--text-muted)] ml-1.5">
                本機命盤快取、{KB_MANIFEST.dbFileCount} 座典籍百科與符印／水晶工坊皆可離線運作
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Live Service Worker Update Ready Bar */}
      {updateWaiting && (
        <div className="notice-banner relative z-30 px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-xs">
          <div className="relative z-10 flex items-center gap-2.5 min-w-0">
            <BrandEmblem size={28} variant="celadon-ground" className="shrink-0" />
            <span className="font-semibold truncate">
              {applyingUpdate
                ? "正在無縫切換至新版 GENSHU · 玄樞…"
                : "偵測到新版 GENSHU · 玄樞典籍與功能已就緒，點擊立即無縫更新"}
            </span>
          </div>
          <div className="relative z-10 flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={applyingUpdate}
              onClick={() => void handleApplyUpdate()}
              className="min-h-[40px] text-[11.5px] px-3.5 py-1.5 rounded-lg btn-imperial font-semibold inline-flex items-center gap-1.5 cursor-pointer touch-manipulation disabled:opacity-75 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${applyingUpdate ? "animate-spin" : ""}`} />
              {applyingUpdate ? "升級中…" : "立即升級"}
            </button>
            {!applyingUpdate && (
              <button
                type="button"
                onClick={() => setUpdateWaiting(false)}
                aria-label="稍後再更新"
                title="稍後再更新"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg surface-elevated hover:border-[var(--border-strong)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Smart Device-Aware Install Prompt */}
      {showInstallCard && (
        <div className="notice-banner px-3 py-2 sm:px-3.5 sm:py-2.5 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
            <BrandEmblem size={32} variant="celadon-ground" className="shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold leading-snug truncate">
                {isDesktop
                  ? "安裝「GENSHU · 玄樞」獨立桌面版 App"
                  : isInAppBrowser
                  ? isIos
                    ? "請以 Safari 開啟並加入主畫面"
                    : "請以外部瀏覽器開啟並安裝 App"
                  : "加入主畫面・離線全螢幕閱讀"}
              </div>
              <div className="hidden sm:block text-[11.5px] text-[var(--text-muted)] leading-snug truncate">
                {isDesktop
                  ? "支援離線查盤、全螢幕流暢閱讀與捷徑直達 APP 首頁／八字／紫微"
                  : "離線查盤・全螢幕閱讀・捷徑直達命盤"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleInstall}
              className="min-h-[40px] text-[11.5px] px-3 py-1.5 rounded-lg btn-imperial font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap btn-tactile"
            >
              {isInAppBrowser ? (
                <ExternalLink className="w-3 h-3" />
              ) : isIos ? (
                <Share className="w-3 h-3" />
              ) : (
                <Download className="w-3 h-3" />
              )}
              {isIos || isInAppBrowser ? "安裝步驟" : "安裝 App"}
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg surface-elevated hover:border-[var(--border-strong)] cursor-pointer"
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
        title={
          isIos
            ? "iPhone / iPad 安裝「GENSHU · 玄樞」全螢幕 App"
            : "以預設瀏覽器安裝「GENSHU · 玄樞」全螢幕 App"
        }
        description={`加入主畫面後即直達 APP 書房，離線也能隨時查閱本機命盤與 ${KB_MANIFEST.dbFileCount} 座古籍百科`}
        icon={<BrandEmblem size={20} variant="celadon-ground" />}
        maxWidthClass="sm:max-w-md"
      >
        <div className="p-5 space-y-3 text-[13px] sm:text-[13px] leading-[1.8]">
          {isInAppBrowser && (
            <div className="flex items-start gap-3 surface-card rounded-xl p-3 border border-[var(--accent-gold)]/45">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-lg pill-gold shrink-0">
                00
              </span>
              <div>
                <div className="font-bold text-[var(--text-main)]">
                  先以 Safari 瀏覽器開啟此頁
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                  您目前位於 App 內建瀏覽器，請點擊右上角或右下角選單並選擇「以預設瀏覽器／Safari 開啟」，再依下方步驟加入主畫面。
                </div>
              </div>
            </div>
          )}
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
              desc: "桌面將出現「玄樞」專屬圖示，點擊即直達 APP 書房並支援離線閱讀。",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]"
            >
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-lg pill-cinnabar shrink-0">
                {item.step}
              </span>
              <div>
                <div className="font-bold text-[var(--text-main)]">{item.title}</div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </AppDialog>
    </div>
  );
}
