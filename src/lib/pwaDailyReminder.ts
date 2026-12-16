"use client";

/**
 * PWA Local & Web Push Daily Notification Helper (v11.52)
 *
 * Supports multi-channel App Home briefings:
 * - Daily Horoscope Morning Brief (每日星座運勢晨報 -> `/home#daily-briefing`)
 * - Daily Classical Almanac & Auspicious Hours (今日黃曆與吉時 -> `/timing`)
 * - 15-Second Living Chart Evening Pulse (活盤脈搏晚間覺察 -> `/living-chart`)
 *
 * Uses standard Web Notifications API + active Service Worker registration
 * (`registration.showNotification`) with optional VAPID Web Push sync.
 * 100% local-first by default: zero external tracking required.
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

const REMINDER_STORAGE_KEY = "genshu_living_chart_pwa_reminder_v1";
const REMINDER_CHANGED_EVENT = "genshu:pwa-reminder-changed";

export const DEFAULT_NOTIFICATION_CHANNELS: DailyNotificationChannels = {
  horoscope: true,
  almanac: true,
  livingChart: true,
};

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

export async function sendLivingChartPwaNotification(payload: {
  title: string;
  body: string;
  tag?: string;
  url?: string;
}): Promise<boolean> {
  if (typeof window === "undefined" || !("Notification" in window)) return false;
  if (Notification.permission !== "granted") return false;

  const targetUrl = payload.url || "/living-chart";
  const options: NotificationOptions = {
    body: payload.body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: payload.tag ?? "genshu-daily-ema-pulse",
    data: { url: targetUrl },
  };

  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(payload.title, options);
        return true;
      }
    }
    // Fallback to standard Notification constructor
    const notif = new Notification(payload.title, options);
    notif.onclick = () => {
      window.focus();
      window.location.href = targetUrl;
    };
    return true;
  } catch {
    return false;
  }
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

    const reg = await navigator.serviceWorker.ready;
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
