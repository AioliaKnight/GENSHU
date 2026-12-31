"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { m } from "framer-motion";
import { toast } from "sonner";
import type { BirthInput, ZiWeiPalaceView, ZiWeiPlateType, ZiWeiResult } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { analyzeZiWeiFlyingStarMaster } from "@/lib/engines/ziweiFlyingStarMasterEngine";
import { analyzeZiWeiChartPosture } from "@/lib/engines/ziweiChartPostureEngine";
import type { ZiWeiMonthlySlot } from "@/lib/engines/ziweiHoroscopeEngine";
import { auditZiweiDualStars } from "@/lib/data/ziweiDualStar24DB";
import { buildZiWeiSixDomainsV2 } from "@/lib/data/ziweiSixDomainsDB";
import { ZiWeiGridCell, ZiWeiMobilePalaceCard } from "@/components/panels/ziwei/ZiWeiPalaceCells";
import { ZiWeiPalaceInspector } from "@/components/panels/ziwei/ZiWeiPalaceInspector";
import { ZiWeiClassicsAndSiHuaSection } from "@/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection";
import { ZiWeiChartPostureCard } from "@/components/panels/ziwei/ZiWeiChartPostureCard";
import {
  ZiWeiChartControls,
  type FlyingStarSummaryItem,
} from "@/components/panels/ziwei/ZiWeiChartControls";
import { ZiWeiCenterMedallion } from "@/components/panels/ziwei/ZiWeiCenterMedallion";
import { ZiWeiTimingHub } from "@/components/panels/ziwei/ZiWeiTimingHub";
import { MultiSchoolCompareCard } from "@/components/common/MultiSchoolCompareCard";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { explainStanceFriendly } from "@/components/panels/ziwei/ziweiPlainDictionary";
import {
  BRANCH_ANCHOR,
  POPULAR_PALACE_ORDER,
  SIHUA_BADGE,
  normalizePalaceKey,
  shortPalaceLabel,
  type GridDensityMode,
  type LayerMode,
  type StarHighlightFilter,
} from "@/components/panels/ziwei/ziweiHelpers";
import { ZIWEI_PATTERNS_DB } from "@/lib/data/ziweiStarsDB";
import { resolveZiWeiStemSiHuaRow } from "@/lib/data/ziweiSiHuaFeiXingDB";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Compass,
  Copy,
  Layers,
  Sparkles,
  Target,
} from "lucide-react";

type ZiWeiWorkspaceSection = "chart" | "domains" | "timing" | "advanced";

const ZiWeiSixDomainsWorkbench = dynamic(
  () =>
    import("@/components/panels/ziwei/ZiWeiSixDomainsWorkbench").then(
      (m) => m.ZiWeiSixDomainsWorkbench
    ),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-lg p-6 surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] text-center">
        正在展開六大人生主題分析…
      </div>
    ),
  }
);

export function ZiWeiGrid({
  ziwei: heavenZiWei,
  tier,
  onUpgradeClick,
  birthInput,
  targetYear,
}: {
  ziwei: ZiWeiResult;
  tier: PlanTier;
  onUpgradeClick: () => void;
  birthInput?: BirthInput;
  targetYear?: number;
}) {
  const zhongzhouPlates = heavenZiWei.zhongzhouPlates;
  const recommendedPlate: ZiWeiPlateType = zhongzhouPlates?.recommendedPlate ?? "heaven";
  const [plateMode, setPlateMode] = useState<ZiWeiPlateType>(recommendedPlate);
  const [isAutoSelectedPlate, setIsAutoSelectedPlate] = useState<boolean>(
    recommendedPlate !== "heaven"
  );

  const ziwei: ZiWeiResult = useMemo(() => {
    const snap =
      plateMode === "earth"
        ? zhongzhouPlates?.earth
        : plateMode === "human"
        ? zhongzhouPlates?.human
        : null;
    if (!snap) return heavenZiWei;
    return {
      ...heavenZiWei,
      fiveElementsClass: snap.fiveElementsClass,
      mingPalaceBranch: snap.mingPalaceBranch,
      shenPalaceName: snap.shenPalaceName,
      palaces: snap.palaces,
      emptyPalaces: snap.emptyPalaces,
      siHuaSummary: snap.siHuaSummary,
      huaJiAlerts: snap.huaJiAlerts,
      flyingSiHua: snap.flyingSiHua,
      targetYearInfo: snap.targetYearInfo,
      patternBadges: snap.patternBadges,
      doushuGujiCitations: snap.doushuGujiCitations ?? heavenZiWei.doushuGujiCitations,
    };
  }, [heavenZiWei, plateMode, zhongzhouPlates]);

  const mingIdx = ziwei.palaces.find((p) => normalizePalaceKey(p.name) === "命宮")?.index ?? 0;
  const [activeIdx, setActiveIdx] = useState<number>(mingIdx);
  const [mobileView, setMobileView] = useState<"grid" | "cards">("grid");
  const [layerMode, setLayerMode] = useState<LayerMode>("natal");
  const [decadalOverrideIdx, setDecadalOverrideIdx] = useState<number | null>(null);
  const [activeMonthSlot, setActiveMonthSlot] = useState<ZiWeiMonthlySlot | null>(null);
  const [selectedPatternName, setSelectedPatternName] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<ZiWeiWorkspaceSection>("chart");
  const [densityMode, setDensityMode] = useState<GridDensityMode>("compact");
  const [highlightFilter, setHighlightFilter] = useState<StarHighlightFilter>("all");
  const [showAllAdjectives, setShowAllAdjectives] = useState<boolean>(false);
  const [showFlyingStars, setShowFlyingStars] = useState<boolean>(false);
  const [inspectedAdjStar, setInspectedAdjStar] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [patternsOpen, setPatternsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copiedAi, setCopiedAi] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setInspectedAdjStar(null);
  }, [activeIdx]);

  // Single top-level memoized heavy analyses (shared across Overview, Inspector, Posture, and Workbench)
  const flyingMaster = useMemo(() => analyzeZiWeiFlyingStarMaster(ziwei), [ziwei]);
  const dualStarAudit = useMemo(() => auditZiweiDualStars(ziwei.palaces), [ziwei.palaces]);
  const posture = useMemo(
    () => analyzeZiWeiChartPosture(ziwei, flyingMaster),
    [ziwei, flyingMaster]
  );
  const sixDomains = useMemo(
    () => (activeSection === "domains" ? buildZiWeiSixDomainsV2(ziwei) : []),
    [activeSection, ziwei]
  );

  // Auto-sync to Zhongzhou quarter-hour recommended plate whenever birth chart changes
  const chartIdentityKey = `${heavenZiWei.solarDate}|${heavenZiWei.chineseDate}|${heavenZiWei.mingPalaceBranch}|${recommendedPlate}`;
  useEffect(() => {
    setPlateMode(recommendedPlate);
    setIsAutoSelectedPlate(recommendedPlate !== "heaven");
    setSelectedPatternName(null);
    setDecadalOverrideIdx(null);
    setActiveMonthSlot(null);
    const targetPalaces =
      recommendedPlate === "earth" && zhongzhouPlates?.earth
        ? zhongzhouPlates.earth.palaces
        : recommendedPlate === "human" && zhongzhouPlates?.human
        ? zhongzhouPlates.human.palaces
        : heavenZiWei.palaces;
    const nextMingIdx =
      targetPalaces.find((p) => normalizePalaceKey(p.name) === "命宮")?.index ?? 0;
    setActiveIdx(nextMingIdx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartIdentityKey]);

  const handleSwitchPlate = (nextPlate: ZiWeiPlateType) => {
    setPlateMode(nextPlate);
    setIsAutoSelectedPlate(false);
    setSelectedPatternName(null);
    setDecadalOverrideIdx(null);
    setActiveMonthSlot(null);
    const targetPalaces =
      nextPlate === "earth" && zhongzhouPlates?.earth
        ? zhongzhouPlates.earth.palaces
        : nextPlate === "human" && zhongzhouPlates?.human
        ? zhongzhouPlates.human.palaces
        : heavenZiWei.palaces;
    const nextMingIdx =
      targetPalaces.find((p) => normalizePalaceKey(p.name) === "命宮")?.index ?? 0;
    setActiveIdx(nextMingIdx);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  const byBranch = useMemo(
    () => new Map<string, ZiWeiPalaceView>(ziwei.palaces.map((p) => [p.earthlyBranch, p])),
    [ziwei.palaces]
  );

  // Locate Default Decadal & Yearly Ming Palace indices
  const defaultDecadalMingIdx = useMemo(() => {
    const found = ziwei.palaces.find(
      (p) => normalizePalaceKey(p.name) === normalizePalaceKey(ziwei.targetYearInfo.decadalPalace)
    );
    return found ? found.index : mingIdx;
  }, [ziwei.palaces, ziwei.targetYearInfo.decadalPalace, mingIdx]);

  const decadalMingIdx = decadalOverrideIdx ?? defaultDecadalMingIdx;
  const activeDecadalOverride =
    decadalOverrideIdx !== null ? ziwei.palaces[decadalOverrideIdx] ?? null : null;

  const yearlyMingIdx = useMemo(() => {
    const found = ziwei.palaces.find(
      (p) => normalizePalaceKey(p.name) === normalizePalaceKey(ziwei.targetYearInfo.yearlyPalace)
    );
    return found ? found.index : mingIdx;
  }, [ziwei.palaces, ziwei.targetYearInfo.yearlyPalace, mingIdx]);

  const yearlyMutagenMap = useMemo(() => {
    const m = new Map<string, "祿" | "權" | "科" | "忌">();
    for (const raw of ziwei.targetYearInfo.yearlyMutagens) {
      const match = raw.match(/^(.+?)化([祿權科忌])$/);
      if (match) m.set(match[1], match[2] as "祿" | "權" | "科" | "忌");
    }
    return m;
  }, [ziwei.targetYearInfo.yearlyMutagens]);

  const activePalace = ziwei.palaces[activeIdx] || ziwei.palaces[0];
  const sanFangIndices = activePalace.sanFangIndices;
  const sanFangSet = useMemo(() => new Set(sanFangIndices), [sanFangIndices]);
  const oppIdx = sanFangIndices[1];
  const trine1Idx = sanFangIndices[2];
  const trine2Idx = sanFangIndices[3];

  const orderedQuickPalaces = useMemo(() => {
    const matched = POPULAR_PALACE_ORDER.map((normName) =>
      ziwei.palaces.find((p) => normalizePalaceKey(p.name) === normName)
    ).filter((p): p is ZiWeiPalaceView => Boolean(p));
    const matchedIdx = new Set(matched.map((p) => p.index));
    const rest = ziwei.palaces.filter((p) => !matchedIdx.has(p.index));
    return [...matched, ...rest];
  }, [ziwei.palaces]);

  const matchedPatternInfo = useMemo(() => {
    if (!selectedPatternName) return null;
    return (
      ZIWEI_PATTERNS_DB.find(
        (pt) =>
          pt.name === selectedPatternName ||
          selectedPatternName.includes(pt.name.replace("格", "")) ||
          pt.name.includes(selectedPatternName.replace("格", ""))
      ) || null
    );
  }, [selectedPatternName]);

  const handleStepPalace = (delta: number) => {
    const len = ziwei.palaces.length;
    setActiveIdx((prev) => (prev + delta + len) % len);
  };

  const jumpToStar = (starName: string) => {
    const found = ziwei.palaces.find(
      (p) =>
        p.majorStars.some((s) => !s.borrowed && s.name === starName) ||
        p.minorStars.some((s) => s.name === starName)
    );
    if (found) setActiveIdx(found.index);
  };

  const jumpToPalaceAndFocus = (idx: number) => {
    setActiveIdx(idx);
    setActiveSection("chart");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const chartEl = document.getElementById("ziwei-chart-stage");
        if (chartEl) {
          chartEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  };

  const handleCopyAiChart = async () => {
    const schoolText = ziwei.siHuaSchool === "quanshu" ? "全書古典四化" : "中州／三合四化";
    const lines = [
      `# 紫微斗數命盤快照（${plateLabel}）`,
      `- 陽曆：${ziwei.solarDate}｜農曆：${ziwei.lunarDate}`,
      `- 命宮：${ziwei.mingPalaceBranch}（${mingNativeStars || `空宮借${mingBorrowedFrom}`}）｜身宮：${ziwei.shenPalaceName}`,
      `- 五行局：${ziwei.fiveElementsClass}｜命主：${ziwei.soulMaster}｜身主：${ziwei.bodyMaster}｜四化：${schoolText}`,
      `- 盤局原型：${posture.archetype.name}｜${ziwei.targetYearInfo.year}年節奏：${posture.annualPosture.stance}`,
      posture.laiYinPalace
        ? `- 來因宮：${posture.laiYinPalace.palaceName}（${posture.laiYinPalace.stemBranch}）`
        : "",
      ziwei.patternBadges.length > 0 ? `- 格局標記：${ziwei.patternBadges.join("、")}` : "",
      `- 本命四化：${ziwei.siHuaSummary
        .map((s) => `${s.star}化${s.mutagen}(${shortPalaceLabel(s.palace)})`)
        .join(" / ")}`,
      `- ${ziwei.targetYearInfo.year}流年四化：${ziwei.targetYearInfo.yearlyMutagens.join(" / ")}`,
      "",
      "## 十二宮結構",
      ...ziwei.palaces.map((p) => {
        const majors = p.majorStars
          .map(
            (s) =>
              `${s.name}${s.brightness ? `(${s.brightness})` : ""}${s.mutagen ? `[化${s.mutagen}]` : ""}${s.borrowed ? "(借)" : ""}`
          )
          .join("、");
        const minors = p.minorStars.map((s) => `${s.name}${s.mutagen ? `[化${s.mutagen}]` : ""}`).join("、");
        return `- ${normalizePalaceKey(p.name)}（${p.heavenlyStem}${p.earthlyBranch}｜大限${p.decadalRange[0]}–${p.decadalRange[1]}）：主星【${majors || "空宮"}】${minors ? `｜輔煞【${minors}】` : ""}`;
      }),
    ].filter(Boolean);
    const md = lines.join("\n");

    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(md);
        ok = true;
      } else {
        const ta = document.createElement("textarea");
        ta.value = md;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        ta.remove();
      }
    } catch {
      ok = false;
    }

    if (ok) {
      setCopiedAi(true);
      toast.success("已複製紫微斗數 Markdown 命盤，可直接貼給 AI 深度解讀");
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedAi(false), 2200);
    } else {
      toast.error("瀏覽器不支援自動複製，請手動確認剪貼簿權限");
    }
  };

  // Compute SVG SanFang SiZheng lines inside center 2x2 box
  const sanFangLines = useMemo(() => {
    const selfP = ziwei.palaces[sanFangIndices[0]];
    const oppP = ziwei.palaces[oppIdx];
    const t1P = ziwei.palaces[trine1Idx];
    const t2P = ziwei.palaces[trine2Idx];
    if (!selfP || !oppP || !t1P || !t2P) return null;
    const aSelf = BRANCH_ANCHOR[selfP.earthlyBranch];
    const aOpp = BRANCH_ANCHOR[oppP.earthlyBranch];
    const aT1 = BRANCH_ANCHOR[t1P.earthlyBranch];
    const aT2 = BRANCH_ANCHOR[t2P.earthlyBranch];
    if (!aSelf || !aOpp || !aT1 || !aT2) return null;
    return { aSelf, aOpp, aT1, aT2 };
  }, [ziwei.palaces, sanFangIndices, oppIdx, trine1Idx, trine2Idx]);

  // Interactive Palace-Stem Flying Star overlay respecting active SiHua school
  const flyingStarData = useMemo(() => {
    const empty = {
      byPalaceIdx: new Map<
        number,
        { mutagen: "祿" | "權" | "科" | "忌"; star: string; isSelf: boolean }[]
      >(),
      summary: [] as FlyingStarSummaryItem[],
    };
    if (!showFlyingStars) return empty;
    const row = resolveZiWeiStemSiHuaRow(activePalace.heavenlyStem, ziwei.siHuaSchool);
    if (!row) return empty;
    const pairs: ["祿" | "權" | "科" | "忌", string][] = [
      ["祿", row.化祿],
      ["權", row.化權],
      ["科", row.化科],
      ["忌", row.化忌],
    ];
    for (const [mutagen, starName] of pairs) {
      const target = ziwei.palaces.find(
        (pal) =>
          pal.majorStars.some((s) => !s.borrowed && s.name === starName) ||
          pal.minorStars.some((s) => s.name === starName)
      );
      if (!target) continue;
      const isSelf = target.index === activePalace.index;
      const list = empty.byPalaceIdx.get(target.index) || [];
      list.push({ mutagen, star: starName, isSelf });
      empty.byPalaceIdx.set(target.index, list);
      empty.summary.push({
        mutagen,
        star: starName,
        targetIdx: target.index,
        targetName: shortPalaceLabel(target.name),
        targetBranch: target.earthlyBranch,
        isSelf,
      });
    }
    return empty;
  }, [showFlyingStars, activePalace, ziwei.palaces, ziwei.siHuaSchool]);

  const renderCell = (p: ZiWeiPalaceView) => {
    const isMonthlyMing = activeMonthSlot?.palaceIndex === p.index;
    return (
      <ZiWeiGridCell
        key={p.earthlyBranch}
        palace={p}
        activeIdx={activeIdx}
        oppIdx={oppIdx}
        trine1Idx={trine1Idx}
        trine2Idx={trine2Idx}
        decadalMingIdx={decadalMingIdx}
        yearlyMingIdx={yearlyMingIdx}
        layerMode={layerMode}
        densityMode={densityMode}
        highlightFilter={highlightFilter}
        yearlyMutagenMap={yearlyMutagenMap}
        flyingTags={flyingStarData.byPalaceIdx.get(p.index)}
        isMonthlyMing={isMonthlyMing}
        monthlyTag={isMonthlyMing && activeMonthSlot ? activeMonthSlot.monthLabel : undefined}
        onSelect={(idx) => setActiveIdx(idx)}
        onFlyFromStem={(idx) => {
          setActiveIdx(idx);
          setShowFlyingStars(true);
        }}
      />
    );
  };

  // Fixed empty Ming Palace check: exclude borrowed stars!
  const mingPalace = ziwei.palaces[mingIdx];
  const mingNativeStars = mingPalace
    ? mingPalace.majorStars.filter((st) => !st.borrowed).map((st) => st.name).join("")
    : "";
  const mingBorrowedFrom = mingPalace?.borrowedFrom
    ? normalizePalaceKey(mingPalace.borrowedFrom)
    : mingPalace
    ? normalizePalaceKey(ziwei.palaces[(mingPalace.index + 6) % 12]?.name || "遷移宮")
    : "遷移宮";
  const plateLabel = plateMode === "earth" ? "地盤" : plateMode === "human" ? "人盤" : "天盤";
  const layerLabel =
    layerMode === "decadal"
      ? activeDecadalOverride
        ? `${activeDecadalOverride.decadalRange[0]}–${activeDecadalOverride.decadalRange[1]}限`
        : "大限"
      : layerMode === "yearly"
      ? `${ziwei.targetYearInfo.year}流年`
      : "本命";

  const annualStancePill =
    posture.annualPosture.tone === "jade"
      ? "pill-jade"
      : posture.annualPosture.tone === "cinnabar"
      ? "pill-cinnabar"
      : posture.annualPosture.tone === "indigo"
      ? "pill-indigo"
      : "pill-gold";

  const sectionTabs: {
    id: ZiWeiWorkspaceSection;
    label: string;
    sub: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "chart", label: "星盤與宮位白話", sub: "點宮看星曜與做法", icon: Compass },
    { id: "domains", label: "人生六大主題", sub: "事業・財富・感情總覽", icon: Layers },
    { id: "timing", label: "流年與流月運勢", sub: "今年每月與五年壓力", icon: Calendar },
    { id: "advanced", label: "進階飛星與典籍", sub: "83 格局・古賦・雜曜", icon: BookOpen },
  ];

  const shenPalaceObj = ziwei.palaces.find((p) => p.isBodyPalace) || null;
  const schoolBadgeText = ziwei.siHuaSchool === "quanshu" ? "全書古典四化" : "中州／三合四化";

  return (
    <div className="space-y-6">
      {/* 1. Unified Song-Edition Archival Folio Hero (Matching /bazi visual system) */}
      <SongFolioHero
        backdropMotif="celestial"
        eyebrow="03 · ZIWEI DOUSHU FOLIO"
        sealLabel="卷六・紫微斗數"
        title={`紫微斗數原局 · ${
          mingNativeStars
            ? `${mingNativeStars}坐守${ziwei.mingPalaceBranch}宮`
            : `命宮${ziwei.mingPalaceBranch}（空宮借${mingBorrowedFrom}）`
        }`}
        subtitle={`${ziwei.lunarDate}｜${ziwei.fiveElementsClass}｜${schoolBadgeText}`}
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleCopyAiChart}
              className="btn-secondary min-h-[40px] text-xs px-2.5 py-1.5 rounded-lg font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation"
              title="複製紫微十二宮、四化與格局快照 Markdown"
            >
              {copiedAi ? (
                <Check className="w-3.5 h-3.5 tone-jade" />
              ) : (
                <Copy className="w-3.5 h-3.5 tone-gold" />
              )}
              <span>{copiedAi ? "已複製 AI 盤" : "複製紫微 AI 盤"}</span>
            </button>
            {activeSection === "chart" && (
              <button
                type="button"
                aria-expanded={controlsOpen}
                onClick={() => setControlsOpen((v) => !v)}
                className="btn-secondary min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer touch-manipulation"
              >
                進階設定 · {plateLabel}/{layerLabel} {controlsOpen ? "▴" : "▾"}
              </button>
            )}
            <InfoExplainer
              compact
              label="看盤要訣"
              title="如何看懂「紫微十二宮 × 三代疊宮 × 飛星四化」？"
              summary="先看命宮主星與三大核心軸線，再點十二宮任一格展開專屬的「白話總結 × 優勢與易踩的坑 × 星曜與飛星落宮」。"
              details={[
                "盤面上方常駐「看天生（本命）/ 看十年（大限）/ 看今年」切換與「飛星連線」開關；切到大限層可滑選任一十年階段。",
                "點盤心格局名展開成格條件；點盤下「四化」任一顆直接跳轉落宮（祿＝機會資源、權＝主導推動、科＝貴人緩衝、忌＝卡點收斂）。",
                "「流年與流月運勢」分頁點選農曆流月時，盤面會同步亮出「月命」標記；點擊任一宮位跳轉按鈕會自動切回星盤定位。",
              ]}
            />
          </div>
        }
        tags={
          <>
            <span className="tier-tag-static pill-brand font-medium">
              {posture.archetype.name}
            </span>
            <span className={`tier-tag-static font-medium ${annualStancePill}`}>
              {ziwei.targetYearInfo.year}年節奏：{posture.annualPosture.stance}
            </span>
            <span className="tier-tag-static">
              命主{ziwei.soulMaster} · 身主{ziwei.bodyMaster}
            </span>
          </>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch pt-1">
          {/* Left Core (7 cols): Plain Archetype Overview + Key Palace Quick Anchors */}
          <div className="xl:col-span-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="text-[13px] font-medium text-[var(--text-main)] tracking-[0.02em]">
                命宮在{ziwei.mingPalaceBranch}，
                {mingNativeStars ? (
                  <span className="tone-gold">{mingNativeStars}坐守</span>
                ) : (
                  <span className="tone-indigo">無主星（借對宮【{mingBorrowedFrom}】）</span>
                )}
              </div>
              <p className="text-[13.5px] sm:text-[14.5px] leading-[1.86] text-[var(--text-main)]/95">
                {posture.archetype.summary}
                <span className="block mt-1.5 text-[13px] sm:text-[13.5px] text-[var(--text-secondary)]">
                  {ziwei.targetYearInfo.year}年建議節奏：
                  {explainStanceFriendly(posture.annualPosture.stance)}
                </span>
              </p>
            </div>

            <div className="surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] space-y-2">
              <div className="text-[11.5px] text-[var(--text-muted)]">
                三個關鍵宮位入口（點擊直接跳到星盤）：
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => jumpToPalaceAndFocus(mingIdx)}
                  className="min-h-[40px] px-3 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-colors"
                >
                  <span className="tone-cinnabar">命宮</span>
                  <span className="text-[var(--text-muted)]">（{ziwei.mingPalaceBranch}）</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (shenPalaceObj) jumpToPalaceAndFocus(shenPalaceObj.index);
                  }}
                  className="min-h-[40px] px-3 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-colors"
                >
                  <span className="tone-gold">身宮</span>
                  <span className="text-[var(--text-muted)]">（{ziwei.shenPalaceName}）</span>
                </button>
                {posture.laiYinPalace && (
                  <button
                    type="button"
                    onClick={() => jumpToPalaceAndFocus(posture.laiYinPalace!.index)}
                    className="min-h-[40px] px-3 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-medium inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-colors"
                  >
                    <span className="tone-indigo">來因宮</span>
                    <span className="text-[var(--text-muted)]">
                      （{posture.laiYinPalace.palaceName}）
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Core (5 cols): Three Primary Axes Quick Dashboard */}
          <div className="xl:col-span-5 surface-elevated rounded-lg p-4 flex flex-col justify-between gap-3 border border-[var(--border-subtle)]">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium tone-indigo tracking-[0.04em]">
                  三大核心軸線強弱一覽
                </span>
                <span className="text-[11.5px] text-[var(--text-muted)]">{plateLabel}視角</span>
              </div>

              <div className="space-y-2.5">
                {posture.axes.map((ax) => {
                  const pillCls =
                    ax.tone === "jade"
                      ? "pill-jade"
                      : ax.tone === "cinnabar"
                      ? "pill-cinnabar"
                      : "pill-gold";
                  const barColor =
                    ax.tone === "jade"
                      ? "var(--accent-jade)"
                      : ax.tone === "cinnabar"
                      ? "var(--accent-cinnabar)"
                      : "var(--accent-gold)";
                  return (
                    <div key={ax.id} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[var(--text-main)] font-medium truncate">
                          {ax.label}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`tag-slip text-[11.5px] font-medium ${pillCls}`}>
                            {ax.status}
                          </span>
                          <span className="font-mono text-[11.5px] tabular-nums text-[var(--text-muted)]">
                            {ax.score}/100
                          </span>
                        </div>
                      </div>
                      <div className="h-1.5 rounded-full bar-track overflow-hidden">
                        <m.div
                          className="h-full rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(100, Math.max(0, ax.score))}%` }}
                          transition={{ duration: 0.65, ease: "easeOut" }}
                          style={{ backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveSection("domains")}
              className="w-full min-h-[40px] text-xs py-2 px-3 rounded-lg btn-secondary font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer touch-manipulation"
            >
              <Layers className="w-3.5 h-3.5 tone-brand" />
              <span>展開人生六大主題</span>
              <ArrowRight className="w-3.5 h-3.5 tone-brand" />
            </button>
          </div>
        </div>
      </SongFolioHero>

      {/* 2. Master Studio 4-Tab Bar with Framer Motion Sliding Pill (Matching /bazi) */}
      <nav
        role="tablist"
        aria-label="紫微斗數頁面分區"
        className="segmented-track rounded-lg p-1 grid grid-cols-2 lg:grid-cols-4 gap-1"
      >
        {sectionTabs.map(({ id, label, sub, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSection(id)}
              className={`relative min-h-[48px] rounded-md px-3 py-2 text-left transition-colors cursor-pointer touch-manipulation ${
                isActive
                  ? "tone-brand"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="ziweiStudioTabIndicator"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/35"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "tone-brand" : "opacity-75"}`} />
                <span className="min-w-0">
                  <span className="block font-serif-editorial text-xs sm:text-sm font-medium leading-tight truncate">
                    {label}
                  </span>
                  <span className="block text-[11.5px] opacity-80 truncate mt-0.5">{sub}</span>
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* SECTION 1: CHART + PLAIN-LANGUAGE PALACE INSPECTOR */}
      {activeSection === "chart" && (
        <div className="space-y-4">
          <ZiWeiChartControls
            heavenZiWei={heavenZiWei}
            ziwei={ziwei}
            plateMode={plateMode}
            isAutoSelectedPlate={isAutoSelectedPlate}
            layerMode={layerMode}
            controlsOpen={controlsOpen}
            activeIdx={activeIdx}
            activePalace={activePalace}
            mingIdx={mingIdx}
            decadalMingIdx={decadalMingIdx}
            defaultDecadalMingIdx={defaultDecadalMingIdx}
            yearlyMingIdx={yearlyMingIdx}
            decadalOverrideIdx={decadalOverrideIdx}
            orderedQuickPalaces={orderedQuickPalaces}
            sanFangSet={sanFangSet}
            densityMode={densityMode}
            mobileView={mobileView}
            highlightFilter={highlightFilter}
            showFlyingStars={showFlyingStars}
            flyingStarSummary={flyingStarData.summary}
            onSwitchPlate={handleSwitchPlate}
            onSetLayerMode={setLayerMode}
            onSelectDecadalOverride={setDecadalOverrideIdx}
            onSelectPalace={setActiveIdx}
            onSetDensityMode={setDensityMode}
            onSetMobileView={setMobileView}
            onOpenSheet={() => setSheetOpen(true)}
            onSetHighlightFilter={setHighlightFilter}
            onToggleFlyingStars={() => setShowFlyingStars((v) => !v)}
          />

          {/* PRIMARY MASTER-DETAIL SPLIT WORKBENCH */}
          <div
            id="ziwei-chart-stage"
            className="scroll-mt-24 grid grid-cols-1 xl:grid-cols-12 gap-4 items-start"
          >
            {/* LEFT COLUMN (7 cols): 4x4 Chart */}
            <div className="xl:col-span-7 space-y-2.5 min-w-0">
              <div
                className={`${
                  mobileView === "cards" ? "hidden md:block" : "block"
                } antique-frame rounded-lg p-1.5 sm:p-3`}
              >
            <div className="relative">
              {sanFangLines && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full z-30"
                  aria-hidden="true"
                >
                  <defs>
                    <marker id="zw-arrow-lu" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse">
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--accent-jade)" />
                    </marker>
                    <marker id="zw-arrow-quan" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="4.0" markerHeight="4.0" orient="auto-start-reverse">
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--accent-gold)" />
                    </marker>
                    <marker id="zw-arrow-ke" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="4.0" markerHeight="4.0" orient="auto-start-reverse">
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--accent-cyan)" />
                    </marker>
                    <marker id="zw-arrow-ji" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse">
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--accent-cinnabar)" />
                    </marker>
                  </defs>
                  <line
                    x1={sanFangLines.aSelf.x}
                    y1={sanFangLines.aSelf.y}
                    x2={sanFangLines.aOpp.x}
                    y2={sanFangLines.aOpp.y}
                    stroke="var(--accent-cinnabar)"
                    strokeWidth="0.75"
                    strokeOpacity="0.52"
                    className="sanfang-line"
                  />
                  <polygon
                    points={`${sanFangLines.aSelf.x},${sanFangLines.aSelf.y} ${sanFangLines.aT1.x},${sanFangLines.aT1.y} ${sanFangLines.aT2.x},${sanFangLines.aT2.y}`}
                    fill="var(--accent-cyan)"
                    fillOpacity="0.06"
                    stroke="var(--accent-cyan)"
                    strokeWidth="0.6"
                    strokeOpacity="0.46"
                    strokeDasharray="1.8 1.4"
                  />
                  {[sanFangLines.aSelf, sanFangLines.aOpp, sanFangLines.aT1, sanFangLines.aT2].map(
                    (pt, i) => (
                      <circle
                        key={i}
                        cx={pt.x}
                        cy={pt.y}
                        r={i === 0 ? 1.45 : 1.0}
                        fill={
                          i === 0
                            ? "var(--accent-cinnabar)"
                            : i === 1
                            ? "var(--accent-gold)"
                            : "var(--accent-cyan)"
                        }
                        fillOpacity="0.88"
                      />
                    )
                  )}
                  {showFlyingStars &&
                    flyingStarData.summary
                      .filter((item) => !item.isSelf)
                      .map((item) => {
                        const targetAnchor = BRANCH_ANCHOR[item.targetBranch];
                        if (!targetAnchor) return null;
                        const styleMap: Record<
                          "祿" | "權" | "科" | "忌",
                          { stroke: string; marker: string; width: string; dash?: string; opacity: string }
                        > = {
                          祿: { stroke: "var(--accent-jade)", marker: "url(#zw-arrow-lu)", width: "0.9", opacity: "0.82" },
                          權: { stroke: "var(--accent-gold)", marker: "url(#zw-arrow-quan)", width: "0.75", dash: "2.6 1.2", opacity: "0.72" },
                          科: { stroke: "var(--accent-cyan)", marker: "url(#zw-arrow-ke)", width: "0.72", dash: "1.8 1.2", opacity: "0.68" },
                          忌: { stroke: "var(--accent-cinnabar)", marker: "url(#zw-arrow-ji)", width: "0.95", opacity: "0.86" },
                        };
                        const st = styleMap[item.mutagen];
                        return (
                          <line
                            key={`fly-${item.mutagen}`}
                            x1={sanFangLines.aSelf.x}
                            y1={sanFangLines.aSelf.y}
                            x2={targetAnchor.x}
                            y2={targetAnchor.y}
                            stroke={st.stroke}
                            strokeWidth={st.width}
                            strokeOpacity={st.opacity}
                            strokeDasharray={st.dash}
                            markerEnd={st.marker}
                          />
                        );
                      })}
                  {showFlyingStars && flyingStarData.summary.some((item) => item.isSelf) && (
                    <circle
                      cx={sanFangLines.aSelf.x}
                      cy={sanFangLines.aSelf.y}
                      r={3.2}
                      fill="none"
                      stroke="var(--accent-gold)"
                      strokeWidth="0.65"
                      strokeDasharray="1.4 1.0"
                      strokeOpacity="0.88"
                    />
                  )}
                </svg>
              )}

              <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-1 sm:gap-2">
                {["巳", "午", "未", "申"].map((br) => {
                  const p = byBranch.get(br);
                  return p ? renderCell(p) : null;
                })}

                {byBranch.get("辰") && renderCell(byBranch.get("辰")!)}

                <ZiWeiCenterMedallion
                  ziwei={ziwei}
                  plateMode={plateMode}
                  layerMode={layerMode}
                  activePalaceName={activePalace.name}
                  patternsOpen={patternsOpen}
                  onTogglePatterns={() => setPatternsOpen((v) => !v)}
                  onOpenSheet={() => setSheetOpen(true)}
                  onSelectPalace={setActiveIdx}
                />

                {byBranch.get("酉") && renderCell(byBranch.get("酉")!)}
                {byBranch.get("卯") && renderCell(byBranch.get("卯")!)}
                {byBranch.get("戌") && renderCell(byBranch.get("戌")!)}

                {["寅", "丑", "子", "亥"].map((br) => {
                  const p = byBranch.get(br);
                  return p ? renderCell(p) : null;
                })}
              </div>
            </div>

            {/* Compact Legend Bar */}
            <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)] px-1">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-cinnabar)] inline-block" />
                本宮
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm border border-dashed border-[var(--accent-gold)] inline-block" />
                對宮
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-cyan-bg)] border border-[var(--accent-cyan)] inline-block" />
                三合
              </span>
              <span className="flex items-center gap-1">
                <span className="px-1 rounded pill-jade font-medium">祿</span>
                <span className="px-1 rounded pill-gold font-medium">權</span>
                <span className="px-1 rounded pill-indigo font-medium">科</span>
                <span className="px-1 rounded pill-cinnabar font-medium">忌</span>
              </span>
              <span className="flex items-center gap-1.5 pl-1 border-l border-[var(--border-subtle)]">
                <span className="tone-jade font-medium">吉輔</span>
                <span className="tone-cinnabar font-medium">桃花／六煞</span>
                <span className="tone-gold font-medium">才藝</span>
                <span className="px-1 rounded pill-gold font-medium">來因</span>
              </span>
            </div>
          </div>

          {/* Natal & Yearly SiHua Strip with Plain 1-Line Explainer */}
          <div className="surface-card rounded-lg border border-[var(--border-subtle)] p-3 space-y-2">
            <p className="text-[12px] leading-[1.65] text-[var(--text-muted)]">
              四化是能量開關：祿＝機會資源、權＝主導推動、科＝貴人緩衝、忌＝卡點收斂，點任一星直接跳宮。
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
              <span className="font-serif-editorial font-medium tone-gold">天生（本命）四化</span>
              {ziwei.siHuaSummary.map((sh) => (
                <button
                  key={`${sh.mutagen}-${sh.star}`}
                  type="button"
                  onClick={() => {
                    const target = ziwei.palaces.find((pal) => pal.name === sh.palace);
                    if (target) setActiveIdx(target.index);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1 cursor-pointer touch-manipulation hover:underline"
                  title={`點擊跳至${normalizePalaceKey(sh.palace)}`}
                >
                  <span
                    className={`px-1 rounded text-xs font-medium ${
                      SIHUA_BADGE[sh.mutagen] || "pill-cinnabar"
                    }`}
                  >
                    {sh.mutagen}
                  </span>
                  <span className="font-medium">{sh.star}</span>
                  <span className="text-xs text-[var(--text-muted)]">
                    ·{shortPalaceLabel(sh.palace)}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
              <span className="font-serif-editorial font-medium tone-cinnabar">
                {ziwei.targetYearInfo.year}流年四化
              </span>
              {ziwei.targetYearInfo.yearlyMutagens.map((raw) => {
                const match = raw.match(/^(.+?)化([祿權科忌])$/);
                const star = match?.[1] || raw;
                const mut = match?.[2] || "";
                return (
                  <button
                    key={raw}
                    type="button"
                    onClick={() => jumpToStar(star)}
                    className="inline-flex min-h-[40px] items-center gap-1 cursor-pointer touch-manipulation hover:underline"
                  >
                    <span className="font-medium">{star}</span>
                    {mut && (
                      <span
                        className={`px-1 rounded text-xs font-medium ${
                          SIHUA_BADGE[mut] || "pill-cinnabar"
                        }`}
                      >
                        {mut}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {patternsOpen && (
              <div className="surface-elevated rounded-lg border border-[var(--border-subtle)] p-3.5 space-y-3 animate-scroll-reveal">
                <div className="flex flex-wrap items-center gap-1.5">
                  {ziwei.patternBadges.map((b) => {
                    const isOpen = selectedPatternName === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedPatternName(isOpen ? null : b)}
                        className={`min-h-[40px] text-xs px-3 rounded-full font-medium transition-colors cursor-pointer touch-manipulation flex items-center gap-1 ${
                          isOpen ? "btn-imperial" : "btn-secondary"
                        }`}
                      >
                        <Sparkles className={`w-3 h-3 ${isOpen ? "" : "tone-brand"}`} />
                        {b}
                      </button>
                    );
                  })}
                </div>
                {selectedPatternName && (
                  <div className="surface-card rounded-lg p-3 border-l-2 border-[var(--accent-brand)] text-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-medium text-sm tone-brand">
                        格局詳解：{selectedPatternName}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedPatternName(null)}
                        className="min-h-[40px] px-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer touch-manipulation"
                      >
                        收合 ✕
                      </button>
                    </div>
                    {matchedPatternInfo ? (
                      <>
                        <div className="text-xs text-[var(--text-muted)]">
                          <span className="font-medium">成格條件：</span>
                          {matchedPatternInfo.condition}
                        </div>
                        <p className="leading-[1.75]">{matchedPatternInfo.meaning}</p>
                        <div className="text-xs tone-jade font-medium">
                          <span>實戰策略：</span>
                          {matchedPatternInfo.advice}
                        </div>
                      </>
                    ) : (
                      <p className="leading-[1.75] text-[var(--text-muted)]">
                        此格局由命宮三方四正星群會照構成，代表你具備鮮明的核心天賦結構，建議點擊星盤命宮、官祿與財帛宮交互對照。
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {mobileView === "cards" && (
            <div className="md:hidden grid grid-cols-2 gap-2.5">
              {ziwei.palaces.map((p) => (
                <ZiWeiMobilePalaceCard
                  key={p.earthlyBranch}
                  palace={p}
                  activeIdx={activeIdx}
                  oppIdx={oppIdx}
                  trine1Idx={trine1Idx}
                  trine2Idx={trine2Idx}
                  decadalMingIdx={decadalMingIdx}
                  yearlyMingIdx={yearlyMingIdx}
                  layerMode={layerMode}
                  densityMode={densityMode}
                  highlightFilter={highlightFilter}
                  onOpenSheet={(idx) => {
                    setActiveIdx(idx);
                    setSheetOpen(true);
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN (5 cols): Sticky Live Palace Inspector */}
        {!sheetOpen && (
          <div className="xl:col-span-5 xl:sticky xl:top-20 surface-card rounded-lg p-4 sm:p-5 border border-[var(--accent-gold)]/55 transition-colors duration-200 min-w-0">
            <div key={`inline-inner-${activePalace.index}`} className="animate-scroll-reveal">
              <ZiWeiPalaceInspector
                ziwei={ziwei}
                activePalace={activePalace}
                sanFangIndices={sanFangIndices}
                decadalMingIdx={decadalMingIdx}
                yearlyMingIdx={yearlyMingIdx}
                isSheet={false}
                showAllAdjectives={showAllAdjectives}
                inspectedAdjStar={inspectedAdjStar}
                flyingMaster={flyingMaster}
                dualStarAudit={dualStarAudit}
                activeMonthSlot={activeMonthSlot}
                activeDecadalOverride={activeDecadalOverride}
                onToggleShowAllAdjectives={() => setShowAllAdjectives((v) => !v)}
                onInspectAdjStar={setInspectedAdjStar}
                onSelectPalace={setActiveIdx}
                onStepPalace={handleStepPalace}
              />
            </div>
          </div>
        )}
      </div>
        </div>
      )}

      {/* SECTION 2: WHOLE-CHART POSTURE + SIX LIFE DOMAINS (Deduplicated: 83 Patterns live in Section 4) */}
      {activeSection === "domains" && (
        <div className="space-y-4">
          <ZiWeiChartPostureCard
            ziwei={ziwei}
            flyingMaster={flyingMaster}
            showPatterns83={false}
            onSelectPalace={jumpToPalaceAndFocus}
          />

          <section className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="space-y-1">
              <h3 className="font-serif-editorial font-medium text-base sm:text-lg flex items-center gap-2 text-[var(--text-main)]">
                <Target className="w-4 h-4 tone-gold shrink-0" />
                六大人生面向白話專論
              </h3>
              <p className="text-[12.5px] leading-[1.7] text-[var(--text-muted)]">
                直接分主題看事業、財富、感情、人際外緣、內心心態與置產累積；點選宮位按鈕會自動切回星盤定位。
              </p>
            </div>
            <ZiWeiSixDomainsWorkbench
              domains={sixDomains}
              onJumpToPalaceAndFocus={jumpToPalaceAndFocus}
            />
          </section>
        </div>
      )}

      {/* SECTION 3: YEARLY & MONTHLY TIMING HUB */}
      {activeSection === "timing" && (
        <div className="space-y-4">
          <div className="editorial-callout callout-gold space-y-1 text-[13.5px] leading-[1.82]">
            <div className="font-medium tone-gold flex items-center gap-1.5">
              <Target className="w-4 h-4 shrink-0" />
              <span>
                {ziwei.targetYearInfo.year}年整體節奏：{posture.annualPosture.headline}
              </span>
            </div>
            <p className="text-[var(--text-main)]/92">{posture.annualPosture.guidance}</p>
          </div>

          <ZiWeiTimingHub
            ziwei={ziwei}
            birthInput={birthInput}
            targetYear={targetYear}
            gender={birthInput?.gender ?? "male"}
            activeMonthNumber={activeMonthSlot?.month ?? null}
            onSelectPalace={jumpToPalaceAndFocus}
            onSelectMonthSlot={setActiveMonthSlot}
          />
        </div>
      )}

      {/* SECTION 4: ADVANCED FLYING STARS, 83 PATTERNS & CLASSICS */}
      {activeSection === "advanced" && (
        <div className="space-y-4">
          <ZiWeiClassicsAndSiHuaSection
            ziwei={ziwei}
            tier={tier}
            mingIdx={mingIdx}
            decadalMingIdx={decadalMingIdx}
            flyingMaster={flyingMaster}
            dualStarAudit={dualStarAudit}
            hideSixDomains={true}
            onUpgradeClick={onUpgradeClick}
            onJumpToPalaceAndFocus={jumpToPalaceAndFocus}
          />

          <MultiSchoolCompareCard
            system="ziwei"
            highlightKeywords={[
              activePalace.name,
              ...activePalace.majorStars.slice(0, 2).map((s) => s.name),
            ]}
          />
        </div>
      )}

      {/* Mobile Bottom Sheet Drawer */}
      {mounted &&
        sheetOpen &&
        createPortal(
          <div
            className={`${
              typeof document !== "undefined" && document.querySelector(".theme-ink")
                ? "theme-ink"
                : ""
            } fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4`}
            onClick={() => setSheetOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="紫微宮位詳解抽屜"
          >
            <div
              className="w-full sm:max-w-xl max-h-[84dvh] overflow-y-auto rounded-t-2xl sm:rounded-lg surface-card text-[var(--text-main)] p-4 sm:p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] border-t-2 sm:border-2 border-[var(--accent-gold)] animate-sheet-up"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-10 h-1 rounded-full bg-[var(--border-strong)] mx-auto mb-3 sm:hidden" />
              <ZiWeiPalaceInspector
                ziwei={ziwei}
                activePalace={activePalace}
                sanFangIndices={sanFangIndices}
                decadalMingIdx={decadalMingIdx}
                yearlyMingIdx={yearlyMingIdx}
                isSheet={true}
                showAllAdjectives={showAllAdjectives}
                inspectedAdjStar={inspectedAdjStar}
                flyingMaster={flyingMaster}
                dualStarAudit={dualStarAudit}
                activeMonthSlot={activeMonthSlot}
                activeDecadalOverride={activeDecadalOverride}
                onToggleShowAllAdjectives={() => setShowAllAdjectives((v) => !v)}
                onInspectAdjStar={setInspectedAdjStar}
                onSelectPalace={setActiveIdx}
                onStepPalace={handleStepPalace}
                onCloseSheet={() => setSheetOpen(false)}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
