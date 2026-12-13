import { NextResponse } from "next/server";
import { calculateAuspiciousDays, calculateCompatibility } from "@/lib/engines/multiSystemEngine";
import {
  buildCompatCacheKey,
  buildTimingCacheKey,
  sharedCompatCache,
  sharedTimingCache,
} from "@/lib/engines/analysisCache";
import type { BirthInput, ElementName } from "@/lib/types";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const VALID_ELEMENTS = new Set<ElementName>(["木", "火", "土", "金", "水"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (body.action === "compatibility") {
      const a = body.personA as BirthInput;
      const b = body.personB as BirthInput;
      if (!a?.date || !b?.date || !ISO_DATE_RE.test(a.date) || !ISO_DATE_RE.test(b.date)) {
        return NextResponse.json(
          { error: "請提供雙方有效的出生日期（YYYY-MM-DD）與時間" },
          { status: 400 }
        );
      }
      const key = buildCompatCacheKey(a, b);
      const { result, cacheStatus, computeMs } = sharedCompatCache.getOrComputeByKey(key, () =>
        calculateCompatibility(a, b)
      );
      return NextResponse.json(result, {
        headers: {
          "X-Genshu-Cache": cacheStatus,
          "X-Genshu-Engine-Ms": String(computeMs),
          "Server-Timing": `compat;dur=${computeMs};desc="${cacheStatus}"`,
        },
      });
    }

    if (body.action === "timing") {
      const rawStart =
        typeof body.startDate === "string" && ISO_DATE_RE.test(body.startDate)
          ? body.startDate
          : new Date().toISOString().slice(0, 10);
      const xiYong = (
        Array.isArray(body.xiYong)
          ? body.xiYong.filter((e: unknown): e is ElementName => VALID_ELEMENTS.has(e as ElementName))
          : []
      );
      const jiShen = (
        Array.isArray(body.jiShen)
          ? body.jiShen.filter((e: unknown): e is ElementName => VALID_ELEMENTS.has(e as ElementName))
          : []
      );
      const safeXi: ElementName[] = xiYong.length > 0 ? xiYong : ["木", "火"];
      const safeJi: ElementName[] = jiShen.length > 0 ? jiShen : ["金", "水"];
      const days = Math.min(14, Math.max(3, Number(body.days) || 7));
      const key = buildTimingCacheKey(rawStart, safeXi, safeJi, days);
      const { result, cacheStatus, computeMs } = sharedTimingCache.getOrComputeByKey(key, () =>
        calculateAuspiciousDays(rawStart, safeXi, safeJi, days)
      );
      return NextResponse.json(
        { days: result },
        {
          headers: {
            "X-Genshu-Cache": cacheStatus,
            "X-Genshu-Engine-Ms": String(computeMs),
            "Server-Timing": `timing;dur=${computeMs};desc="${cacheStatus}"`,
          },
        }
      );
    }

    return NextResponse.json({ error: "Invalid action (use compatibility or timing)" }, { status: 400 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "計算失敗";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
