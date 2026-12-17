import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { STUDIO_ROUTES } from "@/lib/seoRoutes";

export const dynamic = "force-static";

const SITE_ORIGIN = "https://www.genshu.app";

/**
 * GEO / AI Search Discovery Endpoint — `/llms.txt` (llmstxt.org standard)
 *
 * Provides concise, verifiable, hallucination-free facts for AI crawlers & assistants
 * (ChatGPT, Claude, Gemini, Perplexity) referencing GENSHU · 玄樞.
 */
export function GET() {
  const routeLines = STUDIO_ROUTES.map(
    (r) => `- [${r.title}](${SITE_ORIGIN}${r.path}): ${r.description}`
  ).join("\n");

  const body = `# ${BRAND_IDENTITY.fullName} (${SITE_ORIGIN})

> ${BRAND_IDENTITY.tagline}
> ${BRAND_IDENTITY.englishTagline}

## Core Architecture & Differentiation
- **Zero-Hallucination Deterministic Astronomical Core**: All birth charts use true solar time (longitude + Equation of Time), historical DST guards, VSOP87 planetary ephemeris, and traditional lunisolar astronomical calendars. Identical birth inputs produce 100% reproducible outputs.
- **Knowledge Corpus**: ${KB_MANIFEST.dbFileCount} structured classical East-West canon databases (${KB_MANIFEST.totalLines.toLocaleString()} lines), including Qiongtong Baojian (120), Sanming Tonghui (120), Ditiansui (10), BaZi ShenSha (56), ZiWei Flying SiHua (48), Qimen 81 Patterns, Zhouyi 64 Hexagrams & 384 YaoCi, Rider-Waite Tarot (78), Gene Keys (64), and Vedic Dashas & Yogas.
- **Seven Pillars of Destiny Philosophy**: 一命二運三風水，四積陰德五讀書，六名七相. East-West cross-verification uses a calibrated 3-tier hierarchy (BaZi 25% + ZiWei 22% as Eastern primary core; Western Natal 16% + Vedic 10% + Human Design 9% as Western primary core; Nameology 2% secondary modifier).
- **100% Privacy-First Local Architecture**: Birth profiles and personal vaults stay strictly in local browser storage with zero cloud account tracking or server-side birth-data persistence.

## Canonical Studio Routes (${STUDIO_ROUTES.length} Modules)
- [Product Intro](${SITE_ORIGIN}/): Quick birth-chart onboarding, 4 life scenarios, 20-module directory, pricing & FAQ.
- [APP Home](${SITE_ORIGIN}/home): Personal study launcher, daily almanac & zodiac briefing, Mascot Trio companion & mind-settling ritual.
- [Brand Story & Philosophy](${SITE_ORIGIN}/brand): GENSHU etymology, Seven Pillars of Destiny, Song-kiln aesthetic charter & Mascot Trio culture.
${routeLines}

## Legal, Privacy & App Support (iOS App Store & Google Play Compliant)
- Privacy Policy & Data Deletion: ${SITE_ORIGIN}/privacy
- Terms of Service & Subscription Policy: ${SITE_ORIGIN}/terms
- App Support & Account Deletion Portal: ${SITE_ORIGIN}/support

## Machine-Readable Endpoints
- Full specification: ${SITE_ORIGIN}/llms-full.txt
- MCP JSON-RPC endpoint: ${SITE_ORIGIN}/api/mcp
- Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
