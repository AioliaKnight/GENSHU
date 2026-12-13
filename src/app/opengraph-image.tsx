import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export const alt = "天機玄樞 · MingLi Studio｜人類原廠使用說明書・東西十脈科學與古典交叉論證平台";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const pillars = [
    "子平八字 × 康熙五格",
    "紫微三代疊宮",
    "NASA 西洋星盤 × 印度月宿",
    "人類圖 × 基因天命",
    "78 張實圖塔羅 × 3D 卡巴拉",
    "奇門 81 格 × 大六壬 × 六爻",
  ];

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
          background: "linear-gradient(135deg, #f4ecdc 0%, #fcf8ef 52%, #efe2c9 100%)",
          color: "#241b13",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Decorative Outer Classical Double Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "2px solid rgba(140, 90, 20, 0.42)",
            borderRadius: "24px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "30px",
            border: "1px solid rgba(166, 44, 34, 0.22)",
            borderRadius: "18px",
            display: "flex",
          }}
        />

        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "66px",
                height: "66px",
                borderRadius: "14px",
                background: "#a62c22",
                color: "#fdf6e8",
                border: "2px solid #d45b4f",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
                letterSpacing: "2px",
              }}
            >
              玄樞
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 900, letterSpacing: "6px" }}>
                天機玄樞 · MINGLI STUDIO
              </span>
              <span style={{ fontSize: "17px", color: "#655340", letterSpacing: "2px", marginTop: "4px" }}>
                人類原廠使用說明書 · 東西十脈科學與古典交叉論證平台
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "10px",
              background: "rgba(140, 90, 20, 0.12)",
              border: "1px solid rgba(140, 90, 20, 0.4)",
              color: "#8c5a14",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {KB_MANIFEST.dbFileCount} 座原典庫 · {KB_MANIFEST.curatedLiveRepoCount} 開源驗證
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginTop: "6px" }}>
          <div
            style={{
              fontSize: "45px",
              fontWeight: 900,
              lineHeight: 1.26,
              letterSpacing: "2px",
              color: "#241b13",
            }}
          >
            讀懂你出生時的原廠設定：東西十脈交叉論證
          </div>
          <div style={{ fontSize: "21px", color: "#5c4a38", lineHeight: 1.6 }}>
            結合天文曆法科學與 44 座古典原典，對照東西方十脈的共通天賦與矛盾修煉場——
            以反宿命論的現代視角解碼人類原廠手冊，提升自我覺察與心靈層次。
          </div>
        </div>

        {/* Bottom Pillar Chips (Balanced 3x2 Editorial Grid) */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {pillars.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                width: "340px",
                padding: "10px 16px",
                borderRadius: "8px",
                background: "#fcf8ef",
                border: "1px solid rgba(140, 90, 20, 0.38)",
                borderLeft: "4px solid #a62c22",
                fontSize: "17px",
                fontWeight: 700,
                color: "#241b13",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
