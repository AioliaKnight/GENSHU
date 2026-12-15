/**
 * MingLi Studio · 《周易》全 64 卦 × 6 爻 = 384 條原典爻辭資料庫（含乾用九、坤用六與吉凶判詞標註）
 *
 * 典籍與開源交叉校準：
 * - 先秦《周易》經文（384 爻辭 + 乾用九 + 坤用六，依王弼／朱熹《周易本義》通行本繁體校定）
 * - Cross-referenced with GitHub open-source corpora:
 *   - `muyen/decoding-iching` (`data/analysis/corrected_yaoci_labels.json`: 384 爻原文與判詞吉凶標註)
 *   - `NoPuzzle/zhiyi` (64 卦辭・384 爻辭・乾用九・坤用六)
 *   - `Lyzbn/GuanXiang-Firmware` (維基文庫《周易》全句逐卦轉錄)
 */

export type YaoTendencyTag = "吉" | "中" | "凶";

export interface HexagramYaoCiEntry {
  /** 爻位 1..6（1=初爻, 6=上爻） */
  line: number;
  /** 原典爻辭全文（繁體） */
  text: string;
  /** 判詞吉凶傾向（依據原典吉/利/亨/无咎/凶/厲/吝/悔關鍵判詞） */
  tendency: YaoTendencyTag;
  /** 判詞關鍵字 */
  keywords: string[];
  /** 《周易・小象傳》原典（象曰） */
  xiaoXiang: string;
}

export interface YongJiuYongLiuEntry {
  title: string;
  text: string;
  xiaoXiang: string;
  plainGuide: string;
}

export const YONG_JIU_YONG_LIU_DB: Record<1 | 2, YongJiuYongLiuEntry> = {
  1: {
    title: "用九",
    text: "用九：見群龍無首，吉。",
    xiaoXiang: "用九，天德不可為首也。",
    plainGuide: "六陽全變為坤，剛極轉柔。不搶鋒頭、不居首功，讓群賢各自發揮，反成大吉格局。",
  },
  2: {
    title: "用六",
    text: "用六：利永貞。",
    xiaoXiang: "用六永貞，以大終也。",
    plainGuide: "六陰全變為乾，柔極轉剛。以恆久守正為根本，把長期承載化為宏大成果。",
  },
};

/** 依文王卦序 1..64 索引，每卦依序收錄初爻（index 0）至上爻（index 5）共 6 條原典爻辭 */
export const ICHING_384_YAOCI_DB: Record<number, HexagramYaoCiEntry[]> = {
  1: [
    { line: 1, text: "初九：潛龍，勿用。", tendency: "中", keywords: [] , xiaoXiang: "潛龍勿用，陽在下也。"},
    { line: 2, text: "九二：見龍在田，利見大人。", tendency: "中", keywords: ["利"] , xiaoXiang: "見龍在田，德施普也。"},
    { line: 3, text: "九三：君子終日乾乾，夕惕若，厲，无咎。", tendency: "中", keywords: ["无咎", "厲"] , xiaoXiang: "終日乾乾，反復道也。"},
    { line: 4, text: "九四：或躍在淵，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "或躍在淵，進无咎也。"},
    { line: 5, text: "九五：飛龍在天，利見大人。", tendency: "中", keywords: ["利"] , xiaoXiang: "飛龍在天，大人造也。"},
    { line: 6, text: "上九：亢龍有悔。", tendency: "中", keywords: ["悔"] , xiaoXiang: "亢龍有悔，盈不可久也。"},
  ],
  2: [
    { line: 1, text: "初六：履霜，堅冰至。", tendency: "中", keywords: [] , xiaoXiang: "履霜堅冰，陰始凝也。馴致其道，至堅冰也。"},
    { line: 2, text: "六二：直，方，大，不習无不利。", tendency: "吉", keywords: ["无不利"] , xiaoXiang: "六二之動，直以方也。不習无不利，地道光也。"},
    { line: 3, text: "六三：含章可貞。或從王事，无成有終。", tendency: "中", keywords: [] , xiaoXiang: "含章可貞，以時發也。或從王事，知光大也。"},
    { line: 4, text: "六四：括囊；无咎，无譽。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "括囊无咎，慎不害也。"},
    { line: 5, text: "六五：黃裳，元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "黃裳元吉，文在中也。"},
    { line: 6, text: "上六：龍戰于野，其血玄黃。", tendency: "中", keywords: [] , xiaoXiang: "龍戰于野，其道窮也。"},
  ],
  3: [
    { line: 1, text: "初九：磐桓；利居貞，利建侯。", tendency: "吉", keywords: ["利", "利"] , xiaoXiang: "雖磐桓，志行正也。以貴下賤，大得民也。"},
    { line: 2, text: "六二：屯如邅如，乘馬班如。匪寇婚媾，女子貞不字，十年乃字。", tendency: "中", keywords: [] , xiaoXiang: "六二之難，乘剛也。十年乃字，反常也。"},
    { line: 3, text: "六三：即鹿无虞，惟入于林中，君子幾不如舍，往吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "即鹿无虞，以從禽也。君子舍之，往吝窮也。"},
    { line: 4, text: "六四：乘馬班如，求婚媾，往吉，无不利。", tendency: "吉", keywords: ["无不利", "吉"] , xiaoXiang: "求而往，明也。"},
    { line: 5, text: "九五：屯其膏，小貞吉，大貞凶。", tendency: "中", keywords: ["貞吉", "貞凶"] , xiaoXiang: "屯其膏，施未光也。"},
    { line: 6, text: "上六：乘馬班如，泣血漣如。", tendency: "中", keywords: [] , xiaoXiang: "泣血漣如，何可長也。"},
  ],
  4: [
    { line: 1, text: "初六：發蒙，利用刑人，用說桎梏，以往吝。", tendency: "中", keywords: ["利", "吝"] , xiaoXiang: "利用刑人，以正法也。"},
    { line: 2, text: "九二：包蒙吉；納婦吉；子克家。", tendency: "吉", keywords: ["吉", "吉"] , xiaoXiang: "子克家，剛柔接也。"},
    { line: 3, text: "六三：勿用取女；見金夫，不有躬，无攸利。", tendency: "中", keywords: ["利"] , xiaoXiang: "勿用取女，行不順也。"},
    { line: 4, text: "六四：困蒙，吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "困蒙之吝，獨遠實也。"},
    { line: 5, text: "六五：童蒙，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "童蒙之吉，順以巽也。"},
    { line: 6, text: "上九：擊蒙；不利為寇，利禦寇。", tendency: "中", keywords: ["利", "不利"] , xiaoXiang: "利禦寇，上下順也。"},
  ],
  5: [
    { line: 1, text: "初九：需于郊。利用恆，无咎。", tendency: "吉", keywords: ["无咎", "利"] , xiaoXiang: "需于郊，不犯難行也。利用恆，无咎，未失常也。"},
    { line: 2, text: "九二：需于沙。小有言，終吉。", tendency: "吉", keywords: ["終吉"] , xiaoXiang: "需于沙，衍在中也。雖小有言，以終吉也。"},
    { line: 3, text: "九三：需于泥，致寇至。", tendency: "中", keywords: [] , xiaoXiang: "需于泥，災在外也。自我致寇，敬慎不敗也。"},
    { line: 4, text: "六四：需于血，出自穴。", tendency: "中", keywords: [] , xiaoXiang: "需于血，順以聽也。"},
    { line: 5, text: "九五：需于酒食，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "酒食，貞吉，以中正也。"},
    { line: 6, text: "上六：入于穴，有不速之客三人來，敬之終吉。", tendency: "吉", keywords: ["終吉"] , xiaoXiang: "不速之客來，敬之終吉。雖不當位，未大失也。"},
  ],
  6: [
    { line: 1, text: "初六：不永所事，小有言，終吉。", tendency: "吉", keywords: ["終吉"] , xiaoXiang: "不永所事，訟不可長也。雖小有言，其辯明也。"},
    { line: 2, text: "九二：不克訟，歸而逋，其邑人三百戶，无眚。", tendency: "凶", keywords: ["眚"] , xiaoXiang: "不克訟，歸逋竄也。自下訟上，患至掇也。"},
    { line: 3, text: "六三：食舊德，貞厲，終吉，或從王事，无成。", tendency: "吉", keywords: ["終吉", "厲"] , xiaoXiang: "食舊德，從上吉也。"},
    { line: 4, text: "九四：不克訟，復即命渝，安貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "復即命渝，安貞，不失也。"},
    { line: 5, text: "九五：訟元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "訟，元吉，以中正也。"},
    { line: 6, text: "上九：或錫之鞶帶，終朝三褫之。", tendency: "中", keywords: [] , xiaoXiang: "以訟受服，亦不足敬也。"},
  ],
  7: [
    { line: 1, text: "初六：師出以律，否臧凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "師出以律；失律，凶也。"},
    { line: 2, text: "九二：在師中吉，无咎，王三錫命。", tendency: "吉", keywords: ["无咎", "吉"] , xiaoXiang: "在師中吉，承天寵也。王三錫命，懷萬邦也。"},
    { line: 3, text: "六三：師或輿尸，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "師或輿尸，大无功也。"},
    { line: 4, text: "六四：師左次，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "左次无咎，未失常也。"},
    { line: 5, text: "六五：田有禽，利執言，无咎。長子帥師，弟子輿尸，貞凶。", tendency: "凶", keywords: ["无咎", "利", "貞凶"] , xiaoXiang: "長子帥師，以中行也。弟子輿尸，使不當也。"},
    { line: 6, text: "上六：大君有命，開國承家，小人勿用。", tendency: "中", keywords: [] , xiaoXiang: "大君有命，以正功也。小人勿用，必亂邦也。"},
  ],
  8: [
    { line: 1, text: "初六：有孚，比之，无咎。有孚盈缶，終來有它吉。", tendency: "吉", keywords: ["无咎", "吉"] , xiaoXiang: "比之初六，有它吉也。"},
    { line: 2, text: "六二：比之自內，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "比之自內，不自失也。"},
    { line: 3, text: "六三：比之匪人。", tendency: "中", keywords: [] , xiaoXiang: "比之匪人，不亦傷乎！"},
    { line: 4, text: "六四：外比之，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "外比於賢，以從上也。"},
    { line: 5, text: "九五：顯比，王用三驅，失前禽。邑人不誡，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "顯比之吉，位正中也。舍逆取順，失前禽也。邑人不誡，上使中也。"},
    { line: 6, text: "上六：比之无首，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "比之无首，无所終也。"},
  ],
  9: [
    { line: 1, text: "初九：復自道，何其咎，吉。", tendency: "吉", keywords: ["吉", "咎"] , xiaoXiang: "復自道，其義吉也。"},
    { line: 2, text: "九二：牽復，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "牽復在中，亦不自失也。"},
    { line: 3, text: "九三：輿說輻，夫妻反目。", tendency: "中", keywords: [] , xiaoXiang: "夫妻反目，不能正室也。"},
    { line: 4, text: "六四：有孚，血去惕出，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "有孚。惕出。上合志也。"},
    { line: 5, text: "九五：有孚攣如，富以其鄰。", tendency: "中", keywords: [] , xiaoXiang: "有孚攣如，不獨富也。"},
    { line: 6, text: "上九：既雨既處，尚德載，婦貞厲。月幾望，君子征凶。", tendency: "凶", keywords: ["凶", "厲"] , xiaoXiang: "既雨既處，德積載也。君子征凶，有所疑也。"},
  ],
  10: [
    { line: 1, text: "初九：素履，往无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "素履之往，獨行願也。"},
    { line: 2, text: "九二：履道坦坦，幽人貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "幽人貞吉，中不自亂也。"},
    { line: 3, text: "六三：眇能視，跛能履，履虎尾，咥人，凶。武人為于大君。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "眇能視，不足以有明也。跛能履，不足以與行也。咥人之凶，位不當也。武人為于大君，志剛也。"},
    { line: 4, text: "九四：履虎尾，愬愬，終吉。", tendency: "吉", keywords: ["終吉"] , xiaoXiang: "愬愬終吉，志行也。"},
    { line: 5, text: "九五：夬履，貞厲。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "夬履貞厲，位正當也。"},
    { line: 6, text: "上九：視履考祥，其旋元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "元吉在上，大有慶也。"},
  ],
  11: [
    { line: 1, text: "初九：拔茅茹，以其彙，征吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "拔茅征吉，志在外也。"},
    { line: 2, text: "九二：包荒，用馮河，不遐遺，朋亡，得尚于中行。", tendency: "中", keywords: [] , xiaoXiang: "包荒，得尚于中行，以光大也。"},
    { line: 3, text: "九三：无平不陂，无往不復，艱貞无咎。勿恤其孚，于食有福。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "无往不復，天地際也。"},
    { line: 4, text: "六四：翩翩，不富，以其鄰，不戒以孚。", tendency: "中", keywords: [] , xiaoXiang: "翩翩不富，皆失實也。不戒以孚，中心願也。"},
    { line: 5, text: "六五：帝乙歸妹，以祉元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "以祉，元吉。中以行願也。"},
    { line: 6, text: "上六：城復于隍，勿用師。自邑告命，貞吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "城復于隍，其命亂也。"},
  ],
  12: [
    { line: 1, text: "初六：拔茅茹，以其彙，貞吉亨。", tendency: "吉", keywords: ["貞吉", "亨"] , xiaoXiang: "拔茅貞吉，志在君也。"},
    { line: 2, text: "六二：包承。小人吉，大人否，亨。", tendency: "吉", keywords: ["吉", "亨"] , xiaoXiang: "大人否，亨。不亂羣也。"},
    { line: 3, text: "六三：包羞。", tendency: "中", keywords: [] , xiaoXiang: "包羞，位不當也。"},
    { line: 4, text: "九四：有命，无咎，疇離祉。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "有命无咎，志行也。"},
    { line: 5, text: "九五：休否，大人吉。其亡其亡，繫于苞桑。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "大人之吉，位正當也。"},
    { line: 6, text: "上九：傾否，先否後喜。", tendency: "中", keywords: [] , xiaoXiang: "否終則傾，何可長也。"},
  ],
  13: [
    { line: 1, text: "初九：同人于門，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "出門同人，又誰咎也。"},
    { line: 2, text: "六二：同人于宗，吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "同人于宗，吝道也。"},
    { line: 3, text: "九三：伏戎于莽，升其高陵，三歲不興。", tendency: "中", keywords: [] , xiaoXiang: "伏戎于莽，敵剛也。三歲不興，安行也。"},
    { line: 4, text: "九四：乘其墉，弗克攻，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "乘其墉，義弗克也，其吉，則困而反則也。"},
    { line: 5, text: "九五：同人，先號咷而後笑。大師克相遇。", tendency: "中", keywords: [] , xiaoXiang: "同人之先，以中直也。大師相遇，言相克也。"},
    { line: 6, text: "上九：同人于郊，无悔。", tendency: "中", keywords: ["悔"] , xiaoXiang: "同人于郊，志未得也。"},
  ],
  14: [
    { line: 1, text: "初九：无交害，匪咎，艱則无咎。", tendency: "中", keywords: ["无咎", "咎"] , xiaoXiang: "大有初九，无交害也。"},
    { line: 2, text: "九二：大車以載，有攸往，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "大車以載，積中不敗也。"},
    { line: 3, text: "九三：公用亨于天子，小人弗克。", tendency: "中", keywords: ["亨"] , xiaoXiang: "公用亨于天子，小人害也。"},
    { line: 4, text: "九四：匪其彭，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "匪其彭，无咎；明辨晰也。"},
    { line: 5, text: "六五：厥孚交如，威如；吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "厥孚交如，信以發志也。威如之吉，易而无備也。"},
    { line: 6, text: "上九：自天祐之，吉无不利。", tendency: "吉", keywords: ["无不利", "吉"] , xiaoXiang: "大有上吉，自天佑也。"},
  ],
  15: [
    { line: 1, text: "初六：謙謙君子，用涉大川，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "謙謙君子，卑以自牧也。"},
    { line: 2, text: "六二：鳴謙，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "鳴謙貞吉，中心得也。"},
    { line: 3, text: "九三：勞謙，君子有終，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "勞謙君子，萬民服也。"},
    { line: 4, text: "六四：无不利，撝謙。", tendency: "吉", keywords: ["无不利"] , xiaoXiang: "无不利撝謙；不違則也。"},
    { line: 5, text: "六五：不富，以其鄰，利用侵伐，无不利。", tendency: "吉", keywords: ["无不利", "利"] , xiaoXiang: "利用侵伐，征不服也。"},
    { line: 6, text: "上六：鳴謙，利用行師，征邑國。", tendency: "中", keywords: ["利"] , xiaoXiang: "鳴謙，志未得也。可用行師，征邑國也。"},
  ],
  16: [
    { line: 1, text: "初六：鳴豫，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "初六鳴豫，志窮凶也。"},
    { line: 2, text: "六二：介于石，不終日，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "不終日，貞吉；以中正也。"},
    { line: 3, text: "六三：盱豫，悔。遲有悔。", tendency: "凶", keywords: ["悔", "悔"] , xiaoXiang: "盱豫有悔，位不當也。"},
    { line: 4, text: "九四：由豫，大有得。勿疑。朋盍簪。", tendency: "中", keywords: [] , xiaoXiang: "由豫，大有得；志大行也。"},
    { line: 5, text: "六五：貞疾，恆不死。", tendency: "中", keywords: [] , xiaoXiang: "六五貞疾，乘剛也。恆不死，中未亡也。"},
    { line: 6, text: "上六：冥豫，成有渝，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "冥豫在上，何可長也。"},
  ],
  17: [
    { line: 1, text: "初九：官有渝，貞吉。出門交有功。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "官有渝，從正吉也。出門交有功，不失也。"},
    { line: 2, text: "六二：系小子，失丈夫。", tendency: "中", keywords: [] , xiaoXiang: "系小子，弗兼與也。"},
    { line: 3, text: "六三：系丈夫，失小子。隨有求得，利居貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "系丈夫，志舍下也。"},
    { line: 4, text: "九四：隨有獲，貞凶。有孚在道，以明，何咎。", tendency: "凶", keywords: ["貞凶", "咎"] , xiaoXiang: "隨有獲，其義凶也。有孚在道，明功也。"},
    { line: 5, text: "九五：孚于嘉，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "孚于嘉，吉；位正中也。"},
    { line: 6, text: "上六：拘系之，乃從維之。王用亨于西山。", tendency: "中", keywords: ["亨"] , xiaoXiang: "拘系之，上窮也。"},
  ],
  18: [
    { line: 1, text: "初六：幹父之蠱，有子，考无咎，厲終吉。", tendency: "吉", keywords: ["終吉", "无咎", "厲"] , xiaoXiang: "幹父之蠱，意承考也。"},
    { line: 2, text: "九二：幹母之蠱，不可貞。", tendency: "中", keywords: [] , xiaoXiang: "幹母之蠱，得中道也。"},
    { line: 3, text: "九三：幹父之蠱，小有悔，无大咎。", tendency: "凶", keywords: ["悔", "咎"] , xiaoXiang: "幹父之蠱，終无咎也。"},
    { line: 4, text: "六四：裕父之蠱，往見吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "裕父之蠱，往未得也。"},
    { line: 5, text: "六五：幹父之蠱，用譽。", tendency: "中", keywords: [] , xiaoXiang: "幹父用譽，承以德也。"},
    { line: 6, text: "上九：不事王侯，高尚其事。", tendency: "中", keywords: [] , xiaoXiang: "不事王侯，志可則也。"},
  ],
  19: [
    { line: 1, text: "初九：咸臨，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "咸臨貞吉，志行正也。"},
    { line: 2, text: "九二：咸臨，吉无不利。", tendency: "吉", keywords: ["无不利", "吉"] , xiaoXiang: "咸臨，吉无不利；未順命也。"},
    { line: 3, text: "六三：甘臨，无攸利。既憂之，无咎。", tendency: "吉", keywords: ["无咎", "利"] , xiaoXiang: "甘臨，位不當也。既憂之，咎不長也。"},
    { line: 4, text: "六四：至臨，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "至臨无咎，位當也。"},
    { line: 5, text: "六五：知臨，大君之宜，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "大君之宜，行中之謂也。"},
    { line: 6, text: "上六：敦臨，吉无咎。", tendency: "吉", keywords: ["无咎", "吉"] , xiaoXiang: "敦臨之吉，志在內也。"},
  ],
  20: [
    { line: 1, text: "初六：童觀，小人无咎，君子吝。", tendency: "中", keywords: ["无咎", "吝"] , xiaoXiang: "初六童觀，小人道也。"},
    { line: 2, text: "六二：闚觀，利女貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "窺觀女貞，亦可丑也。"},
    { line: 3, text: "六三：觀我生，進退。", tendency: "中", keywords: [] , xiaoXiang: "觀我生，進退；未失道也。"},
    { line: 4, text: "六四：觀國之光，利用賓于王。", tendency: "中", keywords: ["利"] , xiaoXiang: "觀國之光，尚賓也。"},
    { line: 5, text: "九五：觀我生，君子无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "觀我生，觀民也。"},
    { line: 6, text: "上九：觀其生，君子无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "觀其生，志未平也。"},
  ],
  21: [
    { line: 1, text: "初九：屨校滅趾，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "屨校滅趾，不行也。"},
    { line: 2, text: "六二：噬膚滅鼻，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "噬膚滅鼻，乘剛也。"},
    { line: 3, text: "六三：噬臘肉，遇毒；小吝，无咎。", tendency: "中", keywords: ["无咎", "吝"] , xiaoXiang: "遇毒，位不當也。"},
    { line: 4, text: "九四：噬乾胏，得金矢，利艱貞，吉。", tendency: "吉", keywords: ["吉", "利"] , xiaoXiang: "利艱貞吉，未光也。"},
    { line: 5, text: "六五：噬乾肉，得黃金，貞厲，无咎。", tendency: "中", keywords: ["无咎", "厲"] , xiaoXiang: "貞厲无咎，得當也。"},
    { line: 6, text: "上九：何校滅耳，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "何校滅耳，聰不明也。"},
  ],
  22: [
    { line: 1, text: "初九：賁其趾，舍車而徒。", tendency: "中", keywords: [] , xiaoXiang: "舍車而徒，義弗乘也。"},
    { line: 2, text: "六二：賁其須。", tendency: "中", keywords: [] , xiaoXiang: "賁其須，與上興也。"},
    { line: 3, text: "九三：賁如濡如，永貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "永貞之吉，終莫之陵也。"},
    { line: 4, text: "六四：賁如皤如，白馬翰如，匪寇婚媾。", tendency: "中", keywords: [] , xiaoXiang: "六四，當位疑也。匪寇婚媾，終无尤也。"},
    { line: 5, text: "六五：賁于丘園，束帛戔戔，吝，終吉。", tendency: "吉", keywords: ["終吉", "吝"] , xiaoXiang: "六五之吉，有喜也。"},
    { line: 6, text: "上九：白賁，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "白賁无咎，上得志也。"},
  ],
  23: [
    { line: 1, text: "初六：剝床以足，蔑貞凶。", tendency: "凶", keywords: ["貞凶"] , xiaoXiang: "剝牀以足，以滅下也。"},
    { line: 2, text: "六二：剝床以辨，蔑貞凶。", tendency: "凶", keywords: ["貞凶"] , xiaoXiang: "剝牀以辨，未有與也。"},
    { line: 3, text: "六三：剝之，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "剝之无咎，失上下也。"},
    { line: 4, text: "六四：剝床以膚，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "剝牀以膚，切近災也。"},
    { line: 5, text: "六五：貫魚，以宮人寵，无不利。", tendency: "吉", keywords: ["无不利"] , xiaoXiang: "以宮人寵，終无尤也。"},
    { line: 6, text: "上九：碩果不食，君子得輿，小人剝廬。", tendency: "中", keywords: [] , xiaoXiang: "君子得輿，民所載也。小人剝廬，終不可用也。"},
  ],
  24: [
    { line: 1, text: "初九：不遠復，无祗悔，元吉。", tendency: "吉", keywords: ["元吉", "悔"] , xiaoXiang: "不遠之復，以修身也。"},
    { line: 2, text: "六二：休復，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "休復之吉，以下仁也。"},
    { line: 3, text: "六三：頻復，厲无咎。", tendency: "中", keywords: ["无咎", "厲"] , xiaoXiang: "頻復之厲，義无咎也。"},
    { line: 4, text: "六四：中行獨復。", tendency: "中", keywords: [] , xiaoXiang: "中行獨復，以從道也。"},
    { line: 5, text: "六五：敦復，无悔。", tendency: "中", keywords: ["悔"] , xiaoXiang: "敦復无悔，中以自考也。"},
    { line: 6, text: "上六：迷復，凶，有災眚。用行師，終有大敗，以其國君，凶；至于十年，不克征。", tendency: "凶", keywords: ["凶", "凶", "災", "眚"] , xiaoXiang: "迷復之凶，反君道也。"},
  ],
  25: [
    { line: 1, text: "初九：无妄，往吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "无妄之往，得志也。"},
    { line: 2, text: "六二：不耕獲，不菑畬，則利有攸往。", tendency: "中", keywords: ["利"] , xiaoXiang: "不耕穫，未富也。"},
    { line: 3, text: "六三：无妄之災，或繫之牛，行人之得，邑人之災。", tendency: "凶", keywords: ["災", "災"] , xiaoXiang: "行人得牛，邑人災也。"},
    { line: 4, text: "九四：可貞，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "可貞无咎，固有之也。"},
    { line: 5, text: "九五：无妄之疾，勿藥有喜。", tendency: "吉", keywords: ["有喜"] , xiaoXiang: "无妄之藥，不可試也。"},
    { line: 6, text: "上九：无妄，行有眚，无攸利。", tendency: "中", keywords: ["利", "眚"] , xiaoXiang: "无妄之行，窮之災也。"},
  ],
  26: [
    { line: 1, text: "初九：有厲利已。", tendency: "中", keywords: ["利", "厲"] , xiaoXiang: "有厲利已，不犯災也。"},
    { line: 2, text: "九二：輿說輹。", tendency: "中", keywords: [] , xiaoXiang: "輿說輹，中无尤也。"},
    { line: 3, text: "九三：良馬逐，利艱貞。曰閑輿衛，利有攸往。", tendency: "吉", keywords: ["利", "利"] , xiaoXiang: "利有攸往，上合志也。"},
    { line: 4, text: "六四：童牛之牿，元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "六四元吉，有喜也。"},
    { line: 5, text: "六五：豶豕之牙，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "六五之吉，有慶也。"},
    { line: 6, text: "上九：何天之衢，亨。", tendency: "中", keywords: ["亨"] , xiaoXiang: "何天之衢，道大行也。"},
  ],
  27: [
    { line: 1, text: "初九：舍爾靈龜，觀我朵頤，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "觀我朵頤，亦不足貴也。"},
    { line: 2, text: "六二：顛頤，拂經，于丘頤，征凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "六二征凶，行失類也。"},
    { line: 3, text: "六三：拂頤，貞凶，十年勿用，无攸利。", tendency: "凶", keywords: ["利", "貞凶"] , xiaoXiang: "十年勿用，道大悖也。"},
    { line: 4, text: "六四：顛頤，吉，虎視眈眈，其欲逐逐，无咎。", tendency: "吉", keywords: ["无咎", "吉"] , xiaoXiang: "顛頤之吉，上施光也。"},
    { line: 5, text: "六五：拂經，居貞吉，不可涉大川。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "居貞之吉，順以從上也。"},
    { line: 6, text: "上九：由頤，厲吉，利涉大川。", tendency: "吉", keywords: ["吉", "利", "厲"] , xiaoXiang: "由頤厲吉，大有慶也。"},
  ],
  28: [
    { line: 1, text: "初六：藉用白茅，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "藉用白茅，柔在下也。"},
    { line: 2, text: "九二：枯楊生稊，老夫得其女妻，无不利。", tendency: "吉", keywords: ["无不利"] , xiaoXiang: "老夫女妻，過以相與也。"},
    { line: 3, text: "九三：棟橈，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "棟橈之凶，不可以有輔也。"},
    { line: 4, text: "九四：棟隆，吉；有它吝。", tendency: "吉", keywords: ["吉", "吝"] , xiaoXiang: "棟隆之吉，不橈乎下也。"},
    { line: 5, text: "九五：枯楊生華，老婦得士夫，无咎无譽。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "枯楊生華，何可久也。老婦士夫，亦可丑也。"},
    { line: 6, text: "上六：過涉滅頂，凶，无咎。", tendency: "凶", keywords: ["无咎", "凶"] , xiaoXiang: "過涉之凶，不可咎也。"},
  ],
  29: [
    { line: 1, text: "初六：習坎，入于坎窞，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "習坎入坎，失道凶也。"},
    { line: 2, text: "九二：坎有險，求小得。", tendency: "中", keywords: [] , xiaoXiang: "求小得，未出中也。"},
    { line: 3, text: "六三：來之坎坎，險且枕，入于坎窞，勿用。", tendency: "中", keywords: [] , xiaoXiang: "來之坎坎，終无功也。"},
    { line: 4, text: "六四：樽酒簋貳，用缶，納約自牖，終无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "樽酒簋貳，剛柔济也。"},
    { line: 5, text: "九五：坎不盈，祗既平，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "坎不盈，中未大也。"},
    { line: 6, text: "上六：係用徽纆，寘于叢棘，三歲不得，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "上六失道，凶三歲也。"},
  ],
  30: [
    { line: 1, text: "初九：履錯然，敬之无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "履錯之敬，以辟咎也。"},
    { line: 2, text: "六二：黃離，元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "黃離元吉，得中道也。"},
    { line: 3, text: "九三：日昃之離，不鼓缶而歌，則大耋之嗟，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "日昃之離，何可久也。"},
    { line: 4, text: "九四：突如其來如，焚如，死如，棄如。", tendency: "中", keywords: [] , xiaoXiang: "突如其來如，无所容也。"},
    { line: 5, text: "六五：出涕沱若，戚嗟若，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "六五之吉，離王公也。"},
    { line: 6, text: "上九：王用出征，有嘉折首，獲匪其醜，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "王用出征，以正邦也。"},
  ],
  31: [
    { line: 1, text: "初六，咸其拇。", tendency: "中", keywords: [] , xiaoXiang: "咸其拇，志在外也。"},
    { line: 2, text: "六二，咸其腓，凶，居吉。", tendency: "中", keywords: ["吉", "凶"] , xiaoXiang: "雖凶，居吉，順不害也。"},
    { line: 3, text: "九三，咸其股，執其隨，往吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "咸其股，亦不處也。志在隨人，所執下也。"},
    { line: 4, text: "九四，貞吉，悔亡，憧憧往來，朋從爾思。", tendency: "吉", keywords: ["貞吉", "悔亡"] , xiaoXiang: "貞吉悔亡，未感害也。憧憧往來，未光大也。"},
    { line: 5, text: "九五，咸其脢，无悔。", tendency: "中", keywords: ["悔"] , xiaoXiang: "咸其脢，志末也。"},
    { line: 6, text: "上六，咸其輔頰舌。", tendency: "中", keywords: [] , xiaoXiang: "咸其輔，頰，舌，滕口說也。"},
  ],
  32: [
    { line: 1, text: "初六：浚恆，貞凶，无攸利。", tendency: "凶", keywords: ["利", "貞凶"] , xiaoXiang: "浚恆之凶，始求深也。"},
    { line: 2, text: "九二：悔亡。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "九二悔亡，能久中也。"},
    { line: 3, text: "九三：不恆其德，或承之羞，貞吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "不恆其德，无所容也。"},
    { line: 4, text: "九四：田无禽。", tendency: "中", keywords: [] , xiaoXiang: "久非其位，安得禽也。"},
    { line: 5, text: "六五：恆其德，貞，婦人吉，夫子凶。", tendency: "中", keywords: ["吉", "凶"] , xiaoXiang: "婦人貞吉，從一而終也。夫子制義，從婦凶也。"},
    { line: 6, text: "上六：振恆，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "振恆在上，大无功也。"},
  ],
  33: [
    { line: 1, text: "初六：遯尾，厲，勿用有攸往。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "遯尾之厲，不往何災也。"},
    { line: 2, text: "六二：執之用黃牛之革，莫之勝說。", tendency: "中", keywords: [] , xiaoXiang: "執用黃牛，固志也。"},
    { line: 3, text: "九三：係遯，有疾厲，畜臣妾吉。", tendency: "吉", keywords: ["吉", "厲"] , xiaoXiang: "系遯之厲，有疾憊也。畜臣妾吉，不可大事也。"},
    { line: 4, text: "九四：好遯，君子吉，小人否。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "君子好遯，小人否也。"},
    { line: 5, text: "九五：嘉遯，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "嘉遯貞吉，以正志也。"},
    { line: 6, text: "上九：肥遯，无不利。", tendency: "吉", keywords: ["无不利"] , xiaoXiang: "肥遯，无不利；无所疑也。"},
  ],
  34: [
    { line: 1, text: "初九：壯于趾，征凶，有孚。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "壯于趾，其孚窮也。"},
    { line: 2, text: "九二：貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "九二貞吉，以中也。"},
    { line: 3, text: "九三：小人用壯，君子用罔，貞厲。羝羊觸藩，羸其角。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "小人用壯，君子罔也。"},
    { line: 4, text: "九四：貞吉悔亡，藩決不羸，壯于大輿之輹。", tendency: "吉", keywords: ["貞吉", "悔亡"] , xiaoXiang: "藩決不羸，尚往也。"},
    { line: 5, text: "六五：喪羊于易，无悔。", tendency: "中", keywords: ["悔"] , xiaoXiang: "喪羊于易，位不當也。"},
    { line: 6, text: "上六：羝羊觸藩，不能退，不能遂，无攸利，艱則吉。", tendency: "吉", keywords: ["吉", "利"] , xiaoXiang: "不能退，不能遂，不詳也。艱則吉，咎不長也。"},
  ],
  35: [
    { line: 1, text: "初六：晉如，摧如，貞吉。罔孚，裕无咎。", tendency: "吉", keywords: ["貞吉", "无咎"] , xiaoXiang: "晉如，摧如；獨行正也。裕无咎；未受命也。"},
    { line: 2, text: "六二：晉如，愁如，貞吉。受茲介福，于其王母。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "受茲介福，以中正也。"},
    { line: 3, text: "六三：眾允，悔亡。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "眾允之志，上行也。"},
    { line: 4, text: "九四：晉如碩鼠，貞厲。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "鼫鼠貞厲，位不當也。"},
    { line: 5, text: "六五：悔亡，失得勿恤，往吉，无不利。", tendency: "吉", keywords: ["无不利", "悔亡", "吉"] , xiaoXiang: "失得勿恤，往有慶也。"},
    { line: 6, text: "上九：晉其角，維用伐邑，厲吉无咎，貞吝。", tendency: "吉", keywords: ["无咎", "吉", "厲", "吝"] , xiaoXiang: "維用伐邑，道未光也。"},
  ],
  36: [
    { line: 1, text: "初九：明夷于飛，垂其翼。君子于行，三日不食，有攸往，主人有言。", tendency: "中", keywords: [] , xiaoXiang: "君子于行，義不食也。"},
    { line: 2, text: "六二：明夷，夷于左股，用拯馬壯，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "六二之吉，順以則也。"},
    { line: 3, text: "九三：明夷于南狩，得其大首，不可疾貞。", tendency: "中", keywords: [] , xiaoXiang: "南狩之志，乃大得也。"},
    { line: 4, text: "六四：入于左腹，獲明夷之心，出于門庭。", tendency: "中", keywords: [] , xiaoXiang: "入于左腹，獲心意也。"},
    { line: 5, text: "六五：箕子之明夷，利貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "箕子之貞，明不可息也。"},
    { line: 6, text: "上六：不明晦，初登于天，後入于地。", tendency: "中", keywords: [] , xiaoXiang: "初登于天，照四國也。后入于地，失則也。"},
  ],
  37: [
    { line: 1, text: "初九：閑有家，悔亡。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "閑有家，志未變也。"},
    { line: 2, text: "六二：无攸遂，在中饋，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "六二之吉，順以巽也。"},
    { line: 3, text: "九三：家人嗃嗃，悔厲吉；婦子嘻嘻，終吝。", tendency: "中", keywords: ["吉", "厲", "吝", "悔"] , xiaoXiang: "家人嗃嗃，未失也；婦子嘻嘻，失家節也。"},
    { line: 4, text: "六四：富家，大吉。", tendency: "吉", keywords: ["大吉"] , xiaoXiang: "富家大吉，順在位也。"},
    { line: 5, text: "九五：王假有家，勿恤，往吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "王假有家，交相愛也。"},
    { line: 6, text: "上九：有孚威如，終吉。", tendency: "吉", keywords: ["終吉"] , xiaoXiang: "威如之吉，反身之謂也。"},
  ],
  38: [
    { line: 1, text: "初九：悔亡，喪馬勿逐，自復；見惡人无咎。", tendency: "吉", keywords: ["无咎", "悔亡"] , xiaoXiang: "見惡人，以辟咎也。"},
    { line: 2, text: "九二：遇主于巷，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "遇主于巷，未失道也。"},
    { line: 3, text: "六三：見輿曳，其牛掣，其人天且劓，无初有終。", tendency: "中", keywords: [] , xiaoXiang: "見輿曳，位不當也。无初有終，遇剛也。"},
    { line: 4, text: "九四：睽孤，遇元夫，交孚，厲无咎。", tendency: "中", keywords: ["无咎", "厲"] , xiaoXiang: "交孚无咎，志行也。"},
    { line: 5, text: "六五：悔亡，厥宗噬膚，往何咎。", tendency: "中", keywords: ["悔亡", "咎"] , xiaoXiang: "厥宗噬膚，往有慶也。"},
    { line: 6, text: "上九：睽孤，見豕負塗，載鬼一車，先張之弧，後說之弧，匪寇婚媾，往遇雨則吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "遇雨之吉，群疑亡也。"},
  ],
  39: [
    { line: 1, text: "初六：往蹇，來譽。", tendency: "中", keywords: [] , xiaoXiang: "往蹇來譽，宜待也。"},
    { line: 2, text: "六二：王臣蹇蹇，匪躬之故。", tendency: "中", keywords: [] , xiaoXiang: "王臣蹇蹇，終无尤也。"},
    { line: 3, text: "九三：往蹇來反。", tendency: "中", keywords: [] , xiaoXiang: "往蹇來反，內喜之也。"},
    { line: 4, text: "六四：往蹇來連。", tendency: "中", keywords: [] , xiaoXiang: "往蹇來連，當位實也。"},
    { line: 5, text: "九五：大蹇朋來。", tendency: "中", keywords: [] , xiaoXiang: "大蹇朋來，以中節也。"},
    { line: 6, text: "上六：往蹇來碩，吉；利見大人。", tendency: "吉", keywords: ["吉", "利"] , xiaoXiang: "往蹇來碩，志在內也。利見大人，以從貴也。"},
  ],
  40: [
    { line: 1, text: "初六：无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "剛柔之際，義无咎也。"},
    { line: 2, text: "九二：田獲三狐，得黃矢，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "九二貞吉，得中道也。"},
    { line: 3, text: "六三：負且乘，致寇至，貞吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "負且乘，亦可丑也，自我致戎，又誰咎也。"},
    { line: 4, text: "九四：解而拇，朋至斯孚。", tendency: "中", keywords: [] , xiaoXiang: "解而拇，未當位也。"},
    { line: 5, text: "六五：君子維有解，吉；有孚于小人。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "君子有解，小人退也。"},
    { line: 6, text: "上六：公用射隼于高墉之上，獲之，无不利。", tendency: "吉", keywords: ["无不利"] , xiaoXiang: "公用射隼，以解悖也。"},
  ],
  41: [
    { line: 1, text: "初九：巳事遄往，无咎，酌損之。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "已事遄往，尚合志也。"},
    { line: 2, text: "九二：利貞，征凶，弗損，益之。", tendency: "凶", keywords: ["利", "凶"] , xiaoXiang: "九二利貞，中以為志也。"},
    { line: 3, text: "六三：三人行，則損一人；一人行，則得其友。", tendency: "中", keywords: [] , xiaoXiang: "一人行，三則疑也。"},
    { line: 4, text: "六四：損其疾，使遄有喜，无咎。", tendency: "吉", keywords: ["有喜", "无咎"] , xiaoXiang: "損其疾，亦可喜也。"},
    { line: 5, text: "六五：或益之，十朋之龜弗克違，元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "六五元吉，自上佑也。"},
    { line: 6, text: "上九：弗損益之，无咎，貞吉，有攸往，得臣无家。", tendency: "吉", keywords: ["貞吉", "无咎"] , xiaoXiang: "弗損益之，大得志也。"},
  ],
  42: [
    { line: 1, text: "初九：利用為大作，元吉，无咎。", tendency: "吉", keywords: ["元吉", "无咎", "利"] , xiaoXiang: "元吉无咎，下不厚事也。"},
    { line: 2, text: "六二：或益之，十朋之龜弗克違，永貞吉。王用享于帝，吉。", tendency: "吉", keywords: ["貞吉", "吉"] , xiaoXiang: "或益之，自外來也。"},
    { line: 3, text: "六三：益之用凶事，无咎。有孚中行，告公用圭。", tendency: "凶", keywords: ["无咎", "凶"] , xiaoXiang: "益用凶事，固有之也。"},
    { line: 4, text: "六四：中行，告公從。利用為依遷國。", tendency: "中", keywords: ["利"] , xiaoXiang: "告公從，以益志也。"},
    { line: 5, text: "九五：有孚惠心，勿問元吉。有孚惠我德。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "有孚惠心，勿問之矣。惠我德，大得志也。"},
    { line: 6, text: "上九：莫益之，或擊之，立心勿恆，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "莫益之，偏辭也。或擊之，自外來也。"},
  ],
  43: [
    { line: 1, text: "初九：壯于前趾，往不勝為咎。", tendency: "中", keywords: ["咎"] , xiaoXiang: "不勝而往，咎也。"},
    { line: 2, text: "九二：惕號，莫夜有戎，勿恤。", tendency: "中", keywords: [] , xiaoXiang: "莫夜有戎，得中道也。"},
    { line: 3, text: "九三：壯于頄，有凶。君子夬夬，獨行，遇雨，若濡，有慍，无咎。", tendency: "凶", keywords: ["无咎", "凶"] , xiaoXiang: "君子夬夬，終无咎也。"},
    { line: 4, text: "九四：臀无膚，其行次且。牽羊悔亡，聞言不信。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "其行次且，位不當也。聞言不信，聰不明也。"},
    { line: 5, text: "九五：莧陸夬夬，中行无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "中行无咎，中未光也。"},
    { line: 6, text: "上六：无號，終有凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "无號之凶，終不可長也。"},
  ],
  44: [
    { line: 1, text: "初六：繫于金柅，貞吉，有攸往，見凶，羸豕孚蹢躅。", tendency: "吉", keywords: ["貞吉", "凶"] , xiaoXiang: "系于金柅，柔道牽也。"},
    { line: 2, text: "九二：包有魚，无咎，不利賓。", tendency: "中", keywords: ["无咎", "不利"] , xiaoXiang: "包有魚，義不及賓也。"},
    { line: 3, text: "九三：臀无膚，其行次且，厲，无大咎。", tendency: "凶", keywords: ["厲", "咎"] , xiaoXiang: "其行次且，行未牽也。"},
    { line: 4, text: "九四：包无魚，起凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "无魚之凶，遠民也。"},
    { line: 5, text: "九五：以杞包瓜，含章，有隕自天。", tendency: "中", keywords: [] , xiaoXiang: "九五含章，中正也。有隕自天，志不舍命也。"},
    { line: 6, text: "上九：姤其角，吝，无咎。", tendency: "中", keywords: ["无咎", "吝"] , xiaoXiang: "姤其角，上窮吝也。"},
  ],
  45: [
    { line: 1, text: "初六：有孚不終，乃亂乃萃，若號一握為笑，勿恤，往无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "乃亂乃萃，其志亂也。"},
    { line: 2, text: "六二：引吉，无咎，孚乃利用禴。", tendency: "吉", keywords: ["无咎", "吉", "利"] , xiaoXiang: "引吉无咎，中未變也。"},
    { line: 3, text: "六三：萃如，嗟如，无攸利，往无咎，小吝。", tendency: "中", keywords: ["无咎", "利", "吝"] , xiaoXiang: "往无咎，上巽也。"},
    { line: 4, text: "九四：大吉，无咎。", tendency: "吉", keywords: ["大吉", "无咎"] , xiaoXiang: "大吉无咎，位不當也。"},
    { line: 5, text: "九五：萃有位，无咎。匪孚，元永貞，悔亡。", tendency: "吉", keywords: ["无咎", "悔亡"] , xiaoXiang: "萃有位，志未光也。"},
    { line: 6, text: "上六：齎咨涕洟，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "齎咨涕洟，未安上也。"},
  ],
  46: [
    { line: 1, text: "初六：允升，大吉。", tendency: "吉", keywords: ["大吉"] , xiaoXiang: "允升大吉，上合志也。"},
    { line: 2, text: "九二：孚乃利用禴，无咎。", tendency: "吉", keywords: ["无咎", "利"] , xiaoXiang: "九二之孚，有喜也。"},
    { line: 3, text: "九三：升虛邑。", tendency: "中", keywords: [] , xiaoXiang: "升虛邑，无所疑也。"},
    { line: 4, text: "六四：王用亨于岐山，吉无咎。", tendency: "吉", keywords: ["无咎", "吉", "亨"] , xiaoXiang: "王用亨于岐山，順事也。"},
    { line: 5, text: "六五：貞吉，升階。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "貞吉升階，大得志也。"},
    { line: 6, text: "上六：冥升，利于不息之貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "冥升在上，消不富也。"},
  ],
  47: [
    { line: 1, text: "初六：臀困于株木，入于幽谷，三歲不覿。", tendency: "中", keywords: [] , xiaoXiang: "入于幽谷，幽不明也。"},
    { line: 2, text: "九二：困于酒食，朱紱方來，利用享祀，征凶，无咎。", tendency: "凶", keywords: ["无咎", "利", "凶"] , xiaoXiang: "困于酒食，中有慶也。"},
    { line: 3, text: "六三：困于石，據于蒺蔾，入于其宮，不見其妻，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "據于蒺藜，乘剛也。入于其宮，不見其妻，不祥也。"},
    { line: 4, text: "九四：來徐徐，困于金車，吝，有終。", tendency: "中", keywords: ["吝"] , xiaoXiang: "來徐徐，志在下也。雖不當位，有與也。"},
    { line: 5, text: "九五：劓刖，困于赤紱，乃徐有說，利用祭祀。", tendency: "中", keywords: ["利"] , xiaoXiang: "劓刖，志未得也。乃徐有說，以中直也。利用祭祀，受福也。"},
    { line: 6, text: "上六：困于葛藟，于臲卼，曰動悔。有悔，征吉。", tendency: "吉", keywords: ["吉", "悔", "悔"] , xiaoXiang: "困于葛藟，未當也。動悔，有悔，吉行也。"},
  ],
  48: [
    { line: 1, text: "初六：井泥不食，舊井无禽。", tendency: "中", keywords: [] , xiaoXiang: "井泥不食，下也。舊井无禽，時舍也。"},
    { line: 2, text: "九二：井谷射鮒，瓮敝漏。", tendency: "中", keywords: [] , xiaoXiang: "井谷射鮒，无與也。"},
    { line: 3, text: "九三：井渫不食，為我心惻，可用汲，王明，並受其福。", tendency: "中", keywords: [] , xiaoXiang: "井渫不食，行惻也。求王明，受福也。"},
    { line: 4, text: "六四：井甃，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "井甃无咎，修井也。"},
    { line: 5, text: "九五：井冽，寒泉食。", tendency: "中", keywords: [] , xiaoXiang: "寒泉之食，中正也。"},
    { line: 6, text: "上六：井收勿幕，有孚元吉。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "元吉在上，大成也。"},
  ],
  49: [
    { line: 1, text: "初九：鞏用黃牛之革。", tendency: "中", keywords: [] , xiaoXiang: "鞏用黃牛，不可以有為也。"},
    { line: 2, text: "六二：巳日乃革之，征吉，无咎。", tendency: "吉", keywords: ["无咎", "吉"] , xiaoXiang: "巳日革之，行有嘉也。"},
    { line: 3, text: "九三：征凶，貞厲，革言三就，有孚。", tendency: "凶", keywords: ["凶", "厲"] , xiaoXiang: "革言三就，又何之矣。"},
    { line: 4, text: "九四：悔亡，有孚改命，吉。", tendency: "吉", keywords: ["悔亡", "吉"] , xiaoXiang: "改命之吉，信志也。"},
    { line: 5, text: "九五：大人虎變，未占有孚。", tendency: "中", keywords: [] , xiaoXiang: "大人虎變，其文炳也。"},
    { line: 6, text: "上六：君子豹變，小人革面，征凶，居貞吉。", tendency: "吉", keywords: ["貞吉", "凶"] , xiaoXiang: "君子豹變，其文蔚也。小人革面，順以從君也。"},
  ],
  50: [
    { line: 1, text: "初六：鼎顛趾，利出否，得妾以其子，无咎。", tendency: "吉", keywords: ["无咎", "利"] , xiaoXiang: "鼎顛趾，未悖也。利出否，以從貴也。"},
    { line: 2, text: "九二：鼎有實，我仇有疾，不我能即，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "鼎有實，慎所之也。我仇有疾，終无尤也。"},
    { line: 3, text: "九三：鼎耳革，其行塞，雉膏不食，方雨虧悔，終吉。", tendency: "吉", keywords: ["終吉", "悔"] , xiaoXiang: "鼎耳革，失其義也。"},
    { line: 4, text: "九四：鼎折足，覆公餗，其形渥，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "覆公餗，信如何也。"},
    { line: 5, text: "六五：鼎黃耳，金鉉，利貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "鼎黃耳，中以為實也。"},
    { line: 6, text: "上九：鼎玉鉉，大吉，无不利。", tendency: "吉", keywords: ["无不利", "大吉"] , xiaoXiang: "玉鉉在上，剛柔節也。"},
  ],
  51: [
    { line: 1, text: "初九：震來虩虩，後笑言啞啞，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "震來虩虩，恐致福也。笑言啞啞，后有則也。"},
    { line: 2, text: "六二：震來厲，億喪貝，躋于九陵，勿逐，七日得。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "震來厲，乘剛也。"},
    { line: 3, text: "六三：震蘇蘇，震行无眚。", tendency: "凶", keywords: ["眚"] , xiaoXiang: "震蘇蘇，位不當也。"},
    { line: 4, text: "九四：震遂泥。", tendency: "中", keywords: [] , xiaoXiang: "震遂泥，未光也。"},
    { line: 5, text: "六五：震往來厲，億无喪，有事。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "震往來厲，危行也。其事在中，大无喪也。"},
    { line: 6, text: "上六：震索索，視矍矍，征凶。震不于其躬，于其鄰，无咎。婚媾有言。", tendency: "凶", keywords: ["无咎", "凶"] , xiaoXiang: "震索索，中未得也。雖凶无咎，畏鄰戒也。"},
  ],
  52: [
    { line: 1, text: "初六：艮其趾，无咎，利永貞。", tendency: "吉", keywords: ["无咎", "利"] , xiaoXiang: "艮其趾，未失正也。"},
    { line: 2, text: "六二：艮其腓，不拯其隨，其心不快。", tendency: "中", keywords: [] , xiaoXiang: "不拯其隨，未退聽也。"},
    { line: 3, text: "九三：艮其限，列其夤，厲薰心。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "艮其限，危薰心也。"},
    { line: 4, text: "六四：艮其身，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "艮其身，止諸躬也。"},
    { line: 5, text: "六五：艮其輔，言有序，悔亡。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "艮其輔，以中正也。"},
    { line: 6, text: "上九：敦艮，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "敦艮之吉，以厚終也。"},
  ],
  53: [
    { line: 1, text: "初六：鴻漸于干，小子厲，有言，无咎。", tendency: "中", keywords: ["无咎", "厲"] , xiaoXiang: "小子之厲，義无咎也。"},
    { line: 2, text: "六二：鴻漸于磐，飲食衎衎，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "飲食衎衎，不素飽也。"},
    { line: 3, text: "九三：鴻漸于陸，夫征不復，婦孕不育，凶；利禦寇。", tendency: "凶", keywords: ["利", "凶"] , xiaoXiang: "夫征不復，離群丑也。婦孕不育，失其道也。利用禦寇，順相保也。"},
    { line: 4, text: "六四：鴻漸于木，或得其桷，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "或得其桷，順以巽也。"},
    { line: 5, text: "九五：鴻漸于陵，婦三歲不孕，終莫之勝，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "終莫之勝，吉；得所愿也。"},
    { line: 6, text: "上九：鴻漸于陸，其羽可用為儀，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "其羽可用為儀，吉；不可亂也。"},
  ],
  54: [
    { line: 1, text: "初九：歸妹以娣，跛能履，征吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "歸妹以娣，以恆也。跛能履吉，相承也。"},
    { line: 2, text: "九二：眇能視，利幽人之貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "利幽人之貞，未變常也。"},
    { line: 3, text: "六三：歸妹以須，反歸以娣。", tendency: "中", keywords: [] , xiaoXiang: "歸妹以須，未當也。"},
    { line: 4, text: "九四：歸妹愆期，遲歸有時。", tendency: "中", keywords: [] , xiaoXiang: "愆期之志，有待而行也。"},
    { line: 5, text: "六五：帝乙歸妹，其君之袂，不如其娣之袂良，月幾望，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "帝乙歸妹，不如其娣之袂良也。其位在中，以貴行也。"},
    { line: 6, text: "上六：女承筐无實，士刲羊无血，无攸利。", tendency: "中", keywords: ["利"] , xiaoXiang: "上六无實，承虛筐也。"},
  ],
  55: [
    { line: 1, text: "初九：遇其配主，雖旬无咎，往有尚。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "雖旬无咎，過旬災也。"},
    { line: 2, text: "六二：豐其蔀，日中見斗，往得疑疾，有孚發若，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "有孚發若，信以發志也。"},
    { line: 3, text: "九三：豐其沛，日中見沬，折其右肱，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "豐其沛，不可大事也。折其右肱，終不可用也。"},
    { line: 4, text: "九四：豐其蔀，日中見斗，遇其夷主，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "豐其蔀，位不當也。日中見斗，幽不明也。遇其夷主，吉；行也。"},
    { line: 5, text: "六五：來章，有慶譽，吉。", tendency: "吉", keywords: ["有慶", "吉"] , xiaoXiang: "六五之吉，有慶也。"},
    { line: 6, text: "上六：豐其屋，蔀其家，闚其戶，闃其无人，三歲不覿，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "豐其屋，天際翔也。窺其戶，闃其无人，自藏也。"},
  ],
  56: [
    { line: 1, text: "初六：旅瑣瑣，斯其所取災。", tendency: "凶", keywords: ["災"] , xiaoXiang: "旅瑣瑣，志窮災也。"},
    { line: 2, text: "六二：旅即次，懷其資，得童僕貞。", tendency: "中", keywords: [] , xiaoXiang: "得童僕貞，終无尤也。"},
    { line: 3, text: "九三：旅焚其次，喪其童僕，貞厲。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "旅焚其次，亦以傷矣。以旅與下，其義喪也。"},
    { line: 4, text: "九四：旅于處，得其資斧，我心不快。", tendency: "中", keywords: [] , xiaoXiang: "旅于處，未得位也。得其資斧，心未快也。"},
    { line: 5, text: "六五：射雉一矢亡，終以譽命。", tendency: "中", keywords: [] , xiaoXiang: "終以譽命，上逮也。"},
    { line: 6, text: "上九：鳥焚其巢，旅人先笑後號咷。喪牛于易，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "以旅在上，其義焚也。喪牛于易，終莫之聞也。"},
  ],
  57: [
    { line: 1, text: "初六：進退，利武人之貞。", tendency: "中", keywords: ["利"] , xiaoXiang: "進退，志疑也。利武人之貞，志治也。"},
    { line: 2, text: "九二：巽在床下，用史巫紛若，吉，无咎。", tendency: "吉", keywords: ["无咎", "吉"] , xiaoXiang: "紛若之吉，得中也。"},
    { line: 3, text: "九三：頻巽，吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "頻巽之吝，志窮也。"},
    { line: 4, text: "六四：悔亡，田獲三品。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "田獲三品，有功也。"},
    { line: 5, text: "九五：貞吉悔亡，无不利。无初有終，先庚三日，後庚三日，吉。", tendency: "吉", keywords: ["无不利", "貞吉", "悔亡", "吉"] , xiaoXiang: "九五之吉，位正中也。"},
    { line: 6, text: "上九：巽在床下，喪其資斧，貞凶。", tendency: "凶", keywords: ["貞凶"] , xiaoXiang: "巽在牀下，上窮也。喪其資斧，正乎凶也。"},
  ],
  58: [
    { line: 1, text: "初九：和兌，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "和兌之吉，行未疑也。"},
    { line: 2, text: "九二：孚兌，吉，悔亡。", tendency: "吉", keywords: ["悔亡", "吉"] , xiaoXiang: "孚兌之吉，信志也。"},
    { line: 3, text: "六三：來兌，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "來兌之凶，位不當也。"},
    { line: 4, text: "九四：商兌，未寧，介疾有喜。", tendency: "吉", keywords: ["有喜"] , xiaoXiang: "九四之喜，有慶也。"},
    { line: 5, text: "九五：孚于剝，有厲。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "孚于剝，位正當也。"},
    { line: 6, text: "上六：引兌。", tendency: "中", keywords: [] , xiaoXiang: "上六引兌，未光也。"},
  ],
  59: [
    { line: 1, text: "初六：用拯馬壯，吉。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "初六之吉，順也。"},
    { line: 2, text: "九二：渙奔其机，悔亡。", tendency: "中", keywords: ["悔亡"] , xiaoXiang: "渙奔其机，得愿也。"},
    { line: 3, text: "六三：渙其躬，无悔。", tendency: "中", keywords: ["悔"] , xiaoXiang: "渙其躬，志在外也。"},
    { line: 4, text: "六四：渙其群，元吉。渙有丘，匪夷所思。", tendency: "吉", keywords: ["元吉"] , xiaoXiang: "渙其群，元吉；光大也。"},
    { line: 5, text: "九五：渙汗其大號，渙王居，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "王居无咎，正位也。"},
    { line: 6, text: "上九：渙其血，去逖出，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "渙其血，遠害也。"},
  ],
  60: [
    { line: 1, text: "初九：不出戶庭，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "不出戶庭，知通塞也。"},
    { line: 2, text: "九二：不出門庭，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "不出門庭，失時極也。"},
    { line: 3, text: "六三：不節若，則嗟若，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "不節之嗟，又誰咎也。"},
    { line: 4, text: "六四：安節，亨。", tendency: "中", keywords: ["亨"] , xiaoXiang: "安節之亨，承上道也。"},
    { line: 5, text: "九五：甘節，吉；往有尚。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "甘節之吉，居位中也。"},
    { line: 6, text: "上六：苦節，貞凶，悔亡。", tendency: "凶", keywords: ["悔亡", "貞凶"] , xiaoXiang: "苦節貞凶，其道窮也。"},
  ],
  61: [
    { line: 1, text: "初九：虞吉，有它不燕。", tendency: "吉", keywords: ["吉"] , xiaoXiang: "初九虞吉，志未變也。"},
    { line: 2, text: "九二：鳴鶴在陰，其子和之，我有好爵，吾與爾靡之。", tendency: "中", keywords: [] , xiaoXiang: "其子和之，中心愿也。"},
    { line: 3, text: "六三：得敵，或鼓或罷，或泣或歌。", tendency: "中", keywords: [] , xiaoXiang: "可鼓或罷，位不當也。"},
    { line: 4, text: "六四：月幾望，馬匹亡，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "馬匹亡，絕類上也。"},
    { line: 5, text: "九五：有孚攣如，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "有孚攣如，位正當也。"},
    { line: 6, text: "上九：翰音登于天，貞凶。", tendency: "凶", keywords: ["貞凶"] , xiaoXiang: "翰音登于天，何可長也。"},
  ],
  62: [
    { line: 1, text: "初六：飛鳥以凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "飛鳥以凶，不可如何也。"},
    { line: 2, text: "六二：過其祖，遇其妣；不及其君，遇其臣；无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "不及其君，臣不可過也。"},
    { line: 3, text: "九三：弗過防之，從或戕之，凶。", tendency: "凶", keywords: ["凶"] , xiaoXiang: "從或戕之，凶如何也。"},
    { line: 4, text: "九四：无咎，弗過遇之。往厲必戒，勿用永貞。", tendency: "中", keywords: ["无咎", "厲"] , xiaoXiang: "弗過遇之，位不當也。往厲必戒，終不可長也。"},
    { line: 5, text: "六五：密雲不雨，自我西郊，公弋取彼在穴。", tendency: "中", keywords: [] , xiaoXiang: "密云不雨，已上也。"},
    { line: 6, text: "上六：弗遇過之，飛鳥離之，凶，是謂災眚。", tendency: "凶", keywords: ["凶", "災", "眚"] , xiaoXiang: "弗遇過之，已亢也。"},
  ],
  63: [
    { line: 1, text: "初九：曳其輪，濡其尾，无咎。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "曳其輪，義无咎也。"},
    { line: 2, text: "六二：婦喪其茀，勿逐，七日得。", tendency: "中", keywords: [] , xiaoXiang: "七日得，以中道也。"},
    { line: 3, text: "九三：高宗伐鬼方，三年克之，小人勿用。", tendency: "中", keywords: [] , xiaoXiang: "三年克之，憊也。"},
    { line: 4, text: "六四：繻有衣袽，終日戒。", tendency: "中", keywords: [] , xiaoXiang: "終日戒，有所疑也。"},
    { line: 5, text: "九五：東鄰殺牛，不如西鄰之禴祭，實受其福。", tendency: "中", keywords: [] , xiaoXiang: "東鄰殺牛，不如西鄰之時也；實受其福，吉大來也。"},
    { line: 6, text: "上六：濡其首，厲。", tendency: "凶", keywords: ["厲"] , xiaoXiang: "濡其首厲，何可久也。"},
  ],
  64: [
    { line: 1, text: "初六：濡其尾，吝。", tendency: "中", keywords: ["吝"] , xiaoXiang: "濡其尾，亦不知極也。"},
    { line: 2, text: "九二：曳其輪，貞吉。", tendency: "吉", keywords: ["貞吉"] , xiaoXiang: "九二貞吉，中以行正也。"},
    { line: 3, text: "六三：未濟，征凶，利涉大川。", tendency: "凶", keywords: ["利", "凶"] , xiaoXiang: "未濟征凶，位不當也。"},
    { line: 4, text: "九四：貞吉，悔亡，震用伐鬼方，三年有賞于大國。", tendency: "吉", keywords: ["貞吉", "悔亡"] , xiaoXiang: "貞吉悔亡，志行也。"},
    { line: 5, text: "六五：貞吉，无悔，君子之光，有孚，吉。", tendency: "吉", keywords: ["貞吉", "吉", "悔"] , xiaoXiang: "君子之光，其暉吉也。"},
    { line: 6, text: "上九：有孚于飲酒，无咎，濡其首，有孚失是。", tendency: "中", keywords: ["无咎"] , xiaoXiang: "飲酒濡首，亦不知節也。"},
  ],
};

export function getHexagramYaoCi(kingWen: number): HexagramYaoCiEntry[] {
  return ICHING_384_YAOCI_DB[kingWen] ?? ICHING_384_YAOCI_DB[1];
}

export function getYaoCiAt(kingWen: number, line1to6: number): HexagramYaoCiEntry {
  const list = getHexagramYaoCi(kingWen);
  const idx = Math.max(0, Math.min(5, line1to6 - 1));
  return list[idx];
}

export function getYongJiuYongLiu(kingWen: number): YongJiuYongLiuEntry | null {
  if (kingWen === 1) return YONG_JIU_YONG_LIU_DB[1];
  if (kingWen === 2) return YONG_JIU_YONG_LIU_DB[2];
  return null;
}
