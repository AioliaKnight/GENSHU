# ARCHITECTURE.md — GENSHU · 玄樞 系統架構與 Layer DAG

本文件是 **GENSHU · 玄樞**（`https://www.genshu.app/`，GitHub `AioliaKnight/GENSHU`）的系統架構與單向分層權威參考。即時版號、模組數、路由與 API 清單以 [`docs/PROJECT_STATE.generated.md`](./docs/PROJECT_STATE.generated.md) 為準；分層檔案、行數、相容 shim 與 `>1500L` 警示以 [`docs/CODEBASE_MAP.generated.md`](./docs/CODEBASE_MAP.generated.md) 為準。代理開工契約見廠商中立的 [`AGENTS.md`](./AGENTS.md)（Muse／Codex／一般代理）；Gemini 由 [`GEMINI.md`](./GEMINI.md) 轉入；Cursor 由 [`.cursor/rules/genshu-core.mdc`](./.cursor/rules/genshu-core.mdc) 轉入。開發劇本與 20 頁擁有權見 [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md)；任務分流見 [`docs/AGENT_ROUTING.md`](./docs/AGENT_ROUTING.md)；品牌規範見 [`BRAND_CIS.md`](./BRAND_CIS.md)。歷史里程碑見 [`CHANGELOG.md`](./CHANGELOG.md)。

頂層資訊架構為三層：`/` 產品介紹 × `/home` APP 首頁 × `/brand` 品牌故事，加上 20 條 SSG 專館、`/wiki`、`/onboarding`、`/tarot-app`（含 78 張靜態牌典頁）、`/home-direction` 家居方位、`/story` 小說（`story.genshu.app`）、`/living-app`《玄樞物語》原生網頁卡牌 RPG、`/login` 與法務頁。Godot 專案（`godot-genshu/`）已於 2026-12-28 刪除，`/living-app` 只跑原生星圖引擎。

---

## 1. 高階系統圖（Clean Layered Architecture）

```mermaid
flowchart TB
  subgraph Client["Browser / PWA Client (Next.js 16 + React 19 + CIS v7.5)"]
    Routes["src/app/ · / × /home × /brand × /wiki × /onboarding + 20 SSG studios + /tarot-app × 78 card pages + /login and legal pages"]
    Shell["StudioAppClient.tsx · 6-layer 20-module nav · disjoint 5-slot dock · unified true-solar birth form"]
    Studios["Layer 01–02 overview and cross-check · Layer 03–04 East-West studios · Layer 06 craft ateliers"]
    Glossary["GlossaryModal on-demand GET /api/kb"]
    Vault["Hybrid Local Vault · storage.ts + vaultDB.ts"]
  end

  subgraph CoreAPI["Deterministic Stateless API (Zero-LLM · Vercel Serverless + apiGuard)"]
    API_Analyze["POST /api/analyze"]
    API_KB["GET /api/kb"]
    API_Div["POST /api/tarot · /api/liuyao · /api/compat-timing"]
    API_MCP["GET/POST /api/mcp · POST /api/mcp-export"]
    API_Ops["health · checkout · auth · backup · push · newebpay webhook/return"]
  end

  subgraph Deterministic["Pure Deterministic Core (04-editorial-guards Layer DAG)"]
    Engines["src/lib/engines/ + living-chart/"]
    Utils["src/lib/utils/ · src/lib/renderers/"]
    Data["src/lib/data/ · 108-module lexicon cap · kbManifest.generated.ts"]
  end

  Routes --> Shell --> Studios
  Shell --> Glossary --> API_KB
  Shell <--> Vault
  Shell --> API_Analyze --> Engines --> Utils
  Engines --> Data
  Studios --> API_Div --> Engines
  API_KB --> Data
  API_MCP --> Engines
```

靜態資產位於 `public/`（塔羅實圖、`Erilaz` 字型、品牌與靈獸圖、`sw.js`）。即時資產數量見 L0 快照。

---

## 2. Layer DAG（`04-editorial-guards.mjs` 零違規守衛）

```text
src/lib/data/  ──(純資料，零反向依賴)──▶  src/lib/utils/  ──▶  src/lib/engines/  ──▶  src/app/api/
                                              └──▶  src/lib/renderers/  ──────────▶  src/components/  ──▶  src/app/
```

- `src/lib/data/*` 不得匯入 `src/lib/engines/*`。
- `src/lib/*` 不得匯入 `src/components/*` 或 `@/app/*`。
- `src/components/*` 不得匯入 `@/app/*`；重型典籍檢索按需請求 `GET /api/kb`（`03-api-and-routes.mjs`）。
- `src/app/api/*` 只呼叫 engines / utils / mcp / data，不得匯入 UI 元件。
- 活盤實作位於 `src/lib/engines/living-chart/`；根目錄相容 re-export shim 清單見程式地圖，禁止改 shim。

巢狀契約：[`src/lib/data/AGENTS.md`](./src/lib/data/AGENTS.md)、[`src/lib/utils/AGENTS.md`](./src/lib/utils/AGENTS.md)、[`src/lib/engines/AGENTS.md`](./src/lib/engines/AGENTS.md)、[`src/lib/renderers/AGENTS.md`](./src/lib/renderers/AGENTS.md)、[`src/components/AGENTS.md`](./src/components/AGENTS.md)、[`src/app/api/AGENTS.md`](./src/app/api/AGENTS.md)、[`src/features/tarot/AGENTS.md`](./src/features/tarot/AGENTS.md)。

---

## 3. 目錄職責（規模一律查 L0）

| 目錄／檔案 | 職責與邊界 |
| :--- | :--- |
| `src/app/` | App Router、動態 OG、母子站 SSOT（`src/lib/seoRoutes.ts` → `sitemap.ts` / `robots.ts` / `llms*.txt`）、`src/proxy.ts` Supabase SSR Session |
| `src/features/tarot/` | 同源雙殼塔羅子應用（`core/` · `platform/` · `brand/` · `views/` · `components/` · `app/`）；規格見 [`docs/TAROT_APP_ARCHITECTURE.md`](./docs/TAROT_APP_ARCHITECTURE.md) |
| `src/features/genshu-game/` | `/living-app`《玄樞物語》原生 2D 星圖卡牌 RPG（engine/scenes/theme）；命盤資料經 `/api/living-story-context` 注入；無外部遊戲引擎專案 |
| `src/app/home-direction/` · `src/app/story/` | 家居方位 SEO 工具頁（命卦＋八宅游年）；小說書架／閱讀器（`story.genshu.app` rewrite 至 `/story`） |
| `src/components/panels/` | 專館面板；`next/dynamic(..., { ssr: false })` 分割；禁止匯入 `@/app/*` |
| `src/components/common/` · `layout/` | 共用殼、`SiteMasthead`、互斥 5 格 `MobileBottomNav` |
| `src/lib/types/` | `core` / `eastern` / `western` / `tarotRunes` / `synthesis`，經 `src/lib/types.ts` 再匯出 |
| `src/lib/engines/` | 純確定性引擎；計算玄學收斂於 `living-chart/` |
| `src/lib/renderers/` | 手串與印卡繪圖，與計算引擎分離 |
| `src/lib/data/` | 離線典籍與敘事；108 座上限；禁止匯入 `engines/` |
| `src/lib/utils/` | `mathCore` · `astroCore` · `ganZhiCore` · `taipeiTime` · `organicSvgStroke` |
| `src/lib/mcp/` | MCP JSON-RPC 宣告與執行器 |
| `src/lib/mascot/` | 書房三靈獸與打卡成就 |
| `scripts/` | `docs:sync` · `map:sync` · `kb:audit` · `tarot:audit` · `sync:audit` · `verify` · `tests/01–05` |
| `supabase/migrations/` | PostgreSQL RLS（Ask-First） |
| `.agent/` · `skills/` · `docs/` | 代理技能、工作流與文件中樞 [`docs/README.md`](./docs/README.md) |

檔案級清單、匯入者與行數不要在本文件重寫，一律打開 [`docs/CODEBASE_MAP.generated.md`](./docs/CODEBASE_MAP.generated.md)。

---

## 4. 執行邊界與技術棧

| 層 | 邊界 |
| :--- | :--- |
| 應用框架 | Next.js 16 App Router + Turbopack；React 19；TypeScript `strict`；Node `>= 22` |
| 確定性核心 | 零外部 LLM。天文曆法與 108 座離線詞庫實算；`lunar-typescript` 輸出先經 `toTraditionalDaoistText()` |
| 樣式與動效 | Tailwind CSS v4 CIS v7.5 語意變數；Framer Motion 僅 `m` + async `LazyMotion`；Anime.js 5.1.0（`animejs`）動態 import 只進活盤 chunk（星河描繪／星點），reduced-motion 靜止、載入失敗完整顯示；評估紀錄見 `docs/DEVIATIONS.md` |
| 儲存 | 本機優先 `storage.ts` + `vaultDB.ts`；選用 Supabase Auth + RLS |
| 探索層 | `/api/mcp` 與 `/llms.txt` 提供確定性事實層，供外部助理引用 |
| 驗證 | 閘門選擇見 [`AGENTS.md`](./AGENTS.md)；套件矩陣見 [`docs/README.md`](./docs/README.md) |

套件精確版本以 `package.json` 為準，不要在本文件手寫。

---

## 5. 產品核心：零 LLM 確定性引擎

核心排盤與推演不呼叫外部生成模型。雲端帳號與同步為選用能力；未登入仍可離線使用。分級權益集中於 `src/lib/entitlements.ts`（Ask-First）。商業路線與金流里程碑見 [`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md) 與 [`docs/BUSINESS_BLUEPRINT.md`](./docs/BUSINESS_BLUEPRINT.md)。

---

## 6. REST 與 MCP API 契約總覽

全線 API 經 `src/lib/apiGuard.ts` 限流與參數驗證（無效請求 `400`），對外 `fetch` 使用 `AbortSignal.timeout(...)`。即時路由清單以 L0 快照第 5 節為準。本地契約見 [`src/app/api/AGENTS.md`](./src/app/api/AGENTS.md)。

| 端點 | 方法 | 職責 |
| :--- | :---: | :--- |
| `/api/analyze` | `POST` | 東西十脈確定性排盤、交叉驗證與總論 |
| `/api/kb` | `GET` | 離線典籍全文檢索與分區載入 |
| `/api/tarot` | `POST` | 偉特塔羅牌陣（主站 API；獨立子站仍走離線核心） |
| `/api/liuyao` | `POST` | 京房六爻起卦 |
| `/api/compat-timing` | `POST` | 雙人合盤與個人化擇吉 |
| `/api/mcp` | `GET/POST` | MCP JSON-RPC 2.0 確定性事實層 |
| `/api/mcp-export` | `POST` | 結構化命盤匯出 |
| `/api/health` | `GET` | 健康檢查 |
| `/api/checkout` · `/api/webhooks/stripe` | `POST` | 訂閱結帳與 Webhook 骨架 |
| `/api/auth/*` · `/auth/callback` | `GET/POST` | 選用登入與 Supabase PKCE 回呼 |
| `/api/account/delete` · `/api/supabase/health` · `/api/cloud/backup` · `/api/push/subscribe` | 多方法 | 帳號刪除、雲端健康、備份與推播訂閱 |

`/api/mcp` 現行 **11** 個工具（清單以 `src/lib/mcp/manifest.ts` 與 [`docs/API_AND_MCP_CONTRACT.md`](./docs/API_AND_MCP_CONTRACT.md) 為準）。工具名稱與既有輸出欄位維持向後相容；破壞性 schema 變更屬 Ask-First。

---

## 7. 品質閘門（架構層）

變更類型對應的單一閘門寫在 [`AGENTS.md`](./AGENTS.md)。`npm run verify` 串聯 `kb:audit` → `tarot:audit` → `sync:audit` → `design:audit` → `test:engines`（`scripts/tests/01–05`）→ `tsc --noEmit`。視覺與路由另走 `npm run gate`。文件同步走 `npm run docs:sync` / `docs:check`；程式地圖走 `npm run map:sync` / `map:check`。

---

## 8. 目標演進：單一核心 × 多殼應用

商業路徑是先拆垂直訂閱應用（`GENSHU · TAROT` / `BAZI` / `ZIWEI`），再匯流旗艦完整版。禁止複製成多個獨立 Repo。現行 Layer DAG 對應未來套件：

```mermaid
flowchart TB
  subgraph SharedCore["Shared packages (Zero-DOM)"]
    Core["packages/core ← src/lib/{data,utils,engines,types}"]
    UI["packages/ui ← src/components/common + CIS tokens"]
    Ent["packages/entitlements ← src/lib/entitlements.ts"]
  end
  subgraph Apps["apps/* shells"]
    AppTarot["apps/app-tarot"]
    AppBazi["apps/app-bazi"]
    AppZiwei["apps/app-ziwei"]
    WebFlagship["apps/web-flagship"]
  end
  subgraph Cloud["Single GENSHU ID"]
    Auth["Supabase Auth + user_profiles"]
    Ledger["user_entitlements Multi-SKU ledger"]
  end
  Core --> AppTarot
  Core --> AppBazi
  Core --> AppZiwei
  Core --> WebFlagship
  UI --> AppTarot
  UI --> WebFlagship
  Ent --> AppTarot
  Ent --> WebFlagship
  AppTarot <--> Auth
  WebFlagship <--> Auth
  AppTarot <--> Ledger
  WebFlagship <--> Ledger
```

抽離邊界：
1. 新演算法與典籍留在 `src/lib/{data,utils,engines}`，保持零 DOM / 零 `next/*`。
2. `src/lib/entitlements.ts` 擴充時維持單品 SKU 與旗艦向下解鎖（Ask-First）。
3. `user_profiles` 屬於 GENSHU ID 全域資產，跨 App 生辰漫遊。

獨立塔羅子品牌實作見 [`docs/TAROT_APP_ARCHITECTURE.md`](./docs/TAROT_APP_ARCHITECTURE.md)。
