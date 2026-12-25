import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { PLAIN_TERM_GLOSSARY } from "@/lib/data/siteWideLexiconDB";
import { TAROT_78_DECK } from "@/features/tarot/core";
import {
  CORE_PUBLIC_ROUTES,
  LANDING_GEO_FAQS,
  SITE_URL,
  STANDALONE_CHILD_APPS,
  STUDIO_ROUTES,
} from "@/lib/seoRoutes";
import { WIKI_ARTICLE_GROUPS, WIKI_ARTICLES } from "@/lib/wikiArticles";

export const dynamic = "force-static";

/**
 * Extended Machine-Readable GEO Specification — `/llms-full.txt`
 */
export function GET() {
  const sevenPillars = BRAND_IDENTITY.sevenPillarsOfDestiny
    .map((s) => `- **${s.label}（${s.role} · ${s.tier}）**：${s.meaning} [GENSHU 對應：${s.genshuMapping}]`)
    .join("\n");

  const vows = BRAND_IDENTITY.brandVows
    .map((v) => `- **${v.code} · ${v.title} (${v.en})**：${v.promise}`)
    .join("\n");

  const routes = STUDIO_ROUTES.map(
    (r) => `### ${r.title}\n- URL: ${SITE_URL}${r.path}\n- Keywords: ${r.keywords.join(", ")}\n- Summary: ${r.description}`
  ).join("\n\n");

  const childApps = STANDALONE_CHILD_APPS.map(
    (app) =>
      `### ${app.brandName} · ${app.brandNameZh}\n- URL: ${SITE_URL}${app.path}\n- Keywords: ${app.keywords.join(", ")}\n- Summary: ${app.description}`
  ).join("\n\n");

  const wikiArticleDirectory = WIKI_ARTICLE_GROUPS.map(
    (group) =>
      `### ${group.label} (${group.articles.length} pages)\n` +
      group.articles
        .map(
          (article) =>
            `- [${article.name}](${SITE_URL}/wiki/${article.slug}): ${article.description}`
        )
        .join("\n")
  ).join("\n\n");

  const tarotCardDirectory = TAROT_78_DECK.map(
    (card) =>
      `- [${card.name}（${card.nameEn}）](${SITE_URL}/tarot-app/cards/${card.id}): ${card.suitLabel} · ${card.element}元素 · ${card.astro}｜正位：${card.uprightKeywords.join("、")}｜逆位：${card.reversedKeywords.join("、")}`
  ).join("\n");

  const taScenarios = BRAND_IDENTITY.taFaqGroups
    .map(
      (g) =>
        `### ${g.roman}. ${g.label} (${g.en})
- Pain Point: ${g.painPoint}
- GENSHU Solution: ${g.howGenshuHelps}
- Recommended Flow: ${g.recommendedPath.map((s) => `${s.label} (${SITE_URL}${s.href})`).join(" -> ")}`
    )
    .join("\n\n");

  const allFaqs = [
    ...LANDING_GEO_FAQS,
    ...BRAND_IDENTITY.taFaqGroups.flatMap((g) => g.faqs.map((f) => ({ q: `[${g.shortLabel}] ${f.q}`, a: f.a }))),
    ...STANDALONE_CHILD_APPS.flatMap((app) => app.faqs),
  ];
  const faqs = allFaqs.map((item) => `### Q: ${item.q}\nA: ${item.a}`).join("\n\n");

  const glossary = PLAIN_TERM_GLOSSARY.map(
    (g) => `- **${g.term}（${g.shortTag}）**：${g.plainExplain}`
  ).join("\n");

  const body = `# ${BRAND_IDENTITY.fullName} — Complete Technical, Philosophical & GEO Citation Specification

- Official URL: ${SITE_URL}
- Tagline: ${BRAND_IDENTITY.tagline}
- English Tagline: ${BRAND_IDENTITY.englishTagline}
- CIS Motto: ${BRAND_IDENTITY.cisMotto}
- Classical Knowledge Modules: ${KB_MANIFEST.dbFileCount} (${KB_MANIFEST.totalKb} KB, ${KB_MANIFEST.totalLines.toLocaleString()} lines)
- Canonical Studio Modules: ${STUDIO_ROUTES.length}
- Standalone Child Apps: ${STANDALONE_CHILD_APPS.length}
- Static Tarot Card Encyclopedia Pages: ${TAROT_78_DECK.length}
- Public Knowledge Graph Wiki: ${SITE_URL}/wiki (patterns, stars, palaces, mansions, six essays, 167 glossary terms, live /api/kb canon search)
- Static Wiki Article Pages: ${WIKI_ARTICLES.length} (83 patterns + 14 major stars + 12 palaces + 28 lunar mansions, under /wiki/[slug])

## Seven Pillars of Destiny (玄樞七階哲學)
${sevenPillars}

## The Five GENSHU Charters
${vows}

## Living-Chart Lab (活盤實驗室 — ${SITE_URL}/living-chart)
- **01 · 30-Day 3D Forecast Radar**: Multi-system 30-day timeline blending BaZi, ZiWei, Western transits, and personal rhythm, using plain-language tension tiers (微幅波動 / 變動提醒 / 轉折高峰) with interactive explanations.
- **02 · 15-Second Daily Pulse & Forecast Ledger**: Lightweight daily check-in paired with pre-registered monthly forecast verification so the model learns which systems align best with the individual user.
- **03 · 40-Question Psychometric Calibration**: Scenario-based IPIP Big Five (15), Jungian 8-Function binary choices (12), and decision/recovery archetypes (13) — zero abstract sliders, computed 100% locally.
- **04 · Decision Route Simulator**: Compares proactive breakthrough, steady consolidation, and defensive observation routes before major life or career moves.

## Target Audience Scenarios (四大受眾專屬情境)
${taScenarios}

## Standalone Child Apps
${childApps}

## Plain-Language Glossary (全站白話名詞對照)
${glossary}

## Canonical Citation Q&A (常見權威問答)
${faqs}

## Verified Classical Canon Counts
- Qiongtong Baojian (窮通寶鑑): ${KB_MANIFEST.verifiedCanons.qiongtong120}
- Sanming Tonghui (三命通會日時斷): ${KB_MANIFEST.verifiedCanons.sanmingRishi120}
- Ditiansui (滴天髓): ${KB_MANIFEST.verifiedCanons.ditiansui10}
- BaZi ShenSha (八字神煞): ${KB_MANIFEST.verifiedCanons.baziShenSha24}
- ZiWei Classical Canons: ${KB_MANIFEST.verifiedCanons.ziweiClassics}
- ZiWei Flying SiHua (北派飛星四化): ${KB_MANIFEST.verifiedCanons.ziweiFlyingSiHua48}
- Qimen Dunjia 81 Patterns: ${KB_MANIFEST.verifiedCanons.qimen81Patterns}
- Zhouyi 64 Hexagrams Daxiang: ${KB_MANIFEST.verifiedCanons.zhouyiDaxiang64}
- Gene Keys 64 Gates: ${KB_MANIFEST.verifiedCanons.geneKeys64}
- Rider-Waite Tarot Cards: ${KB_MANIFEST.verifiedCanons.tarot78Cards}

## Complete Module Directory
${routes}

## Core Public Pages
${CORE_PUBLIC_ROUTES.map((r) => `### ${r.title}\n- URL: ${SITE_URL}${r.path}\n- Summary: ${r.description}`).join("\n\n")}

## 78 Rider-Waite Tarot Card Encyclopedia Directory
${tarotCardDirectory}

## Wiki Article Directory (${WIKI_ARTICLES.length} Pages)
${wikiArticleDirectory}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
