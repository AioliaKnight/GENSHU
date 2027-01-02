# 測試與基準（TESTING_AND_BENCHMARKS）

> 閘門選擇以 [`AGENTS.md`](../AGENTS.md) 為準。引擎套件由 `scripts/test-engines.mjs` 串跑。現行 **5 套、37 項**（`01` 14 項、`02` 5 項、`03` 7 項、`04` 8 項、`05` 3 項）。

## 1. 套件目錄 `scripts/tests/`

| 檔案 | 範圍 | 案例 ID |
| :--- | :--- | :--- |
| `01-classic-engines.mjs` | 八字、真太陽時、紫微、星盤、人類圖、奇門、六爻、梅花、河洛、姓名、塔羅、盧恩、風水、合盤、交叉驗證、MCP 11 工具（含熱力圖與格局目錄） | `01.1`–`01.12`、`01.40`、`01.42` |
| `02-living-chart.mjs` | 貝氏活盤、心理測量、EMA、NS-CM、備份 | `02.1`–`02.5` |
| `03-api-and-routes.mjs` | API schema、`apiGuard`、MCP、20 個工具、打包解耦、Story 解析與管理員認證 | `03.1`–`03.7` |
| `04-editorial-guards.mjs` | 零繪文字、文案純度、CIS、DAG、古典完備、多樣性、立繪裁切 | `04.1`–`04.8` |
| `05-golden-and-fuzz.mjs` | 黃金天文曆法、百盤 fuzz、紫微雜曜 | `05.1`–`05.3` |

`01.40` 鎖定方案一至三：交節前一節、Sect 1 台北、大六壬九宗門、吠陀、紫微雙派。`01.42` 鎖定 Wave-2：刑害破、三檔旺衰、專旺假從、`primaryTrigger`。

## 2. 黃金案例 `05.1`

單一案例涵蓋 10 類邊界：

1. 立春 2024 前後 15 分鐘：癸卯／兔 → 甲辰／龍  
2. 晚子時與早子時日柱（Sect 1）及紫微進日安星  
3. 台灣 1940 UTC+9、新加坡 1975 UTC+7:30  
4. 中國 1988 夏令時對新加坡無夏令時  
5. 農曆閏月與臘月 `zh-TW` 純度  
6. 閏月紫微 `fixLeap` 前半月／後半月命宮  
7. 雪梨／斯德哥爾摩／紐約地理本命  
8. 人類圖 88° 弧誤差 `< 0.001°`  
9. 太陽回歸 `arcErrorDeg < 0.001°`  
10. 紫微流月 12 月、小限、四化 ≤4  

`05.2`：1930–2026 百盤屬性／fuzz。`05.3`：紫微 38 雜曜、十二神、宮位多樣性與 KB 搜尋。

## 3. 編輯／立繪／多樣性 `04.*`

見 [`docs/CONTENT_AND_COPY_ARCHITECTURE.md`](./CONTENT_AND_COPY_ARCHITECTURE.md) §5。`04.7` 對齊 `scripts/benchmark-copy-diversity.mjs`：40 盤重跑一致、獨特句比 `>= 0.70`、開場集中度 `< 0.08`、單句最大重複 `< 20`、日提示獨特數 `>= 30`、財帛／感情開場不得單句霸佔超過 8 盤、禁用宿命與舊後綴「即可提早卡位」。`04.8` 鎖定立繪與塔羅牌框完整顯示。

另有離線：`npm run kb:audit`、`npm run tarot:audit`、`npm run sync:audit`、`npm run design:audit`、`node scripts/benchmark-baziqa.mjs`。

## 4. Playwright E2E

`npm run test:e2e` → `scripts/smoke-e2e.mjs`。需先 `npm run build`。

實作矩陣：

- Desktop·Yang 1440×900：41 條路徑（27 canonical 路由含 `/night`、`/dream`、`/tarot-app`，加 `/home`、`/brand`、`/login`、`/onboarding`、`/privacy`、`/terms`、`/support`、`/wiki`、`/wiki/*`、`/story`、`/story/*`）
- Mobile·Yang 390×844：同上 41 條路徑
- Desktop·Yin 1440×900：抽樣 16 條路徑
- 核心互動流程：5 條（合計 **103 項**檢查）

檢查 HTTP 200、無 page／console 錯誤、無 hydration 警告、無水平溢位，並含陽陰主題切換。根契約所寫 Desktop／Mobile × Yang／Yin 是產品目標；腳本目前跑上述三組。

## 5. 閘門

閘門選擇表以 [`AGENTS.md`](../AGENTS.md) 為單一權威來源（不再雙份重複維護）。

- `npm run verify` = 5 項稽核並行（`kb:audit`、`tarot:audit`、`sync:audit`、`design:audit`、`brand:check`）→ `test:engines` → `tsc --noEmit`。
- `npm run verify:fast` = 同一組 5 項稽核＋`tsc --noEmit`（略過 `test:engines`）。

## 6. 失敗判讀與文件批驗證

- **先分清失敗種類**：稽核漂移（文件與程式不一致）修文件或重跑 sync；引擎黃金案例失敗先查演算法與口徑，不改測試遷就結果；E2E 失敗先看是路由 404、console 錯誤、hydration 警告還是水平溢位，四者修法不同。
- **數字不一致時以實作為準**：文件寫的測試項數、路由數與腳本實跑不同，先確認腳本矩陣（如 E2E 41＋41＋16＋5＝103），再改文件；不得為了對齊文件刪減檢查。
- **文件專用批**至少跑 `npm run verify:fast`；只動產生快照時跑 `npm run docs:check`。沒跑的閘門在 PR 內文標「未實跑」，不以「應該會過」代替證據。
- **真機體感不在自動化範圍**：E2E 通過不等於 iPhone Safari 體感通過；視覺與情境頁改版仍須 390 寬截圖與真機確認，PR 內文明說驗到哪一層。
