import { NextResponse } from "next/server";
import { checkRateLimit, rateLimitExceededResponse } from "@/lib/apiGuard";
import { revokeGoogleToken } from "@/lib/auth/googleDriveVault";
import {
  SESSION_COOKIE_NAME,
  buildSecureCookieOptions,
  decryptSessionToken,
  readCookieFromRequest,
  type GoogleSessionPayload,
} from "@/lib/auth/sessionCrypto";

/**
 * POST /api/auth/logout
 * Clears the encrypted HttpOnly session cookie and revokes the Google OAuth token (best-effort).
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "auth-logout",
    limit: 20,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const rawCookie = readCookieFromRequest(request, SESSION_COOKIE_NAME);
  const session = decryptSessionToken<GoogleSessionPayload>(rawCookie);
  const tokenToRevoke = session?.refreshToken || session?.accessToken;
  if (tokenToRevoke) {
    await revokeGoogleToken(tokenToRevoke);
  }

  const res = NextResponse.json(
    { ok: true, message: "已安全登出 Google 帳號。" },
    {
      headers: {
        ...rl.headers,
        "Cache-Control": "no-store",
      },
    }
  );
  res.cookies.set(SESSION_COOKIE_NAME, "", buildSecureCookieOptions(0));
  return res;
}
