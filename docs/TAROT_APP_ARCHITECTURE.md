# GENSHU | TAROT — 獨立塔羅 APP 與 Capacitor 原生打包架構規格書

> **子品牌名稱**：`GENSHU | TAROT`
> **視覺基準**：`v12.185` 曜石黑 × 鍛面香檳金渾天儀牌背 ＋ `v12.203` 全套 78 張無框重繪滿版 1909 偉特塔羅典藏牌面（`800×1200` `2:3`） ＋ `v12.209` CIS v7.5 官窯深花青靛（`#284664`）× 古茶金（`#c9a66b`）× 宣箋米白（`#f7f2e8`）
> **核心原則**：同源雙殼（Single Core, Dual Shell）—— 內嵌於 `mingli-studio` 主站「塔羅」分頁與 `/tarot`，同時提供純淨獨立入口 `/tarot-app` 與完整 Capacitor（iOS / Android）原生相容架構。

---

## 1. 模組分層與獨立抽離邊界（`src/features/tarot/`）

為確保日後可將 `GENSHU | TAROT` 零重寫抽離為獨立 Repo、獨立 PWA 或 Capacitor 原生 App，所有塔羅 APP 程式碼嚴格劃分為五層：

```text
src/features/tarot/
├── core/                         # 純 TypeScript 引擎與資料庫出口（零 UI、零 Next.js、零 DOM 依賴）
│   ├── index.ts                  # 統一匯出塔羅原典 DB、tarotEngine、dailyTarotEngine、tarotDecisionEngine
│   ├── academyCurriculumDB.ts    # 圖像化逆位九式、四層解牌權重階梯、10 組雙元素、16 宮廷矩陣與提問改寫庫
│   ├── academyQuizDB.ts          # 102 題長度平衡 11 模式認證題庫、三階公正給分與確定性洗牌
│   ├── achievements.ts           # 24 枚成就勳章、10 段 XP 等級、每日修煉任務與 0–100 精通指數
│   ├── flashcardSRS.ts           # 5 箱 Leitner/SM-2 間隔記憶排程與答錯自動回流 Box 0
│   ├── lunarRitual.ts            # 離線月相與四時辰聖殿問候運算
│   └── goldenDawnDecansDB.ts     # 黃金黎明 36 旬度完整資料與 78 張真牌三牌元素尊貴引擎
├── platform/                     # Web / PWA / Capacitor 跨平台適配層
│   ├── types.ts                  # Storage / Haptics / Share / Audio / AstroBridge 統一介面
│   ├── capacitorBridge.ts        # Capacitor 執行環境偵測與原生插件安全掛鉤（無插件時自動降級）
│   ├── soundscapeEngine.ts       # 3 軌 AI 原聲無縫雙軌交叉淡入療癒配樂＋Web Audio 離線降級與 Media Session
│   └── webAdapter.ts             # 瀏覽器與 PWA 實作（localStorage、療癒聲景控制、PNG 匯出）
├── brand/                        # GENSHU | TAROT 專屬品牌資產元件
│   ├── TarotLogo.tsx             # 向量品牌字標（徽章版／橫式 GENSHU | TAROT／浮水印版）
│   └── TarotSplashLoader.tsx     # 四拍純平面官窯深花青靛（#284664）× 圓相太極 × 紅寶石樞眼啟動儀軌
├── views/                        # 五大 App 主頁面、學院互動實驗室與設定抽屜
│   ├── TodayView.tsx             # 今日：每日一牌 3D 翻牌、心情反思、連續打卡、快速情境開牌與呼吸環
│   ├── AtlasView.tsx             # 牌典：全頁式 78 張無框典藏牌、個人筆記、同數／四元素關聯牌與大小字切換
│   ├── AcademyView.tsx           # 學院：4 分頁學習中樞、11 模式可收合測驗、思維提示與 8 維度段位考
│   ├── ReversedNineVisualSection.tsx  # 圖像化逆位九式 180° 互動翻轉＋四層解牌權重階梯＋元素尊貴互動區
│   ├── AcademyResourcesLab.tsx   # 提問改寫教練、本命主牌試算器、八大圖像符號庫與經典書單／開源資源
│   ├── FlashcardLabSection.tsx   # 3D 間隔記憶翻卡（支援順序／隨機無重複洗牌與逆位視角）
│   ├── AchievementsSection.tsx   # 24 枚勳章殿堂、78 張熟練度熱度圖與每日任務
│   ├── LightningQuizPanel.tsx    # 60 秒限時閃電挑戰模式
│   ├── TripleSpreadQuizPanel.tsx # 三牌敘事整合測驗（支援三階合理給分）
│   ├── JournalView.tsx           # 日誌：占卜紀錄、復盤筆記、大/小牌與逆位比例、重複顯現牌（Stalker Cards）、Markdown/JSON 匯出
├── components/                   # 獨立擴充互動元件
│   ├── TarotMascotCompanion.tsx  # 三靈獸伴讀小劇場（同步主站靈獸與五分頁情境）
│   ├── CustomSpreadStudio.tsx    # 自訂 1–7 牌位牌陣工坊（範本、持久化、抽牌與一鍵存日誌）
│   ├── QuickYesNoOracleCard.tsx  # 是非直覺快問單牌占卜（極性印記、應期、陰影提醒）
│   ├── PhysicalReadingLoggerPanel.tsx # 實體牌手動錄入面板（78 張搜尋、正逆位、實體牌組標籤）
│   ├── FreeformTabletopStudio.tsx # 自由桌面直覺抽牌（逐張抽牌、一鍵抽補牌、整桌存日誌）
│   ├── InteractiveCardFan.tsx     # 弧形扇面選牌與洗牌切牌互動元件（鍵盤支援＋降動效無障礙）
│   ├── CardComparisonPanel.tsx    # 雙牌並列對照與四元素張力互動實驗室
│   └── GoldenDawnDecanLab.tsx     # 36 旬度互動黃道輪盤與三牌元素尊貴實戰引擎
│   └── SettingsDrawer.tsx        # 偏好設定、Supabase Auth（Google/Apple/Email）、法務直達與兩段清除本機資料
└── app/
    ├── standaloneConfig.ts       # 子品牌常數、Icon 路徑與 Capacitor 打包配置
    ├── AppSwitcherMenu.tsx       # 母子 APP 流暢切換選單（直客零外洩保護）
    ├── TarotProvider.tsx         # 設定、日誌、收藏、錯題、SRS、聲景與 PlatformAdapter Context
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

## 3. 四階段演進路線

- **Phase 1（`v12.189`）**：完成 `GENSHU | TAROT` 品牌 LOGO／App Icon 套組、`TarotSplashLoader` 啟動動畫、`src/features/tarot/` 解耦架構、Capacitor `platform/` 適配層、移除 `fetch("/api/tarot")` 改為 100% 本地直呼、五分頁 `TarotAppShell`、全頁 78 張牌典 `AtlasView`、今日首頁 `TodayView`、基礎學院與日誌視圖，以及 `/tarot-app` 獨立入口與專屬 Manifest。
- **Phase 2（`v12.190`）**：升級三步引導式占卜工作流、提問教練、3D 正反面翻牌動效與 `9:16`／`4:5` 典藏分享圖卡匯出。
- **Phase 3（`v12.191`）**：充實 `AcademyView` 六大系統教學模組、大阿爾克那「愚人之旅」互動軸、四元素／宮廷牌矩陣與互動認牌測驗。
- **Phase 4（`v12.192`）**：充實 `JournalView` 復盤筆記、應驗標記、近 30 天元素與常抽牌統計、JSON 匯出／匯入備份與獨立抽離腳本定型。

## Mobile-First UI/UX & Feature Architecture (`v12.197`)
- **Shell & Safe-Area Ergonomics**: `TarotAppShell` uses `min-h-dvh`, a sticky single-row header (`56px + env(safe-area-inset-top)`) that never wraps on 360px viewports, and a fixed `60px + env(safe-area-inset-bottom)` 5-tab bar (`今日` / `占卜` / `牌典` / `學院` / `日誌`).
- **Atlas Master-Detail Scrolling**: `AtlasView` eliminates nested mobile scroll containers. On `< lg`, the 78-card collection scrolls natively with a sticky search/suit/element/favorites toolbar (`16px` input font to prevent iOS Safari auto-zoom), and tapping any card opens a full-height sheet (`overscroll-contain`, body scroll lock, prev/next card steppers, upright/reversed flip, bookmarking, and direct divination CTA). On `lg+`, the detail inspector remains sticky beside the collection.
- **Cross-Tab Persistence & Features**: `TarotProvider` persists bookmarked cards (`genshu_tarot_app_favorites_v1`) and Academy quiz statistics (`genshu_tarot_app_quiz_v1`) via `TarotPlatformAdapter`, and exposes `openAtlasCard` / `openAtlasSuit` for seamless cross-tab navigation across `TodayView`, `DailyTarotCard`, `AcademyView`, and `JournalView`.

## Sovereign Standalone vs. Seamless Parent Bridge (`v12.198`)
- **Zero Parent-App Leaks for Direct Visitors**: `TarotProvider` computes `hasParentHost` (`true` in `embedded` mode or when arriving via `/tarot-app?from=genshu` persisted in `sessionStorage`, then cleaning the URL bar to `/tarot-app`). Direct visitors to `/tarot-app` never see parent-app switchers, links to Bazi/Ziwei/Natal, or parent-app copy.
- **Immersive Ritual Layer**: `lunarRitual.ts` computes offline moon phase & time-of-day sanctuary greetings; `DailyTarotCard` uses CSS 3D physical card-flip with Web Audio SFX & haptics; `TodayView` features a concentric breathing ring; `TarotAppShell` renders a floating cross-tab soundscape companion bar whenever healing audio is playing.
- **Ceremonial Launch Ritual (`v12.199`)**: `TarotSplashLoader` choreographs a 4-beat pure-flat CIS v7.5 sequence (viewport corner bezel brackets, dual counter-rotating 12-tick astrolabe rings, SVG `stroke-dashoffset` tarot card frame trace, Enso unfurl, circular ruby awakening pulse, typographic lockup with live offline lunar whisper, and hairline progress rule) on `100dvh` with instant tap-to-enter.

## Academy Quiz Bank, Focus Mode & Hybrid AI Audio (`v12.200`)
- **Academy & 4-Mode Quiz Engine (`academyQuizDB.ts`, `AcademyView.tsx`)**: Reorganized into 4 mobile-friendly tabs (`牌組結構` / `提問牌陣` / `正逆心法` / `互動測驗`) featuring Ace–X numerology, Court Card roles, 4-element synergy dynamics, 1-tap spread launchers, mastery rank progression (`見習觀星者` → `牌面覺察師` → `偉特解讀師` → `玄樞塔羅大師`), and 4 quiz modes (`visual`, `meaning`, `scenario`, `element`) with 8 curated upright/reversed scenario questions.
- **Sanctuary Focus Mode & Daily Streak (`TarotProvider.tsx`, `TarotAppShell.tsx`, `TodayView.tsx`)**: Added 1-tap fullscreen `focusMode` (hiding header and bottom navigation with a floating exit pill) and persisted daily ritual streak (`genshu_tarot_daily_streak_v1`) displayed in the lunar sanctuary header.
- **Hybrid AI-Audio-First Soundscape Engine (`soundscapeEngine.ts`, `public/tarot/audio/`)**: Serves AI-generated, loudnorm-mastered seamless MP3 assets (`singing_bowl.mp3` 60s loop, `sfx-chime.mp3` ritual chime) with smooth fade-in/out and live volume control, automatically falling back to offline Web Audio synthesis for additional tracks/SFX or offline edge cases (`SW v35`).

## Borderless Card Framing & Streamlined User Journey (`v12.201`)
- **Zero Double-Frame Artwork**: Removed all redundant CSS borders and padded card wrappers around tarot artwork across all 13 parent & child components so the ornate baked-in card borders render edge-to-edge at true `2:3` proportions (`DailyTarotCard` enlarged to `176px`, `AtlasView` upgraded to borderless `grid-cols-2` mobile cards).
- **Meaningful Daily Reflection & Direct Intent Flow**: Replaced one-click boilerplate "Save to Journal" and generic "Extend Divination" buttons with an inline mood-tag + 1-line reflection bar inside `DailyTarotCard` (auto-upserted per day via `upsertDailyJournalEntry`) and a direct question + spread intent launcher on `TodayView` (`SW v36`).

## Advanced 6-Mode Quiz Engine & Monograph Atlas (`v12.202`)
- **6-Mode, 3-Tier Exam System (`academyQuizDB.ts`, `AcademyView.tsx`)**: Expanded to 16 high-confusion scenario cases, 10 dual-card combination questions, 12 Rider-Waite symbolism/astrology/Kabbalah questions, same-suit/same-number blind-ID and reversed-nuance modes, a 10-question mixed Sprint Exam (`S/A/B/C` report card), and a persisted Mistake Notebook (`genshu_tarot_academy_mistakes_v1`).
- **Monograph Typography & Study Tools (`AtlasView.tsx`)**: Added 4-cell hairline metadata table, pull-quote essence, separated keyword chips, `標準/大字` reading size toggle, per-card personal study notes (`genshu_tarot_atlas_notes_v1`), automatic Related Cards cross-reference strip (4-element same-number or Fool's Journey neighbors), random study card trigger, and 1-tap summary copy (`SW v37`).

## Full-Bleed Raw Redrawn 78-Card Deck (`v12.203`)
- **Unframed Full-Bleed Artwork**: Replaced all 78 front card images in `public/tarot/*.jpg` with the original borderless redrawn (`raw`) artwork standardized to `800×1200` (`2:3` progressive JPEG, including clean full-bleed trim on `major-2` and `major-12`), bumped cache busting to `?v=12203` and `SW v38` while preserving the custom `card-back.png`.

### v12.204 學院間隔記憶（SRS）與 62 題認證級題庫
- **間隔記憶翻卡系統**（`src/features/tarot/core/flashcardSRS.ts`、`FlashcardLabSection.tsx`）：實作 5 箱 Leitner/SM-2 排程演算法（`genshu_tarot_srs_v1`），搭配 3D 無框滿版 raw 牌面翻轉、盲卡／逆位切換與五大牌組熟練度統計。
- **8 模式測驗與 7 維度段位考**（`academyQuizDB.ts`、`AcademyView.tsx`）：精編題庫擴充至 62 題（個案實戰 20、象徵星象 16、雙牌組合 10、牌位尊貴 8、宮廷人物 8），並整合 78 張動態盲測與錯題本。

### v12.205 成就勳章殿堂、60 秒閃電考與 FSRS 錯題回流
- **遊戲化成就與任務引擎**（`src/features/tarot/core/achievements.ts`、`AchievementsSection.tsx`）：16 枚分級成就勳章、8 段 XP 等級進度、每日 3 項修煉任務、78 張 SRS 熟練度熱度圖與即時解鎖 Toast。
- **限時閃電挑戰與錯題自動回流**（`LightningQuizPanel.tsx`、`flashcardSRS.ts`）：新增 60 秒限時盲測／逆位衝刺模式，並於全題型答錯時自動呼叫 `enqueueCardMistakeInSRS` 將該牌推回 Box 0 優先複習。

### v12.206 76 題大師級題庫、24 枚勳章與 0–100 精通指數
- **大師級題庫擴充**（`academyQuizDB.ts`）：共 76 題精編認證題（個案 24、象徵／旬度／卡巴拉 19、雙牌 13、牌位／元素尊貴 12、宮廷 8）。
- **進階成就系統**（`achievements.ts`、`AchievementsSection.tsx`）：擴充至 24 枚勳章與 10 段 XP 等級，加入 `computeMasteryScore`（0–100 精通指數）與最多 3 枚置頂勳章展示。

### v12.207 心理計量長度平衡、選項洗牌、分組導航與三牌敘事題庫
- **防猜題校正**（`academyQuizDB.ts`）：將 76 題舊庫與新增 10 題三牌庫全面完成選項長度平衡（正解為最長由 100% 降至 4.7%）並加入 `shuffleOptionsDeterministic` 洗牌函式。
- **三牌敘事與 10 模式分組導航**（`TripleSpreadQuizPanel.tsx`、`AcademyView.tsx`）：精編總數 86 題，測驗導航改為「基礎記憶／牌陣實戰／認證挑戰」三組清晰排版。

### v12.208 AI 原聲擴充與雙軌無縫連續播放引擎
- **雙 AI 療癒母帶**（`public/tarot/audio/`）：`singing_bowl.mp3`（頌缽靜心）＋新增 `starlight_pad.mp3`（《Midnight Arcana》3 分鐘五聲豎琴弦樂冥想原聲）。
- **無縫播放架構**（`soundscapeEngine.ts`、`TarotProvider.tsx`）：雙 `<audio>` A/B Ping-Pong 3.5 秒等功率交叉淡入淡出、`navigator.mediaSession` 鎖屏控制、`visibilitychange` 防中斷自動恢復與自動連播狀態同步。

### v12.209 CIS v7.5 宋瓷品牌色校準與「逆位解讀九式」
- **色彩一致化**：全面以 `BRAND_CIS.md` 官方 `GENSHU · TAROT` 釉色（官窯深花青靛 `#284664`、古茶金 `#c9a66b`、宣箋米白 `#f7f2e8`、汝窯天青 `#3c6e67`、鈞窯淡朱 `#b04038`）取代舊版偏深藍灰 `#182635`。
- **學院教材擴充**：`AcademyView.tsx` 實作「逆位解讀九式」九格結構化學習卡；`academyQuizDB.ts` 新增 4 題逆位九式實戰題（精編題庫總數 **90 題**）。

### v12.211 公正三階評分機制（合理但未全面不算錯）
- **三階判定架構**（`academyQuizDB.ts`、`TripleSpreadQuizPanel.tsx`、`AcademyView.tsx`）：區分 `exact`（最佳整合）、`partial`（合理單牌串連，保留連對且不入錯題／SRS）、`wrong`（偏離牌義），完整體現真實塔羅多義解讀的教學精神。

### v12.212 全三軌 AI 原聲療癒配樂完結
- `public/tarot/audio/` 全數升級為真實 AI 原聲母帶：`singing_bowl.mp3`（頌缽靜心）、`starlight_pad.mp3`（《Midnight Arcana》星夜弦音）、`soft_rain.mp3`（《Paper, Rain, and Ink》細雨書房）與 `sfx-chime.mp3`，總體積僅 **3.5 MB**，支援雙軌 3.5 秒等功率無縫自動連播與鎖屏控制。

- **v12.213 (SW v48)**: 修復 `academyQuizDB.ts` 內 7 處非標準小阿爾克那 ID（改回 `1–14` 編號），消除三牌敘事與情境題退回 `major-0`（愚者）並產生重複牌面的顯示錯誤。

- **v12.214 (SW v49)**: 行動端獨立模式改為 `h-[100dvh] overflow-hidden flex flex-col` + `<main>` 內部捲動容器架構，底部 5 分頁導覽列改為 `shrink-0` 緊貼視窗底緣，消除 iOS 26 Safari 膠囊網址列收合導致的 `fixed bottom-0` 懸浮空白錯位。
- **v12.215 (SW v50)**:
  - **底部導覽列零多餘空白優化**：獨立模式外層升級為 `fixed inset-0 overscroll-none` 精準鎖定視窗底緣、導覽列收斂為 `h-[52px]` 搭配 `max-w-lg mx-auto` 與校正安全區 `clamp(0px, calc(env(safe-area-inset-bottom, 0px) * 0.55), 18px)`；內嵌模式行動端改為標頭內 5 格導覽列，徹底避免與母站 `MobileBottomNav` 重疊及雙重底部留白。
  - **圖像化逆位九式與學院學習資源升級**（`academyCurriculumDB.ts`、`ReversedNineVisualSection.tsx`、`AcademyResourcesLab.tsx`）：為逆位九式加入純平面幾何能量圖與 1909 偉特實圖 180° 互動翻轉（含第 08 式三案例切換與第 09 式前位雙牌並排），並整合參考 GitHub 開源生態的黃金黎明三牌元素尊貴試算器、本命性格／靈魂／流年主牌試算器、八大偉特圖像符號跨牌庫、五步解牌檢核表、四階路線圖與經典書單／開源資源庫。
- **v12.216 (SW v51)**: 記憶翻卡新增持久化「隨機出現」無重複洗牌與重新洗牌鍵（同步隨機化逆位視角並移除花色篩選橫向捲動裁切）；學院補足完整 10 組雙元素交互全圖鑑、6 組黃金黎明三牌劇本一鍵試算、四元素「過旺 vs 缺失」全景診斷表，以及 16 張宮廷牌雙重元素融合矩陣。
- **v12.217 (SW v53)**: 明確界定三牌並排互動區為「元素尊貴」單點輔助練習並加入**實戰解牌四層權重階梯**（提問牌位 → 圖像原義 → 脈絡逆位 → 元素尊貴輔助）；新增 12 題長度平衡**「找碴避坑（Spot the Misreading）」第 11 種測驗模式**（總題庫 **102 題**、8 維度洗牌段位考）與互動式**「提問改寫教練（Before → After）」**。
- **v12.218 (SW v54)**: 測驗介面全面升級——行動端可收合 11 模式切換器＋統一進度條、持久化「隨機／順序出題」、作答前非劇透「思維提示」、三階色塊回饋橫幅（天青／茶金／淡朱）與未選選項淡化對焦、雙牌組合完整對接三階合理給分、點擊牌圖直達牌典與桌面鍵盤快捷鍵（`1–4`/`A–D`/`Enter`/`H`）。
- **v12.219 (SW v55)**: 雙系統（Apple App Store × Google Play）合規強化——原生 Capacitor 自動隱藏網頁 Google OAuth（防範 Apple 4.8）、設定抽屜內建 `/privacy`・`/terms`・`/support` 直達連結＋自我覺察免責聲明＋兩段確認「清除本機塔羅資料」（Apple 5.1.1(v)），並同步將 `GENSHU | TAROT` 納入全站法務頁與 `docs/APP_STORE_COMPLIANCE.md` 送審指南。
- **v12.220 (SW v56)**: 正式接入 **Supabase Single GENSHU ID**（`src/lib/supabase/*`、`src/proxy.ts`、`/auth/callback`、`DELETE /api/account/delete`）與 PostgreSQL RLS 雲端資料表（`user_profiles`、`user_vault_snapshots`、`user_entitlements`）；`SettingsDrawer.tsx` 與 `useAuthSession.ts` 支援 Google / Sign in with Apple / Email Magic Link 登入並相容免登入純離線模式。
- **v12.221 (SW v57)**: 無損整合 78 張是非傾向／時機節奏／盲點結構庫（`src/lib/data/tarotYesNoTimingDB.ts` → `AtlasView.tsx`，依 CIS v6.3 字級底線與三色語意釉色優化）、全面清除 146 處干擾項套話並擴充為 **112 題 11 模式原創題庫**（含 29 題三階合理給分＋12 題找碴避坑，最長即正解率 **19.6%**），並新增 `npm run tarot:audit`（`scripts/audit-tarot-quiz.mjs`）自動化心理測量與牌組稽核腳本。

- **v12.228 (SW v64)**: 整合玄樞三靈獸伴讀組件 `TarotMascotCompanion.tsx` 至獨立版 `TarotAppShell.tsx`，新增 3 張塔羅專屬動作圖檔並完成全部 57 張 `public/mascot/*.png` 零閒置掛接。
- **v12.235（DB / Atlas / Academy / Quiz 全面擴充）**：新增 `tarotAffirmationShadowDB.ts`（78/78 肯定語、正逆行動、陰影提問）；`AtlasView` 整合實踐卡、36 旬度 Book T 脈絡卡與日誌連動「歷史遇見時間軸」；`academyQuizDB.ts` 擴充至 132 題手寫題庫；`AcademyView` 修正 7 分頁網格並新增「今日太陽旬度」速覽條；`JournalView` 新增 CSV 匯出、`CustomSpreadStudio` 新增自訂牌陣 JSON 匯出／匯入。
- **v12.236（頂部導航欄 UI/UX 重構）**：`TarotAppShell.tsx` 桌面端改採 `lg:grid-cols-[1fr_auto_1fr]` 精準置中主導覽、`whitespace-nowrap shrink-0` 杜絕分頁直排折行，右側收斂為統一工具膠囊＋登入主按鈕。
- **v12.237（精簡依賴＋子 APP 登入精準回跳）**：移除未用 `@vercel/otel`／`@opentelemetry/api-logs`；Supabase OAuth 改採 `genshu_auth_return_to` Cookie＋精準 `/auth/callback`＋`proxy.ts` `/?code=` 防護，確保於 `/tarot-app` 登入後原路返回不跳回主站。
- **v12.238（文案去技術化與移除開源來源顯示）**：移除學院資源區所有 GitHub 開源來源條目與連結，僅保留經典書單；全站 UI 移除 JSON／CSV／Markdown／SRS／演算法／引擎等系統技術詞彙。
- **v12.239（聚焦經典牌陣工作台）**：移除 `CustomSpreadStudio.tsx` 與 `FreeformTabletopStudio.tsx` 及其模式切換條，占卜分頁直達經典 10 大牌陣工作台。
- **v12.240（靈獸 UI/UX 精煉與全站去冗餘文案）**：重構 `TarotMascotCompanion` 移除底部冗餘說明列並改為分段切換膠囊；全面精簡 11 個塔羅頁面與組件中的操作教學贅字。

- **v12.238–v12.240（去技術化、精簡與純淨化）**：移除學院 8 項 GitHub 開源來源顯示並全面改寫自然中文文案；刪除自訂牌陣（`CustomSpreadStudio.tsx`）與自由桌面（`FreeformTabletopStudio.tsx`），讓占卜分頁回歸經典 10 大牌陣；精煉 `TarotMascotCompanion.tsx`（移除冗餘操作說明列）並清理 11 個組件的重複提示字眼。
- **v12.241（母子站單一事實來源 SSOT ＋ SEO/GEO 完整串接與自動同步稽核）**：
  - **單一事實來源（`src/lib/seoRoutes.ts`）**：新增 `SITE_RELEASE_LASTMOD`、`STANDALONE_CHILD_APPS`、`buildTarotAppJsonLd()` 與 `buildTarotCardJsonLd()`，由 `sitemap.ts`、`robots.ts`、`llms.txt`、`llms-full.txt`、`/tarot-app/page.tsx` 與 `/tarot-app/cards/[cardId]/page.tsx` 共用，杜絕日後母子站不同步。
  - **78 張靜態塔羅牌典頁（`/tarot-app/cards/[cardId]`）＋專屬 OG 圖（`/tarot-app/opengraph-image.tsx`）**：透過 `generateStaticParams` 預渲染 78 張偉特塔羅完整牌義頁（正逆位、愛情事業、是非時機、每日肯定句與陰影提問、黃金黎明 36 旬度、卡巴拉路徑、關聯牌互連與 `Article + DefinedTerm + FAQPage + BreadcrumbList` 結構化資料）。
  - **自動化防漂移守門員（`npm run sync:audit` → `scripts/audit-architecture-sync.mjs`）**：已納入 `npm run verify`，每次建置自動驗證 SSOT 匯出與消費端、78/78 實踐庫、36/36 旬度庫、零 Emoji 與零開源來源外洩政策。
