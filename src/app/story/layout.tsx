import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildStoryMetadata } from "@/features/story/lib/storyMetadata";

export const metadata: Metadata = {
  ...buildStoryMetadata({
    title: "故事書齋",
    description: "GENSHU 故事書齋：以連載小說讀懂命盤裡的出廠設定。",
  }),
  robots: { index: true, follow: true },
};

export default function StoryLayout({ children }: { children: ReactNode }) {
  return children;
}
