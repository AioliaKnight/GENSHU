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
import { MascotStandingScene } from "@/components/common/MascotStandingScene";
import { GenshuSeal } from "@/components/common/GenshuSeal";
import { SiteMasthead } from "@/components/layout/SiteMasthead";
import { BRAND_IDENTITY } from "@/lib/brand";
import { GENSHU_MASCOT_TRIO, type MascotId } from "@/lib/mascot/genshuTrioProfile";
import { STORAGE_KEYS, applySavedTheme } from "@/lib/storage";
import { ArrowRight, ChevronDown, Compass, ShieldCheck } from "lucide-react";

const STORY_SECTIONS = [
  { id: "etymology", label: "命名起源" },
  { id: "story", label: "品牌故事" },
  { id: "pillars", label: "四個支柱" },
  { id: "companions", label: "書房靈獸" },
  { id: "vows", label: "承諾與問答" },
] as const;

type StorySectionId = (typeof STORY_SECTIONS)[number]["id"];

const MASCOT_IDS: MascotId[] = ["xuanhu", "shuhe", "yaoni"];

export function BrandPageClient() {
  const [isYin, setIsYin] = useState(false);
  const [activeSection, setActiveSection] = useState<StorySectionId>("etymology");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTaId, setActiveTaId] =
    useState<(typeof BRAND_IDENTITY.taFaqGroups)[number]["id"]>("career");
  const [openFaqKey, setOpenFaqKey] = useState<string | null>("career-0");

  const activeTaGroup =
    BRAND_IDENTITY.taFaqGroups.find((g) => g.id === activeTaId) ??
    BRAND_IDENTITY.taFaqGroups[0];

  useEffect(() => {
    try {
      setIsYin(applySavedTheme());
    } catch {
      setIsYin(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 140;
      let current: StorySectionId = "etymology";
      for (const sec of STORY_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= y) current = sec.id;
      }
      setActiveSection(current);

      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0
      );
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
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
    <div
      id="top"
      className="min-h-[100dvh] flex flex-col relative bg-[var(--bg-page)] text-[var(--text-main)]"
    >
      <CelestialArchivalBackdrop />

      {/* Top Masthead */}
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-40"
        left={
          <Link
            href="/"
            className="flex items-center min-w-0 min-h-[40px] group"
            title="返回 GENSHU · 玄樞首頁"
          >
            <BrandLockup size="md" variant="seal" interactive />
          </Link>
        }
        center={
          <nav
            aria-label="品牌故事章節導覽"
            className="hidden md:flex items-center gap-1 rounded-full px-1.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-card)]/70"
          >
            {STORY_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`px-3 py-1 rounded-full text-xs transition-colors ${
                    isActive
                      ? "bg-[var(--accent-brand)] text-[var(--bg-page)] font-medium"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>
        }
        right={
          <div className="flex items-center gap-2">
            <TaijiThemeToggle isYin={isYin} onToggle={toggleTheme} />
            <Link
              href="/home"
              className="inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium touch-manipulation bg-[var(--accent-brand)] text-[var(--bg-page)] hover:opacity-90 transition-opacity"
            >
              <span>開始排盤</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      {/* Reading progress hairline */}
      <div
        aria-hidden="true"
        className="sticky top-14 z-30 h-[2px] w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[var(--accent-gold)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main className="relative z-10 flex-1">
        {/* Opening Hero — Quiet Museum Editorial Cover */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-8 sm:pt-14 sm:pb-10 text-center space-y-5">
          <div className="flex justify-center">
            <BrandEmblem size={44} />
          </div>

          <p className="text-xs tracking-[0.22em] uppercase text-[var(--accent-brand)]">
            {BRAND_IDENTITY.brandStory.eyebrow}
          </p>

          <h1 className="font-serif-editorial text-3xl sm:text-5xl leading-[1.24] tracking-tight text-[var(--text-main)]">
            {BRAND_IDENTITY.brandStory.headline}
          </h1>

          <p className="max-w-2xl mx-auto text-[15px] sm:text-base leading-[1.9] text-[var(--text-secondary)]">
            {BRAND_IDENTITY.brandStory.subheadline}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/home"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--accent-brand)] text-[var(--bg-page)] hover:opacity-90 transition-opacity"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>免費排盤・看懂自己的命盤</span>
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors"
            >
              <span>查閱典籍與天文實算方法</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="pt-4">
            <SongColophonRule caption={BRAND_IDENTITY.cisMotto} />
          </div>
        </section>

        {/* Chapter 01 — Etymology: Why GENSHU · 玄樞 */}
        <section
          id="etymology"
          className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6"
        >
          <header className="space-y-2 max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[var(--accent-brand)]">
              CHAPTER I · {BRAND_IDENTITY.brandEtymology.eyebrow}
            </p>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--text-main)]">
              {BRAND_IDENTITY.brandEtymology.title}
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.85] text-[var(--text-secondary)]">
              {BRAND_IDENTITY.brandEtymology.lead}
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BRAND_IDENTITY.brandEtymology.items.map((item) => (
              <article
                key={item.glyph}
                className="surface-card rounded-lg p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif-editorial text-2xl sm:text-3xl text-[var(--accent-brand)]">
                      {item.glyph}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {item.roman}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--accent-gold)]">
                    {item.source}
                  </p>
                </div>
                <p className="text-sm leading-[1.8] text-[var(--text-secondary)]">
                  {item.meaning}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Chapter 02 — Brand Story, Founder's Letter & Three-Act Chronicle */}
        <section
          id="story"
          className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-card)]/40 py-8 sm:py-10"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main Story Narrative */}
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs tracking-[0.18em] text-[var(--accent-brand)]">
                  CHAPTER II · 品牌故事
                </p>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--text-main)]">
                  在喧囂的命理網頁之外，留一張安靜的書桌
                </h2>
                <div className="space-y-4 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <p className="pt-2 font-serif-editorial text-base text-[var(--text-main)] border-l-2 border-[var(--accent-gold)] pl-4">
                  {BRAND_IDENTITY.brandStory.closingMotto}
                </p>
              </div>

              {/* Founder's Letter Folio */}
              <aside className="lg:col-span-5 surface-card rounded-lg p-5 sm:p-6 border border-[var(--border-strong)] space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs tracking-[0.16em] text-[var(--accent-brand)]">
                      {BRAND_IDENTITY.founderLetter.eyebrow}
                    </p>
                    <h3 className="font-serif-editorial text-xl text-[var(--text-main)]">
                      {BRAND_IDENTITY.founderLetter.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded border border-[var(--accent-cinnabar)] text-[var(--accent-cinnabar)] font-serif-editorial text-sm flex items-center justify-center shrink-0"
                  >
                    {BRAND_IDENTITY.founderLetter.sealChar}
                  </span>
                </div>

                <div className="space-y-3 text-sm leading-[1.88] text-[var(--text-secondary)]">
                  {BRAND_IDENTITY.founderLetter.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <GenshuSeal size={56} />
                  <p className="text-right text-xs text-[var(--text-muted)]">
                    — {BRAND_IDENTITY.founderLetter.signature}
                  </p>
                </div>
              </aside>
            </div>

            {/* Three-Act Chronicle */}
            <div className="space-y-3 pt-2">
              <p className="text-xs tracking-[0.16em] text-[var(--text-muted)]">
                玄樞三幕・從起心動念到日常活盤
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.brandChronicle.map((act) => (
                  <div
                    key={act.numeral}
                    className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs text-[var(--accent-brand)]">
                      <span className="font-serif-editorial text-base text-[var(--accent-gold)]">
                        {act.numeral}
                      </span>
                      <span>{act.phase}</span>
                    </div>
                    <h3 className="font-serif-editorial text-base text-[var(--text-main)]">
                      {act.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.78] text-[var(--text-secondary)]">
                      {act.narrative}
                    </p>
                    <p className="pt-1 text-xs text-[var(--text-muted)]">
                      {act.milestone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 03 — Four Pillars (Option A) */}
        <section
          id="pillars"
          className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6"
        >
          <header className="space-y-2 max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[var(--accent-brand)]">
              CHAPTER III · 玄樞談的四件事
            </p>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--text-main)]">
              命理、心理、AI、生活
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.85] text-[var(--text-secondary)]">
              我們不把命理做成神秘黑箱，也不把 AI 包裝成神諭。每一項功能都圍繞這四個邊界展開。
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BRAND_IDENTITY.pillars.map((pillar) => (
              <article
                key={pillar.id}
                className="surface-card rounded-lg p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[var(--accent-brand)] font-medium">
                      {pillar.code}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {pillar.english}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-lg text-[var(--text-main)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-[1.82] text-[var(--text-secondary)]">
                    {pillar.summary}
                  </p>
                </div>
                <p className="pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--accent-gold)]">
                  {pillar.evidence}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Chapter 04 — Three Study Companions (4:5 Standing Artwork, No Internal VI Dump) */}
        <section
          id="companions"
          className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-card)]/40 py-8 sm:py-10"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
            <header className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.18em] text-[var(--accent-brand)]">
                CHAPTER IV · 書房裡的同行者
              </p>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--text-main)]">
                玄小狐、樞小鶴、窯小猊——陪你讀盤的三位書房靈獸
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                白晝素宣與夜間墨硯之間，三位書房靈獸依著不同情境輪流陪你：有的直率點題，有的溫潤緩解，有的替你把散落線索收束成一句記得住的提醒。
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {MASCOT_IDS.map((id) => {
                const m = GENSHU_MASCOT_TRIO[id];
                return (
                  <article
                    key={m.id}
                    className="surface-card rounded-lg p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4 overflow-hidden"
                  >
                    <MascotStandingScene
                      mascot={m}
                      className="-mx-5 -mt-5 aspect-[5/6] sm:aspect-[4/5] w-[calc(100%+2.5rem)]"
                    />
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif-editorial text-lg text-[var(--text-main)]">
                          {m.nameZh}
                        </h3>
                        <span className="text-xs text-[var(--accent-brand)]">
                          {m.epithet}
                        </span>
                      </div>
                      <p className="text-[13.5px] leading-[1.78] text-[var(--text-secondary)]">
                        {m.personality}
                      </p>
                      <p className="pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                        「{m.signatureMotto}」
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Chapter 05 — Five Commitments + Audience FAQ */}
        <section
          id="vows"
          className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8"
        >
          <div className="space-y-5">
            <header className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.18em] text-[var(--accent-brand)]">
                CHAPTER V · 承諾與邊界
              </p>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--text-main)]">
                我們對每一位讀者的五個約定
              </h2>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {BRAND_IDENTITY.brandVows.map((vow) => (
                <div
                  key={vow.code}
                  className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif-editorial text-[var(--accent-gold)]">
                      {vow.code}
                    </span>
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[var(--accent-brand)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif-editorial text-[15px] text-[var(--text-main)]">
                    {vow.title}
                  </h3>
                  <p className="text-[13px] leading-[1.75] text-[var(--text-secondary)]">
                    {vow.promise}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Audience-Centered FAQ */}
          <div id="faq" className="scroll-mt-24 pt-6 border-t border-[var(--border-subtle)] space-y-5">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] text-[var(--accent-brand)]">
                READER GUIDE · 常見問答
              </p>
              <h3 className="font-serif-editorial text-xl sm:text-2xl text-[var(--text-main)]">
                依照你此刻的處境，看看玄樞怎麼陪你
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="依讀者情境篩選常見問答">
              {BRAND_IDENTITY.taFaqGroups.map((group) => {
                const selected = group.id === activeTaId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveTaId(group.id);
                      setOpenFaqKey(`${group.id}-0`);
                    }}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs transition-colors border touch-manipulation ${
                      selected
                        ? "bg-[var(--accent-brand)] text-[var(--bg-page)] border-[var(--accent-brand)] font-medium"
                        : "bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-brand)]"
                    }`}
                  >
                    {group.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <p className="text-sm text-[var(--text-secondary)]">
                  {activeTaGroup.howGenshuHelps}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeTaGroup.recommendedPath.map((step) => (
                    <Link
                      key={step.href}
                      href={step.href}
                      className="inline-flex min-h-[36px] items-center text-xs px-3 py-1 rounded-full border border-[var(--border-subtle)] text-[var(--accent-brand)] hover:border-[var(--accent-brand)] transition-colors"
                    >
                      {step.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                {activeTaGroup.faqs.map((faq, idx) => {
                  const key = `${activeTaGroup.id}-${idx}`;
                  const isOpen = openFaqKey === key;
                  return (
                    <div key={key} className="py-2 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaqKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[44px] py-1.5 flex items-center justify-between gap-3 text-left"
                      >
                        <span className="text-sm font-medium text-[var(--text-main)]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-[13.5px] leading-[1.82] text-[var(--text-secondary)]">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Closing Invitation */}
          <div className="surface-card rounded-lg p-6 sm:p-8 border border-[var(--border-strong)] text-center space-y-4">
            <p className="text-xs tracking-[0.2em] text-[var(--accent-brand)]">
              GENSHU · 玄樞
            </p>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--text-main)]">
              命盤看的是季節，日子要自己過。
            </h2>
            <p className="max-w-xl mx-auto text-sm leading-[1.85] text-[var(--text-secondary)]">
              免註冊、免費排盤，你的出生資料預設只留在自己的裝置。準備好的時候，打開這面安靜的明鏡，看完就關掉頁面，好好過今天。
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/home"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--accent-brand)] text-[var(--bg-page)] hover:opacity-90 transition-opacity"
              >
                <span>進入玄樞書房</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors"
              >
                <span>查看免費與會員方案</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>{BRAND_IDENTITY.fullName} — {BRAND_IDENTITY.cisMotto}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/research" className="hover:text-[var(--text-main)] transition-colors">
              演算與典籍
            </Link>
            <Link href="/trust" className="hover:text-[var(--text-main)] transition-colors">
              信任與方法
            </Link>
            <Link href="/wiki" className="hover:text-[var(--text-main)] transition-colors">
              命理百科
            </Link>
            <Link href="/privacy" className="hover:text-[var(--text-main)] transition-colors">
              隱私權政策
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-main)] transition-colors">
              服務條款
            </Link>
            <Link href="/support" className="hover:text-[var(--text-main)] transition-colors">
              支援中心
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
