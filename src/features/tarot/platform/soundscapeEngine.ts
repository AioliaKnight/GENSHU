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
    desc: "五聲調式空靈長音與緩慢呼吸濾波，陪伴深度解牌",
    audioUrl: "/tarot/audio/starlight_pad.mp3",
    aiMastered: false,
  },
  {
    id: "soft_rain",
    label: "細雨書房",
    desc: "柔密窗雨白噪與清脆水滴泛音，專注閱讀與書寫日誌",
    audioUrl: "/tarot/audio/soft_rain.mp3",
    aiMastered: false,
  },
];

const AI_SFX_URLS: Partial<Record<TarotRitualTone, string>> = {
  chime: "/tarot/audio/sfx-chime.mp3",
};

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

/**
 * AI-Mastered Ritual SFX with automatic offline Web Audio fallback
 */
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
  fadeTimer?: number;
  masterGain?: GainNode;
  stopCallbacks: Array<() => void>;
  timers: number[];
}

let activeAmbient: ActiveAmbientSession | null = null;

function clampVolume(v: number): number {
  return Math.max(0.05, Math.min(1, v));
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
  const el = session.audioEl;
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
  }, 45);
}

export function stopTarotAmbient(): void {
  if (!activeAmbient) return;
  const session = activeAmbient;
  activeAmbient = null;
  if (session.sourceKind === "ai-audio") {
    stopAiAudioSession(session);
  } else {
    stopSynthSession(session);
  }
}

export function setTarotAmbientVolume(volume: number): void {
  if (!activeAmbient) return;
  const target = clampVolume(volume);
  if (activeAmbient.sourceKind === "ai-audio" && activeAmbient.audioEl) {
    activeAmbient.audioEl.volume = target * 0.72;
    return;
  }
  if (!sharedAudioCtx || !activeAmbient.masterGain) return;
  try {
    const now = sharedAudioCtx.currentTime;
    activeAmbient.masterGain.gain.cancelScheduledValues(now);
    activeAmbient.masterGain.gain.linearRampToValueAtTime(target * 0.24, now + 0.15);
  } catch {
    // ignore
  }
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

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.11, now);
    lfoGain.gain.setValueAtTime(0.035, now);
    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);
    lfo.start(now);
    stopCallbacks.push(() => {
      lfo.stop();
      lfo.disconnect();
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
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(620, now);
    filter.Q.setValueAtTime(0.9, now);
    filter.connect(masterGain);
    stopCallbacks.push(() => filter.disconnect());

    const filterLfo = ctx.createOscillator();
    const filterLfoGain = ctx.createGain();
    filterLfo.frequency.setValueAtTime(0.08, now);
    filterLfoGain.gain.setValueAtTime(240, now);
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(filter.frequency);
    filterLfo.start(now);
    stopCallbacks.push(() => {
      filterLfo.stop();
      filterLfo.disconnect();
    });

    const chord = [196, 246.94, 293.66, 392, 440];
    chord.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 4.5, now);
      g.gain.setValueAtTime(0.14 / (1 + idx * 0.18), now);
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      stopCallbacks.push(() => {
        osc.stop();
        osc.disconnect();
      });
    });

    const shimmerNotes = [587.33, 659.25, 783.99, 880, 987.77];
    let n = 0;
    const sparkle = () => {
      if (!activeAmbient || activeAmbient.track !== "starlight_pad") return;
      const t = ctx.currentTime;
      const freq = shimmerNotes[n % shimmerNotes.length];
      n += 2;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
      o.connect(g);
      g.connect(masterGain);
      o.start(t);
      o.stop(t + 2.8);
    };
    timers.push(window.setInterval(sparkle, 3600));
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
}

/**
 * Hybrid AI-Audio-First + Offline Web Audio Fallback Soundscape Engine
 */
export function startTarotAmbient(track: TarotSoundscapeId, volume = 0.45): void {
  stopTarotAmbient();

  const meta = TAROT_SOUNDSCAPE_CATALOG.find((t) => t.id === track);
  if (meta?.aiMastered && meta.audioUrl && typeof window !== "undefined") {
    try {
      const audio = new Audio(meta.audioUrl);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.01;

      const targetVol = clampVolume(volume) * 0.72;
      const session: ActiveAmbientSession = {
        track,
        sourceKind: "ai-audio",
        audioEl: audio,
        stopCallbacks: [],
        timers: [],
      };
      activeAmbient = session;

      audio
        .play()
        .then(() => {
          if (activeAmbient !== session) return;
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
      return;
    } catch {
      // Fall through to Web Audio synthesis
    }
  }

  startSynthAmbient(track, volume);
}
