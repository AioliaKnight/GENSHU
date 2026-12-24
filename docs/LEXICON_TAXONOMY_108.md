# 詞庫分類與 108 上限（LEXICON_TAXONOMY_108）

> 即時座數、容量與行數以 [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts) 與 L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) 為準。子目錄契約：[`src/lib/data/AGENTS.md`](../src/lib/data/AGENTS.md)。加深路線：[`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md)。

## 1. 硬上限

`npm run kb:audit`（`scripts/sync-knowledge-db.mjs --audit-only`）計算 `src/lib/data/*.ts`，排除 `*.generated.ts`。現行 **108** 座。禁止新增第 109 座；加深既有檔。改庫後跑 `node scripts/sync-knowledge-db.mjs --manifest-only` 再 `npm run kb:audit`。完整 `npm run kb:sync` 需要 `GITHUB_TOKEN` 或 `gh auth`。禁止手改 `kbManifest.generated.ts`。

108 座含 `*DB.ts`／`*Db.ts`，也含非 DB 檔：`baziSixtyJiazi.ts`、`iching64Hexagrams.ts`、`index.ts`、`kangxiBig5Supplement.ts`、`knowledgeGraphIndex.ts`、`mandarinToneSupplement.ts`、`tarotAdvancedMeta.ts`、`unifiedKnowledgeRegistry.ts`。

## 2. 依傳統／領域分類（檔名核對）

| 領域 | 座數 | 模組 |
| :--- | ---: | :--- |
| 八字／三命／五行 | 14 | `baziClassicalDeepDB.ts`、`baziLanjiangYuzhaoCanonDB.ts`、`baziLiangMangpaiModernDB.ts`、`baziMangpaiZuogongCanonDB.ts`、`baziQianliZaohuaCanonDB.ts`、`baziQiongtongDitiansuiDB.ts`、`baziShenShaCanonDB.ts`、`baziSixtyJiazi.ts`、`baziTemporalHardRulesDB.ts`、`baziTwelveStagesDB.ts`、`baziZipingShenfengCanonDB.ts`、`baziZiweiDirectRiskDB.ts`、`sanmingRishi120DB.ts`、`wuxingDeepDB.ts` |
| 紫微 | 15 | `ziwei83PatternsDB.ts`、`ziweiAdjectiveStarsDB.ts`、`ziweiClassicsCanonDB.ts`、`ziweiDoushuGujiCanonDB.ts`、`ziweiDualStar24DB.ts`、`ziweiPalaceCanonDB.ts`、`ziweiQintianZihuaModernDB.ts`、`ziweiSiHuaFeiXingDB.ts`、`ziweiSixDomainsCanonDB.ts`、`ziweiSixDomainsDB.ts`、`ziweiSixtyStarSystemsDB.ts`、`ziweiStarsDB.ts`、`ziweiSynthesisDB.ts`、`ziweiTaiweiGusuiCanonDB.ts`、`ziweiTwelvePalacesDB.ts` |
| 易經／河洛 | 9 | `heluoLishuCanonDB.ts`、`iching384YaoCiDB.ts`、`iching64ExtendedCanonDB.ts`、`iching64Hexagrams.ts`、`ichingClassicsCanonDB.ts`、`ichingHuangjinceYilinDB.ts`、`ichingMeihuaQianzaoduCanonDB.ts`、`ichingTenWingsDB.ts`、`ichingTransformDB.ts` |
| 西洋占星 | 10 | `astroAndHumanDesignDB.ts`、`astroClassicsCanonDB.ts`、`astroDignitySectDB.ts`、`astroDorotheusLillyCanonDB.ts`、`astroFirmicusManiliusCanonDB.ts`、`astroHellenisticCanonDB.ts`、`astroLotsAndHousesDB.ts`、`astroModernPsychTransitDB.ts`、`astroPlainReadingDB.ts`、`astroValensBonattiCanonDB.ts` |
| 吠陀 | 4 | `vedicClassicalYogasDB.ts`、`vedicDasha9DB.ts`、`vedicJaiminiKarakasDB.ts`、`vedicPanchangDB.ts` |
| 人類圖／基因天命 | 7 | `geneKeys64DB.ts`、`humanDesignBridgingDB.ts`、`humanDesignChannelsDB.ts`、`humanDesignCompositeDB.ts`、`humanDesignGeneKeysModernDB.ts`、`humanDesignGuideDB.ts`、`humanDesignNarrativeDB.ts` |
| 塔羅 | 9 | `tarot78DB.ts`、`tarotAdvancedMeta.ts`、`tarotDeepSystemsDB.ts`、`tarotModernGreerWenDB.ts`、`tarotPictorialInteractionDB.ts`、`tarotPositionReadingDB.ts`、`tarotThothPollackCanonDB.ts`、`tarotVisualJungDB.ts`、`tarotYesNoTimingDB.ts` |
| 卡巴拉 | 3 | `kabbalahGematriaLexiconDB.ts`、`kabbalahPlainGuideDB.ts`、`kabbalahTreeDB.ts` |
| 盧恩／合成符文 | 2 | `bindruneCatalogDB.ts`、`runesElderFutharkDB.ts` |
| 姓名／康熙 | 5 | `kangxiAnd81DB.ts`、`kangxiBig5Supplement.ts`、`mandarinToneSupplement.ts`、`nameologyDeepDB.ts`、`namingLexiconDB.ts` |
| 奇門／六壬／風水／黃曆／道家 | 9 | `almanacDailyGodsDB.ts`、`daliurenCanonDB.ts`、`daoistMetaphysicsDB.ts`、`fengShuiAndCyclesDB.ts`、`fengShuiShenTakashimaVedicModernDB.ts`、`fengShuiXiejiSanyaoDB.ts`、`fengShuiXuanKongDB.ts`、`qimen81PatternsDB.ts`、`qimenCanonDeepDB.ts` |
| 敘事／白話 | 15 | `actionAndNarrativePlaybookDB.ts`、`annualNarrativeDB.ts`、`compatibilityNarrativeDB.ts`、`crossVerificationNarrativeDB.ts`、`editorialCommentaryDB.ts`、`multiPageNarrativeDB.ts`、`narrativeDiversificationDB.ts`、`narrativeVoiceAndMetaphorDB.ts`、`overviewAndDossierNarrativeDB.ts`、`palaceAndTransitNarrativeDB.ts`、`personalPlaybookDB.ts`、`siteWideLexiconDB.ts`、`studioDeepNarrativeDB.ts`、`temporalLayerNarrativeDB.ts`、`vernacularNarrativeDB.ts` |
| 方法論／索引／衝突 | 6 | `anthropologyPsychMetaphysicsDb.ts`、`classicalMethodologyDB.ts`、`index.ts`、`knowledgeGraphIndex.ts`、`schoolConflictArbitrationDB.ts`、`unifiedKnowledgeRegistry.ts` |

合計 14+15+9+10+4+7+9+3+2+5+9+15+6 = 108。

## 3. 四庫加深規則

見 [`docs/DEVIATIONS.md`](./DEVIATIONS.md) 2026-12-24 Plan B：

- 維持 108 座，就地擴充。
- 原典採四庫本公版原文，轉寫通行繁體。
- 《煙波釣叟歌》以《遁甲演義・卷一》所錄《煙波釣叟賦》為準。
- 《六壬大全》卷九、卷十所收《畢法賦》作為六壬斷課心法，不另立第 109 座。
- 新條目附卷次、原文與白話，並接入 `unifiedKnowledgeRegistry.ts` 與 `/api/kb`。

`data/` 不得匯入 `engines/`。消費者敘事遵守零繪文字與反 `不是……而是……` 迴圈。
