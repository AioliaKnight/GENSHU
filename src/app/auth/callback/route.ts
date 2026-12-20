import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import { sanitizeReturnTo } from "@/lib/auth/sessionCrypto";

/**
 * Supabase Auth PKCE OAuth & Magic Link Callback Route (`/auth/callback`)
 * Exchanges the one-time `code` for an HTTP-only SSR session cookie, attaching
 * every cookie directly to the redirect response so Vercel/Next.js 16 never
 * drops session cookies during the 302 redirect.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const rawNext = searchParams.get("next") || "/overview";
  const safeNext = sanitizeReturnTo(rawNext);

  const forwardedHost = request.headers.get("x-forwarded-host");
  const isLocal = process.env.NODE_ENV === "development";
  const redirectBase =
    !isLocal && forwardedHost ? `https://${forwardedHost}` : origin;

  const destUrl = new URL(safeNext, redirectBase);
  ["auth", "authError", "code", "error", "error_code", "error_description"].forEach((k) =>
    destUrl.searchParams.delete(k)
  );

  const cfg = getSupabasePublicConfig();

  if (cfg) {
    const response = NextResponse.redirect(destUrl, { status: 302 });
    response.headers.set("Cache-Control", "no-store");

    const supabase = createServerClient(cfg.url, cfg.publishableKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    });

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return response;
      }
    }

    // Double-hit / prefetch guard (common on iOS Safari & installed PWAs):
    // if the user already has a valid session cookie, proceed without an error flash.
    const { data: existing } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));
    if (existing?.user) {
      return response;
    }
  }

  const fallback = new URL("/login", redirectBase);
  fallback.searchParams.set("authError", "supabase_callback_failed");
  const errRes = NextResponse.redirect(fallback.toString(), { status: 302 });
  errRes.headers.set("Cache-Control", "no-store");
  return errRes;
}
