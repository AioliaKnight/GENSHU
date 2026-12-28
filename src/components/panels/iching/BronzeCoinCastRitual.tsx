"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Coins, Hand, RotateCcw, Sparkles } from "lucide-react";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

const YAO_POSITIONS = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"] as const;

type CoinFace = 2 | 3; // 2 = 陰面（背）, 3 = 陽面（字）
type CoinSum = 6 | 7 | 8 | 9;

interface CastLineRecord {
  position: number; // 0..5
  faces: [CoinFace, CoinFace, CoinFace];
  sum: CoinSum;
}

function describeCoinSum(sum: CoinSum): { label: string; symbol: string; isYang: boolean; isMoving: boolean } {
  switch (sum) {
    case 9:
      return { label: "老陽動", symbol: "○", isYang: true, isMoving: true };
    case 6:
      return { label: "老陰動", symbol: "×", isYang: false, isMoving: true };
    case 7:
      return { label: "少陽", symbol: "", isYang: true, isMoving: false };
    case 8:
    default:
      return { label: "少陰", symbol: "", isYang: false, isMoving: false };
  }
}

function triggerHaptic(pattern: number | number[]) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {
    // ignore unsupported environments
  }
}

/**
 * Pure-SVG Antique Square-Holed Bronze Cash Coin (開元通寶銅錢)
 * Yang (3): Inscribed obverse; Yin (2): Minimalist cloud-scroll reverse.
 */
function AntiqueBronzeCoinSvg({
  face,
  spinning,
  delay = 0,
}: {
  face: CoinFace;
  spinning: boolean;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const isYang = face === 3;

  return (
    <m.div
      animate={
        spinning && !prefersReduced
          ? {
              y: [0, -24, 4, -8, 0],
              rotateX: [0, 540, 900],
              rotateZ: [0, isYang ? 22 : -22, 0],
              scale: [1, 1.08, 0.96, 1],
            }
          : { y: 0, rotateX: 0, rotateZ: 0, scale: 1 }
      }
      transition={{
        duration: 0.56,
        delay,
        ease: SONG_EASE,
      }}
      className="relative w-14 h-14 sm:w-16 sm:h-16 select-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" aria-hidden="true">
        {/* Outer Bronze Rim */}
        <circle
          cx="32"
          cy="32"
          r="30"
          fill={isYang ? "#9a7640" : "#6c5d48"}
          stroke={isYang ? "#d6b676" : "#a8987b"}
          strokeWidth="2"
        />
        {/* Inner Recessed Patina Ring */}
        <circle
          cx="32"
          cy="32"
          r="24.5"
          fill={isYang ? "#7f5f31" : "#55493a"}
          stroke={isYang ? "#c9a667" : "#8b7c65"}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        {/* Square Central Hole (方孔) */}
        <rect
          x="24.5"
          y="24.5"
          width="15"
          height="15"
          rx="1"
          fill="var(--bg-card)"
          stroke={isYang ? "#d6b676" : "#a8987b"}
          strokeWidth="1.4"
        />
        {isYang ? (
          /* Obverse (字面 · 陽 · 3) — Four Classical Characters */
          <g
            fill="#f5e6c4"
            fontSize="7.8"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="central"
            className="font-serif-editorial"
          >
            <text x="32" y="15.5">開</text>
            <text x="32" y="48.5">元</text>
            <text x="48.5" y="32">通</text>
            <text x="15.5" y="32">寶</text>
          </g>
        ) : (
          /* Reverse (背面 · 陰 · 2) — Subtle Crescent & Patina Arcs */
          <g fill="none" stroke="#d9ccb0" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.78">
            <path d="M 24 15.5 A 12 12 0 0 1 40 15.5" />
            <path d="M 24 48.5 A 12 12 0 0 0 40 48.5" />
            <circle cx="15.5" cy="32" r="1.4" fill="#d9ccb0" stroke="none" />
            <circle cx="48.5" cy="32" r="1.4" fill="#d9ccb0" stroke="none" />
          </g>
        )}
      </svg>
    </m.div>
  );
}

export function BronzeCoinCastRitual({
  loading,
  onCompleteCast,
}: {
  loading: boolean;
  onCompleteCast: (coinSums: CoinSum[]) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [lines, setLines] = useState<CastLineRecord[]>([]);
  const [activeFaces, setActiveFaces] = useState<[CoinFace, CoinFace, CoinFace]>([3, 2, 3]);
  const [spinning, setSpinning] = useState(false);
  const [autoCasting, setAutoCasting] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const rollThreeCoins = (): { faces: [CoinFace, CoinFace, CoinFace]; sum: CoinSum } => {
    const f1: CoinFace = Math.random() < 0.5 ? 2 : 3;
    const f2: CoinFace = Math.random() < 0.5 ? 2 : 3;
    const f3: CoinFace = Math.random() < 0.5 ? 2 : 3;
    return { faces: [f1, f2, f3], sum: (f1 + f2 + f3) as CoinSum };
  };

  const handleSingleToss = () => {
    if (spinning || autoCasting || loading) return;

    // If previous 6-line ritual finished, start fresh from 初爻
    const baseLines = lines.length >= 6 ? [] : lines;
    const nextPos = baseLines.length;
    const rolled = rollThreeCoins();

    setSpinning(true);
    setActiveFaces(rolled.faces);
    triggerHaptic([16, 26, 14]);

    const t = window.setTimeout(() => {
      const nextLines = [
        ...baseLines,
        { position: nextPos, faces: rolled.faces, sum: rolled.sum },
      ];
      setLines(nextLines);
      setSpinning(false);

      if (nextLines.length === 6) {
        triggerHaptic([24, 36, 28]);
        onCompleteCast(nextLines.map((l) => l.sum));
      }
    }, prefersReduced ? 80 : 540);
    timersRef.current.push(t);
  };

  const handleAutoSequence = () => {
    if (spinning || autoCasting || loading) return;
    clearTimers();
    setLines([]);
    setAutoCasting(true);

    const generated: CastLineRecord[] = Array.from({ length: 6 }, (_, position) => {
      const rolled = rollThreeCoins();
      return { position, faces: rolled.faces, sum: rolled.sum };
    });

    const stepMs = prefersReduced ? 70 : 280;
    generated.forEach((rec, idx) => {
      const t = window.setTimeout(() => {
        setSpinning(true);
        setActiveFaces(rec.faces);
        triggerHaptic(12);
        const settle = window.setTimeout(() => {
          setLines(generated.slice(0, idx + 1));
          setSpinning(false);
          if (idx === 5) {
            setAutoCasting(false);
            triggerHaptic([24, 36, 28]);
            onCompleteCast(generated.map((l) => l.sum));
          }
        }, prefersReduced ? 40 : 190);
        timersRef.current.push(settle);
      }, idx * stepMs);
      timersRef.current.push(t);
    });
  };

  const handleReset = () => {
    clearTimers();
    setLines([]);
    setSpinning(false);
    setAutoCasting(false);
  };

  const currentYaoLabel =
    lines.length >= 6 ? "六爻已成" : `第 ${lines.length + 1} 搖 · ${YAO_POSITIONS[lines.length]}`;

  return (
    <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 sm:p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="seal-stamp seal-stamp-hanko text-[length:var(--type-meta)]">銅錢</span>
          <span className="font-serif-editorial text-xs sm:text-[13px] font-semibold text-[var(--text-main)]">
            金錢課・三枚開元通寶搖卦台
          </span>
          <span className="text-xs font-mono tone-gold font-semibold">
            {currentYaoLabel}
          </span>
        </div>

        {lines.length > 0 && !autoCasting && (
          <button
            type="button"
            onClick={handleReset}
            className="text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>重置卦台</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
        {/* Left 7 cols: Tactile Bronze Coin Bowl + Bagua Resonance Astrolabe */}
        <div className="sm:col-span-7 flex flex-col items-center gap-3 rounded-xl bg-[var(--bg-card)]/85 border border-[var(--border-subtle)] p-4">
          <div className="flex items-center justify-center gap-3 sm:gap-4 py-1">
            <GenshuMascotScene
              scene={
                lines.length >= 6
                  ? "iching-complete"
                  : spinning || autoCasting
                  ? "iching-casting"
                  : "iching-ready"
              }
              size={60}
              active={spinning || autoCasting}
              bubbleAlign="left"
            />
            {activeFaces.map((face, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <AntiqueBronzeCoinSvg face={face} spinning={spinning} delay={idx * 0.05} />
                <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                  {face === 3 ? "字・陽" : "背・陰"}
                </span>
              </div>
            ))}
          </div>

          <div className="w-full flex flex-wrap items-center justify-center gap-2 pt-1">
            <m.button
              type="button"
              disabled={spinning || autoCasting || loading}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={handleSingleToss}
              className="flex-1 min-w-[140px] py-2 px-3.5 rounded-lg btn-imperial text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-55"
            >
              <Hand className="w-3.5 h-3.5" />
              <span>
                {lines.length >= 6
                  ? "重新逐爻搖卦（初爻）"
                  : `親手搖出 ${YAO_POSITIONS[lines.length]}（${lines.length}/6）`}
              </span>
            </m.button>

            <m.button
              type="button"
              disabled={spinning || autoCasting || loading}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={handleAutoSequence}
              className="py-2 px-3 rounded-lg surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-55 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 tone-gold" />
              <span>{autoCasting ? "連搖成卦中…" : "靜心六次連搖"}</span>
            </m.button>
          </div>
        </div>

        {/* Right 5 cols: Live Bottom-to-Top Ink Hexagram Canvas */}
        <div className="sm:col-span-5 rounded-xl bg-[var(--bg-card)]/70 border border-[var(--border-subtle)] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
            <span>即時畫卦（由初至上）</span>
            <span className="inline-flex items-center gap-1">
              <Coins className="w-3 h-3 tone-gold" />
              {lines.length} / 6
            </span>
          </div>

          <div className="space-y-1.5 py-0.5">
            {[5, 4, 3, 2, 1, 0].map((pos) => {
              const rec = lines[pos];
              const meta = rec ? describeCoinSum(rec.sum) : null;
              return (
                <div key={pos} className="flex items-center gap-2 h-5">
                  <span className="w-7 text-[length:var(--type-meta)] font-serif-editorial text-[var(--text-muted)] shrink-0">
                    {YAO_POSITIONS[pos]}
                  </span>

                  <div className="flex-1 flex items-center">
                    <AnimatePresence mode="wait">
                      {meta ? (
                        <m.div
                          key={`${pos}-${rec.sum}`}
                          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          transition={{ duration: 0.34, ease: SONG_EASE }}
                          style={{ transformOrigin: "left center" }}
                          className="w-full flex items-center gap-1.5"
                        >
                          {meta.isYang ? (
                            <span
                              className={`block h-[5px] w-full rounded-[2px] ${
                                meta.isMoving
                                  ? "bg-[var(--accent-cinnabar)]"
                                  : "bg-[var(--text-main)]"
                              }`}
                            />
                          ) : (
                            <span className="w-full flex items-center gap-2">
                              <span
                                className={`block h-[5px] flex-1 rounded-[2px] ${
                                  meta.isMoving
                                    ? "bg-[var(--accent-cinnabar)]"
                                    : "bg-[var(--text-main)]"
                                }`}
                              />
                              <span
                                className={`block h-[5px] flex-1 rounded-[2px] ${
                                  meta.isMoving
                                    ? "bg-[var(--accent-cinnabar)]"
                                    : "bg-[var(--text-main)]"
                                }`}
                              />
                            </span>
                          )}
                        </m.div>
                      ) : (
                        <span className="block h-[2px] w-full rounded-full border-b border-dashed border-[var(--border-strong)]/45" />
                      )}
                    </AnimatePresence>
                  </div>

                  <span
                    className={`w-12 text-right text-[length:var(--type-meta)] font-mono shrink-0 ${
                      meta?.isMoving ? "tone-cinnabar font-semibold" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {meta ? `${meta.label}${meta.symbol}` : "待搖"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
