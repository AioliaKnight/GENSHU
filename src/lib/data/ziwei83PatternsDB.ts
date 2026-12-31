/**
 * Zi Wei Dou Shu 83 Classical Patterns & Break/Remedy Evaluator
 * (紫微斗數 83 條古典格局完整資料庫 × 成格／破格／救應實盤核驗引擎)
 *
 * Inspired by 《紫微斗數全書》《太微賦》《骨髓賦》《中州派講義》 & OpenFate 83-pattern standard.
 * Every pattern explicitly defines:
 * - Forming conditions (成格條件)
 * - Breaking malefics/SiHua (破格煞忌)
 * - Classical & modern remedy (救應解方)
 * - Deterministic live chart matcher (純格成局 / 帶煞有破 / 空劫折損 / 借星成格)
 */

import type { ZiWeiPalaceView, ZiWeiResult } from "../types";

export type PatternCategory =
  | "富貴帝王格"
  | "文武奇才格"
  | "商財聚庫格"
  | "殺破開創格"
  | "機月同梁格"
  | "險峻破局格";

export type PatternGrade = "上格" | "中上格" | "奇格" | "雙面格" | "險格";

export interface ZiWeiPattern83Rule {
  id: string; // P01..P83
  name: string;
  category: PatternCategory;
  grade: PatternGrade;
  source: string;
  verse: string;
  formingSummary: string;
  breakingFactors: string;
  remedyGuidance: string;
  // Deterministic matching rules
  mingStars?: string[]; // Native major stars present in Ming palace (all listed must exist)
  mingAnyOf?: string[]; // At least one native star (major/minor/adj) present in Ming palace
  mingBranches?: string[]; // Ming earthly branch filter
  requireEmptyMing?: boolean; // Ming palace must be empty (借星局，如明珠出海格)
  sanFangMustInclude?: string[]; // Stars required across Ming + SanFang SiZheng
  sanFangAnyOf?: string[]; // At least one star in SanFang
  oppStars?: string[]; // Opposite palace (遷移宮) native stars
  requireBright?: boolean;
  requireLuOrQuanOrKe?: boolean;
  requiredMutagensAll?: ("祿" | "權" | "科" | "忌")[]; // ALL listed mutagens must appear in SanFang
  requireMingMutagen?: "祿" | "權" | "科" | "忌"; // Specific mutagen must sit natively in Ming palace
  requiredClampPairs?: [string, string][]; // True neighboring clamp (prev vs next palace)
  palaceStarCoords?: { branch: string; star: string }[]; // Specific branch -> native star coordinates
  requireJiOrShaClamp?: boolean; // 天相刑忌夾印: adjacent palaces hold (擎羊|天刑) and 化忌
  requireJi?: boolean;
  isDangerPattern?: boolean;
}

export interface EvaluatedZiWeiPattern83 {
  id: string;
  name: string;
  category: PatternCategory;
  grade: PatternGrade;
  status: "純格成局" | "帶煞有破" | "空劫折損" | "借星成格" | "險格警訊";
  source: string;
  verse: string;
  formingSummary: string;
  triggeredStars: string[];
  brokenBy: string[];
  remedyGuidance: string;
}

const SIX_MALEFICS = new Set(["擎羊", "陀羅", "火星", "鈴星", "地空", "地劫"]);

function p(
  id: string,
  name: string,
  category: PatternCategory,
  grade: PatternGrade,
  source: string,
  verse: string,
  formingSummary: string,
  breakingFactors: string,
  remedyGuidance: string,
  match: Omit<
    ZiWeiPattern83Rule,
    "id" | "name" | "category" | "grade" | "source" | "verse" | "formingSummary" | "breakingFactors" | "remedyGuidance"
  >
): ZiWeiPattern83Rule {
  return { id, name, category, grade, source, verse, formingSummary, breakingFactors, remedyGuidance, ...match };
}

export const ZIWEI_83_PATTERNS_DB: ZiWeiPattern83Rule[] = [
  // === 1. 富貴帝王格 (P01 - P16) ===
  p("P01", "君臣慶會格", "富貴帝王格", "上格", "《紫微斗數全書》", "紫微坐命，左右昌曲天府天相朝拱，乃君臣慶會之象。", "紫微在命，三方四正會齊左輔、右弼或文昌、文曲等輔佐吉星。", "遇四煞空劫同宮或化忌沖命則貴氣減半。", "善用授權與制度整合資源，切忌獨斷微管理。", { mingStars: ["紫微"], sanFangAnyOf: ["左輔", "右弼", "文昌", "文曲"] }),
  p("P02", "紫府同宮格", "富貴帝王格", "上格", "《太微賦》", "同宮紫府寅申位，一生富貴非等閒。", "紫微、天府同坐寅或申宮守命。", "空劫羊陀同宮易流於保守或名大於實。", "鎖定大型平台或穩健核心賽道，以制度力建立護城河。", { mingStars: ["紫微", "天府"], mingBranches: ["寅", "申"] }),
  p("P03", "紫府朝垣格", "富貴帝王格", "上格", "《骨髓賦》", "紫府朝垣，食祿萬鍾。", "紫微、天府分居三方拱照命宮，主終身衣食無缺、地位尊崇。", "逢化忌空劫破格，宜防資金虛耗。", "以長期信用與品牌聲譽換取高層次資源。", { sanFangMustInclude: ["紫微", "天府"] }),
  p("P04", "極向離明格", "富貴帝王格", "上格", "《太微賦》", "紫微居午無煞湊，位至公卿。", "紫微獨坐午宮廟旺守命，無羊陀火鈴沖破。", "羊陀火鈴同宮則傲氣招忌、勞而多阻。", "保持謙遜納諫，善用高能見度建立公信力。", { mingStars: ["紫微"], mingBranches: ["午"] }),
  p("P05", "極居卯酉格", "富貴帝王格", "雙面格", "《全書》", "紫微貪狼居卯酉，多才多藝亦防情劫。", "紫微、貪狼同坐卯或酉宮，主魅力與多才。", "逢桃花煞忌易流連享樂或志大才疏。", "將社交魅力收斂於專業品牌與文創商業變現。", { mingStars: ["紫微", "貪狼"], mingBranches: ["卯", "酉"] }),
  p("P06", "府相朝垣格", "富貴帝王格", "上格", "《太微賦》", "天府天相乃為衣祿之神，為仕為官定主亨通之兆。", "天府、天相於三方會照命宮，主穩定貴人與體制高位。", "逢空劫擎羊易因人情擔保損財。", "深耕體系治理、顧問幕僚與品牌公關，嚴守不作保底線。", { sanFangMustInclude: ["天府", "天相"] }),
  p("P07", "紫微七殺化權格", "富貴帝王格", "上格", "《中州派講義》", "紫殺同宮巳亥位，化權反作棟樑材。", "紫微、七殺同坐巳或亥宮，見化權或吉輔轉殺為權。", "無吉見煞則奔波操勞、下屬難御。", "以明確規則與績效目標駕馭團隊，開拓高門檻戰場。", { mingStars: ["紫微", "七殺"], mingBranches: ["巳", "亥"] }),
  p("P08", "天府朝垣格", "富貴帝王格", "中上格", "《全書》", "天府臨戌有星扶，腰金衣紫。", "天府守命於戌或辰宮廟旺，見祿存或輔弼。", "空劫同宮稱「露庫」，須防財來財去。", "建立雙帳戶儲蓄與長期藍籌配置，穩厚家底。", { mingStars: ["天府"], mingBranches: ["戌", "辰", "丑", "未"] }),
  p("P09", "金輿扶駕格", "富貴帝王格", "上格", "《全書》", "紫微坐命得日月夾輔，富貴雙全。", "紫微守命，鄰宮得太陽、太陰夾拱或三方會照日月。", "日月落陷見忌則外援力道打折。", "善借長輩、名師與跨界大平台資源放大聲勢。", { mingStars: ["紫微"], sanFangAnyOf: ["太陽", "太陰"] }),
  p("P10", "左右同宮格", "富貴帝王格", "中上格", "《太微賦》", "左輔右弼終身福厚，同宮夾命皆主貴助。", "左輔、右弼同守命宮或分守三方助力強勁。", "在夫妻宮見左右易生第三者變數。", "多組建互補團隊與跨部門聯盟，借眾力成大事。", { sanFangMustInclude: ["左輔", "右弼"] }),
  p("P11", "坐貴向貴格", "富貴帝王格", "上格", "《骨髓賦》", "天魁天鉞蓋世文章，坐貴向貴逢凶化吉。", "天魁、天鉞分居命宮與遷移宮遙相對照。", "逢重煞忌則貴人雖多仍須親力克服考驗。", "主動參與公開論壇與高層次人脈圈，貴人運極旺。", { sanFangMustInclude: ["天魁", "天鉞"] }),
  p("P12", "三奇加會格", "富貴帝王格", "上格", "《紫微斗數全書》", "科權祿拱，名譽昭彰。", "命宮三方四正同時會齊生年化祿、化權、化科。", "若同時夾帶重煞或自化忌，防高處過勞與樹大招風。", "聚焦單一核心事業主軸，把三奇紅利沉澱為長青資產。", { requiredMutagensAll: ["祿", "權", "科"] }),
  p("P13", "雙祿交流格", "富貴帝王格", "上格", "《太微賦》", "雙祿重逢，終身富貴。", "命宮三方四正同時會照祿存與生年化祿。", "見地空地劫稱「兩重華蓋」破祿，須防資金流漏。", "鎖定高現金流業務並建立自動儲蓄底倉。", { sanFangMustInclude: ["祿存"], requiredMutagensAll: ["祿"] }),
  p("P14", "祿馬交馳格", "富貴帝王格", "上格", "《骨髓賦》", "祿馬交馳，發財遠郡。", "祿存或化祿與天馬同宮或三方會照，主愈動愈發財。", "逢截空、陀羅絆馬則行程反覆拖延。", "積極布局跨區、跨境、線上通路或異地業務。", { sanFangMustInclude: ["祿存", "天馬"] }),
  p("P15", "權祿巡逢格", "富貴帝王格", "上格", "《全書》", "權祿重逢，財官雙美。", "生年化權與化祿同會於命宮三方四正。", "忌貪多求快而忽略法務與現金流風控。", "將專業權威轉化為高毛利商業定價權。", { requiredMutagensAll: ["祿", "權"] }),
  p("P16", "科名會祿格", "富貴帝王格", "中上格", "《全書》", "化科化祿相會，名利雙收。", "生年化科與化祿會照命宮，主以清譽與專業致富。", "遇忌星沖破防名聲爭議。", "深耕著作、講師、品牌顧問等知識變現賽道。", { requiredMutagensAll: ["祿", "科"] }),

  // === 2. 文武奇才格 (P17 - P32) ===
  p("P17", "陽梁昌祿格", "文武奇才格", "上格", "《太微賦》", "日照雷門遇昌祿，臚傳第一名。", "太陽、天梁在卯宮（或三方會照）並會文昌、祿存／化祿。", "逢擎羊化忌易因直言得罪考官或上司。", "極利國家考試、學術研究、法政顧問與高公信品牌。", { sanFangMustInclude: ["太陽", "天梁", "文昌"] }),
  p("P18", "日照雷門格", "文武奇才格", "上格", "《骨髓賦》", "太陽天梁居卯位，日出扶桑耀八荒。", "太陽、天梁同坐卯宮守命，如旭日東昇。", "見四煞空劫則早年辛勞、大器晚成。", "主動站在公開舞台發聲與教學，名聲先行、財祿隨後。", { mingStars: ["太陽", "天梁"], mingBranches: ["卯"] }),
  p("P19", "日麗中天格", "文武奇才格", "上格", "《太微賦》", "太陽居午，謂之日麗中天，有專權之貴。", "太陽獨坐午宮廟旺守命，光芒萬丈。", "逢化忌羊陀則過勞眼疾或人際直衝。", "善用個人影響力帶隊，同時學會授權休息。", { mingStars: ["太陽"], mingBranches: ["午"] }),
  p("P20", "日月並明格", "文武奇才格", "上格", "《骨髓賦》", "日月並明，佐九重於堯殿。", "天梁居丑守命（太陽在巳、太陰在酉並旺會照），或太陽在辰、太陰在戌。", "煞忌沖破則貴顯減等、奔波較多。", "結合公眾舞台與細膩研究，雙軌打造長青口碑。", { sanFangMustInclude: ["太陽", "太陰"], requireBright: true }),
  p("P21", "明珠出海格", "文武奇才格", "上格", "《全書》", "命坐未宮無正曜，卯日亥月拱照如明珠出海。", "未宮無主星，由卯宮太陽與亥宮太陰雙旺會照，並會天同巨門。", "逢空劫羊陀則早年波折、須借力穩局。", "借勢大平台與良師益友，中年後名望財富齊發。", { mingBranches: ["未"], requireEmptyMing: true, palaceStarCoords: [{ branch: "卯", star: "太陽" }, { branch: "亥", star: "太陰" }] }),
  p("P22", "月朗天門格", "文武奇才格", "上格", "《太微賦》", "太陰居亥，號曰月朗天門，進爵封侯。", "太陰獨坐亥宮廟旺守命，夜生人尤佳。", "見羊陀火鈴則心細多慮、感情易波折。", "適合美學設計、財務投資、內容出版與長線資產累積。", { mingStars: ["太陰"], mingBranches: ["亥"] }),
  p("P23", "月生滄海格", "文武奇才格", "上格", "《全書》", "天同太陰居子宮，號曰水澄桂萼，清顯名高。", "天同、太陰同坐子宮廟旺守命。", "見擎羊火星則情緒焦躁、安逸受擾。", "走溫潤專業、審美服務與長線理財路線最穩健。", { mingStars: ["天同", "太陰"], mingBranches: ["子"] }),
  p("P24", "巨日同宮格", "文武奇才格", "上格", "《骨髓賦》", "巨日同宮寅申位，官封三代、食祿馳名。", "巨門、太陽同坐寅或申宮守命（寅宮尤佳），口才與公信兼具。", "逢化忌陀羅易惹口舌是非。", "深耕跨國業務、法律顧問、媒體評論與專業講師。", { mingStars: ["太陽", "巨門"], mingBranches: ["寅", "申"] }),
  p("P25", "石中隱玉格", "文武奇才格", "奇格", "《太微賦》", "巨門子午科祿權，石中隱玉福興隆。", "巨門獨坐子或午宮守命，須經打磨而後大放異彩。", "無吉見煞則孤芳自賞、是非纏身。", "先低調累積硬核作品與專業證照，厚積薄發切忌急躁。", { mingStars: ["巨門"], mingBranches: ["子", "午"] }),
  p("P26", "文桂文華格", "文武奇才格", "中上格", "《全書》", "昌曲同宮丑未位，文章蓋世、名揚科甲。", "文昌、文曲同宮或於三方四正緊密會照命宮。", "逢化忌則文書合約疏失或過度浪漫不切實際。", "以內容創作、系統架構、品牌文案與顧問教學立身。", { sanFangMustInclude: ["文昌", "文曲"] }),
  p("P27", "文星拱命格", "文武奇才格", "中上格", "《全書》", "文昌文曲拱命垣，學識淵博氣宇清雅。", "命宮主星廟旺且得文昌或文曲於三方朝拱。", "見空劫易偏理論空談。", "將理論轉化為可落地產品與教學課程。", { sanFangAnyOf: ["文昌", "文曲"], requireBright: true }),
  p("P28", "天乙拱命格", "文武奇才格", "中上格", "《全書》", "天魁天鉞臨命身，逢凶化吉得貴人。", "命宮坐天魁或天鉞，且三方見另一貴星呼應。", "見重煞則須靠自身實力先立門面，貴人方能拉拔。", "主動向外請益前輩與建立長期信譽。", { sanFangAnyOf: ["天魁", "天鉞"] }),
  p("P29", "壽星入廟格", "文武奇才格", "中上格", "《太微賦》", "天梁居午，官資清顯、壽元綿長。", "天梁獨坐午宮廟旺守命，正直清廉、擅解危機。", "見羊陀則孤高寡合、替人操心過甚。", "適合醫療、風控、法政、稽核與資深產業顧問。", { mingStars: ["天梁"], mingBranches: ["午"] }),
  p("P30", "機巨同臨格", "文武奇才格", "中上格", "《全書》", "天機巨門卯酉位，機巧多謀、口才出眾。", "天機、巨門同坐卯或酉宮（卯宮尤佳）。", "逢煞忌易思慮過重、感情與事業多變動。", "以深度策略分析與結構化簡報變現，忌多疑反覆消耗。", { mingStars: ["天機", "巨門"], mingBranches: ["卯", "酉"] }),
  p("P31", "巨機居卯格", "文武奇才格", "上格", "《骨髓賦》", "巨機居卯，公卿之位。", "巨門、天機同坐卯宮廟旺，主謀略過人、位居要津。", "逢化忌空劫則早年反覆、須防口舌破局。", "善用研究洞察力與表達力，深耕高門檻智囊賽道。", { mingStars: ["天機", "巨門"], mingBranches: ["卯"] }),
  p("P32", "文武雙全格", "文武奇才格", "中上格", "《中州派講義》", "武曲會昌曲，剛柔並濟、文武兼資。", "武曲守命或三方會照文昌、文曲，兼備執行與企劃力。", "見化忌則合約財務細節易卡關。", "結合金融營運實力與品牌敘事力，打造高階管理者定位。", { sanFangMustInclude: ["武曲"], sanFangAnyOf: ["文昌", "文曲"] }),

  // === 3. 商財聚庫格 (P33 - P46) ===
  p("P33", "武曲守垣格", "商財聚庫格", "上格", "《全書》", "武曲廟旺守命垣，剛毅果斷、實業致富。", "武曲居辰戌丑未廟旺守命，正統財星得地。", "孤寡星或煞忌同宮易顯剛硬孤獨。", "以數據與硬核交付建立長期定價權，補上柔和溝通。", { mingStars: ["武曲"], mingBranches: ["辰", "戌", "丑", "未"] }),
  p("P34", "將星得地格", "商財聚庫格", "上格", "《太微賦》", "武曲廟旺遇祿權，威鎮邊疆、掌財握權。", "武曲在命宮廟旺且會化祿、化權或祿存。", "逢擎羊火鈴同宮易過於急進。", "鎖定金融、科技實業或高客單業務，嚴守停利紀律。", { mingStars: ["武曲"], requireBright: true, requireLuOrQuanOrKe: true }),
  p("P35", "財蔭夾印格", "商財聚庫格", "上格", "《中州派講義》", "天相得化祿天梁夾，終身衣祿豐足、貴人庇蔭。", "天相守命，鄰宮或三方得化祿／祿存與天梁夾輔。", "逢化忌破夾則轉為「刑忌夾印」，須防合約壓力。", "深耕品牌公關、營運治理與長期合作分潤。", { mingStars: ["天相"], requiredClampPairs: [["天梁", "祿存"], ["天梁", "天府"]] }),
  p("P36", "武貪同行格", "商財聚庫格", "奇格", "《太微賦》", "武貪不發少年人，三十過後大運開。", "武曲、貪狼同坐丑或未宮守命，屬厚積薄發之富格。", "早年急於求成或投機易遇挫折。", "30 歲前紮實練功存本，中年後結合人脈與資本一次爆發。", { mingStars: ["武曲", "貪狼"], mingBranches: ["丑", "未"] }),
  p("P37", "火貪格", "商財聚庫格", "奇格", "《骨髓賦》", "貪狼火星居廟旺，名振諸邦、橫發資財。", "貪狼與火星同宮或三方緊密會照，爆發力極強。", "逢空劫化忌則橫發橫破，留不住戰果。", "波段獲利立刻將三成鎖進低波動財庫，切忌滿倉戀戰。", { sanFangMustInclude: ["貪狼", "火星"] }),
  p("P38", "鈴貪格", "商財聚庫格", "奇格", "《骨髓賦》", "貪狼鈴星相會照，偏財突發、巧計生財。", "貪狼與鈴星同宮或三方會照，擅長捕捉冷門暴利機會。", "見化忌羊陀防合作翻臉或財務爭議。", "設定清楚止盈點與合約退場條款，見好即收。", { sanFangMustInclude: ["貪狼", "鈴星"] }),
  p("P39", "祿文拱命格", "商財聚庫格", "中上格", "《全書》", "祿存昌曲拱命宮，以文生財、衣祿清貴。", "命宮三方同時會照祿存與文昌／文曲。", "忌空劫同宮耗散儲蓄。", "走知識付費、顧問服務與長期智慧財產變現。", { sanFangMustInclude: ["祿存"], sanFangAnyOf: ["文昌", "文曲"] }),
  p("P40", "化祿還鄉格", "商財聚庫格", "中上格", "《欽天四化》", "生年化祿入命財官，自帶財源與好人緣。", "命宮本宮見生年化祿，主氣度寬厚、進財順暢。", "自化忌同宮則財進財出、須強化預算紀律。", "把好人緣轉化為高續約率的長期商業生態。", { requireMingMutagen: "祿" }),
  p("P41", "祿合鴛鴦格", "商財聚庫格", "上格", "《全書》", "祿存化祿合命宮，財源廣進、福澤雙全。", "祿存與化祿同宮或暗合於命財線，聚財力極強。", "見羊陀夾忌則守財反成壓力。", "善用時間複利與穩健收息資產，穩步做厚淨值。", { sanFangMustInclude: ["祿存"], requiredMutagensAll: ["祿"] }),
  p("P42", "金燦光輝格", "商財聚庫格", "上格", "《全書》", "太陽居午配祿存左右，富貴名揚。", "太陽坐午宮會祿存或輔弼，名氣直接變現。", "防慷慨過頭與無效人情開支。", "將個人品牌制度化，兼顧名望與毛利回收。", { mingStars: ["太陽"], mingBranches: ["午"], sanFangAnyOf: ["祿存", "左輔", "右弼"] }),
  p("P43", "武府同宮格", "商財聚庫格", "上格", "《全書》", "武曲天府子午位，財庫雙全、一生厚積。", "武曲、天府同坐子或午宮守命，實幹與守庫兼具。", "見空劫則須預留現金流緩衝，忌過度擴張。", "最利企業經營、資產管理與不動產長線配置。", { mingStars: ["武曲", "天府"], mingBranches: ["子", "午"] }),
  p("P44", "武相朝垣格", "商財聚庫格", "中上格", "《全書》", "武曲天相寅申位，剛柔得宜、信用生財。", "武曲、天相同坐寅或申宮守命，擅長資源協調與實務變現。", "逢煞忌防合夥條款不清或替人作保。", "以專業信用與精準交付承接中大型合作案。", { mingStars: ["武曲", "天相"], mingBranches: ["寅", "申"] }),
  p("P45", "廉府同宮格", "商財聚庫格", "上格", "《中州派講義》", "廉貞天府辰戌位，文武兼資、理財有方。", "廉貞、天府同坐辰或戌宮，精明守成兼備。", "見煞忌防法務細節與過度謹慎錯失良機。", "適合精品營運、法務風控、財富管理與高階商務。", { mingStars: ["廉貞", "天府"], mingBranches: ["辰", "戌"] }),
  p("P46", "陰陽會庫格", "商財聚庫格", "中上格", "《中州派講義》", "太陰會天府祿存，積富成家、田宅豐厚。", "太陰與天府或祿存於財田三方呼應，聚庫力極佳。", "太陰落陷見忌則須防情緒性消費。", "定期將盈餘沉澱為不動產與核心保值資產。", { sanFangMustInclude: ["太陰"], sanFangAnyOf: ["天府", "祿存"] }),

  // === 4. 殺破開創格 (P47 - P60) ===
  p("P47", "七殺朝斗格", "殺破開創格", "上格", "《太微賦》", "七殺寅申子午，一生爵祿榮昌。", "七殺獨坐寅、申、子或午宮守命，果斷開創、格局宏大。", "無吉見重煞則孤軍奮戰、起伏劇烈。", "選擇無既有框架的新興戰場獨立開荒，搭配穩健副手。", { mingStars: ["七殺"], mingBranches: ["寅", "申", "子", "午"] }),
  p("P48", "雄宿朝元格", "殺破開創格", "上格", "《骨髓賦》", "廉貞申未宮無煞，雄宿朝元、聲名遠播。", "廉貞獨坐申或寅宮守命，見吉輔化祿權，具強烈領袖魅力。", "見四煞化忌防情緒衝動與法務是非。", "嚴守合規底線，以高門檻專業與公關手腕打天下。", { mingStars: ["廉貞"], mingBranches: ["寅", "申"] }),
  p("P49", "英星入廟格", "殺破開創格", "上格", "《全書》", "破軍子午宮，無煞官資清顯、開創新局。", "破軍獨坐子或午宮廟旺守命，具從 0 到 1 的顛覆力量。", "見羊陀空劫易大起大落、過度推翻既有成果。", "每達成一個階段成果先收割鎖庫，再開啟下一輪革新。", { mingStars: ["破軍"], mingBranches: ["子", "午"] }),
  p("P50", "殺破狼開創格", "殺破開創格", "奇格", "《中州派講義》", "殺破狼會三方，竹蘿三限動盪中見大突破。", "命宮三方四正由七殺、破軍、貪狼組成，一生充滿變革與躍升。", "逢重煞忌易因節奏太急而耗盡現金流與耐心。", "以專案制、創業或跨界轉型為舞台，用紀律儲蓄守住戰果。", { sanFangMustInclude: ["七殺", "破軍", "貪狼"] }),
  p("P51", "權煞化祿格", "殺破開創格", "奇格", "《全書》", "羊陀火鈴逢廟旺化祿權，反成奇功武貴。", "命宮逢擎羊或火星入廟（如辰戌丑未擎羊）且得吉化駕馭。", "無吉制化則性急多爭。", "把強悍爆發力導入高競爭技術、業務攻堅或危機重整。", { sanFangAnyOf: ["擎羊", "火星"], requireLuOrQuanOrKe: true }),
  p("P52", "馬頭帶箭格", "殺破開創格", "奇格", "《太微賦》", "貪狼擎羊居午位，馬頭帶箭、威鎮邊夷。", "擎羊坐午宮守命（或同陰／貪狼在午遇擎羊），早歷艱辛而後大成。", "處事易急躁偏激，防硬碰硬招損。", "跨出舒適圈赴異地或高難度賽道開拓，晚成厚積。", { mingBranches: ["午"], sanFangMustInclude: ["擎羊"] }),
  p("P53", "武殺同宮格", "殺破開創格", "雙面格", "《中州派講義》", "武曲七殺卯酉位，剛決俐落、成敗皆快。", "武曲、七殺同坐卯或酉宮，執行力與決斷力極強。", "逢擎羊化忌易因剛愎或意外損財，須防過度透支。", "重大投資與簽約導入第二意見審核，剛中帶柔最無敵。", { mingStars: ["武曲", "七殺"], mingBranches: ["卯", "酉"] }),
  p("P54", "廉殺同宮格", "殺破開創格", "奇格", "《全書》", "廉貞七殺丑未位，路上埋屍亦能積富成雄。", "廉貞、七殺同坐丑或未宮，未宮「雄宿乾元」尤利開拓。", "見化忌羊陀須嚴防交通安全與情緒硬撞。", "以精密戰略搭配強執行力攻堅，切忌意氣用事。", { mingStars: ["廉貞", "七殺"], mingBranches: ["丑", "未"] }),
  p("P55", "紫破同宮格", "殺破開創格", "奇格", "《中州派講義》", "紫微破軍丑未位，破舊立新、掌權開局。", "紫微、破軍同坐丑或未宮，兼具領袖氣場與革新魄力。", "無輔弼易剛愎自用、與體制格格不入。", "適合主導組織轉型、新品牌孵化與獨立創業。", { mingStars: ["紫微", "破軍"], mingBranches: ["丑", "未"] }),
  p("P56", "廉破同宮格", "殺破開創格", "雙面格", "《全書》", "廉貞破軍卯酉位，公門技藝、變中求成。", "廉貞、破軍同坐卯或酉宮，擅長在高壓變動環境破冰。", "逢煞忌易職場頻換或合約爭執。", "鎖定高技術門檻與清晰制度環境，避免情緒離職。", { mingStars: ["廉貞", "破軍"], mingBranches: ["卯", "酉"] }),
  p("P57", "廉貪同宮格", "殺破開創格", "雙面格", "《全書》", "廉貞貪狼巳亥位，多才多藝、人脈活絡。", "廉貞、貪狼同坐巳或亥宮，社交魅力與藝術商業嗅覺極強。", "見煞忌防情色糾紛或揮霍無度。", "專注品牌流量、創意顧問與高價值人脈變現，守住情感邊界。", { mingStars: ["廉貞", "貪狼"], mingBranches: ["巳", "亥"] }),
  p("P58", "武破同宮格", "殺破開創格", "雙面格", "《中州派講義》", "武曲破軍巳亥位，奔波實幹、先破後豐。", "武曲、破軍同坐巳或亥宮，敢於砸資源換大突破。", "逢空劫防大進大出、現金斷裂。", "嚴格執行「先留存三成底倉、再談擴張」鐵律。", { mingStars: ["武曲", "破軍"], mingBranches: ["巳", "亥"] }),
  p("P59", "貪狼居旺格", "殺破開創格", "中上格", "《全書》", "貪狼辰戌丑未居旺地，長袖善舞、商機敏銳。", "貪狼獨坐辰或戌宮廟旺守命，擅長多線資源整合。", "見桃花煞忌防分散精力。", "每季收束為一條核心商業主軸，把人氣轉為淨利。", { mingStars: ["貪狼"], mingBranches: ["辰", "戌"] }),
  p("P60", "泛水桃花格", "殺破開創格", "雙面格", "《太微賦》", "貪狼居子號泛水桃花，魅力非凡亦須自律。", "貪狼獨坐子宮守命（或廉貪在亥見桃花煞），異性緣極旺。", "見擎羊陀羅易因感情糾葛損名耗財。", "把強烈吸引力轉化為演藝、公關、設計與品牌號召力。", { mingStars: ["貪狼"], mingBranches: ["子"] }),

  // === 5. 機月同梁格 (P61 - P72) ===
  p("P61", "機月同梁格", "機月同梁格", "上格", "《太微賦》", "機月同梁作吏人，體制專業、幕僚企劃之王。", "命宮三方四正由天機、太陰、天同、天梁組成，擅長制度、企劃與專業顧問。", "見重煞則思慮繁雜、抗壓消耗偏大。", "深耕大型企業核心幕僚、研究分析、教育醫療或系統架構。", { sanFangMustInclude: ["天機", "太陰", "天同", "天梁"] }),
  p("P62", "善蔭朝綱格", "機月同梁格", "上格", "《骨髓賦》", "天機天梁辰戌位，善蔭朝綱、智勇兼備。", "天機、天梁同坐辰或戌宮，極具策略深度與風控遠見。", "見化忌空劫易過度完美主義而延遲行動。", "把分析力轉為顧問方案、法政風控與長線投資模型。", { mingStars: ["天機", "天梁"], mingBranches: ["辰", "戌"] }),
  p("P63", "機梁加會格", "機月同梁格", "中上格", "《全書》", "機梁善談兵，長於謀略與系統解題。", "天機與天梁於命宮三方四正會照，口才邏輯俱佳。", "逢陀羅鈴星易鑽牛角尖。", "搭配實戰執行夥伴，把頂層設計快速落地變現。", { sanFangMustInclude: ["天機", "天梁"] }),
  p("P64", "陰陽會昌曲格", "機月同梁格", "上格", "《全書》", "日月會昌曲，出世榮華、文采斐然。", "太陽、太陰與文昌或文曲於三方會照。", "落陷見煞則勞心費神、須靠後天深耕。", "走出版、設計、教學、跨國品牌與知識 IP 路線。", { sanFangMustInclude: ["太陽", "太陰"], sanFangAnyOf: ["文昌", "文曲"] }),
  p("P65", "天機廟旺格", "機月同梁格", "中上格", "《全書》", "天機子午卯酉旺，聰明敏銳、善抓轉折。", "天機獨坐子或午宮廟旺守命，思維敏捷。", "見化忌空劫易失眠多慮、計畫反覆。", "以 48 小時最小驗證版取代腦內過度推演。", { mingStars: ["天機"], mingBranches: ["子", "午"] }),
  p("P66", "機陰同宮格", "機月同梁格", "中上格", "《中州派講義》", "天機太陰寅申位，探花格調、細膩靈活。", "天機、太陰同坐寅或申宮，兼備策略腦與美學審美。", "逢煞忌易情緒敏感或感情猶豫。", "極適合產品設計、用戶體驗、財務研究與品牌策略。", { mingStars: ["天機", "太陰"], mingBranches: ["寅", "申"] }),
  p("P67", "同梁同宮格", "機月同梁格", "中上格", "《全書》", "天同天梁寅申位，溫厚長者、逢凶化吉。", "天同、天梁同坐寅或申宮，公信力與親和力兼得。", "無煞過於安逸時易缺衝勁。", "透過專業服務、健康照護、教育傳承累積長青口碑。", { mingStars: ["天同", "天梁"], mingBranches: ["寅", "申"] }),
  p("P68", "同巨同宮格", "機月同梁格", "雙面格", "《中州派講義》", "天同巨門丑未位，明珠漸顯、先歷後甘。", "天同、巨門同坐丑或未宮，內心細膩、觀察入微。", "逢化忌易因情感或口舌暗自反覆消耗。", "把細膩感受力轉為寫作、諮詢、研究與深度服務。", { mingStars: ["天同", "巨門"], mingBranches: ["丑", "未"] }),
  p("P69", "梁馬飄蕩格", "機月同梁格", "雙面格", "《太微賦》", "天梁巳亥遇天馬，跨界遠行、動中成業。", "天梁坐巳或亥宮且會天馬，現代主跨國貿易、遠距顧問與高頻差旅。", "見煞忌防奔波勞碌、安定感不足。", "主動擁抱跨境與遠距賽道，將移動轉化為高報酬專業。", { mingStars: ["天梁"], mingBranches: ["巳", "亥"], sanFangMustInclude: ["天馬"] }),
  p("P70", "水澄桂萼格", "機月同梁格", "上格", "《全書》", "太陰在子會祿科，清要之職、口碑卓著。", "太陰守命於子宮得祿科吉化，主清譽與長遠財庫。", "忌羊陀沖破防暗耗。", "以長線穩健投資與高質感專業作品累積財富。", { mingStars: ["太陰"], mingBranches: ["子"], requireLuOrQuanOrKe: true }),
  p("P71", "天同戌宮反背格", "機月同梁格", "奇格", "《中州派講義》", "天同居戌為反背，丁生人化吉反主大發。", "天同獨坐戌宮守命，雖陷地但逢丁干祿權或吉輔反成奇局。", "無吉見煞則早年辛勞。", "先苦後甘格局，35 歲後靠積累與口碑穩步翻身。", { mingStars: ["天同"], mingBranches: ["戌"] }),
  p("P72", "日月反背格", "機月同梁格", "雙面格", "《骨髓賦》", "日月反背主早年辛勞，然逢吉化亦能白手起家。", "太陽在戌亥子或太陰在辰巳午落陷守命，須靠自身打拼。", "逢化忌羊陀則事倍功半、易為人作嫁。", "避開靠關係拼背景的場域，走硬核專業、跨國或夜間／線上經濟反能出頭。", { mingStars: ["太陽"], mingBranches: ["戌", "亥", "子"] }),

  // === 6. 險峻破局格 (P73 - P83) ===
  p("P73", "命裡逢空格", "險峻破局格", "雙面格", "《太微賦》", "命裡逢空，半天折翅；然利哲思創意與脫俗專業。", "地空或地劫坐命宮，主思維超脫、不走尋常路，但物質波動大。", "逢化忌羊陀防財務斷裂與計畫落空。", "深耕創意、研發、心理、玄學或輕資產模式，嚴禁高槓桿借貸。", { mingAnyOf: ["地空", "地劫"], isDangerPattern: true }),
  p("P74", "空劫夾命格", "險峻破局格", "險格", "《全書》", "空劫夾命為敗局，重現金流防線與心性修煉。", "命宮被地空、地劫夾拱或同宮受空劫夾擊。", "衝動投資或替人背書最易大傷元氣。", "採自動化儲蓄＋防禦資產配置，把空劫靈感轉為原創作品。", { requiredClampPairs: [["地空", "地劫"]], isDangerPattern: true }),
  p("P75", "羊陀夾忌格", "險峻破局格", "險格", "《骨髓賦》", "祿逢沖破、羊陀夾忌，凡事多阻須步步為營。", "命宮見化忌且前後鄰宮擎羊、陀羅夾制，壓力密度高。", "情緒硬抗或倉促孤注一擲最易觸發破局。", "重大決策強制拉長冷靜期、引入專業顧問把關，穩守即勝。", { requireMingMutagen: "忌", requiredClampPairs: [["擎羊", "陀羅"]], isDangerPattern: true }),
  p("P76", "火鈴夾命格", "險峻破局格", "險格", "《全書》", "火鈴夾命為敗局，性急勞心、防突發變動。", "命宮前後鄰宮分坐火星與鈴星強煞，步調緊繃。", "急躁拍板或高壓過勞易引爆健康與人際衝突。", "刻意放慢決策節奏，透過規律運動釋放焦灼張力。", { requiredClampPairs: [["火星", "鈴星"]], isDangerPattern: true }),
  p("P77", "巨逢四煞格", "險峻破局格", "險格", "《太微賦》", "巨門遇四煞，須防口舌官非與人際誤解。", "巨門守命且同宮或三方見羊陀火鈴重煞。", "意氣爭辯或合約口頭承諾最易惹禍。", "凡事留書面紀錄、就事論事少評人是非，轉危為安。", { mingStars: ["巨門"], sanFangAnyOf: ["擎羊", "陀羅", "火星", "鈴星"], isDangerPattern: true }),
  p("P78", "馬落空亡格", "險峻破局格", "險格", "《全書》", "天馬遇空劫截空，奔波勞碌、事倍功半。", "天馬與地空、地劫或截空同會於命遷線。", "盲目頻繁跳槽或異地冒險易耗散積蓄。", "移動前先確認確定回報與後備資源，以靜制動。", { sanFangMustInclude: ["天馬"], sanFangAnyOf: ["地空", "地劫", "截空"], isDangerPattern: true }),
  p("P79", "兩重華蓋格", "險峻破局格", "雙面格", "《中州派講義》", "祿存化祿遇空劫，名為兩重華蓋，清高有餘而財庫防漏。", "祿存或化祿與地空、地劫同會，才華高但物質留存不易。", "高消費或盲目投資容易把高收入花光。", "專攻高毛利輕資產知識產業，設不可動用信託儲蓄。", { sanFangMustInclude: ["祿存"], sanFangAnyOf: ["地空", "地劫"], isDangerPattern: true }),
  p("P80", "刑忌夾印格", "險峻破局格", "險格", "《中州派講義》", "天相逢化忌擎羊夾制，凡涉合約擔保須百倍審慎。", "天相守命且鄰宮見化忌與擎羊／天刑夾逼。", "礙於人情作保或未審細則即簽約最易踩雷。", "所有合約一律交專業法務審核，堅決不替他人擔保。", { mingStars: ["天相"], requireJiOrShaClamp: true, isDangerPattern: true }),
  p("P81", "鈴昌陀武格", "險峻破局格", "險格", "《太微賦》", "鈴昌陀武，限至投河；現代主財務槓桿爆倉與情緒崩潰警訊。", "武曲、文昌、陀羅、鈴星於三方四正重疊會照。", "高槓桿融資、信用擴張或孤注一擲最易釀成重大損失。", "一生遠離融資融券與高槓桿投機，維持高現金水位即完全化解。", { sanFangMustInclude: ["武曲", "陀羅"], sanFangAnyOf: ["文昌", "鈴星"], isDangerPattern: true }),
  p("P82", "廉貞清白格破局", "險峻破局格", "險格", "《全書》", "廉貞化忌會煞，防法務合規、情感糾葛與情緒失控。", "廉貞守命逢化忌並見羊陀火鈴。", "碰觸灰色地帶或過度情緒試探易引發連鎖風波。", "嚴守合規透明原則、遇衝突冷靜 24 小時再回應。", { mingStars: ["廉貞"], requireJi: true, isDangerPattern: true }),
  p("P83", "泛水空劫破局", "險峻破局格", "險格", "《中州派講義》", "桃花星逢空劫煞忌，情緣多幻、防財色兩失。", "貪狼或廉貪在命三方見空劫與化忌。", "輕信短期浪漫承諾或情緒投資易受創。", "建立透明情感邊界與財務獨立原則，將魅力投入專業創作。", { mingStars: ["貪狼"], requireJi: true, sanFangAnyOf: ["地空", "地劫"], isDangerPattern: true }),
];

function collectNames(palace: ZiWeiPalaceView): Set<string> {
  const s = new Set<string>();
  for (const m of palace.majorStars) {
    if (!m.borrowed) s.add(m.name);
  }
  for (const m of palace.minorStars) s.add(m.name);
  for (const a of palace.adjectiveStars) s.add(a);
  return s;
}

function hasNativeMutagen(palace: ZiWeiPalaceView, target: "祿" | "權" | "科" | "忌"): boolean {
  return (
    palace.majorStars.some((m) => !m.borrowed && m.mutagen === target) ||
    palace.minorStars.some((m) => m.mutagen === target)
  );
}

export function evaluateZiWei83Patterns(ziwei: ZiWeiResult): EvaluatedZiWeiPattern83[] {
  const ming = ziwei.palaces.find((pl) => pl.name === "命宮" || pl.name === "命") || ziwei.palaces[0];
  if (!ming) return [];

  const mingNames = collectNames(ming);
  const mingMutagens = new Set<string>();
  for (const m of ming.majorStars) {
    if (!m.borrowed && m.mutagen) mingMutagens.add(m.mutagen);
  }
  for (const m of ming.minorStars) {
    if (m.mutagen) mingMutagens.add(m.mutagen);
  }

  const prevPal = ziwei.palaces[(ming.index + 11) % 12];
  const nextPal = ziwei.palaces[(ming.index + 1) % 12];
  const prevNames = prevPal ? collectNames(prevPal) : new Set<string>();
  const nextNames = nextPal ? collectNames(nextPal) : new Set<string>();
  const hasTrueClampPair = (a: string, b: string) =>
    (prevNames.has(a) && nextNames.has(b)) || (prevNames.has(b) && nextNames.has(a));
  const hasXingJiClamp =
    Boolean(
      prevPal &&
        nextPal &&
        (((prevNames.has("擎羊") || prevNames.has("天刑")) && hasNativeMutagen(nextPal, "忌")) ||
          ((nextNames.has("擎羊") || nextNames.has("天刑")) && hasNativeMutagen(prevPal, "忌")))
    );

  const sfNames = new Set<string>();
  const sfMalefics = new Set<string>();
  const sfMutagens = new Set<string>();
  let hasBrightMajor = false;

  const sfUnique = Array.from(new Set(ming.sanFangIndices));
  for (const idx of sfUnique) {
    const pl = ziwei.palaces[idx];
    if (!pl) continue;
    for (const m of pl.majorStars) {
      if (m.borrowed) continue;
      sfNames.add(m.name);
      if (m.brightness === "廟" || m.brightness === "旺") hasBrightMajor = true;
      if (m.mutagen) sfMutagens.add(m.mutagen);
    }
    for (const m of pl.minorStars) {
      sfNames.add(m.name);
      if (SIX_MALEFICS.has(m.name)) sfMalefics.add(m.name);
      if (m.mutagen) sfMutagens.add(m.mutagen);
    }
    for (const a of pl.adjectiveStars) {
      sfNames.add(a);
      if (SIX_MALEFICS.has(a)) sfMalefics.add(a);
    }
  }

  // Fixed: sanFangIndices = [本宮, 對宮, 三合A, 三合B], so opposite palace is index 1!
  const opp = ziwei.palaces[ming.sanFangIndices[1]];
  const oppNames = opp ? collectNames(opp) : new Set<string>();

  const matched: EvaluatedZiWeiPattern83[] = [];

  for (const rule of ZIWEI_83_PATTERNS_DB) {
    if (rule.mingBranches && !rule.mingBranches.includes(ming.earthlyBranch)) continue;
    if (rule.requireEmptyMing && !ming.isEmptyPalace) continue;
    if (rule.mingStars && !rule.mingStars.every((st) => mingNames.has(st))) continue;
    if (rule.mingAnyOf && !rule.mingAnyOf.some((st) => mingNames.has(st))) continue;
    if (rule.oppStars && !rule.oppStars.every((st) => oppNames.has(st))) continue;
    if (rule.sanFangMustInclude && !rule.sanFangMustInclude.every((st) => sfNames.has(st))) continue;
    if (rule.sanFangAnyOf && !rule.sanFangAnyOf.some((st) => sfNames.has(st))) continue;
    if (rule.requireBright && !hasBrightMajor) continue;
    if (rule.requireLuOrQuanOrKe && !(sfMutagens.has("祿") || sfMutagens.has("權") || sfMutagens.has("科"))) continue;
    if (rule.requiredMutagensAll && !rule.requiredMutagensAll.every((m) => sfMutagens.has(m))) continue;
    if (rule.requireMingMutagen && !mingMutagens.has(rule.requireMingMutagen)) continue;
    if (rule.requiredClampPairs && !rule.requiredClampPairs.some(([a, b]) => hasTrueClampPair(a, b))) continue;
    if (rule.requireJiOrShaClamp && !hasXingJiClamp) continue;
    if (
      rule.palaceStarCoords &&
      !rule.palaceStarCoords.every(({ branch, star }) => {
        const bp = ziwei.palaces.find((pl) => pl.earthlyBranch === branch);
        return Boolean(bp && collectNames(bp).has(star));
      })
    ) {
      continue;
    }
    if (rule.requireJi && !sfMutagens.has("忌")) continue;

    const triggeredStars: string[] = [];
    if (rule.mingStars) triggeredStars.push(...rule.mingStars);
    if (rule.sanFangMustInclude) triggeredStars.push(...rule.sanFangMustInclude);
    if (rule.sanFangAnyOf) {
      for (const s of rule.sanFangAnyOf) {
        if (sfNames.has(s) && !triggeredStars.includes(s)) triggeredStars.push(s);
      }
    }

    const brokenBy: string[] = [];
    if (!rule.isDangerPattern) {
      for (const m of sfMalefics) brokenBy.push(m);
      if (sfMutagens.has("忌")) brokenBy.push("生年化忌");
    }

    const hasKongJie = sfMalefics.has("地空") || sfMalefics.has("地劫");
    let status: EvaluatedZiWeiPattern83["status"] = "純格成局";
    if (rule.isDangerPattern) {
      status = "險格警訊";
    } else if (ming.isEmptyPalace) {
      status = "借星成格";
    } else if (hasKongJie) {
      status = "空劫折損";
    } else if (brokenBy.length > 0) {
      status = "帶煞有破";
    }

    matched.push({
      id: rule.id,
      name: rule.name,
      category: rule.category,
      grade: rule.grade,
      status,
      source: rule.source,
      verse: rule.verse,
      formingSummary: rule.formingSummary,
      triggeredStars: Array.from(new Set(triggeredStars)).slice(0, 5),
      brokenBy: brokenBy.slice(0, 4),
      remedyGuidance: rule.remedyGuidance,
    });
  }

  // Sort: auspicious pure patterns first, then broken auspicious, then danger warnings
  const rank = (s: EvaluatedZiWeiPattern83["status"]) =>
    s === "純格成局" ? 0 : s === "借星成格" ? 1 : s === "帶煞有破" ? 2 : s === "空劫折損" ? 3 : 4;
  return matched.sort((a, b) => rank(a.status) - rank(b.status));
}
