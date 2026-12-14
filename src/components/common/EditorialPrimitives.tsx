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
  /** Optional right-aligned actions or badges */
  actions?: React.ReactNode;
  /** Render the subtle cinnabar-to-gold hairline ornament underneath */
  ornament?: boolean;
  className?: string;
}

/**
 * Unified Neo-Oriental Editorial Section Masthead.
 * Standardizes typography rhythm, eyebrow spacing, and hairline ornamentation across panels.
 */
export function EditorialSectionHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  ornament = false,
  className = "",
}: EditorialSectionHeaderProps) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
        <div className="space-y-1 min-w-0">
          <div className="editorial-eyebrow">{eyebrow}</div>
          <h3 className="font-serif-editorial text-lg sm:text-xl font-bold tracking-[0.05em] text-[var(--text-main)] leading-snug">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.78] max-w-3xl">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-1.5 shrink-0">{actions}</div>}
      </div>
      {ornament && <div className="masthead-ornament" />}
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
 * Precision "Human Operating Manual" archival specification stamp.
 * Bridges astronomical instrumentation with classical edition colophons.
 */
export function ArchivalSpecStamp({ code, label, className = "" }: ArchivalSpecStampProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[10.5px] font-mono text-[var(--text-muted)] ${className}`}
    >
      <span className="font-display-latin font-bold tracking-[0.12em] tone-gold">{code}</span>
      <span className="opacity-40">|</span>
      <span className="font-sans font-medium text-[var(--text-main)]/85">{label}</span>
    </span>
  );
}

export interface SongFolioHeroProps {
  /** Monospace archival code eyebrow (e.g., "02 · BAZI & NAMEOLOGY FOLIO") */
  eyebrow: string;
  /** Primary Song serif heading */
  title: string;
  /** Optional concise editorial subtitle */
  subtitle?: React.ReactNode;
  /** Optional leading icon element */
  icon?: React.ReactNode;
  /** Optional vertical archival colophon stamp on desktop (e.g., "卷四・子平八字") */
  sealLabel?: string;
  /** Optional right-aligned toolbar actions (buttons, compact InfoExplainer, etc.) */
  actions?: React.ReactNode;
  /** Sumi-ink wash backdrop alignment */
  backdropAlign?: "right" | "center";
  backdropMotif?: BrandBackdropMotif;
  /** Optional inner content rendered below the header inside the same Song Folio plate */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Unified GENSHU Song-Edition Folio Hero Plate.
 * Anchors every major module with archival corner brackets, monochrome sumi-ink wash,
 * hairline editorial eyebrow, optional vertical seal colophon, and calm Ru-Celadon hierarchy.
 */
export function SongFolioHero({
  eyebrow,
  title,
  subtitle,
  icon,
  sealLabel,
  actions,
  backdropAlign = "right",
  backdropMotif = "sumi",
  children,
  className = "",
}: SongFolioHeroProps) {
  return (
    <section
      className={`relative antique-frame archival-corner-frame rounded-xl p-5 sm:p-6 overflow-hidden ${className}`}
    >
      <CelestialArchivalBackdrop align={backdropAlign} motif={backdropMotif} />
      <div className="relative z-10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="editorial-eyebrow">{eyebrow}</span>
              {sealLabel && (
                <span className="hidden sm:inline-block tag-neutral font-serif-editorial text-[10.5px] tracking-[0.14em] px-2 py-0.5 rounded">
                  {sealLabel}
                </span>
              )}
            </div>
            <h3 className="font-serif-editorial text-lg sm:text-[21px] font-bold tracking-[0.06em] text-[var(--text-main)] leading-snug flex items-center gap-2 flex-wrap">
              {icon && <span className="tone-brand shrink-0 inline-flex items-center">{icon}</span>}
              <span>{title}</span>
            </h3>
            {subtitle && (
              <div className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.78] max-w-2xl">
                {subtitle}
              </div>
            )}
          </div>
          {actions && (
            <div className="flex flex-wrap items-center gap-1.5 sm:justify-end shrink-0">
              {actions}
            </div>
          )}
        </div>
        {children && (
          <>
            <div className="masthead-ornament opacity-85" aria-hidden="true" />
            <div>{children}</div>
          </>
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
      className={`relative antique-frame archival-corner-frame rounded-xl p-7 sm:p-8 text-center space-y-3 overflow-hidden ${className}`}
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
