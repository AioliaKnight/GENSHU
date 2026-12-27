import { NextResponse } from "next/server";
import {
  checkRateLimit,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";
import {
  decryptNewebPayTradeInfo,
  parseNewebPayCallbackBody,
  verifyNewebPayTradeSha,
} from "@/lib/newebpay";
import { SITE_URL } from "@/lib/seoRoutes";

function buildPricingRedirect(paymentState: "success" | "failed" | "pending"): NextResponse {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || SITE_URL).replace(/\/+$/, "");
  const target = `${base}/pricing?payment=${paymentState}&provider=newebpay`;
  return NextResponse.redirect(target, { status: 303 });
}

/**
 * POST /api/webhooks/newebpay/return
 *
 * Browser-facing ReturnURL handler for NewebPay EPG & MPG.
 * NewebPay submits a cross-site browser POST to ReturnURL after checkout completion;
 * handling it in a Route Handler prevents HTTP 405 on Next.js App Router pages and
 * cleanly redirects the user (303 See Other) back to `/pricing` with a display-only status.
 * Authoritative entitlement writes occur strictly in `POST /api/webhooks/newebpay` (NotifyURL).
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "newebpay-return",
    limit: 30,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const hashKey = (process.env.NEWEBPAY_HASH_KEY || "").trim();
  const hashIV = (process.env.NEWEBPAY_HASH_IV || "").trim();

  const parsed = await parseNewebPayCallbackBody(request);
  if (!parsed.ok) {
    return buildPricingRedirect("pending");
  }

  if (hashKey && hashIV) {
    try {
      const valid = verifyNewebPayTradeSha(
        parsed.data.TradeInfo,
        parsed.data.TradeSha,
        hashKey,
        hashIV
      );
      if (!valid) {
        return buildPricingRedirect("failed");
      }
      const decrypted = decryptNewebPayTradeInfo(
        parsed.data.TradeInfo,
        hashKey,
        hashIV
      );
      if (decrypted.Status === "SUCCESS") {
        return buildPricingRedirect("success");
      }
      return buildPricingRedirect("failed");
    } catch {
      return buildPricingRedirect("pending");
    }
  }

  if (parsed.data.Status.toUpperCase() === "SUCCESS") {
    return buildPricingRedirect("success");
  }
  return buildPricingRedirect("pending");
}

/**
 * GET fallback in case a browser or user reloads the ReturnURL directly.
 */
export async function GET() {
  return buildPricingRedirect("pending");
}
