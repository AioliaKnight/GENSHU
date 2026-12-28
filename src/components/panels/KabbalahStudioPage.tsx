"use client";

import { SongFolioRunningLine } from "@/components/common/EditorialPrimitives";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { scrollPageToTop, syncUrlSubTab } from "@/lib/urlSync";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";
import type { DrawnTarotCard, TarotSpreadResult, UnifiedAnalysisResponse } from "@/lib/types";
import {
  buildNatalKabbalahProfile,
  buildNatalProjectionCards,
  buildKabbalahPathClassicalView,
  buildKabbalahSephirahClassicalView,
} from "@/lib/engines/natalKabbalahEngine";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { MobileDisclosureSection } from "@/components/common/EditorialPrimitives";
import {
  analyzeKabbalahSpread,
  COLOR_SCALES_META,
  FOUR_WORLDS,
  KABBALAH_22_PATHS,
  LURIANIC_CORE_CONCEPTS,
  PATH_BY_NUMBER,
  SEPHIROTH_MAP,
  SEPHIROTH_NODES,
  type ColorScaleKey,
  type KabbalahPathDef,
  type SephirahId,
} from "@/lib/data/kabbalahTreeDB";
import {
  KABBALAH_BEGINNER_CHAPTERS,
  KABBALAH_METHODOLOGY_NOTES,
  SEPHIROTH_PLAIN_DECODER,
} from "@/lib/data/kabbalahPlainGuideDB";
import {
  lookupQliphothBySephirah,
  QLIPHOTH_SHADOW_10_DB,
  RAMAK_LETTER_OPERATIONS_8_DB,
  ZOHAR_BAHIR_CANON_12_DB,
} from "@/lib/data/kabbalahClassicsDeepDB";
import {
  calculateHebrewGematria,
  findGematriaResonances,
  SACRED_GEMATRIA_LEXICON,
} from "@/lib/engines/kabbalahGematriaEngine";
import { calculateMultiGematria } from "@/lib/engines/kabbalahShem72Engine";
import type { KabbalahPathLabelMode } from "@/components/panels/KabbalahTree3DCanvas";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { KabbalahShem72Card } from "@/components/panels/kabbalah/KabbalahShem72Card";
import { PanelErrorBoundary } from "@/components/common/PanelErrorBoundary";
import {
  NatalKabbalahTreeSvg,
  type TreeFlowOverlayMode,
} from "@/components/panels/NatalKabbalahTreeSvg";
import {
  BookOpen,
  Box,
  Compass,
  Flame,
  GraduationCap,
  Grid,
  Hash,
  Layers,
  Palette,
  Search,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";

const KabbalahTree3DCanvas = dynamic(
  () => import("@/components/panels/KabbalahTree3DCanvas").then((m) => m.KabbalahTree3DCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="gallery-stage-dark w-full h-[520px] sm:h-[600px] flex flex-col items-center justify-center gap-2 text-[#e8d5a8]">
        <div className="w-7 h-7 rounded-full border-2 border-[var(--accent-gold)]/30 border-t-[var(--accent-gold)] animate-spin" />
        <div className="text-xs font-semibold">正在啟動 3D 卡巴拉生命之樹星際光柱⋯</div>
      </div>
    ),
  }
);

type KabbalahSubTab = "tree" | "liber777" | "guide";

function readInitialKabbalahTab(): KabbalahSubTab {
  if (typeof window === "undefined") return "tree";
  const sub = new URLSearchParams(window.location.search).get("sub");
  if (sub === "liber777" || sub === "liber777_gematria") return "liber777";
  if (sub === "guide" || sub === "beginner_guide") return "guide";
  return "tree";
}

interface KabbalahStudioPageProps {
  analysis: UnifiedAnalysisResponse;
  userName?: string;
  englishName?: string;
  onJumpTarot?: () => void;
}

/**
 * Standalone Kabbalah Tree of Life Studio (?tab=kabbalah) — Consolidated v4.3
 * - Eliminates duplicate 2D Trees & duplicate Gematria panels into ONE unified Tree stage
 * - Supports 2D Archival SVG / 3D WebGL toggle, Natal / Live Tarot Spread projection toggle,
 *   authentic Liber 777 Four Color Scales (King/Queen/Emperor/Empress), and 3 zero-overlap tabs.
 */
export function KabbalahStudioPage({
  analysis,
  userName = "緣主",
  englishName,
  onJumpTarot,
}: KabbalahStudioPageProps) {
  const [subTab, setSubTabState] = useState<KabbalahSubTab>(() => readInitialKabbalahTab());
  const setSubTab = (next: KabbalahSubTab) => {
    if (next !== subTab) {
      scrollPageToTop();
    }
    setSubTabState(next);
    syncUrlSubTab(next === "tree" ? null : next);
  };

  // Unified Tree Stage Controls
  const [projectionSource, setProjectionSource] = useState<"natal" | "tarot">("natal");
  const [renderMode, setRenderMode] = useState<"2d" | "3d">("2d");
  const [flowMode, setFlowMode] = useState<TreeFlowOverlayMode>("core_paths");
  const [colorScale, setColorScale] = useState<ColorScaleKey>("queen");
  const [qliphothMode, setQliphothMode] = useState(false);
  const [pathLabelMode, setPathLabelMode] = useState<KabbalahPathLabelMode>("tarot");
  const [latestTarot, setLatestTarot] = useState<TarotSpreadResult | null>(null);

  useEffect(() => {
    const history = readStorage<TarotSpreadResult[]>(STORAGE_KEYS.TAROT_HISTORY, []);
    if (Array.isArray(history) && history.length > 0 && history[0]?.cards?.length) {
      setLatestTarot(history[0]);
      if (typeof window !== "undefined") {
        const sub = new URLSearchParams(window.location.search).get("sub");
        if (sub === "interactive_tree" || sub === "tarot") {
          setProjectionSource("tarot");
        }
      }
    }
  }, []);

  const natalProfile = useMemo(() => buildNatalKabbalahProfile(analysis), [analysis]);
  const natalCards = useMemo(() => buildNatalProjectionCards(analysis), [analysis]);

  const activeProjectionCards: DrawnTarotCard[] =
    projectionSource === "tarot" && latestTarot?.cards?.length
      ? latestTarot.cards
      : natalCards;

  const spreadReport = useMemo(
    () => analyzeKabbalahSpread(activeProjectionCards),
    [activeProjectionCards]
  );

  // Unified Interactive Selection (synced across 2D SVG, 3D WebGL & 10-Sephiroth Matrix)
  const [selectedSephirahId, setSelectedSephirahId] = useState<SephirahId | null>(
    () => natalProfile.dominantSephirah.sephirah.id
  );
  const [selectedPath, setSelectedPath] = useState<KabbalahPathDef | null>(null);

  useEffect(() => {
    setSelectedSephirahId(natalProfile.dominantSephirah.sephirah.id);
    setSelectedPath(null);
  }, [natalProfile.dominantSephirah.sephirah.id]);

  const handleSelectSephirah = (id: SephirahId) => {
    setSelectedSephirahId(id);
    setSelectedPath(null);
  };

  const handleSelectPath = (path: KabbalahPathDef) => {
    setSelectedPath(path);
    setSelectedSephirahId(null);
  };

  const handleSelectPathByNumber = (pathNum: number) => {
    const p = PATH_BY_NUMBER[pathNum];
    if (p) handleSelectPath(p);
  };

  const selectedActivation = useMemo(() => {
    if (!selectedSephirahId) return null;
    return natalProfile.activations.find((a) => a.sephirah.id === selectedSephirahId) || null;
  }, [natalProfile.activations, selectedSephirahId]);

  const selectedSephirahNode = selectedSephirahId ? SEPHIROTH_MAP[selectedSephirahId] : null;
  const selectedPlain = selectedSephirahId ? SEPHIROTH_PLAIN_DECODER[selectedSephirahId] : null;
  const selectedQliphoth = selectedSephirahId ? lookupQliphothBySephirah(selectedSephirahId) : undefined;

  // Liber 777 & Gematria Lab State (Tab 2)
  const [libFilter, setLibFilter] = useState<"spheres" | "paths" | "worlds" | "classics">("spheres");
  const [libQuery, setLibQuery] = useState("");
  const cleanEnglishName = (englishName || "").trim();
  const [gematriaInput, setGematriaInput] = useState(() => cleanEnglishName || "אהבה");
  useEffect(() => {
    if (cleanEnglishName) setGematriaInput(cleanEnglishName);
  }, [cleanEnglishName]);

  const gematriaResult = useMemo(() => calculateHebrewGematria(gematriaInput), [gematriaInput]);
  const multiGematria = useMemo(() => calculateMultiGematria(gematriaInput || "GENSHU"), [gematriaInput]);
  const gematriaResonances = useMemo(
    () => (gematriaResult.standard > 0 ? findGematriaResonances(gematriaResult.standard) : []),
    [gematriaResult.standard]
  );

  const handleOpenGematriaWithText = (text: string) => {
    setGematriaInput(text);
    setSubTab("liber777");
  };

  const filteredSpheres = useMemo(() => {
    const q = libQuery.trim().toLowerCase();
    if (!q) return SEPHIROTH_NODES;
    return SEPHIROTH_NODES.filter((s) =>
      `${s.zhName} ${s.name} ${s.hebrew} ${s.planetOrElement} ${s.archangel} ${s.divineName} ${s.virtue} ${s.vice}`
        .toLowerCase()
        .includes(q)
    );
  }, [libQuery]);

  const filteredPaths = useMemo(() => {
    const q = libQuery.trim().toLowerCase();
    if (!q) return KABBALAH_22_PATHS;
    return KABBALAH_22_PATHS.filter((p) =>
      `${p.pathNumber} ${p.letterName} ${p.hebrewLetter} ${p.tarotZhName} ${p.tarotName} ${p.astroAttribution} ${p.keyPhrase}`
        .toLowerCase()
        .includes(q)
    );
  }, [libQuery]);

  const activeScaleMeta = COLOR_SCALES_META.find((m) => m.key === colorScale) ?? COLOR_SCALES_META[0];

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Unified Song-Edition Studio Masthead (卷十・卡巴拉樹) */}
      <section className="relative antique-frame archival-corner-frame rounded-xl p-4 sm:p-6 space-y-4 overflow-hidden">
        <div className="song-hero-glaze" aria-hidden="true" />
        <CelestialArchivalBackdrop align="right" motif="celestial" />
        <div
          className="hidden sm:flex items-center justify-center absolute top-5 right-5 pointer-events-none select-none song-folio-watermark"
          aria-hidden="true"
        >
          <BrandEmblem size={42} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/35" />
        </div>
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/75 sm:pr-12">
          <div className="space-y-1.5 min-w-0">
            <SongFolioRunningLine label="卷十・卡巴拉樹" />
            <h2 className="folio-title">
              {userName} 的卡巴拉生命之樹 × Liber 777 四界光譜
            </h2>
            <p className="folio-subtitle">
              一座星圖整合本命星盤與塔羅牌陣投影，支援 2D 典籍星圖與 3D 星際光柱無縫切換，依《Liber 777》四色階與盧里亞器皿修復即時解碼。
            </p>
          </div>
          <InfoExplainer
            compact
            label="卡巴拉要訣"
            title="如何運用這座整合式卡巴拉生命之樹？"
            summary="上方可直接切換「本命星盤／最近塔羅牌陣」、「2D／3D 視圖」與「Liber 777 四色階」；點擊星圖上的任一質點或路徑，右側解碼卡會立即同步顯示白話解析與四界對應。"
            details={[
              "本命星盤模式：以行星廟旺、相位活躍度與靈魂／流年路徑繪製你的十質點顯化度。",
              "塔羅牌陣模式：自動讀取最近一次偉特塔羅抽牌結果，呈現該牌陣點亮的質點、路徑與數秘共振。",
            ]}
          />
        </div>

        {/* 4 Clickable Telemetry KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSubTab("tree");
              setProjectionSource("natal");
              handleSelectSephirah(natalProfile.dominantSephirah.sephirah.id);
            }}
            className="text-left surface-elevated card-interactive rounded-xl p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] space-y-1 cursor-pointer animate-scroll-reveal stagger-1"
          >
            <div className="text-xs font-mono text-[var(--text-muted)]">本命主導質點</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {natalProfile.dominantSephirah.sephirah.number}. {natalProfile.dominantSephirah.sephirah.zhName}
            </div>
            <div className="text-[11.5px] tone-brand font-semibold truncate">
              {natalProfile.dominantSephirah.plainRole.split("（")[0]} · {natalProfile.dominantSephirah.activationScore} 分
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubTab("tree");
              setProjectionSource("natal");
              handleSelectPath(natalProfile.soulPath);
            }}
            className="text-left surface-elevated card-interactive rounded-xl p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] space-y-1 cursor-pointer animate-scroll-reveal stagger-2"
          >
            <div className="text-xs font-mono text-[var(--text-muted)]">本命靈魂路徑</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              第 {natalProfile.soulPath.pathNumber} 路徑 · {natalProfile.soulPath.tarotZhName}
            </div>
            <div className="text-[length:var(--type-meta)] tone-gold font-semibold">
              {natalProfile.soulPath.hebrewLetter} {natalProfile.soulPath.letterName}（數秘 {natalProfile.soulPath.gematria}）
            </div>
          </button>

          <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 animate-scroll-reveal stagger-3">
            <div className="text-xs font-mono text-[var(--text-muted)]">主導支柱 × 四界</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {natalProfile.dominantPillar.labelZh.split("（")[0]}
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
              {natalProfile.dominantWorld.labelZh.split("（")[0]}（{natalProfile.dominantWorld.pct}%）
            </div>
          </div>

          <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 animate-scroll-reveal stagger-4">
            <div className="text-xs font-mono text-[var(--text-muted)]">五重聖面原型</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {natalProfile.partzuf.nameZh.split("（")[0]}
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              {natalProfile.partzuf.nameEn}
            </div>
          </div>
        </div>

        {/* Clean Zero-Hidden 3-Tab Switcher (All 3 Views Always Visible) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 p-1 rounded-lg segmented-track gap-1 w-full">
          {(
            [
              ["tree", "生命之樹主星圖（2D／3D）", Sparkles],
              ["liber777", "Liber 777 原典 × 希伯來數秘", BookOpen],
              ["guide", "新手入門・白話導覽", GraduationCap],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSubTab(key)}
              className={`min-h-[40px] px-3 py-2 rounded-md text-xs sm:text-[13px] font-semibold flex items-center justify-center gap-1.5 touch-manipulation cursor-pointer transition-colors text-center ${
                subTab === key
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* TAB 1: UNIFIED TREE OF LIFE STAGE (Single 2D/3D × Natal/Tarot Stage + Live Inspector) */}
      {subTab === "tree" && (
        <div className="space-y-5 animate-tab-enter">
          {/* 30-Second Quick Orientation Bar */}
          <div className="reading-well rounded-xl px-4 py-2.5 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--text-secondary)]">
              <span className="font-serif-editorial font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 tone-gold shrink-0" />
                讀圖口訣：
              </span>
              <span>由上而下＝願景落地（四界色帶）</span>
              <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
              <span>右柱油門 · 左柱煞車 · 中柱平衡</span>
            </div>
            <button
              type="button"
              onClick={() => setSubTab("guide")}
              className="font-semibold tone-brand hover:underline cursor-pointer shrink-0"
            >
              看完整新手白話入門 →
            </button>
          </div>

          {/* 12-COLUMN UNIFIED HERO: Left = Unified 2D/3D Tree, Right = Live Inspector & Tikkun */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* LEFT: Single Unified Tree of Life Stage */}
            <div className="lg:col-span-6 surface-card rounded-xl border border-[var(--border-subtle)] overflow-hidden flex flex-col">
              {/* Row 1: Projection Source (Natal vs Latest Tarot) + Render Mode (2D vs 3D) */}
              <div className="px-3.5 py-2.5 border-b border-[var(--border-subtle)]/75 bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5">
                  <button
                    type="button"
                    onClick={() => setProjectionSource("natal")}
                    className={`px-2.5 py-1 rounded-md text-[length:var(--type-meta)] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                      projectionSource === "natal"
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>本命星盤</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectionSource("tarot")}
                    disabled={!latestTarot}
                    className={`px-2.5 py-1 rounded-md text-[length:var(--type-meta)] font-semibold flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-45 ${
                      projectionSource === "tarot"
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>{latestTarot ? `塔羅牌陣 (${latestTarot.cards.length}張)` : "尚無塔羅紀錄"}</span>
                  </button>
                </div>

                <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5">
                  <button
                    type="button"
                    onClick={() => setRenderMode("2d")}
                    className={`px-2.5 py-1 rounded-md text-[length:var(--type-meta)] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                      renderMode === "2d"
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Grid className="w-3 h-3" />
                    <span>2D 典籍</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenderMode("3d")}
                    className={`px-2.5 py-1 rounded-md text-[length:var(--type-meta)] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                      renderMode === "3d"
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Box className="w-3 h-3" />
                    <span>3D 光柱</span>
                  </button>
                </div>
              </div>

              {/* Row 2: Classical Flow Overlay + Qliphoth Shadow Toggle + Authentic Liber 777 Four Color Scale Switcher */}
              <div className="px-3.5 py-2 border-b border-[var(--border-subtle)]/65 bg-[var(--bg-card-elevated)]/65 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="inline-flex items-center gap-1 flex-wrap">
                  {(
                    [
                      ["core_paths", "核心路徑", Compass],
                      ["lightning", "閃電降世", Zap],
                      ["serpent", "智慧歸返", Flame],
                    ] as const
                  ).map(([m, lbl, Icon]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFlowMode(m)}
                      className={`min-h-[40px] px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                        flowMode === m
                          ? "pill-brand"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{lbl}</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setQliphothMode((v) => !v)}
                    className={`min-h-[40px] px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                      qliphothMode
                        ? "pill-gold"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {qliphothMode ? "陰影殼覺察：開" : "陰影殼覺察"}
                  </button>
                </div>

                <div className="inline-flex items-center gap-1 flex-wrap">
                  <Palette className="w-3 h-3 tone-gold shrink-0" />
                  {(
                    [
                      ["king", "原型 King"],
                      ["queen", "創造 Queen"],
                      ["emperor", "形成 Emperor"],
                      ["empress", "物質 Empress"],
                    ] as const
                  ).map(([scale, lbl]) => (
                    <button
                      key={scale}
                      type="button"
                      onClick={() => setColorScale(scale)}
                      className={`min-h-[40px] px-2 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                        colorScale === scale
                          ? "pill-gold"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                {renderMode === "3d" && (
                  <div className="w-full pt-1.5 border-t border-[var(--border-subtle)]/50 flex flex-wrap items-center gap-1.5">
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">3D 路徑標籤：</span>
                    {(
                      [
                        ["tarot", "塔羅大牌"],
                        ["path", "路徑編號"],
                        ["letter", "希伯來字母"],
                        ["clean", "純淨光柱"],
                      ] as const
                    ).map(([modeKey, lbl]) => (
                      <button
                        key={modeKey}
                        type="button"
                        onClick={() => setPathLabelMode(modeKey)}
                        className={`min-h-[40px] px-2.5 py-1 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer ${
                          pathLabelMode === modeKey
                            ? "pill-brand"
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Active 2D or 3D Stage */}
              {renderMode === "2d" ? (
                <NatalKabbalahTreeSvg
                  mode={projectionSource}
                  profile={natalProfile}
                  spreadReport={spreadReport}
                  colorScale={colorScale}
                  flowMode={flowMode}
                  selectedSephirahId={selectedSephirahId}
                  selectedPathNumber={selectedPath?.pathNumber ?? null}
                  onSelectSephirah={handleSelectSephirah}
                  onSelectPath={handleSelectPath}
                />
              ) : (
                <PanelErrorBoundary panelName="3D 卡巴拉生命之樹">
                  <KabbalahTree3DCanvas
                    report={spreadReport}
                    flowMode={flowMode === "serpent" ? "serpent" : "lightning"}
                    colorScale={colorScale}
                    showThreeVeils
                    qliphothMode={qliphothMode}
                    pathLabelMode={pathLabelMode}
                    selectedSphereId={selectedSephirahId}
                    selectedPathNumber={selectedPath?.pathNumber ?? null}
                    onSelectSphere={handleSelectSephirah}
                    onSelectPath={handleSelectPathByNumber}
                    onFallbackTo2D={() => setRenderMode("2d")}
                  />
                </PanelErrorBoundary>
              )}

              {/* Stage Legend & Current Color Scale Caption */}
              <div className="px-3.5 py-2.5 border-t border-[var(--border-subtle)]/75 bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)] text-[var(--text-muted)]">
                <span>
                  目前色階：<strong className="text-[var(--text-main)]">{activeScaleMeta.zhLabel}</strong>（{activeScaleMeta.worldLabel}）
                </span>
                {onJumpTarot && (
                  <button
                    type="button"
                    onClick={onJumpTarot}
                    className="font-semibold tone-brand hover:underline cursor-pointer"
                  >
                    前往偉特塔羅抽新牌陣 →
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT: Live Synchronized Node/Path Inspector + Tikkun / Tarot Spread Diagnosis */}
            <div className="lg:col-span-6 space-y-4">
              {selectedPath ? (
                <section
                  key={`path-${selectedPath.pathNumber}`}
                  className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3 animate-tab-enter"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/75">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-9 h-9 rounded-lg border border-[var(--border-strong)] flex items-center justify-center font-serif-editorial text-lg font-bold"
                        style={{
                          backgroundColor: selectedPath.fourScales[colorScale]?.hex || selectedPath.kingScaleHex,
                          color: "#ffffff",
                        }}
                      >
                        {selectedPath.hebrewLetter}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                            第 {selectedPath.pathNumber} 路徑 · {selectedPath.tarotZhName}
                          </h3>
                          {selectedPath.pathNumber === natalProfile.soulPath.pathNumber && (
                            <span className="pill-gold text-xs">本命靈魂路徑</span>
                          )}
                          {selectedPath.pathNumber === natalProfile.yearPath.pathNumber && (
                            <span className="pill-brand text-xs">今年流年路徑</span>
                          )}
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                          {selectedPath.letterName}（數值 {selectedPath.gematria}）· 連結{" "}
                          {SEPHIROTH_MAP[selectedPath.from]?.zhName} ↔ {SEPHIROTH_MAP[selectedPath.to]?.zhName} ·{" "}
                          {selectedPath.astroAttribution}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectSephirah(natalProfile.dominantSephirah.sephirah.id)}
                      className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      返回主導質點
                    </button>
                  </div>

                  <div className="reading-well rounded-xl p-3.5 space-y-2 text-[13px] leading-[1.82] text-[var(--text-secondary)]">
                    <p>
                      <strong className="text-[var(--text-main)]">路徑白話啟示：</strong>
                      {selectedPath.keyPhrase}
                    </p>
                    <p>
                      <strong className="text-[var(--text-main)]">盧里亞修復（Tikkun）：</strong>
                      {selectedPath.lurianicTikkun}
                    </p>
                    <p className="text-xs tone-brand font-medium pt-1 border-t border-[var(--border-subtle)]/65">
                      日常心法：「{selectedPath.affirmation}」
                    </p>
                    {(() => {
                      const view = buildKabbalahPathClassicalView(selectedPath.pathNumber);
                      return view ? (
                        <MobileDisclosureSection title="《創造之書》字母路徑" badge={view.citation}>
                          <ClassicalProseBlock {...view} />
                        </MobileDisclosureSection>
                      ) : null;
                    })()}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    <span className="tag-neutral px-2 py-0.5 rounded">智慧稱號：{selectedPath.wisdomTitle}</span>
                    <span className="tag-neutral px-2 py-0.5 rounded">寶石：{selectedPath.preciousStone}</span>
                    <span className="tag-neutral px-2 py-0.5 rounded">薰香：{selectedPath.perfume}</span>
                  </div>
                </section>
              ) : selectedSephirahNode ? (
                <section
                  key={`seph-${selectedSephirahNode.id}-${projectionSource}`}
                  className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3 animate-tab-enter"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/75">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm border border-[var(--border-strong)] shrink-0"
                        style={{
                          backgroundColor: selectedSephirahNode.fourScales[colorScale].hex,
                          color: ["#FFFFFF", "#F8FAFC", "#FACC15", "#FDE047", "#EAB308", "#FDE68A", "#FEF08A"].includes(
                            selectedSephirahNode.fourScales[colorScale].hex.toUpperCase()
                          )
                            ? "#1E293B"
                            : "#FFFFFF",
                        }}
                      >
                        {selectedSephirahNode.isHidden ? "✦" : selectedSephirahNode.number}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                            {selectedSephirahNode.zhName} · {selectedSephirahNode.name}（{selectedSephirahNode.hebrew}）
                          </h3>
                          {selectedActivation && (
                            <span
                              className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                                selectedActivation.statusTag === "核心顯化"
                                  ? "pill-brand"
                                  : selectedActivation.statusTag === "穩定支撐"
                                  ? "pill-gold"
                                  : "tag-neutral"
                              }`}
                            >
                              {selectedActivation.statusTag} {selectedActivation.activationScore}
                            </span>
                          )}
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                          {selectedActivation
                            ? `${selectedActivation.planetLabel} · ${selectedActivation.planetSign}${selectedActivation.planetHouse ? `・第${selectedActivation.planetHouse}宮` : "・原局原型"} · ${selectedActivation.dignityLabel}${selectedActivation.aspectCount > 0 ? `・${selectedActivation.aspectCount} 組相位` : ""}`
                            : `${selectedSephirahNode.planetOrElement} · ${selectedSephirahNode.pillarLabel}`}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSelectPath(natalProfile.soulPath)}
                        className="px-2.5 py-1 rounded-md btn-secondary text-[length:var(--type-meta)] font-semibold cursor-pointer"
                      >
                        靈魂路徑
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectPath(natalProfile.yearPath)}
                        className="px-2.5 py-1 rounded-md btn-secondary text-[length:var(--type-meta)] font-semibold cursor-pointer"
                      >
                        流年路徑
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const view = buildKabbalahSephirahClassicalView(
                      selectedSephirahNode.id,
                      selectedSephirahNode.number,
                    );
                    return view ? (
                      <MobileDisclosureSection title="《創造之書》× 阿格里帕質點對應" badge={view.citation}>
                        <ClassicalProseBlock {...view} />
                      </MobileDisclosureSection>
                    ) : null;
                  })()}

                  {/* Plain-Language Life Role Callout */}
                  {selectedPlain && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] text-xs">
                      <span>
                        <strong className="tone-gold">白話生活角色：</strong>
                        <span className="font-semibold text-[var(--text-main)]">{selectedPlain.plainRole}</span>
                      </span>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{selectedPlain.lifeDomain}</span>
                    </div>
                  )}

                  {/* Tarot Hit Callout when in Tarot Projection mode */}
                  {projectionSource === "tarot" &&
                    (spreadReport.sphereCardMap[selectedSephirahNode.id]?.length ?? 0) > 0 && (
                      <div className="px-3 py-2 rounded-lg bg-[var(--accent-gold-bg)] border border-[var(--accent-gold)]/35 text-xs text-[var(--text-main)]">
                        <strong className="tone-gold">本組塔羅命中此質點：</strong>
                        {spreadReport.sphereCardMap[selectedSephirahNode.id]?.join("、")}
                      </div>
                    )}

                  {/* Animated Activation Score Bar */}
                  {selectedActivation && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                        <span className="text-[var(--text-muted)]">本命質點顯化度（廟旺尊貴 × 相位 × 路徑）</span>
                        <span className="font-mono font-bold tone-brand">{selectedActivation.activationScore} / 100</span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent-brand)] animate-bar-reveal"
                          style={{ width: `${selectedActivation.activationScore}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="reading-well rounded-xl p-3.5 space-y-2 text-[13px] leading-[1.82] text-[var(--text-secondary)]">
                    <p className="text-[var(--text-main)] font-medium">
                      {selectedActivation ? selectedActivation.natalInsight : selectedSephirahNode.essence}
                    </p>
                    {selectedPlain && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                        <div>
                          <span className="tone-jade font-semibold">平衡時：</span>
                          {selectedPlain.balancedSign}
                        </div>
                        <div>
                          <span className="tone-cinnabar font-semibold">失衡訊號：</span>
                          {selectedPlain.imbalancedSign}
                        </div>
                      </div>
                    )}
                    {selectedPlain && (
                      <p className="text-xs tone-brand font-medium pt-1.5 border-t border-[var(--border-subtle)]/65">
                        自我提問：「{selectedPlain.oneLineQuestion}」
                      </p>
                    )}
                    {qliphothMode && selectedQliphoth && (
                      <div className="mt-2 pt-2.5 border-t border-[var(--accent-gold)]/35 space-y-1.5 text-xs">
                        <div className="font-bold tone-gold">
                          陰影殼層覺察：{selectedQliphoth.qliphahZh}（{selectedQliphoth.qliphahName}）
                        </div>
                        <p className="text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-main)]">失衡慣性：</strong>
                          {selectedQliphoth.shadowPattern}
                        </p>
                        <p className="text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-main)]">日常觸發：</strong>
                          {selectedQliphoth.dailyTrigger}
                        </p>
                        <p className="tone-brand font-medium">
                          修復落地：{selectedQliphoth.tikkunGrounding}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Liber 777 Four Color Scales (Interactive click switches Tree scale!) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[length:var(--type-meta)]">
                    {(
                      [
                        ["king", "原型 King", selectedSephirahNode.fourScales.king],
                        ["queen", "創造 Queen", selectedSephirahNode.fourScales.queen],
                        ["emperor", "形成 Emperor", selectedSephirahNode.fourScales.emperor],
                        ["empress", "物質 Empress", selectedSephirahNode.fourScales.empress],
                      ] as const
                    ).map(([scKey, label, sw]) => (
                      <button
                        key={scKey}
                        type="button"
                        onClick={() => setColorScale(scKey)}
                        className={`text-left surface-elevated rounded-lg px-2.5 py-2 border flex items-center gap-2 min-w-0 cursor-pointer transition-colors ${
                          colorScale === scKey
                            ? "border-[var(--accent-gold)]"
                            : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[var(--border-strong)] shrink-0"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="min-w-0">
                          <div className="text-[11.5px] font-mono text-[var(--text-muted)] truncate">{label}</div>
                          <div className="font-semibold text-[var(--text-main)] truncate">{sw.label}</div>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    <span>數秘：{selectedSephirahNode.hebrewGematria}</span>
                    <span>·</span>
                    <span>神名：{selectedSephirahNode.divineName}</span>
                    <span>·</span>
                    <span>大天使：{selectedSephirahNode.archangel}</span>
                    <span>·</span>
                    <span>塔羅：{selectedSephirahNode.tarotGroup}</span>
                  </div>
                </section>
              ) : null}

              {/* Context-Aware Diagnosis Card: Natal Lurianic Tikkun OR Live Tarot Spread Kabbalah Decode */}
              {projectionSource === "tarot" && latestTarot ? (
                <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                      <Wand2 className="w-4 h-4 tone-gold" />
                      塔羅牌陣投影解碼（{latestTarot.cards.length} 張牌）
                    </h3>
                    <span className="pill-gold text-xs">
                      {spreadReport.dominantWorld.zhName} · {spreadReport.flowRoute.label}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    提問：「{latestTarot.question}」
                  </p>
                  <div className="reading-well rounded-xl p-3.5 space-y-2 text-[13px] leading-[1.82] text-[var(--text-secondary)]">
                    <p>
                      <strong className="text-[var(--text-main)]">三柱與能量流向：</strong>
                      {spreadReport.dominantPillarVerdict}；{spreadReport.flowRoute.summary}
                    </p>
                    <p>
                      <strong className="text-[var(--text-main)]">
                        盧里亞階段（{spreadReport.lurianic.phaseTitle}）：
                      </strong>
                      {spreadReport.lurianic.actionGuide}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[length:var(--type-meta)]">
                    {spreadReport.activePaths.map((pNum) => {
                      const pDef = PATH_BY_NUMBER[pNum];
                      return pDef ? (
                        <button
                          key={pNum}
                          type="button"
                          onClick={() => handleSelectPath(pDef)}
                          className="pill-gold text-xs cursor-pointer hover:opacity-85"
                        >
                          路徑 {pNum}・{pDef.hebrewLetter} {pDef.tarotZhName}
                        </button>
                      ) : null;
                    })}
                  </div>
                </section>
              ) : (
                <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 tone-brand" />
                      盧里亞器皿修復（Tikkun）：{natalProfile.tikkunTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleSelectSephirah(natalProfile.quietestSephirah.sephirah.id)}
                      className="pill-gold text-xs cursor-pointer hover:opacity-85 transition-opacity"
                    >
                      點看修復焦點：{natalProfile.quietestSephirah.sephirah.zhName}
                    </button>
                  </div>
                  <div className="reading-well rounded-xl p-3.5 space-y-2 text-[13px] leading-[1.82] text-[var(--text-secondary)]">
                    <p>{natalProfile.tikkunDiagnosis}</p>
                    <p className="text-[var(--text-main)] font-medium">{natalProfile.tikkunPractice}</p>
                    <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]/70">
                      {natalProfile.eastWestBridgeNote}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {natalProfile.contemplationSteps.map((step, idx) => (
                      <div
                        key={step.stage}
                        className={`surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 animate-scroll-reveal stagger-${idx + 1}`}
                      >
                        <div className="text-xs font-mono font-semibold tone-gold">{step.stage}</div>
                        <div className="text-xs font-semibold text-[var(--text-main)]">{step.sephirahLabel}</div>
                        <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">{step.prompt}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Three Pillars + Four Worlds Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                <Layers className="w-4 h-4 tone-brand" />
                三柱能量平衡（Three Pillars）
              </h3>
              <div className="space-y-3">
                {natalProfile.pillars.map((pil, idx) => (
                  <div key={pil.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[var(--text-main)]">{pil.labelZh}</span>
                      <span className="font-mono font-bold tone-brand">{pil.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-[var(--accent-brand)] animate-bar-reveal stagger-${idx + 1}`}
                        style={{ width: `${Math.min(100, Math.max(8, pil.pct))}%` }}
                      />
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{pil.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                <Compass className="w-4 h-4 tone-gold" />
                卡巴拉四界顯化分布（Four Worlds）
              </h3>
              <div className="space-y-3">
                {natalProfile.worlds.map((w, idx) => (
                  <div key={w.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[var(--text-main)]">
                        {w.labelZh} · <span className="text-[var(--text-muted)] font-normal">{w.elementZh}</span>
                      </span>
                      <span className="font-mono font-bold tone-gold">{w.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-[var(--accent-gold)] animate-bar-reveal stagger-${idx + 1}`}
                        style={{ width: `${Math.min(100, Math.max(8, w.pct))}%` }}
                      />
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{w.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 10 Sephiroth Interactive Matrix */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div>
              <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                十質點本命行星活躍矩陣（天文星曆 × Liber 777）
              </h3>
              <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                點選任一質點卡片，立即同步聚焦上方生命之樹並檢視該質點四色階與白話解說。
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {natalProfile.activations.map((act) => {
                const isFocused = selectedSephirahId === act.sephirah.id;
                const swHex = act.sephirah.fourScales[colorScale].hex;
                return (
                  <button
                    key={act.sephirah.id}
                    type="button"
                    onClick={() => handleSelectSephirah(act.sephirah.id)}
                    className={`text-left surface-elevated card-interactive rounded-xl p-3.5 border space-y-2 cursor-pointer ${
                      isFocused
                        ? "border-[var(--accent-brand)] palace-active-glow"
                        : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-6 h-6 rounded-md flex items-center justify-center text-[length:var(--type-meta)] font-mono font-semibold shrink-0 border border-[var(--border-strong)]"
                          style={{
                            backgroundColor: swHex,
                            color: ["#FFFFFF", "#F8FAFC", "#FACC15", "#FDE047", "#EAB308", "#FDE68A", "#FEF08A"].includes(
                              swHex.toUpperCase()
                            )
                              ? "#1E293B"
                              : "#FFFFFF",
                          }}
                        >
                          {act.sephirah.number}
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] truncate">
                            {act.sephirah.zhName} · {act.plainRole.split("（")[0]}
                          </div>
                          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                            {act.sephirah.hebrew} · {act.planetLabel}（{act.planetSign}
                            {act.planetHouse ? `・第${act.planetHouse}宮` : ""} · {act.dignityLabel}）
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-md shrink-0 ${
                          act.statusTag === "核心顯化"
                            ? "pill-brand"
                            : act.statusTag === "穩定支撐"
                            ? "pill-gold"
                            : "tag-neutral"
                        }`}
                      >
                        {act.statusTag} {act.activationScore}
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                      {act.natalInsight}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          <KabbalahShem72Card
            sunLongitude={analysis.natalChart.planets.find((p) => p.key === "sun")?.longitude ?? 0}
            defaultName={englishName || userName}
            onFocusSephirah={(id) => {
              handleSelectSephirah(id);
              scrollPageToTop();
            }}
            onOpenGematria={handleOpenGematriaWithText}
          />
        </div>
      )}

      {/* TAB 2: LIBER 777 REFERENCE EXPLORER & UNIFIED COMPUTATIONAL GEMATRIA LAB */}
      {subTab === "liber777" && (
        <div className="space-y-5 animate-tab-enter">
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                  <Hash className="w-4 h-4 tone-gold" />
                  希伯來數秘與拉馬克換字工坊（Gematria × Milui × Atbash × Albam）
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  整合《石榴園》第三十門古典字母運算與多制共振：支援希伯來文、英文轉寫（如 YHVH、Ahavah、Oneg、Elohim）、中文姓名或純數字。
                </p>
              </div>
              {gematriaResult.wasTransliterated && gematriaResult.hebrewOnly && (
                <span className="pill-brand text-[length:var(--type-meta)]">
                  已自動轉譯希伯來文：{gematriaResult.hebrewOnly}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={gematriaInput}
                onChange={(e) => setGematriaInput(e.target.value)}
                placeholder="輸入希伯來文、英文轉寫（如 YHVH、Ahavah、Oneg）、中文或數字"
                className="mingli-field flex-1 min-w-[220px] text-base sm:text-sm"
              />
              <div className="flex flex-wrap gap-1.5">
                {SACRED_GEMATRIA_LEXICON.slice(0, 8).map((preset) => (
                  <button
                    key={preset.hebrew}
                    type="button"
                    onClick={() => setGematriaInput(preset.hebrew)}
                    className="min-h-[40px] px-2.5 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer"
                  >
                    {preset.hebrew} · {preset.zhName}
                  </button>
                ))}
              </div>
            </div>

            {gematriaResult.standard > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">標準制 Hechrechi</div>
                  <div className="font-mono font-bold text-xl tone-brand mt-0.5">{gematriaResult.standard}</div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">尾字大數 Gadol</div>
                  <div className="font-mono font-bold text-xl text-[var(--text-main)] mt-0.5">{gematriaResult.gadol}</div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">全拼展開 Milui</div>
                  <div className="font-mono font-bold text-xl tone-gold mt-0.5">{gematriaResult.milui || "—"}</div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">約減 Katan / 根數</div>
                  <div className="font-mono font-bold text-xl tone-jade mt-0.5">
                    {gematriaResult.katan} / {gematriaResult.digitalRoot}
                  </div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">鏡像換字 Atbash</div>
                  <div className="font-serif-editorial font-bold text-base text-[var(--text-main)] mt-1">
                    {gematriaResult.atbash || "—"}（{gematriaResult.atbashStandard}）
                  </div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">對折換字 Albam</div>
                  <div className="font-serif-editorial font-bold text-base text-[var(--text-main)] mt-1">
                    {gematriaResult.albam || "—"}（{gematriaResult.albamStandard}）
                  </div>
                </div>
              </div>
            )}

            {/* Multi-System Tree of Life & Major Arcana Resonance Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">畢氏縮減靈數 · 序數總值</div>
                <div className="font-mono font-bold text-sm tone-gold mt-0.5">
                  靈數 {multiGematria.pythagoreanReduced}（{multiGematria.hebrewStandard > 0 ? `希伯來 ${multiGematria.hebrewStandard}` : `序數 ${multiGematria.englishOrdinal}`}）
                </div>
              </div>
              <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">共振生命之樹質點</div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] mt-0.5">
                  {multiGematria.sephirahName}
                </div>
              </div>
              <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">共振塔羅大阿爾克那</div>
                <div className="font-serif-editorial font-bold text-sm tone-brand mt-0.5">
                  {multiGematria.majorArcanaIndex}. {multiGematria.majorArcanaName}
                </div>
              </div>
            </div>

            {/* Sefer Yetzirah Activated Letter-to-Path Graph */}
            {gematriaResult.activatedPaths.length > 0 && (
              <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
                <div className="text-xs font-semibold text-[var(--text-main)]">
                  《創造之書》字母路徑點亮圖譜（點擊可直接回星圖查看該路徑）：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {gematriaResult.activatedPaths.map((pNum) => {
                    const pDef = PATH_BY_NUMBER[pNum];
                    return pDef ? (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => {
                          handleSelectPath(pDef);
                          setSubTab("tree");
                        }}
                        className="min-h-[40px] px-2.5 py-1 rounded-md pill-gold text-xs font-semibold cursor-pointer hover:opacity-85"
                      >
                        路徑 {pNum}・{pDef.hebrewLetter} {pDef.tarotZhName}
                      </button>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {gematriaResonances.length > 0 && (
              <div className="reading-well rounded-xl p-3.5 space-y-2">
                <div className="text-xs font-semibold tone-brand">
                  ✦ 命中神聖詞庫同值共振（42 條校驗典籍 · 數值 {gematriaResult.standard}）：
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {gematriaResonances.map((r) => (
                    <div key={r.hebrew} className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                      <strong className="text-[var(--text-main)]">
                        {r.hebrew}（{r.transliteration} · {r.zhName}）
                      </strong>
                      ：{r.meaning}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  《Liber 777》十質點・二十二路徑・四界與深層原典檢索表
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  整合黃金黎明、拉馬克《石榴園》字母四法、《光輝之書／光明之書》與十質點陰影覺察對照。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex flex-wrap p-1 rounded-lg segmented-track gap-1">
                  {(
                    [
                      ["spheres", "十質點＋Da'at"],
                      ["paths", "22 路徑×大牌"],
                      ["worlds", "四界×盧里亞"],
                      ["classics", "字法×光輝×陰影"],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setLibFilter(k)}
                      className={`min-h-[40px] px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        libFilter === k ? "btn-imperial" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                {(libFilter === "spheres" || libFilter === "paths") && (
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={libQuery}
                      onChange={(e) => setLibQuery(e.target.value)}
                      placeholder="篩選質點、行星或塔羅..."
                      className="mingli-field pl-8 py-1.5 text-base sm:text-xs w-52"
                    />
                  </div>
                )}
              </div>
            </div>

            {libFilter === "spheres" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredSpheres.map((s) => (
                  <div
                    key={s.id}
                    className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full border border-[var(--border-strong)] shrink-0"
                          style={{ backgroundColor: s.fourScales[colorScale].hex }}
                        />
                        {s.isHidden ? "✦" : `${s.number}.`} {s.zhName} · {s.name}（{s.hebrew} · {s.hebrewGematria}）
                      </span>
                      <span className="tag-neutral text-xs px-2 py-0.5 rounded">{s.planetOrElement}</span>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      神名：{s.divineName} ｜ 大天使：{s.archangel} ｜ 塔羅：{s.tarotGroup}
                    </div>
                    <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{s.essence}</p>
                    <div className="text-[length:var(--type-meta)] pt-1 border-t border-[var(--border-subtle)]/65 flex flex-wrap gap-2">
                      <span className="tone-jade font-semibold">美德：{s.virtue}</span>
                      <span>·</span>
                      <span className="tone-cinnabar font-semibold">陰影：{s.vice}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {libFilter === "paths" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredPaths.map((p) => (
                  <div
                    key={p.pathNumber}
                    className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        路徑 {p.pathNumber} · {p.hebrewLetter} {p.letterName}（{p.gematria}）
                      </span>
                      <span className="pill-gold text-xs">{p.tarotZhName}</span>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      連結：{SEPHIROTH_MAP[p.from]?.zhName} ↔ {SEPHIROTH_MAP[p.to]?.zhName} ｜ 占星：{p.astroAttribution}（{p.letterType}）
                    </div>
                    <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{p.keyPhrase}</p>
                  </div>
                ))}
              </div>
            )}

            {libFilter === "worlds" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FOUR_WORLDS.map((w) => (
                    <div
                      key={w.key}
                      className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5"
                    >
                      <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {w.zhName} · {w.name}（{w.hebrewLetter}）
                      </div>
                      <div className="text-[length:var(--type-meta)] tone-gold font-semibold">
                        元素：{w.element} ｜ 塔羅牌組：{w.suitLabel} ｜ 應用視角：{w.practicalLens}
                      </div>
                      <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{w.meaning}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {LURIANIC_CORE_CONCEPTS.map((c) => (
                    <div key={c.key} className="reading-well rounded-xl p-3.5 space-y-1">
                      <div className="font-serif-editorial font-semibold text-xs sm:text-sm text-[var(--text-main)]">
                        {c.zhTitle} · {c.hebrew}（{c.term}）
                      </div>
                      <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{c.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {libFilter === "classics" && (
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    拉馬克《石榴園》第三十門字母四法 × PaRDeS 四層解讀
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {RAMAK_LETTER_OPERATIONS_8_DB.map((m) => (
                      <div key={m.ruleId} className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                            {m.zhTitle}
                          </span>
                          <span className="pill-gold text-[length:var(--type-meta)]">{m.hebrew}</span>
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{m.citation}</div>
                        <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{m.plainExplanation}</p>
                        <p className="text-[length:var(--type-meta)] tone-brand font-medium pt-1 border-t border-[var(--border-subtle)]/65">
                          典例：{m.classicalExample}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    《光輝之書 Zohar》《光明之書 Bahir》《生命之樹》原典十二則
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {ZOHAR_BAHIR_CANON_12_DB.map((z) => (
                      <div key={z.ruleId} className="reading-well rounded-xl p-3.5 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                            {z.title}
                          </span>
                          <span className="tag-neutral text-[length:var(--type-meta)] px-2 py-0.5 rounded">{z.book}</span>
                        </div>
                        <p className="text-[12px] italic text-[var(--text-muted)]">「{z.classicalQuote}」</p>
                        <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{z.plainInterpretation}</p>
                        <p className="text-[length:var(--type-meta)] tone-brand font-medium">日常實踐：{z.modernPractice}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    十質點陰影殼層覺察與修復對照（Qliphoth → Tikkun）
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {QLIPHOTH_SHADOW_10_DB.map((qItem) => (
                      <button
                        key={qItem.ruleId}
                        type="button"
                        onClick={() => {
                          setQliphothMode(true);
                          handleSelectSephirah(qItem.sephirahId);
                          setSubTab("tree");
                        }}
                        className="text-left surface-elevated card-interactive rounded-xl p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] space-y-1.5 text-xs cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                            {qItem.sephirahZh} · {qItem.qliphahZh}
                          </span>
                          <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">{qItem.qliphahName}</span>
                        </div>
                        <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{qItem.shadowPattern}</p>
                        <p className="text-[length:var(--type-meta)] tone-brand font-medium">修復落地：{qItem.tikkunGrounding}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: BEGINNER PLAIN-LANGUAGE GUIDE & 10-SEPHIROTH LIFE DECODER */}
      {subTab === "guide" && (
        <div className="space-y-5 animate-tab-enter">
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/75">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 tone-brand" />
                  卡巴拉生命之樹・新手白話入門 {KABBALAH_BEGINNER_CHAPTERS.length} 堂課
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  不用背希伯來字母，用現代生活比喻一次弄懂生命之樹、猶太原典與黃金黎明塔羅對照。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubTab("tree")}
                className="px-3 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer"
              >
                回到生命之樹主星圖 →
              </button>
            </div>

            <div className="space-y-3.5">
              {KABBALAH_BEGINNER_CHAPTERS.map((ch, idx) => (
                <article
                  key={ch.id}
                  className={`surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5 animate-scroll-reveal stagger-${Math.min(4, idx + 1)}`}
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-xs font-semibold tone-gold">{ch.order}</span>
                    <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
                      {ch.title}
                    </h4>
                  </div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">{ch.subtitle}</p>
                  <div className="reading-well rounded-lg px-3.5 py-2.5 text-[12.5px] leading-[1.78] text-[var(--text-main)]">
                    <strong className="tone-gold">生活比喻：</strong>
                    {ch.metaphor}
                  </div>
                  <div className="space-y-1.5 text-[13px] leading-[1.82] text-[var(--text-secondary)]">
                    {ch.body.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                  <div className="text-xs font-semibold tone-brand pt-1.5 border-t border-[var(--border-subtle)]/65">
                    ✦ 一句話重點：{ch.takeaway}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div>
              <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                十質點＋隱秘知識（Da&apos;ath）白話生活翻譯卡
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                點擊任一卡片即可直接跳回「生命之樹主星圖」聚焦該質點並查看你的星盤分數。
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SEPHIROTH_NODES.map((node) => {
                const dec = SEPHIROTH_PLAIN_DECODER[node.id];
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      handleSelectSephirah(node.id);
                      setSubTab("tree");
                    }}
                    className="text-left surface-elevated card-interactive rounded-xl p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] space-y-2 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full border border-[var(--border-strong)] shrink-0"
                          style={{ backgroundColor: node.fourScales[colorScale].hex }}
                        />
                        {node.isHidden ? "✦" : `${node.number}.`} {node.zhName}（{node.name}）
                      </span>
                      <span className="pill-gold text-xs">{dec.plainRole.split("（")[0]}</span>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      掌管領域：{dec.lifeDomain} · 數秘 {node.hebrewGematria}
                    </div>
                    <div className="text-[12px] leading-[1.75] text-[var(--text-secondary)] space-y-1">
                      <p>
                        <strong className="tone-jade">平衡表現：</strong>
                        {dec.balancedSign}
                      </p>
                      <p>
                        <strong className="tone-cinnabar">失衡紅燈：</strong>
                        {dec.imbalancedSign}
                      </p>
                    </div>
                    <div className="text-[length:var(--type-meta)] tone-brand font-medium pt-1 border-t border-[var(--border-subtle)]/65">
                      提問：「{dec.oneLineQuestion}」
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              典籍依據與排盤說明
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {KABBALAH_METHODOLOGY_NOTES.map((m) => (
                <div key={m.title} className="reading-well rounded-xl p-3.5 space-y-1">
                  <div className="text-xs font-semibold text-[var(--text-main)]">{m.title}</div>
                  <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">{m.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
