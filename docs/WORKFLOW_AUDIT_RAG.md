# 工作流程減法稽核與 RAG 檢索層（2026-12-23）

> **歷史量測（2026-12-23 快照）**：下表耗時與步驟為當日實測；現行 verify 另含 `brand:check`，步驟以 `scripts/verify.mjs` 為準。
Lee 指示：自動檢查思考進化，刪除重複但沒有意義的工作流程，RAG 思維。

## 量化盤點（本機實測 2026-12-23）

| 步驟 | 耗時 | 抓到過的問題 | 裁決 |
|---|---|---|---|
| kb:audit | 0.5s | 典籍 manifest 漂移 | 保留，併入 verify 平行 |
| tarot:audit | 0.3s | 題庫/牌庫完整性 | 保留，平行 |
| sync:audit | 0.4s | 文件計數漂移、seoRoutes 漏推（CI 連紅真根因） | 保留一次；刪 release 內重複執行 |
| design:audit | 0.9s | token 漂移 | 保留，平行 |
| test:engines | 35.4s | 引擎回歸（37 項） | 保留；文件/文案批不跑 |
| typecheck | 7.8s | 型別錯誤 | 保留，與 engines 平行 |
| build | 約 1–2 分 | 路由/SSG 錯誤 | 視覺/路由批才跑 |
| test:e2e | 約 1 分 | hydration #418、溢出、console 錯誤 | 視覺/路由批才跑 |
| CI 全套重跑 | 約 5 分 | 遠端漂移（本機遮蔽） | 保留（Lee 已裁決不加速 CI） |
| 陰陽截圖 | 人工 | 視覺醜/切邊/壓字 | 只限視覺批；非視覺批刪除 |
| release 內 kb:audit+sync:audit | 重複 | 無新證據（verify 同批重跑） | **刪除** |
| 每批手動串 release→verify→build→e2e 逐項回報 | 重複 | 無 | **合併為 `npm run gate` 一次回報** |
| 文件/文案批跑全套 engines+build+e2e | 約 3 分 | 無（未觸引擎/路由/視覺） | **刪除，改 `verify:fast`** |

## 前後流程對照

- 前：release（含重複 audit）→ verify（串行 6 步）→ build → e2e → 截圖（不分批型）→ 推送 → CI 全套 → 部署 → 逐項回報未驗證。
- 後：先 `npm run rag -- "關鍵詞"` 檢索證據 → 依批型選一閘門（文件/文案 `verify:fast`；引擎 `verify`；視覺/路由 `gate`+截圖）→ release（只 bump+docs:sync，必帶 seoRoutes）→ 推送 → CI/部署結果一次回報。

## RAG 檢索層

`npm run rag -- "問題或關鍵詞"`：BM25 排序檢索 `AGENTS.md`、`GEMINI.md`、`BRAND_CIS.md`、`CONTRIBUTING.md`、`ARCHITECTURE.md`、`CHANGELOG.md`、`README.md`、`docs/*.md`（不含 archive）、`.agent/**`、`skills/*/SKILL.md`、巢狀 `src/**/AGENTS.md`、`.cursor/rules/*.mdc`，回傳 file:line 片段。規則：先查再答、先對齊再生成；無命中就明說未記錄，不憑記憶編造；引用結論附 file:line。

## 保留的品質關卡（不刪）

引擎確定性、sync:audit 防漂移、e2e hydration/溢出、視覺批陰陽截圖、CI 遠端驗證、真機判準。刪的是重複執行與無證據價值的儀式，不是關卡本身。


## 2026-12-24 新增規則
- release 推送帶全部生成文件含 README 與 seoRoutes.ts，推後查 CI 最終狀態，部署 health 不等 CI 綠。
- 每批完成自動規劃啟動下一批，里程碑回報優化了什麼；等待指令是偷懶。
- 人類視覺使用與沉浸式體驗優先於 SEO／爬蟲／程式正確。
- 文件內文數字以 PROJECT_STATE.generated.md 為準，不手寫引擎／路由數防漂移。
