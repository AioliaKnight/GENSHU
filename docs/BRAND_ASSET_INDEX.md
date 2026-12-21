# GENSHU · 玄樞 — 品牌資產索引（精簡版）

> 完整規範（分類、命名、安全邊距、最小尺寸、禁忌、授權）見 [`../brand/README.md`](../brand/README.md)；
> 設計理念、色彩與版面標準見 [`../BRAND_CIS.md`](../BRAND_CIS.md)。本文件僅作快速索引。

## 資產分類與數量級

| 分類 | 位置 | 數量級 | 說明 |
| :--- | :--- | :--- | :--- |
| Logo 母檔 | `brand/logo/` | 66 件 SVG | 11 形制（mark 標準／小尺寸／印章／線稿、純英文橫／直、純中文橫／直、中英組合橫／直／英主中輔）× 6 色版（celadon／white／obsidian／transparent／mono-black／mono-white） |
| 數位套件 | `brand/digital/` | 8 件 SVG | favicon（small 版）、iOS 1024、Android adaptive、PWA 圖示組 |
| 社群套件 | `brand/social/` | 21 件 SVG | 頭像／封面、OG、IG 貼文四款、限動三基底、頭像框、YouTube／Threads 橫幅、分享印卡 v2 |
| 圖紋系統 | `brand/pattern/` | 31 件 SVG | 五種無縫 pattern × 三基底、重複 sheet、紋理底圖、分隔線／章節裝飾／角框 |
| 子品牌 | `brand/subbrand/` | 42 件 SVG | TAROT／BAZI／ZIWEI lockup（橫五色／直三色）、圖標五色、App Icon |
| 產品應用 | `brand/application/` | 17 件 SVG + HTML | Splash、PWA 安裝卡、郵件簽名、簡報、命書內頁、證書、包裝四件 |
| 印刷套件 | `brand/print/` | 8 件 SVG | CMYK、燙金、印章、信頭、名片、命書封面、貼紙 |
| 網站輸出 | `public/brand/vi/` | 與母檔同步 | 由腳本自 `brand/` 同步，勿手改 |
| 舊檔相容 | `public/brand/genshu-*.svg` | 14 件 | 既有引用相容保留，不再新增；新開發用 `public/brand/vi/` |
| 三靈獸 | `public/mascot/` | 約 57 張 PNG | 玄小狐／樞小鶴／窯小猊姿勢圖 |
| 徽章 | `public/mascot/emblems/` | 約 18 件 SVG | 宋窯器物徽章／成就印記 |
| 塔羅子品牌 | `public/tarot/`、`public/tarot/brand/` | 78 張牌面＋標誌圖示 | 印刷母檔於 `print-masters/tarot/`（300 DPI） |

命名規則：`genshu-{form}-{colorway}.svg`（全小寫、連字號分隔），形制與色版代號見 `brand/README.md` §2–§3、§7。

## 產生與檢查

```bash
node scripts/generate-brand-assets.mjs           # 產生 SVG 母檔並同步 public/brand/vi/
node scripts/generate-brand-assets.mjs --png     # 額外產出 90 件 PNG（@2x/@3x、300dpi 印刷母檔）
node scripts/generate-brand-assets.mjs --check   # 檢查形制 × 色版齊全、命名與尺寸
```

## Binary PNG 不入庫

PNG 等二進位產物**不進 git**，一律由 `scripts/generate-brand-assets.mjs --png` 於本機或 CI 重建；repo 僅保存 SVG 母檔（字標已轉外框，Cinzel／Noto Serif TC／Noto Sans TC 皆 OFL 授權）與文件。需要 PNG 時先跑產生指令，勿將產出檔案提交入庫。
