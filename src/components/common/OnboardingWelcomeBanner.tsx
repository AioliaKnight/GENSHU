"use client";

import React from "react";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { Compass, SlidersHorizontal, X } from "lucide-react";

export interface OnboardingBannerProps {
  isDefaultDemo: boolean;
  hasSavedMemory: boolean;
  profileCount: number;
  workspaceMode: "explorer" | "pro";
  onOpenBirthForm: () => void;
  onOpenTour: () => void;
  onJumpTab: (tab: TabKey) => void;
  onSetWorkspaceMode: (mode: "explorer" | "pro") => void;
  onDismiss: () => void;
}

/**
 * Compact, serene Welcome Strip:
 * - Mobile (< sm): ultra-clean single-row bar (1 message + 1 CTA + close) — zero clutter, zero horizontal rail
 * - Desktop (sm+): expands gracefully with subtitle and 3-step micro-journey indicator
 */
export function OnboardingWelcomeBanner({
  isDefaultDemo,
  profileCount,
  onOpenBirthForm,
  onOpenTour,
  onJumpTab,
  onDismiss,
}: OnboardingBannerProps) {
  return (
    <section
      aria-label="快速開始導覽"
      className="surface-card rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 sm:space-y-2.5 border border-[var(--border-subtle)] no-print"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <BrandEmblem size={26} variant="seal" className="hidden sm:block shrink-0" />
          <div className="min-w-0">
            <div className="text-xs sm:text-[13px] font-bold text-[var(--text-main)] flex items-center gap-1.5 flex-wrap">
              {isDefaultDemo ? (
                <>
                  <span className="truncate">
                    <span className="sm:hidden">範例盤預覽中 · 填寫生辰解鎖你的天賦手冊</span>
                    <span className="hidden sm:inline">初次造訪？30 秒翻開你的「天賦出廠手冊」</span>
                  </span>
                  <span className="hidden sm:inline tag-neutral text-[10.5px] px-1.5 py-0 rounded">範例盤瀏覽中</span>
                </>
              ) : (
                <>
                  <span className="tone-brand truncate">已私密收藏 {Math.max(1, profileCount)} 組命盤</span>
                  <span className="hidden sm:inline tag-neutral text-[10.5px] px-1.5 py-0 rounded">僅留存於本機</span>
                </>
              )}
            </div>
            <p className="hidden sm:block text-[11px] text-[var(--text-muted)] leading-snug mt-0.5 truncate">
              {isDefaultDemo
                ? "無須註冊、隱私絕不外流——輸入生辰，讓東西十脈為你勾勒天賦底牌與順流節奏"
                : "點選「使用導覽」可依當下需求快速切入，或點擊任何虛線術語即刻查看白話對照"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBirthForm}
            className="min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg btn-imperial text-[11.5px] sm:text-xs font-semibold inline-flex items-center gap-1 cursor-pointer touch-manipulation btn-tactile"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>{isDefaultDemo ? "填生辰" : "換命盤"}</span>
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
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] cursor-pointer transition-colors"
            aria-label="關閉快速提示"
            title="關閉提示（隨時可由側欄或頁尾重新打開導覽）"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Serene 3-Step Journey Micro-Rail (Desktop sm+ only — keeps mobile above-the-fold serene) */}
      <div className="hidden sm:flex flex-wrap items-center gap-1.5 text-[11px] pt-2 border-t border-[var(--border-subtle)]/65">
        <button
          type="button"
          onClick={onOpenBirthForm}
          className={`px-2.5 py-1 rounded-md font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer border transition-colors ${
            isDefaultDemo
              ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/35"
              : "tag-neutral border-[var(--border-subtle)]"
          }`}
        >
          <span className="font-mono">01</span>
          <span>{isDefaultDemo ? "輸入出生時間" : "已建立命盤 ✓"}</span>
        </button>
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
    </section>
  );
}
