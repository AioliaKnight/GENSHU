import { notFound } from "next/navigation";
import { StoryBookDetailView } from "@/features/story/components/StoryBookDetailView";
import { getStoryBook, getStorySettingDossier, listStoryBooks } from "@/features/story/lib/storyRepository";

export function generateStaticParams() {
  return listStoryBooks().map((book) => ({ bookSlug: book.slug }));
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
