import { PLAIN_TERM_DICTIONARY, type PlainTermEntry } from "@/lib/plainGuides";
import { lookupBaziShenShaCanon } from "@/lib/data/baziShenShaCanonDB";

/**
 * Resolves any metaphysical term to a structured PlainTermEntry for TermExplain popovers.
 * Resolution priority:
 * 1. Explicit customEntry passed by caller
 * 2. Exact match in PLAIN_TERM_DICTIONARY
 * 3. Authoritative 56-Star BaZi ShenSha Canon DB (supports all 56 names & classical aliases)
 */
export function resolveTermExplainEntry(
  term: string,
  customEntry?: PlainTermEntry
): PlainTermEntry | null {
  if (customEntry) return customEntry;
  const clean = term.trim();
  if (!clean) return null;

  if (PLAIN_TERM_DICTIONARY[clean]) {
    return PLAIN_TERM_DICTIONARY[clean];
  }

  const shenSha = lookupBaziShenShaCanon(clean);
  if (shenSha) {
    return {
      term: `${shenSha.name}（${shenSha.category}・${shenSha.domain}）`,
      category: "八字",
      classicalOrigin: `${shenSha.classicalSource}：「${shenSha.classicalVerse}」\n起例查法：${shenSha.checkRule}`,
      plainTranslation: `【逢喜用】${shenSha.whenFavorable}\n【逢忌神】${shenSha.whenUnfavorable}`,
      practicalTip: shenSha.modernRemedy,
    };
  }

  return null;
}
