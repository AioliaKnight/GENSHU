import type { ElementName } from "../types";
import { KANGXI_CHAR_DB } from "../data/kangxiAnd81DB";
import { ZODIAC_RADICAL_RULES } from "../data/nameologyDeepDB";
import {
  CLASSICAL_NAME_PAIR_DB,
  NAMING_CHAR_LEXICON,
  type ClassicalNamePair,
  type NamingCorpusTag,
  type NamingGenderTag,
  type NamingLexiconChar,
  type NamingStyleTag,
} from "../data/namingLexiconDB";
import { analyzeNameology } from "./nameologyEngine";
import { evaluateNamePhoneticsAndRecommendations } from "./namePhoneticsEngine";

export type DiceRollStrategy = "smart" | "poetic";

export interface DiceRollOptions {
  surname: string;
  xiYong: ElementName[];
  jiShen: ElementName[];
  zodiac?: string;
  gender?: NamingGenderTag;
  style?: "all" | NamingStyleTag;
  corpus?: "all" | NamingCorpusTag;
  nameLength?: 1 | 2;
  strategy?: DiceRollStrategy;
  count?: number;
  excludeFullNames?: string[];
  rng?: () => number;
}

export interface DiceNameSuggestion {
  givenName: string;
  fullName: string;
  score: number;
  sanCai: string;
  sanCaiLuck: string;
  goodGridCount: number;
  zodiacGrade: string;
  phoneticsScore: number;
  phoneticsPattern: string;
  cadenceLabel: string;
  charNotes: { char: string; element: ElementName; strokes: number; meaning: string }[];
  corpus?: NamingCorpusTag;
  literarySource?: string;
  literaryVerse?: string;
  pairMeaning?: string;
  styleLabel: NamingStyleTag;
  dieFace: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface DiceRollBatchResult {
  diceFaces: [1 | 2 | 3 | 4 | 5 | 6, 1 | 2 | 3 | 4 | 5 | 6];
  suggestions: DiceNameSuggestion[];
  poolStats: {
    lexiconSize: number;
    classicalPairs: number;
    zodiacSafeChars: number;
  };
}

const LEXICON_BY_CHAR: Record<string, NamingLexiconChar> = Object.fromEntries(
  NAMING_CHAR_LEXICON.map((item) => [item.char, item])
);

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function genderMatches(itemGender: NamingGenderTag, requested: NamingGenderTag): boolean {
  if (requested === "unisex") return true;
  return itemGender === requested || itemGender === "unisex";
}

function rollDie(rng: () => number): 1 | 2 | 3 | 4 | 5 | 6 {
  return (Math.floor(rng() * 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * 命理骰子隨機取名引擎（整合康熙五行字庫 × 六大典籍詩詞名典 × 五格三才與聲調實算）
 * - 自動避開生肖忌用字根，支援依典籍（詩經／楚辭／唐詩／宋詞／經史子集／現代雅韻）篩選。
 * - 可切換「吉運加權」或「詩詞靈感」擲骰策略，並支援傳入自訂 rng 進行決定性單元測試。
 */
export function rollDiceNameBatch(options: DiceRollOptions): DiceRollBatchResult {
  const rng = options.rng ?? Math.random;
  const surname = (options.surname || "林").trim() || "林";
  const xiYong = options.xiYong.length > 0 ? options.xiYong : (["木", "火"] as ElementName[]);
  const jiShen = options.jiShen || [];
  const gender: NamingGenderTag = options.gender ?? "unisex";
  const style: "all" | NamingStyleTag = options.style ?? "all";
  const corpus: "all" | NamingCorpusTag = options.corpus ?? "all";
  const nameLength: 1 | 2 = options.nameLength ?? 2;
  const strategy: DiceRollStrategy = options.strategy ?? "smart";
  const count = Math.max(1, Math.min(12, options.count ?? 6));
  const excludeSet = new Set(options.excludeFullNames || []);

  const zodiacRule = options.zodiac ? ZODIAC_RADICAL_RULES[options.zodiac] : undefined;
  const badSet = new Set(Array.from(zodiacRule?.badChars || ""));
  const goodSet = new Set(Array.from(zodiacRule?.goodChars || ""));
  const surnameChars = new Set(Array.from(surname));

  // 1. Build zodiac-safe & gender/style-filtered character pools
  const zodiacSafeAll = NAMING_CHAR_LEXICON.filter(
    (c) => !badSet.has(c.char) && !surnameChars.has(c.char)
  );
  const genderFiltered = zodiacSafeAll.filter((c) => genderMatches(c.gender, gender));
  const styleFiltered =
    style === "all"
      ? genderFiltered
      : genderFiltered.filter((c) => c.styles.includes(style));

  const activePool =
    styleFiltered.length >= 12
      ? styleFiltered
      : genderFiltered.length >= 12
      ? genderFiltered
      : zodiacSafeAll;

  // XiYong prioritized pool vs non-JiShen pool
  const xiPool = activePool.filter((c) => xiYong.includes(c.element));
  const nonJiPool = activePool.filter((c) => !jiShen.includes(c.element));
  const primaryPool = xiPool.length >= 6 ? xiPool : nonJiPool.length >= 8 ? nonJiPool : activePool;
  const secondaryPool = nonJiPool.length >= 10 ? nonJiPool : activePool;

  // Sort primary pool with slight preference for zodiacGood chars before shuffling segments
  const shuffledPrimary = shuffleWithRng(
    [...primaryPool]
      .sort((a, b) => Number(goodSet.has(b.char)) - Number(goodSet.has(a.char)))
      .slice(0, Math.max(18, primaryPool.length)),
    rng
  );
  const shuffledSecondary = shuffleWithRng(secondaryPool, rng);

  // 2. Gather candidate given names (blending classical pairs + generated pairs)
  interface RawCandidate {
    givenName: string;
    classical?: ClassicalNamePair;
    styleLabel: NamingStyleTag;
  }

  const candidateMap = new Map<string, RawCandidate>();

  if (nameLength === 2) {
    // Filter classical poetic pairs (strictly by corpus when specified)
    const eligiblePairs = CLASSICAL_NAME_PAIR_DB.filter((p) => {
      if (corpus !== "all" && p.corpus !== corpus) return false;
      if (!genderMatches(p.gender, gender)) return false;
      if (style !== "all" && p.style !== style) return false;
      const chars = Array.from(p.pair);
      return chars.every((ch) => !badSet.has(ch) && !surnameChars.has(ch));
    });

    // If strict style + corpus yields very few pairs, relax style within the locked corpus
    const corpusFallbackPairs =
      corpus !== "all" && eligiblePairs.length < count
        ? CLASSICAL_NAME_PAIR_DB.filter((p) => {
            if (p.corpus !== corpus) return false;
            if (!genderMatches(p.gender, gender)) return false;
            const chars = Array.from(p.pair);
            return chars.every((ch) => !badSet.has(ch) && !surnameChars.has(ch));
          })
        : eligiblePairs;

    const shuffledPairs = shuffleWithRng(corpusFallbackPairs, rng);
    const pairQuota = corpus !== "all" ? Math.max(24, count * 3) : strategy === "poetic" ? 24 : 14;
    for (const p of shuffledPairs.slice(0, pairQuota)) {
      const full = surname + p.pair;
      if (excludeSet.has(full)) continue;
      candidateMap.set(p.pair, {
        givenName: p.pair,
        classical: p,
        styleLabel: p.style,
      });
    }

    // Generate fresh XiYong-guided 2-character combinations
    let attempts = 0;
    const targetTotal = corpus !== "all" && candidateMap.size >= count ? candidateMap.size + 6 : 46;
    while (candidateMap.size < targetTotal && attempts < 180) {
      attempts += 1;
      const c1 = shuffledPrimary[Math.floor(rng() * shuffledPrimary.length)];
      const secondSource = strategy === "smart" && rng() < 0.65 ? shuffledPrimary : shuffledSecondary;
      const c2 = secondSource[Math.floor(rng() * secondSource.length)];
      if (!c1 || !c2 || c1.char === c2.char) continue;
      const givenName = c1.char + c2.char;
      const full = surname + givenName;
      if (excludeSet.has(full) || candidateMap.has(givenName)) continue;
      const inferredStyle: NamingStyleTag =
        style !== "all"
          ? style
          : c1.styles.find((s) => c2.styles.includes(s)) || c1.styles[0] || "溫潤雅緻";
      candidateMap.set(givenName, {
        givenName,
        styleLabel: inferredStyle,
      });
    }
  } else {
    // Single-character given name mode
    for (const c of shuffledPrimary) {
      const full = surname + c.char;
      if (excludeSet.has(full)) continue;
      candidateMap.set(c.char, {
        givenName: c.char,
        styleLabel: style !== "all" ? style : c.styles[0] || "現代簡約",
      });
      if (candidateMap.size >= 24) break;
    }
  }

  // 3. Score every candidate live with Nameology + Phonetics engines
  const scored: { suggestion: DiceNameSuggestion; rankWeight: number }[] = [];

  for (const cand of candidateMap.values()) {
    const fullName = surname + cand.givenName;
    const analysis = analyzeNameology(fullName, undefined, xiYong, jiShen, options.zodiac);
    const phonetics = evaluateNamePhoneticsAndRecommendations(fullName, xiYong, options.zodiac);
    const grids = Object.values(analysis.fiveGrids);
    const goodGridCount = grids.filter(
      (g) => g.luck.startsWith("大吉") || g.luck.startsWith("半吉")
    ).length;
    const sanCaiLuck = analysis.sanCaiFlow?.classicalLuck || analysis.sanCaiFlow?.grade || "平";

    const charNotes = Array.from(cand.givenName).map((ch) => {
      const lex = LEXICON_BY_CHAR[ch];
      const kEntry = KANGXI_CHAR_DB[ch];
      return {
        char: ch,
        element: kEntry?.[1] ?? lex?.element ?? "木",
        strokes: kEntry?.[0] ?? 10,
        meaning: lex?.meaning || "康熙實查雅字",
      };
    });

    const literarySource =
      cand.classical?.source ||
      Array.from(cand.givenName)
        .map((ch) => LEXICON_BY_CHAR[ch]?.source)
        .find(Boolean);

    const suggestion: DiceNameSuggestion = {
      givenName: cand.givenName,
      fullName,
      score: analysis.baziMatchScore,
      sanCai: analysis.sanCai,
      sanCaiLuck,
      goodGridCount,
      zodiacGrade: analysis.zodiacAudit?.grade || "生肖中和",
      phoneticsScore: phonetics.harmonyScore,
      phoneticsPattern: phonetics.pattern,
      cadenceLabel: phonetics.cadenceLabel,
      charNotes,
      corpus: cand.classical?.corpus,
      literarySource,
      literaryVerse: cand.classical?.verse,
      pairMeaning: cand.classical?.meaning,
      styleLabel: cand.styleLabel,
      dieFace: rollDie(rng),
    };

    const sanCaiBonus = sanCaiLuck === "大吉" ? 5 : sanCaiLuck === "中吉" || sanCaiLuck === "吉" ? 2.5 : 0;
    const corpusLockBonus = corpus !== "all" && cand.classical?.corpus === corpus ? 26 : 0;
    const poeticBonus = cand.classical ? (strategy === "poetic" ? 12 : 3.5) : 0;
    const jitter = strategy === "poetic" ? rng() * 8 : rng() * 3;
    const rankWeight =
      analysis.baziMatchScore * 0.74 +
      phonetics.harmonyScore * 0.26 +
      sanCaiBonus +
      corpusLockBonus +
      poeticBonus +
      jitter;

    scored.push({ suggestion, rankWeight });
  }

  // Sort by weighted rank and pick `count` diverse names, then sort final batch by score descending
  scored.sort((a, b) => b.rankWeight - a.rankWeight);
  const topSlice = scored.slice(0, Math.min(scored.length, Math.max(count * 2, 12)));
  const picked = shuffleWithRng(topSlice, rng)
    .slice(0, count)
    .map((x) => x.suggestion)
    .sort((a, b) => b.score - a.score || b.phoneticsScore - a.phoneticsScore);

  return {
    diceFaces: [rollDie(rng), rollDie(rng)],
    suggestions: picked,
    poolStats: {
      lexiconSize: NAMING_CHAR_LEXICON.length,
      classicalPairs: CLASSICAL_NAME_PAIR_DB.length,
      zodiacSafeChars: zodiacSafeAll.length,
    },
  };
}
