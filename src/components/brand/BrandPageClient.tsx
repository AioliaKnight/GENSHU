"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BrandEmblem, BrandLockup, CelestialArchivalBackdrop, SongColophonRule } from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { STORAGE_KEYS } from "@/lib/storage";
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
  { id: "etymology", label: "命名與起源" },
  { id: "story", label: "品牌故事" },
  { id: "philosophy", label: "命理哲學" },
  { id: "vows", label: "五大承諾" },
  { id: "aesthetics", label: "書房美學" },
  { id: "companions", label: "三靈獸文化" },
  { id: "faq", label: "品牌問答" },
] as const;

type BrandSectionId = (typeof BRAND_SECTIONS)[number]["id"];

const MASCOT_IDS: MascotId[] = ["xuanhu", "shuhe", "yaoni"];

const BRAND_FAQS = [
  {
    q: "為什麼命名為「GENSHU · 玄樞」？和一般算命網站有什麼本質差別？",
    a: "「玄」代表幽微深遠的生命結構，「樞」是古代天文儀器與門戶轉動的軸心。我們把命理定位為理性清明的「天賦出廠手冊」，拒絕怪力亂神、焦慮推銷與含糊話術，以確定性天文曆法與典籍證據鏈陪伴你做出清醒的人生選擇。",
  },
  {
    q: "為什麼介面堅持「純平面宋瓷美學」，不放炫目特效或開運彈窗？",
    a: "閱讀自己的人生結構需要安靜的心理空間。我們取法北宋汝窯天青釉與日本侘寂紙面秩序，刻意移除外部陰影、刺眼霓虹與干擾式彈窗，並提供「陽・汝窯素宣」與「陰・松煙墨硯」雙極主題，讓長文閱讀像在私人書房翻閱典藏古籍一樣從容。",
  },
  {
    q: "玄樞主張「不報喜不報憂、不諱言直斷」，會不會讓人越看越焦慮？",
    a: "真正讓人焦慮的是模糊的恐嚇（「犯太歲必破財」），而非清楚的風險邊界。玄樞在指出八字忌神、紫微化忌或流年壓力點時，一定同時說明成因結構與具體的預防護欄，幫助你提前降速、預留緩衝，把不確定感轉化為可控的行動方案。",
  },
  {
    q: "為什麼要同時整合東方五脈與西方五脈，而不是只做單一派別？",
    a: "單一系統容易出現視角盲區：東方五脈（八字、紫微、易經、奇門、大六壬）長於描繪時運氣候與外在格局，西方五脈（星盤、人類圖、基因天命、卡巴拉、塔羅盧恩）長於照見心理動機與內在節奏。十脈同台交叉驗證，能讓共識處更篤定、分歧處更有啟發。",
  },
  {
    q: "品牌強調的「零 AI 猜測排盤」與「AI 就緒事實層」是什麼意思？",
    a: "所有干支、節氣、宮位、四化與行星度數 100% 由確定性程式碼與 NASA 等級星曆公式即時運算，絕不交給大語言模型憑記憶亂猜；在此精準事實層之上，我們也提供結構化 MCP 與典藏匯出格式，方便進階使用者安心交給外部 AI 進行深度延伸對話。",
  },
  {
    q: "書房裡的三隻靈獸（玄狐、樞鶴、窯猊）和專業排盤是什麼關係？",
    a: "我們採用「展廳層 × 書房層」雙語氣架構：主展廳與十脈排盤維持學者般的清醒嚴謹，而 APP 首頁書房裡的三隻靈獸則負責溫潤的日常陪伴、時辰問候與心定儀式，讓自我覺察既有深度也保有生活溫度。",
  },
] as const;


export function BrandPageClient() {
  const [isYin, setIsYin] = useState(false);
  const [activeSection, setActiveSection] = useState<BrandSectionId>("etymology");
  const [openBrandFaq, setOpenBrandFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      const dark = saved === "ink" || document.documentElement.classList.contains("theme-ink");
      setIsYin(dark);
    } catch {
      setIsYin(false);
    }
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
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, next ? "ink" : "paper");
      document.documentElement.classList.toggle("theme-ink", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div id="top" className="min-h-[100dvh] flex flex-col relative bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* 1. Dedicated Brand Page Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)]/80 bg-[var(--bg-page)]/92 backdrop-blur-xl">
        <div className="header-brand-hairline w-full" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <Link href="/" className="flex items-center shrink-0 group">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold pill-gold whitespace-nowrap">
              品牌介紹
            </span>
          </div>

          <nav
            aria-label="品牌介紹章節導覽"
            className="hidden lg:flex items-center gap-5 text-[12px] font-medium tracking-[0.06em] text-[var(--text-muted)]"
          >
            {BRAND_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 transition-colors whitespace-nowrap ${
                    isActive
                      ? "tone-brand font-semibold after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:rounded-full after:bg-[var(--accent-brand)]"
                      : "hover:text-[var(--text-main)]"
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/"
              className="hidden sm:inline-flex min-h-[36px] items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)]/80 transition-colors whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span>產品介紹</span>
            </Link>
            <Link
              href="/home"
              aria-label="前往 APP 首頁"
              title="前往 APP 首頁"
              className="inline-flex min-h-[36px] items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold btn-imperial whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">APP</span>
              <span className="hidden sm:inline">APP 首頁</span>
            </Link>
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. Brand Manifesto Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]/80 py-16 sm:py-24">
          <CelestialArchivalBackdrop motif="sumi" className="opacity-30" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-7">
            <div className="inline-flex max-w-full items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full surface-card border border-[var(--border-subtle)] text-[10.5px] sm:text-[11px] font-mono tracking-[0.12em] sm:tracking-[0.18em] uppercase tone-gold font-bold">
              <BrandEmblem size={16} variant="seal" className="rounded" />
              <span>BRAND MANIFESTO · {BRAND_IDENTITY.fullName}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold tracking-[0.04em] leading-[1.24] text-[var(--text-main)] text-balance max-w-3xl mx-auto">
                {BRAND_IDENTITY.brandStory.headline}
              </h1>
              <p className="text-sm sm:text-[16px] text-[var(--text-secondary)] leading-[1.95] max-w-2xl mx-auto">
                {BRAND_IDENTITY.brandStory.subheadline}
              </p>
            </div>

            <blockquote className="inline-block max-w-full reading-well rounded-xl px-5 sm:px-6 py-3.5 border border-[var(--border-subtle)] text-sm sm:text-base font-serif-editorial tracking-[0.08em] sm:tracking-[0.12em] text-[var(--text-main)]">
              「{BRAND_IDENTITY.cisMotto}」
            </blockquote>

            {/* Brand Architectural Proof Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-2">
              {[
                { num: `${KB_MANIFEST.dbFileCount} 座`, label: "東西方古典原典庫" },
                { num: "10 大脈絡", label: "東五派 × 西五派並觀" },
                { num: "100% 實算", label: "真太陽時與天文星曆" },
                { num: "陽宣 × 陰墨", label: "晝夜宋韻零干擾介面" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="surface-card rounded-xl px-3.5 py-3 border border-[var(--border-subtle)] text-center space-y-0.5"
                >
                  <div className="font-serif-editorial font-bold text-sm sm:text-base tone-brand">
                    {stat.num}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/home"
                className="btn-imperial btn-tactile px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <Home className="w-4 h-4" />
                <span>前往 APP 首頁</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/"
                className="btn-secondary btn-tactile px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <Layers className="w-4 h-4 tone-gold" />
                <span>瀏覽產品介紹與方案</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Section 01: Brand Etymology (GENSHU · 玄 · 樞) */}
        <section id="etymology" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                01 · {BRAND_IDENTITY.brandEtymology.eyebrow}
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[34px] font-bold tracking-[0.03em] leading-snug">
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
                className={`py-7 sm:py-9 flex flex-col justify-between gap-4 ${
                  idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2 pb-2">
                    <span
                      className={
                        item.glyph === "GENSHU"
                          ? "font-display-latin text-2xl sm:text-[28px] font-bold tracking-[0.18em]"
                          : "font-serif-editorial text-4xl sm:text-5xl font-bold leading-none"
                      }
                    >
                      {item.glyph}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.16em] uppercase tone-gold font-bold">
                      {item.roman}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-semibold tone-brand">{item.source}</div>
                  <p className="text-xs sm:text-[13.5px] leading-[1.88] text-[var(--text-secondary)]">
                    {item.meaning}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Section 02: Brand Story & Dual Mirror Pillars */}
        <section id="story" className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-16 sm:py-22">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    02 · {BRAND_IDENTITY.brandStory.eyebrow}
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-[1.3]">
                    {BRAND_IDENTITY.manifestoLead}
                  </h2>
                </div>
                <div className="space-y-4.5 text-[14.5px] sm:text-[15.5px] leading-[1.98] tracking-[0.015em] text-[var(--text-secondary)] max-w-[60ch]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  <p>{BRAND_IDENTITY.manifestoBody}</p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] surface-card">
                  <img
                    src="/brand/landing-dual-mirror.jpg"
                    alt="東方羅經與西洋星盤雙鏡映照概念視覺"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy" decoding="async" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BRAND_IDENTITY.pillars.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="rounded-xl p-4 surface-card border border-[var(--border-subtle)] space-y-1.5"
                    >
                      <div className="text-[10.5px] font-mono font-bold tone-gold">
                        {pillar.code}
                      </div>
                      <div className="text-xs font-bold text-[var(--text-main)] leading-snug">
                        {pillar.title}
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                        {pillar.evidence}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Section 03: Seven Pillars of Destiny */}
        <section id="philosophy" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 space-y-8">
          <div className="surface-card rounded-2xl p-6 sm:p-8 border border-[var(--border-subtle)] space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]/80">
              <div className="space-y-2">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-gold font-bold">
                  03 · {BRAND_IDENTITY.coreMetaphor.label}
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-[28px] font-bold tracking-[0.04em] leading-snug">
                  {BRAND_IDENTITY.coreMetaphor.title}
                </h2>
              </div>
              <p className="text-xs sm:text-[13.5px] text-[var(--text-muted)] max-w-md leading-[1.85]">
                {BRAND_IDENTITY.coreMetaphor.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {BRAND_IDENTITY.sevenPillarsOfDestiny.map((stage) => (
                <div
                  key={stage.label}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-serif-editorial text-base font-bold tone-cinnabar">
                        {stage.label}
                      </span>
                      <span
                        className={`text-[9.5px] px-1.5 py-0.5 rounded font-bold ${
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
                    <div className="text-[11px] font-bold text-[var(--text-main)]">{stage.role}</div>
                    <p className="text-[11px] leading-[1.7] text-[var(--text-secondary)]">
                      {stage.meaning}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[var(--border-subtle)]/60 text-[10px] text-[var(--text-muted)]">
                    {stage.genshuMapping}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Section 04: Five Vows & Five Core Moats */}
        <section id="vows" className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-16 sm:py-22">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                  04 · 品牌承諾與技術護城河
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                  堅持天文曆法實算，把 {KB_MANIFEST.dbFileCount} 本原典轉譯為日常清晰感
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                不製造焦慮、不靠話術嚇唬人，每一則解讀都能回溯到確定性天文排盤與經典原文。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {BRAND_IDENTITY.brandVows.map((vow) => (
                <div
                  key={vow.code}
                  className="surface-card rounded-2xl p-4.5 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="text-[10.5px] font-mono font-bold tone-gold">{vow.code}</div>
                  <h3 className="text-sm font-bold text-[var(--text-main)]">{vow.title}</h3>
                  <p className="text-xs leading-[1.8] text-[var(--text-secondary)]">
                    {vow.promise}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {BRAND_IDENTITY.brandMoats.map((moat) => (
                <div
                  key={moat.code}
                  className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
                    <span className="tone-brand font-bold">MOAT {moat.code}</span>
                    <span>{moat.en}</span>
                  </div>
                  <div className="text-xs font-bold text-[var(--text-main)]">{moat.title}</div>
                  <p className="text-[11px] leading-[1.75] text-[var(--text-muted)]">
                    {moat.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Section 05: Aesthetic Charter & Privacy Standards */}
        <section id="aesthetics" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 space-y-10">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-gold font-bold">
                  05 · {BRAND_IDENTITY.aestheticCharter.eyebrow}
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                  {BRAND_IDENTITY.aestheticCharter.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md leading-[1.85]">
                {BRAND_IDENTITY.aestheticCharter.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {BRAND_IDENTITY.aestheticCharter.principles.map((pr) => (
                <div
                  key={pr.code}
                  className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="tone-brand font-bold">{pr.code}</span>
                    <span className="text-[var(--text-muted)]">{pr.en}</span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-main)]">{pr.title}</h3>
                  <p className="text-xs leading-[1.85] text-[var(--text-secondary)]">{pr.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Commercial & Privacy Standards */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex items-center gap-2 font-serif-editorial font-bold text-sm sm:text-base">
              <ShieldCheck className="w-4 h-4 tone-jade" />
              <span>玄樞的三項基本準則</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {BRAND_IDENTITY.commercialStandards.map((std, i) => (
                <div
                  key={i}
                  className="surface-elevated rounded-xl p-4 text-xs leading-[1.8] text-[var(--text-secondary)] border border-[var(--border-subtle)]/70"
                >
                  {std}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Section 06: Bookroom Mascot Trio Culture & Target Audiences */}
        <section id="companions" className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-16 sm:py-22">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    06 · 書房三靈獸文化
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                    讓嚴謹的曆法書房，多一份溫柔有趣的日常陪伴
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                  在 APP 首頁與各大專館裡，三位宋窯意象靈獸各自守護不同時辰與領域，陪你讀盤、定心、也偶爾講個冷笑話放鬆緊繃。
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MASCOT_IDS.map((id) => {
                  const m = GENSHU_MASCOT_TRIO[id];
                  return (
                    <div
                      key={m.id}
                      className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl surface-elevated border border-[var(--border-subtle)] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                          <img
                            src={m.avatarSrc}
                            alt={`${m.nameZh}（${m.species}）`}
                            className="w-full h-full object-contain"
                            loading="lazy" decoding="async" />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                              {m.nameZh}
                            </h3>
                            <span className="text-[10px] font-mono uppercase tone-gold font-bold">
                              {m.nameEn}
                            </span>
                          </div>
                          <div className="text-[11px] font-semibold tone-brand">{m.epithet}</div>
                          <div className="text-[11px] text-[var(--text-muted)]">{m.species}</div>
                        </div>
                      </div>
                      <p className="text-xs leading-[1.8] text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]/70">
                        守護領域：{m.domain}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Target Audiences */}
            <div className="space-y-5">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--text-muted)]">
                誰最適合使用玄樞？
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.targetAudiences.map((aud) => (
                  <div
                    key={aud.id}
                    className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono tracking-[0.16em] uppercase tone-gold">
                        {aud.english}
                      </div>
                      <h3 className="text-base font-bold text-[var(--text-main)]">{aud.label}</h3>
                      <p className="text-xs leading-[1.8] text-[var(--text-secondary)]">
                        {aud.promise}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]/80">
                      {aud.primaryModules.map((mod) => (
                        <span
                          key={mod}
                          className="text-[10.5px] px-2 py-0.5 rounded-full tag-neutral"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brand FAQ Accordion */}
            <div id="faq" className="scroll-mt-24 pt-6 space-y-5">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                  07 · BRAND FAQ
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.04em] text-[var(--text-main)]">
                  品牌理念常見問答
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {BRAND_FAQS.map((item, idx) => {
                  const isOpen = openBrandFaq === idx;
                  return (
                    <div key={item.q} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenBrandFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-[15px] font-semibold text-[var(--text-main)]">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-xs sm:text-sm leading-[1.85] text-[var(--text-secondary)] pr-6">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Closing Navigation Bridge */}
            <div className="relative overflow-hidden antique-frame archival-corner-frame rounded-2xl p-6 sm:p-8 text-center space-y-4">
              <div className="song-hero-glaze" aria-hidden="true" />
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] tone-gold font-bold">
                <Compass className="w-3.5 h-3.5" />
                <span>NEXT STEP</span>
              </div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold">
                讀完理念，準備好打開屬於你的個人書房了嗎？
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-[1.85]">
                你可以直接進入「APP 首頁」查看今日氣運與書房靈獸，或前往「產品介紹」體驗快速排盤與 20 項專館導覽。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/home"
                  className="btn-imperial btn-tactile px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  <span>進入 APP 首頁</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/"
                  className="btn-secondary btn-tactile px-5 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 tone-gold" />
                  <span>查看產品介紹與方案</span>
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
            <span>東西方命理與自我覺察書房（僅供文化與生活參考，非醫療、法律或投資建議）</span>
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
