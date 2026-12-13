import { NextResponse } from "next/server";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  executeMcpTool,
  MCP_PROTOCOL_VERSION,
  MCP_TOOLS_MANIFEST,
} from "@/lib/mcp/manifest";

export const runtime = "nodejs";

/**
 * GET /api/mcp — Public MCP 2026 Discovery Manifest & Scientific Conventions Endpoint
 */
export async function GET() {
  return NextResponse.json({
    protocolVersion: MCP_PROTOCOL_VERSION,
    serverInfo: {
      name: "mingli-studio-mcp",
      title: BRAND_IDENTITY.fullName,
      version: "2.0.0",
      description: BRAND_IDENTITY.tagline,
    },
    capabilities: {
      tools: { listChanged: false },
    },
    knowledgeBase: {
      dbFileCount: KB_MANIFEST.dbFileCount,
    },
    tools: MCP_TOOLS_MANIFEST,
    conventions: CALCULATION_CONVENTIONS,
  });
}

/**
 * POST /api/mcp — JSON-RPC 2.0 MCP Server Handler (initialize / tools/list / tools/call)
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = body?.id ?? null;
    const method = String(body?.method || "");
    const params = (body?.params || {}) as Record<string, unknown>;

    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: MCP_PROTOCOL_VERSION,
          serverInfo: {
            name: "mingli-studio-mcp",
            version: "2.0.0",
          },
          capabilities: { tools: {} },
        },
      });
    }

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          tools: MCP_TOOLS_MANIFEST,
        },
      });
    }

    if (method === "tools/call") {
      const toolName = String(params.name || "");
      const toolArgs = (params.arguments || {}) as Record<string, unknown>;
      const data = executeMcpTool(toolName, toolArgs);
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(data, null, 2),
            },
          ],
          structuredContent: data,
        },
      });
    }

    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        error: {
          code: -32601,
          message: `Unsupported MCP method: ${method}`,
        },
      },
      { status: 400 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : "Internal MCP execution error",
        },
      },
      { status: 500 }
    );
  }
}
