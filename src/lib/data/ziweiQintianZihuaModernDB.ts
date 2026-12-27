/**
 * 當代紫微實戰專庫：欽天四化（來因宮・向心／離心自化）× 王亭之《中州派深造講義》
 * -----------------------------------------------------------------------------
 * 補足現有 91 模組在當代台灣欽天四化與港派中州大限過宮的實戰缺口，
 * 提供「人生核心課題（來因宮）」、「能量流向（自化出／自化入）」與「過宮事件劇本」。
 */

export interface ZiweiQintianModernCanon {
  id: string;
  sourceBook: "欽天四化《來因與自化》" | "王亭之《中州深造講義》";
  category: "來因宮課題" | "向心離心自化" | "大限過宮劇本";
  title: string;
  triggerTags: string[];
  coreMechanism: string;
  modernLifeManifestation: string;
  practicalStrategy: string;
}

export const ZIWEI_QINTIAN_ZIHUA_MODERN_20_DB: ZiweiQintianModernCanon[] = [
  {
    id: "qt-01",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在命宮・自立自強的開創者命題",
    triggerTags: ["命宮", "自立", "開創"],
    coreMechanism: "生年四化皆由命宮天干所出，人生的核心舞台、成敗責任與資源整合高度繫於自身主導。",
    modernLifeManifestation: "習慣靠自己把事情扛起來，不喜歡受制於人，創業、獨立專業顧問或專案主導者比例極高。",
    practicalStrategy: "在獨當一面的同時建立可授權的標準流程，避免所有關鍵環節都綁死在個人體力上。",
  },
  {
    id: "qt-02",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在財帛宮・價值交換與資金循環軸線",
    triggerTags: ["財帛", "化祿", "武曲", "天府"],
    coreMechanism: "生年四化源於財帛宮，人生許多重要選擇、關係互動與成就感都繞著『資源定價與現金流』展開。",
    modernLifeManifestation: "對商業模式、投入產出比與理財規劃特別敏銳，容易在財務決策中看見自己真正的安全感需求。",
    practicalStrategy: "建立清晰的報價原則與長期資產配置，讓金錢成為放大專業自由的工具。",
  },
  {
    id: "qt-03",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在官祿宮・職涯成就與社會角色定位",
    triggerTags: ["官祿", "事業", "太陽", "紫微", "化權"],
    coreMechanism: "生年四化發自官祿宮，人生的重心與自我認同高度綁定於事業舞台、作品表現與社會影響力。",
    modernLifeManifestation: "對工作投入度極高，遇到瓶頸時常透過事業突破來重拾掌控感，也容易把職涯壓力帶回生活。",
    practicalStrategy: "定期區分『工作角色』與『私人生活』，在追求高成就之餘為身心留出固定修復時段。",
  },
  {
    id: "qt-04",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在夫妻宮・親密關係與核心合夥鏡像",
    triggerTags: ["夫妻", "貪狼", "太陰", "天同"],
    coreMechanism: "生年四化由夫妻宮啟動，重要的人生轉折常與伴侶選擇、深度合夥或一對一長期契約密切相連。",
    modernLifeManifestation: "合拍的伴侶或事業搭檔能讓整體運勢倍增；關係若長期失衡，也會直接牽動工作專注力。",
    practicalStrategy: "慎選價值觀一致的長期夥伴，把溝通默契與分工邊界當成最重要的基礎建設來經營。",
  },
  {
    id: "qt-05",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在遷移宮・跨界遠行與外部舞台擴張",
    triggerTags: ["遷移", "天馬", "天機", "巨門"],
    coreMechanism: "生年四化從遷移宮射出，人生關鍵貴人、突破契機與格局放大多半發生在出生地以外或跨領域市場。",
    modernLifeManifestation: "適合海外發展、遠距跨國協作、公眾曝光或數位平台經營，走出去愈能遇見對頻的舞台。",
    practicalStrategy: "主動拓展外地與跨界人脈，將個人專業轉化為不受單一區域限制的數位化影響力。",
  },
  {
    id: "qt-06",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在福德宮・精神品味與高階策劃力",
    triggerTags: ["福德", "天梁", "天相", "文昌", "文曲"],
    coreMechanism: "生年四化起於福德宮，內在價值觀、審美品味與情緒品質直接決定外在財運與人際磁場。",
    modernLifeManifestation: "心境安頓、做自己真正認同的事時，靈感與財源會自然匯聚；勉強迎合則特別容易內耗。",
    practicalStrategy: "鎖定兼具文化厚度、美學或知識服務的領域深耕，把好品味轉化為高辨識度品牌。",
  },
  {
    id: "qt-07",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在田宅宮・資產累積與家族根基守護",
    triggerTags: ["田宅", "天府", "太陰", "武曲"],
    coreMechanism: "生年四化源自田宅宮，人生核心動力圍繞著置產、團隊大本營、家族資源與長期安全堡壘。",
    modernLifeManifestation: "重視實體資產、穩健儲蓄與居住品質，適合經營實體據點、不動產配置或長線品牌。",
    practicalStrategy: "以『穩健現金流養資產』為核心策略，先築牢家庭與公司的基本盤，再向外延伸新業務。",
  },
  {
    id: "qt-08",
    sourceBook: "欽天四化《來因與自化》",
    category: "來因宮課題",
    title: "來因在交友僕役宮・社群眾生與平台槓桿",
    triggerTags: ["交友", "僕役", "兄弟", "廉貞", "破軍"],
    coreMechanism: "生年四化由交友宮發動，事業量體與財富規模仰賴社群流量、客戶口碑與跨團隊協作網絡。",
    modernLifeManifestation: "天生適合做平台、社群運營、公關通路或群體服務，懂得利他分享者往往收穫倍增回報。",
    practicalStrategy: "建立篩選夥伴的明確標準，廣結善緣的同時守住財務與信用底線，避免替他人承擔無上限風險。",
  },
  {
    id: "qt-09",
    sourceBook: "欽天四化《來因與自化》",
    category: "向心離心自化",
    title: "離心自化祿・外放好施與防財源散溢",
    triggerTags: ["化祿", "自化祿", "財帛", "福德"],
    coreMechanism: "宮干使本宮星曜自化祿，能量呈現向外擴散、慷慨分享與隨緣彈性，來得輕鬆但也容易隨手散出。",
    modernLifeManifestation: "人緣極佳、擅長打開局面與創造好感，但在財務或專案收尾階段容易因太大方而讓利過多。",
    practicalStrategy: "前端用熱情與好口碑吸客，後端交由制度化的定價與自動儲蓄機制鎖住淨利。",
  },
  {
    id: "qt-10",
    sourceBook: "欽天四化《來因與自化》",
    category: "向心離心自化",
    title: "離心自化權・強勢破局與避免過度消耗",
    triggerTags: ["化權", "自化權", "官祿", "命宮"],
    coreMechanism: "宮干引動本宮自化權，遇事爆發力強、敢於爭取主導權，同時也伴隨急躁與一次攤開太多戰線的傾向。",
    modernLifeManifestation: "危機時刻敢扛責任，推進速度極快，但若缺乏授權，容易讓團隊跟不上節奏而感到緊繃。",
    practicalStrategy: "把爆發力聚焦在最具槓桿效益的單一目標，重大推動前先對齊團隊共識與里程碑。",
  },
  {
    id: "qt-11",
    sourceBook: "欽天四化《來因與自化》",
    category: "向心離心自化",
    title: "離心自化科・柔化衝突與專業形象修補",
    triggerTags: ["化科", "自化科", "遷移", "文昌", "文曲"],
    coreMechanism: "宮干使本宮自化科，遇到壓力時會自動啟動理性溝通、體面緩衝與專業解說，讓衝突降溫。",
    modernLifeManifestation: "善於公關潤滑、條理化說服與維持良好形象，但有時為了顧全體面而延後果斷決策。",
    practicalStrategy: "發揮高情商協調優勢的同時，為關鍵決定設好明確截止時間，兼顧優雅與執行力。",
  },
  {
    id: "qt-12",
    sourceBook: "欽天四化《來因與自化》",
    category: "向心離心自化",
    title: "離心自化忌・斷捨離與防範反覆破局",
    triggerTags: ["化忌", "自化忌", "夫妻", "財帛"],
    coreMechanism: "宮干引發本宮自化忌，代表該領域在累積到一定程度時容易產生突然抽離、重來或執念過深後的放手。",
    modernLifeManifestation: "財務切忌長期放任單一高風險倉位；專案與關係則需留意『過度苛求完美而親手喊停』的慣性。",
    practicalStrategy: "在平穩期就設好階段性獲利了結與檢核點，主動升級優化，取代情緒化的一次性翻桌。",
  },
  {
    id: "qt-13",
    sourceBook: "欽天四化《來因與自化》",
    category: "向心離心自化",
    title: "向心自化（對宮飛入）・外部拉力與雙向磁場",
    triggerTags: ["向心", "對宮", "飛星", "遷移", "夫妻"],
    coreMechanism: "本宮天干使對宮星曜產生四化，形成將外部資源、人際或壓力拉回本宮的向心磁力，互動感極強。",
    modernLifeManifestation: "事業常因外部客戶回流、口碑轉介紹或伴侶推動而出現關鍵躍升，特別適合雙向互動型商業模式。",
    practicalStrategy: "善用對宮資源借力使力，把每一次外部回饋都轉化成產品與服務的升級依據。",
  },
  {
    id: "qt-14",
    sourceBook: "王亭之《中州深造講義》",
    category: "大限過宮劇本",
    title: "大限祿權疊見・十年黃金擴張窗口",
    triggerTags: ["大限", "化祿", "化權", "疊祿", "流年"],
    coreMechanism: "原局化祿／化權與大限四化在三方四正疊加，形成『雙祿交流』或『權祿巡逢』，機會密度與資源回報倍增。",
    modernLifeManifestation: "這是職涯升遷、品牌起飛、關鍵置產或規模化營收的最佳十年，努力容易獲得超額槓桿。",
    practicalStrategy: "大膽承接高能見度任務並擴大佈局，趁順風期把信用、資產與團隊班底一次打牢。",
  },
  {
    id: "qt-15",
    sourceBook: "王亭之《中州深造講義》",
    category: "大限過宮劇本",
    title: "大限雙忌夾沖・收斂戰線與防禦重整年",
    triggerTags: ["雙忌", "化忌", "擎羊", "陀羅", "大限"],
    coreMechanism: "原局化忌遇大限或流年化忌同宮或對沖，再逢羊陀火鈴引動，代表結構性風險浮上檯面。",
    modernLifeManifestation: "容易出現現金流吃緊、合作拆夥、法規爭議或健康警訊，強行擴張只會放大虧損。",
    practicalStrategy: "立刻轉入防守模式：削減非核心開支、保留充裕現金、暫緩高槓桿投資，專注把內功練厚。",
  },
  {
    id: "qt-16",
    sourceBook: "王亭之《中州深造講義》",
    category: "大限過宮劇本",
    title: "祿逢沖破・看似亮眼實則暗藏成本",
    triggerTags: ["化祿", "地空", "地劫", "化忌", "破格"],
    coreMechanism: "中州派極重『祿逢沖破』：帳面機會與營收規模雖大，卻因空劫或化忌同度對沖，實際淨利與落地打折。",
    modernLifeManifestation: "常見高流水低毛利、雷聲大雨點小的合作案，或為了面子工程投入過高前期成本。",
    practicalStrategy: "評估任何大案時優先核算淨現金流與最壞退場成本，拒絕沒有明確回款節點的虛胖合作。",
  },
  {
    id: "qt-17",
    sourceBook: "王亭之《中州深造講義》",
    category: "大限過宮劇本",
    title: "殺破狼過宮變動期・主動轉型勝過被動等待",
    triggerTags: ["七殺", "破軍", "貪狼", "大限", "變革"],
    coreMechanism: "大限行至殺破狼宮位，象徵舊週期結束與新秩序重塑，結構勢必鬆動，差別只在主動改版或被動洗牌。",
    modernLifeManifestation: "跨行轉職、商業模式升級、搬遷海外或徹底重塑個人定位，往往在此十年完成關鍵跳躍。",
    practicalStrategy: "提前規劃三年的轉型藍圖，保留舊業務現金流當跳板，有序切入更具成長性的新賽道。",
  },
  {
    id: "qt-18",
    sourceBook: "王亭之《中州深造講義》",
    category: "大限過宮劇本",
    title: "機月同梁過宮穩健期・系統複利與專業認證",
    triggerTags: ["天機", "太陰", "天同", "天梁", "穩健"],
    coreMechanism: "大限走入機月同梁，氣場偏向策劃、執行、專業服務與長期累積，利於在成熟體系內深耕。",
    modernLifeManifestation: "適合進修高階證照、建立標準化服務產品、穩健理財與深耕大型機構客戶。",
    practicalStrategy: "減少短線投機躁動，把精力放在可長期複利的專業名聲、內容資產與穩定客群上。",
  },
  {
    id: "qt-19",
    sourceBook: "王亭之《中州深造講義》",
    category: "大限過宮劇本",
    title: "昌曲化忌過宮・文書合約與資訊校對警訊",
    triggerTags: ["文昌", "文曲", "化忌", "合約", "文書"],
    coreMechanism: "中州派視昌曲化忌為『文書失誤、口頭誤解、帳目漏項或考運波折』的明確觸發點。",
    modernLifeManifestation: "簽約條款遺漏、報稅帳務疏忽、智財授權爭議或團隊溝通認知落差最常在此時發生。",
    practicalStrategy: "所有重要合約、報價單與數據報告一律採雙人覆核與書面留存，杜絕口頭約定。",
  },
  {
    id: "qt-20",
    sourceBook: "欽天四化《來因與自化》",
    category: "向心離心自化",
    title: "祿隨忌走・從痛點與執著裡提煉最大商機",
    triggerTags: ["化祿", "化忌", "轉化", "商機"],
    coreMechanism: "欽天四化核心心法之一『祿隨忌走』：化忌所在之處雖有壓力與虧欠感，卻也是資源最終流向與深耕成王的落點。",
    modernLifeManifestation: "許多長期成功者正是在自己最在意、反覆磨練的痛點領域裡，建立起別人難以複製的護城河。",
    practicalStrategy: "正視化忌宮位帶來的不適感，把它視為值得長期投入十年的核心專業，最終化壓力為穩定收益。",
  },
];

export function findZiweiQintianInsights(
  mingStars: string[] = [],
  sihuaTags: string[] = [],
  palaceFocus: string[] = [],
  limit = 3
): ZiweiQintianModernCanon[] {
  const tokens = [...mingStars, ...sihuaTags, ...palaceFocus].filter(Boolean);
  const scored = ZIWEI_QINTIAN_ZIHUA_MODERN_20_DB.map((item, idx) => {
    let score = 0;
    for (const tag of item.triggerTags) {
      if (tokens.some((t) => t.includes(tag) || tag.includes(t))) {
        score += 3;
      }
    }
    const seed = tokens.join("").length + idx * 5;
    return { item, score: score + ((seed % 7) * 0.01) };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

/**
 * 紫微四派並列對照專庫：三合派 × 飛星派 × 中州派 × 欽天四化
 * 對應 DATABASE_ROADMAP 中期目標：四派同盤並列標來源、明示差異註解，不強制統一。
 */
export interface ZiweiFourSchoolComparison {
  id: string;
  topic: string;
  sanheView: string;
  feixingView: string;
  zhongzhouView: string;
  qintianView: string;
  differenceNote: string;
  eraNote: string;
}

export const ZIWEI_FOUR_SCHOOL_COMPARE_12_DB: ZiweiFourSchoolComparison[] = [
  {
    id: "zw4s-01",
    topic: "命宮格局與個人底色",
    sanheView: "以命宮、財帛、官祿、遷移三方四正之主星廟旺、輔煞會照定格局高低。",
    feixingView: "重視命宮宮干四化飛入何宮，以及生年四化與命宮之交易線互動。",
    zhongzhouView: "以六十星系雙星組合論本質，區分星系「堅毅／敏感／浮動」三種變調。",
    qintianView: "先看來因宮落在何處，以生年四化象義界定一生核心劇本與角色定位。",
    differenceNote: "三合與中州偏重「靜態星情結構」，飛星與欽天偏重「宮干能量流向與觸發條件」。",
    eraNote: "古法常以仕途門第論貴賤，現代則對應專業影響力、創作自主權與跨界職涯彈性。",
  },
  {
    id: "zw4s-02",
    topic: "空宮借對宮主星之權重",
    sanheView: "本宮無主星則全借對宮主星入駐，並視本宮輔煞與廟旺度評估穩定性。",
    feixingView: "空宮仍保有獨立宮干與飛化軌跡，不因無主星而減弱四化飛宮力道。",
    zhongzhouView: "借星以「七成力」起算，且特別注重本宮原駐六吉六煞對借星本質的改寫。",
    qintianView: "空宮重看自化與對宮射入之向心象，無主星反而代表該宮彈性極高、隨境而轉。",
    differenceNote: "空宮在不同派系裡解讀幅度最大：中州採折減借星，飛星與欽天則直讀宮干四化。",
    eraNote: "現代社會裡空宮常反映高度跨領域適應力，適合顧問、策劃與多職能整合角色。",
  },
  {
    id: "zw4s-03",
    topic: "四化口徑分歧（壬干／庚干／癸干）",
    sanheView: "多沿用《紫微斗數全書》古表（如壬干梁紫府武、庚干陽武同陰）。",
    feixingView: "台灣北派飛星普遍採「壬梁紫左武、庚陽武陰同」，強調左輔右弼入四化之人事連動。",
    zhongzhouView: "王亭之中州派採「壬梁紫左武、庚陽武府同」，注重天府化科對財庫信譽之修護。",
    qintianView: "嚴格鎖定北派四化表配合宮位自化，壬干左輔化科與庚干太陰化科皆為關鍵人際訊號。",
    differenceNote: "四化表差異直接改變流年與大限落點，實務盤面須先宣告採用口徑並對照驗證。",
    eraNote: "透明揭露派系口徑差異可讓使用者核對過往大事件，找出最貼合自身的版本。",
  },
  {
    id: "zw4s-04",
    topic: "大限十年過宮與運勢轉換",
    sanheView: "看大限三方四正星群強弱，與原局命盤疊合評斷十年整體順逆。",
    feixingView: "以大限宮干四化飛入原局宮位，觀「大限祿追生年祿、大限忌沖本命忌」之應期。",
    zhongzhouView: "重看「原局星系」遇「大限流曜（流昌曲魁鉞羊陀）」所觸發的星系轉化軌跡。",
    qintianView: "以大限踏入來因宮或引動生年四化同象之宮位，定十年核心課題之啟動。",
    differenceNote: "三合看十年氣候大盤，飛星與欽天專抓具體引爆年份與對應人事宮位。",
    eraNote: "現代職場每三至五年即面臨技術與產業迭代，結合大限與流年可提前規劃轉型跑道。",
  },
  {
    id: "zw4s-05",
    topic: "向心自化與離心自化解讀",
    sanheView: "古法少用自化概念，多以煞星（火星、鈴星、地空、地劫）論突發耗散。",
    feixingView: "視自化出為「能量外洩、有始無終」，自化入（對宮射入）為「外部拉扯與介入」。",
    zhongzhouView: "認為須先看原局星系本質是否堅穩，自化僅作輔助變動訊號，不單憑自化斷成敗。",
    qintianView: "將離心自化視為「變化與破舊立新」，向心自化視為「資源回流與階段收斂」，為論事樞紐。",
    differenceNote: "欽天派最重自化象義，三合與中州則將自化視為星情之外的次要動態指標。",
    eraNote: "在快速變動的數位產業中，適度離心自化反而有助敏捷迭代，關鍵在制度化收尾。",
  },
  {
    id: "zw4s-06",
    topic: "財帛宮與資源累積模式",
    sanheView: "看武曲、太陰、天府、祿存是否會照，重星曜生財屬性與守成力。",
    feixingView: "看財帛宮飛祿入命／田宅（聚財）或飛忌沖兄弟／田宅（現金流承壓）。",
    zhongzhouView: "細分「以技生財（機陰／天同）」、「以權生財（紫府）」與「險中求財（殺破狼）」三路。",
    qintianView: "以「祿隨忌走」看財帛與田宅、福德的象義連結，鎖定能變現的長期痛點領域。",
    differenceNote: "三合看賺錢天賦類型，飛星與欽天看現金流進出口與庫位留存率。",
    eraNote: "當代財富涵蓋薪資、股權、智慧財產與數位訂閱現金流，田宅庫位亦對應長線資產配置。",
  },
  {
    id: "zw4s-07",
    topic: "官祿宮與職涯轉換策略",
    sanheView: "視官祿主星判斷適合體制管理（紫府相）、創意輸出（機月同梁）或開創拓荒（殺破狼）。",
    feixingView: "觀察官祿宮飛化與遷移、交友的互動，判斷適合獨立接案、大平台任職或創業帶隊。",
    zhongzhouView: "結合「原局官祿星系」與大限流煞，提醒特定年份防組織內耗或誤信不實承諾。",
    qintianView: "看生年化權／化科是否與官祿同線，界定你在團隊中自然承擔的權責角色。",
    differenceNote: "四派對職涯方向常有高度共識，差異多落在「何時主動換跑道」的時間觸發點。",
    eraNote: "古時官祿專指科舉仕途，現代則全面涵蓋專業職、自由工作、自媒體與創業組織。",
  },
  {
    id: "zw4s-08",
    topic: "夫妻宮與合夥關係張力",
    sanheView: "看夫妻宮主星特質與桃花／輔煞，分析情感相處風格與理想伴侶氣質。",
    feixingView: "看夫妻宮與命宮、福德宮之四化交易，觀察誰付出較多、資源是否互補。",
    zhongzhouView: "強調「夫妻宮須連同福德宮並看」，因內在情緒品質決定婚姻與合夥的長久度。",
    qintianView: "透過男女星體陰陽配位與來因四化，辨識關係中的核心互動課題與界線需求。",
    differenceNote: "三合重伴侶個性畫像，中州重福德情緒底座，飛星與欽天重雙方權責與資源流向。",
    eraNote: "現代親密關係重視平等協商與獨立空間，古書「剋夫剋妻」說法應轉譯為相處節奏磨合。",
  },
  {
    id: "zw4s-09",
    topic: "疾厄宮與身心修復節奏",
    sanheView: "以疾厄宮主星五行對應中醫臟腑與體質傾向，提醒長期作息失衡處。",
    feixingView: "以疾厄宮飛忌入命／遷或受大限化忌沖照，提示高負荷疲勞警戒期。",
    zhongzhouView: "連同父母宮（遺傳基底）與福德宮（神經壓力）合參，強調情緒與體能互相牽動。",
    qintianView: "視疾厄宮為「一六共宗」之命宮內在載體，反映潛意識壓力與自我保護機制。",
    differenceNote: "四派皆能作為生活作息與減壓提醒，實務上須明確區隔為養生參考而非醫療診斷。",
    eraNote: "現代人多屬神經緊繃、久坐與睡眠債問題，重點在於規律修復與及早就醫檢查。",
  },
  {
    id: "zw4s-10",
    topic: "田宅宮與不動產／團隊大本營",
    sanheView: "看田宅宮天府、太陰、武曲、紫微與祿存，評斷置產條件與居家環境安定度。",
    feixingView: "視田宅宮為「財之庫」，看財帛飛入田宅之祿權科忌以定存蓄與房產買賣時機。",
    zhongzhouView: "認為田宅不僅指住家，亦反映公司規模、服務機構體質與家族氛圍。",
    qintianView: "田宅四化與子女宮形成子田線，關聯家庭責任、合夥股權與長期基地建立。",
    differenceNote: "三合側重居住與家族條件，飛星與中州進一步將田宅延伸為「企業據點與財庫」。",
    eraNote: "現代資產除實體房地產外，也包含長線指數資產、品牌數位據點與核心團隊穩定度。",
  },
  {
    id: "zw4s-11",
    topic: "遷移宮與跨區／海外發展",
    sanheView: "看遷移宮星曜是否強於命宮，以及天馬、天機、太陽等動星會照情況。",
    feixingView: "看命宮飛化入遷移（主動向外拓展）與遷移飛化入命（外部貴人與市場主動找上門）。",
    zhongzhouView: "以命遷一線評斷「留守本土 vs 異地發展」之環境適配與出外防範重點。",
    qintianView: "若來因在遷移或遷移見生年祿權，人生重大機遇多透過跨界平台與遠距網絡促成。",
    differenceNote: "四派一致將命遷線視為「對外形象與市場舞台」，差別在於動能由內發或由外引。",
    eraNote: "遠距工作與全球網路讓「出外發展」不再受限於實體遷居，跨境數位業務亦屬遷移舞台。",
  },
  {
    id: "zw4s-12",
    topic: "福德宮與長期決策品質",
    sanheView: "以福德宮主星看精神享受、興趣嗜好與面對壓力的內在消化能力。",
    feixingView: "視福德為「財帛對宮（來財之源）」，福德飛化良性代表思維清晰帶動財源。",
    zhongzhouView: "極度重視福德宮，認為同一組命宮星系因福德優劣而呈現截然不同的人生氣度。",
    qintianView: "福德承載前瞻視野與價值信仰，其自化動態直接影響重大轉折時的取捨格局。",
    differenceNote: "中州與飛星最強調福德對財運與婚姻的底層牽引，三合則多作為精神福氣參考。",
    eraNote: "在資訊過載時代，福德宮對應專注力品質、審美判斷與情緒穩定度，是最高槓桿的護城河。",
  },
];

export function findZiweiFourSchoolComparisons(keyword = "", limit = 4): ZiweiFourSchoolComparison[] {
  const q = keyword.trim();
  if (!q) return ZIWEI_FOUR_SCHOOL_COMPARE_12_DB.slice(0, limit);
  return ZIWEI_FOUR_SCHOOL_COMPARE_12_DB.filter(
    (row) =>
      row.topic.includes(q) ||
      row.sanheView.includes(q) ||
      row.feixingView.includes(q) ||
      row.zhongzhouView.includes(q) ||
      row.qintianView.includes(q) ||
      row.differenceNote.includes(q)
  ).slice(0, limit);
}
