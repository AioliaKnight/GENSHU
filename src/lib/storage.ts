/**
 * Hybrid IndexedDB + localStorage Vault Manager (v3.0) for MingLi Studio.
 * - Zero-latency synchronous reads via localStorage mirror
 * - High-capacity asynchronous persistence via IndexedDB (kv_mirror + unified divination_logs + analysis_cache)
 * - Automatic v2 -> v3 backup compatibility with FNV-1a integrity checksum & merge/overwrite restore
 * - Cross-tab BroadcastChannel synchronization
 */

import {
  broadcastVaultChange,
  getVaultStorageHealth,
  idbClearAllStores,
  idbClearAnalysisCache,
  idbDeleteDivinationLog,
  idbDeleteKV,
  idbGetAllKV,
  idbGetCachedAnalysis,
  idbListDivinationLogs,
  idbPutKV,
  idbSetCachedAnalysis,
  idbSetMeta,
  idbSyncDivinationLogsForKind,
  subscribeVaultChanges,
  type DivinationKind,
  type UnifiedDivinationLog,
  type VaultStorageHealth,
} from "./vaultDB";

import {
  STORAGE_KEYS,
  computeSnapshotChecksum,
  computeVaultChecksumHex,
  isAllowedExtendedVaultKey,
  validateVaultSnapshotPayload,
  type MingliVaultSnapshot,
  type StorageKeyValue,
} from "./vaultSnapshot";

export type { DivinationKind, UnifiedDivinationLog, VaultStorageHealth, MingliVaultSnapshot, StorageKeyValue };
export {
  STORAGE_KEYS,
  getVaultStorageHealth,
  idbClearAnalysisCache,
  idbListDivinationLogs,
  subscribeVaultChanges,
};

function fnv1aHex(str: string): string {
  return computeVaultChecksumHex(str);
}

function parseTimestamp(str?: string): number {
  if (!str) return Date.now();
  const normalized = str.replace(" ", "T");
  const ms = Date.parse(normalized);
  return Number.isFinite(ms) ? ms : Date.now();
}

/**
 * Extracts normalized UnifiedDivinationLog items whenever history keys update
 */
function extractLogsFromKey(key: string, value: unknown): { kind: DivinationKind; logs: UnifiedDivinationLog[] } | null {
  if (key === STORAGE_KEYS.TAROT_HISTORY && Array.isArray(value)) {
    const logs: UnifiedDivinationLog[] = value.map((item: Record<string, unknown>, idx) => {
      const castTime = String(item.castTime || "");
      const spreadName = String(item.spreadName || "偉特塔羅").split("（")[0];
      const motto = item.energyMotto ? ` · ${String(item.energyMotto)}` : "";
      const cards = Array.isArray(item.cards)
        ? item.cards.map((c: Record<string, unknown>) => String(c.name || "")).filter(Boolean).join(" → ")
        : "";
      return {
        id: `tarot:${castTime || idx}`,
        kind: "tarot",
        title: `${spreadName}${motto}`,
        question: String(item.question || "塔羅占卜"),
        summary: cards || String(item.synthesisVerdict || "").slice(0, 80),
        note: typeof item.userNote === "string" && item.userNote.trim() ? item.userNote.trim() : undefined,
        createdAt: castTime || "近期",
        sortTs: parseTimestamp(castTime) - idx,
      };
    });
    return { kind: "tarot", logs };
  }

  if (key === STORAGE_KEYS.RUNES_HISTORY && Array.isArray(value)) {
    const logs: UnifiedDivinationLog[] = value.map((item: Record<string, unknown>, idx) => {
      const castTime = String(item.castTime || "");
      const spreadName = String(item.spreadName || "北歐盧恩").split("（")[0];
      const drawn = Array.isArray(item.drawn)
        ? item.drawn.map((d: Record<string, unknown>) => `${String(d.glyph || "")}${String(d.nameZh || "")}`).join(" · ")
        : "";
      return {
        id: `runes:${castTime || idx}`,
        kind: "runes",
        title: `盧恩・${spreadName}`,
        question: String(item.question || "盧恩神諭"),
        summary: drawn || String(item.synthesis || "").slice(0, 80),
        createdAt: castTime || "近期",
        sortTs: parseTimestamp(castTime) - idx,
      };
    });
    return { kind: "runes", logs };
  }

  if (key === STORAGE_KEYS.LIUYAO_HISTORY && Array.isArray(value)) {
    const logs: UnifiedDivinationLog[] = value.map((item: Record<string, unknown>, idx) => {
      const castTime = String(item.castTime || "");
      const baseHex = (item.baseHex as Record<string, unknown> | undefined)?.name || "本卦";
      const changedHex = (item.changedHex as Record<string, unknown> | undefined)?.name;
      return {
        id: `liuyao:${castTime || idx}`,
        kind: "liuyao",
        title: changedHex ? `六爻・${String(baseHex)} 之 ${String(changedHex)}` : `六爻・${String(baseHex)}`,
        question: String(item.question || "周易占決"),
        summary: String(item.verdict || item.summary || "").slice(0, 90),
        createdAt: castTime || "近期",
        sortTs: parseTimestamp(castTime) - idx,
      };
    });
    return { kind: "liuyao", logs };
  }

  return null;
}

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;

  // 1. Primary high-capacity IndexedDB write + unified journal sync (async, non-blocking)
  void idbPutKV(key, value);
  const extracted = extractLogsFromKey(key, value);
  if (extracted) {
    void idbSyncDivinationLogsForKind(extracted.kind, extracted.logs);
  }
  broadcastVaultChange(key);

  // 2. Synchronous localStorage mirror (with safe array trim fallback on QuotaExceededError)
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    if (Array.isArray(value) && value.length > 6) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value.slice(0, 6)));
      } catch {
        // IndexedDB already holds the complete payload
      }
    }
  }
}

/**
 * Theme mode is the one value every page must read identically.
 * Historical writers disagreed: some stored raw `ink`, others JSON `"ink"`,
 * and Tarot used a separate `genshu_theme_mode` key — so the theme flipped
 * depending on which page wrote last. Canonical form is raw `ink` | `paper`
 * under STORAGE_KEYS.THEME; reads tolerate every legacy shape.
 */
export type ThemeMode = "paper" | "ink";

export function readThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "paper";
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEYS.THEME) ??
      window.localStorage.getItem("genshu_theme_mode");
    if (!raw) return "paper";
    const value = raw.replace(/^"+|"+$/g, "").trim().toLowerCase();
    return value === "ink" || value === "dark" ? "ink" : "paper";
  } catch {
    return "paper";
  }
}

export function writeThemeMode(mode: ThemeMode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.THEME, mode);
    window.localStorage.removeItem("genshu_theme_mode");
  } catch {
    // ignore storage errors
  }
  document.documentElement.classList.toggle("theme-ink", mode === "ink");
}

/** Apply the saved theme to <html> and report whether Yin is active. */
export function applySavedTheme(): boolean {
  const ink = readThemeMode() === "ink";
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("theme-ink", ink);
  }
  return ink;
}

export function removeStorage(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
  void idbDeleteKV(key);
  broadcastVaultChange(key);
}

export function clearAllMingliMemory(): void {
  if (typeof window === "undefined") return;
  const keysToRemove = new Set<string>(Object.values(STORAGE_KEYS));
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && (k.startsWith("mingli_") || k.startsWith("genshu_"))) {
        keysToRemove.add(k);
      }
    }
  } catch {
    // ignore storage enumeration errors
  }
  keysToRemove.forEach((k) => {
    try {
      window.localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
  void idbClearAllStores();
  broadcastVaultChange("clear_all");
}

/**
 * Bootstrap & bi-directional sync on browser startup:
 * - Migrates existing localStorage entries into IndexedDB & unified divination_logs
 * - Restores any IndexedDB-only entries back into localStorage mirror if needed
 */
let bootstrapped = false;
export async function bootstrapVaultDB(): Promise<void> {
  if (typeof window === "undefined" || bootstrapped) return;
  bootstrapped = true;

  try {
    const idbAll = await idbGetAllKV();
    for (const key of Object.values(STORAGE_KEYS)) {
      const lsRaw = window.localStorage.getItem(key);
      if (lsRaw !== null) {
        try {
          const parsed = JSON.parse(lsRaw);
          if (!(key in idbAll)) {
            await idbPutKV(key, parsed);
          }
          const extracted = extractLogsFromKey(key, parsed);
          if (extracted) {
            await idbSyncDivinationLogsForKind(extracted.kind, extracted.logs);
          }
        } catch {
          // plain string values like TIER
          if (!(key in idbAll)) await idbPutKV(key, lsRaw);
        }
      } else if (key in idbAll) {
        // Recover from IndexedDB into localStorage mirror
        try {
          const val = idbAll[key];
          window.localStorage.setItem(key, typeof val === "string" ? val : JSON.stringify(val));
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // non-fatal
  }
}

/**
 * 分析引擎版本（第二期信任修復）：引擎輸出語意有變（格局判定、大運事實、
 * 喜用來源等）就 bump 此值；cache key 與 isFreshSchema 雙重驗證，
 * 舊版快取自動失效，不會把修好的 bug 又從快取讀回來。
 */
export const ANALYSIS_ENGINE_VERSION = "engine-2026.12-phase2" as const;

/**
 * Deterministic cache key for /api/analyze results
 */
export function buildAnalysisCacheKey(input: {
  name?: string;
  formerName?: string;
  calendarType?: "solar" | "lunar";
  isLeapMonth?: boolean;
  unknownTime?: boolean;
  gender: string;
  date: string;
  time: string;
  latitude?: number;
  longitude?: number;
  targetYear?: number;
}): string {
  const sig = [
    "v13",
    ANALYSIS_ENGINE_VERSION,
    (input.name || "").trim(),
    (input.formerName || "").trim(),
    input.calendarType || "solar",
    input.isLeapMonth ? "leap" : "std",
    input.unknownTime ? "notime" : "exact",
    input.gender,
    input.date,
    input.time,
    Number(input.latitude ?? 25.03).toFixed(2),
    Number(input.longitude ?? 121.56).toFixed(2),
    String(input.targetYear || new Date().getFullYear()),
  ].join("|");
  return `chart_${fnv1aHex(sig)}`;
}

export async function getCachedChartAnalysis<T>(cacheKey: string): Promise<T | null> {
  return idbGetCachedAnalysis<T>(cacheKey);
}

export async function setCachedChartAnalysis(
  cacheKey: string,
  profileLabel: string,
  payload: unknown
): Promise<void> {
  return idbSetCachedAnalysis(cacheKey, profileLabel, payload);
}

/**
 * Delete a single unified divination log entry & keep its underlying history array in sync
 */
export async function deleteUnifiedDivinationRecord(log: UnifiedDivinationLog): Promise<void> {
  await idbDeleteDivinationLog(log.id);
  if (typeof window === "undefined") return;

  if (log.kind === "tarot") {
    const arr = readStorage<Record<string, unknown>[]>(STORAGE_KEYS.TAROT_HISTORY, []);
    const next = arr.filter((item) => `tarot:${String(item.castTime || "")}` !== log.id);
    if (next.length !== arr.length) writeStorage(STORAGE_KEYS.TAROT_HISTORY, next);
  } else if (log.kind === "runes") {
    const arr = readStorage<Record<string, unknown>[]>(STORAGE_KEYS.RUNES_HISTORY, []);
    const next = arr.filter((item) => `runes:${String(item.castTime || "")}` !== log.id);
    if (next.length !== arr.length) writeStorage(STORAGE_KEYS.RUNES_HISTORY, next);
  } else if (log.kind === "liuyao") {
    const arr = readStorage<Record<string, unknown>[]>(STORAGE_KEYS.LIUYAO_HISTORY, []);
    const next = arr.filter((item) => `liuyao:${String(item.castTime || "")}` !== log.id);
    if (next.length !== arr.length) writeStorage(STORAGE_KEYS.LIUYAO_HISTORY, next);
  }
}

export interface MingliVaultStats {
  savedProfiles: number;
  tarotRecords: number;
  runesRecords: number;
  liuyaoRecords: number;
  extendedKeysCount: number;
  totalBytes: number;
  totalKB: string;
}

export function getVaultStats(): MingliVaultStats {
  if (typeof window === "undefined") {
    return {
      savedProfiles: 0,
      tarotRecords: 0,
      runesRecords: 0,
      liuyaoRecords: 0,
      extendedKeysCount: 0,
      totalBytes: 0,
      totalKB: "0.0",
    };
  }

  let totalBytes = 0;
  for (const key of Object.values(STORAGE_KEYS)) {
    const raw = window.localStorage.getItem(key);
    if (raw) totalBytes += raw.length * 2;
  }

  let extendedKeysCount = 0;
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && isAllowedExtendedVaultKey(k)) {
        const raw = window.localStorage.getItem(k);
        if (raw) {
          totalBytes += raw.length * 2;
          extendedKeysCount += 1;
        }
      }
    }
  } catch {
    // ignore enumeration errors
  }

  const countArr = (key: string) => {
    const v = readStorage<unknown[]>(key, []);
    return Array.isArray(v) ? v.length : 0;
  };

  return {
    savedProfiles: countArr(STORAGE_KEYS.SAVED_PROFILES),
    tarotRecords: countArr(STORAGE_KEYS.TAROT_HISTORY),
    runesRecords: countArr(STORAGE_KEYS.RUNES_HISTORY),
    liuyaoRecords: countArr(STORAGE_KEYS.LIUYAO_HISTORY),
    extendedKeysCount,
    totalBytes,
    totalKB: (totalBytes / 1024).toFixed(1),
  };
}

export function exportMingliVault(): MingliVaultSnapshot {
  const entries: Partial<Record<StorageKeyValue, unknown>> = {};
  const extendedEntries: Record<string, unknown> = {};
  if (typeof window !== "undefined") {
    for (const key of Object.values(STORAGE_KEYS)) {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        try {
          entries[key] = JSON.parse(raw);
        } catch {
          entries[key] = raw;
        }
      }
    }
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (!k || !isAllowedExtendedVaultKey(k)) continue;
        const raw = window.localStorage.getItem(k);
        if (raw !== null) {
          try {
            extendedEntries[k] = JSON.parse(raw);
          } catch {
            extendedEntries[k] = raw;
          }
        }
      }
    } catch {
      // ignore enumeration errors
    }
  }
  const hasExtended = Object.keys(extendedEntries).length > 0;
  const exportedAt = new Date().toISOString();
  const checksum = computeSnapshotChecksum(entries, hasExtended ? extendedEntries : undefined);
  void idbSetMeta("lastExportAt", exportedAt);

  return {
    schema: "mingli-studio-vault-v3",
    schemaVersion: 3,
    exportedAt,
    checksum,
    entries,
    ...(hasExtended ? { extendedEntries } : {}),
  };
}

/**
 * Exports all divination journals & personal notes as a clean Obsidian/Notion-ready Markdown archive
 */
export async function exportDivinationJournalMarkdown(): Promise<string> {
  const logs = await idbListDivinationLogs("all");
  const kindLabels: Record<DivinationKind, string> = {
    tarot: "偉特塔羅",
    runes: "北歐盧恩",
    liuyao: "京房六爻",
  };
  const lines: string[] = [
    `# GENSHU · 玄樞 · 個人占卜覺察日誌彙編`,
    ``,
    `- 匯出時間：${new Date().toLocaleString("zh-TW")}`,
    `- 總計紀錄：${logs.length} 筆（100% 離線本機資料庫匯出）`,
    ``,
    `---`,
    ``,
  ];
  if (logs.length === 0) {
    lines.push(`目前尚無已儲存之占卜紀錄。`);
  } else {
    for (const item of logs) {
      lines.push(`## [${kindLabels[item.kind]}] ${item.title}`);
      lines.push(`- **時間**：${item.createdAt}`);
      lines.push(`- **提問**：${item.question}`);
      if (item.summary) lines.push(`- **摘要**：${item.summary}`);
      if (item.note) lines.push(`- **覺察筆記**：${item.note}`);
      lines.push(``);
    }
  }
  return lines.join("\n");
}

function mergeArrayByKey(existing: unknown, incoming: unknown, keyField: string, maxItems = 24): unknown[] {
  const a = Array.isArray(existing) ? existing : [];
  const b = Array.isArray(incoming) ? incoming : [];
  const seen = new Set<string>();
  const out: unknown[] = [];
  for (const item of [...b, ...a]) {
    const k =
      item && typeof item === "object" && keyField in item
        ? String((item as Record<string, unknown>)[keyField])
        : JSON.stringify(item);
    if (!seen.has(k)) {
      seen.add(k);
      out.push(item);
    }
  }
  return out.slice(0, maxItems);
}

export function importMingliVault(
  jsonText: string,
  mode: "overwrite" | "merge" = "overwrite"
): { ok: boolean; importedKeys: number; message: string } {
  if (typeof window === "undefined") {
    return { ok: false, importedKeys: 0, message: "僅支援於瀏覽器端匯入資料庫" };
  }
  try {
    const parsedRaw = JSON.parse(jsonText);
    const validated = validateVaultSnapshotPayload(parsedRaw);
    if (!validated.ok) {
      return { ok: false, importedKeys: 0, message: validated.error };
    }

    const { entries, extendedEntries } = validated.snapshot;
    let count = 0;

    for (const [k, v] of Object.entries(entries)) {
      if (v === undefined) continue;
      if (mode === "merge") {
        if (k === STORAGE_KEYS.SAVED_PROFILES) {
          writeStorage(k, mergeArrayByKey(readStorage(k, []), v, "id", 30));
        } else if (
          k === STORAGE_KEYS.TAROT_HISTORY ||
          k === STORAGE_KEYS.RUNES_HISTORY ||
          k === STORAGE_KEYS.LIUYAO_HISTORY
        ) {
          writeStorage(k, mergeArrayByKey(readStorage(k, []), v, "castTime", 30));
        } else {
          writeStorage(k, v);
        }
      } else {
        writeStorage(k, v);
      }
      count += 1;
    }

    if (extendedEntries) {
      for (const [k, v] of Object.entries(extendedEntries)) {
        if (!isAllowedExtendedVaultKey(k) || v === undefined) continue;
        try {
          if (mode === "merge" && k === "genshu_daily_ema_entries_v1") {
            const existingRaw = window.localStorage.getItem(k);
            const existingArr = existingRaw ? JSON.parse(existingRaw) : [];
            const merged = mergeArrayByKey(existingArr, v, "dateKey", 60);
            window.localStorage.setItem(k, JSON.stringify(merged));
          } else {
            window.localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
          }
          broadcastVaultChange(k);
          count += 1;
        } catch {
          // non-fatal quota error on extended key
        }
      }
    }

    return {
      ok: true,
      importedKeys: count,
      message:
        mode === "merge"
          ? `已成功合併還原 ${count} 組資料庫分區（保留既有紀錄並去重合併）`
          : `已成功覆蓋還原 ${count} 組命盤與占卜資料庫（立即全面生效）`,
    };
  } catch {
    return { ok: false, importedKeys: 0, message: "JSON 解析失敗，請確認檔案未損毀" };
  }
}
