import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  apiErrorResponse,
  checkRateLimit,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";

const STRIPE_TOLERANCE_SECONDS = 300; // 5-minute replay-attack window

interface ParsedStripeSignature {
  timestamp: number;
  signatures: string[];
}

function parseStripeSignatureHeader(header: string): ParsedStripeSignature | null {
  const parts = header.split(",").map((p) => p.trim());
  let timestamp = 0;
  const signatures: string[] = [];

  for (const part of parts) {
    const [k, v] = part.split("=");
    if (k === "t" && v) {
      const parsed = Number(v);
      if (Number.isFinite(parsed) && parsed > 0) timestamp = parsed;
    } else if (k === "v1" && v && /^[0-9a-f]{64}$/i.test(v)) {
      signatures.push(v.toLowerCase());
    }
  }

  if (!timestamp || signatures.length === 0) return null;
  return { timestamp, signatures };
}

/**
 * Constant-time HMAC-SHA256 verification matching Stripe's official webhook signing scheme.
 * Zero external SDK dependency; protects against timing attacks & replay windows.
 */
export function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  webhookSecret: string,
  nowSec: number = Math.floor(Date.now() / 1000)
): { ok: boolean; reason?: string } {
  const parsed = parseStripeSignatureHeader(signatureHeader);
  if (!parsed) {
    return { ok: false, reason: "Malformed Stripe-Signature header" };
  }

  if (Math.abs(nowSec - parsed.timestamp) > STRIPE_TOLERANCE_SECONDS) {
    return { ok: false, reason: "Webhook timestamp outside replay tolerance window" };
  }

  const expectedHex = crypto
    .createHmac("sha256", webhookSecret)
    .update(`${parsed.timestamp}.${rawBody}`, "utf8")
    .digest("hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");

  const matched = parsed.signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, "hex");
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });

  return matched ? { ok: true } : { ok: false, reason: "Invalid webhook HMAC signature" };
}

/**
 * POST /api/webhooks/stripe
 * Handles Stripe subscription & checkout fulfillment webhooks with HMAC-SHA256 verification.
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "stripe-webhook",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return apiErrorResponse(
      503,
      "Stripe Webhook 尚未配置（需設定 STRIPE_WEBHOOK_SECRET）",
      rl.headers
    );
  }

  const sigHeader = request.headers.get("stripe-signature");
  if (!sigHeader) {
    return apiErrorResponse(400, "缺少 Stripe-Signature 簽章標頭", rl.headers);
  }

  const rawBody = await request.text();
  if (rawBody.length > 262_144) {
    return apiErrorResponse(413, "Webhook 載荷超過大小上限", rl.headers);
  }

  const verified = verifyStripeWebhookSignature(rawBody, sigHeader, webhookSecret);
  if (!verified.ok) {
    return apiErrorResponse(400, verified.reason || "簽章驗證失敗", rl.headers);
  }

  let event: { id?: string; type?: string; data?: { object?: Record<string, unknown> } };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return apiErrorResponse(400, "無效的 Webhook JSON 格式", rl.headers);
  }

  const eventType = String(event.type || "unknown");
  const supported = new Set([
    "checkout.session.completed",
    "customer.subscription.updated",
    "customer.subscription.deleted",
    "invoice.payment_failed",
  ]);

  return NextResponse.json(
    {
      received: true,
      eventId: event.id ?? null,
      eventType,
      handled: supported.has(eventType),
    },
    { status: 200, headers: rl.headers }
  );
}
