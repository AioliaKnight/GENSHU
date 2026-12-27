import crypto from "node:crypto";
import { PRICING_PLANS, type PlanTier } from "@/lib/entitlements";

export const NEWEBPAY_MPG_PRODUCTION_URL = "https://core.newebpay.com/MPG/mpg_gateway";
export const NEWEBPAY_MPG_SANDBOX_URL = "https://ccore.newebpay.com/MPG/mpg_gateway";
export const NEWEBPAY_ALLOWED_HOSTS = new Set([
  "core.newebpay.com",
  "ccore.newebpay.com",
]);

export type BillingCycle = "monthly" | "yearly";

export interface NewebPayCallbackFields {
  Status: string;
  MerchantID: string;
  Version: string;
  TradeInfo: string;
  TradeSha: string;
}

export interface NewebPayTradeResult {
  MerchantID?: string;
  Amt?: number;
  TradeNo?: string;
  MerchantOrderNo?: string;
  PaymentType?: string;
  RespondType?: string;
  PayTime?: string;
  IP?: string;
  EscrowBank?: string;
  ItemDesc?: string;
  Email?: string;
  PayerEmail?: string;
  BuyerEmail?: string;
  [key: string]: unknown;
}

export interface NewebPayDecryptedPayload {
  Status: string;
  Message: string;
  Result: NewebPayTradeResult;
}

export interface InferredGenshuPlan {
  tier: Exclude<PlanTier, "free">;
  billingCycle: BillingCycle;
  durationDays: number;
}

function assertNewebPayKeys(hashKey: string, hashIV: string): { key: Buffer; iv: Buffer } {
  const key = Buffer.from(hashKey.trim(), "utf8");
  const iv = Buffer.from(hashIV.trim(), "utf8");
  if (key.length !== 32) {
    throw new Error("NewebPay HashKey must be exactly 32 bytes (AES-256)");
  }
  if (iv.length !== 16) {
    throw new Error("NewebPay HashIV must be exactly 16 bytes (AES-CBC IV)");
  }
  return { key, iv };
}

/**
 * Encrypts NewebPay EPG / MPG parameters using AES-256-CBC (PKCS7) into lowercase hex.
 */
export function encryptNewebPayTradeInfo(
  params: Record<string, string | number | boolean | undefined>,
  hashKey: string,
  hashIV: string
): string {
  const { key, iv } = assertNewebPayKeys(hashKey, hashIV);
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    query.append(k, String(v));
  }
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  cipher.setAutoPadding(true);
  const encrypted = Buffer.concat([
    cipher.update(query.toString(), "utf8"),
    cipher.final(),
  ]);
  return encrypted.toString("hex");
}

/**
 * Computes NewebPay TradeSha: uppercase SHA-256 of `HashKey=<key>&<TradeInfo>&HashIV=<iv>`.
 */
export function computeNewebPayTradeSha(
  tradeInfoHex: string,
  hashKey: string,
  hashIV: string
): string {
  const cleanKey = hashKey.trim();
  const cleanIv = hashIV.trim();
  const raw = `HashKey=${cleanKey}&${tradeInfoHex.trim()}&HashIV=${cleanIv}`;
  return crypto.createHash("sha256").update(raw, "utf8").digest("hex").toUpperCase();
}

/**
 * Constant-time verification of NewebPay TradeSha signature to prevent tampering & timing leaks.
 */
export function verifyNewebPayTradeSha(
  tradeInfoHex: string,
  receivedSha: string,
  hashKey: string,
  hashIV: string
): boolean {
  const cleanInfo = tradeInfoHex.trim();
  const cleanSha = receivedSha.trim().toUpperCase();
  if (!cleanInfo || !/^[0-9a-f]+$/i.test(cleanInfo) || cleanInfo.length % 2 !== 0) {
    return false;
  }
  if (!/^[0-9A-F]{64}$/.test(cleanSha)) {
    return false;
  }
  const expected = computeNewebPayTradeSha(cleanInfo, hashKey, hashIV);
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(cleanSha, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/**
 * Decrypts NewebPay TradeInfo hex payload using AES-256-CBC and parses JSON or query-string body.
 */
export function decryptNewebPayTradeInfo(
  tradeInfoHex: string,
  hashKey: string,
  hashIV: string
): NewebPayDecryptedPayload {
  const { key, iv } = assertNewebPayKeys(hashKey, hashIV);
  const cleanHex = tradeInfoHex.trim();
  if (!cleanHex || !/^[0-9a-f]+$/i.test(cleanHex) || cleanHex.length % 2 !== 0) {
    throw new Error("Invalid TradeInfo hex format");
  }

  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  decipher.setAutoPadding(false);
  const rawBuf = Buffer.concat([
    decipher.update(Buffer.from(cleanHex, "hex")),
    decipher.final(),
  ]);

  // Strip PKCS7 padding defensively (NewebPay occasionally uses zero/PKCS7 tail bytes)
  let unpadded = rawBuf;
  if (rawBuf.length > 0) {
    const padLen = rawBuf[rawBuf.length - 1];
    if (padLen > 0 && padLen <= 16 && padLen <= rawBuf.length) {
      let validPkcs7 = true;
      for (let i = rawBuf.length - padLen; i < rawBuf.length; i++) {
        if (rawBuf[i] !== padLen) {
          validPkcs7 = false;
          break;
        }
      }
      if (validPkcs7) {
        unpadded = rawBuf.subarray(0, rawBuf.length - padLen);
      }
    }
  }

  const text = unpadded.toString("utf8").replace(/\0+$/g, "").trim();

  if (text.startsWith("{")) {
    const parsed = JSON.parse(text) as Record<string, unknown>;
    const resultObj =
      parsed.Result && typeof parsed.Result === "object"
        ? (parsed.Result as NewebPayTradeResult)
        : (parsed as NewebPayTradeResult);
    return {
      Status: String(parsed.Status ?? resultObj.Status ?? ""),
      Message: String(parsed.Message ?? ""),
      Result: {
        ...resultObj,
        Amt:
          resultObj.Amt !== undefined && resultObj.Amt !== null
            ? Number(resultObj.Amt)
            : undefined,
      },
    };
  }

  // Fallback for URL-encoded QueryString RespondType=String
  const qs = new URLSearchParams(text);
  const result: NewebPayTradeResult = {};
  for (const [k, v] of qs.entries()) {
    result[k] = k === "Amt" ? Number(v) : v;
  }
  return {
    Status: qs.get("Status") ?? "",
    Message: qs.get("Message") ?? "",
    Result: result,
  };
}

/**
 * Validates that a configured EPG checkout URL strictly targets NewebPay's official HTTPS hosts.
 */
export function validateNewebPayEpgUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (!NEWEBPAY_ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

const EPG_ENV_MAP: Record<Exclude<PlanTier, "free">, Record<BillingCycle, string>> = {
  pro: {
    monthly: "NEWEBPAY_EPG_URL_PRO_MONTHLY",
    yearly: "NEWEBPAY_EPG_URL_PRO_YEARLY",
  },
  master: {
    monthly: "NEWEBPAY_EPG_URL_MASTER_MONTHLY",
    yearly: "NEWEBPAY_EPG_URL_MASTER_YEARLY",
  },
};

/**
 * Resolves the configured NewebPay EPG quick-payment URL for a given GENSHU plan & billing cycle.
 */
export function resolveNewebPayEpgCheckoutUrl(
  tier: Exclude<PlanTier, "free">,
  billingCycle: BillingCycle,
  env: NodeJS.ProcessEnv = process.env
): { checkoutUrl: string; envKey: string } | null {
  const envKey = EPG_ENV_MAP[tier][billingCycle];
  const validated = validateNewebPayEpgUrl(env[envKey]);
  if (!validated) return null;
  return { checkoutUrl: validated, envKey };
}

/**
 * Checks whether NewebPay EPG or MPG credentials are configured on the server.
 */
export function isNewebPayConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  const hasCrypto = Boolean(env.NEWEBPAY_MERCHANT_ID && env.NEWEBPAY_HASH_KEY && env.NEWEBPAY_HASH_IV);
  const hasAnyEpg = Boolean(
    validateNewebPayEpgUrl(env.NEWEBPAY_EPG_URL_PRO_MONTHLY) ||
      validateNewebPayEpgUrl(env.NEWEBPAY_EPG_URL_PRO_YEARLY) ||
      validateNewebPayEpgUrl(env.NEWEBPAY_EPG_URL_MASTER_MONTHLY) ||
      validateNewebPayEpgUrl(env.NEWEBPAY_EPG_URL_MASTER_YEARLY)
  );
  return hasCrypto || hasAnyEpg;
}

/**
 * Maps an exact paid TWD amount from NewebPay back to GENSHU's canonical PRICING_PLANS tier & period.
 */
export function inferGenshuPlanFromAmount(amountTwd: number): InferredGenshuPlan | null {
  if (!Number.isFinite(amountTwd) || amountTwd <= 0) return null;
  for (const plan of PRICING_PLANS) {
    if (plan.tier === "free") continue;
    if (plan.monthlyPriceTwd === amountTwd) {
      return { tier: plan.tier, billingCycle: "monthly", durationDays: 31 };
    }
    if (plan.yearlyPriceTwd === amountTwd) {
      return { tier: plan.tier, billingCycle: "yearly", durationDays: 366 };
    }
  }
  return null;
}

/**
 * Parses NewebPay POST callback payloads (form-urlencoded, multipart/form-data, or JSON).
 */
export async function parseNewebPayCallbackBody(
  request: Request
): Promise<
  | { ok: true; data: NewebPayCallbackFields }
  | { ok: false; status: number; error: string }
> {
  const contentType = (request.headers.get("content-type") || "").toLowerCase();
  let rawMap: Record<string, string> = {};

  if (contentType.includes("application/json")) {
    const raw = await request.text();
    if (raw.length > 262_144) {
      return { ok: false, status: 413, error: "Webhook 載荷超過大小上限" };
    }
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      for (const [k, v] of Object.entries(parsed)) {
        if (v !== undefined && v !== null) rawMap[k] = String(v);
      }
    } catch {
      return { ok: false, status: 400, error: "無效的 JSON 載荷格式" };
    }
  } else if (contentType.includes("multipart/form-data")) {
    try {
      const form = await request.formData();
      for (const [k, v] of form.entries()) {
        if (typeof v === "string") rawMap[k] = v;
      }
    } catch {
      return { ok: false, status: 400, error: "無效的表單載荷格式" };
    }
  } else {
    const raw = await request.text();
    if (raw.length > 262_144) {
      return { ok: false, status: 413, error: "Webhook 載荷超過大小上限" };
    }
    const qs = new URLSearchParams(raw);
    for (const [k, v] of qs.entries()) {
      rawMap[k] = v;
    }
  }

  const TradeInfo = (rawMap.TradeInfo || rawMap.tradeInfo || "").trim();
  const TradeSha = (rawMap.TradeSha || rawMap.tradeSha || "").trim();
  const MerchantID = (rawMap.MerchantID || rawMap.merchantId || "").trim();
  const Status = (rawMap.Status || rawMap.status || "").trim();
  const Version = (rawMap.Version || rawMap.version || "").trim();

  if (!TradeInfo || !TradeSha) {
    return { ok: false, status: 400, error: "缺少必要參數 TradeInfo 或 TradeSha" };
  }

  return {
    ok: true,
    data: { Status, MerchantID, Version, TradeInfo, TradeSha },
  };
}
