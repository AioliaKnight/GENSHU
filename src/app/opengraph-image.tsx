import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { GENSHU_PALETTE } from "@/lib/palette";

export const alt = "GENSHU · 天機玄樞｜人類原廠使用說明書・東西十脈科學與古典交叉論證平台";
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
          background: GENSHU_PALETTE.yang.canvas,
          color: "#211e1b",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Song-Edition Woodblock Double-Rule Frame */}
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

        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {/* Flat Song Ru-Ware Celadon Emblem Tile */}
            <div
              style={{
                width: "66px",
                height: "66px",
                borderRadius: "12px",
                background: "#3c6e67",
                color: "#f7f3eb",
                border: "1.5px solid rgba(60, 110, 103, 0.45)",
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
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  background: GENSHU_PALETTE.yang.cinnabar,
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 900, letterSpacing: "6px", color: "#211e1b" }}>
                GENSHU · 天機玄樞
              </span>
              <span style={{ fontSize: "17px", color: "#3c6e67", fontWeight: 700, letterSpacing: "2px", marginTop: "4px" }}>
                人類原廠使用說明書 · 東西十脈科學與古典交叉論證平台
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "9px 16px",
              borderRadius: "8px",
              background: GENSHU_PALETTE.yang.elevated,
              border: "1px solid rgba(31, 30, 28, 0.16)",
              color: "#595249",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            {`${KB_MANIFEST.dbFileCount} 座原典庫 · ${KB_MANIFEST.curatedLiveRepoCount} 開源驗證`}
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "6px" }}>
          <div style={{ display: "flex", width: "68px", height: "2.5px", background: "#3c6e67" }} />
          <div
            style={{
              display: "flex",
              fontSize: "44px",
              fontWeight: 900,
              lineHeight: 1.28,
              letterSpacing: "3px",
              color: "#211e1b",
            }}
          >
            讀懂你出生時的原廠設定：東西十脈交叉論證
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: "#595249", lineHeight: 1.6 }}>
            {`結合天文曆法科學與 ${KB_MANIFEST.dbFileCount} 座古典原典，以宋代汝窯天青與日式侘寂留白解碼人類原廠手冊。`}
          </div>
        </div>

        {/* Bottom Pillar Book-Slips (Single Harmonious Song Celadon Spine) */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {pillars.map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                width: "340px",
                padding: "10px 16px",
                borderRadius: "6px",
                background: GENSHU_PALETTE.yang.card,
                border: "1px solid rgba(62, 54, 44, 0.10)",
                borderLeft: "2.5px solid #3c6e67",
                fontSize: "17px",
                fontWeight: 700,
                color: "#211e1b",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
