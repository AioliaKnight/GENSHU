# 資料庫後續計畫（開放擴充與敘事優化）

> 引擎核心公式不動；聚焦典籍專庫建設、資料層匯出治理與敘事防重複優化。

## 短期（已完成）
1. VerdictUnit 判詞身分證封裝層（`src/lib/verdictUnit.ts`：system/school/lens/timeScope/stance/confidence/source/eraNote/variants）＋全頁去重管線（`dedupeVerdicts`，總覽字卡已接）。
2. 跨派衝突劇本 14→30 組（`schoolConflictArbitrationDB`），共識模板 10 組、互補模板 10 組。
3. 警示層句庫（塔羅／易經／奇門優先，已掛三館）＋分數基準說明句庫（`narrativeDiversificationDB`）。
4. 術語詞典擴至 454 詞（`plainGuides` PLAIN_TERM_DICTIONARY）＋八字神煞 56 詞 hover，共 510 詞可查。

## 中期（流派並列與時代語境護城河 — 已完成）
- [x] **馬賽派塔羅視角**（`MARSEILLE_TAROT_22_MAJOR_DB` 於 `tarotDeepSystemsDB.ts`）：22 大牌馬賽派牌義、幾何視線與編號差異，與偉特派並列標來源。
- [x] **紫微四派對照**（`ZIWEI_FOUR_SCHOOL_COMPARE_12_DB` 於 `ziweiQintianZihuaModernDB.ts`）：三合／飛星／中州／欽天四派 12 大核心課題並列。
- [x] **八字五派獨立句庫與時代語境庫**（`BAZI_FIVE_SCHOOL_VERDICTS_15_DB` 於 `baziLiangMangpaiModernDB.ts`）：格局／調候／盲派／旺衰／神煞五派獨立判詞池與 `eraNote`。
- [x] **占星三視角對照**（`ASTRO_THREE_LENSES_12_DB` 於 `astroModernPsychTransitDB.ts`）：古典希臘／現代心理／演化占星 12 軸並列句庫。
- [x] **流日敘事擴池**（`DAILY_TRANSIT_POOLS_DB` 於 `temporalLayerNarrativeDB.ts`）：24 組五行 × 三節奏獨立流日判詞與微行動，附 `pickDailyTransitNarrative()` 確定性取詞。

## 擴充期（2026-12-28 解除 108 座上限・專庫拆分與敘事多樣性升級 — 已完成）
- [x] **解除 108 座硬上限並整理全庫匯出**：該批 114 座資料模組 100% 依領域分類匯出（其後同日增至 115、118 座，現行座數以 L0 快照為準）於 `src/lib/data/index.ts`（零孤檔），並同步更新契約與稽核基線（`>= 108`）。
- [x] **新增 6 座專屬古典與實戰專庫（+155 條原典條目）**：
  - `qizhengSiyuCanonDB.ts`（《星學大成》《果老星宗》七政四餘 11 星＋12 條命度恩用仇難法則）
  - `fengShuiYangGongCanonDB.ts`（楊公九星行龍 9 條＋《撼龍經》《疑龍經》《天玉經》《青囊奧語》12 條形理法度）
  - `liuyaoNajiaCanonDB.ts`（《京氏易傳》《卜筮正宗》《增刪卜易》六親定用神 15 條＋六神臨六親 12 條＋斷卦鐵律 12 條）
  - `vedicDivisionalShadbalaDB.ts`（《BPHS》十二大常用分盤 D1–D60＋十二宮 Bhava 星力與 Ashtakavarga 基準）
  - `tarotCourtAndSpreadArchetypesDB.ts`（塔羅 16 宮廷牌雙重元素原型＋12 組黃金黎明元素尊貴交互法則）
  - `baziGejuAndYongShenCasesDB.ts`（《子平真詮》十正格成敗救應＋八大變格與調候通關 10 條案譜）
- [x] **敘事庫去重與多樣性量化優化**：清除總覽最後 1 筆殘餘套語、升級合盤日支互動池（消除 19 次同句重複）、擴充白話總覽財富／感情／流年健康／檢查點池、大六壬開場池與小六壬每日提示詞池。

## 紀律
- 以領域內聚為原則擴充既有檔或新建專庫，維持 `data/` 純葉層隔離與 `index.ts` 全量匯出，並同步 manifest／docs。
- 分歧標來源＋註解，不強制統一；警示克制，不恐嚇。
