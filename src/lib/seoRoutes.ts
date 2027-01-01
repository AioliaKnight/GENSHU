import type { Metadata } from "next";
import type { TabKey } from "./types";
import { BRAND_IDENTITY } from "./brand";
import { KB_MANIFEST } from "./data/kbManifest.generated";
import { LEGAL_META, SUPPORT_FAQS } from "./legal";
import { getModuleGuide } from "./moduleGuides";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.genshu.app";
export const SITE_BRAND = "GENSHU · 玄樞";
/**
 * Hreflang alternates for a single-language (Traditional Chinese) site:
 * zh-Hant + x-default only. A zh-TW entry pointing at the same URL is
 * redundant noise for search engines, so it is intentionally omitted.
 */
export function langAlternates(path: string): Record<string, string> {
  return { "zh-Hant": path, "x-default": path };
}


export interface StudioRouteConfig {
  tab: TabKey;
  /** URL slug without leading slash; empty string for root "/" */
  slug: string;
  /** Canonical path starting with "/" */
  path: string;
  /** Breadcrumb & short display name */
  name: string;
  /** Page title; with the layout template tail it stays within ~30 chars for mobile SERP */
  title: string;
  /** Meta description for search snippets (75-85 chars, warm and concrete) */
  description: string;
  /** Route-specific keywords */
  keywords: string[];
  /** Sitemap priority */
  priority: number;
  /** Sitemap changeFrequency */
  changeFrequency: "daily" | "weekly";
}

export const STUDIO_ROUTES: readonly StudioRouteConfig[] = [
  {
    tab: "overview",
    slug: "overview",
    path: "/overview",
    name: "原廠總論",
    title: "八字紫微十脈命盤總覽",
    description:
      "輸入出生時刻，一次看見八字、紫微、西洋星盤與人類圖的共同訊息。十套體系並列對照，分清天賦底色與今年的節奏，看完回到生活裡慢慢驗證。不用註冊，資料留在自己的裝置裡。",
    keywords: ["GENSHU", "玄樞", "天機玄樞", "八字排盤", "紫微斗數", "西洋星盤", "人類圖", "十脈交叉驗證"],
    priority: 0.96,
    changeFrequency: "daily",
  },
  {
    tab: "cross",
    slug: "cross",
    path: "/cross",
    name: "十脈交叉論證",
    title: "十脈交叉論證・共識與反證",
    description:
      "同一件事，八字、紫微、星盤、人類圖各自怎麼說？把十套體系放在同一張表裡對照，亮出共識，也誠實留著矛盾，幫你判斷哪句話更值得聽。不同流派並列呈現，不強行合成一句結論。",
    keywords: ["十脈交叉驗證", "東西命理比對", "八字紫微合參", "命理科學論證", "天機玄樞"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "personal",
    slug: "personal",
    path: "/personal",
    name: "個人原廠剖析",
    title: "個人命盤剖析・六大主題",
    description:
      "性格、事業、財富、感情、健康與心靈，六個主題一次讀完，再附未來十二個月的節奏提醒。寫給正在做決定、想把日子過穩一點的你。讀完關掉頁面，回到生活裡一步一步來。",
    keywords: ["個人命盤剖析", "年度運勢指南", "流月分析", "職涯天賦分析", "人類原廠說明書"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "living-chart",
    slug: "living-chart",
    path: "/living-chart",
    name: "活盤實驗室",
    title: "活盤實驗室・三十天節律預測",
    description:
      "命盤加上你的真實感受，才會越用越準。每天花十五秒打卡體感，配合五十二題心理測驗，校準未來三十天的能量節律，順勢時衝刺，低潮時留白。把感覺記下來，日子就有了自己的刻度。",
    keywords: [
      "活盤實驗室",
      "30天運勢預測",
      "心理測驗命盤校準",
      "五大人格",
      "榮格八維",
      "計算命理",
      "動態活盤",
      "GENSHU 玄樞",
    ],
    priority: 0.95,
    changeFrequency: "daily",
  },
  {
    tab: "bazi",
    slug: "bazi",
    path: "/bazi",
    name: "子平八字排盤",
    title: "八字排盤・真太陽時免費排",
    description:
      "依出生地經緯度校準真太陽時，排出四柱十神、大運流年與喜用神，附窮通寶鑑、滴天髓原典對照。免費排盤，先看懂自己的五行底色與節奏。第一次接觸八字的人，也能順順讀完。",
    keywords: ["八字排盤", "真太陽時八字", "八字神煞", "窮通寶鑑", "滴天髓", "三命通會", "喜用神"],
    priority: 0.95,
    changeFrequency: "weekly",
  },
  {
    tab: "ziwei",
    slug: "ziwei",
    path: "/ziwei",
    name: "紫微斗數命盤",
    title: "紫微斗數排盤・十二宮免費排",
    description:
      "完整十二宮三方四正，疊看本命、大限與流年，北派飛星四化與古典格局即時對照。免費排盤，從命宮開始，一宮一宮讀懂自己的人生地圖。想深入格局與四化，百科裡都有專頁。",
    keywords: ["紫微斗數", "紫微排盤", "飛星四化", "三代疊宮", "骨髓賦", "紫微格局"],
    priority: 0.95,
    changeFrequency: "weekly",
  },
  {
    tab: "iching",
    slug: "iching",
    path: "/iching",
    name: "易經八卦・梅花易數",
    title: "易經六十四卦・梅花易數起卦",
    description:
      "心裡有個決定拿不定時，來起一卦。周易六十四卦原典白話對照，梅花易數以時間、報數或文字起卦，看體用生剋，給自己一個停下來想的理由。答案不在卦裡，在你讀完之後的選擇裡。",
    keywords: ["易經64卦", "梅花易數", "線上起卦", "周易十翼", "體用生剋", "八卦查詢"],
    priority: 0.94,
    changeFrequency: "weekly",
  },
  {
    tab: "natal",
    slug: "natal",
    path: "/natal",
    name: "西洋本命星盤",
    title: "西洋星盤・本命盤免費排",
    description:
      "十大行星落座與宮位、上升星座與相位一次排好，附即時行運與水星逆行提醒。免費排盤，用星盤的語言，重新認識自己的性格與人生課題。和八字紫微對照著看，輪廓會更立體。",
    keywords: ["西洋星盤", "本命盤", "天文星曆", "水星逆行", "古典占星", "行運過境"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "humandesign",
    slug: "humandesign",
    path: "/humandesign",
    name: "人類圖・基因天命",
    title: "人類圖排盤・類型與內在權威",
    description:
      "你是哪種類型、做決定該聽誰的？排出九大能量中心、六十四閘門通道與人生角色，看懂自己的運作方式，少一點硬撐，多一點順著天賦生活。適合總覺得自己跟別人不一樣的人慢慢讀。",
    keywords: ["人類圖", "人類圖排盤", "BodyGraph", "基因天命", "內在權威", "人類圖通道"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "kabbalah",
    slug: "kabbalah",
    path: "/kabbalah",
    name: "卡巴拉生命之樹",
    title: "卡巴拉生命之樹・十質點路徑",
    description:
      "十個質點、二十二條路徑，連起塔羅大牌與你的本命行星。用一張樹的圖，慢慢走一遍從物質到心靈的成長階梯，適合靜下來讀的夜晚。一條路徑一張牌，邊讀邊對照自己的故事。",
    keywords: ["卡巴拉生命之樹", "卡巴拉", "生命之樹32路徑", "希伯來字母", "塔羅卡巴拉"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
  {
    tab: "tarot",
    slug: "tarot",
    path: "/tarot",
    name: "偉特塔羅占卜",
    title: "塔羅占卜・七十八張偉特牌",
    description:
      "洗牌、抽牌、看牌面說話。七十八張偉特塔羅支援多種牌陣與實體牌輸入，正逆位白話解析，陪你把心裡那團霧，一張一張看清楚。不用懂術語，牌面會先跟你說話，慢慢來就好。",
    keywords: ["偉特塔羅", "線上塔羅占卜", "78張塔羅牌", "塔羅牌陣", "塔羅牌義", "榮格塔羅"],
    priority: 0.94,
    changeFrequency: "weekly",
  },
  {
    tab: "runes",
    slug: "runes",
    path: "/runes",
    name: "北歐盧恩符文",
    title: "盧恩符文占卜・二十四符文",
    description:
      "北歐古盧恩二十四符文，單符、三符與十字牌陣隨心抽取，正逆位附古典詩篇意象。給正在十字路口的你，一個簡短而有力的提醒。抽完記在日誌裡，回頭看會很有意思。",
    keywords: ["盧恩符文", "北歐符文占卜", "Elder Futhark", "24盧恩", "盧恩正逆位"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
  {
    tab: "liuyao",
    slug: "liuyao",
    path: "/liuyao",
    name: "京房六爻納甲",
    title: "六爻排卦・京房納甲免費排",
    description:
      "時間起卦、銅錢手搖、報數起卦都可以，自動裝六親六神、世應與旬空，附增刪卜易動變解析。一件事問一卦，看清進退的時機再出手。問得越具體，卦象給的提醒越清楚。",
    keywords: ["六爻排盤", "京房六爻", "納甲排卦", "增刪卜易", "文王卦", "線上起卦"],
    priority: 0.90,
    changeFrequency: "weekly",
  },
  {
    tab: "kline",
    slug: "kline",
    path: "/kline",
    name: "人生運勢 K 線",
    title: "人生運勢K線・四十五年走勢",
    description:
      "把四十五年的大運流年畫成一條K線，哪幾年順風、哪幾年築底，一眼看清。不是預言命運，是幫你把力氣用在對的年份，安心過日子。低潮的年份也有低潮的過法，不用怕。",
    keywords: ["人生運勢K線", "大運流年圖表", "45年運勢走勢", "八字大運分析"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
  {
    tab: "timing",
    slug: "timing",
    path: "/timing",
    name: "專屬擇吉日曆",
    title: "擇吉日曆・依八字喜用挑日子",
    description:
      "簽約、開業、談判、求職，挑日子也要看自己的八字。依喜用五行篩選未來十四天的合適日期與時辰，把重要的事，放在對自己順的時刻。黃曆看大家的吉日，這裡看你自己的。",
    keywords: ["個人擇吉", "八字擇日", "黃曆吉時", "簽約吉日", "開業擇日"],
    priority: 0.90,
    changeFrequency: "weekly",
  },
  {
    tab: "compat",
    slug: "compat",
    path: "/compat",
    name: "雙人合盤工坊",
    title: "雙人合盤・感情與合夥對照",
    description:
      "兩個人合不合，八字、紫微與星盤各有看法。感情、合夥兩種視角分開讀，誠實指出互補與磨合之處，幫你們把話說開，日子過得更順。合盤是為了理解，不是為了貼標籤。",
    keywords: ["雙人合盤", "八字合婚", "情侶合盤", "商業合夥合盤", "星盤合盤"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "tools",
    slug: "tools",
    path: "/tools",
    name: "奇門・六壬・玄空羅盤",
    title: "奇門遁甲・六壬與玄空羅盤",
    description:
      "奇門遁甲九宮、大六壬三傳四課、九運玄空飛星羅盤，一頁齊備。搬家、佈局或臨時決策前，查一下方位與時機的能量狀態，心裡更有底。方位對了，心就先安了一半，再談佈局。",
    keywords: ["奇門遁甲", "大六壬", "玄空飛星", "九運風水", "線上羅盤", "居家風水布局"],
    priority: 0.90,
    changeFrequency: "weekly",
  },
  {
    tab: "crystal",
    slug: "crystal",
    path: "/crystal",
    name: "開運水晶工坊",
    title: "五行水晶・依八字喜用配串",
    description:
      "依你的八字喜用五行與今年的節奏，配一條屬於自己的水晶手串。十五種天然礦石的能量配比與佩戴建議，一次整理成專屬規格卡。戴的是提醒，提醒自己照顧好每天的能量。",
    keywords: ["五行水晶", "八字開運水晶", "天然水晶手串", "喜用神水晶推薦"],
    priority: 0.86,
    changeFrequency: "weekly",
  },
  {
    tab: "bindrune",
    slug: "bindrune",
    path: "/bindrune",
    name: "合成符文工坊",
    title: "合成符文・專屬能量印記",
    description:
      "寫下一個心願，挑二到四枚古盧恩符文，合成只屬於你的幾何印記，附傳統詮釋與圖卡下載。把意圖戴在身上，提醒自己往哪裡走。也可以印下來，放在書桌前陪自己走一段。",
    keywords: ["Bindrune", "合成符文", "北歐護符", "盧恩符文設計"],
    priority: 0.84,
    changeFrequency: "weekly",
  },
  {
    tab: "naming",
    slug: "naming",
    path: "/naming",
    name: "康熙命名工坊",
    title: "姓名學・康熙筆畫五格三才",
    description:
      "幫寶寶取名，或想換個名字重新開始？以康熙筆畫實查五格三才、生肖喜忌與八字五行補益，多組候選名並列評比，慢慢挑，不將就。名字陪一輩子，值得多花一點時間。",
    keywords: ["姓名學", "康熙筆畫", "五格三才", "新生兒取名", "八字命名", "生肖姓名學"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
 ] as const;

/** Core public pages outside the 20 studio modules (SEO contract registry). */
export const CORE_PUBLIC_ROUTES = [
  {
    path: "/pricing",
    name: "方案與定價",
    title: "方案與定價・免費開始",
    description:
      "免費版就能排八字、紫微、星盤與塔羅，先用用看；想讀得更深，再考慮 Pro 與 Master。價格與權益一次對照清楚，沒有藏起來的收費。看完命盤，關掉頁面，好好生活。",
    priority: 0.82,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/research",
    name: "原創研究與方法",
    title: "十脈同題對照・記分本方法",
    description:
      "GENSHU 原創方法公開：同一道題，十套體系各自怎麼說、共識與矛盾怎麼並列；活盤預測事前寫死、事後攤開核對，分類記分不混總準度。方法與邊界一次說清，歡迎引用並標明出處。",
    priority: 0.88,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/home-direction",
    name: "家居方位・入宅看房",
    title: "家居方位・床位書桌朝哪邊",
    description:
      "租屋、搬家、換床位之前，先輸入出生年看自己適合朝哪四個方向待著，再對一下房子的坐向合不合。免費速覽，不用註冊、不賣化解商品，只給做得到的擺設調整。",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/trust",
    name: "信任與方法",
    title: "信任與方法・盤怎麼排、資料去哪",
    description:
      "盤是算出來的，不是 AI 編的。GENSHU 信任核對清單：逾百座典籍資料庫與六套自動測試怎麼驗證排盤、東西方說法怎麼並列標來源、生日資料留在你的裝置、我們不預測什麼。三分鐘攤開核對。",
    priority: 0.86,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/night",
    name: "夜間營業・情境世界",
    title: "夜間營業・睡不著先進一扇門",
    description:
      "一晚一煩惱，只走一扇門：深夜食堂看八字、夜行列車看紫微、屋頂溫室看占星。五幕對話後登記生辰，真盤面判語免費完整交付，生辰只在你的裝置上計算。其他世界即將開門。",
    priority: 0.88,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/dream",
    name: "夢境海關・第十三號枕頭入境處",
    title: "夢境海關・第十三號枕頭入境處",
    description:
      "睡前申報你的白天違禁品，走進雲端夢境海關：失物招領處（八字）、記憶 X 光機（占星×塔羅）、平行宇宙轉機櫃檯（易經×盧恩）。五幕奇幻對話後蓋章領取八章潛意識通關報告，目前免費完整開放，生辰只在你的裝置上計算。",
    priority: 0.88,
    changeFrequency: "weekly" as const,
  },
] as const;

export function buildPricingMetadata(): Metadata {
  const route = CORE_PUBLIC_ROUTES[0];
  return {
    title: route.title,
    description: route.description,
    keywords: ["GENSHU", "玄樞", "定價", "訂閱方案", "Pro", "Master"],
    alternates: {
      canonical: route.path,
      languages: langAlternates(route.path),
    },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: `${SITE_URL}${route.path}`,
      siteName: SITE_BRAND,
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
    },
    twitter: { card: "summary_large_image", title: `${route.name}｜${SITE_BRAND}`, description: route.description },
  };
}



export function buildHomeDirectionMetadata(): Metadata {
  const route = CORE_PUBLIC_ROUTES[2];
  return {
    title: route.title,
    description: route.description,
    keywords: ["家居方位", "搬家風水", "床位方位", "書桌方位", "入宅看房", "東四命西四命", "財位"],
    alternates: { canonical: route.path, languages: langAlternates(route.path) },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: `${SITE_URL}${route.path}`,
      siteName: SITE_BRAND,
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
    },
    twitter: { card: "summary_large_image", title: `${route.name}｜${SITE_BRAND}`, description: route.description },
  };
}


export const RESEARCH_PUBLISHED = new Date("2026-12-23T00:00:00.000Z");

export function buildResearchMetadata(): Metadata {
  const route = CORE_PUBLIC_ROUTES[1];
  return {
    title: route.title,
    description: route.description,
    keywords: ["GENSHU", "玄樞", "十脈交叉", "活盤記分本", "預測核對", "命理方法"],
    alternates: { canonical: route.path, languages: langAlternates(route.path) },
    openGraph: {
      type: "article",
      locale: "zh_TW",
      url: `${SITE_URL}${route.path}`,
      siteName: SITE_BRAND,
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
    },
    twitter: { card: "summary_large_image", title: `${route.name}｜${SITE_BRAND}`, description: route.description },
  };
}

export function buildResearchJsonLd() {
  const url = `${SITE_URL}/research`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        headline: "十脈同題對照與活盤記分本方法｜GENSHU · 玄樞原創研究",
        description: CORE_PUBLIC_ROUTES[1].description,
        inLanguage: "zh-Hant-TW",
        datePublished: RESEARCH_PUBLISHED.toISOString(),
        dateModified: RESEARCH_PUBLISHED.toISOString(),
        author: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: SITE_BRAND, url: SITE_URL },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: SITE_BRAND, url: SITE_URL },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GENSHU", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "原創研究與方法", item: url },
        ],
      },
    ],
  };
}

const ROUTE_BY_TAB = new Map<TabKey, StudioRouteConfig>(
  STUDIO_ROUTES.map((r) => [r.tab, r])
);

const ROUTE_BY_SLUG = new Map<string, StudioRouteConfig>(
  STUDIO_ROUTES.filter((r) => r.slug !== "").map((r) => [r.slug, r])
);

/** All non-root module slugs for Next.js generateStaticParams() */
export const MODULE_SLUGS: string[] = STUDIO_ROUTES.filter((r) => r.slug !== "").map((r) => r.slug);

export function getStudioRouteByTab(tab: TabKey): StudioRouteConfig {
  return ROUTE_BY_TAB.get(tab) ?? STUDIO_ROUTES[0];
}

export function getStudioRouteBySlug(slug: string): StudioRouteConfig | null {
  return ROUTE_BY_SLUG.get(slug.toLowerCase()) ?? null;
}

export function getPathForTab(tab: TabKey): string {
  return getStudioRouteByTab(tab).path;
}

/**
 * Resolve TabKey from browser pathname + search params.
 * Supports canonical paths (/bazi, /ziwei, ...) and legacy query strings (/?tab=bazi, /?tab=hd, etc.).
 */
export function resolveTabFromLocation(pathname: string, search = ""): TabKey | null {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (cleanPath) {
    if (cleanPath === "hd") return "humandesign";
    const bySlug = ROUTE_BY_SLUG.get(cleanPath);
    if (bySlug) return bySlug.tab;
  }

  const params = new URLSearchParams(search);
  const rawTab = (params.get("tab") || "").trim().toLowerCase();
  const oracle = (params.get("oracle") || "").trim().toLowerCase();
  const sub = (params.get("sub") || "").trim().toLowerCase();

  if (rawTab === "hd") return "humandesign";
  if (rawTab === "tarot" && oracle === "runes") return "runes";
  if (rawTab === "tools" && sub === "compat_timing") return "compat";
  if (rawTab === "overview") return "overview";
  if (rawTab) {
    const byQuerySlug = ROUTE_BY_SLUG.get(rawTab);
    if (byQuerySlug) return byQuerySlug.tab;
  }

  return cleanPath === "" ? null : null;
}

/** Generate complete route-specific Next.js Metadata with canonical URL & OpenGraph/Twitter tags */
/** Generate Metadata for the official Brand Landing Page ("/") */
export function buildLandingMetadata(): Metadata {
  const title = "GENSHU · 玄樞｜八字紫微十脈命盤";
  const description = "八字、紫微、西洋星盤、人類圖與塔羅，十套體系用天文實算排盤，古籍翻成生活白話。看懂自己的節奏，何時衝刺、何時留白，日子過得更安心。不用註冊，資料預設留在自己的裝置。";
  return {
    title: { absolute: title },
    description,
    keywords: ["GENSHU", "玄樞", "天賦出廠手冊", "八字排盤", "紫微斗數", "偉特塔羅", "西洋星盤", "人類圖", "十脈交叉驗證"],
    alternates: {
      canonical: "/",
      languages: langAlternates("/"),
    },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: SITE_URL,
      siteName: SITE_BRAND,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export const LANDING_GEO_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "GENSHU · 玄樞與一般免費排盤或 AI 算命網站有什麼不同？",
    a: `GENSHU · 玄樞採確定性天文曆法實算（真太陽時、歷史夏令時間防呆、VSOP87 行星星曆）與 ${KB_MANIFEST.dbFileCount} 座古典原典庫交叉論證，輸入相同生辰 100% 重現一致結果，絕不靠隨機文字生成或誇大危機吸引點擊。`,
  },
  {
    q: "什麼是「東西十脈 6×10 交叉論證」？",
    a: "系統以八字與紫微斗數作為東方主底盤，對照西洋本命星盤、印度吠陀與人類圖等西方主軸，將十套體系映射到性格、事業、財富、情感、健康與流年六大維度，同時呈現高共識亮點與矛盾反證。",
  },
  {
    q: "活盤實驗室如何讓靜態命盤變成個人化動態模型？",
    a: "活盤實驗室以十脈本命盤作底圖，透過 52 題五大人格、榮格認知與決策情境選擇題，加上每日 15 秒體感驗證，動態校準未來 30 天的 3D 節律曲線，並在預測準度記分本中由你親自核對準確率。",
  },
  {
    q: "我的出生年月日時與個人紀錄會被上傳或拿去追蹤廣告嗎？",
    a: "不會。GENSHU · 玄樞採 100% 本機優先與零廣告追蹤架構，所有命造檔案、占卜日誌與活盤打卡預設皆僅儲存在你的個人瀏覽器裝置，無須註冊即可使用，並可隨時匯出 JSON 或一鍵清空。",
  },
  {
    q: "免費入門版與 Pro／Master 訂閱版的主要差異是什麼？",
    a: "免費探索版即可完成真太陽時八字、紫微斗數、西洋星盤、易經、塔羅與活盤基礎體驗；Pro 與 Master 版則解鎖深度多維報告、顧問級 PDF 命書匯出、無上限親友合盤檔案與專業工作台工具。",
  },
];

/** Generate JSON-LD structured data for the official Brand Landing Page ("/") */
export function buildLandingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: SITE_BRAND,
        url: SITE_URL,
        inLanguage: "zh-Hant",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}#landing`,
        url: SITE_URL,
        name: "GENSHU · 玄樞｜你的天賦出廠手冊・東西十脈映照",
        description: `天文實算 × ${KB_MANIFEST.dbFileCount} 座原典庫的東西十脈自我覺察與活盤實驗室平台。`,
        isPartOf: { "@id": `${SITE_URL}#website` },
        inLanguage: "zh-Hant",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}#modules`,
        name: "GENSHU · 玄樞核心功能目錄",
        numberOfItems: STUDIO_ROUTES.length,
        itemListElement: STUDIO_ROUTES.slice(0, 12).map((route, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: route.name,
          url: `${SITE_URL}${route.path}`,
          description: route.description,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}#faq`,
        mainEntity: LANDING_GEO_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildRouteMetadata(tab: TabKey): Metadata {
  const route = getStudioRouteByTab(tab);
  const fullUrl = `${SITE_URL}${route.path}`;
  const fullTitle = `${route.title}｜${SITE_BRAND}`;

  return {
    title: route.title,
    description: route.description,
    keywords: route.keywords,
    alternates: {
      canonical: route.path,
      languages: langAlternates(route.path),
    },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: fullUrl,
      siteName: SITE_BRAND,
      title: fullTitle,
      description: route.description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: route.description,
    },
  };
}

/** Generate Schema.org WebPage + WebApplication + BreadcrumbList + FAQPage JSON-LD for a module route */
export function buildRouteJsonLd(tab: TabKey): Record<string, unknown> {
  const route = getStudioRouteByTab(tab);
  const fullUrl = route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`;
  const guide = getModuleGuide(route.slug);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${fullUrl}#webpage`,
        url: fullUrl,
        name: `${route.title}｜${SITE_BRAND}`,
        description: route.description,
        keywords: route.keywords.join(", "),
        inLanguage: "zh-Hant",
        isPartOf: {
          "@id": `${SITE_URL}#website`,
          "@type": "WebSite",
          name: SITE_BRAND,
          url: SITE_URL,
        },
        mainEntity: { "@id": `${fullUrl}#tool` },
      },
      {
        "@type": "WebApplication",
        "@id": `${fullUrl}#tool`,
        name: `${route.name}｜${SITE_BRAND}`,
        url: fullUrl,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web, iOS, Android (PWA)",
        inLanguage: "zh-Hant",
        description: route.description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "TWD",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_BRAND,
            item: SITE_URL,
          },
          ...(route.path !== "/"
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: route.name,
                  item: fullUrl,
                },
              ]
            : []),
        ],
      },
      ...(guide
        ? [
            {
              "@type": "FAQPage",
              "@id": `${fullUrl}#faq`,
              url: fullUrl,
              inLanguage: "zh-Hant",
              mainEntity: guide.faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  };
}

/** Generate Schema.org AboutPage + DefinedTermSet + BreadcrumbList JSON-LD for "/brand" */
export function buildBrandJsonLd(): Record<string, unknown> {
  const fullUrl = `${SITE_URL}/brand`;
  const taFaqs = BRAND_IDENTITY.taFaqGroups.flatMap((group) =>
    group.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    }))
  );
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${fullUrl}#about`,
        url: fullUrl,
        name: `品牌介紹與常見問答｜${SITE_BRAND}`,
        description: `${BRAND_IDENTITY.brandStory.headline} ${BRAND_IDENTITY.brandStory.subheadline}`,
        inLanguage: "zh-Hant",
        isPartOf: { "@id": `${SITE_URL}#website` },
        audience: BRAND_IDENTITY.taFaqGroups.map((group) => ({
          "@type": "Audience",
          audienceType: group.label,
          description: `${group.painPoint} ${group.howGenshuHelps}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${fullUrl}#faq`,
        inLanguage: "zh-Hant",
        mainEntity: taFaqs,
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${fullUrl}#seven-pillars`,
        name: "GENSHU 玄樞七階哲學（一命二運三風水，四積陰德五讀書，六名七相）",
        inLanguage: "zh-Hant",
        hasDefinedTerm: BRAND_IDENTITY.sevenPillarsOfDestiny.map((s) => ({
          "@type": "DefinedTerm",
          name: `${s.label}（${s.role}）`,
          description: `${s.meaning} GENSHU 對應：${s.genshuMapping}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_BRAND, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "品牌介紹與常見問答", item: fullUrl },
        ],
      },
    ],
  };
}

/** Generate Schema.org FAQPage + ContactPage + BreadcrumbList JSON-LD for "/support" */
export function buildSupportJsonLd(): Record<string, unknown> {
  const fullUrl = `${SITE_URL}/support`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${fullUrl}#support`,
        url: fullUrl,
        name: `客服支援與資料刪除中心｜${SITE_BRAND}`,
        inLanguage: "zh-Hant",
        isPartOf: { "@id": `${SITE_URL}#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${fullUrl}#faq`,
        mainEntity: SUPPORT_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_BRAND, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "客服支援與常見問題", item: fullUrl },
        ],
      },
    ],
  };
}

/** Generate Schema.org HowTo + BreadcrumbList JSON-LD for "/onboarding" */
export function buildOnboardingJsonLd(): Record<string, unknown> {
  const fullUrl = `${SITE_URL}/onboarding`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HowTo",
        "@id": `${fullUrl}#howto`,
        name: "四步開啟你的 GENSHU · 玄樞天賦出廠手冊",
        description: "依序設定出生日期、時刻與經緯真太陽時，即刻產出東西十脈交叉命盤與原廠字卡。",
        inLanguage: "zh-Hant",
        totalTime: "PT1M",
        step: [
          { "@type": "HowToStep", position: 1, name: "設定出生年月日", text: "選擇西曆或農曆出生日期作為天文曆法計算基準。" },
          { "@type": "HowToStep", position: 2, name: "輸入出生時刻與性別", text: "精準定位四柱時柱、紫微命宮與星盤上升點，亦支援未知時辰模式。" },
          { "@type": "HowToStep", position: 3, name: "校準出生地經緯真太陽時", text: "自動換算經度時差與均時差，並套用歷史夏令時間防呆。" },
          { "@type": "HowToStep", position: 4, name: "領取原廠三印與進入工作台", text: "瀏覽專屬天賦字卡，並自由切換二十個東西方功能與活盤實驗室。" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_BRAND, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "四步啟盤儀式", item: fullUrl },
        ],
      },
    ],
  };
}

/** Generate Schema.org WebPage + BreadcrumbList JSON-LD for "/home" */
export function buildHomeJsonLd(): Record<string, unknown> {
  const fullUrl = `${SITE_URL}/home`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${fullUrl}#home`,
        url: fullUrl,
        name: `APP 首頁・今日覺察書房｜${SITE_BRAND}`,
        description: `GENSHU · 玄樞隨身 APP 首頁，彙整今日塔羅、十二時辰吉時、15 秒活盤脈搏與 20 個功能（內建 ${KB_MANIFEST.dbFileCount} 座原典庫）。`,
        inLanguage: "zh-Hant",
        isPartOf: { "@id": `${SITE_URL}#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_BRAND, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "APP 首頁", item: fullUrl },
        ],
      },
    ],
  };
}

/** Deterministic release timestamp shared by sitemap & structured data (SSOT) */
export const SITE_RELEASE_LASTMOD = new Date("2026-12-29T00:00:00.000Z");
/**
 * Content lastmod tiers (SEO batch C): static content keeps the date its
 * content actually last changed, instead of moving with every release.
 * Only module/core pages follow SITE_RELEASE_LASTMOD. Update a tier date
 * only when that content itself is edited.
 * - Tarot cards: tarot DBs (src/lib/data/tarot78DB.ts et al.) last edited 2026-12-21.
 * - Wiki articles: 137 article pages first published 2026-12-23 (batch B).
 * - Legal/support: LEGAL_META.lastUpdated in src/lib/legal.ts (single source).
 */
export const TAROT_CARD_CONTENT_LASTMOD = new Date("2026-12-21T00:00:00.000Z");
export const WIKI_ARTICLE_CONTENT_LASTMOD = new Date("2026-12-23T00:00:00.000Z");
export const LEGAL_CONTENT_LASTMOD = new Date(`${LEGAL_META.lastUpdated}T00:00:00.000Z`);


export interface StandaloneChildAppConfig {
  id: string;
  path: string;
  brandName: string;
  brandNameZh: string;
  title: string;
  description: string;
  keywords: string[];
  priority: number;
  changeFrequency: "daily" | "weekly";
  faqs: ReadonlyArray<{ q: string; a: string }>;
}

/**
 * Single Source of Truth (SSOT) registry for all Standalone Child Apps.
 * Consumed automatically by sitemap.ts, llms.txt, llms-full.txt, and child-app page metadata.
 */
export const STANDALONE_CHILD_APPS: readonly StandaloneChildAppConfig[] = [
  {
    id: "tarot-app",
    path: "/tarot-app",
    brandName: "GENSHU | TAROT",
    brandNameZh: "玄樞塔羅",
    title: "GENSHU | TAROT 玄樞塔羅｜偉特塔羅牌義",
    description:
      "七十八張偉特塔羅完整牌義與正逆位解析，每日靜心抽牌、多種牌陣與實體牌紀錄，附黃金黎明旬度與塔羅學院。安靜地抽一張，聽聽心裡的聲音。占卜日誌留存在本機，安心記錄。",
    keywords: [
      "玄樞塔羅",
      "GENSHU TAROT",
      "偉特塔羅線上占卜",
      "78張塔羅牌義",
      "塔羅牌陣",
      "每日塔羅",
      "黃金黎明旬度",
      "Book T 塔羅",
      "塔羅學院測驗",
      "實體塔羅紀錄",
    ],
    priority: 0.95,
    changeFrequency: "daily",
    faqs: [
      {
        q: "玄樞塔羅（GENSHU | TAROT）與主站 GENSHU · 玄樞有什麼關係？",
        a: "玄樞塔羅是 GENSHU · 玄樞推出的獨立塔羅靜心子應用，專注於 78 張 1909 萊德偉特牌組占卜、牌典百科、學院測驗與占卜日誌，並可透過同一組 Google 帳號與主站同步雲端紀錄與靈獸陪伴。",
      },
      {
        q: "玄樞塔羅支援實體塔羅牌占卜紀錄嗎？",
        a: "支援。除了線上洗牌抽牌，也內建實體塔羅牌面輸入與占卜日誌功能，可記錄自己用實體牌組抽出的正逆位牌陣，並即時檢視元素平衡、陰影提醒與過去同張牌的出現脈絡。",
      },
      {
        q: "78 張塔羅牌典包含哪些深度資料？",
        a: "每張牌皆收錄正逆位關鍵字與解析、愛情與事業指引、是非傾向與時機節奏、每日肯定句與陰影覺察提問、卡巴拉生命之樹路徑對映，以及小阿爾克那 2 至 10 號對應的黃金黎明 36 旬度（Book T）占星系統。",
      },
      {
        q: "玄樞塔羅是否免費？我的占卜日誌會外流嗎？",
        a: "核心每日抽牌、經典牌陣、78 張完整牌典與塔羅學院測驗皆可免費使用。占卜日誌預設 100% 儲存在本機瀏覽器，登入帳號後才會選擇性同步至你的個人雲端保險箱，絕無廣告追蹤。",
      },
    ],
  },
] as const;

export function getStandaloneChildApp(id: string): StandaloneChildAppConfig {
  return STANDALONE_CHILD_APPS.find((app) => app.id === id) ?? STANDALONE_CHILD_APPS[0];
}

/** Generate Schema.org WebApplication + FAQPage + BreadcrumbList JSON-LD for "/tarot-app" */
export function buildTarotAppJsonLd(): Record<string, unknown> {
  const app = getStandaloneChildApp("tarot-app");
  const fullUrl = `${SITE_URL}${app.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${fullUrl}#app`,
        name: `${app.brandName} · ${app.brandNameZh}`,
        url: fullUrl,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web, iOS, Android (PWA)",
        inLanguage: "zh-Hant",
        description: app.description,
        isPartOf: {
          "@id": `${SITE_URL}#website`,
          "@type": "WebSite",
          name: SITE_BRAND,
          url: SITE_URL,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "TWD",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${fullUrl}#faq`,
        mainEntity: app.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_BRAND, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `${app.brandName} ${app.brandNameZh}`, item: fullUrl },
        ],
      },
    ],
  };
}

export interface TarotCardJsonLdInput {
  card: {
    id: string;
    name: string;
    nameEn: string;
    suit: string;
    suitLabel: string;
    element: string;
    astro: string;
    uprightKeywords: string[];
    reversedKeywords: string[];
    uprightMeaning: string;
    reversedMeaning: string;
    loveAdvice: string;
    careerWealthAdvice: string;
  };
  yesNoLabel?: string;
  yesNoReversedLabel?: string;
  timing?: string;
  shadowPitfall?: string;
  affirmation?: string;
  decanTitle?: string;
}

/** Generate Schema.org Article + DefinedTerm + FAQPage + BreadcrumbList JSON-LD for "/tarot-app/cards/[cardId]" */
export function buildTarotCardJsonLd(input: TarotCardJsonLdInput): Record<string, unknown> {
  const { card, yesNoLabel, yesNoReversedLabel, timing, shadowPitfall, affirmation, decanTitle } = input;
  const cardUrl = `${SITE_URL}/tarot-app/cards/${card.id}`;
  const tarotAppUrl = `${SITE_URL}/tarot-app`;

  const faqs: Array<{ q: string; a: string }> = [
    {
      q: `${card.name}（${card.nameEn}）正位與逆位代表什麼意思？`,
      a: `正位核心關鍵字為「${card.uprightKeywords.join("、")}」：${card.uprightMeaning} 逆位核心關鍵字為「${card.reversedKeywords.join("、")}」：${card.reversedMeaning}`,
    },
    {
      q: `抽到${card.name}在愛情與事業上該怎麼解讀？`,
      a: `感情方面：${card.loveAdvice} 事業與行動方面：${card.careerWealthAdvice}`,
    },
  ];

  if (yesNoLabel) {
    faqs.push({
      q: `${card.name}在是非占卜（Yes/No）中代表是還是否？`,
      a: `正位傾向「${yesNoLabel}」${yesNoReversedLabel ? `，逆位傾向「${yesNoReversedLabel}」` : ""}。${timing ? `時機與節奏參考：${timing}。` : ""}${shadowPitfall ? `需留意的盲點：${shadowPitfall}` : ""}`,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${cardUrl}#article`,
        headline: `${card.name}（${card.nameEn}）完整塔羅牌義・正逆位、愛情事業與實踐覺察`,
        description: `${card.name}（${card.suitLabel} · ${card.element}元素 · ${card.astro}）正逆位解析、愛情事業與實踐指引。${decanTitle ? `黃金黎明旬度：${decanTitle}。` : ""}`,
        inLanguage: "zh-Hant",
        datePublished: TAROT_CARD_CONTENT_LASTMOD.toISOString(),
        dateModified: TAROT_CARD_CONTENT_LASTMOD.toISOString(),
        mainEntityOfPage: cardUrl,
        author: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: SITE_BRAND, url: SITE_URL },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: SITE_BRAND, url: SITE_URL },
      },
      {
        "@type": "DefinedTerm",
        "@id": `${cardUrl}#term`,
        name: `${card.name} (${card.nameEn})`,
        description: `${card.uprightMeaning}${affirmation ? ` 今日肯定句：${affirmation}` : ""}`,
        inDefinedTermSet: `${tarotAppUrl}#deck-78`,
      },
      {
        "@type": "FAQPage",
        "@id": `${cardUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_BRAND, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "GENSHU | TAROT 玄樞塔羅", item: tarotAppUrl },
          { "@type": "ListItem", position: 3, name: `${card.name}（${card.nameEn}）`, item: cardUrl },
        ],
      },
    ],
  };
}


export function buildTrustMetadata(): Metadata {
  const route = CORE_PUBLIC_ROUTES[3];
  return {
    title: route.title,
    description: route.description,
    keywords: ["GENSHU", "玄樞", "信任與方法", "排盤驗證", "資料隱私", "命理方法"],
    alternates: { canonical: route.path, languages: langAlternates(route.path) },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: `${SITE_URL}${route.path}`,
      siteName: SITE_BRAND,
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
    },
    twitter: { card: "summary_large_image", title: `${route.name}｜${SITE_BRAND}`, description: route.description },
  };
}

export function buildTrustJsonLd() {
  const url = `${SITE_URL}/trust`;
  const faq = [
    ["GENSHU 的盤是 AI 編的嗎？", "不是。盤由確定性引擎計算，逾百座典籍資料庫與六套自動測試在每次改版重跑驗證；AI 只整理結果，不編干支。"],
    ["東西方說法不一樣怎麼辦？", "並列標明來源，不硬湊成一句。十個系統交叉只亮訊號，不重複計票，由你對照自己的日子判斷。"],
    ["我的生日資料去哪了？", "預設留在你的裝置上計算，不用註冊就能排；登入同步才上雲，隨時一鍵刪除。不賣資料，零廣告追蹤。"],
    ["GENSHU 不做什麼？", "不預測疾病、災難、別人的心思，不保證改運賺錢，也不是醫療、諮商、投資或法律建議。"],
  ] as const;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "信任與方法｜GENSHU · 玄樞",
        description: CORE_PUBLIC_ROUTES[3].description,
        inLanguage: "zh-Hant-TW",
        isPartOf: { "@id": `${SITE_URL}#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GENSHU", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "信任與方法", item: url },
        ],
      },
    ],
  };
}

export function buildNightMetadata(): Metadata {
  const route = CORE_PUBLIC_ROUTES[4];
  return {
    title: route.title,
    description: route.description,
    keywords: ["GENSHU", "玄樞", "夜間營業", "情境命理", "八字判語", "紫微斗數", "西洋占星", "睡不著"],
    alternates: { canonical: route.path, languages: langAlternates(route.path) },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: `${SITE_URL}${route.path}`,
      siteName: SITE_BRAND,
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
      images: [{ url: "/night/cover-m.webp", alt: "夜間營業・雨夜三扇門" }],
    },
    twitter: { card: "summary_large_image", title: `${route.name}｜${SITE_BRAND}`, description: route.description, images: ["/night/cover-m.webp"] },
  };
}

export function buildNightJsonLd() {
  const url = `${SITE_URL}/night`;
  const faq = [
    ["《夜間營業》怎麼玩？", "一晚選一件煩惱、只走一扇門（深夜食堂八字、夜行列車紫微、屋頂溫室占星），五幕對話後登記生辰，判語由真盤面計算，免費完整交付。"],
    ["判語是 AI 編的嗎？", "不是。盤由 GENSHU 確定性引擎在你的裝置上計算，判語只整理真盤面欄位與你今晚的選擇，並標明流派來源。"],
    ["生辰資料去哪了？", "只在這台裝置上計算，不送出、不儲存、不給第三方，不用註冊。"],
    ["完整八章報告怎麼買？", "今晚完整八章報告目前免費完整開放；生辰只留在你的裝置上計算，不收款、不訂閱。未來若收費，會在購買前清楚揭露。"],
  ] as const;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "夜間營業・情境世界｜GENSHU · 玄樞",
        description: CORE_PUBLIC_ROUTES[4].description,
        inLanguage: "zh-Hant-TW",
        isPartOf: { "@id": `${SITE_URL}#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GENSHU", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "夜間營業・情境世界", item: url },
        ],
      },
    ],
  };
}

export function buildDreamMetadata(): Metadata {
  const route = CORE_PUBLIC_ROUTES[5];
  return {
    title: route.title,
    description: route.description,
    keywords: [
      "夢境海關",
      "第十三號枕頭入境處",
      "奇幻命盤",
      "心理測驗",
      "八字",
      "塔羅",
      "西洋占星",
      "易經六十四卦",
      "盧恩符文",
      "GENSHU",
      "玄樞",
    ],
    alternates: { canonical: route.path, languages: langAlternates(route.path) },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      url: `${SITE_URL}${route.path}`,
      siteName: SITE_BRAND,
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
      images: [{ url: "/dream/cover-m.webp", alt: "夢境海關・雲端入境大廳" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${route.name}｜${SITE_BRAND}`,
      description: route.description,
      images: ["/dream/cover-m.webp"],
    },
  };
}

export function buildDreamJsonLd() {
  const url = `${SITE_URL}/dream`;
  const faq = [
    [
      "《夢境海關》怎麼玩？",
      "先申報一樣白天偷偷帶進潛意識的「違禁品」，選一座通關窗口（失物招領處八字、記憶 X 光機占星×塔羅、平行宇宙轉機櫃檯易經×盧恩），完成五幕奇幻對話後遞上生辰護照，就能蓋章領取八章通關報告。",
    ],
    [
      "報告內容是 AI 編的嗎？",
      "不是。五座命理引擎（八字、西洋占星、偉特塔羅、易經六十四卦與古弗薩克盧恩）都在你的裝置本機即時運算，零外部 LLM、零亂數，所有欄位可追溯。",
    ],
    [
      "生辰資料會上傳伺服器嗎？",
      "不會。生辰只在你的瀏覽器本機計算並可選同步本機命盤，護照印章與想看清單也僅儲存在瀏覽器 localStorage。",
    ],
    [
      "八章通關報告怎麼收費？",
      "目前免費完整開放啟封，不收款、不訂閱，完成後還能下載登機證／X 光清單／平行宇宙三款 PNG 分享圖卡。",
    ],
  ] as const;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "夢境海關・第十三號枕頭入境處｜GENSHU · 玄樞",
        description: CORE_PUBLIC_ROUTES[5].description,
        inLanguage: "zh-Hant-TW",
        isPartOf: { "@id": `${SITE_URL}#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GENSHU", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "夢境海關・第十三號枕頭入境處", item: url },
        ],
      },
    ],
  };
}
