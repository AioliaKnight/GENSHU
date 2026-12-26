import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import { getGenshuAuthCookieOptions, hostnameFromHostHeader, mergeGenshuAuthCookieOptions } from "@/lib/supabase/cookieOptions";
import { sanitizeReturnTo } from "@/lib/auth/sessionCrypto";

type SupportedOtpType = "magiclink" | "email" | "signup" | "recovery" | "invite" | "email_change";

const VALID_OTP_TYPES = new Set<SupportedOtpType>([
  "magiclink",
  "email",
  "signup",
  "recovery",
  "invite",
  "email_change",
]);

/**
 * Supabase Auth PKCE OAuth & Magic Link Callback Route (`/auth/callback`)
 * Exchanges one-time PKCE `code` OR `token_hash`+`type` OTP for HTTP-only SSR
 * session cookies attached directly to the 302 redirect response.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const rawType = searchParams.get("type");
  const oauthError = searchParams.get("error");
  const oauthErrorCode = searchParams.get("error_code") || "";
  const oauthErrorDesc = searchParams.get("error_description") || "";
  const rawCookieNext = request.cookies.get("genshu_auth_return_to")?.value;
  let decodedCookieNext: string | undefined;
  if (rawCookieNext) {
    try {
      decodedCookieNext = decodeURIComponent(rawCookieNext);
    } catch {
      decodedCookieNext = rawCookieNext;
    }
  }
  const rawNext = searchParams.get("next") || decodedCookieNext || "/overview";
  const safeNext = sanitizeReturnTo(rawNext);
  const clearReturnCookie = (res: NextResponse) => {
    res.cookies.set("genshu_auth_return_to", "", {
      path: "/",
      maxAge: 0,
      sameSite: "lax",
    });
    return res;
  };

  const forwardedHost = request.headers.get("x-forwarded-host");
  const isLocal = process.env.NODE_ENV === "development";
  const redirectBase =
    !isLocal && forwardedHost ? `https://${forwardedHost}` : origin;

  const destUrl = new URL(safeNext, redirectBase);
  ["auth", "authError", "code", "token_hash", "type", "error", "error_code", "error_description"].forEach(
    (k) => destUrl.searchParams.delete(k)
  );

  // User explicitly cancelled OAuth consent screen — do not show a failure error.
  if (oauthError === "access_denied" || oauthErrorCode === "access_denied") {
    const cancelled = new URL("/login", redirectBase);
    cancelled.searchParams.set("auth", "cancelled");
    if (safeNext && safeNext !== "/overview") {
      cancelled.searchParams.set("returnTo", safeNext);
    }
    const cancelRes = NextResponse.redirect(cancelled.toString(), { status: 302 });
    cancelRes.headers.set("Cache-Control", "no-store");
    return clearReturnCookie(cancelRes);
  }

  const cfg = getSupabasePublicConfig();
  let errorReason = "supabase_callback_failed";

  if (cfg) {
    const response = clearReturnCookie(NextResponse.redirect(destUrl, { status: 302 }));
    response.headers.set("Cache-Control", "no-store");

    const hostname = hostnameFromHostHeader(request.headers.get("host"));
    const supabase = createServerClient(cfg.url, cfg.publishableKey, {
      cookieOptions: getGenshuAuthCookieOptions(hostname),
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, mergeGenshuAuthCookieOptions(hostname, options));
          });
        },
      },
    });

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return response;
      }
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("code verifier") || msg.includes("pkce")) {
        errorReason = "pkce_missing";
      } else if (msg.includes("expired") || msg.includes("invalid") || msg.includes("already")) {
        errorReason = "code_expired";
      }
    } else if (tokenHash && rawType && VALID_OTP_TYPES.has(rawType as SupportedOtpType)) {
      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: rawType as SupportedOtpType,
      });
      if (!error) {
        return response;
      }
      errorReason = "code_expired";
    } else if (oauthError || oauthErrorDesc) {
      const lower = `${oauthError || ""} ${oauthErrorDesc}`.toLowerCase();
      if (lower.includes("expired") || lower.includes("otp")) {
        errorReason = "code_expired";
      }
    }

    // Double-hit / prefetch guard (common on iOS Safari & installed PWAs):
    // if the user already has a valid session cookie, proceed without an error flash.
    const { data: existing } = await supabase.auth
      .getUser()
      .catch(() => ({ data: { user: null } }));
    if (existing?.user) {
      return response;
    }
  }

  const fallback = new URL("/login", redirectBase);
  fallback.searchParams.set("authError", errorReason);
  if (safeNext && safeNext !== "/overview") {
    fallback.searchParams.set("returnTo", safeNext);
  }
  const errRes = NextResponse.redirect(fallback.toString(), { status: 302 });
  errRes.headers.set("Cache-Control", "no-store");
  return clearReturnCookie(errRes);
}
