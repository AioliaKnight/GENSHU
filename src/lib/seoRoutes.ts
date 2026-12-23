import type { Metadata } from "next";
import type { TabKey } from "./types";
import { BRAND_IDENTITY } from "./brand";
import { KB_MANIFEST } from "./data/kbManifest.generated";
import { SUPPORT_FAQS } from "./legal";
import { getModuleGuide } from "./moduleGuides";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.genshu.app";
export const SITE_BRAND = "GENSHU · 玄樞";

export interface StudioRouteConfig {
  tab: TabKey;
  /** URL slug without leading slash; empty string for root "/" */
  slug: string;
  /** Canonical path starting with "/" */
  path: string;
  /** Breadcrumb & short display name */
  name: string;
  /** Page title (combined with layout.tsx template "%s｜GENSHU · 玄樞") */
  title: string;
  /** Meta description tailored for search snippets (80–145 chars) */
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
    title: "原廠總論・十脈交叉命盤總覽",
    description:
      `結合天文曆法實算與 ${KB_MANIFEST.dbFileCount} 座古典與實戰原典庫的天賦出廠手冊：整合真太陽時子平八字、紫微斗數、易經梅花、高精度天文星曆西洋星盤、人類圖與 78 張偉特塔羅，透過東西十脈交叉論證提升自我覺察。`,
    keywords: ["GENSHU", "玄樞", "天機玄樞", "八字排盤", "紫微斗數", "西洋星盤", "人類圖", "十脈交叉驗證"],
    priority: 0.96,
    changeFrequency: "daily",
  },
  {
    tab: "cross",
    slug: "cross",
    path: "/cross",
    name: "十脈交叉論證",
    title: "東西十脈 6×10 交叉論證矩陣・共通與矛盾反證",
    description:
      "將八字、紫微斗數、西洋占星、印度吠陀、人類圖與靈數並置比對，以 6×10 加權矩陣標出十脈共識亮點與張力反證，一眼看懂人生核心底牌。",
    keywords: ["十脈交叉驗證", "東西命理比對", "八字紫微合參", "命理科學論證", "天機玄樞"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "personal",
    slug: "personal",
    path: "/personal",
    name: "個人原廠剖析",
    title: "個人原廠深度剖析・六大主題與年度十二月行動指南",
    description:
      "彙整性格底色、事業定位、財富節奏、情感關係、健康平衡與心靈成長六大專卷，並提供未來 12 個月紅綠燈行動指南與高勝率節奏建議。",
    keywords: ["個人命盤剖析", "年度運勢指南", "流月分析", "職涯天賦分析", "人類原廠說明書"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "living-chart",
    slug: "living-chart",
    path: "/living-chart",
    name: "活盤實驗室",
    title: "活盤實驗室・30 天 3D 運勢預測 × 40 題心理測驗動態校準",
    description:
      "從靜態命盤升級為個人動態活盤：整合十脈本命底圖、40 題五大人格與榮格認知情境測驗、每日 15 秒體感驗證與 30 天 3D 預測曲線，建立越用越貼近真實生活的個人節律模型。",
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
    title: "真太陽時子平八字排盤・56 神煞全覽・窮通寶鑑與滴天髓",
    description:
      "採用天文真太陽時與精準節氣交節排盤，涵蓋四柱十神、五步調候通關喜用仲裁、大運流年流月三級聯動、56 顆古典神煞落位矩陣、窮通寶鑑、滴天髓與三命通會原典實證。",
    keywords: ["八字排盤", "真太陽時八字", "八字神煞", "窮通寶鑑", "滴天髓", "三命通會", "喜用神"],
    priority: 0.95,
    changeFrequency: "weekly",
  },
  {
    tab: "ziwei",
    slug: "ziwei",
    path: "/ziwei",
    name: "紫微斗數命盤",
    title: "紫微斗數十二宮排盤・北派 48 飛星四化與 36 古賦實盤",
    description:
      "完整十二宮三方四正排盤、本命大限流年三代疊宮、北派飛星 48 條四化互飛原典，與骨髓賦、太微賦等 36 條古典格局即時驗證。",
    keywords: ["紫微斗數", "紫微排盤", "飛星四化", "三代疊宮", "骨髓賦", "紫微格局"],
    priority: 0.95,
    changeFrequency: "weekly",
  },
  {
    tab: "iching",
    slug: "iching",
    path: "/iching",
    name: "易經八卦・梅花易數",
    title: "周易 64 卦十翼原典與梅花易數體用起卦工坊",
    description:
      "收錄周易 64 卦完整卦辭、彖傳、象傳、雜卦傳與本互變綜四象推演，結合宋代邵雍梅花易數時間、報數、文字與物象起卦與體用生剋動效推演。",
    keywords: ["易經64卦", "梅花易數", "線上起卦", "周易十翼", "體用生剋", "八卦查詢"],
    priority: 0.94,
    changeFrequency: "weekly",
  },
  {
    tab: "natal",
    slug: "natal",
    path: "/natal",
    name: "西洋本命星盤",
    title: "VSOP87 天文星曆西洋本命星盤・即時行運過境與七政四餘",
    description:
      "以 VSOP87 高精度天文星曆計算十大行星落座宮位、古典廟旺落陷、希臘 48 幸運點、即時八星逆行雷達與個人流年法達星限。",
    keywords: ["西洋星盤", "本命盤", "天文星曆", "水星逆行", "古典占星", "行運過境"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "humandesign",
    slug: "humandesign",
    path: "/humandesign",
    name: "人類圖・基因天命",
    title: "人類圖 BodyGraph 排盤・64 閘門通道與基因天命",
    description:
      "精準計算設計與個性雙層太陽度數，完整呈現九大能量中心、類型策略、內在權威、人生角色、四箭頭變數與 64 基因天命陰影天賦轉換。",
    keywords: ["人類圖", "人類圖排盤", "BodyGraph", "基因天命", "內在權威", "人類圖通道"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "kabbalah",
    slug: "kabbalah",
    path: "/kabbalah",
    name: "卡巴拉生命之樹",
    title: "3D 卡巴拉生命之樹・10 質點 22 路徑與本命星盤對映",
    description:
      "互動式 3D 與平面卡巴拉生命之樹，整合 10 質點、22 條希伯來字母路徑、塔羅大牌橋接、拉丁 Gematria 靈數與個人本命行星能量映射。",
    keywords: ["卡巴拉生命之樹", "卡巴拉", "生命之樹32路徑", "希伯來字母", "塔羅卡巴拉"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
  {
    tab: "tarot",
    slug: "tarot",
    path: "/tarot",
    name: "偉特塔羅占卜",
    title: "78 張 1910 偉特塔羅線上抽牌・實圖三軸牌面互動與榮格解析",
    description:
      "採用 1910 萊德偉特原典 78 張完整牌組，支援多款經典牌陣、實體牌輸入、三軸實圖視覺互動、古典四階強弱尊貴度與八字喜用元素聯動解讀。",
    keywords: ["偉特塔羅", "線上塔羅占卜", "78張塔羅牌", "塔羅牌陣", "塔羅牌義", "榮格塔羅"],
    priority: 0.94,
    changeFrequency: "weekly",
  },
  {
    tab: "runes",
    slug: "runes",
    path: "/runes",
    name: "北歐盧恩符文",
    title: "北歐古盧恩 24 符文線上占卜・正逆位原典與神話意象",
    description:
      "嚴格遵循歷史古盧恩 Elder Futhark 24 符文（15 可逆、9 對稱，絕不混入現代空白符），提供單符、三符與十字牌陣抽取與古典詩篇深度解讀。",
    keywords: ["盧恩符文", "北歐符文占卜", "Elder Futhark", "24盧恩", "盧恩正逆位"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
  {
    tab: "liuyao",
    slug: "liuyao",
    path: "/liuyao",
    name: "京房六爻納甲",
    title: "京房六爻納甲排卦・增刪卜易用神旺衰與動變解析",
    description:
      "支援時間起卦、銅錢手搖與報數起卦，自動裝配六親六神、世應、旬空、月建日辰生剋與《增刪卜易》原典動變推斷。",
    keywords: ["六爻排盤", "京房六爻", "納甲排卦", "增刪卜易", "文王卦", "線上起卦"],
    priority: 0.90,
    changeFrequency: "weekly",
  },
  {
    tab: "kline",
    slug: "kline",
    path: "/kline",
    name: "人生運勢 K 線",
    title: "45 年人生運勢 K 線圖・大運流年能量起伏與轉折年份",
    description:
      "以金融級 OHLC K 線視覺化呈現 45 年大運與流年綜合能量走勢，標記關鍵紅利期、築底盤整期與十年大運交接轉折點。",
    keywords: ["人生運勢K線", "大運流年圖表", "45年運勢走勢", "八字大運分析"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
  {
    tab: "timing",
    slug: "timing",
    path: "/timing",
    name: "專屬擇吉日曆",
    title: "八字喜用專屬擇吉日曆・未來 7–14 日黃金行動吉日與吉時",
    description:
      "依據你的個人八字喜用五行與忌神，篩選未來 7 至 14 天最適合簽約、開業、談判、求職與重要決策的個人化吉日與時辰。",
    keywords: ["個人擇吉", "八字擇日", "黃曆吉時", "簽約吉日", "開業擇日"],
    priority: 0.90,
    changeFrequency: "weekly",
  },
  {
    tab: "compat",
    slug: "compat",
    path: "/compat",
    name: "雙人合盤工坊",
    title: "雙人三體系合盤分析・感情伴侶與商業合夥五行互補評測",
    description:
      "結合子平八字日柱合沖、紫微命宮夫妻官祿飛化與西洋星盤比較盤，區分感情、商業合夥與綜合三種視角，給出誠實的互補與磨合指南。",
    keywords: ["雙人合盤", "八字合婚", "情侶合盤", "商業合夥合盤", "星盤合盤"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "tools",
    slug: "tools",
    path: "/tools",
    name: "奇門・六壬・玄空羅盤",
    title: "奇門遁甲 81 格・大六壬指南與九運玄空飛星羅盤",
    description:
      "整合拆補轉盤奇門遁甲九宮 81 格、大六壬三傳四課十二將，與九運玄空飛星 24 山雙星斷訣互動羅盤，提供居家與辦公方位布局參考。",
    keywords: ["奇門遁甲", "大六壬", "玄空飛星", "九運風水", "線上羅盤", "居家風水布局"],
    priority: 0.90,
    changeFrequency: "weekly",
  },
  {
    tab: "crystal",
    slug: "crystal",
    path: "/crystal",
    name: "開運水晶工坊",
    title: "八字五行喜用開運水晶手串訂製・15 種天然礦石能量配比",
    description:
      "根據你的八字喜用五行與當前流年需求，精準匹配 15 種天然礦石能量屬性、珠徑比例與左右手佩戴建議，產出專屬水晶配飾規格卡。",
    keywords: ["五行水晶", "八字開運水晶", "天然水晶手串", "喜用神水晶推薦"],
    priority: 0.86,
    changeFrequency: "weekly",
  },
  {
    tab: "bindrune",
    slug: "bindrune",
    path: "/bindrune",
    name: "合成符文工坊",
    title: "北歐專屬合成符文 Bindrune 工坊・個人能量印記生成",
    description:
      "依個人意圖與命盤五行能量挑選 2 至 4 枚古盧恩符文，即時合成專屬 Bindrune 幾何護符並附贈傳統詮釋與下載圖卡。",
    keywords: ["Bindrune", "合成符文", "北歐護符", "盧恩符文設計"],
    priority: 0.84,
    changeFrequency: "weekly",
  },
  {
    tab: "naming",
    slug: "naming",
    path: "/naming",
    name: "康熙命名工坊",
    title: "康熙筆畫五格三才姓名學・新生兒八字取名與候選名評比",
    description:
      "採用正統康熙字典 13,073 正字筆畫與 13,040 聲調實查天人格地外總五格、81 靈動數理、125 組三才配置、十二生肖喜忌字根與八字五行補益，支援多組候選名字與商號評比。",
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
    title: "方案與定價・免費探索版／深度探索版 Pro／專業顧問版 Master",
    description:
      "GENSHU 玄樞三方案完整對照：免費探索版、深度探索版 Pro 與專業顧問版 Master 的月繳、年繳與權益，以定價常數為唯一真相來源。",
    priority: 0.82,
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
      languages: { "zh-Hant": route.path, "zh-TW": route.path, "x-default": route.path },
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
  const title = "GENSHU · 玄樞｜你的天賦出廠手冊・天文實算 × 東西十脈自我覺察平台";
  const description = `結合天文曆法實算與 ${KB_MANIFEST.dbFileCount} 座古典與實戰原典庫的天賦出廠手冊：整合真太陽時子平八字、紫微斗數、易經梅花、高精度天文星曆西洋星盤、人類圖與 78 張偉特塔羅，確定性十脈映照。`;
  return {
    title: { absolute: title },
    description,
    keywords: ["GENSHU", "玄樞", "天賦出廠手冊", "八字排盤", "紫微斗數", "偉特塔羅", "西洋星盤", "人類圖", "十脈交叉驗證"],
    alternates: {
      canonical: "/",
      languages: {
        "zh-Hant": "/",
        "zh-TW": "/",
        "x-default": "/",
      },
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
    a: "活盤實驗室以十脈本命盤作底圖，透過 40 題五大人格、榮格認知與決策情境選擇題，加上每日 15 秒體感驗證，動態校準未來 30 天的 3D 節律曲線，並在預測準度記分本中由你親自核對準確率。",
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
      languages: {
        "zh-Hant": route.path,
        "zh-TW": route.path,
        "x-default": route.path,
      },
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
export const SITE_RELEASE_LASTMOD = new Date("2026-12-23T00:00:00.000Z");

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
    title: "GENSHU | TAROT 玄樞塔羅｜78 張 1909 偉特塔羅占卜、牌典百科、黃金黎明旬度與塔羅學院",
    description:
      "獨立靜心塔羅 PWA：完整 78 張 1909 萊德偉特牌面與正逆位牌義、10 款經典牌陣、實體牌紀錄、每日靜心抽牌、36 旬度黃金黎明 Book T 系統與 132 題互動學院測驗。",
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
        dateModified: SITE_RELEASE_LASTMOD.toISOString(),
        mainEntityOfPage: cardUrl,
        author: { "@type": "Organization", name: SITE_BRAND, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_BRAND, url: SITE_URL },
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
