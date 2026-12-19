import { NextResponse } from "next/server";
import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { MCP_PROTOCOL_VERSION, MCP_TOOLS_MANIFEST } from "@/lib/mcp/manifest";

export const runtime = "nodejs";

/**
 * GET /.well-known/mcp.json — Standard MCP Server Auto-Discovery Document
 * Enables Claude Desktop, Cursor, Gemini, and autonomous AI agents to discover
 * GENSHU's deterministic 10-system metaphysics MCP endpoint automatically.
 */
export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.genshu.app";
  return NextResponse.json(
    {
      schemaVersion: "1.0",
      protocolVersion: MCP_PROTOCOL_VERSION,
      name: "genshu-metaphysics-mcp",
      title: BRAND_IDENTITY.fullName,
      description: BRAND_IDENTITY.tagline,
      homepage: siteUrl,
      endpoint: `${siteUrl}/api/mcp`,
      transport: "streamable-http",
      authentication: {
        type: "optional-bearer",
        note: "Public read-only deterministic calculation tools; rate-limited per IP.",
      },
      knowledgeBase: {
        classicalDbCount: KB_MANIFEST.dbFileCount,
      },
      tools: MCP_TOOLS_MANIFEST.map((t) => ({
        name: t.name,
        title: t.title,
        description: t.description,
      })),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    }
  );
}
