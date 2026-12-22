import { NextResponse } from "next/server";
import type { PlanTier } from "@/lib/entitlements";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";

const VALID_PROVIDERS = new Set(["stripe", "ecpay"]);

/**
 * Commercial Checkout Endpoint (Store-Compliant Billing Architecture)
 *
 * Supported Web Payment Integration Points (iOS/Android native apps use official IAP):
 * 1. Stripe Checkout (Global Web Checkout): set STRIPE_SECRET_KEY
 * 2. ECPay / NewebPay (Taiwan Web Checkout): set ECPAY_MERCHANT_ID
 *
 * When NEXT_PUBLIC_PAYWALL_MODE !== "enforced", returns an open-preview activation
 * response so users can experience Free -> Pro -> Master without being charged.
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "checkout",
    limit: 15,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody<{
    tier?: PlanTier;
    billingCycle?: "monthly" | "yearly";
    provider?: "stripe" | "ecpay";
  }>(request, { maxBytes: 4_096 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const body = parsed.data;
  const tier: PlanTier = body.tier === "master" ? "master" : "pro";
  const billingCycle = body.billingCycle === "yearly" ? "yearly" : "monthly";
  const provider =
    typeof body.provider === "string" && VALID_PROVIDERS.has(body.provider)
      ? body.provider
      : "stripe";

  const hasLiveGateway =
    Boolean(process.env.STRIPE_SECRET_KEY) ||
    Boolean(process.env.ECPAY_MERCHANT_ID);

  // 真實結帳 session 建立（Stripe/ECPay）尚未實作：enforced 模式一律維護中，
  // 絕不在未扣款時回傳已啟用，避免假啟用。接通金流時在此建立 session 並回 checkoutUrl。
  if (process.env.NEXT_PUBLIC_PAYWALL_MODE === "enforced") {
    return apiErrorResponse(
      503,
      "線上結帳服務暫時維護中，請稍後再試或聯絡客服 support@genshu.app。",
      rl.headers
    );
  }

  // Open-preview activation response (no real charge when paywall is not enforced)
  return NextResponse.json(
    {
      mode: "open_preview",
      gatewayConfigured: hasLiveGateway,
      activatedTier: tier,
      billingCycle,
      provider,
      checkoutUrl: null,
      message: `目前為開放體驗期間，已為您啟用「${tier === "master" ? "顧問旗艦版 Master" : "深度覺察版 Pro"}」，本次不會產生任何扣款。`,
    },
    { headers: rl.headers }
  );
}
