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
}: {
  glossary: WikiLeanGlossaryTerm[];
  query: string;
  onQueryChange: (next: string) => void;
  onCanonHitCountChange?: (count: number) => void;
}) {
  const [category, setCategory] = useState<(typeof GLOSSARY_CATEGORIES)[number]>("全部");
  const [hits, setHits] = useState<KbSearchResponse["hits"]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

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
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setHits([]);
      setSearching(false);
      setSearchError("");
      onCanonHitCountChange?.(0);
      return;
    }
    const ctrl = new AbortController();
    setSearching(true);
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
            setHits(nextHits);
            setSearching(false);
            setSearchError("");
            onCanonHitCountChange?.(nextHits.length);
          }
        })
        .catch(() => {
          if (!ctrl.signal.aborted) {
            setHits([]);
            setSearching(false);
            setSearchError("典籍檢索暫時無法完成，請稍後再試。");
            onCanonHitCountChange?.(0);
          }
        });
    }, 220);

    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [query, onCanonHitCountChange]);

  return (
    <section className="space-y-5" aria-label="全典籍與術語探索">
      <div className="surface-card rounded-lg border border-[var(--border-subtle)] p-4 sm:p-5 space-y-3">
        <h2 className="font-serif-editorial text-xl font-medium tracking-wide text-[var(--text-main)]">
          全典籍與術語探索
        </h2>
        <p className="text-[14px] leading-[1.82] text-[var(--text-secondary)]">
          這裡收錄 {glossary.length} 則跨系統術語白話，並可即時檢索站內古典詞庫。點書名籤就能帶入關鍵字，結果會附上對應專館入口。
        </p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="精選古典書目">
          {WIKI_CANON_FEATURED_CHIPS.map((chip) => {
            const pressed = query.trim() === chip.query;
            return (
              <button
                key={chip.query}
                type="button"
                aria-pressed={pressed}
                onClick={() => onQueryChange(chip.query)}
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
              ? "這個關鍵字沒有對應術語。下方若有全典籍檢索結果，可以直接往下讀。"
              : "這個分類目前沒有術語。換一個分類，或改用上方書名籤檢索全典籍。"}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredGlossary.map((entry) => (
              <article
                key={entry.term}
                className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
                    {entry.term}
                  </h3>
                  <span className="tag-slip pill-gold text-[11.5px] font-medium">{entry.category}</span>
                </div>
                <ClassicalProseBlock
                  citation={entry.sourceBook}
                  bridge={entry.short}
                />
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
      </div>

      <div className="space-y-3">
        <h3 className="font-serif-editorial text-lg font-medium tracking-wide">全典籍即時檢索</h3>
        {query.trim().length < 2 ? (
          <p className="text-[14px] leading-[1.8] text-[var(--text-muted)]">
            輸入至少兩個字，或點上方書名籤，即可檢索站內古典詞庫。
          </p>
        ) : searching ? (
          <p className="text-[14px] text-[var(--text-muted)]">正在檢索典籍…</p>
        ) : searchError ? (
          <p className="text-[14px] text-[var(--text-secondary)]">{searchError}</p>
        ) : hits.length === 0 ? (
          <p className="reading-well rounded-lg border border-[var(--border-subtle)] px-4 py-5 text-[14.5px] text-[var(--text-secondary)]">
            查無結果。試試書名、格局名或術語本身。
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {hits.map((hit) => {
              const studio = studioLinkForSearchHit(hit.source, hit.title);
              const canon = hit.subtitle && hit.subtitle !== hit.title ? hit.subtitle : undefined;
              return (
                <article
                  key={hit.id}
                  className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5"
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
    </section>
  );
}
