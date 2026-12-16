"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { NAV_GROUPS } from "@/components/layout/MobileBottomNav";
import { BRAND_IDENTITY } from "@/lib/brand";
import { PRICING_PLANS } from "@/lib/entitlements";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { getPathForTab, resolveTabFromLocation } from "@/lib/seoRoutes";
import { STORAGE_KEYS } from "@/lib/storage";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  Compass,
  GitCompare,
  HeartHandshake,
  Layers,
  Lock,
  Orbit,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  Wand2,
} from "lucide-react";

const GUIDED_SCENARIOS = [
  {
    eyebrow: "職涯・談薪・財富節奏",
    question: "正在考慮轉職、談薪、創業，或想抓準未來幾年的擴張與守成期？",
    recommendation: "先看「六大人生專論」的事業與財富風控，再對照「45 年運勢 K 線」抓出順風擴張年。",
    primaryHref: "/personal",
    primaryLabel: "前往事業與財富專論",
    secondaryHref: "/kline",
    secondaryLabel: "看 45 年運勢 K 線",
    icon: TrendingUp,
  },
  {
    eyebrow: "親密關係・合夥協作",
    question: "想看懂自己跟伴侶、曖昧對象或商業合夥人的相處盲點與互補公式？",
    recommendation: "以八字十神、紫微四化互飛與西洋 28 組行星相位同步評分，給出具體可落地的相處鐵律。",
    primaryHref: "/compat",
    primaryLabel: "開啟東西三脈合盤",
    secondaryHref: "/personal",
    secondaryLabel: "看理想伴侶畫像",
    icon: HeartHandshake,
  },
  {
    eyebrow: "眼前抉擇・即時靈感",
    question: "手邊正好卡在一個兩難選擇，想在 3 分鐘內梳理局勢並獲得行動提醒？",
    recommendation: "直接進入 78 張實圖偉特塔羅（含二選一勝率對照）或梅花易數體用生剋，立即展開決策視野。",
    primaryHref: "/tarot",
    primaryLabel: "進入偉特塔羅占卜",
    secondaryHref: "/iching",
    secondaryLabel: "起一卦梅花易數",
    icon: Wand2,
  },
  {
    eyebrow: "系統自學・原典考據",
    question: "熱愛命理卻總被各門派術語搞混，想同時對照東方古籍與西方天文邏輯？",
    recommendation: "用「東西十脈交叉論證」一次看懂共通與分歧，搭配 160 條白話術語與 14 部古典原典隨查隨懂。",
    primaryHref: "/cross",
    primaryLabel: "檢視十脈交叉論證",
    secondaryHref: "/bazi",
    secondaryLabel: "進入真太陽時八字",
    icon: BookOpen,
  },
] as const;

const THREE_STEP_GUIDE = [
  {
    step: "01",
    title: "30 秒輸入生辰・自動真太陽時校準",
    desc: "免註冊即可使用。只要填入國曆生日與大概時辰，系統自動換算各地經度均時差與歷史夏令時，零門檻跨過最容易出錯的排盤門檻。",
  },
  {
    step: "02",
    title: "先讀「天賦出廠手冊」與六大專論",
    desc: "不必先背任何術語。我們會先將東西十脈的結論濃縮為白話總論與年度紅綠燈行動表，3 分鐘就能看懂自己的天賦底牌與順流節奏。",
  },
  {
    step: "03",
    title: "依當下需求深潛十九座專館",
    desc: "想追細節時，再點進八字、紫微、西洋星盤、人類圖、塔羅或雙人合盤；每項斷語皆附原典出處與實戰建議，愈用愈讀懂自己。",
  },
] as const;

const FLAGSHIP_TRIO = [
  {
    code: "GENSHU · TAROT",
    title: "偉特塔羅 × 卡巴拉",
    desc: "78 張 1910 經典原圖、三軸牌面互動、黃金黎明元素尊貴與 3D 生命之樹。",
    href: "/tarot",
    tag: "即時占決",
    icon: Wand2,
  },
  {
    code: "GENSHU · BAZI",
    title: "真太陽時子平八字",
    desc: "秒級均時差校正、四參合定用神、《窮通寶鑑》《滴天髓》《三命通會》原典溯源。",
    href: "/bazi",
    tag: "東方五脈",
    icon: Compass,
  },
  {
    code: "GENSHU · ZIWEI",
    title: "紫微斗數三代疊宮",
    desc: "本命・大限・流年三代四化飛星、48 象風險閥與《紫微斗數全書》36 條古賦原典。",
    href: "/ziwei",
    tag: "東方五脈",
    icon: Layers,
  },
] as const;

const LANDING_FAQS = [
  {
    q: "GENSHU · 玄樞跟一般 AI 算命網站有什麼本質差異？",
    a: "一般 AI 算命依賴語言模型即興生成，同一生辰重問三次常出現互相矛盾的結果。GENSHU · 玄樞採用 64 支純確定性天文曆法與古典規則引擎，結合 59 座結構化典籍庫，相同生辰 100% 重現一致盤面，每條斷語皆有古籍或天文依據可查。",
  },
  {
    q: "我完全不懂八字、紫微或占星術語，也能看得懂嗎？",
    a: "完全可以。全站專為初學者與深度研究者雙軌設計：每個頁面都先給白話「天賦出廠手冊」與具體行動建議，遇到任何專有名詞（如調候用神、化忌、上升星座、內在權威），點擊底線詞條即可彈出 160 條白話轉譯卡。",
  },
  {
    q: "東方命理跟西方占星結論不一樣時，該怎麼看？",
    a: "這正是十脈交叉論證最有價值的地方：東西方系統高度一致的維度代表你最穩固的「核心天賦底牌」；東西方出現落差的維度，則誠實標出你外在角色與內在渴望的「成長張力課題」。",
  },
  {
    q: "我的出生資料與占卜紀錄會被上傳或外流嗎？",
    a: "所有命造檔案、覺察筆記與占卜紀錄預設採用本機瀏覽器 IndexedDB 與 localStorage 雙軌儲存，免註冊即可使用，不會未經同意上傳第三方，並支援隨時一鍵備份或完全清除。",
  },
  {
    q: "手機可以當作獨立 App 直接使用嗎？",
    a: "可以。本站完整支援 PWA 標準，在 iOS Safari 點選「分享 → 加入主畫面」或 Android Chrome 點選「安裝應用程式」，即可在桌面以全螢幕獨立 App 體驗開啟並享有離線典籍檢索。",
  },
] as const;

export function LandingPageClient() {
  const router = useRouter();
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [hasSavedProfile, setHasSavedProfile] = useState(false);
  const [isYin, setIsYin] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);

  // Quick-Start Birth Bar state
  const [quickDate, setQuickDate] = useState("1993-08-18");
  const [quickTime, setQuickTime] = useState("09:30");
  const [quickGender, setQuickGender] = useState<"male" | "female">("female");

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
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => setShowMobileDock(window.scrollY > 360);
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

  const handleQuickStart = (e: React.FormEvent) => {
    e.preventDefault();
    const [yStr, mStr, dStr] = quickDate.split("-");
    const [hStr, minStr] = quickTime.split(":");
    const draft = {
      name: "緣主",
      year: Number(yStr) || 1993,
      month: Number(mStr) || 8,
      day: Number(dStr) || 18,
      hour: Number(hStr) || 9,
      minute: Number(minStr) || 30,
      gender: quickGender,
      longitude: 121.5654,
      latitude: 25.033,
      timezoneOffset: 8,
      targetYear: new Date().getFullYear(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEYS.LAST_FORM, JSON.stringify(draft));
    } catch {
      // ignore storage quota errors
    }
    router.push("/overview");
  };

  const activeLayer = NAV_GROUPS[activeLayerIdx] ?? NAV_GROUPS[0];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      {/* 1. Minimal Gallery Top Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <BrandEmblem size={30} variant="seal" className="rounded-lg shrink-0" />
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="font-display-latin text-base sm:text-lg font-bold tracking-[0.16em] text-[var(--text-main)]">
                GENSHU
              </span>
              <span className="tone-gold font-bold">·</span>
              <span className="font-serif-editorial text-sm sm:text-base font-bold tracking-[0.1em] text-[var(--text-main)]">
                玄樞
              </span>
            </div>
          </Link>

          <nav aria-label="首頁導覽" className="hidden lg:flex items-center gap-5 text-xs font-semibold text-[var(--text-muted)]">
            <a href="#guide" className="hover:text-[var(--text-main)] transition-colors">
              使用導引
            </a>
            <a href="#brand-story" className="hover:text-[var(--text-main)] transition-colors">
              品牌理念
            </a>
            <a href="#modules" className="hover:text-[var(--text-main)] transition-colors">
              十九座專館
            </a>
            <a href="#pricing" className="hover:text-[var(--text-main)] transition-colors">
              方案比較
            </a>
            <a href="#faq" className="hover:text-[var(--text-main)] transition-colors">
              常見問題
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            <Link
              href="/overview"
              className="btn-imperial px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 touch-manipulation"
            >
              <span>{hasSavedProfile ? "續看命盤" : "立即排盤"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* 2. Redesigned Asymmetric Editorial Hero + Live Specimen Preview */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
          {/* Mobile Portrait Dedicated Exhibition Artwork Stage */}
          <div className="md:hidden relative w-full aspect-[16/10] overflow-hidden border-b border-[var(--border-subtle)]/60">
            <img
              src="/brand/landing-hero-day.jpg"
              alt="GENSHU · 玄樞 宋代汝窯星象渾儀與墨圓主視覺"
              className="brand-backdrop-day w-full h-full object-cover object-[82%_center] genshu-hero-float"
            />
            <img
              src="/brand/landing-hero-night.jpg"
              alt="GENSHU · 玄樞 松煙夜墨星象渾儀與墨圓主視覺"
              className="brand-backdrop-night w-full h-full object-cover object-[82%_center] genshu-hero-float"
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--bg-page)] via-[var(--bg-page)]/75 to-transparent" />
            <div className="absolute top-3 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-page)]/88 backdrop-blur-md border border-[var(--border-subtle)] text-[10px] font-semibold tracking-[0.1em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
              <span className="font-display-latin uppercase tone-gold">THE HUMAN OPERATING MANUAL</span>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-10 md:py-16 lg:py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: High-Conviction Editorial Value Proposition */}
              <div className="md:col-span-7 space-y-5 animate-scroll-reveal">
                <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full surface-card border border-[var(--border-subtle)] text-[11px] font-semibold tracking-[0.08em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
                  <span className="font-display-latin uppercase tone-gold">THE HUMAN OPERATING MANUAL</span>
                  <span className="text-[var(--text-muted)]">· 東西十脈自我覺察</span>
                </div>

                <div className="space-y-3">
                  <h1 className="font-serif-editorial text-[28px] sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.2] text-[var(--text-main)]">
                    每個人來到世界時，
                    <span className="block mt-1">
                      都帶著一份<span className="tone-brand">天賦出廠手冊</span>
                    </span>
                  </h1>
                  <p className="text-[14px] sm:text-base text-[var(--text-secondary)] leading-[1.85] max-w-xl">
                    不談宿命恐嚇，拒絕 AI 隨機編造。<strong>GENSHU · 玄樞</strong>以 NASA 級星曆與{" "}
                    {KB_MANIFEST.dbFileCount} 座東西方古典原典為鏡，讓八字、紫微、易經、西洋星盤、人類圖與 78 張偉特塔羅同台對話——幫你看清與生俱來的天賦底牌，也讀懂內在拉扯的成長課題。
                  </p>
                </div>

                {/* Primary & Guided CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/overview"
                    className="btn-imperial min-h-[48px] px-5 sm:px-6 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 touch-manipulation"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{hasSavedProfile ? "續看我的十脈命盤" : "30 秒免費開啟我的手冊"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#guide"
                    className="btn-secondary min-h-[48px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 touch-manipulation"
                  >
                    <Compass className="w-4 h-4 tone-brand" />
                    <span>不知道從哪開始？看導引</span>
                  </a>
                </div>

                {/* Live Verified Trust Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  {[
                    { value: "64", label: "確定性推演引擎" },
                    { value: `${KB_MANIFEST.dbFileCount}`, label: "結構化古典原典庫" },
                    { value: "160", label: "白話術語百科詞條" },
                    { value: "100%", label: "同生辰一致重現" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="surface-card rounded-xl px-3 py-2.5 border border-[var(--border-subtle)]"
                    >
                      <div className="font-mono tabular-nums text-lg font-bold tone-brand">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (Desktop/Tablet): Framed Gallery Artwork + Live Specimen Output Card */}
              <div className="hidden md:block md:col-span-5">
                <div className="relative antique-frame rounded-2xl p-2.5 space-y-3">
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-[var(--border-subtle)]">
                    <img
                      src="/brand/landing-hero-day.jpg"
                      alt="GENSHU · 玄樞 宋代汝窯星象渾儀與墨圓主視覺"
                      className="brand-backdrop-day w-full h-full object-cover object-[84%_center] genshu-hero-float"
                    />
                    <img
                      src="/brand/landing-hero-night.jpg"
                      alt="GENSHU · 玄樞 松煙夜墨星象渾儀與墨圓主視覺"
                      className="brand-backdrop-night w-full h-full object-cover object-[84%_center] genshu-hero-float"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10.5px] text-white/90 font-mono">
                      <span>SPECIMEN · 原廠規格預覽</span>
                      <span>十脈同步率 91%</span>
                    </div>
                  </div>

                  {/* Specimen Preview Card: Shows concrete output value immediately */}
                  <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                        你的天賦出廠手冊・十脈座標摘要
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full pill-jade font-bold">
                        東西高共識
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-[10.5px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        八字・癸水身強
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        紫微・天府坐命
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        星盤・太陽獅子
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        人類圖・投射者
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                      系統自動標出「東西共振強項（策略整合）」與「內在成長張力（過度求全）」，並附上未來 12 個月進攻／守成節奏。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Frictionless Quick-Start Birth Bar */}
        <section aria-label="快速起盤入口" className="max-w-6xl mx-auto px-4 sm:px-6 -mt-5 sm:-mt-6 relative z-20">
          <form
            onSubmit={handleQuickStart}
            className="antique-frame rounded-2xl p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-serif-editorial font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 tone-gold" />
                免註冊・立即輸入生辰試算你的十脈出廠手冊
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                資料僅保存於你的本機瀏覽器，隨時可修改出生地與真太陽時
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-4 space-y-1">
                <label htmlFor="qs-date" className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 tone-gold" />
                  國曆出生日期
                </label>
                <input
                  id="qs-date"
                  type="date"
                  value={quickDate}
                  onChange={(e) => setQuickDate(e.target.value)}
                  required
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl mingli-field text-sm font-mono"
                />
              </div>

              <div className="sm:col-span-3 space-y-1">
                <label htmlFor="qs-time" className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                  <Orbit className="w-3.5 h-3.5 tone-gold" />
                  出生時間（可後補校正）
                </label>
                <input
                  id="qs-time"
                  type="time"
                  value={quickTime}
                  onChange={(e) => setQuickTime(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl mingli-field text-sm font-mono"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <span className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 tone-gold" />
                  性別（定大運順逆）
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ["female", "女"],
                      ["male", "男"],
                    ] as const
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setQuickGender(val)}
                      className={`min-h-[44px] rounded-xl text-xs font-bold cursor-pointer border transition-all ${
                        quickGender === val
                          ? "pill-brand border-[var(--accent-brand)]"
                          : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full min-h-[44px] btn-imperial rounded-xl px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>立即開啟十脈排盤</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* 4. Guided User Experience: Scenario-Based Entry ("你現在最想解開哪個問題？") + 3-Step Reading Path */}
        <section id="guide" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
          <div className="space-y-2 max-w-2xl">
            <div className="editorial-eyebrow">01 · GUIDED EXPERIENCE · 新手與進階導引</div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              不用背任何術語——從你現在最在乎的問題開始
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              第一次使用不確定該點哪個專館？直接挑選你此刻最想釐清的生活情境，系統幫你指路到最對應的工具。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GUIDED_SCENARIOS.map((sc) => {
              const Icon = sc.icon;
              return (
                <div
                  key={sc.eyebrow}
                  className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tone-gold">{sc.eyebrow}</span>
                      <div className="w-8 h-8 rounded-lg surface-elevated flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 tone-brand" />
                      </div>
                    </div>
                    <h3 className="font-serif-editorial text-base font-bold text-[var(--text-main)] leading-snug">
                      {sc.question}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {sc.recommendation}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Link
                      href={sc.primaryHref}
                      className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                    >
                      <span>{sc.primaryLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 tone-brand" />
                    </Link>
                    <Link
                      href={sc.secondaryHref}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] transition-colors"
                    >
                      {sc.secondaryLabel}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Step Guided Reading Flow */}
          <div className="surface-elevated rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                推薦閱讀動線：三步讀懂你的十脈出廠手冊
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">3-STEP ONBOARDING FLOW</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {THREE_STEP_GUIDE.map((st) => (
                <div key={st.step} className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-mono text-xs font-bold tone-gold">STEP {st.step}</div>
                  <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Brand Story, Third-Way Positioning & East-West Dual Mirror Artwork */}
        <section id="brand-story" className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-card)]/55 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="editorial-eyebrow">02 · {BRAND_IDENTITY.brandStory.eyebrow}</div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold leading-snug">
                  {BRAND_IDENTITY.brandStory.headline}
                </h2>
                <p className="text-sm font-semibold tone-brand leading-relaxed">
                  {BRAND_IDENTITY.brandStory.subheadline}
                </p>
                <div className="space-y-3 text-sm text-[var(--text-secondary)] leading-[1.85]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center gap-2.5 text-xs">
                  <span className="font-serif-editorial font-bold tone-gold">
                    「{BRAND_IDENTITY.brandStory.closingMotto}」
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="antique-frame rounded-2xl overflow-hidden p-2 sm:p-3 space-y-2.5">
                  <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#f4efe4]">
                    <img
                      src="/brand/landing-dual-mirror.jpg"
                      alt="東方天盤羅經與西方黃道星儀雙鏡交疊概念圖"
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 text-[11px] text-[var(--text-muted)]">
                    <span>左鏡・東方五脈（八字／紫微／易經／奇門／風水）</span>
                    <span className="tone-gold font-semibold">右鏡・西方五脈（星盤／人類圖／塔羅／卡巴拉／盧恩）</span>
                  </div>
                </div>

                {/* 4 Foundational Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BRAND_IDENTITY.pillars.map((p, idx) => (
                    <div
                      key={p.id}
                      className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold tone-gold">0{idx + 1} · {p.code}</span>
                        <ShieldCheck className="w-3.5 h-3.5 tone-brand" />
                      </div>
                      <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {p.title}
                      </h3>
                      <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Three Target Audiences Showcase */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="editorial-eyebrow">WHO IT IS FOR · 為三類探索者量身策展</div>
                  <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold mt-1">
                    無論你是初次好奇、長期自學，還是專業命理顧問
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.targetAudiences.map((ta, idx) => {
                  const Icon = idx === 0 ? Sparkles : idx === 1 ? GitCompare : Briefcase;
                  return (
                    <div
                      key={ta.id}
                      className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display-latin text-[10.5px] uppercase tracking-[0.12em] tone-gold font-bold">
                          {ta.english}
                        </span>
                        <Icon className="w-4 h-4 tone-brand" />
                      </div>
                      <h4 className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                        {ta.label}
                      </h4>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{ta.promise}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {ta.primaryModules.map((mod) => (
                          <span
                            key={mod}
                            className="text-[10.5px] px-2 py-0.5 rounded-full surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Flagship Trio + 6-Layer 19-Module Interactive Atlas */}
        <section id="modules" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="editorial-eyebrow">03 · 6 LAYERS × 19 MODULES</div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
              三大熱門專館與十九卷完整架構
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              從日常即時占卜到深度本命研究，每一卷皆具備獨立路由、白話導讀與古典原典對照，點擊即可直接進入體驗。
            </p>
          </div>

          {/* Flagship Trio Spotlight (Tarot / BaZi / ZiWei) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FLAGSHIP_TRIO.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.code}
                  href={item.href}
                  className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 transition-all flex flex-col justify-between gap-4 group btn-tactile"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display-latin text-[11px] font-bold tracking-[0.14em] tone-gold">
                        {item.code}
                      </span>
                      <span className="text-[10.5px] px-2 py-0.5 rounded-full pill-brand font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl surface-elevated flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 tone-brand" />
                      </div>
                      <h3 className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="text-xs font-bold tone-brand inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>直接進入專館</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Interactive 6-Layer Explorer (Zero Horizontal Scroll) */}
          <div className="space-y-4">
            <div
              role="tablist"
              aria-label="六大篇章切換"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
            >
              {NAV_GROUPS.map((grp, idx) => {
                const active = idx === activeLayerIdx;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLayerIdx(idx)}
                    className={`rounded-xl px-3 py-2.5 text-left border transition-all cursor-pointer touch-manipulation ${
                      active
                        ? "btn-imperial border-transparent"
                        : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 btn-tactile"
                    }`}
                  >
                    <div className={`font-mono text-[10px] font-bold ${active ? "opacity-85" : "tone-gold"}`}>
                      {grp.code} · {grp.items.length} 卷
                    </div>
                    <div className="font-serif-editorial text-xs sm:text-[13px] font-bold mt-0.5 truncate">
                      {grp.group}
                    </div>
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
                    className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-all flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 rounded-lg surface-elevated flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 tone-brand" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] truncate">
                          {item.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0 transition-colors" />
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Transparent Pricing Plans (Direct Single Source from PRICING_PLANS) */}
        <section id="pricing" className="scroll-mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/45 py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <div className="editorial-eyebrow">04 · TRANSPARENT MEMBERSHIP</div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
                免費即可完整排盤，按需求升級深度研究
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                基礎排盤、白話導讀與典籍百科永久免費開放；需要長線流年曲線、雙人合盤或顧問級匯出時再彈性升級。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PRICING_PLANS.map((plan) => {
                const isPro = plan.tier === "pro";
                return (
                  <div
                    key={plan.tier}
                    className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 border ${
                      isPro
                        ? "antique-frame border-[var(--accent-brand)]/60"
                        : "surface-card border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                            {plan.tier}
                          </div>
                          <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-main)]">
                            {plan.name}
                          </h3>
                        </div>
                        {plan.badge && (
                          <span className="text-[10.5px] px-2.5 py-0.5 rounded-full pill-gold font-bold">
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="font-mono tabular-nums text-2xl font-bold text-[var(--text-main)]">
                          {plan.monthlyPriceTwd === 0 ? "免費" : `NT$${plan.monthlyPriceTwd} / 月`}
                        </span>
                        {plan.yearlyPriceTwd > 0 && (
                          <span className="text-xs text-[var(--text-muted)]">
                            年繳 NT${plan.yearlyPriceTwd.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{plan.tagline}</p>

                      <ul className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
                        {plan.highlights.slice(0, 5).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-[var(--text-main)]/90">
                            <Check className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/overview"
                      className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 ${
                        isPro ? "btn-imperial" : "btn-secondary"
                      }`}
                    >
                      <span>{plan.tier === "free" ? "免費立即開始" : `前往體驗 ${plan.name}`}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. FAQ Accordion & Closing CTA */}
        <section id="faq" className="scroll-mt-20 border-t border-[var(--border-subtle)] py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="text-center space-y-2">
              <div className="editorial-eyebrow">05 · FREQUENTLY ASKED QUESTIONS</div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold">
                常見問題與資料隱私承諾
              </h2>
            </div>

            <div className="space-y-2.5">
              {LANDING_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="surface-card rounded-xl border border-[var(--border-subtle)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Closing Gallery CTA */}
            <div className="antique-frame rounded-2xl p-6 sm:p-8 text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tone-gold">
                <Lock className="w-3.5 h-3.5" />
                <span>免註冊・本機隱私雙軌保存・零廣告干擾</span>
              </div>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold">
                準備好打開你的天賦出廠手冊了嗎？
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-lg mx-auto">
                花 30 秒輸入出生時間，同步獲得東方五脈與西方五脈的完整交叉映照報告。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/overview"
                  className="btn-imperial min-h-[46px] px-6 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2"
                >
                  <span>立即開啟十脈排盤</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/tarot"
                  className="btn-secondary min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 tone-brand" />
                  <span>先抽一張今日塔羅</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Thumb-Zone Action Bar */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] mobile-dock-glass border-t border-[var(--border-subtle)] transition-all duration-300 no-print ${
          showMobileDock
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="grid grid-cols-12 gap-2 items-center">
          <Link
            href="/overview"
            className="col-span-8 min-h-[44px] btn-imperial rounded-xl px-4 py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 touch-manipulation"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{hasSavedProfile ? "續看我的十脈命盤" : "立即免費排盤"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/tarot"
            className="col-span-4 min-h-[44px] btn-secondary rounded-xl px-3 py-2 text-xs font-semibold inline-flex items-center justify-center gap-1 touch-manipulation"
          >
            <Wand2 className="w-3.5 h-3.5 tone-brand" />
            <span>塔羅占卜</span>
          </Link>
        </div>
      </div>

      {/* Minimal Official Footer */}
      <footer className="border-t border-[var(--border-subtle)] pt-6 pb-24 md:pb-6 px-4 sm:px-6 text-xs text-[var(--text-muted)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BrandEmblem size={20} variant="seal" className="rounded" />
            <span className="font-display-latin font-bold tracking-[0.14em] text-[var(--text-main)]">
              GENSHU
            </span>
            <span>· 玄樞</span>
            <span className="opacity-50">|</span>
            <span>www.genshu.app</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/overview" className="hover:text-[var(--text-main)]">
              原廠總論
            </Link>
            <Link href="/bazi" className="hover:text-[var(--text-main)]">
              子平八字
            </Link>
            <Link href="/ziwei" className="hover:text-[var(--text-main)]">
              紫微斗數
            </Link>
            <Link href="/tarot" className="hover:text-[var(--text-main)]">
              偉特塔羅
            </Link>
            <Link href="/natal" className="hover:text-[var(--text-main)]">
              西洋星盤
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
