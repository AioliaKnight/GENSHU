"use client";

/**
 * GENSHU · 玄樞 — Procedural Web Audio Tarot Foley Synthesizer (Zero external assets).
 * Sound is ON by default per user preference; unlocks AudioContext on first gesture.
 */

const STORAGE_KEY = "genshu_tarot_sound_enabled";

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let lastTickAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getSoftNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.25);
  const buf = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buf.getChannelData(0);
  // Warm pink-tinted noise approximating linen cardstock friction
  let b0 = 0;
  let b1 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.88 * b0 + white * 0.12;
    b1 = 0.65 * b1 + b0 * 0.35;
    data[i] = Math.max(-1, Math.min(1, b1 * 2.2));
  }
  noiseBuffer = buf;
  return buf;
}

export function isTarotSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return true; // Default ON
    return raw !== "0" && raw !== "false";
  } catch {
    return true;
  }
}

export function setTarotSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
  } catch {
    // ignore storage quota errors
  }
}

function playNoiseBurst(
  ctx: AudioContext,
  startOffset: number,
  duration: number,
  freqHz: number,
  q: number,
  gainPeak: number
): void {
  const now = ctx.currentTime + startOffset;
  const src = ctx.createBufferSource();
  src.buffer = getSoftNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freqHz, now);
  filter.Q.setValueAtTime(q, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + Math.min(0.006, duration * 0.3));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  src.start(now);
  src.stop(now + duration + 0.01);
}

function playWoodTone(
  ctx: AudioContext,
  startOffset: number,
  freqStart: number,
  freqEnd: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = "sine"
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.015);
}

export type TarotFoleyKind = "tick" | "shuffle" | "pick" | "flip";

export function playTarotFoley(
  kind: TarotFoleyKind,
  opts?: { isMajor?: boolean }
): void {
  if (!isTarotSoundEnabled()) return;

  if (kind === "tick") {
    const nowMs = Date.now();
    if (nowMs - lastTickAt < 60) return;
    lastTickAt = nowMs;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (kind === "tick") {
      // Soft fingertip brushing a linen card edge
      playNoiseBurst(ctx, 0, 0.028, 1700, 1.8, 0.06);
      return;
    }

    if (kind === "shuffle") {
      // Gentle 4-beat cardstock riffle
      [0, 0.055, 0.11, 0.175].forEach((offset, i) => {
        playNoiseBurst(ctx, offset, 0.048, 1300 + i * 160, 1.4, 0.085);
      });
      playWoodTone(ctx, 0.21, 175, 110, 0.08, 0.045, "triangle");
      return;
    }

    if (kind === "pick") {
      // Card lift + soft wooden settle
      playNoiseBurst(ctx, 0, 0.055, 1950, 1.2, 0.09);
      playWoodTone(ctx, 0.03, 240, 140, 0.09, 0.065, "triangle");
      return;
    }

    if (kind === "flip") {
      // Crisp turn + serene Song celadon harmonic overtone
      playNoiseBurst(ctx, 0, 0.07, 1650, 1.1, 0.1);
      if (opts?.isMajor) {
        playWoodTone(ctx, 0.035, 396, 392, 0.38, 0.055, "sine");
        playWoodTone(ctx, 0.055, 594, 590, 0.42, 0.032, "sine");
      } else {
        playWoodTone(ctx, 0.03, 330, 326, 0.22, 0.042, "sine");
      }
    }
  } catch {
    // silently ignore Web Audio restrictions
  }
}
