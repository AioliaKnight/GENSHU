"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { getPublicKnowledgeCatalog } from "@/lib/data/knowledgeGraphIndex";
import { ArrowLeft, BookOpen, Compass, Layers, Search, Sparkles } from "lucide-react";
import { BrandEmblem, BrandLockup, SongColophonRule } from "@/components/common/BrandEmblem";
import { SongCornerMarks, SongExhibitionPlate, SongFolioRunningLine, SongVermilionChop } from "@/components/common/EditorialPrimitives";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { SiteMasthead } from "@/components/layout/SiteMasthead";
import { applySavedTheme, writeThemeMode } from "@/lib/storage";

type CatalogData = ReturnType<typeof getPublicKnowledgeCatalog>;
type WikiTab = "patterns" | "stars" | "palaces" | "domains" | "mansions";

export function WikiEncyclopediaClient({ catalog }: { catalog: CatalogData }) {
  const [tab, setTab] = useState<WikiTab>("patterns");
  const [query, setQuery] = useState("");
  const [patternCat, setPatternCat] = useState<string>("全部");
  const [isYin, setIsYin] = useState(false);

  useEffect(() => {
    setIsYin(applySavedTheme());
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("pattern-")) {
      setTab("patterns");
      window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 60);
    } else if (["patterns", "stars", "palaces", "domains", "mansions"].includes(hash)) {
      setTab(hash as WikiTab);
    }
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    writeThemeMode(next ? "ink" : "paper");
  };

  const rawQ = query.trim().toLowerCase();
  const SEARCH_SYNONYMS: Record<string, string> = { 格局: "格", 命宮: "命", 財帛: "財", 事業: "官祿", 感情: "夫妻", 健康: "疾厄" };
  const q = SEARCH_SYNONYMS[rawQ] ?? rawQ;

  const filteredPatterns = useMemo(() => {
    return catalog.ziweiPatterns83.filter((p) => {
      if (patternCat !== "全部" && p.category !== patternCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.verse.toLowerCase().includes(q) ||
        p.formingSummary.toLowerCase().includes(q) ||
        p.remedyGuidance.toLowerCase().includes(q)
      );
    });
  }, [catalog.ziweiPatterns83, patternCat, q]);

  const filteredStars = useMemo(() => {
    if (!q) return catalog.majorStars;
    return catalog.majorStars.filter(
      (s) =>
        s.starName.includes(q) ||
        s.classicalVerse.includes(q) ||
        s.classicalSource.includes(q) ||
        s.brightNote.includes(q)
    );
  }, [catalog.majorStars, q]);

  const filteredPalaces = useMemo(() => {
    if (!q) return catalog.twelvePalaces;
    return catalog.twelvePalaces.filter(
      (p) =>
        p.palaceName.includes(q) ||
        p.classicalVerse.includes(q) ||
        p.palacePrinciple.includes(q)
    );
  }, [catalog.twelvePalaces, q]);

  const filteredDomains = useMemo(() => {
    if (!q) return catalog.sixDomains;
    return catalog.sixDomains.filter(
      (d) =>
        d.title.includes(q) ||
        d.axisName.includes(q) ||
        d.verse.includes(q) ||
        d.heartMethod.includes(q)
    );
  }, [catalog.sixDomains, q]);

  const filteredMansions = useMemo(() => {
    if (!q) return catalog.lunarMansions28;
    return catalog.lunarMansions28.filter(
      (m) =>
        m.fullName.includes(q) ||
        m.group.includes(q) ||
        m.meaning.includes(q) ||
        m.modernTip.includes(q)
    );
  }, [catalog.lunarMansions28, q]);

  const patternCategories = [
    "全部",
    "富貴帝王格",
    "文武奇才格",
    "商財聚庫格",
    "殺破開創格",
    "機月同梁格",
    "險峻破局格",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      <SiteMasthead
        maxWidthClass="max-w-6xl"
        zIndexClass="z-40"
        left={
          <>
            <Link href="/" className="flex items-center shrink-0 group">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-[4px] text-[11.5px] font-semibold pill-gold whitespace-nowrap">
              典籍百科
            </span>
          </>
        }
        right={
          <div className="flex items-center gap-2">
            <Link
              href="/home"
              className="text-xs px-3 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
            >
              進入排盤
            </Link>
            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} compact />
          </div>
        }
      />
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10">
        <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Header — CIS v7.6 Song-Edition Archival Monograph Masthead */}
        <header className="relative antique-frame archival-corner-frame rounded-[3px] p-5 sm:p-7 space-y-5 overflow-hidden">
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
              className="inline-flex items-center gap-1.5 text-xs font-semibold tone-brand hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              返回玄樞排盤主頁
            </Link>
            <p className="exhibit-caption">
              {catalog.counts.ziweiPatterns83} 格局 · {catalog.counts.majorStars} 主星 · {catalog.counts.twelvePalaces} 宮 · {catalog.counts.sixDomains} 大專論（主星×專論解析 {catalog.counts.starDomainDeepInsights} 條＝14×6×3）· {catalog.counts.lunarMansions28} 星宿
            </p>
          </div>

          <div className="relative z-10 space-y-2 sm:pr-16">
            <div className="flex items-center gap-2 flex-wrap">
              <SongFolioRunningLine label="典藏百科 · ARCHIVAL KNOWLEDGE GRAPH" />
              <SongVermilionChop char="典" />
            </div>
            <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.04em]">
              典籍百科 · 目錄
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-[1.82] max-w-3xl">
              五部原典的結構化索引。先查目錄，再讀條目；引文來源標於每卡右上，未標卷次者不臆測卷次。
            </p>
          </div>

          {/* Exhibition Plate II — Bespoke Song-Dynasty Archival Desk Artwork */}
          <div className="relative z-10">
            <SongExhibitionPlate
              src="/brand/wiki-archive-scroll.jpg"
              alt="宋版書案上的線裝古籍卷軸、汝窯青瓷茶壺與黃銅渾儀羅盤"
              plateNo="典籍書案"
              caption="古籍原典 × 天文星曆 · 結構化白話對照索引"
              aspectClass="aspect-[16/7] sm:aspect-[24/8]"
            />
          </div>

          {/* Search & Tab Controls */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋格局、主星、宮位…"
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-[3px] surface-card border border-[var(--border-strong)]/60 focus:outline-none focus:border-[var(--accent-brand)]"
              />
            </div>

            <div className="segmented-track inline-flex flex-wrap items-center gap-1 rounded-[3px] p-1 text-xs">
              {(
                [
                  { id: "patterns", label: "83 古典格局", icon: Sparkles },
                  { id: "stars", label: "14 主星", icon: BookOpen },
                  { id: "palaces", label: "12 宮位", icon: Layers },
                  { id: "domains", label: "6 大人生專論", icon: Compass },
                  { id: "mansions", label: "28 星宿", icon: Compass },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`px-3 py-1.5 rounded-[4px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-all ${
                      active
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <nav aria-label="百科目錄" className="flex flex-wrap gap-x-5 gap-y-2 text-xs border-y border-[var(--border-subtle)] py-3">
          {([["patterns","83 古典格局"],["stars","14 主星"],["palaces","12 宮位"],["domains","6 大人生專論"],["mansions","28 星宿"]] as const).map(([id,label]) => (
            <a key={id} href={`#${id}`} onClick={() => setTab(id)} className="tone-brand hover:underline underline-offset-4 font-medium">{label}</a>
          ))}
          <span className="text-[var(--text-muted)]">格局卡可直接連結：/wiki#pattern-編號</span>
        </nav>

        {/* TAB 1: 83 Classical Patterns */}
        {tab === "patterns" && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {patternCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPatternCat(cat)}
                  className={`px-3 py-1 rounded-full font-semibold cursor-pointer transition-colors ${
                    patternCat === cat
                      ? "btn-imperial"
                      : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]/45"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <span className="ml-auto font-mono text-[var(--text-muted)]">
                顯示 {filteredPatterns.length} / {catalog.ziweiPatterns83.length} 條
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
                  <article
                    key={p.id}
                    id={`pattern-${p.id}`}
                    className={p.grade === "上格"
                      ? "surface-card rounded-[20px] p-5 sm:p-6 border border-[var(--accent-gold)]/55 space-y-3 text-xs scroll-mt-24 md:col-span-2"
                      : "surface-card rounded-[16px] p-4 border border-[var(--border-subtle)] space-y-2 text-xs scroll-mt-24"}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[11.5px] px-1.5 py-0.5 rounded surface-elevated text-[var(--text-muted)]">
                          {p.id}
                        </span>
                        <h2 className={`font-serif-editorial font-semibold text-[var(--text-main)] ${p.grade === "上格" ? "text-[22px]" : "text-base"}`}>
                          {p.name}
                        </h2>
                        <span className={`tag-slip font-semibold ${gradePill}`}>{p.grade}</span>
                      </div>
                      <span className="text-[11.5px] text-[var(--text-muted)] shrink-0">
                        <span className="source-label">引文來源 {p.source}</span>{" "}
                        <a href={`#pattern-${p.id}`} className="tone-brand hover:underline" aria-label={`連結到${p.name}`}>連結</a>
                      </span>
                    </div>
                    <p className={p.grade === "上格"
                      ? "font-serif-editorial text-[19px] sm:text-[21px] leading-[1.9] text-[var(--text-main)]"
                      : "font-serif-editorial text-[13px] font-semibold text-[var(--text-main)]/95"}>
                      「{p.verse}」
                    </p>
                    <div className="space-y-1 leading-relaxed text-[var(--text-secondary)]">
                      <div>
                        <strong className="tone-brand">成格條件：</strong>
                        {p.formingSummary}
                      </div>
                      <details className="exhibit-fold">
                        <summary>破格與救應</summary>
                      <div>
                        <strong className="tone-cinnabar">破格忌煞：</strong>
                        {p.breakingFactors}
                      </div>
                      <div>
                        <strong className="tone-jade">救應解方：</strong>
                        {p.remedyGuidance}
                      </div>
                      </details>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: 14 Major Stars */}
        {tab === "stars" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredStars.map((st) => (
              <article
                key={st.starName}
                className="surface-card rounded-[3px] p-4 border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif-editorial font-semibold text-base tone-cinnabar">
                    {st.starName}
                  </h2>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    {st.classicalSource}
                  </span>
                </div>
                <p className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)]">
                  「{st.classicalVerse}」
                </p>
                <div className="space-y-1 text-[var(--text-secondary)] leading-relaxed">
                  <div>
                    <strong className="tone-jade">廟旺：</strong>
                    {st.brightNote}
                  </div>
                  <div>
                    <strong className="tone-gold">平得：</strong>
                    {st.neutralNote}
                  </div>
                  <div>
                    <strong className="tone-cinnabar">不陷：</strong>
                    {st.dimNote}
                  </div>
                  <div>
                    <strong className="tone-indigo">四化樞紐：</strong>
                    化祿：{st.mutagenNotes.祿} ｜ 化忌：{st.mutagenNotes.忌}
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* TAB 3: 12 Palaces */}
        {tab === "palaces" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredPalaces.map((pal) => (
              <article
                key={pal.palaceName}
                className="surface-card rounded-[3px] p-4 border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif-editorial font-semibold text-base tone-brand">
                    {pal.palaceName}
                  </h2>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    {pal.classicalSource}
                  </span>
                </div>
                <p className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)]">
                  「{pal.classicalVerse}」
                </p>
                <p className="leading-[1.75] text-[var(--text-secondary)]">
                  {pal.palacePrinciple}
                </p>
              </article>
            ))}
          </section>
        )}

        {/* TAB 4: 6 Life Domains */}
        {tab === "domains" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredDomains.map((dm) => (
              <article
                key={dm.domainKey}
                className="surface-card rounded-[3px] p-4 border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="font-serif-editorial font-semibold text-base text-[var(--text-main)]">
                    {dm.title}（{dm.axisName}）
                  </h2>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    {dm.classicalSource}
                  </span>
                </div>
                <p className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)]">
                  「{dm.verse}」
                </p>
                <p className="leading-[1.75] text-[var(--text-secondary)]">{dm.heartMethod}</p>
                <p className="leading-[1.72] text-[var(--text-main)]/90">
                  <strong className="tone-indigo">軸線心法：</strong>
                  {dm.axisPrinciple}
                </p>
              </article>
            ))}
          </section>
        )}

        {/* TAB 5: 28 Lunar Mansions */}
        {tab === "mansions" && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredMansions.map((m) => (
              <article
                key={m.name}
                className="surface-card rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif-editorial font-semibold text-sm text-[var(--text-main)]">
                    {m.fullName}
                  </h2>
                  <span
                    className={`tag-slip text-[11.5px] font-semibold ${
                      m.auspice === "吉" ? "pill-jade" : "pill-cinnabar"
                    }`}
                  >
                    {m.auspice}
                  </span>
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)]">{m.group}</div>
                <p className="leading-relaxed text-[var(--text-secondary)]">{m.meaning}</p>
                <p className="leading-relaxed tone-brand font-medium">▸ {m.modernTip}</p>
              </article>
            ))}
          </section>
        )}
          <footer className="pt-6 pb-8 space-y-4">
            <SongColophonRule caption="GENSHU | 玄樞 · 典籍知識圖譜百科 · GENSHU.APP" />
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
              <BrandLockup size="sm" variant="seal" />
              <div className="flex items-center gap-4">
                <Link href="/brand" className="hover:text-[var(--text-main)]">
                  品牌識別
                </Link>
                <Link href="/home" className="hover:text-[var(--text-main)]">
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
