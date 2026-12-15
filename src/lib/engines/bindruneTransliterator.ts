/**
 * Phonetic Latin / English Name / Pinyin -> Elder Futhark Transliterator
 * Aligned with verified GitHub repository `fbosch/rune-converter` (★9) digraph & letter rules.
 *
 * Pure leaf engine module (depends only on `../types` and `../data/bindruneCatalogDB`).
 */

import type { RuneDefinition } from "../types";
import { BINDRUNE_RUNE_META, RUNE_BY_ID, type BindruneRuneMeta } from "../data/bindruneCatalogDB";

export interface TransliteratedRuneItem {
  sourceChars: string;
  rune: RuneDefinition;
  meta: BindruneRuneMeta;
}

export interface ElderFutharkNameResult {
  original: string;
  runicText: string;
  items: TransliteratedRuneItem[];
  auspiciousUniqueIds: string[];
}

const DIGRAPH_MAP: Array<[string, string[]]> = [
  ["ing", ["ingwaz"]],
  ["th", ["thurisaz"]],
  ["ng", ["ingwaz"]],
  ["ei", ["eihwaz"]],
  ["ae", ["eihwaz"]],
  ["ch", ["kenaz", "hagalaz"]],
  ["sh", ["sowilo", "hagalaz"]],
  ["qu", ["kenaz", "wunjo"]],
];

const SINGLE_CHAR_MAP: Record<string, string[]> = {
  a: ["ansuz"],
  b: ["berkano"],
  c: ["kenaz"],
  d: ["dagaz"],
  e: ["ehwaz"],
  f: ["fehu"],
  g: ["gebo"],
  h: ["hagalaz"],
  i: ["isa"],
  j: ["jera"],
  k: ["kenaz"],
  l: ["laguz"],
  m: ["mannaz"],
  n: ["nauthiz"],
  o: ["othala"],
  p: ["perthro"],
  q: ["kenaz"],
  r: ["raidho"],
  s: ["sowilo"],
  t: ["tiwaz"],
  u: ["uruz"],
  v: ["fehu"],
  w: ["wunjo"],
  x: ["kenaz", "sowilo"],
  y: ["jera"],
  z: ["algiz"],
};

export function transliterateToElderFuthark(rawText: string): ElderFutharkNameResult {
  const cleaned = (rawText || "").trim();
  const lower = cleaned.toLowerCase();
  const items: TransliteratedRuneItem[] = [];
  const glyphParts: string[] = [];

  let i = 0;
  while (i < lower.length) {
    const ch = lower[i];
    if (/\s/.test(ch)) {
      if (glyphParts.length > 0 && glyphParts[glyphParts.length - 1] !== "᛫") {
        glyphParts.push("᛫");
      }
      i += 1;
      continue;
    }

    let matched = false;
    for (const [dg, ids] of DIGRAPH_MAP) {
      if (lower.startsWith(dg, i)) {
        for (const id of ids) {
          const rune = RUNE_BY_ID[id];
          const meta = BINDRUNE_RUNE_META[id];
          if (rune && meta) {
            items.push({ sourceChars: cleaned.slice(i, i + dg.length), rune, meta });
            glyphParts.push(rune.glyph);
          }
        }
        i += dg.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    const singleIds = SINGLE_CHAR_MAP[ch];
    if (singleIds) {
      for (const id of singleIds) {
        const rune = RUNE_BY_ID[id];
        const meta = BINDRUNE_RUNE_META[id];
        if (rune && meta) {
          items.push({ sourceChars: cleaned[i], rune, meta });
          glyphParts.push(rune.glyph);
        }
      }
    }
    i += 1;
  }

  const auspiciousUniqueIds = Array.from(
    new Set(items.filter((it) => it.meta.isAuspiciousForTattoo).map((it) => it.rune.id)),
  );

  return {
    original: cleaned,
    runicText: glyphParts.join(""),
    items,
    auspiciousUniqueIds,
  };
}
