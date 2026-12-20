/**
 * Public SEO Knowledge Graph Index (14 Major Stars × 12 Palaces × 6 Life Domains × 83 Patterns)
 * (玄樞公開知識圖譜索引 — 供 /wiki 百科頁與 /api/mcp-export catalog 模式共用)
 */

import { ZIWEI_STAR_CLASSICAL_BASIS_DB, ZIWEI_TWELVE_PALACE_CANONS } from "./ziweiPalaceCanonDB";
import { SIX_DOMAIN_CANON_DB, ZIWEI_STAR_DOMAIN_DEEP_DB } from "./ziweiSixDomainsCanonDB";
import { ZIWEI_83_PATTERNS_DB } from "./ziwei83PatternsDB";
import { TWENTY_EIGHT_MANSIONS_DB } from "./almanacDailyGodsDB";

export function getPublicKnowledgeCatalog() {
  return {
    counts: {
      majorStars: Object.keys(ZIWEI_STAR_CLASSICAL_BASIS_DB).length,
      twelvePalaces: Object.keys(ZIWEI_TWELVE_PALACE_CANONS).length,
      sixDomains: Object.keys(SIX_DOMAIN_CANON_DB).length,
      starDomainDeepInsights: Object.keys(ZIWEI_STAR_DOMAIN_DEEP_DB).length * 6 * 3,
      ziweiPatterns83: ZIWEI_83_PATTERNS_DB.length,
      lunarMansions28: Object.keys(TWENTY_EIGHT_MANSIONS_DB).length,
    },
    majorStars: Object.values(ZIWEI_STAR_CLASSICAL_BASIS_DB),
    twelvePalaces: Object.values(ZIWEI_TWELVE_PALACE_CANONS),
    sixDomains: Object.values(SIX_DOMAIN_CANON_DB),
    ziweiPatterns83: ZIWEI_83_PATTERNS_DB.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      grade: p.grade,
      source: p.source,
      verse: p.verse,
      formingSummary: p.formingSummary,
      breakingFactors: p.breakingFactors,
      remedyGuidance: p.remedyGuidance,
    })),
    lunarMansions28: Object.values(TWENTY_EIGHT_MANSIONS_DB),
  };
}
