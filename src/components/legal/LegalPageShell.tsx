"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, HelpCircle, ShieldCheck } from "lucide-react";
import { BrandEmblem, BrandLockup, SongColophonRule, SongHankoStamp } from "@/components/common/BrandEmblem";
import { SongCornerMarks } from "@/components/common/EditorialPrimitives";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import {
  MASTHEAD_NAV_ITEM_ACTIVE,
  MASTHEAD_NAV_ITEM_BASE,
  MASTHEAD_NAV_ITEM_IDLE,
  MASTHEAD_NAV_TRACK_CLASS,
  SiteMasthead,
} from "@/components/layout/SiteMasthead";
import { LEGAL_META } from "@/lib/legal";
import { STORAGE_KEYS, applySavedTheme } from "@/lib/storage";

export type LegalPageKey = "privacy" | "terms" | "support";

const LEGAL_NAV: Array<{
  key: LegalPageKey;
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: "privacy", href: "/privacy", label: "隱私權政策", icon: ShieldCheck },
  { key: "terms", href: "/terms", label: "服務條款與訂閱規範", icon: FileText },
  { key: "support", href: "/support", label: "支援與資料刪除", icon: HelpCircle },
];

export function LegalPageShell({
  activePage,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  activePage: LegalPageKey;
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const [isYin, setIsYin] = useState(false);

  useEffect(() => {
    setIsYin(applySavedTheme());
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, next ? "ink" : "paper");
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col relative">
      {/* Unified Song-Edition Brand Masthead */}
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-30"
        left={
          <Link href="/" className="flex items-center min-w-0 group" title="返回 GENSHU · 玄樞產品介紹">
            <BrandLockup size="md" variant="seal" interactive />
          </Link>
        }
        center={
          <nav aria-label="法務與支援文件導覽" className={`hidden md:flex ${MASTHEAD_NAV_TRACK_CLASS}`}>
            {LEGAL_NAV.map(({ key, href, label }) => {
              const active = key === activePage;
              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`${MASTHEAD_NAV_ITEM_BASE} ${
                    active ? MASTHEAD_NAV_ITEM_ACTIVE : MASTHEAD_NAV_ITEM_IDLE
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        }
        right={
          <>
            <Link
              href="/home"
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial btn-tactile text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>APP 首頁</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </>
        }
      />

      <main id="main-content" className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Print-only CIS v7.2 Official White-Ground Letterhead */}
        <div className="hidden print:flex items-center justify-between pb-4 border-b border-black/20">
          <BrandLockup size="md" variant="white" />
          <div className="text-right text-[length:var(--type-meta)] font-mono text-black/70">
            <div>{eyebrow}</div>
            <div>生效日期：{LEGAL_META.effectiveDate}</div>
          </div>
        </div>
        {/* Back link & Legal Sub-Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回產品介紹</span>
          </Link>

          <nav aria-label="法務與支援文件導覽" className="flex flex-wrap items-center gap-1.5">
            {LEGAL_NAV.map(({ key, href, label, icon: Icon }) => {
              const active = key === activePage;
              return (
                <Link
                  key={key}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors touch-manipulation btn-tactile ${
                    active
                      ? "btn-imperial"
                      : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Archival Title Masthead */}
        <section className="relative antique-frame archival-corner-frame rounded-2xl p-5 sm:p-8 space-y-3 overflow-hidden">
          <div className="song-hero-glaze" aria-hidden="true" />
          <SongCornerMarks size="md" />
          <div
            className="hidden sm:flex items-center justify-center absolute top-6 right-6 pointer-events-none select-none song-folio-watermark"
            aria-hidden="true"
          >
            <span className="inline-flex items-center justify-center rounded-full p-1.5 border border-[var(--accent-gold)]/25">
              <BrandEmblem size={42} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/40" />
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:pr-12">
            <div className="inline-flex items-center gap-2 text-[length:var(--type-meta)] font-display-latin font-semibold tracking-[0.16em] uppercase tone-gold">
              <span className="w-3.5 h-[1.5px] bg-[var(--accent-brand)]/75 shrink-0" aria-hidden="true" />
              <span className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/85 shrink-0" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <SongHankoStamp label="服務規章" tone="celadon" />
          </div>
          <h1 className="font-serif-editorial text-2xl sm:text-[34px] font-bold tracking-[0.03em] leading-[1.28] text-[var(--text-main)]">
            {title}
          </h1>
          <p className="text-[13.5px] sm:text-sm text-[var(--text-secondary)] leading-[1.8] max-w-[62ch]">
            {subtitle}
          </p>
          <div className="pt-3 border-t border-[var(--border-subtle)]/80 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[length:var(--type-meta)] font-mono tabular-nums text-[var(--text-muted)]">
            <span>生效日期：{LEGAL_META.effectiveDate}</span>
            <span>最後更新：{LEGAL_META.lastUpdated}</span>
            <span>適用平台：Web / PWA / iOS / Android</span>
          </div>
        </section>

        {/* Body Content */}
        <article className="space-y-6 text-[13.5px] sm:text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
          {children}
        </article>
      </main>

      {/* Clean Store-Compliant Footer */}
      <footer className="py-7 mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-5">
          <SongColophonRule compact />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2.5 flex-wrap">
            <BrandLockup size="sm" variant="seal" />
            <span className="opacity-40">·</span>
            <span>{LEGAL_META.operatorName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              產品介紹
            </Link>
            <Link href="/home" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              APP 首頁
            </Link>
            <Link href="/trust" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              信任與方法
            </Link>
            <Link href="/brand" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              品牌介紹
            </Link>
            <span className="opacity-30 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/privacy" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              隱私權政策
            </Link>
            <Link href="/terms" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              服務條款
            </Link>
            <Link href="/support" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              支援與資料刪除
            </Link>
            <a href={`mailto:${LEGAL_META.supportEmail}`} className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-mono">
              {LEGAL_META.supportEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
