"use client";

/**
 * PWA Local & Web Push Daily Notification Helper (v11.54 — Android & iOS Hardened)
 *
 * Android Chrome / WebAPK Compatibility:
 * - Always dispatches via `ServiceWorkerRegistration.showNotification()` (never relies on
 *   `new Notification()`, which throws `TypeError: Illegal constructor` on Android Chrome).
 * - Guarantees an active `/sw.js` registration with timeout guard & `SKIP_WAITING` wake-up
 *   so `navigator.serviceWorker.ready` never hangs indefinitely.
 * - Includes Android-required options: monochrome alpha `badge: "/notification-badge.png"`,
 *   `renotify: true`, `silent: false`, `vibrate`, and `timestamp`.
 * - Registers Chrome Periodic Background Sync (`genshu-daily-briefing`) when supported.
 */

export type PwaNotificationSupportStatus =
  | "unsupported"
  | "default"
  | "granted"
  | "denied";

export interface DailyNotificationChannels {
  horoscope: boolean;
  almanac: boolean;
  livingChart: boolean;
}

export interface DailyReminderSettings {
  enabled: boolean;
  reminderTime: string; // Evening check-in "HH:MM", e.g. "21:00"
  morningTime?: string; // Morning horoscope/almanac brief "HH:MM", e.g. "08:00"
  channels?: DailyNotificationChannels;
  lastNotifiedDateKey?: string;
  lastMorningNotifiedDateKey?: string;
}

export interface PwaNotificationDispatchResult {
  ok: boolean;
  via?: "sw_registration" | "sw_postmessage" | "window_notification";
  reason?: "unsupported" | "denied" | "sw_unavailable" | "error";
  detail?: string;
}

type AndroidNotificationOptions = NotificationOptions & {
  renotify?: boolean;
  vibrate?: number[];
  timestamp?: number;
};

const REMINDER_STORAGE_KEY = "genshu_living_chart_pwa_reminder_v1";
const REMINDER_CHANGED_EVENT = "genshu:pwa-reminder-changed";

export const DEFAULT_NOTIFICATION_CHANNELS: DailyNotificationChannels = {
  horoscope: true,
  almanac: true,
  livingChart: true,
};

export function isAndroidDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android/i.test(navigator.userAgent || "");
}

export function resolveNotificationChannels(
  settings: DailyReminderSettings
): DailyNotificationChannels {
  return {
    horoscope: settings.channels?.horoscope ?? true,
    almanac: settings.channels?.almanac ?? true,
    livingChart: settings.channels?.livingChart ?? true,
  };
}

export function getNotificationPermissionStatus(): PwaNotificationSupportStatus {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission as PwaNotificationSupportStatus;
}

export function loadDailyReminderSettings(): DailyReminderSettings {
  if (typeof window === "undefined") {
    return {
      enabled: false,
      reminderTime: "21:00",
      morningTime: "08:00",
      channels: { ...DEFAULT_NOTIFICATION_CHANNELS },
    };
  }
  try {
    const raw = window.localStorage.getItem(REMINDER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DailyReminderSettings>;
      return {
        enabled: Boolean(parsed.enabled),
        reminderTime:
          typeof parsed.reminderTime === "string" && /^\d{2}:\d{2}$/.test(parsed.reminderTime)
            ? parsed.reminderTime
            : "21:00",
        morningTime:
          typeof parsed.morningTime === "string" && /^\d{2}:\d{2}$/.test(parsed.morningTime)
            ? parsed.morningTime
            : "08:00",
        channels: {
          horoscope: parsed.channels?.horoscope ?? true,
          almanac: parsed.channels?.almanac ?? true,
          livingChart: parsed.channels?.livingChart ?? true,
        },
        lastNotifiedDateKey: parsed.lastNotifiedDateKey,
        lastMorningNotifiedDateKey: parsed.lastMorningNotifiedDateKey,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return {
    enabled: false,
    reminderTime: "21:00",
    morningTime: "08:00",
    channels: { ...DEFAULT_NOTIFICATION_CHANNELS },
  };
}

export function saveDailyReminderSettings(settings: DailyReminderSettings): void {
  if (typeof window === "undefined") return;
  const normalized: DailyReminderSettings = {
    ...settings,
    morningTime: settings.morningTime || "08:00",
    channels: resolveNotificationChannels(settings),
  };
  try {
    window.localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent(REMINDER_CHANGED_EVENT, { detail: normalized }));
  } catch {
    // Ignore storage errors
  }
}

export function subscribeDailyReminderChanges(
  handler: (settings: DailyReminderSettings) => void
): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (ev: Event) => {
    const custom = ev as CustomEvent<DailyReminderSettings>;
    handler(custom.detail || loadDailyReminderSettings());
  };
  window.addEventListener(REMINDER_CHANGED_EVENT, listener);
  return () => window.removeEventListener(REMINDER_CHANGED_EVENT, listener);
}

export async function requestPwaNotificationPermission(): Promise<PwaNotificationSupportStatus> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  try {
    const result = await Notification.requestPermission();
    return result as PwaNotificationSupportStatus;
  } catch {
    return "denied";
  }
}

/**
 * Guarantee an active ServiceWorkerRegistration for `/sw.js` with a bounded timeout.
 * Prevents Android Chrome from stalling on `navigator.serviceWorker.ready` or falling
 * through to `new Notification()` (which throws Illegal constructor on Android).
 */
export async function ensureActiveServiceWorkerRegistration(
  timeoutMs = 6000
): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return null;
  }
  try {
    let reg =
      (await navigator.serviceWorker.getRegistration("/")) ||
      (await navigator.serviceWorker.getRegistration());

    if (!reg) {
      reg = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
        updateViaCache: "none",
      });
    }

    if (reg.active) {
      return reg;
    }

    if (reg.waiting) {
      try {
        reg.waiting.postMessage({ type: "SKIP_WAITING" });
      } catch {
        // ignore postMessage error
      }
    }

    const activeReg = await Promise.race<ServiceWorkerRegistration | null>([
      navigator.serviceWorker.ready,
      new Promise<ServiceWorkerRegistration | null>((resolve) => {
        const candidate = reg?.installing || reg?.waiting;
        if (candidate) {
          const onState = () => {
            if (candidate.state === "activated" && reg) {
              candidate.removeEventListener("statechange", onState);
              resolve(reg);
            }
          };
          candidate.addEventListener("statechange", onState);
        }
        setTimeout(() => resolve(reg?.active ? reg : null), timeoutMs);
      }),
    ]);

    return activeReg?.active ? activeReg : reg.active ? reg : null;
  } catch {
    return null;
  }
}

/**
 * Register Android Chrome Periodic Background Sync when available on installed PWAs.
 */
export async function registerAndroidPeriodicDailySync(): Promise<boolean> {
  try {
    const reg = await ensureActiveServiceWorkerRegistration(4000);
    if (!reg) return false;
    const periodicSync = (
      reg as ServiceWorkerRegistration & {
        periodicSync?: { register: (tag: string, opts: { minInterval: number }) => Promise<void> };
      }
    ).periodicSync;
    if (!periodicSync) return false;
    await periodicSync.register("genshu-daily-briefing", {
      minInterval: 12 * 60 * 60 * 1000,
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Dispatch an Android- & iOS-compatible PWA system notification with detailed status.
 */
export async function sendAppPwaNotification(payload: {
  title: string;
  body: string;
  tag?: string;
  url?: string;
}): Promise<PwaNotificationDispatchResult> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return {
      ok: false,
      reason: "unsupported",
      detail: "目前瀏覽器環境不支援系統通知。",
    };
  }
  if (Notification.permission !== "granted") {
    return {
      ok: false,
      reason: "denied",
      detail: "尚未取得系統通知權限，請先允許網站／APP 通知。",
    };
  }

  const targetUrl = payload.url || "/living-chart";
  const tag = payload.tag ?? `genshu-daily-${Date.now()}`;
  const options: AndroidNotificationOptions = {
    body: payload.body,
    icon: "/icon-192.png",
    badge: "/notification-badge.png",
    tag,
    renotify: true,
    silent: false,
    vibrate: [120, 60, 120],
    timestamp: Date.now(),
    data: { url: targetUrl },
  };

  // Primary path (mandatory on Android Chrome & installed WebAPKs): ServiceWorkerRegistration.showNotification
  if ("serviceWorker" in navigator) {
    const reg = await ensureActiveServiceWorkerRegistration(6000);
    if (reg && typeof reg.showNotification === "function") {
      try {
        await reg.showNotification(payload.title, options);
        return { ok: true, via: "sw_registration" };
      } catch {
        // Fallback path inside SW context via postMessage
        if (reg.active) {
          try {
            reg.active.postMessage({
              type: "SHOW_LOCAL_NOTIFICATION",
              payload: {
                title: payload.title,
                body: payload.body,
                tag,
                url: targetUrl,
              },
            });
            return { ok: true, via: "sw_postmessage" };
          } catch {
            // continue to error handling below
          }
        }
      }
    }

    // On Android Chrome, `new Notification()` ALWAYS throws Illegal constructor.
    if (isAndroidDevice()) {
      return {
        ok: false,
        reason: "sw_unavailable",
        detail:
          "Android 系統必須透過背景服務（Service Worker）顯示通知，請重新整理頁面或從主畫面重新開啟 APP 後再試。",
      };
    }
  }

  // Desktop-only fallback when Service Worker is unavailable
  try {
    const notif = new Notification(payload.title, options);
    notif.onclick = () => {
      window.focus();
      window.location.href = targetUrl;
    };
    return { ok: true, via: "window_notification" };
  } catch (err) {
    return {
      ok: false,
      reason: "error",
      detail: err instanceof Error ? err.message : "無法呼叫系統通知介面。",
    };
  }
}

export async function sendLivingChartPwaNotification(payload: {
  title: string;
  body: string;
  tag?: string;
  url?: string;
}): Promise<boolean> {
  const res = await sendAppPwaNotification(payload);
  return res.ok;
}

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export interface WebPushSetupStatus {
  mode: "web_push_vapid" | "local_pwa_only";
  message: string;
}

export async function syncBackgroundWebPushSubscription(
  reminderTime: string,
  extra?: {
    morningTime?: string;
    channels?: DailyNotificationChannels;
  }
): Promise<WebPushSetupStatus> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator) || !("PushManager" in window)) {
    return {
      mode: "local_pwa_only",
      message: "目前裝置使用本機提醒模式，提醒設定僅保存在您的裝置。",
    };
  }
  try {
    void registerAndroidPeriodicDailySync();

    const cfgRes = await fetch("/api/push/subscribe");
    const cfg = (await cfgRes.json()) as {
      vapidConfigured?: boolean;
      publicKey?: string | null;
      setupHint?: string;
    };
    if (!cfg.vapidConfigured || !cfg.publicKey) {
      return {
        mode: "local_pwa_only",
        message: "已啟用本機每日提醒模式，提醒時間僅保存在您的裝置。",
      };
    }

    const reg = await ensureActiveServiceWorkerRegistration(6000);
    if (!reg) {
      return {
        mode: "local_pwa_only",
        message: "已啟用本機每日提醒模式（背景服務啟動中）。",
      };
    }
    const existing = await reg.pushManager.getSubscription();
    const sub =
      existing ||
      (await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(cfg.publicKey) as unknown as BufferSource,
      }));

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Taipei";
    const postRes = await fetch("/api/push/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subscription: sub.toJSON(),
        reminderTime,
        morningTime: extra?.morningTime || "08:00",
        channels: extra?.channels || DEFAULT_NOTIFICATION_CHANNELS,
        timezone: tz,
      }),
    });
    const postJson = (await postRes.json()) as { ok?: boolean; message?: string };
    return {
      mode: postJson.ok ? "web_push_vapid" : "local_pwa_only",
      message: postJson.message || "已完成背景推播訂閱同步。",
    };
  } catch {
    return {
      mode: "local_pwa_only",
      message: "已啟用本機每日提醒模式（加入主畫面後可獲得更穩定的開啟體驗）。",
    };
  }
}
