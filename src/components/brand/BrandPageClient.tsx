"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BrandEmblem,
  BrandLockup,
  CelestialArchivalBackdrop,
  SongColophonRule,
} from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import {
  MASTHEAD_NAV_ITEM_ACTIVE,
  MASTHEAD_NAV_ITEM_BASE,
  MASTHEAD_NAV_ITEM_IDLE,
  MASTHEAD_NAV_TRACK_CLASS,
  SiteMasthead,
} from "@/components/layout/SiteMasthead";
import { BRAND_IDENTITY } from "@/lib/brand";
import { BRAND_SCRIPT_HIERARCHY_SPECS, TRI_GROUND_ORDER, TRI_GROUND_VI_SPECS, VI_PRINT_PRODUCTION_SPECS } from "@/lib/palette";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { STORAGE_KEYS } from "@/lib/storage";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Download,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const BRAND_SECTIONS = [
  { id: "etymology", label: "命名起源" },
  { id: "story", label: "品牌故事" },
  { id: "philosophy", label: "命理觀點" },
  { id: "vows", label: "五大原則" },
  { id: "how-it-helps", label: "實際用途" },
  { id: "companions", label: "書房靈獸" },
  { id: "cis", label: "視覺識別" },
  { id: "faq", label: "常見問答" },
] as const;

type BrandSectionId = (typeof BRAND_SECTIONS)[number]["id"];

const MASCOT_IDS: MascotId[] = ["xuanhu", "shuhe", "yaoni"];

const BRAND_FAQS = [
  {
    q: "GENSHU · 玄樞和傳統算命網站有什麼不同？",
    a: "玄樞拿掉傳統命理網站的雜亂感與恐嚇話術，像一座安靜的隨身自我覺察書房。底層全由天文曆法公式即時計算，把東西方十套古典體系翻成聽得懂的生活白話，陪你看清方向、把決定權留在自己手裡。",
  },
  {
    q: "為什麼需要同時讓東方與西方命理交互驗證？",
    a: "任何單一門派都有盲區。東方系統擅長看外在環境與流年順逆，西方星盤與人類圖擅長照見內在需求與心理步調。兩邊放在同一畫面交互驗證，重疊處給你篤定，分歧處提醒你外境與心境的時間差。",
  },
  {
    q: "排盤結果是用 AI 隨機生成的嗎？",
    a: "完全相反。所有干支、節氣、宮位、四化與行星度數都由天文公式直接實算，相同生辰無論重算幾次結果都完全一致。我們也提供結構化命盤匯出，讓你能帶著零誤差座標與任何 AI 工具深度對話。",
  },
  {
    q: "如果不確定自己的出生時辰，還能使用嗎？",
    a: "可以。排盤時勾選「不確定時辰」，系統會自動把分析重心移往不受時辰影響的年、月、日柱與行星落點，並清楚標示參考範圍，不必為了猜時辰而煩惱。",
  },
  {
    q: "玄樞提到的「AI 世代新命理學」是什麼意思？",
    a: "古代命理誕生於靜態社會，但現代人的職業與關係演化速度遠超從前。我們從「活盤實驗室」的日常回饋出發，讓靜態本命結合後天習慣與真實體感，逐步探索更貼近當代生活節奏的動態自我認識方法。",
  },
  {
    q: "我的生日與親友檔案會被上傳或用於廣告追蹤嗎？",
    a: "不會。免註冊即可開始排盤，所有檔案與日常紀錄預設只留存在你自己的裝置裡；若想跨裝置同步，也可選用個人 Google Drive 隱藏空間，主導權始終在你手上。",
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
      {/* 1. Unified Song-Edition Brand Masthead */}
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-40"
        left={
          <>
            <Link href="/" className="flex items-center shrink-0 group">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold pill-gold whitespace-nowrap">
              品牌介紹
            </span>
          </>
        }
        center={
          <nav
            aria-label="品牌介紹章節導覽"
            className={`hidden lg:flex ${MASTHEAD_NAV_TRACK_CLASS}`}
          >
            {BRAND_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`${MASTHEAD_NAV_ITEM_BASE} ${
                    isActive ? MASTHEAD_NAV_ITEM_ACTIVE : MASTHEAD_NAV_ITEM_IDLE
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>
        }
        right={
          <>
            <Link
              href="/"
              className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)]/80 transition-colors btn-tactile whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span>產品介紹</span>
            </Link>
            <Link
              href="/home"
              aria-label="前往 APP 首頁"
              title="前往 APP 首頁"
              className="inline-flex min-h-[40px] sm:min-h-[36px] items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold btn-imperial btn-tactile whitespace-nowrap touch-manipulation"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">APP</span>
              <span className="hidden sm:inline">APP 首頁</span>
            </Link>
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </>
        }
      />

      <main className="flex-1">
        {/* 2. Brand Manifesto Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]/80 py-14 sm:py-22">
          <CelestialArchivalBackdrop motif="sumi" className="opacity-30" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6 sm:space-y-7">
            <div className="inline-flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-full surface-card border border-[var(--border-subtle)] text-[11px] font-mono tracking-[0.14em] uppercase tone-gold font-bold">
              <BrandEmblem size={16} variant="seal" className="rounded" />
              <span>ABOUT · {BRAND_IDENTITY.fullName}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold tracking-[0.04em] leading-[1.26] text-[var(--text-main)] text-balance max-w-3xl mx-auto">
                {BRAND_IDENTITY.brandStory.headline}
              </h1>
              <p className="editorial-prose text-sm sm:text-[16px] leading-[1.9] text-[var(--text-secondary)] max-w-2xl mx-auto">
                {BRAND_IDENTITY.brandStory.subheadline}
              </p>
            </div>

            <blockquote className="inline-block max-w-full reading-well rounded-2xl px-6 sm:px-7 py-3 border border-[var(--border-subtle)] text-sm sm:text-base font-serif-editorial tracking-[0.12em] text-[var(--text-main)]">
              「{BRAND_IDENTITY.cisMotto}」
            </blockquote>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/home"
                className="btn-imperial btn-tactile px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 touch-manipulation"
              >
                <Home className="w-4 h-4" />
                <span>前往 APP 首頁</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/"
                className="btn-secondary btn-tactile px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 touch-manipulation"
              >
                <Layers className="w-4 h-4 tone-gold" />
                <span>瀏覽產品介紹</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Section 01: Brand Etymology (GENSHU · 玄 · 樞) */}
        <section id="etymology" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                01 · {BRAND_IDENTITY.brandEtymology.eyebrow}
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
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
                  <div className="flex items-baseline justify-between gap-2 pb-1">
                    <span
                      className={
                        item.glyph === "GENSHU"
                          ? "font-display-latin text-2xl sm:text-[28px] font-bold tracking-[0.18em]"
                          : "font-serif-editorial text-4xl sm:text-5xl font-bold leading-none"
                      }
                    >
                      {item.glyph}
                    </span>
                    <span className="text-[11.5px] font-mono tracking-[0.12em] tone-gold font-bold">
                      {item.roman}
                    </span>
                  </div>
                  <div className="text-xs font-semibold tone-brand">{item.source}</div>
                  <p className="text-xs sm:text-[14px] leading-[1.9] text-[var(--text-secondary)]">
                    {item.meaning}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Section 02: Brand Story & Dual Mirror Pillars */}
        <section id="story" className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    02 · 品牌故事
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-[1.3]">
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
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] surface-card">
                  <img
                    src="/brand/landing-dual-mirror.jpg"
                    alt="東方羅經與西洋星盤雙鏡映照概念視覺"
                    className="w-full aspect-[4/3] object-cover dark:brightness-[0.84] dark:contrast-[1.05]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BRAND_IDENTITY.pillars.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="rounded-xl p-4 surface-card border border-[var(--border-subtle)] space-y-1.5"
                    >
                      <div className="text-xs font-mono font-bold tone-gold">
                        {pillar.code}
                      </div>
                      <div className="text-xs font-bold text-[var(--text-main)] leading-snug">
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
          </div>
        </section>

        {/* 5. Section 03: Metaphysics Perspectives & Seven Pillars of Destiny */}
        <section id="philosophy" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-gold font-bold">
                03 · {BRAND_IDENTITY.coreMetaphor.label}
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                {BRAND_IDENTITY.coreMetaphor.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
              {BRAND_IDENTITY.coreMetaphor.description}
            </p>
          </div>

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
                  <span className="text-[11px] font-mono tracking-[0.14em] tone-gold font-bold">
                    {item.code}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {item.en}
                  </span>
                </div>
                <h3 className="font-serif-editorial text-base sm:text-[17px] font-bold text-[var(--text-main)] leading-snug">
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
              <div className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)]">
                「一命二運三風水，四積陰德五讀書，六名七相」
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                看清先天格局與後天自主的分層，把力氣放在真正能掌握的地方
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
                        className={`text-[11px] px-1.5 py-0.5 rounded font-bold ${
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
                    <div className="text-xs font-bold text-[var(--text-main)]">{stage.role}</div>
                    <p className="text-[11.5px] leading-[1.7] text-[var(--text-secondary)]">
                      {stage.meaning}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[var(--border-subtle)]/60 text-[11px] text-[var(--text-muted)]">
                    {stage.genshuMapping}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Section 04: Five Brand Principles & Privacy Standards */}
        <section id="vows" className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                  04 · 五大原則
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                  我們如何對待你的命盤與信任
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                從天文計算、典籍詮釋到隱私保存，這五項原則貫穿玄樞的每一個頁面。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
              {BRAND_IDENTITY.brandVows.map((vow) => (
                <div
                  key={vow.code}
                  className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="text-xs font-mono font-bold tone-gold">{vow.code}</div>
                  <h3 className="text-sm font-bold text-[var(--text-main)]">{vow.title}</h3>
                  <p className="text-xs leading-[1.85] text-[var(--text-secondary)]">
                    {vow.promise}
                  </p>
                </div>
              ))}
            </div>

            {/* Privacy & Ethics Standards */}
            <div className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-3.5">
              <div className="flex items-center gap-2 font-serif-editorial font-bold text-sm sm:text-base">
                <ShieldCheck className="w-4 h-4 tone-jade" />
                <span>三項基本準則</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {BRAND_IDENTITY.commercialStandards.map((std, i) => (
                  <div
                    key={i}
                    className="surface-elevated rounded-xl p-4 text-xs leading-[1.85] text-[var(--text-secondary)] border border-[var(--border-subtle)]/70"
                  >
                    {std}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Section 05: Real-Life Scenarios & How East × West Systems Help */}
        <section id="how-it-helps" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-gold font-bold">
                05 · 實際用途
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                什麼時候打開玄樞，最能幫上你的忙？
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md leading-[1.85]">
              不用等大事發生，也不必懂命理名詞——從生涯轉折、感情相處到日常決策，都有對應的工具能直接查出方向。
            </p>
          </div>

          {/* 5 Everyday Moments */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {BRAND_IDENTITY.lifestyleMoments.map((moment, idx) => (
              <div
                key={moment.id}
                className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="text-xs font-mono font-bold tone-brand">
                  0{idx + 1}
                </div>
                <h3 className="text-sm font-bold text-[var(--text-main)] leading-snug">
                  {moment.title}
                </h3>
                <p className="text-xs leading-[1.85] text-[var(--text-secondary)]">
                  {moment.description}
                </p>
              </div>
            ))}
          </div>

          {/* Concrete East vs West Division of Insight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="surface-card rounded-2xl p-6 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold tone-cinnabar tracking-[0.12em]">
                  東方五脈・看外在時機與格局
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">八字・紫微・易經・奇門・大六壬</span>
              </div>
              <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                擅長描繪大環境的順逆起伏與時間節點：今年適合主動爭取還是保守蓄力、哪個階段容易遇到貴人或變動、居家與工作空間怎麼調整比較順手，以及眼前這件事該進還是該退。
              </p>
            </div>

            <div className="surface-card rounded-2xl p-6 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold tone-brand tracking-[0.12em]">
                  西方五脈・看內在動機與節奏
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">星盤・人類圖・基因天命・卡巴拉・塔羅盧恩</span>
              </div>
              <p className="text-xs sm:text-[13.5px] leading-[1.9] text-[var(--text-secondary)]">
                擅長照見你的內在需求、情緒盲點與能量運作方式：為什麼某種工作特別耗神、在感情裡真正需要什麼安全感、做決定時該聽直覺還是等情緒沉澱，並透過抽牌替當下困惑理出線索。
              </p>
            </div>
          </div>
        </section>

        {/* 8. Section 06: Bookroom Mascot Trio & Target Audiences */}
        <section id="companions" className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    06 · 書房三靈獸
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug">
                    看盤之外，三位陪你過日子的書房夥伴
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.85]">
                  玄小狐、樞小鶴與窯小猊守在你的書房裡——偶爾說句大實話、偶爾陪你喘口氣，讓每天打開命盤多一點輕鬆與溫度。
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
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                              {m.nameZh}
                            </h3>
                            <span className="text-[11.5px] font-mono uppercase tone-gold font-bold">
                              {m.nameEn}
                            </span>
                          </div>
                          <div className="text-[11px] font-semibold tone-brand">{m.epithet}</div>
                          <div className="text-[11px] text-[var(--text-muted)]">{m.species}</div>
                        </div>
                      </div>
                      <p className="text-xs leading-[1.8] text-[var(--text-secondary)] pt-2.5 border-t border-[var(--border-subtle)]/70">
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
                誰適合使用玄樞
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.targetAudiences.map((aud) => (
                  <div
                    key={aud.id}
                    className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono tracking-[0.14em] uppercase tone-gold">
                        {aud.english}
                      </div>
                      <h3 className="text-base font-bold text-[var(--text-main)]">{aud.label}</h3>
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

            {/* Brand FAQ Accordion */}
                        {/* CIS v7.2 Tri-Ground Visual Identity System (青瓷底 × 白底 × 黑底) */}
            <div id="cis" className="scroll-mt-24 space-y-6">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] tone-brand font-bold">
                  CIS v7.5 · TRI-GROUND, SCRIPT HIERARCHY, ASTROLABE & PRINT STANDARDS
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--text-main)]">
                  三大基底官方 LOGO 與語系視覺規範（青瓷底 × 白底 × 黑底）
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-[1.85] max-w-3xl">
                  三套官方基底共用同一組原創圓相太極幾何、唯一硃砂印眼（<span className="font-mono">#DC6046</span>）與 <span className="font-display-latin font-semibold">Cinzel</span> × <span className="font-serif-editorial font-semibold">Noto Serif TC</span> 字韻，嚴格依載體底色與場合層級分工：青瓷底擔綱品牌主視覺、白底承載日常文書與印刷、黑底專責典藏與 VIP 儀式。
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {TRI_GROUND_ORDER.map((gid) => {
                  const g = TRI_GROUND_VI_SPECS[gid];
                  const isDark = gid === "obsidian";
                  const isCeladon = gid === "celadon";
                  const lockupVariant =
                    gid === "celadon" ? "celadon-ground" : gid === "white" ? "white" : "obsidian";
                  return (
                    <div
                      key={gid}
                      className={`rounded-2xl p-5 flex flex-col justify-between gap-4 border ${
                        isDark
                          ? "surface-obsidian-gold border-[#c8b08a]/30"
                          : isCeladon
                          ? "bg-[#3a6d66] text-[#f8f5ee] border-[#f8f5ee]/20"
                          : "bg-white text-[#211e1b] border-[#3c6e67]/25 shadow-sm"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10.5px] font-mono uppercase tracking-[0.14em] font-bold ${
                              isDark ? "text-[#c8b08a]" : isCeladon ? "text-[#d8c29d]" : "text-[#3c6e67]"
                            }`}
                          >
                            {g.code}
                          </span>
                          <span
                            className={`text-[10.5px] px-2 py-0.5 rounded font-semibold border ${
                              isDark
                                ? "border-[#c8b08a]/40 text-[#c8b08a] bg-[#c8b08a]/10"
                                : isCeladon
                                ? "border-[#f8f5ee]/30 text-[#f8f5ee] bg-white/10"
                                : "border-[#3c6e67]/25 text-[#224b45] bg-[#3c6e67]/8"
                            }`}
                          >
                            {g.roleBadge}
                          </span>
                        </div>

                        <div>
                          <h3
                            className={`font-serif-editorial text-lg font-bold ${
                              isDark ? "text-[#f0ebe2]" : isCeladon ? "text-[#f8f5ee]" : "text-[#211e1b]"
                            }`}
                          >
                            {g.zhTitle}
                          </h3>
                          <p
                            className={`text-[11px] font-mono ${
                              isDark ? "text-[#a8987e]" : isCeladon ? "text-[#d8e7e3]" : "text-[#595249]"
                            }`}
                          >
                            {g.enTitle}
                          </p>
                        </div>

                        {/* Live Lockup Preview */}
                        <div
                          className="py-5 px-3 rounded-xl flex flex-col items-center justify-center gap-4 border"
                          style={{
                            backgroundColor: g.groundHex,
                            borderColor: g.surfaceBorderHex,
                          }}
                        >
                          <BrandLockup size="sm" variant={lockupVariant} />
                          <div
                            className="w-full pt-4 flex justify-center border-t"
                            style={{ borderColor: g.surfaceBorderHex }}
                          >
                            <BrandLockup
                              size="sm"
                              variant={lockupVariant}
                              layout="stacked"
                              subtitle={gid === "obsidian" ? "SPECIAL EDITION" : "GENSHU.APP"}
                            />
                          </div>
                        </div>

                        {/* Key VI Specs */}
                        <div
                          className={`space-y-1.5 text-[11.5px] leading-relaxed ${
                            isDark ? "text-[#d6cfc3]" : isCeladon ? "text-[#e5efec]" : "text-[#3c362f]"
                          }`}
                        >
                          <div>
                            <span className="font-semibold">適用場景：</span>
                            {g.scenarios}
                          </div>
                          <div>
                            <span className="font-semibold">印刷工藝：</span>
                            {g.printCraft}
                          </div>
                          <div className="font-mono text-[10.5px] opacity-85">
                            {g.pantoneRef} · {g.contrastRatio}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 pt-2 border-t" style={{ borderColor: g.surfaceBorderHex }}>
                        <div className="flex flex-wrap gap-1.5">
                          {g.swatches.map((sw) => (
                            <span
                              key={sw.hex}
                              className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded font-mono border ${
                                isDark
                                  ? "bg-[#211f1b] text-[#c8b08a] border-[#c8b08a]/20"
                                  : isCeladon
                                  ? "bg-[#2e5953] text-[#f8f5ee] border-white/15"
                                  : "bg-[#f7f2e8] text-[#211e1b] border-[#3c6e67]/20"
                              }`}
                            >
                              <span
                                className="w-2 h-2 rounded-full border border-black/20 shrink-0"
                                style={{ backgroundColor: sw.hex }}
                                aria-hidden="true"
                              />
                              <span>{sw.hex}</span>
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { href: g.assets.mark, label: "單標 SVG" },
                            { href: g.assets.horizontal, label: "橫式 SVG" },
                            { href: g.assets.stacked, label: "置中 SVG" },
                          ].map((a) => (
                            <a
                              key={a.href}
                              href={a.href}
                              download
                              className={`text-[10.5px] px-2 py-1 rounded-md border inline-flex items-center gap-1 transition-colors ${
                                isDark
                                  ? "border-[#c8b08a]/30 text-[#c8b08a] hover:bg-[#c8b08a]/10"
                                  : isCeladon
                                  ? "border-[#f8f5ee]/30 text-[#f8f5ee] hover:bg-white/10"
                                  : "border-[#3c6e67]/25 text-[#224b45] hover:bg-[#3c6e67]/10"
                              }`}
                            >
                              <Download className="w-2.5 h-2.5" />
                              <span>{a.label}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>



              {/* CIS v7.4 Obsidian Gold Celestial Astrolabe Collector Specimen */}
              <div className="surface-obsidian-astrolabe rounded-2xl p-5 sm:p-6 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#dfc79a] font-bold">
                      <span>OBSIDIAN GOLD · CELESTIAL ASTROLABE</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#dc6046]" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#f3ead8]">
                      黑底鎏金 × 星盤天文儀典藏視覺系統
                    </h3>
                    <p className="text-xs text-[#d6cfc3] leading-[1.85]">
                      以深霧松煙黑曜（<span className="font-mono text-[#dfc79a]">#141311</span>）為載體，透過暖香檳鎏金（<span className="font-mono text-[#dfc79a]">#DFC79A</span>）主標與柔金（<span className="font-mono text-[#c8b08a]">#C8B08A</span>）星軌連線構築低調微光層次；全場僅以一顆印泥朱砂樞眼（<span className="font-mono text-[#dc6046]">#DC6046</span>）定錨，並於實體精裝盒側點綴汝窯青瓷絲帶（<span className="font-mono text-[#6f9e95]">#6F9E95</span>）銜接旗艦母系。
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        { hex: "#141311", name: "松煙黑曜底" },
                        { hex: "#DFC79A", name: "暖香檳鎏金" },
                        { hex: "#C8B08A", name: "柔金星軌" },
                        { hex: "#DC6046", name: "印泥朱砂" },
                        { hex: "#6F9E95", name: "青瓷絲帶" },
                      ].map((sw) => (
                        <span
                          key={sw.hex}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10.5px] font-mono bg-[#1c1a17] border border-[#dfc79a]/25 text-[#f3ead8]"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-white/20 shrink-0"
                            style={{ backgroundColor: sw.hex }}
                            aria-hidden="true"
                          />
                          <span>{sw.hex}</span>
                          <span className="text-[#b8a37d] font-sans">{sw.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Live Mobile Celestial Astrolabe Pass Preview */}
                  <div className="flex justify-center">
                    <div className="relative w-full max-w-[260px] aspect-[9/14] rounded-[26px] bg-[#141311] border border-[#dfc79a]/40 p-4 flex flex-col items-center justify-between overflow-hidden">
                      <svg
                        viewBox="0 0 240 360"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient id="brandPassHalo" cx="50%" cy="46%" r="50%">
                            <stop offset="52%" stopColor="#dfc79a" stopOpacity="0.02" />
                            <stop offset="82%" stopColor="#dfc79a" stopOpacity="0.16" />
                            <stop offset="100%" stopColor="#141311" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <circle cx="120" cy="176" r="108" fill="url(#brandPassHalo)" />
                        <circle cx="120" cy="176" r="102" fill="none" stroke="#dfc79a" strokeWidth="0.9" strokeOpacity="0.45" />
                        <circle cx="120" cy="176" r="88" fill="none" stroke="#c8b08a" strokeWidth="0.65" strokeOpacity="0.32" strokeDasharray="2 5" />
                        <circle cx="120" cy="176" r="68" fill="none" stroke="#c8b08a" strokeWidth="0.55" strokeOpacity="0.24" />
                        <g stroke="#dfc79a" strokeWidth="0.6" strokeOpacity="0.28" fill="none">
                          <polyline points="22,64 52,42 84,56" />
                          <polyline points="164,46 196,38 218,68" />
                          <polyline points="26,286 58,314 88,298" />
                          <polyline points="158,302 194,316 216,284" />
                        </g>
                        {[
                          [22, 64], [52, 42], [84, 56], [164, 46], [196, 38], [218, 68],
                          [26, 286], [58, 314], [88, 298], [158, 302], [194, 316], [216, 284],
                        ].map(([x, y], i) => (
                          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.2} fill="#dfc79a" fillOpacity="0.58" />
                        ))}
                        {["♈︎", "♉︎", "♊︎", "♋︎", "♌︎", "♍︎", "♎︎", "♏︎", "♐︎", "♑︎", "♒︎", "♓︎"].map((sym, i) => {
                          const rad = ((i * 30 - 90) * Math.PI) / 180;
                          const gx = 120 + 95 * Math.cos(rad);
                          const gy = 176 + 95 * Math.sin(rad);
                          return (
                            <text
                              key={sym}
                              x={gx}
                              y={gy + 3}
                              textAnchor="middle"
                              fill="#dfc79a"
                              fillOpacity="0.62"
                              fontSize="8"
                              fontFamily="Georgia, serif"
                            >
                              {sym}
                            </text>
                          );
                        })}
                      </svg>

                      <div className="relative z-10 text-[9px] font-mono tracking-[0.22em] text-[#b8a37d] uppercase">
                        COLLECTOR DIGITAL PASS
                      </div>

                      <div className="relative z-10 flex flex-col items-center gap-3 my-auto py-3">
                        <BrandLockup
                          size="md"
                          variant="obsidian"
                          layout="stacked"
                          scriptMode="latin-only"
                          subtitle="ANNUAL NATAL EDITION"
                        />
                        <div className="text-[10px] font-mono tracking-[0.18em] text-[#dfc79a]/85 border-t border-[#dfc79a]/25 pt-2">
                          NO. 0088 · CELESTIAL RING
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center gap-2 text-[9.5px] font-mono tracking-[0.16em] text-[#c8b08a]/80">
                        <span className="w-2 h-2 rounded-full bg-[#6f9e95]" aria-hidden="true" />
                        <span>GENSHU.APP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CIS v7.3 Language Hierarchy & Cultural-Domain Wordmark Purity */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(["bilingual", "latin-only"] as const).map((mode) => {
                  const spec = BRAND_SCRIPT_HIERARCHY_SPECS[mode];
                  const isWestern = mode === "latin-only";
                  return (
                    <div
                      key={mode}
                      className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 ${
                        isWestern
                          ? "surface-obsidian-gold border-[#c8b08a]/30"
                          : "bg-[var(--bg-card)] border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10.5px] font-mono uppercase tracking-[0.14em] font-bold ${
                              isWestern ? "text-[#c8b08a]" : "tone-brand"
                            }`}
                          >
                            {spec.code}
                          </span>
                          <span
                            className={`text-[10.5px] font-mono px-2 py-0.5 rounded border ${
                              isWestern
                                ? "border-[#c8b08a]/35 text-[#f0ebe2] bg-[#c8b08a]/10"
                                : "border-[var(--accent-brand)]/25 text-[var(--text-main)] bg-[var(--accent-brand-bg)]"
                            }`}
                          >
                            {spec.wordmarkDisplay}
                          </span>
                        </div>
                        <h3
                          className={`font-serif-editorial text-base font-bold ${
                            isWestern ? "text-[#f0ebe2]" : "text-[var(--text-main)]"
                          }`}
                        >
                          {spec.zhTitle}
                        </h3>
                        <p
                          className={`text-[11.5px] leading-relaxed ${
                            isWestern ? "text-[#d6cfc3]" : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {spec.rule}
                        </p>
                      </div>

                      <div
                        className={`py-4 px-3 rounded-xl flex items-center justify-center border ${
                          isWestern
                            ? "bg-[#161513] border-[#c8b08a]/25"
                            : "bg-[#3a6d66] border-[#f8f5ee]/20"
                        }`}
                      >
                        <BrandLockup
                          size="sm"
                          variant={isWestern ? "obsidian" : "celadon-ground"}
                          scriptMode={mode}
                        />
                      </div>

                      <div
                        className={`text-[11px] leading-relaxed ${
                          isWestern ? "text-[#a8987e]" : "text-[var(--text-muted)]"
                        }`}
                      >
                        <span className="font-semibold">適用領域：</span>
                        {spec.domains}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Core VI Rules Strip: Clearspace, Min Size & Misuse Guardrails */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-1.5">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] tone-brand font-bold">
                    CLEARSPACE · 安全淨空
                  </div>
                  <div className="font-semibold text-[var(--text-main)]">以徽章高度 1/3 為基準 1X</div>
                  <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                    標誌四周淨空至少 1X；徽章與 GENSHU 間距 1X；中英文細豎線寬度 0.5–1px，與兩側保持等距呼吸。
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-1.5">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] tone-brand font-bold">
                    MIN SCALE · 最小尺寸降級
                  </div>
                  <div className="font-semibold text-[var(--text-main)]">橫式 28px / 獨立徽章 16px</div>
                  <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                    含副標橫式不小於 40px（印刷 42mm）；低於 28px 須改用獨立圓相徽章，16–20px 移除細框保留紅點。
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-1.5">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] tone-cinnabar font-bold">
                    GUARDRAILS · 視覺禁忌
                  </div>
                  <div className="font-semibold text-[var(--text-main)]">禁拉伸、換紅點、混底色</div>
                  <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                    禁非等比變形、更改硃砂點顏色、白底直上香檳淺金（對比不足）、改用無襯線字體，以及於塔羅等西方命理牌面混入中文「玄樞」。
                  </p>
                </div>
              </div>


              {/* CIS v7.5 VI Print Production Standards & Pre-Press Guardrails */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[var(--border-subtle)]/70 pb-3">
                  <div className="space-y-1">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] tone-brand font-bold">
                      PRINT PRODUCTION & PRE-PRESS · 印務製程標準與工藝限制
                    </div>
                    <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)]">
                      實體印刷規格、燙金公差與塔羅牌卡印前規範
                    </h3>
                  </div>
                  <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                    PDF/X-4 · 300–350 DPI · BLEED 3MM
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {VI_PRINT_PRODUCTION_SPECS.map((spec) => (
                    <div
                      key={spec.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] tone-brand font-bold">
                          {spec.code}
                        </span>
                      </div>
                      <div className="font-semibold text-[var(--text-main)]">{spec.title}</div>
                      <div className="font-mono text-[10.5px] tone-gold">{spec.metrics}</div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                        {spec.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Vector SVG Asset Downloads */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-[var(--text-main)]">
                    官方向量識別套件（SVG 原始檔）
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    涵蓋陽版、陰版、特仕黑金版，以及橫式典籍主標與置中雙層典藏標。
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { href: "/brand/genshu-lockup-celadon.svg", label: "青瓷底橫式" },
                    { href: "/brand/genshu-lockup-stacked-celadon.svg", label: "青瓷底置中" },
                    { href: "/brand/genshu-lockup-white.svg", label: "白底橫式" },
                    { href: "/brand/genshu-lockup-stacked-white.svg", label: "白底置中" },
                    { href: "/brand/genshu-lockup-gold.svg", label: "黑底橫式" },
                    { href: "/brand/genshu-lockup-stacked-gold.svg", label: "黑底置中" },
                  ].map((asset) => (
                    <a
                      key={asset.href}
                      href={asset.href}
                      download
                      className="text-[11px] px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)]/50 text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1 transition-colors"
                    >
                      <Download className="w-3 h-3 tone-brand" />
                      <span>{asset.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

<div id="faq" className="scroll-mt-24 pt-4 space-y-5">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                  07 · 常見問答
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.04em] text-[var(--text-main)]">
                  關於玄樞，你可能想問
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
                        className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer touch-manipulation"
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
                        <p className="mt-2.5 text-xs sm:text-sm leading-[1.9] text-[var(--text-secondary)] pr-6">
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
                <span>START HERE</span>
              </div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold">
                走進你的隨身自我覺察書房
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-[1.85]">
                在喧囂的日常裡替自己留一點安靜片刻——從 APP 首頁查看今日節奏，或直接排盤對照東西方十套體系。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/home"
                  className="btn-imperial btn-tactile px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 touch-manipulation"
                >
                  <Home className="w-4 h-4" />
                  <span>進入 APP 首頁</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/"
                  className="btn-secondary btn-tactile px-5 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-1.5 touch-manipulation"
                >
                  <Sparkles className="w-4 h-4 tone-gold" />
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
