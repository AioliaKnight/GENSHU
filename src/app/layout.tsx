import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter, Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import { Toaster } from "sonner";
import { AppMotionProvider } from "@/components/common/MotionPrimitives";
import { MobileSplashLoader } from "@/components/common/MobileSplashLoader";
import { GenshuInkDefs } from "@/components/common/GenshuSeal";
import { PwaServiceWorkerRegistrar } from "@/components/layout/PwaServiceWorkerRegistrar";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { langAlternates } from "@/lib/seoRoutes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-latin-serif",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-latin-display",
  display: "swap",
});

const notoSansTc = Noto_Sans_TC({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-tc",
  display: "swap",
  preload: false,
});

const notoSerifTc = Noto_Serif_TC({
  weight: ["500", "600", "700", "900"],
  variable: "--font-noto-serif-tc",
  display: "swap",
  preload: false,
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.genshu.app";
const SITE_TITLE = "GENSHU · 玄樞｜看懂自己的命盤";
const SITE_DESCRIPTION = "八字、紫微、西洋星盤、人類圖與塔羅，十套體系用天文實算排盤，古籍翻成生活白話。看懂自己的節奏，何時衝刺、何時留白，日子過得更安心。不用註冊，資料預設留在自己的裝置。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s｜GENSHU · 玄樞",
  },
  description: SITE_DESCRIPTION,
  applicationName: "GENSHU · 玄樞",
  keywords: [
    "八字排盤",
    "紫微斗數",
    "真太陽時",
    "康熙五格姓名學",
    "西洋星盤",
    "人類圖",
    "基因天命",
    "偉特塔羅",
    "塔羅牌面互動",
    "卡巴拉生命之樹",
    "奇門遁甲",
    "大六壬",
    "京房六爻",
    "梅花易數",
    "玄空飛星",
    "印度占星",
    "北歐盧恩符文",
    "命理師工具",
    "十脈交叉驗證",
    "活盤實驗室",
    "30天運勢預測",
    "心理測驗命盤校準",
    "GENSHU",
    "玄樞",
    "天機玄樞",
  ],
  category: "lifestyle",
  authors: [{ name: "GENSHU · 玄樞", url: SITE_URL }],
  creator: "GENSHU · 玄樞",
  publisher: "GENSHU · 玄樞",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: langAlternates("/"),
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: SITE_URL,
    siteName: "GENSHU · 玄樞",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "GENSHU 玄樞",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e3dcd0" },
    { media: "(prefers-color-scheme: dark)", color: "#11100e" },
  ],
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}#organization`,
      name: "GENSHU · 玄樞",
      alternateName: ["GENSHU", "玄樞", "天機玄樞"],
      url: SITE_URL,
      sameAs: ["https://github.com/AioliaKnight/GENSHU"],
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "support@genshu.app",
          availableLanguage: ["zh-Hant", "en"],
        },
      ],
      knowsAbout: [
        "子平八字真太陽時排盤",
        "紫微斗數北派飛星四化",
        "周易六十四卦與梅花易數",
        "西洋占星 VSOP87 天文星曆",
        "人類圖 BodyGraph 與基因天命",
        "1910 偉特塔羅與卡巴拉生命之樹",
        "活盤實驗室動態心理校準與 30 天節律預測",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      name: "GENSHU · 玄樞",
      alternateName: "GENSHU",
      url: SITE_URL,
      inLanguage: "zh-Hant",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}#app`,
      name: "GENSHU · 玄樞",
      alternateName: "GENSHU",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web, iOS, Android (PWA)",
      softwareVersion: "12.104",
      inLanguage: "zh-Hant",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}#organization` },
      offers: [
        {
          "@type": "Offer",
          name: "探索入門版",
          price: "0",
          priceCurrency: "TWD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "深度覺察版 Pro",
          price: "299",
          priceCurrency: "TWD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "顧問旗艦版 Master",
          price: "699",
          priceCurrency: "TWD",
          availability: "https://schema.org/InStock",
        },
      ],
      featureList: [
        "東西十脈 6×10 加權交叉驗證與邏輯反證",
        "活盤實驗室：30 日 3D 預測曲線、52 題心理量表校準與預測準度記分本",
        "真太陽時子平八字（窮通寶鑑・滴天髓・三命通會・56 神煞）",
        "紫微斗數三代疊宮、北派 48 飛星四化與 36 條古賦原典",
        "VSOP87 高精度天文星曆西洋本命星盤與即時行運過境",
        "78 張 1910 偉特塔羅原典・實圖三軸牌面互動・3D 卡巴拉生命之樹",
        "京房六爻・梅花易數・大六壬指南・奇門遁甲 81 格・玄空飛星羅盤",
        "100% 本機優先隱私架構與白話探索／專業命理師雙模式",
      ],
    },
  ],
};

const PWA_BOOT_GUARD = `(function(){try{var K="mingli_pwa_heal_at";function heal(){try{var last=Number(sessionStorage.getItem(K)||"0");if(Date.now()-last<15000)return;sessionStorage.setItem(K,String(Date.now()));}catch(e){}var p=[];if(typeof caches!=="undefined"){p.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).catch(function(){}));}if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistrations){p.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update().catch(function(){});}));}).catch(function(){}));}Promise.all(p).finally(function(){try{var u=new URL(location.href);u.searchParams.set("_r",String(Date.now()));location.replace(u.toString());}catch(e){location.reload();}});}window.addEventListener("error",function(ev){var t=ev&&ev.target;var src=t&&(t.src||t.href)||"";if(src&&src.indexOf("/_next/static/")!==-1){heal();return;}var m=ev&&ev.message||"";if(/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(m)){heal();}},true);window.addEventListener("unhandledrejection",function(ev){var r=ev&&ev.reason;var m=typeof r==="string"?r:(r&&r.message||"");if(/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(m)){heal();}});if("serviceWorker"in navigator){navigator.serviceWorker.addEventListener("message",function(ev){if(ev&&ev.data&&ev.data.type==="CHUNK_STALE"){heal();}});window.addEventListener("pageshow",function(ev){if(ev&&ev.persisted&&navigator.serviceWorker.getRegistrations){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.update().catch(function(){});});}).catch(function(){});}});}}catch(e){}})();`;

const ANTI_COPY_GUARD = `(function(){try{function isEditable(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName;if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||el.isContentEditable)return true;return Boolean(el.closest&&el.closest("input,textarea,select,[contenteditable='true'],[contenteditable='']"));}["contextmenu","copy","cut","selectstart","dragstart"].forEach(function(evt){document.addEventListener(evt,function(e){if(isEditable(e.target))return;e.preventDefault();},true);});document.addEventListener("keydown",function(e){if(isEditable(e.target))return;var k=(e.key||"").toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="c"||k==="a"||k==="x"||k==="u"||k==="s")){e.preventDefault();}},true);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" suppressHydrationWarning className={`${inter.variable} ${cormorant.variable} ${cinzel.variable} ${notoSansTc.variable} ${notoSerifTc.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" title="GENSHU · 玄樞 LLMs.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="GENSHU · 玄樞 LLMs-Full.txt" href="/llms-full.txt" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var r=localStorage.getItem("mingli_theme_v1")||localStorage.getItem("genshu_theme_mode")||"";var v=r.replace(/^"+|"+$/g,"").trim().toLowerCase();if(v==="ink"||v==="dark")document.documentElement.classList.add("theme-ink");}catch(e){}})();` }} />
        <script dangerouslySetInnerHTML={{ __html: PWA_BOOT_GUARD }} />
        <script dangerouslySetInnerHTML={{ __html: ANTI_COPY_GUARD }} />
      </head>
      <body className="antialiased min-h-[100svh] select-none">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium focus:bg-[var(--btn-primary-bg)] focus:text-[var(--btn-primary-text)]"
        >
          跳至主要內容
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <AppMotionProvider>
          <PwaServiceWorkerRegistrar />
          <GenshuInkDefs />
          <MobileSplashLoader />
          {children}
        </AppMotionProvider>
        <Toaster
          position="top-center"
          offset="4.5rem"
          mobileOffset={{
            top: "calc(3.6rem + env(safe-area-inset-top))",
            left: "12px",
            right: "12px",
          }}
          closeButton
          duration={2600}
          toastOptions={{
            className: "notice-surface",
            style: {
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: "13px",
            },
          }}
        />
      </body>
    </html>
  );
}
