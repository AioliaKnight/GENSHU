import { StoryBookshelfView } from "@/features/story/components/StoryBookshelfView";
import { listStoryBooks } from "@/features/story/lib/storyRepository";

export const dynamic = "force-static";

export default function StoryBookshelfPage() {
  const books = listStoryBooks();
  return <StoryBookshelfView books={books} />;
}
