# GENSHU | TAROT — 獨立塔羅 APP 與 Capacitor 原生打包架構規格書

> 檔案樹以 L0 `PROJECT_STATE.generated.md` 自動快照為準（core 12 檔含 quiz/ 4 檔、SettingsDrawer 在 views/）；本檔只保留分層原則。
> **子品牌名稱**：`GENSHU | TAROT`
> **視覺基準**：`v12.185` 曜石黑 × 鍛面香檳金渾天儀牌背 ＋ `v12.203` 全套 78 張無框重繪滿版 1909 偉特塔羅典藏牌面（`900×1539` `2:3`） ＋ `v12.209` CIS v7.5 官窯深花青靛（`#284664`）× 古茶金（`#c9a66b`）× 宣箋米白（`#f7f2e8`）
> **核心原則**：同源雙殼（Single Core, Dual Shell）—— 內嵌於 `AioliaKnight/GENSHU`（GENSHU · 玄樞）主站「塔羅」分頁與 `/tarot`，同時提供純淨獨立入口 `/tarot-app` 與完整 Capacitor（iOS / Android）原生相容架構。

---

## 1. 模組分層與獨立抽離邊界（`src/features/tarot/`）

為確保日後可將 `GENSHU | TAROT` 零重寫抽離為獨立 Repo、獨立 PWA 或 Capacitor 原生 App，所有塔羅 APP 程式碼嚴格劃分為五層：

```text
src/features/tarot/
├── core/                         # 純 TypeScript 引擎與資料庫出口（零 UI、零 Next.js、零 DOM 依賴）
│   ├── index.ts                  # 統一匯出塔羅原典 DB、tarotEngine、dailyTarotEngine、tarotDecisionEngine
│   ├── academyCurriculumDB.ts    # 圖像化逆位九式、四層解牌權重階梯、10 組雙元素、16 宮廷矩陣與提問改寫庫
│   ├── academyQuizDB.ts          # 132 題長度平衡 11 模式認證題庫、三階公正給分與確定性洗牌
│   ├── tarotAffirmationShadowDB.ts # 78 張每日肯定語、正位落地行動、逆位修復與陰影覺察提問
│   ├── achievements.ts           # 24 枚成就勳章、10 段 XP 等級、每日修煉任務與 0–100 精通指數
│   ├── flashcardSRS.ts           # 5 箱 Leitner/SM-2 間隔記憶排程與答錯自動回流 Box 0
│   ├── lunarRitual.ts            # 離線月相與四時辰聖殿問候運算
│   └── goldenDawnDecansDB.ts     # 黃金黎明 36 旬度完整資料與 78 張真牌三牌元素尊貴引擎
├── platform/                     # Web / PWA / Capacitor 跨平台適配層
│   ├── types.ts                  # Storage / Haptics / Share / Audio / AstroBridge 統一介面
│   ├── capacitorBridge.ts        # Capacitor 執行環境偵測、triggerHaptic() 觸覺回饋與原生插件安全掛鉤（無插件時自動降級）
│   ├── soundscapeEngine.ts       # 4 軌 AI 原聲無縫雙軌交叉淡入療癒配樂＋Web Audio 離線降級與 Media Session
│   └── webAdapter.ts             # 瀏覽器與 PWA 實作（localStorage、療癒聲景控制、PNG 匯出）
├── brand/                        # GENSHU | TAROT 專屬品牌資產元件
│   ├── TarotLogo.tsx             # 向量品牌字標（徽章版／橫式 GENSHU | TAROT／浮水印版）
│   └── TarotSplashLoader.tsx     # 四拍純平面官窯深花青靛（#284664）× 圓相太極 × 紅寶石樞眼啟動儀軌
├── views/                        # 五大 App 主頁面、學院互動實驗室與設定抽屜
│   ├── TodayView.tsx             # 今日：每日一牌 3D 翻牌、心情反思、連續打卡、快速情境開牌與呼吸環
│   ├── AtlasView.tsx             # 牌典：雙列極簡搜尋＋可收合篩選抽屜、78 張無框典藏牌、< lg createPortal 全螢幕詳情頁（含返回牌典與 popstate 手勢）、個人筆記與關聯牌
│   ├── AcademyView.tsx           # 學院：7 分頁學習中樞、今日太陽旬度速覽、11 模式可收合測驗與 8 維度段位考
│   ├── ReversedNineVisualSection.tsx  # 圖像化逆位九式 180° 互動翻轉＋四層解牌權重階梯＋元素尊貴互動區
│   ├── AcademyResourcesLab.tsx   # 提問改寫教練、本命主牌試算器、八大圖像符號庫與經典塔羅原典書單
│   ├── FlashcardLabSection.tsx   # 3D 間隔記憶翻卡（支援順序／隨機無重複洗牌與逆位視角）
│   ├── AchievementsSection.tsx   # 24 枚勳章殿堂、78 張熟練度熱度圖與每日任務
│   ├── LightningQuizPanel.tsx    # 60 秒限時閃電挑戰模式
│   ├── TripleSpreadQuizPanel.tsx # 三牌敘事整合測驗（支援三階合理給分）
│   ├── JournalView.tsx           # 日誌：占卜紀錄、復盤筆記、大/小牌與逆位比例、重複顯現牌（Stalker Cards）、Markdown/JSON 匯出
├── components/                   # 獨立擴充互動元件
│   ├── TarotMascotCompanion.tsx  # 三靈獸伴讀小劇場（同步主站靈獸與五分頁情境）
│   ├── QuickYesNoOracleCard.tsx  # 是非直覺快問單牌占卜（極性印記、應期、陰影提醒）
│   ├── PhysicalReadingLoggerPanel.tsx # 實體牌手動錄入面板（78 張搜尋、正逆位、實體牌組標籤）
│   ├── InteractiveCardFan.tsx     # 弧形扇面選牌與洗牌切牌互動元件（整合 triggerHaptic 觸覺回饋、鍵盤支援＋降動效無障礙）
│   ├── CardComparisonPanel.tsx    # 雙牌並列對照與四元素張力互動實驗室
│   └── GoldenDawnDecanLab.tsx     # 36 旬度互動黃道輪盤與三牌元素尊貴實戰引擎
│   └── SettingsDrawer.tsx        # 偏好設定、Supabase Auth（Google/Apple/Email）、法務直達與兩段清除本機資料
└── app/
    ├── standaloneConfig.ts       # 子品牌常數、Icon 路徑與 Capacitor 打包配置
    ├── AppSwitcherMenu.tsx       # 母子 APP 流暢切換選單（直客零外洩保護）
    ├── TarotProvider.tsx         # 設定、日誌、收藏、錯題、SRS、聲景、?tab= / ?card= 深層連結與 PlatformAdapter Context
    └── TarotAppShell.tsx         # 完整五分頁 APP 殼層（`fixed inset-0` 零底欄留白＋專注模式＋原生 4.8 防護）
```

### 母子站 CIS v7.5 視覺銜接規範（`v12.191`）
- **品牌標誌（`TarotLogo` / `public/tarot/brand/`）**：嚴格承襲母站 `GENSHU_ENSO_PATH` ＋ `GENSHU_TAIJI_PATH` 純平面刀筆圓相太極，外加宋代比例塔羅牌框與上下四芒引導星（茶金 `#c9a66b`），陽眼升級為純平面 **金框圓形切面紅寶石樞眼（`#b82931` / `#871b22` / `#e8949a` 三色純平面切面 ＋ 中心四芒星芒，底色星夜深靛 `#182635`、外環母站圓相弧與上下弦月八芒星）**，底色採用官窯深花青靛（`#284664`）主色與松煙黑金（`#141311`）典藏副色。
- **零陰影雙主題自適應（陽・汝窯素宣 ／ 陰・松煙墨硯）**：`TarotAppShell` 與五大頁面（`TodayView`、`AtlasView`、`AcademyView`、`JournalView`、`SettingsDrawer`、`TarotSplashLoader`）全面使用母站語意 CSS 變數（`--bg-page`、`--bg-card`、`--bg-card-elevated`、`--bg-reading-well`、`--text-main`、`--border-subtle`、`--accent-starlight`、`--accent-gold`、`--accent-cinnabar`、`--accent-jade`）與官方容器類別（`surface-card`、`surface-elevated`、`antique-frame`、`editorial-callout`、`tag-slip`、`pill-indigo`、`pill-gold`），徹底消除硬編碼黑底／暖琥珀斷層；獨立入口 `/tarot-app` 另附返回母站連結與即時陽／陰切換鈕。

### 獨立入口與主站雙殼對照

| 入口路徑 | 模式 | 說明 |
| :--- | :--- | :--- |
| 主站「塔羅」分頁 ／ `/tarot` | `mode="embedded"` | 透過 `<TarotPanel>` 直接掛載 `<TarotAppShell>`，自動注入主站本命盤（`natalTarot` / `natalChart`）作為可選星盤共振插槽 |
| `/tarot-app` | `mode="standalone"` | 零主站殼層、零八字／紫微外框，直接掛載獨立 `<TarotAppShell>` 並對接專屬 `/tarot-app/manifest.webmanifest` |

---

## 2. Capacitor（iOS / Android）原生相容 6 大工程不變量

所有位於 `src/features/tarot/` 與 `src/app/tarot-app/` 的程式碼必須嚴格遵守以下六條規則，以確保 `output: "export"` 靜態匯出與 `npx cap sync` 零阻礙：

1. **100% 客戶端確定性引擎直呼（Zero API Dependency）**：
   - 抽牌、補牌、二選一決策、每日一牌、牌面互動、卡巴拉生命之樹與所有原典分析，一律於前端直接呼叫 `drawTarotSpread` 等確定性引擎，嚴禁依賴 `fetch("/api/tarot")`，確保飛航模式與 `capacitor://localhost` 下 0ms 離線運作。
2. **禁止直接操作瀏覽器原生 API**：
   - 所有儲存、震動、分享、音效皆須經過 `TarotPlatformAdapter`：
     - **Storage**：Web 使用 `localStorage`；Capacitor 掛接 `@capacitor/preferences`（避免 iOS WKWebView 清除快取導致日誌遺失）。
     - **Haptics**：Web 安全呼叫 `navigator.vibrate`；Capacitor 掛接 `@capacitor/haptics`。
     - **Share**：Web 使用 `navigator.share` / 下載 PNG；Capacitor 掛接 `@capacitor/filesystem` + `@capacitor/share`。
     - **Splash & StatusBar**：啟動完成後通知 `@capacitor/splash-screen` 隱藏原生啟動頁並設定深曜石狀態列（`#0C0B0A`）。
3. **Static Export 友善（無 Server-Only 依賴）**：
   - 禁止在 `src/features/tarot/` 內引入 `next/image`、`next/headers`、`cookies` 或伺服器端資料庫模組；圖片統一採用原生 `<img>` 與可設定之 `assetBasePath`。
4. **行動端原生安全區與手勢保護**：
   - 底部五分頁導覽列與全螢幕彈窗一律套用 `padding-bottom: env(safe-area-inset-bottom)`；牌桌與牌卡啟用 `touch-action: manipulation` 與 `select-none`。
5. **全靜態資源自包含**：
   - 78 張 `public/tarot/*.jpg`（`v12.188`）、牌背 `public/tarot/card-back.png`（`v12.185`）與品牌圖示 `public/tarot/brand/app-icon-*.png` 皆為本地靜態資源，支援全離線瀏覽。
6. **獨立打包配置範本（`capacitor.config.ts`）**：

```ts
// 未來抽離獨立打包時使用之標準 Capacitor 設定範本
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.genshu.tarot",
  appName: "GENSHU | TAROT",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: false,
      backgroundColor: "#0C0B0A",
      showSpinner: false,
    },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#0C0B0A",
    },
  },
};

export default config;
```

---

## 3. 現行正式能力與系統邊界（Diátaxis Reference）

> **即時檔案樹與最新計數**請見自動生成快照 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md)；**逐版演進歷程**統一歸檔於 [`CHANGELOG.md`](../CHANGELOG.md)，本規格書僅保留現行生效之架構設計。

- **視覺與牌面資產**：78 張無框滿版重繪 1909 偉特牌面（`900×1539` `2:3` `public/tarot/*.jpg`）、客製渾天儀牌背（`card-back.png`）、CIS v7.5 官窯深花青靛（`#284664`）× 古茶金（`#c9a66b`）× 宣箋米白（`#f7f2e8`）雙主題語意變數，以及 4 軌 AI 原聲無縫交叉淡入療癒配樂＋儀式音效（`public/tarot/audio/*.mp3`）。
- **純淨獨立體驗與行動端人體工學**：獨立入口 `/tarot-app` 採用 `fixed inset-0 overscroll-none` 與五分頁（今日／占卜／牌典／學院／日誌）；桌面端以 `lg:grid-cols-[1fr_auto_1fr]` 精準置中主導覽；`AtlasView` 在 `< lg` 行動端透過 `createPortal`（`z-[90]` 詳情頁、`z-[95]` 燈箱）提供高對比常駐「返回牌典」頁首與原生 `popstate` 返回手勢，並支援 `?tab=atlas` / `?card=<id>` 深層連結與 `/tarot-app/cards/[cardId]` 常駐「返回牌典查詢」列；透過 `hasParentHost` 確保直客零主站資訊外洩，並完整支援免登入離線使用。
- **核心知識庫與學院系統**：78/78 是非時機盲點庫（`tarotYesNoTimingDB.ts`）、78/78 每日肯定語與陰影提問庫（`tarotAffirmationShadowDB.ts`）、黃金黎明 36 旬度 Book T（`goldenDawnDecansDB.ts`）、132 題 11 模式零套話認證題庫（`academyQuizDB.ts`，含三階合理給分與 8 維度段位考）、5 箱 3D 翻卡與 24 枚成就勳章。
- **帳號、雲端同步與雙商店合規**：對接 Supabase Single GENSHU ID（Google / Apple / Email Magic Link）與 PostgreSQL RLS 雲端金庫；OAuth 透過 `genshu_auth_return_to` `SameSite=Lax` Cookie 精準返回 `/tarot-app`；原生 Capacitor 環境自動隱藏網頁 Google OAuth（Apple 4.8），並內建 `/privacy`・`/terms`・`/support` 與兩段確認清除資料（Apple 5.1.1(v)）。
- **母子站單一事實來源（SSOT）與 SEO／GEO**：
  - `src/lib/seoRoutes.ts` 集中定義 `SITE_RELEASE_LASTMOD`、`STANDALONE_CHILD_APPS`、`buildTarotAppJsonLd()` 與 `buildTarotCardJsonLd()`，由 `sitemap.ts`、`robots.ts`、`llms.txt`、`llms-full.txt`、`/tarot-app/page.tsx`、`/tarot-app/opengraph-image.tsx` 與 78 張靜態預渲染牌典頁（`/tarot-app/cards/[cardId]/page.tsx`）統一消費。
  - 所有編輯紅線與防漂移規則由 `src/features/tarot/AGENTS.md`、`npm run tarot:audit` 與 `npm run sync:audit` 強制把關（零 Emoji、零宿命恐嚇、零技術術語、零開源來源外洩）。
