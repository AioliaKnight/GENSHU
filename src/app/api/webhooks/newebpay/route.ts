import { NextResponse } from "next/server";
import {
  apiErrorResponse,
  checkRateLimit,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";
import {
  decryptNewebPayTradeInfo,
  inferGenshuPlanFromAmount,
  parseNewebPayCallbackBody,
  verifyNewebPayTradeSha,
} from "@/lib/newebpay";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * POST /api/webhooks/newebpay
 *
 * Authoritative Server-to-Server NotifyURL for NewebPay EPG (快速收款連結) & MPG.
 * 1. Verifies uppercase SHA-256 TradeSha using constant-time comparison.
 * 2. Decrypts AES-256-CBC TradeInfo and verifies MerchantID (when configured).
 * 3. On Status === "SUCCESS" with a recognized TWD plan amount & matched Supabase user email,
 *    writes authoritative entitlement to `public.user_entitlements` via server-only admin client.
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "newebpay-webhook",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const hashKey = (process.env.NEWEBPAY_HASH_KEY || "").trim();
  const hashIV = (process.env.NEWEBPAY_HASH_IV || "").trim();
  const expectedMerchantId = (process.env.NEWEBPAY_MERCHANT_ID || "").trim();

  if (!hashKey || !hashIV) {
    return apiErrorResponse(
      503,
      "藍新金流 NotifyURL 尚未配置完整金鑰，請聯絡系統管理員。",
      rl.headers
    );
  }

  const parsed = await parseNewebPayCallbackBody(request);
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const { TradeInfo, TradeSha, MerchantID } = parsed.data;
  if (expectedMerchantId && MerchantID && MerchantID !== expectedMerchantId) {
    return apiErrorResponse(400, "商店代號與系統設定不符", rl.headers);
  }

  let shaValid = false;
  try {
    shaValid = verifyNewebPayTradeSha(TradeInfo, TradeSha, hashKey, hashIV);
  } catch {
    return apiErrorResponse(503, "藍新金流金鑰格式設定異常", rl.headers);
  }
  if (!shaValid) {
    return apiErrorResponse(400, "TradeSha 簽章驗證失敗", rl.headers);
  }

  let decrypted;
  try {
    decrypted = decryptNewebPayTradeInfo(TradeInfo, hashKey, hashIV);
  } catch {
    return apiErrorResponse(400, "TradeInfo 解密或解析失敗", rl.headers);
  }

  const result = decrypted.Result;
  if (
    expectedMerchantId &&
    result.MerchantID &&
    String(result.MerchantID) !== expectedMerchantId
  ) {
    return apiErrorResponse(400, "交易內文商店代號不符", rl.headers);
  }

  const status = decrypted.Status || parsed.data.Status;
  const amount = typeof result.Amt === "number" ? result.Amt : Number(result.Amt ?? 0);
  const tradeNo = result.TradeNo ? String(result.TradeNo) : null;
  const merchantOrderNo = result.MerchantOrderNo ? String(result.MerchantOrderNo) : null;
  const inferredPlan = status === "SUCCESS" ? inferGenshuPlanFromAmount(amount) : null;

  let entitlementUpdated = false;
  if (status === "SUCCESS" && inferredPlan) {
    const rawEmail = String(
      result.Email || result.PayerEmail || result.BuyerEmail || ""
    )
      .trim()
      .toLowerCase();
    const admin = createSupabaseAdminClient();

    if (admin && rawEmail) {
      try {
        const { data: usersPage } = await admin.auth.admin.listUsers({
          page: 1,
          perPage: 1000,
        });
        const matchedUser = usersPage?.users?.find(
          (u) => (u.email || "").trim().toLowerCase() === rawEmail
        );
        if (matchedUser) {
          const expiresAt = new Date(
            Date.now() + inferredPlan.durationDays * 24 * 60 * 60 * 1000
          ).toISOString();
          const { error: upsertError } = await admin
            .from("user_entitlements")
            .upsert(
              {
                user_id: matchedUser.id,
                product_id: "flagship",
                tier: inferredPlan.tier,
                expires_at: expiresAt,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "user_id,product_id" }
            );
          if (!upsertError) {
            entitlementUpdated = true;
          }
        }
      } catch {
        // Keep 200 acknowledgement only after signature verification; reconcile manually if admin lookup failed
      }
    }
  }

  return NextResponse.json(
    {
      received: true,
      provider: "newebpay",
      status,
      tradeNo,
      merchantOrderNo,
      planTier: inferredPlan?.tier ?? null,
      billingCycle: inferredPlan?.billingCycle ?? null,
      entitlementUpdated,
    },
    { status: 200, headers: rl.headers }
  );
}
