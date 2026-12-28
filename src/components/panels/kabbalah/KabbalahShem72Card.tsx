"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Compass, Search, Sparkles } from "lucide-react";
import type { SephirahId } from "@/lib/data/kabbalahTreeDB";
import {
  lookupNatalShem72,
  SHEM_72_NAMES_DB,
  type Shem72NameEntry,
} from "@/lib/engines/kabbalahShem72Engine";

const SEPHIRAH_FILTER_OPTIONS: ReadonlyArray<{ id: "all" | Exclude<SephirahId, "daath">; label: string }> = [
  { id: "all", label: "全部 72 位" },
  { id: "kether", label: "王冠" },
  { id: "chokhmah", label: "智慧" },
  { id: "binah", label: "理解" },
  { id: "chesed", label: "慈悲" },
  { id: "geburah", label: "嚴厲" },
  { id: "tiphareth", label: "美麗" },
  { id: "netzach", label: "勝利" },
  { id: "hod", label: "榮耀" },
  { id: "yesod", label: "基礎" },
];

export function KabbalahShem72Card({
  sunLongitude,
  onFocusSephirah,
  onOpenGematria,
}: {
  sunLongitude: number;
  defaultName?: string;
  onFocusSephirah?: (id: SephirahId) => void;
  onOpenGematria?: (hebrewText: string) => void;
}) {
  const [showDirectory, setShowDirectory] = useState(false);
  const [sephFilter, setSephFilter] = useState<"all" | Exclude<SephirahId, "daath">>("all");
  const [dirQuery, setDirQuery] = useState("");

  const shem = useMemo(() => lookupNatalShem72(sunLongitude), [sunLongitude]);

  const filteredDirectory = useMemo<Shem72NameEntry[]>(() => {
    const q = dirQuery.trim().toLowerCase();
    return SHEM_72_NAMES_DB.filter((item) => {
      if (sephFilter !== "all" && item.sephirahId !== sephFilter) return false;
      if (!q) return true;
      return `${item.index} ${item.hebrew} ${item.latin} ${item.zhName} ${item.sephirah} ${item.gift}`
        .toLowerCase()
        .includes(q);
    });
  }, [sephFilter, dirQuery]);

  return (
    <section className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
      {/* 1. Natal Shem HaMephorash 72 Guardian Name */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Sparkles className="w-4 h-4 tone-gold shrink-0" />
            <h3 className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
              本命 72 聖名守護位（Shem HaMephorash）
            </h3>
            <span className="px-2.5 py-0.5 rounded-full pill-gold text-[length:var(--type-meta)] font-medium">
              第 {shem.index} 位 · {shem.sephirah}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            依出生太陽精準黃經（{sunLongitude.toFixed(1)}°）對應《光輝之書》出埃及記三句交織而成的 72 組三字母守護印記（每 5° 一位）。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onFocusSephirah && (
            <button
              type="button"
              onClick={() => onFocusSephirah(shem.sephirahId)}
              className="min-h-[40px] px-3 py-1.5 rounded-lg btn-secondary text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>聚焦所屬質點</span>
            </button>
          )}
          {onOpenGematria && (
            <button
              type="button"
              onClick={() => onOpenGematria(shem.hebrew)}
              className="min-h-[40px] px-3 py-1.5 rounded-lg btn-secondary text-xs font-medium cursor-pointer"
            >
              解碼數秘（{shem.gematriaStandard}）
            </button>
          )}
        </div>
      </div>

      <div className="rounded-lg p-4 surface-elevated border border-[var(--accent-gold)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-16 h-16 rounded-lg surface-card border border-[var(--accent-gold)]/50 flex flex-col items-center justify-center shrink-0">
            <span className="font-serif-editorial text-2xl font-medium tone-gold leading-none">
              {shem.hebrew}
            </span>
            <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] mt-1">
              #{shem.index}
            </span>
          </div>
          <div className="space-y-1 min-w-0">
            <div className="font-serif-editorial font-medium text-base text-[var(--text-main)]">
              {shem.zhName}（{shem.latin}）
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              {shem.keynote} · 希伯來數秘 {shem.gematriaStandard}
            </div>
            <div className="text-[13px] font-medium tone-jade leading-[1.8]">
              靈魂天賦與靜心主旨：{shem.gift}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowDirectory((v) => !v)}
          className="min-h-[40px] px-3.5 py-2 rounded-lg btn-secondary text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
        >
          <span>{showDirectory ? "收合 72 聖名全錄" : "展開 72 聖名全錄速查"}</span>
          {showDirectory ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 2. Collapsible Searchable 72-Name Classical Directory */}
      {showDirectory && (
        <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)]/75 animate-tab-enter">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SEPHIRAH_FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSephFilter(opt.id)}
                  className={`min-h-[40px] px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                    sephFilter === opt.id
                      ? "pill-brand"
                      : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-52">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={dirQuery}
                onChange={(e) => setDirQuery(e.target.value)}
                placeholder="搜尋聖名、希伯來字或主旨"
                className="mingli-field w-full pl-8 py-1.5 text-base sm:text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
            {filteredDirectory.map((item) => {
              const isNatal = item.index === shem.index;
              return (
                <div
                  key={item.index}
                  className={`surface-elevated rounded-lg p-3 border space-y-1.5 text-xs ${
                    isNatal
                      ? "border-[var(--accent-gold)] palace-active-glow"
                      : "border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
                      {item.index}. {item.zhName}（{item.hebrew}）
                    </span>
                    <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {item.startDeg}°–{item.endDeg}°
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {item.latin} · {item.sephirah} · 數秘 {item.gematriaStandard}
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{item.gift}</p>
                  <div className="flex items-center gap-2 pt-1">
                    {onFocusSephirah && (
                      <button
                        type="button"
                        onClick={() => onFocusSephirah(item.sephirahId)}
                        className="text-[length:var(--type-meta)] font-medium tone-brand hover:underline cursor-pointer"
                      >
                        看質點
                      </button>
                    )}
                    {onOpenGematria && (
                      <button
                        type="button"
                        onClick={() => onOpenGematria(item.hebrew)}
                        className="text-[length:var(--type-meta)] font-medium tone-gold hover:underline cursor-pointer"
                      >
                        查數秘
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
