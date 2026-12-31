"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { BrandEmblem, BrandLockup, SongColophonRule } from "@/components/common/BrandEmblem";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { SongCornerMarks, SongExhibitionPlate } from "@/components/common/EditorialPrimitives";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { WikiCanonExplorer } from "@/components/wiki/WikiCanonExplorer";
import type { KbSearchResponse } from "@/lib/kbApiTypes";
import type { WikiEncyclopediaCatalog } from "@/lib/wikiCatalog.types";

type WikiTab = "patterns" | "stars" | "palaces" | "domains" | "mansions" | "canon";

const WIKI_TABS: ReadonlyArray<{
  id: WikiTab;
  label: string;
}> = [
  { id: "patterns", label: "83 古典格局" },
  { id: "stars", label: "14 主星" },
  { id: "palaces", label: "12 宮位" },
  { id: "domains", label: "6 大專論" },
  { id: "mansions", label: "28 星宿" },
  { id: "canon", label: "全典籍與術語" },
];

const PATTERN_CATEGORIES = [
  "全部",
  "富貴帝王格",
  "文武奇才格",
  "商財聚庫格",
  "殺破開創格",
  "機月同梁格",
  "險峻破局格",
];

const INITIAL_PATTERN_LIMIT = 8;
const INITIAL_MANSION_LIMIT = 8;

function isWikiTab(value: string | null): value is WikiTab {
  return WIKI_TABS.some((tab) => tab.id === value);
}

function matchesQuery(haystack: string, q: string): boolean {
  return haystack.toLowerCase().includes(q);
}

export function WikiEncyclopediaClient({
  catalog,
  indexSlot,
}: {
  catalog: WikiEncyclopediaCatalog;
  indexSlot?: React.ReactNode;
}) {
  const [tab, setTab] = useState<WikiTab>("patterns");
  const [query, setQuery] = useState("");
  const [patternCat, setPatternCat] = useState<string>("全部");
  const [showAllPatterns, setShowAllPatterns] = useState(false);
  const [showAllMansions, setShowAllMansions] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [urlReady, setUrlReady] = useState(false);

  // Lifted /api/kb search state so cross-tab hit counts stay accurate regardless of active tab
  const [canonHits, setCanonHits] = useState<KbSearchResponse["hits"]>([]);
  const [canonSearching, setCanonSearching] = useState(false);
  const [canonError, setCanonError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextTab = params.get("tab");
    const nextQuery = params.get("q") ?? "";
    if (isWikiTab(nextTab)) setTab(nextTab);
    if (nextQuery) setQuery(nextQuery);
    setUrlReady(true);
  }, []);

  useEffect(() => {
    if (!urlReady) return;
    const params = new URLSearchParams();
    if (tab !== "patterns") params.set("tab", tab);
    const trimmed = query.trim();
    if (trimmed) params.set("q", trimmed);
    const next = params.toString();
    const url = next ? `/wiki?${next}` : "/wiki";
    window.history.replaceState(window.history.state, "", url);
  }, [tab, query, urlReady]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setCanonHits([]);
      setCanonSearching(false);
      setCanonError("");
      return;
    }
    const ctrl = new AbortController();
    setCanonSearching(true);
    const timer = window.setTimeout(() => {
      fetch(`/api/kb?q=${encodeURIComponent(trimmed)}&limit=20`, {
        signal: ctrl.signal,
      })
        .then((res) =>
          res.ok
            ? (res.json() as Promise<KbSearchResponse>)
            : Promise.reject(new Error("search failed"))
        )
        .then((data) => {
          if (!ctrl.signal.aborted) {
            setCanonHits(data.hits || []);
            setCanonSearching(false);
            setCanonError("");
          }
        })
        .catch(() => {
          if (!ctrl.signal.aborted) {
            setCanonHits([]);
            setCanonSearching(false);
            setCanonError("典籍檢索暫時無法完成，請稍後再試。");
          }
        });
    }, 220);

    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [query]);

  const q = query.trim().toLowerCase();

  const filteredPatterns = useMemo(() => {
    return catalog.patterns.filter((p) => {
      if (patternCat !== "全部" && p.category !== patternCat) return false;
      if (!q) return true;
      return (
        matchesQuery(p.name, q) ||
        matchesQuery(p.id, q) ||
        matchesQuery(p.verse, q) ||
        matchesQuery(p.formingSummary, q) ||
        matchesQuery(p.remedyGuidance, q)
      );
    });
  }, [catalog.patterns, patternCat, q]);

  const visiblePatterns = useMemo(() => {
    if (showAllPatterns || Boolean(q) || patternCat !== "全部") {
      return filteredPatterns;
    }
    return filteredPatterns.slice(0, INITIAL_PATTERN_LIMIT);
  }, [filteredPatterns, showAllPatterns, q, patternCat]);

  const filteredStars = useMemo(() => {
    if (!q) return catalog.stars;
    return catalog.stars.filter(
      (s) =>
        matchesQuery(s.starName, q) ||
        matchesQuery(s.classicalVerse, q) ||
        matchesQuery(s.classicalSource, q) ||
        matchesQuery(s.brightNote, q)
    );
  }, [catalog.stars, q]);

  const filteredPalaces = useMemo(() => {
    if (!q) return catalog.palaces;
    return catalog.palaces.filter(
      (p) =>
        matchesQuery(p.palaceName, q) ||
        matchesQuery(p.classicalVerse, q) ||
        matchesQuery(p.palacePrinciple, q)
    );
  }, [catalog.palaces, q]);

  const filteredDomains = useMemo(() => {
    if (!q) return catalog.domains;
    return catalog.domains.filter(
      (d) =>
        matchesQuery(d.title, q) ||
        matchesQuery(d.axisName, q) ||
        matchesQuery(d.verse, q) ||
        matchesQuery(d.heartMethod, q)
    );
  }, [catalog.domains, q]);

  const filteredMansions = useMemo(() => {
    if (!q) return catalog.mansions;
    return catalog.mansions.filter(
      (m) =>
        matchesQuery(m.fullName, q) ||
        matchesQuery(m.group, q) ||
        matchesQuery(m.meaning, q) ||
        matchesQuery(m.modernTip, q) ||
        matchesQuery(m.classicalQuote, q)
    );
  }, [catalog.mansions, q]);

  const filteredGlossary = useMemo(() => {
    if (!q) return catalog.glossary;
    return catalog.glossary.filter(
      (g) =>
        matchesQuery(g.term, q) ||
        matchesQuery(g.short, q) ||
        matchesQuery(g.sourceBook, q) ||
        matchesQuery(g.category, q)
    );
  }, [catalog.glossary, q]);

  const hitCounts: Record<WikiTab, number> = {
    patterns: filteredPatterns.length,
    stars: filteredStars.length,
    palaces: filteredPalaces.length,
    domains: filteredDomains.length,
    mansions: filteredMansions.length,
    canon: filteredGlossary.length + canonHits.length,
  };

  const totalHits =
    hitCounts.patterns +
    hitCounts.stars +
    hitCounts.palaces +
    hitCounts.domains +
    hitCounts.mansions +
    hitCounts.canon;

  const showEmpty = Boolean(q) && tab !== "canon" && hitCounts[tab] === 0;

  const jumpToTab = (next: WikiTab) => {
    setTab(next);
    window.requestAnimationFrame(() => {
      const panel = document.getElementById(`wiki-panel-${next}`);
      if (!panel) return;
      const top = panel.getBoundingClientRect().top;
      // Only reposition when the panel start is off-screen; never yank mid-read.
      if (top < 0 || top > window.innerHeight) {
        panel.scrollIntoView({ behavior: "auto", block: "start" });
      }
    });
  };

  const group: "ziwei" | "mansions" | "canon" =
    tab === "mansions" ? "mansions" : tab === "canon" ? "canon" : "ziwei";
  const groupHits = {
    ziwei: hitCounts.patterns + hitCounts.stars + hitCounts.palaces + hitCounts.domains,
    mansions: hitCounts.mansions,
    canon: hitCounts.canon,
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/wiki" />
      <main id="main-content" className="flex-1 px-4 py-5 sm:px-6 lg:px-10">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Compact 2-Column Editorial Hero on Desktop, Search-First on Mobile */}
          <header className="relative antique-frame archival-corner-frame rounded-lg p-4 sm:p-6 space-y-3 overflow-hidden">
            <div className="song-hero-glaze" aria-hidden="true" />
            <SongCornerMarks size="md" />
            <div
              className="hidden lg:flex items-center justify-center absolute top-5 right-5 pointer-events-none select-none song-folio-watermark"
              aria-hidden="true"
            >
              <span className="inline-flex items-center justify-center rounded-full p-1.5 border border-[var(--accent-gold)]/25">
                <BrandEmblem size={38} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/40" />
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href="/home"
                    className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium tone-brand hover:underline touch-manipulation"
                  >
                    返回玄樞書房
                  </Link>
                  <div className="hidden sm:flex flex-wrap items-center gap-1.5 text-xs font-mono">
                    <span className="tag-slip pill-cinnabar font-medium">
                      {catalog.counts.ziweiPatterns83} 格局
                    </span>
                    <span className="tag-slip pill-gold font-medium">
                      {catalog.counts.majorStars} 主星 × {catalog.counts.twelvePalaces} 宮
                    </span>
                    <span className="tag-slip pill-indigo font-medium">
                      {catalog.counts.lunarMansions28} 星宿
                    </span>
                    <span className="tag-slip pill-jade font-medium">
                      {catalog.counts.glossaryTerms} 術語
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0">
                    <h1 className="font-serif-editorial text-[26px] sm:text-3xl font-medium tracking-[0.04em] leading-snug">
                      查一個詞，先懂白話
                    </h1>
                    <p className="text-[13.5px] sm:text-sm text-[var(--text-secondary)] leading-[1.7]">
                      格局、主星、宮位、星宿與術語，對照原典。
                    </p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/mascot/shuhe-front.png" alt="" aria-hidden="true" className="w-14 sm:w-16 shrink-0 select-none pointer-events-none" />
                </div>
              </div>

              <div className="lg:col-span-5 hidden sm:block">
                <SongExhibitionPlate
                  src="/brand/wiki-archive-scroll.jpg"
                  alt="宋版書案上的線裝古籍卷軸、汝窯青瓷茶壺與黃銅渾儀羅盤"
                  plateNo="PLATE II · 典籍書案"
                  caption="古籍原典 × 天文星曆 · 白話對照索引"
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </div>

          </header>

          {/* Sticky query bar: search + layered taxonomy stays reachable while scrolling long lists */}
          <div className="sticky top-2 z-30 space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)]/95 p-2.5 shadow-sm backdrop-blur">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋：君臣慶會格"
                aria-label="搜尋百科條目與術語"
                className="w-full min-h-[52px] pl-10 pr-10 py-2.5 text-base rounded-2xl surface-card border border-[var(--accent-brand)]/60 focus:outline-none focus:border-[var(--accent-brand)] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="清除搜尋關鍵字"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Layer 1: by question */}
            <div role="tablist" aria-label="百科分類" className="grid grid-cols-[1fr_1fr_1.25fr_auto] gap-1.5">
              {([
                { id: "ziwei", label: "紫微條目", target: (tab === "mansions" || tab === "canon" ? "patterns" : tab) as WikiTab, hits: groupHits.ziwei },
                { id: "mansions", label: "二十八宿", target: "mansions" as WikiTab, hits: groupHits.mansions },
                { id: "canon", label: "典籍與術語", target: "canon" as WikiTab, hits: groupHits.canon },
              ] as const).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={group === g.id}
                  onClick={() => jumpToTab(g.target)}
                  className={`min-h-[44px] px-1.5 rounded-full text-[13.5px] font-medium whitespace-nowrap cursor-pointer touch-manipulation transition-colors ${
                    group === g.id
                      ? "btn-imperial"
                      : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {g.label}
                  {q ? <span className="ml-1 font-mono text-[length:var(--type-meta)] tabular-nums">{g.id === "canon" && canonSearching ? "…" : g.hits}</span> : null}
                </button>
              ))}
              <button
                type="button"
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen((v) => !v)}
                className={`min-h-[44px] px-3 rounded-full text-[13.5px] font-medium whitespace-nowrap cursor-pointer touch-manipulation transition-colors ${
                  filtersOpen || patternCat !== "全部"
                    ? "btn-imperial"
                    : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                篩選 {filtersOpen ? "▴" : "▾"}
              </button>
            </div>

            {/* Layer 2: sub-categories + pattern chips, folded behind 篩選 */}
            {filtersOpen && group === "ziwei" && (
              <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="紫微條目分類">
                {WIKI_TABS.filter((t) => t.id !== "mansions" && t.id !== "canon").map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={tab === item.id}
                    onClick={() => jumpToTab(item.id)}
                    className={`min-h-[40px] px-1 rounded-lg text-[13px] font-medium cursor-pointer touch-manipulation transition-colors ${
                      tab === item.id
                        ? "btn-imperial"
                        : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {item.label.replace(/^\d+\s*/, "")}
                    {q ? <span className="ml-0.5 font-mono text-[length:var(--type-meta)] tabular-nums">{hitCounts[item.id]}</span> : null}
                  </button>
                ))}
              </div>
            )}

            {filtersOpen && tab === "patterns" && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs" role="group" aria-label="格局分類">
                {PATTERN_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={patternCat === cat}
                    onClick={() => setPatternCat(cat)}
                    className={`min-h-[40px] px-3 rounded-full font-medium cursor-pointer touch-manipulation transition-colors ${
                      patternCat === cat
                        ? "btn-imperial"
                        : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]/45"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {q ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-0.5 text-xs text-[var(--text-muted)]">
                <span>
                  「{query.trim()}」共 <span className="font-mono text-[var(--text-main)] tabular-nums">{totalHits}</span> 筆
                  {canonSearching ? "（典籍檢索中…）" : ""}
                </span>
                {showEmpty && totalHits > 0 ? (
                  <span className="text-[var(--text-secondary)]">本分類無命中，點上方有數字的分類查看。</span>
                ) : totalHits === 0 && !canonSearching ? (
                  <span className="text-[var(--text-secondary)]">皆無命中，縮短關鍵字再試。</span>
                ) : null}
              </div>
            ) : null}
          </div>


          {tab === "patterns" && !showEmpty && (
            <section
              id="wiki-panel-patterns"
              role="tabpanel"
              aria-labelledby="wiki-tab-patterns"
              className="space-y-4 scroll-mt-40"
            >
              <p className="text-xs text-[var(--text-muted)]">
                {patternCat !== "全部" ? `${patternCat} · ` : ""}顯示 {visiblePatterns.length} / {filteredPatterns.length} 條，白話先行，原典點開看。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {visiblePatterns.map((p) => {
                  const gradePill =
                    p.grade === "上格"
                      ? "pill-jade"
                      : p.grade === "險格"
                      ? "pill-cinnabar"
                      : p.grade === "奇格"
                      ? "pill-indigo"
                      : "pill-gold";
                  return (
                    <article
                      key={p.id}
                      className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-3 text-[13.5px] sm:text-sm hover:border-[var(--accent-brand)]/50 transition-colors [content-visibility:auto] [contain-intrinsic-size:auto_300px]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-elevated text-[var(--text-muted)]">
                            {p.id}
                          </span>
                          <h2 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                            <Link href={`/wiki/${p.slug}`} className="hover:text-[var(--accent-brand)]">
                              {p.name}
                            </Link>
                          </h2>
                          <span className={`tag-slip font-medium ${gradePill}`}>{p.grade}</span>
                        </div>
                      </div>

                      <ClassicalProseBlock
                        canon={p.verse}
                        citation={p.source}
                        bridge={`成格條件：${p.formingSummary}`}
                        action={p.remedyGuidance}
                        plainFirst
                        collapsibleCanon
                      />

                      <div className="flex items-center justify-between gap-2 pt-1 text-xs text-[var(--text-muted)]">
                        <span className="truncate">能量受阻：{p.breakingFactors}</span>
                        <Link
                          href={`/wiki/${p.slug}`}
                          className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand hover:underline shrink-0 touch-manipulation"
                        >
                          閱讀完整條目
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {visiblePatterns.length < filteredPatterns.length && (
                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAllPatterns(true)}
                    className="min-h-[40px] px-5 rounded-full text-sm font-medium surface-card border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
                  >
                    展開全部 {filteredPatterns.length} 條紫微古典格局
                  </button>
                </div>
              )}
            </section>
          )}

          {tab === "stars" && !showEmpty && (
            <section
              id="wiki-panel-stars"
              role="tabpanel"
              aria-labelledby="wiki-tab-stars"
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5 scroll-mt-40"
            >
              {filteredStars.map((st) => (
                <article
                  key={st.starName}
                  className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-3 text-[13.5px] sm:text-sm hover:border-[var(--accent-brand)]/50 transition-colors [content-visibility:auto] [contain-intrinsic-size:auto_300px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif-editorial font-medium text-base tone-cinnabar">
                      <Link href={`/wiki/${st.slug}`} className="hover:underline">
                        {st.starName}
                      </Link>
                    </h2>
                    <Link
                      href={`/wiki/${st.slug}`}
                      className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand hover:underline touch-manipulation"
                    >
                      閱讀完整條目
                    </Link>
                  </div>
                  <ClassicalProseBlock
                    canon={st.classicalVerse}
                    citation={st.classicalSource}
                    plainFirst
                    collapsibleCanon
                  />
                  <div className="space-y-1.5 text-[var(--text-secondary)] leading-[1.8]">
                    <div>
                      <span className="font-medium tone-jade">廟旺：</span>
                      {st.brightNote}
                    </div>
                    <div>
                      <span className="font-medium tone-gold">平得：</span>
                      {st.neutralNote}
                    </div>
                    <div>
                      <span className="font-medium tone-cinnabar">星輝偏柔：</span>
                      {st.dimNote}
                    </div>
                  </div>
                </article>
              ))}
            </section>
          )}

          {tab === "palaces" && !showEmpty && (
            <section
              id="wiki-panel-palaces"
              role="tabpanel"
              aria-labelledby="wiki-tab-palaces"
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5 scroll-mt-40"
            >
              {filteredPalaces.map((pal) => (
                <article
                  key={pal.palaceName}
                  className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-3 text-[13.5px] sm:text-sm hover:border-[var(--accent-brand)]/50 transition-colors [content-visibility:auto] [contain-intrinsic-size:auto_300px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif-editorial font-medium text-base tone-brand">
                      <Link href={`/wiki/${pal.slug}`} className="hover:underline">
                        {pal.palaceName}
                      </Link>
                    </h2>
                    <Link
                      href={`/wiki/${pal.slug}`}
                      className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand hover:underline touch-manipulation"
                    >
                      閱讀完整條目
                    </Link>
                  </div>
                  <ClassicalProseBlock
                    canon={pal.classicalVerse}
                    citation={pal.classicalSource}
                    bridge={pal.palacePrinciple}
                    plainFirst
                    collapsibleCanon
                  />
                </article>
              ))}
            </section>
          )}

          {tab === "domains" && !showEmpty && (
            <section
              id="wiki-panel-domains"
              role="tabpanel"
              aria-labelledby="wiki-tab-domains"
              className="space-y-3 scroll-mt-40"
            >
              <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
                六大專論為本頁綜論，直接展開便於對照人生軸線；若要讀單一格局、主星、宮位或星宿，請點選對應獨立條目。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredDomains.map((dm) => (
                  <article
                    key={dm.domainKey}
                    id={`essay-${dm.domainKey}`}
                    className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-3 text-[13.5px] sm:text-sm"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h2 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                        {dm.title}（{dm.axisName}）
                      </h2>
                      <span className="tag-slip pill-indigo text-[length:var(--type-meta)] font-medium">本頁專論</span>
                    </div>
                    <ClassicalProseBlock
                      canon={dm.verse}
                      citation={dm.classicalSource}
                      bridge={dm.heartMethod}
                      action={dm.axisPrinciple}
                      plainFirst
                      collapsibleCanon
                    />
                    <Link
                      href="/ziwei"
                      className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand hover:underline touch-manipulation"
                    >
                      前往紫微斗數命盤
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === "mansions" && !showEmpty && (
            <section
              id="wiki-panel-mansions"
              role="tabpanel"
              aria-labelledby="wiki-tab-mansions"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 scroll-mt-40"
            >
              {(showAllMansions || q ? filteredMansions : filteredMansions.slice(0, INITIAL_MANSION_LIMIT)).map((m) => (
                <article
                  key={m.name}
                  className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2 text-[13px] leading-[1.7] [content-visibility:auto] [contain-intrinsic-size:auto_260px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                      <Link href={`/wiki/${m.slug}`} className="hover:text-[var(--accent-brand)]">
                        {m.fullName}
                      </Link>
                    </h2>
                    <span className="tag-slip text-[length:var(--type-meta)] font-medium pill-jade">
                      {m.energyLabel}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{m.group}</div>
                  <p className="leading-relaxed text-[var(--text-secondary)]">{m.meaning}</p>
                  <p className="leading-relaxed tone-brand font-medium">{m.modernTip}</p>
                  <ClassicalProseBlock
                    canon={m.classicalQuote}
                    citation={m.citation}
                    collapsibleCanon
                    canonDrawerTitle="原典深讀"
                  />
                  <Link
                    href={`/wiki/${m.slug}`}
                    className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand hover:underline touch-manipulation"
                  >
                    閱讀完整條目
                  </Link>
                </article>
              ))}
            </section>
          )}

          {tab === "mansions" && !showAllMansions && !q && filteredMansions.length > INITIAL_MANSION_LIMIT && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllMansions(true)}
                className="min-h-[44px] px-5 rounded-full text-sm font-medium surface-card border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
              >
                展開全部 {filteredMansions.length} 星宿
              </button>
            </div>
          )}

          {tab === "canon" && (
            <div id="wiki-panel-canon" role="tabpanel" aria-labelledby="wiki-tab-canon" className="scroll-mt-40">
              <WikiCanonExplorer
                glossary={catalog.glossary}
                query={query}
                onQueryChange={setQuery}
                externalHits={canonHits}
                externalSearching={canonSearching}
                externalError={canonError}
              />
            </div>
          )}

          {/* Collapsible SEO Article Directory — placed cleanly BEFORE footer */}
          {indexSlot}

          <footer className="pt-6 pb-8 space-y-4">
            <SongColophonRule caption="GENSHU | 玄樞 · 典籍知識圖譜百科 · GENSHU.APP" />
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
              <BrandLockup size="sm" variant="seal" />
              <div className="flex items-center gap-4">
                <Link href="/brand" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] touch-manipulation">
                  品牌故事
                </Link>
                <Link href="/research" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] touch-manipulation">
                  演算與典籍
                </Link>
                <Link href="/home" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] touch-manipulation">
                  玄樞書房
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
