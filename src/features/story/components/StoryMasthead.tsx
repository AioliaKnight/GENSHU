"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { storyHref } from "../lib/storyLinks";

export function StoryMasthead({
  bookSlug,
  chapterTitle,
}: {
  bookSlug?: string;
  chapterTitle?: string;
}) {
  const [ink, setInk] = useState(true);
  const [homeHref, setHomeHref] = useState("/story");
  const [bookHref, setBookHref] = useState(bookSlug ? `/story/${bookSlug}` : "/story");

  useEffect(() => {
    setInk(document.documentElement.classList.contains("theme-ink"));
    setHomeHref(storyHref());
    if (bookSlug) setBookHref(storyHref(bookSlug));
  }, [bookSlug]);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("theme-ink");
    document.documentElement.classList.toggle("theme-ink", next);
    window.localStorage.setItem("mingli_theme_v1", next ? "ink" : "paper");
    setInk(next);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-page)_92%,transparent)] backdrop-blur-sm">
      <div className="mx-auto flex min-h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <div className="min-w-0">
          <Link
            href={homeHref}
            className="inline-flex min-h-10 items-center font-[family-name:var(--font-latin-display)] text-[0.95rem] tracking-[0.18em] text-[var(--text-main)]"
          >
            GENSHU
          </Link>
          <p className="truncate text-[0.8rem] text-[var(--text-muted)]">
            {chapterTitle || (bookSlug ? "玄樞 起源" : "故事書齋")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {bookSlug ? (
            <Link
              href={bookHref}
              className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-3 text-[0.85rem] text-[var(--text-main)]"
            >
              作品頁
            </Link>
          ) : null}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-[var(--border-subtle)] px-3 text-[0.85rem] text-[var(--text-main)]"
          >
            {ink ? "陽面" : "陰面"}
          </button>
        </div>
      </div>
    </header>
  );
}
