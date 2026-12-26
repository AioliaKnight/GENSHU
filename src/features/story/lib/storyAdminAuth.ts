import { timingSafeEqualStr } from "@/lib/auth/sessionCrypto";

export type StoryAdminAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 503; error: string };

export function readBearerToken(request: Request): string | null {
  const header = request.headers.get("authorization") || request.headers.get("Authorization");
  if (!header) return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || null;
}

export function authorizeStoryAdmin(request: Request): StoryAdminAuthResult {
  const expected = process.env.STORY_ADMIN_TOKEN?.trim() || "";
  if (!expected) {
    return { ok: false, status: 503, error: "STORY_ADMIN_TOKEN 尚未設定，管理端點暫不可用" };
  }
  const provided = readBearerToken(request);
  if (!provided || !timingSafeEqualStr(provided, expected)) {
    return { ok: false, status: 401, error: "未授權" };
  }
  return { ok: true };
}
