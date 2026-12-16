import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { GENSHU_PALETTE } from "@/lib/palette";

export const alt = "GENSHU · 玄樞｜你的天賦出廠手冊・天文實算 × 東西十脈自我覺察平台";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const pillars = [
    "子平八字 × 56 神煞 × 康熙五格",
    "紫微三代疊宮 × 48 飛星四化",
    "NASA 西洋星盤 × 印度月宿",
    "人類圖 × 64 基因天命",
    "78 張實圖塔羅 × 3D 卡巴拉",
    "易經梅花 × 奇門 81 格 × 六爻",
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
          color: GENSHU_PALETTE.yang.ink,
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
            {/* Official GENSHU Song Ru-Ware Celadon Enso-Taiji Pivot Mark */}
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "14px",
                background: GENSHU_PALETTE.yang.primaryBg,
                border: "1.5px solid rgba(44, 83, 77, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="54" height="54" viewBox="0 0 40 40" fill="none">
                <path
                  d="M 35.69 14.90 A 16.5 16.5 0 1 1 30.16 7.00"
                  stroke={GENSHU_PALETTE.yang.primaryText}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="20" r="10.2" stroke={GENSHU_PALETTE.yang.primaryText} strokeWidth="1.2" strokeOpacity="0.92" />
                <path
                  d="M 20 9.8 A 10.2 10.2 0 0 1 20 30.2 A 5.1 5.1 0 0 1 20 20 A 5.1 5.1 0 0 0 20 9.8 Z"
                  fill={GENSHU_PALETTE.yang.primaryText}
                />
                <circle cx="20" cy="14.9" r="2.0" fill="#d88a7d" />
                <circle cx="20" cy="25.1" r="1.9" fill={GENSHU_PALETTE.yang.primaryBg} />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span style={{ fontSize: "34px", fontWeight: 900, letterSpacing: "6px", color: GENSHU_PALETTE.yang.ink }}>
                  GENSHU
                </span>
                <span style={{ fontSize: "28px", fontWeight: 600, color: GENSHU_PALETTE.yang.gold }}>·</span>
                <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "5px", color: GENSHU_PALETTE.yang.secondaryInk }}>
                  玄樞
                </span>
              </div>
              <span style={{ fontSize: "17px", color: GENSHU_PALETTE.yang.brand, fontWeight: 700, letterSpacing: "2px", marginTop: "4px" }}>
                你的天賦出廠手冊 · 天文實算 × 東西十脈自我覺察平台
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
              color: GENSHU_PALETTE.yang.muted,
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            {`${KB_MANIFEST.dbFileCount} 座古典原典庫 · 東西十脈確定性實算`}
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "6px" }}>
          <div style={{ display: "flex", width: "68px", height: "2.5px", background: GENSHU_PALETTE.yang.primaryBg }} />
          <div
            style={{
              display: "flex",
              fontSize: "44px",
              fontWeight: 900,
              lineHeight: 1.28,
              letterSpacing: "3px",
              color: GENSHU_PALETTE.yang.ink,
            }}
          >
            讀懂你出生時的原廠設定：東西十脈交叉論證
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: GENSHU_PALETTE.yang.muted, lineHeight: 1.6 }}>
            {`結合天文曆法實算與 ${KB_MANIFEST.dbFileCount} 座古典原典，以宋代汝窯天青與日式侘寂留白，為你展開專屬的天賦出廠手冊。`}
          </div>
        </div>

        {/* Bottom Pillar Book-Slips */}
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
                color: GENSHU_PALETTE.yang.ink,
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
