import { NextResponse } from "next/server";
import { calculateLiuYao, type LiuYaoInput } from "@/lib/engines/liuyaoEngine";

export async function POST(request: Request) {
  try {
    const t0 = performance.now();
    const body = (await request.json()) as Partial<LiuYaoInput>;
    const method = body.method === "coins" || body.method === "numbers" ? body.method : "time";
    const safeQuestion =
      typeof body.question === "string" && body.question.trim()
        ? body.question.trim().slice(0, 500)
        : "問近期運勢與關鍵決策";
    const result = calculateLiuYao({
      question: safeQuestion,
      method,
      coinSums: body.coinSums,
      numbers: body.numbers,
      castDate: body.castDate,
    });
    const dur = Math.round((performance.now() - t0) * 100) / 100;
    return NextResponse.json(result, {
      headers: {
        "X-Genshu-Engine-Ms": String(dur),
        "Server-Timing": `liuyao;dur=${dur}`,
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "六爻排卦失敗";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
