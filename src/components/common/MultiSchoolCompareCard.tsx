"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Layers,
  Loader2,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";
import type {
  KbSchoolsPayloads,
  KbSchoolsSystemKey,
} from "@/lib/kbApiTypes";

const schoolsCache = new Map<KbSchoolsSystemKey, KbSchoolsPayloads[KbSchoolsSystemKey]>();

const SYSTEM_META: Record<
  KbSchoolsSystemKey,
  {
    badge: string;
    heading: string;
    teaser: string;
    schoolChips: string[];
    searchPlaceholder: string;
  }
> = {
  bazi: {
    badge: "五派典籍並列 · 15 條判詞",
    heading: "八字五派獨立判詞與古今語境對照",
    teaser: "格局派 × 調候派 × 盲派 × 旺衰派 × 神煞派同題並置，保留各派取用差異與現代轉譯。",
    schoolChips: ["格局派", "調候派", "盲派", "旺衰派", "神煞派"],
    searchPlaceholder: "搜尋流派、主題或關鍵字（如：傷官、調候、做功、貴人）...",
  },
  ziwei: {
    badge: "四派同盤並列 · 12 核心議題",
    heading: "紫微四派同盤並列對照典籍",
    teaser: "三合派 × 飛星派 × 中州派 × 欽天四化並列呈現，明示結構觀察重心與古今時代語境。",
    schoolChips: ["三合派", "飛星派", "中州派", "欽天四化"],
    searchPlaceholder: "搜尋紫微議題（如：空宮、四化、夫妻、大限、來因）...",
  },
  tarot: {
    badge: "馬賽 1760 × 偉特 1909 · 22 大牌",
    heading: "馬賽派與偉特派 22 大牌並列視角",
    teaser: "保留馬賽木刻視線幾何與編號差異（正義 VIII、力量 XI、愚者無編號），並列參照不混讀。",
    schoolChips: ["馬賽古牌幾何", "偉特編號對照", "視線互動"],
    searchPlaceholder: "搜尋大牌中文、法文原名或編號（如：力量、正義、愚者、VIII）...",
  },
  astro: {
    badge: "三視角並列 · 12 核心命題",
    heading: "西洋占星三視角並列對照典籍",
    teaser: "古典希臘占星 × 現代心理占星 × 演化占星同題並置，從現實支撐到長期轉型一次對照。",
    schoolChips: ["古典希臘", "現代心理", "演化占星"],
    searchPlaceholder: "搜尋占星議題（如：太陽、月亮、土星、南北交、十宮）...",
  },
};

export interface MultiSchoolCompareCardProps {
  system: KbSchoolsSystemKey;
  /** Optional contextual keywords from current chart to highlight & sort matching items first. */
  highlightKeywords?: string[];
  /** Optional wrapper className for host panel spacing. */
  className?: string;
}

function scoreMatch(haystack: string, keywords: string[]): number {
  if (!keywords.length) return 0;
  let hits = 0;
  for (const kw of keywords) {
    if (kw && kw.length >= 1 && haystack.includes(kw)) hits += 1;
  }
  return hits;
}

export function MultiSchoolCompareCard({
  system,
  highlightKeywords = [],
  className = "",
}: MultiSchoolCompareCardProps) {
  const meta = SYSTEM_META[system];
  const [expanded, setExpanded] = useState(false);
  const [payload, setPayload] = useState<KbSchoolsPayloads[KbSchoolsSystemKey] | null>(
    () => schoolsCache.get(system) ?? null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const [query, setQuery] = useState("");
  const [baziSchoolFilter, setBaziSchoolFilter] = useState<string>("全部");
  const [tarotDiffOnly, setTarotDiffOnly] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setPayload(schoolsCache.get(system) ?? null);
    setError(null);
    setQuery("");
    setBaziSchoolFilter("全部");
    setTarotDiffOnly(false);
    setShowAll(false);
  }, [system]);

  useEffect(() => {
    if (!expanded) return;
    if (schoolsCache.has(system) && reloadToken === 0) {
      setPayload(schoolsCache.get(system) ?? null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`/api/kb?section=schools&system=${encodeURIComponent(system)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`典籍資料載入失敗 (HTTP ${res.status})`);
        }
        return (await res.json()) as KbSchoolsPayloads[KbSchoolsSystemKey];
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        schoolsCache.set(system, data);
        setPayload(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setLoading(false);
        setError(err instanceof Error ? err.message : "無法載入流派對照典籍，請稍後重試。");
      });

    return () => {
      controller.abort();
    };
  }, [expanded, system, reloadToken]);

  const cleanKeywords = useMemo(
    () => highlightKeywords.map((k) => k.trim()).filter(Boolean),
    [highlightKeywords]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredBazi = useMemo(() => {
    if (!payload || payload.system !== "bazi") return [];
    return payload.items
      .filter((item) => {
        if (baziSchoolFilter !== "全部" && item.school !== baziSchoolFilter) return false;
        if (!normalizedQuery) return true;
        const hay = `${item.school} ${item.sourceCanon} ${item.theme} ${item.keywords.join(" ")} ${item.schoolVerdict} ${item.eraNote} ${item.actionTip}`.toLowerCase();
        return hay.includes(normalizedQuery);
      })
      .map((item, idx) => ({
        item,
        score: scoreMatch(
          `${item.theme} ${item.keywords.join(" ")} ${item.schoolVerdict}`,
          cleanKeywords
        ),
        idx,
      }))
      .sort((a, b) => b.score - a.score || a.idx - b.idx);
  }, [payload, baziSchoolFilter, normalizedQuery, cleanKeywords]);

  const filteredZiwei = useMemo(() => {
    if (!payload || payload.system !== "ziwei") return [];
    return payload.items
      .filter((item) => {
        if (!normalizedQuery) return true;
        const hay = `${item.topic} ${item.sanheView} ${item.feixingView} ${item.zhongzhouView} ${item.qintianView} ${item.differenceNote} ${item.eraNote}`.toLowerCase();
        return hay.includes(normalizedQuery);
      })
      .map((item, idx) => ({
        item,
        score: scoreMatch(`${item.topic} ${item.sanheView} ${item.qintianView}`, cleanKeywords),
        idx,
      }))
      .sort((a, b) => b.score - a.score || a.idx - b.idx);
  }, [payload, normalizedQuery, cleanKeywords]);

  const filteredTarot = useMemo(() => {
    if (!payload || payload.system !== "tarot") return [];
    return payload.items
      .filter((item) => {
        if (tarotDiffOnly && ![0, 8, 11].includes(item.rwsNumber)) return false;
        if (!normalizedQuery) return true;
        const hay = `${item.marseilleRoman} ${item.rwsNumber} ${item.frenchTitle} ${item.zhTitle} ${item.gazeAndGeometry} ${item.coreReading} ${item.rwsContrastNote} ${item.practicalCue}`.toLowerCase();
        return hay.includes(normalizedQuery);
      })
      .map((item, idx) => ({
        item,
        score: scoreMatch(`${item.zhTitle} ${item.frenchTitle}`, cleanKeywords),
        idx,
      }))
      .sort((a, b) => b.score - a.score || a.idx - b.idx);
  }, [payload, tarotDiffOnly, normalizedQuery, cleanKeywords]);

  const filteredAstro = useMemo(() => {
    if (!payload || payload.system !== "astro") return [];
    return payload.items
      .filter((item) => {
        if (!normalizedQuery) return true;
        const hay = `${item.topic} ${item.keywords.join(" ")} ${item.hellenisticClassical} ${item.modernPsychological} ${item.evolutionaryAstrology} ${item.eraNote} ${item.practicalIntegration}`.toLowerCase();
        return hay.includes(normalizedQuery);
      })
      .map((item, idx) => ({
        item,
        score: scoreMatch(`${item.topic} ${item.keywords.join(" ")}`, cleanKeywords),
        idx,
      }))
      .sort((a, b) => b.score - a.score || a.idx - b.idx);
  }, [payload, normalizedQuery, cleanKeywords]);

  const totalFiltered =
    system === "bazi"
      ? filteredBazi.length
      : system === "ziwei"
      ? filteredZiwei.length
      : system === "tarot"
      ? filteredTarot.length
      : filteredAstro.length;

  const visibleLimit = showAll || normalizedQuery.length > 0 ? totalFiltered : 4;

  return (
    <section
      aria-label={meta.heading}
      className={`surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4 ${className}`}
    >
      {/* Disclosure Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-serif-editorial font-medium text-sm sm:text-base text-[var(--text-main)]">
              <Layers className="w-4 h-4 tone-gold shrink-0" />
              <span>{meta.heading}</span>
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-lg pill-gold font-medium">
              {meta.badge}
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] max-w-[68ch]">
            {meta.teaser}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {meta.schoolChips.map((chip) => (
              <span
                key={chip}
                className="text-xs px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="min-h-[40px] px-3.5 py-2 rounded-lg pill-gold font-medium text-xs inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{expanded ? "收合流派對照庫" : "展開流派對照庫"}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="space-y-4 pt-3 border-t border-[var(--border-subtle)]">
          {/* Search & System Filters */}
          <div className="flex flex-col md:flex-row md:items-center gap-2.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={meta.searchPlaceholder}
                aria-label="篩選流派對照典籍"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-strong)]"
              />
            </div>

            {system === "bazi" && (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="篩選八字流派">
                {["全部", "格局派", "調候派", "盲派", "旺衰派", "神煞派"].map((school) => {
                  const active = baziSchoolFilter === school;
                  return (
                    <button
                      key={school}
                      type="button"
                      onClick={() => setBaziSchoolFilter(school)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                        active
                          ? "pill-gold border-[var(--border-strong)]"
                          : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {school}
                    </button>
                  );
                })}
              </div>
            )}

            {system === "tarot" && (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="篩選馬賽與偉特大牌">
                <button
                  type="button"
                  onClick={() => setTarotDiffOnly(false)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border ${
                    !tarotDiffOnly
                      ? "pill-gold border-[var(--border-strong)]"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  全部 22 大牌
                </button>
                <button
                  type="button"
                  onClick={() => setTarotDiffOnly(true)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer border ${
                    tarotDiffOnly
                      ? "pill-cinnabar border-[var(--border-strong)]"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  僅看編號差異牌（愚者・力量・正義）
                </button>
              </div>
            )}
          </div>

          {/* Loading / Error States */}
          {loading && (
            <div className="surface-elevated rounded-lg p-6 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
              <Loader2 className="w-4 h-4 animate-spin tone-gold" />
              <span>正在從玄樞典籍庫載入多派對照條文...</span>
            </div>
          )}

          {error && !loading && (
            <div className="surface-elevated rounded-lg p-4 border border-[var(--border-strong)] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs tone-cinnabar">{error}</span>
              <button
                type="button"
                onClick={() => setReloadToken((n) => n + 1)}
                className="min-h-[40px] px-3 py-1.5 rounded-lg pill-gold text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>重新載入</span>
              </button>
            </div>
          )}

          {/* BaZi Five-School Grid */}
          {!loading && !error && payload?.system === "bazi" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredBazi.slice(0, visibleLimit).map(({ item, score }) => (
                <article
                  key={item.id}
                  className="surface-elevated rounded-lg p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs px-2 py-0.5 rounded-md pill-gold font-medium">
                        {item.school}
                      </span>
                      {score > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-md pill-jade font-medium inline-flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          與本盤相關
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">{item.sourceCanon}</span>
                  </div>
                  <h4 className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                    {item.theme}
                  </h4>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                    {item.schoolVerdict}
                  </p>
                  <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1 text-xs">
                    <div className="text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-medium tone-indigo">古今語境：</span>
                      {item.eraNote}
                    </div>
                    <div className="text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-medium tone-jade">實務對策：</span>
                      {item.actionTip}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ZiWei Four-School Grid */}
          {!loading && !error && payload?.system === "ziwei" && (
            <div className="space-y-3">
              {filteredZiwei.slice(0, visibleLimit).map(({ item, score }) => (
                <article
                  key={item.id}
                  className="surface-elevated rounded-lg p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                      {item.topic}
                    </h4>
                    {score > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-md pill-jade font-medium inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        對應目前焦點
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-gold">三合派視角</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{item.sanheView}</p>
                    </div>
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-indigo">飛星派視角</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{item.feixingView}</p>
                    </div>
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-jade">中州派視角</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{item.zhongzhouView}</p>
                    </div>
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-cinnabar">欽天四化視角</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{item.qintianView}</p>
                    </div>
                  </div>
                  <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1 text-xs">
                    <div className="text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-medium text-[var(--text-main)]">派別差異：</span>
                      {item.differenceNote}
                    </div>
                    <div className="text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-medium tone-indigo">古今語境：</span>
                      {item.eraNote}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Marseille x RWS Tarot Grid */}
          {!loading && !error && payload?.system === "tarot" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredTarot.slice(0, visibleLimit).map(({ item }) => {
                const isOrderSwapped = [0, 8, 11].includes(item.rwsNumber);
                return (
                  <article
                    key={item.id}
                    className="surface-elevated rounded-lg p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs px-2 py-0.5 rounded-md pill-gold font-mono font-medium">
                          馬賽 {item.marseilleRoman}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] font-mono text-[var(--text-muted)]">
                          偉特 #{item.rwsNumber}
                        </span>
                        {isOrderSwapped && (
                          <span className="text-xs px-2 py-0.5 rounded-md pill-cinnabar font-medium">
                            編號對調
                          </span>
                        )}
                      </div>
                      <span className="text-xs italic text-[var(--text-muted)]">{item.frenchTitle}</span>
                    </div>
                    <h4 className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                      {item.zhTitle}
                    </h4>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                      {item.coreReading}
                    </p>
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1 text-xs">
                      <div className="text-[var(--text-secondary)] leading-relaxed">
                        <span className="font-medium tone-gold">視線幾何：</span>
                        {item.gazeAndGeometry}
                      </div>
                      <div className="text-[var(--text-secondary)] leading-relaxed">
                        <span className="font-medium tone-indigo">偉特對照：</span>
                        {item.rwsContrastNote}
                      </div>
                      <div className="text-[var(--text-secondary)] leading-relaxed">
                        <span className="font-medium tone-jade">實踐提醒：</span>
                        {item.practicalCue}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Astrology Three-Lenses Grid */}
          {!loading && !error && payload?.system === "astro" && (
            <div className="space-y-3">
              {filteredAstro.slice(0, visibleLimit).map(({ item, score }) => (
                <article
                  key={item.id}
                  className="surface-elevated rounded-lg p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                      {item.topic}
                    </h4>
                    {score > 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-md pill-jade font-medium inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        對應本盤焦點
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-gold">古典希臘占星</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">
                        {item.hellenisticClassical}
                      </p>
                    </div>
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-indigo">現代心理占星</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">
                        {item.modernPsychological}
                      </p>
                    </div>
                    <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="font-medium tone-jade">演化占星</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">
                        {item.evolutionaryAstrology}
                      </p>
                    </div>
                  </div>
                  <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1 text-xs">
                    <div className="text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-medium text-[var(--text-main)]">古今語境：</span>
                      {item.eraNote}
                    </div>
                    <div className="text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-medium tone-jade">整合落實：</span>
                      {item.practicalIntegration}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && payload && totalFiltered === 0 && (
            <div className="surface-elevated rounded-lg p-5 text-center text-xs text-[var(--text-muted)]">
              找不到符合「{query}」的流派條文，可嘗試清除關鍵字或切換流派篩選。
            </div>
          )}

          {/* Expand / Collapse Remainder */}
          {!loading && !error && totalFiltered > 4 && normalizedQuery.length === 0 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="min-h-[40px] px-4 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {showAll ? (
                  <>
                    <span>收合至精選 4 條</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>展開全部 {totalFiltered} 條流派對照典籍</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
