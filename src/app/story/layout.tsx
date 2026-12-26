import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "故事書齋",
  description: "GENSHU 故事書齋：以連載小說讀懂命盤裡的出廠設定。",
  robots: { index: true, follow: true },
};

export default function StoryLayout({ children }: { children: ReactNode }) {
  return children;
}
