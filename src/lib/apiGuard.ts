import type { BirthInput, ElementName } from "@/lib/types";

/**
 * Shared API Security, Rate-Limiting, Payload Parsing & Validation Layer
 * Used across all Next.js App Router API endpoints in mingli-studio.
 */

export interface RateLimitOptions {
  /** Logical route bucket name (e.g., "analyze", "mcp") */
  namespace: string;
  /** Maximum requests allowed within the sliding window */
  limit: number;
  /** Sliding window duration in milliseconds */
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSec: number;
  headers: Record<string, string>;
}

const MAX_BUCKETS = 4000;
const rateLimitStore = new Map<string, number[]>();
let lastPruneAt = 0;

function pruneRateLimitStore(now: number, maxWindowMs: number): void {
  if (now - lastPruneAt < 30_000 && rateLimitStore.size < MAX_BUCKETS) return;
  lastPruneAt = now;
  const cutoff = now - maxWindowMs;
  for (const [key, timestamps] of rateLimitStore.entries()) {
    const fresh = timestamps.filter((t) => t > cutoff);
    if (fresh.length === 0) {
      rateLimitStore.delete(key);
    } else {
      rateLimitStore.set(key, fresh);
    }
  }
  // Hard cap protection against memory growth under distributed flood
  if (rateLimitStore.size > MAX_BUCKETS) {
    const excess = rateLimitStore.size - Math.floor(MAX_BUCKETS * 0.75);
    let removed = 0;
    for (const key of rateLimitStore.keys()) {
      rateLimitStore.delete(key);
      removed += 1;
      if (removed >= excess) break;
    }
  }
}

/** Extract best-effort client IP from standard reverse-proxy headers */
export function extractClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first && first.length <= 64) return first;
  }
  const realIp =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-vercel-forwarded-for");
  if (realIp) {
    const trimmed = realIp.trim();
    if (trimmed && trimmed.length <= 64) return trimmed;
  }
  return "anonymous";
}

/** In-memory sliding-window rate limiter (per route namespace + client IP) */
export function checkRateLimit(
  request: Request,
  options: RateLimitOptions,
  now: number = Date.now()
): RateLimitResult {
  const { namespace, limit, windowMs } = options;
  pruneRateLimitStore(now, Math.max(windowMs, 60_000));

  const ip = extractClientIp(request);
  const isLoopbackIp =
    ip === "anonymous" ||
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "::ffff:127.0.0.1" ||
    ip === "localhost";
  if (process.env.GENSHU_E2E_LOCAL_BYPASS === "1" && isLoopbackIp) {
    const resetAt = now + windowMs;
    return {
      allowed: true,
      limit,
      remaining: limit,
      resetAt,
      retryAfterSec: 0,
      headers: {
        "X-RateLimit-Limit": String(limit),
        "X-RateLimit-Remaining": String(limit),
        "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
      },
    };
  }
  const bucketKey = `${namespace}:${ip}`;
  const cutoff = now - windowMs;

  const existing = rateLimitStore.get(bucketKey) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= limit) {
    const oldest = active[0] ?? now;
    const resetAt = oldest + windowMs;
    const retryAfterSec = Math.max(1, Math.ceil((resetAt - now) / 1000));
    rateLimitStore.set(bucketKey, active);
    return {
      allowed: false,
      limit,
      remaining: 0,
      resetAt,
      retryAfterSec,
      headers: {
        "X-RateLimit-Limit": String(limit),
        "X-RateLimit-Remaining": "0",
        "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
        "Retry-After": String(retryAfterSec),
      },
    };
  }

  active.push(now);
  rateLimitStore.set(bucketKey, active);

  const remaining = Math.max(0, limit - active.length);
  const resetAt = (active[0] ?? now) + windowMs;
  return {
    allowed: true,
    limit,
    remaining,
    resetAt,
    retryAfterSec: 0,
    headers: {
      "X-RateLimit-Limit": String(limit),
      "X-RateLimit-Remaining": String(remaining),
      "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
    },
  };
}

/** Reset rate limit store (intended for unit tests only) */
export function __resetRateLimitStoreForTests(): void {
  rateLimitStore.clear();
  lastPruneAt = 0;
}

export function rateLimitExceededResponse(rl: RateLimitResult): Response {
  return Response.json(
    {
      error: `請求過於頻繁，請於 ${rl.retryAfterSec} 秒後再試`,
    },
    {
      status: 429,
      headers: rl.headers,
    }
  );
}

export type ParsedJsonResult<T extends Record<string, unknown> = Record<string, unknown>> =
  | { ok: true; data: T }
  | { ok: false; status: 400 | 413; error: string };

/**
 * Safely parse a JSON object request body with byte-size protection.
 * Returns structured 400 / 413 errors instead of throwing 500.
 */
export async function parseJsonBody<T extends Record<string, unknown> = Record<string, unknown>>(
  request: Request,
  options?: { maxBytes?: number }
): Promise<ParsedJsonResult<T>> {
  const maxBytes = options?.maxBytes ?? 65_536;
  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    const parsedLen = Number(contentLength);
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: `請求內容超過上限（${Math.round(maxBytes / 1024)} KB）`,
      };
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return {
      ok: false,
      status: 400,
      error: "無法讀取請求內容",
    };
  }

  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: `請求內容超過上限（${Math.round(maxBytes / 1024)} KB）`,
    };
  }

  if (!rawText.trim()) {
    return {
      ok: false,
      status: 400,
      error: "請求內容不可為空",
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      status: 400,
      error: "請求內容必須為有效的 JSON 格式",
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      ok: false,
      status: 400,
      error: "請求內容必須為 JSON 物件",
    };
  }

  return { ok: true, data: parsed as T };
}

/** Return a safe client-facing error response without leaking internal stack or runtime errors */
export function apiErrorResponse(
  status: number,
  publicMessage: string,
  extraHeaders?: Record<string, string>
): Response {
  return Response.json(
    { error: publicMessage },
    {
      status,
      headers: extraHeaders,
    }
  );
}

// ---------------------------------------------------------------------------
// Shared Domain Validators
// ---------------------------------------------------------------------------

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_24_RE = /^\d{2}:\d{2}$/;
export const VALID_ELEMENTS = new Set<ElementName>(["木", "火", "土", "金", "水"]);

/** Verify YYYY-MM-DD syntax, year bounds [minYear, maxYear], and actual calendar date validity */
export function isValidIsoDate(value: unknown, minYear = 1900, maxYear = 2100): value is string {
  if (typeof value !== "string" || !ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  if (y < minYear || y > maxYear || m < 1 || m > 12 || d < 1 || d > 31) return false;
  // Calendar rollover check (rejects 2025-02-31, 2025-04-31, non-leap 2025-02-29)
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Verify HH:mm 24-hour clock format */
export function isValidTime24(value: unknown): value is string {
  if (typeof value !== "string" || !TIME_24_RE.test(value)) return false;
  const [hh, mm] = value.split(":").map(Number);
  return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
}

export function clampFiniteNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function sanitizeText(value: unknown, maxLen: number, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

export type BirthInputValidationResult =
  | { ok: true; value: BirthInput }
  | { ok: false; error: string };

/** Unified BirthInput validator shared by /api/analyze and /api/compat-timing */
export function validateBirthInput(raw: unknown): BirthInputValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "請提供有效的出生資料物件" };
  }
  const body = raw as Partial<BirthInput>;

  const calendarType = body.calendarType === "lunar" ? "lunar" : "solar";
  // Lunar dates can have day 30 in month 2 (unlike Gregorian), so only enforce Gregorian rollover for solar
  if (typeof body.date !== "string" || !ISO_DATE_RE.test(body.date)) {
    return { ok: false, error: "請提供有效的出生日期（YYYY-MM-DD）" };
  }
  const [y, m, d] = body.date.split("-").map(Number);
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) {
    return { ok: false, error: "出生日期數值超出有效範圍（1900–2100）" };
  }
  if (calendarType === "solar" && !isValidIsoDate(body.date, 1900, 2100)) {
    return { ok: false, error: "提供的陽曆出生日期不存在，請檢查月份與日數" };
  }
  if (calendarType === "lunar" && d > 30) {
    return { ok: false, error: "農曆日期不可超過三十日" };
  }

  const time = body.unknownTime ? (isValidTime24(body.time) ? body.time : "12:00") : body.time;
  if (!isValidTime24(time)) {
    return { ok: false, error: "請提供有效的出生時間（HH:mm，00:00–23:59）" };
  }

  const currentYear = new Date().getFullYear();
  const targetYear = Math.floor(clampFiniteNumber(body.targetYear, 1900, 2150, currentYear));

  return {
    ok: true,
    value: {
      name: sanitizeText(body.name, 40, "緣主"),
      formerName: sanitizeText(body.formerName, 40, ""),
      calendarType,
      isLeapMonth: Boolean(body.isLeapMonth),
      unknownTime: Boolean(body.unknownTime),
      date: body.date,
      time,
      gender: body.gender === "female" ? "female" : "male",
      city: sanitizeText(body.city, 60, "台北"),
      longitude: clampFiniteNumber(body.longitude, -180, 180, 121.56),
      latitude: clampFiniteNumber(body.latitude, -90, 90, 25.03),
      timezoneOffset: clampFiniteNumber(body.timezoneOffset, -12, 14, 8),
      targetYear,
      siHuaSchool: body.siHuaSchool === "quanshu" ? "quanshu" : body.siHuaSchool === "zhongzhou" ? "zhongzhou" : undefined,
    },
  };
}
