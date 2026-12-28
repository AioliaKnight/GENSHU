"use client";

import React from "react";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { Compass, SlidersHorizontal, Sparkles, X } from "lucide-react";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export interface OnboardingBannerProps {
  isDefaultDemo: boolean;
  hasSavedMemory: boolean;
  profileCount: number;
  onOpenBirthForm: () => void;
  onOpenTour: () => void;
  onJumpTab: (tab: TabKey) => void;
  onDismiss: () => void;
}

/**
 * Song-Edition Serene Welcome Strip:
 * - Subtle celadon architectural left edge & calligraphic Song-ease entrance
 * - Offers direct entry to the full-screen Opening Ritual (`/onboarding`) when exploring the demo chart
 * - Mobile (< sm): ultra-clean single-row bar; Desktop (sm+): expands gracefully with 3-step micro-journey rail
 */
export function OnboardingWelcomeBanner({
  isDefaultDemo,
  profileCount,
  onOpenBirthForm,
  onOpenTour,
  onJumpTab,
  onDismiss,
}: OnboardingBannerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.section
      aria-label="快速開始導覽"
      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: SONG_EASE }}
      className="relative overflow-hidden surface-card rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 sm:space-y-2.5 border border-[var(--border-subtle)] no-print"
    >
      {/* Left Song-Celadon Architectural Accent Hairline */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent-brand)]"
      />

      <div className="flex items-center justify-between gap-2 pl-1">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <span className="hidden sm:inline-flex shrink-0">
            <BrandEmblem size={28} variant="seal" />
          </span>
          <div className="min-w-0">
            <div className="text-xs sm:text-[13px] font-semibold text-[var(--text-main)] flex items-center gap-1.5">
              {isDefaultDemo ? (
                <>
                  <span className="font-serif-editorial whitespace-nowrap">
                    <span className="sm:hidden">範例盤瀏覽中</span>
                    <span className="hidden sm:inline">初次造訪？輸入出生時間即可開始排盤</span>
                  </span>
                  <span className="hidden sm:inline-flex">
                    <span className="inline-flex items-center whitespace-nowrap tag-neutral text-xs px-1.5 py-0.5 rounded">範例盤瀏覽中</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="tone-brand font-serif-editorial whitespace-nowrap">
                    已收藏 {Math.max(1, profileCount)} 組命盤
                  </span>
                  <span className="hidden sm:inline-flex">
                    <span className="tag-neutral text-xs px-1.5 py-0 rounded">僅留存於本機</span>
                  </span>
                </>
              )}
            </div>
            <p className="sm:hidden text-[11.5px] text-[var(--text-muted)] leading-snug mt-0.5 whitespace-nowrap">
              {isDefaultDemo ? "輸入生辰即可開始排盤" : "點右側可更換命盤"}
            </p>
            <p className="hidden sm:block text-[11.5px] text-[var(--text-muted)] leading-snug mt-0.5 truncate">
              {isDefaultDemo
                ? "免註冊、資料留存本機。輸入出生時間，即可對照東西方十套體系。"
                : "點選「使用導覽」可依當下需求快速切入，或點擊任何虛線術語即刻查看白話對照"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isDefaultDemo && (
            <Link
              href="/onboarding"
              className="min-h-[40px] px-2.5 sm:px-3 py-1 rounded-lg btn-imperial text-[length:var(--type-meta)] sm:text-xs font-semibold inline-flex items-center gap-1 cursor-pointer touch-manipulation btn-tactile"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>開始排盤</span>
            </Link>
          )}
          <button
            type="button"
            onClick={onOpenBirthForm}
            className={`min-h-[40px] px-2.5 sm:px-3 py-1 rounded-lg text-[length:var(--type-meta)] sm:text-xs font-semibold items-center gap-1 cursor-pointer touch-manipulation btn-tactile ${
              isDefaultDemo ? "hidden sm:inline-flex btn-secondary" : "inline-flex btn-imperial"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>{isDefaultDemo ? "快速填生辰" : "換命盤"}</span>
          </button>
          <button
            type="button"
            onClick={onOpenTour}
            className="hidden sm:inline-flex min-h-[34px] px-2.5 py-1 rounded-lg btn-secondary text-xs font-semibold items-center gap-1 cursor-pointer btn-tactile"
            title="開啟互動導覽與需求快導"
          >
            <Compass className="w-3.5 h-3.5 tone-brand" />
            <span>使用導覽</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] cursor-pointer transition-colors"
            aria-label="關閉快速提示"
            title="關閉提示（隨時可由側欄或頁尾重新打開導覽）"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Serene 3-Step Journey Micro-Rail (Desktop sm+ only — keeps mobile above-the-fold serene) */}
      <div className="hidden sm:flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)] pt-2 pl-1 border-t border-[var(--border-subtle)]/65">
        <Link
          href="/onboarding"
          className={`px-2.5 py-1 rounded-md font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer border transition-colors ${
            isDefaultDemo
              ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/35 hover:border-[var(--accent-brand)]"
              : "tag-neutral border-[var(--border-subtle)]"
          }`}
        >
          <span className="font-mono">01</span>
          <span>{isDefaultDemo ? "建立我的命盤" : "已建立命盤"}</span>
        </Link>
        <span className="text-[var(--text-muted)]/50">→</span>
        <button
          type="button"
          onClick={() => onJumpTab("cross")}
          className="px-2.5 py-1 rounded-md btn-secondary font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <span className="font-mono tone-gold">02</span>
          <span>讀懂東西十脈印證</span>
        </button>
        <span className="text-[var(--text-muted)]/50">→</span>
        <button
          type="button"
          onClick={() => onJumpTab("tarot")}
          className="px-2.5 py-1 rounded-md btn-secondary font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <span className="font-mono tone-gold">03</span>
          <span>即時占卜・雙人合盤・開運造物</span>
        </button>
      </div>
    </m.section>
  );
}
