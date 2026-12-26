import { StoryBookshelfView } from "@/features/story/components/StoryBookshelfView";
import { buildStoryMetadata } from "@/features/story/lib/storyMetadata";
import { listStoryBooks } from "@/features/story/lib/storyRepository";

export const dynamic = "force-static";

export const metadata = buildStoryMetadata({
  title: "故事書齋",
  description: "GENSHU 故事書齋：以連載小說讀懂命盤裡的出廠設定。",
});

export default function StoryBookshelfPage() {
  const books = listStoryBooks();
  return <StoryBookshelfView books={books} />;
}
