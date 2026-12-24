"use client";

import React from "react";
import { RotateCw, X } from "lucide-react";
import { getTarotArtworkPath, TAROT_78_DECK } from "@/lib/data/tarot78DB";
import type { TarotSpreadId } from "@/lib/types";

export interface SpreadBoardSlot {
  cardId: string;
  isReversed: boolean;
}

export interface TarotSpreadFormationBoardProps {
  spreadId: TarotSpreadId;
  positions: { label: string; role: string }[];
  slots: SpreadBoardSlot[];
  activeSlotIdx: number | null;
  onSelectSlot: (idx: number) => void;
  onToggleReverse?: (idx: number) => void;
  onClearSlot?: (idx: number) => void;
  compact?: boolean;
}

const CARD_BY_ID = new Map(TAROT_78_DECK.map((c) => [c.id, c]));

export const SPREAD_FORMATION_LABEL: Record<TarotSpreadId, string> = {
  single: "單牌焦點排盤",
  three_time: "三牌時間軸排盤",
  simple_cross: "五牌十字實景排盤",
  moon_cycle: "四象限月相循環排盤",
  shadow_work: "榮格五點心靈矩陣",
  choice_two: "二選一 V 字雙軌排盤",
  career_wealth: "築基破局金字塔排盤",
  love_bond: "人際關係六牌十字排盤",
  horseshoe: "馬蹄形 U 字七牌弧線",
  celtic_cross: "凱爾特十字＋權杖縱軸",
};

export function TarotSpreadFormationBoard({
  spreadId,
  positions,
  slots,
  activeSlotIdx,
  onSelectSlot,
  onToggleReverse,
  onClearSlot,
  compact = false,
}: TarotSpreadFormationBoardProps) {
  const renderSlot = (
    idx: number,
    widthClass: string,
    extraTag?: { text: string; toneClass: string }
  ) => {
    const pos = positions[idx];
    if (!pos) return null;
    const slot = slots[idx] || { cardId: "", isReversed: false };
    const card = slot.cardId ? CARD_BY_ID.get(slot.cardId) : undefined;
    const isActive = activeSlotIdx === idx;

    return (
      <div
        key={`${spreadId}-slot-${idx}`}
        className={`${widthClass} shrink-0 flex flex-col items-center gap-1 text-center`}
      >
        {extraTag && (
          <span
            className={`text-[11.5px] px-1.5 py-0.5 rounded-full font-medium leading-none whitespace-nowrap ${extraTag.toneClass}`}
          >
            {extraTag.text}
          </span>
        )}

        <div className="relative w-full group">
          <button
            type="button"
            onClick={() => onSelectSlot(idx)}
            aria-label={
              card
                ? `第 ${idx + 1} 位 ${pos.label}：${card.name}${slot.isReversed ? "（逆位）" : "（正位）"}`
                : `選擇第 ${idx + 1} 位 ${pos.label}（待入牌）`
            }
            aria-pressed={isActive}
            className={`relative w-full aspect-[100/171] rounded-lg overflow-hidden transition-all duration-200 cursor-pointer touch-manipulation focus:outline-none ${
              card
                ? isActive
                  ? "ring-2 ring-[var(--accent-cinnabar)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent-cinnabar)_18%,transparent)]"
                  : "ring-1 ring-[var(--accent-gold)]/65 hover:ring-[var(--accent-brand)]"
                : isActive
                ? "border-2 border-dashed border-[var(--accent-cinnabar)] bg-[var(--accent-gold-bg)]/65 ring-2 ring-[var(--accent-cinnabar)]/25"
                : "border border-dashed border-[var(--border-strong)]/80 bg-[var(--bg-reading-well)]/80 hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold-bg)]/35"
            }`}
          >
            {card ? (
              <>
                <img
                  src={getTarotArtworkPath(card.id)}
                  alt={card.name}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className={`w-full h-full object-cover bg-black transition-transform duration-300 ${
                    slot.isReversed ? "rotate-180" : ""
                  }`}
                />
                <div className="absolute top-1 inset-x-1 flex items-center justify-between gap-0.5 pointer-events-none">
                  <span className="text-[11.5px] font-mono font-medium px-1 py-0.5 rounded bg-black/85 text-white border border-[var(--accent-gold)]/55 leading-none">
                    #{idx + 1}
                  </span>
                  <span
                    className={`text-[11.5px] font-medium px-1 py-0.5 rounded-full leading-none ${
                      slot.isReversed
                        ? "bg-[var(--accent-cinnabar)]/92 text-white"
                        : "bg-[var(--accent-jade)]/92 text-white"
                    }`}
                  >
                    {slot.isReversed ? "逆" : "正"}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/70 to-transparent pt-4 pb-1 px-1 pointer-events-none">
                  <div className="font-serif-editorial font-medium text-[11.5px] sm:text-[11.5px] text-white leading-tight truncate">
                    {card.name}
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-1.5 gap-1">
                <span
                  className={`w-6 h-6 rounded-full font-mono text-[11.5px] font-medium inline-flex items-center justify-center ${
                    isActive
                      ? "bg-[var(--accent-cinnabar)] text-white"
                      : "surface-elevated border border-[var(--border-subtle)] tone-gold"
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="font-serif-editorial text-[11.5px] font-medium text-[var(--text-main)] leading-tight line-clamp-2">
                  {pos.label}
                </span>
                <span
                  className={`text-[11.5px] leading-none ${
                    isActive ? "tone-cinnabar font-medium" : "text-[var(--text-muted)]"
                  }`}
                >
                  {isActive ? "請選牌" : "待入陣"}
                </span>
              </div>
            )}
          </button>

          {card && (onToggleReverse || onClearSlot) && (
            <div className="absolute -bottom-1.5 right-0.5 flex items-center gap-0.5 z-20">
              {onToggleReverse && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleReverse(idx);
                  }}
                  title="切換正／逆位"
                  aria-label={`切換第 ${idx + 1} 位正逆位`}
                  className="w-5 h-5 rounded-full bg-black/88 text-white border border-[var(--accent-gold)]/60 hover:bg-[var(--accent-brand)] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <RotateCw className="w-2.5 h-2.5" />
                </button>
              )}
              {onClearSlot && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClearSlot(idx);
                  }}
                  title="清除此牌位"
                  aria-label={`清除第 ${idx + 1} 位`}
                  className="w-5 h-5 rounded-full bg-black/88 text-white border border-[var(--accent-gold)]/60 hover:bg-[var(--accent-cinnabar)] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          )}
        </div>

        <div
          className={`text-[11.5px] leading-tight truncate w-full ${
            isActive ? "tone-cinnabar font-medium" : "text-[var(--text-muted)]"
          }`}
          title={`#${idx + 1} ${pos.label}：${pos.role}`}
        >
          {idx + 1}. {pos.label}
        </div>
      </div>
    );
  };

  const singleW = compact ? "w-[96px] sm:w-[112px]" : "w-[112px] sm:w-[132px]";
  const threeW = compact ? "w-[82px] sm:w-[96px]" : "w-[92px] sm:w-[112px]";
  const crossW = compact ? "w-[68px] sm:w-[82px]" : "w-[74px] sm:w-[88px]";
  const vW = compact ? "w-[72px] sm:w-[84px]" : "w-[78px] sm:w-[90px]";
  const horseW = compact ? "w-[62px] sm:w-[70px]" : "w-[64px] sm:w-[74px]";
  const celticW = compact ? "w-[58px] sm:w-[66px]" : "w-[60px] sm:w-[70px]";
  const celticCenterW = compact ? "w-[54px] sm:w-[62px]" : "w-[56px] sm:w-[64px]";

  const renderFormation = () => {
    // 1. Single Card
    if (spreadId === "single") {
      return (
        <div className="relative flex justify-center py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-dashed border-[var(--accent-gold)]/30"
          />
          <div className="relative z-10">{renderSlot(0, singleW, { text: "當下焦點", toneClass: "pill-gold" })}</div>
        </div>
      );
    }

    // 2. Three-Card Timeline
    if (spreadId === "three_time") {
      return (
        <div className="relative max-w-[440px] mx-auto py-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44%] left-10 right-10 border-t border-dashed border-[var(--accent-gold)]/45"
          />
          <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-4 justify-items-center items-start">
            {renderSlot(0, threeW, { text: "過去", toneClass: "pill-gold" })}
            {renderSlot(1, threeW, { text: "現在核心", toneClass: "pill-cinnabar" })}
            {renderSlot(2, threeW, { text: "未來趨勢", toneClass: "pill-jade" })}
          </div>
        </div>
      );
    }

    // 3. Simple Cross (5 cards) — 3x3 Cross
    if (spreadId === "simple_cross") {
      return (
        <div className="relative max-w-[360px] mx-auto py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--accent-gold)]/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-6 right-6 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
          />
          <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-2.5 items-start justify-items-center">
            <div className="col-start-2 row-start-1">{renderSlot(4, crossW)}</div>
            <div className="col-start-1 row-start-2">{renderSlot(1, crossW)}</div>
            <div className="col-start-2 row-start-2">{renderSlot(0, crossW)}</div>
            <div className="col-start-3 row-start-2">{renderSlot(2, crossW)}</div>
            <div className="col-start-2 row-start-3">{renderSlot(3, crossW)}</div>
          </div>
        </div>
      );
    }

    // 4. Moon Cycle (4 cards) — 4-Phase Lunar Diamond Orbit
    if (spreadId === "moon_cycle") {
      return (
        <div className="relative max-w-[360px] mx-auto py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-10 rounded-full border border-dashed border-[var(--accent-gold)]/40"
          />
          <div className="relative z-10 grid grid-cols-3 gap-2 items-center justify-items-center">
            <div className="col-start-2 row-start-1">
              {renderSlot(2, crossW, { text: "滿月顯化", toneClass: "pill-gold" })}
            </div>
            <div className="col-start-1 row-start-2">
              {renderSlot(1, crossW, { text: "上弦推進", toneClass: "pill-jade" })}
            </div>
            <div className="col-start-2 row-start-2 flex flex-col items-center justify-center text-center px-1">
              <span className="text-[11.5px] font-serif-editorial font-medium tone-gold">月相循環</span>
              <span className="text-[11.5px] font-mono text-[var(--text-muted)]">#1→#2→#3→#4</span>
            </div>
            <div className="col-start-3 row-start-2">
              {renderSlot(3, crossW, { text: "下弦釋放", toneClass: "pill-indigo" })}
            </div>
            <div className="col-start-2 row-start-3">
              {renderSlot(0, crossW, { text: "新月播種", toneClass: "pill-cinnabar" })}
            </div>
          </div>
        </div>
      );
    }

    // 5. Shadow Work (5 cards) — Jungian Quincunx
    if (spreadId === "shadow_work") {
      return (
        <div className="relative max-w-[390px] mx-auto py-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 380 280"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
          >
            <line x1="65" y1="60" x2="315" y2="220" stroke="var(--accent-gold)" strokeWidth="1.6" strokeDasharray="5 5" />
            <line x1="315" y1="60" x2="65" y2="220" stroke="var(--accent-indigo)" strokeWidth="1.6" strokeDasharray="5 5" />
          </svg>
          <div className="relative z-10 grid grid-cols-3 grid-rows-2 gap-x-2 gap-y-3 items-center justify-items-center">
            <div className="col-start-1 row-start-1">
              {renderSlot(0, crossW, { text: "表層面具", toneClass: "pill-gold" })}
            </div>
            <div className="col-start-3 row-start-1">
              {renderSlot(1, crossW, { text: "壓抑陰影", toneClass: "pill-cinnabar" })}
            </div>
            <div className="col-start-2 row-start-1 row-span-2 self-center">
              {renderSlot(4, crossW, { text: "核心目標", toneClass: "pill-jade" })}
            </div>
            <div className="col-start-1 row-start-2">
              {renderSlot(3, crossW, { text: "智慧指引", toneClass: "pill-gold" })}
            </div>
            <div className="col-start-3 row-start-2">
              {renderSlot(2, crossW, { text: "內在原型", toneClass: "pill-indigo" })}
            </div>
          </div>
        </div>
      );
    }

    // 6. Choice Two (5 cards) — Authentic Open V-Shape Dual-Track
    if (spreadId === "choice_two") {
      return (
        <div className="relative max-w-[430px] mx-auto py-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 340"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          >
            <polyline points="210,285 130,175 55,65" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="1.8" strokeDasharray="5 4" />
            <polyline points="210,285 290,175 365,65" fill="none" stroke="var(--accent-indigo)" strokeWidth="1.8" strokeDasharray="5 4" />
          </svg>
          <div className="relative z-10 space-y-2">
            <div className="flex items-start justify-between px-1 sm:px-2">
              {renderSlot(3, vW, { text: "A 結果", toneClass: "pill-cinnabar" })}
              {renderSlot(4, vW, { text: "B 結果", toneClass: "pill-indigo" })}
            </div>
            <div className="flex items-start justify-between px-10 sm:px-14">
              {renderSlot(1, vW, { text: "A 過程", toneClass: "pill-cinnabar" })}
              {renderSlot(2, vW, { text: "B 過程", toneClass: "pill-indigo" })}
            </div>
            <div className="flex justify-center">
              {renderSlot(0, vW, { text: "V 字起點", toneClass: "pill-jade" })}
            </div>
          </div>
        </div>
      );
    }

    // 7. Career & Wealth (5 cards) — Foundation-to-Summit Pyramid
    if (spreadId === "career_wealth") {
      return (
        <div className="relative max-w-[360px] mx-auto py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-gradient-to-b from-[var(--accent-jade)]/45 via-[var(--accent-gold)]/35 to-[var(--border-strong)]/35"
          />
          <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-2.5 items-start justify-items-center">
            <div className="col-start-2 row-start-1">
              {renderSlot(4, crossW, { text: "成果目標", toneClass: "pill-jade" })}
            </div>
            <div className="col-start-1 row-start-2">
              {renderSlot(1, crossW, { text: "眼前阻力", toneClass: "pill-cinnabar" })}
            </div>
            <div className="col-start-2 row-start-2">
              {renderSlot(3, crossW, { text: "破局策略", toneClass: "pill-gold" })}
            </div>
            <div className="col-start-3 row-start-2">
              {renderSlot(2, crossW, { text: "可用資源", toneClass: "pill-indigo" })}
            </div>
            <div className="col-start-2 row-start-3">
              {renderSlot(0, crossW, { text: "現實底盤", toneClass: "pill-gold" })}
            </div>
          </div>
        </div>
      );
    }

    // 8. Love Bond (6 cards) — Authentic Relationship Cross
    if (spreadId === "love_bond") {
      return (
        <div className="relative max-w-[440px] mx-auto py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-gradient-to-b from-[var(--accent-indigo)]/40 via-[var(--accent-gold)]/45 to-[var(--accent-cinnabar)]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-6 right-6 h-px -translate-y-1/2 bg-gradient-to-r from-[var(--border-strong)]/45 via-[var(--accent-gold)]/45 to-[var(--accent-jade)]/40"
          />
          <div className="relative z-10 grid grid-cols-[1fr_auto_1fr] gap-2 sm:gap-3 items-center justify-items-center">
            <div className="col-start-2 row-start-1">
              {renderSlot(1, crossW, { text: "對方心態", toneClass: "pill-indigo" })}
            </div>
            <div className="col-start-1 row-start-2">
              {renderSlot(2, crossW, { text: "相處現在", toneClass: "pill-gold" })}
            </div>
            <div className="col-start-2 row-start-2 flex items-start justify-center gap-1.5">
              <div className="relative z-10">
                {renderSlot(3, "w-[64px] sm:w-[74px]", { text: "核心阻礙", toneClass: "pill-cinnabar" })}
              </div>
              <div className="relative z-20 -ml-2 mt-2 rotate-6 hover:rotate-0 transition-transform">
                {renderSlot(5, "w-[62px] sm:w-[72px]", { text: "外界建議", toneClass: "pill-jade" })}
              </div>
            </div>
            <div className="col-start-3 row-start-2">
              {renderSlot(4, crossW, { text: "關係未來", toneClass: "pill-jade" })}
            </div>
            <div className="col-start-2 row-start-3">
              {renderSlot(0, crossW, { text: "我的心態", toneClass: "pill-cinnabar" })}
            </div>
          </div>
        </div>
      );
    }

    // 9. Horseshoe (7 cards) — Authentic U-Shaped Horseshoe Arc
    if (spreadId === "horseshoe") {
      return (
        <div className="relative max-w-[520px] mx-auto py-1">
          {/* Desktop / Tablet U-Arc */}
          <div className="hidden sm:block relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 520 220"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
            >
              <path
                d="M 38 44 Q 100 190 260 195 Q 420 190 482 44"
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
                strokeDasharray="5 5"
              />
            </svg>
            <div className="relative z-10 grid grid-cols-7 gap-1 items-start justify-items-center">
              <div className="pt-0">{renderSlot(0, horseW)}</div>
              <div className="pt-5">{renderSlot(1, horseW)}</div>
              <div className="pt-10">{renderSlot(2, horseW)}</div>
              <div className="pt-14">
                {renderSlot(3, horseW, { text: "U底轉折", toneClass: "pill-cinnabar" })}
              </div>
              <div className="pt-10">{renderSlot(4, horseW)}</div>
              <div className="pt-5">{renderSlot(5, horseW)}</div>
              <div className="pt-0">
                {renderSlot(6, horseW, { text: "走向", toneClass: "pill-jade" })}
              </div>
            </div>
          </div>

          {/* Mobile Symmetrical U-Arc */}
          <div className="sm:hidden space-y-2 max-w-[290px] mx-auto">
            <div className="grid grid-cols-2 gap-3 justify-items-center">
              {renderSlot(0, "w-[74px]")}
              {renderSlot(6, "w-[74px]", { text: "最終走向", toneClass: "pill-jade" })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center px-3">
              {renderSlot(1, "w-[72px]")}
              {renderSlot(5, "w-[72px]")}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center px-6">
              {renderSlot(2, "w-[70px]")}
              {renderSlot(4, "w-[70px]")}
            </div>
            <div className="flex justify-center">
              {renderSlot(3, "w-[74px]", { text: "U底轉折", toneClass: "pill-cinnabar" })}
            </div>
          </div>
        </div>
      );
    }

    // 10. Celtic Cross (10 cards) — Left 6-Card Cross + Right Vertical Staff (#10 top -> #7 bottom)
    if (spreadId === "celtic_cross") {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-center max-w-[540px] mx-auto py-1">
          {/* Left: 6-Card Cross (#1–#6) */}
          <div className="space-y-1">
            <div className="text-[11.5px] font-medium text-[var(--text-muted)] text-center">
              凱爾特核心十字（#1–#6）
            </div>
            <div className="relative py-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-5 bottom-5 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--accent-gold)]/40 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 right-4 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
              />
              <div className="relative z-10 grid grid-cols-[1fr_auto_1fr] gap-1.5 items-center justify-items-center">
                <div className="col-start-2 row-start-1">{renderSlot(2, celticW)}</div>
                <div className="col-start-1 row-start-2">{renderSlot(4, celticW)}</div>
                <div className="col-start-2 row-start-2 flex items-start justify-center gap-1 p-1 rounded-lg surface-elevated/80 border border-[var(--accent-gold)]/40">
                  {renderSlot(0, celticCenterW)}
                  {renderSlot(1, celticCenterW, { text: "橫跨 ✕", toneClass: "pill-cinnabar" })}
                </div>
                <div className="col-start-3 row-start-2">{renderSlot(5, celticW)}</div>
                <div className="col-start-2 row-start-3">{renderSlot(3, celticW)}</div>
              </div>
            </div>
          </div>

          {/* Right: Vertical Staff (#10 -> #7) */}
          <div className="space-y-1 sm:border-l sm:border-[var(--border-subtle)] sm:pl-3">
            <div className="text-[11.5px] font-medium text-[var(--text-muted)] text-center">
              權杖縱軸（#7→#10）
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-1 gap-1.5 justify-items-center">
              {renderSlot(9, celticW, { text: "終局", toneClass: "pill-jade" })}
              {renderSlot(8, celticW)}
              {renderSlot(7, celticW)}
              {renderSlot(6, celticW)}
            </div>
          </div>
        </div>
      );
    }

    // Generic fallback
    return (
      <div className="flex flex-wrap items-start justify-center gap-2.5 py-2">
        {positions.map((_, i) => renderSlot(i, crossW))}
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)]/75 p-2.5 sm:p-3.5">
      {renderFormation()}
    </div>
  );
}
