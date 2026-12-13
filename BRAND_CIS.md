# BRAND_CIS.md — GENSHU · 天機玄樞 品牌識別系統規範書（CIS v3.3）

> **「雨過天青雲破處，去繁存真謂之樞。」**
> **GENSHU · 天機玄樞** — *Song Dynasty Ru-Ware Celadon × Japanese Wabi-Sabi Ink*

---

## 1. MI 理念識別（Mind Identity）

- **品牌全稱**：**GENSHU · 天機玄樞**
- **核心設計哲學**：融合 **宋代美學（汝窯天青 × 澄心堂溫潤古宣 × 宋版刻本字藝）** 與 **日式侘寂（素樸紙肌紋理 × 間 Ma 留白 × 護眼低反光長文閱讀體驗）**。
- **三大色彩鐵律**：
  1. **護眼降白・溫潤紙階（Anti-Glare Warm Xuan Paper）**：日間以溫潤古宣（`#e8e1d5`）作底紙、暖素宣箋（`#f3ede2`）作主卡、淺麻書函（`#e8e0d2`／`#eae2d4`）作閱讀紙井，徹底消除刺眼純白大塊面與盒中盒白底堆疊；夜間採深潤松煙玄墨（`#131210`）與暖玉墨硯（`#1c1a17`），日夜兩態皆能長時間專注閱讀。
  2. **單一品牌主軸（Single Dominant Signature — 宋代汝窯天青）**：品牌標誌、主按鈕、側欄選中、手機底欄選中、彈窗頂線與章節綴線 **全面統一為汝窯天青**（`--accent-brand`: `#3c6e67` 陽 / `#87bcb2` 陰），徹底終結五色互打與三色旗幟條。
  3. **零濾鏡色偏水墨融紙**：純黑白水墨圖直接以原生 `mix-blend-mode: multiply`（陽）與 `mix-blend-mode: screen`（陰）自然融紙，禁用破壞白底的 `sepia / hue-rotate` 濾鏡。

---

## 2. VI 視覺識別（Visual Identity）

### 2.1 標誌系統（Song Ru-Celadon Enso-Taiji Pivot Mark）
- **圓相太極印（`BrandEmblem.tsx`）**：純平面宋代汝窯天青底（陽 `#3c6e67` / 陰深窯天青 `#447971`）＋ 素白圓相太極 ＋ 一點淡陶朱樞點（`#d88a7d`）。夜間依然沉靜雅緻，絕不翻轉為刺眼黃塊。

### 2.2 《五方正色・宋瓷五行色典》（CIS v2.3+ 高辨識柔美版）

依循《黃帝內經》五方五色正統（**木青綠、火赤朱、土暖赭黃、金月銀白、水花青藍**），徹底拉開土、金、木、水、火的色相角與冷暖對比，同時維持宋代絹本設色的柔美低刺眼度與日夜 WCAG AA/AAA 辨識度：

| 五行 | 宋代和色雅名 | 色相與冷暖辨識 | CSS 專屬變數 / 類別 | 陽・溫潤古宣 | 陰・松煙墨硯 |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **木** | **若竹松綠** *Bamboo Moss Green* | 純正草木綠（139°，與水相距 70°） | `--wuxing-wood` / `.wuxing-wood` | `#3b7a4f` | `#7bc490` |
| **火** | **鈞窯淡朱** *Jun-Kiln Coral Cinnabar* | 柔美珊瑚朱紅（4°） | `--wuxing-fire` / `.wuxing-fire` | `#c24c44` | `#e8847a` |
| **土** | **哥窯暖赭** *Ge-Kiln Golden Ochre* | 溫暖大地赭黃（35°） | `--wuxing-earth` / `.wuxing-earth` | `#9d6a24` | `#dfb26b` |
| **金** | **定窯月銀** *Ding-Kiln Moonlit Silver* | 冷調無彩鉑銀白（徹底區隔暖赭土） | `--wuxing-metal` / `.wuxing-metal` | `#626773` | `#d2d7e0` |
| **水** | **官窯花青** *Guan-Kiln Mineral Indigo* | 清澄山水靛藍（208°） | `--wuxing-water` / `.wuxing-water` | `#2e618d` | `#76b3e2` |

### 2.3 《溫潤古宣 × 松煙墨硯》四階紙面與閱讀墨色（CIS v3.1 護眼專注版）

| 語意角色 | CSS 變數 | 陽・溫潤古宣（Yang） | 陰・松煙墨硯（Yin `.theme-ink`） | 宋代器物與紙墨意象 |
| :--- | :--- | :---: | :---: | :--- |
| **底紙畫布** | `--bg-page` | `#e8e1d5` | `#131210` | 溫潤古宣 ↔ 深潤松煙墨（降白護眼底台） |
| **主紙面卡片** | `--bg-card` | `#f3ede2` | `#1c1a17` | 暖素宣箋 ↔ 暖玉墨硯（1px 清晰界線、零厚陰影） |
| **次紙面／閱讀紙井** | `--bg-card-elevated` / `--bg-reading-well` | `#e8e0d2` / `#eae2d4` | `#26231f` / `#23201c` | 淺麻書函 ↔ 溫岩墨井（巢狀卡片自動降白階） |
| **主墨字** | `--text-main` | `#211e1b` | `#f0ebe2` | 松煙濃墨 ↔ 月華柔白（高對比主標） |
| **內文墨字** | `--text-secondary` | `#3c362f` | `#d6cfc3` | 墨韻正楷 ↔ 素箋銀白（長文專注閱讀色） |
| **輔註墨字** | `--text-muted` | `#595249` | `#aba397` | 遠山深灰 ↔ 煙嵐銀灰（WCAG AA+ 清晰註記） |
| **品牌主色／主鈕** | `--accent-brand` / `--btn-primary-bg` | `#3c6e67` | `#87bcb2` / `#447971` | **天青軟玉** ↔ **深窯柔青**（全站唯一互動主軸） |

### 2.4 巢狀降白階與宋版刻本閱讀排版系統
- **巢狀卡片自動降階（`.surface-card .surface-card` / `.antique-frame .surface-card`）**：內嵌卡片自動切換至 `--bg-reading-well` 淺麻閱讀紙井，全站 11 大模組徹底杜絕「白底包白底」視覺疲勞。
- **專注閱讀紙井（`.reading-well` / `.reading-well-accent`）**：搭配 `1.85–1.92` 舒適行距與 `--text-secondary` 高對比墨色，讓長文論斷、合盤劇本與古籍白話解讀一目了然。
- **手作宣紙與石硯微粒（`body::before`）**：4 階有機噪點紙纖維（陽 `multiply 0.032` / 陰 `soft-light 0.038`），呈現溫潤紙感與粗陶肌理。
- **全站零硬編碼色值漂移**：全站 14 大核心面板的圖表、進度條、紫微四化與八字量表皆接軌 CSS 語意變數，確保日夜切換處處和諧。

### 2.5 《宋版書簽與官窯釉標統一規範》（CIS v3.3）
- **統一 `6px` 古籍書簽輪廓**：全站 `.pill-brand/gold/cinnabar/jade/indigo/ochre`、`.wuxing-*` 與 `.tag-neutral/verdict/slip/metric` 全面收斂為 `6px` 宋版書簽圓角（自動接管舊版 `rounded-full` 膠囊），消除塑膠圓丸與方簽混用感。
- **同源宣紙底染 × 礦物細框**：所有彩色書簽改以 `color-mix(in srgb, var(--accent-*) 8.5–9.5%, var(--bg-card))`（陽）／`14% + --bg-card-elevated`（陰）融紙調色，使五色礦物釉標共享一致的宣紙底韻與 `tabular-nums` 精準數字排版。
- **四階視覺權重分明**：`tag-neutral`（素箋中性書簽，承載 60%+ 輔助資訊）、`tag-slip`（古籍書簽）、`tag-verdict`（`2.5px` 左書脊定調主籤）、`tag-metric`（等寬數值精算籤）與 `.seal-stamp`（宋體細線朱印）。
