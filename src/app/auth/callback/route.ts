import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { sanitizeReturnTo } from "@/lib/auth/sessionCrypto";

/**
 * Supabase Auth PKCE OAuth & Magic Link Callback Route (`/auth/callback`)
 * Exchanges the one-time `code` for an HTTP-only SSR session cookie, then
 * redirects safely to the requested internal path (preventing open redirects).
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const rawNext = searchParams.get("next") || "/tarot-app";
  const safeNext = sanitizeReturnTo(rawNext);

  if (code) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return NextResponse.redirect(`${origin}${safeNext}`);
      }
    }
  }

  const fallback = new URL("/login", origin);
  fallback.searchParams.set("authError", "supabase_callback_failed");
  return NextResponse.redirect(fallback.toString());
}
