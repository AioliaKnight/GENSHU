import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "GENSHU | TAROT 玄樞塔羅 — 78 張 1909 偉特塔羅占卜、牌典、學院與復盤日誌";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TarotAppOpenGraphImage() {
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
          background: "linear-gradient(135deg, #f7f2e8 0%, #efe7d8 52%, #e6dcc8 100%)",
          color: "#1e293b",
          fontFamily: "serif",
          borderTop: "10px solid #284664",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#284664",
                border: "2px solid #c9a66b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#f7f2e8",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              樞
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "18px",
                  letterSpacing: "0.24em",
                  color: "#284664",
                  fontWeight: 700,
                }}
              >
                GENSHU | TAROT
              </span>
              <span style={{ fontSize: "14px", color: "#64748b", marginTop: "2px" }}>
                玄樞塔羅 · 獨立版
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              background: "#284664",
              color: "#f7f2e8",
              fontSize: "16px",
              border: "1px solid #c9a66b",
            }}
          >
            1909 偉特原典 · 78 張全解
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#162638",
            }}
          >
            靜心抽牌、原典牌典與黃金黎明旬度學院
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.55,
              color: "#475569",
            }}
          >
            完整收錄 78 張 1909 萊德偉特塔羅正逆位牌義、36 黃道旬度、三牌元素尊貴推演、132 題互動學院與專屬復盤日誌。
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "20px",
            borderTop: "1px solid rgba(40,70,100,0.18)",
            fontSize: "18px",
            color: "#3c6e67",
          }}
        >
          <span>今日一牌 · 經典 10 大牌陣 · 78 牌典 · 互動學院 · 占卜日誌</span>
          <span style={{ color: "#284664", fontWeight: 700 }}>www.genshu.app/tarot-app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
