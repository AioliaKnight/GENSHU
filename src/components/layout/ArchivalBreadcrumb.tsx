"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
} from "lucide-react";
import {
  DESKTOP_TABS,
  findNavGroupByTab,
  NAV_GROUPS,
  type TabKey,
} from "@/components/layout/MobileBottomNav";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { SECTION_PLAIN_GUIDES } from "@/lib/plainGuides";

interface ArchivalBreadcrumbProps {
  activeTab: TabKey;
  onNavigate: (tab: TabKey) => void;
  onOpenGlossary: () => void;
}

/**
 * Interactive Song-Edition Archival Breadcrumb & Folio Stepper.
 * Supports:
 * - Clickable Home (原廠總論) crumb
 * - Interactive 6-Layer dropdown popover (works on both mobile & desktop)
 * - Mobile sibling folio dropdown + Prev/Next touch stepper buttons
 * - Desktop inline segmented sibling rail + contextual plain-language guide
 */
export function ArchivalBreadcrumb({
  activeTab,
  onNavigate,
  onOpenGlossary,
}: ArchivalBreadcrumbProps) {
  const [openMenu, setOpenMenu] = useState<"layer" | "sibling" | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  const activeGroup = findNavGroupByTab(activeTab);
  const activeTabMeta = DESKTOP_TABS.find((t) => t.key === activeTab);
  const sectionGuide = SECTION_PLAIN_GUIDES[activeTab];

  const currentIdx = DESKTOP_TABS.findIndex((t) => t.key === activeTab);
  const prevTab = currentIdx > 0 ? DESKTOP_TABS[currentIdx - 1] : null;
  const nextTab = currentIdx >= 0 && currentIdx < DESKTOP_TABS.length - 1 ? DESKTOP_TABS[currentIdx + 1] : null;

  useEffect(() => {
    if (!openMenu) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenu]);

  if (!activeTabMeta) return null;

  const handleSelectTab = (tab: TabKey) => {
    setOpenMenu(null);
    onNavigate(tab);
  };

  return (
    <nav
      ref={containerRef}
      aria-label="麵包屑導覽"
      className="relative z-20 surface-card rounded-xl px-3 py-2 space-y-2 no-print"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Left: Interactive Breadcrumb Trail */}
        <ol className="flex items-center gap-1 sm:gap-1.5 min-w-0 flex-wrap text-xs">
          {/* Home / Overview Crumb */}
          <li className="shrink-0">
            <button
              type="button"
              onClick={() => handleSelectTab("overview")}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg transition-colors cursor-pointer touch-manipulation ${
                activeTab === "overview"
                  ? "bg-[var(--accent-brand-bg)] tone-brand font-bold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-elevated)]"
              }`}
              title="返回原廠總論首頁"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">總覽</span>
            </button>
          </li>

          <li aria-hidden="true" className="text-[var(--text-muted)]/50 select-none">/</li>

          {/* Interactive Layer Selector Dropdown */}
          <li className="relative shrink-0">
            <button
              type="button"
              aria-expanded={openMenu === "layer"}
              aria-haspopup="menu"
              onClick={() => setOpenMenu((m) => (m === "layer" ? null : "layer"))}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg transition-colors cursor-pointer touch-manipulation ${
                openMenu === "layer"
                  ? "bg-[var(--bg-elevated)] text-[var(--text-main)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-elevated)]"
              }`}
            >
              <span className="font-display-latin font-bold tracking-[0.08em] tone-gold">{activeGroup.code}</span>
              <span className="font-medium max-w-[108px] sm:max-w-none truncate">
                {activeGroup.group}
              </span>
              <ChevronDown
                className={`w-3 h-3 transition-transform ${openMenu === "layer" ? "rotate-180" : ""}`}
              />
            </button>

            {openMenu === "layer" && (
              <div
                role="menu"
                aria-label="切換全站六層卷目"
                className="absolute left-0 top-full mt-1.5 w-[272px] sm:w-[300px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-xl p-1.5 space-y-0.5 z-40 animate-modal-fade"
              >
                <div className="px-2.5 py-1 text-[10.5px] font-mono tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  六層十九卷・快速跨層切換
                </div>
                {NAV_GROUPS.map((grp) => {
                  const isCurrentGroup = grp.id === activeGroup.id;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectTab(grp.items[0].key)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                        isCurrentGroup
                          ? "bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/30"
                          : "hover:bg-[var(--bg-elevated)]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <span className="font-display-latin text-[11px] font-bold tracking-[0.08em] tone-gold">{grp.code}</span>
                          <span className={isCurrentGroup ? "tone-brand" : "text-[var(--text-main)]"}>
                            {grp.group}
                          </span>
                        </div>
                        <div className="text-[10.5px] text-[var(--text-muted)] truncate mt-0.5">
                          {grp.items.map((i) => i.label).join(" · ")}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0 mt-0.5">
                        {grp.items.length} 卷
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </li>

          <li aria-hidden="true" className="text-[var(--text-muted)]/50 select-none">/</li>

          {/* Current Folio Crumb (Interactive Sibling Dropdown on Mobile) */}
          <li className="relative min-w-0">
            <button
              type="button"
              aria-current="page"
              aria-expanded={openMenu === "sibling"}
              aria-haspopup={activeGroup.items.length > 1 ? "menu" : undefined}
              onClick={() => {
                if (activeGroup.items.length > 1) {
                  setOpenMenu((m) => (m === "sibling" ? null : "sibling"));
                }
              }}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-serif-editorial font-bold text-[13px] sm:text-sm text-[var(--text-main)] tracking-[0.06em] transition-colors ${
                activeGroup.items.length > 1
                  ? "cursor-pointer hover:bg-[var(--bg-elevated)] touch-manipulation"
                  : "cursor-default"
              }`}
            >
              <span className="truncate">{activeTabMeta.label}</span>
              {activeGroup.items.length > 1 && (
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[var(--text-muted)] md:hidden transition-transform ${
                    openMenu === "sibling" ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>

            {openMenu === "sibling" && activeGroup.items.length > 1 && (
              <div
                role="menu"
                aria-label={`切換「${activeGroup.group}」同層卷目`}
                className="absolute left-0 top-full mt-1.5 w-[240px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-xl p-1.5 space-y-0.5 z-40 animate-modal-fade"
              >
                <div className="px-2.5 py-1 text-[10.5px] font-mono text-[var(--text-muted)]">
                  {activeGroup.code} {activeGroup.group}
                </div>
                {activeGroup.items.map((sib) => {
                  const SibIcon = sib.icon;
                  const isCurrent = sib.key === activeTab;
                  return (
                    <button
                      key={sib.key}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectTab(sib.key)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                        isCurrent
                          ? "bg-[var(--accent-brand-bg)] tone-brand"
                          : "text-[var(--text-main)] hover:bg-[var(--bg-elevated)]"
                      }`}
                    >
                      <SibIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{sib.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </li>
        </ol>

        {/* Right: Desktop Sibling Rail + Mobile Prev/Next Folio Stepper + Guide */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap shrink-0">
          {activeGroup.items.length > 1 && (
            <div className="hidden md:inline-flex items-center gap-0.5 p-0.5 rounded-lg segmented-track">
              {activeGroup.items.map((sib) => {
                const SibIcon = sib.icon;
                const isCurrent = sib.key === activeTab;
                return (
                  <button
                    key={sib.key}
                    type="button"
                    onClick={() => handleSelectTab(sib.key)}
                    className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      isCurrent
                        ? "bg-[var(--bg-card)] tone-brand border border-[var(--accent-brand)]/30"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <SibIcon className="w-3.5 h-3.5" />
                    {sib.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Mobile Compact Prev / Next Folio Stepper */}
          <div className="inline-flex md:hidden items-center gap-1">
            <button
              type="button"
              disabled={!prevTab}
              onClick={() => prevTab && handleSelectTab(prevTab.key)}
              aria-label={prevTab ? `上一卷：${prevTab.label}` : "已是第一卷"}
              title={prevTab ? `上一卷：${prevTab.label}` : "已是第一卷"}
              className="w-7 h-7 rounded-lg surface-elevated flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer touch-manipulation active:scale-95"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={!nextTab}
              onClick={() => nextTab && handleSelectTab(nextTab.key)}
              aria-label={nextTab ? `下一卷：${nextTab.label}` : "已是最後一卷"}
              title={nextTab ? `下一卷：${nextTab.label}` : "已是最後一卷"}
              className="w-7 h-7 rounded-lg surface-elevated flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer touch-manipulation active:scale-95"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {sectionGuide && (
            <InfoExplainer
              compact
              label="白話導覽"
              title={sectionGuide.title}
              summary={sectionGuide.oneLiner}
              analogy={sectionGuide.analogy}
              details={sectionGuide.readingSteps}
              avoidPitfall={sectionGuide.avoidPitfall}
              keyTerms={sectionGuide.keyTerms}
              onOpenGlossary={onOpenGlossary}
            />
          )}
        </div>
      </div>
      <div className="masthead-ornament" />
    </nav>
  );
}
