"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandEmblem, BrandLockup, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import {
  QuickBirthChartBar,
  type QuickBirthPreviewSnapshot,
} from "@/components/common/birth-profile/QuickBirthChartBar";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { NAV_GROUPS } from "@/components/layout/MobileBottomNav";
import { BRAND_IDENTITY } from "@/lib/brand";
import { SUB_BRAND_KILN_PALETTE } from "@/lib/palette";
import { PRICING_PLANS } from "@/lib/entitlements";
import { SUBSCRIPTION_COMPLIANCE_SUMMARY } from "@/lib/legal";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { getPathForTab, resolveTabFromLocation } from "@/lib/seoRoutes";
import { STORAGE_KEYS } from "@/lib/storage";
import { useIsStandalonePwa } from "@/lib/useIsStandalonePwa";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Cloud,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";

const GUIDED_SCENARIOS = [
  {
    code: "01",
    eyebrow: "職涯與時機",
    title: "轉職、談薪或創業，今年適合衝刺還是先觀望？",
    desc: "結合八字、紫微與未來 45 年運勢曲線，幫你找出今年最順風的月份，以及適合保守蓄力的時間點。",
    primaryLabel: "看職涯建議",
    primaryHref: "/personal",
    secondaryLabel: "看 45 年運勢線",
    secondaryHref: "/kline",
    icon: Briefcase,
    toneClass: "tone-brand",
  },
  {
    code: "02",
    eyebrow: "感情與人際",
    title: "想看懂伴侶、曖昧對象或合作夥伴的相處眉角",
    desc: "並排對照兩人的八字、紫微與星座星盤，看清彼此最互補的地方，以及最容易踩雷的溝通盲點。",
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
    desc: "不用填出生時間，直接抽 78 張偉特塔羅或起一卦易經，幫你把混亂的思緒收斂成具體下一步。",
    primaryLabel: "抽偉特塔羅",
    primaryHref: "/tarot",
    secondaryLabel: "用易經占一卦",
    secondaryHref: "/iching",
    icon: Wand2,
    toneClass: "tone-starlight",
  },
  {
    code: "04",
    eyebrow: "東西方對照",
    title: "八字跟星座講法不太一樣，到底該參考哪一邊？",
    desc: "把東方命理與西方占星放在同一個畫面對照，告訴你兩邊一致的強項，以及看法不同背後的真正原因。",
    primaryLabel: "看東西方對照",
    primaryHref: "/cross",
    secondaryLabel: "看完整八字盤",
    secondaryHref: "/bazi",
    icon: Scale,
    toneClass: "tone-plum",
  },
] as const;

const THREE_STEP_RITUAL = [
  {
    step: "01",
    en: "輸入生日",
    title: "填寫生日，系統自動幫你算準太陽時間",
    desc: "依出生城市自動換算準確時間；如果不知道幾點出生，也會自動調整計算方式，依然準確好用。",
  },
  {
    step: "02",
    en: "先看重點",
    title: "三分鐘看懂性格底色與今年節奏",
    desc: "不用從頭學專有名詞，先看一頁式總覽：你的天賦強項、今年該把握的機會，以及要避開的風險。",
  },
  {
    step: "03",
    en: "按需深讀",
    title: "有興趣再深入 20 項專題與白話百科",
    desc: `想看八字、紫微、星盤、人類圖或塔羅，隨時切換；看不懂的術語按 ⌘K 就能秒查 ${KB_MANIFEST.dbFileCount} 本白話百科。`,
  },
] as const;

const PHILOSOPHY_EXTENSIONS = [
  {
    code: "01",
    title: "東西並看",
    en: "East Meets West",
    body: "東方看外在環境與時機風向，西方看內在性格與心理節奏，兩邊互補更完整。",
  },
  {
    code: "02",
    title: "精準一致",
    en: "Accurate & Consistent",
    body: "底層全由天文曆法直接計算，不用聊天機器人猜測，同樣的生日每次結果都一致。",
  },
  {
    code: "03",
    title: "白話好讀",
    en: "Plain Language",
    body: `把 ${KB_MANIFEST.dbFileCount} 本古今典籍翻成日常白話，直接告訴你優勢在哪、該注意什麼。`,
  },
  {
    code: "04",
    title: "安靜私密",
    en: "Private & Calm",
    body: "白天素宣、夜晚墨硯雙模式；免註冊就能用，你的生日與紀錄只存在自己裝置裡。",
  },
] as const;

const FLAGSHIP_TRIO = [
  {
    code: "APP 01",
    kiln: "tarot" as const,
    brand: SUB_BRAND_KILN_PALETTE.tarot.lockupName,
    kilnName: SUB_BRAND_KILN_PALETTE.tarot.kilnName,
    swatchHex: SUB_BRAND_KILN_PALETTE.tarot.tileHex,
    pillClass: "pill-starlight",
    toneClass: "tone-starlight",
    title: "78 張經典偉特塔羅",
    desc: "不用輸入出生時間，抽牌就能獲得清晰的現況解析與具體行動建議。",
    href: "/tarot",
    tag: "免生日即抽",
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
    desc: "依出生地自動校準時間，完整看懂你的五行喜忌、性格底色與未來 45 年運勢起伏。",
    href: "/bazi",
    tag: "最多人使用",
  },
  {
    code: "APP 03",
    kiln: "ziwei" as const,
    brand: SUB_BRAND_KILN_PALETTE.ziwei.lockupName,
    kilnName: SUB_BRAND_KILN_PALETTE.ziwei.kilnName,
    swatchHex: SUB_BRAND_KILN_PALETTE.ziwei.tileHex,
    pillClass: "pill-plum",
    toneClass: "tone-plum",
    title: "紫微斗數・十二宮詳盤",
    desc: "從命宮、事業、財帛到感情宮位，一次看懂先天格局與今年流年重點。",
    href: "/ziwei",
    tag: "年度運勢必看",
  },
] as const;

const LANDING_FAQS = [
  {
    q: "不知道自己幾點出生，也能看盤嗎？",
    a: "可以。只要勾選「不確定時辰」，系統會自動改用不需要出生時間的項目（如八字年月日、星座、生命靈數與塔羅等）綜合分析，依然能維持八成以上的準確度，不會硬湊結果。",
  },
  {
    q: "這跟直接問一般生成式聊天機器人有什麼不同？",
    a: `一般聊天機器人算八字或排星盤常常會算錯干支、每次回答前後不一。GENSHU 的所有排盤都由天文曆法公式直接計算，同樣的生日不論算幾次都 100% 一致；同時把 ${KB_MANIFEST.dbFileCount} 本古今典籍翻成好懂的生活白話，每一句建議都有實際命盤依據。`,
  },
  {
    q: "八字、紫微跟星座、人類圖講法不太一樣時，該聽哪一邊？",
    a: "東方命理比較像看「外在天氣與時機」，西方占星與人類圖比較像看「內在感受與步調」。在「東西方對照」頁面裡，系統會直接幫你比對兩邊一致的強項，並解釋看法不同的原因，讓你更完整地認識自己。",
  },
  {
    q: "輸入的生日與姓名會被上傳或用來投放廣告嗎？",
    a: "完全不會。你可以免註冊直接使用，生日資料與收藏的親友命盤都只存在你自己的手機或電腦瀏覽器裡，絕不販售、不追蹤。",
  },
  {
    q: "手機可以像一般 App 一樣加到桌面使用嗎？",
    a: "可以。用 iPhone Safari 點「分享 → 加入主畫面」，或 Android Chrome 點「安裝應用程式」，就能像獨立 App 一樣全螢幕開啟，沒網路時也能查閱白話百科。",
  },
] as const;

export function LandingPageClient() {
  const router = useRouter();
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [hasSavedProfile, setHasSavedProfile] = useState(false);
  const [isYin, setIsYin] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [activeSection, setActiveSection] = useState<"top" | "guide" | "brand-story" | "modules" | "pricing">("top");
  const [showFullCharter, setShowFullCharter] = useState(false);
  const [authUser, setAuthUser] = useState<GoogleUserProfile | null>(null);
  const isStandalone = useIsStandalonePwa();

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
    const legacyTab = resolveTabFromLocation("/", window.location.search);
    if (legacyTab) {
      router.replace(getPathForTab(legacyTab));
      return;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.LAST_FORM);
      if (saved) setHasSavedProfile(true);
      const savedTheme = window.localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === "ink" || savedTheme === "dark") {
        document.documentElement.classList.add("theme-ink");
        setIsYin(true);
      }
    } catch {
      // ignore
    }

    const ctrl = new AbortController();
    fetch("/api/auth/session", { cache: "no-store", signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!ctrl.signal.aborted && data?.authenticated && data?.user) {
          setAuthUser(data.user as GoogleUserProfile);
        }
      })
      .catch(() => {
        // silent fallback for offline / unconfigured auth
      });
    return () => ctrl.abort();
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sectionIds = ["guide", "brand-story", "modules", "pricing"] as const;
    const onScroll = () => {
      const y = window.scrollY;
      setShowMobileDock(y > 360);
      if (y < 280) {
        setActiveSection("top");
        return;
      }
      let current: "top" | "guide" | "brand-story" | "modules" | "pricing" = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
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
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, next ? "ink" : "paper");
    } catch {
      // ignore
    }
  };



  const activeLayer = NAV_GROUPS[activeLayerIdx] ?? NAV_GROUPS[0];

  return (
    <div id="top" className="min-h-[100dvh] flex flex-col relative">
      {/* 1. Minimal Architectural Gallery Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)]/80 bg-[var(--bg-page)]/88 backdrop-blur-xl">
        <div className="header-brand-hairline w-full" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center min-w-0 group">
            <BrandLockup size="md" variant="seal" interactive />
          </Link>

          <nav
            aria-label="首頁區塊導覽"
            className="hidden md:flex items-center gap-5 lg:gap-6 text-[12px] font-medium tracking-[0.06em] text-[var(--text-muted)]"
          >
            {(
              [
                { id: "top", label: "首頁" },
                { id: "guide", label: "想看什麼" },
                { id: "brand-story", label: "品牌理念" },
                { id: "modules", label: "全部功能" },
                { id: "pricing", label: "方案介紹" },
              ] as const
            ).map((navItem) => {
              const isActive = activeSection === navItem.id;
              return (
                <a
                  key={navItem.id}
                  href={`#${navItem.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? "tone-brand font-semibold after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:rounded-full after:bg-[var(--accent-brand)]"
                      : "hover:text-[var(--text-main)]"
                  }`}
                >
                  {navItem.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {isStandalone && (
              <Link
                href="/home"
                className="hidden sm:inline-flex min-h-[36px] items-center px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] transition-colors"
              >
                APP 首頁
              </Link>
            )}
            {authUser ? (
              <Link
                href="/login?returnTo=/"
                title={`${authUser.name} (${authUser.email}) · 管理帳號與雲端同步`}
                aria-label={`已登入 ${authUser.name}，管理帳號與雲端同步`}
                className="min-h-[36px] inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-full surface-card border border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] transition-colors"
              >
                {authUser.picture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={authUser.picture}
                    alt={authUser.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-[var(--border-strong)] shrink-0"
                  />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-brand-bg)] tone-brand flex items-center justify-center shrink-0">
                    <Cloud className="w-3.5 h-3.5" />
                  </span>
                )}
                <span className="hidden sm:inline max-w-[92px] truncate">{authUser.name}</span>
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)] shrink-0" />
              </Link>
            ) : (
              <Link
                href="/login?returnTo=/overview"
                className="min-h-[36px] inline-flex items-center px-3 py-1.5 rounded-full border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] transition-colors"
              >
                登入
              </Link>
            )}
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            <Link
              href="/overview"
              className="btn-imperial btn-tactile px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>{hasSavedProfile ? "回到我的命盤" : "免費排盤"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* 2. Studio-Aligned Xuan-Paper & Armillary Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]/80">
          {/* Subtle Sumi-e Ink Wash Backdrop matching Studio Pages */}
          <CelestialArchivalBackdrop motif="sumi" className="opacity-35" />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left 7 Cols: Editorial Typography & Metrics */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2.5 text-[11px] font-display-latin tracking-[0.2em] uppercase text-[var(--text-muted)]">
                  <span
                    className="w-6 h-[1.5px] shrink-0"
                    style={{ backgroundColor: "var(--accent-brand)" }}
                    aria-hidden="true"
                  />
                  <span>GENSHU · 東西方命理與自我覺察書房</span>
                </div>

                <div className="space-y-5">
                  <h1 className="font-serif-editorial text-[34px] sm:text-[48px] lg:text-[54px] font-bold tracking-[0.03em] leading-[1.2] text-[var(--text-main)] text-balance">
                    看懂自己的天賦與步調
                    <span className="block mt-2 font-serif-editorial font-medium tone-brand text-[24px] sm:text-[34px] lg:text-[38px] tracking-[0.06em] leading-[1.3]">
                      讓每一個選擇，都更有底氣
                    </span>
                  </h1>

                  <p className="text-[14.5px] sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.92] tracking-[0.01em] max-w-[54ch]">
                    {BRAND_IDENTITY.brandStory.subheadline}
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#quick-start-form"
                    className="btn-imperial btn-tactile px-6 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span>{hasSavedProfile ? "修改或續看我的命盤" : "輸入生日，免費看盤"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/cross"
                    className="btn-secondary btn-tactile px-5 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Scale className="w-4 h-4 tone-brand" />
                    <span>先看東西方怎麼互看</span>
                  </Link>
                </div>

                {/* Architectural 4-Metric Hairline Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 pt-6 border-t border-[var(--border-subtle)]/80">
                  {[
                    { value: `${KB_MANIFEST.dbFileCount}`, unit: "本", label: "古今典籍白話轉譯" },
                    { value: "10", unit: "套", label: "東西方體系一次對照" },
                    { value: "100", unit: "%", label: "天文實算・零隨機幻覺" },
                    { value: "100", unit: "%", label: "免註冊・資料只留本機" },
                  ].map((m, idx) => (
                    <div
                      key={m.label}
                      className={`pr-4 ${
                        idx > 0 ? "sm:border-l sm:border-[var(--border-subtle)]/80 sm:pl-4" : ""
                      }`}
                    >
                      <div className="font-mono tabular-nums text-2xl sm:text-[26px] font-bold tracking-tight text-[var(--text-main)] leading-none">
                        {m.value}
                        <span className="text-xs font-medium tone-gold ml-0.5">{m.unit}</span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-1.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Studio-Consistent Antique-Frame Armillary + Live Dossier Preview */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="antique-frame rounded-2xl overflow-hidden flex flex-col">
                  {/* Authentic Xuan-Paper / Pine-Soot Armillary Sphere Visual (Auto Yang/Yin Swap) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)]/80">
                    <img
                      src="/brand/landing-hero-day.jpg"
                      alt="GENSHU 玄樞 — 汝窯素宣與青瓷渾天儀星軌（陽面）"
                      className="w-full h-full object-cover object-right brand-backdrop-day"
                    />
                    <img
                      src="/brand/landing-hero-night.jpg"
                      alt="GENSHU 玄樞 — 松煙墨硯與銅金渾天儀星軌（陰面）"
                      className="w-full h-full object-cover object-right brand-backdrop-night"
                    />
                    <div className="absolute top-0 left-0 px-3 py-1.5 bg-[var(--bg-page)]/94 border-r border-b border-[var(--border-subtle)] rounded-br-lg text-[10px] font-mono tracking-[0.1em] text-[var(--text-secondary)]">
                      依出生地自動校準太陽時間
                    </div>
                  </div>

                  {/* Live Synchronized Dossier Specimen matching Studio BirthProfileForm */}
                  <div className="p-4 sm:p-5 space-y-3 bg-[var(--bg-card)]/92">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-serif-editorial font-bold text-sm shrink-0 ${
                            previewSnapshot.gender === "male"
                              ? "monogram-seal-male"
                              : "monogram-seal-female"
                          }`}
                        >
                          {(previewSnapshot.name || "緣").slice(0, 1)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-serif-editorial text-sm font-bold text-[var(--text-main)] truncate">
                              {previewSnapshot.name || "你的專屬命盤"}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-md surface-elevated text-[var(--text-muted)] font-semibold">
                              {previewSnapshot.gender === "male" ? "男性" : "女性"}
                            </span>
                          </div>
                          <div className="text-[10.5px] font-mono text-[var(--text-muted)] truncate">
                            {previewSnapshot.dateLabel} · {previewSnapshot.timeLabel} · {previewSnapshot.cityLabel}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full pill-jade font-bold shrink-0">
                        東西方向一致 92%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="rounded-xl px-3 py-2 surface-elevated border border-[var(--border-subtle)]">
                        <div className="text-[10px] text-[var(--text-muted)]">東方看大環境與時機</div>
                        <div className="font-mono font-bold tone-jade mt-0.5">84 分 · 順風推進期</div>
                      </div>
                      <div className="rounded-xl px-3 py-2 surface-elevated border border-[var(--border-subtle)]">
                        <div className="text-[10px] text-[var(--text-muted)]">西方看內心與狀態</div>
                        <div className="font-mono font-bold tone-gold mt-0.5">79 分 · 能量穩定</div>
                      </div>
                    </div>

                    <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      今年重心：把力氣放在最擅長的主戰場；提醒：簽約與重大決定前多留一步緩衝。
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
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                  01 · 從你在意的事開始
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                  現在最想先看哪一個問題？
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                不需要懂任何命理術語。挑一個你此刻最在意的真實問題，直接看白話解析與行動建議。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-y border-[var(--border-subtle)] divide-y md:divide-y-0">
              {GUIDED_SCENARIOS.map((sc, idx) => (
                <article
                  key={sc.code}
                  className={`group py-7 sm:py-8 flex flex-col justify-between gap-5 transition-colors ${
                    idx % 2 === 0 ? "md:pr-8 lg:pr-10 md:border-r md:border-[var(--border-subtle)]" : "md:pl-8 lg:pl-10"
                  } ${idx >= 2 ? "md:border-t md:border-[var(--border-subtle)]" : ""}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-[0.16em] text-[var(--text-muted)]">
                      <span className={`font-bold ${sc.toneClass}`}>{sc.code}</span>
                      <span className="opacity-40">/</span>
                      <span>{sc.eyebrow}</span>
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-[20px] font-bold tracking-[0.02em] text-[var(--text-main)] leading-snug">
                      {sc.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-[var(--text-secondary)] leading-[1.82] max-w-[46ch]">
                      {sc.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 flex-wrap pt-1">
                    <Link
                      href={sc.primaryHref}
                      className="text-xs sm:text-[13px] font-bold tone-brand hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>{sc.primaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
          <div className="rounded-2xl p-6 sm:p-8 surface-elevated border border-[var(--border-subtle)] space-y-6">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-main)]">
                只要三步，讀懂你的個人使用說明書
              </h3>
              <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[var(--text-muted)]">
                簡單三步驟
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {THREE_STEP_RITUAL.map((s) => (
                <div
                  key={s.step}
                  className="space-y-2 border-t border-[var(--border-subtle)] pt-4"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xl font-bold tone-gold">{s.step}</span>
                    <span className="text-[10px] font-mono tracking-[0.18em] text-[var(--text-muted)]">
                      {s.en}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[var(--text-main)]">{s.title}</h4>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Section 02: Contemporary Brand Universe (Etymology + Story + Vows + Aesthetic + Pillars + Audiences) */}
        <section
          id="brand-story"
          className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
            {/* 2A. Brand Etymology Monument: 玄 · 樞 · GENSHU */}
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    02 · {BRAND_IDENTITY.brandEtymology.eyebrow}
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[34px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                    {BRAND_IDENTITY.brandEtymology.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                  {BRAND_IDENTITY.brandEtymology.lead}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
                {BRAND_IDENTITY.brandEtymology.items.map((item, idx) => (
                  <article
                    key={item.glyph}
                    className={`py-7 sm:py-8 flex flex-col justify-between gap-4 ${
                      idx === 0 ? "md:pr-8" : idx === 1 ? "md:px-8" : "md:pl-8"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2 pb-2">
                        <span
                          className={
                            item.glyph === "GENSHU"
                              ? "font-display-latin text-2xl sm:text-[28px] font-bold tracking-[0.18em] text-[var(--text-main)]"
                              : "font-serif-editorial text-4xl sm:text-5xl font-bold text-[var(--text-main)] leading-none"
                          }
                        >
                          {item.glyph}
                        </span>
                        <span className="text-[10px] font-mono tracking-[0.16em] uppercase tone-gold font-bold">
                          {item.roman}
                        </span>
                      </div>
                      <div className="text-[11.5px] font-semibold tone-brand">{item.source}</div>
                      <p className="text-xs sm:text-[13.5px] leading-[1.82] text-[var(--text-secondary)]">
                        {item.meaning}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* 2B. Editorial Story + Dual Mirror Art */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <div className="text-[11px] font-display-latin tracking-[0.22em] uppercase tone-brand font-bold">
                    02 · {BRAND_IDENTITY.brandStory.eyebrow}
                  </div>
                  <h2 className="font-serif-editorial text-2xl sm:text-[34px] font-bold tracking-[0.03em] leading-[1.28] text-[var(--text-main)] text-balance">
                    {BRAND_IDENTITY.brandStory.headline}
                  </h2>
                </div>

                <div className="space-y-4.5 text-[14.5px] sm:text-[15.5px] leading-[1.95] tracking-[0.015em] text-[var(--text-secondary)] max-w-[60ch]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <blockquote className="reading-well rounded-r-xl pl-5 pr-4 py-3.5 border-l-2 border-[var(--accent-gold)] space-y-1.5">
                  <p className="font-serif-editorial text-base sm:text-lg text-[var(--text-main)] tracking-[0.08em]">
                    「{BRAND_IDENTITY.brandStory.closingMotto}」
                  </p>
                  <footer className="text-[11px] font-display-latin tracking-[0.18em] uppercase text-[var(--text-muted)]">
                    GENSHU · 玄樞 品牌理念
                  </footer>
                </blockquote>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] surface-card">
                  <img
                    src="/brand/landing-dual-mirror.jpg"
                    alt="東方羅經與西洋星盤雙鏡映照概念視覺"
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {PHILOSOPHY_EXTENSIONS.map((ext) => (
                    <div
                      key={ext.code}
                      className="rounded-xl p-3.5 surface-card border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[var(--text-main)]">
                          {ext.title}
                        </span>
                        <span className="font-mono text-[10px] tone-gold">{ext.code}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                        {ext.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 2B-1. Seven Pillars of Destiny — 一命二運三風水，四積陰德五讀書，六名七相 */}
            <div
              id="seven-pillars"
              className="surface-card rounded-2xl p-6 sm:p-8 border border-[var(--border-subtle)] space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]/80">
                <div className="space-y-2">
                  <div className="text-[11px] font-display-latin tracking-[0.22em] uppercase tone-gold font-bold">
                    我們的命理觀
                  </div>
                  <h3 className="font-serif-editorial text-xl sm:text-[28px] font-bold tracking-[0.04em] leading-snug text-[var(--text-main)]">
                    一命二運三風水，四積陰德五讀書，六名七相
                  </h3>
                </div>
                <p className="text-xs sm:text-[13.5px] text-[var(--text-muted)] max-w-md leading-[1.8]">
                  命盤是起點，不是劇本。我們以八字、紫微與星盤幫你看懂先天底色與時機，但更相信長遠的改變來自後天的環境、學習與身心狀態。
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
                {BRAND_IDENTITY.sevenPillarsOfDestiny.map((stage) => {
                  const tierBorder =
                    stage.tier === "先天主軸"
                      ? "border-t-[var(--accent-brand)]"
                      : stage.tier === "後天調適"
                      ? "border-t-[var(--accent-gold)]"
                      : "border-t-[var(--accent-jade)]";
                  const tierText =
                    stage.tier === "先天主軸"
                      ? "tone-brand"
                      : stage.tier === "後天調適"
                      ? "tone-gold"
                      : "tone-jade";
                  return (
                    <div
                      key={stage.order}
                      className={`reading-well rounded-lg p-3.5 border border-[var(--border-subtle)] border-t-2 ${tierBorder} flex flex-col justify-between gap-2.5`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-1.5">
                          <span className="font-serif-editorial text-sm font-bold text-[var(--text-main)] tracking-[0.06em]">
                            {stage.label}
                          </span>
                          <span className={`text-[10px] font-mono font-semibold ${tierText}`}>
                            {stage.tier}
                          </span>
                        </div>
                        <div className="text-[11px] font-semibold tone-brand">
                          {stage.role}
                        </div>
                        <p className="text-[11px] leading-[1.7] text-[var(--text-secondary)]">
                          {stage.meaning}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[var(--border-subtle)]/75 text-[10px] leading-snug text-[var(--text-muted)]">
                        {stage.genshuMapping}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Foundational Pillars in Open Editorial Hairline Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 border-y border-[var(--border-subtle)] divide-y md:divide-y-0">
              {BRAND_IDENTITY.pillars.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className={`py-6 sm:py-7 space-y-2.5 ${
                    idx % 2 === 0 ? "md:pr-8 lg:pr-10 md:border-r md:border-[var(--border-subtle)]" : "md:pl-8 lg:pl-10"
                  } ${idx >= 2 ? "md:border-t md:border-[var(--border-subtle)]" : ""}`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono tracking-[0.16em] text-[var(--text-muted)]">
                    <span className="tone-brand font-bold">{pillar.code}</span>
                    <span>{pillar.english}</span>
                  </div>
                  <h3 className="font-serif-editorial text-base sm:text-lg font-bold tracking-[0.03em] text-[var(--text-main)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] leading-[1.82] text-[var(--text-secondary)]">
                    {pillar.summary}
                  </p>
                  <div className="pt-1 text-[11px] font-medium tone-jade inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{pillar.evidence}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Progressive Disclosure Toggle: Full Aesthetic Charter, 5 Moats & 5 Living Moments */}
            <div className="space-y-6">
              <div className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[10.5px] font-display-latin tracking-[0.2em] uppercase tone-gold font-bold">
                    MORE ABOUT GENSHU · 延伸閱讀
                  </div>
                  <div className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)]">
                    想更了解我們的理念、五大承諾與日常使用情境？
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    展開閱讀我們為什麼堅持實算不瞎猜、給使用者的五個承諾，以及最適合打開玄樞的生活時刻。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullCharter((v) => !v)}
                  aria-expanded={showFullCharter}
                  className="btn-secondary btn-tactile px-4 py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <span>{showFullCharter ? "收合內容" : "展開閱讀更多"}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showFullCharter ? "rotate-180" : ""}`} />
                </button>
              </div>

              {showFullCharter && (
                <div className="space-y-16 pt-2">
            {/* 2B-2. Five Long-Term Brand Moats (Architectural Grid) */}
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    WHY GENSHU · 五件我們堅持做好的事
                  </div>
                  <h3 className="font-serif-editorial text-xl sm:text-[30px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                    為什麼用過的人會把玄樞留在手機桌面
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                  從精準一致的天文排盤、白話典籍到安靜無廣告的閱讀感，把每個細節做到位。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {BRAND_IDENTITY.brandMoats.map((moat) => (
                  <article
                    key={moat.code}
                    className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono tracking-[0.16em] uppercase tone-gold font-bold">
                        {moat.code}
                      </div>
                      <h4 className="text-sm font-bold text-[var(--text-main)] leading-snug">
                        {moat.title}
                      </h4>
                      <div className="text-[10px] font-mono text-[var(--text-muted)]">
                        {moat.en}
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)] pt-1">
                        {moat.summary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* 2C. The Five GENSHU Vows (Editorial Hairline Manifesto) */}
            <div className="rounded-2xl p-6 sm:p-10 surface-card border border-[var(--border-subtle)] space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-gold font-bold">
                    OUR PROMISES · 給你的五個承諾
                  </div>
                  <h3 className="font-serif-editorial text-xl sm:text-[30px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                    給每一位使用者的五個承諾
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                  不製造焦慮、不亂猜、不追蹤隱私，讓你安心把這裡當成自己的思考空間。
                </p>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]/80 border-t border-[var(--border-subtle)]/80">
                {BRAND_IDENTITY.brandVows.map((vow) => (
                  <div
                    key={vow.code}
                    className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                  >
                    <div className="md:col-span-2 flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold tracking-[0.14em] tone-brand">
                        {vow.code}
                      </span>
                    </div>
                    <div className="md:col-span-3 space-y-0.5">
                      <div className="text-sm sm:text-base font-bold text-[var(--text-main)]">
                        {vow.title}
                      </div>
                      <div className="text-[10.5px] font-mono tracking-[0.1em] text-[var(--text-muted)]">
                        {vow.en}
                      </div>
                    </div>
                    <p className="md:col-span-7 text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                      {vow.promise}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2D. Aesthetic Charter & Five Moments to Open GENSHU */}
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    {BRAND_IDENTITY.aestheticCharter.eyebrow}
                  </div>
                  <h3 className="font-serif-editorial text-xl sm:text-[30px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                    {BRAND_IDENTITY.aestheticCharter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {BRAND_IDENTITY.aestheticCharter.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleTheme}
                  className="btn-secondary btn-tactile px-4 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-2 self-start md:self-auto cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 tone-gold" />
                  <span>切換體驗：{isYin ? "陽・汝窯素宣" : "陰・松煙墨硯"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.aestheticCharter.principles.map((pr) => (
                  <div
                    key={pr.code}
                    className="surface-card rounded-2xl p-6 border border-[var(--border-subtle)] space-y-2.5"
                  >
                    <div className="text-[10.5px] font-mono tracking-[0.16em] uppercase tone-gold font-bold">
                      {pr.code}
                    </div>
                    <h4 className="text-base font-bold text-[var(--text-main)]">{pr.title}</h4>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pr.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* 5 Curated Lifestyle Moments */}
              <div className="rounded-2xl p-6 sm:p-8 surface-elevated border border-[var(--border-subtle)] space-y-5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <h4 className="text-sm sm:text-base font-bold text-[var(--text-main)]">
                    五個最適合打開玄樞的生活時刻
                  </h4>
                  <span className="text-[10.5px] font-mono tracking-[0.16em] uppercase text-[var(--text-muted)]">
                    LIVING MOMENTS
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {BRAND_IDENTITY.lifestyleMoments.map((m, idx) => (
                    <div
                      key={m.id}
                      className="rounded-xl p-4 surface-card border border-[var(--border-subtle)] space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="font-mono text-[10px] tone-gold font-bold">
                          0{idx + 1} · {m.english}
                        </div>
                        <div className="text-xs font-bold text-[var(--text-main)] leading-snug">
                          {m.title}
                        </div>
                        <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                          {m.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

                </div>
              )}
            </div>

            {/* 3 Target Audience Cards */}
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
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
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
          </div>
        </section>

        {/* 6. Section 03: Flagship Trio & 6-Layer × 20-Module Interactive Atlas */}
        <section
          id="modules"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
              03 · 全部功能一覽
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
              三大熱門入口 × 20 項深度功能
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              可以先從最熟悉的塔羅、八字或紫微開始，也能隨時探索其他東西方工具。
            </p>
          </div>

          {/* Flagship Trio — Song Five-Kiln Same-Kiln Distinct-Glaze Family */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FLAGSHIP_TRIO.map((item) => (
              <Link
                key={item.brand}
                href={item.href}
                className="group surface-card rounded-2xl p-6 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <BrandEmblem
                        size={38}
                        kiln={item.kiln}
                        className="rounded-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <div className="min-w-0">
                        <div className="font-display-latin text-[11.5px] tracking-[0.16em] font-bold text-[var(--text-main)] truncate">
                          {item.brand}
                        </div>
                        <div className="text-[10.5px] font-serif-editorial text-[var(--text-muted)] tracking-[0.08em] mt-0.5">
                          {item.kilnName}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold shrink-0 ${item.pillClass}`}>
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-base font-bold text-[var(--text-main)] group-hover:tone-brand transition-colors">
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
          <div className="surface-card rounded-2xl p-5 sm:p-7 border border-[var(--border-subtle)] space-y-6">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="六層專館分類">
              {NAV_GROUPS.map((grp, idx) => {
                const active = idx === activeLayerIdx;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLayerIdx(idx)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer touch-manipulation btn-tactile ${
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeLayer.items.map((item) => (
                <Link
                  key={item.key}
                  href={getPathForTab(item.key)}
                  className="group surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-sm font-bold text-[var(--text-main)] group-hover:tone-brand transition-colors">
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
        </section>

        {/* 7. Section 04: Transparent Pricing Plans */}
        <section
          id="pricing"
          className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/40 py-16 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                04 · 方案介紹
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                免費就能體驗核心功能，有需要再升級
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                免費版就能體驗個人總覽、基礎排盤、塔羅易經與 {KB_MANIFEST.dbFileCount} 本白話百科。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PRICING_PLANS.map((plan) => {
                const isHighlight = plan.tier === "pro";
                return (
                  <div
                    key={plan.tier}
                    className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border ${
                      isHighlight
                        ? "surface-card border-[var(--accent-brand)]"
                        : "surface-card border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-bold text-[var(--text-main)]">
                          {plan.name}
                        </span>
                        {plan.badge && (
                          <span className="text-[10px] px-2.5 py-0.5 rounded-full pill-gold font-semibold">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {plan.tagline}
                      </p>
                      <div className="pt-1">
                        {plan.monthlyPriceTwd === 0 ? (
                          <div className="font-mono text-3xl font-bold text-[var(--text-main)]">
                            NT$0
                            <span className="text-xs font-normal text-[var(--text-muted)] ml-1">
                              / 永久免費
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            <div className="font-mono text-3xl font-bold text-[var(--text-main)]">
                              NT${plan.monthlyPriceTwd}
                              <span className="text-xs font-normal text-[var(--text-muted)] ml-1">
                                / 月
                              </span>
                            </div>
                            <div className="text-[11px] font-mono text-[var(--text-muted)]">
                              年繳 NT${plan.yearlyPriceTwd.toLocaleString()} / 年 · 約 {plan.monthlyPriceUsd} USD/mo
                            </div>
                          </div>
                        )}
                      </div>
                      <ul className="space-y-2 pt-3 border-t border-[var(--border-subtle)]/80">
                        {plan.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed"
                          >
                            <Check className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/overview"
                      className={`w-full py-2.5 rounded-full text-xs font-semibold text-center inline-flex items-center justify-center gap-1.5 btn-tactile ${
                        isHighlight ? "btn-imperial" : "btn-secondary"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Dual-Platform Store Subscription Disclosure */}
            <div className="reading-well rounded-xl border border-[var(--border-subtle)] p-4 text-[11.5px] leading-[1.78] text-[var(--text-muted)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                05 · 常見問題
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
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
                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Studio-Aligned Closing Banner */}
            <div className="relative overflow-hidden rounded-2xl p-7 sm:p-10 antique-frame text-center space-y-5">
              <CelestialArchivalBackdrop motif="celestial" className="opacity-30" />
              <div className="relative z-10 space-y-5">
              <div className="text-[10.5px] font-mono tracking-[0.22em] uppercase tone-gold font-bold">
                GENSHU · 玄樞 · www.genshu.app
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                準備好翻開你的個人使用說明書了嗎？
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
                免註冊、零廣告、資料只留本機。30 秒就能開始看懂你的本命與今年節奏。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/overview"
                  className="btn-imperial btn-tactile px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                >
                  <span>{hasSavedProfile ? "回到我的命盤" : "免費開始看盤"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/tarot"
                  className="btn-secondary btn-tactile px-5 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 tone-gold" />
                  <span>先抽一張塔羅</span>
                </Link>
              </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Thumb-Zone CTA Bar */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[var(--bg-page)]/92 backdrop-blur-xl border-t border-[var(--border-subtle)] transition-transform duration-300 ${
          showMobileDock ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center gap-2.5 max-w-md mx-auto">
          <Link
            href="/overview"
            className="flex-1 btn-imperial btn-tactile py-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <span>{hasSavedProfile ? "回到我的命盤" : "免費開始看盤"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/tarot"
            className="btn-secondary btn-tactile px-4 py-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1"
          >
            <Wand2 className="w-3.5 h-3.5 tone-gold" />
            <span>塔羅</span>
          </Link>
        </div>
      </div>

      {/* Minimal Architectural Footer */}
      <footer className="border-t border-[var(--border-subtle)]/80 py-8 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
            <BrandLockup size="sm" variant="seal" />
            <span className="opacity-40">·</span>
            <span>東西方命理與自我覺察書房（僅供文化與生活參考，非醫療、法律或投資建議）</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {isStandalone && (
              <Link href="/home" className="hover:text-[var(--text-main)] font-medium">
                APP 首頁
              </Link>
            )}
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
