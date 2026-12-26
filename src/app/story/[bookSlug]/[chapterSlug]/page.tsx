import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryReaderView } from "@/features/story/components/StoryReaderView";
import { buildStoryMetadata } from "@/features/story/lib/storyMetadata";
import {
  getAdjacentChapters,
  getStoryBook,
  getStoryChapter,
  listStoryBooks,
  parseChapterDocument,
} from "@/features/story/lib/storyRepository";

export function generateStaticParams() {
  return listStoryBooks().flatMap((book) =>
    book.chapters.map((chapter) => ({
      bookSlug: book.slug,
      chapterSlug: chapter.chapterSlug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookSlug: string; chapterSlug: string }>;
}): Promise<Metadata> {
  const { bookSlug, chapterSlug } = await params;
  const book = getStoryBook(bookSlug);
  const chapter = getStoryChapter(bookSlug, chapterSlug);
  if (!book || !chapter) return {};
  return buildStoryMetadata({
    title: `${chapter.title}｜${book.title}`,
    description: `${book.title} ${chapter.title}`,
    bookSlug: book.slug,
    chapterSlug: chapter.chapterSlug,
  });
}

export default async function StoryChapterPage({
  params,
}: {
  params: Promise<{ bookSlug: string; chapterSlug: string }>;
}) {
  const { bookSlug, chapterSlug } = await params;
  const book = getStoryBook(bookSlug);
  const chapter = getStoryChapter(bookSlug, chapterSlug);
  if (!book || !chapter) notFound();
  const parsed = parseChapterDocument(chapter);
  const adjacent = getAdjacentChapters(bookSlug, chapterSlug);
  return (
    <StoryReaderView
      book={book}
      chapter={chapter}
      document={parsed}
      prev={adjacent.prev}
      next={adjacent.next}
    />
  );
}
