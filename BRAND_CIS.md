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

### 2.2 《五方正色・宋瓷五行色典》（CIS v2.3 高辨識柔美版）

依循《黃帝內經》五方五色正統（**木青綠、火赤朱、土暖赭黃、金月銀白、水花青藍**），徹底拉開土、金、木、水、火的色相角與冷暖對比，同時維持宋代絹本設色的柔美低刺眼度與日夜 WCAG AA/AAA 辨識度：

| 五行 | 宋代和色雅名 | 色相與冷暖辨識 | CSS 專屬變數 / 類別 | 陽・汝窯素宣 | 陰・松煙墨硯 |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **木** | **若竹松綠** *Bamboo Moss Green* | 純正草木綠（139°，與水相距 70°） | `--wuxing-wood` / `.wuxing-wood` | `#3b7a4f` | `#7bc490` |
| **火** | **鈞窯淡朱** *Jun-Kiln Coral Cinnabar* | 柔美珊瑚朱紅（4°） | `--wuxing-fire` / `.wuxing-fire` | `#c24c44` | `#e8847a` |
| **土** | **哥窯暖赭** *Ge-Kiln Golden Ochre* | 溫暖大地赭黃（35°） | `--wuxing-earth` / `.wuxing-earth` | `#9d6a24` | `#dfb26b` |
| **金** | **定窯月銀** *Ding-Kiln Moonlit Silver* | 冷調無彩鉑銀白（徹底區隔暖赭土） | `--wuxing-metal` / `.wuxing-metal` | `#626773` | `#d2d7e0` |
| **水** | **官窯花青** *Guan-Kiln Mineral Indigo* | 清澄山水靛藍（208°） | `--wuxing-water` / `.wuxing-water` | `#2e618d` | `#76b3e2` |

### 2.3 《汝窯素宣 × 松煙墨硯》雙主題底紙與柔美天青主軸

| 語意角色 | CSS 變數 | 陽・汝窯素宣（Yang） | 陰・松煙墨硯（Yin `.theme-ink`） | 宋代器物與紙墨意象 |
| :--- | :--- | :---: | :---: | :--- |
| **底紙** | `--bg-page` | `#f6f3ec` | `#161513` | 清潤素宣 ↔ 柔潤松煙墨 |
| **紙面** | `--bg-card` | `#fdfcf9` | `#1f1d1a` | 柔白玉箋 ↔ 暖玉墨硯（絲絨細邊、零厚陰影） |
| **次紙面** | `--bg-card-elevated` | `#f0ebe2` | `#282521` | 溫潤淺宣 ↔ 溫岩淺硯 |
| **主墨字** | `--text-main` | `#292623` | `#ede8df` | 松煙柔墨 ↔ 月華柔白 |
| **品牌主色／主鈕** | `--accent-brand` / `--btn-primary-bg` | `#3c6e67` | `#87bcb2` / `#447971` | **天青軟玉** ↔ **深窯柔青**（全站唯一互動主軸） |

### 2.3 高質感紋理與宋版刻本文字藝術
- **手作宣紙與石硯微粒（`body::before`）**：4 階有機噪點紙纖維（陽 `multiply 0.032` / 陰 `soft-light 0.038`），呈現溫潤紙感與粗陶肌理。
- **宋版刻本字藝**：五階字級（`.type-display` 寬字距 `0.08em`、`.type-heading` `0.06em`、`.type-body` `1.88` 行距、`.type-label`、`.type-meta`）、`.song-couplet-plate` 詩批刻本框與 `.vertical-seal-tag` 豎排卷次朱印。
- **全站零硬編碼色值漂移**：全站 14 大核心面板的圖表、進度條、紫微四化與八字量表皆已改接 CSS 語意變數，確保日夜切換處處和諧。
