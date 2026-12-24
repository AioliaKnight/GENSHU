# ARCHITECTURE.md — GENSHU · 玄樞 系統與商業生態架構白皮書

本文件為 **GENSHU · 玄樞**（正式官網：`https://www.genshu.app/`；GitHub 倉庫：`https://github.com/AioliaKnight/GENSHU`；品牌與視覺規範見 [`BRAND_CIS.md`](./BRAND_CIS.md)）之最新系統與產品架構總覽，對應現行 **三層頂層架構（`/` 產品介紹 × `/home` APP 首頁 × `/brand` 品牌故事頁）＋ 6 層 20 卷 SSG 專館路由＋ `/wiki`・`/onboarding`・`/tarot-app`（含 78 張靜態牌典頁）・`/login`・`/privacy`・`/terms`・`/support`**、純確定性十脈推演引擎群、離線古典原典與實戰敘事資料庫（即時模組數與字數以 [`src/lib/data/kbManifest.generated.ts`](./src/lib/data/kbManifest.generated.ts) 為唯一事實來源）、五套自動化回歸與分層邊界守衛測試＋母子站架構防漂移稽核（`npm run sync:audit`），以及 Playwright 全路由瀏覽器煙霧驗證。

---

## 1. 高階系統與乾淨分層架構圖（Clean Layered Architecture）

```mermaid
flowchart TB
  subgraph Client["Browser / PWA Client (Next.js 16.5 + React 19 + CIS v7.5)"]
    Routes["src/app/ · / × /home × /brand × /wiki × /onboarding + 20 條 SSG 專館 + /tarot-app × 78 牌典靜態頁 + /login・法務頁"]
    Shell["StudioAppClient.tsx\n6 層 20 卷導覽 · 5 格互斥行動底欄 · 統一真太陽時生辰表單"]
    Layer12["Layer 01–02 總論與論證\n全盤總覽 / 個人專論 / 十脈 6×10 驗證 / 45 年 K 線 / 三脈合盤 / 專屬擇吉 / 活盤實驗室"]
    Layer34["Layer 03–04 東西十脈專館\n八字 / 紫微 / 易經梅花河洛 / 奇門六壬 / 京房六爻 / 玄空風水\nNASA 星盤×七政×ACG / 人類圖×基因天命 / 78 實圖塔羅 / 3D 卡巴拉 / 古弗薩克盧恩×靈數"]
    Layer6["Layer 06 造物工坊與電商漏斗\n開運水晶手串 / Bindrune 合體符印×微刺青 / 康熙五格命名"]
    Glossary["GlossaryModal (按需請求 /api/kb)\n離線典籍與敘事百科（108 座）· 白話轉譯 · 本機命造金庫"]
    Vault["Hybrid Local Vault\nstorage.ts + vaultDB.ts\n(IndexedDB + localStorage + BroadcastChannel + JSON 校驗備份)"]
  end

  subgraph CoreAPI["Deterministic Stateless API (Zero-LLM · Vercel Serverless + apiGuard)"]
    API_Analyze["POST /api/analyze\n東西十脈確定性排盤 + 八字四參合 + 6×10 交叉論證"]
    API_KB["GET /api/kb\n全站典籍全文檢索與分區 SWR 快取"]
    API_Div["POST /api/tarot · /api/liuyao · /api/compat-timing"]
    API_Push["POST /api/push/subscribe\n每日 15 秒微校準通知訂閱"]
    API_MCP["GET/POST /api/mcp\nMCP 2026 JSON-RPC 2.0 生態端點"]
    API_Ops["GET /api/health · POST /api/checkout\n系統健康監控與訂閱結帳骨架"]
  end

  subgraph Deterministic["Pure Deterministic Core (零外部 DB · 零 LLM · 04-editorial-guards 強制單向依賴)"]
    Engines["Deterministic Engines (src/lib/engines/ + living-chart/)\n傳統十脈 + 河洛理數 + 敘事與派系仲裁 + 計算玄學活盤"]
    Utils["Pure Shared Cores (src/lib/utils/) & Renderers (src/lib/renderers/)\nmathCore.ts · astroCore.ts · ganZhiCore.ts · organicSvgStroke.ts"]
    Data["108 Classical & Narrative DBs (+ Generated Manifest + index.ts Barrel)\nsrc/lib/data/*.ts (Live stats: kbManifest.generated.ts)"]
  end

  subgraph Assets["Static Curated Assets (public/)"]
    TarotImg["public/tarot/ · 78 張 1909 偉特塔羅實圖"]
    RunicFont["public/fonts/Erilaz-Regular.woff2 (SIL OFL 1.1)\n限定 U+16A0–U+16FF 零延遲按需載入"]
    BrandKit["public/brand/ + public/mascot/ · 75 靈獸圖（雙軌：潑墨立繪＋平面Q版） + 18 宋窯器物 SVG"]
  end

  Routes --> Shell
  Shell --> Layer12 & Layer34 & Layer6
  Shell --> Glossary --> API_KB
  Shell <--> Vault
  Shell --> API_Analyze --> Engines --> Utils & Data
  Layer34 --> API_Div --> Engines
  API_KB --> Data
  API_MCP --> Engines
  Layer34 -.-> TarotImg & RunicFont
  Shell -.-> BrandKit
```

---

## 2. 專案目錄地圖與模組清單（Repository Map）

| 目錄／檔案 | 規模 | 職責與邊界規範（`04-editorial-guards.mjs` 強制執行） |
| :--- | :--- | :--- |
| `src/app/` | `/`, `/home`, `/brand`, `/wiki`, `/onboarding`, `/tarot-app` + 78 張 `/tarot-app/cards/[cardId]` 靜態頁 + 20 專館 SSG 頁 + 18 支 API + `/auth/callback`・`/login`・法務頁 | Next.js App Router 路由、動態 OG 圖、母子站 SSOT（`src/lib/seoRoutes.ts` → `sitemap.ts`/`robots.ts`/`llms*.txt`）；搭配 `src/proxy.ts` 執行 Supabase SSR Session 刷新 |
| `src/features/tarot/` | 獨立塔羅子應用 5 層模組（`core/`・`platform/`・`brand/`・`views/`・`components/`・`app/`） | 同源雙殼（嵌入主站 `/tarot` 與獨立子站 `/tarot-app`）：78 張偉特牌典與實踐庫、36 黃金黎明旬度、132 題學院與 Capacitor 原生適配層 |
| `src/components/panels/` | 模組化專館面板與子目錄（`astro/`、`bazi/`、`compat/`、`fengshui/`、`hd/`、`iching/`、`kabbalah/`、`naming/`、`overview/`、`qimen/`、`tarot/`、`timing/`、`ziwei/`） | 各專館互動介面與工坊，全線透過 `next/dynamic(..., { ssr: false })` 按需分割載入；禁止匯入 `@/app/*` |
| `src/components/common/` | 共用元件與子目錄（含 `glossary/`、`birth-profile/`） | `EditorialPrimitives`（`SongFolioHero` 等）、`BirthProfileForm`、`GlossaryModal`、`PaywallGate`、`PanelErrorBoundary`、`PricingModal` |
| `src/components/layout/` | 版面導覽元件 | `SiteMasthead`、`MobileBottomNav`（5 格嚴格互斥覆蓋 20 頁，由 `04-editorial-guards.mjs` 守衛）、`ArchivalBreadcrumb`、`PwaInstallBanner` |
| `src/lib/types/` | 5 個領域型別模組 + `src/lib/types.ts` Barrel | `core.ts`、`eastern.ts`、`western.ts`、`tarotRunes.ts`、`synthesis.ts`；外部維持統一從 `@/lib/types` 匯入 |
| `src/lib/engines/` | 純確定性引擎群（含 `index.ts` 與 `living-chart/`） | 天文真太陽時、東西十脈、河洛理數、敘事整理（`narrativeComposerEngine.ts`）、派系仲裁（`schoolConflictGraphEngine.ts`）、盧恩合體符、康熙命名；計算玄學／活盤 14 支引擎收斂於 `engines/living-chart/`（原路徑保留相容 re-export）；禁止匯入 `components/` 或 `@/app/*` |
| `src/lib/renderers/` | 純繪圖與印卡渲染層 | `crystalBraceletRenderer.ts`（手串 SVG/3D 幾何渲染）、`shareCardRenderer.ts`（宋代古風命格 PNG 印卡）；與純計算引擎職責分離 |
| `src/lib/data/` | 離線典籍與敘事 DB + 自動生成清單 + `index.ts`（即時規模見 `kbManifest.generated.ts`） | 窮通寶鑑 120、三命通會 120、滴天髓、八字 56 神煞、紫微 36 古賦＋48 飛星四化、奇門 81 格、大六壬、周易 64 卦＋384 爻辭＋384 小象＋十翼、河洛理數、偉特 78 牌視覺與榮格原型、Erilaz 24 盧恩三次貝茲輪廓等；**嚴格純資料層，禁止匯入 `engines/`** |
| `src/lib/utils/` | 共用底層單一來源核心 | `mathCore.ts`（`clamp`/`round1-3`/`fnv1a32`/`mulberry32`）、`astroCore.ts`（`ZODIAC_SIGNS`/`norm360`/古典守護星）、`ganZhiCore.ts`（干支十神五行）、`organicSvgStroke.ts`（`perfect-freehand` 向量筆觸） |
| `src/lib/mascot/` | 書房三靈獸與打卡成就核心 | `genshuTrioProfile.ts`、`mascotCompanionBank.ts`（138 笑話／48 餵點心／48 一言籤／24 連擊語錄／45 閒聊話匣／36 齣分類三靈小劇場／36 句時辰問候／三靈各自獨立五階等級與被動）、`companionAchievements.ts`（14 日印曆與 20 成就） |
| `src/lib/mcp/` | MCP 2026 協議層 | JSON-RPC 2.0 規格宣告與執行器（`/api/mcp`） |
| `public/` | 品牌套件 + 78 塔羅圖 + Erilaz 字型 + PWA | `brand/`、`tarot/`、`fonts/Erilaz-Regular.woff2`（含 `Erilaz-OFL.txt`）、`sw.js`、`manifest.webmanifest` |
| `scripts/` | 22 支自動化工具與測試腳本（含 `tests/01–05` 與 `gen-codebase-map.mjs`） | `release-bump.mjs`（`npm run release` 一鍵升版與多檔 `AUTO-SYNC`）、`sync-docs.mjs`（`docs:sync`/`docs:check`）、`gen-codebase-map.mjs`（`map:sync`/`map:check`）、`sync-knowledge-db.mjs`（`kb:audit`）、`audit-tarot-quiz.mjs`（`tarot:audit`）、`audit-architecture-sync.mjs`（`sync:audit`）、`audit-design-tokens.mjs`（`design:audit`）、`verify.mjs`、`rag-query.mjs`、`test-engines.mjs` Orchestrator、`tests/01–05`（32 項整合測試）、`smoke-e2e.mjs`，以及品牌／塔羅／基準輔助腳本 |
| `supabase/migrations/` | PostgreSQL RLS 結構遷移 | `user_profiles`（含跨 App `default_birth_profile` 漫遊）、`user_vault_snapshots`（含 `revision` 樂觀鎖與衝突自動合併）、`user_entitlements` 嚴格 `auth.uid()` RLS、自動 `updated_at` Trigger 與級聯刪除策略 |
| `.agent/` | Antigravity 代理目錄 | `CATALOG.md`（15 套 Skill 角色套件包）、`rules/genshu-core.md`（自動載入核心規則）、`workflows/`（4 條標準作業流） |
| `skills/` | 15 套專案工作流 Skill | `mingli-unified`（十脈核心）、`metaphysics-algorithms`（演算法公式與 TDD 演進）、`react-nextjs-perf`（Vercel Next/React 效能）、`cis-editorial-design`（CIS v7.5 美學與 A11y）、`svg-craft`（流線 SVG 繪製）、`monorepo-and-monetization`（Monorepo／Supabase RLS／RevenueCat IAP／i18n） |
| `docs/` | 深度架構、AI 開發／演算法圖譜、靈獸系統與商業文件 | 文件中樞（`README.md`）、AI 開發者導覽（`AI_DEVELOPER_GUIDE.md`）、確定性演算法規格圖譜（`ALGORITHM_SPEC_ATLAS.md`）、書房三靈獸與定心成就規格（`MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`）、商業藍圖與募資計畫（`BUSINESS_BLUEPRINT.md`）、計算玄學架構、現代玄學數學理論、全平台演進規劃 |

### 嚴格單向依賴規則（`04-editorial-guards.mjs` 零違規守衛）
```text
src/lib/data/  ──(純資料，零反向依賴)──▶  src/lib/utils/  ──▶  src/lib/engines/  ──▶  src/app/api/
                                                                                └──▶  src/components/  ──▶  src/app/
```
- `src/lib/data/*` **不得**匯入 `src/lib/engines/*`。
- `src/lib/*` **不得**匯入 `src/components/*` 或 `@/app/*`。
- `src/components/*` **不得**匯入 `@/app/*`，且重型典籍檢索必須按需請求 `GET /api/kb`（由 `03-api-and-routes.mjs` 守衛）。

---

### 2.5 現代技術棧與效能邊界矩陣（Tech Stack & Runtime Optimization Matrix）

| 技術層 | 採用套件與版本 | 專案實戰應用與效能邊界（即時數據見 `docs/PROJECT_STATE.generated.md`） |
| :--- | :--- | :--- |
| **應用框架與建置** | Next.js `16.5.1`（App Router + Turbopack） | SSG 預渲染 20 專館＋頂層 3 頁；`compiler.removeConsole` 自動清除正式環境日誌；`/fonts/*` 不可變 CDN 快取（1 年）與 `/tarot/*`・`/mascot/*` SWR 邊緣快取；`optimizePackageImports` 針對 6 大 UI 套件自動樹搖 |
| **UI 引擎與型別** | React `19.1` + TypeScript `5.8`（`strict: true`） | 嚴格型別邊界（零 `any` 擴散）；`next/dynamic(..., { ssr: false })` 隔離重型 3D／次級面板；所有客戶端 `fetch` 皆強制 `AbortController` 清理 |
| **樣式與無障礙** | Tailwind CSS `4.3`（Oxide）+ Radix UI + Sonner | CIS v7.5 四階古宣／松煙語意變數系統（零彩虹色票、零陰影）；Radix Dialog/Popover 確保鍵盤焦點與 ARIA 合規；`.cv-auto` 降低長頁重繪成本 |
| **動效引擎** | Framer Motion `15`（Async `LazyMotion` + `strict`） | `AppMotionProvider` 以非同步 `() => import("framer-motion").then(m => m.domMax)` 延遲載入完整拖曳／版面動效核心並開啟 `strict` 守衛；全站 34 支元件 100% 統一使用輕量 `m.*`，避免 ~30 KB 同步 `motion` runtime 滲入首屏 |
| **資料視覺與 3D** | Recharts `3.11` + Three.js `0.187` + `perfect-freehand` | 45 年運勢 K 線與量化均線圖（Recharts）；3D 卡巴拉生命之樹 WebGL 畫布（Three.js 懶載入）；盧恩合體符印有機筆觸（`perfect-freehand`） |
| **天文與曆法實算** | `astronomy-engine` + `iztro` + `lunar-typescript` | 零 LLM、100% 離線確定性：VSOP87 行星曆與真太陽時、紫微斗數飛星四化、立春校正四柱與繁體化轉譯（`toTraditionalDaoistText`） |
| **本機與雲端儲存** | IndexedDB + `localStorage` + Supabase Auth/RLS + Google Drive | 本機優先零追蹤金庫（跨分頁 `BroadcastChannel` 同步）；選用 Supabase Auth（Google / Apple / Email PKCE）＋ PostgreSQL RLS（`user_profiles` / `user_vault_snapshots` / `user_entitlements`）與既有 Google Drive `appDataFolder` 相容 |
| **離線 PWA 與 AI 探索** | Service Worker (`public/sw.js`) + MCP `2026-07-28` + `/llms.txt` | 導覽 Network-First 防舊 Chunk 僵死（含 `CHUNK_STALE` 自癒）、`/api/kb` SWR 離線快取與塔羅音訊／實圖離線快取；`/api/mcp` 與 `/llms.txt` 提供 AI 助理零幻覺事實層 |
| **品質與實機驗證** | Node `>= 22` Native TS Strip + Playwright `1.66` | `npm run verify`（典籍稽核 + 5 套確定性／架構／CIS 守衛 + `tsc`）與 `npm run test:e2e`（Desktop/Mobile × Yang/Yin 含 `/brand` 全路線實測） |

---

## 3. 核心產品定位：零 LLM 確定性引擎 × 商業化生態

1. **純確定性推演核心（已全面移除外部 LLM / `/api/consult`）**
   - 核心排盤與推演 100% 基於天文曆法（`astronomy-engine`、`lunar-typescript`、`iztro`）與 108 座離線古典原典與實戰敘事資料庫（即時統計見 `kbManifest.generated.ts`），零 API 幻覺與 LLM 成本風險；雲端帳號與同步採選用 Supabase Auth + PostgreSQL RLS（免登入仍可 100% 離線使用）。
   - 支援完整離線 PWA 快取與本機加密校驗備份（`livingChartBackup.ts`）。
2. **四大商業化引擎（集中控管於 `src/lib/entitlements.ts`）**
   - **分級訂閱制（Free / Pro / Master）**：Free 開放全盤總覽、基礎排盤、社群分享卡與小工具預覽；Pro 解鎖 20 卷深層原典與完整交叉論證；Master 提供專業命理師客戶金庫與署名命書匯出。
   - **認證命理導師媒合網（Phase 2 規劃）**：於合盤預警、流年轉折、命名決策頁自然導流真人認證導師付費對談。
   - **造物工坊 × 實體電商（Tool-to-Commerce）**：串聯開運水晶手串（15 種天然礦石珠徑實算）、合體盧恩符印微刺青／鎖屏、康熙五格新生兒精裝命名冊。
   - **IP 名人聯名原生書腰（Native Co-Branding）**：依循 `BRAND_CIS.md` 畫廊展覽書腰規範，不破壞宋代宣紙／松煙視覺美學。

---

## 4. REST & MCP API 契約總覽（`src/app/api/` · 共 18 支 ＋ `/auth/callback`）

全線 API 均通過 `src/lib/apiGuard.ts` 統一限流與參數驗證（無效請求回傳 `400`），且任何對外請求皆強制 `AbortSignal.timeout(...)`：

| 端點 | 方法 | 職責 |
| :--- | :---: | :--- |
| `/api/analyze` | `POST` | 東西十脈完整確定性排盤、八字四參合、6×10 交叉驗證、個人六專論與全盤總論 |
| `/api/kb` | `GET` | 全站離線古典典籍與實戰語境全文檢索與百科分區按需載入（即時模組數見 `kbManifest.generated.ts`；`s-maxage=3600, stale-while-revalidate=86400`） |
| `/api/tarot` | `POST` | 78 張偉特塔羅真隨機洗牌、10 大牌陣、四層無衝突流派與三軸實圖互動 |
| `/api/liuyao` | `POST` | 京房八宮納甲六爻起卦與 64 卦大象傳／變卦對照 |
| `/api/compat-timing` | `POST` | 東西三脈雙人合盤（八字 × 紫微四化互飛 × 西洋比較盤）與個人化擇吉 |
| `/api/push/subscribe` | `POST` | 活盤每日 15 秒微校準推播訂閱端點 |
| `/api/mcp` | `GET/POST` | MCP `2026-07-28` JSON-RPC 2.0 開發者與 AI 生態標準端點 |
| `/api/mcp-export` | `POST` | 結構化 Markdown / JSON 命盤匯出端點（供外部 AI 助理直接消費） |
| `/api/health` | `GET` | 系統健康檢查（回報品牌識別、典籍模組數、快取與 MCP 狀態） |
| `/api/checkout` | `POST` | Free / Pro / Master 訂閱結帳骨架（Apple App Store / Google Play 內購與 Stripe / 綠界網頁金流） |
| `/api/auth/google`・`/callback`・`/session`・`/logout` | `GET/POST` | 選用 Google OAuth 2.0（RFC 7636 PKCE + CSRF State）登入、AES-256-GCM 加密 `HttpOnly` Session 與安全登出撤銷授權（與 Supabase Auth 雙軌相容） |
| `/auth/callback`・`/api/account/delete`・`/api/supabase/health` | `GET/DELETE` | Supabase Auth PKCE 回呼交換（含防開放重導向校驗）、Apple 5.1.1(v) 永久帳號與 RLS 級聯資料刪除（`SUPABASE_SECRET_KEY`）與唯讀雲端連線健康檢查 |
| `/api/webhooks/stripe` | `POST` | Stripe 訂閱 Webhook 驗簽骨架 |
| `/api/cloud/backup` | `GET/POST/DELETE` | Google Drive 私人隱藏空間（`appDataFolder`）跨裝置命盤／占卜／活盤備份、完整性校驗還原與一鍵雲端刪除 |
| `/home`・`/brand`・`/login` | `GET` | 獨立 APP 首頁（`/home`）、獨立品牌故事與三靈獸文化頁（`/brand`）與專屬 Google 登入／免註冊訪客入口（`/login`）；原內容：（個人書房啟動器、時辰問候、今日三件覺察小事、四窯主館直達、收藏命造與近期占卜日誌、行動端 5 格底部導覽）與專屬 Google 登入／免註冊訪客入口畫面 |
| `/privacy`・`/terms`・`/support` | `GET` | 獨立靜態雙平台（Apple App Store × Google Play）隱私權政策、服務條款／自動續訂規範與客服／一鍵本機＋雲端資料刪除中心（單一來源 `src/lib/legal.ts`，完整填報指南見 `docs/APP_STORE_COMPLIANCE.md`） |

---

## 5. 品質驗證與 CI/CD 閘門（GitHub Actions · Node 22）

每次變更與推送前必跑 `npm run verify && npm run build`（UI／路由變更加跑 `npm run test:e2e`）；即時測試總數以 `npm run verify` 執行結果與 `kbManifest.generated.ts` 為準：

| 測試套件 | 定位 | 驗證重點 |
| :--- | :---: | :--- |
| `npm run kb:audit` | 離線典籍稽核 | 稽核全部離線古典與實戰敘事資料庫檔案與原典條目計數（窮通 120、三命 120、神煞 56、紫微 36+48、奇門 81、周易 64+384、塔羅 78 等） |
| `01-classic-engines.mjs` | 傳統十脈與合盤 | 真太陽時、八字、紫微、NASA 星盤、人類圖、康熙姓名、塔羅、盧恩、六爻、十脈交叉驗證、合盤校準、卡巴拉、易經梅花、河洛理數 12 流月、評分防膨脹校準 |
| `02-living-chart.mjs` | 計算玄學活盤 | 計算玄學 6D 活盤、貝葉斯校準、節律擬合、反事實沙盤、每日微校準、連續時間動態、命理本體活盤與 JSON 校驗備份 |
| `03-api-and-routes.mjs` | API 與路由邊界 | 商業報告匯出、5 格導覽互斥、404/錯誤邊界、Client Bundle 解耦、LRU 快取、API 限流驗證、20 條 SSG SEO 專館路由 |
| `04-editorial-guards.mjs` | CIS 與架構守衛 | 零宿命恐嚇／零開發字樣外洩、CIS 色彩純淨度、零 Emoji 規範、反套版對比句守衛、零跨層架構違規（Layer DAG）、384 小象與十翼、24 盧恩 Erilaz 輪廓、內嵌腳本語法與文件去漂移守衛 |
| `05-golden-and-fuzz.mjs` | 天文黃金基準與壓測 | 12 筆極端天文／曆法黃金基準（立春交節、中國夏令時、閏月、人類圖 88° 與太陽回歸 `< 0.001°`、紫微四化）＋ 100 盤跨世紀（1930–2026）性質壓測 |
| `npm run tarot:audit` + `npm run sync:audit` | 塔羅與防漂移稽核 | 132 題塔羅認證題庫平衡檢核、母子站 `seoRoutes.ts` SSOT 一致性、78/78 牌典實踐庫、36 旬度與 `package.json` × 4 份 `AUTO-SYNC` 活文件零漂移驗證 |
| `npm run release` | 一鍵升版同步 | 自動遞增 `package.json` 版本號、更新 `SITE_RELEASE_LASTMOD`、執行離線 `kb:audit`、重產 `PROJECT_STATE.generated.md` 並批次刷新 4 份活文件 `AUTO-SYNC` 區塊 |
| `npm run typecheck` + `npm run build` | 型別與建置 | TypeScript `strict: true` 零錯誤 + Next.js 16.5 Turbopack 完整靜態與動態路由建置驗證 |
| `npm run test:e2e` | Playwright 實測 | 20 條正式路由 × Desktop/Mobile × Yang/Yin 雙主題實機瀏覽器驗證（零 console/page error、零 Hydration 警告、零水平溢位） |

---

## 6. 演進路線圖（Engineering Roadmap）

- [x] **Milestone 1–2（已完成）**：6 層 19 頁 SSG 多路由 SEO 架構、無 LLM 純確定性十脈核心、`apiGuard` 全站 API 防護。
- [x] **Milestone 2.3（已完成，v9.52–v9.83）**：CIS v7.5 商業藍圖與募資簡報定版；新增人類圖流日／合圖、紫微 38 雜曜＋48 十二神煞與來因宮、正統小限、玄空八宅宅盤、卡巴拉 72 聖名、K 線五大波段格局與 MA 量化訊號、星盤落座落宮與相位配對直斷修復、黃金基準與百盤壓測（Suite 05）；全站宋式卷軸工作台統一排版與 `palaceAndTransitNarrativeDB.ts`／`actionAndNarrativePlaybookDB.ts` 反套版語料庫擴充（59 資料庫模組、64 引擎模組）；`v9.71–v9.83` 接續修復卡巴拉逆行／相位符號漏配、動態化全站基準日、強化 `kb:sync` 防限流與 `--manifest-only` 離線同步、建立《說卦傳》單一事實來源與八卦羅盤↔64 卦全典雙向連動，並重構手機端零巢狀捲動、八卦羅盤兩步直覺組卦與 64 卦內嵌羅盤零跳頁檢索，於 `v9.78` 全面消除全站專館功能選單橫向隱藏捲動且寫入 CIS 與 CI 編輯守衛，於 `v9.79–v9.80` 擴建 1,901 康熙正字 × 945 聲調 × 240 吉字 × 126 六大典籍詩詞名典與命理骰子隨機取名機，並於 `v9.81–v9.83` 導入 `⌘K` 零延遲全域快速跳轉指揮面板、防殘影太極主題切換、自訂緩動曲線、IME 防誤觸與手機端極簡首屏／拇指區搜尋減噪重構。
- [x] **Milestone 2.4（已完成，v9.65）**：AI 全權接手友善化重構——`src/lib/types.ts` 依領域拆分為 5 個模組（`core`/`eastern`/`western`/`tarotRunes`/`synthesis`）並保留 Barrel；5 個 2,000+ 行超大型 UI 面板（`TarotPanel`、`FengShuiLuopan`、`BaziPanel`、`GlossaryModal`、`BirthProfileForm`）拆解為 20 個高內聚子模組；新增 `npm run test:e2e`（Playwright 20 路由 × Desktop/Mobile × Yang/Yin 煙霧實測）並修復 `layout.tsx` 內嵌防拷貝腳本語法錯誤；建立文件防漂移與內嵌腳本語法守衛測試。
- [x] **Milestone 2.2（已完成，v9.26–v9.51）**：易經×六爻×梅花×河洛理數（384 爻辭＋384 小象＋完整十翼）融合專館；乾淨分層架構重構（Layer DAG 零違規）；24 盧恩 `Erilaz`（SIL OFL 1.1）三次貝茲雕刻輪廓＋自託管字型＋`perfect-freehand` 流線 Bindrune＋Sowilo `ᛋ` 考據定版；全站面向使用者文案去工程行話清理；CI 其後對齊 Node 22（與 `package.json` `engines.node` `>=22.0.0` 一致）。
- [x] **Milestone 2.11（已完成，v12.189–v12.222）**：打造同源雙殼獨立子品牌 **`GENSHU | TAROT`（`/tarot-app`）**——含 78 張全滿版重繪偉特牌面、78 張是非／時機／盲點結構庫（`tarotYesNoTimingDB.ts`）、3 軌 AI 原聲無縫交叉淡入療癒配樂、5 箱 Leitner/SM-2 3D 間隔記憶翻卡（順序／隨機洗牌）、圖像化「逆位解讀九式」、完整 10 組雙元素與 16 宮廷牌矩陣、實戰解牌四層權重階梯、132 題 11 模式零套話認證題庫（29 題三階合理給分＋12 題找碴避坑＋`npm run tarot:audit` 自動稽核）、24 枚成就勳章與雙商店合規防護；並全面接通 **Supabase Single GENSHU ID（`/login` 與 `AccountCloudDialog` Google／Apple／Email Magic Link、`src/proxy.ts`、`vaultSync.ts` 直連 PostgreSQL RLS `user_vault_snapshots` 與兩段確認 `DELETE /api/account/delete`）**，離線典籍擴充至 **108 座（3,486.0 KB / 52,835 行）**。
- [x] **Milestone 2.10（已完成，v12.98–v12.107）**：完成活盤實驗室四柱重構、40 題（歷史里程碑，現行 52 題；本段里程碑為歷史紀錄，現況見 PROJECT_STATE）沉浸式心理校準儀式與互動回饋；統一全站 7 類頁面頂部導覽 `SiteMasthead`；建置第 98 座原典詞庫 `siteWideLexiconDB`（FNV-1a 防複讀輪替與「微幅波動／變動提醒／轉折高峰」白話包裝）；全面升級全站 SEO × GEO（27 個公開路由、`robots.ts` AI 爬蟲白名單、Connected Schema.org `@graph`、`/llms.txt` 與 `/llms-full.txt`）；升級宋瓷四窯旗艦矩陣（納入 `GENSHU · LIVING`）並完成 `BUSINESS_BLUEPRINT.md v3.1` 三大外部威脅防禦解決方案與 `APP_STORE_COMPLIANCE.md` 社群廣告安全詞庫白名單。
- [x] **Milestone 2.9（已完成，v12.74–v12.77）**：整合 BaziQA / MingLi-Bench / 真一 / mingyu 研究框架，落地無 LLM 五派古法八字共識與不確定度評估引擎（`baziFiveSchoolReasoningEngine.ts`、`BaziFiveSchoolAuditCard.tsx`）與 `genshu-ai-chart-pack/v2.5` 匯出協議；推出免伺服器天象推播與留存閉環（`celestialIcsExporter.ts` 未來 90 日新月／滿月／節氣 RFC 5545 `.ics` 行事曆匯出、`/home` `HomeLiveSkyStrip.tsx` 即時月相與倒數條、以及 `public/sw.js` × `AppHomeClient.tsx` PWA App Badging 桌面角標）；並完成全站 **CIS v6.3** UI/UX 全面精修（`globals.css` `.editorial-prose`／`.tabular-metrics`／`.meta-dot-strip`／`40px` 粗指標觸控保護、跨 36 支核心頁面與專館面板合計 685 處微字級拉升、零陰影純淨化與 `/` 首屏渾天儀 LCP `eager` 載入優化）。
- [x] **Milestone 2.8（已完成，v12.69–v12.73）**：升級塔羅「人際關係十字陣（6 牌）」與「榮格心靈牌陣（5 牌五點梅花，自動切換 22 大牌）」及規則條；完成北歐古弗薩克盧恩 P0–P2 全方位升級（3×3 十字、V 形二選一＋A/B 鎖定、奧丁九界 3×3、圓形擲石布、5 分頁問卜菜單、完整報告複製、古諾斯 Web Speech 發音與 Bindrune 工坊橋接）；整合 `ChenJiangxi/BaziQA v2.3.0`（晚子時 `day_kept_at_23h` 雙日柱對照、邊界時辰三時辰校盤抽屜、薄／厚 AI Markdown 匯出）；對標 CHANI 落地首頁《今日天象與定心儀軌》卡片（`DailySkyRitualCard.tsx`：即時月相與月亮落座、逆行行星狀態條、喜用五行定心語、64 秒 4-4-4-4 方箱呼吸與 30 日隱私本機日誌）；並完成全倉核心內部文件防漂移對齊（98 座典籍／20 卷架構基準）。
- [x] **Milestone 2.7（已完成，v12.33–v12.47）**：完成 BaziQA 2022–2026 真實命盤實測基準驗證（八字四柱 `99.0%`、紫微五行局 `100.0%`、雙盤歲運訊號覆蓋 `100.0%`）；實作 `Sect 1` 晚子時對齊、三口徑時辰跨界偵測、八字 3 級衝突定級、`+rel.` 流年逐柱碰撞隔離事實層、紫微核心六宮三方四正與三代疊宮四化、無 LLM 多年份確定性事件激發引擎（`baziMultiYearEventEngine.ts`，未見保留集年份鎖定 `28.0%` → `38.5%`）、日主承壓阻尼防過擬合校準（`overallSynthesisEngine.ts`）、三層加權 `genshu-ai-chart-pack/v2.4` 匯出協議，全盤白話導讀引擎與互動式術語翻譯／三年轉折雷達元件（`PlainNarrativeCompanionCard.tsx`），以及 `v12.41` 寫實人生校準引擎與元件（`baziRealLifeCalibrationEngine.ts`／`RealLifeCalibrationCard.tsx`：流年事件領域逆向排序、早年大運學歷、五行偏枯身心預警與婚姻四型），以及 `v12.42` 港澳 1941–1945 戰時夏令時、十二長生／旬空白話導讀與平淡現實基準線防線，並於 `v12.43` 補齊跨時辰紫微雙命宮對照與五行失衡雙向體質提示。
- [x] **Milestone 2.6（已完成，v11.91–v12.05）**：全路由品牌文案一致化與桌面單行導覽精修；移除靈感盲盒，升級 45 則「閒聊話匣」、Lv.1 解鎖 36 齣分類「三靈小劇場」與零裁切內嵌時辰語錄卡；完成西洋星盤資料同步稽核與 69 組行星對相位故事、20 組相位敘事變體及白話星盤解讀庫（`astroPlainReadingDB.ts`）倍增；新增「不諱言直斷」八字 × 紫微避雷資料庫（`baziZiweiDirectRiskDB.ts`，累計 69 座典籍模組 / 2,524.6 KB）；重設單列融合式青瓷西元年流年快切（`TargetYearSwitcher.tsx`）與精簡生辰輸入表單（含全球 42 城快搜與即時民國／干支生肖預覽）。
- [x] **Milestone 2.5（已完成，v11.69–v11.90）**：完成獨立 APP 首頁（`/home`）與統一五格底欄、Google OAuth 2.0 PKCE 登入與 Google Drive 個人雲端備份還原；擴建 **13,073 康熙正字 × 13,040 聲調** 萬字級資料庫並完成個人／公司命名反字數膨脹與反 AI 高分膨脹校準（69 座典籍模組）；全面落地**書房三靈獸陪伴系統**（48 張零白邊動作圖（9 態姿勢）、12 組宋窯器物 SVG、零跨物種錯亂鎖定、五階默契解鎖（三靈小劇場／才藝秀／御守錦囊／千年私房話／星軌光環與配額擴容）、專屬點心投餵、每日互動配額、120 則笑話、48 支一言籤、四時辰問候、3 模式 Web Audio 定心儀式與 14 日打卡＋20 枚成就系統）；並參考 2026 開源八字架構完成八字展館升級（大運→流年→流月三層穿透推演器、R-01 至 R-05 五階用神決策樹仲裁、天干地支雙軌弧線與一鍵複製確定性 AI 命盤）；完成三層頁面分流（`/home` APP 首頁 × `/` 產品介紹 × `/brand` 獨立品牌故事頁）與全站文案排版精修，並升級 `BUSINESS_BLUEPRINT.md` 與 `PITCH_DECK_SCRIPT.md` 至 v2.0（2025–2026 市場規模、7 大具名競品矩陣、SWOT × TOWS 策略與 2026–2029 四軌路線圖）。
- [x] **Milestone 2.12（已完成，v12.252–v12.256）**：全盤總論與個人專論導入多變體同理心白話敘事庫（`overviewAndDossierNarrativeDB.ts`）與反套版守衛；重構 `GENSHU | TAROT` 牌典雙列極簡工具列、行動端 `createPortal` 詳情抽屜與原生 `popstate` 返回手勢及 `?tab=`/`?card=` 深層連結；建立 `package.json` 單一版本真相源（SSOT）＋ `scripts/release-bump.mjs`（`npm run release`）＋ 4 份活文件 `AUTO-SYNC` 零漂移機制；完成全倉 AI 文件生命週期治理（`AGENTS.md` 瘦身、`CHANGELOG_ARCHIVE.md` 分流與 5 份核心架構／子目錄合約補齊）；落地 Supabase 樂觀鎖 `revision`／跨 App 生辰漫遊遷移與超大型詞庫模組化拆分（`naming/`、`quiz/`）；重構 `/brand` 宋版典籍主視覺、宋瓷美學展廳（`#cis`）及四大 TA 專屬情境 × 16 題 SEO/GEO 單一真相源問答。
- [ ] **Milestone 2.13（詳見 [`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md)）**：於 Supabase Dashboard 填入正式 Google / Apple OAuth Client 憑證、擴充塔羅獨立日誌同步至 `user_vault_snapshots (app_scope='tarot')` 與 RevenueCat／藍新／Paddle 雙軌金流 Webhook 寫入 `user_entitlements`。
- [ ] **Milestone 3–4（商業擴充）**：認證命理導師媒合網、造物工坊實體電商結帳與 `CuratedPartnerSlot` IP 聯名原生內容橫幅。

---

## 7. 目標演進架構：單一核心 × 多殼應用（Single-Core, Multi-App Monorepo）

為支援商業模式「**初期拆分單一功能訂閱 App（`GENSHU · TAROT`、`GENSHU · BAZI`、`GENSHU · ZIWEI`）→ 後期匯流旗艦完整版（`GENSHU · 玄樞`）**」，嚴禁複製貼上拆分為多個獨立 Repo。現行嚴格單向分層架構（由 `04-editorial-guards.mjs` 守衛）已預備好無痛演進為 **Turborepo / pnpm Monorepo**：

```mermaid
flowchart TB
  subgraph SharedCore["共用套件層（Zero-DOM / Zero-Rewrite）"]
    Core["packages/core
(現行 src/lib/{data,utils,engines,types})
離線古典原典庫（108 座）· 全確定性引擎 · i18n 字典"]
    UI["packages/ui
(現行 src/components/common + CIS v7.5)
BrandEmblem · EditorialPrimitives · 陰陽色票"]
    Ent["packages/entitlements
Multi-SKU 矩陣 (tarot / bazi / ziwei / flagship)
Flagship 向下自動解鎖所有單品"]
  end

  subgraph Apps["多殼應用層（apps/*）"]
    AppTarot["apps/app-tarot
GENSHU · TAROT（歐美＋全球英語先行）"]
    AppBazi["apps/app-bazi
GENSHU · BAZI（華語＋日韓）"]
    AppZiwei["apps/app-ziwei
GENSHU · ZIWEI（華語＋東南亞）"]
    WebFlagship["apps/web-flagship
GENSHU · 玄樞 20 卷完整旗艦版"]
  end

  subgraph Cloud["Single GENSHU ID（Supabase + RevenueCat）"]
    Auth["統一帳號 Auth + user_profiles 生辰同步"]
    Ledger["user_entitlements (user_id, product_id) 複合權益帳本"]
  end

  Core & UI & Ent --> AppTarot & AppBazi & AppZiwei & WebFlagship
  AppTarot & AppBazi & AppZiwei & WebFlagship <--> Auth & Ledger
```

### AI 代理抽離與重組邊界規則
1. **核心零污染**：任何新增演算法或典籍皆須留在 `src/lib/{data,utils,engines}`，嚴禁引入 `window`、`document`、`localStorage` 或 `next/*`，確保抽離至 `packages/core` 時零改寫成本。
2. **權益契約多維化**：`src/lib/entitlements.ts` 擴充時須維持「單品 SKU（`tarot_pro` / `bazi_pro` / `ziwei_pro`）」與「旗艦全包（`flagship_pro` / `flagship_master`）」的向下相容推導關係。
3. **單一帳號跨 App 生辰漫遊**：`user_profiles` 屬於 `GENSHU ID` 全域資產，不綁定單一 App；用戶於任一單品建檔後，切換其他 App 或升級旗艦版時自動帶入。

- **獨立塔羅子品牌實作規格**：詳見 [`docs/TAROT_APP_ARCHITECTURE.md`](./docs/TAROT_APP_ARCHITECTURE.md)（`GENSHU | TAROT` `src/features/tarot/` 五層解耦、Capacitor 原生相容與 `/tarot-app` 獨立入口）。
