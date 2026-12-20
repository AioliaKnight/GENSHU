"use client";

export type TarotSoundscapeId = "singing_bowl" | "starlight_pad" | "soft_rain";
export type TarotRitualTone = "shuffle" | "flip" | "chime" | "breath";

export const TAROT_SOUNDSCAPE_CATALOG: Array<{
  id: TarotSoundscapeId;
  label: string;
  desc: string;
  audioUrl?: string;
  aiMastered?: boolean;
}> = [
  {
    id: "singing_bowl",
    label: "頌缽靜心",
    desc: "AI 創作 432Hz 頌缽與空靈豎琴冥想原聲，適合抽牌前沉澱思緒",
    audioUrl: "/tarot/audio/singing_bowl.mp3",
    aiMastered: true,
  },
  {
    id: "starlight_pad",
    label: "星夜弦音",
    desc: "AI 創作《Midnight Arcana》3 分鐘五聲豎琴、溫潤弦樂與頌缽泛音",
    audioUrl: "/tarot/audio/starlight_pad.mp3",
    aiMastered: true,
  },
  {
    id: "soft_rain",
    label: "細雨書房",
    desc: "AI 創作《Paper, Rain, and Ink》細雨敲窗與溫潤弱音鋼琴原聲（2 分 53 秒）",
    audioUrl: "/tarot/audio/soft_rain.mp3",
    aiMastered: true,
  },
];

const AI_SFX_URLS: Partial<Record<TarotRitualTone, string>> = {
  chime: "/tarot/audio/sfx-chime.mp3",
};

const CROSSFADE_SECONDS = 3.5;
const TRACK_ORDER: TarotSoundscapeId[] = [
  "singing_bowl",
  "starlight_pad",
  "soft_rain",
];

let sharedAudioCtx: AudioContext | null = null;
let autoNextEnabled = true;
let preferredVolume = 0.45;
let onTrackChangeListener: ((track: TarotSoundscapeId) => void) | null = null;

export function setTarotAmbientAutoNext(enabled: boolean): void {
  autoNextEnabled = enabled;
}

export function getTarotAmbientAutoNext(): boolean {
  return autoNextEnabled;
}

export function getNextSoundscapeId(current: TarotSoundscapeId): TarotSoundscapeId {
  const aiTracks = TRACK_ORDER.filter((id) => {
    const meta = TAROT_SOUNDSCAPE_CATALOG.find((t) => t.id === id);
    return Boolean(meta?.aiMastered);
  });
  const pool = aiTracks.length >= 2 ? aiTracks : TRACK_ORDER;
  const idx = pool.indexOf(current);
  return pool[(idx + 1) % pool.length];
}

export function onTarotAmbientTrackChange(
  cb: ((track: TarotSoundscapeId) => void) | null
): void {
  onTrackChangeListener = cb;
}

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

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0,
    b1 = 0,
    b2 = 0,
    b3 = 0,
    b4 = 0,
    b5 = 0,
    b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
  }
  return buffer;
}

function playSynthRitualTone(kind: TarotRitualTone): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;

    if (kind === "chime") {
      const notes = [432, 540, 648, 864];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.095;
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        over.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        over.frequency.setValueAtTime(freq * 2.003, t);
        const overGain = ctx.createGain();
        overGain.gain.setValueAtTime(0.18, t);

        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.042 / (1 + idx * 0.2), t + 0.035);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);

        osc.connect(g);
        over.connect(overGain);
        overGain.connect(g);
        g.connect(ctx.destination);

        osc.start(t);
        over.start(t);
        osc.stop(t + 1.5);
        over.stop(t + 1.5);
      });
    } else if (kind === "flip") {
      const noiseBuf = createPinkNoiseBuffer(ctx, 0.18);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1400, now);
      bp.frequency.exponentialRampToValueAtTime(2600, now + 0.11);
      bp.Q.setValueAtTime(1.8, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.14, now + 0.025);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.16);

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, now + 0.02);
      g.gain.setValueAtTime(0.0001, now + 0.02);
      g.gain.linearRampToValueAtTime(0.026, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + 0.02);
      osc.stop(now + 0.36);
    } else if (kind === "shuffle") {
      const noiseBuf = createPinkNoiseBuffer(ctx, 0.5);
      for (let i = 0; i < 4; i++) {
        const t = now + i * 0.072;
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(1250 + i * 240, t);
        bp.Q.setValueAtTime(1.5, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(t, i * 0.05, 0.11);
      }
    } else if (kind === "breath") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(288, now);
      osc.frequency.exponentialRampToValueAtTime(324, now + 0.9);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.032, now + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
    }
  } catch {
    // Ignore audio errors when autoplay is blocked
  }
}

export function playTarotRitualTone(kind: TarotRitualTone): void {
  const aiUrl = AI_SFX_URLS[kind];
  if (aiUrl && typeof window !== "undefined") {
    try {
      const audio = new Audio(aiUrl);
      audio.volume = 0.42;
      audio.play().catch(() => {
        playSynthRitualTone(kind);
      });
      return;
    } catch {
      // Fallback to Web Audio synthesis
    }
  }
  playSynthRitualTone(kind);
}

interface ActiveAmbientSession {
  track: TarotSoundscapeId;
  sourceKind: "ai-audio" | "synth";
  audioEl?: HTMLAudioElement;
  nextEl?: HTMLAudioElement;
  fadeTimer?: number;
  monitorTimer?: number;
  crossfading?: boolean;
  masterGain?: GainNode;
  stopCallbacks: Array<() => void>;
  timers: number[];
}

let activeAmbient: ActiveAmbientSession | null = null;
let visibilityBound = false;

function clampVolume(v: number): number {
  return Math.max(0.05, Math.min(1, v));
}

function updateMediaSession(track: TarotSoundscapeId, playing: boolean): void {
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
  try {
    const meta = TAROT_SOUNDSCAPE_CATALOG.find((t) => t.id === track);
    if (typeof MediaMetadata !== "undefined" && meta) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: meta.label,
        artist: "GENSHU | TAROT 療癒聲景",
        album: "Celestial Oracles",
      });
    }
    navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    navigator.mediaSession.setActionHandler("play", () => {
      if (activeAmbient?.sourceKind === "ai-audio" && activeAmbient.audioEl) {
        activeAmbient.audioEl.play().catch(() => {});
      } else {
        startTarotAmbient(track, preferredVolume);
      }
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      stopTarotAmbient();
    });
    navigator.mediaSession.setActionHandler("nexttrack", () => {
      const next = getNextSoundscapeId(track);
      startTarotAmbient(next, preferredVolume);
      onTrackChangeListener?.(next);
    });
  } catch {
    // ignore unsupported media session actions
  }
}

function bindVisibilityGuard(): void {
  if (visibilityBound || typeof document === "undefined") return;
  visibilityBound = true;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    if (sharedAudioCtx && sharedAudioCtx.state === "suspended" && activeAmbient) {
      sharedAudioCtx.resume().catch(() => {});
    }
    if (
      activeAmbient?.sourceKind === "ai-audio" &&
      activeAmbient.audioEl &&
      activeAmbient.audioEl.paused &&
      !activeAmbient.crossfading
    ) {
      activeAmbient.audioEl.play().catch(() => {});
    }
  });
}

function stopSynthSession(session: ActiveAmbientSession): void {
  session.timers.forEach((id) => window.clearInterval(id));
  const ctx = sharedAudioCtx;
  if (ctx && session.masterGain) {
    try {
      const now = ctx.currentTime;
      session.masterGain.gain.cancelScheduledValues(now);
      session.masterGain.gain.setValueAtTime(
        Math.max(0.0001, session.masterGain.gain.value),
        now
      );
      session.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    } catch {
      // ignore
    }
  }
  window.setTimeout(() => {
    session.stopCallbacks.forEach((fn) => {
      try {
        fn();
      } catch {
        // ignore
      }
    });
  }, 500);
}

function stopAiAudioSession(session: ActiveAmbientSession): void {
  if (session.fadeTimer) window.clearInterval(session.fadeTimer);
  if (session.monitorTimer) window.clearInterval(session.monitorTimer);
  [session.audioEl, session.nextEl].forEach((el) => {
    if (!el) return;
    const startVol = el.volume;
    let step = 0;
    const steps = 8;
    const fadeOut = window.setInterval(() => {
      step += 1;
      el.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        window.clearInterval(fadeOut);
        el.pause();
        el.currentTime = 0;
      }
    }, 40);
  });
}

export function stopTarotAmbient(): void {
  if (!activeAmbient) return;
  const session = activeAmbient;
  activeAmbient = null;
  updateMediaSession(session.track, false);
  if (session.sourceKind === "ai-audio") {
    stopAiAudioSession(session);
  } else {
    stopSynthSession(session);
  }
}

export function setTarotAmbientVolume(volume: number): void {
  preferredVolume = clampVolume(volume);
  if (!activeAmbient) return;
  if (activeAmbient.sourceKind === "ai-audio" && activeAmbient.audioEl) {
    if (!activeAmbient.crossfading) {
      activeAmbient.audioEl.volume = preferredVolume * 0.72;
    }
    return;
  }
  if (!sharedAudioCtx || !activeAmbient.masterGain) return;
  try {
    const now = sharedAudioCtx.currentTime;
    activeAmbient.masterGain.gain.cancelScheduledValues(now);
    activeAmbient.masterGain.gain.linearRampToValueAtTime(
      preferredVolume * 0.24,
      now + 0.15
    );
  } catch {
    // ignore
  }
}

export function getActiveTarotAmbientTrack(): TarotSoundscapeId | null {
  return activeAmbient?.track ?? null;
}

export function nextTarotAmbientTrack(): TarotSoundscapeId {
  const current = activeAmbient?.track ?? "singing_bowl";
  const next = getNextSoundscapeId(current);
  startTarotAmbient(next, preferredVolume);
  onTrackChangeListener?.(next);
  return next;
}

function startSynthAmbient(track: TarotSoundscapeId, volume: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const masterGain = ctx.createGain();
  const targetGain = clampVolume(volume) * 0.24;
  const now = ctx.currentTime;
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.8);
  masterGain.connect(ctx.destination);

  const stopCallbacks: Array<() => void> = [
    () => {
      try {
        masterGain.disconnect();
      } catch {
        // ignore
      }
    },
  ];
  const timers: number[] = [];

  if (track === "singing_bowl") {
    const freqs = [108, 216, 324.4];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(idx === 0 ? 0.34 : idx === 1 ? 0.26 : 0.12, now);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      stopCallbacks.push(() => {
        osc.stop();
        osc.disconnect();
      });
    });

    const bowlNotes = [432, 540, 648, 486];
    let step = 0;
    const strikeBowl = () => {
      if (!activeAmbient || activeAmbient.track !== "singing_bowl") return;
      const t = ctx.currentTime;
      const freq = bowlNotes[step % bowlNotes.length];
      step += 1;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const env = ctx.createGain();
      o1.type = "sine";
      o2.type = "sine";
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq * 2.756, t);
      const o2g = ctx.createGain();
      o2g.gain.setValueAtTime(0.12, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.18, t + 0.14);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 4.4);
      o1.connect(env);
      o2.connect(o2g);
      o2g.connect(env);
      env.connect(masterGain);
      o1.start(t);
      o2.start(t);
      o1.stop(t + 4.6);
      o2.stop(t + 4.6);
    };
    strikeBowl();
    timers.push(window.setInterval(strikeBowl, 6200));
  } else if (track === "starlight_pad") {
    const chord = [196, 246.94, 293.66, 392, 440];
    chord.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.13 / (1 + idx * 0.18), now);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      stopCallbacks.push(() => {
        osc.stop();
        osc.disconnect();
      });
    });
  } else if (track === "soft_rain") {
    const rainBuf = createPinkNoiseBuffer(ctx, 5);
    const src = ctx.createBufferSource();
    src.buffer = rainBuf;
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1150, now);
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(180, now);

    const rainGain = ctx.createGain();
    rainGain.gain.setValueAtTime(0.85, now);

    src.connect(hp);
    hp.connect(lp);
    lp.connect(rainGain);
    rainGain.connect(masterGain);
    src.start(now);

    stopCallbacks.push(() => {
      src.stop();
      src.disconnect();
      hp.disconnect();
      lp.disconnect();
      rainGain.disconnect();
    });

    const dropNotes = [528, 660, 792, 1056];
    let idx = 0;
    const drop = () => {
      if (!activeAmbient || activeAmbient.track !== "soft_rain") return;
      const t = ctx.currentTime;
      const freq = dropNotes[idx % dropNotes.length];
      idx += 1;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 1.15, t + 0.06);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      o.connect(g);
      g.connect(masterGain);
      o.start(t);
      o.stop(t + 0.5);
    };
    timers.push(window.setInterval(drop, 2900));
  }

  activeAmbient = {
    track,
    sourceKind: "synth",
    masterGain,
    stopCallbacks,
    timers,
  };
  updateMediaSession(track, true);
}

/**
 * Dual-Deck Gapless Crossfade AI-Audio Engine + Continuous Playlist Auto-Advance
 * Guarantees zero silent gaps, lock-screen Media Session controls & tab-switch continuity.
 */
function startAiAudioTrack(
  track: TarotSoundscapeId,
  volume: number,
  initialFade = true
): void {
  const meta = TAROT_SOUNDSCAPE_CATALOG.find((t) => t.id === track);
  if (!meta?.aiMastered || !meta.audioUrl || typeof window === "undefined") {
    startSynthAmbient(track, volume);
    return;
  }

  try {
    const audio = new Audio(meta.audioUrl);
    audio.preload = "auto";
    audio.loop = false;
    audio.volume = initialFade ? 0.01 : clampVolume(volume) * 0.72;

    const session: ActiveAmbientSession = {
      track,
      sourceKind: "ai-audio",
      audioEl: audio,
      stopCallbacks: [],
      timers: [],
    };
    activeAmbient = session;
    updateMediaSession(track, true);

    const triggerCrossfadeNext = () => {
      if (activeAmbient !== session || session.crossfading) return;
      session.crossfading = true;
      const nextTrack = autoNextEnabled ? getNextSoundscapeId(track) : track;
      const nextMeta = TAROT_SOUNDSCAPE_CATALOG.find((t) => t.id === nextTrack);
      if (!nextMeta?.aiMastered || !nextMeta.audioUrl) {
        stopTarotAmbient();
        startSynthAmbient(nextTrack, preferredVolume);
        onTrackChangeListener?.(nextTrack);
        return;
      }

      const incoming = new Audio(nextMeta.audioUrl);
      incoming.preload = "auto";
      incoming.loop = false;
      incoming.volume = 0.005;
      session.nextEl = incoming;

      incoming
        .play()
        .then(() => {
          if (activeAmbient !== session) {
            incoming.pause();
            return;
          }
          const outgoingStart = audio.volume;
          const targetVol = preferredVolume * 0.72;
          const steps = 20;
          let step = 0;
          if (session.fadeTimer) window.clearInterval(session.fadeTimer);
          session.fadeTimer = window.setInterval(() => {
            if (activeAmbient !== session) {
              if (session.fadeTimer) window.clearInterval(session.fadeTimer);
              incoming.pause();
              return;
            }
            step += 1;
            const ratio = step / steps;
            // Smooth equal-power-style crossfade
            audio.volume = Math.max(0, outgoingStart * Math.cos(ratio * Math.PI * 0.5));
            incoming.volume = Math.min(
              targetVol,
              targetVol * Math.sin(ratio * Math.PI * 0.5)
            );
            if (step >= steps) {
              if (session.fadeTimer) window.clearInterval(session.fadeTimer);
              audio.pause();
              audio.currentTime = 0;
              session.audioEl = incoming;
              session.nextEl = undefined;
              session.track = nextTrack;
              session.crossfading = false;
              updateMediaSession(nextTrack, true);
              if (nextTrack !== track) {
                onTrackChangeListener?.(nextTrack);
              }
              // Re-attach monitor on the new active element
              startMonitor(incoming);
            }
          }, (CROSSFADE_SECONDS * 1000) / steps);
        })
        .catch(() => {
          // Seamless restart fallback
          session.crossfading = false;
          audio.currentTime = 0;
          audio.play().catch(() => {});
        });
    };

    const startMonitor = (el: HTMLAudioElement) => {
      if (session.monitorTimer) window.clearInterval(session.monitorTimer);
      session.monitorTimer = window.setInterval(() => {
        if (activeAmbient !== session) {
          if (session.monitorTimer) window.clearInterval(session.monitorTimer);
          return;
        }
        if (
          Number.isFinite(el.duration) &&
          el.duration > CROSSFADE_SECONDS + 2 &&
          el.duration - el.currentTime <= CROSSFADE_SECONDS
        ) {
          triggerCrossfadeNext();
        }
      }, 350);
      el.onended = () => {
        if (activeAmbient === session && !session.crossfading) {
          triggerCrossfadeNext();
        }
      };
    };

    audio
      .play()
      .then(() => {
        if (activeAmbient !== session) return;
        startMonitor(audio);
        if (!initialFade) return;
        const targetVol = preferredVolume * 0.72;
        let step = 0;
        const steps = 12;
        session.fadeTimer = window.setInterval(() => {
          if (activeAmbient !== session) {
            if (session.fadeTimer) window.clearInterval(session.fadeTimer);
            return;
          }
          step += 1;
          audio.volume = Math.min(targetVol, (targetVol * step) / steps);
          if (step >= steps && session.fadeTimer) {
            window.clearInterval(session.fadeTimer);
          }
        }, 50);
      })
      .catch(() => {
        if (activeAmbient === session) {
          activeAmbient = null;
          startSynthAmbient(track, volume);
        }
      });
  } catch {
    startSynthAmbient(track, volume);
  }
}

export function startTarotAmbient(track: TarotSoundscapeId, volume = 0.45): void {
  bindVisibilityGuard();
  preferredVolume = clampVolume(volume);
  stopTarotAmbient();
  startAiAudioTrack(track, preferredVolume, true);
}
