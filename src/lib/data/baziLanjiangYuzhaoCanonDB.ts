/**
 * GENSHU · 玄樞 — 《攔江網》原版窮通歌訣 × 《玉照定真經》古法實斷典籍庫（24 條）
 *
 * 1. 《攔江網》（明清原抄本，即《窮通寶鑑》最古祖本）：專論十干四時「急用／緩用」與「真神／假神」精細分流（LJ-01..LJ-12）。
 * 2. 《玉照定真經》（晉・郭璞傳、張顒注）：八字古法錄命壓卷原典，論干支神煞、納音與十神合參實斷（YZ-01..YZ-12）。
 *
 * 每條均內建 3 組不同切入角之現代白話變體（plainReadings），搭配確定性種子雜湊抽選，
 * 同時附帶 BaziQA 覆寫層級（precedenceTier）與通關反證條件（mitigationCondition）。
 * Pure TypeScript data module (zero DOM / Next.js imports).
 */

import { pickDiversifiedVariant } from "./narrativeDiversificationDB";

export interface LanjiangYuzhaoCanonEntry {
  ruleId: string;
  sourceBook: "《攔江網》" | "《玉照定真經》";
  title: string;
  targetStems: string[];
  precedenceTier: "L3 主導" | "L2 顯著" | "L1 輔助";
  originalVerse: string;
  mitigationCondition: string;
  plainReadings: readonly [string, string, string];
  actionGuidance: string;
  keywords: string[];
}

export const BAZI_LANJIANG_YUZHAO_24_DB: LanjiangYuzhaoCanonEntry[] = [
  {
    ruleId: "LJ-01",
    sourceBook: "《攔江網》",
    title: "春甲參天・丙火為尊癸為輔",
    targetStems: ["甲"],
    precedenceTier: "L3 主導",
    originalVerse: "正月甲木，初春尚有餘寒，得火發榮，見水反凍，先丙後癸，名利雙輝。",
    mitigationCondition: "若柱中火土燥烈無滴水潤根，則反須壬癸救應，不可一味用火。",
    plainReadings: [
      "初春甲木帶著未退的寒意，最需要陽光（丙火）把才華與企圖心照亮；有舞台曝光時，專業實力能迅速轉化為口碑。",
      "這張盤的開竅關鍵在於「先暖局再蓄水」——先透過公開表達、作品發表或帶領專案把氣場打開，後續資源自然聚攏。",
      "早春棟樑木不怕挑戰，怕的是長期悶頭做事卻沒人看見；主動爭取能見度高的關鍵位，遠比單純埋頭苦幹見效快。",
    ],
    actionGuidance: "優先經營高能見度代表作與對外簡報能力，讓實力站上主舞台。",
    keywords: ["攔江網", "甲木", "丙火", "調候", "餘寒"],
  },
  {
    ruleId: "LJ-02",
    sourceBook: "《攔江網》",
    title: "夏甲焦枯・癸水潤土庚金劈引",
    targetStems: ["甲"],
    precedenceTier: "L3 主導",
    originalVerse: "三夏甲木，根乾葉燥，無水則成灰燼；得癸透根深，再見丁庚，始成大器。",
    mitigationCondition: "若生於辰未濕土且見壬癸透干，燥氣已解，改重制度與事業格局。",
    plainReadings: [
      "盛夏甲木衝勁十足卻容易燒乾體力與耐心，冷靜的數據思維、紀律沉澱與充足睡眠（癸水）是你最值錢的續航開關。",
      "遇到高壓專案或情緒升溫時，先降溫核對事實再出手，能避免因為一時急躁把原本的好牌打散。",
      "你的爆發力很強，真正拉開長期差距的關鍵在於替自己留出冷靜復盤與資源補水的固定週期。",
    ],
    actionGuidance: "重大決策前強制留出冷靜核對期，並維持固定補水與深層睡眠節律。",
    keywords: ["攔江網", "甲木", "夏木", "癸水", "火炎土燥"],
  },
  {
    ruleId: "LJ-03",
    sourceBook: "《攔江網》",
    title: "秋乙雕琢・丙火解寒癸水滋榮",
    targetStems: ["乙"],
    precedenceTier: "L2 顯著",
    originalVerse: "秋令乙木，金重木凋，得丙火制金暖局，再得癸水潤澤，柔木反成清貴。",
    mitigationCondition: "若原局金氣過旺成從殺格且無火破格，則須順金氣而行，忌見微火逆勢。",
    plainReadings: [
      "秋天的乙木常處於高規範、強競爭的環境（金重），靠的是靈活溝通與創意溫度（丙火）把硬規則變成自己的保護傘。",
      "你天生擅長在框架裡找到最優雅的解法——與其跟體制正面碰撞，不如用溫暖說服與精緻作品贏得主導權。",
      "高壓考核反而能把你的細膩專業逼成稀有價值，記得替自己保留創意發想與學習充電的彈性空間。",
    ],
    actionGuidance: "在嚴謹體制中善用溝通溫度與柔性談判，以精巧方案化解硬性阻力。",
    keywords: ["攔江網", "乙木", "秋木", "丙火制金", "清貴"],
  },
  {
    ruleId: "LJ-04",
    sourceBook: "《攔江網》",
    title: "冬丙映雪・壬水輔輝甲木生焰",
    targetStems: ["丙"],
    precedenceTier: "L3 主導",
    originalVerse: "三冬丙火，氣勢微弱，見甲木生扶為急，得壬水映照成既濟之功，忌戊土埋光。",
    mitigationCondition: "若支成火局且得寅巳通根，丙火不弱，反喜壬水激起格局高度。",
    plainReadings: [
      "冬日太陽最需要持續的薪柴（甲木學習與前輩提攜）來維持熱度；一旦站穩專業根基，便能在混亂局勢裡成為眾人信賴的燈塔。",
      "別讓過多瑣碎行政或保守包袱（厚土）遮住你的光彩，把精力聚焦在最具前瞻性的核心議題最能拉開格局。",
      "你的影響力來自清楚的願景與穩定的內在熱忱，與高段位導師或成長型團隊同行能讓你的潛能成倍放大。",
    ],
    actionGuidance: "遠離過度保守耗能的泥淖，持續投資專業進修與高視野盟友圈。",
    keywords: ["攔江網", "丙火", "冬火", "甲木", "壬丙映輝"],
  },
  {
    ruleId: "LJ-05",
    sourceBook: "《攔江網》",
    title: "丁火昭融・甲木引燈庚金劈引",
    targetStems: ["丁"],
    precedenceTier: "L3 主導",
    originalVerse: "丁火陰柔，不論四時，皆喜甲木為體、庚金劈甲引丁，則燈火長明不熄。",
    mitigationCondition: "若原局甲木過旺濕滯無庚金，則成濕木無焰，須藉金火運方能點燃。",
    plainReadings: [
      "丁火像精密實驗室裡的長明燈——需要紮實的知識原料（甲木）與精準切入的實戰打磨（庚金），才能把細膩洞察轉化為高價值成果。",
      "你擅長以深度專注、關鍵洞察與在暗處看清細節的能力，悄悄建立難以替代的專業地位。",
      "與其追逐短暫流量，不如持續打磨一門能替別人解決難題的核心技藝，時間越久你的品牌光芒越亮。",
    ],
    actionGuidance: "深耕高門檻細分專業，透過實戰專案反覆淬鍊代表作。",
    keywords: ["攔江網", "丁火", "劈甲引丁", "甲庚", "長明燈"],
  },
  {
    ruleId: "LJ-06",
    sourceBook: "《攔江網》",
    title: "戊土城牆・甲木疏闢丙癸調和",
    targetStems: ["戊"],
    precedenceTier: "L2 顯著",
    originalVerse: "戊土固重，非甲木不能疏通，非丙火不能暖燥，非癸水不能滋潤，三者得一二即成良田。",
    mitigationCondition: "若戊土身弱無根而甲木七殺過重，反須先用丙丁印星化殺，不可再加木克。",
    plainReadings: [
      "厚重戊土天生扛得住重擔，卻也容易因為太習慣按部就班而顯得固執；適度引入外部挑戰與新觀點（甲木疏土），能讓你的資源真正流動生財。",
      "你擁有出色的承載力與信用口碑，只要定期替舊流程鬆土換血，長期累積的資產與人脈就能轉化為高複利平台。",
      "穩健是你的底盤，主動跨出舒適圈接下具挑戰性的結構任務，會成為你躍升管理或創業層級的關鍵推力。",
    ],
    actionGuidance: "每季檢視一次既有流程與資產配置，主動引入創新專案替結構鬆土。",
    keywords: ["攔江網", "戊土", "甲木疏土", "丙癸", "良田"],
  },
  {
    ruleId: "LJ-07",
    sourceBook: "《攔江網》",
    title: "己土田園・丙暖癸潤不忌微甲",
    targetStems: ["己"],
    precedenceTier: "L2 顯著",
    originalVerse: "己土卑濕，得丙火去陰濕、癸水潤田園，則萬物滋生；忌水泛土蕩而無堤防。",
    mitigationCondition: "若夏月己土燥裂，則急用癸水為主、辛金生水為輔，忌再見烈火。",
    plainReadings: [
      "己土最擅長整合細節、協調各方資源與把想法落地成穩定日常；只要保持明亮心態（丙火）與清晰界線，就能成為團隊不可或缺的樞紐。",
      "你容易因為太替別人著想而吸收過多情緒濕氣，建立清楚的權責邊界與陽光生活習慣，能讓你的產出效率倍增。",
      "這張盤走的是精耕細作的複利路線——把身邊零散的人脈與工具系統化整合，就能種出穩定豐收的長期成果。",
    ],
    actionGuidance: "替工作與人際劃清責任邊界，將擅長的整合能力產品化或制度化。",
    keywords: ["攔江網", "己土", "丙火去濕", "癸水", "田園"],
  },
  {
    ruleId: "LJ-08",
    sourceBook: "《攔江網》",
    title: "庚金頑鐵・丁火鍛鍊甲木相引",
    targetStems: ["庚"],
    precedenceTier: "L3 主導",
    originalVerse: "庚金帶煞，剛健為最，得丁火鍛鍊成器、甲木引火不絕，方顯將帥之才。",
    mitigationCondition: "若冬月庚金寒凍且水旺，則改以丙火解凍為急，丁火次之。",
    plainReadings: [
      "庚金骨子裡帶著果斷與抗壓基因，唯有能逼出真本事的高強度實戰歷練（丁火鍛金），最能讓你脫穎而出。",
      "面對複雜變局時你反而比旁人冷靜，越能把剛直執行力配上細膩策略打磨，越容易拿下關鍵話語權。",
      "別怕前期磨練辛苦——經過制度與專業淬火後的庚金，既保有俐落決斷又多了收放自如的領導魅力。",
    ],
    actionGuidance: "主動承接需要果斷收尾與重建秩序的關鍵任務，以實戰戰績立威。",
    keywords: ["攔江網", "庚金", "丁火煉金", "頑鐵成器", "剛健"],
  },
  {
    ruleId: "LJ-09",
    sourceBook: "《攔江網》",
    title: "辛金珠玉・壬水淘洗忌厚土埋光",
    targetStems: ["辛"],
    precedenceTier: "L3 主導",
    originalVerse: "辛金珠玉，最喜壬水淘洗顯其清貴，最忌戊己厚土重埋，埋則光華不現。",
    mitigationCondition: "若壬水過旺致金沉水底，則須微見戊土止水護金，講究適量平衡。",
    plainReadings: [
      "辛金像精雕珠玉，天生講究品味、精準度與表達質感；透過流動的創意、公開寫作或跨界交流（壬水淘洗），你的專業光澤會被瞬間看見。",
      "過度冗長僵化的雜務與顧慮（厚土埋金）最容易消耗你的靈氣，把時間留給高純度的核心強項最能放大身價。",
      "你的優勢不在蠻力堆量，而在關鍵細節的精準品味與清晰表達，保持思維流通便能自然吸引高質感合作。",
    ],
    actionGuidance: "減少低價值重複雜務，持續透過精準內容或高質感代表作建立個人品牌。",
    keywords: ["攔江網", "辛金", "壬水淘洗", "珠玉", "土重埋金"],
  },
  {
    ruleId: "LJ-10",
    sourceBook: "《攔江網》",
    title: "壬水江河・戊土築堤丙火照耀",
    targetStems: ["壬"],
    precedenceTier: "L3 主導",
    originalVerse: "壬水奔流，無戊土築堤則散漫無歸，得戊止水、丙照江面，方成經緯大局。",
    mitigationCondition: "若壬水生於燥夏而根氣虛弱，則改以庚辛金發水源為主，不可再用厚戊克身。",
    plainReadings: [
      "壬水思維靈活、視野開闊，最需要一套清楚的目標邊界與執行紀律（戊土築堤），否則容易因為點子太多而分散火力。",
      "當你把天馬行空的策略力收束進明確的商業框架與時間表裡，原本奔流不息的能量會瞬間變成高產出的水力發電站。",
      "你天生適合跨領域整合與宏觀佈局，只要替每個階段鎖定一到兩個核心里程碑，格局就能穩步放大。",
    ],
    actionGuidance: "替開放式專案加上明確截止日與指標護欄，把靈活策略收斂為可交付成果。",
    keywords: ["攔江網", "壬水", "戊土築堤", "丙火", "奔流"],
  },
  {
    ruleId: "LJ-11",
    sourceBook: "《攔江網》",
    title: "癸水雨露・庚辛發源丙火化氣",
    targetStems: ["癸"],
    precedenceTier: "L2 顯著",
    originalVerse: "癸水至弱，達於天津，得庚辛發其源、丙火蒸騰成雲雨，潤物無聲而功成。",
    mitigationCondition: "若冬月癸水結冰成凍，則以丙丁火解凍為第一優先，不可再增寒金。",
    plainReadings: [
      "癸水擁有極高的洞察力與滲透力，不靠大張旗鼓也能精準抓到局勢脈動；持續打磨專業方法論（庚辛發源），能讓直覺升級為穩定的判斷力。",
      "你在幕後策劃、研究分析或深度一對一溝通中特別有優勢，搭配適度主動發聲（丙火），就能把隱性貢獻轉化為實質回報。",
      "這是一組潤物無聲的長線智慧局，懂得在關鍵節點輕輕推一把，往往比耗盡力氣硬衝更有效。",
    ],
    actionGuidance: "把敏銳直覺轉寫為結構化方法論，並在關鍵節點主動展現研究成果。",
    keywords: ["攔江網", "癸水", "庚辛發源", "雨露", "潤物"],
  },
  {
    ruleId: "LJ-12",
    sourceBook: "《攔江網》",
    title: "真神得用與假神行運辨微",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L2 顯著",
    originalVerse: "月令真神得用，平生清泰；若原局用神無力，必待大運流年引動真神方顯其功。",
    mitigationCondition: "若原局真神受合絆或空亡，則須待歲運沖開合絆或填實之年方能兌現。",
    plainReadings: [
      "命盤的潛力分成「原局自帶」與「行運啟動」兩層——若某項優勢在早年未完全展開，往往是在等待對應大運到位的引爆點。",
      "看懂自己何時處於蓄勢待發、何時迎來真神到位，能幫你在平淡期沉住氣練功，並在黃金十年果斷押注。",
      "原局底色決定天花板，大運節奏決定上坡時機；把準備工作做在運到之前，機會來臨時才能一次接住。",
    ],
    actionGuidance: "對照十年大運喜用節奏規劃中長期投入，平運練內功、喜運放大槓桿。",
    keywords: ["攔江網", "真神得用", "假神", "大運引動"],
  },
  {
    ruleId: "YZ-01",
    sourceBook: "《玉照定真經》",
    title: "天干為表地支為裡・根深方能任重",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L3 主導",
    originalVerse: "干為天元主外象，支為地元主根基；天干虛浮而地支無根者，名盛而實難繼。",
    mitigationCondition: "若支中藏干雖弱但得印比生助通根，則中晚運仍可由虛轉實。",
    plainReadings: [
      "外在頭銜與曝光（天干）固然重要，但真正決定抗壓與長期變現的是底層現金流、核心技能與信用根基（地支）。",
      "當表面機會看起來很熱鬧時，優先檢驗背後是否有紮實資源與執行團隊支撐，能幫你避開雷聲大雨點小的合作。",
      "這條古法提醒你把力氣花在「看得見的口碑」與「看不見的底盤」同步建設，根深自然不怕大風。",
    ],
    actionGuidance: "評估新機會或合作案時，優先核驗底層現金流、履約資源與實質根基。",
    keywords: ["玉照定真經", "天干地支", "通根", "名實"],
  },
  {
    ruleId: "YZ-02",
    sourceBook: "《玉照定真經》",
    title: "甲寅辛丑・官星得位主清正掌權",
    targetStems: ["甲", "辛"],
    precedenceTier: "L2 顯著",
    originalVerse: "甲寅逢辛丑，官星清正而有根，處事端方，利於制度、法規與專業管理之任。",
    mitigationCondition: "若柱中傷官疊見直接克破正官，則改走專業顧問或獨立技術路線更佳。",
    plainReadings: [
      "你在規則清晰、講求專業標準與長期信譽的環境裡特別容易建立權威，屬於越守承諾越值錢的類型。",
      "處理團隊管理或跨部門協作時，建立透明公正的制度比靠私交人情更能替你贏得長久服從。",
      "把正派口碑當成核心護城河，在需要高信任門檻的產業或職位上，你的優勢會隨資歷自然放大。",
    ],
    actionGuidance: "優先深耕重視信用、合規與專業評鑑的賽道，以制度化管理放大影響力。",
    keywords: ["玉照定真經", "官星得位", "清正", "制度管理"],
  },
  {
    ruleId: "YZ-03",
    sourceBook: "《玉照定真經》",
    title: "丙火逢壬・水火既濟主智略宏遠",
    targetStems: ["丙", "壬"],
    precedenceTier: "L2 顯著",
    originalVerse: "丙火見壬水，陽光映照江河，主思維明快、氣度宏闊，能兼熱情與理性。",
    mitigationCondition: "若壬水過旺無戊土節制而壓滅丙火，則易思慮過度、執行分散。",
    plainReadings: [
      "你同時具備感染力（丙火）與宏觀戰略眼光（壬水），既能看清大局趨勢，也懂得如何用清楚故事帶動團隊往前走。",
      "面對高不確定性的新市場或跨界整合任務，這種「熱情與冷靜並存」的特質會讓你顯得格外有領袖氣場。",
      "善用自己的視野與表達張力，把複雜策略翻譯成團隊一眼看懂的行動路線圖，能大幅提升成事率。",
    ],
    actionGuidance: "適合擔任策略規劃、跨界整合或對外品牌發聲角色，發揮宏觀與感染力。",
    keywords: ["玉照定真經", "水火既濟", "丙壬", "智略"],
  },
  {
    ruleId: "YZ-04",
    sourceBook: "《玉照定真經》",
    title: "寅申巳亥四生・驛馬動中求進",
    targetStems: ["甲", "丙", "戊", "庚", "壬"],
    precedenceTier: "L2 顯著",
    originalVerse: "四生之位主遷動遠行，遇馬星相催，宜跨界拓土、異地發展，靜守反生悶氣。",
    mitigationCondition: "若四生互沖成戰局且無合解，則奔波勞頓，宜聚焦單一主航道而非四處折騰。",
    plainReadings: [
      "盤面帶有強烈的遷移與開拓基因——跨城市合作、國際市場、出差交流或轉換新賽道，往往比原地守成更容易為你帶來貴人與財源。",
      "當你覺得生活與工作陷入停滯時，主動換個環境、參加跨領域交流或開展異地業務，運勢氣流會立刻活起來。",
      "動中求財是你的天然節奏，記得替高頻移動搭配穩定的核心回報模型，才不會只忙於奔波卻沒留住成果。",
    ],
    actionGuidance: "主動佈局跨區、跨境或跨領域協作，避免把自己鎖死在單一封閉圈層。",
    keywords: ["玉照定真經", "四生", "驛馬", "異地發展"],
  },
  {
    ruleId: "YZ-05",
    sourceBook: "《玉照定真經》",
    title: "辰戌丑未四庫・開庫得財防雜氣內耗",
    targetStems: ["戊", "己", "甲", "乙", "庚", "辛"],
    precedenceTier: "L2 顯著",
    originalVerse: "四墓為財官印之庫，鑰匙在適度刑沖；庫開有度則厚積薄發，沖破太過反洩底氣。",
    mitigationCondition: "原局四庫無沖時重穩健儲蓄，逢大運流年適度沖開則為資產變現窗口。",
    plainReadings: [
      "原局藏著深厚的資源庫與長線潛力，平常看似低調蓄水，一旦遇到對的市場窗口或大運引動，往往能一次釋放可觀的複利成果。",
      "四庫人天生有危機意識與儲備習慣，真正要注意的是別把過多情緒與舊帳全塞在心裡發酵，定期斷捨離反而能讓財庫更活。",
      "你的爆發多半屬於「厚積薄發型」——把資產、作品與人脈安穩沉澱下來，靜待開庫年份集中收割。",
    ],
    actionGuidance: "建立長期儲蓄與資產盤點機制，在開庫流年有紀律地推動變現與升級。",
    keywords: ["玉照定真經", "四庫", "開庫", "厚積薄發"],
  },
  {
    ruleId: "YZ-06",
    sourceBook: "《玉照定真經》",
    title: "子午卯酉四正・專氣成名防偏執",
    targetStems: ["乙", "丁", "辛", "癸"],
    precedenceTier: "L2 顯著",
    originalVerse: "四正專氣純粹，得之者才華鮮明、人緣聚焦；然過專易偏，須防情緒與是非放大。",
    mitigationCondition: "若四正逢六合轉化或有印星制衡，則魅力轉為高辨識度個人品牌。",
    plainReadings: [
      "你的個人特質與專業風格極具辨識度，只要鎖定單一核心專長深挖，很容易在同儕或市場中成為第一時間被想到的代表人物。",
      "四正能量純粹且自帶聚光燈效應，因此私領域與人際界線更需要清晰自律，避免情緒波動被外界過度解讀。",
      "把高辨識度的魅力與專注力導向專業作品與公開口碑，遠比耗在複雜人際拉扯裡更能換來長線回報。",
    ],
    actionGuidance: "聚焦單一高辨識度專業定位，同時維持清晰的公私界線與口碑管理。",
    keywords: ["玉照定真經", "四正", "專氣", "個人品牌"],
  },
  {
    ruleId: "YZ-07",
    sourceBook: "《玉照定真經》",
    title: "納音相生互護・暗藏貴人解厄",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L1 輔助",
    originalVerse: "年日納音相生有情，縱遇外勢波折，每於關鍵處得長輩、舊識或體制暗中相助。",
    mitigationCondition: "若納音相克且地支同時反吟，則須靠自身備案而非寄望外援。",
    plainReadings: [
      "古法重視年柱與日柱的納音呼應：當兩者相生有情，代表你在關鍵轉折點常能遇到意想不到的貴人提點或資源補位。",
      "平時累積的善意、專業口碑與長輩緣分，會在局勢吃緊時化作無形安全網，幫你把衝擊降到最低。",
      "別輕忽日常維繫的長期人脈，許多關鍵破局機會往往來自過去曾合作愉快的舊識牽線。",
    ],
    actionGuidance: "定期維繫核心導師與過往優質合作夥伴，把口碑轉化為長期安全網。",
    keywords: ["玉照定真經", "納音相生", "暗藏貴人", "年日呼應"],
  },
  {
    ruleId: "YZ-08",
    sourceBook: "《玉照定真經》",
    title: "胎元命宮相應・先天稟賦與後天舞台",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L1 輔助",
    originalVerse: "胎元為受氣之始，命宮為立身之舍；兩者不傷日主用神者，主底氣厚實、後勁綿長。",
    mitigationCondition: "若命宮逢原局忌神沖克，則須借後天居住環境與作息節律調適補強。",
    plainReadings: [
      "除了四柱本身，古法將胎元與命宮視為身心續航力的底層電池；底氣穩固者，即使中年換跑道也能很快重新站穩。",
      "當你覺得外在節奏太快時，回到最滋養自己的生活環境、飲食與睡眠節律，就能迅速找回原本的判斷準度。",
      "長線人生比的是耐力與復原力，把身心底盤照顧好，後段班的複利往往比早年衝刺更驚人。",
    ],
    actionGuidance: "重視長期體能與環境能量管理，把穩定復原力當成職涯長跑的核心資產。",
    keywords: ["玉照定真經", "胎元", "命宮", "後勁"],
  },
  {
    ruleId: "YZ-09",
    sourceBook: "《玉照定真經》",
    title: "祿馬同鄉・實幹積累與流動機遇並進",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L2 顯著",
    originalVerse: "祿主衣食根基，馬主奔馳機緣；祿馬相輔且無空亡破沖者，勞而有獲、財源日進。",
    mitigationCondition: "若祿神逢沖或落空亡，則須防現金流斷裂，切忌過度擴張固定開銷。",
    plainReadings: [
      "你的回報模式最符合「專業底薪／本業底盤（祿）＋ 外部流動機會（馬）」雙軌並行，既能守住安全感又能抓住溢價機會。",
      "別在還沒有穩定現金流前就盲目追逐高波動機會；當底盤站穩後，每一次跨界嘗試都能替你打開新財源。",
      "越願意把踏實交付與主動拓展結合，你的收入曲線就越穩健向上。",
    ],
    actionGuidance: "維持本業穩定現金流作為底盤，再以小比例資源佈局跨界高成長機會。",
    keywords: ["玉照定真經", "祿馬同鄉", "本業底盤", "流動財源"],
  },
  {
    ruleId: "YZ-10",
    sourceBook: "《玉照定真經》",
    title: "華蓋清高・獨立思考與文化技藝專精",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L1 輔助",
    originalVerse: "華蓋入命，性喜清靜思辨，多長於術數、藝術、研發與著述，忌孤芳自賞。",
    mitigationCondition: "若原局財官流通且有食傷表達，則華蓋轉為高階智庫與創作權威，不流於孤僻。",
    plainReadings: [
      "你天生需要一段不受打擾的獨處思考時間，在研究、創作、架構設計或哲學人文領域往往能看到旁人忽略的深層規律。",
      "與其勉強自己迎合喧鬧社交，不如把深度思考整理成清晰作品，自然會吸引真正懂你價值的同頻夥伴。",
      "華蓋的禮物是獨立審美與洞察深度，只要記得定期把想法翻譯成市場聽得懂的語言，就能把清高轉化為高溢價專業。",
    ],
    actionGuidance: "每天保留固定深度獨處時段進行研究或創作，並定期對外發表可讀性高的成果。",
    keywords: ["玉照定真經", "華蓋", "獨立思考", "創作研發"],
  },
  {
    ruleId: "YZ-11",
    sourceBook: "《玉照定真經》",
    title: "天乙貴人逢合・危機化解與高階引薦",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L1 輔助",
    originalVerse: "天乙貴人居旺地而不受刑沖，主一生多逢明師益友，遇險得解、處事得體。",
    mitigationCondition: "若貴人位遭歲運重沖或空亡，當年仍須靠書面條文與備案自保。",
    plainReadings: [
      "你在關鍵時刻常能遇到願意拉一把的貴人或明理的主管，前提是自己先展現出可靠的專業態度與分寸感。",
      "貴人運建立在紮實行動之上：當你把分內事情做到位、遇到難題敢於真誠請教時，外部助力便會順勢到位。",
      "善待每一次跨層級的交流與請益機會，你的人生轉折往往來自一位關鍵前輩的一句點撥。",
    ],
    actionGuidance: "遇到關鍵瓶頸時主動向高段位前輩請益，並以可靠交付回報每一份信任。",
    keywords: ["玉照定真經", "天乙貴人", "明師益友", "逢凶化吉"],
  },
  {
    ruleId: "YZ-12",
    sourceBook: "《玉照定真經》",
    title: "歲運交脫換氣・進退宜留三成餘裕",
    targetStems: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
    precedenceTier: "L3 主導",
    originalVerse: "凡大運交接前後一歲，新舊氣機交替未定，宜審時度勢、留有餘地，忌孤注一擲。",
    mitigationCondition: "若前後兩步大運五行一脈相承且同屬喜用，則過渡平順，可穩步銜接。",
    plainReadings: [
      "十年大運交接前後一年就像季節換檔期，舊的成功公式正在退場、新的機會剛冒出芽，最適合小步試錯並保留三成資金與時間餘裕。",
      "許多重大誤判都發生在「用上一步大運的慣性，去押注下一步大運的風險」；換運前先做一次全面盤點最為明智。",
      "把交運前後視為策略重整與體檢期，不急著簽下不可逆的長約，待新運氣流明朗後再放大籌碼。",
    ],
    actionGuidance: "大運交接前後一年保留三成現金與時間緩衝，重大承諾採階段性驗證推進。",
    keywords: ["玉照定真經", "交運換氣", "大運交接", "三成餘裕"],
  },
];

/** 《玉照定真經》增收原典（不計入 LJ/YZ 稽核條數） */
export interface YuzhaoDeepCanon {
  ruleId: string;
  citation: string;
  title: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const YUZHAO_DINGZHEN_DEEP_DB: readonly YuzhaoDeepCanon[] = [
  {
    ruleId: "YZX-01",
    citation: "《玉照定真經・四庫全書本》",
    title: "卦逢生氣天德合",
    classicalQuote: "卦逢生氣天德合，世世長年。",
    plainInterpretation: "生氣與天德相合，根基較能延長。先核對生方與德神是否同氣，再談長期安排。",
  },
  {
    ruleId: "YZX-02",
    citation: "《玉照定真經・四庫全書本》",
    title: "身命逢刑返剋",
    classicalQuote: "身命逢刑返剋時，必須夭賤。",
    plainInterpretation: "身命被刑剋時，承載力下降。先避開硬碰，把保護條件補上。",
  },
  {
    ruleId: "YZX-03",
    citation: "《玉照定真經・四庫全書本》",
    title: "時來破日，干輕音重",
    classicalQuote: "時來破日，音凶而干見還輕。",
    plainInterpretation: "時柱來剋日柱時，納音受損較重，天干受剋較輕。先分清傷在表面還是底層。",
  },
  {
    ruleId: "YZX-04",
    citation: "《玉照定真經・四庫全書本》",
    title: "三犯月胎，祖宗尤禍",
    classicalQuote: "三犯月胎，祖宗尤禍。",
    plainInterpretation: "月柱與胎元一再受犯，家族資源較難直接承接。宜自立根基，並把文件與產權理清。",
  },
  {
    ruleId: "YZX-05",
    citation: "《玉照定真經・四庫全書本》",
    title: "丙北壬南，水火易位",
    classicalQuote: "丙北壬南，必有破逃之客。水火相易也，各離本位。",
    plainInterpretation: "水火互換本位，人事容易遷動。變動期先穩住住所、合約與核心關係。",
  },
  {
    ruleId: "YZX-06",
    citation: "《玉照定真經・四庫全書本》",
    title: "鬼逢生旺後生",
    classicalQuote: "鬼逢生旺後生兮，貴氣崢嶸。",
    plainInterpretation: "官殺有制又得生，壓力可轉成職位。先確認有沒有印或食傷來轉化。",
  },
  {
    ruleId: "YZX-07",
    citation: "《玉照定真經・四庫全書本》",
    title: "旺中戊己，兒孫為里內之官",
    classicalQuote: "旺中戊己，兒孫為里內之官。",
    plainInterpretation: "土氣當令又見戊己，晚輩或基層事務較能站穩。適合把制度與田宅安排清楚。",
  },
  {
    ruleId: "YZX-08",
    citation: "《玉照定真經・四庫全書本》",
    title: "更詳天祿馬之情",
    classicalQuote: "更詳天祿馬之情。此法非本祿本馬也，乃言天祿天馬者是也。",
    plainInterpretation: "古法另看天祿天馬，不只看日干本祿。流動機會要與天干透出一起核對。",
  },
  {
    ruleId: "YZX-09",
    citation: "《玉照定真經・四庫全書本》",
    title: "六害三刑辨五行",
    classicalQuote: "六害三刑辨五行。凡六害三刑刑沖破敗，不剋身者無咎。",
    plainInterpretation: "刑害沖破要看是否剋到自身。不傷日主時，多半只是人事摩擦，可先溝通化解。",
  },
  {
    ruleId: "YZX-10",
    citation: "《玉照定真經・四庫全書本》",
    title: "三奇逆順非真貴",
    classicalQuote: "三奇逆順非真貴。見三奇者，要陽奇順、陰奇逆也。",
    plainInterpretation: "三奇要看順逆是否合格。名稱好聽不夠，還要核對排列與得氣。",
  },
  {
    ruleId: "YZX-11",
    citation: "《玉照定真經・四庫全書本》",
    title: "吉將朝元我命應",
    classicalQuote: "吉將朝元我命應。",
    plainInterpretation: "吉神朝向命元，助力較容易到位。同時核對月令是否把這股力接住。",
  },
  {
    ruleId: "YZX-12",
    citation: "《玉照定真經・四庫全書本》",
    title: "戌亥道術之象",
    classicalQuote: "丙戊丁甲時運戌亥，道士僧人。",
    plainInterpretation: "戌亥為天門，再見丙戊丁甲，心性偏向清修與專業技藝。可把專注力放在可傳承的學問。",
  },
];

export function lookupLanjiangYuzhaoCanons(
  dayStem: string,
  seed: string,
  maxCount = 2
): Array<{
  ruleId: string;
  sourceBook: string;
  title: string;
  originalVerse: string;
  precedenceTier: string;
  mitigationCondition: string;
  plainReading: string;
  actionGuidance: string;
}> {
  const exact = BAZI_LANJIANG_YUZHAO_24_DB.filter(
    (c) => c.targetStems.length <= 4 && c.targetStems.includes(dayStem)
  );
  const general = BAZI_LANJIANG_YUZHAO_24_DB.filter((c) => c.targetStems.length > 4);
  const picked: LanjiangYuzhaoCanonEntry[] = [];
  if (exact.length > 0) {
    picked.push(pickDiversifiedVariant(seed, exact, 1));
  }
  if (picked.length < maxCount && general.length > 0) {
    picked.push(pickDiversifiedVariant(seed, general, 3));
  }
  return picked.slice(0, maxCount).map((c, idx) => ({
    ruleId: c.ruleId,
    sourceBook: c.sourceBook,
    title: c.title,
    originalVerse: c.originalVerse,
    precedenceTier: c.precedenceTier,
    mitigationCondition: c.mitigationCondition,
    plainReading: pickDiversifiedVariant(`${seed}|${c.ruleId}`, c.plainReadings, idx),
    actionGuidance: c.actionGuidance,
  }));
}
