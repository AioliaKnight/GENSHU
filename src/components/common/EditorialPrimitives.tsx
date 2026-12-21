"use client";

import React, { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { BrandEmblem, CelestialArchivalBackdrop, type BrandBackdropMotif } from "@/components/common/BrandEmblem";

interface EditorialSectionHeaderProps {
  /** Monospace archival code eyebrow (e.g., "01 · HUMAN OPERATING MANUAL") */
  eyebrow: string;
  /** Primary serif heading */
  title: string;
  /** Optional concise editorial subtitle */
  subtitle?: string;
  /** Row 1 (優先): Interactive actions, expandables, or navigation links */
  actions?: React.ReactNode;
  /** Row 2 (次要): Pure static semantic tags */
  tags?: React.ReactNode;
  /** Row 3 (最後): Internal provenance / version / engine metadata */
  meta?: React.ReactNode;
  /** Render a clean hairline rule underneath */
  ornament?: boolean;
  className?: string;
}

/**
 * Unified GENSHU CIS v5.1 Editorial Section Masthead.
 * Enforces crisp graphic typography and strict 3-tier hierarchy:
 * Row 1: Interactive / Expandable / Links -> Row 2: Static Tags -> Row 3: Internal Provenance.
 */
export function EditorialSectionHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  tags,
  meta,
  ornament = false,
  className = "",
}: EditorialSectionHeaderProps) {
  void eyebrow;
  return (
    <div className={`space-y-2.5 sm:space-y-3 ${className}`}>
      <div className="space-y-1 sm:space-y-1.5 min-w-0">
        <h3 className="font-serif-editorial text-[17px] sm:text-[21px] font-bold tracking-[0.045em] text-[var(--text-main)] leading-[1.34]">
          {title}
        </h3>
        {subtitle && (
          <p className="text-[12.5px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.7] sm:leading-[1.76] max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>

      <EditorialTierRail
        actions={actions}
        tags={tags}
        meta={meta}
      />

      {ornament && (
        <div className="song-divider-rule" aria-hidden="true">
          <span className="song-divider-lead" />
          <span className="song-divider-pivot" />
          <span className="song-divider-line" />
        </div>
      )}
    </div>
  );
}

export interface EditorialTierRailProps {
  /** Row 1 (優先・第一排): 可展開、轉連結與互動按鈕 */
  actions?: React.ReactNode;
  /** Row 2 (次要・第二排): 無法展開的純標籤 */
  tags?: React.ReactNode;
  /** Row 3 (最後・第三排): 內部資訊來源（版本號、引擎代碼、規則編號、卷目落款） */
  meta?: React.ReactNode;
  className?: string;
}

/**
 * GENSHU CIS v5.1 Strict 3-Tier Metadata & Action Rail.
 * Guarantees unambiguous visual & spatial order across every panel and card:
 * 1) Interactive / Expandable / Links
 * 2) Pure Static Semantic Tags
 * 3) Internal Reference Metadata (version, provenance, colophon)
 */
export function EditorialTierRail({ actions, tags, meta, className = "" }: EditorialTierRailProps) {
  if (!actions && !tags && !meta) return null;
  return (
    <div className={`tier-stack ${className}`}>
      {actions && (
        <div className="tier-action-row no-print" data-tier="interactive">
          {actions}
        </div>
      )}
      {tags && (
        <div className="tier-tag-row" data-tier="static-tags">
          {tags}
        </div>
      )}
      {meta && (
        <div className="tier-meta-row" data-tier="internal-meta">
          {meta}
        </div>
      )}
    </div>
  );
}

export interface SegmentedTabItem<T extends string> {
  key: T;
  label: string;
  badge?: string | number;
  icon?: React.ComponentType<{ className?: string }>;
}

interface SegmentedTabsProps<T extends string> {
  items: SegmentedTabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  className?: string;
}

/**
 * Unified Gallery Segmented Switcher backed by `.segmented-track`.
 * Implements WAI-ARIA roving tabindex & ArrowLeft/ArrowRight/Home/End keyboard traversal
 * (adobe/react-spectrum & ariakit/ariakit accessibility pattern) with zero horizontal scroll.
 */
export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = "",
}: SegmentedTabsProps<T>) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (items.length <= 1) return;
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % items.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = items.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      onChange(items[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-[4px] segmented-track text-xs ${className}`}
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const active = value === item.key;
        return (
          <button
            key={item.key}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => onChange(item.key)}
            className={`min-h-[38px] sm:min-h-[34px] px-3 py-1.5 rounded-md font-semibold inline-flex items-center gap-1.5 cursor-pointer touch-manipulation btn-tactile ${
              active
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className={`text-xs font-mono px-1.5 py-0.5 rounded ${
                  active ? "bg-white/20 text-[var(--btn-primary-text)]" : "tag-neutral"
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Progressive-Disclosure Native Accordion Primitive (adobe/react-spectrum & phazurlabs/sumi pattern).
 * Gives secondary reading blocks a serene 44px touch header so mobile screens stay uncluttered.
 */
export function MobileDisclosureSection({
  title,
  badge,
  defaultOpen = false,
  children,
  className = "",
}: {
  title: string;
  badge?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <details
      open={defaultOpen}
      className={`group surface-elevated rounded-[3px] border border-[var(--border-subtle)] overflow-hidden ${className}`}
    >
      <summary className="list-none [&::-webkit-details-marker]:hidden min-h-[44px] px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer touch-manipulation select-none text-xs sm:text-[13px] font-bold text-[var(--text-main)]">
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="truncate">{title}</span>
          {badge && (
            <span className="px-1.5 py-0.5 rounded tier-tag-static text-[11.5px] font-mono shrink-0">
              {badge}
            </span>
          )}
        </span>
        <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="px-3.5 pb-3.5 pt-2 border-t border-[var(--border-subtle)]/70 space-y-2.5">
        {children}
      </div>
    </details>
  );
}

interface ArchivalSpecStampProps {
  code: string;
  label: string;
  className?: string;
}

/**
 * CIS v5.1 Quiet Internal Provenance Stamp (Row 3 Colophon).
 * Rendered as calm typographic metadata (no button-like border chrome) so users
 * never confuse internal calibration specs with clickable controls.
 */
export function ArchivalSpecStamp({ code, label, className = "" }: ArchivalSpecStampProps) {
  return (
    <span className={`tier-meta-item ${className}`}>
      <span className="font-display-latin font-semibold tracking-[0.1em] tone-gold uppercase">
        {code}
      </span>
      <span className="tier-meta-sep" aria-hidden="true">/</span>
      <span className="font-sans text-[var(--text-muted)]">{label}</span>
    </span>
  );
}

/**
 * CIS v7.6 Song-Edition Archival Corner Registration Marks (宋版四角書版對位線).
 * Four hairline L-brackets evoking classical woodblock colophon frames without box shadows.
 */
export function SongCornerMarks({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  if (!className.includes("scroll-moment")) return null;
  const pos =
    size === "sm"
      ? {
          tl: "top-2.5 left-2.5 w-2.5 h-2.5",
          tr: "top-2.5 right-2.5 w-2.5 h-2.5",
          bl: "bottom-2.5 left-2.5 w-2.5 h-2.5",
          br: "bottom-2.5 right-2.5 w-2.5 h-2.5",
        }
      : {
          tl: "top-3 left-3 w-3.5 h-3.5",
          tr: "top-3 right-3 w-3.5 h-3.5",
          bl: "bottom-3 left-3 w-3.5 h-3.5",
          br: "bottom-3 right-3 w-3.5 h-3.5",
        };
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <span className={`absolute ${pos.tl} border-t border-l border-[var(--accent-gold)]/45`} />
      <span className={`absolute ${pos.tr} border-t border-r border-[var(--accent-gold)]/45`} />
      <span className={`absolute ${pos.bl} border-b border-l border-[var(--accent-gold)]/45`} />
      <span className={`absolute ${pos.br} border-b border-r border-[var(--accent-gold)]/45`} />
    </div>
  );
}

/**
 * Single-character paper-slip chop (素箋單字籤): ink glyph + hairline.
 * Cinnabar stays reserved for the pivot dot / one true solid seal per page.
 */
export function SongVermilionChop({
  char,
  size = "sm",
  className = "",
}: {
  char: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const dot = size === "md" ? "w-1.5 h-1.5" : "w-1 h-1";
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-1 font-serif-editorial text-[11.5px] leading-none text-[var(--text-muted)] shrink-0 select-none ${className}`}
    >
      <span className={`rounded-full bg-[var(--accent-gold)] ${dot}`} />
      {char}
    </span>
  );
}

/**
 * CIS v7.6 Exhibition Plate Frame (宋版圖版框).
 * Enforces flat wabi-sabi hairline framing, corner registration marks, dark-mode glaze harmony,
 * and lazy async decoding for non-hero editorial artworks.
 */
export function SongExhibitionPlate({
  src,
  alt,
  plateNo,
  caption,
  aspectClass = "aspect-[21/9] sm:aspect-[24/9]",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  plateNo: string;
  caption: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure
      className={`relative rounded-[3px] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] ${className}`}
    >
      <div className={`relative w-full overflow-hidden plate-pattern-ground ${aspectClass}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
        />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[var(--bg-card)]/45 via-transparent to-transparent"
          aria-hidden="true"
        />
        <SongCornerMarks size="sm" />
      </div>
      <figcaption className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
        <span className="font-mono font-semibold tracking-[0.14em] tone-gold uppercase">
          {plateNo}
        </span>
        <span className="font-serif-editorial text-[var(--text-secondary)] tracking-[0.04em]">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}

export interface SongFolioHeroProps {
  /** Internal archival folio code (placed quietly in Row 3 internal colophon) */
  eyebrow: string;
  /** Primary Song serif heading */
  title: string;
  /** Optional concise editorial subtitle */
  subtitle?: React.ReactNode;
  /** Optional leading icon element */
  icon?: React.ReactNode;
  /** Optional classical folio colophon label (e.g., "卷五・子平八字", placed in Row 3) */
  sealLabel?: string;
  /** Optional single-character vermilion seal chop (CIS v7.6) */
  sealChar?: string;
  /**
   * Row 1 (優先・第一排): Interactive controls — expandable explainers (InfoExplainer),
   * navigation links, mode switchers, export/share buttons.
   */
  actions?: React.ReactNode;
  /**
   * Row 2 (次要・第二排): Pure static tags — non-clickable status, metrics, attributes, keywords.
   */
  tags?: React.ReactNode;
  /**
   * Row 3 (最後・第三排): Internal reference metadata — versions, engine IDs, astronomical specs.
   */
  meta?: React.ReactNode;
  /** Sumi-ink wash backdrop alignment */
  backdropAlign?: "right" | "center";
  backdropMotif?: BrandBackdropMotif;
  /** Optional inner content rendered below the header inside the same Song Folio plate */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Unified GENSHU CIS v5.1 Song-Edition Folio Hero Plate.
 * Disciplined subtraction: opens with pure typographic authority (Title + Subtitle),
 * followed by strict 3-tier hierarchy:
 *   Row 1: Interactive / Expandable / Links (`actions`)
 *   Row 2: Pure Static Tags (`tags`)
 *   Row 3: Internal Reference Provenance (`sealLabel` · `eyebrow` · `meta`, auto-hidden on < 640px)
 */
/**
 * Canonical Song-edition running folio colophon line (卷一至卷二十統一眉標).
 */
export function SongFolioRunningLine({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[11.5px] font-serif-editorial font-semibold tracking-[0.16em] tone-gold ${className}`}
    >
      <span className="w-3.5 h-[1.5px] bg-[var(--accent-brand)]/75 shrink-0" aria-hidden="true" />
      <span className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/85 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <span
        className="w-7 h-[1px] bg-gradient-to-r from-[var(--accent-gold)]/45 to-transparent shrink-0"
        aria-hidden="true"
      />
    </div>
  );
}

export function SongFolioHero({
  eyebrow,
  title,
  subtitle,
  icon,
  sealLabel,
  sealChar,
  actions,
  tags,
  meta,
  backdropAlign = "right",
  backdropMotif = "sumi",
  children,
  className = "",
}: SongFolioHeroProps) {
  void eyebrow;
  const hasMeta = Boolean(sealLabel || meta);

  return (
    <section
      className={`relative antique-frame archival-corner-frame rounded-[3px] p-4 sm:p-6 overflow-hidden ${className}`}
    >
      <div className="song-hero-glaze" aria-hidden="true" />
      <SongCornerMarks size="sm" />
      <CelestialArchivalBackdrop align={backdropAlign} motif={backdropMotif} />
      <div
        className="hidden sm:flex items-center justify-center absolute top-5 right-5 pointer-events-none select-none song-folio-watermark"
        aria-hidden="true"
      >
        <span className="inline-flex items-center justify-center rounded-full p-1.5 border border-[var(--accent-gold)]/25">
          <BrandEmblem size={40} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/40" />
        </span>
      </div>
      <div className="relative z-10 space-y-2.5 sm:space-y-4">
        {/* Graphic Typography Masthead: Quiet Song Running-Line + Pure Display Title */}
        <div className="space-y-1.5 sm:space-y-2 min-w-0 sm:pr-14">
          {(sealLabel || sealChar) && (
            <div className="flex items-center gap-2 flex-wrap">
              {sealLabel && <SongFolioRunningLine label={sealLabel} />}
              {sealChar && <SongVermilionChop char={sealChar} />}
            </div>
          )}
          <h2 className="folio-title flex items-center gap-2 sm:gap-2.5 flex-wrap">
            {icon && <span className="tone-brand shrink-0 inline-flex items-center">{icon}</span>}
            <span>{title}</span>
          </h2>
          {subtitle && <div className="folio-subtitle">{subtitle}</div>}
        </div>

        {/* Strict 3-Tier Metadata & Action Stack */}
        <EditorialTierRail
          actions={actions}
          tags={tags}
          meta={hasMeta && meta ? meta : undefined}
        />

        {children && (
          <div className="pt-3 sm:pt-4 border-t border-[var(--accent-gold)]/20 space-y-3 sm:space-y-4">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

interface EmptyGalleryStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * Ceremonial Neo-Oriental empty state plate with subtle astrolabe backdrop and BrandEmblem.
 */
export function EmptyGalleryState({
  title,
  description,
  actionLabel,
  onAction,
  className = "",
}: EmptyGalleryStateProps) {
  return (
    <div
      className={`relative antique-frame archival-corner-frame rounded-[3px] p-6 sm:p-8 text-center space-y-3 overflow-hidden ${className}`}
    >
      <div className="song-hero-glaze" aria-hidden="true" />
      <SongCornerMarks size="sm" />
      <CelestialArchivalBackdrop align="center" />
      <div className="relative z-10 space-y-3">
        <div className="flex justify-center">
          <span className="inline-flex items-center justify-center rounded-full p-2 border border-[var(--accent-gold)]/30 bg-[var(--bg-card)]/70">
            <BrandEmblem size={42} variant="gold" />
          </span>
        </div>
        <div className="space-y-1">
          <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
            {title}
          </h4>
          <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto leading-relaxed">
            {description}
          </p>
        </div>
        {actionLabel && onAction && (
          <div className="pt-1">
            <button
              type="button"
              onClick={onAction}
              className="min-h-[40px] px-4 py-2 rounded-[3px] btn-imperial text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer btn-tactile"
            >
              {actionLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
