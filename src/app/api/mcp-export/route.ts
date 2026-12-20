import { NextResponse } from "next/server";
import { runUnifiedAnalysis } from "@/lib/engines";
import { buildAiPromptBundle, type AiExportScope } from "@/lib/engines/aiChartExportEngine";
import {
  rectifyBirthShichenByEvents,
  resolveSolarDatesFromFourPillars,
} from "@/lib/engines/baziReverseAndRectifyEngine";
import { getPublicKnowledgeCatalog } from "@/lib/data/knowledgeGraphIndex";
import { computeDailyAlmanacGods } from "@/lib/data/almanacDailyGodsDB";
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

  // Optional taibu-style deterministic sub-tool modes
  if (body.mode === "catalog") {
    return NextResponse.json(
      { ok: true, mode: "catalog", catalog: getPublicKnowledgeCatalog() },
      { headers: rl.headers }
    );
  }

  if (body.mode === "almanac-gods") {
    const dateStr = typeof body.date === "string" ? body.date : undefined;
    return NextResponse.json(
      { ok: true, mode: "almanac-gods", almanac: computeDailyAlmanacGods(dateStr) },
      { headers: rl.headers }
    );
  }

  if (body.mode === "pillars-resolve") {
    const res = resolveSolarDatesFromFourPillars({
      yearGZ: String(body.yearGZ || ""),
      monthGZ: String(body.monthGZ || ""),
      dayGZ: String(body.dayGZ || ""),
      hourGZ: String(body.hourGZ || ""),
      startYear: typeof body.startYear === "number" ? body.startYear : 1900,
      endYear: typeof body.endYear === "number" ? body.endYear : 2100,
    });
    return NextResponse.json(res, { headers: rl.headers });
  }

  if (body.mode === "rectify-shichen") {
    const date = String(body.date || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return apiErrorResponse(400, "定盤模式需提供 YYYY-MM-DD 格式出生日期", rl.headers);
    }
    const gender = body.gender === "female" ? "female" : "male";
    const eventYears = Array.isArray(body.eventYears)
      ? body.eventYears.map((y: unknown) => Number(y)).filter((n: number) => Number.isFinite(n))
      : [];
    const report = rectifyBirthShichenByEvents({ date, gender, eventYears });
    return NextResponse.json(report, { headers: rl.headers });
  }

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
