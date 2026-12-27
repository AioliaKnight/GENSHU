/**
 * Type-only contract shared between `GET /api/kb` and `GlossaryModal.tsx`.
 * Using `import type` guarantees zero database bytes leak into client bundles.
 */
import type { GlossaryEntry } from "@/lib/glossary";
import type { ZIWEI_PATTERNS_DB, ZIWEI_STARS_DB } from "@/lib/data/ziweiStarsDB";
import type { ICHING_64_DB } from "@/lib/data/iching64Hexagrams";
import type { SIXTY_JIAZI_DB } from "@/lib/data/baziSixtyJiazi";
import type {
  ASTRO_HOUSES_DB,
  ASTRO_SIGNS_DB,
  HD_CHANNELS_DB,
  HD_GATES_DB,
} from "@/lib/data/astroAndHumanDesignDB";
import type {
  BAZHAI_KUA_8_DB,
  FLYING_STARS_9_DB,
  HELLENISTIC_PROFECTIONS_12_DB,
  LIFE_PATH_12_DB,
  PERSONAL_YEAR_9_DB,
  TWENTY_FOUR_MOUNTAINS_DB,
  VEDIC_NAKSHATRAS_27_DB,
} from "@/lib/data/fengShuiAndCyclesDB";
import type { NUMEROLOGY_81_DB } from "@/lib/data/kangxiAnd81DB";
import type { TAROT_78_DECK } from "@/lib/data/tarot78DB";
import type { TAROT_78_VISUAL_JUNG_DB } from "@/lib/data/tarotVisualJungDB";
import type { ELDER_FUTHARK_24 } from "@/lib/engines/runesEngine";
import type {
  KnowledgeBaseStats,
  RegisteredSkillItem,
  UnifiedSearchHit,
} from "@/lib/data/unifiedKnowledgeRegistry";
import type {
  DiscoveredGitHubRepo,
  VerifiedGitHubRepo,
} from "@/lib/data/githubResearchCatalog.generated";
import type {
  DITIANSUI_10_STEMS_DB,
  QIONGTONG_120_DB,
} from "@/lib/data/baziQiongtongDitiansuiDB";
import type { SANMING_CORE_PASSAGES_DB, SANMING_RISHI_120_DB } from "@/lib/data/sanmingRishi120DB";
import type { ZIWEI_CLASSICS_36_DB } from "@/lib/data/ziweiClassicsCanonDB";
import type { QIMEN_81_PATTERNS_DB } from "@/lib/data/qimen81PatternsDB";
import type {
  DALIUREN_12_GENERALS_DB,
  DALIUREN_9_METHODS_DB,
  DALIUREN_CANON_RULES_DB,
  BIFA_FU_CORE_DB,
} from "@/lib/data/daliurenCanonDB";
import type {
  BEHENIAN_FIXED_STARS_15_DB,
  ZODIAC_DECANS_36_DB,
} from "@/lib/data/astroClassicsCanonDB";
import type { VIMSHOTTARI_9_DASHAS_DB } from "@/lib/data/vedicDasha9DB";
import type { GENE_KEYS_64_DB } from "@/lib/data/geneKeys64DB";
import type { ZENGSHAN_BUYI_16_RULES } from "@/lib/data/ichingClassicsCanonDB";
import type { BAZI_SHENSHA_56_DB } from "@/lib/data/baziShenShaCanonDB";
import type { TEN_STEM_SIHUA_TABLE, ZIWEI_SIHUA_48_DB } from "@/lib/data/ziweiSiHuaFeiXingDB";
import type { KABBALAH_22_PATHS, SEPHIROTH_10_NODES } from "@/lib/data/kabbalahTreeDB";
import type { PERIOD9_24_MOUNTAIN_DB, StarComboVerdict } from "@/lib/data/fengShuiXuanKongDB";
import type { BaziFiveSchoolVerdict } from "@/lib/data/baziLiangMangpaiModernDB";
import type { ZiweiFourSchoolComparison } from "@/lib/data/ziweiQintianZihuaModernDB";
import type { MarseilleMajorPerspective } from "@/lib/data/tarotDeepSystemsDB";
import type { AstroThreeLensesComparison } from "@/lib/data/astroModernPsychTransitDB";

export type KbSchoolsSystemKey = "bazi" | "ziwei" | "tarot" | "astro";

export type KbCanonBookKey =
  | "qiongtong"
  | "sanming"
  | "ditiansui"
  | "ziwei36"
  | "qimen81"
  | "daliuren"
  | "zengshan"
  | "decans_stars"
  | "vedic9"
  | "genekeys"
  | "shensha56"
  | "ziwei_sihua48"
  | "kabbalah32"
  | "xuankong_p9";

export type KbSectionKey =
  | "meta"
  | "glossary"
  | "ziwei"
  | "iching"
  | "jiazi"
  | "tarot78"
  | "runes24"
  | "cycles"
  | "numhd"
  | "canons"
  | "schools";

export type KbSchoolsPayloads = {
  bazi: {
    system: "bazi";
    title: string;
    subtitle: string;
    count: number;
    items: BaziFiveSchoolVerdict[];
  };
  ziwei: {
    system: "ziwei";
    title: string;
    subtitle: string;
    count: number;
    items: ZiweiFourSchoolComparison[];
  };
  tarot: {
    system: "tarot";
    title: string;
    subtitle: string;
    count: number;
    items: MarseilleMajorPerspective[];
  };
  astro: {
    system: "astro";
    title: string;
    subtitle: string;
    count: number;
    items: AstroThreeLensesComparison[];
  };
};

export interface KbSchoolsSummaryPayload {
  systems: {
    system: KbSchoolsSystemKey;
    title: string;
    count: number;
  }[];
  totalEntries: number;
}

export interface KbSearchResponse {
  query: string;
  count: number;
  hits: UnifiedSearchHit[];
}

export interface KbMetaPayload {
  stats: KnowledgeBaseStats;
  skills: RegisteredSkillItem[];
  verifiedRepos: VerifiedGitHubRepo[];
  discoveredRepos: DiscoveredGitHubRepo[];
  catalogSyncedAt: string;
  curatedTotalStars: number;
  glossaryCount: number;
}

export interface KbGlossaryPayload {
  items: GlossaryEntry[];
}

export interface KbZiweiPayload {
  stars: (typeof ZIWEI_STARS_DB)[keyof typeof ZIWEI_STARS_DB][];
  patterns: typeof ZIWEI_PATTERNS_DB;
}

export interface KbIchingPayload {
  hexagrams: (typeof ICHING_64_DB)[keyof typeof ICHING_64_DB][];
  gates: typeof HD_GATES_DB;
}

export interface KbJiaziPayload {
  items: (typeof SIXTY_JIAZI_DB)[keyof typeof SIXTY_JIAZI_DB][];
}

export interface KbTarot78Payload {
  deck: typeof TAROT_78_DECK;
  visualJung: typeof TAROT_78_VISUAL_JUNG_DB;
}

export interface KbRunes24Payload {
  runes: typeof ELDER_FUTHARK_24;
}

export interface KbCyclesPayload {
  flyingStars: (typeof FLYING_STARS_9_DB)[keyof typeof FLYING_STARS_9_DB][];
  kua: (typeof BAZHAI_KUA_8_DB)[keyof typeof BAZHAI_KUA_8_DB][];
  mountains: typeof TWENTY_FOUR_MOUNTAINS_DB;
  nakshatras: typeof VEDIC_NAKSHATRAS_27_DB;
  lifePaths: (typeof LIFE_PATH_12_DB)[keyof typeof LIFE_PATH_12_DB][];
  personalYears: (typeof PERSONAL_YEAR_9_DB)[keyof typeof PERSONAL_YEAR_9_DB][];
  profections: (typeof HELLENISTIC_PROFECTIONS_12_DB)[keyof typeof HELLENISTIC_PROFECTIONS_12_DB][];
}

export interface KbNumHdPayload {
  num81: (typeof NUMEROLOGY_81_DB)[keyof typeof NUMEROLOGY_81_DB][];
  channels: typeof HD_CHANNELS_DB;
  signs: (typeof ASTRO_SIGNS_DB)[keyof typeof ASTRO_SIGNS_DB][];
  houses: (typeof ASTRO_HOUSES_DB)[keyof typeof ASTRO_HOUSES_DB][];
}

export type KbCanonBookPayloads = {
  qiongtong: { book: "qiongtong"; rows: (typeof QIONGTONG_120_DB)[keyof typeof QIONGTONG_120_DB][] };
  sanming: {
    book: "sanming";
    rows: (typeof SANMING_RISHI_120_DB)[keyof typeof SANMING_RISHI_120_DB][];
    corePassages: typeof SANMING_CORE_PASSAGES_DB;
  };
  ditiansui: { book: "ditiansui"; rows: (typeof DITIANSUI_10_STEMS_DB)[keyof typeof DITIANSUI_10_STEMS_DB][] };
  ziwei36: { book: "ziwei36"; rows: typeof ZIWEI_CLASSICS_36_DB };
  qimen81: { book: "qimen81"; rows: (typeof QIMEN_81_PATTERNS_DB)[keyof typeof QIMEN_81_PATTERNS_DB][] };
  daliuren: {
    book: "daliuren";
    generals: typeof DALIUREN_12_GENERALS_DB;
    methods: typeof DALIUREN_9_METHODS_DB;
    canonRules: typeof DALIUREN_CANON_RULES_DB;
    bifafu: typeof BIFA_FU_CORE_DB;
  };
  zengshan: { book: "zengshan"; rows: typeof ZENGSHAN_BUYI_16_RULES };
  decans_stars: {
    book: "decans_stars";
    fixedStars: typeof BEHENIAN_FIXED_STARS_15_DB;
    decans: typeof ZODIAC_DECANS_36_DB;
  };
  vedic9: { book: "vedic9"; rows: typeof VIMSHOTTARI_9_DASHAS_DB };
  genekeys: { book: "genekeys"; rows: (typeof GENE_KEYS_64_DB)[keyof typeof GENE_KEYS_64_DB][] };
  shensha56: { book: "shensha56"; rows: (typeof BAZI_SHENSHA_56_DB)[keyof typeof BAZI_SHENSHA_56_DB][] };
  ziwei_sihua48: {
    book: "ziwei_sihua48";
    stems: (typeof TEN_STEM_SIHUA_TABLE)[keyof typeof TEN_STEM_SIHUA_TABLE][];
    rows: (typeof ZIWEI_SIHUA_48_DB)[keyof typeof ZIWEI_SIHUA_48_DB][];
  };
  kabbalah32: {
    book: "kabbalah32";
    sephiroth: typeof SEPHIROTH_10_NODES;
    paths: typeof KABBALAH_22_PATHS;
  };
  xuankong_p9: {
    book: "xuankong_p9";
    mountains: (typeof PERIOD9_24_MOUNTAIN_DB)[keyof typeof PERIOD9_24_MOUNTAIN_DB][];
    combos: StarComboVerdict[];
  };
};
