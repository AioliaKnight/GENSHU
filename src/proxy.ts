import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/config";

/**
 * Next.js 16 Proxy — Keeps Supabase Auth SSR cookies fresh across navigations.
 * Runs as a zero-overhead pass-through when Supabase env vars are not set.
 */
export async function proxy(request: NextRequest) {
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

  // Trigger lightweight token refresh when a session cookie exists.
  const hasSbCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-"));
  if (hasSbCookie) {
    await supabase.auth.getUser().catch(() => {});
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.svg|icon-.*|apple-touch-icon.*|tarot/|fonts/|sw\\.js|offline\\.html|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp3|woff2)$).*)",
  ],
};
