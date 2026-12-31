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
 * Modern clean 20-studio directory for /home (Proposal 3).
 * Zero antique studio-index-panel chrome, zero numbering badges, uniform 3-column grid.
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
      className="rounded-lg surface-card border border-[var(--border-subtle)] p-4 sm:p-5 space-y-4 scroll-mt-20"
    >
      <div className="flex items-center justify-between gap-2 px-0.5">
        <h2 className="font-serif-editorial text-base font-medium text-[var(--text-main)] tracking-[0.02em]">
          全站二十門工具
        </h2>
        <button
          type="button"
          onClick={onToggleShowAll}
          className="min-h-[40px] px-2.5 rounded-full text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-brand)] hover:bg-[var(--bg-card-elevated)] inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation"
        >
          <Grid2x2 className="w-3.5 h-3.5" />
          <span>{showAllLayers ? "分層收合" : "展開全部"}</span>
        </button>
      </div>

      {/* Sleek Rounded-Full Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          ref={searchRef}
          type="search"
          value={studioQuery}
          onChange={(e) => onChangeQuery(e.target.value)}
          placeholder="搜尋八字、紫微、塔羅、合盤、流年…"
          aria-label="搜尋功能"
          className="w-full min-h-[42px] pl-10 pr-10 py-2 rounded-full surface-elevated border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-base sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] transition-colors [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:hidden"
        />
        {studioQuery && (
          <button
            type="button"
            onClick={() => onChangeQuery("")}
            aria-label="清除搜尋字詞"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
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
                  className="surface-elevated rounded-lg px-3.5 py-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 transition-colors flex items-start justify-between gap-2.5 group"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg surface-card border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 tone-brand" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate transition-colors">
                        {item.label}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0 mt-1" />
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg bg-[var(--bg-card-elevated)]/60 border border-[var(--border-subtle)] px-4 py-3 text-xs text-[var(--text-muted)] flex items-center justify-between gap-2">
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
          {/* Flat Modern 6-Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="工具分類"
            className="grid grid-cols-3 sm:grid-cols-6 gap-1 p-1 rounded-lg surface-elevated border border-[var(--border-subtle)]"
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
                  className={`relative min-h-[40px] px-2 py-1.5 rounded-md text-[12.5px] whitespace-nowrap cursor-pointer transition-colors touch-manipulation font-medium ${
                    active
                      ? "text-[var(--text-main)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="home-layer-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                    />
                  )}
                  <span className="relative z-10">
                    {LAYER_SHORT_LABELS[group.code] ?? group.group.slice(0, 2)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Uniform 3-Column Tool Cards */}
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={selectedLayer.code}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: SONG_EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
            >
              {selectedLayer.items.map((item) => {
                const Icon = item.icon;
                return (
                  <m.div
                    key={item.key}
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  >
                    <Link
                      href={getPathForTab(item.key)}
                      className="h-full min-h-[60px] rounded-lg surface-elevated px-3.5 py-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 transition-colors flex items-center justify-between gap-2.5 group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-lg surface-card border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 tone-brand" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate transition-colors">
                            {item.label}
                          </span>
                          {item.desc && (
                            <span className="block text-xs text-[var(--text-muted)] line-clamp-1 mt-0.5">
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
              className="rounded-lg surface-elevated p-3.5 border border-[var(--border-subtle)] space-y-2"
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
                      className="flex min-h-[40px] items-center justify-between gap-2 px-2 py-1.5 rounded-md hover:bg-[var(--bg-card)] transition-colors group"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-4 h-4 tone-brand shrink-0" />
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
    </section>
  );
}
