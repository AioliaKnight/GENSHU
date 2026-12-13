import { NextResponse } from "next/server";
import { calculateAuspiciousDays, calculateCompatibility } from "@/lib/engines/multiSystemEngine";
import {
  buildCompatCacheKey,
  buildTimingCacheKey,
  sharedCompatCache,
  sharedTimingCache,
} from "@/lib/engines/analysisCache";
import {
  apiErrorResponse,
  checkRateLimit,
  isValidIsoDate,
  parseJsonBody,
  rateLimitExceededResponse,
  VALID_ELEMENTS,
  validateBirthInput,
} from "@/lib/apiGuard";
import type { ElementName } from "@/lib/types";

export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "compat-timing",
    limit: 30,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody(request, { maxBytes: 24_576 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const body = parsed.data;

  try {
    if (body.action === "compatibility") {
      const validA = validateBirthInput(body.personA);
      if (!validA.ok) {
        return apiErrorResponse(400, `甲方資料無效：${validA.error}`, rl.headers);
      }
      const validB = validateBirthInput(body.personB);
      if (!validB.ok) {
        return apiErrorResponse(400, `乙方資料無效：${validB.error}`, rl.headers);
      }

      const key = buildCompatCacheKey(validA.value, validB.value);
      const { result, cacheStatus, computeMs } = sharedCompatCache.getOrComputeByKey(key, () =>
        calculateCompatibility(validA.value, validB.value)
      );
      return NextResponse.json(result, {
        headers: {
          ...rl.headers,
          "X-Genshu-Cache": cacheStatus,
          "X-Genshu-Engine-Ms": String(computeMs),
          "Server-Timing": `compat;dur=${computeMs};desc="${cacheStatus}"`,
        },
      });
    }

    if (body.action === "timing") {
      const rawStart = isValidIsoDate(body.startDate, 1900, 2100)
        ? body.startDate
        : new Date().toISOString().slice(0, 10);
      const xiYong = Array.isArray(body.xiYong)
        ? body.xiYong
            .slice(0, 5)
            .filter((e: unknown): e is ElementName => VALID_ELEMENTS.has(e as ElementName))
        : [];
      const jiShen = Array.isArray(body.jiShen)
        ? body.jiShen
            .slice(0, 5)
            .filter((e: unknown): e is ElementName => VALID_ELEMENTS.has(e as ElementName))
        : [];
      const safeXi: ElementName[] = xiYong.length > 0 ? xiYong : ["木", "火"];
      const safeJi: ElementName[] = jiShen.length > 0 ? jiShen : ["金", "水"];
      const rawDays = Number(body.days);
      const days = Number.isFinite(rawDays) ? Math.min(14, Math.max(3, Math.floor(rawDays))) : 7;

      const key = buildTimingCacheKey(rawStart, safeXi, safeJi, days);
      const { result, cacheStatus, computeMs } = sharedTimingCache.getOrComputeByKey(key, () =>
        calculateAuspiciousDays(rawStart, safeXi, safeJi, days)
      );
      return NextResponse.json(
        { days: result },
        {
          headers: {
            ...rl.headers,
            "X-Genshu-Cache": cacheStatus,
            "X-Genshu-Engine-Ms": String(computeMs),
            "Server-Timing": `timing;dur=${computeMs};desc="${cacheStatus}"`,
          },
        }
      );
    }

    return apiErrorResponse(400, "無效的操作類型（僅支援 compatibility 或 timing）", rl.headers);
  } catch {
    return apiErrorResponse(500, "合盤或擇吉計算發生異常，請稍後再試", rl.headers);
  }
}
