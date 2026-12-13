import { ImageResponse } from "next/og";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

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
          background: "#f3efe6",
          color: "#191816",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Flat Song-Edition Double-Rule Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "1.5px solid rgba(25, 24, 22, 0.28)",
            borderRadius: "14px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(25, 24, 22, 0.12)",
            borderRadius: "10px",
            display: "flex",
          }}
        />

        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "12px",
                background: "#faf8f3",
                color: "#191816",
                border: "1.5px solid rgba(25, 24, 22, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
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
                  background: "#9b3429",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "34px", fontWeight: 900, letterSpacing: "6px" }}>
                GENSHU · 天機玄樞
              </span>
              <span style={{ fontSize: "17px", color: "#656058", letterSpacing: "2px", marginTop: "4px" }}>
                人類原廠使用說明書 · 東西十脈科學與古典交叉論證平台
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "9px 16px",
              borderRadius: "8px",
              background: "#faf8f3",
              border: "1px solid rgba(25, 24, 22, 0.22)",
              color: "#191816",
              fontSize: "17px",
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
              fontSize: "44px",
              fontWeight: 900,
              lineHeight: 1.26,
              letterSpacing: "2px",
              color: "#191816",
            }}
          >
            讀懂你出生時的原廠設定：東西十脈交叉論證
          </div>
          <div style={{ display: "flex", fontSize: "20px", color: "#656058", lineHeight: 1.6 }}>
            {`結合天文曆法科學與 ${KB_MANIFEST.dbFileCount} 座古典原典，對照東西方十脈的共通天賦與矛盾修煉場——以太極平衡與反宿命論視角解碼人類原廠手冊，提升自我覺察與心靈層次。`}
          </div>
        </div>

        {/* Bottom Pillar Chips (Flat Hairline Book-Slip Grid) */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {pillars.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                width: "340px",
                padding: "10px 16px",
                borderRadius: "8px",
                background: "#faf8f3",
                border: "1px solid rgba(25, 24, 22, 0.16)",
                borderLeft: "3px solid #9b3429",
                fontSize: "17px",
                fontWeight: 700,
                color: "#191816",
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
