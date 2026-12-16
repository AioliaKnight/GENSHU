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
  ArrowUpRight,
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
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  Wand2,
} from "lucide-react";

const GUIDED_SCENARIOS = [
  {
    code: "01",
    eyebrow: "CAREER & TIMING",
    title: "轉職、談薪或創業，該衝還是先守？",
    desc: "對照八字喜用格局、紫微官祿四化與 45 年運勢 K 線，鎖定年度黃金推進窗與保守蓄能月。",
    primaryLabel: "看職涯專論",
    primaryHref: "/personal",
    secondaryLabel: "45 年 K 線",
    secondaryHref: "/kline",
    icon: Briefcase,
  },
  {
    code: "02",
    eyebrow: "RELATIONSHIP",
    title: "想看懂伴侶、曖昧或合夥人的互動盲點",
    desc: "並排比對雙方八字五行、紫微互飛四化與西洋星盤相位，拆解互補槓桿與摩擦邊界。",
    primaryLabel: "開啟雙人合盤",
    primaryHref: "/compat",
    secondaryLabel: "感情人際專論",
    secondaryHref: "/personal",
    icon: HeartHandshake,
  },
  {
    code: "03",
    eyebrow: "INSTANT MIRROR",
    title: "此刻卡在具體抉擇，需要立即梳理思緒",
    desc: "免生辰即可直入 78 張偉特塔羅或周易梅花易數，透過確定性占星與體用生剋釐清下一步。",
    primaryLabel: "78 張偉特塔羅",
    primaryHref: "/tarot",
    secondaryLabel: "易經梅花即占",
    secondaryHref: "/iching",
    icon: Wand2,
  },
  {
    code: "04",
    eyebrow: "EAST × WEST DIALECTICS",
    title: "八字跟星座講法不同，到底該怎麼看？",
    desc: "進入東西十脈論證工作台，實算陣營內聚度、成因解析與淨收益煞車線，一次看懂雙鏡互補。",
    primaryLabel: "東西論點詳解",
    primaryHref: "/cross",
    secondaryLabel: "子平八字詳盤",
    secondaryHref: "/bazi",
    icon: Scale,
  },
] as const;

const THREE_STEP_RITUAL = [
  {
    step: "01",
    en: "CALIBRATE",
    title: "輸入生辰，自動校準秒級真太陽時",
    desc: "依出生地經緯度與歷史夏令時精準定盤；若時辰待定，引擎自動切換至 82% 自適應權重模式，絕不偽造精確度。",
  },
  {
    step: "02",
    en: "SYNTHESIZE",
    title: "先讀原廠總論與東西十脈雙鏡辯證",
    desc: "三分鐘掌握性格底色、年度主攻賽道、淨收益亮點與最低分風險煞車線，看清外境時勢與內在步調的同步度。",
  },
  {
    step: "03",
    en: "DEEP DIVE",
    title: "按當下需求深鑽 20 卷專館與原典",
    desc: "隨時深入八字、紫微、西洋星盤、人類圖、印度月宿或塔羅易占，並以 ⌘K 即時查閱 59 座原典與 160 條白話術語。",
  },
] as const;

const PHILOSOPHY_EXTENSIONS = [
  {
    code: "I",
    title: "雙鏡並置",
    en: "Dual-Mirror Synthesis",
    body: "東方五脈觀測外在季節與機會風向，西方五脈映照內心節奏與能量電量。",
  },
  {
    code: "II",
    title: "零 AI 幻覺實算",
    en: "Zero AI Hallucination",
    body: "擁抱 AI 時代知識工程的同時，排盤與論斷堅持零 AI 幻覺，相同生辰 100% 精準一致。",
  },
  {
    code: "III",
    title: "咖啡桌旁古籍",
    en: "Living Canons",
    body: "將 59 座東西方經典譯成聽得懂的生活白話，清楚標出加分亮點與煞車底線。",
  },
  {
    code: "IV",
    title: "一人專屬展廳",
    en: "Private Light Gallery",
    body: "晝夜雙境美術館留白體驗，免註冊即用，生辰與檔案完全留在你的裝置裡。",
  },
] as const;

const FLAGSHIP_TRIO = [
  {
    code: "APP 01",
    brand: "GENSHU · TAROT",
    title: "偉特塔羅 × 黃金黎明原型",
    desc: "78 張實圖偉特牌陣，完整整合四層占星旬度、元素尊貴與當下行動建議。",
    href: "/tarot",
    tag: "免生辰即占",
  },
  {
    code: "APP 02",
    brand: "GENSHU · BAZI",
    title: "真太陽時子平八字 × 九典實證",
    desc: "秒級節氣交節、56 顆古典神煞、窮通寶鑑調候與 45 年流年運勢 K 線。",
    href: "/bazi",
    tag: "東方核心主力",
  },
  {
    code: "APP 03",
    brand: "GENSHU · ZIWEI",
    title: "紫微斗數 × 三代疊宮飛星",
    desc: "十二宮三方四正、北派 48 飛星四化與 36 條古典星曜格局即時驗證。",
    href: "/ziwei",
    tag: "深度流年羅盤",
  },
] as const;

const LANDING_FAQS = [
  {
    q: "不知道準確出生時辰，也能排盤與看懂十脈論證嗎？",
    a: "可以。系統內建「時辰待定自適應權重模式」，會自動調降高度依賴時辰的紫微與奇門比重，強化八字三柱、西洋星盤、印度月宿、本命塔羅與生命靈數權重，仍可維持 82% 以上的高可靠度。",
  },
  {
    q: "在 AI 時代，GENSHU 如何結合天文實算與新科技帶來更好的體驗？",
    a: "AI 時代為命理帶來了跨文化知識整理與白話轉譯的新契機，但一般聊天機器人直接推算容易產生誤差。GENSHU 的核心差異化正是「零 AI 幻覺」：由純確定性天文曆法引擎負責秒級真太陽時與十脈排盤，相同生辰 100% 精準重現、絕不隨機飄移；同時結合 AI 時代知識工程將 59 座典籍翻成白話，並支援匯出結構化 AI 就緒命盤脈絡，讓任何深度對話都建立在零誤差事實之上。",
  },
  {
    q: "當東方八字／紫微與西方占星／人類圖觀點不同時，該聽哪邊？",
    a: "東方五脈擅長刻畫外在環境時勢與結構承載力，西方五脈擅長拆解內在心理動能與能量續航。進入「十脈論證」的「東西論點詳解」頁籤，系統會直接列出兩大陣營一致度、溫差成因與淨收益執行建議。",
  },
  {
    q: "我的出生年月日時會被上傳或用於廣告追蹤嗎？",
    a: "不會。你可以免註冊直接使用，生辰資料與收藏命造檔案僅儲存於你自己的裝置本機，絕不販售、不追蹤，資料主權完全屬於你。",
  },
  {
    q: "手機可以像獨立 App 一樣流暢操作嗎？",
    a: "可以。本站支援 PWA 標準，在 iOS Safari 點選「分享 → 加入主畫面」或 Android Chrome 點選「安裝應用程式」，即可全螢幕獨立開啟並享有離線典籍速查。",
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
    <div className="min-h-[100dvh] flex flex-col relative">
      {/* 1. Minimal Architectural Gallery Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)]/80 bg-[var(--bg-page)]/88 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
            <BrandEmblem size={28} variant="seal" className="rounded-lg shrink-0" />
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="font-display-latin text-[15px] sm:text-base font-bold tracking-[0.2em] text-[var(--text-main)]">
                GENSHU
              </span>
              <span className="tone-gold font-bold">·</span>
              <span className="font-serif-editorial text-sm sm:text-[15px] font-bold tracking-[0.12em] text-[var(--text-main)]">
                玄樞
              </span>
            </div>
          </Link>

          <nav
            aria-label="首頁區塊導覽"
            className="hidden md:flex items-center gap-6 text-[12px] font-medium tracking-wide text-[var(--text-muted)]"
          >
            <a href="#guide" className="hover:text-[var(--text-main)] transition-colors">
              01 情境導覽
            </a>
            <a href="#brand-story" className="hover:text-[var(--text-main)] transition-colors">
              02 雙鏡哲學
            </a>
            <a href="#modules" className="hover:text-[var(--text-main)] transition-colors">
              03 十脈圖譜
            </a>
            <a href="#pricing" className="hover:text-[var(--text-main)] transition-colors">
              04 方案
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            <Link
              href="/overview"
              className="btn-imperial btn-tactile px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span>{hasSavedProfile ? "續看命盤" : "免費起盤"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* 2. Contemporary Art-Gallery Editorial Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)]/80">
          {/* Ambient James-Turrell-inspired Atmospheric Light Field */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full blur-3xl opacity-35"
            style={{
              background:
                "radial-gradient(circle, var(--accent-brand) 0%, var(--accent-gold) 45%, transparent 72%)",
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 7 Cols: Modern Editorial Typography & Metrics */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full surface-elevated border border-[var(--border-subtle)] text-[10.5px] font-mono tracking-[0.16em] uppercase text-[var(--text-muted)]">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: "var(--accent-brand)" }}
                  />
                  <span>GENSHU · ARCHITECTURE OF SELF, ILLUMINATED</span>
                </div>

                <div className="space-y-4">
                  <h1 className="text-[32px] sm:text-5xl lg:text-[54px] font-bold tracking-[-0.02em] leading-[1.14] text-[var(--text-main)]">
                    在光影與星曆之間
                    <span className="block mt-1.5 font-serif-editorial font-normal tone-brand text-[25px] sm:text-[36px] lg:text-[40px] tracking-[0.04em]">
                      讀懂你的本命盤與流年節律
                    </span>
                  </h1>

                  <p className="text-[14.5px] sm:text-base text-[var(--text-secondary)] leading-[1.85] max-w-xl">
                    {BRAND_IDENTITY.brandStory.subheadline}
                  </p>
                </div>

                {/* Primary & Secondary Modern Pill CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/overview"
                    className="btn-imperial btn-tactile px-6 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span>{hasSavedProfile ? "回到我的專屬命盤" : "立即免費生成出廠手冊"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/cross"
                    className="btn-secondary btn-tactile px-5 py-3.5 rounded-full text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <Scale className="w-4 h-4 tone-brand" />
                    <span>看東西論點詳解</span>
                  </Link>
                </div>

                {/* Swiss Architectural 4-Metric Hairline Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 pt-6 border-t border-[var(--border-subtle)]/80">
                  {[
                    { value: `${KB_MANIFEST.dbFileCount}`, unit: "座", label: "東西方古典原典" },
                    { value: "10", unit: "脈", label: "獨立體系交叉印證" },
                    { value: "0", unit: "%", label: "AI 幻覺・100% 天文實算" },
                    { value: "100", unit: "%", label: "本機隱私資料主權" },
                  ].map((m, idx) => (
                    <div
                      key={m.label}
                      className={`pr-4 ${
                        idx > 0 ? "sm:border-l sm:border-[var(--border-subtle)]/80 sm:pl-4" : ""
                      }`}
                    >
                      <div className="font-mono text-2xl sm:text-[26px] font-bold tracking-tight text-[var(--text-main)] leading-none">
                        {m.value}
                        <span className="text-xs font-medium tone-gold ml-0.5">{m.unit}</span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-1.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Contemporary Art Gallery Sculpture Frame + Floating Frosted Specimen */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] surface-card">
                  {/* Contemporary Art Light Installation (Auto Yang/Yin Swap) */}
                  <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/brand/landing-art-day.jpg"
                      alt="GENSHU 玄樞 — 當代美術館石雕與天文光影裝置（陽面）"
                      className="w-full h-full object-cover object-center brand-backdrop-day"
                    />
                    <img
                      src="/brand/landing-art-night.jpg"
                      alt="GENSHU 玄樞 — 當代夜墨星軌光影裝置（陰面）"
                      className="w-full h-full object-cover object-center brand-backdrop-night"
                    />
                    {/* Minimalist Top Exhibition Index Tag */}
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-page)]/82 backdrop-blur-md border border-[var(--border-subtle)] text-[10px] font-mono tracking-[0.14em] uppercase text-[var(--text-main)]">
                      <span>FIG. 01</span>
                      <span className="opacity-40">/</span>
                      <span>LIGHT × ORBIT</span>
                    </div>

                    {/* Floating Frosted-Glass Live Specimen Preview */}
                    <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-xl p-3.5 sm:p-4 bg-[var(--bg-page)]/86 backdrop-blur-xl border border-[var(--border-subtle)] space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-mono tracking-[0.14em] uppercase tone-brand font-bold">
                          SPECIMEN · 十脈本命合參預覽
                        </span>
                        <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-full pill-jade font-bold">
                          東西同頻 92%
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="rounded-lg px-2.5 py-1.5 surface-card/90 border border-[var(--border-subtle)]">
                          <div className="text-[10px] text-[var(--text-muted)]">東方五脈・外境時勢</div>
                          <div className="font-mono font-bold tone-jade mt-0.5">84 分 · 內聚 88%</div>
                        </div>
                        <div className="rounded-lg px-2.5 py-1.5 surface-card/90 border border-[var(--border-subtle)]">
                          <div className="text-[10px] text-[var(--text-muted)]">西方五脈・內在動能</div>
                          <div className="font-mono font-bold tone-gold mt-0.5">79 分 · 內聚 85%</div>
                        </div>
                      </div>
                      <p className="text-[11px] leading-snug text-[var(--text-secondary)]">
                        淨收益焦點：順勢放大核心代表作；煞車線：重大簽約前複核條款並保留安全底盤。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Architectural Quick-Start Birth Bar (Zero Friction, 16px Mobile Inputs) */}
            <form
              onSubmit={handleQuickStart}
              className="mt-8 sm:mt-10 rounded-2xl p-4 sm:p-5 surface-card border border-[var(--border-subtle)] shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-end gap-3.5">
                <div className="lg:w-56 shrink-0 space-y-1">
                  <div className="text-[10.5px] font-mono tracking-[0.16em] uppercase tone-brand font-bold">
                    QUICK START · 免註冊即算
                  </div>
                  <div className="text-sm font-bold text-[var(--text-main)]">
                    30 秒開啟你的十脈總覽
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                  <label className="space-y-1 block">
                    <span className="text-[11px] font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> 陽曆出生日期
                    </span>
                    <input
                      id="qs-date"
                      type="date"
                      value={quickDate}
                      onChange={(e) => setQuickDate(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl surface-elevated border border-[var(--border-subtle)] text-base sm:text-sm font-mono text-[var(--text-main)] focus:border-[var(--accent-brand)]"
                      required
                    />
                  </label>

                  <label className="space-y-1 block">
                    <span className="text-[11px] font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
                      <Orbit className="w-3 h-3" /> 出生時間（可事後調）
                    </span>
                    <input
                      id="qs-time"
                      type="time"
                      value={quickTime}
                      onChange={(e) => setQuickTime(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl surface-elevated border border-[var(--border-subtle)] text-base sm:text-sm font-mono text-[var(--text-main)] focus:border-[var(--accent-brand)]"
                    />
                  </label>

                  <div className="space-y-1">
                    <span className="text-[11px] font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
                      <User className="w-3 h-3" /> 命造性別（大運順逆）
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 h-11 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)]">
                      {(["female", "male"] as const).map((val) => {
                        const active = quickGender === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setQuickGender(val)}
                            className={`rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? "btn-imperial"
                                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                            }`}
                          >
                            {val === "female" ? "女命" : "男命"}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-imperial btn-tactile h-11 px-6 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  <span>立即排盤</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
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
                  01 · CURATED ENTRY POINTS
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
                  從你此刻最在意的問題切入
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                不必一次讀懂十大學派。依照你現在面臨的真實生活場景，直接進入對應專館獲取白話行動指南。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GUIDED_SCENARIOS.map((sc) => {
                const Icon = sc.icon;
                return (
                  <article
                    key={sc.code}
                    className="group surface-card rounded-2xl p-6 border border-[var(--border-subtle)] flex flex-col justify-between gap-5 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-mono tracking-[0.18em] text-[var(--text-muted)]">
                          {sc.code} · {sc.eyebrow}
                        </span>
                        <Icon className="w-4 h-4 tone-brand opacity-80" />
                      </div>
                      <h3 className="text-lg font-bold tracking-tight text-[var(--text-main)] leading-snug">
                        {sc.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-[var(--text-secondary)] leading-relaxed">
                        {sc.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap pt-3 border-t border-[var(--border-subtle)]/80">
                      <Link
                        href={sc.primaryHref}
                        className="btn-imperial btn-tactile px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <span>{sc.primaryLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={sc.secondaryHref}
                        className="btn-secondary btn-tactile px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1"
                      >
                        <span>{sc.secondaryLabel}</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Minimalist 3-Step Reading Ritual */}
          <div className="rounded-2xl p-6 sm:p-8 surface-elevated border border-[var(--border-subtle)] space-y-6">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-main)]">
                三步驟讀懂你的天賦出廠手冊
              </h3>
              <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[var(--text-muted)]">
                3-STEP READING FLOW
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
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
                    {BRAND_IDENTITY.brandEtymology.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                  {BRAND_IDENTITY.brandEtymology.lead}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BRAND_IDENTITY.brandEtymology.items.map((item) => (
                  <article
                    key={item.glyph}
                    className="surface-card rounded-2xl p-6 border border-[var(--border-subtle)] flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-subtle)]/80 pb-3">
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
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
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
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    02 · {BRAND_IDENTITY.brandStory.eyebrow}
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-[1.2] text-[var(--text-main)]">
                    {BRAND_IDENTITY.brandStory.headline}
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <blockquote className="pl-4 border-l-2 border-[var(--accent-gold)] font-serif-editorial text-base sm:text-lg text-[var(--text-main)] tracking-wide">
                  「{BRAND_IDENTITY.brandStory.closingMotto}」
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

            {/* 4 Foundational Pillars in Swiss Hairline Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BRAND_IDENTITY.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="surface-card rounded-2xl p-6 border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono tracking-[0.16em] text-[var(--text-muted)]">
                    <span className="tone-brand font-bold">{pillar.code}</span>
                    <span>{pillar.english}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-main)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {pillar.summary}
                  </p>
                  <div className="pt-2 border-t border-[var(--border-subtle)]/80 text-[11px] font-medium tone-jade inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{pillar.evidence}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 2B-2. Five Long-Term Brand Moats (Architectural Grid) */}
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                    WHY GENSHU LASTS · 五大結構護城河
                  </div>
                  <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
                    為什麼 GENSHU 在 AI 時代依然無可取代
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                  從零 AI 幻覺的實算底座、活盤時間校準到實體造物美學，層層構築長期信任。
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
                    THE GENSHU CHARTER · 五項美學承諾
                  </div>
                  <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
                    GENSHU 對現代生活者的五項美學承諾
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md leading-relaxed">
                  把我們對真實、精準與私人留白的堅持，寫在展廳最顯眼的地方。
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
                  <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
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
                  <span>切換體驗：{isYin ? "陽・白日美術館" : "陰・深夜松煙墨"}</span>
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
                    五個最適合打開 GENSHU 的生活瞬間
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

            {/* 3 Target Audience Cards */}
            <div className="space-y-5">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--text-muted)]">
                DESIGNED FOR THREE KINDS OF MINDS · 為誰而設計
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
              03 · TEN-TRADITION ATLAS
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
              三大核心入口 × 六層二十卷專館圖譜
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              從單一專長快速切入，或在一站之內橫跨東西方十大體系進行交叉驗證。
            </p>
          </div>

          {/* Flagship Trio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FLAGSHIP_TRIO.map((item) => (
              <Link
                key={item.brand}
                href={item.href}
                className="group surface-card rounded-2xl p-6 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] tracking-[0.16em] tone-gold font-bold">
                      {item.brand}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full pill-jade font-semibold">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-main)] group-hover:tone-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold tone-brand">
                  <span>進入專館</span>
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
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "btn-imperial"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {grp.code} · {grp.group}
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
                04 · TRANSPARENT MEMBERSHIP
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
                先體驗核心價值，按需要選擇深度方案
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                免費版即可完整體驗原廠總論、基礎排盤、塔羅易占與 59 座原典百科檢索。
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
                              年繳 NT${plan.yearlyPriceTwd.toLocaleString()} · 約 US$
                              {plan.monthlyPriceUsd}/mo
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
          </div>
        </section>

        {/* 8. Section 05: Compact FAQ Accordion & Closing Gallery CTA */}
        <section id="faq" className="scroll-mt-20 border-t border-[var(--border-subtle)]/80 py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="space-y-2">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase tone-brand font-bold">
                05 · QUESTIONS & CLARITY
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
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

            {/* Minimal Closing Gallery Banner */}
            <div className="rounded-2xl p-7 sm:p-10 surface-card border border-[var(--border-subtle)] text-center space-y-5">
              <div className="text-[10.5px] font-mono tracking-[0.22em] uppercase tone-gold font-bold">
                GENSHU · 玄樞 · HTTPS://WWW.GENSHU.APP
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
                準備好讀懂你的天賦出廠手冊了嗎？
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
                免註冊、零廣告、生辰資料僅留本機。三十秒開啟東西十脈交叉印證。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/overview"
                  className="btn-imperial btn-tactile px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
                >
                  <span>{hasSavedProfile ? "回到我的命盤" : "立即免費起盤"}</span>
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
            <span>{hasSavedProfile ? "續看我的命盤" : "立即免費起盤"}</span>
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
          <div className="flex items-center gap-2">
            <span className="font-display-latin font-bold tracking-[0.16em] text-[var(--text-main)]">
              GENSHU · 玄樞
            </span>
            <span>·</span>
            <span>天文實算 × 東西十脈自我覺察平台</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/overview" className="hover:text-[var(--text-main)]">
              原廠總論
            </Link>
            <Link href="/cross" className="hover:text-[var(--text-main)]">
              東西論證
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
          </div>
        </div>
      </footer>
    </div>
  );
}
