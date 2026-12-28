"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { TAROT_CARD_BACK_IMG } from "@/lib/data/tarot78DB";
import { isTarotSoundEnabled, playTarotFoley, setTarotSoundEnabled } from "@/lib/audio/tarotFoley";
import type { SpreadPositionDef } from "@/lib/engines/tarotEngine";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";
import {
  Hand,
  Layers,
  LayoutGrid,
  RefreshCw,
  Scissors,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

export interface ShuffledDeckSlot {
  slotIndex: number; // 0..77 or 0..21
  cardId: string;
  isReversed: boolean;
}

interface TarotDeckPickerProps {
  stage: "shuffling" | "cutting" | "picking";
  question: string;
  spreadName: string;
  positions: SpreadPositionDef[];
  shuffledDeck: ShuffledDeckSlot[];
  pickedSlotIndices: number[];
  onCutDeck: (pileIndex: 0 | 1 | 2) => void;
  onSkipCut: () => void;
  onPickSlot: (slotIndex: number) => void;
  onAutoPickRemaining: () => void;
  onReshuffle: () => void;
  isCommitting?: boolean;
}

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

function triggerSoftHaptic(pattern: number | number[] = 10) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {
    // ignore unsupported haptic APIs
  }
}

const ArcCardButton = React.memo(function ArcCardButton({
  slotIndex,
  isPicked,
  isHovered,
  isCommitting,
  hasNextPosition,
  totalDeckCount,
  isFull78,
  localIdx,
  overlapPx,
  angle,
  arcDropY,
  neighborShift,
  onEnter,
  onLeave,
  onPick,
}: {
  slotIndex: number;
  isPicked: boolean;
  isHovered: boolean;
  isCommitting: boolean;
  hasNextPosition: boolean;
  totalDeckCount: number;
  isFull78: boolean;
  localIdx: number;
  overlapPx: number;
  angle: number;
  arcDropY: number;
  neighborShift: number;
  onEnter: (idx: number) => void;
  onLeave: (idx: number) => void;
  onPick: (idx: number) => void;
}) {
  return (
    <button
      type="button"
      disabled={isPicked || isCommitting || !hasNextPosition}
      onMouseEnter={() => onEnter(slotIndex)}
      onMouseLeave={() => onLeave(slotIndex)}
      onFocus={() => onEnter(slotIndex)}
      onBlur={() => onLeave(slotIndex)}
      onClick={() => onPick(slotIndex)}
      aria-label={`從完整 ${totalDeckCount} 張牌組選取第 ${slotIndex + 1} 張牌`}
      style={{
        marginLeft: localIdx === 0 ? 0 : overlapPx,
        transform: `translate3d(${neighborShift}px, ${arcDropY}px, 0) rotate(${angle}deg)`,
        zIndex: isHovered ? 60 : localIdx + 1,
        transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative ${
        isFull78 ? "w-[64px]" : "w-[78px]"
      } aspect-[100/171] focus:outline-none select-none ${
        isPicked ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      <div
        style={{
          transform: isPicked
            ? "translate3d(0, -44px, 0) scale(0.78)"
            : isHovered
            ? `translate3d(0, -24px, 0) rotate(${-angle}deg) scale(1.14)`
            : "translate3d(0, 0, 0) scale(1)",
        }}
        className={`w-full h-full rounded-lg overflow-hidden bg-[#151412] transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isPicked
            ? "opacity-0"
            : isHovered
            ? "ring-2 ring-[#d9bb86]"
            : "ring-1 ring-[#dfc79a]/38"
        }`}
      >
        <img
          src={TAROT_CARD_BACK_IMG}
          alt={`第 ${slotIndex + 1} 張牌背`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover"
        />
        {isHovered && !isPicked && (
          <span className="absolute inset-x-0 bottom-0 bg-[#181714]/90 text-[#ebd6aa] text-xs font-mono font-semibold py-0.5 text-center">
            #{String(slotIndex + 1).padStart(2, "0")}
          </span>
        )}
      </div>
    </button>
  );
});

const RibbonCardButton = React.memo(function RibbonCardButton({
  slotIndex,
  idx,
  isPicked,
  isCommitting,
  hasNextPosition,
  totalDeckCount,
  onPick,
}: {
  slotIndex: number;
  idx: number;
  isPicked: boolean;
  isCommitting: boolean;
  hasNextPosition: boolean;
  totalDeckCount: number;
  onPick: (idx: number) => void;
}) {
  return (
    <button
      type="button"
      disabled={isPicked || isCommitting || !hasNextPosition}
      onClick={() => onPick(slotIndex)}
      aria-label={`從完整 ${totalDeckCount} 張牌組選取第 ${slotIndex + 1} 張牌`}
      style={{
        marginLeft: idx === 0 ? 0 : -24,
        zIndex: idx + 1,
      }}
      className={`relative w-[70px] sm:w-[76px] shrink-0 aspect-[100/171] focus:outline-none ${
        isPicked ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      <div
        className={`w-full h-full rounded-[10px] overflow-hidden bg-[#151412] ring-1 ring-[#dfc79a]/40 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isPicked
            ? "opacity-0 -translate-y-8 scale-75"
            : "sm:hover:-translate-y-4 sm:hover:scale-105 sm:hover:ring-2 sm:hover:ring-[#d9bb86] active:-translate-y-3 active:scale-105 active:ring-2 active:ring-[#d9bb86]"
        }`}
      >
        <img
          src={TAROT_CARD_BACK_IMG}
          alt={`第 ${slotIndex + 1} 張牌背`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-1 right-1 text-[11.5px] font-mono font-semibold px-1 rounded bg-[#161513]/82 text-[#ebd6aa]">
          {slotIndex + 1}
        </span>
      </div>
    </button>
  );
});

export function TarotDeckPicker({
  stage,
  question,
  spreadName,
  positions,
  shuffledDeck,
  pickedSlotIndices,
  onCutDeck,
  onSkipCut,
  onPickSlot,
  onAutoPickRemaining,
  onReshuffle,
  isCommitting = false,
}: TarotDeckPickerProps) {
  const prefersReduced = useReducedMotion();
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [layoutMode, setLayoutMode] = useState<"arc" | "ribbon">("arc");
  const [cuttingPile, setCuttingPile] = useState<number | null>(null);
  const [activeRibbonSection, setActiveRibbonSection] = useState<0 | 1 | 2>(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const scrollRafRef = useRef<number | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const slotRailRef = useRef<HTMLDivElement | null>(null);
  const slotItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cutTimerRef = useRef<number | null>(null);

  // Desktop mouse drag-to-scroll state for Silk Ribbon
  const dragStateRef = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const totalDeckCount = shuffledDeck.length;
  const remainingCount = totalDeckCount - pickedSlotIndices.length;
  const nextPosition =
    pickedSlotIndices.length < positions.length ? positions[pickedSlotIndices.length] : null;
  const progressPct =
    positions.length > 0 ? Math.min(100, Math.round((pickedSlotIndices.length / positions.length) * 100)) : 0;

  useEffect(() => {
    setSoundOn(isTarotSoundEnabled());
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setTarotSoundEnabled(next);
      if (next) playTarotFoley("tick");
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setCuttingPile(null);
    setHoveredSlot(null);
    return () => {
      if (cutTimerRef.current) {
        window.clearTimeout(cutTimerRef.current);
        cutTimerRef.current = null;
      }
    };
  }, [stage]);

  // Smoothly center the next target slot inside the horizontal slot rail ONLY (never hijacks vertical page scroll)
  useEffect(() => {
    if (stage !== "picking") return;
    const rail = slotRailRef.current;
    const targetIdx = Math.min(positions.length - 1, pickedSlotIndices.length);
    const el = slotItemRefs.current[targetIdx];
    if (!rail || !el || rail.scrollWidth <= rail.clientWidth) return;
    const targetLeft = el.offsetLeft - (rail.clientWidth - el.offsetWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, targetLeft)),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [stage, pickedSlotIndices.length, positions.length, prefersReduced]);

  const handleSelectCutPile = (pile: 0 | 1 | 2) => {
    if (cuttingPile !== null) return;
    setCuttingPile(pile);
    playTarotFoley("shuffle");
    triggerSoftHaptic([10, 24, 14]);
    if (cutTimerRef.current) window.clearTimeout(cutTimerRef.current);
    cutTimerRef.current = window.setTimeout(() => {
      onCutDeck(pile);
    }, prefersReduced ? 120 : 540);
  };

  const handleHoverEnter = useCallback((slotIndex: number) => {
    playTarotFoley("tick");
    triggerSoftHaptic(6);
    setHoveredSlot(slotIndex);
  }, []);

  const handleHoverLeave = useCallback((slotIndex: number) => {
    setHoveredSlot((prev) => (prev === slotIndex ? null : prev));
  }, []);

  const handlePickCard = useCallback(
    (slotIndex: number) => {
      if (dragStateRef.current.moved) return;
      playTarotFoley("pick");
      triggerSoftHaptic(14);
      setHoveredSlot((prev) => (prev === slotIndex ? null : prev));
      onPickSlot(slotIndex);
    },
    [onPickSlot]
  );

  const scrollRibbonToSection = (section: 0 | 1 | 2) => {
    const el = ribbonRef.current;
    if (!el) return;
    setActiveRibbonSection(section);
    const ratio = section === 0 ? 0 : section === 1 ? 0.5 : 1;
    el.scrollTo({
      left: Math.round((el.scrollWidth - el.clientWidth) * ratio),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const handleRibbonScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const el = ribbonRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = el.scrollLeft / maxScroll;
      const nextSec: 0 | 1 | 2 = ratio < 0.33 ? 0 : ratio < 0.68 ? 1 : 2;
      setActiveRibbonSection((prev) => (prev === nextSec ? prev : nextSec));
    });
  };

  const handleRibbonPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ribbonRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleRibbonPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || e.pointerType !== "mouse") return;
    const el = ribbonRef.current;
    if (!el) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.scrollLeft - dx;
  };

  const handleRibbonPointerUp = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 60);
  };

  // === PHASE 2A: IMMERSIVE RIFFLE SHUFFLE RITUAL ALTAR ===
  if (stage === "shuffling") {
    return (
      <m.section
        key="tarot-stage-shuffling"
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: SONG_EASE }}
        className="antique-frame tarot-altar-glow rounded-2xl min-h-[430px] sm:min-h-[470px] py-10 px-4 sm:px-6 flex flex-col items-center justify-center gap-6 overflow-hidden relative"
      >
        {/* Subtle Song Celestial Orbit Ring */}
        {!prefersReduced && (
          <m.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute w-72 h-72 rounded-full border border-dashed border-[var(--accent-gold)]/20"
          />
        )}

        <div className="relative w-64 h-48 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="w-52 h-52 rounded-full absolute pointer-events-none opacity-80"
            style={{ background: "radial-gradient(circle, rgba(201,166,107,0.22) 0%, transparent 68%)" }}
          />
          {[-2, -1, 0, 1, 2].map((offset) => (
            <m.div
              key={offset}
              initial={{ x: offset * 24, rotate: offset * 6, y: Math.abs(offset) * 3 }}
              animate={
                prefersReduced
                  ? { x: 0, rotate: 0, y: 0 }
                  : {
                      x: [offset * 28, offset * -20, offset * 12, 0],
                      rotate: [offset * 7, offset * -5, offset * 3, 0],
                      y: [Math.abs(offset) * 4, -8 + Math.abs(offset) * 2, 0],
                    }
              }
              transition={{
                duration: 0.92,
                ease: SONG_EASE,
                delay: Math.abs(offset) * 0.03,
              }}
              className="absolute w-28 aspect-[100/171] rounded-[11px] overflow-hidden bg-[#151412] ring-1 ring-[#dfc79a]/45"
              style={{ zIndex: 12 - Math.abs(offset) }}
            >
              <img
                src={TAROT_CARD_BACK_IMG}
                alt="洗牌中"
                loading="eager"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover"
              />
            </m.div>
          ))}
        </div>

        <div className="flex flex-col items-center text-center space-y-2 relative z-10">
          <div className="flex items-center gap-2.5">
            <GenshuMascotScene scene="tarot-shuffle" size={48} interactive={false} active />
            <div className="text-left">
              <div className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold px-2.5 py-0.5 rounded-full pill-gold">
                <Shuffle className="w-3 h-3" />
                {totalDeckCount} 張牌組洗牌中
              </div>
              <div className="font-serif-editorial font-bold text-base sm:text-lg tone-cinnabar tracking-[0.16em] mt-1">
                正在洗牌中…
              </div>
            </div>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] max-w-md leading-[1.8]">
            靜心默念：「<strong className="text-[var(--text-main)]">{question}</strong>」
          </p>
        </div>
      </m.section>
    );
  }

  // === PHASE 2B: INTERACTIVE 3-PILE CUT RITUAL ===
  if (stage === "cutting") {
    const piles: { id: 0 | 1 | 2; title: string; sub: string; range: string }[] = [
      { id: 0, title: "左邊牌疊", sub: "從牌組前段切牌", range: `第 1–${Math.floor(totalDeckCount / 3)} 張` },
      { id: 1, title: "中間牌疊", sub: "從牌組中段切牌", range: `第 ${Math.floor(totalDeckCount / 3) + 1}–${Math.floor((totalDeckCount * 2) / 3)} 張` },
      { id: 2, title: "右邊牌疊", sub: "從牌組後段切牌", range: `第 ${Math.floor((totalDeckCount * 2) / 3) + 1}–${totalDeckCount} 張` },
    ];

    return (
      <m.section
        key="tarot-stage-cutting"
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: SONG_EASE }}
        className="antique-frame tarot-altar-glow rounded-2xl min-h-[430px] sm:min-h-[470px] p-5 sm:p-7 flex flex-col justify-between space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full seal-stamp text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1">
                <Scissors className="w-3 h-3" />
                三疊切牌
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full pill-gold font-semibold">
                {totalDeckCount} 張牌組
              </span>
            </div>
            <h3 className="font-serif-editorial text-lg font-bold">
              選一疊切牌（也可直接跳過）
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              選中的那一疊會移到最上方，重新排好抽牌順序。
            </p>
          </div>
          <button
            type="button"
            disabled={cuttingPile !== null}
            onClick={onSkipCut}
            className="text-xs px-3 py-1.5 rounded-xl surface-elevated hover:border-[var(--accent-gold)] font-semibold tone-gold cursor-pointer active:scale-95 disabled:opacity-50"
          >
            跳過切牌，直接抽牌 ▸
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full mx-auto py-2">
          {piles.map((pile) => {
            const selected = cuttingPile === pile.id;
            return (
              <m.button
                key={pile.id}
                type="button"
                disabled={cuttingPile !== null}
                onClick={() => handleSelectCutPile(pile.id)}
                whileHover={prefersReduced || cuttingPile !== null ? undefined : { y: -6 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                animate={
                  cuttingPile === null
                    ? { opacity: 1, y: 0, scale: 1 }
                    : selected
                    ? { y: -12, scale: 1.04, opacity: 1 }
                    : { opacity: 0.35, scale: 0.96, y: 0 }
                }
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className={`surface-card rounded-2xl p-4 border flex flex-col items-center gap-3 cursor-pointer group transition-colors will-change-transform ${
                  selected
                    ? "border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-gold)]/55"
                    : "border-[var(--border-strong)]/60 hover:border-[var(--accent-cinnabar)]"
                }`}
              >
                <div className="relative w-24 h-36 flex items-center justify-center my-1">
                  {/* Stacked 3D deck illusion */}
                  <div className="absolute w-22 aspect-[100/171] rounded-xl bg-[#1f1d1a] border border-[var(--accent-gold)]/50 translate-x-2 translate-y-2" />
                  <div className="absolute w-22 aspect-[100/171] rounded-xl bg-[#282521] border border-[var(--accent-gold)]/65 translate-x-1 translate-y-1" />
                  <div className="relative w-22 aspect-[100/171] rounded-[10px] overflow-hidden bg-[#151412] ring-1 ring-[#dfc79a]/45 transition-transform group-hover:-translate-y-0.5">
                    <img
                      src={TAROT_CARD_BACK_IMG}
                      alt={pile.title}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[#ede8df] text-[11.5px] font-mono py-0.5 text-center">
                      {pile.range}
                    </span>
                  </div>
                </div>
                <div className="text-center space-y-0.5">
                  <div className="font-serif-editorial font-bold text-sm group-hover:tone-cinnabar transition-colors">
                    {pile.title}
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">{pile.sub}</div>
                </div>
              </m.button>
            );
          })}
        </div>
      </m.section>
    );
  }

  // === PHASE 2C: COMPLETE 78-CARD (OR 22-CARD) FULL-DECK PICKER ===
  const isFull78 = totalDeckCount > 24;
  const upperRow = isFull78 ? shuffledDeck.slice(0, Math.ceil(totalDeckCount / 2)) : shuffledDeck;
  const lowerRow = isFull78 ? shuffledDeck.slice(Math.ceil(totalDeckCount / 2)) : [];

  const renderArcRow = (rowSlots: ShuffledDeckSlot[], rowLabel: string) => {
    const count = rowSlots.length;
    const mid = (count - 1) / 2;
    const maxAngle = isFull78 ? 20 : 24;
    const stepDeg = count > 1 ? (maxAngle * 2) / (count - 1) : 0;
    const overlapPx = isFull78 ? -46 : -36;

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between px-2 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
          <span>{rowLabel}</span>
          <span>
            #{String(rowSlots[0].slotIndex + 1).padStart(2, "0")} — #
            {String(rowSlots[count - 1].slotIndex + 1).padStart(2, "0")}
          </span>
        </div>
        {/* Stationary hitboxes prevent hover-edge enter/leave flicker loops */}
        <div className="flex items-end justify-center pt-10 pb-5 px-4 overflow-visible min-h-[158px]">
          <div className="flex items-end justify-center">
            {rowSlots.map((slot, localIdx) => {
              const offset = localIdx - mid;
              const norm = mid > 0 ? offset / mid : 0;
              return (
                <ArcCardButton
                  key={slot.slotIndex}
                  slotIndex={slot.slotIndex}
                  isPicked={pickedSlotIndices.includes(slot.slotIndex)}
                  isHovered={hoveredSlot === slot.slotIndex}
                  isCommitting={isCommitting}
                  hasNextPosition={Boolean(nextPosition)}
                  totalDeckCount={totalDeckCount}
                  isFull78={isFull78}
                  localIdx={localIdx}
                  overlapPx={overlapPx}
                  angle={offset * stepDeg}
                  arcDropY={norm * norm * (isFull78 ? 24 : 28)}
                  neighborShift={
                    hoveredSlot === null || hoveredSlot === slot.slotIndex
                      ? 0
                      : Math.abs(hoveredSlot - slot.slotIndex) === 1
                      ? (slot.slotIndex < hoveredSlot ? -9 : 9)
                      : Math.abs(hoveredSlot - slot.slotIndex) === 2
                      ? (slot.slotIndex < hoveredSlot ? -4 : 4)
                      : 0
                  }
                  onEnter={handleHoverEnter}
                  onLeave={handleHoverLeave}
                  onPick={handlePickCard}
                />
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <m.section
      key="tarot-stage-picking"
      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: SONG_EASE }}
      className="relative overflow-hidden antique-frame tarot-altar-glow rounded-2xl min-h-[430px] sm:min-h-[470px] p-4 sm:p-6 space-y-4 sm:space-y-5"
    >
      {/* Top Ritual Command Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full seal-stamp text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1">
              <Hand className="w-3 h-3" />
              抽牌進度 {pickedSlotIndices.length} / {positions.length}
            </span>
            <span className="px-2.5 py-0.5 rounded-full pill-gold text-[length:var(--type-meta)] font-mono font-semibold">
              剩餘 {remainingCount} 張
            </span>
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg">
              {spreadName.split("（")[0]}
            </h3>
          </div>
          {nextPosition ? (
            <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-xl surface-elevated border border-[var(--accent-gold)]/45 text-xs">
              <span className="text-[var(--text-muted)] font-medium">第 {pickedSlotIndices.length + 1} 張：</span>
              <strong className="tone-cinnabar font-serif-editorial">
                {nextPosition.label}
              </strong>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                — {nextPosition.role}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 pt-0.5">
              <GenshuMascotScene scene="tarot-drawn" size={38} interactive={false} active />
              <p className="text-xs tone-jade font-semibold inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                展開牌桌中…
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap shrink-0">
          {/* Desktop View Mode Toggle: Dual-Arc Full Spread vs Continuous Ribbon */}
          <div className="hidden sm:inline-flex items-center p-0.5 rounded-xl surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)]">
            <button
              type="button"
              onClick={() => setLayoutMode("arc")}
              className={`px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                layoutMode === "arc" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Layers className="w-3 h-3" />
              星軌全展 ({totalDeckCount})
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("ribbon")}
              className={`px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                layoutMode === "ribbon" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              絲綢長卷
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? "關閉抽牌音效" : "開啟抽牌音效"}
            title={soundOn ? "音效已開" : "音效已關"}
            className="w-8 h-8 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 inline-flex items-center justify-center cursor-pointer active:scale-95"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 tone-gold" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            )}
          </button>

          <button
            type="button"
            disabled={isCommitting}
            onClick={() => {
              playTarotFoley("shuffle");
              onReshuffle();
            }}
            className="text-xs px-2.5 py-1.5 rounded-xl surface-elevated hover:border-[var(--border-strong)] font-semibold inline-flex items-center gap-1 cursor-pointer active:scale-95 disabled:opacity-50"
            title="重新洗牌"
          >
            <RefreshCw className="w-3 h-3 tone-gold" />
            重洗
          </button>

          <button
            type="button"
            disabled={isCommitting || !nextPosition}
            onClick={() => {
              playTarotFoley("pick");
              onAutoPickRemaining();
            }}
            className="text-xs px-3 py-1.5 rounded-xl pill-gold font-semibold hover:opacity-90 cursor-pointer active:scale-95 disabled:opacity-50"
          >
            自動抽完
          </button>
        </div>
      </div>

      {/* Ritual Draw Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-[var(--bg-track)] overflow-hidden">
        <m.div
          className="h-full rounded-full bg-gradient-to-r from-[var(--accent-gold)] to-[var(--accent-cinnabar)]"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.32, ease: SONG_EASE }}
        />
      </div>

      {/* Live Hover Telemetry Bar (Desktop) */}
      <div className="hidden sm:flex items-center justify-between px-3.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)]">
        <span className="text-[var(--text-muted)]">
          輕移選牌 · 共 {totalDeckCount} 張
        </span>
        <span className="font-mono font-bold tone-cinnabar tabular-nums">
          {hoveredSlot !== null
            ? `目前指向 #${String(hoveredSlot + 1).padStart(2, "0")}`
            : `待選第 ${Math.min(positions.length, pickedSlotIndices.length + 1)} / ${positions.length} 張`}
        </span>
      </div>

      {/* DESKTOP VIEW A: FULL 78-CARD DUAL-ARC (or 22-CARD SINGLE ARC) — conditionally mounted to cut DOM/GPU layers in half */}
      {isDesktop && layoutMode === "arc" && (
        <div className="space-y-2 py-1">
          {renderArcRow(upperRow, isFull78 ? "上弧星軌（前半牌組）" : "22 張大阿爾克那全展星軌")}
          {isFull78 && lowerRow.length > 0 && renderArcRow(lowerRow, "下弧星軌（後半牌組）")}
        </div>
      )}

      {/* CONTINUOUS 78-CARD SILK RIBBON — only mounted on Mobile (< sm) or when explicitly selected */}
      {(!isDesktop || layoutMode === "ribbon") && (
      <div className="space-y-2.5">
        {isFull78 && (
          <div className="flex items-center justify-center gap-1.5 text-xs">
            {(
              [
                [0, "前段 #01–26"],
                [1, "中段 #27–52"],
                [2, "後段 #53–78"],
              ] as const
            ).map(([sec, lbl]) => (
              <button
                key={sec}
                type="button"
                onClick={() => scrollRibbonToSection(sec)}
                className={`px-2.5 py-1 rounded-full border font-mono font-bold cursor-pointer transition-colors ${
                  activeRibbonSection === sec
                    ? "btn-imperial border-transparent"
                    : "surface-elevated hover:border-[var(--accent-gold)] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}

        {/* Smooth momentum scroll without snap-fighting on overlapping cards */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-6 z-20 bg-gradient-to-r from-[var(--bg-card)]/90 to-transparent rounded-l-xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-6 z-20 bg-gradient-to-l from-[var(--bg-card)]/90 to-transparent rounded-r-xl"
          />
          <div
            ref={ribbonRef}
            onScroll={handleRibbonScroll}
            onPointerDown={handleRibbonPointerDown}
            onPointerMove={handleRibbonPointerMove}
            onPointerUp={handleRibbonPointerUp}
            onPointerLeave={handleRibbonPointerUp}
            className="flex flex-nowrap items-end overflow-x-auto overscroll-x-contain touch-pan-x pt-8 pb-4 px-6 no-scrollbar select-none cursor-grab active:cursor-grabbing"
          >
            {shuffledDeck.map((slot, idx) => (
              <RibbonCardButton
                key={slot.slotIndex}
                slotIndex={slot.slotIndex}
                idx={idx}
                isPicked={pickedSlotIndices.includes(slot.slotIndex)}
                isCommitting={isCommitting}
                hasNextPosition={Boolean(nextPosition)}
                totalDeckCount={totalDeckCount}
                onPick={handlePickCard}
              />
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Live Target Spread Slots beneath Deck (Fixed-size slots prevent height-jump flicker) */}
      <div className="pt-3.5 border-t border-[var(--accent-gold)]/25 space-y-2.5">
        <div className="flex flex-col items-center gap-1.5">
          <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] text-center">
            已入陣牌位（{pickedSlotIndices.length} / {positions.length}）
          </div>
          <div className="w-full max-w-xs h-1 rounded-full bg-[var(--border-subtle)] overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-gradient-to-r from-[var(--accent-brand)] via-[var(--accent-gold)] to-[var(--accent-cinnabar)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${positions.length > 0 ? Math.round((pickedSlotIndices.length / positions.length) * 100) : 0}%` }}
            />
          </div>
        </div>
        <div
          ref={slotRailRef}
          className={`flex flex-nowrap overflow-x-auto overscroll-x-contain gap-2.5 pb-1.5 px-1 no-scrollbar ${
            positions.length <= 5 ? "sm:justify-center" : "lg:justify-center"
          }`}
        >
          {positions.map((pos, sIdx) => {
            const filled = sIdx < pickedSlotIndices.length;
            const pickedSlotNum = filled ? pickedSlotIndices[sIdx] + 1 : null;
            const isNext = sIdx === pickedSlotIndices.length;
            return (
              <div
                key={pos.label + sIdx}
                ref={(el) => {
                  slotItemRefs.current[sIdx] = el;
                }}
                className="w-[74px] sm:w-[88px] shrink-0 space-y-1 text-center"
              >
                <div
                  className={`relative aspect-[100/171] rounded-xl flex items-center justify-center overflow-hidden transition-colors ${
                    filled
                      ? "border-2 border-[var(--accent-cinnabar)]"
                      : isNext
                      ? "border-2 border-dashed border-[var(--accent-gold)] bg-[var(--accent-gold-bg)]"
                      : "border border-dashed border-[var(--border-strong)]/60 surface-elevated/50"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isNext ? "tone-gold animate-pulse" : "text-[var(--text-muted)]/70"
                    }`}
                  >
                    {sIdx + 1}
                  </span>

                  <AnimatePresence initial={false}>
                    {filled && (
                      <m.div
                        key={`filled-${pickedSlotNum}`}
                        initial={prefersReduced ? false : { y: -22, scale: 0.86, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 26 }}
                        className="absolute inset-0"
                      >
                        <img
                          src={TAROT_CARD_BACK_IMG}
                          alt="已選牌"
                          loading="eager"
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1 right-1 text-xs font-mono font-semibold px-1.5 py-0.5 rounded bg-black/75 text-[#ede8df]">
                          #{String(pickedSlotNum).padStart(2, "0")}
                        </span>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
                <div
                  className={`text-[11.5px] font-semibold truncate ${
                    isNext ? "tone-cinnabar" : "text-[var(--text-muted)]"
                  }`}
                >
                  {pos.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </m.section>
  );
}
