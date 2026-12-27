import { getCapacitorPlugins, getCapacitorRuntime } from "./capacitorBridge";
import {
  playTarotRitualTone,
  setTarotAmbientVolume,
  startTarotAmbient,
  stopTarotAmbient,
  type TarotRitualTone,
  type TarotSoundscapeId,
} from "./soundscapeEngine";
import type { TarotPlatformAdapter } from "./types";

export function createTarotPlatformAdapter(): TarotPlatformAdapter {
  const runtime = getCapacitorRuntime();
  const isNative = runtime !== "web";

  return {
    runtime,
    isNative,

    async getItem(key: string): Promise<string | null> {
      const prefs = getCapacitorPlugins()?.Preferences;
      if (prefs) {
        try {
          const res = await prefs.get({ key });
          return res.value ?? null;
        } catch {
          // Fall through to localStorage
        }
      }
      if (typeof window === "undefined") return null;
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },

    async setItem(key: string, value: string): Promise<void> {
      const prefs = getCapacitorPlugins()?.Preferences;
      if (prefs) {
        try {
          await prefs.set({ key, value });
          return;
        } catch {
          // Fall through to localStorage
        }
      }
      if (typeof window === "undefined") return;
      try {
        window.localStorage.setItem(key, value);
      } catch {
        // Ignore quota errors
      }
    },

    async removeItem(key: string): Promise<void> {
      const prefs = getCapacitorPlugins()?.Preferences;
      if (prefs) {
        try {
          await prefs.remove({ key });
          return;
        } catch {
          // Fall through
        }
      }
      if (typeof window === "undefined") return;
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignore
      }
    },

    async haptic(style: "light" | "medium" | "selection"): Promise<void> {
      const haptics = getCapacitorPlugins()?.Haptics;
      if (haptics) {
        try {
          if (style === "selection") {
            await haptics.selectionChanged();
          } else {
            await haptics.impact({
              style: style === "medium" ? "MEDIUM" : "LIGHT",
            });
          }
          return;
        } catch {
          // Fall through
        }
      }
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        try {
          navigator.vibrate(style === "medium" ? 18 : 10);
        } catch {
          // Ignore unsupported environments
        }
      }
    },

    playTone(kind: TarotRitualTone): void {
      playTarotRitualTone(kind);
    },

    startAmbient(track: TarotSoundscapeId, volume: number): void {
      startTarotAmbient(track, volume);
    },

    stopAmbient(): void {
      stopTarotAmbient();
    },

    setAmbientVolume(volume: number): void {
      setTarotAmbientVolume(volume);
    },

    async hideNativeSplash(): Promise<void> {
      const splash = getCapacitorPlugins()?.SplashScreen;
      if (splash) {
        try {
          await splash.hide({ fadeOutDuration: 250 });
        } catch {
          // Ignore
        }
      }
    },

    async configureStatusBarDark(): Promise<void> {
      const statusBar = getCapacitorPlugins()?.StatusBar;
      if (statusBar) {
        try {
          await statusBar.setStyle({ style: "DARK" });
          await statusBar.setBackgroundColor({ color: "#284664" });
        } catch {
          // Ignore
        }
      }
    },

    async shareText(payload: { title: string; text: string; url?: string }): Promise<boolean> {
      const nativeShare = getCapacitorPlugins()?.Share;
      if (nativeShare) {
        try {
          await nativeShare.share({
            title: payload.title,
            text: payload.text,
            url: payload.url,
            dialogTitle: payload.title,
          });
          return true;
        } catch {
          return false;
        }
      }
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        try {
          await navigator.share(payload);
          return true;
        } catch {
          return false;
        }
      }
      const formatted = payload.url ? `${payload.text}\n${payload.url}` : payload.text;
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(formatted);
          return true;
        } catch {
          // Fall through to legacy textarea copy
        }
      }
      if (typeof document !== "undefined") {
        try {
          const el = document.createElement("textarea");
          el.value = formatted;
          el.setAttribute("readonly", "");
          el.style.position = "fixed";
          el.style.top = "-9999px";
          el.style.opacity = "0";
          document.body.appendChild(el);
          el.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(el);
          return ok;
        } catch {
          return false;
        }
      }
      return false;
    },
  };
}
