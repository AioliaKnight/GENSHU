import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/config";

/**
 * Next.js 16 Proxy — Keeps Supabase Auth SSR cookies fresh across navigations.
 * Runs as a zero-overhead pass-through when Supabase env vars are not set,
 * and strictly bypasses `/auth/callback` so PKCE `code_verifier` cookies are
 * never raced or mutated before `exchangeCodeForSession` executes.
 */
export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/auth/callback")) {
    return NextResponse.next({ request });
  }

  // If Supabase fell back to Site URL (`/?code=...`) after OAuth, forward cleanly
  // to `/auth/callback` so PKCE exchange completes and returns to the originating app (e.g. `/tarot-app`).
  if (
    request.nextUrl.pathname === "/" &&
    (request.nextUrl.searchParams.has("code") || request.nextUrl.searchParams.has("token_hash"))
  ) {
    const cbUrl = request.nextUrl.clone();
    cbUrl.pathname = "/auth/callback";
    return NextResponse.redirect(cbUrl, { status: 302 });
  }

  const cfg = getSupabasePublicConfig();
  if (!cfg) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(cfg.url, cfg.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Only refresh when an actual auth token cookie exists (ignore lone PKCE code-verifier cookies).
  const hasSbAuthToken = request.cookies
    .getAll()
    .some(
      (c) =>
        c.name.startsWith("sb-") &&
        c.name.includes("-auth-token") &&
        !c.name.endsWith("-code-verifier")
    );
  if (hasSbAuthToken) {
    await supabase.auth.getUser().catch(() => {});
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|auth/callback|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|manifest\\.webmanifest|tarot-app/manifest\\.webmanifest|\\.well-known/|favicon\\.svg|icon-.*|apple-touch-icon.*|tarot/|mascot/|fonts/|sw\\.js|offline\\.html|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp3|woff2)$).*)",
  ],
};
