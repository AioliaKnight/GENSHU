# 資料庫後續計畫（第三期併入，Lee 決定）

> 引擎不動；以下皆為輸出層／詞庫層工作。CHANGELOG 於整合階段統一撰寫。

## 短期（第三期已完成）
1. VerdictUnit 判詞身分證封裝層（`src/lib/verdictUnit.ts`：system/school/lens/timeScope/stance/confidence/source/eraNote/variants）＋全頁去重管線（`dedupeVerdicts`，總覽字卡已接）。
2. 跨派衝突劇本 14→30 組（`schoolConflictArbitrationDB`），共識模板 10 組、互補模板 10 組。
3. 警示層句庫（塔羅／易經／奇門優先，已掛三館）＋分數基準說明句庫（`narrativeDiversificationDB`）。
4. 術語詞典擴至 454 詞（`plainGuides` PLAIN_TERM_DICTIONARY）＋八字神煞 56 詞 hover，共 510 詞可查。

## 中期（後續期別）
- 馬賽派塔羅視角：牌義句庫與偉特派並列標來源，不混合判讀。
- 紫微四派對照：三合／飛星／中州／欽天四派同盤並列，差異註解。
- 八字五派獨立句庫：格局／調候／盲派／旺衰／神煞各派獨立判詞池，VerdictUnit school 欄位區分。
- 占星三視角：古典／現代心理／演化占星三視角句庫。
- 時代語境庫：判詞加 eraNote，古典語境與現代生活對照註解。
- 流日敘事：每日判詞池擴充，anti-echo 保證不與總覽同句。

## 紀律
- 不新增知識庫座（108 不變），擴充既有敘事檔並同步 manifest／docs 數字。
- 分歧標來源＋註解，不強制統一；警示克制，不恐嚇。
