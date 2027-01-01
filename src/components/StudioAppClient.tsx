"use client";

import Link from "next/link";
import React, { startTransition, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { m } from "framer-motion";
import { toast } from "sonner";
import { MotionTabStage } from "@/components/common/MotionPrimitives";
import { scrollPageToTop } from "@/lib/urlSync";
import { THEME_COLOR } from "@/lib/palette";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import { hasFeatureAccess, type PlanTier } from "@/lib/entitlements";
import {
  bootstrapVaultDB,
  buildAnalysisCacheKey,
  clearAllMingliMemory,
  getCachedChartAnalysis,
  readStorage,
  setCachedChartAnalysis,
  STORAGE_KEYS,
  subscribeVaultChanges,
  writeStorage,
  applySavedTheme,
  writeThemeMode,
} from "@/lib/storage";
import type { BirthInput, UnifiedAnalysisResponse } from "@/lib/types";
import { OnboardingWelcomeBanner } from "@/components/common/OnboardingWelcomeBanner";
import { PanelErrorBoundary } from "@/components/common/PanelErrorBoundary";
import { RelatedModulesStrip } from "@/components/common/RelatedModulesStrip";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { BrandEmblem, BrandLockup, SongColophonRule, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { BrandShowcaseSection } from "@/components/common/BrandShowcaseSection";
import { StudioHeader } from "@/components/layout/StudioHeader";
import { TargetYearSwitcher } from "@/components/common/TargetYearSwitcher";
import { getYearGanZhi } from "@/components/common/birth-profile/birthProfileHelpers";
import { SECTION_PLAIN_GUIDES } from "@/lib/plainGuides";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { BRAND_IDENTITY } from "@/lib/brand";
import { STUDIO_ROUTES } from "@/lib/seoRoutes";
import { getPathForTab, getStudioRouteByTab, resolveTabFromLocation, SITE_BRAND } from "@/lib/seoRoutes";
import type { CommercialTab } from "@/components/common/CommercialInfoModal";
import { AppDialog } from "@/components/common/AppDialog";
import { ConsentGate } from "@/components/common/ConsentGate";

function PanelLoadingSkeleton() {
  return (
    <div className="antique-frame rounded-xl p-6 space-y-5" role="status" aria-label="正在載入工具與校準星曆">
      <div className="flex items-center gap-3.5">
        <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="var(--accent-gold)"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              className="genshu-loader-orbit"
            />
            <circle
              cx="24"
              cy="24"
              r="14"
              fill="none"
              stroke="var(--accent-brand)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="62 26"
              className="genshu-loader-orbit"
            />
            <circle cx="24" cy="24" r="2.5" fill="var(--accent-gold)" />
          </svg>
        </div>
        <div className="space-y-1 flex-1 min-w-0">
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
            正在校準真太陽時與典籍座標…
          </div>
          <div className="text-[length:var(--type-body)] text-[var(--text-muted)]">
            正在為你推演命盤與節奏
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-40 rounded-xl skeleton-shimmer" />
        <div className="h-40 rounded-xl skeleton-shimmer" />
      </div>
    </div>
  );
}

const MasterOverviewPanel = dynamic(
  () => import("@/components/panels/MasterOverviewPanel").then((m) => m.MasterOverviewPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const ProWorkbenchBar = dynamic(
  () => import("@/components/common/ProWorkbenchBar").then((m) => m.ProWorkbenchBar),
  { ssr: false }
);
const OnboardingTourDialog = dynamic(
  () => import("@/components/common/OnboardingGuide").then((m) => m.OnboardingTourDialog),
  { ssr: false }
);
const PersonalDossierPanel = dynamic(
  () => import("@/components/panels/PersonalDossierPanel").then((m) => m.PersonalDossierPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const LivingChartLabPanel = dynamic(
  () => import("@/components/panels/LivingChartLabPanel").then((m) => m.LivingChartLabPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const BaziPanel = dynamic(
  () => import("@/components/panels/BaziPanel").then((m) => m.BaziPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const FortuneKLineChart = dynamic(
  () => import("@/components/panels/FortuneKLineChart").then((m) => m.FortuneKLineChart),
  { loading: () => <PanelLoadingSkeleton /> }
);
const ZiWeiGrid = dynamic(
  () => import("@/components/panels/ZiWeiGrid").then((m) => m.ZiWeiGrid),
  { loading: () => <PanelLoadingSkeleton /> }
);
const NatalChartPanel = dynamic(
  () => import("@/components/panels/NatalChartPanel").then((m) => m.NatalChartPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const HumanDesignPanel = dynamic(
  () => import("@/components/panels/HumanDesignPanel").then((m) => m.HumanDesignPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const KabbalahStudioPage = dynamic(
  () => import("@/components/panels/KabbalahStudioPage").then((m) => m.KabbalahStudioPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const TarotPanel = dynamic(
  () => import("@/components/panels/TarotPanel").then((m) => m.TarotPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const RunesPanel = dynamic(
  () => import("@/components/panels/RunesPanel").then((m) => m.RunesPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const IchingBaguaStudioPage = dynamic(
  () => import("@/components/panels/IchingBaguaStudioPage").then((m) => m.IchingBaguaStudioPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const AuspiciousTimingPage = dynamic(
  () => import("@/components/panels/AuspiciousTimingPage").then((m) => m.AuspiciousTimingPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const CompatTimingPage = dynamic(
  () => import("@/components/panels/CompatTimingPage").then((m) => m.CompatTimingPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const CrystalAmuletPage = dynamic(
  () => import("@/components/panels/CrystalAmuletPage").then((m) => m.CrystalAmuletPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const BindruneAtelierPage = dynamic(
  () => import("@/components/panels/BindruneAtelierPage").then((m) => m.BindruneAtelierPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const NamingStudioPage = dynamic(
  () => import("@/components/panels/NamingStudioPage").then((m) => m.NamingStudioPage),
  { loading: () => <PanelLoadingSkeleton /> }
);
const CompatAndTimingPanel = dynamic(
  () => import("@/components/panels/CrossAndToolsPanel").then((m) => m.CompatAndTimingPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const CrossVerificationPanel = dynamic(
  () => import("@/components/panels/CrossAndToolsPanel").then((m) => m.CrossVerificationPanel),
  { loading: () => <PanelLoadingSkeleton /> }
);
const CommandPalette = dynamic(
  () => import("@/components/common/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const GlossaryModal = dynamic(
  () => import("@/components/common/GlossaryModal").then((m) => m.GlossaryModal),
  { ssr: false }
);
const PricingModal = dynamic(
  () => import("@/components/common/PricingModal").then((m) => m.PricingModal),
  { ssr: false }
);
const CommercialInfoModal = dynamic(
  () => import("@/components/common/CommercialInfoModal").then((m) => m.CommercialInfoModal),
  { ssr: false }
);
const AccountCloudDialog = dynamic(
  () => import("@/components/common/AccountCloudDialog").then((m) => m.AccountCloudDialog),
  { ssr: false }
);
import { useAuthSession } from "@/lib/useAuthSession";
import { usePreferredHomeHref } from "@/lib/useIsStandalonePwa";
import {
  BirthProfileForm,
  PROFILE_TAG_PILL,
  type BirthFormState,
  type BirthStudioTab,
  type SavedProfileItem,
} from "@/components/common/BirthProfileForm";
import { ArchivalBreadcrumb } from "@/components/layout/ArchivalBreadcrumb";
import { PwaInstallBanner } from "@/components/layout/PwaInstallBanner";
import { MobileBackToTopButton } from "@/components/layout/ScrollProgressChrome";
import {
  DESKTOP_TABS,
  findNavGroupByTab,
  MobileBottomNav,
  NAV_GROUPS,
  type TabKey,
} from "@/components/layout/MobileBottomNav";
import {
  ArrowUp,
  Briefcase,
  Coins,
  ChevronDown,
  Compass,
  Home,
  Crown,
  Scale,
  ScrollText,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  TrendingUp,
  UserCheck,
  Wand2,
} from "lucide-react";

const DEFAULT_FORM: BirthFormState = {
  name: "陳宇軒",
  formerName: "",
  calendarType: "solar",
  isLeapMonth: false,
  year: 1992,
  month: 8,
  day: 18,
  hour: 9,
  minute: 30,
  unknownTime: false,
  gender: "male",
  cityIdx: 0,
  targetYear: new Date().getFullYear(),
};

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formStateToBirthInput(s: BirthFormState): BirthInput {
  const city = CITY_PRESETS[s.cityIdx] || CITY_PRESETS[0];
  return {
    name: s.name.trim() || "緣主",
    formerName: s.formerName.trim() || undefined,
    calendarType: s.calendarType,
    isLeapMonth: s.calendarType === "lunar" ? s.isLeapMonth : false,
    unknownTime: s.unknownTime,
    date: `${s.year}-${pad2(s.month)}-${pad2(s.day)}`,
    time: `${pad2(s.hour)}:${pad2(s.minute)}`,
    gender: s.gender,
    city: city.name,
    longitude: city.longitude,
    latitude: city.latitude,
    timezoneOffset: city.timezoneOffset,
    targetYear: s.targetYear,
  };
}

export function StudioAppClient({ initialTab = "overview" }: { initialTab?: TabKey }) {
  const [inkNightMode, setInkNightMode] = useState(false); // default = 宣紙墨韻古風
  const [workspaceMode, setWorkspaceMode] = useState<"explorer" | "pro">("explorer");
  const [studioSignature, setStudioSignature] = useState("");
  const [clientNotesMap, setClientNotesMap] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [tier, setTier] = useState<PlanTier>("free");
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [showCloudAccount, setShowCloudAccount] = useState(false);
  const { session: authSession, refresh: refreshAuthSession } = useAuthSession();
  const { homeHref, isAppContext } = usePreferredHomeHref();
  const [pendingLiuyaoCast, setPendingLiuyaoCast] = useState<{
    coinSums: (6 | 7 | 8 | 9)[];
    question?: string;
  } | null>(null);
  const [pendingIchingInspect, setPendingIchingInspect] = useState<{
    binary: string;
    movingLines: number[];
    openModal?: boolean;
  } | null>(null);
  const [showOnboardingTour, setShowOnboardingTour] = useState(false);
  const [brandShowcaseDismissed, setBrandShowcaseDismissed] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState(true);
  const [legalTab, setLegalTab] = useState<CommercialTab | null>(null);
  const [formExpanded, setFormExpanded] = useState(false);
  const [birthStudioTab, setBirthStudioTab] = useState<BirthStudioTab>("create");

  const openBirthStudio = (tab: BirthStudioTab = "create") => {
    setBirthStudioTab(tab);
    setFormExpanded(true);
  };

  const [form, setForm] = useState<BirthFormState>(DEFAULT_FORM);
  const [memoryHydrated, setMemoryHydrated] = useState(false);
  const [hasSavedMemory, setHasSavedMemory] = useState(false);

  const [savedProfiles, setSavedProfiles] = useState<SavedProfileItem[]>([]);
  const [analysis, setAnalysis] = useState<UnifiedAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const analyzeAbortRef = useRef<AbortController | null>(null);

  const selectedCity = CITY_PRESETS[form.cityIdx] || CITY_PRESETS[0];
  const currentInput = formStateToBirthInput(form);

  const runAnalysis = async (payload: BirthInput, showToast = false) => {
    setError(null);
    const cacheKey = buildAnalysisCacheKey(payload);

    // Instant IndexedDB cache hit when not explicitly forcing recalculation
    // Also validate schema completeness so upgraded paipan fields (pillarShenSha / annualTransit / daoistProfile) always populate!
    if (!showToast) {
      const cached = await getCachedChartAnalysis<UnifiedAnalysisResponse>(cacheKey);
      const todayIso = new Date().toISOString().slice(0, 10);
      const isFreshSchema = Boolean(
        cached?.bazi?.pillars?.every((p) => Array.isArray(p.pillarShenSha) && Boolean(p.selfLifeStage)) &&
          cached?.bazi?.annualTransit &&
          cached?.bazi?.daoistProfile?.boneWeight?.components &&
          cached?.bazi?.monthCommander &&
          cached?.bazi?.patternAudit &&
          cached?.bazi?.spousePalaceInsight &&
          cached?.bazi?.wealthMonetization &&
          cached?.bazi?.tenGodDistribution &&
          cached?.nameology?.scoreBreakdown &&
          cached?.nameology?.sanCaiFlow?.classicalLuck &&
          cached?.masterSynthesis?.annualPanorama &&
          cached?.bazi?.annualTransit?.monthlyRhythm?.[0]?.domainScores &&
          cached?.personalProfile?.goldenDecades?.[0]?.firstFiveYears &&
          (cached?.personalProfile?.topics?.length ?? 0) >= 6 &&
          Boolean(cached?.personalProfile?.topics?.[0]?.verdict) &&
          Boolean(cached?.masterSynthesis?.honestVerdict?.decisiveConclusion) &&
          Boolean(cached?.bazi?.facetCommentaries?.[0]?.verdict) &&
          Boolean(cached?.masterSynthesis?.actionPlaybook?.[0]?.weeklyHabit) &&
          Boolean(cached?.natalChart?.liveTransits?.skyPositions?.length) &&
          Boolean(cached?.natalChart?.liveTransits?.retrogradeRadar?.planets?.length) &&
          cached?.natalChart?.liveTransits?.retrogradeRadar?.computedDate === todayIso &&
          Boolean(cached?.vedicNakshatra?.panchang) &&
          Boolean(cached?.vedicNakshatra?.navamshaMoon) &&
          Boolean(cached?.vedicNakshatra?.sadeSati) &&
          Boolean(cached?.ziwei?.flyingSiHua?.mingPalace) &&
          cached?.crossVerification?.consistencyAudit &&
          Boolean(cached?.crossVerification?.smartArbitration?.actionDirectives?.length) &&
          cached?.crossVerification?.algorithmVersion === "v2.0-dim-aligned" &&
          Boolean(cached?.humanDesign?.variables?.code) &&
          Boolean(cached?.numerology?.pinnacles?.length) &&
          Boolean(cached?.vedicNakshatra?.vimshottari?.antardashaRuler) &&
          Boolean(cached?.annualProfection?.lordActivationAdvice) &&
          Boolean(cached?.crossVerification?.userLifeSynthesis?.coreEdge) &&
          Boolean(cached?.natalChart?.qizhengSiyu?.mingDuMansion) &&
          Boolean(cached?.natalChart?.astrocartography?.lines?.length)
      );
      if (cached && isFreshSchema) {
        setAnalysis(cached);
        setLoading(false);
        return;
      }
    }

    analyzeAbortRef.current?.abort();
    const controller = new AbortController();
    analyzeAbortRef.current = controller;

    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const json = (await res.json()) as UnifiedAnalysisResponse & { error?: string };
      if (!res.ok) throw new Error(json.error || "排盤失敗");
      setAnalysis(json);
      void setCachedChartAnalysis(
        cacheKey,
        `${payload.name || "未命名"} · ${payload.date} (${payload.targetYear || new Date().getFullYear()})`,
        json
      );
      if (showToast) {
        toast.success(`已更新「${payload.name}」十脈命盤並寫入本機快取`);
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      const msg = e instanceof Error ? e.message : "排盤計算發生異常";
      setError(msg);
      toast.error(msg);
    } finally {
      if (analyzeAbortRef.current === controller) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    void bootstrapVaultDB();
    void refreshAuthSession();
    try {
      const sp = new URLSearchParams(window.location.search);
      const authStatus = sp.get("auth");
      if (authStatus) {
        if (authStatus === "connected") {
          toast.success("已成功連結 Google 帳號，現在可使用雲端備份與還原");
          setShowCloudAccount(true);
        } else if (authStatus === "cancelled") {
          toast.info("已取消 Google 帳號登入");
        } else if (authStatus === "unconfigured") {
          toast.info("目前尚未設定 Google 雲端憑證，可先使用本機備份檔功能");
          setShowCloudAccount(true);
        } else if (authStatus === "invalid_state" || authStatus === "error") {
          void import("@/lib/supabase/client").then(async ({ createSupabaseBrowserClient }) => {
            const sb = createSupabaseBrowserClient();
            const { data } = sb ? await sb.auth.getUser().catch(() => ({ data: { user: null } })) : { data: { user: null } };
            if (!data?.user) {
              toast.error("Google 帳號驗證未完成，請重新嘗試");
            }
          });
        }
        sp.delete("auth");
        const nextSearch = sp.toString();
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`
        );
      }
    } catch {
      // ignore URL cleanup errors
    }
    const unsubSync = subscribeVaultChanges((topic) => {
      if (topic === STORAGE_KEYS.SAVED_PROFILES) {
        const nextProfiles = readStorage<SavedProfileItem[]>(STORAGE_KEYS.SAVED_PROFILES, []);
        setSavedProfiles(nextProfiles);
      }
    });
    let initialForm = DEFAULT_FORM;
    try {
      if (localStorage.getItem("genshu_brand_showcase_dismissed_v1") === "1") {
        setBrandShowcaseDismissed(true);
      }
      const savedTier = localStorage.getItem(STORAGE_KEYS.TIER) as PlanTier | null;
      if (savedTier && ["free", "pro", "master"].includes(savedTier)) {
        setTier(savedTier);
      }

      setInkNightMode(applySavedTheme());

      const savedMode = readStorage<"explorer" | "pro" | null>(STORAGE_KEYS.WORKSPACE_MODE, null);
      if (savedMode === "pro" || savedMode === "explorer") setWorkspaceMode(savedMode);
      const savedSig = readStorage<string>(STORAGE_KEYS.PRACTITIONER_SIG, "");
      if (typeof savedSig === "string") setStudioSignature(savedSig);
      const savedNotes = readStorage<Record<string, string>>(STORAGE_KEYS.CLIENT_NOTES, {});
      if (savedNotes && typeof savedNotes === "object") setClientNotesMap(savedNotes);

      const onboardingState = readStorage<{ dismissed?: boolean; completed?: boolean } | null>(
        STORAGE_KEYS.ONBOARDING_STATE,
        null
      );
      setOnboardingDismissed(Boolean(onboardingState?.dismissed || onboardingState?.completed));

      const resolvedFromUrl = resolveTabFromLocation(window.location.pathname, window.location.search);
      const hasLegacyQuery = new URLSearchParams(window.location.search).has("tab");
      const preferredTab = resolvedFromUrl ?? initialTab;
      if (preferredTab && DESKTOP_TABS.some((t) => t.key === preferredTab)) {
        setActiveTab(preferredTab);
        writeStorage(STORAGE_KEYS.ACTIVE_TAB, preferredTab);
        if (hasLegacyQuery) {
          const canonicalPath = getPathForTab(preferredTab);
          window.history.replaceState({ tab: preferredTab }, "", canonicalPath);
        }
        const routeMeta = getStudioRouteByTab(preferredTab);
        document.title = preferredTab === "overview" ? routeMeta.title : `${routeMeta.title}｜${SITE_BRAND}`;
      }

      const savedProfilesList = readStorage<SavedProfileItem[]>(STORAGE_KEYS.SAVED_PROFILES, []);
      if (Array.isArray(savedProfilesList) && savedProfilesList.length > 0) {
        setSavedProfiles(savedProfilesList);
      }

      const storedForm = readStorage<Partial<BirthFormState> | null>(STORAGE_KEYS.LAST_FORM, null);
      if (storedForm && typeof storedForm.year === "number" && typeof storedForm.month === "number") {
        initialForm = {
          ...DEFAULT_FORM,
          ...storedForm,
          cityIdx:
            typeof storedForm.cityIdx === "number" && storedForm.cityIdx < CITY_PRESETS.length
              ? storedForm.cityIdx
              : 0,
          targetYear:
            typeof storedForm.targetYear === "number" && storedForm.targetYear >= 1950
              ? storedForm.targetYear
              : new Date().getFullYear(),
        };
        setForm(initialForm);
        setHasSavedMemory(true);
      }
    } catch {
      // ignore storage errors
    } finally {
      setMemoryHydrated(true);
    }

    runAnalysis(formStateToBirthInput(initialForm));

    // Global IME-safe shortcuts: ⌘K / Ctrl+K -> Instant Command Palette, ⌘/ / Ctrl+/ -> Classical Encyclopedia
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShowCommandPalette((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        setShowGlossary((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      unsubSync();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Sync browser/PWA status bar theme-color dynamically with Taiji Yang/Yin toggle
  useEffect(() => {
    const color = inkNightMode ? THEME_COLOR.yin : THEME_COLOR.yang;
    document.documentElement.style.backgroundColor = color;
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (metas.length > 0) {
      metas.forEach((m) => m.setAttribute("content", color));
    } else {
      const meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.content = color;
      document.head.appendChild(meta);
    }
    document.documentElement.classList.toggle("theme-ink", inkNightMode);
  }, [inkNightMode]);

  const handleToggleTheme = () => {
    document.documentElement.setAttribute("data-theme-switching", "true");
    setInkNightMode((v) => {
      const next = !v;
      writeThemeMode(next ? "ink" : "paper");
      toast.info(next ? "已切換至 陰・松煙墨硯（溫潤深墨護眼）" : "已切換至 陽・汝窯素宣（宋瓷和紙日間）");
      return next;
    });
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.documentElement.removeAttribute("data-theme-switching");
      });
    });
  };

  const handleSetWorkspaceMode = (nextMode: "explorer" | "pro") => {
    setWorkspaceMode(nextMode);
    writeStorage(STORAGE_KEYS.WORKSPACE_MODE, nextMode);
    toast.info(
      nextMode === "pro"
        ? "已切換為「專業命理師工作台」：開啟顧問報告匯出、自訂署名與論命備註"
        : "已切換為「大眾白話探索模式」：精簡工具條，聚焦直覺閱讀"
    );
  };

  const clientNoteKey = `${form.name.trim() || "緣主"}|${form.year}-${pad2(form.month)}-${pad2(form.day)}`;
  const currentClientNote = clientNotesMap[clientNoteKey] || "";

  const handleChangeStudioSignature = (sig: string) => {
    setStudioSignature(sig);
    writeStorage(STORAGE_KEYS.PRACTITIONER_SIG, sig);
  };

  const handleChangeClientNote = (note: string) => {
    setClientNotesMap((prev) => {
      const next = { ...prev, [clientNoteKey]: note };
      writeStorage(STORAGE_KEYS.CLIENT_NOTES, next);
      return next;
    });
  };

  const handleSelectTier = (nextTier: PlanTier) => {
    setTier(nextTier);
    try {
      localStorage.setItem(STORAGE_KEYS.TIER, nextTier);
    } catch {
      // ignore
    }
  };

  const handlePatchForm = (patch: Partial<BirthFormState>) => {
    setForm((prev) => {
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.LAST_FORM, next);
      setHasSavedMemory(true);
      return next;
    });
  };

  const upsertSavedProfile = (srcForm: BirthFormState, enforceLimit: boolean): boolean => {
    const unlimited = hasFeatureAccess(tier, "unlimited_profiles");
    const targetName = srcForm.name.trim() || "緣主";
    const targetDate = `${srcForm.year}-${pad2(srcForm.month)}-${pad2(srcForm.day)}`;
    const existing = savedProfiles.find((p) => p.name === targetName && p.date === targetDate);
    const item: SavedProfileItem = {
      id: existing?.id || `${Date.now()}`,
      name: targetName,
      formerName: srcForm.formerName.trim() || undefined,
      tag: srcForm.profileTag || existing?.tag || "本人",
      note: srcForm.note?.trim() || existing?.note || undefined,
      pinned: existing?.pinned ?? false,
      updatedAt: new Date().toISOString().slice(0, 10),
      calendarType: srcForm.calendarType,
      isLeapMonth: srcForm.isLeapMonth,
      date: targetDate,
      time: `${pad2(srcForm.hour)}:${pad2(srcForm.minute)}`,
      unknownTime: srcForm.unknownTime,
      gender: srcForm.gender,
      cityIdx: srcForm.cityIdx,
    };
    const deduped = savedProfiles.filter((p) => !(p.name === item.name && p.date === item.date));
    if (enforceLimit && !unlimited && deduped.length >= 2) {
      setShowPricing(true);
      return false;
    }
    const maxCap = unlimited ? 30 : 2;
    const next = [item, ...deduped].slice(0, maxCap);
    setSavedProfiles(next);
    writeStorage(STORAGE_KEYS.SAVED_PROFILES, next);
    return true;
  };

  const handleTogglePinProfile = (id: string) => {
    const next = savedProfiles.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p));
    setSavedProfiles(next);
    writeStorage(STORAGE_KEYS.SAVED_PROFILES, next);
  };

  const handleUpdateProfile = (id: string, patch: Partial<SavedProfileItem>) => {
    const next = savedProfiles.map((p) =>
      p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } : p
    );
    setSavedProfiles(next);
    writeStorage(STORAGE_KEYS.SAVED_PROFILES, next);
  };

  const handleVaultImported = () => {
    const importedProfiles = readStorage<SavedProfileItem[]>(STORAGE_KEYS.SAVED_PROFILES, []);
    setSavedProfiles(Array.isArray(importedProfiles) ? importedProfiles : []);
    const importedSig = readStorage<string>(STORAGE_KEYS.PRACTITIONER_SIG, "");
    if (typeof importedSig === "string") setStudioSignature(importedSig);
    const importedNotes = readStorage<Record<string, string>>(STORAGE_KEYS.CLIENT_NOTES, {});
    if (importedNotes && typeof importedNotes === "object") setClientNotesMap(importedNotes);
    const importedForm = readStorage<Partial<BirthFormState> | null>(STORAGE_KEYS.LAST_FORM, null);
    if (importedForm && typeof importedForm.year === "number" && typeof importedForm.month === "number") {
      const mergedForm = { ...DEFAULT_FORM, ...importedForm };
      setForm(mergedForm);
      setHasSavedMemory(true);
      runAnalysis(formStateToBirthInput(mergedForm), false);
    }
  };

  const handleDismissOnboarding = (completed = false) => {
    setOnboardingDismissed(true);
    writeStorage(STORAGE_KEYS.ONBOARDING_STATE, { dismissed: true, completed });
  };

  const handleSaveProfile = () => {
    const ok = upsertSavedProfile(form, true);
    if (ok) {
      toast.success(`已收藏「${form.name.trim() || "緣主"}」至本機命造庫`);
    }
  };

  const profileToFormState = (p: SavedProfileItem): BirthFormState => {
    const [y, m, d] = p.date.split("-").map(Number);
    const [hh, mm] = p.time.split(":").map(Number);
    return {
      name: p.name,
      formerName: p.formerName || "",
      profileTag: p.tag || "本人",
      note: p.note || "",
      calendarType: p.calendarType || "solar",
      isLeapMonth: Boolean(p.isLeapMonth),
      year: y || 1992,
      month: m || 8,
      day: d || 18,
      hour: Number.isFinite(hh) ? hh : 9,
      minute: Number.isFinite(mm) ? mm : 30,
      unknownTime: Boolean(p.unknownTime),
      gender: p.gender,
      cityIdx: p.cityIdx < CITY_PRESETS.length ? p.cityIdx : 0,
      targetYear: form.targetYear,
    };
  };

  const handleEditProfileInForm = (p: SavedProfileItem) => {
    const nextForm = profileToFormState(p);
    setForm(nextForm);
    writeStorage(STORAGE_KEYS.LAST_FORM, nextForm);
    setHasSavedMemory(true);
  };

  const handleLoadProfile = (p: SavedProfileItem) => {
    const nextForm = profileToFormState(p);
    setForm(nextForm);
    writeStorage(STORAGE_KEYS.LAST_FORM, nextForm);
    setHasSavedMemory(true);
    runAnalysis(formStateToBirthInput(nextForm), true);
    setFormExpanded(false);
  };

  const handleDeleteProfile = (id: string) => {
    const next = savedProfiles.filter((p) => p.id !== id);
    setSavedProfiles(next);
    writeStorage(STORAGE_KEYS.SAVED_PROFILES, next);
    toast.info("已從收藏列表移除該命造");
  };

  const handleClearMemory = () => {
    clearAllMingliMemory();
    setForm(DEFAULT_FORM);
    setSavedProfiles([]);
    setHasSavedMemory(false);
    setInkNightMode(false);
    runAnalysis(formStateToBirthInput(DEFAULT_FORM));
    toast.info("已清除本機暫存記憶並重設範例命造");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    writeStorage(STORAGE_KEYS.LAST_FORM, form);
    setHasSavedMemory(true);
    upsertSavedProfile(form, false);
    handleDismissOnboarding(true);
    runAnalysis(currentInput, true);
    setFormExpanded(false);
  };

  const handleTargetYearChange = (nextYear: number) => {
    const clamped = Math.max(1950, Math.min(2080, Math.round(nextYear)));
    if (clamped === form.targetYear) return;
    const nextForm: BirthFormState = { ...form, targetYear: clamped };
    setForm(nextForm);
    writeStorage(STORAGE_KEYS.LAST_FORM, nextForm);
    const gz = getYearGanZhi(clamped);
    runAnalysis(formStateToBirthInput(nextForm), false);
    toast.success(`已切換至 ${clamped} ${gz.ganZhi}流年`);
  };

  const showAnnualYearStrip =
    activeTab === "overview" ||
    activeTab === "personal" ||
    activeTab === "bazi" ||
    activeTab === "ziwei" ||
    activeTab === "natal" ||
    activeTab === "cross" ||
    activeTab === "kline" ||
    activeTab === "tools" ||
    activeTab === "timing" ||
    activeTab === "living-chart";

  const handleNavigate = (tab: TabKey, options?: { replaceHistory?: boolean }) => {
    startTransition(() => {
      setActiveTab(tab);
    });
    writeStorage(STORAGE_KEYS.ACTIVE_TAB, tab);
    if (typeof window !== "undefined") {
      const target = getPathForTab(tab);
      const current = window.location.pathname + window.location.search + window.location.hash;
      if (target !== current) {
        if (options?.replaceHistory) {
          window.history.replaceState({ tab }, "", target);
        } else {
          window.history.pushState({ tab }, "", target);
        }
      }
      const routeMeta = getStudioRouteByTab(tab);
      document.title = tab === "overview" ? routeMeta.title : `${routeMeta.title}｜${SITE_BRAND}`;
    }
  };

  const [collapsedNavGroups, setCollapsedNavGroups] = useState<Record<string, boolean>>({});
  const sidebarAsideRef = useRef<HTMLElement | null>(null);
  const activeNavBtnRef = useRef<HTMLButtonElement | null>(null);
  const toggleNavGroup = (groupName: string) => {
    setCollapsedNavGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const isInitialTabMount = useRef(true);
  useEffect(() => {
    // Auto-expand active group and scroll ONLY the desktop sidebar container (never window)
    const activeGroup = NAV_GROUPS.find((g) => g.items.some((i) => i.key === activeTab));
    if (activeGroup) {
      setCollapsedNavGroups((prev) => (prev[activeGroup.group] ? { ...prev, [activeGroup.group]: false } : prev));
    }
    const isInitial = isInitialTabMount.current;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const aside = sidebarAsideRef.current;
        const btn = activeNavBtnRef.current;
        if (!aside || !btn || aside.clientHeight === 0) return;
        const asideRect = aside.getBoundingClientRect();
        const btnRect = btn.getBoundingClientRect();
        const pad = 20;
        const behavior: ScrollBehavior = isInitial ? "auto" : "smooth";
        if (btnRect.top < asideRect.top + pad) {
          aside.scrollTo({
            top: Math.max(0, aside.scrollTop - (asideRect.top + pad - btnRect.top)),
            behavior,
          });
        } else if (btnRect.bottom > asideRect.bottom - pad) {
          aside.scrollTo({
            top: aside.scrollTop + (btnRect.bottom - (asideRect.bottom - pad)),
            behavior,
          });
        }
      });
    });
    if (isInitial) {
      isInitialTabMount.current = false;
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }
    scrollPageToTop();
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [activeTab]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const handlePopState = () => {
      const normalized: TabKey =
        resolveTabFromLocation(window.location.pathname, window.location.search) ?? "overview";
      if (DESKTOP_TABS.some((t) => t.key === normalized)) {
        startTransition(() => {
          setActiveTab(normalized);
        });
        writeStorage(STORAGE_KEYS.ACTIVE_TAB, normalized);
        const routeMeta = getStudioRouteByTab(normalized);
        document.title = normalized === "overview" ? routeMeta.title : `${routeMeta.title}｜${SITE_BRAND}`;
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const isDefaultDemo =
    !hasSavedMemory &&
    form.name === DEFAULT_FORM.name &&
    form.year === DEFAULT_FORM.year &&
    form.month === DEFAULT_FORM.month &&
    form.day === DEFAULT_FORM.day;

  const sidebarQuickProfiles = [...savedProfiles]
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
    .slice(0, 4);

  const tierLabel = tier === "master" ? "Master" : tier === "pro" ? "Pro" : "免費版";
  const inOverviewGroup = activeTab === "overview" || activeTab === "personal" || activeTab === "cross" || activeTab === "living-chart";
  const inUtilityGroup = activeTab === "kline" || activeTab === "timing" || activeTab === "tarot" || activeTab === "runes" || activeTab === "liuyao" || activeTab === "compat" || activeTab === "tools" || activeTab === "crystal" || activeTab === "bindrune" || activeTab === "naming";
  const activeTabMeta = DESKTOP_TABS.find((t) => t.key === activeTab);

  return (
    <div className={inkNightMode ? "theme-ink min-h-[100svh]" : "min-h-[100svh]"}>
      <div
        className={`relative min-h-[100svh] overflow-x-clip select-none bg-[var(--bg-page)] text-[var(--text-main)] ${
          activeTab === "living-chart"
            ? "pb-[calc(10.25rem+env(safe-area-inset-bottom))]"
            : "pb-[calc(8.5rem+env(safe-area-inset-bottom))]"
        } md:pb-12`}
      >
        {/* Ultra-Subtle Living Ambient Celestial Mist Orbs (GPU-composited, zero distraction) */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print" aria-hidden="true">
          <div className="ambient-orb-gold absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full" />
          <div className="ambient-orb-cinnabar absolute top-[22%] -right-32 w-[460px] h-[460px] rounded-full" />
        </div>

        {/* Bespoke Song-Edition Brand Masthead Header (Extracted to StudioHeader.tsx) */}
        <StudioHeader
          formName={form.name}
          formGender={form.gender}
          savedProfilesCount={savedProfiles.length}
          inkNightMode={inkNightMode}
          loading={loading}
          onNavigateOverview={() => handleNavigate("overview")}
          onOpenBirthStudio={openBirthStudio}
          onOpenOnboardingTour={() => setShowOnboardingTour(true)}
          onOpenCommandPalette={() => setShowCommandPalette(true)}
          onOpenGlossary={() => setShowGlossary(true)}
          onOpenCloudAccount={() => setShowCloudAccount(true)}
          authUser={authSession.user}
          onToggleTheme={handleToggleTheme}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-3 sm:px-6 py-2 sm:py-5">
          {/* PWA Mobile Install Prompt Banner */}
          <div className="mb-2 sm:mb-3 no-print">
            <PwaInstallBanner />
          </div>

          {/* Serene 2-Column Editorial Layout on Desktop (lg+) */}
          <div className="lg:grid lg:grid-cols-[252px_minmax(0,1fr)] lg:gap-7 items-start">
            {/* Minimalist Left Sticky Sidebar */}
            <m.aside layoutScroll ref={sidebarAsideRef} className="hidden lg:block sticky top-[calc(4.75rem+env(safe-area-inset-top))] max-h-[calc(100dvh-5.25rem-env(safe-area-inset-top))] overflow-y-auto overscroll-auto pr-1.5 pb-6 desktop-sidebar-scroll space-y-3.5 no-print">
              {/* Upgraded Editorial Profile & Collection Switcher Card */}
              <div className="antique-frame rounded-xl p-3.5 space-y-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-serif-editorial font-bold text-sm shrink-0 ${
                      form.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                    }`}
                  >
                    {(form.name.trim() || "緣").slice(0, 1)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif-editorial font-bold text-sm truncate">
                        {form.name || "緣主"}
                      </span>
                      <span className={`text-xs px-1.5 py-0 rounded font-semibold shrink-0 ${PROFILE_TAG_PILL[form.profileTag || "本人"]}`}>
                        {form.profileTag || "本人"}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5 leading-snug break-words">
                      {form.gender === "male" ? "乾造" : "坤造"} · {form.year}-{pad2(form.month)}-{pad2(form.day)}
                      {form.unknownTime ? " · 時辰待定" : ` · ${pad2(form.hour)}:${pad2(form.minute)}`}
                    </div>
                  </div>
                </div>

                {/* Dual Quick Actions: Edit Birth + Saved Collection */}
                <div className="grid grid-cols-2 gap-1.5 text-[length:var(--type-meta)]">
                  <button
                    type="button"
                    onClick={() => openBirthStudio("create")}
                    className="py-1.5 px-2 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <SlidersHorizontal className="w-3 h-3 text-[var(--text-muted)]" />
                    <span>{isDefaultDemo ? "輸入生辰" : "編輯生辰"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openBirthStudio("saved")}
                    className="py-1.5 px-2 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Star className="w-3 h-3 text-[var(--text-muted)]" />
                    <span>收藏 ({savedProfiles.length})</span>
                  </button>
                </div>

                {/* Instant Transit Year Switcher (Always Visible on Desktop) */}
                <TargetYearSwitcher
                  targetYear={form.targetYear}
                  loading={loading}
                  onChangeYear={handleTargetYearChange}
                  variant="sidebar"
                />

                {sidebarQuickProfiles.length >= 2 && (
                  <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 space-y-1">
                    <div className="text-xs font-semibold tracking-[0.08em] text-[var(--text-muted)]">
                      快速切換命造
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {sidebarQuickProfiles.map((p) => {
                        const activeP = p.name === form.name && p.date === `${form.year}-${pad2(form.month)}-${pad2(form.day)}`;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleLoadProfile(p)}
                            className={`text-xs px-2 py-0.5 rounded-md font-semibold truncate max-w-[104px] cursor-pointer border transition-colors ${
                              activeP
                                ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/35"
                                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                            }`}
                            title={`快速切換至 ${p.name}（${p.tag || "本人"} · ${p.date}）`}
                          >
                            {p.pinned ? "★ " : ""}
                            {p.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Song-Edition Archival Folio Directory (Clear 6-Layer Zoning & Active Bookmark) */}
              <nav className="surface-card rounded-xl p-3 space-y-3" aria-label="典籍卷目側欄導覽">
                <div className="flex items-center justify-between gap-2 px-1.5 pb-2.5 border-b border-[var(--border-subtle)]">
                  <div className="min-w-0">
                    <div className="font-display-latin text-xs font-medium tracking-[0.2em] uppercase tone-gold leading-none">
                      全站卷目
                    </div>
                    <div className="text-xs font-serif-editorial tracking-[0.12em] text-[var(--text-muted)] mt-1 leading-none">
                      六層二十卷
                    </div>
                  </div>
                  <Link
                    href={homeHref}
                    title={isAppContext ? "返回 GENSHU · 玄樞 APP 首頁" : "返回 GENSHU · 玄樞產品介紹頁"}
                    className="px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors shrink-0 btn-tactile"
                  >
                    <Home className="w-3.5 h-3.5 tone-gold shrink-0" />
                    <span className="font-serif-editorial tracking-[0.06em]">{isAppContext ? "APP 首頁" : "首頁"}</span>
                  </Link>
                </div>
                {NAV_GROUPS.map((grp, gIdx) => {
                  const isGroupActive = grp.items.some((i) => i.key === activeTab);
                  const isCollapsed = Boolean(collapsedNavGroups[grp.group]) && !isGroupActive;
                  return (
                    <div
                      key={grp.group}
                      className={`space-y-1 ${gIdx > 0 ? "pt-2.5 border-t border-[var(--border-subtle)]/75" : ""}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleNavGroup(grp.group)}
                        aria-expanded={!isCollapsed}
                        className="w-full px-2 py-1 rounded-md flex items-center justify-between gap-1.5 hover:bg-[var(--bg-card-elevated)]/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className={`text-[length:var(--type-meta)] font-display-latin font-medium tracking-[0.1em] shrink-0 tabular-nums ${
                              isGroupActive ? "tone-brand" : "tone-gold"
                            }`}
                          >
                            {grp.code}
                          </span>
                          <span
                            className={`text-[length:var(--type-meta)] font-serif-editorial font-semibold tracking-[0.1em] truncate ${
                              isGroupActive ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                            }`}
                          >
                            {grp.group}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-mono tabular-nums text-[var(--text-muted)]/75 shrink-0">
                          <span>{grp.items.length}</span>
                          <ChevronDown
                            className={`w-3 h-3 transition-transform duration-200 ${isCollapsed ? "-rotate-90" : ""}`}
                          />
                        </span>
                      </button>
                      {!isCollapsed && (
                      <div className="space-y-0.5">
                        {grp.items.map(({ key, label, desc, icon: Icon }) => {
                          const active = activeTab === key;
                          return (
                            <button
                              key={key}
                              ref={active ? activeNavBtnRef : undefined}
                              type="button"
                              title={desc}
                              aria-current={active ? "page" : undefined}
                              onClick={() => handleNavigate(key)}
                              className={`relative w-full text-left px-3 py-1.5 rounded-lg flex items-center gap-2.5 transition-colors duration-150 cursor-pointer ${
                                active
                                  ? "tone-brand font-bold"
                                  : "hover:bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                              }`}
                            >
                              {active && (
                                <>
                                  <m.span
                                    layoutId="sidebar-active-pill"
                                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute inset-0 rounded-lg bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/30"
                                  />
                                  <m.span
                                    layoutId="sidebar-active-bar"
                                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-[var(--accent-brand)]"
                                  />
                                </>
                              )}
                              <Icon
                                className={`relative z-10 w-4 h-4 shrink-0 ${
                                  active ? "tone-brand" : "text-[var(--text-muted)]"
                                }`}
                              />
                              <span className="relative z-10 font-serif-editorial text-[13.5px] font-semibold tracking-[0.04em] truncate flex-1">
                                {label}
                              </span>
                              {active && (
                                <span
                                  aria-hidden="true"
                                  className="relative z-10 w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)] shrink-0"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Secondary Workspace Mode & Membership Utility Card */}
              <div className="surface-card rounded-xl p-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleSetWorkspaceMode(workspaceMode === "pro" ? "explorer" : "pro")}
                  aria-pressed={workspaceMode === "pro"}
                  className={`w-full py-1.5 px-2.5 rounded-lg border text-[length:var(--type-meta)] font-semibold flex items-center justify-between gap-1.5 cursor-pointer transition-colors ${
                    workspaceMode === "pro"
                      ? "bg-[var(--accent-brand-bg)] tone-brand border-[var(--accent-brand)]/40"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[var(--text-main)]"
                  }`}
                  title="開啟或收合頂部顧問報告工具列（報告匯出、工作室署名與論命備註）"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 tone-brand shrink-0" />
                    <span>顧問報告工具列</span>
                  </span>
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                    {workspaceMode === "pro" ? "已開啟" : "收合"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowOnboardingTour(true)}
                  className="w-full py-1.5 px-2.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 tone-brand" />
                  <span>新手導覽・場景快導</span>
                </button>

                {tier === "free" ? (
                  <button
                    type="button"
                    onClick={() => setShowPricing(true)}
                    className="w-full py-1.5 px-2.5 rounded-lg btn-secondary text-[length:var(--type-meta)] font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                  >
                    <Crown className="w-3.5 h-3.5 tone-gold" />
                    解鎖全卷會員
                  </button>
                ) : (
                  <div className="text-xs text-center py-1 rounded-lg pill-jade font-semibold">
                    ✦ {tierLabel} 權限啟用中
                  </div>
                )}


              </div>
            </m.aside>

            {/* Main Reading & Analysis Column */}
            <main id="main-content" className="min-w-0 space-y-2 sm:space-y-5">
              {/* Unified Single-Row Mobile/Tablet Identity & Transit Year Ribbon (Song-Edition CIS) */}
              <div className="lg:hidden w-full mobile-dossier-ribbon rounded-xl px-2 py-1 flex items-center justify-between gap-2 no-print">
                <button
                  type="button"
                  onClick={() => openBirthStudio("create")}
                  className="flex min-h-[40px] items-center gap-2 min-w-0 flex-1 text-left cursor-pointer touch-manipulation group"
                  title="點擊編輯生辰或切換命盤"
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-serif-editorial font-bold text-[13px] shrink-0 ${
                      form.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                    }`}
                  >
                    {(form.name.trim() || "緣").slice(0, 1)}
                  </div>
                  <div className="min-w-0 flex-1 flex items-baseline gap-1.5">
                    <span className="font-serif-editorial text-[13px] font-bold text-[var(--text-main)] truncate leading-tight shrink-0 max-w-[96px]">
                      {form.name || "緣主"}
                    </span>
                    <span className="hidden sm:inline text-[length:var(--type-meta)] font-mono tabular-nums text-[var(--text-muted)] truncate leading-tight">
                      {form.year}/{pad2(form.month)}/{pad2(form.day)} · {form.unknownTime ? "時辰待定" : `${pad2(form.hour)}:${pad2(form.minute)}`}
                    </span>
                  </div>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  {showAnnualYearStrip && (
                    <TargetYearSwitcher
                      targetYear={form.targetYear}
                      loading={loading}
                      onChangeYear={handleTargetYearChange}
                      variant="compact-pill"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => openBirthStudio("saved")}
                    className="h-10 min-w-[40px] px-2.5 rounded-lg reading-well border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer touch-manipulation transition-colors text-[var(--text-main)]"
                    aria-label="開啟命造收藏庫"
                    title="命造收藏庫"
                  >
                    <Star className="w-3.5 h-3.5 tone-gold" />
                    <span className="font-mono tabular-nums leading-none">{savedProfiles.length}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openBirthStudio("create")}
                    className="h-10 px-2.5 rounded-lg reading-well border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer touch-manipulation transition-colors text-[var(--text-main)]"
                    aria-label={isDefaultDemo ? "輸入生辰" : "編輯生辰或切換命盤"}
                    title={isDefaultDemo ? "輸入生辰" : "換命盤"}
                  >
                    <SlidersHorizontal className="w-4 h-4 text-[var(--text-main)]" />
                    <span>{isDefaultDemo ? "輸生辰" : "換盤"}</span>
                  </button>
                </div>
              </div>

              {/* Tablet (md to lg) Horizontal Tab Strip */}
              <nav className="hidden md:flex lg:hidden flex-wrap gap-2 no-print" aria-label="平板功能分頁">
                {DESKTOP_TABS.map(({ key, label, icon: Icon }) => {
                  const active = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleNavigate(key)}
                      className={`px-3 py-1.5 rounded-md text-xs font-serif-editorial font-semibold tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? "btn-imperial"
                          : "surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {label}
                    </button>
                  );
                })}
              </nav>

              {/* Unified Data-Driven Mobile Layer Sub-Switcher (Zero Horizontal Scroll — All Studios Visible at a Glance) */}
              {(() => {
                const activeGroup = findNavGroupByTab(activeTab);
                const count = activeGroup.items.length;
                const gridCols =
                  count === 2
                    ? "grid-cols-2"
                    : count === 4
                    ? "grid-cols-4"
                    : "grid-cols-3";
                return (
                  <div
                    className={`md:hidden p-0.5 rounded-xl segmented-track text-[length:var(--type-meta)] no-print grid ${gridCols} gap-0.5`}
                  >
                    {activeGroup.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => handleNavigate(item.key)}
                          className={`min-h-[40px] py-1 px-1.5 rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer touch-manipulation active:scale-[0.97] transition-colors ${
                            isActive
                              ? "btn-imperial text-[var(--btn-primary-text)]"
                              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          <Icon className="w-5 h-5 shrink-0" />
                          <span className="truncate">{item.shortLabel || item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })()}

              {/* Interactive Song-Edition Archival Breadcrumb (Desktop only — mobile uses bottom bar + sub-switcher) */}
              <div className="hidden md:block">
                <ArchivalBreadcrumb
                  activeTab={activeTab}
                  onNavigate={handleNavigate}
                  onOpenGlossary={() => setShowGlossary(true)}
                />
              </div>

              {activeTab !== "living-chart" && (
                <h1 className="font-serif-editorial text-[15px] sm:text-xl font-semibold tracking-[0.04em] text-[var(--text-main)] leading-snug px-0.5">
                  {getStudioRouteByTab(activeTab).name}
                </h1>
              )}

              {error && (
                <div className="rounded-xl p-4 pill-cinnabar text-sm font-medium">
                  {error}
                </div>
              )}

              {/* Non-Blocking First-Visit Beginner Onboarding Welcome Strip */}
              {memoryHydrated && !onboardingDismissed && activeTab === "overview" && (
                <OnboardingWelcomeBanner
                  isDefaultDemo={isDefaultDemo}
                  hasSavedMemory={hasSavedMemory}
                  profileCount={savedProfiles.length}
                  onOpenBirthForm={() => openBirthStudio("create")}
                  onOpenTour={() => setShowOnboardingTour(true)}
                  onJumpTab={(t) => {
                    handleDismissOnboarding(true);
                    handleNavigate(t);
                  }}
                  onDismiss={() => handleDismissOnboarding(false)}
                />
              )}

              {/* Global Consistent Time-Precision Degradation Banner across ALL Tabs */}
              {analysis?.meta?.unknownTimeNotice && activeTab !== "overview" && (
                <div className="editorial-callout callout-gold text-xs flex flex-wrap items-center justify-between gap-2 no-print">
                  <div className="leading-relaxed">
                    <strong className="tone-gold mr-1">未知出生時辰・自動降權模式：</strong>
                    {analysis.meta.unknownTimeNotice}
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormExpanded(true)}
                    className="tag-slip pill-gold text-xs font-semibold cursor-pointer hover:opacity-90 shrink-0"
                  >
                    補填時辰提升精準度 →
                  </button>
                </div>
              )}

              {/* Pro Practitioner Workbench Floating Utility Bar (Only visible in Pro Mode!) */}
              {workspaceMode === "pro" && analysis && (
                <ProWorkbenchBar
                  data={analysis}
                  userName={form.name || "緣主"}
                  tier={tier}
                  studioSignature={studioSignature}
                  onChangeStudioSignature={handleChangeStudioSignature}
                  clientNote={currentClientNote}
                  onChangeClientNote={handleChangeClientNote}
                  onUpgradeClick={() => setShowPricing(true)}
                />
              )}

              {/* Active Module Content with Framer Motion Spring Choreography */}
              
                <MotionTabStage tabKey={activeTab}>
                <PanelErrorBoundary
                  panelName={activeTabMeta?.label || "命盤模組"}
                  resetKey={`${activeTab}:${analysis?.meta?.targetYear ?? ""}:${form.name}`}
                  onFallbackAction={activeTab !== "overview" ? () => handleNavigate("overview") : undefined}
                >
              {activeTab === "iching" || activeTab === "liuyao" ? (
                <IchingBaguaStudioPage
                  analysis={analysis}
                  userGender={form.gender}
                  initialTab={activeTab === "liuyao" ? "liuyao" : "bagua"}
                  pendingInspect={pendingIchingInspect}
                  onConsumeInspect={() => setPendingIchingInspect(null)}
                  pendingLiuyaoCast={pendingLiuyaoCast}
                  onConsumePendingLiuyaoCast={() => setPendingLiuyaoCast(null)}
                />
              ) : activeTab === "tarot" ? (
                <TarotPanel
                  natalTarot={analysis?.natalTarot}
                  natalChart={analysis?.natalChart}
                  targetYear={analysis?.meta.targetYear}
                  userXiYong={analysis?.bazi.dayMaster.xiYong}
                  onOpenNatal={() => handleNavigate("natal")}
                  onOpenKabbalah={() => {
                    handleNavigate("kabbalah");
                    if (typeof window !== "undefined") {
                      const u = new URL(window.location.href);
                      u.searchParams.set("sub", "interactive_tree");
                      window.history.replaceState({ tab: "kabbalah", sub: "interactive_tree" }, "", u.pathname + u.search + u.hash);
                    }
                  }}
                />
              ) : activeTab === "runes" ? (
                <RunesPanel
                  birthRune={analysis?.birthRune}
                  numerology={analysis?.numerology}
                  baziXiYong={analysis?.bazi.dayMaster.xiYong}
                  baziWeakElements={
                    analysis?.bazi.elements
                      ? (["木", "火", "土", "金", "水"] as const)
                          .filter(
                            (el) =>
                              (analysis.bazi.elements[el]?.count ?? 0) === 0 ||
                              (analysis.bazi.elements[el]?.pct ?? 100) <= 12,
                          )
                          .sort(
                            (a, b) =>
                              (analysis.bazi.elements[a]?.pct ?? 0) -
                              (analysis.bazi.elements[b]?.pct ?? 0),
                          )
                          .slice(0, 2)
                      : undefined
                  }
                  userName={form.name.trim() || undefined}
                  onOpenBindrune={() => handleNavigate("bindrune")}
                />
              ) : analysis ? (
                <>
                  {activeTab === "overview" && (
                    <MasterOverviewPanel
                      data={analysis}
                      userName={form.name.trim() || "緣主"}
                      tier={tier}
                      onNavigate={handleNavigate}
                      onOpenRunes={() => handleNavigate("runes")}
                      onUpgradeClick={() => setShowPricing(true)}
                      overviewGuide={
                        SECTION_PLAIN_GUIDES.overview ? (
                          <InfoExplainer
                            compact
                            label="白話導覽"
                            title={SECTION_PLAIN_GUIDES.overview.title}
                            summary={SECTION_PLAIN_GUIDES.overview.oneLiner}
                            analogy={SECTION_PLAIN_GUIDES.overview.analogy}
                            details={SECTION_PLAIN_GUIDES.overview.readingSteps}
                            avoidPitfall={SECTION_PLAIN_GUIDES.overview.avoidPitfall}
                            keyTerms={SECTION_PLAIN_GUIDES.overview.keyTerms}
                            onOpenGlossary={() => setShowGlossary(true)}
                          />
                        ) : undefined
                      }
                    />
                  )}
                  {activeTab === "personal" && (
                    <PersonalDossierPanel
                      data={analysis}
                      userName={form.name.trim() || "緣主"}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {activeTab === "living-chart" && (
                    <>
                      <ConsentGate />
                      <LivingChartLabPanel analysis={analysis} />
                    </>
                  )}
                  {activeTab === "cross" && (
                    <CrossVerificationPanel
                      data={analysis}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                    />
                  )}
                  {activeTab === "bazi" && (
                    <BaziPanel
                      bazi={analysis.bazi}
                      nameology={analysis.nameology}
                      targetYear={analysis.meta.targetYear}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                    />
                  )}
                  {activeTab === "ziwei" && (
                    <ZiWeiGrid
                      ziwei={analysis.ziwei}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                      birthInput={currentInput}
                      targetYear={analysis.meta.targetYear}
                    />
                  )}
                  {activeTab === "natal" && (
                    <NatalChartPanel
                      chart={analysis.natalChart}
                      annualProfection={analysis.annualProfection}
                      vedicNakshatra={analysis.vedicNakshatra}
                      onOpenTarot={() => handleNavigate("tarot")}
                      onOpenKabbalah={() => handleNavigate("kabbalah")}
                    />
                  )}
                  {activeTab === "humandesign" && <HumanDesignPanel hd={analysis.humanDesign} />}
                  {activeTab === "kabbalah" && (
                    <KabbalahStudioPage
                      analysis={analysis}
                      userName={form.name.trim() || "緣主"}
                      englishName={form.formerName.trim() || (/[A-Za-z]{2,}/.test(form.name) ? form.name.trim() : "")}
                      onJumpTarot={() => handleNavigate("tarot")}
                    />
                  )}
                  {activeTab === "kline" && (
                    <FortuneKLineChart
                      data={analysis.bazi.fortuneKLine}
                      targetYear={analysis.meta.targetYear}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                    />
                  )}
                  {activeTab === "timing" && (
                    <AuspiciousTimingPage
                      data={analysis}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                    />
                  )}
                  {activeTab === "compat" && (
                    <CompatTimingPage
                      primaryInput={currentInput}
                      data={analysis}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                      savedProfiles={savedProfiles}
                    />
                  )}
                  {activeTab === "tools" && (
                    <CompatAndTimingPanel
                      primaryInput={currentInput}
                      data={analysis}
                      tier={tier}
                      onUpgradeClick={() => setShowPricing(true)}
                      savedProfiles={savedProfiles}
                    />
                  )}
                  {activeTab === "crystal" && (
                    <CrystalAmuletPage
                      userName={currentInput.name}
                      data={analysis}
                    />
                  )}
                  {activeTab === "bindrune" && (
                    <BindruneAtelierPage
                      userName={currentInput.name}
                      englishName={form.formerName.trim() || (/[A-Za-z]{2,}/.test(form.name) ? form.name.trim() : "")}
                      data={analysis}
                    />
                  )}
                  {activeTab === "naming" && (
                    <NamingStudioPage
                      primaryInput={currentInput}
                      data={analysis}
                    />
                  )}
                </>
              ) : (
                <div className="space-y-4">
                  <div className="relative antique-frame archival-corner-frame rounded-xl p-6 space-y-4 overflow-hidden">
                    <CelestialArchivalBackdrop />
                    <div className="relative z-10 flex items-center gap-3">
                      <BrandEmblem size={36} variant="gold" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 w-48 rounded skeleton-shimmer" />
                        <div className="h-3 w-72 max-w-full rounded skeleton-shimmer" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      <div className="md:col-span-7 space-y-2.5">
                        <div className="h-8 w-3/4 rounded-lg skeleton-shimmer" />
                        <div className="h-16 w-full rounded-xl skeleton-shimmer" />
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                          <div className="h-14 rounded-xl skeleton-shimmer" />
                          <div className="h-14 rounded-xl skeleton-shimmer" />
                          <div className="h-14 rounded-xl skeleton-shimmer" />
                          <div className="h-14 rounded-xl skeleton-shimmer" />
                        </div>
                      </div>
                      <div className="md:col-span-5 h-56 rounded-2xl skeleton-shimmer" />
                    </div>
                    <div className="text-center text-xs text-[var(--text-muted)] font-serif-editorial tracking-widest pt-1">
                      ✦ 正在同步推演東西十脈命盤、6×10 共振熱力矩陣與六維盤勢雷達...
                    </div>
                  </div>
                </div>
              )}
                <RelatedModulesStrip activeTab={activeTab} onNavigate={handleNavigate} />
                </PanelErrorBoundary>
                </MotionTabStage>

              {/* Low-Intrusion Brand Story Showcase: Free/Unsubscribed Users on Overview Only */}
              {tier === "free" && activeTab === "overview" && !brandShowcaseDismissed && (
                <BrandShowcaseSection
                  onOpenBrandModal={() => setLegalTab("brand")}
                  onOpenGlossary={() => setShowGlossary(true)}
                  onOpenPricing={() => setShowPricing(true)}
                  onDismiss={() => {
                    setBrandShowcaseDismissed(true);
                    try {
                      localStorage.setItem("genshu_brand_showcase_dismissed_v1", "1");
                    } catch {
                      // ignore storage quota errors
                    }
                  }}
                />
              )}

              {/* Archival Colophon & Commercial Trust Footer */}
              <footer className="pt-4 mt-8 space-y-4">
                <SongColophonRule compact />
                <div className="text-[length:var(--type-body)] text-[var(--text-muted)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <BrandLockup size="sm" variant="seal" />
                  <span className="opacity-40">·</span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0" />
                    本機隱私運算・僅供自我覺察與文化參考（非醫療、法律或投資建議）
                  </span>
                  <button
                    type="button"
                    onClick={() => setLegalTab("privacy")}
                    className="tone-gold font-semibold hover:underline cursor-pointer no-print"
                  >
                    （詳情）
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 shrink-0 no-print">
                  <button
                    type="button"
                    onClick={() => setShowOnboardingTour(true)}
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] cursor-pointer font-semibold tone-indigo touch-manipulation"
                  >
                    新手導覽
                  </button>
                  <Link
                    href="/home"
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] font-semibold text-[var(--text-main)] touch-manipulation"
                  >
                    APP 首頁
                  </Link>
                  <Link
                    href="/brand"
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] font-semibold text-[var(--text-main)] touch-manipulation"
                  >
                    品牌介紹
                  </Link>
                  <button
                    type="button"
                    onClick={() => setLegalTab("faq")}
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] cursor-pointer touch-manipulation"
                  >
                    常見問題
                  </button>
                  <Link
                    href="/privacy"
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] touch-manipulation"
                  >
                    隱私權政策
                  </Link>
                  <Link
                    href="/terms"
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] touch-manipulation"
                  >
                    服務條款
                  </Link>
                  <Link
                    href="/support"
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] touch-manipulation"
                  >
                    支援與資料刪除
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowGlossary(true)}
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:text-[var(--accent-gold)] cursor-pointer touch-manipulation"
                  >
                    典籍百科
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPricing(true)}
                    className="inline-flex min-h-[40px] sm:min-h-[40px] items-center px-1.5 -mx-1.5 rounded-md hover:underline cursor-pointer font-semibold tone-brand touch-manipulation"
                  >
                    會員方案
                  </button>
                </div>
                              </div>
              </footer>
            </main>
          </div>
        </div>

        {/* Mobile Native-Style Fixed Bottom App Bar */}
        <MobileBackToTopButton />

        <MobileBottomNav
          activeTab={activeTab}
          onChange={handleNavigate}
          onOpenCommandPalette={() => setShowCommandPalette(true)}
          onOpenTour={() => setShowOnboardingTour(true)}
          onOpenGlossary={() => setShowGlossary(true)}
          onToggleTheme={handleToggleTheme}
          isYin={inkNightMode}
        />

        {/* Modals (Radix UI Dialog + Unified Popups) */}
        <AppDialog
          open={formExpanded}
          onOpenChange={setFormExpanded}
          title="生辰命造工坊與收藏管理"
          description="支援陽曆／農曆自動換算、真太陽時校正、親友分類收藏與一鍵換盤"
          icon={<SlidersHorizontal className="w-4 h-4" />}
          maxWidthClass="sm:max-w-3xl"
          contentClassName="max-h-[90dvh]"
          bodyClassName="overflow-y-auto flex-1 overscroll-contain !pb-0"
        >
          <BirthProfileForm
            state={form}
            onChange={handlePatchForm}
            onSubmit={handleSubmit}
            onSaveProfile={handleSaveProfile}
            savedProfiles={savedProfiles}
            onLoadProfile={handleLoadProfile}
            onEditProfile={handleEditProfileInForm}
            onUpdateProfile={handleUpdateProfile}
            onDeleteProfile={handleDeleteProfile}
            onTogglePinProfile={handleTogglePinProfile}
            onClearMemory={handleClearMemory}
            onVaultImported={handleVaultImported}
            onOpenCloudAccount={() => {
              setFormExpanded(false);
              setShowCloudAccount(true);
            }}
            hasSavedMemory={hasSavedMemory}
            loading={loading}
            initialTab={birthStudioTab}
            isUnlimitedProfiles={hasFeatureAccess(tier, "unlimited_profiles")}
            maxProfilesCap={hasFeatureAccess(tier, "unlimited_profiles") ? 30 : 2}
            onUpgradeClick={() => {
              setFormExpanded(false);
              setShowPricing(true);
            }}
          />
        </AppDialog>
        <OnboardingTourDialog
          open={showOnboardingTour}
          onOpenChange={setShowOnboardingTour}
          onOpenBirthForm={() => openBirthStudio("create")}
          onJumpTab={handleNavigate}
          onOpenGlossary={() => setShowGlossary(true)}
          onComplete={() => handleDismissOnboarding(true)}
        />
        {showCommandPalette && (
          <CommandPalette
            open={showCommandPalette}
            onClose={() => setShowCommandPalette(false)}
            activeTab={activeTab}
            onSelectTab={handleNavigate}
            inkNightMode={inkNightMode}
            onToggleTheme={handleToggleTheme}
            workspaceMode={workspaceMode}
            onToggleWorkspaceMode={() =>
              handleSetWorkspaceMode(workspaceMode === "pro" ? "explorer" : "pro")
            }
            onOpenGlossary={() => setShowGlossary(true)}
            onOpenBirthStudio={() => openBirthStudio("saved")}
            onOpenOnboarding={() => setShowOnboardingTour(true)}
            onOpenCloudAccount={() => setShowCloudAccount(true)}
          />
        )}
        {showCloudAccount && (
          <AccountCloudDialog
            open={showCloudAccount}
            onClose={() => setShowCloudAccount(false)}
            session={authSession}
            onRefreshSession={refreshAuthSession}
            onVaultRestored={handleVaultImported}
          />
        )}
        {showGlossary && (
          <GlossaryModal open={showGlossary} onClose={() => setShowGlossary(false)} />
        )}
        {showPricing && (
          <PricingModal
            open={showPricing}
            currentTier={tier}
            onSelectTier={handleSelectTier}
            onClose={() => setShowPricing(false)}
          />
        )}
        {legalTab !== null && (
          <CommercialInfoModal
            open={legalTab !== null}
            initialTab={legalTab || "faq"}
            onClose={() => setLegalTab(null)}
          />
        )}
      </div>
    </div>
  );
}
