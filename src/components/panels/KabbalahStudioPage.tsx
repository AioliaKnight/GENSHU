"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { readUrlSubTab, scrollPageToTop, syncUrlSubTab } from "@/lib/urlSync";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";
import type { DrawnTarotCard, TarotSpreadResult, UnifiedAnalysisResponse } from "@/lib/types";
import {
  buildNatalKabbalahProfile,
  buildNatalProjectionCards,
} from "@/lib/engines/natalKabbalahEngine";
import {
  FOUR_WORLDS,
  KABBALAH_22_PATHS,
  LURIANIC_CORE_CONCEPTS,
  SEPHIROTH_MAP,
  SEPHIROTH_NODES,
  type KabbalahPathDef,
  type SephirahId,
} from "@/lib/data/kabbalahTreeDB";
import {
  KABBALAH_BEGINNER_CHAPTERS,
  KABBALAH_METHODOLOGY_NOTES,
  SEPHIROTH_PLAIN_DECODER,
} from "@/lib/data/kabbalahPlainGuideDB";
import {
  calculateHebrewGematria,
  findGematriaResonances,
  SACRED_GEMATRIA_LEXICON,
} from "@/lib/engines/kabbalahGematriaEngine";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { NatalKabbalahTreeSvg } from "@/components/panels/NatalKabbalahTreeSvg";
import {
  BookOpen,
  Compass,
  GraduationCap,
  Hash,
  Layers,
  Search,
  Sparkles,
  Wand2,
} from "lucide-react";

const KabbalahTreeVisualizer = dynamic(
  () => import("@/components/panels/KabbalahTreeVisualizer").then((m) => m.KabbalahTreeVisualizer),
  {
    ssr: false,
    loading: () => (
      <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-muted)]">
        正在載入卡巴拉生命之樹互動 3D／2D 星圖...
      </div>
    ),
  }
);

type KabbalahSubTab = "natal_tree" | "interactive_tree" | "beginner_guide" | "liber777_gematria";

interface KabbalahStudioPageProps {
  analysis: UnifiedAnalysisResponse;
  userName?: string;
  onJumpTarot?: () => void;
}

/**
 * Standalone Kabbalah Tree of Life Studio (?tab=kabbalah)
 * Displays the interactive CIS-native Natal Tree of Life directly on the landing view,
 * paired with a live Sephirah/Path inspector, beginner plain-language guide,
 * 3D/Tarot projection switcher, Liber 777 browser & Hebrew Gematria lab.
 */
export function KabbalahStudioPage({
  analysis,
  userName = "緣主",
  onJumpTarot,
}: KabbalahStudioPageProps) {
  const [subTab, setSubTabState] = useState<KabbalahSubTab>(() =>
    readUrlSubTab(
      ["natal_tree", "interactive_tree", "beginner_guide", "liber777_gematria"] as const,
      "natal_tree"
    )
  );
  const setSubTab = (next: KabbalahSubTab) => {
    if (next !== subTab) {
      scrollPageToTop();
    }
    setSubTabState(next);
    syncUrlSubTab(next === "natal_tree" ? null : next);
  };

  // Load latest drawn Tarot spread from localStorage so users can project it directly on the Tree!
  const [latestTarot, setLatestTarot] = useState<TarotSpreadResult | null>(null);
  const [projectionSource, setProjectionSource] = useState<"natal" | "latest_tarot">("natal");

  useEffect(() => {
    const history = readStorage<TarotSpreadResult[]>(STORAGE_KEYS.TAROT_HISTORY, []);
    if (Array.isArray(history) && history.length > 0 && history[0]?.cards?.length) {
      setLatestTarot(history[0]);
      if (typeof window !== "undefined") {
        const sub = new URLSearchParams(window.location.search).get("sub");
        if (sub === "interactive_tree") {
          setProjectionSource("latest_tarot");
        }
      }
    }
  }, []);

  const natalProfile = useMemo(() => buildNatalKabbalahProfile(analysis), [analysis]);
  const natalCards = useMemo(() => buildNatalProjectionCards(analysis), [analysis]);

  // Interactive selection state for the landing Natal Tree of Life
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

  const selectedActivation = useMemo(() => {
    if (!selectedSephirahId) return null;
    return natalProfile.activations.find((a) => a.sephirah.id === selectedSephirahId) || null;
  }, [natalProfile.activations, selectedSephirahId]);

  const selectedSephirahNode = selectedSephirahId ? SEPHIROTH_MAP[selectedSephirahId] : null;
  const selectedPlain = selectedSephirahId ? SEPHIROTH_PLAIN_DECODER[selectedSephirahId] : null;

  const activeProjectionCards: DrawnTarotCard[] =
    projectionSource === "latest_tarot" && latestTarot?.cards?.length
      ? latestTarot.cards
      : natalCards;

  // Liber 777 browser & Gematria state
  const [libFilter, setLibFilter] = useState<"spheres" | "paths" | "worlds">("spheres");
  const [libQuery, setLibQuery] = useState("");
  const [gematriaInput, setGematriaInput] = useState("אהבה");

  const gematriaResult = useMemo(() => calculateHebrewGematria(gematriaInput), [gematriaInput]);
  const gematriaResonances = useMemo(
    () => (gematriaResult.standard > 0 ? findGematriaResonances(gematriaResult.standard) : []),
    [gematriaResult.standard]
  );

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

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Studio Masthead Card */}
      <section className="antique-frame archival-corner-frame rounded-xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/75">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="editorial-eyebrow">03 · ETZ CHAIM · KABBALAH TREE OF LIFE</span>
              <span className="tag-neutral font-serif-editorial text-[10.5px] tracking-[0.14em] px-2 py-0.5 rounded">
                卡巴拉生命之樹・獨立工坊
              </span>
            </div>
            <h2 className="font-serif-editorial font-bold text-lg sm:text-xl text-[var(--text-main)]">
              {userName} 的本命生命之樹 × Liber 777 原典對照
            </h2>
            <p className="text-[12.5px] sm:text-[13px] leading-[1.82] text-[var(--text-secondary)]">
              結合猶太原典《創造之書》十質點結構、黃金黎明《Liber 777》星曆映射與盧里亞「器皿修復（Tikkun）」哲學——點擊下方星圖任一質點或路徑，即可看懂白話解說。
            </p>
          </div>
          <InfoExplainer
            compact
            label="卡巴拉要訣"
            title="卡巴拉生命之樹（Etz Chaim）與塔羅占卜如何結合？"
            summary="生命之樹由 10 個質點（Sephiroth）與 22 條路徑構成：把「想法變成現實」拆成十個能量站，小牌 1–10 對應十質點，22 張大牌對應連接質點的 22 條轉換路徑。"
            details={[
              "本命模式：首頁直接呈現你的本命生命之樹互動星圖，依出生星盤行星廟旺、相位活躍度與靈魂／流年路徑計算十質點顯化度。",
              "新手友善：第一次接觸可先點上方「新手入門・白話導覽」分頁，用 3 分鐘看懂三柱、四世界與十質點生活角色。",
            ]}
          />
        </div>

        {/* 4 Key Telemetry KPIs with Staggered Reveal */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSubTab("natal_tree");
              handleSelectSephirah(natalProfile.dominantSephirah.sephirah.id);
            }}
            className="text-left surface-elevated card-interactive rounded-xl p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] space-y-1 cursor-pointer animate-scroll-reveal stagger-1"
          >
            <div className="text-[10.5px] font-mono text-[var(--text-muted)]">本命主導質點</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {natalProfile.dominantSephirah.sephirah.number}. {natalProfile.dominantSephirah.sephirah.zhName}
            </div>
            <div className="text-[11px] tone-brand font-semibold truncate">
              {natalProfile.dominantSephirah.plainRole.split("（")[0]} · {natalProfile.dominantSephirah.activationScore} 分
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubTab("natal_tree");
              handleSelectPath(natalProfile.soulPath);
            }}
            className="text-left surface-elevated card-interactive rounded-xl p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] space-y-1 cursor-pointer animate-scroll-reveal stagger-2"
          >
            <div className="text-[10.5px] font-mono text-[var(--text-muted)]">本命靈魂路徑</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              第 {natalProfile.soulPath.pathNumber} 路徑 · {natalProfile.soulPath.tarotZhName}
            </div>
            <div className="text-[11px] tone-gold font-semibold">
              {natalProfile.soulPath.hebrewLetter} {natalProfile.soulPath.letterName}（數秘 {natalProfile.soulPath.gematria}）
            </div>
          </button>

          <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 animate-scroll-reveal stagger-3">
            <div className="text-[10.5px] font-mono text-[var(--text-muted)]">主導支柱 × 界域</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {natalProfile.dominantPillar.labelZh.split("（")[0]}
            </div>
            <div className="text-[11px] text-[var(--text-secondary)]">
              {natalProfile.dominantWorld.labelZh.split("（")[0]}（{natalProfile.dominantWorld.pct}%）
            </div>
          </div>

          <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 animate-scroll-reveal stagger-4">
            <div className="text-[10.5px] font-mono text-[var(--text-muted)]">五重聖面原型</div>
            <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              {natalProfile.partzuf.nameZh.split("（")[0]}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              {natalProfile.partzuf.nameEn}
            </div>
          </div>
        </div>

        {/* Clean 4-SubTab Switcher */}
        <div className="inline-flex flex-wrap p-1 rounded-lg segmented-track gap-1 w-full sm:w-auto">
          {(
            [
              ["natal_tree", "本命生命之樹", Sparkles],
              ["beginner_guide", "新手入門・白話導覽", GraduationCap],
              ["interactive_tree", "3D 星圖 × 塔羅投影", Compass],
              ["liber777_gematria", "Liber 777 × 希伯來數秘", BookOpen],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSubTab(key)}
              className={`flex-1 sm:flex-none px-3 py-2 rounded-md text-xs sm:text-[13px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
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

      {/* SUB-TAB 1: Natal Kabbalah Tree of Life Hero + Live Inspector + Tikkun */}
      {subTab === "natal_tree" && (
        <div className="space-y-5 animate-tab-enter">
          {/* Quick 30-Second Beginner Strip */}
          <div className="reading-well rounded-xl px-4 py-3 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--text-secondary)]">
              <span className="font-serif-editorial font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 tone-gold shrink-0" />
                30 秒讀懂星圖：
              </span>
              <span>越上方越偏「願景靈感」、越下方越偏「現實落地」</span>
              <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
              <span>右柱＝油門擴張 · 左柱＝煞車結構 · 中柱＝平衡核心</span>
            </div>
            <button
              type="button"
              onClick={() => setSubTab("beginner_guide")}
              className="font-semibold tone-brand hover:underline cursor-pointer shrink-0"
            >
              閱讀完整卡巴拉白話入門 →
            </button>
          </div>

          {/* HERO 2-COLUMN STAGE: Left = Interactive Natal Tree of Life, Right = Live Inspector & Tikkun */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-5">
              <NatalKabbalahTreeSvg
                profile={natalProfile}
                selectedSephirahId={selectedSephirahId}
                selectedPathNumber={selectedPath?.pathNumber ?? null}
                onSelectSephirah={handleSelectSephirah}
                onSelectPath={handleSelectPath}
                onOpen3D={() => setSubTab("interactive_tree")}
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              {/* Live Selected Sephirah or Path Inspector */}
              {selectedPath ? (
                <section
                  key={`path-${selectedPath.pathNumber}`}
                  className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3 animate-tab-enter"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/75">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-lg surface-elevated border border-[var(--accent-gold)]/50 flex items-center justify-center font-serif-editorial text-lg font-bold tone-gold">
                        {selectedPath.hebrewLetter}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                            第 {selectedPath.pathNumber} 路徑 · {selectedPath.tarotZhName}
                          </h3>
                          {selectedPath.pathNumber === natalProfile.soulPath.pathNumber && (
                            <span className="pill-gold text-[10.5px]">本命靈魂路徑</span>
                          )}
                          {selectedPath.pathNumber === natalProfile.yearPath.pathNumber && (
                            <span className="pill-brand text-[10.5px]">今年流年路徑</span>
                          )}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {selectedPath.letterName}（數值 {selectedPath.gematria}）· 連結{" "}
                          {SEPHIROTH_MAP[selectedPath.from]?.zhName} ↔ {SEPHIROTH_MAP[selectedPath.to]?.zhName} ·{" "}
                          {selectedPath.astroAttribution}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectSephirah(natalProfile.dominantSephirah.sephirah.id)}
                      className="text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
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
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                    <span className="tag-neutral px-2 py-0.5 rounded">智慧稱號：{selectedPath.wisdomTitle}</span>
                    <span className="tag-neutral px-2 py-0.5 rounded">寶石：{selectedPath.preciousStone}</span>
                    <span className="tag-neutral px-2 py-0.5 rounded">薰香：{selectedPath.perfume}</span>
                  </div>
                </section>
              ) : selectedSephirahNode ? (
                <section
                  key={`seph-${selectedSephirahNode.id}`}
                  className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3 animate-tab-enter"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/75">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center font-mono font-bold text-sm border border-[var(--border-strong)] shrink-0"
                        style={{
                          backgroundColor: selectedSephirahNode.fourScales.queen.hex,
                          color: ["#FFFFFF", "#F8FAFC", "#FACC15", "#FDE047", "#EAB308"].includes(
                            selectedSephirahNode.fourScales.queen.hex.toUpperCase()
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
                              className={`text-[10.5px] font-bold px-2 py-0.5 rounded-md ${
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
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {selectedActivation
                            ? `${selectedActivation.planetLabel} · ${selectedActivation.planetSign}${selectedActivation.planetHouse ? `・第${selectedActivation.planetHouse}宮` : "・原局原型"} · ${selectedActivation.dignityLabel}${selectedActivation.aspectCount > 0 ? `・${selectedActivation.aspectCount} 組本命相位` : ""}`
                            : `${selectedSephirahNode.planetOrElement} · ${selectedSephirahNode.pillarLabel}`}
                        </div>
                      </div>
                    </div>

                    {/* Quick Jump to Soul / Year Path */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSelectPath(natalProfile.soulPath)}
                        className="px-2.5 py-1 rounded-md btn-secondary text-[11px] font-semibold cursor-pointer"
                      >
                        靈魂路徑
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectPath(natalProfile.yearPath)}
                        className="px-2.5 py-1 rounded-md btn-secondary text-[11px] font-semibold cursor-pointer"
                      >
                        流年路徑
                      </button>
                    </div>
                  </div>

                  {/* Plain-Language Life Role Callout */}
                  {selectedPlain && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] text-xs">
                      <span>
                        <strong className="tone-gold">白話生活角色：</strong>
                        <span className="font-semibold text-[var(--text-main)]">{selectedPlain.plainRole}</span>
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{selectedPlain.lifeDomain}</span>
                    </div>
                  )}

                  {/* Animated Activation Score Bar */}
                  {selectedActivation && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--text-muted)]">
                          本命質點顯化度（廟旺尊貴 × 相位活躍 × 路徑加成）
                        </span>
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
                  </div>

                  {/* Liber 777 Four Color Scales & Correspondences */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    {(
                      [
                        ["原型界 King", selectedSephirahNode.fourScales.king],
                        ["創造界 Queen", selectedSephirahNode.fourScales.queen],
                        ["形成界 Emperor", selectedSephirahNode.fourScales.emperor],
                        ["物質界 Empress", selectedSephirahNode.fourScales.empress],
                      ] as const
                    ).map(([label, sw]) => (
                      <div
                        key={label}
                        className="surface-elevated rounded-lg px-2.5 py-2 border border-[var(--border-subtle)] flex items-center gap-2 min-w-0"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[var(--border-strong)] shrink-0"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="min-w-0">
                          <div className="text-[9.5px] font-mono text-[var(--text-muted)] truncate">{label}</div>
                          <div className="font-semibold text-[var(--text-main)] truncate">{sw.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--text-muted)]">
                    <span>數秘：{selectedSephirahNode.hebrewGematria}</span>
                    <span>·</span>
                    <span>神名：{selectedSephirahNode.divineName}</span>
                    <span>·</span>
                    <span>大天使：{selectedSephirahNode.archangel}</span>
                    <span>·</span>
                    <span>塔羅：{selectedSephirahNode.tarotGroup}</span>
                    <span>·</span>
                    <span>易經互參：{selectedSephirahNode.ichingBridge}</span>
                  </div>
                </section>
              ) : null}

              {/* Lurianic Tikkun & 3-Step Contemplation Card */}
              <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 tone-brand" />
                    盧里亞器皿修復（Tikkun）：{natalProfile.tikkunTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleSelectSephirah(natalProfile.quietestSephirah.sephirah.id)}
                    className="pill-gold text-[10.5px] cursor-pointer hover:opacity-85 transition-opacity"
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

                {/* 3-Step Etz Chaim Contemplation Path */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {natalProfile.contemplationSteps.map((step, idx) => (
                    <div
                      key={step.stage}
                      className={`surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 animate-scroll-reveal stagger-${idx + 1}`}
                    >
                      <div className="text-[10.5px] font-mono font-bold tone-gold">{step.stage}</div>
                      <div className="text-xs font-bold text-[var(--text-main)]">{step.sephirahLabel}</div>
                      <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">{step.prompt}</p>
                    </div>
                  ))}
                </div>
              </section>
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
                    <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{pil.summary}</p>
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
                    <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{w.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 10 Sephiroth Natal Planetary Activation Matrix */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  十質點本命行星活躍矩陣（NASA 星曆 × Liber 777）
                </h3>
                <p className="text-[11.5px] text-[var(--text-muted)]">
                  點選任一質點卡片，即可同步標亮上方本命生命之樹與白話生活解析。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubTab("interactive_tree")}
                className="px-3 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer"
              >
                切換 3D 星圖與塔羅投影 →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {natalProfile.activations.map((act) => {
                const isFocused = selectedSephirahId === act.sephirah.id;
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
                          className="w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-bold shrink-0 border border-[var(--border-strong)]"
                          style={{
                            backgroundColor: act.sephirah.fourScales.queen.hex,
                            color: ["#FFFFFF", "#F8FAFC", "#FACC15", "#FDE047"].includes(
                              act.sephirah.fourScales.queen.hex.toUpperCase()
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
                          <div className="text-[11px] text-[var(--text-muted)]">
                            {act.sephirah.hebrew} · {act.planetLabel}（{act.planetSign}
                            {act.planetHouse ? `・第${act.planetHouse}宮` : ""} · {act.dignityLabel}）
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-[10.5px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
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
                    <div className="flex flex-wrap gap-1.5 text-[10.5px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]/65">
                      <span>數秘：{act.sephirah.hebrewGematria}</span>
                      <span>·</span>
                      <span>神名：{act.sephirah.divineName}</span>
                      <span>·</span>
                      <span>塔羅：{act.sephirah.tarotGroup}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: Beginner Plain-Language Guide & 10-Sephiroth Life Decoder */}
      {subTab === "beginner_guide" && (
        <div className="space-y-5 animate-tab-enter">
          {/* 5 Plain-Language Chapters */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/75">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 tone-brand" />
                  卡巴拉生命之樹・新手白話入門五堂課
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  不用背希伯來字母，用現代生活比喻一次弄懂生命之樹、猶太原典與黃金黎明塔羅對照。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubTab("natal_tree")}
                className="px-3 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer"
              >
                回到我的本命生命之樹 →
              </button>
            </div>

            <div className="space-y-3.5">
              {KABBALAH_BEGINNER_CHAPTERS.map((ch, idx) => (
                <article
                  key={ch.id}
                  className={`surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5 animate-scroll-reveal stagger-${Math.min(4, idx + 1)}`}
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-xs font-bold tone-gold">{ch.order}</span>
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

          {/* 10 Sephiroth + Da'ath Plain-Language Life Translation Cards */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div>
              <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                十質點＋隱秘知識（Da&apos;ath）白話生活翻譯卡
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                點擊任一卡片即可直接跳回「本命生命之樹」查看該質點在你的星盤位置與分數。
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
                      setSubTab("natal_tree");
                    }}
                    className="text-left surface-elevated card-interactive rounded-xl p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] space-y-2 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {node.isHidden ? "✦" : `${node.number}.`} {node.zhName}（{node.name}）
                      </span>
                      <span className="pill-gold text-[10.5px]">{dec.plainRole.split("（")[0]}</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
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
                    <div className="text-[11.5px] tone-brand font-medium pt-1 border-t border-[var(--border-subtle)]/65">
                      提問：「{dec.oneLineQuestion}」
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Methodology & Classical Verification Transparency */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              演算法與典籍校驗透明說明（Verifiable Kabbalah Engine）
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {KABBALAH_METHODOLOGY_NOTES.map((m) => (
                <div key={m.title} className="reading-well rounded-xl p-3.5 space-y-1">
                  <div className="text-xs font-bold text-[var(--text-main)]">{m.title}</div>
                  <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">{m.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 3: Interactive 3D / 2D Tree of Life with Live Tarot Spread Projection */}
      {subTab === "interactive_tree" && (
        <div className="space-y-4 animate-tab-enter">
          <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 tone-brand" />
                生命之樹投影資料來源
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
                {projectionSource === "latest_tarot" && latestTarot
                  ? `目前投影你最近一次塔羅占卜「${latestTarot.question.slice(0, 28)}${latestTarot.question.length > 28 ? "…" : ""}」（${latestTarot.cards.length} 張牌）`
                  : "目前投影你的本命靈魂路徑、流年路徑與主導質點"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setProjectionSource("natal")}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  projectionSource === "natal" ? "btn-imperial" : "btn-secondary"
                }`}
              >
                本命星盤投影
              </button>
              <button
                type="button"
                onClick={() => setProjectionSource("latest_tarot")}
                disabled={!latestTarot}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors disabled:opacity-45 ${
                  projectionSource === "latest_tarot" ? "btn-imperial" : "btn-secondary"
                }`}
              >
                {latestTarot ? `最近塔羅牌陣（${latestTarot.cards.length}張）` : "尚無塔羅抽牌紀錄"}
              </button>
              {onJumpTarot && (
                <button
                  type="button"
                  onClick={onJumpTarot}
                  className="px-3 py-1.5 rounded-md surface-elevated border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-brand)] cursor-pointer transition-colors"
                >
                  前往偉特塔羅抽新牌陣 →
                </button>
              )}
            </div>
          </div>

          <KabbalahTreeVisualizer cards={activeProjectionCards} />
        </div>
      )}

      {/* SUB-TAB 4: Liber 777 Reference Browser & Hebrew Gematria Lab */}
      {subTab === "liber777_gematria" && (
        <div className="space-y-5 animate-tab-enter">
          {/* Interactive Hebrew / English Gematria & Atbash Calculator */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] flex items-center gap-2">
                  <Hash className="w-4 h-4 tone-gold" />
                  希伯來數秘術與阿特巴希密文工坊（Gematria × Atbash）
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  支援輸入希伯來文原詞、英文轉寫（如 Ahavah、Echad、YHVH、Tiphareth、Kabbalah）或純數字（如 137、496），即時演算四制數秘與神聖詞庫共振。
                </p>
              </div>
              {gematriaResult.wasTransliterated && gematriaResult.hebrewOnly && (
                <span className="pill-brand text-[11px]">
                  已自動轉譯希伯來文：{gematriaResult.hebrewOnly}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={gematriaInput}
                onChange={(e) => setGematriaInput(e.target.value)}
                placeholder="輸入希伯來文、英文轉寫（如 Ahavah、YHVH、Tiphareth）或數字"
                className="mingli-field flex-1 min-w-[220px]"
              />
              <div className="flex flex-wrap gap-1.5">
                {SACRED_GEMATRIA_LEXICON.slice(0, 6).map((preset) => (
                  <button
                    key={preset.hebrew}
                    type="button"
                    onClick={() => setGematriaInput(preset.hebrew)}
                    className="px-2.5 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer"
                  >
                    {preset.hebrew} · {preset.zhName}
                  </button>
                ))}
              </div>
            </div>

            {gematriaResult.standard > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">標準數值（Hechrechi）</div>
                  <div className="font-mono font-bold text-xl tone-brand mt-0.5">{gematriaResult.standard}</div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">約減值（Katan / 根數）</div>
                  <div className="font-mono font-bold text-xl tone-gold mt-0.5">
                    {gematriaResult.katan} / {gematriaResult.digitalRoot}
                  </div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">序數值（Siduri）</div>
                  <div className="font-mono font-bold text-xl text-[var(--text-main)] mt-0.5">{gematriaResult.siduri}</div>
                </div>
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">阿特巴希密文（Atbash）</div>
                  <div className="font-serif-editorial font-bold text-lg text-[var(--text-main)] mt-0.5">
                    {gematriaResult.atbash || "—"}（{gematriaResult.atbashStandard}）
                  </div>
                </div>
              </div>
            )}

            {gematriaResonances.length > 0 && (
              <div className="reading-well rounded-xl p-3.5 space-y-2">
                <div className="text-xs font-bold tone-brand">
                  ✦ 命中神聖詞庫同值共振（數值 {gematriaResult.standard}）：
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {gematriaResonances.map((r) => (
                    <div key={r.hebrew} className="text-xs text-[var(--text-secondary)] leading-relaxed">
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

          {/* Liber 777 Reference Explorer */}
          <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  《Liber 777》十質點・二十二路徑・四界原典檢索表
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  整合黃金黎明與猶太盧里亞傳統對應（神名、大天使、行星／星座、四色階與塔羅牌對照）。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex p-1 rounded-lg segmented-track gap-1">
                  {(
                    [
                      ["spheres", "十質點＋Da'at"],
                      ["paths", "22 路徑×大牌"],
                      ["worlds", "四界×盧里亞概念"],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setLibFilter(k)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                        libFilter === k ? "btn-imperial" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
                {libFilter !== "worlds" && (
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={libQuery}
                      onChange={(e) => setLibQuery(e.target.value)}
                      placeholder="篩選質點、行星或塔羅..."
                      className="mingli-field pl-8 py-1.5 text-xs w-48"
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
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {s.isHidden ? "✦" : `${s.number}.`} {s.zhName} · {s.name}（{s.hebrew} · {s.hebrewGematria}）
                      </span>
                      <span className="tag-neutral text-[10.5px] px-2 py-0.5 rounded">{s.planetOrElement}</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      神名：{s.divineName} ｜ 大天使：{s.archangel} ｜ 塔羅：{s.tarotGroup}
                    </div>
                    <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{s.essence}</p>
                    <div className="text-[11px] pt-1 border-t border-[var(--border-subtle)]/65 flex flex-wrap gap-2">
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
                      <span className="pill-gold text-[10.5px]">{p.tarotZhName}</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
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
                      <div className="text-[11px] tone-gold font-semibold">
                        元素：{w.element} ｜ 塔羅牌組：{w.suitLabel} ｜ 應用視角：{w.practicalLens}
                      </div>
                      <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{w.meaning}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {LURIANIC_CORE_CONCEPTS.map((c) => (
                    <div
                      key={c.key}
                      className="reading-well rounded-xl p-3.5 space-y-1"
                    >
                      <div className="font-serif-editorial font-bold text-xs sm:text-sm text-[var(--text-main)]">
                        {c.zhTitle} · {c.hebrew}（{c.term}）
                      </div>
                      <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">{c.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
