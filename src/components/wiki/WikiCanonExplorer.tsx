"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import type { KbSearchResponse } from "@/lib/kbApiTypes";
import {
  WIKI_CANON_FEATURED_CHIPS,
  studioLinkForSearchHit,
  type WikiLeanGlossaryTerm,
} from "@/lib/wikiCatalog.types";

const GLOSSARY_CATEGORIES = [
  "全部",
  "八字",
  "星盤",
  "紫微",
  "塔羅",
  "六爻",
  "工具",
  "人類圖",
  "姓名五行",
  "風水",
  "交叉驗證",
  "盧恩",
] as const;

export function WikiCanonExplorer({
  glossary,
  query,
  onQueryChange,
  onCanonHitCountChange,
  externalHits,
  externalSearching,
  externalError,
}: {
  glossary: WikiLeanGlossaryTerm[];
  query: string;
  onQueryChange: (next: string) => void;
  onCanonHitCountChange?: (count: number) => void;
  /** Optional pre-fetched /api/kb results managed by parent so cross-tab counts stay live. */
  externalHits?: KbSearchResponse["hits"];
  externalSearching?: boolean;
  externalError?: string;
}) {
  const [showAllGlossary, setShowAllGlossary] = useState(false);
  const [category, setCategory] = useState<(typeof GLOSSARY_CATEGORIES)[number]>("全部");
  const [localHits, setLocalHits] = useState<KbSearchResponse["hits"]>([]);
  const [localSearching, setLocalSearching] = useState(false);
  const [localSearchError, setLocalSearchError] = useState("");

  const isControlled = externalHits !== undefined;
  const hits = isControlled ? externalHits : localHits;
  const searching = isControlled ? Boolean(externalSearching) : localSearching;
  const searchError = isControlled ? (externalError ?? "") : localSearchError;

  const q = query.trim().toLowerCase();

  const filteredGlossary = useMemo(() => {
    return glossary.filter((entry) => {
      if (category !== "全部" && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.short.toLowerCase().includes(q) ||
        entry.sourceBook.toLowerCase().includes(q) ||
        entry.category.includes(query.trim())
      );
    });
  }, [glossary, category, q, query]);

  useEffect(() => {
    if (isControlled) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setLocalHits([]);
      setLocalSearching(false);
      setLocalSearchError("");
      onCanonHitCountChange?.(0);
      return;
    }
    const ctrl = new AbortController();
    setLocalSearching(true);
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
            const nextHits = data.hits || [];
            setLocalHits(nextHits);
            setLocalSearching(false);
            setLocalSearchError("");
            onCanonHitCountChange?.(nextHits.length);
          }
        })
        .catch(() => {
          if (!ctrl.signal.aborted) {
            setLocalHits([]);
            setLocalSearching(false);
            setLocalSearchError("典籍檢索暫時無法完成，請稍後再試。");
            onCanonHitCountChange?.(0);
          }
        });
    }, 220);

    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [isControlled, query, onCanonHitCountChange]);

  return (
    <section className="space-y-5" aria-label="全典籍與術語探索">
      <div className="surface-card rounded-lg border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif-editorial text-xl font-medium tracking-wide text-[var(--text-main)]">
            全典籍與術語探索
          </h2>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
            {glossary.length} 則跨系統術語 · 即時原典檢索
          </span>
        </div>
        <p className="text-[14px] leading-[1.82] text-[var(--text-secondary)]">
          點選書名籤可直接檢索對應古籍，再點一次即可清除；每筆結果皆附上對應工具入口。
        </p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="精選古典書目">
          {WIKI_CANON_FEATURED_CHIPS.map((chip) => {
            const pressed = query.trim() === chip.query;
            return (
              <button
                key={chip.query}
                type="button"
                aria-pressed={pressed}
                onClick={() => onQueryChange(pressed ? "" : chip.query)}
                className={`min-h-[40px] px-3 rounded-full text-[13px] font-medium cursor-pointer touch-manipulation transition-colors ${
                  pressed
                    ? "btn-imperial"
                    : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]/45"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Canon Search Results — shown right below book chips when query >= 2 chars */}
      {query.trim().length >= 2 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif-editorial text-lg font-medium tracking-wide">
              全典籍即時檢索結果
            </h3>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {searching ? "檢索中…" : `${hits.length} 筆命中`}
            </span>
          </div>
          {searching ? (
            <p className="text-[14px] text-[var(--text-muted)]">正在檢索典籍…</p>
          ) : searchError ? (
            <p className="text-[14px] text-[var(--text-secondary)]">{searchError}</p>
          ) : hits.length === 0 ? (
            <p className="reading-well rounded-lg border border-[var(--border-subtle)] px-4 py-4 text-[14px] text-[var(--text-secondary)]">
              全典籍庫查無結果，可改試書名、格局名或術語關鍵字。
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {hits.map((hit) => {
                const studio = studioLinkForSearchHit(hit.source, hit.title);
                const canon =
                  hit.subtitle && hit.subtitle !== hit.title ? hit.subtitle : undefined;
                return (
                  <article
                    key={hit.id}
                    className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 [content-visibility:auto] [contain-intrinsic-size:auto_220px]"
                  >
                    <h4 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                      {hit.title}
                    </h4>
                    <ClassicalProseBlock
                      canon={canon}
                      citation={hit.source}
                      bridge={hit.snippet}
                    />
                    <Link
                      href={studio.href}
                      className="inline-flex min-h-[40px] items-center text-[13.5px] font-medium tone-brand hover:underline touch-manipulation"
                    >
                      前往{studio.label}
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Cross-System Glossary */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="術語分類">
          {GLOSSARY_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`min-h-[40px] px-3 rounded-full text-[13px] font-medium cursor-pointer touch-manipulation transition-colors ${
                category === item
                  ? "btn-imperial"
                  : "surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]/45"
              }`}
            >
              {item}
            </button>
          ))}
          <span className="ml-auto font-mono text-[12.5px] text-[var(--text-muted)] tabular-nums">
            術語 {filteredGlossary.length} / {glossary.length}
          </span>
        </div>

        {filteredGlossary.length === 0 ? (
          <p className="reading-well rounded-lg border border-[var(--border-subtle)] px-4 py-5 text-[14.5px] text-[var(--text-secondary)]">
            {query.trim().length >= 2
              ? "這個關鍵字沒有對應術語，上方已列出全典籍庫的檢索結果。"
              : "這個分類目前沒有術語。換一個分類，或點上方書名籤檢索全典籍。"}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {(showAllGlossary || q || category !== "全部" ? filteredGlossary : filteredGlossary.slice(0, 24)).map((entry) => (
              <article
                key={entry.term}
                className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 [content-visibility:auto] [contain-intrinsic-size:auto_220px]"
              >
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                    {entry.term}
                  </h3>
                  <span className="tag-slip pill-gold text-[length:var(--type-meta)] font-medium">
                    {entry.category}
                  </span>
                </div>
                <ClassicalProseBlock citation={entry.sourceBook} bridge={entry.short} />
                <Link
                  href={entry.studioHref}
                  className="inline-flex min-h-[40px] items-center text-[13.5px] font-medium tone-brand hover:underline touch-manipulation"
                >
                  前往{entry.studioLabel}
                </Link>
              </article>
            ))}
          </div>
        )}
        {!showAllGlossary && !q && category === "全部" && filteredGlossary.length > 24 && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllGlossary(true)}
              className="min-h-[44px] px-5 rounded-full text-sm font-medium surface-card border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer touch-manipulation"
            >
              展開全部 {filteredGlossary.length} 則術語
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
