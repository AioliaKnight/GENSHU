"use client";

import React from "react";
import { MAJOR_ARCANA, TAROT_78_DECK } from "@/lib/data/tarot78DB";
import type { ShuffledDeckSlot } from "../TarotDeckPicker";
import type { TarotSpreadId } from "@/lib/types";

export type RitualStage = "setup" | "shuffling" | "cutting" | "picking" | "reading";

export type TarotReadingTab =
  | "summary"
  | "pictorial"
  | "astro"
  | "kabbalah"
  | "elements"
  | "narrative"
  | "hidden";

export interface TarotLightboxCard {
  src: string;
  title: string;
  subtitle: string;
  isReversed?: boolean;
}

export function secureRandomFloat(): number {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] / 4294967296;
  }
  return Math.random();
}

export function buildShuffledFullDeck(
  mode: "full78" | "major22",
  allowReversed: boolean
): ShuffledDeckSlot[] {
  const source = [...(mode === "major22" ? MAJOR_ARCANA : TAROT_78_DECK)];
  for (let i = source.length - 1; i > 0; i--) {
    const j = Math.floor(secureRandomFloat() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }
  return source.map((card, idx) => ({
    slotIndex: idx,
    cardId: card.id,
    isReversed: allowReversed ? secureRandomFloat() < 0.32 : false,
  }));
}

export const SAMPLE_TAROT_QUESTIONS = [
  "這個新機會或合作案接下來三個月的發展走向？",
  "選項 A（留原職穩健）與選項 B（轉型跳槽）該怎麼選？",
  "我目前在工作與生活方向上，最該看見的盲點與突破契機是什麼？",
  "這段重要關係接下來的真實狀態與相處建議？",
];

export const EL_PILL: Record<"火" | "水" | "風" | "土", string> = {
  火: "pill-cinnabar",
  水: "pill-indigo",
  風: "pill-jade",
  土: "pill-gold",
};

export const EL_BAR: Record<"火" | "水" | "風" | "土", string> = {
  火: "bg-[var(--accent-cinnabar)]",
  水: "bg-[var(--accent-cyan)]",
  風: "bg-[var(--accent-jade)]",
  土: "bg-[var(--accent-ochre)]",
};

export const EL_ROLE: Record<"火" | "水" | "風" | "土", string> = {
  火: "行動突破",
  水: "情感直覺",
  風: "思辨決斷",
  土: "務實落地",
};

export function SpreadMiniDiagram({
  count,
  id,
  active,
}: {
  count: number;
  id: TarotSpreadId;
  active: boolean;
}) {
  const cardCls = `rounded-[2px] border ${
    active
      ? "bg-[#fbf9f4]/90 border-[#fbf9f4]"
      : "bg-[var(--accent-gold)]/20 border-[var(--accent-gold)]/70"
  }`;

  if (count === 1) {
    return (
      <div className="flex items-center justify-center h-6">
        <span className={`w-3.5 h-5 ${cardCls}`} />
      </div>
    );
  }
  if (id === "simple_cross") {
    return (
      <div className="relative w-7 h-6 flex items-center justify-center">
        <span className={`w-2 h-2.5 ${cardCls}`} />
        <span className={`w-2 h-2.5 absolute left-0 ${cardCls}`} />
        <span className={`w-2 h-2.5 absolute right-0 ${cardCls}`} />
        <span className={`w-2 h-1.5 absolute top-0 ${cardCls}`} />
        <span className={`w-2 h-1.5 absolute bottom-0 ${cardCls}`} />
      </div>
    );
  }
  if (id === "choice_two") {
    return (
      <div className="flex items-end justify-center gap-1 h-6">
        <span className={`w-2.5 h-4 -rotate-12 ${cardCls}`} />
        <span className={`w-2.5 h-4 -translate-y-1 ${cardCls}`} />
        <span className={`w-2.5 h-4 rotate-12 ${cardCls}`} />
      </div>
    );
  }
  if (count === 3) {
    return (
      <div className="flex items-center justify-center gap-1 h-6">
        <span className={`w-2.5 h-4 ${cardCls}`} />
        <span className={`w-2.5 h-4 ${cardCls}`} />
        <span className={`w-2.5 h-4 ${cardCls}`} />
      </div>
    );
  }
  if (count === 4) {
    return (
      <div className="flex items-center justify-center gap-1 h-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            style={{
              transform:
                id === "moon_cycle" ? `translateY(${i === 1 || i === 2 ? -2 : 1}px)` : undefined,
            }}
            className={`w-2 h-3.5 ${cardCls}`}
          />
        ))}
      </div>
    );
  }
  if (count === 7) {
    return (
      <div className="flex items-end justify-center gap-[2px] h-6">
        {[0, -2, -4, -5, -4, -2, 0].map((y, i) => (
          <span
            key={i}
            style={{ transform: `translateY(${y}px)` }}
            className={`w-1.5 h-3 ${cardCls}`}
          />
        ))}
      </div>
    );
  }
  if (count === 10) {
    return (
      <div className="flex items-center justify-center gap-1.5 h-6">
        <div className="relative w-5 h-5 flex items-center justify-center">
          <span className={`w-2 h-3.5 ${cardCls}`} />
          <span className={`w-3.5 h-2 absolute ${cardCls}`} />
        </div>
        <div className="flex flex-col gap-[1px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`w-2 h-1 ${cardCls}`} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center gap-0.5 h-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`w-2 h-3.5 ${cardCls} ${i === 2 ? "-translate-y-0.5" : ""}`}
        />
      ))}
    </div>
  );
}
