/**
 * Lean /wiki encyclopedia props built on the server.
 * Client components receive this payload only — never the source *DB modules.
 */

import { TWENTY_EIGHT_MANSIONS_DB } from "@/lib/data/almanacDailyGodsDB";
import { ZIWEI_83_PATTERNS_DB } from "@/lib/data/ziwei83PatternsDB";
import {
  ZIWEI_STAR_CLASSICAL_BASIS_DB,
  ZIWEI_TWELVE_PALACE_CANONS,
} from "@/lib/data/ziweiPalaceCanonDB";
import { SIX_DOMAIN_CANON_DB } from "@/lib/data/ziweiSixDomainsCanonDB";
import { GLOSSARY_LIST, type GlossaryEntry } from "@/lib/glossary";
import {
  mansionSlug,
  palaceSlug,
  patternSlug,
  softenWikiText,
  starSlug,
} from "@/lib/wikiArticles";
import type {
  WikiEncyclopediaCatalog,
  WikiGlossaryCategory,
} from "@/lib/wikiCatalog.types";

export type {
  WikiEncyclopediaCatalog,
  WikiLeanDomain,
  WikiLeanGlossaryTerm,
  WikiLeanMansion,
  WikiLeanPalace,
  WikiLeanPattern,
  WikiLeanStar,
} from "@/lib/wikiCatalog.types";

const GLOSSARY_STUDIO: Record<
  WikiGlossaryCategory,
  { href: string; label: string }
> = {
  八字: { href: "/bazi", label: "子平八字排盤" },
  姓名五行: { href: "/naming", label: "康熙命名工坊" },
  紫微: { href: "/ziwei", label: "紫微斗數命盤" },
  星盤: { href: "/natal", label: "西洋本命星盤" },
  人類圖: { href: "/humandesign", label: "人類圖・基因天命" },
  塔羅: { href: "/tarot", label: "偉特塔羅占卜" },
  盧恩: { href: "/runes", label: "北歐盧恩符文" },
  風水: { href: "/tools", label: "奇門・六壬・玄空羅盤" },
  六爻: { href: "/liuyao", label: "京房六爻納甲" },
  交叉驗證: { href: "/cross", label: "十脈交叉論證" },
  工具: { href: "/tools", label: "奇門・六壬・玄空羅盤" },
};

function studioForGlossary(category: GlossaryEntry["category"]) {
  return GLOSSARY_STUDIO[category];
}

export function buildWikiEncyclopediaCatalog(): WikiEncyclopediaCatalog {
  const mansions = Object.values(TWENTY_EIGHT_MANSIONS_DB);
  return {
    counts: {
      ziweiPatterns83: ZIWEI_83_PATTERNS_DB.length,
      majorStars: Object.keys(ZIWEI_STAR_CLASSICAL_BASIS_DB).length,
      twelvePalaces: Object.keys(ZIWEI_TWELVE_PALACE_CANONS).length,
      sixDomains: Object.keys(SIX_DOMAIN_CANON_DB).length,
      lunarMansions28: mansions.length,
      glossaryTerms: GLOSSARY_LIST.length,
    },
    patterns: ZIWEI_83_PATTERNS_DB.map((p) => ({
      id: p.id,
      slug: patternSlug(p.id),
      name: p.name,
      category: p.category,
      grade: p.grade,
      source: p.source,
      verse: softenWikiText(p.verse),
      formingSummary: softenWikiText(p.formingSummary),
      breakingFactors: softenWikiText(p.breakingFactors),
      remedyGuidance: softenWikiText(p.remedyGuidance),
    })),
    stars: Object.values(ZIWEI_STAR_CLASSICAL_BASIS_DB).map((star) => ({
      starName: star.starName,
      slug: starSlug(star.starName),
      classicalSource: star.classicalSource,
      classicalVerse: softenWikiText(star.classicalVerse),
      brightNote: softenWikiText(star.brightNote),
      neutralNote: softenWikiText(star.neutralNote),
      dimNote: softenWikiText(star.dimNote),
    })),
    palaces: Object.values(ZIWEI_TWELVE_PALACE_CANONS).map((palace) => ({
      palaceName: palace.palaceName,
      slug: palaceSlug(palace.palaceName),
      classicalSource: palace.classicalSource,
      classicalVerse: softenWikiText(palace.classicalVerse),
      palacePrinciple: softenWikiText(palace.palacePrinciple),
    })),
    domains: Object.values(SIX_DOMAIN_CANON_DB).map((domain) => ({
      domainKey: domain.domainKey,
      title: domain.title,
      axisName: domain.axisName,
      classicalSource: domain.classicalSource,
      verse: softenWikiText(domain.verse),
      heartMethod: softenWikiText(domain.heartMethod),
      axisPrinciple: softenWikiText(domain.axisPrinciple),
    })),
    mansions: mansions.map((mansion, index) => ({
      name: mansion.name,
      slug: mansionSlug(index, mansion.name),
      fullName: mansion.fullName,
      group: mansion.group,
      meaning: softenWikiText(mansion.meaning),
      modernTip: softenWikiText(mansion.modernTip),
      energyLabel: mansion.auspice === "吉" ? "能量充盈順行" : "能量收斂、宜緩行",
      classicalQuote: mansion.classicalQuote,
      citation: mansion.citation,
    })),
    glossary: GLOSSARY_LIST.map((entry) => {
      const studio = studioForGlossary(entry.category);
      return {
        term: entry.term,
        category: entry.category,
        sourceBook: entry.sourceBook || entry.category,
        short: entry.short,
        studioHref: studio.href,
        studioLabel: studio.label,
      };
    }),
  };
}
