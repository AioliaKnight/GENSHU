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

- Desktop·Yang 1440×900：canonical 路由 + `/home` `/brand` `/login` `/onboarding` `/privacy` `/terms` `/support`
- Mobile·Yang 390×844：同上
- Desktop·Yin 1440×900：抽樣 12 條路徑

檢查 HTTP 200、無 page／console 錯誤、無 hydration 警告、無水平溢位，並含陽陰主題切換。根契約所寫 Desktop／Mobile × Yang／Yin 是產品目標；腳本目前跑上述三組。

## 5. 閘門

| 變更 | 閘門 |
| :--- | :--- |
| 文件／文案 | `npm run verify:fast`；若只動生成快照則 `npm run docs:check` |
| 程式地圖／架構文件 | `npm run map:check` + `npm run docs:check` + `npm run sync:audit` |
| 引擎／資料／型別 | `npm run verify` |
| 視覺／路由／導覽 | `npm run gate`（verify + build + e2e）與陽／陰截圖 |
| 發版 | `npm run release`（只 bump + `docs:sync`） |

`verify` = `kb:audit` → `tarot:audit` → `sync:audit` → `design:audit` → `test:engines` → `tsc --noEmit`。`verify:fast` 略過 `test:engines`。
