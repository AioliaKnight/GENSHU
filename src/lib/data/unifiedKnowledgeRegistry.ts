import {
  ASTRO_HOUSES_DB,
  ASTRO_SIGNS_DB,
  HD_CHANNELS_DB,
  HD_GATES_DB,
} from "./astroAndHumanDesignDB";
import { SIXTY_JIAZI_DB } from "./baziSixtyJiazi";
import {
  BEIDOU_SEVEN_STARS,
  SIXTY_TAISUI_GENERALS,
  YUAN_TIANGANG_BONE_DB,
  YUAN_TIANGANG_FEMALE_BONE_DB,
} from "./daoistMetaphysicsDB";
import {
  MONTH_COMMANDER_SCHEDULE,
  NAYIN_30_CLASSICAL_DB,
  SPOUSE_PALACE_12_DB,
  TEN_GOD_WEALTH_MODES,
} from "./baziClassicalDeepDB";
import {
  BAZHAI_KUA_8_DB,
  FLYING_STARS_9_DB,
  HELLENISTIC_PROFECTIONS_12_DB,
  LIFE_PATH_12_DB,
  PERSONAL_YEAR_9_DB,
  TWENTY_FOUR_MOUNTAINS_DB,
  VEDIC_NAKSHATRAS_27_DB,
  FENGSHUI_CLASSICAL_CANON_DB,
} from "./fengShuiAndCyclesDB";
import { ICHING_64_DB } from "./iching64Hexagrams";
import { HELUO_CANON_RULES, HUANGJI_JINGSHI_CORE_DB, LINGQI_JING_CORE_DB } from "./heluoLishuCanonDB";
import { ICHING_384_YAOCI_DB, YONG_JIU_YONG_LIU_DB } from "./iching384YaoCiDB";
import { ICHING_TEN_WINGS_DB, WENYAN_QIAN_KUN_DB } from "./ichingTenWingsDB";
import { ICHING_64_EXTENDED_DB } from "./iching64ExtendedCanonDB";
import {
  FOUR_WORLDS,
  KABBALAH_22_PATHS,
  LURIANIC_CORE_CONCEPTS,
  SEPHIROTH_NODES,
  THREE_NEGATIVE_VEILS,
} from "./kabbalahTreeDB";
import { SACRED_GEMATRIA_LEXICON, SEFER_YETZIRAH_22_PATHS, SEFER_YETZIRAH_SEPHIROTH_10_DB } from "./kabbalahGematriaLexiconDB";
import { RAMAK_LETTER_OPERATIONS_8_DB, QLIPHOTH_SHADOW_10_DB, ZOHAR_BAHIR_CANON_12_DB } from "./kabbalahClassicsDeepDB";
import { SEPHIROTH_YETZIRAH_AGRIPPA_DB } from "./kabbalahPlainGuideDB";
import { KANGXI_CHAR_DB, NUMEROLOGY_81_DB, SHUOWEN_KANGXI_RADICAL_ETYMOLOGY_DB } from "./kangxiAnd81DB";
import { SANCAI_125_DB, ZODIAC_RADICAL_RULES } from "./nameologyDeepDB";
import { TAROT_78_DECK, TAROT_COURT_PIP_RELATION_DB } from "./tarot78DB";
import { PYTHAGOREAN_CLASSICAL_NARRATIVE_DB } from "./vernacularNarrativeDB";
import { TAROT_78_VISUAL_JUNG_DB } from "./tarotVisualJungDB";
import { RWS_PICTORIAL_78_DB } from "./tarotPictorialInteractionDB";
import { KB_MANIFEST } from "./kbManifest.generated";
import { ZIWEI_PATTERNS_DB, ZIWEI_STARS_DB } from "./ziweiStarsDB";
import {
  ZIWEI_ADJECTIVE_STARS_38_DB,
  ZIWEI_BOSHI_12_DB,
  ZIWEI_CHANGSHENG_12_DB,
  ZIWEI_JIANGQIAN_12_DB,
  ZIWEI_SUIQIAN_12_DB,
} from "./ziweiAdjectiveStarsDB";
import {
  DITIANSUI_10_STEMS_DB,
  QIONGTONG_120_DB,
  WUXING_JINGJI_CORE_DB,
  LANTAI_MIAOXUAN_CORE_DB,
} from "./baziQiongtongDitiansuiDB";
import { SANMING_CORE_PASSAGES_DB, SANMING_RISHI_120_DB } from "./sanmingRishi120DB";
import {
  ZIPING_ZHENQUAN_18_PATTERNS,
  SHENFENG_BINGYAO_10_SYNDROMES,
  SHENFENG_BINGYAO_DEEP_DB,
} from "./baziZipingShenfengCanonDB";
import {
  HELLENISTIC_12_HERMETIC_LOTS,
  ROYAL_AND_CLASSICAL_FIXED_STARS,
  AGRIPPA_ELEMENTAL_4_DB,
} from "./astroHellenisticCanonDB";
import {
  DALIUREN_12_GENERALS_DB,
  DALIUREN_9_METHODS_DB,
  DALIUREN_CANON_RULES_DB,
  BIFA_FU_CORE_DB,
  BIFA_FU_HUNDRED_DB,
  DALIUREN_ZHINAN_CORE_DB,
} from "./daliurenCanonDB";
import { VIMSHOTTARI_9_DASHAS_DB, VIMSHOTTARI_ANTARDASHA_GUIDE_DB, VEDIC_SHADBALA_ASHTAKAVARGA_12_DB } from "./vedicDasha9DB";
import { VEDIC_CLASSICAL_YOGAS_22_DB } from "./vedicClassicalYogasDB";
import { ZIWEI_DUAL_STAR_24_DB } from "./ziweiDualStar24DB";
import { ZIWEI_SIXTY_STAR_SYSTEMS_DB } from "./ziweiSixtyStarSystemsDB";
import { MANGPAI_FIVE_ZUOGONG_DB, YUANHAI_QIANLI_12_VERSES } from "./baziMangpaiZuogongCanonDB";
import { BONATTI_6_CONSIDERATIONS_DB, DOROTHEUS_TRIPLICITY_4_DB, LILLY_HOUSE_RULER_12_DB, LILLY_CONDITION_DB, PTOLEMY_ASHMAND_CONDITION_DB } from "./astroDorotheusLillyCanonDB";
import { ATMAKARAKA_7_SOUL_LESSONS_DB, JAIMINI_7_KARAKA_ROLES_DB, JAIMINI_KARAKA_PLANET_READINGS_DB } from "./vedicJaiminiKarakasDB";
import { CLASSICAL_DIGNITY_CANON_DB, SECT_CANON_DB, FLATLIB_TRADITIONAL_TECHNIQUES_12_DB } from "./astroDignitySectDB";
import { TAROT_78_YES_NO_TIMING } from "./tarotYesNoTimingDB";
import { BINDRUNE_RUNE_POEM_24 } from "./bindruneCatalogDB";
import { ICHING_TRANSFORM_READINGS_DB } from "./ichingTransformDB";
import { HUANGJINCE_6_DOMAINS_DB, JIAOSHI_YILIN_16_IMAGES_DB, JIAOSHI_YILIN_CROSS_DB } from "./ichingHuangjinceYilinDB";
import { XIEJI_12_JIANCHU_DB, XIEJI_CORE_PASSAGES_DB, YANGZHAI_SANYAO_8_DB, TIANYUJING_HANLONG_12_DB } from "./fengShuiXiejiSanyaoDB";
import { QIANLI_10_TENGOD_CANONS, ZAOHUA_10_DAYMASTER_CANONS } from "./baziQianliZaohuaCanonDB";
import { TAIWEI_GUSUI_20_CANONS, TAIWEI_GUSUI_DEEP_CANONS } from "./ziweiTaiweiGusuiCanonDB";
import { VALENS_BONATTI_18_CANONS, AGRIPPA_PLANETARY_7_DB } from "./astroValensBonattiCanonDB";
import { THOTH_POLLACK_22_MAJORS } from "./tarotThothPollackCanonDB";
import { MEIHUA_QIANZAODU_16_CANONS, MEIHUA_TIYONG_DEEP_CANONS } from "./ichingMeihuaQianzaoduCanonDB";
import { BAZI_LIANG_MANGPAI_MODERN_20_DB, BAZI_FIVE_SCHOOL_VERDICTS_15_DB } from "./baziLiangMangpaiModernDB";
import { ZIWEI_QINTIAN_ZIHUA_MODERN_20_DB, ZIWEI_FOUR_SCHOOL_COMPARE_12_DB } from "./ziweiQintianZihuaModernDB";
import { ASTRO_MODERN_PSYCH_TRANSIT_20_DB, ASTRO_THREE_LENSES_12_DB } from "./astroModernPsychTransitDB";
import { MARSEILLE_TAROT_22_MAJOR_DB } from "./tarotDeepSystemsDB";
import { TAROT_MODERN_GREER_WEN_20_DB } from "./tarotModernGreerWenDB";
import { HD_GENEKEYS_MODERN_18_DB } from "./humanDesignGeneKeysModernDB";
import { FENGSHUI_TAKASHIMA_VEDIC_MODERN_18_DB } from "./fengShuiShenTakashimaVedicModernDB";
import { BAZI_LANJIANG_YUZHAO_24_DB, YUZHAO_DINGZHEN_DEEP_DB } from "./baziLanjiangYuzhaoCanonDB";
import { ZIWEI_DOUSHU_GUJI_20_DB } from "./ziweiDoushuGujiCanonDB";
import { ZIWEI_TWELVE_PALACE_CANONS, ZIWEI_STAR_CLASSICAL_BASIS_DB } from "./ziweiPalaceCanonDB";
import { SIX_DOMAIN_CANON_DB, ZIWEI_STAR_DOMAIN_DEEP_DB } from "./ziweiSixDomainsCanonDB";
import { ZIWEI_83_PATTERNS_DB } from "./ziwei83PatternsDB";
import { TWENTY_EIGHT_MANSIONS_DB, ALMANAC_JIANCHU_12_DB } from "./almanacDailyGodsDB";
import { ASTRO_FIRMICUS_MANILIUS_18_DB } from "./astroFirmicusManiliusCanonDB";
import { BAZI_TEMPORAL_HARD_RULES } from "./baziTemporalHardRulesDB";
import { VEDIC_NAVAMSHA_12_DB, VEDIC_SADE_SATI_PHASES_DB, VEDIC_TITHI_30_DB, VEDIC_YOGA_27_DB } from "./vedicPanchangDB";
import { TWELVE_LIFE_STAGES_DB, TWELVE_STAGE_SEASONAL_PASSAGES_DB } from "./baziTwelveStagesDB";
import { ZIWEI_CLASSICS_36_DB } from "./ziweiClassicsCanonDB";
import { ZIWEI_SIHUA_48_DB } from "./ziweiSiHuaFeiXingDB";
import { BAZI_SHENSHA_56_DB } from "./baziShenShaCanonDB";
import { SEPHIROTH_10_NODES } from "./kabbalahTreeDB";
import {
  BEHENIAN_FIXED_STARS_15_DB,
  ZODIAC_DECANS_36_DB,
  ZHANGGUO_XINGZONG_CORE_DB,
  XINGXUE_DACHENG_CORE_DB,
  XINGMING_SUYUAN_CORE_DB,
  XINGMING_ZONGKUO_CORE_DB,
} from "./astroClassicsCanonDB";
import { QIMEN_81_PATTERNS_DB } from "./qimen81PatternsDB";
import { QIMEN_YANYI_CORE_DB, YANBO_DIAOSOU_CORE_DB, QIMEN_YANYI_DEEP_DB } from "./qimenCanonDeepDB";
import { PERIOD9_24_MOUNTAIN_DB } from "./fengShuiXuanKongDB";
import {
  ZENGSHAN_BUYI_16_RULES,
  ZHOUYI_DAXIANG_64_DB,
  HUOZHULIN_CORE_DB,
  BUFA_XIANGKAO_CORE_DB,
  YIYIN_CORE_DB,
  JINGSHI_YIZHUAN_12_DB,
} from "./ichingClassicsCanonDB";
import { GENE_KEYS_64_DB } from "./geneKeys64DB";
import { ELDER_FUTHARK_24 } from "./runesElderFutharkDB";
import { QIZHENG_ELEVEN_STARS_DB, QIZHENG_CANON_RULES_12_DB } from "./qizhengSiyuCanonDB";
import { YANGGONG_NINE_STAR_DRAGONS_DB, YANGGONG_LANDFORM_RULES_12_DB } from "./fengShuiYangGongCanonDB";
import { LIUYAO_YONGSHEN_15_DB, LIUYAO_SIX_SPIRITS_12_DB, LIUYAO_IRON_RULES_12_DB, LIUYAO_EVERYDAY_CASES_12_DB } from "./liuyaoNajiaCanonDB";
import { VEDIC_DIVISIONAL_CHARTS_12_DB, VEDIC_BHAVA_STRENGTH_12_DB } from "./vedicDivisionalShadbalaDB";
import { VEDIC_TARABALA_9_DB, VEDIC_CHANDRABALA_12_DB, VEDIC_PANCHANG_HORA_7_DB } from "./vedicTarabalaMuhurthaDB";
import { ZODIACAL_RELEASING_12_SIGNS_DB, ZODIACAL_RELEASING_CONCEPTS_8_DB } from "./hellenisticZodiacalReleasingDB";
import { HD_TWELVE_PROFILES_DEEP_DB, HD_CIRCUITRY_7_DB, HD_VARIABLES_CORE_8_DB } from "./humanDesignLinesAndVariablesDB";
import { TAROT_COURT_ARCHETYPES_16_DB, TAROT_ELEMENTAL_DIGNITIES_12_DB, TAROT_PAIR_CHEMISTRY_12_DB } from "./tarotCourtAndSpreadArchetypesDB";
import { BAZI_TEN_ORTHODOX_PATTERNS_DB, BAZI_SPECIAL_PATTERNS_10_DB } from "./baziGejuAndYongShenCasesDB";
import { GLOSSARY_LIST } from "../glossary";
import { PLAIN_TERM_DICTIONARY } from "../plainGuides";

/**
 * MingLi Studio v8.5 — Unified Knowledge Database & 20-Skill Master Registry
 * Single Source of Truth uniting all 12 structured metaphysics tables,
 * modern plain-language dictionaries, and integrated open-source skill lineages.
 */

export interface RegisteredSkillItem {
  id: string;
  label: string;
  sourceRepo: string;
  camp: "東方古法" | "西方占星與身心" | "北歐與印度古占" | "跨體系演算法";
  domain: string;
  engineFile: string;
  version: string;
}

export const INTEGRATED_SKILLS_REGISTRY: RegisteredSkillItem[] = [
  { id: "bazi-nine-classics", label: "九典八字原典（《窮通寶鑑》120調候・《三命通會》120論日時・《滴天髓》十干全篇・人元司令分野・子平格局・18十神組合・30納音・三垣盲派・32神煞・十二流月）", sourceRepo: "jinchenma94/bazi-skill & gaaiyun/FOR-BAZI & Sudo-Biao/Chinese-Metaphysics-Platform & banderzhm/ZhouYiLab & ChesterRa/mingpan & qianye-wuyu/yueyuan-bazi & ZHENYI-ORG/Zhenyi-bazi", camp: "東方古法", domain: "八字命理", engineFile: "sanmingRishi120DB.ts", version: "v12.5" },
  { id: "daoist-canon-taisui", label: "道教命理正統檔案（袁天罡男女雙版102稱骨歌與八字重量計算・60甲子太歲星君・北斗七星本命・下元九運・28宿道曆）", sourceRepo: "Ficere/bonefate & Ficere/tianji & DepressionL/fortune-assistant & tianma-if/zhaoming & donma/LunarData & 6tail/lunar-typescript", camp: "東方古法", domain: "道教命理與稱骨", engineFile: "daoistMetaphysicsDB.ts", version: "v2.0" },
  { id: "bazi-kline-solar", label: "NASA 均時差真太陽時（42全球城市）・45年人生K線・合盤與擇吉", sourceRepo: "xuemian168/bazi-skill & astronomy-engine", camp: "東方古法", domain: "八字流運", engineFile: "trueSolarTime.ts", version: "v9.5" },
  { id: "wuxing-tongguan-tcm", label: "五行生克通關病藥（嚴格排除忌神橋樑）× 《黃帝內經》五臟子午流注養生 × 現代產業色票開運庫", sourceRepo: "bazi-wuxing-name-master & saibo-suanming-skill & metaphysics-classics-guide & veritasian/colorlife", camp: "東方古法", domain: "五行通關養生", engineFile: "wuxingDeepDB.ts", version: "v1.5" },
  { id: "ziwei-four-mutagens", label: "中州・三合・飛星紫微斗數 × 《紫微斗數全書・骨髓賦／太微賦》× 倪海廈《天紀》36條定富貴貧雜實盤古賦原典庫", sourceRepo: "Renhuai123/ziwei-doushu (★20,863) & SylarLong/iztro (★4,479) & openfate-ai/openfate-mcp (★166) & DestinyLinker/MingLi-Bench (★2,644)", camp: "東方古法", domain: "紫微斗數", engineFile: "ziweiClassicsCanonDB.ts", version: "v10.5" },
  { id: "bazi-ziwei-dual", label: "八字×紫微雙軌對帳與六十甲子神煞庫", sourceRepo: "dzcmemory-web/bazi-ziwei-skills", camp: "東方古法", domain: "雙軌校驗", engineFile: "baziSixtyJiazi.ts", version: "v8.5" },
  { id: "liuyao-jingfang", label: "東方實戰占決：京房八宮納甲六爻・《大六壬指南》三傳十二天將九宗門 × 《周易・大象傳》64卦錯綜互卦 × 《增刪卜易》16斷卦鐵律", sourceRepo: "kentang2017/kinliuren (★120) & banderzhm/ZhouYiLab (★171) & ChesterRa/mingpan (★143) & muyen/decoding-iching (★37) & jianxinss/iching-64-motion (★188) & Johnson-Jia/liuyao-divination (★14)", camp: "東方古法", domain: "周易六壬", engineFile: "daliurenCanonDB.ts", version: "v11.1" },
  { id: "meihua-tiyong", label: "邵康節《梅花易數》唯一標準引擎：農曆晚子時校準・康熙筆畫測字・體用互變月令旺衰與克應應期", sourceRepo: "muyen/meihua-yishu & lihongjie0209/meihua-app & Nirvana113/meihua-yishu", camp: "東方古法", domain: "心易速占", engineFile: "meihuaTiYongEngine.ts", version: "v5.0" },
  { id: "fengshui-luopan", label: "玄空九宮飛星 × 八宅命卦 × 六層實景24山奇門羅盤", sourceRepo: "voidforall/fengshui.skill & Wolke/yijing-fengshui & ChaoBaoxiaokun/compass", camp: "東方古法", domain: "環境風水", engineFile: "FengShuiLuopan.tsx", version: "v9.0" },
  { id: "qimen-chaibu", label: "時家轉盤奇門遁甲（拆補定局・九宮八門八神九星・空亡驛馬）× 《奇門遁甲統宗 × 御定奇門寶鑑》完整 81 剋應格局原典庫", sourceRepo: "qfdk/qimen (★214) & kentang2017/kinqimen (★195) & perfhelf/bigfishmarquis-qimen (★17) & SpenserCai/qimen-rs", camp: "東方古法", domain: "即時奇門", engineFile: "qimen81PatternsDB.ts", version: "v10.5" },
  { id: "qimen-anti-hallucination", label: "防幻覺確定性三段式排盤與奇門斷局規範", sourceRepo: "FANzR-arch/Numerologist_skills & dxbuyi/qimen.skill", camp: "東方古法", domain: "奇門風控", engineFile: "qimenLiveEngine.ts", version: "v9.0" },
  { id: "zeji-twelve-shichen", label: "當日十二時辰青龍黃道吉時 × 建除十二神 × 個人喜用共振", sourceRepo: "guanfujushi/guanfu-zeri-zeji", camp: "東方古法", domain: "時辰擇吉", engineFile: "qimenLiveEngine.ts", version: "v9.0" },
  { id: "xiaoliuren-daily", label: "小六壬大安留連速喜赤口小吉空亡每日速占", sourceRepo: "hhszzzz/taibu & Brhiza/mingyu", camp: "東方古法", domain: "每日運勢", engineFile: "nameologyEngine.ts", version: "v8.5" },
  { id: "kangxi-nameology", label: "康熙字典五格剖象（13,073 康熙正字 × 13,040 聲調＋542 簡轉繁正字還原）・正宗超81減80數理・125組三才吉凶原典・12生肖逐字字根實查・四維百分核帳", sourceRepo: "shunshi-ai/naming-mcp & shunshi-ai/kangxi-mcp & kansetsu7/awesome_name & hongyuanjia/wuge & ficeberg/cng & bazi-wuxing-name-master", camp: "東方古法", domain: "姓名學", engineFile: "nameologyEngine.ts", version: "v10.6" },
  { id: "nasa-astronomy-natal", label: "NASA VSOP87 真黃道星曆西洋本命星盤 × 36 黃道十度區間 Decans（聯動黃金黎明塔羅2–10）× 15 顆《Picatrix》貝赫尼亞恆星合相 × 古典尊貴・阿拉伯點・75年法達星限", sourceRepo: "vedika-io/xalen-ephemeris (★833) & openfate-ai/openfate-mcp (★166) & astronomy-engine & mdnm/kaabalah & g-battaglia/kerykeion", camp: "西方占星與身心", domain: "西洋星盤", engineFile: "astroClassicsCanonDB.ts", version: "v10.5" },
  { id: "hellenistic-profections", label: "古典希臘歲運推進法（Annual Profections 12宮）", sourceRepo: "Hellenistic Classical Astrology", camp: "西方占星與身心", domain: "流年主星", engineFile: "fengShuiAndCyclesDB.ts", version: "v8.5" },
  { id: "human-design-64", label: "人類圖 BodyGraph・64閘門・36通道・內在權威 × 基因天命（Gene Keys）全64閘門三階頻率光譜（陰影→天賦→悉地）", sourceRepo: "schokee/Astrolo (★16) & Rave I-Ching 64 Gates × Gene Keys", camp: "西方占星與身心", domain: "人類圖", engineFile: "geneKeys64DB.ts", version: "v10.0" },
  { id: "pythagorean-numerology", label: "畢達哥拉斯生命靈數（含11/22/33大師數）× 9年流年數", sourceRepo: "Pythagorean Numerology", camp: "西方占星與身心", domain: "生命靈數", engineFile: "fengShuiAndCyclesDB.ts", version: "v8.5" },
  { id: "tarot-master-v78", label: "偉特塔羅（全78張 1910《塔羅圖鑰》純粹原典牌義庫・78張實圖三軸視線/身向/物品互動解法・榮格光明/陰影雙面原型・全78張真隨機洗牌切牌與實體牌入陣・四層不衝突流派分層）", sourceRepo: "dariusk/corpora (★5,128) & ekelen/tarot-api (★416) & Tarotoo-com/tarotoo-tarot-dataset (★14) & renanbotasse/tarot (★5) & secondwindlimited/tarovia-tarot-card-meanings & daman-ovo-0404/tarot-skill", camp: "西方占星與身心", domain: "偉特塔羅", engineFile: "tarot78DB.ts", version: "v7.8" },
  { id: "kabbalah-lurianic-tree", label: "3D/2D 卡巴拉生命之樹 × Liber 777 精準 132 組四界色階 × 希伯來 Gematria 引擎（程序水晶光影貼圖×Malkuth四元素分割球×Empress星點放射色紋×無極三幕0/00/000×10質點＋三層紗Da'at×22路徑四界同步變色×四制Gematria與Atbash密文×逆樹陰影Qliphoth）", sourceRepo: "adamblvck/open_777 (★47) & aj07mm/liber777json (★27) & avi-perl/Hebrew (★47) & yellis/Gematria (★23) & kennethreitz/kennethreitz.org (★16) & ctrlaltjakub/Toth-Tarot-Handbook (★10) & mdnm/kaabalah (★5) & tjr214/tree-of-life (★4)", camp: "西方占星與身心", domain: "卡巴拉生命之樹", engineFile: "KabbalahTree3DCanvas.tsx", version: "v3.5" },
  { id: "vedic-nakshatra-27", label: "印度吠陀占星 Lahiri 27 月宿 × Panchangam（30 Tithi 月相日・27 Nitya Yoga）× D9 九分盤 × Sade Sati 土星七年半 × 120年 Vimshottari 大運", sourceRepo: "vedika-io/xalen-ephemeris & prisriorg/jyotish & HariEshwar-J-A/node-jhora & fusionstrings/panchangam & teal33t/jyotish-api", camp: "北歐與印度古占", domain: "印度占星", engineFile: "vedicDasha9DB.ts", version: "v10.0" },
  { id: "runes-elder-futhark", label: "北歐古弗薩克 24 盧恩符文（15可逆/9對稱・本命半月符）× 中西合璧 Bindrune 刺青與 9:16 朱砂印章鎖屏桌布（姓名轉古盧恩音譯・4部位黑/朱砂紅墨模擬）× 八字五行×卡巴拉 Liber 777 水晶手串工坊（15天然寶石珠徑手圍實算與水晶店配珠單匯出）", sourceRepo: "dajiaohuang/divination-skills & sapuyou45-bit/oraclebone & evoluteur/rune-reading & runafreyjasdottir/runavel & fbosch/rune-converter (★9) & ristir/erilaz-runic-font (★6) & adamblvck/open_777 (★47)", camp: "北歐與印度古占", domain: "盧恩合體符與水晶工坊", engineFile: "bindruneEngine.ts", version: "v2.5" },
  { id: "cross-verification-10", label: "東西十脈加權交叉驗證・時間精準動態配權與分歧仲裁", sourceRepo: "weizeW/mingli-skills", camp: "跨體系演算法", domain: "十脈交叉驗證", engineFile: "multiSystemEngine.ts", version: "v8.5" },
  { id: "falsification-audit", label: "假設－證據－反證檢核與抗巴納姆主權歸還框架", sourceRepo: "qianye-wuyu/yueyuan-bazi", camp: "跨體系演算法", domain: "邏輯反證", engineFile: "multiSystemEngine.ts", version: "v8.5" },
  { id: "classical-to-vernacular", label: "古籍原義 → 現代白話 → 實戰行動三層轉譯資料庫", sourceRepo: "Coaixy/xuanxue-skill", camp: "跨體系演算法", domain: "白話百科", engineFile: "plainGuides.ts", version: "v8.5" },
];

export const INTEGRATED_SKILL_LABELS: string[] = INTEGRATED_SKILLS_REGISTRY.map(
  (s) => `${s.sourceRepo} (${s.domain})`
);

export interface KnowledgeBaseStats {
  totalRecords: number;
  kangxiCharCount: number;
  skillCount: number;
  dbModuleCount: number;
  totalKb: number;
  curatedLiveRepoCount: number;
  curatedTotalStars: number;
  syncedAt: string;
  tables: {
    key: string;
    label: string;
    count: number;
    domain: string;
  }[];
}

export function getKnowledgeBaseStats(): KnowledgeBaseStats {
  const tables = [
    {
      key: "glossary",
      label: "十脈典籍原義與互動白話詞條",
      count: GLOSSARY_LIST.length + Object.keys(PLAIN_TERM_DICTIONARY).length,
      domain: "跨體系百科",
    },
    { key: "tarot78", label: "1910 偉特塔羅全牌組（含正逆位）", count: TAROT_78_DECK.length + TAROT_COURT_PIP_RELATION_DB.length, domain: "塔羅" },
    {
      key: "tarot_visual_jung",
      label: "78 張偉特圖像密碼・實圖三軸互動・馬賽 22 大牌並列視角與榮格雙面原型庫",
      count: Object.keys(TAROT_78_VISUAL_JUNG_DB).length + Object.keys(RWS_PICTORIAL_78_DB).length + THOTH_POLLACK_22_MAJORS.length + TAROT_MODERN_GREER_WEN_20_DB.length + MARSEILLE_TAROT_22_MAJOR_DB.length,
      domain: "塔羅榮格",
    },
    {
      key: "kabbalah_tree",
      label: "卡巴拉生命之樹（無極三幕・10質點＋Da'at・22路徑・Liber 777四界色階・24聖典Gematria詞條・盧里亞心法）",
      count:
        THREE_NEGATIVE_VEILS.length +
        SEPHIROTH_NODES.length +
        KABBALAH_22_PATHS.length +
        FOUR_WORLDS.length +
        LURIANIC_CORE_CONCEPTS.length +
        SACRED_GEMATRIA_LEXICON.length +
        SEFER_YETZIRAH_22_PATHS.length +
        SEFER_YETZIRAH_SEPHIROTH_10_DB.length +
        SEPHIROTH_YETZIRAH_AGRIPPA_DB.length,
      domain: "卡巴拉",
    },
    { key: "runes24", label: "古弗薩克 24 盧恩符文石", count: ELDER_FUTHARK_24.length, domain: "盧恩" },
    {
      key: "iching64",
      label: "《周易》64卦・《大象傳》・《增刪卜易》16法・《黃金策》6科・《焦氏易林》16象・《大六壬指南》12將9門",
      count:
        Object.keys(ICHING_64_DB).length +
        Object.keys(ZHOUYI_DAXIANG_64_DB).length +
        ZENGSHAN_BUYI_16_RULES.length +
        HUANGJINCE_6_DOMAINS_DB.length +
        JIAOSHI_YILIN_16_IMAGES_DB.length +
        JIAOSHI_YILIN_CROSS_DB.length +
        HUOZHULIN_CORE_DB.length +
        BUFA_XIANGKAO_CORE_DB.length +
        YIYIN_CORE_DB.length +
        DALIUREN_12_GENERALS_DB.length +
        DALIUREN_9_METHODS_DB.length +
        DALIUREN_CANON_RULES_DB.length +
        BIFA_FU_CORE_DB.length +
        BIFA_FU_HUNDRED_DB.length +
        DALIUREN_ZHINAN_CORE_DB.length +
        MEIHUA_QIANZAODU_16_CANONS.length + MEIHUA_TIYONG_DEEP_CANONS.length + HUANGJI_JINGSHI_CORE_DB.length + LINGQI_JING_CORE_DB.length + FENGSHUI_TAKASHIMA_VEDIC_MODERN_18_DB.length,
      domain: "易經六壬",
    },
    {
      key: "jiazi60",
      label: "六十甲子・30納音・12司令分野・12夫妻宮・10神變現・56大神煞原典庫",
      count:
        Object.keys(SIXTY_JIAZI_DB).length +
        Object.keys(NAYIN_30_CLASSICAL_DB).length +
        Object.keys(MONTH_COMMANDER_SCHEDULE).length +
        Object.keys(SPOUSE_PALACE_12_DB).length +
        Object.keys(TEN_GOD_WEALTH_MODES).length +
        Object.keys(BAZI_SHENSHA_56_DB).length,
      domain: "八字",
    },
    {
      key: "qiongtong_ditiansui",
      label: "《窮通寶鑑》120調候 × 《三命通會》120論日時 × 《滴天髓》十干 × 《子平真詮》18格 × 《神峰通考》10病藥",
      count:
        Object.keys(QIONGTONG_120_DB).length +
        Object.keys(SANMING_RISHI_120_DB).length +
        SANMING_CORE_PASSAGES_DB.length +
        Object.keys(DITIANSUI_10_STEMS_DB).length +
        ZIPING_ZHENQUAN_18_PATTERNS.length +
        SHENFENG_BINGYAO_10_SYNDROMES.length +
        SHENFENG_BINGYAO_DEEP_DB.length +
        YUZHAO_DINGZHEN_DEEP_DB.length +
        MANGPAI_FIVE_ZUOGONG_DB.length +
        YUANHAI_QIANLI_12_VERSES.length +
        QIANLI_10_TENGOD_CANONS.length +
        ZAOHUA_10_DAYMASTER_CANONS.length + BAZI_LIANG_MANGPAI_MODERN_20_DB.length + BAZI_FIVE_SCHOOL_VERDICTS_15_DB.length + BAZI_LANJIANG_YUZHAO_24_DB.length + BAZI_TEMPORAL_HARD_RULES.length + TWELVE_LIFE_STAGES_DB.length + TWELVE_STAGE_SEASONAL_PASSAGES_DB.length + WUXING_JINGJI_CORE_DB.length + LANTAI_MIAOXUAN_CORE_DB.length,
      domain: "八字經典原典",
    },
    {
      key: "daoist_metaphysics",
      label: "道教命理正統庫（60甲子太歲星君・北斗七星本命・袁天罡男女雙版102稱骨歌）",
      count:
        Object.keys(SIXTY_TAISUI_GENERALS).length +
        BEIDOU_SEVEN_STARS.length +
        Object.keys(YUAN_TIANGANG_BONE_DB).length +
        Object.keys(YUAN_TIANGANG_FEMALE_BONE_DB).length,
      domain: "道教命理與稱骨",
    },
    {
      key: "ziwei",
      label: "紫微星曜・38 雜曜 × 48 十二神煞・《骨髓賦／天紀》36條 × 《諸星問答論》24雙星 × 飛星四化48條",
      count:
        Object.keys(ZIWEI_STARS_DB).length +
        Object.keys(ZIWEI_ADJECTIVE_STARS_38_DB).length +
        Object.keys(ZIWEI_CHANGSHENG_12_DB).length +
        Object.keys(ZIWEI_BOSHI_12_DB).length +
        Object.keys(ZIWEI_JIANGQIAN_12_DB).length +
        Object.keys(ZIWEI_SUIQIAN_12_DB).length +
        ZIWEI_PATTERNS_DB.length +
        ZIWEI_CLASSICS_36_DB.length +
        Object.keys(ZIWEI_SIHUA_48_DB).length +
        ZIWEI_DUAL_STAR_24_DB.length +
        ZIWEI_SIXTY_STAR_SYSTEMS_DB.length +
        TAIWEI_GUSUI_20_CANONS.length + TAIWEI_GUSUI_DEEP_CANONS.length + ZIWEI_QINTIAN_ZIHUA_MODERN_20_DB.length + ZIWEI_FOUR_SCHOOL_COMPARE_12_DB.length + ZIWEI_DOUSHU_GUJI_20_DB.length + Object.keys(ZIWEI_TWELVE_PALACE_CANONS).length + Object.keys(ZIWEI_STAR_CLASSICAL_BASIS_DB).length + Object.keys(SIX_DOMAIN_CANON_DB).length + Object.keys(ZIWEI_STAR_DOMAIN_DEEP_DB).length * 6 + ZIWEI_83_PATTERNS_DB.length + Object.keys(TWENTY_EIGHT_MANSIONS_DB).length,
      domain: "紫微古賦",
    },
    {
      key: "fengshui",
      label: "羅盤二十四山・下元九運坐向・玄空流年流月雙星・八宅命卦 × 《奇門遁甲統宗》81剋應格",
      count:
        TWENTY_FOUR_MOUNTAINS_DB.length +
        Object.keys(PERIOD9_24_MOUNTAIN_DB).length +
        Object.keys(FLYING_STARS_9_DB).length +
        Object.keys(BAZHAI_KUA_8_DB).length +
        Object.keys(QIMEN_81_PATTERNS_DB).length +
        QIMEN_YANYI_CORE_DB.length +
        QIMEN_YANYI_DEEP_DB.length +
        YANBO_DIAOSOU_CORE_DB.length +
        XIEJI_12_JIANCHU_DB.length +
        XIEJI_CORE_PASSAGES_DB.length +
        YANGZHAI_SANYAO_8_DB.length +
        FENGSHUI_CLASSICAL_CANON_DB.length +
        ALMANAC_JIANCHU_12_DB.length,
      domain: "風水奇門",
    },
    {
      key: "nakshatra27",
      label: "印度吠陀占星 27 月宿 Nakshatra × 9 星大運 × 《BPHS》22 古典瑜伽格局",
      count: VEDIC_NAKSHATRAS_27_DB.length + VIMSHOTTARI_9_DASHAS_DB.length + VIMSHOTTARI_ANTARDASHA_GUIDE_DB.length + VEDIC_CLASSICAL_YOGAS_22_DB.length + JAIMINI_7_KARAKA_ROLES_DB.length + ATMAKARAKA_7_SOUL_LESSONS_DB.length + JAIMINI_KARAKA_PLANET_READINGS_DB.length,
      domain: "印度占星",
    },
    {
      key: "cycles",
      label: "生命靈數（含大師數）・流年數・希臘 12 宮歲運",
      count:
        Object.keys(LIFE_PATH_12_DB).length +
        PYTHAGOREAN_CLASSICAL_NARRATIVE_DB.length +
        Object.keys(PERSONAL_YEAR_9_DB).length +
        Object.keys(HELLENISTIC_PROFECTIONS_12_DB).length,
      domain: "靈數與歲運",
    },
    {
      key: "num81",
      label: "康熙 81 數理全表・125 組三才吉凶原典・12 生肖字根規則",
      count:
        Object.keys(NUMEROLOGY_81_DB).length +
        Object.keys(SANCAI_125_DB).length +
        Object.keys(ZODIAC_RADICAL_RULES).length +
        SHUOWEN_KANGXI_RADICAL_ETYMOLOGY_DB.length,
      domain: "姓名學",
    },
    {
      key: "hd_astro",
      label: "人類圖 64 閘門/36 通道・基因天命 64 頻譜・占星 36 旬度・15 貝赫尼亞恆星・希臘化 12 赫密斯點・12 古典恆星",
      count:
        Object.keys(HD_GATES_DB).length +
        HD_CHANNELS_DB.length +
        Object.keys(GENE_KEYS_64_DB).length +
        Object.keys(ASTRO_SIGNS_DB).length +
        Object.keys(ASTRO_HOUSES_DB).length +
        ZODIAC_DECANS_36_DB.length +
        BEHENIAN_FIXED_STARS_15_DB.length +
        HELLENISTIC_12_HERMETIC_LOTS.length +
        ROYAL_AND_CLASSICAL_FIXED_STARS.length +
        DOROTHEUS_TRIPLICITY_4_DB.length +
        LILLY_HOUSE_RULER_12_DB.length +
        BONATTI_6_CONSIDERATIONS_DB.length +
        VALENS_BONATTI_18_CANONS.length + AGRIPPA_PLANETARY_7_DB.length + AGRIPPA_ELEMENTAL_4_DB.length + ASTRO_MODERN_PSYCH_TRANSIT_20_DB.length + ASTRO_THREE_LENSES_12_DB.length + HD_GENEKEYS_MODERN_18_DB.length + ASTRO_FIRMICUS_MANILIUS_18_DB.length + ZHANGGUO_XINGZONG_CORE_DB.length + XINGXUE_DACHENG_CORE_DB.length + XINGMING_SUYUAN_CORE_DB.length + XINGMING_ZONGKUO_CORE_DB.length,
      domain: "星盤與人類圖",
    },
    {
      key: "kangxi_chars",
      label: "康熙字典五格統一實查字庫（含簡轉繁正字還原）",
      count: Object.keys(KANGXI_CHAR_DB).length,
      domain: "字音部首",
    },
  ];
  return {
    totalRecords: tables.filter((t) => t.key !== "kangxi_chars").reduce((s, t) => s + t.count, 0),
    kangxiCharCount: Object.keys(KANGXI_CHAR_DB).length,
    skillCount: INTEGRATED_SKILLS_REGISTRY.length,
    dbModuleCount: KB_MANIFEST.dbFileCount,
    totalKb: KB_MANIFEST.totalKb,
    curatedLiveRepoCount: KB_MANIFEST.curatedLiveRepoCount,
    curatedTotalStars: KB_MANIFEST.curatedTotalStars,
    syncedAt: KB_MANIFEST.syncedAt,
    tables,
  };
}

export type UnifiedTargetTab =
  | "glossary"
  | "tarot78"
  | "runes24"
  | "ziwei"
  | "iching"
  | "jiazi"
  | "cycles"
  | "numhd";

export interface UnifiedSearchHit {
  id: string;
  source: string;
  title: string;
  subtitle: string;
  snippet: string;
  targetTab: UnifiedTargetTab;
}

/**
 * Sub-2ms Cross-Database Global Search across all 12 curated metaphysics tables
 */
export function searchUnifiedKnowledge(rawQuery: string, limit = 18): UnifiedSearchHit[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const hits: UnifiedSearchHit[] = [];

  for (const g of GLOSSARY_LIST) {
    if (
      g.term.toLowerCase().includes(q) ||
      g.short.toLowerCase().includes(q) ||
      g.detail.toLowerCase().includes(q) ||
      (g.sourceBook || "").toLowerCase().includes(q)
    ) {
      hits.push({
        id: `gloss-${g.term}`,
        source: `典籍術語 · ${g.category}`,
        title: g.term,
        subtitle: g.sourceBook || g.category,
        snippet: g.short,
        targetTab: "glossary",
      });
    }
  }

  for (const [key, item] of Object.entries(PLAIN_TERM_DICTIONARY)) {
    if (
      key.toLowerCase().includes(q) ||
      item.term.toLowerCase().includes(q) ||
      item.plainTranslation.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `plain-${key}`,
        source: `白話詞典 · ${item.category}`,
        title: item.term,
        subtitle: item.classicalOrigin.slice(0, 44),
        snippet: item.plainTranslation,
        targetTab: "glossary",
      });
    }
  }

  for (const r of ELDER_FUTHARK_24) {
    if (
      r.nameZh.toLowerCase().includes(q) ||
      r.nameEn.toLowerCase().includes(q) ||
      r.glyph.includes(q) ||
      r.oldNorseMeaning.toLowerCase().includes(q) ||
      (r.modernTheme ?? "").toLowerCase().includes(q) ||
      r.uprightPlain.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `rune-${r.id}`,
        source: `古弗薩克盧恩 · ${r.aett}`,
        title: `${r.glyph} ${r.nameEn} · ${r.nameZh}`,
        subtitle: `${r.element}象｜${r.reversible ? "可逆符" : "對稱不可逆"}｜本命 ${r.solarRange}`,
        snippet: r.uprightPlain,
        targetTab: "runes24",
      });
    }
  }

  for (const t of TAROT_78_DECK) {
    if (
      t.name.toLowerCase().includes(q) ||
      t.nameEn.toLowerCase().includes(q) ||
      t.astro.toLowerCase().includes(q) ||
      t.uprightKeywords.some((k) => k.toLowerCase().includes(q)) ||
      t.uprightMeaning.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `tarot-${t.id}`,
        source: `偉特塔羅 · ${t.suitLabel}`,
        title: `${t.roman}. ${t.name} (${t.nameEn})`,
        subtitle: `${t.element}象｜占星 ${t.astro}｜${t.uprightKeywords.slice(0, 3).join("、")}`,
        snippet: t.uprightMeaning,
        targetTab: "tarot78",
      });
    }
  }

  for (const rel of TAROT_COURT_PIP_RELATION_DB) {
    if (
      rel.cardId.toLowerCase().includes(q) ||
      rel.relationGuidance.includes(q) ||
      rel.citation.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `tarot-rel-${rel.cardId}`,
        source: rel.citation,
        title: `${rel.cardId} 關係指引`,
        subtitle: rel.relationGuidance,
        snippet: rel.relationGuidance,
        targetTab: "tarot78",
      });
    }
  }

  for (const fsStar of Object.values(FLYING_STARS_9_DB)) {
    if (
      fsStar.name.toLowerCase().includes(q) ||
      fsStar.theme.toLowerCase().includes(q) ||
      fsStar.remedy.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `fs-star-${fsStar.num}`,
        source: `玄空飛星 · ${fsStar.nature}`,
        title: `${fsStar.name}（${fsStar.element}行）`,
        subtitle: fsStar.period9Role,
        snippet: `${fsStar.theme} — ${fsStar.remedy}`,
        targetTab: "cycles",
      });
    }
  }

  for (const m of TWENTY_FOUR_MOUNTAINS_DB) {
    if (
      `${m.name}山`.includes(q) ||
      m.name === q ||
      m.palace.toLowerCase().includes(q) ||
      m.plainNote.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `fs-mtn-${m.name}`,
        source: `羅盤二十四山 · ${m.dir}`,
        title: `${m.name}山（${m.deg}° · ${m.palace}）`,
        subtitle: `${m.yuanLong} · ${m.yinYang}${m.element} · ${m.rangeLabel}`,
        snippet: m.plainNote,
        targetTab: "cycles",
      });
    }
  }

  for (const nk of VEDIC_NAKSHATRAS_27_DB) {
    if (
      nk.nameZh.toLowerCase().includes(q) ||
      nk.nameEn.toLowerCase().includes(q) ||
      nk.ruler.toLowerCase().includes(q) ||
      nk.gift.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `nak-${nk.index}`,
        source: `印度 27 月宿 · #${nk.index}`,
        title: `${nk.nameZh} (${nk.nameEn})`,
        subtitle: `守護星 ${nk.ruler} · ${nk.siderealRange}`,
        snippet: nk.gift,
        targetTab: "cycles",
      });
    }
  }

  for (const lp of Object.values(LIFE_PATH_12_DB)) {
    if (
      lp.title.toLowerCase().includes(q) ||
      lp.trait.toLowerCase().includes(q) ||
      `靈數${lp.num}`.includes(q)
    ) {
      hits.push({
        id: `lp-${lp.num}`,
        source: `畢達哥拉斯生命靈數`,
        title: `${lp.num} 號 · ${lp.title}`,
        subtitle: lp.isMaster ? "高頻大師數" : "核心主命數",
        snippet: `${lp.trait}。${lp.advice}`,
        targetTab: "cycles",
      });
    }
  }

  for (const py of PYTHAGOREAN_CLASSICAL_NARRATIVE_DB) {
    if (
      py.title.includes(q) ||
      py.classicalPrinciple.includes(q) ||
      py.plainNarrative.includes(q) ||
      py.citation.toLowerCase().includes(q) ||
      `靈數${py.num}`.includes(q)
    ) {
      hits.push({
        id: `pyth-${py.num}`,
        source: py.citation,
        title: `${py.num} · ${py.title}`,
        subtitle: py.classicalPrinciple,
        snippet: `${py.plainNarrative} ${py.practice}`,
        targetTab: "cycles",
      });
    }
  }

  for (const hx of Object.values(ICHING_64_DB)) {
    if (hx.name.toLowerCase().includes(q) || hx.plainMeaning.toLowerCase().includes(q) || hx.guaCi.includes(q)) {
      hits.push({
        id: `iching-${hx.kingWen}`,
        source: `《周易》第 ${hx.kingWen} 卦`,
        title: hx.name,
        subtitle: hx.guaCi,
        snippet: `${hx.plainMeaning} ${hx.decisionAdvice}`,
        targetTab: "iching",
      });
    }
  }

  for (const st of Object.values(ZIWEI_STARS_DB)) {
    if (st.name.toLowerCase().includes(q) || st.huaQi.toLowerCase().includes(q) || st.mingTrait.toLowerCase().includes(q)) {
      hits.push({
        id: `ziwei-${st.name}`,
        source: `紫微星曜 · ${st.tier}`,
        title: `${st.name}（化氣：${st.huaQi}）`,
        subtitle: st.careerWealth.slice(0, 48),
        snippet: st.mingTrait,
        targetTab: "ziwei",
      });
    }
  }

  for (const adj of Object.values(ZIWEI_ADJECTIVE_STARS_38_DB)) {
    if (
      adj.name.toLowerCase().includes(q) ||
      adj.category.toLowerCase().includes(q) ||
      adj.shortTag.toLowerCase().includes(q) ||
      adj.plainMeaning.toLowerCase().includes(q) ||
      adj.classicalEssence.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `ziwei-adj-${adj.name}`,
        source: `紫微雜曜 · ${adj.category}`,
        title: `${adj.name}（${adj.shortTag}）`,
        subtitle: `${adj.polarity}曜 · ${adj.classicalEssence.slice(0, 40)}`,
        snippet: `${adj.plainMeaning} ${adj.actionTip}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const god of [
    ...Object.values(ZIWEI_CHANGSHENG_12_DB),
    ...Object.values(ZIWEI_BOSHI_12_DB),
    ...Object.values(ZIWEI_JIANGQIAN_12_DB),
    ...Object.values(ZIWEI_SUIQIAN_12_DB),
  ]) {
    if (
      god.name.toLowerCase().includes(q) ||
      god.group.toLowerCase().includes(q) ||
      god.shortTag.toLowerCase().includes(q) ||
      god.plainMeaning.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `ziwei-god-${god.group}-${god.name}`,
        source: `紫微神煞 · ${god.group}`,
        title: `${god.name}（${god.shortTag}）`,
        subtitle: `${god.group} · ${god.classicalEssence.slice(0, 38)}`,
        snippet: god.plainMeaning,
        targetTab: "ziwei",
      });
    }
  }

  for (const jz of Object.values(SIXTY_JIAZI_DB)) {
    if (jz.ganZhi.includes(q) || jz.naYin.includes(q) || jz.archetype.toLowerCase().includes(q) || jz.specialTags.some((t) => t.toLowerCase().includes(q))) {
      hits.push({
        id: `jiazi-${jz.ganZhi}`,
        source: `六十甲子 · ${jz.naYin}`,
        title: `${jz.ganZhi}日柱 · ${jz.archetype}`,
        subtitle: jz.specialTags.join(" · ") || jz.naYin,
        snippet: jz.classicalNote,
        targetTab: "jiazi",
      });
    }
  }

  for (const h of Object.values(ASTRO_HOUSES_DB)) {
    if (h.name.toLowerCase().includes(q) || h.domain.toLowerCase().includes(q)) {
      hits.push({
        id: `astro-h-${h.house}`,
        source: `西洋占星 12 宮`,
        title: h.name,
        subtitle: h.axis,
        snippet: `${h.domain} — ${h.practicalNote}`,
        targetTab: "numhd",
      });
    }
  }

  for (const s of SEPHIROTH_NODES) {
    if (
      s.name.toLowerCase().includes(q) ||
      s.zhName.includes(q) ||
      s.partzuf.toLowerCase().includes(q) ||
      s.essence.includes(q) ||
      s.lurianicNote.includes(q)
    ) {
      hits.push({
        id: `seph-${s.id}`,
        source: `卡巴拉生命之樹 · ${s.pillarLabel}`,
        title: `${s.isHidden ? "深淵" : `第 ${s.number} 質點`} ${s.zhName} ${s.name} (${s.hebrew})`,
        subtitle: `${s.partzuf} · ${s.tarotGroup}`,
        snippet: `${s.essence} ${s.lurianicNote}`,
        targetTab: "glossary",
      });
    }
  }

  for (const lc of LURIANIC_CORE_CONCEPTS) {
    if (
      lc.term.toLowerCase().includes(q) ||
      lc.zhTitle.includes(q) ||
      lc.summary.includes(q) ||
      lc.tarotApplication.includes(q)
    ) {
      hits.push({
        id: `lurianic-${lc.key}`,
        source: `盧里亞卡巴拉 · ${lc.term}`,
        title: `${lc.zhTitle} (${lc.hebrew})`,
        subtitle: lc.term,
        snippet: `${lc.summary} ▸ ${lc.tarotApplication}`,
        targetTab: "glossary",
      });
    }
  }

  for (const dt of Object.values(DITIANSUI_10_STEMS_DB)) {
    if (
      dt.stem.includes(q) ||
      dt.title.includes(q) ||
      dt.originalVerse.includes(q) ||
      dt.modernTrait.includes(q)
    ) {
      hits.push({
        id: `dts-${dt.stem}`,
        source: dt.sourceBook,
        title: `${dt.stem}${dt.element} · ${dt.title}`,
        subtitle: dt.originalVerse.slice(0, 24),
        snippet: `${dt.modernTrait} ▸ ${dt.keyPrinciple}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const qt of Object.values(QIONGTONG_120_DB)) {
    if (
      qt.key.includes(q) ||
      qt.classicalQuote.includes(q) ||
      qt.climateDiagnosis.includes(q)
    ) {
      hits.push({
        id: `qt-${qt.key}`,
        source: `《窮通寶鑑》${qt.season}令調候`,
        title: `${qt.dayMaster}生${qt.monthBranch}月 · 調候首取「${qt.priorityStems.join("、")}」`,
        subtitle: qt.climateDiagnosis,
        snippet: qt.classicalQuote,
        targetTab: "jiazi",
      });
    }
  }

  for (const zv of ZIWEI_CLASSICS_36_DB) {
    if (
      zv.name.includes(q) ||
      zv.originalVerse.includes(q) ||
      zv.plainMeaning.includes(q) ||
      zv.category.includes(q)
    ) {
      hits.push({
        id: zv.id,
        source: `${zv.sourceBook} · ${zv.category}`,
        title: zv.name,
        subtitle: zv.requiredMainStars.join(" × "),
        snippet: `${zv.originalVerse} — ${zv.plainMeaning}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const fs of BEHENIAN_FIXED_STARS_15_DB) {
    if (
      fs.nameEn.toLowerCase().includes(q) ||
      fs.nameZh.includes(q) ||
      fs.classicalBlessing.includes(q) ||
      fs.picatrixStone.includes(q)
    ) {
      hits.push({
        id: `fstar-${fs.id}`,
        source: `《Picatrix》貝赫尼亞恆星 · ${fs.constellationZh}`,
        title: `${fs.nameZh} (${fs.nameEn})`,
        subtitle: `${fs.longitudeDeg}° · 對應寶石 ${fs.picatrixStone}`,
        snippet: `${fs.classicalBlessing}。${fs.modernGuidance}`,
        targetTab: "numhd",
      });
    }
  }

  for (const row of [
    ...ZHANGGUO_XINGZONG_CORE_DB,
    ...XINGXUE_DACHENG_CORE_DB,
    ...XINGMING_SUYUAN_CORE_DB,
    ...XINGMING_ZONGKUO_CORE_DB,
  ]) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("張果星宗") ||
      q.includes("果老星宗") ||
      q.includes("星學大成") ||
      q.includes("星命溯源") ||
      q.includes("星命總括") ||
      q.includes("七政")
    ) {
      hits.push({
        id: `eaststar-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "numhd",
      });
    }
  }

  for (const dc of ZODIAC_DECANS_36_DB) {
    if (
      dc.signZh.includes(q) ||
      dc.titleZh.includes(q) ||
      dc.tarotCardZh.includes(q) ||
      dc.classicalImagery.includes(q)
    ) {
      hits.push({
        id: `decan-${dc.index}`,
        source: `古典 36 黃道旬度 · ${dc.chaldeanRulerZh}主宰`,
        title: `${dc.signZh}第 ${dc.decanNum} 旬 · ${dc.titleZh}`,
        subtitle: `${dc.startLon}°–${dc.endLon}° · 塔羅共振 ${dc.tarotCardZh}`,
        snippet: `${dc.classicalImagery} — ${dc.modernTrait}`,
        targetTab: "numhd",
      });
    }
  }

  for (const qm of Object.values(QIMEN_81_PATTERNS_DB)) {
    if (
      qm.key.includes(q) ||
      qm.patternName.includes(q) ||
      qm.classicalVerse.includes(q) ||
      qm.modernDecision.includes(q)
    ) {
      hits.push({
        id: `qm81-${qm.key}`,
        source: `《奇門遁甲統宗》81格 · ${qm.tier}`,
        title: `${qm.patternName}（天盤${qm.heavenStem}＋地盤${qm.earthStem}）`,
        subtitle: qm.classicalVerse,
        snippet: qm.modernDecision,
        targetTab: "glossary",
      });
    }
  }

  for (const rule of [...QIMEN_YANYI_CORE_DB, ...QIMEN_YANYI_DEEP_DB]) {
    if (
      rule.ruleId.toLowerCase().includes(q) ||
      rule.title.includes(q) ||
      rule.citation.includes(q) ||
      rule.classicalQuote.includes(q) ||
      rule.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `qmdy-${rule.ruleId}`,
        source: rule.citation,
        title: rule.title,
        subtitle: rule.classicalQuote,
        snippet: rule.plainInterpretation,
        targetTab: "glossary",
      });
    }
  }

  for (const rule of YANBO_DIAOSOU_CORE_DB) {
    if (
      rule.ruleId.toLowerCase().includes(q) ||
      rule.title.includes(q) ||
      rule.citation.includes(q) ||
      rule.classicalQuote.includes(q) ||
      rule.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `ybds-${rule.ruleId}`,
        source: rule.citation,
        title: rule.title,
        subtitle: rule.classicalQuote,
        snippet: rule.plainInterpretation,
        targetTab: "glossary",
      });
    }
  }

  for (const xjCore of XIEJI_CORE_PASSAGES_DB) {
    if (
      xjCore.ruleId.toLowerCase().includes(q) ||
      xjCore.title.includes(q) ||
      xjCore.citation.includes(q) ||
      xjCore.classicalQuote.includes(q) ||
      xjCore.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `xjbf-${xjCore.ruleId}`,
        source: xjCore.citation,
        title: `${xjCore.title}（${xjCore.category}）`,
        subtitle: xjCore.classicalQuote,
        snippet: xjCore.plainInterpretation,
        targetTab: "cycles",
      });
    }
  }

  for (const gk of Object.values(GENE_KEYS_64_DB)) {
    if (
      String(gk.gate) === q ||
      gk.hexagramZh.includes(q) ||
      gk.shadowZh.toLowerCase().includes(q) ||
      gk.giftZh.toLowerCase().includes(q) ||
      gk.siddhiZh.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `gk-${gk.gate}`,
        source: `基因天命 64 閘門 · ${gk.hexagramZh}卦`,
        title: `第 ${gk.gate} 閘門 · ${gk.shadowZh.split("（")[0]} → ${gk.giftZh.split("（")[0]} → ${gk.siddhiZh.split("（")[0]}`,
        subtitle: `${gk.giftZh} / ${gk.siddhiZh}`,
        snippet: gk.upgradePractice,
        targetTab: "numhd",
      });
    }
  }

  for (const rule of ZENGSHAN_BUYI_16_RULES) {
    if (rule.title.includes(q) || rule.quote.includes(q) || rule.plainGuide.includes(q)) {
      hits.push({
        id: rule.id,
        source: `${rule.sourceBook} · 六爻斷卦法`,
        title: rule.title,
        subtitle: rule.quote,
        snippet: rule.plainGuide,
        targetTab: "iching",
      });
    }
  }

  for (const sm of Object.values(SANMING_RISHI_120_DB)) {
    if (
      sm.key.includes(q) ||
      sm.classicalPattern.includes(q) ||
      sm.classicalQuote.includes(q) ||
      sm.lateLifeSummary.includes(q)
    ) {
      hits.push({
        id: `sm-${sm.key}`,
        source: `《三命通會》論日時 · ${sm.tier}`,
        title: `${sm.dayStem}日${sm.hourBranch}時 · ${sm.classicalPattern}`,
        subtitle: sm.classicalQuote,
        snippet: sm.lateLifeSummary,
        targetTab: "jiazi",
      });
    }
  }

  for (const row of TWELVE_STAGE_SEASONAL_PASSAGES_DB) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `twst-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "jiazi",
      });
    }
  }

  for (const row of [...WUXING_JINGJI_CORE_DB, ...LANTAI_MIAOXUAN_CORE_DB]) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `bzcl-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "jiazi",
      });
    }
  }

  for (const sm of SANMING_CORE_PASSAGES_DB) {
    if (
      sm.ruleId.toLowerCase().includes(q) ||
      sm.title.includes(q) ||
      sm.citation.includes(q) ||
      sm.classicalQuote.includes(q) ||
      sm.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `smth-${sm.ruleId}`,
        source: sm.citation,
        title: `${sm.title}（${sm.category}）`,
        subtitle: sm.classicalQuote,
        snippet: sm.plainInterpretation,
        targetTab: "jiazi",
      });
    }
  }

  for (const g of DALIUREN_12_GENERALS_DB) {
    if (g.name.includes(q) || g.domain.includes(q) || g.classicalNote.includes(q)) {
      hits.push({
        id: `dlr-g-${g.index}`,
        source: `《大六壬指南》十二天將 · ${g.auspiciousness}`,
        title: `${g.name}（${g.element}）`,
        subtitle: g.domain,
        snippet: `${g.classicalNote} ▸ ${g.modernAdvice}`,
        targetTab: "iching",
      });
    }
  }

  for (const rule of DALIUREN_CANON_RULES_DB) {
    if (
      rule.ruleId.toLowerCase().includes(q) ||
      rule.title.includes(q) ||
      rule.citation.includes(q) ||
      rule.classicalQuote.includes(q) ||
      rule.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `dlrq-${rule.ruleId}`,
        source: rule.citation,
        title: rule.title,
        subtitle: rule.classicalQuote,
        snippet: rule.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const rule of BIFA_FU_CORE_DB) {
    if (
      rule.ruleId.toLowerCase().includes(q) ||
      rule.title.includes(q) ||
      rule.citation.includes(q) ||
      rule.classicalQuote.includes(q) ||
      rule.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `biff-${rule.ruleId}`,
        source: rule.citation,
        title: rule.title,
        subtitle: rule.classicalQuote,
        snippet: rule.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const rule of BIFA_FU_HUNDRED_DB) {
    if (
      rule.ruleId.toLowerCase().includes(q) ||
      rule.title.includes(q) ||
      rule.citation.includes(q) ||
      rule.classicalQuote.includes(q) ||
      rule.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `biff100-${rule.ruleId}`,
        source: rule.citation,
        title: rule.title,
        subtitle: rule.classicalQuote,
        snippet: rule.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const rule of DALIUREN_ZHINAN_CORE_DB) {
    if (
      rule.ruleId.toLowerCase().includes(q) ||
      rule.title.includes(q) ||
      rule.citation.includes(q) ||
      rule.classicalQuote.includes(q) ||
      rule.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `dlzn-${rule.ruleId}`,
        source: rule.citation,
        title: rule.title,
        subtitle: rule.classicalQuote,
        snippet: rule.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const vd of VIMSHOTTARI_9_DASHAS_DB) {
    if (
      vd.nameZh.includes(q) ||
      vd.sanskrit.toLowerCase().includes(q) ||
      vd.coreTheme.includes(q) ||
      vd.careerWealth.includes(q) ||
      vd.classicalCitation.includes(q) ||
      vd.plainGuidance.includes(q) ||
      q.includes("大運套小運") ||
      q.includes("antardasha")
    ) {
      hits.push({
        id: `vd-${vd.id}`,
        source: `印度吠陀《BPHS》120年大運 · ${vd.years}年`,
        title: `${vd.nameZh} (${vd.sanskrit}) 大運`,
        subtitle: vd.coreTheme,
        snippet: `${vd.careerWealth} ${vd.plainGuidance} ${vd.classicalCitation}`,
        targetTab: "cycles",
      });
    }
  }

  for (const combo of VIMSHOTTARI_ANTARDASHA_GUIDE_DB) {
    if (
      combo.title.includes(q) ||
      combo.guidance.includes(q) ||
      combo.mahaId.includes(q) ||
      combo.antarId.includes(q) ||
      q.includes("大運套小運") ||
      q.includes("小運")
    ) {
      hits.push({
        id: `vd-combo-${combo.mahaId}-${combo.antarId}`,
        source: combo.citation,
        title: combo.title,
        subtitle: combo.citation,
        snippet: combo.guidance,
        targetTab: "cycles",
      });
    }
  }

  for (const t of VEDIC_TITHI_30_DB) {
    if (
      t.nameZh.includes(q) ||
      t.sanskrit.toLowerCase().includes(q) ||
      t.group.toLowerCase().includes(q) ||
      t.essence.includes(q) ||
      q.includes("tithi") ||
      q.includes("panchang")
    ) {
      hits.push({
        id: `vt-${t.index}`,
        source: `印度吠陀 Panchangam · ${t.paksha}`,
        title: `${t.nameZh} (${t.sanskrit})`,
        subtitle: `${t.group} · 主星 ${t.ruler}`,
        snippet: t.essence,
        targetTab: "cycles",
      });
    }
  }

  for (const y of VEDIC_YOGA_27_DB) {
    if (
      y.nameZh.includes(q) ||
      y.sanskrit.toLowerCase().includes(q) ||
      y.essence.includes(q) ||
      q.includes("yoga")
    ) {
      hits.push({
        id: `vy-${y.index}`,
        source: `印度吠陀 27 Nitya Yoga · ${y.quality}`,
        title: `${y.nameZh} (${y.sanskrit})`,
        subtitle: `第 ${y.index} 日月瑜伽`,
        snippet: y.essence,
        targetTab: "cycles",
      });
    }
  }

  for (const d9 of VEDIC_NAVAMSHA_12_DB) {
    if (
      d9.signZh.includes(q) ||
      d9.sanskrit.toLowerCase().includes(q) ||
      d9.dharmaTheme.includes(q) ||
      q.includes("d9") ||
      q.includes("九分盤") ||
      q.includes("navamsha")
    ) {
      hits.push({
        id: `vd9-${d9.signIndex}`,
        source: "印度吠陀 D9 九分盤 (Navamsha)",
        title: `${d9.signZh} (${d9.sanskrit})`,
        subtitle: d9.relationshipStyle,
        snippet: d9.dharmaTheme,
        targetTab: "cycles",
      });
    }
  }

  for (const ss of Object.values(VEDIC_SADE_SATI_PHASES_DB)) {
    if (
      ss.labelZh.toLowerCase().includes(q) ||
      ss.summary.includes(q) ||
      q.includes("sade") ||
      q.includes("土星七年半")
    ) {
      hits.push({
        id: `vss-${ss.phase}`,
        source: `印度吠陀 Sade Sati · ${ss.severity}`,
        title: ss.labelZh,
        subtitle: ss.strategy,
        snippet: ss.summary,
        targetTab: "cycles",
      });
    }
  }

  for (const ls of TWELVE_LIFE_STAGES_DB) {
    if (
      ls.stage.includes(q) ||
      ls.classicalVerse.includes(q) ||
      ls.everydayMetaphor.includes(q) ||
      ls.dayBranchInsight.includes(q) ||
      ls.citation.includes(q) ||
      q.includes("十二長生")
    ) {
      hits.push({
        id: `ls-${ls.order}`,
        source: `${ls.citation} · ${ls.energyTier}`,
        title: `十二長生・${ls.stage}`,
        subtitle: ls.classicalVerse,
        snippet: `${ls.everydayMetaphor} ${ls.dayBranchInsight} ▸ ${ls.actionTip}`,
        targetTab: "jiazi",
      });
    }
  }


  for (const ss of Object.values(BAZI_SHENSHA_56_DB)) {
    if (
      ss.name.includes(q) ||
      ss.aliases?.some((a) => a.includes(q)) ||
      ss.domain.includes(q) ||
      ss.checkRule.includes(q) ||
      ss.classicalVerse.includes(q) ||
      ss.whenFavorable.includes(q) ||
      q.includes("神煞")
    ) {
      hits.push({
        id: `ss56-${ss.id}`,
        source: `《三命通會》56 神煞 · ${ss.category}`,
        title: `${ss.name}（${ss.domain}）`,
        subtitle: ss.classicalSource,
        snippet: `${ss.classicalVerse} ▸ ${ss.whenFavorable}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const sh of Object.values(ZIWEI_SIHUA_48_DB)) {
    if (
      sh.sihua.includes(q) ||
      sh.palace.includes(q) ||
      sh.classicalCue.includes(q) ||
      sh.plainMeaning.includes(q) ||
      q.includes("飛星") ||
      q.includes("四化")
    ) {
      hits.push({
        id: `zwsh-${sh.id}`,
        source: "紫微北派飛星四化 48 象",
        title: `${sh.sihua}入${sh.palace}`,
        subtitle: sh.classicalCue,
        snippet: `${sh.plainMeaning} ▸ ${sh.actionTip}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const s of SEPHIROTH_10_NODES) {
    if (
      s.zhName.includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.planetOrElement.includes(q) ||
      s.essence.includes(q) ||
      q.includes("卡巴拉") ||
      q.includes("生命之樹") ||
      q.includes("質點")
    ) {
      hits.push({
        id: `kab-s-${s.id}`,
        source: `卡巴拉生命之樹 · 第 ${s.number} 質點`,
        title: `${s.zhName} ${s.name} (${s.hebrew})`,
        subtitle: `${s.pillarLabel} · ${s.planetOrElement}`,
        snippet: `${s.essence}（美德：${s.virtue}）`,
        targetTab: "tarot78",
      });
    }
  }

  for (const p of KABBALAH_22_PATHS) {
    if (
      p.tarotZhName.includes(q) ||
      p.letterName.toLowerCase().includes(q) ||
      p.astroAttribution.includes(q) ||
      p.keyPhrase.includes(q) ||
      q.includes("智慧路徑")
    ) {
      hits.push({
        id: `kab-p-${p.pathNumber}`,
        source: `卡巴拉 22 路徑 · 第 ${p.pathNumber} 徑`,
        title: `${p.tarotRoman} ${p.tarotZhName} · ${p.hebrewLetter} ${p.letterName}`,
        subtitle: `${p.astroAttribution} · ${p.wisdomTitle}`,
        snippet: `${p.keyPhrase} ▸ ${p.affirmation}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const h of HELUO_CANON_RULES) {
    if (
      h.title.includes(q) ||
      h.chapter.includes(q) ||
      h.classicalQuote.includes(q) ||
      h.plainMeaning.includes(q) ||
      q.includes("河洛") ||
      q.includes("元堂") ||
      q.includes("後天卦") ||
      q.includes("先天卦")
    ) {
      hits.push({
        id: h.id,
        source: `《河洛理數》· ${h.chapter}`,
        title: h.title,
        subtitle: h.classicalQuote,
        snippet: h.plainMeaning,
        targetTab: "iching",
      });
    }
  }

  for (const row of [...HUANGJI_JINGSHI_CORE_DB, ...LINGQI_JING_CORE_DB]) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("皇極經世") ||
      q.includes("靈棋")
    ) {
      hits.push({
        id: `hlx-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const m of Object.values(PERIOD9_24_MOUNTAIN_DB)) {
    if (
      m.mountain.includes(q) ||
      m.dir.includes(q) ||
      m.period9Pattern.includes(q) ||
      m.classicalQuote.includes(q) ||
      q.includes("九運") ||
      q.includes("玄空")
    ) {
      hits.push({
        id: `xk-p9-${m.mountain}`,
        source: `九運玄空飛星 24 山 · ${m.verdictTier}`,
        title: `${m.mountain}山${m.opposite}向（${m.dir}・${m.yuanLong}）`,
        subtitle: m.period9Pattern,
        snippet: `${m.spatialFocus} ▸ ${m.wealthActivation}`,
        targetTab: "cycles",
      });
    }
  }

  for (const hex of Object.values(ICHING_64_DB)) {
    const yaos = ICHING_384_YAOCI_DB[hex.kingWen] ?? [];
    for (const y of yaos) {
      if (y.text.includes(q) || y.xiaoXiang.includes(q) || q.includes("爻辭") || q.includes("384爻") || q.includes("小象")) {
        hits.push({
          id: `iching-yao-${hex.kingWen}-${y.line}`,
          source: `《周易》384 爻辭與小象 · 第 ${hex.kingWen} 卦 ${hex.name}`,
          title: `${hex.name}卦・第 ${y.line} 爻（傾向：${y.tendency}）`,
          subtitle: y.text,
          snippet: `象曰：${y.xiaoXiang}｜${hex.plainMeaning}`,
          targetTab: "iching",
        });
      }
    }
    const ext = ICHING_64_EXTENDED_DB[hex.kingWen];
    if (
      ext &&
      (ext.archetypeTag.includes(q) ||
        ext.xuGuaZhuan.includes(q) ||
        ext.blindspotWarning.includes(q) ||
        ext.wealthTimingNote.includes(q))
    ) {
      hits.push({
        id: `iching-ext-${hex.kingWen}`,
        source: `《周易》64 卦擴充典籍 · ${ext.archetypeTag}`,
        title: `第 ${hex.kingWen} 卦・${hex.name}（${ext.archetypeTag}）`,
        subtitle: ext.xuGuaZhuan,
        snippet: `盲區提醒：${ext.blindspotWarning}`,
        targetTab: "iching",
      });
    }
  }

  for (const yong of Object.values(YONG_JIU_YONG_LIU_DB)) {
    if (
      yong.title.includes(q) ||
      yong.text.includes(q) ||
      yong.plainGuide.includes(q)
    ) {
      hits.push({
        id: `iching-${yong.title}`,
        source: "《周易》六爻全變特例",
        title: `${yong.title}・${yong.text}`,
        subtitle: yong.xiaoXiang,
        snippet: yong.plainGuide,
        targetTab: "iching",
      });
    }
  }

  for (const wy of Object.values(WENYAN_QIAN_KUN_DB)) {
    for (let i = 0; i < wy.paragraphs.length; i++) {
      const p = wy.paragraphs[i];
      if (p.includes(q) || q.includes("文言")) {
        hits.push({
          id: `iching-wenyan-${wy.kingWen}-${i}`,
          source: `《周易・十翼》${wy.title}`,
          title: `${wy.hexName}・${wy.title}`,
          subtitle: p.slice(0, 64),
          snippet: p,
          targetTab: "iching",
        });
      }
    }
  }

  for (const tw of ICHING_TEN_WINGS_DB) {
    for (const ch of tw.chapters) {
      for (let i = 0; i < ch.paragraphs.length; i++) {
        const p = ch.paragraphs[i];
        if (p.includes(q) || tw.title.includes(q) || q.includes("十翼")) {
          hits.push({
            id: `iching-tw-${tw.slug}-${ch.chapterTitle}-${i}`,
            source: `《周易・十翼》${tw.title}`,
            title: `${tw.title} · ${ch.chapterTitle}`,
            subtitle: p.slice(0, 64),
            snippet: p,
            targetTab: "iching",
          });
        }
      }
    }
  }

  for (const zp of ZIPING_ZHENQUAN_18_PATTERNS) {
    if (
      zp.ruleId.toLowerCase().includes(q) ||
      zp.patternName.toLowerCase().includes(q) ||
      zp.chapter.toLowerCase().includes(q) ||
      zp.classicalQuote.includes(q) ||
      zp.modernGuidance.includes(q) ||
      q.includes("子平真詮")
    ) {
      hits.push({
        id: `zpzq-${zp.ruleId}`,
        source: `《子平真詮》${zp.ruleId}`,
        title: `${zp.patternName} · ${zp.chapter}`,
        subtitle: zp.classicalQuote,
        snippet: `${zp.rescueMechanism} ${zp.modernGuidance}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const sf of SHENFENG_BINGYAO_10_SYNDROMES) {
    if (
      sf.ruleId.toLowerCase().includes(q) ||
      sf.syndromeName.toLowerCase().includes(q) ||
      sf.classicalQuote.includes(q) ||
      sf.remedyPrescription.includes(q) ||
      q.includes("神峰通考") ||
      q.includes("病藥")
    ) {
      hits.push({
        id: `sftk-${sf.ruleId}`,
        source: `《神峰通考》${sf.ruleId}`,
        title: sf.syndromeName,
        subtitle: sf.classicalQuote,
        snippet: `${sf.remedyPrescription} ${sf.actionGuardrail}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const row of SHENFENG_BINGYAO_DEEP_DB) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("神峰通考") ||
      q.includes("病藥") ||
      q.includes("蓋頭") ||
      q.includes("動靜說")
    ) {
      hits.push({
        id: `sfxd-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "jiazi",
      });
    }
  }

  for (const lot of HELLENISTIC_12_HERMETIC_LOTS) {
    if (
      lot.code.toLowerCase().includes(q) ||
      lot.nameZh.toLowerCase().includes(q) ||
      lot.nameEn.toLowerCase().includes(q) ||
      lot.greekName.toLowerCase().includes(q) ||
      lot.classicalTheme.includes(q) ||
      q.includes("赫密斯") ||
      q.includes("阿拉伯點")
    ) {
      hits.push({
        id: `hel-lot-${lot.code}`,
        source: `希臘化占星 · ${lot.sourceBook}`,
        title: `${lot.nameZh} (${lot.nameEn})`,
        subtitle: `晝：${lot.dayFormula} ｜ 夜：${lot.nightFormula}`,
        snippet: `${lot.classicalTheme} ${lot.modernGuidance}`,
        targetTab: "numhd",
      });
    }
  }

  for (const star of ROYAL_AND_CLASSICAL_FIXED_STARS) {
    if (
      star.code.toLowerCase().includes(q) ||
      star.nameZh.toLowerCase().includes(q) ||
      star.nameEn.toLowerCase().includes(q) ||
      star.gift.includes(q) ||
      q.includes("皇家恆星") ||
      q.includes("恆星")
    ) {
      hits.push({
        id: `hel-star-${star.code}`,
        source: `古典恆星 · ${star.sourceBook}`,
        title: `${star.nameZh} (${star.nameEn})`,
        subtitle: `${star.signLabel} · ${star.planetaryNature}`,
        snippet: `${star.gift} ${star.ethicalTest}`,
        targetTab: "numhd",
      });
    }
  }

  for (const ds of ZIWEI_DUAL_STAR_24_DB) {
    if (
      ds.ruleId.toLowerCase().includes(q) ||
      ds.pairKey.includes(q) ||
      ds.patternName.includes(q) ||
      ds.classicalQuote.includes(q) ||
      ds.chemistry.includes(q) ||
      q.includes("雙星") ||
      q.includes("諸星問答")
    ) {
      hits.push({
        id: `zwds-${ds.ruleId}`,
        source: `《紫微全書・諸星問答論》${ds.ruleId}`,
        title: `${ds.pairKey}（${ds.palaceBranches}宮）· ${ds.patternName}`,
        subtitle: ds.classicalQuote,
        snippet: `${ds.chemistry} ${ds.modernGuidance}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const vy of VEDIC_CLASSICAL_YOGAS_22_DB) {
    if (
      vy.ruleId.toLowerCase().includes(q) ||
      vy.nameZh.toLowerCase().includes(q) ||
      vy.nameEn.toLowerCase().includes(q) ||
      vy.classicalQuote.includes(q) ||
      vy.formationFormula.includes(q) ||
      q.includes("吠陀") ||
      q.includes("瑜伽格") ||
      q.includes("bphs")
    ) {
      hits.push({
        id: `jyoga-${vy.ruleId}`,
        source: `印度吠陀《BPHS》${vy.ruleId}`,
        title: `${vy.nameZh} · ${vy.category}`,
        subtitle: vy.formationFormula,
        snippet: `${vy.classicalQuote} ${vy.modernGuidance}`,
        targetTab: "cycles",
      });
    }
  }

  for (const zz of ZIWEI_SIXTY_STAR_SYSTEMS_DB) {
    if (
      zz.ruleId.toLowerCase().includes(q) ||
      zz.systemTitle.includes(q) ||
      zz.starAxis.includes(q) ||
      zz.classicalEssence.includes(q) ||
      q.includes("中州") ||
      q.includes("六十星系")
    ) {
      hits.push({
        id: `zz60-${zz.ruleId}`,
        source: `《中州派六十星系》${zz.ruleId}`,
        title: zz.systemTitle,
        subtitle: `喜：${zz.favoredStars}`,
        snippet: `${zz.classicalEssence} ${zz.modernAction}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const mp of MANGPAI_FIVE_ZUOGONG_DB) {
    if (mp.ruleId.toLowerCase().includes(q) || mp.modeName.includes(q) || mp.mechanismLabel.includes(q) || q.includes("盲派") || q.includes("做功")) {
      hits.push({
        id: `mpzg-${mp.ruleId}`,
        source: `盲派做功法 ${mp.ruleId}`,
        title: mp.modeName,
        subtitle: `${mp.mechanismLabel} · ${mp.efficiencyTier}`,
        snippet: `${mp.classicalPrinciple} ${mp.wealthCareerPath}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const yh of YUANHAI_QIANLI_12_VERSES) {
    if (yh.ruleId.toLowerCase().includes(q) || yh.title.includes(q) || yh.originalQuote.includes(q) || q.includes("淵海子平") || q.includes("千里命稿")) {
      hits.push({
        id: `yhzp-${yh.ruleId}`,
        source: `${yh.sourceBook} ${yh.ruleId}`,
        title: yh.title,
        subtitle: yh.originalQuote,
        snippet: `${yh.modernTranslation} ${yh.actionTip}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const d of DOROTHEUS_TRIPLICITY_4_DB) {
    if (d.ruleId.toLowerCase().includes(q) || d.element.includes(q) || q.includes("三分性") || q.includes("占星五書")) {
      hits.push({
        id: `doro-${d.ruleId}`,
        source: `Dorotheus《占星五書》${d.ruleId}`,
        title: `${d.element}三分性三時期主星`,
        subtitle: `晝：${d.dayRulers.join("→")} ｜ 夜：${d.nightRulers.join("→")}`,
        snippet: d.classicalMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const li of LILLY_HOUSE_RULER_12_DB) {
    if (li.ruleId.toLowerCase().includes(q) || li.title.includes(q) || li.classicalVerdict.includes(q) || q.includes("飛宮") || q.includes("lilly")) {
      hits.push({
        id: `lilly-${li.ruleId}`,
        source: `William Lilly《Christian Astrology》${li.ruleId}`,
        title: li.title,
        subtitle: li.classicalVerdict,
        snippet: li.modernGuidance,
        targetTab: "numhd",
      });
    }
  }

  for (const bn of BONATTI_6_CONSIDERATIONS_DB) {
    if (bn.ruleId.toLowerCase().includes(q) || bn.titleZh.includes(q) || bn.latinTitle.toLowerCase().includes(q) || q.includes("bonatti")) {
      hits.push({
        id: `bonatti-${bn.ruleId}`,
        source: `Guido Bonatti《Liber Astronomiae》${bn.ruleId}`,
        title: `${bn.titleZh} (${bn.latinTitle})`,
        subtitle: bn.principle,
        snippet: bn.modernApplication,
        targetTab: "numhd",
      });
    }
  }

  for (const jk of JAIMINI_7_KARAKA_ROLES_DB) {
    if (jk.ruleId.toLowerCase().includes(q) || jk.nameZh.toLowerCase().includes(q) || jk.code.toLowerCase() === q || q.includes("傑米尼") || q.includes("角色星") || q.includes("jaimini")) {
      hits.push({
        id: `jaimini-${jk.ruleId}`,
        source: `印度吠陀《Jaimini Sutras》${jk.ruleId}`,
        title: `${jk.code} · ${jk.nameZh}`,
        subtitle: jk.domain,
        snippet: jk.classicalEssence,
        targetTab: "cycles",
      });
    }
  }

  for (const ak of ATMAKARAKA_7_SOUL_LESSONS_DB) {
    if (ak.ruleId.toLowerCase().includes(q) || ak.archetypeTitle.includes(q) || ak.planetZh.includes(q) || q.includes("靈魂星") || q.includes("atmakaraka")) {
      hits.push({
        id: `ak-${ak.ruleId}`,
        source: `《Jaimini Sutras》靈魂核心星 ${ak.ruleId}`,
        title: `AK ${ak.planetZh} · ${ak.archetypeTitle}`,
        subtitle: ak.soulLesson,
        snippet: `${ak.careerSynergy} ${ak.modernPractice}`,
        targetTab: "cycles",
      });
    }
  }

  for (const h of HUANGJINCE_6_DOMAINS_DB) {
    if (h.ruleId.toLowerCase().includes(q) || h.domain.includes(q) || h.classicalVerse.includes(q) || q.includes("黃金策") || q.includes("卜筮正宗")) {
      hits.push({
        id: `hjc-${h.ruleId}`,
        source: `《卜筮正宗・黃金策》${h.ruleId}`,
        title: `分科占斷：${h.domain}`,
        subtitle: `用神：${h.yongShen}`,
        snippet: `${h.classicalVerse} ${h.modernGuidance}`,
        targetTab: "iching",
      });
    }
  }

  for (const yl of [...JIAOSHI_YILIN_16_IMAGES_DB, ...JIAOSHI_YILIN_CROSS_DB]) {
    if (yl.ruleId.toLowerCase().includes(q) || yl.title.includes(q) || yl.yilinVerse.includes(q) || yl.citation.includes(q) || q.includes("易林") || q.includes("焦氏")) {
      hits.push({
        id: `yilin-${yl.ruleId}`,
        source: yl.citation,
        title: yl.title,
        subtitle: yl.yilinVerse,
        snippet: `${yl.symbolicImage} ${yl.strategicTakeaway}`,
        targetTab: "iching",
      });
    }
  }

  for (const row of [...HUOZHULIN_CORE_DB, ...BUFA_XIANGKAO_CORE_DB, ...YIYIN_CORE_DB]) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `icdv-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const xj of XIEJI_12_JIANCHU_DB) {
    if (xj.ruleId.toLowerCase().includes(q) || xj.name.includes(q) || xj.classicalQuote.includes(q) || q.includes("協紀") || q.includes("建除")) {
      hits.push({
        id: `xieji-${xj.ruleId}`,
        source: `《協紀辨方書》${xj.ruleId}`,
        title: `建除十二神：${xj.name}（${xj.tier}）`,
        subtitle: `宜：${xj.auspiciousFor}`,
        snippet: `${xj.classicalQuote} ${xj.modernDailyTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const sy of YANGZHAI_SANYAO_8_DB) {
    if (sy.ruleId.toLowerCase().includes(q) || sy.comboName.includes(q) || sy.classicalVerdict.includes(q) || q.includes("陽宅三要") || q.includes("門主灶")) {
      hits.push({
        id: `sanyao-${sy.ruleId}`,
        source: `《陽宅三要》${sy.ruleId}`,
        title: `${sy.comboName}（${sy.starType}）`,
        subtitle: sy.classicalVerdict,
        snippet: sy.remedyOrLayoutTip,
        targetTab: "cycles",
      });
    }
  }

  for (const ql of QIANLI_10_TENGOD_CANONS) {
    if (ql.ruleId.toLowerCase().includes(q) || ql.tenGod.includes(q) || ql.classicalQuote.includes(q) || q.includes("千里命稿")) {
      hits.push({
        id: `ql-${ql.ruleId}`,
        source: `《千里命稿》${ql.ruleId}`,
        title: `十神實斷：${ql.tenGod}`,
        subtitle: ql.careerFit,
        snippet: `${ql.classicalQuote} ${ql.modernDecisionAdvice}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const zh of ZAOHUA_10_DAYMASTER_CANONS) {
    if (zh.ruleId.toLowerCase().includes(q) || zh.dayMaster.includes(q) || zh.classicalQuote.includes(q) || q.includes("造化元鑰")) {
      hits.push({
        id: `zh-${zh.ruleId}`,
        source: `《造化元鑰評註》${zh.ruleId}`,
        title: `${zh.dayMaster}日主調候樞紐`,
        subtitle: zh.coreNeed,
        snippet: `${zh.classicalQuote} ${zh.successKey}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const tw of TAIWEI_GUSUI_20_CANONS) {
    if (tw.ruleId.toLowerCase().includes(q) || tw.patternName.includes(q) || tw.classicalVerse.includes(q) || tw.triggerStars.some((s) => s.includes(q)) || q.includes("太微賦") || q.includes("骨髓賦")) {
      hits.push({
        id: `tw-${tw.ruleId}`,
        source: `${tw.sourceBook} ${tw.ruleId}`,
        title: `${tw.patternName}（${tw.polarity}）`,
        subtitle: tw.triggerStars.join("・"),
        snippet: `${tw.classicalVerse} ${tw.modernStrategy}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const row of TAIWEI_GUSUI_DEEP_CANONS) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("太微賦") ||
      q.includes("骨髓賦")
    ) {
      hits.push({
        id: `twx-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "ziwei",
      });
    }
  }

  for (const ag of AGRIPPA_PLANETARY_7_DB) {
    if (
      ag.ruleId.toLowerCase().includes(q) ||
      ag.planet.includes(q) ||
      ag.classicalNote.toLowerCase().includes(q) ||
      ag.plainMeaning.includes(q) ||
      ag.citation.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `agr-${ag.ruleId}`,
        source: ag.citation,
        title: `${ag.planet} · ${ag.elementHumour}`,
        subtitle: ag.classicalNote,
        snippet: ag.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const el of AGRIPPA_ELEMENTAL_4_DB) {
    if (
      el.ruleId.toLowerCase().includes(q) ||
      el.element.includes(q) ||
      el.plainMeaning.includes(q) ||
      el.citation.toLowerCase().includes(q) ||
      q.includes("四元素")
    ) {
      hits.push({
        id: `agel-${el.ruleId}`,
        source: el.citation,
        title: `${el.element} · ${el.qualities}`,
        subtitle: el.classicalNote,
        snippet: el.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const vb of VALENS_BONATTI_18_CANONS) {
    if (vb.ruleId.toLowerCase().includes(q) || vb.title.toLowerCase().includes(q) || vb.author.toLowerCase().includes(q) || vb.category.includes(q) || vb.classicalPrinciple.includes(q) || q.includes("瓦倫斯") || q.includes("波納蒂") || q.includes("四書")) {
      hits.push({
        id: `vb-${vb.ruleId}`,
        source: `${vb.author} ${vb.sourceWork} (${vb.ruleId})`,
        title: `${vb.category}：${vb.title}`,
        subtitle: vb.vernacularMeaning,
        snippet: `${vb.classicalPrinciple} ${vb.modernAction}`,
        targetTab: "numhd",
      });
    }
  }

  for (const tp of THOTH_POLLACK_22_MAJORS) {
    if (tp.ruleId.toLowerCase().includes(q) || tp.waiteNameZh.includes(q) || tp.thothTitle.toLowerCase().includes(q) || tp.pollackArc.includes(q) || q.includes("托特") || q.includes("七十八度")) {
      hits.push({
        id: `tp-${tp.ruleId}`,
        source: `《托特之書 × 七十八度智慧》${tp.ruleId}`,
        title: `${tp.waiteNameZh} · ${tp.thothTitle}`,
        subtitle: `${tp.hermeticAttribution} · ${tp.pollackArc}`,
        snippet: `${tp.thothEssence} ${tp.pollackWisdom}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const mh of MEIHUA_QIANZAODU_16_CANONS) {
    if (mh.ruleId.toLowerCase().includes(q) || mh.title.includes(q) || mh.classicalVerse.includes(q) || q.includes("梅花易數") || q.includes("乾鑿度")) {
      hits.push({
        id: `mh-${mh.ruleId}`,
        source: `${mh.sourceBook} ${mh.ruleId}`,
        title: `${mh.category}：${mh.title}`,
        subtitle: mh.vernacularMeaning,
        snippet: `${mh.classicalVerse} ${mh.modernGuidance}`,
        targetTab: "iching",
      });
    }
  }

  for (const row of MEIHUA_TIYONG_DEEP_CANONS) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("梅花易數") ||
      q.includes("體用") ||
      q.includes("外應")
    ) {
      hits.push({
        id: `mhx-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const lm of BAZI_LIANG_MANGPAI_MODERN_20_DB) {
    if (lm.title.includes(q) || lm.sourceBook.includes(q) || lm.corePrinciple.includes(q) || lm.keywords.some((k) => k.includes(q)) || q.includes("梁湘潤") || q.includes("開庫") || q.includes("賓主")) {
      hits.push({
        id: lm.id,
        source: lm.sourceBook,
        title: `${lm.category}：${lm.title}`,
        subtitle: lm.modernCareerAndWealth,
        snippet: `${lm.corePrinciple} ${lm.actionDirective}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const bz5 of BAZI_FIVE_SCHOOL_VERDICTS_15_DB) {
    if (bz5.theme.includes(q) || bz5.school.includes(q) || bz5.schoolVerdict.includes(q) || bz5.eraNote.includes(q) || bz5.keywords.some((k) => k.includes(q)) || q.includes("五派") || q.includes("時代語境")) {
      hits.push({
        id: bz5.id,
        source: `${bz5.school}・${bz5.sourceCanon}`,
        title: `八字${bz5.school}：${bz5.theme}`,
        subtitle: bz5.eraNote,
        snippet: `${bz5.schoolVerdict} ${bz5.actionTip}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const qt of ZIWEI_QINTIAN_ZIHUA_MODERN_20_DB) {
    if (qt.title.includes(q) || qt.sourceBook.includes(q) || qt.coreMechanism.includes(q) || qt.triggerTags.some((k) => k.includes(q)) || q.includes("欽天") || q.includes("來因宮") || q.includes("自化")) {
      hits.push({
        id: qt.id,
        source: qt.sourceBook,
        title: `${qt.category}：${qt.title}`,
        subtitle: qt.modernLifeManifestation,
        snippet: `${qt.coreMechanism} ${qt.practicalStrategy}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const zw4 of ZIWEI_FOUR_SCHOOL_COMPARE_12_DB) {
    if (zw4.topic.includes(q) || zw4.sanheView.includes(q) || zw4.feixingView.includes(q) || zw4.zhongzhouView.includes(q) || zw4.qintianView.includes(q) || zw4.differenceNote.includes(q) || q.includes("四派") || q.includes("三合") || q.includes("中州")) {
      hits.push({
        id: zw4.id,
        source: "紫微四派並列對照（三合×飛星×中州×欽天）",
        title: `紫微四派對照：${zw4.topic}`,
        subtitle: zw4.eraNote,
        snippet: `三合：${zw4.sanheView} 飛星：${zw4.feixingView} 中州：${zw4.zhongzhouView} 欽天：${zw4.qintianView} 差異：${zw4.differenceNote}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const ap of ASTRO_MODERN_PSYCH_TRANSIT_20_DB) {
    if (ap.title.toLowerCase().includes(q) || ap.sourceBook.toLowerCase().includes(q) || ap.psychMechanism.includes(q) || ap.matchKeys.some((k) => k.toLowerCase().includes(q)) || q.includes("心理占星") || q.includes("行運")) {
      hits.push({
        id: ap.id,
        source: ap.sourceBook,
        title: `${ap.category}：${ap.title}`,
        subtitle: ap.modernManifestation,
        snippet: `${ap.psychMechanism} ${ap.growthAction}`,
        targetTab: "numhd",
      });
    }
  }

  for (const a3 of ASTRO_THREE_LENSES_12_DB) {
    if (a3.topic.toLowerCase().includes(q) || a3.keywords.some((k) => k.toLowerCase().includes(q)) || a3.hellenisticClassical.includes(q) || a3.evolutionaryAstrology.includes(q) || q.includes("演化占星") || q.includes("三視角")) {
      hits.push({
        id: a3.id,
        source: "西洋占星三視角對照（古典×心理×演化）",
        title: `占星三視角：${a3.topic}`,
        subtitle: a3.eraNote,
        snippet: `古典：${a3.hellenisticClassical} 心理：${a3.modernPsychological} 演化：${a3.evolutionaryAstrology} ${a3.practicalIntegration}`,
        targetTab: "numhd",
      });
    }
  }

  for (const tdm of MARSEILLE_TAROT_22_MAJOR_DB) {
    if (tdm.zhTitle.includes(q) || tdm.frenchTitle.toLowerCase().includes(q) || tdm.coreReading.includes(q) || tdm.rwsContrastNote.includes(q) || q.includes("馬賽") || q.includes("marseille")) {
      hits.push({
        id: tdm.id,
        source: tdm.school,
        title: `馬賽塔羅 ${tdm.marseilleRoman} · ${tdm.zhTitle}（${tdm.frenchTitle}）`,
        subtitle: tdm.rwsContrastNote,
        snippet: `${tdm.gazeAndGeometry} ${tdm.coreReading} ${tdm.practicalCue}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const tgw of TAROT_MODERN_GREER_WEN_20_DB) {
    if (tgw.title.includes(q) || tgw.sourceBook.toLowerCase().includes(q) || tgw.analyticFramework.includes(q) || tgw.matchTokens.some((k) => k.includes(q)) || q.includes("現代塔羅") || q.includes("宮廷牌")) {
      hits.push({
        id: tgw.id,
        source: tgw.sourceBook,
        title: `${tgw.category}：${tgw.title}`,
        subtitle: tgw.modernDecisionCue,
        snippet: `${tgw.analyticFramework} ${tgw.actionPrompt}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const hdg of HD_GENEKEYS_MODERN_18_DB) {
    if (hdg.title.includes(q) || hdg.sourceBook.toLowerCase().includes(q) || hdg.conditioningTrap.includes(q) || hdg.matchKeys.some((k) => k.toLowerCase().includes(q)) || q.includes("區分的科學") || q.includes("黃金路徑")) {
      hits.push({
        id: hdg.id,
        source: hdg.sourceBook,
        title: `${hdg.category}：${hdg.title}`,
        subtitle: hdg.authenticWisdom,
        snippet: `${hdg.conditioningTrap} ${hdg.dailyPractice}`,
        targetTab: "numhd",
      });
    }
  }

  for (const ftv of FENGSHUI_TAKASHIMA_VEDIC_MODERN_18_DB) {
    if (ftv.title.includes(q) || ftv.sourceBook.toLowerCase().includes(q) || ftv.corePrinciple.includes(q) || ftv.matchKeys.some((k) => k.toLowerCase().includes(q)) || q.includes("沈氏") || q.includes("高島") || q.includes("生命之光")) {
      hits.push({
        id: ftv.id,
        source: ftv.sourceBook,
        title: `${ftv.domain}：${ftv.title}`,
        subtitle: ftv.modernApplication,
        snippet: `${ftv.corePrinciple} ${ftv.practicalStep}`,
        targetTab: ftv.domain === "高島商戰易斷" ? "iching" : ftv.domain === "白話吠陀大運" ? "numhd" : "iching",
      });
    }
  }

  for (const lj of BAZI_LANJIANG_YUZHAO_24_DB) {
    if (
      lj.ruleId.toLowerCase().includes(q) ||
      lj.title.includes(q) ||
      lj.sourceBook.includes(q) ||
      lj.originalVerse.includes(q) ||
      lj.keywords.some((k) => k.includes(q)) ||
      q.includes("攔江網") ||
      q.includes("玉照定真經")
    ) {
      hits.push({
        id: `lj-${lj.ruleId}`,
        source: `${lj.sourceBook} ${lj.ruleId}`,
        title: `${lj.title}（${lj.precedenceTier}）`,
        subtitle: lj.originalVerse,
        snippet: `${lj.plainReadings[0]} 轉圜：${lj.mitigationCondition}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const row of YUZHAO_DINGZHEN_DEEP_DB) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("玉照定真經")
    ) {
      hits.push({
        id: `yzx-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "jiazi",
      });
    }
  }

  for (const pat of ZIWEI_83_PATTERNS_DB) {
    if (
      pat.name.includes(q) ||
      pat.category.includes(q) ||
      pat.verse.includes(q) ||
      pat.formingSummary.includes(q) ||
      pat.remedyGuidance.includes(q)
    ) {
      hits.push({
        id: `zw-pat83-${pat.id}`,
        source: `${pat.source} ${pat.id}`,
        title: `紫微古典格局・${pat.name}（${pat.grade}）`,
        subtitle: pat.verse,
        snippet: `${pat.formingSummary} 救應：${pat.remedyGuidance}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const m of Object.values(TWENTY_EIGHT_MANSIONS_DB)) {
    if (m.fullName.includes(q) || m.group.includes(q) || m.meaning.includes(q) || m.classicalQuote.includes(q) || m.citation.includes(q) || q.includes("二十八宿")) {
      hits.push({
        id: `almanac-mansion-${m.name}`,
        source: m.citation,
        title: `二十八宿・${m.fullName}（${m.auspice}）`,
        subtitle: m.classicalQuote,
        snippet: `${m.meaning} ${m.modernTip}`,
        targetTab: "glossary",
      });
    }
  }

  for (const jc of ALMANAC_JIANCHU_12_DB) {
    if (jc.ruleId.toLowerCase().includes(q) || jc.name.includes(q) || jc.classicalQuote.includes(q) || q.includes("建除") || q.includes("協紀")) {
      hits.push({
        id: `aljc-${jc.ruleId}`,
        source: jc.citation,
        title: `建除十二神・${jc.name}`,
        subtitle: jc.classicalQuote,
        snippet: jc.plainInterpretation,
        targetTab: "cycles",
      });
    }
  }

  for (const row of FENGSHUI_CLASSICAL_CANON_DB) {
    if (
      row.ruleId.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q)
    ) {
      hits.push({
        id: `fscl-${row.ruleId}`,
        source: row.citation,
        title: row.title,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "cycles",
      });
    }
  }

  for (const dm of Object.values(SIX_DOMAIN_CANON_DB)) {
    if (
      dm.title.includes(q) ||
      dm.palaceName.includes(q) ||
      dm.axisName.includes(q) ||
      dm.classicalSource.includes(q) ||
      dm.verse.includes(q) ||
      dm.heartMethod.includes(q)
    ) {
      hits.push({
        id: `zw-six-domain-${dm.domainKey}`,
        source: dm.classicalSource,
        title: `紫微六大人生專論・${dm.title}（${dm.axisName}）`,
        subtitle: dm.verse,
        snippet: dm.heartMethod,
        targetTab: "ziwei",
      });
    }
  }

  for (const pc of Object.values(ZIWEI_TWELVE_PALACE_CANONS)) {
    if (
      pc.palaceName.includes(q) ||
      pc.classicalSource.includes(q) ||
      pc.classicalVerse.includes(q) ||
      pc.palacePrinciple.includes(q)
    ) {
      hits.push({
        id: `zw-palace-${pc.palaceName}`,
        source: pc.classicalSource,
        title: `紫微十二宮心法・${pc.palaceName}`,
        subtitle: pc.classicalVerse,
        snippet: pc.palacePrinciple,
        targetTab: "ziwei",
      });
    }
  }

  for (const sb of Object.values(ZIWEI_STAR_CLASSICAL_BASIS_DB)) {
    if (
      sb.starName.includes(q) ||
      sb.classicalSource.includes(q) ||
      sb.classicalVerse.includes(q)
    ) {
      hits.push({
        id: `zw-star-basis-${sb.starName}`,
        source: sb.classicalSource,
        title: `十四主星原典・${sb.starName}`,
        subtitle: sb.classicalVerse,
        snippet: `${sb.brightNote} ${sb.dimNote}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const dz of ZIWEI_DOUSHU_GUJI_20_DB) {
    if (
      dz.ruleId.toLowerCase().includes(q) ||
      dz.title.includes(q) ||
      dz.sourceBook.includes(q) ||
      dz.originalVerse.includes(q) ||
      dz.starTags.some((k) => k.includes(q)) ||
      q.includes("斗數準繩") ||
      q.includes("斗數發微論")
    ) {
      hits.push({
        id: `dz-${dz.ruleId}`,
        source: `${dz.sourceBook} ${dz.ruleId}`,
        title: `${dz.title}（${dz.precedenceTier}）`,
        subtitle: dz.originalVerse,
        snippet: `${dz.plainReadings[0]} 轉圜：${dz.mitigationCondition}`,
        targetTab: "ziwei",
      });
    }
  }

  for (const fm of ASTRO_FIRMICUS_MANILIUS_18_DB) {
    if (
      fm.ruleId.toLowerCase().includes(q) ||
      fm.title.toLowerCase().includes(q) ||
      fm.sourceBook.toLowerCase().includes(q) ||
      fm.originalPrinciple.toLowerCase().includes(q) ||
      fm.matchKeys.some((k) => k.toLowerCase().includes(q)) ||
      q.includes("mathesis") ||
      q.includes("tetrabiblos") ||
      q.includes("christian astrology") ||
      q.includes("數學八書") ||
      q.includes("四書")
    ) {
      hits.push({
        id: `fm-${fm.ruleId}`,
        source: `${fm.sourceBook} ${fm.ruleId}`,
        title: `${fm.title}（${fm.precedenceTier}）`,
        subtitle: fm.originalPrinciple,
        snippet: `${fm.plainReadings[0]} 轉圜：${fm.mitigationCondition}`,
        targetTab: "numhd",
      });
    }
  }

  for (const bq of BAZI_TEMPORAL_HARD_RULES) {
    if (
      bq.ruleId.toLowerCase().includes(q) ||
      bq.title.includes(q) ||
      bq.classicBasis.includes(q) ||
      bq.arbitrationRule.includes(q) ||
      q.includes("baziqa") ||
      q.includes("時序硬規則") ||
      q.includes("歲運並臨") ||
      q.includes("真太陽時")
    ) {
      hits.push({
        id: `bq-${bq.ruleId}`,
        source: `BaziQA v2.3.0 ${bq.ruleId} · ${bq.category}`,
        title: bq.title,
        subtitle: bq.classicBasis,
        snippet: `${bq.arbitrationRule} 反事實檢核：${bq.counterfactualCheck}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const dig of CLASSICAL_DIGNITY_CANON_DB) {
    if (dig.ruleId.toLowerCase().includes(q) || dig.status.includes(q) || dig.plainMeaning.includes(q) || q.includes("入廟") || q.includes("尊貴")) {
      hits.push({
        id: `dig-${dig.ruleId}`,
        source: dig.sourceBook,
        title: dig.status,
        subtitle: dig.originalPrinciple,
        snippet: dig.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const sect of SECT_CANON_DB) {
    if (sect.ruleId.toLowerCase().includes(q) || sect.plainMeaning.includes(q) || q.includes("晝夜") || q.includes("互容") || q.includes("接納")) {
      hits.push({
        id: `sect-${sect.ruleId}`,
        source: sect.sourceBook,
        title: sect.ruleId,
        subtitle: sect.originalPrinciple,
        snippet: sect.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const pt of PTOLEMY_ASHMAND_CONDITION_DB) {
    if (pt.ruleId.toLowerCase().includes(q) || pt.title.includes(q) || pt.plainMeaning.includes(q) || q.includes("四書") || q.includes("tetrabiblos") || q.includes("托勒密")) {
      hits.push({
        id: `ptol-${pt.ruleId}`,
        source: pt.sourceBook,
        title: pt.title,
        subtitle: pt.originalPrinciple,
        snippet: pt.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const lc of LILLY_CONDITION_DB) {
    if (lc.ruleId.toLowerCase().includes(q) || lc.title.includes(q) || lc.plainMeaning.includes(q) || q.includes("燃燒") || q.includes("cazimi")) {
      hits.push({
        id: `lilly-ca-${lc.ruleId}`,
        source: lc.sourceBook,
        title: lc.title,
        subtitle: lc.originalPrinciple,
        snippet: lc.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const jk of JAIMINI_KARAKA_PLANET_READINGS_DB) {
    if (jk.readingId.toLowerCase().includes(q) || jk.reading.includes(q) || q.includes("角色星") || q.includes("傑米尼")) {
      hits.push({
        id: `jkr-${jk.readingId}`,
        source: jk.citation,
        title: `${jk.roleCode} × ${jk.planetKey}`,
        subtitle: jk.citation,
        snippet: jk.reading,
        targetTab: "cycles",
      });
    }
  }

  for (const poem of BINDRUNE_RUNE_POEM_24) {
    if (poem.id.includes(q) || poem.nameZh.includes(q) || poem.runePoem.includes(q) || q.includes("盧恩詩") || q.includes("bindrune")) {
      hits.push({
        id: `brpoem-${poem.id}`,
        source: poem.runePoemSource,
        title: `${poem.glyph} ${poem.nameZh}`,
        subtitle: poem.runePoemSource,
        snippet: `${poem.runePoem} ${poem.bindruneCounsel}`,
        targetTab: "runes24",
      });
    }
  }

  for (const row of SEPHIROTH_YETZIRAH_AGRIPPA_DB) {
    if (
      row.sephirahId.toLowerCase().includes(q) ||
      row.yetzirahNote.includes(q) ||
      row.agrippaPlanet.includes(q) ||
      row.agrippaNote.includes(q) ||
      row.citation.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `kab-sef-${row.sephirahId}`,
        source: row.citation,
        title: `${row.sephirahId} · ${row.agrippaPlanet}`,
        subtitle: row.yetzirahNote,
        snippet: row.agrippaNote,
        targetTab: "numhd",
      });
    }
  }

  for (const row of SEFER_YETZIRAH_SEPHIROTH_10_DB) {
    if (
      row.name.includes(q) ||
      row.classicalLine.toLowerCase().includes(q) ||
      row.plainMeaning.includes(q) ||
      row.citation.toLowerCase().includes(q)
    ) {
      hits.push({
        id: `sy-sef-${row.number}`,
        source: row.citation,
        title: row.name,
        subtitle: row.classicalLine,
        snippet: row.plainMeaning,
        targetTab: "numhd",
      });
    }
  }

  for (const letter of SEFER_YETZIRAH_22_PATHS) {
    if (letter.letterName.toLowerCase().includes(q) || letter.plainMeaning.includes(q) || q.includes("yetzirah") || q.includes("字母") || q.includes("創造之書")) {
      hits.push({
        id: `yz-${letter.pathNumber}`,
        source: letter.citation,
        title: `第 ${letter.pathNumber} 徑 · ${letter.hebrewLetter} ${letter.letterName}`,
        subtitle: `${letter.letterClass} · ${letter.correspondence}`,
        snippet: letter.plainMeaning,
        targetTab: "tarot78",
      });
    }
  }

  for (const tr of ICHING_TRANSFORM_READINGS_DB) {
    if (tr.name.includes(q) || tr.nuclearMeaning.includes(q) || tr.oppositeMeaning.includes(q) || tr.invertedMeaning.includes(q) || q.includes("互卦") || q.includes("錯卦") || q.includes("綜卦")) {
      hits.push({
        id: `ict-${tr.kingWen}`,
        source: `《周易》錯綜互卦 · 第 ${tr.kingWen} 卦`,
        title: `${tr.name} · 互${tr.nuclearName}／錯${tr.oppositeName}／綜${tr.invertedName}`,
        subtitle: tr.nuclearMeaning,
        snippet: `${tr.oppositeAdvice} ${tr.invertedAdvice}`,
        targetTab: "iching",
      });
    }
  }

  for (const [cardId, yn] of Object.entries(TAROT_78_YES_NO_TIMING)) {
    if (cardId.includes(q) || yn.timing.includes(q) || yn.waiteMotif.includes(q) || yn.timingNuance.includes(q) || q.includes("塔羅時機") || q.includes("是非題")) {
      hits.push({
        id: `yn-${cardId}`,
        source: "偉特塔羅時機與是非",
        title: `${cardId} · ${yn.timing}`,
        subtitle: yn.waiteMotif,
        snippet: `${yn.timingNuance} ${yn.uprightCounsel}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const row of SHUOWEN_KANGXI_RADICAL_ETYMOLOGY_DB) {
    if (
      row.radical.includes(q) ||
      row.citationShuowen.includes(q) ||
      row.citationKangxi.includes(q) ||
      row.shuowenGloss.includes(q) ||
      row.kangxiGloss.includes(q) ||
      row.namingHint.includes(q) ||
      q.includes("說文") ||
      q.includes("康熙字典") ||
      q.includes("字源")
    ) {
      hits.push({
        id: `kxsw-${row.radical}`,
        source: `${row.citationShuowen} × ${row.citationKangxi}`,
        title: `部首「${row.radical}」字源`,
        subtitle: row.shuowenGloss,
        snippet: `${row.kangxiGloss} ${row.namingHint}`,
        targetTab: "glossary",
      });
    }
  }

  for (const row of TIANYUJING_HANLONG_12_DB) {
    if (
      row.title.includes(q) ||
      row.book.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      row.modernSpaceTip.includes(q) ||
      q.includes("天玉經") ||
      q.includes("撼龍經") ||
      q.includes("楊筠松") ||
      q.includes("三卦")
    ) {
      hits.push({
        id: `tyhl-${row.ruleId}`,
        source: row.citation,
        title: `${row.book} · ${row.title}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.modernSpaceTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of JINGSHI_YIZHUAN_12_DB) {
    if (
      row.title.includes(q) ||
      row.citation.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("京氏易傳") ||
      q.includes("京房") ||
      q.includes("飛伏") ||
      q.includes("游魂") ||
      q.includes("歸魂")
    ) {
      hits.push({
        id: `jsyz-${row.ruleId}`,
        source: row.citation,
        title: `京氏易傳 · ${row.title}`,
        subtitle: row.classicalQuote,
        snippet: row.plainInterpretation,
        targetTab: "iching",
      });
    }
  }

  for (const row of FLATLIB_TRADITIONAL_TECHNIQUES_12_DB) {
    if (
      row.title.toLowerCase().includes(q) ||
      row.category.includes(q) ||
      row.plainMeaning.toLowerCase().includes(q) ||
      row.practicalTip.includes(q) ||
      q.includes("喜樂宮") ||
      q.includes("映點") ||
      q.includes("antiscia") ||
      q.includes("cazimi") ||
      q.includes("almuten") ||
      q.includes("日心") ||
      q.includes("灼傷")
    ) {
      hits.push({
        id: `trad-${row.ruleId}`,
        source: row.sourceBook,
        title: `古典占星 · ${row.title}`,
        subtitle: row.category,
        snippet: `${row.plainMeaning} ${row.practicalTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of VEDIC_SHADBALA_ASHTAKAVARGA_12_DB) {
    if (
      row.title.toLowerCase().includes(q) ||
      row.category.toLowerCase().includes(q) ||
      row.plainMeaning.toLowerCase().includes(q) ||
      row.modernTip.includes(q) ||
      q.includes("shadbala") ||
      q.includes("ashtakavarga") ||
      q.includes("六力") ||
      q.includes("八分點數") ||
      q.includes("九分盤") ||
      q.includes("十分盤") ||
      q.includes("吠陀")
    ) {
      hits.push({
        id: `vdadv-${row.ruleId}`,
        source: row.citation,
        title: `吠陀占星 · ${row.title}`,
        subtitle: row.category,
        snippet: `${row.plainMeaning} ${row.modernTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of QIZHENG_ELEVEN_STARS_DB) {
    if (
      row.starName.includes(q) ||
      row.category.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      row.modernGuidance.includes(q) ||
      q.includes("七政") ||
      q.includes("四餘") ||
      q.includes("紫氣") ||
      q.includes("月孛") ||
      q.includes("羅睺") ||
      q.includes("計都")
    ) {
      hits.push({
        id: `qzstar-${row.ruleId}`,
        source: row.citation,
        title: `七政四餘 · ${row.starName}`,
        subtitle: `${row.category} · ${row.dignityPalaces}`,
        snippet: `${row.plainInterpretation} ${row.modernGuidance}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of QIZHENG_CANON_RULES_12_DB) {
    if (
      row.title.includes(q) ||
      row.axis.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("七政四餘") ||
      q.includes("恩用仇難") ||
      q.includes("命度") ||
      q.includes("洞微") ||
      q.includes("星學大成")
    ) {
      hits.push({
        id: `qzrule-${row.ruleId}`,
        source: row.citation,
        title: `七政四餘 · ${row.title}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.actionTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of YANGGONG_NINE_STAR_DRAGONS_DB) {
    if (
      row.starName.includes(q) ||
      row.landformShape.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      row.modernUrbanMapping.includes(q) ||
      q.includes("九星行龍") ||
      q.includes("撼龍經") ||
      q.includes("楊公")
    ) {
      hits.push({
        id: `ygd-${row.ruleId}`,
        source: row.citation,
        title: `楊公九星 · ${row.starName}`,
        subtitle: row.landformShape,
        snippet: `${row.plainInterpretation} ${row.spaceTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of YANGGONG_LANDFORM_RULES_12_DB) {
    if (
      row.title.includes(q) ||
      row.domain.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("疑龍經") ||
      q.includes("青囊奧語") ||
      q.includes("形巒") ||
      q.includes("水口") ||
      q.includes("明堂")
    ) {
      hits.push({
        id: `ygr-${row.ruleId}`,
        source: row.citation,
        title: `楊公風水 · ${row.title}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.actionTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of LIUYAO_YONGSHEN_15_DB) {
    if (
      row.relative.includes(q) ||
      row.domain.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("六爻") ||
      q.includes("用神") ||
      q.includes("六親") ||
      q.includes("卜筮正宗")
    ) {
      hits.push({
        id: `lyy-${row.ruleId}`,
        source: row.citation,
        title: `納甲六爻 · ${row.relative}（${row.domain}）`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.readCheckpoints}`,
        targetTab: "iching",
      });
    }
  }

  for (const row of LIUYAO_SIX_SPIRITS_12_DB) {
    if (
      row.spirit.includes(q) ||
      row.relative.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("六神") ||
      q.includes("青龍") ||
      q.includes("朱雀") ||
      q.includes("勾陳") ||
      q.includes("螣蛇") ||
      q.includes("白虎") ||
      q.includes("玄武")
    ) {
      hits.push({
        id: `lys-${row.ruleId}`,
        source: row.citation,
        title: `六爻六神 · ${row.spirit}臨${row.relative}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.actionTip}`,
        targetTab: "iching",
      });
    }
  }

  for (const row of LIUYAO_IRON_RULES_12_DB) {
    if (
      row.title.includes(q) ||
      row.category.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("旬空") ||
      q.includes("月破") ||
      q.includes("暗動") ||
      q.includes("進神") ||
      q.includes("退神") ||
      q.includes("反吟") ||
      q.includes("伏吟")
    ) {
      hits.push({
        id: `lyr-${row.ruleId}`,
        source: row.citation,
        title: `六爻心法 · ${row.title}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.actionTip}`,
        targetTab: "iching",
      });
    }
  }

  for (const row of LIUYAO_EVERYDAY_CASES_12_DB) {
    if (
      row.topic.includes(q) ||
      row.yongShen.includes(q) ||
      row.everydayMetaphor.includes(q) ||
      row.plainVerdict.includes(q) ||
      q.includes("六爻") ||
      q.includes("問事") ||
      q.includes("案例") ||
      q.includes("實戰")
    ) {
      hits.push({
        id: `lyc-${row.ruleId}`,
        source: row.citation,
        title: `六爻日常 · ${row.topic}（用神：${row.yongShen}）`,
        subtitle: row.everydayMetaphor,
        snippet: `${row.plainVerdict} ${row.checkpoint}`,
        targetTab: "iching",
      });
    }
  }

  for (const row of VEDIC_DIVISIONAL_CHARTS_12_DB) {
    if (
      row.vargaCode.toLowerCase().includes(q) ||
      row.sanskritName.toLowerCase().includes(q) ||
      row.zhName.includes(q) ||
      row.lifeDomain.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("分盤") ||
      q.includes("varga") ||
      q.includes("navamsha") ||
      q.includes("dasamsha")
    ) {
      hits.push({
        id: `vdv-${row.ruleId}`,
        source: row.citation,
        title: `吠陀分盤 · ${row.vargaCode} ${row.zhName}`,
        subtitle: `${row.sanskritName} · ${row.lifeDomain}`,
        snippet: `${row.plainInterpretation} ${row.modernApplication}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of VEDIC_BHAVA_STRENGTH_12_DB) {
    if (
      row.sanskritName.toLowerCase().includes(q) ||
      row.zhName.includes(q) ||
      row.houseClass.toLowerCase().includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("bhava") ||
      q.includes("角宮") ||
      q.includes("三方宮") ||
      q.includes("成長宮")
    ) {
      hits.push({
        id: `vdb-${row.ruleId}`,
        source: row.citation,
        title: `吠陀十二宮 · ${row.zhName}`,
        subtitle: `${row.houseClass}（Ashtakavarga 基準 ${row.ashtakavargaThreshold} 分）`,
        snippet: `${row.plainInterpretation} ${row.actionTip}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of TAROT_COURT_ARCHETYPES_16_DB) {
    if (
      row.zhName.includes(q) ||
      row.enName.toLowerCase().includes(q) ||
      row.doubleElement.toLowerCase().includes(q) ||
      row.archetypeTitle.includes(q) ||
      row.everydayMetaphor.includes(q) ||
      row.coreTrait.includes(q) ||
      row.shadowLoop.includes(q) ||
      q.includes("宮廷牌") ||
      q.includes("侍者") ||
      q.includes("騎士") ||
      q.includes("皇后") ||
      q.includes("國王")
    ) {
      hits.push({
        id: `tcrt-${row.ruleId}`,
        source: row.citation,
        title: `塔羅宮廷 · ${row.zhName}（${row.archetypeTitle}）`,
        subtitle: `${row.enName} · ${row.doubleElement}`,
        snippet: `${row.everydayMetaphor} ${row.coreTrait} ${row.careerAndAction}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const row of TAROT_ELEMENTAL_DIGNITIES_12_DB) {
    if (
      row.pairLabel.includes(q) ||
      row.interaction.includes(q) ||
      row.classicalPrinciple.includes(q) ||
      row.plainReading.includes(q) ||
      q.includes("元素尊貴") ||
      q.includes("元素交互")
    ) {
      hits.push({
        id: `tdig-${row.ruleId}`,
        source: row.citation,
        title: `塔羅元素尊貴 · ${row.pairLabel}`,
        subtitle: `${row.interaction} · ${row.classicalPrinciple}`,
        snippet: `${row.plainReading} ${row.spreadTip}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const row of TAROT_PAIR_CHEMISTRY_12_DB) {
    if (
      row.pairTitle.includes(q) ||
      row.cardsInvolved.includes(q) ||
      row.everydayMetaphor.includes(q) ||
      row.plainReading.includes(q) ||
      q.includes("雙牌") ||
      q.includes("牌組互動") ||
      q.includes("塔羅互動")
    ) {
      hits.push({
        id: `tpair-${row.ruleId}`,
        source: row.citation,
        title: `塔羅雙牌互動 · ${row.pairTitle}（${row.cardsInvolved}）`,
        subtitle: row.everydayMetaphor,
        snippet: `${row.plainReading} ${row.actionCue}`,
        targetTab: "tarot78",
      });
    }
  }

  for (const row of BAZI_TEN_ORTHODOX_PATTERNS_DB) {
    if (
      row.patternName.includes(q) ||
      row.tenGod.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.successCondition.includes(q) ||
      row.rescueXiangShen.includes(q) ||
      q.includes("正格") ||
      q.includes("相神") ||
      q.includes("救應") ||
      q.includes("子平真詮")
    ) {
      hits.push({
        id: `bgo-${row.ruleId}`,
        source: row.citation,
        title: `子平十正格 · ${row.patternName}`,
        subtitle: `成格：${row.successCondition}`,
        snippet: `救應：${row.rescueXiangShen} 現代對應：${row.modernCareerArchetype}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const row of BAZI_SPECIAL_PATTERNS_10_DB) {
    if (
      row.patternName.includes(q) ||
      row.category.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("專旺") ||
      q.includes("從格") ||
      q.includes("曲直") ||
      q.includes("炎上") ||
      q.includes("稼穡") ||
      q.includes("從革") ||
      q.includes("潤下") ||
      q.includes("通關")
    ) {
      hits.push({
        id: `bgs-${row.ruleId}`,
        source: row.citation,
        title: `八字變格與通關 · ${row.patternName}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} 順勢：${row.favorableFlow}`,
        targetTab: "jiazi",
      });
    }
  }

  for (const row of RAMAK_LETTER_OPERATIONS_8_DB) {
    if (
      row.term.toLowerCase().includes(q) ||
      row.zhTitle.includes(q) ||
      row.hebrew.includes(q) ||
      row.plainExplanation.includes(q) ||
      q.includes("石榴園") ||
      q.includes("拉馬克") ||
      q.includes("albam") ||
      q.includes("atbash") ||
      q.includes("tzeruf") ||
      q.includes("notarikon") ||
      q.includes("pardes") ||
      q.includes("卡巴拉")
    ) {
      hits.push({
        id: `kbm-${row.ruleId}`,
        source: row.citation,
        title: `卡巴拉字法 · ${row.zhTitle}（${row.term}）`,
        subtitle: `${row.hebrew} · ${row.classicalExample}`,
        snippet: `${row.plainExplanation} ${row.modernUse}`,
        targetTab: "glossary",
      });
    }
  }

  for (const row of QLIPHOTH_SHADOW_10_DB) {
    if (
      row.sephirahZh.includes(q) ||
      row.qliphahName.toLowerCase().includes(q) ||
      row.qliphahZh.includes(q) ||
      row.shadowPattern.includes(q) ||
      q.includes("qliphoth") ||
      q.includes("陰影殼") ||
      q.includes("殼層") ||
      q.includes("卡巴拉")
    ) {
      hits.push({
        id: `kbq-${row.ruleId}`,
        source: row.citation,
        title: `卡巴拉陰影覺察 · ${row.sephirahZh} × ${row.qliphahZh}`,
        subtitle: `${row.qliphahName} · ${row.shadowPattern}`,
        snippet: `日常觸發：${row.dailyTrigger} 修復練習：${row.tikkunGrounding}`,
        targetTab: "glossary",
      });
    }
  }

  for (const row of ZOHAR_BAHIR_CANON_12_DB) {
    if (
      row.book.toLowerCase().includes(q) ||
      row.title.includes(q) ||
      row.classicalQuote.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("光輝之書") ||
      q.includes("zohar") ||
      q.includes("光明之書") ||
      q.includes("bahir") ||
      q.includes("生命之樹") ||
      q.includes("卡巴拉")
    ) {
      hits.push({
        id: `kbz-${row.ruleId}`,
        source: row.citation,
        title: `${row.book} · ${row.title}`,
        subtitle: row.classicalQuote,
        snippet: `${row.plainInterpretation} ${row.modernPractice}`,
        targetTab: "glossary",
      });
    }
  }

  for (const row of VEDIC_TARABALA_9_DB) {
    if (
      row.sanskrit.toLowerCase().includes(q) ||
      row.zhName.includes(q) ||
      row.plainMeaning.includes(q) ||
      row.bestFor.includes(q) ||
      q.includes("tarabala") ||
      q.includes("九星宿") ||
      q.includes("擇時") ||
      q.includes("吠陀")
    ) {
      hits.push({
        id: `vtt-${row.ruleId}`,
        source: row.citation,
        title: `吠陀九宿擇時 · 第 ${row.taraNumber} 宿 ${row.zhName}`,
        subtitle: `${row.sanskrit} · ${row.rhythmTier}（${row.score} 分）`,
        snippet: `${row.plainMeaning} 宜：${row.bestFor}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of VEDIC_CHANDRABALA_12_DB) {
    if (
      row.plainMeaning.includes(q) ||
      row.actionTip.includes(q) ||
      q.includes("chandrabala") ||
      q.includes("月宮") ||
      q.includes("chandrashtama")
    ) {
      hits.push({
        id: `vtc-${row.ruleId}`,
        source: row.citation,
        title: `吠陀月位 · 第 ${row.houseFromNatalMoon} 月宮（${row.rhythmTier}）`,
        subtitle: row.plainMeaning,
        snippet: row.actionTip,
        targetTab: "cycles",
      });
    }
  }

  for (const row of VEDIC_PANCHANG_HORA_7_DB) {
    if (
      row.zhName.includes(q) ||
      row.sanskrit.toLowerCase().includes(q) ||
      row.bestActivities.includes(q) ||
      q.includes("hora") ||
      q.includes("行星值時")
    ) {
      hits.push({
        id: `vth-${row.ruleId}`,
        source: row.citation,
        title: `印度行星值時 · ${row.zhName}`,
        subtitle: row.bestActivities,
        snippet: row.pacingTip,
        targetTab: "cycles",
      });
    }
  }

  for (const row of ZODIACAL_RELEASING_12_SIGNS_DB) {
    if (
      row.signZh.includes(q) ||
      row.signEn.toLowerCase().includes(q) ||
      row.spiritChapterTheme.includes(q) ||
      row.fortuneChapterTheme.includes(q) ||
      q.includes("黃道解放") ||
      q.includes("zodiacal releasing") ||
      q.includes("valens")
    ) {
      hits.push({
        id: `zrs-${row.ruleId}`,
        source: row.citation,
        title: `希臘黃道解放運 · ${row.signZh}（${row.minorYears} 年章）`,
        subtitle: row.spiritChapterTheme,
        snippet: `${row.fortuneChapterTheme} ${row.actionGuidance}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of ZODIACAL_RELEASING_CONCEPTS_8_DB) {
    if (
      row.term.toLowerCase().includes(q) ||
      row.zhTitle.includes(q) ||
      row.plainInterpretation.includes(q) ||
      q.includes("解縛") ||
      q.includes("巔峰角宮") ||
      q.includes("精神點") ||
      q.includes("黃道解放")
    ) {
      hits.push({
        id: `zrc-${row.ruleId}`,
        source: row.citation,
        title: `希臘解放運心法 · ${row.zhTitle}`,
        subtitle: `${row.term} · ${row.classicalRule}`,
        snippet: `${row.plainInterpretation} ${row.modernUse}`,
        targetTab: "cycles",
      });
    }
  }

  for (const row of HD_TWELVE_PROFILES_DEEP_DB) {
    if (
      row.profileCode.includes(q) ||
      row.zhTitle.includes(q) ||
      row.workAndStartupEdge.includes(q) ||
      q.includes("人生角色") ||
      q.includes("人類圖")
    ) {
      hits.push({
        id: `hdp-${row.ruleId}`,
        source: "《人類圖全書・十二人生角色實戰》",
        title: `人類圖角色 · ${row.profileCode} ${row.zhTitle}`,
        subtitle: row.workAndStartupEdge,
        snippet: `${row.collaborationStyle} 提醒：${row.watchout}`,
        targetTab: "numhd",
      });
    }
  }

  for (const row of HD_CIRCUITRY_7_DB) {
    if (
      row.zhName.includes(q) ||
      row.groupZh.includes(q) ||
      row.coreTheme.includes(q) ||
      row.workValue.includes(q) ||
      q.includes("迴路") ||
      q.includes("家族迴路") ||
      q.includes("集體迴路") ||
      q.includes("個體迴路") ||
      q.includes("人類圖")
    ) {
      hits.push({
        id: `hdc-${row.ruleId}`,
        source: "《人類圖全書・七大能量迴路》",
        title: `人類圖迴路 · ${row.zhName}`,
        subtitle: `${row.groupZh} · ${row.coreTheme}`,
        snippet: `${row.workValue} 平衡：${row.balanceTip}`,
        targetTab: "numhd",
      });
    }
  }

  for (const row of HD_VARIABLES_CORE_8_DB) {
    if (
      row.arrow.includes(q) ||
      row.zhTitle.includes(q) ||
      row.plainMeaning.includes(q) ||
      q.includes("四箭頭") ||
      q.includes("phs") ||
      q.includes("變數")
    ) {
      hits.push({
        id: `hdv-${row.ruleId}`,
        source: "《人類圖全書・四箭頭生活變數》",
        title: `人類圖變數 · ${row.arrow}（${row.zhTitle}）`,
        subtitle: row.tonePair,
        snippet: `${row.plainMeaning} 日常：${row.dailyHabit}`,
        targetTab: "numhd",
      });
    }
  }

  const scoreHit = (h: UnifiedSearchHit): number => {
    const t = h.title.toLowerCase();
    if (t === q) return 3;
    if (t.startsWith(q)) return 2;
    if (t.includes(q)) return 1;
    if (h.source.toLowerCase().includes(q)) return 1;
    return 0;
  };
  return hits
    .map((hit, idx) => ({ hit, idx, score: scoreHit(hit) }))
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx))
    .slice(0, limit)
    .map((x) => x.hit);
}
