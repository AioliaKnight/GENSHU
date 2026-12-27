# GENSHU · 玄樞 — Architecture Deviations & Deliberate Decisions (`DEVIATIONS.md`)

> Adopted from `mksglu/context-mode` (`docs/architecture/modules/DEVIATIONS.md` pattern).
> Records intentional gaps between historical design docs/conventions and actual production code so AI agents and contributors never accidentally "revert" deliberate product decisions.

| Date | File / Scope | Question | Decision | Reason |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-21 | `src/app/api/` · `AGENTS.md` | Why is there no `/api/consult` or `OPENAI_API_KEY` LLM chat endpoint despite early roadmap mentions? | Intentionally sunset external LLM wrappers; 100% deterministic astronomical + 108-DB core. | Eliminates AI hallucination & token marginal cost (92%–96% target margin) while exposing `/api/mcp` as an upstream fact layer for external AI assistants. |
| 2026-12-21 | `package.json` · `src/app/api/mcp/route.ts` | Why keep `@opentelemetry/api` while removing `@vercel/otel` and `@opentelemetry/api-logs`? | Keep only `@opentelemetry/api` (`v12.237`). | `src/app/api/mcp/route.ts` directly imports `trace` and `SpanStatusCode` from `@opentelemetry/api`; the other two packages had zero imports in `src/`. |
| 2026-12-21 | `src/features/tarot/` | Why were `CustomSpreadStudio.tsx` and `FreeformTabletopStudio.tsx` deleted instead of hidden? | Permanently removed (`v12.239`); divination tab renders the classic 10-spread workspace directly. | Reduces UI cognitive load and maintenance surface; keeps `/tarot-app` focused on calm, high-craft classic spreads. |
| 2026-12-21 | `src/features/tarot/core/academyCurriculumDB.ts` | Why are GitHub open-source project attributions excluded from Tarot Academy resources? | Removed all 8 GitHub project listings (`v12.238`); keep classical Tarot bibliography only. | Consumer-facing Tarot UI avoids engineering/open-source jargon and stays cohesive with the Song-kiln editorial voice (enforced by `npm run sync:audit`). |
| 2026-12-21 | `src/lib/supabase/authActions.ts` · `src/app/auth/callback/route.ts` | Why store post-login return path in a short-lived `genshu_auth_return_to` cookie instead of `?next=` query param? | Use exact `/auth/callback` `redirectTo` + `SameSite=Lax` cookie (`v12.237`). | Prevents Supabase Redirect URL allowlist from stripping query parameters and bouncing `/tarot-app` sign-ins back to the flagship homepage. |
| 2026-12-21 | `src/app/auth/callback/` · `src/app/api/auth/*` · `src/app/api/cloud/backup/` | Why do Supabase SSR `/auth/callback` and `/api/auth/google*` + `/api/cloud/backup` coexist? | Intentional dual-layer Auth & Cloud Backup architecture (`v12.247` documented). | `LoginScreenClient`, `AccountCloudDialog`, `LocalDataEraserCard`, `useAuthSession`, and Tarot `SettingsDrawer` actively consume `/api/auth/session`, `/api/auth/google`, `/api/auth/logout`, and `/api/cloud/backup`; do not treat as dead legacy routes without migrating all 5 UI consumers and `03-api-and-routes.mjs`. |
| 2026-12-21 | `package.json` · `scripts/sync-docs.mjs` · `scripts/release-bump.mjs` | Why use `AUTO-SYNC` HTML markers in 4 core living docs instead of manually updating version numbers? | Single version SSOT in `package.json` + automated `npm run release` (`v12.254`). | Eliminates dual-track version drift (`12.1.x` vs `v12.2xx`) and stale KB/route counts across README, AI Developer Guide, Business Blueprint, and Roadmap while keeping hand-written prose untouched. |
| 2026-12-21 | `CHANGELOG.md` · `docs/archive/CHANGELOG_ARCHIVE.md` | Why archive pre-`v12.230` release entries out of root `CHANGELOG.md`? | Split active recent changelog from historical archive (`v12.255`). | Root `CHANGELOG.md` had grown to 588 KB (>50% of all repo Markdown bytes), degrading AI context-window scans; archiving keeps 100% history intact while cutting active changelog size by >95%. |
| 2026-12-22 | `src/lib/engines/{ichingStructure,nameDice,runes,tarot}Engine.ts` | Why Math.random in engines despite deterministic rule? | Ritual divination only (coin toss, shuffle, dice, id); chart calculation remains deterministic. | 占卜儀式本質隨機，排盤計算仍確定性；禁止擴散至排盤引擎。 |


| 2026-12-26 | `src/app/story/` · `src/proxy.ts` · `src/lib/supabase/cookieOptions.ts` | Why do story routes live under `/story` on www, while `story.genshu.app` rewrites `/` to `/story`? Why is `.genshu.app` cookie domain production-only? | Keep `src/app/[module]` as the only root dynamic segment; story pages stay under `/story`. Share Supabase auth cookies with `domain=.genshu.app` only when hostname is `genshu.app` or `*.genshu.app`. | Root `/[bookSlug]` would collide with studio halls. Host-only cookies keep localhost, Playwright, and `*.vercel.app` previews working. Phase 1 chapters stay bundled Markdown; no `supabase/migrations/` for story tables. |

## 2026-12-24 補登
- 同意畫面僅放活盤實驗室（v12.342），不全站。
- 節慶限定立繪僅節慶前後 3 天窗口出現（v12.365），平日池排除。
- 通知溫柔三種（晨間一句／節慶印記／記分核對），可全關、斷簽不催（v12.362）。
- 主 App 首頁是今日書房不是活盤；活盤為 20 模組之一。
- facial 引擎移除（v12.351），文件標已移除。
- 2026-12-24：刪除殘留 `facialBioSignalEngine` 原始碼與 vault 鍵 `genshu_facial_scan_latest_v1`；舊備份若仍含該鍵，還原時忽略未知鍵、不拋錯。
- 2026-12-24：紫微閏月維持 `fixLeap: true`（十五前本月／十六起次月）、晚子時進日、壬干四化「壬梁紫左武」。三者只做口徑揭露與黃金測試，不改盤面計算。《全書》閏月整月作次月與「壬梁紫府武」僅列並列派別。
- 2026-12-24：Plan B 古典詞庫加深維持 108 座、就地擴充既有四檔。原典採四庫本公版原文，轉寫為通行繁體；《煙波釣叟歌》以《遁甲演義・卷一》所錄《煙波釣叟賦》為準。《六壬大全》卷九、卷十所收《畢法賦》作為六壬斷課心法，不另立第 109 座詞庫。
- 2026-12-24：前台文本多樣性升級不新增詞庫檔。變體寫入既有敘事庫，組裝層放在 `src/lib/engines/classicalProseComposer.ts`。大六壬「重新起課」改為明示「切換下一時辰」，同一時刻仍得同一課。
- 2026-12-24：方案一至三核心算法升級。大六壬排盤自資料層移至 `daliurenEngine.ts`，維持 108 座詞庫。日主旺衰交叉驗證門檻與八字主盤對齊為 `>= 50`。紫微預設仍為中州「壬梁紫左武」；`siHuaSchool=quanshu` 為可選並列，不改預設盤。
- 2026-12-24：Wave-2 日主文案改走三檔（身強／中和／身弱）。八字喜用神在正格仍以 `strengthScore >= 50` 作扶抑分流，避免無故改寫黃金盤喜用；僅專旺／假從改順勢取用。合盤六合優先於破／刑，故寅亥、巳申維持既有六合讀法。
- 2026-12-24：統一視覺與手機工效升級。`/home` HERO 收斂高度並加雙主題遮罩以保住首屏 CTA；`/tools` 手機羅盤快報改單行膠囊並預留底欄空間；工作室頁補語義 `<h1>`（活盤實驗室沿用既有主標）；`/pricing` 與 `/research` 接上共用頂欄。不改塔羅五分頁、權益、法務文案與 65/25/10 權重。
- 2026-12-24：立繪完整顯示優先於過矮橫幅。`/home` HERO 以原生 4:5 直式畫框完整露出 900×1125 立繪；手機高度上限 `min(46dvh, 392px)` 以保住首屏 CTA 並避開底欄，桌機高度 `min(56dvh, 520px)`。品牌頁立繪與活盤今日立繪同步改回完整構圖。塔羅牌框統一原生 `100/171`。
- 2026-12-24：跨代理統一入口以根目錄 `AGENTS.md` 為廠商中立單一契約，供 Muse、Gemini、Cursor、Codex 與其他編碼代理接管。`GEMINI.md` 只做 Gemini 薄指標；Cursor 維持 `.cursor/rules/genshu-core.mdc`。不另立單一廠商專用入口檔，避免其他代理無法乾淨接手。
- 2026-12-25：站內產品路由維持零外部 LLM。`src/lib/brand.ts` 品牌頁 FAQ 仍有「AI 只輔助整理與解說」舊句，屬消費者文案，本文件批不改執行期字串；工程契約以 `AGENTS.md` 零 LLM 為準。
- 2026-12-25：方案 C 文案多樣性升級不新增第 109 座詞庫。變體寫入既有敘事庫與 `classicalProseComposer.ts`；挑選一律 `pickByFingerprint`／`fnv1a32`。
- 2026-12-25：Package B 西方與占卜詞庫加深維持 108 座、就地擴充既有檔。塔羅採 Waite 1911 公版圖鑰自行轉寫；古典占星採 Lilly 1647 與 Ashmand 1822；吠陀採《BPHS》《Jaimini Sutras》自行繁體轉寫；盧恩採中世紀盧恩詩；卡巴拉採公版《Sefer Yetzirah》字母分類。互／錯／綜專屬讀法寫入既有 `ichingTransformDB.ts`，不另立第 109 座。
- 2026-12-25：Package F 跨系統薄庫加深維持 108 座。`BIFA_FU_CORE_DB` 仍鎖 12 條，百法另表 `BIFA_FU_HUNDRED_DB`。瓦倫斯／希臘化既有 VB-01..18、LOT-01..12、STAR-01..12 計數不變，阿格里帕對應另表匯出。畢達哥拉斯敘事寫入既有 `vernacularNarrativeDB.ts`，不另立第 109 座。
- 2026-12-25：UI-1／UI-2 前台露出既有 108 詞庫，不新增詞庫檔。客戶端只吃引擎附上的精簡視圖或既有已匯入查詢結果；`ClassicalProseBlock` 零詞庫匯入。既有字串欄位維持不變，避免打斷引擎與多樣性測試。
- 2026-12-25：`/wiki` 書案圖恢復原生 `aspect-[16/9]`，完整露出 `wiki-archive-scroll.jpg`，不再沿用先前為首屏搜尋而裁成的 `16/7`／`24/8`。六大專論維持本頁綜論、不另開 slug，以免百科靜態頁數與 sitemap 計數漂移。`soften()` 只改寫整詞恐嚇用語，古典術語複合詞保持原字。
- 2026-12-27：動畫函式庫評估（Motion／Anime.js／Konva／gifenc）只引入 Anime.js 5.1.0（MIT、零依賴）。Motion 為 framer-motion 15 的包裝層、專案已有 38 檔 LazyMotion 用法，引入只多一層重複；Konva 需再加 react-konva 且無拖曳編輯器需求，既有 canvas 手寫足夠；gifenc 2022 後停滯且站內無 GIF 匯出出口，留沙盒做社群素材。Anime.js 以動態 import 只進活盤 chunk，做星河主曲線描繪入場與星點依序亮起，尊重 prefers-reduced-motion，載入失敗保持靜態完整曲線。
- 2026-12-28：刪除 Godot 專案 `godot-genshu/`（16 檔）與 `godot:export:web` script、`/living-app` 的 Godot runtime 偵測／iframe 切換。`/living-app` 只保留原生星圖網頁引擎；`public/living-app/astrolabe/` 資產保留。
- 2026-12-28：金流文件對齊實作。藍新 checkout/webhook/return 已進 main，商店審核與信箱認證未完成前不宣稱可收款；Paddle／Polar 因命理類別限制不推，商業藍圖舊 Paddle 規劃以此為準。
