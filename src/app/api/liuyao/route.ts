import { NextResponse } from "next/server";
import { calculateLiuYao, type LiuYaoInput } from "@/lib/engines/liuyaoEngine";
import {
  apiErrorResponse,
  checkRateLimit,
  isValidIsoDate,
  parseJsonBody,
  rateLimitExceededResponse,
  sanitizeText,
} from "@/lib/apiGuard";

const VALID_COIN_SUMS = new Set([6, 7, 8, 9]);

export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "liuyao",
    limit: 40,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody<Partial<LiuYaoInput>>(request, { maxBytes: 8_192 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const body = parsed.data;
  const method = body.method === "coins" || body.method === "numbers" ? body.method : "time";
  const safeQuestion = sanitizeText(body.question, 500, "問近期運勢與關鍵決策");

  let coinSums: (6 | 7 | 8 | 9)[] | undefined;
  if (method === "coins") {
    if (
      !Array.isArray(body.coinSums) ||
      body.coinSums.length !== 6 ||
      !body.coinSums.every((v): v is 6 | 7 | 8 | 9 => typeof v === "number" && VALID_COIN_SUMS.has(v))
    ) {
      return apiErrorResponse(400, "銅錢起卦需提供 6 個有效爻數（6、7、8 或 9）", rl.headers);
    }
    coinSums = body.coinSums;
  }

  let numbers: [number, number] | undefined;
  if (method === "numbers") {
    if (
      !Array.isArray(body.numbers) ||
      body.numbers.length < 2 ||
      !body.numbers.slice(0, 2).every((v) => typeof v === "number" && Number.isFinite(v))
    ) {
      return apiErrorResponse(400, "報數起卦需提供 2 個有效整數", rl.headers);
    }
    numbers = [
      Math.max(1, Math.min(999999, Math.abs(Math.floor(body.numbers[0])))),
      Math.max(1, Math.min(999999, Math.abs(Math.floor(body.numbers[1])))),
    ];
  }

  const castDate =
    typeof body.castDate === "string" && isValidIsoDate(body.castDate, 1900, 2100)
      ? body.castDate
      : undefined;

  try {
    const t0 = performance.now();
    const result = calculateLiuYao({
      question: safeQuestion,
      method,
      coinSums,
      numbers,
      castDate,
    });
    const dur = Math.round((performance.now() - t0) * 100) / 100;
    return NextResponse.json(result, {
      headers: {
        ...rl.headers,
        "X-Genshu-Engine-Ms": String(dur),
        "Server-Timing": `liuyao;dur=${dur}`,
      },
    });
  } catch {
    return apiErrorResponse(500, "六爻排卦發生異常，請稍後再試", rl.headers);
  }
}
