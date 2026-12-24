# GENSHU · 玄樞 — 任務對檔案路由矩陣（AGENT_ROUTING）

> 本頁是 AI 代理的任務分流表。開工仍先讀 L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) 與 [`docs/CODEBASE_MAP.generated.md`](./CODEBASE_MAP.generated.md)，再讀根目錄 [`AGENTS.md`](../AGENTS.md)（Muse／Codex／一般代理的中立入口）。Gemini 由 [`GEMINI.md`](../GEMINI.md) 轉入；Cursor 由 [`.cursor/rules/genshu-core.mdc`](../.cursor/rules/genshu-core.mdc) 轉入。
> 每一列只載入該列「必讀文件」與「對應 Skill 套件」。Ask-First 檔案未經人類確認不得改。  
> 分數帶對照見 [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md)。觸控標準：**`>= 40px`（緊湊網格例外 `>= 38px`）**。

## 三引擎職責（評分／交叉驗證列必讀）

| 引擎 | 職責 | 主要呼叫方 | 消費者 UI |
| :--- | :--- | :--- | :--- |
| `src/lib/engines/hecanCounterEvidenceEngine.ts` | 八字 × 紫微雙盤反證審計：列出共振／部分分歧／顯著反證，並拆解時辰邊界與歷史夏令時把握度。不做十脈加權。 | `HecanCounterEvidenceCard.tsx` 直接呼叫 `runBaziZiWeiCounterEvidenceAudit`；`scripts/tests/01-classic-engines.mjs` 有回歸斷言。 | `CrossVerificationPanel.tsx` 底部合參卡 |
| `src/lib/engines/crossVerificationEngine.ts` | 六維 × 十脈加權交叉驗證、東西均分、離散度與極性（`score >= 68` 利好、`score <= 52` 警示）。 | `multiSystemEngine.ts` 的 `runUnifiedAnalysis` 呼叫 `buildCrossVerification`；`/api/analyze` 走同一管線。 | `CrossVerificationPanel.tsx` 主矩陣 |
| `src/lib/engines/schoolConflictGraphEngine.ts` | 跨派系衝突圖譜：具名衝突偵測、峰值加權張力、類別多樣排序，產出 `schoolConflictReport`。 | `overallSynthesisEngine.ts` 呼叫 `buildSchoolConflictReport`；`narrativeComposerEngine.ts` 只讀報告型別。 | `SchoolConflictArbitrationChamber.tsx`（總覽與交叉驗證頁） |

三者不可互相替代：合參反證看雙盤是否打架；交叉驗證看十脈分數；衝突圖譜看流派為什麼不同意。

## 十二類任務路由

| 任務類別 | 必讀文件 | 主要修改路徑 | 禁碰／Ask-First 檔案 | 必跑 Gate | 對應 Skill 套件 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1. 引擎／演算法 | [`docs/ALGORITHM_SPEC_ATLAS.md`](./ALGORITHM_SPEC_ATLAS.md)、[`src/lib/engines/AGENTS.md`](../src/lib/engines/AGENTS.md)、[`ARCHITECTURE.md`](../ARCHITECTURE.md)、[`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) §6.B | `src/lib/engines/*.ts`（活盤改 `src/lib/engines/living-chart/`，繪圖改 `src/lib/renderers/`）、`src/lib/types/`、`scripts/tests/01–02`、`05` | 15 支相容 re-export shim；`Math.random()` 不得進入排盤引擎；權重 `65/25/10` 為 Ask-First | `npm run verify` | Bundle A：`mingli-unified` + `metaphysics-algorithms` + `cross-tradition-dialectics` + `surgical-tdd-workflow` + `playwright-e2e-and-tdd` |
| 2. 評分／交叉驗證與輸出文案一致性 | 本頁「三引擎職責」、[`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md)、[`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`](./NARRATIVE_AND_CONFLICT_ARCHITECTURE.md)、[`skills/cross-tradition-dialectics/SKILL.md`](../skills/cross-tradition-dialectics/SKILL.md) | 依職責改上表對應引擎；文案對齊 `plainLanguageDigest`／`plainReason`、`src/lib/scoreBands.ts`、交叉驗證面板圖例 | 不得把合參反證、十脈加權、派系衝突寫進同一個引擎；`entitlements.ts` 仍屬 Ask-First | `npm run verify` | Bundle A |
| 3. 詞庫／KB 加深（108 座上限） | [`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md)、[`docs/DEVIATIONS.md`](./DEVIATIONS.md)、[`src/lib/data/AGENTS.md`](../src/lib/data/AGENTS.md)、[`src/lib/engines/AGENTS.md`](../src/lib/engines/AGENTS.md) | 既有 `src/lib/data/*DB.ts` 就地擴充；`src/lib/data/index.ts`；必要時 `node scripts/sync-knowledge-db.mjs --manifest-only` | **禁止新增第 109 座** `*DB.ts`；禁止手改 `kbManifest.generated.ts`；`data/` 不得匯入 `engines/` | `npm run kb:audit` + `npm run verify` | `metaphysics-algorithms` + `context-mode-hygiene` |
| 4. UI／UX 與手機工效 | [`src/components/AGENTS.md`](../src/components/AGENTS.md)、[`skills/mobile-ux-and-a11y/SKILL.md`](../skills/mobile-ux-and-a11y/SKILL.md)、[`skills/cis-editorial-design/SKILL.md`](../skills/cis-editorial-design/SKILL.md)、[`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) §6.D | `src/components/panels/`、`src/components/common/`、`src/app/globals.css` | 不得硬編碼彩虹色或陰影；觸控 **`>= 40px`（緊湊網格例外 `>= 38px`）**；CJK `>= 11.5px` | `npm run gate` + 陽／陰截圖 | Bundle B：`cis-editorial-design` + `design-engineering-motion` + `mobile-ux-and-a11y` + `react-nextjs-perf` + `svg-craft` |
| 5. 導覽／版面 | [`src/components/AGENTS.md`](../src/components/AGENTS.md)、[`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) §2、[`ARCHITECTURE.md`](../ARCHITECTURE.md) | `src/components/layout/MobileBottomNav.tsx`、`SiteMasthead.tsx`、`src/app/page.tsx`、`StudioAppClient.tsx` | 五格底欄必須互斥覆蓋 20 專館；不得拿掉使用者可見路由（Ask-First） | `npm run gate` | Bundle B + `playwright-e2e-and-tdd` |
| 6. 塔羅子站（五分頁與合規守衛） | [`src/features/tarot/AGENTS.md`](../src/features/tarot/AGENTS.md)、[`docs/TAROT_APP_ARCHITECTURE.md`](./TAROT_APP_ARCHITECTURE.md)、[`docs/TAROT_PRINT_SPEC.md`](./TAROT_PRINT_SPEC.md) | `src/features/tarot/**`、`src/app/tarot-app/**` | 五分頁固定為今日／占卜／牌典／學院／日誌（改分頁 Ask-First）；禁止 `fetch("/api/tarot")`；禁止 `吉凶`／`大凶` | `npm run tarot:audit` + `npm run sync:audit`；UI 再跑 `npm run gate` | `mingli-unified` + `geo-mcp-and-pwa` + `cis-editorial-design` |
| 7. SEO／wiki／llms | [`docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md`](./SEO_CRAWLER_POLICY_AND_SUBMISSION.md)、[`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) §9 | `src/lib/seoRoutes.ts`、`src/app/sitemap.ts`、`src/app/robots.ts`、`src/app/llms.txt/`、`src/app/llms-full.txt/`、`src/lib/wikiArticles.ts`、`src/app/wiki/` | 不得手寫 `SITE_RELEASE_LASTMOD`；`STANDALONE_CHILD_APPS` 只從 `seoRoutes.ts` 消費 | `npm run sync:audit` | Bundle C：`geo-mcp-and-pwa` + `react-nextjs-perf` |
| 8. Supabase／權益／法務 | [`src/app/api/AGENTS.md`](../src/app/api/AGENTS.md)、[`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md)、[`docs/LIVING_CHART_FREE_PRO_SPLIT.md`](./LIVING_CHART_FREE_PRO_SPLIT.md)、[`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md) | `src/lib/supabase/*`、`src/proxy.ts`、`src/app/api/**`、`src/app/api/account/delete`、`src/lib/auth/sessionCrypto.ts` | **Ask-First**：`supabase/migrations/`、`src/lib/entitlements.ts`、`src/lib/legal.ts` | `npm run verify`（含 `03-api-and-routes.mjs`） | Bundle C／D：`monorepo-and-monetization` + `security-csp-and-a11y` |
| 9. 品牌／CIS | [`BRAND_CIS.md`](../BRAND_CIS.md)、[`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md)、[`docs/BRAND_ASSET_INDEX.md`](./BRAND_ASSET_INDEX.md)、[`docs/archive/BRAND_UIUX_COMPARISON_8cdedec.md`](./archive/BRAND_UIUX_COMPARISON_8cdedec.md) | `src/lib/brand.ts`、`src/lib/palette.ts`、`src/app/globals.css`、`src/components/common/BrandEmblem.tsx` | 不得改測試守衛的 CIS 專有名詞；歷史對照只讀 archive | `04-editorial-guards.mjs` 所在之 `npm run verify` + 陽／陰檢查 | `cis-editorial-design` + `svg-craft` |
| 10. 靈獸系統 | [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./MASCOT_COMPANION_AND_RITUAL_SYSTEM.md)、[`BRAND_CIS.md`](../BRAND_CIS.md) 附錄 B | `src/lib/mascot/`、`src/components/home/`、`public/mascot/` | 禁止跨物種替換：易經／塔羅用 `xuanhu`，Onboarding 用 `shuhe` | UI 批 `npm run gate`；純文案 `npm run verify:fast` | `cis-editorial-design` + `mobile-ux-and-a11y` |
| 11. QA／發版 | [`docs/WORKFLOW_AUDIT_RAG.md`](./WORKFLOW_AUDIT_RAG.md)、[`CONTRIBUTING.md`](../CONTRIBUTING.md)、[`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) §6.I | `scripts/verify.mjs`、`scripts/tests/`、`CHANGELOG.md`、`package.json`（發版才 bump） | 不得手改 generated／AUTO-SYNC；release 推送必須帶齊生成檔 | 依批型：`verify:fast`／`verify`／`gate`；發版 `npm run release` | Bundle D：`security-csp-and-a11y` + `playwright-e2e-and-tdd` + `cis-editorial-design` + `monorepo-and-monetization` + `context-mode-hygiene` |
| 12. 純文件 | [`docs/README.md`](./README.md)、本頁、[`AGENTS.md`](../AGENTS.md)、[`GEMINI.md`](../GEMINI.md)、[`ARCHITECTURE.md`](../ARCHITECTURE.md)、[`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) | `docs/**`（AUTO-SYNC 區塊除外）、`AGENTS.md`、`GEMINI.md`、`.cursor/rules/`、子目錄 `AGENTS.md`、`.agent/`、`.github/pull_request_template.md` | 禁止手改 `docs/PROJECT_STATE.generated.md`、`docs/CODEBASE_MAP.generated.md`、`<!-- AUTO-SYNC:* -->` | `npm run docs:check` + `npm run map:check` + `npm run verify:fast` | `context-mode-hygiene` |

## 使用規則

1. 先 `npm run rag -- "關鍵詞"`，無命中就寫「未記錄」。
2. 改引擎前先查 [`docs/CODEBASE_MAP.generated.md`](./CODEBASE_MAP.generated.md)：若列為 shim，改真正實作檔。
3. 單檔超過 16 KB 或標 `>1500L` 時，用短腳本過濾，不要整檔倒進上下文。
4. 視覺或路由變更才截陽／陰圖；純文件批不要跑 e2e。
