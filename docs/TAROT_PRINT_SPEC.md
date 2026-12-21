# GENSHU · 塔羅牌專業印刷與數位雙軌規格書（v12.274）

本文件定義 GENSHU 塔羅牌 78 張正面與牌背的**印前母版（Print Master）**與**網站顯示圖檔（Web Trim）**雙軌規格，確保所有新重繪與延展的 2K 圖像日後能直接交付台灣或國際印刷廠打樣與量產，無須再次重繪。

## 1. 實體印刷標準尺寸（標準國際塔羅規格）

| 項目 | 實體尺寸 | 300 DPI 像素 | 寬高比 | 說明 |
| :--- | :--- | :--- | :--- | :--- |
| 出血尺寸（Bleed Canvas） | `76 × 126 mm` | `898 × 1488 px` | `1:1.6570` | 四邊各外擴 `3 mm` 出血，印前檔案嚴禁壓入圓角或裁切線 |
| 成品裁切尺寸（Trim Box） | `70 × 120 mm` | `827 × 1417 px` | `1:1.7134` | 與全站 `aspect-[100/171]`（`1:1.7100`）誤差 `< 0.25%` |
| 安全邊界（Safe Zone） | `62 × 112 mm` | `732 × 1323 px` | `1:1.8074` | 裁切線內縮 `4 mm`；人物五官、手部、羅馬數字、牌背雙金線與 `GENSHU` 字樣須落在此區內 |
| 導圓角參考（Die-cut） | `R = 3.5 mm` | 僅刀模示意 | — | 交廠時由刀模處理，不可預先在 PNG 中切透明圓角 |

## 2. 雙軌目錄與色彩規格

- **印前母版目錄**（獨立存放，不併入前端 PWA 靜態快取以免拖慢載入）：
  - `print-masters/tarot/front/<card-id>.png`（`898×1488 px`，300 DPI RGB 無損 PNG）
  - `print-masters/tarot/back/card-back.png`（`898×1488 px`，300 DPI RGB 無損 PNG，含四邊純霧曜石黑出血）
- **網站顯示目錄**（自動由 `scripts/prepare-tarot-print.py --write-web` 從 Trim Box 精準裁出）：
  - `public/tarot/card-back.png`（`900×1539 px`，全彩 24-bit RGB PNG，精準 `1:1.7100`）
  - `public/tarot/<card-id>.jpg`（`900×1539 px`，高品質漸進式 JPEG `q=90`，精準 `1:1.7100`）
- **印廠交付備註**：正式送印前，請印刷廠依據其紙張（建議 `350g`–`400g` 銅西卡／黑芯撲克紙 + 霧膜或冷燙金專色版）由 RGB 無損母版轉換 CMYK ICC Profile（如 `ISO Coated v2` 或 `Japan Color 2001 Coated`），並獨立拉出燙金版（`GENSHU` 字樣、雙線邊框、羅盤金環）。

## 3. 批次轉換指令

```bash
python3 scripts/prepare-tarot-print.py \
  --src <raw_2k_image> \
  --id major-0 \
  --kind front \
  --proof artifacts/proofs/major-0-proof.png \
  --write-web
```

- 校樣圖（`--proof`）會疊加三色檢核框：**紅色半透明區**為 `3 mm` 出血、**青色框**為 `70×120 mm` 成品裁切線、**綠色框**為 `62×112 mm` 安全邊界。
- 所有 78 張正面牌以 `2K`（`1530×2720`，等同 `70×120 mm` 下超過 `500 DPI`）垂直延展時，提示詞必須維持上方與下方自然出血空間，確保關鍵視覺元素不貼邊。
