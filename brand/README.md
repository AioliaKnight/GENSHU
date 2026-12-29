# GENSHU · 玄樞 — 品牌資產總索引（VI Asset Index）

> 本目錄為 GENSHU · 玄樞視覺識別（VI）資產的**唯一來源（source of truth）**。
> 設計理念、色彩與版面規範以 [`../BRAND_CIS.md`](../BRAND_CIS.md) 為準；本文件負責資產分類、命名、取用規則與產生方式。
> 精簡索引見 [`../docs/BRAND_ASSET_INDEX.md`](../docs/BRAND_ASSET_INDEX.md)。
> 立繪池擴充登記（2026-12-24）：首頁立繪池已擴充至節慶限定（聖誕／元旦／農曆新年等，節慶前後 3 天窗口）、藝廊靈獸（獅鷲／九尾／青龍／獨角獸／鳳凰）、玄小狐人形進化與自主創意場景（天文台／雨巷／燈塔／礦洞等）；資產清單以 repo `public/` 與 GenshuHero 入池表為準，本文件不手寫張數防漂移。

---

## 1. 設計系統總覽

品牌標誌由「汝窯圓相 × 負空間太極 × 單點朱砂樞眼」構成，字標採英主中輔：`GENSHU`（Cinzel 全大寫、寬字距）為主，`玄樞`（Noto Serif TC）為輔。所有官方呈現收斂於三大基底，不另創底色：

| 基底 | 底色 | 主圖／字標 | 點綴 | 適用場景 |
| :--- | :--- | :--- | :--- | :--- |
| **青瓷基底**（旗艦） | 青瓷 `#3A6D66` | 宣白 `#F8F5EE` | 朱砂樞眼 `#DC6046`、茶金細線 | 頁首、App Icon、社群頭像、禮盒提袋 |
| **白底基底**（檔案） | 純白 `#FFFFFF`／宣箋米白 | 青瓷圓相、松煙墨字標 | 朱砂樞眼 `#DC6046` | 命書列印、信頭、名片、簡報、新聞稿 |
| **黑底基底**（典藏） | 黑曜 `#141311` | 金 `#DFC79A`（中文副標柔金） | 朱砂樞眼 `#DC6046`、青瓷絲帶 | 夜間介面、尊榮卷宗、燙金精裝、聯名主視覺 |

核心色票：青瓷 `#3A6D66`、宣白 `#F8F5EE`、黑曜 `#141311`、金 `#DFC79A`、朱砂 `#DC6046`。朱砂僅作樞眼與印章點睛，**不得**放大為底色或大面積色塊。完整色票、對比度與印刷色值（Pantone／CMYK）見 `BRAND_CIS.md`。

---

## 2. Logo 系統分類

共 11 種形制（form），每種皆提供 §3 六色版，合計 66 件 SVG。

### 2.1 圖標 Mark（4 形制）

| 形制代號 | 說明 | 用途 |
| :--- | :--- | :--- |
| `mark-standard` | 標準圖標：圓相 × 太極 × 朱砂樞眼 | 一般識別、頭像、App 圖示主體 |
| `mark-small` | 小尺寸版：簡化太極負空間、放大樞眼、加粗線條 | favicon、16–32px 小圖示、列表徽記 |
| `mark-seal` | 印章版：方磚底＋反白圖標（陽／陰刻） | 落款、儀式印記、貼紙、封緘 |
| `mark-line` | 線稿版：單線描邊、無填色 | 燙金／壓印版模、浮水印、線刻工藝 |

### 2.2 純英文 GENSHU（2 形制）

| 形制代號 | 說明 | 用途 |
| :--- | :--- | :--- |
| `wordmark-en-horizontal` | 橫式英文全大寫字標 | 西方命理脈絡、國際版面、頁尾落款 |
| `wordmark-en-stacked` | 直式英文標（字標＋網域） | 書脊、側欄、直式海報、包裝側面 |

### 2.3 純中文玄樞（2 形制）

| 形制代號 | 說明 | 用途 |
| :--- | :--- | :--- |
| `wordmark-zh-horizontal` | 橫式中文「玄樞」字標 | 華語專刊、中文版面標題區 |
| `wordmark-zh-vertical` | 直式（由上而下）中文標 | 對聯式版面、書脊、卷軸／命書側邊 |

### 2.4 中英組合 Lockup（3 形制）

| 形制代號 | 說明 | 用途 |
| :--- | :--- | :--- |
| `lockup-horizontal` | 橫式組合：圖標＋`GENSHU \| 玄樞` 垂直細線鎖定 | 頁首、信頭、橫幅、合作露出（預設首選） |
| `lockup-stacked` | 直式組合：圖標在上、英中雙層置中 | 封面、方版社群圖、包裝正面 |
| `lockup-en-primary` | 英主中輔：`GENSHU` 大字主位、`玄樞` 降階副標 | 旗艦主視覺、OG 圖、典藏封面 |

選用原則：能用組合鎖定就不拆用單字標；空間不足時依序降階為純英文 → 純圖標；小尺寸一律改用 `mark-small`，不得直接縮小標準版。

---

## 3. 六色版（Colorways）

每種形制皆有以下六色版，檔名後綴即色版代號：

| 色版代號 | 構成 | 使用情境 |
| :--- | :--- | :--- |
| `celadon` | 青瓷 `#3A6D66` 底 × 宣白圖文 × 朱砂樞眼 | 青瓷基底官方版，旗艦露出 |
| `white` | 白底 × 青瓷圖標 × 松煙墨字標 × 朱砂樞眼 | 白底文件、印刷、簡報 |
| `obsidian` | 黑曜 `#141311` 底 × 金 `#DFC79A` 圖文 × 朱砂樞眼 | 黑底典藏、夜間、燙金參照 |
| `transparent` | 透明底 × 品牌色圖文（青瓷／墨／金依形制） | 疊加於照片、紋理、第三方版面 |
| `mono-black` | 透明底 × 純黑單色 | 單色印刷、傳真／影印、版模、雷雕 |
| `mono-white` | 透明底 × 純白單色 | 深色照片、影片浮水印、深底單色印製 |

`mono-*` 與 `transparent` 不含朱砂樞眼的獨立色（單色版樞眼以負空間或同色呈現），確保單版印刷成立。

---

## 4. 數位套件（`brand/digital/`、`brand/social/`）

| 類別 | 內容 | 規格要點 |
| :--- | :--- | :--- |
| Favicon | `favicon.svg`、`favicon.ico`、16/32/48px PNG | 一律以 `mark-small` 製作 |
| iOS App Icon | 1024×1024 PNG（另含各尺寸衍生） | 青瓷基底、不透明、無圓角（系統裁切） |
| Android Adaptive | 前景層＋背景層、512px、maskable 版 | 圖標置於安全區（中央 66%）內 |
| PWA | 192/512px（含 maskable）、manifest 圖示組 | 與網站 `public/icon-*.png` 同步輸出 |
| 社群頭像／封面 | 頭像方版、封面橫幅（各平台尺寸） | 青瓷或黑底基底，圖標置中＋安全邊距 |
| OG 分享圖 | 1200×630 PNG 模板與成品 | `lockup-en-primary` 為主，文字不貼邊 |

數位 PNG 為腳本產物（見 §10），不入庫；SVG 母檔入庫。

---

## 5. 印刷套件（`brand/print/`）

| 類別 | 內容 | 規格要點 |
| :--- | :--- | :--- |
| CMYK 版 | 三大基底 logo 的 CMYK SVG／PDF | 色值依 `BRAND_CIS.md`，黑底四色印黑控制總墨量 |
| 燙金版 | `mark-line`／lockup 單色版模檔 | 金箔參照 `#DFC79A`，細線不小於 0.35pt（依 CIS §6） |
| 印章 | `mark-seal` 陽刻／陰刻版模 | 朱砂印泥色 `#DC6046` 參照 |
| 信頭 | A4 信頭（白底基底） | 橫式 lockup 置於頁首，含安全邊距 |
| 名片 | 90×54mm 雙面（白底／青瓷或黑底） | 350g 棉紙建議，字級下限依 CIS |
| 命書封面 | A4／精裝封面（黑底燙金、白底素版） | `lockup-stacked` 置中，預留書脊與出血 3mm |
| 貼紙 | 圓形／方磚印章貼紙、封緘貼 | `mark-seal` 為主，模切線另層標示 |

印刷檔一律附出血（3mm）與裁切標記說明；交付印刷廠前以 `--check` 驗證（§10）。

---

## 6. 檔案架構

```text
brand/                        ← VI 資產來源（source of truth，入庫）
├── README.md                 ← 本文件
├── logo/                     ← 11 形制 × 6 色版 SVG 母檔（66 件）
├── digital/                  ← favicon / iOS / Android / PWA 母檔與規格
├── social/                   ← 社群頭像、封面、OG、IG 貼文／限動版型、橫幅、分享印卡 v2
├── pattern/                  ← 無縫圖紋、紋理底圖、分隔線／章節裝飾（§12）
├── subbrand/                 ← TAROT / BAZI / ZIWEI 子品牌 lockup、圖標、App Icon（§12）
├── application/              ← Splash、PWA 安裝卡、簽名、簡報、命書內頁、證書、包裝（§12）
└── print/                    ← CMYK / 燙金 / 印章 / 信頭 / 名片 / 命書封面 / 貼紙

public/brand/
├── vi/                       ← 網站輸出（由腳本自 brand/ 同步，勿手改）
└── genshu-*.svg              ← 舊檔相容保留（見下）
```

- **來源與輸出分離**：修改一律改 `brand/` 母檔，再跑腳本同步至 `public/brand/vi/`；禁止直接編輯輸出目錄。
- **舊檔相容**：`public/brand/genshu-{mark,lockup,lockup-stacked}-{celadon,white,gold,yang,yin}.svg`（stacked 無 yin 版，合計 14 件）等既有檔案保留不刪，供既有頁面與外部連結相容；新開發一律引用 `public/brand/vi/` 新路徑。舊檔不再新增，待引用清零後另案移除。
- **Binary 不入庫**：PNG 等二進位產物由腳本重建（§10），repo 僅保存 SVG 母檔與文件，避免倉庫膨脹與版本漂移。

---

## 7. 命名規則

```text
genshu-{form}-{colorway}.svg
```

- `{form}`：§2 形制代號（`mark-standard`、`mark-small`、`mark-seal`、`mark-line`、`wordmark-en-horizontal`、`wordmark-en-stacked`、`wordmark-zh-horizontal`、`wordmark-zh-vertical`、`lockup-horizontal`、`lockup-stacked`、`lockup-en-primary`）。
- `{colorway}`：§3 色版代號（`celadon`、`white`、`obsidian`、`transparent`、`mono-black`、`mono-white`）。
- 全小寫、連字號分隔，不含空格、中文與版號；版本由 git 管理。
- 範例：`genshu-mark-celadon.svg`、`genshu-mark-small-transparent.svg`、`genshu-lockup-en-primary-obsidian.svg`、`genshu-wordmark-zh-vertical-mono-black.svg`。
- 數位／印刷衍生檔沿用同一主名，僅換副檔名或加尺寸後綴（如 `genshu-mark-celadon-1024.png`）。

---

## 8. 安全邊距與最小尺寸

- **安全邊距**：以圖標樞眼直徑為基準單位 `x`，logo 四周至少保留 **0.5x 淨空**，淨空區內不得置入文字、圖形、裁切邊或版面邊框。組合鎖定以圖標樞眼為準整體計算。
- **最小尺寸**（小於此限改用降階形制或不使用）：

| 對象 | 螢幕最小 | 印刷最小 |
| :--- | :--- | :--- |
| 圖標 `mark-standard` | 24px | 12mm |
| 組合鎖定 `lockup-horizontal` 系列 | 120px（寬） | 30mm（寬） |
| Favicon | 一律使用 `mark-small` 版 | — |

- 16–32px 區間僅能使用 `mark-small`；標準 `mark-standard` 不得縮至 24px 以下硬撐。

---

## 9. 使用禁忌

- 不得拉伸、壓縮、旋轉、傾斜或裁切 logo；等比縮放為唯一允許的變形。
- 不得更改品牌色、漸層化、加陰影／描邊／浮雕／光暈，或將朱砂樞眼改色、移除、放大。
- 不得將 logo 置於低對比、雜亂或與三大基底衝突的背景；照片上僅用 `transparent`／`mono-white` 並確保對比。
- 不得重排圖標與字標的相對位置、間距或比例；不得自創組合、加副標語貼附 logo。
- 不得用系統字體重打 `GENSHU`／`玄樞` 冒充字標；一律使用本目錄已轉外框的母檔（§10 字體授權）。
- 不得將三靈獸、徽章或塔羅圖像與 logo 併排拼貼為新標誌；子品牌資產各自獨立使用（§11）。

---

## 10. 字體授權與產生方式

### 字體授權

| 字體 | 用途 | 授權 |
| :--- | :--- | :--- |
| Cinzel | 英文字標 `GENSHU`、碑銘展示 | SIL Open Font License（OFL） |
| Noto Serif TC | 中文字標 `玄樞`、明朝標題 | SIL Open Font License（OFL） |
| Noto Sans TC | 內文、介面、印刷說明文字 | SIL Open Font License（OFL） |

三者皆為 OFL 開放授權，可商用與再散布（須保留授權聲明、不得單獨販售字體本身）。**字標已轉外框（outlined）**：logo SVG 內為向量路徑而非文字節點，取用端無需安裝字體，亦不得以文字重建字標。

### 產生方式

```bash
node scripts/generate-brand-assets.mjs           # 產生 SVG 母檔並同步 public/brand/vi/
node scripts/generate-brand-assets.mjs --png     # 額外產出 90 件 PNG（@2x/@3x、300dpi 印刷母檔等）
node scripts/generate-brand-assets.mjs --check   # 檢查資產完整性（形制 × 色版齊全、命名、尺寸）
```

- 修改母檔或腳本參數後，務必重跑產生並以 `--check` 驗證，再提交變更。
- PNG 為 binary 產物、**不入庫**，需要時以 `--png` 於本機或 CI 重建；SVG 母檔與文件入庫。

---

## 11. 子品牌資產索引

以下資產不屬於 logo 系統，但同屬品牌家族，位置固定如下，勿搬移或改名：

| 子品牌 | 資產位置 | 內容 | 規範文件 |
| :--- | :--- | :--- | :--- |
| 書房三靈獸（玄小狐／樞小鶴／窯小猊） | `public/mascot/` | 三靈獸姿勢圖 SVG（舊 PNG 相容保留、執行期未引用）（每隻多姿勢，含塔羅動作） | `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md` |
| 宋窯器物徽章／成就徽章 | `public/mascot/emblems/` | 器物徽章與成就印記 SVG | 同上（徽章章節） |
| 塔羅子品牌 | `public/tarot/`（牌面）、`public/tarot/brand/`（塔羅 logo 與 App 圖示） | 78 張牌面圖、塔羅專屬標誌與圖示 | `docs/TAROT_PRINT_SPEC.md`、`docs/TAROT_APP_ARCHITECTURE.md` |
| 塔羅印刷母檔 | `print-masters/tarot/` | 300 DPI 印刷母檔（front／back） | `docs/TAROT_PRINT_SPEC.md` |
| 品牌情境圖 | `public/brand/*.jpg` | 晝夜情境主視覺（非 logo，勿當標誌使用） | `BRAND_CIS.md` |

子品牌資產與主 logo 的關係：可同版面共存，但須保持 §8 安全邊距，且不得拼貼成新標誌（§9）。

---

## 12. VI 延伸應用（v12.278）

| 分類 | 位置 | 數量 | 內容與規格 |
| :--- | :--- | :--- | :--- |
| 圖紋系統 | `brand/pattern/` | 31 件 | 圓相星軌／太極格／星軌／宋版格紋／青瓷冰裂紋，240 單位無縫平鋪 × 青瓷／宣白／黑金三基底；4×4 重複 sheet；青瓷釉面／黑底金箔／宣紙紋理 1920×1080（同色階漸層僅限紋理，標誌維持純平面）；分隔線／章節裝飾／宋版四角框透明元件 8 件 |
| 子品牌 | `brand/subbrand/{tarot,bazi,ziwei}/` | 42 件 | TAROT 花青靛 `#284664` 純英文（牌框 × 四芒星）、BAZI 海棠暗朱 `#8F3B35` 英主中輔（四柱刻度）、ZIWEI 紫檀星靛 `#463B57` 英主中輔（北斗軸線）；各含橫式 lockup 五色版、直式三色版、圖標五色版、1024 App Icon，文字轉外框 |
| 社群延伸 | `brand/social/` | 23 件 | IG 貼文 1080×1350 四款、限動 1080×1920 三基底、頭像框雙色、YouTube 2560×1440、Threads 1600×900、分享印卡 v2 三基底 |
| 產品應用 | `brand/application/` | 17 件 SVG + 1 HTML | Splash（iPhone／Android／平板）、PWA 安裝卡／橫幅、電子郵件簽名（SVG 雙基底 + HTML）、簡報封面／內頁／章節 16:9、A4 命書內頁、A4 橫式證書、提袋／禮盒／封口貼／吊牌 |
| 高畫質 PNG | `brand/png/`（產生檔） | 90 件 | lockup @2x/@3x、圖標 2048、OG／社群 @2x、pattern 960、紋理 3840×2160、子品牌 @2x、印刷 300dpi（A4 2480×3508 等，含 density metadata） |

圖紋使用原則：pattern 僅作低對比底紋（透明度建議 ≤ 55%），不得壓過標誌與文字；朱砂在圖紋中僅作樞點小面積點睛。子品牌分類色依 CIS §3 例外條款保留，僅限封面與 App 圖示，站內介面分類色仍中性＋編號（Lee 2026-12-22 裁決）。子品牌與主品牌同版面時保持 §8 安全邊距，TAROT 載體禁止置入中文（CIS 西方脈絡鐵律）。`/brand` 品牌頁識別章節提供上述資產的展示與 SVG 下載（引用 `public/brand/vi/` 鏡像）。
