"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BrandEmblem,
  BrandLockup,
  CelestialArchivalBackdrop,
  SongColophonRule,
} from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { SiteMasthead } from "@/components/layout/SiteMasthead";
import { BRAND_IDENTITY } from "@/lib/brand";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { applySavedTheme, writeThemeMode } from "@/lib/storage";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const BRAND_SECTIONS = [
  { id: "etymology", label: "起源", fullLabel: "命名起源" },
  { id: "story", label: "故事", fullLabel: "品牌故事" },
  { id: "philosophy", label: "觀點", fullLabel: "命理觀點" },
  { id: "vows", label: "原則", fullLabel: "五大原則" },
  { id: "how-it-helps", label: "用途", fullLabel: "實際用途" },
  { id: "companions", label: "靈獸", fullLabel: "書房靈獸" },
  { id: "cis", label: "識別", fullLabel: "視覺識別" },
  { id: "faq", label: "問答", fullLabel: "常見問答" },
] as const;

type BrandSectionId = (typeof BRAND_SECTIONS)[number]["id"];


const VI_ASSET_GROUPS = [
  {
    title: "標誌鎖定",
    items: [
      { label: "英主中輔 · 青瓷底", src: "/brand/vi/logo/lockup/genshu-lockup-en-primary-celadon.svg" },
      { label: "英主中輔 · 白底", src: "/brand/vi/logo/lockup/genshu-lockup-en-primary-white.svg" },
      { label: "英主中輔 · 黑底鎏金", src: "/brand/vi/logo/lockup/genshu-lockup-en-primary-obsidian.svg" },
      { label: "圓相圖標 · 青瓷底", src: "/brand/vi/logo/mark/genshu-mark-standard-celadon.svg" },
    ],
  },
  {
    title: "圖紋與紋理",
    items: [
      { label: "圓相星軌紋", src: "/brand/vi/pattern/pattern-enso-orbit-sheet-celadon.svg" },
      { label: "星軌紋 · 黑底", src: "/brand/vi/pattern/pattern-star-track-obsidian.svg" },
      { label: "宋版格紋 · 宣白", src: "/brand/vi/pattern/pattern-song-lattice-white.svg" },
      { label: "黑底鎏金紋理", src: "/brand/vi/pattern/texture-obsidian-foil-1920x1080.svg" },
    ],
  },
  {
    title: "子品牌",
    items: [
      { label: "GENSHU · TAROT", src: "/brand/vi/subbrand/tarot/genshu-tarot-lockup-horizontal-ground.svg" },
      { label: "GENSHU · BAZI 八字", src: "/brand/vi/subbrand/bazi/genshu-bazi-lockup-horizontal-ground.svg" },
      { label: "GENSHU · ZIWEI 紫微", src: "/brand/vi/subbrand/ziwei/genshu-ziwei-lockup-horizontal-ground.svg" },
      { label: "塔羅圖標", src: "/brand/vi/subbrand/tarot/genshu-tarot-mark-ground.svg" },
    ],
  },
  {
    title: "社群版型",
    items: [
      { label: "貼文 · 去繁存真", src: "/brand/vi/social/ig-post-celadon-quote-1080x1350.svg" },
      { label: "分享印卡 · 青瓷底", src: "/brand/vi/social/share-card-v2-celadon-1080x1350.svg" },
      { label: "限時動態 · 黑底", src: "/brand/vi/social/ig-story-obsidian-1080x1920.svg" },
      { label: "日課貼文", src: "/brand/vi/social/ig-post-daily-1080x1350.svg" },
    ],
  },
] as const;

const MASCOT_IDS: MascotId[] = ["xuanhu", "shuhe", "yaoni"];


export function BrandPageClient() {
  const [isYin, setIsYin] = useState(false);
  const [activeSection, setActiveSection] = useState<BrandSectionId>("etymology");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTaId, setActiveTaId] = useState<(typeof BRAND_IDENTITY.taFaqGroups)[number]["id"]>("career");
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [openFaqKey, setOpenFaqKey] = useState<string | null>("career-0");

  const activeTaGroup =
    BRAND_IDENTITY.taFaqGroups.find((g) => g.id === activeTaId) ?? BRAND_IDENTITY.taFaqGroups[0];
  const visibleFaqEntries = showAllFaqs
    ? BRAND_IDENTITY.taFaqGroups.flatMap((group) =>
        group.faqs.map((faq, idx) => ({
          key: `${group.id}-${idx}`,
          groupLabel: group.shortLabel,
          ...faq,
        }))
      )
    : activeTaGroup.faqs.map((faq, idx) => ({
        key: `${activeTaGroup.id}-${idx}`,
        groupLabel: activeTaGroup.shortLabel,
        ...faq,
      }));

  useEffect(() => {
    setIsYin(applySavedTheme());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 140;
      let current: BrandSectionId = "etymology";
      for (const sec of BRAND_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= y) current = sec.id;
      }
      setActiveSection(current);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    writeThemeMode(next ? "ink" : "paper");
  };

  return (
    <div id="top" className="min-h-[100dvh] flex flex-col relative bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* 1. Unified Song-Edition Brand Masthead */}
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-40"
        left={
          <>
            <Link href="/" className="flex items-center shrink-0 group">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>
            <span
              aria-hidden="true"
              className="hidden xl:inline-block h-3.5 w-px bg-[var(--border-strong)]/70"
            />
            <span className="hidden xl:inline-flex items-center text-[11.5px] font-serif-editorial tracking-[0.22em] text-[var(--text-muted)] whitespace-nowrap">
              品牌誌
            </span>
          </>
        }
        center={
          <nav
            aria-label="品牌介紹章節導覽"
            className="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0"
          >
            {BRAND_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  title={sec.fullLabel}
                  aria-label={sec.fullLabel}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-2.5 py-2 text-[12.5px] font-serif-editorial tracking-[0.14em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "tone-brand font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] font-medium"
                  }`}
                >
                  <span>{sec.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-2.5 right-2.5 bottom-0.5 h-[1.5px] transition-opacity ${
                      isActive
                        ? "opacity-100 bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent"
                        : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        }
        right={
          <>
            <Link
              href="/"
              className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 rounded-[3px] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)]/80 transition-colors btn-tactile whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span>產品介紹</span>
            </Link>
            <Link
              href="/home"
              aria-label="前往 APP 首頁"
              title="前往 APP 首頁"
              className="inline-flex min-h-[40px] sm:min-h-[36px] items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-[3px] text-xs font-semibold btn-imperial btn-tactile whitespace-nowrap touch-manipulation"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">APP</span>
              <span className="hidden sm:inline">APP 首頁</span>
            </Link>
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </>
        }
        bottom={
          <div className="h-[1.5px] w-full bg-transparent overflow-hidden" aria-hidden="true">
            <div
              style={{ width: `${scrollProgress}%` }}
              className="h-full bg-gradient-to-r from-[var(--accent-brand)] via-[var(--accent-gold)] to-[var(--accent-cinnabar)] transition-[width] duration-150 ease-out"
            />
          </div>
        }
      />

      <main className="flex-1">
        {/* 2. Brand Manifesto Hero — Song-Edition Archival Monograph */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]/80 py-16 sm:py-24 lg:py-28">
          <CelestialArchivalBackdrop motif="sumi" className="opacity-35" />

          {/* Delicate Armillary Meridian Watermark (theme-adaptive, zero visual noise) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 640"
            fill="none"
            className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[620px] h-[480px] sm:h-[620px] text-[var(--accent-gold)] opacity-[0.16]"
          >
            <circle cx="320" cy="320" r="290" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 7" />
            <circle cx="320" cy="320" r="228" stroke="currentColor" strokeWidth="0.65" />
            <circle cx="320" cy="320" r="164" stroke="currentColor" strokeWidth="0.55" strokeDasharray="2 6" />
            <line x1="320" y1="16" x2="320" y2="624" stroke="currentColor" strokeWidth="0.5" />
            <line x1="16" y1="320" x2="624" y2="320" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="320" cy="92" r="2.5" fill="currentColor" />
            <circle cx="320" cy="548" r="2.5" fill="currentColor" />
            <circle cx="92" cy="320" r="2.5" fill="currentColor" />
            <circle cx="548" cy="320" r="2.5" fill="currentColor" />
          </svg>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-8">
            {/* Architectural Song-Folio Corner Registration Marks */}
            <div className="relative px-2 py-4 sm:px-10 sm:py-8">
              <span aria-hidden="true" className="hidden sm:block pointer-events-none absolute top-0 left-0 w-5 h-5 border-t border-l border-[var(--accent-gold)]/55" />
              <span aria-hidden="true" className="hidden sm:block pointer-events-none absolute top-0 right-0 w-5 h-5 border-t border-r border-[var(--accent-gold)]/55" />
              <span aria-hidden="true" className="hidden sm:block pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[var(--accent-gold)]/55" />
              <span aria-hidden="true" className="hidden sm:block pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[var(--accent-gold)]/55" />

              {/* Quiet Vertical Monograph Marginalia (Desktop Only) */}
              <div
                aria-hidden="true"
                style={{ writingMode: "vertical-rl" }}
                className="hidden lg:flex items-center gap-3 pointer-events-none select-none absolute left-2 top-1/2 -translate-y-1/2 text-[11.5px] font-serif-editorial tracking-[0.38em] text-[var(--text-muted)]/65"
              >
                <span>卷首</span>
                <span className="w-px h-6 bg-[var(--accent-gold)]/45" />
                <span>品牌誌</span>
              </div>
              <div
                aria-hidden="true"
                style={{ writingMode: "vertical-rl" }}
                className="hidden lg:flex items-center gap-3 pointer-events-none select-none absolute right-2 top-1/2 -translate-y-1/2 text-[11.5px] font-mono tracking-[0.26em] uppercase text-[var(--text-muted)]/55"
              >
                <span>FOLIO I</span>
                <span className="w-px h-6 bg-[var(--accent-gold)]/45" />
                <span>GENSHU</span>
              </div>

              <div className="text-center space-y-7 sm:space-y-9">
                {/* Ceremonial Brand Seal Crest + Archival Hairline Colophon (Replaces SaaS Pill) */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative inline-flex items-center justify-center p-2 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--bg-page)]/65">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-full border border-[var(--border-subtle)]/70"
                    />
                    <BrandEmblem size={40} variant="seal" className="rounded-full" />
                  </div>

                  <div className="inline-flex items-center justify-center gap-3 sm:gap-4 max-w-full">
                    <span
                      aria-hidden="true"
                      className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent to-[var(--accent-gold)]/65"
                    />
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-gold)]/80 shrink-0"
                    />
                    <span className="text-[11.5px] sm:text-xs font-mono tracking-[0.26em] uppercase tone-gold font-semibold">
                      ABOUT · {BRAND_IDENTITY.fullName}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rotate-45 bg-[var(--accent-gold)]/80 shrink-0"
                    />
                    <span
                      aria-hidden="true"
                      className="h-px w-8 sm:w-16 bg-gradient-to-l from-transparent to-[var(--accent-gold)]/65"
                    />
                  </div>
                </div>

                {/* Editorial Display Headline & Poetic Lead */}
                <div className="space-y-5">
                  <h1 className="font-serif-editorial text-3xl sm:text-[46px] lg:text-[52px] font-semibold tracking-[0.06em] leading-[1.28] text-[var(--text-main)] text-balance max-w-3xl mx-auto">
                    {BRAND_IDENTITY.brandStory.headline}
                  </h1>
                  <p className="editorial-prose text-sm sm:text-[15.5px] leading-[1.95] text-[var(--text-secondary)] max-w-xl mx-auto">
                    {BRAND_IDENTITY.brandStory.subheadline}
                  </p>
                </div>

                {/* Calligraphic Inscription Motto with Vermilion Seal Chop */}
                <figure className="flex flex-col items-center gap-3.5 pt-1">
                  <span
                    aria-hidden="true"
                    className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent"
                  />
                  <blockquote className="inline-flex items-center justify-center gap-2.5 flex-wrap px-2 py-0 border-l-0 bg-transparent text-sm sm:text-[17px] font-serif-editorial tracking-[0.18em] text-[var(--text-main)]">
                    <span>「{BRAND_IDENTITY.cisMotto}」</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-5 h-5 rounded-[3px] border border-[var(--accent-cinnabar)]/55 text-[11.5px] leading-none font-serif-editorial tone-cinnabar select-none"
                    >
                      樞
                    </span>
                  </blockquote>
                  <span
                    aria-hidden="true"
                    className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent"
                  />
                </figure>

                {/* Gallery-Proportioned Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                  <Link
                    href="/onboarding"
                    className="btn-imperial btn-tactile px-7 py-3 rounded-[4px] text-xs sm:text-sm font-semibold tracking-[0.06em] inline-flex items-center gap-2 touch-manipulation"
                  >
                    <Home className="w-4 h-4" />
                    <span>開始排盤</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/"
                    className="btn-secondary btn-tactile px-6 py-3 rounded-[4px] text-xs sm:text-sm font-semibold tracking-[0.06em] inline-flex items-center gap-2 touch-manipulation"
                  >
                    <Layers className="w-4 h-4 tone-gold" />
                    <span>瀏覽產品介紹</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Section 01: Brand Etymology (GENSHU · 玄 · 樞) */}
        <section id="etymology" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow-editorial">
                01 · {BRAND_IDENTITY.brandEtymology.eyebrow}
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                {BRAND_IDENTITY.brandEtymology.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
              {BRAND_IDENTITY.brandEtymology.lead}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {BRAND_IDENTITY.brandEtymology.items.map((item, idx) => (
              <article
                key={item.glyph}
                className={`relative overflow-hidden py-8 sm:py-10 flex flex-col justify-between gap-5 ${
                  idx === 0 ? "md:pr-9" : idx === 1 ? "md:px-9" : "md:pl-9"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -right-1 top-3 font-serif-editorial text-7xl sm:text-8xl font-semibold text-[var(--accent-gold)] opacity-[0.07] leading-none"
                >
                  {item.glyph === "GENSHU" ? "書" : item.glyph}
                </span>
                <div className="relative space-y-3.5">
                  <div className="flex items-baseline justify-between gap-2 pb-1">
                    <span
                      className={
                        item.glyph === "GENSHU"
                          ? "font-display-latin text-2xl sm:text-[28px] font-semibold tracking-[0.18em]"
                          : "font-serif-editorial text-4xl sm:text-5xl font-semibold leading-none"
                      }
                    >
                      {item.glyph}
                    </span>
                    <span className="text-[11.5px] font-mono tracking-[0.14em] tone-gold font-semibold">
                      {item.roman}
                    </span>
                  </div>
                  <div className="pl-3 border-l-2 border-[var(--accent-gold)]/55 text-xs font-semibold tone-brand leading-relaxed">
                    {item.source}
                  </div>
                  <p className="text-xs sm:text-[14px] leading-[1.92] text-[var(--text-secondary)]">
                    {item.meaning}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs font-serif-editorial tracking-[0.2em] text-[var(--text-muted)]">
            <span>以玄觀心</span>
            <span aria-hidden="true" className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/70" />
            <span>以樞定軸</span>
            <span aria-hidden="true" className="w-1 h-1 rotate-45 bg-[var(--accent-gold)]/70" />
            <span>以書載道</span>
          </div>
        </section>

        {/* 4. Section 02: Brand Story & Dual Mirror Pillars */}
        <section id="story" className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <div className="eyebrow-editorial">
                    02 · 品牌故事
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-[1.3]">
                    {BRAND_IDENTITY.manifestoLead}
                  </h2>
                </div>
                <div className="space-y-4 text-[14.5px] sm:text-[15.5px] leading-[1.98] tracking-[0.015em] text-[var(--text-secondary)] max-w-[60ch]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  <p className="pt-2 pl-4 border-l-2 border-[var(--accent-brand)]/60 font-serif-editorial text-[var(--text-main)] leading-[1.95]">
                    {BRAND_IDENTITY.manifestoBody}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <figure className="rounded-[3px] overflow-hidden border border-[var(--border-subtle)] surface-card">
                  <Image src="/brand/vi/pattern/pattern-enso-orbit-sheet-celadon.svg" alt="圓相星軌圖紋展品" width={800} height={600} className="w-full aspect-[4/3] object-cover" />
                  <figcaption className="px-4 py-2.5 border-t border-[var(--border-subtle)]/80 flex items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)]">
                    <span className="font-mono tracking-[0.14em] tone-gold font-semibold">PLATE I</span>
                    <span className="font-serif-editorial tracking-[0.06em]">圓相星軌紋 · 東西雙鏡</span>
                  </figcaption>
                </figure>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BRAND_IDENTITY.pillars.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="rounded-[3px] p-4 surface-card border border-[var(--border-subtle)] space-y-1.5"
                    >
                      <div className="text-xs font-mono font-semibold tone-gold">
                        {pillar.code}
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-main)] leading-snug">
                        {pillar.title}
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                        {pillar.evidence}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <details className="exhibit-fold mt-10"><summary>展品註解 · 創辦人手記與演進三章</summary>
{/* Founder's Study Note */}
            <div className="mt-12 relative surface-card rounded-[3px] p-6 sm:p-8 border border-[var(--border-subtle)] overflow-hidden">
              <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t border-l border-[var(--accent-gold)]/55" />
              <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t border-r border-[var(--accent-gold)]/55" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[var(--accent-gold)]/55" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[var(--accent-gold)]/55" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="text-[11.5px] font-mono tracking-[0.18em] uppercase tone-gold font-semibold">
                    {BRAND_IDENTITY.founderLetter.eyebrow}
                  </div>
                  <h3 className="font-serif-editorial text-lg sm:text-xl font-semibold text-[var(--text-main)] leading-snug">
                    {BRAND_IDENTITY.founderLetter.title}
                  </h3>
                </div>
                <div className="lg:col-span-8 space-y-4 lg:border-l lg:border-[var(--border-subtle)]/80 lg:pl-7">
                  {BRAND_IDENTITY.founderLetter.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-xs sm:text-[14.5px] leading-[1.95] text-[var(--text-secondary)]">
                      {p}
                    </p>
                  ))}
                  <div className="pt-2 flex items-center justify-end gap-2.5">
                    <span className="text-xs font-serif-editorial tracking-[0.16em] text-[var(--text-muted)]">
                      {BRAND_IDENTITY.founderLetter.signature}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-5 h-5 rounded-[3px] border border-[var(--accent-cinnabar)]/55 text-[11.5px] leading-none font-serif-editorial tone-cinnabar select-none"
                    >
                      {BRAND_IDENTITY.founderLetter.sealChar}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Three-Act Brand Chronicle */}
            <div className="mt-14 pt-12 border-t border-[var(--border-subtle)]/85 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <div className="text-[11.5px] font-mono tracking-[0.2em] uppercase tone-gold font-semibold">
                    CHRONICLE · 品牌演進三章
                  </div>
                  <h3 className="font-serif-editorial text-lg sm:text-xl font-semibold text-[var(--text-main)]">
                    從一張安靜的書桌，走到隨你呼吸的當代命理書房
                  </h3>
                </div>
                <span className="text-xs text-[var(--text-muted)]">
                  每一步更新，都回到「準確、溫潤、無壓力」三個起點
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {BRAND_IDENTITY.brandChronicle.map((act) => (
                  <article
                    key={act.numeral}
                    className="surface-card rounded-[3px] p-5 sm:p-6 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[var(--accent-gold)]/45 font-serif-editorial text-sm font-semibold tone-gold">
                          {act.numeral}
                        </span>
                        <span className="text-[11.5px] font-mono tracking-[0.12em] text-[var(--text-muted)]">
                          {act.en}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[11.5px] font-semibold tone-brand tracking-[0.06em]">
                          {act.phase}
                        </div>
                        <h4 className="font-serif-editorial text-base font-semibold text-[var(--text-main)] leading-snug">
                          {act.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                        {act.narrative}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[var(--border-subtle)]/70 text-[11.5px] text-[var(--text-muted)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                      <span>{act.milestone}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
</details>
          </div>
        </section>

        {/* 5. Section 03: Metaphysics Perspectives & Seven Pillars of Destiny */}
        <section id="philosophy" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11.5px] font-mono tracking-[0.2em] uppercase tone-gold font-semibold">
                03 · {BRAND_IDENTITY.coreMetaphor.label}
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                {BRAND_IDENTITY.coreMetaphor.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
              {BRAND_IDENTITY.coreMetaphor.description}
            </p>
          </div>

          <details className="exhibit-fold mt-10"><summary>展品註解 · 三種視角與七階</summary>
{/* 3 Core Editorial Perspectives — Clean Hairline Dividers */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {BRAND_IDENTITY.philosophyPerspectives.map((item, idx) => (
              <article
                key={item.code}
                className={`py-7 sm:py-8 space-y-3 ${
                  idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11.5px] font-mono tracking-[0.14em] tone-gold font-semibold">
                    {item.code}
                  </span>
                  <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                    {item.en}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-base sm:text-[17px] font-semibold text-[var(--text-main)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          {/* Classical Seven Pillars of Destiny */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="font-serif-editorial text-base sm:text-lg font-semibold text-[var(--text-main)]">
                「一命二運三風水，四積陰德五讀書，六名七相」
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                看清先天格局與後天自主的分層，把力氣放在真正能掌握的地方
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {BRAND_IDENTITY.sevenPillarsOfDestiny.map((stage) => (
                <div
                  key={stage.label}
                  className="relative overflow-hidden surface-elevated rounded-[3px] p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-3 top-2 font-serif-editorial text-5xl font-semibold text-[var(--accent-gold)] opacity-[0.08] leading-none"
                  >
                    {stage.order}
                  </span>
                  <div className="relative space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial text-lg font-semibold tone-cinnabar">
                        {stage.label}
                      </span>
                      <span
                        className={`text-[11.5px] px-2 py-0.5 rounded-md font-semibold ${
                          stage.tier === "先天主軸"
                            ? "pill-cinnabar"
                            : stage.tier === "後天調適"
                            ? "pill-gold"
                            : "pill-jade"
                        }`}
                      >
                        {stage.tier}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-main)]">{stage.role}</div>
                    <p className="text-xs leading-[1.82] text-[var(--text-secondary)]">
                      {stage.meaning}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-[var(--border-subtle)]/70 text-[11.5px] text-[var(--text-muted)]">
                    {stage.genshuMapping}
                  </div>
                </div>
              ))}

              {/* 8th Slot: Editorial Synthesis Plaque */}
              <div className="relative surface-card rounded-[3px] p-5 border border-[var(--accent-gold)]/45 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="text-[11.5px] font-mono tracking-[0.16em] uppercase tone-gold font-semibold">
                    SYNTHESIS · 總綱
                  </div>
                  <h4 className="font-serif-editorial text-base font-semibold text-[var(--text-main)] leading-snug">
                    先天給出座標，後天由你掌舵
                  </h4>
                  <p className="text-xs leading-[1.82] text-[var(--text-secondary)]">
                    七階之中，真正握在自己手上的修身與環境調適占了絕大多數。看懂命與運，是為了讓每一步走得更從容篤定。
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[var(--border-subtle)]/70 flex items-center justify-between text-[11.5px] font-serif-editorial tone-brand font-semibold">
                  <span>一陽一陰・去繁存真</span>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-[3px] border border-[var(--accent-cinnabar)]/55 tone-cinnabar">
                    樞
                  </span>
                </div>
              </div>
            </div>
          </div>
</details>
        </section>

        {/* 6. Section 04: Five Brand Principles & Privacy Standards */}
        <section id="vows" className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="eyebrow-editorial">
                  04 · 五大原則
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                  我們如何對待你的命盤與信任
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                從天文計算、典籍詮釋到隱私保存，這五項原則貫穿玄樞的每一個頁面。
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 cols: Spacious Hairline Editorial Vow Ledger */}
              <div className="lg:col-span-7 border-y border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
                {BRAND_IDENTITY.brandVows.map((vow) => (
                  <article key={vow.code} className="py-5 sm:py-6 flex items-start gap-4 sm:gap-5">
                    <span className="text-xs font-mono font-semibold tone-gold pt-1 shrink-0 w-7">
                      {vow.code}
                    </span>
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-main)]">
                          {vow.title}
                        </h3>
                        <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                          {vow.en}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                        {vow.promise}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Right 5 cols: Privacy & Ethics Charter Plaque */}
              <div className="lg:col-span-5 surface-card rounded-[3px] p-6 sm:p-7 border border-[var(--border-subtle)] space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]/80">
                  <div className="flex items-center gap-2 font-serif-editorial font-semibold text-base">
                    <ShieldCheck className="w-4 h-4 tone-jade" />
                    <span>書房三項基本準則</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-5 h-5 rounded-[3px] border border-[var(--accent-cinnabar)]/55 text-[11.5px] leading-none font-serif-editorial tone-cinnabar select-none"
                  >
                    約
                  </span>
                </div>
                <div className="space-y-3.5">
                  {BRAND_IDENTITY.commercialStandards.map((std, i) => (
                    <div
                      key={i}
                      className="surface-elevated rounded-[3px] p-4 text-xs sm:text-[13px] leading-[1.88] text-[var(--text-secondary)] border border-[var(--border-subtle)]/70 flex items-start gap-3"
                    >
                      <span className="text-[11.5px] font-mono font-semibold tone-jade pt-0.5 shrink-0">
                        0{i + 1}
                      </span>
                      <span>{std}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Section 05: Real-Life Scenarios & How East × West Systems Help */}
        <section id="how-it-helps" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11.5px] font-mono tracking-[0.2em] uppercase tone-gold font-semibold">
                05 · 實際用途
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                什麼時候打開玄樞，最能幫上你的忙？
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md leading-[1.85]">
              從生涯轉折到日常決策，都有對應工具。
            </p>
          </div>

          <details className="exhibit-fold mt-10"><summary>展品註解 · 日常情境與東西分工</summary>
{/* 5 Everyday Moments — Rhythmic 2+3 Editorial Bento */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {BRAND_IDENTITY.lifestyleMoments.map((moment, idx) => (
              <div
                key={moment.id}
                className={`surface-card rounded-[3px] p-6 border border-[var(--border-subtle)] space-y-3 ${
                  idx < 2 ? "md:col-span-3" : "md:col-span-2"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold tone-brand">0{idx + 1}</span>
                  <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                    {moment.english}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-main)] leading-snug">
                  {moment.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                  {moment.description}
                </p>
              </div>
            ))}
          </div>

          {/* Concrete East vs West Division of Insight with Direct Studio Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="surface-card rounded-[3px] p-6 sm:p-7 border border-[var(--border-subtle)] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs font-mono font-semibold tone-cinnabar tracking-[0.14em]">
                  東方五脈・看外在時機與格局
                </div>
                <p className="text-xs sm:text-[13.5px] leading-[1.92] text-[var(--text-secondary)]">
                  看環境與時機：今年進或守、空間怎麼調整、眼前事該進該退。
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]/75">
                {[
                  { label: "子平八字", href: "/bazi" },
                  { label: "紫微斗數", href: "/ziwei" },
                  { label: "易經梅花", href: "/iching" },
                  { label: "奇門・六壬（工具館）", href: "/tools" },
                  { label: "京房六爻", href: "/liuyao" },
                ].map((m) => (
                  <Link
                    key={m.href}
                    href={m.href}
                    className="text-[11.5px] px-2.5 py-1 rounded-[4px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-cinnabar)]/60 text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
                  >
                    {m.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-[3px] p-6 sm:p-7 border border-[var(--border-subtle)] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs font-mono font-semibold tone-brand tracking-[0.14em]">
                  西方五脈・看內在動機與節奏
                </div>
                <p className="text-xs sm:text-[13.5px] leading-[1.92] text-[var(--text-secondary)]">
                  看內心與步調：耗神點、安全感、決策時該聽直覺還是等沉澱。
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]/75">
                {[
                  { label: "西洋星盤", href: "/natal" },
                  { label: "人類圖", href: "/humandesign" },
                  { label: "卡巴拉", href: "/kabbalah" },
                  { label: "獨立塔羅", href: "/tarot-app" },
                  { label: "盧恩靈數", href: "/runes" },
                ].map((m) => (
                  <Link
                    key={m.href}
                    href={m.href}
                    className="text-[11.5px] px-2.5 py-1 rounded-[4px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
                  >
                    {m.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
</details>
        </section>

        {/* 8. Section 06: Bookroom Mascot Trio & Target Audiences */}
        <section id="companions" className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="eyebrow-editorial">
                    06 · 書房三靈獸
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                    看盤之外，三位陪你過日子的書房夥伴
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                  三位書房夥伴，陪你把命盤讀得輕鬆一點。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MASCOT_IDS.map((id) => {
                  const m = GENSHU_MASCOT_TRIO[id];
                  return (
                    <div
                      key={m.id}
                      className="surface-card rounded-[3px] p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-[3px] surface-elevated border border-[var(--border-subtle)] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                          <img
                            src={m.avatarSrc}
                            alt={`${m.nameZh}（${m.species}）`}
                            className="w-full h-full object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-main)]">
                              {m.nameZh}
                            </h3>
                            <span className="text-[11.5px] font-mono uppercase tone-gold font-semibold">
                              {m.nameEn}
                            </span>
                          </div>
                          <div className="text-[11.5px] font-semibold tone-brand">{m.epithet}</div>
                          <div className="text-[11.5px] text-[var(--text-muted)]">{m.species}</div>
                        </div>
                      </div>
                      <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]/70">
                        <div className="text-[11.5px] font-medium tone-gold">
                          氣質底色：{m.archetypeTag}
                        </div>
                        <p className="text-xs leading-[1.85] text-[var(--text-secondary)]">
                          守護領域：{m.domain}
                        </p>
                        <blockquote className="pl-3 border-l-2 border-[var(--accent-gold)]/50 text-xs font-serif-editorial leading-[1.8] text-[var(--text-main)]">
                          「{m.signatureMotto}」
                        </blockquote>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <details className="exhibit-fold mt-10"><summary>展品註解 · 誰適合使用</summary>
{/* Target Audiences */}
            <div className="space-y-5">
              <div className="text-[11.5px] font-mono tracking-[0.2em] uppercase text-[var(--text-muted)]">
                誰適合使用玄樞
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.targetAudiences.map((aud) => (
                  <div
                    key={aud.id}
                    className="surface-card rounded-[3px] p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-[11.5px] font-mono tracking-[0.14em] uppercase tone-gold">
                        {aud.english}
                      </div>
                      <h3 className="text-base font-semibold text-[var(--text-main)]">{aud.label}</h3>
                      <p className="text-xs sm:text-[13px] leading-[1.85] text-[var(--text-secondary)]">
                        {aud.promise}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-[var(--border-subtle)]/80">
                      {aud.primaryModules.map((mod) => (
                        <span
                          key={mod}
                          className="text-xs px-2.5 py-0.5 rounded-full tag-neutral"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

</details>
            {/* 9. Section 07: Visual Identity, Song-Kiln Palette & Brand Sanctuaries (#cis) */}
            <div id="cis" className="scroll-mt-24 pt-6 border-t border-[var(--border-subtle)]/80 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[11.5px] font-mono tracking-[0.2em] uppercase tone-gold font-semibold">
                    07 · 視覺識別與宋瓷美學
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                    {BRAND_IDENTITY.aestheticCharter.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                  {BRAND_IDENTITY.aestheticCharter.subtitle}
                </p>
              </div>

              {/* Emblem Anatomy + Interactive Yang/Yin Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-5 surface-card rounded-[3px] p-6 sm:p-7 border border-[var(--border-subtle)] flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11.5px] font-mono tracking-[0.16em] uppercase tone-gold font-semibold">
                      EMBLEM · 品牌徽印解構
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleTheme}
                      className="px-3 py-1 rounded-full text-[11.5px] font-semibold surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer touch-manipulation"
                    >
                      體驗{isYin ? "陽・素宣" : "陰・墨硯"}
                    </button>
                  </div>

                  <div className="py-4 flex flex-col items-center justify-center gap-4 text-center">
                    <div className="relative p-3 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-page)]/80">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[var(--border-strong)]/60"
                      />
                      <BrandEmblem size={68} variant="seal" className="rounded-full" />
                    </div>
                    <div className="space-y-1">
                      <div className="font-display-latin text-base font-semibold tracking-[0.22em] text-[var(--text-main)]">
                        GENSHU · 玄樞
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        刀筆圓相 × 太極陰陽 × 宋窯天青印
                      </div>
                    </div>
                  </div>

                  <p className="text-xs leading-[1.85] text-[var(--text-secondary)] pt-3 border-t border-[var(--border-subtle)]/70">
                    外環取宋代書畫「一筆圓相」，象徵在變動裡仍能圓融自守；內核融合陰陽太極的呼吸弧線，提醒順境與逆境本是一體兩面，懂得以靜制動，心就能穩在樞軸之上。
                  </p>
                </div>

                {/* Song-Kiln 6 Pigment Specimens */}
                <div className="lg:col-span-7 surface-card rounded-[3px] p-6 sm:p-7 border border-[var(--border-subtle)] flex flex-col justify-between gap-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <span className="text-[11.5px] font-mono tracking-[0.16em] uppercase tone-brand font-semibold">
                      PALETTE · 宋瓷六韻
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      零高飽和螢光色・全站純平面零陰影
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {BRAND_IDENTITY.kilnColorSpecimens.map((swatch) => (
                      <div
                        key={swatch.nameEn}
                        className="rounded-[3px] overflow-hidden border border-[var(--border-subtle)] surface-elevated flex flex-col"
                      >
                        <div
                          className="h-14 px-3 py-2 flex items-end border-b border-[var(--border-subtle)]/60"
                          // Swatch label ink follows the official grounds, not ad-hoc hex
                          style={{ backgroundColor: swatch.hex, color: swatch.isDarkSwatch ? "var(--ground-celadon-ink)" : "var(--text-main)" }}
                        >
                          <span className="font-serif-editorial text-xs font-semibold tracking-[0.08em]">
                            {swatch.nameZh}
                          </span>
                        </div>
                        <div className="p-3 space-y-1 flex-1">
                          <div className="text-[11.5px] font-semibold text-[var(--text-main)]">
                            {swatch.kilnOrigin}
                          </div>
                          <p className="text-[11.5px] leading-[1.65] text-[var(--text-muted)]">
                            {swatch.usage}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Three Aesthetic Charter Principles */}
              <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
                {BRAND_IDENTITY.aestheticCharter.principles.map((pr, idx) => (
                  <article
                    key={pr.code}
                    className={`py-6 sm:py-7 space-y-2.5 ${
                      idx === 0 ? "md:pr-7" : idx === 1 ? "md:px-7" : "md:pl-7"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-mono tracking-[0.14em] tone-gold font-semibold">
                        {pr.code}
                      </span>
                      <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                        {pr.en}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-main)]">
                      {pr.title}
                    </h3>
                    <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                      {pr.detail}
                    </p>
                  </article>
                ))}
              </div>

              {/* Brand Ecosystem Sanctuaries */}
              <div className="space-y-4">
                <div className="text-[11.5px] font-mono tracking-[0.2em] uppercase text-[var(--text-muted)]">
                  玄樞書房雙館版圖
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BRAND_IDENTITY.brandSanctuaries.map((sanc) => (
                    <Link
                      key={sanc.id}
                      href={sanc.href}
                      className="group surface-card rounded-[3px] p-6 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-mono tracking-[0.14em] uppercase tone-gold font-semibold">
                            {sanc.badge}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--text-main)] transition-transform" />
                        </div>
                        <h3 className="font-serif-editorial text-lg font-semibold text-[var(--text-main)]">
                          {sanc.name}
                        </h3>
                        <div className="text-xs font-semibold tone-brand">
                          {sanc.tagline}
                        </div>
                        <p className="text-xs sm:text-[13.5px] leading-[1.85] text-[var(--text-secondary)]">
                          {sanc.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <details className="exhibit-fold mt-10"><summary>資產下載 · 向量母檔</summary>
{/* VI Asset Gallery + Downloads (public/brand/vi) */}
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <span className="text-[11.5px] font-mono tracking-[0.2em] uppercase tone-brand font-semibold">
                    VI ASSETS · 品牌資產下載
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    向量母檔，媒體與合作露出請直接取用，勿重打字標或改色
                  </span>
                </div>
                {VI_ASSET_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-3">
                    <h3 className="font-serif-editorial text-sm font-semibold tracking-[0.08em] text-[var(--text-main)]">
                      {group.title}
                    </h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {group.items.map((item) => (
                        <figure
                          key={item.src}
                          className="rounded-[3px] overflow-hidden border border-[var(--border-subtle)] surface-elevated flex flex-col"
                        >
                          <div className="aspect-[4/3] flex items-center justify-center overflow-hidden bg-[var(--bg-page)]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.src}
                              alt={item.label}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <figcaption className="flex items-center justify-between gap-2 p-3">
                            <span className="text-[11.5px] font-semibold text-[var(--text-main)] leading-snug">
                              {item.label}
                            </span>
                            <a
                              href={item.src}
                              download
                              className="shrink-0 text-[11.5px] font-semibold tone-brand hover:underline touch-manipulation py-1"
                            >
                              下載 SVG
                            </a>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
</details>
            </div>
            {/* 10. Section 08: TA-Segmented Scenarios & High-Intent FAQ Gallery (#faq) */}
            <div id="faq" className="scroll-mt-24 pt-8 border-t border-[var(--border-subtle)]/80 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="eyebrow-editorial">
                    08 · 受眾情境與常見問答
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                    依你此刻的生活情境，找到最直接的解答
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAllFaqs((prev) => !prev);
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer touch-manipulation ${
                      showAllFaqs
                        ? "btn-imperial border-transparent"
                        : "surface-card border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {showAllFaqs ? "返回分眾檢視" : "展開全部 16 題"}
                  </button>
                </div>
              </div>

              {/* 4-TA Selector Grid (Zero horizontal scroll, CIS v7.5 Song hairline cards) */}
              <div
                role="tablist"
                aria-label="依使用情境選擇常見問答"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              >
                {BRAND_IDENTITY.taFaqGroups.map((group) => {
                  const selected = !showAllFaqs && activeTaId === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setShowAllFaqs(false);
                        setActiveTaId(group.id);
                        setOpenFaqKey(`${group.id}-0`);
                      }}
                      className={`relative text-left rounded-[3px] p-4 sm:p-5 border transition-colors cursor-pointer touch-manipulation flex flex-col justify-between gap-2.5 ${
                        selected
                          ? "surface-elevated border-[var(--accent-gold)]/75"
                          : "surface-card border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-md border text-[11.5px] font-serif-editorial font-semibold ${
                            selected
                              ? "border-[var(--accent-gold)]/70 tone-gold"
                              : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {group.roman}
                        </span>
                        <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                          {group.faqs.length} 題
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <div className={`font-serif-editorial text-sm font-semibold leading-snug ${selected ? "tone-brand" : "text-[var(--text-main)]"}`}>
                          {group.shortLabel}
                        </div>
                        <div className="text-[11.5px] font-mono text-[var(--text-muted)] truncate">
                          {group.en}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-4 right-4 bottom-0 h-[2px] transition-opacity ${
                          selected
                            ? "opacity-100 bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent"
                            : "opacity-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active TA Scenario Spotlight Folio Card */}
              {!showAllFaqs && (
                <div className="relative surface-card rounded-[3px] p-6 sm:p-7 border border-[var(--border-subtle)] overflow-hidden">
                  <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t border-l border-[var(--accent-gold)]/60" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t border-r border-[var(--accent-gold)]/60" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[var(--accent-gold)]/60" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[var(--accent-gold)]/60" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-3">
                      <div className="inline-flex items-center gap-2 text-[11.5px] font-mono tracking-[0.16em] uppercase tone-gold font-semibold">
                        <span>SCENARIO {activeTaGroup.roman}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeTaGroup.label}</span>
                      </div>
                      <p className="font-serif-editorial text-base sm:text-lg font-semibold text-[var(--text-main)] leading-relaxed">
                        「{activeTaGroup.painPoint}」
                      </p>
                      <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                        {activeTaGroup.howGenshuHelps}
                      </p>
                    </div>

                    <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)]/80 lg:pl-6 space-y-3">
                      <div className="text-[11.5px] font-mono tracking-[0.16em] uppercase text-[var(--text-muted)] font-semibold">
                        推薦閱讀動線
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {activeTaGroup.recommendedPath.map((step, sIdx) => (
                          <React.Fragment key={step.href}>
                            <Link
                              href={step.href}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[3px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 text-xs font-semibold text-[var(--text-main)] transition-colors touch-manipulation"
                            >
                              <span className="text-[11.5px] font-mono tone-gold">0{sIdx + 1}</span>
                              <span>{step.label}</span>
                            </Link>
                            {sIdx < activeTaGroup.recommendedPath.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tailored TA FAQ Accordion */}
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {visibleFaqEntries.map((item) => {
                  const isOpen = openFaqKey === item.key;
                  return (
                    <div key={item.key} className="py-4 sm:py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqKey(isOpen ? null : item.key)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer touch-manipulation"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0">
                          <span className="inline-flex items-center self-start px-2.5 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] text-[11.5px] font-medium tone-gold shrink-0">
                            {showAllFaqs ? `${item.groupLabel} · ${item.intentTag}` : item.intentTag}
                          </span>
                          <span className="text-sm sm:text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
                            {item.q}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-xs sm:text-sm leading-[1.95] text-[var(--text-secondary)] sm:pl-1 pr-6 max-w-4xl">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <SongColophonRule caption="GENSHU · 玄樞書房" />

            {/* Closing Navigation Bridge — Song-Edition Gallery Colophon */}
            <div className="relative overflow-hidden antique-frame archival-corner-frame rounded-[3px] p-8 sm:p-12 text-center space-y-5">
              <div className="song-hero-glaze" aria-hidden="true" />
              <div className="inline-flex items-center justify-center gap-3 text-[11.5px] font-mono uppercase tracking-[0.22em] tone-gold font-semibold">
                <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent-gold)]/65" />
                <Compass className="w-3.5 h-3.5" />
                <span>STEP INTO THE STUDY</span>
                <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--accent-gold)]/65" />
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.05em] text-[var(--text-main)]">
                走進你的隨身自我覺察書房
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl mx-auto leading-[1.9]">
                免註冊、無干擾彈窗。輸入生辰，或直接抽牌。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/home"
                  className="btn-imperial btn-tactile px-7 py-3 rounded-[4px] text-xs sm:text-sm font-semibold tracking-[0.06em] inline-flex items-center gap-2 touch-manipulation"
                >
                  <Home className="w-4 h-4" />
                  <span>前往 APP 首頁</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/tarot-app"
                  className="btn-secondary btn-tactile px-6 py-3 rounded-[4px] text-xs sm:text-sm font-semibold tracking-[0.06em] inline-flex items-center gap-2 touch-manipulation"
                >
                  <Sparkles className="w-4 h-4 tone-gold" />
                  <span>探索獨立塔羅館</span>
                </Link>
                <Link
                  href="/"
                  className="btn-secondary btn-tactile px-5 py-3 rounded-[4px] text-xs sm:text-sm font-semibold tracking-[0.06em] inline-flex items-center gap-2 touch-manipulation"
                >
                  <Layers className="w-4 h-4 tone-brand" />
                  <span>瀏覽產品介紹</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Unified Footer */}
      <footer className="py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6">
          <SongColophonRule compact />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
            <BrandLockup size="sm" variant="seal" />
            <span className="opacity-40">·</span>
            <span>東西方命理與自我覺察書房 · 僅供文化與生活參考</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/home" className="hover:text-[var(--text-main)] font-medium">
              APP 首頁
            </Link>
            <Link href="/" className="hover:text-[var(--text-main)] font-medium">
              產品介紹
            </Link>
            <Link href="/brand" className="tone-brand font-semibold">
              品牌介紹
            </Link>
            <span className="opacity-30 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/privacy" className="hover:text-[var(--text-main)]">
              隱私權政策
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-main)]">
              服務條款
            </Link>
            <Link href="/support" className="hover:text-[var(--text-main)]">
              支援與資料刪除
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
