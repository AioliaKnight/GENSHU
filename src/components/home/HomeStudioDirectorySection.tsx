"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronRight, Grid2x2, Search, X } from "lucide-react";
import { DESKTOP_TABS, NAV_GROUPS } from "@/components/layout/MobileBottomNav";
import { getPathForTab } from "@/lib/seoRoutes";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export const LAYER_SHORT_LABELS: Record<string, string> = {
  "01": "總覽",
  "02": "東方",
  "03": "西洋",
  "04": "占卜",
  "05": "運勢",
  "06": "工具",
};

export interface HomeStudioDirectorySectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  searchRef: React.RefObject<HTMLInputElement | null>;
  studioQuery: string;
  onChangeQuery: (value: string) => void;
  showAllLayers: boolean;
  onToggleShowAll: () => void;
  activeLayerCode: string;
  onSelectLayerCode: (code: string) => void;
  filteredStudioItems: readonly (typeof DESKTOP_TABS)[number][];
}

/**
 * High-craft modern 20-studio directory for /home:
 * - Subtle ambient celadon-gold panel (.studio-index-panel) lifting crisp bright .surface-card tiles
 * - Unified rounded-lg radius across search bar and tiles
 * - Borderless hairline underline tabs with celadon→gold sliding bar (zero antique numbering)
 * - Bare 20-hall icons (w-7 h-7 hero / w-6 h-6 tiles) + featured .studio-tile-hero + mobile 2-col grid
 */
export function HomeStudioDirectorySection({
  sectionRef,
  searchRef,
  studioQuery,
  onChangeQuery,
  showAllLayers,
  onToggleShowAll,
  activeLayerCode,
  onSelectLayerCode,
  filteredStudioItems,
}: HomeStudioDirectorySectionProps) {
  const prefersReduced = useReducedMotion();
  const normalizedStudioQuery = studioQuery.trim();
  const selectedLayer =
    NAV_GROUPS.find((g) => g.code === activeLayerCode) || NAV_GROUPS[0];

  return (
    <section
      ref={sectionRef}
      aria-label="全站二十門工具索引"
      className="studio-index-panel relative overflow-hidden rounded-lg px-4 py-4 sm:px-5 sm:py-5 space-y-4 scroll-mt-20"
    >
      <div className="flex items-center justify-between gap-2 px-0.5">
        <h2 className="font-serif-editorial text-base font-medium text-[var(--text-main)] tracking-[0.02em]">
          想看哪一門，直接進去
        </h2>
        <button
          type="button"
          onClick={onToggleShowAll}
          className="min-h-[40px] px-2.5 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-brand)] hover:bg-[var(--bg-card)]/60 inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation"
        >
          <Grid2x2 className="w-3.5 h-3.5" />
          <span>{showAllLayers ? "分層收合" : "展開全部"}</span>
        </button>
      </div>

      {/* Unified Rounded-lg Bright Card Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          ref={searchRef}
          type="search"
          value={studioQuery}
          onChange={(e) => onChangeQuery(e.target.value)}
          placeholder="搜尋：八字、紫微、塔羅、合盤、流年…"
          aria-label="搜尋功能"
          className="w-full min-h-[42px] pl-10 pr-10 py-2 rounded-lg surface-card border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-base sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] transition-colors [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:hidden"
        />
        {studioQuery && (
          <button
            type="button"
            onClick={() => onChangeQuery("")}
            aria-label="清除搜尋字詞"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-md inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {normalizedStudioQuery ? (
        filteredStudioItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredStudioItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.key}
                  href={getPathForTab(item.key)}
                  className="surface-card rounded-lg px-3.5 py-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-center justify-between gap-2.5 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-6 h-6 tone-brand shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate transition-colors">
                        {item.label}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg surface-card border border-[var(--border-subtle)] px-4 py-3 text-xs text-[var(--text-muted)] flex items-center justify-between gap-2">
            <span>找不到符合「{studioQuery}」的工具，試試八字、紫微、塔羅或合盤。</span>
            <button
              type="button"
              onClick={() => onChangeQuery("")}
              className="min-h-[40px] px-2 font-medium text-[var(--accent-brand)] hover:underline shrink-0 cursor-pointer"
            >
              重設
            </button>
          </div>
        )
      ) : !showAllLayers ? (
        <div className="space-y-3.5">
          {/* Minimalist Borderless Hairline Underline Category Tabs */}
          <div
            role="tablist"
            aria-label="工具分類"
            className="flex flex-nowrap items-baseline justify-between gap-x-2 border-b border-[var(--border-subtle)]"
          >
            {NAV_GROUPS.map((group) => {
              const active = group.code === activeLayerCode;
              return (
                <button
                  key={group.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectLayerCode(group.code)}
                  className={`relative min-h-[40px] px-1 pt-1.5 pb-2.5 text-[13px] whitespace-nowrap cursor-pointer transition-colors touch-manipulation font-medium ${
                    active
                      ? "text-[var(--text-main)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="home-layer-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-px h-[2px] rounded-full bg-[linear-gradient(90deg,var(--accent-brand),var(--accent-gold))]"
                    />
                  )}
                  <span className="relative z-10">
                    {LAYER_SHORT_LABELS[group.code] ?? group.group.slice(0, 2)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Featured Hero Tile + Mobile 2-Col / Desktop 3-Col Bare-Icon Cards */}
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={selectedLayer.code}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: SONG_EASE }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
            >
              {selectedLayer.items.map((item, itemIdx) => {
                const Icon = item.icon;
                const isHero = itemIdx === 0;
                const isOddLast =
                  !isHero &&
                  itemIdx === selectedLayer.items.length - 1 &&
                  (selectedLayer.items.length - 1) % 2 === 1;
                return (
                  <m.div
                    key={item.key}
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                    className={
                      isHero
                        ? "col-span-2 sm:col-span-3"
                        : isOddLast
                        ? "col-span-2 sm:col-span-1"
                        : ""
                    }
                  >
                    <Link
                      href={getPathForTab(item.key)}
                      className={`h-full min-h-[54px] rounded-lg border transition-colors flex items-center justify-between gap-2.5 group ${
                        isHero
                          ? "studio-tile-hero px-4 py-3.5"
                          : "surface-card px-3.5 py-3 border-[var(--border-subtle)] hover:border-[var(--accent-brand)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`${isHero ? "w-7 h-7" : "w-6 h-6"} tone-brand shrink-0`}
                        />
                        <span className="min-w-0">
                          <span
                            className={`block font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate transition-colors ${
                              isHero ? "font-serif-editorial text-[15px]" : "text-[13px]"
                            }`}
                          >
                            {item.label}
                          </span>
                          {isHero && item.desc && (
                            <span className="block text-xs leading-snug text-[var(--text-muted)] line-clamp-2 mt-0.5">
                              {item.desc}
                            </span>
                          )}
                          {!isHero && item.desc && (
                            <span className="hidden sm:block text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
                              {item.desc}
                            </span>
                          )}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </m.div>
                );
              })}
            </m.div>
          </AnimatePresence>
        </div>
      ) : (
        <m.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {NAV_GROUPS.map((group) => (
            <div
              key={group.code}
              className="rounded-lg surface-card p-3.5 border border-[var(--border-subtle)] space-y-2"
            >
              <div className="pb-1.5 border-b border-[var(--border-subtle)]/70">
                <span className="font-serif-editorial font-medium text-[13px] text-[var(--text-main)]">
                  {LAYER_SHORT_LABELS[group.code] ?? group.group}
                </span>
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.key}
                      href={getPathForTab(item.key)}
                      className="flex min-h-[40px] items-center justify-between gap-2 px-2 py-1.5 rounded-md hover:bg-[var(--bg-card-elevated)] transition-colors group"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-5 h-5 tone-brand shrink-0" />
                        <span className="text-xs font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate">
                          {item.label}
                        </span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </m.div>
      )}

      <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-1 text-xs leading-relaxed text-[var(--text-muted)]">
        <span className="font-serif-editorial text-[13px] font-medium text-[var(--text-main)]">
          不知道從哪開始？
        </span>
        <span>先看總論，再挑一門深入。看完命盤，關掉頁面，好好生活。</span>
      </p>
    </section>
  );
}
