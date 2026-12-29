# GENSHU · 玄樞 — 品牌資產索引（精簡版）

> 完整規範（分類、命名、安全邊距、最小尺寸、禁忌、授權）見 [`../brand/README.md`](../brand/README.md)；
> 設計理念、色彩與版面標準見 [`../BRAND_CIS.md`](../BRAND_CIS.md)；
> 首頁 54 件 Hero 語意對照見 [`./HERO_ASSET_MANIFEST.md`](./HERO_ASSET_MANIFEST.md)。本文件為全資產盤點快速索引。

## 資產分類與實測件數

| 分類 | 位置 | 實測件數 | 說明 |
| :--- | :--- | :--- | :--- |
| Logo 母檔 | `brand/logo/` | 66 件 SVG | 11 形制（mark 標準／小尺寸／印章／線稿、純英文橫／直、純中文橫／直、中英組合橫／直／英主中輔）× 6 色版（celadon／white／obsidian／transparent／mono-black／mono-white） |
| 數位套件 | `brand/digital/` | 8 件 SVG | favicon（small 版）、iOS 1024、Android adaptive、PWA 圖示組 |
| 社群套件 | `brand/social/` | 23 件 SVG | 頭像／封面、OG、IG 貼文、限動三基底、頭像框、YouTube／Threads 橫幅、分享印卡 v2 |
| 圖紋系統 | `brand/pattern/` | 31 件 SVG | 五種無縫 pattern × 三基底、重複 sheet、紋理底圖、分隔線／章節裝飾／角框 |
| 子品牌 | `brand/subbrand/` | 42 件 SVG | TAROT／BAZI／ZIWEI lockup（橫五色／直三色）、圖標五色、App Icon |
| 產品應用 | `brand/application/` | 17 件 SVG + 1 HTML（共 18 檔） | Splash、PWA 安裝卡、郵件簽名、簡報、命書內頁、證書、包裝套件 |
| 印刷套件 | `brand/print/` | 11 件 SVG | CMYK、燙金、說文小篆落款印家族 4 款（2A 雙字方章漢白文 `seal-cinnabar.svg`／2B 雙字方章朱文 `seal-cinnabar-zhuwen.svg`／2C 雙字長方直排 `seal-cinnabar-vertical.svg`／古典四字 `seal-cinnabar-four.svg`）、信頭、名片、命書封面、貼紙 |
| 網站 VI 輸出 | `public/brand/vi/` | 187 件 | 由腳本自 `brand/` 同步（不含 `print/` 與 `README.md`），勿手改 |
| 舊相容標誌 | `public/brand/genshu-*.svg` | 14 件 SVG | `src/` 執行期已全數改指 `public/brand/vi/logo/`；舊檔僅保留供外部快取與測試向後相容，不再新增 |
| 編採版畫與情境圖 | `public/brand/*.jpg` | 19 件 JPG | 五大命理域日夜雙版（10 件）與首頁／落地頁／書房／典藏／支援情境圖（9 件） |
| 首頁 Hero 立繪 | `public/hero/` | 54 件 SVG | `4:5` 節氣、節慶、角色場景、墨金與藝廊特輯；完整語意清單見 [`HERO_ASSET_MANIFEST.md`](./HERO_ASSET_MANIFEST.md) |
| 三靈獸圖檔（SVG＋舊 PNG 相容保留） | `public/mascot/` | 138 件 | 玄小狐／樞小鶴／窯小猊姿勢與狀態圖（不含 `emblems/`） |
| 宋窯徽章 | `public/mascot/emblems/` | 18 件 SVG | 宋窯器物徽章與成就印記（與三靈獸合計 156 件） |
| 塔羅子品牌 | `public/tarot/` | 89 件 | 78 張牌面＋1 張牌背＋6 件 `public/tarot/brand/` 標誌與 PWA 圖示＋4 件 `public/tarot/audio/` 環境音軌；印刷母檔於 `print-masters/tarot/`（300 DPI） |

命名規則：`genshu-{form}-{colorway}.svg`（全小寫、連字號分隔），形制與色版代號見 [`../brand/README.md`](../brand/README.md) §2–§3、§7。

## 產生與自動化守衛

```bash
node scripts/generate-brand-assets.mjs           # 產生 198 件 SVG＋1 HTML 母檔並同步 public/brand/vi/（187）與舊相容檔（14）及 favicon（合計 401 件）
node scripts/generate-brand-assets.mjs --png-icons # 重建 public/icon-*.png 與 apple-touch-icon.png
node scripts/generate-brand-assets.mjs --png     # 額外產出 90 件 PNG（@2x/@3x、300dpi 印刷母檔，不入庫）
npm run brand:check                              # 檢查 401 件資產零漂移、零舊金殘留（已接入 npm run verify）
```

## Binary PNG 不入庫

除站內必要之 PWA 圖示（`public/icon-192.png`、`icon-512.png`、`icon-512-maskable.png`、`apple-touch-icon.png`）與既有塔羅／靈獸靜態圖檔外，由 `--png` 產出之衍生 PNG 一律**不進 git**，於本機或 CI 按需重建；repo 僅保存 SVG 母檔（字標已轉外框，Cinzel／Noto Serif TC／Noto Sans TC 皆 OFL 授權）與文件。
