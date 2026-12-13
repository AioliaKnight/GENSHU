"use client";

import React from "react";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";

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
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{subtitle}</p>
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
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl segmented-track text-xs ${className}`}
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
            className={`px-3 py-1.5 rounded-xl font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              active
                ? "btn-imperial shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  active ? "bg-white/20 text-[var(--btn-primary-text)]" : "pill-gold"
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
      <span className="font-bold tone-gold">{code}</span>
      <span className="opacity-40">|</span>
      <span className="font-sans font-medium text-[var(--text-main)]/85">{label}</span>
    </span>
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
      className={`relative antique-frame archival-corner-frame rounded-2xl p-7 sm:p-8 text-center space-y-3 overflow-hidden ${className}`}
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
