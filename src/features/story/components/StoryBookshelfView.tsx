"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { storyHref } from "../lib/storyLinks";
import { readStoryProgress } from "../lib/storyProgress";
import type { StoryBook } from "../types";
import { StoryMasthead } from "./StoryMasthead";
import { StoryThemeBoot } from "./StoryThemeBoot";

export function StoryBookshelfView({ books }: { books: StoryBook[] }) {
  const [progressLabel, setProgressLabel] = useState("開始閱讀");
  const [continueHref, setContinueHref] = useState<string | null>(null);

  useEffect(() => {
    const progress = readStoryProgress();
    if (!progress) return;
    const book = books.find((item) => item.slug === progress.bookSlug);
    const chapter = book?.chapters.find((item) => item.chapterSlug === progress.chapterSlug);
    if (!book || !chapter) return;
    setProgressLabel("繼續閱讀");
    setContinueHref(storyHref(book.slug, chapter.chapterSlug));
  }, [books]);

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-page)] text-[var(--text-main)]">
      <StoryThemeBoot />
      <StoryMasthead />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-[0.8rem] tracking-[0.2em] text-[var(--accent-brand)]">GENSHU STORY</p>
        <h1 className="mt-2 font-[family-name:var(--font-noto-serif-tc)] text-[1.8rem] font-medium">
          故事書齋
        </h1>
        <p className="mt-3 max-w-2xl text-[1rem] leading-7 text-[var(--text-muted)]">
          以連載小說讀懂命盤裡的出廠設定。先從《玄樞 起源》讀起，讀完一章可回到玄樞排出自己的盤。
        </p>

        <section className="mt-8 grid gap-6">
          {books.map((book) => {
            const published = book.chapters.filter((chapter) => chapter.status === "published");
            const startHref = continueHref && progressLabel === "繼續閱讀"
              ? continueHref
              : storyHref(book.slug, published[0]?.chapterSlug);
            return (
              <article
                key={book.slug}
                className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-page)_88%,var(--text-main)_4%)] md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
              >
                <Link href={storyHref(book.slug)} className="block">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-page)]">
                    <img
                      src={book.coverSrc}
                      alt={book.coverAlt}
                      width={1200}
                      height={675}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
                <div className="flex flex-col justify-center space-y-4 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[0.8rem] text-[var(--text-muted)]">
                    <span className="rounded-md border border-[var(--border-subtle)] px-2 py-1">{book.statusLabel}</span>
                    <span>{published.length} 章已刊</span>
                  </div>
                  <h2 className="font-[family-name:var(--font-noto-serif-tc)] text-[1.4rem] font-medium">
                    {book.title}
                  </h2>
                  <p className="text-[1rem] leading-7 text-[var(--text-muted)]">{book.synopsis}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={startHref}
                      className="inline-flex min-h-10 items-center rounded-md bg-[var(--accent-brand)] px-4 text-[0.95rem] text-[var(--bg-page)]"
                    >
                      {progressLabel}
                    </Link>
                    <Link
                      href={storyHref(book.slug)}
                      className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-4 text-[0.95rem]"
                    >
                      作品頁
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}
