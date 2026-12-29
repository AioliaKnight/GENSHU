# API 與 MCP 契約（API_AND_MCP_CONTRACT）

> 路由即時清單以 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) §5 為準。子目錄契約：[`src/app/api/AGENTS.md`](../src/app/api/AGENTS.md)。驗證與限流：`src/lib/apiGuard.ts`。

## 1. 共通約定

- 寫入與計算端點以 `apiGuard` 驗證；無效輸入回 `400`，本文 `{ error: string }`。
- JSON 預設上限 64 KB；超限 `413`。
- 限流鍵為 namespace + 客戶端 IP。回應標頭：`X-RateLimit-Limit`、`X-RateLimit-Remaining`、`X-RateLimit-Reset`；超限另附 `Retry-After`，本文 `{ error: "請求過於頻繁，請於 N 秒後再試" }`，狀態 `429`。
- E2E 可設 `GENSHU_E2E_LOCAL_BYPASS=1` 且來源為 loopback 時略過限流。
- 出生資料走共用 `validateBirthInput`。
- 產品路由零 LLM。日切用 `src/lib/utils/taipeiTime.ts`。
- 對外 `fetch` 必須帶 `AbortSignal.timeout(...)`。

兩套登入並存：Google Drive 備份用 `genshu_session`／`genshu_oauth_state`（`src/lib/auth/sessionCrypto.ts`）；Supabase Auth 用 `@supabase/ssr` cookie，由 `src/proxy.ts` 刷新。

## 2. 路由一覽（`src/app/api/**/route.ts`）

| 路由 | 方法 | 限流／60s | 認證 | 摘要 |
| :--- | :--- | :--- | :--- | :--- |
| `/api/account/delete` | DELETE | — | Supabase session | 自助刪帳 |
| `/api/analyze` | POST | 30 | 公開 | `BirthInput`，上限 16 KB；回 `runUnifiedAnalysis` |
| `/api/auth/google` | GET | 20 | 公開 | 導向 Google OAuth |
| `/api/auth/google/callback` | GET | 20 | OAuth state | 寫入 `genshu_session` |
| `/api/auth/logout` | POST | 20 | session cookie | 清除 cookie |
| `/api/auth/session` | GET | 60 | 讀 cookie | `{ configured, authenticated, user }`，不含 token |
| `/api/checkout` | POST | 15 | 公開 | 預覽模式；`NEXT_PUBLIC_PAYWALL_MODE=enforced` 且無藍新 EPG 連結時 503（有 EPG 連結先回結帳連結） |
| `/api/cloud/backup` | GET/POST/DELETE | 30／15／10 | Google session | Drive `appDataFolder` 金庫快照，POST 上限 2 MB |
| `/api/compat-timing` | POST | 30 | 公開 | `compatibility` 或 `timing`，上限 24 KB |
| `/api/health` | GET | 60 | 公開 | 版號、詞庫數、MCP 摘要 |
| `/api/kb` | GET | 90 | 公開 | `q`／`section`／`book`／`limit`≤50 |
| `/api/liuyao` | POST | 40 | 公開 | 上限 8 KB |
| `/api/mcp` | GET/POST | 60／30 | POST 可選 Bearer | JSON-RPC 事實層 |
| `/api/mcp-export` | POST | 25 | 公開 | 預設 `AiChartExportBundle`；可選 mode |
| `/api/push/subscribe` | GET/POST | — | 公開 | VAPID 狀態／訂閱確認，路由不落地 |
| `/api/story/admin/chapters` | GET/POST/DELETE | — | 管理員密鑰 | 《玄樞 起源》故事章節管理 API（後台管理用） |
| `/api/supabase/health` | GET | — | 公開 | JWKS 與可選 `user_profiles` 探測 |
| `/api/tarot` | POST | 40 | 公開 | 上限 16 KB |
| `/api/webhooks/newebpay` | POST | 60 | 藍新 TradeSha | 藍新金流背景通知回調（商店審核完成前不宣稱上線） |
| `/api/webhooks/newebpay/return` | POST/GET | 60 | 藍新 TradeSha | 藍新金流付款完成導回頁處理 |
| `/api/webhooks/stripe` | POST | 60 | Stripe-Signature | 原始本文上限 262144 B |

`/auth/callback` 是 Supabase PKCE 交換，不在 `src/app/api/`。

## 3. `/api/mcp` JSON-RPC

- 協定版本：`MCP_PROTOCOL_VERSION = "2026-07-28"`（`src/lib/mcp/manifest.ts`）。
- GET：探索 JSON（無 JSON-RPC 信封），含 tools 與 conventions。
- POST 方法：`initialize`、`notifications/initialized`（202 空本文）、`ping`、`tools/list`、`tools/call`。
- 若設定 `MCP_API_KEY`，POST 需 `Authorization: Bearer …`，否則 JSON-RPC `-32001`。
- 其他錯誤：`-32700` 解析失敗、`-32600` 過大、`-32602` 參數／未知工具、`-32601` 未知方法、`-32603` 內部錯誤。
- `tools/call` 回 `content[]` 文字 JSON 與 `structuredContent`。

## 4. 十一個 MCP 工具

全部 `readOnlyHint: true`、確定性、無開放世界副作用。

| 工具 | 必要輸入 | 輸出要點 |
| :--- | :--- | :--- |
| `mingli_analyze_full` | `date`, `time`, `gender`；可選 `detailLevel` `thin`/`focused`/`full`、`focusDomain`、`timeConvention`、`siHuaSchool` | `runUnifiedAnalysis` 後依密度裁切 |
| `mingli_bazi_sihe` | `date`, `time`, `gender`；可選 `sect` 1/2、`detailLevel` | 四柱、日主、四參合、互動、流年主觸發 |
| `mingli_compatibility` | `personA`, `personB`（各需 date/time/gender） | `calculateCompatibility` |
| `mingli_auspicious_days` | `startDate`, `xiYong[]`；可選 `jiShen`、`days`（夾在 1–14） | `{ startDate, days }` |
| `mingli_kb_search` | `query`；`limit` 1–25 | `{ query, totalDbModules, count, hits }` |
| `mingli_conventions` | `{}` | 品牌、計算口徑、manifest 計數 |
| `mingli_huangli_daily` | 可選 `date`、`zodiac` | 農曆宜忌＋深度黃曆 |
| `mingli_bazi_reverse_date` | `yearPillar`, `monthPillar`, `dayPillar`；可選時柱、年範圍、`limit` | 1900–2100 對應西元日期 |
| `mingli_intent_router` | `question` | `{ question, intent, primarySystem, recommendedTool, recommendedRoute, rationale }` |
| `mingli_ziwei_stress_heatmap` | `date`, `time`, `gender`；可選 `startYear`、`spanYears`（1–10）、`siHuaSchool` | 多年 Triple-Ji 疊沖熱力表、空宮借星 0.70／0.50 折減、`calculationReceipt` |
| `mingli_pattern_catalog` | 可選 `domain`：`all`／`ziwei`／`bazi`／`western`／`eastern` | 計算口徑、系統目錄；紫微相關 domain 另附熱力門檻 |

工具名與輸出欄位變更屬 Ask-First。

## 5. `/.well-known/mcp.json`

實作：`src/app/.well-known/mcp.json/route.ts`。GET 回 `schemaVersion: "1.0"`、`protocolVersion`、`name: "genshu-metaphysics-mcp"`、`endpoint`、`transport: "streamable-http"`、`authentication.type: "optional-bearer"`、`knowledgeBase.classicalDbCount`、工具名／標題／說明。`Cache-Control: public, max-age=3600`。

## 6. `/api/mcp-export`

預設回 `AiChartExportBundle`：`{ scope, generatedAt, markdownPrompt, structuredJson }`。可選 `mode`：`catalog`、`almanac-gods`、`pillars-resolve`、`rectify-shichen`。
