import { NextResponse } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Read-Only Supabase Connection Verification Endpoint (`/api/supabase/health`)
 * Verifies Auth JWKS / REST reachability without exposing any secrets or mutating data.
 */
export async function GET() {
  const cfg = getSupabasePublicConfig();
  if (!cfg) {
    return NextResponse.json(
      { ok: false, configured: false, message: "Supabase env vars not configured" },
      { status: 200 }
    );
  }

  try {
    const jwksRes = await fetch(`${cfg.url}/auth/v1/.well-known/jwks.json`, {
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });

    const supabase = await createSupabaseServerClient();
    let tableCheck: { table: string; readable: boolean; rowCount?: number } | null = null;

    if (supabase) {
      const { data, error } = await supabase
        .from("user_profiles")
        .select("id")
        .limit(1);
      if (!error) {
        tableCheck = {
          table: "user_profiles",
          readable: true,
          rowCount: Array.isArray(data) ? data.length : 0,
        };
      }
    }

    return NextResponse.json(
      {
        ok: jwksRes.ok,
        configured: true,
        authReachable: jwksRes.ok,
        tableCheck,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, authReachable: false },
      { status: 503 }
    );
  }
}
