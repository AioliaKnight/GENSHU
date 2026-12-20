import { getCapacitorPlugins, getCapacitorRuntime } from "./capacitorBridge";
import type { TarotPlatformAdapter } from "./types";

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function synthesizeRitualTone(kind: "shuffle" | "flip" | "chime"): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (kind === "chime") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, now);
      osc.frequency.exponentialRampToValueAtTime(792, now + 0.35);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.58);
    } else if (kind === "flip") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.exponentialRampToValueAtTime(460, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.035, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.07);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    }
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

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

    playTone(kind: "shuffle" | "flip" | "chime"): void {
      synthesizeRitualTone(kind);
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
          await statusBar.setBackgroundColor({ color: "#0C0B0A" });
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
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(
            payload.url ? `${payload.text}\n${payload.url}` : payload.text
          );
          return true;
        } catch {
          return false;
        }
      }
      return false;
    },
  };
}
