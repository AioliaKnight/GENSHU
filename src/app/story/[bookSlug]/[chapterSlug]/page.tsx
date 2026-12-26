import { notFound } from "next/navigation";
import { StoryReaderView } from "@/features/story/components/StoryReaderView";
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
