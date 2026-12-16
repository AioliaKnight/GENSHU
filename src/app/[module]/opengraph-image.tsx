import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  GENSHU_AUXILIARY_PALETTE,
  GENSHU_PALETTE,
  SUB_BRAND_KILN_PALETTE,
} from "@/lib/palette";
import { getStudioRouteBySlug, MODULE_SLUGS } from "@/lib/seoRoutes";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams(): Array<{ module: string }> {
  return MODULE_SLUGS.map((slug) => ({ module: slug }));
}

function resolveModuleKilnAccent(slug: string): { accentHex: string; kilnLabel: string } {
  const s = slug.toLowerCase();
  if (s === "tarot" || s === "natal" || s === "runes") {
    return { accentHex: SUB_BRAND_KILN_PALETTE.tarot.tileHex, kilnLabel: "官窯星夜靛" };
  }
  if (s === "bazi" || s === "naming" || s === "iching" || s === "liuyao") {
    return { accentHex: SUB_BRAND_KILN_PALETTE.bazi.tileHex, kilnLabel: "鈞窯海棠暗朱" };
  }
  if (s === "ziwei" || s === "kabbalah") {
    return { accentHex: SUB_BRAND_KILN_PALETTE.ziwei.tileHex, kilnLabel: "紫檀星靛" };
  }
  if (s === "compat" || s === "humandesign") {
    return { accentHex: GENSHU_AUXILIARY_PALETTE.terracotta.yangHex, kilnLabel: "建窯赤陶" };
  }
  if (s === "living-chart" || s === "kline" || s === "timing") {
    return { accentHex: GENSHU_AUXILIARY_PALETTE.celadonDeep.yangHex, kilnLabel: "龍泉深青" };
  }
  return { accentHex: GENSHU_PALETTE.yang.brand, kilnLabel: "汝窯天青" };
}

export default async function ModuleOpenGraphImage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: slug } = await params;
  const route = getStudioRouteBySlug(slug);
  const title = route ? route.title : "你的天賦出廠手冊・東西十脈映照";
  const subtitle = route ? route.description : `結合天文曆法科學與 ${KB_MANIFEST.dbFileCount} 座古典與實戰原典庫的東西十脈平台。`;
  const badgeName = route ? route.name : "全卷專館";
  const routePath = route ? route.path : "/";
  const chips = (route?.keywords ?? ["八字排盤", "紫微斗數", "易經八卦", "西洋星盤"]).slice(0, 6);
  const { accentHex } = resolveModuleKilnAccent(slug);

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
          color: GENSHU_PALETTE.yang.ink,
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
                background: "#3a6d66",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="52" height="52" viewBox="0 0 40 40" fill="none">
                <path d="M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z" fill="#f8f5ee" />
                <path d="M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z" fill="#f8f5ee" />
                <circle cx="21.55" cy="15.24" r="2.22" fill="#dc6046" />
                <circle cx="18.45" cy="24.76" r="1.70" fill="#3a6d66" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <span style={{ fontSize: "30px", fontWeight: 900, letterSpacing: "5px", color: GENSHU_PALETTE.yang.ink }}>
                  GENSHU
                </span>
                <span style={{ fontSize: "24px", fontWeight: 600, color: GENSHU_PALETTE.yang.gold }}>·</span>
                <span style={{ fontSize: "27px", fontWeight: 700, letterSpacing: "4px", color: GENSHU_PALETTE.yang.secondaryInk }}>
                  玄樞
                </span>
              </div>
              <span style={{ fontSize: "16px", color: accentHex, fontWeight: 700, letterSpacing: "2px", marginTop: "4px" }}>
                {`你的天賦出廠手冊 · ${routePath}`}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "8px",
              background: accentHex,
              color: GENSHU_PALETTE.yang.primaryText,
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
          <div style={{ display: "flex", width: "68px", height: "2.5px", background: accentHex }} />
          <div
            style={{
              display: "flex",
              fontSize: "42px",
              fontWeight: 900,
              lineHeight: 1.3,
              letterSpacing: "2px",
              color: GENSHU_PALETTE.yang.ink,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: "21px", color: GENSHU_PALETTE.yang.muted, lineHeight: 1.65 }}>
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
                border: "1px solid rgba(62, 54, 44, 0.14)",
                borderLeft: `2.5px solid ${accentHex}`,
                fontSize: "17px",
                fontWeight: 700,
                color: GENSHU_PALETTE.yang.ink,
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
