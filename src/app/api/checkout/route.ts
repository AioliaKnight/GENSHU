import { NextResponse } from "next/server";
import type { PlanTier } from "@/lib/entitlements";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";

const VALID_PROVIDERS = new Set(["stripe", "ecpay", "binance_pay"]);

/**
 * Commercial Checkout Endpoint (Ready-to-Wire Payment Gateway Architecture)
 *
 * Future Payment Integration Points:
 * 1. Stripe Checkout (Global Cards / Apple Pay / Google Pay): set STRIPE_SECRET_KEY
 * 2. ECPay / NewebPay (Taiwan Credit Card / ATM / LINE Pay): set ECPAY_MERCHANT_ID
 * 3. Binance Pay (Crypto USDT/USDC instant unlock): set BINANCE_PAY_API_KEY
 *
 * When NEXT_PUBLIC_PAYWALL_MODE !== "enforced", returns a sandbox unlock token so the
 * owner can test the full Free -> Pro -> Master commercial upgrade flow immediately.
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
    provider?: "stripe" | "ecpay" | "binance_pay";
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
    Boolean(process.env.ECPAY_MERCHANT_ID) ||
    Boolean(process.env.BINANCE_PAY_API_KEY);

  if (process.env.NEXT_PUBLIC_PAYWALL_MODE === "enforced" && !hasLiveGateway) {
    return apiErrorResponse(
      503,
      "尚未在環境變數中設定金流密鑰（STRIPE_SECRET_KEY / ECPAY_MERCHANT_ID / BINANCE_PAY_API_KEY）。",
      rl.headers
    );
  }

  // Demo / Sandbox instant activation response (replace with real gateway checkoutUrl when live)
  return NextResponse.json(
    {
      mode: hasLiveGateway ? "live_gateway_ready" : "commercial_sandbox",
      activatedTier: tier,
      billingCycle,
      provider,
      checkoutUrl: null,
      message: `已透過商業演示模式啟用「${tier === "master" ? "顧問旗艦版 Master" : "深度覺察版 Pro"}」，正式上線時可直接串接 ${provider} 跳轉結帳頁。`,
    },
    { headers: rl.headers }
  );
}
