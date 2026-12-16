import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { STUDIO_ROUTES } from "@/lib/seoRoutes";

export const dynamic = "force-static";

const SITE_ORIGIN = "https://www.genshu.app";

/**
 * Extended Machine-Readable Specification — `/llms-full.txt`
 */
export function GET() {
  const sevenPillars = BRAND_IDENTITY.sevenPillarsOfDestiny
    .map((s) => `- **${s.label}（${s.role} · ${s.tier}）**：${s.meaning} [GENSHU 對應：${s.genshuMapping}]`)
    .join("\n");

  const vows = BRAND_IDENTITY.brandVows
    .map((v) => `- **${v.code} · ${v.title} (${v.en})**：${v.promise}`)
    .join("\n");

  const routes = STUDIO_ROUTES.map(
    (r) => `### ${r.title}\n- URL: ${SITE_ORIGIN}${r.path}\n- Keywords: ${r.keywords.join(", ")}\n- Summary: ${r.description}`
  ).join("\n\n");

  const body = `# ${BRAND_IDENTITY.fullName} — Complete Technical & Philosophical Specification

- Official URL: ${SITE_ORIGIN}
- Tagline: ${BRAND_IDENTITY.tagline}
- CIS Motto: ${BRAND_IDENTITY.cisMotto}
- Classical Knowledge Modules: ${KB_MANIFEST.dbFileCount} (${KB_MANIFEST.totalKb} KB, ${KB_MANIFEST.totalLines.toLocaleString()} lines)
- Canonical Studio Modules: ${STUDIO_ROUTES.length}

## Seven Pillars of Destiny (玄樞七階哲學)
${sevenPillars}

## The Five GENSHU Charters
${vows}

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
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
