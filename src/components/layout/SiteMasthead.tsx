"use client";

import React, { useEffect, useState } from "react";
import type { LogoColorwayId } from "@/lib/palette";

export interface CoreStudioQuickLink {
  href: string;
  label: string;
}

/**
 * Single source of truth for GENSHU · 玄樞 desktop quick-jump core studios.
 * Shared across StudioHeader (/[module]) and AppHomeClient (/home) for brand & IA consistency.
 */
export const CORE_STUDIO_QUICK_LINKS: readonly CoreStudioQuickLink[] = [
  { href: "/overview", label: "總論" },
  { href: "/bazi", label: "八字" },
  { href: "/ziwei", label: "紫微" },
  { href: "/natal", label: "星盤" },
  { href: "/tarot", label: "塔羅" },
  { href: "/compat", label: "合盤" },
  { href: "/living-chart", label: "活盤" },
] as const;

export const MASTHEAD_NAV_TRACK_CLASS =
  "items-center gap-0.5 px-1.5 py-1 rounded-xl surface-elevated border border-[var(--border-subtle)]/80 shrink-0";

export const MASTHEAD_NAV_ITEM_BASE =
  "inline-flex items-center gap-1.5 px-2 2xl:px-2.5 py-1 rounded-lg text-xs font-serif-editorial font-semibold tracking-[0.04em] transition-colors whitespace-nowrap";

export const MASTHEAD_NAV_ITEM_ACTIVE =
  "bg-[var(--accent-brand-bg)] tone-brand";

export const MASTHEAD_NAV_ITEM_IDLE =
  "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]";

export const MASTHEAD_ACTION_BTN_CLASS =
  "min-h-[40px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors btn-tactile whitespace-nowrap shrink-0";

export function useHeaderScrolled(threshold = 12): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const scrolled = window.scrollY > threshold;
        setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return isScrolled;
}

interface SiteMastheadProps {
  /** Container max-width token matching the page body (default: max-w-6xl) */
  maxWidthClass?: string;
  /** Stacking layer class (default: z-30) */
  zIndexClass?: string;
  /** Left slot: BrandLockup + optional context badge/subtitle */
  left: React.ReactNode;
  /** Optional center navigation rail */
  center?: React.ReactNode;
  /** Right slot: utilities, account pill, primary CTA, and far-right TaijiThemeToggle */
  right: React.ReactNode;
  /** Optional bottom chrome (e.g. ScrollProgressBar) */
  bottom?: React.ReactNode;
  /** CIS v7.1 page-adaptive top hairline glaze colorway */
  accentColorway?: LogoColorwayId;
}

/**
 * GENSHU · 玄樞 Unified Song-Edition Gallery Masthead
 * Standardizes height (h-12 mobile single-row / sm:h-16), celadon-gold hairline, dual-theme frosted glaze,
 * and scroll-aware elevation across all top-level routes.
 */
export function SiteMasthead({
  maxWidthClass = "max-w-6xl",
  zIndexClass = "z-30",
  left,
  center,
  right,
  bottom,
  accentColorway,
}: SiteMastheadProps) {
  const isScrolled = useHeaderScrolled(12);

  return (
    <header
      data-scrolled={isScrolled ? "true" : undefined}
      className={`header-gallery sticky top-0 ${zIndexClass} isolate pt-[env(safe-area-inset-top)] border-b border-[var(--border-subtle)]/85 bg-[var(--bg-page)] select-none no-print`}
    >
      <div data-logo-colorway={accentColorway} className={`${accentColorway ? "header-brand-hairline-adaptive" : "header-brand-hairline"} w-full`} aria-hidden="true" />
      <div
        className={`${maxWidthClass} mx-auto pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-6 h-12 sm:h-16 flex items-center justify-between gap-2 sm:gap-4`}
      >
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {left}
        </div>
        {center}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {right}
        </div>
      </div>
      {bottom}
    </header>
  );
}
