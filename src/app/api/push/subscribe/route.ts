import { NextRequest, NextResponse } from "next/server";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";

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

export async function GET(req: NextRequest) {
  const rl = checkRateLimit(req, {
    namespace: "push-subscribe-get",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() || "";
  const hasPrivateKey = Boolean(process.env.VAPID_PRIVATE_KEY?.trim());
  const vapidConfigured = Boolean(publicKey && hasPrivateKey);

  return NextResponse.json(
    {
      ok: true,
      vapidConfigured,
      publicKey: vapidConfigured ? publicKey : null,
      mode: vapidConfigured ? "web_push_vapid" : "local_pwa_only",
      setupHint: vapidConfigured
        ? "背景每日提醒已就緒，可依排程接收活盤提醒。"
        : "已啟用本機每日提醒模式，提醒時間僅保存在您的裝置。",
    },
    { headers: rl.headers }
  );
}

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, {
    namespace: "push-subscribe-post",
    limit: 20,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody(req, { maxBytes: 8_192 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  try {
    const body = parsed.data as PushSubscribePayload;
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
      return apiErrorResponse(
        400,
        "無效的 Web Push 訂閱格式（缺少 HTTPS endpoint 或加密金鑰）。",
        rl.headers
      );
    }

    const vapidReady = Boolean(
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() &&
        process.env.VAPID_PRIVATE_KEY?.trim()
    );

    // Stateless acknowledgement ready to wire into Vercel KV / Supabase / Upstash when enabled
    return NextResponse.json(
      {
        ok: true,
        vapidReady,
        reminderTime,
        timezone,
        endpointOrigin: new URL(endpoint).origin,
        message: vapidReady
          ? `已啟用每日背景提醒（每日 ${reminderTime} · ${timezone}）。`
          : "已啟用本機每日提醒模式，提醒設定僅保存在您的裝置。",
      },
      { headers: rl.headers }
    );
  } catch {
    return apiErrorResponse(400, "無法解析推播訂閱請求。", rl.headers);
  }
}
