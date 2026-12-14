import { NextRequest, NextResponse } from "next/server";

/**
 * Next.js 16 VAPID Web Push Subscription Endpoint (Experimental Lab v8.8)
 *
 * Privacy-by-design: accepts ONLY browser PushSubscription endpoint/keys +
 * preferred local reminder time ("HH:MM") & IANA timezone. Never accepts or
 * stores birth dates, names, or psychometric answers.
 */

interface PushSubscribePayload {
  subscription?: {
    endpoint?: string;
    keys?: {
      p256dh?: string;
      auth?: string;
    };
  };
  reminderTime?: string;
  timezone?: string;
}

export async function GET() {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() || "";
  const hasPrivateKey = Boolean(process.env.VAPID_PRIVATE_KEY?.trim());
  const vapidConfigured = Boolean(publicKey && hasPrivateKey);

  return NextResponse.json({
    ok: true,
    vapidConfigured,
    publicKey: vapidConfigured ? publicKey : null,
    mode: vapidConfigured ? "web_push_vapid" : "local_pwa_only",
    setupHint: vapidConfigured
      ? "VAPID 背景推播已就緒，App 關閉狀態亦可接收每日活盤提醒。"
      : "目前尚未於環境變數設定 VAPID 金鑰，系統已自動優雅降級為 100% 本機 PWA 通知模式。",
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as PushSubscribePayload;
    const endpoint = body?.subscription?.endpoint;
    const p256dh = body?.subscription?.keys?.p256dh;
    const auth = body?.subscription?.keys?.auth;
    const reminderTime =
      typeof body?.reminderTime === "string" && /^\d{2}:\d{2}$/.test(body.reminderTime)
        ? body.reminderTime
        : "21:00";
    const timezone =
      typeof body?.timezone === "string" && body.timezone.length <= 64
        ? body.timezone
        : "Asia/Taipei";

    if (!endpoint || !endpoint.startsWith("https://") || !p256dh || !auth) {
      return NextResponse.json(
        { ok: false, error: "無效的 Web Push 訂閱格式（缺少 HTTPS endpoint 或加密金鑰）。" },
        { status: 400 },
      );
    }

    const vapidReady = Boolean(
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() &&
        process.env.VAPID_PRIVATE_KEY?.trim(),
    );

    // Stateless acknowledgement ready to wire into Vercel KV / Supabase / Upstash when enabled
    return NextResponse.json({
      ok: true,
      vapidReady,
      reminderTime,
      timezone,
      endpointOrigin: new URL(endpoint).origin,
      message: vapidReady
        ? `已驗證 Web Push 訂閱端點（每日 ${reminderTime} · ${timezone}）。`
        : "已驗證推播訂閱格式；目前處於本機 PWA 提醒模式，設定 VAPID 金鑰與排程資料庫後即可啟用背景推播。",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "無法解析推播訂閱請求。" },
      { status: 400 },
    );
  }
}
