"use client";

import React from "react";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import {
  Activity,
  ChevronRight,
  HardDrive,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BrandEmblem } from "@/components/common/BrandEmblem";

export interface HomeEditorialShowcaseSectionProps {
  shichenLabel: string;
  dayGanZhi?: string;
  dailyBriefing: {
    focusTag?: string;
    headline?: string;
  };
  hydrated: boolean;
  isAuthenticated: boolean;
  onOpenCloudDialog: () => void;
  activeName: string;
  activeBirthSummary: string;
  activeGender?: "male" | "female";
  hasActiveForm: boolean;
  sealedToday: boolean;
  settlingStreak: number;
  emaDaysCount: number;
  onOpenSettlingModal: () => void;
}

const QUICK_INTENT_LINKS = [
  { href: "/overview", label: "懂自己" },
  { href: "/liuyao", label: "問事占卜" },
  { href: "/timing", label: "流年吉時" },
  { href: "/compat", label: "合盤方位" },
] as const;

/**
 * Proposal 3 modern gallery-editorial lower showcase for /home:
 * - Zone A: Minimalist shichen, daily one-liner & active profile ribbon
 * - Zone B: Equal-height 3-column featured experiences (Night / Dream / Tarot)
 *           + slim quick-ritual & intent navigation bar
 */
export function HomeEditorialShowcaseSection({
  shichenLabel,
  dayGanZhi,
  dailyBriefing,
  hydrated,
  isAuthenticated,
  onOpenCloudDialog,
  activeName,
  activeBirthSummary,
  activeGender,
  hasActiveForm,
  sealedToday,
  settlingStreak,
  emaDaysCount,
  onOpenSettlingModal,
}: HomeEditorialShowcaseSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Zone A: Minimalist Shichen, Daily One-Liner & Active Profile Ribbon */}
      <section
        aria-label="今日一句與命盤狀態"
        className="rounded-lg surface-card border border-[var(--border-subtle)] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5"
      >
        {/* Left: Shichen + Daily One-Liner + Vault Status */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-full bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] font-medium shrink-0">
              {shichenLabel}
            </span>
            {hydrated && dayGanZhi && (
              <span className="font-mono text-[var(--text-muted)] tabular-nums shrink-0">
                {dayGanZhi}日
              </span>
            )}
            <span className="text-[var(--accent-gold)] font-medium shrink-0">
              {dailyBriefing.focusTag || "今日一句"}
            </span>
            <button
              type="button"
              onClick={onOpenCloudDialog}
              className="ml-auto lg:ml-1 inline-flex min-h-[40px] items-center gap-1 px-2 rounded-full text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] transition-colors cursor-pointer touch-manipulation shrink-0"
            >
              {isAuthenticated ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 tone-jade" />
                  <span>雲端已連</span>
                </>
              ) : (
                <>
                  <HardDrive className="w-3.5 h-3.5 tone-gold" />
                  <span>本機金庫</span>
                </>
              )}
            </button>
          </div>
          {hydrated && dailyBriefing.headline ? (
            <p className="font-serif-editorial text-sm sm:text-[15px] text-[var(--text-main)] leading-[1.7]">
              {dailyBriefing.headline}
            </p>
          ) : (
            <p className="text-sm text-[var(--text-secondary)] leading-[1.7]">
              順著今日節奏，先看一眼總論，再挑一件想釐清的事。
            </p>
          )}
        </div>

        {/* Right: Active Profile Strip & Primary CTA */}
        <m.div
          whileTap={prefersReduced ? undefined : { scale: 0.99 }}
          transition={{ duration: 0.14 }}
          className="shrink-0 lg:pl-5 lg:border-l lg:border-[var(--border-subtle)]"
        >
          <Link
            href={hasActiveForm ? "/overview" : "/onboarding"}
            className="flex items-center justify-between gap-3 rounded-lg bg-[var(--bg-card-elevated)]/60 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/50 px-3 py-2 transition-colors group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center font-serif-editorial font-medium text-sm shrink-0 ${
                  activeGender === "female"
                    ? "monogram-seal-female"
                    : "monogram-seal-male"
                }`}
              >
                {(activeName || "玄").slice(0, 1)}
              </span>
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[var(--text-main)] truncate">
                  {activeName || "建立專屬命盤"}
                </div>
                <div className="text-xs font-mono text-[var(--text-muted)] truncate sm:max-w-[220px]">
                  {activeBirthSummary || "輸入生辰，開啟東西方十脈"}
                </div>
              </div>
            </div>
            <span className="min-h-[40px] px-3.5 rounded-full bg-[var(--accent-brand)] text-white text-xs font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
              <span>{hasActiveForm ? "十脈總論" : "開始排盤"}</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </m.div>
      </section>

      {/* Zone B: Featured 3-Column Gallery Experiences + Slim Ritual/Intent Bar */}
      <section aria-label="今晚精選體驗" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h2 className="font-serif-editorial text-lg font-semibold text-[var(--text-main)] tracking-[0.02em]">
            今晚精選
          </h2>
          <Link
            href="/cross"
            className="min-h-[40px] inline-flex items-center gap-0.5 text-xs font-medium text-[var(--accent-brand)] hover:underline"
          >
            <span>十脈交叉對照</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
          {/* Card 1: Night Open */}
          <Link
            href="/night"
            className="rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 overflow-hidden flex flex-col transition-colors group"
          >
            <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[var(--bg-card-elevated)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/night/cover-s.webp"
                alt="雨夜巷子盡頭亮著溫暖燈光的三扇門"
                width={480}
                height={853}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial text-[15px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-gold)] transition-colors">
                    《夜間營業》
                  </span>
                  <span className="px-2 py-0.5 rounded-full pill-gold text-[11.5px] font-medium whitespace-nowrap">
                    雨夜贈票・目前免費
                  </span>
                </div>
                <p className="text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                  深夜挑一扇門慢慢聊，走完照命盤親手給八章完整報告。
                </p>
              </div>
              <span className="text-xs font-medium text-[var(--accent-brand)] inline-flex items-center gap-0.5">
                <span>推門進去</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>

          {/* Card 2: Dream Customs */}
          <Link
            href="/dream"
            className="rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 overflow-hidden flex flex-col transition-colors group"
          >
            <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[var(--bg-card-elevated)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/dream/cover-s.webp"
                alt="雲端奇幻夢境海關入境大廳"
                width={480}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial text-[15px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors">
                    《夢境海關》
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] text-[11.5px] font-medium whitespace-nowrap">
                    奇幻吐槽・目前免費
                  </span>
                </div>
                <p className="text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                  把昨晚的怪夢交給海關驗票，用幽默白話對照本命線索。
                </p>
              </div>
              <span className="text-xs font-medium text-[var(--accent-brand)] inline-flex items-center gap-0.5">
                <span>領票通關</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>

          {/* Card 3: Daily One-Card Tarot */}
          <Link
            href="/tarot"
            className="rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 overflow-hidden flex flex-col transition-colors group"
          >
            <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[var(--bg-card-elevated)] flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute w-44 h-44 rounded-full border border-[var(--accent-brand)]/15 transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute w-28 h-28 rounded-full border border-[var(--accent-gold)]/25 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="relative z-10 p-2 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                <BrandEmblem size={56} kiln="tarot" />
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial text-[15px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors">
                    今日一牌塔羅
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] text-[11.5px] font-medium whitespace-nowrap">
                    30 秒直覺
                  </span>
                </div>
                <p className="text-[13px] leading-[1.65] text-[var(--text-secondary)]">
                  心裡有事猶豫時，抽一張偉特牌看今晚的提醒。
                </p>
              </div>
              <span className="text-xs font-medium text-[var(--accent-brand)] inline-flex items-center gap-0.5">
                <span>立即抽牌</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </div>

        {/* Slim Quick Ritual & Intent Pill Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSettlingModal}
              className={`min-h-[40px] px-3.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer touch-manipulation ${
                sealedToday
                  ? "pill-jade border-[var(--accent-jade)]/45"
                  : "surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-cinnabar)]/60"
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${sealedToday ? "tone-jade" : "tone-cinnabar"}`} />
              <span>{sealedToday ? "今日已定心" : "今日定心"}</span>
              <span className="text-[var(--text-muted)] font-mono">
                {hydrated && settlingStreak > 0 ? `連續 ${settlingStreak} 天` : "1 分鐘靜心"}
              </span>
            </button>

            <Link
              href="/living-chart"
              className="min-h-[40px] px-3.5 rounded-full surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 text-xs font-medium text-[var(--text-main)] inline-flex items-center gap-1.5 transition-colors"
            >
              <Activity className="w-3.5 h-3.5 tone-jade" />
              <span>活盤 15 秒打卡</span>
              <span className="text-[var(--text-muted)] font-mono">
                {hydrated && emaDaysCount > 0 ? `已記 ${emaDaysCount} 天` : "記錄今日體感"}
              </span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_INTENT_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[40px] px-3 rounded-full bg-[var(--bg-card-elevated)]/70 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/50 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-brand)] inline-flex items-center transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
