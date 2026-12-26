import { NextResponse } from "next/server";
import { apiErrorResponse, checkRateLimit, parseJsonBody, rateLimitExceededResponse, sanitizeText } from "@/lib/apiGuard";
import { authorizeStoryAdmin } from "@/features/story/lib/storyAdminAuth";
import { parseStoryMarkdown } from "@/features/story/lib/storyParser";
import { getStoryBook, listStoryBooks } from "@/features/story/lib/storyRepository";
import type { ChapterAccessTier, ChapterStatus } from "@/features/story/types";

export const runtime = "nodejs";

const ACCESS_TIERS = new Set<ChapterAccessTier>(["free", "preview", "paid_unlock", "subscription"]);
const STATUSES = new Set<ChapterStatus>(["draft", "scheduled", "published"]);

function unauthorized(result: { status: 401 | 503; error: string }) {
  return apiErrorResponse(result.status, result.error);
}

function validateMarkdownPayload(body: Record<string, unknown>) {
  const markdown = typeof body.markdown === "string" ? body.markdown : "";
  if (!markdown.trim()) {
    return { ok: false as const, error: "markdown 不可為空" };
  }
  const parsed = parseStoryMarkdown(markdown);
  const accessTier = typeof body.accessTier === "string" ? body.accessTier : "free";
  const status = typeof body.status === "string" ? body.status : "draft";
  if (!ACCESS_TIERS.has(accessTier as ChapterAccessTier)) {
    return { ok: false as const, error: "accessTier 無效" };
  }
  if (!STATUSES.has(status as ChapterStatus)) {
    return { ok: false as const, error: "status 無效" };
  }
  return {
    ok: true as const,
    parsed,
    accessTier: accessTier as ChapterAccessTier,
    status: status as ChapterStatus,
    bookSlug: sanitizeText(body.bookSlug, 80, "genshu-origin"),
    chapterSlug: sanitizeText(body.chapterSlug, 80, ""),
    dryRun: body.dryRun !== false,
  };
}

export async function GET(request: Request) {
  const auth = authorizeStoryAdmin(request);
  if (!auth.ok) return unauthorized(auth);
  const rl = checkRateLimit(request, { namespace: "story-admin", limit: 60, windowMs: 60_000 });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const books = listStoryBooks().map((book) => ({
    slug: book.slug,
    title: book.title,
    chapters: book.chapters.map((chapter) => ({
      chapterSlug: chapter.chapterSlug,
      title: chapter.title,
      accessTier: chapter.accessTier,
      status: chapter.status,
      wordCount: chapter.wordCount,
      readingMinutes: chapter.readingMinutes,
    })),
  }));

  return NextResponse.json({
    ok: true,
    mode: "bundled-markdown",
    persistence: "phase-1-static",
    books,
  });
}

export async function POST(request: Request) {
  const auth = authorizeStoryAdmin(request);
  if (!auth.ok) return unauthorized(auth);
  const rl = checkRateLimit(request, { namespace: "story-admin", limit: 30, windowMs: 60_000 });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsedBody = await parseJsonBody(request, { maxBytes: 512_000 });
  if (!parsedBody.ok) return apiErrorResponse(parsedBody.status, parsedBody.error);

  const validated = validateMarkdownPayload(parsedBody.data);
  if (!validated.ok) return apiErrorResponse(400, validated.error);

  const book = getStoryBook(validated.bookSlug);
  return NextResponse.json({
    ok: true,
    dryRun: true,
    persisted: false,
    reason: "Phase 1 僅做 Markdown 驗證與預覽，章節仍以靜態稿存放，尚未建立 story_chapters 資料表。",
    bookExists: Boolean(book),
    bookSlug: validated.bookSlug,
    chapterSlug: validated.chapterSlug,
    accessTier: validated.accessTier,
    status: validated.status,
    wordCount: validated.parsed.wordCount,
    readingMinutes: validated.parsed.readingMinutes,
    designerNotesCount: validated.parsed.designerNotes.length,
    dynamicSlotsCount: validated.parsed.dynamicSlots.length,
    pureNovelPreview: validated.parsed.pureNovelText.slice(0, 1200),
  });
}

export async function PATCH(request: Request) {
  const auth = authorizeStoryAdmin(request);
  if (!auth.ok) return unauthorized(auth);
  const rl = checkRateLimit(request, { namespace: "story-admin", limit: 30, windowMs: 60_000 });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsedBody = await parseJsonBody(request, { maxBytes: 512_000 });
  if (!parsedBody.ok) return apiErrorResponse(parsedBody.status, parsedBody.error);

  const markdown = typeof parsedBody.data.markdown === "string" ? parsedBody.data.markdown : "";
  const parsed = markdown.trim() ? parseStoryMarkdown(markdown) : null;
  return NextResponse.json({
    ok: true,
    dryRun: true,
    persisted: false,
    reason: "Phase 1 PATCH 僅回傳驗證結果，不寫入遠端資料表。",
    wordCount: parsed?.wordCount ?? null,
    designerNotesCount: parsed?.designerNotes.length ?? null,
    pureNovelPreview: parsed?.pureNovelText.slice(0, 1200) ?? null,
  });
}
