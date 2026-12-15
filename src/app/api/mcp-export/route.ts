import { NextResponse } from "next/server";
import { runUnifiedAnalysis } from "@/lib/engines";
import { buildAiPromptBundle, type AiExportScope } from "@/lib/engines/aiChartExportEngine";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
  validateBirthInput,
} from "@/lib/apiGuard";

/**
 * Lightweight MCP / AI-Agent Friendly Structured Chart Export Endpoint
 * Zero external API keys required — returns deterministic verified JSON Schema + Markdown prompt pack.
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "mcp-export",
    limit: 25,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody(request, { maxBytes: 16_384 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const body = parsed.data;
  const valid = validateBirthInput(body.birthInput ?? body);
  if (!valid.ok) {
    return apiErrorResponse(400, `生辰輸入無效：${valid.error}`, rl.headers);
  }

  const rawScope = String(body.scope || "all");
  const scope: AiExportScope =
    rawScope === "east" || rawScope === "west" ? rawScope : "all";

  try {
    const analysis = runUnifiedAnalysis(valid.value);
    const bundle = buildAiPromptBundle(analysis, valid.value.name || "緣主", scope);
    return NextResponse.json(bundle, { headers: rl.headers });
  } catch {
    return apiErrorResponse(500, "結構化命盤匯出失敗，請稍後再試", rl.headers);
  }
}
