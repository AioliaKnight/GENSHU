import type { Metadata } from "next";
import type { TabKey } from "./types";
import { KB_MANIFEST } from "./data/kbManifest.generated";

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
      `結合天文曆法實算與 ${KB_MANIFEST.dbFileCount} 座古典與實戰原典庫的天賦出廠手冊：整合真太陽時子平八字、紫微斗數、易經梅花、NASA 西洋星盤、人類圖與 78 張偉特塔羅，透過東西十脈交叉論證提升自我覺察。`,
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
    name: "計算命理・貝氏活盤",
    title: "計算命理 × 現代心理學・貝氏活盤實驗室與 6D 行為向量校準",
    description:
      "結合東西十脈先天先驗與大五人格（OCEAN）現代心理計量，透過共軛貝氏更新、人生里程碑共振日誌與反事實決策沙盤，建立隨你演化的個人活盤。",
    keywords: ["計算命理", "貝氏活盤", "大五人格校準", "十脈行為向量", "反事實決策沙盤", "天機玄樞"],
    priority: 0.93,
    changeFrequency: "weekly",
  },
  {
    tab: "bazi",
    slug: "bazi",
    path: "/bazi",
    name: "子平八字排盤",
    title: "真太陽時子平八字排盤・56 神煞全覽・窮通寶鑑與滴天髓",
    description:
      "採用天文真太陽時與精準節氣交節排盤，涵蓋四柱十神、四參合喜用、56 顆古典神煞落位矩陣、流年動態引動、窮通寶鑑調候、滴天髓與三命通會原典實證。",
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
    title: "NASA VSOP87 西洋本命星盤・即時行運過境與七政四餘",
    description:
      "以 NASA VSOP87 高精度星曆計算十大行星落座宮位、古典廟旺落陷、希臘 48 幸運點、即時八星逆行雷達與個人流年法達星限。",
    keywords: ["西洋星盤", "本命盤", "NASA星曆", "水星逆行", "古典占星", "行運過境"],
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
    title: "百年人生運勢 K 線圖・大運流年能量起伏與轉折年份",
    description:
      "以金融級 K 線視覺化呈現 100 年大運與流年綜合能量走勢，標記關鍵紅利期、築底盤整期與十年大運交接轉折點。",
    keywords: ["人生運勢K線", "大運流年圖表", "百年運勢走勢", "八字大運分析"],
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
      "採用正統康熙字典筆畫實查天人格地外總五格、81 靈動數理、三才配置、十二生肖喜忌字根與八字五行補益，支援多組候選名字綜合評比。",
    keywords: ["姓名學", "康熙筆畫", "五格三才", "新生兒取名", "八字命名", "生肖姓名學"],
    priority: 0.92,
    changeFrequency: "weekly",
  },
  {
    tab: "face",
    slug: "face",
    path: "/face",
    name: "面相觀氣工坊",
    title: "麻衣神相十二宮・本機零上傳三停量測與《冰鑑》七相工坊",
    description:
      "結合 MediaPipe 478 點 3D 神經網格與 CIELAB 氣色光譜演算法，100% 本機零上傳全自動解析三停比例、五官幾何與當下神氣，並對齊本命八字喜用五行輸出白話養氣建議。",
    keywords: ["面相學", "麻衣神相", "面相十二宮", "三停五眼", "冰鑑", "七相觀氣"],
    priority: 0.88,
    changeFrequency: "weekly",
  },
] as const;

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
  const description = `結合天文曆法實算與 ${KB_MANIFEST.dbFileCount} 座古典與實戰原典庫的天賦出廠手冊：整合真太陽時子平八字、紫微斗數、易經梅花、NASA 西洋星盤、人類圖與 78 張偉特塔羅，零 AI 幻覺確定性十脈映照。`;
  return {
    title: { absolute: title },
    description,
    keywords: ["GENSHU", "玄樞", "天賦出廠手冊", "八字排盤", "紫微斗數", "偉特塔羅", "西洋星盤", "人類圖", "十脈交叉驗證"],
    alternates: { canonical: "/" },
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
        isPartOf: { "@id": `${SITE_URL}#website` },
        inLanguage: "zh-Hant",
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

/** Generate Schema.org WebPage + BreadcrumbList JSON-LD for a module route */
export function buildRouteJsonLd(tab: TabKey): Record<string, unknown> {
  const route = getStudioRouteByTab(tab);
  const fullUrl = route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${fullUrl}#webpage`,
        url: fullUrl,
        name: `${route.title}｜${SITE_BRAND}`,
        description: route.description,
        inLanguage: "zh-Hant",
        isPartOf: {
          "@id": `${SITE_URL}#website`,
          "@type": "WebSite",
          name: SITE_BRAND,
          url: SITE_URL,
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
    ],
  };
}
