/**
 * Wiki article registry — one static, server-rendered page per encyclopedia entry.
 * 83 ZiWei patterns + 14 major stars + 12 palaces + 28 lunar mansions = 137 pages.
 *
 * Slug scheme (stable, readable, category-prefixed):
 * - Patterns:  pattern-p01 … pattern-p83   (existing P01–P83 ids from the pattern DB)
 * - Stars:     star-ziwei, star-tianji …   (pinyin of the star name)
 * - Palaces:   palace-ming, palace-fuqi …  (pinyin of the palace name, without 宮)
 * - Mansions:  mansion-01-jiao … mansion-28-zhen (sequence + pinyin; the sequence
 *              disambiguates homophones such as 尾/危/胃, all read "wei")
 *
 * Copy comes from the existing knowledge DBs; this module only reframes it into
 * article sections. Engines are untouched.
 */

import { ZIWEI_83_PATTERNS_DB } from "./data/ziwei83PatternsDB";
import {
  ZIWEI_STAR_CLASSICAL_BASIS_DB,
  ZIWEI_TWELVE_PALACE_CANONS,
} from "./data/ziweiPalaceCanonDB";
import { TWENTY_EIGHT_MANSIONS_DB } from "./data/almanacDailyGodsDB";

export type WikiArticleKind = "pattern" | "star" | "palace" | "mansion";

export interface WikiArticle {
  slug: string;
  kind: WikiArticleKind;
  /** Entry name, e.g. 機月同梁格 / 紫微 / 命宮 / 角木蛟 */
  name: string;
  /** Category label shown above the title, e.g. 紫微格局・機月同梁格 */
  eyebrow: string;
  title: string;
  description: string;
  keywords: string[];
  /** Definition paragraphs */
  intro: string[];
  /** Classical verse / source line, when the DB carries one */
  verse?: { text: string; source: string };
  features: Array<{ heading: string; body: string }>;
  /** Life对照 paragraphs */
  life: string[];
  /** School views, side by side, each labelled with its source */
  schools: Array<{ name: string; view: string }>;
  faqs: Array<{ q: string; a: string }>;
  related: Array<{ href: string; label: string; note: string }>;
}

/**
 * Editorial reframing for DB copy: only whole fear-mongering phrases are rewritten.
 * Single-character 吉 / 凶 / 忌 replacement is forbidden — it corrupts technical
 * compounds such as 刑忌夾印、無吉見煞、得吉化、見忌則、招忌、化忌、吉星、祿存.
 */
export function softenWikiText(text: string): string {
  return text
    .replaceAll("吉凶禍福", "能量起伏")
    .replaceAll("逢凶化吉", "遇阻轉順")
    .replaceAll("凶煞警戒", "能量提醒")
    .replaceAll("大凶", "能量低谷")
    .replaceAll("極凶", "能量低谷")
    .replaceAll("吉凶", "能量狀態")
    .replaceAll("凶煞", "阻力配置")
    .replaceAll("逢凶", "遇阻");
}

function soften(text: string): string {
  return softenWikiText(text);
}

const STAR_PINYIN: Record<string, string> = {
  紫微: "ziwei",
  天機: "tianji",
  太陽: "taiyang",
  武曲: "wuqu",
  天同: "tiantong",
  廉貞: "lianzhen",
  天府: "tianfu",
  太陰: "taiyin",
  貪狼: "tanlang",
  巨門: "jumen",
  天相: "tianxiang",
  天梁: "tianliang",
  七殺: "qisha",
  破軍: "pojun",
};

const PALACE_PINYIN: Record<string, string> = {
  命宮: "ming",
  兄弟宮: "xiongdi",
  夫妻宮: "fuqi",
  子女宮: "zinv",
  財帛宮: "caibo",
  疾厄宮: "jie",
  遷移宮: "qianyi",
  僕役宮: "puyi",
  官祿宮: "guanlu",
  田宅宮: "tianzhai",
  福德宮: "fude",
  父母宮: "fumu",
};

const MANSION_PINYIN: Record<string, string> = {
  角: "jiao",
  亢: "kang",
  氐: "di",
  房: "fang",
  心: "xin",
  尾: "wei",
  箕: "ji",
  斗: "dou",
  牛: "niu",
  女: "nv",
  虛: "xu",
  危: "wei",
  室: "shi",
  壁: "bi",
  奎: "kui",
  婁: "lou",
  胃: "wei",
  昴: "mao",
  畢: "bi",
  觜: "zui",
  參: "shen",
  井: "jing",
  鬼: "gui",
  柳: "liu",
  星: "xing",
  張: "zhang",
  翼: "yi",
  軫: "zhen",
};

export function patternSlug(id: string): string {
  return `pattern-${id.toLowerCase()}`;
}
export function starSlug(name: string): string {
  return `star-${STAR_PINYIN[name]}`;
}
export function palaceSlug(name: string): string {
  return `palace-${PALACE_PINYIN[name]}`;
}
export function mansionSlug(index: number, name: string): string {
  return `mansion-${String(index + 1).padStart(2, "0")}-${MANSION_PINYIN[name]}`;
}

const ZIWEI_MODULE_LINK = {
  href: "/ziwei",
  label: "紫微斗數命盤",
  note: "免費排出自己的命盤，對照這一頁看",
};
const TIMING_MODULE_LINK = {
  href: "/timing",
  label: "專屬擇吉日曆",
  note: "把星宿節奏放回自己的日子裡看",
};
const WIKI_INDEX_LINK = {
  href: "/wiki",
  label: "玄樞百科總覽",
  note: "83 格局・14 主星・12 宮位・28 星宿",
};

function buildPatternArticles(): WikiArticle[] {
  return ZIWEI_83_PATTERNS_DB.map((p, i) => {
    const sameCategory = ZIWEI_83_PATTERNS_DB.filter(
      (other) => other.category === p.category && other.id !== p.id
    );
    const start = sameCategory.length > 0 ? i % sameCategory.length : 0;
    const relatedPatterns = [0, 1, 2]
      .map((offset) => sameCategory[(start + offset) % sameCategory.length])
      .filter(Boolean)
      .map((other) => ({
        href: `/wiki/${patternSlug(other.id)}`,
        label: other.name,
        note: `${other.category}・${other.grade}`,
      }));

    return {
      slug: patternSlug(p.id),
      kind: "pattern" as const,
      name: p.name,
      eyebrow: `紫微格局・${p.category}`,
      title: `${p.name}是什麼？成格條件、能量狀態與生活對照`,
      description: soften(
        `${p.name}（${p.category}・${p.grade}）：${p.formingSummary}本文整理成格條件、能量受阻時的樣子、不同流派的看法與生活對照。`
      ).slice(0, 110),
      keywords: [p.name, "紫微斗數格局", p.category, "紫微命盤", "玄樞百科"],
      intro: [
        soften(
          `${p.name}是紫微斗數古典格局之一，歸在「${p.category}」，古籍評為${p.grade}。格局看的是星曜在命盤裡彼此呼應的形狀：哪些星坐在一起、哪些星在三方四正遙遙相對，形狀對了，古人就給它一個名字，方便後人辨認這種能量結構。`
        ),
        soften(`這一格的成形方式是：${p.formingSummary}`),
      ],
      verse: { text: soften(p.verse), source: p.source },
      features: [
        { heading: "成格條件", body: soften(p.formingSummary) },
        {
          heading: "能量受阻時的樣子",
          body: soften(
            `${p.breakingFactors}遇到這些配置，格局的力道會打折，讀法上看作能量狀態的提醒：先穩住基本盤，再談放大。`
          ),
        },
        {
          heading: "在命盤裡怎麼找",
          body: "先排出自己的紫微命盤，看命宮主星與三方四正（財帛、官祿、遷移）會照的星曜，再對照上面的成格條件。格局成立與否要整盤一起看，單一顆星落在哪一宮，不足以定論。",
        },
      ],
      life: [
        soften(p.remedyGuidance),
        "格局給的是傾向與節奏，日子還是自己一天一天過出來的。把這一格當成一面鏡子：順著它的長處安排工作與生活，遇到受阻的年份就放慢腳步、守好現金與健康，等能量回穩再往前推。",
      ],
      schools: [
        {
          name: `古典原典（${p.source}）`,
          view: soften(`原典以歌訣定格：「${p.verse}」重的是星曜位置與廟旺條件，條件齊了才算成格。`),
        },
        {
          name: "中州派講義視角",
          view: "中州派重三方四正的會照關係與星曜亮度，同一個格局，星曜廟旺、會照完整，力道就厚；星輝偏柔或會照零散，讀法上會保守許多。",
        },
        {
          name: "四化飛星視角",
          view: "飛星派再看生年四化與宮干飛化落在格局的哪個位置：化祿、化權、化科引動，格局容易在對應的人生領域被點亮；化忌沖照，則提醒那個領域要多留緩衝。",
        },
      ],
      faqs: [
        {
          q: `命盤有${p.name}，代表什麼？`,
          a: soften(
            `代表你的命盤帶有這種能量結構：${p.formingSummary}實際展現的程度，還要看星曜亮度、三方會照與大限流年的引動，整盤一起讀才準。`
          ),
        },
        {
          q: `${p.name}遇到煞忌會怎樣？`,
          a: soften(
            `${p.breakingFactors}這類配置讀作能量受阻的提醒，做法上先守基本盤：${p.remedyGuidance}`
          ),
        },
        {
          q: "沒有這個格局，會比較吃虧嗎？",
          a: "格局只是古人辨認能量形狀的名字，命盤沒有這一格，通常帶著別的形狀在運作。看懂自己盤裡實際有的星曜與宮位，比追逐格名更貼近生活。",
        },
      ],
      related: [...relatedPatterns, ZIWEI_MODULE_LINK, WIKI_INDEX_LINK],
    };
  });
}

function buildStarArticles(): WikiArticle[] {
  const stars = Object.values(ZIWEI_STAR_CLASSICAL_BASIS_DB);
  return stars.map((star, i) => {
    const relatedPatterns = ZIWEI_83_PATTERNS_DB.filter(
      (p) =>
        p.mingStars?.includes(star.starName) ||
        p.sanFangMustInclude?.includes(star.starName)
    )
      .slice(0, 3)
      .map((p) => ({
        href: `/wiki/${patternSlug(p.id)}`,
        label: p.name,
        note: `與${star.starName}有關的格局`,
      }));
    const nextStar = stars[(i + 1) % stars.length];

    return {
      slug: starSlug(star.starName),
      kind: "star" as const,
      name: star.starName,
      eyebrow: "紫微十四主星",
      title: `${star.starName}星是什麼？性格特徵、廟旺落陷與四化解析`,
      description: soften(
        `${star.starName}是紫微斗數十四主星之一。${star.brightNote}本文整理原典依據、廟旺與星輝偏柔時的差別、四化引動與生活對照。`
      ).slice(0, 110),
      keywords: [`${star.starName}星`, "紫微十四主星", "紫微斗數", "玄樞百科"],
      intro: [
        soften(
          `${star.starName}是紫微斗數十四主星之一。主星像命盤裡的性格底色：它落在哪一宮，那個生活領域就帶著它的脾氣與做事方式；它坐命宮，整個人看世界的角度都受它影響。`
        ),
        soften(star.brightNote),
      ],
      verse: { text: soften(star.classicalVerse), source: star.classicalSource },
      features: [
        { heading: "廟旺時", body: soften(star.brightNote) },
        { heading: "平和時", body: soften(star.neutralNote) },
        { heading: "星輝偏柔時", body: soften(star.dimNote) },
        {
          heading: "四化引動",
          body: soften(
            `化祿：${star.mutagenNotes.祿}化權：${star.mutagenNotes.權}化科：${star.mutagenNotes.科}化忌：${star.mutagenNotes.忌}`
          ),
        },
      ],
      life: [
        soften(
          `把${star.starName}放回日常：順著它的長處選工作與合作方式，力氣花得比較不冤枉；它星輝偏柔或遇化忌的年份，${star.dimNote}`
        ),
        "主星給的是底色，宮位給的是舞台，同宮與三方會照的星曜給的是同行的人。整盤一起看，才知道這顆星在你身上實際長什麼樣子。",
      ],
      schools: [
        {
          name: `古典原典（${star.classicalSource}）`,
          view: soften(`原典以問答定性：「${star.classicalVerse}」先定星的本質，再論落宮與亮度。`),
        },
        {
          name: "廟旺落陷視角",
          view: soften(
            `這一派重星曜亮度：廟旺時${star.brightNote}星輝偏柔時${star.dimNote}同一顆星，亮度不同，展現方式差很多。`
          ),
        },
        {
          name: "四化飛星視角",
          view: soften(
            `飛星派重四化引動的時機：化祿、化權、化科落在${star.starName}，對應領域容易被點亮；化忌引動時，${star.mutagenNotes.忌}`
          ),
        },
      ],
      faqs: [
        {
          q: `${star.starName}坐命宮的人有什麼特徵？`,
          a: soften(
            `${star.brightNote}${star.neutralNote}實際樣貌還受同宮星曜、三方會照與亮度影響，整盤一起看最準。`
          ),
        },
        {
          q: `${star.starName}落陷（星輝偏柔）怎麼辦？`,
          a: soften(
            `${star.dimNote}星輝偏柔讀作能量狀態的提醒，調整做事節奏與合作方式，通常比硬撐更有效。`
          ),
        },
        {
          q: `${star.starName}化忌代表什麼？`,
          a: soften(
            `${star.mutagenNotes.忌}化忌引動的年份，把對應領域的步調放慢、文件與約定寫清楚，就是很好的照顧。`
          ),
        },
      ],
      related: [
        ...relatedPatterns,
        {
          href: `/wiki/${starSlug(nextStar.starName)}`,
          label: `${nextStar.starName}星`,
          note: "十四主星・下一篇",
        },
        ZIWEI_MODULE_LINK,
        WIKI_INDEX_LINK,
      ],
    };
  });
}

function buildPalaceArticles(): WikiArticle[] {
  const palaces = Object.values(ZIWEI_TWELVE_PALACE_CANONS);
  return palaces.map((palace, i) => {
    const next = palaces[(i + 1) % palaces.length];
    const opposite = palaces[(i + 6) % palaces.length];
    return {
      slug: palaceSlug(palace.palaceName),
      kind: "palace" as const,
      name: palace.palaceName,
      eyebrow: "紫微十二宮位",
      title: `${palace.palaceName}看什麼？宮位意義、對宮關係與生活對照`,
      description: soften(
        `${palace.palaceName}：${palace.palacePrinciple}本文整理原典依據、對宮${opposite.palaceName}的關係與生活對照。`
      ).slice(0, 110),
      keywords: [palace.palaceName, "紫微十二宮", "紫微斗數", "玄樞百科"],
      intro: [
        soften(
          `${palace.palaceName}是紫微命盤十二宮之一。宮位像生活的不同房間：每一宮管一個人生領域，落進去的星曜，決定你用什麼脾氣與方式經營那個領域。`
        ),
        soften(palace.palacePrinciple),
      ],
      verse: { text: soften(palace.classicalVerse), source: palace.classicalSource },
      features: [
        { heading: "這一宮管什麼", body: soften(palace.palacePrinciple) },
        {
          heading: `對宮是${opposite.palaceName}`,
          body: `十二宮兩兩相對，${palace.palaceName}的對面是${opposite.palaceName}。兩宮常一起讀：一邊是自己主動經營的樣子，一邊是外在環境回應的樣子，互相照亮，也互相牽動。`,
        },
        {
          heading: "空宮怎麼讀",
          body: `${palace.palaceName}若無主星，傳統讀法借對宮${opposite.palaceName}的主星來參看，能量狀態較受外在環境牽動，適合借力與合作，慢慢累積自己的節奏。`,
        },
      ],
      life: [
        soften(palace.steadyActions[0]),
        soften(palace.cautionActions[0]),
      ],
      schools: [
        {
          name: `古典原典（${palace.classicalSource}）`,
          view: soften(`原典先定宮職：「${palace.classicalVerse}」宮位意義以原典為準，再看星曜落入後的變化。`),
        },
        {
          name: "中州派講義視角",
          view: soften(
            `中州派重對宮與三方四正的連動：${palace.palacePrinciple}單看一宮容易偏，連著對宮一起讀才完整。`
          ),
        },
        {
          name: "四化飛星視角",
          view: `飛星派看${palace.palaceName}宮干飛出的四化落到哪一宮，藉此讀兩個生活領域之間的牽動關係，例如這一宮的變化如何帶動另一宮的節奏。`,
        },
      ],
      faqs: [
        {
          q: `${palace.palaceName}主要看什麼？`,
          a: soften(palace.palacePrinciple),
        },
        {
          q: `${palace.palaceName}沒有主星（空宮）怎麼辦？`,
          a: `借對宮${opposite.palaceName}的主星參看，是傳統常見讀法。空宮的能量狀態較受環境牽動，選對合作對象與舞台，反而能借力使力。`,
        },
        {
          q: `怎麼知道自己${palace.palaceName}的星曜？`,
          a: "排出紫微命盤後，找到這一宮的位置，看宮內主星與四化，再對照主星篇一起讀。出生時間越準確，宮位落點越可靠。",
        },
      ],
      related: [
        {
          href: `/wiki/${palaceSlug(opposite.palaceName)}`,
          label: opposite.palaceName,
          note: `與${palace.palaceName}相對的宮位`,
        },
        {
          href: `/wiki/${palaceSlug(next.palaceName)}`,
          label: next.palaceName,
          note: "十二宮位・下一篇",
        },
        ZIWEI_MODULE_LINK,
        WIKI_INDEX_LINK,
      ],
    };
  });
}

function buildMansionArticles(): WikiArticle[] {
  const mansions = Object.values(TWENTY_EIGHT_MANSIONS_DB);
  return mansions.map((mansion, i) => {
    const energy =
      mansion.auspice === "吉"
        ? "能量充盈順行"
        : "能量收斂、宜緩行";
    const sameGroup = mansions
      .map((other, otherIndex) => ({ other, otherIndex }))
      .filter(({ other }) => other.group === mansion.group && other.name !== mansion.name);
    const relatedMansions = sameGroup.slice(0, 3).map(({ other, otherIndex }) => ({
      href: `/wiki/${mansionSlug(otherIndex, other.name)}`,
      label: other.fullName,
      note: `${other.group}・二十八宿`,
    }));

    return {
      slug: mansionSlug(i, mansion.name),
      kind: "mansion" as const,
      name: mansion.fullName,
      eyebrow: `二十八星宿・${mansion.group}`,
      title: `${mansion.fullName}是什麼？值日能量狀態與生活對照`,
      description: soften(
        `${mansion.fullName}屬${mansion.group}七宿，值日能量狀態為${energy}。${mansion.meaning}。${mansion.modernTip}。`
      ).slice(0, 110),
      keywords: [mansion.fullName, "二十八星宿", mansion.group, "擇日", "玄樞百科"],
      intro: [
        `${mansion.fullName}是二十八星宿之一，屬${mansion.group}七宿，象徵動物為${mansion.animal}。古人把月亮繞行天球的路徑分成二十八段，每段一宿，日子輪到哪一宿值日，就用那一宿的性情來安排當天的節奏。`,
        soften(`這一宿的傳統讀法：${mansion.meaning}。值日的能量狀態屬「${energy}」。`),
      ],
      verse: { text: mansion.classicalQuote, source: mansion.citation },
      features: [
        { heading: "所屬與象徵", body: `${mansion.group}七宿之一，象徵動物為${mansion.animal}，全名${mansion.fullName}。` },
        { heading: "值日能量狀態", body: soften(`${energy}。${mansion.meaning}。`) },
        {
          heading: "輪值方式",
          body: "二十八宿依序輪值，每日一宿，約二十八天一輪。查當天值日星宿，可以對照黃曆或 GENSHU 擇吉日曆。",
        },
      ],
      life: [
        soften(`${mansion.modernTip}。`),
        "星宿值日給的是當天的天氣感，適合順著安排節奏：能量充盈的日子往前推重要的事，能量收斂的日子整理、收尾、早點休息。日子怎麼過，最後還是自己的選擇。",
      ],
      schools: [
        {
          name: "通書擇日傳統（《協紀辨方書》《玉匣記》一脈）",
          view: soften(`傳統擇日以值日星宿配合建除、神煞一起看，${mansion.fullName}的讀法是：${mansion.meaning}。`),
        },
        {
          name: "星宿本義視角",
          view: `這一派回到星宿本身的象徵：${mansion.group}主${mansion.group === "東方青龍" ? "生發與啟動" : mansion.group === "北方玄武" ? "收藏與蓄勢" : mansion.group === "西方白虎" ? "收斂與決斷" : "舒展與表達"}，${mansion.fullName}帶著${mansion.animal}的性情，值日當天順著這個性情安排事情，比較不費力。`,
        },
        {
          name: "個人節奏視角",
          view: "現代讀法把值日星宿當成節奏提醒，配合自己的行程與體力：重要的事排在能量充盈的日子，能量收斂的日子留給整理與休息，不必把每一天都推到滿格。",
        },
      ],
      faqs: [
        {
          q: `${mansion.fullName}值日適合做什麼？`,
          a: soften(`${mansion.modernTip}。傳統讀法：${mansion.meaning}。`),
        },
        {
          q: `${mansion.fullName}的能量狀態如何？`,
          a: `屬「${energy}」。這是當天的節奏提醒，配合自己的行程安排即可，重要的事也可以提前準備、當天從容執行。`,
        },
        {
          q: "怎麼查今天是哪一宿值日？",
          a: "黃曆與 GENSHU 擇吉日曆都會標示當日值日星宿，二十八宿依序輪值，查到後對照本篇的生活對照安排節奏。",
        },
      ],
      related: [...relatedMansions, TIMING_MODULE_LINK, WIKI_INDEX_LINK],
    };
  });
}

export const WIKI_ARTICLES: WikiArticle[] = [
  ...buildPatternArticles(),
  ...buildStarArticles(),
  ...buildPalaceArticles(),
  ...buildMansionArticles(),
];

export const WIKI_ARTICLE_GROUPS: Array<{
  kind: WikiArticleKind;
  label: string;
  articles: WikiArticle[];
}> = [
  {
    kind: "pattern",
    label: "紫微格局",
    articles: WIKI_ARTICLES.filter((a) => a.kind === "pattern"),
  },
  {
    kind: "star",
    label: "十四主星",
    articles: WIKI_ARTICLES.filter((a) => a.kind === "star"),
  },
  {
    kind: "palace",
    label: "十二宮位",
    articles: WIKI_ARTICLES.filter((a) => a.kind === "palace"),
  },
  {
    kind: "mansion",
    label: "二十八星宿",
    articles: WIKI_ARTICLES.filter((a) => a.kind === "mansion"),
  },
];

export function getWikiArticleBySlug(slug: string): WikiArticle | null {
  return WIKI_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export function getWikiArticleNeighbors(slug: string): {
  prev: WikiArticle | null;
  next: WikiArticle | null;
} {
  const index = WIKI_ARTICLES.findIndex((article) => article.slug === slug);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: index > 0 ? WIKI_ARTICLES[index - 1] : WIKI_ARTICLES[WIKI_ARTICLES.length - 1],
    next: index < WIKI_ARTICLES.length - 1 ? WIKI_ARTICLES[index + 1] : WIKI_ARTICLES[0],
  };
}
