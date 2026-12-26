"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { genshuStudioHref, storyHref } from "../lib/storyLinks";
import {
  DEFAULT_READER_PREFS,
  markChapterProgress,
  readReaderPrefs,
  readStoryProgress,
  writeReaderPrefs,
} from "../lib/storyProgress";
import { visibleBlocks } from "../lib/storyParser";
import type { StoryBlock } from "../types";
import type { ParsedStoryDocument, StoryBook, StoryChapter, StoryReaderPrefs } from "../types";
import { StoryMarkdownBlocks } from "./StoryMarkdown";
import { StoryMasthead } from "./StoryMasthead";
import { StoryThemeBoot } from "./StoryThemeBoot";

const FONT_CLASS = { sm: "text-[1rem]", md: "text-[1.125rem]", lg: "text-[1.25rem]" } as const;
const LINE_CLASS = { tight: "leading-7", normal: "leading-8", loose: "leading-9" } as const;

function isManuscriptTitleBlock(block: StoryBlock, chapterTitle: string): boolean {
  if (block.type !== "heading" && block.type !== "paragraph") return false;
  const text = block.text.replace(/\s+/g, "");
  return (
    text.includes("玄樞起源") ||
    text.includes("小說與遊戲設計註解版") ||
    text === chapterTitle.replace(/\s+/g, "") ||
    /^(前傳|序章|第[一二三四五六七八九十]+章)[：:]/.test(block.text) ||
    /^(專案定位|視覺基調|文字調性|敘事調性|本章核心錨定|文件版本)[：:]/.test(block.text)
  );
}

export function StoryReaderView({
  book,
  chapter,
  document,
  prev,
  next,
}: {
  book: StoryBook;
  chapter: StoryChapter;
  document: ParsedStoryDocument | null;
  prev: StoryChapter | null;
  next: StoryChapter | null;
}) {
  const [prefs, setPrefs] = useState<StoryReaderPrefs>(DEFAULT_READER_PREFS);
  const [tocOpen, setTocOpen] = useState(false);
  const locked = chapter.status !== "published" || (chapter.accessTier !== "free" && chapter.accessTier !== "preview");

  useEffect(() => {
    setPrefs(readReaderPrefs());
  }, []);

  useEffect(() => {
    if (locked) return;
    const saved = readStoryProgress();
    const shouldRestore =
      saved?.bookSlug === book.slug &&
      saved.chapterSlug === chapter.chapterSlug &&
      saved.scrollPercent > 1;

    const restore = () => {
      if (!shouldRestore || !saved) return;
      const max = window.document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      window.scrollTo(0, (saved.scrollPercent / 100) * max);
    };

    const onScroll = () => {
      const max = window.document.documentElement.scrollHeight - window.innerHeight;
      const percent = max <= 0 ? 100 : (window.scrollY / max) * 100;
      markChapterProgress(book.slug, chapter.chapterSlug, percent);
    };

    const frame = window.requestAnimationFrame(() => {
      restore();
      window.requestAnimationFrame(restore);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [book.slug, chapter.chapterSlug, locked]);

  const updatePrefs = (patch: Partial<StoryReaderPrefs>) => {
    const nextPrefs = { ...prefs, ...patch };
    setPrefs(nextPrefs);
    writeReaderPrefs(nextPrefs);
  };

  const published = useMemo(
    () => book.chapters.filter((item) => item.status === "published"),
    [book.chapters]
  );

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-page)] text-[var(--text-main)]">
      <StoryThemeBoot />
      <StoryMasthead bookSlug={book.slug} chapterTitle={chapter.title} />

      <div className="sticky top-14 z-20 border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-page)_94%,transparent)]">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 px-4 py-2">
          <button
            type="button"
            onClick={() => setTocOpen((open) => !open)}
            className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-3 text-[0.85rem]"
          >
            目錄
          </button>
          {(["sm", "md", "lg"] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => updatePrefs({ fontSize: size })}
              className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border px-3 text-[0.85rem] ${
                prefs.fontSize === size ? "border-[var(--accent-brand)] text-[var(--accent-brand)]" : "border-[var(--border-subtle)]"
              }`}
            >
              {size === "sm" ? "小" : size === "md" ? "中" : "大"}
            </button>
          ))}
          {(["tight", "normal", "loose"] as const).map((line) => (
            <button
              key={line}
              type="button"
              onClick={() => updatePrefs({ lineHeight: line })}
              className={`inline-flex min-h-10 items-center rounded-md border px-3 text-[0.85rem] ${
                prefs.lineHeight === line ? "border-[var(--accent-brand)] text-[var(--accent-brand)]" : "border-[var(--border-subtle)]"
              }`}
            >
              {line === "tight" ? "緊" : line === "normal" ? "適中" : "寬"}
            </button>
          ))}
          <button
            type="button"
            onClick={() => updatePrefs({ showDesignerNotes: !prefs.showDesignerNotes })}
            className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-3 text-[0.85rem]"
          >
            {prefs.showDesignerNotes ? "純小說" : "幕後設定手札"}
            <span className="ml-2 text-[0.75rem] text-[var(--text-muted)]">預留會員</span>
          </button>
        </div>
        {tocOpen ? (
          <nav className="mx-auto max-w-3xl space-y-2 px-4 pb-3">
            {published.map((item) => (
              <Link
                key={item.chapterSlug}
                href={storyHref(book.slug, item.chapterSlug)}
                className="flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-3 text-[0.9rem]"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-[0.8rem] tracking-[0.16em] text-[var(--accent-brand)]">{book.title}</p>
        <h1 className="mt-2 font-[family-name:var(--font-noto-serif-tc)] text-[1.7rem] font-medium">{chapter.title}</h1>

        {locked || !document ? (
          <section className="mt-8 rounded-lg border border-[var(--border-subtle)] p-5">
            <p className="text-[1.05rem]">本章尚未公開連載。</p>
            <p className="mt-3 text-[0.95rem] leading-7 text-[var(--text-muted)]">
              後續章節會依單章解鎖或訂閱開放。目前可先讀已刊出的免費章節，或到玄樞排出自己的命盤。
            </p>
            <Link
              href={storyHref(book.slug)}
              className="mt-5 inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-4"
            >
              回到目錄
            </Link>
          </section>
        ) : (
          <>
            {prefs.showDesignerNotes && document.specNote ? (
              <aside className="mt-6 rounded-lg border border-[var(--border-subtle)] px-4 py-3">
                <p className="mb-2 text-[0.8rem] tracking-[0.16em] text-[var(--accent-brand)]">專案規格與章節規劃</p>
                <ul className="space-y-2 text-[0.95rem] text-[var(--text-muted)]">
                  {document.specNote.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </aside>
            ) : null}

            <article className="mt-8">
              {document.sections.map((section) => (
                <section key={section.id} className="mb-10">
                  <StoryMarkdownBlocks
                    blocks={visibleBlocks(section, prefs.showDesignerNotes).filter(
                      (block) => block.type !== "spec" && !isManuscriptTitleBlock(block, chapter.title)
                    )}
                    fontSizeClass={FONT_CLASS[prefs.fontSize]}
                    lineHeightClass={LINE_CLASS[prefs.lineHeight]}
                  />
                  {prefs.showDesignerNotes
                    ? section.dynamicSlots.map((slot) => (
                        <aside
                          key={slot.id}
                          className="mt-4 rounded-lg border border-[var(--border-subtle)] px-4 py-3"
                        >
                          <p className="mb-2 text-[0.8rem] tracking-[0.16em] text-[var(--accent-brand)]">
                            動態台詞插槽｜{slot.title}
                          </p>
                          <p className="text-[0.95rem] leading-7 text-[var(--text-muted)]">{slot.instruction}</p>
                        </aside>
                      ))
                    : null}
                </section>
              ))}
            </article>

            <aside className="mt-10 rounded-lg border border-[var(--accent-gold-ornament)] p-5">
              <p className="text-[0.8rem] tracking-[0.16em] text-[var(--accent-brand)]">讀完這一章</p>
              <h2 className="mt-2 text-[1.15rem] font-medium">{chapter.ctaTitle}</h2>
              <p className="mt-2 text-[0.95rem] leading-7 text-[var(--text-muted)]">{chapter.ctaBody}</p>
              <a
                href={genshuStudioHref(chapter.ctaModule)}
                className="mt-4 inline-flex min-h-10 items-center rounded-md bg-[var(--accent-brand)] px-4 text-[0.95rem] text-[var(--bg-page)]"
              >
                前往玄樞免費排盤
              </a>
            </aside>
          </>
        )}

        <nav className="mt-8 flex flex-wrap justify-between gap-3">
          {prev ? (
            <Link
              href={storyHref(book.slug, prev.chapterSlug)}
              className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-4"
            >
              上一章
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={storyHref(book.slug, next.chapterSlug)}
              className="inline-flex min-h-10 items-center rounded-md border border-[var(--border-subtle)] px-4"
            >
              下一章
            </Link>
          ) : null}
        </nav>
      </main>
    </div>
  );
}
