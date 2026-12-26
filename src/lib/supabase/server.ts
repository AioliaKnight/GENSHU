import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies, headers } from "next/headers";
import { getSupabasePublicConfig, getSupabaseSecretKey } from "./config";
import { getGenshuAuthCookieOptions, hostnameFromHostHeader, mergeGenshuAuthCookieOptions } from "./cookieOptions";

/**
 * Creates a request-scoped Supabase Server Client wired to Next.js cookies.
 * Safe for Server Components, Route Handlers, and Server Actions.
 */
export async function createSupabaseServerClient(): Promise<SupabaseClient | null> {
  const cfg = getSupabasePublicConfig();
  if (!cfg) return null;

  const cookieStore = await cookies();
  const headerStore = await headers();
  const hostname = hostnameFromHostHeader(headerStore.get("host"));
  return createServerClient(cfg.url, cfg.publishableKey, {
    cookieOptions: getGenshuAuthCookieOptions(hostname),
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, mergeGenshuAuthCookieOptions(hostname, options));
          });
        } catch {
          // Called from a Server Component where setting cookies is not permitted;
          // proxy.ts handles token refresh writes.
        }
      },
    },
  });
}

/**
 * Creates a server-only privileged Supabase Admin Client (`SUPABASE_SECRET_KEY`).
 * NEVER import this in Client Components. Used strictly for Apple 5.1.1(v)
 * permanent account deletion and verified server-side billing webhooks.
 */
export function createSupabaseAdminClient(): SupabaseClient | null {
  const cfg = getSupabasePublicConfig();
  const secret = getSupabaseSecretKey();
  if (!cfg || !secret) return null;

  return createClient(cfg.url, secret, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
