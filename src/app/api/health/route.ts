import { NextResponse } from "next/server";
import pkg from "../../../../package.json";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { MCP_PROTOCOL_VERSION, MCP_TOOLS_MANIFEST } from "@/lib/mcp/manifest";
import { checkRateLimit, rateLimitExceededResponse } from "@/lib/apiGuard";
import { isGoogleAuthConfigured } from "@/lib/auth/sessionCrypto";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "health",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  return NextResponse.json(
    {
      status: "ok",
      version: pkg.version,
      service: BRAND_IDENTITY.enName,
      brandZh: BRAND_IDENTITY.zhName,
      tagline: BRAND_IDENTITY.tagline,
      dbModules: KB_MANIFEST.dbFileCount,
      cacheActive: true,
      googleAuthConfigured: isGoogleAuthConfigured(),
      conventionsCount: CALCULATION_CONVENTIONS.length,
      mcp: {
        endpoint: "/api/mcp",
        protocolVersion: MCP_PROTOCOL_VERSION,
        toolsCount: MCP_TOOLS_MANIFEST.length,
      },
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        ...rl.headers,
        "Cache-Control": "no-store",
      },
    }
  );
}
