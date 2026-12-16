"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  Cloud,
  Compass,
  HardDrive,
  Home,
  LogIn,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Wand2,
} from "lucide-react";
import {
  BrandEmblem,
  BrandLockup,
  CelestialArchivalBackdrop,
} from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { NAV_GROUPS } from "@/components/layout/MobileBottomNav";
import { SUB_BRAND_KILN_PALETTE } from "@/lib/palette";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { getPathForTab } from "@/lib/seoRoutes";
import {
  STORAGE_KEYS,
  bootstrapVaultDB,
  getVaultStats,
  idbListDivinationLogs,
  readStorage,
  writeStorage,
  type UnifiedDivinationLog,
} from "@/lib/storage";
import type { BirthFormState, SavedProfileItem } from "@/components/common/BirthProfileForm";
import type { AuthSessionState } from "@/components/common/AccountCloudDialog";

const AccountCloudDialog = dynamic(
  () => import("@/components/common/AccountCloudDialog").then((m) => m.AccountCloudDialog),
  { ssr: false }
);
const PwaInstallBanner = dynamic(
  () => import("@/components/layout/PwaInstallBanner").then((m) => m.PwaInstallBanner),
  { ssr: false }
);

const SHICHEN_GREETINGS: Array<{ start: number; end: number; shichen: string; greeting: string; cue: string }> = [
  { start: 23, end: 24, shichen: "子時", greeting: "夜闌靜思", cue: "適合沉澱思緒、抽一張塔羅或回顧今日筆記" },
  { start: 0, end: 1, shichen: "子時", greeting: "夜闌靜思", cue: "適合沉澱思緒、抽一張塔羅或回顧今日筆記" },
  { start: 1, end: 5, shichen: "丑寅時", greeting: "黎明前夕", cue: "萬籟俱寂之時，宜養精蓄銳、安頓身心" },
  { start: 5, end: 9, shichen: "卯辰時", greeting: "晨光初啟", cue: "展開今日節奏：先看今日吉時與 15 秒活盤脈搏" },
  { start: 9, end: 13, shichen: "巳午時", greeting: "日正當中", cue: "適合推進關鍵決策，對照十脈優勢把握進攻節點" },
  { start: 13, end: 17, shichen: "未申時", greeting: "午後從容", cue: "適合校準人際合作、翻閱典籍百科或雙人合盤" },
  { start: 17, end: 21, shichen: "酉戌時", greeting: "暮色歸心", cue: "為今日收尾復盤，記錄 15 秒狀態與直覺備忘" },
  { start: 21, end: 23, shichen: "亥時", greeting: "靜夜安神", cue: "卸下白日緊繃，以柔和節律為明日蓄能" },
];

function computeLiveShichenMeta(): { shichen: string; greeting: string; cue: string; dateLabel: string } {
  const now = new Date();
  const h = now.getHours();
  const matched =
    SHICHEN_GREETINGS.find((g) => h >= g.start && h < g.end) ?? SHICHEN_GREETINGS[3];
  const dateLabel = now.toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });
  return {
    shichen: matched.shichen,
    greeting: matched.greeting,
    cue: matched.cue,
    dateLabel,
  };
}

const FLAGSHIP_TILES = [
  {
    kiln: "flagship" as const,
    href: "/overview",
    badge: SUB_BRAND_KILN_PALETTE.flagship.kilnName,
    title: "十脈原廠總論",
    desc: "六維天賦雷達、東西交叉印證與年度節奏全貌",
  },
  {
    kiln: "bazi" as const,
    href: "/bazi",
    badge: SUB_BRAND_KILN_PALETTE.bazi.kilnName,
    title: "真太陽時八字",
    desc: "四柱原局、窮通調候、56 神煞與 45 年運勢線",
  },
  {
    kiln: "ziwei" as const,
    href: "/ziwei",
    badge: SUB_BRAND_KILN_PALETTE.ziwei.kilnName,
    title: "紫微十二宮盤",
    desc: "三代疊宮、北派 48 飛星四化與 36 古賦實盤",
  },
  {
    kiln: "tarot" as const,
    href: "/tarot",
    badge: SUB_BRAND_KILN_PALETTE.tarot.kilnName,
    title: "78 張偉特塔羅",
    desc: "實圖三軸牌面互動、10 大牌陣與卡巴拉連動",
  },
] as const;

export function AppHomeClient() {
  const router = useRouter();
  const [isYin, setIsYin] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [timeMeta, setTimeMeta] = useState({
    shichen: "書房時刻",
    greeting: "歡迎回到玄樞書房",
    cue: "以天文曆法實算與東西十脈，安靜看清今日步調",
    dateLabel: "",
  });

  const [activeForm, setActiveForm] = useState<BirthFormState | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<SavedProfileItem[]>([]);
  const [recentLogs, setRecentLogs] = useState<UnifiedDivinationLog[]>([]);
  const [emaDaysCount, setEmaDaysCount] = useState(0);
  const [vaultKB, setVaultKB] = useState("0.0");

  const [showCloudDialog, setShowCloudDialog] = useState(false);
  const [authSession, setAuthSession] = useState<AuthSessionState>({
    loaded: false,
    configured: false,
    authenticated: false,
    user: null,
  });

  const refreshLocalState = useCallback(async () => {
    try {
      await bootstrapVaultDB();
      const lastForm = readStorage<BirthFormState | null>(STORAGE_KEYS.LAST_FORM, null);
      const profiles = readStorage<SavedProfileItem[]>(STORAGE_KEYS.SAVED_PROFILES, []);
      const stats = getVaultStats();
      setActiveForm(lastForm);
      setSavedProfiles(Array.isArray(profiles) ? profiles : []);
      setVaultKB(stats.totalKB);

      const rawEma = window.localStorage.getItem("genshu_daily_ema_entries_v1");
      if (rawEma) {
        const parsed = JSON.parse(rawEma);
        if (Array.isArray(parsed)) setEmaDaysCount(parsed.length);
      } else {
        setEmaDaysCount(0);
      }

      const logs = await idbListDivinationLogs("all");
      setRecentLogs(logs.slice(0, 4));
    } catch {
      // non-fatal
    }
  }, []);

  const refreshAuthSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setAuthSession({
        loaded: true,
        configured: Boolean(data.configured),
        authenticated: Boolean(data.authenticated),
        user: data.user || null,
      });
    } catch {
      setAuthSession((prev) => ({ ...prev, loaded: true }));
    }
  }, []);

  useEffect(() => {
    setTimeMeta(computeLiveShichenMeta());
    try {
      const savedTheme = readStorage<"paper" | "ink" | null>(STORAGE_KEYS.THEME, null);
      if (savedTheme === "ink") {
        document.documentElement.classList.add("theme-ink");
        setIsYin(true);
      } else {
        document.documentElement.classList.remove("theme-ink");
        setIsYin(false);
      }

      const sp = new URLSearchParams(window.location.search);
      const authStatus = sp.get("auth");
      if (authStatus) {
        if (authStatus === "connected") {
          toast.success("已連結 Google 帳號，可立即同步或還原雲端備份");
          setShowCloudDialog(true);
        } else if (authStatus === "cancelled") {
          toast.info("已取消 Google 登入，目前以本機免註冊模式使用");
        } else if (authStatus === "unconfigured") {
          toast.info("目前尚未啟用 Google 雲端憑證，可先使用本機備份檔功能");
          setShowCloudDialog(true);
        } else if (authStatus === "error" || authStatus === "invalid_state") {
          toast.error("Google 帳號驗證未完成，請再試一次");
        }
        sp.delete("auth");
        const cleanQuery = sp.toString();
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}`
        );
      }
    } catch {
      // ignore
    }

    void refreshLocalState();
    void refreshAuthSession();
    setHydrated(true);
  }, [refreshLocalState, refreshAuthSession]);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    writeStorage(STORAGE_KEYS.THEME, next ? "ink" : "paper");
  };

  const handleQuickSwitchProfile = (profile: SavedProfileItem) => {
    const [y, m, d] = (profile.date || "1992-08-18").split("-").map(Number);
    const [hh, mm] = (profile.time || "09:30").split(":").map(Number);
    const nextForm: BirthFormState = {
      name: profile.name || "緣主",
      formerName: profile.formerName || "",
      calendarType: profile.calendarType || "solar",
      isLeapMonth: Boolean(profile.isLeapMonth),
      year: Number.isFinite(y) ? y : 1992,
      month: Number.isFinite(m) ? m : 8,
      day: Number.isFinite(d) ? d : 18,
      hour: Number.isFinite(hh) ? hh : 9,
      minute: Number.isFinite(mm) ? mm : 30,
      unknownTime: Boolean(profile.unknownTime),
      gender: profile.gender === "female" ? "female" : "male",
      cityIdx: typeof profile.cityIdx === "number" ? profile.cityIdx : 0,
      targetYear: new Date().getFullYear(),
    };
    writeStorage(STORAGE_KEYS.LAST_FORM, nextForm);
    toast.success(`已切換至「${nextForm.name}」，正在開啟十脈總論`);
    router.push("/overview");
  };

  const activeName = activeForm?.name?.trim() || "";
  const activeBirthSummary = activeForm
    ? `${activeForm.calendarType === "lunar" ? "農曆" : "陽曆"} ${activeForm.year}-${String(activeForm.month).padStart(2, "0")}-${String(activeForm.day).padStart(2, "0")} ${
        activeForm.unknownTime
          ? "（不確定時辰）"
          : `${String(activeForm.hour).padStart(2, "0")}:${String(activeForm.minute).padStart(2, "0")}`
      }`
    : null;

  const pinnedProfiles = [...savedProfiles]
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
    .slice(0, 4);

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-10">
        {/* Sticky App Home Header */}
        <header className="sticky top-0 z-30 pt-[env(safe-area-inset-top)] border-b border-[var(--border-subtle)]/85 bg-[var(--bg-page)]/92 backdrop-blur-xl">
          <div className="header-brand-hairline w-full" aria-hidden="true" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2.5">
            <Link href="/home" className="flex items-center min-w-0">
              <BrandLockup size="md" variant="seal" subtitle="APP 隨身書房" interactive />
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowCloudDialog(true)}
                className={`min-h-[40px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl surface-card border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer btn-tactile ${
                  authSession.authenticated
                    ? "border-[var(--accent-brand)]/45"
                    : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
                aria-label="開啟雲端與本機資料備份中心"
              >
                <Cloud className={`w-3.5 h-3.5 ${authSession.authenticated ? "tone-brand" : "text-[var(--text-secondary)]"}`} />
                <span className="hidden sm:inline">
                  {authSession.authenticated ? "雲端同步" : "備份還原"}
                </span>
              </button>

              {authSession.authenticated && authSession.user ? (
                <Link
                  href="/login"
                  className="min-h-[40px] sm:min-h-[36px] px-2.5 py-1.5 rounded-xl surface-card border border-[var(--accent-brand)]/40 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-main)] btn-tactile"
                  title={`${authSession.user.name} (${authSession.user.email})`}
                >
                  {authSession.user.picture ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={authSession.user.picture}
                      alt={authSession.user.name}
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-full object-cover border border-[var(--border-strong)]"
                    />
                  ) : (
                    <User className="w-3.5 h-3.5 tone-brand" />
                  )}
                  <span className="hidden md:inline max-w-[80px] truncate">
                    {authSession.user.name}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-main)] btn-tactile"
                >
                  <LogIn className="w-3.5 h-3.5 tone-brand" />
                  <span>登入</span>
                </Link>
              )}

              <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            </div>
          </div>
        </header>

        <main
          id="main-content"
          className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-7"
        >
          <PwaInstallBanner />

          {/* 1. Personal App Hero & Active Profile Card */}
          <section className="relative antique-frame rounded-2xl p-5 sm:p-7 overflow-hidden">
            <CelestialArchivalBackdrop align="right" motif="sumi" className="opacity-30" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tracking-[0.14em] text-[var(--text-muted)]">
                  <span className="px-2 py-0.5 rounded-md pill-brand font-bold">
                    {timeMeta.shichen}
                  </span>
                  {timeMeta.dateLabel && <span>{timeMeta.dateLabel}</span>}
                  <span>·</span>
                  <span>
                    {authSession.authenticated && authSession.user
                      ? `${authSession.user.name} 的書房`
                      : "本機私密書房"}
                  </span>
                </div>

                <div className="space-y-2">
                  <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-[0.03em] text-[var(--text-main)] leading-snug">
                    {activeName
                      ? `${activeName}，${timeMeta.greeting}`
                      : `GENSHU · 玄樞｜${timeMeta.greeting}`}
                  </h1>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-[54ch]">
                    {timeMeta.cue}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link
                    href="/overview"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl btn-imperial text-xs sm:text-sm font-bold inline-flex items-center gap-2 btn-tactile"
                  >
                    <span>{activeForm ? "繼續閱讀十脈總論" : "開始建立我的命盤"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/living-chart"
                    className="min-h-[44px] px-4 py-2.5 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs sm:text-sm font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5 btn-tactile"
                  >
                    <Activity className="w-4 h-4 tone-brand" />
                    <span>今日活盤打卡</span>
                  </Link>
                  <Link
                    href="/tarot"
                    className="min-h-[44px] px-4 py-2.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5 btn-tactile"
                  >
                    <Wand2 className="w-4 h-4 tone-gold" />
                    <span>抽一張塔羅</span>
                  </Link>
                </div>
              </div>

              {/* Right: Active Profile + Cloud Sync Mini-Dashboard */}
              <div className="lg:col-span-5">
                <div className="rounded-xl surface-elevated border border-[var(--border-strong)]/70 p-4 space-y-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-serif-editorial font-bold text-sm shrink-0 ${
                          activeForm?.gender === "female"
                            ? "monogram-seal-female"
                            : "monogram-seal-male"
                        }`}
                      >
                        {(activeName || "玄").slice(0, 1)}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[var(--text-main)] truncate">
                          {activeName || "尚未建立專屬命造"}
                        </div>
                        <div className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                          {activeBirthSummary || "進入總論輸入出生年月日時即可排盤"}
                        </div>
                      </div>
                    </div>
                    <Link
                      href="/overview"
                      className="text-[11px] font-bold tone-brand hover:underline shrink-0"
                    >
                      {activeForm ? "檢視" : "建立"}
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2 py-2">
                      <div className="text-[10px] text-[var(--text-muted)]">收藏命造</div>
                      <div className="font-mono font-bold text-sm text-[var(--text-main)] mt-0.5">
                        {hydrated ? savedProfiles.length : 0} 組
                      </div>
                    </div>
                    <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2 py-2">
                      <div className="text-[10px] text-[var(--text-muted)]">活盤打卡</div>
                      <div className="font-mono font-bold text-sm tone-brand mt-0.5">
                        {hydrated ? emaDaysCount : 0} 天
                      </div>
                    </div>
                    <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2 py-2">
                      <div className="text-[10px] text-[var(--text-muted)]">本機容量</div>
                      <div className="font-mono font-bold text-sm tone-gold mt-0.5">
                        {hydrated ? vaultKB : "0.0"} KB
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                      {authSession.authenticated ? (
                        <>
                          <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0" />
                          <span>已連結 Google 雲端備份</span>
                        </>
                      ) : (
                        <>
                          <HardDrive className="w-3.5 h-3.5 tone-gold shrink-0" />
                          <span>本機私密儲存中</span>
                        </>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCloudDialog(true)}
                      className="tone-brand font-bold hover:underline cursor-pointer"
                    >
                      {authSession.authenticated ? "管理雲端同步" : "登入／備份還原"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Today's 3 Daily Rituals */}
          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] tone-gold font-bold">
                  DAILY RITUALS · 今日覺察節奏
                </div>
                <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  今天從這三件小事開始
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {[
                {
                  href: "/tarot",
                  icon: Wand2,
                  tag: "每日占卜",
                  title: "今日靜心塔羅一牌",
                  desc: "抽取今日專屬偉特牌面，檢視視線互動與正向覺察提醒。",
                  cta: "抽今日牌",
                },
                {
                  href: "/timing",
                  icon: Calendar,
                  tag: "擇吉黃曆",
                  title: "今日十二時辰吉時與方位",
                  desc: "查看喜財福神方位、八宅玄空九宮與個人八字加權好日子。",
                  cta: "查今日吉時",
                },
                {
                  href: "/living-chart",
                  icon: Activity,
                  tag: `已累積 ${emaDaysCount} 天`,
                  title: "15 秒活盤脈搏微校準",
                  desc: "記錄今日能量與專注狀態，動態微調五行氣機與行動配比。",
                  cta: "開始 15 秒打卡",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] transition-colors flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-8 h-8 rounded-xl surface-elevated border border-[var(--border-subtle)] flex items-center justify-center">
                          <Icon className="w-4 h-4 tone-brand" />
                        </span>
                        <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-md reading-well border border-[var(--border-subtle)] text-[var(--text-muted)]">
                          {card.tag}
                        </span>
                      </div>
                      <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <div className="text-xs font-bold tone-brand inline-flex items-center gap-1">
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* 3. Four-Kiln Flagship Modules (Same-Kiln Distinct-Glaze CIS v6.2) */}
          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] tone-brand font-bold">
                  CORE PILLARS · 四大常用核心專館
                </div>
                <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  常用主館直達
                </h2>
              </div>
              <Link
                href="/cross"
                className="text-xs font-semibold tone-brand hover:underline inline-flex items-center gap-1"
              >
                <span>東西十脈對照</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {FLAGSHIP_TILES.map((tile) => (
                <Link
                  key={tile.href}
                  href={tile.href}
                  className="surface-card rounded-2xl p-4 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <BrandEmblem size={34} kiln={tile.kiln} />
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">
                        {tile.badge}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors">
                      {tile.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {tile.desc}
                    </p>
                  </div>
                  <div className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--accent-brand)] inline-flex items-center gap-1">
                    <span>進入專館</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 4. Saved Profiles & Recent Divination Shelf */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Saved Profiles Quick Switcher */}
            <div className="lg:col-span-6 surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)] flex items-center gap-1.5">
                  <Star className="w-4 h-4 tone-gold" />
                  我的命造收藏庫
                </h2>
                <Link href="/overview" className="text-xs font-semibold tone-brand hover:underline">
                  管理全部
                </Link>
              </div>

              {pinnedProfiles.length === 0 ? (
                <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-4 text-xs text-[var(--text-muted)] space-y-2">
                  <p className="leading-relaxed">
                    尚未收藏親友或個人命造檔案。建立後可於此一鍵切換命盤，並快速帶入雙人三脈合盤。
                  </p>
                  <Link
                    href="/overview"
                    className="inline-flex items-center gap-1 font-bold tone-brand hover:underline"
                  >
                    <span>前往建立第一組命造</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pinnedProfiles.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleQuickSwitchProfile(p)}
                      className="text-left rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] p-3 flex items-center gap-2.5 cursor-pointer transition-colors"
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-serif-editorial font-bold text-xs shrink-0 ${
                          p.gender === "female" ? "monogram-seal-female" : "monogram-seal-male"
                        }`}
                      >
                        {(p.name || "緣").slice(0, 1)}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-main)] truncate">
                          {p.name}
                        </div>
                        <div className="text-[10.5px] font-mono text-[var(--text-muted)] truncate">
                          {p.date} · {p.tag || "本人"}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Divination Logs */}
            <div className="lg:col-span-6 surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 tone-brand" />
                  近期占卜覺察日誌
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCloudDialog(true)}
                  className="text-xs font-semibold tone-brand hover:underline cursor-pointer"
                >
                  備份與匯出
                </button>
              </div>

              {recentLogs.length === 0 ? (
                <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-4 text-xs text-[var(--text-muted)] space-y-2">
                  <p className="leading-relaxed">
                    您抽過的偉特塔羅、北歐盧恩與京房六爻紀錄會自動歸檔於本機日誌，並可隨時同步至個人 Google 雲端。
                  </p>
                  <div className="flex flex-wrap gap-3 font-bold">
                    <Link href="/tarot" className="tone-brand hover:underline">
                      偉特塔羅
                    </Link>
                    <Link href="/runes" className="tone-gold hover:underline">
                      北歐盧恩
                    </Link>
                    <Link href="/liuyao" className="text-[var(--text-main)] hover:underline">
                      京房六爻
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {recentLogs.map((log) => (
                    <Link
                      key={log.id}
                      href={log.kind === "tarot" ? "/tarot" : log.kind === "runes" ? "/runes" : "/liuyao"}
                      className="block rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] px-3 py-2.5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--text-main)] truncate">
                          {log.title}
                        </span>
                        <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">
                          {log.createdAt}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                        {log.question} — {log.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 5. Complete 6-Layer × 20-Module Full App Directory (Zero Horizontal Scroll!) */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.18em] tone-brand font-bold">
                  COMPLETE STUDIO INDEX · 六層二十卷完整專館
                </div>
                <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
                  全部 20 座功能專館（內建 {KB_MANIFEST.dbFileCount} 座典籍庫）
                </h2>
              </div>
              <Link href="/" className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:underline">
                檢視品牌介紹頁
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {NAV_GROUPS.map((group) => (
                <div
                  key={group.code}
                  className="surface-card rounded-2xl p-4 border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="space-y-0.5 pb-2 border-b border-[var(--border-subtle)]/80">
                    <div className="text-[10px] font-mono tracking-[0.14em] tone-gold font-bold">
                      LAYER {group.code}
                    </div>
                    <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {group.group}
                    </h3>
                  </div>
                  <div className="space-y-1.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.key}
                          href={getPathForTab(item.key)}
                          className="flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl hover:bg-[var(--bg-card-elevated)] transition-colors group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon className="w-3.5 h-3.5 tone-brand shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate">
                                {item.label}
                              </div>
                              <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                                {item.desc}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-3 h-3 text-[var(--text-muted)] group-hover:text-[var(--accent-brand)] shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Compact Legal & Compliance Footer */}
          <footer className="pt-5 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0" />
              <span>GENSHU · 玄樞｜本機優先・僅供自我覺察與文化參考（非醫療、法律或投資建議）</span>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 font-medium">
              <Link href="/" className="hover:text-[var(--text-main)]">
                品牌首頁
              </Link>
              <Link href="/login" className="hover:text-[var(--text-main)]">
                帳號登入
              </Link>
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
          </footer>
        </main>

        {/* Native-Style Mobile Bottom Tab Bar */}
        <nav
          aria-label="APP 底部快速導覽"
          className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
        >
          <div className="grid grid-cols-5 h-14 max-w-md mx-auto">
            {[
              { href: "/home", label: "首頁", icon: Home, active: true },
              { href: "/overview", label: "總論", icon: Sparkles, active: false },
              { href: "/bazi", label: "八字", icon: Compass, active: false },
              { href: "/tarot", label: "塔羅", icon: Wand2, active: false },
              { href: "/login", label: authSession.authenticated ? "帳號" : "登入", icon: User, active: false },
            ].map((slot) => {
              const Icon = slot.icon;
              return (
                <Link
                  key={slot.href}
                  href={slot.href}
                  aria-current={slot.active ? "page" : undefined}
                  className={`flex flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold transition-colors ${
                    slot.active ? "tone-brand" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{slot.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {showCloudDialog && (
          <AccountCloudDialog
            open={showCloudDialog}
            onClose={() => setShowCloudDialog(false)}
            session={authSession}
            onRefreshSession={refreshAuthSession}
            onVaultRestored={() => void refreshLocalState()}
          />
        )}
      </div>
    </div>
  );
}
