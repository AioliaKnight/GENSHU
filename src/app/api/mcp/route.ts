import { NextResponse } from "next/server";
import { SpanKind, SpanStatusCode, trace } from "@opentelemetry/api";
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

const MCP_TRACER = trace.getTracer("mingli-studio-mcp", "2.1.0");

const REGISTERED_MCP_METHODS = new Set<string>([
  "initialize",
  "notifications/initialized",
  "ping",
  "tools/list",
  "tools/call",
]);

const REGISTERED_TOOL_NAMES = new Set<string>(
  MCP_TOOLS_MANIFEST.map((tool) => tool.name)
);

type McpErrorType =
  | "rate_limited"
  | "unauthorized"
  | "payload_too_large"
  | "parse_error"
  | "invalid_params"
  | "unknown_tool"
  | "method_not_found"
  | "internal_error";

type RpcClientName =
  | "claude"
  | "cursor"
  | "codex"
  | "gemini"
  | "vscode"
  | "windsurf"
  | "node"
  | "python"
  | "go"
  | "other";

/**
 * Map caller headers / initialize clientInfo strictly into a fixed low-cardinality
 * client name allowlist. Never returns a raw User-Agent or caller-supplied string.
 */
function resolveRpcClientName(
  req: Request,
  clientInfoName?: unknown
): RpcClientName | undefined {
  const candidates: string[] = [];
  if (typeof clientInfoName === "string" && clientInfoName.trim()) {
    candidates.push(clientInfoName.toLowerCase());
  }
  const ua = req.headers.get("user-agent");
  if (ua && ua.trim()) {
    candidates.push(ua.toLowerCase());
  }
  if (candidates.length === 0) return undefined;

  const hay = candidates.join(" ");
  if (hay.includes("claude") || hay.includes("anthropic")) return "claude";
  if (hay.includes("cursor")) return "cursor";
  if (hay.includes("codex") || hay.includes("openai")) return "codex";
  if (hay.includes("gemini") || hay.includes("antigravity")) return "gemini";
  if (hay.includes("windsurf") || hay.includes("codeium")) return "windsurf";
  if (hay.includes("vscode") || hay.includes("visual studio code")) return "vscode";
  if (hay.includes("node") || hay.includes("undici")) return "node";
  if (hay.includes("python") || hay.includes("httpx") || hay.includes("aiohttp") || hay.includes("urllib")) {
    return "python";
  }
  if (hay.includes("go-http-client") || /\bgo\//.test(hay)) return "go";
  return "other";
}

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
 * POST /api/mcp — JSON-RPC 2.0 MCP Server Handler
 * Handles: initialize, notifications/initialized, ping, tools/list, tools/call.
 * Emits exactly one OpenTelemetry SERVER span per MCP request/notification
 * following GenAI MCP semantic conventions (without annotating the outer HTTP span).
 */
export async function POST(req: Request) {
  return MCP_TRACER.startActiveSpan(
    "_OTHER",
    { kind: SpanKind.SERVER },
    async (span) => {
      const markError = (errorType: McpErrorType) => {
        span.setAttribute("error.type", errorType);
        span.setStatus({ code: SpanStatusCode.ERROR });
      };

      const initialClient = resolveRpcClientName(req);
      if (initialClient) {
        span.setAttribute("vercel.rpc.client.name", initialClient);
      }

      try {
        const rl = checkRateLimit(req, {
          namespace: "mcp:post",
          limit: 30,
          windowMs: 60_000,
        });
        if (!rl.allowed) {
          span.setAttribute("mcp.method.name", "_OTHER");
          markError("rate_limited");
          return rateLimitExceededResponse(rl);
        }

        const requiredKey = process.env.MCP_API_KEY?.trim();
        if (requiredKey) {
          const authHeader = req.headers.get("authorization") || "";
          if (authHeader !== `Bearer ${requiredKey}`) {
            span.setAttribute("mcp.method.name", "_OTHER");
            markError("unauthorized");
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
          span.setAttribute("mcp.method.name", "_OTHER");
          markError(parsed.status === 413 ? "payload_too_large" : "parse_error");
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

        const body = parsed.data;
        const id = (body.id as string | number | null | undefined) ?? null;
        const rawMethod = typeof body.method === "string" ? body.method.trim() : "";
        const methodName = REGISTERED_MCP_METHODS.has(rawMethod) ? rawMethod : "_OTHER";
        const params =
          body.params && typeof body.params === "object" && !Array.isArray(body.params)
            ? (body.params as Record<string, unknown>)
            : {};

        span.setAttribute("mcp.method.name", methodName);
        span.updateName(methodName);

        if (methodName === "initialize") {
          const clientInfo =
            params.clientInfo && typeof params.clientInfo === "object" && !Array.isArray(params.clientInfo)
              ? (params.clientInfo as Record<string, unknown>)
              : undefined;
          const resolvedClient = resolveRpcClientName(req, clientInfo?.name);
          if (resolvedClient) {
            span.setAttribute("vercel.rpc.client.name", resolvedClient);
          }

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

        if (methodName === "notifications/initialized") {
          return new NextResponse(null, { status: 202, headers: rl.headers });
        }

        if (methodName === "ping") {
          return NextResponse.json(
            {
              jsonrpc: "2.0",
              id,
              result: {},
            },
            { headers: rl.headers }
          );
        }

        if (methodName === "tools/list") {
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

        if (methodName === "tools/call") {
          const rawToolName = typeof params.name === "string" ? params.name.trim() : "";
          if (!rawToolName || rawToolName.length > 80) {
            markError("invalid_params");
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

          if (!REGISTERED_TOOL_NAMES.has(rawToolName)) {
            markError("unknown_tool");
            return NextResponse.json(
              {
                jsonrpc: "2.0",
                id,
                error: {
                  code: -32602,
                  message: "Unknown MCP tool",
                },
              },
              { status: 400, headers: rl.headers }
            );
          }

          // Only set gen_ai.tool.name and span target for verified registered tools
          span.setAttribute("gen_ai.tool.name", rawToolName);
          span.updateName(`tools/call ${rawToolName}`);

          const toolArgs =
            params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)
              ? (params.arguments as Record<string, unknown>)
              : {};
          const data = executeMcpTool(rawToolName, toolArgs);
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

        markError("method_not_found");
        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id,
            error: {
              code: -32601,
              message: "Unsupported MCP method",
            },
          },
          { status: 400, headers: rl.headers }
        );
      } catch {
        markError("internal_error");
        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id: null,
            error: {
              code: -32603,
              message: "Internal MCP execution error",
            },
          },
          { status: 500 }
        );
      } finally {
        span.end();
      }
    }
  );
}
