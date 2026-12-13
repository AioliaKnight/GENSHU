import { NextResponse } from "next/server";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { MCP_PROTOCOL_VERSION, MCP_TOOLS_MANIFEST } from "@/lib/mcp/manifest";
import {
  sharedAnalysisCache,
  sharedCompatCache,
  sharedTimingCache,
} from "@/lib/engines/analysisCache";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: BRAND_IDENTITY.enName,
      brandZh: BRAND_IDENTITY.zhName,
      tagline: BRAND_IDENTITY.tagline,
      dbModules: KB_MANIFEST.dbFileCount,
      analysisCache: sharedAnalysisCache.getStats(),
      compatCache: sharedCompatCache.getStats(),
      timingCache: sharedTimingCache.getStats(),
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
        "Cache-Control": "no-store",
      },
    }
  );
}
