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
