"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { storyHref } from "../lib/storyLinks";
import { chapterProgressKey, readStoryProgress } from "../lib/storyProgress";
import type { StoryBook, StorySettingDossier } from "../types";
import { StoryMasthead } from "./StoryMasthead";
import { StoryThemeBoot } from "./StoryThemeBoot";

const TIER_LABEL: Record<string, string> = {
  free: "免費",
  preview: "試讀",
  paid_unlock: "單章解鎖",
  subscription: "訂閱",
};

export function StoryBookDetailView({
  book,
  dossier,
}: {
  book: StoryBook;
  dossier: StorySettingDossier;
}) {
  const [tab, setTab] = useState<"toc" | "world" | "cast">("toc");
  const [completed, setCompleted] = useState<string[]>([]);
  const published = book.chapters.filter((chapter) => chapter.status === "published");

  useEffect(() => {
    setCompleted(readStoryProgress()?.completed ?? []);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-page)] text-[var(--text-main)]">
      <StoryThemeBoot />
      <StoryMasthead bookSlug={book.slug} />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:gap-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)]">
            <img
              src={book.coverSrc}
              alt={book.coverAlt}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mt-5 text-[0.8rem] tracking-[0.18em] text-[var(--accent-brand)] md:mt-0">{book.subtitle}</p>
            <h1 className="mt-2 font-[family-name:var(--font-noto-serif-tc)] text-[1.8rem] font-medium">{book.title}</h1>
            <p className="mt-3 text-[1rem] leading-7 text-[var(--text-muted)]">{book.synopsis}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              ["toc", "章節目錄"],
              ["world", "世界觀"],
              ["cast", "角色檔案"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex min-h-10 items-center rounded-md border px-4 text-[0.9rem] ${
                tab === key
                  ? "border-[var(--accent-brand)] text-[var(--accent-brand)]"
                  : "border-[var(--border-subtle)] text-[var(--text-main)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "toc" ? (
          <ol className="mt-6 space-y-3">
            {book.chapters.map((chapter) => {
              const locked = chapter.status !== "published" || chapter.accessTier !== "free";
              const done = completed.includes(chapterProgressKey(book.slug, chapter.chapterSlug));
              const href = storyHref(book.slug, chapter.chapterSlug);
              return (
                <li key={chapter.chapterSlug}>
                  <Link
                    href={href}
                    className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] px-4 py-3"
                  >
                    <div>
                      <p className="text-[1rem]">{chapter.title}</p>
                      <p className="text-[0.8rem] text-[var(--text-muted)]">
                        {chapter.status === "published"
                          ? `${chapter.wordCount} 字 · 約 ${chapter.readingMinutes} 分鐘`
                          : "即將連載"}
                        {done ? " · 已讀完" : ""}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[var(--border-subtle)] px-2 py-1 text-[0.75rem] text-[var(--text-muted)]">
                      {locked ? "待解鎖" : TIER_LABEL[chapter.accessTier]}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : null}

        {tab === "world" ? (
          <section className="mt-6 space-y-4 text-[1rem] leading-7 text-[var(--text-muted)]">
            <p>{dossier.lead}</p>
            <p className="whitespace-pre-line">{dossier.world}</p>
          </section>
        ) : null}

        {tab === "cast" ? (
          <section className="mt-6 grid gap-3">
            {dossier.characters.map((character) => (
              <article key={character.name} className="rounded-lg border border-[var(--border-subtle)] p-4">
                <h2 className="text-[1.05rem] font-medium">{character.name}</h2>
                <p className="mt-1 text-[0.8rem] text-[var(--accent-brand)]">{character.role}</p>
                <p className="mt-2 text-[0.95rem] leading-7 text-[var(--text-muted)]">{character.summary}</p>
              </article>
            ))}
          </section>
        ) : null}

        {published[0] ? (
          <div className="mt-8">
            <Link
              href={storyHref(book.slug, published[0].chapterSlug)}
              className="inline-flex min-h-10 items-center rounded-md bg-[var(--accent-brand)] px-4 text-[0.95rem] text-[var(--bg-page)]"
            >
              從{published[0].subtitle}讀起
            </Link>
          </div>
        ) : null}
      </main>
    </div>
  );
}
