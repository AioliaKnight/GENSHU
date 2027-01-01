# 詞庫分類與開放擴充架構（LEXICON_TAXONOMY_108）

> 即時座數、容量與行數以 [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts) 與 L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) 為準。子目錄契約：[`src/lib/data/AGENTS.md`](../src/lib/data/AGENTS.md)。擴充路線：[`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md)。

## 1. 模組治理與稽核規則（已解除 108 座硬上限）

`npm run kb:audit`（`scripts/sync-knowledge-db.mjs --audit-only`）計算 `src/lib/data/*.ts`，排除 `*.generated.ts`。歷史 108 座硬上限已於 **2026-12-28** 正式解除（保留檔名相容連結），現行基線地板為 `>= 108` 座，目前已擴充至 **120 座**。新增或擴充資料庫時須遵守：

- 保持純資料葉節點（`src/lib/data/` 不得匯入 `engines/`、`components/`、`app/`）。
- 全數匯出於 `src/lib/data/index.ts`（零未匯出孤檔）。
- 可檢索典籍須註冊於 `src/lib/data/unifiedKnowledgeRegistry.ts`，供 `/api/kb` 與 MCP `mingli_kb_search` 使用。
- 於 `scripts/sync-knowledge-db.mjs` 加上確定性筆數稽核，改庫後跑 `node scripts/sync-knowledge-db.mjs --manifest-only`、`npm run kb:audit`、`npm run map:sync` 與 `npm run docs:sync`。完整 `npm run kb:sync` 需要 `GITHUB_TOKEN` 或 `gh auth`。禁止手改 `kbManifest.generated.ts`。

## 2. 依傳統／領域分類（120 座檔名核對）

| 領域 | 座數 | 模組 |
| :--- | ---: | :--- |
| 八字／三命／五行 | 15 | `baziClassicalDeepDB.ts`、`baziGejuAndYongShenCasesDB.ts`、`baziLanjiangYuzhaoCanonDB.ts`、`baziLiangMangpaiModernDB.ts`、`baziMangpaiZuogongCanonDB.ts`、`baziQianliZaohuaCanonDB.ts`、`baziQiongtongDitiansuiDB.ts`、`baziShenShaCanonDB.ts`、`baziSixtyJiazi.ts`、`baziTemporalHardRulesDB.ts`、`baziTwelveStagesDB.ts`、`baziZipingShenfengCanonDB.ts`、`baziZiweiDirectRiskDB.ts`、`sanmingRishi120DB.ts`、`wuxingDeepDB.ts` |
| 紫微 | 17 | `ziwei83PatternsDB.ts`、`ziweiAdjectiveStarsDB.ts`、`ziweiClassicsCanonDB.ts`、`ziweiDoushuGujiCanonDB.ts`、`ziweiDualStar24DB.ts`、`ziweiPalaceCanonDB.ts`、`ziweiQintianZihuaModernDB.ts`、`ziweiSiHuaFeiXingDB.ts`、`ziweiSixDomainsCanonDB.ts`、`ziweiSixDomainsDB.ts`、`ziweiSixtyStarSystemsDB.ts`、`ziweiStarsDB.ts`、`ziweiSynthesisDB.ts`、`ziweiTaiweiGusuiCanonDB.ts`、`ziweiTwelvePalacesDB.ts`、`ziweiXingXingFuDB.ts`、`ziweiXuanWeiCanonDB.ts` |
| 易經／六爻／河洛 | 10 | `heluoLishuCanonDB.ts`、`iching384YaoCiDB.ts`、`iching64ExtendedCanonDB.ts`、`iching64Hexagrams.ts`、`ichingClassicsCanonDB.ts`、`ichingHuangjinceYilinDB.ts`、`ichingMeihuaQianzaoduCanonDB.ts`、`ichingTenWingsDB.ts`、`ichingTransformDB.ts`、`liuyaoNajiaCanonDB.ts` |
| 七政四餘／西洋占星 | 12 | `qizhengSiyuCanonDB.ts`、`astroAndHumanDesignDB.ts`、`astroClassicsCanonDB.ts`、`astroDignitySectDB.ts`、`astroDorotheusLillyCanonDB.ts`、`astroFirmicusManiliusCanonDB.ts`、`astroHellenisticCanonDB.ts`、`astroLotsAndHousesDB.ts`、`astroModernPsychTransitDB.ts`、`astroPlainReadingDB.ts`、`astroValensBonattiCanonDB.ts`、`hellenisticZodiacalReleasingDB.ts` |
| 吠陀 | 6 | `vedicClassicalYogasDB.ts`、`vedicDasha9DB.ts`、`vedicDivisionalShadbalaDB.ts`、`vedicJaiminiKarakasDB.ts`、`vedicPanchangDB.ts`、`vedicTarabalaMuhurthaDB.ts` |
| 人類圖／基因天命 | 8 | `geneKeys64DB.ts`、`humanDesignBridgingDB.ts`、`humanDesignChannelsDB.ts`、`humanDesignCompositeDB.ts`、`humanDesignGeneKeysModernDB.ts`、`humanDesignGuideDB.ts`、`humanDesignLinesAndVariablesDB.ts`、`humanDesignNarrativeDB.ts` |
| 塔羅 | 10 | `tarot78DB.ts`、`tarotAdvancedMeta.ts`、`tarotCourtAndSpreadArchetypesDB.ts`、`tarotDeepSystemsDB.ts`、`tarotModernGreerWenDB.ts`、`tarotPictorialInteractionDB.ts`、`tarotPositionReadingDB.ts`、`tarotThothPollackCanonDB.ts`、`tarotVisualJungDB.ts`、`tarotYesNoTimingDB.ts` |
| 卡巴拉 | 4 | `kabbalahClassicsDeepDB.ts`、`kabbalahGematriaLexiconDB.ts`、`kabbalahPlainGuideDB.ts`、`kabbalahTreeDB.ts` |
| 盧恩／合成符文 | 2 | `bindruneCatalogDB.ts`、`runesElderFutharkDB.ts` |
| 姓名／康熙 | 5 | `kangxiAnd81DB.ts`、`kangxiBig5Supplement.ts`、`mandarinToneSupplement.ts`、`nameologyDeepDB.ts`、`namingLexiconDB.ts` |
| 奇門／六壬／風水／黃曆／道家 | 10 | `almanacDailyGodsDB.ts`、`daliurenCanonDB.ts`、`daoistMetaphysicsDB.ts`、`fengShuiAndCyclesDB.ts`、`fengShuiShenTakashimaVedicModernDB.ts`、`fengShuiXiejiSanyaoDB.ts`、`fengShuiXuanKongDB.ts`、`fengShuiYangGongCanonDB.ts`、`qimen81PatternsDB.ts`、`qimenCanonDeepDB.ts` |
| 敘事／白話 | 15 | `actionAndNarrativePlaybookDB.ts`、`annualNarrativeDB.ts`、`compatibilityNarrativeDB.ts`、`crossVerificationNarrativeDB.ts`、`editorialCommentaryDB.ts`、`multiPageNarrativeDB.ts`、`narrativeDiversificationDB.ts`、`narrativeVoiceAndMetaphorDB.ts`、`overviewAndDossierNarrativeDB.ts`、`palaceAndTransitNarrativeDB.ts`、`personalPlaybookDB.ts`、`siteWideLexiconDB.ts`、`studioDeepNarrativeDB.ts`、`temporalLayerNarrativeDB.ts`、`vernacularNarrativeDB.ts` |
| 方法論／索引／衝突 | 6 | `anthropologyPsychMetaphysicsDb.ts`、`classicalMethodologyDB.ts`、`index.ts`、`knowledgeGraphIndex.ts`、`schoolConflictArbitrationDB.ts`、`unifiedKnowledgeRegistry.ts` |

合計 15+17+10+12+6+8+10+4+2+5+10+15+6 = 120。

## 3. 原典校勘與敘事品質規範

見 [`docs/DEVIATIONS.md`](./DEVIATIONS.md)：

- 原典採四庫本與公版古籍原文，轉寫為通行繁體（`zh-TW`），不外洩來源倉名或工程術語。
- 新條目附卷次／篇名、原典引文與白話轉譯，並接入 `unifiedKnowledgeRegistry.ts` 與 `/api/kb`。
- `data/` 不得匯入 `engines/`；消費者敘事嚴守零繪文字與「吉凶可講、不恐嚇」（2026-12-31 政策，判定範例見 `docs/CONTENT_AND_COPY_ARCHITECTURE.md` §4），並以 `node scripts/benchmark-copy-diversity.mjs` 量化檢核多樣性。

### 新增一座典籍的檢核清單

1. 分類歸屬先定：傳統／領域分類表同步加列，合計座數與 `kbManifest.generated.ts` 一致，不留未入表的孤兒座。
2. 接入檢索：`unifiedKnowledgeRegistry.ts` 與 `/api/kb`、MCP 檢索都能查到新條目，並實查一次關鍵字。
3. 來源標示：卷次／篇名、原典引文、白話轉譯齊全；流派有分歧時並列標來源，不強行統一。
4. 純葉隔離：`data/` 不匯入引擎與 UI；消費者文案過零繪文字與「吉凶可講、不恐嚇」守衛。
5. 同批更新：CHANGELOG、L0 快照（跑 sync，不手改）與本分類表在同一個 PR 完成。
