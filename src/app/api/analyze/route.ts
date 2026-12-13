import { NextResponse } from "next/server";
import { runUnifiedAnalysis } from "@/lib/engines/multiSystemEngine";
import { sharedAnalysisCache } from "@/lib/engines/analysisCache";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
  validateBirthInput,
} from "@/lib/apiGuard";

export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "analyze",
    limit: 30,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody(request, { maxBytes: 16_384 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const validated = validateBirthInput(parsed.data);
  if (!validated.ok) {
    return apiErrorResponse(400, validated.error, rl.headers);
  }

  try {
    const { result, cacheStatus, computeMs } = sharedAnalysisCache.getOrCompute(
      validated.value,
      runUnifiedAnalysis
    );

    return NextResponse.json(result, {
      headers: {
        ...rl.headers,
        "X-Genshu-Cache": cacheStatus,
        "X-Genshu-Engine-Ms": String(computeMs),
        "Server-Timing": `genshu-engine;dur=${computeMs};desc="${cacheStatus}"`,
      },
    });
  } catch {
    return apiErrorResponse(500, "排盤計算發生異常，請稍後再試", rl.headers);
  }
}
