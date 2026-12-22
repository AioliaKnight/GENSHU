"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BrandEmblem, BrandLockup, SongColophonRule, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { SongCornerMarks, SongVermilionChop } from "@/components/common/EditorialPrimitives";
import {
  QuickBirthChartBar,
  type QuickBirthPreviewSnapshot,
} from "@/components/common/birth-profile/QuickBirthChartBar";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import {
  MASTHEAD_NAV_ITEM_ACTIVE,
  MASTHEAD_NAV_ITEM_BASE,
  MASTHEAD_NAV_ITEM_IDLE,
  MASTHEAD_NAV_TRACK_CLASS,
  SiteMasthead,
} from "@/components/layout/SiteMasthead";
import { NAV_GROUPS } from "@/components/layout/MobileBottomNav";
import { BRAND_IDENTITY } from "@/lib/brand";
import { SUB_BRAND_KILN_PALETTE } from "@/lib/palette";
import { PRICING_PLANS } from "@/lib/entitlements";
import { SUBSCRIPTION_COMPLIANCE_SUMMARY } from "@/lib/legal";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { getPathForTab, resolveTabFromLocation } from "@/lib/seoRoutes";
import { STORAGE_KEYS, applySavedTheme, writeThemeMode } from "@/lib/storage";
import { markAppHomeSession } from "@/lib/useIsStandalonePwa";
import { useAuthSession } from "@/lib/useAuthSession";
import { AccountStatusPill } from "@/components/common/AccountStatusPill";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Cloud,
  HeartHandshake,
  Home,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";

const GUIDED_SCENARIOS = [
  {
    code: "01",
    eyebrow: "時機與活盤預測",
    title: "轉職、談薪或創業——今年適合衝刺，還是先蓄力？",
    desc: "對照八字、紫微與 30 天節奏，看何時推進、何時留白。",
    primaryLabel: "體驗活盤實驗室",
    primaryHref: "/living-chart",
    secondaryLabel: "看 45 年運勢線",
    secondaryHref: "/kline",
    icon: Briefcase,
    toneClass: "tone-brand",
  },
  {
    code: "02",
    eyebrow: "感情與人際",
    title: "想看懂你與伴侶、合作夥伴的相處節奏",
    desc: "並排兩人的八字、紫微與星盤，看互補與摩擦。",
    primaryLabel: "做雙人合盤",
    primaryHref: "/compat",
    secondaryLabel: "看感情人際",
    secondaryHref: "/personal",
    icon: HeartHandshake,
    toneClass: "tone-terracotta",
  },
  {
    code: "03",
    eyebrow: "當下抉擇",
    title: "心裡正卡在一個決定，想立刻理出頭緒",
    desc: "免生日。抽塔羅或起一卦，收斂成下一步。",
    primaryLabel: "抽偉特塔羅",
    primaryHref: "/tarot",
    secondaryLabel: "用易經占一卦",
    secondaryHref: "/iching",
    icon: Wand2,
    toneClass: "tone-starlight",
  },
] as const;

const THREE_STEP_RITUAL = [
  {
    step: "01",
    en: "輸入生日",
    title: "填寫生辰，自動校準真太陽時",
    desc: "依出生城市校準；不知道時辰也能算。",
  },
  {
    step: "02",
    en: "先看重點",
    title: "先看總覽，讀懂底色與今年節奏",
    desc: "一頁看懂強項、今年方向與節奏轉折。",
  },
  {
    step: "03",
    en: "活盤校準",
    title: "記錄日常，越看越貼近",
    desc: "記錄日常狀態，讓節奏建議更貼近你。",
  },
] as const;

const FLAGSHIP_TRIO = [
  {
    code: "APP 01",
    kiln: "flagship" as const,
    brand: "GENSHU · LIVING",
    kilnName: SUB_BRAND_KILN_PALETTE.flagship.kilnName,
    swatchHex: SUB_BRAND_KILN_PALETTE.flagship.tileHex,
    pillClass: "pill-jade",
    toneClass: "tone-brand",
    title: "活盤實驗室・30 天預測",
    desc: "十脈底圖加日常回饋，看未來 30 天節奏。",
    href: "/living-chart",
    tag: "動態校準",
  },
  {
    code: "APP 02",
    kiln: "bazi" as const,
    brand: SUB_BRAND_KILN_PALETTE.bazi.lockupName,
    kilnName: SUB_BRAND_KILN_PALETTE.bazi.kilnName,
    swatchHex: SUB_BRAND_KILN_PALETTE.bazi.tileHex,
    pillClass: "pill-cinnabar",
    toneClass: "tone-cinnabar",
    title: "真太陽時・子平八字",
    desc: "真太陽時校準，白話看底色與 45 年起伏。",
    href: "/bazi",
    tag: "經典入門",
  },
  {
    code: "APP 04",
    kiln: "tarot" as const,
    brand: SUB_BRAND_KILN_PALETTE.tarot.lockupName,
    kilnName: SUB_BRAND_KILN_PALETTE.tarot.kilnName,
    swatchHex: SUB_BRAND_KILN_PALETTE.tarot.tileHex,
    pillClass: "pill-starlight",
    toneClass: "tone-starlight",
    title: "78 張經典偉特塔羅",
    desc: "免生日抽牌，收斂成具體行動建議。",
    href: "/tarot",
    tag: "免生日即抽",
  },
] as const;

const DAILY_LINES = [
  "看完，關掉頁面，好好生活。",
  "命盤是地圖，不是住處；看懂了，就出發。",
  "今天的答案夠了，剩下的交給日子。",
  "順風張帆，逆風修船，其餘時間好好過日子。",
  "看懂自己的季節，就不用羨慕別人的天氣。",
  "答案不在下一頁，在你接下來的選擇裡。",
  "把命盤收好，把晚餐吃好。",
] as const;

const LANDING_FAQS = [
  {
    q: "不知道自己幾點出生，也能看盤嗎？",
    a: "可以。勾選「不確定時辰」，改用不依賴精確時辰的項目判讀，不硬湊結果。",
  },
  {
    q: "八字、紫微跟星座講法不一樣時，該聽哪一邊？",
    a: "東方看環境與時機，西方看內心與步調。兩邊並排、標明來源，不強制統一。",
  },
  {
    q: "「身弱」「化忌」「空宮」是不是命不好？",
    a: "不是。身弱擅長借力，化忌標記最在意的功課，空宮代表可塑性高；每項提醒都附行動建議。",
  },
  {
    q: "生日與姓名會被上傳或用來投放廣告嗎？",
    a: "不會。免註冊可用，資料預設只留本機，不投放廣告、不販售、不追蹤。",
  },
  {
    q: "免費與付費差在哪裡？",
    a: "免費含總覽、基礎排盤、塔羅易經與百科；付費解鎖長線報告與深度判讀。對照表見定價頁。",
  },
] as const;

export function LandingPageClient() {
  const router = useRouter();
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [hasSavedProfile, setHasSavedProfile] = useState(false);
  const [isYin, setIsYin] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [dailyLine, setDailyLine] = useState<string>(DAILY_LINES[0]);
  const [activeSection, setActiveSection] = useState<"top" | "guide" | "modules" | "pricing" | "faq">("top");
  const { session: authSession } = useAuthSession();
  const authUser = authSession.user;

  // Live snapshot synced from QuickBirthChartBar to Hero preview card
  const [previewSnapshot, setPreviewSnapshot] = useState<QuickBirthPreviewSnapshot>({
    name: "",
    gender: "female",
    dateLabel: "陽曆 1993-08-18",
    timeLabel: "09:30 巳時",
    cityLabel: "台北",
    hasSavedMemory: false,
  });

  // Backward compatibility: auto-redirect legacy /?tab=xxx bookmarks to canonical routes
  useEffect(() => {
    if (typeof window === "undefined") return;
    markAppHomeSession(false);
    const legacyTab = resolveTabFromLocation("/", window.location.search);
    if (legacyTab) {
      router.replace(getPathForTab(legacyTab));
      return;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.LAST_FORM);
      if (saved) setHasSavedProfile(true);
      setIsYin(applySavedTheme());
      const now = new Date();
      const dayIndex = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
      setDailyLine(DAILY_LINES[dayIndex % DAILY_LINES.length]);
    } catch {
      // ignore
    }

    // Session hydration & bfcache/visibility re-validation handled by useAuthSession()
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sectionIds = ["guide", "modules", "pricing", "faq"] as const;
    setPortalTarget(document.body);
    const onScroll = () => {
      const y = window.scrollY;
      const distFromBottom = document.documentElement.scrollHeight - (y + window.innerHeight);
      if (y < 280) {
        setShowMobileDock(false);
        setActiveSection("top");
        return;
      }
      let current: "top" | "guide" | "modules" | "pricing" | "faq" = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
      setShowMobileDock(y > 1200 && distFromBottom > 340 && current !== "pricing" && current !== "faq");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    writeThemeMode(next ? "ink" : "paper");
  };



  const activeLayer = NAV_GROUPS[activeLayerIdx] ?? NAV_GROUPS[0];

  return (
    <div id="top" className="min-h-[100dvh] flex flex-col relative">
      {/* 1. Unified Song-Edition Brand Masthead */}
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-40"
        left={
          <Link href="/" className="flex items-center shrink-0 group">
            <BrandLockup size="md" variant="seal" interactive />
          </Link>
        }
        center={
          <nav
            aria-label="首頁區塊導覽"
            className={`hidden lg:flex ${MASTHEAD_NAV_TRACK_CLASS}`}
          >
            {(
              [
                { id: "top", label: "快速開始" },
                { id: "guide", label: "使用情境" },
                { id: "modules", label: "全部功能" },
                { id: "pricing", label: "方案介紹" },
                { id: "faq", label: "常見問題" },
              ] as const
            ).map((navItem) => {
              const isActive = activeSection === navItem.id;
              return (
                <a
                  key={navItem.id}
                  href={`#${navItem.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`${MASTHEAD_NAV_ITEM_BASE} ${
                    isActive ? MASTHEAD_NAV_ITEM_ACTIVE : MASTHEAD_NAV_ITEM_IDLE
                  }`}
                >
                  {navItem.label}
                </a>
              );
            })}
            <span className="h-3.5 w-px bg-[var(--border-subtle)] mx-0.5 shrink-0" aria-hidden="true" />
            <Link
              href="/brand"
              className={`${MASTHEAD_NAV_ITEM_BASE} ${MASTHEAD_NAV_ITEM_IDLE}`}
            >
              品牌介紹
            </Link>
          </nav>
        }
        right={
          <>
            <Link
              href="/home"
              aria-label="前往 APP 首頁"
              title="前往 APP 首頁"
              className="inline-flex min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-[3px] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)]/80 xl:border-transparent transition-colors btn-tactile whitespace-nowrap shrink-0"
            >
              <Home className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span className="hidden min-[380px]:inline xl:hidden">APP</span>
              <span className="hidden xl:inline">APP 首頁</span>
            </Link>
            <AccountStatusPill
              loaded={authSession.loaded}
              user={authUser}
              accountHref="/login?returnTo=/"
              loginHref="/login?returnTo=/"
              variant="pill"
              compactNameBelowXl
            />
            <Link
              href={hasSavedProfile ? "/overview" : "/onboarding"}
              className="hidden sm:inline-flex min-h-[36px] btn-imperial btn-tactile px-3.5 sm:px-4 py-1.5 rounded-[3px] text-xs font-semibold items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </>
        }
      />

      <main id="main-content" className="flex-1">
        {/* 2. Studio-Aligned Xuan-Paper & Armillary Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]/80">
          {/* Subtle Sumi-e Ink Wash Backdrop matching Studio Pages */}
          <CelestialArchivalBackdrop motif="sumi" className="opacity-35" />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left 7 Cols: Editorial Typography & Metrics */}
              <div className="on-dark lg:col-span-7 space-y-6 order-1">
                <div className="inline-flex items-center gap-2.5 text-[11.5px] font-display-latin tracking-[0.2em] uppercase text-[var(--text-muted)]">
                  <span
                    className="w-6 h-[1.5px] shrink-0"
                    style={{ backgroundColor: "var(--accent-brand)" }}
                    aria-hidden="true"
                  />
                  <span>GENSHU · 玄樞 — 天文實算 × 東西十脈</span>
                </div>

                <div className="space-y-5">
                  <h1 className="font-serif-editorial text-[34px] sm:text-[48px] lg:text-[54px] font-semibold tracking-[0.03em] leading-[1.2] text-[var(--text-main)] text-balance">
                    在喧囂的日常裡
                    <span className="block mt-2 font-serif-editorial font-medium tone-brand text-[24px] sm:text-[34px] lg:text-[38px] tracking-[0.06em] leading-[1.3]">
                      留一面真正懂你的安靜明鏡
                    </span>
                  </h1>

                  <p className="editorial-prose text-[14.5px] sm:text-[15.5px] text-[var(--text-secondary)] max-w-[54ch]">
                    依出生時刻與地點，對照東西方十套系統，用白話看懂你的底色與今年節奏。
                  </p>
                </div>

                {/* Primary & Secondary CTAs (Single Clear Path: Newcomer -> /onboarding, Returning -> /overview) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={hasSavedProfile ? "/overview" : "/onboarding"}
                    className="btn-imperial btn-tactile px-6 py-3.5 rounded-[4px] text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/tarot"
                    className="btn-secondary btn-tactile px-5 py-3.5 rounded-[4px] text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 tone-brand" />
                    <span>免生日，先抽塔羅</span>
                  </Link>
                </div>

                {/* Quiet Trust Hairline */}
                <div className="relative flex flex-wrap items-center gap-x-4 gap-y-1.5 py-1 leading-relaxed text-[11.5px] text-[var(--text-muted)]">
                  <span>免註冊即可使用</span>
                  <span className="hidden sm:inline opacity-35" aria-hidden="true">·</span>
                  <span>依出生地校準真太陽時</span>
                  <span className="hidden sm:inline opacity-35" aria-hidden="true">·</span>
                  <span>資料預設留存本機</span>
                </div>

                {/* Three entry routes */}
                <p className="text-[13px] leading-relaxed text-[var(--text-secondary)] max-w-[52ch]">
                  十套系統並列，各自標明依據；結論不同也如實保留，由你判斷。
                </p>
                <nav aria-label="快速入口" className="grid grid-cols-3 border-y border-[var(--border-subtle)] divide-x divide-[var(--border-subtle)]">
                  {[
                    { label: "看我的總覽", desc: "底色與今年節奏", href: hasSavedProfile ? "/overview" : "/onboarding" },
                    { label: "抽一張塔羅", desc: "免生日，立刻開始", href: "/tarot" },
                    { label: "讀典籍百科", desc: "原典白話查得到", href: "/wiki" },
                  ].map((r) => (
                    <Link key={r.label} href={r.href} className="py-3.5 px-2 sm:px-4 group min-h-[44px]">
                      <span className="font-serif-editorial text-sm sm:text-base text-[var(--text-main)] group-hover:tone-brand transition-colors">{r.label}</span>
                      <span className="mt-0.5 block text-[11.5px] text-[var(--text-muted)]">{r.desc}</span>
                    </Link>
                  ))}
                </nav>
                <p className="text-[11.5px] tracking-[0.08em] text-[var(--text-muted)]">{KB_MANIFEST.dbFileCount} 部典籍 · 十套系統對照 · 二十個功能</p>
              </div>

              {/* Right 5 Cols: Studio-Consistent Antique-Frame Armillary + Live Dossier Preview */}
              <div className="lg:col-span-5 order-2">
                <div className="antique-frame rounded-[3px] overflow-hidden flex flex-col hover:border-[var(--accent-brand)]/45 transition-colors duration-200">
                  {/* Authentic Xuan-Paper / Pine-Soot Armillary Sphere Visual (Auto Yang/Yin Swap) */}
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)]/80">
                    <Image src={isYin ? "/brand/landing-hero-night.jpg" : "/brand/landing-hero-day.jpg"} alt="渾天儀與星軌水墨圖" fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-right" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/35 to-transparent px-4 pb-3.5 pt-12">
                      <p className="text-[11.5px] tracking-[0.18em] text-white/75">今日一句</p>
                      <p className="mt-1 font-serif-editorial text-[15px] sm:text-base leading-relaxed text-white">{dailyLine}</p>
                      <p className="mt-1.5 text-[11.5px] text-white/70">八字 · 紫微 · 易經 · 星盤 · 人類圖 · 塔羅，十套系統同一頁對照</p>
                    </div>
                  </div>

                  {/* Live Synchronized Dossier Specimen matching Studio BirthProfileForm */}
                  <div className="p-4 sm:p-5 space-y-3 bg-[var(--bg-card)]/92">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-[3px] flex items-center justify-center font-serif-editorial font-semibold text-sm shrink-0 ${
                            previewSnapshot.gender === "male"
                              ? "monogram-seal-male"
                              : "monogram-seal-female"
                          }`}
                        >
                          {(previewSnapshot.name || "緣").slice(0, 1)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-serif-editorial text-sm font-semibold text-[var(--text-main)] truncate">
                              {previewSnapshot.name || "你的專屬命盤"}
                            </span>
                            <span className="text-[11.5px] px-1.5 py-0.5 rounded-md surface-elevated text-[var(--text-muted)] font-semibold">
                              {previewSnapshot.gender === "male" ? "男性" : "女性"}
                            </span>
                          </div>
                          <div className="text-xs font-mono text-[var(--text-muted)] truncate">
                            {previewSnapshot.dateLabel} · {previewSnapshot.timeLabel} · {previewSnapshot.cityLabel}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11.5px] font-mono px-2 py-0.5 rounded-full pill-jade font-semibold shrink-0">
                        {hasSavedProfile || previewSnapshot.hasSavedMemory ? "我的命盤" : "範例預覽"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11.5px]">
                      <div className="rounded-[3px] px-3 py-2 surface-elevated border border-[var(--border-subtle)]">
                        <div className="text-[11.5px] text-[var(--text-muted)]">東方看大環境與時機</div>
                        <div className="font-semibold tone-jade mt-0.5">順風推進期</div>
                      </div>
                      <div className="rounded-[3px] px-3 py-2 surface-elevated border border-[var(--border-subtle)]">
                        <div className="text-[11.5px] text-[var(--text-muted)]">西方看內心與狀態</div>
                        <div className="font-semibold tone-gold mt-0.5">能量穩定</div>
                      </div>
                    </div>

                    <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      今年重心：把力氣留在最能發揮的舞台；提醒：簽約與重大決定前替自己多留一步緩衝。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Unified Quick-Start Birth Chart Bar (With Name, Calendar, Unknown-Time & City) */}
            <QuickBirthChartBar
              onLaunch={(path) => router.push(path)}
              onSnapshotChange={setPreviewSnapshot}
            />
          </div>
        </section>

        {/* 4. Section 01: Guided Scenarios & 3-Step Reading Ritual */}
        <section
          id="guide"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-16"
        >
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="eyebrow-editorial">
                  <span>01 · 從你在意的事開始</span>
                  <SongVermilionChop char="問" />
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                  三個入口，選一個開始
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                挑一個此刻最在意的問題，直接看白話解析。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0">
              {GUIDED_SCENARIOS.map((sc, idx) => (
                <article
                  key={sc.code}
                  className={`group py-7 sm:py-8 flex flex-col justify-between gap-5 transition-colors ${
                    idx > 0 ? "md:pl-8 md:border-l md:border-[var(--border-subtle)]" : "md:pr-8"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[11.5px] font-mono tracking-[0.16em] text-[var(--text-muted)]">
                      <span className={`font-semibold ${sc.toneClass}`}>{sc.code}</span>
                      <span className="opacity-40">/</span>
                      <span>{sc.eyebrow}</span>
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-[20px] font-semibold tracking-[0.02em] text-[var(--text-main)] leading-snug">
                      {sc.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-[var(--text-secondary)] leading-[1.82] max-w-[46ch]">
                      {sc.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 flex-wrap pt-1">
                    <Link
                      href={sc.primaryHref}
                      className="text-xs sm:text-[13px] font-semibold tone-brand hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>{sc.primaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href={sc.secondaryHref}
                      className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] underline-offset-4 hover:underline"
                    >
                      {sc.secondaryLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Minimalist 3-Step Reading Ritual */}
          <details className="exhibit-fold">
            <summary>使用方式 · 三步讀懂</summary>
          <div className="relative overflow-hidden rounded-[3px] p-6 sm:p-8 surface-elevated border border-[var(--border-subtle)] space-y-6 mt-3">
            <SongCornerMarks size="sm" />
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--text-main)]">
                三步，讀懂你的底色與節奏
              </h3>
              <span className="text-[11.5px] font-mono tracking-[0.14em] uppercase text-[var(--text-muted)]">
                三步
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {THREE_STEP_RITUAL.map((s) => (
                <div
                  key={s.step}
                  className="space-y-2 border-t border-[var(--border-subtle)] pt-4"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xl font-semibold tone-gold">{s.step}</span>
                    <span className="text-[11.5px] font-mono tracking-[0.18em] text-[var(--text-muted)]">
                      {s.en}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-[var(--text-main)]">{s.title}</h4>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
          </details>
        </section>

        {/* 5. Section 02: Compact Brand Philosophy Bridge (Full Brand Book lives at /brand) */}
        <section
          id="brand-story"
          className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-12 sm:py-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="eyebrow-editorial eyebrow-editorial-gold">
                    02 · 為什麼選擇玄樞
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] font-serif-editorial">
                    「{BRAND_IDENTITY.cisMotto}」
                  </span>
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-[28px] font-semibold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                  為什麼取名為「玄樞」？
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-[1.85]">
                  玄是深處，樞是軸心。十套系統圍繞一個中心互相印證，幫你在變動裡站穩。
                </p>
              </div>
              <Link
                href="/brand"
                className="btn-secondary btn-tactile px-4.5 py-2.5 rounded-[4px] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 self-start md:self-auto"
              >
                <span>閱讀品牌故事</span>
                <ArrowRight className="w-3.5 h-3.5 tone-brand" />
              </Link>
            </div>

            {/* Clean Hairline GENSHU / 玄 / 樞 Etymology Strip */}
            <details className="exhibit-fold">
              <summary>字源 · GENSHU／玄／樞</summary>
            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)] mt-2">
              {BRAND_IDENTITY.brandEtymology.items.map((et, idx) => (
                <div
                  key={et.glyph}
                  className={`py-6 sm:py-7 space-y-2 ${
                    idx === 0 ? "md:pr-7" : idx === 1 ? "md:px-7" : "md:pl-7"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={
                        et.glyph === "GENSHU"
                          ? "font-display-latin text-xl font-semibold tracking-[0.16em] text-[var(--text-main)]"
                          : "font-serif-editorial text-2xl font-semibold text-[var(--text-main)]"
                      }
                    >
                      {et.glyph}
                    </span>
                    <span className="text-[11.5px] font-serif-editorial font-semibold tone-gold">
                      {et.roman}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-medium tone-brand">{et.source}</div>
                  <p className="text-xs leading-[1.85] text-[var(--text-secondary)]">
                    {et.meaning}
                  </p>
                </div>
              ))}
            </div>
            </details>
          </div>
        </section>

        {/* 6. Section 03: Flagship Trio & 6-Layer × 20-Module Interactive Atlas */}
        <section
          id="modules"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow-editorial">
                <span>03 · 全部功能一覽</span>
                <SongVermilionChop char="器" />
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                先看三個重點功能
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-md">
              其餘二十個功能在下方目錄，展開再挑。
            </p>
          </div>

          {/* Flagship Quartet — Song Five-Kiln Same-Kiln Distinct-Glaze Family */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FLAGSHIP_TRIO.map((item) => (
              <Link
                key={item.brand}
                href={item.href}
                className="relative overflow-hidden group surface-card lift-on-hover rounded-[3px] p-6 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex flex-col justify-between gap-5"
              >
                <SongCornerMarks size="sm" />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center rounded-full p-1 border border-[var(--accent-gold)]/30 bg-[var(--bg-card-elevated)]/65 shrink-0">
                        <BrandEmblem
                          size={34}
                          kiln={item.kiln}
                          className="rounded-[4px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display-latin text-[11.5px] tracking-[0.16em] font-semibold text-[var(--text-main)] truncate">
                          {item.brand}
                        </div>
                        <div className="text-xs font-serif-editorial text-[var(--text-muted)] tracking-[0.08em] mt-0.5">
                          {item.kilnName}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[11.5px] px-2 py-0.5 rounded-md font-semibold shrink-0 ${item.pillClass}`}>
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-base font-semibold text-[var(--text-main)] group-hover:tone-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-subtle)]/70 flex items-center justify-between text-xs font-semibold tone-brand">
                  <span>立即體驗</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>

          {/* Zero-Horizontal-Scroll 6-Layer Interactive Atlas */}
          <details className="exhibit-fold">
            <summary>功能目錄 · 二十個功能</summary>
          <div className="relative overflow-hidden surface-card rounded-[3px] p-5 sm:p-7 border border-[var(--border-subtle)] space-y-6 mt-3">
            <SongCornerMarks size="sm" />
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="功能分類">
              {NAV_GROUPS.map((grp, idx) => {
                const active = idx === activeLayerIdx;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    role="tab"
                    id={`landing-layer-tab-${grp.id}`}
                    aria-selected={active}
                    aria-controls="landing-layer-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveLayerIdx(idx)}
                    onKeyDown={(e) => {
                      const last = NAV_GROUPS.length - 1;
                      let next: number | null = null;
                      if (e.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
                      else if (e.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
                      else if (e.key === "Home") next = 0;
                      else if (e.key === "End") next = last;
                      if (next !== null) {
                        e.preventDefault();
                        setActiveLayerIdx(next);
                        document.getElementById(`landing-layer-tab-${NAV_GROUPS[next].id}`)?.focus();
                      }
                    }}
                    className={`min-h-[44px] px-3.5 py-2 rounded-[3px] text-xs font-semibold transition-colors cursor-pointer touch-manipulation btn-tactile ${
                      active
                        ? "btn-imperial"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span className="font-display-latin tabular-nums mr-1">{grp.code}</span>· {grp.group}
                  </button>
                );
              })}
            </div>

            <div id="landing-layer-panel" role="tabpanel" aria-labelledby={`landing-layer-tab-${activeLayer.id}`} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeLayer.items.map((item) => (
                <Link
                  key={item.key}
                  href={getPathForTab(item.key)}
                  className="group surface-elevated rounded-[3px] p-4 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-sm font-semibold text-[var(--text-main)] group-hover:tone-brand transition-colors">
                      {item.label}
                    </div>
                    <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:tone-brand mt-0.5" />
                </Link>
              ))}
            </div>
          </div>
          </details>
        </section>

        {/* 7. Section 04: Transparent Pricing Plans */}
        <section
          id="pricing"
          className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/40 py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow-editorial">
                04 · 方案介紹
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                先免費逛，需要再升級
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                免費含總覽、排盤、塔羅與百科。完整對照在定價頁。
              </p>
            </div>

            <div className="overflow-x-auto rounded-[3px] border border-[var(--border-subtle)]">
              <table className="w-full min-w-[520px] text-sm border-collapse bg-[var(--bg-card)]">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-left">
                    <th className="py-3 px-4 font-serif-editorial font-semibold">方案</th>
                    <th className="py-3 px-4 font-serif-editorial font-semibold">月繳</th>
                    <th className="py-3 px-4 font-serif-editorial font-semibold">年繳</th>
                    <th className="py-3 px-4 font-serif-editorial font-semibold">定位</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_PLANS.map((plan) => (
                    <tr key={plan.tier} className="border-b border-[var(--border-subtle)] last:border-0">
                      <td className="py-3 px-4 font-medium text-[var(--text-main)]">{plan.name}</td>
                      <td className="py-3 px-4 font-mono">{plan.monthlyPriceTwd === 0 ? "NT$0" : `NT$${plan.monthlyPriceTwd}`}</td>
                      <td className="py-3 px-4 font-mono">{plan.yearlyPriceTwd === 0 ? "—" : `NT$${plan.yearlyPriceTwd.toLocaleString()}`}</td>
                      <td className="py-3 px-4 text-xs text-[var(--text-secondary)] leading-relaxed">{plan.tagline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-medium tone-brand hover:underline underline-offset-4">
              看完整方案對照與權益
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Dual-Platform Store Subscription Disclosure */}
            <div className="reading-well rounded-[3px] border border-[var(--border-subtle)] p-4 text-[11.5px] leading-[1.78] text-[var(--text-muted)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="max-w-[70ch]">{SUBSCRIPTION_COMPLIANCE_SUMMARY}</p>
              <div className="flex flex-wrap items-center gap-3 shrink-0 font-semibold">
                <Link href="/terms#subscriptions" className="tone-brand hover:underline">
                  訂閱條款
                </Link>
                <Link href="/privacy" className="tone-brand hover:underline">
                  隱私權政策
                </Link>
                <Link href="/support" className="hover:text-[var(--text-main)] hover:underline">
                  支援中心
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Section 05: Compact FAQ Accordion & Closing Gallery CTA */}
        <section id="faq" className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="space-y-2">
              <div className="eyebrow-editorial">
                05 · 常見問題
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                常見問題
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {LANDING_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`landing-faq-panel-${idx}`}
                      className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer"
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
                      <div id={`landing-faq-panel-${idx}`} role="region">
                        <p className="mt-3 editorial-prose text-xs sm:text-sm text-[var(--text-secondary)] pr-6">
                          {item.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              完整問答收在
              <Link href="/brand#faq" className="tone-brand hover:underline underline-offset-4 mx-1">品牌頁常見問題</Link>
              ，帳號與訂閱問題見
              <Link href="/support" className="tone-brand hover:underline underline-offset-4 mx-1">支援中心</Link>。
            </p>

            {/* CIS v7.5 Flagship Celadon-Ground Closing Banner */}
            <div className="celadon-ground relative overflow-hidden rounded-[3px] p-7 sm:p-11 text-center space-y-5">
            <SongCornerMarks size="md" className="opacity-70" />
              <div className="celadon-ground-frame pointer-events-none absolute inset-2.5 rounded-[3px]" aria-hidden="true" />
              <CelestialArchivalBackdrop motif="celestial" className="opacity-20" />
              <div className="relative z-10 space-y-5">
              <div className="flex justify-center">
                <BrandLockup size="sm" variant="celadon-ground" layout="stacked" subtitle="WWW.GENSHU.APP" />
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-semibold tracking-[0.03em] leading-snug">
                先看懂今年的節奏
              </h2>
              <p className="celadon-ground-muted text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
                免註冊、無廣告、資料留本機。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href={hasSavedProfile ? "/overview" : "/onboarding"}
                  className="btn-on-celadon btn-tactile px-6 py-3 rounded-[4px] text-sm font-semibold inline-flex items-center gap-2"
                >
                  <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/tarot"
                  className="btn-on-celadon-outline btn-tactile px-5 py-3 rounded-[4px] text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" style={{ color: "var(--ground-celadon-gold)" }} />
                  <span>先抽一張塔羅</span>
                </Link>
              </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating Song Capsule CTA Bar (Portaled to body, auto-hides near closing banner/footer to prevent iOS 26 Safari fixed-bottom gap) */}
      {showMobileDock &&
        portalTarget &&
        createPortal(
          <div className="md:hidden fixed inset-x-3 bottom-[calc(0.65rem+env(safe-area-inset-bottom))] z-40 px-2.5 py-2 rounded-[3px] mobile-dock-glass no-print select-none">
            <div className="flex items-center gap-2 max-w-md mx-auto">
              <Link
                href={hasSavedProfile ? "/overview" : "/onboarding"}
                className="flex-1 btn-imperial btn-tactile py-2.5 rounded-[4px] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/home"
                className="btn-secondary btn-tactile px-3 py-2.5 rounded-[4px] text-xs font-semibold inline-flex items-center justify-center gap-1 shrink-0"
              >
                <Home className="w-3.5 h-3.5 tone-brand" />
                <span>APP 首頁</span>
              </Link>
            </div>
          </div>,
          portalTarget
        )}

      {/* Minimal Architectural Footer */}
      <footer className="py-8 pb-28 md:pb-8">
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
            <Link href="/brand" className="hover:text-[var(--text-main)] font-medium">
              品牌介紹
            </Link>
            <Link
              href={authUser ? "/login?returnTo=/" : "/login?returnTo=/overview"}
              className="hover:text-[var(--text-main)] font-medium"
            >
              {authUser ? "帳號與雲端同步" : "帳號登入"}
            </Link>
            <Link href="/overview" className="hover:text-[var(--text-main)]">
              個人總覽
            </Link>
            <Link href="/cross" className="hover:text-[var(--text-main)]">
              東西方對照
            </Link>
            <Link href="/bazi" className="hover:text-[var(--text-main)]">
              子平八字
            </Link>
            <Link href="/ziwei" className="hover:text-[var(--text-main)]">
              紫微斗數
            </Link>
            <Link href="/natal" className="hover:text-[var(--text-main)]">
              西洋星盤
            </Link>
            <Link href="/tarot" className="hover:text-[var(--text-main)]">
              偉特塔羅
            </Link>
            <span className="opacity-30 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/privacy" className="hover:text-[var(--text-main)] font-medium">
              隱私權政策
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-main)] font-medium">
              服務條款
            </Link>
            <Link href="/support" className="hover:text-[var(--text-main)] font-medium">
              支援與資料刪除
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
