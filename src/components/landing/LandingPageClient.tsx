"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BrandEmblem, BrandLockup, SongColophonRule, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { SongCornerMarks } from "@/components/common/EditorialPrimitives";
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
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { getPathForTab, resolveTabFromLocation, STUDIO_ROUTES } from "@/lib/seoRoutes";
import { STORAGE_KEYS, applySavedTheme } from "@/lib/storage";
import { markAppHomeSession } from "@/lib/useIsStandalonePwa";
import { useAuthSession } from "@/lib/useAuthSession";
import { AccountStatusPill } from "@/components/common/AccountStatusPill";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Cloud,
  HeartHandshake,
  Home,
  Scale,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";

const GUIDED_SCENARIOS = [
  {
    code: "01",
    eyebrow: "時機與活盤預測",
    title: "轉職、談薪或創業，近 30 天與今年適合衝刺還是觀望？",
    desc: "結合八字、紫微與活盤 30 天 3D 預測曲線，標出近期順風突破窗與變動提醒日，幫你把力氣花在勝率最高的時機。",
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
    en: "活盤校準",
    title: "隨日常回饋持續校準",
    desc: `依需求切換東西方各套系統，或在活盤實驗室透過日常回饋微調個人狀態，讓接下來的趨勢預測更貼近真實步調。`,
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
    desc: "結合十脈本命底圖與日常回饋校準，呈現隨時間演化的 3D 節律曲線。",
    href: "/living-chart",
    tag: "獨家動態活盤",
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
    desc: "依出生地自動校準真太陽時，整合五派古法共識校驗、白話變動提醒與未來 45 年運勢起伏。",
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
    desc: "從命宮、事業、財帛到感情十二宮，一次看懂先天飛星四化格局與今年流年重點。",
    href: "/ziwei",
    tag: "年度運勢必看",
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
    desc: "免生日即可抽牌，亦支援實體桌牌錄入與榮格原型解析，迅速收斂具體行動建議。",
    href: "/tarot",
    tag: "免生日即抽",
  },
] as const;

const LANDING_FAQS = [
  {
    q: "什麼是「活盤實驗室」？跟一般靜態命盤差在哪裡？",
    a: "一般排盤只停留在出生當下的靜態結論；活盤實驗室先以你的十脈本命為底圖，結合五大人格、認知風格與決策情境校準，再加上每日 15 秒體感記錄，動態推演未來 30 天的行動、溝通與休養節奏。",
  },
  {
    q: "不知道自己幾點出生，也能看盤嗎？",
    a: "可以。只要在輸入生辰時勾選「不確定時辰」，系統會自動改用不依賴精確時辰的項目（如八字年月日三柱、太陽與行星星座、生命靈數與即時塔羅占決）綜合分析，依然能保有高可靠度，絕不硬湊結果。",
  },
  {
    q: "這跟直接問一般生成式聊天機器人有什麼不同？",
    a: `一般聊天機器人常會排錯八字干支、漏算節氣交界，且同一題問兩次答案前後矛盾。GENSHU 的所有排盤皆由確定性天文曆法與星曆公式直接實算，相同生辰永遠 100% 一致；並結合 ${KB_MANIFEST.dbFileCount} 座東西方典籍與白話解讀庫，每一條建議都可回溯至具體命盤與原典依據。`,
  },
  {
    q: "八字、紫微跟星座、人類圖講法不太一樣時，該聽哪一邊？",
    a: "東方命理擅長描繪「外在環境氣候與流年時機」，西方占星與人類圖擅長刻畫「內在心理動機與身體決策步調」。在「東西論證」頁面裡，系統會自動標出十脈高度一致的天賦強項，並把分歧處拆解為實用的自我覺察課題。",
  },
  {
    q: "算出來「身弱」「忌神」「化忌」或「空宮」，是不是代表命不好？",
    a: "完全不是。玄樞嚴格反對宿命恐嚇：身弱代表你擅長借力聯盟與高敏銳度，忌神年提醒你先守現金流與降速練功，化忌標記你最在意且容易磨成深度的功課，空宮則代表極高的環境可塑性。所有風險提醒都附帶具體避雷邊界與行動建議。",
  },
  {
    q: "什麼是「真太陽時」？為什麼排盤建議選擇出生城市？",
    a: "我們手錶上的標準時區時間是以統一經線為準，但太陽實際經過各地天頂的時間會因經度而差上十幾分鐘到一小時以上。玄樞內建全球 42 座城市經度與歷史夏令時校準，自動換算出生地真實太陽時間，避免在時辰或節氣交界處排錯盤。",
  },
  {
    q: "晚上 23:00 到 24:00 的「晚子時」出生，系統怎麼處理流派分歧？",
    a: "命理界對晚子時是否換日向來有「夜子時日柱不換」與「23:00 即換次日柱」兩大口徑。玄樞預設採用真太陽時校準後的標準夜子時口徑，同時在典籍指引中透明說明差異，並建議你透過頂部西元年流年器「回測過去 2–3 個轉折年份」親自驗證。",
  },
  {
    q: "可以切換年份提早看明年流年，或回測過去的關鍵年份嗎？",
    a: "可以。無論手機或桌機，頁首與側欄都內建精簡西元年流年切換器，點擊即可瞬間切換去年、今年、明年或任一目標西元年，全站八字流年、紫微流年與運勢走勢會同步重算。",
  },
  {
    q: "輸入的生日與姓名會被上傳或用來投放廣告嗎？",
    a: "完全不會。你可以免註冊直接使用，所有生日資料、親友收藏庫、筆記與占卜紀錄預設只保存在你的個人裝置瀏覽器內，零廣告、不販售、不追蹤。",
  },
  {
    q: "換手機或換電腦時，收藏的親友命盤怎麼安全轉移？",
    a: "提供兩種完全由你掌控的方式：一是在設定中一鍵匯出本機 JSON 備份檔再於新裝置匯入；二是選用 Google 帳號登入，將資料加密備份至你自己 Google Drive 的私人隱藏空間（appDataFolder），平台本身無法讀取你的備份內容。",
  },
  {
    q: "手機可以像一般 App 一樣加到桌面使用嗎？",
    a: "可以。用 iPhone Safari 點「分享 → 加入主畫面」，或 Android Chrome 點「安裝應用程式」，就能以全螢幕獨立 App 形式開啟，並支援離線查閱白話百科與已存命盤。",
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
      setShowMobileDock(y > 360 && distFromBottom > 340);
      if (y < 280) {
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
    <div id="top" className="min-h-[100svh] flex flex-col relative">
      {/* 1. Unified Song-Edition Brand Masthead */}
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-40"
        left={
          <Link href="/" className="genshu-brand-transition flex min-h-[40px] items-center shrink-0 group touch-manipulation">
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
              className="inline-flex min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-0 items-center justify-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)]/80 xl:border-transparent transition-colors btn-tactile whitespace-nowrap shrink-0"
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
              className="hidden sm:inline-flex min-h-[40px] btn-imperial btn-tactile px-3.5 sm:px-4 py-1.5 rounded-xl text-xs font-semibold items-center gap-1.5 whitespace-nowrap shrink-0"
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

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left 7 Cols: Editorial Typography & Metrics */}
              <div className="lg:col-span-7 space-y-6 order-1">
                <div className="inline-flex items-center gap-2.5 text-[length:var(--type-meta)] font-display-latin tracking-[0.2em] uppercase text-[var(--text-muted)]">
                  <span
                    className="w-6 h-[1.5px] shrink-0"
                    style={{ backgroundColor: "var(--accent-brand)" }}
                    aria-hidden="true"
                  />
                  <span>GENSHU | 玄樞 · 天文實算 × 十脈並觀</span>
                </div>

                <div className="space-y-5">
                  <h1 className="font-serif-editorial text-[34px] sm:text-[48px] lg:text-[54px] font-bold tracking-[0.03em] leading-[1.2] text-[var(--text-main)] text-balance">
                    在喧囂的日常裡
                    <span className="block mt-2 font-serif-editorial font-medium tone-brand text-[24px] sm:text-[34px] lg:text-[38px] tracking-[0.06em] leading-[1.3]">
                      看完命盤，關掉頁面，好好生活
                    </span>
                  </h1>

                  <p className="editorial-prose text-[14.5px] sm:text-[15.5px] text-[var(--text-secondary)] max-w-[54ch]">
                    從真太陽時十脈命盤到會隨你演化的「活盤實驗室」，GENSHU 把艱澀古籍翻成聽得懂的生活白話，陪你看清何時順勢衝刺、何時留白蓄力。
                  </p>
                </div>

                {/* Primary & Secondary CTAs (Single Clear Path: Newcomer -> /onboarding, Returning -> /overview) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={hasSavedProfile ? "/overview" : "/onboarding"}
                    className="btn-imperial btn-tactile px-6 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/home"
                    className="btn-secondary btn-tactile px-5 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Home className="w-4 h-4 tone-brand" />
                    <span>進入 APP 首頁</span>
                  </Link>
                </div>

                {/* Quiet Trust Hairline */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1 sm:gap-x-3 text-[length:var(--type-body)] text-[var(--text-muted)]">
                  <span>免註冊即可使用</span>
                  <span className="hidden sm:inline opacity-35" aria-hidden="true">·</span>
                  <span>依出生地校準真太陽時</span>
                  <span className="hidden sm:inline opacity-35" aria-hidden="true">·</span>
                  <span>資料預設留存本機</span>
                </div>

                {/* Architectural 4-Metric Hairline Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 pt-6 border-t border-[var(--border-subtle)]/80">
                  {[
                    { value: `${KB_MANIFEST.dbFileCount}`, unit: "座", label: "古今原典白話轉譯" },
                    { value: "10", unit: "脈", label: "東西方體系同頁對照" },
                    { value: "30", unit: "日", label: "動態活盤節奏預測" },
                    { value: "100", unit: "%", label: "天文實算・資料留存本機" },
                  ].map((m, idx) => (
                    <div
                      key={m.label}
                      className={`pr-4 ${
                        idx > 0 ? "sm:border-l sm:border-[var(--border-subtle)]/80 sm:pl-4" : ""
                      }`}
                    >
                      <div className="font-mono tabular-metrics text-2xl sm:text-[26px] font-bold tracking-tight text-[var(--text-main)] leading-none">
                        {m.value}
                        <span className="text-xs font-medium tone-gold ml-0.5">{m.unit}</span>
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-1.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Studio-Consistent Antique-Frame Armillary + Live Dossier Preview */}
              <div className="lg:col-span-5 order-2">
                <div className="antique-frame rounded-2xl overflow-hidden flex flex-col hover:border-[var(--accent-brand)]/45 transition-colors duration-200">
                  {/* Authentic Xuan-Paper / Pine-Soot Armillary Sphere Visual (Auto Yang/Yin Swap) */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)]/80">
                    <Image
                      src="/brand/landing-hero-day.jpg"
                      alt="GENSHU 玄樞 — 汝窯素宣與青瓷渾天儀星軌（陽面）"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-right brand-backdrop-day" />
                    <Image
                      src="/brand/landing-hero-night.jpg"
                      alt="GENSHU 玄樞 — 松煙墨硯與銅金渾天儀星軌（陰面）"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-right brand-backdrop-night" />
                    <div className="absolute top-0 left-0 px-3 py-1.5 bg-[var(--bg-page)]/94 border-r border-b border-[var(--border-subtle)] rounded-br-lg text-[length:var(--type-meta)] font-mono tracking-[0.1em] text-[var(--text-secondary)]">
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
                            <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-md surface-elevated text-[var(--text-muted)] font-medium">
                              {previewSnapshot.gender === "male" ? "男性" : "女性"}
                            </span>
                          </div>
                          <div className="text-xs font-mono text-[var(--text-muted)] leading-snug break-words">
                            {previewSnapshot.dateLabel} · {previewSnapshot.timeLabel} · {previewSnapshot.cityLabel}
                          </div>
                        </div>
                      </div>
                      <span className="text-[length:var(--type-meta)] font-mono px-2 py-0.5 rounded-full pill-jade font-medium shrink-0">
                        範例預覽 · 兩邊並列看
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[length:var(--type-meta)]">
                      <div className="rounded-xl px-3 py-2 surface-elevated border border-[var(--border-subtle)]">
                        <div className="text-[length:var(--type-body)] text-[var(--text-muted)]">東方看大環境與時機</div>
                        <div className="font-mono font-bold tone-jade mt-0.5">順風推進期</div>
                      </div>
                      <div className="rounded-xl px-3 py-2 surface-elevated border border-[var(--border-subtle)]">
                        <div className="text-[length:var(--type-body)] text-[var(--text-muted)]">西方看內心與狀態</div>
                        <div className="font-mono font-bold tone-gold mt-0.5">能量穩定</div>
                      </div>
                    </div>

                    <p className="text-[length:var(--type-body)] leading-relaxed text-[var(--text-secondary)]">
                      範例讀法：東方看時機、西方看狀態，兩邊講法不同就並列標明，不硬湊一個分數。輸入你的生辰後，這裡換成你的真盤面。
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
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-7"
        >
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[length:var(--type-meta)] font-mono tracking-[0.2em] uppercase tone-brand font-medium">
                  <span>01 · 從你在意的事開始</span>
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                  現在最想先看哪一個問題？
                </h2>
              </div>
              <p className="text-[13px] sm:text-sm text-[var(--text-muted)] max-w-md leading-[1.8]">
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
                    <div className="flex items-center gap-2.5 text-[length:var(--type-meta)] font-mono tracking-[0.16em] text-[var(--text-muted)]">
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
                      className="text-xs sm:text-[13px] font-semibold tone-brand hover:underline underline-offset-4 inline-flex min-h-[40px] items-center gap-1 touch-manipulation"
                    >
                      <span>{sc.primaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href={sc.secondaryHref}
                      className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] underline-offset-4 hover:underline inline-flex min-h-[40px] items-center touch-manipulation"
                    >
                      {sc.secondaryLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Minimalist 3-Step Reading Ritual */}
          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 surface-elevated border border-[var(--border-subtle)] space-y-6">
            <SongCornerMarks size="sm" />
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-main)]">
                只要三步，讀懂你的個人使用說明書
              </h3>
              <span className="text-[length:var(--type-meta)] font-mono tracking-[0.14em] uppercase text-[var(--text-muted)]">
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
                    <span className="text-[length:var(--type-meta)] font-mono tracking-[0.18em] text-[var(--text-muted)]">
                      {s.en}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[var(--text-main)]">{s.title}</h4>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Section 02: Compact Brand Philosophy Bridge (Full Brand Book lives at /brand) */}
        <section
          id="brand-story"
          className="scroll-mt-20 border-y border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/45 py-7 sm:py-8"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[length:var(--type-meta)] font-mono tracking-[0.2em] uppercase tone-gold font-medium">
                    02 · 為什麼選擇玄樞
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] font-serif-editorial">
                    「{BRAND_IDENTITY.cisMotto}」
                  </span>
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-[28px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                  為什麼取名為「玄樞」？
                </h2>
                <p className="text-[13px] sm:text-sm text-[var(--text-secondary)] leading-[1.8]">
                  把古老的智慧凝練成現代人看得懂、用得上的生活參考，幫你在變動裡找到屬於自己的中心點——串連東西方十套系統交互驗證，也一步步探索屬於 AI 世代的現代命理學。
                </p>
              </div>
              <Link
                href="/brand"
                className="btn-secondary btn-tactile px-4.5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 self-start md:self-auto"
              >
                <span>走進完整品牌故事與命理觀</span>
                <ArrowRight className="w-3.5 h-3.5 tone-brand" />
              </Link>
            </div>

            {/* Clean Hairline GENSHU / 玄 / 樞 Etymology Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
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
                          ? "font-display-latin text-xl font-bold tracking-[0.16em] text-[var(--text-main)]"
                          : "font-serif-editorial text-2xl font-bold text-[var(--text-main)]"
                      }
                    >
                      {et.glyph}
                    </span>
                    <span className="text-[length:var(--type-meta)] font-serif-editorial font-medium tone-gold">
                      {et.roman}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] font-medium tone-brand">{et.source}</div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                    {et.meaning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Section 03: Flagship Trio & 6-Layer × 20-Module Interactive Atlas */}
        <section
          id="modules"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[length:var(--type-meta)] font-mono tracking-[0.2em] uppercase tone-brand font-medium">
                <span>03 · 全部功能一覽</span>
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-[32px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                核心入口與完整功能
              </h2>
            </div>
            <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8] max-w-md">
              可以從獨家「活盤實驗室」看未來 30 天節奏，或從最熟悉的八字、紫微與偉特塔羅出發，隨時切換全部東西方工具。
            </p>
          </div>

          {/* Flagship Quartet — Song Five-Kiln Same-Kiln Distinct-Glaze Family */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FLAGSHIP_TRIO.map((item) => (
              <Link
                key={item.brand}
                href={item.href}
                className="relative overflow-hidden group surface-card rounded-2xl p-6 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors duration-200 flex flex-col justify-between gap-5"
              >
                <SongCornerMarks size="sm" />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex items-center justify-center rounded-full p-1 border border-[var(--accent-gold)]/30 bg-[var(--bg-card-elevated)]/65 shrink-0">
                        <BrandEmblem
                          size={34}
                          kiln={item.kiln}
                          className="rounded-lg transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display-latin text-[length:var(--type-meta)] tracking-[0.16em] font-semibold text-[var(--text-main)] truncate">
                          {item.brand}
                        </div>
                        <div className="text-xs font-serif-editorial text-[var(--text-muted)] tracking-[0.08em] mt-0.5">
                          {item.kilnName}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-md font-medium shrink-0 ${item.pillClass}`}>
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-base font-bold text-[var(--text-main)] group-hover:tone-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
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
          <div className="relative overflow-hidden surface-card rounded-2xl p-5 sm:p-7 border border-[var(--border-subtle)] space-y-6">
            <SongCornerMarks size="sm" />
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="六層工具分類">
              {NAV_GROUPS.map((grp, idx) => {
                const active = idx === activeLayerIdx;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLayerIdx(idx)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer touch-manipulation btn-tactile ${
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
              {activeLayer.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.key}
                    href={getPathForTab(item.key)}
                    className="group surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="w-11 h-11 rounded-lg surface-card border border-[var(--accent-brand)]/20 group-hover:border-[var(--accent-brand)]/55 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-7 h-7 tone-brand" />
                      </span>
                      <div className="space-y-1 min-w-0">
                        <div className="text-sm font-bold text-[var(--text-main)] group-hover:tone-brand transition-colors">
                          {item.label}
                        </div>
                        <p className="text-[length:var(--type-body)] text-[var(--text-muted)] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-muted)] group-hover:tone-brand mt-0.5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Night public entrance (Lee 2027-01-01: /night 可公開) */}
        <section aria-label="夜間營業" className="max-w-6xl mx-auto px-4 sm:px-6 pb-7 sm:pb-9">
          <Link href="/night" className="group grid grid-cols-1 sm:grid-cols-[220px_1fr] overflow-hidden rounded-2xl border border-[var(--border-subtle)] surface-card hover:border-[var(--accent-gold)]/60 transition-colors">
            <span className="relative block h-36 sm:h-full min-h-[144px] overflow-hidden bg-[var(--bg-card-elevated)]">
              <Image src="/night/cover-s.webp" alt="雨夜巷子盡頭亮著溫暖燈光的三扇門" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
            </span>
            <span className="flex flex-col justify-center gap-2 p-5 sm:p-6">
              <span className="text-[length:var(--type-meta)] font-mono tracking-[0.2em] tone-gold">夜間營業 · 目前免費完整開放</span>
              <span className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--text-main)]">睡不著，先進一扇門</span>
              <span className="text-[13px] sm:text-sm leading-[1.8] text-[var(--text-secondary)]">一晚一煩惱，只走一扇門：深夜食堂看八字、夜行列車看紫微、屋頂溫室看占星。五幕對話後登記生辰，真盤面八章報告免費完整交付，不收款、不訂閱。</span>
              <span className="text-xs font-semibold tone-brand inline-flex items-center gap-1">推門進去 <ArrowRight className="w-3.5 h-3.5" /></span>
            </span>
          </Link>
        </section>

        {/* 7. Section 04: Transparent Pricing Plans */}
        <section
          id="pricing"
          className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 bg-[var(--bg-card)]/40 py-7 sm:py-9"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[length:var(--type-meta)] font-mono tracking-[0.2em] uppercase tone-brand font-medium">
                04 · 方案介紹
              </div>
              <h2 className="font-serif-editorial text-[22px] sm:text-[28px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
                免費先用，深度報告準備中
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                免費排盤永久保留。目前不收款、不自動續訂；深度報告將採單次購買，收款準備中，開放前不會扣款。以下為規劃方案與價格，先攤開給你看。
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
                          <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-gold font-medium">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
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
                            <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                              規劃價格 · 收款準備中，尚未開放購買
                            </div>
                          </div>
                        )}
                      </div>
                      <ul className="space-y-2 pt-3 border-t border-[var(--border-subtle)]/80">
                        {plan.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2 text-[13px] text-[var(--text-secondary)] leading-[1.8]"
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
                      <span>{plan.tier === "free" ? plan.ctaLabel : "收款準備中，先免費體驗"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Dual-Platform Store Subscription Disclosure */}
            <div className="reading-well rounded-xl border border-[var(--border-subtle)] p-4 text-[length:var(--type-body)] leading-[1.78] text-[var(--text-muted)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="max-w-[70ch]">目前不收款、不自動續訂。未來開放單次深度報告時，價格、內容與條款會在購買前清楚揭露，買不買由你決定。</p>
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
        <section id="faq" className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 py-7 sm:py-9">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-2">
              <div className="text-[length:var(--type-meta)] font-mono tracking-[0.2em] uppercase tone-brand font-medium">
                05 · 先問清楚
              </div>
              <h2 className="font-serif-editorial text-[22px] sm:text-[28px] font-bold tracking-[0.03em] leading-snug text-[var(--text-main)]">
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
                      <p className="mt-3 editorial-prose text-xs sm:text-sm text-[var(--text-secondary)] pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* CIS v7.2 Flagship Celadon-Ground Closing Banner */}
            <div className="relative overflow-hidden rounded-2xl p-7 sm:p-11 bg-[var(--panel-celadon)] text-[var(--panel-celadon-ink)] border border-[var(--panel-celadon-ink)]/20 text-center space-y-5">
            <SongCornerMarks size="md" className="opacity-70" />
              <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[var(--gold-on-dark)]/25" aria-hidden="true" />
              <CelestialArchivalBackdrop motif="celestial" className="opacity-20" />
              <div className="relative z-10 space-y-5">
              <div className="flex justify-center">
                <BrandLockup size="sm" variant="celadon-ground" layout="stacked" subtitle="WWW.GENSHU.APP" />
              </div>
              <h2 className="font-serif-editorial text-[22px] sm:text-[28px] font-bold tracking-[0.03em] leading-snug text-[var(--panel-celadon-ink)]">
                準備好翻開你的個人使用說明書了嗎？
              </h2>
              <p className="text-[13px] sm:text-sm text-[var(--panel-celadon-soft)] max-w-lg mx-auto leading-[1.8]">
                免註冊、無廣告、資料留存本機。輸入出生時間，以天文曆法實算對照你的東西方本命與年度節奏。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href={hasSavedProfile ? "/overview" : "/onboarding"}
                  className="bg-[var(--panel-celadon-ink)] text-[var(--panel-celadon-deep)] hover:bg-white btn-tactile px-6 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/tarot"
                  className="border border-[var(--panel-celadon-ink)]/40 text-[var(--panel-celadon-ink)] hover:bg-white/10 btn-tactile px-5 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[var(--gold-on-dark)]" />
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
          <div className="md:hidden fixed inset-x-3 bottom-[calc(0.65rem+env(safe-area-inset-bottom))] z-40 px-2.5 py-2 rounded-2xl mobile-dock-glass mobile-dock-nav no-print select-none">
            <div className="flex items-center gap-2 max-w-md mx-auto">
              <Link
                href={hasSavedProfile ? "/overview" : "/onboarding"}
                className="flex-1 btn-imperial btn-tactile py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <span>{hasSavedProfile ? "回到我的命盤" : "開始排盤"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/home"
                className="btn-secondary btn-tactile px-3 py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1 shrink-0"
              >
                <Home className="w-3.5 h-3.5 tone-brand" />
                <span>APP 首頁</span>
              </Link>
            </div>
          </div>,
          portalTarget
        )}

      {/* Minimal Architectural Footer */}
      <footer className="py-8 pb-10 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6">
          <SongColophonRule compact />
        </div>
        <nav
          aria-label="二十個命理工具索引"
          className="max-w-6xl mx-auto px-4 sm:px-6 mb-5 pb-5 border-b border-[var(--border-subtle)]/70"
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-0.5 text-xs text-[var(--text-muted)]">
            <span className="font-medium text-[var(--text-secondary)]">二十個工具：</span>
            {STUDIO_ROUTES.map((route) => (
              <Link
                key={route.slug}
                href={route.path}
                className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors"
              >
                {route.name}
              </Link>
            ))}
          </div>
        </nav>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
            <BrandLockup size="sm" variant="seal" />
            <span className="opacity-40">·</span>
            <span>東西方命理與自我覺察書房（僅供文化與生活參考，非醫療、法律或投資建議）</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5">
            <Link href="/home" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              APP 首頁
            </Link>
            <Link href="/brand" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              品牌介紹
            </Link>
            <Link href="/trust" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              信任與方法
            </Link>
            <Link
              href={authUser ? "/login?returnTo=/" : "/login?returnTo=/overview"}
              className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium"
            >
              {authUser ? "帳號與雲端同步" : "帳號登入"}
            </Link>
            <Link href="/overview" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              個人總覽
            </Link>
            <Link href="/cross" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              東西方對照
            </Link>
            <Link href="/bazi" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              子平八字
            </Link>
            <Link href="/ziwei" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              紫微斗數
            </Link>
            <Link href="/natal" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              西洋星盤
            </Link>
            <Link href="/tarot" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)]">
              偉特塔羅
            </Link>
            <Link href="/night" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              夜間營業
            </Link>
            <Link href="/dream" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              夢境海關
            </Link>
            <a href="mailto:info@genshu.app" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              客服聯絡：info@genshu.app
            </a>
            <span className="opacity-30 hidden sm:inline" aria-hidden="true">|</span>
            <Link href="/privacy" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              隱私權政策
            </Link>
            <Link href="/terms" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              服務條款
            </Link>
            <Link href="/support" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] font-medium">
              支援與資料刪除
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
