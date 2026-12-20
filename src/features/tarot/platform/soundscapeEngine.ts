"use client";

export type TarotSoundscapeId = "singing_bowl" | "starlight_pad" | "soft_rain";
export type TarotRitualTone = "shuffle" | "flip" | "chime" | "breath";

export const TAROT_SOUNDSCAPE_CATALOG: Array<{
  id: TarotSoundscapeId;
  label: string;
  desc: string;
}> = [
  {
    id: "singing_bowl",
    label: "頌缽靜心",
    desc: "432Hz 溫暖泛音與柔和鐘鳴，適合抽牌前沉澱思緒",
  },
  {
    id: "starlight_pad",
    label: "星夜弦音",
    desc: "五聲調式空靈長音與緩慢呼吸濾波，陪伴深度解牌",
  },
  {
    id: "soft_rain",
    label: "細雨書房",
    desc: "柔密窗雨白噪與清脆水滴泛音，專注閱讀與書寫日誌",
  },
];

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

/**
 * Tactile & Healing Ritual SFX (100% offline Web Audio synthesis)
 */
export function playTarotRitualTone(kind: TarotRitualTone): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;

    if (kind === "chime") {
      // Warm Tibetan bowl + pentatonic harp arpeggio (432Hz tuning)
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
      // Parchment card turn flutter + delicate 528Hz shimmer
      const noiseBuf = createPinkNoiseBuffer(ctx, 0.18);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1400, now);
      bp.frequency.exponentialRampToValueAtTime(2600, now + 0.09);
      bp.Q.setValueAtTime(1.6, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(0.16, now + 0.02);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
      src.start(now);

      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, now + 0.02);
      osc.frequency.exponentialRampToValueAtTime(792, now + 0.22);
      og.gain.setValueAtTime(0.0001, now + 0.02);
      og.gain.linearRampToValueAtTime(0.022, now + 0.05);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start(now + 0.02);
      osc.stop(now + 0.36);
    } else if (kind === "shuffle") {
      // Soft linen-paper 3-burst card riffle
      const noiseBuf = createPinkNoiseBuffer(ctx, 0.45);
      [0, 0.065, 0.13].forEach((offset, i) => {
        const t = now + offset;
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(950 + i * 260, t);
        bp.Q.setValueAtTime(2.0, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.14, t + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(t, offset, 0.11);
      });
    } else if (kind === "breath") {
      // Gentle singing-bowl breath cue
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(288, now);
      osc.frequency.exponentialRampToValueAtTime(432, now + 0.7);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.032, now + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.3);
    }
  } catch {
    // Ignore autoplay restrictions
  }
}

interface ActiveAmbientRig {
  track: TarotSoundscapeId;
  masterGain: GainNode;
  stopNodes: Array<() => void>;
  intervalId: number | null;
}

let activeRig: ActiveAmbientRig | null = null;

function strikeSoftBowl(ctx: AudioContext, dest: AudioNode, baseFreq: number) {
  const now = ctx.currentTime;
  [1, 2.004, 2.996].forEach((ratio, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq * ratio, now);
    const peak = i === 0 ? 0.06 : i === 1 ? 0.022 : 0.01;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (4.8 - i * 0.9));
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 5.0);
  });
}

function playRainDroplet(ctx: AudioContext, dest: AudioNode) {
  const now = ctx.currentTime;
  const scale = [528, 594, 660, 792, 880];
  const freq = scale[Math.floor(Math.random() * scale.length)];
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.016, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
  osc.connect(g);
  g.connect(dest);
  osc.start(now);
  osc.stop(now + 0.95);
}

/**
 * Start or seamlessly switch a continuous healing ambient soundscape
 */
export function startTarotAmbient(track: TarotSoundscapeId, volume = 0.45): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (activeRig && activeRig.track === track) {
    setTarotAmbientVolume(volume);
    return;
  }

  stopTarotAmbient();

  try {
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    const targetGain = Math.max(0.0001, Math.min(1, volume) * 0.55);
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(targetGain, now + 1.1);
    masterGain.connect(ctx.destination);

    const stopNodes: Array<() => void> = [];
    let intervalId: number | null = null;

    if (track === "singing_bowl") {
      // Warm 432Hz harmonic singing-bowl drone + slow breathing lowpass + periodic gentle bell
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(680, now);
      lp.connect(masterGain);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.07, now);
      lfoGain.gain.setValueAtTime(220, now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);
      lfo.start(now);
      stopNodes.push(() => lfo.stop());

      const freqs = [
        { f: 144, v: 0.14 },
        { f: 216, v: 0.11 },
        { f: 217.15, v: 0.09 },
        { f: 324, v: 0.06 },
        { f: 432, v: 0.045 },
      ];
      freqs.forEach(({ f, v }) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(v, now);
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        stopNodes.push(() => osc.stop());
      });

      strikeSoftBowl(ctx, masterGain, 432);
      const bowlNotes = [432, 324, 486, 432];
      let step = 0;
      intervalId = window.setInterval(() => {
        if (!activeRig || activeRig.track !== "singing_bowl") return;
        step = (step + 1) % bowlNotes.length;
        strikeSoftBowl(ctx, masterGain, bowlNotes[step]);
      }, 8500);
    } else if (track === "starlight_pad") {
      // Lush D-major-9 pentatonic ambient pad with slow celestial filter breathing
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(520, now);
      lp.Q.setValueAtTime(0.8, now);
      lp.connect(masterGain);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.05, now);
      lfoGain.gain.setValueAtTime(280, now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);
      lfo.start(now);
      stopNodes.push(() => lfo.stop());

      const voices = [
        { f: 146.83, type: "sine" as const, v: 0.14 },
        { f: 220.0, type: "triangle" as const, v: 0.07 },
        { f: 293.66, type: "sine" as const, v: 0.085 },
        { f: 329.63, type: "sine" as const, v: 0.06 },
        { f: 369.99, type: "sine" as const, v: 0.05 },
        { f: 294.4, type: "sine" as const, v: 0.055 },
      ];
      voices.forEach(({ f, type, v }) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(v, now);
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        stopNodes.push(() => osc.stop());
      });
    } else if (track === "soft_rain") {
      // Warm gentle study-room rain texture + occasional soft droplet harmonics
      const noiseBuf = createPinkNoiseBuffer(ctx, 5);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(760, now);

      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(160, now);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.09, now);
      lfoGain.gain.setValueAtTime(180, now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);
      lfo.start(now);

      const rainGain = ctx.createGain();
      rainGain.gain.setValueAtTime(0.75, now);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(rainGain);
      rainGain.connect(masterGain);
      src.start(now);

      stopNodes.push(() => {
        src.stop();
        lfo.stop();
      });

      intervalId = window.setInterval(() => {
        if (!activeRig || activeRig.track !== "soft_rain") return;
        if (Math.random() < 0.65) {
          playRainDroplet(ctx, masterGain);
        }
      }, 4200);
    }

    activeRig = { track, masterGain, stopNodes, intervalId };
  } catch {
    // Ignore autoplay errors
  }
}

export function setTarotAmbientVolume(volume: number): void {
  if (!activeRig || !sharedAudioCtx) return;
  try {
    const now = sharedAudioCtx.currentTime;
    const targetGain = Math.max(0.0001, Math.min(1, volume) * 0.55);
    activeRig.masterGain.gain.cancelScheduledValues(now);
    activeRig.masterGain.gain.setTargetAtTime(targetGain, now, 0.12);
  } catch {
    // Ignore
  }
}

export function stopTarotAmbient(): void {
  if (!activeRig) return;
  const rig = activeRig;
  activeRig = null;

  if (rig.intervalId !== null) {
    window.clearInterval(rig.intervalId);
  }

  if (sharedAudioCtx) {
    try {
      const now = sharedAudioCtx.currentTime;
      rig.masterGain.gain.cancelScheduledValues(now);
      rig.masterGain.gain.setValueAtTime(Math.max(0.0001, rig.masterGain.gain.value), now);
      rig.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      window.setTimeout(() => {
        rig.stopNodes.forEach((fn) => {
          try {
            fn();
          } catch {
            // Already stopped
          }
        });
        try {
          rig.masterGain.disconnect();
        } catch {
          // Ignore
        }
      }, 500);
      return;
    } catch {
      // Fall through to immediate stop
    }
  }

  rig.stopNodes.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore
    }
  });
}
