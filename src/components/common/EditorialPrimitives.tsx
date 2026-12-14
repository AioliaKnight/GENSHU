"use client";

import React from "react";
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
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="space-y-1.5 min-w-0">
        <h3 className="font-serif-editorial text-[18px] sm:text-[21px] font-bold tracking-[0.045em] text-[var(--text-main)] leading-[1.34]">
          {title}
        </h3>
        {subtitle && (
          <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.76] max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>

      <EditorialTierRail
        actions={actions}
        tags={tags}
        meta={
          <>
            {eyebrow && <span className="tier-meta-item uppercase tracking-[0.12em]">{eyebrow}</span>}
            {eyebrow && meta && <span className="tier-meta-sep" aria-hidden="true">·</span>}
            {meta}
          </>
        }
      />

      {ornament && <div className="border-t border-[var(--border-subtle)]/80" aria-hidden="true" />}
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
 */
export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = "",
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-lg segmented-track text-xs ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = value === item.key;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.key)}
            className={`px-3 py-1.5 rounded-md font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              active
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className={`text-[10.5px] font-mono px-1.5 py-0.2 rounded ${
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

export interface SongFolioHeroProps {
  /** Internal archival folio code (placed quietly in Row 3 internal colophon) */
  eyebrow: string;
  /** Primary Song serif heading */
  title: string;
  /** Optional concise editorial subtitle */
  subtitle?: React.ReactNode;
  /** Optional leading icon element */
  icon?: React.ReactNode;
  /** Optional classical folio colophon label (e.g., "卷四・子平八字", placed in Row 3) */
  sealLabel?: string;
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
  /** Optional foreground Song-edition woodblock illustration plate (16:9 WebP) */
  illustration?: {
    src: string;
    alt: string;
  };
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
 *   Row 3: Internal Reference Provenance (`sealLabel` · `eyebrow` · `meta`)
 */
export function SongFolioHero({
  eyebrow,
  title,
  subtitle,
  icon,
  sealLabel,
  actions,
  tags,
  meta,
  illustration,
  backdropAlign = "right",
  backdropMotif = "sumi",
  children,
  className = "",
}: SongFolioHeroProps) {
  const hasMeta = Boolean(sealLabel || eyebrow || meta);

  return (
    <section
      className={`relative antique-frame rounded-xl p-5 sm:p-6 overflow-hidden ${className}`}
    >
      {!illustration && <CelestialArchivalBackdrop align={backdropAlign} motif={backdropMotif} />}
      <div className="relative z-10 space-y-4">
        <div
          className={
            illustration
              ? "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_272px] gap-5 items-center"
              : "space-y-4"
          }
        >
          <div className="space-y-3.5 min-w-0">
            {/* Graphic Typography Masthead: Pure Title + Concise 1-Line Subtitle */}
            <div className="space-y-1.5 min-w-0">
              <h2 className="folio-title flex items-center gap-2.5 flex-wrap">
                {icon && <span className="tone-brand shrink-0 inline-flex items-center">{icon}</span>}
                <span>{title}</span>
              </h2>
              {subtitle && <div className="folio-subtitle">{subtitle}</div>}
            </div>

            {/* Strict 3-Tier Metadata & Action Stack */}
            <EditorialTierRail
              actions={actions}
              tags={tags}
              meta={
                hasMeta ? (
                  <>
                    {sealLabel && (
                      <span className="font-serif-editorial font-semibold tracking-[0.1em] text-[var(--text-secondary)]">
                        {sealLabel}
                      </span>
                    )}
                    {sealLabel && eyebrow && (
                      <span className="tier-meta-sep" aria-hidden="true">·</span>
                    )}
                    {eyebrow && (
                      <span className="tier-meta-item uppercase tracking-[0.1em]">
                        {eyebrow}
                      </span>
                    )}
                    {(sealLabel || eyebrow) && meta && (
                      <span className="tier-meta-sep" aria-hidden="true">·</span>
                    )}
                    {meta}
                  </>
                ) : undefined
              }
            />
          </div>

          {illustration && (
            <figure className="editorial-art-frame aspect-[16/9] w-full max-w-[320px] lg:max-w-none mx-auto lg:mx-0">
              <img
                src={illustration.src}
                alt={illustration.alt}
                loading="lazy"
                decoding="async"
                className="editorial-art-img"
              />
            </figure>
          )}
        </div>

        {children && (
          <div className="pt-4 border-t border-[var(--border-subtle)]/75 space-y-4">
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
      className={`relative antique-frame rounded-xl p-7 sm:p-8 text-center space-y-3 overflow-hidden ${className}`}
    >
      <CelestialArchivalBackdrop align="center" />
      <div className="relative z-10 space-y-3">
        <div className="flex justify-center">
          <BrandEmblem size={44} variant="gold" />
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
              className="px-4 py-2 rounded-xl btn-imperial text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {actionLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
