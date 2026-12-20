import { NextResponse } from "next/server";
import { apiErrorResponse, checkRateLimit, rateLimitExceededResponse } from "@/lib/apiGuard";
import { buildGoogleAuthUrl } from "@/lib/auth/googleDriveVault";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  OAUTH_STATE_COOKIE_NAME,
  OAUTH_STATE_MAX_AGE_SEC,
  buildSecureCookieOptions,
  encryptSessionToken,
  generateOAuthState,
  generatePkcePair,
  isGoogleAuthConfigured,
  resolvePublicOrigin,
  sanitizeReturnTo,
  type OAuthStateCookiePayload,
} from "@/lib/auth/sessionCrypto";

/**
 * GET /api/auth/google
 * Initiates RFC 7636 PKCE + State-protected Google OAuth 2.0 sign-in flow.
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "auth-google-start",
    limit: 20,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const reqUrl = new URL(request.url);
  const returnTo = sanitizeReturnTo(reqUrl.searchParams.get("returnTo"), "/overview");
  const origin = resolvePublicOrigin(request);

  if (!isGoogleAuthConfigured()) {
    if (reqUrl.searchParams.get("format") === "json") {
      return apiErrorResponse(
        503,
        "Google 雲端帳號功能尚未完成環境金鑰設定，目前仍可免費使用本機檔案備份與還原。",
        rl.headers
      );
    }
    if (isSupabaseConfigured()) {
      const loginUrl = new URL("/login", origin);
      loginUrl.searchParams.set("returnTo", returnTo);
      return NextResponse.redirect(loginUrl, {
        status: 302,
        headers: { ...rl.headers, "Cache-Control": "no-store" },
      });
    }
    const fallbackUrl = new URL(returnTo, origin);
    fallbackUrl.searchParams.set("auth", "unconfigured");
    return NextResponse.redirect(fallbackUrl, { status: 302, headers: rl.headers });
  }

  const clientId = process.env.GOOGLE_CLIENT_ID!.trim();
  const redirectUri = `${origin}/api/auth/google/callback`;
  const state = generateOAuthState();
  const { codeVerifier, codeChallenge } = generatePkcePair();

  const authUrl = buildGoogleAuthUrl({
    clientId,
    redirectUri,
    state,
    codeChallenge,
  });

  const statePayload: OAuthStateCookiePayload = {
    state,
    codeVerifier,
    returnTo,
    createdAt: Date.now(),
  };

  const res = NextResponse.redirect(authUrl, {
    status: 302,
    headers: {
      ...rl.headers,
      "Cache-Control": "no-store",
    },
  });
  res.cookies.set(
    OAUTH_STATE_COOKIE_NAME,
    encryptSessionToken(statePayload),
    buildSecureCookieOptions(OAUTH_STATE_MAX_AGE_SEC)
  );
  return res;
}
