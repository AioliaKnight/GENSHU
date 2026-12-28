"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  CalendarClock,
  Compass,
  LayoutGrid,
  ListFilter,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import type { BaziResult, ElementName } from "@/lib/types";
import {
  BAZI_SHENSHA_56_DB,
  composeShenShaContextualReading,
  detectAnnualDynamicShenSha,
  getShenShaPillarGuidance,
  lookupBaziShenShaCanon,
  type BaziShenShaCanonEntry,
  type ShenShaDomain,
} from "@/lib/data/baziShenShaCanonDB";

interface GroupedChartShenSha {
  name: string;
  pillars: string[];
  meanings: { pillar: string; meaning: string }[];
  canon: BaziShenShaCanonEntry | null;
}

type ExplorerViewMode = "matrix" | "domain" | "canon56";

const DOMAIN_FILTERS: Array<{ key: "all" | ShenShaDomain; label: string }> = [
  { key: "all", label: "全部" },
  { key: "貴人福德", label: "貴人福德" },
  { key: "文昌才權", label: "文昌才權" },
  { key: "桃花人緣", label: "桃花人緣" },
  { key: "煞星警醒", label: "煞星警醒" },
];

const PILLAR_META: Record<string, { short: string; role: string }> = {
  年柱: { short: "年", role: "早年・長輩根基" },
  月柱: { short: "月", role: "青年・事業主軸" },
  日柱: { short: "日", role: "核心・自身伴侶" },
  時柱: { short: "時", role: "晚運・作品傳承" },
};

const GAN_10 = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const ZHI_12 = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const ZHI_ELEMENT_MAP: Record<string, ElementName> = {
  寅: "木", 卯: "木",
  巳: "火", 午: "火",
  辰: "土", 戌: "土", 丑: "土", 未: "土",
  申: "金", 酉: "金",
  亥: "水", 子: "水",
};

function getYearGanZhi(year: number): { ganZhi: string; zhi: string } {
  const gan = GAN_10[((year - 4) % 10 + 10) % 10];
  const zhi = ZHI_12[((year - 4) % 12 + 12) % 12];
  return { ganZhi: `${gan}${zhi}`, zhi };
}

function getCategoryPill(category?: string): string {
  if (category === "吉神") return "pill-jade";
  if (category === "煞星磨練") return "pill-cinnabar";
  return "pill-indigo";
}

function getCategoryDot(category?: string): string {
  if (category === "吉神") return "bg-[var(--accent-jade)]";
  if (category === "煞星磨練") return "bg-[var(--accent-cinnabar)]";
  return "bg-[var(--accent-cyan)]";
}

function getCategorySortRank(category?: string): number {
  if (category === "吉神") return 0;
  if (category === "中性動能") return 1;
  return 2;
}

function shortPillar(pillar: string): string {
  return pillar.replace(/柱$/, "");
}

const TOTAL_SHENSHA_COUNT = Object.keys(BAZI_SHENSHA_56_DB).length;

export function BaziShenShaExplorer({
  shenSha,
  xiYong,
  jiShen,
  pillars,
  dayMasterStrength,
  targetYear,
}: {
  shenSha: BaziResult["shenSha"];
  xiYong: ElementName[];
  jiShen: ElementName[];
  pillars?: BaziResult["pillars"];
  dayMasterStrength?: string;
  targetYear?: number;
}) {
  const [viewMode, setViewMode] = useState<ExplorerViewMode>(
    pillars && pillars.length === 4 ? "matrix" : "domain"
  );
  const [domainFilter, setDomainFilter] = useState<"all" | ShenShaDomain>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedPillarLabel, setFocusedPillarLabel] = useState<string | null>(null);

  const pillarElementByLabel = useMemo(() => {
    const map: Record<string, ElementName> = {};
    if (pillars) {
      for (const p of pillars) {
        if (ZHI_ELEMENT_MAP[p.zhi]) map[p.label] = ZHI_ELEMENT_MAP[p.zhi];
      }
    }
    return map;
  }, [pillars]);

  const activeTargetYear = targetYear || new Date().getFullYear();
  const annualInfo = useMemo(() => getYearGanZhi(activeTargetYear), [activeTargetYear]);

  const annualDynamicHits = useMemo(() => {
    if (!pillars || pillars.length < 3) return [];
    return detectAnnualDynamicShenSha({
      yearZhi: pillars[0].zhi,
      dayGan: pillars[2].gan,
      dayZhi: pillars[2].zhi,
      targetYearZhi: annualInfo.zhi,
    });
  }, [pillars, annualInfo.zhi]);

  const groupedHits = useMemo<GroupedChartShenSha[]>(() => {
    const map = new Map<string, GroupedChartShenSha>();
    for (const item of shenSha) {
      const existing = map.get(item.name);
      if (existing) {
        if (!existing.pillars.includes(item.pillar)) existing.pillars.push(item.pillar);
        existing.meanings.push({ pillar: item.pillar, meaning: item.meaning });
      } else {
        map.set(item.name, {
          name: item.name,
          pillars: [item.pillar],
          meanings: [{ pillar: item.pillar, meaning: item.meaning }],
          canon: lookupBaziShenShaCanon(item.name),
        });
      }
    }
    return Array.from(map.values()).sort(
      (a, b) => getCategorySortRank(a.canon?.category) - getCategorySortRank(b.canon?.category)
    );
  }, [shenSha]);

  const hitByName = useMemo(() => {
    const m = new Map<string, GroupedChartShenSha>();
    for (const g of groupedHits) m.set(g.name, g);
    return m;
  }, [groupedHits]);

  const categorySummary = useMemo(() => {
    let auspicious = 0;
    let neutral = 0;
    let caution = 0;
    for (const item of shenSha) {
      const cat = lookupBaziShenShaCanon(item.name)?.category;
      if (cat === "吉神") auspicious += 1;
      else if (cat === "煞星磨練") caution += 1;
      else neutral += 1;
    }
    return { auspicious, neutral, caution };
  }, [shenSha]);

  const domainCounts = useMemo(() => {
    const counts: Record<ShenShaDomain, number> = {
      貴人福德: 0,
      文昌才權: 0,
      桃花人緣: 0,
      煞星警醒: 0,
    };
    for (const g of groupedHits) {
      const d = g.canon?.domain || "貴人福德";
      counts[d] += 1;
    }
    return counts;
  }, [groupedHits]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesQueryAndDomain = (name: string, canon: BaziShenShaCanonEntry | null) => {
    if (domainFilter !== "all" && canon?.domain !== domainFilter) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      name,
      ...(canon?.aliases || []),
      canon?.domain || "",
      canon?.category || "",
      canon?.classicalSource || "",
      canon?.checkRule || "",
      canon?.whenFavorable || "",
      canon?.whenUnfavorable || "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const displayedItems = useMemo(() => {
    const baseList =
      viewMode === "canon56"
        ? Object.values(BAZI_SHENSHA_56_DB).map((canon) => {
            const hit = hitByName.get(canon.name);
            return {
              name: canon.name,
              pillars: hit?.pillars || [],
              meanings: hit?.meanings || [],
              canon,
              isHit: Boolean(hit),
            };
          })
        : groupedHits.map((g) => ({ ...g, isHit: true }));

    return baseList.filter((item) => matchesQueryAndDomain(item.name, item.canon));
  }, [viewMode, domainFilter, groupedHits, hitByName, normalizedQuery]);

  // Per-pillar matrix data for the unified 4-Pillar Matrix view
  const pillarMatrix = useMemo(() => {
    const pillarOrder = pillars?.map((p) => ({ label: p.label, ganZhi: p.ganZhi })) || [
      { label: "年柱", ganZhi: "" },
      { label: "月柱", ganZhi: "" },
      { label: "日柱", ganZhi: "" },
      { label: "時柱", ganZhi: "" },
    ];
    return pillarOrder.map((p) => {
      const stars = shenSha
        .filter((s) => s.pillar === p.label)
        .map((s) => ({
          name: s.name,
          meaning: s.meaning,
          canon: lookupBaziShenShaCanon(s.name),
        }))
        .filter((s) => matchesQueryAndDomain(s.name, s.canon))
        .sort((a, b) => getCategorySortRank(a.canon?.category) - getCategorySortRank(b.canon?.category));
      return { ...p, stars };
    });
  }, [pillars, shenSha, domainFilter, normalizedQuery]);

  const [selectedName, setSelectedName] = useState<string>(() => groupedHits[0]?.name || "天乙貴人");

  const activeItem = useMemo(() => {
    const inList = displayedItems.find((x) => x.name === selectedName);
    if (inList) return inList;
    const directHit = hitByName.get(selectedName);
    if (directHit) return { ...directHit, isHit: true };
    const directCanon = lookupBaziShenShaCanon(selectedName);
    if (directCanon && viewMode === "canon56") {
      return {
        name: directCanon.name,
        pillars: [],
        meanings: [],
        canon: directCanon,
        isHit: false,
      };
    }
    return displayedItems[0] || null;
  }, [displayedItems, selectedName, hitByName, viewMode]);

  const activeCanon = activeItem?.canon || (activeItem ? lookupBaziShenShaCanon(activeItem.name) : null);

  // Order meanings so the user's clicked pillar appears first
  const orderedMeanings = useMemo(() => {
    if (!activeItem) return [];
    if (!focusedPillarLabel) return activeItem.meanings;
    return [...activeItem.meanings].sort((a, b) => {
      if (a.pillar === focusedPillarLabel) return -1;
      if (b.pillar === focusedPillarLabel) return 1;
      return 0;
    });
  }, [activeItem, focusedPillarLabel]);

  const handleSelectStar = (name: string, pillarLabel: string | null = null) => {
    setSelectedName(name);
    setFocusedPillarLabel(pillarLabel);
  };

  const handleJumpToAnnualStar = (name: string) => {
    setSearchQuery("");
    setDomainFilter("all");
    setFocusedPillarLabel(null);
    if (!hitByName.has(name)) {
      setViewMode("canon56");
    }
    setSelectedName(name);
  };

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
      {/* 1. Unified Header & 3-Mode View Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/80">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 tone-gold" />
              四柱神煞矩陣 × {TOTAL_SHENSHA_COUNT} 大古典神煞喜忌辨證
            </h3>
            <span className="tag-metric">
              本盤命中 {groupedHits.length} 類（共 {shenSha.length} 柱次）
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="tag-slip pill-jade font-bold">
              吉神護佑 {categorySummary.auspicious}
            </span>
            <span className="tag-slip pill-indigo font-bold">
              中性動能 {categorySummary.neutral}
            </span>
            <span className="tag-slip pill-cinnabar font-bold">
              煞星磨練 {categorySummary.caution}
            </span>
            <span className="text-[var(--text-muted)] leading-relaxed">
              ・喜用【{xiYong.join("、") || "中和"}】逢之助旺，忌神【{jiShen.join("、") || "失衡"}】逢之轉為風控提醒
            </span>
          </div>
        </div>

        {/* 3-Mode Segmented Control */}
        <div className="inline-flex p-0.5 rounded-xl segmented-track gap-0.5 text-xs shrink-0">
          {(
            [
              ["matrix", "四柱落位", LayoutGrid],
              ["domain", "分類檢索", ListFilter],
              ["canon56", `全 ${TOTAL_SHENSHA_COUNT} 典籍`, BookOpen],
            ] as const
          ).map(([mode, lbl, Icon]) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setViewMode(mode);
                if (mode !== "matrix") setFocusedPillarLabel(null);
              }}
              className={`px-2.5 py-1.5 rounded-lg font-bold whitespace-nowrap cursor-pointer transition-all inline-flex items-center gap-1 ${
                viewMode === mode
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{lbl}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Annual Dynamic ShenSha Activation Strip */}
      {annualDynamicHits.length > 0 && (
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span>
                {activeTargetYear} {annualInfo.ganZhi}年・流年動態神煞引動
              </span>
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              以流年支「{annualInfo.zhi}」對照本命即時檢索
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {annualDynamicHits.map((hit) => {
              const isSelected = activeItem?.name === hit.name;
              return (
                <button
                  key={hit.name}
                  type="button"
                  onClick={() => handleJumpToAnnualStar(hit.name)}
                  title={`${hit.triggerBasis}：${hit.briefReading}`}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border inline-flex items-center gap-1.5 ${
                    isSelected
                      ? "surface-card border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-cinnabar)]/25"
                      : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getCategoryDot(hit.category)}`} />
                  <span className="text-[var(--text-main)]">{hit.name}</span>
                  <span className="text-xs font-normal text-[var(--text-muted)] hidden sm:inline">
                    · {hit.triggerBasis}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Domain Filter Pills + Instant Search */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {DOMAIN_FILTERS.map((f) => {
            const count =
              f.key === "all"
                ? viewMode === "canon56"
                  ? TOTAL_SHENSHA_COUNT
                  : groupedHits.length
                : viewMode === "canon56"
                ? Object.values(BAZI_SHENSHA_56_DB).filter((x) => x.domain === f.key).length
                : domainCounts[f.key];
            const active = domainFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setDomainFilter(f.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all inline-flex items-center gap-1 ${
                  active
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-main)]"
                }`}
              >
                <span>{f.key === "all" && viewMode === "canon56" ? `全部 ${TOTAL_SHENSHA_COUNT} 典籍` : f.label}</span>
                <span className="font-mono text-xs opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-56">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋神煞名稱、別名或關鍵字..."
            aria-label="搜尋神煞"
            className="w-full pl-8 pr-7 py-1.5 rounded-lg text-xs surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="清除搜尋"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 4. Main Split Stage: Left Selector (Matrix / Domain / Full 56) + Right Deep-Dive Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left (5 cols) */}
        <div className="lg:col-span-5 space-y-2.5">
          {viewMode === "matrix" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pillarMatrix.map((col) => {
                const meta = PILLAR_META[col.label];
                const isDay = col.label === "日柱";
                return (
                  <div
                    key={col.label}
                    className={`rounded-xl p-3 surface-elevated border space-y-2 ${
                      isDay
                        ? "border-[var(--accent-cinnabar)]/40 bg-[var(--accent-cinnabar)]/[0.03]"
                        : "border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="min-w-0">
                        <span className={`text-xs font-semibold ${isDay ? "tone-cinnabar" : "text-[var(--text-main)]"}`}>
                          {col.label}
                          {col.ganZhi ? `・${col.ganZhi}` : ""}
                        </span>
                        {meta && (
                          <span className="block text-[length:var(--type-meta)] text-[var(--text-muted)]">{meta.role}</span>
                        )}
                      </div>
                      <span className="font-mono text-[length:var(--type-meta)] px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-muted)] shrink-0">
                        {col.stars.length} 顆
                      </span>
                    </div>

                    {col.stars.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {col.stars.map((s) => {
                          const isSel =
                            activeItem?.name === s.name &&
                            (!focusedPillarLabel || focusedPillarLabel === col.label);
                          return (
                            <button
                              key={`${col.label}-${s.name}`}
                              type="button"
                              onClick={() => handleSelectStar(s.name, col.label)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border inline-flex items-center gap-1.5 active:scale-[0.98] ${
                                isSel
                                  ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20 text-[var(--text-main)]"
                                  : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-main)]"
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getCategoryDot(s.canon?.category)}`} />
                              <span>{s.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-xs text-[var(--text-muted)] py-1">
                        {normalizedQuery || domainFilter !== "all" ? "此篩選條件下無命中" : "清純無雜煞"}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : displayedItems.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 lg:max-h-[380px] lg:overflow-y-auto lg:pr-1">
              {displayedItems.map((item) => {
                const isSel = activeItem?.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSelectStar(item.name, null)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border active:scale-[0.98] inline-flex items-center gap-1.5 ${
                      isSel
                        ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20"
                        : item.isHit
                        ? "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                        : "surface-elevated/55 border-[var(--border-subtle)]/70 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getCategoryDot(item.canon?.category)}`} />
                    <span className="text-[var(--text-main)]">{item.name}</span>
                    {item.pillars.length > 0 ? (
                      <span className="text-[length:var(--type-meta)] font-mono px-1 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-muted)]">
                        {item.pillars.map(shortPillar).join("·")}
                      </span>
                    ) : (
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">典籍</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl p-4 surface-elevated text-xs text-[var(--text-muted)]">
              {normalizedQuery
                ? `找不到符合「${searchQuery}」的神煞；可清除關鍵字或切換至「全 ${TOTAL_SHENSHA_COUNT} 典籍」查詢。`
                : `此分類下本盤未命中神煞；可切換至「全 ${TOTAL_SHENSHA_COUNT} 典籍」探索完整規則。`}
            </div>
          )}

          {/* Compact Legend Strip */}
          <div className="flex items-center gap-3 flex-wrap pt-1 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-jade)]" />
              吉神護佑
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
              中性動能
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-cinnabar)]" />
              煞星磨練
            </span>
          </div>
        </div>

        {/* Right (7 cols): Deep Classical & Personalized Pillar x XiYong Inspector */}
        <div className="lg:col-span-7">
          {activeItem && activeCanon ? (
            <div className="rounded-2xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-3 text-xs">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-base tone-cinnabar">
                      {activeCanon.name}
                    </span>
                    <span className={`tag-slip font-bold ${getCategoryPill(activeCanon.category)}`}>
                      {activeCanon.category} · {activeCanon.domain}
                    </span>
                    <span className="tag-metric">{activeCanon.classicalSource}</span>
                  </div>
                  {activeItem.pillars.length > 0 ? (
                    <div className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                      本盤落柱：
                      <strong className="tone-gold ml-1">{activeItem.pillars.join("、")}</strong>
                      {activeCanon.aliases && activeCanon.aliases.length > 0 && (
                        <span className="ml-2 opacity-80">（又稱：{activeCanon.aliases.join("、")}）</span>
                      )}
                    </div>
                  ) : (
                    <div className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                      典籍瀏覽模式（本盤原局未命中此星，遇大運／流年逢對應地支時仍可引動）
                    </div>
                  )}
                </div>
              </div>

              {/* Per-Pillar Specific Readout + Personalized XiYong Calibration */}
              {orderedMeanings.length > 0 && (
                <div className="space-y-2.5">
                  {orderedMeanings.map((m) => {
                    const isFocusedPillar = focusedPillarLabel === m.pillar;
                    const contextual = composeShenShaContextualReading({
                      name: activeItem.name,
                      pillar: m.pillar,
                      pillarElement: pillarElementByLabel[m.pillar],
                      xiYong,
                      jiShen,
                      dayMasterStrength,
                    });
                    const tagClass =
                      contextual.verdictTag === "喜用共振"
                        ? "pill-jade"
                        : contextual.verdictTag === "忌神警醒"
                        ? "pill-cinnabar"
                        : "pill-indigo";
                    return (
                      <div
                        key={`${activeItem.name}-${m.pillar}`}
                        className={`rounded-xl px-3.5 py-3 surface-card border space-y-1.5 ${
                          isFocusedPillar
                            ? "border-[var(--accent-cinnabar)]/55 ring-1 ring-[var(--accent-cinnabar)]/15"
                            : "border-[var(--accent-gold)]/30"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="text-xs font-semibold tone-gold">
                            ▸ {m.pillar}實盤意涵：{m.meaning}
                          </div>
                          <span className={`tag-slip font-bold ${tagClass}`}>
                            {contextual.verdictTag}
                          </span>
                        </div>
                        <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.72]">
                          {contextual.body}
                        </p>
                        <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                          {getShenShaPillarGuidance(m.pillar)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Annual Dynamic Trigger Note (if this ShenSha is activated in targetYear) */}
              {annualDynamicHits.some((h) => h.name === activeItem.name) && (
                <div className="rounded-xl px-3.5 py-2.5 surface-card border border-[var(--accent-jade)]/35 space-y-1">
                  <div className="text-xs font-semibold tone-jade flex items-center gap-1.5">
                    <CalendarClock className="w-3.5 h-3.5 shrink-0" />
                    {activeTargetYear} {annualInfo.ganZhi}流年動態引動
                  </div>
                  <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
                    {annualDynamicHits.find((h) => h.name === activeItem.name)?.briefReading}
                  </p>
                </div>
              )}

              {/* Exact Deterministic Rule & Classical Verse */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl px-3.5 py-2.5 surface-card border border-[var(--border-subtle)]/80 space-y-1">
                  <div className="text-xs font-semibold tone-indigo flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 shrink-0" />
                    正統起例查法
                  </div>
                  <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                    {activeCanon.checkRule}
                  </p>
                </div>
                <blockquote className="font-serif-editorial italic text-[13px] px-3.5 py-2.5 rounded-xl surface-card border-l-3 border-[var(--accent-gold)] text-[var(--text-main)] leading-[1.72] flex items-center">
                  「{activeCanon.classicalVerse}」
                </blockquote>
              </div>

              {/* Favorable vs Unfavorable Dialectical Comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="editorial-callout callout-jade space-y-1.5">
                  <div className="font-semibold tone-jade text-xs">✦ 逢喜用旺相（正向顯化）</div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                    {activeCanon.whenFavorable}
                  </p>
                </div>
                <div className="editorial-callout callout-cinnabar space-y-1.5">
                  <div className="font-semibold tone-cinnabar text-xs flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    逢忌神刑沖（留意盲點）
                  </div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                    {activeCanon.whenUnfavorable}
                  </p>
                </div>
              </div>

              {/* Modern Actionable Remedy */}
              <div className="editorial-callout callout-gold text-[13px] leading-[1.8]">
                <strong className="tone-gold">▸ 現代轉化與開運建議：</strong>
                {activeCanon.modernRemedy}
              </div>
            </div>
          ) : (
            <div className="rounded-xl p-4 surface-elevated text-xs text-[var(--text-muted)]">
              點選左側四柱或分類任一神煞，立即查看落柱喜忌與原典詳解。
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
