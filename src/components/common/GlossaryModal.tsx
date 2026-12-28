"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { GlossaryCanonsTab } from "@/components/common/glossary/GlossaryCanonsTab";
import { GlossaryVaultTab } from "@/components/common/glossary/GlossaryVaultTab";
import { GlossaryCyclesAndSystemsTabs } from "@/components/common/glossary/GlossaryCyclesAndSystemsTabs";
import type { GlossaryEntry } from "@/lib/glossary";
import type { ZiWeiStarClassic } from "@/lib/data/ziweiStarsDB";
import type { TarotSuit } from "@/lib/data/tarot78DB";
import type { UnifiedSearchHit, UnifiedTargetTab } from "@/lib/data/unifiedKnowledgeRegistry";
import type {
  KbCanonBookKey,
  KbCanonBookPayloads,
  KbCyclesPayload,
  KbGlossaryPayload,
  KbIchingPayload,
  KbJiaziPayload,
  KbMetaPayload,
  KbNumHdPayload,
  KbRunes24Payload,
  KbSearchResponse,
  KbTarot78Payload,
  KbZiweiPayload,
} from "@/lib/kbApiTypes";
import {
  BookMarked,
  BookOpen,
  Compass,
  Database,
  Layers,
  Loader2,
  Orbit,
  RefreshCw,
  ScrollText,
  Search,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";

type EncyclopediaTab = UnifiedTargetTab | "canons" | "vault";
type CanonBookKey = KbCanonBookKey;

const kbResponseCache = new Map<string, unknown>();

async function fetchKbCached<T>(key: string, url: string, signal?: AbortSignal): Promise<T> {
  if (kbResponseCache.has(key)) {
    return kbResponseCache.get(key) as T;
  }
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`典籍載入失敗 (HTTP ${res.status})`);
  }
  const data = (await res.json()) as T;
  kbResponseCache.set(key, data);
  return data;
}

const CATEGORIES: ("全部" | GlossaryEntry["category"])[] = [
  "全部",
  "八字",
  "風水",
  "盧恩",
  "紫微",
  "塔羅",
  "星盤",
  "人類圖",
  "六爻",
  "姓名五行",
  "工具",
  "交叉驗證",
];

const ZIWEI_TIERS: ("全部" | ZiWeiStarClassic["tier"] | "經典格局")[] = [
  "全部",
  "主星",
  "六吉",
  "祿馬",
  "六煞",
  "桃花雜曜",
  "經典格局",
];

const TAROT_SUIT_FILTERS: { id: "all" | TarotSuit; label: string }[] = [
  { id: "all", label: "全部 78 牌" },
  { id: "major", label: "大阿爾克那 (22)" },
  { id: "wands", label: "權杖火象 (14)" },
  { id: "cups", label: "聖杯水象 (14)" },
  { id: "swords", label: "寶劍風象 (14)" },
  { id: "pentacles", label: "錢幣土象 (14)" },
];

const RUNE_AETT_FILTERS = [
  "全部",
  "弗雷亞之組",
  "海姆達爾之組",
  "提爾之組",
] as const;

export function GlossaryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [libTab, setLibTab] = useState<EncyclopediaTab>("glossary");
  const [canonBook, setCanonBook] = useState<CanonBookKey>("qiongtong");
  const [cat, setCat] = useState<"全部" | GlossaryEntry["category"]>("全部");
  const [ziweiTier, setZiweiTier] = useState<"全部" | ZiWeiStarClassic["tier"] | "經典格局">("全部");
  const [tarotSuit, setTarotSuit] = useState<"all" | TarotSuit>("all");
  const [runeAett, setRuneAett] = useState<(typeof RUNE_AETT_FILTERS)[number]>("全部");
  const [cyclesSub, setCyclesSub] = useState<"fengshui" | "mountains24" | "nakshatra27" | "numprof">("fengshui");
  const [numHdSub, setNumHdSub] = useState<"81num" | "hd36" | "astro12" | "houses12">("81num");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const [lastSystemTab, setLastSystemTab] = useState<EncyclopediaTab>("ziwei");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const SYSTEM_TABS: EncyclopediaTab[] = ["cycles", "tarot78", "runes24", "ziwei", "iching", "jiazi", "numhd"];
  const selectTab = (tab: EncyclopediaTab) => {
    if (SYSTEM_TABS.includes(tab)) setLastSystemTab(tab);
    setLibTab(tab);
    setVisibleCount(12);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 0 }));
  };

  // Server-backed on-demand Knowledge Base state (eliminates ~500KB+ static client bundle)
  const [metaData, setMetaData] = useState<KbMetaPayload | null>(
    () => (kbResponseCache.get("meta") as KbMetaPayload | undefined) ?? null
  );
  const [glossaryData, setGlossaryData] = useState<KbGlossaryPayload | null>(
    () => (kbResponseCache.get("glossary") as KbGlossaryPayload | undefined) ?? null
  );
  const [ziweiData, setZiweiData] = useState<KbZiweiPayload | null>(
    () => (kbResponseCache.get("ziwei") as KbZiweiPayload | undefined) ?? null
  );
  const [ichingData, setIchingData] = useState<KbIchingPayload | null>(
    () => (kbResponseCache.get("iching") as KbIchingPayload | undefined) ?? null
  );
  const [jiaziData, setJiaziData] = useState<KbJiaziPayload | null>(
    () => (kbResponseCache.get("jiazi") as KbJiaziPayload | undefined) ?? null
  );
  const [tarotData, setTarotData] = useState<KbTarot78Payload | null>(
    () => (kbResponseCache.get("tarot78") as KbTarot78Payload | undefined) ?? null
  );
  const [runesData, setRunesData] = useState<KbRunes24Payload | null>(
    () => (kbResponseCache.get("runes24") as KbRunes24Payload | undefined) ?? null
  );
  const [cyclesData, setCyclesData] = useState<KbCyclesPayload | null>(
    () => (kbResponseCache.get("cycles") as KbCyclesPayload | undefined) ?? null
  );
  const [numHdData, setNumHdData] = useState<KbNumHdPayload | null>(
    () => (kbResponseCache.get("numhd") as KbNumHdPayload | undefined) ?? null
  );
  const [canonBooksData, setCanonBooksData] = useState<Partial<KbCanonBookPayloads>>({});
  const [sectionLoading, setSectionLoading] = useState(false);
  const [sectionError, setSectionError] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);
  const [globalHits, setGlobalHits] = useState<UnifiedSearchHit[]>([]);
  const [searchingGlobal, setSearchingGlobal] = useState(false);

  // Load KB metadata once modal opens
  useEffect(() => {
    if (!open || metaData) return;
    const ctrl = new AbortController();
    fetchKbCached<KbMetaPayload>("meta", "/api/kb?section=meta", ctrl.signal)
      .then(setMetaData)
      .catch(() => {
        // graceful fallback: header uses KB_MANIFEST
      });
    return () => ctrl.abort();
  }, [open, metaData, retryTick]);

  // Lazy-fetch only the active encyclopedia tab (or canon book) via GET /api/kb
  useEffect(() => {
    if (!open || libTab === "vault") {
      setSectionLoading(false);
      setSectionError(null);
      return;
    }

    const cacheKey = libTab === "canons" ? `canons:${canonBook}` : libTab;
    const url =
      libTab === "canons"
        ? `/api/kb?section=canons&book=${encodeURIComponent(canonBook)}`
        : `/api/kb?section=${encodeURIComponent(libTab)}`;

    const applyPayload = (data: unknown) => {
      switch (libTab) {
        case "glossary":
          setGlossaryData(data as KbGlossaryPayload);
          break;
        case "ziwei":
          setZiweiData(data as KbZiweiPayload);
          break;
        case "iching":
          setIchingData(data as KbIchingPayload);
          break;
        case "jiazi":
          setJiaziData(data as KbJiaziPayload);
          break;
        case "tarot78":
          setTarotData(data as KbTarot78Payload);
          break;
        case "runes24":
          setRunesData(data as KbRunes24Payload);
          break;
        case "cycles":
          setCyclesData(data as KbCyclesPayload);
          break;
        case "numhd":
          setNumHdData(data as KbNumHdPayload);
          break;
        case "canons":
          setCanonBooksData((prev) => ({
            ...prev,
            [canonBook]: data as KbCanonBookPayloads[typeof canonBook],
          }));
          break;
      }
    };

    if (kbResponseCache.has(cacheKey)) {
      applyPayload(kbResponseCache.get(cacheKey));
      setSectionLoading(false);
      setSectionError(null);
      return;
    }

    const ctrl = new AbortController();
    setSectionLoading(true);
    setSectionError(null);

    fetchKbCached(cacheKey, url, ctrl.signal)
      .then((data) => {
        if (!ctrl.signal.aborted) {
          applyPayload(data);
          setSectionLoading(false);
        }
      })
      .catch((err) => {
        if (!ctrl.signal.aborted) {
          setSectionError(err instanceof Error ? err.message : "無法連線典籍伺服器");
          setSectionLoading(false);
        }
      });

    return () => ctrl.abort();
  }, [open, libTab, canonBook, retryTick]);

  // Debounced server-side global search via GET /api/kb?q=...&limit=14
  const q = query.trim().toLowerCase();
  useEffect(() => {
    if (!open || q.length < 2) {
      setGlobalHits([]);
      setSearchingGlobal(false);
      return;
    }
    const ctrl = new AbortController();
    setSearchingGlobal(true);
    const timer = window.setTimeout(() => {
      fetch(`/api/kb?q=${encodeURIComponent(query.trim())}&limit=14`, { signal: ctrl.signal })
        .then((res) => (res.ok ? (res.json() as Promise<KbSearchResponse>) : Promise.reject(new Error("search failed"))))
        .then((data) => {
          if (!ctrl.signal.aborted) {
            setGlobalHits(data.hits || []);
            setSearchingGlobal(false);
          }
        })
        .catch(() => {
          if (!ctrl.signal.aborted) {
            setSearchingGlobal(false);
          }
        });
    }, 180);

    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [open, q, query]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      if (typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches) {
        searchInputRef.current?.focus();
      }
    }, 60);
    return () => {
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const kbStats = metaData?.stats ?? null;
  const tableCount = kbStats?.tables.length ?? 16;
  const totalRecordCount = kbStats?.totalRecords ?? 1400;
  const kangxiCharCount = kbStats?.kangxiCharCount ?? 1185;
  const skillCount = kbStats?.skillCount ?? 25;
  const glossaryList = useMemo(() => glossaryData?.items ?? [], [glossaryData]);
  const glossaryCount = metaData?.glossaryCount ?? glossaryList.length;

  const queryTerms = useMemo(
    () => q.split(/\s+/).filter(Boolean),
    [q]
  );

  const filteredGlossary = useMemo(() => {
    return glossaryList.filter((item) => {
      const matchCat = cat === "全部" || item.category === cat;
      if (!matchCat) return false;
      if (queryTerms.length === 0) return true;
      const haystack = `${item.term} ${item.category} ${item.sourceBook || ""} ${item.short} ${item.detail} ${item.practicalTip}`.toLowerCase();
      return queryTerms.every((term) => haystack.includes(term));
    });
  }, [glossaryList, cat, queryTerms]);

  const groupedGlobalHits = useMemo(() => {
    const counts = new Map<UnifiedTargetTab, number>();
    for (const h of globalHits) {
      counts.set(h.targetTab, (counts.get(h.targetTab) ?? 0) + 1);
    }
    const labels: Record<UnifiedTargetTab, string> = {
      glossary: "術語百科",
      cycles: "風水・星宿・靈數",
      tarot78: "偉特塔羅",
      runes24: "古弗薩克盧恩",
      ziwei: "紫微星格",
      iching: "64卦與閘門",
      jiazi: "六十甲子",
      numhd: "81數理・通道・星盤",
    };
    return Array.from(counts.entries()).map(([tab, count]) => ({
      tab,
      label: labels[tab] || tab,
      count,
    }));
  }, [globalHits]);

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="十脈典籍百科"
      description={`${totalRecordCount.toLocaleString()}+ 條目 · 跨 ${tableCount} 座典籍庫 `}
      icon={<BookMarked className="w-4 h-4" />}
      maxWidthClass="sm:max-w-4xl"
      contentClassName="max-h-[90dvh]"
      bodyClassName="flex-1 min-h-0 flex flex-col overflow-hidden !pb-0"
    >
      {/* Top 10 Unified Library & Vault Tabs — Full Visibility Grid on Mobile, Wrap on Desktop */}
      <div className="px-4 sm:px-5 pt-2.5 pb-2 border-b border-[var(--border-subtle)] space-y-2.5 bg-[var(--bg-card)] shrink-0">
        {/* Layer 1: read by intent; Layer 2: systems only when chosen */}
        <div role="tablist" aria-label="典籍百科分類" className="grid grid-cols-4 gap-1.5">
          {(
            [
              ["glossary", glossaryCount > 0 ? `術語 ${glossaryCount}` : "術語", ScrollText],
              ["canons", "古籍書庫", BookOpen],
              ["systems", "系統圖鑑", Layers],
              ["vault", "資料庫", Database],
            ] as const
          ).map(([k, lbl, Icon]) => {
            const active =
              k === "systems" ? SYSTEM_TABS.includes(libTab) : libTab === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => selectTab(k === "systems" ? lastSystemTab : k)}
                role="tab"
                aria-selected={active}
                className={`min-h-[44px] px-1.5 rounded-xl text-xs sm:text-[13px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all touch-manipulation min-w-0 ${
                  active
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)] btn-tactile"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0 hidden min-[380px]:block" />
                <span className="truncate">{lbl}</span>
              </button>
            );
          })}
        </div>
        {SYSTEM_TABS.includes(libTab) && (
          <div role="tablist" aria-label="系統圖鑑分類" className="flex flex-wrap gap-1.5">
            {(
              [
                ["ziwei", "紫微星格 (44)", Layers],
                ["iching", "64卦與閘門", Sparkles],
                ["tarot78", "偉特塔羅 (78)", Wand2],
                ["cycles", "風水・星宿・靈數", Orbit],
                ["jiazi", "六十甲子 (60)", Compass],
                ["runes24", "古弗薩克盧恩 (24)", Compass],
                ["numhd", "81數理・通道・星盤", BookMarked],
              ] as const
            ).map(([k, lbl, Icon]) => (
              <button
                key={k}
                type="button"
                onClick={() => selectTab(k)}
                role="tab"
                aria-selected={libTab === k}
                className={`min-h-[40px] px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer touch-manipulation ${
                  libTab === k
                    ? "pill-cinnabar"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {lbl}
              </button>
            ))}
          </div>
        )}

        {/* Unified Cross-Database Instant Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="搜尋術語、古籍、星曜… 例：貪狼、窮通、喜用神"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setVisibleCount(12); }}
            className="w-full min-h-[48px] pl-10 pr-12 py-2.5 text-base sm:text-sm rounded-xl surface-elevated focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              aria-label="清除搜尋"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md text-[11.5px] font-mono text-[var(--text-muted)] border border-[var(--border-subtle)] bg-[var(--bg-card)] absolute right-2.5 top-1/2 -translate-y-1/2">
              ESC
            </kbd>
          )}
        </div>

      </div>

      {/* Scrollable Content Area (Popular Chips, Cross-DB Quick Hits, Sub-Filters & All Entries) */}
      <div ref={scrollRef} className="flex-1 min-h-0 px-4 py-3 sm:p-5 overflow-y-auto overscroll-contain space-y-3 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
        {/* 1-Tap Popular Encyclopedia Search Chips (Full Wrap, Zero Horizontal Scroll) */}
        {!query && libTab !== "vault" && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[var(--text-muted)] shrink-0">熱門檢索：</span>
            {["天乙貴人", "調候用神", "欽天四化"].map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setQuery(kw)}
                className="min-h-[40px] text-xs px-3 rounded-full surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-muted)] hover:text-[var(--text-main)] shrink-0 cursor-pointer transition-colors"
              >
                {kw}
              </button>
            ))}
          </div>
        )}

        {/* Cross-Database Clickable Quick Hits Strip when typing >= 2 chars */}
        {(globalHits.length > 0 || searchingGlobal) && libTab !== "vault" && (
          <div className="rounded-xl p-2.5 surface-elevated border border-[var(--accent-gold)]/45 space-y-1.5">
            <div className="text-xs font-semibold tone-gold flex items-center justify-between">
              <span>
                {searchingGlobal
                  ? `✦ 正在跨 ${tableCount} 座典籍資料庫即時檢索…`
                  : `✦ 跨 ${tableCount} 座資料庫即時檢索命中（${globalHits.length} 筆，點擊卡片直達分類）`}
              </span>
              {searchingGlobal && <Loader2 className="w-3 h-3 animate-spin" />}
            </div>
            {groupedGlobalHits.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {groupedGlobalHits.map((g) => (
                  <button
                    key={g.tab}
                    type="button"
                    onClick={() => selectTab(g.tab)}
                    className="text-xs px-2 py-0.5 rounded-full pill-gold font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    {g.label} ({g.count})
                  </button>
                ))}
              </div>
            )}
            {globalHits.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[196px] overflow-y-auto overscroll-contain pr-0.5">
                {globalHits.slice(0, 8).map((hit) => (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => selectTab(hit.targetTab)}
                    className="w-full text-left surface-card rounded-lg p-2 text-[length:var(--type-meta)] space-y-0.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold tone-indigo truncate">{hit.source}</div>
                    <div className="font-bold truncate">{hit.title}</div>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-snug">
                      {hit.snippet}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contextual Sub-Filters — Full Wrap, Zero Horizontal Scroll */}
        {libTab === "glossary" && (
          <>
            <label className="flex sm:hidden items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
              分類
              <select
                aria-label="術語分類"
                value={cat}
                onChange={(e) => { setCat(e.target.value as typeof cat); setVisibleCount(12); }}
                className="flex-1 min-h-[44px] rounded-xl surface-elevated px-3 text-base text-[var(--text-main)]"
              >
                {CATEGORIES.map((c) => {
                  const cnt = c === "全部" ? glossaryList.length : glossaryList.filter((x) => x.category === c).length;
                  return <option key={c} value={c}>{c}（{cnt}）</option>;
                })}
              </select>
            </label>
            <div className="hidden sm:flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => {
                const cnt =
                  c === "全部"
                    ? glossaryList.length
                    : glossaryList.filter((x) => x.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => { setCat(c); setVisibleCount(12); }}
                    className={`min-h-[40px] px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                      cat === c
                        ? "pill-cinnabar font-semibold"
                        : "surface-elevated text-[var(--text-muted)]"
                    }`}
                  >
                    {c} ({cnt})
                  </button>
                );
              })}
            </div>
          </>
        )}

        {libTab === "cycles" && (
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["fengshui", "玄空九星 & 八宅 (17)"],
                ["mountains24", "羅盤二十四山 (24)"],
                ["nakshatra27", "印度 27 月宿 (27)"],
                ["numprof", "生命靈數 & 希臘歲運 (33)"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setCyclesSub(k)}
                className={`min-h-[40px] px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                  cyclesSub === k
                    ? "pill-cinnabar font-semibold"
                    : "surface-elevated text-[var(--text-muted)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}

        {!sectionLoading && !sectionError && libTab === "tarot78" && (
          <div className="flex flex-wrap gap-1.5">
            {TAROT_SUIT_FILTERS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setTarotSuit(s.id)}
                className={`min-h-[40px] px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                  tarotSuit === s.id
                    ? "pill-cinnabar font-semibold"
                    : "surface-elevated text-[var(--text-muted)]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {!sectionLoading && !sectionError && libTab === "runes24" && (
          <div className="flex flex-wrap gap-1.5">
            {RUNE_AETT_FILTERS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setRuneAett(a)}
                className={`min-h-[40px] px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                  runeAett === a
                    ? "pill-cinnabar font-semibold"
                    : "surface-elevated text-[var(--text-muted)]"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        )}

        {!sectionLoading && !sectionError && libTab === "ziwei" && (
          <div className="flex flex-wrap gap-1.5">
            {ZIWEI_TIERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setZiweiTier(t)}
                className={`min-h-[40px] px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                  ziweiTier === t
                    ? "pill-cinnabar font-semibold"
                    : "surface-elevated text-[var(--text-muted)]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        {libTab === "numhd" && (
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["81num", "熊崎 81 數理全表 (81)"],
                ["hd36", "人類圖 36 通道全表 (36)"],
                ["astro12", "占星 12 星座守護表 (12)"],
                ["houses12", "占星 12 宮位實戰表 (12)"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setNumHdSub(k)}
                className={`min-h-[40px] px-3 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                  numHdSub === k
                    ? "pill-cinnabar font-semibold"
                    : "surface-elevated text-[var(--text-muted)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}
        {/* Active Tab Results */}
        {libTab !== "vault" && sectionError && (
          <div className="surface-elevated rounded-xl p-5 text-center space-y-2.5 border border-[var(--accent-cinnabar)]/40">
            <p className="text-xs font-semibold tone-cinnabar">{sectionError}</p>
            <button
              type="button"
              onClick={() => setRetryTick((n) => n + 1)}
              className="px-3 py-1.5 rounded-xl pill-gold text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              重新載入典籍資料
            </button>
          </div>
        )}

        {libTab !== "vault" && sectionLoading && !sectionError && (
          <div className="surface-elevated rounded-xl py-10 px-4 flex flex-col items-center justify-center gap-2.5 text-xs text-[var(--text-muted)]">
            <Loader2 className="w-5 h-5 animate-spin tone-gold" />
            <span>正由伺服器按需載入典籍資料庫（支援離線快取）…</span>
          </div>
        )}

        {/* TAB 1: Glossary */}
        {!sectionLoading && !sectionError && libTab === "glossary" && (
          <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)] text-[var(--text-muted)] pb-0.5">
            <span>
              顯示 <strong className="text-[var(--text-main)] font-mono tabular-nums">{filteredGlossary.length}</strong> / {glossaryList.length} 筆術語 · 點「詳解」慢慢讀
            </span>
            {(cat !== "全部" || query.trim() !== "") && (
              <button
                type="button"
                onClick={() => {
                  setCat("全部");
                  setQuery("");
                }}
                className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-main)] font-semibold cursor-pointer"
              >
                重設篩選
              </button>
            )}
          </div>
        )}
        {!sectionLoading && !sectionError && libTab === "glossary" &&
          (filteredGlossary.length > 0 ? (
            <>
              {filteredGlossary.slice(0, visibleCount).map((item) => (
                <article
                  key={item.term}
                  className="surface-elevated rounded-2xl px-4 py-4 sm:p-5 space-y-2.5 [content-visibility:auto] [contain-intrinsic-size:auto_180px]"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <h4 className="font-serif-editorial font-bold text-base sm:text-lg leading-snug tone-cinnabar">
                      {item.term}
                    </h4>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.sourceBook && (
                        <span className="text-[length:var(--type-meta)] px-2 py-1 rounded-full pill-gold font-medium">
                          {item.sourceBook}
                        </span>
                      )}
                      <span className="text-[length:var(--type-meta)] px-2 py-1 rounded-full surface-card text-[var(--text-muted)]">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm sm:text-[15px] font-semibold leading-[1.75] text-[var(--text-main)]">{item.short}</p>
                  <details open={query.trim().length > 0} className="group">
                    <summary className="min-h-[40px] flex items-center text-xs font-semibold tone-gold cursor-pointer touch-manipulation list-none [&::-webkit-details-marker]:hidden">
                      詳解與實戰判讀
                      <span aria-hidden="true" className="ml-1.5 transition-transform group-open:rotate-90">›</span>
                    </summary>
                    <div className="space-y-2.5 pt-1">
                      <p className="text-[13.5px] sm:text-sm text-[var(--text-muted)] leading-[1.85]">{item.detail}</p>
                      <div className="text-[13px] leading-[1.75] px-3.5 py-2.5 rounded-xl pill-gold font-medium">
                        <span className="font-bold mr-1">實戰判讀：</span>{item.practicalTip}
                      </div>
                    </div>
                  </details>
                </article>
              ))}
              {visibleCount < filteredGlossary.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + 12)}
                  className="w-full min-h-[48px] rounded-xl surface-elevated border border-[var(--border-subtle)] text-sm font-bold cursor-pointer touch-manipulation"
                >
                  展開更多術語（已顯示 {Math.min(visibleCount, filteredGlossary.length)} / {filteredGlossary.length}）
                </button>
              )}
            </>
          ) : (
            <p className="text-center text-sm text-[var(--text-muted)] py-8 leading-relaxed">
              查無符合「{query}」的術語條目，請嘗試切換其他典籍分頁。
            </p>
          ))}

        {/* TABS: Cycles / ZiWei / I-Ching / 60 Jiazi / 81-Num & HD / Tarot 78 / Runes 24 */}
        {!sectionLoading &&
          !sectionError &&
          libTab !== "glossary" &&
          libTab !== "canons" &&
          libTab !== "vault" && (
            <GlossaryCyclesAndSystemsTabs
              libTab={libTab}
              q={q}
              cyclesSub={cyclesSub}
              numHdSub={numHdSub}
              ziweiTier={ziweiTier}
              tarotSuit={tarotSuit}
              runeAett={runeAett}
              cyclesData={cyclesData}
              ziweiData={ziweiData}
              ichingData={ichingData}
              jiaziData={jiaziData}
              numHdData={numHdData}
              tarotData={tarotData}
              runesData={runesData}
            />
          )}

        {/* TAB: Classical Books Interactive Bookshelf (14 Classical Canons, 590+ records) */}
        {libTab === "canons" && (
          <GlossaryCanonsTab
            canonBook={canonBook}
            onSelectCanonBook={setCanonBook}
            canonBooksData={canonBooksData}
            query={query}
            sectionLoading={sectionLoading}
            sectionError={sectionError}
          />
        )}

        {/* TAB: Hybrid IndexedDB Local Vault Manager & Skills Registry */}
        {libTab === "vault" && (
          <GlossaryVaultTab
            metaData={metaData}
            tableCount={tableCount}
            totalRecordCount={totalRecordCount}
            kangxiCharCount={kangxiCharCount}
            skillCount={skillCount}
          />
        )}
      </div>
    </AppDialog>
  );
}
