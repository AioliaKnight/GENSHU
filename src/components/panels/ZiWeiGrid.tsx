"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { ZiWeiPalaceView, ZiWeiPlateType, ZiWeiResult } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { ZiWeiMonthlyHoroscopeCard } from "@/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard";
import { ZiWeiGridCell, ZiWeiMobilePalaceCard } from "@/components/panels/ziwei/ZiWeiPalaceCells";
import { ZiWeiPalaceInspector } from "@/components/panels/ziwei/ZiWeiPalaceInspector";
import { ZiWeiClassicsAndSiHuaSection } from "@/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection";
import { ZiWeiChartPostureCard } from "@/components/panels/ziwei/ZiWeiChartPostureCard";
import {
  BRANCH_ANCHOR,
  HIGHLIGHT_FILTER_OPTIONS,
  POPULAR_PALACE_ORDER,
  SIHUA_BADGE,
  normalizePalaceKey,
  shortPalaceLabel,
  type GridDensityMode,
  type LayerMode,
  type StarHighlightFilter,
} from "@/components/panels/ziwei/ziweiHelpers";
import { ZIWEI_PATTERNS_DB } from "@/lib/data/ziweiStarsDB";
import { TEN_STEM_SIHUA_TABLE } from "@/lib/data/ziweiSiHuaFeiXingDB";
import {
  Compass,
  Expand,
  Eye,
  Grid2x2,
  Layers,
  List,
  Sparkles,
} from "lucide-react";

export function ZiWeiGrid({
  ziwei: heavenZiWei,
  tier,
  onUpgradeClick,
}: {
  ziwei: ZiWeiResult;
  tier: PlanTier;
  onUpgradeClick: () => void;
}) {
  const zhongzhouPlates = heavenZiWei.zhongzhouPlates;
  const recommendedPlate: ZiWeiPlateType = zhongzhouPlates?.recommendedPlate ?? "heaven";
  const [plateMode, setPlateMode] = useState<ZiWeiPlateType>(recommendedPlate);
  const [isAutoSelectedPlate, setIsAutoSelectedPlate] = useState<boolean>(recommendedPlate !== "heaven");

  const ziwei: ZiWeiResult = useMemo(() => {
    if (plateMode === "earth" && zhongzhouPlates?.earth) {
      return {
        ...heavenZiWei,
        fiveElementsClass: zhongzhouPlates.earth.fiveElementsClass,
        mingPalaceBranch: zhongzhouPlates.earth.mingPalaceBranch,
        shenPalaceName: zhongzhouPlates.earth.shenPalaceName,
        palaces: zhongzhouPlates.earth.palaces,
        emptyPalaces: zhongzhouPlates.earth.emptyPalaces,
        siHuaSummary: zhongzhouPlates.earth.siHuaSummary,
        huaJiAlerts: zhongzhouPlates.earth.huaJiAlerts,
        flyingSiHua: zhongzhouPlates.earth.flyingSiHua,
        targetYearInfo: zhongzhouPlates.earth.targetYearInfo,
        patternBadges: zhongzhouPlates.earth.patternBadges,
        doushuGujiCitations: zhongzhouPlates.earth.doushuGujiCitations ?? heavenZiWei.doushuGujiCitations,
      };
    }
    if (plateMode === "human" && zhongzhouPlates?.human) {
      return {
        ...heavenZiWei,
        fiveElementsClass: zhongzhouPlates.human.fiveElementsClass,
        mingPalaceBranch: zhongzhouPlates.human.mingPalaceBranch,
        shenPalaceName: zhongzhouPlates.human.shenPalaceName,
        palaces: zhongzhouPlates.human.palaces,
        emptyPalaces: zhongzhouPlates.human.emptyPalaces,
        siHuaSummary: zhongzhouPlates.human.siHuaSummary,
        huaJiAlerts: zhongzhouPlates.human.huaJiAlerts,
        flyingSiHua: zhongzhouPlates.human.flyingSiHua,
        targetYearInfo: zhongzhouPlates.human.targetYearInfo,
        patternBadges: zhongzhouPlates.human.patternBadges,
        doushuGujiCitations: zhongzhouPlates.human.doushuGujiCitations ?? heavenZiWei.doushuGujiCitations,
      };
    }
    return heavenZiWei;
  }, [heavenZiWei, plateMode, zhongzhouPlates]);

  const mingIdx = ziwei.palaces.find((p) => normalizePalaceKey(p.name) === "命宮")?.index ?? 0;
  const [activeIdx, setActiveIdx] = useState<number>(mingIdx);
  const [mobileView, setMobileView] = useState<"grid" | "cards">("grid");
  const [layerMode, setLayerMode] = useState<LayerMode>("natal");
  const [selectedPatternName, setSelectedPatternName] = useState<string | null>(null);
  const [densityMode, setDensityMode] = useState<GridDensityMode>("standard");
  const [highlightFilter, setHighlightFilter] = useState<StarHighlightFilter>("all");
  const [showAllAdjectives, setShowAllAdjectives] = useState<boolean>(false);
  const [showFlyingStars, setShowFlyingStars] = useState<boolean>(false);
  const [showSanFangLines, setShowSanFangLines] = useState<boolean>(true);
  const [inspectedAdjStar, setInspectedAdjStar] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Keyboard ← / → navigation across the 12 palaces (ignores inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (sheetOpen) return;
      const len = ziwei.palaces.length;
      if (len <= 1) return;
      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 1 : -1;
      setActiveIdx((prev) => (prev + delta + len) % len);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [ziwei.palaces.length, sheetOpen]);

  useEffect(() => {
    setInspectedAdjStar(null);
  }, [activeIdx]);

  // Auto-sync to Zhongzhou quarter-hour recommended plate whenever birth chart changes
  const chartIdentityKey = `${heavenZiWei.solarDate}|${heavenZiWei.chineseDate}|${heavenZiWei.mingPalaceBranch}|${recommendedPlate}`;
  useEffect(() => {
    setPlateMode(recommendedPlate);
    setIsAutoSelectedPlate(recommendedPlate !== "heaven");
    setSelectedPatternName(null);
    const targetPalaces =
      recommendedPlate === "earth" && zhongzhouPlates?.earth
        ? zhongzhouPlates.earth.palaces
        : recommendedPlate === "human" && zhongzhouPlates?.human
        ? zhongzhouPlates.human.palaces
        : heavenZiWei.palaces;
    const nextMingIdx = targetPalaces.find((p) => normalizePalaceKey(p.name) === "命宮")?.index ?? 0;
    setActiveIdx(nextMingIdx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartIdentityKey]);

  const handleSwitchPlate = (nextPlate: ZiWeiPlateType) => {
    setPlateMode(nextPlate);
    setIsAutoSelectedPlate(false);
    setSelectedPatternName(null);
    const targetPalaces =
      nextPlate === "earth" && zhongzhouPlates?.earth
        ? zhongzhouPlates.earth.palaces
        : nextPlate === "human" && zhongzhouPlates?.human
        ? zhongzhouPlates.human.palaces
        : heavenZiWei.palaces;
    const nextMingIdx = targetPalaces.find((p) => normalizePalaceKey(p.name) === "命宮")?.index ?? 0;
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

  // Locate Decadal & Yearly Ming Palace indices for authentic 三代疊宮 overlays
  const decadalMingIdx = useMemo(() => {
    const found = ziwei.palaces.find(
      (p) => normalizePalaceKey(p.name) === normalizePalaceKey(ziwei.targetYearInfo.decadalPalace)
    );
    return found ? found.index : mingIdx;
  }, [ziwei.palaces, ziwei.targetYearInfo.decadalPalace, mingIdx]);

  const yearlyMingIdx = useMemo(() => {
    const found = ziwei.palaces.find(
      (p) => normalizePalaceKey(p.name) === normalizePalaceKey(ziwei.targetYearInfo.yearlyPalace)
    );
    return found ? found.index : mingIdx;
  }, [ziwei.palaces, ziwei.targetYearInfo.yearlyPalace, mingIdx]);

  // Parse Yearly Mutagens (e.g. "天同化祿" -> { star: "天同", mutagen: "祿" })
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
    const chartEl = document.getElementById("ziwei-chart-stage");
    if (chartEl) {
      chartEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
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

  // Interactive Palace-Stem Flying Star overlay (宮干飛星四化即時點亮，inspired by react-iztro)
  const flyingStarData = useMemo(() => {
    const empty = {
      byPalaceIdx: new Map<number, { mutagen: "祿" | "權" | "科" | "忌"; star: string; isSelf: boolean }[]>(),
      summary: [] as { mutagen: "祿" | "權" | "科" | "忌"; star: string; targetIdx: number; targetName: string; targetBranch: string; isSelf: boolean }[],
    };
    if (!showFlyingStars) return empty;
    const row = TEN_STEM_SIHUA_TABLE[activePalace.heavenlyStem];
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
      const isSelf = target.index === activeIdx;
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
  }, [showFlyingStars, activePalace.heavenlyStem, ziwei.palaces, activeIdx]);

  const renderCell = (p: ZiWeiPalaceView) => (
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
      flyingTags={showFlyingStars ? flyingStarData.byPalaceIdx.get(p.index) : undefined}
      onSelect={setActiveIdx}
      onFlyFromStem={(idx) => { setActiveIdx(idx); setShowFlyingStars(true); }}
    />
  );

  // Semi-circle Radial Gauge math for Center Palace Pressure Score (0..100)
  const pressure = Math.min(100, Math.max(0, ziwei.targetYearInfo.pressureScore));
  const gaugeRadius = 38;
  const gaugeCirc = Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCirc * (1 - pressure / 100);
  const gaugeColor =
    pressure >= 68
      ? "var(--accent-cinnabar)"
      : pressure >= 45
      ? "var(--accent-gold)"
      : "var(--accent-jade)";

  return (
    <div className="space-y-4">
      {/* COMPACT ZERO-DUPLICATION SONG FOLIO MASTHEAD: Core Identity + 3-Layer Switcher + Patterns + Natal SiHua */}
      <SongFolioHero
        backdropMotif="celestial"
        eyebrow="02 · ZIWEI ASTROLABE FOLIO"
        sealLabel="卷六・紫微斗數"
        title={
          plateMode === "earth"
            ? `中州地盤・身宮立命（${ziwei.fiveElementsClass}）`
            : plateMode === "human"
            ? `中州人盤・福德立命（${ziwei.fiveElementsClass}）`
            : `紫微十二宮星儀（${ziwei.fiveElementsClass}）`
        }
        icon={<Layers className="w-4 h-4" />}
        subtitle={`命主${ziwei.soulMaster} · 身主${ziwei.bodyMaster} · 命宮${ziwei.mingPalaceBranch} · 身宮${ziwei.shenPalaceName}`}
        className="!p-4 sm:!p-5"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {/* Zhongzhou School Heaven / Earth / Human Plate Switcher */}
            {zhongzhouPlates && (
              <div
                className="inline-flex rounded-lg p-0.5 segmented-track text-xs"
                role="group"
                aria-label="中州派天地人盤切換"
              >
                {(
                  [
                    ["heaven", "天盤", "本命原局"],
                    ["earth", "地盤", "身宮立命"],
                    ["human", "人盤", "福德立命"],
                  ] as const
                ).map(([k, lbl, tip]) => {
                  const isRec = zhongzhouPlates.recommendedPlate === k && k !== "heaven";
                  return (
                    <button
                      key={k}
                      type="button"
                      title={`中州派${lbl}（${tip}）`}
                      onClick={() => handleSwitchPlate(k)}
                      className={`px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors cursor-pointer active:scale-95 flex items-center gap-1 ${
                        plateMode === k
                          ? "btn-imperial"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <span>{lbl}</span>
                      {isRec && (
                        <span className="px-1.5 py-0.5 rounded text-[11px] leading-none pill-gold font-bold whitespace-nowrap">
                          推
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            {/* 3-Generation Layer Switcher */}
            <div className="inline-flex rounded-lg p-0.5 segmented-track text-xs">
              {(
                [
                  ["natal", "本命原局"],
                  ["decadal", "大限疊宮"],
                  ["yearly", `${ziwei.targetYearInfo.year}流年疊宮`],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setLayerMode(k);
                    if (k === "decadal") setActiveIdx(decadalMingIdx);
                    else if (k === "yearly") setActiveIdx(yearlyMingIdx);
                    else setActiveIdx(mingIdx);
                  }}
                  className={`px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors cursor-pointer active:scale-95 ${
                    layerMode === k ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <InfoExplainer
              compact
              label="看盤要訣"
              title="「三代疊宮 × 分宮星曜語境 × 飛星四化」紫微看盤導覽"
              summary="點擊十二宮任一格，右側即時展開該宮專屬的「分宮星曜解讀 × 雙星化學反應 × 三方夾宮平衡 × 本宮飛星落宮」；不再千篇一律重複文字！"
              details={[
                "頂部可一鍵切換「本命原局 / 大限疊宮 / 流年疊宮」，星盤即時疊加限命、流命與流年四化標記。",
                "點擊「格局金章」展開《紫微斗數全書》成格條件與實戰策論；點擊「生年四化」或「流年四化」直接跳轉落宮。",
                "星盤下方整合「六大人生專論」、「三代飛星四化與化忌風險閥」、「《全書》古賦原典」三大深研工作台，分類清晰零重複。",
              ]}
            />
          </div>
        }
      >
        {/* Zhongzhou Heaven/Earth/Human Calibration Ribbon */}
        {zhongzhouPlates && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-[var(--border-subtle)]/75 text-xs">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <span
                className={`tag-slip font-bold shrink-0 ${
                  plateMode === "heaven"
                    ? "pill-indigo"
                    : plateMode === "earth"
                    ? "pill-gold"
                    : "pill-cinnabar"
                }`}
              >
                {plateMode === "heaven"
                  ? "中州天盤 · 本命原局"
                  : plateMode === "earth"
                  ? "中州地盤 · 身宮立命"
                  : "中州人盤 · 福德立命"}
              </span>
              {isAutoSelectedPlate && plateMode !== "heaven" && (
                <span className="tag-slip pill-jade font-bold shrink-0">
                  已依刻分自動定盤
                </span>
              )}
              {plateMode !== "heaven" && (
                <span className="tag-slip surface-elevated font-semibold text-[var(--text-main)] shrink-0">
                  命宮 {heavenZiWei.mingPalaceBranch} → {ziwei.mingPalaceBranch} · 五行局{" "}
                  {heavenZiWei.fiveElementsClass} → {ziwei.fiveElementsClass}
                </span>
              )}
              <span className="text-[var(--text-muted)] leading-relaxed">
                {zhongzhouPlates.recommendationReason}（{zhongzhouPlates.yuanEraNote}）
              </span>
            </div>
            {plateMode !== "heaven" && (
              <button
                type="button"
                onClick={() => handleSwitchPlate("heaven")}
                className="px-2.5 py-1 rounded-md btn-secondary text-xs font-semibold whitespace-nowrap cursor-pointer shrink-0 active:scale-95"
              >
                切回天盤
              </button>
            )}
          </div>
        )}

        {/* Unified Row: Pattern Badges + Natal SiHua 4-Chip Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]/75">
          <div className="flex flex-wrap items-center gap-1.5">
            {ziwei.patternBadges.map((b) => {
              const isOpen = selectedPatternName === b;
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedPatternName(isOpen ? null : b)}
                  className={`text-[11px] px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer active:scale-95 flex items-center gap-1 ${
                    isOpen ? "btn-imperial" : "btn-secondary"
                  }`}
                >
                  <Sparkles className={`w-3 h-3 ${isOpen ? "" : "tone-brand"}`} />
                  {b}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1 text-[11px]">
            <span className="text-[var(--text-muted)] font-semibold mr-0.5 hidden sm:inline">生年四化：</span>
            {ziwei.siHuaSummary.map((s) => (
              <button
                key={`${s.mutagen}-${s.star}`}
                type="button"
                onClick={() => {
                  const target = ziwei.palaces.find((p) => p.name === s.palace);
                  if (target) setActiveIdx(target.index);
                }}
                className="px-2 py-0.5 rounded-md surface-elevated hover:border-[var(--accent-brand)]/45 flex items-center gap-1 cursor-pointer active:scale-95 border border-[var(--border-subtle)] transition-colors"
                title={`點擊跳至${normalizePalaceKey(s.palace)}`}
              >
                <span
                  className={`px-1 rounded text-[11px] font-bold ${
                    SIHUA_BADGE[s.mutagen] || "pill-cinnabar"
                  }`}
                >
                  {s.mutagen}
                </span>
                <span className="font-bold">{s.star}</span>
                <span className="text-[11px] text-[var(--text-muted)]">{shortPalaceLabel(s.palace)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Expandable Classical Pattern Drawer */}
        {selectedPatternName && (
          <div className="surface-elevated rounded-xl p-3 border-l-2 border-[var(--accent-brand)] text-xs space-y-1 animate-scroll-reveal">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-brand">
                格局詳解：{selectedPatternName}
              </strong>
              <button
                type="button"
                onClick={() => setSelectedPatternName(null)}
                className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                收合 ✕
              </button>
            </div>
            {matchedPatternInfo ? (
              <>
                <div className="text-[11px] text-[var(--text-muted)]">
                  <strong>成格條件：</strong>
                  {matchedPatternInfo.condition}
                </div>
                <p className="leading-relaxed">{matchedPatternInfo.meaning}</p>
                <div className="text-[11px] tone-jade font-medium">
                  <strong>▸ 實戰策略：</strong>
                  {matchedPatternInfo.advice}
                </div>
              </>
            ) : (
              <p className="leading-relaxed text-[var(--text-muted)]">
                此格局由命宮三方四正星群會照構成，代表你具備鮮明的核心天賦結構，建議點擊星盤命宮、官祿與財帛宮交互對照。
              </p>
            )}
          </div>
        )}
      </SongFolioHero>

      {/* PRIMARY MASTER-DETAIL SPLIT WORKBENCH: 4x4 Chart (Left 8 cols on xl for generous cell breathing room) + Live Sticky Palace Decoder */}
      <div id="ziwei-chart-stage" className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT COLUMN (8 cols on xl, 7 cols on 2xl): Quick-Jump Rail + 4x4 Square Chart */}
        <div className="xl:col-span-8 2xl:col-span-7 space-y-2.5 min-w-0">
          {/* Quick-Jump 12-Palace Rail + Mobile View Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1 min-w-0">
              {orderedQuickPalaces.map((p) => {
                const isSel = p.index === activeIdx;
                const isSF = sanFangSet.has(p.index) && !isSel;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setActiveIdx(p.index)}
                    className={`snap-start shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 border active:scale-95 ${
                      isSel
                        ? "btn-imperial border-transparent "
                        : isSF
                        ? "pill-indigo"
                        : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span>{shortPalaceLabel(p.name)}</span>
                    {p.isBodyPalace && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)] inline-block" title="身宮" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* 3-Mode Astrolabe Density Switcher (精簡 / 含雜曜 / 全曜神煞) */}
              <div
                className="inline-flex rounded-lg p-0.5 segmented-track text-[11px]"
                role="group"
                aria-label="星盤星曜顯示密度"
              >
                {(
                  [
                    ["compact", "精簡"],
                    ["standard", "含雜曜"],
                    ["full", "全曜神煞"],
                  ] as const
                ).map(([mode, lbl]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDensityMode(mode)}
                    className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-colors ${
                      densityMode === mode
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="md:hidden flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="text-[11px] px-2 py-1 rounded-lg pill-cinnabar font-bold flex items-center gap-0.5 cursor-pointer"
                >
                  <Expand className="w-3 h-3" />
                  詳解
                </button>
                <div className="inline-flex rounded-lg p-0.5 surface-elevated text-[11px] border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => setMobileView("grid")}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      mobileView === "grid" ? "btn-imperial font-bold" : "text-[var(--text-muted)]"
                    }`}
                    aria-label="傳統方盤"
                  >
                    <Grid2x2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileView("cards")}
                    className={`px-1.5 py-0.5 rounded cursor-pointer ${
                      mobileView === "cards" ? "btn-imperial font-bold" : "text-[var(--text-muted)]"
                    }`}
                    aria-label="卡片列表"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Star-Category Highlight Filter Bar (All Filters Visible via flex-wrap) */}
          <div className="flex flex-wrap items-center gap-1 text-[11px]">
            <span className="text-[var(--text-muted)] font-semibold shrink-0 mr-0.5 inline-flex items-center gap-1">
              <Eye className="w-3 h-3" />
              星群聚焦：
            </span>
            {HIGHLIGHT_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setHighlightFilter(opt.key)}
                className={`shrink-0 px-2.5 py-0.5 rounded-full font-semibold border cursor-pointer transition-colors ${
                  highlightFilter === opt.key
                    ? "btn-imperial border-transparent"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
            <div className="ml-auto flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowSanFangLines((v) => !v)}
                aria-pressed={showSanFangLines}
                title="顯示或隱藏中宮三方四正輔助連線"
                className={`shrink-0 px-2.5 py-0.5 rounded-full font-medium border cursor-pointer transition-colors inline-flex items-center gap-1 ${
                  showSanFangLines
                    ? "pill-indigo border-[var(--accent-cyan)]/45"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <span>三方連線</span>
              </button>
              <button
                type="button"
                onClick={() => setShowFlyingStars((v) => !v)}
                aria-pressed={showFlyingStars}
                title="點亮目前選中宮位天干飛化出的祿權科忌落宮"
                className={`shrink-0 px-2.5 py-0.5 rounded-full font-medium border cursor-pointer transition-colors inline-flex items-center gap-1 ${
                  showFlyingStars
                    ? "pill-cinnabar border-[var(--accent-cinnabar)]/50"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                宮干飛星（{activePalace.heavenlyStem}干）
              </button>
            </div>
          </div>
          {showFlyingStars && flyingStarData.summary.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[11px]">
              <span className="font-semibold text-[var(--text-muted)]">
                {shortPalaceLabel(activePalace.name)}（{activePalace.heavenlyStem}干）飛化軌跡：
              </span>
              {flyingStarData.summary.map((item) => (
                <button
                  key={item.mutagen}
                  type="button"
                  onClick={() => setActiveIdx(item.targetIdx)}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold cursor-pointer transition-opacity hover:opacity-85 ${
                    SIHUA_BADGE[item.mutagen] || "pill-cinnabar"
                  }`}
                >
                  <span>{item.isSelf ? `自化${item.mutagen}` : `飛${item.mutagen}`}</span>
                  <span className="opacity-85">
                    {item.star}→{item.targetName}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* VIEW A: Zero-Clipping 4x4 Traditional Square Chart (Scrollable with comfortable min-w on narrow phones) */}
          <div
            className={`${
              mobileView === "cards" ? "hidden md:block" : "block"
            } antique-frame rounded-[3px] p-2 sm:p-3`}
          >
            <div className="sm:hidden flex items-center justify-between gap-2 pb-1.5 text-[11.5px] text-[var(--text-muted)]">
              <span>左右滑動檢視完整十二宮方盤，字體不裁切</span>
              <button
                type="button"
                onClick={() => setMobileView("cards")}
                className="px-2 py-0.5 rounded-[3px] surface-elevated border border-[var(--border-subtle)] tone-gold shrink-0 cursor-pointer"
              >
                切為卡片列
              </button>
            </div>
            <div className="overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
              <div className="relative min-w-[560px] sm:min-w-0">
                {/* Animated SanFang SiZheng & Flying-Star Vector Layer (z-[15]: visibly connects center [25..75] BEHIND z-20 text blocks so ZERO text is ever occluded!) */}
                {sanFangLines && (showSanFangLines || showFlyingStars) && (
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full z-[15]"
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
                    {showSanFangLines && (
                      <>
                        <line
                          x1={sanFangLines.aSelf.x}
                          y1={sanFangLines.aSelf.y}
                          x2={sanFangLines.aOpp.x}
                          y2={sanFangLines.aOpp.y}
                          stroke="var(--accent-cinnabar)"
                          strokeWidth="0.65"
                          strokeOpacity="0.34"
                          className="sanfang-line"
                        />
                        <polygon
                          points={`${sanFangLines.aSelf.x},${sanFangLines.aSelf.y} ${sanFangLines.aT1.x},${sanFangLines.aT1.y} ${sanFangLines.aT2.x},${sanFangLines.aT2.y}`}
                          fill="var(--accent-cyan)"
                          fillOpacity="0.04"
                          stroke="var(--accent-cyan)"
                          strokeWidth="0.5"
                          strokeOpacity="0.32"
                          strokeDasharray="1.8 1.4"
                        />
                        {[sanFangLines.aSelf, sanFangLines.aOpp, sanFangLines.aT1, sanFangLines.aT2].map(
                          (pt, i) => (
                            <circle
                              key={i}
                              cx={pt.x}
                              cy={pt.y}
                              r={i === 0 ? 1.35 : 0.95}
                              fill={
                                i === 0
                                  ? "var(--accent-cinnabar)"
                                  : i === 1
                                  ? "var(--accent-gold)"
                                  : "var(--accent-cyan)"
                              }
                              fillOpacity="0.82"
                            />
                          )
                        )}
                      </>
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
                            祿: { stroke: "var(--accent-jade)", marker: "url(#zw-arrow-lu)", width: "0.85", opacity: "0.74" },
                            權: { stroke: "var(--accent-gold)", marker: "url(#zw-arrow-quan)", width: "0.72", dash: "2.6 1.2", opacity: "0.66" },
                            科: { stroke: "var(--accent-cyan)", marker: "url(#zw-arrow-ke)", width: "0.7", dash: "1.8 1.2", opacity: "0.64" },
                            忌: { stroke: "var(--accent-cinnabar)", marker: "url(#zw-arrow-ji)", width: "0.9", opacity: "0.78" },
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
                    {showFlyingStars &&
                      flyingStarData.summary.some((item) => item.isSelf) && (
                        <circle
                          cx={sanFangLines.aSelf.x}
                          cy={sanFangLines.aSelf.y}
                          r={3.0}
                          fill="none"
                          stroke="var(--accent-gold)"
                          strokeWidth="0.65"
                          strokeDasharray="1.4 1.0"
                          strokeOpacity="0.82"
                        />
                      )}
                  </svg>
                )}

                {/* True 4x4 Classical 12-Palace Grid */}
                <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-1.5 sm:gap-2">
                  {["巳", "午", "未", "申"].map((br) => {
                    const p = byBranch.get(br);
                    return p ? renderCell(p) : null;
                  })}

                  {byBranch.get("辰") && renderCell(byBranch.get("辰")!)}

                  {/* Center 2x2 Palace: Layered so background sits at z-0, SVG lines flow cleanly at z-[15], and ALL readable text/controls float cleanly on top at z-20! */}
                  <div className="col-span-2 row-span-2 rounded-[3px] p-2.5 sm:p-3.5 flex flex-col justify-between gap-2 border border-[var(--accent-gold)]/55 relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 surface-card rounded-[3px] z-0"
                    />
                    <span className="pointer-events-none absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[var(--accent-gold)]/45 z-[5]" />
                    <span className="pointer-events-none absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[var(--accent-gold)]/45 z-[5]" />
                    <span className="pointer-events-none absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[var(--accent-gold)]/45 z-[5]" />
                    <span className="pointer-events-none absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[var(--accent-gold)]/45 z-[5]" />

                    {/* Top Info + Radial Gauge (z-20 above SVG lines!) */}
                    <div className="relative z-20 flex items-start justify-between gap-2 rounded-[3px] bg-[var(--bg-card)]/92 p-2 border border-[var(--border-subtle)]/75">
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-xs tone-gold font-medium flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5 shrink-0" />
                          <strong>
                            {plateMode === "earth" ? "地盤" : plateMode === "human" ? "人盤" : "天盤"} ·{" "}
                            {layerMode === "natal"
                              ? "本命原局"
                              : layerMode === "decadal"
                              ? "大限疊宮"
                              : `${ziwei.targetYearInfo.year}流年`}
                          </strong>
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)] leading-snug">
                          {ziwei.lunarDate}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)] leading-snug">
                          干支：{ziwei.chineseDate}
                        </div>
                        <div className="text-[11.5px] leading-snug pt-0.5 flex flex-wrap gap-x-2.5 gap-y-0.5">
                          <span>
                            大限：<strong className="tone-gold">{ziwei.targetYearInfo.decadalPalace}</strong>
                          </span>
                          <span>
                            流年：<strong className="tone-cinnabar">{ziwei.targetYearInfo.yearlyPalace}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Semi-Circle Pressure Gauge SVG */}
                      <div className="flex flex-col items-center shrink-0">
                        <svg viewBox="0 0 96 56" className="w-[78px] sm:w-[84px] h-[46px] sm:h-[50px] select-none" aria-label="流年壓力儀表盤">
                          <path
                            d="M 10 48 A 38 38 0 0 1 86 48"
                            fill="none"
                            stroke="var(--bg-track)"
                            strokeWidth="7"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 10 48 A 38 38 0 0 1 86 48"
                            fill="none"
                            stroke={gaugeColor}
                            strokeWidth="7"
                            strokeLinecap="round"
                            strokeDasharray={gaugeCirc}
                            strokeDashoffset={gaugeOffset}
                            style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)" }}
                          />
                          <text x="48" y="40" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="bold" fill={gaugeColor}>
                            {pressure}
                          </text>
                          <text x="48" y="52" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
                            流年壓力
                          </text>
                        </svg>
                      </div>
                    </div>

                    {/* Clickable Yearly Mutagens Pills (z-20 above SVG lines!) */}
                    <div className="relative z-20 space-y-1.5 rounded-[3px] bg-[var(--bg-card)]/92 p-2 border border-[var(--border-subtle)]/75">
                      <div className="text-[11.5px] text-[var(--text-muted)] font-medium">
                        {ziwei.targetYearInfo.year} 流年四化（點擊跳宮）：
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {ziwei.targetYearInfo.yearlyMutagens.map((raw) => {
                          const match = raw.match(/^(.+?)化([祿權科忌])$/);
                          const star = match?.[1] || raw;
                          const mut = match?.[2] || "";
                          return (
                            <button
                              key={raw}
                              type="button"
                              onClick={() => jumpToStar(star)}
                              className="text-[11.5px] px-1.5 py-0.5 rounded-[2px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-medium flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>{star}</span>
                              {mut && (
                                <span
                                  className={`px-1 rounded-[2px] text-[11.5px] ${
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
                    </div>

                    {/* Footer Quick-Jump Bar (z-20 above SVG lines!) */}
                    <div className="relative z-20 flex flex-wrap items-center justify-between gap-1.5 text-[11.5px] px-2.5 py-1.5 rounded-[3px] bg-[var(--bg-card)]/94 border border-[var(--border-subtle)]/75 text-[var(--text-muted)]">
                      <span>
                        身宮 <strong className="tone-gold">{ziwei.shenPalaceName}</strong>
                        {(() => {
                          const ly = ziwei.palaces.find((p) => p.isOriginalPalace);
                          return ly ? (
                            <span className="ml-1.5">
                              ・來因 <strong className="tone-cinnabar">{ly.name}</strong>
                            </span>
                          ) : null;
                        })()}
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSheetOpen(true)}
                          className="md:hidden tone-cinnabar font-medium hover:underline cursor-pointer"
                        >
                          詳看【{shortPalaceLabel(activePalace.name)}】▸
                        </button>
                        {(() => {
                          const ly = ziwei.palaces.find((p) => p.isOriginalPalace);
                          return ly ? (
                            <button
                              type="button"
                              onClick={() => setActiveIdx(ly.index)}
                              className="tone-gold font-medium hover:underline cursor-pointer"
                            >
                              來因 ▸
                            </button>
                          ) : null;
                        })()}
                        <button
                          type="button"
                          onClick={() => {
                            const shen = ziwei.palaces.find((p) => p.isBodyPalace);
                            if (shen) setActiveIdx(shen.index);
                          }}
                          className="tone-cinnabar font-medium hover:underline cursor-pointer"
                        >
                          身宮 ▸
                        </button>
                      </span>
                    </div>
                  </div>

                  {byBranch.get("酉") && renderCell(byBranch.get("酉")!)}
                  {byBranch.get("卯") && renderCell(byBranch.get("卯")!)}
                  {byBranch.get("戌") && renderCell(byBranch.get("戌")!)}

                  {["寅", "丑", "子", "亥"].map((br) => {
                    const p = byBranch.get(br);
                    return p ? renderCell(p) : null;
                  })}
                </div>
              </div>
            </div>

            {/* Compact Legend Bar under 4x4 Chart */}
            <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)] px-1">
              <div className="flex flex-wrap items-center gap-2.5">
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
                  <span className="px-1 rounded-[2px] pill-jade">祿</span>
                  <span className="px-1 rounded-[2px] pill-gold">權</span>
                  <span className="px-1 rounded-[2px] pill-indigo">科</span>
                  <span className="px-1 rounded-[2px] pill-cinnabar">忌</span>
                </span>
                <span className="flex items-center gap-1.5 pl-1 border-l border-[var(--border-subtle)]">
                  <span className="tone-jade">■ 吉輔／貴人</span>
                  <span className="tone-cinnabar">■ 桃花／六煞</span>
                  <span className="tone-gold">■ 才藝</span>
                  <span className="px-1 rounded-[2px] pill-gold">來因</span>
                </span>
              </div>
              <span className="hidden sm:inline text-[11.5px] text-[var(--text-muted)]">
                可按 ← / → 鍵切換十二宮
              </span>
            </div>
          </div>

          {/* VIEW B: Mobile 2-Column Large Cards */}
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

        {/* RIGHT COLUMN (4 cols on xl, 5 cols on 2xl): Sticky Live Contextual Palace Inspector */}
        <div className="xl:col-span-4 2xl:col-span-5 xl:sticky xl:top-20 surface-card rounded-[3px] p-4 sm:p-5 border border-[var(--accent-gold)]/55 transition-colors duration-200 min-w-0">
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
              onToggleShowAllAdjectives={() => setShowAllAdjectives((v) => !v)}
              onInspectAdjStar={setInspectedAdjStar}
              onSelectPalace={setActiveIdx}
              onStepPalace={handleStepPalace}
            />
          </div>
        </div>
      </div>

      {/* WHOLE-CHART STRUCTURAL POSTURE & 3-AXIS DIAGNOSTIC SUMMARY */}
      <ZiWeiChartPostureCard ziwei={ziwei} onSelectPalace={jumpToPalaceAndFocus} />

      {/* UNIFIED 3-TAB DEEP ZIWEI RESEARCH WORKBENCH (Zero Redundancy, Clean IA) */}
      <ZiWeiClassicsAndSiHuaSection
        ziwei={ziwei}
        tier={tier}
        mingIdx={mingIdx}
        decadalMingIdx={decadalMingIdx}
        onUpgradeClick={onUpgradeClick}
        onJumpToPalaceAndFocus={jumpToPalaceAndFocus}
      />

      {/* 12-Month Horoscope Timeline, Small Limit, Dynamic Flow Stars & School Comparison */}
      <ZiWeiMonthlyHoroscopeCard ziwei={ziwei} onSelectPalace={(idx) => setActiveIdx(idx)} />

      {/* Mobile Native-Style Bottom Sheet Drawer (Portaled directly to document.body) */}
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
              className="w-full sm:max-w-xl max-h-[84dvh] overflow-y-auto rounded-t-3xl sm:rounded-xl surface-card text-[var(--text-main)] p-4 sm:p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] border-t-2 sm:border-2 border-[var(--accent-gold)] animate-sheet-up"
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
