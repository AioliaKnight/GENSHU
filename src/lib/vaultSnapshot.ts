import { fnv1a32 } from "@/lib/utils/mathCore";

/**
 * Shared Pure Vault Snapshot Schema & Integrity Validator (Zero DOM imports)
 * Used identically by client (`src/lib/storage.ts`) and server (`/api/cloud/backup`).
 */

export const STORAGE_KEYS = {
  LAST_FORM: "mingli_last_form_v1",
  SAVED_PROFILES: "mingli_saved_profiles_v2",
  TIER: "mingli_demo_tier_v1",
  THEME: "mingli_theme_v1",
  ACTIVE_TAB: "mingli_active_tab_v1",
  WORKSPACE_MODE: "mingli_workspace_mode_v1",
  PRACTITIONER_SIG: "mingli_practitioner_sig_v1",
  CLIENT_NOTES: "mingli_client_notes_v1",
  ONBOARDING_STATE: "mingli_onboarding_state_v1",
  COMPAT_PARTNER: "mingli_compat_partner_v1",
  LIUYAO_HISTORY: "mingli_liuyao_history_v1",
  TAROT_HISTORY: "mingli_tarot_history_v1",
  RUNES_HISTORY: "mingli_runes_history_v1",
} as const;

export type StorageKeyValue = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export const VAULT_EXTENDED_STATIC_KEYS = [
  "mingli_naming_candidates_v1",
  "mingli_iching_moving_records_v1",
  "mingli_meihua_history_v1",
  "genshu_reading_lens_v1",
  "genshu_daily_ema_entries_v1",
  "genshu_frozen_forecast_ledger_v1",
  "genshu_lifeline_overlay_v1",
  "genshu_living_chart_pwa_reminder_v1",
  "genshu_nscm_v8_bandit_v1",
  "genshu_facial_scan_latest_v1",
  "genshu_active_mascot_v1",
] as const;

const CORE_KEY_SET = new Set<string>(Object.values(STORAGE_KEYS));
const EXTENDED_KEY_SET = new Set<string>(VAULT_EXTENDED_STATIC_KEYS);

export function isAllowedCoreVaultKey(key: string): key is StorageKeyValue {
  return CORE_KEY_SET.has(key);
}

const EPHEMERAL_TAROT_SESSION_KEYS = new Set<string>([
  "genshu_tarot_splash_seen_v1",
  "genshu_tarot_parent_host_v1",
]);

export function isAllowedExtendedVaultKey(key: string): boolean {
  if (EXTENDED_KEY_SET.has(key)) return true;
  if (key.length > 96) return false;
  if (EPHEMERAL_TAROT_SESSION_KEYS.has(key)) return false;
  return (
    key.startsWith("genshu_living_chart_") ||
    key.startsWith("genshu_daily_ema_") ||
    key.startsWith("genshu_tarot_")
  );
}

export interface MingliVaultSnapshot {
  schema: "mingli-studio-vault-v2" | "mingli-studio-vault-v3";
  schemaVersion?: number;
  exportedAt: string;
  checksum?: string;
  entries: Partial<Record<StorageKeyValue, unknown>>;
  /** Optional extended module records (Living Chart, Naming candidates, I-Ching/Meihua logs, Lens) */
  extendedEntries?: Record<string, unknown>;
}

export function computeVaultChecksumHex(str: string): string {
  return fnv1a32(str).toString(16).padStart(8, "0").toUpperCase();
}

export function computeSnapshotChecksum(
  entries: Partial<Record<StorageKeyValue, unknown>>,
  extendedEntries?: Record<string, unknown>
): string {
  const hasExtended = Boolean(extendedEntries && Object.keys(extendedEntries).length > 0);
  if (!hasExtended) {
    return computeVaultChecksumHex(JSON.stringify(entries));
  }
  return computeVaultChecksumHex(JSON.stringify({ entries, extendedEntries }));
}

export type VaultSnapshotValidationResult =
  | {
      ok: true;
      snapshot: MingliVaultSnapshot;
      checksum: string;
      profilesCount: number;
      recordsCount: number;
      totalKeys: number;
    }
  | { ok: false; error: string };

export function validateVaultSnapshotPayload(raw: unknown): VaultSnapshotValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "備份資料格式無效（必須為 JSON 物件）" };
  }

  const parsed = raw as Partial<MingliVaultSnapshot>;
  const validSchema =
    parsed.schema === "mingli-studio-vault-v3" || parsed.schema === "mingli-studio-vault-v2";
  if (!validSchema || !parsed.entries || typeof parsed.entries !== "object" || Array.isArray(parsed.entries)) {
    return {
      ok: false,
      error: "備份檔格式不符（僅接受 mingli-studio-vault-v2 或 v3 匯出檔）",
    };
  }

  if (
    parsed.extendedEntries !== undefined &&
    (typeof parsed.extendedEntries !== "object" || parsed.extendedEntries === null || Array.isArray(parsed.extendedEntries))
  ) {
    return { ok: false, error: "備份檔擴充欄位格式不正確" };
  }

  const expectedChecksum = computeSnapshotChecksum(parsed.entries, parsed.extendedEntries);
  if (parsed.schema === "mingli-studio-vault-v3" && parsed.checksum) {
    const legacyChecksum = computeVaultChecksumHex(JSON.stringify(parsed.entries));
    if (parsed.checksum !== expectedChecksum && parsed.checksum !== legacyChecksum) {
      return {
        ok: false,
        error: "備份檔完整性校驗碼（Checksum）不符，檔案可能已被修改或損毀",
      };
    }
  }

  // Filter strictly to allowlisted keys for defense-in-depth
  const cleanEntries: Partial<Record<StorageKeyValue, unknown>> = {};
  let totalKeys = 0;
  for (const [k, v] of Object.entries(parsed.entries)) {
    if (isAllowedCoreVaultKey(k) && v !== undefined) {
      cleanEntries[k] = v;
      totalKeys += 1;
    }
  }

  const cleanExtended: Record<string, unknown> = {};
  if (parsed.extendedEntries) {
    for (const [k, v] of Object.entries(parsed.extendedEntries)) {
      if (isAllowedExtendedVaultKey(k) && v !== undefined) {
        cleanExtended[k] = v;
        totalKeys += 1;
      }
    }
  }

  const countArray = (v: unknown) => (Array.isArray(v) ? v.length : 0);
  const profilesCount = countArray(cleanEntries[STORAGE_KEYS.SAVED_PROFILES]);
  const recordsCount =
    countArray(cleanEntries[STORAGE_KEYS.TAROT_HISTORY]) +
    countArray(cleanEntries[STORAGE_KEYS.RUNES_HISTORY]) +
    countArray(cleanEntries[STORAGE_KEYS.LIUYAO_HISTORY]) +
    countArray(cleanExtended["mingli_iching_moving_records_v1"]) +
    countArray(cleanExtended["mingli_meihua_history_v1"]) +
    countArray(cleanExtended["genshu_daily_ema_entries_v1"]);

  const exportedAt =
    typeof parsed.exportedAt === "string" && parsed.exportedAt.length >= 10
      ? parsed.exportedAt
      : new Date().toISOString();

  const finalChecksum = computeSnapshotChecksum(
    cleanEntries,
    Object.keys(cleanExtended).length > 0 ? cleanExtended : undefined
  );

  return {
    ok: true,
    snapshot: {
      schema: "mingli-studio-vault-v3",
      schemaVersion: 3,
      exportedAt,
      checksum: finalChecksum,
      entries: cleanEntries,
      ...(Object.keys(cleanExtended).length > 0 ? { extendedEntries: cleanExtended } : {}),
    },
    checksum: finalChecksum,
    profilesCount,
    recordsCount,
    totalKeys,
  };
}

function extractRecordIdentity(item: unknown, fallbackIndex: number): string {
  if (item && typeof item === "object" && !Array.isArray(item)) {
    const rec = item as Record<string, unknown>;
    if (typeof rec.id === "string" && rec.id.trim()) return `id:${rec.id.trim()}`;
    if (typeof rec.createdAt === "string" && rec.createdAt.trim()) return `at:${rec.createdAt.trim()}`;
    if (typeof rec.timestamp === "string" && rec.timestamp.trim()) return `ts:${rec.timestamp.trim()}`;
    if (typeof rec.date === "string" && typeof rec.label === "string") return `dl:${rec.label}:${rec.date}`;
  }
  return `hash:${computeVaultChecksumHex(JSON.stringify(item) ?? String(fallbackIndex))}`;
}

function extractRecordTimestamp(item: unknown): number {
  if (item && typeof item === "object" && !Array.isArray(item)) {
    const rec = item as Record<string, unknown>;
    const raw = rec.updatedAt ?? rec.createdAt ?? rec.timestamp ?? rec.savedAt ?? rec.date;
    if (typeof raw === "number" && Number.isFinite(raw)) return raw;
    if (typeof raw === "string") {
      const parsed = Date.parse(raw);
      if (!Number.isNaN(parsed)) return parsed;
    }
  }
  return 0;
}

function mergeArrayRecords(localArr: unknown[], remoteArr: unknown[], maxItems = 300): unknown[] {
  const merged = new Map<string, { item: unknown; ts: number; order: number }>();
  let order = 0;

  // Seed with remote items first, then overlay local items (keeping whichever is newer on ID collision)
  for (let i = 0; i < remoteArr.length; i += 1) {
    const item = remoteArr[i];
    const key = extractRecordIdentity(item, i);
    merged.set(key, { item, ts: extractRecordTimestamp(item), order: order++ });
  }
  for (let i = 0; i < localArr.length; i += 1) {
    const item = localArr[i];
    const key = extractRecordIdentity(item, i);
    const localTs = extractRecordTimestamp(item);
    const existing = merged.get(key);
    if (!existing || localTs >= existing.ts) {
      merged.set(key, { item, ts: Math.max(localTs, existing?.ts ?? 0), order: existing?.order ?? order++ });
    }
  }

  return Array.from(merged.values())
    .sort((a, b) => (b.ts !== a.ts ? b.ts - a.ts : a.order - b.order))
    .slice(0, maxItems)
    .map((entry) => entry.item);
}

function mergeVaultValue(localVal: unknown, remoteVal: unknown): unknown {
  if (localVal === undefined) return remoteVal;
  if (remoteVal === undefined) return localVal;

  if (Array.isArray(localVal) && Array.isArray(remoteVal)) {
    return mergeArrayRecords(localVal, remoteVal);
  }

  if (
    localVal &&
    remoteVal &&
    typeof localVal === "object" &&
    typeof remoteVal === "object" &&
    !Array.isArray(localVal) &&
    !Array.isArray(remoteVal)
  ) {
    return {
      ...(remoteVal as Record<string, unknown>),
      ...(localVal as Record<string, unknown>),
    };
  }

  return localVal;
}

/**
 * Pure, conflict-safe merger for two vault snapshots (e.g. local device vs. newer remote cloud snapshot).
 * Deduplicates array logs/profiles by ID/timestamp, preserves remote-only keys, and recomputes FNV-1a checksum.
 */
export function mergeVaultSnapshots(
  local: MingliVaultSnapshot,
  remote: MingliVaultSnapshot
): MingliVaultSnapshot {
  const mergedEntries: Partial<Record<StorageKeyValue, unknown>> = {};
  const coreKeys = new Set<string>([
    ...Object.keys(remote.entries ?? {}),
    ...Object.keys(local.entries ?? {}),
  ]);

  for (const key of coreKeys) {
    if (!isAllowedCoreVaultKey(key)) continue;
    const val = mergeVaultValue(local.entries?.[key], remote.entries?.[key]);
    if (val !== undefined) {
      mergedEntries[key] = val;
    }
  }

  const mergedExtended: Record<string, unknown> = {};
  const extKeys = new Set<string>([
    ...Object.keys(remote.extendedEntries ?? {}),
    ...Object.keys(local.extendedEntries ?? {}),
  ]);

  for (const key of extKeys) {
    if (!isAllowedExtendedVaultKey(key)) continue;
    const val = mergeVaultValue(local.extendedEntries?.[key], remote.extendedEntries?.[key]);
    if (val !== undefined) {
      mergedExtended[key] = val;
    }
  }

  const hasExtended = Object.keys(mergedExtended).length > 0;
  const finalChecksum = computeSnapshotChecksum(
    mergedEntries,
    hasExtended ? mergedExtended : undefined
  );

  return {
    schema: "mingli-studio-vault-v3",
    schemaVersion: 3,
    exportedAt: new Date().toISOString(),
    checksum: finalChecksum,
    entries: mergedEntries,
    ...(hasExtended ? { extendedEntries: mergedExtended } : {}),
  };
}

/**
 * Extracts a standalone Tarot-scoped vault snapshot (`genshu_tarot_*` + `TAROT_HISTORY`)
 * for `user_vault_snapshots (app_scope = 'tarot')`.
 */
export function extractTarotScopedSnapshot(full: MingliVaultSnapshot): MingliVaultSnapshot {
  const tarotEntries: Partial<Record<StorageKeyValue, unknown>> = {};
  if (full.entries?.[STORAGE_KEYS.TAROT_HISTORY] !== undefined) {
    tarotEntries[STORAGE_KEYS.TAROT_HISTORY] = full.entries[STORAGE_KEYS.TAROT_HISTORY];
  }
  const tarotExtended: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(full.extendedEntries ?? {})) {
    if (k.startsWith("genshu_tarot_") && isAllowedExtendedVaultKey(k) && v !== undefined) {
      tarotExtended[k] = v;
    }
  }
  const hasExtended = Object.keys(tarotExtended).length > 0;
  const checksum = computeSnapshotChecksum(
    tarotEntries,
    hasExtended ? tarotExtended : undefined
  );
  return {
    schema: "mingli-studio-vault-v3",
    schemaVersion: 3,
    exportedAt: full.exportedAt || new Date().toISOString(),
    checksum,
    entries: tarotEntries,
    ...(hasExtended ? { extendedEntries: tarotExtended } : {}),
  };
}
