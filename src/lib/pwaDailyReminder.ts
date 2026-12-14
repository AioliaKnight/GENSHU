"use client";

/**
 * PWA Local Daily Check-In Notification Helper (v8.7)
 *
 * Uses standard Web Notifications API + active Service Worker registration
 * (`registration.showNotification`) so tapping a notification opens `/living-chart`.
 * 100% local-first: zero push servers or external tracking required.
 */

export type PwaNotificationSupportStatus =
  | "unsupported"
  | "default"
  | "granted"
  | "denied";

export interface DailyReminderSettings {
  enabled: boolean;
  reminderTime: string; // "HH:MM", e.g. "21:00"
  lastNotifiedDateKey?: string;
}

const REMINDER_STORAGE_KEY = "genshu_living_chart_pwa_reminder_v1";

export function getNotificationPermissionStatus(): PwaNotificationSupportStatus {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission as PwaNotificationSupportStatus;
}

export function loadDailyReminderSettings(): DailyReminderSettings {
  if (typeof window === "undefined") {
    return { enabled: false, reminderTime: "21:00" };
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
        lastNotifiedDateKey: parsed.lastNotifiedDateKey,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { enabled: false, reminderTime: "21:00" };
}

export function saveDailyReminderSettings(settings: DailyReminderSettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors
  }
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
}): Promise<boolean> {
  if (typeof window === "undefined" || !("Notification" in window)) return false;
  if (Notification.permission !== "granted") return false;

  const options: NotificationOptions = {
    body: payload.body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: payload.tag ?? "genshu-daily-ema-pulse",
    data: { url: "/living-chart" },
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
      window.location.href = "/living-chart";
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
): Promise<WebPushSetupStatus> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator) || !("PushManager" in window)) {
    return {
      mode: "local_pwa_only",
      message: "目前裝置使用純本機 PWA 提醒模式（無需背景推播伺服器）。",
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
        message: cfg.setupHint || "已啟用本機 PWA 提醒模式（未設定 VAPID 雲端金鑰）。",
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
      body: JSON.stringify({ subscription: sub.toJSON(), reminderTime, timezone: tz }),
    });
    const postJson = (await postRes.json()) as { ok?: boolean; message?: string };
    return {
      mode: postJson.ok ? "web_push_vapid" : "local_pwa_only",
      message: postJson.message || "已完成背景推播訂閱同步。",
    };
  } catch {
    return {
      mode: "local_pwa_only",
      message: "已啟用本機 PWA 提醒模式（HTTPS / 行動端加入主畫面後即可穩定運作）。",
    };
  }
}
