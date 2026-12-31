/**
 * Unified Deterministic Narrative Session Engine
 * --------------------------------------------------------------------------
 * Pure leaf engine (imports only mathCore + dedupeNarrative):
 * - Shares a single `SentenceUsedSet` and `motifCounts` ledger across
 *   Overview Chapters, Four-Act Dossier, Everyday Letter, and Summary.
 * - Calibrates register and metaphor temperature strictly from factual chart
 *   posture (`tailwind` / `balanced` / `headwind`), zero Math.random().
 */

import { fnv1a32 } from "../utils/mathCore";
import {
  normalizeSentence,
  sanitizeJoinPunctuation,
  SentenceUsedSet,
} from "../utils/dedupeNarrative";

export type NarrativeTemperature = "tailwind" | "balanced" | "headwind";
export type NarrativeRegister = "quick" | "story" | "classical";

export interface NarrativeSessionParams {
  seed: string;
  annualScore?: number;
  pressureScore?: number;
  isJiYear?: boolean;
  temperature?: NarrativeTemperature;
}

export interface NarrativeSession {
  readonly seed: string;
  readonly temperature: NarrativeTemperature;
  readonly usedSentences: SentenceUsedSet;
  claimMotif: (
    key: string,
    primary: string,
    echoes: readonly string[],
    salt?: string,
  ) => string;
  pickFresh: (salt: string, candidates: readonly string[]) => string;
  temperatureTone: (
    salt: string,
    byTemp: Record<NarrativeTemperature, readonly string[]>,
  ) => string;
  registerText: (text: string | null | undefined) => void;
}

export function inferNarrativeTemperature(params: {
  annualScore?: number;
  pressureScore?: number;
  isJiYear?: boolean;
}): NarrativeTemperature {
  if (
    params.isJiYear ||
    (params.pressureScore ?? 50) >= 68 ||
    (params.annualScore ?? 62) < 56
  ) {
    return "headwind";
  }
  if (
    (params.annualScore ?? 62) >= 68 &&
    !params.isJiYear &&
    (params.pressureScore ?? 50) < 60
  ) {
    return "tailwind";
  }
  return "balanced";
}

function registerClauses(used: SentenceUsedSet, text: string | null | undefined): void {
  if (!text) return;
  const parts = String(text)
    .split(/[。！？\n]/u)
    .map((s) => s.trim())
    .filter((s) => normalizeSentence(s).length >= 14);
  for (const part of parts) {
    used.claim(part);
  }
}

export function createNarrativeSession(
  params: NarrativeSessionParams,
): NarrativeSession {
  const seed = params.seed || "genshu-session";
  const temperature =
    params.temperature ??
    inferNarrativeTemperature({
      annualScore: params.annualScore,
      pressureScore: params.pressureScore,
      isJiYear: params.isJiYear,
    });
  const usedSentences = new SentenceUsedSet();
  const motifCounts = new Map<string, number>();

  const pickFresh = (salt: string, candidates: readonly string[]): string => {
    if (candidates.length === 0) return "";
    const startIdx = fnv1a32(`${seed}|${salt}`) % candidates.length;
    let chosen = sanitizeJoinPunctuation(candidates[startIdx]);
    for (let step = 0; step < candidates.length; step += 1) {
      const cand = sanitizeJoinPunctuation(candidates[(startIdx + step) % candidates.length]);
      const parts = cand
        .split(/[。！？\n]/u)
        .map((s) => s.trim())
        .filter((s) => normalizeSentence(s).length >= 14);
      const probe = parts[0] ?? cand;
      if (usedSentences.claim(probe)) {
        chosen = cand;
        for (const extra of parts.slice(1)) {
          usedSentences.claim(extra);
        }
        return chosen;
      }
    }
    return chosen;
  };

  const claimMotif = (
    key: string,
    primary: string,
    echoes: readonly string[],
    salt?: string,
  ): string => {
    const count = motifCounts.get(key) ?? 0;
    motifCounts.set(key, count + 1);
    if (count === 0) {
      const clean = sanitizeJoinPunctuation(primary);
      registerClauses(usedSentences, clean);
      return clean;
    }
    if (echoes.length === 0) {
      return sanitizeJoinPunctuation(primary);
    }
    return pickFresh(`motif|${key}|${count}|${salt || ""}`, echoes);
  };

  const temperatureTone = (
    salt: string,
    byTemp: Record<NarrativeTemperature, readonly string[]>,
  ): string => {
    const pool = byTemp[temperature];
    if (!pool || pool.length === 0) {
      return pickFresh(`${salt}|balanced`, byTemp.balanced || []);
    }
    return pickFresh(`${salt}|${temperature}`, pool);
  };

  return {
    seed,
    temperature,
    usedSentences,
    claimMotif,
    pickFresh,
    temperatureTone,
    registerText: (text) => registerClauses(usedSentences, text),
  };
}
