import { NextResponse } from "next/server";
import { drawTarotSpread, type DrawTarotInput } from "@/lib/engines/tarotEngine";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
  sanitizeText,
  VALID_ELEMENTS,
} from "@/lib/apiGuard";
import type { ElementName } from "@/lib/types";

export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "tarot",
    limit: 40,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody<Partial<DrawTarotInput>>(request, { maxBytes: 16_384 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const body = parsed.data;
  const safeQuestion = sanitizeText(body.question, 500, "請指引我近期局勢與最佳行動方向");
  const spreadId = sanitizeText(body.spreadId, 40, "three_time") as DrawTarotInput["spreadId"];

  const userXiYong = Array.isArray(body.userXiYong)
    ? body.userXiYong
        .slice(0, 5)
        .filter((e: unknown): e is ElementName => VALID_ELEMENTS.has(e as ElementName))
    : undefined;

  let manualCards: DrawTarotInput["manualCards"];
  if (Array.isArray(body.manualCards)) {
    if (body.manualCards.length > 15) {
      return apiErrorResponse(400, "手動選牌數量不可超過 15 張", rl.headers);
    }
    const validManual = body.manualCards.every(
      (c) =>
        c &&
        typeof c === "object" &&
        typeof (c as { cardId?: unknown }).cardId === "string" &&
        (c as { cardId: string }).cardId.length <= 40
    );
    if (!validManual) {
      return apiErrorResponse(400, "手動選牌資料格式無效", rl.headers);
    }
    manualCards = body.manualCards;
  }

  try {
    const t0 = performance.now();
    const result = drawTarotSpread({
      spreadId,
      question: safeQuestion,
      deckMode: body.deckMode === "major22" ? "major22" : "full78",
      allowReversed: body.allowReversed !== false,
      userXiYong: userXiYong && userXiYong.length > 0 ? userXiYong : undefined,
      seed: sanitizeText(body.seed, 120) || undefined,
      timeFactor:
        body.timeFactor === "morning" ||
        body.timeFactor === "afternoon" ||
        body.timeFactor === "night"
          ? body.timeFactor
          : undefined,
      manualCards,
      drawSource:
        body.drawSource === "physical_deck" || body.drawSource === "digital_fan"
          ? body.drawSource
          : undefined,
    });
    const dur = Math.round((performance.now() - t0) * 100) / 100;
    return NextResponse.json(result, {
      headers: {
        ...rl.headers,
        "X-Genshu-Engine-Ms": String(dur),
        "Server-Timing": `tarot;dur=${dur}`,
      },
    });
  } catch {
    return apiErrorResponse(500, "塔羅抽牌發生異常，請稍後再試", rl.headers);
  }
}
