import type { StoryProgressState, StoryReaderPrefs } from "../types";

const PROGRESS_KEY = "genshu_story_progress_v1";
const PREFS_KEY = "genshu_story_reader_prefs_v1";

export const DEFAULT_READER_PREFS: StoryReaderPrefs = {
  fontSize: "md",
  lineHeight: "normal",
  showDesignerNotes: false,
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readStoryProgress(): StoryProgressState | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoryProgressState;
    if (!parsed?.bookSlug || !parsed?.chapterSlug) return null;
    return {
      bookSlug: parsed.bookSlug,
      chapterSlug: parsed.chapterSlug,
      scrollPercent: Number(parsed.scrollPercent) || 0,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      updatedAt: parsed.updatedAt || "",
    };
  } catch {
    return null;
  }
}

export function writeStoryProgress(next: StoryProgressState): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
}

export function markChapterProgress(bookSlug: string, chapterSlug: string, scrollPercent: number): StoryProgressState {
  const prev = readStoryProgress();
  const completed = new Set(prev?.completed ?? []);
  if (scrollPercent >= 92) completed.add(`${bookSlug}/${chapterSlug}`);
  const state: StoryProgressState = {
    bookSlug,
    chapterSlug,
    scrollPercent: Math.max(0, Math.min(100, Math.round(scrollPercent))),
    completed: [...completed],
    updatedAt: new Date().toISOString(),
  };
  writeStoryProgress(state);
  return state;
}

export function readReaderPrefs(): StoryReaderPrefs {
  if (!canUseStorage()) return DEFAULT_READER_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_READER_PREFS;
    const parsed = JSON.parse(raw) as Partial<StoryReaderPrefs>;
    return {
      fontSize: parsed.fontSize === "sm" || parsed.fontSize === "lg" ? parsed.fontSize : "md",
      lineHeight:
        parsed.lineHeight === "tight" || parsed.lineHeight === "loose" ? parsed.lineHeight : "normal",
      showDesignerNotes: Boolean(parsed.showDesignerNotes),
    };
  } catch {
    return DEFAULT_READER_PREFS;
  }
}

export function writeReaderPrefs(prefs: StoryReaderPrefs): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

export function chapterProgressKey(bookSlug: string, chapterSlug: string): string {
  return `${bookSlug}/${chapterSlug}`;
}
