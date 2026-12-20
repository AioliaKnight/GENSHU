# GENSHU · 玄樞 — 專案文件總索引（Documentation Hub）

> 本頁為全倉文件導覽中樞，明確劃分每份文件的**閱讀對象**、**單一職責**與**權威數據來源**，避免 AI 代理或工程師在不同文件間產生認知歧義。

---

## 1. 單一事實來源（Single Source of Truth）

| 資訊類型 | 唯一權威來源 | 說明 |
| :--- | :--- | :--- |
| **典籍模組數、總容量、條目稽核與開源 Repo 目錄** | [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts)<br>[`src/lib/data/githubResearchCatalog.generated.ts`](../src/lib/data/githubResearchCatalog.generated.ts) | 由 `npm run kb:sync`、`node scripts/sync-knowledge-db.mjs --manifest-only` 與 `npm run kb:audit` 自動生成與稽核，禁止手改 |
| **回歸測試與架構守衛總數** | `npm run verify`（[`scripts/test-engines.mjs`](../scripts/test-engines.mjs)） | 即時執行五套模組化回歸與守衛測試（含黃金基準與百盤壓測）+ TypeScript 嚴格檢查 |
| **實機瀏覽器與雙主題渲染驗證** | `npm run test:e2e`（[`scripts/smoke-e2e.mjs`](../scripts/smoke-e2e.mjs)） | Playwright 實測 20 個 `/[module]` 專館 ＋ `/`・`/home`・`/brand` 三層入口 ＋ `/privacy`・`/terms`・`/support` 雙平台合規頁 × Desktop/Mobile × Yang/Yin |
| **正式上線網域（Production Domain）** | `https://www.genshu.app/`（`.env.example` · `src/lib/seoRoutes.ts`） | 旗艦主站唯一權威網域（Canonical / Sitemap / Robots / OG / OAuth 基準） |
| **正式路由、SEO 與雙平台法務定義** | [`src/lib/seoRoutes.ts`](../src/lib/seoRoutes.ts) · [`src/lib/legal.ts`](../src/lib/legal.ts) | 定義 `/` 產品介紹、`/home` APP 首頁、`/brand` 品牌頁、20 個 `/[module]` 專館與 `/privacy`、`/terms`、`/support` 商店合規靜態路由 |
| **品牌色彩、三大基底 LOGO 與商品分級權益** | [`src/lib/palette.ts`](../src/lib/palette.ts) · [`src/components/common/BrandEmblem.tsx`](../src/components/common/BrandEmblem.tsx) · [`src/lib/brand.ts`](../src/lib/brand.ts) · [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) · [`src/lib/entitlements.ts`](../src/lib/entitlements.ts) | CIS v7.5 青瓷底 × 白底 × 黑底純淨三大官方基底 LOGO（`TRI_GROUND_VI_SPECS`）程式端權威實作 |
| **書房三靈獸陪伴、宋窯器物圖檔與定心打卡成就** | [`src/lib/mascot/genshuTrioProfile.ts`](../src/lib/mascot/genshuTrioProfile.ts) · [`src/lib/mascot/mascotCompanionBank.ts`](../src/lib/mascot/mascotCompanionBank.ts) · [`src/lib/mascot/companionAchievements.ts`](../src/lib/mascot/companionAchievements.ts) · `public/mascot/emblems/` | 三靈獸 51 款動作圖（9 態含害羞連擊）、18 組宋窯器物 SVG、三靈各自獨立五階等級與被動、閒聊話匣（45 則主題對話）、Lv.1 分類三靈小劇場（36 齣）、36 句四時辰問候、撫摸連擊 Combo（24 則）、138 則笑話／48 餵點心／48 一言籤與頁面玩法說明、3 模式定心儀式與 20 項成就唯一實作 |
| **BaziQA 200 題寫實人生校準（流年事件領域／早年／婚姻四型／身心偏枯）** | [`src/lib/engines/baziRealLifeCalibrationEngine.ts`](../src/lib/engines/baziRealLifeCalibrationEngine.ts) · [`src/components/panels/overview/RealLifeCalibrationCard.tsx`](../src/components/panels/overview/RealLifeCalibrationCard.tsx) | `v12.41` 零 LLM 逆向推演指定年份 Top 5 有感領域、0–24 歲早年大運與學習風格、五行偏枯非醫療負荷提醒與婚姻四型現實分類，並於 `v12.42` 補齊平淡現實基準線（Anti-Drama Guardrail）、港澳 1941–1945 戰時夏令時與十二長生／旬空白話導讀 |
| **確定性多年份事件激發、日主阻尼與 v2.4 分層匯出** | [`src/lib/engines/baziMultiYearEventEngine.ts`](../src/lib/engines/baziMultiYearEventEngine.ts) · [`src/lib/engines/aiChartExportEngine.ts`](../src/lib/engines/aiChartExportEngine.ts) · [`src/lib/engines/overallSynthesisEngine.ts`](../src/lib/engines/overallSynthesisEngine.ts) | `v12.39` 零 LLM 多年份流年 `+rel.` 碰撞 × 紫微三層疊宮評分（`eventActivationScore`）、日主承壓阻尼與 Tier 1 (`65%`) / Tier 2 (`25%`) / Tier 3 (`10%`) `genshu-ai-chart-pack/v2.4` 協議（含 `v12.43` 雙時辰紫微命宮對照與五行失衡雙向體質提示），並於 `v12.40` 整合全盤白話導讀（`plainLanguageDigest`）、互動式術語白話翻譯與近三年轉折雷達（`PlainNarrativeCompanionCard.tsx`） |
| **BaziQA v2.3.0 晚子時雙日柱、三時辰校盤與薄／厚匯出** | [`src/lib/engines/baziEngine.ts`](../src/lib/engines/baziEngine.ts) · [`src/lib/engines/aiChartExportEngine.ts`](../src/lib/engines/aiChartExportEngine.ts) · [`src/components/panels/BaziPanel.tsx`](../src/components/panels/BaziPanel.tsx) | `v12.71` `day_kept_at_23h` 晚子時雙日柱流派對照、邊界時辰三時辰校盤抽屜與薄／厚兩版確定性 AI Markdown 匯出 |
| **首頁每日天象與定心儀軌（每日靜心陪伴迴圈）** | [`src/components/panels/overview/DailySkyRitualCard.tsx`](../src/components/panels/overview/DailySkyRitualCard.tsx) · [`src/components/panels/MasterOverviewPanel.tsx`](../src/components/panels/MasterOverviewPanel.tsx) | `v12.72` 即時 `astronomy-engine` 月相與月亮星座、即時逆行行星條、喜用五行定心語、64 秒 4-4-4-4 方箱呼吸與 30 日 `localStorage` 情緒定心日誌 |
| **塔羅牌陣幾何規則 × 北歐盧恩九界與擲石布** | [`src/components/panels/tarot/TarotSpreadTable.tsx`](../src/components/panels/tarot/TarotSpreadTable.tsx) · [`src/components/panels/RunesPanel.tsx`](../src/components/panels/RunesPanel.tsx) | `v12.69–v12.70` 塔羅關係十字 6 牌／榮格心靈 5 牌五點梅花（22 大牌）與規則條；盧恩 3×3 十字／V 形二選一／奧丁九界／圓形擲石布／古諾斯發音與 Bindrune 橋接 |
| **八字五派古法共識校驗與不確定度評估（v2.5 匯出）** | [`src/lib/engines/baziFiveSchoolReasoningEngine.ts`](../src/lib/engines/baziFiveSchoolReasoningEngine.ts) · [`src/components/panels/bazi/BaziFiveSchoolAuditCard.tsx`](../src/components/panels/bazi/BaziFiveSchoolAuditCard.tsx) · [`src/lib/engines/aiChartExportEngine.ts`](../src/lib/engines/aiChartExportEngine.ts) | `v12.74` 融合 BaziQA / MingLi-Bench / 真一 / mingyu 框架，零 LLM 並行校驗子平、窮通、滴天髓、神煞、盲派五派共識與信賴區間，並輸出 `genshu-ai-chart-pack/v2.5` |
| **即時月相條、90 日天象 `.ics` 行事曆與 PWA 桌面角標** | [`src/lib/utils/celestialIcsExporter.ts`](../src/lib/utils/celestialIcsExporter.ts) · [`src/components/home/HomeLiveSkyStrip.tsx`](../src/components/home/HomeLiveSkyStrip.tsx) · [`public/sw.js`](../public/sw.js) | `v12.75` 即時月相倒數與 RFC 5545 未來 90 日新月／滿月／二十四節氣 `.ics` 訂閱匯出，搭配 App Badging（`setAppBadge`/`clearAppBadge`）實現免伺服器主動留存 |
| **CIS v6.3 全站排版底線與零陰影規範** | [`src/app/globals.css`](../src/app/globals.css) · [`BRAND_CIS.md`](../BRAND_CIS.md) | `v12.76–v12.77` `.editorial-prose`／`.tabular-metrics`／`.meta-dot-strip`、`40px` 粗指標觸控保護、全站 `>= 11.5px` 微字級底線（紫微十二宮 `11px`）與零陰影純淨化 |
| **活盤實驗室導引式心理測驗（52 題含 24 題 MBTI × Jung8 與 21 節點 IRT-EAP）** | [`src/components/panels/living/LivingChartLabPanel.tsx`](../src/components/panels/LivingChartLabPanel.tsx) | `v12.98–v12.100` |
| **全站統一頂部導覽 `SiteMasthead` 與宋瓷四窯旗艦矩陣** | [`src/components/layout/SiteMasthead.tsx`](../src/components/layout/SiteMasthead.tsx) · [`src/components/landing/LandingPageClient.tsx`](../src/components/landing/LandingPageClient.tsx) | `v12.101・v12.105` |
| **第 98 座詞庫 `siteWideLexiconDB`、白話名詞包裝與 SEO×GEO 27 路由** | [`src/lib/data/siteWideLexiconDB.ts`](../src/lib/data/siteWideLexiconDB.ts) · [`src/app/llms.txt/route.ts`](../src/app/llms.txt/route.ts) | `v12.102–v12.104` |
| **商業藍圖 v3.1 三大外部威脅防禦方案與社群廣告安全詞庫白名單** | [`docs/BUSINESS_BLUEPRINT.md`](./BUSINESS_BLUEPRINT.md) · [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md) | `v12.106–v12.107` |
| **離線 PWA 與 Service Worker 升級機制** | [`public/sw.js`](../public/sw.js) · [`src/components/layout/PwaInstallBanner.tsx`](../src/components/layout/PwaInstallBanner.tsx) · [`src/components/layout/PwaServiceWorkerRegistrar.tsx`](../src/components/layout/PwaServiceWorkerRegistrar.tsx) | 離線快取策略（版本號以 `public/sw.js` `CACHE_VERSION` 為準）、`SKIP_WAITING` 即時接管與休眠重載保底 |
| **Supabase Single GENSHU ID、RLS 雲端金庫與帳號刪除** | [`src/lib/supabase/config.ts`](../src/lib/supabase/config.ts) · [`src/lib/supabase/vaultSync.ts`](../src/lib/supabase/vaultSync.ts) · [`src/proxy.ts`](../src/proxy.ts) · [`src/app/auth/callback/route.ts`](../src/app/auth/callback/route.ts) · [`src/app/api/account/delete/route.ts`](../src/app/api/account/delete/route.ts) · [`src/components/auth/LoginScreenClient.tsx`](../src/components/auth/LoginScreenClient.tsx) · `supabase/migrations/` | `v12.220–v12.222` `@supabase/ssr` Session 刷新、`/login` 與 `AccountCloudDialog` Google / Apple / Email Magic Link、PostgreSQL RLS 雲端金庫同步（`user_vault_snapshots`）與 Apple 5.1.1(v) 兩段確認永久刪除帳號 |
| **塔羅 78 張是非／時機庫與心理測量稽核** | [`src/lib/data/tarotYesNoTimingDB.ts`](../src/lib/data/tarotYesNoTimingDB.ts) · [`scripts/audit-tarot-quiz.mjs`](../scripts/audit-tarot-quiz.mjs) | `v12.221` 78 張是非傾向／時機／盲點結構庫與 `npm run tarot:audit`（稽核 112 題 11 模式零套話題庫、0 無效 ID 與選項長度均衡） |

---

## 2. 按對象分類之全倉文件地圖

### A. AI 代理與工程師必讀（Engineering & AI Onboarding）

| 文件 | 職責與何時閱讀 |
| :--- | :--- |
| [`.agent/CATALOG.md`](../.agent/CATALOG.md) · [`.agent/workflows/`](../.agent/workflows/) | **Google Antigravity 代理中樞**：14 套 Skill 角色套件包（含 `design-engineering-motion` 與 `surgical-tdd-workflow`）、`.agent/rules/genshu-core.md` 8 條常駐規則與 4 條可執行工作流 |
| [`AGENTS.md`](../AGENTS.md) | **AI 代理最高契約**：不可違反的工程不變量、CIS v7.5 三基底與七釉規則、變更路由對照表與歷史踩坑速查 |
| [`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) | **完整程式碼圖譜與操作手冊**：5 層單向依賴、6 層 20 頁「UI ↔ Engine ↔ DB」對照矩陣、模組化 `types/` 與拆檔目錄、18 支 API 與 Supabase Auth 契約、Playbooks |
| [`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`](./NARRATIVE_AND_CONFLICT_ARCHITECTURE.md) | **敘事策展 × 跨派系衝突仲裁 × 三層時間縱深規格**：確定性四幕敘事、14 組具名派系衝突裁決協議與本命／大運／流年三層模型 |
| [`docs/ALGORITHM_SPEC_ATLAS.md`](./ALGORITHM_SPEC_ATLAS.md) | **確定性演算法與公式規格圖譜**：端對端運算管線、東西十脈＋活盤核心公式、硬性數學／古法不變量，以及每項演算法對應的回歸測試編號 |
| [`docs/TAROT_APP_ARCHITECTURE.md`](./TAROT_APP_ARCHITECTURE.md) | **GENSHU \| TAROT 獨立塔羅 APP 與 Capacitor 原生打包架構**：`src/features/tarot/` 五層解耦、78 張無框重繪牌面、3 軌 AI 無縫療癒配樂、102 題 11 模式學院＋3D SRS 翻卡＋圖像化逆位九式、Supabase Auth 與雙商店合規規範 |
| [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./MASCOT_COMPANION_AND_RITUAL_SYSTEM.md) | **書房三靈獸陪伴與定心打卡成就規格書**：三靈獸角色聖經、零跨物種錯亂鎖定表、51 款靈獸動作圖、18 組宋窯器物圖檔、五階默契解鎖表、480+ 語錄與劇場／等級擴容配額與 20 項本機成就 Schema |
| [`ARCHITECTURE.md`](../ARCHITECTURE.md) | **系統與商業生態架構白皮書**：Mermaid 高階架構圖、目錄清單、CI/CD 閘門與里程碑演進 |
| [`CONTRIBUTING.md`](../CONTRIBUTING.md) | **協作與提交流程規範**：環境需求、必跑閘門、Conventional Commits、前端效能與雙主題規範 |
| [`CHANGELOG.md`](../CHANGELOG.md) | **版本變更歷史**：按版本遞減記錄各階段重大功能、演算法升級與修復 |
| [`skills/mingli-unified/SKILL.md`](../skills/mingli-unified/SKILL.md) | **十脈推演領域 Skill**：確定性排盤原則、塔羅四層無衝突流派、MCP 與 API 操作規約 |
| [`skills/metaphysics-algorithms/SKILL.md`](../skills/metaphysics-algorithms/SKILL.md) | **命理演算法工程與安全演進 Skill**：演算法修改 TDD 工作流、評分防膨脹校準、反套版規則與跨體系零衝突守則 |
| [`skills/react-nextjs-perf/SKILL.md`](../skills/react-nextjs-perf/SKILL.md) | **Next.js 16 / React 19 效能與打包 Skill**：內化自 Vercel `vercel-react-best-practices`（Bundle 隔離、`LazyMotion`、`startTransition`、`.cv-auto`、零瀑布流） |
| [`skills/cis-editorial-design/SKILL.md`](../skills/cis-editorial-design/SKILL.md) | **CIS v7.5 三基底 VI、編輯美學與 A11y 驗證 Skill**：涵蓋青瓷底 × 白底 × 黑底官方規範，內化自 Anthropic `frontend-design` × Vercel `web-design-guidelines` × Superpowers 驗證紀律 |
| [`skills/mobile-ux-and-a11y/SKILL.md`](../skills/mobile-ux-and-a11y/SKILL.md) | 手機優先觸控 UX、零隱藏導覽與 WCAG 2.2 無障礙規範（整合 `vercel-labs/agent-skills` 與 `ui-ux-pro-max-skill`） |
| [`skills/playwright-e2e-and-tdd/SKILL.md`](../skills/playwright-e2e-and-tdd/SKILL.md) | 系統化除錯、Playwright 20 路由 E2E 與防回歸 TDD 驗證階梯（整合 `obra/superpowers` 與 `playwright-skill`） |
| [`skills/monorepo-and-monetization/SKILL.md`](../skills/monorepo-and-monetization/SKILL.md) | **單一核心多應用 Monorepo 與訂閱變現 Skill**：整合 `vercel/turborepo`、`supabase/agent-skills`、`RevenueCat/purchases-capacitor` 與 `next-intl` |
| [`skills/svg-craft/SKILL.md`](../skills/svg-craft/SKILL.md) | **有機向量與古碑 SVG Skill**：盧恩字型提取、`perfect-freehand` 雕刻輪廓與濾鏡規範 |
| [`skills/cross-tradition-dialectics/SKILL.md`](../skills/cross-tradition-dialectics/SKILL.md) | **東西跨體系辯證與論證 Skill**：陣營內聚度實算、看淨收益不看零風險、分歧成因解析與量表門檻零漂移 |

### B. 計算玄學與數學理論規格（Computational Metaphysics R&D）

| 文件 | 職責與何時閱讀 |
| :--- | :--- |
| [`docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`](./COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md) | **計算命理 × 現代心理學系統架構規格（Living-Chart / NS-CM）**：貝氏活盤、IRT/CAT、Cosinor 節律、SCM 因果反駁、NS-CM v5–v10 與 Zero-Emoji 規範 |
| [`docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`](./MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md) | **高維進化數學理論與演算法推導（v2.2）**：五行氣機微分方程、十神耦合張力、Kuramoto 相位觸發、超圖平衡、CRPS+KOH、5 年局部 Z 分數與專案實作對應總表 |

### C. 品牌識別、商業化與全平台落地（Brand, Business & Scale）

| 文件 | 職責與何時閱讀 |
| :--- | :--- |
| [`BRAND_CIS.md`](../BRAND_CIS.md) | **CIS v7.5 品牌識別指南與設計系統**：青瓷底 × 白底 × 黑底三大官方基底 LOGO 與 9 件 SVG 規範、MI/BI/VI/EI、宋五窯五行色與書腰聯名規範 |
| [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md) | **雙平台 App 上線合規規範書（Apple App Store × Google Play）**：`/privacy`、`/terms`、`/support` 網址總表、Apple Privacy Nutrition Labels、Google Play Data Safety 填報基準與 3.1.2 / 5.1.1(v) 檢查清單 |
| [`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md) | **全平台帳號、金流、雙系統 App 與台灣營運落地規劃**：Supabase Auth Schema/RLS、藍新/綠界/Paddle/RevenueCat 匯流與台灣稅務主體評估 |
| [`docs/BUSINESS_BLUEPRINT.md`](./BUSINESS_BLUEPRINT.md) | **完整商業藍圖與募資計畫書（v3.1）**：2025–2026 全球市場規模（TAM/SAM/SOM）、7 大具名競品深度基準比較、完整 SWOT × TOWS 戰略矩陣、五級變現與單品拆包匯流模型、三情境財務敏感度、階梯募資與 2026–2029 四軌路線圖 |
| [`docs/PITCH_DECK_SCRIPT.md`](./PITCH_DECK_SCRIPT.md) | **12 頁投資人募資簡報講稿與 Top 10 Q&A 防線（v3.0）**：全面對齊 `BUSINESS_BLUEPRINT.md v2.0`（2026 市場數據、7 大競品矩陣、SWOT 優勢與 2026–2029 四階段路線圖），搭配 [`public/pitch/index.html`](../public/pitch/index.html) 使用 |
| [`README.md`](../README.md) | **專案對外首頁總覽**：快速產品導覽、三層首頁分流（`/`・`/home`・`/brand`）＋6 層 20 專館／登入／法務頁與技術棧一覽、本機安裝與 Vercel 部署說明 |

---

## 3. 文件維護守則（Zero Doc-Drift Policy）

1. **避免跨檔重複寫死動態數字**：工程契約類文件（`AGENTS.md`、`README.md`、`ARCHITECTURE.md`、`CONTRIBUTING.md`、`AI_DEVELOPER_GUIDE.md`）統一指向 `kbManifest.generated.ts` 與 `npm run verify`，由 **Test #70** 自動攔截過時寫死計數。
2. **商業與簡報文件同步更新**：凡重大里程碑升級，需同步對齊 `BUSINESS_BLUEPRINT.md`、`PITCH_DECK_SCRIPT.md` 與 `public/pitch/index.html` 的對外數據口徑。
3. **修改前先看測試守衛**：`BRAND_CIS.md` 與 `COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md` 受自動化測試檢核關鍵專有名詞（見 `scripts/tests/02-living-chart.mjs` 與 `scripts/tests/04-editorial-guards.mjs`），修改後務必跑 `npm run verify`。
