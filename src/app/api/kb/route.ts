import { NextResponse } from "next/server";
import { apiErrorResponse, checkRateLimit, rateLimitExceededResponse } from "@/lib/apiGuard";
import { GLOSSARY_LIST } from "@/lib/glossary";
import {
  getKnowledgeBaseStats,
  INTEGRATED_SKILLS_REGISTRY,
  searchUnifiedKnowledge,
} from "@/lib/data/unifiedKnowledgeRegistry";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  DISCOVERED_GITHUB_REPOS,
  GITHUB_CATALOG_SYNCED_AT,
  GITHUB_CURATED_TOTAL_STARS,
  VERIFIED_GITHUB_REPOS,
} from "@/lib/data/githubResearchCatalog.generated";
import { ZIWEI_PATTERNS_DB, ZIWEI_STARS_DB } from "@/lib/data/ziweiStarsDB";
import { ICHING_64_DB } from "@/lib/data/iching64Hexagrams";
import { SIXTY_JIAZI_DB } from "@/lib/data/baziSixtyJiazi";
import {
  ASTRO_HOUSES_DB,
  ASTRO_SIGNS_DB,
  HD_CHANNELS_DB,
  HD_GATES_DB,
} from "@/lib/data/astroAndHumanDesignDB";
import {
  BAZHAI_KUA_8_DB,
  FLYING_STARS_9_DB,
  HELLENISTIC_PROFECTIONS_12_DB,
  LIFE_PATH_12_DB,
  PERSONAL_YEAR_9_DB,
  TWENTY_FOUR_MOUNTAINS_DB,
  VEDIC_NAKSHATRAS_27_DB,
} from "@/lib/data/fengShuiAndCyclesDB";
import { NUMEROLOGY_81_DB } from "@/lib/data/kangxiAnd81DB";
import { TAROT_78_DECK } from "@/lib/data/tarot78DB";
import { TAROT_78_VISUAL_JUNG_DB } from "@/lib/data/tarotVisualJungDB";
import { ELDER_FUTHARK_24 } from "@/lib/engines/runesEngine";
import {
  DITIANSUI_10_STEMS_DB,
  QIONGTONG_120_DB,
} from "@/lib/data/baziQiongtongDitiansuiDB";
import { SANMING_CORE_PASSAGES_DB, SANMING_RISHI_120_DB } from "@/lib/data/sanmingRishi120DB";
import { ZIWEI_CLASSICS_36_DB } from "@/lib/data/ziweiClassicsCanonDB";
import { QIMEN_81_PATTERNS_DB } from "@/lib/data/qimen81PatternsDB";
import {
  DALIUREN_12_GENERALS_DB,
  DALIUREN_9_METHODS_DB,
  DALIUREN_CANON_RULES_DB,
  BIFA_FU_CORE_DB,
} from "@/lib/data/daliurenCanonDB";
import {
  BEHENIAN_FIXED_STARS_15_DB,
  ZODIAC_DECANS_36_DB,
} from "@/lib/data/astroClassicsCanonDB";
import { VIMSHOTTARI_9_DASHAS_DB } from "@/lib/data/vedicDasha9DB";
import { GENE_KEYS_64_DB } from "@/lib/data/geneKeys64DB";
import { ZENGSHAN_BUYI_16_RULES } from "@/lib/data/ichingClassicsCanonDB";
import { BAZI_SHENSHA_56_DB } from "@/lib/data/baziShenShaCanonDB";
import { TEN_STEM_SIHUA_TABLE, ZIWEI_SIHUA_48_DB } from "@/lib/data/ziweiSiHuaFeiXingDB";
import { KABBALAH_22_PATHS, SEPHIROTH_10_NODES } from "@/lib/data/kabbalahTreeDB";
import { PERIOD9_24_MOUNTAIN_DB, SPECIAL_STAR_COMBOS } from "@/lib/data/fengShuiXuanKongDB";
import { BAZI_FIVE_SCHOOL_VERDICTS_15_DB } from "@/lib/data/baziLiangMangpaiModernDB";
import { ZIWEI_FOUR_SCHOOL_COMPARE_12_DB } from "@/lib/data/ziweiQintianZihuaModernDB";
import { MARSEILLE_TAROT_22_MAJOR_DB } from "@/lib/data/tarotDeepSystemsDB";
import { ASTRO_THREE_LENSES_12_DB } from "@/lib/data/astroModernPsychTransitDB";
import type {
  KbCanonBookKey,
  KbCanonBookPayloads,
  KbCyclesPayload,
  KbGlossaryPayload,
  KbIchingPayload,
  KbJiaziPayload,
  KbMetaPayload,
  KbNumHdPayload,
  KbRunes24Payload,
  KbSchoolsPayloads,
  KbSchoolsSummaryPayload,
  KbSchoolsSystemKey,
  KbSectionKey,
  KbTarot78Payload,
  KbZiweiPayload,
} from "@/lib/kbApiTypes";

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
};

const VALID_SECTIONS = new Set<KbSectionKey>([
  "meta",
  "glossary",
  "ziwei",
  "iching",
  "jiazi",
  "tarot78",
  "runes24",
  "cycles",
  "numhd",
  "canons",
  "schools",
]);

const VALID_SCHOOL_SYSTEMS = new Set<KbSchoolsSystemKey>([
  "bazi",
  "ziwei",
  "tarot",
  "astro",
]);

function buildSchoolsPayload(system: KbSchoolsSystemKey): KbSchoolsPayloads[KbSchoolsSystemKey] {
  switch (system) {
    case "bazi":
      return {
        system: "bazi",
        title: "八字五派獨立判詞與時代語境對照",
        subtitle: "格局派 × 調候派 × 盲派 × 旺衰派 × 神煞派並列標明來源，保留各派取用差異與古今轉譯",
        count: BAZI_FIVE_SCHOOL_VERDICTS_15_DB.length,
        items: BAZI_FIVE_SCHOOL_VERDICTS_15_DB,
      };
    case "ziwei":
      return {
        system: "ziwei",
        title: "紫微四派同盤並列對照典籍",
        subtitle: "三合派 × 飛星派 × 中州派 × 欽天四化同題並列，明示結構差異與現代職場語境",
        count: ZIWEI_FOUR_SCHOOL_COMPARE_12_DB.length,
        items: ZIWEI_FOUR_SCHOOL_COMPARE_12_DB,
      };
    case "tarot":
      return {
        system: "tarot",
        title: "馬賽派（1760）× 偉特派（1909）22 大牌並列視角",
        subtitle: "明確標註馬賽古牌編號差異（正義 VIII / 力量 XI、愚者無編號）、視線幾何與實踐提醒",
        count: MARSEILLE_TAROT_22_MAJOR_DB.length,
        items: MARSEILLE_TAROT_22_MAJOR_DB,
      };
    case "astro":
      return {
        system: "astro",
        title: "西洋占星三視角並列對照典籍",
        subtitle: "古典希臘占星 × 現代心理占星 × 演化占星同題並列，呈現古今時代語境與落實建議",
        count: ASTRO_THREE_LENSES_12_DB.length,
        items: ASTRO_THREE_LENSES_12_DB,
      };
  }
}

const VALID_CANON_BOOKS = new Set<KbCanonBookKey>([
  "qiongtong",
  "sanming",
  "ditiansui",
  "ziwei36",
  "qimen81",
  "daliuren",
  "zengshan",
  "decans_stars",
  "vedic9",
  "genekeys",
  "shensha56",
  "ziwei_sihua48",
  "kabbalah32",
  "xuankong_p9",
]);

function buildCanonBookPayload(book: KbCanonBookKey): KbCanonBookPayloads[KbCanonBookKey] {
  switch (book) {
    case "qiongtong":
      return { book, rows: Object.values(QIONGTONG_120_DB) };
    case "sanming":
      return {
        book,
        rows: Object.values(SANMING_RISHI_120_DB),
        corePassages: SANMING_CORE_PASSAGES_DB,
      };
    case "ditiansui":
      return { book, rows: Object.values(DITIANSUI_10_STEMS_DB) };
    case "ziwei36":
      return { book, rows: ZIWEI_CLASSICS_36_DB };
    case "qimen81":
      return { book, rows: Object.values(QIMEN_81_PATTERNS_DB) };
    case "daliuren":
      return {
        book,
        generals: DALIUREN_12_GENERALS_DB,
        methods: DALIUREN_9_METHODS_DB,
        canonRules: DALIUREN_CANON_RULES_DB,
        bifafu: BIFA_FU_CORE_DB,
      };
    case "zengshan":
      return { book, rows: ZENGSHAN_BUYI_16_RULES };
    case "decans_stars":
      return {
        book,
        fixedStars: BEHENIAN_FIXED_STARS_15_DB,
        decans: ZODIAC_DECANS_36_DB,
      };
    case "vedic9":
      return { book, rows: VIMSHOTTARI_9_DASHAS_DB };
    case "genekeys":
      return { book, rows: Object.values(GENE_KEYS_64_DB) };
    case "shensha56":
      return { book, rows: Object.values(BAZI_SHENSHA_56_DB) };
    case "ziwei_sihua48":
      return {
        book,
        stems: Object.values(TEN_STEM_SIHUA_TABLE),
        rows: Object.values(ZIWEI_SIHUA_48_DB),
      };
    case "kabbalah32":
      return {
        book,
        sephiroth: SEPHIROTH_10_NODES,
        paths: KABBALAH_22_PATHS,
      };
    case "xuankong_p9":
      return {
        book,
        mountains: Object.values(PERIOD9_24_MOUNTAIN_DB),
        combos: Object.entries(SPECIAL_STAR_COMBOS).map(([pairKey, v]) => ({ pairKey, ...v })),
      };
  }
}

/**
 * Server-Side Unified Knowledge Base API
 * - GET /api/kb                         -> KB manifest, domain statistics, and skill count
 * - GET /api/kb?q=紫微&limit=20          -> Full-text search across all classical DBs without shipping 1MB+ DBs to clients
 * - GET /api/kb?section=meta|glossary|ziwei|iching|jiazi|tarot78|runes24|cycles|numhd
 * - GET /api/kb?section=canons&book=qiongtong|sanming|...
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "kb",
    limit: 90,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);
  const headers = { ...CACHE_HEADERS, ...rl.headers };

  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || "").trim();
    const rawSection = (searchParams.get("section") || "").trim();
    const rawBook = (searchParams.get("book") || "").trim();
    const rawSystem = (searchParams.get("system") || "").trim();
    const rawLimit = Number(searchParams.get("limit") || "20");
    const limit = Number.isFinite(rawLimit) ? Math.min(50, Math.max(1, Math.floor(rawLimit))) : 20;

    if (query) {
      if (query.length > 80) {
        return NextResponse.json({ error: "搜尋關鍵字過長（上限 80 字）" }, { status: 400, headers: rl.headers });
      }
      const hits = searchUnifiedKnowledge(query, limit);
      return NextResponse.json({ query, count: hits.length, hits }, { headers });
    }

    if (rawSection) {
      if (!VALID_SECTIONS.has(rawSection as KbSectionKey)) {
        return apiErrorResponse(400, "無效的典籍分區參數", rl.headers);
      }
      const section = rawSection as KbSectionKey;

      switch (section) {
        case "meta": {
          const payload: KbMetaPayload = {
            stats: getKnowledgeBaseStats(),
            skills: INTEGRATED_SKILLS_REGISTRY,
            verifiedRepos: VERIFIED_GITHUB_REPOS,
            discoveredRepos: DISCOVERED_GITHUB_REPOS,
            catalogSyncedAt: GITHUB_CATALOG_SYNCED_AT,
            curatedTotalStars: GITHUB_CURATED_TOTAL_STARS,
            glossaryCount: GLOSSARY_LIST.length,
          };
          return NextResponse.json(payload, { headers });
        }
        case "glossary": {
          const payload: KbGlossaryPayload = { items: GLOSSARY_LIST };
          return NextResponse.json(payload, { headers });
        }
        case "ziwei": {
          const payload: KbZiweiPayload = {
            stars: Object.values(ZIWEI_STARS_DB),
            patterns: ZIWEI_PATTERNS_DB,
          };
          return NextResponse.json(payload, { headers });
        }
        case "iching": {
          const payload: KbIchingPayload = {
            hexagrams: Object.values(ICHING_64_DB).sort((a, b) => a.kingWen - b.kingWen),
            gates: HD_GATES_DB,
          };
          return NextResponse.json(payload, { headers });
        }
        case "jiazi": {
          const payload: KbJiaziPayload = { items: Object.values(SIXTY_JIAZI_DB) };
          return NextResponse.json(payload, { headers });
        }
        case "tarot78": {
          const payload: KbTarot78Payload = {
            deck: TAROT_78_DECK,
            visualJung: TAROT_78_VISUAL_JUNG_DB,
          };
          return NextResponse.json(payload, { headers });
        }
        case "runes24": {
          const payload: KbRunes24Payload = { runes: ELDER_FUTHARK_24 };
          return NextResponse.json(payload, { headers });
        }
        case "cycles": {
          const payload: KbCyclesPayload = {
            flyingStars: Object.values(FLYING_STARS_9_DB),
            kua: Object.values(BAZHAI_KUA_8_DB),
            mountains: TWENTY_FOUR_MOUNTAINS_DB,
            nakshatras: VEDIC_NAKSHATRAS_27_DB,
            lifePaths: Object.values(LIFE_PATH_12_DB),
            personalYears: Object.values(PERSONAL_YEAR_9_DB),
            profections: Object.values(HELLENISTIC_PROFECTIONS_12_DB),
          };
          return NextResponse.json(payload, { headers });
        }
        case "numhd": {
          const payload: KbNumHdPayload = {
            num81: Object.values(NUMEROLOGY_81_DB),
            channels: HD_CHANNELS_DB,
            signs: Object.values(ASTRO_SIGNS_DB),
            houses: Object.values(ASTRO_HOUSES_DB),
          };
          return NextResponse.json(payload, { headers });
        }
        case "canons": {
          const book = (rawBook || "qiongtong") as KbCanonBookKey;
          if (!VALID_CANON_BOOKS.has(book)) {
            return apiErrorResponse(400, "無效的古籍書目參數", rl.headers);
          }
          return NextResponse.json(buildCanonBookPayload(book), { headers });
        }
        case "schools": {
          if (!rawSystem) {
            const summary: KbSchoolsSummaryPayload = {
              systems: [
                { system: "bazi", title: "八字五派獨立判詞對照", count: BAZI_FIVE_SCHOOL_VERDICTS_15_DB.length },
                { system: "ziwei", title: "紫微四派同盤並列對照", count: ZIWEI_FOUR_SCHOOL_COMPARE_12_DB.length },
                { system: "tarot", title: "馬賽派 × 偉特 22 大牌對照", count: MARSEILLE_TAROT_22_MAJOR_DB.length },
                { system: "astro", title: "西洋占星三視角並列對照", count: ASTRO_THREE_LENSES_12_DB.length },
              ],
              totalEntries:
                BAZI_FIVE_SCHOOL_VERDICTS_15_DB.length +
                ZIWEI_FOUR_SCHOOL_COMPARE_12_DB.length +
                MARSEILLE_TAROT_22_MAJOR_DB.length +
                ASTRO_THREE_LENSES_12_DB.length,
            };
            return NextResponse.json(summary, { headers });
          }
          if (!VALID_SCHOOL_SYSTEMS.has(rawSystem as KbSchoolsSystemKey)) {
            return apiErrorResponse(400, "無效的流派對照體系參數", rl.headers);
          }
          return NextResponse.json(buildSchoolsPayload(rawSystem as KbSchoolsSystemKey), { headers });
        }
      }
    }

    const stats = getKnowledgeBaseStats();
    return NextResponse.json(
      {
        manifest: KB_MANIFEST,
        stats,
        skillsCount: INTEGRATED_SKILLS_REGISTRY.length,
      },
      { headers }
    );
  } catch {
    return apiErrorResponse(500, "典籍資料庫查詢異常，請稍後再試", rl.headers);
  }
}
