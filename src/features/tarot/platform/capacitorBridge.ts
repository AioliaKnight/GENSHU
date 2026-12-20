/**
 * GENSHU | TAROT — Capacitor Runtime Detection & Dynamic Plugin Bridge
 * Zero hard dependency on @capacitor/* npm packages in the web host repo.
 * When wrapped in Capacitor (iOS/Android), automatically binds native Plugins
 * exposed on window.Capacitor.Plugins.
 */

interface CapacitorWindow extends Window {
  Capacitor?: {
    isNativePlatform?: () => boolean;
    getPlatform?: () => string;
    Plugins?: {
      Preferences?: {
        get: (opts: { key: string }) => Promise<{ value: string | null }>;
        set: (opts: { key: string; value: string }) => Promise<void>;
        remove: (opts: { key: string }) => Promise<void>;
      };
      Haptics?: {
        impact: (opts: { style: "LIGHT" | "MEDIUM" | "HEAVY" }) => Promise<void>;
        selectionChanged: () => Promise<void>;
      };
      SplashScreen?: {
        hide: (opts?: { fadeOutDuration?: number }) => Promise<void>;
      };
      StatusBar?: {
        setStyle: (opts: { style: "DARK" | "LIGHT" }) => Promise<void>;
        setBackgroundColor: (opts: { color: string }) => Promise<void>;
      };
      Share?: {
        share: (opts: {
          title?: string;
          text?: string;
          url?: string;
          dialogTitle?: string;
        }) => Promise<void>;
      };
    };
  };
}

export function getCapacitorRuntime(): "web" | "capacitor-ios" | "capacitor-android" {
  if (typeof window === "undefined") return "web";
  const cap = (window as CapacitorWindow).Capacitor;
  if (!cap?.isNativePlatform?.()) return "web";
  const plat = cap.getPlatform?.();
  if (plat === "ios") return "capacitor-ios";
  if (plat === "android") return "capacitor-android";
  return "web";
}

export function isNativeCapacitor(): boolean {
  return getCapacitorRuntime() !== "web";
}

export function getCapacitorPlugins() {
  if (typeof window === "undefined") return undefined;
  return (window as CapacitorWindow).Capacitor?.Plugins;
}
