/**
 * Living-Chart Longitudinal Backup & Restore Utility
 *
 * Enables 1-click JSON export & verified restore of all local N=1 longitudinal
 * records (Daily EMA pulses, Facial/rPPG snapshots, Frozen Forecast Ledger,
 * and per-chart calibration states) with FNV-1a integrity verification and
 * strict `genshu_` key-prefix allowlisting.
 */

export const LIVING_CHART_BACKUP_VERSION = "genshu-living-backup-v1";

export const CORE_LIVING_STORAGE_KEYS = [
  "genshu_daily_ema_entries_v1",
  "genshu_facial_scan_latest_v1",
  "genshu_frozen_forecast_ledger_v1",
] as const;

export interface LivingChartBackupPayload {
  schemaVersion: typeof LIVING_CHART_BACKUP_VERSION;
  exportedAt: string;
  keyCount: number;
  checksum: string;
  records: Record<string, string>;
}

export interface LivingChartRestoreResult {
  ok: boolean;
  restoredCount: number;
  exportedAt?: string;
  error?: string;
}

function fnv1aHex(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function canonicalizeRecords(records: Record<string, string>): string {
  const keys = Object.keys(records).sort();
  return JSON.stringify(keys.map((k) => [k, records[k]]));
}

export function isAllowedLivingChartKey(key: string): boolean {
  if ((CORE_LIVING_STORAGE_KEYS as readonly string[]).includes(key)) return true;
  return key.startsWith("genshu_living_chart_") || key.startsWith("genshu_daily_ema_");
}

export function createLivingChartBackupPayload(
  rawRecords: Record<string, string>,
  exportedAt: string = new Date().toISOString(),
): LivingChartBackupPayload {
  const filtered: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawRecords)) {
    if (isAllowedLivingChartKey(k) && typeof v === "string") {
      filtered[k] = v;
    }
  }
  const canonical = canonicalizeRecords(filtered);
  return {
    schemaVersion: LIVING_CHART_BACKUP_VERSION,
    exportedAt,
    keyCount: Object.keys(filtered).length,
    checksum: fnv1aHex(canonical),
    records: filtered,
  };
}

export function parseAndValidateLivingChartBackup(rawJson: string): {
  valid: boolean;
  payload?: LivingChartBackupPayload;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawJson) as Partial<LivingChartBackupPayload>;
    if (!parsed || typeof parsed !== "object") {
      return { valid: false, error: "備份檔格式錯誤，無法解析為 JSON 物件。" };
    }
    if (parsed.schemaVersion !== LIVING_CHART_BACKUP_VERSION) {
      return { valid: false, error: "不支援的備份檔版本，請確認檔案來自GENSHU 玄樞活盤備份。" };
    }
    if (!parsed.records || typeof parsed.records !== "object") {
      return { valid: false, error: "備份檔缺少紀錄內容。" };
    }

    const sanitized: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed.records)) {
      if (isAllowedLivingChartKey(k) && typeof v === "string") {
        sanitized[k] = v;
      }
    }

    const expectedChecksum = fnv1aHex(canonicalizeRecords(sanitized));
    if (parsed.checksum !== expectedChecksum) {
      return { valid: false, error: "備份檔校驗碼不符，檔案可能已損毀或遭到修改。" };
    }

    return {
      valid: true,
      payload: {
        schemaVersion: LIVING_CHART_BACKUP_VERSION,
        exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : "",
        keyCount: Object.keys(sanitized).length,
        checksum: expectedChecksum,
        records: sanitized,
      },
    };
  } catch {
    return { valid: false, error: "無法讀取備份檔，請確認檔案為有效的 JSON 格式。" };
  }
}

export function exportLivingChartBackupFromBrowser(): LivingChartBackupPayload {
  const records: Record<string, string> = {};
  if (typeof window !== "undefined" && window.localStorage) {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && isAllowedLivingChartKey(key)) {
        const val = window.localStorage.getItem(key);
        if (val !== null) records[key] = val;
      }
    }
  }
  return createLivingChartBackupPayload(records);
}

export function restoreLivingChartBackupToBrowser(rawJson: string): LivingChartRestoreResult {
  const check = parseAndValidateLivingChartBackup(rawJson);
  if (!check.valid || !check.payload) {
    return { ok: false, restoredCount: 0, error: check.error };
  }
  if (typeof window === "undefined" || !window.localStorage) {
    return { ok: false, restoredCount: 0, error: "目前環境不支援瀏覽器本機儲存空間。" };
  }
  let count = 0;
  for (const [key, val] of Object.entries(check.payload.records)) {
    window.localStorage.setItem(key, val);
    count += 1;
  }
  return {
    ok: true,
    restoredCount: count,
    exportedAt: check.payload.exportedAt,
  };
}
