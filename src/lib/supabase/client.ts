"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";
import { getGenshuAuthCookieOptions } from "./cookieOptions";

let browserClient: SupabaseClient | null = null;

/**
 * Returns a memoized Supabase browser client for Client Components.
 * Returns `null` cleanly when Supabase env vars are not configured.
 */
export function createSupabaseBrowserClient(): SupabaseClient | null {
  const cfg = getSupabasePublicConfig();
  if (!cfg) return null;
  if (!browserClient) {
    const hostname = typeof window !== "undefined" ? window.location.hostname : "";
    browserClient = createBrowserClient(cfg.url, cfg.publishableKey, {
      cookieOptions: getGenshuAuthCookieOptions(hostname),
    });
  }
  return browserClient;
}
