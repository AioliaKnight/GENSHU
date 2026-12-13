import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export const alt = "GENSHU · 天機玄樞｜人類原廠使用說明書・東西十脈科學與古典交叉論證平台";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const pillars = [
    { label: "子平八字 × 康熙五格", accent: "#a63a2b" },
    { label: "紫微三代疊宮", accent: "#946b2d" },
    { label: "NASA 西洋星盤 × 印度月宿", accent: "#264e73" },
    { label: "人類圖 × 基因天命", accent: "#2a685c" },
    { label: "78 張實圖塔羅 × 3D 卡巴拉", accent: "#233b4d" },
    { label: "奇門 81 格 × 大六壬 × 六爻", accent: "#8d5524" },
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
          background: "#f2ece1",
          color: "#1e242b",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Flat Song-Edition Bronze-Indigo Double-Rule Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "1.5px solid rgba(148, 107, 45, 0.45)",
            borderRadius: "14px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(35, 59, 77, 0.16)",
            borderRadius: "10px",
            display: "flex",
          }}
        />

        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {/* Flat Kyoto Aizome Indigo Emblem Tile */}
            <div
              style={{
                width: "66px",
                height: "66px",
                borderRadius: "12px",
                background: "#233b4d",
                color: "#faf7f0",
                border: "1.5px solid #946b2d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 900,
                letterSpacing: "2px",
                position: "relative",
              }}
            >
              <span>玄</span>
              <div
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  width: "9px",
                  height: "9px",
                  borderRadius: "999px",
                  background: "#d45d4a",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 900, letterSpacing: "6px", color: "#1e242b" }}>
                GENSHU · 天機玄樞
              </span>
              <span style={{ fontSize: "17px", color: "#2a685c", fontWeight: 700, letterSpacing: "2px", marginTop: "4px" }}>
                人類原廠使用說明書 · 東西十脈科學與古典交叉論證平台
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "9px 16px",
              borderRadius: "8px",
              background: "#faf7f0",
              border: "1px solid rgba(148, 107, 45, 0.42)",
              color: "#946b2d",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            {`${KB_MANIFEST.dbFileCount} 座原典庫 · ${KB_MANIFEST.curatedLiveRepoCount} 開源驗證`}
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "6px" }}>
          <div
            style={{
              display: "flex",
              width: "180px",
              height: "3px",
              gap: "6px",
            }}
          >
            <div style={{ display: "flex", width: "42px", height: "3px", background: "#a63a2b" }} />
            <div style={{ display: "flex", width: "76px", height: "3px", background: "#946b2d" }} />
            <div style={{ display: "flex", width: "50px", height: "3px", background: "#2a685c" }} />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "44px",
              fontWeight: 900,
              lineHeight: 1.26,
              letterSpacing: "2px",
              color: "#1e242b",
            }}
          >
            讀懂你出生時的原廠設定：東西十脈交叉論證
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: "#5c6066", lineHeight: 1.6 }}>
            {`結合天文曆法科學與 ${KB_MANIFEST.dbFileCount} 座古典原典，對照東西方十脈的共通天賦與矛盾修煉場——以京都藍染與宋瓷青墨的扁平當代視角解碼人類原廠手冊。`}
          </div>
        </div>

        {/* Bottom Pillar Chips (Flat Mineral Pigment Book-Slips) */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {pillars.map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                width: "340px",
                padding: "10px 16px",
                borderRadius: "8px",
                background: "#faf7f0",
                border: "1px solid rgba(35, 59, 77, 0.16)",
                borderLeft: `3.5px solid ${item.accent}`,
                fontSize: "17px",
                fontWeight: 700,
                color: "#1e242b",
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
