import { NextResponse } from "next/server";
import { checkRateLimit, rateLimitExceededResponse } from "@/lib/apiGuard";
import {
  SESSION_COOKIE_NAME,
  decryptSessionToken,
  isGoogleAuthConfigured,
  readCookieFromRequest,
  type GoogleSessionPayload,
} from "@/lib/auth/sessionCrypto";

/**
 * GET /api/auth/session
 * Returns public Google account sign-in status (NEVER exposes OAuth access/refresh tokens).
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "auth-session",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const configured = isGoogleAuthConfigured();
  const rawCookie = readCookieFromRequest(request, SESSION_COOKIE_NAME);
  const session = decryptSessionToken<GoogleSessionPayload>(rawCookie);

  if (!configured || !session?.user?.sub) {
    return NextResponse.json(
      {
        configured,
        authenticated: false,
        user: null,
      },
      {
        headers: {
          ...rl.headers,
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return NextResponse.json(
    {
      configured,
      authenticated: true,
      user: session.user,
    },
    {
      headers: {
        ...rl.headers,
        "Cache-Control": "no-store",
      },
    }
  );
}
