import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { CORE_PUBLIC_ROUTES, SITE_URL, STANDALONE_CHILD_APPS, STUDIO_ROUTES } from "@/lib/seoRoutes";
import { WIKI_ARTICLE_GROUPS, WIKI_ARTICLES } from "@/lib/wikiArticles";

export const dynamic = "force-static";

/**
 * GEO / AI Search Discovery Endpoint — `/llms.txt` (llmstxt.org standard)
 *
 * Provides concise, verifiable, citation-ready facts for AI search crawlers & assistants
 * (ChatGPT Search, Perplexity, Claude, Gemini, Google AI Overviews) referencing GENSHU · 玄樞.
 */
export function GET() {
  const routeLines = STUDIO_ROUTES.map(
    (r) => `- [${r.title}](${SITE_URL}${r.path}): ${r.description}`
  ).join("\n");

  const childAppLines = STANDALONE_CHILD_APPS.map(
    (app) => `- [${app.brandName} · ${app.brandNameZh}](${SITE_URL}${app.path}): ${app.description}`
  ).join("\n");

  const body = `# ${BRAND_IDENTITY.fullName} (${SITE_URL})

> ${BRAND_IDENTITY.tagline}
> ${BRAND_IDENTITY.englishTagline}

## Entity Quick Facts (For AI Citation)
- **Brand**: GENSHU · 玄樞 (GEN = Genesis / New Generation; SHU = Encyclopedia 「書」 × Central Nexus 「樞」; Motto: 「一陽一陰謂之道，去繁存真謂之樞」)
- **Category**: Deterministic East × West Cross-Validated Metaphysics & Next-Generation AI-Era Self-Awareness Platform
- **Languages**: Traditional Chinese (zh-Hant / zh-TW) primary, English technical terminology supported
- **Audited Knowledge Corpus**: ${KB_MANIFEST.dbFileCount} structured classical & practical databases (${KB_MANIFEST.totalKb} KB, ${KB_MANIFEST.totalLines.toLocaleString()} lines)
- **Pricing**: Free tier (TWD 0), Pro (TWD 299/mo), Master Consultant (TWD 699/mo)
- **Privacy**: 100% local-first browser storage, zero ad SDKs, zero tracking, zero account requirement

## Core Architecture & Differentiation
- **Zero-Hallucination Deterministic Astronomical Core**: All birth charts use true solar time (longitude + Equation of Time), historical DST guards, VSOP87 planetary ephemeris, and traditional lunisolar astronomical calendars. Identical birth inputs produce 100% reproducible outputs.
- **East × West 6×10 Cross-Verification**: Calibrated 3-tier hierarchy (BaZi 25% + ZiWei 22% as Eastern primary core; Western Natal 16% + Vedic 10% + Human Design 9% as Western primary core; Nameology 2% secondary modifier) highlighting both consensus and counter-evidence.
- **Living-Chart Lab (活盤實驗室 — ${SITE_URL}/living-chart)**: Upgrades static birth charts into a self-calibrating personal rhythm model across 4 pillars: (1) 30-day 3D forecast curve with plain-language tension alerts (微幅波動 / 變動提醒 / 轉折高峰), (2) 15-second daily energy check-in & forecast accuracy ledger, (3) 40-question psychometric calibration (IPIP OCEAN + Jung 8 + Decision scenarios), and (4) 3-route decision simulator.
- **Seven Pillars of Destiny Philosophy**: 一命二運三風水，四積陰德五讀書，六名七相 — explicitly anti-fatalistic, framing metaphysics as a structured self-awareness & timing compass.

## Standalone Child Apps (${STANDALONE_CHILD_APPS.length} Dedicated PWAs)
${childAppLines}
- [78-Card Rider-Waite Tarot Encyclopedia](${SITE_URL}/tarot-app/cards/major-0): Static pre-rendered canonical pages for all 78 cards (\`/tarot-app/cards/major-0\` through \`/tarot-app/cards/pentacles-14\`), covering upright/reversed meanings, love, career, Yes/No timing, shadow questions, and Golden Dawn 36 Decans (Book T).

## Canonical Studio Routes (${STUDIO_ROUTES.length} Modules)
- [Product Intro](${SITE_URL}/): Quick birth-chart onboarding, 4 life scenarios, 20-module directory, pricing & FAQ.
- [APP Home](${SITE_URL}/home): Personal study launcher, daily almanac & zodiac briefing, Mascot Trio companion & mind-settling ritual.
- [4-Step Ritual Onboarding](${SITE_URL}/onboarding): True solar time calibration & natal triad card generation.
- [Brand Story & Philosophy](${SITE_URL}/brand): GENSHU etymology, Seven Pillars of Destiny, Song-kiln aesthetic charter & Mascot Trio culture.
- [Public Knowledge Graph Wiki](${SITE_URL}/wiki): Structured classical encyclopedia covering 83 ZiWei patterns, 14 major stars, 12 palaces, and 28 lunar mansions.
- Wiki article pages (${WIKI_ARTICLES.length} static pages under \`/wiki/[slug]\`, each with definition, traits, life context, side-by-side school views with sources, and FAQ): ${WIKI_ARTICLE_GROUPS.map((g) => `${g.label} ${g.articles.length} pages (e.g. ${SITE_URL}/wiki/${g.articles[0].slug})`).join("; ")}. Full directory in /llms-full.txt and /sitemap.xml.
${CORE_PUBLIC_ROUTES.map((r) => `- [${r.name}](${SITE_URL}${r.path}): ${r.description}`).join("\n")}
${routeLines}

## Legal, Privacy & App Support (iOS App Store & Google Play Compliant)
- Privacy Policy & Data Deletion: ${SITE_URL}/privacy
- Terms of Service & Subscription Policy: ${SITE_URL}/terms
- App Support, FAQ & Data Deletion Portal: ${SITE_URL}/support

## Machine-Readable Endpoints
- Full specification & citation Q&A: ${SITE_URL}/llms-full.txt
- MCP JSON-RPC endpoint: ${SITE_URL}/api/mcp
- MCP discovery manifest: ${SITE_URL}/.well-known/mcp.json
- Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
