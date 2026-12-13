import type { BirthInput, UnifiedAnalysisResponse } from "@/lib/types";

interface CacheEntry {
  result: UnifiedAnalysisResponse;
  createdAt: number;
}

export interface AnalysisCacheStats {
  size: number;
  maxEntries: number;
  ttlMs: number;
  hits: number;
  misses: number;
  hitRate: number;
}

const DEFAULT_MAX_ENTRIES = 128;
const DEFAULT_TTL_MS = 15 * 60 * 1000; // 15 minutes

/**
 * Deterministic Server-Side LRU Analysis Cache (GENSHU Engine Architecture v3.4)
 *
 * Eliminates redundant 10-system ephemeris & classical DB recomputation when users
 * switch tabs, reload, or toggle saved profiles within the same session window.
 * Bounded LRU eviction guarantees zero unbounded memory growth.
 */
export class DeterministicAnalysisCache {
  private readonly store = new Map<string, CacheEntry>();
  private readonly maxEntries: number;
  private readonly ttlMs: number;
  private hits = 0;
  private misses = 0;

  constructor(maxEntries = DEFAULT_MAX_ENTRIES, ttlMs = DEFAULT_TTL_MS) {
    this.maxEntries = Math.max(8, maxEntries);
    this.ttlMs = Math.max(1000, ttlMs);
  }

  static buildKey(input: BirthInput): string {
    const norm = [
      (input.name || "緣主").trim(),
      (input.formerName || "").trim(),
      input.calendarType || "solar",
      input.isLeapMonth ? "1" : "0",
      input.unknownTime ? "1" : "0",
      input.date,
      input.unknownTime ? "12:00" : input.time,
      input.gender || "male",
      (input.city || "台北").trim(),
      Number(input.longitude ?? 121.56).toFixed(2),
      Number(input.latitude ?? 25.03).toFixed(2),
      Number(input.timezoneOffset ?? 8).toFixed(1),
      String(input.targetYear ?? new Date().getFullYear()),
    ];
    return norm.join("|");
  }

  get(key: string): UnifiedAnalysisResponse | null {
    const entry = this.store.get(key);
    if (!entry) {
      this.misses += 1;
      return null;
    }
    if (Date.now() - entry.createdAt > this.ttlMs) {
      this.store.delete(key);
      this.misses += 1;
      return null;
    }
    // Refresh LRU recency by re-inserting at the tail of Map
    this.store.delete(key);
    this.store.set(key, entry);
    this.hits += 1;
    return entry.result;
  }

  set(key: string, result: UnifiedAnalysisResponse): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxEntries) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, { result, createdAt: Date.now() });
  }

  getOrCompute(
    input: BirthInput,
    compute: (normalized: BirthInput) => UnifiedAnalysisResponse
  ): { result: UnifiedAnalysisResponse; cacheStatus: "HIT" | "MISS"; computeMs: number } {
    const key = DeterministicAnalysisCache.buildKey(input);
    const t0 = performance.now();
    const cached = this.get(key);
    if (cached) {
      return {
        result: cached,
        cacheStatus: "HIT",
        computeMs: Math.round((performance.now() - t0) * 100) / 100,
      };
    }
    const result = compute(input);
    this.set(key, result);
    return {
      result,
      cacheStatus: "MISS",
      computeMs: Math.round((performance.now() - t0) * 100) / 100,
    };
  }

  getStats(): AnalysisCacheStats {
    const total = this.hits + this.misses;
    return {
      size: this.store.size,
      maxEntries: this.maxEntries,
      ttlMs: this.ttlMs,
      hits: this.hits,
      misses: this.misses,
      hitRate: total > 0 ? Math.round((this.hits / total) * 1000) / 10 : 0,
    };
  }

  clear(): void {
    this.store.clear();
    this.hits = 0;
    this.misses = 0;
  }
}

export const sharedAnalysisCache = new DeterministicAnalysisCache();
