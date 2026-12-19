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
  { id: "etymology", label: "命名起源" },
  { id: "story", label: "品牌故事" },
  { id: "philosophy", label: "命理觀點" },
  { id: "vows", label: "五大原則" },
  { id: "how-it-helps", label: "實際用途" },
  { id: "companions", label: "書房靈獸" },
  { id: "faq", label: "常見問答" },
] as const;

type BrandSectionId = (typeof BRAND_SECTIONS)[number]["id"];

const MASCOT_IDS: MascotId[] = ["xuanhu", "shuhe", "yaoni"];

const BRAND_FAQS = [
  {
    q: "GENSHU · 玄樞和一般命理網站有什麼不同？",
    a: "玄樞把命理當成一份清醒、可查證的「自我參照手冊」。底層全由天文曆法公式即時計算，不靠隨機套話或焦慮行銷，並把東西方十套體系放在同一個畫面對照，讓你能從多個角度讀懂自己的特質與節奏。",
  },
  {
    q: "為什麼要同時整合東方與西方命理體系？",
    a: "單一派別難免有視角盲區。東方系統（八字、紫微、易經、奇門、大六壬）擅長描繪外在環境與流年氣候；西方系統（西洋星盤、人類圖、基因天命、卡巴拉、塔羅盧恩）擅長照見內在動機與心理步調。並排對照時，共通點能給你篤定，差異處則能帶來新的理解。",
  },
  {
    q: "玄樞的排盤是用 AI 算出來的嗎？",
    a: "不是。所有干支、節氣、宮位、四化與行星度數 100% 由確定性天文曆法程式即時計算，絕不交給語言模型憑印象猜測，因此同一組生辰無論重算幾次，結果都完全一致。",
  },
  {
    q: "如果不知道確切出生時辰，也可以使用嗎？",
    a: "可以。排盤時只要勾選「不確定時辰」，系統會自動把分析重心移往不受時辰影響的年、月、日柱與行星位置，並清楚提示目前的參考範圍，不必為了猜時辰而困擾。",
  },
  {
    q: "「活盤實驗室」和一般靜態命盤有什麼差別？",
    a: "傳統命盤只看你出生那一刻的先天底色，但每個人後天的經歷與習慣都會改變狀態。活盤實驗室透過簡單的情境問答與日常紀錄，幫你把後天狀態疊加回盤面，讓運勢提醒越用越貼近現在的你。",
  },
  {
    q: "我的生日與親友檔案會被上傳或外流嗎？",
    a: "不會。免註冊就能直接使用，所有生辰資料、收藏檔案與日常打卡預設都只儲存在你自己的手機或電腦瀏覽器裡，我們不販售個資，也不做廣告追蹤。",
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

            <blockquote className="inline-block max-w-full reading-well rounded-xl px-5 sm:px-6 py-3 border border-[var(--border-subtle)] text-sm sm:text-base font-serif-editorial tracking-[0.1em] text-[var(--text-main)]">
              「{BRAND_IDENTITY.cisMotto}」
            </blockquote>

            {/* Brand Architectural Proof Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-1">
              {[
                { num: "天文實算", label: "依出生地自動校準真太陽時" },
                { num: "東西十脈", label: "東方五派 × 西方五派並觀" },
                { num: "白話原典", label: "古典脈絡轉譯為生活語言" },
                { num: "本機私密", label: "免註冊體驗・資料留裝置" },
              ].map((stat) => (
                <div
                  key={stat.num}
                  className="surface-card rounded-xl px-3.5 py-3 border border-[var(--border-subtle)] text-center space-y-0.5"
                >
                  <div className="font-serif-editorial font-bold text-sm sm:text-base tone-brand">
                    {stat.num}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>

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
                  <p>{BRAND_IDENTITY.manifestoBody}</p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] surface-card">
                  <img
                    src="/brand/landing-dual-mirror.jpg"
                    alt="東方羅經與西洋星盤雙鏡映照概念視覺"
                    className="w-full aspect-[4/3] object-cover"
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

        {/* 5. Section 03: Seven Pillars of Destiny */}
        <section id="philosophy" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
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

          {/* Editorial Study Desk Atmosphere Plate */}
          <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_18px_44px_-24px_rgba(24,36,34,0.22)]">
            <div className="aspect-[16/8.5] sm:aspect-[24/9] w-full overflow-hidden">
              <img
                src="/brand/brand-study-ritual.jpg"
                alt="GENSHU 玄樞 — 晨光中的青瓷茶盞、亞麻筆記本與黃銅羅盤書桌"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center dark:brightness-[0.82] dark:contrast-[1.06]"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/92 text-[11px] font-mono tracking-[0.12em] text-[var(--text-muted)]">
              <span>日常書房參照｜把東西方曆法融入真實生活節奏</span>
              <span className="hidden sm:inline">GENSHU · 玄樞</span>
            </figcaption>
          </figure>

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
                打開屬於你的個人命理書房
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-[1.85]">
                從 APP 首頁查看今日運勢與書房靈獸，或前往產品介紹快速起盤，探索完整的東西方命理對照。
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
