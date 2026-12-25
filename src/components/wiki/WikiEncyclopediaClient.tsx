"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { BrandEmblem, BrandLockup, SongColophonRule } from "@/components/common/BrandEmblem";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { SongCornerMarks, SongExhibitionPlate, SongFolioRunningLine } from "@/components/common/EditorialPrimitives";
import { GenshuHallIcon, type HallIconId } from "@/components/brand/GenshuHallIcons";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { WikiCanonExplorer } from "@/components/wiki/WikiCanonExplorer";
import type { WikiEncyclopediaCatalog } from "@/lib/wikiCatalog.types";

type WikiTab = "patterns" | "stars" | "palaces" | "domains" | "mansions" | "canon";

const WIKI_TABS: ReadonlyArray<{
  id: WikiTab;
  label: string;
  icon: HallIconId;
}> = [
  { id: "patterns", label: "83 古典格局", icon: "ziwei" },
  { id: "stars", label: "14 主星", icon: "ziwei" },
  { id: "palaces", label: "12 宮位", icon: "ziwei" },
  { id: "domains", label: "6 大專論", icon: "personal" },
  { id: "mansions", label: "28 星宿", icon: "timing" },
  { id: "canon", label: "全典籍與術語", icon: "overview" },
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

function isWikiTab(value: string | null): value is WikiTab {
  return WIKI_TABS.some((tab) => tab.id === value);
}

function matchesQuery(haystack: string, q: string): boolean {
  return haystack.toLowerCase().includes(q);
}

export function WikiEncyclopediaClient({ catalog }: { catalog: WikiEncyclopediaCatalog }) {
  const [tab, setTab] = useState<WikiTab>("patterns");
  const [query, setQuery] = useState("");
  const [patternCat, setPatternCat] = useState<string>("全部");
  const [urlReady, setUrlReady] = useState(false);
  const [canonHitCount, setCanonHitCount] = useState(0);
  const handleCanonHitCountChange = useCallback((count: number) => {
    setCanonHitCount(count);
  }, []);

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
    canon: Math.max(filteredGlossary.length, canonHitCount),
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
      document.getElementById(`wiki-panel-${next}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/wiki" />
      <main id="main-content" className="flex-1 px-4 py-5 sm:px-6 lg:px-10">
        <div className="max-w-6xl mx-auto space-y-5">
          <header className="relative antique-frame archival-corner-frame rounded-2xl p-4 sm:p-6 space-y-4 overflow-hidden">
            <div className="song-hero-glaze" aria-hidden="true" />
            <SongCornerMarks size="md" />
            <div
              className="hidden sm:flex items-center justify-center absolute top-6 right-6 pointer-events-none select-none song-folio-watermark"
              aria-hidden="true"
            >
              <span className="inline-flex items-center justify-center rounded-full p-1.5 border border-[var(--accent-gold)]/25">
                <BrandEmblem size={42} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/40" />
              </span>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:pr-16">
              <Link
                href="/"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium tone-brand hover:underline touch-manipulation"
              >
                返回玄樞排盤主頁
              </Link>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                <span className="tag-slip pill-cinnabar font-medium">
                  {catalog.counts.ziweiPatterns83} 古典格局
                </span>
                <span className="tag-slip pill-gold font-medium">
                  {catalog.counts.majorStars} 主星 × {catalog.counts.twelvePalaces} 宮
                </span>
                <span className="tag-slip pill-jade font-medium">
                  {catalog.counts.sixDomains} 專論機制
                </span>
                <span className="tag-slip pill-indigo font-medium">
                  {catalog.counts.lunarMansions28} 星宿
                </span>
                <span className="tag-slip pill-gold font-medium">
                  {catalog.counts.glossaryTerms} 術語
                </span>
              </div>
            </div>

            <div className="relative z-10 space-y-2 sm:pr-16">
              <SongFolioRunningLine label="典藏百科 · ARCHIVAL KNOWLEDGE GRAPH" />
              <h1 className="font-serif-editorial text-2xl sm:text-3xl font-medium tracking-[0.04em]">
                GENSHU | 玄樞公開典籍知識圖譜百科
              </h1>
              <p className="text-sm text-[var(--text-secondary)] leading-[1.82] max-w-3xl">
                收錄紫微古典格局、十四主星、十二宮、六大專論、二十八宿，以及跨系統術語與全典籍即時檢索。每一則格局、主星、宮位與星宿都有獨立條目頁，專論則在本頁完整展開。
              </p>
            </div>

            <div className="relative z-10 flex flex-col gap-3 pt-1">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋格局、主星、宮位、星宿、術語或原典（如：殺破狼、紫府、角木蛟）…"
                  aria-label="搜尋百科條目與術語"
                  className="w-full min-h-[40px] pl-9 pr-3 py-2 text-base sm:text-sm rounded-lg surface-card border border-[var(--border-strong)]/60 focus:outline-none focus:border-[var(--accent-brand)]"
                />
              </div>

              <div
                role="tablist"
                aria-label="百科分類"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5"
              >
                {WIKI_TABS.map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      id={`wiki-tab-${item.id}`}
                      aria-controls={`wiki-panel-${item.id}`}
                      onClick={() => jumpToTab(item.id)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation transition-all ${
                        active
                          ? "btn-imperial"
                          : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <GenshuHallIcon id={item.icon} size={18} decorative />
                      <span>{item.label}</span>
                      {q ? (
                        <span className="ml-0.5 font-mono text-[11.5px] tabular-nums">
                          {hitCounts[item.id]}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {q ? (
                <div className="flex flex-wrap gap-1.5" aria-label="跨分類命中">
                  {WIKI_TABS.map((item) => (
                    <button
                      key={`hit-${item.id}`}
                      type="button"
                      onClick={() => jumpToTab(item.id)}
                      className="min-h-[40px] px-3 rounded-full surface-card border border-[var(--border-subtle)] text-[12.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-brand)] touch-manipulation"
                    >
                      {item.label} {hitCounts[item.id]}
                    </button>
                  ))}
                  <span className="inline-flex min-h-[40px] items-center text-[12.5px] text-[var(--text-muted)] tabular-nums">
                    合計 {totalHits} 筆
                  </span>
                </div>
              ) : null}
              {showEmpty ? (
                <p className="reading-well rounded-lg border border-[var(--border-subtle)] px-4 py-3 text-[14px] text-[var(--text-secondary)]">
                  {totalHits > 0
                    ? "這一分類查無結果。其他分類仍有命中，可點上方數字跳轉。"
                    : "查無結果。可改點上方其他分類，或切到「全典籍與術語」做全庫檢索。"}
                </p>
              ) : null}
            </div>

            <div className="relative z-10">
              <SongExhibitionPlate
                src="/brand/wiki-archive-scroll.jpg"
                alt="宋版書案上的線裝古籍卷軸、汝窯青瓷茶壺與黃銅渾儀羅盤"
                plateNo="PLATE II · 典籍書案"
                caption="古籍原典 × 天文星曆 · 結構化白話對照索引"
                aspectClass="aspect-[16/9]"
              />
            </div>
          </header>

          {tab === "patterns" && !showEmpty && (
            <section
              id="wiki-panel-patterns"
              role="tabpanel"
              aria-labelledby="wiki-tab-patterns"
              className="space-y-4"
            >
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
                <span className="ml-auto font-mono text-[var(--text-muted)] tabular-nums">
                  顯示 {filteredPatterns.length} / {catalog.patterns.length} 條
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredPatterns.map((p) => {
                  const gradePill =
                    p.grade === "上格"
                      ? "pill-jade"
                      : p.grade === "險格"
                      ? "pill-cinnabar"
                      : p.grade === "奇格"
                      ? "pill-indigo"
                      : "pill-gold";
                  return (
                    <Link
                      key={p.id}
                      href={`/wiki/${p.slug}`}
                      className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 text-[13.5px] sm:text-sm hover:border-[var(--accent-brand)]/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[11.5px] px-1.5 py-0.5 rounded surface-elevated text-[var(--text-muted)]">
                            {p.id}
                          </span>
                          <h2 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                            {p.name}
                          </h2>
                          <span className={`tag-slip font-medium ${gradePill}`}>{p.grade}</span>
                        </div>
                        <span className="text-[11.5px] text-[var(--text-muted)] shrink-0">
                          {p.source}
                        </span>
                      </div>
                      <p className="font-serif-editorial text-[14px] font-medium text-[var(--text-main)]/95">
                        「{p.verse}」
                      </p>
                      <div className="space-y-1.5 leading-[1.8] text-[var(--text-secondary)]">
                        <div>
                          <strong className="tone-brand">成格條件：</strong>
                          {p.formingSummary}
                        </div>
                        <div>
                          <strong className="tone-cinnabar">能量受阻時：</strong>
                          {p.breakingFactors}
                        </div>
                        <div>
                          <strong className="tone-jade">救應解方：</strong>
                          {p.remedyGuidance}
                        </div>
                      </div>
                      <span className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand">
                        閱讀完整條目
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {tab === "stars" && !showEmpty && (
            <section
              id="wiki-panel-stars"
              role="tabpanel"
              aria-labelledby="wiki-tab-stars"
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
            >
              {filteredStars.map((st) => (
                <Link
                  key={st.starName}
                  href={`/wiki/${st.slug}`}
                  className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 text-[13.5px] sm:text-sm hover:border-[var(--accent-brand)]/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif-editorial font-medium text-base tone-cinnabar">
                      {st.starName}
                    </h2>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      {st.classicalSource}
                    </span>
                  </div>
                  <p className="font-serif-editorial text-[14px] font-medium text-[var(--text-main)]">
                    「{st.classicalVerse}」
                  </p>
                  <div className="space-y-1.5 text-[var(--text-secondary)] leading-[1.8]">
                    <div>
                      <strong className="tone-jade">廟旺：</strong>
                      {st.brightNote}
                    </div>
                    <div>
                      <strong className="tone-gold">平得：</strong>
                      {st.neutralNote}
                    </div>
                    <div>
                      <strong className="tone-cinnabar">星輝偏柔：</strong>
                      {st.dimNote}
                    </div>
                  </div>
                  <span className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand">
                    閱讀完整條目
                  </span>
                </Link>
              ))}
            </section>
          )}

          {tab === "palaces" && !showEmpty && (
            <section
              id="wiki-panel-palaces"
              role="tabpanel"
              aria-labelledby="wiki-tab-palaces"
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
            >
              {filteredPalaces.map((pal) => (
                <Link
                  key={pal.palaceName}
                  href={`/wiki/${pal.slug}`}
                  className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 text-[13.5px] sm:text-sm hover:border-[var(--accent-brand)]/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif-editorial font-medium text-base tone-brand">
                      {pal.palaceName}
                    </h2>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      {pal.classicalSource}
                    </span>
                  </div>
                  <p className="font-serif-editorial text-[14px] font-medium text-[var(--text-main)]">
                    「{pal.classicalVerse}」
                  </p>
                  <p className="leading-[1.82] text-[var(--text-secondary)]">
                    {pal.palacePrinciple}
                  </p>
                  <span className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand">
                    閱讀完整條目
                  </span>
                </Link>
              ))}
            </section>
          )}

          {tab === "domains" && !showEmpty && (
            <section
              id="wiki-panel-domains"
              role="tabpanel"
              aria-labelledby="wiki-tab-domains"
              className="space-y-3"
            >
              <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
                六大專論是本頁綜論，內容直接在卡片內展開，方便對照人生軸線。若要讀單一格局、主星、宮位或星宿，請改走對應獨立條目。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredDomains.map((dm) => (
                  <article
                    key={dm.domainKey}
                    id={`essay-${dm.domainKey}`}
                    className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 text-[13.5px] sm:text-sm"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h2 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                        {dm.title}（{dm.axisName}）
                      </h2>
                      <span className="tag-slip pill-indigo text-[11.5px] font-medium">本頁專論</span>
                    </div>
                    <p className="text-[11.5px] text-[var(--text-muted)]">{dm.classicalSource}</p>
                    <p className="font-serif-editorial text-[14px] font-medium text-[var(--text-main)]">
                      「{dm.verse}」
                    </p>
                    <p className="leading-[1.82] text-[var(--text-secondary)]">{dm.heartMethod}</p>
                    <p className="leading-[1.8] text-[var(--text-main)]/90">
                      <strong className="tone-indigo">軸線心法：</strong>
                      {dm.axisPrinciple}
                    </p>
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
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {filteredMansions.map((m) => (
                <article
                  key={m.name}
                  className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2 text-[13px] leading-[1.7]"
                >
                  <Link href={`/wiki/${m.slug}`} className="block space-y-2 hover:text-[var(--accent-brand)]">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                        {m.fullName}
                      </h2>
                      <span className="tag-slip text-[11.5px] font-medium pill-jade">
                        {m.energyLabel}
                      </span>
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">{m.group}</div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">{m.meaning}</p>
                    <p className="leading-relaxed tone-brand font-medium">{m.modernTip}</p>
                    <span className="inline-flex min-h-[40px] items-center text-[13px] font-medium tone-brand">
                      閱讀完整條目
                    </span>
                  </Link>
                  <ClassicalProseBlock
                    canon={m.classicalQuote}
                    citation={m.citation}
                    collapsibleCanon
                    canonDrawerTitle="原典深讀"
                  />
                </article>
              ))}
            </section>
          )}

          {tab === "canon" && (
            <div id="wiki-panel-canon" role="tabpanel" aria-labelledby="wiki-tab-canon">
              <WikiCanonExplorer
                glossary={catalog.glossary}
                query={query}
                onQueryChange={setQuery}
                onCanonHitCountChange={handleCanonHitCountChange}
              />
            </div>
          )}

          <footer className="pt-6 pb-8 space-y-4">
            <SongColophonRule caption="GENSHU | 玄樞 · 典籍知識圖譜百科 · GENSHU.APP" />
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
              <BrandLockup size="sm" variant="seal" />
              <div className="flex items-center gap-4">
                <Link href="/brand" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] touch-manipulation">
                  品牌識別
                </Link>
                <Link href="/home" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] touch-manipulation">
                  APP 首頁
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
