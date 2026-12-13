import { NextResponse } from "next/server";
import { drawTarotSpread, type DrawTarotInput } from "@/lib/engines/tarotEngine";

export async function POST(request: Request) {
  try {
    const t0 = performance.now();
    const body = (await request.json()) as Partial<DrawTarotInput>;
    const safeQuestion =
      typeof body.question === "string" && body.question.trim()
        ? body.question.trim().slice(0, 500)
        : "請指引我近期局勢與最佳行動方向";
    const result = drawTarotSpread({
      spreadId: body.spreadId || "three_time",
      question: safeQuestion,
      deckMode: body.deckMode === "major22" ? "major22" : "full78",
      allowReversed: body.allowReversed !== false,
      userXiYong: Array.isArray(body.userXiYong) ? body.userXiYong : undefined,
      seed: typeof body.seed === "string" && body.seed.trim() ? body.seed.trim().slice(0, 120) : undefined,
      timeFactor:
        body.timeFactor === "morning" ||
        body.timeFactor === "afternoon" ||
        body.timeFactor === "night"
          ? body.timeFactor
          : undefined,
      manualCards: Array.isArray(body.manualCards) ? body.manualCards : undefined,
      drawSource: body.drawSource === "physical_deck" || body.drawSource === "digital_fan" ? body.drawSource : undefined,
    });
    const dur = Math.round((performance.now() - t0) * 100) / 100;
    return NextResponse.json(result, {
      headers: {
        "X-Genshu-Engine-Ms": String(dur),
        "Server-Timing": `tarot;dur=${dur}`,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "塔羅抽牌失敗" },
      { status: 500 }
    );
  }
}
