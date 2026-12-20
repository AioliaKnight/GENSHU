import { TAROT_78_DECK, type TarotSuit } from "./index";

export type SRSGrade = "again" | "hard" | "good" | "easy";

export interface SRSCardProgress {
  /** 0 = new/learning, 1 = 1d, 2 = 3d, 3 = 7d, 4 = 14d, 5 = 30d mastered */
  box: number;
  /** Epoch ms when the card is next due for review */
  dueAt: number;
  reviews: number;
  lastReviewedAt: number;
}

export type SRSStore = Record<string, SRSCardProgress>;

export const SRS_STORAGE_KEY = "genshu_tarot_srs_v1";

/** Intervals in days indexed by Leitner box (0..5) */
export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;

export function loadSRSStore(): SRSStore {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as SRSStore) : {};
  } catch {
    return {};
  }
}

export function saveSRSStore(store: SRSStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function computeNextSRS(
  current: SRSCardProgress | undefined,
  grade: SRSGrade,
  nowMs = Date.now()
): SRSCardProgress {
  const prevBox = current?.box ?? 0;
  let nextBox = prevBox;

  if (grade === "again") nextBox = 0;
  else if (grade === "hard") nextBox = Math.max(1, prevBox);
  else if (grade === "good") nextBox = Math.min(5, prevBox + 1);
  else if (grade === "easy") nextBox = Math.min(5, prevBox + 2);

  const intervalDays = BOX_INTERVAL_DAYS[nextBox] ?? 1;
  const dueAt =
    grade === "again"
      ? nowMs + 10 * 60 * 1000 // retry in 10 minutes
      : nowMs + intervalDays * 24 * 60 * 60 * 1000;

  return {
    box: nextBox,
    dueAt,
    reviews: (current?.reviews ?? 0) + 1,
    lastReviewedAt: nowMs,
  };
}

export function previewIntervalLabel(
  current: SRSCardProgress | undefined,
  grade: SRSGrade
): string {
  const next = computeNextSRS(current, grade);
  if (grade === "again") return "10 分鐘";
  const days = BOX_INTERVAL_DAYS[next.box] ?? 1;
  return `${days} 天後`;
}

export function getSRSSummary(store: SRSStore, nowMs = Date.now()): {
  reviewed: number;
  dueNow: number;
  mastered: number;
  bySuit: Record<TarotSuit, { total: number; mastered: number; learning: number }>;
} {
  const bySuit: Record<TarotSuit, { total: number; mastered: number; learning: number }> = {
    major: { total: 0, mastered: 0, learning: 0 },
    wands: { total: 0, mastered: 0, learning: 0 },
    cups: { total: 0, mastered: 0, learning: 0 },
    swords: { total: 0, mastered: 0, learning: 0 },
    pentacles: { total: 0, mastered: 0, learning: 0 },
  };

  let reviewed = 0;
  let dueNow = 0;
  let mastered = 0;

  for (const card of TAROT_78_DECK) {
    bySuit[card.suit].total += 1;
    const prog = store[card.id];
    if (!prog) {
      dueNow += 1;
      continue;
    }
    reviewed += 1;
    if (prog.box >= 3) {
      mastered += 1;
      bySuit[card.suit].mastered += 1;
    } else {
      bySuit[card.suit].learning += 1;
    }
    if (prog.dueAt <= nowMs) {
      dueNow += 1;
    }
  }

  return { reviewed, dueNow, mastered, bySuit };
}

/**
 * Inspired by FSRS exam-to-card workflows: automatically push missed exam cards
 * back to Box 0 (due immediately) so spaced-repetition reviews prioritize weak spots.
 */
export function enqueueCardMistakeInSRS(cardId: string, nowMs = Date.now()): void {
  const store = loadSRSStore();
  const prev = store[cardId];
  store[cardId] = {
    box: 0,
    dueAt: nowMs,
    reviews: prev ? prev.reviews : 0,
    lastReviewedAt: prev ? prev.lastReviewedAt : nowMs,
  };
  saveSRSStore(store);
}
