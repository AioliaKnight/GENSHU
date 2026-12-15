import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { GENSHU_PALETTE } from "@/lib/palette";
import { getStudioRouteBySlug, MODULE_SLUGS, SITE_BRAND } from "@/lib/seoRoutes";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams(): Array<{ module: string }> {
  return MODULE_SLUGS.map((slug) => ({ module: slug }));
}

export default async function ModuleOpenGraphImage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: slug } = await params;
  const route = getStudioRouteBySlug(slug);
  const title = route ? route.title : "人類原廠使用說明書・東西十脈交叉論證";
  const subtitle = route ? route.description : `結合天文曆法科學與 ${KB_MANIFEST.dbFileCount} 座古典與實戰原典庫的東西十脈平台。`;
  const badgeName = route ? route.name : "全卷專館";
  const routePath = route ? route.path : "/";
  const chips = (route?.keywords ?? ["八字排盤", "紫微斗數", "易經八卦", "西洋星盤"]).slice(0, 6);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background: GENSHU_PALETTE.yang.canvas,
          color: "#211e1b",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Archival Woodblock Double-Rule Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "1.5px solid rgba(31, 30, 28, 0.24)",
            borderRadius: "12px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(31, 30, 28, 0.11)",
            borderRadius: "8px",
            display: "flex",
          }}
        />

        {/* Top Brand + Module Badge */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "14px",
                background: "#3c6e67",
                border: "1.5px solid rgba(44, 83, 77, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="50" height="50" viewBox="0 0 40 40" fill="none">
                <path
                  d="M 35.69 14.90 A 16.5 16.5 0 1 1 30.16 7.00"
                  stroke="#f7f3eb"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="20" r="10.2" stroke="#f7f3eb" strokeWidth="1.2" strokeOpacity="0.92" />
                <path
                  d="M 20 9.8 A 10.2 10.2 0 0 1 20 30.2 A 5.1 5.1 0 0 1 20 20 A 5.1 5.1 0 0 0 20 9.8 Z"
                  fill="#f7f3eb"
                />
                <circle cx="20" cy="14.9" r="2.0" fill="#d88a7d" />
                <circle cx="20" cy="25.1" r="1.9" fill="#3c6e67" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 900, letterSpacing: "5px", color: "#211e1b" }}>
                {SITE_BRAND}
              </span>
              <span style={{ fontSize: "16px", color: "#3c6e67", fontWeight: 700, letterSpacing: "2px", marginTop: "4px" }}>
                {`人類原廠使用說明書 · ${routePath}`}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "8px",
              background: "#3c6e67",
              color: "#f7f3eb",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            {badgeName}
          </div>
        </div>

        {/* Center Module Headline & Description */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", width: "68px", height: "2.5px", background: "#3c6e67" }} />
          <div
            style={{
              display: "flex",
              fontSize: "42px",
              fontWeight: 900,
              lineHeight: 1.3,
              letterSpacing: "2px",
              color: "#211e1b",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: "21px", color: "#595249", lineHeight: 1.65 }}>
            {subtitle}
          </div>
        </div>

        {/* Bottom Keyword Chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {chips.map((kw) => (
            <div
              key={kw}
              style={{
                display: "flex",
                padding: "9px 16px",
                borderRadius: "6px",
                background: GENSHU_PALETTE.yang.card,
                border: "1px solid rgba(62, 54, 44, 0.12)",
                borderLeft: "2.5px solid #3c6e67",
                fontSize: "17px",
                fontWeight: 700,
                color: "#211e1b",
              }}
            >
              {kw}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
