"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, CalendarClock, Compass, Search, ShieldAlert, Sparkles, X } from "lucide-react";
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

const DOMAIN_FILTERS: Array<{ key: "all" | ShenShaDomain; label: string }> = [
  { key: "all", label: "全部命中" },
  { key: "貴人福德", label: "貴人福德" },
  { key: "文昌才權", label: "文昌才權" },
  { key: "桃花人緣", label: "桃花人緣" },
  { key: "煞星警醒", label: "煞星警醒" },
];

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
  const [domainFilter, setDomainFilter] = useState<"all" | ShenShaDomain>("all");
  const [browseAllMode, setBrowseAllMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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
    return Array.from(map.values());
  }, [shenSha]);

  const hitByName = useMemo(() => {
    const m = new Map<string, GroupedChartShenSha>();
    for (const g of groupedHits) m.set(g.name, g);
    return m;
  }, [groupedHits]);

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

  const displayedItems = useMemo(() => {
    const baseList = browseAllMode
      ? Object.values(BAZI_SHENSHA_56_DB)
          .filter((e) => domainFilter === "all" || e.domain === domainFilter)
          .map((canon) => {
            const hit = hitByName.get(canon.name);
            return {
              name: canon.name,
              pillars: hit?.pillars || [],
              meanings: hit?.meanings || [],
              canon,
              isHit: Boolean(hit),
            };
          })
      : groupedHits
          .filter((g) => domainFilter === "all" || g.canon?.domain === domainFilter)
          .map((g) => ({ ...g, isHit: true }));

    if (!normalizedQuery) return baseList;
    return baseList.filter((item) => {
      const c = item.canon;
      const haystack = [
        item.name,
        ...(c?.aliases || []),
        c?.domain || "",
        c?.category || "",
        c?.classicalSource || "",
        c?.checkRule || "",
        c?.whenFavorable || "",
        c?.whenUnfavorable || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [browseAllMode, domainFilter, groupedHits, hitByName, normalizedQuery]);

  const [selectedName, setSelectedName] = useState<string>(() => groupedHits[0]?.name || "天乙貴人");

  const activeItem = useMemo(() => {
    const inList = displayedItems.find((x) => x.name === selectedName);
    return inList || displayedItems[0] || null;
  }, [displayedItems, selectedName]);

  const activeCanon = activeItem?.canon || (activeItem ? lookupBaziShenShaCanon(activeItem.name) : null);

  const handleJumpToShenSha = (name: string) => {
    setSearchQuery("");
    if (!hitByName.has(name)) {
      setBrowseAllMode(true);
      setDomainFilter("all");
    } else {
      setDomainFilter("all");
    }
    setSelectedName(name);
  };

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 tone-gold" />
              原局 {TOTAL_SHENSHA_COUNT} 大古典神煞全覽 × 落柱喜忌辨證
            </h3>
            <span className="tag-metric">
              本盤命中 {groupedHits.length} 類（共 {shenSha.length} 柱次）
            </span>
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
            子平正統原則：<strong className="text-[var(--text-main)]">格局與喜用神為體，神煞為用</strong>。
            同一顆神煞逢喜用【{xiYong.join("、") || "中和"}】則助旺加分，逢忌神【{jiShen.join("、") || "失衡"}】或遭沖剋則轉為風控提醒，點擊任一神煞查看精確起例、落柱專屬判讀與化解策。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setBrowseAllMode((v) => !v)}
          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all inline-flex items-center gap-1.5 shrink-0 ${
            browseAllMode ? "btn-imperial " : "surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          {browseAllMode ? "切回本盤命中神煞" : `查閱全 ${TOTAL_SHENSHA_COUNT} 神煞典籍庫`}
        </button>
      </div>

      {/* Annual Dynamic ShenSha Activation Strip */}
      {annualDynamicHits.length > 0 && (
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="text-[11px] font-bold text-[var(--text-main)] flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5 tone-gold" />
              <span>
                {activeTargetYear} {annualInfo.ganZhi}年・流年動態神煞引動（點擊查看詳解）
              </span>
            </div>
            <span className="text-[10.5px] text-[var(--text-muted)]">
              以流年地支「{annualInfo.zhi}」對照本命年支與日干支即時檢索
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {annualDynamicHits.map((hit) => {
              const catPill = getCategoryPill(hit.category);
              const isSelected = activeItem?.name === hit.name;
              return (
                <button
                  key={hit.name}
                  type="button"
                  onClick={() => handleJumpToShenSha(hit.name)}
                  title={`${hit.triggerBasis}：${hit.briefReading}`}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all border inline-flex items-center gap-1.5 ${
                    isSelected
                      ? "surface-card border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-cinnabar)]/25"
                      : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      catPill === "pill-jade"
                        ? "bg-[var(--accent-jade)]"
                        : catPill === "pill-cinnabar"
                        ? "bg-[var(--accent-cinnabar)]"
                        : "bg-[var(--accent-cyan)]"
                    }`}
                  />
                  <span className="text-[var(--text-main)]">{hit.name}</span>
                  <span className="text-[10px] font-normal text-[var(--text-muted)] hidden sm:inline">
                    · {hit.triggerBasis}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Domain Filter Pills + Instant Search */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {DOMAIN_FILTERS.map((f) => {
            const count =
              f.key === "all"
                ? browseAllMode
                  ? TOTAL_SHENSHA_COUNT
                  : groupedHits.length
                : browseAllMode
                ? Object.values(BAZI_SHENSHA_56_DB).filter((x) => x.domain === f.key).length
                : domainCounts[f.key];
            const active = domainFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setDomainFilter(f.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all inline-flex items-center gap-1 ${
                  active
                    ? "btn-imperial "
                    : "surface-elevated text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-main)]"
                }`}
              >
                <span>{f.key === "all" && browseAllMode ? `全部 ${TOTAL_SHENSHA_COUNT} 典籍` : f.label}</span>
                <span className="font-mono text-[10px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-52">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋神煞名稱、別名或關鍵字..."
            aria-label="搜尋神煞"
            className="w-full pl-8 pr-7 py-1.5 rounded-lg text-[11.5px] surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold)]"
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

      {/* Main Split Stage: Clickable ShenSha Chips + Selected Deep-Dive Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left (5 cols): Selectable ShenSha Chip Grid */}
        <div className="lg:col-span-5 space-y-2">
          {displayedItems.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 max-h-[360px] overflow-y-auto pr-1">
              {displayedItems.map((item) => {
                const isSel = activeItem?.name === item.name;
                const catPill = getCategoryPill(item.canon?.category);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedName(item.name)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border active:scale-[0.98] inline-flex items-center gap-1.5 ${
                      isSel
                        ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20 "
                        : item.isHit
                        ? "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                        : "surface-elevated/55 border-[var(--border-subtle)]/70 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        catPill === "pill-jade"
                          ? "bg-[var(--accent-jade)]"
                          : catPill === "pill-cinnabar"
                          ? "bg-[var(--accent-cinnabar)]"
                          : "bg-[var(--accent-cyan)]"
                      }`}
                    />
                    <span className="text-[var(--text-main)]">{item.name}</span>
                    {item.pillars.length > 0 ? (
                      <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-[var(--bg-muted)] text-[var(--text-muted)]">
                        {item.pillars.map(shortPillar).join("·")}
                      </span>
                    ) : (
                      <span className="text-[10.5px] text-[var(--text-muted)]">典籍</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl p-4 surface-elevated text-xs text-[var(--text-muted)]">
              {normalizedQuery
                ? `找不到符合「${searchQuery}」的神煞；可清除關鍵字或切換至全 ${TOTAL_SHENSHA_COUNT} 神煞典籍庫查詢。`
                : `此分類下本盤未命中神煞；可點右上「查閱全 ${TOTAL_SHENSHA_COUNT} 神煞典籍庫」探索更多古典神煞規則。`}
            </div>
          )}

          {/* Legend Strip */}
          <div className="flex items-center gap-3 flex-wrap pt-1 text-[10.5px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-jade)]" />
              吉神護佑
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
              中性動能（才權／桃花）
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-cinnabar)]" />
              煞星磨練（重風控轉化）
            </span>
          </div>
        </div>

        {/* Right (7 cols): Deep Classical & Modern Action Inspector */}
        <div className="lg:col-span-7">
          {activeItem && activeCanon ? (
            <div className="rounded-xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-3 text-xs">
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
                    <div className="text-[11px] text-[var(--text-muted)]">
                      本盤落柱：
                      <strong className="tone-gold ml-1">{activeItem.pillars.join("、")}</strong>
                      {activeCanon.aliases && activeCanon.aliases.length > 0 && (
                        <span className="ml-2 opacity-80">（又稱：{activeCanon.aliases.join("、")}）</span>
                      )}
                    </div>
                  ) : (
                    <div className="text-[11px] text-[var(--text-muted)]">
                      典籍瀏覽模式（本盤原局未命中此星，遇大運／流年逢對應地支時仍可引動）
                    </div>
                  )}
                </div>
              </div>

              {/* Exact Deterministic Rule */}
              <div className="rounded-xl px-3 py-2 surface-card border border-[var(--border-subtle)]/80 space-y-1">
                <div className="text-[10.5px] font-bold tone-indigo flex items-center gap-1">
                  <Compass className="w-3 h-3" />
                  正統起例查法（確定性規則）
                </div>
                <p className="text-[11.5px] text-[var(--text-main)]/92 leading-relaxed">
                  {activeCanon.checkRule}
                </p>
              </div>

              {/* Classical Verse */}
              <blockquote className="font-serif-editorial italic text-[12px] px-3 py-2 rounded-xl surface-card border-l-3 border-[var(--accent-gold)] text-[var(--text-main)] leading-relaxed">
                「{activeCanon.classicalVerse}」
              </blockquote>

              {/* Per-Pillar Specific Readout + Personalized XiYong Calibration */}
              {activeItem.meanings.length > 0 && (
                <div className="space-y-2">
                  {activeItem.meanings.map((m) => {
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
                        className="rounded-xl px-3 py-2.5 surface-card border border-[var(--accent-gold)]/30 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="text-[11.5px] font-bold tone-gold">
                            ▸ {m.pillar}實盤意涵：{m.meaning}
                          </div>
                          <span className={`tag-slip text-[10px] font-bold ${tagClass}`}>
                            {contextual.verdictTag}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--text-main)]/90 leading-relaxed">
                          {contextual.body}
                        </p>
                        <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed">
                          {getShenShaPillarGuidance(m.pillar)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Annual Dynamic Trigger Note (if this ShenSha is activated in targetYear) */}
              {annualDynamicHits.some((h) => h.name === activeItem.name) && (
                <div className="rounded-xl px-3 py-2 surface-card border border-[var(--accent-jade)]/35 space-y-0.5">
                  <div className="text-[11px] font-bold tone-jade flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5" />
                    {activeTargetYear} {annualInfo.ganZhi}流年動態引動
                  </div>
                  <p className="text-[11px] text-[var(--text-main)]/90 leading-relaxed">
                    {annualDynamicHits.find((h) => h.name === activeItem.name)?.briefReading}
                  </p>
                </div>
              )}

              {/* Favorable vs Unfavorable Dialectical Comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="editorial-callout callout-jade space-y-1">
                  <div className="font-bold tone-jade text-[11px]">✦ 逢喜用旺相（正向顯化）</div>
                  <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
                    {activeCanon.whenFavorable}
                  </p>
                </div>
                <div className="editorial-callout callout-cinnabar space-y-1">
                  <div className="font-bold tone-cinnabar text-[11px] flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    逢忌神刑沖（留意盲點）
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
                    {activeCanon.whenUnfavorable}
                  </p>
                </div>
              </div>

              {/* Modern Actionable Remedy */}
              <div className="editorial-callout callout-gold text-[11.5px] leading-relaxed">
                <strong className="tone-gold">▸ 現代轉化與開運建議：</strong>
                {activeCanon.modernRemedy}
              </div>
            </div>
          ) : (
            <div className="rounded-xl p-4 surface-elevated text-xs text-[var(--text-muted)]">
              點選左側任一神煞查看原典喜忌詳解。
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
