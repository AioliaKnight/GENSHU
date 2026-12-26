import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryBookDetailView } from "@/features/story/components/StoryBookDetailView";
import { buildStoryMetadata } from "@/features/story/lib/storyMetadata";
import { getStoryBook, getStorySettingDossier, listStoryBooks } from "@/features/story/lib/storyRepository";

export function generateStaticParams() {
  return listStoryBooks().map((book) => ({ bookSlug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ bookSlug: string }>;
}): Promise<Metadata> {
  const { bookSlug } = await params;
  const book = getStoryBook(bookSlug);
  if (!book) return {};
  return buildStoryMetadata({
    title: book.title,
    description: book.synopsis,
    bookSlug: book.slug,
  });
}

export default async function StoryBookPage({
  params,
}: {
  params: Promise<{ bookSlug: string }>;
}) {
  const { bookSlug } = await params;
  const book = getStoryBook(bookSlug);
  const dossier = getStorySettingDossier(bookSlug);
  if (!book || !dossier) notFound();
  return <StoryBookDetailView book={book} dossier={dossier} />;
}
