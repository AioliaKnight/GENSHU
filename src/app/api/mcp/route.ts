import { NextResponse } from "next/server";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  executeMcpTool,
  MCP_PROTOCOL_VERSION,
  MCP_TOOLS_MANIFEST,
} from "@/lib/mcp/manifest";
import {
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";

export const runtime = "nodejs";

/**
 * GET /api/mcp — Public MCP 2026 Discovery Manifest & Scientific Conventions Endpoint
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "mcp:get",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  return NextResponse.json(
    {
      protocolVersion: MCP_PROTOCOL_VERSION,
      serverInfo: {
        name: "mingli-studio-mcp",
        title: BRAND_IDENTITY.fullName,
        version: "2.1.0",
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
    },
    { headers: rl.headers }
  );
}

/**
 * POST /api/mcp — JSON-RPC 2.0 MCP Server Handler (initialize / tools/list / tools/call)
 * Optional bearer token guard via MCP_API_KEY env var + sliding-window IP rate limit.
 */
export async function POST(req: Request) {
  const rl = checkRateLimit(req, {
    namespace: "mcp:post",
    limit: 30,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const requiredKey = process.env.MCP_API_KEY?.trim();
  if (requiredKey) {
    const authHeader = req.headers.get("authorization") || "";
    if (authHeader !== `Bearer ${requiredKey}`) {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id: null,
          error: {
            code: -32001,
            message: "Unauthorized MCP request",
          },
        },
        { status: 401, headers: rl.headers }
      );
    }
  }

  const parsed = await parseJsonBody(req, { maxBytes: 32_768 });
  if (!parsed.ok) {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: parsed.status === 413 ? -32600 : -32700,
          message: parsed.error,
        },
      },
      { status: parsed.status, headers: rl.headers }
    );
  }

  try {
    const body = parsed.data;
    const id = (body.id as string | number | null | undefined) ?? null;
    const method = typeof body.method === "string" ? body.method : "";
    const params =
      body.params && typeof body.params === "object" && !Array.isArray(body.params)
        ? (body.params as Record<string, unknown>)
        : {};

    if (method === "initialize") {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: MCP_PROTOCOL_VERSION,
            serverInfo: {
              name: "mingli-studio-mcp",
              version: "2.1.0",
            },
            capabilities: { tools: {} },
          },
        },
        { headers: rl.headers }
      );
    }

    if (method === "tools/list") {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            tools: MCP_TOOLS_MANIFEST,
          },
        },
        { headers: rl.headers }
      );
    }

    if (method === "tools/call") {
      const toolName = typeof params.name === "string" ? params.name.trim() : "";
      if (!toolName || toolName.length > 80) {
        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id,
            error: {
              code: -32602,
              message: "Invalid or missing tool name",
            },
          },
          { status: 400, headers: rl.headers }
        );
      }
      const toolArgs =
        params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)
          ? (params.arguments as Record<string, unknown>)
          : {};
      const data = executeMcpTool(toolName, toolArgs);
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: {
            isError: false,
            content: [
              {
                type: "text",
                text: JSON.stringify(data, null, 2),
              },
            ],
            structuredContent: data,
          },
        },
        { headers: rl.headers }
      );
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
      { status: 400, headers: rl.headers }
    );
  } catch {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32603,
          message: "Internal MCP execution error",
        },
      },
      { status: 500, headers: rl.headers }
    );
  }
}
