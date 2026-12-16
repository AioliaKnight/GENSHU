"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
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
 * Tabs that already embed a contextual compact <InfoExplainer> in Row 1 of their own hero.
 * Suppressing the duplicate guide button in the breadcrumb guarantees exactly ONE guide trigger per page.
 */
const TABS_WITH_HERO_GUIDE = new Set<TabKey>([
  "overview",
  "bazi",
  "ziwei",
  "natal",
  "humandesign",
  "kline",
  "runes",
  "liuyao",
  "tools",
  "timing",
  "compat",
  "crystal",
  "bindrune",
  "naming",
]);

/**
 * GENSHU CIS v5.1 Minimal Hairline Breadcrumb.
 * Disciplined subtraction:
 * - Zero boxed card wrapper or duplicate desktop sibling tab bar (left sidebar already anchors navigation)
 * - Clean single-line editorial trail: 總覽 / 層級切換 ▾ / 卷目切換 ▾
 * - Renders `白話導覽` only on pages without a hero-level InfoExplainer to eliminate duplicate triggers
 */
export function ArchivalBreadcrumb({
  activeTab,
  onNavigate,
  onOpenGlossary,
}: ArchivalBreadcrumbProps) {
  const [openMenu, setOpenMenu] = useState<"layer" | "sibling" | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);

  const activeGroup = findNavGroupByTab(activeTab);
  const activeTabMeta = DESKTOP_TABS.find((t) => t.key === activeTab);
  const sectionGuide = SECTION_PLAIN_GUIDES[activeTab];
  const showBreadcrumbGuide = Boolean(sectionGuide && !TABS_WITH_HERO_GUIDE.has(activeTab));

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

  const handleSharePage = async () => {
    if (typeof window === "undefined") return;
    const shareUrl = window.location.href;
    const shareTitle = `GENSHU · 玄樞｜${activeTabMeta.label}`;
    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function" && window.innerWidth < 768) {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      toast.success(`已複製「${activeTabMeta.label}」連結`);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      toast.error("無法複製連結，請直接複製瀏覽器網址列");
    }
  };

  return (
    <nav
      ref={containerRef}
      aria-label="麵包屑導覽"
      className="relative z-20 breadcrumb-hairline no-print"
    >
      {/* Left: Whisper-Clean Single-Line Trail */}
      <ol className="flex items-center gap-1 min-w-0 flex-wrap text-xs">
        <li className="shrink-0">
          <button
            type="button"
            onClick={() => handleSelectTab("overview")}
            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded-md transition-colors cursor-pointer touch-manipulation ${
              activeTab === "overview"
                ? "tone-brand font-semibold"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]"
            }`}
            title="返回天賦總覽首頁"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">總覽</span>
          </button>
        </li>

        <li aria-hidden="true" className="text-[var(--text-muted)]/45 select-none px-0.5">/</li>

        {/* Interactive Layer Dropdown */}
        <li className="relative shrink-0">
          <button
            type="button"
            aria-expanded={openMenu === "layer"}
            aria-haspopup="menu"
            onClick={() => setOpenMenu((m) => (m === "layer" ? null : "layer"))}
            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded-md transition-colors cursor-pointer touch-manipulation ${
              openMenu === "layer"
                ? "bg-[var(--bg-card-elevated)] text-[var(--text-main)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]"
            }`}
          >
            <span className="font-display-latin text-[11px] font-bold tracking-[0.06em] tone-gold">
              {activeGroup.code}
            </span>
            <span className="font-medium max-w-[112px] sm:max-w-none truncate">
              {activeGroup.group}
            </span>
            <ChevronDown
              className={`w-3 h-3 opacity-70 transition-transform ${openMenu === "layer" ? "rotate-180" : ""}`}
            />
          </button>

          {openMenu === "layer" && (
            <div
              role="menu"
              aria-label="切換全站六層卷目"
              className="absolute left-0 top-full mt-1.5 w-[272px] sm:w-[300px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-1.5 space-y-0.5 z-40 animate-modal-fade"
            >
              <div className="px-2.5 py-1 text-[10.5px] font-mono tracking-[0.12em] text-[var(--text-muted)] uppercase">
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
                        : "hover:bg-[var(--bg-card-elevated)]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        <span className="font-display-latin text-[11px] font-bold tracking-[0.08em] tone-gold">
                          {grp.code}
                        </span>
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

        <li aria-hidden="true" className="text-[var(--text-muted)]/45 select-none px-0.5">/</li>

        {/* Current Folio Crumb (Interactive Sibling Dropdown) */}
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
            className={`inline-flex items-center gap-1 px-1.5 py-1 rounded-md font-serif-editorial font-bold text-[13px] text-[var(--text-main)] tracking-[0.04em] transition-colors ${
              activeGroup.items.length > 1
                ? "cursor-pointer hover:bg-[var(--bg-card-elevated)] touch-manipulation"
                : "cursor-default"
            }`}
          >
            <span className="truncate">{activeTabMeta.label}</span>
            {activeGroup.items.length > 1 && (
              <ChevronDown
                className={`w-3 h-3 text-[var(--text-muted)] transition-transform ${
                  openMenu === "sibling" ? "rotate-180" : ""
                }`}
              />
            )}
          </button>

          {openMenu === "sibling" && activeGroup.items.length > 1 && (
            <div
              role="menu"
              aria-label={`切換「${activeGroup.group}」同層卷目`}
              className="absolute left-0 top-full mt-1.5 w-[232px] rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-1.5 space-y-0.5 z-40 animate-modal-fade"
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
                        : "text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]"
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

      {/* Right: Non-Duplicate Guide Trigger + Compact Mobile Folio Stepper */}
      <div className="flex items-center gap-1.5 shrink-0">
        {showBreadcrumbGuide && sectionGuide && (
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

        <button
          type="button"
          onClick={handleSharePage}
          aria-label={`分享或複製「${activeTabMeta.label}」連結`}
          title={`分享或複製「${activeTabMeta.label}」連結`}
          className="h-8 px-2 rounded-md border border-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--bg-card-elevated)] inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer touch-manipulation btn-tactile"
        >
          {copiedLink ? (
            <Check className="w-3.5 h-3.5 tone-brand shrink-0" />
          ) : (
            <Share2 className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className="hidden sm:inline">{copiedLink ? "已複製" : "分享"}</span>
        </button>

        <div className="inline-flex md:hidden items-center gap-0.5">
          <button
            type="button"
            disabled={!prevTab}
            onClick={() => prevTab && handleSelectTab(prevTab.key)}
            aria-label={prevTab ? `上一卷：${prevTab.label}` : "已是第一卷"}
            title={prevTab ? `上一卷：${prevTab.label}` : "已是第一卷"}
            className="w-8 h-8 rounded-md hover:bg-[var(--bg-card-elevated)] flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer touch-manipulation btn-tactile"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!nextTab}
            onClick={() => nextTab && handleSelectTab(nextTab.key)}
            aria-label={nextTab ? `下一卷：${nextTab.label}` : "已是最後一卷"}
            title={nextTab ? `下一卷：${nextTab.label}` : "已是最後一卷"}
            className="w-8 h-8 rounded-md hover:bg-[var(--bg-card-elevated)] flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer touch-manipulation btn-tactile"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
