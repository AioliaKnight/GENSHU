import { NextResponse } from "next/server";
import type { PlanTier } from "@/lib/entitlements";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";
import {
  isNewebPayConfigured,
  resolveNewebPayEpgCheckoutUrl,
} from "@/lib/newebpay";

const VALID_PROVIDERS = new Set(["newebpay", "stripe", "ecpay"]);

/**
 * Commercial Checkout Endpoint (Store-Compliant Billing Architecture)
 *
 * Supported Web Payment Integration Points (iOS/Android native apps use official IAP):
 * 1. NewebPay EPG / MPG (Taiwan Web Checkout): set NEWEBPAY_EPG_URL_* / NEWEBPAY_MERCHANT_ID
 * 2. Stripe Checkout (Global Web Checkout): set STRIPE_SECRET_KEY
 * 3. ECPay (Legacy Taiwan Web Checkout): set ECPAY_MERCHANT_ID
 *
 * When NEXT_PUBLIC_PAYWALL_MODE !== "enforced" and no live EPG link is configured,
 * returns an open-preview activation response so users can experience Free -> Pro -> Master
 * without being charged.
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
    provider?: "newebpay" | "stripe" | "ecpay";
  }>(request, { maxBytes: 4_096 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const body = parsed.data;
  const tier: Exclude<PlanTier, "free"> = body.tier === "master" ? "master" : "pro";
  const billingCycle = body.billingCycle === "yearly" ? "yearly" : "monthly";
  const provider =
    typeof body.provider === "string" && VALID_PROVIDERS.has(body.provider)
      ? body.provider
      : "newebpay";

  const hasLiveGateway =
    isNewebPayConfigured() ||
    Boolean(process.env.STRIPE_SECRET_KEY) ||
    Boolean(process.env.ECPAY_MERCHANT_ID);

  // If NewebPay EPG quick-payment link is configured for this plan & billing cycle, return it directly
  const newebPayEpg =
    provider === "newebpay" || !process.env.STRIPE_SECRET_KEY
      ? resolveNewebPayEpgCheckoutUrl(tier, billingCycle)
      : null;

  if (newebPayEpg) {
    return NextResponse.json(
      {
        mode: "newebpay_epg",
        gatewayConfigured: true,
        provider: "newebpay",
        activatedTier: null,
        tier,
        billingCycle,
        checkoutUrl: newebPayEpg.checkoutUrl,
        message: `即將前往安全付款頁面完成「${tier === "master" ? "顧問旗艦版 Master" : "深度覺察版 Pro"}」結帳。`,
      },
      { headers: rl.headers }
    );
  }

  // 真實結帳 session 尚未配置：enforced 模式一律維護中，
  // 絕不在未扣款時回傳已啟用，避免假啟用。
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
