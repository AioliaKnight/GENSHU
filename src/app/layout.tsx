import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { AppMotionProvider } from "@/components/common/MotionPrimitives";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mingli-studio.vercel.app";
const SITE_TITLE = "天機玄樞 · MingLi Studio｜東西十脈全能命理排盤與專業工作台";
const SITE_DESCRIPTION = `面向大眾探索與專業命理師的全能典籍精算平台：整合真太陽時子平八字（窮通／滴天髓／三命通會）、康熙五格姓名學、紫微斗數三代疊宮、NASA 星曆西洋星盤與即時行運、人類圖＋基因天命、78 張實圖三軸塔羅與 3D 卡巴拉生命之樹、大六壬／奇門 81 格／六爻梅花、印度 27 月宿與北歐盧恩，內建 ${KB_MANIFEST.dbFileCount} 座典籍庫與東西十脈 6×10 交叉驗證。`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s｜天機玄樞 MingLi Studio",
  },
  description: SITE_DESCRIPTION,
  applicationName: "天機玄樞 MingLi Studio",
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
    "天機玄樞",
  ],
  authors: [{ name: "天機玄樞 MingLi Studio" }],
  creator: "天機玄樞 MingLi Studio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: SITE_URL,
    siteName: "天機玄樞 · MingLi Studio",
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
    title: "天機玄樞",
  },
  icons: {
    icon: [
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
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0d" },
  ],
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "天機玄樞 · MingLi Studio",
  alternateName: "MingLi Studio",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web, iOS, Android (PWA)",
  inLanguage: "zh-Hant",
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  offers: [
    {
      "@type": "Offer",
      name: "免費探索版",
      price: "0",
      priceCurrency: "TWD",
    },
    {
      "@type": "Offer",
      name: "專業推演版 Pro",
      price: "299",
      priceCurrency: "TWD",
    },
    {
      "@type": "Offer",
      name: "命理師工作台 Master",
      price: "699",
      priceCurrency: "TWD",
    },
  ],
  featureList: [
    "東西十脈 6×10 加權交叉驗證與邏輯反證",
    "真太陽時子平八字（窮通寶鑑・滴天髓・三命通會）",
    "紫微斗數三代疊宮與 36 條古賦原典",
    "NASA VSOP87 西洋本命星盤與即時行運過境",
    "78 張 1910 偉特塔羅原典・實圖三軸牌面互動・3D 卡巴拉生命之樹",
    "京房六爻・梅花易數・大六壬指南・奇門遁甲 81 格・玄空飛星羅盤",
    "白話探索 × 專業命理師雙模式工作台與顧問級報告匯出",
  ],
};

const PWA_BOOT_GUARD = `(function(){try{var K="mingli_pwa_heal_at";function heal(){try{var last=Number(sessionStorage.getItem(K)||"0");if(Date.now()-last<15000)return;sessionStorage.setItem(K,String(Date.now()));}catch(e){}var p=[];if(typeof caches!=="undefined"){p.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).catch(function(){}));}if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistrations){p.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.update().catch(function(){});}));}).catch(function(){}));}Promise.all(p).finally(function(){try{var u=new URL(location.href);u.searchParams.set("_r",String(Date.now()));location.replace(u.toString());}catch(e){location.reload();}});}window.addEventListener("error",function(ev){var t=ev&&ev.target;var src=t&&(t.src||t.href)||"";if(src&&src.indexOf("/_next/static/")!==-1){heal();return;}var m=ev&&ev.message||"";if(/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(m)){heal();}},true);window.addEventListener("unhandledrejection",function(ev){var r=ev&&ev.reason;var m=typeof r==="string"?r:(r&&r.message||"");if(/ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module/i.test(m)){heal();}});if("serviceWorker"in navigator){navigator.serviceWorker.addEventListener("message",function(ev){if(ev&&ev.data&&ev.data.type==="CHUNK_STALE"){heal();}});window.addEventListener("pageshow",function(ev){if(ev&&ev.persisted&&navigator.serviceWorker.getRegistrations){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.update().catch(function(){});});}).catch(function(){});}});}}catch(e){}})();`;

const ANTI_COPY_GUARD = `(function(){try{function isEditable(el){if(!el||el.nodeType!==1)return false;var tag=el.tagName;if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||el.isContentEditable)return true;return Boolean(el.closest&&el.closest("input,textarea,select,[contenteditable=\"true\"],[contenteditable=\"\"]"));}["contextmenu","copy","cut","selectstart","dragstart"].forEach(function(evt){document.addEventListener(evt,function(e){if(isEditable(e.target))return;e.preventDefault();},true);});document.addEventListener("keydown",function(e){if(isEditable(e.target))return;var k=(e.key||"").toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="c"||k==="a"||k==="x"||k==="u"||k==="s")){e.preventDefault();}},true);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@500;600;700;900&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: PWA_BOOT_GUARD }} />
        <script dangerouslySetInnerHTML={{ __html: ANTI_COPY_GUARD }} />
      </head>
      <body className="antialiased min-h-[100dvh] select-none">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <AppMotionProvider>{children}</AppMotionProvider>
        <Toaster
          position="top-center"
          richColors
          closeButton
          duration={2600}
          toastOptions={{
            style: {
              borderRadius: "14px",
              fontFamily: "var(--font-sans), sans-serif",
              fontSize: "13px",
            },
          }}
        />
      </body>
    </html>
  );
}
