# BRAND_CIS.md — GENSHU · 天機玄樞 品牌識別系統規範書（CIS v2.0）

> **「雨過天青雲破處，去繁存真謂之樞。」**
> **GENSHU · 天機玄樞** — *Song Dynasty Ru-Ware Celadon × Japanese Wabi-Sabi Ink*

---

## 1. MI 理念識別（Mind Identity）

- **品牌全稱**：**GENSHU · 天機玄樞**
- **核心設計哲學**：融合 **宋代美學（汝窯天青 × 澄心堂宣紙 × 宋版刻本字藝）** 與 **日式侘寂（素樸紙肌紋理 × 間 Ma 留白 × 單一克制主色）**。
- **三大色彩鐵律**：
  1. **統一溫潤色溫（Unified Warm Temperature）**：日間採溫潤宣紙（`#f5f1e8`），夜間採溫潤松煙玄墨（`#141311`，徹底禁用冷藍黑），確保全站塔羅、羅盤、紫微與飛白水墨在日夜兩態 100% 和諧融合。
  2. **單一品牌主軸（Single Dominant Signature — 宋代汝窯天青）**：品牌標誌、主按鈕、側欄選中、手機底欄選中、彈窗頂線與章節綴線 **全面統一為汝窯天青**（`--accent-brand`: `#2e5b55` 陽 / `#7cb2a8` 陰），徹底終結五色互打與三色旗幟條。
  3. **零濾鏡色偏水墨融紙**：純黑白水墨圖直接以原生 `mix-blend-mode: multiply`（陽）與 `mix-blend-mode: screen`（陰）自然融紙，禁用破壞白底的 `sepia / hue-rotate` 濾鏡。

---

## 2. VI 視覺識別（Visual Identity）

### 2.1 標誌系統（Song Ru-Celadon Enso-Taiji Pivot Mark）
- **圓相太極印（`BrandEmblem.tsx`）**：純平面宋代汝窯天青底（陽 `#2e5b55` / 陰深窯天青 `#3a6e66`）＋ 素白圓相太極 ＋ 一點淡陶朱樞點（`#d88a7d`）。夜間依然沉靜雅緻，絕不翻轉為刺眼黃塊。

### 2.2 《宋代五瓷・侘寂五行色典》（CIS v2.1 核心色系）

將命理核心的「**金、木、水、火、土**」直接以 **宋代五大名窯釉色（汝、鈞、哥、定、官）** 統一全站語意色，五色鎖定於相同的低彩度礦物色階（陽態明度一致、陰態柔光對齊），即使五色並排呈現也宛如宋瓷釉片色卡，零刺眼螢光與冷暖衝突：

| 五行 | 宋代名窯釉色雅名 | CSS 專屬變數 / 類別 | 陽・汝窯素宣（Yang） | 陰・松煙墨硯（Yin） | 文化意象與辨識度 |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **木** | **汝窯松青** *Ru-Celadon Pine* | `--wuxing-wood` / `.wuxing-wood` | `#366357` | `#7eb4a4` | 苔石松影、生發調和，與品牌天青主軸呼應 |
| **火** | **鈞窯赤陶** *Jun-Kiln Terracotta* | `--wuxing-fire` / `.wuxing-fire` | `#9f4438` | `#d4786b` | 窯變赤陶、柿渋古朱，溫潤明曜不刺眼 |
| **土** | **哥窯赭陶** *Ge-Kiln Warm Ochre* | `--wuxing-earth` / `.wuxing-earth` | `#8c6844` | `#c5a17b` | 金絲粗陶、厚德承載，溫潤大地砂岩色 |
| **金** | **定窯素金** *Ding-Kiln Pale Brass* | `--wuxing-metal` / `.wuxing-metal` | `#7d7054` | `#c9be9e` | 帶霧銀骨力的古白金，一眼區別於暖赭土 |
| **水** | **官窯玄靛** *Guan-Kiln Misty Indigo* | `--wuxing-water` / `.wuxing-water` | `#3b5568` | `#83a4ba` | 煙嵐遠山、靜水深流，非現代刺眼科技藍 |

### 2.3 《汝窯素宣 × 松煙墨硯》雙主題底紙與品牌主軸

| 語意角色 | CSS 變數 | 陽・汝窯素宣（Yang） | 陰・松煙墨硯（Yin `.theme-ink`） | 宋代器物與紙墨意象 |
| :--- | :--- | :---: | :---: | :--- |
| **底紙** | `--bg-page` | `#f5f1e8` | `#141311` | 澄心堂宣紙 ↔ 松煙玄墨 |
| **紙面** | `--bg-card` | `#fbf9f4` | `#1c1b18` | 素白紙箋 ↔ 玄硯素面（`box-shadow: none`） |
| **次紙面** | `--bg-card-elevated` | `#ebe5d9` | `#25231f` | 粗陶淺宣 ↔ 暖岩灰墨 |
| **主墨字** | `--text-main` | `#1f1e1c` | `#ece7de` | 松煙墨 ↔ 宣月素白 |
| **品牌主色／主鈕** | `--accent-brand` / `--btn-primary-bg` | `#2e5b55` | `#7cb2a8` / `#3a6e66` | **汝窯天青** ↔ **深窯秘色青瓷**（全站唯一互動主軸） |

### 2.3 高質感紋理與宋版刻本文字藝術
- **手作宣紙與石硯微粒（`body::before`）**：4 階有機噪點紙纖維（陽 `multiply 0.032` / 陰 `soft-light 0.038`），呈現溫潤紙感與粗陶肌理。
- **宋版刻本字藝**：五階字級（`.type-display` 寬字距 `0.08em`、`.type-heading` `0.06em`、`.type-body` `1.88` 行距、`.type-label`、`.type-meta`）、`.song-couplet-plate` 詩批刻本框與 `.vertical-seal-tag` 豎排卷次朱印。
- **全站零硬編碼色值漂移**：全站 14 大核心面板的圖表、進度條、紫微四化與八字量表皆已改接 CSS 語意變數，確保日夜切換處處和諧。
