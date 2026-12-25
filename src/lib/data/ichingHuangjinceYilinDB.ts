/**
 * 《卜筮正宗・黃金策》六大分科占斷總綱 × 《焦氏易林》本卦 × 之卦林辭庫
 *
 * 1. 《卜筮正宗・黃金策》（HJC-01..HJC-06）：求財、功名、婚姻、身心、法務、出行之用神取法與應期。
 * 2. 《焦氏易林》（YILIN-01..YILIN-64）：西漢焦延壽林辭。每條以本卦之同卦為主，並得兼查本卦之他卦。
 *    原典底本：《欽定古今圖書集成・理學彙編・經籍典》所錄漢焦氏易林，參校通行繁體。
 */

export interface HuangjinceDomainRule {
  ruleId: string;
  domain: "求財投資" | "功名事業" | "婚姻感情" | "身心健康" | "法務官司" | "出行遷移";
  yongShen: string;
  yuanShen: string;
  jiShen: string;
  classicalVerse: string;
  timingKey: string;
  modernGuidance: string;
}

export interface YilinTransitionImage {
  ruleId: string;
  trigramKey: string;
  title: string;
  yilinVerse: string;
  symbolicImage: string;
  strategicTakeaway: string;
  primaryKingWen: number;
  changedKingWen: number;
  primaryName: string;
  changedName: string;
  citation: string;
}

export const HUANGJINCE_6_DOMAINS_DB: HuangjinceDomainRule[] = [
  {
    ruleId: "HJC-01",
    domain: "求財投資",
    yongShen: "妻財爻（現金流與實質收益）",
    yuanShen: "子孫爻（財源、客群、產品力）",
    jiShen: "兄弟爻（競爭分潤、意外開支）",
    classicalVerse: "《黃金策》：財福俱旺，源遠流長；有財無福，一時之利；兄動劫財，防人爭奪。",
    timingKey: "妻財爻臨日辰、逢值、逢合或子孫爻發動生財之日為進帳應期。",
    modernGuidance: "判斷投資或專案能不能賺長久，先看「子孫（產品與客源）」是否旺相；若兄弟過旺，務必避開價格戰與不透明合夥。",
  },
  {
    ruleId: "HJC-02",
    domain: "功名事業",
    yongShen: "官鬼爻（職位、權責、核心專案）",
    yuanShen: "妻財爻（業績與預算支撐）",
    jiShen: "子孫爻（思變離職、挑戰體制）",
    classicalVerse: "《黃金策》：官旺身興，青雲直上；父動護官，文書必成；子動傷官，防多生變。",
    timingKey: "官鬼或父母爻臨值、出空、逢沖開墓庫之日為錄取、簽約或升遷應期。",
    modernGuidance: "求職、考證或晉升首重官鬼與父母（證照合約）雙旺；若子孫發動，代表你內心更傾向自主創業或自由接案。",
  },
  {
    ruleId: "HJC-03",
    domain: "婚姻感情",
    yongShen: "男占妻財爻／女占官鬼爻（兼看世應關係）",
    yuanShen: "世應相生相合（雙方意願共振）",
    jiShen: "世應相沖相剋、間爻發動（第三阻礙）",
    classicalVerse: "《黃金策》：世應相生，琴瑟和鳴；間爻發動，事多阻隔；財官得位，良緣可期。",
    timingKey: "用神與世爻逢六合、填實或沖開阻礙間爻之月日為關係明朗期。",
    modernGuidance: "感情能否走遠，不只看個人感覺，更看世應是否互生與間爻有無外部雜音；溝通先清掉誤會媒介最有效。",
  },
  {
    ruleId: "HJC-04",
    domain: "身心健康",
    yongShen: "世爻（自身元氣）與子孫爻（醫藥康復力）",
    yuanShen: "子孫旺相（對症調理、休養見效）",
    jiShen: "官鬼持世或化進神（壓力病灶纏綿）",
    classicalVerse: "《黃金策》：子孫為福德之神，醫藥之主；見子孫旺動制鬼，雖憂必癒。",
    timingKey: "子孫爻臨值制鬼、或官鬼入墓受剋之日為症狀明顯緩解期。",
    modernGuidance: "卦象僅供身心壓力與節奏提醒；遇持續不適務必尋求正規醫療評估，並同步縮減過勞源頭。",
  },
  {
    ruleId: "HJC-05",
    domain: "法務官司",
    yongShen: "官鬼爻（裁決機構）與父母爻（證據文書）",
    yuanShen: "世爻旺相得日建生扶（立場站得住腳）",
    jiShen: "官鬼剋世、應爻旺而剋世（對手佔優）",
    classicalVerse: "《黃金策》：世旺應衰，我勝彼負；官父相生助世，理直氣壯；若見世應相合，和解為上。",
    timingKey: "父母文書臨值或官鬼逢合之日為調解、開庭或結論出爐期。",
    modernGuidance: "談判與法務爭議首重「父母爻（完整書面證據鏈）」；若世應相合，以務實條件達成和解往往成本最低。",
  },
  {
    ruleId: "HJC-06",
    domain: "出行遷移",
    yongShen: "世爻（行人自身）與父母爻（交通／居所）",
    yuanShen: "世爻逢馬星生合（行程順暢）",
    jiShen: "官鬼發動剋世、父母逢沖破（延誤變動）",
    classicalVerse: "《黃金策》：世旺無傷，一路平安；驛馬生世，速達得利；鬼動剋身，改期慎行。",
    timingKey: "驛馬發動或世爻逢沖動啟程之日為實際動身或落地節點。",
    modernGuidance: "出差、搬遷或跨境佈局前先確認交通、簽證與合約細節（父母爻），預留緩衝時間即可化解多數突發延誤。",
  },
];

type YilinSeed = {
  ruleId: string;
  kingWen: number;
  shortName: string;
  fullName: string;
  verse: string;
  image: string;
  takeaway: string;
};

const YILIN_SEEDS: YilinSeed[] = [
  { ruleId: "YILIN-01", kingWen: 1, shortName: "乾", fullName: "乾為天", verse: "道陟多阪，胡言連蹇。譯瘠且聾，莫使道通。請謁不行，求事無功。", image: "道路多坡，言語隔閡，請託一時難通。", takeaway: "先把溝通管道修通，再談推進；重要請託宜改走可核對的正式途徑。" },
  { ruleId: "YILIN-02", kingWen: 2, shortName: "坤", fullName: "坤為地", verse: "不風不雨，白日皎皎。宜出驅馳，通利大道。", image: "天氣清朗，大道可通行。", takeaway: "條件已明時適合出門辦事、拜訪與推進既定行程。" },
  { ruleId: "YILIN-03", kingWen: 3, shortName: "屯", fullName: "水雷屯", verse: "兵征大宛，北出玉關。與胡寇戰，平城道西。七日絕糧，身幾不全。", image: "遠征路遠，補給一度中斷。", takeaway: "開局阻力大，先核對糧草、現金與後援，再決定是否續行。" },
  { ruleId: "YILIN-04", kingWen: 4, shortName: "蒙", fullName: "山水蒙", verse: "何草不黃，至未盡玄。室家分離，悲愁於心。", image: "草木黃落，家宅心事未安。", takeaway: "先安頓內部關係與資訊落差，再向外求發展。" },
  { ruleId: "YILIN-05", kingWen: 5, shortName: "需", fullName: "水天需", verse: "久旱三年，草木不生。粢盛空乏，無以供靈。", image: "久旱缺水，祭祀與日常供給都緊。", takeaway: "資源尚未到位時先節流、補庫存，等待下一波補給。" },
  { ruleId: "YILIN-06", kingWen: 6, shortName: "訟", fullName: "天水訟", verse: "文巧俗弊，將反大質。僵死如麻，流血漂杵。皆知其母，不識其父。干戈乃止。", image: "巧偽之後回歸質樸，爭端要付出代價才停。", takeaway: "爭議宜回到事實與契約，避免用話術把事情越攪越濁。" },
  { ruleId: "YILIN-07", kingWen: 7, shortName: "師", fullName: "地水師", verse: "鳥鳴呼子，哺以酒脯。高樓之處，子來歸母。嗇人成功，年歲大有，妒婦無子。", image: "呼喚與哺養之後，離散者回到原處。", takeaway: "團隊或家人有人走遠時，先恢復照顧與聯絡，再談重整。" },
  { ruleId: "YILIN-08", kingWen: 8, shortName: "比", fullName: "水地比", verse: "鹿得美草，鳴呼其友。九族和睦，不憂飢乏。", image: "得食而呼伴，親族相安。", takeaway: "有成果時記得分享與結盟，人和是這一局的助力。" },
  { ruleId: "YILIN-09", kingWen: 9, shortName: "小畜", fullName: "風天小畜", verse: "白鳥銜餌，鳴呼其子。旋枝張翅，來從其母。伯仲季叔，元賀舉手。", image: "親鳥喚子，幼鳥循聲歸來。", takeaway: "小有積蓄時先凝聚核心成員，不宜一次鋪太大。" },
  { ruleId: "YILIN-10", kingWen: 10, shortName: "履", fullName: "天澤履", verse: "十鳥俱飛，羿射九雌。雄得獨全，雖驚不危。", image: "眾鳥驚飛，仍有一隻保全。", takeaway: "環境有壓力時守住關鍵位置與禮數，驚而不亂即可過關。" },
  { ruleId: "YILIN-11", kingWen: 11, shortName: "泰", fullName: "地天泰", verse: "有求陳國，留連東域。須我王孫，四月來復。主君有德，蒙恩受福。", image: "遠行有待，德澤回流。", takeaway: "通泰之局仍要等人與時到位，把承諾排進明確時程。" },
  { ruleId: "YILIN-12", kingWen: 12, shortName: "否", fullName: "天地否", verse: "秦為狼虎，與晉爭強。并吞其國，號曰始皇。", image: "強勢兼併，局勢一面倒。", takeaway: "外壓很大時先保全核心，避免硬碰消耗殆盡。" },
  { ruleId: "YILIN-13", kingWen: 13, shortName: "同人", fullName: "天火同人", verse: "櫜寘山巔，銷鋒鑄刃。示不復用，天下大歡。", image: "兵器收藏，爭端暫歇。", takeaway: "適合把對立收成合作，公開場合以和解與分工為先。" },
  { ruleId: "YILIN-14", kingWen: 14, shortName: "大有", fullName: "火天大有", verse: "白虎張牙，征伐東華。朱鳥前驅，贊導悅辭。敵人請服，銜璧而趨。", image: "聲勢外揚，對方願意來談。", takeaway: "資源充足時宜公開推進，同時把條件談清楚。" },
  { ruleId: "YILIN-15", kingWen: 15, shortName: "謙", fullName: "地山謙", verse: "王喬無病，狗頭不痛。亡跛失履，乏我徒從。", image: "小有失落，隨從不足。", takeaway: "先補齊人手與配備，再談遠行或擴張。" },
  { ruleId: "YILIN-16", kingWen: 16, shortName: "豫", fullName: "雷地豫", verse: "冰將泮散，鳴雁雍雍。丁男長女，可以會同，生育賢人。", image: "冰解雁鳴，人事可以會合。", takeaway: "適合聚會、結盟與啟動共同計畫。" },
  { ruleId: "YILIN-17", kingWen: 17, shortName: "隨", fullName: "澤雷隨", verse: "鳥鳴東西，迎其群侶。似有所屬，不得自專。空返獨還。", image: "隨眾而動，難以獨斷。", takeaway: "先確認自己要跟誰走，避免被節奏帶走。" },
  { ruleId: "YILIN-18", kingWen: 18, shortName: "蠱", fullName: "山風蠱", verse: "紡生江淮，一轉為百。周流四浸，無有難惡。", image: "物事繁衍，流通四方。", takeaway: "舊弊可轉成新局，重點在整理後再流通。" },
  { ruleId: "YILIN-19", kingWen: 19, shortName: "臨", fullName: "地澤臨", verse: "弱水之西，有西王母。生不知老，與天相保。行者危怠，利居善喜。", image: "居守較安，遠行較險。", takeaway: "宜就近經營，暫緩高風險遠行。" },
  { ruleId: "YILIN-20", kingWen: 20, shortName: "觀", fullName: "風地觀", verse: "歷山之下，虞唐所處。躬耕致孝，名聞四海。為堯所薦，禪位天子。", image: "耕讀積德，名聲外達。", takeaway: "先把本分做好，機會多半從被看見開始。" },
  { ruleId: "YILIN-21", kingWen: 21, shortName: "噬嗑", fullName: "火雷噬嗑", verse: "麒麟鳳凰，善政得祥。陰陽和調，國無災殃。", image: "政事和調，象徵祥瑞。", takeaway: "卡住的事先依法與程序咬開，之後才談興革。" },
  { ruleId: "YILIN-22", kingWen: 22, shortName: "賁", fullName: "山火賁", verse: "仁政不暴，鳳凰來舍。四時順節，民安其居。", image: "文德外現，居所安定。", takeaway: "包裝與制度並行，先求安居再求外顯。" },
  { ruleId: "YILIN-23", kingWen: 23, shortName: "剝", fullName: "山地剝", verse: "行觸大諱，與司命忤。執囚束縛，拘制於吏，憂人有喜。", image: "行事觸忌，受到拘束。", takeaway: "先停損、避開硬規則衝突，再尋解套。" },
  { ruleId: "YILIN-24", kingWen: 24, shortName: "復", fullName: "地雷復", verse: "周師伐紂，克於牧野。甲子平旦，天下悅喜。", image: "舊局翻轉，人心回穩。", takeaway: "低谷後宜小步重啟，把勝利用在重建秩序。" },
  { ruleId: "YILIN-25", kingWen: 25, shortName: "無妄", fullName: "天雷無妄", verse: "夏臺羑里，湯文厄處。皋陶聽斷，岐人悅喜。西望華首，東歸無咎。", image: "先困後明，歸途可安。", takeaway: "守正不妄動，等待審理或事實澄清。" },
  { ruleId: "YILIN-26", kingWen: 26, shortName: "大畜", fullName: "山天大畜", verse: "朝鮮之地，姬伯所保。宜人宜家，業處子孫。求事大喜。", image: "根基可守，家業可續。", takeaway: "適合積蓄、育人與長期布局。" },
  { ruleId: "YILIN-27", kingWen: 27, shortName: "頤", fullName: "山雷頤", verse: "家給人足，頌聲並作。四夷賓服，干戈卷閣。", image: "供養充足，干戈收起。", takeaway: "先顧飲食作息與內部供給，外爭可以暫緩。" },
  { ruleId: "YILIN-28", kingWen: 28, shortName: "大過", fullName: "澤風大過", verse: "典冊法書，藏在蘭臺。雖遭亂潰，獨不遇災。", image: "典籍得藏，亂中仍存。", takeaway: "非常時期先保護關鍵文件、備份與核心資產。" },
  { ruleId: "YILIN-29", kingWen: 29, shortName: "坎", fullName: "坎為水", verse: "有鳥黃足，歸呼季玉。從我睢陽，可避刀兵。與福俱行，有命久長。", image: "避險有路，可與福同行。", takeaway: "險中先找可退可守的位置，再談前進。" },
  { ruleId: "YILIN-30", kingWen: 30, shortName: "離", fullName: "離為火", verse: "時乘六龍，為帝使東。達命宣旨，無所不通。", image: "奉命出行，訊息可達。", takeaway: "適合公開傳達、出差宣達與把決策說清楚。" },
  { ruleId: "YILIN-31", kingWen: 31, shortName: "咸", fullName: "澤山咸", verse: "雌單獨居，歸其本巢。毛羽憔悴，志如死灰。", image: "孤單歸巢，精神疲憊。", takeaway: "關係需要重新感應，先休息再談靠近。" },
  { ruleId: "YILIN-32", kingWen: 32, shortName: "恆", fullName: "雷風恆", verse: "黃帝所生，伏羲之宇。兵刃不至，利以居止。", image: "居所安定，兵刃不至。", takeaway: "適合維持既有節奏，把長期承諾守住。" },
  { ruleId: "YILIN-33", kingWen: 33, shortName: "遁", fullName: "天山遁", verse: "三塗五岳，陽城太室。神明所住，獨無兵革。", image: "名山可依，兵革不及。", takeaway: "該退則退，先離開消耗場再圖後計。" },
  { ruleId: "YILIN-34", kingWen: 34, shortName: "大壯", fullName: "雷天大壯", verse: "左有噬熊，右有囓虎。前觸鐵矛，後躓彊弩。無可抵者。", image: "四面受制，難以硬抵。", takeaway: "氣盛時更要收斂，避免同時樹敵。" },
  { ruleId: "YILIN-35", kingWen: 35, shortName: "晉", fullName: "火地晉", verse: "銷鋒鑄耜，休牛放馬。甲兵解散，夫婦相保。", image: "干戈化為農具，人事可安。", takeaway: "適合從對抗轉為建設，把力氣放回日常。" },
  { ruleId: "YILIN-36", kingWen: 36, shortName: "明夷", fullName: "地火明夷", verse: "他山之錯，與璆為仇。來攻吾城，傷我肌膚。邦家騷憂。", image: "外來攻錯，內裡受傷。", takeaway: "光宜內斂，先療傷與保全，再談出頭。" },
  { ruleId: "YILIN-37", kingWen: 37, shortName: "家人", fullName: "風火家人", verse: "王命赤烏，與君徼期。征伐無道，誅其君傲。居止何憂。", image: "外事有期，內裡可安。", takeaway: "先把家與團隊內部秩序理順。" },
  { ruleId: "YILIN-38", kingWen: 38, shortName: "睽", fullName: "火澤睽", verse: "倉盈庾億，宜稼黍稷。年豐歲熟，民得安息。", image: "倉廩充足，民可安息。", takeaway: "意見相左時仍可共事，先把共同利益顧好。" },
  { ruleId: "YILIN-39", kingWen: 39, shortName: "蹇", fullName: "水山蹇", verse: "同濟共輿，中道別去。喪我元夫，獨與孤苦。", image: "同行中途分離。", takeaway: "前路難行時不要硬闖，先找可依靠的人與路。" },
  { ruleId: "YILIN-40", kingWen: 40, shortName: "解", fullName: "雷水解", verse: "駕言出遊，鳥鬥車前。更相捽滅，兵馬且來。回車亟還，可以無憂。", image: "途中有爭，回車可免。", takeaway: "衝突升高前先撤回，保留轉圜。" },
  { ruleId: "YILIN-41", kingWen: 41, shortName: "損", fullName: "山澤損", verse: "路多枳棘，步刺我足。不利旅客，為心作毒。", image: "道路多刺，出行不利。", takeaway: "先做減法，減少不必要的消耗與行程。" },
  { ruleId: "YILIN-42", kingWen: 42, shortName: "益", fullName: "風雷益", verse: "文王四乳，仁愛篤厚。子畜十男，無有夭折。", image: "生養眾多，仁厚可久。", takeaway: "適合增益、助人與把資源投到能生長的地方。" },
  { ruleId: "YILIN-43", kingWen: 43, shortName: "夬", fullName: "澤天夬", verse: "戴堯扶禹，松喬彭祖。西遇王母，道路夷易。無敢難者。", image: "得人扶持，道路平坦。", takeaway: "該決斷時仍要借力公正之人，避免獨斷。" },
  { ruleId: "YILIN-44", kingWen: 44, shortName: "姤", fullName: "天風姤", verse: "河伯大呼，津不可渡。往復示故，乃無大悔。", image: "渡口受阻，往復可免悔。", takeaway: "突如其來的相遇或機會，先觀察再決定是否渡河。" },
  { ruleId: "YILIN-45", kingWen: 45, shortName: "萃", fullName: "澤地萃", verse: "蒙慶受福，有所獲得。不利出城，疾人困極。", image: "內聚有得，外出不利。", takeaway: "人與資源聚集時宜守成整合，不宜倉促外擴。" },
  { ruleId: "YILIN-46", kingWen: 46, shortName: "升", fullName: "地風升", verse: "禹鑿龍門，通利水源。東注滄海，人民得安。", image: "疏導成功，水有所歸。", takeaway: "一步一步向上，先把通道打通。" },
  { ruleId: "YILIN-47", kingWen: 47, shortName: "困", fullName: "澤水困", verse: "席多針刺，不可以臥。為身作累，動而有悔。言行俱過。", image: "坐臥不安，言行易過。", takeaway: "困頓時少說多做，先減少會後悔的舉動。" },
  { ruleId: "YILIN-48", kingWen: 48, shortName: "井", fullName: "水風井", verse: "躓跛未起，失利後市，不得麏子。", image: "起步未穩，市利未得。", takeaway: "先修好供水與基本盤，再談收成。" },
  { ruleId: "YILIN-49", kingWen: 49, shortName: "革", fullName: "澤火革", verse: "馬眠長股，宜行善市。皆蒙福佑，獲金三倍。", image: "利於出行交易，可得回報。", takeaway: "改革要選對時機與市場，讓改變能換成實益。" },
  { ruleId: "YILIN-50", kingWen: 50, shortName: "鼎", fullName: "火風鼎", verse: "積德之君，仁政且溫。伊呂股肱，國富民安。", image: "得賢輔佐，國與家可安。", takeaway: "把人才與制度放進同一個容器，成果才穩。" },
  { ruleId: "YILIN-51", kingWen: 51, shortName: "震", fullName: "震為雷", verse: "枯瓠不朽，利以濟舟。渡踰江海，無有溺憂。", image: "舊物仍可用，渡水無憂。", takeaway: "震動之後先確認可用資源，再重新出發。" },
  { ruleId: "YILIN-52", kingWen: 52, shortName: "艮", fullName: "艮為山", verse: "君孤獨處，單弱無輔，名曰困苦。輔心湧泉，碌碌如山。", image: "孤立無輔，進退皆苦。", takeaway: "該止則止，先求一兩個可靠幫手。" },
  { ruleId: "YILIN-53", kingWen: 53, shortName: "漸", fullName: "風山漸", verse: "別離分散，長子從軍，稚叔就賊，寡老獨安，莫為種瓜。", image: "家人分散，留守者獨撐。", takeaway: "進展宜緩，先安頓留守與分工。" },
  { ruleId: "YILIN-54", kingWen: 54, shortName: "歸妹", fullName: "雷澤歸妹", verse: "堅冰黃鳥，常悲哀鳴。不見甘粒，但歡藜荊。數驚鷙鳥，為我心憂。", image: "求食不得，驚憂未已。", takeaway: "關係或合作啟動前先看長遠是否相安。" },
  { ruleId: "YILIN-55", kingWen: 55, shortName: "豐", fullName: "雷火豐", verse: "情懦行賈，徑陟山阻。與狄為市，不憂危殆，利得十倍。", image: "遠市雖阻，仍可獲利。", takeaway: "豐盛時可交易，但路徑要選穩。" },
  { ruleId: "YILIN-56", kingWen: 56, shortName: "旅", fullName: "火山旅", verse: "羅網四張，鳥無所翔。征伐困極，飢渴不食。", image: "四面有網，行動受限。", takeaway: "客居或過渡期宜收斂，先解決補給。" },
  { ruleId: "YILIN-57", kingWen: 57, shortName: "巽", fullName: "巽為風", verse: "溫山松柏，常茂不落。鸞鳳以芘，得其歡樂。", image: "根基常青，可得庇蔭。", takeaway: "用持續而柔和的溝通滲透，比一次硬推更有效。" },
  { ruleId: "YILIN-58", kingWen: 58, shortName: "兌", fullName: "兌為澤", verse: "班馬還師，以息勞疲。役夫嘉言，入戶見妻。", image: "收兵還家，勞者得息。", takeaway: "適合和解、歸隊與把成果帶回家。" },
  { ruleId: "YILIN-59", kingWen: 59, shortName: "渙", fullName: "風水渙", verse: "望幸不到，文章未就。羊子逐兔，犬踦不得。", image: "期待未至，追逐未果。", takeaway: "人心渙散時先重建共同目標，再談完成。" },
  { ruleId: "YILIN-60", kingWen: 60, shortName: "節", fullName: "水澤節", verse: "海為水王，聰聖且明。百流歸德，無有叛逆。常饒優足，不利攻玉，所求弗得。", image: "眾流歸海，秩序可成。", takeaway: "用清楚的節度把分散資源收回來。" },
  { ruleId: "YILIN-61", kingWen: 61, shortName: "中孚", fullName: "風澤中孚", verse: "鳥鳴喈喈，天火將下。燔我屋室，災及妃后。", image: "聲訊急迫，家宅受驚。", takeaway: "誠信溝通要趁早，避免延誤變成更大損失。" },
  { ruleId: "YILIN-62", kingWen: 62, shortName: "小過", fullName: "雷山小過", verse: "初雖驚惶，後反無傷。受其福慶，永永其祥。", image: "先驚後安，終得福慶。", takeaway: "小事可為、大事宜緩，先過眼前驚擾。" },
  { ruleId: "YILIN-63", kingWen: 63, shortName: "既濟", fullName: "水火既濟", verse: "玄兔捐掌，與足相視。證訊詰問，詿情自侶。死誣難告，口為身禍。", image: "事已成形，仍須核對。", takeaway: "完成之後立刻做驗收與防漏。" },
  { ruleId: "YILIN-64", kingWen: 64, shortName: "未濟", fullName: "火水未濟", verse: "志慢未習，單酒糗脯。數至神前，欲求所願，反得大患。", image: "準備不足，求而反損。", takeaway: "最後一哩放慢，先補齊條件再求結果。" },
];

function buildYilinEntry(seed: YilinSeed): YilinTransitionImage {
  return {
    ruleId: seed.ruleId,
    trigramKey: seed.shortName,
    title: `《焦氏易林・${seed.shortName}之${seed.shortName}》`,
    yilinVerse: seed.verse,
    symbolicImage: seed.image,
    strategicTakeaway: seed.takeaway,
    primaryKingWen: seed.kingWen,
    changedKingWen: seed.kingWen,
    primaryName: seed.fullName,
    changedName: seed.fullName,
    citation: `《焦氏易林・${seed.shortName}之${seed.shortName}》`,
  };
}

export const JIAOSHI_YILIN_TRANSITIONS_DB: YilinTransitionImage[] = YILIN_SEEDS.map(buildYilinEntry);

/** 本卦之他卦：乾坤泰否等關鍵變卦林辭，供精確查詢。ruleId 不用 YILIN-數字，以免與六十四之同卦稽核衝突。 */
export const JIAOSHI_YILIN_CROSS_DB: YilinTransitionImage[] = [
  {
    ruleId: "YILINX-01",
    trigramKey: "乾之坤",
    title: "《焦氏易林・乾之坤》",
    yilinVerse: "招殃來螫，害我邦國。病傷手足，不得安息。",
    symbolicImage: "由剛轉柔之際，外擾入內，手足與日常節奏都受牽動。",
    strategicTakeaway: "乾卦變坤，宜先止損安頓，把受傷的流程與人手補回來。",
    primaryKingWen: 1,
    changedKingWen: 2,
    primaryName: "乾為天",
    changedName: "坤為地",
    citation: "《焦氏易林・乾之坤》",
  },
  {
    ruleId: "YILINX-02",
    trigramKey: "坤之乾",
    title: "《焦氏易林・坤之乾》",
    yilinVerse: "谷風布氣，萬物出生。明庶長養，華葉茂盛。",
    symbolicImage: "柔順之局轉出陽氣，草木得風而長。",
    strategicTakeaway: "坤卦變乾，適合從承載轉為開創，把已養成的條件推出去。",
    primaryKingWen: 2,
    changedKingWen: 1,
    primaryName: "坤為地",
    changedName: "乾為天",
    citation: "《焦氏易林・坤之乾》",
  },
  {
    ruleId: "YILINX-03",
    trigramKey: "泰之否",
    title: "《焦氏易林・泰之否》",
    yilinVerse: "陟岵望母，役事不已。王政靡盬，不得相保。",
    symbolicImage: "通泰之後轉閉塞，行人望鄉而事未了。",
    strategicTakeaway: "泰卦變否，順境將收，宜提前收束戰線、保全核心人事。",
    primaryKingWen: 11,
    changedKingWen: 12,
    primaryName: "地天泰",
    changedName: "天地否",
    citation: "《焦氏易林・泰之否》",
  },
  {
    ruleId: "YILINX-04",
    trigramKey: "否之泰",
    title: "《焦氏易林・否之泰》",
    yilinVerse: "行不如止，直不可曲。進不如退，可以安吉。",
    symbolicImage: "閉塞之中，退一步反而得安。",
    strategicTakeaway: "否卦變泰之前，先接受暫時退讓，等通道重新打開。",
    primaryKingWen: 12,
    changedKingWen: 11,
    primaryName: "天地否",
    changedName: "地天泰",
    citation: "《焦氏易林・否之泰》",
  },
];

/** 向後相容：舊名仍指向同一組林辭，現已擴為六十四本卦之同卦。 */
export const JIAOSHI_YILIN_16_IMAGES_DB: YilinTransitionImage[] = JIAOSHI_YILIN_TRANSITIONS_DB;

const NAME_TO_KINGWEN = new Map<string, number>();
for (const seed of YILIN_SEEDS) {
  NAME_TO_KINGWEN.set(seed.shortName, seed.kingWen);
  NAME_TO_KINGWEN.set(seed.fullName, seed.kingWen);
}

function resolveKingWen(input: number | string | undefined, fallback: number): number {
  if (typeof input === "string" && input.trim()) {
    return NAME_TO_KINGWEN.get(input.trim()) || fallback;
  }
  if (typeof input === "number" && Number.isFinite(input)) {
    const n = Math.trunc(input);
    if (n >= 1 && n <= 64) return n;
  }
  return fallback;
}

const TRANSITION_MAP = new Map<string, YilinTransitionImage>(
  [...JIAOSHI_YILIN_TRANSITIONS_DB, ...JIAOSHI_YILIN_CROSS_DB].map((row) => [
    `${row.primaryKingWen}-${row.changedKingWen}`,
    row,
  ]),
);

/**
 * 以本卦、之卦查《焦氏易林》林辭。
 * 接受文王卦序 1..64，或卦名／短名。查無指定之卦時，回退本卦之同卦，保持確定性。
 */
export function lookupYilinTransitionImage(
  primaryHexNum: number | string,
  changedHexNum?: number | string,
): YilinTransitionImage {
  const primary = resolveKingWen(primaryHexNum, 1);
  const changed = resolveKingWen(changedHexNum, primary);
  return (
    TRANSITION_MAP.get(`${primary}-${changed}`) ||
    TRANSITION_MAP.get(`${primary}-${primary}`) ||
    JIAOSHI_YILIN_TRANSITIONS_DB[0]
  );
}
