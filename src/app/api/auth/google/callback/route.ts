import { NextResponse } from "next/server";
import { checkRateLimit, rateLimitExceededResponse } from "@/lib/apiGuard";
import { exchangeGoogleAuthCode, fetchGoogleUserProfile } from "@/lib/auth/googleDriveVault";
import {
  OAUTH_STATE_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SEC,
  buildSecureCookieOptions,
  decryptSessionToken,
  encryptSessionToken,
  isGoogleAuthConfigured,
  readCookieFromRequest,
  resolvePublicOrigin,
  sanitizeReturnTo,
  timingSafeEqualStr,
  type GoogleSessionPayload,
  type OAuthStateCookiePayload,
} from "@/lib/auth/sessionCrypto";

/**
 * GET /api/auth/google/callback
 * Verifies CSRF state + PKCE verifier, exchanges authorization code for tokens,
 * fetches Google OpenID profile, and stores an AES-256-GCM HttpOnly session cookie.
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "auth-google-callback",
    limit: 20,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const reqUrl = new URL(request.url);
  const origin = resolvePublicOrigin(request);

  const rawStateCookie = readCookieFromRequest(request, OAUTH_STATE_COOKIE_NAME);
  const statePayload = decryptSessionToken<OAuthStateCookiePayload>(rawStateCookie);
  const returnTo = sanitizeReturnTo(statePayload?.returnTo, "/overview");

  const redirectWithStatus = (status: string) => {
    const dest = new URL(returnTo, origin);
    dest.searchParams.set("auth", status);
    const res = NextResponse.redirect(dest, {
      status: 302,
      headers: {
        ...rl.headers,
        "Cache-Control": "no-store",
      },
    });
    res.cookies.set(OAUTH_STATE_COOKIE_NAME, "", buildSecureCookieOptions(0));
    return res;
  };

  if (!isGoogleAuthConfigured()) {
    return redirectWithStatus("unconfigured");
  }

  const oauthError = reqUrl.searchParams.get("error");
  if (oauthError) {
    return redirectWithStatus(oauthError === "access_denied" ? "cancelled" : "error");
  }

  const code = reqUrl.searchParams.get("code")?.trim() || "";
  const state = reqUrl.searchParams.get("state")?.trim() || "";

  if (
    !code ||
    !state ||
    !statePayload ||
    !timingSafeEqualStr(state, statePayload.state) ||
    Date.now() - statePayload.createdAt > 10 * 60 * 1000
  ) {
    return redirectWithStatus("invalid_state");
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokens = await exchangeGoogleAuthCode({
      code,
      codeVerifier: statePayload.codeVerifier,
      redirectUri,
    });
    const user = await fetchGoogleUserProfile(tokens.accessToken);

    const sessionPayload: GoogleSessionPayload = {
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresAt: Date.now() + tokens.expiresInSec * 1000,
    };

    const dest = new URL(returnTo, origin);
    dest.searchParams.set("auth", "connected");
    const res = NextResponse.redirect(dest, {
      status: 302,
      headers: {
        ...rl.headers,
        "Cache-Control": "no-store",
      },
    });
    res.cookies.set(OAUTH_STATE_COOKIE_NAME, "", buildSecureCookieOptions(0));
    res.cookies.set(
      SESSION_COOKIE_NAME,
      encryptSessionToken(sessionPayload),
      buildSecureCookieOptions(SESSION_MAX_AGE_SEC)
    );
    return res;
  } catch {
    return redirectWithStatus("error");
  }
}
