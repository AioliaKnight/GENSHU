# 資料庫後續計畫（第三期併入，Lee 決定）

> 引擎不動；以下皆為輸出層／詞庫層工作。CHANGELOG 於整合階段統一撰寫。

## 短期（第三期已完成）
1. VerdictUnit 判詞身分證封裝層（`src/lib/verdictUnit.ts`：system/school/lens/timeScope/stance/confidence/source/eraNote/variants）＋全頁去重管線（`dedupeVerdicts`，總覽字卡已接）。
2. 跨派衝突劇本 14→30 組（`schoolConflictArbitrationDB`），共識模板 10 組、互補模板 10 組。
3. 警示層句庫（塔羅／易經／奇門優先，已掛三館）＋分數基準說明句庫（`narrativeDiversificationDB`）。
4. 術語詞典擴至 454 詞（`plainGuides` PLAIN_TERM_DICTIONARY）＋八字神煞 56 詞 hover，共 510 詞可查。

## 中期（流派並列與時代語境護城河）
- [x] **馬賽派塔羅視角**（`MARSEILLE_TAROT_22_MAJOR_DB` 於 `tarotDeepSystemsDB.ts`）：22 大牌馬賽派（1760 Nicolas Conver 脈絡）牌義、幾何視線與編號差異（正義 VIII／力量 XI、愚者無編號），與偉特派並列標來源，不混合判讀，已接入 `unifiedKnowledgeRegistry` 與 `/api/kb`。
- [x] **紫微四派對照**（`ZIWEI_FOUR_SCHOOL_COMPARE_12_DB` 於 `ziweiQintianZihuaModernDB.ts`）：三合／飛星／中州／欽天四派 12 大核心課題同盤並列，附 `differenceNote` 與 `eraNote`，不強制統一。
- [x] **八字五派獨立句庫與時代語境庫**（`BAZI_FIVE_SCHOOL_VERDICTS_15_DB` 於 `baziLiangMangpaiModernDB.ts`）：格局／調候／盲派／旺衰／神煞五派獨立判詞池，全數附古今對照 `eraNote` 與行動建議。
- [x] **占星三視角對照**（`ASTRO_THREE_LENSES_12_DB` 於 `astroModernPsychTransitDB.ts`）：古典希臘／現代心理／演化占星 12 軸並列句庫與 `eraNote`。
- [ ] **流日敘事擴池**：持續擴充每日判詞池，anti-echo 保證不與總覽同句。

## 紀律
- 不新增知識庫座（108 不變），擴充既有敘事檔並同步 manifest／docs 數字。
- 分歧標來源＋註解，不強制統一；警示克制，不恐嚇。
