/**
 * MingLi Studio — Unified Classical & Modern Knowledge Database Barrel Index
 *
 * Categorized by metaphysical domain with pure data-layer isolation
 * (zero reverse dependencies on UI components or calculation engines).
 * Every non-generated data module under `src/lib/data/` is exported here.
 */

// ==================== 八字命理典籍 (BaZi & Classical Fate) ====================
export * as BaziClassicalDeepDB from "./baziClassicalDeepDB";
export * as BaziGejuAndYongShenCasesDB from "./baziGejuAndYongShenCasesDB";
export * as BaziLanjiangYuzhaoCanonDB from "./baziLanjiangYuzhaoCanonDB";
export * as BaziLiangMangpaiModernDB from "./baziLiangMangpaiModernDB";
export * as BaziQianliZaohuaCanonDB from "./baziQianliZaohuaCanonDB";
export * as BaziQiongtongDitiansuiDB from "./baziQiongtongDitiansuiDB";
export * as BaziShenShaCanonDB from "./baziShenShaCanonDB";
export * as BaziSixtyJiazi from "./baziSixtyJiazi";
export * as BaziTemporalHardRulesDB from "./baziTemporalHardRulesDB";
export * as BaziTwelveStagesDB from "./baziTwelveStagesDB";
export * as BaziZipingShenfengCanonDB from "./baziZipingShenfengCanonDB";
export * as BaziZiweiDirectRiskDB from "./baziZiweiDirectRiskDB";
export * as SanmingRishi120DB from "./sanmingRishi120DB";
export * as WuxingDeepDB from "./wuxingDeepDB";
export * from "./baziMangpaiZuogongCanonDB";

// ==================== 紫微斗數典籍 (ZiWei DouShu) ====================
export * as ZiweiStarsDB from "./ziweiStarsDB";
export * as ZiweiAdjectiveStarsDB from "./ziweiAdjectiveStarsDB";
export * as ZiweiClassicsCanonDB from "./ziweiClassicsCanonDB";
export * as ZiweiDoushuGujiCanonDB from "./ziweiDoushuGujiCanonDB";
export * as ZiweiPalaceCanonDB from "./ziweiPalaceCanonDB";
export * as ZiweiQintianZihuaModernDB from "./ziweiQintianZihuaModernDB";
export * as ZiweiSiHuaFeiXingDB from "./ziweiSiHuaFeiXingDB";
export * as ZiweiTaiweiGusuiCanonDB from "./ziweiTaiweiGusuiCanonDB";
export * as ZiweiTwelvePalacesDB from "./ziweiTwelvePalacesDB";
export * as ZiweiSixDomainsDB from "./ziweiSixDomainsDB";
export * as ZiweiSixDomainsCanonDB from "./ziweiSixDomainsCanonDB";
export * as Ziwei83PatternsDB from "./ziwei83PatternsDB";
export * as AlmanacDailyGodsDB from "./almanacDailyGodsDB";
export * as ZiweiSynthesisDB from "./ziweiSynthesisDB";
export * from "./ziweiDualStar24DB";
export * from "./ziweiSixtyStarSystemsDB";

// ==================== 周易八卦、六爻、梅花與河洛理數 (Zhouyi, LiuYao, Meihua & Heluo) ====================
export * as Iching64Hexagrams from "./iching64Hexagrams";
export * as Iching384YaoCiDB from "./iching384YaoCiDB";
export * as IchingTenWingsDB from "./ichingTenWingsDB";
export * as Iching64ExtendedCanonDB from "./iching64ExtendedCanonDB";
export * as IchingClassicsCanonDB from "./ichingClassicsCanonDB";
export * as IchingMeihuaQianzaoduCanonDB from "./ichingMeihuaQianzaoduCanonDB";
export * as IchingTransformDB from "./ichingTransformDB";
export * as LiuyaoNajiaCanonDB from "./liuyaoNajiaCanonDB";
export * as HeluoLishuCanonDB from "./heluoLishuCanonDB";
export * from "./ichingHuangjinceYilinDB";

// ==================== 奇門遁甲、大六壬、風水堪輿與姓名學 (Qimen, LiuRen, FengShui & Nameology) ====================
export * as Qimen81PatternsDB from "./qimen81PatternsDB";
export * as QimenCanonDeepDB from "./qimenCanonDeepDB";
export * as DaliurenCanonDB from "./daliurenCanonDB";
export * as FengShuiAndCyclesDB from "./fengShuiAndCyclesDB";
export * as FengShuiShenTakashimaVedicModernDB from "./fengShuiShenTakashimaVedicModernDB";
export * as FengShuiXuanKongDB from "./fengShuiXuanKongDB";
export * as FengShuiYangGongCanonDB from "./fengShuiYangGongCanonDB";
export * as KangxiAnd81DB from "./kangxiAnd81DB";
export * as KangxiBig5Supplement from "./kangxiBig5Supplement";
export * as MandarinToneSupplement from "./mandarinToneSupplement";
export * as NameologyDeepDB from "./nameologyDeepDB";
export * as NamingLexiconDB from "./namingLexiconDB";
export * from "./fengShuiXiejiSanyaoDB";

// ==================== 七政四餘、西洋占星與印度吠陀 (Qizheng Siyu, Western & Vedic Astrology) ====================
export * as QizhengSiyuCanonDB from "./qizhengSiyuCanonDB";
export * as AstroAndHumanDesignDB from "./astroAndHumanDesignDB";
export * as AstroClassicsCanonDB from "./astroClassicsCanonDB";
export * as AstroDignitySectDB from "./astroDignitySectDB";
export * as AstroFirmicusManiliusCanonDB from "./astroFirmicusManiliusCanonDB";
export * as AstroLotsAndHousesDB from "./astroLotsAndHousesDB";
export * as AstroHellenisticCanonDB from "./astroHellenisticCanonDB";
export * as HellenisticZodiacalReleasingDB from "./hellenisticZodiacalReleasingDB";
export * as AstroModernPsychTransitDB from "./astroModernPsychTransitDB";
export * as AstroPlainReadingDB from "./astroPlainReadingDB";
export * as AstroValensBonattiCanonDB from "./astroValensBonattiCanonDB";
export * as VedicDasha9DB from "./vedicDasha9DB";
export * as VedicDivisionalShadbalaDB from "./vedicDivisionalShadbalaDB";
export * as VedicPanchangDB from "./vedicPanchangDB";
export * as VedicTarabalaMuhurthaDB from "./vedicTarabalaMuhurthaDB";
export * from "./astroDorotheusLillyCanonDB";
export * from "./vedicClassicalYogasDB";
export * from "./vedicJaiminiKarakasDB";

// ==================== 人類圖、卡巴拉生命之樹與基因天命 (Human Design, Kabbalah & Gene Keys) ====================
export * as HumanDesignChannelsDB from "./humanDesignChannelsDB";
export * as HumanDesignBridgingDB from "./humanDesignBridgingDB";
export * as HumanDesignCompositeDB from "./humanDesignCompositeDB";
export * as HumanDesignGeneKeysModernDB from "./humanDesignGeneKeysModernDB";
export * as HumanDesignGuideDB from "./humanDesignGuideDB";
export * as HumanDesignLinesAndVariablesDB from "./humanDesignLinesAndVariablesDB";
export * as HumanDesignNarrativeDB from "./humanDesignNarrativeDB";
export * as KabbalahTreeDB from "./kabbalahTreeDB";
export * as KabbalahClassicsDeepDB from "./kabbalahClassicsDeepDB";
export * as KabbalahGematriaLexiconDB from "./kabbalahGematriaLexiconDB";
export * as KabbalahPlainGuideDB from "./kabbalahPlainGuideDB";
export * as GeneKeys64DB from "./geneKeys64DB";

// ==================== 塔羅、盧恩符文與如尼複合符 (Tarot & Elder Futhark Runes) ====================
export * as Tarot78DB from "./tarot78DB";
export * as TarotYesNoTimingDB from "./tarotYesNoTimingDB";
export * as TarotDeepSystemsDB from "./tarotDeepSystemsDB";
export * as TarotCourtAndSpreadArchetypesDB from "./tarotCourtAndSpreadArchetypesDB";
export * as TarotModernGreerWenDB from "./tarotModernGreerWenDB";
export * as TarotPictorialInteractionDB from "./tarotPictorialInteractionDB";
export * as TarotPositionReadingDB from "./tarotPositionReadingDB";
export * as TarotThothPollackCanonDB from "./tarotThothPollackCanonDB";
export * as TarotVisualJungDB from "./tarotVisualJungDB";
export * as TarotAdvancedMeta from "./tarotAdvancedMeta";
export * as RunesElderFutharkDB from "./runesElderFutharkDB";
export * as BindruneCatalogDB from "./bindruneCatalogDB";

// ==================== 敘事庫、合盤、流年、方法論與檢索總庫 (Narratives, Methodology & Registries) ====================
export * as CompatibilityNarrativeDB from "./compatibilityNarrativeDB";
export * as CrossVerificationNarrativeDB from "./crossVerificationNarrativeDB";
export * as AnnualNarrativeDB from "./annualNarrativeDB";
export * as TemporalLayerNarrativeDB from "./temporalLayerNarrativeDB";
export * as VernacularNarrativeDB from "./vernacularNarrativeDB";
export * as PalaceAndTransitNarrativeDB from "./palaceAndTransitNarrativeDB";
export * as OverviewAndDossierNarrativeDB from "./overviewAndDossierNarrativeDB";
export * as MultiPageNarrativeDB from "./multiPageNarrativeDB";
export * as StudioDeepNarrativeDB from "./studioDeepNarrativeDB";
export * as NarrativeDiversificationDB from "./narrativeDiversificationDB";
export * as NarrativeVoiceAndMetaphorDB from "./narrativeVoiceAndMetaphorDB";
export * as SiteWideLexiconDB from "./siteWideLexiconDB";
export * as SchoolConflictArbitrationDB from "./schoolConflictArbitrationDB";
export * as ActionAndNarrativePlaybookDB from "./actionAndNarrativePlaybookDB";
export * as PersonalPlaybookDB from "./personalPlaybookDB";
export * as EditorialCommentaryDB from "./editorialCommentaryDB";
export * as ClassicalMethodologyDB from "./classicalMethodologyDB";
export * as DaoistMetaphysicsDB from "./daoistMetaphysicsDB";
export * as AnthropologyPsychMetaphysicsDb from "./anthropologyPsychMetaphysicsDb";
export * as KnowledgeGraphIndex from "./knowledgeGraphIndex";
export * as UnifiedKnowledgeRegistry from "./unifiedKnowledgeRegistry";
export * as KbManifestGenerated from "./kbManifest.generated";
export * as GithubResearchCatalogGenerated from "./githubResearchCatalog.generated";
