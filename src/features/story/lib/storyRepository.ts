import { readFileSync } from "node:fs";
import path from "node:path";
import { parseStoryMarkdown } from "./storyParser";
import type {
  ParsedStoryDocument,
  StoryBook,
  StoryChapter,
  StoryCharacterDossier,
  StorySettingDossier,
} from "../types";

const CONTENT_ROOT = path.join(process.cwd(), "src/features/story/content");

function readContent(bookSlug: string, fileName: string): string {
  return readFileSync(path.join(CONTENT_ROOT, bookSlug, fileName), "utf8");
}

const GENSHU_ORIGIN_CHAPTERS: StoryChapter[] = [
  {
    bookSlug: "genshu-origin",
    chapterSlug: "prequel",
    title: "前傳：授環之日，出廠的烙印",
    subtitle: "前傳",
    order: 0,
    accessTier: "free",
    status: "published",
    publishedAt: "2026-12-26",
    scheduledFor: null,
    wordCount: 0,
    readingMinutes: 1,
    ctaModule: "bazi",
    ctaTitle: "看看自己的出廠規格",
    ctaBody: "前傳裡的授環禮，對應真實世界的八字出廠盤。到玄樞免費排出自己的四柱，讀懂日主與格局。",
    sourceFile: "00_prequel.md",
    markdown: null,
  },
  {
    bookSlug: "genshu-origin",
    chapterSlug: "prologue",
    title: "序章：墨雨子時，碎環見源",
    subtitle: "序章",
    order: 1,
    accessTier: "free",
    status: "published",
    publishedAt: "2026-12-26",
    scheduledFor: null,
    wordCount: 0,
    readingMinutes: 1,
    ctaModule: "ziwei",
    ctaTitle: "打開自己的紫微命盤",
    ctaBody: "序章把丙下星環轉成金繕星環。到玄樞排出紫微十二宮，看看命宮裡真正的引擎。",
    sourceFile: "01_prologue.md",
    markdown: null,
  },
  {
    bookSlug: "genshu-origin",
    chapterSlug: "chapter-1",
    title: "第一章：瓦肆無名坊",
    subtitle: "第一章",
    order: 2,
    accessTier: "free",
    status: "published",
    publishedAt: "2026-12-26",
    scheduledFor: null,
    wordCount: 0,
    readingMinutes: 1,
    ctaModule: "natal",
    ctaTitle: "查出自己的上升星座",
    ctaBody: "琳瑯點破的是上升星座這層出門面具。到玄樞排出西洋本命盤，對照自己的上升與太陽。",
    sourceFile: "02_chapter1.md",
    markdown: null,
  },
  {
    bookSlug: "genshu-origin",
    chapterSlug: "chapter-2",
    title: "第二章：墨雨舊書坊",
    subtitle: "第二章",
    order: 3,
    accessTier: "paid_unlock",
    status: "scheduled",
    publishedAt: null,
    scheduledFor: null,
    wordCount: 0,
    readingMinutes: 0,
    ctaModule: "home",
    ctaTitle: "先回玄樞書齋",
    ctaBody: "後續章節將陸續連載。你可以先到玄樞排出自己的命盤，對照故事裡的東西方線索。",
    sourceFile: null,
    markdown: null,
  },
];

const BOOKS: StoryBook[] = [
  {
    slug: "genshu-origin",
    title: "玄樞 起源 · GENSHU ORIGIN",
    subtitle: "宋韻賽博龐克長篇連載",
    synopsis:
      "新汴京以命盤劃分三六九等。聽雨茶館的年輕說書人在授環禮被判丙下，直到墨雨子時把唯讀星環轉成金繕星環，才發現裂縫可以修成最硬的金線。",
    coverSrc: "/story/genshu-origin/baize-heng.webp",
    coverAlt: "青瓷金繕靈獸衡立於銅版星圖前的橫幅",
    statusLabel: "連載中",
    settingFile: "00_setting.md",
    chapters: GENSHU_ORIGIN_CHAPTERS,
  },
];

function hydrateChapter(chapter: StoryChapter): StoryChapter {
  if (!chapter.sourceFile) return chapter;
  const markdown = readContent(chapter.bookSlug, chapter.sourceFile);
  const parsed = parseStoryMarkdown(markdown);
  return {
    ...chapter,
    markdown,
    wordCount: parsed.wordCount,
    readingMinutes: parsed.readingMinutes,
    title: chapter.title || parsed.title,
  };
}

export function listStoryBooks(): StoryBook[] {
  return BOOKS.map((book) => ({
    ...book,
    chapters: book.chapters.map(hydrateChapter),
  }));
}

export function getStoryBook(bookSlug: string): StoryBook | null {
  const book = BOOKS.find((item) => item.slug === bookSlug);
  if (!book) return null;
  return {
    ...book,
    chapters: book.chapters.map(hydrateChapter),
  };
}

export function listPublishedChapters(bookSlug: string): StoryChapter[] {
  const book = getStoryBook(bookSlug);
  if (!book) return [];
  return book.chapters.filter((chapter) => chapter.status === "published");
}

export function getStoryChapter(bookSlug: string, chapterSlug: string): StoryChapter | null {
  const book = getStoryBook(bookSlug);
  return book?.chapters.find((chapter) => chapter.chapterSlug === chapterSlug) ?? null;
}

export function getAdjacentChapters(bookSlug: string, chapterSlug: string): {
  prev: StoryChapter | null;
  next: StoryChapter | null;
} {
  const published = listPublishedChapters(bookSlug);
  const index = published.findIndex((chapter) => chapter.chapterSlug === chapterSlug);
  return {
    prev: index > 0 ? published[index - 1] : null,
    next: index >= 0 && index < published.length - 1 ? published[index + 1] : null,
  };
}

export function parseChapterDocument(chapter: StoryChapter): ParsedStoryDocument | null {
  if (!chapter.markdown) return null;
  return parseStoryMarkdown(chapter.markdown);
}

function extractLead(markdown: string): string {
  const parsed = parseStoryMarkdown(markdown);
  for (const section of parsed.sections) {
    for (const block of section.blocks) {
      if (block.type === "paragraph") return block.text;
    }
  }
  return "";
}

function extractCharacters(markdown: string): StoryCharacterDossier[] {
  const lines = markdown.split("\n");
  const characters: StoryCharacterDossier[] = [];
  let current: StoryCharacterDossier | null = null;
  let inCast = false;
  for (const line of lines) {
    if (/核心角色立體檔案/.test(line)) {
      inCast = true;
      continue;
    }
    if (inCast && /^#\s+\*\*六、/.test(line)) break;
    if (!inCast) continue;
    const heading = line.match(/^#\s+\*\*\d+\\?\.\s*(.+?)\*\*$/);
    if (heading) {
      if (current) characters.push(current);
      const name = heading[1].replace(/（.*?）/g, "").replace(/｜.*$/, "").trim();
      current = { name, role: heading[1].trim(), summary: "" };
      continue;
    }
    if (current && /^\*\s+/.test(line.trim()) && !current.summary) {
      current.summary = line.replace(/^\*\s+/, "").replace(/\*\*/g, "").trim();
    }
  }
  if (current) characters.push(current);
  return characters.filter((item) => item.name);
}

export function getStorySettingDossier(bookSlug: string): StorySettingDossier | null {
  const book = BOOKS.find((item) => item.slug === bookSlug);
  if (!book) return null;
  const rawMarkdown = readContent(bookSlug, book.settingFile);
  const worldMatch = rawMarkdown.match(/# \*\*二、世界觀架構[\s\S]*?(?=\n# \*\*三、)/);
  return {
    title: book.title,
    lead: extractLead(rawMarkdown),
    world: (worldMatch?.[0] || "")
      .split("\n")
      .filter((line) => line.trim() && !line.startsWith("#") && !line.startsWith("|"))
      .slice(0, 4)
      .join("\n"),
    characters: extractCharacters(rawMarkdown),
    rawMarkdown,
  };
}

/** Phase 2 hook: merge remote chapters when a story table exists. Phase 1 returns bundled only. */
export async function mergeRemoteStoryChapters(book: StoryBook): Promise<StoryBook> {
  return book;
}
